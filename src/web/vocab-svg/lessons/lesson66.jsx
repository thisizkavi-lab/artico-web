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
   Lesson 66: TV (63 terms)
   Handcrafted geometric & animated vector illustrations (viewBox 0 0 304 192)
   ========================================================================== */

function TvStandModern({
  uid,
  clipSuffix = 'scr',
  x = 58,
  y = 24,
  w = 188,
  h = 112,
  bezel = '#1e2f47',
  screenBg = '#eaf3ff',
  stand = true,
  children,
}) {
  const sx = x + 7
  const sy = y + 7
  const sw = w - 14
  const sh = h - 14
  const cx = x + w / 2
  const clipId = `${uid}-${clipSuffix}`
  return (
    <g>
      {stand && (
        <g>
          <GroundShadow cx={cx} cy={y + h + 28} rx={58} ry={7} />
          <path
            d={`M ${cx - 12} ${y + h - 2} L ${cx - 18} ${y + h + 22} L ${cx + 18} ${y + h + 22} L ${cx + 12} ${y + h - 2} Z`}
            fill="#475569"
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x={cx - 42}
            y={y + h + 20}
            width="84"
            height="7"
            rx="3.5"
            fill="#94a3b8"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
        </g>
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="11"
        fill={bezel}
        stroke="#0f172a"
        strokeWidth="2.4"
      />
      <defs>
        <clipPath id={clipId}>
          <rect x={sx} y={sy} width={sw} height={sh} rx="6" />
        </clipPath>
      </defs>
      <rect x={sx} y={sy} width={sw} height={sh} rx="6" fill={screenBg} />
      <g clipPath={`url(#${clipId})`}>{children}</g>
      <rect
        x={sx}
        y={sy}
        width={sw}
        height={sh}
        rx="6"
        fill="none"
        stroke="#0f172a"
        strokeWidth="1.6"
      />
      <circle cx={cx} cy={y + h - 3.5} r="1.6" fill="#38bdf8" />
    </g>
  )
}

function ViewfinderBrackets({ x = 24, y = 18, w = 256, h = 156, color = '#94a3b8', len = 14 }) {
  return (
    <g stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${x} ${y + len} L ${x} ${y} L ${x + len} ${y}`} />
      <path d={`M ${x + w - len} ${y} L ${x + w} ${y} L ${x + w} ${y + len}`} />
      <path d={`M ${x} ${y + h - len} L ${x} ${y + h} L ${x + len} ${y + h}`} />
      <path d={`M ${x + w - len} ${y + h} L ${x + w} ${y + h} L ${x + w} ${y + h - len}`} />
    </g>
  )
}

function MusicNoteEighth({ x, y, color = '#ec4899', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <ellipse cx={x} cy={y} rx="5.5" ry="4.2" transform={`rotate(-20 ${x} ${y})`} fill={color} stroke="#1e2f47" strokeWidth="1.6" />
      <path d={`M ${x + 4.5} ${y - 1} L ${x + 4.5} ${y - 18} Q ${x + 14} ${y - 15} ${x + 13} ${y - 7}`} fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Program types and genres
     ======================================================================== */

  'breakfast TV': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Table surface */}
      <rect x="0" y="138" width="304" height="54" fill="#f5ead6" />
      <line x1="0" y1="138" x2="304" y2="138" stroke="#d6bfa0" strokeWidth="2.2" />

      {/* Morning TV on the background counter */}
      <TvStandModern uid={uid} clipSuffix="bfast" x={34} y={18} w={172} h={100} screenBg="#fef3c7" stand={true}>
        <rect x="41" y="25" width="158" height="86" fill="#fde68a" />
        <SunWithRays cx={96} cy={68} r={18} rayLen={7} fill="#fbbf24" rayColor="#f59e0b" />
        {/* Soft morning clouds */}
        <path d="M 134 62 Q 140 52 150 56 Q 160 48 168 58 Q 176 58 176 65 L 132 65 Z" fill="#ffffff" opacity="0.92" />
        {/* Morning horizon & news desk strip */}
        <path d="M 41 92 Q 95 78 152 90 T 199 86 L 199 111 L 41 111 Z" fill="#f59e0b" opacity="0.45" />
        <rect x="41" y="96" width="158" height="15" fill="#285bcc" />
        <rect x="49" y="101" width="52" height="5" rx="2.5" fill="#ffffff" />
        <rect x="108" y="101" width="76" height="5" rx="2.5" fill="#93c5fd" />
      </TvStandModern>

      {/* Morning wall clock */}
      <AnalogClockDial cx={250} cy={52} r={26} hourAngle={-135} minuteAngle={180} rimColor="#f59e0b" />

      {/* Foreground steaming coffee mug & croissant plate */}
      <GroundShadow cx={232} cy={168} rx={52} ry={8} />
      <ellipse cx="212" cy="162" rx="34" ry="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 193 159 Q 204 144 222 149 Q 232 154 227 163 Q 214 157 199 163 Z"
        fill="#f59e0b"
        stroke="#92400e"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M 205 151 Q 209 158 207 161 M 216 151 Q 218 158 216 161" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />

      {/* Coffee cup + rising steam */}
      <g>
        <path d="M 258 122 Q 254 114 259 107" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 269 120 Q 273 112 268 104" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
        <path d="M 277 140 C 287 140 287 154 277 154" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
        <rect x="248" y="132" width="30" height="30" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="263" cy="134" rx="13" ry="3.5" fill="#78350f" />
      </g>
    </VocabSvgCanvas>
  ),

  'cartoon': (uid) => (
    <VocabSvgCanvas bg="#f0f9ff">
      <TvStandModern uid={uid} clipSuffix="toon" x={48} y={20} w={208} h={126} bezel="#285bcc" screenBg="#fef9c3">
        {/* Polka-dot / sunburst comic background */}
        <polygon points="152,83 48,20 92,20" fill="#fde047" opacity="0.6" />
        <polygon points="152,83 142,20 186,20" fill="#fde047" opacity="0.6" />
        <polygon points="152,83 256,36 256,78" fill="#fde047" opacity="0.6" />
        <polygon points="152,83 48,95 48,136" fill="#fde047" opacity="0.6" />
        <path d="M 55 122 Q 152 108 249 122 L 249 140 L 55 140 Z" fill="#4ade80" stroke="#16a34a" strokeWidth="2" />

        {/* Bouncy cartoon cat-bunny hero */}
        <g className="vv-box vv-anim-bounce">
          {/* Ears */}
          <path d="M 128 68 C 120 38 134 34 139 62 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M 164 68 C 172 38 158 34 153 62 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M 130 62 C 126 46 133 44 136 60 Z" fill="#f472b6" />
          <path d="M 162 62 C 166 46 159 44 156 60 Z" fill="#f472b6" />
          {/* Body */}
          <ellipse cx="146" cy="116" rx="20" ry="16" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.3" />
          <ellipse cx="146" cy="117" rx="11" ry="10" fill="#ffffff" />
          {/* Big expressive head */}
          <circle cx="146" cy="84" r="24" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.4" />
          {/* Huge cartoon eyes */}
          <ellipse cx="137" cy="81" rx="6.5" ry="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <ellipse cx="155" cy="81" rx="6.5" ry="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <circle cx="138.5" cy="81" r="3.5" fill="#1e2f47" />
          <circle cx="156.5" cy="81" r="3.5" fill="#1e2f47" />
          <circle cx="140" cy="79" r="1.4" fill="#ffffff" />
          <circle cx="158" cy="79" r="1.4" fill="#ffffff" />
          {/* Nose & big cheerful grin */}
          <ellipse cx="146" cy="89" rx="3.2" ry="2.2" fill="#f43f5e" />
          <path d="M 137 93 Q 146 103 155 93 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Whiskers */}
          <line x1="114" y1="86" x2="125" y2="88" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="114" y1="93" x2="125" y2="92" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="167" y1="88" x2="178" y2="86" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="167" y1="92" x2="178" y2="93" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Comic speech bubble with ! */}
        <g className="vv-box vv-anim-float">
          <path
            d="M 188 42 Q 228 38 228 58 Q 228 74 202 74 L 190 82 L 193 71 Q 180 68 180 56 Q 180 43 188 42 Z"
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <text x="204" y="64" textAnchor="middle" fill="#ef4444" fontSize="18" fontWeight="900">!</text>
        </g>

        <StarFourPoint cx={84} cy={54} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
        <StarFourPoint cx={96} cy={98} r={6} fill="#fb7185" className="vv-anim-twinkle-2" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'chat show': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      {/* Warm studio backdrop curtains & stage rug */}
      <rect x="20" y="18" width="264" height="122" rx="14" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="2" />
      {[42, 78, 114, 190, 226, 262].map((lx) => (
        <line key={lx} x1={lx} y1="22" x2={lx} y2="136" stroke="#ddd6fe" strokeWidth="3" strokeLinecap="round" />
      ))}
      <ellipse cx="152" cy="154" rx="118" ry="18" fill="#ddd6fe" stroke="#a78bfa" strokeWidth="2" />

      {/* Overhead studio boom mic */}
      <line x1="152" y1="18" x2="152" y2="42" stroke="#334155" strokeWidth="2.6" />
      <rect x="146" y="40" width="12" height="17" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2" />

      {/* Left plush armchair + host */}
      <path d="M 48 96 Q 48 80 66 80 L 98 80 Q 110 80 110 96 L 114 146 L 44 146 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="82" cy="70" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 70 67 Q 80 53 94 65" fill="#1e2f47" />
      <path d="M 66 116 Q 66 88 82 88 Q 98 88 102 116 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="40" y="114" width="74" height="32" rx="10" fill="#fb923c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Right plush armchair + guest */}
      <path d="M 194 96 Q 194 80 206 80 L 238 80 Q 256 80 256 96 L 260 146 L 190 146 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="222" cy="70" r="13" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 209 69 Q 222 52 236 69 Q 237 78 233 80" fill="#451a03" />
      <path d="M 202 116 Q 206 88 222 88 Q 238 88 238 116 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="190" y="114" width="74" height="32" rx="10" fill="#fb923c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Low round coffee table with two chat-show mugs */}
      <line x1="134" y1="134" x2="128" y2="156" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="170" y1="134" x2="176" y2="156" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="152" cy="132" rx="34" ry="9" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="135" y="119" width="10" height="12" rx="2.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="159" y="119" width="10" height="12" rx="2.5" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Overlapping friendly speech bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="102" y="44" width="42" height="24" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="110,68 102,75 118,68" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="111" y1="53" x2="135" y2="53" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="111" y1="60" x2="128" y2="60" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="160" y="50" width="42" height="24" rx="10" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="194,74 202,81 186,74" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="169" y1="59" x2="193" y2="59" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="169" y1="66" x2="186" y2="66" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <ViewfinderBrackets x={14} y={12} w={276} h={168} color="#a78bfa" />
    </VocabSvgCanvas>
  ),

  'children’s show': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <TvStandModern uid={uid} clipSuffix="kidshow" x={46} y={20} w={212} h={126} bezel="#ec4899" screenBg="#e0f2fe">
        {/* Rainbow arch */}
        <path d="M 78 134 A 74 74 0 0 1 226 134" fill="none" stroke="#f87171" strokeWidth="8" />
        <path d="M 86 134 A 66 66 0 0 1 218 134" fill="none" stroke="#fbbf24" strokeWidth="8" />
        <path d="M 94 134 A 58 58 0 0 1 210 134" fill="none" stroke="#4ade80" strokeWidth="8" />
        <path d="M 102 134 A 50 50 0 0 1 202 134" fill="none" stroke="#60a5fa" strokeWidth="8" />

        {/* Puppet stage ledge */}
        <rect x="53" y="114" width="198" height="26" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2" />
        {[68, 102, 136, 170, 204, 236].map((sx) => (
          <circle key={sx} cx={sx} cy="127" r="4" fill="#fde047" />
        ))}

        {/* Bouncy friendly bear/dino hand puppet */}
        <g className="vv-box vv-anim-bounce">
          <circle cx="132" cy="64" r="7" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
          <circle cx="164" cy="64" r="7" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 126 114 L 130 76 Q 148 64 166 76 L 170 114 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="148" cy="78" r="19" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="141" cy="74" r="3" fill="#1e2f47" />
          <circle cx="155" cy="74" r="3" fill="#1e2f47" />
          <ellipse cx="148" cy="83" rx="8" ry="6" fill="#fef3c7" />
          <circle cx="148" cy="81" r="2.5" fill="#1e2f47" />
          <path d="M 143 86 Q 148 91 153 86" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
          {/* Waving puppet paws */}
          <ellipse cx="118" cy="94" rx="9" ry="6" transform="rotate(-25 118 94)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
          <ellipse cx="178" cy="94" rx="9" ry="6" transform="rotate(25 178 94)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        </g>

        {/* Stacked geometric toy blocks on stage ledge */}
        <rect x="70" y="92" width="22" height="22" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="81" cy="103" r="5" fill="#fef08a" />
        <rect x="208" y="92" width="22" height="22" rx="4" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="219,70 207,92 231,92" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

        {/* Scalloped stage curtain top */}
        {[66, 98, 130, 162, 194, 226].map((cx) => (
          <path key={cx} d={`M ${cx - 16} 27 A 16 14 0 0 0 ${cx + 16} 27 Z`} fill="#f43f5e" stroke="#1e2f47" strokeWidth="1.8" />
        ))}
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'children’s TV': (uid) => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Cozy playroom rug */}
      <ellipse cx="152" cy="166" rx="116" ry="18" fill="#bbf7d0" stroke="#4ade80" strokeWidth="2" />

      {/* Playful pastel rounded TV with bunny-ear antenna */}
      <line x1="138" y1="30" x2="122" y2="10" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="166" y1="30" x2="182" y2="10" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="122" cy="10" r="4.5" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="182" cy="10" r="4.5" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />

      <rect x="64" y="28" width="176" height="104" rx="20" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <defs>
        <clipPath id={`${uid}-kidtv`}>
          <rect x="74" y="38" width="156" height="84" rx="12" />
        </clipPath>
      </defs>
      <rect x="74" y="38" width="156" height="84" rx="12" fill="#bae6fd" />
      <g clipPath={`url(#${uid}-kidtv)`}>
        <SunWithRays cx={102} cy={60} r={12} rayLen={5} />
        <path d="M 74 104 Q 124 88 168 102 T 230 98 L 230 122 L 74 122 Z" fill="#86efac" />
        {/* Floating hot-air balloon on the kids' TV channel */}
        <g className="vv-box vv-anim-float">
          <ellipse cx="174" cy="70" rx="18" ry="21" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 174 49 Q 164 70 174 91 Q 184 70 174 49 Z" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.6" />
          <line x1="168" y1="90" x2="170" y2="98" stroke="#1e2f47" strokeWidth="1.6" />
          <line x1="180" y1="90" x2="178" y2="98" stroke="#1e2f47" strokeWidth="1.6" />
          <rect x="168" y="98" width="12" height="9" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>
      <rect x="74" y="38" width="156" height="84" rx="12" fill="none" stroke="#1e2f47" strokeWidth="2" />

      {/* Young child viewer seen from back/3-quarter sitting on playroom rug watching */}
      <g>
        <path d="M 130 174 Q 132 148 152 148 Q 172 148 174 174 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="152" cy="132" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 137 134 C 136 116 168 116 167 134 C 162 128 142 128 137 134 Z" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />
        {/* Little striped ball & plush star beside child */}
        <circle cx="88" cy="158" r="12" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 77 154 Q 88 164 99 154" fill="none" stroke="#fef08a" strokeWidth="3" />
        <StarFourPoint cx={218} cy={156} r={10} fill="#a855f7" className="vv-anim-twinkle" />
      </g>
    </VocabSvgCanvas>
  ),

  'comedy': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <TvStandModern uid={uid} clipSuffix="comedy" x={46} y={20} w={212} h={126} bezel="#1e2f47" screenBg="#451a03">
        {/* Stand-up brick wall backdrop & warm spotlight cone */}
        {[38, 54, 70, 86, 102, 118].map((by, idx) => (
          <g key={by} opacity="0.35">
            <line x1="53" y1={by} x2="251" y2={by} stroke="#9a3412" strokeWidth="1.4" />
            {[80, 128, 176, 224].map((bx) => (
              <line key={bx} x1={bx + (idx % 2) * 20} y1={by} x2={bx + (idx % 2) * 20} y2={by + 16} stroke="#9a3412" strokeWidth="1.4" />
            ))}
          </g>
        ))}
        <polygon points="152,27 98,140 206,140" fill="#fef08a" opacity="0.22" />
        <rect x="53" y="126" width="198" height="14" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Comedian laughing & gesturing */}
        <circle cx="136" cy="70" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 123 66 Q 135 53 149 65" fill="#1e2f47" />
        {/* Laughing happy eyes & wide smile */}
        <path d="M 129 68 Q 132 65 135 68" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 139 68 Q 142 65 145 68" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 130 74 Q 137 83 144 74 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M 118 126 L 122 86 Q 136 82 150 86 L 154 126 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 148 92 L 166 82" stroke="#fbd3b4" strokeWidth="5" strokeLinecap="round" />

        {/* Stand-up microphone */}
        <line x1="172" y1="80" x2="172" y2="126" stroke="#cbd5e1" strokeWidth="2.4" />
        <line x1="162" y1="126" x2="182" y2="126" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="172" cy="76" rx="5" ry="7" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Smiling comedy mask + animated laugh bursts */}
        <g className="vv-box vv-anim-bounce">
          <path
            d="M 198 46 Q 218 42 234 48 L 232 76 Q 216 92 200 76 Z"
            fill="#fbbf24"
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 206 58 Q 210 53 214 58 M 220 58 Q 224 53 228 58" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
          <path d="M 206 67 Q 217 80 227 67 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        </g>

        {/* Laugh wave arcs */}
        <g className="vv-box vv-anim-shiver" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round">
          <path d="M 76 62 Q 84 54 92 62" />
          <path d="M 70 76 Q 80 68 90 76" />
          <path d="M 80 90 Q 88 82 96 90" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'cooking show': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <TvStandModern uid={uid} clipSuffix="cook" x={44} y={18} w={216} h={128} bezel="#1e2f47" screenBg="#fef3c7">
        {/* Studio kitchen tile backsplash */}
        <rect x="51" y="25" width="202" height="78" fill="#e0f2fe" />
        {[82, 114, 146, 178, 210, 242].map((tx) => (
          <line key={tx} x1={tx} y1="25" x2={tx} y2="103" stroke="#bae6fd" strokeWidth="1.4" />
        ))}
        <line x1="51" y1="54" x2="253" y2="54" stroke="#bae6fd" strokeWidth="1.4" />
        <line x1="51" y1="80" x2="253" y2="80" stroke="#bae6fd" strokeWidth="1.4" />

        {/* Chef in white toque */}
        <path
          d="M 118 52 C 110 42 118 30 130 35 C 136 27 148 27 154 35 C 166 30 174 42 166 52 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="122" y="50" width="40" height="8" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="142" cy="69" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 137 72 Q 142 76 147 72" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 120 108 L 124 83 Q 142 79 160 83 L 164 108 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="138,83 146,83 142,94" fill="#ef4444" />

        {/* Studio kitchen counter */}
        <rect x="51" y="106" width="202" height="34" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
        <rect x="51" y="106" width="202" height="7" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2" />

        {/* Sizzling skillet + tossed food & rising steam */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '180px 102px' }}>
          <line x1="160" y1="100" x2="176" y2="100" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 176 96 L 214 96 L 208 105 L 182 105 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="188" cy="86" r="4" fill="#ef4444" />
          <circle cx="198" cy="82" r="4" fill="#22c55e" />
          <circle cx="205" cy="89" r="3.5" fill="#fbbf24" />
        </g>
        <path d="M 190 78 Q 186 68 192 60" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 202 76 Q 206 66 200 58" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />

        {/* Cutting board & veggies on left */}
        <rect x="68" y="99" width="38" height="7" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="80" cy="95" r="5.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        <ellipse cx="94" cy="96" rx="7" ry="4" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.6" />

        {/* Broadcast camera tally dot & corner viewfinder inside screen */}
        <circle cx="64" cy="36" r="4.5" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
        <ViewfinderBrackets x={57} y={30} w={190} h={104} color="#1e2f47" len={10} />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'costume drama': (uid) => (
    <VocabSvgCanvas bg="#faf5ff">
      {/* Ornate gilt-accented TV frame */}
      <TvStandModern uid={uid} clipSuffix="costume" x={46} y={20} w={212} h={126} bezel="#92400e" screenBg="#312e81">
        {/* Grand ballroom arches & crystal chandelier */}
        <path d="M 53 140 L 53 46 A 38 38 0 0 1 120 46 L 120 140" fill="#4338ca" opacity="0.45" />
        <path d="M 184 140 L 184 46 A 38 38 0 0 1 251 46 L 251 140" fill="#4338ca" opacity="0.45" />
        <rect x="53" y="124" width="198" height="16" fill="#78350f" />

        {/* Sparkling chandelier */}
        <line x1="152" y1="25" x2="152" y2="38" stroke="#fbbf24" strokeWidth="2.2" />
        <path d="M 132 42 Q 152 50 172 42" fill="none" stroke="#fbbf24" strokeWidth="2.4" />
        <StarFourPoint cx={132} cy={38} r={5} fill="#fef08a" className="vv-anim-twinkle" />
        <StarFourPoint cx={152} cy={35} r={6} fill="#fef08a" className="vv-anim-twinkle-2" />
        <StarFourPoint cx={172} cy={38} r={5} fill="#fef08a" className="vv-anim-twinkle" />

        {/* Lady in sweeping tiered Regency/Victorian ballgown + lace fan */}
        <g>
          {/* Tiered wide bell skirt */}
          <path
            d="M 118 88 C 94 98 86 128 88 134 L 148 134 C 150 128 142 98 118 88 Z"
            fill="#ec4899"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <path d="M 94 114 Q 118 122 142 114 M 90 126 Q 118 134 146 126" fill="none" stroke="#fbcfe8" strokeWidth="2.2" />
          {/* Corset bodice & puff sleeves */}
          <path d="M 109 70 L 127 70 L 123 90 L 113 90 Z" fill="#be185d" stroke="#1e2f47" strokeWidth="2" />
          <circle cx="107" cy="74" r="6" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.8" />
          <circle cx="129" cy="74" r="6" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.8" />
          {/* Updo hair & pearl necklace */}
          <circle cx="118" cy="56" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <circle cx="118" cy="43" r="6.5" fill="#92400e" stroke="#1e2f47" strokeWidth="1.8" />
          {/* Folding lace fan */}
          <path d="M 132 82 L 145 72 A 14 14 0 0 1 146 88 Z" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1.8" />
        </g>

        {/* Gentleman in aristocratic high-collar tailcoat & cravat */}
        <g>
          <rect x="178" y="102" width="8" height="32" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="188" y="102" width="8" height="32" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
          <path
            d="M 173 70 L 201 70 L 205 118 L 195 118 L 191 96 L 183 96 L 179 118 L 169 118 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* White ruffled cravat & gold buttons */}
          <polygon points="183,70 191,70 187,86" fill="#ffffff" />
          <circle cx="180" cy="80" r="1.8" fill="#fbbf24" />
          <circle cx="194" cy="80" r="1.8" fill="#fbbf24" />
          <circle cx="187" cy="56" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 176 53 Q 187 42 198 54" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </TvStandModern>
      {/* Golden filigree accents on TV corners */}
      <circle cx="52" cy="26" r="4" fill="#fbbf24" />
      <circle cx="252" cy="26" r="4" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'crime': (uid) => (
    <VocabSvgCanvas bg="#e2e8f0">
      <TvStandModern uid={uid} clipSuffix="crime" x={44} y={18} w={216} h={128} bezel="#0f172a" screenBg="#0f1d3a">
        {/* Police siren glow pulses in night alley */}
        <circle cx="82" cy="46" r="18" fill="#ef4444" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
        <circle cx="222" cy="46" r="18" fill="#3b82f6" opacity="0.35" className="vv-box vv-anim-pulse-ring" />

        {/* Night street ground */}
        <rect x="51" y="106" width="202" height="34" fill="#1e293b" />

        {/* Detective silhouette in fedora & trench coat holding magnifying glass */}
        <path d="M 96 138 L 104 82 L 132 82 L 140 138 Z" fill="#334155" stroke="#0f172a" strokeWidth="2.2" />
        <circle cx="118" cy="66" r="11" fill="#475569" stroke="#0f172a" strokeWidth="2" />
        <ellipse cx="118" cy="58" rx="18" ry="4.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
        <path d="M 107 58 L 110 47 L 126 47 L 129 58 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />

        {/* Animated magnifying glass inspecting footprints */}
        <g className="vv-box vv-anim-wave">
          <line x1="136" y1="92" x2="152" y2="104" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="163" cy="112" r="14" fill="#bae6fd" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="3" />
          <ellipse cx="161" cy="113" rx="5" ry="3" transform="rotate(-15 161 113)" fill="#f8fafc" />
          <circle cx="168" cy="111" r="2" fill="#f8fafc" />
        </g>

        {/* Yellow numbered evidence tent marker */}
        <polygon points="204,104 195,122 213,122" fill="#facc15" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <text x="204" y="119" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">1</text>

        {/* Diagonal yellow-and-black crime scene tape across lower corner */}
        <g transform="rotate(-8 152 128)">
          <rect x="44" y="124" width="224" height="11" fill="#facc15" stroke="#0f172a" strokeWidth="1.6" />
          {[56, 80, 104, 128, 152, 176, 200, 224, 248].map((sx) => (
            <polygon key={sx} points={`${sx},124 ${sx + 9},124 ${sx + 3},135 ${sx - 6},135`} fill="#0f172a" />
          ))}
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'current affairs': (uid) => (
    <VocabSvgCanvas bg="#eff6ff">
      <TvStandModern uid={uid} clipSuffix="affairs" x={42} y={18} w={220} h={128} bezel="#1e2f47" screenBg="#dbeafe">
        {/* Split analytical backdrop */}
        <rect x="49" y="25" width="104" height="94" fill="#eff6ff" />
        <rect x="153" y="25" width="102" height="94" fill="#e0f2fe" />
        <line x1="153" y1="25" x2="153" y2="119" stroke="#285bcc" strokeWidth="2.2" />

        {/* Left panel: global affairs wireframe globe + spotlight */}
        <circle cx="101" cy="70" r="30" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 84 54 Q 98 60 94 76 Q 88 88 100 96 L 78 90 Z" fill="#4ade80" />
        <path d="M 108 48 Q 124 58 118 82 L 106 78 Z" fill="#4ade80" />
        <ellipse cx="101" cy="70" rx="14" ry="30" fill="none" stroke="#dbeafe" strokeWidth="1.4" />
        <line x1="71" y1="70" x2="131" y2="70" stroke="#dbeafe" strokeWidth="1.4" />
        <circle cx="112" cy="60" r="5" fill="#ef4444" className="vv-box vv-anim-pulse-ring" />
        <circle cx="112" cy="60" r="3" fill="#ef4444" />

        {/* Right panel: analytical policy bar chart & podium silhouettes */}
        <rect x="167" y="72" width="14" height="36" rx="3" fill="#285bcc" className="vv-box vv-anim-grow" />
        <rect x="188" y="54" width="14" height="54" rx="3" fill="#0d9488" className="vv-box vv-anim-grow" />
        <rect x="209" y="64" width="14" height="44" rx="3" fill="#f59e0b" className="vv-box vv-anim-grow" />
        <rect x="230" y="44" width="14" height="64" rx="3" fill="#ef4444" className="vv-box vv-anim-grow" />
        <line x1="162" y1="108" x2="249" y2="108" stroke="#1e2f47" strokeWidth="2" />

        {/* Lower-third analytical ticker strip */}
        <rect x="49" y="119" width="206" height="20" fill="#1e2f47" />
        <rect x="56" y="124" width="26" height="10" rx="3" fill="#ef4444" />
        <g className="vv-anim-wave">
          <rect x="92" y="127" width="46" height="4" rx="2" fill="#ffffff" />
          <rect x="146" y="127" width="34" height="4" rx="2" fill="#93c5fd" />
          <rect x="188" y="127" width="52" height="4" rx="2" fill="#ffffff" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'documentary': (uid) => (
    <VocabSvgCanvas bg="#f8fafc">
      <TvStandModern uid={uid} clipSuffix="docu" x={40} y={20} w={204} h={124} bezel="#1e2f47" screenBg="#f5ead6">
        {/* Archival sepia-toned classical columns / ruins & factual field study */}
        <rect x="47" y="27" width="190" height="110" fill="#ede0c8" />
        {/* Filmstrip sprocket border inside top & bottom */}
        <rect x="47" y="27" width="190" height="12" fill="#292524" />
        <rect x="47" y="125" width="190" height="12" fill="#292524" />
        {[58, 78, 98, 118, 138, 158, 178, 198, 218].map((fx) => (
          <g key={fx}>
            <rect x={fx} y="30" width="8" height="6" rx="1.5" fill="#f5ead6" />
            <rect x={fx} y="128" width="8" height="6" rx="1.5" fill="#f5ead6" />
          </g>
        ))}

        {/* Classical historical Parthenon/temple monument */}
        <polygon points="142,46 88,68 196,68" fill="#d6c29f" stroke="#57534e" strokeWidth="2" strokeLinejoin="round" />
        <rect x="92" y="68" width="100" height="6" fill="#e7d8be" stroke="#57534e" strokeWidth="1.8" />
        {[100, 120, 140, 160, 180].map((cx) => (
          <rect key={cx} x={cx} y="74" width="8" height="36" fill="#f5ead6" stroke="#57534e" strokeWidth="1.8" />
        ))}
        <rect x="86" y="110" width="112" height="8" fill="#d6c29f" stroke="#57534e" strokeWidth="1.8" />
      </TvStandModern>

      {/* Foreground rotating documentary film reel + magnifying lens */}
      <g>
        <GroundShadow cx={246} cy={166} rx={36} ry={6} />
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '246px 130px' }}>
          <circle cx="246" cy="130" r="28" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
          <circle cx="246" cy="130" r="6" fill="#1e2f47" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <circle
                key={deg}
                cx={(246 + Math.cos(rad) * 15).toFixed(1)}
                cy={(130 + Math.sin(rad) * 15).toFixed(1)}
                r="5.5"
                fill="#475569"
                stroke="#1e2f47"
                strokeWidth="1.6"
              />
            )
          })}
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'drama': (uid) => (
    <VocabSvgCanvas bg="#eef2ff">
      <TvStandModern uid={uid} clipSuffix="drama" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#1e1b4b">
        {/* Moody cinema letterbox bars & rainy window light */}
        <rect x="51" y="42" width="62" height="74" rx="4" fill="#312e81" stroke="#4338ca" strokeWidth="1.8" />
        <line x1="82" y1="42" x2="82" y2="116" stroke="#1e1b4b" strokeWidth="2.4" />
        <line x1="51" y1="79" x2="113" y2="79" stroke="#1e1b4b" strokeWidth="2.4" />
        <line x1="68" y1="54" x2="63" y2="68" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain" />
        <line x1="96" y1="58" x2="91" y2="72" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain-2" />

        {/* Dramatic spotlight on two emotional silhouettes facing each other */}
        <polygon points="185,27 132,138 238,138" fill="#818cf8" opacity="0.22" />
        {/* Left character reaching out */}
        <circle cx="154" cy="76" r="12" fill="#fbd3b4" stroke="#0f172a" strokeWidth="2" />
        <path d="M 142 72 Q 154 60 166 73" fill="#1e293b" />
        <path d="M 138 138 L 142 92 Q 154 88 166 92 L 170 138 Z" fill="#285bcc" stroke="#0f172a" strokeWidth="2" />
        <path d="M 164 100 L 182 96" stroke="#fbd3b4" strokeWidth="4.5" strokeLinecap="round" />

        {/* Right character turning dramatically */}
        <circle cx="206" cy="78" r="12" fill="#dfa378" stroke="#0f172a" strokeWidth="2" />
        <path d="M 195 75 Q 208 60 220 78 Q 222 88 216 90" fill="#451a03" />
        <path d="M 190 138 L 194 94 Q 206 90 218 94 L 222 138 Z" fill="#be123c" stroke="#0f172a" strokeWidth="2" />

        {/* Letterbox top & bottom bars */}
        <rect x="51" y="27" width="202" height="10" fill="#090d16" />
        <rect x="51" y="130" width="202" height="10" fill="#090d16" />
      </TvStandModern>

      {/* Theatrical drama masks emblem at bottom-left corner */}
      <g transform="translate(26, 118)">
        <path d="M 0 6 Q 16 0 32 6 L 30 30 Q 16 42 2 30 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 7 16 Q 11 13 14 16 M 19 16 Q 23 13 26 16" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 9 28 Q 16 21 23 28" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'game show': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      {/* Studio stage floor & lit marquee arch */}
      <rect x="20" y="18" width="264" height="154" rx="16" fill="#312e81" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="20" y="142" width="264" height="30" rx="8" fill="#4338ca" />
      {[38, 66, 94, 122, 150, 178, 206, 234, 262].map((bx, idx) => (
        <circle
          key={bx}
          cx={bx}
          cy="28"
          r="4"
          fill={idx % 2 === 0 ? '#fde047' : '#f472b6'}
          className={idx % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
        />
      ))}

      {/* Giant spinning colorful prize wheel */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '122px 96px' }}>
        <circle cx="122" cy="96" r="46" fill="#ffffff" stroke="#fde047" strokeWidth="4" />
        {[
          [0, '#ef4444'],
          [45, '#f59e0b'],
          [90, '#eab308'],
          [135, '#22c55e'],
          [180, '#06b6d4'],
          [225, '#3b82f6'],
          [270, '#8b5cf6'],
          [315, '#ec4899'],
        ].map(([deg, col]) => {
          const a1 = (deg * Math.PI) / 180
          const a2 = ((deg + 45) * Math.PI) / 180
          const x1 = (122 + 44 * Math.cos(a1)).toFixed(1)
          const y1 = (96 + 44 * Math.sin(a1)).toFixed(1)
          const x2 = (122 + 44 * Math.cos(a2)).toFixed(1)
          const y2 = (96 + 44 * Math.sin(a2)).toFixed(1)
          return (
            <path
              key={deg}
              d={`M 122 96 L ${x1} ${y1} A 44 44 0 0 1 ${x2} ${y2} Z`}
              fill={col}
              stroke="#1e2f47"
              strokeWidth="1.6"
            />
          )
        })}
        <circle cx="122" cy="96" r="10" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      {/* Wheel top pointer flapper */}
      <polygon points="122,56 115,42 129,42" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Contestant at glowing podium hitting jackpot buzzer */}
      <circle cx="224" cy="78" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 212 75 Q 224 62 236 75" fill="#78350f" />
      <path d="M 206 112 Q 210 92 224 92 Q 238 92 242 112 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 206 96 L 194 78 M 242 96 L 254 78" stroke="#fbd3b4" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="198" y="110" width="52" height="46" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="224" cy="108" rx="10" ry="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <rect x="206" y="122" width="36" height="18" rx="4" fill="#0f172a" />
      <text x="224" y="135" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">$$$</text>

      <StarFourPoint cx={184} cy={52} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={260} cy={56} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'nature documentary': (uid) => (
    <VocabSvgCanvas bg="#f0fdf4">
      <TvStandModern uid={uid} clipSuffix="natdoc" x={36} y={20} w={204} h={124} bezel="#1e2f47" screenBg="#bae6fd">
        {/* Golden savanna sky & distant snow-capped mountain */}
        <rect x="43" y="27" width="190" height="72" fill="#fde68a" />
        <polygon points="178,42 142,98 214,98" fill="#94a3b8" stroke="#475569" strokeWidth="1.8" />
        <polygon points="178,42 165,62 173,59 178,65 184,58 191,62" fill="#ffffff" />

        {/* Acacia tree */}
        <path d="M 78 106 L 78 82 L 66 72 M 78 84 L 92 74" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="78" cy="70" rx="26" ry="7" fill="#15803d" />
        <ellipse cx="64" cy="75" rx="14" ry="5" fill="#16a34a" />

        {/* Savanna plain */}
        <rect x="43" y="98" width="190" height="40" fill="#84cc16" />
        <path d="M 43 116 Q 112 108 178 120 L 233 128 L 43 138 Z" fill="#65a30d" />

        {/* Majestic elephant walking across savanna */}
        <g>
          <ellipse cx="144" cy="108" rx="22" ry="15" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
          <rect x="127" y="116" width="7" height="16" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="138" y="117" width="7" height="15" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="149" y="116" width="7" height="16" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="158" y="117" width="7" height="15" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />
          {/* Head, large ear, curved trunk, white tusk */}
          <circle cx="166" cy="102" r="12" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
          <ellipse cx="158" cy="103" rx="8" ry="11" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
          <path d="M 176 104 C 184 108 184 122 176 122" fill="none" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 173 109 Q 182 112 184 106" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="170" cy="99" r="1.8" fill="#1e2f47" />
        </g>

        {/* Soaring birds in sky */}
        <g className="vv-box vv-anim-float" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round">
          <path d="M 114 48 Q 119 43 124 48 Q 129 43 134 48" />
          <path d="M 136 58 Q 140 54 144 58 Q 148 54 152 58" />
        </g>
      </TvStandModern>

      {/* Telephoto wildlife camera on tripod at right */}
      <g>
        <line x1="258" y1="126" x2="242" y2="170" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="258" y1="126" x2="258" y2="172" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="258" y1="126" x2="274" y2="170" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="246" y="108" width="26" height="18" rx="4" fill="#1e2f47" />
        <rect x="224" y="111" width="24" height="12" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'news': (uid) => (
    <VocabSvgCanvas bg="#eff6ff">
      <TvStandModern uid={uid} clipSuffix="news" x={42} y={20} w={220} h={126} bezel="#1e2f47" screenBg="#1e3a8a">
        {/* Studio world map dots & live broadcast rings */}
        <circle cx="96" cy="72" r="28" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
        <ellipse cx="96" cy="72" rx="13" ry="28" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
        <line x1="68" y1="72" x2="124" y2="72" stroke="#93c5fd" strokeWidth="1.4" />
        <line x1="72" y1="58" x2="120" y2="58" stroke="#93c5fd" strokeWidth="1.2" />
        <line x1="72" y1="86" x2="120" y2="86" stroke="#93c5fd" strokeWidth="1.2" />
        <circle cx="96" cy="72" r="34" fill="none" stroke="#60a5fa" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />

        {/* Headline graphic cards on right */}
        <rect x="140" y="42" width="102" height="44" rx="6" fill="#ffffff" opacity="0.95" />
        <rect x="148" y="50" width="28" height="28" rx="4" fill="#ef4444" />
        <text x="162" y="70" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900">!</text>
        <rect x="184" y="52" width="48" height="6" rx="3" fill="#1e2f47" />
        <rect x="184" y="63" width="38" height="5" rx="2.5" fill="#64748b" />
        <rect x="184" y="72" width="44" height="5" rx="2.5" fill="#94a3b8" />

        {/* Red breaking news lower-third banner */}
        <rect x="49" y="106" width="206" height="33" fill="#dc2626" />
        <rect x="49" y="106" width="206" height="7" fill="#fde047" />
        <circle cx="66" cy="125" r="5" fill="#ffffff" className="vv-box vv-anim-heartbeat" />
        <rect x="80" y="121" width="96" height="8" rx="4" fill="#ffffff" />
        <rect x="184" y="122" width="58" height="6" rx="3" fill="#fecaca" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'period drama': (uid) => (
    <VocabSvgCanvas bg="#f5f3ff">
      <TvStandModern uid={uid} clipSuffix="period" x={42} y={20} w={220} h={126} bezel="#78350f" screenBg="#312e81">
        {/* Twilight estate sky & grand historic manor house */}
        <rect x="49" y="27" width="206" height="74" fill="#4338ca" />
        <circle cx="218" cy="48" r="14" fill="#fef08a" opacity="0.85" />

        {/* Stone manor house silhouette with turrets & lit mullioned windows */}
        <rect x="66" y="56" width="76" height="44" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
        <polygon points="62,56 104,36 146,56" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
        <rect x="74" y="38" width="10" height="18" fill="#334155" />
        <rect x="124" y="38" width="10" height="18" fill="#334155" />
        {[78, 98, 118].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="64" width="10" height="13" rx="2" fill="#fbbf24" />
            <rect x={wx} y="83" width="10" height="13" rx="2" fill="#fbbf24" />
          </g>
        ))}

        {/* Rolling estate hills & cobblestone lane */}
        <path d="M 49 98 Q 140 88 255 100 L 255 140 L 49 140 Z" fill="#15803d" />
        <path d="M 96 100 Q 145 116 255 128 L 255 140 L 130 140 Q 108 118 88 100 Z" fill="#d6bfa0" />

        {/* Horse-drawn Victorian carriage with spoked wheels */}
        <g>
          {/* Antique streetlamp glowing */}
          <line x1="234" y1="78" x2="234" y2="122" stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="234" cy="75" r="7" fill="#fef08a" className="vv-box vv-anim-dawn-glow" />
          {/* Carriage cabin */}
          <path d="M 156 90 Q 178 84 198 90 L 194 114 L 160 114 Z" fill="#451a03" stroke="#0f172a" strokeWidth="2" />
          <rect x="168" y="94" width="16" height="11" rx="2" fill="#fde68a" />
          {/* Spoked spinning wheels */}
          <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '162px 117px' }}>
            <circle cx="162" cy="117" r="9" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
            <line x1="153" y1="117" x2="171" y2="117" stroke="#f59e0b" strokeWidth="1.6" />
            <line x1="162" y1="108" x2="162" y2="126" stroke="#f59e0b" strokeWidth="1.6" />
          </g>
          <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '192px 117px' }}>
            <circle cx="192" cy="117" r="10" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
            <line x1="182" y1="117" x2="202" y2="117" stroke="#f59e0b" strokeWidth="1.6" />
            <line x1="192" y1="107" x2="192" y2="127" stroke="#f59e0b" strokeWidth="1.6" />
          </g>
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'quiz show': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Quiz studio wall */}
      <rect x="20" y="18" width="264" height="154" rx="16" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="20" y="144" width="264" height="28" rx="8" fill="#172554" />

      {/* Giant glowing ? emblem in center backdrop */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="54" r="24" fill="#2563eb" stroke="#93c5fd" strokeWidth="2.4" />
        <text x="152" y="64" textAnchor="middle" fill="#fde047" fontSize="30" fontWeight="900">?</text>
      </g>

      {/* Three contestant podiums with digital scores (middle contestant buzzing in!) */}
      {[
        { x: 46, score: '120', active: false, shirt: '#0d9488', skin: '#fbd3b4' },
        { x: 126, score: '250', active: true, shirt: '#f59e0b', skin: '#dfa378' },
        { x: 206, score: '180', active: false, shirt: '#ec4899', skin: '#fbd3b4' },
      ].map((c, i) => (
        <g key={i}>
          {/* Contestant */}
          <circle cx={c.x + 26} cy="88" r="10" fill={c.skin} stroke="#1e2f47" strokeWidth="2" />
          <path d={`M ${c.x + 12} 114 Q ${c.x + 16} 98 ${c.x + 26} 98 Q ${c.x + 36} 98 ${c.x + 40} 114 Z`} fill={c.shirt} stroke="#1e2f47" strokeWidth="2" />
          {/* Raised arm if active */}
          {c.active && <line x1={c.x + 38} y1="102" x2={c.x + 46} y2="82" stroke={c.skin} strokeWidth="4.5" strokeLinecap="round" />}
          {/* Podium */}
          <rect
            x={c.x}
            y="112"
            width="52"
            height="46"
            rx="6"
            fill={c.active ? '#3b82f6' : '#334155'}
            stroke={c.active ? '#fde047' : '#1e2f47'}
            strokeWidth="2.2"
          />
          {/* Buzzer dome */}
          {c.active && <circle cx={c.x + 26} cy="110" r="12" fill="#fde047" opacity="0.5" className="vv-box vv-anim-pulse-ring" />}
          <ellipse cx={c.x + 26} cy="110" rx="8" ry="4" fill={c.active ? '#22c55e' : '#ef4444'} stroke="#1e2f47" strokeWidth="1.8" />
          {/* Score readout */}
          <rect x={c.x + 8} y="124" width="36" height="18" rx="4" fill="#0f172a" />
          <text x={c.x + 26} y="137" textAnchor="middle" fill={c.active ? '#4ade80' : '#93c5fd'} fontSize="11.5" fontWeight="800">
            {c.score}
          </text>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'reality TV': (uid) => (
    <VocabSvgCanvas bg="#fff1f2">
      <TvStandModern uid={uid} clipSuffix="reality" x={42} y={18} w={220} h={128} bezel="#1e2f47" screenBg="#fef3c7">
        {/* Multi-room reality TV house cross-section */}
        <line x1="152" y1="25" x2="152" y2="140" stroke="#1e2f47" strokeWidth="3" />
        <line x1="49" y1="84" x2="255" y2="84" stroke="#1e2f47" strokeWidth="3" />

        {/* Room 1 (Top-left): Confessional booth */}
        <rect x="49" y="25" width="103" height="59" fill="#fbcfe8" />
        <circle cx="100" cy="52" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 86 82 Q 90 63 100 63 Q 110 63 114 82 Z" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Room 2 (Top-right): Kitchen drama */}
        <rect x="152" y="25" width="103" height="59" fill="#dbeafe" />
        <circle cx="186" cy="54" r="8" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="220" cy="54" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 176 82 L 196 82 L 192 64 L 180 64 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 210 82 L 230 82 L 226 64 L 214 64 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Room 3 (Bottom-left): Sofa lounge */}
        <rect x="49" y="84" width="103" height="56" fill="#fef3c7" />
        <rect x="68" y="114" width="64" height="20" rx="6" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Room 4 (Bottom-right): Poolside patio */}
        <rect x="152" y="84" width="103" height="56" fill="#ccfbf1" />
        <ellipse cx="204" cy="122" rx="34" ry="11" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.8" />

        {/* Wall-mounted reality cameras in room corners with blinking red dots */}
        {[
          [58, 34, 1],
          [246, 34, -1],
          [58, 94, 1],
          [246, 94, -1],
        ].map(([cx, cy, dir], idx) => (
          <g key={idx}>
            <rect x={cx - 6} y={cy - 4} width="12" height="8" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx={cx + dir * 4} cy={cy} r="2.2" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
          </g>
        ))}
      </TvStandModern>

      {/* Viewer voting heart badge */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="256" cy="144" r="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <path
          d="M 256 152 C 244 144 245 135 251 135 C 254 135 256 138 256 139 C 256 138 258 135 261 135 C 267 135 268 144 256 152 Z"
          fill="#f43f5e"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'satire': (uid) => (
    <VocabSvgCanvas bg="#fefce8">
      <TvStandModern uid={uid} clipSuffix="satire" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#ede9fe">
        {/* Satirical stage with jester-crowned podium speaker & puppet strings */}
        <rect x="51" y="122" width="202" height="18" fill="#4c1d95" />

        {/* Puppet control crossbar & strings from top */}
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '132px 30px' }}>
          <rect x="108" y="30" width="48" height="6" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1="116" y1="36" x2="112" y2="82" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="132" y1="36" x2="132" y2="62" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="148" y1="36" x2="152" y2="82" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" />

          {/* Pompous suit caricature wearing crooked paper crown / fool's bells */}
          <circle cx="132" cy="70" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <polygon points="118,60 123,46 132,55 141,45 146,60" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="123" cy="45" r="2.5" fill="#ef4444" />
          <circle cx="141" cy="44" r="2.5" fill="#ef4444" />
          <path d="M 114 110 L 118 84 L 146 84 L 150 110 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <polygon points="130,84 134,84 132,102" fill="#ef4444" />
        </g>
        <rect x="110" y="104" width="44" height="24" rx="3" fill="#92400e" stroke="#1e2f47" strokeWidth="2" />

        {/* Sharp feather quill poking an inflated ego balloon on the right */}
        <circle cx="206" cy="72" r="20" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 196 62 A 12 12 0 0 1 208 56" fill="none" stroke="#fecdd3" strokeWidth="2.4" strokeLinecap="round" />
        <g className="vv-box vv-anim-slide-left">
          <path d="M 244 92 Q 228 76 218 78 Q 232 94 244 92 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1="214" y1="76" x2="246" y2="94" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'sitcom': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <TvStandModern uid={uid} clipSuffix="sitcom" x={42} y={18} w={220} h={128} bezel="#1e2f47" screenBg="#ddd6fe">
        {/* Iconic apartment living room wall with framed picture & standing lamp */}
        <rect x="49" y="25" width="206" height="90" fill="#c4b5fd" />
        <rect x="49" y="115" width="206" height="25" fill="#d97706" opacity="0.45" />
        <rect x="72" y="38" width="28" height="22" rx="3" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2.4" />

        {/* Standing floor lamp */}
        <line x1="228" y1="58" x2="228" y2="124" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="216,58 240,58 235,42 221,42" fill="#fde047" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

        {/* Three quirky roommates chatting on the iconic central orange couch */}
        <circle cx="118" cy="74" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="152" cy="71" r="9.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="186" cy="74" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <rect x="108" y="84" width="20" height="18" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="142" y="81" width="20" height="20" rx="5" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="176" y="84" width="20" height="18" rx="5" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Iconic orange living room sofa */}
        <rect x="92" y="88" width="120" height="34" rx="10" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="84" y="98" width="16" height="26" rx="6" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
        <rect x="204" y="98" width="16" height="26" rx="6" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
        <rect x="98" y="104" width="108" height="18" rx="6" fill="#fb923c" stroke="#1e2f47" strokeWidth="2" />

        {/* Studio laugh-track wave arcs at bottom */}
        <g className="vv-box vv-anim-bounce" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round">
          <path d="M 118 132 Q 126 125 134 132" />
          <path d="M 144 131 Q 152 124 160 131" />
          <path d="M 170 132 Q 178 125 186 132" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'soap opera': (uid) => (
    <VocabSvgCanvas bg="#fdf2f8">
      <TvStandModern uid={uid} clipSuffix="soap" x={48} y={20} w={208} h={126} bezel="#be185d" screenBg="#fce7f3">
        {/* Lush melodramatic sunset backdrop */}
        <rect x="55" y="27" width="194" height="112" fill="#fbcfe8" />
        <circle cx="152" cy="84" r="48" fill="#f9a8d4" opacity="0.5" />

        {/* Dramatic close-up couple + single falling teardrop */}
        <circle cx="122" cy="82" r="20" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 102 80 C 102 54 142 54 142 76 C 132 66 112 66 102 80 Z" fill="#451a03" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 114 80 Q 119 77 124 80 M 129 80 Q 134 77 138 80" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        {/* Dramatic falling teardrop */}
        <path d="M 119 88 C 116 93 122 93 119 88 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-drip" />
        <path d="M 96 140 Q 102 104 122 104 Q 142 104 148 140 Z" fill="#9333ea" stroke="#1e2f47" strokeWidth="2.2" />

        <circle cx="182" cy="78" r="20" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 164 70 Q 182 52 202 72" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 156 140 Q 162 100 182 100 Q 202 100 208 140 Z" fill="#1e2f47" />

        {/* Dramatic cracked/beating heart */}
        <g className="vv-box vv-anim-heartbeat">
          <path
            d="M 152 64 C 138 54 140 40 147 40 C 150 40 152 44 152 46 C 152 44 154 40 157 40 C 164 40 166 54 152 64 Z"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="1.8"
          />
          <polyline points="152,44 149,51 154,55 151,62" fill="none" stroke="#fef2f2" strokeWidth="1.6" />
        </g>
      </TvStandModern>

      {/* Iridescent floating soap bubbles around the TV as mnemonic cue */}
      <g className="vv-box vv-anim-float">
        <circle cx="32" cy="64" r="12" fill="#e0f2fe" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="2" />
        <path d="M 26 59 A 7 7 0 0 1 33 56" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="42" cy="40" r="7" fill="#fae8ff" fillOpacity="0.7" stroke="#e879f9" strokeWidth="1.8" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="272" cy="54" r="13" fill="#fae8ff" fillOpacity="0.7" stroke="#c084fc" strokeWidth="2" />
        <path d="M 266 48 A 8 8 0 0 1 274 45" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="268" cy="84" r="8" fill="#e0f2fe" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'sports program': (uid) => (
    <VocabSvgCanvas bg="#f0fdf4">
      <TvStandModern uid={uid} clipSuffix="spprog" x={40} y={18} w={224} h={130} bezel="#1e2f47" screenBg="#16a34a">
        {/* Televised stadium pitch with tactical broadcast graphics & scoreboard */}
        {[47, 79, 111, 143, 175, 207, 239].map((sx, idx) => (
          <rect key={sx} x={sx} y="25" width="32" height="116" fill={idx % 2 === 0 ? '#16a34a' : '#22c55e'} />
        ))}
        {/* Pitch white lines */}
        <rect x="57" y="46" width="190" height="82" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
        <line x1="152" y1="46" x2="152" y2="128" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
        <circle cx="152" cy="87" r="18" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.85" />

        {/* Tactical broadcast play arrows */}
        <DirectionArrow x1={108} y1={96} x2={144} y2={76} color="#fde047" width={2.8} head={7} />
        <DirectionArrow x1={148} y1={76} x2={196} y2={86} color="#fde047" width={2.8} head={7} />
        <circle cx="104" cy="98" r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="202" cy="87" r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Top broadcast scoreboard overlay */}
        <rect x="56" y="30" width="94" height="18" rx="5" fill="#0f172a" opacity="0.92" />
        <rect x="60" y="34" width="14" height="10" rx="2" fill="#ef4444" />
        <rect x="132" y="34" width="14" height="10" rx="2" fill="#3b82f6" />
        <text x="103" y="43" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">2 - 1</text>

        {/* Bottom program timeline bar */}
        <rect x="47" y="130" width="210" height="11" fill="#0f172a" />
        <rect x="56" y="134" width="124" height="3.5" rx="1.75" fill="#38bdf8" />
        <rect x="180" y="134" width="68" height="3.5" rx="1.75" fill="#475569" />
        <circle cx="180" cy="135.7" r="4" fill="#ffffff" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'sports show': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Studio sports highlights desk & big stadium screen behind */}
      <rect x="20" y="16" width="264" height="160" rx="16" fill="#0f1d3a" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Studio backdrop highlight screen */}
      <rect x="44" y="28" width="216" height="68" rx="10" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2" />
      <g className="vv-box vv-anim-slide-right">
        <path d="M 68 70 L 128 70" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
        <circle cx="140" cy="62" r="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="140,56 135,61 137,67 143,67 145,61" fill="#1e2f47" />
      </g>
      {/* Basketball emblem on right side of studio screen */}
      <circle cx="218" cy="62" r="15" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 203 62 L 233 62 M 218 47 L 218 77" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Two sports pundits at curved glossy desk */}
      <circle cx="102" cy="100" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 86 128 Q 90 112 102 112 Q 114 112 118 128 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="202" cy="100" r="11" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 186 128 Q 190 112 202 112 Q 214 112 218 128 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />

      {/* Curved sports studio desk */}
      <path d="M 52 126 Q 152 116 252 126 L 260 166 L 44 166 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 56 142 Q 152 132 248 142 L 252 156 Q 152 146 52 156 Z" fill="#285bcc" />

      {/* Golden championship trophy centered on studio desk */}
      <path d="M 142 102 L 162 102 L 158 118 Q 152 123 146 118 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <path d="M 142 105 C 135 105 136 114 144 114 M 162 105 C 169 105 168 114 160 114" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
      <rect x="148" y="121" width="8" height="6" fill="#d97706" />
      <rect x="143" y="126" width="18" height="4" rx="2" fill="#92400e" />
    </VocabSvgCanvas>
  ),

  'talk show': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Late-night city skyline backdrop window */}
      <rect x="20" y="16" width="264" height="160" rx="16" fill="#1e1b4b" stroke="#4338ca" strokeWidth="2.2" />
      <CrescentMoon cx={62} cy={46} r={14} />
      <StarFourPoint cx={104} cy={38} r={5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={154} cy={34} r={6} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={240} cy={42} r={5} fill="#fde047" className="vv-anim-twinkle" />

      {/* Illuminated nighttime skyscrapers */}
      {[
        [36, 76, 26, 62],
        [68, 90, 24, 48],
        [98, 64, 30, 74],
        [134, 82, 26, 56],
        [166, 70, 28, 68],
        [200, 86, 26, 52],
        [232, 68, 30, 70],
      ].map(([bx, by, bw, bh], i) => (
        <g key={i}>
          <rect x={bx} y={by} width={bw} height={bh} fill="#0f172a" stroke="#312e81" strokeWidth="1.4" />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={bx + 5} y={by + 8 + r * 14} width="5" height="6" fill="#fde047" opacity="0.85" />
              <rect x={bx + bw - 10} y={by + 8 + r * 14} width="5" height="6" fill="#38bdf8" opacity="0.7" />
            </g>
          ))}
        </g>
      ))}

      {/* Studio floor */}
      <rect x="22" y="138" width="260" height="36" rx="10" fill="#312e81" />

      {/* Celebrity guest in armchair on left */}
      <rect x="52" y="102" width="58" height="46" rx="10" fill="#ec4899" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="82" cy="84" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 70 81 Q 82 66 95 82" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 66 122 Q 70 98 82 98 Q 94 98 98 122 Z" fill="#9333ea" stroke="#1e2f47" strokeWidth="2" />
      <rect x="50" y="122" width="62" height="26" rx="8" fill="#db2777" stroke="#1e2f47" strokeWidth="2" />

      {/* Host behind classic wooden late-night desk on right with vintage mic & mug */}
      <circle cx="204" cy="82" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 192 78 Q 204 64 216 78" fill="#1e293b" />
      <path d="M 184 118 Q 188 96 204 96 Q 220 96 224 118 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <polygon points="201,96 207,96 204,112" fill="#ef4444" />

      {/* Wooden talk-show desk */}
      <rect x="148" y="114" width="104" height="44" rx="6" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="144" y="112" width="112" height="8" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
      {/* Desk mic & mug */}
      <line x1="168" y1="98" x2="168" y2="112" stroke="#cbd5e1" strokeWidth="2.4" />
      <ellipse cx="168" cy="95" rx="4.5" ry="6.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="224" y="101" width="11" height="12" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'thriller': (uid) => (
    <VocabSvgCanvas bg="#1e293b">
      <TvStandModern uid={uid} clipSuffix="thriller" x={42} y={18} w={220} h={128} bezel="#090d16" screenBg="#0f172a">
        {/* Venetian-blind light slashes & shadowy figure in lit doorway */}
        <polygon points="92,32 146,32 178,140 62,140" fill="#fde047" opacity="0.18" />
        <rect x="96" y="34" width="46" height="96" fill="#fef08a" opacity="0.88" />
        {/* Mysterious silhouette in doorway */}
        <circle cx="119" cy="64" r="10" fill="#0f172a" />
        <path d="M 103 130 L 107 78 L 131 78 L 135 130 Z" fill="#0f172a" />

        {/* Venetian blind shadow stripes */}
        {[42, 54, 66, 78, 90, 102, 114].map((sy) => (
          <line key={sy} x1="49" y1={sy} x2="170" y2={sy + 8} stroke="#0f172a" strokeWidth="3.2" opacity="0.55" />
        ))}

        {/* High-tension ticking countdown clock + widened eye inset on right */}
        <rect x="176" y="34" width="70" height="36" rx="6" fill="#1e293b" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-heartbeat" />
        <path d="M 184 52 Q 211 34 238 52 Q 211 70 184 52 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        <circle cx="211" cy="52" r="8" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.8" />
        <circle cx="211" cy="52" r="4" fill="#0f172a" />
        <circle cx="213" cy="49" r="1.6" fill="#ffffff" />

        <AnalogClockDial
          cx={211}
          cy={106}
          r={24}
          hourAngle={-15}
          minuteAngle={-6}
          secondAngle={220}
          animateSecond={true}
          rimColor="#ef4444"
        />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'TV program': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <TvStandModern uid={uid} clipSuffix="tvprog" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#dbeafe">
        {/* Scenic broadcast program with start-to-end program progress bar */}
        <rect x="51" y="27" width="202" height="84" fill="#bae6fd" />
        <circle cx="214" cy="50" r="13" fill="#fbbf24" />
        <polygon points="62,111 108,58 154,111" fill="#64748b" />
        <polygon points="108,58 96,72 104,70 108,75 114,69 120,72" fill="#ffffff" />
        <polygon points="124,111 168,68 216,111" fill="#475569" />
        <path d="M 51 106 Q 152 94 253 108 L 253 122 L 51 122 Z" fill="#22c55e" />

        {/* Central program play crest */}
        <circle cx="152" cy="72" r="18" fill="#285bcc" fillOpacity="0.9" stroke="#ffffff" strokeWidth="2.4" />
        <polygon points="147,63 147,81 162,72" fill="#ffffff" />

        {/* Program UI lower bar */}
        <rect x="51" y="114" width="202" height="26" fill="#0f172a" />
        <polygon points="62,122 62,132 70,127" fill="#ffffff" />
        <rect x="78" y="125" width="96" height="4.5" rx="2.2" fill="#38bdf8" />
        <rect x="174" y="125" width="66" height="4.5" rx="2.2" fill="#475569" />
        <circle cx="174" cy="127.2" r="5" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'show / shows': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={9} />

      {/* Card 1 (Left tilted show card: musical stage) */}
      <g transform="rotate(-10 88 98)">
        <rect x="34" y="46" width="108" height="84" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="42" y="54" width="92" height="68" rx="7" fill="#fae8ff" />
        <MusicNoteEighth x={76} y={96} color="#ec4899" />
        <StarFourPoint cx={106} cy={76} r={8} fill="#f59e0b" />
      </g>

      {/* Card 3 (Right tilted show card: adventure globe/rocket) */}
      <g transform="rotate(10 216 98)">
        <rect x="162" y="46" width="108" height="84" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="170" y="54" width="92" height="68" rx="7" fill="#dbeafe" />
        <circle cx="216" cy="88" r="18" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
        <StarFourPoint cx={238} cy={68} r={7} fill="#fbbf24" />
      </g>

      {/* Card 2 (Center hero show card: red velvet stage curtains & spotlight star) */}
      <g className="vv-box vv-anim-float">
        <rect x="88" y="32" width="128" height="98" rx="14" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.6" />
        <rect x="96" y="40" width="112" height="82" rx="8" fill="#312e81" />
        {/* Stage spotlight & curtains */}
        <polygon points="152,42 118,120 186,120" fill="#fef08a" opacity="0.3" className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 42px' }} />
        <path d="M 96 40 L 122 40 Q 116 82 106 122 L 96 122 Z" fill="#dc2626" />
        <path d="M 208 40 L 182 40 Q 188 82 198 122 L 208 122 Z" fill="#dc2626" />
        <rect x="96" y="110" width="112" height="12" fill="#92400e" />
        <StarFourPoint cx={152} cy={82} r={16} fill="#fde047" className="vv-anim-twinkle" />
      </g>

      {/* Plural indicator dots underneath */}
      <circle cx="136" cy="152" r="4.5" fill="#94a3b8" />
      <circle cx="152" cy="152" r="5.5" fill="#285bcc" />
      <circle cx="168" cy="152" r="4.5" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  'sports': (uid) => (
    <VocabSvgCanvas bg="#ecfdf5">
      <TvStandModern uid={uid} clipSuffix="sports" x={42} y={20} w={220} h={126} bezel="#1e2f47" screenBg="#0284c7">
        {/* Stadium night sky & bright floodlights */}
        <rect x="49" y="27" width="206" height="62" fill="#0f172a" />
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '72px 38px' }}>
          <polygon points="72,38 92,88 128,88" fill="#fef08a" opacity="0.22" />
        </g>
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '232px 38px' }}>
          <polygon points="232,38 176,88 212,88" fill="#fef08a" opacity="0.22" />
        </g>
        <rect x="64" y="32" width="16" height="10" rx="2" fill="#fef08a" />
        <rect x="224" y="32" width="16" height="10" rx="2" fill="#fef08a" />

        {/* Crowd bleachers */}
        <rect x="49" y="68" width="206" height="22" fill="#334155" />

        {/* Lush green pitch + white goal net */}
        <rect x="49" y="90" width="206" height="50" fill="#16a34a" />
        <path d="M 192 78 L 242 78 L 248 122 L 192 122 Z" fill="#ffffff" fillOpacity="0.2" stroke="#ffffff" strokeWidth="2.4" />
        <line x1="208" y1="78" x2="210" y2="122" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
        <line x1="226" y1="78" x2="229" y2="122" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
        <line x1="192" y1="94" x2="244" y2="94" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
        <line x1="192" y1="108" x2="246" y2="108" stroke="#ffffff" strokeWidth="1" opacity="0.6" />

        {/* Dynamic soccer ball arcing into the goal */}
        <path d="M 74 122 Q 130 66 206 98" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
        <g className="vv-box vv-anim-bounce">
          <circle cx="198" cy="96" r="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <polygon points="198,89 192,94 194,101 202,101 204,94" fill="#1e2f47" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Channels, platforms, and TV equipment
     ======================================================================== */

  'cable TV': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall coaxial outlet on left */}
      <rect x="22" y="96" width="34" height="44" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="39" cy="118" r="7" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="39" cy="118" r="2.2" fill="#f59e0b" />

      {/* Thick coaxial cable snaking from wall socket to set-top cable box */}
      <path
        d="M 46 118 C 82 118 76 164 116 164 L 146 164"
        fill="none"
        stroke="#285bcc"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M 46 118 C 82 118 76 164 116 164 L 146 164"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeDasharray="6 6"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Magnified coaxial connector callout badge in top-left */}
      <circle cx="56" cy="52" r="26" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <rect x="38" y="46" width="16" height="12" rx="2" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="54" y="44" width="12" height="16" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="66" y1="52" x2="75" y2="52" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />

      {/* Set-top cable box under TV */}
      <GroundShadow cx={204} cy={174} rx={64} ry={7} />
      <rect x="144" y="150" width="120" height="20" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="158" cy="160" r="3.5" fill="#22c55e" />
      <rect x="170" y="156" width="32" height="8" rx="2" fill="#0f172a" />
      <line x1="175" y1="160" x2="196" y2="160" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Connected TV above cable box */}
      <TvStandModern uid={uid} clipSuffix="cable" x={116} y={20} w={168} h={104} bezel="#1e2f47" screenBg="#dbeafe" stand={true}>
        <rect x="123" y="27" width="154" height="90" fill="#bae6fd" />
        <SunWithRays cx={162} cy={54} r={12} rayLen={5} />
        <path d="M 123 94 Q 180 76 232 92 T 277 88 L 277 117 L 123 117 Z" fill="#22c55e" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'channel': (uid) => (
    <VocabSvgCanvas bg="#eff6ff">
      <TvStandModern uid={uid} clipSuffix="chan" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#0f172a">
        {/* 4 broadcast channel tiles with Channel 3 brightly tuned & highlighted */}
        {[
          { n: '1', x: 58, y: 34, bg: '#1e293b', active: false },
          { n: '2', x: 156, y: 34, bg: '#1e293b', active: false },
          { n: '3', x: 58, y: 86, bg: '#2563eb', active: true },
          { n: '4', x: 156, y: 86, bg: '#1e293b', active: false },
        ].map((ch) => (
          <g key={ch.n}>
            <rect
              x={ch.x}
              y={ch.y}
              width="90"
              height="46"
              rx="8"
              fill={ch.bg}
              stroke={ch.active ? '#fde047' : '#475569'}
              strokeWidth={ch.active ? '3' : '1.8'}
            />
            {ch.active && (
              <circle cx={ch.x + 45} cy={ch.y + 23} r="18" fill="none" stroke="#93c5fd" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
            )}
            <text
              x={ch.x + 45}
              y={ch.y + 30}
              textAnchor="middle"
              fill={ch.active ? '#ffffff' : '#94a3b8'}
              fontSize="21"
              fontWeight="900"
            >
              {ch.n}
            </text>
          </g>
        ))}
      </TvStandModern>
      {/* Focal arrow pointing to selected channel 3 */}
      <DirectionArrow x1={22} y1={110} x2={52} y2={110} color="#ef4444" width={3.4} head={8} className="vv-box vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'music channel': (uid) => (
    <VocabSvgCanvas bg="#fdf4ff">
      <TvStandModern uid={uid} clipSuffix="music" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#1e1b4b">
        {/* Neon concert equalizer bars at bottom */}
        {[60, 76, 92, 108, 124, 140, 156, 172, 188, 204, 220, 236].map((bx, i) => {
          const h = 22 + ((i * 17) % 44)
          const cols = ['#ec4899', '#a855f7', '#38bdf8', '#fde047']
          return (
            <rect
              key={bx}
              x={bx}
              y={140 - h}
              width="10"
              height={h}
              rx="2"
              fill={cols[i % 4]}
              opacity="0.85"
              className="vv-box vv-anim-grow"
            />
          )
        })}

        {/* Iconic electric guitar center-screen */}
        <g transform="rotate(-28 152 78)">
          <rect x="148" y="36" width="8" height="48" rx="2" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />
          <polygon points="146,26 158,26 155,38 149,38" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2" />
          <path
            d="M 136 82 C 130 96 134 114 152 114 C 170 114 174 96 168 82 C 164 74 158 78 152 78 C 146 78 140 74 136 82 Z"
            fill="#06b6d4"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <circle cx="152" cy="95" r="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        </g>

        <MusicNoteEighth x={86} y={66} color="#fde047" className="vv-anim-float" />
        <MusicNoteEighth x={212} y={58} color="#f472b6" className="vv-anim-float-delay" />
      </TvStandModern>

      {/* Floating notes outside TV speakers */}
      <MusicNoteEighth x={24} y={68} color="#ec4899" className="vv-anim-float-delay" />
      <MusicNoteEighth x={274} y={62} color="#8b5cf6" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'remote': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={52} ry={8} />

      {/* Infrared signal waves pulsing from top of remote */}
      <g className="vv-box vv-anim-pulse-ring" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round">
        <path d="M 138 26 A 20 20 0 0 1 166 26" />
        <path d="M 130 18 A 30 30 0 0 1 174 18" />
      </g>

      {/* Sleek hero TV remote control */}
      <rect x="114" y="34" width="76" height="138" rx="18" fill="#1e293b" stroke="#0f172a" strokeWidth="2.6" />
      <rect x="119" y="39" width="66" height="128" rx="14" fill="#334155" />

      {/* Top infrared bulb & red power button */}
      <ellipse cx="152" cy="35" rx="8" ry="2.5" fill="#ef4444" />
      <circle cx="134" cy="54" r="7.5" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
      <circle cx="170" cy="54" r="5.5" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.8" />

      {/* Circular 4-way navigation D-pad */}
      <circle cx="152" cy="86" r="20" fill="#475569" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="152" cy="86" r="8" fill="#285bcc" stroke="#0f172a" strokeWidth="1.8" />
      <polygon points="152,69 149,74 155,74" fill="#e2e8f0" />
      <polygon points="152,103 149,98 155,98" fill="#e2e8f0" />
      <polygon points="135,86 140,83 140,89" fill="#e2e8f0" />
      <polygon points="169,86 164,83 164,89" fill="#e2e8f0" />

      {/* Volume (+/-) & Channel (^/v) pill rockers */}
      <rect x="128" y="114" width="16" height="30" rx="8" fill="#64748b" stroke="#0f172a" strokeWidth="1.8" />
      <text x="136" y="125" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">+</text>
      <text x="136" y="140" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">-</text>

      <rect x="160" y="114" width="16" height="30" rx="8" fill="#64748b" stroke="#0f172a" strokeWidth="1.8" />
      <polyline points="165,124 168,120 171,124" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="165,135 168,139 171,135" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Four classic color shortcut buttons */}
      {[
        [129, '#ef4444'],
        [144, '#22c55e'],
        [159, '#eab308'],
        [174, '#3b82f6'],
      ].map(([bx, col]) => (
        <circle key={bx} cx={bx} cy="155" r="4" fill={col} stroke="#0f172a" strokeWidth="1.4" />
      ))}
    </VocabSvgCanvas>
  ),

  'satellite TV': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Space stars */}
      <StarFourPoint cx={42} cy={32} r={5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={136} cy={24} r={4} fill="#93c5fd" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={274} cy={76} r={5} fill="#fde047" className="vv-anim-twinkle" />

      {/* Orbiting satellite in upper right */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(28 232 42)">
          <rect x="192" y="35" width="26" height="14" rx="2" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.6" />
          <rect x="246" y="35" width="26" height="14" rx="2" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.6" />
          <rect x="220" y="32" width="24" height="20" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 224 52 A 8 6 0 0 0 240 52" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>

      {/* Beamed signal arcs from satellite to rooftop dish */}
      <g className="vv-box vv-anim-pulse-ring" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round">
        <path d="M 192 64 A 24 24 0 0 0 206 82" />
        <path d="M 176 74 A 36 36 0 0 0 196 98" />
      </g>

      {/* House roofline & mounted parabolic satellite dish */}
      <polygon points="18,128 96,80 174,128" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="34" y="128" width="124" height="54" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Parabolic dish on roof */}
      <line x1="132" y1="102" x2="132" y2="86" stroke="#94a3b8" strokeWidth="3.5" />
      <path d="M 118 70 A 24 24 0 0 0 152 98 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="135" y1="84" x2="152" y2="70" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="153" cy="69" r="3.5" fill="#ef4444" />

      {/* Glowing TV inside house cutaway */}
      <TvStandModern uid={uid} clipSuffix="sattv" x={54} y={134} w={84} h={42} bezel="#1e2f47" screenBg="#bae6fd" stand={false}>
        <rect x="61" y="141" width="70" height="28" fill="#38bdf8" />
        <circle cx="80" cy="151" r="6" fill="#fde047" />
        <path d="M 61 163 Q 96 153 131 163 L 131 169 L 61 169 Z" fill="#22c55e" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'screen': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={144} cy={170} rx={68} ry={8} />
      {/* Ultra-thin bezel TV with bright focal highlight on the display screen surface */}
      <rect x="44" y="24" width="200" height="120" rx="10" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.4" />
      <line x1="112" y1="144" x2="98" y2="166" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="176" y1="144" x2="190" y2="166" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />

      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>

      {/* Highlighted display panel */}
      <rect x="52" y="32" width="184" height="104" rx="5" fill={`url(#${uid}-glass)`} stroke="#285bcc" strokeWidth="3.2" />
      {/* Glossy diagonal screen reflection */}
      <polygon points="74,32 114,32 68,136 52,136 52,78" fill="#ffffff" opacity="0.55" />
      <polygon points="126,32 142,32 96,136 80,136" fill="#ffffff" opacity="0.35" />

      {/* Diagonal screen measurement arrows */}
      <DirectionArrow x1={144} y1={84} x2={62} y2={42} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={144} y1={84} x2={226} y2={126} color="#285bcc" width={2.8} head={7} />

      {/* Magnifying pixel-grid loupe overlapping right corner of screen */}
      <circle cx="246" cy="122" r="28" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.6" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <g key={`${row}-${col}`} transform={`translate(${228 + col * 13}, ${106 + row * 12})`}>
            <rect x="0" y="0" width="3" height="9" rx="1" fill="#ef4444" />
            <rect x="4" y="0" width="3" height="9" rx="1" fill="#22c55e" />
            <rect x="8" y="0" width="3" height="9" rx="1" fill="#3b82f6" />
          </g>
        )),
      )}
    </VocabSvgCanvas>
  ),

  'shopping channel': (uid) => (
    <VocabSvgCanvas bg="#fff1f2">
      <TvStandModern uid={uid} clipSuffix="shopch" x={42} y={18} w={220} h={128} bezel="#1e2f47" screenBg="#fdf2f8">
        {/* Studio showcase pedestal & sparkling luxury handbag */}
        <polygon points="124,25 84,118 164,118" fill="#fbcfe8" opacity="0.5" />
        <ellipse cx="124" cy="108" rx="34" ry="8" fill="#f472b6" stroke="#1e2f47" strokeWidth="2" />
        <rect x="96" y="108" width="56" height="14" fill="#ec4899" stroke="#1e2f47" strokeWidth="2" />

        {/* Featured product (designer handbag) */}
        <path d="M 112 72 A 12 12 0 0 1 136 72" fill="none" stroke="#92400e" strokeWidth="3" />
        <path d="M 104 72 L 144 72 L 148 104 L 100 104 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="124" cy="86" r="4" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.6" />

        <StarFourPoint cx={90} cy={66} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
        <StarFourPoint cx={158} cy={60} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />

        {/* Price burst badge on right */}
        <g className="vv-box vv-anim-heartbeat">
          <circle cx="210" cy="64" r="24" fill="#ef4444" stroke="#ffffff" strokeWidth="2.4" />
          <text x="210" y="70" textAnchor="middle" fill="#fde047" fontSize="16" fontWeight="900">$29</text>
        </g>

        {/* Bottom call-in phone & shopping cart bar */}
        <rect x="49" y="118" width="206" height="22" fill="#285bcc" />
        {/* Shopping cart icon */}
        <polyline points="62,123 67,123 71,133 83,133 86,126 69,126" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="73" cy="136" r="2" fill="#fde047" />
        <circle cx="81" cy="136" r="2" fill="#fde047" />
        {/* Phone handset icon + dashed digits */}
        <path d="M 104 124 C 102 128 106 134 112 135 L 115 132 L 112 130 L 109 131 C 107 130 106 128 108 126 Z" fill="#4ade80" />
        <rect x="124" y="127" width="84" height="5" rx="2.5" fill="#ffffff" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'TV': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <TvStandModern uid={uid} clipSuffix="tvmain" x={46} y={22} w={212} h={124} bezel="#1e2f47" screenBg="#bae6fd">
        {/* Clean, vivid landscape broadcast on modern flat-screen TV */}
        <SunWithRays cx={96} cy={56} r={15} rayLen={6} />
        <path d="M 152 52 Q 160 44 170 48 Q 180 42 188 50 Q 196 50 196 57 L 148 57 Z" fill="#ffffff" opacity="0.92" />
        <path d="M 53 106 Q 112 78 172 102 T 251 94 L 251 140 L 53 140 Z" fill="#4ade80" />
        <rect x="53" y="114" width="198" height="26" fill="#38bdf8" />
        {/* Sailboat gliding gently */}
        <g className="vv-box vv-anim-float">
          <polygon points="178,76 178,108 198,108" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="175,82 175,108 162,108" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M 158 110 L 202 110 L 196 118 L 164 118 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'TV set': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={174} rx={78} ry={8} />

      {/* Dipole rabbit-ear antenna on top of physical cabinet TV set */}
      <line x1="142" y1="38" x2="108" y2="10" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="162" y1="38" x2="196" y2="10" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="108" cy="10" r="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="196" cy="10" r="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 134 38 A 18 10 0 0 1 170 38 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />

      {/* Angled wooden mid-century furniture legs */}
      <line x1="92" y1="150" x2="80" y2="172" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="212" y1="150" x2="224" y2="172" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />

      {/* Physical wooden & brushed-metal TV set cabinet */}
      <rect x="64" y="38" width="176" height="114" rx="16" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="72" y="46" width="160" height="98" rx="11" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />

      {/* Curved CRT glass tube screen */}
      <rect x="80" y="54" width="110" height="82" rx="18" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Color test bars + glass sheen */}
      {[
        ['#fef08a', 86],
        ['#38bdf8', 102],
        ['#4ade80', 118],
        ['#ec4899', 134],
        ['#ef4444', 150],
        ['#3b82f6', 166],
      ].map(([col, bx]) => (
        <rect key={bx} x={bx} y="60" width="16" height="70" fill={col} opacity="0.72" />
      ))}
      <path d="M 90 64 Q 106 60 120 64" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

      {/* Right hardware control panel: rotary VHF/UHF knobs & speaker grille slats */}
      <circle cx="210" cy="68" r="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <line x1="210" y1="60" x2="210" y2="76" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="210" cy="94" r="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <line x1="204" y1="88" x2="216" y2="100" stroke="#1e2f47" strokeWidth="2.4" />
      {[112, 118, 124, 130].map((gy) => (
        <line key={gy} x1="200" y1={gy} x2="220" y2={gy} stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'video on demand': (uid) => (
    <VocabSvgCanvas bg="#eef2ff">
      <TvStandModern uid={uid} clipSuffix="vod" x={42} y={18} w={220} h={128} bezel="#1e2f47" screenBg="#0f172a">
        {/* On-demand 6-tile movie/video library grid */}
        {[
          { x: 58, y: 34, fill: '#3b82f6', sel: false },
          { x: 122, y: 34, fill: '#ec4899', sel: true },
          { x: 186, y: 34, fill: '#0d9488', sel: false },
          { x: 58, y: 86, fill: '#f59e0b', sel: false },
          { x: 122, y: 86, fill: '#8b5cf6', sel: false },
          { x: 186, y: 86, fill: '#16a34a', sel: false },
        ].map((tile, idx) => (
          <g key={idx}>
            <rect
              x={tile.x}
              y={tile.y}
              width="56"
              height="42"
              rx="6"
              fill={tile.fill}
              opacity={tile.sel ? '1' : '0.68'}
              stroke={tile.sel ? '#fde047' : '#334155'}
              strokeWidth={tile.sel ? '3' : '1.6'}
            />
            {tile.sel ? (
              <g className="vv-box vv-anim-heartbeat">
                <circle cx={tile.x + 28} cy={tile.y + 21} r="11" fill="#ffffff" />
                <polygon points={`${tile.x + 25},${tile.y + 15} ${tile.x + 25},${tile.y + 27} ${tile.x + 35},${tile.y + 21}`} fill="#ec4899" />
              </g>
            ) : (
              <polygon points={`${tile.x + 24},${tile.y + 16} ${tile.x + 24},${tile.y + 26} ${tile.x + 33},${tile.y + 21}`} fill="#ffffff" opacity="0.75" />
            )}
          </g>
        ))}

        {/* Pointer hand cursor selecting chosen video instantly */}
        <g className="vv-box vv-anim-bounce">
          <path
            d="M 164 66 L 164 84 L 169 80 L 174 88 L 178 86 L 173 78 L 180 78 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'streaming': (uid) => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Cloud source on left */}
      <path
        d="M 28 96 Q 22 96 22 86 Q 22 74 34 73 Q 38 56 56 56 Q 74 56 78 70 Q 90 71 90 84 Q 90 96 78 96 Z"
        fill="#ffffff"
        stroke="#285bcc"
        strokeWidth="2.4"
      />
      {/* Wi-Fi arcs inside cloud */}
      <circle cx="56" cy="84" r="2.8" fill="#285bcc" />
      <path d="M 48 78 A 11 11 0 0 1 64 78" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 43 72 A 18 18 0 0 1 69 72" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />

      {/* Continuous animated data stream flowing from cloud to TV */}
      <line x1="90" y1="78" x2="142" y2="78" stroke="#bfdbfe" strokeWidth="10" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-right">
        <rect x="96" y="74" width="14" height="8" rx="4" fill="#2563eb" />
        <rect x="116" y="74" width="14" height="8" rx="4" fill="#06b6d4" />
      </g>

      {/* Smart TV playing live stream */}
      <TvStandModern uid={uid} clipSuffix="stream" x={136} y={24} w={148} h={108} bezel="#1e2f47" screenBg="#0f172a">
        <rect x="143" y="31" width="134" height="72" fill="#1e3a8a" />
        <circle cx="210" cy="67" r="18" fill="#3b82f6" stroke="#ffffff" strokeWidth="2.2" />
        <polygon points="205,58 205,76 220,67" fill="#ffffff" />
        {/* Smooth streaming buffer bar */}
        <rect x="143" y="103" width="134" height="22" fill="#090d16" />
        <rect x="152" y="112" width="116" height="5" rx="2.5" fill="#334155" />
        <rect x="152" y="112" width="76" height="5" rx="2.5" fill="#38bdf8" />
        <circle cx="228" cy="114.5" r="4.5" fill="#ffffff" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'volume': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <TvStandModern uid={uid} clipSuffix="vol" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#dbeafe">
        {/* Soft background picture */}
        <rect x="51" y="27" width="202" height="112" fill="#e0f2fe" />

        {/* Prominent centered on-screen volume HUD card */}
        <rect x="68" y="54" width="168" height="58" rx="12" fill="#0f172a" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="2" />

        {/* Speaker cone icon + steady sound arcs */}
        <polygon points="84,77 92,77 102,68 102,98 92,89 84,89" fill="#ffffff" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 108 76 A 10 10 0 0 1 108 90" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 114 71 A 17 17 0 0 1 114 95" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />

        {/* Segmented horizontal volume level indicator (6 of 9 lit) */}
        {Array.from({ length: 9 }, (_, i) => {
          const lit = i < 6
          return (
            <rect
              key={i}
              x={128 + i * 10.5}
              y="73"
              width="7"
              height="20"
              rx="2"
              fill={lit ? '#38bdf8' : '#334155'}
            />
          )
        })}
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Program structure and advertising
     ======================================================================== */

  'adverts': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <TvStandModern uid={uid} clipSuffix="adverts" x={40} y={18} w={224} h={128} bezel="#1e2f47" screenBg="#fef3c7">
        {/* Three colorful TV advert cards side-by-side */}
        {/* Ad 1: Fizzing soda bottle */}
        <rect x="53" y="34" width="58" height="86" rx="8" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
        <path d="M 77 56 L 87 56 L 90 72 L 90 106 L 74 106 L 74 72 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="74" y="80" width="16" height="10" fill="#ffffff" />
        <circle cx="80" cy="48" r="2.5" fill="#f87171" className="vv-anim-steam" />
        <circle cx="86" cy="44" r="2" fill="#f87171" className="vv-anim-steam-2" />

        {/* Ad 2: Sparkling sneaker + % sale badge */}
        <rect x="123" y="34" width="58" height="86" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
        <path d="M 134 94 L 146 78 L 154 86 L 172 90 L 172 100 L 134 100 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="134" y="98" width="38" height="4" rx="2" fill="#ffffff" />
        <circle cx="164" cy="54" r="10" fill="#fde047" stroke="#1e2f47" strokeWidth="1.6" />
        <text x="164" y="58" textAnchor="middle" fill="#1e2f47" fontSize="10.5" fontWeight="900">%</text>

        {/* Ad 3: Sparkling star soap/perfume */}
        <rect x="193" y="34" width="58" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <rect x="210" y="68" width="24" height="34" rx="5" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="217" y="60" width="10" height="8" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
        <StarFourPoint cx={236} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

        {/* Carousel dots at bottom */}
        <circle cx="140" cy="130" r="3.5" fill="#f59e0b" />
        <circle cx="152" cy="130" r="3.5" fill="#ef4444" />
        <circle cx="164" cy="130" r="3.5" fill="#2563eb" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'commercial break': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={118} ry={8} />

      {/* Horizontal program timeline split by a highlighted middle commercial break */}
      <line x1="24" y1="96" x2="280" y2="96" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />

      {/* Part 1 of TV show (Paused) */}
      <rect x="22" y="52" width="76" height="84" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <polygon points="34,116 56,82 78,116" fill="#60a5fa" />
      <circle cx="60" cy="76" r="10" fill="#1e2f47" />
      <rect x="56.5" y="71" width="2.8" height="10" rx="1" fill="#ffffff" />
      <rect x="61.5" y="71" width="2.8" height="10" rx="1" fill="#ffffff" />

      {/* Middle INTERRUPTING COMMERCIAL BREAK block */}
      <g className="vv-box vv-anim-float">
        <rect x="108" y="34" width="88" height="116" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
        {/* Megaphone broadcasting */}
        <polygon points="128,74 148,62 148,92 128,80" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <rect x="122" y="73" width="7" height="9" rx="2" fill="#1e2f47" />
        <path d="M 131 82 L 134 94" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <path d="M 156 68 Q 162 77 156 86 M 163 63 Q 172 77 163 91" fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
        {/* Break countdown timer */}
        <AnalogClockDial cx={152} cy={120} r={18} hourAngle={0} minuteAngle={90} animateMinute={true} rimColor="#f59e0b" />
      </g>

      {/* Part 2 of TV show (Resuming) */}
      <rect x="206" y="52" width="76" height="84" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <polygon points="218,116 240,82 262,116" fill="#60a5fa" />
      <circle cx="244" cy="76" r="10" fill="#285bcc" />
      <polygon points="241,71 241,81 250,76" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'episode': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={116} ry={8} />
      {/* Connecting sequence rail */}
      <line x1="30" y1="104" x2="274" y2="104" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

      {/* 5 sequential episode cards with Episode 3 highlighted & elevated */}
      {[1, 2, 3, 4, 5].map((ep, i) => {
        const active = ep === 3
        const w = active ? 66 : 42
        const h = active ? 88 : 60
        const xPositions = [24, 72, 119, 190, 238]
        const x = xPositions[i]
        const y = active ? 52 : 74
        return (
          <g key={ep}>
            {active && (
              <g className="vv-box vv-anim-bounce">
                <polygon points="152,44 144,30 160,30" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
              </g>
            )}
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx="10"
              fill={active ? '#285bcc' : '#ffffff'}
              stroke={active ? '#1e2f47' : '#94a3b8'}
              strokeWidth={active ? '2.8' : '2'}
            />
            <text
              x={x + w / 2}
              y={active ? y + 32 : y + 36}
              textAnchor="middle"
              fill={active ? '#fde047' : '#64748b'}
              fontSize={active ? '20' : '15'}
              fontWeight="900"
            >
              {ep}
            </text>
            {active && (
              <g>
                <circle cx={x + w / 2} cy={y + 62} r="13" fill="#ffffff" />
                <polygon points={`${x + w / 2 - 4},${y + 55} ${x + w / 2 - 4},${y + 69} ${x + w / 2 + 8},${y + 62}`} fill="#285bcc" />
              </g>
            )}
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'preview': (uid) => (
    <VocabSvgCanvas bg="#eef2ff">
      <TvStandModern uid={uid} clipSuffix="prev" x={42} y={20} w={220} h={126} bezel="#1e2f47" screenBg="#1e1b4b">
        {/* Exciting upcoming montage glimpse */}
        <polygon points="82,128 134,54 186,128" fill="#4f46e5" />
        <StarFourPoint cx={154} cy={58} r={14} fill="#fde047" className="vv-anim-twinkle" />
        <StarFourPoint cx={188} cy={78} r={9} fill="#f472b6" className="vv-anim-twinkle-2" />

        {/* Peeling stage curtain / sneak-peek reveal */}
        <path d="M 49 27 L 116 27 Q 96 86 78 140 L 49 140 Z" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 255 27 L 208 27 Q 220 86 234 140 L 255 140 Z" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" />

        {/* Sneak-peek eye / binocular emblem + forward arrow */}
        <g className="vv-box vv-anim-float">
          <circle cx="128" cy="96" r="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="154" cy="96" r="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <rect x="137" y="92" width="8" height="8" rx="2" fill="#1e2f47" />
          <circle cx="130" cy="96" r="5" fill="#285bcc" />
          <circle cx="156" cy="96" r="5" fill="#285bcc" />
        </g>

        <DirectionArrow x1={178} y1={96} x2={212} y2={96} color="#fde047" width={3.2} head={8} className="vv-box vv-anim-slide-right" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'series': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />

      {/* Overarching unified story arc & crest above all 6 linked volumes */}
      <path d="M 44 52 Q 152 14 260 52" fill="none" stroke="#285bcc" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
      <StarFourPoint cx={152} cy={28} r={10} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Chain of 6 matching connected series volumes */}
      {[1, 2, 3, 4, 5, 6].map((num, i) => {
        const x = 34 + i * 40
        return (
          <g key={num}>
            {i < 5 && <line x1={x + 32} y1="106" x2={x + 40} y2="106" stroke="#285bcc" strokeWidth="3.5" />}
            <rect x={x} y="60" width="32" height="92" rx="7" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
            <rect x={x + 4} y="68" width="24" height="18" rx="4" fill="#dbeafe" />
            <polygon points={`${x + 13},73 ${x + 13},81 ${x + 21},77`} fill="#285bcc" />
            <circle cx={x + 16} cy="118" r="10" fill="#1e3a8a" />
            <text x={x + 16} y="122" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
              {num}
            </text>
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'subtitles': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <TvStandModern uid={uid} clipSuffix="subs" x={42} y={16} w={220} h={130} bezel="#1e2f47" screenBg="#dbeafe">
        {/* Two characters talking in a foreign film scene */}
        <circle cx="114" cy="64" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 100 60 Q 114 46 128 60" fill="#1e293b" />
        <path d="M 94 110 Q 98 82 114 82 Q 130 82 134 110 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />

        <circle cx="190" cy="64" r="14" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 176 62 Q 190 46 204 62" fill="#78350f" />
        <path d="M 170 110 Q 174 82 190 82 Q 206 82 210 110 Z" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2.2" />

        {/* Speech wave arcs between characters */}
        <path d="M 134 62 Q 140 66 134 70 M 140 58 Q 148 66 140 74" fill="none" stroke="#285bcc" strokeWidth="2" strokeLinecap="round" className="vv-anim-wave" />

        {/* Highlighted dark translucent SUBTITLES caption box at bottom of screen */}
        <rect x="64" y="106" width="176" height="28" rx="6" fill="#0f172a" fillOpacity="0.92" stroke="#fde047" strokeWidth="2.6" />
        <rect x="78" y="113" width="52" height="5" rx="2.5" fill="#ffffff" />
        <rect x="136" y="113" width="36" height="5" rx="2.5" fill="#fde047" />
        <rect x="178" y="113" width="46" height="5" rx="2.5" fill="#ffffff" />
        <rect x="96" y="123" width="68" height="5" rx="2.5" fill="#ffffff" />
        <rect x="170" y="123" width="38" height="5" rx="2.5" fill="#ffffff" />
      </TvStandModern>

      {/* Bright focal arrow pointing directly to the subtitle bar */}
      <DirectionArrow x1={18} y1={120} x2={58} y2={120} color="#ef4444" width={3.4} head={8} className="vv-box vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'TV guide': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={106} ry={9} />

      {/* Open two-page glossy TV guide magazine/booklet */}
      <path
        d="M 38 34 Q 95 26 152 36 L 152 158 Q 95 148 38 156 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 266 34 Q 209 26 152 36 L 152 158 Q 209 148 266 156 Z"
        fill="#f8fafc"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Red bookmark ribbon */}
      <polygon points="148,36 156,36 156,170 152,164 148,170" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Left magazine page: featured TV icon & star ratings */}
      <rect x="52" y="48" width="84" height="54" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <line x1="86" y1="48" x2="78" y2="40" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <line x1="102" y1="48" x2="110" y2="40" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <polygon points="88,66 88,84 104,75" fill="#285bcc" />
      <StarFourPoint cx={64} cy={118} r={6} fill="#f59e0b" />
      <StarFourPoint cx={80} cy={118} r={6} fill="#f59e0b" />
      <StarFourPoint cx={96} cy={118} r={6} fill="#f59e0b" />
      <rect x="52" y="132" width="76" height="5" rx="2.5" fill="#94a3b8" />
      <rect x="52" y="141" width="58" height="5" rx="2.5" fill="#cbd5e1" />

      {/* Right magazine page: channel listing badges & highlight magnifying glass */}
      {[
        [50, '#ef4444', '1'],
        [78, '#2563eb', '2'],
        [106, '#16a34a', '3'],
        [134, '#7c3aed', '4'],
      ].map(([ry, col, num]) => (
        <g key={num}>
          <rect x="166" y={ry} width="18" height="18" rx="4" fill={col} />
          <text x="175" y={ry + 13} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">{num}</text>
          <rect x="190" y={ry + 3} width="60" height="5" rx="2.5" fill="#334155" />
          <rect x="190" y={ry + 11} width="44" height="4" rx="2" fill="#94a3b8" />
        </g>
      ))}

      {/* Magnifying glass browsing listings */}
      <g className="vv-box vv-anim-float">
        <line x1="246" y1="118" x2="264" y2="136" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <circle cx="234" cy="106" r="16" fill="#fef08a" fillOpacity="0.45" stroke="#1e2f47" strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'TV schedule': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={116} ry={8} />

      {/* Structured EPG timetable board with clock & time columns */}
      <rect x="24" y="20" width="256" height="146" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="24" y="20" width="256" height="30" rx="14" fill="#1e2f47" />
      <rect x="24" y="36" width="256" height="14" fill="#1e2f47" />

      {/* Mini clock in header + numeric time columns */}
      <circle cx="46" cy="35" r="8" fill="#ffffff" />
      <polyline points="46,30 46,35 50,35" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <text x="98" y="40" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">8:00</text>
      <text x="168" y="40" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">9:00</text>
      <text x="238" y="40" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">10:00</text>

      {/* Channel rows & proportional time-slot blocks */}
      {[
        { y: 58, ch: '1', chCol: '#ef4444', slots: [[68, 86, '#dbeafe', '#2563eb'], [158, 110, '#dcfce7', '#16a34a']] },
        { y: 92, ch: '2', chCol: '#2563eb', slots: [[68, 56, '#fef3c7', '#d97706'], [128, 82, '#fae8ff', '#9333ea'], [214, 54, '#e0f2fe', '#0284c7']] },
        { y: 126, ch: '3', chCol: '#16a34a', slots: [[68, 126, '#ffe4e6', '#e11d48'], [198, 70, '#dbeafe', '#2563eb']] },
      ].map((row) => (
        <g key={row.ch}>
          <rect x="34" y={row.y} width="26" height="26" rx="6" fill={row.chCol} />
          <text x="47" y={row.y + 17} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">{row.ch}</text>
          {row.slots.map(([sx, sw, bg, bar], idx) => (
            <g key={idx}>
              <rect x={sx} y={row.y} width={sw} height="26" rx="6" fill={bg} stroke={bar} strokeWidth="1.6" />
              <rect x={sx + 8} y={row.y + 10} width={Math.max(16, sw - 22)} height="6" rx="3" fill={bar} opacity="0.7" />
            </g>
          ))}
        </g>
      ))}

      {/* Vertical red current-time marker line */}
      <g className="vv-anim-wave">
        <line x1="144" y1="50" x2="144" y2="160" stroke="#ef4444" strokeWidth="2.6" />
        <polygon points="144,56 139,48 149,48" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'commercial': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <TvStandModern uid={uid} clipSuffix="comm" x={42} y={18} w={220} h={128} bezel="#1e2f47" screenBg="#dbeafe">
        {/* Single polished TV commercial spotlighting a shiny new car + megaphone + $ tag */}
        <polygon points="152,25 88,136 216,136" fill="#fef08a" opacity="0.55" />
        <rect x="49" y="114" width="206" height="26" fill="#334155" />

        {/* Gleaming red car on showcase platform */}
        <path
          d="M 98 106 L 108 86 L 146 86 L 160 100 L 180 102 L 180 116 L 94 116 L 94 106 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon points="112,89 143,89 153,100 106,100" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="114" cy="116" r="8" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
        <circle cx="162" cy="116" r="8" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />

        <StarFourPoint cx={102} cy={74} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
        <StarFourPoint cx={174} cy={82} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />

        {/* Megaphone & $ badge in upper-right */}
        <g className="vv-box vv-anim-heartbeat">
          <circle cx="218" cy="56" r="20" fill="#16a34a" stroke="#ffffff" strokeWidth="2.2" />
          <text x="218" y="63" textAnchor="middle" fill="#fde047" fontSize="19" fontWeight="900">$</text>
        </g>
        <polygon points="62,54 78,44 78,68 62,58" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 84 49 Q 90 56 84 63" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'season / seasons': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Four grouped Season folders/boxes (1..4), each holding its own mini row of episodes */}
      {[
        { s: '1', x: 24, tab: '#22c55e', bg: '#dcfce7', active: false },
        { s: '2', x: 88, tab: '#eab308', bg: '#fef9c3', active: false },
        { s: '3', x: 152, tab: '#f97316', bg: '#ffedd5', active: true },
        { s: '4', x: 216, tab: '#3b82f6', bg: '#dbeafe', active: false },
      ].map((sea) => (
        <g key={sea.s} className={sea.active ? 'vv-box vv-anim-float' : undefined}>
          {/* Folder tab */}
          <path
            d={`M ${sea.x} 54 L ${sea.x} 42 Q ${sea.x} 36 ${sea.x + 6} 36 L ${sea.x + 28} 36 L ${sea.x + 34} 46 L ${sea.x + 58} 46 Q ${sea.x + 64} 46 ${sea.x + 64} 52 L ${sea.x + 64} 152 Q ${sea.x + 64} 158 ${sea.x + 58} 158 L ${sea.x + 6} 158 Q ${sea.x} 158 ${sea.x} 152 Z`}
            fill={sea.bg}
            stroke="#1e2f47"
            strokeWidth={sea.active ? '2.6' : '2'}
          />
          <circle cx={sea.x + 32} cy="72" r="14" fill={sea.tab} stroke="#1e2f47" strokeWidth="2" />
          <text x={sea.x + 32} y="77" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">{sea.s}</text>

          {/* Mini episode bars inside each season */}
          {[98, 112, 126, 140].map((ey) => (
            <g key={ey}>
              <polygon points={`${sea.x + 12},${ey} ${sea.x + 12},${ey + 7} ${sea.x + 18},${ey + 3.5}`} fill={sea.tab} />
              <rect x={sea.x + 22} y={ey + 1.5} width="30" height="4" rx="2" fill="#475569" opacity="0.65" />
            </g>
          ))}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Presenters and viewers
     ======================================================================== */

  'couch potato': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={128} cy={168} rx={94} ry={10} />

      {/* Glowing TV screen at right casting blue light */}
      <polygon points="256,52 178,76 178,150 256,144" fill="#93c5fd" opacity="0.28" className="vv-box vv-anim-dusk-fade" />
      <rect x="252" y="42" width="18" height="106" rx="5" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="254" y1="48" x2="254" y2="142" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="261" y1="148" x2="261" y2="168" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="248" y1="168" x2="274" y2="168" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />

      {/* Deep plush sofa */}
      <rect x="30" y="78" width="166" height="78" rx="18" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="20" y="102" width="28" height="56" rx="12" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="176" y="102" width="28" height="56" rx="12" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="44" y="126" width="136" height="30" rx="10" fill="#2dd4bf" stroke="#1e2f47" strokeWidth="2" />

      {/*Cute golden potato pillow beside slumped viewer (playful literal visual cue!) */}
      <ellipse cx="64" cy="108" rx="16" ry="21" transform="rotate(-18 64 108)" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="59" cy="102" r="1.5" fill="#78350f" />
      <circle cx="68" cy="112" r="1.5" fill="#78350f" />
      <circle cx="62" cy="117" r="1.5" fill="#78350f" />

      {/* Slumped, ultra-relaxed viewer sunk into couch with chip bowl & remote */}
      <ellipse cx="126" cy="116" rx="34" ry="20" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="96" cy="92" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Half-lidded sleepy/chill eyes */}
      <line x1="91" y1="90" x2="97" y2="90" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="101" y1="90" x2="107" y2="90" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 95 97 Q 100 100 104 97" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      {/* Lounging legs stretched out */}
      <path d="M 152 118 L 194 112" stroke="#3b82f6" strokeWidth="11" strokeLinecap="round" />
      {/* Big snack bowl balanced on belly */}
      <circle cx="126" cy="96" r="5" fill="#fde047" />
      <circle cx="133" cy="95" r="5" fill="#fde047" />
      <circle cx="120" cy="97" r="5" fill="#fde047" />
      <path d="M 112 98 A 15 13 0 0 0 142 98 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      {/* Hand pointing remote at TV */}
      <line x1="146" y1="104" x2="168" y2="96" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="166" y="90" width="14" height="7" rx="2" transform="rotate(-18 166 90)" fill="#1e293b" />
    </VocabSvgCanvas>
  ),

  'host': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      {/* Studio stage curtains, overhead spotlight & charismatic welcoming host */}
      <rect x="20" y="16" width="264" height="160" rx="16" fill="#1e1b4b" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="114,18 190,18 226,174 78,174" fill="#fef08a" opacity="0.22" className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 18px' }} />

      {/* Velvet stage curtains */}
      <path d="M 22 18 L 76 18 Q 62 96 48 174 L 22 174 Z" fill="#be123c" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 282 18 L 228 18 Q 242 96 256 174 L 282 174 Z" fill="#be123c" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="152" cy="162" rx="76" ry="10" fill="#4338ca" />

      {/* Charismatic host center-stage in sharp blazer */}
      <rect x="138" y="132" width="11" height="32" rx="4" fill="#1e293b" />
      <rect x="155" y="132" width="11" height="32" rx="4" fill="#1e293b" />
      <path d="M 128 88 L 176 88 L 172 136 L 132 136 Z" fill="#2563eb" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="146,88 158,88 152,110" fill="#ffffff" />
      {/* Bowtie */}
      <polygon points="146,88 152,92 146,96" fill="#ef4444" />
      <polygon points="158,88 152,92 158,96" fill="#ef4444" />

      {/* Smiling head */}
      <circle cx="152" cy="68" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 136 64 Q 152 46 168 64" fill="#451a03" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="146" cy="67" r="2" fill="#1e2f47" />
      <circle cx="158" cy="67" r="2" fill="#1e2f47" />
      <path d="M 145 74 Q 152 80 159 74" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Left arm holding handheld mic */}
      <path d="M 130 94 L 118 104 L 132 100" fill="none" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 130 94 L 118 104 L 132 100" fill="none" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="135" y1="98" x2="139" y2="86" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="140" cy="83" r="4.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="134" cy="99" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.7" />

      {/* Right arm extended wide in welcoming stage gesture */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '174px 92px' }}>
        <line x1="174" y1="92" x2="206" y2="76" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" />
        <line x1="174" y1="92" x2="206" y2="76" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
        <circle cx="209" cy="74" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      <StarFourPoint cx={102} cy={48} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={46} r={7} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'interview': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Studio two-shot interview with camera viewfinder brackets */}
      <rect x="22" y="18" width="260" height="156" rx="14" fill="#e2ecf9" stroke="#cbd5e1" strokeWidth="2.2" />
      <ViewfinderBrackets x={32} y={28} w={240} h={136} color="#285bcc" len={14} />
      <circle cx="52" cy="40" r="4.5" fill="#ef4444" className="vv-box vv-anim-heartbeat" />

      {/* Interviewer on left holding microphone toward guest */}
      <circle cx="96" cy="84" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 80 80 Q 96 62 112 80" fill="#1e293b" />
      <circle cx="102" cy="83" r="2" fill="#1e2f47" />
      <path d="M 72 162 Q 76 106 96 106 Q 116 106 120 162 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="112" y1="121" x2="144" y2="108" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
      <line x1="112" y1="121" x2="144" y2="108" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" />
      {/* Microphone extended toward interviewee */}
      <line x1="146" y1="108" x2="158" y2="94" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <circle cx="161" cy="90" r="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="145" cy="108" r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Interviewee on right responding */}
      <circle cx="208" cy="84" r="16" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 192 82 Q 208 62 224 84 Q 226 94 220 96" fill="#78350f" />
      <circle cx="202" cy="83" r="2" fill="#1e2f47" />
      <path d="M 198 90 Q 202 94 206 90" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 184 162 Q 188 106 208 106 Q 228 106 232 162 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Question bubble (?) and Answer bubble (!) */}
      <g className="vv-box vv-anim-float">
        <circle cx="126" cy="54" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="116,64 110,72 124,67" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <text x="126" y="60" textAnchor="middle" fill="#285bcc" fontSize="16" fontWeight="900">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="180" cy="54" r="14" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="190,64 196,72 182,67" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <text x="180" y="60" textAnchor="middle" fill="#d97706" fontSize="16" fontWeight="900">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'news anchor': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Multi-monitor newsroom backdrop */}
      <rect x="20" y="16" width="264" height="160" rx="16" fill="#0f1d3a" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="34" y="28" width="72" height="46" rx="6" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.8" />
      <circle cx="70" cy="51" r="14" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="198" y="28" width="72" height="46" rx="6" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.8" />
      <AnalogClockDial cx={220} cy={51} r={12} hourAngle={-60} minuteAngle={0} rimColor="#93c5fd" />
      <AnalogClockDial cx={250} cy={51} r={12} hourAngle={90} minuteAngle={0} rimColor="#fbbf24" />

      {/* Authoritative news anchor centered at curved main desk */}
      <circle cx="152" cy="68" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 136 64 Q 152 46 168 64" fill="#1e293b" />
      {/* Earpiece */}
      <path d="M 168 70 Q 172 78 166 84" fill="none" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="146" cy="67" r="2" fill="#1e2f47" />
      <circle cx="158" cy="67" r="2" fill="#1e2f47" />
      <line x1="147" y1="75" x2="157" y2="75" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Suit & tie */}
      <path d="M 122 122 Q 126 88 152 88 Q 178 88 182 122 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" />
      <polygon points="145,88 159,88 152,114" fill="#ffffff" />
      <polygon points="149,88 155,88 154,112 150,112" fill="#ef4444" />

      {/* Curved broadcast newsroom desk with subtle anchor crest mnemonic */}
      <path d="M 48 118 Q 152 106 256 118 L 264 166 L 40 166 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 52 128 Q 152 116 252 128 L 256 158 Q 152 146 48 158 Z" fill="#2563eb" />
      {/* Clean geometric anchor crest on desk front */}
      <circle cx="152" cy="133" r="3" fill="none" stroke="#fde047" strokeWidth="2" />
      <line x1="152" y1="136" x2="152" y2="148" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="146" y1="139" x2="158" y2="139" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
      <path d="M 144 143 A 8 7 0 0 0 160 143" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'newsreader': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Studio scene specifically highlighting reading script sheets + scrolling teleprompter */}
      <rect x="22" y="22" width="166" height="148" rx="14" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />

      {/* Newsreader looking attentively at teleprompter & holding script pages */}
      <circle cx="104" cy="70" r="16" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 88 68 Q 104 48 120 68 Q 122 78 117 80" fill="#451a03" />
      {/* Glasses */}
      <rect x="95" y="66" width="9" height="6" rx="2" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="107" y="66" width="9" height="6" rx="2" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="104" y1="69" x2="107" y2="69" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 76 126 Q 80 90 104 90 Q 128 90 132 126 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Desk with printed script sheets held in hands */}
      <rect x="40" y="124" width="132" height="36" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="82" y="108" width="44" height="24" rx="3" transform="rotate(-6 104 120)" fill="#fefce8" stroke="#1e2f47" strokeWidth="2" />
      <line x1="88" y1="115" x2="118" y2="113" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="89" y1="121" x2="114" y2="119" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />

      {/* Sightline dotted beam from eyes to scrolling teleprompter on right */}
      <line x1="122" y1="70" x2="202" y2="70" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 4" />

      {/* Teleprompter hood & scrolling script glass */}
      <line x1="240" y1="118" x2="226" y2="168" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <line x1="240" y1="118" x2="254" y2="168" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <rect x="204" y="40" width="72" height="68" rx="8" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="240" cy="32" r="4.5" fill="#ef4444" className="vv-box vv-anim-heartbeat" />

      <defs>
        <clipPath id={`${uid}-prompter`}>
          <rect x="210" y="46" width="60" height="56" rx="4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-prompter)`}>
        <g className="vv-box vv-anim-slide-up">
          {[50, 60, 70, 80, 90, 100].map((ly, idx) => (
            <rect
              key={ly}
              x="216"
              y={ly}
              width={idx % 2 === 0 ? '48' : '38'}
              height="4.5"
              rx="2.2"
              fill={idx === 2 ? '#fde047' : '#e2e8f0'}
            />
          ))}
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'presenter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Large studio display wall screen on right */}
      <rect x="116" y="24" width="160" height="106" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="124" y="32" width="144" height="90" rx="7" fill="#dbeafe" />
      <SunWithRays cx={162} cy={60} r={13} rayLen={5} />
      <path d="M 204 64 Q 210 54 222 58 Q 232 52 240 60 Q 248 60 248 68 L 200 68 Z" fill="#ffffff" />
      {/* Studio chart trend line */}
      <polyline points="140,106 172,92 204,98 248,78" fill="none" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="172" cy="92" r="4" fill="#285bcc" />
      <circle cx="248" cy="78" r="4.5" fill="#ef4444" />

      {/* Standing presenter on left gesturing/pointing to the screen */}
      <rect x="54" y="126" width="10" height="40" rx="4" fill="#1e293b" />
      <rect x="70" y="126" width="10" height="40" rx="4" fill="#1e293b" />
      <path d="M 46 84 L 88 84 L 84 130 L 50 130 Z" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Lapel mic */}
      <circle cx="72" cy="94" r="2.8" fill="#0f172a" />

      <circle cx="67" cy="64" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 52 60 Q 67 44 82 60" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="62" cy="63" r="2" fill="#1e2f47" />
      <circle cx="72" cy="63" r="2" fill="#1e2f47" />
      <path d="M 61 70 Q 67 75 73 70" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Pointing arm gesturing toward studio screen */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '86px 90px' }}>
        <line x1="86" y1="90" x2="132" y2="78" stroke="#7c3aed" strokeWidth="7" strokeLinecap="round" />
        <circle cx="136" cy="77" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'reporter': () => (
    <VocabSvgCanvas bg="#e2e8f0">
      {/* Outdoor field location: city skyline, falling rain, satellite news van & reporter with mic */}
      <rect x="30" y="34" width="44" height="110" fill="#94a3b8" />
      <rect x="80" y="52" width="38" height="92" fill="#cbd5e1" />
      <rect x="0" y="144" width="304" height="48" fill="#64748b" />

      {/* Weather rain lines */}
      <line x1="56" y1="24" x2="48" y2="42" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="146" y1="20" x2="138" y2="38" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="236" y1="26" x2="228" y2="44" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-3" />

      {/* Satellite broadcast van in background right */}
      <path d="M 218 82 A 16 16 0 0 1 240 66 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <line x1="228" y1="78" x2="228" y2="92" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 188 92 L 258 92 L 270 112 L 270 138 L 188 138 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="196" y="100" width="34" height="12" rx="2" fill="#2563eb" />
      <polygon points="240,98 255,98 264,112 240,112" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="206" cy="138" r="9" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="252" cy="138" r="9" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />

      {/* Field reporter in trench coat holding foam-windscreen microphone */}
      <rect x="108" y="138" width="10" height="32" rx="4" fill="#1e293b" />
      <rect x="124" y="138" width="10" height="32" rx="4" fill="#1e293b" />
      <path d="M 96 86 L 144 86 L 148 142 L 92 142 Z" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="112,86 128,86 120,104" fill="#fef3c7" />
      {/* Press lanyard badge */}
      <rect x="115" y="110" width="10" height="13" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />

      <circle cx="120" cy="66" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 105 64 Q 120 44 136 64" fill="#451a03" />
      <circle cx="115" cy="65" r="2" fill="#1e2f47" />
      <circle cx="125" cy="65" r="2" fill="#1e2f47" />
      <ellipse cx="120" cy="73" rx="3.5" ry="2.5" fill="#ef4444" />

      {/* Arm holding broadcast mic with red cube flag */}
      <path d="M 138 96 L 154 102 L 142 88" fill="none" stroke="#d97706" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="140" y1="92" x2="144" y2="76" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="139" y="76" width="9" height="8" rx="1.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" />
      <ellipse cx="145" cy="71" rx="5" ry="6" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Watching and controlling TV
     ======================================================================== */

  'catch-up TV': (uid) => (
    <VocabSvgCanvas bg="#eef2ff">
      <TvStandModern uid={uid} clipSuffix="catchup" x={44} y={20} w={216} h={126} bezel="#1e2f47" screenBg="#dbeafe">
        {/* Counterclockwise rewind arc around clock + play icon */}
        <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '152px 82px' }}>
          <path
            d="M 152 42 A 40 40 0 1 0 190 94"
            fill="none"
            stroke="#285bcc"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <polygon points="152,33 152,51 136,42" fill="#285bcc" />
        </g>

        {/* Central play + mini clock hands */}
        <circle cx="152" cy="82" r="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="146,72 146,92 164,82" fill="#16a34a" />

        {/* Missed-day calendar badges on left rewinding into today */}
        <g className="vv-box vv-anim-slide-left">
          <rect x="64" y="64" width="32" height="34" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <rect x="64" y="64" width="32" height="10" rx="4" fill="#ef4444" />
          <polyline points="84,82 76,86 84,90" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </TvStandModern>
    </VocabSvgCanvas>
  ),

  'change channel': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <TvStandModern uid={uid} clipSuffix="chgch" x={34} y={18} w={196} h={120} bezel="#1e2f47" screenBg="#0f172a">
        {/* Channel 1 sliding out left, Channel 2 sliding in from right */}
        <g className="vv-box vv-anim-slide-left">
          <rect x="42" y="26" width="88" height="104" rx="4" fill="#3b82f6" />
          <circle cx="86" cy="68" r="16" fill="#ffffff" opacity="0.9" />
          <text x="86" y="74" textAnchor="middle" fill="#1e3a8a" fontSize="18" fontWeight="900">1</text>
        </g>
        <g className="vv-box vv-anim-slide-left">
          <rect x="136" y="26" width="90" height="104" rx="4" fill="#f97316" />
          <circle cx="181" cy="68" r="16" fill="#ffffff" opacity="0.95" />
          <text x="181" y="74" textAnchor="middle" fill="#9a3412" fontSize="18" fontWeight="900">2</text>
        </g>
        <DirectionArrow x1={154} y1={108} x2={108} y2={108} color="#fde047" width={3.2} head={8} />
      </TvStandModern>

      {/* Remote control on right pressing Channel Up/Down rocker */}
      <rect x="244" y="62" width="42" height="108" rx="11" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="265" cy="78" r="5" fill="#ef4444" />
      <rect x="255" y="96" width="20" height="38" rx="9" fill="#2563eb" stroke="#fde047" strokeWidth="2.2" />
      <polyline points="260,108 265,102 270,108" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="260,122 265,128 270,122" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Connected sleeve & thumb pressing Channel Up button */}
      <circle cx="265" cy="106" r="11" fill="none" stroke="#fde047" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 310 132 L 282 114" stroke="#1e2f47" strokeWidth="19" strokeLinecap="round" />
      <path d="M 310 132 L 282 114" stroke="#2563eb" strokeWidth="14.5" strokeLinecap="round" />
      <path d="M 284 114 Q 274 108 268 106" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
      <path d="M 284 114 Q 274 108 268 106" fill="none" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'record': (uid) => (
    <VocabSvgCanvas bg="#fff1f2">
      {/* TV + DVR box actively recording */}
      <TvStandModern uid={uid} clipSuffix="rec" x={46} y={16} w={212} h={114} bezel="#1e2f47" screenBg="#dbeafe" stand={false}>
        <path d="M 53 102 Q 118 76 184 98 T 251 90 L 251 124 L 53 124 Z" fill="#4ade80" />
        {/* Pulsing red record symbol on screen */}
        <circle cx="152" cy="68" r="24" fill="#ef4444" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
        <circle cx="152" cy="68" r="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="152" cy="68" r="10" fill="#ef4444" className="vv-box vv-anim-heartbeat" />

        {/* Red tally dot in top-right corner */}
        <circle cx="236" cy="34" r="5" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
      </TvStandModern>

      {/* DVR recorder deck below TV with spinning storage reels */}
      <GroundShadow cx={152} cy={176} rx={86} ry={7} />
      <rect x="72" y="138" width="160" height="32" rx="8" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="92" cy="154" r="6" fill="#ef4444" stroke="#ffffff" strokeWidth="1.6" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '146px 154px' }}>
        <circle cx="146" cy="154" r="9" fill="#475569" stroke="#cbd5e1" strokeWidth="1.8" />
        <line x1="146" y1="145" x2="146" y2="163" stroke="#cbd5e1" strokeWidth="1.6" />
      </g>
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '176px 154px' }}>
        <circle cx="176" cy="154" r="9" fill="#475569" stroke="#cbd5e1" strokeWidth="1.8" />
        <line x1="176" y1="145" x2="176" y2="163" stroke="#cbd5e1" strokeWidth="1.6" />
      </g>
      <line x1="146" y1="145" x2="176" y2="145" stroke="#cbd5e1" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'turn off': (uid) => (
    <VocabSvgCanvas bg="#e2e8f0">
      {/* Powered-down dark TV screen with collapsing CRT white flash line & red power standby icon */}
      <TvStandModern uid={uid} clipSuffix="off" x={36} y={20} w={196} h={122} bezel="#0f172a" screenBg="#090d16">
        {/* Horizontal collapsing power-off flash line */}
        <line x1="68" y1="81" x2="200" y2="81" stroke="#94a3b8" strokeWidth="2" opacity="0.55" />
        <circle cx="134" cy="81" r="24" fill="#1e293b" stroke="#ef4444" strokeWidth="2.6" />
        {/* Universal power standby symbol in red */}
        <path d="M 126 73 A 11 11 0 1 0 142 73" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <line x1="134" y1="68" x2="134" y2="80" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      </TvStandModern>

      {/* Remote pressing red OFF button + downward indicator arrow */}
      <DirectionArrow x1={264} y1={34} x2={264} y2={64} color="#ef4444" width={3.2} head={8} className="vv-box vv-anim-slide-down" />
      <rect x="242" y="72" width="44" height="98" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="264" cy="92" r="9" fill="#ef4444" stroke="#fecaca" strokeWidth="2.2" />
      <path d="M 260 89 A 5 5 0 1 0 268 89" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="264" y1="86" x2="264" y2="92" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      {/* Connected sleeve & thumb pressing red OFF button */}
      <circle cx="264" cy="92" r="12" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 310 124 L 282 103" stroke="#1e2f47" strokeWidth="19" strokeLinecap="round" />
      <path d="M 310 124 L 282 103" stroke="#3b82f6" strokeWidth="14.5" strokeLinecap="round" />
      <path d="M 284 103 Q 275 97 268 94" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
      <path d="M 284 103 Q 275 97 268 94" fill="none" stroke="#fbd3b4" strokeWidth="8.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'turn on': (uid) => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Radiant outer glow behind freshly powered-on TV */}
      <ellipse cx="134" cy="81" rx="112" ry="68" fill="#fde047" opacity="0.28" className="vv-box vv-anim-dawn-glow" />

      <TvStandModern uid={uid} clipSuffix="on" x={36} y={20} w={196} h={122} bezel="#1e2f47" screenBg="#bae6fd">
        {/* Bright illuminated screen bursting to life with green power symbol */}
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '134px 81px' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <line
                key={deg}
                x1={(134 + Math.cos(rad) * 30).toFixed(1)}
                y1={(81 + Math.sin(rad) * 30).toFixed(1)}
                x2={(134 + Math.cos(rad) * 44).toFixed(1)}
                y2={(81 + Math.sin(rad) * 44).toFixed(1)}
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )
          })}
        </g>
        <circle cx="134" cy="81" r="24" fill="#ffffff" stroke="#16a34a" strokeWidth="2.8" />
        <path d="M 126 73 A 11 11 0 1 0 142 73" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <line x1="134" y1="68" x2="134" y2="80" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      </TvStandModern>

      {/* Remote pressing green ON button + upward activation arrow */}
      <DirectionArrow x1={264} y1={64} x2={264} y2={34} color="#16a34a" width={3.2} head={8} className="vv-box vv-anim-slide-up" />
      <rect x="242" y="72" width="44" height="98" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="264" cy="92" r="9" fill="#22c55e" stroke="#bbf7d0" strokeWidth="2.2" />
      <path d="M 260 89 A 5 5 0 1 0 268 89" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="264" y1="86" x2="264" y2="92" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      {/* Connected sleeve & thumb pressing green ON button */}
      <circle cx="264" cy="92" r="12" fill="none" stroke="#22c55e" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 310 124 L 282 103" stroke="#1e2f47" strokeWidth="19" strokeLinecap="round" />
      <path d="M 310 124 L 282 103" stroke="#3b82f6" strokeWidth="14.5" strokeLinecap="round" />
      <path d="M 284 103 Q 275 97 268 94" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
      <path d="M 284 103 Q 275 97 268 94" fill="none" stroke="#fbd3b4" strokeWidth="8.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'turn up the volume': (uid) => (
    <VocabSvgCanvas bg="#f0f9ff">
      <TvStandModern uid={uid} clipSuffix="volup" x={32} y={20} w={196} h={122} bezel="#1e2f47" screenBg="#0f172a">
        {/* Speaker blasting booming concentric waves */}
        <polygon points="52,74 62,74 74,62 74,100 62,88 52,88" fill="#ffffff" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
        <g className="vv-box vv-anim-pulse-ring" stroke="#4ade80" strokeWidth="2.6" strokeLinecap="round">
          <path d="M 81 72 A 13 13 0 0 1 81 90" />
          <path d="M 88 66 A 21 21 0 0 1 88 96" />
        </g>

        {/* Rising stair-step volume bars surging all the way up */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const bh = 18 + i * 9
          const col = i >= 5 ? '#f59e0b' : i >= 3 ? '#22c55e' : '#38bdf8'
          return (
            <rect
              key={i}
              x={106 + i * 14}
              y={114 - bh}
              width="10"
              height={bh}
              rx="2.5"
              fill={col}
              className="vv-box vv-anim-grow"
            />
          )
        })}

        {/* Bold + badge inside top-left of volume rise */}
        <circle cx="122" cy="48" r="12" fill="#22c55e" />
        <text x="122" y="53" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900">+</text>
      </TvStandModern>

      {/* Upward boost arrow + remote pressing + volume rocker */}
      <DirectionArrow x1={264} y1={62} x2={264} y2={28} color="#285bcc" width={3.4} head={8} className="vv-box vv-anim-slide-up" />
      <rect x="242" y="68" width="44" height="102" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <rect x="254" y="88" width="20" height="42" rx="10" fill="#22c55e" stroke="#fde047" strokeWidth="2.2" />
      <text x="264" y="104" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">+</text>
      <text x="264" y="123" textAnchor="middle" fill="#dcfce7" fontSize="14" fontWeight="900">-</text>
      {/* Connected sleeve & thumb pressing Volume + button */}
      <circle cx="264" cy="98" r="11" fill="none" stroke="#22c55e" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 310 128 L 282 107" stroke="#1e2f47" strokeWidth="19" strokeLinecap="round" />
      <path d="M 310 128 L 282 107" stroke="#2563eb" strokeWidth="14.5" strokeLinecap="round" />
      <path d="M 284 107 Q 275 101 268 99" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
      <path d="M 284 107 Q 275 101 268 99" fill="none" stroke="#fbd3b4" strokeWidth="8.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
