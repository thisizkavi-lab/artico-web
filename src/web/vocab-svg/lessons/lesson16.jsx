import React from 'react'
import Accessories16Context from './Accessories16Context'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 16: Accessories and beauty products (57 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Bags and personal items (9 terms)
     ======================================================================== */

  'accessories': (uid) => (
    <VocabSvgCanvas bg="#f5f8fd">
      <defs>
        <linearGradient id={`${uid}-tray`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#edf3fc" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Curated flat-lay display tray */}
      <rect x="34" y="24" width="236" height="142" rx="20" fill={`url(#${uid}-tray)`} {...ST} />
      <rect x="42" y="32" width="220" height="126" rx="14" fill="none" stroke="#dbeafe" strokeWidth="1.6" />

      {/* Mini quilted clutch bag (top-left) */}
      <path d="M 68 54 Q 88 38 108 54" fill="none" stroke="#d97706" strokeWidth="2.2" />
      <rect x="56" y="54" width="64" height="44" rx="8" fill="#ec4899" {...ST} />
      <path d="M 56 62 L 88 78 L 120 62" fill="#f472b6" {...ST_THIN} />
      <circle cx="88" cy="76" r="4" fill="#fbbf24" {...ST_THIN} />

      {/* Folded silk neckerchief (bottom-left) */}
      <path d="M 58 114 L 96 108 L 120 132 L 78 146 Z" fill="#38bdf8" {...ST} />
      <path d="M 65 118 L 94 114 L 112 131 L 81 141 Z" fill="none" stroke="#e0f2fe" strokeWidth="1.6" />

      {/* Cat-eye sunglasses (top-right) */}
      <g transform="translate(142, 46)">
        <path d="M 4 14 Q 20 4 40 12 Q 38 28 22 28 Q 6 28 4 14 Z" fill="#1e293b" {...ST} />
        <path d="M 54 12 Q 74 4 90 14 Q 88 28 72 28 Q 56 28 54 12 Z" fill="#1e293b" {...ST} />
        <path d="M 40 14 Q 47 10 54 14" fill="none" {...ST} />
        <line x1="12" y1="14" x2="22" y2="22" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="62" y1="14" x2="72" y2="22" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Gold watch (bottom-center) */}
      <rect x="145" y="92" width="14" height="56" rx="4" fill="#92400e" {...ST_THIN} />
      <circle cx="152" cy="120" r="15" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
      <circle cx="152" cy="120" r="15" fill="none" {...ST_THIN} />
      <path d="M 152 112 L 152 120 L 158 123" fill="none" {...ST_THIN} />

      {/* Pearl & gem bracelet (bottom-right) */}
      <circle cx="216" cy="120" r="21" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180
        const px = 216 + Math.cos(rad) * 21
        const py = 120 + Math.sin(rad) * 21
        return <circle key={deg} cx={px.toFixed(1)} cy={py.toFixed(1)} r="4.2" fill="#fffbeb" {...ST_THIN} />
      })}
      <polygon points="216,136 222,144 216,151 210,144" fill="#7c3aed" {...ST_THIN} />

      <StarFourPoint cx={132} cy={46} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={246} cy={92} r={5.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'backpack': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-pack`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={169} rx={64} ry={9} />
      {/* Top webbing haul handle */}
      <path d="M 136 34 C 136 16 168 16 168 34" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
      {/* Left & right padded shoulder straps */}
      <path d="M 110 52 C 82 58 78 124 104 146" fill="none" stroke="#334155" strokeWidth="13" strokeLinecap="round" />
      <path d="M 110 52 C 82 58 78 124 104 146" fill="none" {...ST} />
      <path d="M 194 52 C 222 58 226 124 200 146" fill="none" stroke="#334155" strokeWidth="13" strokeLinecap="round" />
      <path d="M 194 52 C 222 58 226 124 200 146" fill="none" {...ST} />
      {/* Side mesh bottle pockets */}
      <path d="M 96 106 L 104 102 L 104 148 L 96 144 Q 90 126 96 106 Z" fill="#64748b" {...ST} />
      <path d="M 208 106 L 200 102 L 200 148 L 208 144 Q 214 126 208 106 Z" fill="#64748b" {...ST} />
      {/* Main domed body */}
      <path
        d="M 102 82 C 102 42 122 30 152 30 C 182 30 202 42 202 82 L 202 146 C 202 156 194 162 184 162 L 120 162 C 110 162 102 156 102 146 Z"
        fill={`url(#${uid}-pack)`}
        {...ST}
      />
      {/* Reinforced suede bottom trim */}
      <path d="M 102 142 L 202 142 L 202 146 C 202 156 194 162 184 162 L 120 162 C 110 162 102 156 102 146 Z" fill="#b45309" {...ST} />
      {/* Main arched zipper track + twin pulls */}
      <path d="M 108 86 C 108 50 126 42 152 42 C 178 42 196 50 196 86" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="4 3" />
      <rect x="142" y="39" width="7" height="12" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      <rect x="155" y="39" width="7" height="12" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      {/* Front zip pouch */}
      <rect x="114" y="92" width="76" height="50" rx="10" fill="#60a5fa" {...ST} />
      <line x1="120" y1="106" x2="184" y2="106" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="166" y="104" width="6" height="11" rx="2" fill="#fbbf24" {...ST_THIN} />
      {/* Diamond lash tab */}
      <g transform="translate(152, 68) rotate(45)">
        <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#d97706" {...ST_THIN} />
        <line x1="-3" y1="-4" x2="-3" y2="4" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="3" y1="-4" x2="3" y2="4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Specular highlight */}
      <path d="M 116 58 Q 124 46 136 45" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
    </VocabSvgCanvas>
  ),

  'briefcase': (uid) => (
    <VocabSvgCanvas bg="#f5f7fb">
      <defs>
        <linearGradient id={`${uid}-leather`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={165} rx={88} ry={8} />
      {/* Brass D-rings and structured top handle */}
      <rect x="122" y="42" width="10" height="8" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="172" y="42" width="10" height="8" rx="2" fill="#fbbf24" {...ST_THIN} />
      <path d="M 127 43 L 127 32 C 127 25 133 22 142 22 L 162 22 C 171 22 177 25 177 32 L 177 43" fill="none" stroke="#78350f" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 127 43 L 127 32 C 127 25 133 22 142 22 L 162 22 C 171 22 177 25 177 32 L 177 43" fill="none" {...ST_THIN} />
      {/* Rectangular hard-sided body */}
      <rect x="64" y="48" width="176" height="110" rx="10" fill={`url(#${uid}-leather)`} {...ST} />
      {/* Perimeter saddle stitching */}
      <rect x="71" y="55" width="162" height="96" rx="6" fill="none" stroke="#fcd34d" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.7" />
      {/* Reinforced corner brass guards */}
      <path d="M 64 64 L 64 56 Q 64 48 72 48 L 80 48" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <path d="M 240 64 L 240 56 Q 240 48 232 48 L 224 48" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <path d="M 64 142 L 64 150 Q 64 158 72 158 L 80 158" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <path d="M 240 142 L 240 150 Q 240 158 232 158 L 224 158" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      {/* Top lid overlap & seam */}
      <path d="M 64 86 L 240 86" {...ST} />
      <path d="M 66 83 L 238 83" stroke="#d97706" strokeWidth="2" />
      {/* Twin brass combination latches */}
      {[104, 200].map((cx) => (
        <g key={cx}>
          <rect x={cx - 11} y="76" width="22" height="24" rx="4" fill="#fbbf24" {...ST} />
          <rect x={cx - 6} y="82" width="12" height="6" rx="1.5" fill="#78350f" />
          <circle cx={cx} cy="94" r="2.2" fill="#1e2f47" />
        </g>
      ))}
      {/* Center nameplate */}
      <rect x="138" y="80" width="28" height="12" rx="2.5" fill="#fde68a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'handbag': (uid) => (
    <VocabSvgCanvas bg="#fdf4f7">
      <defs>
        <linearGradient id={`${uid}-bag`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#be185d" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={167} rx={78} ry={8} />
      {/* Back rolled handle */}
      <path d="M 122 68 C 122 24 182 24 182 68" fill="none" stroke="#9d174d" strokeWidth="6" strokeLinecap="round" />
      {/* Structured trapezoid leather tote body */}
      <path d="M 86 68 L 218 68 L 230 154 C 230 159 225 162 219 162 L 85 162 C 79 162 74 159 74 154 Z" fill={`url(#${uid}-bag)`} {...ST} />
      {/* Side gusset seams */}
      <line x1="104" y1="68" x2="98" y2="162" stroke="#831843" strokeWidth="1.8" opacity="0.6" />
      <line x1="200" y1="68" x2="206" y2="162" stroke="#831843" strokeWidth="1.8" opacity="0.6" />
      {/* Envelope top flap */}
      <path d="M 86 68 L 218 68 L 206 102 C 202 108 194 111 184 111 L 120 111 C 110 111 102 108 98 102 Z" fill="#f472b6" {...ST} />
      {/* Front rolled handle + gold anchor rings */}
      <circle cx="118" cy="74" r="5.5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="186" cy="74" r="5.5" fill="#fbbf24" {...ST_THIN} />
      <path d="M 118 72 C 118 28 186 28 186 72" fill="none" stroke="#be185d" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 118 72 C 118 28 186 28 186 72" fill="none" {...ST_THIN} />
      {/* Gold turn-lock hardware */}
      <rect x="142" y="102" width="20" height="18" rx="4" fill="#fbbf24" {...ST} />
      <ellipse cx="152" cy="111" rx="5" ry="3" fill="#fffbeb" {...ST_THIN} />
      {/* Hanging leather luggage charm */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '186px 76px' }}>
        <line x1="186" y1="76" x2="196" y2="100" stroke="#fbbf24" strokeWidth="2.2" />
        <path d="M 190 98 L 204 98 L 207 118 L 187 118 Z" fill="#fde047" {...ST_THIN} />
      </g>
      <path d="M 94 122 L 90 150" stroke="#fbcfe8" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
    </VocabSvgCanvas>
  ),

  'handkerchief': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={76} ry={8} />
      <g className="vv-box vv-anim-float">
        {/* Bottom fabric layer */}
        <path
          d="M 76 48 Q 152 42 224 54 Q 232 104 218 152 Q 148 158 72 146 Q 66 98 76 48 Z"
          fill="#ffffff"
          {...ST}
        />
        {/* Woven sky-blue plaid border bands */}
        <path
          d="M 85 57 Q 152 52 214 62 Q 220 104 209 142 Q 148 148 81 137 Q 76 98 85 57 Z"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.4"
        />
        <path
          d="M 91 63 Q 152 58 208 67 Q 213 104 203 136 Q 148 141 87 131 Q 83 98 91 63 Z"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="1.6"
          strokeDasharray="5 3"
        />
        {/* Soft diagonal fabric crease lines */}
        <path d="M 96 72 Q 138 96 172 126" fill="none" stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 122 66 Q 154 88 186 108" fill="none" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
        {/* Gracefully folded-over top corner flap */}
        <path
          d="M 156 49 Q 224 54 224 54 Q 228 86 222 114 Q 186 98 158 104 Q 162 76 156 49 Z"
          fill="#eaf3ff"
          {...ST}
        />
        <path d="M 164 94 Q 190 90 214 101" fill="none" stroke="#3b82f6" strokeWidth="2" />
        {/* Tiny embroidered blue flower motif in bottom-left corner */}
        <circle cx="104" cy="122" r="4" fill="#60a5fa" />
        <circle cx="104" cy="115" r="3" fill="#93c5fd" />
        <circle cx="111" cy="122" r="3" fill="#93c5fd" />
        <circle cx="104" cy="129" r="3" fill="#93c5fd" />
        <circle cx="97" cy="122" r="3" fill="#93c5fd" />
        <circle cx="104" cy="122" r="2" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  'purse': (uid) => (
    <VocabSvgCanvas bg="#faf5ff">
      <defs>
        <linearGradient id={`${uid}-purse`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <clipPath id={`${uid}-pouch`}>
          <path d="M 98 76 L 206 76 C 226 98 228 140 202 156 C 184 164 120 164 102 156 C 76 140 78 98 98 76 Z" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />
      {/* Delicate gold chain strap looping to the right */}
      <path
        d="M 98 72 C 88 32 224 26 232 98 C 236 128 222 146 208 144"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      {/* Plump kiss-lock pouch body */}
      <path
        d="M 98 76 L 206 76 C 226 98 228 140 202 156 C 184 164 120 164 102 156 C 76 140 78 98 98 76 Z"
        fill={`url(#${uid}-purse)`}
        {...ST}
      />
      {/* Quilted diamond stitching clipped inside pouch */}
      <g clipPath={`url(#${uid}-pouch)`} opacity="0.42">
        {[-60, -30, 0, 30, 60, 90].map((off) => (
          <g key={off}>
            <line x1={80 + off} y1="74" x2={160 + off} y2="166" stroke="#f3e8ff" strokeWidth="1.5" />
            <line x1={224 - off} y1="74" x2={144 - off} y2="166" stroke="#f3e8ff" strokeWidth="1.5" />
          </g>
        ))}
      </g>
      {/* Re-stroke clean pouch outline */}
      <path
        d="M 98 76 L 206 76 C 226 98 228 140 202 156 C 184 164 120 164 102 156 C 76 140 78 98 98 76 Z"
        fill="none"
        {...ST}
      />
      {/* Rigid arched gold kiss-lock clasp frame */}
      <path d="M 94 78 L 106 62 L 198 62 L 210 78 Z" fill="#fbbf24" {...ST} />
      <line x1="102" y1="70" x2="202" y2="70" stroke="#fef3c7" strokeWidth="1.8" />
      {/* Signature twin kissing ball clasps at top center */}
      <line x1="145" y1="62" x2="142" y2="51" {...ST} />
      <line x1="159" y1="62" x2="162" y2="51" {...ST} />
      <circle cx="144" cy="49" r="6.5" fill="#fbbf24" {...ST} />
      <circle cx="160" cy="49" r="6.5" fill="#fbbf24" {...ST} />
      <circle cx="142" cy="47" r="2" fill="#ffffff" />
      <circle cx="158" cy="47" r="2" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'rucksack': () => (
    <VocabSvgCanvas bg="#f3f8f5">
      <GroundShadow cx={152} cy={170} rx={72} ry={9} />
      {/* Rolled foam sleeping mat strapped across top */}
      <rect x="106" y="20" width="92" height="20" rx="10" fill="#f97316" {...ST} />
      <ellipse cx="114" cy="30" rx="6" ry="9" fill="#fed7aa" {...ST_THIN} />
      <circle cx="114" cy="30" r="3" fill="#ea580c" />
      <rect x="130" y="19" width="8" height="22" rx="2" fill="#78350f" {...ST_THIN} />
      <rect x="166" y="19" width="8" height="22" rx="2" fill="#78350f" {...ST_THIN} />

      {/* Bulky side expedition pockets */}
      <rect x="78" y="88" width="24" height="54" rx="8" fill="#166534" {...ST} />
      <path d="M 78 102 L 102 102" {...ST_THIN} />
      <rect x="202" y="88" width="24" height="54" rx="8" fill="#166534" {...ST} />
      <path d="M 202 102 L 226 102" {...ST_THIN} />

      {/* Tall canvas mountaineering pack body */}
      <rect x="98" y="42" width="108" height="122" rx="14" fill="#15803d" {...ST} />
      {/* Reinforced tan leather bottom */}
      <path d="M 98 142 L 206 142 L 206 150 C 206 158 200 164 192 164 L 112 164 C 104 164 98 158 98 150 Z" fill="#92400e" {...ST} />
      {/* Drawstring cinch collar visible under top flap */}
      <line x1="112" y1="84" x2="192" y2="84" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="5 4" />

      {/* Buckled top storm flap */}
      <path d="M 96 48 C 96 38 106 36 152 36 C 198 36 208 38 208 48 L 204 82 C 202 90 192 94 152 94 C 112 94 102 90 100 82 Z" fill="#22c55e" {...ST} />

      {/* Twin vertical brown leather straps & brass buckles */}
      {[124, 180].map((sx) => (
        <g key={sx}>
          <rect x={sx - 6} y="56" width="12" height="94" rx="3" fill="#92400e" {...ST_THIN} />
          <rect x={sx - 9} y="96" width="18" height="14" rx="3" fill="#fbbf24" {...ST_THIN} />
          <line x1={sx} y1="98" x2={sx} y2="108" {...ST_THIN} />
        </g>
      ))}
      {/* Front compass patch */}
      <circle cx="152" cy="122" r="11" fill="#fef3c7" {...ST_THIN} />
      <polygon points="152,114 155,122 152,130 149,122" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'umbrella': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={173} rx={62} ry={7} />
      {/* Falling diagonal raindrops above & beside canopy */}
      <g>
        <line x1="68" y1="24" x2="60" y2="40" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain" />
        <line x1="118" y1="16" x2="110" y2="32" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-2" />
        <line x1="198" y1="18" x2="190" y2="34" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-3" />
        <line x1="244" y1="28" x2="236" y2="44" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain" />
      </g>

      {/* Tilted umbrella group */}
      <g transform="rotate(-10 152 98)">
        {/* Top metal ferrule spike */}
        <path d="M 149 34 L 152 18 L 155 34 Z" fill="#94a3b8" {...ST_THIN} />
        {/* Central steel shaft + wooden J-hook handle */}
        <line x1="152" y1="88" x2="152" y2="146" stroke="#334155" strokeWidth="4.2" strokeLinecap="round" />
        <path
          d="M 152 144 L 152 156 A 12 12 0 0 1 128 156 L 128 150"
          fill="none"
          stroke="#b45309"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M 152 144 L 152 156 A 12 12 0 0 1 128 156 L 128 150"
          fill="none"
          {...ST_THIN}
        />

        {/* Scalloped 4-ribbed blue & sky canopy */}
        <path
          d="M 64 94 C 68 48 108 32 152 32 C 196 32 236 48 240 94 Q 218 82 196 94 Q 174 82 152 94 Q 130 82 108 94 Q 86 82 64 94 Z"
          fill="#2563eb"
          {...ST}
        />
        {/* Alternating center rib panels */}
        <path
          d="M 108 94 C 114 54 132 32 152 32 C 172 32 190 54 196 94 Q 174 82 152 94 Q 130 82 108 94 Z"
          fill="#60a5fa"
          {...ST}
        />
        <line x1="152" y1="32" x2="152" y2="94" {...ST} />
        {/* Rib tips */}
        {[64, 108, 152, 196, 240].map((rx) => (
          <circle key={rx} cx={rx} cy="94" r="2.6" fill="#f8fafc" {...ST_THIN} />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'wallet': () => (
    <VocabSvgCanvas bg="#f8f6f2">
      <GroundShadow cx={152} cy={164} rx={84} ry={8} />
      {/* Back leather fold of open bi-fold wallet */}
      <rect x="66" y="48" width="164" height="98" rx="10" fill="#5c2808" {...ST} />

      {/* Crisp green banknotes peeking out from top billfold */}
      <g transform="rotate(-5 148 56)">
        <rect x="86" y="30" width="118" height="44" rx="4" fill="#4ade80" {...ST_THIN} />
        <rect x="94" y="24" width="118" height="44" rx="4" fill="#22c55e" {...ST} />
        <rect x="101" y="30" width="104" height="32" rx="3" fill="none" stroke="#dcfce7" strokeWidth="1.6" />
        <circle cx="153" cy="46" r="11" fill="#dcfce7" />
        <text x="153" y="51" textAnchor="middle" fill="#15803d" fontSize="15" fontWeight="800">$</text>
      </g>

      {/* Front leather bi-fold body */}
      <rect x="74" y="60" width="168" height="100" rx="11" fill="#92400e" {...ST} />
      <rect x="81" y="67" width="154" height="86" rx="7" fill="none" stroke="#fcd34d" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.72" />
      {/* Center fold crease */}
      <line x1="156" y1="60" x2="156" y2="160" stroke="#451a03" strokeWidth="2.4" />

      {/* Left side card slots with colored cards peeking out */}
      <rect x="86" y="76" width="58" height="18" rx="3" fill="#3b82f6" {...ST_THIN} />
      <rect x="86" y="92" width="58" height="18" rx="3" fill="#fbbf24" {...ST_THIN} />
      <path d="M 82 90 L 148 90 L 148 148 L 82 148 Z" fill="#b45309" {...ST_THIN} />
      <path d="M 82 108 L 148 108" {...ST_THIN} />
      <path d="M 82 126 L 148 126" {...ST_THIN} />

      {/* Right side snap coin pocket */}
      <rect x="166" y="76" width="62" height="72" rx="6" fill="#b45309" {...ST_THIN} />
      <path d="M 166 76 L 228 76 L 220 108 L 174 108 Z" fill="#d97706" {...ST_THIN} />
      <circle cx="197" cy="98" r="4.5" fill="#fde047" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Jewelry and small accessories (13 terms)
     ======================================================================== */

  'badge': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={52} ry={7} />
      {/* Twin notched award/lapel ribbon tails */}
      <path d="M 134 114 L 118 164 L 132 154 L 144 166 L 150 118 Z" fill="#dc2626" {...ST} />
      <path d="M 170 114 L 186 164 L 172 154 L 160 166 L 154 118 Z" fill="#ef4444" {...ST} />

      {/* Scalloped outer rosette rim */}
      <g>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          const cx = 152 + Math.cos(a) * 44
          const cy = 80 + Math.sin(a) * 44
          return <circle key={i} cx={cx.toFixed(1)} cy={cy.toFixed(1)} r="12" fill="#2563eb" {...ST_THIN} />
        })}
      </g>
      {/* Enamel roundel discs */}
      <circle cx="152" cy="80" r="42" fill="#3b82f6" {...ST} />
      <circle cx="152" cy="80" r="32" fill="#ffffff" {...ST} />
      <circle cx="152" cy="80" r="26" fill="none" stroke="#93c5fd" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Central golden 5-point emblem star */}
      <polygon
        points="152,58 158,72 173,73 161,83 165,98 152,90 139,98 143,83 131,73 146,72"
        fill="#fbbf24"
        {...ST_THIN}
      />
      {/* Diagonal enamel glass sheen + sparkle */}
      <path d="M 128 62 Q 140 50 156 50" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <StarFourPoint cx={196} cy={44} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'belt': () => (
    <VocabSvgCanvas bg="#f7f5f2">
      <GroundShadow cx={152} cy={156} rx={104} ry={9} />
      {/* Back coiled inner loop of leather belt */}
      <ellipse cx="152" cy="86" rx="88" ry="26" fill="none" stroke="#5c2808" strokeWidth="22" />
      <ellipse cx="152" cy="86" rx="99" ry="37" fill="none" {...ST} />
      <ellipse cx="152" cy="86" rx="77" ry="15" fill="none" {...ST} />

      {/* Front leather belt strap crossing horizontally */}
      <path
        d="M 54 90 C 54 112 96 122 146 122 L 246 122 L 262 110 L 246 98 L 146 98 C 102 98 68 92 54 78 Z"
        fill="#92400e"
        {...ST}
      />
      {/* Top & bottom stitch lines on front strap */}
      <line x1="116" y1="103" x2="244" y2="103" stroke="#fcd34d" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.7" />
      <line x1="116" y1="117" x2="244" y2="117" stroke="#fcd34d" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.7" />

      {/* Punched adjustment holes along tapered right end */}
      {[184, 198, 212, 226, 240].map((hx) => (
        <circle key={hx} cx={hx} cy="110" r="3" fill="#1e2f47" />
      ))}

      {/* Leather keeper loop + polished silver frame buckle */}
      <rect x="114" y="95" width="11" height="30" rx="3" fill="#78350f" {...ST} />
      <rect x="132" y="92" width="32" height="36" rx="7" fill="none" stroke="#e2e8f0" strokeWidth="8" />
      <rect x="128" y="88" width="40" height="44" rx="9" fill="none" {...ST} />
      <rect x="136" y="96" width="24" height="28" rx="4" fill="none" {...ST_THIN} />
      {/* Buckle prong locked in hole */}
      <line x1="162" y1="110" x2="140" y2="110" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="162" y1="110" x2="140" y2="110" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'bow tie': (uid) => (
    <VocabSvgCanvas bg="#f4f7fc">
      <defs>
        <linearGradient id={`${uid}-silk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={162} rx={78} ry={7} />
      {/* Subtle crisp white tuxedo shirt collar silhouette for context */}
      <path d="M 74 44 L 152 96 L 106 140 L 58 84 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 230 44 L 152 96 L 198 140 L 246 84 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 104 94 L 200 94" stroke="#94a3b8" strokeWidth="6" />

      {/* Left butterfly wing */}
      <path
        d="M 142 84 C 118 64 84 52 72 62 C 62 72 62 120 72 130 C 84 140 118 128 142 108 Z"
        fill={`url(#${uid}-silk)`}
        {...ST}
      />
      {/* Right butterfly wing */}
      <path
        d="M 162 84 C 186 64 220 52 232 62 C 242 72 242 120 232 130 C 220 140 186 128 162 108 Z"
        fill={`url(#${uid}-silk)`}
        {...ST}
      />
      {/* Silk pinch pleat dimples */}
      <path d="M 138 90 Q 112 82 94 84" fill="none" stroke="#7f1d1d" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 138 102 Q 112 110 94 108" fill="none" stroke="#7f1d1d" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 166 90 Q 192 82 210 84" fill="none" stroke="#7f1d1d" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 166 102 Q 192 110 210 108" fill="none" stroke="#7f1d1d" strokeWidth="2.2" strokeLinecap="round" />
      {/* Subtle silk highlights */}
      <path d="M 80 72 Q 100 68 118 76" fill="none" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      <path d="M 224 72 Q 204 68 186 76" fill="none" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />

      {/* Central pinched silk knot */}
      <rect x="138" y="78" width="28" height="36" rx="9" fill="#dc2626" {...ST} />
      <path d="M 144 84 Q 152 96 144 108" fill="none" stroke="#991b1b" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'bracelet': (uid) => (
    <VocabSvgCanvas bg="#fdf6f0">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={72} ry={8} />
      {/* 3D tilted golden bangle loop */}
      <ellipse cx="152" cy="88" rx="66" ry="42" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="10" />
      <ellipse cx="152" cy="88" rx="71" ry="47" fill="none" {...ST} />
      <ellipse cx="152" cy="88" rx="61" ry="37" fill="none" {...ST} />

      {/* Threaded turquoise, rose, and pearl beads around front & side arc */}
      {[
        [86, 88, '#14b8a6', 8],
        [102, 114, '#fffbeb', 7],
        [126, 126, '#f43f5e', 8],
        [178, 126, '#14b8a6', 8],
        [202, 114, '#fffbeb', 7],
        [218, 88, '#f43f5e', 8],
      ].map(([bx, by, col, r], idx) => (
        <g key={idx}>
          <circle cx={bx} cy={by} r={r} fill={col} {...ST} />
          <circle cx={bx - 2} cy={by - 2} r="2.2" fill="#ffffff" opacity="0.8" />
        </g>
      ))}

      {/* Dangling heart charm at bottom center */}
      <circle cx="152" cy="130" r="4.5" fill="#fbbf24" {...ST_THIN} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 132px' }}>
        <line x1="152" y1="132" x2="152" y2="140" {...ST_THIN} />
        <path
          d="M 152 162 C 136 151 137 137 146 137 C 150 137 152 141 152 143 C 152 141 154 137 158 137 C 167 137 168 151 152 162 Z"
          fill="#ec4899"
          {...ST}
        />
      </g>
      <StarFourPoint cx={152} cy={46} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'brooch': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={166} rx={68} ry={8} />
      {/* Horizontal hinged clasp pin visibly extending behind the filigree setting */}
      <line x1="66" y1="96" x2="238" y2="96" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <line x1="66" y1="96" x2="238" y2="96" {...ST_THIN} />
      <path d="M 228 90 C 242 90 242 102 230 102" fill="none" {...ST} />
      <circle cx="74" cy="96" r="5" fill="#cbd5e1" {...ST_THIN} />

      {/* Gold scrollwork filigree wings */}
      <path d="M 88 96 C 88 68 112 50 152 50 C 192 50 216 68 216 96 C 216 124 192 142 152 142 C 112 142 88 124 88 96 Z" fill="#fbbf24" {...ST} />
      {/* Scalloped pearl halo (10 pearls) */}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI * 2) / 10
        const px = 152 + Math.cos(a) * 48
        const py = 96 + Math.sin(a) * 34
        return <circle key={i} cx={px.toFixed(1)} cy={py.toFixed(1)} r="6.5" fill="#fffbeb" {...ST_THIN} />
      })}

      {/* Faceted oval amethyst center gemstone */}
      <ellipse cx="152" cy="96" rx="34" ry="24" fill="#9333ea" {...ST} />
      <polygon points="152,77 174,87 174,105 152,115 130,105 130,87" fill="#a855f7" {...ST_THIN} />
      <polygon points="152,83 166,90 166,102 152,109 138,102 138,90" fill="#d8b4fe" />
      {/* Dangling pearl drop at bottom */}
      <line x1="152" y1="142" x2="152" y2="150" {...ST_THIN} />
      <circle cx="152" cy="155" r="6" fill="#fffbeb" {...ST_THIN} />

      <StarFourPoint cx={166} cy={84} r={7} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'buckle': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      {/* Focal highlight halo behind the buckle */}
      <circle cx="152" cy="96" r="68" fill="#fef3c7" opacity="0.65" />
      <circle cx="152" cy="96" r="68" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="6 5" />

      {/* Muted leather strap segments entering left & right */}
      <rect x="24" y="68" width="128" height="56" rx="4" fill="#78350f" {...ST} />
      <rect x="148" y="72" width="132" height="48" rx="4" fill="#92400e" {...ST} />
      <line x1="30" y1="76" x2="272" y2="76" stroke="#fcd34d" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.55" />
      <line x1="30" y1="114" x2="272" y2="114" stroke="#fcd34d" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.55" />
      {[156, 196, 232].map((hx) => (
        <circle key={hx} cx={hx} cy="96" r="5" fill="#1e2f47" />
      ))}

      {/* Macro heavy beveled brass buckle frame */}
      <path
        d="M 102 44 L 194 44 C 204 44 212 52 212 62 L 212 130 C 212 140 204 148 194 148 L 102 148 C 92 148 84 140 84 130 L 84 62 C 84 52 92 44 102 44 Z M 112 62 L 112 130 L 188 130 L 188 62 Z"
        fill={`url(#${uid}-brass)`}
        fillRule="evenodd"
        {...ST}
      />
      {/* Central vertical roller bar */}
      <rect x="138" y="44" width="12" height="104" rx="4" fill="#f59e0b" {...ST} />
      {/* Heavy buckle prong locking into hole */}
      <path d="M 146 90 L 200 92 C 205 92 206 100 200 100 L 146 102 Z" fill="#fef08a" {...ST} />
      <circle cx="144" cy="96" r="7" fill="#fde047" {...ST} />

      <StarFourPoint cx={198} cy={56} r={8} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'cufflinks': () => (
    <VocabSvgCanvas bg="#f4f7fb">
      <GroundShadow cx={152} cy={166} rx={92} ry={8} />
      {/* Left: Crisp folded French shirt cuff corner with installed cufflink */}
      <path d="M 38 72 L 128 54 L 144 136 L 54 152 Z" fill="#ffffff" {...ST} />
      <path d="M 46 80 L 120 65 L 133 128 L 59 141 Z" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Installed octagonal sapphire-gold cufflink on cuff */}
      <g transform="translate(96, 102) rotate(-10)">
        <polygon points="-18,-10 -10,-18 10,-18 18,-10 18,10 10,18 -10,18 -18,10" fill="#fbbf24" {...ST} />
        <polygon points="-11,-6 -6,-11 6,-11 11,-6 11,6 6,11 -6,11 -11,6" fill="#1d4ed8" {...ST_THIN} />
        <line x1="-6" y1="-4" x2="2" y2="4" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Right: Standalone cufflink in 3/4 view showing T-bar post & whale-tail toggle */}
      <g transform="translate(208, 94)">
        {/* Hinged T-bar toggle post behind */}
        <path d="M -8 6 L 26 24" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
        <path d="M -8 6 L 26 24" {...ST_THIN} />
        <rect x="18" y="4" width="12" height="40" rx="5" transform="rotate(24 24 24)" fill="#fbbf24" {...ST} />
        {/* Front octagonal gem face */}
        <polygon points="-32,-18 -18,-32 14,-32 28,-18 28,14 14,28 -18,28 -32,14" fill="#fbbf24" {...ST} />
        <polygon points="-21,-11 -11,-21 7,-21 17,-11 17,7 7,17 -11,17 -21,7" fill="#2563eb" {...ST} />
        <path d="M -14 -9 L -2 -15" stroke="#bfdbfe" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'earrings': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={170} rx={76} ry={7} />
      {/* Pair of chandelier teardrop ruby earrings */}
      {[104, 200].map((cx, idx) => (
        <g key={cx}>
          {/* Shepherd hook ear wire (static anchor at top) */}
          <path
            d={`M ${cx} 54 C ${cx} 26 ${cx + (idx === 0 ? -24 : 24)} 26 ${cx + (idx === 0 ? -20 : 20)} 56`}
            fill="none"
            stroke="#d97706"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx={cx} cy="58" r="6" fill="#fbbf24" {...ST} />

          {/* Gently swaying gemstone pendant */}
          <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: `${cx}px 62px` }}>
            <line x1={cx} y1="64" x2={cx} y2="76" {...ST} />
            {/* Diamond connector */}
            <polygon points={`${cx},74 ${cx + 9},84 ${cx},94 ${cx - 9},84`} fill="#e0f2fe" {...ST_THIN} />
            <line x1={cx} y1="94" x2={cx} y2="102" {...ST} />
            {/* Faceted teardrop ruby in gold bezel */}
            <path
              d={`M ${cx} 100 C ${cx + 22} 122 ${cx + 24} 152 ${cx} 156 C ${cx - 24} 152 ${cx - 22} 122 ${cx} 100 Z`}
              fill="#fbbf24"
              {...ST}
            />
            <path
              d={`M ${cx} 107 C ${cx + 16} 124 ${cx + 17} 147 ${cx} 150 C ${cx - 17} 147 ${cx - 16} 124 ${cx} 107 Z`}
              fill="#e11d48"
              {...ST_THIN}
            />
            <polygon points={`${cx},113 ${cx + 8},130 ${cx},144 ${cx - 8},130`} fill="#fb7185" />
          </g>
        </g>
      ))}
      <StarFourPoint cx={128} cy={112} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={116} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'jewelry': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={169} rx={88} ry={9} />
      {/* Open velvet-lined jewelry chest lid */}
      <path d="M 78 76 L 88 30 L 216 30 L 226 76 Z" fill="#6d28d9" {...ST} />
      <path d="M 86 72 L 94 38 L 210 38 L 218 72 Z" fill="#ede9fe" {...ST_THIN} />
      {/* Lid mirror glint */}
      <line x1="112" y1="46" x2="132" y2="64" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

      {/* Velvet compartment tray */}
      <rect x="72" y="76" width="160" height="30" rx="4" fill="#4c1d95" {...ST} />
      {/* Diamond ring tucked in velvet slot */}
      <path d="M 106 86 A 12 10 0 0 1 130 86" fill="none" stroke="#fbbf24" strokeWidth="4.5" />
      <polygon points="118,64 126,72 118,80 110,72" fill="#bae6fd" {...ST_THIN} />
      {/* Emerald stud & gold hoop */}
      <rect x="156" y="76" width="16" height="14" rx="3" fill="#10b981" {...ST_THIN} />
      <circle cx="196" cy="84" r="11" fill="none" stroke="#fbbf24" strokeWidth="4" />

      {/* Jewelry box wooden/brass lower chest */}
      <rect x="72" y="96" width="160" height="66" rx="8" fill="#7c2d12" {...ST} />
      <rect x="82" y="122" width="140" height="28" rx="4" fill="#9a3412" {...ST_THIN} />
      <circle cx="152" cy="136" r="5" fill="#fbbf24" {...ST_THIN} />
      <rect x="142" y="92" width="20" height="14" rx="3" fill="#fbbf24" {...ST} />

      {/* Pearl necklace strand draped gracefully out of the chest */}
      {[
        [182, 96], [190, 108], [196, 120], [206, 130], [218, 124], [222, 110], [216, 98],
      ].map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r="5.2" fill="#fffbeb" {...ST_THIN} />
      ))}

      <StarFourPoint cx={118} cy={54} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={166} cy={66} r={5.5} fill="#34d399" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={236} cy={112} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'necklace': () => (
    <VocabSvgCanvas bg="#f6f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Soft velvet display bust silhouette for immediate neck context */}
      <path
        d="M 118 28 L 186 28 L 192 58 C 216 68 234 86 238 118 C 204 154 100 154 66 118 C 70 86 88 68 112 58 Z"
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Catenary gold chain with pearls */}
      <path
        d="M 110 54 C 108 104 132 126 152 128 C 172 126 196 104 194 54"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M 110 54 C 108 104 132 126 152 128 C 172 126 196 104 194 54"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="1.6"
        strokeDasharray="4 5"
      />
      {[
        [112, 74], [120, 96], [134, 115], [170, 115], [184, 96], [192, 74],
      ].map(([px, py], idx) => (
        <circle key={idx} cx={px} cy={py} r="4.5" fill="#fffbeb" {...ST_THIN} />
      ))}

      {/* Central faceted sapphire pendant */}
      <circle cx="152" cy="128" r="5" fill="#fbbf24" {...ST_THIN} />
      <path d="M 152 132 L 168 150 L 152 168 L 136 150 Z" fill="#fbbf24" {...ST} />
      <polygon points="152,137 162,150 152,163 142,150" fill="#2563eb" {...ST_THIN} />
      <polygon points="152,141 157,150 152,158 147,150" fill="#93c5fd" />

      <StarFourPoint cx={174} cy={142} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'pin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={78} ry={8} />
      {/* Small woven fabric swatch pierced by straight pearl-head pin */}
      <path d="M 164 96 L 244 86 L 254 148 L 172 158 Z" fill="#dbeafe" {...ST} />
      <path d="M 174 106 L 236 98" stroke="#93c5fd" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Straight pearl-head dressmaker pin */}
      <line x1="234" y1="48" x2="208" y2="112" {...ST} />
      <line x1="202" y1="126" x2="192" y2="150" {...ST} />
      <circle cx="237" cy="42" r="9.5" fill="#ec4899" {...ST} />
      <circle cx="234" cy="39" r="3" fill="#fbcfe8" />

      {/* Iconic metallic safety pin (angled cleanly on left-center) */}
      <g transform="rotate(-32 126 98)">
        {/* Twin spring steel wire shafts */}
        <line x1="72" y1="88" x2="176" y2="88" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <line x1="72" y1="88" x2="176" y2="88" {...ST_THIN} />
        <line x1="72" y1="108" x2="176" y2="108" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <line x1="72" y1="108" x2="176" y2="108" {...ST_THIN} />
        {/* Bottom-left circular spring coil */}
        <circle cx="64" cy="98" r="13" fill="none" stroke="#cbd5e1" strokeWidth="6" />
        <circle cx="64" cy="98" r="16" fill="none" {...ST} />
        <circle cx="64" cy="98" r="10" fill="none" {...ST} />
        {/* Stamped metal safety clasp head */}
        <path
          d="M 168 80 L 194 82 C 204 83 206 113 194 114 L 168 116 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <path d="M 176 88 L 192 89" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'ring': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-band`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={58} ry={8} />
      {/* Subtle light rays behind brilliant cut diamond */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 54px' }}>
        <line x1="152" y1="16" x2="152" y2="26" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="114" y1="30" x2="123" y2="37" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="190" y1="30" x2="181" y2="37" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* 3D gold solitaire band (inner shadow + outer gleam) */}
      <ellipse cx="152" cy="118" rx="50" ry="38" fill="none" stroke="#92400e" strokeWidth="14" />
      <ellipse cx="152" cy="114" rx="50" ry="38" fill="none" stroke={`url(#${uid}-band)`} strokeWidth="13" />
      <ellipse cx="152" cy="114" rx="56.5" ry="44.5" fill="none" {...ST} />
      <ellipse cx="152" cy="114" rx="43.5" ry="31.5" fill="none" {...ST} />

      {/* Gold 4-prong basket setting */}
      <path d="M 134 78 L 144 90 L 160 90 L 170 78" fill="#fbbf24" {...ST} />

      {/* Brilliant-cut geometric diamond */}
      <polygon points="132,42 172,42 186,58 152,88 118,58" fill="#bae6fd" {...ST} />
      <polygon points="132,42 172,42 164,58 140,58" fill="#f0f9ff" {...ST_THIN} />
      <line x1="118" y1="58" x2="186" y2="58" {...ST_THIN} />
      <line x1="140" y1="58" x2="152" y2="88" {...ST_THIN} />
      <line x1="164" y1="58" x2="152" y2="88" {...ST_THIN} />

      <StarFourPoint cx={188} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={114} cy={52} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'watch': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={48} ry={6} />
      {/* Top leather strap + silver buckle */}
      <rect x="130" y="16" width="44" height="44" rx="6" fill="#92400e" {...ST} />
      <rect x="127" y="34" width="50" height="8" rx="3" fill="#78350f" {...ST_THIN} />
      <rect x="136" y="10" width="32" height="14" rx="4" fill="none" stroke="#cbd5e1" strokeWidth="4" />
      <rect x="134" y="8" width="36" height="18" rx="5" fill="none" {...ST_THIN} />

      {/* Bottom leather strap with sizing holes */}
      <path d="M 130 132 L 174 132 L 174 164 L 152 178 L 130 164 Z" fill="#92400e" {...ST} />
      {[144, 154, 164].map((hy) => (
        <circle key={hy} cx="152" cy={hy} r="2.3" fill="#1e2f47" />
      ))}

      {/* Metallic watch lugs & winding crown */}
      <path d="M 120 60 L 126 48 L 178 48 L 184 60 Z" fill="#f59e0b" {...ST} />
      <path d="M 120 132 L 126 144 L 178 144 L 184 132 Z" fill="#f59e0b" {...ST} />
      <rect x="194" y="89" width="9" height="14" rx="3" fill="#fbbf24" {...ST} />

      {/* Live ticking AnalogClockDial */}
      <AnalogClockDial
        cx={152}
        cy={96}
        r={42}
        hourAngle={-60}
        minuteAngle={60}
        secondAngle={180}
        animateSecond={true}
        rimColor="#d97706"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Headwear, eyewear, and footwear (14 terms)
     ======================================================================== */

  'boots': () => (
    <VocabSvgCanvas bg="#f6f5f2">
      <GroundShadow cx={154} cy={166} rx={94} ry={9} />
      {/* Back leather boot (offset slightly behind) */}
      <g transform="translate(-26, -10)">
        <path d="M 116 42 L 162 42 L 166 106 L 214 120 C 228 124 230 144 224 148 L 110 148 L 110 56 Z" fill="#78350f" {...ST} />
        <path d="M 108 144 L 226 144 L 226 156 L 152 156 L 152 151 L 140 151 L 140 156 L 108 156 Z" fill="#1e293b" {...ST} />
      </g>

      {/* Front sturdy chestnut ankle/mid-calf boot */}
      <g transform="translate(14, 4)">
        {/* Pull loop at back collar */}
        <path d="M 96 42 C 86 32 86 50 98 52" fill="none" stroke="#451a03" strokeWidth="5" strokeLinecap="round" />
        {/* Padded dark leather ankle collar */}
        <rect x="96" y="36" width="54" height="16" rx="6" fill="#451a03" {...ST} />
        {/* Tall leather shaft + vamp */}
        <path
          d="M 98 50 L 148 50 L 156 104 L 208 118 C 224 122 226 142 220 146 L 94 146 L 94 68 Z"
          fill="#b45309"
          {...ST}
        />
        {/* Heel counter & toe cap stitching */}
        <path d="M 94 112 Q 126 112 134 146" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M 186 113 Q 182 132 190 146" fill="none" stroke="#78350f" strokeWidth="2" />
        {/* Speed-hook eyelets & horizontal laces up the shaft */}
        {[60, 74, 88, 102].map((ly) => (
          <g key={ly}>
            <circle cx="146" cy={ly} r="2.8" fill="#fbbf24" {...ST_THIN} />
            <line x1="136" y1={ly} x2="152" y2={ly + 3} stroke="#fef3c7" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))}
        {/* Chunky lugged rubber outsole with raised block heel */}
        <path
          d="M 92 144 L 222 144 L 222 156 L 208 156 L 206 152 L 196 152 L 194 156 L 178 156 L 176 152 L 166 152 L 164 156 L 142 156 L 142 150 L 130 150 L 130 158 L 92 158 Z"
          fill="#1e293b"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'cap': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={158} cy={156} rx={96} ry={9} />
      {/* Domed 6-panel baseball cap crown */}
      <path
        d="M 66 116 C 64 58 102 36 146 36 C 188 36 214 62 216 108 L 66 116 Z"
        fill={`url(#${uid}-cap)`}
        {...ST}
      />
      {/* Radiating panel seams & breathable eyelets */}
      <path d="M 142 36 C 118 54 106 84 106 114" fill="none" {...ST_THIN} />
      <path d="M 142 36 C 162 54 176 82 178 109" fill="none" {...ST_THIN} />
      <circle cx="122" cy="58" r="2.5" fill="#dbeafe" {...ST_THIN} />
      <circle cx="158" cy="56" r="2.5" fill="#dbeafe" {...ST_THIN} />
      {/* Top squatchee button */}
      <ellipse cx="142" cy="35" rx="7" ry="4" fill="#1e3a8a" {...ST} />

      {/* Stiff curved front visor / bill projecting forward */}
      <path
        d="M 150 106 C 186 98 238 106 254 128 C 248 142 206 146 164 132 C 146 126 142 114 150 106 Z"
        fill="#1e40af"
        {...ST}
      />
      {/* Visor concentric stitch lines */}
      <path
        d="M 158 114 C 190 108 230 115 244 130"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      {/* Back adjustment band hint */}
      <path d="M 66 116 L 96 115" stroke="#1e3a8a" strokeWidth="5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'flip-flops': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={168} rx={82} ry={8} />
      {/* Left beach flip-flop */}
      <g transform="translate(110, 96) rotate(-7)">
        <path
          d="M -26 -52 C -24 -70 24 -70 26 -52 C 30 -20 24 22 22 50 C 20 68 -20 68 -22 50 C -24 22 -30 -20 -26 -52 Z"
          fill="#06b6d4"
          {...ST}
        />
        {/* Sunny footbed stripes */}
        <path d="M -20 18 L 20 18" stroke="#fef08a" strokeWidth="5" strokeLinecap="round" />
        <path d="M -21 30 L 21 30" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
        {/* Signature Y-shaped thong strap + toe post */}
        <path d="M -25 14 Q -10 -18 4 -42" fill="none" stroke="#f97316" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 24 14 Q 14 -18 4 -42" fill="none" stroke="#f97316" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M -25 14 Q -10 -18 4 -42 M 24 14 Q 14 -18 4 -42" fill="none" {...ST_THIN} />
        <circle cx="4" cy="-42" r="5" fill="#ea580c" {...ST_THIN} />
      </g>

      {/* Right beach flip-flop */}
      <g transform="translate(194, 96) rotate(7)">
        <path
          d="M -26 -52 C -24 -70 24 -70 26 -52 C 30 -20 24 22 22 50 C 20 68 -20 68 -22 50 C -24 22 -30 -20 -26 -52 Z"
          fill="#06b6d4"
          {...ST}
        />
        <path d="M -20 18 L 20 18" stroke="#fef08a" strokeWidth="5" strokeLinecap="round" />
        <path d="M -21 30 L 21 30" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
        <path d="M -24 14 Q -14 -18 -4 -42" fill="none" stroke="#f97316" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 25 14 Q 10 -18 -4 -42" fill="none" stroke="#f97316" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M -24 14 Q -14 -18 -4 -42 M 25 14 Q 10 -18 -4 -42" fill="none" {...ST_THIN} />
        <circle cx="-4" cy="-42" r="5" fill="#ea580c" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'glasses': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={102} ry={8} />
      {/* Hinged temple arms visible through clear prescription lenses */}
      <path d="M 52 88 L 96 46 C 106 38 118 42 122 52" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <path d="M 252 88 L 208 46 C 198 38 186 42 182 52" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />

      {/* Clear transparent optical lenses */}
      <rect x="52" y="76" width="84" height="58" rx="20" fill="#dbeafe" fillOpacity="0.52" />
      <rect x="168" y="76" width="84" height="58" rx="20" fill="#dbeafe" fillOpacity="0.52" />

      {/* Crisp eyeglasses frame + bridge + nose pads */}
      <rect x="52" y="76" width="84" height="58" rx="20" fill="none" stroke="#1e2f47" strokeWidth="5.5" />
      <rect x="168" y="76" width="84" height="58" rx="20" fill="none" stroke="#1e2f47" strokeWidth="5.5" />
      <path d="M 136 92 Q 152 82 168 92" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="139" cy="106" rx="3" ry="6" transform="rotate(-15 139 106)" fill="#94a3b8" />
      <ellipse cx="165" cy="106" rx="3" ry="6" transform="rotate(15 165 106)" fill="#94a3b8" />
      {/* Corner hinge pins */}
      <rect x="44" y="84" width="10" height="8" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="250" y="84" width="10" height="8" rx="2" fill="#fbbf24" {...ST_THIN} />

      {/* Clear glass diagonal specular reflections */}
      <line x1="70" y1="88" x2="90" y2="118" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="84" y1="88" x2="98" y2="108" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="186" y1="88" x2="206" y2="118" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="200" y1="88" x2="214" y2="108" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'gloves': () => (
    <VocabSvgCanvas bg="#f5f7fb">
      <GroundShadow cx={152} cy={168} rx={86} ry={8} />
      {/* Left 5-finger knit winter glove */}
      <g transform="translate(106, 102) rotate(-8)">
        <path
          d="M -28 28 L -28 -8 C -28 -18 -34 -34 -30 -40 C -26 -44 -20 -38 -19 -20 L -19 -48 C -19 -56 -9 -56 -9 -48 L -9 -22 L -7 -54 C -7 -62 4 -62 4 -54 L 4 -22 L 6 -48 C 6 -56 16 -56 16 -48 L 16 -14 L 18 -34 C 19 -42 28 -40 28 -32 L 26 2 C 34 -8 44 -10 47 -4 C 50 2 40 18 26 28 Z"
          fill="#ef4444"
          {...ST}
        />
        {/* Fair-Isle cuff pattern + ribbed wrist */}
        <rect x="-30" y="24" width="58" height="12" rx="3" fill="#fef08a" {...ST_THIN} />
        <rect x="-30" y="34" width="58" height="20" rx="5" fill="#b91c1c" {...ST} />
        {[-18, -6, 6, 18].map((rx) => (
          <line key={rx} x1={rx} y1="36" x2={rx} y2="52" stroke="#7f1d1d" strokeWidth="2" />
        ))}
      </g>

      {/* Right 5-finger knit winter glove (mirrored) */}
      <g transform="translate(198, 102) rotate(8) scale(-1, 1)">
        <path
          d="M -28 28 L -28 -8 C -28 -18 -34 -34 -30 -40 C -26 -44 -20 -38 -19 -20 L -19 -48 C -19 -56 -9 -56 -9 -48 L -9 -22 L -7 -54 C -7 -62 4 -62 4 -54 L 4 -22 L 6 -48 C 6 -56 16 -56 16 -48 L 16 -14 L 18 -34 C 19 -42 28 -40 28 -32 L 26 2 C 34 -8 44 -10 47 -4 C 50 2 40 18 26 28 Z"
          fill="#ef4444"
          {...ST}
        />
        <rect x="-30" y="24" width="58" height="12" rx="3" fill="#fef08a" {...ST_THIN} />
        <rect x="-30" y="34" width="58" height="20" rx="5" fill="#b91c1c" {...ST} />
        {[-18, -6, 6, 18].map((rx) => (
          <line key={rx} x1={rx} y1="36" x2={rx} y2="52" stroke="#7f1d1d" strokeWidth="2" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'hat': () => (
    <VocabSvgCanvas bg="#fdfaf3">
      <GroundShadow cx={152} cy={156} rx={108} ry={10} />
      {/* Wide 360-degree sweeping brim */}
      <ellipse cx="152" cy="118" rx="112" ry="30" fill="#fde047" {...ST} />
      <ellipse cx="152" cy="116" rx="98" ry="22" fill="none" stroke="#eab308" strokeWidth="1.6" strokeDasharray="5 4" />

      {/* Pinched fedora / Panama straw crown */}
      <path
        d="M 94 112 L 104 58 C 106 44 124 40 136 46 C 146 50 158 50 168 46 C 180 40 198 44 200 58 L 210 112 C 184 124 120 124 94 112 Z"
        fill="#facc15"
        {...ST}
      />
      {/* Top crown pinch indent */}
      <path d="M 118 52 Q 152 64 186 52" fill="#eab308" {...ST_THIN} />

      {/* Navy grosgrain hatband + side bow keeper */}
      <path
        d="M 96 98 C 124 108 180 108 208 98 L 210 112 C 184 124 120 124 94 112 Z"
        fill="#1e3a8a"
        {...ST}
      />
      <rect x="178" y="96" width="14" height="17" rx="3" fill="#dc2626" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'high heels': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={166} rx={94} ry={8} />
      {/* Back scarlet stiletto pump (offset slightly left & higher) */}
      <g transform="translate(-26, -8)">
        <path
          d="M 88 52 C 92 78 108 106 138 122 L 194 128 C 216 130 226 142 212 148 L 154 148 C 134 148 118 118 102 104 L 98 156 L 90 156 L 92 102 C 84 86 82 66 88 52 Z"
          fill="#be123c"
          {...ST}
        />
      </g>

      {/* Front glossy crimson stiletto pump */}
      <g transform="translate(14, 4)">
        {/* Tan leather insole opening */}
        <path d="M 90 48 C 110 56 132 96 168 120 L 142 128 C 116 112 96 80 90 48 Z" fill="#fde68a" {...ST_THIN} />
        {/* Sleek arched pump body + slender stiletto spike */}
        <path
          d="M 88 48 C 96 76 122 108 158 120 L 204 126 C 226 129 234 143 218 148 L 156 148 C 136 148 118 114 102 102 L 99 156 L 90 156 L 92 100 C 82 84 80 64 88 48 Z"
          fill="#e11d48"
          {...ST}
        />
        {/* Black heel tip cap */}
        <rect x="89" y="152" width="11" height="5" rx="1.5" fill="#0f172a" />
        {/* Glossy toe box highlight */}
        <path d="M 176 128 Q 198 131 212 138" fill="none" stroke="#fda4af" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'laces': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={68} ry={7} />
      {/* Muted neutral shoe throat / tongue context so bright shoelaces pop */}
      <path d="M 88 38 L 216 38 L 228 164 L 76 164 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.2" />
      <rect x="122" y="34" width="60" height="130" rx="14" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.8" />
      {/* Left & right quarter flaps */}
      <path d="M 76 164 L 88 38 L 128 38 L 126 164 Z" fill="#f1f5f9" {...ST_THIN} />
      <path d="M 228 164 L 216 38 L 176 38 L 178 164 Z" fill="#f1f5f9" {...ST_THIN} />

      {/* Metal eyelets along both sides */}
      {[68, 94, 120, 146].map((ey) => (
        <g key={ey}>
          <circle cx="116" cy={ey} r="5" fill="#ffffff" {...ST} />
          <circle cx="188" cy={ey} r="5" fill="#ffffff" {...ST} />
        </g>
      ))}

      {/* Vibrant coral-orange criss-cross shoelaces */}
      <line x1="116" y1="146" x2="188" y2="146" stroke="#ea580c" strokeWidth="7" strokeLinecap="round" />
      <line x1="116" y1="146" x2="188" y2="120" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      <line x1="188" y1="146" x2="116" y2="120" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" />
      <line x1="116" y1="120" x2="188" y2="94" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      <line x1="188" y1="120" x2="116" y2="94" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" />
      <line x1="116" y1="94" x2="188" y2="68" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      <line x1="188" y1="94" x2="116" y2="68" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" />

      {/* Big rabbit-ear tied bow knot + white plastic aglets at top */}
      <path d="M 152 54 C 118 24 96 44 114 62 C 126 72 144 62 152 54 Z" fill="none" stroke="#f97316" strokeWidth="7.5" />
      <path d="M 152 54 C 186 24 208 44 190 62 C 178 72 160 62 152 54 Z" fill="none" stroke="#f97316" strokeWidth="7.5" />
      {/* Hanging lace ends with crisp white aglet tips */}
      <path d="M 148 56 Q 132 76 126 98" fill="none" stroke="#ea580c" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 156 56 Q 172 76 178 98" fill="none" stroke="#ea580c" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="121" y="92" width="8" height="14" rx="2" transform="rotate(14 125 99)" fill="#ffffff" {...ST_THIN} />
      <rect x="175" y="92" width="8" height="14" rx="2" transform="rotate(-14 179 99)" fill="#ffffff" {...ST_THIN} />
      <circle cx="152" cy="54" r="7.5" fill="#ea580c" {...ST} />
    </VocabSvgCanvas>
  ),

  'sandals': () => (
    <VocabSvgCanvas bg="#fefaf2">
      <GroundShadow cx={152} cy={164} rx={96} ry={9} />
      {/* Back buckled sandal (offset slightly behind) */}
      <g transform="translate(-18, -14)">
        <path d="M 68 128 C 72 122 222 122 232 132 L 230 144 L 68 144 Z" fill="#d97706" {...ST} />
        <path d="M 86 126 C 84 96 112 96 116 126" fill="none" stroke="#78350f" strokeWidth="14" />
        <path d="M 156 126 C 158 96 196 96 202 126" fill="none" stroke="#78350f" strokeWidth="16" />
      </g>

      {/* Front contoured cork & leather buckled sandal */}
      <g transform="translate(8, 8)">
        {/* Dark tread outsole + cork footbed */}
        <path d="M 64 136 L 234 136 L 232 146 L 66 146 Z" fill="#1e293b" {...ST} />
        <path d="M 64 124 C 82 118 214 116 234 126 L 234 138 L 64 138 Z" fill="#eab308" {...ST} />
        {/* Heel backstrap */}
        <path d="M 68 124 C 60 94 78 82 96 86" fill="none" stroke="#92400e" strokeWidth="12" strokeLinecap="round" />
        <path d="M 68 124 C 60 94 78 82 96 86" fill="none" {...ST_THIN} />
        {/* Ankle strap + forefoot strap with brass buckles */}
        <path d="M 88 126 C 88 82 126 80 132 126" fill="#b45309" {...ST} />
        <rect x="98" y="92" width="18" height="14" rx="3" fill="#fbbf24" {...ST_THIN} />
        <path d="M 162 125 C 164 86 204 86 210 126" fill="#b45309" {...ST} />
        <rect x="174" y="95" width="18" height="14" rx="3" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'scarf': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={68} ry={7} />
      {/* Left hanging scarf tail with swaying fringe */}
      <g className="vv-box vv-anim-wave">
        <path d="M 106 76 L 140 82 L 132 152 L 92 148 Z" fill="#dc2626" {...ST} />
        <line x1="97" y1="112" x2="136" y2="116" stroke="#fde047" strokeWidth="4" />
        <line x1="95" y1="130" x2="134" y2="134" stroke="#fca5a5" strokeWidth="5" />
        {[95, 103, 111, 119, 127].map((fx) => (
          <line key={fx} x1={fx} y1="149" x2={fx - 3} y2="164" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
        ))}
      </g>

      {/* Right overlapping scarf tail */}
      <g className="vv-box vv-anim-wave-delay">
        <path d="M 142 74 L 184 72 L 198 158 L 154 162 Z" fill="#ef4444" {...ST} />
        <line x1="148" y1="108" x2="189" y2="105" stroke="#fde047" strokeWidth="4" />
        <line x1="151" y1="128" x2="193" y2="125" stroke="#1e3a8a" strokeWidth="5" />
        <line x1="153" y1="144" x2="195" y2="141" stroke="#fde047" strokeWidth="3" />
        {[158, 167, 176, 185, 194].map((fx) => (
          <line key={fx} x1={fx} y1="160" x2={fx + 3} y2="174" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        ))}
      </g>

      {/* Cozy wrapped neck loop at top */}
      <ellipse cx="148" cy="54" rx="56" ry="24" fill="#991b1b" {...ST} />
      <ellipse cx="148" cy="48" rx="34" ry="11" fill="#f4f8fd" {...ST} />
      <path
        d="M 92 54 C 92 74 120 84 152 84 C 184 84 204 72 204 54 C 186 68 112 68 92 54 Z"
        fill="#ef4444"
        {...ST}
      />
      <path d="M 104 66 Q 150 76 194 64" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'shoes': () => (
    <VocabSvgCanvas bg="#f6f7fb">
      <GroundShadow cx={152} cy={164} rx={98} ry={9} />
      {/* Back polished leather Oxford dress shoe */}
      <g transform="translate(-20, -14)">
        <path
          d="M 70 104 C 82 114 106 114 120 96 L 154 114 L 214 122 C 232 125 234 142 222 144 L 68 144 Z"
          fill="#78350f"
          {...ST}
        />
      </g>

      {/* Front smart mahogany Oxford dress shoe */}
      <g transform="translate(10, 6)">
        {/* Tan leather interior lining */}
        <path d="M 72 102 C 88 94 112 94 124 98 L 116 114 L 74 114 Z" fill="#fde68a" {...ST_THIN} />
        {/* Low-cut dress shoe body */}
        <path
          d="M 68 104 C 84 116 110 114 124 96 L 164 114 L 218 122 C 236 125 238 142 224 144 L 66 144 C 64 128 65 114 68 104 Z"
          fill="#92400e"
          {...ST}
        />
        {/* Wingtip brogue seam + perforations */}
        <path d="M 184 117 Q 176 130 186 144" fill="none" stroke="#451a03" strokeWidth="2" />
        <path d="M 124 96 Q 134 122 116 144" fill="none" stroke="#451a03" strokeWidth="2" />
        {[192, 200, 208].map((px) => (
          <circle key={px} cx={px} cy="130" r="1.4" fill="#451a03" />
        ))}
        {/* Neat thin dress shoe laces */}
        {[
          [130, 101, 138, 97],
          [138, 105, 146, 101],
          [146, 109, 154, 105],
        ].map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        ))}
        {/* Stacked wooden dress heel & slim sole */}
        <path d="M 64 142 L 230 142 L 228 148 L 112 148 L 112 153 L 64 153 Z" fill="#1e293b" {...ST} />
        <path d="M 190 124 Q 210 126 220 133" fill="none" stroke="#fcd34d" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'slippers': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={166} rx={88} ry={9} />
      {/* Pair of cozy plush indoor mule slippers */}
      {[108, 196].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx}, 98) rotate(${idx === 0 ? -6 : 6})`}>
          {/* Soft indoor foam sole */}
          <ellipse cx="0" cy="4" rx="32" ry="58" fill="#ede9fe" {...ST} />
          {/* Quilted footbed heel area */}
          <ellipse cx="0" cy="24" rx="22" ry="28" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.6" strokeDasharray="4 3" />
          {/* Plush lavender upper vamp */}
          <path
            d="M -31 4 C -33 -38 -18 -56 0 -56 C 18 -56 33 -38 31 4 C 18 -6 -18 -6 -31 4 Z"
            fill="#a855f7"
            {...ST}
          />
          {/* Fluffy white sherpa fleece collar trim */}
          {[-24, -14, -4, 6, 16, 24].map((fx) => (
            <circle key={fx} cx={fx} cy={Math.abs(fx) > 16 ? 2 : -1} r="7.5" fill="#ffffff" {...ST_THIN} />
          ))}
          <path d="M -20 2 C -8 -4 8 -4 20 2" fill="#ffffff" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'sneakers': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={164} rx={98} ry={9} />
      {/* Back athletic trainer */}
      <g transform="translate(-22, -14)">
        <path d="M 68 96 L 122 86 L 178 112 L 222 118 C 234 122 234 138 224 140 L 66 140 Z" fill="#1d4ed8" {...ST} />
        <path d="M 64 136 L 230 136 L 226 146 L 64 146 Z" fill="#ffffff" {...ST} />
      </g>

      {/* Front sporty running sneaker */}
      <g transform="translate(10, 6)">
        {/* Padded mesh tongue & heel collar */}
        <path d="M 118 82 C 126 68 142 70 146 84 L 134 102 Z" fill="#60a5fa" {...ST} />
        <path d="M 68 92 C 84 108 108 106 122 86 L 178 112 L 222 118 C 236 121 236 136 226 138 L 64 138 C 62 120 64 104 68 92 Z" fill="#2563eb" {...ST} />
        {/* Suede toe cap & heel wrap */}
        <path d="M 192 114 Q 186 128 194 138 L 226 138 C 236 136 236 121 222 118 Z" fill="#1e40af" {...ST} />
        <path d="M 68 92 L 88 102 L 96 138 L 64 138 Z" fill="#1e40af" {...ST} />
        {/* Dynamic orange sport chevron stripe */}
        <polygon points="106,114 148,112 138,124 166,126 122,132 130,120" fill="#f97316" {...ST_THIN} />
        {/* Crisp white athletic laces */}
        {[
          [130, 88, 140, 83],
          [140, 94, 150, 89],
          [150, 100, 160, 95],
          [160, 106, 170, 101],
        ].map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
        ))}
        {/* Thick cushioned white EVA midsole + orange outsole */}
        <path d="M 60 136 L 234 136 C 236 144 230 150 220 150 L 62 150 Z" fill="#ffffff" {...ST} />
        <path d="M 64 150 L 224 150 L 220 154 L 66 154 Z" fill="#f97316" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'sunglasses': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      <GroundShadow cx={142} cy={160} rx={96} ry={8} />
      {/* Bright summer sun shining in top-right */}
      <SunWithRays cx={248} cy={44} r={17} rayLen={7} />

      {/* Classic bold aviator / wayfarer sunglasses */}
      <g transform="translate(-8, 8)">
        {/* Folded temple arms */}
        <path d="M 54 84 L 94 52 C 102 46 112 48 116 56" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 242 84 L 202 52 C 194 46 184 48 180 56" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />

        {/* Gold double aviator brow bar */}
        <line x1="126" y1="78" x2="170" y2="78" stroke="#f59e0b" strokeWidth="3.2" />
        <path d="M 134 90 Q 148 82 162 90" fill="none" stroke="#f59e0b" strokeWidth="4" />

        {/* Dark polarized gradient lenses */}
        <path d="M 52 78 L 134 78 C 136 114 120 136 90 136 C 62 136 50 112 52 78 Z" fill={`url(#${uid}-shade)`} stroke="#1e2f47" strokeWidth="5" />
        <path d="M 162 78 L 244 78 C 246 112 234 136 206 136 C 176 136 160 114 162 78 Z" fill={`url(#${uid}-shade)`} stroke="#1e2f47" strokeWidth="5" />

        {/* Crisp sun-glare reflection streaks across dark lenses */}
        <polygon points="68,84 82,84 106,128 94,128" fill="#fef08a" opacity="0.45" />
        <polygon points="88,84 94,84 116,124 110,124" fill="#ffffff" opacity="0.55" />
        <polygon points="178,84 192,84 216,128 204,128" fill="#fef08a" opacity="0.45" />
        <polygon points="198,84 204,84 226,124 220,124" fill="#ffffff" opacity="0.55" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Makeup, skin, and fragrance (14 terms)
     ======================================================================== */

  'beauty': (uid) => (
    <VocabSvgCanvas bg="#fff5f8">
      <defs>
        <linearGradient id={`${uid}-mirror`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#fce7f3" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={174} rx={54} ry={7} />
      {/* Ornate gilded oval vanity hand mirror */}
      <rect x="145" y="132" width="14" height="38" rx="7" fill="#fbbf24" {...ST} />
      <circle cx="152" cy="166" r="5" fill="#f59e0b" {...ST_THIN} />
      <ellipse cx="152" cy="80" rx="50" ry="56" fill="#fbbf24" {...ST} />
      <ellipse cx="152" cy="80" rx="40" ry="46" fill={`url(#${uid}-mirror)`} {...ST} />
      {/* Crown scroll crest on top of mirror */}
      <path d="M 136 26 Q 152 12 168 26" fill="#fbbf24" {...ST} />

      {/* Blooming stylized rose/lotus of grace inside mirror */}
      <path d="M 152 104 C 130 98 124 76 136 66 C 144 74 148 86 152 104 Z" fill="#f472b6" {...ST_THIN} />
      <path d="M 152 104 C 174 98 180 76 168 66 C 160 74 156 86 152 104 Z" fill="#f472b6" {...ST_THIN} />
      <path d="M 152 104 C 136 86 138 60 152 50 C 166 60 168 86 152 104 Z" fill="#ec4899" {...ST_THIN} />

      {/* Floating pastel petals & radiance sparkles */}
      <g className="vv-box vv-anim-float">
        <path d="M 74 68 C 64 58 78 46 86 58 C 86 66 80 72 74 68 Z" fill="#fda4af" {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <path d="M 226 102 C 236 92 222 80 214 92 C 214 100 220 106 226 102 Z" fill="#fda4af" {...ST_THIN} />
      </g>
      <StarFourPoint cx={88} cy={112} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={220} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={152} cy={40} r={5.5} fill="#ffffff" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'aftershave': (uid) => (
    <VocabSvgCanvas bg="#eff8ff">
      <defs>
        <linearGradient id={`${uid}-aqua`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <GroundShadow cx={116} cy={166} rx={52} ry={8} />
      {/* Faceted glass splash bottle of cool blue aftershave */}
      <rect x="100" y="32" width="32" height="22" rx="4" fill="#cbd5e1" {...ST} />
      {[106, 112, 118, 124].map((rx) => (
        <line key={rx} x1={rx} y1="34" x2={rx} y2="52" stroke="#64748b" strokeWidth="1.6" />
      ))}
      <rect x="106" y="54" width="20" height="10" fill="#e0f2fe" {...ST} />
      <polygon points="82,76 98,64 134,64 150,76 150,156 142,162 90,162 82,156" fill="#e0f2fe" {...ST} />
      <polygon points="88,90 144,90 144,154 88,154" fill={`url(#${uid}-aqua)`} />
      {/* Clean geometric label crest (zero text) */}
      <rect x="96" y="102" width="40" height="34" rx="4" fill="#ffffff" {...ST_THIN} />
      <path d="M 104 119 Q 116 111 128 119" fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 104 126 Q 116 118 128 126" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Clean smooth shaven jawline silhouette + cooling mint splash on right */}
      <path
        d="M 218 40 C 218 68 228 86 220 108 C 212 128 192 136 182 132 C 180 144 184 154 186 160"
        fill="none"
        stroke="#dfa378"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <g className="vv-box vv-anim-float">
        <path d="M 172 94 C 172 86 180 80 180 80 C 180 80 188 86 188 94 A 8 8 0 1 1 172 94 Z" fill="#38bdf8" {...ST_THIN} />
        <circle cx="166" cy="114" r="4.5" fill="#7dd3fc" {...ST_THIN} />
      </g>
      <StarFourPoint cx={196} cy={104} r={7.5} fill="#0ea5e9" className="vv-anim-twinkle" />
      <StarFourPoint cx={170} cy={68} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'blush / blusher (make-up)': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={136} cy={164} rx={78} ry={9} />
      {/* Open round hinged compact mirror lid */}
      <ellipse cx="118" cy="66" rx="46" ry="38" fill="#334155" {...ST} />
      <ellipse cx="118" cy="66" rx="37" ry="29" fill="#e0f2fe" {...ST_THIN} />
      <line x1="100" y1="54" x2="122" y2="78" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      {/* Compact hinge */}
      <rect x="104" y="99" width="28" height="8" rx="3" fill="#1e293b" {...ST_THIN} />

      {/* Pressed coral-rose powder pan in base */}
      <ellipse cx="118" cy="130" rx="50" ry="28" fill="#1e293b" {...ST} />
      <ellipse cx="118" cy="128" rx="38" ry="20" fill="#fb7185" {...ST_THIN} />
      <path d="M 94 126 Q 118 118 142 126" fill="none" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />

      {/* Rosy powder cloud puff */}
      <g className="vv-box vv-anim-float">
        <circle cx="162" cy="102" r="10" fill="#fda4af" opacity="0.45" />
        <circle cx="176" cy="94" r="8" fill="#fecdd3" opacity="0.55" />
        <circle cx="150" cy="92" r="6" fill="#fda4af" opacity="0.4" />
      </g>

      {/* Fluffy dome-headed blush brush sweeping diagonally */}
      <g transform="rotate(-34 204 108)">
        <rect x="196" y="102" width="16" height="58" rx="7" fill="#1e293b" {...ST} />
        <rect x="195" y="84" width="18" height="20" rx="2" fill="#fbbf24" {...ST} />
        <path
          d="M 195 84 C 178 68 182 44 204 42 C 226 44 230 68 213 84 Z"
          fill="#fbcfe8"
          {...ST}
        />
        <path d="M 184 58 C 192 44 216 44 224 58 C 214 64 194 64 184 58 Z" fill="#f43f5e" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'eyeliner': () => (
    <VocabSvgCanvas bg="#f6f8fd">
      {/* Stylized almond eye with bold winged cat-eye liner flick */}
      <g transform="translate(8, 12)">
        {/* Eye white & iris */}
        <path d="M 52 98 C 80 68 134 68 164 98 C 134 124 80 124 52 98 Z" fill="#ffffff" {...ST} />
        <circle cx="108" cy="96" r="18" fill="#3b82f6" {...ST} />
        <circle cx="108" cy="96" r="8.5" fill="#0f172a" />
        <circle cx="102" cy="90" r="4" fill="#ffffff" />

        {/* Focal highlight glow behind the winged cat-eye flick */}
        <ellipse cx="164" cy="84" rx="26" ry="16" fill="#fef08a" opacity="0.75" />

        {/* Razor-sharp black liquid eyeliner with dramatic cat-eye wing */}
        <path
          d="M 48 98 C 78 64 134 64 162 94 L 188 74 C 174 96 164 100 156 98 C 130 72 80 72 48 98 Z"
          fill="#0f172a"
          stroke="#0f172a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Sleek felt-tip liquid eyeliner pen poised precisely at wing tip */}
      <g transform="rotate(-38 222 62)">
        <polygon points="164,58 182,54 182,66" fill="#0f172a" {...ST_THIN} />
        <polygon points="182,54 196,52 196,68 182,66" fill="#fbbf24" {...ST} />
        <rect x="196" y="52" width="84" height="16" rx="6" fill="#1e293b" {...ST} />
        <line x1="204" y1="56" x2="268" y2="56" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'eyeshadow': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={146} cy={166} rx={94} ry={8} />
      {/* Open rectangular eyeshadow palette mirror lid */}
      <path d="M 64 84 L 74 28 L 218 28 L 228 84 Z" fill="#1e293b" {...ST} />
      <path d="M 74 78 L 82 36 L 210 36 L 218 78 Z" fill="#e0f2fe" {...ST_THIN} />
      <line x1="104" y1="44" x2="128" y2="70" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

      {/* Palette base holding 6 colorful pressed eyeshadow pans */}
      <rect x="58" y="84" width="176" height="74" rx="8" fill="#1e293b" {...ST} />
      {[
        [70, 94, '#fde68a'],
        [124, 94, '#f472b6'],
        [178, 94, '#c084fc'],
        [70, 124, '#f59e0b'],
        [124, 124, '#db2777'],
        [178, 124, '#7c3aed'],
      ].map(([px, py, col], idx) => (
        <g key={idx}>
          <rect x={px} y={py} width="42" height="22" rx="4" fill={col} {...ST_THIN} />
          <line x1={px + 6} y1={py + 6} x2={px + 20} y2={py + 6} stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
      ))}

      {/* Dual-ended sponge-tip eyeshadow applicator resting diagonally */}
      <g transform="rotate(-24 218 134)">
        <rect x="172" y="130" width="84" height="8" rx="4" fill="#334155" {...ST_THIN} />
        <ellipse cx="168" cy="134" rx="10" ry="6.5" fill="#f472b6" {...ST_THIN} />
        <ellipse cx="260" cy="134" rx="10" ry="6.5" fill="#c084fc" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'foundation': () => (
    <VocabSvgCanvas bg="#fdf8f4">
      <GroundShadow cx={152} cy={168} rx={88} ry={8} />
      {/* Creamy skin-tone liquid foundation swatch stroke */}
      <path
        d="M 156 134 C 178 122 222 126 246 142 C 254 148 244 160 222 158 C 194 156 162 152 156 134 Z"
        fill="#dfa378"
        {...ST_THIN}
      />
      <path d="M 172 138 Q 204 134 232 146" fill="none" stroke="#fbd3b4" strokeWidth="3.5" strokeLinecap="round" />

      {/* Frosted glass liquid foundation pump bottle */}
      <path d="M 96 42 L 122 42 L 134 46 L 134 50 L 118 50 L 118 58 L 100 58 Z" fill="#1e293b" {...ST} />
      <rect x="94" y="58" width="30" height="14" rx="3" fill="#fbbf24" {...ST} />
      <rect x="82" y="72" width="54" height="90" rx="8" fill="#f5ead6" {...ST} />
      <rect x="87" y="78" width="44" height="78" rx="4" fill="#e6b38a" />
      <rect x="94" y="98" width="30" height="36" rx="3" fill="#ffffff" opacity="0.85" />
      <line x1="100" y1="112" x2="118" y2="112" stroke="#b47b4c" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="102" y1="120" x2="116" y2="120" stroke="#dfa378" strokeWidth="2" strokeLinecap="round" />

      {/* Pink teardrop beauty blender sponge */}
      <path
        d="M 204 66 C 222 90 230 118 204 124 C 178 118 186 90 204 66 Z"
        fill="#ec4899"
        {...ST}
      />
      {/* Foundation dabbed on bottom of sponge */}
      <path d="M 188 114 Q 204 108 220 114 C 216 122 192 122 188 114 Z" fill="#e6b38a" />
      <path d="M 196 82 Q 192 94 194 104" fill="none" stroke="#fbcfe8" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'lipstick': () => (
    <VocabSvgCanvas bg="#fff5f6">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Glossy red cream swatch curve */}
      <path d="M 184 140 C 206 128 238 134 246 148 C 234 158 198 156 184 140 Z" fill="#e11d48" {...ST_THIN} />

      {/* Removed glossy black cap standing beside the tube */}
      <rect x="164" y="102" width="38" height="60" rx="6" fill="#1e293b" {...ST} />
      <rect x="164" y="150" width="38" height="12" rx="2" fill="#fbbf24" {...ST} />
      <line x1="172" y1="110" x2="172" y2="142" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />

      {/* Open lipstick bullet + gold cylinder + black & gold base */}
      <path d="M 106 62 L 106 38 L 134 52 L 134 86 L 106 86 Z" fill="#e11d48" {...ST} />
      {/* Classic slanted oval bevel face on bullet */}
      <ellipse cx="120" cy="45" rx="15.5" ry="6.5" transform="rotate(26 120 45)" fill="#fb7185" {...ST_THIN} />
      {/* Gold inner twist barrel */}
      <rect x="102" y="84" width="36" height="28" rx="2" fill="#fbbf24" {...ST} />
      <line x1="110" y1="88" x2="110" y2="108" stroke="#fef9c3" strokeWidth="2.5" />
      {/* Outer case base */}
      <rect x="98" y="110" width="44" height="52" rx="5" fill="#0f172a" {...ST} />
      <rect x="98" y="110" width="44" height="10" rx="2" fill="#f59e0b" {...ST} />
    </VocabSvgCanvas>
  ),

  'makeup': () => (
    <VocabSvgCanvas bg="#fdf4f8">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Quilted cosmetic zipper bag */}
      <path d="M 60 66 C 60 52 74 46 112 46 C 150 46 164 52 164 66 L 170 148 C 170 156 164 160 156 160 L 68 160 C 60 160 54 156 54 148 Z" fill="#ec4899" {...ST} />
      <path d="M 62 66 L 162 66" stroke="#fbbf24" strokeWidth="3.5" />
      <circle cx="164" cy="68" r="5" fill="#fbbf24" {...ST_THIN} />

      {/* Makeup brushes fanning out of top of bag */}
      <g transform="rotate(-18 96 52)">
        <rect x="92" y="30" width="8" height="26" fill="#1e293b" {...ST_THIN} />
        <ellipse cx="96" cy="22" rx="12" ry="10" fill="#fbcfe8" {...ST_THIN} />
      </g>
      <g transform="rotate(14 130 50)">
        <rect x="127" y="30" width="6" height="24" fill="#1e293b" {...ST_THIN} />
        <ellipse cx="130" cy="24" rx="8" ry="9" fill="#fde68a" {...ST_THIN} />
      </g>

      {/* Open powder compact in front-center */}
      <circle cx="166" cy="136" r="24" fill="#1e293b" {...ST} />
      <circle cx="166" cy="136" r="17" fill="#fbd3b4" {...ST_THIN} />

      {/* Lipstick standing on right */}
      <path d="M 212 96 L 212 78 L 230 88 L 230 112 L 212 112 Z" fill="#e11d48" {...ST} />
      <rect x="209" y="112" width="24" height="16" fill="#fbbf24" {...ST} />
      <rect x="206" y="128" width="30" height="32" rx="4" fill="#1e293b" {...ST} />

      <StarFourPoint cx={196} cy={62} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={104} r={5.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'mascara': () => (
    <VocabSvgCanvas bg="#f6f8fd">
      <GroundShadow cx={82} cy={168} rx={32} ry={6} />
      {/* Open cylindrical mascara tube on left */}
      <rect x="66" y="56" width="32" height="106" rx="8" fill="#1e293b" {...ST} />
      <rect x="66" y="88" width="32" height="14" fill="#ec4899" {...ST_THIN} />
      <rect x="74" y="44" width="16" height="12" rx="2" fill="#475569" {...ST} />

      {/* Stylized eye with long dramatic curved lashes on right */}
      <path d="M 142 122 C 170 96 220 96 248 122 C 220 144 170 144 142 122 Z" fill="#ffffff" {...ST} />
      <circle cx="195" cy="120" r="15" fill="#0d9488" {...ST} />
      <circle cx="195" cy="120" r="7" fill="#0f172a" />
      <circle cx="190" cy="115" r="3" fill="#ffffff" />
      {/* Long sweeping dark eyelashes */}
      {[
        [154, 112, 142, 96],
        [168, 105, 160, 86],
        [184, 101, 180, 80],
        [200, 101, 202, 80],
        [216, 104, 224, 84],
        [232, 111, 244, 94],
      ].map(([x1, y1, x2, y2], idx) => (
        <path key={idx} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 - 2} ${(y1 + y2) / 2 + 2} ${x2} ${y2}`} fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
      ))}

      {/* Pulled-out spiral bristle mascara wand sweeping lashes */}
      <g className="vv-box vv-anim-float">
        <rect x="228" y="42" width="46" height="18" rx="5" fill="#ec4899" {...ST} />
        <line x1="164" y1="51" x2="228" y2="51" stroke="#334155" strokeWidth="3.2" />
        {/* Dense spiral mascara bristles */}
        {Array.from({ length: 11 }, (_, i) => {
          const bx = 148 + i * 5
          const h = i < 2 || i > 8 ? 6 : 9
          return <line key={i} x1={bx} y1={51 - h} x2={bx} y2={51 + h} stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        })}
        <line x1="144" y1="51" x2="202" y2="51" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'moisturizer': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={76} ry={9} />
      {/* Lifted jar lid floating gently at an angle */}
      <g transform="rotate(-14 186 48)">
        <rect x="134" y="38" width="104" height="20" rx="8" fill="#38bdf8" {...ST} />
        <line x1="146" y1="44" x2="210" y2="44" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Frosted wide-mouth skincare cream jar */}
      <rect x="92" y="96" width="120" height="66" rx="16" fill="#bae6fd" {...ST} />
      <rect x="100" y="106" width="104" height="46" rx="10" fill="#e0f2fe" />
      <ellipse cx="152" cy="96" rx="56" ry="14" fill="#ffffff" {...ST} />

      {/* Whipped hydrating cream peak swirling out of jar */}
      <path
        d="M 106 96 C 108 78 134 76 146 62 C 150 56 158 58 156 68 C 168 72 194 78 198 96 C 176 106 128 106 106 96 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 124 88 Q 148 80 168 88" fill="none" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />

      {/* Floating hydration water droplets */}
      <g className="vv-box vv-anim-float">
        <path d="M 64 92 C 64 82 74 72 74 72 C 74 72 84 82 84 92 A 10 10 0 1 1 64 92 Z" fill="#38bdf8" {...ST_THIN} />
        <circle cx="71" cy="90" r="2.5" fill="#ffffff" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <path d="M 226 116 C 226 108 234 100 234 100 C 234 100 242 108 242 116 A 8 8 0 1 1 226 116 Z" fill="#7dd3fc" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'nail polish': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={116} cy={168} rx={48} ry={8} />
      {/* Thick glass nail polish bottle with glossy berry-red lacquer inside */}
      <rect x="80" y="96" width="72" height="66" rx="12" fill="#f8fafc" {...ST} />
      <rect x="88" y="106" width="56" height="46" rx="7" fill="#e11d48" {...ST_THIN} />
      <rect x="102" y="84" width="28" height="12" rx="2" fill="#e2e8f0" {...ST} />
      <path d="M 94 114 L 94 142" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" />

      {/* Lifted tapered black brush cap + dripping red polish drop */}
      <polygon points="106,18 126,18 130,54 102,54" fill="#1e293b" {...ST} />
      <line x1="116" y1="54" x2="116" y2="70" stroke="#334155" strokeWidth="3.5" />
      <path d="M 111 68 L 121 68 L 123 78 L 109 78 Z" fill="#be123c" {...ST_THIN} />
      <circle cx="116" cy="80" r="4" fill="#e11d48" className="vv-anim-drip" />

      {/* Manicured fingertip showcasing fresh glossy red nail */}
      <path
        d="M 192 162 L 198 106 C 200 86 228 86 230 106 L 236 162 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <path
        d="M 203 108 C 204 80 224 80 225 108 C 225 116 203 116 203 108 Z"
        fill="#e11d48"
        {...ST}
      />
      <path d="M 209 90 L 209 104" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <StarFourPoint cx={234} cy={82} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'perfume': (uid) => (
    <VocabSvgCanvas bg="#fdf4ff">
      <defs>
        <linearGradient id={`${uid}-scent`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5d0fe" />
          <stop offset="100%" stopColor="#d946ef" />
        </linearGradient>
      </defs>
      <GroundShadow cx={128} cy={168} rx={58} ry={8} />
      {/* Faceted crystal French perfume flacon */}
      <polygon points="88,88 104,72 152,72 168,88 168,154 154,162 102,162 88,154" fill="#fae8ff" {...ST} />
      <polygon points="95,104 161,104 161,150 150,156 106,156 95,150" fill={`url(#${uid}-scent)`} />
      <line x1="108" y1="72" x2="108" y2="162" stroke="#f0abfc" strokeWidth="1.6" />
      <line x1="148" y1="72" x2="148" y2="162" stroke="#f0abfc" strokeWidth="1.6" />
      {/* Diamond label medallion */}
      <polygon points="128,102 144,120 128,138 112,120" fill="#fffbeb" {...ST_THIN} />

      {/* Gold atomizer collar + vintage braided squeeze bulb */}
      <rect x="116" y="54" width="24" height="18" rx="3" fill="#fbbf24" {...ST} />
      <circle cx="144" cy="60" r="4" fill="#f59e0b" {...ST_THIN} />
      <path d="M 116 62 C 88 62 78 82 72 96" fill="none" stroke="#ec4899" strokeWidth="4" />
      <ellipse cx="66" cy="108" rx="16" ry="20" transform="rotate(20 66 108)" fill="#ec4899" {...ST} />

      {/* Aromatic fragrance mist clouds & sparkles puffing to the right */}
      <g className="vv-anim-steam">
        <circle cx="176" cy="56" r="9" fill="#f5d0fe" opacity="0.78" />
        <circle cx="192" cy="48" r="13" fill="#fae8ff" opacity="0.72" />
      </g>
      <g className="vv-anim-steam-2">
        <circle cx="212" cy="58" r="15" fill="#f5d0fe" opacity="0.65" />
        <circle cx="232" cy="46" r="11" fill="#fae8ff" opacity="0.55" />
      </g>
      <StarFourPoint cx={204} cy={34} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={66} r={6} fill="#e879f9" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'razor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />
      {/* Fluffy white shaving foam puff for context */}
      <g transform="translate(216, 128)">
        <circle cx="-16" cy="8" r="14" fill="#ffffff" {...ST_THIN} />
        <circle cx="14" cy="8" r="15" fill="#ffffff" {...ST_THIN} />
        <circle cx="0" cy="-4" r="18" fill="#ffffff" {...ST_THIN} />
        <rect x="-20" y="8" width="38" height="14" fill="#ffffff" />
        <line x1="-22" y1="22" x2="22" y2="22" {...ST_THIN} />
      </g>

      {/* Angled multi-blade cartridge safety razor */}
      <g transform="rotate(-24 140 96)">
        {/* Contoured ergonomic handle with aqua rubber grip */}
        <path
          d="M 132 70 L 148 70 L 145 158 C 145 165 135 165 135 158 Z"
          fill="#0284c7"
          {...ST}
        />
        {[88, 98, 108, 118, 128].map((gy) => (
          <line key={gy} x1="135" y1={gy} x2="145" y2={gy} stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
        ))}
        {/* Chrome Y-neck pivot */}
        <path d="M 134 70 L 118 54 L 162 54 L 146 70 Z" fill="#cbd5e1" {...ST} />

        {/* 3-blade stainless steel shaving cartridge */}
        <rect x="96" y="28" width="88" height="28" rx="6" fill="#e2e8f0" {...ST} />
        {/* Blue lubricating moisture strip */}
        <rect x="102" y="32" width="76" height="5" rx="2" fill="#38bdf8" />
        {/* Three sharp steel blades */}
        <line x1="102" y1="41" x2="178" y2="41" stroke="#475569" strokeWidth="2.2" />
        <line x1="102" y1="46" x2="178" y2="46" stroke="#475569" strokeWidth="2.2" />
        <line x1="102" y1="51" x2="178" y2="51" stroke="#475569" strokeWidth="2.2" />
      </g>

      <StarFourPoint cx={178} cy={30} r={8} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'sunscreen': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={112} cy={170} rx={48} ry={8} />
      {/* Bright summer sun + UV ray deflected by protective shield arc */}
      <SunWithRays cx={232} cy={52} r={19} rayLen={8} />
      <path d="M 168 62 C 184 82 184 126 164 148" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 206 74 L 180 96 L 204 118" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={180} y1={96} x2={206} y2={120} color="#f59e0b" width={3} head={7} />

      {/* Sunny yellow squeeze tube of sunblock lotion */}
      <g transform="rotate(-8 110 98)">
        {/* Crimped top seal */}
        <rect x="78" y="28" width="64" height="10" rx="2" fill="#f59e0b" {...ST} />
        {/* Tapered squeeze tube body */}
        <polygon points="78,38 142,38 130,140 90,140" fill="#fbbf24" {...ST} />
        {/* Flip-top orange cap at bottom */}
        <rect x="92" y="140" width="36" height="22" rx="5" fill="#ea580c" {...ST} />
        {/* Sun icon + numeric 50+ badge (no alphabetic English letters) */}
        <circle cx="110" cy="76" r="14" fill="#f97316" {...ST_THIN} />
        <rect x="92" y="102" width="36" height="20" rx="6" fill="#ffffff" {...ST_THIN} />
        <text x="110" y="116" textAnchor="middle" fill="#c2410c" fontSize="13" fontWeight="800">50+</text>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Hair accessories and products (7 terms)
     ======================================================================== */

  'Alice band': () => (
    <VocabSvgCanvas bg="#fdf4f8">
      <GroundShadow cx={152} cy={172} rx={68} ry={7} />
      {/* Subtle stylized hair crown silhouette so open horseshoe headband placement is clear */}
      <path
        d="M 88 152 C 82 96 106 52 152 52 C 198 52 222 96 216 152"
        fill="#fde68a"
        stroke="#cbd5e1"
        strokeWidth="2"
        strokeDasharray="5 4"
        opacity="0.45"
      />

      {/* Rigid horseshoe-shaped satin Alice band (open at bottom ends!) */}
      <path
        d="M 92 148 C 78 88 106 38 152 38 C 198 38 226 88 212 148"
        fill="none"
        stroke="#ec4899"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M 85 148 C 70 84 102 31 152 31 C 202 31 234 84 219 148"
        fill="none"
        {...ST}
      />
      <path
        d="M 99 148 C 86 92 110 45 152 45 C 194 45 218 92 205 148"
        fill="none"
        {...ST}
      />
      {/* Tiny inner grip teeth along inner horseshoe arch */}
      {[-50, -30, -10, 10, 30, 50].map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180
        const x1 = 152 + Math.cos(rad) * 53
        const y1 = 98 + Math.sin(rad) * 53
        const x2 = 152 + Math.cos(rad) * 48
        const y2 = 98 + Math.sin(rad) * 48
        return <line key={deg} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      })}

      {/* Cute structured satin bow perched on top-right of headband */}
      <g transform="translate(192, 52) rotate(28)">
        <path d="M -4 -4 C -24 -22 -34 -6 -22 8 C -14 14 -6 6 -4 2 Z" fill="#f43f5e" {...ST} />
        <path d="M 4 -4 C 24 -22 34 -6 22 8 C 14 14 6 6 4 2 Z" fill="#f43f5e" {...ST} />
        <rect x="-6" y="-7" width="12" height="14" rx="4" fill="#be123c" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'comb': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={158} rx={98} ry={8} />
      {/* Sleek angled fine-and-wide-tooth dressing comb */}
      <g transform="rotate(-16 152 96)">
        {/* Solid rounded spine bar */}
        <rect x="46" y="64" width="212" height="22" rx="9" fill="#7c3aed" {...ST} />
        <line x1="60" y1="71" x2="240" y2="71" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" />

        {/* End guard teeth */}
        <rect x="46" y="76" width="9" height="54" rx="4" fill="#7c3aed" {...ST} />
        <rect x="249" y="76" width="9" height="54" rx="4" fill="#7c3aed" {...ST} />

        {/* Left half: wide-spaced detangling teeth */}
        {Array.from({ length: 8 }, (_, i) => {
          const tx = 62 + i * 11
          return <rect key={`w-${i}`} x={tx} y="84" width="5.5" height="44" rx="2.5" fill="#8b5cf6" {...ST_THIN} />
        })}

        {/* Right half: fine-spaced styling teeth */}
        {Array.from({ length: 14 }, (_, i) => {
          const tx = 154 + i * 6.6
          return <rect key={`f-${i}`} x={tx.toFixed(1)} y="84" width="3.8" height="44" rx="1.8" fill="#8b5cf6" {...ST_THIN} />
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'hair band': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={166} rx={84} ry={8} />
      {/* Secondary thin stretchy elastic hair tie ring on right */}
      <circle cx="216" cy="124" r="24" fill="none" stroke="#ec4899" strokeWidth="7" />
      <circle cx="216" cy="124" r="27.5" fill="none" {...ST_THIN} />
      <circle cx="216" cy="124" r="20.5" fill="none" {...ST_THIN} />
      <rect x="212" y="96" width="8" height="9" rx="2" fill="#fbbf24" {...ST_THIN} />

      {/* Plump 360-degree ruched satin scrunchie loop on left-center */}
      <g transform="translate(126, 92)">
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i * Math.PI * 2) / 14
          const px = Math.cos(a) * 38
          const py = Math.sin(a) * 38
          return <circle key={i} cx={px.toFixed(1)} cy={py.toFixed(1)} r="16" fill="#a855f7" {...ST} />
        })}
        <circle cx="0" cy="0" r="38" fill="none" stroke="#c084fc" strokeWidth="22" />
        {/* Ruffled fabric gather lines radiating around closed elastic center */}
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i * Math.PI * 2) / 14
          const x1 = Math.cos(a) * 22
          const y1 = Math.sin(a) * 22
          const x2 = Math.cos(a) * 46
          const y2 = Math.sin(a) * 46
          return <line key={i} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#6b21a8" strokeWidth="1.8" strokeLinecap="round" />
        })}
        {/* Closed elastic center opening */}
        <circle cx="0" cy="0" r="20" fill="#faf5ff" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'hair dye': (uid) => (
    <VocabSvgCanvas bg="#fdf4ff">
      <defs>
        <linearGradient id={`${uid}-strand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="45%" stopColor="#92400e" />
          <stop offset="62%" stopColor="#c026d3" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>
      </defs>
      <GroundShadow cx={112} cy={168} rx={64} ry={8} />
      {/* Salon color mixing bowl + squeeze applicator bottle on left */}
      <polygon points="68,66 74,42 80,66" fill="#f8fafc" {...ST} />
      <rect x="58" y="66" width="32" height="72" rx="6" fill="#a855f7" {...ST} />
      <path d="M 88 128 L 166 128 C 162 156 146 162 127 162 C 108 162 92 156 88 128 Z" fill="#334155" {...ST} />
      <ellipse cx="127" cy="128" rx="39" ry="9" fill="#c026d3" {...ST} />

      {/* Flowing S-curve lock of hair transforming from natural brown to vibrant violet-magenta */}
      <path
        d="M 206 24 C 182 48 232 82 204 116 C 188 136 198 156 218 166 C 234 152 226 132 234 114 C 254 78 214 48 228 24 Z"
        fill={`url(#${uid}-strand)`}
        {...ST}
      />

      {/* Salon tint brush painting purple hair color onto mid-strand */}
      <g transform="rotate(-22 176 92)">
        <polygon points="118,88 156,84 156,96" fill="#1e293b" {...ST_THIN} />
        <rect x="156" y="80" width="22" height="20" rx="3" fill="#334155" {...ST} />
        <rect x="178" y="81" width="18" height="18" fill="#d946ef" {...ST_THIN} />
      </g>

      <StarFourPoint cx={244} cy={134} r={7.5} fill="#d946ef" className="vv-anim-twinkle" />
      <StarFourPoint cx={186} cy={144} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'hair gel': () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={120} cy={166} rx={64} ry={8} />
      {/* Open wide styling tub of glossy translucent electric-aqua hair gel */}
      <rect x="64" y="96" width="112" height="62" rx="14" fill="#1e293b" {...ST} />
      <rect x="74" y="116" width="92" height="28" rx="6" fill="#0ea5e9" />
      <ellipse cx="120" cy="96" rx="52" ry="14" fill="#e0f2fe" {...ST} />

      {/* Glossy jelly swirl peak with suspended air bubbles */}
      <path
        d="M 76 96 C 82 72 110 72 122 54 C 128 66 122 76 136 76 C 152 76 162 84 164 96 C 146 106 94 106 76 96 Z"
        fill="#22d3ee"
        fillOpacity="0.88"
        {...ST}
      />
      <circle cx="106" cy="86" r="4" fill="#ecfeff" opacity="0.85" />
      <circle cx="136" cy="88" r="3" fill="#ecfeff" opacity="0.85" />
      <circle cx="120" cy="74" r="2.5" fill="#ecfeff" opacity="0.85" />

      {/* Styled, firm sculpted spiky hair silhouette on right */}
      <path
        d="M 192 142 C 190 116 196 96 188 78 C 204 82 210 92 212 96 C 214 76 212 58 222 46 C 228 64 230 82 228 92 C 238 76 246 66 256 62 C 252 84 246 100 242 108 C 252 102 260 98 268 98 C 258 120 244 138 228 144 Z"
        fill="#334155"
        {...ST}
      />
      {/* Wet-look gel shine streaks on spikes */}
      <path d="M 218 66 L 218 88" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 246 76 L 238 96" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'hair spray': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={170} rx={40} ry={7} />
      {/* Tall metallic aerosol hairspray canister on left */}
      <rect x="86" y="34" width="20" height="16" rx="4" fill="#ffffff" {...ST} />
      <circle cx="102" cy="42" r="2.2" fill="#1e2f47" />
      <path d="M 74 64 C 74 52 82 48 96 48 C 110 48 118 52 118 64 Z" fill="#cbd5e1" {...ST} />
      <rect x="74" y="64" width="44" height="100" rx="8" fill="#ec4899" {...ST} />
      <rect x="74" y="92" width="44" height="36" fill="#fbcfe8" {...ST_THIN} />
      <path d="M 84 110 Q 96 100 108 110 Q 96 120 84 110" fill="none" stroke="#be185d" strokeWidth="2.2" />

      {/* Cone of fine aerosol mist spraying onto glossy hair wave */}
      <path d="M 108 42 L 188 22 L 188 68 Z" fill="#bae6fd" opacity="0.38" />
      <line x1="112" y1="42" x2="178" y2="28" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 4" />
      <line x1="112" y1="42" x2="180" y2="44" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 4" />
      <line x1="112" y1="42" x2="176" y2="60" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 4" />
      <g className="vv-anim-steam">
        <circle cx="154" cy="38" r="4" fill="#7dd3fc" />
        <circle cx="172" cy="48" r="5" fill="#bae6fd" />
      </g>
      <g className="vv-anim-steam-2">
        <circle cx="166" cy="30" r="4.5" fill="#7dd3fc" />
        <circle cx="182" cy="38" r="3.5" fill="#38bdf8" />
      </g>

      {/* Glossy sculpted S-wave hairstyle holding firm on right */}
      <path
        d="M 196 34 C 238 34 252 68 232 98 C 216 122 226 146 250 156 C 218 158 194 138 198 106 C 202 78 182 58 196 34 Z"
        fill="#92400e"
        {...ST}
      />
      <path d="M 218 52 C 232 64 230 82 220 96" fill="none" stroke="#fde68a" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'hairbrush': () => (
    <VocabSvgCanvas bg="#fdf8f4">
      <GroundShadow cx={152} cy={166} rx={86} ry={8} />
      {/* Classic wooden oval cushioned paddle hairbrush */}
      <g transform="rotate(-28 152 96)">
        {/* Contoured wooden handle + oval paddle head */}
        <path
          d="M 138 108 L 166 108 L 162 172 C 162 182 142 182 142 172 Z"
          fill="#b47b4c"
          {...ST}
        />
        <circle cx="152" cy="166" r="4" fill="#fdf8f4" {...ST_THIN} />
        <ellipse cx="152" cy="68" rx="46" ry="56" fill="#b47b4c" {...ST} />
        {/* Dark pneumatic rubber air-cushion pad */}
        <ellipse cx="152" cy="68" rx="37" ry="46" fill="#334155" {...ST} />

        {/* Grid of pin bristles topped with round yellow massage ball tips */}
        {[
          [-18, -26], [0, -30], [18, -26],
          [-24, -10], [-8, -12], [8, -12], [24, -10],
          [-26, 6], [-9, 6], [9, 6], [26, 6],
          [-22, 22], [-7, 24], [8, 24], [22, 22],
        ].map(([dx, dy], idx) => {
          const bx = 152 + dx
          const by = 68 + dy
          return (
            <g key={idx}>
              <line x1={bx} y1={by} x2={bx - 5} y2={by - 9} stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx={bx - 5} cy={by - 9} r="3.2" fill="#fbbf24" {...ST_THIN} />
            </g>
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),
}

for(const [term,kind] of Object.entries({
  badge:'badge',brooch:'brooch',pin:'pin','blush / blusher (make-up)':'blush',
  blush:'blush',blusher:'blush',eyeliner:'eyeliner',eyeshadow:'eyeshadow',foundation:'foundation',mascara:'mascara',
})) LESSON_VECTORS[term]=()=> <Accessories16Context kind={kind}/>

export default LESSON_VECTORS
