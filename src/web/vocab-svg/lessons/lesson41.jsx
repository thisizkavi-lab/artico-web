import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {Idioms41Art,idioms41Terms} from './Idioms41Context'
import {idioms41Motion} from './idioms41Motion.js'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 41: Work and business idioms (25 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero leaked English words in <text>; all defs scoped with ${uid}.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Starting, planning, and improving
     ------------------------------------------------------------------------ */

  'ahead of the game': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-track`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
        <linearGradient id={`${uid}-lead`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={168} rx={122} ry={8} />

      {/* 3-lane strategic race track */}
      <rect x="24" y="66" width="256" height="90" rx="14" fill={`url(#${uid}-track)`} stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="26" y1="96" x2="254" y2="96" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="7 5" />
      <line x1="26" y1="126" x2="254" y2="126" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="7 5" />

      {/* Checkered finish strip & top flag */}
      <g>
        <rect x="254" y="68" width="16" height="86" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        {Array.from({ length: 10 }, (_, i) => {
          const row = Math.floor(i / 2)
          const col = i % 2
          const x = 254 + ((row + col) % 2) * 8
          const y = 68 + row * 17.2
          return <rect key={i} x={x} y={y} width="8" height="8.6" fill="#1e2f47" />
        })}
        <line x1="262" y1="26" x2="262" y2="68" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
        <g className="vv-box vv-anim-wave">
          <path d="M 262 28 L 284 35 L 262 43 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>

      {/* Trailing pack back on the left */}
      <g opacity="0.88">
        <ellipse cx="64" cy="88" rx="11" ry="4" fill="#0f172a" opacity="0.12" />
        <path d="M 55 86 C 55 74 73 74 73 86 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="64" cy="68" r="6.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />

        <ellipse cx="82" cy="148" rx="11" ry="4" fill="#0f172a" opacity="0.12" />
        <path d="M 73 146 C 73 134 91 134 91 146 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="82" cy="128" r="6.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Golden speed lines + surging front-runner far ahead */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="118" y1="106" x2="168" y2="106" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="134" y1="115" x2="174" y2="115" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="126" y1="97" x2="164" y2="97" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />

        <ellipse cx="198" cy="118" rx="16" ry="5.5" fill="#0f172a" opacity="0.16" />
        <path
          d="M 184 116 C 184 96 212 96 212 116 Z"
          fill={`url(#${uid}-lead)`}
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        <circle cx="198" cy="89" r="9.5" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 193 85 A 6 6 0 0 1 201 83" stroke="#dbeafe" strokeWidth="1.8" strokeLinecap="round" />
        {/* Winner crown */}
        <path
          d="M 189 77 L 191 67 L 198 73 L 205 67 L 207 77 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      <StarFourPoint cx={224} cy={52} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={166} cy={48} r={5.5} fill="#60a5fa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'back to square one': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-sq1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={169} rx={114} ry={8} />

      {/* Connectors between board squares */}
      <path
        d="M 98 138 L 136 126 L 188 106 L 234 78"
        stroke="#94a3b8"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Square 2, 3, 4 */}
      <g>
        <rect x="116" y="110" width="44" height="34" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="138" y="132" textAnchor="middle" fill="#64748b" fontSize="15" fontWeight="800">2</text>

        <rect x="168" y="90" width="44" height="34" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="190" y="112" textAnchor="middle" fill="#64748b" fontSize="15" fontWeight="800">3</text>

        <rect x="216" y="60" width="46" height="36" rx="8" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.4" />
        <text x="233" y="83" textAnchor="middle" fill="#b91c1c" fontSize="15" fontWeight="800">4</text>
        {/* Red X roadblock on square 4 */}
        <circle cx="256" cy="64" r="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 252 60 L 260 68 M 260 60 L 252 68" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" />
      </g>

      {/* Square 1 (highlighted start tile) */}
      <g>
        <rect
          x="44"
          y="118"
          width="58"
          height="42"
          rx="10"
          fill={`url(#${uid}-sq1)`}
          stroke="#ef4444"
          strokeWidth="3"
        />
        <rect
          x="44"
          y="118"
          width="58"
          height="42"
          rx="10"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.2"
          className="vv-box vv-anim-pulse-ring"
        />
        <text x="84" y="146" textAnchor="middle" fill="#b91c1c" fontSize="19" fontWeight="900">1</text>
      </g>

      {/* Big sweeping return arc from Square 4 all the way back to Square 1 */}
      <path
        d="M 234 56 C 204 14, 106 14, 72 86"
        fill="none"
        stroke="#ef4444"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeDasharray="9 6"
      />
      <path
        d="M 64 76 L 70 90 L 83 81"
        fill="none"
        stroke="#ef4444"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Game pawn bouncing back onto Square 1 */}
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="64" cy="142" rx="11" ry="4" fill="#0f172a" opacity="0.18" />
        <path d="M 53 140 L 58 116 L 70 116 L 75 140 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="64" cy="109" r="8" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="61.5" cy="106.5" r="2.2" fill="#dbeafe" />
      </g>
    </VocabSvgCanvas>
  ),

  'business as usual': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-win`}>
          <rect x="30" y="22" width="96" height="72" rx="8" />
        </clipPath>
      </defs>

      {/* Outside storm seen through window -- external chaos */}
      <g clipPath={`url(#${uid}-win)`}>
        <rect x="30" y="22" width="96" height="72" fill="#334155" />
        <path
          d="M 42 50 A 14 12 0 0 1 68 44 A 16 14 0 0 1 98 48 A 12 10 0 0 1 112 58 L 38 58 Z"
          fill="#64748b"
        />
        <path d="M 76 56 L 69 70 L 77 70 L 71 84" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="50" y1="62" x2="44" y2="76" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain" />
        <line x1="92" y1="62" x2="86" y2="76" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-2" />
        <line x1="108" y1="60" x2="102" y2="74" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-3" />
      </g>
      <rect x="30" y="22" width="96" height="72" rx="8" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      <line x1="78" y1="22" x2="78" y2="94" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="30" y1="58" x2="126" y2="58" stroke="#cbd5e1" strokeWidth="2.2" />

      {/* Steady ticking office clock */}
      <AnalogClockDial cx={246} cy={50} r={24} hourAngle={-60} minuteAngle={30} animateMinute rimColor="#285bcc" />

      {/* Calm worker & steady routine desk */}
      <GroundShadow cx={152} cy={171} rx={118} ry={7} />
      <path d="M 132 146 C 132 118 184 118 184 146 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 152 124 L 158 136 L 164 124" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="158" cy="96" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 142 93 C 143 77 173 77 174 93 C 167 86 149 86 142 93 Z" fill="#1e2f47" />
      <circle cx="153" cy="96" r="1.8" fill="#1e2f47" />
      <circle cx="164" cy="96" r="1.8" fill="#1e2f47" />
      <path d="M 153 103 Q 158.5 107 164 103" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Laptop with steady green status bars */}
      <rect x="104" y="112" width="60" height="36" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="112" y="120" width="32" height="5" rx="2.5" fill="#22c55e" />
      <rect x="112" y="129" width="42" height="5" rx="2.5" fill="#3b82f6" />
      <rect x="112" y="138" width="26" height="4" rx="2" fill="#94a3b8" />
      <rect x="96" y="146" width="76" height="6" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />

      {/* Steaming mug on desk */}
      <path d="M 212 114 Q 215 106 211 99" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 221 114 Q 224 106 220 99" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
      <rect x="206" y="122" width="20" height="24" rx="4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 226 127 A 6 6 0 0 1 226 141" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Green steady checkmark badge */}
      <circle cx="246" cy="110" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <path d="M 240.5 110 L 244.5 114 L 252 106" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Desk surface */}
      <rect x="28" y="148" width="248" height="12" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'change of pace': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-left`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fee2e2" />
          <stop offset="100%" stopColor="#fff1f2" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcfce7" />
          <stop offset="100%" stopColor="#ecfdf5" />
        </linearGradient>
      </defs>

      {/* Left fast-paced zone vs Right relaxed breeze zone */}
      <rect x="22" y="34" width="122" height="132" rx="14" fill={`url(#${uid}-left)`} stroke="#fca5a5" strokeWidth="2" />
      <rect x="160" y="34" width="122" height="132" rx="14" fill={`url(#${uid}-right)`} stroke="#86efac" strokeWidth="2" />

      {/* Left: dense, frantic high-tempo sawtooth pulse */}
      <path
        d="M 34 122 L 42 88 L 50 146 L 58 84 L 66 148 L 74 90 L 82 144 L 90 86 L 98 146 L 106 92 L 114 140 L 122 104 L 132 122"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="36" y1="60" x2="64" y2="60" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      <line x1="44" y1="69" x2="78" y2="69" stroke="#fb7185" strokeWidth="2.6" strokeLinecap="round" />

      {/* Right: calm, airy smooth wave + warm sun & leaf */}
      <SunWithRays cx={250} cy={62} r={13} rayLen={5} />
      <g className="vv-box vv-anim-wave">
        <path
          d="M 172 122 Q 196 98 220 122 T 268 122"
          fill="none"
          stroke="#0d9488"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 178 138 Q 202 118 226 138 T 266 138"
          fill="none"
          stroke="#22c55e"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M 184 74 Q 198 58 212 72 Q 198 86 184 74 Z"
        fill="#4ade80"
        stroke="#15803d"
        strokeWidth="2"
      />

      {/* Central tempo dial & transition arrow */}
      <circle cx="152" cy="56" r="28" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 132 56 A 20 20 0 0 1 152 36" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 152 36 A 20 20 0 0 1 172 56" fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 58px' }}>
        <line x1="152" y1="58" x2="152" y2="39" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx="152" cy="58" r="4" fill="#1e2f47" />

      {/* Transition bridge pill */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="152" cy="122" r="16" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
        <DirectionArrow x1={144} y1={122} x2={160} y2={122} color="#ffffff" width={2.8} head={6} />
      </g>
    </VocabSvgCanvas>
  ),

  'game plan': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-board`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f6fd" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={172} rx={116} ry={8} />

      {/* Tactical whiteboard frame & tray */}
      <rect x="38" y="20" width="228" height="138" rx="12" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="46" y="28" width="212" height="122" rx="7" fill={`url(#${uid}-board)`} stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="92" y="156" width="120" height="9" rx="4.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="112" y="151" width="26" height="5" rx="2.5" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="146" y="151" width="26" height="5" rx="2.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Opponent Xs (drawn purely with strokes, zero text) */}
      {[
        [142, 62],
        [136, 114],
        [186, 88],
      ].map(([cx, cy], idx) => (
        <g key={idx} stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round">
          <line x1={cx - 8} y1={cy - 8} x2={cx + 8} y2={cy + 8} />
          <line x1={cx + 8} y1={cy - 8} x2={cx - 8} y2={cy + 8} />
        </g>
      ))}

      {/* Team Os */}
      {[
        [76, 58],
        [76, 118],
        [108, 88],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="3.2" />
      ))}

      {/* Strategic play arrows routing smartly around Xs to the goal */}
      <path
        d="M 88 54 C 128 32, 178 36, 214 68"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 5"
      />
      <path d="M 207 69 L 216 70 L 213 61" fill="none" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <path
        d="M 88 122 C 134 144, 184 138, 216 106"
        fill="none"
        stroke="#0d9488"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 5"
      />
      <path d="M 208 106 L 217 104 L 215 113" fill="none" stroke="#0d9488" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <DirectionArrow x1={120} y1={88} x2={166} y2={88} color="#285bcc" width={2.8} head={7} />

      {/* Winning target zone on the right */}
      <circle cx="228" cy="88" r="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <circle cx="228" cy="88" r="20" fill="none" stroke="#fbbf24" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-float">
        <StarFourPoint cx={228} cy={88} r={11} fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  'get down to business': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-spot`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f4f8fd" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="152" cy="112" r="88" fill={`url(#${uid}-spot)`} />

      {/* Pushed-aside small talk / distractions at upper edges */}
      <g className="vv-box vv-anim-slide-left" opacity="0.52">
        <rect x="20" y="28" width="54" height="34" rx="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />
        <circle cx="36" cy="45" r="3" fill="#64748b" />
        <circle cx="47" cy="45" r="3" fill="#64748b" />
        <circle cx="58" cy="45" r="3" fill="#64748b" />
      </g>
      <g className="vv-box vv-anim-slide-right" opacity="0.52">
        <rect x="230" y="28" width="54" height="34" rx="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 250 52 L 250 38 L 264 35 L 264 49" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <circle cx="247" cy="52" r="3.2" fill="#64748b" />
        <circle cx="261" cy="49" r="3.2" fill="#64748b" />
      </g>

      {/* Desk & core project dossier right at center */}
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      <rect x="44" y="84" width="216" height="82" rx="12" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="82" y="76" width="140" height="78" rx="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="82" y="76" width="140" height="18" rx="9" fill="#285bcc" />
      <rect x="82" y="86" width="140" height="8" fill="#285bcc" />

      {/* Checklist & chart inside core dossier */}
      <path d="M 96 108 L 101 113 L 110 103" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="118" y="105" width="52" height="6" rx="3" fill="#3b82f6" />
      <path d="M 96 126 L 101 131 L 110 121" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="118" y="123" width="42" height="6" rx="3" fill="#60a5fa" />
      <circle cx="196" cy="122" r="15" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
      <path d="M 196 122 L 196 107 A 15 15 0 0 1 210 127 Z" fill="#f59e0b" />

      {/* Rolled-up sleeves & focused hands getting right to work */}
      <g>
        <path d="M 48 168 L 68 134 L 88 144 L 72 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="65" y="130" width="26" height="9" rx="4" transform="rotate(26 78 134)" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="88" cy="128" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />

        <path d="M 256 168 L 236 134 L 216 144 L 232 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="213" y="130" width="26" height="9" rx="4" transform="rotate(-26 226 134)" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="216" cy="128" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Bold downward focus arrow diving straight into business */}
      <g className="vv-box vv-anim-slide-down">
        <path
          d="M 145 18 L 159 18 L 159 44 L 169 44 L 152 64 L 135 44 L 145 44 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'get the ball rolling': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-sphere`} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
      </defs>

      {/* Inclined launch ramp */}
      <polygon
        points="26,102 278,160 278,174 26,174"
        fill="#dbeafe"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="26" y1="102" x2="278" y2="160" stroke="#285bcc" strokeWidth="4.5" strokeLinecap="round" />

      {/* Pushing hand & cuff on the left initiating momentum */}
      <g>
        <path d="M 22 64 L 50 64 L 50 88 L 22 88 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="48" y="62" width="8" height="28" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path
          d="M 56 66 L 78 66 A 4.5 4.5 0 0 1 78 75 L 68 75 L 80 75 A 4.5 4.5 0 0 1 80 84 L 56 84 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 88 64 Q 96 75 88 86" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 96 60 Q 106 75 96 90" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Rolling glossy sphere moving down the slope */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="96" y1="88" x2="118" y2="93" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="102" y1="100" x2="122" y2="105" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="150" cy="103" r="25" fill={`url(#${uid}-sphere)`} stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 127 97 Q 150 112 173 99" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="141" cy="91" rx="6" ry="3.5" transform="rotate(-24 141 91)" fill="#dbeafe" opacity="0.85" />
      </g>

      {/* Milestone domino blocks ready to activate on the right */}
      {[216, 238, 260].map((x, idx) => {
        const baseY = 145 + idx * 5
        return (
          <rect
            key={x}
            x={x}
            y={baseY - 26}
            width="11"
            height="26"
            rx="3"
            fill={idx === 0 ? '#fbbf24' : '#ffffff'}
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
        )
      })}

      <StarFourPoint cx={114} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'raise the bar': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-goldbar`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* Left & right upright benchmark posts */}
      {[74, 230].map((px) => (
        <g key={px}>
          <rect x={px - 18} y="160" width="36" height="9" rx="4.5" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={px - 5} y="24" width="10" height="138" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
          {[42, 62, 82, 102, 122, 142].map((ty) => (
            <line key={ty} x1={px - 4} y1={ty} x2={px + 3} y2={ty} stroke="#475569" strokeWidth="1.8" />
          ))}
        </g>
      ))}

      {/* Previous lower bar (ghosted dashed line) */}
      <rect
        x="62"
        y="122"
        width="180"
        height="8"
        rx="4"
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="6 5"
      />

      {/* Upward lift arrows */}
      <DirectionArrow x1={112} y1={116} x2={112} y2={76} color="#16a34a" width={3.4} head={8} />
      <DirectionArrow x1={192} y1={116} x2={192} y2={76} color="#16a34a" width={3.4} head={8} />

      {/* Newly raised gold-and-coral standard bar */}
      <g className="vv-box vv-anim-slide-up">
        <rect
          x="56"
          y="56"
          width="192"
          height="11"
          rx="5.5"
          fill={`url(#${uid}-goldbar)`}
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        {[96, 152, 208].map((sx) => (
          <rect key={sx} x={sx - 8} y="57.2" width="16" height="8.6" fill="#ef4444" />
        ))}
        <rect x="56" y="56" width="192" height="11" rx="5.5" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      </g>

      <StarFourPoint cx={152} cy={32} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={104} cy={38} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={200} cy={38} r={6} fill="#38bdf8" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'think outside the box': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-idea`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="152" cy="58" r="56" fill={`url(#${uid}-idea)`} />
      <GroundShadow cx={152} cy={172} rx={76} ry={8} />

      {/* Isometric open cardboard box at bottom */}
      <g>
        {/* Back interior */}
        <polygon points="152,102 204,120 152,138 100,120" fill="#6b4226" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Left & right open flaps */}
        <polygon points="100,120 152,102 134,84 82,102" fill="#eab676" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="204,120 152,102 170,84 222,102" fill="#df9f57" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Front left & right walls */}
        <polygon points="100,120 152,138 152,170 100,152" fill="#d99b52" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="204,120 152,138 152,170 204,152" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Front open flaps */}
        <polygon points="100,120 152,138 134,154 82,136" fill="#f3c68f" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="204,120 152,138 170,154 222,136" fill="#e5ae6d" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      </g>

      {/* Dashed trajectory bursting out of the box */}
      <path d="M 152 122 C 152 98, 152 88, 152 78" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 4" strokeLinecap="round" />

      {/* Radiant lightbulb & creative sparks floating outside the box */}
      <g className="vv-box vv-anim-float">
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 50px' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180
            const x1 = 152 + Math.cos(rad) * 26
            const y1 = 50 + Math.sin(rad) * 26
            const x2 = 152 + Math.cos(rad) * 35
            const y2 = 50 + Math.sin(rad) * 35
            return (
              <line
                key={deg}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke="#f59e0b"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            )
          })}
        </g>

        <path
          d="M 134 48 A 18 18 0 1 1 170 48 C 170 57 162 61 161 68 L 143 68 C 142 61 134 57 134 48 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 146 56 L 149 46 L 155 46 L 158 56" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="144" y="68" width="16" height="6" rx="2.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 147 74 A 5 4 0 0 0 157 74" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Colorful creative geometric sparks */}
      <polygon points="84,50 92,42 100,50 92,58" fill="#a855f7" stroke="#1e2f47" strokeWidth="2" className="vv-box vv-anim-float-delay" />
      <polygon points="214,42 224,58 204,58" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2" className="vv-box vv-anim-float" />
      <StarFourPoint cx={70} cy={76} r={6.5} fill="#fb7185" className="vv-anim-twinkle" />
      <StarFourPoint cx={236} cy={76} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Communication and teamwork
     ------------------------------------------------------------------------ */

  'ball is in your court': (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <linearGradient id={`${uid}-yourcourt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>

      {/* Far court (muted slate-blue) */}
      <polygon points="88,36 216,36 240,90 64,90" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="152" y1="36" x2="152" y2="90" stroke="#ffffff" strokeWidth="1.8" />
      <line x1="78" y1="62" x2="226" y2="62" stroke="#ffffff" strokeWidth="1.8" />

      {/* Near highlighted court ("YOUR" court) */}
      <polygon
        points="64,90 240,90 274,166 30,166"
        fill={`url(#${uid}-yourcourt)`}
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <line x1="152" y1="90" x2="152" y2="142" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="48" y1="142" x2="256" y2="142" stroke="#ffffff" strokeWidth="2.2" />

      {/* Center tennis net */}
      <line x1="56" y1="78" x2="56" y2="96" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="248" y1="78" x2="248" y2="96" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="56" y="80" width="192" height="13" fill="rgba(15, 23, 42, 0.22)" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="56" y="78" width="192" height="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Far racket + parabolic ball trajectory crossing net */}
      <ellipse cx="106" cy="48" rx="9" ry="12" transform="rotate(-24 106 48)" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" />
      <line x1="112" y1="58" x2="119" y2="68" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M 112 48 Q 162 12 196 132"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Pulsing landing ring + bouncing tennis ball on YOUR court */}
      <ellipse cx="196" cy="138" rx="20" ry="8" fill="none" stroke="#fef08a" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="196" cy="138" rx="11" ry="4.5" fill="#0f172a" opacity="0.22" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="196" cy="120" r="13" fill="#facc15" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 186 113 Q 196 120 186 127" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 206 113 Q 196 120 206 127" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Bold indicator arrow pointing to YOUR court */}
      <DirectionArrow x1={244} y1={108} x2={216} y2={120} color="#fef08a" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'circle back': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eef4fc" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={168} rx={110} ry={8} />

      {/* Timeline agenda card */}
      <rect x="34" y="64" width="236" height="92" rx="14" fill={`url(#${uid}-card)`} stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="66" y1="118" x2="238" y2="118" stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />

      {/* Topic A (pinned discussion point to revisit) */}
      <circle cx="88" cy="118" r="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      <circle cx="88" cy="118" r="16" fill="none" stroke="#fbbf24" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 80 112 H 96 A 3 3 0 0 1 99 115 V 121 A 3 3 0 0 1 96 124 H 86 L 81 128 V 124 H 80 A 3 3 0 0 1 77 121 V 115 A 3 3 0 0 1 80 112 Z"
        fill="#f59e0b"
        stroke="#1e2f47"
        strokeWidth="1.8"
      />

      {/* Later steps along timeline */}
      <circle cx="156" cy="118" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <circle cx="216" cy="118" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />

      {/* Sweeping circular loop-back arc from step 3 right back to Topic A */}
      <path
        d="M 222 108 C 254 82, 236 24, 154 24 C 98 24, 78 58, 84 94"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M 75 85 L 85 97 L 94 84"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Rotating sync clock emblem at apex of the loop */}
      <circle cx="156" cy="30" r="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '156px 30px' }}>
        <path d="M 156 20 A 10 10 0 1 0 165 34" fill="none" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="156,16 151,22 159,23" fill="#0d9488" />
      </g>
      <circle cx="156" cy="30" r="2.2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'in a nutshell': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-shell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c68b59" />
          <stop offset="100%" stopColor="#7c4a21" />
        </linearGradient>
      </defs>

      {/* Left: towering verbose stack of pages */}
      <g>
        <rect x="24" y="42" width="60" height="80" rx="6" transform="rotate(-6 54 82)" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <rect x="30" y="46" width="60" height="80" rx="6" transform="rotate(3 60 86)" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
        <rect x="34" y="50" width="62" height="82" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        {[64, 74, 84, 94, 104, 114].map((ly, i) => (
          <line key={ly} x1="44" y1={ly} x2={i % 2 === 0 ? 86 : 78} y2={ly} stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        ))}
      </g>

      {/* Compression funnel arrow */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 106 82 L 128 82 L 128 73 L 144 90 L 128 107 L 128 98 L 106 98 Z"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Right: sculpted open walnut half-shell cradling the distilled essence */}
      <GroundShadow cx={214} cy={160} rx={56} ry={8} />
      <g>
        {/* Shell boat lower body */}
        <path
          d="M 156 108 C 158 152, 270 152, 272 108 Z"
          fill={`url(#${uid}-shell)`}
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Natural walnut ridges */}
        <path d="M 176 118 Q 214 142 252 118" fill="none" stroke="#5c3415" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 190 128 Q 214 144 238 128" fill="none" stroke="#5c3415" strokeWidth="2" strokeLinecap="round" />
        {/* Pale woody shell rim */}
        <ellipse cx="214" cy="108" rx="58" ry="14" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.4" />
        <ellipse cx="214" cy="108" rx="48" ry="9" fill="#85532c" />
      </g>

      {/* Compact golden essence summary card floating snugly inside the nutshell */}
      <g className="vv-box vv-anim-float">
        <rect x="180" y="64" width="68" height="44" rx="9" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="196" cy="86" r="8" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
        <path d="M 192.5 86 L 195 88.5 L 200 83.5" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="211" y1="81" x2="236" y2="81" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="211" y1="91" x2="229" y2="91" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={214} cy={44} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={258} cy={58} r={5.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'on the same page': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-samepage`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Left & right team members aligned together */}
      <g>
        <path d="M 28 96 C 28 74 68 74 68 96 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="48" cy="58" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 35 54 C 37 42 59 42 61 54 Z" fill="#1e2f47" />

        <path d="M 236 96 C 236 74 276 74 276 96 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="256" cy="58" r="14" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 243 54 C 245 42 267 42 269 54 Z" fill="#1e2f47" />
      </g>

      {/* Open book centered below */}
      <g>
        <rect x="68" y="84" width="168" height="78" rx="8" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.6" />
        {/* Left muted page */}
        <path d="M 74 88 Q 113 84 152 92 L 152 156 Q 113 148 74 152 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
        <line x1="86" y1="106" x2="136" y2="108" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="86" y1="118" x2="132" y2="120" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="86" y1="130" x2="124" y2="132" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />

        {/* Right illuminated target page (THE SAME PAGE) */}
        <path
          d="M 152 92 Q 191 84 230 88 L 230 152 Q 191 148 152 156 Z"
          fill={`url(#${uid}-samepage)`}
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        <rect x="164" y="102" width="52" height="36" rx="6" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.2" />
        <line x1="172" y1="113" x2="208" y2="113" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="172" y1="125" x2="200" y2="125" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Both colleagues' focus lines converging onto that exact same page */}
      <DirectionArrow x1={68} y1={68} x2={174} y2={104} color="#0d9488" width={2.6} head={7} />
      <DirectionArrow x1={236} y1={68} x2={204} y2={100} color="#f97316" width={2.6} head={7} />

      {/* Shared harmony checkmark pill above */}
      <g className="vv-box vv-anim-float">
        <rect x="124" y="24" width="56" height="28" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <path d="M 144 38 L 150 44 L 161 32" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'take it offline': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-priv`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ecfeff" />
        </linearGradient>
      </defs>

      {/* Recessed big multi-person online/conference screen on upper-left */}
      <g opacity="0.82">
        <rect x="22" y="22" width="122" height="84" rx="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.2" />
        {[
          [30, 30],
          [86, 30],
          [30, 66],
          [86, 66],
        ].map(([tx, ty], idx) => (
          <g key={idx}>
            <rect x={tx} y={ty} width="48" height="30" rx="5" fill="#cbd5e1" />
            <circle cx={tx + 24} cy={ty + 12} r="5.5" fill="#64748b" />
            <path d={`M ${tx + 14} ${ty + 26} C ${tx + 14} ${ty + 19} ${tx + 34} ${ty + 19} ${tx + 34} ${ty + 26} Z`} fill="#64748b" />
          </g>
        ))}
        {/* Muted / paused big-meeting badge */}
        <circle cx="136" cy="28" r="10" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="133" y1="24" x2="133" y2="32" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="139" y1="24" x2="139" y2="32" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Step-aside arrow leaving the big meeting */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 148 64 Q 174 64 186 80"
          fill="none"
          stroke="#0d9488"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path d="M 178 80 L 188 82 L 187 72" fill="none" stroke="#0d9488" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Foreground 1-on-1 private side conversation card */}
      <GroundShadow cx={214} cy={173} rx={68} ry={7} />
      <rect
        x="144"
        y="86"
        width="140"
        height="82"
        rx="14"
        fill={`url(#${uid}-priv)`}
        stroke="#1e2f47"
        strokeWidth="2.5"
      />

      {/* Two colleagues chatting 1-on-1 */}
      <circle cx="176" cy="134" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 160 164 C 160 148 192 148 192 164 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />

      <circle cx="252" cy="134" r="11" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 236 164 C 236 148 268 148 268 164 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Warm 1-on-1 speech bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="188" y="96" width="38" height="24" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <line x1="196" y1="106" x2="218" y2="106" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="196" y1="112" x2="210" y2="112" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />

        <rect x="206" y="114" width="34" height="20" rx="7" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
        <path d="M 218 124 L 222 128 L 229 120" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'touch base': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-turf`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcfce7" />
          <stop offset="100%" stopColor="#bbf7d0" />
        </linearGradient>
      </defs>

      {/* Clean diamond turf & chalk baseline paths */}
      <ellipse cx="152" cy="140" rx="116" ry="34" fill={`url(#${uid}-turf)`} stroke="#86efac" strokeWidth="2" />
      <line x1="56" y1="160" x2="152" y2="134" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="248" y1="160" x2="152" y2="134" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />

      {/* Pulsing sync ring around the base */}
      <ellipse cx="152" cy="134" rx="46" ry="18" fill="none" stroke="#285bcc" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />

      {/* Isometric white baseball base cushion */}
      <g>
        <polygon points="108,132 152,150 196,132 196,140 152,158 108,140" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="152,114 196,132 152,150 108,132" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      </g>

      {/* Two colleagues checking in across the base */}
      <g>
        <circle cx="72" cy="82" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 52 120 C 52 98 92 98 92 120 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />

        <circle cx="232" cy="82" r="13" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 212 120 C 212 98 252 98 252 120 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
      </g>

      {/* Connecting quick-sync signal & check-in badge above base */}
      <path d="M 94 74 Q 152 44 210 74" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeDasharray="5 5" strokeLinecap="round" />
      <g className="vv-box vv-anim-bounce">
        <rect x="122" y="34" width="60" height="36" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="146,70 158,70 152,79" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="141" cy="52" r="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <path d="M 137.5 52 L 140.5 55 L 145.5 49" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="155" y1="48" x2="171" y2="48" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="155" y1="56" x2="167" y2="56" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'win-win': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-cup`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Balanced shared platform */}
      <rect x="40" y="156" width="224" height="10" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Left partner + raised gold trophy */}
      <g>
        <circle cx="88" cy="100" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 83 103 Q 88 108 93 103" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 66 156 C 66 124 110 124 110 156 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 70 132 L 50 98" stroke="#285bcc" strokeWidth="9" strokeLinecap="round" />
        <path d="M 106 134 L 146 126" stroke="#285bcc" strokeWidth="8.5" strokeLinecap="round" />

        <g className="vv-box vv-anim-float">
          <path d="M 34 54 H 62 V 68 A 14 14 0 0 1 34 68 Z" fill={`url(#${uid}-cup)`} stroke="#1e2f47" strokeWidth="2.2" />
          <path d="M 34 58 H 27 A 5 5 0 0 0 27 68 H 34" fill="none" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 62 58 H 69 A 5 5 0 0 1 69 68 H 62" fill="none" stroke="#1e2f47" strokeWidth="2" />
          <line x1="48" y1="82" x2="48" y2="90" stroke="#1e2f47" strokeWidth="2.6" />
          <rect x="38" y="90" width="20" height="5" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>

      {/* Right partner + identical raised gold trophy */}
      <g>
        <circle cx="216" cy="100" r="14" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 211 103 Q 216 108 221 103" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 194 156 C 194 124 238 124 238 156 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 234 132 L 254 98" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
        <path d="M 198 134 L 158 126" stroke="#0d9488" strokeWidth="8.5" strokeLinecap="round" />

        <g className="vv-box vv-anim-float-delay">
          <path d="M 242 54 H 270 V 68 A 14 14 0 0 1 242 68 Z" fill={`url(#${uid}-cup)`} stroke="#1e2f47" strokeWidth="2.2" />
          <path d="M 242 58 H 235 A 5 5 0 0 0 235 68 H 242" fill="none" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 270 58 H 277 A 5 5 0 0 1 277 68 H 270" fill="none" stroke="#1e2f47" strokeWidth="2" />
          <line x1="256" y1="82" x2="256" y2="90" stroke="#1e2f47" strokeWidth="2.6" />
          <rect x="246" y="90" width="20" height="5" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>

      {/* Central clasped hands + mutual success emblem */}
      <circle cx="152" cy="126" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="54" r="20" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.6" />
        <DirectionArrow x1={144} y1={62} x2={144} y2={44} color="#16a34a" width={2.8} head={6} />
        <DirectionArrow x1={160} y1={62} x2={160} y2={44} color="#16a34a" width={2.8} head={6} />
      </g>

      <StarFourPoint cx={48} cy={34} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={34} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Deals, rules, and money
     ------------------------------------------------------------------------ */

  'ballpark figure': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-outfield`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={176} rx={86} ry={7} />

      {/* Fan-shaped baseball stadium ("ballpark") */}
      <path
        d="M 42 104 A 122 86 0 0 1 262 104 L 152 174 Z"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 54 108 A 108 74 0 0 1 250 108 L 152 168 Z"
        fill={`url(#${uid}-outfield)`}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Sandy infield diamond & bases */}
      <polygon points="152,118 186,140 152,162 118,140" fill="#eab676" stroke="#9a5b25" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="152" cy="140" r="4.5" fill="#d99b52" />
      {[
        [152, 118],
        [184, 140],
        [152, 160],
        [120, 140],
      ].map(([bx, by], idx) => (
        <rect key={idx} x={bx - 3} y={by - 3} width="6" height="6" transform={`rotate(45 ${bx} ${by})`} fill="#ffffff" />
      ))}

      {/* Approximate range halo */}
      <ellipse cx="152" cy="56" rx="76" ry="34" fill="none" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="6 5" className="vv-box vv-anim-pulse-ring" />

      {/* Scoreboard / rough estimate card ("~$100" -- zero alphabetic letters) */}
      <g className="vv-box vv-anim-float">
        <rect x="82" y="24" width="140" height="58" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        <rect x="82" y="24" width="140" height="15" rx="14" fill="#285bcc" />
        <rect x="82" y="31" width="140" height="8" fill="#285bcc" />
        <text x="152" y="68" textAnchor="middle" fill="#1e2f47" fontSize="27" fontWeight="900">~$100</text>
      </g>
    </VocabSvgCanvas>
  ),

  'clinch the deal': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-paper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={172} rx={86} ry={7} />

      {/* Official contract with ribbon & gold seal behind */}
      <rect x="90" y="18" width="124" height="148" rx="10" fill={`url(#${uid}-paper)`} stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="104" y="32" width="68" height="7" rx="3.5" fill="#285bcc" />
      <line x1="104" y1="50" x2="198" y2="50" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="104" y1="61" x2="192" y2="61" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="104" y1="72" x2="180" y2="72" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      {/* Cursive signature stroke */}
      <path d="M 106 148 Q 116 138 122 148 T 138 144 Q 146 142 152 148" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />

      {/* Gold wax seal & crimson ribbons */}
      <polygon points="184,136 178,158 186,153 191,160 192,136" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="186" cy="134" r="11" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="186" cy="134" r="6" fill="#f59e0b" />

      {/* Foreground decisive executive handshake */}
      <g>
        {/* Left navy suit sleeve & white cuff */}
        <polygon points="22,94 94,106 86,140 22,130" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="94,106 106,108 98,142 86,140" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Right teal-charcoal suit sleeve & white cuff */}
        <polygon points="282,94 210,106 218,140 282,130" fill="#0f766e" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="210,106 198,108 206,142 218,140" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Firmly clasped hands */}
        <path
          d="M 104 110 C 122 100, 144 100, 162 108 L 198 110 L 204 138 L 166 144 C 146 150, 124 146, 100 138 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M 142 106 C 154 98, 174 100, 198 110 L 204 136 C 186 142, 168 142, 152 134 Z"
          fill="#dfa378"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Clasped finger ridges */}
        <line x1="136" y1="126" x2="162" y2="132" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="132" y1="134" x2="158" y2="140" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Sealed-deal green badge pulsing above handshake */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="76" r="16" fill="#16a34a" stroke="#ffffff" strokeWidth="3" />
        <circle cx="152" cy="76" r="16" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 145 76 L 150 81 L 160 70" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <StarFourPoint cx={66} cy={66} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={66} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'corner the market': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-crate`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Isometric room corner (two walls meeting at 90 degrees + market floor) */}
      <polygon points="152,22 40,74 40,130 152,78" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="152,22 264,74 264,130 152,78" fill="#bfdbfe" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="152,78 264,130 152,176 40,130" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Monopoly barrier rope cordoning off the corner */}
      <path d="M 96 104 Q 152 136 208 104" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />
      <circle cx="96" cy="104" r="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="208" cy="104" r="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />

      {/* All market crates & gold commodities piled inside the corner */}
      {[
        [132, 74],
        [156, 74],
        [144, 90],
        [144, 56],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <rect x={cx - 11} y={cy - 10} width="22" height="20" rx="4" fill={`url(#${uid}-crate)`} stroke="#1e2f47" strokeWidth="2.1" />
          <line x1={cx - 11} y1={cy} x2={cx + 11} y2={cy} stroke="#b45309" strokeWidth="1.8" />
          <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} stroke="#b45309" strokeWidth="1.8" />
        </g>
      ))}

      {/* Empty dashed outlines outside the corner + inward sweep arrows */}
      <rect x="78" y="128" width="22" height="18" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="204" y="128" width="22" height="18" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
      <DirectionArrow x1={106} y1={134} x2={132} y2={114} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={198} y1={134} x2={172} y2={114} color="#285bcc" width={2.8} head={7} />

      {/* Crown floating over the cornered supply */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 138 42 L 141 28 L 152 36 L 163 28 L 166 42 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'do something by the book': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-cover`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#285bcc" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      <GroundShadow cx={84} cy={168} rx={54} ry={7} />
      <GroundShadow cx={226} cy={168} rx={52} ry={7} />

      {/* Left: thick authoritative rulebook with numbered steps 1, 2, 3 */}
      <g>
        <rect x="28" y="28" width="108" height="132" rx="9" fill={`url(#${uid}-cover)`} stroke="#1e2f47" strokeWidth="2.6" />
        <rect x="28" y="28" width="16" height="132" rx="6" fill="#172554" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="56,160 56,174 63,169 70,174 70,160" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />

        {/* Rulebook white page inset */}
        <rect x="48" y="38" width="80" height="112" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        {[58, 94, 130].map((ry, idx) => (
          <g key={ry}>
            <circle cx="62" cy={ry} r="8.5" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
            <text x="62" y={ry + 4} textAnchor="middle" fill="#1e3a8a" fontSize="11.5" fontWeight="800">
              {idx + 1}
            </text>
            <line x1="76" y1={ry - 3} x2="118" y2={ry - 3} stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="76" y1={ry + 4} x2="108" y2={ry + 4} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Strict 1-to-1 alignment arrows from book rules to actions */}
      {[58, 94, 130].map((ry) => (
        <DirectionArrow key={ry} x1={142} y1={ry} x2={172} y2={ry} color="#285bcc" width={2.6} head={6.5} />
      ))}

      {/* Right: compliant execution checklist board */}
      <rect x="178" y="28" width="98" height="132" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {[58, 94, 130].map((ry) => (
        <g key={ry}>
          <rect x="190" y={ry - 13} width="74" height="26" rx="7" fill="#ecfdf5" stroke="#86efac" strokeWidth="2" />
          <circle cx="205" cy={ry} r="8" fill="#16a34a" />
          <path d={`M 201.5 ${ry} L 204 ${ry + 3} L 209.5 ${ry - 3}`} stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="220" y1={ry} x2="254" y2={ry} stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}

      {/* Verification scan line */}
      <g className="vv-anim-scan">
        <line x1="184" y1="94" x2="270" y2="94" stroke="#3b82f6" strokeWidth="2.2" opacity="0.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'in the red': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-redzone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fee2e2" />
          <stop offset="100%" stopColor="#fca5a5" />
        </linearGradient>
        <clipPath id={`${uid}-chartclip`}>
          <rect x="34" y="22" width="236" height="148" rx="14" />
        </clipPath>
      </defs>

      <GroundShadow cx={152} cy={176} rx={112} ry={7} />

      <g clipPath={`url(#${uid}-chartclip)`}>
        <rect x="34" y="22" width="236" height="64" fill="#ffffff" />
        <rect x="34" y="86" width="236" height="84" fill={`url(#${uid}-redzone)`} />
      </g>
      <rect x="34" y="22" width="236" height="148" rx="14" fill="none" stroke="#1e2f47" strokeWidth="2.6" />

      {/* Horizontal zero break-even baseline */}
      <line x1="56" y1="86" x2="258" y2="86" stroke="#1e2f47" strokeWidth="2.4" strokeDasharray="6 5" />
      <text x="46" y="90" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">0</text>

      {/* Financial line starting above 0 and plunging deep into the red */}
      <polyline
        points="62,56 98,66 128,86"
        fill="none"
        stroke="#64748b"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="128,86 160,122 190,112 228,148"
        fill="none"
        stroke="#ef4444"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="128" cy="86" r="4.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Plunging arrow & negative "-$" deficit badge */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="228" cy="148" r="6" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
        <rect x="196" y="36" width="58" height="32" rx="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="225" y="58" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900">-$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'move the goalposts': (uid) => (
    <VocabSvgCanvas bg="#eef8f1">
      <defs>
        <linearGradient id={`${uid}-pitch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>

      {/* Green turf pitch */}
      <rect x="0" y="136" width="304" height="56" fill={`url(#${uid}-pitch)`} />
      <line x1="0" y1="136" x2="304" y2="136" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="16" y1="148" x2="288" y2="148" stroke="#bbf7d0" strokeWidth="2" />

      {/* Original goalpost location (ghosted dashed frame + post-holes in turf) */}
      <g>
        <path
          d="M 102 144 V 68 H 158 V 144"
          fill="none"
          stroke="#64748b"
          strokeWidth="3.4"
          strokeDasharray="6 5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="102" cy="146" rx="6" ry="2.5" fill="#14532d" />
        <ellipse cx="158" cy="146" rx="6" ry="2.5" fill="#14532d" />
      </g>

      {/* Soccer ball kicked toward the original goal spot + surprised "!" */}
      <path d="M 38 134 Q 70 98 98 124" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
      <circle cx="58" cy="128" r="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="58,121 64,125 62,132 54,132 52,125" fill="#1e2f47" />
      <text x="76" y="96" textAnchor="middle" fill="#ef4444" fontSize="22" fontWeight="900">!</text>

      {/* Shifting arrows pushing the goalposts further away */}
      <DirectionArrow x1={164} y1={104} x2={192} y2={104} color="#ef4444" width={3.4} head={8} />

      {/* Actual white goalposts & net sliding away to the right */}
      <g className="vv-box vv-anim-slide-right">
        {/* Back net depth */}
        <polygon points="204,64 266,64 278,142 216,142" fill="rgba(255,255,255,0.55)" stroke="#94a3b8" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="220" y1="64" x2="232" y2="142" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="238" y1="64" x2="250" y2="142" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="254" y1="64" x2="266" y2="142" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="208" y1="90" x2="270" y2="90" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="212" y1="116" x2="274" y2="116" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Solid white front frame */}
        <path
          d="M 204 142 V 64 H 266 V 142"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 204 142 V 64 H 266 V 142"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Little wheels under posts */}
        <circle cx="204" cy="145" r="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="266" cy="145" r="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'red tape': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-tape`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>

      <GroundShadow cx={162} cy={170} rx={84} ry={8} />

      {/* Back loops of crimson ribbon wrapping around the stack */}
      <ellipse cx="102" cy="68" rx="14" ry="8" fill="#991b1b" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="222" cy="96" rx="14" ry="8" fill="#991b1b" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="102" cy="128" rx="14" ry="8" fill="#991b1b" stroke="#1e2f47" strokeWidth="2" />

      {/* Towering stack of bureaucratic forms & folders */}
      <rect x="104" y="24" width="116" height="140" rx="8" transform="rotate(-3 162 94)" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="106" y="28" width="112" height="136" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      {[46, 62, 78, 114, 130, 144].map((ly) => (
        <line key={ly} x1="120" y1={ly} x2="202" y2={ly} stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      {/* Official circular stamp impressions */}
      <circle cx="188" cy="52" r="11" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 2" />
      <circle cx="136" cy="138" r="10" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 2" />

      {/* Criss-crossing glossy crimson red tape binding the paperwork */}
      <polygon points="100,60 224,88 224,102 100,74" fill={`url(#${uid}-tape)`} stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="224,62 100,120 100,134 224,76" fill={`url(#${uid}-tape)`} stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="100,120 224,136 224,149 100,133" fill={`url(#${uid}-tape)`} stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Central padlock sealing the red tape */}
      <path d="M 155 92 V 84 A 7 7 0 0 1 169 84 V 92" fill="none" stroke="#1e2f47" strokeWidth="3.2" />
      <rect x="150" y="92" width="24" height="20" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="162" cy="102" r="2.6" fill="#1e2f47" />

      {/* Blocked progress arrow shivering on the left */}
      <g className="vv-box vv-anim-shiver">
        <DirectionArrow x1={32} y1={98} x2={76} y2={98} color="#285bcc" width={3.6} head={8} />
        <line x1="84" y1="82" x2="84" y2="114" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Bureaucratic rubber stamp on right */}
      <rect x="242" y="146" width="34" height="12" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 253 146 L 255 128 H 263 L 265 146 Z" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="259" cy="124" r="7" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'throw money down the drain': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* Metallic floor drain grate in perspective */}
      <ellipse cx="152" cy="150" rx="76" ry="26" fill={`url(#${uid}-rim)`} stroke="#1e2f47" strokeWidth="2.6" />
      <ellipse cx="152" cy="150" rx="60" ry="19" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Perspective spinning vortex inside the drain */}
      <g transform="translate(152 150) scale(1 0.32)">
        <g className="vv-box vv-anim-spin">
          <circle cx="0" cy="0" r="46" fill="none" stroke="none" />
          <path d="M -38 0 A 38 38 0 0 1 28 -25" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 38 0 A 38 38 0 0 1 -28 25" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M -20 0 A 20 20 0 0 1 16 -12" fill="none" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
          <path d="M 20 0 A 20 20 0 0 1 -16 12" fill="none" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* Careless tossing hand at top-right */}
      <g>
        <polygon points="282,18 242,30 248,50 282,40" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path
          d="M 244 32 L 218 40 A 5 5 0 0 0 220 50 L 248 48 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Funneling swirl guide lines */}
      <path d="M 206 50 C 146 58, 108 98, 146 144" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" />

      {/* Banknotes & gold coins tumbling straight down into the drain */}
      <g className="vv-box vv-anim-slide-down">
        {/* Green bill 1 */}
        <g transform="translate(178 62) rotate(-22)">
          <rect x="-20" y="-11" width="40" height="22" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="6.5" fill="#22c55e" />
          <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">$</text>
        </g>

        {/* Green bill 2 */}
        <g transform="translate(128 96) rotate(28)">
          <rect x="-20" y="-11" width="40" height="22" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="6.5" fill="#22c55e" />
          <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">$</text>
        </g>

        {/* Gold coins */}
        <circle cx="164" cy="116" r="9.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="164" y="120" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="900">$</text>

        <circle cx="144" cy="132" r="7.5" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: General term
     ------------------------------------------------------------------------ */

  'business': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-tower`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id={`${uid}-case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c68b59" />
          <stop offset="100%" stopColor="#85532c" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={171} rx={114} ry={8} />

      {/* Left: sleek corporate office tower */}
      <g>
        <rect x="46" y="32" width="58" height="124" rx="6" fill={`url(#${uid}-tower)`} stroke="#1e2f47" strokeWidth="2.4" />
        {[46, 62, 78, 94, 110].map((wy) => (
          <g key={wy}>
            <rect x="56" y={wy} width="14" height="9" rx="2" fill="#ffffff" opacity="0.85" />
            <rect x="80" y={wy} width="14" height="9" rx="2" fill="#ffffff" opacity="0.85" />
          </g>
        ))}
      </g>

      {/* Right: commerce growth chart & storefront card */}
      <g>
        <rect x="196" y="54" width="64" height="102" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Striped shop awning */}
        <path d="M 192 54 H 264 L 268 70 H 188 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="206" y="55" width="12" height="14" fill="#ffffff" />
        <rect x="230" y="55" width="12" height="14" fill="#ffffff" />
        {/* Rising profit bars */}
        <rect x="208" y="122" width="10" height="22" rx="2" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="224" y="108" width="10" height="36" rx="2" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="240" y="90" width="10" height="54" rx="2" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Commerce coin & upward trade arc */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="40" r="15" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <text x="152" y="45.5" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="900">$</text>
        <DirectionArrow x1={116} y1={48} x2={132} y2={42} color="#285bcc" width={2.6} head={6} />
        <DirectionArrow x1={172} y1={42} x2={188} y2={48} color="#16a34a" width={2.6} head={6} />
      </g>

      {/* Foreground classic leather executive briefcase */}
      <g>
        <path d="M 134 86 V 74 A 6 6 0 0 1 140 68 H 164 A 6 6 0 0 1 170 74 V 86" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="96" y="84" width="112" height="78" rx="11" fill={`url(#${uid}-case)`} stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 96 116 Q 152 124 208 116" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Brass clasps */}
        <rect x="118" y="110" width="12" height="16" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <rect x="174" y="110" width="12" height="16" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        {/* Specular leather highlight */}
        <line x1="108" y1="93" x2="196" y2="93" stroke="#f5ead6" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      </g>
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(idioms41Terms.map(kind=>[kind,()=> <Idioms41Art kind={kind}/>])),
  ...Object.fromEntries(Object.entries(idioms41Motion).map(([term,scene])=>[term,(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>])),
}

export default LESSON_VECTORS
