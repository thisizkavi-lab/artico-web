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

function HorizonHills({ front = '#3b6b54', back = '#6b947e', yBase = 140 }) {
  return (
    <g>
      <path
        d={`M 0 ${yBase + 6} Q 72 ${yBase - 26} 154 ${yBase - 4} T 304 ${yBase - 14} L 304 192 L 0 192 Z`}
        fill={back}
      />
      <path
        d={`M 0 ${yBase + 18} Q 92 ${yBase - 10} 188 ${yBase + 12} T 304 ${yBase + 4} L 304 192 L 0 192 Z`}
        fill={front}
      />
    </g>
  )
}

function WeekPillarCard({ activeIndices = [], bracketRange = null, accent = '#285bcc', badge = null }) {
  return (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={112} ry={8} />
      <rect x="24" y="24" width="256" height="140" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <rect x="24" y="24" width="256" height="28" rx="16" fill="#e2ecf9" />
      <rect x="24" y="38" width="256" height="14" fill="#e2ecf9" />
      <line x1="24" y1="52" x2="280" y2="52" stroke="#cbd5e1" strokeWidth="2" />
      {[68, 152, 236].map((rx) => (
        <rect key={rx} x={rx - 4} y="16" width="8" height="16" rx="4" fill="#334155" />
      ))}

      {Array.from({ length: 7 }, (_, i) => {
        const x = 38 + i * 33
        const isWeekend = i >= 5
        const isActive = activeIndices.includes(i)
        const fill = isActive
          ? isWeekend ? '#ef4444' : accent
          : isWeekend ? '#fee2e2' : '#eef4fc'
        const stroke = isActive
          ? isWeekend ? '#b91c1c' : '#1e40af'
          : isWeekend ? '#fca5a5' : '#cbd5e1'
        return (
          <g key={i}>
            <rect
              x={x}
              y={isActive ? 64 : 70}
              width="25"
              height={isActive ? 78 : 72}
              rx="7"
              fill={fill}
              stroke={stroke}
              strokeWidth="2"
            />
            <circle
              cx={x + 12.5}
              cy={isActive ? 82 : 86}
              r="4.5"
              fill={isActive ? '#ffffff' : isWeekend ? '#f87171' : '#94a3b8'}
            />
            {isActive && activeIndices.length === 1 && (
              <g className="vv-box vv-anim-bounce">
                <path
                  d={`M ${x + 12.5} 59 L ${x + 7} 50 L ${x + 18} 50 Z`}
                  fill={isWeekend ? '#ef4444' : accent}
                />
              </g>
            )}
          </g>
        )
      })}

      {bracketRange && (
        <path
          d={`M ${38 + bracketRange[0] * 33} 150 L ${38 + bracketRange[0] * 33} 156 L ${38 + bracketRange[1] * 33 + 25} 156 L ${38 + bracketRange[1] * 33 + 25} 150`}
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {badge}
    </VocabSvgCanvas>
  )
}

function MonthVignette({ monthIndex }) {
  // 0..11 distinct seasonal/cultural geometric emblem on the right side
  const cx = 222
  const cy = 104
  switch (monthIndex) {
    case 0: // Jan: 6-axis crystal snowflake
      return (
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {[0, 60, 120].map((deg) => (
            <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
              <line x1={cx} y1={cy - 28} x2={cx} y2={cy + 28} stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
              <path d={`M ${cx - 7} ${cy - 18} L ${cx} ${cy - 11} L ${cx + 7} ${cy - 18}`} stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
              <path d={`M ${cx - 7} ${cy + 18} L ${cx} ${cy + 11} L ${cx + 7} ${cy + 18}`} stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )
    case 1: // Feb: warm heart + frost sparkle
      return (
        <g className="vv-box vv-anim-heartbeat">
          <path
            d={`M ${cx} ${cy + 22} C ${cx - 32} ${cy + 2} ${cx - 28} ${cy - 24} ${cx - 12} ${cy - 24} C ${cx - 3} ${cy - 24} ${cx} ${cy - 15} ${cx} ${cy - 12} C ${cx} ${cy - 15} ${cx + 3} ${cy - 24} ${cx + 12} ${cy - 24} C ${cx + 28} ${cy - 24} ${cx + 32} ${cy + 2} ${cx} ${cy + 22} Z`}
            fill="#fb7185"
            stroke="#be123c"
            strokeWidth="2.4"
          />
        </g>
      )
    case 2: // Mar: sprouting green shoot from soil
      return (
        <g>
          <ellipse cx={cx} cy={cy + 24} rx="26" ry="7" fill="#92400e" />
          <g className="vv-box vv-anim-grow">
            <path d={`M ${cx} ${cy + 22} Q ${cx} ${cy - 4} ${cx} ${cy - 16}`} stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
            <path d={`M ${cx} ${cy + 2} Q ${cx - 22} ${cy - 8} ${cx - 16} ${cy - 22} Q ${cx - 2} ${cy - 16} ${cx} ${cy + 2} Z`} fill="#4ade80" stroke="#15803d" strokeWidth="2" />
            <path d={`M ${cx} ${cy - 4} Q ${cx + 22} ${cy - 14} ${cx + 16} ${cy - 28} Q ${cx + 2} ${cy - 22} ${cx} ${cy - 4} Z`} fill="#22c55e" stroke="#15803d" strokeWidth="2" />
          </g>
        </g>
      )
    case 3: // Apr: umbrella + falling spring raindrops
      return (
        <g>
          <line x1={cx - 18} y1={cy - 28} x2={cx - 22} y2={cy - 18} stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain" />
          <line x1={cx + 16} y1={cy - 30} x2={cx + 12} y2={cy - 20} stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain-2" />
          <path d={`M ${cx - 28} ${cy + 2} A 28 26 0 0 1 ${cx + 28} ${cy + 2} Z`} fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2.4" />
          <path d={`M ${cx} ${cy + 2} L ${cx} ${cy + 22} A 6 6 0 0 1 ${cx - 12} ${cy + 22}`} stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 4: // May: blooming tulip flower
      return (
        <g className="vv-box vv-anim-float">
          <line x1={cx} y1={cy + 4} x2={cx} y2={cy + 28} stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
          <path d={`M ${cx - 16} ${cy - 20} C ${cx - 20} ${cy + 6} ${cx + 20} ${cy + 6} ${cx + 16} ${cy - 20} L ${cx + 6} ${cy - 10} L ${cx} ${cy - 22} L ${cx - 6} ${cy - 10} Z`} fill="#f43f5e" stroke="#be123c" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      )
    case 5: // Jun: bright early-summer sun
      return <SunWithRays cx={cx} cy={cy} r={19} rayLen={8} />
    case 6: // Jul: sunburst + turquoise ocean wave
      return (
        <g>
          <SunWithRays cx={cx} cy={cy - 10} r={15} rayLen={6} />
          <path d={`M ${cx - 28} ${cy + 18} Q ${cx - 14} ${cy + 10} ${cx} ${cy + 18} T ${cx + 28} ${cy + 18}`} stroke="#0284c7" strokeWidth="4" strokeLinecap="round" className="vv-anim-wave" />
        </g>
      )
    case 7: // Aug: sailboat on summer water
      return (
        <g className="vv-box vv-anim-float">
          <path d={`M ${cx - 22} ${cy + 14} L ${cx + 22} ${cy + 14} L ${cx + 15} ${cy + 24} L ${cx - 15} ${cy + 24} Z`} fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
          <path d={`M ${cx} ${cy - 24} L ${cx} ${cy + 12} L ${cx + 20} ${cy + 12} Z`} fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
          <path d={`M ${cx - 3} ${cy - 18} L ${cx - 3} ${cy + 12} L ${cx - 18} ${cy + 12} Z`} fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        </g>
      )
    case 8: // Sep: golden-orange maple leaf
      return (
        <g className="vv-box vv-anim-float">
          <path d={`M ${cx} ${cy - 26} L ${cx + 7} ${cy - 12} L ${cx + 22} ${cy - 14} L ${cx + 13} ${cy} L ${cx + 24} ${cy + 8} L ${cx + 6} ${cy + 12} L ${cx} ${cy + 26} L ${cx - 6} ${cy + 12} L ${cx - 24} ${cy + 8} L ${cx - 13} ${cy} L ${cx - 22} ${cy - 14} L ${cx - 7} ${cy - 12} Z`} fill="#f97316" stroke="#c2410c" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      )
    case 9: // Oct: geometric harvest pumpkin
      return (
        <g>
          <path d={`M ${cx - 3} ${cy - 22} Q ${cx + 2} ${cy - 30} ${cx + 7} ${cy - 24}`} stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx={cx - 11} cy={cy + 2} rx="14" ry="20" fill="#ea580c" stroke="#9a3412" strokeWidth="2.2" />
          <ellipse cx={cx + 11} cy={cy + 2} rx="14" ry="20" fill="#ea580c" stroke="#9a3412" strokeWidth="2.2" />
          <ellipse cx={cx} cy={cy + 2} rx="13" ry="21" fill="#f97316" stroke="#9a3412" strokeWidth="2.2" />
        </g>
      )
    case 10: // Nov: brisk autumn wind swirls + leaf
      return (
        <g>
          <path d={`M ${cx - 28} ${cy - 8} Q ${cx} ${cy - 18} ${cx + 20} ${cy - 6} A 7 7 0 1 1 ${cx + 14} ${cy - 16}`} stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
          <path d={`M ${cx - 24} ${cy + 10} Q ${cx + 4} ${cy + 2} ${cx + 24} ${cy + 12}`} stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave-delay" />
          <ellipse cx={cx + 6} cy={cy + 2} rx="9" ry="5" transform={`rotate(-25 ${cx + 6} ${cy + 2})`} fill="#d97706" />
        </g>
      )
    default: // Dec: snow-topped evergreen tree + gold star
      return (
        <g>
          <rect x={cx - 4} y={cy + 16} width="8" height="12" rx="2" fill="#78350f" />
          <polygon points={`${cx},${cy - 22} ${cx - 22},${cy + 16} ${cx + 22},${cy + 16}`} fill="#15803d" stroke="#14532d" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points={`${cx},${cy - 26} ${cx - 16},${cy + 2} ${cx + 16},${cy + 2}`} fill="#16a34a" stroke="#14532d" strokeWidth="2.2" strokeLinejoin="round" />
          <StarFourPoint cx={cx} cy={cy - 30} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
        </g>
      )
  }
}

function MonthCard({ index }) {
  return (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="24" y="24" width="144" height="144" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <rect x="24" y="24" width="144" height="26" rx="16" fill="#285bcc" />
      <rect x="24" y="36" width="144" height="14" fill="#285bcc" />
      <text x="96" y="42" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
        {String(index + 1).padStart(2, '0')} / 12
      </text>
      {Array.from({ length: 12 }, (_, m) => {
        const col = m % 4
        const row = Math.floor(m / 4)
        const x = 35 + col * 31
        const y = 60 + row * 32
        const active = m === index
        return (
          <g key={m}>
            <rect
              x={x}
              y={y}
              width="25"
              height="24"
              rx="6"
              fill={active ? '#285bcc' : '#eff4fb'}
              stroke={active ? '#1d4ed8' : '#cbd5e1'}
              strokeWidth={active ? '2.2' : '1.4'}
            />
            <text
              x={x + 12.5}
              y={y + 16}
              textAnchor="middle"
              fill={active ? '#ffffff' : '#64748b'}
              fontSize="10.5"
              fontWeight="700"
            >
              {m + 1}
            </text>
          </g>
        )
      })}
      <circle cx="222" cy="104" r="44" fill="#ffffff" stroke="#dbe5f2" strokeWidth="2.2" />
      <MonthVignette monthIndex={index} />
    </VocabSvgCanvas>
  )
}

function FrequencyDotsCard({ litIndices = [], total = 7, slash = false }) {
  return (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="22" y="48" width="260" height="96" rx="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <line x1="48" y1="96" x2="256" y2="96" stroke="#dbe5f2" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: total }, (_, i) => {
        const cx = 48 + (i * 208) / (total - 1)
        const lit = litIndices.includes(i)
        return (
          <g key={i}>
            {lit && (
              <circle
                cx={cx}
                cy="96"
                r="16"
                fill="#3b82f6"
                opacity="0.18"
                className="vv-box vv-anim-rays"
              />
            )}
            <circle
              cx={cx}
              cy="96"
              r="11"
              fill={lit ? '#285bcc' : '#f1f5f9'}
              stroke={lit ? '#1d4ed8' : '#cbd5e1'}
              strokeWidth="2.4"
            />
            {lit && (
              <path
                d={`M ${cx - 4} 96 L ${cx - 1} 99 L ${cx + 5} 92`}
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        )
      })}
      {slash && (
        <g>
          <circle cx="152" cy="96" r="24" fill="#fef2f2" stroke="#ef4444" strokeWidth="3" />
          <line x1="136" y1="112" x2="168" y2="80" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
    </VocabSvgCanvas>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 1: Times of day and the clock (16 terms)
     ======================================================================== */
  'dawn': (uid) => (
    <VocabSvgCanvas bg="#171f42">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141b3d" />
          <stop offset="55%" stopColor="#4c3b78" />
          <stop offset="100%" stopColor="#f9a875" />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#fb7185" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <StarFourPoint cx={66} cy={38} r={5} fill="#e2e8f0" className="vv-anim-dusk-fade" />
      <StarFourPoint cx={238} cy={32} r={4.5} fill="#e2e8f0" className="vv-anim-dusk-fade" />
      <circle cx="152" cy="138" r="68" fill={`url(#${uid}-aura)`} className="vv-box vv-anim-dawn-glow" />
      {/* Sun rim barely peeking at ridge */}
      <circle cx="152" cy="146" r="22" fill="#fde047" opacity="0.88" />
      <HorizonHills front="#1f2947" back="#333963" yBase={136} />
    </VocabSvgCanvas>
  ),

  'sunrise': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="60%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fdba74" />
        </linearGradient>
        <clipPath id={`${uid}-above`}>
          <rect x="0" y="0" width="304" height="134" />
        </clipPath>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <g clipPath={`url(#${uid}-above)`}>
        <SunWithRays
          cx={152}
          cy={106}
          r={25}
          rayLen={11}
          fill="#fde047"
          rayColor="#f59e0b"
          className="vv-box vv-anim-sunrise"
        />
      </g>
      <HorizonHills front="#2d5a47" back="#4a7c66" yBase={134} />
      <DirectionArrow x1={238} y1={110} x2={238} y2={62} color="#ffffff" width={3.2} head={8} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'morning / in the morning': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={88} cy={58} r={21} rayLen={9} />
      <HorizonHills front="#529471" back="#7ab896" yBase={136} />
      {/* Window sill + warm morning coffee mug */}
      <rect x="0" y="152" width="304" height="40" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.4" />
      <g transform="translate(196, 114)">
        <path d="M 38 12 H 46 A 8 8 0 0 1 46 28 H 38" stroke="#285bcc" strokeWidth="3.5" fill="none" />
        <rect x="6" y="6" width="32" height="32" rx="6" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
        <rect x="10" y="11" width="24" height="7" rx="3" fill="#92400e" />
        <path d="M 16 -2 Q 13 -10 18 -16" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 27 0 Q 24 -8 29 -14" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
      </g>
    </VocabSvgCanvas>
  ),

  'noon': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={152} cy={38} r={22} rayLen={10} />
      <line x1="152" y1="74" x2="152" y2="104" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="4 4" />
      <rect x="0" y="148" width="304" height="44" fill="#86efac" />
      {/* Sundial pillar casting zero sideways shadow directly beneath */}
      <ellipse cx="152" cy="158" rx="18" ry="5" fill="#14532d" opacity="0.28" />
      <polygon points="146,112 158,112 161,156 143,156" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'midday': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={76} cy={46} r={20} rayLen={8} />
      <rect x="0" y="152" width="304" height="40" fill="#bbf7d0" />
      <AnalogClockDial cx={186} cy={98} r={48} hourAngle={0} minuteAngle={0} rimColor="#f59e0b" />
    </VocabSvgCanvas>
  ),

  'afternoon / in the afternoon': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={228} cy={56} r={20} rayLen={8} />
      <rect x="0" y="140" width="304" height="52" fill="#86efac" />
      {/* Tree casting long angled afternoon shadow to the left */}
      <ellipse cx="104" cy="158" rx="44" ry="7" fill="#15803d" opacity="0.32" />
      <rect x="142" y="122" width="10" height="36" rx="3" fill="#78350f" />
      <circle cx="147" cy="106" r="24" fill="#22c55e" stroke="#14532d" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'sunset': (uid) => (
    <VocabSvgCanvas bg="#fed7aa">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4338ca" />
          <stop offset="48%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#fb923c" />
        </linearGradient>
        <clipPath id={`${uid}-above`}>
          <rect x="0" y="0" width="304" height="130" />
        </clipPath>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <g clipPath={`url(#${uid}-above)`}>
        <SunWithRays
          cx={152}
          cy={108}
          r={26}
          rayLen={9}
          fill="#fbbf24"
          rayColor="#fde047"
          className="vv-box vv-anim-sunset"
        />
      </g>
      <rect x="0" y="130" width="304" height="62" fill="#1e3a8a" />
      <line x1="116" y1="142" x2="188" y2="142" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="128" y1="154" x2="176" y2="154" stroke="#fb923c" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave-delay" />
      <line x1="138" y1="166" x2="166" y2="166" stroke="#f43f5e" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <DirectionArrow x1={238} y1={62} x2={238} y2={110} color="#ffffff" width={3.2} head={8} className="vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'dusk': (uid) => (
    <VocabSvgCanvas bg="#1e1b4b">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="65%" stopColor="#3730a3" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <ellipse cx="152" cy="142" rx="115" ry="22" fill="#fb923c" opacity="0.55" className="vv-anim-dusk-fade" />
      <StarFourPoint cx={74} cy={42} r={6} className="vv-anim-twinkle" />
      <StarFourPoint cx={188} cy={30} r={5} className="vv-anim-twinkle-2" />
      <StarFourPoint cx={244} cy={58} r={6.5} className="vv-anim-twinkle-3" />
      <HorizonHills front="#0f172a" back="#1e293b" yBase={138} />
    </VocabSvgCanvas>
  ),

  'evening / in the evening': (uid) => (
    <VocabSvgCanvas bg="#1e293b">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <CrescentMoon cx={236} cy={46} r={16} />
      <StarFourPoint cx={68} cy={40} r={5} className="vv-anim-twinkle" />
      <rect x="0" y="152" width="304" height="40" fill="#0f172a" />
      {/* Cozy lit house silhouettes */}
      <polygon points="62,108 102,78 142,108" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="70" y="108" width="64" height="44" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="82" y="118" width="16" height="16" rx="2" fill="#fde047" className="vv-anim-rays" />
      <rect x="106" y="118" width="16" height="16" rx="2" fill="#fde047" className="vv-anim-rays" />
      <rect x="160" y="96" width="56" height="56" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="172" y="108" width="12" height="12" rx="2" fill="#fbbf24" />
      <rect x="192" y="108" width="12" height="12" rx="2" fill="#fbbf24" className="vv-anim-rays" />
      <rect x="172" y="128" width="12" height="12" rx="2" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'night / at night': (uid) => (
    <VocabSvgCanvas bg="#0b132b">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d1f" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <CrescentMoon cx={152} cy={68} r={25} />
      <StarFourPoint cx={56} cy={44} r={6.5} className="vv-anim-twinkle" />
      <StarFourPoint cx={96} cy={86} r={4.5} className="vv-anim-twinkle-2" />
      <StarFourPoint cx={224} cy={40} r={6} className="vv-anim-twinkle-3" />
      <StarFourPoint cx={252} cy={88} r={5} className="vv-anim-twinkle" />
      <HorizonHills front="#090d1f" back="#131c38" yBase={146} />
    </VocabSvgCanvas>
  ),

  'midnight': () => (
    <VocabSvgCanvas bg="#0f172a">
      <StarFourPoint cx={48} cy={42} r={5.5} className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={48} r={6} className="vv-anim-twinkle-2" />
      <CrescentMoon cx={62} cy={136} r={14} />
      <circle cx="152" cy="42" r="14" fill="#60a5fa" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <AnalogClockDial cx={152} cy={98} r={54} hourAngle={0} minuteAngle={0} rimColor="#60a5fa" />
    </VocabSvgCanvas>
  ),

  'a.m.': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <AnalogClockDial
        cx={104}
        cy={96}
        r={52}
        hourAngle={-60}
        minuteAngle={0}
        sectorStart={-120}
        sectorEnd={0}
        sectorFill="rgba(251, 191, 36, 0.28)"
      />
      <rect x="176" y="42" width="100" height="108" rx="16" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      <SunWithRays cx={226} cy={86} r={18} rayLen={7} className="vv-box vv-anim-float" />
      <path d="M 176 124 Q 226 106 276 124 L 276 150 L 176 150 Z" fill="#4ade80" />
    </VocabSvgCanvas>
  ),

  'p.m.': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <AnalogClockDial
        cx={104}
        cy={96}
        r={52}
        hourAngle={120}
        minuteAngle={0}
        rimColor="#4f46e5"
        sectorStart={0}
        sectorEnd={150}
        sectorFill="rgba(99, 102, 241, 0.24)"
      />
      <rect x="176" y="42" width="100" height="108" rx="16" fill="#1e1b4b" stroke="#4338ca" strokeWidth="2" />
      <CrescentMoon cx={222} cy={86} r={17} />
      <StarFourPoint cx={254} cy={64} r={5} className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={118} r={4.5} className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'time': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="142" y="20" width="20" height="12" rx="4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <AnalogClockDial
        cx={152}
        cy={102}
        r={58}
        hourAngle={-60}
        minuteAngle={48}
        secondAngle={0}
        animateSecond
        animateMinute
      />
    </VocabSvgCanvas>
  ),

  'What time is it?': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wrist strap + watch */}
      <rect x="44" y="82" width="168" height="32" rx="10" fill="#334155" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="128" cy="98" r="48" fill="#3b82f6" opacity="0.2" className="vv-box vv-anim-pulse-ring" />
      <AnalogClockDial cx={128} cy={98} r={42} hourAngle={60} minuteAngle={0} secondAngle={120} animateSecond />
      <g className="vv-box vv-anim-float">
        <circle cx="228" cy="64" r="24" fill="#285bcc" />
        <text x="228" y="74" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  "o'clock": () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <AnalogClockDial cx={152} cy={98} r={56} hourAngle={90} minuteAngle={0} />
      <circle cx="152" cy="48" r="10" fill="none" stroke="#ef4444" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="48" r="5" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Days of the week (9 terms)
     ======================================================================== */
  'Monday': () => <WeekPillarCard activeIndices={[0]} />,
  'Tuesday': () => <WeekPillarCard activeIndices={[1]} />,
  'Wednesday': () => <WeekPillarCard activeIndices={[2]} />,
  'Thursday': () => <WeekPillarCard activeIndices={[3]} />,
  'Friday': () => <WeekPillarCard activeIndices={[4]} />,
  'Saturday': () => <WeekPillarCard activeIndices={[5]} accent="#ef4444" />,
  'Sunday': () => <WeekPillarCard activeIndices={[6]} accent="#ef4444" />,
  'weekday': () => <WeekPillarCard activeIndices={[0, 1, 2, 3, 4]} bracketRange={[0, 4]} accent="#285bcc" />,
  'weekend': () => <WeekPillarCard activeIndices={[5, 6]} bracketRange={[5, 6]} accent="#ef4444" />,

  /* ========================================================================
     Group 3: Months of the year (12 terms)
     ======================================================================== */
  'January': () => <MonthCard index={0} />,
  'February': () => <MonthCard index={1} />,
  'March': () => <MonthCard index={2} />,
  'April': () => <MonthCard index={3} />,
  'May': () => <MonthCard index={4} />,
  'June': () => <MonthCard index={5} />,
  'July': () => <MonthCard index={6} />,
  'August': () => <MonthCard index={7} />,
  'September': () => <MonthCard index={8} />,
  'October': () => <MonthCard index={9} />,
  'November': () => <MonthCard index={10} />,
  'December': () => <MonthCard index={11} />,

  /* ========================================================================
     Group 4: Seasons (5 terms)
     ======================================================================== */
  'seasons / a season': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 152 96 L 152 28 A 68 68 0 0 1 220 96 Z" fill="#fbcfe8" stroke="#ffffff" strokeWidth="3" />
        <path d="M 152 96 L 220 96 A 68 68 0 0 1 152 164 Z" fill="#fde68a" stroke="#ffffff" strokeWidth="3" />
        <path d="M 152 96 L 152 164 A 68 68 0 0 1 84 96 Z" fill="#fed7aa" stroke="#ffffff" strokeWidth="3" />
        <path d="M 152 96 L 84 96 A 68 68 0 0 1 152 28 Z" fill="#bae6fd" stroke="#ffffff" strokeWidth="3" />
        <circle cx="178" cy="68" r="8" fill="#ec4899" />
        <circle cx="178" cy="122" r="9" fill="#f59e0b" />
        <circle cx="124" cy="122" r="8" fill="#ea580c" />
        <circle cx="124" cy="68" r="8" fill="#0284c7" />
      </g>
      <circle cx="152" cy="96" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'spring': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <HorizonHills front="#4ade80" back="#86efac" yBase={142} />
      <path d="M 0 58 Q 84 68 158 42" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
      {[[64, 62], [116, 54], [156, 42]].map(([bx, by], idx) => (
        <g key={idx}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle
              key={a}
              cx={bx + 9 * Math.cos((a * Math.PI) / 180)}
              cy={by + 9 * Math.sin((a * Math.PI) / 180)}
              r="6.5"
              fill="#f9a8d4"
            />
          ))}
          <circle cx={bx} cy={by} r="4" fill="#fde047" />
        </g>
      ))}
      <ellipse cx="196" cy="78" rx="6" ry="3.5" fill="#f472b6" className="vv-anim-snow" />
      <ellipse cx="232" cy="98" rx="5.5" ry="3" fill="#f9a8d4" className="vv-anim-snow-2" />
    </VocabSvgCanvas>
  ),

  'summer': () => (
    <VocabSvgCanvas bg="#bae6fd">
      <SunWithRays cx={232} cy={48} r={22} rayLen={9} />
      <rect x="0" y="122" width="304" height="36" fill="#0ea5e9" />
      <path d="M 18 138 Q 48 130 78 138 T 138 138" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 0 152 Q 140 136 304 158 L 304 192 L 0 192 Z" fill="#fde68a" />
      {/* Striped beach umbrella */}
      <line x1="104" y1="86" x2="94" y2="168" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <path d="M 56 96 A 48 38 0 0 1 152 96 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
      <path d="M 84 96 A 20 38 0 0 1 124 96 Z" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'fall (season) / autumn': () => (
    <VocabSvgCanvas bg="#fef3c7">
      <rect x="0" y="148" width="304" height="44" fill="#d97706" opacity="0.35" />
      <rect x="112" y="106" width="14" height="52" rx="4" fill="#78350f" />
      <circle cx="98" cy="86" r="28" fill="#ea580c" />
      <circle cx="136" cy="82" r="30" fill="#f59e0b" />
      <circle cx="118" cy="62" r="26" fill="#dc2626" />
      <ellipse cx="204" cy="84" rx="8" ry="4.5" fill="#ea580c" className="vv-anim-snow" />
      <ellipse cx="238" cy="110" rx="7.5" ry="4" fill="#dc2626" className="vv-anim-snow-2" />
    </VocabSvgCanvas>
  ),

  'winter': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <path d="M 0 144 Q 96 126 198 144 T 304 138 L 304 192 L 0 192 Z" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
      {[[86, 146, 0.95], [146, 152, 1.1]].map(([tx, ty, sc], idx) => (
        <g key={idx} transform={`translate(${tx}, ${ty}) scale(${sc})`}>
          <rect x="-4" y="-12" width="8" height="14" fill="#78350f" />
          <polygon points="0,-64 -24,-12 24,-12" fill="#1e40af" opacity="0.18" />
          <polygon points="0,-66 -22,-14 22,-14" fill="#0f766e" stroke="#134e4a" strokeWidth="2" />
          <polygon points="0,-66 -11,-40 11,-40" fill="#ffffff" />
        </g>
      ))}
      <circle cx="62" cy="54" r="4.5" fill="#ffffff" className="vv-anim-snow" />
      <circle cx="198" cy="44" r="5" fill="#ffffff" className="vv-anim-snow-2" />
      <circle cx="246" cy="76" r="4.5" fill="#ffffff" className="vv-anim-snow-3" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Units and spans of time (11 terms)
     ======================================================================== */
  'second': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="144" y="18" width="16" height="10" rx="3" fill="#334155" />
      <AnalogClockDial cx={152} cy={102} r={54} hourAngle={0} minuteAngle={0} secondAngle={30} animateSecond rimColor="#ef4444" />
    </VocabSvgCanvas>
  ),

  'minute': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <AnalogClockDial
        cx={152}
        cy={96}
        r={54}
        hourAngle={0}
        minuteAngle={60}
        animateMinute
        sectorStart={0}
        sectorEnd={60}
        sectorFill="rgba(37, 99, 235, 0.25)"
      />
    </VocabSvgCanvas>
  ),

  'hour': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <AnalogClockDial
        cx={112}
        cy={96}
        r={50}
        hourAngle={30}
        minuteAngle={0}
        sectorStart={0}
        sectorEnd={359}
        sectorFill="rgba(37, 99, 235, 0.16)"
      />
      {/* Hourglass beside clock */}
      <g transform="translate(196, 48)">
        <line x1="6" y1="6" x2="54" y2="6" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <line x1="6" y1="90" x2="54" y2="90" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <path d="M 12 6 L 48 6 L 30 48 L 48 90 L 12 90 L 30 48 Z" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="19,22 41,22 30,45" fill="#f59e0b" />
        <polygon points="16,87 44,87 30,68" fill="#f59e0b" />
        <line x1="30" y1="48" x2="30" y2="68" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="3 3" className="vv-anim-drip" />
      </g>
    </VocabSvgCanvas>
  ),

  'day': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <circle cx="152" cy="96" r="60" fill="#0f172a" stroke="#1e2f47" strokeWidth="3" />
      <path d="M 152 36 A 60 60 0 0 1 152 156 Z" fill="#bae6fd" />
      <SunWithRays cx={182} cy={96} r={15} rayLen={6} />
      <CrescentMoon cx={118} cy={96} r={15} />
    </VocabSvgCanvas>
  ),

  'week': () => <WeekPillarCard activeIndices={[0, 1, 2, 3, 4, 5, 6]} bracketRange={[0, 6]} />,

  'two weeks / a fortnight': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="34" y="28" width="236" height="136" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {[0, 1].map((row) =>
        Array.from({ length: 7 }, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={50 + col * 30}
            y={48 + row * 48}
            width="22"
            height="34"
            rx="6"
            fill="#285bcc"
            opacity={row === 0 ? 0.9 : 0.72}
          />
        )),
      )}
    </VocabSvgCanvas>
  ),

  'month': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="46" y="22" width="212" height="148" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <rect x="46" y="22" width="212" height="28" rx="16" fill="#285bcc" />
      <rect x="46" y="36" width="212" height="14" fill="#285bcc" />
      {Array.from({ length: 30 }, (_, i) => {
        const col = i % 7
        const row = Math.floor(i / 7)
        return (
          <rect
            key={i}
            x={60 + col * 27}
            y={60 + row * 21}
            width="21"
            height="15"
            rx="3.5"
            fill="#dbeafe"
            stroke="#93c5fd"
            strokeWidth="1.2"
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'year': () => (
    <VocabSvgCanvas bg="#0f172a">
      <StarFourPoint cx={54} cy={42} r={5} fill="#bae6fd" className="vv-anim-twinkle" />
      <StarFourPoint cx={252} cy={46} r={5.5} fill="#fde68a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={244} cy={148} r={4.5} fill="#bae6fd" className="vv-anim-twinkle-3" />
      <circle cx="152" cy="96" r="60" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="6 5" />
      <SunWithRays cx={152} cy={96} r={22} rayLen={8} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <circle cx="152" cy="36" r="11" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
        <path d="M 148 32 Q 154 34 156 40" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'decade': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="24" y="46" width="256" height="100" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          x={38 + i * 23}
          y={72}
          width="17"
          height="52"
          rx="5"
          fill="#285bcc"
          opacity={0.45 + i * 0.055}
        />
      ))}
      <text x="152" y="64" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">10×</text>
    </VocabSvgCanvas>
  ),

  'century': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="64" y="20" width="176" height="152" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {Array.from({ length: 100 }, (_, i) => {
        const c = i % 10
        const r = Math.floor(i / 10)
        return (
          <rect
            key={i}
            x={82 + c * 14.2}
            y={32 + r * 12.8}
            width="10.5"
            height="9.5"
            rx="2"
            fill="#285bcc"
            opacity={0.35 + (r * 0.065)}
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'millennium / millennia': () => (
    <VocabSvgCanvas bg="#0f172a">
      {[28, 48, 68].map((r, idx) => (
        <circle key={r} cx="152" cy="96" r={r} stroke="#38bdf8" strokeWidth="2" opacity={0.35 + idx * 0.25} />
      ))}
      <StarFourPoint cx={152} cy={96} r={18} fill="#fde047" className="vv-anim-rays" />
      <text x="152" y="176" textAnchor="middle" fill="#bae6fd" fontSize="14" fontWeight="800">1,000</text>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 6: How often something happens (15 terms)
     ======================================================================== */
  'always': () => <FrequencyDotsCard litIndices={[0, 1, 2, 3, 4, 5, 6]} />,
  'usually': () => <FrequencyDotsCard litIndices={[0, 1, 2, 3, 4, 6]} />,
  'often': () => <FrequencyDotsCard litIndices={[0, 1, 3, 4, 6]} />,
  'sometimes': () => <FrequencyDotsCard litIndices={[1, 3, 5]} />,
  'rarely / seldom': () => <FrequencyDotsCard litIndices={[4]} />,
  'never': () => <FrequencyDotsCard litIndices={[]} slash />,

  'hourly / every hour': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <AnalogClockDial cx={152} cy={96} r={54} hourAngle={0} minuteAngle={0} animateMinute />
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180
        return (
          <circle
            key={i}
            cx={152 + 66 * Math.cos(a)}
            cy={96 + 66 * Math.sin(a)}
            r="4"
            fill="#285bcc"
            className="vv-box vv-anim-rays"
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'daily / every day': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="20" y="54" width="264" height="84" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(${44 + i * 36}, 96)`}>
          <circle r="13" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <circle r="6" fill="#f59e0b" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'every other day': () => <WeekPillarCard activeIndices={[0, 2, 4, 6]} />,
  'once a week': () => (
    <WeekPillarCard
      activeIndices={[2]}
      badge={
        <g>
          <circle cx="272" cy="34" r="16" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
          <text x="272" y="39" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">1×</text>
        </g>
      }
    />
  ),
  'twice a week': () => (
    <WeekPillarCard
      activeIndices={[1, 4]}
      badge={
        <g>
          <circle cx="272" cy="34" r="16" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
          <text x="272" y="39" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">2×</text>
        </g>
      }
    />
  ),
  'three times a week': () => (
    <WeekPillarCard
      activeIndices={[0, 2, 4]}
      badge={
        <g>
          <circle cx="272" cy="34" r="16" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
          <text x="272" y="39" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">3×</text>
        </g>
      }
    />
  ),

  'weekly / every week': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="46" y="22" width="212" height="148" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {[0, 1, 2, 3].map((row) =>
        Array.from({ length: 7 }, (_, col) => {
          const hit = col === 2
          return (
            <rect
              key={`${row}-${col}`}
              x={62 + col * 26}
              y={38 + row * 31}
              width="20"
              height="22"
              rx="5"
              fill={hit ? '#285bcc' : '#edf2f9'}
            />
          )
        }),
      )}
    </VocabSvgCanvas>
  ),

  'monthly / every month': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${30 + i * 86}, 46)`}>
          <rect width="72" height="96" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
          <rect width="72" height="22" rx="12" fill="#285bcc" />
          <rect y="12" width="72" height="10" fill="#285bcc" />
          <circle cx="24" cy="48" r="8" fill="#ef4444" className="vv-box vv-anim-rays" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'yearly / every year': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <circle cx="152" cy="96" r="56" stroke="#285bcc" strokeWidth="3.5" strokeDasharray="8 6" />
      <SunWithRays cx={152} cy={96} r={18} rayLen={7} />
      <circle cx="152" cy="40" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="40" r="7" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 7: Relative time and sequence (9 terms)
     ======================================================================== */
  'now / right now': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="34" y1="114" x2="270" y2="114" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      {[64, 108, 196, 240].map((x) => (
        <circle key={x} cx={x} cy="114" r="7" fill="#cbd5e1" />
      ))}
      <circle cx="152" cy="114" r="22" fill="#285bcc" opacity="0.24" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="114" r="12" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
      <DirectionArrow x1={152} y1={46} x2={152} y2={92} color="#ef4444" width={4} head={10} className="vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'earlier / later': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="34" y1="108" x2="270" y2="108" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <circle cx="78" cy="108" r="13" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2.4" />
      <circle cx="152" cy="108" r="8" fill="#94a3b8" />
      <circle cx="226" cy="108" r="13" fill="#f59e0b" stroke="#b45309" strokeWidth="2.4" />
      <DirectionArrow x1={134} y1={72} x2={78} y2={72} color="#2563eb" width={3.2} className="vv-anim-slide-left" />
      <DirectionArrow x1={170} y1={72} x2={226} y2={72} color="#d97706" width={3.2} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'before / after': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="38" y="48" width="84" height="96" rx="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.6" />
      <text x="80" y="106" textAnchor="middle" fill="#1d4ed8" fontSize="30" fontWeight="800">1</text>
      <DirectionArrow x1={134} y1={96} x2={170} y2={96} color="#1e2f47" width={3.6} className="vv-anim-slide-right" />
      <rect x="182" y="48" width="84" height="96" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.6" />
      <text x="224" y="106" textAnchor="middle" fill="#15803d" fontSize="30" fontWeight="800">2</text>
    </VocabSvgCanvas>
  ),

  'yesterday / today / tomorrow': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {[-1, 0, 1].map((offset, idx) => {
        const x = 32 + idx * 84
        const isToday = offset === 0
        return (
          <g key={offset}>
            <rect
              x={x}
              y={isToday ? 38 : 48}
              width="72"
              height={isToday ? 114 : 98}
              rx="13"
              fill="#ffffff"
              stroke={isToday ? '#285bcc' : '#cbd5e1'}
              strokeWidth={isToday ? '3' : '2'}
            />
            <rect x={x} y={isToday ? 38 : 48} width="72" height="22" rx="12" fill={isToday ? '#285bcc' : '#94a3b8'} />
            <text x={x + 36} y={isToday ? 112 : 114} textAnchor="middle" fill={isToday ? '#285bcc' : '#64748b'} fontSize="22" fontWeight="800">
              {offset === 0 ? '●' : offset < 0 ? '−1' : '+1'}
            </text>
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'this morning / this afternoon / this evening': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="22" y="34" width="82" height="124" rx="12" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
      <SunWithRays cx={63} cy={96} r={14} rayLen={5} />
      <rect x="111" y="34" width="82" height="124" rx="12" fill="#fef3c7" stroke="#fcd34d" strokeWidth="2" />
      <SunWithRays cx={152} cy={64} r={16} rayLen={6} />
      <rect x="200" y="34" width="82" height="124" rx="12" fill="#1e1b4b" stroke="#4338ca" strokeWidth="2" />
      <CrescentMoon cx={241} cy={78} r={14} />
      <StarFourPoint cx={220} cy={118} r={4.5} className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'tonight': () => (
    <VocabSvgCanvas bg="#0f172a">
      <rect x="28" y="34" width="248" height="124" rx="18" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2.6" />
      <CrescentMoon cx={108} cy={94} r={24} />
      <StarFourPoint cx={182} cy={68} r={7} className="vv-anim-twinkle" />
      <StarFourPoint cx={222} cy={104} r={6} className="vv-anim-twinkle-2" />
      <StarFourPoint cx={166} cy={122} r={5} className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'last week / this week / next week': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="38" y="24" width="228" height="144" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {[0, 1, 2].map((row) => {
        const active = row === 1
        return (
          <g key={row}>
            <rect
              x="50"
              y={38 + row * 40}
              width="204"
              height="30"
              rx="8"
              fill={active ? '#dbeafe' : '#f8fafc'}
              stroke={active ? '#285bcc' : '#e2e8f0'}
              strokeWidth={active ? '2.4' : '1.4'}
            />
            {Array.from({ length: 7 }, (_, c) => (
              <circle
                key={c}
                cx={70 + c * 27}
                cy={53 + row * 40}
                r="5.5"
                fill={active ? '#285bcc' : '#cbd5e1'}
              />
            ))}
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'ago': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="40" y1="118" x2="264" y2="118" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <circle cx="224" cy="118" r="10" fill="#1e2f47" />
      <circle cx="82" cy="118" r="13" fill="#285bcc" />
      <path d="M 220 96 Q 152 42 90 94" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <DirectionArrow x1={116} y1={78} x2={88} y2={96} color="#285bcc" width={3.5} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'soon': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="40" y1="118" x2="264" y2="118" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <circle cx="84" cy="118" r="10" fill="#1e2f47" />
      <circle cx="206" cy="118" r="20" fill="#f59e0b" opacity="0.25" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={206} cy={118} r={13} fill="#f59e0b" />
      <DirectionArrow x1={104} y1={84} x2={186} y2={84} color="#f59e0b" width={4} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 8: Plans, calendars, and time zones (5 terms)
     ======================================================================== */
  'calendar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={86} ry={8} />
      <rect x="62" y="26" width="180" height="140" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="62" y="26" width="180" height="32" rx="16" fill="#ef4444" />
      <rect x="62" y="42" width="180" height="16" fill="#ef4444" />
      {[96, 152, 208].map((rx) => (
        <rect key={rx} x={rx - 4} y="16" width="8" height="18" rx="4" fill="#1e2f47" />
      ))}
      {Array.from({ length: 20 }, (_, i) => {
        const c = i % 5
        const r = Math.floor(i / 5)
        return (
          <rect
            key={i}
            x={78 + c * 31}
            y={70 + r * 22}
            width="23"
            height="16"
            rx="4"
            fill="#eff4fb"
            stroke="#cbd5e1"
            strokeWidth="1.3"
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'time zone': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="152" cy="96" r="52" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-globe)`}>
        <rect x="100" y="44" width="52" height="104" fill="#38bdf8" />
        <rect x="152" y="44" width="52" height="104" fill="#1e3a8a" />
        <path d="M 118 62 Q 138 72 132 98 Q 124 120 138 136 L 112 136 Z" fill="#4ade80" />
        <path d="M 164 58 Q 186 68 182 104 Q 174 126 162 132 Z" fill="#22c55e" opacity="0.7" />
        <ellipse cx="152" cy="96" rx="24" ry="52" stroke="#ffffff" strokeWidth="1.4" opacity="0.45" />
        <line x1="100" y1="96" x2="204" y2="96" stroke="#ffffff" strokeWidth="1.4" opacity="0.45" />
      </g>
      <circle cx="152" cy="96" r="52" stroke="#93c5fd" strokeWidth="2.6" />
      <AnalogClockDial cx={56} cy={96} r={26} hourAngle={-60} minuteAngle={0} rimColor="#fbbf24" />
      <AnalogClockDial cx={248} cy={96} r={26} hourAngle={120} minuteAngle={0} rimColor="#818cf8" />
    </VocabSvgCanvas>
  ),

  'date': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="82" y="24" width="140" height="144" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="82" y="24" width="140" height="34" rx="18" fill="#285bcc" />
      <rect x="82" y="42" width="140" height="16" fill="#285bcc" />
      <circle cx="152" cy="112" r="32" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeDasharray="150 18" />
      <text x="152" y="122" textAnchor="middle" fill="#1e2f47" fontSize="34" fontWeight="800">14</text>
    </VocabSvgCanvas>
  ),

  'schedule': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="58" y="20" width="188" height="152" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {[
        [40, '#dbeafe', '#2563eb'],
        [76, '#dcfce7', '#16a34a'],
        [112, '#fef3c7', '#d97706'],
      ].map(([y, bg, bar], idx) => (
        <g key={idx}>
          <rect x="78" y={y} width="148" height="24" rx="6" fill={bg} />
          <rect x="78" y={y} width="6" height="24" rx="3" fill={bar} />
        </g>
      ))}
      <g className="vv-anim-scan">
        <line x1="66" y1="96" x2="238" y2="96" stroke="#ef4444" strokeWidth="2.4" />
        <circle cx="66" cy="96" r="4.5" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'on time / late / early': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="36" y1="118" x2="268" y2="118" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <line x1="152" y1="42" x2="152" y2="152" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="5 4" />
      {/* Early (green), On time (blue bullseye), Late (coral) */}
      <circle cx="86" cy="118" r="12" fill="#22c55e" stroke="#15803d" strokeWidth="2.4" />
      <circle cx="152" cy="118" r="15" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
      <path d="M 147 118 L 151 122 L 158 114" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="218" cy="118" r="12" fill="#ef4444" stroke="#b91c1c" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
