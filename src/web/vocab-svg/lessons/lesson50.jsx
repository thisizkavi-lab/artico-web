import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 50: Beach (33 terms)
   Standard viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: The beach and sea
     ------------------------------------------------------------------------ */

  beach: (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-beach-sea`} x1="0" y1="78" x2="0" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="55%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>
        <linearGradient id={`${uid}-beach-sand`} x1="0" y1="98" x2="260" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f5d08a" />
        </linearGradient>
      </defs>

      <SunWithRays cx={252} cy={38} r={16} rayLen={6} />

      {/* Sea expanse on upper-right */}
      <rect x="0" y="82" width="304" height="110" fill={`url(#${uid}-beach-sea)`} />
      <path
        d="M 148 96 Q 176 90 204 96 T 260 96"
        stroke="#bae6fd"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 206 116 Q 232 110 258 116 T 298 116"
        stroke="#bae6fd"
        strokeWidth="2"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />

      {/* Shallow surf foam ribbon along diagonal shoreline */}
      <path
        d="M 0 92 Q 112 98 194 138 Q 248 164 294 192 L 0 192 Z"
        fill="#cffafe"
      />
      <path
        d="M 0 94 Q 112 100 194 140 Q 248 166 292 192"
        stroke="#ffffff"
        strokeWidth="5.5"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Golden sandy beach foreground */}
      <path
        d="M 0 102 Q 106 108 184 146 Q 236 171 276 192 L 0 192 Z"
        fill={`url(#${uid}-beach-sand)`}
        stroke="#d97706"
        strokeWidth="2"
      />
      <path d="M 22 146 Q 62 140 102 150" stroke="#eab308" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      <path d="M 54 172 Q 98 166 144 176" stroke="#eab308" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />

      {/* Curved coconut palm on left shore */}
      <path
        d="M 32 162 Q 36 112 64 56 L 73 60 Q 48 114 46 164 Z"
        fill="#a16207"
        {...ST}
      />
      <path d="M 38 138 L 47 140 M 43 116 L 52 119 M 50 94 L 59 98 M 58 74 L 66 78" stroke="#713f12" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 68 56 Q 36 38 16 56 Q 42 54 68 56 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 68 56 Q 52 24 28 28 Q 52 38 68 56 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 68 56 Q 88 22 114 34 Q 90 42 68 56 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 68 56 Q 104 42 122 64 Q 94 58 68 56 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 68 56 Q 74 74 56 86 Q 62 68 68 56 Z" fill="#15803d" {...ST_THIN} />
      <circle cx="65" cy="62" r="4.5" fill="#78350f" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="73" cy="63" r="4.5" fill="#78350f" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Small beach umbrella and coral starfish on the sand */}
      <ellipse cx="122" cy="154" rx="22" ry="6" fill="#0f172a" opacity="0.12" />
      <line x1="122" y1="153" x2="130" y2="114" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 102 116 Q 130 92 156 122 Z" fill="#ef4444" {...ST_THIN} />
      <path d="M 116 118 Q 130 96 143 120 Z" fill="#ffffff" {...ST_THIN} />

      {/* Starfish on the beach */}
      <polygon
        points="174,162 177,168 184,169 179,173 180,180 174,176 168,180 169,173 164,169 171,168"
        fill="#fb7185"
        stroke="#be123c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  crab: (uid) => (
    <VocabSvgCanvas bg="#fef8ec">
      <defs>
        <linearGradient id={`${uid}-crab-shell`} x1="152" y1="74" x2="152" y2="144" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="45%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      {/* Sandy ground ripples */}
      <path d="M 0 142 Q 82 134 162 142 T 304 140 L 304 192 L 0 192 Z" fill="#fde68a" opacity="0.55" />
      <path d="M 36 168 Q 88 162 140 168" stroke="#eab308" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M 184 164 Q 228 158 270 165" stroke="#eab308" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <GroundShadow cx={152} cy={154} rx={76} ry={10} opacity={0.12} />

      {/* Sideways scuttling crab */}
      <g className="vv-box vv-anim-wave">
        {/* Left 3 walking legs */}
        <path d="M 112 108 L 80 104 L 62 126" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 112 108 L 80 104 L 62 126" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 118 L 76 122 L 60 144" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 118 L 76 122 L 60 144" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 116 128 L 88 138 L 76 156" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 116 128 L 88 138 L 76 156" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Right 3 walking legs */}
        <path d="M 192 108 L 224 104 L 242 126" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 192 108 L 224 104 L 242 126" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 194 118 L 228 122 L 244 144" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 194 118 L 228 122 L 244 144" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 188 128 L 216 138 L 228 156" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 188 128 L 216 138 L 228 156" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Left raised snapping pincer claw */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '112px 92px' }}>
          <path d="M 112 92 Q 92 78 88 58" fill="none" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
          <path d="M 112 92 Q 92 78 88 58" fill="none" stroke="#ef4444" strokeWidth="7.5" strokeLinecap="round" />
          <path
            d="M 88 60 C 66 58 58 38 74 26 C 80 36 86 42 88 44 C 92 38 98 30 104 28 C 114 40 106 58 88 60 Z"
            fill="#ef4444"
            {...ST}
          />
          <path d="M 70 42 A 12 12 0 0 1 76 32" stroke="#fecaca" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Right raised snapping pincer claw */}
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '192px 92px' }}>
          <path d="M 192 92 Q 212 78 216 58" fill="none" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
          <path d="M 192 92 Q 212 78 216 58" fill="none" stroke="#ef4444" strokeWidth="7.5" strokeLinecap="round" />
          <path
            d="M 216 60 C 238 58 246 38 230 26 C 224 36 218 42 216 44 C 212 38 206 30 200 28 C 190 40 198 58 216 60 Z"
            fill="#ef4444"
            {...ST}
          />
          <path d="M 234 42 A 12 12 0 0 0 228 32" stroke="#fecaca" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Stalked eyes */}
        <line x1="136" y1="80" x2="134" y2="60" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <line x1="136" y1="80" x2="134" y2="60" stroke="#dc2626" strokeWidth="5.2" strokeLinecap="round" />
        <line x1="168" y1="80" x2="170" y2="60" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <line x1="168" y1="80" x2="170" y2="60" stroke="#dc2626" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="134" cy="56" r="7.5" fill="#ffffff" {...ST} />
        <circle cx="135" cy="56" r="3.6" fill="#1e2f47" />
        <circle cx="136.5" cy="54.5" r="1.3" fill="#ffffff" />
        <circle cx="170" cy="56" r="7.5" fill="#ffffff" {...ST} />
        <circle cx="169" cy="56" r="3.6" fill="#1e2f47" />
        <circle cx="170.5" cy="54.5" r="1.3" fill="#ffffff" />

        {/* Rounded crab carapace */}
        <ellipse cx="152" cy="108" rx="48" ry="32" fill={`url(#${uid}-crab-shell)`} {...ST} />
        <path
          d="M 118 96 A 38 24 0 0 1 174 86"
          stroke="#fed7aa"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Cute mouth & cheek spots */}
        <path d="M 142 114 Q 152 122 162 114" fill="none" {...ST} />
        <circle cx="128" cy="112" r="4" fill="#fca5a5" opacity="0.65" />
        <circle cx="176" cy="112" r="4" fill="#fca5a5" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  ocean: (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-ocean-depth`} x1="152" y1="68" x2="152" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="42%" stopColor="#1d4ed8" />
          <stop offset="78%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Open sky clouds on endless planetary horizon */}
      <path d="M 38 42 Q 48 32 62 38 Q 74 34 82 44 Z" fill="#ffffff" opacity="0.85" />
      <path d="M 222 36 Q 236 26 250 34 Q 262 30 270 40 Z" fill="#ffffff" opacity="0.85" />

      {/* Vast curved Earth-horizon ocean expanse */}
      <path
        d="M 0 78 Q 152 62 304 78 L 304 192 L 0 192 Z"
        fill={`url(#${uid}-ocean-depth)`}
      />
      <path d="M 0 78 Q 152 62 304 78" stroke="#7dd3fc" strokeWidth="2.2" />

      {/* Sunbeams penetrating deep pelagic water */}
      <polygon points="88,72 114,70 142,188 64,188" fill="#38bdf8" opacity="0.12" />
      <polygon points="186,70 210,72 246,188 176,188" fill="#38bdf8" opacity="0.1" />

      {/* Deep ocean swell lines */}
      <path
        d="M 22 102 Q 68 94 114 102 T 206 102 T 292 102"
        stroke="#38bdf8"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
        className="vv-anim-wave"
      />
      <path
        d="M 36 136 Q 92 128 148 136 T 264 136"
        stroke="#60a5fa"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
        className="vv-anim-wave-delay"
      />
      <path
        d="M 52 168 Q 122 160 192 168 T 282 168"
        stroke="#3b82f6"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.3"
      />

      {/* Majestic pelagic whale tail fluke & mist spout in open ocean */}
      <g className="vv-box vv-anim-float">
        <path d="M 146 58 Q 138 40 128 34" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 158 58 Q 166 40 176 34" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
        <path
          d="M 145 108 C 145 92 146 78 143 68 C 130 56 108 54 98 62 C 110 74 128 78 144 80 L 152 74 L 160 80 C 176 78 194 74 206 62 C 196 54 174 56 161 68 C 158 78 159 92 159 108 Z"
          fill="#334155"
          {...ST}
        />
        <path
          d="M 106 62 C 118 68 132 71 144 73 M 198 62 C 186 68 172 71 160 73"
          stroke="#94a3b8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
      <ellipse cx="152" cy="108" rx="28" ry="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  sand: (uid) => (
    <VocabSvgCanvas bg="#fdf8ee">
      <defs>
        <linearGradient id={`${uid}-sand-mound`} x1="120" y1="84" x2="120" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      {/* Background soft sand dunes */}
      <path d="M 0 144 Q 68 120 144 138 T 304 134 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 0 156 Q 92 142 184 156 T 304 152 L 304 192 L 0 192 Z" fill="#fcd34d" />

      {/* Trickling sand grains falling onto mound peak */}
      <circle cx="114" cy="56" r="2.6" fill="#d97706" className="vv-anim-drip" />
      <circle cx="120" cy="48" r="2.2" fill="#f59e0b" className="vv-anim-drip" />
      <circle cx="110" cy="62" r="2" fill="#b45309" className="vv-anim-drip" />

      {/* Foreground sculpted sand mound with wind ripples */}
      <GroundShadow cx={118} cy={166} rx={84} ry={10} opacity={0.12} />
      <path
        d="M 32 164 Q 78 148 96 106 Q 116 74 138 106 Q 160 146 206 164 Q 118 174 32 164 Z"
        fill={`url(#${uid}-sand-mound)`}
        {...ST}
      />
      <path d="M 116 88 Q 112 126 88 162" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
      <path d="M 68 150 Q 98 142 126 150" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      <path d="M 88 132 Q 114 126 138 134" stroke="#fef3c7" strokeWidth="2" strokeLinecap="round" opacity="0.75" />

      {/* Scattered fine sand granules around base */}
      {[48, 62, 78, 146, 168, 188, 202, 118].map((gx, i) => (
        <circle key={gx} cx={gx} cy={168 + (i % 3) * 4} r="1.8" fill="#b45309" opacity="0.65" />
      ))}

      {/* Magnified sand-grain callout loupe on upper right */}
      <line x1="136" y1="114" x2="188" y2="82" stroke="#1e2f47" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="222" cy="64" r="36" fill="#fffbeb" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="222" cy="64" r="31" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.4" />
      {/* Individual quartz and amber sand grains */}
      <polygon points="206,54 216,48 220,58 210,63" fill="#f59e0b" {...ST_THIN} />
      <polygon points="224,44 236,48 233,59 221,55" fill="#fde047" {...ST_THIN} />
      <polygon points="202,68 214,65 217,76 205,79" fill="#fcd34d" {...ST_THIN} />
      <polygon points="220,63 232,61 236,72 223,76" fill="#d97706" {...ST_THIN} />
      <polygon points="237,56 246,62 241,72 234,66" fill="#fef08a" {...ST_THIN} />
      <circle cx="218" cy="83" r="5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="232" cy="81" r="4" fill="#fde68a" {...ST_THIN} />
      <StarFourPoint cx={196} cy={36} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  sea: (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sea-water`} x1="0" y1="92" x2="0" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0891b2" />
          <stop offset="55%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      <SunWithRays cx={256} cy={36} r={15} rayLen={6} />

      {/* Coastal seagulls */}
      <path d="M 164 42 Q 170 35 176 42 Q 182 35 188 42" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 198 54 Q 203 49 208 54 Q 213 49 218 54" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Sparkling coastal sea */}
      <rect x="0" y="94" width="304" height="98" fill={`url(#${uid}-sea-water)`} />
      <line x1="0" y1="94" x2="304" y2="94" stroke="#0e7490" strokeWidth="2" />

      <path
        d="M 88 116 Q 118 108 148 116 T 208 116 T 268 116"
        stroke="#a5f3fc"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 64 144 Q 100 136 136 144 T 208 144 T 280 144"
        stroke="#cffafe"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />
      <path
        d="M 42 172 Q 86 164 130 172 T 218 172 T 292 172"
        stroke="#a5f3fc"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Sailboat floating on coastal sea */}
      <g className="vv-box vv-anim-float">
        <path d="M 186 60 L 186 92 L 206 92 Z" fill="#ffffff" {...ST_THIN} />
        <path d="M 183 66 L 183 92 L 169 92 Z" fill="#fef08a" {...ST_THIN} />
        <path d="M 166 92 L 209 92 L 202 100 L 173 100 Z" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Left rocky headland cliff & lighthouse framing the sea */}
      <path d="M 0 84 L 58 84 L 76 118 L 54 144 L 0 148 Z" fill="#64748b" {...ST} />
      <path d="M 0 80 Q 32 74 60 86 L 0 90 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 46 144 Q 68 140 86 148" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      {/* Lighthouse */}
      <polygon points="24,82 38,82 35,44 27,44" fill="#ffffff" {...ST_THIN} />
      <polygon points="25.5,68 36.5,68 35.8,56 26.2,56" fill="#ef4444" />
      <rect x="25" y="38" width="12" height="6" fill="#fef08a" {...ST_THIN} />
      <polygon points="23,38 39,38 31,30" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  shell: (uid) => (
    <VocabSvgCanvas bg="#fcf6eb">
      <defs>
        <linearGradient id={`${uid}-scallop`} x1="136" y1="38" x2="136" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="48%" stopColor="#fed7aa" />
          <stop offset="100%" stopColor="#fff7ed" />
        </linearGradient>
      </defs>

      <GroundShadow cx={148} cy={156} rx={84} ry={10} opacity={0.11} />

      {/* Centerpiece fluted scallop shell */}
      <g>
        {/* Bottom hinge ears (auricles) */}
        <polygon points="104,136 172,136 164,152 112,152" fill="#fdba74" {...ST} />
        {/* Scalloped fan body */}
        <path
          d="M 138 148 L 76 98 A 14 14 0 0 1 92 74 A 14 14 0 0 1 114 56 A 15 15 0 0 1 138 50 A 15 15 0 0 1 162 56 A 14 14 0 0 1 184 74 A 14 14 0 0 1 200 98 L 138 148 Z"
          fill={`url(#${uid}-scallop)`}
          {...ST}
        />
        {/* Radial ribs fanning from umbo */}
        <line x1="138" y1="146" x2="92" y2="74" {...ST_THIN} opacity="0.65" />
        <line x1="138" y1="146" x2="114" y2="56" {...ST_THIN} opacity="0.65" />
        <line x1="138" y1="146" x2="138" y2="50" {...ST_THIN} opacity="0.65" />
        <line x1="138" y1="146" x2="162" y2="56" {...ST_THIN} opacity="0.65" />
        <line x1="138" y1="146" x2="184" y2="74" {...ST_THIN} opacity="0.65" />
        {/* Pearlescent growth ring highlight */}
        <path
          d="M 96 96 A 48 48 0 0 1 180 96"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* Companion spiral conch shell on right */}
      <g transform="rotate(24 226 132)">
        <path
          d="M 226 102 L 242 134 Q 226 156 210 134 Z"
          fill="#fed7aa"
          {...ST}
        />
        <path d="M 220 116 Q 226 120 232 116" fill="none" {...ST_THIN} />
        <path d="M 215 126 Q 226 132 237 126" fill="none" {...ST_THIN} />
        <ellipse cx="226" cy="138" rx="6" ry="9" fill="#fb7185" {...ST_THIN} />
      </g>

      <StarFourPoint cx={82} cy={52} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={206} cy={58} r={5.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  waves: (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-wave-main`} x1="152" y1="44" x2="152" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
      </defs>

      {/* Distant rolling wave */}
      <g className="vv-anim-wave-delay">
        <path
          d="M -20 104 Q 36 74 88 96 T 196 90 T 324 98 L 324 192 L -20 192 Z"
          fill="#0369a1"
          {...ST}
        />
        <path
          d="M 16 86 Q 48 76 76 90 M 156 86 Q 186 76 214 90"
          stroke="#e0f2fe"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* Heroic curling barrel wave */}
      <g className="vv-anim-wave">
        <path
          d="M -20 144 Q 56 134 108 82 C 138 48 188 42 206 66 C 184 62 162 74 166 96 C 170 118 206 124 246 112 Q 286 100 324 118 L 324 192 L -20 192 Z"
          fill={`url(#${uid}-wave-main)`}
          {...ST}
        />
        {/* Shaded inner tube barrel */}
        <path
          d="M 156 64 C 178 52 198 56 206 66 C 184 64 164 76 168 98 C 152 88 148 74 156 64 Z"
          fill="#0c4a6e"
          opacity="0.45"
        />
        {/* Frothy white curling crest */}
        <path
          d="M 122 68 C 148 40 194 36 214 64 C 204 72 192 68 188 60 C 178 66 168 62 164 56 C 150 64 136 68 122 68 Z"
          fill="#ffffff"
          {...ST}
        />
        {/* Flowing water contour lines */}
        <path d="M 74 128 Q 114 104 138 74" fill="none" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 96 140 Q 132 118 152 94" fill="none" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Foreground foaming wave */}
      <g className="vv-anim-wave-delay">
        <path
          d="M -20 156 Q 32 138 78 154 T 176 150 T 274 154 T 324 148 L 324 192 L -20 192 Z"
          fill="#06b6d4"
          {...ST}
        />
        <path
          d="M -16 154 Q 32 136 78 152 T 176 148 T 274 152"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* Spray droplets */}
      <g className="vv-box vv-anim-float">
        <circle cx="224" cy="54" r="4" fill="#ffffff" {...ST_THIN} />
        <circle cx="236" cy="66" r="3" fill="#ffffff" {...ST_THIN} />
        <circle cx="218" cy="76" r="2.6" fill="#ffffff" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Beach activities
     ------------------------------------------------------------------------ */

  bodyboarding: (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-bb-sea`} x1="0" y1="88" x2="0" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>

      {/* Breaking wave background */}
      <path d="M 0 98 Q 76 74 152 94 T 304 92 L 304 192 L 0 192 Z" fill={`url(#${uid}-bb-sea)`} />
      <path
        d="M 18 92 Q 78 72 138 92"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Prone bodyboarder riding short rectangular boogie board */}
      <g className="vv-box vv-anim-float">
        {/* Kicking legs & swim flippers at left */}
        <path d="M 118 118 L 82 106 L 64 96" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 118 118 L 82 106 L 64 96" fill="none" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="78,104 54,88 48,100 74,110" fill="#2563eb" {...ST_THIN} />

        <path d="M 122 126 L 86 124 L 68 120" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 122 126 L 86 124 L 68 120" fill="none" stroke="#dfa378" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="82,122 56,114 54,126 80,128" fill="#3b82f6" {...ST_THIN} />

        {/* Kick splash */}
        <path d="M 44 96 Q 34 88 38 78 M 40 116 Q 28 116 30 106" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

        {/* Short squared-nose bodyboard (boogie board) */}
        <path
          d="M 110 128 Q 118 134 112 140 L 222 126 L 232 112 L 122 122 Q 116 125 110 128 Z"
          fill="#facc15"
          {...ST}
        />
        <path d="M 114 138 L 222 126 L 230 116" fill="none" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />

        {/* Prone swimmer torso in rashguard gripping front nose corners */}
        <rect x="112" y="110" width="32" height="18" rx="8" transform="rotate(-6 128 119)" fill="#1e3a8a" {...ST} />
        <path
          d="M 138 110 Q 168 102 192 108 L 190 124 L 140 126 Z"
          fill="#ef4444"
          {...ST}
        />
        {/* Arms holding front nose of bodyboard */}
        <path d="M 184 112 L 204 120 L 224 116" fill="none" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 184 112 L 204 120 L 224 116" fill="none" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Smiling head raised above nose */}
        <circle cx="196" cy="90" r="15" fill="#fbd3b4" {...ST} />
        <path d="M 181 86 Q 194 70 210 84 Q 200 80 181 86 Z" fill="#78350f" {...ST_THIN} />
        <circle cx="202" cy="89" r="2.1" fill="#1e2f47" />
        <path d="M 197 96 Q 202 100 206 95" fill="none" {...ST_THIN} />
      </g>

      {/* Foreground whitewash foam rushing under board */}
      <path
        d="M 88 144 Q 134 134 178 142 T 264 136"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />
    </VocabSvgCanvas>
  ),

  sandcastle: (uid) => (
    <VocabSvgCanvas bg="#eaf4ff">
      <defs>
        <linearGradient id={`${uid}-castle-sand`} x1="152" y1="42" x2="152" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      {/* Distant turquoise sea & beach ground */}
      <rect x="0" y="116" width="304" height="20" fill="#38bdf8" />
      <rect x="0" y="132" width="304" height="60" fill="#fef3c7" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#ffffff" strokeWidth="3" />

      {/* Water-filled moat ring */}
      <ellipse cx="152" cy="158" rx="94" ry="15" fill="#38bdf8" stroke="#ca8a04" strokeWidth="2.2" />
      <ellipse cx="152" cy="155" rx="76" ry="10" fill="#fde68a" />

      {/* Fluttering red pennant on top spire */}
      <line x1="152" y1="16" x2="152" y2="42" {...ST} />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 22px' }}>
        <polygon points="152,17 178,24 152,31" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Upper central tower & conical roof */}
      <rect x="134" y="48" width="36" height="28" fill={`url(#${uid}-castle-sand)`} {...ST} />
      <polygon points="130,48 174,48 152,32" fill="#f59e0b" {...ST} />

      {/* Connecting curtain wall */}
      <rect x="98" y="96" width="108" height="60" fill={`url(#${uid}-castle-sand)`} {...ST} />

      {/* Left crenelated turret */}
      <path
        d="M 74 82 L 82 82 L 82 90 L 90 90 L 90 82 L 98 82 L 98 90 L 106 90 L 106 82 L 114 82 L 114 156 L 74 156 Z"
        fill={`url(#${uid}-castle-sand)`}
        {...ST}
      />
      <path d="M 90 116 L 90 106 A 4 4 0 0 1 98 106 L 98 116 Z" fill="#78350f" {...ST_THIN} />

      {/* Right crenelated turret */}
      <path
        d="M 190 82 L 198 82 L 198 90 L 206 90 L 206 82 L 214 82 L 214 90 L 222 90 L 222 82 L 230 82 L 230 156 L 190 156 Z"
        fill={`url(#${uid}-castle-sand)`}
        {...ST}
      />
      <path d="M 206 116 L 206 106 A 4 4 0 0 1 214 106 L 214 116 Z" fill="#78350f" {...ST_THIN} />

      {/* Central keep with battlements & arched gate */}
      <path
        d="M 120 72 L 130 72 L 130 80 L 140 80 L 140 72 L 152 72 L 152 80 L 164 80 L 164 72 L 174 72 L 174 80 L 184 80 L 184 156 L 120 156 Z"
        fill={`url(#${uid}-castle-sand)`}
        {...ST}
      />
      <path d="M 138 156 L 138 130 A 14 14 0 0 1 166 130 L 166 156 Z" fill="#78350f" {...ST} />
      {/* Tiny pink shell ornament over gate */}
      <circle cx="152" cy="102" r="6" fill="#fda4af" {...ST_THIN} />

      {/* Soft sand base mound */}
      <path d="M 64 156 Q 152 164 240 156" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  sunbathing: (uid) => (
    <VocabSvgCanvas bg="#fef9e7">
      <defs>
        <linearGradient id={`${uid}-sunbeam`} x1="68" y1="42" x2="196" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Sea & beach horizon */}
      <rect x="0" y="106" width="304" height="22" fill="#38bdf8" />
      <rect x="0" y="128" width="304" height="64" fill="#fde68a" />
      <line x1="0" y1="128" x2="304" y2="128" stroke="#ffffff" strokeWidth="3" />

      {/* Warm golden sunbeams shining onto sunbather */}
      <polygon
        points="68,42 96,34 268,166 102,166"
        fill={`url(#${uid}-sunbeam)`}
        className="vv-box vv-anim-dawn-glow"
      />
      <SunWithRays cx={68} cy={42} r={21} rayLen={9} />

      {/* Reclining beach lounger / striped towel */}
      <GroundShadow cx={182} cy={166} rx={82} ry={9} opacity={0.13} />
      <path d="M 102 158 L 134 114 L 146 118 L 116 158 Z" fill="#ffffff" {...ST} />
      <rect x="114" y="148" width="144" height="10" rx="4" fill="#ffffff" {...ST} />
      <line x1="130" y1="158" x2="124" y2="168" {...ST} />
      <line x1="238" y1="158" x2="244" y2="168" {...ST} />

      {/* Striped coral towel pad */}
      <path d="M 118 148 L 138 118 L 146 122 L 128 148 L 252 148 L 252 153 L 118 153 Z" fill="#fb7185" {...ST_THIN} />

      {/* Relaxed person sunbathing with sunglasses */}
      <g>
        {/* Stretched legs */}
        <path d="M 178 142 L 238 143" stroke="#1e2f47" strokeWidth="15" strokeLinecap="round" />
        <path d="M 238 143 L 244 133" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
        <path d="M 178 142 L 238 143" stroke="#fbd3b4" strokeWidth="10.5" strokeLinecap="round" />
        <path d="M 238 143 L 244 133" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />

        {/* Swim trunks & sun-warmed torso */}
        <rect x="164" y="134" width="24" height="14" rx="5" fill="#2563eb" {...ST} />
        <path d="M 138 122 L 168 136 L 164 146 L 132 132 Z" fill="#fbd3b4" {...ST} />

        {/* Relaxed arm behind head */}
        <path d="M 144 126 L 124 112 L 136 106" fill="none" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 144 126 L 124 112 L 136 106" fill="none" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Head with cool dark sunglasses facing sun */}
        <circle cx="136" cy="106" r="13" fill="#fbd3b4" {...ST} />
        <rect x="127" y="99" width="8" height="5.5" rx="2" fill="#0f172a" />
        <rect x="137" y="99" width="8" height="5.5" rx="2" fill="#0f172a" />
        <line x1="135" y1="101" x2="137" y2="101" stroke="#0f172a" strokeWidth="1.8" />
        <path d="M 134 111 Q 139 114 143 110" fill="none" {...ST_THIN} />
      </g>

      <StarFourPoint cx={188} cy={88} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={106} r={5.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  surfing: (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-surf-wave`} x1="120" y1="34" x2="180" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      {/* Big curling ocean wave */}
      <path
        d="M 0 58 C 48 28 118 30 144 62 C 114 58 92 78 98 106 C 104 134 152 146 304 126 L 304 192 L 0 192 Z"
        fill={`url(#${uid}-surf-wave)`}
        {...ST}
      />
      <path
        d="M 48 40 C 88 28 128 36 148 62 C 134 68 120 62 114 54 C 98 60 84 54 78 48 Z"
        fill="#ffffff"
        {...ST}
        className="vv-anim-wave"
      />

      {/* Upright surfer carving dynamically on pointed surfboard */}
      <g className="vv-box vv-anim-float">
        {/* Tail spray */}
        <path
          d="M 110 148 Q 84 152 74 136 Q 94 138 114 140 Z"
          fill="#ffffff"
          {...ST_THIN}
        />

        {/* Sleek pointed surfboard */}
        <path
          d="M 106 144 C 134 126 184 108 236 106 C 198 132 146 148 112 152 Z"
          fill="#ffffff"
          {...ST}
        />
        <path
          d="M 122 146 C 154 134 192 120 226 110"
          fill="none"
          stroke="#ef4444"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Bent legs in athletic surf stance */}
        <path d="M 156 102 L 140 118 L 144 136" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 156 102 L 140 118 L 144 136" fill="none" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 168 102 L 184 114 L 182 128" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 168 102 L 184 114 L 182 128" fill="none" stroke="#fbd3b4" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Boardshorts & sporty rashguard */}
        <path d="M 148 94 L 176 94 L 180 110 L 144 110 Z" fill="#1e3a8a" {...ST} />
        <path d="M 150 68 L 174 68 L 176 96 L 148 96 Z" fill="#f97316" {...ST} />

        {/* Outstretched balance arms */}
        <path d="M 150 74 L 122 68" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 150 74 L 122 68" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <path d="M 174 74 L 204 66" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 174 74 L 204 66" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />

        {/* Smiling head */}
        <circle cx="164" cy="52" r="13" fill="#fbd3b4" {...ST} />
        <path d="M 151 48 Q 162 34 177 46 Q 166 44 151 48 Z" fill="#78350f" {...ST_THIN} />
        <circle cx="169" cy="52" r="2" fill="#1e2f47" />
        <path d="M 163 58 Q 168 62 172 58" fill="none" {...ST_THIN} />
      </g>

      <path
        d="M 36 168 Q 92 156 148 168 T 268 166"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Beach gear and belongings
     ------------------------------------------------------------------------ */

  'beach ball': (uid) => (
    <VocabSvgCanvas bg="#f2f8ff">
      <defs>
        <clipPath id={`${uid}-ball-clip`}>
          <circle cx="152" cy="88" r="52" />
        </clipPath>
      </defs>

      {/* Soft beach sand strip */}
      <path d="M 0 150 Q 152 140 304 150 L 304 192 L 0 192 Z" fill="#fde68a" opacity="0.65" />
      <GroundShadow cx={152} cy={162} rx={42} ry={8} opacity={0.14} />

      {/* Bouncing colorful 6-panel inflatable beach ball */}
      <g className="vv-box vv-anim-bounce">
        <g clipPath={`url(#${uid}-ball-clip)`}>
          <circle cx="152" cy="88" r="52" fill="#ffffff" />
          {/* Red panel */}
          <path d="M 166 52 C 132 42 98 62 96 100 C 116 124 146 136 162 142 C 142 114 144 76 166 52 Z" fill="#ef4444" {...ST_THIN} />
          {/* Blue panel */}
          <path d="M 166 52 C 182 78 178 118 162 142 C 194 134 212 104 204 72 C 196 52 180 44 166 52 Z" fill="#2563eb" {...ST_THIN} />
          {/* Yellow panel */}
          <path d="M 166 52 C 154 32 126 30 108 48 C 128 44 148 44 166 52 Z" fill="#facc15" {...ST_THIN} />
          {/* Panel seam lines */}
          <path d="M 166 52 C 142 76 140 114 162 142" fill="none" {...ST} />
          <path d="M 166 52 C 182 78 178 116 162 142" fill="none" {...ST} />
          <path d="M 166 52 C 134 44 104 62 98 98" fill="none" {...ST} />
          <path d="M 166 52 C 190 52 206 72 202 102" fill="none" {...ST} />

          {/* Polar white patch & valve */}
          <circle cx="166" cy="52" r="10.5" fill="#ffffff" {...ST} />
          <circle cx="166" cy="52" r="2.5" fill="#94a3b8" />

          {/* Subtle underside shadow & glossy specular highlight */}
          <path d="M 102 108 A 52 52 0 0 0 198 112 A 58 46 0 0 1 102 108 Z" fill="#0f172a" opacity="0.08" />
          <ellipse cx="128" cy="62" rx="14" ry="7" transform="rotate(-32 128 62)" fill="#ffffff" opacity="0.6" />
        </g>
        <circle cx="152" cy="88" r="52" fill="none" {...ST} strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'beach chair': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <path d="M 0 138 Q 152 130 304 138 L 304 192 L 0 192 Z" fill="#fde68a" />
      <GroundShadow cx={154} cy={158} rx={68} ry={10} opacity={0.13} />

      {/* Low-slung portable tubular aluminum beach chair on sand */}
      {/* Rear folding support leg */}
      <path d="M 116 94 L 92 148 L 138 148" fill="none" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 116 94 L 92 148 L 138 148" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Tilted striped backrest frame */}
      <path
        d="M 102 36 L 166 36 L 182 118 L 118 118 Z"
        fill="#0ea5e9"
        {...ST}
      />
      <polygon points="105,52 169,52 173,70 109,70" fill="#ffffff" {...ST_THIN} />
      <polygon points="112,86 176,86 179,104 115,104" fill="#ffffff" {...ST_THIN} />
      {/* Padded headrest pillow bar */}
      <rect x="108" y="40" width="52" height="11" rx="5.5" fill="#0284c7" {...ST_THIN} />

      {/* Low horizontal seat pan */}
      <polygon points="118,118 182,118 212,130 146,130" fill="#0284c7" {...ST} />
      <polygon points="132,123 196,123 204,127 140,127" fill="#ffffff" />

      {/* Front tubular U-legs resting directly on sand */}
      <path
        d="M 146 130 L 146 154 L 208 154 L 208 130"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 146 130 L 146 154 L 208 154 L 208 130"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="5.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Molded armrests & side frame */}
      <line x1="112" y1="98" x2="146" y2="150" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <line x1="112" y1="98" x2="146" y2="150" stroke="#cbd5e1" strokeWidth="4.8" strokeLinecap="round" />
      <rect x="104" y="92" width="48" height="9" rx="4.5" fill="#1e3a8a" {...ST} />
      <rect x="168" y="90" width="46" height="8.5" rx="4.2" fill="#1e3a8a" {...ST} />
    </VocabSvgCanvas>
  ),

  'bucket and shovel / pail and shovel': (uid) => (
    <VocabSvgCanvas bg="#f4f9ff">
      <defs>
        <linearGradient id={`${uid}-pail-body`} x1="82" y1="74" x2="164" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="45%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      <path d="M 0 140 Q 152 132 304 140 L 304 192 L 0 192 Z" fill="#fde68a" />
      <GroundShadow cx={154} cy={160} rx={84} ry={10} opacity={0.13} />

      {/* Plastic beach bucket / pail filled with golden sand */}
      <g>
        {/* Peak of sand inside bucket */}
        <path d="M 86 76 Q 124 46 162 76 Z" fill="#fbbf24" {...ST} />
        <path d="M 102 68 Q 122 56 142 68" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" />

        {/* Trapezoidal bucket body */}
        <polygon points="84,78 164,78 152,156 96,156" fill={`url(#${uid}-pail-body)`} {...ST} />
        {/* Decorative yellow wave stripe on bucket */}
        <path
          d="M 89 112 Q 106 104 124 112 T 159 112"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Specular vertical sheen */}
        <line x1="98" y1="86" x2="105" y2="148" stroke="#fecaca" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

        {/* Rolled top rim collar */}
        <rect x="78" y="70" width="92" height="11" rx="5.5" fill="#dc2626" {...ST} />

        {/* Curved white bail handle */}
        <path
          d="M 82 76 C 82 126 166 126 166 76"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 82 76 C 82 126 166 126 166 76"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <circle cx="84" cy="76" r="3.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="164" cy="76" r="3.5" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Bright blue plastic beach shovel / spade planted in sand mound */}
      <g transform="rotate(14 214 104)">
        {/* D-grip handle */}
        <path
          d="M 200 38 L 228 38 L 224 56 L 204 56 Z"
          fill="#0284c7"
          {...ST}
        />
        <rect x="206" y="43" width="16" height="7" rx="3" fill="#f4f9ff" {...ST_THIN} />
        {/* Shaft */}
        <rect x="210" y="56" width="8" height="54" fill="#38bdf8" {...ST} />
        {/* Scooped shovel blade */}
        <path
          d="M 194 108 L 234 108 L 232 144 Q 214 160 196 144 Z"
          fill="#0ea5e9"
          {...ST}
        />
        <path d="M 204 116 L 204 140" stroke="#bae6fd" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Small sand heap over shovel tip */}
      <path d="M 176 158 Q 204 140 232 158 Z" fill="#fbbf24" {...ST} />
    </VocabSvgCanvas>
  ),

  cooler: (uid) => (
    <VocabSvgCanvas bg="#f0f7ff">
      <defs>
        <linearGradient id={`${uid}-cooler-box`} x1="76" y1="80" x2="228" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      <path d="M 0 144 Q 152 136 304 144 L 304 192 L 0 192 Z" fill="#fde68a" opacity="0.65" />
      <GroundShadow cx={152} cy={162} rx={82} ry={10} opacity={0.14} />

      {/* Cool frosty mist rising from ice */}
      <path d="M 118 68 Q 114 52 120 42" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 176 66 Q 182 50 174 40" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Propped-open white insulated cooler lid */}
      <g transform="rotate(-11 82 82)">
        <rect x="76" y="60" width="152" height="20" rx="6" fill="#ffffff" {...ST} />
        <line x1="84" y1="74" x2="220" y2="74" stroke="#cbd5e1" strokeWidth="2.2" />
      </g>

      {/* Chilled drink bottles & translucent ice cubes peeking out */}
      <g>
        {/* Orange soda bottle */}
        <rect x="130" y="56" width="16" height="28" rx="4" fill="#f97316" {...ST_THIN} />
        <rect x="133" y="50" width="10" height="6" rx="2" fill="#dc2626" {...ST_THIN} />
        {/* Green sparkling bottle */}
        <rect x="166" y="58" width="15" height="26" rx="4" fill="#16a34a" {...ST_THIN} />
        <rect x="169" y="52" width="9" height="6" rx="2" fill="#facc15" {...ST_THIN} />
        {/* Ice cubes */}
        <rect x="94" y="70" width="18" height="16" rx="4" transform="rotate(-12 103 78)" fill="#cffafe" {...ST_THIN} />
        <rect x="112" y="72" width="18" height="16" rx="4" transform="rotate(8 121 80)" fill="#e0f2fe" {...ST_THIN} />
        <rect x="146" y="70" width="19" height="16" rx="4" transform="rotate(-6 155 78)" fill="#cffafe" {...ST_THIN} />
        <rect x="184" y="71" width="18" height="16" rx="4" transform="rotate(14 193 79)" fill="#e0f2fe" {...ST_THIN} />
        <rect x="200" y="73" width="16" height="14" rx="3" fill="#bae6fd" {...ST_THIN} />
      </g>

      {/* Side carry handles */}
      <path d="M 76 96 L 64 96 L 64 114 L 76 114" fill="#ffffff" {...ST} />
      <path d="M 228 96 L 240 96 L 240 114 L 228 114" fill="#ffffff" {...ST} />

      {/* Main insulated blue cooler chest */}
      <rect x="76" y="82" width="152" height="76" rx="8" fill={`url(#${uid}-cooler-box)`} {...ST} />
      {/* White upper lip rim */}
      <rect x="74" y="80" width="156" height="10" rx="4" fill="#ffffff" {...ST} />
      {/* Ribbed body grooves, latch & drain plug */}
      <line x1="92" y1="108" x2="212" y2="108" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="92" y1="138" x2="212" y2="138" stroke="#1e40af" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="144" y="86" width="16" height="12" rx="3" fill="#e2e8f0" {...ST_THIN} />
      <circle cx="214" cy="146" r="4" fill="#ffffff" {...ST_THIN} />

      <StarFourPoint cx={206} cy={48} r={6} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'deck chair': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Calm seaside horizon & wooden deck planks */}
      <rect x="0" y="114" width="304" height="28" fill="#38bdf8" />
      <rect x="0" y="142" width="304" height="50" fill="#d6a87c" />
      <line x1="0" y1="142" x2="304" y2="142" {...ST} />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#a67548" strokeWidth="1.6" />
      <line x1="0" y1="175" x2="304" y2="175" stroke="#a67548" strokeWidth="1.6" />

      <GroundShadow cx={154} cy={158} rx={68} ry={8} opacity={0.16} />

      {/* Classic folding wooden X-frame seaside deck chair with striped sling */}
      {/* Far-side wooden frame struts */}
      <line x1="112" y1="148" x2="202" y2="34" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
      <line x1="112" y1="148" x2="202" y2="34" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="104" y1="102" x2="208" y2="148" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
      <line x1="104" y1="102" x2="208" y2="148" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />

      {/* Continuous sagging red-and-cream striped canvas sling */}
      <path
        d="M 176 38 L 202 34 C 186 88 156 122 104 102 L 86 110 C 138 130 164 96 176 38 Z"
        fill="#fef3c7"
        {...ST}
      />
      {/* Bold classic seaside red sling stripes */}
      <path
        d="M 183 37 L 192 35.5 C 176 89 146 123 95 106 L 91 108 C 142 125 170 91 183 37 Z"
        fill="#ef4444"
      />
      <path
        d="M 196 35 L 201 34 C 185 88 155 122 104 102 L 100 104 C 151 124 180 90 196 35 Z"
        fill="#ef4444"
      />

      {/* Near-side wooden X-frame struts + rear adjustment prop */}
      <line x1="154" y1="154" x2="168" y2="86" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
      <line x1="154" y1="154" x2="168" y2="86" stroke="#9a6234" strokeWidth="5.8" strokeLinecap="round" />

      <line x1="94" y1="156" x2="178" y2="38" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <line x1="94" y1="156" x2="178" y2="38" stroke="#b47b4c" strokeWidth="6.6" strokeLinecap="round" />

      <line x1="86" y1="110" x2="192" y2="156" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <line x1="86" y1="110" x2="192" y2="156" stroke="#c88d58" strokeWidth="6.6" strokeLinecap="round" />

      {/* Brass pivot rivet at X-joint */}
      <circle cx="131" cy="104" r="3" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  kite: () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Fluffy sky clouds & breeze lines */}
      <path d="M 32 52 Q 46 38 62 46 Q 76 38 88 52 Z" fill="#ffffff" opacity="0.88" />
      <path d="M 218 42 Q 232 28 248 38 Q 262 32 272 44 Z" fill="#ffffff" opacity="0.88" />
      <path
        d="M 66 96 Q 94 88 118 96"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Taut kite string down to handheld spool */}
      <path d="M 48 164 Q 98 138 158 82" fill="none" stroke="#475569" strokeWidth="1.9" strokeDasharray="3 2" />
      <rect x="30" y="156" width="26" height="14" rx="4" transform="rotate(-24 43 163)" fill="#ef4444" {...ST} />
      <line x1="26" y1="168" x2="60" y2="152" {...ST} strokeWidth="3.5" />

      {/* Soaring colorful diamond kite with ribbon bow tail */}
      <g className="vv-box vv-anim-float">
        {/* Fluttering tail cord & 4 colorful bow-ties */}
        <path
          d="M 142 122 Q 168 148 196 142 T 248 164"
          fill="none"
          {...ST}
        />
        {[
          { x: 162, y: 138, c: '#ef4444' },
          { x: 190, y: 143, c: '#facc15' },
          { x: 218, y: 148, c: '#06b6d4' },
          { x: 242, y: 160, c: '#a855f7' },
        ].map((b, idx) => (
          <polygon
            key={idx}
            points={`${b.x - 8},${b.y - 5} ${b.x},${b.y} ${b.x - 8},${b.y + 5} ${b.x + 8},${b.y - 5} ${b.x},${b.y} ${b.x + 8},${b.y + 5}`}
            fill={b.c}
            {...ST_THIN}
          />
        ))}

        {/* 4-quadrant diamond kite tilted into the breeze */}
        <g transform="rotate(20 162 72)">
          <polygon points="162,20 124,66 162,66" fill="#ef4444" {...ST} />
          <polygon points="162,20 200,66 162,66" fill="#facc15" {...ST} />
          <polygon points="162,126 124,66 162,66" fill="#3b82f6" {...ST} />
          <polygon points="162,126 200,66 162,66" fill="#22c55e" {...ST} />
          {/* Wooden cross-spars */}
          <line x1="162" y1="20" x2="162" y2="126" {...ST} />
          <path d="M 124 66 Q 162 58 200 66" fill="none" {...ST} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'picnic basket': (uid) => (
    <VocabSvgCanvas bg="#fbf8f1">
      <defs>
        <linearGradient id={`${uid}-wicker`} x1="80" y1="82" x2="224" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eab676" />
          <stop offset="100%" stopColor="#c27d38" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={162} rx={80} ry={10} opacity={0.13} />

      {/* Arched woven wicker top handle */}
      <path
        d="M 134 84 C 134 26 170 26 170 84"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M 134 84 C 134 26 170 26 170 84"
        fill="none"
        stroke="#b46f2c"
        strokeWidth="8.5"
        strokeLinecap="round"
      />

      {/* Picnic treats peeking from right half */}
      <g>
        {/* Golden baguette */}
        <rect x="176" y="54" width="20" height="36" rx="10" transform="rotate(22 186 72)" fill="#f59e0b" {...ST} />
        <line x1="182" y1="62" x2="192" y2="66" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="178" y1="70" x2="188" y2="74" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" />
        {/* Red apple */}
        <circle cx="164" cy="76" r="11" fill="#ef4444" {...ST} />
        <path d="M 164 65 Q 168 58 173 61" fill="none" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Right split hinged lid propped open */}
      <g transform="rotate(-24 156 82)">
        <rect x="156" y="72" width="72" height="12" rx="5" fill="#d9954c" {...ST} />
      </g>

      {/* Main woven wicker basket body */}
      <polygon points="76,86 228,86 214,156 90,156" fill={`url(#${uid}-wicker)`} {...ST} />

      {/* Woven wicker texture lattice */}
      <line x1="82" y1="106" x2="222" y2="106" stroke="#854d0e" strokeWidth="1.8" opacity="0.55" />
      <line x1="86" y1="124" x2="218" y2="124" stroke="#854d0e" strokeWidth="1.8" opacity="0.55" />
      <line x1="88" y1="142" x2="216" y2="142" stroke="#854d0e" strokeWidth="1.8" opacity="0.55" />
      {[104, 124, 144, 164, 184, 204].map((wx) => (
        <line key={wx} x1={wx} y1="92" x2={wx} y2="154" stroke="#854d0e" strokeWidth="1.8" opacity="0.45" />
      ))}

      {/* Red-and-white gingham cloth ruffle overhang */}
      <path
        d="M 74 84 L 230 84 L 228 96 Q 214 102 200 94 Q 184 102 168 94 Q 152 102 136 94 Q 120 102 104 94 Q 88 102 76 96 Z"
        fill="#ffffff"
        {...ST}
      />
      {[84, 108, 132, 156, 180, 204].map((gx) => (
        <rect key={gx} x={gx} y="85" width="12" height="9" fill="#ef4444" opacity="0.85" />
      ))}

      {/* Left closed lid flap & leather buckle strap */}
      <rect x="74" y="74" width="80" height="12" rx="5" fill="#d9954c" {...ST} />
      <rect x="108" y="74" width="12" height="32" rx="3" fill="#78350f" {...ST_THIN} />
      <rect x="106" y="92" width="16" height="9" rx="2" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'picnic blanket': (uid) => (
    <VocabSvgCanvas bg="#f7eed8">
      <defs>
        <clipPath id={`${uid}-gingham-clip`}>
          <polygon points="74,58 230,58 268,148 36,148" />
        </clipPath>
      </defs>

      {/* Soft sand & grass tufts */}
      <path d="M 24 58 L 20 46 M 28 58 L 30 44 M 32 58 L 38 48" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
      <GroundShadow cx={152} cy={154} rx={116} ry={9} opacity={0.14} />

      {/* Fringe tassels on left and right edges */}
      {[72, 88, 104, 120, 136].map((fy, i) => (
        <g key={fy}>
          <line x1={68 - i * 7} y1={fy} x2={56 - i * 7} y2={fy + 2} stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          <line x1={68 - i * 7} y1={fy} x2={56 - i * 7} y2={fy + 2} {...ST_THIN} />
          <line x1={236 + i * 7} y1={fy} x2={248 + i * 7} y2={fy + 2} stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          <line x1={236 + i * 7} y1={fy} x2={248 + i * 7} y2={fy + 2} {...ST_THIN} />
        </g>
      ))}

      {/* Perspective spread red-and-white checkered gingham blanket */}
      <g clipPath={`url(#${uid}-gingham-clip)`}>
        <rect x="30" y="54" width="244" height="100" fill="#ffffff" />
        {/* Horizontal red gingham stripes */}
        {[58, 80, 104, 128].map((ry) => (
          <rect key={ry} x="30" y={ry} width="244" height="12" fill="#ef4444" opacity="0.45" />
        ))}
        {/* Perspective radial vertical red gingham stripes */}
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
          const topX = 152 + k * 24
          const botX = 152 + k * 34
          return (
            <polygon
              key={k}
              points={`${topX - 6},54 ${topX + 6},54 ${botX + 9},152 ${botX - 9},152`}
              fill="#ef4444"
              opacity="0.55"
            />
          )
        })}
      </g>
      <polygon points="74,58 230,58 268,148 36,148" fill="none" {...ST} />

      {/* Artfully folded bottom-right corner flap */}
      <polygon points="222,148 268,148 254,116" fill="#fecaca" {...ST} />

      {/* Small picnic plate & orange on corner for scale */}
      <ellipse cx="102" cy="84" rx="18" ry="8" fill="#ffffff" {...ST_THIN} />
      <circle cx="104" cy="80" r="6" fill="#f97316" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  shade: () => (
    <VocabSvgCanvas bg="#fef9c3">
      {/* Bright sunlit beach ground */}
      <path d="M 0 124 Q 152 118 304 124 L 304 192 L 0 192 Z" fill="#fde047" />
      <line x1="0" y1="124" x2="304" y2="124" stroke="#eab308" strokeWidth="2" />

      {/* Hot sun on top-left */}
      <SunWithRays cx={44} cy={38} r={19} rayLen={8} />

      {/* Dashed sun-ray boundary showing light blocked by canopy */}
      <line x1="64" y1="50" x2="274" y2="148" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.75" />

      {/* Cool dark shadow pool (shade) cast across hot sand */}
      <ellipse cx="202" cy="154" rx="76" ry="20" fill="#334155" opacity="0.55" />
      <ellipse cx="202" cy="154" rx="76" ry="20" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 3" />

      {/* Palm tree blocking the hot sun */}
      <path d="M 104 156 Q 108 106 116 58 L 126 58 Q 120 106 118 156 Z" fill="#92400e" {...ST} />
      <path d="M 120 58 Q 84 36 68 58 Q 94 56 120 58 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 120 58 Q 98 22 76 28 Q 102 40 120 58 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 120 58 Q 146 22 172 36 Q 146 44 120 58 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 120 58 Q 160 44 176 68 Q 148 60 120 58 Z" fill="#16a34a" {...ST_THIN} />

      {/* Focal indicator pointing directly into the cool shade */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={206} y1={84} x2={206} y2={132} color="#2563eb" width={3.8} head={10} />
      </g>
      <ellipse cx="206" cy="154" rx="26" ry="7" fill="none" stroke="#60a5fa" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  towel: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={156} rx={94} ry={11} opacity={0.12} />

      {/* Left twisted cotton fringe tassels */}
      {[88, 100, 112, 124, 136].map((ty, idx) => (
        <g key={ty}>
          <line x1={62 - idx * 3} y1={ty} x2={46 - idx * 3} y2={ty + 3} stroke="#1e2f47" strokeWidth="6.8" strokeLinecap="round" />
          <line x1={62 - idx * 3} y1={ty} x2={46 - idx * 3} y2={ty + 3} stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      ))}

      {/* Flat unrolled plush cabana striped towel section */}
      <polygon points="66,82 214,82 204,146 52,146" fill="#ffffff" {...ST} />
      <polygon points="82,82 108,82 98,146 72,146" fill="#14b8a6" {...ST_THIN} />
      <polygon points="130,82 156,82 146,146 120,146" fill="#14b8a6" {...ST_THIN} />
      <polygon points="178,82 204,82 194,146 168,146" fill="#14b8a6" {...ST_THIN} />
      {/* Woven dobby border seam */}
      <line x1="70" y1="84" x2="56" y2="144" stroke="#0d9488" strokeWidth="2" strokeDasharray="3 3" />

      {/* Plump rolled cylinder bolster at right end */}
      <path
        d="M 198 64 L 244 64 A 14 41 0 0 1 244 146 L 198 146 Z"
        fill="#0d9488"
        {...ST}
      />
      <path d="M 212 64 L 228 64 L 228 146 L 212 146 Z" fill="#ffffff" {...ST_THIN} />

      {/* Spiral cloth layers on circular bolster end-cap */}
      <ellipse cx="244" cy="105" rx="14" ry="41" fill="#ccfbf1" {...ST} />
      <path
        d="M 244 105 C 248 92 252 96 250 112 C 247 128 238 126 238 104 C 238 80 252 76 254 106 C 255 134 236 138 234 105"
        fill="none"
        {...ST_THIN}
      />
    </VocabSvgCanvas>
  ),

  umbrella: () => (
    <VocabSvgCanvas bg="#eaf4ff">
      <path d="M 0 148 Q 152 138 304 148 L 304 192 L 0 192 Z" fill="#fde68a" />
      <GroundShadow cx={142} cy={166} rx={68} ry={10} opacity={0.14} />

      {/* Tilted beach umbrella pole planted into sand mound */}
      <line x1="164" y1="54" x2="134" y2="164" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
      <line x1="164" y1="54" x2="134" y2="164" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
      {/* Height latch collar */}
      <rect x="143" y="114" width="10" height="8" rx="2" transform="rotate(15 148 118)" fill="#ef4444" {...ST_THIN} />

      {/* Octagonal striped sun-umbrella canopy */}
      <g transform="rotate(15 162 66)">
        {/* Underside shadow dome */}
        <ellipse cx="162" cy="76" rx="84" ry="14" fill="#1e293b" opacity="0.22" {...ST_THIN} />

        {/* Top finial */}
        <path d="M 158 26 L 162 16 L 166 26 Z" fill="#fbbf24" {...ST_THIN} />

        {/* Outer coral panels */}
        <path d="M 162 24 C 110 26 82 50 76 74 L 116 74 C 122 48 140 30 162 24 Z" fill="#ef4444" {...ST} />
        <path d="M 162 24 C 214 26 242 50 248 74 L 208 74 C 202 48 184 30 162 24 Z" fill="#ef4444" {...ST} />
        {/* Inner white panels */}
        <path d="M 162 24 C 140 30 122 48 116 74 L 148 74 C 150 48 156 32 162 24 Z" fill="#ffffff" {...ST} />
        <path d="M 162 24 C 184 30 202 48 208 74 L 176 74 C 174 48 168 32 162 24 Z" fill="#ffffff" {...ST} />
        {/* Center yellow panel */}
        <path d="M 162 24 C 156 32 150 48 148 74 L 176 74 C 174 48 168 32 162 24 Z" fill="#facc15" {...ST} />

        {/* Scalloped valance flaps */}
        <path d="M 76 74 Q 96 86 116 74 Z" fill="#ef4444" {...ST} />
        <path d="M 116 74 Q 132 86 148 74 Z" fill="#ffffff" {...ST} />
        <path d="M 148 74 Q 162 86 176 74 Z" fill="#facc15" {...ST} />
        <path d="M 176 74 Q 192 86 208 74 Z" fill="#ffffff" {...ST} />
        <path d="M 208 74 Q 228 86 248 74 Z" fill="#ef4444" {...ST} />
      </g>

      {/* Sand anchor mound */}
      <path d="M 110 168 Q 134 152 158 168 Z" fill="#fbbf24" {...ST} />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Swimming, water sports, and safety
     ------------------------------------------------------------------------ */

  flippers: (uid) => (
    <VocabSvgCanvas bg="#eef7ff">
      <defs>
        <linearGradient id={`${uid}-fin-grad`} x1="152" y1="26" x2="152" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={166} rx={76} ry={10} opacity={0.11} />

      {/* Left swim flipper */}
      <g transform="rotate(-11 112 96)">
        {/* Flared hydrodynamic fin blade */}
        <path
          d="M 94 112 L 76 34 Q 94 26 112 32 Q 130 26 148 34 L 130 112 Z"
          fill={`url(#${uid}-fin-grad)`}
          {...ST}
        />
        {/* Side stiffening rubber rails & center thrust ribs */}
        <line x1="94" y1="110" x2="78" y2="36" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        <line x1="130" y1="110" x2="146" y2="36" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        <line x1="106" y1="98" x2="100" y2="42" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="118" y1="98" x2="124" y2="42" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        {/* Molded closed-heel foot pocket */}
        <path
          d="M 94 108 C 90 132 94 156 112 156 C 130 156 134 132 130 108 Q 112 100 94 108 Z"
          fill="#1e293b"
          {...ST}
        />
        <ellipse cx="112" cy="136" rx="10" ry="13" fill="#475569" {...ST_THIN} />
        <ellipse cx="112" cy="108" rx="7" ry="3.5" fill="#0f172a" />
      </g>

      {/* Right swim flipper */}
      <g transform="rotate(11 192 96)">
        <path
          d="M 174 112 L 156 34 Q 174 26 192 32 Q 210 26 228 34 L 210 112 Z"
          fill={`url(#${uid}-fin-grad)`}
          {...ST}
        />
        <line x1="174" y1="110" x2="158" y2="36" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        <line x1="210" y1="110" x2="226" y2="36" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        <line x1="186" y1="98" x2="180" y2="42" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="198" y1="98" x2="204" y2="42" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M 174 108 C 170 132 174 156 192 156 C 210 156 214 132 210 108 Q 192 100 174 108 Z"
          fill="#1e293b"
          {...ST}
        />
        <ellipse cx="192" cy="136" rx="10" ry="13" fill="#475569" {...ST_THIN} />
        <ellipse cx="192" cy="108" rx="7" ry="3.5" fill="#0f172a" />
      </g>
    </VocabSvgCanvas>
  ),

  'jet ski': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-jetski-sea`} x1="0" y1="122" x2="0" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0891b2" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      <rect x="0" y="124" width="304" height="68" fill={`url(#${uid}-jetski-sea)`} />

      {/* High-energy rooster-tail water-jet spray from stern */}
      <g className="vv-anim-slide-left">
        <path
          d="M 92 122 Q 52 94 18 106 Q 42 114 26 124 Q 58 126 92 128 Z"
          fill="#ffffff"
          {...ST_THIN}
        />
        <circle cx="34" cy="90" r="3.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="52" cy="86" r="2.8" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Sporty personal watercraft skimming water */}
      <g className="vv-box vv-anim-float">
        {/* Handlebars & steering column */}
        <path d="M 180 86 L 168 60 L 156 60" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="150" y="56" width="16" height="7" rx="3.5" fill="#ef4444" {...ST_THIN} />

        {/* Stepped contoured two-tone saddle seat */}
        <path
          d="M 98 96 Q 104 80 126 82 L 166 86 L 162 98 L 98 98 Z"
          fill="#1e293b"
          {...ST}
        />
        <path d="M 106 88 L 136 88" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />

        {/* Upper cowling & sporty racing stripes */}
        <path
          d="M 92 98 L 164 98 L 182 74 L 222 86 L 258 104 L 84 108 Z"
          fill="#ffffff"
          {...ST}
        />
        <polygon points="154,98 182,78 228,90 196,102" fill="#06b6d4" {...ST_THIN} />
        <polygon points="184,96 226,90 246,100 206,102" fill="#ef4444" />

        {/* Deep-V fiberglass lower hull & black bumper rail */}
        <path
          d="M 80 108 L 262 104 C 246 122 218 128 184 128 L 90 126 Z"
          fill="#0f172a"
          {...ST}
        />
        <path d="M 94 118 L 228 116" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <line x1="78" y1="108" x2="264" y2="104" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Bow wake foam */}
      <path
        d="M 80 128 Q 148 122 216 128 T 278 124"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
    </VocabSvgCanvas>
  ),

  'life preserver': (uid) => (
    <VocabSvgCanvas bg="#f0f7ff">
      <defs>
        <linearGradient id={`${uid}-vest-orange`} x1="152" y1="30" x2="152" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={166} rx={58} ry={9} opacity={0.12} />

      {/* Supportive buoyant flotation neck collar & interior */}
      <path
        d="M 118 46 C 118 22 186 22 186 46 L 178 68 L 126 68 Z"
        fill="#c2410c"
        {...ST}
      />
      <path d="M 128 42 C 128 30 176 30 176 42" fill="none" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />

      {/* Left and right padded foam vest panels */}
      <path
        d="M 116 42 L 134 42 L 149 74 L 149 152 Q 120 154 98 144 L 98 92 C 114 86 120 66 116 42 Z"
        fill={`url(#${uid}-vest-orange)`}
        {...ST}
      />
      <path
        d="M 188 42 L 170 42 L 155 74 L 155 152 Q 184 154 206 144 L 206 92 C 190 86 184 66 188 42 Z"
        fill={`url(#${uid}-vest-orange)`}
        {...ST}
      />

      {/* High-visibility yellow retroreflective shoulder strips */}
      <polygon points="118,52 132,52 135,78 120,78" fill="#fde047" {...ST_THIN} />
      <polygon points="186,52 172,52 169,78 184,78" fill="#fde047" {...ST_THIN} />

      {/* Horizontal chest webbing straps & snap buckles */}
      <rect x="98" y="96" width="108" height="10" fill="#1e293b" {...ST_THIN} />
      <rect x="142" y="94" width="20" height="14" rx="3" fill="#64748b" {...ST} />
      <line x1="152" y1="95" x2="152" y2="107" {...ST_THIN} />

      <rect x="98" y="124" width="108" height="10" fill="#1e293b" {...ST_THIN} />
      <rect x="142" y="122" width="20" height="14" rx="3" fill="#64748b" {...ST} />
      <line x1="152" y1="123" x2="152" y2="135" {...ST_THIN} />

      {/* Safety whistle on lanyard */}
      <path d="M 128 78 Q 122 88 126 92" fill="none" stroke="#fef08a" strokeWidth="2" />
      <rect x="120" y="88" width="10" height="6" rx="2" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'life ring': () => (
    <VocabSvgCanvas bg="#eef7ff">
      {/* Sparkling blue water lower half */}
      <rect x="0" y="114" width="304" height="78" fill="#0284c7" />
      <path
        d="M 28 134 Q 76 126 124 134 T 220 134 T 288 134"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 48 162 Q 104 154 160 162 T 272 162"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />

      {/* Floating circular ring buoy with perimeter grab rope */}
      <g className="vv-box vv-anim-float">
        {/* 4 festooned outer perimeter grab-rope loops */}
        <path
          d="M 152 36 C 188 22 222 56 208 92 C 222 128 188 162 152 148 C 116 162 82 128 96 92 C 82 56 116 22 152 36 Z"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M 152 36 C 188 22 222 56 208 92 C 222 128 188 162 152 148 C 116 162 82 128 96 92 C 82 56 116 22 152 36 Z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />

        {/* White ring torus with center cutout */}
        <path
          fillRule="evenodd"
          d="M 152 38 A 54 54 0 1 1 151.9 38 Z M 152 65 A 27 27 0 1 0 152.1 65 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* 4 bold international-orange safety bands */}
        <path d="M 139 39.6 A 54 54 0 0 1 165 39.6 L 158.5 65.8 A 27 27 0 0 0 145.5 65.8 Z" fill="#f97316" {...ST} />
        <path d="M 139 144.4 A 54 54 0 0 0 165 144.4 L 158.5 118.2 A 27 27 0 0 1 145.5 118.2 Z" fill="#f97316" {...ST} />
        <path d="M 204.4 79 A 54 54 0 0 1 204.4 105 L 178.2 98.5 A 27 27 0 0 0 178.2 85.5 Z" fill="#f97316" {...ST} />
        <path d="M 99.6 79 A 54 54 0 0 0 99.6 105 L 125.8 98.5 A 27 27 0 0 1 125.8 85.5 Z" fill="#f97316" {...ST} />

        {/* Specular highlight */}
        <path d="M 114 60 A 46 46 0 0 1 132 46" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  lifeguard: () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Sea horizon & sandy beach */}
      <rect x="0" y="110" width="304" height="26" fill="#0284c7" />
      <path
        d="M 192 122 Q 222 116 252 122 T 298 122"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <rect x="0" y="136" width="304" height="56" fill="#fde68a" />
      <line x1="0" y1="136" x2="304" y2="136" stroke="#ffffff" strokeWidth="3" />

      <GroundShadow cx={136} cy={174} rx={68} ry={8} opacity={0.14} />

      {/* Elevated white wooden lifeguard stand / chair */}
      <g>
        <line x1="94" y1="98" x2="78" y2="172" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <line x1="94" y1="98" x2="78" y2="172" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="154" y1="98" x2="170" y2="172" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <line x1="154" y1="98" x2="170" y2="172" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        {/* Ladder rungs & cross-brace */}
        <line x1="86" y1="132" x2="162" y2="132" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <line x1="86" y1="132" x2="162" y2="132" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="82" y1="154" x2="166" y2="154" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <line x1="82" y1="154" x2="166" y2="154" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
        {/* Seat & backrest */}
        <rect x="88" y="92" width="72" height="9" rx="3" fill="#ffffff" {...ST} />
        <rect x="92" y="56" width="8" height="40" rx="3" fill="#ffffff" {...ST} />
      </g>

      {/* Alert lifeguard scanning the water */}
      <g>
        {/* Seated legs */}
        <path d="M 132 94 L 154 108 L 152 130" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 132 94 L 154 108 L 152 130" fill="none" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="114" y="84" width="26" height="14" rx="4" fill="#dc2626" {...ST} />

        {/* Red lifeguard uniform tank with geometric white cross emblem */}
        <rect x="112" y="56" width="28" height="32" rx="6" fill="#ef4444" {...ST} />
        <rect x="124" y="65" width="4" height="12" rx="1" fill="#ffffff" />
        <rect x="120" y="69" width="12" height="4" rx="1" fill="#ffffff" />

        {/* Silver whistle on neck cord */}
        <path d="M 122 56 L 130 66 L 132 56" fill="none" stroke="#e2e8f0" strokeWidth="1.6" />
        <circle cx="131" cy="66" r="2.5" fill="#cbd5e1" {...ST_THIN} />

        {/* Head with red sun visor & sunglasses, hand shading brow */}
        <circle cx="128" cy="40" r="12.5" fill="#fbd3b4" {...ST} />
        <path d="M 116 35 Q 128 24 140 35 Z" fill="#ef4444" {...ST_THIN} />
        <line x1="128" y1="35" x2="147" y2="37" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="128" y="38" width="9" height="4.5" rx="1.5" fill="#0f172a" />
        {/* Arm raised shading eyes / scanning */}
        <path d="M 136 62 L 154 48 L 142 36" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 136 62 L 154 48 L 142 36" fill="none" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Iconic red torpedo rescue buoy (rescue can) mounted at side */}
      <g transform="rotate(8 184 122)">
        <rect x="174" y="88" width="20" height="62" rx="10" fill="#ef4444" {...ST} />
        <rect x="180" y="96" width="8" height="14" rx="3" fill="#e0f2fe" {...ST_THIN} />
        <rect x="180" y="128" width="8" height="14" rx="3" fill="#e0f2fe" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'snorkel and mask': (uid) => (
    <VocabSvgCanvas bg="#ecfeff">
      <defs>
        <linearGradient id={`${uid}-mask-lens`} x1="76" y1="74" x2="174" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={166} rx={82} ry={9} opacity={0.11} />

      {/* Rising underwater bubbles above snorkel tip */}
      <circle cx="222" cy="22" r="4.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" className="vv-anim-steam" />
      <circle cx="234" cy="16" r="3.2" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-steam-2" />

      {/* Silicone mask head-strap curving behind */}
      <path
        d="M 64 96 C 48 96 48 114 66 114 M 184 96 C 200 96 200 114 182 114"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 64 96 C 48 96 48 114 66 114 M 184 96 C 200 96 200 114 182 114"
        fill="none"
        stroke="#0284c7"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Wide diving mask with nose pocket */}
      <g>
        {/* Outer frame */}
        <path
          d="M 68 72 L 180 72 A 14 14 0 0 1 194 86 L 190 118 A 16 16 0 0 1 174 132 L 142 132 L 134 116 A 10 10 0 0 0 114 116 L 106 132 L 74 132 A 16 16 0 0 1 58 118 L 54 86 A 14 14 0 0 1 68 72 Z"
          fill="#0284c7"
          {...ST}
        />
        {/* Panoramic tempered glass lens */}
        <path
          d="M 72 80 L 176 80 A 8 8 0 0 1 184 88 L 181 114 A 10 10 0 0 1 171 123 L 146 123 L 138 109 A 16 16 0 0 0 110 109 L 102 123 L 77 123 A 10 10 0 0 1 67 114 L 64 88 A 8 8 0 0 1 72 80 Z"
          fill={`url(#${uid}-mask-lens)`}
          {...ST}
        />
        {/* Molded silicone nose pocket */}
        <path d="M 114 114 Q 124 138 134 114" fill="#38bdf8" {...ST} />
        {/* Crisp glass specular streaks */}
        <line x1="80" y1="88" x2="98" y2="114" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <line x1="92" y1="88" x2="104" y2="105" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Curved J-tube snorkel with orange splash guard & mouthpiece */}
      <g>
        {/*Snorkel keeper clip */}
        <rect x="206" y="88" width="22" height="9" rx="3" fill="#1e293b" {...ST_THIN} />
        {/* Vertical breathing tube */}
        <rect x="214" y="42" width="14" height="82" rx="6" fill="#ffffff" {...ST} />
        {/* High-visibility orange top splash guard */}
        <path d="M 212 44 L 230 44 L 228 28 L 214 28 Z" fill="#f97316" {...ST} />
        {/* Curved J-bend & ergonomic silicone mouthpiece */}
        <path
          d="M 221 124 C 221 154 184 156 178 138"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d="M 221 124 C 221 154 184 156 178 138"
          fill="none"
          stroke="#0284c7"
          strokeWidth="12.5"
          strokeLinecap="round"
        />
        <ellipse cx="174" cy="136" rx="11" ry="7" transform="rotate(-20 174 136)" fill="#38bdf8" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'sunscreen / sun cream (UK)': (uid) => (
    <VocabSvgCanvas bg="#fefaf0">
      <defs>
        <linearGradient id={`${uid}-sunblock-bottle`} x1="94" y1="42" x2="174" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <GroundShadow cx={156} cy={164} rx={78} ry={10} opacity={0.12} />

      {/* Upright yellow sunblock lotion bottle */}
      <g>
        {/* Orange flip-top cap */}
        <rect x="116" y="24" width="36" height="18" rx="5" fill="#f97316" {...ST} />
        <line x1="116" y1="32" x2="152" y2="32" {...ST_THIN} />

        {/* Contoured ergonomic lotion bottle */}
        <path
          d="M 102 42 L 166 42 C 176 42 180 58 176 88 L 170 150 A 10 10 0 0 1 160 158 L 108 158 A 10 10 0 0 1 98 150 L 92 88 C 88 58 92 42 102 42 Z"
          fill={`url(#${uid}-sunblock-bottle)`}
          {...ST}
        />

        {/* Bottle white label card with sun emblem & numeric 50+ badge (zero letters!) */}
        <rect x="104" y="60" width="60" height="74" rx="10" fill="#ffffff" {...ST_THIN} />
        <SunWithRays cx={134} cy={84} r={11} rayLen={4.5} fill="#f97316" rayColor="#ea580c" />
        <rect x="114" y="108" width="40" height="18" rx="9" fill="#ef4444" />
        <text x="134" y="121" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          50+
        </text>

        {/* Glossy bottle highlight */}
        <path d="M 98 52 Q 96 76 100 106" fill="none" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Creamy white dollop of sun cream squeezed beside bottle */}
      <path
        d="M 188 154 C 188 140 202 138 208 140 C 210 128 224 126 226 118 C 234 126 242 138 238 148 C 246 150 246 158 234 158 L 192 158 C 188 158 188 156 188 154 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 202 148 Q 216 142 228 148" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />

      <StarFourPoint cx={206} cy={98} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={232} cy={82} r={5.5} fill="#f97316" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  surfboard: (uid) => (
    <VocabSvgCanvas bg="#eaf4ff">
      <defs>
        <clipPath id={`${uid}-board-clip`}>
          <path d="M 224 26 C 206 28 156 58 118 104 C 90 138 78 154 84 160 C 90 166 106 154 140 126 C 186 88 222 44 224 26 Z" />
        </clipPath>
      </defs>

      {/* Calm turquoise sea band & sandy beach */}
      <rect x="0" y="130" width="304" height="16" fill="#38bdf8" />
      <rect x="0" y="146" width="304" height="46" fill="#fde68a" />
      <GroundShadow cx={136} cy={166} rx={68} ry={9} opacity={0.14} />

      {/* Curved dorsal surfboard fin (skeg) projecting cleanly near tail */}
      <path
        d="M 104 144 C 108 160 120 166 128 164 C 122 154 120 144 122 136 Z"
        fill="#1e293b"
        {...ST}
      />

      {/* Sleek pointed surfboard with stringer & retro racing stripes */}
      <g clipPath={`url(#${uid}-board-clip)`}>
        <rect x="70" y="20" width="164" height="150" fill="#fffbeb" />
        <polygon points="126,60 198,60 182,78 110,78" fill="#06b6d4" />
        <polygon points="108,82 180,82 168,96 96,96" fill="#ef4444" />
        <polygon points="94,100 166,100 156,112 84,112" fill="#facc15" />
        {/* Wooden center stringer running nose to tail */}
        <line x1="224" y1="26" x2="84" y2="160" stroke="#b45309" strokeWidth="2.4" />
        {/* Black tail traction pad */}
        <ellipse cx="98" cy="146" rx="11" ry="7" transform="rotate(-44 98 146)" fill="#334155" />
      </g>

      <path
        d="M 224 26 C 206 28 156 58 118 104 C 90 138 78 154 84 160 C 90 166 106 154 140 126 C 186 88 222 44 224 26 Z"
        fill="none"
        {...ST}
        strokeWidth="2.6"
      />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 4: Clothing
     ------------------------------------------------------------------------ */

  'flip-flops': () => (
    <VocabSvgCanvas bg="#fcf7ec">
      <GroundShadow cx={114} cy={162} rx={34} ry={8} opacity={0.11} />
      <GroundShadow cx={190} cy={162} rx={34} ry={8} opacity={0.11} />

      {/* Left beach flip-flop sandal */}
      <g transform="rotate(-7 114 96)">
        {/* Layered coral EVA foam outer sole */}
        <path
          d="M 114 34 C 138 34 144 62 138 96 C 134 118 138 156 114 156 C 90 156 94 118 90 96 C 84 62 90 34 114 34 Z"
          fill="#f97316"
          {...ST}
        />
        {/* Striped turquoise inner footbed */}
        <path
          d="M 114 39 C 133 39 138 64 133 96 C 129 116 133 150 114 150 C 95 150 99 116 95 96 C 90 64 95 39 114 39 Z"
          fill="#06b6d4"
          {...ST_THIN}
        />
        <line x1="94" y1="112" x2="134" y2="112" stroke="#fef3c7" strokeWidth="4" />
        <line x1="96" y1="124" x2="132" y2="124" stroke="#fef3c7" strokeWidth="4" />
        <ellipse cx="114" cy="138" rx="10" ry="7" fill="#0891b2" />

        {/* Classic Y-shaped thong straps meeting at toe post */}
        <path
          d="M 93 102 Q 98 72 114 54 Q 130 72 135 102"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 93 102 Q 98 72 114 54 Q 130 72 135 102"
          fill="none"
          stroke="#ffffff"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="114" cy="54" r="4.5" fill="#1e2f47" />
      </g>

      {/* Right beach flip-flop sandal */}
      <g transform="rotate(7 190 96)">
        <path
          d="M 190 34 C 214 34 220 62 214 96 C 210 118 214 156 190 156 C 166 156 170 118 166 96 C 160 62 166 34 190 34 Z"
          fill="#f97316"
          {...ST}
        />
        <path
          d="M 190 39 C 209 39 214 64 209 96 C 205 116 209 150 190 150 C 171 150 175 116 171 96 C 166 64 171 39 190 39 Z"
          fill="#06b6d4"
          {...ST_THIN}
        />
        <line x1="170" y1="112" x2="210" y2="112" stroke="#fef3c7" strokeWidth="4" />
        <line x1="172" y1="124" x2="208" y2="124" stroke="#fef3c7" strokeWidth="4" />
        <ellipse cx="190" cy="138" rx="10" ry="7" fill="#0891b2" />

        <path
          d="M 169 102 Q 174 72 190 54 Q 206 72 211 102"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 169 102 Q 174 72 190 54 Q 206 72 211 102"
          fill="none"
          stroke="#ffffff"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="190" cy="54" r="4.5" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'swimming trunks': (uid) => (
    <VocabSvgCanvas bg="#f3f8fe">
      <defs>
        <linearGradient id={`${uid}-trunks-grad`} x1="152" y1="38" x2="152" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={166} rx={68} ry={9} opacity={0.12} />

      {/* Main men's boardshorts / swimming trunks body */}
      <path
        d="M 96 52 L 208 52 L 220 146 L 160 150 L 152 108 L 144 150 L 84 146 Z"
        fill={`url(#${uid}-trunks-grad)`}
        {...ST}
      />

      {/* Sporty side stripes & lower wave trim */}
      <polygon points="96,52 106,52 94,146 84,146" fill="#ffffff" {...ST_THIN} />
      <polygon points="208,52 198,52 210,146 220,146" fill="#ffffff" {...ST_THIN} />
      <path d="M 86 128 Q 116 120 146 128" fill="none" stroke="#38bdf8" strokeWidth="5" />
      <path d="M 158 128 Q 188 120 218 128" fill="none" stroke="#38bdf8" strokeWidth="5" />

      {/* Side pocket flap & center fly seam */}
      <path d="M 176 76 L 198 76 L 198 86 L 187 91 L 176 86 Z" fill="#1d4ed8" {...ST_THIN} />
      <path d="M 152 54 L 152 90 Q 152 98 160 98" fill="none" {...ST_THIN} />

      {/* Gathered elastic waistband */}
      <rect x="94" y="38" width="116" height="16" rx="4" fill="#1e3a8a" {...ST} />
      {[108, 120, 132, 172, 184, 196].map((gx) => (
        <line key={gx} x1={gx} y1="40" x2={gx} y2="52" stroke="#3b82f6" strokeWidth="1.6" />
      ))}

      {/* Eyelets & white tied drawstring cords */}
      <circle cx="146" cy="46" r="2.2" fill="#ffffff" />
      <circle cx="158" cy="46" r="2.2" fill="#ffffff" />
      <path
        d="M 146 46 Q 134 62 142 78 M 158 46 Q 170 62 162 78"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 146 46 C 134 40 132 54 148 50 M 158 46 C 170 40 172 54 156 50"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  swimsuit: (uid) => (
    <VocabSvgCanvas bg="#f6f5fe">
      <defs>
        <linearGradient id={`${uid}-suit-grad`} x1="152" y1="26" x2="152" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="50%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
        <clipPath id={`${uid}-suit-clip`}>
          <path d="M 118 26 L 128 26 L 130 50 Q 152 68 174 50 L 176 26 L 186 26 L 190 64 C 194 82 184 96 192 116 C 174 122 162 138 158 158 L 146 158 C 142 138 130 122 112 116 C 120 96 110 82 114 64 Z" />
        </clipPath>
      </defs>

      <GroundShadow cx={152} cy={168} rx={48} ry={8} opacity={0.11} />

      {/* Back neckline interior crescent for 3D depth */}
      <path d="M 124 34 Q 152 46 180 34 L 176 54 L 128 54 Z" fill="#9f1239" {...ST} />

      {/* Women's one-piece swimsuit silhouette & tropical chevron stripes */}
      <g clipPath={`url(#${uid}-suit-clip)`}>
        <rect x="106" y="24" width="92" height="140" fill={`url(#${uid}-suit-grad)`} />
        <polygon points="104,84 152,102 200,84 200,96 152,114 104,96" fill="#ffffff" />
        <polygon points="104,96 152,114 200,96 200,106 152,124 104,106" fill="#facc15" />
      </g>

      <path
        d="M 118 26 L 128 26 L 130 50 Q 152 68 174 50 L 176 26 L 186 26 L 190 64 C 194 82 184 96 192 116 C 174 122 162 138 158 158 L 146 158 C 142 138 130 122 112 116 C 120 96 110 82 114 64 Z"
        fill="none"
        {...ST}
        strokeWidth="2.5"
      />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
