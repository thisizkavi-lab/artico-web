import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
  ST,
  ST_THIN,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 18: Personality traits (53 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function HeartShape({ cx, cy, size = 14, fill = '#fb7185', stroke = '#1e2f47', strokeWidth = 2.2, className = '' }) {
  const s = size / 14
  const d = `M ${cx} ${(cy + 11 * s).toFixed(1)} C ${(cx - 16 * s).toFixed(1)} ${(cy + 1 * s).toFixed(1)} ${(cx - 15 * s).toFixed(1)} ${(cy - 12 * s).toFixed(1)} ${(cx - 6.5 * s).toFixed(1)} ${(cy - 12 * s).toFixed(1)} C ${(cx - 2 * s).toFixed(1)} ${(cy - 12 * s).toFixed(1)} ${cx} ${(cy - 7.5 * s).toFixed(1)} ${cx} ${(cy - 5.5 * s).toFixed(1)} C ${cx} ${(cy - 7.5 * s).toFixed(1)} ${(cx + 2 * s).toFixed(1)} ${(cy - 12 * s).toFixed(1)} ${(cx + 6.5 * s).toFixed(1)} ${(cy - 12 * s).toFixed(1)} C ${(cx + 15 * s).toFixed(1)} ${(cy - 12 * s).toFixed(1)} ${(cx + 16 * s).toFixed(1)} ${(cy + 1 * s).toFixed(1)} ${cx} ${(cy + 11 * s).toFixed(1)} Z`
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className || undefined}
    />
  )
}

function MusicNote({ x, y, color = '#285bcc', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <ellipse cx={x} cy={y} rx="4.5" ry="3.4" transform={`rotate(-20 ${x} ${y})`} fill={color} />
      <path d={`M ${x + 3.6} ${y - 1} L ${x + 3.6} ${y - 14} Q ${x + 10} ${y - 12} ${x + 11} ${y - 6}`} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + r * 0.02} L ${cx - r * 0.1} ${cy + r * 0.34} L ${cx + r * 0.46} ${cy - r * 0.32}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function CrossBadge({ cx, cy, r = 13, fill = '#ef4444' }) {
  const k = r * 0.34
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d={`M ${cx - k} ${cy - k} L ${cx + k} ${cy + k} M ${cx + k} ${cy - k} L ${cx - k} ${cy + k}`}
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </g>
  )
}

function ExclaimMark({ cx, cy, color = '#ef4444', scale = 1 }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <line x1="0" y1="-10" x2="0" y2="2" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="0" cy="8" r="2.1" fill={color} />
    </g>
  )
}

