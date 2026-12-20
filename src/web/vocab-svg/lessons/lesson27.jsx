import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 27: Crime and the law (47 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function PoliceBadge({ cx, cy, scale = 1, fill = '#fbbf24', inner = '#fef3c7' }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M 0 -16 C 5 -13 11 -13 14 -10 C 14 2 10 11 0 17 C -10 11 -14 2 -14 -10 C -11 -13 -5 -13 0 -16 Z"
        fill={fill}
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 0 -11 C 3.5 -9 7.5 -9 9.5 -7 C 9.5 1 6.8 7.5 0 11.5 C -6.8 7.5 -9.5 1 -9.5 -7 C -7.5 -9 -3.5 -9 0 -11 Z"
        fill={inner}
        stroke="#b45309"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <polygon
        points="0,-6 1.6,-1.8 6,-1.8 2.5,0.9 3.8,5.2 0,2.6 -3.8,5.2 -2.5,0.9 -6,-1.8 -1.6,-1.8"
        fill="#d97706"
      />
    </g>
  )
}

function CautionStripeTape({ x1, y1, x2, y2, uid, suffix }) {
  const clipId = `${uid}-tape-${suffix}`
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const len = Math.hypot(x2 - x1, y2 - y1)
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angle})`}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="-8" width={len} height="16" rx="2" />
        </clipPath>
      </defs>
      <rect x="0" y="-8" width={len} height="16" rx="2" fill="#facc15" stroke="#1e2f47" strokeWidth="2" />
      <g clipPath={`url(#${clipId})`}>
        {Array.from({ length: Math.ceil(len / 22) + 2 }, (_, i) => {
          const sx = i * 22 - 12
          return (
            <polygon
              key={i}
              points={`${sx},-10 ${sx + 10},-10 ${sx + 2},10 ${sx - 8},10`}
              fill="#1e2f47"
            />
          )
        })}
      </g>
      <line x1="2" y1="-5" x2={len - 2} y2="-5" stroke="#fef9c3" strokeWidth="1.2" opacity="0.7" />
    </g>
  )
}

