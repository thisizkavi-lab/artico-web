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
   Lesson 68: Sickness (57 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   Zero alphabetic <text> leaks, zero em dashes, 100% unique compositions.
   ========================================================================== */

const INK = '#1e2f47'

function MedicalCross({ cx, cy, r = 14, fill = '#ef4444', stroke = INK, strokeWidth = 2.2 }) {
  const w = +(r * 0.36).toFixed(1)
  const d = [
    `M ${cx - w} ${cy - r}`,
    `L ${cx + w} ${cy - r}`,
    `L ${cx + w} ${cy - w}`,
    `L ${cx + r} ${cy - w}`,
    `L ${cx + r} ${cy + w}`,
    `L ${cx + w} ${cy + w}`,
    `L ${cx + w} ${cy + r}`,
    `L ${cx - w} ${cy + r}`,
    `L ${cx - w} ${cy + w}`,
    `L ${cx - r} ${cy + w}`,
    `L ${cx - r} ${cy - w}`,
    `L ${cx - w} ${cy - w} Z`,
  ].join(' ')
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
}

function PainPulseRings({ cx, cy, r = 16, color = '#ef4444', soft = '#fecaca' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 0.85} fill={soft} opacity="0.72" />
      <g className="vv-pivot vv-anim-pulse-ring" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="2.4" />
        <circle cx={cx} cy={cy} r={r * 1.45} fill="none" stroke={color} strokeWidth="1.6" opacity="0.6" />
      </g>
      <circle cx={cx} cy={cy} r={r * 0.38} fill={color} opacity="0.88" />
    </g>
  )
}

function LightningSpike({ x, y, rotate = 0, scale = 1, fill = '#fbbf24', stroke = '#dc2626' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 0 0 L -6 -13 L 1 -12 L -3 -24 L 8 -10 L 1 -11 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </g>
  )
}

function SweatDrop({ cx, cy, scale = 1, fill = '#38bdf8', stroke = INK, className = '' }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <g className={className ? `vv-box ${className}` : undefined}>
        <path
          d="M 0 -9 C 4 -3 6.5 1 6.5 4.5 A 6.5 6.5 0 1 1 -6.5 4.5 C -6.5 1 -4 -3 0 -9 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <circle cx="-2" cy="4" r="1.6" fill="#ffffff" opacity="0.85" />
      </g>
    </g>
  )
}

