import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {Meeting40Art,meeting40Terms} from './Meeting40Context'
import {meeting40Motion} from './meeting40Motion.js'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 40: Meeting and presenting (31 terms)
   Geometric & animated vector illustrations - viewBox="0 0 304 192"
   ========================================================================== */

function CheckBadge({ cx, cy, r = 10, fill = '#16a34a', ring = '#ffffff', className = '' }) {
  const s = r / 10
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={ring} strokeWidth={1.8 * s} />
      <path
        d={`M ${(cx - 4.2 * s).toFixed(1)} ${(cy + 0.2 * s).toFixed(1)} L ${(cx - 1.1 * s).toFixed(1)} ${(cy + 3.4 * s).toFixed(1)} L ${(cx + 4.6 * s).toFixed(1)} ${(cy - 3.2 * s).toFixed(1)}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={2.4 * s}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function QuestionGlyph({ cx, cy, scale = 1, color = '#285bcc' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <path
        d="M -6.5 -7.5 C -6.5 -13.5, 6.8 -13.5, 6.8 -6.2 C 6.8 -1.8, 0.2 -0.8, 0.2 3.8"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="0.2" cy="10.2" r="2.1" fill={color} />
    </g>
  )
}

function PersonBust({
  cx,
  cy,
  scale = 1,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  coat = '#285bcc',
  accent = '#f59e0b',
  hairStyle = 0,
  muted = false,
  mood = 'smile',
  badge = false,
}) {
  const stroke = muted ? '#94a3b8' : '#1e2f47'
  const skinFill = muted ? '#e2e8f0' : skin
  const hairFill = muted ? '#cbd5e1' : hair
  const coatFill = muted ? '#cbd5e1' : coat
  const shirtFill = muted ? '#f1f5f9' : '#ffffff'

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={muted ? 0.68 : 1}>
      {/* Shoulders & blazer */}
      <path
        d="M -26 28 C -26 11, -15 5, 0 5 C 15 5, 26 11, 26 28 Z"
        fill={coatFill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Shirt V-collar & tie */}
      <polygon points="-7,6 0,20 7,6" fill={shirtFill} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
      {!muted && (
        <polygon points="-2.2,9 2.2,9 3,19 0,22 -3,19" fill={accent} />
      )}
      {badge && !muted && (
        <g>
          <path d="M -8 7 L -2 18 L 4 7" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="-6" y="16" width="12" height="9" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
          <line x1="-3" y1="20" x2="3" y2="20" stroke="#285bcc" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {/* Neck */}
      <rect x="-4.5" y="-1" width="9" height="8" rx="3" fill={skinFill} stroke={stroke} strokeWidth="1.8" />
      {/* Head */}
      <circle cx="0" cy="-12" r="13.5" fill={skinFill} stroke={stroke} strokeWidth="2.2" />
      {/* Hair styles */}
      {hairStyle === 0 && (
        <path
          d="M -13.5 -13 C -14 -24, -5 -27, 4 -26 C 12 -25, 14.5 -19, 13.5 -12 C 10 -17, 4 -18, -3 -17 C -8 -16.5, -11 -15, -13.5 -13 Z"
          fill={hairFill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 1 && (
        <path
          d="M -14.5 -8 C -16 -22, -7 -27, 0 -27 C 8 -27, 16 -21, 14.5 -8 C 12 -15, 7 -19, 0 -19 C -7 -19, -12 -15, -14.5 -8 Z"
          fill={hairFill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 2 && (
        <g>
          <circle cx="0" cy="-27" r="5.5" fill={hairFill} stroke={stroke} strokeWidth="1.8" />
          <path
            d="M -13.5 -12 C -13.5 -23, 13.5 -23, 13.5 -12 C 9 -17, -9 -17, -13.5 -12 Z"
            fill={hairFill}
            stroke={stroke}
            strokeWidth="1.8"
          />
        </g>
      )}
      {/* Facial features */}
      {!muted && (
        <g>
          <circle cx="-4.5" cy="-11.5" r="1.4" fill="#1e2f47" />
          <circle cx="4.5" cy="-11.5" r="1.4" fill="#1e2f47" />
          {mood === 'smile' && (
            <path d="M -3.8 -6.5 Q 0 -3.5 3.8 -6.5" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
          )}
          {mood === 'talk' && (
            <ellipse cx="0" cy="-6" rx="2.8" ry="2.2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
          )}
          {mood === 'neutral' && (
            <line x1="-3.2" y1="-6" x2="3.2" y2="-6" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
          )}
        </g>
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Participants and attendance
     ======================================================================== */

  absent: (uid) => (
    <VocabSvgCanvas bg="#f6f8fc">
      <defs>
        <linearGradient id={`${uid}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d49a6a" />
          <stop offset="100%" stopColor="#a86d3e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={174} rx={124} ry={8} />

      {/* Left & right occupied chairs */}
      <rect x="44" y="84" width="44" height="52" rx="10" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="216" y="84" width="44" height="52" rx="10" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Present colleagues */}
      <PersonBust cx={66} cy={110} scale={0.95} skin="#fbd3b4" hair="#1e2f47" coat="#3b82f6" hairStyle={0} mood="neutral" />
      <PersonBust cx={238} cy={110} scale={0.95} skin="#dfa378" hair="#451a03" coat="#0d9488" hairStyle={1} mood="neutral" />

      {/* Center EMPTY chair with coral highlight aura */}
      <rect
        x="118"
        y="66"
        width="68"
        height="72"
        rx="14"
        fill="#fff1f2"
        stroke="#ef4444"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />
      <rect x="128" y="76" width="48" height="58" rx="11" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="134" y="83" width="36" height="36" rx="7" fill="#cbd5e1" />
      {/* Dashed missing person silhouette on empty chair */}
      <circle cx="152" cy="96" r="10" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="3.5 3" />
      <path d="M 136 126 C 136 113, 168 113, 168 126" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="3.5 3" />

      {/* Floating missing-seat indicator badge */}
      <g className="vv-box vv-anim-float">
        <rect x="130" y="22" width="44" height="30" rx="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="146,52 158,52 152,60" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="145" y1="30" x2="159" y2="44" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="159" y1="30" x2="145" y2="44" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Conference table foreground */}
      <rect x="22" y="136" width="260" height="34" rx="8" fill={`url(#${uid}-desk)`} stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="30" y1="142" x2="274" y2="142" stroke="#f5d0a9" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      {/* Notebooks at occupied seats; empty nameplate in center */}
      <rect x="48" y="143" width="34" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="222" y="143" width="34" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="136,156 142,143 166,143 162,156" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="144" y1="150" x2="159" y2="150" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'attend a meeting': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      {/* Floor plane */}
      <path d="M 0 156 L 304 156 L 304 192 L 0 192 Z" fill="#e6eef9" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#cbd5e1" strokeWidth="2" />

      {/* Open conference room doorway on the left */}
      <rect x="22" y="22" width="68" height="134" rx="4" fill={`url(#${uid}-glass)`} stroke="#1e2f47" strokeWidth="2.4" />
      {/* Angled open glass door leaf */}
      <polygon points="22,22 52,32 52,148 22,156" fill="#93c5fd" fillOpacity="0.45" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="44" y="84" width="4" height="16" rx="2" fill="#1e2f47" />

      {/* Meeting room interior on the right: whiteboard + seated team */}
      <rect x="172" y="28" width="108" height="62" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="182" y="58" width="12" height="22" rx="2" fill="#60a5fa" />
      <rect x="199" y="48" width="12" height="32" rx="2" fill="#285bcc" />
      <rect x="216" y="40" width="12" height="40" rx="2" fill="#16a34a" />
      <line x1="238" y1="46" x2="268" y2="46" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="238" y1="58" x2="262" y2="58" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      <PersonBust cx={196} cy={118} scale={0.78} skin="#dfa378" hair="#1e2f47" coat="#475569" hairStyle={1} />
      <PersonBust cx={252} cy={118} scale={0.78} skin="#fbd3b4" hair="#78350f" coat="#0d9488" hairStyle={0} />
      <rect x="166" y="132" width="118" height="14" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="182" y1="146" x2="182" y2="164" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="268" y1="146" x2="268" y2="164" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />

      {/* Walking person actively entering the meeting room */}
      <GroundShadow cx={102} cy={166} rx={26} ry={6} />
      {/* Striding legs */}
      <path d="M 96 122 L 84 160 L 92 162" fill="none" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 106 122 L 120 158 L 128 156" fill="none" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Torso in blue blazer */}
      <path d="M 88 78 C 88 68, 114 68, 116 80 L 114 124 L 90 124 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Folder held forward */}
      <rect x="106" y="92" width="24" height="18" rx="3" transform="rotate(-10 118 101)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 98 84 L 112 98" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
      <circle cx="114" cy="99" r="3.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Head facing right */}
      <circle cx="103" cy="54" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 91 53 C 91 41, 108 39, 114 48 C 108 45, 98 46, 91 53 Z" fill="#1e2f47" />
      <circle cx="108" cy="53" r="1.5" fill="#1e2f47" />
      <path d="M 106 59 Q 110 61 112 58" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />

      {/* Animated entry arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={126} y1={74} x2={160} y2={74} color="#f97316" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  attendee: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={118} ry={8} />

      {/* Muted flanking participants for meeting context */}
      <PersonBust cx={58} cy={112} scale={0.86} muted={true} hairStyle={1} />
      <PersonBust cx={246} cy={112} scale={0.86} muted={true} hairStyle={2} />

      {/* Spotlight halo behind focal attendee */}
      <circle cx="152" cy="98" r="52" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="152" cy="98" r="42" fill="#eff6ff" />

      {/* Bouncing focus pointer above attendee */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={16} x2={152} y2={42} color="#285bcc" width={3.6} head={9} />
      </g>

      {/* Focal attendee with lanyard conference badge */}
      <PersonBust
        cx={152}
        cy={106}
        scale={1.22}
        skin="#fbd3b4"
        hair="#1e2f47"
        coat="#285bcc"
        accent="#f59e0b"
        hairStyle={0}
        mood="smile"
        badge={true}
      />

      {/* Shared meeting table ledge */}
      <rect x="20" y="140" width="264" height="30" rx="8" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="28" y1="146" x2="276" y2="146" stroke="#f5d0a9" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

      {/* Attendee's notebook, pen, and mug */}
      <polygon points="122,158 130,144 174,144 182,158" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="135" y1="150" x2="168" y2="150" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="188" y1="146" x2="196" y2="158" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <rect x="96" y="132" width="14" height="16" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 110 136 C 115 136, 115 144, 110 144" fill="none" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'board of directors': (uid) => (
    <VocabSvgCanvas bg="#f5f6fa">
      <defs>
        <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9a5b32" />
          <stop offset="50%" stopColor="#7c4321" />
          <stop offset="100%" stopColor="#5c2f14" />
        </linearGradient>
      </defs>

      {/* Executive boardroom skyline window + growth plaque */}
      <rect x="26" y="14" width="166" height="44" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
      <rect x="42" y="30" width="18" height="28" fill="#93c5fd" />
      <rect x="66" y="22" width="22" height="36" fill="#60a5fa" />
      <rect x="94" y="34" width="16" height="24" fill="#93c5fd" />
      <rect x="118" y="25" width="20" height="33" fill="#60a5fa" />
      <line x1="109" y1="14" x2="109" y2="58" stroke="#1e2f47" strokeWidth="2" />

      <rect x="208" y="14" width="70" height="44" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <polyline
        points="218,48 232,38 246,42 266,24"
        fill="none"
        stroke="#16a34a"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="266" cy="24" r="3" fill="#16a34a" />

      {/* Chairperson at head of boardroom in tall leather chair */}
      <rect x="132" y="48" width="40" height="46" rx="9" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <PersonBust cx={152} cy={78} scale={0.76} skin="#fbd3b4" hair="#475569" coat="#0f172a" accent="#ef4444" hairStyle={0} />

      {/* Flanking executive directors around upper arc */}
      <rect x="68" y="64" width="32" height="36" rx="7" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <PersonBust cx={84} cy={88} scale={0.68} skin="#dfa378" hair="#1e2f47" coat="#1e3a8a" accent="#fbbf24" hairStyle={1} />

      <rect x="204" y="64" width="32" height="36" rx="7" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <PersonBust cx={220} cy={88} scale={0.68} skin="#fbd3b4" hair="#78350f" coat="#1e3a8a" accent="#38bdf8" hairStyle={2} />

      {/* Side directors */}
      <PersonBust cx={42} cy={116} scale={0.72} skin="#c6865c" hair="#1e2f47" coat="#334155" accent="#f59e0b" hairStyle={0} />
      <PersonBust cx={262} cy={116} scale={0.72} skin="#fbd3b4" hair="#1e2f47" coat="#334155" accent="#10b981" hairStyle={1} />

      {/* Grand oval mahogany boardroom table */}
      <GroundShadow cx={152} cy={166} rx={114} ry={14} opacity={0.14} />
      <ellipse cx="152" cy="134" rx="108" ry="34" fill="#4a2511" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="152" cy="128" rx="108" ry="34" fill={`url(#${uid}-wood)`} stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="152" cy="128" rx="88" ry="23" fill="none" stroke="#c28558" strokeWidth="1.4" opacity="0.55" />

      {/* Board briefing folders on the table */}
      <rect x="138" y="103" width="28" height="16" rx="2.5" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="82" y="114" width="24" height="14" rx="2.5" transform="rotate(-14 94 121)" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="198" y="114" width="24" height="14" rx="2.5" transform="rotate(14 210 121)" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="112" y="134" width="24" height="14" rx="2.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="168" y="134" width="24" height="14" rx="2.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Two foreground director backs-of-chairs */}
      <rect x="92" y="150" width="38" height="32" rx="9" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="111" cy="142" r="10" fill="#1e2f47" />
      <rect x="174" y="150" width="38" height="32" rx="9" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="193" cy="142" r="10" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Meeting plans and records
     ======================================================================== */

  'action item': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={166} rx={96} ry={8} />

      {/* Single focused task card */}
      <rect x="36" y="34" width="194" height="122" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Left energetic orange stripe */}
      <path d="M 52 34 L 48 34 A 12 12 0 0 0 36 46 L 36 144 A 12 12 0 0 0 48 156 L 52 156 Z" fill="#f97316" />

      {/* Bold action lightning-checkbox */}
      <rect x="64" y="52" width="34" height="34" rx="9" fill="#fff7ed" stroke="#f97316" strokeWidth="2.4" />
      <polygon
        points="83,57 74,70 81,70 79,81 89,67 82,67"
        fill="#f97316"
        stroke="#c2410c"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Task specification bars */}
      <rect x="110" y="56" width="100" height="9" rx="4.5" fill="#1e2f47" />
      <rect x="110" y="72" width="76" height="7" rx="3.5" fill="#94a3b8" />

      <line x1="64" y1="102" x2="212" y2="102" stroke="#e2e8f0" strokeWidth="2" />

      {/* Owner avatar chip on bottom-left */}
      <rect x="64" y="114" width="66" height="26" rx="13" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
      <circle cx="79" cy="127" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="94" y1="127" x2="118" y2="127" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />

      {/* Due-time pill on bottom-right */}
      <rect x="142" y="114" width="70" height="26" rx="13" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
      <circle cx="157" cy="127" r="7" fill="#ffffff" stroke="#d97706" strokeWidth="1.7" />
      <polyline points="157,123 157,127 160,129" fill="none" stroke="#d97706" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="171" y1="127" x2="198" y2="127" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />

      {/* Forward execution arrow launching out */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="256" cy="95" r="20" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <DirectionArrow x1={246} y1={95} x2={266} y2={95} color="#285bcc" width={3.4} head={8} />
      </g>
      <StarFourPoint cx={244} cy={42} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'action points': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={94} ry={7} />

      {/* Structured multi-point takeaway board */}
      <rect x="48" y="16" width="208" height="156" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 48 30 A 14 14 0 0 1 62 16 L 242 16 A 14 14 0 0 1 256 30 L 256 44 L 48 44 Z" fill="#285bcc" />
      <line x1="66" y1="30" x2="148" y2="30" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="236" cy="30" r="5" fill="#fbbf24" />

      {/* Four distinct numbered & color-coded action rows */}
      {[
        { y: 60, color: '#ef4444', pale: '#fee2e2', w: 92, n: '1' },
        { y: 88, color: '#f59e0b', pale: '#fef3c7', w: 106, n: '2' },
        { y: 116, color: '#0d9488', pale: '#ccfbf1', w: 84, n: '3' },
        { y: 144, color: '#7c3aed', pale: '#ede9fe', w: 98, n: '4' },
      ].map((row, idx) => (
        <g key={row.n}>
          <circle cx="72" cy={row.y} r="10" fill={row.pale} stroke={row.color} strokeWidth="2" />
          <text x="72" y={row.y + 3.8} textAnchor="middle" fill={row.color} fontSize="11" fontWeight="800">
            {row.n}
          </text>
          <rect x="90" y={row.y - 4} width={row.w} height="8" rx="4" fill="#334155" />
          <g className={idx % 2 === 0 ? 'vv-box vv-anim-wave' : 'vv-box vv-anim-wave-delay'}>
            <DirectionArrow x1={206} y1={row.y} x2={222} y2={row.y} color={row.color} width={2.6} head={6} />
          </g>
          <circle cx="236" cy={row.y} r="7" fill={row.color} opacity="0.22" />
          <circle cx="236" cy={row.y} r="3.5" fill={row.color} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  agenda: () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={152} cy={177} rx={84} ry={7} />

      {/* Mini companion clock on the left */}
      <AnalogClockDial cx={42} cy={134} r={22} hourAngle={-90} minuteAngle={0} rimColor="#285bcc" />

      {/* Formal clipboard backing */}
      <rect x="78" y="18" width="148" height="154" rx="14" fill="#c28552" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="86" y="28" width="132" height="136" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />

      {/* Metallic top clip */}
      <rect x="124" y="10" width="56" height="18" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="16" r="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Vertical schedule spine */}
      <line x1="138" y1="48" x2="138" y2="150" stroke="#93c5fd" strokeWidth="2.2" />

      {/* Time-blocked schedule slots (numeric only) */}
      {[
        { y: 52, t: '9:00', w: 56, dot: '#285bcc' },
        { y: 80, t: '9:30', w: 48, dot: '#0d9488' },
        { y: 108, t: '10:00', w: 58, dot: '#f59e0b' },
        { y: 136, t: '10:30', w: 42, dot: '#7c3aed' },
      ].map((slot) => (
        <g key={slot.t}>
          <rect x="93" y={slot.y - 9} width="36" height="18" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.4" />
          <text x="111" y={slot.y + 3.5} textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">
            {slot.t}
          </text>
          <circle cx="138" cy={slot.y} r="4.5" fill={slot.dot} stroke="#ffffff" strokeWidth="1.5" />
          <rect x="148" y={slot.y - 5} width={slot.w} height="5.5" rx="2.7" fill="#1e2f47" />
          <rect x="148" y={slot.y + 3} width={slot.w - 14} height="4" rx="2" fill="#cbd5e1" />
        </g>
      ))}

      {/* Capped pen beside clipboard */}
      <g transform="rotate(8 248 104)">
        <rect x="244" y="48" width="9" height="96" rx="4.5" fill="#1e2f47" />
        <rect x="244" y="48" width="9" height="26" rx="4" fill="#285bcc" />
        <path d="M 253 56 L 258 56 L 258 78" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <polygon points="244,144 253,144 248.5,156" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'any other business / AOB': () => (
    <VocabSvgCanvas bg="#f6f8fc">
      <GroundShadow cx={112} cy={175} rx={76} ry={7} />

      {/* Agenda card where regular items 1-3 are done and bottom slot 4 is open floor */}
      <rect x="34" y="18" width="152" height="154" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="34" y="18" width="152" height="24" rx="14" fill="#e2e8f0" />
      <rect x="34" y="30" width="152" height="12" fill="#e2e8f0" />
      <line x1="34" y1="42" x2="186" y2="42" stroke="#1e2f47" strokeWidth="2" />

      {/* Completed regular items 1, 2, 3 */}
      {[58, 82, 106].map((y, idx) => (
        <g key={y} opacity="0.72">
          <CheckBadge cx={54} cy={y} r={8} fill="#16a34a" />
          <line x1="70" y1={y} x2={162 - idx * 12} y2={y} stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}

      <line x1="46" y1="122" x2="174" y2="122" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Highlighted final open-floor item at the very bottom */}
      <circle cx="60" cy="146" r="18" fill="#fbbf24" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <rect x="44" y="130" width="132" height="32" rx="9" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <circle cx="60" cy="146" r="9.5" fill="#f59e0b" />
      <line x1="55.5" y1="146" x2="64.5" y2="146" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="60" y1="141.5" x2="60" y2="150.5" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      {/* Ellipsis dots signifying open extra topics */}
      <circle cx="84" cy="146" r="3" fill="#b45309" />
      <circle cx="96" cy="146" r="3" fill="#b45309" />
      <circle cx="108" cy="146" r="3" fill="#b45309" />
      <QuestionGlyph cx={154} cy={145} scale={0.72} color="#d97706" />

      {/* Attendee on the right raising a finger to bring up one last topic */}
      <g className="vv-box vv-anim-float">
        <rect x="202" y="28" width="76" height="50" rx="14" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.3" />
        <polygon points="228,78 240,78 234,88" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Lightbulb + plus inside speech bubble */}
        <circle cx="228" cy="50" r="10" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
        <rect x="224" y="60" width="8" height="4" rx="1.5" fill="#94a3b8" />
        <line x1="250" y1="52" x2="262" y2="52" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        <line x1="256" y1="46" x2="256" y2="58" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      </g>

      <PersonBust cx={242} cy={136} scale={1.02} skin="#fbd3b4" hair="#1e2f47" coat="#285bcc" hairStyle={0} mood="talk" />
      {/* Raised index finger */}
      <path d="M 214 146 L 208 118" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <circle cx="207" cy="113" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="207" y1="110" x2="207" y2="101" stroke="#fbd3b4" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="207" y1="110" x2="207" y2="101" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'main objective': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Secondary minor faded targets in background */}
      <g opacity="0.32">
        <circle cx="52" cy="70" r="22" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" />
        <circle cx="52" cy="70" r="12" fill="#cbd5e1" />
        <circle cx="52" cy="70" r="4" fill="#64748b" />
      </g>
      <g opacity="0.32">
        <circle cx="256" cy="126" r="20" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" />
        <circle cx="256" cy="126" r="11" fill="#cbd5e1" />
        <circle cx="256" cy="126" r="4" fill="#64748b" />
      </g>

      <GroundShadow cx={152} cy={175} rx={68} ry={7} />

      {/* Tripod legs supporting primary target */}
      <line x1="136" y1="142" x2="116" y2="174" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="168" y1="142" x2="188" y2="174" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="152" y1="146" x2="152" y2="174" stroke="#5c371b" strokeWidth="4" strokeLinecap="round" />

      {/* Primary #1 bullseye target */}
      <circle cx="152" cy="96" r="54" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="152" cy="96" r="41" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="96" r="28" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="96" r="15" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="96" r="5.5" fill="#ef4444" />

      {/* Pulsing bullseye impact ring */}
      <circle cx="152" cy="96" r="18" fill="none" stroke="#fef08a" strokeWidth="3" className="vv-box vv-anim-pulse-ring" />

      {/* Golden #1 crown badge at top of main target */}
      <polygon
        points="136,34 142,20 152,28 162,20 168,34"
        fill="#fbbf24"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Arrow striking dead center */}
      <g>
        <line x1="152" y1="96" x2="238" y2="42" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />
        <polygon points="152,96 164,83 168,92" fill="#1e2f47" />
        <polygon points="226,50 238,32 246,38 234,54" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="232,46 248,48 242,56 228,52" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      </g>

      <StarFourPoint cx={104} cy={42} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={146} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'meeting minutes': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={176} rx={86} ry={7} />

      {/* Back stacked sheet */}
      <rect
        x="84"
        y="22"
        width="144"
        height="148"
        rx="10"
        transform="rotate(4 156 96)"
        fill="#e2e8f0"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />

      {/* Front official record sheet */}
      <rect x="76" y="18" width="144" height="150" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Top corner staple */}
      <line x1="84" y1="28" x2="94" y2="24" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Header metadata bar: mini clock + 3 attendee heads */}
      <rect x="88" y="32" width="120" height="24" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.6" />
      <circle cx="102" cy="44" r="7" fill="#ffffff" stroke="#285bcc" strokeWidth="1.8" />
      <polyline points="102,40 102,44 105,46" fill="none" stroke="#285bcc" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="172" cy="44" r="4.5" fill="#3b82f6" />
      <circle cx="183" cy="44" r="4.5" fill="#0d9488" />
      <circle cx="194" cy="44" r="4.5" fill="#f59e0b" />

      {/* Recorded speech-quote block */}
      <rect x="90" y="66" width="4" height="28" rx="2" fill="#285bcc" />
      <line x1="102" y1="70" x2="196" y2="70" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="102" y1="80" x2="184" y2="80" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="102" y1="90" x2="166" y2="90" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />

      {/* Recorded decisions with mini checks */}
      <CheckBadge cx={96} cy={110} r={6.5} fill="#16a34a" />
      <line x1="110" y1="110" x2="192" y2="110" stroke="#334155" strokeWidth="3" strokeLinecap="round" />

      <CheckBadge cx={96} cy={128} r={6.5} fill="#16a34a" />
      <line x1="110" y1="128" x2="170" y2="128" stroke="#334155" strokeWidth="3" strokeLinecap="round" />

      {/* Official blue circular record stamp */}
      <circle cx="192" cy="144" r="14" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="192" cy="144" r="9" fill="none" stroke="#285bcc" strokeWidth="1.5" />
      <path d="M 188 144 L 191 147 L 197 141" fill="none" stroke="#285bcc" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'on the agenda': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={176} rx={78} ry={7} />

      {/* Agenda board on left-center */}
      <rect x="30" y="20" width="156" height="152" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 30 34 A 14 14 0 0 1 44 20 L 172 20 A 14 14 0 0 1 186 34 L 186 44 L 30 44 Z" fill="#1e2f47" />
      <line x1="48" y1="32" x2="124" y2="32" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

      {/* Muted slot 1 */}
      <text x="48" y="64" fill="#94a3b8" fontSize="11" fontWeight="800">1</text>
      <rect x="62" y="56" width="96" height="7" rx="3.5" fill="#cbd5e1" />

      {/* SPOTLIGHTED slot 2: "on the agenda"! */}
      <rect x="38" y="74" width="140" height="36" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" />
      <circle cx="54" cy="92" r="9.5" fill="#f59e0b" />
      <text x="54" y="95.8" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">2</text>
      {/* Mini bar-chart icon + bold title bar inside slot 2 */}
      <rect x="70" y="91" width="4" height="9" rx="1" fill="#285bcc" />
      <rect x="76" y="86" width="4" height="14" rx="1" fill="#285bcc" />
      <rect x="82" y="82" width="4" height="18" rx="1" fill="#16a34a" />
      <rect x="94" y="86" width="58" height="6" rx="3" fill="#1e2f47" />
      <rect x="94" y="95" width="38" height="4.5" rx="2.2" fill="#92400e" opacity="0.55" />
      <CheckBadge cx={164} cy={92} r={8.5} fill="#16a34a" />

      {/* Muted slots 3 & 4 */}
      <text x="48" y="130" fill="#94a3b8" fontSize="11" fontWeight="800">3</text>
      <rect x="62" y="122" width="104" height="7" rx="3.5" fill="#cbd5e1" />
      <text x="48" y="154" fill="#94a3b8" fontSize="11" fontWeight="800">4</text>
      <rect x="62" y="146" width="82" height="7" rx="3.5" fill="#cbd5e1" />

      {/* Focal pointer arrow & confirmation badge on the right */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={236} y1={92} x2={194} y2={92} color="#285bcc" width={4} head={10} />
      </g>
      <circle cx="256" cy="92" r="22" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <rect x="245" y="88" width="5" height="12" rx="1.5" fill="#285bcc" />
      <rect x="253" y="82" width="5" height="18" rx="1.5" fill="#285bcc" />
      <rect x="261" y="76" width="5" height="24" rx="1.5" fill="#16a34a" />
      <StarFourPoint cx={256} cy={48} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'review the minutes': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-lens`}>
          <circle cx="164" cy="96" r="34" />
        </clipPath>
      </defs>
      <GroundShadow cx={136} cy={176} rx={84} ry={7} />

      {/* Meeting minutes document on desk */}
      <rect x="58" y="18" width="148" height="152" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="70" y="30" width="124" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
      <circle cx="82" cy="40" r="6" fill="#ffffff" stroke="#285bcc" strokeWidth="1.6" />
      <polyline points="82,37 82,40 84.5,41.5" fill="none" stroke="#285bcc" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="166" cy="40" r="4" fill="#3b82f6" />
      <circle cx="176" cy="40" r="4" fill="#0d9488" />
      <circle cx="186" cy="40" r="4" fill="#f59e0b" />

      {/* Highlighted & checked lines */}
      <rect x="70" y="60" width="106" height="10" rx="3" fill="#fef08a" />
      <line x1="74" y1="65" x2="170" y2="65" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
      <CheckBadge cx={188} cy={65} r={6} fill="#16a34a" />

      <line x1="74" y1="84" x2="164" y2="84" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="70" y="96" width="112" height="11" rx="3" fill="#bbf7d0" />
      <line x1="74" y1="101.5" x2="176" y2="101.5" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="74" y1="120" x2="156" y2="120" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="74" y1="138" x2="140" y2="138" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      <CheckBadge cx={188} cy={138} r={6} fill="#16a34a" />

      {/* Scanning magnifying glass inspecting the minutes */}
      <g className="vv-box vv-anim-float">
        {/* Magnified lens interior */}
        <circle cx="164" cy="96" r="35" fill="#e0f2fe" fillOpacity="0.55" />
        <g clipPath={`url(#${uid}-lens)`}>
          <rect x="120" y="60" width="90" height="76" fill="#f0f9ff" />
          <line x1="126" y1="80" x2="196" y2="80" stroke="#1e2f47" strokeWidth="4.4" strokeLinecap="round" />
          <rect x="124" y="92" width="76" height="15" rx="4" fill="#fef08a" />
          <line x1="128" y1="99.5" x2="184" y2="99.5" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
          <CheckBadge cx={194} cy={99.5} r={8} fill="#16a34a" />
          <line x1="126" y1="118" x2="180" y2="118" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" />
        </g>

        {/* Handle & rim */}
        <line x1="189" y1="121" x2="236" y2="164" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <line x1="192" y1="124" x2="236" y2="164" stroke="#b47b4c" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="164" cy="96" r="35" fill="none" stroke="#1e2f47" strokeWidth="5.5" />
        <circle cx="164" cy="96" r="35" fill="none" stroke="#3b82f6" strokeWidth="2.4" />
        <path d="M 142 76 A 26 26 0 0 1 174 70" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  strategy: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={120} cy={166} rx={88} ry={7} />
      <GroundShadow cx={246} cy={174} rx={32} ry={6} opacity={0.14} />

      {/* Tactical strategy board */}
      <rect x="24" y="24" width="188" height="132" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="32" y="32" width="172" height="116" rx="7" fill="#f8fafc" stroke="#dbeafe" strokeWidth="1.5" />

      {/* Subtle tactical grid lines */}
      <line x1="88" y1="32" x2="88" y2="148" stroke="#e2e8f0" strokeWidth="1.4" />
      <line x1="146" y1="32" x2="146" y2="148" stroke="#e2e8f0" strokeWidth="1.4" />
      <line x1="32" y1="90" x2="204" y2="90" stroke="#e2e8f0" strokeWidth="1.4" />

      {/* Red X obstacles */}
      {[
        [96, 114],
        [136, 62],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <line x1={cx - 8} y1={cy - 8} x2={cx + 8} y2={cy + 8} stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
          <line x1={cx + 8} y1={cy - 8} x2={cx - 8} y2={cy + 8} stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      ))}

      {/* Strategic route bypassing obstacles to reach gold flag */}
      <path
        d="M 52 126 C 52 72, 92 66, 110 88 C 128 110, 168 116, 178 64"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={174} y1={78} x2={179} y2={58} color="#285bcc" width={3.4} head={8} />

      {/* Start circle & waypoint */}
      <circle cx="52" cy="126" r="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.6" />
      <circle cx="110" cy="88" r="5.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.6" />

      {/* Goal flag at destination */}
      <line x1="182" y1="54" x2="182" y2="36" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="182,36 198,42 182,48" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />

      {/* Sculpted chess knight piece in right foreground */}
      <g>
        {/* Pedestal base */}
        <rect x="220" y="160" width="52" height="10" rx="4" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 226 160 L 230 148 L 262 148 L 266 160 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Knight head & neck silhouette */}
        <path
          d="M 232 148 C 230 124, 236 104, 224 94 L 220 86 L 234 74 L 238 64 L 246 72 C 260 74, 268 88, 266 108 C 264 124, 258 136, 262 148 Z"
          fill="#475569"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Specular highlight & eye on chess knight */}
        <path d="M 250 80 C 258 86, 260 100, 256 118" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="236" cy="82" r="2.2" fill="#f8fafc" />
      </g>
    </VocabSvgCanvas>
  ),

  'take minutes': () => (
    <VocabSvgCanvas bg="#f6f9fe">
      {/* Live meeting speech bubbles + ticking clock in upper-left */}
      <AnalogClockDial cx={46} cy={46} r={20} hourAngle={-30} minuteAngle={60} animateMinute={true} rimColor="#285bcc" />

      <g className="vv-box vv-anim-float">
        <rect x="78" y="20" width="56" height="28" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <polygon points="92,48 102,48 94,56" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="90" y1="31" x2="122" y2="31" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="90" y1="38" x2="112" y2="38" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <rect x="144" y="16" width="52" height="24" rx="9" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
        <line x1="154" y1="28" x2="184" y2="28" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      <GroundShadow cx={154} cy={176} rx={88} ry={7} />

      {/* Spiral ruled notepad on desk */}
      <rect x="78" y="58" width="144" height="114" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="100" y1="58" x2="100" y2="172" stroke="#fca5a5" strokeWidth="1.6" />
      {[96, 118, 140, 162, 184, 206].map((sx) => (
        <rect key={sx} x={sx - 2.5} y="52" width="5" height="12" rx="2.5" fill="#475569" />
      ))}

      {/* Ruled lines + bulleted live notes */}
      {[82, 102, 122, 142, 158].map((ly) => (
        <line key={ly} x1="86" y1={ly} x2="214" y2={ly} stroke="#e2e8f0" strokeWidth="1.5" />
      ))}
      <circle cx="92" cy="78" r="2.8" fill="#285bcc" />
      <line x1="106" y1="78" x2="196" y2="78" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />

      <circle cx="92" cy="98" r="2.8" fill="#285bcc" />
      <line x1="106" y1="98" x2="184" y2="98" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />

      <circle cx="92" cy="118" r="2.8" fill="#f97316" />
      <line x1="106" y1="118" x2="158" y2="118" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />

      {/* Hand actively writing with fountain/roller pen */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '242px 132px' }}>
        {/* Pen body angled to nib at (162, 118) */}
        <line x1="165" y1="116" x2="226" y2="72" stroke="#1e2f47" strokeWidth="8" strokeLinecap="round" />
        <line x1="168" y1="114" x2="224" y2="73" stroke="#285bcc" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="158,120 166,112 170,118" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Writer's hand & cuff */}
        <path
          d="M 192 98 C 198 88, 218 88, 232 102 L 246 116 L 228 134 L 204 118 C 194 112, 188 106, 192 98 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 234 140 L 254 118 L 280 142 L 260 164 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Meetings and presentations
     ======================================================================== */

  'conference call': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Dashed wireless links from central phone hub to 4 remote callers */}
      <line x1="94" y1="58" x2="152" y2="96" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="4 4" />
      <line x1="210" y1="58" x2="152" y2="96" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="4 4" />
      <line x1="94" y1="138" x2="152" y2="96" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="4 4" />
      <line x1="210" y1="138" x2="152" y2="96" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="4 4" />

      {/* Four remote caller tiles with headsets & live audio bars */}
      {[
        { x: 24, y: 18, skin: '#fbd3b4', hair: '#1e2f47', coat: '#3b82f6', hs: 0 },
        { x: 196, y: 18, skin: '#dfa378', hair: '#451a03', coat: '#0d9488', hs: 1 },
        { x: 24, y: 106, skin: '#c6865c', hair: '#1e2f47', coat: '#7c3aed', hs: 2 },
        { x: 196, y: 106, skin: '#fbd3b4', hair: '#78350f', coat: '#f97316', hs: 0 },
      ].map((tile, idx) => (
        <g key={idx}>
          <rect x={tile.x} y={tile.y} width="84" height="68" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <PersonBust
            cx={tile.x + 36}
            cy={tile.y + 46}
            scale={0.68}
            skin={tile.skin}
            hair={tile.hair}
            coat={tile.coat}
            hairStyle={tile.hs}
          />
          {/* Headset band & mic boom */}
          <path
            d={`M ${tile.x + 25} ${tile.y + 37} A 11 11 0 0 1 ${tile.x + 47} ${tile.y + 37}`}
            fill="none"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <rect x={tile.x + 22} y={tile.y + 35} width="4" height="7" rx="2" fill="#285bcc" />
          <rect x={tile.x + 46} y={tile.y + 35} width="4" height="7" rx="2" fill="#285bcc" />
          <path d={`M ${tile.x + 48} ${tile.y + 41} Q ${tile.x + 44} ${tile.y + 46} ${tile.x + 39} ${tile.y + 45}`} fill="none" stroke="#1e2f47" strokeWidth="1.5" />

          {/* Live green audio equalizer bars */}
          <rect x={tile.x + 64} y={tile.y + 26} width="3.5" height="14" rx="1.5" fill="#16a34a" className="vv-box vv-anim-grow" />
          <rect x={tile.x + 70} y={tile.y + 20} width="3.5" height="20" rx="1.5" fill="#22c55e" className="vv-box vv-anim-grow" />
        </g>
      ))}

      {/* Central conference phone hub with pulsing signal ring */}
      <circle cx="152" cy="96" r="28" fill="#3b82f6" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="96" r="24" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Crisp phone handset icon */}
      <path
        d="M 142 86 C 144 84, 147 84, 149 87 L 151 90 C 151 92, 149 93, 148 94 C 150 97, 153 100, 156 102 C 157 101, 158 99, 160 99 L 163 101 C 166 103, 166 106, 164 108 C 159 112, 140 93, 142 86 Z"
        fill="#ffffff"
      />
    </VocabSvgCanvas>
  ),

  'give a presentation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Large wall projection screen on the right */}
      <rect x="128" y="20" width="154" height="98" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="122" y="16" width="166" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2" />

      {/* Presentation chart & pie graphics on screen */}
      <line x1="144" y1="36" x2="210" y2="36" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="166" cy="72" r="20" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <path d="M 166 72 L 166 52 A 20 20 0 0 1 185 78 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />

      <rect x="206" y="78" width="13" height="22" rx="2" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="225" y="64" width="13" height="36" rx="2" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="244" y="48" width="13" height="52" rx="2" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.6" />
      <polyline points="212,72 231,58 250,42" fill="none" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />

      {/* Presenter standing on left actively speaking & pointing */}
      <PersonBust
        cx={68}
        cy={110}
        scale={1.14}
        skin="#fbd3b4"
        hair="#1e2f47"
        coat="#285bcc"
        accent="#f97316"
        hairStyle={0}
        mood="talk"
      />

      {/* Voice projection arcs from presenter */}
      <path d="M 90 88 A 12 12 0 0 1 90 104" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />

      {/* Outstretched arm + pointer stick */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '88px 116px' }}>
        <path d="M 88 118 L 114 102" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" />
        <circle cx="116" cy="100" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="118" y1="98" x2="164" y2="70" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="164" cy="70" r="3" fill="#ef4444" />
      </g>

      {/* Foreground audience silhouettes watching attentively */}
      {[138, 198, 258].map((ax, idx) => (
        <g key={ax}>
          <path
            d={`M ${ax - 24} 192 C ${ax - 24} 172, ${ax + 24} 172, ${ax + 24} 192 Z`}
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <circle cx={ax} cy={156 + (idx % 2) * 3} r="12" fill={idx === 1 ? '#334155' : '#1e2f47'} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'meeting / meetings': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      {/* Overlapping recurring calendar cards in top-right (singular + plural nod) */}
      <rect x="234" y="14" width="46" height="40" rx="8" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
      <rect x="220" y="22" width="46" height="40" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 220 30 A 8 8 0 0 1 228 22 L 258 22 A 8 8 0 0 1 266 30 L 266 34 L 220 34 Z" fill="#285bcc" />
      <circle cx="234" cy="46" r="3" fill="#285bcc" />
      <circle cx="244" cy="46" r="3" fill="#f97316" />
      <circle cx="254" cy="46" r="3" fill="#cbd5e1" />

      {/* Subtle conversational bubble above table */}
      <g className="vv-box vv-anim-float">
        <rect x="114" y="22" width="64" height="28" rx="11" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
        <polygon points="140,50 150,50 144,58" fill="#ffffff" stroke="#285bcc" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="132" cy="36" r="3" fill="#285bcc" />
        <circle cx="146" cy="36" r="3" fill="#0d9488" />
        <circle cx="160" cy="36" r="3" fill="#f59e0b" />
      </g>

      {/* Four colleagues gathered around shared conference table */}
      <PersonBust cx={84} cy={96} scale={0.86} skin="#fbd3b4" hair="#1e2f47" coat="#285bcc" hairStyle={0} mood="smile" />
      <PersonBust cx={152} cy={88} scale={0.86} skin="#dfa378" hair="#451a03" coat="#0d9488" hairStyle={1} mood="talk" />
      <PersonBust cx={218} cy={96} scale={0.86} skin="#c6865c" hair="#1e2f47" coat="#7c3aed" hairStyle={2} mood="smile" />

      <GroundShadow cx={152} cy={176} rx={114} ry={8} />

      {/* Rounded conference table with laptops & cups */}
      <rect x="38" y="118" width="228" height="40" rx="16" fill="#c28552" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="52" y1="124" x2="252" y2="124" stroke="#f5d0a9" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line x1="68" y1="158" x2="68" y2="176" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="236" y1="158" x2="236" y2="176" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />

      {/* Laptop, document, and coffee cups on table */}
      <polygon points="78,136 84,112 118,112 114,136" fill="#334155" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="99" cy="124" r="3" fill="#93c5fd" />
      <rect x="136" y="126" width="36" height="18" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="142" y1="133" x2="164" y2="133" stroke="#285bcc" strokeWidth="2" strokeLinecap="round" />
      <rect x="196" y="122" width="12" height="14" rx="2.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Fourth colleague seated in foreground center-right */}
      <path d="M 156 184 C 156 164, 200 164, 200 184 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="178" cy="150" r="11" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  presentation: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle overhead projector light cone */}
      <polygon points="140,0 164,0 242,32 62,32" fill={`url(#${uid}-beam)`} />
      <GroundShadow cx={152} cy={178} rx={72} ry={6} />

      {/* Tripod stand & vertical mast */}
      <line x1="152" y1="18" x2="152" y2="174" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1="152" y1="146" x2="114" y2="176" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="152" y1="146" x2="190" y2="176" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />

      {/* Pull-down projection screen */}
      <rect x="58" y="28" width="188" height="110" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="50" y="22" width="204" height="9" rx="4.5" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="52" y="136" width="200" height="6" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="152" cy="146" r="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Rich presentation deck content on screen */}
      <rect x="70" y="38" width="164" height="16" rx="5" fill="#285bcc" />
      <line x1="80" y1="46" x2="146" y2="46" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

      {/* Left donut chart */}
      <circle cx="104" cy="94" r="24" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <path d="M 104 94 L 104 70 A 24 24 0 0 1 127 102 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M 104 94 L 127 102 A 24 24 0 0 1 92 115 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="104" cy="94" r="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Right rising bar chart + bullet bars */}
      <rect x="148" y="96" width="14" height="22" rx="2.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="168" y="84" width="14" height="34" rx="2.5" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="188" y="70" width="14" height="48" rx="2.5" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="208" y="60" width="14" height="58" rx="2.5" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="144" y1="118" x2="228" y2="118" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Wireless clicker remote at bottom-right */}
      <rect x="236" y="142" width="18" height="32" rx="9" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="245" cy="152" r="3.5" fill="#ef4444" />
      <circle cx="245" cy="162" r="2.2" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  slide: () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Partially visible neighbor slides in deck carousel */}
      <rect x="-26" y="48" width="74" height="96" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" opacity="0.55" />
      <rect x="-14" y="62" width="46" height="8" rx="4" fill="#cbd5e1" opacity="0.6" />

      <rect x="256" y="48" width="74" height="96" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" opacity="0.55" />
      <rect x="270" y="62" width="46" height="8" rx="4" fill="#cbd5e1" opacity="0.6" />

      <GroundShadow cx={152} cy={168} rx={94} ry={8} />

      {/* Spotlighted single 16:9 slide frame */}
      <rect x="58" y="38" width="188" height="114" rx="10" fill="#ffffff" stroke="#285bcc" strokeWidth="3.2" />

      {/* Four corner editor handles emphasizing the single slide unit */}
      {[
        [58, 38],
        [246, 38],
        [58, 152],
        [246, 152],
      ].map(([hx, hy], idx) => (
        <rect key={idx} x={hx - 4.5} y={hy - 4.5} width="9" height="9" rx="2" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" />
      ))}

      {/* Crisp single-slide layout inside */}
      <rect x="74" y="52" width="96" height="10" rx="5" fill="#1e2f47" />
      {/* Left media card */}
      <rect x="74" y="72" width="68" height="58" rx="7" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.8" />
      <polygon points="82,122 98,98 110,112 120,102 134,122" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="94" cy="86" r="6" fill="#fbbf24" />

      {/* Right structured bullet points */}
      <circle cx="158" cy="80" r="3.2" fill="#f97316" />
      <rect x="168" y="77" width="60" height="6" rx="3" fill="#334155" />

      <circle cx="158" cy="98" r="3.2" fill="#0d9488" />
      <rect x="168" y="95" width="52" height="6" rx="3" fill="#64748b" />

      <circle cx="158" cy="116" r="3.2" fill="#7c3aed" />
      <rect x="168" y="113" width="44" height="6" rx="3" fill="#64748b" />

      {/* Numeric slide index pill */}
      <rect x="198" y="130" width="36" height="15" rx="7.5" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
      <text x="216" y="140.5" textAnchor="middle" fill="#285bcc" fontSize="9.5" fontWeight="800">
        2 / 5
      </text>

      {/* Bouncing top focus pointer */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={12} x2={152} y2={30} color="#285bcc" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Discussion and decisions
     ======================================================================== */

  agree: () => (
    <VocabSvgCanvas bg="#f4faf7">
      <GroundShadow cx={152} cy={174} rx={110} ry={8} />

      {/* Matching green checkmark speech bubbles above both colleagues */}
      <g className="vv-box vv-anim-float">
        <rect x="48" y="22" width="58" height="40" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.3" />
        <polygon points="70,62 82,62 74,72" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" />
        <CheckBadge cx={77} cy={42} r={11} fill="#16a34a" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <rect x="198" y="22" width="58" height="40" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.3" />
        <polygon points="222,62 234,62 230,72" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" />
        <CheckBadge cx={227} cy={42} r={11} fill="#16a34a" />
      </g>

      {/* Golden harmony arc connecting their shared view */}
      <path d="M 114 38 Q 152 18 190 38" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />
      <StarFourPoint cx={152} cy={26} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Two smiling colleagues */}
      <PersonBust cx={70} cy={122} scale={1.08} skin="#fbd3b4" hair="#1e2f47" coat="#285bcc" hairStyle={0} mood="smile" />
      <PersonBust cx={234} cy={122} scale={1.08} skin="#dfa378" hair="#451a03" coat="#0d9488" hairStyle={1} mood="smile" />

      {/* Warm central handshake */}
      <path d="M 96 134 L 138 134" stroke="#285bcc" strokeWidth="12" strokeLinecap="round" />
      <path d="M 208 134 L 166 134" stroke="#0d9488" strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="147" cy="134" rx="11" ry="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="157" cy="135" rx="11" ry="8" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="148" y1="132" x2="158" y2="134" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="147" y1="136" x2="157" y2="138" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  answer: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Small muted incoming question bubble on upper-left for relational context */}
      <g opacity="0.58">
        <rect x="24" y="26" width="64" height="44" rx="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
        <polygon points="40,70 52,70 36,80" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" strokeLinejoin="round" />
        <QuestionGlyph cx={56} cy={47} scale={0.85} color="#64748b" />
      </g>

      {/* Curved response connector */}
      <DirectionArrow x1={96} y1={48} x2={120} y2={48} color="#16a34a" width={3} head={7} />

      {/* Large spotlighted ANSWER bubble with glowing lightbulb + check */}
      <g className="vv-box vv-anim-float">
        <rect x="128" y="18" width="144" height="78" rx="18" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2.8" />
        <polygon points="208,96 224,96 218,110" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2.4" strokeLinejoin="round" />

        {/* Glowing solution lightbulb */}
        <circle cx="166" cy="52" r="16" fill="#fde047" stroke="#ca8a04" strokeWidth="2.2" />
        <path d="M 160 66 L 172 66 L 170 74 L 162 74 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
        <line x1="166" y1="28" x2="166" y2="23" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="145" y1="38" x2="140" y2="35" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="187" y1="38" x2="192" y2="35" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />

        {/* Crisp solution bars + verification check */}
        <line x1="196" y1="46" x2="252" y2="46" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <line x1="196" y1="58" x2="238" y2="58" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
        <CheckBadge cx={248} cy={68} r={9.5} fill="#16a34a" />
      </g>

      {/* Confident responder delivering the answer */}
      <PersonBust cx={224} cy={146} scale={1.08} skin="#fbd3b4" hair="#1e2f47" coat="#16a34a" accent="#fbbf24" hairStyle={0} mood="smile" />
      {/* Muted questioner silhouette on bottom-left */}
      <PersonBust cx={54} cy={150} scale={0.86} muted={true} hairStyle={1} />
    </VocabSvgCanvas>
  ),

  discussion: () => (
    <VocabSvgCanvas bg="#f5f8fc">
      {/* Circular exchange paths connecting 3 active speech bubbles */}
      <path d="M 108 42 Q 152 16 196 42" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeDasharray="4 4" />
      <DirectionArrow x1={182} y1={34} x2={196} y2={42} color="#3b82f6" width={2.4} head={6} />
      <DirectionArrow x1={122} y1={34} x2={108} y2={42} color="#0d9488" width={2.4} head={6} />

      {/* Left blue idea bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="38" y="34" width="74" height="44" rx="14" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <polygon points="58,78 70,78 60,88" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="62" cy="56" r="8" fill="#3b82f6" />
        <line x1="78" y1="52" x2="98" y2="52" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
        <line x1="78" y1="61" x2="92" y2="61" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Right teal idea bubble */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="192" y="34" width="74" height="44" rx="14" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.2" />
        <polygon points="234,78 246,78 244,88" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="214,48 223,64 205,64" fill="#0d9488" />
        <line x1="230" y1="52" x2="252" y2="52" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
        <line x1="230" y1="61" x2="246" y2="61" stroke="#14b8a6" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Center amber synthesis bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="116" y="58" width="72" height="40" rx="13" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
        <polygon points="146,98 158,98 152,108" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeLinejoin="round" />
        <rect x="130" y="71" width="13" height="13" rx="3" fill="#f59e0b" />
        <line x1="150" y1="74" x2="174" y2="74" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="150" y1="83" x2="168" y2="83" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Three colleagues engaged in lively multi-way discussion */}
      <PersonBust cx={58} cy={140} scale={0.95} skin="#fbd3b4" hair="#1e2f47" coat="#285bcc" hairStyle={0} mood="talk" />
      <PersonBust cx={152} cy={150} scale={0.95} skin="#c6865c" hair="#1e2f47" coat="#f59e0b" accent="#1e2f47" hairStyle={2} mood="smile" />
      <PersonBust cx={246} cy={140} scale={0.95} skin="#dfa378" hair="#451a03" coat="#0d9488" hairStyle={1} mood="talk" />
    </VocabSvgCanvas>
  ),

  'follow-up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={74} cy={160} rx={48} ry={6} />
      <GroundShadow cx={222} cy={168} rx={62} ry={7} />

      {/* Step 1 card (left, completed past meeting) */}
      <rect x="26" y="54" width="96" height="94" rx="12" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.2" />
      <circle cx="42" cy="70" r="9" fill="#cbd5e1" />
      <text x="42" y="73.8" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="800">1</text>
      {/* Mini meeting table icon */}
      <circle cx="58" cy="100" r="6" fill="#94a3b8" />
      <circle cx="90" cy="100" r="6" fill="#94a3b8" />
      <rect x="48" y="110" width="52" height="12" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.6" />
      <line x1="46" y1="134" x2="102" y2="134" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Looping follow-up connector arrow across top */}
      <path
        d="M 110 50 C 128 18, 168 18, 188 42"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.4"
        strokeDasharray="6 4"
        strokeLinecap="round"
      />
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={134} y1={98} x2={160} y2={98} color="#285bcc" width={3.6} head={9} />
      </g>

      {/* Step 2 card (right, spotlighted follow-up message + check-in) */}
      <rect x="166" y="38" width="112" height="118" rx="14" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
      <circle cx="186" cy="56" r="10" fill="#285bcc" />
      <text x="186" y="59.8" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">2</text>
      <StarFourPoint cx={260} cy={54} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Crisp envelope + follow-up checklist rising from inside */}
      <rect x="186" y="74" width="72" height="44" rx="5" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
      <CheckBadge cx={198} cy={86} r={6} fill="#16a34a" />
      <line x1="210" y1="86" x2="246" y2="86" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <CheckBadge cx={198} cy={102} r={6} fill="#16a34a" />
      <line x1="210" y1="102" x2="238" y2="102" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />

      {/* Envelope pocket front */}
      <polygon points="182,108 222,130 262,108 262,142 182,142" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  interrupt: () => (
    <VocabSvgCanvas bg="#f7f8fc">
      {/* Left speaker mid-sentence */}
      <PersonBust cx={52} cy={136} scale={1.02} skin="#fbd3b4" hair="#1e2f47" coat="#285bcc" hairStyle={0} mood="neutral" />

      {/* Smooth blue speech bubble sliced/broken mid-air */}
      <path
        d="M 80 46 L 154 46 L 146 66 L 158 76 L 148 92 L 80 92 A 12 12 0 0 1 68 80 L 68 58 A 12 12 0 0 1 80 46 Z"
        fill="#dbeafe"
        stroke="#285bcc"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <polygon points="74,92 84,92 70,104" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" strokeLinejoin="round" />
      <line x1="82" y1="62" x2="138" y2="62" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="82" y1="76" x2="128" y2="76" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />

      {/* Detached broken fragment of left speaker's sentence */}
      <g opacity="0.45" transform="translate(8, 6) rotate(9 182 70)">
        <path d="M 170 48 L 194 48 A 10 10 0 0 1 204 58 L 204 80 A 10 10 0 0 1 194 90 L 172 90 L 180 72 Z" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2" />
      </g>

      {/* Sharp coral interrupting speech wedge cutting straight in from right */}
      <g className="vv-box vv-anim-slide-left">
        <polygon
          points="146,68 188,28 248,34 242,96 226,94 234,110 212,92 184,98"
          fill="#fee2e2"
          stroke="#ef4444"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Bold exclamation mark inside interrupting wedge */}
        <line x1="204" y1="48" x2="204" y2="68" stroke="#dc2626" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="204" cy="79" r="2.8" fill="#dc2626" />
      </g>

      {/* Impact burst rays at collision point */}
      <line x1="142" y1="36" x2="136" y2="26" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="138" y1="68" x2="126" y2="68" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="144" y1="100" x2="138" y2="110" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />

      {/* Right interrupter cutting in with raised stop/interject palm */}
      <PersonBust cx={252} cy={136} scale={1.04} skin="#dfa378" hair="#451a03" coat="#ef4444" accent="#fbbf24" hairStyle={1} mood="talk" />
      <path d="M 224 146 L 210 116" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
      <rect x="201" y="98" width="14" height="18" rx="6" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  question: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={176} rx={58} ry={7} />

      {/* Curious attendee raising hand to ask a question */}
      <PersonBust
        cx={88}
        cy={138}
        scale={1.12}
        skin="#fbd3b4"
        hair="#1e2f47"
        coat="#285bcc"
        accent="#f59e0b"
        hairStyle={0}
        mood="talk"
      />
      {/* Raised arm & open hand */}
      <path d="M 118 148 L 136 96" stroke="#285bcc" strokeWidth="9" strokeLinecap="round" />
      <circle cx="138" cy="88" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Large spotlighted QUESTION speech bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="152" y="20" width="124" height="92" rx="22" fill="#eff6ff" stroke="#285bcc" strokeWidth="2.8" />
        <polygon points="168,112 186,112 156,126" fill="#eff6ff" stroke="#285bcc" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="214" cy="66" r="28" fill="#dbeafe" className="vv-box vv-anim-pulse-ring" />
        <circle cx="214" cy="66" r="24" fill="#dbeafe" />
        <QuestionGlyph cx={214} cy={66} scale={1.45} color="#285bcc" />
      </g>

      {/* Muted listener silhouette on bottom-right */}
      <PersonBust cx={250} cy={152} scale={0.82} muted={true} hairStyle={2} />
    </VocabSvgCanvas>
  ),

  'reach a consensus': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Three divergent starting views on the left */}
      {/* Top: coral triangle */}
      <circle cx="44" cy="44" r="16" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.2" />
      <polygon points="44,35 52,50 36,50" fill="#ef4444" />

      {/* Middle: blue square */}
      <circle cx="44" cy="96" r="16" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <rect x="37" y="89" width="14" height="14" rx="2.5" fill="#285bcc" />

      {/* Bottom: purple diamond */}
      <circle cx="44" cy="148" r="16" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.2" />
      <polygon points="44,138 53,148 44,158 35,148" fill="#7c3aed" />

      {/* Three curved pathways converging into one unified track */}
      <path d="M 60 44 C 114 44, 128 96, 184 96" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 60 96 L 184 96" fill="none" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 60 148 C 114 148, 128 96, 184 96" fill="none" stroke="#7c3aed" strokeWidth="3.5" strokeLinecap="round" />

      {/* Animated convergence arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={146} y1={96} x2={182} y2={96} color="#16a34a" width={4.2} head={10} />
      </g>

      {/* Unified consensus medallion on the right */}
      <circle cx="234" cy="96" r="38" fill="#4ade80" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <circle cx="234" cy="96" r="34" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
      <circle cx="234" cy="96" r="24" fill="#16a34a" />
      <path
        d="M 223 96 L 231 104 L 246 88"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <StarFourPoint cx={268} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={200} cy={142} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'run out of time': () => (
    <VocabSvgCanvas bg="#fdf6f6">
      <GroundShadow cx={88} cy={172} rx={44} ry={6} />
      <GroundShadow cx={208} cy={172} rx={58} ry={6} />

      {/* Hourglass on the left with sand almost completely gone from top bulb */}
      <rect x="52" y="28" width="72" height="10" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="52" y="154" width="72" height="10" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="60" y1="38" x2="60" y2="154" stroke="#b47b4c" strokeWidth="3" />
      <line x1="116" y1="38" x2="116" y2="154" stroke="#b47b4c" strokeWidth="3" />

      {/* Glass bulbs */}
      <path
        d="M 64 38 C 64 72, 84 86, 88 96 C 84 106, 64 120, 64 154 L 112 154 C 112 120, 92 106, 88 96 C 92 86, 112 72, 112 38 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Tiny remnant sliver of sand at top */}
      <polygon points="82,84 94,84 88,93" fill="#f59e0b" />
      {/* Last falling sand grains */}
      <circle cx="88" cy="102" r="2.2" fill="#f59e0b" className="vv-box vv-anim-drip" />
      {/* Full sand pile at bottom */}
      <path d="M 67 152 Q 88 118 109 152 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />

      {/* Urgent coral alarm clock at 11:59 on the right */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 168 40 A 12 12 0 0 1 186 30" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <path d="M 244 40 A 12 12 0 0 0 226 30" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      </g>
      <AnalogClockDial
        cx={206}
        cy={84}
        r={42}
        hourAngle={348}
        minuteAngle={354}
        secondAngle={340}
        animateSecond={true}
        rimColor="#ef4444"
        sectorStart={312}
        sectorEnd={360}
        sectorFill="rgba(239, 68, 68, 0.28)"
      />

      {/* Unfinished checklist slip underneath showing incomplete tasks */}
      <rect x="164" y="136" width="84" height="30" rx="7" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
      <rect x="172" y="143" width="8" height="8" rx="2" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.6" />
      <line x1="186" y1="147" x2="236" y2="147" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="172" y="154" width="8" height="8" rx="2" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.6" />
      <line x1="186" y1="158" x2="224" y2="158" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'show of hands': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Numeric vote count pill at top-center */}
      <rect x="120" y="14" width="64" height="24" rx="12" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <text x="152" y="30" textAnchor="middle" fill="#1e2f47" fontSize="12" fontWeight="800">
        4 / 5
      </text>

      {/* Five attendees along bottom row; 4 raise open palms high */}
      {[
        { x: 42, up: true, skin: '#fbd3b4', sleeve: '#285bcc', hair: '#1e2f47', topY: 54, anim: 'vv-anim-float' },
        { x: 96, up: true, skin: '#dfa378', sleeve: '#0d9488', hair: '#451a03', topY: 46, anim: 'vv-anim-float-delay' },
        { x: 152, up: false, skin: '#c6865c', sleeve: '#64748b', hair: '#1e2f47', topY: 0, anim: '' },
        { x: 208, up: true, skin: '#fbd3b4', sleeve: '#f97316', hair: '#78350f', topY: 50, anim: 'vv-anim-float' },
        { x: 262, up: true, skin: '#dfa378', sleeve: '#7c3aed', hair: '#1e2f47', topY: 58, anim: 'vv-anim-float-delay' },
      ].map((p, idx) => (
        <g key={idx}>
          {p.up && (
            <g className={`vv-box ${p.anim}`}>
              {/* Raised sleeve */}
              <rect
                x={p.x + 8}
                y={p.topY + 20}
                width="13"
                height={146 - (p.topY + 20)}
                rx="6.5"
                fill={p.sleeve}
                stroke="#1e2f47"
                strokeWidth="2.1"
              />
              {/* Open palm + 5 distinct fingers */}
              <rect x={p.x + 6} y={p.topY + 6} width="17" height="16" rx="6" fill={p.skin} stroke="#1e2f47" strokeWidth="2" />
              {[-5, -1.8, 1.8, 5.2].map((dx, fi) => (
                <line
                  key={fi}
                  x1={p.x + 14.5 + dx}
                  y1={p.topY + 7}
                  x2={p.x + 14.5 + dx}
                  y2={p.topY - 3}
                  stroke={p.skin}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              ))}
              {[-5, -1.8, 1.8, 5.2].map((dx, fi) => (
                <line
                  key={`s-${fi}`}
                  x1={p.x + 14.5 + dx}
                  y1={p.topY + 6}
                  x2={p.x + 14.5 + dx}
                  y2={p.topY - 3}
                  stroke="#1e2f47"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              ))}
            </g>
          )}
          {/* Head & shoulders along bottom */}
          <path
            d={`M ${p.x - 22} 192 C ${p.x - 22} 166, ${p.x + 22} 166, ${p.x + 22} 192 Z`}
            fill={p.sleeve}
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <circle cx={p.x} cy="152" r="12" fill={p.skin} stroke="#1e2f47" strokeWidth="2.2" />
          <path d={`M ${p.x - 12} 150 C ${p.x - 12} 138, ${p.x + 12} 138, ${p.x + 12} 150 Z`} fill={p.hair} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'sum up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left side: 4 dense verbose source notes */}
      {[24, 62, 100, 138].map((y, idx) => (
        <g key={y}>
          <rect x="24" y={y} width="92" height="30" rx="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.9" />
          <line x1="34" y1={y + 10} x2={104 - (idx % 2) * 10} y2={y + 10} stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="34" y1={y + 19} x2={92 - (idx % 3) * 8} y2={y + 19} stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      {/* Converging distillation funnel / bracket in center */}
      <path d="M 124 39 C 146 39, 144 96, 166 96" fill="none" stroke="#285bcc" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 124 77 C 140 77, 144 96, 166 96" fill="none" stroke="#285bcc" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 124 115 C 140 115, 144 96, 166 96" fill="none" stroke="#285bcc" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 124 153 C 146 153, 144 96, 166 96" fill="none" stroke="#285bcc" strokeWidth="2.5" strokeLinecap="round" />

      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={154} y1={96} x2={180} y2={96} color="#f59e0b" width={4} head={9} />
      </g>

      <GroundShadow cx={234} cy={162} rx={48} ry={6} />

      {/* Right side: ONE compact golden-framed summary card */}
      <rect x="188" y="48" width="92" height="96" rx="14" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.8" />
      <rect x="198" y="58" width="72" height="14" rx="5" fill="#285bcc" />
      <StarFourPoint cx={268} cy={40} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Three distilled takeaway gems */}
      {[86, 106, 126].map((ry, i) => (
        <g key={ry}>
          <polygon points={`206,${ry - 4} 210,${ry} 206,${ry + 4} 202,${ry}`} fill={i === 0 ? '#f59e0b' : i === 1 ? '#0d9488' : '#285bcc'} />
          <line x1="216" y1={ry} x2={266 - i * 8} y2={ry} stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'take questions': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={68} cy={176} rx={42} ry={6} />

      {/* Receptive presenter at podium welcoming audience questions */}
      <PersonBust cx={64} cy={98} scale={0.96} skin="#fbd3b4" hair="#1e2f47" coat="#285bcc" accent="#f59e0b" hairStyle={0} mood="smile" />
      {/* Open welcoming arm */}
      <path d="M 88 106 Q 110 100 122 90" fill="none" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" />
      <circle cx="125" cy="88" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Podium */}
      <polygon points="36,118 96,118 88,174 44,174" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="30" y="112" width="72" height="9" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      {/* Podium microphone */}
      <path d="M 80 112 Q 86 98 92 98" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="93" cy="98" r="3" fill="#1e2f47" />

      {/* Curved arrows bringing questions from audience to presenter */}
      <path d="M 164 52 Q 134 52 114 70" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" />
      <DirectionArrow x1={124} y1={63} x2={112} y2={72} color="#285bcc" width={2.4} head={6} />

      {/* Three audience members raising hands with floating ? bubbles */}
      {[
        { x: 170, y: 148, bx: 150, by: 22, color: '#285bcc', pale: '#dbeafe', skin: '#dfa378', coat: '#0d9488', anim: 'vv-anim-float' },
        { x: 222, y: 156, bx: 204, by: 44, color: '#7c3aed', pale: '#ede9fe', skin: '#fbd3b4', coat: '#7c3aed', anim: 'vv-anim-float-delay' },
        { x: 270, y: 146, bx: 248, by: 18, color: '#f97316', pale: '#ffedd5', skin: '#c6865c', coat: '#f97316', anim: 'vv-anim-bounce' },
      ].map((q, idx) => (
        <g key={idx}>
          <g className={`vv-box ${q.anim}`}>
            <rect x={q.bx} y={q.by} width="40" height="34" rx="11" fill={q.pale} stroke={q.color} strokeWidth="2.2" />
            <polygon
              points={`${q.bx + 14},${q.by + 34} ${q.bx + 24},${q.by + 34} ${q.bx + 18},${q.by + 42}`}
              fill={q.pale}
              stroke={q.color}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <QuestionGlyph cx={q.bx + 20} cy={q.by + 17} scale={0.78} color={q.color} />
          </g>
          {/* Raised audience hand + bust */}
          <line x1={q.x + 12} y1={q.y - 2} x2={q.x + 16} y2={q.y - 34} stroke={q.coat} strokeWidth="6.5" strokeLinecap="round" />
          <circle cx={q.x + 16} cy={q.y - 38} r="4.5" fill={q.skin} stroke="#1e2f47" strokeWidth="1.6" />
          <PersonBust cx={q.x} cy={q.y} scale={0.72} skin={q.skin} hair="#1e2f47" coat={q.coat} hairStyle={idx} mood="talk" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'unanimous agreement': () => (
    <VocabSvgCanvas bg="#f2faf5">
      {/* Unbroken golden-green ring connecting every single voter */}
      <circle cx="152" cy="98" r="60" fill="none" stroke="#86efac" strokeWidth="9" opacity="0.5" />
      <circle cx="152" cy="98" r="60" fill="none" stroke="#16a34a" strokeWidth="2.6" />

      {/* Central 100% badge */}
      <circle cx="152" cy="98" r="30" fill="#4ade80" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="98" r="26" fill="#ffffff" stroke="#16a34a" strokeWidth="2.8" />
      <text x="152" y="102.5" textAnchor="middle" fill="#15803d" fontSize="13.5" fontWeight="900">
        100%
      </text>

      {/* Five participants around the ring: ALL 5 out of 5 hold green check badges */}
      {[
        { px: 152, py: 24, cx: 152, cy: 52, skin: '#fbd3b4', coat: '#285bcc' },
        { px: 70, py: 66, cx: 104, cy: 78, skin: '#dfa378', coat: '#0d9488' },
        { px: 234, py: 66, cx: 200, cy: 78, skin: '#c6865c', coat: '#7c3aed' },
        { px: 90, py: 156, cx: 116, cy: 128, skin: '#fbd3b4', coat: '#f97316' },
        { px: 214, py: 156, cx: 188, cy: 128, skin: '#dfa378', coat: '#3b82f6' },
      ].map((m, idx) => (
        <g key={idx}>
          {/* Participant avatar medallion */}
          <circle cx={m.px} cy={m.py} r="17" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <path
            d={`M ${m.px - 12} ${m.py + 12} C ${m.px - 10} ${m.py + 3}, ${m.px + 10} ${m.py + 3}, ${m.px + 12} ${m.py + 12} A 14 14 0 0 1 ${m.px - 12} ${m.py + 12} Z`}
            fill={m.coat}
          />
          <circle cx={m.px} cy={m.py - 3} r="6.5" fill={m.skin} stroke="#1e2f47" strokeWidth="1.6" />
          {/* Matching green checkmark vote held toward center */}
          <CheckBadge cx={m.cx} cy={m.cy} r={9.5} fill="#16a34a" className="vv-anim-bounce" />
        </g>
      ))}

      <StarFourPoint cx={42} cy={32} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={32} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(meeting40Terms.map(kind=>[kind,()=> <Meeting40Art kind={kind}/>])),
  ...Object.fromEntries(Object.entries(meeting40Motion).map(([term,scene])=>[term,(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>])),
}

export default LESSON_VECTORS