function WoodGavel({ cx, cy, rotate = 0, flip = false }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${flip ? -1 : 1} 1)`}>
      {/* Handle with grip near (0, 0) extending right to mallet head at x=42 */}
      <rect x="-4" y="-4" width="50" height="8" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="2" y1="-1.5" x2="38" y2="-1.5" stroke="#e7c3a1" strokeWidth="1.4" strokeLinecap="round" />
      {/* Mallet head at right end */}
      <rect x="34" y="-19" width="22" height="38" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="37" y="-16" width="16" height="32" rx="3" fill="#9a6238" />
      {/* Gold band */}
      <rect x="34" y="-3.5" width="22" height="7" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      {/* End caps */}
      <rect x="32" y="-22" width="26" height="5" rx="2.5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="32" y="17" width="26" height="5" rx="2.5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Crime, offenses, and related behavior (20 items)
     ======================================================================== */

  'crime': (uid) => (
    <VocabSvgCanvas bg="#17243b">
      <defs>
        <linearGradient id={`${uid}-spot`} x1="152" y1="0" x2="152" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {/* Asphalt ground & overhead spotlight */}
      <rect x="0" y="122" width="304" height="70" fill="#25354f" />
      <polygon points="118,0 186,0 248,176 56,176" fill={`url(#${uid}-spot)`} />
      <ellipse cx="152" cy="154" rx="92" ry="18" fill="#fef3c7" opacity="0.14" />

      {/* Chalk outline clue on pavement */}
      <path
        d="M 118 152 C 110 144 114 134 126 135 C 134 136 142 141 154 140 L 178 134 C 184 133 188 138 184 143 L 166 149 L 182 159 C 185 163 180 168 174 165 L 152 154 L 130 163 C 124 165 120 159 125 155 Z"
        fill="none"
        stroke="#f8fafc"
        strokeWidth="2.4"
        strokeDasharray="6 4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Numbered yellow evidence tent markers */}
      <g transform="translate(86 136)">
        <polygon points="0,20 11,0 22,20" fill="#facc15" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="22,20 11,0 27,17" fill="#eab308" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <text x="11" y="16" textAnchor="middle" fill="#1e2f47" fontSize="10" fontWeight="800">1</text>
      </g>
      <g transform="translate(200 142)">
        <polygon points="0,20 11,0 22,20" fill="#facc15" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="22,20 11,0 27,17" fill="#eab308" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <text x="11" y="16" textAnchor="middle" fill="#1e2f47" fontSize="10" fontWeight="800">2</text>
      </g>

      {/* Crossing yellow-and-black barrier tapes & steel stanchions */}
      <CautionStripeTape x1={26} y1={94} x2={278} y2={62} uid={uid} suffix="a" />
      <CautionStripeTape x1={26} y1={56} x2={278} y2={98} uid={uid} suffix="b" />

      {[34, 270].map((px) => (
        <g key={px}>
          <ellipse cx={px} cy={166} rx="16" ry="5" fill="#0f172a" opacity="0.45" />
          <rect x={px - 12} y="160" width="24" height="7" rx="3.5" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
          <rect x={px - 4} y="44" width="8" height="118" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx={px} cy="42" r="7" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
          <circle cx={px} cy="42" r="11" fill="none" stroke="#f87171" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'crime wave': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <linearGradient id={`${uid}-wave`} x1="40" y1="36" x2="260" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      {/* Background grid card */}
      <rect x="24" y="20" width="256" height="150" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      {[52, 84, 116].map((gy) => (
        <line key={gy} x1="36" y1={gy} x2="268" y2={gy} stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />
      ))}

      {/* City skyline silhouette along bottom */}
      <g fill="#334155" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round">
        <rect x="38" y="122" width="28" height="46" rx="2" />
        <rect x="70" y="106" width="32" height="62" rx="2" />
        <rect x="106" y="116" width="26" height="52" rx="2" />
        <rect x="136" y="96" width="36" height="72" rx="2" />
        <rect x="176" y="112" width="30" height="56" rx="2" />
        <rect x="210" y="102" width="34" height="66" rx="2" />
        <rect x="248" y="120" width="22" height="48" rx="2" />
      </g>
      {/* Lit city windows */}
      {[
        [46, 132], [54, 144], [78, 116], [88, 128], [146, 108], [158, 122], [186, 124], [220, 114], [230, 130],
      ].map(([wx, wy], i) => (
        <rect key={i} x={wx} y={wy} width="5" height="6" rx="1" fill="#fde68a" />
      ))}

      {/* Surging crimson crime wave + rising trend line */}
      <path
        d="M 36 146 C 78 142 104 128 134 98 C 164 68 192 42 232 38 C 216 54 222 68 242 66 L 266 64 L 266 168 L 36 168 Z"
        fill={`url(#${uid}-wave)`}
      />
      <g className="vv-box vv-anim-wave">
        <path
          d="M 38 144 C 82 140 108 122 140 88 C 170 56 198 36 238 36 C 224 48 228 60 246 58"
          fill="none"
          stroke="#dc2626"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>
      <DirectionArrow x1={182} y1={72} x2={248} y2={34} color="#b91c1c" width={3.6} head={10} className="vv-box vv-anim-slide-up" />

      {/* Alert triangles surging along the wave */}
      {[
        [96, 116, 0.8],
        [154, 78, 0.95],
        [216, 46, 1.1],
      ].map(([ax, ay, sc], idx) => (
        <g key={idx} transform={`translate(${ax} ${ay}) scale(${sc})`}>
          <circle cx="0" cy="2" r="14" fill="none" stroke="#ef4444" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
          <polygon points="0,-11 12,10 -12,10" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="0" y1="-4" x2="0" y2="3" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="0" cy="6.8" r="1.4" fill="#dc2626" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'bribery': () => (
    <VocabSvgCanvas bg="#f5f0e6">
      <GroundShadow cx={152} cy={174} rx={116} ry={8} />
      {/* Shadowed space underneath the table */}
      <rect x="44" y="84" width="216" height="86" rx="8" fill="#cbd5e1" opacity="0.55" />

      {/* Above-table innocent folder & handshake decoy */}
      <rect x="118" y="58" width="68" height="12" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <rect x="124" y="53" width="52" height="7" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Polite upper hands resting above desk */}
      <path d="M 52 50 L 106 58 Q 116 60 114 68 L 96 68 L 52 64 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="116" cy="63" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 252 50 L 198 58 Q 188 60 190 68 L 208 68 L 252 64 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="188" cy="63" r="7" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />

      {/* Thick wooden tabletop cutting across the scene */}
      <rect x="26" y="70" width="252" height="16" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
      <line x1="34" y1="75" x2="270" y2="75" stroke="#e7c3a1" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="42" y="86" width="14" height="84" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="248" y="86" width="14" height="84" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Secret UNDER-THE-TABLE cash envelope handover! */}
      <g className="vv-box vv-anim-slide-right">
        {/* Left arm reaching under desk with thick cash envelope */}
        <path d="M 56 122 L 110 124 L 110 142 L 56 140 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="106" y="123" width="6" height="20" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <ellipse cx="118" cy="133" rx="9" ry="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

        {/* Manila envelope stuffed with green $ bills */}
        <rect x="120" y="114" width="54" height="32" rx="4" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 120 116 L 147 132 L 174 116" fill="none" stroke="#d97706" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="158" y="108" width="28" height="18" rx="3" transform="rotate(8 158 108)" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
        <rect x="164" y="114" width="28" height="18" rx="3" transform="rotate(-4 164 114)" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
        <text x="178" y="127" textAnchor="middle" fill="#14532d" fontSize="12" fontWeight="900">$</text>
      </g>

      {/* Right official's open palm waiting underneath */}
      <path d="M 248 124 L 204 128 L 204 146 L 248 142 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="198" y="127" width="7" height="20" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="201.5" cy="142" r="2" fill="#fbbf24" />
      <path d="M 198 134 C 186 134 180 138 178 143 C 184 147 194 147 200 144 Z" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      <DirectionArrow x1={124} y1={156} x2={182} y2={156} color="#dc2626" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'burglary': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Night sky + moon */}
      <CrescentMoon cx={52} cy={38} r={16} />
      <StarFourPoint cx={92} cy={28} r={5} className="vv-anim-twinkle" />

      {/* House exterior brick wall on right/center */}
      <rect x="96" y="18" width="184" height="158" rx="6" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      {[38, 66, 94, 122, 150].map((by) => (
        <line key={by} x1="98" y1={by} x2="278" y2={by} stroke="#475569" strokeWidth="1.4" />
      ))}

      {/* House window frame pried open */}
      <rect x="134" y="38" width="108" height="110" rx="6" fill="#091122" stroke="#cbd5e1" strokeWidth="3" />
      {/* Upper sash pane */}
      <rect x="140" y="44" width="96" height="44" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
      <line x1="188" y1="44" x2="188" y2="88" stroke="#94a3b8" strokeWidth="2" />
      {/* Pried-up lower sash */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="140" y="68" width="96" height="40" rx="2" fill="#38bdf8" fillOpacity="0.22" stroke="#e2e8f0" strokeWidth="2.4" />
      </g>
      {/* Windowsill */}
      <rect x="126" y="146" width="124" height="10" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Flashlight cone inside dark house */}
      <polygon points="172,114 234,88 234,136" fill="#fde047" opacity="0.32" />

      {/* Masked burglar climbing over windowsill with crowbar */}
      <g>
        {/* Loot bag slung on back */}
        <ellipse cx="118" cy="108" rx="20" ry="24" transform="rotate(-18 118 108)" fill="#d6c5a9" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Body & climbing leg */}
        <path d="M 122 168 L 134 134 L 154 114 L 176 128 L 166 146" fill="none" stroke="#1e293b" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 122 168 L 134 134 L 154 114 L 176 128 L 166 146" fill="none" stroke="#475569" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        {/* Torso */}
        <ellipse cx="148" cy="106" rx="16" ry="20" transform="rotate(22 148 106)" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" />
        {/* Head + knit beanie + domino mask */}
        <circle cx="162" cy="82" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 150 80 C 150 68 174 68 174 80 Z" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <rect x="153" y="79" width="18" height="6" rx="3" fill="#0f172a" />
        <circle cx="158" cy="82" r="1.5" fill="#ffffff" />
        <circle cx="166" cy="82" r="1.5" fill="#ffffff" />

        {/* Steel crowbar gripped by burglar's gloved arm prying window */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '158px 98px' }}>
          <path d="M 156 98 L 172 110" fill="none" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" />
          <path d="M 156 98 L 172 110" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
          <path
            d="M 168 112 L 198 106 C 205 105 208 98 203 94"
            fill="none"
            stroke="#ef4444"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="174" cy="110" r="5" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'car theft': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={158} cy={156} rx={108} ry={10} />
      {/* Alarm pulse rings around car */}
      <circle cx="96" cy="112" r="20" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="240" cy="118" r="18" fill="none" stroke="#f59e0b" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Parked blue sedan */}
      <path
        d="M 54 122 L 74 116 L 102 84 C 108 78 116 76 128 76 L 196 76 C 208 76 216 80 226 94 L 254 114 C 262 116 266 122 266 130 L 266 142 C 266 146 262 148 256 148 L 60 148 C 54 148 50 144 50 138 L 50 128 C 50 124 52 122 54 122 Z"
        fill="#2563eb"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Windows */}
      <path d="M 108 84 L 154 84 L 154 110 L 86 110 Z" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 162 84 L 204 84 L 220 110 L 162 110 Z" fill="#bfdbfe" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Door seam & handle */}
      <line x1="158" y1="84" x2="158" y2="144" stroke="#1e2f47" strokeWidth="2" />
      <rect x="136" y="118" width="14" height="4" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.5" />
      {/* Flashing headlights & taillights */}
      <ellipse cx="261" cy="126" rx="5" ry="7" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="266,120 296,108 296,142 266,132" fill="#fde047" opacity="0.45" className="vv-box vv-anim-twinkle" />
      <rect x="50" y="122" width="6" height="12" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Wheels */}
      {[96, 222].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="148" r="18" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
          <circle cx={wx} cy="148" r="9" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}

      {/* Masked car thief crouched beside driver door jiggling lockpick wire */}
      <g transform="translate(116 44)">
        {/* Crouched hooded torso & shoulder leaning over window */}
        <path
          d="M -6 50 C -4 30 6 24 18 24 C 28 24 34 30 34 42 L -2 48 Z"
          fill="#1e293b"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Hooded head + mask */}
        <circle cx="16" cy="16" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 3 16 C 3 2 29 2 29 16" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="7" y="13" width="18" height="6" rx="3" fill="#0f172a" />
        <circle cx="12" cy="16" r="1.4" fill="#ffffff" />
        <circle cx="20" cy="16" r="1.4" fill="#ffffff" />
        {/* Thief's arm, gloved hand & slim-jim lockpick hook */}
        <path d="M 8 30 Q 4 46 18 56" fill="none" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
        <path d="M 8 30 Q 4 46 18 56" fill="none" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="19" cy="56" r="5" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.8" />
        <g className="vv-box vv-anim-slide-up">
          <path d="M 19 58 L 24 72 C 25 76 29 76 30 72" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      </g>

      {/* Alarm lightning bolts above roof */}
      <path d="M 166 64 L 172 50 L 166 50 L 174 36" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="vv-box vv-anim-twinkle" />
      <path d="M 188 66 L 196 54 L 190 54 L 200 42" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="vv-box vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'commit a crime': () => (
    <VocabSvgCanvas bg="#fff7f7">
      <GroundShadow cx={154} cy={168} rx={106} ry={8} />
      {/* Legal side (left, calm blue) vs Forbidden crime zone (right, red tint) */}
      <rect x="20" y="20" width="116" height="152" rx="12" fill="#eaf3ff" />
      <rect x="136" y="20" width="148" height="152" rx="12" fill="#fee2e2" />

      {/* Bold red legal boundary line */}
      <line x1="136" y1="18" x2="136" y2="174" stroke="#dc2626" strokeWidth="3.6" strokeDasharray="7 5" />
      {/* Warning sign on boundary */}
      <g transform="translate(136 38)">
        <polygon points="0,-16 16,12 -16,12" fill="#facc15" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="0" y1="-7" x2="0" y2="2" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="0" cy="7" r="1.6" fill="#1e2f47" />
      </g>

      {/* Hooded figure stepping ACROSS the boundary line */}
      <g>
        {/* Back leg on legal side, front leg stepping into crime side */}
        <path d="M 104 158 L 126 124 L 162 158" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 104 158 L 126 124 L 162 158" fill="none" stroke="#334155" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Leaning torso */}
        <path d="M 126 124 L 146 86" stroke="#1e293b" strokeWidth="18" strokeLinecap="round" />
        <circle cx="150" cy="68" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 137 68 C 137 52 163 52 163 68 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <rect x="143" y="65" width="16" height="5" rx="2.5" fill="#0f172a" />
      </g>

      {/* Action: cutting a heavy padlock with bolt cutters on the right */}
      <g transform="translate(226 108)">
        <circle cx="0" cy="0" r="30" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
        {/* Padlock shackle (snapped) & brass body */}
        <path d="M -12 -6 L -12 -18 A 12 12 0 0 1 12 -18 L 12 -12" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <rect x="-18" y="-6" width="36" height="30" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="0" cy="6" r="4" fill="#1e2f47" />
        <path d="M -2 8 L 2 8 L 3 16 L -3 16 Z" fill="#1e2f47" />
        {/* Sparks */}
        <StarFourPoint cx={8} cy={-24} r={6} fill="#ef4444" className="vv-anim-twinkle" />
      </g>
      {/* Bolt cutters gripped by hooded figure's arms snipping shackle in root viewBox coordinates */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '146px 92px' }}>
        <path d="M 146 90 L 170 86 M 144 96 L 170 102" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <path d="M 146 90 L 170 86 M 144 96 L 170 102" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
        <line x1="168" y1="86" x2="218" y2="94" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="168" y1="102" x2="218" y2="94" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <circle cx="170" cy="86" r="4.5" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="170" cy="102" r="4.5" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="218" cy="94" r="5" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      </g>

      <DirectionArrow x1={62} y1={142} x2={114} y2={142} color="#dc2626" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'drug dealing': () => (
    <VocabSvgCanvas bg="#e8eef7">
      {/* Shadowy brick alley backdrop */}
      <rect x="24" y="18" width="256" height="156" rx="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="152,18 280,18 280,174 196,174" fill="#0f172a" opacity="0.55" />
      {/* Dim overhead alley cone */}
      <polygon points="128,18 176,18 228,174 76,174" fill="#fde68a" opacity="0.1" />

      {/* Red prohibition / illegal ring framing the exchange */}
      <circle cx="152" cy="98" r="54" fill="#334155" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="10 6" />

      {/* Left hand sliding clear zip-baggie of capsules */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 32 76 L 94 82 L 92 104 L 32 98 Z" fill="#0f172a" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="100" cy="93" rx="10" ry="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        {/* Clear zip-lock pouch */}
        <rect x="104" y="76" width="38" height="42" rx="4" fill="#e0f2fe" fillOpacity="0.88" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="106" y1="83" x2="140" y2="83" stroke="#ef4444" strokeWidth="2" />
        {/* Red-and-white capsules inside baggie */}
        <g transform="translate(116 95) rotate(-25)">
          <rect x="-8" y="-4" width="16" height="8" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
          <path d="M -8 -4 L 0 -4 L 0 4 L -8 4 A 4 4 0 0 1 -8 -4 Z" fill="#ef4444" />
        </g>
        <g transform="translate(128 106) rotate(20)">
          <rect x="-8" y="-4" width="16" height="8" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
          <path d="M -8 -4 L 0 -4 L 0 4 L -8 4 A 4 4 0 0 1 -8 -4 Z" fill="#3b82f6" />
        </g>
        <circle cx="115" cy="108" r="4" fill="#facc15" stroke="#1e2f47" strokeWidth="1.5" />
      </g>

      {/* Right hand sliding rolled cash back */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 272 100 L 210 104 L 210 126 L 272 122 Z" fill="#374151" stroke="#64748b" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="204" cy="115" rx="10" ry="8" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        {/* Stack of green banknotes */}
        <rect x="162" y="96" width="38" height="22" rx="3" transform="rotate(-8 162 96)" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
        <rect x="166" y="102" width="38" height="22" rx="3" transform="rotate(4 166 102)" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
        <text x="185" y="118" textAnchor="middle" fill="#14532d" fontSize="13" fontWeight="900">$</text>
      </g>

      {/* Opposing exchange arrows */}
      <DirectionArrow x1={122} y1={60} x2={180} y2={60} color="#f87171" width={2.6} head={6} />
      <DirectionArrow x1={182} y1={138} x2={124} y2={138} color="#4ade80" width={2.6} head={6} />
    </VocabSvgCanvas>
  ),

  'fraud': () => (
    <VocabSvgCanvas bg="#fef6ee">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />

      {/* Sneaky trickster silhouette behind */}
      <path d="M 56 164 C 58 124 78 108 104 108 C 130 108 144 124 148 164 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="102" cy="78" r="22" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Sly narrowed eyes & smirk on real face */}
      <path d="M 90 73 L 98 76" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 112 73 L 104 76" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 94 87 Q 104 92 111 84" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

      {/* Friendly smiling disguise mask held out in front on a stick by trickster's arm */}
      <g className="vv-box vv-anim-wave">
        <path d="M 118 134 Q 126 124 134 114" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M 118 134 Q 126 124 134 114" fill="none" stroke="#334155" strokeWidth="6.8" strokeLinecap="round" />
        <line x1="128" y1="124" x2="142" y2="92" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
        <circle cx="133" cy="114" r="5.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <rect x="124" y="48" width="44" height="48" rx="18" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 134 66 Q 138 61 142 66" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 150 66 Q 154 61 158 66" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 135 78 Q 146 88 157 78" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Deceptive contract with hidden fishing hook snagging victim's money */}
      <g transform="translate(186 38)">
        <rect x="0" y="0" width="76" height="96" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="10" y="12" width="56" height="10" rx="3" fill="#dbeafe" />
        <line x1="12" y1="34" x2="64" y2="34" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="12" y1="46" x2="58" y2="46" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="12" y1="58" x2="50" y2="58" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        {/* Fake red seal + X */}
        <circle cx="54" cy="76" r="11" fill="#fecaca" stroke="#ef4444" strokeWidth="2" />
        <path d="M 49 71 L 59 81 M 59 71 L 49 81" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Fishing hook pulling green $ bill back to trickster */}
      <path d="M 136 138 L 214 148 C 224 148 226 138 218 136" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-left">
        <rect x="192" y="136" width="34" height="20" rx="3" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
        <text x="209" y="150" textAnchor="middle" fill="#14532d" fontSize="12" fontWeight="900">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'graffiti': () => (
    <VocabSvgCanvas bg="#f8efe6">
      {/* Brick street wall */}
      <rect x="20" y="18" width="264" height="156" rx="10" fill="#e7d5c5" stroke="#1e2f47" strokeWidth="2.4" />
      {[44, 70, 96, 122, 148].map((by, rIdx) => (
        <g key={by}>
          <line x1="22" y1={by} x2="282" y2={by} stroke="#cdb49e" strokeWidth="1.6" />
          {[64, 124, 184, 244].map((bx) => {
            const x = bx + (rIdx % 2 === 0 ? 0 : 28)
            return x < 280 ? <line key={x} x1={x} y1={by - 26} x2={x} y2={by} stroke="#cdb49e" strokeWidth="1.5" /> : null
          })}
        </g>
      ))}

      {/* Vibrant multicolor spray-painted mural shapes on brick wall */}
      <circle cx="96" cy="88" r="38" fill="#38bdf8" opacity="0.85" />
      <circle cx="146" cy="84" r="34" fill="#ec4899" opacity="0.85" />
      {/* Street-art crown & dynamic geometric zigzags */}
      <polygon
        points="62,98 56,56 82,74 104,46 126,74 152,54 144,98"
        fill="#facc15"
        stroke="#1e2f47"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M 54 114 Q 88 94 122 114 T 186 106"
        fill="none"
        stroke="#a855f7"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 54 114 Q 88 94 122 114 T 186 106"
        fill="none"
        stroke="#4ade80"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Wet paint drips */}
      <path d="M 78 118 L 78 140 A 3.5 3.5 0 1 0 85 140 L 85 118 Z" fill="#ec4899" />
      <circle cx="81.5" cy="148" r="3.5" fill="#ec4899" className="vv-box vv-anim-drip" />
      <path d="M 134 112 L 134 132 A 3 3 0 1 0 140 132 L 140 112 Z" fill="#facc15" />

      {/* Tilted aerosol spray paint can spraying mist */}
      <g className="vv-box vv-anim-steam">
        <polygon points="214,82 174,64 174,98" fill="#ec4899" opacity="0.45" />
        <circle cx="182" cy="78" r="5" fill="#f472b6" opacity="0.7" />
        <circle cx="192" cy="86" r="4" fill="#f472b6" opacity="0.7" />
      </g>
      <g transform="translate(234 116) rotate(-18)">
        <rect x="-18" y="-26" width="36" height="62" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="-18" y="-8" width="36" height="28" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M -16 -26 A 16 10 0 0 1 16 -26" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="-5" y="-38" width="10" height="8" rx="2" fill="#1e2f47" />
        <circle cx="-3" cy="-34" r="1.6" fill="#f472b6" />
      </g>
    </VocabSvgCanvas>
  ),

  'hacking': () => (
    <VocabSvgCanvas bg="#0b1528">
      {/* Ambient matrix data streams */}
      {[38, 66, 238, 266].map((mx, i) => (
        <g key={mx} opacity="0.55">
          <text x={mx} y={44 + (i % 2) * 18} fill="#22c55e" fontSize="11" fontWeight="700">1</text>
          <text x={mx} y={66 + (i % 2) * 18} fill="#4ade80" fontSize="11" fontWeight="700">0</text>
          <text x={mx} y={88 + (i % 2) * 18} fill="#22c55e" fontSize="11" fontWeight="700">1</text>
          <text x={mx} y={110 + (i % 2) * 18} fill="#16a34a" fontSize="11" fontWeight="700">0</text>
        </g>
      ))}

      {/* Laptop screen & base */}
      <rect x="76" y="28" width="152" height="104" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
      <rect x="84" y="36" width="136" height="88" rx="5" fill="#091e1a" stroke="#10b981" strokeWidth="1.8" />
      <path d="M 58 132 L 246 132 L 258 148 C 260 151 257 154 252 154 L 52 154 C 47 154 44 151 46 148 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="132" y="136" width="40" height="5" rx="2.5" fill="#334155" />

      {/* Terminal green code bars on left of screen */}
      {[48, 60, 72, 84, 96, 108].map((cy, idx) => (
        <line
          key={cy}
          x1="94"
          y1={cy}
          x2={94 + [34, 24, 40, 20, 32, 26][idx]}
          y2={cy}
          stroke="#22c55e"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}

      {/* Sweeping green laser scanline across screen */}
      <g className="vv-anim-scan">
        <line x1="86" y1="80" x2="218" y2="80" stroke="#4ade80" strokeWidth="2" opacity="0.8" />
      </g>

      {/* Breached red security shield + popped open padlock on right of screen */}
      <g transform="translate(178 80)">
        <circle cx="0" cy="0" r="26" fill="none" stroke="#ef4444" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
        <path
          d="M 0 -24 L 20 -16 C 20 2 13 16 0 24 C -13 16 -20 2 -20 -16 Z"
          fill="#7f1d1d"
          stroke="#ef4444"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Unlocked shackle popped up */}
        <path d="M -6 -4 L -6 -14 A 7 7 0 0 1 8 -14" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
        <rect x="-10" y="-4" width="20" height="16" rx="3" fill="#ef4444" stroke="#fecaca" strokeWidth="1.6" />
        {/* Crack bolt */}
        <path d="M -2 -2 L 3 4 L -2 6 L 2 11" fill="none" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'hooliganism': () => (
    <VocabSvgCanvas bg="#eef2f8">
      <GroundShadow cx={152} cy={168} rx={118} ry={9} />
      {/* Cobblestone street line */}
      <line x1="20" y1="162" x2="284" y2="162" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />

      {/* Toppled stadium/street barrier & traffic cone */}
      <g transform="translate(68 148) rotate(-72)">
        <polygon points="-12,14 0,-18 12,14" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="-7" y1="2" x2="7" y2="2" stroke="#ffffff" strokeWidth="3.5" />
      </g>

      {/* Kicked-over metal trash can spilling litter */}
      <g transform="translate(132 146) rotate(78)">
        <rect x="-16" y="-22" width="32" height="44" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="-8" y1="-16" x2="-8" y2="16" stroke="#475569" strokeWidth="2" />
        <line x1="0" y1="-16" x2="0" y2="16" stroke="#475569" strokeWidth="2" />
        <line x1="8" y1="-16" x2="8" y2="16" stroke="#475569" strokeWidth="2" />
      </g>
      <circle cx="166" cy="154" r="5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="178" y="150" width="12" height="8" rx="2" transform="rotate(-18 178 150)" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Rowdy shouting hooligan figure waving striped scarf & wooden club */}
      <g transform="translate(216 106)">
        {/* Legs in wide aggressive stance */}
        <path d="M -18 54 L -6 22 L 18 54" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Torso */}
        <path d="M -6 22 L -2 -12" stroke="#dc2626" strokeWidth="20" strokeLinecap="round" />
        {/* Head shouting */}
        <circle cx="-2" cy="-28" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="-7" cy="-26" rx="3.5" ry="4.5" fill="#1e2f47" />
        {/* Shouting sound bursts */}
        <path d="M -20 -32 L -30 -38 M -22 -26 L -34 -26 M -20 -20 L -30 -14" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        {/* Back clenched arm pumping */}
        <path d="M 6 -6 L 22 6 L 16 18" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 6 -6 L 22 6 L 16 18" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15" cy="19" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Striped sports scarf flying */}
        <path d="M 4 -18 Q 28 -24 42 -12" fill="none" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" className="vv-box vv-anim-wave" />
        <path d="M 4 -18 Q 28 -24 42 -12" fill="none" stroke="#ffffff" strokeWidth="7" strokeDasharray="6 6" strokeLinecap="round" className="vv-box vv-anim-wave" />
      </g>
      {/* Swinging arm & wooden club in root viewBox coordinates */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '210px 98px' }}>
        <path d="M 210 98 L 198 86" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
        <path d="M 210 98 L 198 86" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 200 88 L 176 58" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 200 88 L 176 58" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="198" cy="86" r="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Hurled burning flare on street */}
      <g transform="translate(96 86)">
        <rect x="-12" y="-4" width="20" height="8" rx="3" transform="rotate(-28)" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <g className="vv-box vv-anim-flame">
          <path d="M 8 -8 C 18 -20 28 -10 20 0 C 26 4 16 12 8 2 Z" fill="#f97316" stroke="#ea580c" strokeWidth="1.6" />
          <circle cx="14" cy="-3" r="4" fill="#fde047" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'mugging': (uid) => (
    <VocabSvgCanvas bg="#162238">
      <defs>
        <linearGradient id={`${uid}-lamp`} x1="168" y1="28" x2="168" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {/* Sidewalk */}
      <rect x="0" y="152" width="304" height="40" fill="#283548" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#475569" strokeWidth="2" />

      {/* Streetlamp casting pool of light */}
      <path d="M 256 154 L 256 34 Q 256 18 238 18 L 214 18" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="210" cy="22" rx="12" ry="5" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="198,24 222,24 268,168 118,168" fill={`url(#${uid}-lamp)`} />

      {/* Lunging hooded mugger on left */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 58 156 L 86 122 L 114 156" fill="none" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 86 122 L 106 86" stroke="#1e293b" strokeWidth="19" strokeLinecap="round" />
        <circle cx="112" cy="68" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 98 68 C 98 50 124 50 124 68 Z" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        {/* Reaching arm snatching victim's bag */}
        <path d="M 106 90 L 148 96" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Snatched shoulder bag in center tension */}
      <g transform="translate(158 102) rotate(-14)">
        <path d="M -10 -8 Q 0 -24 12 -8" fill="none" stroke="#85532c" strokeWidth="3" />
        <rect x="-14" y="-8" width="28" height="22" rx="5" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="0" cy="2" r="2.5" fill="#fde047" />
      </g>

      {/* Startled pedestrian on right with both hands up */}
      <g transform="translate(206 106)">
        <path d="M -8 50 L 0 22 L 12 50" fill="none" stroke="#3b82f6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 0 22 L 2 -10" stroke="#60a5fa" strokeWidth="18" strokeLinecap="round" />
        {/* Raised arms in shock */}
        <path d="M -4 -4 L -20 -26 M 8 -4 L 22 -26" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
        <circle cx="2" cy="-26" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Startled O mouth & exclamation marks */}
        <circle cx="-2" cy="-24" r="2.5" fill="#1e2f47" />
        <line x1="2" y1="-46" x2="2" y2="-54" stroke="#facc15" strokeWidth="3" strokeLinecap="round" className="vv-box vv-anim-bounce" />
        <circle cx="2" cy="-42" r="1.8" fill="#facc15" />
      </g>
    </VocabSvgCanvas>
  ),

  'pickpocketing': () => (
    <VocabSvgCanvas bg="#f3f7fc">
      {/* Close-up coat & trouser pocket of an unaware commuter */}
      <path
        d="M 156 16 L 278 16 L 278 176 L 146 176 C 142 126 148 68 156 16 Z"
        fill="#d6bfa3"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Coat buttons & lapel detail */}
      <circle cx="256" cy="56" r="4.5" fill="#85532c" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="256" cy="94" r="4.5" fill="#85532c" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Outer coat pocket */}
      <path
        d="M 176 94 L 244 94 L 244 148 C 244 156 236 162 228 162 L 192 162 C 184 162 176 156 176 148 Z"
        fill="#c2a687"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      <line x1="176" y1="104" x2="244" y2="104" stroke="#85532c" strokeWidth="2" strokeDasharray="4 3" />

      {/* Stealth wallet + sneaky two-finger pinch sliding up and left! */}
      <g className="vv-box vv-anim-slide-left">
        {/* Leather wallet with green $ bill peeking out */}
        <g transform="translate(194 78) rotate(-22)">
          <rect x="-14" y="-22" width="26" height="18" rx="2" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
          <text x="-1" y="-10" textAnchor="middle" fill="#14532d" fontSize="10" fontWeight="900">$</text>
          <rect x="-18" y="-12" width="34" height="28" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="-14" y1="-6" x2="12" y2="-6" stroke="#b47b4c" strokeWidth="1.6" />
        </g>

        {/* Nimble black-gloved thief hand reaching from left */}
        <path
          d="M 28 84 L 116 76 C 128 75 138 72 152 68 C 158 66 160 72 154 75 L 136 81 L 158 80 C 164 80 164 86 158 87 L 128 90 C 122 96 112 98 102 96 L 28 106 Z"
          fill="#1e293b"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Dashed stealth trajectory curve */}
      <path d="M 196 96 Q 148 52 92 58" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      <DirectionArrow x1={116} y1={56} x2={84} y2={60} color="#285bcc" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'robbery': () => (
    <VocabSvgCanvas bg="#eef3fa">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Bank marble wall */}
      <rect x="20" y="18" width="264" height="150" rx="12" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />

      {/* Ringing red bank alarm bell on upper wall */}
      <g transform="translate(62 46)">
        <g className="vv-box vv-anim-shiver">
          <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="4" fill="#fca5a5" />
        </g>
        <path d="M -20 -10 A 22 22 0 0 0 -20 10" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 20 -10 A 22 22 0 0 1 20 10" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Heavy round steel Bank Vault swung open */}
      <circle cx="136" cy="102" r="48" fill="#1e293b" stroke="#1e2f47" strokeWidth="3" />
      {/* Gold bullion bars inside vault */}
      <polygon points="110,126 116,114 136,114 142,126" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="134,126 140,114 160,114 166,126" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="122,114 128,102 148,102 154,114" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Vault steel door swung to left on hinges */}
      <g transform="translate(84 102)">
        <ellipse cx="0" cy="0" rx="22" ry="44" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.6" />
        <circle cx="2" cy="0" r="12" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="2" y1="-12" x2="2" y2="12" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="-8" y1="0" x2="12" y2="0" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Masked bank robber sprinting away with two overflowing $ sacks */}
      <g transform="translate(220 108)">
        <g className="vv-box vv-anim-bounce">
          {/* Sprinting legs */}
          <path d="M -22 48 L -4 22 L 22 44" fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          {/* Striped/dark robber torso */}
          <ellipse cx="0" cy="4" rx="14" ry="18" transform="rotate(14)" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
          {/* Head + mask */}
          <circle cx="8" cy="-20" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
          <rect x="0" y="-23" width="16" height="5.5" rx="2.5" fill="#0f172a" />
          {/* Big canvas money bag slung back */}
          <g transform="translate(-24 -4) rotate(-18)">
            <ellipse cx="0" cy="6" rx="16" ry="19" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.2" />
            <path d="M -6 -12 L 6 -12 L 10 -18 L -10 -18 Z" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2" />
            <text x="0" y="11" textAnchor="middle" fill="#15803d" fontSize="14" fontWeight="900">$</text>
          </g>
          {/* Back arm gripping slung sack neck */}
          <path d="M -4 -6 L -18 -14" fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
          <path d="M -4 -6 L -18 -14" fill="none" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="-19" cy="-14" r="4.2" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.6" />
          {/* Second money bag in front hand */}
          <g transform="translate(28 6) rotate(12)">
            <ellipse cx="0" cy="4" rx="13" ry="15" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.2" />
            <path d="M -5 -10 L 5 -10 L 8 -15 L -8 -15 Z" fill="#f5ead6" stroke="#1e2f47" strokeWidth="1.8" />
            <text x="0" y="9" textAnchor="middle" fill="#15803d" fontSize="12" fontWeight="900">$</text>
          </g>
          {/* Front arm gripping second sack */}
          <path d="M 10 -4 L 28 -5" fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
          <path d="M 10 -4 L 28 -5" fill="none" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="29" cy="-5" r="4.2" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'shoplifting': () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Retail store shelf on right stocked with items */}
      <rect x="184" y="28" width="92" height="136" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      {[68, 108, 148].map((sy) => (
        <line key={sy} x1="186" y1={sy} x2="274" y2={sy} stroke="#94a3b8" strokeWidth="3" />
      ))}
      {/* Boxes & bottles on shelves */}
      <rect x="196" y="44" width="18" height="22" rx="3" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="222" y="40" width="20" height="26" rx="3" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="250" y="46" width="14" height="20" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Empty gap on middle shelf where item was taken! */}
      <rect x="196" y="82" width="22" height="24" rx="3" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="228" y="84" width="18" height="22" rx="3" fill="#34d399" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="200" y="122" width="26" height="24" rx="3" fill="#a78bfa" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="236" y="124" width="24" height="22" rx="3" fill="#fb923c" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Electronic store anti-theft security gate on left */}
      <g transform="translate(46 102)">
        <rect x="-10" y="-44" width="20" height="106" rx="8" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="-5" y="-32" width="10" height="76" rx="4" fill="none" stroke="#64748b" strokeWidth="1.8" />
        <circle cx="0" cy="-38" r="4.5" fill="#ef4444" />
        <circle cx="0" cy="-38" r="11" fill="none" stroke="#ef4444" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
      </g>

      {/* Shopper sneaking unpaid tagged box inside open coat */}
      <g transform="translate(122 98)">
        <path d="M -12 66 L -6 30 L 12 66" fill="none" stroke="#334155" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Oversized jacket held wide open */}
        <path
          d="M -26 -14 C -30 14 -28 38 -20 44 L 24 44 C 30 36 30 12 24 -14 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner lining pocket */}
        <path d="M -4 -10 L 20 -6 L 20 38 L -4 38 Z" fill="#1e3a8a" />
        {/* Head glancing sideways guiltily */}
        <circle cx="0" cy="-30" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="5" cy="-31" r="2" fill="#1e2f47" />
        <circle cx="10" cy="-31" r="2" fill="#1e2f47" />

        {/* Tagged merchandise slipped inside coat by shopper's hand */}
        <g className="vv-box vv-anim-slide-left">
          <rect x="8" y="2" width="22" height="22" rx="3" fill="#facc15" stroke="#1e2f47" strokeWidth="2" />
          {/* Dangling unpaid price tag */}
          <line x1="30" y1="12" x2="40" y2="20" stroke="#1e2f47" strokeWidth="1.6" />
          <rect x="38" y="18" width="12" height="15" rx="2" fill="#ffffff" stroke="#ef4444" strokeWidth="1.6" />
          <text x="44" y="29" textAnchor="middle" fill="#dc2626" fontSize="9" fontWeight="800">$</text>
        </g>
        {/* Left coat sleeve & hand slipping the item inside jacket */}
        <path d="M -22 -4 Q -18 16 6 16" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M -22 -4 Q -18 16 6 16" fill="none" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
        <circle cx="8" cy="16" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'smuggling': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Conveyor belt at border security */}
      <rect x="16" y="146" width="272" height="16" rx="8" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      {[42, 96, 152, 208, 262].map((cx) => (
        <circle key={cx} cx={cx} cy="154" r="4.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Brown hard-shell suitcase on belt */}
      <rect x="62" y="54" width="180" height="92" rx="12" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 128 54 L 128 40 A 8 8 0 0 1 136 32 L 168 32 A 8 8 0 0 1 176 40 L 176 54" fill="none" stroke="#1e2f47" strokeWidth="4.5" />
      {/* Exterior straps */}
      <rect x="84" y="54" width="12" height="92" fill="#85532c" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="208" y="54" width="12" height="92" fill="#85532c" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Customs X-Ray Scanner Monitor Frame overlaid over center of suitcase */}
      <rect x="98" y="44" width="108" height="108" rx="10" fill="#082f49" stroke="#0ea5e9" strokeWidth="3" />
      {/* Normal folded shirt outline in upper compartment */}
      <rect x="112" y="56" width="80" height="30" rx="4" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* False-bottom divider line */}
      <line x1="104" y1="96" x2="200" y2="96" stroke="#facc15" strokeWidth="2.4" strokeDasharray="6 3" />

      {/* Contraband bricks & hidden items glowing red/amber in secret false bottom! */}
      <rect x="112" y="106" width="24" height="14" rx="2" fill="#ef4444" stroke="#fecaca" strokeWidth="1.6" />
      <rect x="140" y="106" width="24" height="14" rx="2" fill="#ef4444" stroke="#fecaca" strokeWidth="1.6" />
      <polygon points="170,120 175,105 191,105 196,120" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.6" />
      <rect x="124" y="124" width="56" height="12" rx="3" fill="#f97316" stroke="#fed7aa" strokeWidth="1.5" />

      {/* Sweeping X-ray scan beam */}
      <g className="vv-anim-scan">
        <line x1="102" y1="98" x2="202" y2="98" stroke="#22d3ee" strokeWidth="2.8" />
      </g>

      {/* Red alert badge on scanner corner */}
      <circle cx="204" cy="46" r="11" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <text x="204" y="50" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">!</text>
    </VocabSvgCanvas>
  ),

  'speeding': () => (
    <VocabSvgCanvas bg="#eef5ff">
      {/* Asphalt road */}
      <rect x="0" y="132" width="304" height="60" fill="#334155" />
      <line x1="16" y1="162" x2="288" y2="162" stroke="#facc15" strokeWidth="3.5" strokeDasharray="18 14" />

      {/* Roadside Speed Limit 60 sign */}
      <g transform="translate(56 76)">
        <line x1="0" y1="22" x2="0" y2="60" stroke="#64748b" strokeWidth="5" />
        <circle cx="0" cy="0" r="24" fill="#ffffff" stroke="#dc2626" strokeWidth="6" />
        <circle cx="0" cy="0" r="24" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
        <text x="0" y="6" textAnchor="middle" fill="#1e2f47" fontSize="17" fontWeight="900">60</text>
      </g>

      {/* Speedometer gauge in upper right pinned into red danger zone */}
      <g transform="translate(234 56)">
        <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M -22 10 A 24 24 0 1 1 22 10" fill="none" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
        <path d="M 6 -23 A 24 24 0 0 1 22 10" fill="none" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />
        <g className="vv-box vv-anim-shiver">
          <line x1="0" y1="4" x2="18" y2="-10" stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="4" r="4" fill="#1e2f47" />
      </g>

      {/* Speeding red sports car rocketing past with motion streaks */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="28" y1="114" x2="88" y2="114" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="126" x2="94" y2="126" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="22" y1="138" x2="78" y2="138" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

        <path
          d="M 96 130 L 116 112 L 154 98 L 204 98 L 242 118 C 254 120 260 128 258 138 L 94 138 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 148 103 L 198 103 L 222 118 L 128 118 Z" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="130" cy="138" r="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="130" cy="138" r="6" fill="#e2e8f0" />
        <circle cx="222" cy="138" r="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="222" cy="138" r="6" fill="#e2e8f0" />
      </g>

      {/* Speed camera flash burst */}
      <StarFourPoint cx={142} cy={48} r={12} fill="#fde047" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'street crime': (uid) => (
    <VocabSvgCanvas bg="#18243a">
      {/* Urban buildings framing a dark street intersection */}
      <rect x="18" y="16" width="84" height="122" rx="4" fill="#293852" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="202" y="28" width="84" height="110" rx="4" fill="#233148" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Alleyway in center */}
      <rect x="102" y="42" width="100" height="96" fill="#0f172a" />

      {/* Street pavement & crosswalk stripes */}
      <rect x="0" y="138" width="304" height="54" fill="#334155" />
      {[34, 78, 122, 166, 210, 254].map((sx) => (
        <polygon key={sx} points={`${sx},152 ${sx + 22},152 ${sx + 16},176 ${sx - 6},176`} fill="#cbd5e1" opacity="0.7" />
      ))}

      {/* Street sign post on corner */}
      <line x1="92" y1="62" x2="92" y2="142" stroke="#94a3b8" strokeWidth="4" />
      <rect x="64" y="64" width="34" height="11" rx="3" fill="#16a34a" stroke="#ffffff" strokeWidth="1.4" />
      <rect x="88" y="76" width="34" height="11" rx="3" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />

      {/* Caution tape across dark alley entrance */}
      <CautionStripeTape x1={102} y1={108} x2={202} y2={96} uid={uid} suffix="alley" />

      {/* Dropped spilled handbag & shattered glass on street */}
      <g transform="translate(148 144) rotate(24)">
        <rect x="-12" y="-8" width="22" height="15" rx="4" fill="#ec4899" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <polygon points="174,148 182,144 180,152" fill="#bae6fd" />
      <polygon points="186,150 194,147 190,154" fill="#bae6fd" />

      {/* Red & blue siren glow reflecting off urban buildings */}
      <circle cx="56" cy="54" r="22" fill="#ef4444" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="246" cy="58" r="22" fill="#3b82f6" opacity="0.28" className="vv-box vv-anim-pulse-ring" />

      {/* Hooded figure fleeing down dark center alley */}
      <g opacity="0.85">
        <circle cx="154" cy="70" r="7" fill="#64748b" />
        <path d="M 146 92 L 154 78 L 164 90 M 154 78 L 152 98 L 144 112 M 152 98 L 162 112" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'vandalism': () => (
    <VocabSvgCanvas bg="#eef5f9">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Public bus-stop glass shelter smashed with radial cracks */}
      <rect x="40" y="28" width="128" height="136" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="50" y="38" width="108" height="118" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      {/* Jagged hole & radial cracks in glass */}
      <polygon
        points="92,84 108,70 124,82 118,104 98,110 86,96"
        fill="#334155"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {[
        [92, 84, 56, 50],
        [108, 70, 114, 40],
        [124, 82, 154, 62],
        [118, 104, 152, 134],
        [98, 110, 82, 148],
        [86, 96, 54, 112],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
      ))}
      {/* Glass shards scattered on ground */}
      <polygon points="72,164 84,158 80,168" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.5" />
      <polygon points="104,166 116,160 118,169" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Broken public park bench on right */}
      <g transform="translate(184 118)">
        <rect x="0" y="22" width="8" height="26" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
        <rect x="68" y="22" width="8" height="26" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
        {/* Snapped wooden bench slats */}
        <rect x="-4" y="0" width="38" height="9" rx="2" transform="rotate(14 -4 0)" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
        <rect x="40" y="6" width="40" height="9" rx="2" transform="rotate(-18 40 6)" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-4" y="18" width="84" height="8" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Swinging wooden baseball bat smashing public property */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '216px 64px' }}>
        <path
          d="M 224 68 L 146 88 C 138 90 136 80 144 76 L 222 60 Z"
          fill="#d97706"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={130} cy={84} r={9} fill="#ef4444" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'steal': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={120} cy={168} rx={64} ry={8} />

      {/* Museum / display marble pedestal on left */}
      <rect x="76" y="152" width="88" height="14" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="90" y="108" width="60" height="44" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="80" y="98" width="80" height="12" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Red velvet cushion */}
      <path d="M 92 98 Q 120 84 148 98 Z" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />

      {/* Empty dashed outline where the diamond belonged! */}
      <polygon
        points="108,76 132,76 140,86 120,104 100,86"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      {/* Tilted glass cloche dome lifted off to the left */}
      <g transform="translate(64 72) rotate(-28)">
        <path d="M -26 24 L -26 -4 A 26 26 0 0 1 26 -4 L 26 24 Z" fill="#dbeafe" fillOpacity="0.45" stroke="#60a5fa" strokeWidth="2" />
        <circle cx="0" cy="-33" r="4.5" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Gloved thief hand snatching sparkling blue diamond away to the right */}
      <g className="vv-box vv-anim-slide-right">
        {/* Sparkling blue cut diamond */}
        <g transform="translate(196 80)">
          <polygon points="-14,-12 14,-12 24,0 0,24 -24,0" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
          <polyline points="-24,0 24,0" stroke="#1e2f47" strokeWidth="1.6" />
          <polyline points="-14,-12 -7,0 0,24 7,0 14,-12" fill="none" stroke="#bae6fd" strokeWidth="1.6" />
          <StarFourPoint cx={-22} cy={-16} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
          <StarFourPoint cx={24} cy={-14} r={5} fill="#60a5fa" className="vv-anim-twinkle-2" />
        </g>

        {/* Black-gloved hand & sleeve pulling right */}
        <path
          d="M 284 64 L 222 68 C 210 68 202 72 198 78 C 204 82 214 82 220 79 L 220 88 C 212 90 206 90 202 86 C 206 94 218 96 228 92 L 284 88 Z"
          fill="#1e293b"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>

      <DirectionArrow x1={134} y1={52} x2={206} y2={52} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Police and emergencies (9 items)
     ======================================================================== */

  '911': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={174} rx={68} ry={7} />
      {/* Pulsing emergency SOS rings behind phone */}
      <circle cx="152" cy="96" r="68" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Three emergency dispatch emblems flanking the phone (Police, Ambulance +, Fire) */}
      <g transform="translate(56 62)">
        <circle cx="0" cy="0" r="20" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
        <PoliceBadge cx={0} cy={0} scale={0.78} />
      </g>
      <g transform="translate(56 122)">
        <circle cx="0" cy="0" r="20" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-4" y="-10" width="8" height="20" rx="2" fill="#dc2626" />
        <rect x="-10" y="-4" width="20" height="8" rx="2" fill="#dc2626" />
      </g>
      <g transform="translate(248 92)">
        <circle cx="0" cy="0" r="20" fill="#ffedd5" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 0 -11 C 8 -3 10 6 0 11 C -10 6 -8 -3 0 -11 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.6" />
        <circle cx="0" cy="4" r="3.5" fill="#fde047" />
      </g>

      {/* Smartphone displaying Emergency Call keypad & pulsing red call button */}
      <rect x="104" y="16" width="96" height="156" rx="16" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="111" y="28" width="82" height="132" rx="8" fill="#ffffff" />
      <rect x="138" y="21" width="28" height="3.5" rx="1.8" fill="#475569" />

      {/* Top emergency header bar */}
      <rect x="111" y="28" width="82" height="22" rx="6" fill="#ef4444" />
      <line x1="128" y1="39" x2="176" y2="39" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" />

      {/* 3x3 dial keypad with keys (row3,col3 -> row1,col1) lit in bright emergency red! */}
      {Array.from({ length: 9 }, (_, k) => {
        const col = k % 3
        const row = Math.floor(k / 3)
        const kx = 128 + col * 24
        const ky = 64 + row * 22
        const isFirst = k === 8
        const isDouble = k === 0
        return (
          <g key={k}>
            <circle
              cx={kx}
              cy={ky}
              r="8"
              fill={isFirst || isDouble ? '#fee2e2' : '#f1f5f9'}
              stroke={isFirst || isDouble ? '#dc2626' : '#cbd5e1'}
              strokeWidth={isFirst || isDouble ? '2.2' : '1.5'}
            />
            {isDouble && <circle cx={kx} cy={ky} r="11" fill="none" stroke="#ef4444" strokeWidth="1.4" />}
          </g>
        )
      })}
      {/* Dial trace path from bottom-right key (9) to top-left key (1, 1) */}
      <path d="M 176 108 L 128 64" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" />

      {/* Glowing red emergency handset call button */}
      <g className="vv-box vv-anim-heartbeat">
        <rect x="128" y="128" width="48" height="24" rx="12" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />
        <path
          d="M 143 136 C 143 142 149 145 157 145 L 160 142 L 156 139 L 154 141 C 151 140 149 138 148 136 L 150 134 L 147 130 Z"
          fill="#ffffff"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'arrest': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Flashing red and blue police beacon glows in background */}
      <circle cx="88" cy="64" r="34" fill="#ef4444" opacity="0.18" className="vv-box vv-anim-pulse-ring" />
      <circle cx="216" cy="64" r="34" fill="#2563eb" opacity="0.18" className="vv-box vv-anim-pulse-ring" />

      {/* Connecting steel chain links at top center */}
      <rect x="136" y="48" width="14" height="22" rx="6" fill="none" stroke="#475569" strokeWidth="4.5" />
      <rect x="145" y="54" width="20" height="12" rx="5" fill="none" stroke="#64748b" strokeWidth="4.5" />
      <rect x="158" y="48" width="14" height="22" rx="6" fill="none" stroke="#475569" strokeWidth="4.5" />

      {/* Left steel handcuff (closed) */}
      <g transform="translate(98 108) rotate(-14)">
        <rect x="-10" y="-44" width="20" height="18" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="0" cy="-35" r="2.5" fill="#1e2f47" />
        <circle cx="0" cy="0" r="32" fill="none" stroke="#cbd5e1" strokeWidth="11" />
        <circle cx="0" cy="0" r="37.5" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="0" cy="0" r="26.5" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      </g>

      {/* Right steel handcuff with swinging ratchet arm clicking shut */}
      <g transform="translate(206 108)">
        <rect x="-10" y="-44" width="20" height="18" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="0" cy="-35" r="2.5" fill="#1e2f47" />
        {/* Fixed outer half */}
        <path d="M 0 -32 A 32 32 0 1 1 -28 15" fill="none" stroke="#cbd5e1" strokeWidth="11" strokeLinecap="round" />
        <path d="M 0 -32 A 32 32 0 1 1 -28 15" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Hinged ratchet bow clicking closed in root viewBox coordinates */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '206px 76px' }}>
        <path d="M 206 76 A 32 32 0 0 0 178 123" fill="none" stroke="#94a3b8" strokeWidth="9" strokeLinecap="round" />
        <path d="M 206 76 A 32 32 0 0 0 178 123" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Click spark between cuffs */}
      <StarFourPoint cx={166} cy={126} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'arrest somebody': () => (
    <VocabSvgCanvas bg="#edf4fc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Patrol car hood & flashing roof lightbar on far left */}
      <path d="M 16 112 L 58 112 L 74 132 L 74 162 L 16 162 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="16" y="130" width="56" height="16" fill="#ffffff" />
      <rect x="20" y="102" width="14" height="9" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="34" y="102" width="14" height="9" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />
      <StarFourPoint cx={27} cy={92} r={7} fill="#ef4444" className="vv-anim-twinkle" />
      <StarFourPoint cx={41} cy={92} r={7} fill="#3b82f6" className="vv-anim-twinkle-2" />

      {/* Uniformed police officer on center-left */}
      <g transform="translate(116 96)">
        <path d="M -10 68 L -4 30 L 12 68" fill="none" stroke="#1e3a8a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-16" y="-12" width="32" height="44" rx="8" fill="#1e40af" stroke="#1e2f47" strokeWidth="2.3" />
        <PoliceBadge cx={8} cy={2} scale={0.48} />
        <circle cx="0" cy="-28" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Peaked police cap */}
        <path d="M -15 -34 L 16 -34 L 12 -46 L -12 -46 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2" />
        <path d="M -4 -34 L 20 -31" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
        {/* Officer's arm reaching forward to cuff suspect */}
        <path d="M 10 2 L 54 14" stroke="#1e40af" strokeWidth="9" strokeLinecap="round" />
        <circle cx="58" cy="15" r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Caught suspect on right with hands behind back in silver handcuffs */}
      <g transform="translate(206 102)">
        {/* Focal highlight ring around the person being arrested */}
        <ellipse cx="4" cy="12" rx="36" ry="58" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="6 4" />
        <path d="M -6 62 L 2 28 L 14 62" fill="none" stroke="#475569" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 2 28 L 8 -8" stroke="#64748b" strokeWidth="22" strokeLinecap="round" />
        {/* Arms pulled behind back */}
        <path d="M 4 -2 L -24 12" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="10" cy="-24" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Downcast expression */}
        <path d="M 12 -22 L 17 -20" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        {/* Gleaming silver handcuffs on wrists */}
        <circle cx="-26" cy="12" r="7" fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
        <circle cx="-26" cy="12" r="7" fill="none" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="-18" cy="16" r="7" fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
        <circle cx="-18" cy="16" r="7" fill="none" stroke="#1e2f47" strokeWidth="1.6" />
      </g>

      <DirectionArrow x1={134} y1={42} x2={182} y2={42} color="#2563eb" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'emergency': (uid) => (
    <VocabSvgCanvas bg="#fff1f2">
      <defs>
        <linearGradient id={`${uid}-siren`} x1="128" y1="58" x2="176" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="50%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={84} ry={8} />

      {/* Sweeping urgent light beams */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 98px' }}>
        <polygon points="152,98 28,48 28,118" fill="#fca5a5" opacity="0.45" />
        <polygon points="152,98 276,48 276,118" fill="#fca5a5" opacity="0.45" />
        {[ -65, -35, 35, 65 ].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={152 + Math.cos(rad) * 44}
              y1={98 + Math.sin(rad) * 44}
              x2={152 + Math.cos(rad) * 68}
              y2={98 + Math.sin(rad) * 68}
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )
        })}
      </g>

      {/* Expanding red alert ring */}
      <circle cx="152" cy="96" r="46" fill="none" stroke="#ef4444" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />

      {/* Red dome siren beacon */}
      <path
        d="M 118 134 L 122 86 A 30 30 0 0 1 182 86 L 186 134 Z"
        fill={`url(#${uid}-siren)`}
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Bright inner bulb filament */}
      <rect x="142" y="88" width="20" height="36" rx="10" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
      {/* Specular glass highlight */}
      <path d="M 129 124 L 132 88 A 20 20 0 0 1 146 70" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

      {/* Brushed steel siren base */}
      <rect x="106" y="134" width="92" height="16" rx="5" fill="#64748b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="96" y="150" width="112" height="12" rx="5" fill="#334155" stroke="#1e2f47" strokeWidth="2.5" />

      {/* Urgent exclamation badges flanking */}
      {[56, 248].map((ex) => (
        <g key={ex} transform={`translate(${ex} 86)`}>
          <g className="vv-box vv-anim-bounce">
            <polygon points="0,-16 16,12 -16,12" fill="#facc15" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="0" y1="-6" x2="0" y2="3" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="0" cy="7.5" r="1.6" fill="#1e2f47" />
          </g>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'enforce the law': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* Protected orderly city buildings on left behind shield */}
      <g fill="#bfdbfe" stroke="#3b82f6" strokeWidth="1.8">
        <rect x="26" y="86" width="28" height="72" rx="3" />
        <rect x="58" y="68" width="32" height="90" rx="3" />
      </g>

      {/* Open Royal Law Book at base */}
      <g transform="translate(96 138)">
        <path d="M -44 16 Q -22 8 0 18 Q 22 8 44 16 L 44 -8 Q 22 -16 0 -6 Q -22 -16 -44 -8 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <line x1="0" y1="-6" x2="0" y2="18" stroke="#1e2f47" strokeWidth="2" />
        <line x1="-34" y1="0" x2="-10" y2="2" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="2" x2="34" y2="0" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Large authoritative Law-Enforcement Shield with balanced scales */}
      <g transform="translate(152 84)">
        <path
          d="M 0 -52 C 18 -42 36 -42 46 -32 C 46 8 32 36 0 56 C -32 36 -46 8 -46 -32 C -36 -42 -18 -42 0 -52 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M 0 -41 C 14 -33 28 -33 36 -25 C 36 5 24 27 0 44 C -24 27 -36 5 -36 -25 C -28 -33 -14 -33 0 -41 Z"
          fill="#dbeafe"
          stroke="#1d4ed8"
          strokeWidth="1.8"
        />
        {/* Golden Scales of Justice inside shield */}
        <line x1="0" y1="-24" x2="0" y2="22" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="-14" y1="22" x2="14" y2="22" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="-22" y1="-14" x2="22" y2="-14" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M -28 2 L -22 -14 L -16 2 Z" fill="none" stroke="#d97706" strokeWidth="1.8" />
        <path d="M -30 2 A 8 6 0 0 0 -14 2 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
        <path d="M 16 2 L 22 -14 L 28 2 Z" fill="none" stroke="#d97706" strokeWidth="1.8" />
        <path d="M 14 2 A 8 6 0 0 0 30 2 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
      </g>

      {/* Glowing blue protective barrier arc repelling incoming red violation arrow! */}
      <path d="M 196 32 A 68 68 0 0 1 196 142" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={276} y1={86} x2={216} y2={86} color="#ef4444" width={4} head={9} />
      </g>
      <StarFourPoint cx={208} cy={86} r={8} fill="#60a5fa" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'police': () => (
    <VocabSvgCanvas bg="#edf4fc">
      <GroundShadow cx={152} cy={170} rx={124} ry={8} />

      {/* Police Headquarters building on left/center */}
      <rect x="28" y="34" width="136" height="128" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="22" y="26" width="148" height="14" rx="4" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Shield crest centered on station roof */}
      <PoliceBadge cx={96} cy={34} scale={0.95} />
      {/* Station windows */}
      {[44, 84, 124].map((wx) => (
        <rect key={wx} x={wx} y="60" width="24" height="26" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Entrance double doors */}
      <rect x="74" y="108" width="44" height="54" rx="3" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
      <line x1="96" y1="108" x2="96" y2="162" stroke="#1e2f47" strokeWidth="2" />

      {/* Two uniformed officers standing on duty */}
      {[152, 180].map((ox, i) => (
        <g key={ox} transform={`translate(${ox} 126)`}>
          <rect x="-8" y="4" width="16" height="32" rx="4" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2" />
          <circle cx="0" cy="-6" r="7.5" fill={i === 0 ? '#fbd3b4' : '#dfa378'} stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="-9" y="-15" width="18" height="5" rx="2" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}

      {/* Black-and-white Police Cruiser in foreground right */}
      <g transform="translate(154 106)">
        {/* Roof siren bar */}
        <rect x="46" y="-8" width="14" height="8" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="60" y="-8" width="14" height="8" rx="2" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />
        <StarFourPoint cx={53} cy={-16} r={6} fill="#ef4444" className="vv-anim-twinkle" />
        <StarFourPoint cx={67} cy={-16} r={6} fill="#3b82f6" className="vv-anim-twinkle-2" />

        <path
          d="M 10 30 L 28 24 L 44 0 L 86 0 L 106 22 L 126 28 C 130 30 132 36 132 46 L 8 46 L 8 34 Z"
          fill="#1e293b"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* White center doors + gold star */}
        <rect x="40" y="22" width="52" height="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <PoliceBadge cx={66} cy={33} scale={0.45} />
        <path d="M 46 5 L 82 5 L 98 22 L 34 22 Z" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="34" cy="48" r="12" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="34" cy="48" r="5" fill="#cbd5e1" />
        <circle cx="104" cy="48" r="12" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="104" cy="48" r="5" fill="#cbd5e1" />
      </g>
    </VocabSvgCanvas>
  ),

  'police officer': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Circular portrait medallion backdrop */}
      <circle cx="152" cy="98" r="72" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2.5" />
      <GroundShadow cx={152} cy={176} rx={68} ry={6} />

      {/* Half-body portrait of an individual uniformed Police Officer */}
      <g transform="translate(152 104)">
        {/* Navy uniform torso & epaulets */}
        <path
          d="M -52 64 C -50 26 -34 10 -16 8 L 16 8 C 34 10 50 26 52 64 Z"
          fill="#1e3a8a"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Shoulder epaulets */}
        <rect x="-42" y="12" width="18" height="7" rx="3" transform="rotate(-14 -42 12)" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="24" y="8" width="18" height="7" rx="3" transform="rotate(14 24 8)" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
        {/* White collar & dark navy tie */}
        <polygon points="-12,8 0,22 12,8" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="-4,18 4,18 6,52 0,58 -6,52" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.6" />
        {/* Utility belt at bottom */}
        <rect x="-50" y="54" width="100" height="10" rx="2" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-8" y="53" width="16" height="12" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Shoulder walkie-talkie */}
        <rect x="-32" y="24" width="10" height="16" rx="2" fill="#1e293b" stroke="#1e2f47" strokeWidth="1.6" />
        <line x1="-29" y1="24" x2="-29" y2="16" stroke="#1e2f47" strokeWidth="2" />

        {/* Gleaming gold badge on chest */}
        <PoliceBadge cx={22} cy={32} scale={0.78} />

        {/* Friendly authoritative face */}
        <rect x="-8" y="-4" width="16" height="14" rx="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="0" cy="-22" r="22" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.5" />
        <circle cx="-7" cy="-22" r="2.3" fill="#1e2f47" />
        <circle cx="7" cy="-22" r="2.3" fill="#1e2f47" />
        <path d="M -6 -13 Q 0 -8 6 -13" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

        {/* Peaked octagonal police cap with gold emblem */}
        <path
          d="M -26 -38 L -32 -52 L 0 -62 L 32 -52 L 26 -38 Z"
          fill="#1e3a8a"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="-24" y="-40" width="48" height="7" rx="2" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <path d="M -22 -33 Q 0 -25 22 -33" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
        <PoliceBadge cx={0} cy={-49} scale={0.5} />

        {/* Raised navy uniform sleeve & white-gloved stop/salute hand */}
        <path d="M -42 36 Q -60 36 -56 14" fill="none" stroke="#1e2f47" strokeWidth="16" strokeLinecap="round" />
        <path d="M -42 36 Q -60 36 -56 14" fill="none" stroke="#1e3a8a" strokeWidth="11.5" strokeLinecap="round" />
        <g transform="translate(-56 4)">
          <rect x="-8" y="-12" width="18" height="22" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="-2" y1="-10" x2="-2" y2="0" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1="4" y1="-10" x2="4" y2="0" stroke="#cbd5e1" strokeWidth="1.6" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'suspect': () => (
    <VocabSvgCanvas bg="#f4f6fb">
      {/* Police lineup wall with horizontal height-chart lines */}
      <rect x="24" y="20" width="256" height="152" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      {[46, 68, 90, 112, 134].map((ly) => (
        <line key={ly} x1="34" y1={ly} x2="270" y2={ly} stroke="#e2e8f0" strokeWidth="1.6" />
      ))}

      {/* Three lineup silhouettes (#1, #2 highlighted suspect, #3) */}
      {/* Person 1 (faded) */}
      <g transform="translate(74 114)" opacity="0.45">
        <circle cx="0" cy="-30" r="13" fill="#94a3b8" />
        <path d="M -22 44 C -20 8 -12 -10 0 -10 C 12 -10 20 8 22 44 Z" fill="#94a3b8" />
        <text x="0" y="26" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>
      </g>

      {/* Person 3 (faded) */}
      <g transform="translate(230 114)" opacity="0.45">
        <circle cx="0" cy="-26" r="13" fill="#94a3b8" />
        <path d="M -22 44 C -20 12 -12 -6 0 -6 C 12 -6 20 12 22 44 Z" fill="#94a3b8" />
        <text x="0" y="26" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">3</text>
      </g>

      {/* Person 2: Shady SUSPECT in trenchcoat collar & fedora with floating ? */}
      <g transform="translate(152 114)">
        <circle cx="0" cy="-14" r="46" fill="#fef3c7" opacity="0.7" />
        <path d="M -28 46 C -26 6 -16 -12 0 -12 C 16 -12 26 6 28 46 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.3" />
        {/* Upturned coat collar */}
        <polygon points="-18,-8 -8,-22 0,-8 8,-22 18,-8" fill="#475569" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="0" cy="-30" r="13" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Hat brim */}
        <ellipse cx="0" cy="-38" rx="20" ry="4.5" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        <path d="M -12 -38 L -9 -50 L 9 -50 L 12 -38 Z" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
        {/* Glowing eyes */}
        <circle cx="-4.5" cy="-30" r="1.8" fill="#fde047" />
        <circle cx="4.5" cy="-30" r="1.8" fill="#fde047" />
        {/* Question mark badge */}
        <text x="0" y="28" textAnchor="middle" fill="#fbbf24" fontSize="22" fontWeight="900">?</text>
      </g>

      {/* Detective's large magnifying glass inspecting #2 */}
      <g className="vv-box vv-anim-float">
        <line x1="184" y1="124" x2="224" y2="160" stroke="#85532c" strokeWidth="9" strokeLinecap="round" />
        <line x1="184" y1="124" x2="224" y2="160" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <circle cx="152" cy="94" r="42" fill="#38bdf8" fillOpacity="0.12" stroke="#2563eb" strokeWidth="5" />
        <circle cx="152" cy="94" r="44.5" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 124 72 A 34 34 0 0 1 150 60" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'ticket': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Slanted car hood & windshield at left/bottom */}
      <path d="M 20 176 L 56 44 L 284 44 L 284 176 Z" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 16 154 L 288 154 L 288 184 L 16 184 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Bright yellow perforated traffic violation TICKET pinned under wiper */}
      <g transform="translate(148 98) rotate(-8)">
        <rect x="-42" y="-56" width="84" height="112" rx="6" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.5" />
        {/* Red violation header */}
        <rect x="-42" y="-56" width="84" height="22" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="-24" cy="-45" r="6" fill="#ffffff" />
        <text x="-24" y="-41" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="900">!</text>
        <line x1="-10" y1="-45" x2="28" y2="-45" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

        {/* Checkboxes & fine amount */}
        <rect x="-30" y="-22" width="10" height="10" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M -28 -17 L -25 -14 L -20 -21" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-12" y1="-17" x2="28" y2="-17" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />

        <rect x="-30" y="-4" width="10" height="10" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <line x1="-12" y1="1" x2="22" y2="1" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />

        {/* Perforation line + $ penalty box */}
        <line x1="-38" y1="20" x2="38" y2="20" stroke="#b45309" strokeWidth="1.8" strokeDasharray="4 4" />
        <rect x="-26" y="28" width="52" height="20" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <text x="0" y="43" textAnchor="middle" fill="#dc2626" fontSize="14" fontWeight="900">$</text>
      </g>

      {/* Black windshield wiper blade clamping across the ticket */}
      <line x1="68" y1="158" x2="206" y2="96" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <circle cx="68" cy="158" r="7" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />

      {/* Officer's navy-sleeved hand with pen issuing citation */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '252px 72px' }}>
        <path d="M 288 54 L 236 68 L 242 86 L 288 74 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="232" cy="78" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <line x1="214" y1="88" x2="238" y2="66" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Courts, trials, and verdicts (13 items)
     ======================================================================== */

  'court': () => (
    <VocabSvgCanvas bg="#edf4fc">
      <GroundShadow cx={152} cy={172} rx={122} ry={8} />

      {/* Grand neoclassical Courthouse exterior */}
      {/* Stepped stone foundation */}
      <rect x="34" y="156" width="236" height="10" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="46" y="146" width="212" height="10" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="58" y="136" width="188" height="10" rx="2" fill="#f1f5f9" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Inner courthouse wall & oak double doors */}
      <rect x="70" y="70" width="164" height="66" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="132" y="88" width="40" height="48" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="152" y1="88" x2="152" y2="136" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="147" cy="114" r="2" fill="#fbbf24" />
      <circle cx="157" cy="114" r="2" fill="#fbbf24" />

      {/* Four fluted Ionic columns */}
      {[78, 116, 188, 226].map((cx) => (
        <g key={cx}>
          <rect x={cx - 8} y="72" width="16" height="64" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1={cx - 3} y1="76" x2={cx - 3} y2="132" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1={cx + 3} y1="76" x2={cx + 3} y2="132" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x={cx - 11} y="68" width="22" height="6" rx="2" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
          <rect x={cx - 10} y="131" width="20" height="5" rx="1.5" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
        </g>
      ))}

      {/* Architrave & triangular pediment with sculpted Scales of Justice */}
      <rect x="56" y="58" width="192" height="10" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="48,58 152,18 256,58" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="72,53 152,24 232,53" fill="#eff6ff" stroke="#94a3b8" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Balanced scales inside pediment */}
      <line x1="152" y1="30" x2="152" y2="49" stroke="#d97706" strokeWidth="2.4" />
      <line x1="138" y1="35" x2="166" y2="35" stroke="#d97706" strokeWidth="2.2" />
      <circle cx="138" cy="43" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
      <circle cx="166" cy="43" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'law': () => (
    <VocabSvgCanvas bg="#f5f3ee">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />

      {/* Thick royal-blue & gold Law Code tome on left */}
      <g transform="translate(86 112)">
        <rect x="-46" y="-44" width="76" height="92" rx="6" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.5" />
        <rect x="-46" y="-44" width="14" height="92" rx="4" fill="#172554" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Gold page edges at bottom */}
        <rect x="-32" y="40" width="60" height="8" rx="2" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" />
        {/* Embossed gold section symbol § on cover */}
        <rect x="-20" y="-28" width="38" height="52" rx="4" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
        <text x="-1" y="6" textAnchor="middle" fill="#fbbf24" fontSize="26" fontWeight="800">§</text>
      </g>

      {/* Gleaming brass Scales of Justice on right */}
      <g transform="translate(202 96)">
        {/* Base & central pillar */}
        <ellipse cx="0" cy="62" rx="30" ry="7" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="-18" y="54" width="36" height="8" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-4" y="-44" width="8" height="98" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="0" cy="-48" r="7" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />

        {/* Balanced beam & suspended pans */}
        <path d="M -46 -36 Q 0 -44 46 -36" fill="none" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M -46 -36 Q 0 -44 46 -36" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />

        {[-44, 44].map((px) => (
          <g key={px} transform={`translate(${px} -36)`}>
            <line x1="0" y1="0" x2="-12" y2="32" stroke="#475569" strokeWidth="1.7" />
            <line x1="0" y1="0" x2="12" y2="32" stroke="#475569" strokeWidth="1.7" />
            <path d="M -16 32 A 16 9 0 0 0 16 32 Z" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'law court': () => (
    <VocabSvgCanvas bg="#f7f2eb">
      {/* Symmetrical interior courtroom architecture */}
      {/* Wainscoted wood walls */}
      <rect x="18" y="16" width="268" height="160" rx="10" fill="#fefcf9" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="20" y="92" width="264" height="82" rx="8" fill="#e7d7c3" />
      <line x1="20" y1="92" x2="284" y2="92" stroke="#85532c" strokeWidth="2.5" />

      {/* Red center courtroom aisle carpet */}
      <polygon points="134,118 170,118 196,174 108,174" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />

      {/* Elevated mahogany Judge's Bench at back center */}
      <rect x="104" y="48" width="96" height="52" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="98" y="44" width="108" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="74" r="13" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="145" y1="71" x2="159" y2="71" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="152" y1="66" x2="152" y2="81" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Emblem on wall above bench */}
      <circle cx="152" cy="30" r="9" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />

      {/* Witness box on left & Jury box railing on right */}
      <rect x="44" y="66" width="48" height="38" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="212" y="66" width="54" height="38" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      {[222, 234, 246, 258].map((bx) => (
        <line key={bx} x1={bx} y1="68" x2={bx} y2="84" stroke="#fef3c7" strokeWidth="2" />
      ))}

      {/* Two counsel tables & wooden bar railing in foreground */}
      <rect x="44" y="122" width="68" height="24" rx="3" fill="#9a6238" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="192" y="122" width="68" height="24" rx="3" fill="#9a6238" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="26" y1="156" x2="116" y2="156" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="188" y1="156" x2="278" y2="156" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'lawyer': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={172} rx={110} ry={8} />

      {/* Speech bubble with balanced legal argument checklist */}
      <g transform="translate(216 56)">
        <g className="vv-box vv-anim-float">
          <rect x="-44" y="-30" width="88" height="54" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
          <polygon points="-24,24 -36,36 -10,24" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="-23" y1="24" x2="-11" y2="24" stroke="#ffffff" strokeWidth="3" />
          <text x="-26" y="4" textAnchor="middle" fill="#2563eb" fontSize="22" fontWeight="800">§</text>
          <line x1="-8" y1="-12" x2="28" y2="-12" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          <line x1="-8" y1="0" x2="24" y2="0" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-8" y1="12" x2="18" y2="12" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Lawyer in tailored suit advocating behind counsel lectern */}
      <g transform="translate(116 94)">
        {/* Tailored charcoal suit */}
        <path d="M -38 66 C -36 24 -22 8 -8 8 L 12 8 C 26 8 36 22 40 66 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.5" />
        {/* Crisp white shirt & burgundy tie */}
        <polygon points="-8,8 2,34 12,8" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="-1,14 5,14 6,36 2,42 -2,36" fill="#dc2626" stroke="#1e2f47" strokeWidth="1.5" />
        {/* Tiny gold scales lapel pin */}
        <circle cx="-14" cy="24" r="3.5" fill="#fbbf24" />

        {/* Head */}
        <circle cx="2" cy="-14" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M -16 -18 C -16 -36 20 -36 20 -16 C 14 -24 -8 -24 -16 -18 Z" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="-3" cy="-14" r="2" fill="#1e2f47" />
        <circle cx="8" cy="-14" r="2" fill="#1e2f47" />
        <path d="M -2 -6 Q 4 -2 9 -6" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

        {/* Raised persuasive arm + left sleeve & hand holding legal brief folder */}
        <path d="M 24 18 L 50 -2" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
        <path d="M 24 18 L 50 -2" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <circle cx="54" cy="-6" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-46" y="18" width="28" height="22" rx="3" transform="rotate(-12 -46 18)" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />
        <path d="M -28 24 Q -36 34 -24 38" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M -28 24 Q -36 34 -24 38" fill="none" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
        <circle cx="-22" cy="36" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Wooden lectern & leather briefcase on floor */}
      <polygon points="88,136 156,136 148,172 96,172" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="82" y="130" width="80" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Leather briefcase & stacked law books on right */}
      <rect x="196" y="134" width="52" height="36" rx="5" fill="#9a6238" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 212 134 L 212 127 A 4 4 0 0 1 216 123 L 228 123 A 4 4 0 0 1 232 127 L 232 134" fill="none" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="218" y="146" width="8" height="6" rx="1.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'judge': () => (
    <VocabSvgCanvas bg="#f7f2eb">
      {/* Authoritative Judge in black judicial robes behind elevated mahogany bench */}
      {/* Judge torso & robes */}
      <g transform="translate(142 78)">
        <path d="M -46 42 C -42 10 -26 -2 -10 -2 L 10 -2 C 26 -2 42 10 46 42 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
        {/* White judicial collar bands */}
        <polygon points="-8,-2 -2,-2 -4,20 -11,20" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <polygon points="2,-2 8,-2 11,20 4,20" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

        {/* Head with silver hair & glasses */}
        <circle cx="0" cy="-24" r="19" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M -19 -26 C -20 -46 20 -46 19 -26 C 12 -36 -12 -36 -19 -26 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="-7" cy="-23" r="5.5" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="7" cy="-23" r="5.5" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <line x1="-1.5" y1="-23" x2="1.5" y2="-23" stroke="#1e2f47" strokeWidth="2" />
        <line x1="-5" y1="-12" x2="5" y2="-12" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Elevated Mahogany Bench across lower frame */}
      <rect x="34" y="114" width="236" height="62" rx="6" fill="#85532c" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="26" y="106" width="252" height="12" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="52" y="128" width="76" height="36" rx="3" fill="#9a6238" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="176" y="128" width="76" height="36" rx="3" fill="#9a6238" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Wooden sound block & judge's sleeve/hand striking Gavel */}
      <ellipse cx="212" cy="105" rx="20" ry="6" fill="#5c361a" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '166px 86px' }}>
        <path d="M 156 96 L 170 86" fill="none" stroke="#1e2f47" strokeWidth="15" strokeLinecap="round" />
        <path d="M 156 96 L 170 86" fill="none" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
        <WoodGavel cx={166} cy={86} rotate={4} />
        <circle cx="171" cy="86" r="6.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <StarFourPoint cx={236} cy={92} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'jury': () => (
    <VocabSvgCanvas bg="#f5f1ea">
      <GroundShadow cx={152} cy={174} rx={124} ry={7} />

      {/* Two-tier wooden Jury Box holding 12 diverse citizen jurors (2 rows x 6)! */}
      <rect x="24" y="34" width="256" height="132" rx="10" fill="#e7d7c3" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Back row of 6 jurors */}
      {Array.from({ length: 6 }, (_, i) => {
        const jx = 54 + i * 39
        const skins = ['#fbd3b4', '#dfa378', '#8d5524', '#f1c27d', '#fbd3b4', '#c68642']
        const shirts = ['#3b82f6', '#ef4444', '#10b981', '#8b5cf6', '#f59e0b', '#0ea5e9']
        const hairs = ['#1e293b', '#92400e', '#0f172a', '#d97706', '#64748b', '#451a03']
        return (
          <g key={`b-${i}`} transform={`translate(${jx} 68)`}>
            <path d="M -14 22 C -14 8 -8 2 0 2 C 8 2 14 8 14 22 Z" fill={shirts[i]} stroke="#1e2f47" strokeWidth="2" />
            <circle cx="0" cy="-8" r="9.5" fill={skins[i]} stroke="#1e2f47" strokeWidth="2" />
            <path d="M -9.5 -10 A 9.5 9.5 0 0 1 9.5 -10 Z" fill={hairs[i]} />
          </g>
        )
      })}

      {/* Middle tier divider rail */}
      <rect x="26" y="88" width="252" height="8" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />

      {/* Front row of 6 jurors */}
      {Array.from({ length: 6 }, (_, i) => {
        const jx = 54 + i * 39
        const skins = ['#dfa378', '#fbd3b4', '#c68642', '#fbd3b4', '#8d5524', '#f1c27d']
        const shirts = ['#ec4899', '#2563eb', '#14b8a6', '#64748b', '#eab308', '#6366f1']
        const hairs = ['#451a03', '#b45309', '#1e293b', '#cbd5e1', '#0f172a', '#78350f']
        return (
          <g key={`f-${i}`} transform={`translate(${jx} 116)`}>
            <path d="M -15 24 C -15 8 -8 2 0 2 C 8 2 15 8 15 24 Z" fill={shirts[i]} stroke="#1e2f47" strokeWidth="2" />
            <circle cx="0" cy="-8" r="10" fill={skins[i]} stroke="#1e2f47" strokeWidth="2" />
            <path d="M -10 -10 A 10 10 0 0 1 10 -10 Z" fill={hairs[i]} />
          </g>
        )
      })}

      {/* Front oak Jury Box paneled wall & railing */}
      <rect x="22" y="136" width="260" height="32" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="18" y="132" width="268" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      {[42, 114, 186].map((px) => (
        <rect key={px} x={px} y="144" width="46" height="18" rx="2" fill="#9a6238" stroke="#1e2f47" strokeWidth="1.6" />
      ))}
    </VocabSvgCanvas>
  ),

  'trial': () => (
    <VocabSvgCanvas bg="#f6f3ec">
      {/* Active adversarial Trial in full session */}
      {/* Judge presiding on high bench at top center */}
      <g transform="translate(152 54)">
        <circle cx="0" cy="-22" r="10" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        <path d="M -18 4 C -16 -8 -8 -12 0 -12 C 8 -12 16 -8 18 4 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-42" y="4" width="84" height="30" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="-46" y="0" width="92" height="7" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Evidence chart on easel at upper left */}
      <g transform="translate(54 68)">
        <line x1="-12" y1="24" x2="-18" y2="42" stroke="#85532c" strokeWidth="2.5" />
        <line x1="12" y1="24" x2="18" y2="42" stroke="#85532c" strokeWidth="2.5" />
        <rect x="-22" y="-18" width="44" height="42" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polyline points="-14,12 -4,0 6,8 14,-8" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Witness in stand at upper right */}
      <g transform="translate(248 74)">
        <circle cx="0" cy="-14" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M -14 8 C -12 -2 -6 -5 0 -5 C 6 -5 12 -2 14 8 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="-22" y="8" width="44" height="24" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Opposing Prosecutor (left) & Defense + Defendant (right) debating! */}
      {/* Prosecutor */}
      <g transform="translate(86 138)">
        <circle cx="0" cy="-24" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
        <path d="M -18 28 C -16 2 -8 -10 0 -10 C 8 -10 16 2 18 28 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 10 -2 L 32 -12" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
        {/* Speech bubble */}
        <g transform="translate(28 -36)">
          <g className="vv-box vv-anim-float">
            <rect x="-18" y="-12" width="36" height="22" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <text x="0" y="3" textAnchor="middle" fill="#1d4ed8" fontSize="13" fontWeight="900">!</text>
          </g>
        </g>
      </g>

      {/* Defense lawyer + Defendant */}
      <g transform="translate(212 138)">
        <circle cx="0" cy="-24" r="11" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.1" />
        <path d="M -18 28 C -16 2 -8 -10 0 -10 C 8 -10 16 2 18 28 Z" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M -10 -2 L -32 -12" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
        {/* Seated defendant beside defense */}
        <circle cx="34" cy="-16" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 20 28 C 22 8 28 0 34 0 C 40 0 46 8 48 28 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        {/* Speech bubble */}
        <g transform="translate(-28 -36)">
          <g className="vv-box vv-anim-float-delay">
            <rect x="-18" y="-12" width="36" height="22" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="0" y="3" textAnchor="middle" fill="#b45309" fontSize="13" fontWeight="900">?</text>
          </g>
        </g>
      </g>

      {/*Opposing exchange arrows in center*/}
      <DirectionArrow x1={126} y1={134} x2={172} y2={134} color="#2563eb" width={2.5} head={6} />
      <DirectionArrow x1={172} y1={148} x2={126} y2={148} color="#d97706" width={2.5} head={6} />
    </VocabSvgCanvas>
  ),

  'evidence': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Clear zip-seal Forensic Exhibit Bag #1 */}
      <g transform="translate(116 94)">
        <rect x="-64" y="-66" width="128" height="136" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="-64" y="-66" width="128" height="24" rx="8" fill="#facc15" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="-58" y1="-36" x2="58" y2="-36" stroke="#ef4444" strokeWidth="2.4" />
        <circle cx="-44" cy="-54" r="8" fill="#1e2f47" />
        <text x="-44" y="-50" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">1</text>
        <line x1="-28" y1="-54" x2="44" y2="-54" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />

        {/* Concentric Fingerprint Arch Card inside bag */}
        <rect x="-42" y="-22" width="84" height="78" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
        {[10, 17, 24, 31].map((r) => (
          <path
            key={r}
            d={`M ${-r * 0.85} ${28} L ${-r * 0.85} ${12} A ${r * 0.85} ${r} 0 0 1 ${r * 0.85} ${12} L ${r * 0.85} ${28}`}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
        {/* Forensic laser scan line */}
        <g className="vv-anim-scan">
          <line x1="-38" y1="16" x2="38" y2="16" stroke="#ef4444" strokeWidth="2.2" />
        </g>
      </g>

      {/* DNA sample tube + yellow tent marker #2 on right */}
      <g transform="translate(226 78)">
        <rect x="-12" y="-34" width="24" height="68" rx="12" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="-14" y="-40" width="28" height="10" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        {/* DNA double helix curve inside vial */}
        <path d="M -6 -20 Q 6 -10 -6 0 T -6 20" fill="none" stroke="#2563eb" strokeWidth="2.2" />
        <path d="M 6 -20 Q -6 -10 6 0 T 6 20" fill="none" stroke="#ec4899" strokeWidth="2.2" />
      </g>

      <g transform="translate(212 132)">
        <polygon points="0,32 18,0 36,32" fill="#facc15" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="36,32 18,0 44,26" fill="#eab308" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="18" y="25" textAnchor="middle" fill="#1e2f47" fontSize="14" fontWeight="900">2</text>
      </g>
    </VocabSvgCanvas>
  ),

  'find somebody guilty': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={216} cy={168} rx={52} ry={7} />

      {/* Left: Judge's gavel striking sound block */}
      <ellipse cx="78" cy="128" rx="28" ry="8" fill="#5c361a" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="50" y="128" width="56" height="12" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.3" />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '34px 98px' }}>
        <WoodGavel cx={34} cy={98} rotate={6} />
      </g>
      <StarFourPoint cx={102} cy={110} r={7} fill="#ef4444" className="vv-anim-twinkle" />

      {/* Bold red ruling arrow pointing directly to the defendant */}
      <DirectionArrow x1={114} y1={104} x2={166} y2={104} color="#dc2626" width={4.2} head={10} />

      {/* Right: Defendant in crimson spotlight with bold Red X ruling badge */}
      <g transform="translate(218 108)">
        <circle cx="0" cy="-6" r="52" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 4" />
        {/* Slumped person */}
        <path d="M -26 56 C -24 22 -14 8 0 8 C 14 8 24 22 26 56 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="0" cy="-12" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        {/* Downcast eyes & frown */}
        <path d="M -6 -12 L -2 -10 M 6 -12 L 2 -10" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M -5 -4 Q 0 -8 5 -4" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

        {/* Red X verdict badge above defendant */}
        <g transform="translate(0 -46)">
          <g className="vv-box vv-anim-heartbeat">
            <circle cx="0" cy="0" r="15" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" />
            <path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'find somebody not guilty': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={216} cy={168} rx={52} ry={7} />

      {/* Left: Gavel resting peacefully + balanced green scale badge */}
      <ellipse cx="74" cy="128" rx="28" ry="8" fill="#85532c" stroke="#1e2f47" strokeWidth="2.3" />
      <WoodGavel cx={34} cy={108} rotate={2} />
      <circle cx="74" cy="62" r="20" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <line x1="74" y1="50" x2="74" y2="72" stroke="#15803d" strokeWidth="2.2" />
      <line x1="62" y1="56" x2="86" y2="56" stroke="#15803d" strokeWidth="2.2" />
      <circle cx="62" cy="64" r="3.5" fill="#22c55e" />
      <circle cx="86" cy="64" r="3.5" fill="#22c55e" />

      {/* Bold green acquittal arrow pointing to freed person */}
      <DirectionArrow x1={114} y1={104} x2={166} y2={104} color="#16a34a" width={4.2} head={10} />

      {/* Right: Relieved acquitted person with falling open cuffs & Green Checkmark */}
      <g transform="translate(218 108)">
        <circle cx="0" cy="-6" r="52" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
        <path d="M -26 56 C -24 22 -14 8 0 8 C 14 8 24 22 26 56 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Raised relieved arms */}
        <path d="M -18 18 L -34 -2 M 18 18 L 34 -2" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
        <circle cx="0" cy="-12" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M -6 -14 Q -4 -17 -2 -14 M 2 -14 Q 4 -17 6 -14" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M -6 -6 Q 0 0 6 -6" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

        {/* Unfastened cuffs dropping away */}
        <g className="vv-box vv-anim-slide-down">
          <path d="M -38 22 A 7 7 0 1 1 -30 14" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <path d="M 38 22 A 7 7 0 1 0 30 14" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Bright green checkmark acquittal badge */}
        <g transform="translate(0 -46)">
          <circle cx="0" cy="0" r="15" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
          <path d="M -6 0 L -2 5 L 7 -5" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <StarFourPoint cx={-42} cy={-38} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
        <StarFourPoint cx={42} cy={-34} r={6} fill="#22c55e" className="vv-anim-twinkle-2" />
      </g>
    </VocabSvgCanvas>
  ),

  'guilty': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Left: Sweating remorseful figure weighed down by heavy iron ball & chain */}
      <g transform="translate(98 110)">
        <path d="M -30 56 C -28 20 -16 6 0 6 C 16 6 28 20 30 56 Z" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Head bowed in guilt + falling sweat drop */}
        <circle cx="4" cy="-14" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M -4 -14 L 2 -11 M 12 -14 L 6 -11" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M -2 -3 Q 4 -8 10 -3" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M -16 -27 C -21 -19 -20 -13 -16 -13 C -12 -13 -11 -19 -16 -27 Z"
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth="1.6"
          className="vv-box vv-anim-drip"
        />
        {/* Shackle chain to heavy black iron ball */}
        <path d="M 24 48 Q 42 54 52 48" fill="none" stroke="#334155" strokeWidth="3.5" strokeDasharray="5 3" />
        <circle cx="64" cy="44" r="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="60" cy="39" r="3" fill="#64748b" />
      </g>

      {/* Right: Scales of Justice tipped heavily DOWN on the red X culpable side */}
      <g transform="translate(216 96)">
        <rect x="-18" y="56" width="36" height="8" rx="3" fill="#b45309" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-3" y="-44" width="6" height="100" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
        {/* Tilted beam */}
        <line x1="-38" y1="-44" x2="38" y2="-22" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        {/* Left light pan high */}
        <line x1="-38" y1="-44" x2="-46" y2="-20" stroke="#64748b" strokeWidth="1.6" />
        <line x1="-38" y1="-44" x2="-30" y2="-20" stroke="#64748b" strokeWidth="1.6" />
        <path d="M -48 -20 A 10 6 0 0 0 -28 -20 Z" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Right heavy red guilt pan slammed low */}
        <line x1="38" y1="-22" x2="26" y2="10" stroke="#64748b" strokeWidth="1.6" />
        <line x1="38" y1="-22" x2="50" y2="10" stroke="#64748b" strokeWidth="1.6" />
        <circle cx="38" cy="2" r="11" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 34 -2 L 42 6 M 42 -2 L 34 6" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 22 10 A 16 8 0 0 0 54 10 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'not guilty': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={96} ry={8} />

      {/* Warm exoneration halo behind upright innocent figure & green check shield */}
      <circle cx="152" cy="94" r="68" fill="#dcfce7" stroke="#86efac" strokeWidth="2.4" />

      {/* Upright calm person on left with hand over heart */}
      <g transform="translate(114 108)">
        <path d="M -30 56 C -28 20 -16 6 0 6 C 16 6 28 20 30 56 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Hand resting peacefully over heart */}
        <path d="M -22 32 Q -6 22 6 24" fill="none" stroke="#2563eb" strokeWidth="9" strokeLinecap="round" />
        <circle cx="8" cy="24" r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="0" cy="-16" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="-6" cy="-18" r="2.2" fill="#1e2f47" />
        <circle cx="6" cy="-18" r="2.2" fill="#1e2f47" />
        <path d="M -6 -9 Q 0 -3 6 -9" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Large gleaming Emerald Exoneration Shield + open broken chain */}
      <g transform="translate(198 92)">
        <g className="vv-box vv-anim-float">
          <path
            d="M 0 -38 C 14 -30 28 -30 36 -22 C 36 8 24 28 0 42 C -24 28 -36 8 -36 -22 C -28 -30 -14 -30 0 -38 Z"
            fill="#16a34a"
            stroke="#1e2f47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M -12 0 L -3 10 L 15 -10"
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      <StarFourPoint cx={82} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={48} r={8} fill="#22c55e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'reach a verdict': () => (
    <VocabSvgCanvas bg="#f5f7fc">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />

      {/* Circular jury deliberation table with jurors converging on ONE shared Verdict! */}
      <ellipse cx="152" cy="122" rx="92" ry="36" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
      <ellipse cx="152" cy="118" rx="82" ry="28" fill="#d29c6e" />

      {/* Juror figures seated around table */}
      {[
        [68, 96, '#3b82f6'],
        [106, 78, '#ec4899'],
        [198, 78, '#10b981'],
        [236, 96, '#8b5cf6'],
      ].map(([jx, jy, col], idx) => (
        <g key={idx} transform={`translate(${jx} ${jy})`}>
          <path d="M -14 18 C -12 4 -6 0 0 0 C 6 0 12 4 14 18 Z" fill={col} stroke="#1e2f47" strokeWidth="2" />
          <circle cx="0" cy="-10" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        </g>
      ))}

      {/* Converging arrows from jurors into central Verdict Envelope */}
      <DirectionArrow x1={88} y1={114} x2={118} y2={114} color="#1e2f47" width={2.4} head={6} />
      <DirectionArrow x1={216} y1={114} x2={186} y2={114} color="#1e2f47" width={2.4} head={6} />

      {/* Rising sealed Official Verdict Envelope + Gavel + Checkmark glow */}
      <g transform="translate(152 68)">
        <g className="vv-box vv-anim-float">
          <circle cx="0" cy="0" r="36" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="-32" y="-18" width="64" height="42" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
          <path d="M -32 -16 L 0 6 L 32 -16" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Wax seal with checkmark */}
          <circle cx="0" cy="6" r="10" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />
          <path d="M -4 6 L -1 9 L 5 3" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      <StarFourPoint cx={108} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Sentencing and consequences (5 items)
     ======================================================================== */

  'criminal record': () => (
    <VocabSvgCanvas bg="#eef2f7">
      <GroundShadow cx={152} cy={172} rx={106} ry={8} />

      {/* Manila police dossier folder with top tab */}
      <path
        d="M 48 34 L 116 34 L 126 44 L 256 44 C 261 44 264 48 264 54 L 264 162 C 264 167 260 170 254 170 L 48 170 C 43 170 40 166 40 160 L 40 42 C 40 37 43 34 48 34 Z"
        fill="#f5d996"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Crisp white inner record sheet */}
      <rect x="52" y="52" width="200" height="108" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />

      {/* Mugshot photo box on upper-left with height lines */}
      <g transform="translate(64 62)">
        <rect x="0" y="0" width="58" height="58" rx="4" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
        {[12, 24, 36, 48].map((hy) => (
          <line key={hy} x1="4" y1={hy} x2="54" y2={hy} stroke="#94a3b8" strokeWidth="1.3" />
        ))}
        <circle cx="29" cy="22" r="10" fill="#475569" />
        <path d="M 12 56 C 14 38 21 34 29 34 C 37 34 44 38 46 56 Z" fill="#475569" />
        <rect x="17" y="42" width="24" height="10" rx="1.5" fill="#1e293b" />
        <line x1="21" y1="47" x2="37" y2="47" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 2" />
      </g>

      {/* 5-box fingerprint strip along bottom-left */}
      {[66, 86, 106, 126, 146].map((fx) => (
        <g key={fx} transform={`translate(${fx} 130)`}>
          <rect x="0" y="0" width="16" height="20" rx="2" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <ellipse cx="8" cy="10" rx="4.5" ry="6.5" fill="none" stroke="#1e2f47" strokeWidth="1.5" />
          <ellipse cx="8" cy="10" rx="2" ry="3.5" fill="none" stroke="#1e2f47" strokeWidth="1.3" />
        </g>
      ))}

      {/* Chronological offense entries & red alert stamp on right */}
      {[68, 86, 104].map((ry, idx) => (
        <g key={ry}>
          <circle cx="140" cy={ry} r="4.5" fill="#ef4444" />
          <line x1="152" y1={ry} x2={236 - idx * 14} y2={ry} stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* Red official warning stamp */}
      <g transform="translate(212 132) rotate(-14)">
        <rect x="-26" y="-12" width="52" height="24" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.4" />
        <text x="0" y="5" textAnchor="middle" fill="#dc2626" fontSize="14" fontWeight="900">! ! !</text>
      </g>
    </VocabSvgCanvas>
  ),

  'fine': () => (
    <VocabSvgCanvas bg="#f3f8f5">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Left: Official Penalty Notice + Citizen's wallet paying money */}
      <g transform="translate(76 86)">
        <rect x="-42" y="-54" width="76" height="96" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="-42" y="-54" width="76" height="20" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <text x="-4" y="-40" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">! $</text>
        <line x1="-30" y1="-20" x2="22" y2="-20" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="-30" y1="-8" x2="16" y2="-8" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="-28" y="6" width="48" height="22" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <text x="-4" y="22" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="900">$$</text>
      </g>

      {/* Leather wallet at bottom-left */}
      <rect x="44" y="122" width="56" height="38" rx="6" fill="#85532c" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 80 134 L 102 134 L 102 148 L 80 148 A 7 7 0 0 1 80 134 Z" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="87" cy="141" r="2.2" fill="#fbbf24" />

      {/* Green banknotes & gold coins sliding across to pay the court! */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="122" y="88" width="44" height="24" rx="3" transform="rotate(-6 122 88)" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="144" y="104" textAnchor="middle" fill="#14532d" fontSize="13" fontWeight="900">$</text>
        <circle cx="134" cy="126" r="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="154" cy="122" r="8" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <DirectionArrow x1={116} y1={146} x2={182} y2={146} color="#16a34a" width={3.2} head={8} />

      {/* Right: Courthouse payment slot + wooden Gavel */}
      <g transform="translate(232 108)">
        <polygon points="-42,-36 0,-60 42,-36" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <rect x="-36" y="-36" width="72" height="90" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
        {/* Payment slot */}
        <rect x="-24" y="-8" width="48" height="10" rx="5" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <WoodGavel cx={-24} cy={28} rotate={-14} />
      </g>
    </VocabSvgCanvas>
  ),

  'prison': (uid) => (
    <VocabSvgCanvas bg="#dce5f0">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="238" y1="48" x2="120" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={172} rx={126} ry={7} />

      {/* Guard watchtower on right */}
      <g transform="translate(238 28)">
        <polygon points="-20,0 0,-12 20,0" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="-16" y="0" width="32" height="22" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="-10" y="5" width="20" height="10" fill="#1e293b" />
        <rect x="-20" y="22" width="40" height="6" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-14" y="28" width="28" height="112" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Fortress grey concrete prison complex & perimeter wall */}
      <rect x="34" y="54" width="176" height="114" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="24" y="102" width="256" height="66" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.5" />

      {/* Coiled razor wire along top of wall */}
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={38 + i * 20}
          cy="97"
          r="6.5"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="1.7"
        />
      ))}

      {/* Barred cell windows across upper block */}
      {[52, 98, 144].map((wx) => (
        <g key={wx} transform={`translate(${wx} 66)`}>
          <rect x="0" y="0" width="28" height="22" rx="2" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
          <line x1="7" y1="0" x2="7" y2="22" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="14" y1="0" x2="14" y2="22" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="21" y1="0" x2="21" y2="22" stroke="#cbd5e1" strokeWidth="2" />
        </g>
      ))}

      {/* Heavy iron-barred central prison gate */}
      <path d="M 114 168 L 114 128 A 24 22 0 0 1 162 128 L 162 168 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      {[122, 130, 138, 146, 154].map((bx) => (
        <line key={bx} x1={bx} y1="112" x2={bx} y2="168" stroke="#94a3b8" strokeWidth="2.2" />
      ))}

      {/* Sweeping watchtower searchlight beam */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '238px 42px' }}>
        <polygon points="238,42 96,168 158,168" fill={`url(#${uid}-beam)`} />
      </g>
    </VocabSvgCanvas>
  ),

  'sentence somebody to something': () => (
    <VocabSvgCanvas bg="#f6f3ee">
      <GroundShadow cx={234} cy={168} rx={44} ry={7} />

      {/* Left: Judge on high bench striking gavel */}
      <g transform="translate(68 96)">
        <circle cx="0" cy="-32" r="14" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M -28 8 C -24 -10 -12 -16 0 -16 C 12 -16 24 -10 28 8 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="-44" y="8" width="88" height="58" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="-48" y="4" width="96" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '62px 92px' }}>
        <path d="M 52 94 L 66 90" fill="none" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
        <path d="M 52 94 L 66 90" fill="none" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <WoodGavel cx={62} cy={90} rotate={4} />
        <circle cx="67" cy="90" r="5.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Center: Official Sentence Banner showing [Calendar/Years -> Prison Bars] */}
      <g transform="translate(156 58)">
        <rect x="-44" y="-28" width="88" height="48" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="-32,20 -46,28 -22,20" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="-31" y1="20" x2="-23" y2="20" stroke="#ffffff" strokeWidth="3" />
        {/* Mini calendar icon */}
        <rect x="-34" y="-16" width="26" height="24" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
        <rect x="-34" y="-16" width="26" height="7" rx="2" fill="#dc2626" />
        <text x="-21" y="4" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="900">5</text>
        {/* Arrow from 5 years to prison cell bars */}
        <DirectionArrow x1={-4} y1={-4} x2={9} y2={-4} color="#dc2626" width={2.2} head={4.5} />
        <rect x="12" y="-16" width="24" height="24" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="18" y1="-16" x2="18" y2="8" stroke="#1e2f47" strokeWidth="2" />
        <line x1="24" y1="-16" x2="24" y2="8" stroke="#1e2f47" strokeWidth="2" />
        <line x1="30" y1="-16" x2="30" y2="8" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Bold arrow assigning that sentence TO the convicted person on right */}
      <DirectionArrow x1={124} y1={118} x2={192} y2={118} color="#dc2626" width={3.6} head={9} />

      {/* Convicted person receiving the sentence on right */}
      <g transform="translate(236 116)">
        <ellipse cx="0" cy="8" rx="32" ry="50" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M -22 50 C -20 18 -12 6 0 6 C 12 6 20 18 22 50 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="0" cy="-12" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M -5 -12 L -1 -10 M 5 -12 L 1 -10" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <line x1="-4" y1="-4" x2="4" y2="-4" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'serve a sentence': () => (
    <VocabSvgCanvas bg="#cbd5e1">
      {/* Interior stone prison cell wall */}
      <rect x="20" y="16" width="264" height="160" rx="8" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Chalk 5-day tally marks scratched on cell wall */}
      <g transform="translate(56 48)" stroke="#475569" strokeWidth="2.2" strokeLinecap="round">
        {[0, 6, 12, 18].map((tx) => (
          <line key={tx} x1={tx} y1="0" x2={tx} y2="18" />
        ))}
        <line x1="-3" y1="15" x2="22" y2="3" />
        {[34, 40, 46, 52].map((tx) => (
          <line key={tx} x1={tx} y1="0" x2={tx} y2="18" />
        ))}
        <line x1="31" y1="15" x2="56" y2="3" />
        {[68, 74].map((tx) => (
          <line key={tx} x1={tx} y1="0" x2={tx} y2="18" />
        ))}
      </g>

      {/* Ticking wall clock showing long passage of sentence time */}
      <AnalogClockDial cx={224} cy={58} r={26} hourAngle={60} minuteAngle={0} animateMinute={true} rimColor="#475569" />

      {/* Cell bunk bed & inmate in orange jumpsuit waiting out sentence */}
      <rect x="44" y="132" width="128" height="12" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="48" y="144" width="8" height="26" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="160" y="144" width="8" height="26" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="50" y="122" width="32" height="10" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Seated inmate inside cell */}
      <g transform="translate(124 108)">
        <path d="M -18 24 C -16 6 -8 0 0 0 C 8 0 16 6 18 24 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M -8 24 L -10 56 M 8 24 L 10 56" stroke="#ea580c" strokeWidth="9" strokeLinecap="round" />
        <circle cx="0" cy="-14" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="4" cy="-15" r="1.8" fill="#1e2f47" />
      </g>

      {/* Heavy vertical iron cell bars in foreground framing the whole scene */}
      {[42, 86, 130, 174, 218, 262].map((bx) => (
        <rect key={bx} x={bx - 3.5} y="16" width="7" height="160" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      <rect x="20" y="88" width="264" height="8" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
