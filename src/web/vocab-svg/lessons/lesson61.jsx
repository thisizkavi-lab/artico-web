import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 61: Soccer (47 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function PitchTurf({ y = 134, lineY = null }) {
  const h = 192 - y
  return (
    <g>
      <rect x="0" y={y} width="304" height={h} fill="#16a34a" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        if (i % 2 === 1) return null
        const topX1 = 18 + i * 46
        const topX2 = topX1 + 44
        const botX1 = -16 + i * 58
        const botX2 = botX1 + 54
        return (
          <polygon
            key={i}
            points={`${topX1},${y} ${topX2},${y} ${botX2},192 ${botX1},192`}
            fill="#15803d"
            opacity="0.34"
          />
        )
      })}
      <line x1="0" y1={y} x2="304" y2={y} stroke="#14532d" strokeWidth="1.8" opacity="0.55" />
      {lineY !== null && (
        <line x1="0" y1={lineY} x2="304" y2={lineY} stroke="#ffffff" strokeWidth="3.2" opacity="0.92" />
      )}
    </g>
  )
}

function SoccerBall({ cx, cy, r = 14, className = '' }) {
  const p = [0, 1, 2, 3, 4].map((k) => {
    const a = ((-90 + k * 72) * Math.PI) / 180
    return [cx + Math.cos(a) * r * 0.38, cy + Math.sin(a) * r * 0.38]
  })
  const outer = [0, 1, 2, 3, 4].map((k) => {
    const a = ((-90 + k * 72) * Math.PI) / 180
    return [cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8]
  })
  const polyPoints = p.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ')
  const sw = Math.max(1.3, r * 0.1)

  return (
    <g className={className || undefined}>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#1e2f47" strokeWidth={Math.max(1.8, r * 0.14)} />
      <path
        d={`M ${(cx - r * 0.65).toFixed(1)} ${(cy + r * 0.58).toFixed(1)} A ${r} ${r} 0 0 0 ${(cx + r * 0.78).toFixed(1)} ${(cy - r * 0.45).toFixed(1)} A ${(r * 0.92).toFixed(1)} ${(r * 0.92).toFixed(1)} 0 0 1 ${(cx - r * 0.65).toFixed(1)} ${(cy + r * 0.58).toFixed(1)} Z`}
        fill="#cbd5e1"
        opacity="0.55"
      />
      <polygon points={polyPoints} fill="#1e2f47" />
      {p.map(([px, py], idx) => (
        <g key={idx}>
          <line
            x1={px.toFixed(1)}
            y1={py.toFixed(1)}
            x2={outer[idx][0].toFixed(1)}
            y2={outer[idx][1].toFixed(1)}
            stroke="#1e2f47"
            strokeWidth={sw.toFixed(1)}
            strokeLinecap="round"
          />
          <circle cx={outer[idx][0].toFixed(1)} cy={outer[idx][1].toFixed(1)} r={(r * 0.14).toFixed(1)} fill="#1e2f47" />
        </g>
      ))}
      <path
        d={`M ${(cx - r * 0.52).toFixed(1)} ${(cy - r * 0.42).toFixed(1)} A ${(r * 0.65).toFixed(1)} ${(r * 0.65).toFixed(1)} 0 0 1 ${(cx - r * 0.08).toFixed(1)} ${(cy - r * 0.72).toFixed(1)}`}
        stroke="#ffffff"
        strokeWidth={Math.max(1.2, r * 0.09).toFixed(1)}
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  )
}

