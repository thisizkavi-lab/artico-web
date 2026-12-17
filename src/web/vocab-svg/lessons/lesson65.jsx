import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {Theater65Context,theater65Terms} from './Theater65Context'
import {theater65Motion} from './theater65Motion'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VV_PALETTE,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 65: Movies and plays (57 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

function CinemaSprocketFrame({ uid, screenBg = '#0f1d3a', children }) {
  const clipId = `${uid}-cframe`
  return (
    <g>
      <GroundShadow cx={152} cy={176} rx={118} ry={7} />
      <rect x="24" y="16" width="256" height="156" rx="14" fill="#1e2f47" {...ST} />
      {/* Top & bottom sprocket perforations */}
      {Array.from({ length: 11 }, (_, i) => {
        const sx = 38 + i * 22
        return (
          <g key={i}>
            <rect x={sx} y="21" width="10" height="6" rx="1.8" fill="#e2e8f0" />
            <rect x={sx} y="160" width="10" height="6" rx="1.8" fill="#e2e8f0" />
          </g>
        )
      })}
      <defs>
        <clipPath id={clipId}>
          <rect x="32" y="32" width="240" height="124" rx="6" />
        </clipPath>
      </defs>
      <rect x="32" y="32" width="240" height="124" rx="6" fill={screenBg} />
      <g clipPath={`url(#${clipId})`}>{children}</g>
      <rect x="32" y="32" width="240" height="124" rx="6" fill="none" stroke="#334155" strokeWidth="1.6" />
    </g>
  )
}

function MusicNote({ x, y, color = '#ec4899', beamed = false, className = '' }) {
  if (beamed) {
    return (
      <g className={className ? `vv-box ${className}` : undefined}>
        <ellipse cx={x} cy={y} rx="5" ry="3.8" transform={`rotate(-18 ${x} ${y})`} fill={color} {...ST_THIN} />
        <ellipse cx={x + 14} cy={y - 3} rx="5" ry="3.8" transform={`rotate(-18 ${x + 14} ${y - 3})`} fill={color} {...ST_THIN} />
        <path d={`M ${x + 4} ${y - 1} L ${x + 4} ${y - 18} L ${x + 18} ${y - 21} L ${x + 18} ${y - 4}`} fill="none" {...ST_THIN} strokeWidth="2.1" />
      </g>
    )
  }
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <ellipse cx={x} cy={y} rx="5.2" ry="4" transform={`rotate(-18 ${x} ${y})`} fill={color} {...ST_THIN} />
      <path d={`M ${x + 4.2} ${y - 1} L ${x + 4.2} ${y - 18} Q ${x + 13} ${y - 14} ${x + 11} ${y - 7}`} fill="none" {...ST_THIN} strokeWidth="2.1" />
    </g>
  )
}

