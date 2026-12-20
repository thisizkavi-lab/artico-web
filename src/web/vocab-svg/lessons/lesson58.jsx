import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 58: Free time activities (89 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function Hills({ front = '#4ade80', back = '#86efac', yBase = 144 }) {
  return (
    <g>
      <path
        d={`M 0 ${yBase + 4} Q 76 ${yBase - 24} 156 ${yBase - 4} T 304 ${yBase - 12} L 304 192 L 0 192 Z`}
        fill={back}
      />
      <path
        d={`M 0 ${yBase + 16} Q 94 ${yBase - 8} 190 ${yBase + 12} T 304 ${yBase + 4} L 304 192 L 0 192 Z`}
        fill={front}
      />
    </g>
  )
}

function PineTree({ cx, yBottom, h = 52, fill = '#15803d', shade = '#166534' }) {
  return (
    <g>
      <rect x={cx - 3.5} y={yBottom - 12} width="7" height="12" rx="1.5" fill="#78350f" {...ST_THIN} />
      <polygon
        points={`${cx},${yBottom - h * 0.72} ${cx - h * 0.36},${yBottom - 11} ${cx + h * 0.36},${yBottom - 11}`}
        fill={shade}
        {...ST_THIN}
      />
      <polygon
        points={`${cx},${yBottom - h} ${cx - h * 0.28},${yBottom - h * 0.38} ${cx + h * 0.28},${yBottom - h * 0.38}`}
        fill={fill}
        {...ST_THIN}
      />
    </g>
  )
}

function MusicNote({ x, y, color = '#285bcc', beamed = false, className = '' }) {
  if (beamed) {
    return (
      <g className={className ? `vv-box ${className}` : undefined}>
        <ellipse cx={x} cy={y} rx="4.5" ry="3.4" transform={`rotate(-18 ${x} ${y})`} fill={color} />
        <ellipse cx={x + 12} cy={y - 3} rx="4.5" ry="3.4" transform={`rotate(-18 ${x + 12} ${y - 3})`} fill={color} />
        <path
          d={`M ${x + 3.6} ${y - 1} L ${x + 3.6} ${y - 16} L ${x + 15.6} ${y - 19} L ${x + 15.6} ${y - 4}`}
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    )
  }
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <ellipse cx={x} cy={y} rx="4.6" ry="3.5" transform={`rotate(-18 ${x} ${y})`} fill={color} />
      <path
        d={`M ${x + 3.8} ${y - 1} L ${x + 3.8} ${y - 16} Q ${x + 11} ${y - 13} ${x + 10} ${y - 7}`}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function PersonHead({ cx, cy, r = 12, skin = '#fbd3b4', hair = '#1e2f47', happy = false }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={skin} {...ST} />
      <path
        d={`M ${cx - r} ${cy - 1} A ${r} ${r} 0 0 1 ${cx + r} ${cy - 1} Q ${cx + r * 0.45} ${cy - r * 0.55} ${cx - r * 0.2} ${cy - r * 0.45} Q ${cx - r * 0.75} ${cy - r * 0.35} ${cx - r} ${cy - 1} Z`}
        fill={hair}
        {...ST_THIN}
      />
      {happy ? (
        <g>
          <path d={`M ${cx - 5.5} ${cy + 0.5} Q ${cx - 3.5} ${cy - 2} ${cx - 1.5} ${cy + 0.5}`} stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
          <path d={`M ${cx + 1.5} ${cy + 0.5} Q ${cx + 3.5} ${cy - 2} ${cx + 5.5} ${cy + 0.5}`} stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx={cx - 3.6} cy={cy + 0.5} r="1.4" fill="#1e2f47" />
          <circle cx={cx + 3.6} cy={cy + 0.5} r="1.4" fill="#1e2f47" />
        </g>
      )}
      <path
        d={`M ${cx - 3.2} ${cy + 4.8} Q ${cx} ${cy + 7.6} ${cx + 3.2} ${cy + 4.8}`}
        stroke="#1e2f47"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Hobbies, crafts, and creative activities (18 terms)
     ======================================================================== */

  'hobby': () => (
    <VocabSvgCanvas bg="#f5f7ff">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Orbiting dashed ring */}
      <circle cx="152" cy="96" r="58" fill="none" stroke="#c7d2fe" strokeWidth="2.2" strokeDasharray="5 5" />
      {/* Center warm passion badge */}
      <circle cx="152" cy="96" r="24" fill="#ffffff" {...ST} />
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 108 C 135 96 136 81 145 81 C 149 81 151 85 152 87 C 153 85 155 81 159 81 C 168 81 169 96 152 108 Z"
          fill="#f43f5e"
          stroke="#be123c"
          strokeWidth="2"
        />
      </g>
      {/* Top-left: Mini paint palette */}
      <g className="vv-box vv-anim-float">
        <circle cx="92" cy="54" r="22" fill="#fef3c7" {...ST} />
        <ellipse cx="92" cy="55" rx="13" ry="10" fill="#fde68a" {...ST_THIN} />
        <circle cx="86" cy="52" r="2.5" fill="#ef4444" />
        <circle cx="92" cy="49" r="2.5" fill="#3b82f6" />
        <circle cx="98" cy="53" r="2.5" fill="#16a34a" />
        <circle cx="95" cy="59" r="2.2" fill="#ffffff" {...ST_THIN} />
      </g>
      {/* Top-right: Mini camera */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="212" cy="54" r="22" fill="#dbeafe" {...ST} />
        <rect x="199" y="47" width="26" height="17" rx="4" fill="#334155" {...ST_THIN} />
        <rect x="206" y="43" width="8" height="4" rx="1.5" fill="#64748b" {...ST_THIN} />
        <circle cx="212" cy="55.5" r="5.5" fill="#60a5fa" stroke="#ffffff" strokeWidth="1.6" />
      </g>
      {/* Bottom-left: Mini yarn & needle */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="92" cy="138" r="22" fill="#fce7f3" {...ST} />
        <line x1="80" y1="148" x2="104" y2="126" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="80" y1="126" x2="104" y2="148" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="92" cy="138" r="10" fill="#ec4899" {...ST_THIN} />
        <path d="M 85 134 Q 92 139 99 134" stroke="#fbcfe8" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      {/* Bottom-right: Mini sprout / craft pot */}
      <g className="vv-box vv-anim-float">
        <circle cx="212" cy="138" r="22" fill="#dcfce7" {...ST} />
        <polygon points="204,140 220,140 217,150 207,150" fill="#ea580c" {...ST_THIN} />
        <line x1="212" y1="140" x2="212" y2="127" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="207" cy="131" rx="5" ry="3" transform="rotate(-25 207 131)" fill="#22c55e" {...ST_THIN} />
        <ellipse cx="217" cy="130" rx="5" ry="3" transform="rotate(25 217 130)" fill="#4ade80" {...ST_THIN} />
      </g>
      <StarFourPoint cx={152} cy={30} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={96} r={5.5} fill="#60a5fa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'arrange flowers': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={166} rx={78} ry={8} />
      {/* Table surface line */}
      <line x1="42" y1="162" x2="262" y2="162" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      {/* Stems already arranged in vase */}
      <path d="M 142 124 Q 116 96 104 68" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 156 124 Q 186 92 198 66" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="122" cy="96" rx="9" ry="4.5" transform="rotate(-32 122 96)" fill="#4ade80" {...ST_THIN} />
      <ellipse cx="182" cy="94" rx="9" ry="4.5" transform="rotate(30 182 94)" fill="#4ade80" {...ST_THIN} />
      {/* Left yellow bloom */}
      <g>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle
            key={a}
            cx={104 + 8 * Math.cos((a * Math.PI) / 180)}
            cy={66 + 8 * Math.sin((a * Math.PI) / 180)}
            r="6"
            fill="#fde047"
            {...ST_THIN}
          />
        ))}
        <circle cx="104" cy="66" r="4.5" fill="#f59e0b" {...ST_THIN} />
      </g>
      {/* Right purple bloom */}
      <g>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle
            key={a}
            cx={198 + 7.5 * Math.cos((a * Math.PI) / 180)}
            cy={64 + 7.5 * Math.sin((a * Math.PI) / 180)}
            r="5.8"
            fill="#c084fc"
            {...ST_THIN}
          />
        ))}
        <circle cx="198" cy="64" r="4" fill="#fef08a" {...ST_THIN} />
      </g>
      {/* Hand actively placing central rose stem downward */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="150" y1="46" x2="150" y2="118" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="141" cy="78" rx="8" ry="4" transform="rotate(-24 141 78)" fill="#22c55e" {...ST_THIN} />
        {/* Rose head */}
        <path
          d="M 138 44 C 136 60 164 60 162 44 L 155 50 L 150 40 L 145 50 Z"
          fill="#f43f5e"
          {...ST}
        />
        {/* Hand & sleeved forearm entering from right gripping stem */}
        <path d="M 174 66 L 236 56" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 174 66 L 236 56" stroke="#fbd3b4" strokeWidth="10" strokeLinecap="round" />
        <polygon points="304,32 226,44 230,70 304,65" fill="#a855f7" />
        <path d="M 303 32 L 226 44 L 230 70 L 303 65" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <rect x="150" y="61" width="26" height="13" rx="6.5" fill="#fbd3b4" {...ST} />
      </g>
      <DirectionArrow x1={128} y1={34} x2={128} y2={58} color="#db2777" width={2.8} head={7} />
      {/* Ceramic Ikebana Vase */}
      <path
        d="M 118 122 L 186 122 Q 196 142 178 162 L 126 162 Q 108 142 118 122 Z"
        fill="#38bdf8"
        {...ST}
      />
      <ellipse cx="152" cy="122" rx="34" ry="6" fill="#0284c7" {...ST} />
      <path d="M 126 136 Q 152 144 178 136" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
      {/* Floral shears on table */}
      <g transform="translate(66, 150)">
        <line x1="0" y1="6" x2="26" y2="-2" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="0" y1="-2" x2="26" y2="6" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="-4" cy="7" r="5" fill="none" stroke="#ef4444" strokeWidth="2.4" />
        <circle cx="-4" cy="-3" r="5" fill="none" stroke="#ef4444" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'bake': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <defs>
        <linearGradient id={`${uid}-oven`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
      </defs>
      <GroundShadow cx={156} cy={170} rx={104} ry={8} />
      {/* Built-in Oven Body */}
      <rect x="96" y="26" width="166" height="138" rx="12" fill="#e2e8f0" {...ST} />
      <rect x="96" y="26" width="166" height="28" rx="12" fill="#334155" {...ST} />
      <circle cx="122" cy="40" r="5.5" fill="#94a3b8" {...ST_THIN} />
      <circle cx="142" cy="40" r="5.5" fill="#f97316" {...ST_THIN} />
      <rect x="166" y="34" width="38" height="12" rx="4" fill="#0f172a" />
      <line x1="173" y1="40" x2="196" y2="40" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" />
      {/* Warm glowing oven cavity */}
      <rect x="112" y="64" width="134" height="76" rx="8" fill={`url(#${uid}-oven)`} {...ST} />
      {/* Glowing top heating coil */}
      <path d="M 124 72 Q 138 76 152 72 T 180 72 T 208 72 T 234 72" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
      {/* Oven rack */}
      <line x1="114" y1="118" x2="244" y2="118" stroke="#64748b" strokeWidth="2.4" />
      {/* Lowered open oven door */}
      <polygon points="104,144 254,144 268,166 90,166" fill="#cbd5e1" {...ST} />
      <line x1="116" y1="158" x2="242" y2="158" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
      {/* Oven-mitted hands sliding tray of muffins INTO oven */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="58" y="108" width="96" height="8" rx="3" fill="#475569" {...ST} />
        {/* Rising golden muffins on tray */}
        {[78, 106, 134].map((mx) => (
          <g key={mx}>
            <polygon points={`${mx - 8},108 ${mx + 8},108 ${mx + 6},98 ${mx - 6},98`} fill="#f472b6" {...ST_THIN} />
            <path d={`M ${mx - 10} 98 A 10 9 0 0 1 ${mx + 10} 98 Z`} fill="#f59e0b" {...ST_THIN} />
          </g>
        ))}
        {/* Sleeved forearm & red quilted oven mitt gripping tray */}
        <polygon points="0,101 36,101 36,121 0,121" fill="#3b82f6" />
        <path d="M 1 101 L 36 101 L 36 121 L 1 121" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path
          d="M 30 98 L 58 98 A 9 9 0 0 1 67 107 L 67 116 A 8 8 0 0 1 59 124 L 30 124 Z"
          fill="#ef4444"
          {...ST}
        />
        <path d="M 44 98 Q 48 88 55 92 Q 58 95 54 98" fill="#ef4444" {...ST} />
      </g>
      <DirectionArrow x1={48} y1={74} x2={98} y2={74} color="#ea580c" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'baking': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={166} rx={112} ry={9} />
      {/* Wooden rolling pin in back */}
      <g transform="rotate(-12 138 78)">
        <rect x="64" y="74" width="22" height="8" rx="4" fill="#92400e" {...ST_THIN} />
        <rect x="190" y="74" width="22" height="8" rx="4" fill="#92400e" {...ST_THIN} />
        <rect x="82" y="68" width="112" height="20" rx="6" fill="#d97706" {...ST} />
      </g>
      {/* Rising warm bakery steam */}
      <path d="M 112 66 Q 106 54 114 44 T 112 26" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 154 58 Q 148 46 156 36 T 154 18" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />
      {/* Wire cooling rack */}
      <rect x="44" y="146" width="216" height="8" rx="3" fill="#94a3b8" {...ST} />
      <line x1="62" y1="154" x2="62" y2="162" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="242" y1="154" x2="242" y2="162" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      {/* Scored artisan sourdough boule */}
      <path d="M 58 146 C 54 102 142 102 138 146 Z" fill="#d97706" {...ST} />
      <path d="M 74 120 Q 98 110 122 120" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
      <path d="M 80 130 Q 98 122 116 130" stroke="#fef3c7" strokeWidth="2.6" strokeLinecap="round" />
      {/* Golden crescent croissant */}
      <g transform="translate(174, 130)">
        <path
          d="M -28 14 Q -24 -18 0 -18 Q 24 -18 28 14 Q 14 4 0 4 Q -14 4 -28 14 Z"
          fill="#f59e0b"
          {...ST}
        />
        <path d="M -12 -14 L -8 5 M 12 -14 L 8 5" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Frosted berry cupcake */}
      <g transform="translate(228, 126)">
        <polygon points="-14,20 14,20 18,-2 -18,-2" fill="#f9a8d4" {...ST} />
        <line x1="-8" y1="-2" x2="-6" y2="20" stroke="#db2777" strokeWidth="1.5" />
        <line x1="0" y1="-2" x2="0" y2="20" stroke="#db2777" strokeWidth="1.5" />
        <line x1="8" y1="-2" x2="6" y2="20" stroke="#db2777" strokeWidth="1.5" />
        <path d="M -20 -2 C -22 -20 22 -20 20 -2 Z" fill="#fff1f2" {...ST} />
        <circle cx="0" cy="-19" r="5" fill="#ef4444" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'collect stamps': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={169} rx={110} ry={8} />
      {/* Open Stamp Collector Album */}
      <rect x="38" y="30" width="208" height="132" rx="10" fill="#1e3a8a" {...ST} />
      <rect x="44" y="36" width="96" height="120" rx="5" fill="#fffbeb" {...ST_THIN} />
      <rect x="144" y="36" width="96" height="120" rx="5" fill="#fffbeb" {...ST_THIN} />
      <line x1="142" y1="34" x2="142" y2="158" stroke="#94a3b8" strokeWidth="2.4" />
      {/* Stamp 1: Mountain stamp */}
      <g transform="translate(56, 48)">
        <rect width="32" height="38" fill="#ffffff" stroke="#64748b" strokeWidth="2" strokeDasharray="3 2" />
        <rect x="4" y="4" width="24" height="30" fill="#bae6fd" />
        <polygon points="6,34 16,16 26,34" fill="#2563eb" />
        <circle cx="22" cy="12" r="3.5" fill="#fbbf24" />
      </g>
      {/* Stamp 2: Flower stamp */}
      <g transform="translate(98, 48)">
        <rect width="32" height="38" fill="#ffffff" stroke="#64748b" strokeWidth="2" strokeDasharray="3 2" />
        <rect x="4" y="4" width="24" height="30" fill="#fce7f3" />
        <circle cx="16" cy="19" r="7" fill="#ec4899" />
        <circle cx="16" cy="19" r="3" fill="#fde047" />
      </g>
      {/* Stamp 3: Sailboat stamp */}
      <g transform="translate(56, 102)">
        <rect width="32" height="38" fill="#ffffff" stroke="#64748b" strokeWidth="2" strokeDasharray="3 2" />
        <rect x="4" y="4" width="24" height="30" fill="#dcfce7" />
        <polygon points="16,10 16,26 25,26" fill="#f97316" />
        <polygon points="8,27 24,27 21,32 11,32" fill="#78350f" />
      </g>
      {/* Stamp 4: Star stamp on right page */}
      <g transform="translate(156, 48)">
        <rect width="32" height="38" fill="#ffffff" stroke="#64748b" strokeWidth="2" strokeDasharray="3 2" />
        <rect x="4" y="4" width="24" height="30" fill="#ede9fe" />
        <StarFourPoint cx={16} cy={19} r={8} fill="#7c3aed" />
      </g>
      {/* Empty dashed slot waiting for rare gold stamp */}
      <rect x="156" y="102" width="32" height="38" rx="2" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
      {/* Tweezers placing rare gold stamp into slot */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(194, 84) rotate(-8)">
          <rect width="34" height="40" fill="#ffffff" stroke="#b45309" strokeWidth="2.2" strokeDasharray="3 2" />
          <rect x="4" y="4" width="26" height="32" fill="#fbbf24" />
          <path d="M 10 26 L 17 12 L 24 26 Z" fill="#b45309" />
        </g>
        {/* Silver philately tweezers */}
        <path d="M 222 92 L 268 58 M 226 98 L 268 58" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      {/* Magnifying glass */}
      <g transform="translate(226, 138)">
        <line x1="12" y1="12" x2="30" y2="28" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="0" cy="0" r="16" fill="rgba(186, 230, 253, 0.45)" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'cook': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Home chef in apron & toque tossing veggies in sizzling skillet */}
      <g>
        {/* Puffy white chef toque */}
        <path d="M 100 50 C 90 36 106 24 116 32 C 122 22 138 24 140 34 C 150 30 158 44 146 52 Z" fill="#ffffff" {...ST} />
        <rect x="102" y="48" width="42" height="9" rx="3" fill="#ffffff" {...ST} />
        <PersonHead cx={123} cy={69} r={13} hair="#78350f" happy />
        {/* Chef torso + red apron */}
        <path d="M 96 146 L 102 88 Q 123 82 144 88 L 150 146 Z" fill="#ffffff" {...ST} />
        <path d="M 106 94 L 140 94 L 144 146 L 102 146 Z" fill="#ef4444" {...ST} />
        {/* Arm holding skillet handle */}
        <path d="M 140 98 L 168 114" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 140 98 L 168 114" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 136 96 L 152 105" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
      </g>
      {/* Stovetop burner + blue/orange flame */}
      <rect x="164" y="142" width="96" height="16" rx="4" fill="#334155" {...ST} />
      <g className="vv-box vv-anim-flame">
        <path d="M 192 142 Q 198 128 204 142 Q 212 126 218 142 Q 226 128 232 142 Z" fill="#38bdf8" />
        <path d="M 198 142 Q 204 133 210 142 Q 216 132 224 142 Z" fill="#fbbf24" />
      </g>
      {/* Skillet tilted slightly */}
      <line x1="162" y1="114" x2="188" y2="118" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <path d="M 184 114 L 248 114 L 240 130 L 192 130 Z" fill="#1e293b" {...ST} />
      {/* Tossed colorful veggies jumping in air */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="204" cy="92" r="5.5" fill="#ef4444" {...ST_THIN} />
        <rect x="218" y="80" width="11" height="6" rx="2" transform="rotate(25 223 83)" fill="#f97316" {...ST_THIN} />
        <circle cx="232" cy="96" r="5" fill="#16a34a" {...ST_THIN} />
        <circle cx="212" cy="103" r="4.5" fill="#fbbf24" {...ST_THIN} />
      </g>
      <path d="M 196 106 Q 216 68 238 104" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="4 3" />
    </VocabSvgCanvas>
  ),

  'cooking': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Kitchen counter */}
      <rect x="26" y="148" width="252" height="16" rx="5" fill="#e2e8f0" {...ST} />
      {/* Rising aromatic steam from simmering Dutch oven */}
      <path d="M 102 72 Q 96 56 104 44 T 102 24" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 130 68 Q 124 52 132 40 T 130 20" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />
      {/* Wooden stirring spoon sticking out of pot */}
      <line x1="136" y1="92" x2="164" y2="54" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      {/* Red enameled Dutch oven stockpot */}
      <path d="M 64 90 L 160 90 L 154 148 L 70 148 Z" fill="#ef4444" {...ST} />
      <path d="M 54 96 L 64 96 M 160 96 L 170 96" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      {/* Simmering stew surface */}
      <ellipse cx="112" cy="90" rx="48" ry="8" fill="#f97316" {...ST} />
      <circle cx="96" cy="89" r="3.5" fill="#fde047" />
      <circle cx="122" cy="91" r="4" fill="#fde047" />
      {/* Tilted pot lid resting on left */}
      <ellipse cx="88" cy="80" rx="30" ry="6" transform="rotate(-14 88 80)" fill="#dc2626" {...ST} />
      <circle cx="86" cy="72" r="4" fill="#1e2f47" />
      {/* Wooden cutting board + chopped ingredients + olive oil bottle on right */}
      <rect x="176" y="136" width="88" height="12" rx="4" fill="#d97706" {...ST} />
      {/* Olive oil bottle */}
      <path d="M 240 96 L 252 96 L 256 112 L 256 136 L 236 136 L 236 112 Z" fill="#fde047" {...ST} />
      <rect x="243" y="88" width="6" height="8" rx="1.5" fill="#78350f" {...ST_THIN} />
      {/* Sliced carrots & broccoli */}
      <circle cx="192" cy="131" r="5" fill="#f97316" {...ST_THIN} />
      <circle cx="204" cy="132" r="5" fill="#f97316" {...ST_THIN} />
      <circle cx="220" cy="129" r="6.5" fill="#16a34a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'do pottery': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={94} ry={9} />
      {/* Potter's wheel base & splash pan */}
      <rect x="92" y="146" width="120" height="18" rx="6" fill="#64748b" {...ST} />
      <ellipse cx="152" cy="144" rx="66" ry="12" fill="#94a3b8" {...ST} />
      {/* Spinning wheel head with motion arcs */}
      <ellipse cx="152" cy="140" rx="44" ry="8" fill="#cbd5e1" {...ST} />
      <g className="vv-box vv-anim-wave">
        <path d="M 118 141 Q 152 147 186 141" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" />
      </g>
      {/* Wet terracotta clay vessel being shaped */}
      <path
        d="M 130 74 Q 138 94 126 114 Q 118 130 132 140 L 172 140 Q 186 130 178 114 Q 166 94 174 74 Z"
        fill="#c2410c"
        {...ST}
      />
      <ellipse cx="152" cy="74" rx="22" ry="5.5" fill="#9a3412" {...ST} />
      <path d="M 134 102 Q 152 108 170 102" stroke="#fdba74" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path d="M 131 118 Q 152 125 173 118" stroke="#fdba74" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      {/* Left and right sleeved potter hands shaping clay vessel */}
      <g className="vv-box vv-anim-float">
        <polygon points="0,89 62,94 60,118 0,118" fill="#0d9488" />
        <path d="M 1 89 L 62 94 L 60 118 L 1 118" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 60 95 L 116 98 Q 126 98 126 108 Q 126 118 114 118 L 60 115 Z" fill="#fbd3b4" {...ST} />
        <polygon points="304,89 242,94 244,118 304,118" fill="#0d9488" />
        <path d="M 303 89 L 242 94 L 244 118 L 303 118" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 244 95 L 188 98 Q 178 98 178 108 Q 178 118 190 118 L 244 115 Z" fill="#fbd3b4" {...ST} />
      </g>
      <DirectionArrow x1={76} y1={76} x2={108} y2={76} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={228} y1={76} x2={196} y2={76} color="#285bcc" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'do puzzles': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Puzzle board frame (2x2 large scenic jigsaw with missing top-right piece) */}
      <rect x="68" y="42" width="144" height="114" rx="10" fill="#ffffff" {...ST} />
      {/* Assembled sky & sun & hills inside left/bottom quadrants */}
      <rect x="74" y="48" width="66" height="51" fill="#bae6fd" />
      <circle cx="96" cy="68" r="10" fill="#fbbf24" />
      <rect x="74" y="99" width="132" height="51" fill="#86efac" />
      <polygon points="84,150 120,104 156,150" fill="#16a34a" />
      <polygon points="132,150 166,112 198,150" fill="#15803d" />
      {/* Empty slot at top-right */}
      <rect x="140" y="48" width="66" height="51" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
      {/* Jigsaw grid lines & tabs */}
      <path d="M 140 48 L 140 68 A 7 7 0 1 1 140 82 L 140 118 A 7 7 0 1 0 140 132 L 140 150" fill="none" {...ST} />
      <path d="M 74 99 L 98 99 A 7 7 0 1 0 112 99 L 164 99 A 7 7 0 1 1 178 99 L 206 99" fill="none" {...ST} />
      {/* Hand lowering the missing blue-sky jigsaw piece into the empty slot */}
      <g className="vv-box vv-anim-slide-down">
        <g transform="translate(154, 22)">
          <rect x="0" y="0" width="56" height="44" rx="4" fill="#7dd3fc" {...ST} />
          <circle cx="0" cy="22" r="6.5" fill="#7dd3fc" {...ST} />
          <circle cx="28" cy="44" r="6.5" fill="#7dd3fc" {...ST} />
          {/* Fluffy white cloud on piece */}
          <ellipse cx="28" cy="22" rx="14" ry="7" fill="#ffffff" />
        </g>
        {/* Sleeved hand entering from right gripping top of piece */}
        <polygon points="304,2 244,14 250,32 304,24" fill="#3b82f6" />
        <path d="M 303 2 L 244 14 L 250 32 L 303 24" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 194 26 L 246 13 L 252 30 L 200 41 Q 190 36 194 26 Z" fill="#fbd3b4" {...ST} />
      </g>
      <DirectionArrow x1={230} y1={52} x2={212} y2={70} color="#285bcc" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'draw (art)': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Spiral-bound sketchbook angled cleanly */}
      <rect x="54" y="28" width="176" height="134" rx="8" fill="#ffffff" {...ST} />
      {[42, 62, 82, 102, 122, 142].map((ry) => (
        <g key={ry}>
          <circle cx="62" cy={ry} r="3" fill="#cbd5e1" />
          <path d={`M 48 ${ry - 2} Q 55 ${ry - 6} 62 ${ry - 2}`} stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      {/* Crisp graphite line-art mountain & pine sketch inside pad */}
      <rect x="76" y="44" width="134" height="98" rx="4" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
      <polygon points="84,136 122,74 158,136" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 111 92 L 122 98 L 131 90" fill="none" stroke="#334155" strokeWidth="1.8" />
      <path d="M 140 136 L 172 86 L 198 136" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="176" cy="62" r="10" fill="none" stroke="#475569" strokeWidth="1.8" />
      {/* Graphite hatching shading strokes */}
      <path d="M 104 128 L 118 104 M 112 132 L 124 110 M 120 134 L 129 118" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Animated wooden graphite pencil & artist hand */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '172px 86px' }}>
        <polygon points="172,86 184,74 191,81" fill="#fde68a" {...ST_THIN} />
        <polygon points="172,86 176,82 178,84" fill="#1e293b" />
        <polygon points="184,74 236,22 245,31 191,81" fill="#f59e0b" {...ST} />
        <polygon points="236,22 244,14 253,23 245,31" fill="#fda4af" {...ST} />
      </g>
      {/* Pink bevel eraser beside sketchbook */}
      <polygon points="244,138 274,132 278,148 248,154" fill="#f472b6" {...ST} />
    </VocabSvgCanvas>
  ),

  'knit': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={169} rx={96} ry={8} />
      {/* Knitted coral swatch hanging from horizontal stitches */}
      <path
        d="M 104 82 L 180 82 L 186 150 Q 168 158 142 152 Q 116 146 98 152 Z"
        fill="#fb7185"
        {...ST}
      />
      {/* V-stitch knit texture rows */}
      {[96, 112, 128, 142].map((sy) => (
        <path
          key={sy}
          d={`M 110 ${sy} L 116 ${sy + 6} L 122 ${sy} M 128 ${sy} L 134 ${sy + 6} L 140 ${sy} M 146 ${sy} L 152 ${sy + 6} L 158 ${sy} M 164 ${sy} L 170 ${sy + 6} L 176 ${sy}`}
          stroke="#ffe4e6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {/* Left knitting needle */}
      <line x1="62" y1="36" x2="158" y2="96" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="60" cy="35" r="5.5" fill="#92400e" {...ST_THIN} />
      {/* Right animated knitting needle looping yarn */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '142px 84px' }}>
        <line x1="222" y1="34" x2="126" y2="96" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="224" cy="33" r="5.5" fill="#92400e" {...ST_THIN} />
      </g>
      {/* Yarn strand trailing to round yarn ball on right */}
      <path d="M 176 82 Q 204 114 226 132" fill="none" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
      <circle cx="238" cy="136" r="24" fill="#f43f5e" {...ST} />
      <path d="M 220 124 Q 238 138 256 126 M 216 138 Q 238 150 260 138 M 228 114 Q 234 136 226 158" fill="none" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'make models': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Green self-healing hobby cutting mat with grid */}
      <rect x="28" y="34" width="248" height="128" rx="10" fill="#0d9488" {...ST} />
      <rect x="38" y="44" width="228" height="108" rx="4" fill="none" stroke="#5eead4" strokeWidth="1.4" opacity="0.65" />
      {[76, 114, 152, 190, 228].map((gx) => (
        <line key={gx} x1={gx} y1="44" x2={gx} y2="152" stroke="#5eead4" strokeWidth="1" opacity="0.45" />
      ))}
      {[71, 98, 125].map((gy) => (
        <line key={gy} x1="38" y1={gy} x2="266" y2={gy} stroke="#5eead4" strokeWidth="1" opacity="0.45" />
      ))}
      {/* Plastic model sprue runner frame on left */}
      <g transform="translate(48, 56)">
        <rect x="0" y="0" width="54" height="78" rx="3" fill="none" stroke="#cbd5e1" strokeWidth="4" />
        <line x1="0" y1="39" x2="54" y2="39" stroke="#cbd5e1" strokeWidth="3" />
        <circle cx="18" cy="20" r="8" fill="#94a3b8" {...ST_THIN} />
        <circle cx="38" cy="20" r="8" fill="#94a3b8" {...ST_THIN} />
        <polygon points="14,52 40,52 34,68 20,68" fill="#94a3b8" {...ST_THIN} />
      </g>
      {/* Partially assembled vintage airplane fuselage in center */}
      <g transform="translate(156, 102)">
        <ellipse cx="0" cy="0" rx="42" ry="12" fill="#3b82f6" {...ST} />
        <polygon points="-34,-4 -48,-20 -28,-10" fill="#ef4444" {...ST} />
        <ellipse cx="6" cy="-4" rx="11" ry="6" fill="#bae6fd" {...ST_THIN} />
        {/* Spinning nose propeller */}
        <ellipse cx="44" cy="0" rx="3" ry="18" fill="#fbbf24" {...ST_THIN} />
        <circle cx="44" cy="0" r="4" fill="#ef4444" {...ST_THIN} />
      </g>
      {/* Hand sliding top wing down onto fuselage */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="136" y="60" width="44" height="14" rx="6" fill="#fbbf24" {...ST} />
        <circle cx="146" cy="67" r="3.5" fill="#ef4444" />
        <circle cx="170" cy="67" r="3.5" fill="#ef4444" />
        <polygon points="304,22 226,42 230,62 304,48" fill="#2563eb" />
        <path d="M 303 22 L 226 42 L 230 62 L 303 48" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 176 58 L 228 42 L 232 58 L 180 71 Q 172 66 176 58 Z" fill="#fbd3b4" {...ST} />
      </g>
      {/* Tube of model cement glue at bottom right */}
      <polygon points="218,136 254,132 254,146 218,142" fill="#ffffff" {...ST_THIN} />
      <rect x="208" y="136" width="10" height="6" rx="1" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'paint': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={136} cy={172} rx={86} ry={8} />
      {/* Wooden A-frame artist easel */}
      <line x1="124" y1="18" x2="86" y2="172" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="128" y1="18" x2="166" y2="172" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="126" y1="24" x2="126" y2="170" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      {/* Stretched canvas on easel */}
      <rect x="76" y="34" width="104" height="92" rx="5" fill="#ffffff" {...ST} />
      <rect x="82" y="40" width="92" height="80" fill="#bae6fd" />
      <circle cx="104" cy="60" r="10" fill="#fde047" />
      <path d="M 82 98 Q 112 78 140 96 T 174 92 L 174 120 L 82 120 Z" fill="#4ade80" />
      {/* Fresh wet brushstroke of vibrant coral-orange */}
      <path d="M 114 70 Q 140 60 164 72" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      <rect x="68" y="126" width="120" height="8" rx="3" fill="#b45309" {...ST} />
      {/* Animated paintbrush sweeping across canvas */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '164px 72px' }}>
        <path d="M 160 72 Q 168 64 176 70 Q 170 78 160 72 Z" fill="#f97316" {...ST_THIN} />
        <rect x="174" y="66" width="8" height="7" transform="rotate(-18 178 69)" fill="#cbd5e1" {...ST_THIN} />
        <line x1="182" y1="68" x2="232" y2="52" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      {/* Wooden artist palette on right */}
      <g transform="translate(226, 128)">
        <path
          d="M -34 -6 C -36 -32 28 -34 34 -4 C 38 18 14 28 -8 24 C -18 22 -14 8 -24 6 C -32 4 -33 2 -34 -6 Z"
          fill="#fde68a"
          {...ST}
        />
        <circle cx="-18" cy="12" r="5" fill="#fefce8" {...ST_THIN} />
        <circle cx="-16" cy="-12" r="5.5" fill="#ef4444" />
        <circle cx="2" cy="-16" r="5.5" fill="#2563eb" />
        <circle cx="18" cy="-8" r="5.5" fill="#16a34a" />
        <circle cx="14" cy="10" r="5.5" fill="#a855f7" />
      </g>
    </VocabSvgCanvas>
  ),

  'photography': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Developed framed photo prints in background right */}
      <g transform="translate(186, 42) rotate(7)">
        <rect x="0" y="0" width="68" height="76" rx="4" fill="#ffffff" {...ST} />
        <rect x="6" y="6" width="56" height="50" fill="#bae6fd" />
        <polygon points="10,56 28,30 46,56" fill="#2563eb" />
        <polygon points="32,56 48,36 60,56" fill="#1d4ed8" />
        <circle cx="48" cy="20" r="6" fill="#fbbf24" />
      </g>
      {/* Tripod legs */}
      <line x1="118" y1="108" x2="84" y2="168" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="118" y1="108" x2="118" y2="170" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="118" y1="108" x2="152" y2="168" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      {/* Professional DSLR camera on tripod */}
      <rect x="74" y="56" width="88" height="54" rx="9" fill="#1e293b" {...ST} />
      <polygon points="98,56 106,42 130,42 138,56" fill="#334155" {...ST} />
      <rect x="82" y="48" width="12" height="8" rx="2" fill="#ef4444" {...ST_THIN} />
      {/* Multi-element camera lens with aperture blades */}
      <circle cx="118" cy="83" r="21" fill="#475569" {...ST} />
      <circle cx="118" cy="83" r="15" fill="#0f172a" {...ST_THIN} />
      <circle cx="118" cy="83" r="9" fill="#2563eb" />
      <circle cx="113" cy="78" r="3" fill="#bae6fd" />
      {/* Spare telephoto lens standing on right */}
      <rect x="206" y="122" width="32" height="46" rx="4" fill="#334155" {...ST} />
      <rect x="204" y="134" width="36" height="8" fill="#ef4444" {...ST_THIN} />
      <ellipse cx="222" cy="122" rx="16" ry="4" fill="#60a5fa" {...ST_THIN} />
      <StarFourPoint cx={136} cy={66} r={6} fill="#fde68a" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'pottery': () => (
    <VocabSvgCanvas bg="#faf5ef">
      <GroundShadow cx={152} cy={166} rx={112} ry={9} />
      {/* Wooden display shelf */}
      <rect x="36" y="152" width="232" height="12" rx="4" fill="#b47b4c" {...ST} />
      {/* Tall cobalt-glazed amphora vase */}
      <path
        d="M 134 42 L 170 42 Q 162 58 178 82 Q 194 114 172 152 L 132 152 Q 110 114 126 82 Q 142 58 134 42 Z"
        fill="#2563eb"
        {...ST}
      />
      <ellipse cx="152" cy="42" rx="18" ry="4.5" fill="#1e3a8a" {...ST} />
      {/* Handles on amphora */}
      <path d="M 136 52 C 114 54 112 80 126 84" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
      <path d="M 136 52 C 114 54 112 80 126 84" fill="none" {...ST} />
      <path d="M 168 52 C 190 54 192 80 178 84" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
      <path d="M 168 52 C 190 54 192 80 178 84" fill="none" {...ST} />
      {/* Geometric wave band on amphora */}
      <path d="M 122 104 Q 137 96 152 104 T 182 104" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
      {/* Left terracotta geometric pitcher */}
      <path
        d="M 66 86 L 96 86 Q 108 116 98 152 L 64 152 Q 54 116 66 86 Z"
        fill="#ea580c"
        {...ST}
      />
      <path d="M 96 94 C 112 96 112 120 98 124" fill="none" {...ST} />
      <path d="M 60 116 L 70 108 L 80 116 L 90 108 L 102 116" fill="none" stroke="#fed7aa" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Right stoneware glazed chawan tea bowl */}
      <path d="M 196 116 L 248 116 Q 246 146 232 152 L 212 152 Q 198 146 196 116 Z" fill="#0d9488" {...ST} />
      <path d="M 196 116 L 248 116 Q 242 130 228 128 Q 216 136 204 126 Z" fill="#ccfbf1" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'puzzles': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* 4 colorful interlocking jigsaw pieces on left */}
      <g transform="translate(46, 56)">
        <rect x="0" y="0" width="44" height="44" rx="4" fill="#ef4444" {...ST} />
        <rect x="44" y="0" width="44" height="44" rx="4" fill="#3b82f6" {...ST} />
        <rect x="0" y="44" width="44" height="44" rx="4" fill="#eab308" {...ST} />
        <rect x="44" y="44" width="44" height="44" rx="4" fill="#22c55e" {...ST} />
        <circle cx="44" cy="22" r="7.5" fill="#ef4444" {...ST} />
        <circle cx="66" cy="44" r="7.5" fill="#3b82f6" {...ST} />
        <circle cx="22" cy="44" r="7.5" fill="#eab308" {...ST} />
        <circle cx="44" cy="66" r="7.5" fill="#22c55e" {...ST} />
      </g>
      {/* 3D isometric twist cube puzzle on right */}
      <g transform="translate(212, 102)">
        {/* Top face */}
        <polygon points="0,-42 42,-20 0,2 -42,-20" fill="#fde047" {...ST} />
        <line x1="-14" y1="-35" x2="28" y2="-13" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="-28" y1="-27" x2="14" y2="-5" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="14" y1="-35" x2="-28" y2="-13" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="28" y1="-27" x2="-14" y2="-5" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Left face */}
        <polygon points="-42,-20 0,2 0,48 -42,26" fill="#ef4444" {...ST} />
        <line x1="-28" y1="-13" x2="-28" y2="33" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="-14" y1="-5" x2="-14" y2="41" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="-42" y1="-5" x2="0" y2="17" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="-42" y1="11" x2="0" y2="33" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Right face */}
        <polygon points="0,2 42,-20 42,26 0,48" fill="#3b82f6" {...ST} />
        <line x1="14" y1="-5" x2="14" y2="41" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="28" y1="-13" x2="28" y2="33" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="0" y1="17" x2="42" y2="-5" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="0" y1="33" x2="42" y2="11" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Floating loose turquoise jigsaw piece at top center */}
      <g className="vv-box vv-anim-float">
        <rect x="134" y="24" width="32" height="32" rx="4" transform="rotate(14 150 40)" fill="#a855f7" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'sew': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={168} rx={106} ry={8} />
      {/* Turquoise fabric flowing under needle with stitched red dashed seam */}
      <path
        d="M 38 144 Q 90 136 146 142 L 210 162 Q 124 174 44 164 Z"
        fill="#5eead4"
        {...ST}
      />
      <path d="M 52 152 Q 94 146 122 148" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      {/* Classic sewing machine body */}
      <path
        d="M 88 142 L 228 142 L 228 52 Q 228 38 210 38 L 112 38 Q 96 38 96 54 L 96 86 L 122 86 L 122 66 L 186 66 L 186 128 L 88 128 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Handwheel on right */}
      <circle cx="234" cy="72" r="16" fill="#cbd5e1" {...ST} />
      <circle cx="234" cy="72" r="6" fill="#475569" />
      {/* Red thread spool on top + thread path */}
      <rect x="156" y="20" width="14" height="18" rx="2" fill="#e11d48" {...ST_THIN} />
      <line x1="154" y1="20" x2="172" y2="20" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      <path d="M 156 28 Q 112 24 108 58 L 108 92" fill="none" stroke="#e11d48" strokeWidth="1.8" />
      {/* Tension dial */}
      <circle cx="109" cy="64" r="6" fill="#38bdf8" {...ST_THIN} />
      {/* Bobbing needle & presser foot */}
      <g className="vv-box vv-anim-bounce">
        <line x1="109" y1="86" x2="109" y2="124" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <path d="M 101 126 L 117 126" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      {/* Tomato pincushion on right */}
      <ellipse cx="258" cy="144" rx="16" ry="12" fill="#ef4444" {...ST} />
      <line x1="252" y1="133" x2="246" y2="118" stroke="#475569" strokeWidth="1.8" />
      <circle cx="246" cy="118" r="3" fill="#fde047" {...ST_THIN} />
      <line x1="264" y1="133" x2="270" y2="118" stroke="#475569" strokeWidth="1.8" />
      <circle cx="270" cy="118" r="3" fill="#3b82f6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'take photos': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Scenic subject in background: perched songbird on blossom branch */}
      <path d="M 28 54 Q 98 62 152 46" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="86" cy="48" rx="11" ry="8" fill="#38bdf8" {...ST_THIN} />
      <circle cx="94" cy="43" r="6" fill="#38bdf8" {...ST_THIN} />
      <polygon points="100,43 106,41 100,46" fill="#f59e0b" />
      {/* Camera flash burst */}
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="192" cy="54" r="22" fill="none" stroke="#fde047" strokeWidth="3" />
      </g>
      <StarFourPoint cx={192} cy={54} r={14} fill="#fde047" className="vv-anim-twinkle" />
      {/* Two hands holding up digital camera framing the bird on LCD viewfinder */}
      <rect x="88" y="68" width="128" height="82" rx="10" fill="#1e293b" {...ST} />
      <rect x="168" y="58" width="22" height="10" rx="3" fill="#ef4444" {...ST} />
      <DirectionArrow x1={179} y1={38} x2={179} y2={54} color="#ef4444" width={2.8} head={6} />
      {/* LCD live viewfinder screen framing the bird */}
      <rect x="100" y="78" width="88" height="62" rx="4" fill="#bae6fd" {...ST_THIN} />
      <path d="M 100 124 Q 144 108 188 122 L 188 140 L 100 140 Z" fill="#4ade80" />
      {/* Bird framed inside screen */}
      <ellipse cx="142" cy="108" rx="10" ry="7" fill="#0284c7" />
      <circle cx="150" cy="103" r="5" fill="#0284c7" />
      {/* Corner autofocus brackets */}
      <path d="M 114 92 L 114 86 L 120 86 M 174 86 L 168 86 M 174 86 L 174 92 M 114 124 L 114 130 L 120 130 M 174 124 L 174 130 L 168 130" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      {/* Left & right hands & sleeves gripping camera from bottom POV */}
      <path d="M 54 152 L 78 96 Q 92 94 94 108 L 90 156 Z" fill="#fbd3b4" {...ST} />
      <polygon points="39,192 54,150 91,154 88,192" fill="#2563eb" />
      <path d="M 39 191 L 54 150 L 91 154 L 88 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path d="M 250 152 L 226 96 Q 212 94 210 108 L 214 156 Z" fill="#fbd3b4" {...ST} />
      <polygon points="265,192 250,150 213,154 216,192" fill="#2563eb" />
      <path d="M 265 191 L 250 150 L 213 154 L 216 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Games and digital activities (13 terms)
     ======================================================================== */

  'board games': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Colorful tabletop board game board */}
      <rect x="44" y="34" width="184" height="124" rx="12" fill="#ffffff" {...ST} />
      <rect x="52" y="42" width="168" height="108" rx="8" fill="#ecfdf5" {...ST_THIN} />
      {/* Winding colored tile track */}
      {[
        [64, 122, '#ef4444'],
        [88, 122, '#fbbf24'],
        [112, 122, '#3b82f6'],
        [136, 122, '#22c55e'],
        [136, 96, '#a855f7'],
        [112, 96, '#f97316'],
        [88, 96, '#ef4444'],
        [88, 70, '#3b82f6'],
        [112, 70, '#fbbf24'],
        [136, 70, '#22c55e'],
        [160, 70, '#ec4899'],
        [184, 70, '#fde047'],
      ].map(([tx, ty, col], idx) => (
        <rect key={idx} x={tx} y={ty} width="20" height="20" rx="4" fill={col} {...ST_THIN} />
      ))}
      <StarFourPoint cx={194} cy={80} r={6} fill="#ffffff" />
      {/* Colorful game pawns standing on & beside board */}
      {[
        [74, 118, '#ef4444'],
        [122, 92, '#2563eb'],
        [248, 144, '#16a34a'],
      ].map(([px, py, pcol], idx) => (
        <g key={idx}>
          <path d={`M ${px - 8} ${py + 12} L ${px + 8} ${py + 12} L ${px + 4} ${py - 4} L ${px - 4} ${py - 4} Z`} fill={pcol} {...ST} />
          <circle cx={px} cy={py - 8} r="5.5" fill={pcol} {...ST} />
        </g>
      ))}
      {/* Two 6-sided dice on right */}
      <g transform="translate(242, 68) rotate(12)">
        <rect x="-15" y="-15" width="30" height="30" rx="6" fill="#ffffff" {...ST} />
        <circle cx="-7" cy="-7" r="2.5" fill="#1e2f47" />
        <circle cx="0" cy="0" r="2.5" fill="#ef4444" />
        <circle cx="7" cy="7" r="2.5" fill="#1e2f47" />
      </g>
      <g transform="translate(262, 106) rotate(-10)">
        <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#ffffff" {...ST} />
        <circle cx="-6" cy="-6" r="2.3" fill="#1e2f47" />
        <circle cx="6" cy="-6" r="2.3" fill="#1e2f47" />
        <circle cx="-6" cy="6" r="2.3" fill="#1e2f47" />
        <circle cx="6" cy="6" r="2.3" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'cards': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Face-down deck stack on left */}
      <g transform="translate(46, 74)">
        <rect x="4" y="4" width="52" height="76" rx="7" fill="#cbd5e1" {...ST} />
        <rect x="0" y="0" width="52" height="76" rx="7" fill="#2563eb" {...ST} />
        <rect x="6" y="6" width="40" height="64" rx="4" fill="none" stroke="#93c5fd" strokeWidth="1.8" />
        <polygon points="26,22 38,38 26,54 14,38" fill="#60a5fa" />
      </g>
      {/* Fanned 4 suit playing cards on right */}
      {/* Club card */}
      <g transform="translate(178, 128) rotate(-24)">
        <rect x="-28" y="-82" width="56" height="84" rx="7" fill="#ffffff" {...ST} />
        <circle cx="0" cy="-46" r="6.5" fill="#1e293b" />
        <circle cx="-6.5" cy="-37" r="6.5" fill="#1e293b" />
        <circle cx="6.5" cy="-37" r="6.5" fill="#1e293b" />
        <polygon points="0,-36 -5,-25 5,-25" fill="#1e293b" />
      </g>
      {/* Diamond card */}
      <g transform="translate(184, 128) rotate(-8)">
        <rect x="-28" y="-82" width="56" height="84" rx="7" fill="#ffffff" {...ST} />
        <polygon points="0,-56 13,-40 0,-24 -13,-40" fill="#ef4444" />
      </g>
      {/* Spade card */}
      <g transform="translate(190, 128) rotate(8)">
        <rect x="-28" y="-82" width="56" height="84" rx="7" fill="#ffffff" {...ST} />
        <path d="M 0 -56 C -16 -40 -14 -28 -5 -30 C -2 -30 0 -33 0 -33 C 0 -33 2 -30 5 -30 C 14 -28 16 -40 0 -56 Z" fill="#1e293b" />
        <polygon points="0,-34 -5,-23 5,-23" fill="#1e293b" />
      </g>
      {/* Front Heart card */}
      <g transform="translate(196, 130) rotate(24)">
        <rect x="-28" y="-82" width="56" height="84" rx="7" fill="#ffffff" {...ST} />
        <path
          d="M 0 -26 C -18 -40 -16 -54 -7 -54 C -3 -54 0 -49 0 -47 C 0 -49 3 -54 7 -54 C 16 -54 18 -40 0 -26 Z"
          fill="#ef4444"
        />
        <path
          d="M -18 -64 C -23 -68 -22 -73 -19 -73 C -18 -73 -18 -71 -18 -71 C -18 -71 -17 -73 -16 -73 C -13 -73 -13 -68 -18 -64 Z"
          fill="#ef4444"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'chess': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={166} rx={114} ry={9} />
      {/* Perspective checkered chessboard */}
      <polygon points="64,112 240,112 268,158 36,158" fill="#1e293b" {...ST} />
      {/* 4x3 perspective light squares */}
      <polygon points="70,114 110,114 102,128 58,128" fill="#fef3c7" />
      <polygon points="152,114 192,114 196,128 152,128" fill="#fef3c7" />
      <polygon points="98,128 152,128 152,142 90,142" fill="#fef3c7" />
      <polygon points="196,128 246,128 256,142 202,142" fill="#fef3c7" />
      <polygon points="46,142 90,142 82,156 38,156" fill="#fef3c7" />
      <polygon points="152,142 202,142 208,156 152,156" fill="#fef3c7" />
      {/* Sculpted White King */}
      <g transform="translate(106, 136)">
        <ellipse cx="0" cy="0" rx="16" ry="5" fill="#ffffff" {...ST} />
        <path d="M -13 0 L -8 -48 L 8 -48 L 13 0 Z" fill="#ffffff" {...ST} />
        <ellipse cx="0" cy="-48" rx="11" ry="4" fill="#f8fafc" {...ST} />
        <polygon points="-9,-48 -12,-62 12,-62 9,-48" fill="#ffffff" {...ST} />
        <line x1="0" y1="-74" x2="0" y2="-62" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <line x1="-5" y1="-69" x2="5" y2="-69" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Sculpted White Knight */}
      <g transform="translate(168, 126)">
        <ellipse cx="0" cy="0" rx="14" ry="4.5" fill="#ffffff" {...ST} />
        <path
          d="M -11 0 L -9 -18 C -12 -36 -4 -48 8 -50 L 12 -56 L 14 -46 L 20 -40 L 16 -32 L 6 -34 C 4 -24 10 -14 11 0 Z"
          fill="#ffffff"
          {...ST}
        />
        <circle cx="9" cy="-42" r="1.6" fill="#1e2f47" />
      </g>
      {/* Sculpted Dark Queen */}
      <g transform="translate(216, 138)">
        <ellipse cx="0" cy="0" rx="15" ry="5" fill="#334155" {...ST} />
        <path d="M -12 0 L -7 -42 L 7 -42 L 12 0 Z" fill="#334155" {...ST} />
        <polygon points="-8,-42 -13,-56 -5,-48 0,-58 5,-48 13,-56 8,-42" fill="#475569" {...ST} />
        <circle cx="0" cy="-60" r="2.8" fill="#fbbf24" />
      </g>
      {/* Dark Pawn */}
      <g transform="translate(74, 122)">
        <ellipse cx="0" cy="0" rx="11" ry="4" fill="#334155" {...ST} />
        <path d="M -8 0 L -4 -20 L 4 -20 L 8 0 Z" fill="#334155" {...ST} />
        <circle cx="0" cy="-25" r="6.5" fill="#475569" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'do karaoke': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Glowing karaoke lyric monitor on right */}
      <rect x="148" y="30" width="128" height="84" rx="10" fill="#0f172a" stroke="#818cf8" strokeWidth="2.6" />
      <rect x="156" y="38" width="112" height="68" rx="6" fill="#312e81" />
      {/* Highlighted lyric progress bars (zero text!) */}
      <rect x="168" y="56" width="54" height="7" rx="3.5" fill="#fbbf24" />
      <rect x="226" y="56" width="28" height="7" rx="3.5" fill="#6366f1" />
      <rect x="168" y="72" width="82" height="7" rx="3.5" fill="#6366f1" />
      {/* Bouncing golden karaoke ball */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="216" cy="48" r="5.5" fill="#fde047" stroke="#f59e0b" strokeWidth="1.8" />
      </g>
      {/* Enthusiastic singer holding wireless mic */}
      <g>
        <circle cx="88" cy="76" r="18" fill="#fbd3b4" {...ST} />
        <path d="M 70 74 A 18 18 0 0 1 106 74 Q 94 60 70 74 Z" fill="#7c2d12" {...ST_THIN} />
        {/* Happy closed singing eyes + open singing mouth */}
        <path d="M 80 73 Q 83 70 86 73 M 92 73 Q 95 70 98 73" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="91" cy="83" rx="4.5" ry="5.5" fill="#be123c" {...ST_THIN} />
        {/* Jacket torso */}
        <path d="M 56 172 L 66 102 Q 88 94 110 102 L 120 172 Z" fill="#ec4899" {...ST} />
        {/* Raised arm holding microphone */}
        <path d="M 102 114 L 124 94" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 102 114 L 124 94" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 100 116 L 112 105" stroke="#ec4899" strokeWidth="10" strokeLinecap="round" />
        <g transform="translate(122, 86) rotate(-32)">
          <rect x="-4" y="0" width="8" height="22" rx="3" fill="#475569" {...ST_THIN} />
          <circle cx="0" cy="-5" r="7.5" fill="#cbd5e1" {...ST} />
        </g>
      </g>
      {/* Floating neon musical notes */}
      <MusicNote x={130} y={56} color="#f472b6" beamed className="vv-anim-float" />
      <MusicNote x={164} y={138} color="#38bdf8" className="vv-anim-float-delay" />
      <StarFourPoint cx={48} cy={46} r={7} fill="#fde047" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'gaming': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Ambient RGB desk glow */}
      <ellipse cx="152" cy="116" rx="124" ry="52" fill="#4f46e5" opacity="0.22" />
      {/* Desk surface */}
      <rect x="20" y="146" width="264" height="18" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      {/* Widescreen curved gaming monitor */}
      <rect x="134" y="128" width="36" height="18" fill="#334155" stroke="#64748b" strokeWidth="2" />
      <rect x="112" y="142" width="80" height="5" rx="2.5" fill="#475569" />
      <rect x="64" y="34" width="176" height="96" rx="10" fill="#020617" stroke="#22d3ee" strokeWidth="2.6" />
      <rect x="72" y="42" width="160" height="80" rx="6" fill="#1e1b4b" />
      {/* Sci-fi space game scene inside screen */}
      <g className="vv-box vv-anim-float">
        <polygon points="152,66 138,94 152,88 166,94" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.6" />
        <polygon points="148,92 152,104 156,92" fill="#f97316" />
      </g>
      <circle cx="102" cy="60" r="6" fill="#f43f5e" />
      <circle cx="204" cy="68" r="7" fill="#a855f7" />
      {/* Health/XP HUD bar */}
      <rect x="80" y="48" width="44" height="5" rx="2.5" fill="#4ade80" />
      {/* Gaming headset with boom mic on left */}
      <g transform="translate(52, 128)">
        <path d="M -18 4 A 18 20 0 0 1 18 4" fill="none" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
        <rect x="-23" y="0" width="9" height="18" rx="4" fill="#334155" stroke="#ec4899" strokeWidth="1.8" />
        <rect x="14" y="0" width="9" height="18" rx="4" fill="#334155" stroke="#ec4899" strokeWidth="1.8" />
        <path d="M -18 14 Q -8 24 2 22" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* RGB keyboard & mouse on desk */}
      <polygon points="100,150 186,150 192,160 94,160" fill="#334155" stroke="#a855f7" strokeWidth="1.8" />
      <ellipse cx="222" cy="155" rx="10" ry="6" fill="#334155" stroke="#22d3ee" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'karaoke': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Karaoke machine / monitor display in back */}
      <rect x="114" y="32" width="152" height="102" rx="12" fill="#1e1b4b" {...ST} />
      <rect x="124" y="42" width="132" height="72" rx="6" fill="#312e81" />
      {/* Melody pitch bars & bouncing indicator */}
      <rect x="138" y="64" width="32" height="6" rx="3" fill="#38bdf8" />
      <rect x="176" y="56" width="36" height="6" rx="3" fill="#f472b6" />
      <rect x="218" y="68" width="24" height="6" rx="3" fill="#38bdf8" />
      <rect x="144" y="92" width="92" height="8" rx="4" fill="#fbbf24" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="192" cy="46" r="5" fill="#fde047" />
      </g>
      {/* Speaker grilles below screen */}
      <circle cx="144" cy="124" r="4" fill="#6366f1" />
      <circle cx="236" cy="124" r="4" fill="#6366f1" />
      {/* Iconic foreground silver mesh karaoke microphone + coiled cord */}
      <path d="M 56 154 C 76 172 108 164 128 148" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(76, 102) rotate(-26)">
        <polygon points="-9,-8 9,-8 6,48 -6,48" fill="#334155" {...ST} />
        <rect x="-3" y="10" width="6" height="12" rx="2" fill="#ec4899" />
        <circle cx="0" cy="-22" r="19" fill="#e2e8f0" {...ST} />
        <path d="M -14 -28 L 14 -28 M -18 -20 L 18 -20 M -14 -12 L 14 -12" stroke="#94a3b8" strokeWidth="1.6" />
        <line x1="-19" y1="-22" x2="19" y2="-22" stroke="#ec4899" strokeWidth="2.8" />
      </g>
      <MusicNote x={98} y={48} color="#db2777" beamed className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'play board games': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Tabletop board */}
      <polygon points="56,88 248,88 272,158 32,158" fill="#ffffff" {...ST} />
      <polygon points="66,94 238,94 256,150 48,150" fill="#fef3c7" {...ST_THIN} />
      {/* Path spaces on board */}
      {[72, 104, 136, 168, 200].map((sx, idx) => (
        <ellipse
          key={sx}
          cx={sx}
          cy={124 + (idx % 2) * 8}
          rx="12"
          ry="7"
          fill={['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7'][idx]}
          {...ST_THIN}
        />
      ))}
      {/* Hop trajectory arrow */}
      <path d="M 104 114 Q 120 88 136 116" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="4 3" />
      <path d="M 136 116 Q 152 86 168 112" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="4 3" />
      {/* Right sleeved hand actively hopping blue pawn forward */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 160 112 L 176 112 L 172 94 L 164 94 Z" fill="#2563eb" {...ST} />
        <circle cx="168" cy="89" r="5.5" fill="#2563eb" {...ST} />
        <polygon points="304,40 238,62 244,82 304,66" fill="#2563eb" />
        <path d="M 303 40 L 238 62 L 244 82 L 303 66" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 174 86 L 240 62 L 246 80 L 180 98 Q 170 94 174 86 Z" fill="#fbd3b4" {...ST} />
      </g>
      {/* Left sleeved hand tossing tumbling dice */}
      <polygon points="0,45 34,55 28,76 0,70" fill="#ef4444" />
      <path d="M 1 45 L 34 55 L 28 76 L 1 70" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path d="M 30 55 L 78 68 Q 84 74 74 84 L 26 73 Z" fill="#dfa378" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '108px 54px' }}>
        <rect x="96" y="42" width="24" height="24" rx="5" fill="#ffffff" {...ST} />
        <circle cx="102" cy="48" r="2.2" fill="#1e2f47" />
        <circle cx="108" cy="54" r="2.2" fill="#ef4444" />
        <circle cx="114" cy="60" r="2.2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'play cards': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Green baize card table oval */}
      <ellipse cx="152" cy="98" rx="124" ry="74" fill="#15803d" {...ST} />
      <ellipse cx="152" cy="98" rx="112" ry="63" fill="none" stroke="#4ade80" strokeWidth="1.6" opacity="0.6" />
      {/* Opponent's hand at top holding 3 face-down cards */}
      <g transform="translate(152, 26)">
        <rect x="-26" y="0" width="22" height="32" rx="3" transform="rotate(-12)" fill="#2563eb" {...ST_THIN} />
        <rect x="-11" y="0" width="22" height="32" rx="3" fill="#2563eb" {...ST_THIN} />
        <rect x="4" y="0" width="22" height="32" rx="3" transform="rotate(12)" fill="#2563eb" {...ST_THIN} />
      </g>
      {/* Center trick pile */}
      <rect x="128" y="78" width="30" height="42" rx="4" transform="rotate(-14 143 99)" fill="#ffffff" {...ST_THIN} />
      <polygon points="143,92 149,99 143,106 137,99" fill="#1e293b" />
      {/* Player's hand sliding a Red Heart card into the center */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="144" y="92" width="34" height="48" rx="5" transform="rotate(8 161 116)" fill="#ffffff" {...ST} />
        <path
          d="M 161 124 C 151 116 152 108 157 108 C 159 108 161 111 161 112 C 161 111 163 108 165 108 C 170 108 171 116 161 124 Z"
          fill="#ef4444"
        />
        <path d="M 168 134 L 190 166 L 172 175 L 154 140 Z" fill="#fbd3b4" {...ST} />
        <polygon points="208,192 188,164 170,172 180,192" fill="#2563eb" />
        <path d="M 208 191 L 188 164 L 170 172 L 180 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      </g>
      <DirectionArrow x1={120} y1={146} x2={132} y2={122} color="#fde047" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'play chess': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Chess table + dual chess clock on side */}
      <rect x="64" y="138" width="176" height="14" rx="4" fill="#78350f" {...ST} />
      {/* Board cross-section squares */}
      {[72, 94, 116, 138, 160, 182, 204].map((bx, i) => (
        <rect key={bx} x={bx} y="130" width="22" height="8" fill={i % 2 === 0 ? '#fef3c7' : '#334155'} {...ST_THIN} />
      ))}
      {/* Standing chess pieces */}
      <path d="M 98 130 L 102 106 L 108 106 L 112 130 Z" fill="#ffffff" {...ST_THIN} />
      <circle cx="105" cy="102" r="4.5" fill="#ffffff" {...ST_THIN} />
      <path d="M 186 130 L 190 98 L 198 98 L 202 130 Z" fill="#334155" {...ST_THIN} />
      <circle cx="194" cy="93" r="5" fill="#334155" {...ST_THIN} />
      {/* Left and right players facing across the board */}
      <PersonHead cx={50} cy={78} r={14} hair="#1e2f47" />
      <path d="M 28 152 L 34 98 Q 50 92 66 98 L 72 152 Z" fill="#3b82f6" {...ST} />
      <PersonHead cx={254} cy={78} r={14} skin="#dfa378" hair="#78350f" />
      <path d="M 232 152 L 238 98 Q 254 92 270 98 L 276 152 Z" fill="#0d9488" {...ST} />
      {/* Left player's hand moving White Knight along an arc */}
      <path d="M 126 116 Q 148 76 170 116" fill="none" stroke="#2563eb" strokeWidth="2.4" strokeDasharray="4 3" />
      <g className="vv-box vv-anim-bounce">
        <path d="M 60 106 L 136 92" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 60 106 L 136 92" stroke="#fbd3b4" strokeWidth="8.2" strokeLinecap="round" />
        <path d="M 58 106 L 80 102" stroke="#3b82f6" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="138" cy="92" r="5.2" fill="#fbd3b4" {...ST_THIN} />
        <path
          d="M 138 112 L 140 96 C 138 86 144 80 152 80 L 156 86 L 148 92 L 152 112 Z"
          fill="#ffffff"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'play video games': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Background TV screen showing active platformer character jumping */}
      <rect x="68" y="20" width="168" height="84" rx="8" fill="#1e293b" {...ST} />
      <rect x="76" y="28" width="152" height="68" rx="4" fill="#bae6fd" />
      <rect x="76" y="80" width="152" height="16" fill="#22c55e" />
      <rect x="144" y="64" width="28" height="8" rx="2" fill="#d97706" {...ST_THIN} />
      <circle cx="192" cy="54" r="5" fill="#fbbf24" {...ST_THIN} />
      <g className="vv-box vv-anim-bounce">
        <rect x="112" y="54" width="14" height="18" rx="4" fill="#ef4444" {...ST_THIN} />
      </g>
      {/* Foreground two sleeved hands gripping wireless gamepad from bottom edge */}
      <path d="M 72 164 L 88 128 L 116 136 L 108 172 Z" fill="#fbd3b4" {...ST} />
      <polygon points="60,192 72,162 109,170 102,192" fill="#4f46e5" />
      <path d="M 60 191 L 72 162 L 109 170 L 102 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path d="M 232 164 L 216 128 L 188 136 L 196 172 Z" fill="#fbd3b4" {...ST} />
      <polygon points="244,192 232,162 195,170 202,192" fill="#4f46e5" />
      <path d="M 244 191 L 232 162 L 195 170 L 202 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path
        d="M 104 114 L 200 114 Q 218 114 222 138 Q 224 162 204 162 Q 192 162 184 144 L 120 144 Q 112 162 100 162 Q 80 162 82 138 Q 86 114 104 114 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* D-pad & analog sticks & glowing action buttons */}
      <path d="M 108 128 L 122 128 M 115 121 L 115 135" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="134" cy="136" r="6.5" fill="#334155" />
      <circle cx="170" cy="136" r="6.5" fill="#334155" />
      <circle cx="188" cy="122" r="3.5" fill="#eab308" />
      <circle cx="195" cy="128" r="3.5" fill="#ef4444" />
      <circle cx="181" cy="128" r="3.5" fill="#3b82f6" />
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="188" cy="134" r="4.5" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
      {/* Thumbs pressing controls */}
      <ellipse cx="122" cy="136" rx="11" ry="6" transform="rotate(-24 122 136)" fill="#fbd3b4" {...ST_THIN} />
      <ellipse cx="184" cy="136" rx="11" ry="6" transform="rotate(24 184 136)" fill="#fbd3b4" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'video games': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Optical game disc + blue game case on left */}
      <rect x="44" y="38" width="66" height="90" rx="6" fill="#2563eb" {...ST} />
      <rect x="50" y="46" width="54" height="74" rx="3" fill="#60a5fa" />
      <StarFourPoint cx={77} cy={82} r={14} fill="#fde047" />
      <circle cx="116" cy="96" r="30" fill="#e2e8f0" {...ST} />
      <path d="M 116 96 L 96 74 A 30 30 0 0 1 136 74 Z" fill="#bae6fd" />
      <circle cx="116" cy="96" r="8" fill="#f4f8fd" {...ST_THIN} />
      {/* Handheld portable console on right */}
      <rect x="142" y="54" width="122" height="58" rx="14" fill="#1e293b" {...ST} />
      <rect x="142" y="54" width="24" height="58" rx="12" fill="#38bdf8" {...ST} />
      <rect x="240" y="54" width="24" height="58" rx="12" fill="#fb7185" {...ST} />
      <rect x="170" y="60" width="66" height="46" rx="3" fill="#0f172a" />
      <circle cx="154" cy="74" r="4.5" fill="#1e293b" />
      <circle cx="252" cy="88" r="4.5" fill="#1e293b" />
      {/* Classic game cartridge + controller in front */}
      <rect x="74" y="128" width="44" height="36" rx="4" fill="#64748b" {...ST} />
      <rect x="82" y="134" width="28" height="18" rx="2" fill="#fbbf24" />
      <path
        d="M 164 128 L 228 128 Q 240 128 242 146 Q 242 162 228 162 Q 218 162 214 148 L 178 148 Q 174 162 164 162 Q 150 162 150 146 Q 152 128 164 128 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 164 139 L 174 139 M 169 134 L 169 144" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="222" cy="136" r="3" fill="#ef4444" />
      <circle cx="228" cy="141" r="3" fill="#22c55e" />
    </VocabSvgCanvas>
  ),

  'browse the internet': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Desktop web browser window */}
      <rect x="38" y="24" width="228" height="140" rx="12" fill="#ffffff" {...ST} />
      {/* Top browser chrome & tabs */}
      <path d="M 38 36 A 12 12 0 0 1 50 24 L 254 24 A 12 12 0 0 1 266 36 L 266 56 L 38 56 Z" fill="#e2e8f0" {...ST} />
      <circle cx="54" cy="36" r="3.5" fill="#ef4444" />
      <circle cx="66" cy="36" r="3.5" fill="#fbbf24" />
      <circle cx="78" cy="36" r="3.5" fill="#22c55e" />
      {/* Active tab + URL search bar */}
      <rect x="94" y="29" width="54" height="12" rx="4" fill="#ffffff" />
      <rect x="154" y="29" width="46" height="12" rx="4" fill="#cbd5e1" />
      <rect x="50" y="43" width="204" height="10" rx="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="60" cy="48" r="2.8" fill="none" stroke="#2563eb" strokeWidth="1.5" />
      {/* Webpage grid content cards */}
      <rect x="52" y="68" width="84" height="50" rx="6" fill="#dbeafe" {...ST_THIN} />
      <polygon points="60,112 82,84 104,112" fill="#3b82f6" />
      <circle cx="116" cy="82" r="6" fill="#fbbf24" />
      {/* Article lines */}
      <rect x="148" y="70" width="96" height="8" rx="4" fill="#2563eb" />
      <rect x="148" y="86" width="84" height="6" rx="3" fill="#cbd5e1" />
      <rect x="148" y="98" width="90" height="6" rx="3" fill="#cbd5e1" />
      <rect x="148" y="110" width="62" height="6" rx="3" fill="#cbd5e1" />
      {/* Bottom thumbnail cards */}
      <rect x="52" y="128" width="60" height="24" rx="5" fill="#dcfce7" {...ST_THIN} />
      <rect x="122" y="128" width="60" height="24" rx="5" fill="#fef3c7" {...ST_THIN} />
      <rect x="192" y="128" width="52" height="24" rx="5" fill="#fce7f3" {...ST_THIN} />
      {/* Scrollbar + animated pointer cursor */}
      <rect x="254" y="62" width="5" height="94" rx="2.5" fill="#e2e8f0" />
      <rect x="254" y="76" width="5" height="32" rx="2.5" fill="#94a3b8" className="vv-anim-slide-down" />
      <g className="vv-box vv-anim-float">
        <polygon points="168,104 168,128 175,122 181,132 186,129 180,119 188,118" fill="#ffffff" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'surf the internet': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Digital globe wireframe in sky */}
      <circle cx="232" cy="54" r="28" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <ellipse cx="232" cy="54" rx="13" ry="28" fill="none" stroke="#0284c7" strokeWidth="1.6" />
      <line x1="204" y1="54" x2="260" y2="54" stroke="#0284c7" strokeWidth="1.6" />
      <path d="M 208 40 Q 232 46 256 40 M 208 68 Q 232 62 256 68" fill="none" stroke="#0284c7" strokeWidth="1.4" />
      {/* Browser frame morphing into a curling turquoise digital wave */}
      <rect x="28" y="34" width="144" height="22" rx="6" fill="#ffffff" {...ST} />
      <circle cx="40" cy="45" r="3" fill="#ef4444" />
      <circle cx="50" cy="45" r="3" fill="#fbbf24" />
      <circle cx="60" cy="45" r="3" fill="#22c55e" />
      <rect x="72" y="40" width="88" height="10" rx="5" fill="#e2e8f0" />
      {/* Curling cyber ocean wave */}
      <path
        d="M 0 150 Q 56 122 92 86 C 118 60 156 64 152 90 C 148 108 124 104 128 90 C 112 104 122 136 178 138 Q 242 140 304 122 L 304 192 L 0 192 Z"
        fill="#0ea5e9"
        {...ST}
      />
      <path
        d="M 38 158 Q 92 142 146 158 T 264 156"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      {/* Surfer riding sleek cursor-shaped surfboard on the digital wave */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="176" cy="126" rx="34" ry="8" transform="rotate(-14 176 126)" fill="#fbbf24" {...ST} />
        <PersonHead cx={174} cy={76} r={10} hair="#1e2f47" happy />
        <path d="M 168 86 L 178 108 L 166 124 M 178 108 L 190 120" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 152 94 L 172 92 L 194 84" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Reading, music, and entertainment (15 terms)
     ======================================================================== */

  'book club': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Round cafe discussion table */}
      <ellipse cx="152" cy="134" rx="94" ry="26" fill="#d97706" {...ST} />
      <ellipse cx="152" cy="130" rx="86" ry="22" fill="#fde68a" {...ST_THIN} />
      {/* Three matching copies of the club's chosen novel around the table */}
      {[
        [102, 126, -16],
        [152, 134, 4],
        [200, 124, 18],
      ].map(([bx, by, rot], idx) => (
        <g key={idx} transform={`translate(${bx}, ${by}) rotate(${rot})`}>
          <rect x="-18" y="-12" width="36" height="24" rx="3" fill="#2563eb" {...ST} />
          <rect x="-14" y="-8" width="28" height="16" rx="1.5" fill="#93c5fd" />
          <line x1="-18" y1="9" x2="18" y2="9" stroke="#ffffff" strokeWidth="3" />
        </g>
      ))}
      {/* Teacups beside books */}
      <circle cx="124" cy="116" r="6.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="124" cy="116" r="3.5" fill="#92400e" />
      <circle cx="180" cy="116" r="6.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="180" cy="116" r="3.5" fill="#92400e" />
      {/* Floating discussion bubbles with star & heart book reviews */}
      <g className="vv-box vv-anim-float">
        <rect x="64" y="40" width="74" height="42" rx="12" fill="#ffffff" {...ST} />
        <polygon points="94,82 106,82 102,94" fill="#ffffff" {...ST} />
        <StarFourPoint cx={82} cy={61} r={6.5} fill="#fbbf24" />
        <StarFourPoint cx={101} cy={61} r={6.5} fill="#fbbf24" />
        <StarFourPoint cx={120} cy={61} r={6.5} fill="#fbbf24" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="166" y="36" width="70" height="42" rx="12" fill="#ffffff" {...ST} />
        <polygon points="192,78 204,78 196,90" fill="#ffffff" {...ST} />
        <path
          d="M 201 66 C 191 58 192 49 197 49 C 199 49 201 52 201 53 C 201 52 203 49 205 49 C 210 49 211 58 201 66 Z"
          fill="#f43f5e"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'concert': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Angled stage spotlight cones */}
      <polygon points="62,0 18,144 128,144" fill="#38bdf8" opacity="0.22" className="vv-anim-rays" />
      <polygon points="242,0 176,144 286,144" fill="#f472b6" opacity="0.22" className="vv-anim-rays" />
      <polygon points="152,0 104,144 200,144" fill="#fde047" opacity="0.18" />
      {/* Concert stage deck */}
      <rect x="16" y="132" width="272" height="22" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2.2" />
      {/* Drum kit in center stage */}
      <circle cx="152" cy="116" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="2.2" />
      <circle cx="152" cy="116" r="10" fill="#fef2f2" />
      <rect x="126" y="104" width="16" height="12" rx="2" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
      <line x1="120" y1="92" x2="120" y2="132" stroke="#cbd5e1" strokeWidth="2" />
      <ellipse cx="120" cy="92" rx="12" ry="3" fill="#fbbf24" />
      <line x1="184" y1="92" x2="184" y2="132" stroke="#cbd5e1" strokeWidth="2" />
      <ellipse cx="184" cy="92" rx="12" ry="3" fill="#fbbf24" />
      {/* Stage speaker stacks left & right */}
      <rect x="30" y="76" width="34" height="56" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <circle cx="47" cy="92" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
      <circle cx="47" cy="114" r="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
      <rect x="240" y="76" width="34" height="56" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <circle cx="257" cy="92" r="8" fill="#0f172a" stroke="#f472b6" strokeWidth="1.6" />
      <circle cx="257" cy="114" r="10" fill="#0f172a" stroke="#f472b6" strokeWidth="1.6" />
      {/* Cheering crowd silhouettes along foreground */}
      {[42, 78, 114, 152, 190, 226, 262].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy={172 - (i % 2) * 4} r="12" fill="#020617" />
          {i % 2 === 1 && (
            <path d={`M ${cx - 10} 170 L ${cx - 14} 152 M ${cx + 10} 170 L ${cx + 14} 152`} stroke="#020617" strokeWidth="4.5" strokeLinecap="round" />
          )}
        </g>
      ))}
      <MusicNote x={96} y={54} color="#38bdf8" beamed className="vv-anim-float" />
      <MusicNote x={202} y={48} color="#f472b6" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'go to a book club': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Cozy community room / cafe window on right with seated circle holding books */}
      <rect x="158" y="28" width="124" height="134" rx="10" fill="#fef3c7" {...ST} />
      <rect x="172" y="44" width="96" height="68" rx="8" fill="#fffbeb" {...ST_THIN} />
      {/* Mini readers visible inside window */}
      <circle cx="196" cy="76" r="8" fill="#dfa378" {...ST_THIN} />
      <rect x="190" y="84" width="14" height="12" rx="2" fill="#2563eb" {...ST_THIN} />
      <circle cx="244" cy="76" r="8" fill="#fbd3b4" {...ST_THIN} />
      <rect x="236" y="84" width="14" height="12" rx="2" fill="#2563eb" {...ST_THIN} />
      <ellipse cx="220" cy="102" rx="24" ry="7" fill="#d97706" {...ST_THIN} />
      {/* Sign emblem above window: open book icon */}
      <path d="M 206 38 Q 213 33 220 38 Q 227 33 234 38 L 234 48 Q 227 43 220 48 Q 213 43 206 48 Z" fill="#2563eb" {...ST_THIN} />
      {/* Person walking toward venue carrying matching blue book under arm */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={74} cy={66} r={12} hair="#78350f" happy />
        <path d="M 60 124 L 64 82 Q 74 78 84 82 L 88 124 Z" fill="#0d9488" {...ST} />
        {/* Legs striding */}
        <path d="M 68 124 L 58 160 M 80 124 L 92 160" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
        {/* Matching blue novel tucked under arm */}
        <rect x="74" y="92" width="22" height="28" rx="3" transform="rotate(10 85 106)" fill="#2563eb" {...ST} />
        <line x1="78" y1="98" x2="90" y2="100" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={108} y1={132} x2={146} y2={132} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go to a concert': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Venue spotlight beams rising into night sky */}
      <polygon points="204,40 168,0 188,0" fill="#fde047" opacity="0.3" className="vv-anim-rays" />
      <polygon points="244,40 260,0 280,0" fill="#f472b6" opacity="0.3" className="vv-anim-rays" />
      {/* Concert Hall facade on right */}
      <rect x="164" y="42" width="118" height="122" rx="8" fill="#312e81" stroke="#818cf8" strokeWidth="2.4" />
      {/* Glowing marquee arch with musical note emblem */}
      <rect x="176" y="54" width="94" height="30" rx="8" fill="#fbbf24" {...ST} />
      <MusicNote x={216} y={75} color="#1e1b4b" beamed />
      {/* Double entrance doors glowing warm */}
      <rect x="196" y="102" width="54" height="62" rx="4" fill="#fde68a" {...ST} />
      <line x1="223" y1="102" x2="223" y2="164" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Excited concertgoer walking right holding golden admission ticket */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={68} cy={70} r={12} hair="#1e2f47" happy />
        <path d="M 54 126 L 58 86 Q 68 82 78 86 L 82 126 Z" fill="#ec4899" {...ST} />
        <path d="M 62 126 L 52 162 M 74 126 L 86 162" stroke="#93c5fd" strokeWidth="6" strokeLinecap="round" />
        {/* Arm holding perforated concert ticket */}
        <path d="M 76 94 L 102 84" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <g transform="translate(100, 72) rotate(-14)">
          <rect x="0" y="0" width="32" height="18" rx="3" fill="#fde047" {...ST_THIN} />
          <line x1="23" y1="2" x2="23" y2="16" stroke="#b45309" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="11" cy="9" r="3.5" fill="#ef4444" />
        </g>
      </g>
      <DirectionArrow x1={114} y1={134} x2={152} y2={134} color="#fde047" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'listen to music': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />
      {/* Expanding harmonic sound aura */}
      <circle cx="152" cy="94" r="62" fill="none" stroke="#c4b5fd" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      {/* Happy relaxed listener wearing cushioned over-ear headphones */}
      <path d="M 110 166 L 120 124 Q 152 114 184 124 L 194 166 Z" fill="#6366f1" {...ST} />
      <circle cx="152" cy="92" r="28" fill="#fbd3b4" {...ST} />
      <path d="M 124 88 A 28 28 0 0 1 180 88 Q 162 68 124 88 Z" fill="#1e293b" {...ST_THIN} />
      {/* Serene closed happy eyes + smile */}
      <path d="M 138 92 Q 143 87 148 92 M 156 92 Q 161 87 166 92" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 145 103 Q 152 109 159 103" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      {/* Headphone headband & earcups */}
      <path d="M 118 90 A 34 36 0 0 1 186 90" fill="none" stroke="#ec4899" strokeWidth="7" strokeLinecap="round" />
      <path d="M 118 90 A 34 36 0 0 1 186 90" fill="none" {...ST} />
      <rect x="110" y="78" width="14" height="28" rx="7" fill="#f43f5e" {...ST} />
      <rect x="180" y="78" width="14" height="28" rx="7" fill="#f43f5e" {...ST} />
      {/* Equalizer sound bars & floating notes left and right */}
      {[56, 68, 80].map((bx, idx) => (
        <rect
          key={bx}
          x={bx}
          y={84 - (idx === 1 ? 10 : 0)}
          width="6"
          height={idx === 1 ? 36 : 20}
          rx="3"
          fill="#8b5cf6"
          className="vv-box vv-anim-grow"
        />
      ))}
      {[220, 232, 244].map((bx, idx) => (
        <rect
          key={bx}
          x={bx}
          y={84 - (idx === 1 ? 10 : 0)}
          width="6"
          height={idx === 1 ? 36 : 20}
          rx="3"
          fill="#8b5cf6"
          className="vv-box vv-anim-grow"
        />
      ))}
      <MusicNote x={74} y={50} color="#ec4899" beamed className="vv-anim-float" />
      <MusicNote x={222} y={48} color="#2563eb" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'movie': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Big silver cinema screen */}
      <rect x="34" y="22" width="184" height="102" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
      <rect x="42" y="30" width="168" height="86" rx="4" fill="#bae6fd" />
      <circle cx="172" cy="54" r="14" fill="#fbbf24" />
      <polygon points="48,116 98,64 146,116" fill="#2563eb" />
      <polygon points="112,116 156,74 198,116" fill="#1d4ed8" />
      {/* Spinning 35mm film reel on right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '248px 66px' }}>
        <circle cx="248" cy="66" r="28" fill="#cbd5e1" {...ST} />
        <circle cx="248" cy="66" r="6" fill="#1e293b" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle
            key={a}
            cx={248 + 15 * Math.cos((a * Math.PI) / 180)}
            cy={66 + 15 * Math.sin((a * Math.PI) / 180)}
            r="5.5"
            fill="#1e293b"
          />
        ))}
      </g>
      {/* Classic striped popcorn bucket & clapperboard in foreground */}
      <g transform="translate(220, 118)">
        <circle cx="12" cy="2" r="8" fill="#fef08a" {...ST_THIN} />
        <circle cx="24" cy="-2" r="9" fill="#fde047" {...ST_THIN} />
        <circle cx="36" cy="2" r="8" fill="#fef08a" {...ST_THIN} />
        <polygon points="4,6 44,6 38,52 10,52" fill="#ffffff" {...ST} />
        <polygon points="12,6 20,6 18,52 13,52" fill="#ef4444" />
        <polygon points="28,6 36,6 35,52 30,52" fill="#ef4444" />
      </g>
      {/* Clapperboard on left foreground */}
      <g transform="translate(52, 122)">
        <rect x="0" y="14" width="58" height="38" rx="4" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
        <g transform="rotate(-12 0 14)">
          <rect x="0" y="4" width="58" height="10" rx="2" fill="#ffffff" {...ST_THIN} />
          <polygon points="8,4 18,4 12,14 2,14" fill="#0f172a" />
          <polygon points="26,4 36,4 30,14 20,14" fill="#0f172a" />
          <polygon points="44,4 54,4 48,14 38,14" fill="#0f172a" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'music': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Flowing 5-line musical staff ribbon across canvas */}
      {[0, 8, 16, 24, 32].map((dy) => (
        <path
          key={dy}
          d={`M 22 ${86 + dy} C 96 ${56 + dy} 208 ${116 + dy} 282 ${80 + dy}`}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}
      {/* Stylized Treble Clef emblem on left */}
      <path
        d="M 68 132 C 56 132 54 118 64 114 C 76 110 80 124 68 126 C 52 128 48 104 68 90 C 82 80 78 54 68 54 C 62 54 64 142 68 146 C 70 152 60 154 58 148"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Vibrant floating musical notes along the staff */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="122" cy="96" rx="8" ry="6" transform="rotate(-20 122 96)" fill="#ef4444" {...ST_THIN} />
        <line x1="129" y1="94" x2="129" y2="60" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 129 60 Q 142 66 140 76" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <ellipse cx="178" cy="112" rx="8" ry="6" transform="rotate(-20 178 112)" fill="#7c3aed" {...ST_THIN} />
        <ellipse cx="206" cy="104" rx="8" ry="6" transform="rotate(-20 206 104)" fill="#7c3aed" {...ST_THIN} />
        <path d="M 185 110 L 185 74 L 213 66 L 213 102" fill="none" stroke="#7c3aed" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-float">
        <ellipse cx="250" cy="98" rx="8" ry="6" transform="rotate(-20 250 98)" fill="#0d9488" {...ST_THIN} />
        <line x1="257" y1="96" x2="257" y2="62" stroke="#0d9488" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={154} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'musical instrument': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Classic wooden acoustic guitar angled gracefully */}
      <g transform="translate(132, 102) rotate(-32)">
        {/* Guitar neck & headstock */}
        <rect x="-7" y="-88" width="14" height="58" fill="#78350f" {...ST} />
        <rect x="-9" y="-106" width="18" height="20" rx="3" fill="#92400e" {...ST} />
        <circle cx="-12" cy="-100" r="2.5" fill="#fbbf24" />
        <circle cx="-12" cy="-92" r="2.5" fill="#fbbf24" />
        <circle cx="12" cy="-100" r="2.5" fill="#fbbf24" />
        <circle cx="12" cy="-92" r="2.5" fill="#fbbf24" />
        {/* Figure-8 spruce guitar body */}
        <path
          d="M -18 -32 C -32 -32 -34 -8 -20 0 C -38 10 -40 46 -18 52 C -6 55 6 55 18 52 C 40 46 38 10 20 0 C 34 -8 32 -32 18 -32 Z"
          fill="#f59e0b"
          {...ST}
        />
        <circle cx="0" cy="4" r="11" fill="#451a03" stroke="#fef3c7" strokeWidth="2.4" />
        <rect x="-12" y="28" width="24" height="6" rx="2" fill="#451a03" />
        {/* Strings */}
        <line x1="-3" y1="-88" x2="-3" y2="28" stroke="#fef3c7" strokeWidth="1" />
        <line x1="0" y1="-88" x2="0" y2="28" stroke="#fef3c7" strokeWidth="1" />
        <line x1="3" y1="-88" x2="3" y2="28" stroke="#fef3c7" strokeWidth="1" />
      </g>
      {/* Gleaming brass trumpet beside guitar */}
      <g transform="translate(216, 128) rotate(-12)">
        <rect x="-42" y="-4" width="62" height="7" rx="3" fill="#fbbf24" {...ST} />
        <path d="M 18 -4 L 42 -16 L 42 15 L 18 3 Z" fill="#f59e0b" {...ST} />
        <rect x="-18" y="-12" width="4" height="8" fill="#fde047" {...ST_THIN} />
        <rect x="-10" y="-12" width="4" height="8" fill="#fde047" {...ST_THIN} />
        <rect x="-2" y="-12" width="4" height="8" fill="#fde047" {...ST_THIN} />
        <rect x="-50" y="-3" width="8" height="5" rx="2" fill="#e2e8f0" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'play a musical instrument': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Musician strumming an acoustic guitar with radiating sound notes */}
      <PersonHead cx={142} cy={52} r={14} hair="#1e2f47" happy />
      <path d="M 114 162 L 122 72 Q 142 66 162 72 L 170 162 Z" fill="#2563eb" {...ST} />
      {/* Acoustic guitar held horizontally across torso */}
      <g transform="translate(148, 114) rotate(-14)">
        <rect x="26" y="-6" width="64" height="12" fill="#78350f" {...ST} />
        <rect x="86" y="-8" width="16" height="16" rx="3" fill="#92400e" {...ST} />
        <path
          d="M 28 -18 C 28 -30 4 -28 -2 -16 C -14 -32 -48 -32 -52 -12 C -55 0 -55 12 -52 20 C -48 38 -14 38 -2 22 C 4 34 28 32 28 18 Z"
          fill="#f59e0b"
          {...ST}
        />
        <circle cx="-8" cy="3" r="10" fill="#451a03" stroke="#fef3c7" strokeWidth="2" />
        <rect x="-32" y="-9" width="6" height="24" rx="2" fill="#451a03" />
      </g>
      {/* Connected fretting arm & hand reaching guitar neck */}
      <path d="M 162 86 Q 180 112 204 100" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
      <path d="M 162 86 Q 180 112 204 100" fill="none" stroke="#fbd3b4" strokeWidth="8.8" strokeLinecap="round" />
      <circle cx="204" cy="100" r="6.8" fill="#fbd3b4" {...ST} />
      {/* Animated strumming arm & hand sweeping strings */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '118px 90px' }}>
        <path d="M 118 88 L 136 116" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 118 88 L 136 116" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
        <polygon points="136,116 144,120 138,126" fill="#ef4444" {...ST_THIN} />
      </g>
      {/* Radiating musical notes & sound arcs */}
      <MusicNote x={76} y={76} color="#ef4444" beamed className="vv-anim-float" />
      <MusicNote x={218} y={58} color="#7c3aed" className="vv-anim-float-delay" />
      <path d="M 94 114 A 24 24 0 0 1 94 142" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
    </VocabSvgCanvas>
  ),

  'podcast': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Podcast player app card on right */}
      <rect x="138" y="38" width="132" height="114" rx="14" fill="#ffffff" {...ST} />
      <rect x="152" y="52" width="104" height="48" rx="8" fill="#ede9fe" />
      {/* Animated audio waveform bars inside player */}
      {[164, 174, 184, 194, 204, 214, 224, 234, 244].map((wx, i) => {
        const h = [16, 28, 12, 34, 22, 30, 14, 26, 18][i]
        return (
          <rect
            key={wx}
            x={wx}
            y={76 - h / 2}
            width="5"
            height={h}
            rx="2.5"
            fill="#7c3aed"
            className={i % 2 === 0 ? 'vv-box vv-anim-grow' : undefined}
          />
        )
      })}
      {/* Play circle button + progress scrubber */}
      <circle cx="170" cy="126" r="13" fill="#7c3aed" {...ST_THIN} />
      <polygon points="167,120 177,126 167,132" fill="#ffffff" />
      <line x1="192" y1="126" x2="252" y2="126" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <line x1="192" y1="126" x2="224" y2="126" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
      <circle cx="224" cy="126" r="4.5" fill="#7c3aed" />
      {/* Studio condenser broadcast microphone on boom stand on left */}
      <g>
        <circle cx="78" cy="78" r="32" fill="none" stroke="#a78bfa" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
        <rect x="64" y="48" width="28" height="52" rx="14" fill="#334155" {...ST} />
        <line x1="66" y1="72" x2="90" y2="72" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 56 78 A 22 22 0 0 0 100 78" fill="none" {...ST} />
        <line x1="78" y1="100" x2="78" y2="156" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <rect x="54" y="154" width="48" height="8" rx="4" fill="#475569" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'read': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={102} ry={8} />
      {/* Reader's head, shoulders & sleeves peeking behind open book */}
      <path d="M 102 104 C 106 72 126 64 152 64 C 178 64 198 72 202 104 Z" fill="#0d9488" {...ST} />
      <path d="M 106 86 Q 62 92 54 114 M 198 86 Q 242 92 250 114" fill="none" stroke="#1e2f47" strokeWidth="15" strokeLinecap="round" />
      <path d="M 106 86 Q 62 92 54 114 M 198 86 Q 242 92 250 114" fill="none" stroke="#0d9488" strokeWidth="10.5" strokeLinecap="round" />
      <PersonHead cx={152} cy={46} r={16} hair="#78350f" />
      {/* Scanning gaze dotted indicator */}
      <g className="vv-box vv-anim-wave">
        <line x1="146" y1="58" x2="126" y2="86" stroke="#3b82f6" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1="158" y1="58" x2="178" y2="86" stroke="#3b82f6" strokeWidth="1.8" strokeDasharray="3 3" />
      </g>
      {/* Large open hardcover book held by two hands */}
      <path
        d="M 62 82 Q 106 72 152 86 Q 198 72 242 82 L 242 156 Q 198 146 152 160 Q 106 146 62 156 Z"
        fill="#2563eb"
        {...ST}
      />
      <path
        d="M 68 78 Q 108 68 152 82 Q 196 68 236 78 L 236 148 Q 196 138 152 152 Q 108 138 68 148 Z"
        fill="#ffffff"
        {...ST}
      />
      <line x1="152" y1="82" x2="152" y2="152" stroke="#cbd5e1" strokeWidth="2.4" />
      {/* Neat printed paragraph lines on left and right pages (zero text!) */}
      {[92, 104, 116, 128].map((ly) => (
        <g key={ly}>
          <line x1="82" y1={ly} x2="138" y2={ly + 3} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="166" y1={ly + 3} x2="222" y2={ly} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      {/* Highlighted line currently being read */}
      <line x1="82" y1="104" x2="138" y2="107" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" opacity="0.55" className="vv-anim-wave" />
      {/* Left and right hands holding outer edges of open book */}
      <rect x="48" y="106" width="22" height="16" rx="8" fill="#fbd3b4" {...ST} />
      <rect x="234" y="106" width="22" height="16" rx="8" fill="#fbd3b4" {...ST} />
    </VocabSvgCanvas>
  ),

  'reading': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Warm reading lamp cone of light */}
      <polygon points="222,52 146,162 268,162" fill="#fef08a" opacity="0.45" />
      {/* Desk reading lamp on right */}
      <rect x="218" y="152" width="44" height="8" rx="4" fill="#334155" {...ST} />
      <path d="M 248 152 L 258 92 L 228 48" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="208,56 234,38 242,56" fill="#0d9488" {...ST} />
      {/* Stack of 3 colorful hardcover books on left */}
      <rect x="44" y="136" width="114" height="22" rx="5" fill="#1d4ed8" {...ST} />
      <rect x="50" y="140" width="102" height="14" rx="2" fill="#ffffff" />
      <rect x="52" y="114" width="106" height="22" rx="5" fill="#e11d48" {...ST} />
      <rect x="58" y="118" width="94" height="14" rx="2" fill="#ffffff" />
      {/* Red ribbon bookmark hanging down */}
      <polygon points="94,118 104,118 104,142 99,137 94,142" fill="#ef4444" {...ST_THIN} />
      <rect x="58" y="92" width="96" height="22" rx="5" fill="#15803d" {...ST} />
      <rect x="64" y="96" width="84" height="14" rx="2" fill="#ffffff" />
      {/* Round reading eyeglasses resting atop book stack */}
      <circle cx="92" cy="82" r="10" fill="rgba(186, 230, 253, 0.4)" {...ST} />
      <circle cx="120" cy="82" r="10" fill="rgba(186, 230, 253, 0.4)" {...ST} />
      <path d="M 102 82 Q 106 78 110 82" fill="none" {...ST} />
      {/* Steaming tea mug */}
      <path d="M 182 114 Q 178 102 184 92" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <rect x="168" y="124" width="28" height="34" rx="5" fill="#f97316" {...ST} />
      <path d="M 196 130 C 206 130 206 148 196 148" fill="none" {...ST} />
    </VocabSvgCanvas>
  ),

  'see a play': () => (
    <VocabSvgCanvas bg="#2e1065">
      {/* Wooden theater stage */}
      <rect x="24" y="132" width="256" height="18" rx="3" fill="#b47b4c" {...ST} />
      {/* Stage backdrop & animated spotlight */}
      <rect x="54" y="30" width="196" height="102" fill="#1e1b4b" />
      <polygon points="152,22 96,132 208,132" fill="#fef08a" opacity="0.24" className="vv-box vv-anim-rays" />
      {/* Two costumed actors performing on stage */}
      <g className="vv-box vv-anim-float">
        <PersonHead cx={124} cy={78} r={10} hair="#78350f" happy />
        {/* Royal gold crown on actor */}
        <polygon points="116,66 118,58 124,63 130,58 132,66" fill="#fbbf24" {...ST_THIN} />
        <path d="M 110 132 L 116 90 L 132 90 L 138 132 Z" fill="#ef4444" {...ST} />
        <path d="M 130 96 L 148 84" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <PersonHead cx={180} cy={80} r={10} hair="#1e2f47" happy />
        <path d="M 164 132 L 172 92 L 188 92 L 196 132 Z" fill="#38bdf8" {...ST} />
        <path d="M 174 98 L 156 86" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      {/* Rich crimson velvet proscenium curtains left, right, and valance */}
      <path d="M 20 18 L 72 18 Q 66 84 52 146 L 20 146 Z" fill="#dc2626" {...ST} />
      <path d="M 284 18 L 232 18 Q 238 84 252 146 L 284 146 Z" fill="#dc2626" {...ST} />
      <path d="M 20 18 L 284 18 L 284 38 Q 240 52 196 36 Q 152 52 108 36 Q 64 52 20 38 Z" fill="#b91c1c" {...ST} />
      {/* Comedy & tragedy mask emblem at top center */}
      <circle cx="144" cy="28" r="8" fill="#fef3c7" {...ST_THIN} />
      <path d="M 141 30 Q 144 33 147 30" stroke="#1e2f47" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="160" cy="30" r="8" fill="#fde68a" {...ST_THIN} />
      <path d="M 157 33 Q 160 30 163 33" stroke="#1e2f47" strokeWidth="1.5" strokeLinecap="round" />
      {/* Audience heads watching from theater seats in foreground */}
      {[68, 124, 180, 236].map((ax) => (
        <g key={ax}>
          <rect x={ax - 18} y="164" width="36" height="24" rx="6" fill="#4c1d95" stroke="#1e1b4b" strokeWidth="2" />
          <circle cx={ax} cy="158" r="11" fill="#0f172a" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'sing in a choir': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Tiered choir riser step */}
      <rect x="44" y="152" width="216" height="14" rx="4" fill="#94a3b8" {...ST} />
      {/* Four choir singers in matching royal-blue robes & gold stoles holding folders */}
      {[
        [80, '#fbd3b4', '#78350f'],
        [128, '#dfa378', '#1e2f47'],
        [176, '#fbd3b4', '#b45309'],
        [224, '#dfa378', '#1e293b'],
      ].map(([cx, sk, hr], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={72} r="13" fill={sk} {...ST} />
          <path d={`M ${cx - 13} 70 A 13 13 0 0 1 ${cx + 13} 70 Q ${cx} 60 ${cx - 13} 70 Z`} fill={hr} {...ST_THIN} />
          <circle cx={cx - 4} cy="71" r="1.3" fill="#1e2f47" />
          <circle cx={cx + 4} cy="71" r="1.3" fill="#1e2f47" />
          {/* Open singing mouth */}
          <ellipse cx={cx} cy="77.5" rx="3.2" ry="4" fill="#be123c" />
          {/* Choir robe + golden V-stole */}
          <path d={`M ${cx - 20} 152 L ${cx - 15} 88 L ${cx + 15} 88 L ${cx + 20} 152 Z`} fill="#2563eb" {...ST} />
          <polygon points={`${cx - 12},88 ${cx},108 ${cx + 12},88 ${cx + 6},88 ${cx},98 ${cx - 6},88`} fill="#fbbf24" />
          {/* Open black sheet-music folder held in front */}
          <path
            d={`M ${cx - 16} 106 L ${cx} 112 L ${cx + 16} 106 L ${cx + 16} 126 L ${cx} 132 L ${cx - 16} 126 Z`}
            fill="#1e293b"
            {...ST_THIN}
          />
          <line x1={cx} y1="112" x2={cx} y2="132" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      ))}
      {/* Harmonious floating notes above choir */}
      <MusicNote x={98} y={40} color="#2563eb" beamed className="vv-anim-float" />
      <MusicNote x={156} y={34} color="#ec4899" className="vv-anim-float-delay" />
      <MusicNote x={204} y={42} color="#0d9488" beamed className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'stream': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Cloud media server on left streaming packets into smart screen on right */}
      <path
        d="M 30 98 C 18 98 16 82 28 78 C 30 62 52 58 62 70 C 74 68 82 80 76 92 C 82 98 76 106 66 106 L 32 106 Z"
        fill="#38bdf8"
        stroke="#bae6fd"
        strokeWidth="2.2"
      />
      {/* Animated streaming data bars flowing right */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="86" y="76" width="18" height="6" rx="3" fill="#22d3ee" />
        <rect x="96" y="88" width="24" height="6" rx="3" fill="#f472b6" />
        <rect x="84" y="100" width="16" height="6" rx="3" fill="#fbbf24" />
      </g>
      {/* Sleek smart streaming tablet / TV player on right */}
      <rect x="126" y="34" width="152" height="110" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2.4" />
      <rect x="136" y="44" width="132" height="76" rx="6" fill="#312e81" />
      {/* Pulsing Play button in center of video player */}
      <circle cx="202" cy="82" r="24" fill="none" stroke="#f43f5e" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="202" cy="82" r="18" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
      <polygon points="197,73 212,82 197,91" fill="#ffffff" />
      {/* Streaming timeline bar with buffered segment */}
      <line x1="146" y1="132" x2="258" y2="132" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="146" y1="132" x2="226" y2="132" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <line x1="146" y1="132" x2="196" y2="132" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="196" cy="132" r="5" fill="#ffffff" />
      {/* Wireless signal arcs above cloud */}
      <path d="M 42 52 A 16 16 0 0 1 64 52 M 36 44 A 24 24 0 0 1 70 44" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Fitness and outdoor activities (20 terms)
     ======================================================================== */

  'birdwatching': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <clipPath id={`${uid}-bino`}>
          <circle cx="108" cy="96" r="58" />
          <circle cx="196" cy="96" r="58" />
        </clipPath>
      </defs>
      {/* Dual-circle binocular viewport framing a vivid perched songbird */}
      <g clipPath={`url(#${uid}-bino)`}>
        <rect width="304" height="192" fill="#bae6fd" />
        <Hills front="#22c55e" back="#86efac" yBase={142} />
        {/* Leafy branch swaying gently */}
        <g className="vv-box vv-anim-float">
          <path d="M 44 118 Q 134 106 232 114" fill="none" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="116" cy="104" rx="11" ry="5" transform="rotate(-28 116 104)" fill="#16a34a" {...ST_THIN} />
          <ellipse cx="194" cy="120" rx="11" ry="5" transform="rotate(24 194 120)" fill="#16a34a" {...ST_THIN} />
          {/* Colorful blue-and-orange songbird */}
          <polygon points="134,104 114,116 126,118" fill="#1d4ed8" {...ST_THIN} />
          <ellipse cx="152" cy="94" rx="20" ry="15" transform="rotate(-14 152 94)" fill="#2563eb" {...ST} />
          <path d="M 146 98 Q 162 110 170 94 Q 160 88 146 98 Z" fill="#f97316" />
          <circle cx="166" cy="78" r="11" fill="#2563eb" {...ST} />
          <circle cx="169" cy="76" r="2.2" fill="#1e2f47" />
          <polygon points="177,77 187,80 177,83" fill="#fbbf24" {...ST_THIN} />
          <line x1="148" y1="108" x2="146" y2="112" stroke="#1e2f47" strokeWidth="2" />
          <line x1="158" y1="108" x2="156" y2="112" stroke="#1e2f47" strokeWidth="2" />
        </g>
      </g>
      {/* Binocular lens rims & focus crosshairs */}
      <circle cx="108" cy="96" r="58" fill="none" stroke="#334155" strokeWidth="4" />
      <circle cx="196" cy="96" r="58" fill="none" stroke="#334155" strokeWidth="4" />
      <line x1="152" y1="88" x2="152" y2="104" stroke="rgba(30,47,71,0.35)" strokeWidth="1.5" />
      <line x1="144" y1="96" x2="160" y2="96" stroke="rgba(30,47,71,0.35)" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'camping': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Starry night sky + crescent moon */}
      <CrescentMoon cx={244} cy={42} r={16} />
      <StarFourPoint cx={62} cy={34} r={5.5} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={136} cy={26} r={5} fill="#fef08a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={192} cy={46} r={4.5} fill="#fef08a" className="vv-anim-twinkle-3" />
      {/* Forest ground */}
      <Hills front="#14532d" back="#166534" yBase={138} />
      <PineTree cx={46} yBottom={146} h={62} fill="#15803d" shade="#14532d" />
      <PineTree cx={264} yBottom={148} h={56} fill="#15803d" shade="#14532d" />
      {/* Illuminated orange A-frame tent */}
      <polygon points="118,74 62,152 174,152" fill="#f97316" {...ST} />
      <polygon points="118,74 174,152 204,142 152,70" fill="#ea580c" {...ST} />
      <polygon points="118,104 98,152 138,152" fill="#fde047" {...ST} />
      {/* Crackling campfire on stone ring */}
      <g transform="translate(216, 158)">
        <line x1="-16" y1="2" x2="16" y2="-6" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <line x1="-16" y1="-6" x2="16" y2="2" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <g className="vv-box vv-anim-flame">
          <path d="M 0 -32 C 14 -18 14 -2 0 -2 C -14 -2 -14 -18 0 -32 Z" fill="#f97316" />
          <path d="M 0 -22 C 8 -12 8 -2 0 -2 C -8 -2 -8 -12 0 -22 Z" fill="#fde047" />
        </g>
        <circle cx="-14" cy="4" r="5" fill="#64748b" {...ST_THIN} />
        <circle cx="-5" cy="6" r="5" fill="#94a3b8" {...ST_THIN} />
        <circle cx="5" cy="6" r="5" fill="#64748b" {...ST_THIN} />
        <circle cx="14" cy="4" r="5" fill="#94a3b8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'do exercise': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={86} ry={8} />
      {/* Workout mat */}
      <polygon points="74,154 230,154 246,168 58,168" fill="#38bdf8" {...ST} />
      {/* Energetic person doing jumping jacks with dumbbells */}
      <g className="vv-box vv-anim-bounce">
        <PersonHead cx={152} cy={58} r={13} hair="#1e2f47" happy />
        {/* Red athletic sweatband */}
        <line x1="139" y1="53" x2="165" y2="53" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        {/* Tank top & shorts */}
        <path d="M 138 112 L 140 74 L 164 74 L 166 112 Z" fill="#f97316" {...ST} />
        {/* Raised V-arms holding light dumbbells */}
        <path d="M 140 80 L 110 52 M 164 80 L 194 52" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" />
        <line x1="102" y1="58" x2="118" y2="46" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        <line x1="186" y1="46" x2="202" y2="58" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        {/* Wide jumping legs */}
        <path d="M 144 112 L 122 154 M 160 112 L 182 154" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="118" cy="156" rx="8" ry="4.5" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="186" cy="156" rx="8" ry="4.5" fill="#ffffff" {...ST_THIN} />
      </g>
      {/* Heart-rate pulse badge on right */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="238" cy="64" r="20" fill="#ffffff" {...ST} />
        <path d="M 224 64 L 231 64 L 235 54 L 241 74 L 245 64 L 252 64" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Motion arcs around arms */}
      <path d="M 94 74 A 34 34 0 0 1 104 38" fill="none" stroke="#22c55e" strokeWidth="2.4" strokeDasharray="4 3" />
    </VocabSvgCanvas>
  ),

  'do the gardening': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <SunWithRays cx={254} cy={42} r={16} rayLen={6} />
      {/* Raised wooden garden bed + rich soil + blooming flowers */}
      <rect x="136" y="132" width="136" height="32" rx="4" fill="#b47b4c" {...ST} />
      <path d="M 142 132 Q 204 122 266 132 Z" fill="#78350f" {...ST_THIN} />
      {[168, 204, 240].map((fx, i) => (
        <g key={fx}>
          <line x1={fx} y1="128" x2={fx} y2="98" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx={fx - 6} cy="114" rx="6" ry="3" transform={`rotate(-25 ${fx - 6} 114)`} fill="#22c55e" />
          <circle cx={fx} cy="94" r="8" fill={['#f43f5e', '#fbbf24', '#a855f7'][i]} {...ST_THIN} />
          <circle cx={fx} cy="94" r="3" fill="#fef08a" />
        </g>
      ))}
      {/* Kneeling gardener in straw sun hat pouring watering can */}
      <PersonHead cx={74} cy={66} r={12} hair="#78350f" happy />
      {/* Straw sun hat */}
      <ellipse cx="74" cy="56" rx="22" ry="5" fill="#fde047" {...ST_THIN} />
      <path d="M 62 56 A 12 10 0 0 1 86 56 Z" fill="#facc15" {...ST_THIN} />
      <path d="M 56 136 L 62 82 Q 74 78 86 82 L 94 136 Z" fill="#16a34a" {...ST} />
      <path d="M 56 136 L 38 158 L 78 158" fill="none" stroke="#2563eb" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {/* Arm holding tilted teal watering can */}
      <path d="M 84 94 L 112 96" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" />
      <g transform="translate(124, 96) rotate(22)">
        <rect x="-14" y="-12" width="26" height="24" rx="4" fill="#0d9488" {...ST} />
        <path d="M -14 -8 C -24 -8 -24 8 -14 8" fill="none" {...ST} />
        <line x1="12" y1="2" x2="32" y2="-8" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="34" cy="-9" rx="3" ry="6" fill="#5eead4" {...ST_THIN} />
      </g>
      {/* Falling water droplets onto flowers */}
      <circle cx="162" cy="96" r="2.6" fill="#38bdf8" className="vv-anim-drip" />
      <circle cx="170" cy="92" r="2.6" fill="#38bdf8" className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'do yoga': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Soft breathing lotus aura behind practitioner */}
      <circle cx="152" cy="96" r="56" fill="#f3e8ff" stroke="#d8b4fe" strokeWidth="2" className="vv-box vv-anim-rays" />
      {/* Purple yoga mat */}
      <polygon points="72,154 232,154 248,168 56,168" fill="#9333ea" {...ST} />
      {/* Calm practitioner in Tree Pose with hands in Namaste above/at heart */}
      <PersonHead cx={152} cy={54} r={13} hair="#1e2f47" happy />
      {/* Torso */}
      <path d="M 138 108 L 142 70 Q 152 67 162 70 L 166 108 Z" fill="#ec4899" {...ST} />
      {/* Arms forming serene diamond/prayer pose at chest */}
      <path d="M 142 76 L 126 92 L 150 90 M 162 76 L 178 92 L 154 90" fill="none" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Standing leg + bent tree-pose leg */}
      <line x1="148" y1="108" x2="148" y2="158" stroke="#312e81" strokeWidth="8" strokeLinecap="round" />
      <path d="M 156 108 L 178 128 L 152 132" fill="none" stroke="#312e81" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Small lotus flower accent on corner of mat */}
      <g transform="translate(82, 152)">
        <ellipse cx="-6" cy="-2" rx="6" ry="3" transform="rotate(-25)" fill="#f9a8d4" />
        <ellipse cx="6" cy="-2" rx="6" ry="3" transform="rotate(25)" fill="#f9a8d4" />
        <ellipse cx="0" cy="-5" rx="4" ry="7" fill="#f472b6" />
      </g>
    </VocabSvgCanvas>
  ),

  'exercise': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Rolled teal workout mat in back */}
      <rect x="52" y="128" width="128" height="24" rx="12" fill="#14b8a6" {...ST} />
      <circle cx="64" cy="140" r="12" fill="#0f766e" {...ST} />
      <circle cx="64" cy="140" r="5" fill="#5eead4" />
      {/* Cast-iron kettlebell */}
      <g transform="translate(152, 118)">
        <path d="M -16 -18 C -18 -38 18 -38 16 -18" fill="none" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
        <circle cx="0" cy="10" r="26" fill="#1e293b" {...ST} />
        <path d="M -16 4 Q 0 10 16 4" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* Pair of hex dumbbells on left */}
      <g transform="translate(88, 154)">
        <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="5" />
        <rect x="-32" y="-12" width="14" height="24" rx="3" fill="#2563eb" {...ST} />
        <rect x="18" y="-12" width="14" height="24" rx="3" fill="#2563eb" {...ST} />
      </g>
      {/* Sports water bottle + jump rope handles on right */}
      <rect x="210" y="92" width="32" height="66" rx="7" fill="#38bdf8" {...ST} />
      <rect x="216" y="82" width="20" height="10" rx="3" fill="#1e293b" {...ST} />
      <rect x="223" y="74" width="6" height="8" rx="2" fill="#ef4444" {...ST_THIN} />
      {/* Coiled jump rope */}
      <path d="M 242 152 C 276 152 276 124 248 128" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="242" y="148" width="18" height="7" rx="3" fill="#1e293b" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'fly a kite': () => (
    <VocabSvgCanvas bg="#bae6fd">
      {/* Breezy wind swirls in sky */}
      <path d="M 42 54 Q 76 44 108 54" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 122 86 Q 156 76 186 86" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-wave-delay" />
      <Hills front="#22c55e" back="#86efac" yBase={146} />
      {/* Person on grassy hill holding kite spool */}
      <PersonHead cx={68} cy={112} r={10} hair="#78350f" happy />
      <path d="M 58 148 L 62 124 L 74 124 L 78 148 Z" fill="#2563eb" {...ST} />
      <path d="M 62 148 L 58 168 M 74 148 L 78 168" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <path d="M 74 128 L 92 118" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
      <rect x="90" y="112" width="10" height="12" rx="2" fill="#ef4444" {...ST_THIN} />
      {/* Taut kite string curving up into the sky */}
      <path d="M 98 114 Q 154 102 204 58" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Colorful 4-panel diamond kite soaring + ribbon tail */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(212, 52) rotate(18)">
          <polygon points="0,-28 22,0 0,32 -22,0" fill="#ffffff" {...ST} />
          <polygon points="0,-28 22,0 0,0" fill="#ef4444" {...ST_THIN} />
          <polygon points="0,-28 0,0 -22,0" fill="#fbbf24" {...ST_THIN} />
          <polygon points="0,0 22,0 0,32" fill="#3b82f6" {...ST_THIN} />
          <polygon points="0,0 0,32 -22,0" fill="#22c55e" {...ST_THIN} />
        </g>
        {/* Flowing kite tail with colorful bows */}
        <path d="M 202 82 Q 222 100 242 96 T 274 110" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <polygon points="222,92 228,87 228,97" fill="#ec4899" />
        <polygon points="222,92 216,87 216,97" fill="#ec4899" />
        <polygon points="252,101 258,96 258,106" fill="#fbbf24" />
        <polygon points="252,101 246,96 246,106" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  'foraging': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Woven wicker basket overflowing with wild mushrooms, berries & ferns */}
      {/* Fern fronds & berry sprigs peeking out */}
      <path d="M 102 96 Q 82 70 72 58" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="84" cy="72" rx="8" ry="4" transform="rotate(-30 84 72)" fill="#22c55e" {...ST_THIN} />
      <path d="M 198 96 Q 218 68 232 60" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="216" cy="70" r="5.5" fill="#4f46e5" {...ST_THIN} />
      <circle cx="226" cy="66" r="5.5" fill="#4338ca" {...ST_THIN} />
      <circle cx="222" cy="77" r="5.5" fill="#6366f1" {...ST_THIN} />
      {/* Wild chanterelle & porcini mushrooms inside basket */}
      <g transform="translate(128, 90) rotate(-10)">
        <rect x="-6" y="0" width="12" height="22" rx="4" fill="#fef3c7" {...ST} />
        <path d="M -22 2 C -22 -20 22 -20 22 2 Z" fill="#b45309" {...ST} />
      </g>
      <g transform="translate(168, 86) rotate(8)">
        <rect x="-7" y="0" width="14" height="26" rx="5" fill="#fffbeb" {...ST} />
        <path d="M -24 2 C -24 -22 24 -22 24 2 Z" fill="#ea580c" {...ST} />
        <circle cx="-8" cy="-8" r="3" fill="#fef3c7" />
        <circle cx="7" cy="-10" r="3.5" fill="#fef3c7" />
      </g>
      {/* Wicker basket handle & woven body */}
      <path d="M 94 104 C 94 34 210 34 210 104" fill="none" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
      <path d="M 94 104 C 94 34 210 34 210 104" fill="none" {...ST} />
      <polygon points="84,104 220,104 204,162 100,162" fill="#d97706" {...ST} />
      <rect x="78" y="98" width="148" height="12" rx="6" fill="#b45309" {...ST} />
      {/* Basket weave cross-lines */}
      <line x1="94" y1="124" x2="210" y2="124" stroke="#78350f" strokeWidth="2" />
      <line x1="98" y1="142" x2="206" y2="142" stroke="#78350f" strokeWidth="2" />
      {/* Acorn beside basket */}
      <g transform="translate(56, 152)">
        <ellipse cx="0" cy="4" rx="9" ry="11" fill="#b45309" {...ST_THIN} />
        <path d="M -11 0 A 11 8 0 0 1 11 0 Z" fill="#78350f" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'gardening': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Terracotta flowerpot with leafy green plant */}
      <g transform="translate(92, 128)">
        <polygon points="-26,0 26,0 20,36 -20,36" fill="#ea580c" {...ST} />
        <rect x="-30" y="-8" width="60" height="10" rx="3" fill="#c2410c" {...ST} />
        <line x1="0" y1="-8" x2="0" y2="-48" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <path d="M 0 -24 Q -24 -34 -18 -50 Q -2 -44 0 -24 Z" fill="#22c55e" {...ST_THIN} />
        <path d="M 0 -32 Q 24 -42 18 -58 Q 2 -52 0 -32 Z" fill="#4ade80" {...ST_THIN} />
        <circle cx="0" cy="-54" r="9" fill="#f43f5e" {...ST_THIN} />
        <circle cx="0" cy="-54" r="3.5" fill="#fde047" />
      </g>
      {/* Classic green watering can in center-right */}
      <g transform="translate(186, 132)">
        <path d="M -24 -28 C -42 -28 -42 8 -24 8" fill="none" stroke="#0d9488" strokeWidth="5.5" />
        <path d="M -24 -28 C -42 -28 -42 8 -24 8" fill="none" {...ST} />
        <rect x="-24" y="-26" width="46" height="58" rx="6" fill="#14b8a6" {...ST} />
        <line x1="22" y1="8" x2="54" y2="-22" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
        <line x1="22" y1="8" x2="54" y2="-22" stroke="#14b8a6" strokeWidth="7.5" strokeLinecap="round" />
        <ellipse cx="56" cy="-24" rx="5" ry="10" transform="rotate(-38 56 -24)" fill="#fde047" {...ST} />
      </g>
      {/* Metal hand trowel leaning in front */}
      <g transform="translate(138, 148) rotate(28)">
        <rect x="-4" y="-34" width="8" height="18" rx="3" fill="#d97706" {...ST_THIN} />
        <path d="M -10 -12 L 10 -12 L 0 18 Z" fill="#cbd5e1" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'go birdwatching': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <Hills front="#4ade80" back="#86efac" yBase={146} />
      {/* Tall leafy tree on right with two perched birds */}
      <rect x="224" y="88" width="16" height="72" rx="3" fill="#78350f" {...ST} />
      <circle cx="212" cy="72" r="26" fill="#22c55e" {...ST} />
      <circle cx="248" cy="68" r="28" fill="#16a34a" {...ST} />
      <circle cx="230" cy="48" r="24" fill="#4ade80" {...ST} />
      {/* Two bright birds in tree canopy */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="204" cy="66" rx="8" ry="5.5" fill="#ef4444" {...ST_THIN} />
        <circle cx="198" cy="62" r="4" fill="#ef4444" {...ST_THIN} />
        <ellipse cx="242" cy="52" rx="8" ry="5.5" fill="#fbbf24" {...ST_THIN} />
        <circle cx="236" cy="48" r="4" fill="#fbbf24" {...ST_THIN} />
      </g>
      {/* Dashed binocular sightlines */}
      <line x1="112" y1="78" x2="192" y2="64" stroke="#0284c7" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="112" y1="84" x2="228" y2="52" stroke="#0284c7" strokeWidth="2" strokeDasharray="5 4" />
      {/* Explorer on left wearing field hat & backpack holding binoculars to eyes */}
      <rect x="44" y="92" width="18" height="36" rx="6" fill="#d97706" {...ST} />
      <PersonHead cx={72} cy={78} r={13} hair="#78350f" happy />
      <ellipse cx="72" cy="67" rx="20" ry="4.5" fill="#a16207" {...ST_THIN} />
      <path d="M 60 67 A 12 9 0 0 1 84 67 Z" fill="#ca8a04" {...ST_THIN} />
      <path d="M 58 136 L 62 94 L 84 94 L 88 136 Z" fill="#0d9488" {...ST} />
      <path d="M 64 136 L 60 168 M 80 136 L 86 168" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      {/* Raised arms & binoculars at eyes */}
      <path d="M 78 100 L 94 84" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
      <rect x="84" y="74" width="24" height="10" rx="3" fill="#334155" {...ST} />
    </VocabSvgCanvas>
  ),

  'go camping': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <SunWithRays cx={256} cy={40} r={16} rayLen={6} />
      {/* Distant mountain & pine campsite on right */}
      <polygon points="156,148 214,68 272,148" fill="#64748b" {...ST_THIN} />
      <polygon points="200,88 214,68 228,88" fill="#ffffff" />
      <Hills front="#22c55e" back="#86efac" yBase={146} />
      <PineTree cx={268} yBottom={152} h={46} />
      {/* Pitched orange tent awaiting on right */}
      <polygon points="212,114 184,154 240,154" fill="#f97316" {...ST} />
      <polygon points="212,130 202,154 222,154" fill="#7c2d12" />
      {/* Camper walking right along trail carrying tall pack + rolled sleeping mat */}
      <g className="vv-box vv-anim-slide-right">
        {/* Tall trekking backpack + rolled yellow sleeping pad on top */}
        <rect x="40" y="72" width="24" height="48" rx="7" fill="#ef4444" {...ST} />
        <ellipse cx="52" cy="70" rx="12" ry="6" fill="#fde047" {...ST} />
        <PersonHead cx={74} cy={68} r={12} hair="#1e2f47" happy />
        <path d="M 62 126 L 64 84 L 84 84 L 86 126 Z" fill="#2563eb" {...ST} />
        <path d="M 66 126 L 56 162 M 80 126 L 92 162" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
        {/* Wooden walking stick */}
        <line x1="98" y1="88" x2="94" y2="164" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={118} y1={136} x2={166} y2={136} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go foraging': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <Hills front="#4ade80" back="#bbf7d0" yBase={144} />
      {/* Woodland tree trunk on left + wild berry bush & mushrooms on right */}
      <rect x="28" y="20" width="28" height="142" fill="#78350f" {...ST} />
      <circle cx="52" cy="32" r="32" fill="#16a34a" {...ST} />
      {/* Wild berry bush */}
      <circle cx="216" cy="134" r="24" fill="#15803d" {...ST} />
      <circle cx="242" cy="138" r="20" fill="#16a34a" {...ST} />
      <circle cx="206" cy="126" r="4" fill="#ef4444" />
      <circle cx="222" cy="122" r="4" fill="#ef4444" />
      <circle cx="238" cy="132" r="4" fill="#ef4444" />
      {/* Wild mushrooms on mossy ground */}
      <g transform="translate(174, 152)">
        <rect x="-3" y="0" width="6" height="10" fill="#fef3c7" {...ST_THIN} />
        <path d="M -10 0 A 10 8 0 0 1 10 0 Z" fill="#ea580c" {...ST_THIN} />
      </g>
      {/* Person bending slightly with wicker basket on arm, reaching down to pick */}
      <PersonHead cx={128} cy={68} r={12} hair="#78350f" happy />
      <path d="M 104 124 L 112 84 L 134 86 L 128 126 Z" fill="#f59e0b" {...ST} />
      <path d="M 110 124 L 102 162 M 122 126 L 132 162" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      {/* Basket hooked on left elbow */}
      <path d="M 84 108 A 12 12 0 0 1 108 108" fill="none" stroke="#92400e" strokeWidth="3" />
      <polygon points="82,108 110,108 106,126 86,126" fill="#d97706" {...ST_THIN} />
      {/* Reaching arm picking wild berries/mushrooms */}
      <g className="vv-box vv-anim-float">
        <path d="M 132 94 L 166 122" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <DirectionArrow x1={164} y1={96} x2={172} y2={132} color="#15803d" width={2.6} head={6} />
      </g>
    </VocabSvgCanvas>
  ),

  'go jogging': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={256} cy={40} r={16} rayLen={6} />
      <Hills front="#4ade80" back="#86efac" yBase={136} />
      {/* Curved park running path */}
      <path d="M 0 166 Q 152 142 304 164 L 304 192 L 0 192 Z" fill="#fde68a" {...ST_THIN} />
      <PineTree cx={46} yBottom={146} h={52} />
      {/* Active runner mid-stride along the park path */}
      <g className="vv-box vv-anim-bounce">
        <PersonHead cx={158} cy={62} r={13} hair="#1e2f47" happy />
        <line x1="145" y1="57" x2="171" y2="57" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        {/* Forward-leaning sporty torso */}
        <path d="M 138 112 L 146 76 L 166 78 L 158 114 Z" fill="#ef4444" {...ST} />
        {/* Pumping bent arms */}
        <path d="M 158 84 L 178 96 L 188 82" fill="none" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 146 84 L 128 96 L 136 106" fill="none" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Dynamic running stride legs */}
        <path d="M 154 112 L 180 132 L 194 154" fill="none" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 144 112 L 122 136 L 104 128" fill="none" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="198" cy="156" rx="8" ry="4" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="101" cy="128" rx="4" ry="8" fill="#ffffff" {...ST_THIN} />
      </g>
      {/* Brisk speed lines behind runner + forward arrow */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="78" y1="84" x2="108" y2="84" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="66" y1="98" x2="102" y2="98" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={212} y1={122} x2={256} y2={122} color="#2563eb" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go to the gym': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Modern fitness center building entrance on right */}
      <rect x="160" y="32" width="122" height="132" rx="8" fill="#ffffff" {...ST} />
      <rect x="160" y="32" width="122" height="32" rx="8" fill="#2563eb" {...ST} />
      {/* Bold overhead Dumbbell sign icon (zero text!) */}
      <line x1="202" y1="48" x2="240" y2="48" stroke="#ffffff" strokeWidth="4" />
      <rect x="194" y="39" width="10" height="18" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      <rect x="238" y="39" width="10" height="18" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      {/* Glass double doors */}
      <rect x="184" y="80" width="74" height="84" rx="4" fill="#dbeafe" {...ST} />
      <line x1="221" y1="80" x2="221" y2="164" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Person walking toward gym carrying sporty duffel bag */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={68} cy={68} r={12} hair="#1e2f47" happy />
        <path d="M 54 124 L 58 84 L 78 84 L 82 124 Z" fill="#0d9488" {...ST} />
        <path d="M 62 124 L 52 162 M 74 124 L 86 162" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
        {/* Sporty cylindrical duffel gym bag carried at side */}
        <rect x="64" y="106" width="38" height="20" rx="9" fill="#ef4444" {...ST} />
        <path d="M 74 106 Q 83 92 92 106" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Blue towel corner peeking from zip */}
        <polygon points="94,106 104,100 102,110" fill="#38bdf8" {...ST_THIN} />
      </g>
      <DirectionArrow x1={114} y1={132} x2={150} y2={132} color="#2563eb" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'gym': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Gym floor & large wall mirror */}
      <rect x="0" y="146" width="304" height="46" fill="#cbd5e1" />
      <line x1="0" y1="146" x2="304" y2="146" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="34" y="24" width="136" height="92" rx="6" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="56" y1="104" x2="98" y2="40" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      {/* Bench press + heavy loaded barbell rack on left */}
      <line x1="62" y1="68" x2="62" y2="156" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <line x1="142" y1="68" x2="142" y2="156" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      {/* Loaded Olympic barbell */}
      <line x1="32" y1="84" x2="172" y2="84" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <rect x="42" y="64" width="10" height="40" rx="3" fill="#1e293b" {...ST} />
      <rect x="52" y="70" width="8" height="28" rx="2" fill="#ef4444" {...ST} />
      <rect x="152" y="64" width="10" height="40" rx="3" fill="#1e293b" {...ST} />
      <rect x="144" y="70" width="8" height="28" rx="2" fill="#ef4444" {...ST} />
      {/* Padded weight bench */}
      <rect x="74" y="124" width="56" height="12" rx="4" fill="#1e293b" {...ST} />
      <line x1="84" y1="136" x2="84" y2="158" stroke="#475569" strokeWidth="5" />
      <line x1="120" y1="136" x2="120" y2="158" stroke="#475569" strokeWidth="5" />
      {/* Motorized treadmill on right */}
      <polygon points="194,154 274,154 282,164 186,164" fill="#334155" {...ST} />
      <line x1="258" y1="154" x2="246" y2="76" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
      <rect x="232" y="66" width="28" height="16" rx="4" fill="#1e293b" {...ST} />
      <line x1="216" y1="98" x2="250" y2="94" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'hike': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={62} cy={42} r={17} rayLen={6} />
      {/* Steep rocky mountain incline rising from bottom-left to top-right */}
      <polygon points="0,192 0,148 264,54 304,54 304,192" fill="#86efac" />
      <path d="M 0 156 L 272 56 L 304 56 L 304 192 L 0 192 Z" fill="#4ade80" {...ST} />
      <PineTree cx={256} yBottom={66} h={42} />
      {/* Active hiker with backpack & trekking pole climbing steep slope */}
      <g className="vv-box vv-anim-bounce">
        <rect x="110" y="72" width="18" height="32" rx="5" fill="#ea580c" {...ST} />
        <PersonHead cx={136} cy={62} r={11} hair="#78350f" happy />
        <path d="M 124 108 L 128 76 L 146 78 L 142 110 Z" fill="#2563eb" {...ST} />
        {/* Steep climbing legs */}
        <path d="M 138 108 L 160 100 L 164 116" fill="none" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 128 108 L 114 132" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        {/* Trekking pole planted ahead */}
        <path d="M 142 84 L 168 78" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="168" y1="72" x2="180" y2="110" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Upward slope direction arrow */}
      <DirectionArrow x1={188} y1={72} x2={234} y2={55} color="#15803d" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'hiking': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Twin snow-capped mountain emblem in background */}
      <polygon points="56,128 114,40 172,128" fill="#60a5fa" {...ST} />
      <polygon points="95,68 114,40 133,68 122,62 114,70 106,62" fill="#ffffff" />
      <polygon points="122,128 176,52 230,128" fill="#3b82f6" {...ST} />
      <polygon points="158,77 176,52 194,77 184,72 176,78 168,72" fill="#ffffff" />
      {/* Rugged laced leather hiking boot in foreground left */}
      <g transform="translate(68, 118)">
        <path
          d="M 0 0 L 28 0 L 32 18 L 58 26 Q 66 30 64 42 L -4 42 L -4 12 Z"
          fill="#b45309"
          {...ST}
        />
        <rect x="-6" y="38" width="72" height="8" rx="3" fill="#1e293b" {...ST} />
        <line x1="28" y1="6" x2="36" y2="6" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="30" y1="13" x2="39" y2="13" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="34" y1="20" x2="44" y2="18" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Compass rose & folded trail map on right */}
      <polygon points="168,122 196,114 222,122 248,114 248,160 222,168 196,160 168,168" fill="#fef3c7" {...ST} />
      <path d="M 180 152 Q 204 128 236 140" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 3" />
      <circle cx="236" cy="90" r="22" fill="#ffffff" {...ST} />
      <polygon points="236,73 241,90 236,87 231,90" fill="#ef4444" />
      <polygon points="236,107 241,90 236,93 231,90" fill="#334155" />
    </VocabSvgCanvas>
  ),

  'jogging': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Terracotta running track lanes */}
      <rect x="0" y="132" width="304" height="60" fill="#ea580c" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#ffffff" strokeWidth="3" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="16 10" />
      {/* Close-up of cushioned running sneaker mid-push-off */}
      <g className="vv-box vv-anim-bounce">
        <g transform="translate(64, 96) rotate(-14)">
          <path
            d="M 0 12 L 26 8 L 52 24 L 88 28 Q 98 30 96 42 L -6 42 Q -10 26 0 12 Z"
            fill="#2563eb"
            {...ST}
          />
          <path d="M -8 38 L 96 38 L 94 48 L -6 48 Z" fill="#ffffff" {...ST} />
          <path d="M 18 28 L 42 22 L 36 34 Z" fill="#fde047" />
        </g>
      </g>
      {/* Fitness smartwatch displaying heartbeat + pace ring on right */}
      <g transform="translate(222, 74)">
        <rect x="-12" y="-42" width="24" height="84" rx="6" fill="#334155" {...ST} />
        <rect x="-24" y="-26" width="48" height="52" rx="12" fill="#0f172a" {...ST} />
        <circle cx="0" cy="0" r="17" fill="none" stroke="#22c55e" strokeWidth="3.2" strokeDasharray="82 30" />
        <g className="vv-box vv-anim-heartbeat">
          <path
            d="M 0 8 C -9 1 -8 -7 -4 -7 C -2 -7 0 -4 0 -3 C 0 -4 2 -7 4 -7 C 8 -7 9 1 0 8 Z"
            fill="#ef4444"
          />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'ride a horse': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <Hills front="#4ade80" back="#86efac" yBase={142} />
      {/* White paddock fence in background */}
      <line x1="20" y1="128" x2="284" y2="128" stroke="#ffffff" strokeWidth="4" />
      <line x1="20" y1="140" x2="284" y2="140" stroke="#ffffff" strokeWidth="4" />
      {[44, 108, 172, 236].map((fx) => (
        <line key={fx} x1={fx} y1="118" x2={fx} y2="150" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      ))}
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Rider in helmet seated in saddle atop trotting chestnut horse */}
      <g className="vv-box vv-anim-bounce">
        {/* Horse legs */}
        <path d="M 118 122 L 106 164 M 132 122 L 138 164 M 176 122 L 168 164 M 190 122 L 204 158" stroke="#7c2d12" strokeWidth="6.5" strokeLinecap="round" />
        {/* Flowing tail */}
        <path d="M 104 98 Q 82 102 78 128 Q 92 122 104 108 Z" fill="#451a03" {...ST_THIN} />
        {/* Horse body, neck & head */}
        <ellipse cx="152" cy="108" rx="46" ry="20" fill="#9a3412" {...ST} />
        <path d="M 182 98 L 202 62 L 226 68 L 222 80 L 204 78 L 194 108 Z" fill="#9a3412" {...ST} />
        <polygon points="200,62 204,50 210,62" fill="#9a3412" {...ST_THIN} />
        <circle cx="210" cy="68" r="2" fill="#1e2f47" />
        {/* Leather saddle */}
        <path d="M 134 90 Q 152 104 170 90 L 166 106 Q 152 114 138 106 Z" fill="#451a03" {...ST_THIN} />
        {/* Rider with riding helmet & reins */}
        <PersonHead cx={152} cy={48} r={11} hair="#1e2f47" happy />
        <path d="M 139 46 A 13 12 0 0 1 165 46 L 170 48 L 139 48 Z" fill="#1e293b" {...ST_THIN} />
        <path d="M 140 92 L 144 62 L 160 62 L 164 92 Z" fill="#ef4444" {...ST} />
        <path d="M 152 92 L 158 118" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        {/* Reins from rider's hand to bridle */}
        <path d="M 160 72 L 178 78" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 178 78 Q 198 86 218 76" fill="none" stroke="#451a03" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'walk': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <Hills front="#86efac" back="#bbf7d0" yBase={132} />
      {/* Flat paved sidewalk */}
      <rect x="0" y="148" width="304" height="44" fill="#e2e8f0" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#94a3b8" strokeWidth="2.4" />
      {/* Park lamp post & leafy tree */}
      <line x1="248" y1="68" x2="248" y2="148" stroke="#334155" strokeWidth="4" />
      <circle cx="248" cy="64" r="8" fill="#fef08a" {...ST_THIN} />
      <rect x="52" y="98" width="12" height="50" fill="#78350f" {...ST_THIN} />
      <circle cx="58" cy="84" r="24" fill="#22c55e" {...ST} />
      {/* Calm upright pedestrian taking an easy relaxed stroll */}
      <g className="vv-box vv-anim-float">
        <PersonHead cx={152} cy={64} r={13} hair="#78350f" happy />
        <path d="M 138 118 L 142 80 L 162 80 L 166 118 Z" fill="#3b82f6" {...ST} />
        {/* Easy natural arm swing */}
        <path d="M 144 86 L 132 112 M 160 86 L 172 110" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" />
        {/* Upright calm walking stride */}
        <path d="M 146 118 L 136 158 M 158 118 L 168 158" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="139" cy="160" rx="7.5" ry="4" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="171" cy="160" rx="7.5" ry="4" fill="#ffffff" {...ST_THIN} />
      </g>
      {/* Gentle footprint trail behind walker */}
      <ellipse cx="92" cy="164" rx="5" ry="2.5" fill="#94a3b8" />
      <ellipse cx="112" cy="168" rx="5" ry="2.5" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Social time, outings, and travel (23 terms)
     ======================================================================== */

  'free time activities': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={98} ry={8} />
      {/* Central leisure clock highlighting golden after-work / weekend free hours */}
      <AnalogClockDial
        cx={152}
        cy={96}
        r={46}
        hourAngle={150}
        minuteAngle={0}
        rimColor="#0d9488"
        sectorStart={150}
        sectorEnd={300}
        sectorFill="rgba(251, 191, 36, 0.34)"
      />
      {/* 4 floating free-time activity vignettes around clock */}
      {/* Top-left: Music headphones */}
      <g className="vv-box vv-anim-float">
        <rect x="34" y="28" width="48" height="44" rx="12" fill="#ede9fe" {...ST} />
        <path d="M 46 54 A 12 12 0 0 1 70 54" fill="none" stroke="#7c3aed" strokeWidth="3.5" />
        <rect x="42" y="50" width="6" height="11" rx="3" fill="#ec4899" />
        <rect x="68" y="50" width="6" height="11" rx="3" fill="#ec4899" />
      </g>
      {/* Top-right: Outdoor tent & sun */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="222" y="28" width="48" height="44" rx="12" fill="#dcfce7" {...ST} />
        <polygon points="246,38 232,62 260,62" fill="#f97316" {...ST_THIN} />
        <circle cx="258" cy="39" r="4" fill="#fbbf24" />
      </g>
      {/* Bottom-left: Open book */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="34" y="120" width="48" height="44" rx="12" fill="#dbeafe" {...ST} />
        <path d="M 44 134 Q 51 130 58 134 Q 65 130 72 134 L 72 152 Q 65 148 58 152 Q 51 148 44 152 Z" fill="#ffffff" {...ST_THIN} />
        <line x1="58" y1="134" x2="58" y2="152" stroke="#2563eb" strokeWidth="1.6" />
      </g>
      {/* Bottom-right: Cafe cup / social chat */}
      <g className="vv-box vv-anim-float">
        <rect x="222" y="120" width="48" height="44" rx="12" fill="#fef3c7" {...ST} />
        <path d="M 235 136 L 255 136 L 252 152 L 238 152 Z" fill="#ea580c" {...ST_THIN} />
        <path d="M 255 139 C 261 139 261 148 253 148" fill="none" {...ST_THIN} />
      </g>
      <StarFourPoint cx={152} cy={34} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'beach': () => (
    <VocabSvgCanvas bg="#bae6fd">
      <SunWithRays cx={246} cy={44} r={20} rayLen={8} />
      {/* Sparkling turquoise ocean & gentle surf foam */}
      <rect x="0" y="102" width="304" height="44" fill="#0ea5e9" />
      <path d="M 16 118 Q 52 110 88 118 T 160 118 T 232 118" stroke="#e0f2fe" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
      {/* Warm golden sandy shoreline */}
      <path d="M 0 138 Q 142 122 304 144 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 0 138 Q 142 122 304 144" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" className="vv-anim-wave-delay" />
      {/* Striped beach towel on sand */}
      <polygon points="134,152 212,148 224,174 142,178" fill="#38bdf8" {...ST_THIN} />
      <line x1="146" y1="158" x2="215" y2="154" stroke="#ffffff" strokeWidth="3.5" />
      <line x1="150" y1="168" x2="220" y2="164" stroke="#ffffff" strokeWidth="3.5" />
      {/* Tilted striped beach umbrella */}
      <line x1="98" y1="74" x2="84" y2="168" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <g transform="translate(98, 78) rotate(-12)">
        <path d="M -48 8 A 48 38 0 0 1 48 8 Z" fill="#ef4444" {...ST} />
        <path d="M -20 8 A 20 38 0 0 1 20 8 Z" fill="#ffffff" {...ST_THIN} />
      </g>
      {/* Coral starfish on sand */}
      <polygon points="256,158 259,165 267,165 261,170 263,177 256,173 249,177 251,170 245,165 253,165" fill="#fb7185" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'call friends': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={172} rx={92} ry={8} />
      {/* Radiating wireless call rings */}
      <circle cx="152" cy="96" r="66" fill="none" stroke="#93c5fd" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      {/* Sleek smartphone showing smiling friend on video/voice call */}
      <rect x="108" y="24" width="88" height="144" rx="14" fill="#1e293b" {...ST} />
      <rect x="116" y="36" width="72" height="114" rx="8" fill="#dbeafe" />
      <rect x="140" y="29" width="24" height="3.5" rx="1.8" fill="#475569" />
      {/* Smiling friend avatar inside screen */}
      <PersonHead cx={152} cy={74} r={16} skin="#dfa378" hair="#78350f" happy />
      <path d="M 128 114 Q 152 98 176 114 L 176 120 L 128 120 Z" fill="#f97316" {...ST_THIN} />
      {/* Green ringing phone accept button */}
      <g className="vv-box vv-anim-shiver">
        <circle cx="152" cy="134" r="11" fill="#22c55e" stroke="#ffffff" strokeWidth="2" />
        <path d="M 146 131 Q 148 139 158 137" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* Floating friendly chat bubbles on left & right */}
      <g className="vv-box vv-anim-float">
        <rect x="38" y="54" width="54" height="36" rx="10" fill="#ffffff" {...ST} />
        <polygon points="82,90 92,90 98,98" fill="#ffffff" {...ST} />
        <path d="M 65 78 C 57 72 58 64 62 64 C 64 64 65 67 65 68 C 65 67 66 64 68 64 C 72 64 73 72 65 78 Z" fill="#f43f5e" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="212" y="76" width="54" height="36" rx="10" fill="#ffffff" {...ST} />
        <polygon points="212,102 202,108 212,110" fill="#ffffff" {...ST} />
        <circle cx="239" cy="94" r="9" fill="#fde047" {...ST_THIN} />
        <path d="M 235 96 Q 239 100 243 96" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'evening class': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Classroom evening window showing night sky + crescent moon */}
      <rect x="26" y="26" width="76" height="84" rx="6" fill="#0f172a" {...ST} />
      <CrescentMoon cx={58} cy={54} r={13} />
      <StarFourPoint cx={82} cy={44} r={4.5} fill="#fef08a" className="vv-anim-twinkle" />
      <line x1="26" y1="68" x2="102" y2="68" stroke="#cbd5e1" strokeWidth="3" />
      <line x1="64" y1="26" x2="64" y2="110" stroke="#cbd5e1" strokeWidth="3" />
      {/* Classroom whiteboard on right with geometric chart & instructor pointer */}
      <rect x="122" y="28" width="154" height="82" rx="6" fill="#ffffff" {...ST} />
      <rect x="122" y="106" width="154" height="6" rx="2" fill="#94a3b8" {...ST_THIN} />
      <polygon points="142,88 166,52 190,88" fill="none" stroke="#2563eb" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="222" cy="68" r="16" fill="none" stroke="#0d9488" strokeWidth="2.4" />
      <line x1="222" y1="68" x2="234" y2="58" stroke="#ef4444" strokeWidth="2.4" />
      {/* Warm hanging classroom lamp */}
      <line x1="198" y1="0" x2="198" y2="16" stroke="#475569" strokeWidth="2.5" />
      <polygon points="184,22 212,22 204,14 192,14" fill="#fbbf24" {...ST_THIN} />
      {/* Two adult learners seated at evening desks with open notebooks */}
      {[104, 212].map((dx, i) => (
        <g key={dx}>
          <PersonHead cx={dx} cy={126} r={11} skin={i === 0 ? '#fbd3b4' : '#dfa378'} hair={i === 0 ? '#1e2f47' : '#78350f'} />
          <path d={`M ${dx - 18} 162 L ${dx - 14} 140 L ${dx + 14} 140 L ${dx + 18} 162 Z`} fill={i === 0 ? '#3b82f6' : '#ec4899'} {...ST} />
          <rect x={dx - 30} y="156" width="60" height="8" rx="2" fill="#d97706" {...ST} />
          <path d={`M ${dx - 14} 156 L ${dx} 151 L ${dx + 14} 156`} fill="#ffffff" {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'go on vacation': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={256} cy={42} r={18} rayLen={7} />
      {/* Ascending passenger jet in sky */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(204, 68) rotate(-18)">
          <ellipse cx="0" cy="0" rx="34" ry="8" fill="#ffffff" {...ST} />
          <polygon points="-6,0 -18,22 -4,2" fill="#2563eb" {...ST_THIN} />
          <polygon points="-24,-4 -34,-18 -20,-6" fill="#2563eb" {...ST_THIN} />
          <polygon points="-6,-4 -16,-18 -2,-5" fill="#3b82f6" {...ST_THIN} />
        </g>
      </g>
      <path d="M 134 94 Q 166 84 188 76" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="5 4" />
      <GroundShadow cx={118} cy={170} rx={94} ry={8} />
      {/* Traveler wearing sunglasses pulling rolling hardshell suitcase */}
      <g className="vv-box vv-anim-slide-right">
        {/* Rolling hardshell suitcase */}
        <line x1="56" y1="114" x2="76" y2="96" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="34" y="112" width="32" height="46" rx="7" fill="#f59e0b" {...ST} />
        <circle cx="42" cy="161" r="4" fill="#1e293b" />
        <circle cx="58" cy="161" r="4" fill="#1e293b" />
        <circle cx="50" cy="128" r="5" fill="#ef4444" />
        {/* Traveler striding forward */}
        <PersonHead cx={98} cy={68} r={13} hair="#78350f" happy />
        {/* Cool vacation sunglasses */}
        <rect x="90" y="64" width="7" height="5" rx="1.5" fill="#0f172a" />
        <rect x="99" y="64" width="7" height="5" rx="1.5" fill="#0f172a" />
        <path d="M 84 124 L 88 84 L 108 84 L 112 124 Z" fill="#06b6d4" {...ST} />
        <path d="M 90 92 L 74 98" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
        <path d="M 90 124 L 80 162 M 104 124 L 116 162" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={134} y1={138} x2={182} y2={138} color="#0284c7" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go out': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* City sidewalk & warm streetlight outside */}
      <rect x="0" y="156" width="304" height="36" fill="#475569" />
      <line x1="254" y1="48" x2="254" y2="156" stroke="#94a3b8" strokeWidth="4" />
      <circle cx="254" cy="44" r="10" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
      <polygon points="254,54 224,156 284,156" fill="#fef08a" opacity="0.14" />
      {/* Open front house doorway on left spilling warm indoor light */}
      <rect x="24" y="24" width="84" height="132" fill="#334155" {...ST} />
      <rect x="36" y="36" width="60" height="120" fill="#fde68a" {...ST} />
      {/* Swung-open wooden door */}
      <polygon points="36,36 62,44 62,148 36,156" fill="#b45309" {...ST} />
      <circle cx="56" cy="98" r="2.8" fill="#fbbf24" />
      {/* Dressed-up person stepping cheerily OUT through the doorway */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={136} cy={68} r={13} hair="#1e2f47" happy />
        <path d="M 120 124 L 126 84 L 146 84 L 152 124 Z" fill="#ec4899" {...ST} />
        <path d="M 128 124 L 116 158 M 144 124 L 156 158" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={172} y1={116} x2={218} y2={116} color="#fde047" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go shopping': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Boutique shopfront with striped awning on right */}
      <rect x="164" y="32" width="118" height="132" rx="6" fill="#ffffff" {...ST} />
      <rect x="176" y="72" width="94" height="68" rx="4" fill="#bae6fd" {...ST_THIN} />
      {/* Dress display silhouette inside boutique window */}
      <polygon points="223,88 210,126 236,126" fill="#f43f5e" {...ST_THIN} />
      {/* Striped red-and-white shop awning */}
      {[160, 184, 208, 232, 256].map((ax, i) => (
        <path
          key={ax}
          d={`M ${ax} 32 L ${ax + 24} 32 L ${ax + 24} 56 A 12 8 0 0 1 ${ax} 56 Z`}
          fill={i % 2 === 0 ? '#ef4444' : '#ffffff'}
          {...ST}
        />
      ))}
      {/* Cheerful shopper walking right swinging colorful shopping bags */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={68} cy={66} r={12} hair="#78350f" happy />
        <path d="M 54 122 L 58 82 L 78 82 L 82 122 Z" fill="#8b5cf6" {...ST} />
        <path d="M 62 122 L 52 162 M 74 122 L 86 162" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
        {/* Swinging paper shopping bags in hand */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '84px 104px' }}>
          <path d="M 78 108 A 6 8 0 0 1 90 108" fill="none" {...ST_THIN} />
          <rect x="72" y="108" width="24" height="28" rx="3" fill="#fbbf24" {...ST} />
          <rect x="84" y="114" width="22" height="26" rx="3" fill="#ec4899" {...ST} />
        </g>
      </g>
      <DirectionArrow x1={118} y1={134} x2={152} y2={134} color="#db2777" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go to a party': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Party house entrance on right decorated with bunting & balloons */}
      <rect x="168" y="30" width="114" height="134" rx="8" fill="#ede9fe" {...ST} />
      <rect x="198" y="72" width="54" height="92" rx="4" fill="#fef08a" {...ST} />
      {/* Colorful bunting across party doorway */}
      <polygon points="174,44 192,44 183,58" fill="#ef4444" {...ST_THIN} />
      <polygon points="192,44 210,44 201,58" fill="#3b82f6" {...ST_THIN} />
      <polygon points="210,44 228,44 219,58" fill="#22c55e" {...ST_THIN} />
      <polygon points="228,44 246,44 237,58" fill="#fbbf24" {...ST_THIN} />
      <polygon points="246,44 264,44 255,58" fill="#ec4899" {...ST_THIN} />
      {/* Floating helium balloon tied by doorway */}
      <g className="vv-box vv-anim-float">
        <line x1="184" y1="88" x2="184" y2="118" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="184" cy="76" rx="10" ry="13" fill="#ec4899" {...ST_THIN} />
      </g>
      <MusicNote x={256} y={84} color="#7c3aed" className="vv-anim-float-delay" />
      {/* Guest walking right carrying ribbon-wrapped gift box */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={66} cy={68} r={12} hair="#1e2f47" happy />
        <path d="M 52 124 L 56 84 L 76 84 L 80 124 Z" fill="#2563eb" {...ST} />
        <path d="M 60 124 L 50 162 M 72 124 L 84 162" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
        {/* Gift box with red ribbon held out */}
        <rect x="80" y="88" width="26" height="24" rx="3" fill="#fbbf24" {...ST} />
        <line x1="93" y1="88" x2="93" y2="112" stroke="#ef4444" strokeWidth="4" />
        <line x1="80" y1="100" x2="106" y2="100" stroke="#ef4444" strokeWidth="4" />
        <circle cx="90" cy="85" r="3.5" fill="#ef4444" {...ST_THIN} />
        <circle cx="96" cy="85" r="3.5" fill="#ef4444" {...ST_THIN} />
      </g>
      <DirectionArrow x1={118} y1={134} x2={156} y2={134} color="#7c3aed" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go to an evening class': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Twilight night sky with crescent moon & stars */}
      <CrescentMoon cx={56} cy={36} r={14} />
      <StarFourPoint cx={108} cy={28} r={5} fill="#fef08a" className="vv-anim-twinkle" />
      {/* Lit school / learning center facade on right with 7:00 evening clock */}
      <rect x="164" y="38" width="120" height="128" rx="6" fill="#cbd5e1" {...ST} />
      <AnalogClockDial cx={224} cy={64} r={16} hourAngle={210} minuteAngle={0} rimColor="#2563eb" />
      {/* Warm illuminated classroom windows & entrance */}
      <rect x="178" y="92" width="32" height="30" rx="3" fill="#fef08a" {...ST_THIN} />
      <rect x="238" y="92" width="32" height="30" rx="3" fill="#fef08a" {...ST_THIN} />
      <rect x="210" y="128" width="28" height="38" rx="3" fill="#fde68a" {...ST} />
      {/* Adult student walking right with messenger bag & notebook */}
      <g className="vv-box vv-anim-slide-right">
        <PersonHead cx={72} cy={74} r={12} hair="#78350f" happy />
        <path d="M 58 128 L 62 90 L 82 90 L 86 128 Z" fill="#0d9488" {...ST} />
        <path d="M 64 128 L 54 164 M 78 128 L 88 164" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
        {/* Cross-body satchel & notebook */}
        <line x1="62" y1="90" x2="86" y2="118" stroke="#92400e" strokeWidth="3.5" />
        <rect x="74" y="110" width="22" height="18" rx="3" fill="#d97706" {...ST_THIN} />
      </g>
      <DirectionArrow x1={114} y1={136} x2={152} y2={136} color="#fde047" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go to the beach': () => (
    <VocabSvgCanvas bg="#bae6fd">
      <SunWithRays cx={256} cy={40} r={18} rayLen={7} />
      {/* Ocean waves & sandy beach waiting on right */}
      <path d="M 164 114 L 304 114 L 304 152 L 164 152 Z" fill="#0ea5e9" />
      <path d="M 184 128 Q 214 120 244 128 T 296 128" stroke="#e0f2fe" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 0 144 Q 152 132 304 152 L 304 192 L 0 192 Z" fill="#fde68a" />
      {/* Beachgoer in sun hat walking right carrying colorful surfboard under arm */}
      <g className="vv-box vv-anim-slide-right">
        {/* Striped surfboard tucked under arm */}
        <ellipse cx="74" cy="108" rx="38" ry="11" transform="rotate(-14 74 108)" fill="#fb7185" {...ST} />
        <line x1="44" y1="115" x2="104" y2="101" stroke="#fde047" strokeWidth="4" />
        <PersonHead cx={72} cy={68} r={12} hair="#78350f" happy />
        <ellipse cx="72" cy="58" rx="22" ry="5" fill="#fde047" {...ST_THIN} />
        <path d="M 60 58 A 12 9 0 0 1 84 58 Z" fill="#facc15" {...ST_THIN} />
        <path d="M 58 124 L 62 84 L 82 84 L 86 124 Z" fill="#3b82f6" {...ST} />
        <path d="M 64 124 L 54 162 M 78 124 L 90 162" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={126} y1={134} x2={172} y2={134} color="#0284c7" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'hang out': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Cozy plush living-room / cafe couch */}
      <rect x="46" y="78" width="212" height="62" rx="16" fill="#6366f1" {...ST} />
      {/* Two relaxed friends chilling side by side on couch with drinks */}
      <PersonHead cx={112} cy={72} r={14} hair="#1e2f47" happy />
      <path d="M 92 124 L 96 88 L 128 88 L 132 124 Z" fill="#f59e0b" {...ST} />
      <PersonHead cx={192} cy={72} r={14} skin="#dfa378" hair="#78350f" happy />
      <path d="M 172 124 L 176 88 L 208 88 L 212 124 Z" fill="#ec4899" {...ST} />
      {/* Couch armrests & front seat cushion */}
      <rect x="36" y="102" width="24" height="54" rx="10" fill="#4f46e5" {...ST} />
      <rect x="244" y="102" width="24" height="54" rx="10" fill="#4f46e5" {...ST} />
      <rect x="56" y="122" width="192" height="34" rx="10" fill="#818cf8" {...ST} />
      {/* Iced drink cups with straws held casually */}
      <rect x="132" y="98" width="12" height="18" rx="2" fill="#bae6fd" {...ST_THIN} />
      <line x1="138" y1="98" x2="142" y2="88" stroke="#ef4444" strokeWidth="2" />
      <rect x="160" y="98" width="12" height="18" rx="2" fill="#fde68a" {...ST_THIN} />
      <line x1="166" y1="98" x2="162" y2="88" stroke="#22c55e" strokeWidth="2" />
      {/* Cheerful overlapping chat bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="118" y="22" width="44" height="28" rx="10" fill="#ffffff" {...ST} />
        <circle cx="132" cy="36" r="2.5" fill="#6366f1" />
        <circle cx="140" cy="36" r="2.5" fill="#6366f1" />
        <circle cx="148" cy="36" r="2.5" fill="#6366f1" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="154" y="30" width="42" height="26" rx="10" fill="#fef3c7" {...ST} />
        <StarFourPoint cx={175} cy={43} r={6} fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  'have a picnic': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={256} cy={38} r={17} rayLen={6} />
      <Hills front="#4ade80" back="#86efac" yBase={128} />
      {/* Perspective red-and-white checkered blanket on grass */}
      <polygon points="62,134 242,134 268,172 36,172" fill="#ffffff" {...ST} />
      <polygon points="62,134 106,134 94,152 49,152" fill="#ef4444" />
      <polygon points="152,134 196,134 204,152 152,152" fill="#ef4444" />
      <polygon points="94,152 152,152 152,172 82,172" fill="#ef4444" />
      <polygon points="204,152 254,152 268,172 214,172" fill="#ef4444" />
      {/* Two friends sitting facing each other sharing sandwiches & drinks */}
      <PersonHead cx={88} cy={84} r={13} hair="#1e2f47" happy />
      <path d="M 70 138 L 76 100 L 100 100 L 106 138 Z" fill="#3b82f6" {...ST} />
      <PersonHead cx={216} cy={84} r={13} skin="#dfa378" hair="#78350f" happy />
      <path d="M 198 138 L 204 100 L 228 100 L 234 138 Z" fill="#f59e0b" {...ST} />
      {/* Shared sandwich & juice toast in middle */}
      <g className="vv-box vv-anim-float">
        <path d="M 96 110 L 122 106" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
        <polygon points="118,100 134,100 126,112" fill="#fde68a" {...ST_THIN} />
        <path d="M 208 110 L 182 106" stroke="#dfa378" strokeWidth="6" strokeLinecap="round" />
        <rect x="172" y="96" width="11" height="16" rx="2" fill="#fb923c" {...ST_THIN} />
      </g>
      {/* Open wicker picnic basket in center */}
      <polygon points="134,132 170,132 166,154 138,154" fill="#d97706" {...ST} />
      <path d="M 138 132 A 14 14 0 0 1 166 132" fill="none" stroke="#92400e" strokeWidth="3.5" />
    </VocabSvgCanvas>
  ),

  'meals': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={118} ry={9} />
      {/* Warm wooden dining table mat */}
      <rect x="24" y="42" width="256" height="118" rx="18" fill="#fde68a" {...ST} />
      {/* Left bowl: Steaming hot soup / noodles */}
      <path d="M 72 68 Q 68 56 74 48" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <circle cx="74" cy="100" r="30" fill="#ffffff" {...ST} />
      <circle cx="74" cy="100" r="22" fill="#f97316" />
      <circle cx="68" cy="96" r="4" fill="#22c55e" />
      <circle cx="80" cy="104" r="4" fill="#fef08a" />
      {/* Center dinner plate: Savory entrée + greens + sides */}
      <circle cx="154" cy="100" r="38" fill="#ffffff" {...ST} />
      <circle cx="154" cy="100" r="29" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
      <ellipse cx="144" cy="94" rx="14" ry="9" fill="#b45309" {...ST_THIN} />
      <circle cx="168" cy="92" r="8" fill="#22c55e" {...ST_THIN} />
      <circle cx="158" cy="112" r="6" fill="#ef4444" {...ST_THIN} />
      <circle cx="142" cy="112" r="6" fill="#fbbf24" {...ST_THIN} />
      {/* Right bowl: Fresh salad / fruit meal + cutlery */}
      <circle cx="232" cy="100" r="28" fill="#ffffff" {...ST} />
      <circle cx="232" cy="100" r="20" fill="#86efac" />
      <circle cx="226" cy="96" r="4.5" fill="#ef4444" />
      <circle cx="238" cy="104" r="4.5" fill="#eab308" />
      {/* Fork & knife beside main plate */}
      <line x1="110" y1="68" x2="110" y2="132" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <line x1="198" y1="68" x2="198" y2="132" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'meet friends': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Plaza meeting-point clock post in center */}
      <line x1="152" y1="54" x2="152" y2="162" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <AnalogClockDial cx={152} cy={40} r={18} hourAngle={60} minuteAngle={0} rimColor="#2563eb" />
      {/* Left friend walking right & waving */}
      <PersonHead cx={74} cy={74} r={13} hair="#1e2f47" happy />
      <path d="M 60 128 L 64 90 L 84 90 L 88 128 Z" fill="#3b82f6" {...ST} />
      <path d="M 66 128 L 58 164 M 80 128 L 90 164" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '84px 94px' }}>
        <path d="M 84 94 L 106 72" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" />
      </g>
      {/* Right friend walking left & waving back */}
      <PersonHead cx={230} cy={74} r={13} skin="#dfa378" hair="#78350f" happy />
      <path d="M 216 128 L 220 90 L 240 90 L 244 128 Z" fill="#ec4899" {...ST} />
      <path d="M 224 128 L 214 164 M 238 128 L 246 164" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '220px 94px' }}>
        <path d="M 220 94 L 198 72" stroke="#dfa378" strokeWidth="6.5" strokeLinecap="round" />
      </g>
      {/* Converging arrows showing coming together */}
      <DirectionArrow x1={102} y1={138} x2={136} y2={138} color="#2563eb" width={3} head={7} />
      <DirectionArrow x1={202} y1={138} x2={168} y2={138} color="#db2777" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'party': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={102} ry={8} />
      {/* Festive pennant bunting garland across top */}
      <path d="M 16 24 Q 152 56 288 24" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      {[
        [44, 30, '#ef4444'],
        [88, 37, '#fbbf24'],
        [132, 40, '#22c55e'],
        [176, 40, '#3b82f6'],
        [220, 37, '#a855f7'],
        [260, 30, '#ec4899'],
      ].map(([bx, by, col], i) => (
        <polygon key={i} points={`${bx - 14},${by} ${bx + 14},${by} ${bx},${by + 22}`} fill={col} {...ST_THIN} />
      ))}
      {/* Floating colorful balloons left & right */}
      <g className="vv-box vv-anim-float">
        <line x1="64" y1="112" x2="68" y2="152" stroke="#64748b" strokeWidth="1.8" />
        <ellipse cx="64" cy="92" rx="18" ry="22" fill="#ef4444" {...ST} />
        <ellipse cx="58" cy="84" rx="4" ry="7" fill="#fca5a5" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <line x1="240" y1="110" x2="234" y2="150" stroke="#64748b" strokeWidth="1.8" />
        <ellipse cx="240" cy="90" rx="18" ry="22" fill="#3b82f6" {...ST} />
        <ellipse cx="234" cy="82" rx="4" ry="7" fill="#93c5fd" />
      </g>
      {/* Striped cone party hat + clinking celebration glasses in center */}
      <polygon points="152,68 124,132 180,132" fill="#fbbf24" {...ST} />
      <line x1="138" y1="100" x2="166" y2="100" stroke="#ec4899" strokeWidth="5" />
      <line x1="131" y1="116" x2="173" y2="116" stroke="#8b5cf6" strokeWidth="5" />
      <circle cx="152" cy="64" r="7" fill="#ec4899" {...ST_THIN} />
      {/* Confetti sparkles */}
      <StarFourPoint cx={108} cy={78} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={76} r={6.5} fill="#ec4899" className="vv-anim-twinkle-2" />
      <rect x="114" y="146" width="8" height="8" rx="2" transform="rotate(24 118 150)" fill="#22c55e" />
      <rect x="184" y="144" width="8" height="8" rx="2" transform="rotate(-18 188 148)" fill="#f97316" />
    </VocabSvgCanvas>
  ),

  'picnic': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <Hills front="#4ade80" back="#86efac" yBase={124} />
      {/* Checkered picnic blanket laid flat on sunny lawn */}
      <polygon points="56,126 248,126 276,174 28,174" fill="#ffffff" {...ST} />
      <polygon points="56,126 104,126 92,148 42,148" fill="#ef4444" />
      <polygon points="152,126 200,126 208,148 152,148" fill="#ef4444" />
      <polygon points="92,148 152,148 152,174 78,174" fill="#ef4444" />
      <polygon points="208,148 262,148 276,174 218,174" fill="#ef4444" />
      {/* Classic woven wicker picnic hamper with baguette peeking out */}
      <g transform="translate(132, 108)">
        <ellipse cx="26" cy="-12" rx="18" ry="8" transform="rotate(-28 26 -12)" fill="#f59e0b" {...ST} />
        <path d="M -28 0 C -28 -44 28 -44 28 0" fill="none" stroke="#92400e" strokeWidth="6" />
        <path d="M -28 0 C -28 -44 28 -44 28 0" fill="none" {...ST} />
        <polygon points="-38,0 38,0 30,42 -30,42" fill="#d97706" {...ST} />
        <rect x="-42" y="-6" width="84" height="10" rx="4" fill="#b45309" {...ST} />
      </g>
      {/* Red apple, watermelon slice & thermos on blanket */}
      <circle cx="74" cy="148" r="10" fill="#ef4444" {...ST_THIN} />
      <path d="M 74 138 Q 78 132 82 135" fill="none" stroke="#15803d" strokeWidth="2.2" />
      <path d="M 192 146 A 22 22 0 0 0 236 146 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 196 146 A 18 18 0 0 0 232 146 Z" fill="#f43f5e" />
    </VocabSvgCanvas>
  ),

  'relax': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={152} cy={34} r={16} rayLen={6} />
      <Hills front="#86efac" back="#bbf7d0" yBase={148} />
      {/* Two sturdy palm/garden tree trunks on left and right */}
      <rect x="20" y="36" width="18" height="142" rx="4" fill="#78350f" {...ST} />
      <rect x="266" y="36" width="18" height="142" rx="4" fill="#78350f" {...ST} />
      {/* Gently swaying hammock with person lounging blissfully */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 48px' }}>
        <line x1="38" y1="86" x2="68" y2="102" stroke="#475569" strokeWidth="2.5" />
        <line x1="266" y1="86" x2="236" y2="102" stroke="#475569" strokeWidth="2.5" />
        {/* Blissful person reclining with hands behind head */}
        <PersonHead cx={98} cy={98} r={13} hair="#1e2f47" happy />
        <path d="M 110 106 L 166 112 L 214 96" fill="none" stroke="#38bdf8" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        {/* Woven golden hammock cradle */}
        <path
          d="M 68 102 C 110 148 194 148 236 102 Q 152 124 68 102 Z"
          fill="#fbbf24"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'shopping': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Back tall royal-blue boutique shopping bag */}
      <g transform="translate(116, 48)">
        <path d="M 18 16 C 18 -8 50 -8 50 16" fill="none" stroke="#1e2f47" strokeWidth="3" />
        <polygon points="4,16 20,4 48,12 64,16" fill="#fbcfe8" />
        <rect x="0" y="16" width="68" height="98" rx="6" fill="#2563eb" {...ST} />
        <StarFourPoint cx={34} cy={64} r={11} fill="#93c5fd" />
      </g>
      {/* Left coral gift shopping bag */}
      <g transform="translate(64, 78)">
        <path d="M 14 14 C 14 -6 42 -6 42 14" fill="none" stroke="#1e2f47" strokeWidth="2.8" />
        <rect x="0" y="14" width="56" height="72" rx="6" fill="#f43f5e" {...ST} />
        <line x1="0" y1="68" x2="56" y2="68" stroke="#fda4af" strokeWidth="5" />
      </g>
      {/* Front-right sunny yellow bag + geometric price tag */}
      <g transform="translate(164, 72)">
        <path d="M 16 14 C 16 -6 46 -6 46 14" fill="none" stroke="#1e2f47" strokeWidth="2.8" />
        <polygon points="8,14 24,2 44,8 54,14" fill="#ffffff" {...ST_THIN} />
        <rect x="0" y="14" width="62" height="78" rx="6" fill="#fbbf24" {...ST} />
        {/* Hanging price tag with geometric hole (zero text!) */}
        <g transform="translate(52, 26) rotate(22)">
          <polygon points="0,0 14,6 14,32 -10,32 -10,6" fill="#ffffff" {...ST_THIN} />
          <circle cx="2" cy="8" r="2.5" fill="#fbbf24" {...ST_THIN} />
          <line x1="-5" y1="18" x2="9" y2="18" stroke="#ef4444" strokeWidth="2.2" />
          <line x1="-5" y1="24" x2="6" y2="24" stroke="#64748b" strokeWidth="2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'stay (at) home': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Cozy house cross-section silhouette */}
      <rect x="196" y="24" width="18" height="32" rx="2" fill="#dc2626" {...ST} />
      <polygon points="152,18 42,82 262,82" fill="#ef4444" {...ST} />
      <rect x="58" y="82" width="188" height="84" rx="4" fill="#fffbeb" {...ST} />
      {/* Warm heart rising from chimney */}
      <g className="vv-box vv-anim-float">
        <path d="M 205 18 C 199 13 200 7 203 7 C 204 7 205 9 205 10 C 205 9 206 7 207 7 C 210 7 211 13 205 18 Z" fill="#f43f5e" />
      </g>
      {/* Cozy armchair, blanket, relaxed person & steaming mug inside home */}
      <rect x="82" y="114" width="96" height="40" rx="10" fill="#14b8a6" {...ST} />
      <PersonHead cx={114} cy={104} r={12} hair="#78350f" happy />
      {/* Warm orange throw blanket */}
      <path d="M 104 120 Q 134 114 162 126 L 160 148 L 102 148 Z" fill="#f97316" {...ST_THIN} />
      {/* Side table + steaming cocoa mug */}
      <rect x="194" y="132" width="32" height="34" rx="3" fill="#b47b4c" {...ST} />
      <path d="M 210 112 Q 207 104 212 98" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <rect x="203" y="118" width="14" height="14" rx="3" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'travel': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* World globe in center */}
      <circle cx="136" cy="94" r="50" fill="#38bdf8" {...ST} />
      <path d="M 106 62 Q 128 58 134 76 Q 140 94 122 112 Q 112 124 102 108 Z" fill="#22c55e" />
      <path d="M 152 68 Q 174 72 176 96 Q 172 118 156 122 Q 146 104 152 68 Z" fill="#22c55e" />
      {/* Dashed flight orbit + sleek airplane */}
      <ellipse cx="136" cy="94" rx="68" ry="24" transform="rotate(-20 136 94)" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeDasharray="5 4" />
      <g className="vv-box vv-anim-float">
        <g transform="translate(192, 58) rotate(18)">
          <polygon points="16,0 -12,-9 -6,0 -12,9" fill="#ffffff" {...ST} />
        </g>
      </g>
      {/* Vintage travel suitcase & navy passport on right */}
      <rect x="176" y="108" width="84" height="54" rx="8" fill="#d97706" {...ST} />
      <path d="M 206 108 L 206 98 L 230 98 L 230 108" fill="none" {...ST} />
      <line x1="194" y1="108" x2="194" y2="162" stroke="#92400e" strokeWidth="4" />
      <line x1="242" y1="108" x2="242" y2="162" stroke="#92400e" strokeWidth="4" />
      {/* Navy passport booklet leaning in front */}
      <g transform="translate(154, 122) rotate(-10)">
        <rect x="0" y="0" width="32" height="44" rx="4" fill="#1e3a8a" {...ST} />
        <circle cx="16" cy="22" r="8" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
        <line x1="8" y1="22" x2="24" y2="22" stroke="#fbbf24" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'vacation': () => (
    <VocabSvgCanvas bg="#bae6fd">
      <SunWithRays cx={246} cy={42} r={20} rayLen={8} />
      {/* Turquoise tropical lagoon */}
      <rect x="0" y="114" width="304" height="40" fill="#06b6d4" />
      <path d="M 118 128 Q 156 120 194 128 T 270 128" stroke="#cffafe" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
      {/* Sandy island cove */}
      <path d="M 0 132 Q 132 126 304 156 L 304 192 L 0 192 Z" fill="#fde68a" />
      {/* Curved tropical coconut palm tree */}
      <path d="M 52 152 Q 48 96 76 52" fill="none" stroke="#92400e" strokeWidth="9" strokeLinecap="round" />
      <path d="M 76 52 Q 42 42 30 62 Q 54 58 76 52 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 76 52 Q 62 24 88 20 Q 84 38 76 52 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 76 52 Q 112 36 122 58 Q 98 56 76 52 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 76 52 Q 102 64 96 84 Q 82 68 76 52 Z" fill="#15803d" {...ST_THIN} />
      <circle cx="72" cy="58" r="4.5" fill="#78350f" />
      <circle cx="80" cy="60" r="4.5" fill="#78350f" />
      {/* Reclining wooden deck lounger + tropical coconut drink with umbrella */}
      <line x1="94" y1="126" x2="142" y2="156" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      <line x1="138" y1="154" x2="184" y2="154" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      <line x1="108" y1="154" x2="122" y2="142" stroke="#78350f" strokeWidth="4" />
      <line x1="172" y1="154" x2="164" y2="166" stroke="#78350f" strokeWidth="4" />
      {/* Fresh coconut cocktail on sand table */}
      <g transform="translate(216, 152)">
        <circle cx="0" cy="0" r="14" fill="#78350f" {...ST} />
        <ellipse cx="0" cy="-10" rx="10" ry="4" fill="#ffffff" {...ST_THIN} />
        <line x1="3" y1="-10" x2="12" y2="-28" stroke="#ef4444" strokeWidth="2.2" />
        <polygon points="-14,-24 4,-24 -5,-34" fill="#ec4899" {...ST_THIN} />
        <line x1="-5" y1="-24" x2="-2" y2="-10" stroke="#92400e" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'visit a gallery': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Gallery hardwood floor */}
      <rect x="0" y="146" width="304" height="46" fill="#e2e8f0" />
      <line x1="0" y1="146" x2="304" y2="146" stroke="#94a3b8" strokeWidth="2.2" />
      {/* Gallery track lights along ceiling */}
      <line x1="36" y1="16" x2="268" y2="16" stroke="#334155" strokeWidth="3" />
      {[72, 152, 232].map((lx) => (
        <polygon key={lx} points={`${lx - 6},16 ${lx + 6},16 ${lx + 10},26 ${lx - 10},26`} fill="#1e293b" />
      ))}
      {/* Three distinct framed modern artworks on white wall */}
      {/* Frame 1: Geometric Mondrian-inspired composition */}
      <rect x="40" y="42" width="56" height="68" rx="2" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
      <rect x="46" y="48" width="22" height="28" fill="#ef4444" />
      <rect x="70" y="48" width="20" height="56" fill="#fbbf24" />
      <rect x="46" y="78" width="22" height="26" fill="#2563eb" />
      {/* Frame 2: Bold abstract sun & hills */}
      <rect x="118" y="38" width="68" height="76" rx="2" fill="#ffffff" stroke="#b45309" strokeWidth="4.5" />
      <rect x="126" y="46" width="52" height="60" fill="#fef3c7" />
      <circle cx="152" cy="68" r="14" fill="#f97316" />
      <path d="M 126 92 Q 152 78 178 94 L 178 106 L 126 106 Z" fill="#0d9488" />
      {/* Frame 3: Minimalist teal circles */}
      <rect x="208" y="42" width="56" height="68" rx="2" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
      <circle cx="236" cy="76" r="18" fill="#a855f7" opacity="0.8" />
      <circle cx="228" cy="68" r="10" fill="#38bdf8" />
      {/* Visitor standing admiring the center painting */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="112" r="11" fill="#1e293b" />
        <path d="M 136 174 L 140 126 Q 152 122 164 126 L 168 174 Z" fill="#3b82f6" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'visit a museum': () => (
    <VocabSvgCanvas bg="#faf5ef">
      {/* Marble museum hall floor & classical fluted columns */}
      <rect x="0" y="150" width="304" height="42" fill="#e7e5e4" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#a8a29e" strokeWidth="2.4" />
      {[34, 270].map((cx) => (
        <g key={cx}>
          <rect x={cx - 14} y="20" width="28" height="10" rx="2" fill="#d6d3d1" {...ST_THIN} />
          <rect x={cx - 10} y="30" width="20" height="112" fill="#f5f5f4" {...ST_THIN} />
          <line x1={cx - 4} y1="34" x2={cx - 4} y2="138" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1={cx + 4} y1="34" x2={cx + 4} y2="138" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x={cx - 14} y="142" width="28" height="8" rx="2" fill="#d6d3d1" {...ST_THIN} />
        </g>
      ))}
      {/* Central museum display pedestal + glass vitrine + dinosaur skull & ancient amphora */}
      <rect x="116" y="106" width="72" height="44" rx="3" fill="#cbd5e1" {...ST} />
      <rect x="120" y="50" width="64" height="56" fill="rgba(186, 230, 253, 0.28)" stroke="#64748b" strokeWidth="2" />
      {/* Ancient Greek terracotta amphora artifact inside glass case */}
      <path d="M 144 62 L 160 62 Q 168 78 160 98 L 144 98 Q 136 78 144 62 Z" fill="#d97706" {...ST} />
      <path d="M 144 66 C 134 66 134 80 142 82 M 160 66 C 170 66 170 80 162 82" fill="none" {...ST_THIN} />
      <rect x="138" y="98" width="28" height="8" rx="2" fill="#475569" />
      {/* Brass stanchion posts & red velvet barrier rope */}
      <line x1="96" y1="126" x2="96" y2="158" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="208" y1="126" x2="208" y2="158" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 96 132 Q 152 148 208 132" fill="none" stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
      {/* Curious visitor looking at museum exhibit */}
      <PersonHead cx={74} cy={92} r={11} hair="#78350f" happy />
      <path d="M 62 158 L 66 106 L 82 106 L 86 158 Z" fill="#0d9488" {...ST} />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