/* Expressive modular head + hair helper for consistent Artico character anatomy */
function CharacterHead({
  cx,
  cy,
  r = 21,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  hairStyle = 'parted',
  eyes = 'happy',
  brows = 'neutral',
  mouth = 'smile',
  blush = false,
  facing = 1,
}) {
  const f = facing
  return (
    <g>
      {/* Back hair for long/bun styles */}
      {hairStyle === 'long' && (
        <path
          d={`M ${cx - r * 1.04} ${cy - 4} C ${cx - r * 1.32} ${cy + r * 0.45} ${cx - r * 1.38} ${cy + r * 1.18} ${cx - r * 1.14} ${cy + r * 1.48} Q ${cx - r * 0.65} ${cy + r * 1.54} ${cx - r * 0.32} ${cy + r * 1.12} L ${cx + r * 0.32} ${cy + r * 1.12} Q ${cx + r * 0.65} ${cy + r * 1.54} ${cx + r * 1.14} ${cy + r * 1.48} C ${cx + r * 1.38} ${cy + r * 1.18} ${cx + r * 1.32} ${cy + r * 0.45} ${cx + r * 1.04} ${cy - 4} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {hairStyle === 'bun' && (
        <circle cx={cx - f * r * 0.65} cy={cy - r * 0.95} r={r * 0.42} fill={hair} {...ST} />
      )}

      {/* Ears */}
      <circle cx={cx - r * 0.96} cy={cy + 2} r={r * 0.24} fill={skin} {...ST} />
      <circle cx={cx + r * 0.96} cy={cy + 2} r={r * 0.24} fill={skin} {...ST} />

      {/* Face base */}
      <circle cx={cx} cy={cy} r={r} fill={skin} {...ST} />

      {/* Hair top */}
      {hairStyle === 'parted' && (
        <path
          d={`M ${cx - r} ${cy - 2} C ${cx - r} ${cy - r * 1.28} ${cx + r} ${cy - r * 1.28} ${cx + r} ${cy - 2} C ${cx + r * 0.55} ${cy - r * 0.55} ${cx - r * 0.15} ${cy - r * 0.35} ${cx - r * 0.55} ${cy - r * 0.72} C ${cx - r * 0.72} ${cy - r * 0.4} ${cx - r * 0.9} ${cy - r * 0.2} ${cx - r} ${cy - 2} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {(hairStyle === 'long' || hairStyle === 'bun') && (
        <path
          d={`M ${cx - r} ${cy - 1} C ${cx - r * 1.02} ${cy - r * 1.26} ${cx + r * 1.02} ${cy - r * 1.26} ${cx + r} ${cy - 1} Q ${cx + r * 0.3} ${cy - r * 0.72} ${cx - r * 0.18} ${cy - r * 0.52} Q ${cx - r * 0.65} ${cy - r * 0.45} ${cx - r} ${cy - 1} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {hairStyle === 'curly' && (
        <path
          d={`M ${cx - r * 1.02} ${cy - 2} A ${r * 0.42} ${r * 0.42} 0 0 1 ${cx - r * 0.45} ${cy - r * 0.95} A ${r * 0.48} ${r * 0.48} 0 0 1 ${cx + r * 0.45} ${cy - r * 0.95} A ${r * 0.42} ${r * 0.42} 0 0 1 ${cx + r * 1.02} ${cy - 2} Q ${cx} ${cy - r * 0.55} ${cx - r * 1.02} ${cy - 2} Z`}
          fill={hair}
          {...ST}
        />
      )}
      {hairStyle === 'spiky' && (
        <path
          d={`M ${cx - r} ${cy - 3} L ${cx - r * 0.78} ${cy - r * 1.08} L ${cx - r * 0.35} ${cy - r * 0.85} L ${cx} ${cy - r * 1.26} L ${cx + r * 0.38} ${cy - r * 0.85} L ${cx + r * 0.82} ${cy - r * 1.08} L ${cx + r} ${cy - 3} Q ${cx} ${cy - r * 0.58} ${cx - r} ${cy - 3} Z`}
          fill={hair}
          {...ST}
        />
      )}

      {/* Blush */}
      {blush && (
        <g opacity="0.68">
          <ellipse cx={cx - r * 0.52} cy={cy + r * 0.24} rx={r * 0.22} ry={r * 0.12} fill="#fb7185" />
          <ellipse cx={cx + r * 0.52} cy={cy + r * 0.24} rx={r * 0.22} ry={r * 0.12} fill="#fb7185" />
        </g>
      )}

      {/* Eyebrows */}
      {brows === 'neutral' && (
        <g stroke="#1e2f47" strokeWidth="2" strokeLinecap="round">
          <path d={`M ${cx - r * 0.54} ${cy - r * 0.26} Q ${cx - r * 0.35} ${cy - r * 0.36} ${cx - r * 0.18} ${cy - r * 0.26}`} fill="none" />
          <path d={`M ${cx + r * 0.18} ${cy - r * 0.26} Q ${cx + r * 0.35} ${cy - r * 0.36} ${cx + r * 0.54} ${cy - r * 0.26}`} fill="none" />
        </g>
      )}
      {brows === 'angry' && (
        <g stroke="#1e2f47" strokeWidth="2.3" strokeLinecap="round">
          <line x1={cx - r * 0.56} y1={cy - r * 0.36} x2={cx - r * 0.16} y2={cy - r * 0.18} />
          <line x1={cx + r * 0.56} y1={cy - r * 0.36} x2={cx + r * 0.16} y2={cy - r * 0.18} />
        </g>
      )}
      {brows === 'worried' && (
        <g stroke="#1e2f47" strokeWidth="2" strokeLinecap="round">
          <line x1={cx - r * 0.56} y1={cy - r * 0.18} x2={cx - r * 0.18} y2={cy - r * 0.34} />
          <line x1={cx + r * 0.56} y1={cy - r * 0.18} x2={cx + r * 0.18} y2={cy - r * 0.34} />
        </g>
      )}
      {brows === 'stern' && (
        <g stroke="#1e2f47" strokeWidth="2.3" strokeLinecap="round">
          <line x1={cx - r * 0.55} y1={cy - r * 0.24} x2={cx - r * 0.16} y2={cy - r * 0.22} />
          <line x1={cx + r * 0.16} y1={cy - r * 0.22} x2={cx + r * 0.55} y2={cy - r * 0.24} />
        </g>
      )}
      {brows === 'raised' && (
        <g stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" fill="none">
          <path d={`M ${cx - r * 0.55} ${cy - r * 0.22} Q ${cx - r * 0.36} ${cy - r * 0.32} ${cx - r * 0.18} ${cy - r * 0.22}`} />
          <path d={`M ${cx + r * 0.18} ${cy - r * 0.32} Q ${cx + r * 0.36} ${cy - r * 0.48} ${cx + r * 0.56} ${cy - r * 0.3}`} />
        </g>
      )}

      {/* Eyes */}
      {eyes === 'open' && (
        <g>
          <circle cx={cx - r * 0.35 + f * 1.2} cy={cy - r * 0.04} r={r * 0.12} fill="#1e2f47" />
          <circle cx={cx + r * 0.35 + f * 1.2} cy={cy - r * 0.04} r={r * 0.12} fill="#1e2f47" />
          <circle cx={cx - r * 0.32 + f * 1.2} cy={cy - r * 0.08} r={r * 0.045} fill="#ffffff" />
          <circle cx={cx + r * 0.38 + f * 1.2} cy={cy - r * 0.08} r={r * 0.045} fill="#ffffff" />
        </g>
      )}
      {eyes === 'happy' && (
        <g stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d={`M ${cx - r * 0.5} ${cy} Q ${cx - r * 0.35} ${cy - r * 0.18} ${cx - r * 0.2} ${cy}`} />
          <path d={`M ${cx + r * 0.2} ${cy} Q ${cx + r * 0.35} ${cy - r * 0.18} ${cx + r * 0.5} ${cy}`} />
        </g>
      )}
      {eyes === 'closed' && (
        <g stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" fill="none">
          <path d={`M ${cx - r * 0.5} ${cy - r * 0.04} Q ${cx - r * 0.35} ${cy + r * 0.1} ${cx - r * 0.2} ${cy - r * 0.04}`} />
          <path d={`M ${cx + r * 0.2} ${cy - r * 0.04} Q ${cx + r * 0.35} ${cy + r * 0.1} ${cx + r * 0.5} ${cy - r * 0.04}`} />
        </g>
      )}
      {eyes === 'wink' && (
        <g>
          <circle cx={cx - r * 0.35} cy={cy - r * 0.04} r={r * 0.12} fill="#1e2f47" />
          <circle cx={cx - r * 0.32} cy={cy - r * 0.08} r={r * 0.045} fill="#ffffff" />
          <path d={`M ${cx + r * 0.2} ${cy} Q ${cx + r * 0.36} ${cy - r * 0.18} ${cx + r * 0.52} ${cy}`} stroke="#1e2f47" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </g>
      )}
      {eyes === 'wide' && (
        <g>
          <circle cx={cx - r * 0.35} cy={cy - r * 0.04} r={r * 0.2} fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
          <circle cx={cx + r * 0.35} cy={cy - r * 0.04} r={r * 0.2} fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
          <circle cx={cx - r * 0.35 + f * 1.4} cy={cy - r * 0.04} r={r * 0.09} fill="#1e2f47" />
          <circle cx={cx + r * 0.35 + f * 1.4} cy={cy - r * 0.04} r={r * 0.09} fill="#1e2f47" />
        </g>
      )}
      {eyes === 'sleepy' && (
        <g>
          <line x1={cx - r * 0.5} y1={cy - r * 0.04} x2={cx - r * 0.2} y2={cy - r * 0.04} stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
          <line x1={cx + r * 0.2} y1={cy - r * 0.04} x2={cx + r * 0.5} y2={cy - r * 0.04} stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M ${cx - r * 0.46} ${cy - r * 0.04} A ${r * 0.11} ${r * 0.1} 0 0 0 ${cx - r * 0.24} ${cy - r * 0.04}`} fill="#1e2f47" />
          <path d={`M ${cx + r * 0.24} ${cy - r * 0.04} A ${r * 0.11} ${r * 0.1} 0 0 0 ${cx + r * 0.46} ${cy - r * 0.04}`} fill="#1e2f47" />
        </g>
      )}

      {/* Mouth */}
      {mouth === 'smile' && (
        <path
          d={`M ${cx - r * 0.32} ${cy + r * 0.32} Q ${cx} ${cy + r * 0.56} ${cx + r * 0.32} ${cy + r * 0.32}`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {mouth === 'grin' && (
        <path
          d={`M ${cx - r * 0.38} ${cy + r * 0.26} Q ${cx} ${cy + r * 0.68} ${cx + r * 0.38} ${cy + r * 0.26} Z`}
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {mouth === 'laugh' && (
        <g>
          <path
            d={`M ${cx - r * 0.42} ${cy + r * 0.24} C ${cx - r * 0.38} ${cy + r * 0.72} ${cx + r * 0.38} ${cy + r * 0.72} ${cx + r * 0.42} ${cy + r * 0.24} Z`}
            fill="#be123c"
            stroke="#1e2f47"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d={`M ${cx - r * 0.22} ${cy + r * 0.52} Q ${cx} ${cy + r * 0.38} ${cx + r * 0.22} ${cy + r * 0.52}`} fill="#fb7185" />
        </g>
      )}
      {mouth === 'frown' && (
        <path
          d={`M ${cx - r * 0.3} ${cy + r * 0.48} Q ${cx} ${cy + r * 0.28} ${cx + r * 0.3} ${cy + r * 0.48}`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {mouth === 'flat' && (
        <line
          x1={cx - r * 0.28}
          y1={cy + r * 0.38}
          x2={cx + r * 0.28}
          y2={cy + r * 0.38}
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {mouth === 'open' && (
        <ellipse cx={cx + f * 2} cy={cy + r * 0.38} rx={r * 0.2} ry={r * 0.24} fill="#be123c" stroke="#1e2f47" strokeWidth="2" />
      )}
      {mouth === 'wavy' && (
        <path
          d={`M ${cx - r * 0.34} ${cy + r * 0.4} Q ${cx - r * 0.17} ${cy + r * 0.28} ${cx} ${cy + r * 0.4} T ${cx + r * 0.34} ${cy + r * 0.4}`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}
      {mouth === 'smirk' && (
        <path
          d={`M ${cx - r * 0.24} ${cy + r * 0.4} Q ${cx + r * 0.1} ${cy + r * 0.42} ${cx + r * 0.34} ${cy + r * 0.24}`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {mouth === 'tongue' && (
        <g>
          <path d={`M ${cx - r * 0.34} ${cy + r * 0.28} Q ${cx} ${cy + r * 0.48} ${cx + r * 0.34} ${cy + r * 0.28}`} fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M ${cx - r * 0.14} ${cy + r * 0.36} L ${cx - r * 0.14} ${cy + r * 0.58} A ${r * 0.16} ${r * 0.16} 0 0 0 ${cx + r * 0.18} ${cy + r * 0.58} L ${cx + r * 0.18} ${cy + r * 0.36} Z`} fill="#fb7185" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Social style and communication
     ======================================================================== */

  approachable: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Warm welcoming aura rings */}
      <circle cx="192" cy="96" r="52" fill="#bbf7d0" opacity="0.48" className="vv-box vv-anim-pulse-ring" />
      <circle cx="192" cy="96" r="42" fill="#dcfce7" stroke="#86efac" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Stepping path + welcoming forward arrow from visitor */}
      <path d="M 48 156 Q 104 156 144 150" stroke="#86efac" strokeWidth="10" strokeLinecap="round" />
      <DirectionArrow x1={74} y1={108} x2={132} y2={108} color="#16a34a" width={3.6} head={9} className="vv-anim-slide-right" />

      {/* Smaller approaching person on left */}
      <circle cx="56" cy="92" r="13" fill="#93c5fd" {...ST} />
      <path d="M 38 148 C 38 122 46 112 56 112 C 66 112 74 122 74 148 Z" fill="#60a5fa" {...ST} />

      {/* Focal approachable host with wide open arms */}
      <rect x="186" y="88" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 156 158 C 156 120 170 102 192 102 C 214 102 228 120 228 158 Z" fill="#16a34a" {...ST} />
      {/* Open welcoming arms */}
      <path d="M 162 114 Q 138 106 130 92" stroke="#1e2f47" strokeWidth="15.5" strokeLinecap="round" fill="none" />
      <path d="M 162 114 Q 138 106 130 92" stroke="#16a34a" strokeWidth="10.5" strokeLinecap="round" fill="none" />
      <circle cx="128" cy="90" r="6.5" fill="#fbd3b4" {...ST} />
      <path d="M 222 114 Q 246 106 254 92" stroke="#1e2f47" strokeWidth="15.5" strokeLinecap="round" fill="none" />
      <path d="M 222 114 Q 246 106 254 92" stroke="#16a34a" strokeWidth="10.5" strokeLinecap="round" fill="none" />
      <circle cx="256" cy="90" r="6.5" fill="#fbd3b4" {...ST} />

      <CharacterHead cx={192} cy={68} r={22} hair="#78350f" hairStyle="curly" eyes="happy" mouth="grin" blush />
      {/* Friendly open speech greeting */}
      <g className="vv-box vv-anim-float">
        <rect x="224" y="26" width="44" height="28" rx="10" fill="#ffffff" {...ST} />
        <path d="M 230 54 L 222 62 L 238 54" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <HeartShape cx={246} cy={40} size={8} fill="#fb7185" strokeWidth={1.8} />
      </g>
    </VocabSvgCanvas>
  ),

  unapproachable: () => (
    <VocabSvgCanvas bg="#eef2f9">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Cold barrier wall / velvet rope */}
      <line x1="126" y1="98" x2="126" y2="162" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <circle cx="126" cy="94" r="6" fill="#f59e0b" {...ST} />
      <rect x="114" y="158" width="24" height="7" rx="3" fill="#475569" {...ST_THIN} />

      {/* Deflected arrow bouncing back on left */}
      <DirectionArrow x1={108} y1={112} x2={68} y2={112} color="#ef4444" width={3.4} head={9} className="vv-anim-slide-left" />
      <circle cx="48" cy="98" r="12" fill="#cbd5e1" {...ST} />
      <path d="M 32 148 C 32 124 39 116 48 116 C 57 116 64 124 64 148 Z" fill="#94a3b8" {...ST} />

      {/* Stop / keep-out shield */}
      <CrossBadge cx={126} cy={64} r={14} fill="#ef4444" />

      {/* Stern unapproachable figure with tightly crossed arms */}
      <circle cx="204" cy="96" r="50" fill="#cbd5e1" opacity="0.35" />
      <rect x="198" y="88" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 168 158 C 168 120 182 102 204 102 C 226 102 240 120 240 158 Z" fill="#334155" {...ST} />
      {/* Crossed arms */}
      <path d="M 174 126 L 232 132" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
      <path d="M 234 124 L 176 134" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
      <path d="M 174 122 L 234 136" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      <CharacterHead cx={204} cy={68} r={22} hair="#0f172a" hairStyle="parted" eyes="open" brows="angry" mouth="frown" facing={-1} />
      {/* Spiky cold aura marks */}
      <path d="M 240 42 L 250 34 M 246 54 L 258 52" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  assertive: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Confident speaker on left stating clear boundary/point */}
      <rect x="86" y="92" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 56 160 C 56 122 70 104 92 104 C 114 104 128 122 128 160 Z" fill="#285bcc" {...ST} />
      {/* White crisp collar */}
      <polygon points="82,104 92,118 102,104" fill="#ffffff" {...ST_THIN} />
      {/* Steady forward gesture arm */}
      <path d="M 118 122 L 154 112" stroke="#1e2f47" strokeWidth="15.5" strokeLinecap="round" />
      <path d="M 118 122 L 154 112" stroke="#285bcc" strokeWidth="10.5" strokeLinecap="round" />
      <circle cx="158" cy="110" r="6.5" fill="#fbd3b4" {...ST} />
      {/* Raised index finger */}
      <line x1="161" y1="108" x2="161" y2="96" stroke="#1e2f47" strokeWidth="8.2" strokeLinecap="round" />
      <line x1="161" y1="108" x2="161" y2="96" stroke="#fbd3b4" strokeWidth="4.2" strokeLinecap="round" />

      <CharacterHead cx={92} cy={70} r={22} hair="#1e2f47" hairStyle="bun" eyes="open" brows="stern" mouth="smile" facing={1} />

      {/* Clear structured speech card + firm horizontal arrow */}
      <g className="vv-box vv-anim-float">
        <rect x="150" y="34" width="118" height="54" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
        <path d="M 150 64 L 134 72 L 150 76" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="174" cy="61" r="13" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <ExclaimMark cx={174} cy={61} color="#285bcc" scale={0.95} />
        <line x1="198" y1="53" x2="250" y2="53" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="198" y1="68" x2="238" y2="68" stroke="#60a5fa" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={174} y1={124} x2={248} y2={124} color="#285bcc" width={3.6} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  friendly: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={106} ry={9} />
      {/* Left cheerful friend waving */}
      <rect x="88" y="96" width="12" height="12" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 60 160 C 60 126 74 108 94 108 C 114 108 128 126 128 160 Z" fill="#f59e0b" {...ST} />
      {/* Waving hand */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '120px 120px' }}>
        <path d="M 120 120 L 138 92" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
        <circle cx="140" cy="88" r="7" fill="#fbd3b4" {...ST} />
      </g>
      <CharacterHead cx={94} cy={74} r={21} hair="#7c2d12" hairStyle="curly" eyes="happy" mouth="grin" blush />

      {/* Right friend smiling warmly back */}
      <rect x="204" y="96" width="12" height="12" rx="4" fill="#dfa378" {...ST} />
      <path d="M 176 160 C 176 126 190 108 210 108 C 230 108 244 126 244 160 Z" fill="#0d9488" {...ST} />
      <path d="M 184 122 L 164 102" stroke="#0d9488" strokeWidth="10" strokeLinecap="round" />
      <circle cx="162" cy="99" r="7" fill="#dfa378" {...ST} />
      <CharacterHead cx={210} cy={74} r={21} skin="#dfa378" hair="#1e2f47" hairStyle="parted" eyes="happy" mouth="smile" blush />

      {/* Warm friendship heart + sparkles between them */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="46" r="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
        <HeartShape cx={152} cy={47} size={11} fill="#fb7185" />
      </g>
      <StarFourPoint cx={118} cy={34} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={186} cy={34} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  unfriendly: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Friendly greeter on left being snubbed */}
      <circle cx="72" cy="82" r="18" fill="#fbd3b4" {...ST} />
      <path d="M 54 80 C 54 58 90 58 90 80 Q 72 70 54 80 Z" fill="#92400e" {...ST} />
      <circle cx="67" cy="82" r="2.2" fill="#1e2f47" />
      <circle cx="79" cy="82" r="2.2" fill="#1e2f47" />
      <path d="M 68 91 Q 73 87 78 91" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 46 158 C 46 126 58 108 72 108 C 86 108 98 126 98 158 Z" fill="#60a5fa" {...ST} />
      {/* Ignored wave */}
      <path d="M 92 122 L 114 104" stroke="#60a5fa" strokeWidth="9" strokeLinecap="round" />
      <circle cx="116" cy="102" r="5.5" fill="#fbd3b4" {...ST} />

      {/* Dashed cold wall divider */}
      <line x1="142" y1="36" x2="142" y2="156" stroke="#94a3b8" strokeWidth="2.6" strokeDasharray="6 5" />

      {/* Focal unfriendly person turning cold shoulder away with closed crossed arms */}
      <rect x="206" y="92" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 176 160 C 176 122 190 104 212 104 C 234 104 248 122 248 160 Z" fill="#475569" {...ST} />
      <path d="M 184 134 L 240 128" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
      <path d="M 184 134 L 240 128" stroke="#334155" strokeWidth="9.5" strokeLinecap="round" />
      <CharacterHead cx={212} cy={70} r={22} hair="#1e293b" hairStyle="parted" eyes="open" brows="angry" mouth="frown" facing={1} />

      {/* Dark spiky rebuff bubble cleanly clear of face */}
      <g className="vv-box vv-anim-shiver" transform="translate(-14, -10)">
        <polygon
          points="156,46 166,34 176,42 188,30 194,44 206,40 198,54 208,64 192,64 186,76 176,64 160,68 166,54"
          fill="#334155"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="175" y1="52" x2="189" y2="52" stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  funny: (uid) => (
    <VocabSvgCanvas bg="#fefce8">
      <defs>
        <linearGradient id={`${uid}-spot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* Stage spotlight cone */}
      <polygon points="116,0 188,0 236,176 68,176" fill={`url(#${uid}-spot)`} />
      <GroundShadow cx={152} cy={168} rx={96} ry={9} />

      {/* Comedian character at stand-up mic */}
      <rect x="136" y="96" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 106 162 C 106 124 120 106 142 106 C 164 106 178 124 178 162 Z" fill="#7c3aed" {...ST} />
      {/* Playful red bow tie */}
      <polygon points="142,112 130,105 130,119" fill="#ef4444" {...ST_THIN} />
      <polygon points="142,112 154,105 154,119" fill="#ef4444" {...ST_THIN} />
      <circle cx="142" cy="112" r="3.5" fill="#fbbf24" {...ST_THIN} />

      <CharacterHead cx={142} cy={72} r={22} hair="#b45309" hairStyle="spiky" eyes="wink" mouth="laugh" blush />

      {/* Classic stand-up microphone */}
      <line x1="196" y1="98" x2="196" y2="164" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1="180" y1="164" x2="212" y2="164" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <g transform="rotate(-18 194 90)">
        <rect x="188" y="84" width="12" height="18" rx="5" fill="#475569" {...ST} />
        <circle cx="194" cy="80" r="9" fill="#94a3b8" {...ST} />
      </g>

      {/* Joyful laughter bursts & bouncing comedy sparks */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 218 52 Q 238 38 256 52 Q 246 74 224 68 Z" fill="#fbbf24" {...ST} />
        <path d="M 230 55 Q 238 63 246 55" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="70" cy="60" r="16" fill="#fb7185" {...ST} />
        <path d="M 63 58 Q 70 68 77 58 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      <StarFourPoint cx={248} cy={92} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={66} cy={98} r={7} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  outgoing: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Open doorway frame on left that character steps energetically out of */}
      <rect x="28" y="28" width="58" height="134" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="28,28 54,18 54,152 28,162" fill="#285bcc" {...ST} />

      {/* Outward social energy arrows */}
      <DirectionArrow x1={146} y1={68} x2={198} y2={48} color="#f97316" width={3.2} head={8} className="vv-anim-slide-right" />
      <DirectionArrow x1={154} y1={98} x2={206} y2={98} color="#285bcc" width={3.2} head={8} className="vv-anim-slide-right" />
      <DirectionArrow x1={146} y1={128} x2={198} y2={146} color="#16a34a" width={3.2} head={8} className="vv-anim-slide-right" />

      {/* Energetic outgoing character striding into social group */}
      <g className="vv-box vv-anim-bounce">
        <rect x="108" y="92" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
        <path d="M 80 158 C 80 122 94 104 114 104 C 134 104 148 122 148 158 Z" fill="#f97316" {...ST} />
        <path d="M 138 114 L 166 90" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
        <circle cx="168" cy="88" r="6.5" fill="#fbd3b4" {...ST} />
        <CharacterHead cx={114} cy={70} r={21} hair="#1e2f47" hairStyle="spiky" eyes="happy" mouth="grin" blush />
      </g>

      {/* Three social friends circle on right */}
      {[
        [236, 46, '#ec4899', '#fbcfe8'],
        [254, 98, '#3b82f6', '#dbeafe'],
        [236, 148, '#10b981', '#d1fae5'],
      ].map(([cx, cy, rim, bg], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="20" fill={bg} stroke={rim} strokeWidth="2.6" />
          <circle cx={cx} cy={cy - 4} r="7" fill={rim} />
          <path d={`M ${cx - 11} ${cy + 13} A 11 9 0 0 1 ${cx + 11} ${cy + 13}`} fill={rim} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  shy: () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={148} cy={168} rx={86} ry={8} />
      {/* Bashful character peeking out from behind a tall vertical curtain/wall */}
      <g className="vv-box vv-anim-wave">
        <path d="M 132 160 C 132 124 146 106 168 106 C 190 106 204 124 204 160 Z" fill="#a78bfa" {...ST} />
        <CharacterHead cx={168} cy={74} r={22} hair="#4c1d95" hairStyle="long" eyes="open" brows="worried" mouth="wavy" blush facing={-1} />
        {/* Extra rosy shy blush */}
        <ellipse cx="155" cy="81" rx="6" ry="3.5" fill="#f43f5e" opacity="0.65" />
        <ellipse cx="181" cy="81" rx="6" ry="3.5" fill="#f43f5e" opacity="0.65" />
        {/* Connected arm reaching forward to hold curtain edge */}
        <path d="M 178 130 Q 168 124 152 120" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M 178 130 Q 168 124 152 120" stroke="#8b5cf6" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Foreground wall / soft curtain hiding left half of character */}
      <rect x="44" y="18" width="108" height="156" rx="8" fill="#fbcfe8" {...ST} />
      <line x1="72" y1="18" x2="72" y2="174" stroke="#f472b6" strokeWidth="2" />
      <line x1="102" y1="18" x2="102" y2="174" stroke="#f472b6" strokeWidth="2" />
      <line x1="132" y1="18" x2="132" y2="174" stroke="#f472b6" strokeWidth="2" />
      {/* Fingers gripping edge of curtain */}
      <ellipse cx="152" cy="116" rx="5.5" ry="3.6" fill="#fbd3b4" {...ST_THIN} />
      <ellipse cx="152" cy="124" rx="5.5" ry="3.6" fill="#fbd3b4" {...ST_THIN} />

      {/* Tiny bashful ellipses bubble */}
      <circle cx="218" cy="54" r="14" fill="#ffffff" {...ST_THIN} />
      <circle cx="212" cy="54" r="2" fill="#94a3b8" />
      <circle cx="218" cy="54" r="2" fill="#94a3b8" />
      <circle cx="224" cy="54" r="2" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  silly: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Confetti squiggles */}
      <path d="M 56 54 Q 66 42 76 54 T 96 54" stroke="#ec4899" strokeWidth="3.2" strokeLinecap="round" fill="none" className="vv-anim-float" />
      <path d="M 212 62 Q 222 50 232 62 T 252 62" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" fill="none" className="vv-anim-float-delay" />
      <circle cx="72" cy="118" r="6" fill="#22c55e" className="vv-box vv-anim-bounce" />
      <polygon points="232,110 242,126 222,126" fill="#f97316" className="vv-box vv-anim-bounce" />

      {/* Goofy character torso in polka-dot shirt */}
      <rect x="146" y="102" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 110 166 C 110 126 126 110 152 110 C 178 110 194 126 194 166 Z" fill="#fbbf24" {...ST} />
      <circle cx="136" cy="136" r="5" fill="#ef4444" />
      <circle cx="166" cy="132" r="5" fill="#3b82f6" />
      <circle cx="150" cy="150" r="5" fill="#10b981" />

      {/* Connected curved yellow sleeves lifting waggling hands by ears */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '116px 128px' }}>
        <path d="M 118 128 Q 98 112 102 86" fill="none" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 118 128 Q 98 112 102 86" fill="none" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round" />
        <line x1="96" y1="74" x2="90" y2="63" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="96" y1="74" x2="90" y2="63" stroke="#fbd3b4" strokeWidth="3.8" strokeLinecap="round" />
        <line x1="102" y1="72" x2="100" y2="60" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="102" y1="72" x2="100" y2="60" stroke="#fbd3b4" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="102" cy="82" r="8" fill="#fbd3b4" {...ST} />
      </g>
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '188px 128px' }}>
        <path d="M 186 128 Q 206 112 202 86" fill="none" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 186 128 Q 206 112 202 86" fill="none" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round" />
        <line x1="208" y1="74" x2="214" y2="63" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="208" y1="74" x2="214" y2="63" stroke="#fbd3b4" strokeWidth="3.8" strokeLinecap="round" />
        <line x1="202" y1="72" x2="204" y2="60" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="202" y1="72" x2="204" y2="60" stroke="#fbd3b4" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="202" cy="82" r="8" fill="#fbd3b4" {...ST} />
      </g>

      {/* Goofy face with tongue out & star glasses */}
      <CharacterHead cx={152} cy={78} r={25} hair="#ea580c" hairStyle="curly" eyes="wink" mouth="tongue" blush />

      {/* Colorful propeller beanie cap */}
      <path d="M 127 68 A 25 22 0 0 1 177 68 Z" fill="#3b82f6" {...ST} />
      <path d="M 142 47 A 16 21 0 0 1 162 47 L 152 68 Z" fill="#ef4444" {...ST_THIN} />
      <line x1="152" y1="46" x2="152" y2="36" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '152px 36px' }}>
        <ellipse cx="138" cy="36" rx="13" ry="4" fill="#ec4899" {...ST_THIN} />
        <ellipse cx="166" cy="36" rx="13" ry="4" fill="#22c55e" {...ST_THIN} />
        <circle cx="152" cy="36" r="4" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  talkative: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={86} cy={168} rx={52} ry={8} />
      {/* Animated chatterbox speaker on left */}
      <rect x="76" y="100" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 46 164 C 46 126 60 110 82 110 C 104 110 118 126 118 164 Z" fill="#ec4899" {...ST} />
      <CharacterHead cx={82} cy={76} r={23} hair="#1e2f47" hairStyle="bun" eyes="open" brows="raised" mouth="open" blush facing={1} />
      {/* Sound wave arcs near mouth */}
      <path d="M 112 76 A 12 12 0 0 1 112 92" stroke="#ec4899" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M 119 71 A 18 18 0 0 1 119 97" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Cascade of 4 overlapping colorful speech bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="132" y="22" width="84" height="36" rx="12" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
        <path d="M 142 58 L 130 66 L 152 58" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="148" y1="35" x2="198" y2="35" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
        <line x1="148" y1="45" x2="184" y2="45" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <rect x="192" y="54" width="90" height="38" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
        <line x1="208" y1="68" x2="264" y2="68" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        <line x1="208" y1="79" x2="250" y2="79" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-float">
        <rect x="138" y="90" width="88" height="36" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <path d="M 148 106 L 130 100 L 148 96" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="154" y1="103" x2="208" y2="103" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <line x1="154" y1="114" x2="196" y2="114" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <rect x="188" y="128" width="86" height="34" rx="12" fill="#fce7f3" stroke="#db2777" strokeWidth="2.4" />
        <circle cx="212" cy="145" r="3.5" fill="#db2777" />
        <circle cx="231" cy="145" r="3.5" fill="#db2777" />
        <circle cx="250" cy="145" r="3.5" fill="#db2777" />
      </g>
    </VocabSvgCanvas>
  ),

  secretive: () => (
    <VocabSvgCanvas bg="#1e1b4b">
      <GroundShadow cx={152} cy={170} rx={92} ry={9} opacity={0.28} />
      {/* Mysterious character in upturned coat collar + fedora hat */}
      <path d="M 88 166 C 88 122 104 102 132 102 C 160 102 176 122 176 166 Z" fill="#334155" {...ST} />
      {/* Upturned trench collar */}
      <polygon points="104,114 114,88 132,108 150,88 160,114" fill="#475569" {...ST} />

      <CharacterHead cx={132} cy={76} r={22} hair="#0f172a" hairStyle="parted" eyes="open" brows="stern" mouth="flat" facing={1} />
      {/* Hat brim shading top of head */}
      <path d="M 108 62 Q 132 36 156 62 Z" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
      <ellipse cx="132" cy="62" rx="34" ry="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />

      {/* Hushing finger right over lips */}
      <circle cx="132" cy="100" r="7" fill="#fbd3b4" {...ST} />
      <rect x="129.5" y="79" width="5" height="18" rx="2.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Locked secret dossier / padlock on right */}
      <g className="vv-box vv-anim-float">
        <rect x="196" y="54" width="76" height="92" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" />
        <path d="M 196 68 L 226 68 L 234 54" fill="none" stroke="#d97706" strokeWidth="2.2" />
        {/* Padlock in center */}
        <path d="M 224 94 L 224 84 A 10 10 0 0 1 244 84 L 244 94" fill="none" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
        <rect x="218" y="94" width="32" height="26" rx="6" fill="#fbbf24" {...ST} />
        <circle cx="234" cy="105" r="3.5" fill="#1e2f47" />
        <line x1="234" y1="107" x2="234" y2="114" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={268} cy={42} r={6} fill="#fde68a" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Consideration and treatment of others
     ======================================================================== */

  caring: () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Caring person on left bringing warm tea & comforting blanket */}
      <rect x="92" y="96" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 64 162 C 64 126 78 108 98 108 C 118 108 132 126 132 162 Z" fill="#ec4899" {...ST} />
      <CharacterHead cx={98} cy={74} r={21} hair="#78350f" hairStyle="bun" eyes="happy" mouth="smile" blush facing={1} />

      {/* Resting person wrapped in cozy soft blanket on right */}
      <path d="M 176 162 C 176 118 192 104 216 104 C 240 104 256 118 256 162 Z" fill="#93c5fd" {...ST} />
      <path d="M 178 132 Q 216 122 254 132 L 256 162 L 176 162 Z" fill="#60a5fa" {...ST} />
      <CharacterHead cx={216} cy={80} r={19} hair="#1e2f47" hairStyle="parted" eyes="happy" mouth="smile" blush facing={-1} />

      {/* Offered warm mug with rising steam */}
      <path d="M 122 122 L 146 118" stroke="#ec4899" strokeWidth="10" strokeLinecap="round" />
      <rect x="142" y="106" width="24" height="24" rx="5" fill="#ffffff" {...ST} />
      <path d="M 166 111 A 6 6 0 0 1 166 125" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      <HeartShape cx={154} cy={118} size={5.5} fill="#fb7185" strokeWidth={1.4} />
      <path d="M 149 98 Q 146 90 151 84" stroke="#f472b6" strokeWidth="2.2" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 159 98 Q 156 90 161 84" stroke="#f472b6" strokeWidth="2.2" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />

      {/* Glowing nurturing heart overhead */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={156} cy={42} size={16} fill="#fb7185" />
      </g>
    </VocabSvgCanvas>
  ),

  considerate: () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <GroundShadow cx={156} cy={168} rx={98} ry={9} />
      {/* Raindrops falling outside umbrella */}
      <line x1="48" y1="36" x2="42" y2="52" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="78" y1="54" x2="72" y2="70" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="264" y1="42" x2="258" y2="58" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-3" />

      {/* Thoughtful person on left getting shoulder slightly wet to shelter friend */}
      <path d="M 80 164 C 80 128 92 112 110 112 C 128 112 140 128 140 164 Z" fill="#0d9488" {...ST} />
      <CharacterHead cx={110} cy={82} r={20} hair="#1e2f47" hairStyle="parted" eyes="happy" mouth="smile" blush />
      {/* Arm reaching up to tilt umbrella over smaller person */}
      <path d="M 130 124 L 154 98" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
      <circle cx="156" cy="96" r="5.5" fill="#fbd3b4" {...ST} />

      {/* Smaller friend carrying grocery bag completely dry on right */}
      <path d="M 176 164 C 176 134 188 120 202 120 C 216 120 228 134 228 164 Z" fill="#f59e0b" {...ST} />
      <CharacterHead cx={202} cy={94} r={17} skin="#dfa378" hair="#78350f" hairStyle="curly" eyes="happy" mouth="grin" blush />
      <rect x="218" y="132" width="22" height="24" rx="4" fill="#fde68a" {...ST} />

      {/* Large blue umbrella tilted generously toward the right */}
      <g transform="rotate(10 172 56)">
        <path d="M 106 58 A 68 46 0 0 1 242 58 Z" fill="#2563eb" {...ST} />
        <path d="M 140 58 A 34 44 0 0 1 208 58" fill="#3b82f6" {...ST_THIN} />
        <path d="M 174 58 L 174 106 A 7 7 0 0 1 160 106" fill="none" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  generous: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={106} ry={9} />
      {/* Warm giver on left offering big ribboned gift */}
      <path d="M 48 162 C 48 126 62 108 82 108 C 102 108 116 126 116 162 Z" fill="#16a34a" {...ST} />
      <CharacterHead cx={82} cy={74} r={21} hair="#92400e" hairStyle="curly" eyes="happy" mouth="grin" blush />
      <path d="M 106 122 L 136 116" stroke="#16a34a" strokeWidth="10" strokeLinecap="round" />

      {/* Grateful receiver on right */}
      <path d="M 192 162 C 192 126 206 108 226 108 C 246 108 260 126 260 162 Z" fill="#3b82f6" {...ST} />
      <CharacterHead cx={226} cy={74} r={21} skin="#dfa378" hair="#1e2f47" hairStyle="bun" eyes="open" mouth="smile" blush />
      <path d="M 200 124 L 176 118" stroke="#3b82f6" strokeWidth="10" strokeLinecap="round" />

      {/* Large ribbon-wrapped gift box sliding generously across */}
      <g className="vv-box vv-anim-float">
        <rect x="130" y="92" width="46" height="40" rx="6" fill="#fbbf24" {...ST} />
        <rect x="126" y="84" width="54" height="12" rx="4" fill="#f59e0b" {...ST} />
        <rect x="148" y="84" width="10" height="48" fill="#ef4444" {...ST_THIN} />
        <path d="M 153 84 C 138 68 132 82 153 84 C 174 82 168 68 153 84 Z" fill="#ef4444" {...ST} />
      </g>
      <DirectionArrow x1={126} y1={54} x2={182} y2={54} color="#16a34a" width={3.4} head={9} className="vv-anim-slide-right" />
      <StarFourPoint cx={153} cy={32} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={118} cy={42} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  selfish: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={166} rx={110} ry={9} />
      {/* Table surface */}
      <rect x="34" y="138" width="236" height="12" rx="6" fill="#b47b4c" {...ST} />

      {/* Selfish person on left hoarding huge pile of golden treats */}
      <path d="M 52 138 C 52 108 68 94 90 94 C 112 94 128 108 128 138 Z" fill="#ea580c" {...ST} />
      <CharacterHead cx={90} cy={62} r={21} hair="#1e2f47" hairStyle="spiky" eyes="open" brows="angry" mouth="smirk" facing={1} />

      {/* Giant hoarded stack of cookies & cakes pulled inward */}
      <ellipse cx="116" cy="134" rx="34" ry="7" fill="#ffffff" {...ST} />
      {[
        [104, 124], [126, 124], [114, 114], [98, 114], [128, 112], [112, 102],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <ellipse cx={cx} cy={cy} rx="13" ry="7" fill="#d97706" {...ST_THIN} />
          <circle cx={cx - 4} cy={cy - 1} r="1.6" fill="#451a03" />
          <circle cx={cx + 4} cy={cy + 1} r="1.6" fill="#451a03" />
        </g>
      ))}
      {/* Connected possessive arm sweeping from shoulder around cookie pile */}
      <path d="M 116 106 C 148 106 154 128 136 131" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" fill="none" />
      <path d="M 116 106 C 148 106 154 128 136 131" stroke="#ea580c" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="132" cy="131" r="6" fill="#fbd3b4" {...ST} />
      <DirectionArrow x1={164} y1={92} x2={128} y2={92} color="#ef4444" width={3.4} head={8} className="vv-anim-slide-left" />

      {/* Sad friend on right staring at completely empty plate */}
      <path d="M 196 138 C 196 112 208 98 226 98 C 244 98 256 112 256 138 Z" fill="#94a3b8" {...ST} />
      <CharacterHead cx={226} cy={68} r={19} hair="#78350f" hairStyle="parted" eyes="open" brows="worried" mouth="frown" facing={-1} />
      <ellipse cx="206" cy="134" rx="24" ry="6" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  insensitive: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Focal oblivious/insensitive person blaring loud noise on left */}
      <path d="M 48 162 C 48 124 64 106 86 106 C 108 106 124 124 124 162 Z" fill="#6366f1" {...ST} />
      <CharacterHead cx={86} cy={72} r={22} hair="#1e2f47" hairStyle="spiky" eyes="happy" mouth="laugh" facing={1} />
      {/* Thick ear-blocking headphones */}
      <path d="M 60 70 A 26 26 0 0 1 112 70" fill="none" stroke="#ef4444" strokeWidth="4.5" />
      <rect x="54" y="64" width="9" height="18" rx="4" fill="#ef4444" {...ST_THIN} />
      <rect x="109" y="64" width="9" height="18" rx="4" fill="#ef4444" {...ST_THIN} />

      {/* Harsh blunt speech block crashing into sad friend's heart */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="128" y="68" width="44" height="32" rx="4" fill="#cbd5e1" {...ST} />
        <line x1="138" y1="80" x2="162" y2="80" stroke="#334155" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="138" y1="90" x2="156" y2="90" stroke="#334155" strokeWidth="3.4" strokeLinecap="round" />
      </g>

      {/* Hurt friend on right shedding a tear */}
      <path d="M 192 162 C 192 126 206 108 226 108 C 246 108 260 126 260 162 Z" fill="#94a3b8" {...ST} />
      <CharacterHead cx={226} cy={76} r={21} hair="#78350f" hairStyle="long" eyes="closed" brows="worried" mouth="frown" facing={-1} />
      {/* Falling blue teardrop */}
      <path d="M 214 83 C 209 90 209 95 214 95 C 219 95 219 90 214 83 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.6" className="vv-anim-drip" />
      {/* Cracked heart */}
      <g transform="translate(188, 42)">
        <HeartShape cx={0} cy={0} size={11} fill="#fda4af" />
        <path d="M 0 -7 L -3 -1 L 3 2 L -1 9" fill="none" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  sensitive: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={168} rx={84} ry={8} />
      {/* Soft concentric empathy / sensory ripples */}
      <circle cx="144" cy="118" r="52" fill="none" stroke="#e879f9" strokeWidth="2" opacity="0.5" className="vv-box vv-anim-pulse-ring" />
      <circle cx="144" cy="118" r="36" fill="none" stroke="#f0abfc" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Deeply feeling character with gentle hands over heart */}
      <rect x="138" y="96" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 106 164 C 106 124 122 106 144 106 C 166 106 182 124 182 164 Z" fill="#a855f7" {...ST} />
      <CharacterHead cx={144} cy={72} r={22} hair="#4c1d95" hairStyle="long" eyes="open" brows="worried" mouth="smile" blush />
      {/* Glistening eye sparkle */}
      <circle cx="134" cy="73" r="1.8" fill="#bae6fd" />
      <circle cx="150" cy="73" r="1.8" fill="#bae6fd" />

      {/* Glowing sensitive heart held on chest with connected gentle forearms */}
      <path d="M 114 126 Q 116 140 134 134" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
      <path d="M 114 126 Q 116 140 134 134" fill="none" stroke="#9333ea" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 174 126 Q 172 140 154 134" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
      <path d="M 174 126 Q 172 140 154 134" fill="none" stroke="#9333ea" strokeWidth="8.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={144} cy={130} size={12} fill="#fb7185" />
      </g>
      <circle cx="134" cy="134" r="5.5" fill="#fbd3b4" {...ST} />
      <circle cx="154" cy="134" r="5.5" fill="#fbd3b4" {...ST} />

      {/* Delicate fluttering butterfly + musical note evoking deep feeling */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="216" cy="58" rx="9" ry="6" transform="rotate(-28 216 58)" fill="#f472b6" {...ST_THIN} />
        <ellipse cx="228" cy="64" rx="9" ry="6" transform="rotate(28 228 64)" fill="#c084fc" {...ST_THIN} />
        <line x1="224" y1="54" x2="220" y2="68" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <MusicNote x={76} y={66} color="#9333ea" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  kind: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={108} ry={9} />
      {/* Kind helper on left offering a warm helping hand + flower */}
      <path d="M 56 160 C 56 122 72 104 94 104 C 116 104 130 122 130 160 Z" fill="#10b981" {...ST} />
      <CharacterHead cx={94} cy={70} r={22} hair="#92400e" hairStyle="parted" eyes="happy" mouth="smile" blush />
      {/* Extended helping arm */}
      <path d="M 118 120 L 160 128" stroke="#10b981" strokeWidth="10" strokeLinecap="round" />
      <circle cx="164" cy="129" r="6.5" fill="#fbd3b4" {...ST} />

      {/* Person seated on ground reaching up gratefully */}
      <path d="M 184 162 C 184 134 196 120 214 120 C 232 120 244 134 244 162 Z" fill="#60a5fa" {...ST} />
      <CharacterHead cx={214} cy={94} r={19} skin="#dfa378" hair="#1e2f47" hairStyle="curly" eyes="open" mouth="smile" blush facing={-1} />
      <path d="M 192 132 L 168 129" stroke="#60a5fa" strokeWidth="9" strokeLinecap="round" />

      {/* Picked-up stack of books + cheerful daisy */}
      <rect x="242" y="148" width="28" height="8" rx="2" fill="#f59e0b" {...ST_THIN} />
      <rect x="244" y="140" width="26" height="8" rx="2" fill="#ef4444" {...ST_THIN} />

      <g className="vv-box vv-anim-float">
        <HeartShape cx={154} cy={52} size={13} fill="#fb7185" />
      </g>
      <StarFourPoint cx={182} cy={40} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  unkind: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={166} rx={108} ry={9} />
      {/* Focal unkind person standing coldly, refusing help & kicking book */}
      <path d="M 58 160 C 58 122 74 104 96 104 C 118 104 132 122 132 160 Z" fill="#475569" {...ST} />
      <CharacterHead cx={96} cy={70} r={22} hair="#0f172a" hairStyle="parted" eyes="open" brows="angry" mouth="smirk" facing={1} />
      {/* Hand dismissively waving away */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '118px 118px' }}>
        <path d="M 118 118 L 138 106" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 118 118 L 138 106" stroke="#475569" strokeWidth="9.5" strokeLinecap="round" />
        <circle cx="141" cy="104" r="6" fill="#fbd3b4" {...ST} />
      </g>
      <CrossBadge cx={148} cy={62} r={13} fill="#ef4444" />

      {/* Fallen person with spilled books on right */}
      <path d="M 196 162 C 196 136 208 122 226 122 C 244 122 256 136 256 162 Z" fill="#94a3b8" {...ST} />
      <CharacterHead cx={226} cy={96} r={19} skin="#fbd3b4" hair="#78350f" hairStyle="bun" eyes="closed" brows="worried" mouth="frown" facing={-1} />

      {/* Scattered spilled books on ground */}
      <rect x="148" y="150" width="26" height="8" rx="2" transform="rotate(-14 161 154)" fill="#ef4444" {...ST_THIN} />
      <rect x="174" y="154" width="24" height="8" rx="2" transform="rotate(9 186 158)" fill="#3b82f6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  mean: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={106} ry={9} />
      {/* Mean bully leaning forward aggressively on left */}
      <path d="M 46 162 C 46 122 62 102 86 102 C 110 102 126 122 126 162 Z" fill="#dc2626" {...ST} />
      <CharacterHead cx={88} cy={68} r={23} hair="#1e2f47" hairStyle="spiky" eyes="open" brows="angry" mouth="grin" facing={1} />
      {/* Pointing finger */}
      <path d="M 114 116 L 154 110" stroke="#dc2626" strokeWidth="11" strokeLinecap="round" />
      <circle cx="158" cy="109" r="6" fill="#fbd3b4" {...ST} />

      {/* Jagged spiky crimson speech burst with lightning bolt */}
      <g className="vv-box vv-anim-slide-right">
        <polygon
          points="126,46 142,30 156,42 174,26 182,42 202,36 190,54 204,68 182,68 172,82 158,68 136,74 144,56"
          fill="#fee2e2"
          stroke="#dc2626"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon points="168,38 156,54 166,54 158,68 176,50 166,50" fill="#ef4444" />
      </g>

      {/* Shrinking intimidated figure on right */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 206 162 C 206 136 218 122 234 122 C 250 122 262 136 262 162 Z" fill="#93c5fd" {...ST} />
        <CharacterHead cx={234} cy={96} r={18} hair="#78350f" hairStyle="curly" eyes="wide" brows="worried" mouth="wavy" facing={-1} />
      </g>
    </VocabSvgCanvas>
  ),

  polite: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Open glass doorway on right */}
      <rect x="200" y="24" width="66" height="142" rx="6" fill="#e0f2fe" {...ST} />
      <polygon points="200,24 228,16 228,158 200,166" fill="#bae6fd" {...ST} />
      <circle cx="222" cy="96" r="3" fill="#f59e0b" />

      {/* Courteous person bowing politely ("after you" gesture) */}
      <g transform="rotate(11 112 128)">
        <rect x="106" y="92" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
        <path d="M 78 162 C 78 122 92 104 112 104 C 132 104 146 122 146 162 Z" fill="#285bcc" {...ST} />
        <polygon points="102,104 112,122 122,104" fill="#ffffff" {...ST_THIN} />
        <line x1="112" y1="114" x2="112" y2="136" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <CharacterHead cx={112} cy={70} r={21} hair="#1e2f47" hairStyle="parted" eyes="happy" mouth="smile" blush />
      </g>

      {/* Open-palm welcoming sweep toward open door */}
      <path d="M 136 122 Q 160 128 178 120" stroke="#285bcc" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="182" cy="118" r="6.5" fill="#fbd3b4" {...ST} />
      <DirectionArrow x1={148} y1={96} x2={192} y2={96} color="#0284c7" width={3.2} head={8} className="vv-anim-slide-right" />
      <StarFourPoint cx={158} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  rude: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Two people waiting patiently in queue */}
      <circle cx="72" cy="84" r="17" fill="#cbd5e1" {...ST} />
      <path d="M 50 160 C 50 132 60 116 72 116 C 84 116 94 132 94 160 Z" fill="#94a3b8" {...ST} />

      <circle cx="228" cy="84" r="17" fill="#fbd3b4" {...ST} />
      <path d="M 206 160 C 206 132 216 116 228 116 C 240 116 250 132 250 160 Z" fill="#60a5fa" {...ST} />
      <ExclaimMark cx={252} cy={56} color="#ef4444" scale={1.1} />

      {/* Rude person shoving & cutting right into front of line */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 114 162 C 114 122 128 104 150 104 C 172 104 186 122 186 162 Z" fill="#ea580c" {...ST} />
        {/* Elbow shoving outward */}
        <path d="M 122 120 L 98 128 L 120 136" fill="none" stroke="#ea580c" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 178 120 L 200 126" stroke="#ea580c" strokeWidth="10" strokeLinecap="round" />
        <circle cx="202" cy="126" r="5.5" fill="#fbd3b4" {...ST} />
        <CharacterHead cx={150} cy={70} r={22} hair="#1e2f47" hairStyle="spiky" eyes="open" brows="angry" mouth="open" facing={1} />
      </g>
      {/* Bump impact lines */}
      <path d="M 194 106 L 206 98 M 198 114 L 210 114" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      <CrossBadge cx={150} cy={30} r={12} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  supportive: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* High podium step on right */}
      <rect x="176" y="114" width="90" height="54" rx="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <StarFourPoint cx={221} cy={141} r={10} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Climber stepping up onto high goal block */}
      <g className="vv-box vv-anim-float">
        <path d="M 182 114 C 182 86 194 72 210 72 C 226 72 238 86 238 114 Z" fill="#f59e0b" {...ST} />
        <CharacterHead cx={210} cy={48} r={18} skin="#dfa378" hair="#1e2f47" hairStyle="curly" eyes="happy" mouth="grin" blush />
      </g>

      {/* Focal supportive friend boosting & cheering from below */}
      <path d="M 68 168 C 68 128 84 110 106 110 C 128 110 144 128 144 168 Z" fill="#16a34a" {...ST} />
      <CharacterHead cx={106} cy={76} r={22} hair="#78350f" hairStyle="parted" eyes="happy" mouth="grin" blush facing={1} />
      {/* Both strong hands lifting/supporting upward */}
      <path d="M 132 122 Q 162 118 178 96" stroke="#16a34a" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="180" cy="94" r="6.5" fill="#fbd3b4" {...ST} />
      <DirectionArrow x1={154} y1={146} x2={154} y2={98} color="#16a34a" width={3.6} head={9} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Honesty, responsibility, and judgment
     ======================================================================== */

  dishonest: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={96} ry={9} />
      {/* Sly figure hiding stolen cookie jar behind back + Pinocchio nose + split mask */}
      <path d="M 102 162 C 102 122 118 104 142 104 C 166 104 182 122 182 162 Z" fill="#475569" {...ST} />
      {/* Arm hiding golden coin pouch behind back on left */}
      <path d="M 112 120 Q 82 128 86 144" stroke="#475569" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="78" cy="142" r="14" fill="#fbbf24" {...ST} />
      <circle cx="78" cy="142" r="5" fill="#f59e0b" />

      <CharacterHead cx={142} cy={70} r={22} hair="#0f172a" hairStyle="parted" eyes="open" brows="raised" mouth="smirk" facing={1} />
      {/* Growing long Pinocchio-style lie nose pointing right */}
      <g className="vv-box vv-anim-wave">
        <path d="M 158 70 L 204 70 A 4 4 0 0 1 204 78 L 158 77" fill="#fbd3b4" {...ST} />
        {/* Tiny leaf sprouting on fibbing nose */}
        <path d="M 190 70 Q 194 58 202 62 Q 198 70 190 70 Z" fill="#22c55e" {...ST_THIN} />
      </g>

      {/* Crossed badge indicating lie */}
      <CrossBadge cx={234} cy={54} r={16} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  honest: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={9} />
      {/* Upright honest person returning lost wallet with hand over heart */}
      <rect x="116" y="96" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 86 162 C 86 122 102 104 122 104 C 142 104 158 122 158 162 Z" fill="#2563eb" {...ST} />
      <CharacterHead cx={122} cy={72} r={22} hair="#78350f" hairStyle="parted" eyes="open" mouth="smile" blush />

      {/* Right hand placed sincerely over heart */}
      <path d="M 94 126 Q 104 132 118 126" stroke="#1d4ed8" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="122" cy="126" r="6.5" fill="#fbd3b4" {...ST} />

      {/* Left hand openly returning found leather wallet with cash intact */}
      <path d="M 150 122 L 182 114" stroke="#2563eb" strokeWidth="10" strokeLinecap="round" />
      <g className="vv-box vv-anim-float">
        <rect x="180" y="96" width="38" height="26" rx="5" fill="#92400e" {...ST} />
        <rect x="186" y="88" width="24" height="10" rx="2" fill="#22c55e" {...ST_THIN} />
        <circle cx="208" cy="109" r="3" fill="#fbbf24" />
      </g>

      {/* Truth shield badge */}
      <path d="M 226 36 L 266 46 L 266 72 C 266 90 246 102 246 102 C 246 102 226 90 226 72 Z" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.6" strokeLinejoin="round" />
      <CheckBadge cx={246} cy={68} r={12} fill="#16a34a" />
      <StarFourPoint cx={72} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  mature: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />
      {/* Composed adult in tailored blazer on left */}
      <rect x="94" y="94" width="12" height="14" rx="4" fill="#dfa378" {...ST} />
      <path d="M 64 164 C 64 124 78 106 100 106 C 122 106 136 124 136 164 Z" fill="#1e3a8a" {...ST} />
      <polygon points="88,106 100,130 112,106" fill="#ffffff" {...ST_THIN} />
      <CharacterHead cx={100} cy={70} r={22} skin="#dfa378" hair="#334155" hairStyle="parted" eyes="open" mouth="smile" />
      {/* Neat eyeglasses */}
      <rect x="85" y="65" width="12" height="9" rx="3" fill="none" stroke="#1e2f47" strokeWidth="1.9" />
      <rect x="103" y="65" width="12" height="9" rx="3" fill="none" stroke="#1e2f47" strokeWidth="1.9" />
      <line x1="97" y1="69" x2="103" y2="69" stroke="#1e2f47" strokeWidth="1.9" />

      {/* Full-grown fruit-bearing oak tree symbolizing maturity & growth */}
      <rect x="206" y="108" width="18" height="56" rx="4" fill="#92400e" {...ST} />
      <circle cx="192" cy="84" r="24" fill="#16a34a" {...ST} />
      <circle cx="238" cy="84" r="24" fill="#16a34a" {...ST} />
      <circle cx="215" cy="60" r="28" fill="#22c55e" {...ST} />
      {/* Ripe red apples */}
      <circle cx="194" cy="82" r="5.5" fill="#ef4444" {...ST_THIN} />
      <circle cx="222" cy="56" r="5.5" fill="#ef4444" {...ST_THIN} />
      <circle cx="236" cy="88" r="5.5" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  immature: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Grown-up throwing a childish floor tantrum */}
      <g className="vv-box vv-anim-shiver">
        {/* Seated legs kicking outward */}
        <path d="M 118 154 L 84 142" stroke="#3b82f6" strokeWidth="14" strokeLinecap="round" />
        <path d="M 166 154 L 200 142" stroke="#3b82f6" strokeWidth="14" strokeLinecap="round" />
        <ellipse cx="80" cy="138" rx="9" ry="13" fill="#ef4444" {...ST} />
        <ellipse cx="204" cy="138" rx="9" ry="13" fill="#ef4444" {...ST} />

        {/* Torso + pounding fists */}
        <path d="M 112 158 C 112 124 126 108 142 108 C 158 108 172 124 172 158 Z" fill="#f97316" {...ST} />
        <path d="M 116 120 L 96 102" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
        <path d="M 168 120 L 188 102" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
        <circle cx="94" cy="99" r="6.5" fill="#fbd3b4" {...ST} />
        <circle cx="190" cy="99" r="6.5" fill="#fbd3b4" {...ST} />

        <CharacterHead cx={142} cy={76} r={22} hair="#1e2f47" hairStyle="spiky" eyes="closed" brows="angry" mouth="laugh" />
        {/* Flying tantrum tear */}
        <circle cx="112" cy="70" r="3.5" fill="#38bdf8" />
        <circle cx="172" cy="70" r="3.5" fill="#38bdf8" />
      </g>

      {/* Toy rattle & paper airplane tossed in air */}
      <g className="vv-box vv-anim-float">
        <polygon points="222,48 268,36 244,68 238,56" fill="#ffffff" {...ST} />
      </g>
      <g transform="rotate(-30 62 66)">
        <line x1="62" y1="66" x2="62" y2="90" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" />
        <circle cx="62" cy="58" r="11" fill="#f472b6" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  organized: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Neat planner character on left holding checked clipboard */}
      <path d="M 42 162 C 42 126 56 108 76 108 C 96 108 110 126 110 162 Z" fill="#0d9488" {...ST} />
      <CharacterHead cx={76} cy={74} r={21} hair="#1e2f47" hairStyle="bun" eyes="happy" mouth="smile" />
      <rect x="92" y="106" width="32" height="42" rx="4" fill="#b47b4c" {...ST} />
      <rect x="96" y="112" width="24" height="32" rx="2" fill="#ffffff" />
      <path d="M 100 120 L 104 124 L 114 116 M 100 132 L 104 136 L 114 128" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Crisp color-coded 3-shelf filing rack on right */}
      <rect x="144" y="28" width="128" height="134" rx="10" fill="#ffffff" {...ST} />
      <line x1="144" y1="72" x2="272" y2="72" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="144" y1="116" x2="272" y2="116" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Top shelf: Blue folders */}
      {[156, 184, 212, 240].map((x) => (
        <rect key={x} x={x} y="38" width="20" height="34" rx="3" fill="#3b82f6" {...ST_THIN} />
      ))}
      {/* Middle shelf: Green labeled boxes */}
      {[156, 200, 244].map((x) => (
        <g key={x}>
          <rect x={x} y="84" width="34" height="32" rx="4" fill="#22c55e" {...ST_THIN} />
          <rect x={x + 8} y="92" width="18" height="7" rx="2" fill="#ffffff" />
        </g>
      ))}
      {/* Bottom shelf: Amber binders */}
      {[156, 184, 212, 240].map((x) => (
        <rect key={x} x={x} y="126" width="20" height="36" rx="3" fill="#f59e0b" {...ST_THIN} />
      ))}
      <StarFourPoint cx={274} cy={24} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  reasonable: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Calm rational thinker on left */}
      <path d="M 44 162 C 44 126 58 108 78 108 C 98 108 112 126 112 162 Z" fill="#2563eb" {...ST} />
      <CharacterHead cx={78} cy={74} r={21} hair="#78350f" hairStyle="parted" eyes="open" mouth="smile" />

      {/* Perfectly balanced golden scale on right */}
      <rect x="176" y="156" width="60" height="10" rx="5" fill="#d97706" {...ST} />
      <line x1="206" y1="46" x2="206" y2="156" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      <circle cx="206" cy="44" r="6" fill="#fbbf24" {...ST} />

      <g>
        {/* Horizontal level balance beam */}
        <line x1="148" y1="54" x2="264" y2="54" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        {/* Left pan: Brain/Logic lightbulb */}
        <line x1="154" y1="54" x2="142" y2="96" stroke="#64748b" strokeWidth="1.8" />
        <line x1="154" y1="54" x2="166" y2="96" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 136 96 A 18 10 0 0 0 172 96 Z" fill="#fbbf24" {...ST} />
        <circle cx="154" cy="84" r="9" fill="#fde047" {...ST_THIN} />

        {/* Right pan: Empathy heart */}
        <line x1="258" y1="54" x2="246" y2="96" stroke="#64748b" strokeWidth="1.8" />
        <line x1="258" y1="54" x2="270" y2="96" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 240 96 A 18 10 0 0 0 276 96 Z" fill="#fbbf24" {...ST} />
        <HeartShape cx={258} cy={85} size={8} fill="#fb7185" strokeWidth={1.8} />
      </g>
      <CheckBadge cx={128} cy={46} r={13} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  unreasonable: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Hot-headed unreasonable person shouting demands with steam from ears */}
      <path d="M 44 162 C 44 126 58 108 78 108 C 98 108 112 126 112 162 Z" fill="#dc2626" {...ST} />
      <CharacterHead cx={78} cy={74} r={21} hair="#1e2f47" hairStyle="spiky" eyes="wide" brows="angry" mouth="open" />
      <path d="M 46 66 Q 36 58 42 50" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 110 66 Q 120 58 114 50" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />

      {/* Wildly tipped absurd scale (giant boulder vs tiny feather) */}
      <rect x="176" y="156" width="60" height="10" rx="5" fill="#64748b" {...ST} />
      <line x1="206" y1="52" x2="206" y2="156" stroke="#475569" strokeWidth="5" strokeLinecap="round" />

      <g transform="rotate(24 206 60)">
        <line x1="146" y1="60" x2="266" y2="60" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        {/* Left side high: tiny light feather */}
        <path d="M 140 92 A 16 9 0 0 0 172 92 Z" fill="#cbd5e1" {...ST} />
        <path d="M 152 88 Q 158 72 166 78 Q 160 88 152 88 Z" fill="#38bdf8" {...ST_THIN} />
        {/* Right side crashing down: massive heavy boulder */}
        <path d="M 240 92 A 22 10 0 0 0 280 92 Z" fill="#cbd5e1" {...ST} />
        <circle cx="260" cy="74" r="19" fill="#475569" {...ST} />
      </g>
      <CrossBadge cx={130} cy={44} r={13} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  reliable: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Punctual clock dial on left right on 12:00 mark */}
      <AnalogClockDial cx={82} cy={88} r={44} hourAngle={0} minuteAngle={0} rimColor="#16a34a" sectorStart={-30} sectorEnd={0} sectorFill="rgba(22, 163, 74, 0.18)" />
      <CheckBadge cx={114} cy={52} r={12} fill="#16a34a" />

      {/* Dependable person delivering intact package right on schedule */}
      <path d="M 168 164 C 168 126 184 108 206 108 C 228 108 244 126 244 164 Z" fill="#2563eb" {...ST} />
      <CharacterHead cx={206} cy={72} r={22} skin="#dfa378" hair="#1e2f47" hairStyle="parted" eyes="happy" mouth="smile" />
      {/* Neat cap */}
      <path d="M 184 64 A 22 18 0 0 1 228 64 Z" fill="#2563eb" {...ST} />
      <line x1="180" y1="64" x2="216" y2="64" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Intact sealed parcel held steady */}
      <rect x="184" y="118" width="44" height="34" rx="5" fill="#fbbf24" {...ST} />
      <line x1="206" y1="118" x2="206" y2="152" stroke="#d97706" strokeWidth="4" />
      <StarFourPoint cx={260} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  unreliable: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Running-late red clock on left */}
      <AnalogClockDial cx={80} cy={88} r={44} hourAngle={60} minuteAngle={140} animateMinute rimColor="#ef4444" />

      {/* Symmetrical broken chain link in center */}
      <path d="M 144 78 L 136 78 A 8 8 0 0 0 136 94 L 144 94" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <path d="M 160 78 L 168 78 A 8 8 0 0 1 168 94 L 160 94" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="152" y1="70" x2="152" y2="62" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="152" y1="102" x2="152" y2="110" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Dashed empty "no-show / ghosted" person outline on right */}
      <circle cx="218" cy="72" r="22" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 5" />
      <path d="M 180 162 C 180 124 196 106 218 106 C 240 106 256 124 256 162 Z" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 5" />
      <text x="218" y="80" textAnchor="middle" fill="#ef4444" fontSize="24" fontWeight="800">?</text>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Temperament, energy, and confidence
     ======================================================================== */

  arrogant: () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />
      {/* Tall marble pedestal elevating arrogant figure above others */}
      <rect x="92" y="132" width="84" height="38" rx="4" fill="#e2e8f0" {...ST} />
      <rect x="84" y="126" width="100" height="10" rx="3" fill="#cbd5e1" {...ST} />

      {/* Pompous character looking down nose with crown + hand mirror */}
      <path d="M 102 126 C 102 96 116 82 134 82 C 152 82 166 96 166 126 Z" fill="#7c3aed" {...ST} />
      <g transform="rotate(-14 134 56)">
        <CharacterHead cx={134} cy={56} r={20} hair="#1e2f47" hairStyle="parted" eyes="closed" brows="raised" mouth="smirk" />
        {/* Self-important golden crown */}
        <polygon points="116,38 122,22 134,32 146,22 152,38" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* Connected arm & hand holding hand mirror admiring self */}
      <path d="M 156 102 Q 170 100 176 86" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 156 102 Q 170 100 176 86" fill="none" stroke="#7c3aed" strokeWidth="9" strokeLinecap="round" />
      <line x1="176" y1="88" x2="184" y2="70" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
      <circle cx="177" cy="85" r="5.5" fill="#fbd3b4" {...ST} />
      <ellipse cx="188" cy="58" rx="11" ry="15" transform="rotate(15 188 58)" fill="#bae6fd" stroke="#f59e0b" strokeWidth="3" />
      <StarFourPoint cx={188} cy={58} r={5} fill="#ffffff" className="vv-anim-twinkle" />

      {/* Smaller overlooked person below on right */}
      <circle cx="242" cy="122" r="14" fill="#cbd5e1" {...ST} />
      <path d="M 224 168 C 224 146 232 138 242 138 C 252 138 260 146 260 168 Z" fill="#94a3b8" {...ST} />
    </VocabSvgCanvas>
  ),

  brave: () => (
    <VocabSvgCanvas bg="#1e293b">
      <GroundShadow cx={152} cy={170} rx={112} ry={9} opacity={0.32} />
      {/* Fluttering heroic red cape */}
      <path
        d="M 88 104 C 54 112 38 140 30 156 C 54 152 72 158 88 148 Z"
        fill="#ef4444"
        {...ST}
        className="vv-box vv-anim-wave"
      />

      {/* Fearless hero standing firm on left */}
      <path d="M 72 164 C 72 124 86 106 106 106 C 126 106 140 124 140 164 Z" fill="#3b82f6" {...ST} />
      <CharacterHead cx={106} cy={72} r={21} hair="#92400e" hairStyle="spiky" eyes="open" brows="stern" mouth="smile" facing={1} />

      {/* Golden lion-star shield held bravely forward */}
      <path
        d="M 130 92 L 166 100 L 166 128 C 166 146 148 158 148 158 C 148 158 130 146 130 128 Z"
        fill="#fbbf24"
        {...ST}
      />
      <StarFourPoint cx={148} cy={122} r={9} fill="#ffffff" />

      {/* Towering roaring shadow dragon / flame hazard on right */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 228 164 C 194 148 192 104 214 82 C 206 98 222 102 226 78 C 232 54 252 38 262 24 C 268 48 282 72 272 110 C 282 102 284 134 260 164 Z"
          fill="#f97316"
          stroke="#ea580c"
          strokeWidth="2.4"
        />
        <path
          d="M 234 164 C 216 146 218 116 236 96 C 244 82 254 74 256 62 C 264 88 268 124 250 164 Z"
          fill="#fde047"
        />
      </g>
    </VocabSvgCanvas>
  ),

  calm: () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Gentle still water ripples */}
      <ellipse cx="152" cy="158" rx="108" ry="14" fill="#cffafe" stroke="#67e8f9" strokeWidth="2" />
      <ellipse cx="152" cy="158" rx="76" ry="9" fill="none" stroke="#22d3ee" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />

      {/* Soft halo behind serene meditator */}
      <circle cx="152" cy="84" r="52" fill="#ccfbf1" opacity="0.55" />

      {/* Lotus-seated calm person */}
      <g className="vv-box vv-anim-float">
        {/* Crossed lotus legs */}
        <ellipse cx="128" cy="148" rx="28" ry="10" fill="#0d9488" {...ST} />
        <ellipse cx="176" cy="148" rx="28" ry="10" fill="#0d9488" {...ST} />
        {/* Torso */}
        <path d="M 118 146 C 118 114 132 98 152 98 C 172 98 186 114 186 146 Z" fill="#14b8a6" {...ST} />
        {/* Connected relaxed arms & peaceful mudra hands on knees */}
        <path d="M 122 118 Q 108 128 110 140" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 122 118 Q 108 128 110 140" fill="none" stroke="#14b8a6" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 182 118 Q 196 128 194 140" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 182 118 Q 196 128 194 140" fill="none" stroke="#14b8a6" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="110" cy="140" r="6.5" fill="#fbd3b4" {...ST} />
        <circle cx="194" cy="140" r="6.5" fill="#fbd3b4" {...ST} />

        <CharacterHead cx={152} cy={66} r={22} hair="#1e2f47" hairStyle="bun" eyes="closed" mouth="smile" blush />
      </g>

      {/* Floating lotus blossoms */}
      <path d="M 56 154 Q 66 140 76 154 Z" fill="#f472b6" {...ST_THIN} />
      <path d="M 228 154 Q 238 140 248 154 Z" fill="#f472b6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  cautious: () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Deep chasm gap at bottom with narrow plank */}
      <path d="M 0 144 L 116 144 L 106 192 L 0 192 Z" fill="#94a3b8" {...ST} />
      <path d="M 196 144 L 304 144 L 304 192 L 206 192 Z" fill="#94a3b8" {...ST} />
      <rect x="104" y="140" width="104" height="8" rx="3" fill="#b47b4c" {...ST} />

      {/* Careful person testing wooden plank with one toe + safety hard hat */}
      <g className="vv-box vv-anim-wave">
        <line x1="94" y1="118" x2="90" y2="142" stroke="#1e3a8a" strokeWidth="9" strokeLinecap="round" />
        <line x1="106" y1="118" x2="128" y2="138" stroke="#1e3a8a" strokeWidth="9" strokeLinecap="round" />
        <path d="M 76 122 C 76 96 88 84 102 84 C 116 84 128 96 128 122 Z" fill="#3b82f6" {...ST} />
        <CharacterHead cx={102} cy={58} r={20} hair="#78350f" hairStyle="parted" eyes="wide" brows="worried" mouth="flat" facing={1} />
        {/* Yellow safety helmet */}
        <path d="M 80 52 A 22 19 0 0 1 124 52 Z" fill="#fbbf24" {...ST} />
        <line x1="76" y1="52" x2="128" y2="52" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        {/* Connected arm & hand holding inspecting magnifying glass */}
        <path d="M 118 100 L 132 93" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 118 100 L 132 93" fill="none" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
        <line x1="133" y1="92" x2="146" y2="85" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="133" cy="92" r="5" fill="#fbd3b4" {...ST} />
        <circle cx="156" cy="79" r="12" fill="#e0f2fe" stroke="#2563eb" strokeWidth="2.6" />
      </g>

      {/* Caution warning triangle */}
      <polygon points="236,42 266,94 206,94" fill="#fbbf24" {...ST} />
      <ExclaimMark cx={236} cy={76} color="#1e2f47" scale={1.1} />
    </VocabSvgCanvas>
  ),

  confident: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Radiant sun-burst confidence aura behind character */}
      <SunWithRays cx={152} cy={88} r={54} rayLen={12} rays={12} fill="#fef3c7" rayColor="#f59e0b" />

      {/* Power-stance character: squared shoulders, hands on hips, warm level smile */}
      <rect x="146" y="96" width="12" height="14" rx="4" fill="#dfa378" {...ST} />
      {/* Hands-on-hips arms */}
      <path d="M 118 114 L 94 134 L 116 148 M 186 114 L 210 134 L 188 148" fill="none" stroke="#1e2f47" strokeWidth="15.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 118 114 L 94 134 L 116 148 M 186 114 L 210 134 L 188 148" fill="none" stroke="#2563eb" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 114 166 C 114 124 130 106 152 106 C 174 106 190 124 190 166 Z" fill="#2563eb" {...ST} />
      {/* Star emblem on chest */}
      <StarFourPoint cx={152} cy={136} r={10} fill="#fbbf24" className="vv-anim-twinkle" />

      <CharacterHead cx={152} cy={70} r={23} skin="#dfa378" hair="#1e2f47" hairStyle="curly" eyes="open" brows="neutral" mouth="grin" />
    </VocabSvgCanvas>
  ),

  eccentric: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={168} rx={102} ry={8} />
      {/* Quirky eccentric character with asymmetrical neon hair, monocle, mismatched clothes & wheeled goldfish pet */}
      <rect x="116" y="102" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      {/* Half-striped / half-polka-dot asymmetrical jacket */}
      <path d="M 86 164 C 86 124 102 108 122 108 L 122 164 Z" fill="#8b5cf6" {...ST} />
      <path d="M 122 108 C 142 108 158 124 158 164 L 122 164 Z" fill="#14b8a6" {...ST} />
      <circle cx="104" cy="134" r="4.5" fill="#fde047" />
      <circle cx="110" cy="150" r="4.5" fill="#fb7185" />
      <line x1="128" y1="126" x2="150" y2="126" stroke="#fde047" strokeWidth="3" />
      <line x1="128" y1="142" x2="154" y2="142" stroke="#fde047" strokeWidth="3" />

      <CharacterHead cx={122} cy={78} r={22} hair="#ec4899" hairStyle="spiky" eyes="open" brows="raised" mouth="grin" />
      {/* Tall quirky top hat tilted at wild angle */}
      <g transform="rotate(-16 122 50)">
        <rect x="106" y="20" width="32" height="28" rx="4" fill="#7c3aed" {...ST} />
        <rect x="106" y="40" width="32" height="7" fill="#fbbf24" />
        <line x1="96" y1="48" x2="148" y2="48" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Golden monocle */}
      <circle cx="131" cy="77" r="7.5" fill="none" stroke="#f59e0b" strokeWidth="2.2" />

      {/* Walking a pet goldfish bowl on tiny wheels with a leash */}
      <path d="M 152 134 Q 182 146 206 136" fill="none" stroke="#ec4899" strokeWidth="2.4" strokeDasharray="4 3" />
      <g className="vv-box vv-anim-float">
        <rect x="202" y="150" width="52" height="6" rx="3" fill="#475569" {...ST_THIN} />
        <circle cx="212" cy="160" r="5" fill="#1e2f47" />
        <circle cx="244" cy="160" r="5" fill="#1e2f47" />
        <circle cx="228" cy="126" r="24" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="228" cy="110" rx="14" ry="4" fill="#ffffff" opacity="0.7" />
        {/* Little orange goldfish */}
        <ellipse cx="228" cy="130" rx="8" ry="5" fill="#f97316" />
        <polygon points="218,130 212,124 212,136" fill="#f97316" />
      </g>
      {/* Whimsical spiral */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '60px 58px' }}>
        <StarFourPoint cx={60} cy={58} r={11} fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  easygoing: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Smooth curved path casually flowing around a minor obstacle rock */}
      <path d="M 30 154 Q 94 154 134 142 Q 186 126 274 148" fill="none" stroke="#86efac" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="182" cy="154" rx="18" ry="11" fill="#94a3b8" {...ST_THIN} />

      {/* Breezy easygoing person strolling hands-in-pockets, whistling */}
      <g className="vv-box vv-anim-float">
        <path d="M 92 160 C 92 122 108 104 128 104 C 148 104 164 122 164 160 Z" fill="#38bdf8" {...ST} />
        {/* Casual hands tucked in hoodie pocket */}
        <path d="M 108 136 L 148 136 L 142 152 L 114 152 Z" fill="#0284c7" {...ST_THIN} />
        <CharacterHead cx={128} cy={70} r={22} hair="#92400e" hairStyle="curly" eyes="happy" mouth="smile" blush />
      </g>

      {/* Musical notes & soft breeze swirls */}
      <MusicNote x={174} y={58} color="#0d9488" className="vv-anim-float" />
      <MusicNote x={198} y={44} color="#2563eb" className="vv-anim-float-delay" />
      <path d="M 206 86 Q 238 78 260 88 A 7 7 0 1 1 252 76" fill="none" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  enthusiastic: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={72} ry={7} />
      {/* Firework celebration rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 88px' }}>
        {[
          [56, 44, '#ef4444'],
          [248, 44, '#3b82f6'],
          [46, 108, '#10b981'],
          [258, 108, '#ec4899'],
        ].map(([cx, cy, c], i) => (
          <StarFourPoint key={i} cx={cx} cy={cy} r={10} fill={c} />
        ))}
      </g>

      {/* Leaping super-eager character with BOTH arms raised high! */}
      <g className="vv-box vv-anim-bounce">
        {/* Raised cheering arms */}
        <path d="M 122 114 L 92 62" stroke="#f97316" strokeWidth="11" strokeLinecap="round" />
        <path d="M 182 114 L 212 62" stroke="#f97316" strokeWidth="11" strokeLinecap="round" />
        <circle cx="90" cy="58" r="7" fill="#fbd3b4" {...ST} />
        <circle cx="214" cy="58" r="7" fill="#fbd3b4" {...ST} />
        {/* Waving bright pennant flag in right hand */}
        <line x1="214" y1="58" x2="214" y2="20" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <polygon points="214,22 256,32 214,44" fill="#ef4444" {...ST_THIN} />

        <path d="M 114 158 C 114 120 130 104 152 104 C 174 104 190 120 190 158 Z" fill="#f97316" {...ST} />
        <CharacterHead cx={152} cy={72} r={22} hair="#1e2f47" hairStyle="spiky" eyes="happy" mouth="laugh" blush />
      </g>
    </VocabSvgCanvas>
  ),

  impatient: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Fast-ticking wall clock on right */}
      <AnalogClockDial cx={224} cy={86} r={46} hourAngle={90} minuteAngle={180} secondAngle={0} animateSecond rimColor="#ef4444" />

      {/* Agitated person checking wristwatch + tapping foot connected cleanly by legs */}
      {/* Planted left leg & shoe */}
      <line x1="82" y1="134" x2="80" y2="158" stroke="#1e3a8a" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="82" cy="161" rx="12" ry="6" fill="#1e2f47" />
      {/* Connected right leg + impatiently tapping shoe */}
      <line x1="108" y1="134" x2="112" y2="156" stroke="#1e3a8a" strokeWidth="10" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '110px 158px' }}>
        <ellipse cx="122" cy="158" rx="14" ry="6.5" fill="#1e2f47" />
      </g>
      <path d="M 138 148 L 146 142 M 140 156 L 150 156" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      <g className="vv-box vv-anim-shiver">
        <path d="M 60 138 C 60 108 74 92 96 92 C 118 92 132 108 132 138 Z" fill="#ea580c" {...ST} />
        {/* Arm held up staring at wristwatch */}
        <path d="M 116 112 L 144 100" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 116 112 L 144 100" stroke="#ea580c" strokeWidth="9.5" strokeLinecap="round" />
        <rect x="134" y="96" width="8" height="10" rx="2" fill="#1e2f47" />
        <circle cx="148" cy="98" r="6" fill="#fbd3b4" {...ST} />
        <CharacterHead cx={96} cy={62} r={22} hair="#1e2f47" hairStyle="parted" eyes="open" brows="angry" mouth="frown" facing={1} />
      </g>
      <ExclaimMark cx={148} cy={48} color="#ef4444" scale={1.2} />
    </VocabSvgCanvas>
  ),

  impulsive: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Discarded plan sheet flying behind on left */}
      <g transform="rotate(-18 56 84)" opacity="0.85">
        <rect x="34" y="62" width="42" height="52" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <line x1="42" y1="76" x2="68" y2="76" stroke="#cbd5e1" strokeWidth="2.4" />
        <line x1="42" y1="88" x2="64" y2="88" stroke="#cbd5e1" strokeWidth="2.4" />
      </g>

      {/* Character lunging forward on sudden lightning-bolt impulse slamming TOP of red button */}
      <g className="vv-box vv-anim-slide-right">
        <g transform="rotate(14 134 118)">
          <path d="M 98 160 C 98 122 114 104 134 104 C 154 104 170 122 170 160 Z" fill="#8b5cf6" {...ST} />
          <CharacterHead cx={134} cy={70} r={21} hair="#ea580c" hairStyle="spiky" eyes="wide" brows="raised" mouth="open" facing={1} />
        </g>
        {/* Arm arching up & pressing directly onto red button dome */}
        <path d="M 160 116 Q 198 92 228 106" fill="none" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 160 116 Q 198 92 228 106" fill="none" stroke="#8b5cf6" strokeWidth="10" strokeLinecap="round" />
        <circle cx="232" cy="108" r="7" fill="#fbd3b4" {...ST} />
      </g>

      {/* Lightning spark clearly above spiky hair */}
      <polygon points="154,6 138,26 150,26 142,42 166,20 154,20" fill="#fbbf24" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />

      {/* Giant shiny red impulse button on pedestal */}
      <rect x="210" y="122" width="58" height="44" rx="6" fill="#cbd5e1" {...ST} />
      <ellipse cx="239" cy="116" rx="24" ry="12" fill="#ef4444" {...ST} />
      <StarFourPoint cx={264} cy={88} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'laid-back': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Two wooden beach/palm posts */}
      <rect x="28" y="34" width="12" height="136" rx="5" fill="#92400e" {...ST} />
      <rect x="264" y="34" width="12" height="136" rx="5" fill="#92400e" {...ST} />
      {/* Palm fronds top left */}
      <path d="M 34 36 Q 68 20 84 42 Q 56 38 34 36 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 270 36 Q 236 20 220 42 Q 248 38 270 36 Z" fill="#16a34a" {...ST_THIN} />

      {/* Gently swaying woven hammock with cool sunglasses character */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 58px' }}>
        <line x1="40" y1="68" x2="78" y2="98" stroke="#b45309" strokeWidth="3" />
        <line x1="264" y1="68" x2="226" y2="98" stroke="#b45309" strokeWidth="3" />

        {/* Reclining relaxed person */}
        <ellipse cx="156" cy="104" rx="48" ry="16" fill="#38bdf8" {...ST} />
        <circle cx="104" cy="88" r="19" fill="#fbd3b4" {...ST} />
        {/* Cool dark sunglasses */}
        <rect x="92" y="82" width="11" height="8" rx="2" fill="#0f172a" />
        <rect x="106" y="82" width="11" height="8" rx="2" fill="#0f172a" />
        <line x1="103" y1="85" x2="106" y2="85" stroke="#0f172a" strokeWidth="2" />
        <path d="M 98 96 Q 105 102 112 96" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

        {/* Hammock curve */}
        <path d="M 76 96 C 112 146 192 146 228 96 C 192 122 112 122 76 96 Z" fill="#fbbf24" {...ST} />
      </g>
      <SunWithRays cx={236} cy={40} r={14} rayLen={6} />
    </VocabSvgCanvas>
  ),

  lazy: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Plump living-room couch */}
      <rect x="38" y="88" width="164" height="72" rx="16" fill="#64748b" {...ST} />
      <rect x="28" y="110" width="24" height="52" rx="10" fill="#475569" {...ST} />
      <rect x="188" y="110" width="24" height="52" rx="10" fill="#475569" {...ST} />

      {/* Slouching couch potato sprawled lazily */}
      <ellipse cx="128" cy="122" rx="46" ry="18" fill="#f97316" {...ST} />
      <CharacterHead cx={78} cy={102} r={20} hair="#78350f" hairStyle="spiky" eyes="sleepy" mouth="flat" />
      {/* Limp arm dangling off sofa, too lazy to reach TV remote 5px away */}
      <path d="M 104 128 Q 108 152 106 162" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" fill="none" />
      <rect x="122" y="160" width="22" height="8" rx="3" fill="#1e293b" {...ST_THIN} />

      {/* Sleepy floating bubbles (no letters!) */}
      <circle cx="96" cy="68" r="4" fill="#ffffff" {...ST_THIN} className="vv-box vv-anim-float" />
      <circle cx="110" cy="52" r="6.5" fill="#ffffff" {...ST_THIN} className="vv-box vv-anim-float-delay" />
      <circle cx="128" cy="36" r="9" fill="#ffffff" {...ST_THIN} className="vv-box vv-anim-float" />

      {/* Tall pile of neglected chores/boxes + broom on right */}
      <rect x="228" y="128" width="44" height="34" rx="4" fill="#fde68a" {...ST} />
      <rect x="232" y="98" width="36" height="30" rx="4" fill="#fca5a5" {...ST} />
      <rect x="236" y="72" width="28" height="26" rx="4" fill="#bfdbfe" {...ST} />
    </VocabSvgCanvas>
  ),

  nervous: () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={168} rx={84} ry={8} />
      {/* Crisp anxious zigzag scribble overhead */}
      <path
        d="M 122 30 Q 130 18 138 30 T 154 30 T 170 30 T 184 26"
        fill="none"
        stroke="#475569"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M 130 38 Q 140 28 150 38 T 174 36"
        fill="none"
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Shivering jittery character with connected raised arms biting nails */}
      <g className="vv-box vv-anim-shiver">
        {/* Trembling side lines */}
        <path d="M 86 84 Q 80 96 86 108 M 218 84 Q 224 96 218 108" fill="none" stroke="#6366f1" strokeWidth="2.4" strokeLinecap="round" />

        <rect x="146" y="102" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
        <path d="M 112 164 C 112 124 128 108 152 108 C 176 108 192 124 192 164 Z" fill="#6366f1" {...ST} />
        <CharacterHead cx={152} cy={78} r={24} hair="#1e2f47" hairStyle="parted" eyes="wide" brows="worried" mouth="wavy" />

        {/* Connected blue sleeves raising hands nervously to mouth */}
        <path d="M 122 132 Q 124 110 142 98" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 122 132 Q 124 110 142 98" fill="none" stroke="#4f46e5" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 182 132 Q 180 110 162 98" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 182 132 Q 180 110 162 98" fill="none" stroke="#4f46e5" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="144" cy="96" r="6" fill="#fbd3b4" {...ST} />
        <circle cx="160" cy="96" r="6" fill="#fbd3b4" {...ST} />
      </g>

      {/* Clean symmetrical dripping blue sweat drops */}
      <path d="M 114 58 C 109 65 109 71 114 71 C 119 71 119 65 114 58 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.6" className="vv-anim-drip" />
      <path d="M 192 56 C 187 63 187 69 192 69 C 197 69 197 63 192 56 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.6" className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  optimistic: (uid) => (
    <VocabSvgCanvas bg="#fefce8">
      <defs>
        <clipPath id={`${uid}-glass`}>
          <polygon points="184,56 248,56 240,156 192,156" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />

      {/* Bright sun emerging from behind cloud top-left */}
      <SunWithRays cx={76} cy={46} r={18} rayLen={8} />
      <path d="M 40 62 A 14 14 0 0 1 66 54 A 16 16 0 0 1 96 58 L 96 68 L 40 68 Z" fill="#ffffff" {...ST_THIN} />

      {/* Cheerful optimistic person looking brightly at the half-full glass */}
      <path d="M 56 164 C 56 126 72 108 92 108 C 112 108 128 126 128 164 Z" fill="#f59e0b" {...ST} />
      <CharacterHead cx={92} cy={78} r={21} hair="#78350f" hairStyle="curly" eyes="happy" mouth="grin" blush facing={1} />

      {/* Classic half-full glass highlighted positively */}
      <g clipPath={`url(#${uid}-glass)`}>
        <rect x="180" y="54" width="72" height="52" fill="#fef9c3" />
        <rect x="180" y="106" width="72" height="54" fill="#38bdf8" />
        <path d="M 180 106 Q 198 100 216 106 T 252 106" stroke="#bae6fd" strokeWidth="3" fill="none" className="vv-anim-wave" />
      </g>
      <polygon points="184,56 248,56 240,156 192,156" fill="none" stroke="#1e2f47" strokeWidth="2.8" strokeLinejoin="round" />
      <line x1="176" y1="106" x2="256" y2="106" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Upward positive arrow & plus sparkle */}
      <DirectionArrow x1={156} y1={134} x2={156} y2={76} color="#16a34a" width={3.6} head={9} className="vv-anim-slide-up" />
      <StarFourPoint cx={264} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  passionate: () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Warm glowing fire-and-heart backdrop */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 152 18 C 178 44 198 72 188 108 C 180 134 124 134 116 108 C 106 72 126 44 152 18 Z"
          fill="#fb7185"
          opacity="0.32"
        />
      </g>

      {/* Inspired passionate speaker/artist holding blazing heart to chest */}
      <rect x="146" y="98" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 110 164 C 110 124 128 106 152 106 C 176 106 194 124 194 164 Z" fill="#be123c" {...ST} />
      <CharacterHead cx={152} cy={72} r={22} hair="#1e2f47" hairStyle="long" eyes="happy" brows="raised" mouth="grin" blush />

      {/* Glowing flame + pulsing heart over chest */}
      <g className="vv-box vv-anim-flame">
        <path d="M 226 116 C 210 98 214 70 232 52 C 236 68 246 64 244 46 C 260 66 262 98 242 116 Z" fill="#f97316" {...ST} />
        <path d="M 232 114 C 224 102 226 84 236 72 C 244 84 246 102 238 114 Z" fill="#fde047" />
      </g>
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={152} cy={134} size={15} fill="#fbbf24" />
      </g>
      <StarFourPoint cx={74} cy={58} r={8} fill="#f43f5e" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'patient / patient (personality trait) (adjective)': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Calm, serene gardener waiting happily beside hourglass + growing sprout */}
      <path d="M 46 164 C 46 126 62 108 84 108 C 106 108 122 126 122 164 Z" fill="#0d9488" {...ST} />
      <CharacterHead cx={84} cy={74} r={21} hair="#78350f" hairStyle="bun" eyes="happy" mouth="smile" blush />
      {/* Calmly folded arms & hands */}
      <path d="M 56 130 Q 60 144 78 138" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
      <path d="M 56 130 Q 60 144 78 138" fill="none" stroke="#0f766e" strokeWidth="8" strokeLinecap="round" />
      <path d="M 112 130 Q 108 144 90 138" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
      <path d="M 112 130 Q 108 144 90 138" fill="none" stroke="#0f766e" strokeWidth="8" strokeLinecap="round" />
      <circle cx="80" cy="138" r="5.5" fill="#fbd3b4" {...ST} />
      <circle cx="90" cy="138" r="5.5" fill="#fbd3b4" {...ST} />

      {/* Sand hourglass steadily trickling in middle */}
      <rect x="142" y="54" width="38" height="7" rx="3" fill="#92400e" {...ST} />
      <rect x="142" y="129" width="38" height="7" rx="3" fill="#92400e" {...ST} />
      <path d="M 146 61 L 176 61 L 161 95 L 176 129 L 146 129 L 161 95 Z" fill="#e0f2fe" {...ST} />
      <polygon points="151,72 171,72 161,93" fill="#fbbf24" />
      <polygon points="149,128 173,128 161,112" fill="#fbbf24" />
      <circle cx="161" cy="99" r="2" fill="#f59e0b" className="vv-anim-drip" />

      {/* Terracotta pot with slowly sprouting green plant on right */}
      <polygon points="214,122 258,122 252,162 220,162" fill="#ea580c" {...ST} />
      <rect x="210" y="116" width="52" height="9" rx="3" fill="#c2410c" {...ST} />
      <g className="vv-box vv-anim-grow">
        <line x1="236" y1="116" x2="236" y2="82" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M 236 98 Q 216 88 220 74 Q 234 78 236 98 Z" fill="#4ade80" {...ST_THIN} />
        <path d="M 236 92 Q 256 82 252 68 Q 238 72 236 92 Z" fill="#22c55e" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  serious: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Desk surface */}
      <rect x="44" y="146" width="216" height="12" rx="5" fill="#475569" {...ST} />

      {/* Solemn, focused professional in dark suit & tie + glasses */}
      <rect x="146" y="94" width="12" height="14" rx="4" fill="#fbd3b4" {...ST} />
      <path d="M 110 146 C 110 116 126 102 152 102 C 178 102 194 116 194 146 Z" fill="#1e293b" {...ST} />
      <polygon points="140,102 152,130 164,102" fill="#ffffff" {...ST_THIN} />
      <polygon points="152,108 148,136 152,142 156,136" fill="#285bcc" />

      <CharacterHead cx={152} cy={68} r={23} hair="#0f172a" hairStyle="parted" eyes="open" brows="stern" mouth="flat" />
      {/* Rectangular serious glasses */}
      <rect x="134" y="63" width="15" height="10" rx="2" fill="#e0f2fe" fillOpacity="0.45" stroke="#1e2f47" strokeWidth="2.1" />
      <rect x="155" y="63" width="15" height="10" rx="2" fill="#e0f2fe" fillOpacity="0.45" stroke="#1e2f47" strokeWidth="2.1" />
      <line x1="149" y1="67" x2="155" y2="67" stroke="#1e2f47" strokeWidth="2.1" />

      {/* Structured report document on desk */}
      <rect x="206" y="102" width="38" height="44" rx="4" fill="#ffffff" {...ST} />
      <line x1="214" y1="114" x2="236" y2="114" stroke="#334155" strokeWidth="2.4" />
      <line x1="214" y1="124" x2="236" y2="124" stroke="#64748b" strokeWidth="2.4" />
      <line x1="214" y1="134" x2="228" y2="134" stroke="#64748b" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Ability and general description
     ======================================================================== */

  'personality traits': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Connecting wheel spokes from central human silhouette to 5 facet badges */}
      {[
        [62, 52],
        [242, 52],
        [48, 132],
        [256, 132],
        [152, 26],
      ].map(([x, y], idx) => (
        <line key={idx} x1="152" y1="104" x2={x} y2={y} stroke="#cbd5e1" strokeWidth="2.6" strokeDasharray="5 4" />
      ))}

      {/* Central human bust silhouette */}
      <circle cx="152" cy="112" r="46" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      <path d="M 118 152 C 118 126 132 114 152 114 C 172 114 186 126 186 152 Z" fill="#285bcc" {...ST} />
      <CharacterHead cx={152} cy={88} r={20} hair="#1e2f47" hairStyle="parted" eyes="happy" mouth="smile" />

      {/* 5 distinct trait facet badges orbiting the person */}
      {/* Top: Optimism/Warmth sun */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="28" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
        <circle cx="152" cy="28" r="8" fill="#fbbf24" />
      </g>
      {/* Top-Left: Kindness heart */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="62" cy="52" r="20" fill="#ffe4e6" stroke="#fb7185" strokeWidth="2.2" />
        <HeartShape cx={62} cy={53} size={9} fill="#fb7185" strokeWidth={1.8} />
      </g>
      {/* Top-Right: Energy lightning */}
      <g className="vv-box vv-anim-float">
        <circle cx="242" cy="52" r="20" fill="#fef9c3" stroke="#eab308" strokeWidth="2.2" />
        <polygon points="245,40 235,53 243,53 238,65 250,51 242,51" fill="#f59e0b" />
      </g>
      {/* Bottom-Left: Honesty shield */}
      <g className="vv-box vv-anim-float">
        <circle cx="52" cy="132" r="20" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
        <CheckBadge cx={52} cy={132} r={10} fill="#16a34a" />
      </g>
      {/* Bottom-Right: Social speech bubble */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="252" cy="132" r="20" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.2" />
        <rect x="241" y="124" width="22" height="15" rx="5" fill="#7c3aed" />
        <circle cx="248" cy="131.5" r="1.8" fill="#ffffff" />
        <circle cx="256" cy="131.5" r="1.8" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  critical: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Framed artwork / work under scrutiny on right */}
      <rect x="172" y="34" width="96" height="118" rx="8" fill="#ffffff" {...ST} />
      <rect x="184" y="46" width="72" height="64" rx="4" fill="#e2e8f0" {...ST_THIN} />
      {/* Red critique marks (X and - marks) */}
      <path d="M 196 58 L 210 72 M 210 58 L 196 72" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <circle cx="234" cy="86" r="11" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="18 5" />
      {/* Star rating row: only 2 lit, 3 gray */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={192 + i * 14} cy={128} r="4.5" fill={i < 2 ? '#f59e0b' : '#cbd5e1'} />
      ))}

      {/* Sharp-eyed critic on left holding large magnifying lens + red pen */}
      <path d="M 46 164 C 46 126 60 108 82 108 C 104 108 118 126 118 164 Z" fill="#334155" {...ST} />
      <CharacterHead cx={82} cy={74} r={22} hair="#1e2f47" hairStyle="parted" eyes="open" brows="raised" mouth="flat" facing={1} />

      {/* Connected arm & hand holding magnifying glass scanning work */}
      <g className="vv-box vv-anim-scan">
        <path d="M 104 128 L 128 110" fill="none" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 104 128 L 128 110" fill="none" stroke="#334155" strokeWidth="9.5" strokeLinecap="round" />
        <line x1="130" y1="108" x2="148" y2="92" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <circle cx="130" cy="108" r="6" fill="#fbd3b4" {...ST} />
        <circle cx="166" cy="78" r="22" fill="#bae6fd" fillOpacity="0.42" stroke="#285bcc" strokeWidth="3.6" />
      </g>
    </VocabSvgCanvas>
  ),

  intelligent: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Brilliant thinker solving complex puzzle cube on left */}
      <path d="M 52 164 C 52 126 68 108 90 108 C 112 108 128 126 128 164 Z" fill="#2563eb" {...ST} />
      <CharacterHead cx={90} cy={74} r={22} skin="#dfa378" hair="#1e2f47" hairStyle="curly" eyes="open" mouth="smile" />
      {/* Glasses */}
      <circle cx="82" cy="73" r="7" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="99" cy="73" r="7" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <line x1="89" y1="73" x2="92" y2="73" stroke="#1e2f47" strokeWidth="2" />

      {/* Glowing golden lightbulb + connected neural constellation on right */}
      <line x1="176" y1="54" x2="246" y2="42" stroke="#60a5fa" strokeWidth="2.2" />
      <line x1="176" y1="54" x2="254" y2="98" stroke="#60a5fa" strokeWidth="2.2" />
      <line x1="246" y1="42" x2="254" y2="98" stroke="#60a5fa" strokeWidth="2.2" />
      <line x1="254" y1="98" x2="210" y2="136" stroke="#60a5fa" strokeWidth="2.2" />
      <circle cx="246" cy="42" r="7" fill="#3b82f6" {...ST_THIN} />
      <circle cx="254" cy="98" r="8" fill="#8b5cf6" {...ST_THIN} />
      <circle cx="210" cy="136" r="7" fill="#0d9488" {...ST_THIN} />

      {/* Glowing idea bulb */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '182px 66px' }}>
        <circle cx="182" cy="66" r="34" fill="#fef08a" opacity="0.55" />
      </g>
      <path d="M 164 64 A 18 18 0 1 1 200 64 C 200 76 192 80 192 88 L 172 88 C 172 80 164 76 164 64 Z" fill="#fbbf24" {...ST} />
      <rect x="173" y="88" width="18" height="8" rx="3" fill="#94a3b8" {...ST_THIN} />
      <path d="M 176 68 L 182 58 L 188 68" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

      {/* Rotating precision gear */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '158px 132px' }}>
        <circle cx="158" cy="132" r="14" fill="#cbd5e1" {...ST} />
        <circle cx="158" cy="132" r="5" fill="#eff6ff" {...ST_THIN} />
      </g>
      <StarFourPoint cx={268} cy={64} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  talented: (uid) => (
    <VocabSvgCanvas bg="#1e1b4b">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {/* Golden stage spotlight */}
      <polygon points="108,0 196,0 246,184 58,184" fill={`url(#${uid}-beam)`} />
      <GroundShadow cx={152} cy={170} rx={96} ry={8} opacity={0.35} />

      {/* Virtuoso performer playing golden violin with connected arms & hands */}
      <path d="M 106 166 C 106 126 122 108 144 108 C 166 108 182 126 182 166 Z" fill="#7c3aed" {...ST} />
      {/* Left arm reaching out to support violin neck */}
      <path d="M 172 126 Q 194 120 206 96" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 172 126 Q 194 120 206 96" fill="none" stroke="#7c3aed" strokeWidth="9" strokeLinecap="round" />
      <CharacterHead cx={144} cy={74} r={22} hair="#92400e" hairStyle="long" eyes="closed" mouth="smile" blush />

      {/* Violin & connected bowing arm in graceful motion */}
      <g transform="rotate(-22 182 98)">
        <ellipse cx="176" cy="104" rx="14" ry="10" fill="#d97706" {...ST} />
        <ellipse cx="192" cy="104" rx="11" ry="8" fill="#d97706" {...ST} />
        <rect x="202" y="101" width="22" height="6" rx="2" fill="#78350f" {...ST_THIN} />
      </g>
      <circle cx="206" cy="94" r="5.5" fill="#fbd3b4" {...ST} />
      <g className="vv-box vv-anim-wave">
        <path d="M 122 134 Q 146 140 172 122" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 122 134 Q 146 140 172 122" fill="none" stroke="#6d28d9" strokeWidth="9" strokeLinecap="round" />
        <line x1="168" y1="128" x2="212" y2="74" stroke="#fef08a" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="172" cy="122" r="5.5" fill="#fbd3b4" {...ST} />
      </g>

      {/* Swirling golden musical notes & 5-star talent emblems */}
      <MusicNote x={74} y={84} color="#fbbf24" className="vv-anim-float" />
      <MusicNote x={228} y={64} color="#f472b6" className="vv-anim-float-delay" />
      <StarFourPoint cx={82} cy={42} r={10} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={36} r={11} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={244} cy={112} r={8} fill="#fde047" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