function BloodDrop({ cx, cy, scale = 1, className = '' }) {
  return (
    <SweatDrop cx={cx} cy={cy} scale={scale} fill="#dc2626" stroke="#7f1d1d" className={className} />
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Pain and general symptoms (22 terms)
     ======================================================================== */

  'ache': () => (
    <VocabSvgCanvas bg="#f6f5fc">
      <GroundShadow cx={152} cy={170} rx={76} ry={8} />
      {/* Upper torso & shoulders */}
      <path
        d="M 84 168 L 90 124 C 92 106 112 98 152 98 C 192 98 212 106 214 124 L 220 168 Z"
        fill="#dbeafe"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Neck & head */}
      <rect x="140" y="80" width="24" height="22" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="154" cy="58" r="26" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 128 54 C 128 32 180 30 180 54 C 172 44 140 44 128 54 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      {/* Furrowed tired brows & dull-pain expression */}
      <path d="M 141 54 L 149 57 M 167 54 L 159 57" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 142 62 Q 145 64 148 62 M 160 62 Q 163 64 166 62" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 147 72 Q 154 68 161 72" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Dull continuous throbbing ache on shoulder */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '108px 116px' }}>
        <circle cx="108" cy="116" r="28" fill="#c084fc" opacity="0.22" />
        <circle cx="108" cy="116" r="19" fill="#fb7185" opacity="0.38" />
      </g>
      <PainPulseRings cx={108} cy={116} r={18} color="#e11d48" soft="#fecdd3" />
      {/* Opposite arm reaching across chest to hold the aching shoulder (INK outline FIRST) */}
      <path
        d="M 212 146 C 188 150 150 142 122 124"
        fill="none"
        stroke={INK}
        strokeWidth="20.4"
        strokeLinecap="round"
      />
      <path
        d="M 212 146 C 188 150 150 142 122 124"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="15.8"
        strokeLinecap="round"
      />
      <ellipse cx="116" cy="120" rx="11" ry="8" transform="rotate(-24 116 120)" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'backache': () => (
    <VocabSvgCanvas bg="#fdf4f5">
      <GroundShadow cx={152} cy={168} rx={72} ry={8} />
      {/* Lower-back pain pulse behind lumbar curve */}
      <PainPulseRings cx={120} cy={92} r={22} color="#ef4444" soft="#fecaca" />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '120px 92px' }}>
        <LightningSpike x={96} y={76} rotate={-55} scale={0.95} />
        <LightningSpike x={106} y={62} rotate={-20} scale={1.05} />
        <LightningSpike x={92} y={98} rotate={-88} scale={0.9} />
      </g>

      {/* Legs standing slightly bent (INK outline FIRST) */}
      <path
        d="M 134 116 L 128 164 M 152 116 L 164 164"
        fill="none"
        stroke={INK}
        strokeWidth="20.4"
        strokeLinecap="round"
      />
      <path
        d="M 134 116 L 128 164 M 152 116 L 164 164"
        fill="none"
        stroke="#334155"
        strokeWidth="15.8"
        strokeLinecap="round"
      />
      <rect x="118" y="160" width="22" height="9" rx="4.5" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <rect x="156" y="160" width="22" height="9" rx="4.5" fill="#1e293b" stroke={INK} strokeWidth="2" />

      {/* Torso bent forward in pain */}
      <path
        d="M 124 114 C 118 86 144 64 182 66 C 194 67 198 84 184 94 C 164 104 150 112 148 118 Z"
        fill="#60a5fa"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Subtle lumbar vertebrae curve highlight */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={127 + i * 9}
          cy={102 - i * 6.5}
          r="2.8"
          fill={i < 3 ? '#ef4444' : '#dbeafe'}
          stroke={INK}
          strokeWidth="1.2"
        />
      ))}

      {/* Head bent forward wincing */}
      <circle cx="204" cy="64" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 188 54 C 194 38 220 42 222 58 C 212 50 198 50 188 54 Z" fill="#475569" stroke={INK} strokeWidth="2" />
      <path d="M 208 62 L 214 65 L 208 68" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <SweatDrop cx={224} cy={50} scale={0.75} />

      {/* Hand pressed firmly on aching lower back (INK outline FIRST) */}
      <path d="M 174 78 L 150 96 L 128 94" fill="none" stroke={INK} strokeWidth="14.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 174 78 L 150 96 L 128 94" fill="none" stroke="#fbd3b4" strokeWidth="9.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="126" cy="94" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'cough': () => (
    <VocabSvgCanvas bg="#f2f7fd">
      <GroundShadow cx={122} cy={170} rx={64} ry={8} />
      {/* Vibrating chest & shoulders */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 68 168 L 76 118 C 80 102 98 96 122 96 C 146 96 160 106 164 122 L 170 168 Z"
          fill="#38bdf8"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Bronchial chest rattle rings */}
        <path d="M 108 122 Q 122 114 136 122 M 112 132 Q 122 126 132 132" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Head leaning forward coughing */}
      <circle cx="126" cy="66" r="26" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 100 62 C 100 38 148 34 152 56 C 140 46 114 48 100 62 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      {/* Squeezed eye & open coughing mouth */}
      <path d="M 134 58 L 142 62 L 134 66" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="147" cy="76" rx="6" ry="8" fill="#991b1b" stroke={INK} strokeWidth="2" />

      {/* Raised fist near mouth (INK outline FIRST) */}
      <path d="M 142 136 L 166 96" fill="none" stroke={INK} strokeWidth="17.4" strokeLinecap="round" />
      <path d="M 142 136 L 166 96" fill="none" stroke="#0284c7" strokeWidth="12.8" strokeLinecap="round" />
      <circle cx="168" cy="92" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

      {/* Animated cough sound/air waves & droplets */}
      <g className="vv-anim-slide-right">
        <path d="M 166 64 A 18 18 0 0 1 166 88" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 180 56 A 28 28 0 0 1 180 96" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 196 48 A 38 38 0 0 1 196 104" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="212" cy="64" r="3.5" fill="#60a5fa" />
        <circle cx="224" cy="78" r="4" fill="#38bdf8" />
        <circle cx="210" cy="90" r="3" fill="#60a5fa" />
      </g>
    </VocabSvgCanvas>
  ),

  'fever': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Pillow & bed blanket */}
      <rect x="48" y="88" width="208" height="72" rx="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <path d="M 44 134 Q 152 120 260 134 L 260 168 L 44 168 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Rising fever heat waves */}
      <path d="M 118 46 Q 112 34 120 24 T 118 8" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 152 42 Q 146 30 154 20 T 152 6" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />
      <path d="M 186 46 Q 180 34 188 24 T 186 8" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />

      {/* Flushed feverish head */}
      <circle cx="152" cy="96" r="36" fill="#fca5a5" stroke={INK} strokeWidth="2.4" />
      <circle cx="130" cy="104" r="9" fill="#ef4444" opacity="0.55" />
      <circle cx="174" cy="104" r="9" fill="#ef4444" opacity="0.55" />

      {/* Cooling ice-gel strip on forehead */}
      <rect x="122" y="64" width="60" height="16" rx="7" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <line x1="130" y1="72" x2="174" y2="72" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Tired fever eyes & thermometer in mouth */}
      <path d="M 134 92 Q 140 96 146 92 M 158 92 Q 164 96 170 92" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 144 112 Q 152 108 160 112" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {/* Oral thermometer sticking out */}
      <g transform="rotate(-24 158 112)">
        <rect x="156" y="108" width="44" height="7" rx="3.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <line x1="160" y1="111.5" x2="188" y2="111.5" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Dripping sweat bead */}
      <SweatDrop cx={196} cy={88} scale={0.9} className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'headache': () => (
    <VocabSvgCanvas bg="#fdf2f4">
      <GroundShadow cx={152} cy={170} rx={74} ry={8} />
      {/* Bilateral throbbing red halo around entire upper head */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '152px 84px' }}>
        <ellipse cx="152" cy="78" rx="64" ry="48" fill="#fecaca" opacity="0.65" />
        <ellipse cx="152" cy="78" rx="50" ry="36" fill="#fca5a5" opacity="0.55" />
        <LightningSpike x={86} y={66} rotate={-62} scale={1.05} />
        <LightningSpike x={96} y={44} rotate={-32} scale={0.95} />
        <LightningSpike x={218} y={66} rotate={62} scale={1.05} />
        <LightningSpike x={208} y={44} rotate={32} scale={0.95} />
      </g>

      {/* Shoulders */}
      <path d="M 88 168 C 92 132 116 124 152 124 C 188 124 212 132 216 168 Z" fill="#64748b" stroke={INK} strokeWidth="2.4" />
      {/* Head */}
      <circle cx="152" cy="88" r="34" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 118 80 C 120 48 184 48 186 80 C 174 66 130 66 118 80 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      {/* Tightly wincing eyes & grimace */}
      <path d="M 134 84 L 143 89 L 134 94 M 170 84 L 161 89 L 170 94" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 142 106 Q 147 102 152 106 T 162 106" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Both hands pressing both temples (INK outline FIRST) */}
      <path d="M 94 164 L 106 94 M 210 164 L 198 94" fill="none" stroke={INK} strokeWidth="16.4" strokeLinecap="round" />
      <path d="M 94 164 L 106 94 M 210 164 L 198 94" fill="none" stroke="#fbd3b4" strokeWidth="11.8" strokeLinecap="round" />
      <circle cx="112" cy="88" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="192" cy="88" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'hurt': () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Sharp wooden coffee-table edge on the left */}
      <rect x="26" y="96" width="96" height="14" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="40" y="110" width="14" height="56" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="98" y="110" width="14" height="56" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.4" />

      {/* Impact starburst right where knee bangs the sharp corner */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '128px 102px' }}>
        <polygon
          points="128,74 135,91 153,84 142,100 158,110 139,112 144,130 129,117 116,128 120,110 104,102 121,94"
          fill="#fde047"
          stroke="#ef4444"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Recoiling bent leg & knee with glowing red hurt bump (INK outline FIRST) */}
      <path
        d="M 232 42 L 160 100 L 214 158"
        fill="none"
        stroke={INK}
        strokeWidth="30.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 232 42 L 160 100 L 214 158"
        fill="none"
        stroke="#fbd3b4"
        strokeWidth="25.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Shorts cuff at top-right & sneaker at bottom-right */}
      <path d="M 206 48 L 246 72 L 260 44 L 220 24 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 204 154 L 244 148 C 252 148 256 162 246 166 L 204 166 Z" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Red throbbing hurt spot on kneecap + recoil arcs */}
      <circle cx="148" cy="100" r="10" fill="#ef4444" opacity="0.8" />
      <path d="M 176 74 Q 192 78 196 92 M 186 64 Q 204 70 208 86" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'ill': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Bed headboard & footboard */}
      <rect x="34" y="64" width="16" height="102" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="212" y="102" width="14" height="64" rx="5" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="46" y="136" width="170" height="20" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />

      {/* Pillow & pale unwell person resting in bed */}
      <rect x="52" y="96" width="54" height="36" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="88" cy="106" r="22" fill="#e2e8d5" stroke={INK} strokeWidth="2.4" />
      <path d="M 68 98 C 72 80 106 82 108 100 C 98 92 80 92 68 98 Z" fill="#475569" stroke={INK} strokeWidth="2" />
      {/* Half-closed unwell eyes & sad mouth */}
      <line x1="80" y1="104" x2="88" y2="105" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="94" y1="104" x2="102" y2="105" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 86 116 Q 91 112 96 116" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Quilted blanket pulled up */}
      <path
        d="M 96 114 C 128 96 176 98 214 118 L 214 148 L 92 148 Z"
        fill="#60a5fa"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="132" y1="104" x2="132" y2="148" stroke="#2563eb" strokeWidth="1.8" />
      <line x1="172" y1="104" x2="172" y2="148" stroke="#2563eb" strokeWidth="1.8" />

      {/* Bedside nightstand with medicine bottle & steaming tea */}
      <rect x="234" y="112" width="44" height="54" rx="6" fill="#d97706" stroke={INK} strokeWidth="2.4" />
      <rect x="240" y="92" width="14" height="20" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <rect x="238" y="87" width="18" height="6" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <rect x="258" y="96" width="16" height="16" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <path d="M 266 90 Q 262 82 268 74" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  'itchy': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />
      {/* Horizontal forearm with irritated itchy pink-red bumps */}
      <path
        d="M 42 114 C 96 106 184 106 258 116 C 266 124 264 142 252 146 C 182 144 96 146 42 142 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="152" cy="118" rx="44" ry="12" fill="#fda4af" opacity="0.7" />
      {[124, 138, 152, 166, 178, 145, 160].map((bx, idx) => (
        <circle key={idx} cx={bx} cy={114 + (idx % 3) * 4} r="2.8" fill="#ef4444" />
      ))}

      {/* Irritated wavy itch squiggles rising */}
      <path d="M 104 94 Q 108 86 102 78 M 202 94 Q 208 86 200 78" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

      {/* Scratching hand & sleeve entering cleanly from top-right edge */}
      <g className="vv-box vv-anim-shiver">
        {/* Sleeve reaching from top-right edge */}
        <path d="M 310 -4 L 224 44" fill="none" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <path d="M 310 -4 L 224 44" fill="none" stroke="#3b82f6" strokeWidth="19" strokeLinecap="round" />
        {/* Wrist & palm */}
        <path d="M 224 44 L 182 68" fill="none" stroke={INK} strokeWidth="18.5" strokeLinecap="round" />
        <path d="M 224 44 L 182 68" fill="none" stroke="#fbd3b4" strokeWidth="13.8" strokeLinecap="round" />
        <ellipse cx="168" cy="74" rx="22" ry="11" transform="rotate(-12 168 74)" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        {/* Curved scratching fingers (INK outline FIRST) */}
        <path
          d="M 146 76 Q 138 88 144 104 M 158 78 Q 152 92 156 108 M 170 79 Q 166 93 168 108 M 181 79 Q 180 92 179 105"
          fill="none"
          stroke={INK}
          strokeWidth="10.4"
          strokeLinecap="round"
        />
        <path
          d="M 146 76 Q 138 88 144 104 M 158 78 Q 152 92 156 108 M 170 79 Q 166 93 168 108 M 181 79 Q 180 92 179 105"
          fill="none"
          stroke="#fbd3b4"
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        {/* Red scratch motion lines */}
        <path d="M 130 102 Q 156 96 190 102 M 134 108 Q 158 103 186 108" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 4" />
      </g>
    </VocabSvgCanvas>
  ),

  'migraine': (uid) => (
    <VocabSvgCanvas bg="#eef2ff">
      <defs>
        <clipPath id={`${uid}-half`}>
          <rect x="164" y="38" width="60" height="84" />
        </clipPath>
      </defs>
      <GroundShadow cx={164} cy={170} rx={72} ry={8} />

      {/* Harsh bright light rays from top-left triggering photophobia */}
      <SunWithRays cx={48} cy={42} r={16} rayLen={8} />
      <path d="M 70 56 L 116 82 M 62 68 L 108 94" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 5" />

      {/* Shoulders & head */}
      <path d="M 104 168 C 110 132 132 124 164 124 C 196 124 218 132 224 168 Z" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <circle cx="164" cy="88" r="34" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />

      {/* STRICTLY ONE-SIDED (right hemisphere) throbbing crimson migraine glow */}
      <g clipPath={`url(#${uid}-half)`}>
        <circle cx="164" cy="88" r="33" fill="#ef4444" opacity="0.48" className="vv-box vv-anim-heartbeat" />
        <circle cx="182" cy="74" r="16" fill="#be123c" opacity="0.55" />
      </g>
      <circle cx="164" cy="88" r="34" fill="none" stroke={INK} strokeWidth="2.4" />
      <path d="M 130 78 C 134 48 194 48 198 78 C 186 64 142 64 130 78 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />

      {/* Wincing eyes + hand shielding eyes from bright light */}
      <path d="M 172 86 L 182 90 L 172 94" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 156 106 Q 164 101 172 106" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 112 156 L 124 90 L 152 84" fill="none" stroke={INK} strokeWidth="15.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 112 156 L 124 90 L 152 84" fill="none" stroke="#fbd3b4" strokeWidth="10.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Classic shimmering zig-zag migraine visual aura on the affected side */}
      <g className="vv-box vv-anim-twinkle">
        <polyline
          points="210,52 224,60 214,70 230,78 216,88 232,98 214,108"
          fill="none"
          stroke="#ec4899"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="218,48 232,56 222,66 238,74 224,84 240,94 222,104"
          fill="none"
          stroke="#facc15"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'pain': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={172} rx={68} ry={7} />
      {/* Clean anatomical bent-arm/elbow silhouette with nerve pathway (INK outline FIRST) */}
      <path
        d="M 118 24 L 138 98 L 218 134"
        fill="none"
        stroke={INK}
        strokeWidth="40.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 118 24 L 138 98 L 218 134"
        fill="none"
        stroke="#e2ecf9"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Glowing nerve signal pathway */}
      <path
        d="M 118 24 L 138 98 L 204 128"
        stroke="#ef4444"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Sharp nociceptor focal pain burst */}
      <PainPulseRings cx={138} cy={98} r={24} color="#dc2626" soft="#fecaca" />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '138px 98px' }}>
        <LightningSpike x={106} y={84} rotate={-65} scale={1.1} />
        <LightningSpike x={118} y={64} rotate={-28} scale={1.1} />
        <LightningSpike x={158} y={68} rotate={28} scale={1.05} />
        <LightningSpike x={110} y={118} rotate={-118} scale={1.05} />
        <LightningSpike x={148} y={132} rotate={155} scale={1.0} />
      </g>
    </VocabSvgCanvas>
  ),

  'painful': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={126} cy={170} rx={72} ry={8} />
      {/* Wincing character grimacing with tears from intense pain */}
      <path d="M 64 168 C 70 132 92 122 124 122 C 156 122 178 132 184 168 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <circle cx="124" cy="78" r="34" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 90 70 C 94 40 154 40 158 70 C 144 56 104 56 90 70 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      {/* Tightly shut eyes with pain teardrops at corners */}
      <path d="M 104 74 L 115 80 L 104 86 M 144 74 L 133 80 L 144 86" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="100" cy="84" r="4" fill="#38bdf8" stroke={INK} strokeWidth="1.5" />
      <circle cx="148" cy="84" r="4" fill="#38bdf8" stroke={INK} strokeWidth="1.5" />
      {/* Clenched grimacing mouth */}
      <rect x="110" y="94" width="28" height="11" rx="5.5" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <line x1="110" y1="99.5" x2="138" y2="99.5" stroke={INK} strokeWidth="1.6" />

      {/* Cradled throbbing bandaged hand */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '164px 128px' }}>
        <circle cx="164" cy="128" r="22" fill="#fca5a5" opacity="0.6" />
        <rect x="148" y="116" width="32" height="24" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <line x1="158" y1="116" x2="158" y2="140" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="170" y1="116" x2="170" y2="140" stroke="#cbd5e1" strokeWidth="2" />
      </g>

      {/* Maxed-out vertical pain intensity bar on the right */}
      <rect x="228" y="34" width="30" height="124" rx="15" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="234" y="118" width="18" height="34" rx="8" fill="#4ade80" />
      <rect x="234" y="80" width="18" height="36" rx="4" fill="#fbbf24" />
      <rect x="234" y="40" width="18" height="38" rx="8" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
      <DirectionArrow x1={212} y1={54} x2={226} y2={54} color="#dc2626" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'runny nose': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Shoulders/collar supporting the close-up head */}
      <path d="M 60 172 C 66 138 86 130 112 130 C 138 130 156 138 164 172 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      {/* Three-quarter close-up face with red sniffly nose */}
      <circle cx="112" cy="92" r="44" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 68 82 C 72 40 148 38 154 76 C 136 60 92 60 68 82 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <circle cx="128" cy="84" r="3.5" fill={INK} />
      <path d="M 120 74 Q 128 70 136 74" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Prominent red cold nose protruding right */}
      <path
        d="M 148 84 C 168 86 172 104 152 106"
        fill="#fb7185"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M 126 116 Q 134 112 142 116" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Animated clear/blue nasal drop dripping from nose */}
      <SweatDrop cx={158} cy={116} scale={0.95} fill="#38bdf8" className="vv-anim-drip" />

      {/* Pastel tissue box with soft white tissue plume on the right */}
      <path
        d="M 218 124 C 210 100 228 86 238 98 C 248 84 268 98 256 124 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="200" y="122" width="76" height="40" rx="8" fill="#2dd4bf" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="238" cy="122" rx="22" ry="5" fill="#0f766e" />
    </VocabSvgCanvas>
  ),

  'sick': () => (
    <VocabSvgCanvas bg="#f2fbf6">
      <GroundShadow cx={152} cy={170} rx={74} ry={8} />
      {/* Wavy green queasy/nauseous aura ribbons */}
      <path d="M 74 132 Q 66 112 76 92 T 74 52" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 230 132 Q 238 112 228 92 T 230 52" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave-delay" />

      {/* Torso */}
      <path d="M 90 168 C 96 130 118 120 152 120 C 186 120 208 130 214 168 Z" fill="#6366f1" stroke={INK} strokeWidth="2.4" />
      {/* Pale greenish sick face with puffed-out nauseous cheeks */}
      <circle cx="152" cy="82" r="34" fill="#d9f2d0" stroke={INK} strokeWidth="2.4" />
      <circle cx="130" cy="92" r="10" fill="#86efac" opacity="0.7" />
      <circle cx="174" cy="92" r="10" fill="#86efac" opacity="0.7" />
      <path d="M 118 74 C 122 44 182 44 186 74 C 172 60 132 60 118 74 Z" fill="#334155" stroke={INK} strokeWidth="2" />

      {/* Queasy curved eyes & hand clapped over mouth */}
      <path d="M 132 76 Q 138 81 144 76 M 160 76 Q 166 81 172 76" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <SweatDrop cx={192} cy={66} scale={0.78} />

      {/* Hand covering mouth + other arm clutching stomach (INK outline FIRST) */}
      <path d="M 116 156 L 146 98" fill="none" stroke={INK} strokeWidth="17.4" strokeLinecap="round" />
      <path d="M 116 156 L 146 98" fill="none" stroke="#4f46e5" strokeWidth="12.8" strokeLinecap="round" />
      <ellipse cx="152" cy="96" rx="13" ry="9" fill="#d9f2d0" stroke={INK} strokeWidth="2.2" />
      <path d="M 204 152 L 154 148" fill="none" stroke={INK} strokeWidth="17.4" strokeLinecap="round" />
      <path d="M 204 152 L 154 148" fill="none" stroke="#4f46e5" strokeWidth="12.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'sneeze': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={104} cy={170} rx={62} ry={8} />
      {/* Torso & forward-tilted sneezing head */}
      <path d="M 54 168 L 64 122 C 68 106 84 100 106 100 C 128 100 142 108 148 124 L 154 168 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      <g transform="rotate(14 108 72)">
        <circle cx="108" cy="72" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path d="M 80 66 C 82 40 132 38 136 62 C 122 50 94 52 80 66 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
        {/* Tightly shut sneezing eye & crinkled red nose */}
        <path d="M 116 64 L 126 69 L 116 74" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="137" cy="74" r="6" fill="#fb7185" stroke={INK} strokeWidth="2" />
        <path d="M 122 86 L 134 82 L 130 92 Z" fill="#991b1b" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Explosive animated sneeze spray cone */}
      <g className="vv-anim-slide-right">
        <line x1="146" y1="78" x2="216" y2="54" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="8 5" />
        <line x1="148" y1="84" x2="226" y2="86" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="10 5" />
        <line x1="146" y1="90" x2="214" y2="118" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="8 5" />
        <SweatDrop cx={196} cy={68} scale={0.65} />
        <SweatDrop cx={218} cy={76} scale={0.75} />
        <SweatDrop cx={202} cy={98} scale={0.7} />
        <SweatDrop cx={226} cy={104} scale={0.6} />
      </g>

      {/* Raised white handkerchief catching spray on the right */}
      <path
        d="M 242 56 Q 258 84 240 116 Q 256 112 266 92 Q 264 68 242 56 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'sore': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={142} cy={168} rx={86} ry={8} />
      {/* Forearm/shoulder curve with raw, touch-sensitive sore spot */}
      <path
        d="M 38 136 C 78 96 156 96 218 136 L 204 162 C 152 136 86 136 52 162 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Raw inflamed tender patch */}
      <ellipse cx="128" cy="116" rx="26" ry="13" fill="#fda4af" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 3" />
      <ellipse cx="128" cy="116" rx="15" ry="7.5" fill="#ef4444" opacity="0.78" />
      <PainPulseRings cx={128} cy={116} r={20} color="#ef4444" soft="#fecdd3" />

      {/* Connected sleeve, hand & pointing fingertip testing tenderness */}
      <g className="vv-anim-float">
        <path d="M 310 -2 L 236 40" fill="none" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <path d="M 310 -2 L 236 40" fill="none" stroke="#0d9488" strokeWidth="19" strokeLinecap="round" />
        <ellipse cx="222" cy="52" rx="18" ry="14" transform="rotate(-30 222 52)" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 218 48 L 154 88"
          fill="none"
          stroke={INK}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 218 48 L 154 88"
          fill="none"
          stroke="#fbd3b4"
          strokeWidth="11.4"
          strokeLinecap="round"
        />
        <path d="M 150 86 Q 146 90 151 94" fill="none" stroke="#dfa378" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d="M 110 92 L 102 80 M 126 88 L 126 74 M 142 94 L 150 82" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'sore throat': () => (
    <VocabSvgCanvas bg="#fff4f4">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Shoulders */}
      <path d="M 80 168 C 86 132 114 124 152 124 C 190 124 218 132 224 168 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.4" />
      {/* Extended neck & tilted head */}
      <rect x="134" y="82" width="36" height="48" rx="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="152" cy="58" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 124 52 C 128 28 176 28 180 52 C 168 40 136 40 124 52 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <path d="M 140 56 Q 145 60 150 56 M 156 56 Q 161 60 166 56" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 146 70 Q 152 66 158 70" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Glowing fiery red anatomical throat / pharynx tube */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '152px 106px' }}>
        <circle cx="152" cy="106" r="22" fill="#fca5a5" opacity="0.65" />
        <rect x="145" y="86" width="14" height="38" rx="7" fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" />
        <LightningSpike x={122} y={104} rotate={-80} scale={0.85} />
        <LightningSpike x={182} y={104} rotate={80} scale={0.85} />
      </g>

      {/* Hand gently clutching the sore neck (INK outline FIRST) */}
      <path d="M 104 164 L 134 114" fill="none" stroke={INK} strokeWidth="17.4" strokeLinecap="round" />
      <path d="M 104 164 L 134 114" fill="none" stroke="#60a5fa" strokeWidth="12.8" strokeLinecap="round" />
      <ellipse cx="142" cy="112" rx="11" ry="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'stomachache / stomach ache': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Hunched torso */}
      <path
        d="M 86 168 L 94 74 C 96 54 120 46 152 46 C 184 46 208 54 210 74 L 218 168 Z"
        fill="#dbeafe"
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Chin/lower head at top */}
      <path d="M 130 46 A 22 20 0 0 0 174 46 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />

      {/* Translucent J-shaped anatomical stomach glowing with cramps */}
      <PainPulseRings cx={156} cy={112} r={28} color="#ef4444" soft="#fed7aa" />
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '156px 112px' }}>
        <path
          d="M 148 82 L 148 94 C 134 98 130 120 144 130 C 160 140 182 130 180 110 C 178 96 164 94 156 96"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 148 112 Q 158 106 166 114 T 154 122" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Both arms hugging belly (INK outline FIRST) */}
      <path d="M 92 98 L 136 128 M 212 98 L 168 128" fill="none" stroke={INK} strokeWidth="18.4" strokeLinecap="round" />
      <path d="M 92 98 L 136 128 M 212 98 L 168 128" fill="none" stroke="#93c5fd" strokeWidth="13.8" strokeLinecap="round" />
      <circle cx="142" cy="130" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="162" cy="130" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'swollen': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />
      {/* Upright palm & normal-proportioned fingers */}
      <path
        d="M 108 164 L 108 112 C 94 108 90 92 102 88 L 114 98 L 114 56 A 7 7 0 0 1 128 56 L 128 94 L 134 48 A 7 7 0 0 1 148 48 L 148 94 L 154 54 A 7 7 0 0 1 168 54 L 168 98 L 194 98 L 190 164 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Ballooned, puffy, bright pink-red SWOLLEN index finger on right */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '186px 72px' }}>
        <circle cx="186" cy="68" r="28" fill="#fecdd3" opacity="0.65" />
        <rect
          x="168"
          y="36"
          width="36"
          height="68"
          rx="18"
          fill="#fb7185"
          stroke={INK}
          strokeWidth="2.5"
        />
        {/* Dashed normal-finger contour inside to show dramatic swelling */}
        <rect
          x="179"
          y="46"
          width="14"
          height="52"
          rx="7"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          opacity="0.85"
        />
        {/* Shiny taut skin highlight */}
        <path d="M 176 48 Q 174 62 176 76" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      </g>
      <DirectionArrow x1={210} y1={68} x2={226} y2={68} color="#e11d48" width={2.8} head={6} />
      <DirectionArrow x1={186} y1={32} x2={186} y2={18} color="#e11d48" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'symptom / symptoms': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />
      {/* Diagnostic medical clipboard on left */}
      <rect x="38" y="26" width="114" height="140" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="74" y="18" width="42" height="14" rx="5" fill="#64748b" stroke={INK} strokeWidth="2" />
      {/* Patient body silhouette on chart */}
      <circle cx="95" cy="62" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <path d="M 73 142 L 77 88 C 79 80 111 80 113 88 L 117 142 Z" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      {/* Focal symptom dots on head, throat, chest */}
      <circle cx="95" cy="56" r="4" fill="#ef4444" />
      <circle cx="95" cy="80" r="4" fill="#f97316" />
      <circle cx="95" cy="106" r="4" fill="#ec4899" />

      {/* Scanning diagnostic line across patient chart */}
      <line x1="48" y1="96" x2="142" y2="96" stroke="#3b82f6" strokeWidth="2.2" className="vv-anim-scan" />

      {/* Dashed connectors to 3 distinct symptom callout badges */}
      <path d="M 99 56 L 198 46 M 99 80 L 198 96 M 99 106 L 198 146" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />

      {/* Symptom 1: Fever thermometer badge */}
      <circle cx="226" cy="46" r="22" fill="#ffffff" stroke="#ef4444" strokeWidth="2.4" />
      <rect x="223" y="32" width="6" height="20" rx="3" fill="#fee2e2" stroke={INK} strokeWidth="1.8" />
      <circle cx="226" cy="54" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />

      {/* Symptom 2: Cough/airway waves badge */}
      <circle cx="226" cy="96" r="22" fill="#ffffff" stroke="#f97316" strokeWidth="2.4" />
      <path d="M 216 90 A 10 10 0 0 1 216 102 M 224 86 A 16 16 0 0 1 224 106 M 232 82 A 22 22 0 0 1 232 110" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />

      {/* Symptom 3: Spotted skin rash badge */}
      <circle cx="226" cy="146" r="22" fill="#ffffff" stroke="#ec4899" strokeWidth="2.4" />
      {[[218, 140], [228, 138], [234, 146], [222, 152], [230, 154]].map(([rx, ry], idx) => (
        <circle key={idx} cx={rx} cy={ry} r="2.8" fill="#e11d48" />
      ))}
    </VocabSvgCanvas>
  ),

  'temperature': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />
      {/* Color-coded temperature reference scale card on right */}
      <rect x="206" y="34" width="54" height="124" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect x="218" y="46" width="12" height="32" rx="4" fill="#ef4444" />
      <rect x="218" y="80" width="12" height="32" rx="4" fill="#fbbf24" />
      <rect x="218" y="114" width="12" height="32" rx="4" fill="#38bdf8" />
      <text x="245" y="66" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="800">39°</text>
      <text x="245" y="100" textAnchor="middle" fill="#d97706" fontSize="11" fontWeight="800">37°</text>
      <text x="245" y="134" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="800">35°</text>

      {/* Large central clinical glass thermometer */}
      <PainPulseRings cx={116} cy={142} r={22} color="#ef4444" soft="#fecaca" />
      <rect x="104" y="26" width="24" height="118" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="116" cy="142" r="18" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Animated rising mercury column */}
      <rect x="111" y="44" width="10" height="96" rx="5" fill="#ef4444" className="vv-box vv-anim-grow" />
      <circle cx="116" cy="142" r="12" fill="#ef4444" />
      <circle cx="112" cy="138" r="3.5" fill="#fca5a5" />

      {/* Degree graduation ticks */}
      {[44, 58, 72, 86, 100, 114].map((ty, idx) => (
        <line
          key={ty}
          x1="128"
          y1={ty}
          x2={idx % 2 === 0 ? 140 : 135}
          y2={ty}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'vomit': () => (
    <VocabSvgCanvas bg="#f3faf6">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Person bent forward holding queasy stomach on left */}
      <path
        d="M 52 164 L 64 106 C 68 86 92 78 122 86 L 116 124 L 88 164 Z"
        fill="#60a5fa"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="136" cy="76" r="24" fill="#d9f2d0" stroke={INK} strokeWidth="2.4" />
      <path d="M 114 66 C 120 44 156 46 158 68 C 146 58 126 58 114 66 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <path d="M 140 72 L 148 76 L 140 80" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <SweatDrop cx={122} cy={54} scale={0.75} />

      {/* Open mouth & animated descending vomit stream into medical emesis basin */}
      <ellipse cx="152" cy="88" rx="5" ry="6.5" fill="#1e293b" />
      <path
        d="M 154 92 C 164 104 176 118 186 138"
        stroke="#84cc16"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g className="vv-anim-drip">
        <circle cx="168" cy="108" r="4.5" fill="#a3e635" stroke="#4d7c0f" strokeWidth="1.5" />
        <circle cx="182" cy="120" r="5" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1.5" />
      </g>

      {/* Curved medical emesis basin catching it cleanly */}
      <ellipse cx="196" cy="138" rx="42" ry="10" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 154 138 C 156 162 236 162 238 138"
        fill="#38bdf8"
        stroke={INK}
        strokeWidth="2.4"
      />
      <ellipse cx="196" cy="140" rx="28" ry="5" fill="#84cc16" opacity="0.85" />
    </VocabSvgCanvas>
  ),

  'rash': (uid) => (
    <VocabSvgCanvas bg="#fff5f7">
      <defs>
        <clipPath id={`${uid}-lens`}>
          <circle cx="168" cy="86" r="36" />
        </clipPath>
      </defs>
      <GroundShadow cx={146} cy={166} rx={96} ry={8} />

      {/* Forearm across canvas */}
      <path
        d="M 34 106 C 92 98 176 98 248 108 C 256 118 254 138 240 142 C 174 140 92 142 34 138 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Red spotted skin rash patch on arm */}
      <ellipse cx="158" cy="118" rx="46" ry="14" fill="#fecdd3" />
      {[[124, 118], [136, 114], [146, 122], [194, 116], [202, 122]].map(([rx, ry], idx) => (
        <circle key={idx} cx={rx} cy={ry} r="2.6" fill="#e11d48" />
      ))}

      {/* Hovering magnifying glass showing zoomed-in maculopapular rash */}
      <g className="vv-box vv-anim-float">
        <g clipPath={`url(#${uid}-lens)`}>
          <rect x="128" y="46" width="80" height="80" fill="#fde2e4" />
          {[
            [148, 72, 5.5],
            [168, 66, 6.5],
            [186, 78, 5],
            [156, 92, 6],
            [176, 96, 5.5],
            [144, 102, 4.5],
            [190, 98, 4.5],
            [166, 82, 4],
          ].map(([cx, cy, r], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={r + 3} fill="#fda4af" opacity="0.65" />
              <circle cx={cx} cy={cy} r={r} fill="#e11d48" />
            </g>
          ))}
        </g>
        <circle cx="168" cy="86" r="36" fill="none" stroke={INK} strokeWidth="4" />
        <circle cx="168" cy="86" r="33" fill="none" stroke="#93c5fd" strokeWidth="2" />
        <path d="M 146 66 A 26 26 0 0 1 178 58" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <line x1="194" y1="112" x2="232" y2="150" stroke={INK} strokeWidth="14.4" strokeLinecap="round" />
        <line x1="194" y1="112" x2="232" y2="150" stroke="#475569" strokeWidth="9.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Injuries and accidents (12 terms)
     ======================================================================== */

  'accident': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Slippery water puddle on floor */}
      <ellipse cx="122" cy="160" rx="52" ry="9" fill="#38bdf8" opacity="0.72" />
      <ellipse cx="114" cy="159" rx="26" ry="4" fill="#bae6fd" />

      {/* Yellow caution hazard cone on right */}
      <polygon points="244,104 220,162 268,162" fill="#facc15" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="244" y1="122" x2="244" y2="142" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="244" cy="151" r="2.2" fill={INK} />

      {/* Person slipping backward mid-air */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '126px 112px' }}>
        {/* Torso & head (INK outline FIRST on limbs/torso) */}
        <circle cx="82" cy="64" r="18" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path d="M 94 78 L 130 112" fill="none" stroke={INK} strokeWidth="22.4" strokeLinecap="round" />
        <path d="M 94 78 L 130 112" fill="none" stroke="#3b82f6" strokeWidth="17.8" strokeLinecap="round" />
        {/* Flailing arms */}
        <path d="M 102 84 L 68 106 M 108 88 L 128 56" fill="none" stroke={INK} strokeWidth="13.4" strokeLinecap="round" />
        <path d="M 102 84 L 68 106 M 108 88 L 128 56" fill="none" stroke="#fbd3b4" strokeWidth="8.8" strokeLinecap="round" />
        {/* Flying legs */}
        <path d="M 130 112 L 176 92 M 130 112 L 154 148" fill="none" stroke={INK} strokeWidth="15.4" strokeLinecap="round" />
        <path d="M 130 112 L 176 92 M 130 112 L 154 148" fill="none" stroke="#334155" strokeWidth="10.8" strokeLinecap="round" />
      </g>

      {/* Splash droplets & surprise stars */}
      <StarFourPoint cx={58} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={186} cy={66} r={7} fill="#ef4444" className="vv-anim-twinkle-2" />
      <SweatDrop cx={94} cy={144} scale={0.7} />
      <SweatDrop cx={170} cy={142} scale={0.7} />
    </VocabSvgCanvas>
  ),

  'bite': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Arm/forearm on left with crimson crescent teeth bite marks */}
      <path
        d="M 32 92 L 146 92 C 158 92 162 126 146 126 L 32 126 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="28" y="88" width="38" height="42" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <PainPulseRings cx={134} cy={109} r={18} color="#ef4444" soft="#fecaca" />
      {/* Upper & lower curved teeth puncture dots */}
      {[
        [124, 101], [130, 99], [137, 100], [142, 103],
        [124, 117], [130, 119], [137, 118], [142, 115],
      ].map(([tx, ty], idx) => (
        <circle key={idx} cx={tx} cy={ty} r="2" fill="#991b1b" />
      ))}

      {/* Stylized geometric dog snout & snapping jaws on right */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '248px 98px' }}>
        <path
          d="M 272 58 L 240 62 L 226 42 L 214 66 L 172 74 C 166 76 168 92 178 94 L 246 96 Z"
          fill="#b47b4c"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="172" cy="78" r="5.5" fill="#1e293b" />
        <circle cx="222" cy="74" r="3.5" fill={INK} />
        {/* Sharp upper white canine teeth */}
        <polygon points="182,94 188,106 194,94" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <polygon points="198,94 203,103 208,94" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Lower jaw */}
      <path
        d="M 272 132 L 182 122 C 174 120 176 110 184 110 L 248 106 L 272 96 Z"
        fill="#85532c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon points="186,110 191,99 196,110" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'bleed': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={168} rx={78} ry={7} />
      {/* Sterile white gauze pad below with crimson blood spot */}
      <polygon
        points="116,154 208,154 220,168 104,168"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <ellipse cx="164" cy="161" rx="16" ry="4.5" fill="#dc2626" />

      {/* Extended hand & index finger from left */}
      <path
        d="M 36 62 L 116 62 L 174 70 C 186 72 186 92 172 92 L 122 92 L 114 114 L 36 110 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Fingernail & small nick at fingertip */}
      <path d="M 166 72 Q 180 73 180 80 L 166 80 Z" fill="#fde2e4" stroke={INK} strokeWidth="1.5" />
      <line x1="162" y1="86" x2="170" y2="93" stroke="#991b1b" strokeWidth="2.8" strokeLinecap="round" />

      {/* Beading & actively dripping crimson blood drops */}
      <circle cx="165" cy="94" r="5" fill="#dc2626" />
      <BloodDrop cx={165} cy={112} scale={1.05} className="vv-anim-drip" />
      <BloodDrop cx={165} cy={134} scale={0.82} />
    </VocabSvgCanvas>
  ),

  'broken bone': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={98} ry={7} />
      {/* Medical X-ray lightbox frame */}
      <rect x="52" y="20" width="200" height="148" rx="12" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
      <rect x="64" y="32" width="176" height="124" rx="6" fill="#0f1d3a" stroke={INK} strokeWidth="2" />
      {/* Film clips at top */}
      <rect x="96" y="24" width="16" height="12" rx="2" fill="#64748b" stroke={INK} strokeWidth="1.8" />
      <rect x="192" y="24" width="16" height="12" rx="2" fill="#64748b" stroke={INK} strokeWidth="1.8" />

      {/* Soft limb silhouette on X-ray */}
      <rect x="82" y="68" width="140" height="52" rx="24" fill="#1e3a5f" opacity="0.55" />

      {/* Fracture glow & broken white bone halves */}
      <PainPulseRings cx={152} cy={94} r={22} color="#ef4444" soft="#fca5a5" />
      {/* Left half of bone with jagged break */}
      <path
        d="M 94 78 A 10 10 0 1 0 88 94 A 10 10 0 1 0 98 106 L 144 102 L 138 94 L 146 88 L 140 82 Z"
        fill="#f8fafc"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Right half of bone displaced slightly with jagged break */}
      <path
        d="M 210 82 A 10 10 0 1 1 216 98 A 10 10 0 1 1 206 110 L 160 108 L 166 100 L 158 94 L 164 86 Z"
        fill="#f8fafc"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Subtle cyan X-ray scan beam */}
      <line x1="68" y1="94" x2="236" y2="94" stroke="#38bdf8" strokeWidth="1.8" opacity="0.65" className="vv-anim-scan" />
    </VocabSvgCanvas>
  ),

  'bruise': () => (
    <VocabSvgCanvas bg="#f8f6fc">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />
      {/* Upper arm / leg curve */}
      <path
        d="M 42 74 C 108 62 196 62 262 76 L 254 140 C 192 130 112 130 50 140 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Classic yellow -> blue-violet -> deep purple contusion layers */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '152px 102px' }}>
        <ellipse cx="152" cy="102" rx="46" ry="24" fill="#fef08a" opacity="0.72" />
        <ellipse cx="152" cy="102" rx="35" ry="18" fill="#818cf8" opacity="0.78" />
        <ellipse cx="150" cy="102" rx="23" ry="12" fill="#581c87" opacity="0.86" />
        <circle cx="140" cy="100" r="4" fill="#3b0764" />
        <circle cx="162" cy="105" r="3.5" fill="#3b0764" />
      </g>
      <path d="M 136 68 L 140 58 M 152 66 L 152 54 M 168 68 L 164 58" stroke="#7c3aed" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'burn': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Stove burner & flickering flame on the left */}
      <rect x="38" y="138" width="84" height="22" rx="6" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <rect x="52" y="132" width="56" height="6" rx="3" fill="#ef4444" />
      <g className="vv-box vv-anim-flame">
        <path
          d="M 80 68 C 102 92 106 116 94 130 C 86 138 74 138 66 130 C 54 116 58 92 80 68 Z"
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth="2.2"
        />
        <path
          d="M 80 90 C 92 104 92 120 86 128 C 82 132 78 132 74 128 C 68 120 68 104 80 90 Z"
          fill="#fde047"
        />
      </g>

      {/* Rising heat waves */}
      <path d="M 110 88 Q 106 74 114 62" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />

      {/* Recoiling hand on the right with bright red burn blister on finger */}
      <g className="vv-anim-slide-right">
        <path
          d="M 262 74 L 194 78 L 146 92 C 136 96 140 112 152 110 L 188 102 L 194 122 L 262 116 Z"
          fill="#fbd3b4"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <ellipse cx="152" cy="100" rx="12" ry="7" fill="#ef4444" />
        <ellipse cx="150" cy="99" rx="6" ry="3.5" fill="#fef08a" opacity="0.85" />
        <LightningSpike x={144} y={84} rotate={-25} scale={0.85} />
        <LightningSpike x={164} y={82} rotate={20} scale={0.85} />
      </g>
    </VocabSvgCanvas>
  ),

  'cut (wound)': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Angled kitchen knife (handle + tapered steel blade) in upper-left for unmistakable cut context */}
      <g>
        <path d="M 14 14 L 58 34 L 50 48 L 6 28 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="28" cy="28" r="2.2" fill="#94a3b8" />
        <circle cx="44" cy="35" r="2.2" fill="#94a3b8" />
        <path d="M 58 34 L 114 60 L 96 66 L 50 48 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="56" y1="48" x2="100" y2="63" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Forearm skin surface */}
      <rect x="52" y="76" width="200" height="68" rx="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />

      {/* Focal linear laceration / cut wound */}
      <PainPulseRings cx={152} cy={110} r={24} color="#ef4444" soft="#fecdd3" />
      <path
        d="M 118 100 Q 152 106 186 120 Q 152 116 118 100 Z"
        fill="#991b1b"
        stroke="#dc2626"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="144" cy="109" r="3" fill="#ef4444" />
      <circle cx="164" cy="114" r="2.6" fill="#ef4444" />

      {/* Adhesive bandage ready at bottom-right */}
      <g transform="rotate(-18 228 148)">
        <rect x="198" y="138" width="60" height="20" rx="10" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <rect x="218" y="140" width="20" height="16" rx="3" fill="#fef3c7" stroke={INK} strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'injury': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={172} rx={84} ry={8} />
      {/* Aluminum underarm crutch on right */}
      <g transform="rotate(8 232 102)">
        <path d="M 218 42 Q 232 36 246 42" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
        <line x1="222" y1="44" x2="232" y2="168" stroke="#94a3b8" strokeWidth="3.2" />
        <line x1="242" y1="44" x2="232" y2="168" stroke="#94a3b8" strokeWidth="3.2" />
        <line x1="225" y1="92" x2="239" y2="92" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        <rect x="227" y="162" width="10" height="8" rx="3" fill="#334155" />
      </g>

      {/* Torso & head with head bandage */}
      <path d="M 78 168 L 86 108 C 90 92 114 86 140 86 C 166 86 190 92 194 108 L 202 168 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <circle cx="140" cy="56" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      {/* White gauze head wrap */}
      <rect x="115" y="38" width="50" height="15" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <line x1="120" y1="45" x2="160" y2="45" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="132" cy="60" r="2.6" fill={INK} />
      <circle cx="148" cy="60" r="2.6" fill={INK} />
      <path d="M 134 70 Q 140 67 146 70" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Blue triangular medical arm sling holding bandaged forearm */}
      <line x1="154" y1="86" x2="174" y2="132" stroke="#2563eb" strokeWidth="5" />
      <polygon
        points="98,128 178,112 174,150 104,148"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* White plaster cast peeking out of sling */}
      <rect x="88" y="128" width="28" height="16" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="86" cy="136" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'nosebleed': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Shoulders & slightly forward-tilted head */}
      <path d="M 88 168 C 94 134 118 126 152 126 C 186 126 210 134 216 168 Z" fill="#60a5fa" stroke={INK} strokeWidth="2.4" />
      <circle cx="152" cy="78" r="36" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 116 68 C 120 36 184 36 188 68 C 174 54 130 54 116 68 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="138" cy="74" r="3" fill={INK} />
      <circle cx="166" cy="74" r="3" fill={INK} />
      <path d="M 132 66 L 142 68 M 172 66 L 162 68" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Nose & active crimson nosebleed stream */}
      <path d="M 152 74 L 147 90 L 156 91" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="150" y1="91" x2="150" y2="108" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
      <BloodDrop cx={150} cy={112} scale={0.85} className="vv-anim-drip" />

      {/* White tissue held underneath nose with red blot */}
      <path
        d="M 124 128 L 152 118 L 178 130 L 166 150 L 132 148 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="150" cy="128" r="7" fill="#ef4444" />
      <path d="M 206 165 L 178 140" fill="none" stroke={INK} strokeWidth="15.5" strokeLinecap="round" />
      <path d="M 206 165 L 178 140" fill="none" stroke="#60a5fa" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="174" cy="138" rx="10" ry="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'splinter': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={142} cy={168} rx={92} ry={8} />
      {/* Rough splintered wooden plank corner at bottom-left */}
      <polygon
        points="24,132 76,132 68,140 82,146 66,152 78,162 24,162"
        fill="#b47b4c"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Macro zoomed-in fingertip pad */}
      <path
        d="M 74 162 L 98 98 C 110 72 162 72 174 98 L 194 162 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Subtle fingerprint whorls */}
      <path d="M 118 132 A 18 18 0 0 1 154 132 M 124 138 A 12 12 0 0 1 148 138" stroke="#dfa378" strokeWidth="1.8" strokeLinecap="round" />

      {/* Sore pink halo & sharp dark wooden splinter embedded diagonally */}
      <PainPulseRings cx={148} cy={96} r={16} color="#ef4444" soft="#fecdd3" />
      <polygon
        points="138,110 164,74 156,98"
        fill="#78350f"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Precision stainless-steel tweezers poised to pull out the splinter */}
      <g className="vv-anim-float">
        <path
          d="M 168 72 L 244 24 L 252 32 L 172 78 M 168 72 L 172 78"
          fill="#cbd5e1"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'sprain': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={92} ry={8} />
      {/* Uneven pavement curb step causing ankle roll */}
      <rect x="44" y="148" width="96" height="18" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <rect x="140" y="158" width="120" height="10" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2" />

      {/* Lower leg & ankle rolling sharply sideways (INK outline FIRST, anchored to shorts cuff at top) */}
      <path d="M 134 12 L 138 112" fill="none" stroke={INK} strokeWidth="30.8" strokeLinecap="round" />
      <path d="M 134 12 L 138 112" fill="none" stroke="#fbd3b4" strokeWidth="26" strokeLinecap="round" />
      <path d="M 110 -4 L 158 -4 L 154 32 L 114 32 Z" fill="#334155" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Stretched ankle ligaments & pain pulse */}
      <PainPulseRings cx={126} cy={116} r={20} color="#ef4444" soft="#fecaca" />
      {/* Sneaker rolled sideways at 35 degrees */}
      <g transform="rotate(32 138 124)">
        <path
          d="M 124 114 L 186 114 C 198 114 200 132 186 134 L 122 134 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="122" y1="130" x2="192" y2="130" stroke="#ffffff" strokeWidth="4" />
      </g>

      {/* Curved red rotational twist arrow around ankle */}
      <path
        d="M 96 98 C 82 116 96 138 120 136"
        fill="none"
        stroke="#dc2626"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <polygon points="124,135 114,130 116,142" fill="#dc2626" />

      {/* Elastic compression wrap roll on right */}
      <circle cx="234" cy="136" r="16" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <circle cx="234" cy="136" r="6" fill="#b45309" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'sting': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Forearm across bottom with raised red sting welt */}
      <path
        d="M 38 126 C 102 116 198 116 266 126 L 258 158 C 194 152 106 152 46 158 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
      />
      <PainPulseRings cx={152} cy={120} r={18} color="#ef4444" soft="#fecaca" />
      <ellipse cx="152" cy="120" rx="14" ry="6" fill="#fb7185" stroke="#dc2626" strokeWidth="1.8" />

      {/* Hovering yellow-and-black bee stinging with sharp stinger */}
      <g className="vv-box vv-anim-float">
        {/* Fluttering wings */}
        <g className="vv-box vv-anim-shiver">
          <ellipse cx="142" cy="52" rx="16" ry="9" transform="rotate(-28 142 52)" fill="#bae6fd" stroke={INK} strokeWidth="1.8" opacity="0.9" />
          <ellipse cx="164" cy="52" rx="16" ry="9" transform="rotate(28 164 52)" fill="#bae6fd" stroke={INK} strokeWidth="1.8" opacity="0.9" />
        </g>
        {/* Striped bee body angled downward */}
        <g transform="rotate(68 152 74)">
          <ellipse cx="152" cy="74" rx="22" ry="14" fill="#facc15" stroke={INK} strokeWidth="2.4" />
          <path d="M 144 61 L 144 87 M 154 60 L 154 88 M 164 63 L 164 85" stroke={INK} strokeWidth="4.2" />
          <circle cx="134" cy="70" r="2.5" fill={INK} />
          {/* Sharp dark stinger tip */}
          <polygon points="174,70 190,74 174,78" fill={INK} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Illnesses, infections, and conditions (20 terms)
     ======================================================================== */

  'allergies': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />
      {/* Central reactive person with red watery eyes & puffy red nose */}
      <path d="M 102 168 C 106 136 126 128 152 128 C 178 128 198 136 202 168 Z" fill="#60a5fa" stroke={INK} strokeWidth="2.4" />
      <circle cx="152" cy="92" r="30" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 122 84 C 126 56 178 56 182 84 C 170 72 134 72 122 84 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      {/* Pink allergic conjunctivitis eyes & red nose */}
      <ellipse cx="140" cy="90" rx="6" ry="4.5" fill="#fda4af" stroke={INK} strokeWidth="1.8" />
      <circle cx="140" cy="90" r="2" fill={INK} />
      <ellipse cx="164" cy="90" rx="6" ry="4.5" fill="#fda4af" stroke={INK} strokeWidth="1.8" />
      <circle cx="164" cy="90" r="2" fill={INK} />
      <circle cx="152" cy="99" r="5.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <path d="M 145 110 Q 152 106 159 110" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* 4 floating allergen trigger bubbles: peanut, pet paw, pollen, shellfish */}
      <g className="vv-box vv-anim-float">
        {/* Top-left: Peanut */}
        <circle cx="62" cy="52" r="22" fill="#ffffff" stroke="#ef4444" strokeWidth="2.2" />
        <path d="M 54 44 C 48 44 48 54 55 54 C 58 54 58 60 65 60 C 72 60 72 50 65 50 C 62 50 61 44 54 44 Z" fill="#d97706" stroke={INK} strokeWidth="1.8" />
        {/* Bottom-right: Shrimp/shellfish */}
        <circle cx="242" cy="138" r="22" fill="#ffffff" stroke="#ef4444" strokeWidth="2.2" />
        <path d="M 234 130 C 250 126 254 144 238 148 C 244 142 242 134 234 134 Z" fill="#fb7185" stroke={INK} strokeWidth="1.8" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        {/* Top-right: Pet dander / paw */}
        <circle cx="242" cy="52" r="22" fill="#ffffff" stroke="#ef4444" strokeWidth="2.2" />
        <ellipse cx="242" cy="56" rx="7" ry="5.5" fill="#64748b" />
        <circle cx="233" cy="47" r="3" fill="#64748b" />
        <circle cx="239" cy="44" r="3" fill="#64748b" />
        <circle cx="246" cy="44" r="3" fill="#64748b" />
        <circle cx="251" cy="48" r="3" fill="#64748b" />
        {/* Bottom-left: Spiky pollen */}
        <circle cx="62" cy="138" r="22" fill="#ffffff" stroke="#ef4444" strokeWidth="2.2" />
        <circle cx="62" cy="138" r="8" fill="#facc15" stroke="#ca8a04" strokeWidth="1.8" />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={(62 + Math.cos(rad) * 8).toFixed(1)}
              y1={(138 + Math.sin(rad) * 8).toFixed(1)}
              x2={(62 + Math.cos(rad) * 13).toFixed(1)}
              y2={(138 + Math.sin(rad) * 13).toFixed(1)}
              stroke="#ca8a04"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'appendicitis': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={172} rx={76} ry={7} />
      {/* Anatomical torso silhouette */}
      <path
        d="M 88 24 L 216 24 L 210 168 L 94 168 Z"
        fill="#fde8d7"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="102" y="42" width="100" height="114" rx="18" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.8" />

      {/* Large intestine (ascending, transverse, descending, sigmoid colon; INK outline FIRST) */}
      <path
        d="M 124 128 L 124 72 C 124 62 180 62 180 72 L 180 128 C 180 138 156 136 152 148"
        fill="none"
        stroke={INK}
        strokeWidth="22.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 124 128 L 124 72 C 124 62 180 62 180 72 L 180 128 C 180 138 156 136 152 148"
        fill="none"
        stroke="#f4a28c"
        strokeWidth="17.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Swollen, inflamed crimson appendix in lower-right quadrant (viewer left) */}
      <PainPulseRings cx={120} cy={142} r={22} color="#dc2626" soft="#fecaca" />
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '120px 142px' }}>
        <path
          d="M 124 132 C 118 140 110 148 122 152 C 130 154 132 142 126 134 Z"
          fill="#ef4444"
          stroke="#7f1d1d"
          strokeWidth="2.2"
        />
      </g>
      <DirectionArrow x1={62} y1={142} x2={98} y2={142} color="#dc2626" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'asthma': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Blue L-shaped metered-dose asthma inhaler on left */}
      <g transform="translate(0, 4)">
        <rect x="48" y="42" width="22" height="26" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2.2" className="vv-box vv-anim-bounce" />
        <path
          d="M 42 64 L 76 64 L 76 112 L 104 112 L 104 138 L 42 138 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="104" y="116" width="8" height="18" rx="2" fill="#1d4ed8" stroke={INK} strokeWidth="2" />
      </g>

      {/* Animated medicated mist puff entering airways */}
      <g className="vv-anim-slide-right">
        <circle cx="126" cy="128" r="5" fill="#bae6fd" />
        <circle cx="140" cy="120" r="7" fill="#7dd3fc" opacity="0.85" />
        <circle cx="142" cy="134" r="6" fill="#bae6fd" opacity="0.85" />
        <path d="M 118 126 L 152 114 M 118 132 L 150 138" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" />
      </g>

      {/* Anatomical trachea & pair of pink lungs on right */}
      <rect x="200" y="36" width="12" height="38" rx="4" fill="#fda4af" stroke={INK} strokeWidth="2.2" />
      {/* Left & right lung lobes */}
      <path
        d="M 198 66 C 170 56 154 88 156 132 C 158 148 188 148 198 134 Z"
        fill="#fda4af"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path
        d="M 214 66 C 242 56 258 88 256 132 C 254 148 224 148 214 134 Z"
        fill="#fda4af"
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Bronchial airway tree highlighted inside lungs */}
      <path
        d="M 206 68 L 182 96 M 182 96 L 170 116 M 182 96 L 188 120 M 206 68 L 230 96 M 230 96 L 242 116 M 230 96 L 224 120"
        stroke="#ef4444"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'chickenpox': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={170} rx={82} ry={8} />
      {/* Child torso & face covered in scattered vesicular blisters */}
      <path d="M 92 168 L 100 116 C 104 102 126 96 152 96 C 178 96 200 102 204 116 L 212 168 Z" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
      <circle cx="152" cy="64" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 124 56 C 128 32 176 32 180 56 C 168 44 136 44 124 56 Z" fill="#78350f" stroke={INK} strokeWidth="2" />
      <circle cx="142" cy="62" r="2.6" fill={INK} />
      <circle cx="162" cy="62" r="2.6" fill={INK} />
      <path d="M 146 76 Q 152 72 158 76" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Scattered pink blisters with pearly vesicle centers on face & arms */}
      {[
        [132, 68], [138, 52], [166, 54], [170, 70], [152, 82],
        [146, 102], [160, 106],
      ].map(([vx, vy], idx) => (
        <g key={idx}>
          <circle cx={vx} cy={vy} r="3.8" fill="#e11d48" />
          <circle cx={vx} cy={vy} r="1.5" fill="#fff1f2" />
        </g>
      ))}

      {/* Raised arms wearing recognizable blue anti-scratch mittens with thumb & cuff */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 98 134 L 74 96 M 206 134 L 230 96" fill="none" stroke={INK} strokeWidth="16.4" strokeLinecap="round" />
        <path d="M 98 134 L 74 96 M 206 134 L 230 96" fill="none" stroke="#fbd3b4" strokeWidth="12" strokeLinecap="round" />
        {/* Left mitten with thumb & white ribbed wrist cuff */}
        <g transform="translate(70 86) rotate(-24)">
          <path d="M -11 10 L -12 -6 A 12 13 0 0 1 12 -6 L 12 0 Q 20 -2 19 6 Q 18 11 11 11 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="-12" y="8" width="24" height="7" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        </g>
        {/* Right mitten with thumb & white ribbed wrist cuff */}
        <g transform="translate(234 86) rotate(24)">
          <path d="M 11 10 L 12 -6 A 12 13 0 0 0 -12 -6 L -12 0 Q -20 -2 -19 6 Q -18 11 -11 11 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="-12" y="8" width="24" height="7" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        </g>
        <circle cx="84" cy="114" r="3.2" fill="#e11d48" />
        <circle cx="220" cy="114" r="3.2" fill="#e11d48" />
      </g>
    </VocabSvgCanvas>
  ),

  'cold (sickness)': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Person sitting wrapped in warm striped scarf with sniffly red nose */}
      <path d="M 68 166 C 74 126 98 116 130 116 C 162 116 186 126 192 166 Z" fill="#64748b" stroke={INK} strokeWidth="2.4" />
      <circle cx="130" cy="74" r="30" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 100 66 C 104 40 156 40 160 66 C 146 54 114 54 100 66 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <path d="M 116 72 Q 121 76 126 72 M 136 72 Q 141 76 146 72" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="131" cy="81" r="6" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <SweatDrop cx={133} cy={91} scale={0.55} />

      {/* Cozy red-and-amber wool scarf around neck */}
      <rect x="98" y="98" width="64" height="20" rx="9" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <rect x="138" y="110" width="16" height="36" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <line x1="112" y1="98" x2="112" y2="118" stroke="#fde047" strokeWidth="3" />
      <line x1="128" y1="98" x2="128" y2="118" stroke="#fde047" strokeWidth="3" />

      {/* Hot mug of lemon tea with rising steam on right */}
      <rect x="206" y="114" width="38" height="44" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <path d="M 244 122 A 10 10 0 0 1 244 146" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="208" cy="114" r="9" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      <path d="M 218 104 Q 214 92 222 80" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 232 106 Q 228 94 236 82" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Crumpled white tissues on left */}
      <path d="M 38 158 Q 42 142 54 148 Q 64 140 68 158 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'diabetes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Digital blood glucose meter (glucometer) on left */}
      <rect x="48" y="28" width="76" height="106" rx="18" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <rect x="60" y="42" width="52" height="46" rx="7" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <text x="86" y="72" textAnchor="middle" fill="#1e293b" fontSize="20" fontWeight="800">185</text>
      <circle cx="74" cy="108" r="6" fill="#3b82f6" />
      <circle cx="98" cy="108" r="6" fill="#3b82f6" />
      {/* Test strip inserted at bottom touching blood drop on fingertip */}
      <rect x="81" y="134" width="10" height="18" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <circle cx="86" cy="153" r="4.5" fill="#dc2626" className="vv-box vv-anim-heartbeat" />
      <path d="M 42 166 Q 86 152 118 166" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

      {/* Sleek insulin injection pen angled on right */}
      <g transform="rotate(-28 206 96)">
        <rect x="194" y="34" width="22" height="108" rx="7" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />
        <rect x="194" y="64" width="22" height="34" fill="#e0f2fe" stroke={INK} strokeWidth="2" />
        <rect x="198" y="22" width="14" height="12" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <polygon points="200,142 210,142 205,156" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <line x1="205" y1="156" x2="205" y2="168" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Two sugar cubes with caution ring at bottom-right */}
      <rect x="234" y="136" width="18" height="18" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="248" y="126" width="18" height="18" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'diarrhea': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* White porcelain toilet on the right */}
      <rect x="238" y="60" width="28" height="52" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="222" cy="116" rx="28" ry="8" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <path d="M 196 116 C 198 144 214 148 214 164 L 246 164 L 250 116 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Fast-spinning toilet paper roll on wall */}
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '184px 58px' }}>
        <circle cx="184" cy="58" r="15" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <circle cx="184" cy="58" r="5" fill="#b47b4c" stroke={INK} strokeWidth="1.8" />
      </g>
      <rect x="195" y="58" width="10" height="26" fill="#ffffff" stroke={INK} strokeWidth="1.8" />

      {/* Person clutching rumbling lower gut & rushing urgently toward toilet */}
      <g className="vv-anim-slide-right">
        {/* Speed lines */}
        <line x1="34" y1="88" x2="62" y2="88" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="28" y1="112" x2="58" y2="112" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        {/* Running legs (INK outline FIRST) */}
        <path d="M 96 124 L 74 160 M 112 124 L 138 156" fill="none" stroke={INK} strokeWidth="16.4" strokeLinecap="round" />
        <path d="M 96 124 L 74 160 M 112 124 L 138 156" fill="none" stroke="#334155" strokeWidth="11.8" strokeLinecap="round" />
        {/* Forward-leaning torso with wavy intestinal cramp lines */}
        <path d="M 88 126 L 102 78 C 106 68 128 70 130 84 L 118 126 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />
        <path d="M 98 106 Q 108 100 118 108 T 104 118" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="122" cy="56" r="18" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <SweatDrop cx={104} cy={46} scale={0.7} />
      </g>
    </VocabSvgCanvas>
  ),

  'eczema': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={146} cy={170} rx={94} ry={8} />
      {/* Bent arm highlighting inner elbow crease (antecubital fossa) */}
      <path
        d="M 52 38 L 128 118 L 238 104 L 244 142 L 112 158 L 28 62 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Dry, scaly, cracked red-pink eczema patch right in the inner elbow fold */}
      <ellipse cx="130" cy="122" rx="30" ry="16" fill="#fda4af" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="5 3" />
      {/* Geometric dry skin crack network & flakes */}
      <path
        d="M 110 120 L 124 116 L 136 124 L 150 118 M 124 116 L 120 130 M 136 124 L 140 134"
        stroke="#be123c"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="116" y="102" width="5" height="3" rx="1" fill="#fde2e4" stroke="#e11d48" strokeWidth="1" />
      <rect x="142" y="104" width="5" height="3" rx="1" fill="#fde2e4" stroke="#e11d48" strokeWidth="1" />

      {/* Soothing moisturizing cream tube squeezing white lotion onto patch */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-32 214 54)">
          <polygon points="176,46 244,36 244,72 176,62" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="206" y="40" width="18" height="28" fill="#14b8a6" />
          <rect x="166" y="50" width="10" height="8" rx="2" fill="#0d9488" stroke={INK} strokeWidth="2" />
        </g>
        {/* Soothing white cream dollop */}
        <path d="M 154 84 C 144 88 144 98 156 98 C 166 98 164 88 154 84 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'flu': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Shivering bedridden person with systemic chills, aches, and high fever */}
      <g className="vv-box vv-anim-shiver">
        <rect x="44" y="114" width="216" height="48" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <circle cx="88" cy="108" r="24" fill="#fca5a5" stroke={INK} strokeWidth="2.4" />
        <path d="M 66 100 C 70 80 106 80 110 100 C 98 92 78 92 66 100 Z" fill="#334155" stroke={INK} strokeWidth="2" />
        <path d="M 80 106 L 87 110 L 80 114 M 98 106 L 91 110 L 98 114" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Heavy blanket over aching body */}
        <path d="M 106 108 C 148 92 212 96 256 118 L 256 156 L 104 156 Z" fill="#818cf8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        {/* Systemic body-ache lightning bolts */}
        <LightningSpike x={148} y={98} rotate={-15} scale={0.85} />
        <LightningSpike x={204} y={102} rotate={20} scale={0.85} />
      </g>

      {/* High-fever thermometer badge */}
      <rect x="44" y="38" width="54" height="26" rx="13" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.2" />
      <text x="71" y="55" textAnchor="middle" fill="#dc2626" fontSize="13" fontWeight="800">39.5°</text>

      {/* Floating spiky influenza virus particles in the air */}
      {[
        [154, 52, 16, 'vv-anim-float'],
        [228, 56, 19, 'vv-anim-float-delay'],
      ].map(([vx, vy, vr, cls], idx) => (
        <g key={idx} className={`vv-box ${cls}`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <line
                key={deg}
                x1={vx}
                y1={vy}
                x2={(vx + Math.cos(rad) * (vr + 7)).toFixed(1)}
                y2={(vy + Math.sin(rad) * (vr + 7)).toFixed(1)}
                stroke="#be185d"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            )
          })}
          <circle cx={vx} cy={vy} r={vr} fill="#ec4899" stroke={INK} strokeWidth="2.2" />
          <circle cx={vx - 4} cy={vy - 4} r={vr * 0.25} fill="#fbcfe8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'food poisoning': () => (
    <VocabSvgCanvas bg="#f4fbf4">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Spoiled contaminated food plate on left */}
      <ellipse cx="82" cy="138" rx="48" ry="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 54 134 C 58 112 106 112 110 134 Z"
        fill="#84cc16"
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle cx="72" cy="126" r="4" fill="#4d7c0f" />
      <circle cx="92" cy="128" r="3.5" fill="#4d7c0f" />
      {/* Green stink fumes & bacteria zoom bubble */}
      <path d="M 68 106 Q 62 94 70 82" stroke="#65a30d" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 94 106 Q 88 94 96 82" stroke="#65a30d" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />
      <g className="vv-box vv-anim-float">
        <circle cx="78" cy="52" r="22" fill="#ecfccb" stroke="#4d7c0f" strokeWidth="2.2" />
        <rect x="66" y="45" width="14" height="6" rx="3" transform="rotate(-20 73 48)" fill="#16a34a" stroke={INK} strokeWidth="1.5" />
        <rect x="76" y="54" width="14" height="6" rx="3" transform="rotate(24 83 57)" fill="#16a34a" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Arrow from contaminated food to acute gut sickness */}
      <DirectionArrow x1={134} y1={108} x2={168} y2={108} color="#ef4444" width={3.2} head={8} />

      {/* Acutely sick green-faced person clutching cramping stomach on right */}
      <path d="M 184 166 L 192 106 C 196 92 244 92 248 106 L 256 166 Z" fill="#60a5fa" stroke={INK} strokeWidth="2.4" />
      <circle cx="220" cy="68" r="24" fill="#d9f2d0" stroke={INK} strokeWidth="2.4" />
      <path d="M 210 66 Q 214 70 218 66 M 224 66 Q 228 70 232 66" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 214 78 Q 220 73 226 78" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <PainPulseRings cx={220} cy={132} r={16} color="#ef4444" soft="#fecaca" />
    </VocabSvgCanvas>
  ),

  'hay fever': () => (
    <VocabSvgCanvas bg="#f7fee7">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Flowering spring grass & golden ragweed blossoms on left */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '58px 164px' }}>
        <path d="M 48 164 Q 44 112 62 66 M 58 164 Q 64 118 82 78 M 68 164 Q 56 124 40 92" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="62" cy="64" r="9" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="82" cy="76" r="8" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="40" cy="90" r="7" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      </g>

      {/* Wind-blown golden pollen cloud drifting right */}
      <g className="vv-anim-slide-right">
        <path d="M 88 76 Q 124 68 158 78 M 96 102 Q 132 94 164 104" stroke="#a3e635" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="7 5" />
        {[
          [104, 68], [126, 84], [148, 66], [116, 110], [144, 96], [164, 84],
        ].map(([px, py], idx) => (
          <circle key={idx} cx={px} cy={py} r="4.5" fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
        ))}
      </g>

      {/* Person on right with itchy watery red eyes & sneezing nose */}
      <path d="M 184 166 C 188 132 206 124 228 124 C 250 124 268 132 272 166 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />
      <circle cx="228" cy="84" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 200 76 C 204 50 252 50 256 76 C 244 64 212 64 200 76 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <ellipse cx="216" cy="82" rx="5.5" ry="4" fill="#fda4af" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="238" cy="82" rx="5.5" ry="4" fill="#fda4af" stroke={INK} strokeWidth="1.8" />
      <circle cx="220" cy="92" r="5.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <SweatDrop cx={210} cy={92} scale={0.55} />
    </VocabSvgCanvas>
  ),

  'high blood pressure': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Arm wrapped in navy blood pressure cuff on left */}
      <path d="M 48 38 L 62 156 L 106 156 L 96 38 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <rect x="46" y="68" width="58" height="46" rx="8" fill="#1e3a8a" stroke={INK} strokeWidth="2.4" />
      <line x1="54" y1="82" x2="96" y2="82" stroke="#60a5fa" strokeWidth="2" />
      {/* Rubber tube & inflation bulb */}
      <path d="M 104 96 C 132 96 128 144 158 136" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="122" cy="148" rx="10" ry="15" fill="#475569" stroke={INK} strokeWidth="2.2" />

      {/* Digital blood pressure monitor showing elevated 168 / 106 reading */}
      <rect x="156" y="34" width="106" height="124" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="168" y="46" width="82" height="72" rx="8" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
      <text x="200" y="76" textAnchor="middle" fill="#b91c1c" fontSize="22" fontWeight="800">168</text>
      <line x1="180" y1="84" x2="220" y2="84" stroke="#ef4444" strokeWidth="1.8" />
      <text x="200" y="108" textAnchor="middle" fill="#b91c1c" fontSize="20" fontWeight="800">106</text>
      <DirectionArrow x1={236} y1={106} x2={236} y2={58} color="#dc2626" width={3.2} head={7} />

      {/* Rapidly pounding red heart below screen */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 209 148 C 197 138 197 126 204 126 C 207 126 209 130 209 132 C 209 130 211 126 214 126 C 221 126 221 138 209 148 Z"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'indigestion': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={172} rx={78} ry={7} />
      {/* Upper torso outline */}
      <path d="M 86 24 L 218 24 L 212 168 L 92 168 Z" fill="#e2ecf9" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Esophagus & bloated stomach filled with bubbling acid reflux */}
      <path
        d="M 146 28 L 146 86 C 122 92 116 128 138 144 C 164 160 196 142 190 112 C 186 94 168 88 158 88 L 158 28"
        fill="#fed7aa"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Acid pool & rising reflux heat in lower esophagus */}
      <path d="M 125 124 Q 156 118 188 124 C 184 146 156 154 138 144 C 128 138 124 132 125 124 Z" fill="#f59e0b" />
      <rect x="148" y="56" width="8" height="42" rx="4" fill="#ef4444" className="vv-box vv-anim-flame" />

      {/* Rising acid gas bubbles */}
      <circle cx="152" cy="98" r="4.5" fill="#fde047" stroke="#b45309" strokeWidth="1.5" className="vv-anim-steam" />
      <circle cx="162" cy="112" r="5.5" fill="#fde047" stroke="#b45309" strokeWidth="1.5" className="vv-anim-steam-2" />
      <circle cx="142" cy="116" r="4" fill="#fde047" stroke="#b45309" strokeWidth="1.5" className="vv-anim-steam" />

      {/* Outward bloating pressure arrows */}
      <DirectionArrow x1={116} y1={118} x2={98} y2={118} color="#ea580c" width={2.8} head={6} />
      <DirectionArrow x1={194} y1={118} x2={212} y2={118} color="#ea580c" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'infection': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={172} rx={108} ry={7} />
      {/* Skin/tissue cross-section with breach in epidermis */}
      <path
        d="M 32 88 L 132 88 L 142 104 L 162 104 L 172 88 L 272 88 L 272 162 L 32 162 Z"
        fill="#fde2e4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Healthy cells on left & right */}
      {[56, 86, 218, 248].map((cx) => (
        <rect key={cx} x={cx - 12} y="116" width="24" height="28" rx="8" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.6" />
      ))}

      {/* Expanding crimson infected zone & multiplying microbes */}
      <PainPulseRings cx={152} cy={126} r={28} color="#dc2626" soft="#fca5a5" />
      {/* Invading green bacteria entering breach & spreading outward */}
      <DirectionArrow x1={152} y1={34} x2={152} y2={78} color="#16a34a" width={3} head={7} />
      <DirectionArrow x1={124} y1={128} x2={104} y2={128} color="#dc2626" width={2.6} head={6} />
      <DirectionArrow x1={180} y1={128} x2={200} y2={128} color="#dc2626" width={2.6} head={6} />

      <g className="vv-box vv-anim-float">
        {[
          [144, 52, -25],
          [164, 62, 30],
          [142, 120, 18],
          [160, 128, -32],
          [150, 138, 8],
        ].map(([bx, by, rot], idx) => (
          <rect
            key={idx}
            x={bx - 7}
            y={by - 3.5}
            width="14"
            height="7"
            rx="3.5"
            transform={`rotate(${rot} ${bx} ${by})`}
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="1.6"
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'insomnia': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Night bedroom window with moon & stars */}
      <rect x="30" y="22" width="66" height="66" rx="8" fill="#1e1b4b" stroke="#64748b" strokeWidth="2.4" />
      <CrescentMoon cx={58} cy={52} r={15} />
      <StarFourPoint cx={80} cy={38} r={5} className="vv-anim-twinkle" />
      <StarFourPoint cx={44} cy={72} r={4} className="vv-anim-twinkle-2" />

      {/* Late-night ticking wall clock (3:00 AM) */}
      <AnalogClockDial
        cx={248}
        cy={56}
        r={26}
        hourAngle={90}
        minuteAngle={0}
        animateMinute
        rimColor="#60a5fa"
      />

      {/* Bed & wide-awake exhausted person staring up */}
      <rect x="54" y="128" width="196" height="44" rx="12" fill="#334155" stroke="#94a3b8" strokeWidth="2.2" />
      <rect x="66" y="108" width="66" height="28" rx="12" fill="#e2e8f0" />
      <circle cx="152" cy="112" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      {/* Huge wide-open bloodshot eyes with dark purple under-eye circles */}
      <path d="M 132 114 A 8 6 0 0 0 148 114 M 156 114 A 8 6 0 0 0 172 114" stroke="#6d28d9" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="140" cy="108" r="7.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="164" cy="108" r="7.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="140" cy="108" r="2.5" fill={INK} />
      <circle cx="164" cy="108" r="2.5" fill={INK} />
      <line x1="134" y1="108" x2="137" y2="108" stroke="#ef4444" strokeWidth="1.3" />
      <line x1="167" y1="108" x2="170" y2="108" stroke="#ef4444" strokeWidth="1.3" />
      <path d="M 145 124 Q 152 120 159 124" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Crossed-out sleep sheep/moon thought bubble above head */}
      <circle cx="152" cy="52" r="20" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
      <CrescentMoon cx={150} cy={52} r={9} />
      <line x1="138" y1="66" x2="166" y2="38" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'measles': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={142} cy={170} rx={86} ry={8} />
      {/* Upper body & neck with downward-spreading confluent blotchy red measles rash */}
      <path d="M 78 168 L 88 114 C 92 98 114 92 140 92 C 166 92 188 98 192 114 L 202 168 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <rect x="126" y="76" width="28" height="24" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="140" cy="56" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 112 48 C 116 24 164 24 168 48 C 156 38 124 38 112 48 Z" fill="#334155" stroke={INK} strokeWidth="2" />

      {/* Red conjunctivitis eyes & dense confluent blotchy red-brown maculopapular rash */}
      <ellipse cx="130" cy="54" rx="5" ry="3.5" fill="#fca5a5" stroke={INK} strokeWidth="1.6" />
      <ellipse cx="150" cy="54" rx="5" ry="3.5" fill="#fca5a5" stroke={INK} strokeWidth="1.6" />
      {[
        [122, 46, 4], [158, 46, 4], [120, 62, 5], [134, 66, 4.5], [148, 65, 5], [160, 60, 4.5],
        [134, 86, 4.5], [146, 88, 4], [112, 112, 6], [128, 108, 5.5], [146, 114, 6.5],
        [164, 110, 5.5], [104, 128, 5], [122, 126, 6], [140, 130, 5.5], [158, 128, 6],
        [176, 126, 5], [116, 146, 4.5], [138, 148, 5], [162, 146, 4.5],
      ].map(([mx, my, mr], idx) => (
        <circle key={idx} cx={mx} cy={my} r={mr} fill="#dc2626" opacity="0.72" />
      ))}

      {/* Downward rash-spread indicator + high-fever badge on right */}
      <DirectionArrow x1={222} y1={98} x2={222} y2={150} color="#dc2626" width={3} head={7} />
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="236" cy="58" r="24" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.4" />
        <text x="236" y="63" textAnchor="middle" fill="#b91c1c" fontSize="13" fontWeight="800">39.8°</text>
      </g>
    </VocabSvgCanvas>
  ),

  'mumps': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={172} rx={76} ry={8} />
      {/* Shoulders */}
      <path d="M 90 168 C 96 138 120 130 152 130 C 184 130 208 138 214 168 Z" fill="#60a5fa" stroke={INK} strokeWidth="2.4" />

      {/* Head with dramatically puffed-out swollen parotid glands on both lower cheeks */}
      <path
        d="M 118 82 C 118 52 186 52 186 82 C 210 88 214 124 184 128 C 168 130 136 130 120 128 C 90 124 94 88 118 82 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Pulsing warm pink swelling on both parotid glands */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '152px 108px' }}>
        <circle cx="112" cy="108" r="16" fill="#fb7185" opacity="0.65" />
        <circle cx="192" cy="108" r="16" fill="#fb7185" opacity="0.65" />
      </g>

      {/* Hair, eyes & sad expression */}
      <path d="M 118 78 C 122 50 182 50 186 78 C 172 66 132 66 118 78 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <circle cx="138" cy="86" r="2.8" fill={INK} />
      <circle cx="166" cy="86" r="2.8" fill={INK} />
      <path d="M 145 106 Q 152 101 159 106" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Classic white cloth jaw-wrap bandage tied in a bow on top of the head (INK outline FIRST) */}
      <path
        d="M 112 68 C 92 94 98 134 152 136 C 206 134 212 94 192 68"
        fill="none"
        stroke={INK}
        strokeWidth="15.4"
        strokeLinecap="round"
      />
      <path
        d="M 112 68 C 92 94 98 134 152 136 C 206 134 212 94 192 68"
        fill="none"
        stroke="#ffffff"
        strokeWidth="10.8"
        strokeLinecap="round"
      />
      {/* Top bow knot */}
      <ellipse cx="138" cy="40" rx="14" ry="7" transform="rotate(-24 138 40)" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="166" cy="40" rx="14" ry="7" transform="rotate(24 166 40)" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="152" cy="48" r="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'stress': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={172} rx={82} ry={8} />
      {/* Heavy external pressure arrows pressing inward */}
      <DirectionArrow x1={40} y1={88} x2={82} y2={98} color="#ef4444" width={3.4} head={8} />
      <DirectionArrow x1={264} y1={88} x2={222} y2={98} color="#ef4444" width={3.4} head={8} />

      {/* Chaotic knotted scribble storm cloud & sparks hovering over head */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 112 48 C 102 28 136 18 148 38 C 160 16 196 24 186 46 C 206 50 192 72 168 64 C 152 74 126 70 118 58 C 98 62 98 44 112 48 Z"
          fill="none"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M 124 44 C 148 26 178 58 136 58 C 118 58 164 24 176 48"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <LightningSpike x={102} y={46} rotate={-55} scale={0.85} />
        <LightningSpike x={202} y={46} rotate={55} scale={0.85} />
      </g>

      {/* Overwhelmed person clutching hair/temples */}
      <path d="M 94 168 C 100 138 122 130 152 130 C 182 130 204 138 210 168 Z" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <circle cx="152" cy="102" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="141" cy="98" r="5.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="163" cy="98" r="5.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="141" cy="98" r="2" fill={INK} />
      <circle cx="163" cy="98" r="2" fill={INK} />
      <polyline points="140,114 146,110 152,114 158,110 164,114" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Hands gripping sides of head (INK outline FIRST) */}
      <path d="M 102 162 L 116 98 M 202 162 L 188 98" fill="none" stroke={INK} strokeWidth="14.4" strokeLinecap="round" />
      <path d="M 102 162 L 116 98 M 202 162 L 188 98" fill="none" stroke="#fbd3b4" strokeWidth="9.8" strokeLinecap="round" />
      <circle cx="118" cy="96" r="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
      <circle cx="186" cy="96" r="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
      <SweatDrop cx={186} cy={80} scale={0.75} />
    </VocabSvgCanvas>
  ),

  'tonsillitis': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} />
      {/* Wide-open mouth outer lips & oral cavity */}
      <rect x="68" y="28" width="168" height="124" rx="56" fill="#f43f5e" stroke={INK} strokeWidth="2.6" />
      <rect x="82" y="42" width="140" height="96" rx="44" fill="#450a0a" stroke={INK} strokeWidth="2.2" />

      {/* Upper & lower teeth rows */}
      <path d="M 104 42 L 200 42 L 194 56 L 110 56 Z" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 110 124 L 194 124 L 200 138 L 104 138 Z" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Palatine arch & central uvula */}
      <path
        d="M 96 112 C 98 66 138 62 144 82 C 146 92 158 92 160 82 C 166 62 206 66 208 112"
        fill="none"
        stroke="#fb7185"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Two huge, swollen, bright-red inflamed tonsils with white exudate spots */}
      <g className="vv-pivot vv-anim-heartbeat" style={{ transformOrigin: '152px 94px' }}>
        <ellipse cx="114" cy="94" rx="18" ry="22" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
        <circle cx="110" cy="88" r="3" fill="#fef9c3" />
        <circle cx="118" cy="98" r="3.5" fill="#fef9c3" />
        <circle cx="109" cy="103" r="2.5" fill="#fef9c3" />

        <ellipse cx="190" cy="94" rx="18" ry="22" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
        <circle cx="194" cy="88" r="3" fill="#fef9c3" />
        <circle cx="186" cy="98" r="3.5" fill="#fef9c3" />
        <circle cx="195" cy="103" r="2.5" fill="#fef9c3" />
      </g>

      {/* Pink tongue & wooden tongue depressor stick */}
      <ellipse cx="152" cy="122" rx="38" ry="14" fill="#fb7185" stroke={INK} strokeWidth="2.2" />
      <rect x="138" y="116" width="28" height="54" rx="12" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'virus': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Microscope viewport ring */}
      <circle cx="152" cy="96" r="78" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="8 5" />

      {/* Smaller background satellite virions */}
      <g className="vv-box vv-anim-float">
        <circle cx="66" cy="54" r="12" fill="#0d9488" stroke="#5eead4" strokeWidth="1.8" />
        <circle cx="238" cy="138" r="14" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="1.8" />
      </g>

      {/* Central detailed virion with rotating spike glycoproteins */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          const x1 = 152 + Math.cos(a) * 34
          const y1 = 96 + Math.sin(a) * 34
          const x2 = 152 + Math.cos(a) * 50
          const y2 = 96 + Math.sin(a) * 50
          return (
            <g key={i}>
              <line x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#f43f5e" strokeWidth="3.4" strokeLinecap="round" />
              <circle cx={x2.toFixed(1)} cy={y2.toFixed(1)} r="5" fill="#fb7185" stroke="#881337" strokeWidth="1.6" />
            </g>
          )
        })}
      </g>
      <circle cx="152" cy="96" r="35" fill="#14b8a6" stroke="#ccfbf1" strokeWidth="2.4" />
      <circle cx="152" cy="96" r="22" fill="#0f766e" />
      {/* Helical genetic RNA strand inside core */}
      <path d="M 136 96 Q 144 84 152 96 T 168 96" fill="none" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Seeking help (3 terms)
     ======================================================================== */

  'doctor': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />
      {/* Blue V-neck medical scrubs & crisp white lab coat */}
      <path d="M 82 168 L 90 108 C 94 92 118 86 152 86 C 186 86 210 92 214 108 L 222 168 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <polygon points="134,86 152,126 170,86" fill="#2563eb" stroke={INK} strokeWidth="2" />
      {/* Coat lapels */}
      <polyline points="130,86 122,118 152,128 182,118 174,86" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Friendly physician head */}
      <circle cx="152" cy="54" r="26" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 126 48 C 130 24 174 24 178 48 C 166 38 138 38 126 48 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="143" cy="54" r="2.6" fill={INK} />
      <circle cx="161" cy="54" r="2.6" fill={INK} />
      <path d="M 144 65 Q 152 71 160 65" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Stethoscope draped around neck */}
      <path
        d="M 130 88 C 118 112 120 134 128 142 M 174 88 C 186 112 182 128 174 134"
        fill="none"
        stroke="#334155"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="128" cy="144" r="7.5" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <circle cx="128" cy="144" r="3" fill="#64748b" />
      <MedicalCross cx={184} cy={148} r={8} />

      {/* Medical clipboard held firmly on right with thumb/hand */}
      <rect x="208" y="114" width="36" height="46" rx="5" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <rect x="219" y="110" width="14" height="7" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
      <rect x="214" y="122" width="24" height="32" rx="2" fill="#ffffff" />
      <line x1="218" y1="130" x2="234" y2="130" stroke="#94a3b8" strokeWidth="2" />
      <line x1="218" y1="138" x2="234" y2="138" stroke="#94a3b8" strokeWidth="2" />
      <ellipse cx="211" cy="144" rx="7.5" ry="5.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'ER': () => (
    <VocabSvgCanvas bg="#1e293b">
      <GroundShadow cx={152} cy={172} rx={124} ry={8} opacity={0.25} />
      {/* Hospital trauma bay entrance on right */}
      <rect x="148" y="38" width="132" height="126" rx="8" fill="#f8fafc" stroke={INK} strokeWidth="2.5" />
      <rect x="144" y="34" width="140" height="28" rx="6" fill="#dc2626" stroke={INK} strokeWidth="2.4" />
      {/* Live ECG QRS waveform across emergency canopy */}
      <polyline
        points="154,48 176,48 182,39 188,57 194,42 200,48 232,48"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="258" cy="48" r="11" fill="#ffffff" />
      <MedicalCross cx={258} cy={48} r={7.5} stroke="none" />

      {/* Flashing emergency beacon on roof */}
      <PainPulseRings cx={214} cy={22} r={12} color="#ef4444" soft="#fca5a5" />
      <path d="M 206 34 L 208 20 A 6 6 0 0 1 220 20 L 222 34 Z" fill="#ef4444" stroke={INK} strokeWidth="2" />

      {/* Illuminated automatic trauma double doors */}
      <rect x="172" y="84" width="84" height="80" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
      <line x1="214" y1="84" x2="214" y2="164" stroke={INK} strokeWidth="2.4" />

      {/* Rushing white-and-red emergency ambulance arriving on left */}
      <g className="vv-anim-slide-right">
        <path
          d="M 26 92 L 104 92 L 126 116 L 126 152 L 26 152 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon points="100,98 120,116 100,116" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
        <rect x="26" y="124" width="100" height="10" fill="#ef4444" />
        <MedicalCross cx={62} cy={110} r={9} />
        {/* Flashing ambulance siren */}
        <rect x="78" y="84" width="14" height="8" rx="3" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <circle cx="48" cy="154" r="11" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <circle cx="48" cy="154" r="4.5" fill="#cbd5e1" />
        <circle cx="104" cy="154" r="11" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <circle cx="104" cy="154" r="4.5" fill="#cbd5e1" />
      </g>
    </VocabSvgCanvas>
  ),

  'urgent care': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Friendly daytime walk-in Urgent Care neighborhood clinic */}
      <rect x="64" y="54" width="184" height="110" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="58" y="50" width="196" height="22" rx="7" fill="#0d9488" stroke={INK} strokeWidth="2.4" />

      {/* Signature Urgent Care header badge: Clock + Medical Cross (fast same-day care) */}
      <rect x="112" y="18" width="88" height="36" rx="18" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <AnalogClockDial cx={136} cy={36} r={13} hourAngle={-60} minuteAngle={60} animateMinute rimColor="#0d9488" />
      <MedicalCross cx={174} cy={36} r={11} fill="#ef4444" />

      {/* Open walk-in doorway on left & reception triage window on right */}
      <rect x="86" y="90" width="54" height="74" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <rect x="160" y="90" width="68" height="44" rx="6" fill="#e0f2fe" stroke={INK} strokeWidth="2.2" />
      {/* Welcoming clinician at triage desk */}
      <circle cx="194" cy="108" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />
      <path d="M 180 134 C 182 122 206 122 208 134 Z" fill="#14b8a6" stroke={INK} strokeWidth="1.8" />

      {/* Walk-in patient with minor wrist bandage stepping straight inside */}
      <DirectionArrow x1={30} y1={132} x2={68} y2={132} color="#0d9488" width={3.2} head={8} className="vv-anim-slide-right" />
      <circle cx="96" cy="112" r="10" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 84 162 L 88 124 L 104 124 L 108 162 Z" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <rect x="102" y="132" width="10" height="7" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