function GoalNetGrid({ x, y, w, h, step = 12, stroke = '#cbd5e1', opacity = 0.85 }) {
  const vCount = Math.floor(w / step)
  const hCount = Math.floor(h / step)
  return (
    <g opacity={opacity}>
      {Array.from({ length: vCount + 1 }, (_, i) => {
        const lx = x + i * step
        return <line key={`v-${i}`} x1={lx} y1={y} x2={lx} y2={y + h} stroke={stroke} strokeWidth="1.2" />
      })}
      {Array.from({ length: hCount + 1 }, (_, j) => {
        const ly = y + j * step
        return <line key={`h-${j}`} x1={x} y1={ly} x2={x + w} y2={ly} stroke={stroke} strokeWidth="1.2" />
      })}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Players and other people (13 terms)
     ======================================================================== */

  'defender': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-shield`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <PitchTurf y={138} />
      {/* Protected goal frame on left */}
      <g opacity="0.82">
        <GoalNetGrid x={20} y={62} w={42} h={78} step={10} stroke="#dbeafe" />
        <path d="M 20 140 L 20 60 L 62 60 L 62 140" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Defensive shield emblem aura */}
      <path
        d="M 136 32 L 182 46 L 182 92 C 182 122 158 140 136 148 C 114 140 90 122 90 92 L 90 46 Z"
        fill={`url(#${uid}-shield)`}
        stroke="#3b82f6"
        strokeWidth="2.2"
        strokeDasharray="5 4"
      />
      <GroundShadow cx={142} cy={164} rx={44} ry={8} opacity={0.18} />
      {/* Defender in #4 blue kit blocking incoming shot */}
      <g>
        {/* Planted left leg */}
        <path d="M 126 116 L 116 156" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
        <path d="M 120 136 L 116 156" stroke="#285bcc" strokeWidth="9.5" strokeLinecap="round" />
        <rect x="108" y="153" width="16" height="7" rx="3.5" fill="#1e2f47" />
        {/* Extended blocking right leg */}
        <path d="M 146 114 L 176 132" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
        <path d="M 160 122 L 178 133" stroke="#285bcc" strokeWidth="9.5" strokeLinecap="round" />
        <rect x="174" y="125" width="16" height="8" rx="3.5" transform="rotate(-24 182 129)" fill="#1e2f47" />
        {/* Shorts & Jersey */}
        <path d="M 118 102 L 154 102 L 158 120 L 138 120 L 136 113 L 132 120 L 114 120 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 116 66 L 156 66 L 164 82 L 154 88 L 150 80 L 150 104 L 122 104 L 122 80 L 118 88 L 108 82 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="136" y="92" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">4</text>
        {/* Arms braced */}
        <path d="M 112 84 L 100 98" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <path d="M 160 84 L 172 96" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        {/* Head */}
        <circle cx="136" cy="50" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 123 48 C 123 36 149 36 149 48 C 145 43 128 43 123 48 Z" fill="#1e2f47" />
        <circle cx="140" cy="50" r="1.6" fill="#1e2f47" />
      </g>
      {/* Blocked incoming shot + deflection arc */}
      <line x1="278" y1="108" x2="206" y2="124" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" />
      <path d="M 188 108 A 22 22 0 0 1 190 144" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
      <SoccerBall cx={212} cy={116} r={13} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'fans': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Tiered stadium bleachers */}
      <rect x="0" y="96" width="304" height="96" fill="#dbeafe" />
      <line x1="0" y1="96" x2="304" y2="96" stroke="#93c5fd" strokeWidth="2" />
      <line x1="0" y1="124" x2="304" y2="124" stroke="#93c5fd" strokeWidth="2" />
      <StarFourPoint cx={48} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={258} cy={34} r={8} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={204} cy={26} r={6} fill="#38bdf8" className="vv-anim-twinkle-3" />

      {/* Left fan waving team pennant */}
      <g>
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '62px 104px' }}>
          <line x1="62" y1="104" x2="42" y2="42" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
          <polygon points="42,42 86,50 48,68" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="56" cy="53" r="4" fill="#fbbf24" />
        </g>
        <path d="M 62 114 C 62 98 102 98 102 114 L 106 154 L 58 154 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="82" cy="84" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 68 82 C 68 68 96 68 96 82 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 77 88 Q 82 94 87 88" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Right fan cheering with arms high */}
      <g className="vv-box vv-anim-float-delay">
        <path d="M 202 112 L 186 76" stroke="#dfa378" strokeWidth="8" strokeLinecap="round" />
        <path d="M 242 112 L 258 76" stroke="#dfa378" strokeWidth="8" strokeLinecap="round" />
        <path d="M 200 114 C 200 98 244 98 244 114 L 248 154 L 196 154 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 214 103 L 214 154 M 230 103 L 230 154" stroke="#ffffff" strokeWidth="4" />
        <circle cx="222" cy="84" r="14" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 208 81 C 210 67 234 67 236 81 C 230 76 214 76 208 81 Z" fill="#1e2f47" />
        <path d="M 217 88 Q 222 95 227 88" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Center fan holding striped scarf overhead */}
      <g className="vv-box vv-anim-bounce">
        {/* Scarf held high */}
        <rect x="104" y="34" width="96" height="18" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="122" y="35" width="14" height="16" fill="#fbbf24" />
        <rect x="150" y="35" width="14" height="16" fill="#ffffff" />
        <rect x="176" y="35" width="12" height="16" fill="#fbbf24" />
        <line x1="100" y1="38" x2="94" y2="48" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="102" y1="46" x2="95" y2="54" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="204" y1="38" x2="210" y2="48" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="202" y1="46" x2="209" y2="54" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        {/* Raised arms */}
        <path d="M 126 108 L 112 52" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 178 108 L 192 52" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        {/* Jersey & smiling head */}
        <path d="M 124 108 C 124 94 180 94 180 108 L 184 154 L 120 154 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="152" cy="80" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 137 77 C 138 62 166 62 167 77 C 160 71 144 71 137 77 Z" fill="#85532c" />
        <path d="M 145 83 Q 152 92 159 83 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Stadium front barrier rail */}
      <rect x="0" y="152" width="304" height="40" fill="#1e2f47" />
      <rect x="0" y="150" width="304" height="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'forward (soccer player)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left tactical formation board highlighting the forward line */}
      <rect x="20" y="24" width="154" height="144" rx="12" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="30" y="34" width="134" height="124" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.88" />
      <line x1="84" y1="34" x2="84" y2="158" stroke="#ffffff" strokeWidth="1.6" opacity="0.75" />
      <circle cx="84" cy="96" r="18" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.75" />
      <rect x="134" y="62" width="30" height="68" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.9" />
      <rect x="164" y="80" width="8" height="32" fill="#ffffff" opacity="0.9" />
      {/* Muted defenders & midfielders */}
      {[
        [44, 62], [44, 96], [44, 130],
        [84, 58], [84, 96], [84, 134],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5.5" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="1.5" opacity="0.72" />
      ))}
      {/* Highlighted front attacking zone + 3 forwards */}
      <rect x="106" y="40" width="54" height="112" rx="8" fill="#fef08a" opacity="0.22" />
      {[56, 96, 136].map((fy, idx) => (
        <g key={fy}>
          <DirectionArrow
            x1={124}
            y1={fy}
            x2={152}
            y2={idx === 0 ? 74 : idx === 2 ? 118 : 96}
            color="#fde047"
            width={2.6}
            head={6}
            className="vv-box vv-anim-slide-right"
          />
          <circle cx="120" cy={fy} r="7.5" fill="#ef4444" stroke="#ffffff" strokeWidth="2.2" />
        </g>
      ))}

      {/* Right side: sprinting forward charging ahead with the ball */}
      <GroundShadow cx={234} cy={164} rx={42} ry={8} />
      <DirectionArrow x1={190} y1={44} x2={276} y2={44} color="#ef4444" width={3.4} head={8} className="vv-box vv-anim-slide-right" />
      <g>
        {/* Sprinting legs */}
        <path d="M 218 114 L 196 146" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="188" y="142" width="14" height="7" rx="3" transform="rotate(-32 195 145)" fill="#1e2f47" />
        <path d="M 232 114 L 254 148" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="248" y="146" width="15" height="7" rx="3" fill="#1e2f47" />
        {/* Shorts & leaning red jersey */}
        <polygon points="212,102 240,100 244,118 210,118" fill="#1e2f47" />
        <path d="M 214 68 L 244 64 L 254 80 L 238 104 L 212 104 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="229" y="90" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">11</text>
        <path d="M 216 74 L 198 88" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <path d="M 244 72 L 262 84" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <circle cx="236" cy="50" r="12.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 224 47 C 225 35 248 35 249 47 Z" fill="#1e2f47" />
      </g>
      <SoccerBall cx={274} cy={146} r={12} />
    </VocabSvgCanvas>
  ),

  'goalkeeper / goalie (informal)': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={146} lineY={154} />
      {/* Wide goal frame + diamond/square mesh */}
      <rect x="38" y="30" width="228" height="122" fill="#ffffff" opacity="0.4" />
      <GoalNetGrid x={42} y={34} w={220} h={116} step={13} stroke="#94a3b8" opacity={0.65} />
      <path d="M 38 152 L 38 30 L 266 30 L 266 152" stroke="#1e2f47" strokeWidth="11.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 38 152 L 38 30 L 266 30 L 266 152" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      <GroundShadow cx={154} cy={164} rx={68} ry={8} opacity={0.16} />

      {/* Diving goalkeeper in neon-lime kit + oversized padded gloves */}
      <g className="vv-box vv-anim-float">
        {/* Diving legs left */}
        <path d="M 104 110 L 66 124" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <path d="M 108 120 L 74 138" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <rect x="56" y="119" width="14" height="7" rx="3" transform="rotate(-18 63 122)" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="64" y="134" width="14" height="7" rx="3" transform="rotate(-18 71 137)" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Shorts & stretched lime keeper jersey */}
        <polygon points="98,100 128,94 132,120 100,124" fill="#1e2f47" />
        <path d="M 124 92 L 176 76 L 184 102 L 128 118 Z" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <text x="153" y="102" textAnchor="middle" fill="#1e2f47" fontSize="14" fontWeight="800">1</text>
        {/* Stretched arms toward top-right corner */}
        <path d="M 174 80 L 214 62" stroke="#4ade80" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 178 94 L 218 78" stroke="#4ade80" strokeWidth="9.5" strokeLinecap="round" />
        {/* Head */}
        <circle cx="172" cy="64" r="12.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 160 61 C 161 48 184 48 185 61 Z" fill="#85532c" />
        {/* Iconic oversized padded goalkeeper gloves */}
        <g>
          <rect x="208" y="48" width="24" height="18" rx="7" transform="rotate(-18 220 57)" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="218" y1="50" x2="228" y2="47" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="212" y="68" width="24" height="18" rx="7" transform="rotate(-14 224 77)" fill="#fb923c" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="222" y1="71" x2="232" y2="69" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Saved soccer ball + golden impact burst */}
        <SoccerBall cx={242} cy={60} r={14} />
        <line x1="258" y1="42" x2="266" y2="34" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <line x1="262" y1="58" x2="272" y2="56" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'linesman': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={126} />
      {/* Bold white touchline separating outer track & field */}
      <rect x="0" y="148" width="304" height="44" fill="#15803d" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#ffffff" strokeWidth="5" />

      <GroundShadow cx={136} cy={168} rx={36} ry={7} opacity={0.22} />

      {/* Assistant referee standing behind touchline */}
      <g>
        <path d="M 126 124 L 122 164" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 146 124 L 150 164" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 124 144 L 122 164" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <path d="M 148 144 L 150 164" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <rect x="114" y="161" width="15" height="7" rx="3" fill="#0f172a" />
        <rect x="144" y="161" width="15" height="7" rx="3" fill="#0f172a" />

        {/* Official black kit with yellow collar trim */}
        <rect x="120" y="106" width="32" height="20" rx="3" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 118 68 L 154 68 L 158 108 L 114 108 Z" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 128 68 L 136 76 L 144 68" stroke="#fbbf24" strokeWidth="2.4" fill="none" />
        {/* Left arm down */}
        <path d="M 118 74 L 108 102" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />

        {/* Head looking keenly down the line */}
        <circle cx="136" cy="50" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 123 48 C 124 34 148 34 149 48 Z" fill="#1e2f47" />
        <circle cx="141" cy="50" r="1.7" fill="#1e2f47" />

        {/* Right arm raising checkered red-and-gold assistant referee flag */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 74px' }}>
          <path d="M 152 74 L 184 52" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="180" y1="56" x2="238" y2="18" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
          {/* 2x2 Checkered crimson & gold flag */}
          <g transform="rotate(-33 206 38)">
            <rect x="196" y="38" width="20" height="16" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
            <rect x="216" y="38" width="20" height="16" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
            <rect x="196" y="54" width="20" height="16" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
            <rect x="216" y="54" width="20" height="16" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
          </g>
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'manager': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PitchTurf y={142} />
      {/* Dashed white technical area box */}
      <path d="M 24 142 L 18 184 L 172 184 L 164 142" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeDasharray="6 4" />
      <GroundShadow cx={96} cy={168} rx={38} ry={7} opacity={0.18} />

      {/* Team manager in smart navy coat + crimson tie */}
      <g>
        <rect x="82" y="122" width="11" height="42" rx="4" fill="#1e2f47" />
        <rect x="99" y="122" width="11" height="42" rx="4" fill="#1e2f47" />
        <rect x="78" y="160" width="16" height="7" rx="3" fill="#0f172a" />
        <rect x="98" y="160" width="16" height="7" rx="3" fill="#0f172a" />
        {/* Tailored coat */}
        <path d="M 74 70 L 118 70 L 122 128 L 70 128 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* White shirt V & red tie */}
        <polygon points="88,70 104,70 96,98" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <polygon points="94,72 98,72 99,94 96,99 93,94" fill="#ef4444" />
        {/* Outstretched coaching arm pointing right */}
        <path d="M 116 78 L 152 72" stroke="#1e3a8a" strokeWidth="9" strokeLinecap="round" />
        <circle cx="156" cy="71" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Left arm holding small clipboard */}
        <path d="M 76 80 L 66 102" stroke="#1e3a8a" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="54" y="94" width="20" height="26" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
        {/* Head */}
        <circle cx="96" cy="50" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 82 47 C 83 32 109 32 110 47 C 103 42 89 42 82 47 Z" fill="#475569" />
        <circle cx="101" cy="50" r="1.7" fill="#1e2f47" />
      </g>

      {/* Zoomed magnetic tactical board showing 4-3-3 strategy */}
      <g>
        <rect x="172" y="24" width="112" height="104" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        <rect x="180" y="34" width="96" height="86" rx="5" fill="#16a34a" stroke="#15803d" strokeWidth="1.8" />
        <line x1="180" y1="77" x2="276" y2="77" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
        <circle cx="228" cy="77" r="13" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
        <rect x="206" y="34" width="44" height="16" fill="none" stroke="#ffffff" strokeWidth="1.5" />
        {/* Tactical magnets & arrows */}
        <circle cx="204" cy="96" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.6" />
        <circle cx="228" cy="88" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.6" />
        <circle cx="252" cy="96" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.6" />
        <DirectionArrow x1={204} y1={90} x2={212} y2={58} color="#fde047" width={2.4} head={5.5} className="vv-box vv-anim-float" />
        <DirectionArrow x1={252} y1={90} x2={244} y2={58} color="#fde047" width={2.4} head={5.5} className="vv-box vv-anim-float-delay" />
        {/* Red X opponent markers */}
        <path d="M 214 44 L 222 52 M 222 44 L 214 52" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 236 44 L 244 52 M 244 44 L 236 52" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        {/* Clipboard clip at top */}
        <rect x="214" y="19" width="28" height="10" rx="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'mascot': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={142} />
      <StarFourPoint cx={66} cy={44} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={52} r={7} fill="#f97316" className="vv-anim-twinkle-2" />
      <GroundShadow cx={152} cy={168} rx={52} ry={9} opacity={0.18} />

      {/* Plump cheerful lion team mascot costume */}
      <g>
        {/* Curled lion tail */}
        <path d="M 114 134 C 84 136 78 106 94 100" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="94" cy="99" r="6.5" fill="#b45309" stroke="#1e2f47" strokeWidth="2" />
        {/* Plush legs & oversized mascot paws */}
        <rect x="122" y="132" width="20" height="28" rx="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="162" y="132" width="20" height="28" rx="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <ellipse cx="130" cy="162" rx="15" ry="7.5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
        <ellipse cx="174" cy="162" rx="15" ry="7.5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />

        {/* Left fuzzy arm resting near hip */}
        <path d="M 118 96 C 98 104 98 122 112 126" stroke="#1e2f47" strokeWidth="17" strokeLinecap="round" fill="none" />
        <path d="M 118 96 C 98 104 98 122 112 126" stroke="#fbbf24" strokeWidth="12.5" strokeLinecap="round" fill="none" />

        {/* Right fuzzy mascot paw waving high */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '188px 96px' }}>
          <path d="M 188 96 L 216 68" stroke="#1e2f47" strokeWidth="17" strokeLinecap="round" />
          <path d="M 188 96 L 216 68" stroke="#fbbf24" strokeWidth="12.5" strokeLinecap="round" />
          <circle cx="220" cy="64" r="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="220" cy="64" r="4" fill="#fef3c7" />
        </g>

        {/* Plump soccer jersey body */}
        <rect x="114" y="88" width="76" height="52" rx="22" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 138 88 L 152 100 L 166 88" stroke="#ffffff" strokeWidth="3" fill="none" />
        <text x="152" y="124" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">1</text>

        {/* Giant lion mascot head + fluffy mane */}
        <circle cx="152" cy="56" r="34" fill="#b45309" stroke="#1e2f47" strokeWidth="2.6" />
        {/* Round ears */}
        <circle cx="124" cy="30" r="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="124" cy="30" r="5" fill="#fde68a" />
        <circle cx="180" cy="30" r="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="180" cy="30" r="5" fill="#fde68a" />
        {/* Golden face */}
        <circle cx="152" cy="58" r="23" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="152" cy="65" rx="12" ry="9" fill="#fef3c7" />
        <polygon points="148,60 156,60 152,65" fill="#1e2f47" />
        <path d="M 145 68 Q 152 75 159 68" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="143" cy="52" r="3" fill="#1e2f47" />
        <circle cx="161" cy="52" r="3" fill="#1e2f47" />
        <circle cx="144" cy="51" r="1" fill="#ffffff" />
        <circle cx="162" cy="51" r="1" fill="#ffffff" />
      </g>

      <SoccerBall cx={216} cy={156} r={12} />
    </VocabSvgCanvas>
  ),

  'midfielder': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Full pitch divided into 3 tactical thirds, highlighting the MIDDLE third */}
      <rect x="20" y="28" width="264" height="136" rx="14" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Highlighted glowing central midfield zone */}
      <rect x="106" y="30" width="92" height="132" fill="#fde047" opacity="0.24" />
      <line x1="106" y1="30" x2="106" y2="162" stroke="#fde047" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="198" y1="30" x2="198" y2="162" stroke="#fde047" strokeWidth="2" strokeDasharray="5 4" />

      {/* Crisp white pitch markings */}
      <rect x="30" y="38" width="244" height="116" fill="none" stroke="#ffffff" strokeWidth="2" />
      <line x1="152" y1="38" x2="152" y2="154" stroke="#ffffff" strokeWidth="2.2" />
      <circle cx="152" cy="96" r="28" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <rect x="30" y="64" width="32" height="64" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <rect x="242" y="64" width="32" height="64" fill="none" stroke="#ffffff" strokeWidth="1.8" />

      {/* Pulsing radar ring at center circle */}
      <circle cx="152" cy="96" r="26" fill="none" stroke="#fbbf24" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />

      {/* Defender dots on left & forward dots on right */}
      <circle cx="68" cy="64" r="6.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="68" cy="128" r="6.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="236" cy="62" r="6.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="236" cy="130" r="6.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Distribution pass links from defense through midfielder to attack */}
      <DirectionArrow x1={78} y1={66} x2={132} y2={88} color="#ffffff" width={2.4} head={6} />
      <DirectionArrow x1={172} y1={86} x2={226} y2={64} color="#fde047" width={3} head={7} className="vv-box vv-anim-slide-right" />
      <DirectionArrow x1={172} y1={106} x2={226} y2={128} color="#fde047" width={3} head={7} className="vv-box vv-anim-slide-right" />

      {/* Hero #8 Midfielder in center circle */}
      <g>
        <path d="M 145 104 L 140 124 M 157 104 L 162 124" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" />
        <rect x="140" y="74" width="24" height="30" rx="6" fill="#285bcc" stroke="#ffffff" strokeWidth="2.2" />
        <text x="152" y="94" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">8</text>
        <circle cx="152" cy="60" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 142 58 C 143 47 161 47 162 58 Z" fill="#1e2f47" />
        <SoccerBall cx={168} cy={122} r={8.5} />
      </g>
    </VocabSvgCanvas>
  ),

  'referee': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <clipPath id={`${uid}-ref-shirt`}>
          <path d="M 118 70 L 178 70 L 188 88 L 176 96 L 170 84 L 170 124 L 126 124 L 126 84 L 120 96 L 108 88 Z" />
        </clipPath>
      </defs>
      <PitchTurf y={142} />
      <GroundShadow cx={148} cy={168} rx={40} ry={7.5} opacity={0.18} />

      {/* Referee in classic black-and-white vertical stripes blowing whistle */}
      <g>
        <path d="M 136 138 L 132 164 M 160 138 L 164 164" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
        <path d="M 134 150 L 132 164 M 162 150 L 164 164" stroke="#0f172a" strokeWidth="9.5" strokeLinecap="round" />
        <rect x="122" y="161" width="16" height="7" rx="3" fill="#0f172a" />
        <rect x="156" y="161" width="16" height="7" rx="3" fill="#0f172a" />

        {/* Black shorts */}
        <rect x="126" y="120" width="44" height="22" rx="4" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.2" />

        {/* Striped referee shirt */}
        <g clipPath={`url(#${uid}-ref-shirt)`}>
          <rect x="106" y="68" width="84" height="58" fill="#ffffff" />
          {[112, 128, 144, 160, 176].map((sx) => (
            <rect key={sx} x={sx} y="68" width="8" height="58" fill="#1e2f47" />
          ))}
        </g>
        <path
          d="M 118 70 L 178 70 L 188 88 L 176 96 L 170 84 L 170 124 L 126 124 L 126 84 L 120 96 L 108 88 Z"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Official pocket crest */}
        <rect x="154" y="80" width="10" height="12" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />

        {/* Left arm pointing decisively to award call */}
        <path d="M 112 90 L 76 76" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" />
        <rect x="86" y="76" width="6" height="9" rx="2" transform="rotate(22 89 80)" fill="#0f172a" />

        {/* Right arm holding whistle to mouth */}
        <path d="M 182 90 L 170 60" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" />

        {/* Head */}
        <circle cx="148" cy="48" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 133 45 C 134 29 162 29 163 45 C 156 39 140 39 133 45 Z" fill="#1e2f47" />
        <circle cx="153" cy="47" r="1.8" fill="#1e2f47" />

        {/* Silver whistle + animated sonic blast rings */}
        <path d="M 148 63 Q 154 74 162 60" stroke="#0f172a" strokeWidth="1.8" fill="none" />
        <rect x="158" y="52" width="14" height="7" rx="3.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="172" cy="55" r="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="192" cy="50" r="12" fill="none" stroke="#3b82f6" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
        <line x1="186" y1="42" x2="198" y2="34" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="190" y1="52" x2="204" y2="50" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="186" y1="60" x2="198" y2="66" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'security': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Muted stadium crowd silhouettes behind perimeter */}
      <rect x="0" y="66" width="304" height="74" fill="#dbeafe" />
      {[36, 72, 108, 196, 232, 268].map((cx) => (
        <g key={cx} opacity="0.42">
          <circle cx={cx} cy="84" r="9" fill="#64748b" />
          <rect x={cx - 12} y="95" width="24" height="28" rx="8" fill="#64748b" />
        </g>
      ))}
      <PitchTurf y={140} />

      {/* Metallic stadium perimeter crowd barrier */}
      <g>
        <rect x="18" y="106" width="268" height="44" rx="5" fill="none" stroke="#64748b" strokeWidth="4" />
        {Array.from({ length: 11 }, (_, i) => {
          const bx = 38 + i * 23
          return <line key={i} x1={bx} y1="108" x2={bx} y2="148" stroke="#94a3b8" strokeWidth="2.8" />
        })}
        <line x1="28" y1="150" x2="20" y2="160" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <line x1="276" y1="150" x2="284" y2="160" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      </g>

      <GroundShadow cx={152} cy={172} rx={44} ry={8} opacity={0.22} />

      {/* Watchful stadium security officer with cap, gold shield badge & radio */}
      <g>
        <rect x="132" y="132" width="16" height="38" rx="4" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <rect x="156" y="132" width="16" height="38" rx="4" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <rect x="128" y="166" width="20" height="8" rx="3.5" fill="#0f172a" />
        <rect x="156" y="166" width="20" height="8" rx="3.5" fill="#0f172a" />

        {/* Broad navy security jacket */}
        <path d="M 114 74 L 190 74 L 196 106 L 180 134 L 124 134 L 108 106 Z" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Folded watchful arms */}
        <rect x="118" y="96" width="68" height="16" rx="8" fill="#294060" stroke="#0f172a" strokeWidth="2.2" />
        {/* Gold security shield badge on chest */}
        <path d="M 164 80 L 176 84 L 176 92 C 176 98 170 102 164 104 C 158 102 152 98 152 92 L 152 84 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
        {/* Shoulder radio + earpiece coil */}
        <rect x="126" y="78" width="9" height="14" rx="2" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="130" y1="78" x2="130" y2="70" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        <path d="M 134 80 Q 138 68 138 58" stroke="#38bdf8" strokeWidth="1.8" fill="none" strokeDasharray="2 2" />

        {/* Head, sunglasses & peaked security cap */}
        <circle cx="152" cy="52" r="15" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="140" y="47" width="10" height="6" rx="2" fill="#0f172a" />
        <rect x="154" y="47" width="10" height="6" rx="2" fill="#0f172a" />
        <line x1="150" y1="49" x2="154" y2="49" stroke="#0f172a" strokeWidth="2" />
        {/* Peaked cap */}
        <path d="M 134 42 C 136 26 168 26 170 42 Z" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.2" />
        <path d="M 132 42 L 172 42 L 176 46 L 136 46 Z" fill="#0f172a" />
        <circle cx="152" cy="35" r="3.5" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  'steward': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Concrete stadium aisle steps on left */}
      <rect x="18" y="32" width="90" height="138" rx="8" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
      {[56, 82, 108, 134, 158].map((sy) => (
        <line key={sy} x1="22" y1={sy} x2="104" y2={sy} stroke="#94a3b8" strokeWidth="2.4" />
      ))}

      {/* Numbered stadium bucket seats on right */}
      {[
        [204, 52, '12'],
        [248, 52, '13'],
        [204, 108, '14'],
        [248, 108, '15'],
      ].map(([sx, sy, num]) => (
        <g key={num}>
          <rect x={sx} y={sy} width="34" height="34" rx="8" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={sx - 2} y={sy + 28} width="38" height="10" rx="4" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
          <text x={sx + 17} y={sy + 21} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">{num}</text>
        </g>
      ))}

      <GroundShadow cx={142} cy={172} rx={36} ry={7} opacity={0.14} />

      {/* Friendly stadium steward in neon hi-vis reflective vest guiding spectators */}
      <g>
        <rect x="126" y="128" width="13" height="40" rx="4" fill="#1e2f47" />
        <rect x="145" y="128" width="13" height="40" rx="4" fill="#1e2f47" />
        <rect x="122" y="164" width="18" height="7" rx="3" fill="#0f172a" />
        <rect x="144" y="164" width="18" height="7" rx="3" fill="#0f172a" />

        {/* Guiding arm pointing toward seats */}
        <path d="M 160 84 L 190 76" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <circle cx="195" cy="75" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <DirectionArrow x1={168} y1={56} x2={196} y2={56} color="#16a34a" width={3} head={7} className="vv-box vv-anim-slide-right" />

        {/* Left arm welcoming */}
        <path d="M 120 84 L 106 106" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <circle cx="104" cy="110" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />

        {/* High-visibility fluorescent lime-yellow vest + silver reflective stripes */}
        <rect x="118" y="72" width="48" height="60" rx="8" fill="#a3e635" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="142" y1="72" x2="142" y2="132" stroke="#1e2f47" strokeWidth="2" />
        <rect x="120" y="98" width="44" height="7" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
        <rect x="120" y="112" width="44" height="7" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
        <rect x="126" y="74" width="6" height="24" fill="#e2e8f0" />
        <rect x="152" y="74" width="6" height="24" fill="#e2e8f0" />

        {/* Smiling head */}
        <circle cx="142" cy="50" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 128 47 C 129 32 155 32 156 47 C 149 41 135 41 128 47 Z" fill="#85532c" />
        <path d="M 137 54 Q 142 60 147 54" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="137" cy="48" r="1.6" fill="#1e2f47" />
        <circle cx="147" cy="48" r="1.6" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'striker': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={142} />
      {/* Goal top-right corner with pulsing bullseye reticle */}
      <g>
        <GoalNetGrid x={200} y={28} w={84} h={114} step={12} stroke="#cbd5e1" opacity={0.85} />
        <path d="M 200 142 L 200 28 L 284 28" stroke="#1e2f47" strokeWidth="10.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 200 142 L 200 28 L 284 28" stroke="#ffffff" strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Lethal top-corner target reticle */}
        <circle cx="228" cy="56" r="16" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
        <circle cx="228" cy="56" r="11" fill="#fecaca" opacity="0.55" stroke="#ef4444" strokeWidth="2" />
        <line x1="212" y1="56" x2="244" y2="56" stroke="#ef4444" strokeWidth="1.8" />
        <line x1="228" y1="40" x2="228" y2="72" stroke="#ef4444" strokeWidth="1.8" />
      </g>

      <GroundShadow cx={96} cy={164} rx={44} ry={8} opacity={0.18} />

      {/* #9 Striker unleashing acrobatic half-volley strike */}
      <g>
        {/* Supporting leg */}
        <path d="M 88 116 L 70 156" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
        <path d="M 78 138 L 70 156" stroke="#ef4444" strokeWidth="9.5" strokeLinecap="round" />
        <rect x="60" y="153" width="16" height="7" rx="3" fill="#1e2f47" />

        {/* Dynamic swinging striking leg */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '104px 108px' }}>
          <path d="M 104 108 L 146 84" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
          <path d="M 126 96 L 148 83" stroke="#ef4444" strokeWidth="9.5" strokeLinecap="round" />
          <rect x="144" y="74" width="16" height="8" rx="3.5" transform="rotate(-32 152 78)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        </g>

        {/* Leaning #9 torso */}
        <polygon points="80,102 110,96 114,118 82,120" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 68 72 L 102 64 L 112 98 L 80 104 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <text x="90" y="90" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">9</text>
        <path d="M 70 76 L 48 90" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 102 70 L 122 60" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="80" cy="50" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 67 48 C 68 34 92 34 93 48 Z" fill="#1e2f47" />
      </g>

      {/* Blasted ball + blazing power streak */}
      <path d="M 158 78 L 214 60" stroke="#f97316" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
      <DirectionArrow x1={164} y1={76} x2={218} y2={59} color="#ef4444" width={3} head={7} />
      <SoccerBall cx={176} cy={72} r={13} />
    </VocabSvgCanvas>
  ),

  'substitutes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PitchTurf y={146} />
      {/* Covered sideline dugout shelter */}
      <g>
        <path d="M 18 152 L 18 52 Q 18 36 36 36 L 192 36 Q 204 36 204 52 L 204 152" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 18 56 L 204 56" stroke="#93c5fd" strokeWidth="3" />
        {/* Dugout bench */}
        <rect x="28" y="122" width="166" height="10" rx="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        <line x1="44" y1="132" x2="44" y2="152" stroke="#475569" strokeWidth="4" />
        <line x1="178" y1="132" x2="178" y2="152" stroke="#475569" strokeWidth="4" />

        {/* Three substitute players seated on bench in bright training bibs */}
        {[56, 111, 166].map((px, idx) => (
          <g key={px}>
            <path d={`M ${px - 6} 124 L ${px - 8} 148 M ${px + 6} 124 L ${px + 8} 148`} stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" />
            <rect x={px - 11} y="144" width="8" height="5" rx="2" fill="#1e2f47" />
            <rect x={px + 3} y="144" width="8" height="5" rx="2" fill="#1e2f47" />
            {/* Blue jersey sleeves under neon training bib */}
            <rect x={px - 18} y="90" width="36" height="32" rx="7" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
            <path d={`M ${px - 12} 90 L ${px + 12} 90 L ${px + 13} 122 L ${px - 13} 122 Z`} fill={idx === 1 ? '#fb923c' : '#facc15'} stroke="#1e2f47" strokeWidth="1.8" />
            <circle cx={px} cy="74" r="11" fill={idx === 1 ? '#dfa378' : '#fbd3b4'} stroke="#1e2f47" strokeWidth="2" />
            <path d={`M ${px - 11} 72 C ${px - 10} 60 ${px + 10} 60 ${px + 11} 72 Z`} fill="#1e2f47" />
          </g>
        ))}
      </g>

      {/* Electronic LED substitution board on right (Green UP 14 / Red DOWN 9) */}
      <g>
        <rect x="244" y="114" width="12" height="32" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
        <rect x="214" y="34" width="72" height="84" rx="9" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.6" />
        <line x1="250" y1="42" x2="250" y2="110" stroke="#334155" strokeWidth="1.6" />
        {/* Sub ON: green 14 + up arrow */}
        <text x="232" y="72" textAnchor="middle" fill="#4ade80" fontSize="17" fontWeight="800">14</text>
        <g className="vv-box vv-anim-slide-up">
          <DirectionArrow x1={232} y1={102} x2={232} y2={82} color="#4ade80" width={3} head={6} />
        </g>
        {/* Sub OFF: red 9 + down arrow */}
        <text x="268" y="72" textAnchor="middle" fill="#f87171" fontSize="17" fontWeight="800">9</text>
        <g className="vv-box vv-anim-slide-down">
          <DirectionArrow x1={268} y1={82} x2={268} y2={102} color="#f87171" width={3} head={6} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Field, goals, and equipment (10 terms)
     ======================================================================== */

  'ball': (uid) => {
    const cx = 152
    const cy = 90
    const r = 54
    const p = [0, 1, 2, 3, 4].map((k) => {
      const a = ((-90 + k * 72) * Math.PI) / 180
      return [cx + Math.cos(a) * 21, cy + Math.sin(a) * 21]
    })
    const mid = [0, 1, 2, 3, 4].map((k) => {
      const a = ((-90 + k * 72) * Math.PI) / 180
      return [cx + Math.cos(a) * 41, cy + Math.sin(a) * 41]
    })
    return (
      <VocabSvgCanvas bg="#f4f8fd">
        <defs>
          <radialGradient id={`${uid}-sphere`} cx="36%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </radialGradient>
          <clipPath id={`${uid}-ball-clip`}>
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>
        <PitchTurf y={146} />
        <GroundShadow cx={152} cy={154} rx={50} ry={10} opacity={0.24} />

        {/* Hero 3D truncated-icosahedron soccer ball */}
        <g clipPath={`url(#${uid}-ball-clip)`}>
          <circle cx={cx} cy={cy} r={r} fill={`url(#${uid}-sphere)`} />
          {/* Central black pentagon */}
          <polygon points={p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} fill="#1e2f47" />
          {/* Radiating hexagon seams & 5 outer rim pentagons */}
          {p.map(([px, py], i) => {
            const [mx, my] = mid[i]
            const a = ((-90 + i * 72) * Math.PI) / 180
            const perp = a + Math.PI / 2
            const w1x = mx + Math.cos(perp) * 15 + Math.cos(a) * 16
            const w1y = my + Math.sin(perp) * 15 + Math.sin(a) * 16
            const w2x = mx - Math.cos(perp) * 15 + Math.cos(a) * 16
            const w2y = my - Math.sin(perp) * 15 + Math.sin(a) * 16
            return (
              <g key={i}>
                <line x1={px} y1={py} x2={mx} y2={my} stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
                <polygon
                  points={`${mx.toFixed(1)},${my.toFixed(1)} ${w1x.toFixed(1)},${w1y.toFixed(1)} ${(cx + Math.cos(a) * 62).toFixed(1)},${(cy + Math.sin(a) * 62).toFixed(1)} ${w2x.toFixed(1)},${w2y.toFixed(1)}`}
                  fill="#1e2f47"
                />
              </g>
            )
          })}
          {/* Connecting outer hexagon seams */}
          {[0, 1, 2, 3, 4].map((i) => {
            const next = (i + 1) % 5
            return (
              <line
                key={`ring-${i}`}
                x1={mid[i][0].toFixed(1)}
                y1={mid[i][1].toFixed(1)}
                x2={mid[next][0].toFixed(1)}
                y2={mid[next][1].toFixed(1)}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.5"
              />
            )
          })}
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e2f47" strokeWidth="3" />
        <path d="M 116 58 A 42 42 0 0 1 146 44" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" opacity="0.9" />
      </VocabSvgCanvas>
    )
  },

  'bar (goalpost)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PitchTurf y={148} lineY={154} />
      {/* Muted net & vertical posts so ONLY the horizontal top crossbar shines */}
      <GoalNetGrid x={58} y={64} w={188} h={88} step={13} stroke="#cbd5e1" opacity={0.55} />
      <line x1="56" y1="62" x2="56" y2="154" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
      <line x1="248" y1="62" x2="248" y2="154" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />

      {/* Highlighted horizontal top crossbar */}
      <rect x="46" y="48" width="212" height="22" rx="11" fill="#fde047" opacity="0.38" />
      <rect x="50" y="53" width="204" height="12" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.8" />
      <line x1="60" y1="56" x2="244" y2="56" stroke="#fef9c3" strokeWidth="2.2" strokeLinecap="round" />

      {/* Focal indicator arrow + ball clanging off top bar */}
      <DirectionArrow x1={132} y1={18} x2={132} y2={45} color="#ef4444" width={3.6} head={8} />
      <path d="M 184 48 A 18 12 0 0 1 216 48" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <SoccerBall cx={200} cy={34} r={12} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'field (sports)': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={173} rx={120} ry={7} opacity={0.12} />
      {/* Clean 2D architectural bird's-eye top-down field diagram */}
      <rect x="26" y="22" width="252" height="148" rx="14" fill="#15803d" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Alternating mowed turf stripes */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={38 + i * 28.5}
          y="32"
          width="28.5"
          height="128"
          fill={i % 2 === 0 ? '#16a34a' : '#22c55e'}
        />
      ))}
      {/* Crisp white field markings */}
      <rect x="38" y="32" width="228" height="128" fill="none" stroke="#ffffff" strokeWidth="2.4" />
      <line x1="152" y1="32" x2="152" y2="160" stroke="#ffffff" strokeWidth="2.2" />
      <circle cx="152" cy="96" r="22" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <circle cx="152" cy="96" r="2.8" fill="#ffffff" />
      {/* Left penalty box, goal area, D-arc & goal */}
      <rect x="38" y="58" width="36" height="76" fill="none" stroke="#ffffff" strokeWidth="2" />
      <rect x="38" y="76" width="14" height="40" fill="none" stroke="#ffffff" strokeWidth="2" />
      <circle cx="63" cy="96" r="2" fill="#ffffff" />
      <path d="M 74 80 A 18 18 0 0 1 74 112" fill="none" stroke="#ffffff" strokeWidth="2" />
      <rect x="30" y="83" width="8" height="26" fill="none" stroke="#ffffff" strokeWidth="2" />
      {/* Right penalty box, goal area, D-arc & goal */}
      <rect x="230" y="58" width="36" height="76" fill="none" stroke="#ffffff" strokeWidth="2" />
      <rect x="252" y="76" width="14" height="40" fill="none" stroke="#ffffff" strokeWidth="2" />
      <circle cx="241" cy="96" r="2" fill="#ffffff" />
      <path d="M 230 80 A 18 18 0 0 0 230 112" fill="none" stroke="#ffffff" strokeWidth="2" />
      <rect x="266" y="83" width="8" height="26" fill="none" stroke="#ffffff" strokeWidth="2" />
      {/* Four corner arcs */}
      <path d="M 38 40 A 8 8 0 0 0 46 32" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <path d="M 258 32 A 8 8 0 0 0 266 40" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <path d="M 46 160 A 8 8 0 0 0 38 152" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <path d="M 266 152 A 8 8 0 0 0 258 160" fill="none" stroke="#ffffff" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'flag': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={144} />
      {/* Corner chalk lines around pole base */}
      <path d="M 52 192 L 92 154 L 284 154" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M 78 168 A 28 14 0 0 0 124 154" fill="none" stroke="#ffffff" strokeWidth="2.4" />
      <GroundShadow cx={92} cy={158} rx={18} ry={5} opacity={0.22} />

      {/* Breeze swirls */}
      <path d="M 234 52 Q 256 46 274 54" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-wave" />
      <path d="M 228 78 Q 252 72 268 80" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-wave-delay" />

      {/* Rippling quartered soccer flag on white pole */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 94 34 C 132 24 166 46 218 34 L 214 96 C 166 108 132 86 94 96 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Golden quartered panels */}
        <path d="M 94 34 C 118 28 138 35 156 38 L 155 68 C 136 65 118 58 94 65 Z" fill="#fbbf24" />
        <path d="M 155 68 C 176 71 194 70 216 65 L 214 96 C 192 101 174 102 154 98 Z" fill="#fbbf24" />
        <path
          d="M 94 34 C 132 24 166 46 218 34 L 214 96 C 166 108 132 86 94 96 Z"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Flagpole planted in turf */}
      <rect x="88" y="26" width="7" height="130" rx="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="91.5" cy="24" r="5.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'goalpost': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PitchTurf y={148} lineY={156} />
      {/* Muted crossbar & side net so the VERTICAL upright post is unmistakable */}
      <GoalNetGrid x={98} y={48} w={162} h={106} step={13} stroke="#cbd5e1" opacity={0.55} />
      <line x1="94" y1="46" x2="264" y2="46" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
      <line x1="262" y1="46" x2="262" y2="154" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />

      {/* Highlighted vertical goalpost upright */}
      <rect x="82" y="38" width="24" height="122" rx="12" fill="#60a5fa" opacity="0.32" />
      <rect x="88" y="42" width="12" height="114" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.8" />
      <line x1="92" y1="50" x2="92" y2="148" stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" />

      {/* Horizontal callout arrow pointing squarely at the vertical upright post */}
      <DirectionArrow x1={38} y1={98} x2={78} y2={98} color="#ef4444" width={3.6} head={8} />
      {/* Ball ricocheting off the side post */}
      <path d="M 104 82 A 18 22 0 0 1 104 120" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" fill="none" />
      <SoccerBall cx={126} cy={104} r={12.5} className="vv-box vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'net': (uid) => (
    <VocabSvgCanvas bg="#0f3d26">
      <defs>
        <clipPath id={`${uid}-net-frame`}>
          <rect x="28" y="24" width="248" height="148" rx="10" />
        </clipPath>
      </defs>
      {/* Close-up woven diamond goal mesh stretched taut with a ball bulging inside */}
      <g clipPath={`url(#${uid}-net-frame)`}>
        <rect x="28" y="24" width="248" height="148" fill="#14532d" />
        {/* Diagonal diamond mesh cords */}
        {Array.from({ length: 18 }, (_, i) => {
          const offset = -120 + i * 26
          return (
            <g key={i}>
              <line x1={offset} y1="20" x2={offset + 160} y2="180" stroke="#e2e8f0" strokeWidth="2" opacity="0.85" />
              <line x1={offset + 160} y1="20" x2={offset} y2="180" stroke="#e2e8f0" strokeWidth="2" opacity="0.85" />
            </g>
          )
        })}

        {/* Tension bulge rings + nestled ball pushing deep into the mesh */}
        <g className="vv-box vv-anim-wave">
          <circle cx="164" cy="98" r="36" fill="#0f3d26" opacity="0.45" />
          <SoccerBall cx={164} cy={98} r={24} />
          {/* Curved net cords wrapping over the front of the ball */}
          <path d="M 126 76 Q 164 92 202 76" stroke="#ffffff" strokeWidth="2.4" fill="none" />
          <path d="M 126 116 Q 164 104 202 116" stroke="#ffffff" strokeWidth="2.4" fill="none" />
          <path d="M 144 62 Q 158 98 144 134" stroke="#ffffff" strokeWidth="2.4" fill="none" />
          <path d="M 184 62 Q 170 98 184 134" stroke="#ffffff" strokeWidth="2.4" fill="none" />
        </g>
      </g>
      {/* Top & left partial goal post edge framing the mesh */}
      <path d="M 28 172 L 28 24 L 276 24" stroke="#1e2f47" strokeWidth="12.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 28 172 L 28 24 L 276 24" stroke="#ffffff" strokeWidth="7.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'penalty spot': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={68} />
      {/* Distant goal on the horizon */}
      <g opacity="0.78">
        <GoalNetGrid x={112} y={28} w={80} h={40} step={8} stroke="#dbeafe" />
        <path d="M 112 68 L 112 28 L 192 28 L 192 68" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" fill="none" />
      </g>
      {/* Perspective 18-yard box & 6-yard goal box */}
      <line x1="0" y1="68" x2="304" y2="68" stroke="#ffffff" strokeWidth="2.4" />
      <polygon points="88,68 216,68 232,90 72,90" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
      <polygon points="48,68 256,68 292,166 12,166" fill="none" stroke="#ffffff" strokeWidth="2.8" />
      <path d="M 96 166 A 64 22 0 0 0 208 166" fill="none" stroke="#ffffff" strokeWidth="2.6" />

      {/* Highlighted painted white PENALTY SPOT in the foreground */}
      <ellipse cx="152" cy="130" rx="28" ry="12" fill="none" stroke="#fde047" strokeWidth="3" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="152" cy="130" rx="15" ry="6.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Bold downward focal arrow */}
      <DirectionArrow x1={152} y1={78} x2={152} y2={114} color="#fbbf24" width={4} head={9} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'pitch (sports)': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Four stadium floodlight towers casting warm beams onto 3D isometric pitch */}
      {[
        [52, 26, 98, 78],
        [252, 26, 206, 78],
      ].map(([lx, ly, tx, ty], idx) => (
        <g key={idx}>
          <polygon
            points={`${lx},${ly} ${tx - 38},${ty + 28} ${tx + 38},${ty + 28}`}
            fill="#fef08a"
            opacity="0.14"
            className="vv-pivot vv-anim-rays"
            style={{ transformOrigin: `${lx}px ${ly}px` }}
          />
          <line x1={lx} y1={ly + 8} x2={lx} y2={ly + 62} stroke="#94a3b8" strokeWidth="3.2" />
          <rect x={lx - 11} y={ly - 4} width="22" height="12" rx="3" fill="#f8fafc" stroke="#fbbf24" strokeWidth="2" />
        </g>
      ))}

      {/* 3D Isometric turf slab + soil base */}
      <polygon points="24,112 152,168 280,112 280,122 152,178 24,122" fill="#85532c" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="152,56 280,112 152,168 24,112" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Isometric mowed turf bands */}
      {[0.18, 0.42, 0.66].map((t, idx) => {
        const t2 = t + 0.12
        const lerp = (a, b, k) => a + (b - a) * k
        const p1 = `${lerp(152, 280, t).toFixed(1)},${lerp(56, 112, t).toFixed(1)}`
        const p2 = `${lerp(152, 280, t2).toFixed(1)},${lerp(56, 112, t2).toFixed(1)}`
        const p3 = `${lerp(24, 152, t2).toFixed(1)},${lerp(112, 168, t2).toFixed(1)}`
        const p4 = `${lerp(24, 152, t).toFixed(1)},${lerp(112, 168, t).toFixed(1)}`
        return <polygon key={idx} points={`${p1} ${p2} ${p3} ${p4}`} fill="#22c55e" opacity="0.55" />
      })}

      {/* Isometric white markings */}
      <polygon points="152,64 262,112 152,160 42,112" fill="none" stroke="#ffffff" strokeWidth="2" />
      <line x1="97" y1="88" x2="207" y2="136" stroke="#ffffff" strokeWidth="1.8" />
      <ellipse cx="152" cy="112" rx="22" ry="10" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      {/* Standing 3D mini goals at both isometric ends */}
      <path d="M 84 94 L 84 82 L 106 72 L 106 84" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 198 148 L 198 136 L 220 126 L 220 138" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'cleats': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={156} rx={84} ry={9} opacity={0.12} />

      {/* Main side-profile soccer cleat showing prominent bottom studs */}
      <g>
        {/* Knitted ankle collar */}
        <path d="M 62 72 L 98 62 L 104 86 L 58 92 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Sleek royal-blue boot upper */}
        <path
          d="M 56 86 C 52 106 54 124 64 128 L 224 128 C 232 128 234 114 218 106 L 154 84 L 102 68 Z"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Dynamic speed stripes */}
        <polygon points="102,94 148,104 138,118 92,108" fill="#ffffff" />
        <polygon points="122,90 166,100 158,112 114,102" fill="#38bdf8" />
        {/* Laces */}
        {[
          [116, 74, 108, 84],
          [130, 79, 122, 89],
          [144, 84, 136, 94],
          [158, 89, 150, 99],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        ))}
        {/* Rigid soleplate */}
        <rect x="60" y="124" width="168" height="8" rx="4" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        {/* Highlighted cleats/studs protruding underneath */}
        {[72, 92, 148, 172, 194, 212].map((sx) => (
          <polygon
            key={sx}
            points={`${sx},132 ${sx + 9},132 ${sx + 7},146 ${sx + 2},146`}
            fill="#fbbf24"
            stroke="#1e2f47"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ))}
        {/* Focal highlight bracket pointing to the cleats */}
        <path d="M 68 152 L 68 158 L 224 158 L 224 152" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Inset outsole stud badge in top-right */}
      <g>
        <circle cx="244" cy="54" r="32" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
        <path d="M 232 32 C 242 28 254 32 256 46 C 258 60 254 76 244 78 C 234 76 230 60 232 46 Z" fill="#1e2f47" />
        {[
          [238, 38], [250, 38],
          [237, 48], [251, 48],
          [238, 64], [250, 64],
          [240, 72], [248, 72],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3" fill="#fbbf24" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'jersey': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-jersey-clip`}>
          <path d="M 118 30 L 186 30 L 234 56 L 218 88 L 194 76 L 194 162 L 110 162 L 110 76 L 86 88 L 70 56 Z" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={173} rx={54} ry={7} opacity={0.12} />

      {/* Classic striped #10 soccer jersey */}
      <g clipPath={`url(#${uid}-jersey-clip)`}>
        <rect x="68" y="28" width="168" height="138" fill="#285bcc" />
        <rect x="116" y="28" width="14" height="138" fill="#ffffff" opacity="0.92" />
        <rect x="145" y="28" width="14" height="138" fill="#ffffff" opacity="0.92" />
        <rect x="174" y="28" width="14" height="138" fill="#ffffff" opacity="0.92" />
        {/* Gold sleeve cuffs */}
        <line x1="68" y1="52" x2="90" y2="92" stroke="#fbbf24" strokeWidth="8" />
        <line x1="236" y1="52" x2="214" y2="92" stroke="#fbbf24" strokeWidth="8" />
      </g>

      {/* Outer tailored jersey silhouette */}
      <path
        d="M 118 30 L 186 30 L 234 56 L 218 88 L 194 76 L 194 162 L 110 162 L 110 76 L 86 88 L 70 56 Z"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Ribbed V-neck collar */}
      <polygon points="128,30 176,30 152,54" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 133 30 L 152 49 L 171 30" fill="none" stroke="#fbbf24" strokeWidth="3.2" strokeLinejoin="round" />

      {/* Club shield crest on chest */}
      <path d="M 168 62 L 182 66 L 182 76 C 182 82 175 86 175 87 C 175 86 168 82 168 76 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Number badge */}
      <rect x="128" y="92" width="48" height="44" rx="8" fill="#1e3a8a" stroke="#ffffff" strokeWidth="2" />
      <text x="152" y="123" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800">10</text>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Play and scoring (12 terms)
     ======================================================================== */

  'soccer': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Stadium bowl silhouette + pitch */}
      <path d="M 0 118 Q 152 94 304 118 L 304 134 L 0 134 Z" fill="#cbd5e1" />
      <PitchTurf y={128} />
      <ellipse cx="152" cy="154" rx="58" ry="14" fill="none" stroke="#ffffff" strokeWidth="2.2" opacity="0.85" />
      <line x1="152" y1="128" x2="152" y2="192" stroke="#ffffff" strokeWidth="2.2" opacity="0.85" />

      {/* Distant goal on right */}
      <path d="M 272 132 L 272 98 L 296 98 L 296 132" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.8" />

      {/* Left player in Blue #10 */}
      <g>
        <path d="M 78 126 L 64 162 M 94 126 L 114 150" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" />
        <rect x="56" y="159" width="14" height="6.5" rx="3" fill="#1e2f47" />
        <rect x="110" y="146" width="14" height="6.5" rx="3" transform="rotate(-22 117 149)" fill="#1e2f47" />
        <polygon points="72,110 100,110 104,128 70,128" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 72 78 L 102 78 L 106 112 L 70 112 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="88" y="100" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">10</text>
        <path d="M 72 84 L 56 98 M 102 84 L 118 94" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" />
        <circle cx="88" cy="62" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 76 59 C 77 47 99 47 100 59 Z" fill="#1e2f47" />
      </g>

      {/* Right player in Red #7 */}
      <g>
        <path d="M 208 126 L 188 152 M 224 126 L 238 162" stroke="#dfa378" strokeWidth="8" strokeLinecap="round" />
        <rect x="178" y="148" width="14" height="6.5" rx="3" transform="rotate(20 185 151)" fill="#1e2f47" />
        <rect x="232" y="159" width="14" height="6.5" rx="3" fill="#1e2f47" />
        <polygon points="202,110 230,110 232,128 198,128" fill="#1e2f47" />
        <path d="M 200 78 L 230 78 L 232 112 L 198 112 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="215" y="100" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">7</text>
        <path d="M 200 84 L 184 94 M 230 84 L 246 98" stroke="#dfa378" strokeWidth="6.8" strokeLinecap="round" />
        <circle cx="215" cy="62" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 203 59 C 204 47 226 47 227 59 Z" fill="#1e2f47" />
      </g>

      {/* Bouncing soccer ball between them */}
      <GroundShadow cx={152} cy={162} rx={18} ry={5} opacity={0.2} />
      <SoccerBall cx={152} cy={126} r={16} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'corner': () => (
    <VocabSvgCanvas bg="#15803d">
      {/* Top-down close-up of the 90-degree corner quadrant of the field */}
      <rect x="64" y="24" width="216" height="128" fill="#16a34a" />
      {[104, 176, 248].map((sx) => (
        <rect key={sx} x={sx} y="24" width="36" height="128" fill="#22c55e" opacity="0.45" />
      ))}

      {/* Highlighted golden corner quadrant */}
      <path d="M 64 152 L 64 102 A 50 50 0 0 1 114 152 Z" fill="#fde047" opacity="0.45" />
      <path d="M 64 102 A 50 50 0 0 1 114 152" fill="none" stroke="#ffffff" strokeWidth="3.8" />

      {/* Orthogonal white goal line & touchline meeting at (64, 152) */}
      <path d="M 64 24 L 64 152 L 280 152" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />

      {/* Corner flag post right at the vertex */}
      <circle cx="64" cy="152" r="7" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="64,118 92,126 64,136" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="64" y1="116" x2="64" y2="152" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

      {/* Focal indicator arrow pointing squarely to the corner */}
      <DirectionArrow x1={164} y1={62} x2={106} y2={116} color="#fbbf24" width={4.2} head={10} />
    </VocabSvgCanvas>
  ),

  'corner kick': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={122} />
      {/* Corner line + corner arc on bottom-left */}
      <path d="M 22 184 L 74 136 L 296 136" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M 62 148 A 28 12 0 0 0 102 136" fill="none" stroke="#ffffff" strokeWidth="2.2" />

      {/* Distant goal on right */}
      <g>
        <GoalNetGrid x={232} y={72} w={52} h={64} step={9} stroke="#dbeafe" />
        <path d="M 232 136 L 232 72 L 284 72 L 284 136" stroke="#ffffff" strokeWidth="4.5" strokeLinejoin="round" fill="none" />
      </g>

      {/* Corner flag at bottom-left */}
      <line x1="38" y1="92" x2="38" y2="158" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <polygon points="38,92 60,98 38,108" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Player taking the corner kick */}
      <g>
        <path d="M 66 132 L 58 158 M 78 130 L 94 146" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="64" y="96" width="22" height="28" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
        <rect x="64" y="120" width="22" height="12" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="75" cy="82" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 65 80 C 66 69 84 69 85 80 Z" fill="#1e2f47" />
      </g>

      {/* High curling corner-kick trajectory into the penalty box */}
      <path
        d="M 96 146 C 122 38 196 34 246 96"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="3.6"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={232} y1={78} x2={248} y2={98} color="#fbbf24" width={3.6} head={8} />
      <SoccerBall cx={168} cy={56} r={12.5} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'free kick': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={128} />
      {/* Goal on right */}
      <g>
        <GoalNetGrid x={226} y={56} w={58} h={74} step={10} stroke="#dbeafe" />
        <path d="M 226 130 L 226 56 L 284 56 L 284 130" stroke="#1e2f47" strokeWidth="8.8" strokeLinejoin="round" fill="none" />
        <path d="M 226 130 L 226 56 L 284 56 L 284 130" stroke="#ffffff" strokeWidth="4.8" strokeLinejoin="round" fill="none" />
      </g>

      {/* Kicker on left */}
      <g>
        <path d="M 46 132 L 38 158 M 58 130 L 74 146" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="44" y="96" width="22" height="30" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="55" cy="82" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Iconic 3-player defensive WALL jumping together */}
      <GroundShadow cx={154} cy={148} rx={36} ry={6} opacity={0.2} />
      <g className="vv-box vv-anim-bounce">
        {[132, 154, 176].map((wx) => (
          <g key={wx}>
            <line x1={wx - 4} y1="118" x2={wx - 4} y2="140" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
            <line x1={wx + 4} y1="118" x2={wx + 4} y2="140" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
            <rect x={wx - 10} y="88" width="20" height="26" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
            <rect x={wx - 9} y="110" width="18" height="10" rx="2" fill="#1e2f47" />
            <circle cx={wx} cy="76" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
          </g>
        ))}
      </g>

      {/* Banana free-kick arc curling UP and OVER the 3-man wall into the top corner */}
      <path
        d="M 78 148 C 110 38 188 26 262 72"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="3.6"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={244} y1={60} x2={264} y2={74} color="#fbbf24" width={3.6} head={8} />
      <SoccerBall cx={156} cy={46} r={12} />
    </VocabSvgCanvas>
  ),

  'goal': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={142} lineY={154} />
      <GroundShadow cx={152} cy={158} rx={104} ry={8} opacity={0.18} />

      {/* Full crisp 3D structural soccer goal */}
      <g>
        {/* Rear stanchions & base frame */}
        <polygon points="56,48 82,66 222,66 248,48" fill="#ffffff" opacity="0.45" />
        <polygon points="56,48 82,66 82,144 56,154" fill="#e2e8f0" opacity="0.55" />
        <polygon points="248,48 222,66 222,144 248,154" fill="#e2e8f0" opacity="0.55" />
        <path d="M 56 154 L 82 144 L 222 144 L 248 154" stroke="#94a3b8" strokeWidth="3.5" strokeLinejoin="round" fill="none" />
        <path d="M 56 48 L 82 66 L 82 144 M 248 48 L 222 66 L 222 144 M 82 66 L 222 66" stroke="#94a3b8" strokeWidth="3" strokeLinejoin="round" fill="none" />

        {/* Taut diamond/grid mesh */}
        <GoalNetGrid x={58} y={50} w={188} h={100} step={12} stroke="#cbd5e1" opacity={0.85} />

        {/* Bold white front goalposts & crossbar */}
        <path d="M 56 154 L 56 48 L 248 48 L 248 154" stroke="#1e2f47" strokeWidth="13.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 56 154 L 56 48 L 248 48 L 248 154" stroke="#ffffff" strokeWidth="8.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'kick': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PitchTurf y={146} />
      <GroundShadow cx={102} cy={162} rx={52} ry={8} opacity={0.18} />

      {/* Curved swing motion swoosh */}
      <path d="M 76 142 Q 120 162 166 128" fill="none" stroke="#93c5fd" strokeWidth="5" strokeLinecap="round" opacity="0.75" />

      {/* Complete dynamic soccer player kicking the ball */}
      <g>
        {/* Planted left supporting leg */}
        <path d="M 88 110 L 72 156" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 88 110 L 72 156" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 79 134 L 72 156" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 79 134 L 72 156" stroke="#285bcc" strokeWidth="10" strokeLinecap="round" />
        <line x1="74" y1="138" x2="83" y2="141" stroke="#fbbf24" strokeWidth="2.6" />
        <rect x="64" y="152" width="18" height="8" rx="3.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />

        {/* Swinging right kicking leg + cleated boot striking the ball */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '104px 108px' }}>
          <path d="M 104 108 L 126 126" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
          <path d="M 104 108 L 126 126" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
          <path d="M 126 126 L 156 118" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
          <path d="M 126 126 L 156 118" stroke="#285bcc" strokeWidth="10" strokeLinecap="round" />
          <line x1="133" y1="119" x2="136" y2="128" stroke="#fbbf24" strokeWidth="2.6" />
          <line x1="139" y1="117" x2="142" y2="126" stroke="#ffffff" strokeWidth="2.4" />
          {/* Cleated soccer boot */}
          <path
            d="M 150 112 L 176 106 C 182 106 184 116 176 120 L 152 124 Z"
            fill="#ef4444"
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="156" y1="124" x2="156" y2="128" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="170" y1="121" x2="170" y2="125" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Shorts & leaning blue jersey torso */}
        <polygon points="78,96 112,92 116,114 80,116" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 68 62 L 102 58 L 112 96 L 80 99 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 78 61 L 87 68 L 95 59" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

        {/* Outstretched balance arms */}
        <path d="M 70 68 L 46 86" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 70 68 L 46 86" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 102 64 L 128 54" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 102 64 L 128 54" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />

        {/* Head looking forward at the ball */}
        <circle cx="82" cy="42" r="13.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 69 40 C 70 26 95 26 96 40 C 89 35 76 35 69 40 Z" fill="#1e2f47" />
        <circle cx="88" cy="42" r="1.8" fill="#1e2f47" />
      </g>

      {/* Contact flash + launching soccer ball */}
      <g>
        <line x1="184" y1="100" x2="194" y2="90" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="188" y1="112" x2="200" y2="110" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="182" y1="122" x2="194" y2="130" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={194} y1={104} x2={268} y2={62} color="#285bcc" width={3.4} head={8} />
      <SoccerBall cx={228} cy={84} r={17} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'kickoff': () => (
    <VocabSvgCanvas bg="#16a34a">
      {/* Top-down center circle & halfway line at match start (00:00) */}
      {[0, 2, 4].map((i) => (
        <rect key={i} x={i * 52} y="0" width="52" height="192" fill="#15803d" opacity="0.38" />
      ))}
      <line x1="152" y1="0" x2="152" y2="192" stroke="#ffffff" strokeWidth="3.4" />
      <circle cx="152" cy="106" r="46" fill="none" stroke="#ffffff" strokeWidth="3.2" />
      <circle cx="152" cy="106" r="34" fill="none" stroke="#fde047" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

      {/* 00:00 Scoreboard start pill at top */}
      <rect x="104" y="14" width="96" height="28" rx="14" fill="#0f172a" stroke="#ffffff" strokeWidth="2.2" />
      <text x="152" y="33" textAnchor="middle" fill="#4ade80" fontSize="14.5" fontWeight="800">00:00</text>

      {/* Blue team arrayed on left half, Red team on right half */}
      {[
        [62, 68], [62, 144], [94, 106], [134, 106],
      ].map(([cx, cy], idx) => (
        <circle key={`b-${idx}`} cx={cx} cy={cy} r="9" fill="#285bcc" stroke="#ffffff" strokeWidth="2.2" />
      ))}
      {[
        [242, 68], [242, 144], [212, 86], [212, 126],
      ].map(([cx, cy], idx) => (
        <circle key={`r-${idx}`} cx={cx} cy={cy} r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="2.2" />
      ))}

      {/* First pass arrow from the center spot */}
      <DirectionArrow x1={152} y1={106} x2={106} y2={106} color="#fde047" width={3.2} head={7} />
      <SoccerBall cx={152} cy={106} r={11} />
    </VocabSvgCanvas>
  ),

  'offside': () => (
    <VocabSvgCanvas bg="#16a34a">
      {/* Shaded red offside violation zone beyond the last defender */}
      <rect x="168" y="24" width="116" height="148" fill="#ef4444" opacity="0.24" />
      <rect x="20" y="24" width="264" height="148" fill="none" stroke="#ffffff" strokeWidth="2.4" />
      <rect x="242" y="56" width="42" height="84" fill="none" stroke="#ffffff" strokeWidth="2" />
      <rect x="284" y="80" width="10" height="36" fill="#ffffff" opacity="0.9" />

      {/* Dashed glowing OFFSIDE LINE aligned with the last blue defender */}
      <line x1="168" y1="20" x2="168" y2="176" stroke="#fde047" strokeWidth="3.2" strokeDasharray="6 4" />

      {/* Raised checkered linesman flag right at the offside line */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '168px 24px' }}>
        <line x1="168" y1="26" x2="188" y2="8" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="176" y="6" width="10" height="8" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.2" />
        <rect x="186" y="6" width="10" height="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.2" />
      </g>

      {/* Teammate in red passing forward from onside */}
      <circle cx="62" cy="126" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2.2" />
      <SoccerBall cx={78} cy={120} r={7.5} />
      <path d="M 86 118 Q 152 94 206 94" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeDasharray="6 4" />
      <DirectionArrow x1={190} y1={94} x2={208} y2={94} color="#ffffff" width={2.6} head={6} />

      {/* Last two blue defenders holding the defensive line + goalkeeper */}
      <circle cx="168" cy="64" r="10" fill="#285bcc" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="168" cy="134" r="10" fill="#285bcc" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="272" cy="98" r="9.5" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Offside red attacker caught PAST the last defender + warning badge */}
      <circle cx="222" cy="94" r="11" fill="#ef4444" stroke="#fde047" strokeWidth="2.8" />
      <circle cx="236" cy="76" r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      <text x="236" y="80" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">!</text>
    </VocabSvgCanvas>
  ),

  'penalty': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={96} />
      {/* 18-yard box lines */}
      <line x1="18" y1="96" x2="286" y2="96" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="48" y1="96" x2="8" y2="192" stroke="#ffffff" strokeWidth="2.6" />
      <line x1="256" y1="96" x2="296" y2="192" stroke="#ffffff" strokeWidth="2.6" />

      {/* Front-on goal + tense crouched goalkeeper */}
      <GoalNetGrid x={76} y={30} w={152} h={66} step={11} stroke="#cbd5e1" opacity={0.8} />
      <path d="M 74 96 L 74 28 L 230 28 L 230 96" stroke="#1e2f47" strokeWidth="10.8" strokeLinejoin="round" fill="none" />
      <path d="M 74 96 L 74 28 L 230 28 L 230 96" stroke="#ffffff" strokeWidth="6.4" strokeLinejoin="round" fill="none" />

      {/* Goalkeeper ready on the line */}
      <g className="vv-box vv-anim-wave">
        <path d="M 144 80 L 138 96 M 160 80 L 166 96" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="140" y="58" width="24" height="22" rx="5" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 140 62 L 122 70 M 164 62 L 182 70" stroke="#4ade80" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="119" cy="71" r="4.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.5" />
        <circle cx="185" cy="71" r="4.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.5" />
        <circle cx="152" cy="48" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Aiming trajectory into top-left & bottom-right corners */}
      <path d="M 152 150 L 92 46" stroke="#fbbf24" strokeWidth="3" strokeDasharray="6 4" />
      <DirectionArrow x1={112} y1={80} x2={92} y2={46} color="#fbbf24" width={3} head={7} />

      {/* Highlighted penalty spot + soccer ball aimed at top corner */}
      <ellipse cx="152" cy="158" rx="28" ry="10" fill="none" stroke="#fde047" strokeWidth="2.8" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="152" cy="158" rx="17" ry="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <SoccerBall cx={152} cy={146} r={14} />
    </VocabSvgCanvas>
  ),

  'score a goal': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={146} lineY={154} />
      {/* Stadium scoreboard lighting up 1 - 0 +1 */}
      <rect x="86" y="14" width="132" height="34" rx="10" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      <text x="136" y="37" textAnchor="middle" fill="#4ade80" fontSize="19" fontWeight="800">1 - 0</text>
      <rect x="172" y="20" width="36" height="22" rx="7" fill="#fbbf24" />
      <text x="190" y="35" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">+1</text>

      <StarFourPoint cx={54} cy={38} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={40} r={8} fill="#f97316" className="vv-anim-twinkle-2" />

      {/* Goal frame on right with bulging back net */}
      <GoalNetGrid x={136} y={64} w={132} h={86} step={12} stroke="#cbd5e1" opacity={0.8} />
      <path d="M 134 152 L 134 62 L 268 62 L 268 152" stroke="#1e2f47" strokeWidth="11.4" strokeLinejoin="round" fill="none" />
      <path d="M 134 152 L 134 62 L 268 62 L 268 152" stroke="#ffffff" strokeWidth="7" strokeLinejoin="round" fill="none" />

      {/* Ball blasting across the goal line deep into the net! */}
      <g className="vv-box vv-anim-slide-right">
        <polygon points="48,118 196,94 196,118" fill="#fbbf24" opacity="0.48" />
        <line x1="56" y1="116" x2="188" y2="106" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        <StarFourPoint cx={216} cy={104} r={24} fill="#fde047" />
        <SoccerBall cx={208} cy={106} r={15} />
      </g>
    </VocabSvgCanvas>
  ),

  'tackle': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={132} />
      <GroundShadow cx={154} cy={160} rx={86} ry={8} opacity={0.18} />

      {/* Complete dribbling red opponent on the right */}
      <g>
        <path d="M 218 112 L 204 146" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 218 112 L 204 146" stroke="#dfa378" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 210 130 L 204 146" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 210 130 L 204 146" stroke="#ef4444" strokeWidth="9" strokeLinecap="round" />
        <rect x="194" y="143" width="16" height="7" rx="3" fill="#1e2f47" />
        <path d="M 238 112 L 252 146" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 238 112 L 252 146" stroke="#dfa378" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 245 130 L 252 146" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 245 130 L 252 146" stroke="#ef4444" strokeWidth="9" strokeLinecap="round" />
        <rect x="246" y="143" width="16" height="7" rx="3" fill="#1e2f47" />
        <polygon points="212,94 244,94 248,114 210,114" fill="#1e2f47" />
        <path d="M 210 60 L 244 62 L 244 96 L 212 96 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 212 66 L 196 84" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M 212 66 L 196 84" stroke="#dfa378" strokeWidth="7" strokeLinecap="round" />
        <path d="M 242 68 L 260 82" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M 242 68 L 260 82" stroke="#dfa378" strokeWidth="7" strokeLinecap="round" />
        <circle cx="226" cy="44" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 214 42 C 215 29 237 29 238 42 Z" fill="#1e2f47" />
        <circle cx="221" cy="45" r="1.7" fill="#1e2f47" />
      </g>

      {/* Blue defender executing clean low sliding tackle across the turf */}
      <g className="vv-box vv-anim-slide-right">
        {/* Turf spray & grass blades */}
        <path d="M 48 150 Q 34 138 26 144 M 62 154 Q 46 140 38 146" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Trailing bent leg */}
        <path d="M 96 136 L 128 150 L 112 156" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 96 136 L 128 150 L 112 156" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Extended tackling leg + cleat hooking ball */}
        <path d="M 104 132 L 164 142" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 104 132 L 164 142" stroke="#fbd3b4" strokeWidth="10" strokeLinecap="round" />
        <path d="M 134 137 L 164 142" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 134 137 L 164 142" stroke="#285bcc" strokeWidth="10.5" strokeLinecap="round" />
        <rect x="160" y="132" width="16" height="9" rx="3.5" transform="rotate(-18 168 136)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        {/* Sliding torso & head */}
        <polygon points="88,118 112,124 106,144 82,138" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 52 104 L 92 116 L 84 140 L 46 126 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 58 124 L 44 146" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 58 124 L 44 146" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="48" cy="92" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 36 90 C 37 77 59 77 60 90 Z" fill="#1e2f47" />
      </g>

      {/* Dispossessed soccer ball */}
      <SoccerBall cx={184} cy={142} r={13.5} />
    </VocabSvgCanvas>
  ),

  'throw-in': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={136} />
      {/* Outer sideline track on left + bold white touchline */}
      <polygon points="0,136 116,136 96,192 0,192" fill="#15803d" />
      <line x1="118" y1="136" x2="98" y2="192" stroke="#ffffff" strokeWidth="5" />

      <GroundShadow cx={78} cy={168} rx={30} ry={6.5} opacity={0.22} />

      {/* Player with BOTH feet planted behind touchline throwing ball overhead with BOTH hands */}
      <g>
        <path d="M 68 126 L 64 164 M 84 126 L 88 164" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 66 144 L 64 164 M 86 144 L 88 164" stroke="#285bcc" strokeWidth="9" strokeLinecap="round" />
        <rect x="58" y="161" width="15" height="7" rx="3" fill="#1e2f47" />
        <rect x="82" y="161" width="15" height="7" rx="3" fill="#1e2f47" />

        {/* Arched torso */}
        <rect x="64" y="108" width="26" height="20" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 62 72 L 90 74 L 90 110 L 64 110 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="80" cy="56" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 68 53 C 69 41 91 41 92 53 Z" fill="#1e2f47" />

        {/* Both arms swinging overhead gripping the ball */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '76px 74px' }}>
          <path d="M 70 74 L 54 44 L 68 28" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 82 74 L 70 44 L 78 28" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <SoccerBall cx={74} cy={24} r={12.5} />
        </g>
      </g>

      {/* High parabolic throw-in arc onto the pitch */}
      <path
        d="M 96 26 C 158 14 212 48 246 122"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="3.4"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={234} y1={98} x2={248} y2={126} color="#fbbf24" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Match time and results (7 terms)
     ======================================================================== */

  'tie (sports result) / draw (sports result) (often UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} opacity={0.12} />

      {/* Equal stadium scoreboard: Blue 2 = 2 Red */}
      <rect x="34" y="24" width="236" height="94" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="34" y="24" width="236" height="22" rx="16" fill="#1e2f47" />
      <rect x="34" y="34" width="236" height="12" fill="#1e2f47" />
      <circle cx="152" cy="35" r="4" fill="#fbbf24" />

      {/* Blue team crest + score 2 */}
      <path d="M 54 58 L 78 64 L 78 82 C 78 92 66 98 66 100 C 66 98 54 92 54 82 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <text x="108" y="92" textAnchor="middle" fill="#1e2f47" fontSize="34" fontWeight="800">2</text>

      {/* Center golden '=' badge */}
      <circle cx="152" cy="80" r="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <line x1="144" y1="76" x2="160" y2="76" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="144" y1="84" x2="160" y2="84" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />

      {/* Red team score 2 + crest */}
      <text x="196" y="92" textAnchor="middle" fill="#1e2f47" fontSize="34" fontWeight="800">2</text>
      <path d="M 226 58 L 250 64 L 250 82 C 250 92 238 98 238 100 C 238 98 226 92 226 82 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />

      {/* Level horizontal equilibrium balance bar underneath */}
      <polygon points="152,150 140,170 164,170" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="62" y="144" width="180" height="8" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="74" y="128" width="28" height="16" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="202" y="128" width="28" height="16" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'final whistle': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={124} cy={166} rx={64} ry={8} opacity={0.12} />

      {/* 90:00 + Checkered end-of-match badge in upper-right */}
      <g>
        <rect x="174" y="22" width="106" height="36" rx="12" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
        <text x="214" y="45" textAnchor="middle" fill="#fbbf24" fontSize="16" fontWeight="800">90:00</text>
        {/* Mini checkered flag */}
        <rect x="250" y="30" width="8" height="8" fill="#ffffff" />
        <rect x="258" y="30" width="8" height="8" fill="#475569" />
        <rect x="250" y="38" width="8" height="8" fill="#475569" />
        <rect x="258" y="38" width="8" height="8" fill="#ffffff" />
      </g>

      {/* Lanyard cord */}
      <path d="M 24 148 Q 52 158 68 122" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="72" cy="116" r="8" fill="none" stroke="#64748b" strokeWidth="3.5" />

      {/* Gleaming silver referee whistle angled upward */}
      <g transform="rotate(-18 124 108)">
        <path
          d="M 108 82 L 176 88 L 176 106 L 138 112 Z"
          fill={`url(#${uid}-metal)`}
          stroke="#1e2f47"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="104" cy="108" r="28" fill={`url(#${uid}-metal)`} stroke="#1e2f47" strokeWidth="2.8" />
        <circle cx="104" cy="108" r="13" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <rect x="122" y="78" width="14" height="8" rx="2" fill="#0f172a" />
      </g>

      {/* Three distinct loud sonic blasts (pip-pip-peeeep!) */}
      <circle cx="204" cy="84" r="18" fill="none" stroke="#3b82f6" strokeWidth="2.8" className="vv-box vv-anim-pulse-ring" />
      <path d="M 196 68 A 22 22 0 0 1 214 98" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 210 60 A 34 34 0 0 1 232 106" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 224 52 A 46 46 0 0 1 250 114" stroke="#60a5fa" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'full time': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} opacity={0.11} />

      {/* Left: Full 360-degree completed match clock dial */}
      <AnalogClockDial
        cx={90}
        cy={102}
        r={50}
        hourAngle={0}
        minuteAngle={0}
        rimColor="#16a34a"
        sectorStart={0}
        sectorEnd={359.8}
        sectorFill="rgba(22, 163, 74, 0.24)"
      />
      {/* Completed checkmark pill above dial */}
      <circle cx="128" cy="62" r="13" fill="#16a34a" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M 122 62 L 127 67 L 135 57" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Right: Final 90:00 match result scoreboard */}
      <rect x="158" y="44" width="122" height="114" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="158" y="44" width="122" height="32" rx="14" fill="#16a34a" />
      <rect x="158" y="60" width="122" height="16" fill="#16a34a" />
      <text x="219" y="65" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">90:00</text>

      <circle cx="182" cy="108" r="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <text x="219" y="115" textAnchor="middle" fill="#1e2f47" fontSize="24" fontWeight="800">2 - 1</text>
      <circle cx="256" cy="108" r="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />

      {/* Progress bar 100% full */}
      <rect x="174" y="136" width="90" height="9" rx="4.5" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
      <rect x="174" y="136" width="90" height="9" rx="4.5" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'halftime / half time': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} opacity={0.11} />

      {/* Left: Match clock with EXACT right half (0..180 deg) filled + 45:00 */}
      <rect x="60" y="18" width="64" height="24" rx="12" fill="#285bcc" />
      <text x="92" y="34" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800">45:00</text>
      <AnalogClockDial
        cx={92}
        cy={106}
        r={50}
        hourAngle={0}
        minuteAngle={180}
        rimColor="#285bcc"
        sectorStart={0}
        sectorEnd={180}
        sectorFill="rgba(59, 130, 246, 0.30)"
      />

      {/* Right: Locker-room / bench refreshment vignette (water bottle + orange wedges) */}
      <rect x="160" y="138" width="124" height="12" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Squeeze sports water bottle */}
      <g>
        <rect x="176" y="76" width="32" height="62" rx="8" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="176" y="96" width="32" height="14" fill="#ffffff" opacity="0.85" />
        <rect x="182" y="66" width="20" height="10" rx="3" fill="#1e2f47" />
        <rect x="188" y="58" width="8" height="8" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="218" cy="76" r="3.5" fill="#38bdf8" className="vv-anim-drip" />
      </g>
      {/* Two fresh halftime orange slices */}
      <g>
        <path d="M 222 138 A 22 22 0 0 1 266 138 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 227 135 A 17 17 0 0 1 261 135 Z" fill="#fbbf24" />
        <line x1="244" y1="135" x2="244" y2="119" stroke="#fef3c7" strokeWidth="1.6" />
        <line x1="244" y1="135" x2="232" y2="124" stroke="#fef3c7" strokeWidth="1.6" />
        <line x1="244" y1="135" x2="256" y2="124" stroke="#fef3c7" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'injury time': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={136} />
      <GroundShadow cx={124} cy={166} rx={78} ry={8} opacity={0.16} />

      {/* Match clock 90:00 + glowing '+4' added injury minutes badge */}
      <g>
        <rect x="152" y="20" width="128" height="44" rx="12" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
        <text x="194" y="48" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">90:00</text>
        <rect x="234" y="26" width="38" height="32" rx="8" fill="#ef4444" />
        <text x="253" y="48" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">+4</text>
      </g>

      {/* Seated player on grass holding bandaged knee */}
      <g>
        {/* Stretched leg with white bandage on knee */}
        <path d="M 74 146 L 128 152" stroke="#fbd3b4" strokeWidth="10" strokeLinecap="round" />
        <rect x="94" y="142" width="14" height="14" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
        <rect x="124" y="144" width="14" height="9" rx="3" fill="#1e2f47" />
        {/* Seated torso & head */}
        <rect x="52" y="132" width="26" height="18" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 48 96 L 76 100 L 76 136 L 50 136 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 72 106 L 98 142" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <circle cx="64" cy="80" r="12.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 52 77 C 53 64 75 64 76 77 Z" fill="#1e2f47" />
      </g>

      {/* Medical first-aid kit with pulsing red '+' cross */}
      <g>
        <path d="M 184 106 L 184 98 L 212 98 L 212 106" fill="none" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="164" y="106" width="68" height="48" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        <g className="vv-box vv-anim-heartbeat">
          <rect x="193" y="116" width="10" height="28" rx="2.5" fill="#ef4444" />
          <rect x="184" y="125" width="28" height="10" rx="2.5" fill="#ef4444" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'lose': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={138} />

      {/* Scoreboard showing Blue 0 - 3 Red (defeat) */}
      <rect x="74" y="18" width="156" height="44" rx="12" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="96" cy="40" r="9" fill="#285bcc" />
      <text x="122" y="47" textAnchor="middle" fill="#94a3b8" fontSize="22" fontWeight="800">0</text>
      <text x="152" y="46" textAnchor="middle" fill="#64748b" fontSize="18" fontWeight="800">-</text>
      <text x="182" y="47" textAnchor="middle" fill="#4ade80" fontSize="22" fontWeight="800">3</text>
      <circle cx="208" cy="40" r="9" fill="#ef4444" />

      {/* Downward defeat indicator arrow beside Blue */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={52} y1={28} x2={52} y2={56} color="#ef4444" width={3.6} head={8} />
      </g>

      <GroundShadow cx={142} cy={164} rx={48} ry={8} opacity={0.2} />

      {/* Dejected blue player slumped on one knee with head bowed */}
      <g>
        {/* Kneeling legs */}
        <path d="M 118 140 L 96 158 L 122 158" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 118 140 L 96 158 L 122 158" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 138 138 L 160 158" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 138 138 L 160 158" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
        <rect x="154" y="155" width="16" height="7" rx="3" fill="#1e2f47" />
        {/* Slumped blue jersey & bowed head */}
        <rect x="112" y="126" width="32" height="18" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 112 94 C 122 86 146 90 152 104 L 142 130 L 112 128 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Hand covering face */}
        <path d="M 142 104 L 154 96" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 142 104 L 154 96" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="154" cy="86" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 142 82 C 145 69 166 71 167 84 Z" fill="#1e2f47" />
        {/* Sweat/tear drop */}
        <circle cx="174" cy="92" r="3" fill="#38bdf8" className="vv-anim-drip" />
      </g>

      <SoccerBall cx={224} cy={154} r={12} />
    </VocabSvgCanvas>
  ),

  'stoppage time': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Referee stopwatch with pause badge */}
      <g>
        <rect x="48" y="48" width="12" height="8" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="54" cy="44" r="6" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        <AnalogClockDial
          cx={54}
          cy={94}
          r={34}
          hourAngle={0}
          minuteAngle={60}
          secondAngle={120}
          animateSecond
          rimColor="#1e2f47"
        />
        {/* Pause '||' icon pill */}
        <circle cx="80" cy="120" r="12" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <line x1="77" y1="115" x2="77" y2="125" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="83" y1="115" x2="83" y2="125" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Right/Center: Fourth official holding up the black LED board displaying glowing '+5' */}
      <g>
        {/* Two hands gripping side handles to hold board aloft */}
        <polygon points="114,192 109,122 123,122 129,192" fill="#1e2f47" />
        <polygon points="254,192 259,122 245,122 239,192" fill="#1e2f47" />
        <circle cx="114" cy="116" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="254" cy="116" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />

        {/* Electronic dot-matrix board */}
        <rect x="114" y="24" width="140" height="104" rx="14" fill="#0f172a" stroke="#1e2f47" strokeWidth="3" />
        <rect x="124" y="34" width="120" height="84" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1.8" />
        <g className="vv-box vv-anim-rays">
          <text x="184" y="94" textAnchor="middle" fill="#4ade80" fontSize="50" fontWeight="800">+5</text>
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Cards and discipline (5 terms)
     ======================================================================== */

  'be booked': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <clipPath id={`${uid}-book-ref`}>
          <rect x="52" y="76" width="44" height="48" rx="6" />
        </clipPath>
      </defs>
      <PitchTurf y={142} />
      <GroundShadow cx={74} cy={166} rx={32} ry={6.5} opacity={0.18} />
      <GroundShadow cx={216} cy={166} rx={32} ry={6.5} opacity={0.18} />

      {/* Left: Referee holding up yellow card AND writing player's number in pocket book */}
      <g>
        <path d="M 64 124 L 60 162 M 84 124 L 88 162" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
        <g clipPath={`url(#${uid}-book-ref)`}>
          <rect x="52" y="76" width="44" height="48" fill="#ffffff" />
          {[56, 70, 84].map((sx) => (
            <rect key={sx} x={sx} y="76" width="7" height="48" fill="#1e2f47" />
          ))}
        </g>
        <rect x="52" y="76" width="44" height="48" rx="6" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="74" cy="56" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 61 53 C 62 39 86 39 87 53 Z" fill="#1e2f47" />

        {/* Arm raising bright yellow card */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '94px 82px' }}>
          <path d="M 94 82 L 122 50" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
          <rect x="116" y="20" width="22" height="32" rx="3.5" fill="#facc15" stroke="#1e2f47" strokeWidth="2.2" />
        </g>

        {/* Other hand holding open booking notebook + pen */}
        <rect x="102" y="92" width="38" height="28" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="121" y1="92" x2="121" y2="120" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="130" y="111" textAnchor="middle" fill="#1e2f47" fontSize="12" fontWeight="800">6</text>
        <line x1="94" y1="102" x2="114" y2="108" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Right: Player #6 holding hands up apologetically while being booked */}
      <g>
        <path d="M 206 124 L 202 162 M 226 124 L 230 162" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="196" y="159" width="14" height="6.5" rx="3" fill="#1e2f47" />
        <rect x="224" y="159" width="14" height="6.5" rx="3" fill="#1e2f47" />
        <rect x="196" y="76" width="40" height="46" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="216" y="106" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">6</text>
        {/* Hands raised */}
        <path d="M 196 86 L 178 72 M 236 86 L 252 72" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="216" cy="56" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 203 53 C 204 39 228 39 229 53 Z" fill="#85532c" />
      </g>
    </VocabSvgCanvas>
  ),

  'be sent off': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <clipPath id={`${uid}-send-ref`}>
          <rect x="44" y="76" width="44" height="48" rx="6" />
        </clipPath>
      </defs>
      <PitchTurf y={142} />
      <GroundShadow cx={66} cy={166} rx={30} ry={6.5} opacity={0.18} />
      <GroundShadow cx={232} cy={166} rx={30} ry={6.5} opacity={0.18} />

      {/* Left: Referee holding RED card up and pointing arm straight off the pitch */}
      <g>
        <path d="M 56 124 L 52 162 M 76 124 L 80 162" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
        <g clipPath={`url(#${uid}-send-ref)`}>
          <rect x="44" y="76" width="44" height="48" fill="#ffffff" />
          {[48, 62, 76].map((sx) => (
            <rect key={sx} x={sx} y="76" width="7" height="48" fill="#1e2f47" />
          ))}
        </g>
        <rect x="44" y="76" width="44" height="48" rx="6" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="66" cy="56" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 53 53 C 54 39 78 39 79 53 Z" fill="#1e2f47" />

        {/* Left hand holding vivid RED card high */}
        <path d="M 46 82 L 34 50" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="22" y="18" width="24" height="34" rx="3.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />

        {/* Right arm extended straight horizontally ordering player off */}
        <path d="M 88 82 L 138 82" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
      </g>

      {/* Bold animated red ejection arrow pointing right */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={148} y1={82} x2={198} y2={82} color="#ef4444" width={4.2} head={10} />
      </g>

      {/* Right: Offending player #4 ordered off */}
      <g>
        <path d="M 222 124 L 218 162 M 242 124 L 246 162" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="212" y="78" width="40" height="46" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="232" y="108" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">4</text>
        <circle cx="234" cy="58" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 221 55 C 222 41 246 41 247 55 Z" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'booked': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={170} rx={48} ry={7} opacity={0.12} />

      {/* Left: Cautioned player #6 carrying an active yellow-card caution status */}
      <circle cx="96" cy="102" r="56" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="6 4" />
      <g>
        <path d="M 64 116 C 64 98 128 98 128 116 L 132 156 L 60 156 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <text x="96" y="142" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">6</text>
        <circle cx="96" cy="78" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 78 74 C 79 54 113 54 114 74 C 106 67 86 67 78 74 Z" fill="#85532c" />
        <circle cx="90" cy="78" r="1.8" fill="#1e2f47" />
        <circle cx="102" cy="78" r="1.8" fill="#1e2f47" />
        <line x1="91" y1="87" x2="101" y2="87" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Floating yellow caution card + '!' badge beside player */}
      <g className="vv-box vv-anim-float">
        <rect x="128" y="34" width="24" height="34" rx="4" fill="#facc15" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="152" cy="34" r="9.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
        <text x="152" y="38" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">!</text>
      </g>

      {/* Right: Open referee logbook showing '#6' officially recorded with yellow swatch */}
      <g>
        <rect x="174" y="38" width="106" height="118" rx="10" fill="#1e2f47" />
        <rect x="180" y="44" width="94" height="106" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
        <line x1="192" y1="68" x2="262" y2="68" stroke="#e2e8f0" strokeWidth="2" />
        {/* Highlighted logged row for #6 */}
        <rect x="188" y="78" width="78" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
        <rect x="195" y="83" width="13" height="18" rx="2.5" fill="#facc15" stroke="#1e2f47" strokeWidth="1.6" />
        <text x="226" y="97" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">#6</text>
        <path d="M 246 92 L 251 97 L 259 87" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="192" y1="120" x2="262" y2="120" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="192" y1="134" x2="244" y2="134" stroke="#e2e8f0" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'red card': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Radiant crimson warning rays behind hero red card */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 72px' }}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i * Math.PI * 2) / 10
          const x1 = 152 + Math.cos(a) * 52
          const y1 = 72 + Math.sin(a) * 52
          const x2 = 152 + Math.cos(a) * 68
          const y2 = 72 + Math.sin(a) * 68
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#fca5a5"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )
        })}
      </g>

      {/* Bold crimson red card held straight aloft */}
      <g>
        {/* Drop shadow */}
        <rect x="120" y="24" width="70" height="98" rx="8" fill="#0f172a" opacity="0.12" />
        {/* Vivid red card */}
        <rect x="116" y="20" width="72" height="98" rx="8" fill="#ef4444" stroke="#1e2f47" strokeWidth="3" />
        <rect x="123" y="27" width="58" height="84" rx="4" fill="none" stroke="#fca5a5" strokeWidth="1.6" opacity="0.7" />
        {/* Glossy diagonal highlight */}
        <polygon points="124,26 146,26 124,66" fill="#ffffff" opacity="0.24" />

        {/* Referee's hand & striped sleeve cuff gripping card from below */}
        <path d="M 136 114 C 132 114 130 128 138 136 L 166 136 C 174 128 172 114 166 114 Z" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Thumb overlapping front bottom of card */}
        <rect x="134" y="102" width="22" height="12" rx="6" transform="rotate(-14 145 108)" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Official black cuff */}
        <rect x="134" y="136" width="36" height="56" rx="4" fill="#1e2f47" />
        <rect x="134" y="136" width="36" height="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'sent off': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <PitchTurf y={136} />
      {/* Stadium concrete wall + dark exit tunnel on the right */}
      <polygon points="174,136 304,136 304,192 154,192" fill="#cbd5e1" />
      <line x1="174" y1="136" x2="154" y2="192" stroke="#ffffff" strokeWidth="4.5" />
      <rect x="184" y="28" width="120" height="120" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Dark arched stadium tunnel entrance */}
      <path d="M 210 148 L 210 78 A 32 32 0 0 1 274 78 L 274 148 Z" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 222 148 L 222 86 A 20 20 0 0 1 262 86 L 262 148 Z" fill="#020617" />

      {/* Top-left badge: Red card 'X' + 10 vs 11 indicator */}
      <rect x="22" y="20" width="92" height="34" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="30" y="26" width="15" height="22" rx="2.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <text x="78" y="42" textAnchor="middle" fill="#1e2f47" fontSize="14" fontWeight="800">10 / 11</text>

      <GroundShadow cx={126} cy={166} rx={32} ry={6.5} opacity={0.2} />

      {/* Ejected player #4 walking alone head-bowed toward the dark exit tunnel */}
      <g>
        <path d="M 118 124 L 108 162 M 134 124 L 144 162" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 113 144 L 108 162 M 139 144 L 144 162" stroke="#285bcc" strokeWidth="9" strokeLinecap="round" />
        <rect x="102" y="159" width="14" height="6.5" rx="3" fill="#1e2f47" />
        <rect x="138" y="159" width="14" height="6.5" rx="3" fill="#1e2f47" />

        {/* Back of #4 jersey */}
        <rect x="110" y="110" width="32" height="18" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 106 74 L 146 74 L 144 112 L 108 112 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="126" y="100" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">4</text>
        {/* Bowed head */}
        <circle cx="130" cy="58" r="12.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 118 58 C 118 43 142 43 142 58 Z" fill="#1e2f47" />
      </g>

      {/* Footstep arrow into the tunnel */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={162} y1={124} x2={202} y2={124} color="#ef4444" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
