import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  ST,
  ST_THIN,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 34: Jobs (65 terms)
   Bespoke geometric & animated vector illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function MedCross({ cx, cy, r = 8, fill = '#ef4444', stroke = 'none', sw = 0 }) {
  const a = +(r * 0.36).toFixed(2)
  const d = `M ${cx - a} ${cy - r} H ${cx + a} V ${cy - a} H ${cx + r} V ${cy + a} H ${cx + a} V ${cy + r} H ${cx - a} V ${cy + a} H ${cx - r} V ${cy - a} H ${cx - a} Z`
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
}

function GearWheel({ cx, cy, r = 18, teeth = 8, fill = '#60a5fa', holeFill = '#f4f8fd', spinClass = '' }) {
  const rOut = r
  const rIn = r * 0.76
  const pts = []
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step
    const a1 = a0 + step * 0.16
    const a2 = a0 + step * 0.31
    const a3 = a0 + step * 0.69
    const a4 = a0 + step * 0.84
    pts.push(
      `${(cx + Math.cos(a1) * rIn).toFixed(1)},${(cy + Math.sin(a1) * rIn).toFixed(1)}`,
      `${(cx + Math.cos(a2) * rOut).toFixed(1)},${(cy + Math.sin(a2) * rOut).toFixed(1)}`,
      `${(cx + Math.cos(a3) * rOut).toFixed(1)},${(cy + Math.sin(a3) * rOut).toFixed(1)}`,
      `${(cx + Math.cos(a4) * rIn).toFixed(1)},${(cy + Math.sin(a4) * rIn).toFixed(1)}`,
    )
  }
  return (
    <g
      className={spinClass ? `vv-pivot ${spinClass}` : undefined}
      style={spinClass ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
    >
      <polygon points={pts.join(' ')} fill={fill} {...ST} />
      <circle cx={cx} cy={cy} r={(r * 0.35).toFixed(1)} fill={holeFill} {...ST} />
    </g>
  )
}

