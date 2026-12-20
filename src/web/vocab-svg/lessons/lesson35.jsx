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
   Lesson 35: Working conditions (48 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

const INK = '#1e2f47'

function FocalBeacon({ cx, cy, r = 34, color = '#3b82f6', arrowY = null }) {
  const topY = arrowY !== null ? arrowY : cy - r - 12
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} opacity="0.14" className="vv-box vv-anim-rays" />
      <circle
        cx={cx}
        cy={cy}
        r={r - 4}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="5 4"
        opacity="0.75"
      />
      <g className="vv-box vv-anim-bounce">
        <path
          d={`M ${cx} ${topY + 10} L ${cx - 7} ${topY} L ${cx + 7} ${topY} Z`}
          fill={color}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
    </g>
  )
}

function PersonBust({
  cx,
  cy,
  scale = 1,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  hairStyle = 'short',
  shirt = '#3b82f6',
  jacket = null,
  tie = null,
  lanyard = null,
  apron = null,
  glasses = false,
  expr = 'smile',
  opacity = 1,
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={opacity}>
      {/* Shoulders & Torso */}
      <path
        d="M -26 44 C -26 24 -15 17 0 17 C 15 17 26 24 26 44 Z"
        fill={shirt}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {jacket && (
        <g>
          <path
            d="M -26 44 C -26 24 -15 17 -4 17 L -2 44 Z"
            fill={jacket}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 26 44 C 26 24 15 17 4 17 L 2 44 Z"
            fill={jacket}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      )}
      {/* Neck */}
      <rect x="-5.5" y="10" width="11" height="10" rx="4" fill={skin} stroke={INK} strokeWidth="2" />
      {tie && (
        <polygon
          points="0,19 -4,25 0,42 4,25"
          fill={tie}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      {apron && (
        <g>
          <path
            d="M -14 21 L -16 44 L 16 44 L 14 21 Z"
            fill={apron}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="-11" y1="18" x2="-11" y2="23" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="11" y1="18" x2="11" y2="23" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {lanyard && (
        <g>
          <path d="M -8 18 L 0 30 L 8 18" fill="none" stroke={lanyard} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="-6" y="29" width="12" height="13" rx="2.5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <rect x="-3.5" y="32" width="7" height="4" rx="1" fill={lanyard} />
        </g>
      )}

      {/* Back hair for bob/bun */}
      {hairStyle === 'bob' && (
        <path
          d="M -17 -3 C -20 8 -19 16 -13 17 L 13 17 C 19 16 20 8 17 -3 Z"
          fill={hair}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'bun' && (
        <circle cx="0" cy="-19" r="7.5" fill={hair} stroke={INK} strokeWidth="2.2" />
      )}

      {/* Ears & Head */}
      <circle cx="-14.5" cy="0" r="3.5" fill={skin} stroke={INK} strokeWidth="2" />
      <circle cx="14.5" cy="0" r="3.5" fill={skin} stroke={INK} strokeWidth="2" />
      <circle cx="0" cy="-1" r="14.5" fill={skin} stroke={INK} strokeWidth="2.3" />

      {/* Top Hair */}
      {hairStyle === 'short' && (
        <path
          d="M -14.5 -3 C -15 -15 -7 -18 2 -17 C 11 -17 15 -11 14.5 -3 C 10 -8 4 -9 -3 -8 C -9 -7 -12 -5 -14.5 -3 Z"
          fill={hair}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'parted' && (
        <path
          d="M -14.5 -2 C -15 -15 -6 -18 4 -17 C 12 -16 15 -10 14.5 -2 C 11 -7 6 -10 -4 -8 C -8 -7 -12 -4 -14.5 -2 Z"
          fill={hair}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {(hairStyle === 'bob' || hairStyle === 'bun') && (
        <path
          d="M -14.5 -2 C -14 -14 -6 -17 0 -17 C 6 -17 14 -14 14.5 -2 C 9 -8 3 -9 0 -6 C -4 -9 -9 -8 -14.5 -2 Z"
          fill={hair}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'balding' && (
        <path
          d="M -14.5 -2 C -15 -8 -12 -11 -9 -9 M 14.5 -2 C 15 -8 12 -11 9 -9"
          fill="none"
          stroke={hair}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}

      {/* Eyes */}
      <circle cx="-5" cy="-1.5" r="1.7" fill={INK} />
      <circle cx="5" cy="-1.5" r="1.7" fill={INK} />

      {glasses && (
        <g stroke={INK} strokeWidth="1.6" fill="none">
          <circle cx="-5" cy="-1.5" r="4.2" fill="#ffffff" fillOpacity="0.35" />
          <circle cx="5" cy="-1.5" r="4.2" fill="#ffffff" fillOpacity="0.35" />
          <line x1="-0.8" y1="-1.5" x2="0.8" y2="-1.5" />
        </g>
      )}

      {/* Brows & Mouth */}
      {expr === 'smile' && (
        <path d="M -4.5 5 Q 0 9 4.5 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      )}
      {expr === 'calm' && (
        <line x1="-3.5" y1="5.5" x2="3.5" y2="5.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      )}
      {expr === 'sad' && (
        <path d="M -4.5 7.5 Q 0 4 4.5 7.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      )}
      {expr === 'stern' && (
        <g>
          <line x1="-8" y1="-6.5" x2="-2.5" y2="-4.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-6.5" x2="2.5" y2="-4.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -4.5 7 Q 0 4.5 4.5 7" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {expr === 'sick' && (
        <g>
          <circle cx="-8.5" cy="2.5" r="2.6" fill="#fb7185" opacity="0.55" />
          <circle cx="8.5" cy="2.5" r="2.6" fill="#fb7185" opacity="0.55" />
          <path d="M -4 6.5 Q 0 4 4 6.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
    </g>
  )
}

function DollarBill({ x, y, w = 60, h = 30, rotate = 0, className = '' }) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g
      transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}
      className={className || undefined}
    >
      <rect x={x} y={y} width={w} height={h} rx="5" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.2" />
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx="3" fill="none" stroke="#16a34a" strokeWidth="1.4" />
      <ellipse cx={cx} cy={cy} rx={h * 0.34} ry={h * 0.36} fill="#86efac" stroke="#15803d" strokeWidth="1.6" />
      <text
        x={cx}
        y={cy + 4.5}
        textAnchor="middle"
        fill="#14532d"
        fontSize="13"
        fontWeight="800"
      >
        $
      </text>
    </g>
  )
}

function CoinStack({ cx, cy, count = 3, r = 12 }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const y = cy - i * 6
        return (
          <g key={i}>
            <path
              d={`M ${cx - r} ${y} L ${cx - r} ${y + 5} A ${r} 4.5 0 0 0 ${cx + r} ${y + 5} L ${cx + r} ${y} Z`}
              fill="#d97706"
              stroke={INK}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <ellipse cx={cx} cy={y} rx={r} ry="4.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
            <ellipse cx={cx - 3} cy={y - 1} rx={r * 0.42} ry="1.5" fill="#fef9c3" opacity="0.8" />
          </g>
        )
      })}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: People and organizations at work (12 terms)
     ======================================================================== */
  'apprentice': () => (
    <VocabSvgCanvas bg="#f7f5ef">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Master craftsperson (left, muted context) guiding at workbench */}
      <PersonBust
        cx={88}
        cy={78}
        scale={0.98}
        skin="#dfa378"
        hair="#475569"
        hairStyle="parted"
        shirt="#e2e8f0"
        apron="#85532c"
        glasses
        expr="smile"
        opacity={0.82}
      />
      {/* Pointing guiding arm from master */}
      <path
        d="M 108 104 Q 126 100 140 108"
        fill="none"
        stroke={INK}
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <path
        d="M 108 104 Q 126 100 140 108"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <circle cx="143" cy="109" r="4.5" fill="#dfa378" stroke={INK} strokeWidth="2" />

      {/* Highlighted young apprentice (right) learning craft */}
      <FocalBeacon cx={208} cy={86} r={42} color="#f59e0b" arrowY={22} />
      <PersonBust
        cx={208}
        cy={84}
        scale={0.9}
        skin="#fbd3b4"
        hair="#92400e"
        hairStyle="short"
        shirt="#dbeafe"
        apron="#f59e0b"
        expr="smile"
      />
      {/* Trainee sprout emblem on apprentice apron */}
      <path d="M 208 118 L 208 111" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
      <path d="M 208 113 Q 202 109 204 105 Q 209 107 208 113 Z" fill="#22c55e" />
      <path d="M 208 113 Q 214 109 212 105 Q 207 107 208 113 Z" fill="#4ade80" />

      {/* Shared wooden workbench + workpiece & tapping mallet */}
      <rect x="44" y="126" width="216" height="12" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <rect x="58" y="138" width="12" height="30" rx="2" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="234" y="138" width="12" height="30" rx="2" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      {/* Crafted gear/dovetail block on bench */}
      <rect x="156" y="112" width="28" height="14" rx="3" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      {/* Apprentice mallet tapping */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '198px 116px' }}>
        <line x1="198" y1="116" x2="178" y2="102" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
        <rect
          x="169"
          y="94"
          width="16"
          height="11"
          rx="2.5"
          transform="rotate(-32 177 99)"
          fill="#64748b"
          stroke={INK}
          strokeWidth="2"
        />
        <circle cx="198" cy="116" r="4.8" fill="#fbd3b4" stroke={INK} strokeWidth="1.9" />
      </g>
    </VocabSvgCanvas>
  ),

  'assistant': () => (
    <VocabSvgCanvas bg="#f2f7fd">
      <GroundShadow cx={152} cy={166} rx={112} ry={8} />
      {/* Lead executive at desk (left, muted context) */}
      <PersonBust
        cx={86}
        cy={76}
        scale={1.02}
        skin="#f3c19d"
        hair="#334155"
        hairStyle="parted"
        shirt="#ffffff"
        jacket="#475569"
        tie="#64748b"
        expr="calm"
        opacity={0.75}
      />
      {/* Highlighted assistant right beside them with clipboard & organized handoff */}
      <FocalBeacon cx={206} cy={84} r={44} color="#285bcc" arrowY={20} />
      <PersonBust
        cx={208}
        cy={82}
        scale={0.94}
        skin="#fbd3b4"
        hair="#1e2f47"
        hairStyle="bob"
        shirt="#dbeafe"
        jacket="#285bcc"
        lanyard="#0d9488"
        expr="smile"
      />
      {/* Executive desk */}
      <rect x="38" y="124" width="110" height="40" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
      <rect x="64" y="98" width="42" height="26" rx="4" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <line x1="85" y1="124" x2="85" y2="118" stroke={INK} strokeWidth="3" />

      {/* Assistant holding checklist clipboard */}
      <g transform="translate(226, 98)">
        <rect x="0" y="0" width="28" height="36" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="2.1" />
        <rect x="4" y="5" width="20" height="27" rx="2" fill="#ffffff" />
        <rect x="8" y="-3" width="12" height="6" rx="2" fill="#64748b" stroke={INK} strokeWidth="1.6" />
        <path d="M 7 13 L 10 16 L 15 10" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 7 23 L 10 26 L 15 20" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Folder & warm mug being handed smoothly to the lead */}
      <g className="vv-box vv-anim-slide-left">
        <rect x="144" y="102" width="32" height="22" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <path d="M 144 106 L 156 106 L 159 102" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
        <DirectionArrow x1={182} y1={92} x2={144} y2={92} color="#285bcc" width={2.8} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'client': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={116} ry={8} />
      {/* Highlighted Client on the left (visiting customer/patron with briefcase) */}
      <FocalBeacon cx={92} cy={84} r={44} color="#0d9488" arrowY={20} />
      <PersonBust
        cx={90}
        cy={82}
        scale={0.98}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="bob"
        shirt="#fef3c7"
        jacket="#0d9488"
        expr="smile"
      />
      {/* Client's leather briefcase beside chair */}
      <rect x="34" y="132" width="34" height="24" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <path d="M 44 132 V 127 H 58 V 132" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="48" y="141" width="6" height="5" rx="1" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />

      {/* Advisor / Lawyer across the consultation table (right, muted context) */}
      <PersonBust
        cx={216}
        cy={82}
        scale={0.96}
        skin="#dfa378"
        hair="#1e2f47"
        hairStyle="short"
        shirt="#ffffff"
        jacket="#475569"
        tie="#94a3b8"
        glasses
        expr="smile"
        opacity={0.76}
      />

      {/* Consultation table between them + proposal contract */}
      <rect x="74" y="126" width="156" height="10" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <rect x="96" y="136" width="10" height="28" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <rect x="198" y="136" width="10" height="28" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2" />

      {/* Proposal document angled toward client + welcoming star */}
      <g className="vv-box vv-anim-float">
        <rect x="130" y="102" width="42" height="24" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <line x1="137" y1="110" x2="164" y2="110" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="137" y1="116" x2="156" y2="116" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="164" cy="118" r="3.5" fill="#fbbf24" />
      </g>
      <StarFourPoint cx={136} cy={66} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'co-worker': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={120} ry={8} />
      {/* Worker A at left monitor (context peer) */}
      <PersonBust
        cx={92}
        cy={82}
        scale={0.94}
        skin="#f3c19d"
        hair="#334155"
        hairStyle="short"
        shirt="#cbd5e1"
        lanyard="#64748b"
        expr="smile"
        opacity={0.78}
      />
      {/* Highlighted Co-worker right beside at shared desk */}
      <FocalBeacon cx={208} cy={82} r={43} color="#285bcc" arrowY={18} />
      <PersonBust
        cx={208}
        cy={82}
        scale={0.94}
        skin="#fbd3b4"
        hair="#b45309"
        hairStyle="bun"
        shirt="#dbeafe"
        jacket="#285bcc"
        lanyard="#3b82f6"
        expr="smile"
      />

      {/* Shared continuous office workstation desk + center divider */}
      <rect x="34" y="126" width="236" height="11" rx="4" fill="#f5ead6" stroke={INK} strokeWidth="2.3" />
      <line x1="152" y1="98" x2="152" y2="126" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <rect x="52" y="137" width="9" height="27" rx="2" fill="#64748b" stroke={INK} strokeWidth="2" />
      <rect x="243" y="137" width="9" height="27" rx="2" fill="#64748b" stroke={INK} strokeWidth="2" />

      {/* Matching dual monitors on shared desk */}
      <rect x="54" y="102" width="36" height="24" rx="3.5" fill="#475569" stroke={INK} strokeWidth="2" />
      <rect x="214" y="102" width="36" height="24" rx="3.5" fill="#285bcc" stroke={INK} strokeWidth="2" />

      {/* Friendly chat bubble exchanged across partition */}
      <g className="vv-box vv-anim-float">
        <rect x="132" y="54" width="40" height="24" rx="8" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" />
        <polygon points="160,78 168,85 166,78" fill="#ffffff" stroke="#285bcc" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="144" cy="66" r="2.3" fill="#285bcc" />
        <circle cx="152" cy="66" r="2.3" fill="#285bcc" />
        <circle cx="160" cy="66" r="2.3" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'colleague': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Glass strategy board in center background */}
      <rect x="88" y="26" width="128" height="76" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.3" />
      <rect x="94" y="32" width="116" height="64" rx="4" fill="#f1f5f9" />
      {/* Chart & nodes on board */}
      <polyline
        points="106,80 128,64 148,70 174,46 194,50"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="128" cy="64" r="3.5" fill="#0d9488" />
      <circle cx="174" cy="46" r="3.5" fill="#f59e0b" />

      {/* Left specialist & Right highlighted fellow colleague collaborating */}
      <PersonBust
        cx={74}
        cy={112}
        scale={0.96}
        skin="#dfa378"
        hair="#1e2f47"
        hairStyle="parted"
        shirt="#ffffff"
        jacket="#334155"
        tie="#0d9488"
        glasses
        expr="smile"
        opacity={0.82}
      />
      <FocalBeacon cx={228} cy={112} r={42} color="#7c3aed" arrowY={48} />
      <PersonBust
        cx={228}
        cy={112}
        scale={0.96}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="bob"
        shirt="#ede9fe"
        jacket="#7c3aed"
        lanyard="#7c3aed"
        glasses
        expr="smile"
      />

      {/* Bidirectional professional peer link arc */}
      <path
        d="M 114 126 Q 152 108 190 126"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="2.8"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <StarFourPoint cx={152} cy={110} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'company': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={118} ry={9} />
      {/* Left & right corporate annex wings */}
      <rect x="52" y="78" width="52" height="86" rx="5" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <rect x="200" y="78" width="52" height="86" rx="5" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      {[92, 114, 136].map((wy) => (
        <g key={wy}>
          <rect x="64" y={wy} width="12" height="12" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <rect x="82" y={wy} width="12" height="12" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <rect x="210" y={wy} width="12" height="12" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <rect x="228" y={wy} width="12" height="12" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
        </g>
      ))}

      {/* Central main corporate tower */}
      <rect x="98" y="34" width="108" height="130" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="108" y="56" width="88" height="76" rx="4" fill={`url(#${uid}-glass)`} stroke={INK} strokeWidth="2" />
      {/* Glass curtain mullions */}
      <line x1="137" y1="56" x2="137" y2="132" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="167" y1="56" x2="167" y2="132" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="108" y1="81" x2="196" y2="81" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="108" y1="106" x2="196" y2="106" stroke="#dbeafe" strokeWidth="1.8" />
      {/* Specular diagonal reflection */}
      <line x1="116" y1="64" x2="130" y2="78" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />

      {/* Geometric diamond brand logo at crown */}
      <circle cx="152" cy="34" r="15" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <polygon points="152,25 160,34 152,43 144,34" fill="#ffffff" stroke={INK} strokeWidth="1.8" />

      {/* Entrance revolving doors + courtyard trees */}
      <rect x="136" y="140" width="32" height="24" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="140" x2="152" y2="164" stroke={INK} strokeWidth="2" />
      <circle cx="40" cy="144" r="12" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <line x1="40" y1="154" x2="40" y2="164" stroke={INK} strokeWidth="2.4" />
      <circle cx="264" cy="144" r="12" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <line x1="264" y1="154" x2="264" y2="164" stroke={INK} strokeWidth="2.4" />
      <line x1="26" y1="164" x2="278" y2="164" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'employee': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      {/* Muted employer/company silhouette in background left */}
      <g opacity="0.55">
        <rect x="34" y="42" width="66" height="116" rx="5" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
        {[56, 78, 100, 122].map((y) => (
          <g key={y}>
            <rect x="46" y={y} width="16" height="12" rx="2" fill="#f8fafc" />
            <rect x="72" y={y} width="16" height="12" rx="2" fill="#f8fafc" />
          </g>
        ))}
      </g>

      {/* Highlighted individual Employee in foreground center-right + ID badge zoom */}
      <FocalBeacon cx={166} cy={98} r={48} color="#16a34a" arrowY={24} />
      <PersonBust
        cx={166}
        cy={94}
        scale={1.08}
        skin="#fbd3b4"
        hair="#1e2f47"
        hairStyle="short"
        shirt="#dcfce7"
        jacket="#16a34a"
        lanyard="#15803d"
        expr="smile"
      />

      {/* Zoomed crisp ID Staff Badge callout on right */}
      <g transform="translate(226, 56)" className="vv-box vv-anim-float">
        <path d="M 22 -14 L 22 4" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <rect x="0" y="2" width="44" height="56" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <rect x="0" y="2" width="44" height="13" rx="6" fill="#16a34a" />
        <circle cx="22" cy="30" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />
        <path d="M 11 48 C 11 40 33 40 33 48" fill="#285bcc" stroke={INK} strokeWidth="1.8" />
        <line x1="10" y1="53" x2="34" y2="53" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'employer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={116} ry={8} />
      {/* Highlighted Employer / Business Owner on left behind hiring desk */}
      <FocalBeacon cx={96} cy={84} r={46} color="#285bcc" arrowY={18} />
      <PersonBust
        cx={96}
        cy={80}
        scale={1.08}
        skin="#f3c19d"
        hair="#1e2f47"
        hairStyle="parted"
        shirt="#ffffff"
        jacket="#1e3a8a"
        tie="#f59e0b"
        expr="smile"
      />
      {/* Executive desk front with golden emblem */}
      <rect x="40" y="126" width="112" height="38" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <circle cx="96" cy="145" r="9" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Employer extending offer paycheck/contract toward muted workers on right */}
      <g className="vv-box vv-anim-slide-right">
        <DollarBill x={136} y={92} w={48} h={24} />
        <DirectionArrow x1={134} y1={82} x2={184} y2={82} color="#285bcc" width={3} head={7.5} />
      </g>

      {/* Two smaller muted employees on right receiving employment */}
      <PersonBust
        cx={214}
        cy={98}
        scale={0.78}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="bob"
        shirt="#cbd5e1"
        lanyard="#64748b"
        expr="smile"
        opacity={0.7}
      />
      <PersonBust
        cx={258}
        cy={102}
        scale={0.74}
        skin="#dfa378"
        hair="#334155"
        hairStyle="short"
        shirt="#e2e8f0"
        lanyard="#64748b"
        expr="smile"
        opacity={0.65}
      />
    </VocabSvgCanvas>
  ),

  'headquarters': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />
      {/* Network arcs linking central HQ to 4 smaller branch offices */}
      {[
        [52, 134],
        [94, 150],
        [210, 150],
        [252, 134],
      ].map(([bx, by], i) => (
        <path
          key={i}
          d={`M 152 68 Q ${(152 + bx) / 2} ${by - 48} ${bx} ${by - 14}`}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.2"
          strokeDasharray="4 4"
        />
      ))}

      {/* 4 Satellite branch buildings */}
      {[
        [34, 120, 36, 44],
        [78, 134, 32, 30],
        [194, 134, 32, 30],
        [234, 120, 36, 44],
      ].map(([x, y, w, h], idx) => (
        <g key={idx}>
          <rect x={x} y={y} width={w} height={h} rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
          <rect x={x + 6} y={y + 7} width={w - 12} height="8" rx="1.5" fill="#ffffff" />
          <rect x={x + 6} y={y + 19} width={w - 12} height="8" rx="1.5" fill="#ffffff" />
        </g>
      ))}

      {/* Towering Central Flagship Skyscraper (HQ) */}
      <circle cx="152" cy="24" r="14" fill="#3b82f6" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <line x1="152" y1="16" x2="152" y2="38" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M 152 17 L 172 22 L 152 28 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
        className="vv-box vv-anim-wave"
      />
      <polygon points="122,48 152,34 182,48" fill="#285bcc" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="118" y="48" width="68" height="116" rx="5" fill="#285bcc" stroke={INK} strokeWidth="2.6" />
      {[60, 80, 100, 120].map((wy) => (
        <g key={wy}>
          <rect x="128" y={wy} width="18" height="12" rx="2" fill="#dbeafe" />
          <rect x="158" y={wy} width="18" height="12" rx="2" fill="#dbeafe" />
        </g>
      ))}
      <StarFourPoint cx={152} cy={43} r={5.5} fill="#fde047" />
      <rect x="142" y="142" width="20" height="22" rx="2" fill="#fde68a" stroke={INK} strokeWidth="2" />
      <line x1="22" y1="164" x2="282" y2="164" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'intern': () => (
    <VocabSvgCanvas bg="#f0fdf9">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />
      {/* Soft office monitor backdrop */}
      <rect x="44" y="64" width="64" height="44" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="52" y="72" width="48" height="28" rx="3" fill="#ffffff" />
      <line x1="60" y1="82" x2="88" y2="82" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="90" x2="80" y2="90" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />

      {/* Highlighted eager young Intern with trainee lanyard, backpack strap & notebook */}
      <FocalBeacon cx={158} cy={98} r={48} color="#0d9488" arrowY={24} />
      <PersonBust
        cx={158}
        cy={94}
        scale={1.06}
        skin="#fbd3b4"
        hair="#92400e"
        hairStyle="short"
        shirt="#ccfbf1"
        lanyard="#0d9488"
        expr="smile"
      />
      {/* Backpack shoulder straps */}
      <path d="M 141 114 L 143 140 M 175 114 L 173 140" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />

      {/* Student-to-work mortarboard cap badge floating top-right */}
      <g transform="translate(226, 48)" className="vv-box vv-anim-float">
        <circle cx="18" cy="18" r="22" fill="#ffffff" stroke="#0d9488" strokeWidth="2.2" />
        <polygon points="18,7 33,14 18,21 3,14" fill="#1e2f47" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 9 17 V 24 C 9 27 27 27 27 24 V 17" fill="#334155" stroke={INK} strokeWidth="1.6" />
        <line x1="31" y1="15" x2="31" y2="26" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Open spiral study/observation notebook + pencil in hand */}
      <g transform="translate(194, 114)">
        <rect x="0" y="0" width="32" height="38" rx="4" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
        <line x1="8" y1="11" x2="24" y2="11" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="19" x2="24" y2="19" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="27" x2="18" y2="27" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="24" x2="42" y2="8" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={108} cy={52} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'manager': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Org-chart & KPI board on right */}
      <rect x="164" y="28" width="112" height="78" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="170" y="34" width="100" height="66" rx="4" fill="#eff6ff" />
      {/* Org chart hierarchy: top manager node -> 3 team nodes */}
      <rect x="210" y="42" width="20" height="12" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      <path d="M 220 54 V 64 M 190 64 H 250 M 190 64 V 72 M 220 64 V 72 M 250 64 V 72" stroke={INK} strokeWidth="1.8" />
      {[182, 212, 242].map((nx) => (
        <rect key={nx} x={nx} y="72" width="16" height="11" rx="2.5" fill="#93c5fd" stroke={INK} strokeWidth="1.6" />
      ))}

      {/* Highlighted Manager leading & directing with pointer */}
      <FocalBeacon cx={88} cy={84} r={45} color="#f59e0b" arrowY={18} />
      <PersonBust
        cx={88}
        cy={82}
        scale={1.06}
        skin="#f3c19d"
        hair="#1e2f47"
        hairStyle="parted"
        shirt="#ffffff"
        jacket="#1e2f47"
        tie="#ef4444"
        expr="smile"
      />
      {/* Manager's pointer stick aimed at top org node */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '116px 104px' }}>
        <line x1="116" y1="104" x2="196" y2="54" stroke="#b45309" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="196" cy="54" r="3.5" fill="#ef4444" />
      </g>

      {/* 3 smaller subordinate team silhouettes along bottom right */}
      {[178, 218, 258].map((tx, idx) => (
        <g key={tx} opacity="0.72">
          <circle cx={tx} cy={136} r="10" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <path
            d={`M ${tx - 16} 164 C ${tx - 16} 150 ${tx + 16} 150 ${tx + 16} 164 Z`}
            fill={idx === 1 ? '#93c5fd' : '#cbd5e1'}
            stroke="#475569"
            strokeWidth="2"
          />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'staff': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={166} rx={124} ry={9} />
      {/* Unified group arch behind the entire staff team */}
      <rect x="24" y="28" width="256" height="132" rx="20" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.4" />
      {/* Back row of staff (2 members) */}
      <PersonBust
        cx={108}
        cy={72}
        scale={0.86}
        skin="#dfa378"
        hair="#1e2f47"
        hairStyle="bun"
        shirt="#dbeafe"
        jacket="#0d9488"
        lanyard="#285bcc"
        expr="smile"
      />
      <PersonBust
        cx={196}
        cy={72}
        scale={0.86}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="parted"
        shirt="#fef3c7"
        jacket="#475569"
        lanyard="#285bcc"
        glasses
        expr="smile"
      />
      {/* Front row of staff (3 diverse members, all wearing matching company lanyards) */}
      <PersonBust
        cx={66}
        cy={104}
        scale={0.9}
        skin="#fbd3b4"
        hair="#b45309"
        hairStyle="bob"
        shirt="#ede9fe"
        jacket="#7c3aed"
        lanyard="#285bcc"
        expr="smile"
      />
      <PersonBust
        cx={152}
        cy={102}
        scale={0.96}
        skin="#f3c19d"
        hair="#1e2f47"
        hairStyle="short"
        shirt="#dbeafe"
        jacket="#285bcc"
        lanyard="#f59e0b"
        expr="smile"
      />
      <PersonBust
        cx={238}
        cy={104}
        scale={0.9}
        skin="#dfa378"
        hair="#334155"
        hairStyle="short"
        shirt="#dcfce7"
        jacket="#16a34a"
        lanyard="#285bcc"
        expr="smile"
      />
      {/* Collective bracket below all 5 personnel */}
      <path
        d="M 38 152 L 38 158 L 266 158 L 266 152"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Work arrangements and schedules (9 terms)
     ======================================================================== */
  'employment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Official Employment Contract sheet */}
      <rect x="62" y="20" width="112" height="138" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="62" y="20" width="112" height="24" rx="10" fill="#285bcc" />
      <rect x="62" y="32" width="112" height="12" fill="#285bcc" />
      {/* Briefcase emblem on contract header */}
      <rect x="110" y="26" width="16" height="11" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />
      {[58, 72, 86, 100].map((ly, i) => (
        <line
          key={ly}
          x1="78"
          y1={ly}
          x2={i === 3 ? 132 : 156}
          y2={ly}
          stroke="#cbd5e1"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      {/* Signature squiggle & gold wax seal */}
      <path d="M 78 128 Q 88 118 96 128 T 116 126" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="144,132 140,150 147,145 154,150 150,132" fill="#ef4444" />
      <circle cx="147" cy="128" r="11" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
      <path d="M 143 128 L 146 131 L 152 125" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

      {/* Hiring handshake & clipped staff badge on right */}
      <g transform="translate(188, 42)" className="vv-box vv-anim-float">
        <rect x="10" y="0" width="44" height="54" rx="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.3" />
        <circle cx="32" cy="22" r="8" fill="#16a34a" />
        <path d="M 20 42 C 20 33 44 33 44 42" fill="#16a34a" />
      </g>
      {/* Clasped handshake badge */}
      <g transform="translate(178, 110)">
        <circle cx="38" cy="24" r="28" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.3" />
        <path d="M 14 24 L 28 18 L 40 26 L 26 32 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 62 24 L 48 18 L 36 26 L 50 32 Z" fill="#dfa378" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <rect x="8" y="16" width="9" height="16" rx="2" fill="#285bcc" stroke={INK} strokeWidth="1.8" />
        <rect x="59" y="16" width="9" height="16" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'hours': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Clock with highlighted shift-hours arc */}
      <AnalogClockDial
        cx={96}
        cy={96}
        r={54}
        hourAngle={-60}
        minuteAngle={120}
        animateMinute
        rimColor="#285bcc"
        sectorStart={-60}
        sectorEnd={120}
        sectorFill="rgba(37, 99, 235, 0.24)"
      />
      {/* Stacked shift hour blocks on timesheet card */}
      <rect x="172" y="34" width="102" height="124" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="172" y="34" width="102" height="24" rx="12" fill="#285bcc" />
      <rect x="172" y="46" width="102" height="12" fill="#285bcc" />
      <circle cx="223" cy="46" r="6" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <polyline points="223,43 223,46 226,48" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />

      {/* 8 discrete glowing hour bars */}
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 2 }, (__, col) => {
          const bx = 186 + col * 40
          const by = 68 + row * 20
          return (
            <rect
              key={`${row}-${col}`}
              x={bx}
              y={by}
              width="34"
              height="13"
              rx="4"
              fill={row < 3 ? '#3b82f6' : '#93c5fd'}
              stroke="#1d4ed8"
              strokeWidth="1.6"
            />
          )
        }),
      )}
    </VocabSvgCanvas>
  ),

  'nine-to-five job': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={120} ry={8} />
      {/* Morning 9:00 Clock on Left */}
      <SunWithRays cx={68} cy={32} r={11} rayLen={5} />
      <AnalogClockDial
        cx={68}
        cy={102}
        r={42}
        hourAngle={-90}
        minuteAngle={0}
        rimColor="#285bcc"
        sectorStart={-90}
        sectorEnd={0}
        sectorFill="rgba(59, 130, 246, 0.16)"
      />
      <circle cx="68" cy="154" r="12" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <text x="68" y="158.5" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
        9
      </text>

      {/* Center briefcase + timeline arrow from 9 to 5 */}
      <rect x="132" y="84" width="40" height="28" rx="5" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <path d="M 144 84 V 78 H 160 V 84" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="132" y1="97" x2="172" y2="97" stroke={INK} strokeWidth="2" />
      <rect x="148" y="94" width="8" height="6" rx="1.5" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />
      <DirectionArrow
        x1={118}
        y1={128}
        x2={186}
        y2={128}
        color="#285bcc"
        width={3.2}
        head={8}
        className="vv-anim-slide-right"
      />

      {/* Afternoon 5:00 Clock on Right */}
      <circle cx="236" cy="32" r="11" fill="#fb923c" stroke="#ea580c" strokeWidth="2" />
      <AnalogClockDial
        cx={236}
        cy={102}
        r={42}
        hourAngle={150}
        minuteAngle={0}
        rimColor="#f97316"
        sectorStart={0}
        sectorEnd={150}
        sectorFill="rgba(249, 115, 22, 0.2)"
      />
      <circle cx="236" cy="154" r="12" fill="#f97316" stroke={INK} strokeWidth="2" />
      <text x="236" y="158.5" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
        5
      </text>
    </VocabSvgCanvas>
  ),

  'overtime': (uid) => (
    <VocabSvgCanvas bg="#111c38">
      <defs>
        <linearGradient id={`${uid}-lamp`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Night office window with moon & stars */}
      <rect x="28" y="22" width="76" height="68" rx="6" fill="#0b1329" stroke="#334155" strokeWidth="2.4" />
      <line x1="66" y1="22" x2="66" y2="90" stroke="#334155" strokeWidth="2" />
      <line x1="28" y1="56" x2="104" y2="56" stroke="#334155" strokeWidth="2" />
      <CrescentMoon cx={50} cy={40} r={10} />
      <StarFourPoint cx={86} cy={38} r={4.5} fill="#fde68a" className="vv-anim-twinkle" />

      {/* Late-night overtime clock glowing coral-red (past 5 -> 9:30 PM) */}
      <AnalogClockDial
        cx={238}
        cy={56}
        r={34}
        hourAngle={-75}
        minuteAngle={180}
        animateMinute
        rimColor="#ef4444"
        sectorStart={150}
        sectorEnd={285}
        sectorFill="rgba(239, 68, 68, 0.32)"
      />

      {/* Desk lamp cone of light */}
      <polygon points="96,86 58,150 166,150" fill={`url(#${uid}-lamp)`} />
      <path d="M 72 150 L 66 102 L 92 84" fill="none" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="86,80 104,88 94,96 78,88" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Exhausted worker working late at glowing laptop + hot coffee */}
      <PersonBust
        cx={162}
        cy={106}
        scale={0.94}
        skin="#fbd3b4"
        hair="#1e2f47"
        hairStyle="short"
        shirt="#cbd5e1"
        tie="#ef4444"
        glasses
        expr="sad"
      />
      <rect x="36" y="148" width="232" height="12" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2" />
      <polygon points="118,148 158,148 152,120 112,120" fill="#60a5fa" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Late-night coffee mug steaming */}
      <rect x="206" y="132" width="16" height="16" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <path d="M 211 126 Q 208 118 213 112" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 218 128 Q 215 120 220 114" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'part-time': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Full workday dashed circle on left with ONLY a partial 4-hour slice popped out */}
      <circle
        cx="104"
        cy="96"
        r="52"
        fill="#f1f5f9"
        stroke="#94a3b8"
        strokeWidth="2.4"
        strokeDasharray="6 5"
      />
      <circle cx="104" cy="96" r="4" fill="#64748b" />
      {/* Popped-out active part-time slice (top-right 120-degree wedge) */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 111 89 L 111 37 A 52 52 0 0 1 156 115 Z"
          fill="#0d9488"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Tiny clock hand mark inside slice */}
        <circle cx="132" cy="76" r="8" fill="#ccfbf1" stroke={INK} strokeWidth="1.6" />
        <polyline points="132,72 132,76 135,78" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* 5-day workweek strip on right showing only 2.5 days active */}
      <rect x="182" y="42" width="96" height="108" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {[0, 1, 2, 3, 4].map((d) => {
        const y = 54 + d * 18
        const full = d < 2
        const half = d === 2
        return (
          <g key={d}>
            <rect x="194" y={y} width="72" height="12" rx="4" fill="#e2e8f0" />
            {full && <rect x="194" y={y} width="72" height="12" rx="4" fill="#0d9488" stroke={INK} strokeWidth="1.5" />}
            {half && <rect x="194" y={y} width="36" height="12" rx="4" fill="#0d9488" stroke={INK} strokeWidth="1.5" />}
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'permanent': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Solid steel-rimmed contract plaque */}
      <rect x="44" y="34" width="144" height="118" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.8" />
      <rect x="52" y="42" width="128" height="102" rx="8" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.8" />
      {/* Infinity loop emblem representing unending permanent status */}
      <path
        d="M 116 84 C 102 68 80 68 80 84 C 80 100 102 100 116 84 C 130 68 152 68 152 84 C 152 100 130 100 116 84 Z"
        fill="none"
        stroke="#285bcc"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Unbroken solid timeline bar */}
      <line x1="68" y1="122" x2="164" y2="122" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="72" cy="122" r="5" fill="#16a34a" />
      <circle cx="116" cy="122" r="5" fill="#16a34a" />
      <circle cx="160" cy="122" r="5" fill="#16a34a" />

      {/* Heavy Locked Golden Padlock + Anchor on right */}
      <g transform="translate(202, 54)">
        <path
          d="M 16 32 V 18 A 16 16 0 0 1 48 18 V 32"
          fill="none"
          stroke="#475569"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="6" y="30" width="52" height="44" rx="9" fill="#fbbf24" stroke={INK} strokeWidth="2.5" />
        <circle cx="32" cy="48" r="5" fill={INK} />
        <path d="M 32 51 L 29 62 H 35 Z" fill={INK} />
        <StarFourPoint cx={58} cy={18} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      </g>
    </VocabSvgCanvas>
  ),

  'remote work': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={116} cy={168} rx={86} ry={8} />
      {/* Distant office building on top-right horizon */}
      <g opacity="0.85">
        <rect x="234" y="36" width="42" height="66" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
        {[46, 62, 78].map((wy) => (
          <g key={wy}>
            <rect x="242" y={wy} width="10" height="9" rx="1.5" fill="#ffffff" />
            <rect x="258" y={wy} width="10" height="9" rx="1.5" fill="#ffffff" />
          </g>
        ))}
      </g>

      {/* Wireless Wi-Fi / Cloud bridge connecting home laptop to distant office */}
      <circle cx="196" cy="64" r="14" fill="#3b82f6" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <path d="M 184 72 A 16 16 0 0 1 208 72" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 189 77 A 9 9 0 0 1 203 77" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="196" cy="82" r="2.8" fill="#285bcc" />
      <path d="M 164 96 Q 198 62 232 64" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />

      {/* Cozy House Roofline framing worker at home */}
      <path
        d="M 26 92 L 108 30 L 190 92"
        fill="none"
        stroke="#ea580c"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 40 84 V 162 H 176 V 84" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Potted houseplant & person in casual sweater with laptop */}
      <rect x="52" y="136" width="16" height="18" rx="3" fill="#ea580c" stroke={INK} strokeWidth="1.8" />
      <path d="M 60 136 Q 48 122 54 114 Q 62 120 60 136 Z" fill="#22c55e" stroke={INK} strokeWidth="1.6" />
      <path d="M 60 136 Q 72 120 66 112 Q 58 118 60 136 Z" fill="#16a34a" stroke={INK} strokeWidth="1.6" />

      <PersonBust
        cx={118}
        cy={108}
        scale={0.88}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="bun"
        shirt="#0d9488"
        expr="smile"
      />
      <rect x="74" y="146" width="88" height="8" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <polygon points="96,146 132,146 128,126 92,126" fill="#3b82f6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'schedule': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Crisp timetable planner board */}
      <rect x="34" y="24" width="212" height="140" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="24" width="212" height="28" rx="14" fill="#285bcc" />
      <rect x="34" y="38" width="212" height="14" fill="#285bcc" />
      {[72, 140, 208].map((rx) => (
        <rect key={rx} x={rx - 4} y="16" width="8" height="15" rx="4" fill="#1e2f47" />
      ))}

      {/* Grid lines */}
      {[88, 134, 180].map((gx) => (
        <line key={gx} x1={gx} y1="52" x2={gx} y2="164" stroke="#e2e8f0" strokeWidth="1.8" />
      ))}
      {[80, 108, 136].map((gy) => (
        <line key={gy} x1="34" y1={gy} x2="246" y2={gy} stroke="#e2e8f0" strokeWidth="1.8" />
      ))}

      {/* Color-coded scheduled shift blocks */}
      <rect x="44" y="58" width="38" height="16" rx="5" fill="#3b82f6" />
      <rect x="94" y="86" width="34" height="16" rx="5" fill="#0d9488" />
      <rect x="140" y="58" width="34" height="44" rx="5" fill="#f59e0b" />
      <rect x="186" y="114" width="50" height="16" rx="5" fill="#7c3aed" />
      <rect x="44" y="142" width="84" height="14" rx="5" fill="#16a34a" />

      {/* Floating clock badge synced with planner */}
      <g className="vv-box vv-anim-float">
        <AnalogClockDial cx={246} cy={126} r={28} hourAngle={-30} minuteAngle={90} rimColor="#0d9488" />
      </g>
    </VocabSvgCanvas>
  ),

  'temporary': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={106} ry={8} />
      {/* Flowing Hourglass on Left (limited time running out) */}
      <g transform="translate(56, 30)">
        <rect x="0" y="0" width="68" height="10" rx="4" fill="#85532c" stroke={INK} strokeWidth="2.3" />
        <rect x="0" y="122" width="68" height="10" rx="4" fill="#85532c" stroke={INK} strokeWidth="2.3" />
        <line x1="8" y1="10" x2="8" y2="122" stroke="#b47b4c" strokeWidth="3" />
        <line x1="60" y1="10" x2="60" y2="122" stroke="#b47b4c" strokeWidth="3" />
        {/* Glass bulbs */}
        <path
          d="M 14 10 C 14 44 30 56 34 66 C 38 56 54 44 54 10 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M 14 122 C 14 88 30 76 34 66 C 38 76 54 88 54 122 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.2"
        />
        {/* Remaining top sand & rising bottom sand */}
        <path d="M 21 34 C 24 48 31 55 34 62 C 37 55 44 48 47 34 Z" fill="#f59e0b" />
        <path d="M 18 120 Q 34 98 50 120 Z" fill="#f59e0b" />
        {/* Falling sand droplets */}
        <circle cx="34" cy="74" r="2.6" fill="#d97706" className="vv-anim-drip" />
      </g>

      {/* Short-term dashed clip-on pass with peeling corner on Right */}
      <g transform="translate(156, 42)">
        <rect
          x="0"
          y="0"
          width="100"
          height="108"
          rx="10"
          fill="#ffffff"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeDasharray="7 5"
        />
        <rect x="34" y="-8" width="32" height="14" rx="4" fill="#64748b" stroke={INK} strokeWidth="2" />
        {/* Short 3-dot span vs empty grey */}
        <circle cx="26" cy="42" r="8" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
        <circle cx="50" cy="42" r="8" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
        <circle cx="74" cy="42" r="8" fill="#fde68a" stroke={INK} strokeWidth="1.8" strokeDasharray="3 2" />
        <line x1="20" y1="68" x2="80" y2="68" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" />
        {/* Peeling bottom-right corner */}
        <polygon points="72,108 100,80 72,80" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Pay and benefits (10 terms)
     ======================================================================== */
  'benefits': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Open Employee Perks Package Box at bottom center */}
      <rect x="112" y="108" width="80" height="52" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <rect x="106" y="98" width="92" height="14" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <rect x="145" y="98" width="14" height="62" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />

      {/* 4 Workplace Perks Medallions floating in an arc above */}
      {/* 1. Health heart */}
      <g className="vv-box vv-anim-float">
        <circle cx="62" cy="78" r="21" fill="#ffffff" stroke="#ef4444" strokeWidth="2.3" />
        <path
          d="M 62 88 C 48 78 50 66 57 66 C 60 66 62 69 62 71 C 62 69 64 66 67 66 C 74 66 76 78 62 88 Z"
          fill="#ef4444"
        />
      </g>
      {/* 2. Commuter transit pass */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="116" cy="46" r="21" fill="#ffffff" stroke="#0d9488" strokeWidth="2.3" />
        <rect x="106" y="35" width="20" height="20" rx="4" fill="#0d9488" />
        <rect x="109" y="38" width="14" height="7" rx="1.5" fill="#ccfbf1" />
        <circle cx="111" cy="51" r="2" fill="#ffffff" />
        <circle cx="121" cy="51" r="2" fill="#ffffff" />
      </g>
      {/* 3. Meal / coffee perk */}
      <g className="vv-box vv-anim-float">
        <circle cx="188" cy="46" r="21" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.3" />
        <rect x="178" y="40" width="16" height="14" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
        <path d="M 194 43 H 198 A 3 3 0 0 1 198 50 H 194" fill="none" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* 4. Pension / nest-egg shield */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="242" cy="78" r="21" fill="#ffffff" stroke="#16a34a" strokeWidth="2.3" />
        <path
          d="M 242 64 L 254 69 V 78 C 254 86 248 91 242 93 C 236 91 230 86 230 78 V 69 Z"
          fill="#22c55e"
          stroke="#15803d"
          strokeWidth="1.6"
        />
        <path d="M 238 78 L 241 81 L 247 75" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'bonus': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Base regular paycheck envelope at bottom */}
      <rect x="86" y="114" width="132" height="48" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <DollarBill x={122} y={123} w={60} h={30} />

      {/* Bursting Extra Reward Star & +$ Envelope popping above */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="152,18 166,44 196,48 174,68 180,96 152,82 124,96 130,68 108,48 138,44"
          fill="#fbbf24"
          stroke="#b45309"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="152" cy="60" r="20" fill="#fef9c3" stroke="#d97706" strokeWidth="2" />
        <text x="152" y="66" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="900">
          +$
        </text>
      </g>

      <CoinStack cx={62} cy={148} count={3} r={13} />
      <CoinStack cx={242} cy={148} count={4} r={13} />
      <StarFourPoint cx={68} cy={48} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={44} r={7} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={224} cy={88} r={6} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'earn': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Left: Productive work effort (spinning work gear + wrench) */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '78px 94px' }}>
        <circle cx="78" cy="94" r="30" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
        {Array.from({ length: 8 }, (_, i) => {
          const deg = i * 45
          return (
            <rect
              key={i}
              x="72"
              y="56"
              width="12"
              height="10"
              rx="2"
              transform={`rotate(${deg} 78 94)`}
              fill="#3b82f6"
              stroke={INK}
              strokeWidth="2"
            />
          )
        })}
        <circle cx="78" cy="94" r="13" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Flowing coins generated from work effort into worker's open hand */}
      <DirectionArrow x1={124} y1={94} x2={182} y2={94} color="#16a34a" width={3.2} head={8} />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="148" cy="70" r="12" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <text x="148" y="74.5" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">
          $
        </text>
        <circle cx="174" cy="62" r="12" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <text x="174" y="66.5" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">
          $
        </text>
      </g>

      {/* Right: Open receiving palm + growing earned coin stack */}
      <CoinStack cx={228} cy={112} count={4} r={15} />
      <path
        d="M 190 136 Q 214 148 254 138 C 264 135 268 126 258 126 L 222 130 C 212 122 198 124 190 136 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="256" y="122" width="18" height="22" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'health insurance': () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Protective Medical Shield on Left */}
      <path
        d="M 88 32 L 134 48 V 94 C 134 126 112 146 88 156 C 64 146 42 126 42 94 V 48 Z"
        fill="#dbeafe"
        stroke="#285bcc"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Bold red medical cross inside shield */}
      <g className="vv-box vv-anim-heartbeat">
        <rect x="80" y="68" width="16" height="44" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <rect x="66" y="82" width="44" height="16" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />
      </g>

      {/* Medical Insurance Card + Stethoscope on Right */}
      <rect x="148" y="54" width="118" height="78" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="148" y="54" width="118" height="22" rx="10" fill="#0d9488" />
      <rect x="148" y="66" width="118" height="10" fill="#0d9488" />
      {/* ECG pulse wave on insurance card */}
      <polyline
        points="162,104 182,104 190,88 200,118 208,96 216,104 252,104"
        fill="none"
        stroke="#0d9488"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stethoscope tubing & chestpiece */}
      <path
        d="M 168 44 V 58 A 14 14 0 0 0 196 58 V 44"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 182 72 C 182 146 244 156 244 134"
        fill="none"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="244" cy="130" r="9" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <circle cx="244" cy="130" r="4" fill="#3b82f6" />
    </VocabSvgCanvas>
  ),

  'hourly rate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Left: Clock highlighting an exact 1-hour wedge (12 to 1 = 30 deg, enlarged to 60 deg for clarity) */}
      <AnalogClockDial
        cx={86}
        cy={96}
        r={48}
        hourAngle={30}
        minuteAngle={0}
        animateMinute
        rimColor="#285bcc"
        sectorStart={0}
        sectorEnd={30}
        sectorFill="rgba(37, 99, 235, 0.35)"
      />
      <circle cx="118" cy="54" r="12" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <text x="118" y="58.5" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
        1
      </text>

      {/* Center equals sign linking 1 hour to fixed money rate */}
      <line x1="146" y1="90" x2="164" y2="90" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="146" y1="102" x2="164" y2="102" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />

      {/* Right: Dollar bill + Coin stack rate */}
      <DollarBill x={178} y={66} w={84} h={42} />
      <CoinStack cx={244} cy={136} count={3} r={14} />
    </VocabSvgCanvas>
  ),

  'pay': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Left sleeve & hand giving payment */}
      <rect x="24" y="66" width="32" height="34" rx="5" fill="#1e3a8a" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 56 72 H 96 C 106 72 108 84 96 86 H 78 C 86 92 82 100 70 98 L 56 96 Z"
        fill="#f3c19d"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Banknotes transferring across center */}
      <g className="vv-box vv-anim-slide-right">
        <DollarBill x={112} y={68} w={74} h={36} rotate={-6} />
        <DollarBill x={118} y={80} w={74} h={36} rotate={4} />
      </g>
      <DirectionArrow x1={120} y1={48} x2={184} y2={48} color="#16a34a" width={3.2} head={8} />

      {/* Right sleeve & open palm receiving payment */}
      <path
        d="M 248 130 H 204 C 192 130 190 118 202 116 H 222 C 214 110 218 102 230 104 L 248 106 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="248" y="102" width="32" height="34" rx="5" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'pay cut': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Descending pay bars in background */}
      <rect x="52" y="64" width="28" height="90" rx="5" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <rect x="92" y="88" width="28" height="66" rx="5" fill="#fca5a5" stroke={INK} strokeWidth="2" />
      <rect x="132" y="116" width="28" height="38" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2" />

      {/* Bold downward red arrow */}
      <DirectionArrow
        x1={62}
        y1={42}
        x2={156}
        y2={96}
        color="#ef4444"
        width={3.6}
        head={9}
        className="vv-anim-slide-down"
      />

      {/* Dollar bill being snipped in half by scissors on right */}
      <DollarBill x={178} y={62} w={86} h={42} rotate={-4} />
      <line x1="220" y1="58" x2="220" y2="110" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Animated snipping scissors */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '220px 112px' }}>
        <line x1="202" y1="138" x2="226" y2="88" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <line x1="238" y1="138" x2="214" y2="88" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="220" cy="112" r="3" fill={INK} />
        <circle cx="198" cy="144" r="9" fill="none" stroke="#ef4444" strokeWidth="3.2" />
        <circle cx="242" cy="144" r="9" fill="none" stroke="#ef4444" strokeWidth="3.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'raise': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Ascending green pay bars */}
      <rect x="48" y="114" width="32" height="42" rx="5" fill="#bbf7d0" stroke={INK} strokeWidth="2.2" />
      <rect x="94" y="88" width="32" height="68" rx="5" fill="#4ade80" stroke={INK} strokeWidth="2.2" />
      <rect x="140" y="58" width="32" height="98" rx="5" fill="#16a34a" stroke={INK} strokeWidth="2.2" />

      {/* Rising banknote + upward green trajectory arrow */}
      <DirectionArrow x1={58} y1={96} x2={156} y2={36} color="#15803d" width={3.6} head={9} />
      <g className="vv-box vv-anim-slide-up">
        <DollarBill x={188} y={54} w={82} h={40} />
        <path
          d="M 229 24 L 215 42 H 224 V 50 H 234 V 42 H 243 Z"
          fill="#16a34a"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <CoinStack cx={229} cy={138} count={4} r={15} />
      <StarFourPoint cx={268} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={192} cy={118} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'salary': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Monthly calendar synced to steady fixed bank transfer */}
      <rect x="34" y="34" width="104" height="118" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="34" width="104" height="24" rx="12" fill="#285bcc" />
      <rect x="34" y="46" width="104" height="12" fill="#285bcc" />
      {[56, 86, 116].map((rx) => (
        <rect key={rx} x={rx - 3} y="27" width="6" height="13" rx="3" fill={INK} />
      ))}
      {/* 12 equal monthly dots showing fixed recurring salary */}
      {Array.from({ length: 12 }, (_, m) => {
        const col = m % 4
        const row = Math.floor(m / 4)
        return (
          <circle
            key={m}
            cx={52 + col * 22}
            cy={76 + row * 24}
            r="6.5"
            fill="#dbeafe"
            stroke="#285bcc"
            strokeWidth="1.8"
          />
        )
      })}

      <DirectionArrow x1={146} y1={94} x2={172} y2={94} color="#285bcc" width={3} head={7} className="vv-anim-slide-right" />

      {/* Sealed Official Salary Envelope + Direct Deposit Bank Icon */}
      <g transform="translate(178, 46)">
        {/* Mini classical bank facade above */}
        <polygon points="46,0 16,16 76,16" fill="#cbd5e1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <rect x="22" y="16" width="48" height="20" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
        <line x1="34" y1="16" x2="34" y2="36" stroke={INK} strokeWidth="2" />
        <line x1="46" y1="16" x2="46" y2="36" stroke={INK} strokeWidth="2" />
        <line x1="58" y1="16" x2="58" y2="36" stroke={INK} strokeWidth="2" />

        {/* Crisp white paycheck envelope */}
        <rect x="0" y="46" width="92" height="58" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <polyline points="2,48 46,78 90,48" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="46" cy="76" r="13" fill="#16a34a" stroke={INK} strokeWidth="2" />
        <text x="46" y="81" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
          $
        </text>
      </g>
    </VocabSvgCanvas>
  ),

  'wages': () => (
    <VocabSvgCanvas bg="#fdf8f0">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Punch Timecard + Yellow Hardhat on Left (shift/hourly hands-on work) */}
      <rect x="42" y="32" width="76" height="122" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="42" y="32" width="76" height="22" rx="8" fill="#f59e0b" />
      <rect x="42" y="44" width="76" height="10" fill="#f59e0b" />
      {[66, 82, 98, 114, 130].map((y, idx) => (
        <g key={y}>
          <circle cx="56" cy={y} r="4" fill="#16a34a" />
          <line x1="68" y1={y} x2={idx % 2 === 0 ? 104 : 96} y2={y} stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      {/* Hardhat resting at bottom-left */}
      <path d="M 28 156 A 24 20 0 0 1 76 156 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
      <line x1="22" y1="156" x2="82" y2="156" stroke={INK} strokeWidth="3" strokeLinecap="round" />

      {/* Tangible brown wage packet + fanned cash bills & clinking coins on Right */}
      <rect x="148" y="72" width="96" height="82" rx="8" fill="#e7c697" stroke={INK} strokeWidth="2.4" />
      <DollarBill x={152} y={42} w={74} h={36} rotate={-14} />
      <DollarBill x={172} y={50} w={74} h={36} rotate={6} />
      <rect x="148" y="96" width="96" height="58" rx="8" fill="#d6ad79" stroke={INK} strokeWidth="2.4" />
      <CoinStack cx={256} cy={142} count={5} r={14} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Time off and leave (10 terms)
     ======================================================================== */
  'annual vacation': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Full 12-Month Year Calendar on Left with circular year-cycle arrow */}
      <rect x="28" y="28" width="122" height="132" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="28" y="28" width="122" height="24" rx="12" fill="#285bcc" />
      <rect x="28" y="40" width="122" height="12" fill="#285bcc" />
      {Array.from({ length: 12 }, (_, m) => {
        const col = m % 4
        const row = Math.floor(m / 4)
        const isHolidayMonth = m === 7
        return (
          <rect
            key={m}
            x={39 + col * 26}
            y={62 + row * 29}
            width="20"
            height="21"
            rx="4"
            fill={isHolidayMonth ? '#f59e0b' : '#eff6ff'}
            stroke={isHolidayMonth ? INK : '#cbd5e1'}
            strokeWidth={isHolidayMonth ? '2' : '1.4'}
          />
        )
      })}

      {/* Rolling Suitcase + Sunny Airplane Getaway on Right */}
      <SunWithRays cx={248} cy={42} r={16} rayLen={7} />
      <g className="vv-box vv-anim-float">
        {/* Airplane silhouette */}
        <path
          d="M 168 58 L 214 44 L 220 48 L 198 60 L 212 68 L 206 71 L 190 64 L 176 70 Z"
          fill="#3b82f6"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      {/* Travel suitcase with telescoping handle & stickers */}
      <path d="M 204 88 V 72 H 228 V 88" fill="none" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
      <rect x="188" y="88" width="56" height="68" rx="10" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      <line x1="202" y1="88" x2="202" y2="156" stroke="#d97706" strokeWidth="2" />
      <line x1="230" y1="88" x2="230" y2="156" stroke="#d97706" strokeWidth="2" />
      <circle cx="216" cy="116" r="8" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <circle cx="198" cy="160" r="4.5" fill={INK} />
      <circle cx="234" cy="160" r="4.5" fill={INK} />
    </VocabSvgCanvas>
  ),

  'break': () => (
    <VocabSvgCanvas bg="#fdfaf3">
      <GroundShadow cx={152} cy={166} rx={112} ry={8} />
      {/* Desk laptop in background with big PAUSE symbol (work paused!) */}
      <rect x="40" y="48" width="106" height="72" rx="7" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <rect x="47" y="55" width="92" height="58" rx="4" fill="#dbeafe" />
      <circle cx="93" cy="84" r="18" fill="#285bcc" />
      <rect x="86" y="76" width="5" height="16" rx="1.5" fill="#ffffff" />
      <rect x="95" y="76" width="5" height="16" rx="1.5" fill="#ffffff" />
      <polygon points="30,128 156,128 146,120 40,120" fill="#94a3b8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Foreground Cozy Steaming Coffee Mug & Cookie on Saucer */}
      <ellipse cx="212" cy="150" rx="48" ry="9" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <path d="M 232 114 H 244 A 11 11 0 0 1 244 136 H 232" fill="none" stroke="#0d9488" strokeWidth="4.5" />
      <rect x="184" y="104" width="48" height="44" rx="9" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="208" cy="106" rx="20" ry="5" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      {/* Warm rising steam */}
      <path d="M 198 92 Q 193 80 201 70" fill="none" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 216 94 Q 211 82 219 72" fill="none" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />
      {/* Biscuit on saucer */}
      <circle cx="176" cy="144" r="9" fill="#d97706" stroke={INK} strokeWidth="1.8" />
      <circle cx="174" cy="142" r="1.5" fill="#78350f" />
      <circle cx="179" cy="145" r="1.5" fill="#78350f" />
    </VocabSvgCanvas>
  ),

  'call in sick': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={104} cy={168} rx={78} ry={8} />
      {/* Sick worker in bed at home on Left holding phone */}
      <rect x="28" y="114" width="144" height="48" rx="10" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="64" cy="108" rx="26" ry="12" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <PersonBust
        cx={86}
        cy={90}
        scale={0.96}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="short"
        shirt="#93c5fd"
        expr="sick"
      />
      {/* Ice pack on head + thermometer in mouth */}
      <path d="M 80 65 L 86 60 L 92 65 Z" fill="#0284c7" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="86" cy="70" rx="14" ry="5.5" fill="#38bdf8" stroke={INK} strokeWidth="1.8" />
      <line x1="89" y1="96" x2="104" y2="104" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="89" y1="96" x2="104" y2="104" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="104" cy="104" r="3" fill="#ef4444" />
      {/* Blanket pulled up */}
      <rect x="34" y="118" width="132" height="42" rx="8" fill="#60a5fa" stroke={INK} strokeWidth="2.3" />

      {/* Hand holding smartphone to ear + outgoing call signal rings */}
      <path d="M 106 118 Q 116 106 116 94" fill="none" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 106 118 Q 116 106 116 94" fill="none" stroke="#93c5fd" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="108" y="76" width="12" height="22" rx="3" transform="rotate(15 114 87)" fill="#1e2f47" stroke="#ffffff" strokeWidth="1.4" />
      <circle cx="115" cy="92" r="5" fill="#fbd3b4" stroke={INK} strokeWidth="1.9" />
      <circle cx="144" cy="74" r="16" fill="#3b82f6" opacity="0.32" className="vv-box vv-anim-pulse-ring" />
      <path d="M 136 66 A 14 14 0 0 1 150 80" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 142 60 A 22 22 0 0 1 158 78" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />

      {/* Office phone / message bubble on Right receiving sick notice */}
      <g transform="translate(194, 42)" className="vv-box vv-anim-float">
        <rect x="0" y="0" width="82" height="66" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <polygon points="10,66 -2,76 22,66" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="35" y="16" width="12" height="34" rx="2.5" fill="#ef4444" />
        <rect x="24" y="27" width="34" height="12" rx="2.5" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'day off': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* 5-day workweek calendar row in background */}
      <rect x="24" y="32" width="256" height="92" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.3" />
      {[0, 1, 3, 4].map((col) => {
        const x = 38 + col * 48
        return (
          <g key={col} opacity="0.65">
            <rect x={x} y="48" width="36" height="60" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.8" />
            <rect x={x + 10} y="72" width="16" height="12" rx="2" fill="#94a3b8" />
          </g>
        )
      })}

      {/* Popped-forward Single "Day Off" Card in center (crossed-out briefcase + sun!) */}
      <g className="vv-box vv-anim-float">
        <rect x="112" y="42" width="80" height="114" rx="12" fill="#fef3c7" stroke={INK} strokeWidth="2.6" />
        <rect x="112" y="42" width="80" height="24" rx="12" fill="#16a34a" />
        <rect x="112" y="54" width="80" height="12" fill="#16a34a" />
        {/* Briefcase crossed out */}
        <rect x="134" y="92" width="36" height="26" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
        <path d="M 145 92 V 87 H 159 V 92" fill="none" stroke="#64748b" strokeWidth="2" />
        <circle cx="152" cy="105" r="22" fill="none" stroke="#ef4444" strokeWidth="3.2" />
        <line x1="136" y1="121" x2="168" y2="89" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <SunWithRays cx={238} cy={142} r={14} rayLen={6} />
    </VocabSvgCanvas>
  ),

  'go on maternity leave': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Left: Office desk left behind in sleep mode */}
      <g opacity="0.72">
        <rect x="28" y="94" width="44" height="30" rx="4" fill="#64748b" stroke={INK} strokeWidth="2" />
        <rect x="20" y="124" width="66" height="36" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      </g>

      {/* Center: Expectant mother walking happily from desk toward nursery */}
      <g transform="translate(142, 98)">
        {/* Legs stepping forward */}
        <line x1="-6" y1="38" x2="-14" y2="66" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="8" y1="38" x2="18" y2="66" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        {/* Maternity dress with gentle baby bump facing right */}
        <path
          d="M -14 2 C -16 20 -18 38 -18 42 L 22 42 C 26 30 26 14 10 2 Z"
          fill="#ec4899"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Connected arm & gentle hand resting on belly */}
        <path d="M -3 10 Q -2 24 12 24" fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
        <path d="M -3 10 Q -2 24 12 24" fill="none" stroke="#f472b6" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="14" cy="24" r="4.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />
        {/* Head & bun */}
        <circle cx="0" cy="-24" r="6.5" fill="#78350f" stroke={INK} strokeWidth="2" />
        <circle cx="2" cy="-10" r="12.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M -10 -12 C -9 -22 11 -22 14 -10 C 8 -15 -2 -15 -10 -12 Z" fill="#78350f" stroke={INK} strokeWidth="2" />
        <circle cx="7" cy="-11" r="1.6" fill={INK} />
        <path d="M 3 -5 Q 7 -2 10 -5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <DirectionArrow
        x1={84}
        y1={42}
        x2={198}
        y2={42}
        color="#ec4899"
        width={3.2}
        head={8}
        className="vv-anim-slide-right"
      />

      {/* Right: Warm Baby Cradle & Heart destination */}
      <g transform="translate(212, 96)">
        <path d="M 0 28 H 64 L 58 54 H 6 Z" fill="#fef3c7" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M 42 28 A 22 22 0 0 1 64 28" fill="#fbcfe8" stroke={INK} strokeWidth="2.2" />
        <path d="M 4 60 Q 32 70 60 60" fill="none" stroke="#85532c" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 244 68 C 230 58 232 46 239 46 C 242 46 244 49 244 51 C 244 49 246 46 249 46 C 256 46 258 58 244 68 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'have a day off': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={248} cy={44} r={19} rayLen={8} />
      {/* Green park lawn */}
      <path d="M 0 138 Q 152 124 304 140 L 304 192 L 0 192 Z" fill="#86efac" />
      <GroundShadow cx={148} cy={164} rx={94} ry={8} />

      {/* Relaxed worker lounging on a sunny park bench reading & sipping iced drink */}
      <rect x="64" y="114" width="144" height="10" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <rect x="64" y="132" width="144" height="10" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <line x1="80" y1="114" x2="80" y2="162" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="192" y1="114" x2="192" y2="162" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      <PersonBust
        cx={126}
        cy={92}
        scale={0.98}
        skin="#fbd3b4"
        hair="#1e2f47"
        hairStyle="short"
        shirt="#f97316"
        expr="smile"
      />
      {/* Open leisure book held in hands */}
      <path
        d="M 104 128 L 126 134 L 148 128 L 148 108 L 126 114 L 104 108 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="126" y1="114" x2="126" y2="134" stroke={INK} strokeWidth="2" />
      {/* Iced drink with straw on bench beside them */}
      <polygon points="172,112 186,112 184,132 174,132" fill="#fef08a" stroke={INK} strokeWidth="2" />
      <line x1="181" y1="112" x2="186" y2="100" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

      {/* Musical/relaxation float note */}
      <g className="vv-box vv-anim-float">
        <circle cx="72" cy="66" r="18" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="68" cy="71" r="3.5" fill="#0284c7" />
        <polyline points="71,71 71,58 80,61" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'maternity leave': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Leave Calendar on Left with multi-week rose highlight span */}
      <rect x="32" y="36" width="110" height="118" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="32" y="36" width="110" height="24" rx="12" fill="#ec4899" />
      <rect x="32" y="48" width="110" height="12" fill="#ec4899" />
      {[74, 96, 118].map((ry) => (
        <rect key={ry} x="46" y={ry} width="82" height="13" rx="6" fill="#fbcfe8" stroke="#ec4899" strokeWidth="1.6" />
      ))}

      {/* Mother tenderly cradling swaddled newborn baby on Right */}
      <PersonBust
        cx={212}
        cy={86}
        scale={1.12}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="bun"
        shirt="#fce7f3"
        jacket="#db2777"
        expr="smile"
      />
      {/* Swaddled newborn bundle in mother's arms */}
      <g transform="translate(212, 124)">
        <ellipse cx="0" cy="0" rx="26" ry="13" transform="rotate(-10)" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
        <circle cx="-13" cy="-2" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="1.9" />
        <path d="M -16 -3 Q -13 -1 -10 -3" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 164 56 C 152 46 154 34 160 34 C 163 34 164 37 164 39 C 164 37 165 34 168 34 C 174 34 176 46 164 56 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'paid time off (PTO)': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Left: Approved Calendar + Sunny Beach Umbrella (Time Off) */}
      <rect x="30" y="38" width="114" height="116" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="30" y="38" width="114" height="24" rx="12" fill="#0d9488" />
      <rect x="30" y="50" width="114" height="12" fill="#0d9488" />
      {/* Beach umbrella inside calendar */}
      <path d="M 56 106 A 32 28 0 0 1 118 106 Z" fill="#f97316" stroke={INK} strokeWidth="2.2" />
      <path d="M 74 106 A 14 28 0 0 1 100 106 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <line x1="87" y1="106" x2="87" y2="136" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="87" cy="138" rx="28" ry="6" fill="#fde68a" />
      {/* Green approval check badge */}
      <circle cx="132" cy="48" r="13" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <path d="M 126 48 L 130 52 L 138 44" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Plus connector */}
      <line x1="154" y1="96" x2="170" y2="96" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="162" y1="88" x2="162" y2="104" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />

      {/* Right: Full Paycheck & Coins still flowing while away (Paid!) */}
      <g className="vv-box vv-anim-float">
        <SunWithRays cx={232} cy={46} r={15} rayLen={6} />
        <DollarBill x={182} y={76} w={92} h={44} />
      </g>
      <CoinStack cx={206} cy={146} count={3} r={13} />
      <CoinStack cx={246} cy={146} count={4} r={13} />
    </VocabSvgCanvas>
  ),

  'sick leave': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Medical Leave Clipboard Certificate on Left */}
      <rect x="44" y="28" width="102" height="132" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="74" y="20" width="42" height="14" rx="4" fill="#64748b" stroke={INK} strokeWidth="2" />
      <circle cx="95" cy="64" r="18" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
      <rect x="91" y="53" width="8" height="22" rx="2" fill="#ef4444" />
      <rect x="84" y="60" width="22" height="8" rx="2" fill="#ef4444" />
      <line x1="62" y1="98" x2="128" y2="98" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="62" y1="112" x2="128" y2="112" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="62" y1="126" x2="104" y2="126" stroke="#0d9488" strokeWidth="3" strokeLinecap="round" />

      {/* Medicine Bottle, Capsule Pill & Warm Herbal Tea on Right */}
      <rect x="176" y="78" width="46" height="72" rx="7" fill="#fb923c" stroke={INK} strokeWidth="2.3" />
      <rect x="172" y="66" width="54" height="14" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="182" y="96" width="34" height="28" rx="3" fill="#ffffff" />
      <line x1="199" y1="103" x2="199" y2="117" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <line x1="192" y1="110" x2="206" y2="110" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

      {/* Two-tone capsule pill */}
      <g transform="rotate(-28 252 136)">
        <rect x="236" y="128" width="32" height="15" rx="7.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <path d="M 252 128 H 260.5 A 7.5 7.5 0 0 1 260.5 143 H 252 Z" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Thermometer */}
      <g transform="rotate(20 250 74)">
        <rect x="246" y="42" width="9" height="54" rx="4.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="250.5" cy="96" r="8" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <line x1="250.5" y1="62" x2="250.5" y2="94" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'vacation': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={244} cy={44} r={21} rayLen={9} />

      {/* Turquoise ocean + animated surf waves */}
      <rect x="0" y="118" width="304" height="74" fill="#0284c7" />
      <path d="M 140 132 Q 170 126 200 132 T 260 132" fill="none" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 176 148 Q 206 142 236 148 T 292 148" fill="none" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave-delay" />

      {/* Golden sandy island beach */}
      <path d="M 0 134 Q 98 112 204 166 L 228 192 L 0 192 Z" fill="#fde68a" stroke="#d97706" strokeWidth="2" />

      {/* Curving tropical palm tree */}
      <path d="M 64 152 Q 56 104 78 68" fill="none" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <path d="M 78 68 Q 44 62 34 80 Q 56 76 78 68 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
      <path d="M 78 68 Q 56 42 38 48 Q 60 58 78 68 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      <path d="M 78 68 Q 104 42 120 54 Q 98 60 78 68 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      <path d="M 78 68 Q 112 66 122 84 Q 98 78 78 68 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />

      {/* Striped beach umbrella & deck lounger */}
      <line x1="138" y1="98" x2="128" y2="156" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M 102 98 A 38 30 0 0 1 176 98 Z" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <path d="M 122 98 A 18 30 0 0 1 156 98 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <path d="M 92 158 L 138 158 L 154 140" fill="none" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Career changes and leaving a job (7 terms)
     ======================================================================== */
  'be laid off': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Left: Downsizing company building with falling red economic graph */}
      <rect x="28" y="34" width="84" height="130" rx="5" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <rect x="40" y="48" width="60" height="42" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <polyline points="46,56 60,64 74,62 92,82" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="92" cy="82" r="3" fill="#ef4444" />
      <rect x="56" y="128" width="28" height="36" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2" />

      {/* Departing arrow */}
      <DirectionArrow
        x1={118}
        y1={96}
        x2={156}
        y2={96}
        color="#64748b"
        width={3}
        head={7.5}
        className="vv-anim-slide-right"
      />

      {/* Right: Worker walking out carrying cardboard desk-clearance box */}
      <PersonBust
        cx={212}
        cy={86}
        scale={1.02}
        skin="#fbd3b4"
        hair="#1e2f47"
        hairStyle="short"
        shirt="#dbeafe"
        jacket="#475569"
        expr="sad"
      />
      {/* Cardboard box held in arms with desk plant peeking out */}
      <g transform="translate(184, 114)">
        <path d="M 40 0 Q 34 -14 42 -20 Q 48 -12 40 0 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
        <path d="M 42 0 Q 52 -12 48 -18 Q 40 -12 42 0 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
        <rect x="12" y="-8" width="16" height="12" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <rect x="0" y="0" width="56" height="36" rx="4" fill="#d6ad79" stroke={INK} strokeWidth="2.3" />
        <line x1="0" y1="10" x2="56" y2="10" stroke="#85532c" strokeWidth="2" />
        <rect x="20" y="16" width="16" height="6" rx="3" fill="#85532c" />
      </g>
    </VocabSvgCanvas>
  ),

  'get fired': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Open Exit Door on Right */}
      <rect x="218" y="34" width="54" height="128" rx="4" fill="#1e2f47" stroke={INK} strokeWidth="2.4" />
      <polygon points="218,34 252,44 252,152 218,162" fill="#b47b4c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="244" cy="98" r="3" fill="#fbbf24" />

      {/* Stern Boss on Left pointing sharply toward exit */}
      <PersonBust
        cx={76}
        cy={90}
        scale={1.05}
        skin="#f3c19d"
        hair="#1e2f47"
        hairStyle="parted"
        shirt="#ffffff"
        jacket="#1e2f47"
        tie="#ef4444"
        expr="stern"
      />
      {/* Boss's dramatic pointing arm */}
      <path d="M 98 112 L 154 98" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <circle cx="159" cy="97" r="5" fill="#f3c19d" stroke={INK} strokeWidth="2" />

      {/* Fiery red dismissal burst + exclamation mark */}
      <g className="vv-box vv-anim-shiver">
        <polygon
          points="142,36 150,50 166,44 158,58 172,68 156,70 158,84 144,74 132,84 136,68 122,62 136,54"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="146" y="67" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900">
          !
        </text>
      </g>

      <DirectionArrow x1={168} y1={97} x2={210} y2={97} color="#ef4444" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),

  'laid off': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={166} rx={98} ry={9} />
      {/* Closed shuttered office window/gate in muted background */}
      <rect x="44" y="28" width="216" height="58" rx="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
      {[42, 54, 66, 78].map((ly) => (
        <line key={ly} x1="54" y1={ly} x2="250" y2={ly} stroke="#94a3b8" strokeWidth="2" />
      ))}

      {/* Close-up Hero Focus: Packed Cardboard Belongings Box + Deactivated ID Badge */}
      <g transform="translate(88, 76)">
        {/* Framed photo, mug & plant inside open box */}
        <rect x="18" y="2" width="32" height="34" rx="3" transform="rotate(-10 34 19)" fill="#93c5fd" stroke={INK} strokeWidth="2.2" />
        <rect x="54" y="10" width="24" height="26" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <path d="M 96 32 Q 86 8 96 -2 Q 106 10 96 32 Z" fill="#22c55e" stroke={INK} strokeWidth="2" />
        <path d="M 98 32 Q 112 12 108 2 Q 96 12 98 32 Z" fill="#16a34a" stroke={INK} strokeWidth="2" />

        {/* Cardboard Box Body & Flaps */}
        <polygon points="0,32 -16,46 16,46 24,32" fill="#e7c697" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="128,32 144,46 112,46 104,32" fill="#e7c697" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="0" y="32" width="128" height="58" rx="5" fill="#d6ad79" stroke={INK} strokeWidth="2.5" />
        <rect x="46" y="48" width="36" height="10" rx="5" fill="#85532c" stroke={INK} strokeWidth="1.8" />

        {/* Deactivated Lanyard ID Badge hanging over box edge */}
        <g transform="translate(92, 42)">
          <rect x="0" y="0" width="26" height="34" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
          <circle cx="13" cy="13" r="5" fill="#94a3b8" />
          <line x1="4" y1="28" x2="22" y2="6" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'made redundant': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Automated Robot Arm / Gear taking over workstation on Left */}
      <rect x="34" y="132" width="96" height="28" rx="5" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
      <rect x="48" y="118" width="32" height="14" rx="3" fill="#475569" stroke={INK} strokeWidth="2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '64px 118px' }}>
        <line x1="64" y1="118" x2="82" y2="76" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
        <line x1="82" y1="76" x2="112" y2="88" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
        <circle cx="82" cy="76" r="6" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <path d="M 112 82 L 122 84 M 112 94 L 122 92" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Org-Chart Slot Crossed Out in Center (Role eliminated!) */}
      <g transform="translate(136, 32)">
        <rect
          x="0"
          y="0"
          width="48"
          height="44"
          rx="8"
          fill="#fef2f2"
          stroke="#ef4444"
          strokeWidth="2.3"
          strokeDasharray="5 4"
        />
        <line x1="12" y1="12" x2="36" y2="32" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <line x1="36" y1="12" x2="12" y2="32" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Worker on Right whose position became unneeded */}
      <PersonBust
        cx={228}
        cy={96}
        scale={0.98}
        skin="#fbd3b4"
        hair="#78350f"
        hairStyle="bob"
        shirt="#e2e8f0"
        jacket="#64748b"
        expr="sad"
      />
      <rect x="206" y="128" width="28" height="32" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <line x1="212" y1="138" x2="228" y2="138" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
      <line x1="212" y1="146" x2="224" y2="146" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'promotion': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={120} ry={8} />
      {/* Bold 4-Step Ascending Career Staircase */}
      <polygon
        points="38,162 38,138 88,138 88,114 138,114 138,90 188,90 188,66 254,66 254,162"
        fill="#dbeafe"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="188" y="66" width="66" height="10" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Upward golden career trajectory arrow */}
      <DirectionArrow
        x1={52}
        y1={116}
        x2={148}
        y2={48}
        color="#f59e0b"
        width={3.8}
        head={9}
        className="vv-anim-slide-up"
      />

      {/* Promoted professional standing proudly on top tier beneath glowing star */}
      <PersonBust
        cx={221}
        cy={34}
        scale={0.78}
        skin="#fbd3b4"
        hair="#1e2f47"
        hairStyle="parted"
        shirt="#ffffff"
        jacket="#285bcc"
        tie="#f59e0b"
        expr="smile"
      />
      <StarFourPoint cx={268} cy={32} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={176} cy={34} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'retire': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Left: Coat rack where necktie, blazer & briefcase are hung up for good! */}
      <line x1="62" y1="36" x2="62" y2="160" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 42 162 L 62 150 L 82 162" fill="none" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <path d="M 46 48 Q 62 38 78 48" fill="none" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      {/* Red necktie hanging on hook */}
      <polygon points="48,48 44,68 48,88 52,68" fill="#ef4444" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Briefcase resting parked at base of coat rack */}
      <rect x="68" y="138" width="32" height="22" rx="4" fill="#64748b" stroke={INK} strokeWidth="2" />
      <path d="M 78 138 V 134 H 90 V 138" fill="none" stroke={INK} strokeWidth="1.8" />

      {/* Transition arrow from work life to sunny freedom */}
      <DirectionArrow
        x1={108}
        y1={92}
        x2={156}
        y2={92}
        color="#f59e0b"
        width={3.4}
        head={8.5}
        className="vv-anim-slide-right"
      />

      {/* Right: Smiling silver-haired senior in casual cardigan + sunny horizon */}
      <SunWithRays cx={256} cy={44} r={17} rayLen={7} />
      <PersonBust
        cx={212}
        cy={96}
        scale={1.06}
        skin="#f3c19d"
        hair="#cbd5e1"
        hairStyle="parted"
        shirt="#fef3c7"
        jacket="#16a34a"
        glasses
        expr="smile"
      />
      {/* Gold retirement watch gift badge */}
      <circle cx="152" cy="140" r="14" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <circle cx="152" cy="140" r="9" fill="#ffffff" stroke="#b45309" strokeWidth="1.5" />
      <polyline points="152,135 152,140 156,142" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'retirement': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <defs>
        <linearGradient id={`${uid}-glow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#ffedd5" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-glow)`} />
      <SunWithRays cx={246} cy={46} r={19} rayLen={8} />
      <GroundShadow cx={146} cy={168} rx={114} ry={8} />

      {/* Gentle Wooden Rocking Chair with Silver-Haired Retiree Relaxing */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '116px 158px' }}>
        {/* Chair backrest & seat */}
        <line x1="82" y1="62" x2="94" y2="132" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
        <line x1="92" y1="128" x2="146" y2="128" stroke="#b47b4c" strokeWidth="6" strokeLinecap="round" />
        <line x1="98" y1="128" x2="92" y2="156" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
        <line x1="138" y1="128" x2="144" y2="156" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
        {/* Curved wooden rocker runner */}
        <path d="M 70 152 Q 118 170 164 150" fill="none" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />

        <PersonBust
          cx={118}
          cy={88}
          scale={0.94}
          skin="#fbd3b4"
          hair="#e2e8f0"
          hairStyle="bun"
          shirt="#ccfbf1"
          jacket="#0d9488"
          glasses
          expr="smile"
        />
      </g>

      {/* Side table with steaming teacup + golden nest-egg piggy bank */}
      <rect x="192" y="128" width="68" height="8" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <line x1="204" y1="136" x2="204" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="248" y1="136" x2="248" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      {/* Teacup */}
      <rect x="198" y="114" width="16" height="14" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <path d="M 206 108 Q 203 100 208 94" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      {/* Golden nest-egg piggy bank */}
      <ellipse cx="238" cy="116" rx="15" ry="11" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <circle cx="248" cy="113" r="1.5" fill={INK} />
      <rect x="251" y="114" width="4" height="5" rx="1.5" fill="#f59e0b" stroke={INK} strokeWidth="1.5" />
      <line x1="234" y1="106" x2="242" y2="106" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