function StageTopValance({ color = '#b91c1c', trim = '#fbbf24' }) {
  return (
    <g>
      <path
        d="M 18 14 L 286 14 L 286 32 Q 264 44 242 30 Q 220 44 198 30 Q 175 44 152 30 Q 129 44 106 30 Q 84 44 62 30 Q 40 44 18 32 Z"
        fill={color}
        {...ST}
      />
      <path
        d="M 20 31 Q 40 42 62 29 Q 84 42 106 29 Q 129 42 152 29 Q 175 42 198 29 Q 220 42 242 29 Q 264 42 284 31"
        fill="none"
        stroke={trim}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Kinds of movies and shows (16 terms)
     ======================================================================== */

  'action movie': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <CinemaSprocketFrame uid={uid} screenBg="#0f1d3a">
        {/* Night skyline silhouette */}
        <path
          d="M 32 156 L 32 114 L 54 114 L 54 96 L 78 96 L 78 122 L 102 122 L 102 88 L 128 88 L 128 128 L 222 128 L 222 92 L 250 92 L 250 112 L 272 112 L 272 156 Z"
          fill="#1e293b"
        />
        {/* Fiery cinema explosion */}
        <g className="vv-box vv-anim-flame">
          <path
            d="M 160 154 L 148 122 L 166 126 L 162 94 L 184 108 L 198 76 L 212 106 L 236 90 L 228 122 L 248 126 L 232 154 Z"
            fill="#f97316"
            stroke="#c2410c"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 172 154 L 166 130 L 180 132 L 182 106 L 198 118 L 210 98 L 216 122 L 230 120 L 220 154 Z"
            fill="#fbbf24"
          />
          <circle cx="198" cy="138" r="14" fill="#fef08a" />
        </g>
        {/* Concrete stunt ramp */}
        <path d="M 32 156 L 112 122 L 112 156 Z" fill="#475569" {...ST} />
        <line x1="44" y1="151" x2="106" y2="125" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="6 5" />
        {/* Speed lines */}
        <line x1="56" y1="92" x2="94" y2="78" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        <line x1="64" y1="104" x2="100" y2="90" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        {/* Leaping crimson sports car */}
        <g className="vv-box vv-anim-float">
          <g transform="translate(136 82) rotate(-20)">
            <path
              d="M -34 10 L -24 -4 L 4 -6 L 20 4 L 36 6 Q 40 10 38 16 L -34 16 Z"
              fill="#ef4444"
              {...ST}
            />
            <path d="M -19 -2 L 2 -4 L 14 4 L -22 4 Z" fill="#bae6fd" {...ST_THIN} />
            <circle cx="-18" cy="16" r="7.5" fill="#1e2f47" stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="20" cy="16" r="7.5" fill="#1e2f47" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M 35 9 L 44 7" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      </CinemaSprocketFrame>
    </VocabSvgCanvas>
  ),

  ballet: (uid) => (
    <VocabSvgCanvas bg="#1e1b4b">
      <defs>
        <linearGradient id={`${uid}-bspot`} x1="152" y1="12" x2="152" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fdf4ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Stage floor & spotlight cone */}
      <rect x="0" y="150" width="304" height="42" fill="#3b1d5e" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#7e22ce" strokeWidth="2" />
      <polygon points="122,0 182,0 232,164 72,164" fill={`url(#${uid}-bspot)`} />
      <ellipse cx="152" cy="162" rx="68" ry="11" fill="#fdf2f8" opacity="0.22" />

      <StarFourPoint cx={86} cy={56} r={7} fill="#fde68a" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={68} r={6} fill="#fbcfe8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={104} cy={118} r={5} fill="#fde68a" className="vv-anim-twinkle-3" />

      {/* Graceful ballerina en pointe */}
      <g className="vv-box vv-anim-float">
        {/* High bun & crown */}
        <circle cx="152" cy="36" r="6" fill="#451a03" {...ST_THIN} />
        <path d="M 145 41 L 152 35 L 159 41" fill="#fde047" {...ST_THIN} />
        {/* Fifth-position arms */}
        <path d="M 144 68 C 122 52 128 28 148 26" fill="none" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 144 68 C 122 52 128 28 148 26" fill="none" {...ST_THIN} />
        <path d="M 160 68 C 182 52 176 28 156 26" fill="none" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 160 68 C 182 52 176 28 156 26" fill="none" {...ST_THIN} />
        {/* Head & neck */}
        <circle cx="152" cy="50" r="10" fill="#fbd3b4" {...ST} />
        <path d="M 142 48 Q 152 40 162 48" fill="#451a03" />
        <path d="M 148 52 Q 152 55 156 52" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
        {/* Legs en pointe & passe */}
        <path d="M 156 106 L 180 120 L 158 132" fill="none" stroke="#fce7f3" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 156 106 L 180 120 L 158 132" fill="none" {...ST_THIN} />
        <line x1="150" y1="106" x2="150" y2="154" stroke="#fce7f3" strokeWidth="7" strokeLinecap="round" />
        <line x1="150" y1="106" x2="150" y2="154" {...ST_THIN} />
        {/* Pointe shoe & ribbons */}
        <path d="M 146 148 L 154 148 L 152 162 L 148 162 Z" fill="#f472b6" {...ST_THIN} />
        <path d="M 147 138 L 153 144 M 153 138 L 147 144" stroke="#ec4899" strokeWidth="1.6" />
        {/* Bodice & layered tutu */}
        <path d="M 143 66 L 161 66 L 158 94 L 146 94 Z" fill="#f472b6" {...ST} />
        <path
          d="M 146 92 L 110 104 Q 124 114 138 106 Q 152 116 166 106 Q 180 114 194 104 L 158 92 Z"
          fill="#fbcfe8"
          {...ST}
        />
        <path d="M 146 92 L 124 100 M 152 93 L 152 106 M 158 92 L 180 100" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  cartoon: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={173} rx={104} ry={8} />
      {/* Animator cel sheet with top peg holes */}
      <rect x="44" y="18" width="216" height="150" rx="12" fill="#ffffff" {...ST} />
      <rect x="44" y="18" width="216" height="22" rx="12" fill="#dbeafe" />
      <rect x="44" y="28" width="216" height="12" fill="#dbeafe" />
      <line x1="44" y1="40" x2="260" y2="40" stroke="#1e2f47" strokeWidth="2" />
      {[96, 152, 208].map((px) => (
        <circle key={px} cx={px} cy="29" r="4.2" fill="#ffffff" {...ST_THIN} />
      ))}
      {/* Color cel palette dots on left margin */}
      <circle cx="62" cy="60" r="5.5" fill="#ef4444" {...ST_THIN} />
      <circle cx="62" cy="78" r="5.5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="62" cy="96" r="5.5" fill="#3b82f6" {...ST_THIN} />

      {/* Bouncing classic cartoon cat character */}
      <ellipse cx="156" cy="154" rx="34" ry="6" fill="#cbd5e1" />
      <g className="vv-box vv-anim-bounce">
        {/* Curled cartoon tail */}
        <path d="M 176 128 C 204 128 214 98 198 94 C 188 92 188 106 198 106" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
        {/* Ears & round cartoon head */}
        <polygon points="130,68 136,46 150,60" fill="#1e2f47" {...ST} />
        <polygon points="182,68 176,46 162,60" fill="#1e2f47" {...ST} />
        <circle cx="156" cy="80" r="24" fill="#1e2f47" {...ST} />
        <ellipse cx="156" cy="86" rx="19" ry="15" fill="#ffffff" />
        <ellipse cx="148" cy="74" rx="6" ry="9" fill="#ffffff" />
        <ellipse cx="164" cy="74" rx="6" ry="9" fill="#ffffff" />
        {/* Pie-cut cartoon pupils */}
        <circle cx="150" cy="76" r="3.6" fill="#1e2f47" />
        <circle cx="162" cy="76" r="3.6" fill="#1e2f47" />
        <ellipse cx="156" cy="83" rx="4.5" ry="3" fill="#ef4444" />
        <path d="M 144 88 Q 156 98 168 88" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        {/* Body & red shorts */}
        <ellipse cx="156" cy="120" rx="16" ry="18" fill="#1e2f47" {...ST} />
        <path d="M 140 120 L 172 120 Q 172 136 156 136 Q 140 136 140 120 Z" fill="#ef4444" {...ST} />
        <circle cx="150" cy="127" r="2.6" fill="#fef08a" />
        <circle cx="162" cy="127" r="2.6" fill="#fef08a" />
        {/* White cartoon gloves */}
        <path d="M 140 110 Q 118 102 114 90" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <circle cx="112" cy="88" r="8.5" fill="#ffffff" {...ST} />
        <path d="M 172 110 Q 194 102 198 86" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <circle cx="200" cy="84" r="8.5" fill="#ffffff" {...ST} />
        {/* Big yellow cartoon shoes */}
        <ellipse cx="144" cy="146" rx="11" ry="6.5" fill="#fbbf24" {...ST} />
        <ellipse cx="168" cy="146" rx="11" ry="6.5" fill="#fbbf24" {...ST} />
      </g>
      {/* Motion bounce arcs */}
      <path d="M 96 132 Q 88 118 96 104" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 224 128 Q 232 114 224 100" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  comedy: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Festive stage backdrop circle */}
      <circle cx="144" cy="96" r="66" fill="#fef3c7" stroke="#fde68a" strokeWidth="3" />
      <StarFourPoint cx={66} cy={50} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={46} r={7} fill="#f43f5e" className="vv-anim-twinkle-2" />

      {/* Laughing comedy theater mask */}
      <g className="vv-box vv-anim-bounce">
        <g transform="translate(126 90) rotate(-8)">
          <path
            d="M -38 -42 Q 0 -50 38 -42 C 42 4 30 40 0 48 C -30 40 -42 4 -38 -42 Z"
            fill="#fde68a"
            {...ST}
          />
          {/* Specular cheek highlight */}
          <circle cx="-22" cy="-2" r="7" fill="#fca5a5" opacity="0.75" />
          <circle cx="22" cy="-2" r="7" fill="#fca5a5" opacity="0.75" />
          {/* Joyful arched eyes & brows */}
          <path d="M -26 -24 Q -16 -34 -6 -24" fill="none" {...ST} strokeWidth="2.8" />
          <path d="M 6 -24 Q 16 -34 26 -24" fill="none" {...ST} strokeWidth="2.8" />
          <path d="M -24 -14 Q -16 -22 -8 -14" fill="none" {...ST} strokeWidth="3" />
          <path d="M 8 -14 Q 16 -22 24 -14" fill="none" {...ST} strokeWidth="3" />
          {/* Wide open laughing grin */}
          <path d="M -25 4 Q 0 12 25 4 C 22 28 -22 28 -25 4 Z" fill="#991b1b" {...ST} />
          <path d="M -20 6 Q 0 12 20 6 L 18 12 Q 0 16 -18 12 Z" fill="#ffffff" />
          <path d="M -10 22 Q 0 16 10 22" fill="#fb7185" />
        </g>
      </g>

      {/* Joyful laugh sound arcs */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 176 54 Q 190 66 184 82" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <path d="M 188 46 Q 206 64 198 86" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Classic slapstick peeled banana on right */}
      <g transform="translate(216 134)">
        <path d="M 0 -22 C 6 -6 22 6 34 10 C 20 16 6 12 -2 2 Z" fill="#facc15" {...ST} />
        <path d="M 0 -22 C -8 -6 -24 6 -34 10 C -20 16 -6 12 2 2 Z" fill="#fde047" {...ST} />
        <path d="M 0 -22 C -2 -4 -4 12 0 20 C 8 16 8 2 2 -22 Z" fill="#eab308" {...ST} />
        <rect x="-3" y="-27" width="6" height="6" rx="1.5" fill="#78350f" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'crime drama': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <CinemaSprocketFrame uid={uid} screenBg="#0f172a">
        <defs>
          <linearGradient id={`${uid}-lamp`} x1="64" y1="42" x2="112" y2="156" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {/* Wet asphalt street */}
        <rect x="32" y="124" width="240" height="32" fill="#1e293b" />
        <polygon points="58,44 74,44 134,156 32,156" fill={`url(#${uid}-lamp)`} />
        {/* Streetlamp */}
        <line x1="54" y1="38" x2="54" y2="132" stroke="#475569" strokeWidth="4" />
        <path d="M 54 40 L 70 40 L 74 46 L 58 46 Z" fill="#fbbf24" {...ST_THIN} />
        {/* Falling noir rain */}
        <line x1="94" y1="54" x2="86" y2="72" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-rain" />
        <line x1="150" y1="48" x2="142" y2="66" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-rain-2" />
        <line x1="220" y1="58" x2="212" y2="76" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-rain-3" />

        {/* Numbered crime-scene evidence markers */}
        <g transform="translate(92 138)">
          <polygon points="0,-14 -10,6 10,6" fill="#facc15" {...ST_THIN} />
          <text x="0" y="3" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">1</text>
        </g>
        <g transform="translate(126 144)">
          <polygon points="0,-14 -10,6 10,6" fill="#facc15" {...ST_THIN} />
          <text x="0" y="3" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">2</text>
        </g>
        {/* Footprints */}
        <ellipse cx="152" cy="144" rx="6" ry="3" fill="#94a3b8" />
        <ellipse cx="168" cy="138" rx="6" ry="3" fill="#94a3b8" />

        {/* Detective in fedora & trench coat with magnifying glass */}
        <g transform="translate(206 104)">
          <path d="M -18 -8 L 18 -8 L 26 44 L -24 44 Z" fill="#b45309" {...ST} />
          <path d="M -16 -8 L 0 8 L 16 -8" fill="#fde68a" {...ST_THIN} />
          <circle cx="-2" cy="-22" r="11" fill="#fbd3b4" {...ST} />
          {/* Fedora */}
          <ellipse cx="-2" cy="-30" rx="20" ry="4.5" fill="#78350f" {...ST_THIN} />
          <path d="M -13 -30 L -9 -42 L 7 -42 L 11 -30 Z" fill="#92400e" {...ST_THIN} />
          {/* Magnifying glass inspecting clues */}
          <g className="vv-box vv-anim-float">
            <line x1="-18" y1="8" x2="-30" y2="18" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
            <circle cx="-40" cy="24" r="13" fill="#bae6fd" fillOpacity="0.55" stroke="#e2e8f0" strokeWidth="3" />
          </g>
        </g>

        {/* Diagonal yellow-and-black police barrier tape */}
        <path d="M 186 32 L 272 68 L 272 80 L 164 32 Z" fill="#facc15" {...ST_THIN} />
        <path d="M 204 40 L 212 55 M 228 50 L 236 65 M 252 60 L 260 75" stroke="#1e2f47" strokeWidth="4" />
      </CinemaSprocketFrame>
    </VocabSvgCanvas>
  ),

  drama: (uid) => (
    <VocabSvgCanvas bg="#1e293b">
      <defs>
        <radialGradient id={`${uid}-warm`} cx="30%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-cool`} cx="72%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-warm)`} />
      <rect width="304" height="192" fill={`url(#${uid}-cool)`} />

      {/* Subtle velvet stage frame */}
      <path d="M 0 0 L 34 0 Q 26 96 38 192 L 0 192 Z" fill="#7f1d1d" {...ST} />
      <path d="M 304 0 L 270 0 Q 278 96 266 192 L 304 192 Z" fill="#7f1d1d" {...ST} />

      {/* Left figure: earnest emotional expression + falling tear */}
      <g transform="translate(106 108)">
        <path d="M -36 74 C -34 34 -18 22 4 22 C 22 22 32 36 34 74 Z" fill="#2563eb" {...ST} />
        <circle cx="0" cy="-12" r="26" fill="#fbd3b4" {...ST} />
        <path d="M -26 -16 C -26 -42 18 -46 26 -20 C 16 -28 -8 -26 -26 -16 Z" fill="#451a03" {...ST} />
        {/* Expressive sad brow & eye */}
        <path d="M 4 -22 L 18 -17" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="11" cy="-11" r="2.8" fill="#1e2f47" />
        <path d="M 6 4 Q 13 0 19 5" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        {/* Glistening falling teardrop */}
        <path
          d="M 10 -4 C 7 2 7 6 10 6 C 13 6 13 2 10 -4 Z"
          fill="#60a5fa"
          stroke="#1d4ed8"
          strokeWidth="1.2"
          className="vv-anim-drip"
        />
        {/* Hand held earnestly to heart */}
        <path d="M -8 50 L 18 32" stroke="#1d4ed8" strokeWidth="11" strokeLinecap="round" />
        <circle cx="22" cy="28" r="7" fill="#fbd3b4" {...ST_THIN} />
      </g>

      {/* Right figure: conflicted profile looking back */}
      <g transform="translate(202 110)">
        <path d="M -32 72 C -30 34 -16 22 6 22 C 26 22 36 38 38 72 Z" fill="#d97706" {...ST} />
        <circle cx="0" cy="-12" r="25" fill="#dfa378" {...ST} />
        <path d="M -24 -20 C -18 -44 28 -42 26 -10 C 26 6 20 14 14 16 C 16 -6 6 -22 -24 -20 Z" fill="#1e293b" {...ST} />
        <path d="M -18 -18 L -5 -22" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="-11" cy="-11" r="2.8" fill="#1e2f47" />
        <path d="M -16 4 L -6 2" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  horror: () => (
    <VocabSvgCanvas bg="#0b132b">
      {/* Full eerie moon */}
      <circle cx="224" cy="52" r="32" fill="#fef08a" opacity="0.2" />
      <circle cx="224" cy="52" r="24" fill="#fef08a" stroke="#eab308" strokeWidth="2" />
      <circle cx="216" cy="46" r="4" fill="#fde047" opacity="0.6" />
      <circle cx="231" cy="58" r="5.5" fill="#fde047" opacity="0.6" />

      {/* Crooked gothic haunted house on dark hill */}
      <path d="M 0 156 Q 82 138 158 146 Q 236 122 304 148 L 304 192 L 0 192 Z" fill="#111c38" />
      <path
        d="M 176 138 L 180 86 L 172 86 L 196 56 L 214 78 L 228 46 L 246 78 L 242 138 Z"
        fill="#1e293b"
        {...ST}
      />
      {/* Lit spooky gothic windows */}
      <rect x="191" y="92" width="10" height="16" rx="5" fill="#f59e0b" className="vv-anim-twinkle" />
      <rect x="223" y="80" width="9" height="15" rx="4.5" fill="#f59e0b" />
      <rect x="205" y="114" width="14" height="24" rx="7" fill="#090d16" />
      {/* Glowing eyes inside doorway */}
      <circle cx="209" cy="124" r="2" fill="#ef4444" className="vv-anim-twinkle" />
      <circle cx="215" cy="124" r="2" fill="#ef4444" className="vv-anim-twinkle" />

      {/* Gnarled dead tree on left */}
      <path
        d="M 54 166 L 58 106 L 32 78 M 58 112 L 88 86 L 102 72 M 60 106 L 64 68 L 48 52 M 64 78 L 80 62"
        fill="none"
        stroke="#1e293b"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Floating translucent ghost & fluttering bats */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 108 82 C 108 60 140 60 140 82 L 144 122 Q 136 114 130 122 Q 124 130 118 122 Q 112 114 104 122 Z"
          fill="#f8fafc"
          fillOpacity="0.92"
          {...ST}
        />
        <ellipse cx="118" cy="82" rx="3.2" ry="4.8" fill="#0f172a" />
        <ellipse cx="130" cy="82" rx="3.2" ry="4.8" fill="#0f172a" />
        <ellipse cx="124" cy="94" rx="4.5" ry="6.5" fill="#0f172a" />
      </g>

      {/* Bat silhouettes */}
      <g className="vv-box vv-anim-float-delay">
        <path d="M 152 46 Q 162 36 168 44 Q 174 36 184 46 Q 174 48 168 54 Q 162 48 152 46 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
      </g>
      {/* Creeping mist */}
      <path d="M 28 168 Q 92 158 156 168 T 280 166" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'movie / film': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-fbeam`} x1="142" y1="74" x2="286" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fde08a" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <GroundShadow cx={150} cy={168} rx={108} ry={8} />
      <polygon points="142,72 292,28 292,112 142,88" fill={`url(#${uid}-fbeam)`} />

      {/* Unspooling 35mm celluloid filmstrip */}
      <path
        d="M 126 126 C 178 126 176 74 226 74 C 258 74 268 96 286 96 L 286 138 C 268 138 258 116 226 116 C 176 116 178 164 126 164 Z"
        fill="#1e2f47"
        {...ST}
      />
      {/* Illustrated mini frames along strip */}
      <rect x="196" y="82" width="26" height="24" rx="2" fill="#38bdf8" />
      <circle cx="209" cy="91" r="5" fill="#fde047" />
      <rect x="230" y="85" width="26" height="24" rx="2" fill="#fb7185" />
      <polygon points="234,107 243,93 252,107" fill="#fef3c7" />
      {/* Sprocket dots */}
      {[142, 158, 174, 198, 214, 234, 250, 268].map((fx, idx) => (
        <circle key={fx} cx={fx} cy={idx < 3 ? 133 - idx * 6 : 79 + (idx > 5 ? 10 : 0)} r="2.2" fill="#ffffff" />
      ))}

      {/* Classic spun-metal 35mm film reel rotating */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '100px 96px' }}>
        <circle cx="100" cy="96" r="52" fill="#cbd5e1" {...ST} />
        <circle cx="100" cy="96" r="44" fill="#94a3b8" {...ST_THIN} />
        {Array.from({ length: 5 }, (_, i) => {
          const a = (i * Math.PI * 2) / 5 - Math.PI / 2
          const hx = 100 + Math.cos(a) * 26
          const hy = 96 + Math.sin(a) * 26
          return <circle key={i} cx={hx.toFixed(1)} cy={hy.toFixed(1)} r="11" fill="#f4f8fd" {...ST_THIN} />
        })}
        <circle cx="100" cy="96" r="10" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="100" cy="96" r="3.5" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  musical: () => (
    <VocabSvgCanvas bg="#2e1065">
      {/* Golden Broadway bulb arch */}
      <path d="M 32 162 A 120 124 0 0 1 272 162" fill="#4c1d95" stroke="#fbbf24" strokeWidth="5" />
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI + (i * Math.PI) / 10
        const bx = 152 + Math.cos(a) * 120
        const by = 162 + Math.sin(a) * 124
        return (
          <circle
            key={i}
            cx={bx.toFixed(1)}
            cy={by.toFixed(1)}
            r="4"
            fill="#fef08a"
            className={i % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
          />
        )
      })}
      {/* Stage floor */}
      <rect x="16" y="156" width="272" height="22" rx="6" fill="#b45309" {...ST} />

      {/* Floating musical notes */}
      <MusicNote x={68} y={88} color="#fbbf24" beamed className="vv-anim-float" />
      <MusicNote x={218} y={82} color="#f472b6" beamed className="vv-anim-float-delay" />
      <MusicNote x={148} y={54} color="#38bdf8" className="vv-anim-float" />

      {/* Two Broadway performers dancing in sync */}
      <g className="vv-box vv-anim-bounce">
        {/* Left dancer in top hat & cane */}
        <g transform="translate(114 112)">
          <line x1="-28" y1="-10" x2="-10" y2="40" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="-6" y1="16" x2="-14" y2="42" {...ST} strokeWidth="4.5" />
          <line x1="6" y1="16" x2="18" y2="38" {...ST} strokeWidth="4.5" />
          <path d="M -12 -10 L 12 -10 L 8 18 L -8 18 Z" fill="#2563eb" {...ST} />
          <path d="M -12 -8 L -26 -14 M 12 -8 L 26 -20" {...ST} strokeWidth="4.2" />
          <circle cx="0" cy="-22" r="9.5" fill="#fbd3b4" {...ST} />
          <rect x="-13" y="-31" width="26" height="3.5" rx="1.5" fill="#fbbf24" {...ST_THIN} />
          <rect x="-9" y="-44" width="18" height="13" rx="2" fill="#fbbf24" {...ST_THIN} />
        </g>

        {/* Right dancer in flared coral dress */}
        <g transform="translate(188 114)">
          <line x1="-6" y1="18" x2="-14" y2="40" stroke="#fbd3b4" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="6" y1="18" x2="18" y2="36" stroke="#fbd3b4" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M -8 -10 L 8 -10 L 22 22 Q 0 28 -22 22 Z" fill="#f43f5e" {...ST} />
          <path d="M -8 -8 L -24 -20 M 8 -8 L 24 -18" stroke="#fbd3b4" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-21" r="9.5" fill="#dfa378" {...ST} />
          <path d="M -10 -24 Q 0 -36 12 -22" fill="#1e293b" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  opera: () => (
    <VocabSvgCanvas bg="#2a121b">
      <StageTopValance color="#991b1b" trim="#fbbf24" />
      <rect x="0" y="158" width="304" height="34" fill="#78350f" {...ST} />

      {/* Classical opera diva singing high aria */}
      <g transform="translate(112 114)">
        {/* Regal crimson velvet gown */}
        <path d="M -20 -8 L 20 -8 L 42 46 L -42 46 Z" fill="#be123c" {...ST} />
        <path d="M -14 -8 L 0 46 L 14 -8" fill="#fda4af" opacity="0.45" />
        {/* Clasped white opera-gloved hands */}
        <path d="M -22 -4 Q -30 14 -6 14" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 22 -4 Q 30 14 6 14" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="0" cy="14" r="7" fill="#ffffff" {...ST_THIN} />
        {/* Pearl necklace */}
        <path d="M -11 -9 Q 0 -2 11 -9" fill="none" stroke="#fef9c3" strokeWidth="3.5" strokeDasharray="1 4" strokeLinecap="round" />
        {/* Head & singing mouth */}
        <circle cx="0" cy="-26" r="15" fill="#fbd3b4" {...ST} />
        <path d="M -15 -28 Q 0 -46 15 -28" fill="#78350f" {...ST_THIN} />
        {/* Winged golden tiara */}
        <path d="M -14 -36 L 0 -46 L 14 -36 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M -14 -36 Q -28 -48 -22 -28 Z" fill="#fef3c7" {...ST_THIN} />
        <path d="M 14 -36 Q 28 -48 22 -28 Z" fill="#fef3c7" {...ST_THIN} />
        <path d="M -8 -29 Q -4 -33 0 -29 M 4 -29 Q 8 -33 12 -29" fill="none" {...ST_THIN} />
        <ellipse cx="4" cy="-19" rx="4.5" ry="6" fill="#7f1d1d" {...ST_THIN} />
      </g>

      {/* Powerful acoustic aria waves */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 146 80 A 24 24 0 0 1 146 110" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <path d="M 162 70 A 38 38 0 0 1 162 120" fill="none" stroke="#f472b6" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 178 60 A 52 52 0 0 1 178 130" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Vibrating crystal goblet on pedestal */}
      <rect x="224" y="132" width="28" height="26" rx="3" fill="#fde68a" {...ST} />
      <g className="vv-box vv-anim-shiver">
        <path d="M 226 92 L 250 92 Q 248 114 238 114 Q 228 114 226 92 Z" fill="#e0f2fe" {...ST} />
        <line x1="238" y1="114" x2="238" y2="130" {...ST} />
        <line x1="230" y1="130" x2="246" y2="130" {...ST} />
        {/* Tiny high-note crackle */}
        <path d="M 238 92 L 235 101 L 241 105" fill="none" stroke="#0284c7" strokeWidth="1.6" />
        <line x1="216" y1="88" x2="221" y2="93" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
        <line x1="260" y1="88" x2="255" y2="93" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'plays (performance)': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Wooden stage & footlights */}
      <rect x="18" y="148" width="268" height="30" rx="4" fill="#b47b4c" {...ST} />
      {[56, 104, 152, 200, 248].map((lx) => (
        <path key={lx} d={`M ${lx - 7} 148 A 7 7 0 0 1 ${lx + 7} 148 Z`} fill="#fde047" {...ST_THIN} />
      ))}

      {/* Stone balcony prop set on right */}
      <rect x="192" y="64" width="64" height="84" fill="#cbd5e1" {...ST} />
      <rect x="184" y="88" width="72" height="10" rx="3" fill="#94a3b8" {...ST} />
      {/* Performer on balcony */}
      <circle cx="218" cy="56" r="10" fill="#fbd3b4" {...ST} />
      <path d="M 208 54 Q 218 42 228 54" fill="#92400e" {...ST_THIN} />
      <path d="M 208 66 L 228 66 L 232 88 L 204 88 Z" fill="#ec4899" {...ST} />
      <path d="M 208 72 L 184 82" stroke="#fbd3b4" strokeWidth="4.2" strokeLinecap="round" />

      {/* Kneeling caped actor on stage left */}
      <g className="vv-box vv-anim-float">
        <path d="M 96 104 Q 72 118 76 146 L 106 140 Z" fill="#2563eb" {...ST} />
        <path d="M 102 128 L 94 148 L 112 148" fill="none" {...ST} strokeWidth="5" />
        <path d="M 112 128 L 128 132 L 128 148" fill="none" {...ST} strokeWidth="5" />
        <path d="M 96 102 L 118 102 L 116 130 L 98 130 Z" fill="#f59e0b" {...ST} />
        <circle cx="108" cy="88" r="10.5" fill="#dfa378" {...ST} />
        <path d="M 98 84 L 120 80 L 114 72 Z" fill="#16a34a" {...ST_THIN} />
        {/* Expressive reaching arm */}
        <path d="M 116 106 L 148 90" stroke="#fbd3b4" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Draped red velvet proscenium curtains */}
      <path d="M 16 14 L 54 14 Q 48 82 38 150 L 16 150 Z" fill="#dc2626" {...ST} />
      <path d="M 288 14 L 250 14 Q 256 82 266 150 L 288 150 Z" fill="#dc2626" {...ST} />
      <StageTopValance color="#dc2626" trim="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'romantic comedy': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Soft bokeh circles */}
      <circle cx="54" cy="52" r="16" fill="#fecdd3" opacity="0.6" />
      <circle cx="250" cy="60" r="20" fill="#fde68a" opacity="0.55" />
      <StarFourPoint cx={74} cy={84} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={232} cy={88} r={7} fill="#fb7185" className="vv-anim-twinkle-2" />

      {/* Floating warm heart at top center */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 74 C 122 56 124 28 140 28 C 148 28 152 36 152 40 C 152 36 156 28 164 28 C 180 28 182 56 152 74 Z"
          fill="#f43f5e"
          {...ST}
        />
        <path d="M 136 36 A 7 7 0 0 1 144 33" stroke="#ffe4e6" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Cozy cinema loveseat back */}
      <rect x="64" y="96" width="176" height="68" rx="18" fill="#be123c" {...ST} />

      {/* Left character laughing joyfully */}
      <g transform="translate(110 116)">
        <path d="M -24 48 C -22 22 -12 14 4 14 C 18 14 26 24 28 48 Z" fill="#3b82f6" {...ST} />
        <circle cx="2" cy="-8" r="19" fill="#fbd3b4" {...ST} />
        <path d="M -16 -12 Q 2 -32 20 -12" fill="#78350f" {...ST} />
        <path d="M -6 -10 Q -2 -15 2 -10 M 8 -10 Q 12 -15 16 -10" fill="none" {...ST_THIN} strokeWidth="2.2" />
        <path d="M -4 -1 Q 5 9 14 -1 Z" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Right character giggling with tilted hat */}
      <g transform="translate(194 116)">
        <path d="M -26 48 C -24 24 -16 14 -2 14 C 14 14 22 22 24 48 Z" fill="#f59e0b" {...ST} />
        <circle cx="-2" cy="-8" r="19" fill="#dfa378" {...ST} />
        <path d="M -20 -12 Q -2 -32 18 -8 L 18 8" fill="#1e293b" {...ST} />
        <circle cx="-10" cy="-4" r="4" fill="#fb7185" opacity="0.6" />
        <path d="M -14 -10 Q -10 -15 -6 -10 M 0 -10 Q 4 -15 8 -10" fill="none" {...ST_THIN} strokeWidth="2.2" />
        <path d="M -11 0 Q -3 8 5 0" fill="none" {...ST_THIN} strokeWidth="2.2" />
      </g>

      {/* Shared popcorn tub & bouncing comic kernel between them */}
      <g transform="translate(152 144)">
        <polygon points="-18,-14 18,-14 14,20 -14,20" fill="#ffffff" {...ST} />
        <line x1="-8" y1="-14" x2="-6" y2="20" stroke="#ef4444" strokeWidth="4" />
        <line x1="8" y1="-14" x2="6" y2="20" stroke="#ef4444" strokeWidth="4" />
        <circle cx="-8" cy="-17" r="6" fill="#fde047" {...ST_THIN} />
        <circle cx="8" cy="-17" r="6" fill="#fde047" {...ST_THIN} />
        <circle cx="0" cy="-20" r="7" fill="#fef08a" {...ST_THIN} />
      </g>
      <circle cx="152" cy="102" r="5" fill="#fde047" {...ST_THIN} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'science fiction': (uid) => (
    <VocabSvgCanvas bg="#091128">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="186" y1="92" x2="186" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      {/* Distant cosmic stars */}
      <StarFourPoint cx={42} cy={34} r={6} fill="#bae6fd" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={40} r={7} fill="#fde68a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={128} cy={144} r={5} fill="#a5f3fc" className="vv-anim-twinkle-3" />

      {/* Ringed alien planet */}
      <g transform="translate(76 62) rotate(-18)">
        <circle cx="0" cy="0" r="24" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="2" />
        <path d="M -22 -6 Q 0 4 22 -6" fill="none" stroke="#a78bfa" strokeWidth="3" />
        <ellipse cx="0" cy="3" rx="44" ry="10" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
      </g>

      {/* Tractor beam & friendly sci-fi robot below */}
      <polygon points="170,90 206,90 232,174 144,174" fill={`url(#${uid}-beam)`} />
      <line x1="158" y1="132" x2="218" y2="132" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-scan" />

      <g transform="translate(188 148)" className="vv-box vv-anim-float-delay">
        <line x1="0" y1="-22" x2="0" y2="-30" stroke="#94a3b8" strokeWidth="2.4" />
        <circle cx="0" cy="-32" r="3.5" fill="#22d3ee" />
        <rect x="-16" y="-22" width="32" height="22" rx="7" fill="#e2e8f0" {...ST_THIN} />
        <rect x="-11" y="-16" width="22" height="8" rx="4" fill="#0f172a" />
        <circle cx="-5" cy="-12" r="2.2" fill="#22d3ee" />
        <circle cx="5" cy="-12" r="2.2" fill="#22d3ee" />
      </g>

      {/* Sleek futuristic starship / saucer */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(188 76) rotate(-10)">
          {/* Thruster glow */}
          <path d="M -54 2 L -78 -4 L -70 4 L -80 10 L -54 8 Z" fill="#38bdf8" className="vv-anim-rays" />
          <path d="M -24 0 A 24 18 0 0 1 24 0 Z" fill="#67e8f9" {...ST} />
          <ellipse cx="0" cy="4" rx="54" ry="13" fill="#cbd5e1" {...ST} />
          <ellipse cx="0" cy="2" rx="36" ry="6" fill="#94a3b8" />
          {[-28, -10, 10, 28].map((lx) => (
            <circle key={lx} cx={lx} cy="5" r="3" fill="#fef08a" />
          ))}
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  shows: (uid) => (
    <VocabSvgCanvas bg="#17153b">
      <defs>
        <linearGradient id={`${uid}-sl1`} x1="52" y1="16" x2="152" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id={`${uid}-sl2`} x1="252" y1="16" x2="152" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ec4899" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* Sweeping show spotlights */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '52px 16px' }}>
        <polygon points="44,16 60,16 190,164 114,164" fill={`url(#${uid}-sl1)`} />
      </g>
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '252px 16px' }}>
        <polygon points="244,16 260,16 190,164 114,164" fill={`url(#${uid}-sl2)`} />
      </g>

      {/* Giant neon star backdrop */}
      <polygon
        points="152,26 168,66 212,68 176,94 188,136 152,112 116,136 128,94 92,68 136,66"
        fill="#312e81"
        stroke="#fbbf24"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Glossy circular show stage */}
      <ellipse cx="152" cy="158" rx="108" ry="20" fill="#4c1d95" stroke="#38bdf8" strokeWidth="3" />
      <ellipse cx="152" cy="156" rx="76" ry="12" fill="#7c3aed" stroke="#f472b6" strokeWidth="2" />

      {/* Center chrome stand microphone */}
      <ellipse cx="152" cy="158" rx="16" ry="5" fill="#cbd5e1" {...ST_THIN} />
      <line x1="152" y1="104" x2="152" y2="158" stroke="#e2e8f0" strokeWidth="3.5" />
      <rect x="145" y="84" width="14" height="22" rx="7" fill="#f8fafc" {...ST} />
      <line x1="146" y1="95" x2="158" y2="95" stroke="#64748b" strokeWidth="1.6" />

      {/* Drifting show confetti */}
      <rect x="76" y="48" width="7" height="7" rx="1.5" fill="#38bdf8" className="vv-anim-snow" />
      <rect x="224" y="54" width="7" height="7" rx="1.5" fill="#fbbf24" className="vv-anim-snow-2" />
      <StarFourPoint cx={152} cy={68} r={8} fill="#fef08a" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  thriller: (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <CinemaSprocketFrame uid={uid} screenBg="#0f172a">
        {/* Left half: tense eyes peering through Venetian blind shadows */}
        <rect x="32" y="32" width="124" height="124" fill="#1e293b" />
        {/* Illuminated eye strip */}
        <rect x="32" y="70" width="124" height="30" fill="#fbd3b4" />
        {/* Venetian blind shadow slats */}
        {[36, 54, 102, 122, 140].map((sy) => (
          <rect key={sy} x="32" y={sy} width="124" height="11" fill="#090d16" />
        ))}
        {/* Wide suspenseful eyes looking right */}
        <ellipse cx="68" cy="85" rx="16" ry="9" fill="#ffffff" {...ST} />
        <circle cx="74" cy="85" r="5" fill="#1e2f47" />
        <circle cx="76" cy="83" r="1.8" fill="#ffffff" />
        <ellipse cx="118" cy="85" rx="16" ry="9" fill="#ffffff" {...ST} />
        <circle cx="124" cy="85" r="5" fill="#1e2f47" />
        <circle cx="126" cy="83" r="1.8" fill="#ffffff" />
        {/* Sweat drop */}
        <path d="M 46 74 Q 43 81 46 83 Q 49 81 46 74 Z" fill="#38bdf8" />

        {/* Divider */}
        <line x1="156" y1="32" x2="156" y2="156" stroke="#ef4444" strokeWidth="2.4" />

        {/* Right half: glowing keyhole revealing mysterious shadow figure */}
        <path
          d="M 214 52 A 22 22 0 1 1 213.9 52 Z M 202 88 L 226 88 L 234 140 L 194 140 Z"
          fill="#fef3c7"
          stroke="#f59e0b"
          strokeWidth="2.2"
        />
        <circle cx="214" cy="74" r="22" fill="#fef3c7" />
        <polygon points="203,88 225,88 234,140 194,140" fill="#fef3c7" />
        {/* Mysterious silhouette inside keyhole */}
        <circle cx="214" cy="78" r="8" fill="#0f172a" />
        <ellipse cx="214" cy="73" rx="14" ry="3" fill="#0f172a" />
        <path d="M 202 90 L 226 90 L 230 140 L 198 140 Z" fill="#0f172a" />

        {/* High-tension crimson pulse EKG line across lower edge */}
        <path
          d="M 40 144 L 84 144 L 94 128 L 104 152 L 114 122 L 124 148 L 134 144 L 180 144"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="vv-anim-shiver"
        />
      </CinemaSprocketFrame>
    </VocabSvgCanvas>
  ),

  tragedy: () => (
    <VocabSvgCanvas bg="#1e2439">
      {/* Stone pedestal steps */}
      <rect x="36" y="152" width="232" height="18" rx="3" fill="#64748b" {...ST} />
      <rect x="56" y="138" width="192" height="14" rx="3" fill="#94a3b8" {...ST} />

      {/* Drifting crimson rose petals */}
      <ellipse cx="76" cy="68" rx="6" ry="3.5" fill="#e11d48" className="vv-anim-snow" />
      <ellipse cx="228" cy="62" rx="6" ry="3.5" fill="#e11d48" className="vv-anim-snow-2" />

      {/* Sculpted Weeping Tragedy Mask */}
      <g transform="translate(124 84) rotate(7)">
        <path
          d="M -36 -40 Q 0 -48 36 -40 C 40 4 28 38 0 46 C -28 38 -40 4 -36 -40 Z"
          fill="#dbeafe"
          {...ST}
        />
        {/* Sorrowful upturned inner brows */}
        <path d="M -26 -18 Q -14 -22 -6 -30" fill="none" {...ST} strokeWidth="2.8" />
        <path d="M 26 -18 Q 14 -22 6 -30" fill="none" {...ST} strokeWidth="2.8" />
        {/* Sad drooping eyes */}
        <path d="M -24 -10 Q -15 -16 -8 -8" fill="none" {...ST} strokeWidth="2.8" />
        <path d="M 8 -8 Q 15 -16 24 -10" fill="none" {...ST} strokeWidth="2.8" />
        {/* Grieving downturned mouth */}
        <path d="M -20 22 C -12 4 12 4 20 22 Q 0 16 -20 22 Z" fill="#1e3a8a" {...ST} />
        {/* Falling blue teardrops */}
        <path
          d="M -16 -2 C -19 5 -19 9 -16 9 C -13 9 -13 5 -16 -2 Z"
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth="1.2"
          className="vv-anim-drip"
        />
      </g>

      {/* Fallen cracked golden royal crown on stone steps */}
      <g transform="translate(208 126) rotate(22)">
        <path
          d="M -24 10 L -26 -10 L -12 0 L 0 -14 L 12 0 L 26 -10 L 24 10 Z"
          fill="#fbbf24"
          {...ST}
        />
        <path d="M -2 -12 L 3 -2 L -1 6" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="-12" cy="4" r="2.5" fill="#ef4444" />
        <circle cx="12" cy="4" r="2.5" fill="#3b82f6" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: People and characters (10 terms)
     ======================================================================== */

  audience: (uid) => (
    <VocabSvgCanvas bg="#172554">
      <defs>
        <linearGradient id={`${uid}-aglow`} x1="152" y1="0" x2="152" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#172554" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Screen glow washing over spectators from top */}
      <rect width="304" height="140" fill={`url(#${uid}-aglow)`} />
      <rect x="44" y="8" width="216" height="10" rx="5" fill="#e0f2fe" opacity="0.85" />

      {/* Three tiered rows of seats & watching spectators */}
      {[
        { y: 74, xs: [64, 122, 182, 240], scale: 0.84 },
        { y: 114, xs: [46, 100, 152, 204, 258], scale: 0.94 },
        { y: 158, xs: [72, 126, 178, 232], scale: 1.04 },
      ].map((row, rIdx) => (
        <g key={rIdx}>
          {row.xs.map((cx, idx) => {
            const skin = (idx + rIdx) % 2 === 0 ? '#fbd3b4' : '#dfa378'
            const shirt = ['#3b82f6', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6'][(idx + rIdx) % 5]
            return (
              <g key={cx} transform={`translate(${cx} ${row.y}) scale(${row.scale})`}>
                <rect x="-22" y="2" width="44" height="30" rx="8" fill="#dc2626" {...ST} />
                <path d="M -18 32 C -16 14 16 14 18 32 Z" fill={shirt} {...ST} />
                <circle cx="0" cy="-4" r="12.5" fill={skin} {...ST} />
                <path d="M -12 -6 Q 0 -20 12 -6" fill={idx % 2 === 0 ? '#1e293b' : '#78350f'} />
                {/* Upward-gazing eyes reflecting screen light */}
                <circle cx="-4.5" cy="-7" r="2" fill="#1e2f47" />
                <circle cx="4.5" cy="-7" r="2" fill="#1e2f47" />
              </g>
            )
          })}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  cast: () => (
    <VocabSvgCanvas bg="#fef9ee">
      <StageTopValance color="#dc2626" trim="#fbbf24" />
      <rect x="20" y="142" width="264" height="16" rx="4" fill="#b47b4c" {...ST} />

      {/* Ensemble cast of 5 costumed performers holding hands on stage */}
      <g className="vv-box vv-anim-float">
        {[
          { x: 64, outfit: '#7c3aed', skin: '#fbd3b4', hat: 'crown' },
          { x: 108, outfit: '#2563eb', skin: '#dfa378', hat: 'cap' },
          { x: 152, outfit: '#ef4444', skin: '#fbd3b4', hat: 'star' },
          { x: 196, outfit: '#16a34a', skin: '#dfa378', hat: 'feather' },
          { x: 240, outfit: '#f59e0b', skin: '#fbd3b4', hat: 'tophat' },
        ].map((p, idx) => (
          <g key={p.x} transform={`translate(${p.x} 106)`}>
            <line x1="-5" y1="20" x2="-6" y2="36" {...ST} strokeWidth="4" />
            <line x1="5" y1="20" x2="6" y2="36" {...ST} strokeWidth="4" />
            {/* Joined raised hands */}
            {idx < 4 && <path d="M 10 -2 Q 22 -14 34 -2" fill="none" stroke={p.skin} strokeWidth="4.5" strokeLinecap="round" />}
            <path d="M -12 -6 L 12 -6 L 15 22 L -15 22 Z" fill={p.outfit} {...ST} />
            <circle cx="0" cy="-18" r="10.5" fill={p.skin} {...ST} />
            <path d="M -4 -16 Q 0 -12 4 -16" fill="none" {...ST_THIN} />
            {p.hat === 'crown' && <polygon points="-8,-27 -8,-35 -2,-30 0,-36 2,-30 8,-35 8,-27" fill="#fbbf24" {...ST_THIN} />}
            {p.hat === 'cap' && <ellipse cx="2" cy="-28" rx="12" ry="4" fill="#1e293b" {...ST_THIN} />}
            {p.hat === 'star' && <path d="M -11 -22 Q 0 -34 11 -22" fill="#451a03" {...ST_THIN} />}
            {p.hat === 'feather' && <path d="M -9 -26 L 10 -30 L 4 -36 Z" fill="#10b981" {...ST_THIN} />}
            {p.hat === 'tophat' && <rect x="-7" y="-38" width="14" height="11" rx="2" fill="#1e2f47" {...ST_THIN} />}
          </g>
        ))}
      </g>

      {/* Collective grouping bracket below the whole ensemble */}
      <path d="M 46 164 L 46 172 L 258 172 L 258 164" fill="none" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="152,180 146,172 158,172" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  director: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />

      {/* Folding canvas director's chair */}
      <g transform="translate(82 118)">
        <line x1="-26" y1="6" x2="18" y2="46" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
        <line x1="18" y1="6" x2="-26" y2="46" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
        <line x1="-28" y1="-34" x2="-24" y2="10" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
        <rect x="-32" y="-32" width="38" height="16" rx="3" fill="#1e2f47" {...ST} />
        <rect x="-28" y="4" width="48" height="8" rx="3" fill="#1e2f47" {...ST} />
      </g>

      {/* Film director in beret with megaphone */}
      <g transform="translate(114 96)">
        <path d="M -16 28 L 8 28 L 22 62 L 10 62 L -2 38 L -18 38 Z" fill="#334155" {...ST} />
        <path d="M -18 -2 L 10 -2 L 14 30 L -16 30 Z" fill="#2563eb" {...ST} />
        {/* Red director scarf */}
        <path d="M -12 -4 Q 2 4 12 -2 L 18 14 L 8 16 L 4 4" fill="#ef4444" {...ST_THIN} />
        <circle cx="-2" cy="-18" r="14" fill="#fbd3b4" {...ST} />
        {/* Tilted crimson beret */}
        <path d="M -18 -24 C -20 -38 14 -40 16 -26 Z" fill="#dc2626" {...ST} />
        <line x1="-2" y1="-36" x2="0" y2="-40" {...ST} />
        {/* Sunglasses */}
        <rect x="-2" y="-22" width="12" height="6" rx="2" fill="#1e2f47" />
        {/* Arm holding megaphone */}
        <path d="M 8 4 L 26 -6" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
        <polygon points="28,-10 62,-24 62,4 28,-4" fill="#f97316" {...ST} />
        <rect x="30" y="-4" width="5" height="10" rx="2" fill="#1e2f47" />
      </g>

      {/* Megaphone sound rings */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 184 74 A 16 16 0 0 1 184 96" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Hinged clapperboard snapping on right */}
      <g transform="translate(206 96)">
        <rect x="0" y="0" width="64" height="46" rx="4" fill="#1e2f47" {...ST} />
        <line x1="8" y1="16" x2="56" y2="16" stroke="#94a3b8" strokeWidth="2" />
        <line x1="8" y1="28" x2="44" y2="28" stroke="#94a3b8" strokeWidth="2" />
        <line x1="8" y1="38" x2="52" y2="38" stroke="#fbbf24" strokeWidth="2.5" />
        {/* Top clapper stick */}
        <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '2px 0px' }}>
          <rect x="0" y="-10" width="64" height="10" rx="2" fill="#f8fafc" {...ST} />
          <polygon points="10,-10 20,-10 14,0 4,0" fill="#1e2f47" />
          <polygon points="30,-10 40,-10 34,0 24,0" fill="#1e2f47" />
          <polygon points="50,-10 60,-10 54,0 44,0" fill="#1e2f47" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  hero: () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Heroic golden sunburst rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 86px' }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          return (
            <line
              key={i}
              x1={(152 + Math.cos(a) * 44).toFixed(1)}
              y1={(86 + Math.sin(a) * 44).toFixed(1)}
              x2={(152 + Math.cos(a) * 76).toFixed(1)}
              y2={(86 + Math.sin(a) * 76).toFixed(1)}
              stroke="#fde047"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )
        })}
      </g>

      {/* Rocky summit peak */}
      <polygon points="62,192 108,148 196,148 242,192" fill="#64748b" {...ST} />
      <polygon points="108,148 152,158 196,148 214,192 90,192" fill="#94a3b8" />

      {/* Billowing crimson cape */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 134 72 C 178 68 216 86 238 74 C 234 108 214 134 176 132 L 136 112 Z"
          fill="#ef4444"
          {...ST}
        />
      </g>

      {/* Proud hero standing hands-on-hips */}
      <g transform="translate(142 96)">
        <line x1="-10" y1="22" x2="-16" y2="52" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
        <line x1="10" y1="22" x2="16" y2="52" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
        <rect x="-22" y="46" width="12" height="9" rx="3" fill="#dc2626" {...ST_THIN} />
        <rect x="10" y="46" width="12" height="9" rx="3" fill="#dc2626" {...ST_THIN} />
        {/* Arms akimbo */}
        <path d="M -16 -22 L -30 -6 L -16 8" fill="none" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 16 -22 L 30 -6 L 16 8" fill="none" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Heroic chest & gold belt */}
        <path d="M -18 -24 L 18 -24 L 13 18 L -13 18 Z" fill="#2563eb" {...ST} />
        <rect x="-14" y="14" width="28" height="6" rx="2" fill="#fbbf24" {...ST_THIN} />
        {/* Star emblem on chest */}
        <polygon points="0,-16 3,-9 10,-9 5,-4 7,3 0,-1 -7,3 -5,-4 -10,-9 -3,-9" fill="#fbbf24" />
        {/* Confident smiling head */}
        <circle cx="0" cy="-42" r="14" fill="#fbd3b4" {...ST} />
        <path d="M -14 -45 Q 0 -62 16 -44 Q 10 -50 2 -48" fill="#1e293b" {...ST_THIN} />
        <rect x="-11" y="-46" width="22" height="6" rx="3" fill="#dc2626" />
        <circle cx="-5" cy="-43" r="1.6" fill="#ffffff" />
        <circle cx="5" cy="-43" r="1.6" fill="#ffffff" />
        <path d="M -5 -35 Q 0 -31 6 -35" fill="none" {...ST_THIN} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'main character': (uid) => (
    <VocabSvgCanvas bg="#1e293b">
      <defs>
        <linearGradient id={`${uid}-mcspot`} x1="152" y1="0" x2="152" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect x="0" y="156" width="304" height="36" fill="#0f172a" />

      {/* Four faded supporting background characters */}
      {[54, 100, 204, 250].map((sx) => (
        <g key={sx} transform={`translate(${sx} 112)`} opacity="0.38">
          <path d="M -14 0 L 14 0 L 16 44 L -16 44 Z" fill="#64748b" stroke="#475569" strokeWidth="2" />
          <circle cx="0" cy="-14" r="11" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
        </g>
      ))}

      {/* Bright golden spotlight cone on center protagonist */}
      <polygon points="122,0 182,0 206,172 98,172" fill={`url(#${uid}-mcspot)`} />
      <ellipse cx="152" cy="166" rx="46" ry="9" fill="#fde047" opacity="0.32" />

      {/* Vivid foreground main character */}
      <g transform="translate(152 106)">
        <line x1="-8" y1="30" x2="-10" y2="58" {...ST} strokeWidth="5.5" />
        <line x1="8" y1="30" x2="10" y2="58" {...ST} strokeWidth="5.5" />
        <path d="M -18 -4 L 18 -4 L 20 34 L -20 34 Z" fill="#ef4444" {...ST} />
        <path d="M -8 -4 L 0 28 L 8 -4" fill="#fef3c7" {...ST_THIN} />
        <path d="M -18 0 L -28 22 M 18 0 L 30 -12" stroke="#ef4444" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="0" cy="-22" r="15" fill="#fbd3b4" {...ST} />
        <path d="M -15 -24 Q 0 -44 16 -24" fill="#451a03" {...ST} />
        <circle cx="-5" cy="-22" r="2.2" fill="#1e2f47" />
        <circle cx="5" cy="-22" r="2.2" fill="#1e2f47" />
        <path d="M -5 -14 Q 0 -10 5 -14" fill="none" {...ST_THIN} strokeWidth="2" />
      </g>

      {/* Focal indicator arrow pointing straight to main character */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={16} x2={152} y2={48} color="#fbbf24" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'movie star / film star': () => (
    <VocabSvgCanvas bg="#172038">
      {/* Plush red carpet walkway */}
      <polygon points="116,78 188,78 232,192 72,192" fill="#dc2626" {...ST} />
      <polygon points="122,78 182,78 218,192 86,192" fill="#ef4444" />

      {/* Walk-of-fame gold star embedded in foreground */}
      <polygon points="152,158 157,168 169,169 160,175 163,185 152,179 141,185 144,175 135,169 147,168" fill="#fbbf24" {...ST_THIN} />

      {/* Gold stanchions & velvet ropes */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <path
            d={`M ${152 + side * 44} 96 Q ${152 + side * 56} 118 ${152 + side * 66} 126`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3.5"
          />
          <line x1={152 + side * 44} y1="84" x2={152 + side * 44} y2="124" stroke="#f59e0b" strokeWidth="3.5" />
          <circle cx={152 + side * 44} cy="82" r="4" fill="#fde047" />
          <line x1={152 + side * 66} y1="112" x2={152 + side * 66} y2="162" stroke="#f59e0b" strokeWidth="4" />
          <circle cx={152 + side * 66} cy="110" r="4.5" fill="#fde047" />
        </g>
      ))}

      {/* Popping paparazzi camera flashes */}
      <StarFourPoint cx={54} cy={58} r={14} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={250} cy={52} r={15} fill="#fef08a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={66} cy={104} r={11} fill="#ffffff" className="vv-anim-twinkle-3" />
      <StarFourPoint cx={240} cy={102} r={12} fill="#fef08a" className="vv-anim-twinkle" />

      {/* Glamorous movie star waving in sunglasses & white tuxedo */}
      <g transform="translate(152 94)">
        <line x1="-7" y1="26" x2="-8" y2="56" {...ST} strokeWidth="5.5" />
        <line x1="7" y1="26" x2="8" y2="56" {...ST} strokeWidth="5.5" />
        <path d="M -17 -6 L 17 -6 L 15 28 L -15 28 Z" fill="#f8fafc" {...ST} />
        <polygon points="-7,-6 7,-6 0,14" fill="#1e2f47" />
        <polygon points="-5,-5 5,-5 0,-1 -5,-5" fill="#ef4444" />
        <path d="M -17 -2 L -26 18 M 17 -2 L 32 -20" stroke="#f8fafc" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="34" cy="-23" r="5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="0" cy="-24" r="14.5" fill="#fbd3b4" {...ST} />
        <path d="M -14 -28 Q 0 -46 15 -26" fill="#f59e0b" {...ST} />
        {/* Cool star sunglasses */}
        <rect x="-12" y="-28" width="10" height="7" rx="2" fill="#0f172a" />
        <rect x="2" y="-28" width="10" height="7" rx="2" fill="#0f172a" />
        <line x1="-2" y1="-25" x2="2" y2="-25" stroke="#fbbf24" strokeWidth="2" />
        <path d="M -5 -16 Q 0 -12 6 -16" fill="none" {...ST_THIN} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  usher: (uid) => (
    <VocabSvgCanvas bg="#1e2640">
      <defs>
        <linearGradient id={`${uid}-ubeam`} x1="142" y1="108" x2="246" y2="166" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Sloped theater aisle steps on right */}
      <polygon points="168,176 286,176 286,112 208,112" fill="#991b1b" {...ST} />
      {[128, 144, 160].map((sy, idx) => (
        <line key={sy} x1={202 - idx * 10} y1={sy} x2="286" y2={sy} stroke="#fbbf24" strokeWidth="2.4" />
      ))}
      {/* Row 1 aisle seat end */}
      <rect x="234" y="68" width="44" height="44" rx="8" fill="#dc2626" {...ST} />
      <circle cx="256" cy="90" r="10" fill="#fef3c7" {...ST_THIN} />
      <text x="256" y="94" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">1</text>

      {/* Flashlight cone guiding down to steps */}
      <polygon points="142,106 258,136 220,176 138,112" fill={`url(#${uid}-ubeam)`} className="vv-anim-rays" />

      {/* Friendly theater usher in burgundy vest & pillbox cap */}
      <g transform="translate(96 98)">
        <line x1="-8" y1="32" x2="-10" y2="68" {...ST} strokeWidth="6" />
        <line x1="8" y1="32" x2="10" y2="68" {...ST} strokeWidth="6" />
        {/* White sleeves & burgundy vest */}
        <path d="M -16 -2 L -28 16" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        <path d="M 16 -2 L 38 8" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        <path d="M -16 -6 L 16 -6 L 15 34 L -15 34 Z" fill="#9f1239" {...ST} />
        <polygon points="-6,-6 6,-6 0,8" fill="#ffffff" />
        <circle cx="0" cy="15" r="2" fill="#fbbf24" />
        <circle cx="0" cy="24" r="2" fill="#fbbf24" />
        {/* Ticket stub in left hand */}
        <rect x="-38" y="10" width="16" height="10" rx="2" transform="rotate(-18 -30 15)" fill="#fbbf24" {...ST_THIN} />
        {/* Flashlight in right hand */}
        <rect x="34" y="4" width="16" height="7" rx="2" transform="rotate(18 42 8)" fill="#334155" {...ST_THIN} />
        {/* Smiling head & usher pillbox hat */}
        <circle cx="0" cy="-24" r="14.5" fill="#fbd3b4" {...ST} />
        <rect x="-13" y="-44" width="26" height="11" rx="3" fill="#9f1239" {...ST} />
        <line x1="-13" y1="-36" x2="13" y2="-36" stroke="#fbbf24" strokeWidth="2.5" />
        <circle cx="-4" cy="-24" r="2" fill="#1e2f47" />
        <circle cx="5" cy="-24" r="2" fill="#1e2f47" />
        <path d="M -4 -17 Q 1 -13 6 -17" fill="none" {...ST_THIN} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  villain: () => (
    <VocabSvgCanvas bg="#1e1038">
      {/* Jagged ominous lightning bolt */}
      <polyline
        points="224,14 196,58 218,62 184,118"
        fill="none"
        stroke="#4ade80"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <polyline
        points="76,20 98,60 80,64 106,112"
        fill="none"
        stroke="#a855f7"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.65"
      />

      {/* High-collared sinister arch-villain */}
      <g transform="translate(152 108)">
        {/* Dramatic spiked high collar */}
        <path d="M -42 -48 L -18 -8 L 18 -8 L 42 -48 Q 0 -30 -42 -48 Z" fill="#581c87" {...ST} />
        {/* Flowing dark cloak */}
        <path d="M -28 -8 L 28 -8 L 46 68 L -46 68 Z" fill="#1e1b4b" {...ST} />
        <path d="M -12 -8 L 0 68 L 12 -8" fill="#7e22ce" {...ST_THIN} />
        {/* Head with cunning angled brows, curled mustache & pointed goatee */}
        <circle cx="0" cy="-26" r="16" fill="#e2e8f0" {...ST} />
        <path d="M -16 -32 Q 0 -48 16 -32 L 0 -26 Z" fill="#0f172a" />
        <line x1="-11" y1="-30" x2="-3" y2="-25" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="11" y1="-30" x2="3" y2="-25" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="-6" cy="-24" r="2.2" fill="#dc2626" />
        <circle cx="6" cy="-24" r="2.2" fill="#dc2626" />
        {/* Curled villain mustache & smirk */}
        <path d="M -14 -16 Q -6 -20 0 -17 Q 6 -20 14 -16" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="-3,-13 3,-13 0,-7" fill="#0f172a" />

        {/* Glowing green scheme orb between dark gloved hands */}
        <g className="vv-box vv-anim-pulse-ring">
          <circle cx="0" cy="22" r="16" fill="#4ade80" opacity="0.45" />
        </g>
        <circle cx="0" cy="22" r="11" fill="#86efac" stroke="#16a34a" strokeWidth="2.2" className="vv-box vv-anim-flame" />
        <path d="M -22 28 Q -18 12 -10 14" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 22 28 Q 18 12 10 14" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  actor: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-akey`} x1="242" y1="48" x2="132" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Rehearsal stage floor & red T-mark */}
      <ellipse cx="142" cy="164" rx="68" ry="12" fill="#e2e8f0" />
      <polygon points="236,48 248,60 184,172 96,162" fill={`url(#${uid}-akey)`} />
      <line x1="128" y1="164" x2="156" y2="164" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="142" y1="158" x2="142" y2="170" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />

      {/* Studio tripod key light on right */}
      <g transform="translate(246 56)">
        <line x1="0" y1="12" x2="0" y2="96" {...ST} strokeWidth="3" />
        <line x1="0" y1="96" x2="-18" y2="114" {...ST} strokeWidth="3" />
        <line x1="0" y1="96" x2="16" y2="114" {...ST} strokeWidth="3" />
        <polygon points="-14,-8 10,-4 10,12 -14,16" fill="#334155" {...ST} />
        <ellipse cx="-14" cy="4" rx="4" ry="11" fill="#fde047" {...ST_THIN} />
      </g>

      {/* Single expressive actor rehearsing with open script */}
      <g transform="translate(142 102)" className="vv-box vv-anim-float">
        <line x1="-8" y1="24" x2="-12" y2="58" {...ST} strokeWidth="5.5" />
        <line x1="8" y1="24" x2="12" y2="58" {...ST} strokeWidth="5.5" />
        <path d="M -16 -6 L 16 -6 L 14 26 L -14 26 Z" fill="#0d9488" {...ST} />
        {/* Left arm holding open script */}
        <path d="M -15 0 L -32 10" stroke="#0d9488" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M -48 2 L -32 8 L -32 24 L -48 18 Z" fill="#ffffff" {...ST_THIN} />
        <path d="M -32 8 L -18 2 L -18 18 L -32 24 Z" fill="#f1f5f9" {...ST_THIN} />
        {/* Right arm raised in dramatic gesture */}
        <path d="M 15 -2 Q 34 -14 30 -32" fill="none" stroke="#0d9488" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="30" cy="-35" r="5" fill="#fbd3b4" {...ST_THIN} />
        {/* Expressive head */}
        <circle cx="0" cy="-24" r="14.5" fill="#fbd3b4" {...ST} />
        <path d="M -14 -27 Q 0 -44 15 -26" fill="#78350f" {...ST} />
        <circle cx="-4" cy="-25" r="2" fill="#1e2f47" />
        <circle cx="5" cy="-25" r="2" fill="#1e2f47" />
        <ellipse cx="1" cy="-17" rx="3.5" ry="4" fill="#991b1b" />
      </g>

      {/* Small theater mask badge in top-left */}
      <g transform="translate(56 48)">
        <circle cx="0" cy="0" r="20" fill="#dbeafe" {...ST_THIN} />
        <path d="M -9 -10 Q 0 -13 9 -10 C 10 2 6 11 0 13 C -6 11 -10 2 -9 -10 Z" fill="#fde68a" {...ST_THIN} />
        <path d="M -5 2 Q 0 6 5 2" fill="none" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  character: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />

      {/* Open script / story book on left */}
      <g transform="translate(68 112)">
        <path d="M -42 -26 Q -20 -32 0 -22 L 0 28 Q -20 18 -42 24 Z" fill="#ffffff" {...ST} />
        <path d="M 42 -26 Q 20 -32 0 -22 L 0 28 Q 20 18 42 24 Z" fill="#f8fafc" {...ST} />
        <line x1="-32" y1="-12" x2="-8" y2="-8" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-32" y1="-2" x2="-10" y2="2" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="8" y1="-8" x2="32" y2="-12" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="8" y1="2" x2="28" y2="-2" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Dotted imagination trail connecting page to costumed story character */}
      <path
        d="M 96 92 C 118 62 138 62 156 76"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="2.8"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <StarFourPoint cx={126} cy={62} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Circular film-sprocket character portrait medallion on right */}
      <circle cx="206" cy="94" r="56" fill="#dbeafe" stroke="#285bcc" strokeWidth="3.5" />
      <circle cx="206" cy="94" r="48" fill="#fef3c7" stroke="#93c5fd" strokeWidth="1.8" />

      {/* Vivid costumed adventure/pirate character persona inside medallion */}
      <g transform="translate(206 106)" className="vv-box vv-anim-float">
        <path d="M -26 28 C -24 6 -14 -2 0 -2 C 14 -2 24 6 26 28 Z" fill="#dc2626" {...ST} />
        <path d="M -8 -2 L 0 24 L 8 -2" fill="#fef9c3" {...ST_THIN} />
        <circle cx="0" cy="-18" r="15" fill="#dfa378" {...ST} />
        {/* Eye-patch & jaunty grin */}
        <line x1="-13" y1="-24" x2="14" y2="-18" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="-5" cy="-20" r="4" fill="#1e2f47" />
        <circle cx="6" cy="-20" r="2.2" fill="#1e2f47" />
        <path d="M -5 -11 Q 2 -6 8 -12" fill="none" {...ST_THIN} strokeWidth="2.2" />
        {/* Feathered cavalier tricorn hat */}
        <path d="M -26 -28 Q 0 -48 26 -28 Q 0 -22 -26 -28 Z" fill="#1e293b" {...ST} />
        <path d="M 8 -36 Q 26 -52 32 -34 Q 20 -32 8 -36 Z" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Theaters, seating, and tickets (12 terms)
     ======================================================================== */

  'balcony (theater)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side-angled cross-section of a 2-tier theater */}
      <rect x="20" y="20" width="264" height="152" rx="12" fill="#ffffff" {...ST} />
      {/* Dimmed stage on left */}
      <rect x="28" y="42" width="46" height="98" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
      <path d="M 28 42 L 52 42 Q 46 86 40 140 L 28 140 Z" fill="#fca5a5" stroke="#ef4444" strokeWidth="1.6" />
      <rect x="28" y="136" width="54" height="24" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />

      {/* Dimmed ground-floor seating below */}
      {[106, 140, 174, 208, 242].map((gx) => (
        <rect key={gx} x={gx} y="138" width="22" height="20" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
      ))}

      {/* BRIGHT FOCAL UPPER OVERHANGING BALCONY TIER */}
      <g>
        {/* Highlighted glow zone */}
        <rect x="132" y="34" width="144" height="76" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="5 4" />
        {/* Cantilevered balcony deck & ornate front rail */}
        <path d="M 140 86 L 272 64 L 272 98 L 166 104 Q 142 104 140 86 Z" fill="#b45309" {...ST} />
        <path d="M 140 72 L 156 72 L 156 88 L 140 88 Z" fill="#fbbf24" {...ST} />
        {/* Stepped upper balcony seats */}
        {[
          { x: 164, y: 66 },
          { x: 198, y: 58 },
          { x: 232, y: 50 },
        ].map((bs) => (
          <rect key={bs.x} x={bs.x} y={bs.y} width="24" height="20" rx="5" fill="#ef4444" {...ST} />
        ))}
      </g>

      {/* Focal pointer arrow to overhanging balcony */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={90} y1={72} x2={126} y2={72} color="#ef4444" width={3.8} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'box office': () => (
    <VocabSvgCanvas bg="#fefaf2">
      <GroundShadow cx={152} cy={172} rx={100} ry={8} />

      {/* Ornate classic box office booth */}
      <rect x="76" y="22" width="152" height="146" rx="10" fill="#7c2d12" {...ST} />
      {/* Lighted marquee top */}
      <rect x="68" y="18" width="168" height="24" rx="6" fill="#dc2626" {...ST} />
      {[82, 105, 128, 152, 176, 199, 222].map((bx, i) => (
        <circle
          key={bx}
          cx={bx}
          cy="30"
          r="3.8"
          fill="#fef08a"
          className={i % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
        />
      ))}

      {/* Price plaque on left pillar */}
      <rect x="82" y="64" width="24" height="34" rx="3" fill="#fef3c7" {...ST_THIN} />
      <text x="94" y="85" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">$12</text>

      {/* Arched brass-trimmed glass ticket window */}
      <path d="M 112 130 L 112 78 A 40 36 0 0 1 192 78 L 192 130 Z" fill="#e0f2fe" stroke="#fbbf24" strokeWidth="4" />
      {/* Clerk inside booth */}
      <path d="M 134 128 C 136 108 168 108 170 128 Z" fill="#2563eb" {...ST_THIN} />
      <circle cx="152" cy="94" r="12" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 140 91 Q 152 79 164 91" fill="#451a03" />
      {/* Circular brass speak-hole grille */}
      <circle cx="152" cy="76" r="9" fill="none" stroke="#d97706" strokeWidth="1.8" />
      <line x1="143" y1="76" x2="161" y2="76" stroke="#d97706" strokeWidth="1.4" />
      <line x1="152" y1="67" x2="152" y2="85" stroke="#d97706" strokeWidth="1.4" />

      {/* Brass counter & curved ticket pass-through slot */}
      <path d="M 136 130 A 16 10 0 0 1 168 130 Z" fill="#1e2f47" />
      <rect x="68" y="128" width="168" height="10" rx="4" fill="#fbbf24" {...ST} />

      {/* Golden tickets sliding out to buyer's hand */}
      <g className="vv-box vv-anim-float">
        <rect x="148" y="118" width="26" height="14" rx="2" transform="rotate(-12 161 125)" fill="#fde047" {...ST_THIN} />
        <rect x="156" y="122" width="26" height="14" rx="2" transform="rotate(6 169 129)" fill="#fbbf24" {...ST_THIN} />
      </g>
      {/* Buyer hand reaching from right */}
      <path d="M 254 144 L 196 134" stroke="#dfa378" strokeWidth="10" strokeLinecap="round" />
      <circle cx="192" cy="133" r="6" fill="#dfa378" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'movie theater / cinema (also used in the U.S.)': (uid) => (
    <VocabSvgCanvas bg="#0b132b">
      <defs>
        <linearGradient id={`${uid}-pcone`} x1="152" y1="6" x2="152" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Giant glowing cinema widescreen */}
      <rect x="44" y="22" width="216" height="88" rx="6" fill="#38bdf8" stroke="#94a3b8" strokeWidth="2.6" />
      {/* Epic mountain sunset landscape on screen */}
      <rect x="48" y="26" width="208" height="80" rx="4" fill="#fde68a" />
      <circle cx="182" cy="54" r="16" fill="#f97316" />
      <polygon points="48,106 106,56 162,106" fill="#312e81" />
      <polygon points="124,106 188,62 256,106" fill="#1e1b4b" />

      {/* Overhead projector light beam from back booth */}
      <rect x="142" y="2" width="20" height="8" rx="2" fill="#bae6fd" />
      <polygon points="144,10 160,10 254,24 50,24" fill={`url(#${uid}-pcone)`} className="vv-anim-rays" />

      {/* Plush stadium cinema seats & silhouettes in foreground */}
      {[54, 104, 154, 204, 254].map((sx, i) => (
        <g key={sx}>
          <rect x={sx - 21} y="128" width="42" height="32" rx="7" fill="#991b1b" {...ST} />
          {i === 1 || i === 2 || i === 3 ? (
            <circle cx={sx} cy="122" r="11" fill="#090d16" stroke="#334155" strokeWidth="1.5" />
          ) : null}
        </g>
      ))}
      {[36, 94, 152, 210, 268].map((sx) => (
        <rect key={sx} x={sx - 24} y="154" width="48" height="38" rx="8" fill="#dc2626" {...ST} />
      ))}
      {/* Popcorn bucket held in center seat */}
      <polygon points="168,140 182,140 180,156 170,156" fill="#fef3c7" {...ST_THIN} />
      <circle cx="175" cy="138" r="5" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  circle: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Overhead horseshoe theater plan highlighting the curved Dress Circle tier */}
      <GroundShadow cx={152} cy={176} rx={104} ry={7} />
      <rect x="34" y="14" width="236" height="158" rx="18" fill="#ffffff" {...ST} />

      {/* Stage at top */}
      <path d="M 92 22 L 212 22 L 204 46 Q 152 54 100 46 Z" fill="#b47b4c" {...ST} />
      <path d="M 92 22 L 212 22 L 212 30 L 92 30 Z" fill="#dc2626" {...ST_THIN} />

      {/* Muted flat ground-floor stalls in center */}
      <rect x="108" y="60" width="88" height="44" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
      <line x1="116" y1="72" x2="188" y2="72" stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1="116" y1="84" x2="188" y2="84" stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1="116" y1="96" x2="188" y2="96" stroke="#cbd5e1" strokeWidth="2.5" />

      {/* BRIGHT FOCAL CURVED HORSESHOE CIRCLE TIER */}
      <path
        d="M 64 56 A 88 84 0 0 0 240 56 L 208 56 A 56 54 0 0 1 96 56 Z"
        fill="#fbbf24"
        stroke="#285bcc"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Concentric curved seat rows inside the Circle */}
      <path d="M 76 62 A 76 72 0 0 0 228 62" fill="none" stroke="#b45309" strokeWidth="2.4" strokeDasharray="8 4" />
      <path d="M 86 60 A 66 63 0 0 0 218 60" fill="none" stroke="#dc2626" strokeWidth="2.4" strokeDasharray="7 4" />

      {/* Bouncing pointer arrow aimed right into the curved Circle tier */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={94} x2={152} y2={122} color="#285bcc" width={3.8} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  multiplex: () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={170} rx={124} ry={8} />

      {/* Sleek modern multi-screen cinema complex */}
      <rect x="22" y="36" width="260" height="128" rx="10" fill="#1e293b" {...ST} />
      <rect x="18" y="28" width="268" height="16" rx="5" fill="#2563eb" {...ST} />
      <line x1="28" y1="36" x2="276" y2="36" stroke="#38bdf8" strokeWidth="2.6" />

      {/* Four side-by-side numbered cinema auditoriums */}
      {[
        { x: 34, num: '1', bg: '#ef4444' },
        { x: 96, num: '2', bg: '#f59e0b' },
        { x: 158, num: '3', bg: '#10b981' },
        { x: 220, num: '4', bg: '#ec4899' },
      ].map((hall) => (
        <g key={hall.num} transform={`translate(${hall.x} 54)`}>
          {/* Mini glowing screen poster */}
          <rect x="0" y="0" width="50" height="34" rx="5" fill={hall.bg} {...ST_THIN} />
          <circle cx="25" cy="17" r="10" fill="#ffffff" {...ST_THIN} />
          <text x="25" y="21" textAnchor="middle" fill="#1e2f47" fontSize="11.5" fontWeight="800">{hall.num}</text>
          {/* Double hall entrance doors */}
          <rect x="5" y="44" width="40" height="66" rx="3" fill="#cbd5e1" {...ST_THIN} />
          <line x1="25" y1="44" x2="25" y2="110" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="10" y="52" width="10" height="18" rx="2" fill="#38bdf8" />
          <rect x="30" y="52" width="10" height="18" rx="2" fill="#38bdf8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'opera house': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Shimmering harbour water */}
      <rect x="0" y="138" width="304" height="54" fill="#0284c7" />
      <line x1="36" y1="154" x2="112" y2="154" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="168" y1="162" x2="258" y2="162" stroke="#fde68a" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave-delay" />
      <line x1="88" y1="174" x2="196" y2="174" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />

      {/* Iconic interlocking soaring white shell-vault roofs */}
      {/* Back shell */}
      <path d="M 52 122 Q 56 64 112 46 Q 108 92 122 122 Z" fill="#e2e8f0" {...ST} />
      {/* Tall main shell */}
      <path d="M 88 122 Q 98 38 168 24 Q 158 80 174 122 Z" fill="#ffffff" {...ST} />
      <path d="M 134 122 L 158 66 L 172 122 Z" fill="#f59e0b" {...ST_THIN} />
      {/* Third shell */}
      <path d="M 152 122 Q 164 54 224 42 Q 214 88 226 122 Z" fill="#f8fafc" {...ST} />
      <path d="M 192 122 L 212 76 L 224 122 Z" fill="#fbbf24" {...ST_THIN} />
      {/* Front right shell */}
      <path d="M 208 122 Q 222 76 264 68 Q 256 100 264 122 Z" fill="#ffffff" {...ST} />

      {/* Warm sandstone podium terrace */}
      <polygon points="24,138 36,120 272,120 282,138" fill="#d6d3d1" {...ST} />
      <line x1="36" y1="128" x2="274" y2="128" stroke="#78716c" strokeWidth="1.8" />

      {/* Classical golden lyre emblem badge in upper-left */}
      <g transform="translate(52 44)">
        <circle cx="0" cy="0" r="18" fill="#ffffff" {...ST_THIN} />
        <path d="M -8 -8 C -12 4 -6 10 0 10 C 6 10 12 4 8 -8" fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="-8" y1="-8" x2="8" y2="-8" stroke="#d97706" strokeWidth="2.2" />
        <line x1="-3" y1="-8" x2="-3" y2="9" stroke="#fbbf24" strokeWidth="1.5" />
        <line x1="3" y1="-8" x2="3" y2="9" stroke="#fbbf24" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'orchestra pit': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Raised stage on left (muted context) */}
      <rect x="16" y="54" width="76" height="114" rx="4" fill="#d6d3d1" stroke="#64748b" strokeWidth="2" />
      <rect x="16" y="46" width="84" height="12" rx="3" fill="#b47b4c" {...ST} />
      <path d="M 16 18 L 42 18 Q 38 34 34 46 L 16 46 Z" fill="#fca5a5" stroke="#ef4444" strokeWidth="1.6" />

      {/* Audience seats on right (muted context) */}
      <rect x="216" y="88" width="72" height="80" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <rect x="224" y="66" width="24" height="24" rx="5" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.8" />
      <rect x="256" y="60" width="24" height="24" rx="5" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.8" />

      {/* BRIGHT SUNKEN ORCHESTRA PIT IN CENTER */}
      <path
        d="M 92 86 L 92 168 L 216 168 L 216 88"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <line x1="92" y1="86" x2="216" y2="86" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 4" />

      {/* Conductor waving baton + cello & music stand inside pit */}
      <MusicNote x={122} y={76} color="#285bcc" className="vv-anim-float" />
      <g transform="translate(142 138)">
        <path d="M -14 28 C -12 8 12 8 14 28 Z" fill="#1e2f47" {...ST_THIN} />
        <circle cx="0" cy="-4" r="10" fill="#fbd3b4" {...ST_THIN} />
        {/* Waving conductor baton */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '10px 8px' }}>
          <line x1="10" y1="8" x2="28" y2="-14" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
      {/* Music stand & cello neck in pit */}
      <line x1="176" y1="138" x2="176" y2="166" {...ST_THIN} />
      <polygon points="166,132 186,126 186,138 166,142" fill="#1e2f47" />
      <g transform="translate(198 136) rotate(22)">
        <ellipse cx="0" cy="14" rx="9" ry="13" fill="#b45309" {...ST_THIN} />
        <line x1="0" y1="-16" x2="0" y2="4" stroke="#78350f" strokeWidth="3" />
      </g>

      {/* Focal arrow pointing straight down into the sunken pit */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={154} y1={22} x2={154} y2={66} color="#d97706" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'orchestra seating': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Cutaway seating diagram highlighting main ground-floor orchestra seating */}
      <rect x="26" y="14" width="252" height="164" rx="14" fill="#ffffff" {...ST} />

      {/* Stage at top */}
      <path d="M 78 22 L 226 22 L 218 46 Q 152 54 86 46 Z" fill="#b47b4c" {...ST} />
      <path d="M 78 22 L 106 22 L 100 44 L 78 42 Z" fill="#dc2626" {...ST_THIN} />
      <path d="M 226 22 L 198 22 L 204 44 L 226 42 Z" fill="#dc2626" {...ST_THIN} />

      {/* Muted upper balcony at bottom for contrast */}
      <path d="M 56 144 Q 152 162 248 144 L 242 168 Q 152 178 62 168 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* BRIGHT HIGHLIGHTED MAIN-FLOOR ORCHESTRA SEATING */}
      <rect x="68" y="58" width="168" height="78" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="3.2" />
      {[68, 88, 108].map((ry, rIdx) => (
        <g key={ry}>
          {[80, 108, 136, 170, 198].map((rx) => (
            <rect
              key={rx}
              x={rx + (rIdx % 2)}
              y={ry}
              width="20"
              height="14"
              rx="4"
              fill="#2563eb"
              stroke="#1e3a8a"
              strokeWidth="1.6"
            />
          ))}
        </g>
      ))}

      {/* Focal pointer arrow to main orchestra seating */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={34} y1={97} x2={62} y2={97} color="#285bcc" width={3.8} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  stalls: () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Dark overhanging upper circle ceiling across top to show we are down in the ground-floor stalls */}
      <path d="M 0 0 L 304 0 L 304 34 Q 152 46 0 34 Z" fill="#090d16" />
      <line x1="0" y1="34" x2="304" y2="34" stroke="#475569" strokeWidth="2" />

      {/* Distant lit stage apron ahead */}
      <rect x="68" y="46" width="168" height="22" rx="3" fill="#fde68a" {...ST_THIN} />
      <rect x="56" y="64" width="192" height="10" rx="2" fill="#b47b4c" {...ST_THIN} />

      {/* Central red carpet stalls aisle */}
      <polygon points="134,76 170,76 196,184 108,184" fill="#991b1b" />

      {/* Highlight frame around enclosed ground-floor stalls rows */}
      <rect x="24" y="78" width="256" height="98" rx="10" fill="none" stroke="#fbbf24" strokeWidth="2.8" strokeDasharray="6 4" />

      {/* Left & right ground-floor stalls blocks with wooden stall-end partitions */}
      {[
        { y: 86, lx: 44, rx: 180, w: 80, rowNum: '1' },
        { y: 126, lx: 32, rx: 190, w: 82, rowNum: '2' },
      ].map((r) => (
        <g key={r.y}>
          {/* Left stall block */}
          <rect x={r.lx} y={r.y} width={r.w} height="32" rx="6" fill="#dc2626" {...ST} />
          <line x1={r.lx + 27} y1={r.y} x2={r.lx + 27} y2={r.y + 32} stroke="#7f1d1d" strokeWidth="2" />
          <line x1={r.lx + 54} y1={r.y} x2={r.lx + 54} y2={r.y + 32} stroke="#7f1d1d" strokeWidth="2" />
          {/* Wooden stall end panel */}
          <rect x={r.lx + r.w - 10} y={r.y + 4} width="12" height="30" rx="3" fill="#b45309" {...ST_THIN} />
          <text x={r.lx + r.w - 4} y={r.y + 23} textAnchor="middle" fill="#fef3c7" fontSize="9" fontWeight="800">{r.rowNum}</text>

          {/* Right stall block */}
          <rect x={r.rx} y={r.y} width={r.w} height="32" rx="6" fill="#dc2626" {...ST} />
          <line x1={r.rx + 27} y1={r.y} x2={r.rx + 27} y2={r.y + 32} stroke="#7f1d1d" strokeWidth="2" />
          <line x1={r.rx + 54} y1={r.y} x2={r.rx + 54} y2={r.y + 32} stroke="#7f1d1d" strokeWidth="2" />
          <rect x={r.rx - 2} y={r.y + 4} width="12" height="30" rx="3" fill="#b45309" {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  theater: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />

      {/* Classic neoclassical playhouse building facade */}
      <rect x="48" y="44" width="208" height="124" rx="4" fill="#b91c1c" {...ST} />
      {/* Pediment roof */}
      <polygon points="40,46 152,14 264,46" fill="#f1f5f9" {...ST} />
      <polygon points="62,42 152,20 242,42" fill="#e2e8f0" />

      {/* Cream limestone pilasters */}
      {[56, 102, 190, 236].map((px) => (
        <rect key={px} x={px} y="46" width="12" height="122" fill="#f8fafc" {...ST_THIN} />
      ))}

      {/* Twin masks medallion above marquee */}
      <circle cx="152" cy="58" r="16" fill="#fef3c7" {...ST} />
      <circle cx="146" cy="57" r="6" fill="#fde047" {...ST_THIN} />
      <circle cx="158" cy="59" r="6" fill="#93c5fd" {...ST_THIN} />

      {/* Glowing golden theater marquee canopy */}
      <rect x="68" y="78" width="168" height="28" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
      {[78, 98, 118, 138, 158, 178, 198, 218, 228].map((mx, idx) => (
        <circle
          key={mx}
          cx={mx}
          cy="92"
          r="3.2"
          fill="#f59e0b"
          className={idx % 2 === 0 ? 'vv-box vv-anim-twinkle' : undefined}
        />
      ))}

      {/* Three arched brass-and-glass theater doors */}
      {[86, 134, 182].map((dx) => (
        <path key={dx} d={`M ${dx} 168 L ${dx} 126 A 18 16 0 0 1 ${dx + 36} 126 L ${dx + 36} 168 Z`} fill="#fde68a" {...ST} />
      ))}
      <polygon points="130,168 174,168 184,182 120,182" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  showtime: () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />

      {/* Analog clock on left showing upcoming 7:30 showtime */}
      <AnalogClockDial
        cx={88}
        cy={98}
        r={48}
        hourAngle={225}
        minuteAngle={180}
        secondAngle={60}
        animateSecond={true}
        rimColor="#285bcc"
        sectorStart={150}
        sectorEnd={180}
      />

      {/* Digital cinema schedule board on right (pure numbers, zero English words) */}
      <rect x="154" y="32" width="124" height="132" rx="12" fill="#0f1d3a" {...ST} />
      <rect x="154" y="32" width="124" height="28" rx="12" fill="#1e3a8a" />
      {/* Mini spinning film reel icon in header */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '176px 46px' }}>
        <circle cx="176" cy="46" r="8" fill="#cbd5e1" {...ST_THIN} />
        <circle cx="176" cy="46" r="2" fill="#1e2f47" />
      </g>
      <StarFourPoint cx={256} cy={46} r={6} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Three numeric time slots */}
      <rect x="166" y="68" width="100" height="24" rx="6" fill="#1e293b" />
      <text x="216" y="84" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="700">17:00</text>

      {/* Active highlighted showtime */}
      <rect x="166" y="98" width="100" height="26" rx="6" fill="#fbbf24" stroke="#fef08a" strokeWidth="2" />
      <polygon points="176,106 176,116 185,111" fill="#1e2f47" />
      <text x="222" y="115" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">19:30</text>

      <rect x="166" y="130" width="100" height="24" rx="6" fill="#1e293b" />
      <text x="216" y="146" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="700">22:00</text>
    </VocabSvgCanvas>
  ),

  ticket: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={98} ry={9} />
      <StarFourPoint cx={66} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={244} cy={138} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Oversized perforated golden admission ticket */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(152 94) rotate(-9)">
          <path
            d="M -96 -44 L 96 -44 L 96 -12 A 12 12 0 0 0 96 12 L 96 44 L -96 44 L -96 12 A 12 12 0 0 0 -96 -12 Z"
            fill="#fbbf24"
            {...ST}
          />
          <rect x="-84" y="-34" width="114" height="68" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
          {/* Perforation tear line */}
          <line x1="42" y1="-42" x2="42" y2="42" stroke="#1e2f47" strokeWidth="2.2" strokeDasharray="5 5" />

          {/* Coral star & mini film icon on main body */}
          <rect x="-74" y="-24" width="44" height="48" rx="5" fill="#ef4444" {...ST_THIN} />
          <polygon
            points="-52,-14 -48,-4 -37,-4 -45,2 -42,12 -52,6 -62,12 -59,2 -67,-4 -56,-4"
            fill="#fef08a"
          />
          {/* Numeric seat badge & decorative lines */}
          <line x1="-18" y1="-16" x2="20" y2="-16" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="-18" y1="-4" x2="12" y2="-4" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="-18" y="8" width="32" height="18" rx="4" fill="#285bcc" />
          <text x="-2" y="21" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">12</text>

          {/* Barcode stripes on tear-off stub */}
          {[-24, -15, -8, 0, 9, 17, 24].map((by, idx) => (
            <line
              key={by}
              x1="54"
              y1={by}
              x2="80"
              y2={by}
              stroke="#1e2f47"
              strokeWidth={idx % 2 === 0 ? 3 : 1.6}
            />
          ))}
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Performance and audience response (4 terms)
     ======================================================================== */

  applause: () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Radiating clap sound rings */}
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="152" cy="96" r="46" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="10 8" />
        <circle cx="152" cy="96" r="64" fill="none" stroke="#f97316" strokeWidth="2.2" strokeDasharray="8 10" />
      </g>

      {/* Impact burst lines around top of hands */}
      {[
        [152, 24, 152, 40],
        [114, 34, 124, 48],
        [190, 34, 180, 48],
        [92, 62, 108, 68],
        [212, 62, 196, 68],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      ))}

      {/* Smaller background clapping hands */}
      <g transform="translate(60 144) scale(0.55)" opacity="0.75">
        <ellipse cx="-6" cy="0" rx="14" ry="22" transform="rotate(-18)" fill="#fbd3b4" {...ST} />
        <ellipse cx="8" cy="2" rx="14" ry="22" transform="rotate(18)" fill="#dfa378" {...ST} />
      </g>
      <g transform="translate(244 144) scale(0.55)" opacity="0.75">
        <ellipse cx="-6" cy="0" rx="14" ry="22" transform="rotate(-18)" fill="#dfa378" {...ST} />
        <ellipse cx="8" cy="2" rx="14" ry="22" transform="rotate(18)" fill="#fbd3b4" {...ST} />
      </g>

      {/* Center pair of clapping hands */}
      <g className="vv-box vv-anim-heartbeat">
        {/* Left hand & cuff */}
        <g transform="translate(138 106) rotate(-18)">
          <rect x="-15" y="26" width="28" height="22" rx="4" fill="#2563eb" {...ST} />
          <path
            d="M -14 26 L -16 -8 C -16 -22 -8 -24 -6 -10 L -5 -28 C -4 -36 3 -36 3 -26 L 4 -30 C 5 -38 12 -36 11 -24 L 13 -22 C 16 -28 21 -24 19 -12 L 16 14 Q 24 4 28 10 Q 30 18 14 28 Z"
            fill="#fbd3b4"
            {...ST}
          />
        </g>
        {/* Right hand & cuff */}
        <g transform="translate(166 108) rotate(18)">
          <rect x="-13" y="26" width="28" height="22" rx="4" fill="#ef4444" {...ST} />
          <path
            d="M 14 26 L 16 -8 C 16 -22 8 -24 6 -10 L 5 -28 C 4 -36 -3 -36 -3 -26 L -4 -30 C -5 -38 -12 -36 -11 -24 L -13 -22 C -16 -28 -21 -24 -19 -12 L -16 14 Q -24 4 -28 10 Q -30 18 -14 28 Z"
            fill="#dfa378"
            {...ST}
          />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  encore: (uid) => (
    <VocabSvgCanvas bg="#2a1429">
      <defs>
        <linearGradient id={`${uid}-enc`} x1="132" y1="12" x2="132" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <rect x="0" y="152" width="304" height="40" fill="#78350f" {...ST} />
      <polygon points="104,0 160,0 188,164 76,164" fill={`url(#${uid}-enc)`} />

      {/* Parting red curtains as performer returns */}
      <path d="M 0 0 L 82 0 Q 68 82 48 154 L 0 154 Z" fill="#dc2626" {...ST} />
      <path d="M 304 0 L 194 0 Q 212 82 246 154 L 304 154 Z" fill="#dc2626" {...ST} />

      {/* Performer bowing graciously in spotlight */}
      <g transform="translate(132 108)">
        <line x1="-6" y1="18" x2="-8" y2="46" {...ST} strokeWidth="5.5" />
        <line x1="6" y1="18" x2="8" y2="46" {...ST} strokeWidth="5.5" />
        <path d="M -14 -8 L 16 -4 L 12 22 L -12 22 Z" fill="#1e293b" {...ST} />
        <polygon points="-4,-6 6,-5 1,10" fill="#ffffff" />
        <path d="M 14 -2 L 32 8" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        <circle cx="8" cy="-18" r="12.5" fill="#fbd3b4" {...ST} />
        <path d="M -3 -22 Q 10 -34 20 -18" fill="#451a03" {...ST_THIN} />
      </g>

      {/* Red roses tossed onto stage */}
      <g className="vv-box vv-anim-float">
        <line x1="68" y1="126" x2="90" y2="112" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="92" cy="110" r="6.5" fill="#e11d48" {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <line x1="182" y1="138" x2="162" y2="124" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="160" cy="122" r="6.5" fill="#f43f5e" {...ST_THIN} />
      </g>

      {/* Golden replay / +1 badge signaling "one more performance!" */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="232" cy="58" r="26" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
        <path d="M 216 52 A 17 17 0 1 1 218 68" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        <polygon points="212,56 222,54 217,44" fill="#d97706" />
        <text x="233" y="63" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">+1</text>
      </g>
    </VocabSvgCanvas>
  ),

  performance: (uid) => (
    <VocabSvgCanvas bg="#17153b">
      <defs>
        <linearGradient id={`${uid}-pf1`} x1="48" y1="0" x2="152" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`${uid}-pf2`} x1="256" y1="0" x2="152" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points="32,0 84,0 202,164 88,164" fill={`url(#${uid}-pf1)`} />
      <polygon points="220,0 272,0 216,164 102,164" fill={`url(#${uid}-pf2)`} />
      <ellipse cx="152" cy="162" rx="112" ry="18" fill="#312e81" stroke="#818cf8" strokeWidth="2.5" />

      {/* Sweeping silk performance ribbon */}
      <path
        d="M 188 74 C 236 46 266 96 226 116 C 194 132 238 148 264 134"
        fill="none"
        stroke="#ec4899"
        strokeWidth="4.5"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <MusicNote x={72} y={76} color="#fbbf24" beamed className="vv-anim-float" />
      <StarFourPoint cx={152} cy={42} r={8} fill="#fef08a" className="vv-anim-twinkle" />

      {/* Passionate violinist on left */}
      <g transform="translate(116 112)">
        <line x1="-6" y1="20" x2="-10" y2="48" {...ST} strokeWidth="5" />
        <line x1="6" y1="20" x2="10" y2="48" {...ST} strokeWidth="5" />
        <path d="M -14 -8 L 14 -8 L 12 22 L -12 22 Z" fill="#2563eb" {...ST} />
        <circle cx="0" cy="-22" r="12" fill="#fbd3b4" {...ST} />
        <path d="M -12 -24 Q 0 -38 12 -24" fill="#1e293b" />
        {/* Violin & swinging bow */}
        <ellipse cx="18" cy="-10" rx="11" ry="6" transform="rotate(-18 18 -10)" fill="#d97706" {...ST_THIN} />
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '-8px -2px' }}>
          <line x1="-8" y1="-2" x2="32" y2="-22" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Leaping expressive dancer on right */}
      <g transform="translate(188 104)" className="vv-box vv-anim-float">
        <path d="M -4 18 L -22 42 M 6 18 L 24 32" stroke="#dfa378" strokeWidth="5" strokeLinecap="round" />
        <path d="M -10 -10 L 10 -10 L 18 20 L -16 20 Z" fill="#f43f5e" {...ST} />
        <path d="M -10 -6 L -26 -20 M 10 -6 L 22 -28" stroke="#dfa378" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="0" cy="-22" r="11.5" fill="#dfa378" {...ST} />
        <path d="M -11 -24 Q 0 -38 12 -22" fill="#451a03" />
      </g>
    </VocabSvgCanvas>
  ),

  'standing ovation': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Warm golden stage glow across top */}
      <rect x="0" y="0" width="304" height="32" fill="#fbbf24" opacity="0.28" />
      <rect x="52" y="8" width="200" height="8" rx="4" fill="#fef08a" />

      {/* Upward standing arrows on left & right */}
      <DirectionArrow x1={26} y1={138} x2={26} y2={68} color="#fbbf24" width={3.6} head={9} />
      <DirectionArrow x1={278} y1={138} x2={278} y2={68} color="#fbbf24" width={3.6} head={9} />

      {/* Theater seats with cushions folded UP while every spectator stands tall cheering! */}
      {[64, 108, 152, 196, 240].map((sx, idx) => {
        const coat = ['#2563eb', '#f59e0b', '#ef4444', '#10b981', '#8b5cf6'][idx]
        const skin = idx % 2 === 0 ? '#fbd3b4' : '#dfa378'
        return (
          <g key={sx}>
            {/* Seat frame with flipped-up cushion */}
            <rect x={sx - 18} y="138" width="36" height="38" rx="5" fill="#991b1b" {...ST} />
            <rect x={sx - 14} y="146" width="28" height="10" rx="3" fill="#dc2626" {...ST_THIN} />

            {/* Full-height standing audience figure with raised clapping arms */}
            <g className={idx % 2 === 0 ? 'vv-box vv-anim-bounce' : 'vv-box vv-anim-float'}>
              <line x1={sx - 5} y1="126" x2={sx - 6} y2="174" {...ST} strokeWidth="5" />
              <line x1={sx + 5} y1="126" x2={sx + 6} y2="174" {...ST} strokeWidth="5" />
              {/* Both arms raised high above shoulders */}
              <path d={`M ${sx - 11} 96 L ${sx - 15} 66 L ${sx - 4} 56`} fill="none" stroke={coat} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M ${sx + 11} 96 L ${sx + 15} 66 L ${sx + 4} 56`} fill="none" stroke={coat} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={sx} cy="54" r="5" fill={skin} {...ST_THIN} />
              <path d={`M ${sx - 13} 92 L ${sx + 13} 92 L ${sx + 11} 130 L ${sx - 11} 130 Z`} fill={coat} {...ST} />
              <circle cx={sx} cy="78" r="10.5" fill={skin} {...ST} />
              <path d={`M ${sx - 10} 76 Q ${sx} 64 ${sx + 10} 76`} fill={idx % 2 === 0 ? '#451a03' : '#0f172a'} />
            </g>
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: On screen and on stage (15 terms)
     ======================================================================== */

  costumes: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Rolling backstage wardrobe rack */}
      <line x1="48" y1="44" x2="208" y2="44" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="54" y1="44" x2="54" y2="162" stroke="#64748b" strokeWidth="4" />
      <line x1="202" y1="44" x2="202" y2="162" stroke="#64748b" strokeWidth="4" />
      <line x1="42" y1="162" x2="214" y2="162" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="54" cy="167" r="4" fill="#1e2f47" />
      <circle cx="202" cy="167" r="4" fill="#1e2f47" />

      {/* Costume 1: Royal crimson cape with ermine collar */}
      <g transform="translate(82 44)">
        <path d="M 0 0 L 0 10 M -12 18 L 0 10 L 12 18" fill="none" {...ST_THIN} />
        <path d="M -16 18 L 16 18 L 24 104 L -24 104 Z" fill="#dc2626" {...ST} />
        <rect x="-18" y="16" width="36" height="10" rx="5" fill="#ffffff" {...ST_THIN} />
        <circle cx="-8" cy="21" r="1.4" fill="#1e2f47" />
        <circle cx="0" cy="21" r="1.4" fill="#1e2f47" />
        <circle cx="8" cy="21" r="1.4" fill="#1e2f47" />
      </g>

      {/* Costume 2: Emerald Renaissance puffed-sleeve gown */}
      <g transform="translate(132 44)">
        <path d="M 0 0 L 0 10 M -12 18 L 0 10 L 12 18" fill="none" {...ST_THIN} />
        <circle cx="-15" cy="26" r="8" fill="#34d399" {...ST_THIN} />
        <circle cx="15" cy="26" r="8" fill="#34d399" {...ST_THIN} />
        <path d="M -12 18 L 12 18 L 8 46 L 24 106 L -24 106 L -8 46 Z" fill="#10b981" {...ST} />
        <polygon points="-6,18 6,18 3,44 -3,44" fill="#fde047" />
      </g>

      {/* Costume 3: Diamond jester / hero tunic */}
      <g transform="translate(178 44)">
        <path d="M 0 0 L 0 10 M -12 18 L 0 10 L 12 18" fill="none" {...ST_THIN} />
        <path d="M -16 18 L 16 18 L 14 88 L 4 88 L 2 62 L -2 62 L -4 88 L -14 88 Z" fill="#7c3aed" {...ST} />
        <polygon points="0,28 8,40 0,52 -8,40" fill="#fbbf24" />
      </g>

      {/* Mannequin bust on right with feathered cavalier hat & crown */}
      <g transform="translate(248 104)">
        <line x1="0" y1="22" x2="0" y2="58" stroke="#85532c" strokeWidth="4" />
        <line x1="-16" y1="58" x2="16" y2="58" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
        <path d="M -16 -18 L 16 -18 L 12 22 L -12 22 Z" fill="#f5ead6" {...ST} />
        <circle cx="0" cy="-30" r="9" fill="#f5ead6" {...ST} />
        <ellipse cx="0" cy="-38" rx="20" ry="5" fill="#2563eb" {...ST_THIN} />
        <path d="M -10 -38 Q 0 -54 12 -38 Z" fill="#2563eb" {...ST_THIN} />
        <path d="M 6 -44 Q 22 -58 26 -40 Z" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  curtain: () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Warm inner stage light & wooden floor */}
      <ellipse cx="152" cy="112" rx="84" ry="56" fill="#fde68a" opacity="0.22" />
      <rect x="18" y="156" width="268" height="24" rx="3" fill="#b47b4c" {...ST} />

      {/* Golden curtain rod */}
      <line x1="16" y1="16" x2="288" y2="16" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />

      {/* Lush pleated crimson velvet curtains gathered with gold tassels */}
      <g className="vv-box vv-anim-wave">
        {/* Left drape */}
        <path
          d="M 24 18 L 146 18 C 138 66 112 96 86 106 C 98 128 96 144 90 158 L 24 158 Z"
          fill="#dc2626"
          {...ST}
        />
        <path d="M 52 20 Q 50 74 42 156 M 82 20 Q 76 74 64 156 M 114 20 Q 102 68 82 104" fill="none" stroke="#991b1b" strokeWidth="2.4" />
        {/* Gold braided tieback & tassel */}
        <path d="M 24 98 Q 58 114 88 104" fill="none" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="84,106 92,106 95,124 81,124" fill="#fbbf24" {...ST_THIN} />
      </g>

      <g className="vv-box vv-anim-wave-delay">
        {/* Right drape */}
        <path
          d="M 280 18 L 158 18 C 166 66 192 96 218 106 C 206 128 208 144 214 158 L 280 158 Z"
          fill="#dc2626"
          {...ST}
        />
        <path d="M 252 20 Q 254 74 262 156 M 222 20 Q 228 74 240 156 M 190 20 Q 202 68 222 104" fill="none" stroke="#991b1b" strokeWidth="2.4" />
        <path d="M 280 98 Q 246 114 216 104" fill="none" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="212,106 220,106 223,124 209,124" fill="#fbbf24" {...ST_THIN} />
      </g>

      <StageTopValance color="#b91c1c" trim="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'dialog / dialogue': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={110} ry={7} />

      {/* Left speaker */}
      <g transform="translate(76 138)">
        <path d="M -28 34 C -26 12 -14 4 2 4 C 18 4 28 14 30 34 Z" fill="#2563eb" {...ST} />
        <circle cx="0" cy="-14" r="18" fill="#fbd3b4" {...ST} />
        <path d="M -18 -16 Q 0 -36 18 -16" fill="#451a03" {...ST} />
        <circle cx="7" cy="-16" r="2.2" fill="#1e2f47" />
        <ellipse cx="11" cy="-7" rx="4" ry="3" fill="#991b1b" />
      </g>

      {/* Right speaker */}
      <g transform="translate(228 138)">
        <path d="M -30 34 C -28 14 -18 4 -2 4 C 14 4 26 12 28 34 Z" fill="#f97316" {...ST} />
        <circle cx="0" cy="-14" r="18" fill="#dfa378" {...ST} />
        <path d="M -18 -16 Q 0 -36 18 -14 L 18 0" fill="#1e293b" {...ST} />
        <circle cx="-7" cy="-16" r="2.2" fill="#1e2f47" />
        <ellipse cx="-11" cy="-7" rx="4" ry="3" fill="#991b1b" />
      </g>

      {/* Alternating spoken dialogue bubbles with rhythm bars (zero English words) */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 56 24 L 166 24 A 12 12 0 0 1 178 36 L 178 64 A 12 12 0 0 1 166 76 L 96 76 L 80 94 L 82 76 L 56 76 A 12 12 0 0 1 44 64 L 44 36 A 12 12 0 0 1 56 24 Z"
          fill="#285bcc"
          {...ST}
        />
        <line x1="62" y1="40" x2="156" y2="40" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <line x1="62" y1="52" x2="138" y2="52" stroke="#bfdbfe" strokeWidth="4" strokeLinecap="round" />
        <line x1="62" y1="64" x2="112" y2="64" stroke="#bfdbfe" strokeWidth="4" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <path
          d="M 138 62 L 248 62 A 12 12 0 0 1 260 74 L 260 100 A 12 12 0 0 1 248 112 L 222 112 L 224 128 L 208 112 L 138 112 A 12 12 0 0 1 126 100 L 126 74 A 12 12 0 0 1 138 62 Z"
          fill="#fef3c7"
          {...ST}
        />
        <line x1="144" y1="78" x2="238" y2="78" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <line x1="144" y1="90" x2="220" y2="90" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <line x1="144" y1="101" x2="192" y2="101" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  popcorn: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={68} ry={9} />

      {/* Popping airborne golden kernels */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="112" cy="36" r="8" fill="#fef08a" {...ST_THIN} />
        <circle cx="118" cy="33" r="6" fill="#fde047" {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="192" cy="32" r="7.5" fill="#fef08a" {...ST_THIN} />
        <circle cx="186" cy="29" r="5.5" fill="#facc15" {...ST_THIN} />
      </g>

      {/* Fluffy heaped buttery popcorn cloud */}
      <g>
        {[
          [112, 74, 15],
          [134, 62, 17],
          [156, 58, 18],
          [178, 64, 16],
          [194, 76, 14],
          [124, 78, 15],
          [150, 74, 17],
          [174, 78, 15],
        ].map(([px, py, pr], i) => (
          <circle key={i} cx={px} cy={py} r={pr} fill={i % 2 === 0 ? '#fef08a' : '#fde047'} {...ST} />
        ))}
        {/* Warm butter crevices */}
        <circle cx="144" cy="68" r="4" fill="#f59e0b" />
        <circle cx="168" cy="70" r="4" fill="#f59e0b" />
        <circle cx="126" cy="74" r="3.5" fill="#f59e0b" />
      </g>

      {/* Classic red-and-white vertical striped popcorn bucket */}
      <polygon points="96,78 208,78 192,168 112,168" fill="#ffffff" {...ST} />
      <polygon points="108,78 126,78 132,168 118,168" fill="#ef4444" />
      <polygon points="143,78 161,78 159,168 145,168" fill="#ef4444" />
      <polygon points="178,78 196,78 186,168 172,168" fill="#ef4444" />
      <polygon points="96,78 208,78 192,168 112,168" fill="none" {...ST} />

      {/* Scalloped golden emblem on bucket front */}
      <ellipse cx="152" cy="122" rx="24" ry="18" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
      <polygon points="152,110 155,118 164,118 157,123 159,131 152,126 145,131 147,123 140,118 149,118" fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  program: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />

      {/* Open bi-fold theater playbill / program booklet */}
      <g transform="translate(152 96)">
        {/* Left glossy page */}
        <path d="M -98 -60 L 0 -52 L 0 58 L -98 50 Z" fill="#fef3c7" {...ST} />
        <rect x="-86" y="-46" width="74" height="84" rx="4" fill="none" stroke="#d97706" strokeWidth="1.8" />
        {/* Mini stage curtains & mask graphic on left page */}
        <path d="M -82 -42 L -16 -42 L -16 -24 Q -49 -14 -82 -24 Z" fill="#dc2626" {...ST_THIN} />
        <circle cx="-49" cy="4" r="16" fill="#fde047" {...ST_THIN} />
        <path d="M -55 2 Q -49 10 -43 2" fill="none" {...ST_THIN} strokeWidth="2" />
        <line x1="-70" y1="28" x2="-28" y2="28" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />

        {/* Right cast & acts schedule page */}
        <path d="M 0 -52 L 98 -60 L 98 50 L 0 58 Z" fill="#ffffff" {...ST} />
        {[
          { y: -32, num: '1', c: '#3b82f6' },
          { y: -2, num: '2', c: '#ec4899' },
          { y: 28, num: '3', c: '#10b981' },
        ].map((row) => (
          <g key={row.num} transform={`translate(14 ${row.y})`}>
            <circle cx="10" cy="0" r="9" fill={row.c} {...ST_THIN} />
            <text x="10" y="3.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">{row.num}</text>
            <line x1="26" y1="-4" x2="72" y2="-7" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="26" y1="4" x2="58" y2="2" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}

        {/* Red silk bookmark ribbon hanging from spine */}
        <path d="M 0 -52 L 0 74 L 6 68 L 12 74 L 12 56" fill="#ef4444" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  props: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />

      {/* Classic stage props sticking out of wooden backstage crate */}
      {/* Prop broadsword */}
      <g transform="translate(96 68) rotate(-22)">
        <polygon points="-5,-38 5,-38 6,24 -6,24" fill="#cbd5e1" {...ST} />
        <line x1="0" y1="-34" x2="0" y2="20" stroke="#ffffff" strokeWidth="1.8" />
        <rect x="-16" y="20" width="32" height="6" rx="2" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* Yorick stage skull */}
      <g transform="translate(136 74)">
        <circle cx="0" cy="-6" r="16" fill="#f8fafc" {...ST} />
        <rect x="-9" y="4" width="18" height="10" rx="3" fill="#f8fafc" {...ST} />
        <circle cx="-6" cy="-7" r="4" fill="#1e2f47" />
        <circle cx="6" cy="-7" r="4" fill="#1e2f47" />
        <polygon points="0,-2 -2,2 2,2" fill="#1e2f47" />
      </g>

      {/* Golden jeweled goblet */}
      <g transform="translate(174 72) rotate(8)">
        <path d="M -14 -18 L 14 -18 Q 12 4 0 4 Q -12 4 -14 -18 Z" fill="#fbbf24" {...ST} />
        <circle cx="0" cy="-9" r="3" fill="#ef4444" />
        <line x1="0" y1="4" x2="0" y2="20" stroke="#d97706" strokeWidth="4" />
      </g>

      {/* Magician top hat & sparkling wand */}
      <g transform="translate(212 78) rotate(16)">
        <rect x="-14" y="-18" width="28" height="24" rx="2" fill="#1e2f47" {...ST} />
        <rect x="-14" y="0" width="28" height="5" fill="#ef4444" />
        <ellipse cx="0" cy="6" rx="22" ry="4.5" fill="#1e2f47" {...ST_THIN} />
        <line x1="4" y1="-16" x2="18" y2="-42" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="15" y1="-36" x2="18" y2="-42" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={238} cy={34} r={8} fill="#fde047" className="vv-anim-twinkle" />

      {/* Slatted wooden prop crate in foreground */}
      <rect x="64" y="92" width="176" height="74" rx="6" fill="#d97706" {...ST} />
      <rect x="64" y="92" width="176" height="22" rx="4" fill="#b47b4c" {...ST} />
      <rect x="64" y="118" width="176" height="22" fill="#c28552" {...ST} />
      <rect x="64" y="144" width="176" height="22" rx="4" fill="#b47b4c" {...ST} />
      {/* Corner wood braces & mask stencil emblem */}
      <rect x="64" y="92" width="14" height="74" fill="#85532c" {...ST} />
      <rect x="226" y="92" width="14" height="74" fill="#85532c" {...ST} />
      <circle cx="152" cy="129" r="14" fill="#fef3c7" {...ST_THIN} />
      <path d="M 146 127 Q 152 135 158 127" fill="none" {...ST_THIN} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  screen: (uid) => (
    <VocabSvgCanvas bg="#1e293b">
      <defs>
        <linearGradient id={`${uid}-sface`} x1="52" y1="26" x2="252" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>

      {/* Subtle incoming projection light from left */}
      <polygon points="0,68 0,96 48,136 48,28" fill="#bae6fd" opacity="0.18" className="vv-anim-rays" />

      {/* Matte theater masking frame & luminous silver projection screen */}
      <rect x="42" y="20" width="220" height="124" rx="6" fill="#090d16" stroke="#fbbf24" strokeWidth="3" />
      <rect x="52" y="28" width="200" height="108" rx="3" fill={`url(#${uid}-sface)`} {...ST} />
      {/* Crisp diagonal specular reflection sheen on screen surface */}
      <polygon points="88,28 124,28 76,136 52,136 52,102" fill="#ffffff" opacity="0.65" />
      <polygon points="140,28 156,28 108,136 92,136" fill="#ffffff" opacity="0.45" />

      {/* Focal indicator arrow pointing squarely to the screen */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={152} y1={178} x2={152} y2={150} color="#fbbf24" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  script: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />

      {/* Thick bound screenplay stack with 3 brass brads */}
      <g transform="translate(148 94) rotate(-4)">
        {/* Underlying page stack depth */}
        <rect x="-62" y="-64" width="132" height="136" rx="5" fill="#cbd5e1" {...ST} />
        <rect x="-66" y="-68" width="132" height="136" rx="5" fill="#e2e8f0" {...ST} />
        {/* Top screenplay page */}
        <rect x="-70" y="-72" width="132" height="136" rx="5" fill="#ffffff" {...ST} />
        <line x1="-48" y1="-72" x2="-48" y2="64" stroke="#fca5a5" strokeWidth="1.5" />

        {/* Three round brass screenplay binding fasteners on left spine */}
        {[-44, -4, 36].map((by) => (
          <circle key={by} cx="-58" cy={by} r="4.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
        ))}

        {/* Indented screenplay formatting blocks (character cue + dialogue blocks) */}
        <rect x="-34" y="-52" width="82" height="6" rx="2" fill="#1e2f47" />
        {/* Cue 1 */}
        <rect x="-12" y="-34" width="32" height="5" rx="2" fill="#285bcc" />
        <rect x="-26" y="-23" width="62" height="10" rx="3" fill="#fef08a" />
        <line x1="-22" y1="-18" x2="32" y2="-18" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="-22" y1="-8" x2="24" y2="-8" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />

        {/* Cue 2 */}
        <rect x="-12" y="8" width="32" height="5" rx="2" fill="#ec4899" />
        <line x1="-22" y1="20" x2="34" y2="20" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="-22" y1="30" x2="28" y2="30" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-22" y1="40" x2="14" y2="40" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Sleek fountain pen resting across lower right */}
      <g transform="translate(216 128) rotate(32)">
        <rect x="-6" y="-42" width="12" height="64" rx="5" fill="#1e3a8a" {...ST} />
        <rect x="-6" y="-8" width="12" height="5" fill="#fbbf24" />
        <polygon points="-5,22 5,22 0,36" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  sets: () => (
    <VocabSvgCanvas bg="#eef2f6">
      {/* Studio soundstage floor */}
      <rect x="0" y="154" width="304" height="38" fill="#cbd5e1" />
      <line x1="0" y1="154" x2="304" y2="154" stroke="#64748b" strokeWidth="2" />

      {/* Rolling painted sky-and-cloud backdrop flat in rear */}
      <rect x="132" y="24" width="96" height="128" rx="3" fill="#bae6fd" {...ST} />
      <path d="M 148 64 Q 156 50 170 56 Q 182 48 192 62 Z" fill="#ffffff" />
      <circle cx="232" cy="156" r="4" fill="#1e2f47" />
      <circle cx="140" cy="156" r="4" fill="#1e2f47" />

      {/* Front-left: painted medieval stone castle set wall with window & arched door */}
      <path
        d="M 38 156 L 38 42 L 56 42 L 56 54 L 76 54 L 76 42 L 96 42 L 96 54 L 116 54 L 116 42 L 136 42 L 136 156 Z"
        fill="#94a3b8"
        {...ST}
      />
      {/* Painted stone mortar lines */}
      <line x1="38" y1="74" x2="136" y2="74" stroke="#475569" strokeWidth="1.8" />
      <line x1="38" y1="102" x2="136" y2="102" stroke="#475569" strokeWidth="1.8" />
      <path d="M 68 156 L 68 118 A 18 16 0 0 1 104 118 L 104 156 Z" fill="#85532c" {...ST} />
      <rect x="76" y="78" width="20" height="18" rx="2" fill="#fef08a" {...ST_THIN} />

      {/* Backstage side: raw plywood edge, wooden A-frame stage braces & sandbag! */}
      <polygon points="136,42 146,48 146,156 136,156" fill="#d97706" {...ST_THIN} />
      <line x1="146" y1="66" x2="198" y2="156" stroke="#b47b4c" strokeWidth="6" strokeLinecap="round" />
      <line x1="146" y1="154" x2="198" y2="154" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="146" y1="114" x2="174" y2="114" stroke="#b47b4c" strokeWidth="4.5" />
      {/* Orange stage weight sandbag */}
      <ellipse cx="182" cy="150" rx="14" ry="7" fill="#f97316" {...ST_THIN} />

      {/* Studio tripod C-stand lamp on far right */}
      <g transform="translate(258 64)">
        <line x1="0" y1="12" x2="0" y2="90" {...ST} strokeWidth="3" />
        <line x1="0" y1="90" x2="-14" y2="104" {...ST} strokeWidth="2.8" />
        <line x1="0" y1="90" x2="14" y2="104" {...ST} strokeWidth="2.8" />
        <polygon points="-14,-6 8,-2 8,12 -14,16" fill="#1e293b" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'special effects': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Left half: Chroma-key studio green screen with white tracking crosses + suspension wires */}
      <rect x="20" y="18" width="132" height="156" rx="8" fill="#22c55e" {...ST} />
      {/* Tracking + markers */}
      {[
        [48, 44],
        [96, 44],
        [48, 96],
        [48, 144],
        [96, 144],
      ].map(([tx, ty], i) => (
        <g key={i} stroke="#ffffff" strokeWidth="2" strokeLinecap="round">
          <line x1={tx - 5} y1={ty} x2={tx + 5} y2={ty} />
          <line x1={tx} y1={ty - 5} x2={tx} y2={ty + 5} />
        </g>
      ))}
      {/* Studio overhead rig wires holding actor */}
      <line x1="112" y1="18" x2="124" y2="86" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1="138" y1="18" x2="136" y2="86" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Right half: Final cosmic VFX composite with blazing plasma & magic bolts! */}
      <rect x="152" y="18" width="132" height="156" rx="8" fill="#091128" {...ST} />
      <StarFourPoint cx={248} cy={42} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={260} cy={136} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Roaring VFX energy blast on right */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 164 88 L 234 52 L 222 82 L 270 78 L 226 106 L 262 132 L 164 102 Z"
          fill="#38bdf8"
          stroke="#bae6fd"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon points="166,92 222,74 214,94 246,96 166,100" fill="#fef08a" />
      </g>

      {/* Flying hero spanning across the green-screen / VFX split */}
      <g transform="translate(142 94) rotate(-12)">
        <path d="M -38 -6 L -8 -8 L -14 14 Z" fill="#ef4444" {...ST_THIN} />
        <line x1="-26" y1="4" x2="-4" y2="4" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
        <rect x="-6" y="-8" width="24" height="16" rx="4" fill="#2563eb" {...ST} />
        <line x1="16" y1="-2" x2="34" y2="-4" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
        <circle cx="20" cy="-14" r="10" fill="#fbd3b4" {...ST} />
      </g>

      {/* Golden split-screen wipe divider */}
      <line x1="152" y1="14" x2="152" y2="178" stroke="#fbbf24" strokeWidth="3.2" />
    </VocabSvgCanvas>
  ),

  stage: () => (
    <VocabSvgCanvas bg="#1e2638">
      {/* Subtle side wing drapes */}
      <path d="M 14 16 L 44 16 Q 38 72 34 114 L 14 114 Z" fill="#7f1d1d" {...ST_THIN} />
      <path d="M 290 16 L 260 16 Q 266 72 270 114 L 290 114 Z" fill="#7f1d1d" {...ST_THIN} />

      {/* Warm spotlight wash onto the empty wooden stage platform */}
      <ellipse cx="152" cy="118" rx="92" ry="26" fill="#fde68a" opacity="0.22" />

      {/* BRIGHT FOCAL WOODEN STAGE PLATFORM */}
      <path
        d="M 48 84 L 256 84 L 280 132 Q 152 152 24 132 Z"
        fill="#d97706"
        stroke="#fbbf24"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/*Stage front riser wall */}
      <path
        d="M 24 132 Q 152 152 280 132 L 280 154 Q 152 174 24 154 Z"
        fill="#92400e"
        {...ST}
      />
      {/* Perspective oak plank lines */}
      {[84, 118, 152, 186, 220].map((px) => (
        <line
          key={px}
          x1={px}
          y1="86"
          x2={152 + (px - 152) * 1.32}
          y2="138"
          stroke="#b45309"
          strokeWidth="1.8"
        />
      ))}
      {/* Glowing stage footlight shells along curved apron */}
      {[62, 98, 134, 170, 206, 242].map((fx) => (
        <circle key={fx} cx={fx} cy={135 + (1 - Math.abs(fx - 152) / 110) * 6} r="4.5" fill="#fef08a" {...ST_THIN} />
      ))}

      {/* Bouncing indicator arrow pointing straight onto the stage */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={28} x2={152} y2={68} color="#fbbf24" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  stunt: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <rect x="0" y="156" width="304" height="36" fill="#cbd5e1" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#64748b" strokeWidth="2" />

      {/* Takeoff stunt ramp on left */}
      <polygon points="20,156 90,112 90,156" fill="#ef4444" {...ST} />
      <polygon points="44,156 68,141 68,156" fill="#ffffff" />

      {/* Quilted blue inflatable stunt crash-pad mat below landing zone */}
      <rect x="174" y="136" width="76" height="22" rx="7" fill="#3b82f6" {...ST} />
      <line x1="198" y1="136" x2="198" y2="158" stroke="#1d4ed8" strokeWidth="2" />
      <line x1="224" y1="136" x2="224" y2="158" stroke="#1d4ed8" strokeWidth="2" />

      {/* Blazing ring of fire at center */}
      <line x1="146" y1="108" x2="146" y2="156" stroke="#475569" strokeWidth="4" />
      <g className="vv-box vv-anim-flame">
        <ellipse cx="146" cy="70" rx="18" ry="38" fill="none" stroke="#f97316" strokeWidth="7" />
        <ellipse cx="146" cy="70" rx="18" ry="38" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="8 6" />
      </g>

      {/* Airborne stunt rider on motorcycle leaping through the fire ring */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(148 70) rotate(-16)">
          <circle cx="-20" cy="12" r="9.5" fill="#1e2f47" stroke="#94a3b8" strokeWidth="2.4" />
          <circle cx="20" cy="12" r="9.5" fill="#1e2f47" stroke="#94a3b8" strokeWidth="2.4" />
          <path d="M -20 12 L -4 -2 L 16 -2 L 20 12 M -4 -2 L 2 10 L -20 12" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinejoin="round" />
          {/* Helmeted stunt performer */}
          <path d="M -6 -2 L 2 -16 L 14 -6" fill="none" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="4" cy="-24" r="8" fill="#ffffff" {...ST_THIN} />
          <path d="M 4 -26 L 11 -22 L 4 -20 Z" fill="#0f172a" />
        </g>
      </g>

      {/* Studio camera filming stunt on right */}
      <g transform="translate(270 116)">
        <line x1="0" y1="12" x2="-10" y2="40" {...ST} />
        <line x1="0" y1="12" x2="10" y2="40" {...ST} />
        <rect x="-14" y="-6" width="22" height="16" rx="3" fill="#1e2f47" {...ST_THIN} />
        <polygon points="-14,-2 -24,-7 -24,7 -14,2" fill="#475569" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  plot: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={7} />
      <rect x="22" y="20" width="260" height="152" rx="14" fill="#ffffff" {...ST} />

      {/* Subtle baseline grid */}
      <line x1="42" y1="144" x2="264" y2="144" stroke="#e2e8f0" strokeWidth="2" />
      <line x1="42" y1="98" x2="264" y2="98" stroke="#f1f5f9" strokeWidth="1.6" strokeDasharray="4 4" />

      {/* Classic narrative plot arc (setup -> rising conflict -> climax -> resolution) */}
      <path
        d="M 52 136 C 86 136 102 100 126 96 C 154 92 170 46 194 46 C 218 46 232 114 256 118"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Beat 1: Opening setup frame */}
      <rect x="38" y="122" width="28" height="24" rx="5" fill="#dbeafe" {...ST_THIN} />
      <circle cx="52" cy="134" r="5" fill="#285bcc" />

      {/* Beat 2: Rising conflict / twist (?) */}
      <circle cx="126" cy="96" r="14" fill="#fef3c7" {...ST_THIN} />
      <text x="126" y="101" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800">?</text>

      {/* Beat 3: Climax peak (!) */}
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="194" cy="46" r="20" fill="#fecaca" />
      </g>
      <circle cx="194" cy="46" r="15" fill="#ef4444" {...ST} />
      <text x="194" y="52" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">!</text>
      <StarFourPoint cx={216} cy={32} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Beat 4: Resolution */}
      <circle cx="256" cy="118" r="13" fill="#bbf7d0" {...ST_THIN} />
      <path d="M 250 118 L 254 122 L 262 114" fill="none" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  scene: () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Top 3-frame sequence strip with middle frame highlighted */}
      <rect x="52" y="18" width="200" height="36" rx="5" fill="#334155" {...ST_THIN} />
      <rect x="62" y="23" width="52" height="26" rx="2" fill="#64748b" />
      <rect x="126" y="22" width="52" height="28" rx="3" fill="#38bdf8" stroke="#fbbf24" strokeWidth="2.6" />
      <rect x="190" y="23" width="52" height="26" rx="2" fill="#64748b" />

      {/* Dashed zoom lines expanding that ONE single scene into focus */}
      <line x1="126" y1="50" x2="58" y2="74" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="178" y1="50" x2="246" y2="74" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />

      {/* Zoomed-in individual filmed scene */}
      <rect x="56" y="72" width="192" height="104" rx="10" fill="#0f1d3a" stroke="#fbbf24" strokeWidth="3" />
      {/* Rainy streetlamp cafe/bridge moment inside the scene */}
      <rect x="60" y="152" width="184" height="20" rx="3" fill="#1e293b" />
      <line x1="92" y1="88" x2="92" y2="152" stroke="#64748b" strokeWidth="3.5" />
      <circle cx="92" cy="88" r="7" fill="#fde047" />
      <line x1="118" y1="88" x2="112" y2="104" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="204" y1="86" x2="198" y2="102" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-rain-2" />

      {/* Two characters sharing bright yellow umbrella in the scene */}
      <path d="M 132 114 A 28 22 0 0 1 188 114 Z" fill="#fbbf24" {...ST_THIN} />
      <line x1="160" y1="114" x2="160" y2="138" stroke="#fef3c7" strokeWidth="2" />
      <circle cx="148" cy="126" r="8" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 138 154 C 140 136 156 136 158 154 Z" fill="#ef4444" {...ST_THIN} />
      <circle cx="172" cy="126" r="8" fill="#dfa378" {...ST_THIN} />
      <path d="M 162 154 C 164 136 180 136 182 154 Z" fill="#3b82f6" {...ST_THIN} />

      {/* Viewfinder corner brackets & scene number badge */}
      <path d="M 68 92 L 68 82 L 78 82 M 226 82 L 236 82 L 236 92 M 68 156 L 68 166 L 78 166 M 226 166 L 236 166 L 236 156" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <rect x="214" y="84" width="18" height="16" rx="3" fill="#fbbf24" />
      <text x="223" y="96" textAnchor="middle" fill="#1e2f47" fontSize="10.5" fontWeight="800">2</text>
    </VocabSvgCanvas>
  ),

  subtitles: () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Widescreen foreign-film frame */}
      <rect x="28" y="18" width="248" height="156" rx="12" fill="#1e3a5f" stroke="#475569" strokeWidth="2.6" />
      {/* Warm indoor window & plant in movie background */}
      <rect x="44" y="32" width="54" height="68" rx="4" fill="#bae6fd" opacity="0.35" />
      <line x1="71" y1="32" x2="71" y2="100" stroke="#1e3a5f" strokeWidth="3" />

      {/* Expressive character speaking on screen */}
      <g transform="translate(158 98)">
        <path d="M -38 42 C -34 14 -16 6 2 6 C 20 6 36 14 40 42 Z" fill="#0d9488" {...ST} />
        <path d="M -12 4 Q 0 18 14 4 L 18 22 L 4 24" fill="#f43f5e" {...ST_THIN} />
        <circle cx="0" cy="-16" r="22" fill="#fbd3b4" {...ST} />
        <path d="M -22 -22 C -22 -42 20 -44 22 -20 Z" fill="#1e293b" {...ST} />
        <circle cx="-7" cy="-18" r="2.4" fill="#1e2f47" />
        <circle cx="7" cy="-18" r="2.4" fill="#1e2f47" />
        <ellipse cx="0" cy="-7" rx="5" ry="3.5" fill="#991b1b" />
      </g>

      {/* BRIGHT HIGHLIGHTED SUBTITLE CAPTION BOX AT BOTTOM OF SCREEN */}
      <rect x="62" y="128" width="196" height="34" rx="7" fill="#090d16" fillOpacity="0.9" stroke="#fbbf24" strokeWidth="2.8" />
      {/* Clean geometric caption bars (zero alphabetic letters!) */}
      <line x1="80" y1="140" x2="238" y2="140" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="102" y1="151" x2="216" y2="151" stroke="#fef08a" strokeWidth="4.2" strokeLinecap="round" />

      {/* Focal arrow pointing squarely at the subtitle box */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={34} y1={145} x2={56} y2={145} color="#fbbf24" width={3.8} head={8} />
      </g>
    </VocabSvgCanvas>
  ),
}

for (const term of theater65Terms) LESSON_VECTORS[term]=()=> <Theater65Context term={term}/>
for (const [term,scene] of Object.entries(theater65Motion)) LESSON_VECTORS[term]=(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>

export default LESSON_VECTORS