function AvatarHead({
  cx,
  cy,
  r = 17,
  skin = '#fbd3b4',
  hair = '#334155',
  hairStyle = 'short',
  glasses = false,
  mask = null,
  neck = true,
}) {
  return (
    <g>
      {hairStyle === 'bob' && (
        <path
          d={`M ${cx - r - 3} ${cy - 2} Q ${cx - r - 5} ${cy + r + 5} ${cx - r + 4} ${cy + r + 6} H ${cx + r - 4} Q ${cx + r + 5} ${cy + r + 5} ${cx + r + 3} ${cy - 2} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {hairStyle === 'bun' && (
        <circle cx={cx + r * 0.68} cy={cy - r * 0.85} r={r * 0.42} fill={hair} {...ST} />
      )}
      {hairStyle === 'ponytail' && (
        <path
          d={`M ${cx + r * 0.55} ${cy - r * 0.25} Q ${cx + r + 11} ${cy - 4} ${cx + r + 8} ${cy + r * 0.75} Q ${cx + r + 1} ${cy + r * 0.65} ${cx + r * 0.45} ${cy + 2} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {neck && (
        <rect x={cx - 5.5} y={cy + r - 3} width="11" height="12" rx="4" fill={skin} {...ST} />
      )}
      <circle cx={cx - r + 1} cy={cy + 1} r="3.6" fill={skin} {...ST} />
      <circle cx={cx + r - 1} cy={cy + 1} r="3.6" fill={skin} {...ST} />
      <circle cx={cx} cy={cy} r={r} fill={skin} {...ST} />

      {hairStyle === 'short' && (
        <path
          d={`M ${cx - r} ${cy - 1} A ${r + 1} ${r + 1} 0 0 1 ${cx + r} ${cy - 1} Q ${cx + r * 0.35} ${cy - r * 0.55} ${cx - r * 0.15} ${cy - r * 0.45} Q ${cx - r * 0.65} ${cy - r * 0.42} ${cx - r} ${cy - 1} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {(hairStyle === 'bob' || hairStyle === 'bun' || hairStyle === 'ponytail' || hairStyle === 'parted') && (
        <path
          d={`M ${cx - r} ${cy} A ${r + 1} ${r + 1} 0 0 1 ${cx + r} ${cy} Q ${cx + r * 0.25} ${cy - r * 0.68} ${cx - r * 0.12} ${cy - r * 0.32} Q ${cx - r * 0.62} ${cy - r * 0.58} ${cx - r} ${cy} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {hairStyle === 'curly' && (
        <path
          d={`M ${cx - r - 1} ${cy} C ${cx - r - 3} ${cy - r - 5} ${cx + r + 3} ${cy - r - 5} ${cx + r + 1} ${cy} Q ${cx + r * 0.42} ${cy - r * 0.48} ${cx} ${cy - r * 0.36} Q ${cx - r * 0.42} ${cy - r * 0.48} ${cx - r - 1} ${cy} Z`}
          fill={hair}
          {...ST}
        />
      )}

      <circle cx={cx - r * 0.34} cy={cy + 1} r="1.9" fill="#1e2f47" />
      <circle cx={cx + r * 0.34} cy={cy + 1} r="1.9" fill="#1e2f47" />

      {glasses && (
        <g stroke="#1e2f47" strokeWidth="1.7" fill="none">
          <rect x={cx - r * 0.62} y={cy - 3.2} width={r * 0.52} height="8" rx="3" fill="#ffffff" fillOpacity="0.35" />
          <rect x={cx + r * 0.1} y={cy - 3.2} width={r * 0.52} height="8" rx="3" fill="#ffffff" fillOpacity="0.35" />
          <line x1={cx - r * 0.1} y1={cy + 0.5} x2={cx + r * 0.1} y2={cy + 0.5} />
        </g>
      )}

      {mask ? (
        <g>
          <line x1={cx - r + 1} y1={cy + 2} x2={cx - r * 0.66} y2={cy + 5} stroke="#1e2f47" strokeWidth="1.5" />
          <line x1={cx + r - 1} y1={cy + 2} x2={cx + r * 0.66} y2={cy + 5} stroke="#1e2f47" strokeWidth="1.5" />
          <rect
            x={cx - r * 0.68}
            y={cy + 3.5}
            width={r * 1.36}
            height={r * 0.66}
            rx="5"
            fill={mask}
            stroke="#1e2f47"
            strokeWidth="1.8"
          />
        </g>
      ) : (
        <g>
          <ellipse cx={cx - r * 0.48} cy={cy + 4.8} rx="2.8" ry="1.6" fill="#fca5a5" opacity="0.55" />
          <ellipse cx={cx + r * 0.48} cy={cy + 4.8} rx="2.8" ry="1.6" fill="#fca5a5" opacity="0.55" />
          <path
            d={`M ${cx - 4.2} ${cy + 6.2} Q ${cx} ${cy + 9.8} ${cx + 4.2} ${cy + 6.2}`}
            stroke="#1e2f47"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Healthcare and care work (8 terms)
     ======================================================================== */

  'child-care provider': () => (
    <VocabSvgCanvas bg="#fef8f0">
      {/* Playroom wall bunting & soft play mat */}
      <path d="M 30 22 Q 92 42 152 24 Q 212 42 274 22" stroke="#cbd5e1" strokeWidth="1.8" fill="none" />
      {[56, 86, 116, 188, 218, 248].map((bx, idx) => (
        <polygon
          key={bx}
          points={`${bx - 8},${idx % 2 === 0 ? 28 : 31} ${bx + 8},${idx % 2 === 0 ? 28 : 31} ${bx},${idx % 2 === 0 ? 44 : 47}`}
          fill={['#60a5fa', '#fbbf24', '#34d399', '#f472b6', '#a78bfa', '#fb923c'][idx]}
          stroke="#1e2f47"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ))}
      <ellipse cx="152" cy="158" rx="116" ry="18" fill="#fde68a" stroke="#eab308" strokeWidth="2" />

      {/* Caring adult provider on left */}
      <path
        d="M 68 156 L 74 106 Q 76 92 92 92 H 116 Q 132 92 134 106 L 140 156 Z"
        fill="#34d399"
        {...ST}
      />
      <path d="M 84 94 H 124 V 156 H 84 Z" fill="#fef3c7" {...ST} />
      <AvatarHead cx={104} cy={68} r={18} skin="#f3be96" hair="#5b3a29" hairStyle="bun" />
      <path d="M 126 112 Q 144 122 152 120" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" fill="none" />
      <path d="M 126 112 Q 144 122 152 120" stroke="#f3be96" strokeWidth="8.8" strokeLinecap="round" fill="none" />

      {/* Stacking toy blocks in center */}
      <rect x="144" y="136" width="22" height="20" rx="4" fill="#3b82f6" {...ST} />
      <rect x="168" y="136" width="22" height="20" rx="4" fill="#ef4444" {...ST} />
      <g className="vv-box vv-anim-float">
        <rect x="156" y="114" width="22" height="20" rx="4" fill="#fbbf24" {...ST} />
        <polygon points="167,96 155,112 179,112" fill="#a855f7" {...ST} />
      </g>

      {/* Happy toddler on right */}
      <path d="M 196 156 L 200 124 Q 202 114 214 114 H 228 Q 240 114 242 124 L 246 156 Z" fill="#60a5fa" {...ST} />
      <AvatarHead cx={221} cy={95} r={14.5} skin="#fbd3b4" hair="#92400e" hairStyle="curly" neck={false} />
      {/* Connected toddler arm & baby rattle */}
      <path d="M 203 125 L 193 126" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <path d="M 203 125 L 193 126" stroke="#60a5fa" strokeWidth="5.2" strokeLinecap="round" fill="none" />
      <line x1="193" y1="126" x2="184" y2="115" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="193" cy="126" r="4" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="182" cy="113" r="6" fill="#f472b6" {...ST_THIN} />

      {/* Warm care heart */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 158 66 C 145 55 147 41 155 41 C 159 41 161 45 161 47 C 161 45 163 41 167 41 C 175 41 177 55 164 66 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="2"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'dentist': () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={9} />
      {/* Overhead dental exam lamp & light cone */}
      <path d="M 196 14 V 30 L 176 42" stroke="#64748b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="158,48 242,148 158,148" fill="#fef08a" opacity="0.42" />
      <path d="M 156 38 Q 174 28 190 42 Z" fill="#cbd5e1" {...ST} />
      <ellipse cx="172" cy="41" rx="14" ry="5" fill="#fde047" {...ST_THIN} />

      {/* Dentist on left in sky scrubs & surgical mask */}
      <path d="M 48 164 L 54 106 Q 57 92 74 92 H 104 Q 121 92 124 106 L 130 164 Z" fill="#38bdf8" {...ST} />
      <polygon points="78,92 89,112 100,92" fill="#e0f2fe" {...ST_THIN} />
      <AvatarHead cx={89} cy={64} r={18} skin="#fbd3b4" hair="#1e293b" hairStyle="short" mask="#e0f2fe" />
      {/* Gloved hand holding angled dental mirror */}
      <path d="M 122 118 L 146 104" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" fill="none" />
      <path d="M 122 118 L 146 104" stroke="#38bdf8" strokeWidth="8.8" strokeLinecap="round" fill="none" />
      <line x1="146" y1="104" x2="176" y2="82" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="147" cy="103" r="5.5" fill="#99f6e4" {...ST_THIN} />
      <circle cx="182" cy="77" r="9" fill="#bae6fd" {...ST} />
      <line x1="178" y1="74" x2="185" y2="80" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

      {/* Gleaming white molar tooth */}
      <path
        d="M 192 78 C 192 62 209 60 218 68 C 227 60 244 62 244 78 C 244 96 239 112 235 134 C 233 145 225 145 222 132 C 220 122 216 122 214 132 C 211 145 203 145 201 134 C 197 112 192 96 192 78 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 201 76 Q 206 68 214 72" stroke="#dbeafe" strokeWidth="3" strokeLinecap="round" />
      <StarFourPoint cx={246} cy={60} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={54} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'doctor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={94} ry={9} />
      {/* Medical chart clipboard on right */}
      <rect x="190" y="42" width="76" height="106" rx="10" fill="#ffffff" {...ST} />
      <rect x="212" y="34" width="32" height="14" rx="5" fill="#64748b" {...ST} />
      <g className="vv-box vv-anim-heartbeat">
        <MedCross cx={228} cy={68} r={11} fill="#ef4444" />
      </g>
      <polyline
        points="202,104 214,104 220,90 227,116 234,98 240,104 254,104"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="204" y1="126" x2="252" y2="126" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="204" y1="136" x2="240" y2="136" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Doctor in white coat over blue shirt & tie */}
      <path d="M 56 164 L 64 100 Q 67 86 84 86 H 132 Q 149 86 152 100 L 160 164 Z" fill="#ffffff" {...ST} />
      <polygon points="94,86 108,128 122,86" fill="#dbeafe" {...ST_THIN} />
      <polygon points="105,92 111,92 113,122 108,128 103,122" fill="#2563eb" />
      {/* Coat lapels */}
      <polyline points="94,86 84,116 104,126" fill="none" {...ST_THIN} />
      <polyline points="122,86 132,116 112,126" fill="none" {...ST_THIN} />
      {/* Pocket + red cross badge */}
      <rect x="124" y="126" width="20" height="18" rx="3" fill="#f1f5f9" {...ST_THIN} />
      <MedCross cx={134} cy={135} r={5} fill="#ef4444" />

      <AvatarHead cx={108} cy={58} r={19} skin="#f3be96" hair="#334155" hairStyle="short" glasses />

      {/* Stethoscope draped around neck with chest piece */}
      <path
        d="M 91 84 C 86 114 96 138 116 138 C 136 138 156 122 166 104"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="169" cy="100" r="8.5" fill="#94a3b8" {...ST} />
      <circle cx="169" cy="100" r="3.5" fill="#e2e8f0" />
    </VocabSvgCanvas>
  ),

  'nurse': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={168} rx={96} ry={9} />
      {/* IV drip pole & bag on right */}
      <line x1="226" y1="26" x2="226" y2="162" stroke="#64748b" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 206 162 H 246" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <path d="M 204 28 H 246" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="192" y="34" width="28" height="42" rx="8" fill="#e0f2fe" {...ST} />
      <rect x="195" y="48" width="22" height="25" rx="5" fill="#38bdf8" opacity="0.65" />
      <MedCross cx={206} cy={44} r={4.5} fill="#ef4444" />
      <rect x="202" y="76" width="8" height="16" rx="3" fill="#ffffff" {...ST_THIN} />
      <circle cx="206" cy="81" r="2.3" fill="#0284c7" className="vv-anim-drip" />
      <path d="M 206 92 C 206 116 218 124 226 118" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Nurse in teal scrubs + classic white nurse cap with red cross */}
      <path d="M 60 164 L 68 102 Q 71 88 88 88 H 132 Q 149 88 152 102 L 160 164 Z" fill="#14b8a6" {...ST} />
      <polygon points="96,88 110,108 124,88" fill="#ccfbf1" {...ST_THIN} />
      <AvatarHead cx={110} cy={62} r={18} skin="#fbd3b4" hair="#78350f" hairStyle="bob" />
      {/* Nurse cap */}
      <polygon points="90,46 130,46 125,31 95,31" fill="#ffffff" {...ST} />
      <MedCross cx={110} cy={38.5} r={5} fill="#ef4444" />

      {/* Medicine tray held cleanly by hands */}
      <rect x="114" y="122" width="64" height="8" rx="4" fill="#cbd5e1" {...ST} />
      <circle cx="118" cy="126" r="5" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="174" cy="126" r="5" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 126 122 L 129 108 H 143 L 146 122 Z" fill="#fde68a" {...ST_THIN} />
      <rect x="154" y="106" width="8" height="16" rx="2" fill="#e0f2fe" {...ST_THIN} />
      <line x1="158" y1="99" x2="158" y2="106" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'paramedic': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={116} ry={9} />
      {/* Ambulance vehicle in right-center background */}
      <path
        d="M 126 52 H 236 L 266 88 V 146 H 126 Z"
        fill="#ffffff"
        {...ST}
      />
      <rect x="126" y="102" width="140" height="14" fill="#ef4444" />
      <polygon points="232,62 257,90 232,90" fill="#bae6fd" {...ST_THIN} />
      <MedCross cx={176} cy={78} r={13} fill="#2563eb" />
      {/* Flashing emergency roof siren */}
      <circle cx="192" cy="44" r="16" fill="#ef4444" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <rect x="178" y="42" width="14" height="10" rx="4" fill="#ef4444" {...ST_THIN} />
      <rect x="192" y="42" width="14" height="10" rx="4" fill="#3b82f6" {...ST_THIN} />
      <circle cx="158" cy="148" r="14" fill="#334155" {...ST} />
      <circle cx="158" cy="148" r="6" fill="#cbd5e1" />
      <circle cx="238" cy="148" r="14" fill="#334155" {...ST} />
      <circle cx="238" cy="148" r="6" fill="#cbd5e1" />

      {/* Paramedic in navy & neon high-vis stripes holding orange responder kit */}
      <path d="M 38 162 L 44 104 Q 46 92 60 92 H 92 Q 106 92 108 104 L 114 162 Z" fill="#1e3a8a" {...ST} />
      <rect x="43" y="118" width="66" height="9" fill="#fde047" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="41" y="136" width="70" height="9" fill="#fde047" stroke="#1e2f47" strokeWidth="1.5" />
      <AvatarHead cx={76} cy={66} r={17} skin="#dfa378" hair="#1e293b" hairStyle="short" />
      <path d="M 58 60 A 18 16 0 0 1 94 60 Z" fill="#1e3a8a" {...ST} />
      <path d="M 74 58 H 99" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />

      {/* Orange trauma responder bag */}
      <rect x="96" y="124" width="44" height="30" rx="6" fill="#f97316" {...ST} />
      <path d="M 109 124 V 117 H 127 V 124" fill="none" {...ST} />
      <circle cx="118" cy="139" r="8" fill="#ffffff" />
      <MedCross cx={118} cy={139} r={5.5} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'psychologist': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Calm thought cloud showing tangled thoughts becoming smooth clarity */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 148 82 C 136 82 132 68 140 60 C 138 44 156 34 172 42 C 184 30 212 32 220 46 C 236 44 248 58 242 72 C 250 84 238 96 222 94 H 154 C 146 94 144 86 148 82 Z"
          fill="#ffffff"
          {...ST}
        />
        {/* Tangled red/slate scribble on left of bubble */}
        <path
          d="M 152 68 C 146 54 168 48 160 72 C 152 84 174 58 166 52 C 158 46 174 78 162 76"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <DirectionArrow x1={178} y1={66} x2={196} y2={66} color="#7c3aed" width={2.6} head={6} />
        {/* Calm harmonious green-teal wave / heart-mind balance on right */}
        <circle cx="216" cy="66" r="13" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <path d="M 209 66 L 214 71 L 223 61" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="132" cy="92" r="4.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="122" cy="100" r="3" fill="#ffffff" {...ST_THIN} />

      {/* Armchair & Psychologist holding notepad and pen */}
      <rect x="44" y="88" width="84" height="74" rx="16" fill="#ddd6fe" {...ST} />
      <path d="M 56 164 L 62 106 Q 65 92 80 92 H 104 Q 119 92 122 106 L 128 164 Z" fill="#7c3aed" {...ST} />
      <polygon points="82,92 92,110 102,92" fill="#ede9fe" {...ST_THIN} />
      <AvatarHead cx={92} cy={64} r={18} skin="#f3be96" hair="#451a03" hairStyle="bun" glasses />

      {/* Notepad & pen */}
      <rect x="98" y="114" width="32" height="40" rx="4" transform="rotate(-8 114 134)" fill="#fef9c3" {...ST} />
      <line x1="104" y1="124" x2="122" y2="122" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="105" y1="132" x2="123" y2="130" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="124" y1="118" x2="142" y2="104" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />

      {/* Calm potted plant on side table */}
      <rect x="206" y="140" width="26" height="24" rx="4" fill="#d97706" {...ST} />
      <path d="M 219 140 Q 204 124 210 112 Q 220 120 219 140 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 219 140 Q 234 124 228 112 Q 218 120 219 140 Z" fill="#16a34a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'surgeon': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Overhead circular OR surgical dome light */}
      <line x1="152" y1="0" x2="152" y2="16" stroke="#64748b" strokeWidth="4" />
      <polygon points="108,34 62,172 242,172 196,34" fill="#fef9c3" opacity="0.38" />
      <path d="M 106 34 Q 152 10 198 34 Z" fill="#cbd5e1" {...ST} />
      {[124, 142, 162, 180].map((lx) => (
        <circle key={lx} cx={lx} cy="31" r="4.5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.4" />
      ))}

      {/* Vital signs ECG monitor in background */}
      <rect x="208" y="60" width="68" height="48" rx="7" fill="#0f172a" {...ST} />
      <g className="vv-box vv-anim-heartbeat">
        <polyline
          points="216,86 228,86 233,72 239,96 245,78 250,86 268,86"
          fill="none"
          stroke="#4ade80"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Surgeon in sterile surgical green gown, cap, mask & raised gloved hand with scalpel */}
      <path d="M 88 172 L 96 112 Q 98 96 116 96 H 160 Q 178 96 180 112 L 188 172 Z" fill="#0d9488" {...ST} />
      <AvatarHead cx={138} cy={70} r={18} skin="#fbd3b4" hair="#1e293b" hairStyle="none" mask="#99f6e4" />
      {/* Bouffant surgical cap */}
      <path d="M 118 62 C 116 44 160 44 158 62 Z" fill="#14b8a6" {...ST} />

      {/* Raised sterile gloved hand holding precision scalpel */}
      <path d="M 174 128 L 194 102" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" fill="none" />
      <path d="M 174 128 L 194 102" stroke="#0d9488" strokeWidth="9.8" strokeLinecap="round" fill="none" />
      <circle cx="196" cy="99" r="6" fill="#99f6e4" {...ST_THIN} />
      <line x1="196" y1="95" x2="208" y2="76" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="208,76 215,65 212,79" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'vet': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={110} ry={8} />
      {/* Vet clinic wall sign: paw inside medical badge */}
      <rect x="206" y="22" width="54" height="44" rx="10" fill="#ffffff" {...ST_THIN} />
      <circle cx="233" cy="48" r="6.5" fill="#16a34a" />
      <circle cx="223" cy="38" r="3.2" fill="#16a34a" />
      <circle cx="230" cy="34" r="3.2" fill="#16a34a" />
      <circle cx="237" cy="34" r="3.2" fill="#16a34a" />
      <circle cx="244" cy="38" r="3.2" fill="#16a34a" />

      {/* Vet in white coat over green scrubs on left */}
      <path d="M 44 166 L 52 102 Q 55 88 72 88 H 112 Q 129 88 132 102 L 140 166 Z" fill="#ffffff" {...ST} />
      <polygon points="80,88 92,116 104,88" fill="#4ade80" {...ST_THIN} />
      <AvatarHead cx={92} cy={60} r={18} skin="#f3be96" hair="#5b3a29" hairStyle="ponytail" />
      {/* Stethoscope reaching cute puppy on exam table */}
      <path d="M 78 86 C 76 116 124 124 176 112" fill="none" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="180" cy="111" r="6" fill="#94a3b8" {...ST_THIN} />

      {/* Stainless exam table */}
      <rect x="148" y="134" width="116" height="10" rx="4" fill="#cbd5e1" {...ST} />
      <line x1="168" y1="144" x2="168" y2="168" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="244" y1="144" x2="244" y2="168" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

      {/* Friendly golden puppy sitting on table with wagging tail */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '226px 124px' }}>
        <path d="M 226 124 Q 244 112 242 100" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      </g>
      <ellipse cx="204" cy="118" rx="22" ry="16" fill="#fbbf24" {...ST} />
      <rect x="186" y="120" width="8" height="14" rx="4" fill="#fbbf24" {...ST_THIN} />
      <rect x="212" y="120" width="8" height="14" rx="4" fill="#fbbf24" {...ST_THIN} />
      <circle cx="188" cy="94" r="15" fill="#fbbf24" {...ST} />
      <ellipse cx="199" cy="97" rx="5.2" ry="11" transform="rotate(-14 199 97)" fill="#b45309" {...ST_THIN} />
      <circle cx="183" cy="91" r="2.2" fill="#1e2f47" />
      <ellipse cx="175" cy="96" rx="3.4" ry="2.5" fill="#1e2f47" />
      <path d="M 177 101 Q 181 104 185 101" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      <g className="vv-box vv-anim-heartbeat">
        <MedCross cx={154} cy={78} r={7} fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Education, law, and public safety (7 terms)
     ======================================================================== */

  'firefighter': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Flickering orange/gold fire on right */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 218 162 C 198 148 202 114 218 96 C 216 112 226 114 232 84 C 248 104 252 120 256 104 C 272 124 268 152 248 162 Z"
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 226 162 C 216 150 220 128 232 114 C 236 128 244 124 246 138 C 250 150 244 160 238 162 Z"
          fill="#fde047"
        />
      </g>

      {/* Firefighter in turnout coat with reflective yellow stripes & red helmet */}
      <path d="M 46 164 L 54 102 Q 56 90 72 90 H 106 Q 122 90 124 102 L 132 164 Z" fill="#b91c1c" {...ST} />
      <rect x="51" y="122" width="76" height="8" fill="#fde047" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="49" y="142" width="80" height="8" fill="#fde047" stroke="#1e2f47" strokeWidth="1.5" />
      <AvatarHead cx={89} cy={68} r={17} skin="#fbd3b4" hair="#334155" hairStyle="none" />
      {/* Iconic firefighter helmet with shield */}
      <path d="M 64 60 Q 89 34 114 60 L 122 64 H 58 Z" fill="#ef4444" {...ST} />
      <polygon points="84,44 94,44 92,56 89,59 86,56" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Heavy fire hose & brass nozzle spraying water arc */}
      <path d="M 32 158 Q 62 146 92 126 L 136 118" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 32 158 Q 62 146 92 126 L 136 118" fill="none" stroke="#cbd5e1" strokeWidth="8.8" strokeLinecap="round" />
      <polygon points="136,113 152,115 152,121 136,123" fill="#eab308" {...ST_THIN} />

      {/* Animated water spray streams */}
      <g className="vv-box vv-anim-wave">
        <path d="M 154 117 Q 186 102 216 118" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
        <path d="M 154 118 Q 188 116 214 132" fill="none" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="212" cy="108" r="3.5" fill="#38bdf8" />
        <circle cx="220" cy="128" r="3" fill="#60a5fa" />
      </g>
    </VocabSvgCanvas>
  ),

  'judge': () => (
    <VocabSvgCanvas bg="#faf5ef">
      {/* Golden scales of justice on left */}
      <line x1="60" y1="54" x2="60" y2="122" stroke="#b45309" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="46" y="122" width="28" height="6" rx="3" fill="#b45309" {...ST_THIN} />
      <line x1="36" y1="64" x2="84" y2="64" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
      <polyline points="36,64 30,86 42,86 36,64" fill="none" stroke="#92400e" strokeWidth="1.6" />
      <path d="M 27 86 A 9 6 0 0 0 45 86 Z" fill="#fbbf24" {...ST_THIN} />
      <polyline points="84,64 78,86 90,86 84,64" fill="none" stroke="#92400e" strokeWidth="1.6" />
      <path d="M 75 86 A 9 6 0 0 0 93 86 Z" fill="#fbbf24" {...ST_THIN} />

      {/* Judge in black judicial robe behind tall wooden courtroom bench */}
      <path d="M 114 132 L 120 88 Q 123 76 138 76 H 170 Q 185 76 188 88 L 194 132 Z" fill="#1e293b" {...ST} />
      {/* White judicial jabot collar tabs */}
      <polygon points="148,78 153,78 151,98 145,98" fill="#ffffff" {...ST_THIN} />
      <polygon points="155,78 160,78 163,98 157,98" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={154} cy={52} r={18} skin="#f3be96" hair="#94a3b8" hairStyle="curly" glasses />

      {/* Connected arm & swinging wooden gavel & sound block */}
      <path d="M 178 96 L 190 112" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" fill="none" />
      <ellipse cx="228" cy="124" rx="16" ry="5" fill="#78350f" {...ST} />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '190px 112px' }}>
        <line x1="188" y1="112" x2="224" y2="96" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
        <rect
          x="216"
          y="84"
          width="14"
          height="24"
          rx="3"
          transform="rotate(-24 223 96)"
          fill="#b45309"
          {...ST}
        />
        <circle cx="191" cy="111" r="5.2" fill="#f3be96" {...ST_THIN} />
      </g>
      <path d="M 244 114 L 252 108 M 246 122 L 256 122" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />

      {/* Elevated wooden bench */}
      <rect x="34" y="126" width="236" height="44" rx="6" fill="#92400e" {...ST} />
      <rect x="28" y="122" width="248" height="10" rx="4" fill="#b45309" {...ST} />
      <rect x="52" y="138" width="84" height="22" rx="3" fill="#78350f" />
      <rect x="168" y="138" width="84" height="22" rx="3" fill="#78350f" />
    </VocabSvgCanvas>
  ),

  'lawyer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Thick burgundy law book resting solidly on leather briefcase */}
      <rect x="184" y="128" width="76" height="36" rx="6" fill="#78350f" {...ST} />
      <path d="M 210 128 V 121 H 234 V 128" fill="none" {...ST} />
      <rect x="217" y="141" width="10" height="8" rx="2" fill="#fbbf24" {...ST_THIN} />

      <rect x="195" y="76" width="54" height="45" rx="5" fill="#991b1b" {...ST} />
      <rect x="201" y="76" width="6" height="45" fill="#fbbf24" />
      <circle cx="227" cy="98" r="10" fill="none" stroke="#fbbf24" strokeWidth="2" />
      <line x1="227" y1="91" x2="227" y2="105" stroke="#fbbf24" strokeWidth="2" />
      <line x1="220" y1="95" x2="234" y2="95" stroke="#fbbf24" strokeWidth="2" />

      {/* Lawyer in sharp navy suit holding legal document */}
      <path d="M 52 164 L 60 98 Q 63 84 80 84 H 124 Q 141 84 144 98 L 152 164 Z" fill="#1e3a8a" {...ST} />
      <polygon points="88,84 102,124 116,84" fill="#ffffff" {...ST_THIN} />
      <polygon points="99,90 105,90 107,120 102,126 97,120" fill="#dc2626" />
      <circle cx="122" cy="102" r="3" fill="#fbbf24" />
      <AvatarHead cx={102} cy={56} r={18} skin="#fbd3b4" hair="#1e293b" hairStyle="short" />

      {/* Rolled contract scroll held cleanly */}
      <g className="vv-box vv-anim-float">
        <rect x="132" y="96" width="42" height="14" rx="7" transform="rotate(-18 153 103)" fill="#fef3c7" {...ST} />
        <circle cx="154" cy="104" r="5.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
        <circle cx="139" cy="109" r="5" fill="#fbd3b4" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'librarian': () => (
    <VocabSvgCanvas bg="#fdf8f2">
      {/* Tall wooden library bookshelf filled with colorful spines */}
      <rect x="26" y="20" width="122" height="144" rx="6" fill="#92400e" {...ST} />
      {[30, 74, 118].map((sy, row) => (
        <g key={sy}>
          <rect x="34" y={sy} width="106" height="36" fill="#451a03" />
          {[0, 1, 2, 3, 4, 5, 6].map((b) => {
            const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4']
            const h = 26 + ((b + row) % 3) * 4
            return (
              <rect
                key={b}
                x={38 + b * 14}
                y={sy + 36 - h}
                width="12"
                height={h}
                rx="2"
                fill={colors[(b + row * 2) % colors.length]}
                stroke="#1e2f47"
                strokeWidth="1.4"
              />
            )
          })}
        </g>
      ))}

      {/* Librarian with glasses holding stacked books & barcode scanner at desk */}
      <path d="M 168 156 L 174 100 Q 177 88 192 88 H 228 Q 243 88 246 100 L 252 156 Z" fill="#0d9488" {...ST} />
      <polygon points="196,88 210,108 224,88" fill="#fef3c7" {...ST_THIN} />
      <AvatarHead cx={210} cy={60} r={18} skin="#f3be96" hair="#78350f" hairStyle="bun" glasses />

      {/* Circulation counter & book stack with red laser scan line */}
      <rect x="148" y="142" width="132" height="28" rx="5" fill="#b45309" {...ST} />
      <rect x="164" y="128" width="44" height="14" rx="3" fill="#3b82f6" {...ST} />
      <rect x="168" y="131" width="38" height="8" rx="2" fill="#ffffff" />
      <rect x="168" y="114" width="42" height="14" rx="3" fill="#f59e0b" {...ST} />
      <g className="vv-anim-scan">
        <line x1="216" y1="126" x2="254" y2="126" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <rect x="222" y="132" width="28" height="10" rx="2" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'police officer': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Police cruiser on right with red/blue flashing lightbar */}
      <path d="M 152 106 L 170 78 H 238 L 260 106 H 274 V 144 H 146 V 106 Z" fill="#ffffff" {...ST} />
      <rect x="146" y="112" width="128" height="16" fill="#1e3a8a" />
      <polygon points="175,84 202,84 202,104 162,104" fill="#bae6fd" {...ST_THIN} />
      <polygon points="208,84 233,84 248,104 208,104" fill="#bae6fd" {...ST_THIN} />
      <circle cx="204" cy="70" r="15" fill="#3b82f6" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <rect x="190" y="68" width="14" height="9" rx="3" fill="#ef4444" {...ST_THIN} />
      <rect x="204" y="68" width="14" height="9" rx="3" fill="#2563eb" {...ST_THIN} />
      <circle cx="176" cy="146" r="13" fill="#1e293b" {...ST} />
      <circle cx="176" cy="146" r="5" fill="#cbd5e1" />
      <circle cx="244" cy="146" r="13" fill="#1e293b" {...ST} />
      <circle cx="244" cy="146" r="5" fill="#cbd5e1" />

      {/* Police officer in dark navy uniform, peaked cap & gold shield */}
      <path d="M 46 164 L 54 98 Q 57 86 74 86 H 112 Q 129 86 132 98 L 140 164 Z" fill="#172554" {...ST} />
      <polygon points="84,86 93,108 102,86" fill="#dbeafe" {...ST_THIN} />
      <polygon points="90,92 96,92 97,118 93,124 89,118" fill="#0f172a" />
      {/* Gold police shield badge on chest */}
      <polygon points="108,100 120,100 122,110 114,117 106,110" fill="#fbbf24" stroke="#92400e" strokeWidth="1.6" />

      <AvatarHead cx={93} cy={62} r={17} skin="#dfa378" hair="#1e293b" hairStyle="none" />
      {/* Peaked octagonal police cap */}
      <polygon points="66,46 93,36 120,46 114,56 72,56" fill="#1e3a8a" {...ST} />
      <path d="M 70 56 Q 93 62 116 56" fill="#0f172a" {...ST} />
      <circle cx="93" cy="47" r="4" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'security guard': () => (
    <VocabSvgCanvas bg="#eef2f7">
      <GroundShadow cx={152} cy={168} rx={110} ry={9} />
      {/* Surveillance wall of 4 CCTV monitors on right */}
      <rect x="164" y="28" width="112" height="82" rx="8" fill="#1e293b" {...ST} />
      {[
        [172, 36],
        [222, 36],
        [172, 72],
        [222, 72],
      ].map(([mx, my], idx) => (
        <g key={idx}>
          <rect x={mx} y={my} width="46" height="30" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          <path d={`M ${mx + 6} ${my + 24} L ${mx + 18} ${my + 14} L ${mx + 30} ${my + 20} L ${mx + 40} ${my + 10}`} stroke="#22c55e" strokeWidth="1.6" fill="none" />
          <circle cx={mx + 39} cy={my + 7} r="2.2" fill="#ef4444" />
        </g>
      ))}
      <g className="vv-anim-scan">
        <line x1="170" y1="68" x2="270" y2="68" stroke="#4ade80" strokeWidth="1.8" opacity="0.75" />
      </g>

      {/* Striped security gate arm below monitors */}
      <rect x="166" y="130" width="16" height="34" rx="3" fill="#f59e0b" {...ST} />
      <rect x="182" y="134" width="92" height="10" rx="4" fill="#ffffff" {...ST} />
      {[192, 214, 236, 258].map((sx) => (
        <polygon key={sx} points={`${sx},134 ${sx + 8},134 ${sx + 3},144 ${sx - 5},144`} fill="#ef4444" />
      ))}

      {/* Security guard in crisp sky-gray shirt with shoulder patch, ID badge & flashlight beam */}
      <path d="M 42 164 L 50 100 Q 53 88 70 88 H 108 Q 125 88 128 100 L 136 164 Z" fill="#cbd5e1" {...ST} />
      <polygon points="78,88 89,110 100,88" fill="#ffffff" {...ST_THIN} />
      <polygon points="86,94 92,94 93,124 89,130 85,124" fill="#1e293b" />
      <rect x="102" y="106" width="14" height="18" rx="2" fill="#ffffff" {...ST_THIN} />
      <rect x="104" y="109" width="10" height="5" fill="#3b82f6" />

      <AvatarHead cx={89} cy={62} r={18} skin="#f3be96" hair="#334155" hairStyle="short" />

      {/* Flashlight + yellow beam cone */}
      <polygon points="136,120 186,104 186,136" fill="#fde047" opacity="0.45" />
      <rect x="114" y="116" width="24" height="9" rx="3" fill="#1e293b" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'teacher': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Green classroom chalkboard in wooden frame */}
      <rect x="108" y="22" width="170" height="106" rx="8" fill="#166534" stroke="#92400e" strokeWidth="5" />
      <rect x="104" y="124" width="178" height="8" rx="3" fill="#b45309" {...ST_THIN} />
      {/* Chalk diagrams: geometric shapes & 1 + 2 = 3 */}
      <polygon points="140,86 158,52 176,86" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="212" cy="69" r="16" fill="none" stroke="#fde047" strokeWidth="2.4" strokeDasharray="5 4" />
      <text x="196" y="112" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">1 + 2 = 3</text>

      {/* Teacher on left pointing wooden stick at chalkboard */}
      <path d="M 34 168 L 42 104 Q 45 90 62 90 H 98 Q 115 90 118 104 L 126 168 Z" fill="#2563eb" {...ST} />
      <polygon points="68,90 80,114 92,90" fill="#fef3c7" {...ST_THIN} />
      <AvatarHead cx={80} cy={62} r={18} skin="#fbd3b4" hair="#78350f" hairStyle="bob" glasses />

      {/* Pointer stick animated gently */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '116px 116px' }}>
        <line x1="116" y1="116" x2="164" y2="74" stroke="#fde68a" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="164" cy="74" r="3" fill="#ef4444" />
      </g>

      {/* Red apple on desk corner */}
      <rect x="196" y="154" width="82" height="18" rx="4" fill="#b45309" {...ST} />
      <circle cx="238" cy="144" r="10" fill="#ef4444" {...ST_THIN} />
      <path d="M 238 134 Q 244 128 248 132" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Building, repair, and outdoor work (8 terms)
     ======================================================================== */

  'architect': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Unrolled royal-blue architectural blueprint sheet */}
      <rect x="34" y="28" width="166" height="122" rx="8" fill="#1d4ed8" {...ST} />
      <rect x="42" y="36" width="150" height="106" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
      {/* Grid & house elevation blueprint lines */}
      <line x1="42" y1="98" x2="192" y2="98" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 4" />
      <polygon points="68,86 116,52 164,86" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="78" y="86" width="76" height="44" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <rect x="108" y="104" width="16" height="26" fill="none" stroke="#bae6fd" strokeWidth="1.8" />
      <rect x="86" y="94" width="14" height="14" fill="none" stroke="#bae6fd" strokeWidth="1.8" />
      <rect x="132" y="94" width="14" height="14" fill="none" stroke="#bae6fd" strokeWidth="1.8" />

      {/* Rolled blueprint cylinder on left edge */}
      <rect x="26" y="24" width="16" height="130" rx="8" fill="#dbeafe" {...ST} />
      <ellipse cx="34" cy="32" rx="5" ry="3" fill="#2563eb" />

      {/* Yellow 45-deg drafting triangle ruler & drafting compass */}
      <polygon points="154,158 228,158 228,84" fill="#fbbf24" fillOpacity="0.88" {...ST} />
      <polygon points="180,146 216,146 216,110" fill="#eef5ff" {...ST_THIN} />

      {/* 3D white architectural scale model & compass on right */}
      <polygon points="224,70 250,54 276,70 250,84" fill="#ffffff" {...ST_THIN} />
      <polygon points="224,70 250,84 250,118 224,104" fill="#f8fafc" {...ST_THIN} />
      <polygon points="276,70 250,84 250,118 276,104" fill="#cbd5e1" {...ST_THIN} />

      {/* Drafting compass */}
      <g className="vv-box vv-anim-float">
        <circle cx="250" cy="128" r="4" fill="#64748b" {...ST_THIN} />
        <line x1="248" y1="131" x2="236" y2="162" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="252" y1="131" x2="264" y2="162" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'construction worker': () => (
    <VocabSvgCanvas bg="#fef9ee">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Crane cable & suspended steel I-beam */}
      <g className="vv-box vv-anim-float">
        <line x1="214" y1="10" x2="214" y2="40" stroke="#475569" strokeWidth="2.6" />
        <path d="M 214 40 Q 222 46 214 52" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="214" y1="52" x2="184" y2="70" stroke="#64748b" strokeWidth="2" />
        <line x1="214" y1="52" x2="244" y2="70" stroke="#64748b" strokeWidth="2" />
        <rect x="160" y="70" width="108" height="16" rx="3" fill="#ef4444" {...ST} />
        <line x1="164" y1="78" x2="264" y2="78" stroke="#991b1b" strokeWidth="3" />
      </g>

      {/* Partially built red brick wall on right */}
      {[
        [168, 144], [198, 144], [228, 144],
        [182, 126], [212, 126], [242, 126],
        [168, 108], [198, 108],
      ].map(([bx, by], idx) => (
        <rect key={idx} x={bx} y={by} width="28" height="16" rx="2" fill="#dc2626" {...ST_THIN} />
      ))}

      {/* Construction worker in yellow hard hat & bright orange reflective vest */}
      <path d="M 46 164 L 54 102 Q 56 90 72 90 H 108 Q 124 90 126 102 L 134 164 Z" fill="#f97316" {...ST} />
      <polygon points="76,90 90,116 104,90" fill="#3b82f6" {...ST_THIN} />
      <rect x="58" y="92" width="9" height="70" fill="#fde047" stroke="#1e2f47" strokeWidth="1.4" />
      <rect x="113" y="92" width="9" height="70" fill="#fde047" stroke="#1e2f47" strokeWidth="1.4" />
      <rect x="50" y="132" width="80" height="9" fill="#fde047" stroke="#1e2f47" strokeWidth="1.4" />

      <AvatarHead cx={90} cy={66} r={17} skin="#dfa378" hair="#1e293b" hairStyle="none" />
      {/* Domed yellow safety hard hat */}
      <path d="M 68 58 A 22 20 0 0 1 112 58 Z" fill="#facc15" {...ST} />
      <rect x="63" y="56" width="54" height="6" rx="3" fill="#eab308" {...ST} />
    </VocabSvgCanvas>
  ),

  'electrician': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Wall electrical breaker box & glowing bulb on right */}
      <rect x="172" y="42" width="76" height="104" rx="8" fill="#cbd5e1" {...ST} />
      <rect x="182" y="52" width="56" height="84" rx="4" fill="#334155" {...ST_THIN} />
      {/* Breaker switches & colorful wires */}
      {[60, 74, 88].map((sy, i) => (
        <g key={sy}>
          <rect x="190" y={sy} width="16" height="8" rx="2" fill={i === 1 ? '#ef4444' : '#22c55e'} />
          <rect x="214" y={sy} width="16" height="8" rx="2" fill="#22c55e" />
        </g>
      ))}
      <path d="M 196 132 C 180 132 166 112 152 114" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 212 132 C 194 146 170 126 154 122" fill="none" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" />

      {/* Lit yellow lightbulb above box */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '264px 44px' }}>
        <circle cx="264" cy="44" r="18" fill="#fef08a" opacity="0.55" />
      </g>
      <circle cx="264" cy="44" r="11" fill="#facc15" {...ST_THIN} />
      <rect x="259" y="54" width="10" height="7" rx="2" fill="#94a3b8" {...ST_THIN} />

      {/* Electrician in blue shirt, yellow safety cap & insulated pliers + spark */}
      <path d="M 44 164 L 52 102 Q 55 90 72 90 H 106 Q 123 90 126 102 L 134 164 Z" fill="#2563eb" {...ST} />
      <AvatarHead cx={89} cy={66} r={17} skin="#fbd3b4" hair="#334155" hairStyle="none" />
      <path d="M 70 58 A 19 17 0 0 1 108 58 Z" fill="#fbbf24" {...ST} />
      <polygon points="89,44 85,52 90,52 87,58 94,50 89,50" fill="#ef4444" />

      {/* Insulated pliers with steel jaws & electric lightning spark */}
      <polygon points="145,115 159,108 158,116 147,120" fill="#94a3b8" {...ST_THIN} />
      <polygon points="147,120 160,122 157,128 145,123" fill="#cbd5e1" {...ST_THIN} />
      <line x1="125" y1="124" x2="146" y2="117" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
      <line x1="125" y1="124" x2="146" y2="117" stroke="#ef4444" strokeWidth="4.4" strokeLinecap="round" />
      <line x1="127" y1="132" x2="146" y2="122" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
      <line x1="127" y1="132" x2="146" y2="122" stroke="#ef4444" strokeWidth="4.4" strokeLinecap="round" />
      <circle cx="146" cy="119" r="3.2" fill="#475569" stroke="#1e2f47" strokeWidth="1.4" />
      <circle cx="129" cy="127" r="5.5" fill="#fbd3b4" {...ST_THIN} />
      <polygon points="156,92 148,108 156,108 150,122 166,104 157,104" fill="#facc15" stroke="#ca8a04" strokeWidth="1.6" className="vv-box vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'engineer': () => (
    <VocabSvgCanvas bg="#f0f6ff">
      <GroundShadow cx={152} cy={168} rx={110} ry={9} />
      {/* Interlocking animated precision gears on right */}
      <GearWheel cx={204} cy={78} r={28} teeth={10} fill="#3b82f6" holeFill="#eff6ff" spinClass="vv-anim-spin" />
      <GearWheel cx={246} cy={116} r={20} teeth={8} fill="#f59e0b" holeFill="#eff6ff" spinClass="vv-anim-spin-ccw" />

      {/* Technical schematic board behind */}
      <rect x="150" y="132" width="114" height="30" rx="6" fill="#1e293b" {...ST} />
      <polyline points="162,152 182,140 202,148 228,138 252,144" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Engineer in white safety helmet, lab/tech vest, glasses & digital tablet */}
      <path d="M 44 164 L 52 100 Q 55 88 72 88 H 108 Q 125 88 128 100 L 136 164 Z" fill="#0284c7" {...ST} />
      <polygon points="76,88 90,114 104,88" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={90} cy={62} r={17.5} skin="#f3be96" hair="#1e293b" hairStyle="none" glasses />
      {/* White engineer hard hat */}
      <path d="M 69 54 A 21 18 0 0 1 111 54 Z" fill="#ffffff" {...ST} />
      <rect x="65" y="52" width="50" height="5" rx="2.5" fill="#cbd5e1" {...ST_THIN} />

      {/* CAD tablet held in hands */}
      <rect x="104" y="112" width="44" height="32" rx="5" fill="#1e293b" {...ST} />
      <rect x="109" y="117" width="34" height="22" rx="2" fill="#bae6fd" />
      <circle cx="126" cy="128" r="6" fill="none" stroke="#1d4ed8" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'farmer': () => (
    <VocabSvgCanvas bg="#eef9ff">
      {/* Sunny sky + rolling green farmland hills */}
      <SunWithRays cx={256} cy={40} r={16} rayLen={6} />
      <path d="M 0 132 Q 96 106 196 126 T 304 120 V 192 H 0 Z" fill="#4ade80" />
      <path d="M 0 148 Q 112 132 220 146 T 304 142 V 192 H 0 Z" fill="#16a34a" />

      {/* Red barn on right horizon */}
      <polygon points="196,86 226,64 256,86 256,128 196,128" fill="#dc2626" {...ST} />
      <polyline points="192,88 226,62 260,88" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <rect x="214" y="98" width="24" height="30" fill="#991b1b" stroke="#ffffff" strokeWidth="2" />
      <line x1="214" y1="98" x2="238" y2="128" stroke="#ffffff" strokeWidth="1.8" />
      <line x1="238" y1="98" x2="214" y2="128" stroke="#ffffff" strokeWidth="1.8" />

      {/* Swaying golden wheat stalks */}
      <g className="vv-box vv-anim-wave">
        {[154, 168, 182].map((wx) => (
          <g key={wx}>
            <line x1={wx} y1="158" x2={wx} y2="108" stroke="#eab308" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx={wx - 4} cy="116" rx="4" ry="2.5" transform={`rotate(-30 ${wx - 4} 116)`} fill="#facc15" />
            <ellipse cx={wx + 4} cy="122" rx="4" ry="2.5" transform={`rotate(30 ${wx + 4} 122)`} fill="#facc15" />
            <ellipse cx={wx - 4} cy="128" rx="4" ry="2.5" transform={`rotate(-30 ${wx - 4} 128)`} fill="#facc15" />
          </g>
        ))}
      </g>

      {/* Farmer in straw hat & blue denim overalls holding pitchfork */}
      <path d="M 48 168 L 56 106 Q 58 94 74 94 H 106 Q 122 94 124 106 L 132 168 Z" fill="#ef4444" {...ST} />
      <rect x="64" y="108" width="52" height="60" rx="4" fill="#2563eb" {...ST} />
      <rect x="68" y="94" width="8" height="20" fill="#2563eb" {...ST_THIN} />
      <rect x="104" y="94" width="8" height="20" fill="#2563eb" {...ST_THIN} />
      <AvatarHead cx={90} cy={68} r={17} skin="#f3be96" hair="#78350f" hairStyle="none" />
      {/* Wide-brim straw hat */}
      <ellipse cx="90" cy="54" rx="30" ry="6" fill="#fde047" {...ST} />
      <path d="M 72 54 Q 90 32 108 54 Z" fill="#facc15" {...ST} />
      <rect x="73" y="49" width="34" height="4" fill="#dc2626" />

      {/* Pitchfork */}
      <line x1="136" y1="168" x2="136" y2="76" stroke="#92400e" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 124 54 V 74 Q 124 80 136 80 Q 148 80 148 74 V 54" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="136" y1="54" x2="136" y2="80" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'gardener': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Soil flowerbed & blooming tulips on right */}
      <rect x="168" y="148" width="108" height="20" rx="8" fill="#78350f" {...ST} />
      {[190, 222, 254].map((fx, idx) => (
        <g key={fx}>
          <line x1={fx} y1="148" x2={fx} y2="114" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx={fx - 7} cy="134" rx="7" ry="3.5" transform={`rotate(-25 ${fx - 7} 134)`} fill="#22c55e" />
          <path
            d={`M ${fx - 10} 102 C ${fx - 12} 118 ${fx + 12} 118 ${fx + 10} 102 L ${fx + 4} 108 L ${fx} 100 L ${fx - 4} 108 Z`}
            fill={['#f43f5e', '#fbbf24', '#a855f7'][idx]}
            stroke="#1e2f47"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Gardener in green apron pouring green watering can */}
      <path d="M 42 166 L 50 104 Q 53 92 68 92 H 102 Q 117 92 120 104 L 128 166 Z" fill="#fef3c7" {...ST} />
      <rect x="58" y="104" width="54" height="62" rx="4" fill="#16a34a" {...ST} />
      <AvatarHead cx={85} cy={66} r={17} skin="#fbd3b4" hair="#92400e" hairStyle="ponytail" />
      <ellipse cx="85" cy="52" rx="26" ry="5.5" fill="#fde68a" {...ST} />
      <path d="M 69 52 Q 85 34 101 52 Z" fill="#fde68a" {...ST} />

      {/* Green watering can + animated falling water drops */}
      <rect x="126" y="88" width="34" height="28" rx="5" fill="#10b981" {...ST} />
      <path d="M 126 94 C 112 94 112 112 126 112" fill="none" {...ST} />
      <line x1="160" y1="106" x2="184" y2="92" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="186" cy="91" rx="4" ry="7" transform="rotate(30 186 91)" fill="#34d399" {...ST_THIN} />

      <line x1="194" y1="98" x2="198" y2="108" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="204" y1="94" x2="208" y2="104" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="214" y1="98" x2="218" y2="108" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-3" />
    </VocabSvgCanvas>
  ),

  'mechanic': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={9} />
      {/* Car front with propped-open hood on right */}
      <path d="M 158 114 H 268 V 150 H 152 L 158 114 Z" fill="#ef4444" {...ST} />
      {/* Open hood angled up */}
      <line x1="256" y1="114" x2="168" y2="66" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
      <line x1="256" y1="114" x2="168" y2="66" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
      <line x1="196" y1="114" x2="188" y2="78" stroke="#64748b" strokeWidth="2.4" />
      {/* Engine block + rising steam */}
      <rect x="176" y="98" width="44" height="16" rx="3" fill="#475569" {...ST_THIN} />
      <path d="M 192 92 Q 186 80 194 72" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam" />
      <circle cx="230" cy="150" r="15" fill="#1e293b" {...ST} />
      <circle cx="230" cy="150" r="6" fill="#cbd5e1" />

      {/* Mechanic in navy coveralls & cap swinging chrome open-end wrench */}
      <path d="M 40 164 L 48 102 Q 51 90 68 90 H 102 Q 119 90 122 102 L 130 164 Z" fill="#1d4ed8" {...ST} />
      <line x1="85" y1="90" x2="85" y2="164" stroke="#1e2f47" strokeWidth="2" />
      <AvatarHead cx={85} cy={64} r={17} skin="#dfa378" hair="#1e293b" hairStyle="none" />
      <path d="M 67 58 A 18 16 0 0 1 103 58 Z" fill="#1d4ed8" {...ST} />
      <path d="M 85 56 H 110" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Animated chrome wrench */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '128px 120px' }}>
        <line x1="126" y1="122" x2="164" y2="96" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <line x1="126" y1="122" x2="164" y2="96" stroke="#94a3b8" strokeWidth="5.8" strokeLinecap="round" />
        <path d="M 162 88 A 9 9 0 1 1 170 102 L 164 96 Z" fill="#cbd5e1" {...ST_THIN} />
        <circle cx="128" cy="121" r="5.5" fill="#dfa378" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'plumber': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={168} rx={110} ry={9} />
      {/* Green/teal U-bend water pipe assembly with valve wheel */}
      <path
        d="M 256 44 H 214 V 114 A 20 20 0 0 1 174 114 V 78 H 146"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="20.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 256 44 H 214 V 114 A 20 20 0 0 1 174 114 V 78 H 146"
        fill="none"
        stroke="#0d9488"
        strokeWidth="15.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pipe joint collar + water droplet */}
      <rect x="165" y="92" width="18" height="10" rx="2" fill="#5eead4" {...ST} />
      <circle cx="194" cy="138" r="4" fill="#38bdf8" className="vv-anim-drip" />
      {/* Red shutoff valve wheel */}
      <circle cx="214" cy="72" r="12" fill="none" stroke="#ef4444" strokeWidth="4" />
      <circle cx="214" cy="72" r="4" fill="#ef4444" />

      {/* Plumber in cap & blue overalls tightening joint with heavy red pipe wrench */}
      <path d="M 38 164 L 46 104 Q 49 92 66 92 H 98 Q 115 92 118 104 L 126 164 Z" fill="#f59e0b" {...ST} />
      <rect x="54" y="106" width="56" height="58" rx="4" fill="#2563eb" {...ST} />
      <AvatarHead cx={82} cy={66} r={17} skin="#fbd3b4" hair="#78350f" hairStyle="short" />

      {/* Heavy red pipe wrench on joint */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '174px 97px' }}>
        <line x1="122" y1="120" x2="170" y2="98" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
        <line x1="122" y1="120" x2="170" y2="98" stroke="#ef4444" strokeWidth="6.2" strokeLinecap="round" />
        <rect x="164" y="88" width="16" height="16" rx="3" fill="#dc2626" {...ST_THIN} />
        <circle cx="124" cy="119" r="5.5" fill="#fbd3b4" {...ST_THIN} />
      </g>

      {/* Plunger standing at right */}
      <line x1="258" y1="112" x2="258" y2="152" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
      <path d="M 244 164 A 14 12 0 0 1 272 164 Z" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Art, design, and media (7 terms)
     ======================================================================== */

  'actor': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Golden theatrical spotlight cone onto wooden stage */}
      <polygon points="152,10 86,164 218,164" fill="#fef08a" opacity="0.24" />
      <rect x="0" y="152" width="304" height="40" fill="#92400e" {...ST} />
      <ellipse cx="152" cy="164" rx="58" ry="9" fill="#fde047" opacity="0.38" />

      {/* Crimson stage curtains left & right */}
      <path d="M 0 0 H 54 Q 42 78 28 154 H 0 Z" fill="#dc2626" {...ST} />
      <path d="M 304 0 H 250 Q 262 78 276 154 H 304 Z" fill="#dc2626" {...ST} />

      {/* Twin theatrical masks floating in upper right */}
      <g className="vv-box vv-anim-float">
        <path d="M 204 42 H 230 V 62 Q 217 76 204 62 Z" fill="#ffffff" {...ST_THIN} />
        <circle cx="212" cy="52" r="1.8" fill="#1e2f47" />
        <circle cx="222" cy="52" r="1.8" fill="#1e2f47" />
        <path d="M 211 58 Q 217 65 223 58" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 224 52 H 250 V 72 Q 237 86 224 72 Z" fill="#fde68a" {...ST_THIN} />
        <circle cx="232" cy="62" r="1.8" fill="#1e2f47" />
        <circle cx="242" cy="62" r="1.8" fill="#1e2f47" />
        <path d="M 231 72 Q 237 65 243 72" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Actor performing expressively in center spotlight + clapperboard on left */}
      <path d="M 122 158 L 130 100 Q 132 88 144 88 H 160 Q 172 88 174 100 L 182 158 Z" fill="#7c3aed" {...ST} />
      <path d="M 140 88 L 152 108 L 164 88" fill="#fef3c7" {...ST_THIN} />
      <path d="M 172 98 L 202 74" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" fill="none" />
      <path d="M 172 98 L 202 74" stroke="#7c3aed" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="204" cy="72" r="5" fill="#fbd3b4" {...ST_THIN} />
      <AvatarHead cx={152} cy={62} r={17} skin="#fbd3b4" hair="#451a03" hairStyle="curly" />
      <StarFourPoint cx={98} cy={66} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Film clapperboard */}
      <rect x="52" y="114" width="44" height="32" rx="3" fill="#1e293b" stroke="#ffffff" strokeWidth="1.8" />
      <rect x="52" y="105" width="44" height="9" rx="2" transform="rotate(-12 52 114)" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'artist': () => (
    <VocabSvgCanvas bg="#fdf6ee">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Wooden studio easel & colorful canvas on right */}
      <line x1="212" y1="26" x2="178" y2="168" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="212" y1="26" x2="246" y2="168" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="212" y1="34" x2="212" y2="166" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="172" y="44" width="82" height="74" rx="5" fill="#ffffff" {...ST} />
      {/* Landscape painting on canvas */}
      <rect x="178" y="50" width="70" height="62" fill="#bae6fd" />
      <circle cx="230" cy="66" r="9" fill="#fbbf24" />
      <path d="M 178 96 Q 198 76 218 92 T 248 88 V 112 H 178 Z" fill="#22c55e" />
      <rect x="166" y="118" width="94" height="7" rx="3" fill="#b45309" {...ST_THIN} />

      {/* Artist in purple beret & smock holding paint palette & brush */}
      <path d="M 46 166 L 54 102 Q 57 90 74 90 H 110 Q 127 90 130 102 L 138 166 Z" fill="#f59e0b" {...ST} />
      <path d="M 78 90 Q 92 106 106 90" fill="#ef4444" {...ST_THIN} />
      <AvatarHead cx={92} cy={64} r={17.5} skin="#fbd3b4" hair="#451a03" hairStyle="bob" />
      {/* Slanted French beret */}
      <ellipse cx="90" cy="46" rx="22" ry="8" transform="rotate(-12 90 46)" fill="#7c3aed" {...ST} />
      <line x1="88" y1="36" x2="90" y2="40" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      {/* Wooden palette with bright paint dabs */}
      <ellipse cx="122" cy="132" rx="26" ry="17" fill="#fde68a" {...ST} />
      <circle cx="108" cy="132" r="4" fill="#fdf6ee" {...ST_THIN} />
      <circle cx="118" cy="122" r="3.8" fill="#ef4444" />
      <circle cx="130" cy="124" r="3.8" fill="#3b82f6" />
      <circle cx="136" cy="134" r="3.8" fill="#22c55e" />
      <circle cx="124" cy="140" r="3.8" fill="#a855f7" />

      {/* Brush painting canvas */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '142px 108px' }}>
        <line x1="138" y1="110" x2="184" y2="82" stroke="#78350f" strokeWidth="3.6" strokeLinecap="round" />
        <ellipse cx="187" cy="80" rx="5" ry="3" transform="rotate(-30 187 80)" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'designer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Wide design display showing Bezier curve & vector anchor handles */}
      <rect x="52" y="24" width="154" height="102" rx="10" fill="#1e293b" {...ST} />
      <rect x="60" y="32" width="138" height="82" rx="5" fill="#ffffff" />
      <rect x="116" y="126" width="26" height="18" fill="#94a3b8" {...ST} />
      <rect x="96" y="144" width="66" height="7" rx="3.5" fill="#cbd5e1" {...ST} />

      {/* Vector layout grid & Bezier handles inside screen */}
      <rect x="70" y="42" width="38" height="62" rx="5" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.6" />
      <path d="M 120 96 C 126 48 168 48 184 86" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
      <line x1="126" y1="48" x2="168" y2="48" stroke="#ec4899" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="126" cy="48" r="4" fill="#ec4899" />
      <circle cx="168" cy="48" r="4" fill="#ec4899" />
      <rect x="150" y="44" width="8" height="8" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />

      {/* Rainbow swatch fan & stylus pen tablet on right */}
      {[
        [-28, '#ef4444'],
        [-10, '#f59e0b'],
        [8, '#10b981'],
        [26, '#3b82f6'],
      ].map(([deg, col], idx) => (
        <rect
          key={idx}
          x="230"
          y="42"
          width="22"
          height="62"
          rx="5"
          transform={`rotate(${deg} 241 98)`}
          fill={col}
          {...ST_THIN}
        />
      ))}
      <circle cx="241" cy="96" r="3" fill="#ffffff" />

      {/* Pen tablet & floating stylus */}
      <rect x="186" y="132" width="84" height="32" rx="6" fill="#334155" {...ST} />
      <g className="vv-box vv-anim-float">
        <line x1="224" y1="144" x2="254" y2="108" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
        <polygon points="224,144 219,150 227,147" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'fashion designer': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Dressmaker mannequin bust with draped crimson gown & yellow tape measure */}
      <line x1="96" y1="130" x2="96" y2="166" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 74 166 Q 96 156 118 166" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <rect x="90" y="30" width="12" height="12" rx="4" fill="#b45309" {...ST_THIN} />
      {/* Draped couture dress on mannequin */}
      <path
        d="M 76 46 Q 96 40 116 46 L 110 82 L 132 138 Q 96 148 60 138 L 82 82 Z"
        fill="#e11d48"
        {...ST}
      />
      {/* Yellow tailor measuring tape draped across torso */}
      <path d="M 80 48 Q 98 84 112 78" fill="none" stroke="#facc15" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 80 48 Q 98 84 112 78" fill="none" stroke="#1e2f47" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Fashion designer on right with sketchpad & tailor shears */}
      <rect x="164" y="34" width="64" height="82" rx="6" fill="#ffffff" {...ST} />
      <polygon points="196,50 184,96 208,96" fill="#a855f7" opacity="0.75" stroke="#6b21a8" strokeWidth="1.6" />
      <StarFourPoint cx={246} cy={46} r={8} fill="#f472b6" className="vv-anim-twinkle" />

      {/* Spool of thread & tailor scissors */}
      <rect x="166" y="132" width="22" height="28" rx="3" fill="#38bdf8" {...ST} />
      <rect x="162" y="128" width="30" height="6" rx="2" fill="#b45309" {...ST_THIN} />
      <rect x="162" y="158" width="30" height="6" rx="2" fill="#b45309" {...ST_THIN} />

      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '234px 144px' }}>
        <line x1="216" y1="156" x2="262" y2="128" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="216" y1="132" x2="262" y2="154" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="212" cy="158" r="6" fill="none" {...ST} />
        <circle cx="212" cy="130" r="6" fill="none" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'journalist': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Newspaper layout card in background right (geometric bars only, zero words) */}
      <rect x="178" y="38" width="90" height="114" rx="8" fill="#ffffff" {...ST} />
      <rect x="190" y="50" width="66" height="12" rx="3" fill="#1e293b" />
      <rect x="190" y="70" width="34" height="34" rx="4" fill="#60a5fa" />
      <line x1="232" y1="74" x2="256" y2="74" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="232" y1="84" x2="256" y2="84" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="232" y1="94" x2="250" y2="94" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="190" y1="118" x2="256" y2="118" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="190" y1="130" x2="246" y2="130" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Journalist in trench/blazer holding press microphone & spiral notebook */}
      <path d="M 42 164 L 50 100 Q 53 88 70 88 H 108 Q 125 88 128 100 L 136 164 Z" fill="#d97706" {...ST} />
      <polygon points="76,88 89,116 102,88" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={89} cy={60} r={18} skin="#f3be96" hair="#1e293b" hairStyle="bob" />

      {/* Reporter spiral pad */}
      <rect x="52" y="118" width="28" height="36" rx="3" fill="#fef08a" {...ST_THIN} />
      <line x1="58" y1="128" x2="74" y2="128" stroke="#94a3b8" strokeWidth="2" />
      <line x1="58" y1="136" x2="74" y2="136" stroke="#94a3b8" strokeWidth="2" />

      {/* Handheld broadcast microphone + sound pulse */}
      <circle cx="152" cy="86" r="16" fill="#ef4444" opacity="0.24" className="vv-box vv-anim-pulse-ring" />
      <line x1="138" y1="116" x2="149" y2="94" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <rect x="141" y="96" width="16" height="10" rx="2" transform="rotate(-24 149 101)" fill="#2563eb" {...ST_THIN} />
      <circle cx="152" cy="86" r="9.5" fill="#ef4444" {...ST} />
    </VocabSvgCanvas>
  ),

  'musician': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Floating musical notes */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="206" cy="68" rx="6" ry="4.5" transform="rotate(-20 206 68)" fill="#7c3aed" />
        <line x1="211" y1="67" x2="211" y2="42" stroke="#7c3aed" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 211 42 Q 222 46 220 56" fill="none" stroke="#7c3aed" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <ellipse cx="242" cy="92" rx="5.5" ry="4" transform="rotate(-20 242 92)" fill="#ec4899" />
        <ellipse cx="262" cy="86" rx="5.5" ry="4" transform="rotate(-20 262 86)" fill="#ec4899" />
        <polyline points="247,91 247,66 267,60 267,85" fill="none" stroke="#ec4899" strokeWidth="2.6" strokeLinejoin="round" />
      </g>

      {/* Musician playing warm acoustic guitar */}
      <path d="M 74 164 L 82 100 Q 85 88 102 88 H 138 Q 155 88 158 100 L 166 164 Z" fill="#4f46e5" {...ST} />
      <AvatarHead cx={120} cy={60} r={18} skin="#dfa378" hair="#1e293b" hairStyle="curly" />

      {/* Detailed figure-8 acoustic guitar body & fretboard */}
      <g transform="rotate(-18 140 126)">
        <circle cx="114" cy="130" r="24" fill="#d97706" {...ST} />
        <circle cx="142" cy="128" r="18" fill="#d97706" {...ST} />
        <path d="M 114 108 Q 130 114 142 111 L 142 145 Q 130 142 114 152 Z" fill="#d97706" />
        <circle cx="132" cy="129" r="8" fill="#451a03" stroke="#fde68a" strokeWidth="2" />
        <rect x="158" y="124" width="54" height="8" rx="2" fill="#78350f" {...ST_THIN} />
        <rect x="210" y="122" width="14" height="12" rx="3" fill="#92400e" {...ST_THIN} />
        <rect x="104" y="121" width="5" height="16" rx="1.5" fill="#451a03" />
      </g>
    </VocabSvgCanvas>
  ),

  'photographer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Framed instant photo prints on right */}
      <g transform="rotate(8 232 98)">
        <rect x="198" y="56" width="68" height="80" rx="5" fill="#ffffff" {...ST} />
        <rect x="205" y="63" width="54" height="52" fill="#bae6fd" />
        <circle cx="244" cy="76" r="6" fill="#fbbf24" />
        <polygon points="205,115 224,90 242,115" fill="#16a34a" />
        <polygon points="228,115 244,96 259,115" fill="#15803d" />
      </g>

      {/* Photographer holding DSLR camera & bright flash burst */}
      <path d="M 52 164 L 60 102 Q 63 90 80 90 H 118 Q 135 90 138 102 L 146 164 Z" fill="#0d9488" {...ST} />
      <AvatarHead cx={99} cy={62} r={18} skin="#fbd3b4" hair="#5b3a29" hairStyle="short" />

      {/* DSLR camera body & multi-ring lens */}
      <rect x="86" y="88" width="58" height="38" rx="7" fill="#1e293b" {...ST} />
      <polygon points="102,88 108,78 126,78 132,88" fill="#334155" {...ST_THIN} />
      <rect x="92" y="83" width="10" height="5" rx="2" fill="#ef4444" />
      <circle cx="117" cy="107" r="15" fill="#475569" {...ST} />
      <circle cx="117" cy="107" r="10" fill="#0ea5e9" {...ST_THIN} />
      <circle cx="113" cy="103" r="3" fill="#ffffff" opacity="0.85" />

      {/* Camera flash starburst */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '166px 68px' }}>
        <StarFourPoint cx={166} cy={68} r={16} fill="#fde047" />
        <StarFourPoint cx={166} cy={68} r={9} fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Service, hospitality, and transportation roles (16 terms)
     ======================================================================== */

  'butcher': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Hanging sausage links on top-right rail */}
      <line x1="176" y1="26" x2="274" y2="26" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      {[196, 236].map((hx) => (
        <g key={hx}>
          <line x1={hx} y1="26" x2={hx} y2="38" stroke="#475569" strokeWidth="2" />
          <ellipse cx={hx} cy="50" rx="7" ry="13" fill="#b91c1c" {...ST_THIN} />
          <ellipse cx={hx} cy="78" rx="7" ry="13" fill="#b91c1c" {...ST_THIN} />
        </g>
      ))}

      {/* Butcher in white shirt & red-white striped apron */}
      <path d="M 48 148 L 56 96 Q 58 84 74 84 H 108 Q 124 84 126 96 L 134 148 Z" fill="#ffffff" {...ST} />
      <rect x="64" y="96" width="54" height="52" fill="#fee2e2" {...ST_THIN} />
      {[72, 84, 96, 108].map((sx) => (
        <line key={sx} x1={sx} y1="96" x2={sx} y2="148" stroke="#dc2626" strokeWidth="3.5" />
      ))}
      <AvatarHead cx={91} cy={58} r={17.5} skin="#fbd3b4" hair="#451a03" hairStyle="short" />

      {/* Swinging rectangular meat cleaver */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '134px 114px' }}>
        <line x1="128" y1="114" x2="148" y2="104" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
        <polygon points="146,102 180,86 188,108 154,122" fill="#cbd5e1" {...ST} />
        <circle cx="177" cy="94" r="2.5" fill="#fff5f5" />
      </g>

      {/* Wooden butcher block counter & marbled T-bone / rib cut */}
      <rect x="34" y="142" width="238" height="26" rx="5" fill="#d97706" {...ST} />
      <ellipse cx="216" cy="134" rx="28" ry="12" fill="#ef4444" {...ST} />
      <path d="M 202 134 Q 216 128 230 135" fill="none" stroke="#fee2e2" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="234" cy="134" r="5" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'chef': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Chef in tall pleated white toque hat & double-breasted jacket */}
      <path d="M 52 164 L 60 104 Q 63 92 80 92 H 118 Q 135 92 138 104 L 146 164 Z" fill="#ffffff" {...ST} />
      {/* Red neckerchief & double row of buttons */}
      <polygon points="84,92 99,112 114,92" fill="#ef4444" {...ST_THIN} />
      {[118, 132, 146].map((by) => (
        <g key={by}>
          <circle cx="88" cy={by} r="2.3" fill="#1e2f47" />
          <circle cx="110" cy={by} r="2.3" fill="#1e2f47" />
        </g>
      ))}
      <AvatarHead cx={99} cy={68} r={17} skin="#f3be96" hair="#1e293b" hairStyle="short" />
      {/* Tall pleated white chef toque */}
      <rect x="81" y="42" width="36" height="12" rx="2" fill="#ffffff" {...ST} />
      <path
        d="M 79 42 C 68 38 72 20 86 24 C 92 14 106 14 112 24 C 126 20 130 38 119 42 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Sizzling skillet over stove flame + rising steam */}
      <rect x="172" y="146" width="96" height="18" rx="4" fill="#475569" {...ST} />
      <g className="vv-box vv-anim-flame">
        <polygon points="204,146 212,132 220,146" fill="#f97316" />
        <polygon points="220,146 228,130 236,146" fill="#38bdf8" />
      </g>
      <line x1="140" y1="120" x2="184" y2="120" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 182 114 H 256 L 248 130 H 190 Z" fill="#334155" {...ST} />
      <path d="M 206 106 Q 200 92 208 80" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 228 104 Q 222 90 230 78" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'cleaner': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Gleaming glass window pane on right with sparkles */}
      <rect x="164" y="28" width="104" height="92" rx="8" fill="#bae6fd" {...ST} />
      <line x1="216" y1="28" x2="216" y2="120" stroke="#ffffff" strokeWidth="3" />
      <line x1="164" y1="74" x2="268" y2="74" stroke="#ffffff" strokeWidth="3" />
      <line x1="176" y1="54" x2="196" y2="38" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <StarFourPoint cx={244} cy={50} r={9} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={190} cy={96} r={7} fill="#fde047" className="vv-anim-twinkle-2" />

      {/* Cleaner in apron & yellow gloves wiping window + spray bottle + vacuum */}
      <path d="M 46 166 L 54 102 Q 57 90 74 90 H 106 Q 123 90 126 102 L 134 166 Z" fill="#38bdf8" {...ST} />
      <rect x="62" y="102" width="56" height="64" rx="4" fill="#0284c7" {...ST} />
      <AvatarHead cx={90} cy={64} r={17.5} skin="#fbd3b4" hair="#5b3a29" hairStyle="bun" />

      {/* Wiping arm with squeegee/cloth on glass */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '126px 106px' }}>
        <line x1="126" y1="106" x2="174" y2="82" stroke="#1e2f47" strokeWidth="12.2" strokeLinecap="round" />
        <line x1="126" y1="106" x2="174" y2="82" stroke="#fde047" strokeWidth="8" strokeLinecap="round" />
        <rect x="166" y="70" width="18" height="22" rx="4" fill="#facc15" {...ST_THIN} />
      </g>

      {/* Canister vacuum cleaner on right floor */}
      <ellipse cx="228" cy="154" rx="22" ry="13" fill="#ef4444" {...ST} />
      <circle cx="218" cy="164" r="5" fill="#1e293b" />
      <circle cx="240" cy="164" r="5" fill="#1e293b" />
      <path d="M 206 152 Q 178 142 174 164 H 158" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <rect x="148" y="160" width="20" height="7" rx="3" fill="#1e293b" />
    </VocabSvgCanvas>
  ),

  'driver': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <clipPath id={`${uid}-windshield`}>
          <rect x="24" y="18" width="256" height="96" rx="12" />
        </clipPath>
      </defs>
      {/* Windshield view of highway road with moving center dashes */}
      <g clipPath={`url(#${uid}-windshield)`}>
        <rect x="24" y="18" width="256" height="52" fill="#bae6fd" />
        <rect x="24" y="70" width="256" height="44" fill="#86efac" />
        <polygon points="168,70 224,70 272,114 120,114" fill="#475569" />
        <g className="vv-anim-slide-down">
          <line x1="196" y1="72" x2="196" y2="84" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="196" y1="94" x2="196" y2="110" stroke="#fde047" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      </g>
      <rect x="24" y="18" width="256" height="96" rx="12" fill="none" {...ST} />

      {/* Car dashboard & speedometer */}
      <rect x="18" y="114" width="268" height="64" rx="10" fill="#1e293b" {...ST} />
      <path d="M 192 146 A 22 22 0 0 1 236 146 Z" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <line x1="214" y1="146" x2="226" y2="132" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Driver torso with diagonal seatbelt & hands on steering wheel */}
      <path d="M 68 178 L 76 112 Q 79 98 96 98 H 134 Q 151 98 154 112 L 162 178 Z" fill="#2563eb" {...ST} />
      <line x1="78" y1="102" x2="146" y2="174" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
      <AvatarHead cx={115} cy={68} r={18} skin="#f3be96" hair="#334155" hairStyle="short" />

      {/* Steering wheel */}
      <circle cx="115" cy="144" r="28" fill="none" stroke="#0f172a" strokeWidth="7" />
      <circle cx="115" cy="144" r="28" fill="none" stroke="#475569" strokeWidth="2" />
      <circle cx="115" cy="144" r="8" fill="#334155" {...ST_THIN} />
      <line x1="89" y1="144" x2="141" y2="144" stroke="#334155" strokeWidth="5" />
      <line x1="115" y1="144" x2="115" y2="170" stroke="#334155" strokeWidth="5" />
      <circle cx="88" cy="138" r="6" fill="#f3be96" {...ST_THIN} />
      <circle cx="142" cy="138" r="6" fill="#f3be96" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'flight attendant': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <clipPath id={`${uid}-win1`}>
          <rect x="171" y="36" width="26" height="38" rx="13" />
        </clipPath>
        <clipPath id={`${uid}-win2`}>
          <rect x="227" y="36" width="26" height="38" rx="13" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Airplane oval cabin windows showing sky & clouds */}
      {[184, 240].map((wx, idx) => (
        <g key={wx}>
          <rect x={wx - 18} y="30" width="36" height="50" rx="18" fill="#cbd5e1" {...ST} />
          <rect x={wx - 13} y="36" width="26" height="38" rx="13" fill="#38bdf8" />
          <g clipPath={`url(#${uid}-win${idx + 1})`}>
            <ellipse cx={wx} cy="58" rx="9" ry="4.8" fill="#ffffff" opacity="0.92" className="vv-anim-wave" />
          </g>
        </g>
      ))}

      {/* Flight attendant in navy blazer, crimson neck scarf & gold wing pin */}
      <path d="M 48 166 L 56 100 Q 59 88 76 88 H 112 Q 129 88 132 100 L 140 166 Z" fill="#1e3a8a" {...ST} />
      <polygon points="82,88 94,112 106,88" fill="#ffffff" {...ST_THIN} />
      {/* Crimson flight scarf */}
      <polygon points="88,88 100,88 108,104 96,106" fill="#ef4444" {...ST_THIN} />
      {/* Gold wing lapel badge */}
      <path d="M 106 104 H 122 L 118 108 H 110 Z" fill="#fbbf24" />
      <AvatarHead cx={94} cy={60} r={18} skin="#fbd3b4" hair="#451a03" hairStyle="bun" />
      {/* Airline pillbox cap */}
      <path d="M 78 44 L 110 40 L 108 50 L 80 52 Z" fill="#1e3a8a" {...ST_THIN} />

      {/* Wheeled cabin beverage trolley cart with hot cup & juice */}
      <rect x="166" y="108" width="76" height="50" rx="5" fill="#cbd5e1" {...ST} />
      <line x1="166" y1="128" x2="242" y2="128" stroke="#64748b" strokeWidth="2" />
      <path d="M 152 108 H 170" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="163" r="6" fill="#1e293b" />
      <circle cx="228" cy="163" r="6" fill="#1e293b" />
      {/* Cup & carafe on cart */}
      <rect x="182" y="94" width="14" height="14" rx="2" fill="#ffffff" {...ST_THIN} />
      <path d="M 189 88 Q 186 80 191 74" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <rect x="210" y="90" width="16" height="18" rx="3" fill="#f97316" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'hairdresser': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Salon wall mirror on right */}
      <rect x="168" y="24" width="96" height="114" rx="48" fill="#e0f2fe" stroke="#b45309" strokeWidth="4" />
      <line x1="186" y1="54" x2="208" y2="36" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />

      {/* Client seated in salon cape in front of mirror */}
      <path d="M 178 168 L 188 124 Q 216 114 244 124 L 254 168 Z" fill="#a855f7" {...ST} />
      <AvatarHead cx={216} cy={96} r={16} skin="#f3be96" hair="#78350f" hairStyle="bob" />

      {/* Hairdresser on left holding hairdressing shears & comb */}
      <path d="M 46 166 L 54 100 Q 57 88 74 88 H 108 Q 125 88 128 100 L 136 166 Z" fill="#ec4899" {...ST} />
      <rect x="62" y="102" width="58" height="64" rx="4" fill="#1e293b" {...ST} />
      <AvatarHead cx={91} cy={60} r={18} skin="#fbd3b4" hair="#1e293b" hairStyle="ponytail" />

      {/* Animated chrome hairdressing scissors & comb near client's hair */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '166px 84px' }}>
        <line x1="146" y1="92" x2="188" y2="74" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="146" y1="76" x2="188" y2="90" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="142" cy="94" r="5.5" fill="none" {...ST} />
        <circle cx="142" cy="74" r="5.5" fill="none" {...ST} />
      </g>
      {/* Fine-tooth comb */}
      <rect x="134" y="114" width="34" height="7" rx="2" fill="#f472b6" {...ST_THIN} />
      {[138, 143, 148, 153, 158, 163].map((cx) => (
        <line key={cx} x1={cx} y1="121" x2={cx} y2="128" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
    </VocabSvgCanvas>
  ),

  'janitor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Corridor wall lockers in background */}
      {[178, 212, 246].map((lx) => (
        <g key={lx}>
          <rect x={lx} y="28" width="30" height="94" rx="3" fill="#cbd5e1" {...ST_THIN} />
          <line x1={lx + 7} y1="40" x2={lx + 23} y2="40" stroke="#64748b" strokeWidth="2" />
          <line x1={lx + 7} y1="46" x2={lx + 23} y2="46" stroke="#64748b" strokeWidth="2" />
        </g>
      ))}

      {/* Janitor in slate custodian uniform with keyring on belt */}
      <path d="M 40 166 L 48 100 Q 51 88 68 88 H 102 Q 119 88 122 100 L 130 166 Z" fill="#475569" {...ST} />
      <rect x="48" y="138" width="74" height="7" fill="#1e293b" />
      {/* Keyring on hip */}
      <circle cx="64" cy="148" r="6" fill="none" stroke="#eab308" strokeWidth="2.2" />
      <line x1="62" y1="154" x2="60" y2="163" stroke="#eab308" strokeWidth="2.2" />
      <line x1="66" y1="154" x2="68" y2="163" stroke="#eab308" strokeWidth="2.2" />
      <AvatarHead cx={85} cy={62} r={17.5} skin="#dfa378" hair="#1e293b" hairStyle="short" />
      <path d="M 67 56 A 18 16 0 0 1 103 56 Z" fill="#475569" {...ST} />
      <path d="M 85 54 H 110" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />

      {/* Swinging long mop */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '118px 104px' }}>
        <line x1="118" y1="86" x2="158" y2="158" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M 144 166 Q 158 148 174 166 Z" fill="#bae6fd" {...ST_THIN} />
      </g>

      {/* Wheeled yellow wringer bucket + caution cone */}
      <polygon points="184,126 226,126 220,160 190,160" fill="#facc15" {...ST} />
      <circle cx="194" cy="164" r="4.5" fill="#1e293b" />
      <circle cx="216" cy="164" r="4.5" fill="#1e293b" />
      <polygon points="256,118 240,164 272,164" fill="#fde047" {...ST} />
      <text x="256" y="156" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">!</text>
    </VocabSvgCanvas>
  ),

  'pilot': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Soaring commercial airplane & clouds in sky window */}
      <ellipse cx="222" cy="112" rx="44" ry="14" fill="#ffffff" opacity="0.85" />
      <g className="vv-box vv-anim-float">
        <path
          d="M 168 78 L 252 56 Q 268 52 272 60 Q 270 68 254 72 L 172 92 Z"
          fill="#ffffff"
          {...ST}
        />
        <polygon points="204,70 190,46 202,44 222,65" fill="#2563eb" {...ST_THIN} />
        <polygon points="212,82 198,106 210,106 228,78" fill="#2563eb" {...ST_THIN} />
        <polygon points="168,78 158,60 168,58 178,76" fill="#2563eb" {...ST_THIN} />
      </g>

      {/* Airline Captain in dark navy uniform, gold epaulets, tie & peaked captain cap */}
      <path d="M 42 172 L 50 104 Q 53 90 70 90 H 114 Q 131 90 134 104 L 142 172 Z" fill="#0f172a" {...ST} />
      <polygon points="80,90 92,120 104,90" fill="#ffffff" {...ST_THIN} />
      <polygon points="89,96 95,96 97,122 92,128 87,122" fill="#1e3a8a" />
      {/* Gold 4-bar shoulder epaulets & chest wings */}
      <rect x="54" y="88" width="18" height="7" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="112" y="88" width="18" height="7" rx="2" fill="#fbbf24" {...ST_THIN} />
      <path d="M 102 108 H 124 L 120 113 H 106 Z" fill="#fbbf24" />

      <AvatarHead cx={92} cy={64} r={18} skin="#f3be96" hair="#1e293b" hairStyle="none" />
      {/* Aviator sunglasses */}
      <rect x="78" y="60" width="12" height="8" rx="3" fill="#0f172a" />
      <rect x="94" y="60" width="12" height="8" rx="3" fill="#0f172a" />
      <line x1="90" y1="62" x2="94" y2="62" stroke="#fbbf24" strokeWidth="2" />
      {/* White-crown captain peaked hat */}
      <polygon points="66,46 92,36 118,46 112,56 72,56" fill="#ffffff" {...ST} />
      <rect x="72" y="51" width="40" height="6" fill="#0f172a" {...ST_THIN} />
      <circle cx="92" cy="46" r="4" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'receptionist': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Potted lobby plant on left */}
      <rect x="30" y="116" width="24" height="22" rx="3" fill="#d97706" {...ST_THIN} />
      <path d="M 42 116 Q 26 96 34 82 Q 44 94 42 116 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 42 116 Q 58 96 50 82 Q 40 94 42 116 Z" fill="#16a34a" {...ST_THIN} />

      {/* Receptionist wearing telephone headset behind front desk */}
      <path d="M 110 136 L 118 92 Q 121 80 136 80 H 168 Q 183 80 186 92 L 194 136 Z" fill="#2563eb" {...ST} />
      <polygon points="140,80 152,102 164,80" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={152} cy={54} r={17.5} skin="#fbd3b4" hair="#5b3a29" hairStyle="bob" />
      {/* Headset arc & mic */}
      <path d="M 133 52 A 19 19 0 0 1 171 52" fill="none" stroke="#1e293b" strokeWidth="2.8" />
      <circle cx="133" cy="55" r="3.5" fill="#1e293b" />
      <path d="M 133 57 Q 138 66 146 65" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

      {/* Desktop monitor & ringing silver counter call bell */}
      <rect x="70" y="92" width="50" height="36" rx="5" fill="#334155" {...ST} />
      <rect x="90" y="128" width="10" height="8" fill="#64748b" />

      <g className="vv-box vv-anim-shiver">
        <path d="M 212 134 A 14 12 0 0 1 240 134 Z" fill="#fbbf24" {...ST} />
        <circle cx="226" cy="120" r="3" fill="#eab308" {...ST_THIN} />
        <path d="M 206 118 Q 202 112 208 108 M 246 118 Q 250 112 244 108" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Wide wood & marble front reception counter */}
      <rect x="28" y="134" width="248" height="10" rx="4" fill="#e2e8f0" {...ST} />
      <rect x="34" y="144" width="236" height="32" rx="4" fill="#b45309" {...ST} />
    </VocabSvgCanvas>
  ),

  'sales assistant': () => (
    <VocabSvgCanvas bg="#fdf6f0">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Retail clothing rack on right */}
      <line x1="192" y1="42" x2="268" y2="42" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="196" y1="42" x2="196" y2="164" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="264" y1="42" x2="264" y2="164" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      {[
        [214, '#38bdf8'],
        [244, '#a855f7'],
      ].map(([gx, col]) => (
        <g key={gx}>
          <path d={`M ${gx} 42 L ${gx - 10} 52 H ${gx + 10} Z`} fill="none" stroke="#475569" strokeWidth="1.8" />
          <path d={`M ${gx - 12} 52 H ${gx + 12} L ${gx + 15} 102 H ${gx - 15} Z`} fill={col} {...ST_THIN} />
        </g>
      ))}

      {/* Sales assistant wearing name badge handing over coral shopping bag with $ tag */}
      <path d="M 46 166 L 54 100 Q 57 88 74 88 H 108 Q 125 88 128 100 L 136 166 Z" fill="#0d9488" {...ST} />
      <rect x="102" y="104" width="16" height="10" rx="2" fill="#fde047" {...ST_THIN} />
      <AvatarHead cx={91} cy={62} r={17.5} skin="#f3be96" hair="#1e293b" hairStyle="short" />

      {/* Boutique shopping bag with handles & $ price tag */}
      <g className="vv-box vv-anim-float">
        <path d="M 148 98 V 86 A 10 10 0 0 1 168 86 V 98" fill="none" {...ST} />
        <rect x="138" y="98" width="40" height="46" rx="5" fill="#fb7185" {...ST} />
        <rect x="168" y="106" width="18" height="22" rx="3" transform="rotate(14 177 117)" fill="#fef08a" {...ST_THIN} />
        <text x="176" y="122" textAnchor="middle" fill="#1e2f47" fontSize="12" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'server': () => (
    <VocabSvgCanvas bg="#faf6f0">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Bistro round table with tablecloth on right */}
      <line x1="234" y1="132" x2="234" y2="168" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <line x1="214" y1="168" x2="254" y2="168" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <path d="M 196 124 H 272 L 266 142 Q 234 148 202 142 Z" fill="#ef4444" {...ST} />
      <rect x="230" y="108" width="8" height="16" rx="2" fill="#fef3c7" {...ST_THIN} />
      <circle cx="234" cy="103" r="3.5" fill="#fbbf24" className="vv-box vv-anim-flame" />

      {/* Server in white shirt, bow tie & black waist apron carrying domed silver cloche tray */}
      <path d="M 48 166 L 56 100 Q 59 88 76 88 H 110 Q 127 88 130 100 L 138 166 Z" fill="#ffffff" {...ST} />
      <rect x="54" y="132" width="78" height="34" rx="3" fill="#1e293b" {...ST} />
      {/* Bow tie */}
      <polygon points="84,88 93,93 84,98" fill="#dc2626" {...ST_THIN} />
      <polygon points="102,88 93,93 102,98" fill="#dc2626" {...ST_THIN} />
      <AvatarHead cx={93} cy={60} r={18} skin="#fbd3b4" hair="#334155" hairStyle="parted" />

      {/* Raised arm & floating silver platter with cloche dome + steam */}
      <path d="M 128 112 L 164 98" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" fill="none" />
      <path d="M 128 112 L 164 98" stroke="#ffffff" strokeWidth="9.8" strokeLinecap="round" fill="none" />
      <circle cx="166" cy="97" r="5.5" fill="#fbd3b4" {...ST_THIN} />
      <g className="vv-box vv-anim-float">
        <ellipse cx="168" cy="92" rx="32" ry="5" fill="#94a3b8" {...ST} />
        <path d="M 142 90 A 26 24 0 0 1 194 90 Z" fill="#e2e8f0" {...ST} />
        <circle cx="168" cy="64" r="4" fill="#cbd5e1" {...ST_THIN} />
        <path d="M 160 54 Q 156 44 162 36" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 176 56 Q 172 46 178 38" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
      </g>
    </VocabSvgCanvas>
  ),

  'stylist': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Full-length arched mirror on left */}
      <rect x="30" y="28" width="58" height="136" rx="29" fill="#e0f2fe" {...ST} />
      <line x1="44" y1="68" x2="68" y2="44" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      <StarFourPoint cx={74} cy={52} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Rolling wardrobe styling rack with curated coordinated outfits & handbag */}
      <line x1="112" y1="38" x2="226" y2="38" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="118" y1="38" x2="118" y2="162" stroke="#64748b" strokeWidth="3.2" />
      <line x1="220" y1="38" x2="220" y2="162" stroke="#64748b" strokeWidth="3.2" />
      <circle cx="118" cy="165" r="4" fill="#1e293b" />
      <circle cx="220" cy="165" r="4" fill="#1e293b" />

      {/* Styled jacket, silk scarf & dress on hangers */}
      <path d="M 134 52 H 166 L 170 112 H 130 Z" fill="#7c3aed" {...ST} />
      <polygon points="144,52 150,74 156,52" fill="#fde047" />
      <path d="M 180 52 H 208 L 214 124 H 174 Z" fill="#f43f5e" {...ST} />

      {/* Coordinated handbag & sunglasses accessory display on right */}
      <rect x="236" y="114" width="40" height="34" rx="6" fill="#f59e0b" {...ST} />
      <path d="M 246 114 V 104 A 10 10 0 0 1 266 104 V 114" fill="none" {...ST} />
      <g className="vv-box vv-anim-float">
        <rect x="236" y="54" width="42" height="44" rx="6" fill="#ffffff" {...ST_THIN} />
        <circle cx="249" cy="68" r="6" fill="#ec4899" />
        <circle cx="265" cy="68" r="6" fill="#7c3aed" />
        <circle cx="249" cy="84" r="6" fill="#f59e0b" />
        <circle cx="265" cy="84" r="6" fill="#14b8a6" />
      </g>
    </VocabSvgCanvas>
  ),

  'taxi driver': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Subtle city skyline silhouette */}
      <rect x="28" y="42" width="38" height="90" fill="#cbd5e1" />
      <rect x="72" y="28" width="44" height="104" fill="#dbe5f2" />
      <rect x="228" y="36" width="48" height="96" fill="#cbd5e1" />
      <GroundShadow cx={152} cy={164} rx={118} ry={10} />

      {/* Iconic yellow taxi cab with checkered band & glowing roof dome */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 54px' }}>
        <circle cx="152" cy="54" r="16" fill="#fef08a" opacity="0.65" />
      </g>
      <rect x="136" y="48" width="32" height="12" rx="4" fill="#fde047" {...ST} />

      <path d="M 42 110 L 72 60 H 214 L 246 110 H 268 V 150 H 36 V 110 Z" fill="#facc15" {...ST} />
      {/* Windows with friendly taxi driver inside front cab */}
      <polygon points="80,68 136,68 136,106 60,106" fill="#e0f2fe" {...ST_THIN} />
      <polygon points="144,68 206,68 232,106 144,106" fill="#bae6fd" {...ST_THIN} />
      <AvatarHead cx={176} cy={88} r={13} skin="#dfa378" hair="#1e293b" hairStyle="short" neck={false} />
      <path d="M 162 82 A 14 11 0 0 1 190 82 Z" fill="#1e293b" />

      {/* Classic black-and-white checkered taxi stripe */}
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect x={54 + i * 16} y="118" width="8" height="6" fill={i % 2 === 0 ? '#1e293b' : '#ffffff'} />
          <rect x={62 + i * 16} y="124" width="8" height="6" fill={i % 2 === 0 ? '#1e293b' : '#ffffff'} />
        </g>
      ))}

      <circle cx="86" cy="150" r="16" fill="#1e293b" {...ST} />
      <circle cx="86" cy="150" r="7" fill="#e2e8f0" />
      <circle cx="218" cy="150" r="16" fill="#1e293b" {...ST} />
      <circle cx="218" cy="150" r="7" fill="#e2e8f0" />
    </VocabSvgCanvas>
  ),

  'tour guide': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Classical stone monument arch in background right */}
      <rect x="190" y="48" width="84" height="98" rx="4" fill="#e2e8f0" {...ST_THIN} />
      <polygon points="184,48 232,26 280,48" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 214 146 V 92 A 18 18 0 0 1 250 92 V 146 Z" fill="#94a3b8" />

      {/* Two sightseers following on right */}
      <circle cx="198" cy="116" r="11" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 182 164 L 186 130 H 210 L 214 164 Z" fill="#60a5fa" {...ST_THIN} />
      <circle cx="238" cy="118" r="11" fill="#dfa378" {...ST_THIN} />
      <path d="M 222 164 L 226 132 H 250 L 254 164 Z" fill="#34d399" {...ST_THIN} />

      {/* Tour guide in cap & lanyard holding raised guide flag on pole */}
      <path d="M 46 166 L 54 102 Q 57 90 74 90 H 108 Q 125 90 128 102 L 136 166 Z" fill="#f59e0b" {...ST} />
      <polyline points="78,90 91,120 104,90" fill="none" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="85" y="120" width="12" height="16" rx="2" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={91} cy={64} r={17.5} skin="#f3be96" hair="#5b3a29" hairStyle="ponytail" />

      {/* Raised telescopic pole & waving red tour pennant */}
      <line x1="142" y1="138" x2="142" y2="24" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <polygon points="142,26 194,40 142,54" fill="#ef4444" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'train driver': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Steel railway tracks & sleepers */}
      <line x1="16" y1="162" x2="288" y2="162" stroke="#475569" strokeWidth="4" />
      {[36, 68, 100, 132, 164, 196, 228, 260].map((tx) => (
        <line key={tx} x1={tx} y1="162" x2={tx - 6} y2="170" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
      ))}

      {/* Speed motion lines */}
      <g className="vv-anim-slide-left">
        <line x1="238" y1="54" x2="282" y2="54" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
        <line x1="250" y1="74" x2="288" y2="74" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Aerodynamic train locomotive cab facing left with headlight cone */}
      <polygon points="48,132 10,118 10,152" fill="#fef08a" opacity="0.55" />
      <path
        d="M 278 44 H 124 Q 70 44 46 116 Q 40 136 56 152 H 278 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 52 130 H 278 V 144 H 52 Z" fill="#2563eb" />
      {/* Overhead pantograph */}
      <polyline points="204,44 186,28 216,18" fill="none" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="172" y1="18" x2="262" y2="18" stroke="#64748b" strokeWidth="2" />

      {/* Panoramic cab window showing train driver in railway cap operating lever */}
      <path d="M 156 56 H 118 Q 84 56 68 106 H 156 Z" fill="#bae6fd" {...ST} />
      <AvatarHead cx={120} cy={84} r={14} skin="#fbd3b4" hair="#1e293b" hairStyle="none" neck={false} />
      <polygon points="102,72 120,65 138,72 134,78 106,78" fill="#1e3a8a" {...ST_THIN} />
      <line x1="90" y1="106" x2="98" y2="88" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="98" cy="86" r="4" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'travel agent': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Sunny island destination poster in background */}
      <rect x="196" y="24" width="76" height="58" rx="8" fill="#bae6fd" {...ST_THIN} />
      <circle cx="252" cy="40" r="8" fill="#fbbf24" />
      <path d="M 196 72 Q 234 58 272 72 V 82 H 196 Z" fill="#fde68a" />
      <line x1="220" y1="70" x2="226" y2="46" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
      <path d="M 226 46 Q 212 42 210 50 M 226 46 Q 238 40 242 48" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />

      {/* Travel agent seated behind agency desk */}
      <path d="M 52 150 L 60 94 Q 63 82 78 82 H 112 Q 127 82 130 94 L 138 150 Z" fill="#0284c7" {...ST} />
      <polygon points="82,82 95,104 108,82" fill="#fef3c7" {...ST_THIN} />
      <AvatarHead cx={95} cy={54} r={17.5} skin="#f3be96" hair="#451a03" hairStyle="bob" />

      {/* Spinning tabletop world globe */}
      <path d="M 176 92 A 26 26 0 0 1 176 140" fill="none" stroke="#64748b" strokeWidth="3.2" />
      <line x1="176" y1="140" x2="176" y2="148" stroke="#64748b" strokeWidth="3.5" />
      <rect x="162" y="146" width="28" height="6" rx="3" fill="#64748b" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '176px 116px' }}>
        <circle cx="176" cy="116" r="21" fill="#38bdf8" {...ST} />
        <path d="M 164 106 Q 176 110 172 124 Q 166 130 160 122 Z" fill="#22c55e" />
        <path d="M 182 104 Q 192 112 186 126 Z" fill="#22c55e" />
      </g>

      {/* Desk counter + two airline tickets */}
      <rect x="34" y="148" width="236" height="22" rx="5" fill="#d97706" {...ST} />
      <rect x="214" y="128" width="44" height="18" rx="3" transform="rotate(-10 236 137)" fill="#ffffff" {...ST_THIN} />
      <rect x="246" y="128" width="10" height="18" rx="2" transform="rotate(-10 236 137)" fill="#2563eb" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Business, science, and office roles (4 terms)
     ======================================================================== */

  'businessman': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Glass office skyscrapers & rising green bar chart on right */}
      <rect x="184" y="28" width="38" height="114" rx="4" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.8" />
      <rect x="228" y="46" width="36" height="96" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.8" />
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {[
        [182, 118, 28, '#60a5fa'],
        [208, 100, 46, '#3b82f6'],
        [234, 78, 68, '#16a34a'],
      ].map(([bx, by, bh, col], idx) => (
        <rect
          key={idx}
          x={bx}
          y={by}
          width="18"
          height={bh}
          rx="4"
          fill={col}
          {...ST_THIN}
          className={idx === 2 ? 'vv-box vv-anim-grow' : undefined}
        />
      ))}

      {/* Businessman in charcoal suit, crisp white shirt, red silk tie & leather briefcase */}
      <path d="M 48 166 L 56 98 Q 59 84 76 84 H 116 Q 133 84 136 98 L 144 166 Z" fill="#1e293b" {...ST} />
      <polygon points="82,84 96,124 110,84" fill="#ffffff" {...ST_THIN} />
      <polygon points="93,90 99,90 101,120 96,128 91,120" fill="#dc2626" />
      <AvatarHead cx={96} cy={56} r={18} skin="#fbd3b4" hair="#334155" hairStyle="short" />

      {/* Brown leather executive briefcase */}
      <rect x="120" y="128" width="50" height="36" rx="5" fill="#92400e" {...ST} />
      <path d="M 136 128 V 120 H 154 V 128" fill="none" {...ST} />
      <rect x="141" y="141" width="8" height="7" rx="1.5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'businesswoman': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Sleek presentation analytics board on right */}
      <rect x="166" y="34" width="108" height="82" rx="10" fill="#ffffff" {...ST} />
      {/* Donut chart & rising trend line */}
      <circle cx="196" cy="75" r="17" fill="none" stroke="#ddd6fe" strokeWidth="8" />
      <path d="M 196 58 A 17 17 0 1 1 180 81" fill="none" stroke="#7c3aed" strokeWidth="8" strokeLinecap="round" />
      <polyline points="224,94 236,80 248,84 262,58" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={254} y1={72} x2={263} y2={56} color="#10b981" width={2.8} head={6} className="vv-anim-slide-up" />

      {/* Businesswoman in tailored cobalt-violet blazer, pearl accent & executive tablet */}
      <path d="M 50 166 L 58 98 Q 61 84 78 84 H 116 Q 133 84 136 98 L 144 166 Z" fill="#4f46e5" {...ST} />
      <polygon points="82,84 97,118 112,84" fill="#fef3c7" {...ST_THIN} />
      {/* Tailored lapels */}
      <polyline points="82,84 74,112 95,120" fill="none" {...ST_THIN} />
      <polyline points="112,84 120,112 99,120" fill="none" {...ST_THIN} />
      <AvatarHead cx={97} cy={56} r={18} skin="#dfa378" hair="#1e293b" hairStyle="bob" />

      {/* Sleek folio tablet & Burgundy leather tote */}
      <rect x="112" y="110" width="38" height="28" rx="4" transform="rotate(-10 131 124)" fill="#1e293b" {...ST} />
      <rect x="116" y="114" width="30" height="20" rx="2" transform="rotate(-10 131 124)" fill="#bae6fd" />
      <rect x="184" y="130" width="48" height="34" rx="6" fill="#be185d" {...ST} />
      <path d="M 198 130 V 120 A 10 10 0 0 1 218 120 V 130" fill="none" {...ST} />
    </VocabSvgCanvas>
  ),

  'personal assistant / PA': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Coordinated floating task badges around PA: calendar, clock, mail, coffee */}
      <g className="vv-box vv-anim-float">
        <rect x="34" y="36" width="38" height="36" rx="7" fill="#ffffff" {...ST_THIN} />
        <rect x="34" y="36" width="38" height="10" rx="4" fill="#ef4444" />
        <circle cx="46" cy="56" r="2.5" fill="#2563eb" />
        <circle cx="60" cy="56" r="2.5" fill="#94a3b8" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="228" y="38" width="42" height="30" rx="6" fill="#fef3c7" {...ST_THIN} />
        <polyline points="230,41 249,55 268,41" fill="none" stroke="#d97706" strokeWidth="2" />
      </g>
      <AnalogClockDial cx={52} cy={120} r={22} hourAngle={-60} minuteAngle={60} rimColor="#2563eb" />

      {/* Hot coffee cup on right */}
      <rect x="234" y="116" width="26" height="28" rx="5" fill="#ffffff" {...ST} />
      <rect x="234" y="124" width="26" height="10" fill="#d97706" />
      <path d="M 247 108 Q 243 98 249 90" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />

      {/* PA in center wearing headset & holding checked-off clipboard */}
      <path d="M 106 166 L 114 102 Q 117 90 134 90 H 170 Q 187 90 190 102 L 198 166 Z" fill="#0d9488" {...ST} />
      <AvatarHead cx={152} cy={62} r={18} skin="#fbd3b4" hair="#78350f" hairStyle="bun" />
      <path d="M 133 60 A 19 19 0 0 1 171 60" fill="none" stroke="#1e293b" strokeWidth="2.6" />
      <circle cx="133" cy="62" r="3.5" fill="#1e293b" />

      {/* Clipboard with 3 green checkmarks */}
      <rect x="132" y="106" width="44" height="52" rx="5" fill="#ffffff" {...ST} />
      <rect x="144" y="101" width="20" height="9" rx="3" fill="#64748b" {...ST_THIN} />
      {[120, 133, 146].map((cy) => (
        <g key={cy}>
          <polyline points={`140,${cy} 144,${cy + 4} 150,${cy - 3}`} fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="155" y1={cy + 1} x2="168" y2={cy + 1} stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'scientist': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Spinning atomic orbital symbol in upper right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '240px 52px' }}>
        <ellipse cx="240" cy="52" rx="24" ry="9" transform="rotate(30 240 52)" fill="none" stroke="#0284c7" strokeWidth="2" />
        <ellipse cx="240" cy="52" rx="24" ry="9" transform="rotate(-30 240 52)" fill="none" stroke="#0284c7" strokeWidth="2" />
        <circle cx="240" cy="52" r="4.5" fill="#f59e0b" />
      </g>

      {/* Scientist in white lab coat & safety goggles */}
      <path d="M 46 164 L 54 100 Q 57 88 74 88 H 112 Q 129 88 132 100 L 140 164 Z" fill="#ffffff" {...ST} />
      <polygon points="82,88 93,114 104,88" fill="#38bdf8" {...ST_THIN} />
      <AvatarHead cx={93} cy={60} r={18} skin="#f3be96" hair="#334155" hairStyle="curly" />
      {/* Protective cyan lab goggles */}
      <rect x="75" y="54" width="36" height="11" rx="5" fill="#67e8f9" fillOpacity="0.65" {...ST_THIN} />

      {/* Erlenmeyer conical flask with glowing green liquid & rising bubbles */}
      <polygon points="158,92 166,92 166,108 182,142 142,142 158,108" fill="#e0f2fe" {...ST} />
      <polygon points="147,138 177,138 171,122 153,122" fill="#22c55e" />
      <circle cx="160" cy="82" r="4" fill="#4ade80" className="vv-box vv-anim-float" />
      <circle cx="168" cy="70" r="3" fill="#22c55e" className="vv-box vv-anim-float-delay" />

      {/* Lab microscope on bench right */}
      <rect x="134" y="144" width="140" height="22" rx="4" fill="#cbd5e1" {...ST} />
      <rect x="206" y="138" width="36" height="6" rx="2" fill="#1e293b" />
      <path d="M 232 138 C 244 126 244 104 226 98" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <rect x="212" y="90" width="10" height="24" rx="2" transform="rotate(-18 217 102)" fill="#0284c7" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 6: Workplace roles, schedules, and pay (15 terms)
     ======================================================================== */

  'boss': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Org-chart hierarchy lines connecting top Boss down to two muted team nodes */}
      <path d="M 152 114 V 132 M 88 144 V 132 H 216 V 144" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="88" cy="158" r="14" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="88" cy="154" r="5" fill="#94a3b8" />
      <path d="M 79 166 Q 88 160 97 166" fill="none" stroke="#94a3b8" strokeWidth="2.4" />
      <circle cx="216" cy="158" r="14" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="216" cy="154" r="5" fill="#94a3b8" />
      <path d="M 207 166 Q 216 160 225 166" fill="none" stroke="#94a3b8" strokeWidth="2.4" />

      {/* Highlight halo + bouncing crown/arrow over the Boss */}
      <circle cx="152" cy="72" r="46" fill="#fde047" opacity="0.35" />
      <g className="vv-box vv-anim-bounce">
        <polygon points="138,26 144,16 152,23 160,16 166,26" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* High-back executive chair & Boss behind executive desk */}
      <rect x="120" y="42" width="64" height="68" rx="12" fill="#334155" {...ST} />
      <path d="M 118 112 L 126 84 Q 129 74 142 74 H 162 Q 175 74 178 84 L 186 112 Z" fill="#1e3a8a" {...ST} />
      <polygon points="145,74 152,96 159,74" fill="#ffffff" {...ST_THIN} />
      <polygon points="150,78 154,78 155,96 152,100 149,96" fill="#ef4444" />
      <AvatarHead cx={152} cy={52} r={16} skin="#f3be96" hair="#1e293b" hairStyle="short" />
      <rect x="96" y="106" width="112" height="16" rx="4" fill="#92400e" {...ST} />
      <rect x="136" y="100" width="32" height="7" rx="2" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'career': () => (
    <VocabSvgCanvas bg="#f0f7ff">
      {/* Ascending 4-step career progression staircase */}
      <polygon
        points="38,168 38,142 94,142 94,116 150,116 150,90 206,90 206,64 266,64 266,168"
        fill="#dbeafe"
        stroke="#2563eb"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Step milestone icons: 1. Graduation cap, 2. Briefcase, 3. Summit Star */}
      <polygon points="52,130 66,123 80,130 66,137" fill="#1e293b" />
      <rect x="112" y="96" width="22" height="15" rx="3" fill="#92400e" {...ST_THIN} />
      <StarFourPoint cx={236} cy={38} r={15} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Person climbing upward on step 3 + sweeping trajectory arrow */}
      <circle cx="176" cy="48" r="10" fill="#fbd3b4" {...ST} />
      <path d="M 164 88 L 169 62 H 183 L 188 88 Z" fill="#2563eb" {...ST} />
      <path d="M 52 104 Q 124 44 206 32" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 5" />
      <DirectionArrow x1={180} y1={38} x2={210} y2={30} color="#f59e0b" width={3.6} head={8} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'coworker': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Two equal-level colleagues side by side at shared desk */}
      <path d="M 48 152 L 56 100 Q 58 88 74 88 H 104 Q 120 88 122 100 L 130 152 Z" fill="#3b82f6" {...ST} />
      <AvatarHead cx={89} cy={62} r={17} skin="#fbd3b4" hair="#451a03" hairStyle="short" />

      <path d="M 174 152 L 182 100 Q 184 88 200 88 H 230 Q 246 88 248 100 L 256 152 Z" fill="#10b981" {...ST} />
      <AvatarHead cx={215} cy={62} r={17} skin="#dfa378" hair="#1e293b" hairStyle="bob" />

      {/* High-five / interlocking puzzle badges in center */}
      <g className="vv-box vv-anim-float">
        <rect x="130" y="54" width="22" height="22" rx="4" fill="#60a5fa" {...ST_THIN} />
        <rect x="152" y="54" width="22" height="22" rx="4" fill="#34d399" {...ST_THIN} />
        <circle cx="152" cy="65" r="5" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.5" />
      </g>

      {/* Shared office desk & facing laptops */}
      <rect x="30" y="148" width="244" height="18" rx="5" fill="#d97706" {...ST} />
      <polygon points="82,148 92,126 126,126 116,148" fill="#cbd5e1" {...ST_THIN} />
      <polygon points="222,148 212,126 178,126 188,148" fill="#cbd5e1" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'employee': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Muted company building & employer silhouette on left (context) */}
      <g opacity="0.38">
        <rect x="28" y="34" width="64" height="128" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
        <path d="M 56 162 L 62 110 H 98 L 104 162 Z" fill="#64748b" />
        <circle cx="80" cy="88" r="14" fill="#94a3b8" />
      </g>

      {/* Bright spotlight halo + bouncing focal arrow on the EMPLOYEE (right) */}
      <circle cx="206" cy="108" r="54" fill="#dbeafe" />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={206} y1={18} x2={206} y2={40} color="#2563eb" width={4} head={9} />
      </g>

      {/* Highlighted Employee wearing prominent company ID lanyard badge */}
      <path d="M 164 164 L 172 102 Q 175 90 192 90 H 220 Q 237 90 240 102 L 248 164 Z" fill="#2563eb" {...ST} />
      <polyline points="192,90 206,122 220,90" fill="none" stroke="#fde047" strokeWidth="3" />
      {/* Prominent employee ID card */}
      <rect x="194" y="120" width="24" height="30" rx="4" fill="#ffffff" {...ST} />
      <circle cx="206" cy="130" r="4" fill="#2563eb" />
      <line x1="199" y1="140" x2="213" y2="140" stroke="#64748b" strokeWidth="2" />
      <AvatarHead cx={206} cy={64} r={18} skin="#fbd3b4" hair="#451a03" hairStyle="short" />
    </VocabSvgCanvas>
  ),

  'employer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Bright golden-amber spotlight halo + bouncing focal arrow on the EMPLOYER + Company HQ (left) */}
      <circle cx="102" cy="106" r="58" fill="#fef3c7" />
      <rect x="30" y="38" width="54" height="126" rx="5" fill="#93c5fd" {...ST} />
      {[50, 72, 94, 116].map((wy) => (
        <g key={wy}>
          <rect x="40" y={wy} width="12" height="12" rx="2" fill="#ffffff" />
          <rect x="60" y={wy} width="12" height="12" rx="2" fill="#ffffff" />
        </g>
      ))}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={114} y1={16} x2={114} y2={38} color="#d97706" width={4} head={9} />
      </g>

      {/* Highlighted Employer in suit offering paycheck/contract */}
      <path d="M 74 164 L 82 100 Q 85 88 100 88 H 128 Q 143 88 146 100 L 154 164 Z" fill="#1e3a8a" {...ST} />
      <polygon points="104,88 114,114 124,88" fill="#ffffff" {...ST_THIN} />
      <polygon points="111,94 117,94 118,116 114,122 110,116" fill="#f59e0b" />
      <AvatarHead cx={114} cy={62} r={18} skin="#f3be96" hair="#1e293b" hairStyle="short" />

      {/* Paycheck / offer envelope extended toward muted employee on right */}
      <rect x="150" y="112" width="38" height="22" rx="4" fill="#bbf7d0" {...ST} />
      <text x="169" y="128" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="800">$</text>

      <g opacity="0.38">
        <path d="M 206 164 L 214 110 H 254 L 262 164 Z" fill="#64748b" />
        <circle cx="234" cy="88" r="15" fill="#94a3b8" />
      </g>
    </VocabSvgCanvas>
  ),

  'full-time': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={152} cy={172} rx={116} ry={7} />
      {/* Clock showing full 8-hour work block (240 deg blue sector) */}
      <AnalogClockDial
        cx={78}
        cy={96}
        r={44}
        hourAngle={150}
        minuteAngle={0}
        animateMinute
        rimColor="#2563eb"
        sectorStart={0}
        sectorEnd={240}
        sectorFill="rgba(37, 99, 235, 0.32)"
      />

      {/* 5-day workweek schedule card: ALL 5 columns 100% solid full height */}
      <rect x="142" y="34" width="136" height="124" rx="14" fill="#ffffff" {...ST} />
      {[0, 1, 2, 3, 4].map((d) => (
        <rect
          key={d}
          x={156 + d * 22}
          y="50"
          width="16"
          height="78"
          rx="5"
          fill="#2563eb"
          stroke="#1e40af"
          strokeWidth="1.8"
        />
      ))}
      {/* Full 100% green meter bar */}
      <rect x="156" y="138" width="108" height="10" rx="5" fill="#16a34a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'hourly wage': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Clock highlighting 1 single hour wedge (30 deg) */}
      <AnalogClockDial
        cx={84}
        cy={96}
        r={46}
        hourAngle={30}
        minuteAngle={0}
        animateMinute
        rimColor="#d97706"
        sectorStart={0}
        sectorEnd={30}
        sectorFill="rgba(245, 158, 11, 0.48)"
      />

      {/* Arrow from 1-hour clock to stacked coins & $ bill */}
      <DirectionArrow x1={142} y1={96} x2={176} y2={96} color="#d97706" width={3.8} head={8} className="vv-anim-slide-right" />

      {/* Crisp green banknote & golden coin stack */}
      <rect x="190" y="64" width="76" height="42" rx="6" fill="#bbf7d0" {...ST} />
      <circle cx="228" cy="85" r="12" fill="#86efac" />
      <text x="228" y="90" textAnchor="middle" fill="#14532d" fontSize="16" fontWeight="800">$</text>

      {[138, 128, 118].map((cy, idx) => (
        <ellipse key={idx} cx="216" cy={cy} rx="18" ry="6.5" fill="#fbbf24" {...ST_THIN} />
      ))}
      {[142, 132].map((cy, idx) => (
        <ellipse key={idx} cx="250" cy={cy} rx="16" ry="6" fill="#facc15" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'interview': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Floating Q & A speech bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="164" y="24" width="44" height="32" rx="10" fill="#dbeafe" {...ST_THIN} />
        <polygon points="196,56 206,66 204,56" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.5" />
        <text x="186" y="46" textAnchor="middle" fill="#1d4ed8" fontSize="18" fontWeight="800">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="94" y="28" width="44" height="32" rx="10" fill="#dcfce7" {...ST_THIN} />
        <polygon points="104,60 96,70 112,60" fill="#dcfce7" stroke="#1e2f47" strokeWidth="1.5" />
        <text x="116" y="50" textAnchor="middle" fill="#15803d" fontSize="18" fontWeight="800">!</text>
      </g>

      {/* Candidate on left & Interviewer with clipboard on right across desk */}
      <path d="M 42 156 L 50 104 Q 53 92 68 92 H 94 Q 109 92 112 104 L 120 156 Z" fill="#2563eb" {...ST} />
      <polygon points="74,92 81,110 88,92" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={81} cy={66} r={16.5} skin="#fbd3b4" hair="#451a03" hairStyle="short" />

      <path d="M 184 156 L 192 104 Q 195 92 210 92 H 236 Q 251 92 254 104 L 262 156 Z" fill="#334155" {...ST} />
      <AvatarHead cx={223} cy={66} r={16.5} skin="#dfa378" hair="#1e293b" hairStyle="bob" glasses />
      <rect x="180" y="114" width="24" height="30" rx="3" transform="rotate(-10 192 129)" fill="#fef08a" {...ST_THIN} />

      <rect x="34" y="146" width="236" height="20" rx="5" fill="#b45309" {...ST} />
    </VocabSvgCanvas>
  ),

  'job / jobs': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* 2x2 showcase grid of 4 distinct occupation emblem tiles */}
      {/* 1. Construction Hard Hat */}
      <rect x="38" y="22" width="104" height="68" rx="14" fill="#fef9c3" {...ST} />
      <path d="M 68 64 A 22 20 0 0 1 112 64 Z" fill="#facc15" {...ST} />
      <rect x="62" y="62" width="56" height="6" rx="3" fill="#eab308" {...ST_THIN} />

      {/* 2. Healthcare Stethoscope & Cross */}
      <rect x="162" y="22" width="104" height="68" rx="14" fill="#dbeafe" {...ST} />
      <MedCross cx={196} cy={56} r={13} fill="#ef4444" />
      <path d="M 218 40 V 58 A 10 10 0 0 0 238 58 V 40" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="228" cy="72" r="5" fill="#64748b" {...ST_THIN} />

      {/* 3. Chef Toque Hat */}
      <rect x="38" y="102" width="104" height="68" rx="14" fill="#ffe4e6" {...ST} />
      <rect x="74" y="144" width="32" height="10" rx="2" fill="#ffffff" {...ST_THIN} />
      <path d="M 72 144 C 62 140 66 122 78 126 C 84 116 96 116 102 126 C 114 122 118 140 108 144 Z" fill="#ffffff" {...ST} />

      {/* 4. Business Briefcase */}
      <rect x="162" y="102" width="104" height="68" rx="14" fill="#dcfce7" {...ST} />
      <rect x="190" y="124" width="48" height="32" rx="5" fill="#92400e" {...ST} />
      <path d="M 205 124 V 117 H 223 V 124" fill="none" {...ST_THIN} />
      <rect x="210" y="136" width="8" height="6" rx="1.5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'manager': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Kanban project task board on right */}
      <rect x="148" y="24" width="128" height="90" rx="8" fill="#ffffff" {...ST} />
      <line x1="190" y1="34" x2="190" y2="104" stroke="#e2e8f0" strokeWidth="2" />
      <line x1="232" y1="34" x2="232" y2="104" stroke="#e2e8f0" strokeWidth="2" />
      <rect x="156" y="38" width="26" height="16" rx="3" fill="#fde047" {...ST_THIN} />
      <rect x="156" y="60" width="26" height="16" rx="3" fill="#fca5a5" {...ST_THIN} />
      <rect x="198" y="46" width="26" height="16" rx="3" fill="#93c5fd" {...ST_THIN} />
      <rect x="240" y="38" width="26" height="16" rx="3" fill="#86efac" {...ST_THIN} />
      <rect x="240" y="60" width="26" height="16" rx="3" fill="#86efac" {...ST_THIN} />

      {/* 3 coordinated team member avatars below board */}
      {[172, 212, 252].map((tx, idx) => (
        <g key={tx}>
          <circle cx={tx} cy="136" r="9" fill={['#fbd3b4', '#dfa378', '#f3be96'][idx]} {...ST_THIN} />
          <path d={`M ${tx - 13} 164 Q ${tx} 146 ${tx + 13} 164 Z`} fill={['#60a5fa', '#34d399', '#a78bfa'][idx]} {...ST_THIN} />
        </g>
      ))}

      {/* Manager on left holding clipboard & coordinating team */}
      <path d="M 38 166 L 46 100 Q 49 88 66 88 H 102 Q 119 88 122 100 L 130 166 Z" fill="#0284c7" {...ST} />
      <polygon points="74,88 84,112 94,88" fill="#ffffff" {...ST_THIN} />
      <AvatarHead cx={84} cy={60} r={18} skin="#f3be96" hair="#1e293b" hairStyle="short" glasses />
      <rect x="98" y="114" width="28" height="36" rx="4" fill="#fde68a" {...ST_THIN} />
      <DirectionArrow x1={124} y1={94} x2={150} y2={76} color="#0284c7" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'part-time': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={172} rx={116} ry={7} />
      {/* Clock showing partial 3-hour work slice (90 deg amber sector) */}
      <AnalogClockDial
        cx={78}
        cy={96}
        r={44}
        hourAngle={90}
        minuteAngle={0}
        animateMinute
        rimColor="#d97706"
        sectorStart={0}
        sectorEnd={90}
        sectorFill="rgba(245, 158, 11, 0.38)"
      />

      {/* 5-day schedule card: ONLY 3 half-height amber blocks, 2 empty dashed days */}
      <rect x="142" y="34" width="136" height="124" rx="14" fill="#ffffff" {...ST} />
      {[0, 1, 2, 3, 4].map((d) => {
        const active = d % 2 === 0
        return (
          <g key={d}>
            <rect
              x={156 + d * 22}
              y="50"
              width="16"
              height="78"
              rx="5"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {active && (
              <rect
                x={156 + d * 22}
                y="90"
                width="16"
                height="38"
                rx="5"
                fill="#f59e0b"
                stroke="#b45309"
                strokeWidth="1.8"
              />
            )}
          </g>
        )
      })}
      {/* Half-filled meter bar */}
      <rect x="156" y="138" width="108" height="10" rx="5" fill="#f1f5f9" {...ST_THIN} />
      <rect x="156" y="138" width="46" height="10" rx="5" fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  'resume': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={78} ry={7} />
      {/* Crisp CV / resume paper sheet */}
      <rect x="86" y="16" width="132" height="158" rx="10" fill="#ffffff" {...ST} />
      {/* Profile photo avatar in top-left */}
      <rect x="100" y="30" width="36" height="40" rx="6" fill="#dbeafe" {...ST_THIN} />
      <circle cx="118" cy="44" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.5" />
      <path d="M 106 66 Q 118 54 130 66 Z" fill="#2563eb" />
      {/* Header lines */}
      <rect x="146" y="34" width="56" height="8" rx="4" fill="#1e293b" />
      <rect x="146" y="48" width="42" height="6" rx="3" fill="#60a5fa" />
      <rect x="146" y="60" width="48" height="5" rx="2.5" fill="#cbd5e1" />

      <line x1="100" y1="80" x2="204" y2="80" stroke="#e2e8f0" strokeWidth="2" />

      {/* Education row (graduation cap icon) + Experience row (briefcase icon) */}
      <polygon points="102,96 112,91 122,96 112,101" fill="#2563eb" />
      <rect x="130" y="92" width="70" height="6" rx="3" fill="#94a3b8" />
      <rect x="130" y="102" width="52" height="5" rx="2.5" fill="#cbd5e1" />

      <rect x="104" y="118" width="16" height="12" rx="2" fill="#92400e" />
      <rect x="130" y="118" width="70" height="6" rx="3" fill="#94a3b8" />
      <rect x="130" y="128" width="58" height="5" rx="2.5" fill="#cbd5e1" />

      {/* Skill stars & approved green seal */}
      {[108, 126, 144].map((sx) => (
        <StarFourPoint key={sx} cx={sx} cy={152} r={7} fill="#fbbf24" />
      ))}
      <g className="vv-box vv-anim-float">
        <circle cx="192" cy="152" r="11" fill="#22c55e" {...ST_THIN} />
        <polyline points="187,152 191,156 198,148" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'salary': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Monthly calendar page on left with payday star */}
      <rect x="32" y="42" width="94" height="98" rx="12" fill="#ffffff" {...ST} />
      <rect x="32" y="42" width="94" height="24" rx="12" fill="#ef4444" />
      <rect x="32" y="54" width="94" height="12" fill="#ef4444" />
      {[52, 106].map((rx) => (
        <rect key={rx} x={rx - 3} y="35" width="6" height="14" rx="3" fill="#1e2f47" />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const c = i % 4
        const r = Math.floor(i / 4)
        return (
          <rect
            key={i}
            x={44 + c * 19}
            y={76 + r * 18}
            width="13"
            height="11"
            rx="2.5"
            fill={i === 11 ? '#fde047' : '#eff6ff'}
            stroke={i === 11 ? '#ca8a04' : '#cbd5e1'}
            strokeWidth="1.3"
          />
        )
      })}

      {/* Monthly direct-deposit arrow -> payslip envelope & bundled banknotes */}
      <DirectionArrow x1={136} y1={92} x2={168} y2={92} color="#16a34a" width={3.8} head={8} className="vv-anim-slide-right" />

      {/* Payslip envelope + thick green banknote stack */}
      <rect x="180" y="46" width="88" height="54" rx="8" fill="#ffffff" {...ST} />
      <polyline points="184,50 224,78 264,50" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="224" cy="74" r="10" fill="#22c55e" />
      <text x="224" y="78" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">$</text>

      {[134, 126, 118].map((by, idx) => (
        <g key={by}>
          <rect x="184" y={by} width="80" height="18" rx="4" fill={idx === 2 ? '#4ade80' : '#22c55e'} {...ST_THIN} />
          <rect x="216" y={by} width="16" height="18" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.2" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'shift': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-shift-disc`}>
          <circle cx="152" cy="96" r="64" />
        </clipPath>
      </defs>
      {/* Split day-shift / night-shift circular dial */}
      <g clipPath={`url(#${uid}-shift-disc)`}>
        <rect x="88" y="32" width="64" height="128" fill="#fef3c7" />
        <rect x="152" y="32" width="64" height="128" fill="#1e293b" />
      </g>
      <circle cx="152" cy="96" r="64" fill="none" {...ST} />
      <SunWithRays cx={116} cy={76} r={14} rayLen={5} />
      <CrescentMoon cx={184} cy={76} r={14} />

      {/* Rotating shift-change arrows around central clock */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 74 74 A 80 80 0 0 1 230 74" fill="none" stroke="#2563eb" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="230,74 221,66 233,62" fill="#2563eb" />
        <path d="M 230 118 A 80 80 0 0 1 74 118" fill="none" stroke="#f59e0b" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="74,118 83,126 71,130" fill="#f59e0b" />
      </g>

      <AnalogClockDial cx={152} cy={118} r={24} hourAngle={-60} minuteAngle={180} rimColor="#2563eb" />
    </VocabSvgCanvas>
  ),

  'work': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Rotating productivity gear above right */}
      <GearWheel cx={238} cy={54} r={20} teeth={8} fill="#60a5fa" holeFill="#f4f8fd" spinClass="vv-anim-spin" />

      {/* Desk lamp shining warm cone onto desk */}
      <polygon points="68,54 36,144 126,144" fill="#fef08a" opacity="0.32" />
      <polyline points="48,144 42,92 68,54" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 56 48 L 80 58 L 66 66 Z" fill="#f59e0b" {...ST_THIN} />

      {/* Focused person working on open laptop + steaming mug */}
      <path d="M 106 146 L 114 96 Q 117 84 134 84 H 170 Q 187 84 190 96 L 198 146 Z" fill="#2563eb" {...ST} />
      <AvatarHead cx={152} cy={58} r={17.5} skin="#fbd3b4" hair="#334155" hairStyle="short" glasses />

      {/* Open laptop back with glowing emblem */}
      <rect x="118" y="104" width="68" height="42" rx="6" fill="#cbd5e1" {...ST} />
      <circle cx="152" cy="125" r="6" fill="#ffffff" />

      {/* Steaming mug on right */}
      <rect x="218" y="122" width="22" height="24" rx="4" fill="#ef4444" {...ST} />
      <path d="M 240 128 A 6 6 0 0 1 240 140" fill="none" {...ST} />
      <path d="M 229 114 Q 225 104 231 96" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />

      <rect x="28" y="146" width="248" height="20" rx="5" fill="#b45309" {...ST} />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
