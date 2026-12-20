import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  ST,
  ST_THIN,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 22: Baby equipment and toys (53 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Baby clothing and care (16 terms)
     ------------------------------------------------------------------------ */

  'baby equipment': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={112} ry={9} />
      {/* Soft nursery organizer tray */}
      <rect x="34" y="132" width="236" height="28" rx="12" fill="#dbeafe" {...ST} />
      <path d="M 44 140 L 260 140" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />

      {/* Left: Feeding bottle */}
      <g>
        <rect x="58" y="68" width="38" height="66" rx="10" fill="#ffffff" {...ST} />
        <rect x="61" y="92" width="32" height="39" rx="7" fill="#fef3c7" />
        <line x1="82" y1="84" x2="90" y2="84" {...ST_THIN} />
        <line x1="82" y1="96" x2="90" y2="96" {...ST_THIN} />
        <line x1="82" y1="108" x2="90" y2="108" {...ST_THIN} />
        <rect x="55" y="58" width="44" height="12" rx="5" fill="#3b82f6" {...ST} />
        <path d="M 69 58 L 71 42 C 72 35 82 35 83 42 L 85 58 Z" fill="#fbbf24" {...ST} />
      </g>

      {/* Center-left: Folded diaper stack */}
      <g>
        <rect x="108" y="106" width="56" height="26" rx="9" fill="#ffffff" {...ST} />
        <rect x="111" y="84" width="50" height="24" rx="8" fill="#f8fafc" {...ST} />
        <rect x="115" y="91" width="14" height="8" rx="3" fill="#60a5fa" {...ST_THIN} />
        <rect x="143" y="91" width="14" height="8" rx="3" fill="#60a5fa" {...ST_THIN} />
      </g>

      {/* Center-right: Pacifier */}
      <g>
        <ellipse cx="192" cy="112" rx="20" ry="14" fill="#fb7185" {...ST} />
        <circle cx="183" cy="112" r="2.3" fill="#ffffff" />
        <circle cx="201" cy="112" r="2.3" fill="#ffffff" />
        <path d="M 186 98 C 186 84 198 84 198 98" fill="#fde68a" {...ST} />
        <circle cx="192" cy="112" r="6" fill="#fecdd3" {...ST} />
        <path d="M 184 116 A 10 10 0 1 0 200 116" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Right: Baby rattle */}
      <g transform="rotate(18 236 92)">
        <line x1="236" y1="80" x2="236" y2="122" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <line x1="236" y1="80" x2="236" y2="122" stroke="#b47b4c" strokeWidth="5.8" strokeLinecap="round" />
        <circle cx="236" cy="126" r="8" fill="none" stroke="#1e2f47" strokeWidth="6.5" />
        <circle cx="236" cy="126" r="8" fill="none" stroke="#f59e0b" strokeWidth="3.6" />
        <circle cx="236" cy="68" r="17" fill="#2dd4bf" {...ST} />
        <path d="M 219 68 L 253 68" stroke="#fef08a" strokeWidth="5" />
        <circle cx="236" cy="68" r="17" fill="none" {...ST} />
      </g>

      <StarFourPoint cx={136} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={198} cy={46} r={6} fill="#60a5fa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'babygro': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={58} ry={8} />
      {/* Full-body long-sleeve footed stretch sleeper */}
      <path
        d="M 126 24
           Q 152 34 178 24
           L 222 46 L 234 86 L 214 92 L 204 62
           L 190 66 L 194 114
           L 204 152
           Q 218 154 218 164
           Q 218 170 196 170
           L 174 170 Q 168 170 168 160
           L 160 120 L 152 114 L 144 120
           L 136 160 Q 136 170 130 170
           L 108 170 Q 86 170 86 164
           Q 86 154 100 152
           L 110 114 L 114 66 L 100 62
           L 90 92 L 70 86 L 82 46 Z"
        fill="#bfdbfe"
        {...ST}
      />
      {/* Soft white collar & sleeve cuffs */}
      <path d="M 126 24 Q 152 38 178 24 Q 152 45 126 24 Z" fill="#ffffff" {...ST} />
      <path d="M 70 86 L 90 92 L 92 85 L 72 79 Z" fill="#ffffff" {...ST_THIN} />
      <path d="M 234 86 L 214 92 L 212 85 L 232 79 Z" fill="#ffffff" {...ST_THIN} />

      {/* Enclosed bootie toe caps */}
      <path d="M 100 152 Q 86 154 86 164 Q 86 170 105 170 L 106 156 Z" fill="#eff6ff" {...ST_THIN} />
      <path d="M 204 152 Q 218 154 218 164 Q 218 170 199 170 L 198 156 Z" fill="#eff6ff" {...ST_THIN} />

      {/* Center-to-leg snap button placket */}
      <path d="M 152 40 L 152 114 L 134 154 M 152 114 L 170 154" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 152 40 L 152 114 L 134 154 M 152 114 L 170 154" {...ST_THIN} fill="none" />
      {[48, 64, 80, 96, 110].map((y) => (
        <circle key={y} cx="152" cy={y} r="2.4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      <circle cx="143" cy="134" r="2.2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
      <circle cx="161" cy="134" r="2.2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Cute crescent moon chest emblem */}
      <path d="M 174 54 A 9 9 0 1 0 181 66 A 7 7 0 1 1 174 54 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'bib': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={170} rx={56} ry={8} />
      {/* Rounded baby bib with neck strap & snap */}
      <path
        d="M 152 24
           C 188 24 214 48 214 88
           C 214 134 190 162 152 162
           C 114 162 90 134 90 88
           C 90 48 116 24 152 24 Z"
        fill="#fef08a"
        {...ST}
      />
      {/* Neck opening cutout */}
      <circle cx="152" cy="54" r="22" fill="#fdf8f3" {...ST} />
      {/* Overlapping top right strap tab + snap button */}
      <path d="M 148 24 C 162 23 172 28 172 35 C 172 41 160 40 150 35 Z" fill="#fde047" {...ST} />
      <circle cx="163" cy="33" r="3.2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Inner piped trim */}
      <path
        d="M 97 92 C 97 130 119 154 152 154 C 185 154 207 130 207 92"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Crumb-catcher bottom pocket */}
      <path
        d="M 98 128 Q 152 138 206 128 C 201 150 180 162 152 162 C 124 162 103 150 98 128 Z"
        fill="#fcd34d"
        {...ST}
      />

      {/* Cute little duckling motif in center */}
      <circle cx="148" cy="100" r="8" fill="#fb923c" {...ST_THIN} />
      <ellipse cx="156" cy="111" rx="11" ry="8" fill="#fb923c" {...ST_THIN} />
      <polygon points="139,99 133,101 140,104" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="146" cy="98" r="1.6" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'bodysuit': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={52} ry={8} />
      {/* Classic legless fitted infant bodysuit with envelope lap shoulders */}
      <path
        d="M 122 30
           Q 152 40 182 30
           L 228 52 L 240 94 L 218 100 L 208 66
           L 194 70 L 194 118
           C 176 120 166 136 164 158
           L 140 158
           C 138 136 128 120 110 118
           L 110 70 L 96 66
           L 86 100 L 64 94 L 76 52 Z"
        fill="#ccfbf1"
        {...ST}
      />
      {/* Envelope lap-shoulder overlapping folds (signature bodysuit detail) */}
      <path d="M 116 33 Q 152 50 192 35" fill="none" {...ST} />
      <path d="M 188 33 Q 152 50 112 35" fill="none" {...ST} />
      <path d="M 122 30 Q 152 42 182 30" fill="none" stroke="#0d9488" strokeWidth="2.4" />

      {/* Ribbed leg-opening binding */}
      <path d="M 110 118 C 128 120 138 136 140 158" fill="none" stroke="#5eead4" strokeWidth="5" strokeLinecap="round" />
      <path d="M 110 118 C 128 120 138 136 140 158" fill="none" {...ST} />
      <path d="M 194 118 C 176 120 166 136 164 158" fill="none" stroke="#5eead4" strokeWidth="5" strokeLinecap="round" />
      <path d="M 194 118 C 176 120 166 136 164 158" fill="none" {...ST} />

      {/* Three bottom gusset snaps */}
      {[145, 152, 159].map((x) => (
        <circle key={x} cx={x} cy="152" r="2.4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Subtle soft heart stitch on chest */}
      <path
        d="M 152 86 C 142 78 143 68 149 68 C 151 68 152 71 152 72 C 152 71 153 68 155 68 C 161 68 162 78 152 86 Z"
        fill="#2dd4bf"
        {...ST_THIN}
      />
    </VocabSvgCanvas>
  ),

  'booties': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={110} cy={156} rx={44} ry={8} />
      <GroundShadow cx={198} cy={152} rx={42} ry={8} />

      {/* Back/right knitted baby bootie */}
      <g transform="translate(14, -4)">
        <path
          d="M 156 66 L 194 66 L 196 106 C 214 108 228 118 228 134 C 228 144 218 148 198 148 L 156 148 C 148 148 146 142 146 132 L 152 66 Z"
          fill="#fbcfe8"
          {...ST}
        />
        <path d="M 146 138 L 227 138 C 227 145 218 148 198 148 L 156 148 C 149 148 146 144 146 138 Z" fill="#ffffff" {...ST} />
        <rect x="148" y="54" width="50" height="22" rx="7" fill="#fce7f3" {...ST} />
        {[158, 168, 178, 188].map((x) => (
          <line key={x} x1={x} y1="58" x2={x} y2="72" {...ST_THIN} />
        ))}
        <circle cx="196" cy="96" r="7" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Front/left knitted baby bootie */}
      <g>
        <path
          d="M 74 70 L 114 70 L 116 110 C 138 112 154 122 154 138 C 154 149 144 152 122 152 L 72 152 C 64 152 62 146 62 136 L 68 70 Z"
          fill="#f472b6"
          {...ST}
        />
        {/* Soft white sole */}
        <path d="M 62 142 L 153 142 C 153 149 144 152 122 152 L 72 152 C 65 152 62 148 62 142 Z" fill="#ffffff" {...ST} />
        {/* Folded ribbed ankle cuff */}
        <rect x="64" y="58" width="54" height="24" rx="8" fill="#fce7f3" {...ST} />
        {[74, 84, 94, 104].map((x) => (
          <line key={x} x1={x} y1="62" x2={x} y2="78" {...ST_THIN} />
        ))}
        {/* Knit texture stitches */}
        <path d="M 116 118 Q 132 120 138 134" fill="none" stroke="#fbcfe8" strokeWidth="2.2" strokeLinecap="round" />
        {/* Cute yarn pom-poms */}
        <path d="M 112 82 Q 124 88 122 100" fill="none" {...ST_THIN} />
        <circle cx="122" cy="102" r="7.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="108" cy="98" r="6.5" fill="#fdf2f8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'bottle': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={170} rx={44} ry={8} />
      <defs>
        <clipPath id={`${uid}-btl`}>
          <rect x="108" y="68" width="68" height="96" rx="14" />
        </clipPath>
      </defs>

      {/* Upright clear bottle emphasizing 1 bottle & graduated volume */}
      <g clipPath={`url(#${uid}-btl)`}>
        <rect x="108" y="68" width="68" height="96" fill="#ffffff" />
        <path d="M 104 96 Q 125 93 142 96 T 180 96 L 180 168 L 104 168 Z" fill="#fef3c7" />
        <path d="M 108 96 Q 125 93 142 96 T 176 96" fill="none" stroke="#f59e0b" strokeWidth="2" />
      </g>
      <rect x="108" y="68" width="68" height="96" rx="14" fill="none" {...ST} />

      {/* Specular glass reflection */}
      <line x1="118" y1="78" x2="118" y2="152" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />

      {/* Graduated measurement scale along bottle */}
      {[84, 98, 112, 126, 140, 152].map((y, idx) => (
        <line
          key={y}
          x1={idx % 2 === 0 ? 152 : 158}
          y1={y}
          x2="168"
          y2={y}
          stroke="#1e2f47"
          strokeWidth={idx % 2 === 0 ? 2.2 : 1.5}
          strokeLinecap="round"
        />
      ))}

      {/* Screw collar & nipple */}
      <rect x="104" y="54" width="76" height="16" rx="6" fill="#285bcc" {...ST} />
      {[116, 128, 140, 152, 164].map((x) => (
        <line key={x} x1={x} y1="57" x2={x} y2="67" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
      ))}
      <path
        d="M 124 54 C 124 42 133 40 135 28 C 136 20 148 20 149 28 C 151 40 160 42 160 54 Z"
        fill="#fbbf24"
        {...ST}
      />

      {/* Volume bracket showing 1 bottle capacity */}
      <path d="M 188 96 L 198 96 L 198 160 L 188 160" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={216} y1={128} x2={202} y2={128} color="#285bcc" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'baby bottle': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={84} ry={8} />
      <defs>
        <clipPath id={`${uid}-bbtl`}>
          <rect x="102" y="62" width="64" height="90" rx="18" />
        </clipPath>
      </defs>

      {/* Tilted dual-handle infant feeding bottle */}
      <g transform="rotate(-24 134 102)">
        {/* Ergonomic curved baby handles */}
        <path
          d="M 104 72 C 74 76 74 124 104 128"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="12.5"
          strokeLinecap="round"
        />
        <path
          d="M 104 72 C 74 76 74 124 104 128"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="7.8"
          strokeLinecap="round"
        />
        <path
          d="M 164 72 C 194 76 194 124 164 128"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="12.5"
          strokeLinecap="round"
        />
        <path
          d="M 164 72 C 194 76 194 124 164 128"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="7.8"
          strokeLinecap="round"
        />

        {/* Wide-neck bottle body + warm milk */}
        <g clipPath={`url(#${uid}-bbtl)`}>
          <rect x="102" y="62" width="64" height="90" fill="#ffffff" />
          <path d="M 88 86 L 182 118 L 182 162 L 88 162 Z" fill="#fef3c7" />
        </g>
        <rect x="102" y="62" width="64" height="90" rx="18" fill="none" {...ST} />
        <line x1="146" y1="84" x2="154" y2="84" {...ST_THIN} />
        <line x1="146" y1="100" x2="154" y2="100" {...ST_THIN} />
        <line x1="146" y1="116" x2="154" y2="116" {...ST_THIN} />

        {/* Collar ring & wide-base silicone nipple */}
        <rect x="98" y="48" width="72" height="16" rx="7" fill="#38bdf8" {...ST} />
        <path
          d="M 112 48 C 114 34 126 32 128 20 C 129 13 139 13 140 20 C 142 32 154 34 156 48 Z"
          fill="#fcd34d"
          {...ST}
        />
      </g>

      {/* Gentle milk droplet at tip */}
      <g className="vv-box vv-anim-drip">
        <path d="M 98 28 C 94 35 94 40 98 40 C 102 40 102 35 98 28 Z" fill="#fffbeb" stroke="#1e2f47" strokeWidth="1.6" />
      </g>

      {/* Protective translucent hygiene cap sitting beside bottle */}
      <path
        d="M 206 160 L 210 124 C 212 112 244 112 246 124 L 250 160 Z"
        fill="#e0f2fe"
        opacity="0.9"
        {...ST}
      />
      <line x1="218" y1="124" x2="216" y2="152" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'changing mat': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={146} rx={114} ry={12} />
      {/* Portable padded wedge-bolster changing mat in 3/4 view */}
      <path
        d="M 46 116 L 94 62 L 246 62 L 262 116 C 262 130 248 138 232 138 L 68 138 C 52 138 46 130 46 116 Z"
        fill="#dbeafe"
        {...ST}
      />
      {/* Waterproof quilted inner pad */}
      <path
        d="M 76 122 L 110 68 L 222 68 L 234 122 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Quilted diamond stitch lines */}
      <line x1="106" y1="86" x2="226" y2="86" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="4 4" />
      <line x1="94" y1="104" x2="230" y2="104" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="4 4" />

      {/* Raised foam side-roll bolsters (keep baby safely centered) */}
      <path
        d="M 46 116 C 46 98 66 98 76 122 L 110 68 C 102 54 88 54 82 66 Z"
        fill="#93c5fd"
        {...ST}
      />
      <path
        d="M 234 122 C 242 98 262 98 262 116 L 246 62 C 238 52 226 54 222 68 Z"
        fill="#93c5fd"
        {...ST}
      />

      {/* Side carry/fold strap tab */}
      <path d="M 256 96 L 274 96 C 278 96 278 106 274 106 L 258 106 Z" fill="#285bcc" {...ST_THIN} />
      <circle cx="268" cy="101" r="2" fill="#ffffff" />

      {/* Focal indicator pointing directly at the portable mat */}
      <DirectionArrow x1={156} y1={34} x2={156} y2={58} color="#285bcc" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  'changing table': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={173} rx={94} ry={8} />
      {/* Back safety guardrail + thin white pad on top */}
      <rect x="74" y="34" width="156" height="22" rx="6" fill="#d99b66" {...ST} />
      <rect x="84" y="44" width="136" height="12" rx="5" fill="#ffffff" {...ST} />

      {/* Main wooden nursery changing table frame & legs */}
      <rect x="68" y="54" width="10" height="116" rx="4" fill="#b47b4c" {...ST} />
      <rect x="226" y="54" width="10" height="116" rx="4" fill="#b47b4c" {...ST} />
      {/* Side guardrails */}
      <rect x="68" y="38" width="14" height="20" rx="4" fill="#b47b4c" {...ST} />
      <rect x="222" y="38" width="14" height="20" rx="4" fill="#b47b4c" {...ST} />

      {/* Top tabletop & two open storage shelves */}
      <rect x="78" y="56" width="148" height="12" fill="#c68b59" {...ST} />
      <rect x="78" y="106" width="148" height="10" fill="#c68b59" {...ST} />
      <rect x="78" y="150" width="148" height="10" fill="#c68b59" {...ST} />

      {/* Shelf 1 contents: wipes dispenser box + stacked diapers */}
      <rect x="90" y="84" width="44" height="22" rx="5" fill="#93c5fd" {...ST_THIN} />
      <path d="M 104 84 Q 112 73 120 84" fill="#ffffff" {...ST_THIN} />
      <rect x="148" y="94" width="38" height="12" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="148" y="82" width="38" height="12" rx="4" fill="#f8fafc" {...ST_THIN} />
      {/* Lotion pump bottle */}
      <rect x="196" y="82" width="18" height="24" rx="4" fill="#fbcfe8" {...ST_THIN} />
      <path d="M 205 82 L 205 75 L 212 75" fill="none" {...ST_THIN} />

      {/* Shelf 2 contents: folded baby towels / storage basket */}
      <rect x="92" y="124" width="54" height="26" rx="5" fill="#fde68a" {...ST_THIN} />
      <line x1="92" y1="136" x2="146" y2="136" stroke="#d97706" strokeWidth="1.6" />
      <rect x="158" y="136" width="52" height="14" rx="5" fill="#bbf7d0" {...ST_THIN} />
      <rect x="160" y="124" width="48" height="12" rx="5" fill="#dbeafe" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'diaper': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={68} ry={9} />
      {/* Contoured baby diaper with ruffled leg gathers & side fastener tabs */}
      <path
        d="M 80 48
           Q 152 54 224 48
           L 230 78
           C 202 88 192 118 188 148
           Q 152 156 116 148
           C 112 118 102 88 74 78 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Elastic leg-gather inner stitch curves */}
      <path d="M 84 80 C 110 92 120 118 124 146" fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />
      <path d="M 220 80 C 194 92 184 118 180 146" fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />

      {/* Absorbent core contour */}
      <path
        d="M 124 76 L 180 76 C 176 104 174 126 174 144 Q 152 150 130 144 C 130 126 128 104 124 76 Z"
        fill="#eff6ff"
        stroke="#bfdbfe"
        strokeWidth="1.6"
      />

      {/* Patterned front waistband */}
      <path d="M 80 48 Q 152 54 224 48 L 226 68 Q 152 74 78 68 Z" fill="#dbeafe" {...ST} />
      <circle cx="122" cy="60" r="4" fill="#60a5fa" />
      <circle cx="152" cy="61" r="4.5" fill="#fbbf24" />
      <circle cx="182" cy="60" r="4" fill="#60a5fa" />

      {/* Left & right adhesive side fastener tabs curving inward */}
      <rect x="64" y="54" width="28" height="14" rx="5" fill="#3b82f6" {...ST} />
      <rect x="212" y="54" width="28" height="14" rx="5" fill="#3b82f6" {...ST} />
      <DirectionArrow x1={52} y1="61" x2={62} y2="61" color="#285bcc" width={2.4} head={6} />
      <DirectionArrow x1={252} y1="61" x2={242} y2="61" color="#285bcc" width={2.4} head={6} />
    </VocabSvgCanvas>
  ),

  'high chair': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={174} rx={68} ry={8} />
      {/* Tall splayed wooden A-frame legs */}
      <line x1="126" y1="88" x2="96" y2="170" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
      <line x1="126" y1="88" x2="96" y2="170" stroke="#b47b4c" strokeWidth="7" strokeLinecap="round" />
      <line x1="178" y1="88" x2="208" y2="170" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
      <line x1="178" y1="88" x2="208" y2="170" stroke="#b47b4c" strokeWidth="7" strokeLinecap="round" />
      {/* Back support legs */}
      <line x1="136" y1="92" x2="116" y2="164" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <line x1="136" y1="92" x2="116" y2="164" stroke="#85532c" strokeWidth="5.2" strokeLinecap="round" />
      <line x1="168" y1="92" x2="188" y2="164" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <line x1="168" y1="92" x2="188" y2="164" stroke="#85532c" strokeWidth="5.2" strokeLinecap="round" />

      {/* Cross braces & footrest */}
      <line x1="106" y1="142" x2="198" y2="142" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="114" y="114" width="76" height="8" rx="4" fill="#d99b66" {...ST} />

      {/* Molded high-chair seat bucket */}
      <path
        d="M 116 26 C 116 18 188 18 188 26 L 186 86 C 186 94 118 94 118 86 Z"
        fill="#38bdf8"
        {...ST}
      />
      {/* Padded inner cushion & 5-point safety straps */}
      <rect x="125" y="28" width="54" height="52" rx="10" fill="#e0f2fe" {...ST_THIN} />
      <path d="M 140 30 L 146 62 M 164 30 L 158 62" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="64" r="4.5" fill="#ef4444" {...ST_THIN} />

      {/* Wide wrap-around detachable feeding tray */}
      <rect x="98" y="68" width="108" height="14" rx="7" fill="#ffffff" {...ST} />
      {/* Suction baby bowl & spoon on tray */}
      <path d="M 134 58 L 166 58 C 164 68 136 68 134 58 Z" fill="#fbbf24" {...ST_THIN} />
      <line x1="158" y1="58" x2="170" y2="48" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'onesie': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={52} ry={8} />
      <defs>
        <clipPath id={`${uid}-onesie`}>
          <path
            d="M 124 26
               Q 152 38 180 26
               L 220 44 L 210 74 L 190 66
               L 190 112
               C 174 116 166 130 164 146
               L 140 146
               C 138 130 130 116 114 112
               L 114 66 L 94 74 L 84 44 Z"
          />
        </clipPath>
      </defs>

      {/* Striped short-sleeve infant one-piece */}
      <g clipPath={`url(#${uid}-onesie)`}>
        <rect x="80" y="22" width="144" height="130" fill="#fef9c3" />
        {[40, 58, 76, 94, 112, 130].map((y) => (
          <rect key={y} x="80" y={y} width="144" height="8" fill="#fde047" />
        ))}
      </g>

      <path
        d="M 124 26
           Q 152 38 180 26
           L 220 44 L 210 74 L 190 66
           L 190 112
           C 174 116 166 130 164 146
           L 140 146
           C 138 130 130 116 114 112
           L 114 66 L 94 74 L 84 44 Z"
        fill="none"
        {...ST}
      />
      {/* Collar trim */}
      <path d="M 124 26 Q 152 40 180 26" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 124 26 Q 152 40 180 26" fill="none" {...ST_THIN} />

      {/* Open bottom snap-crotch flap showing 3 snaps clearly */}
      <path
        d="M 140 146 L 164 146 L 162 164 C 162 169 142 169 142 164 Z"
        fill="#fef08a"
        {...ST}
      />
      {[146, 152, 158].map((x) => (
        <g key={x}>
          <circle cx={x} cy="138" r="2.1" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
          <circle cx={x} cy="162" r="2.1" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
        </g>
      ))}
      {/* Subtle fastening curve */}
      <path d="M 170 162 Q 182 150 170 138" fill="none" stroke="#285bcc" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />

      {/* Star badge on chest */}
      <circle cx="152" cy="76" r="14" fill="#ffffff" {...ST_THIN} />
      <StarFourPoint cx={152} cy={76} r={9} fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  'pacifier': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={64} ry={9} />
      {/* Translucent silicone bulb nipple (3/4 back-top view) */}
      <path
        d="M 138 78
           C 138 56 132 48 134 34
           C 136 20 168 20 170 34
           C 172 48 166 56 166 78 Z"
        fill="#fde68a"
        {...ST}
      />
      <path d="M 143 34 C 144 27 154 26 158 31" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />

      {/* Butterfly ergonomic mouth shield */}
      <path
        d="M 88 94
           C 88 70 120 66 138 78
           Q 152 72 166 78
           C 184 66 216 70 216 94
           C 216 120 186 126 168 114
           Q 152 120 136 114
           C 118 126 88 120 88 94 Z"
        fill="#38bdf8"
        {...ST}
      />
      {/* Ventilation air holes */}
      <circle cx="108" cy="90" r="5" fill="#f4f8fd" {...ST_THIN} />
      <circle cx="114" cy="106" r="4" fill="#f4f8fd" {...ST_THIN} />
      <circle cx="196" cy="90" r="5" fill="#f4f8fd" {...ST_THIN} />
      <circle cx="190" cy="106" r="4" fill="#f4f8fd" {...ST_THIN} />

      {/* Central knob & hinged grab ring */}
      <ellipse cx="152" cy="96" rx="18" ry="15" fill="#bae6fd" {...ST} />
      <path
        d="M 134 102
           C 122 126 128 152 152 152
           C 176 152 182 126 170 102"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="11.5"
        strokeLinecap="round"
      />
      <path
        d="M 134 102
           C 122 126 128 152 152 152
           C 176 152 182 126 170 102"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.8"
        strokeLinecap="round"
      />
      <circle cx="152" cy="96" r="8" fill="#0284c7" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'potty': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={138} cy={164} rx={72} ry={10} />
      {/* High supportive backrest of toddler potty chair */}
      <path
        d="M 80 112
           L 76 54
           C 76 34 128 32 136 58
           L 144 96 Z"
        fill="#2dd4bf"
        {...ST}
      />
      {/* Carry-handle slot in backrest */}
      <ellipse cx="104" cy="54" rx="11" ry="5" fill="#f4f8fd" {...ST_THIN} />

      {/* Molded potty base */}
      <path
        d="M 74 112
           L 196 112
           L 206 148
           C 208 156 198 160 186 160
           L 86 160
           C 74 160 66 154 68 144 Z"
        fill="#2dd4bf"
        {...ST}
      />
      {/* White non-slip bottom trim */}
      <path d="M 68 150 L 206 150 C 206 157 198 160 186 160 L 86 160 C 74 160 67 156 68 150 Z" fill="#ffffff" {...ST_THIN} />

      {/* Removable white seat rim + front splash guard */}
      <ellipse cx="140" cy="110" rx="60" ry="18" fill="#ffffff" {...ST} />
      <ellipse cx="138" cy="110" rx="38" ry="11" fill="#cbd5e1" {...ST_THIN} />
      {/* Raised front splash guard */}
      <path
        d="M 176 106 C 178 90 198 90 198 108 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Toilet paper roll beside potty for unmistakable context */}
      <g>
        <GroundShadow cx={242} cy={160} rx={24} ry={5} />
        <path d="M 224 118 L 224 152 C 224 157 256 157 256 152 L 256 118 Z" fill="#ffffff" {...ST} />
        <ellipse cx="240" cy="118" rx="16" ry="6" fill="#f8fafc" {...ST} />
        <ellipse cx="240" cy="118" rx="6" ry="2.4" fill="#cbd5e1" {...ST_THIN} />
        {/* Hanging paper sheet */}
        <path d="M 224 118 L 216 146 L 232 148 L 236 122" fill="#ffffff" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'romper suit': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={170} rx={58} ry={8} />
      {/* Short-sleeve white tee under-layer collar/sleeves */}
      <path
        d="M 122 34 Q 152 44 182 34 L 214 50 L 204 76 L 184 68 L 120 68 L 100 76 L 90 50 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* One-piece puffed short-legged romper suit with shoulder straps */}
      <path
        d="M 122 34 L 136 34 L 138 62 L 166 62 L 168 34 L 182 34
           L 188 76
           C 204 94 208 122 200 148
           L 164 152 L 158 126 L 152 122 L 146 126 L 140 152
           L 104 148
           C 96 122 100 94 116 76 Z"
        fill="#fb923c"
        {...ST}
      />

      {/* Rolled short-leg cuffs (clearly distinguishes romper from legless bodysuit) */}
      <path d="M 102 142 L 142 146 L 140 155 L 100 151 Z" fill="#fed7aa" {...ST} />
      <path d="M 202 142 L 162 146 L 164 155 L 204 151 Z" fill="#fed7aa" {...ST} />

      {/* Wood shoulder strap buttons */}
      <circle cx="130" cy="54" r="4" fill="#fde68a" {...ST_THIN} />
      <circle cx="174" cy="54" r="4" fill="#fde68a" {...ST_THIN} />

      {/* Rounded front patch pocket */}
      <path
        d="M 134 82 L 170 82 L 170 100 C 170 110 134 110 134 100 Z"
        fill="#fdba74"
        {...ST}
      />
      <line x1="134" y1="88" x2="170" y2="88" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'snowsuit': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={175} rx={62} ry={8} />
      {/* Drifting winter snowflakes */}
      <circle cx="52" cy="48" r="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.4" className="vv-anim-snow" />
      <circle cx="250" cy="42" r="4.5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.4" className="vv-anim-snow-2" />
      <circle cx="66" cy="118" r="3.5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.4" className="vv-anim-snow-3" />
      <circle cx="242" cy="112" r="3.8" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.4" className="vv-anim-snow" />

      {/* Puffy insulated winter hood */}
      <circle cx="152" cy="42" r="28" fill="#2563eb" {...ST} />
      {/* Fluffy sherpa fleece hood trim */}
      <circle cx="152" cy="43" r="20" fill="#fef3c7" {...ST} />
      <circle cx="152" cy="44" r="13" fill="#1e3a8a" {...ST_THIN} />

      {/* Quilted puffy snowsuit body, arms & legs */}
      <path
        d="M 122 60
           L 182 60
           L 228 80 L 216 104 L 194 94
           L 198 124 L 206 164 L 172 164 L 160 128 L 144 128 L 132 164 L 98 164 L 106 124
           L 110 94 L 88 104 L 76 80 Z"
        fill="#3b82f6"
        {...ST}
      />

      {/* Horizontal quilted down baffle stitch lines */}
      <path d="M 110 82 Q 152 86 194 82" fill="none" stroke="#1d4ed8" strokeWidth="2" />
      <path d="M 108 102 Q 152 106 196 102" fill="none" stroke="#1d4ed8" strokeWidth="2" />
      <path d="M 106 120 Q 152 124 198 120" fill="none" stroke="#1d4ed8" strokeWidth="2" />
      <line x1="102" y1="144" x2="136" y2="144" stroke="#1d4ed8" strokeWidth="2" />
      <line x1="168" y1="144" x2="202" y2="144" stroke="#1d4ed8" strokeWidth="2" />

      {/* Fold-over warm mittens & boot cuffs */}
      <circle cx="80" cy="94" r="10" fill="#1e40af" {...ST} />
      <circle cx="224" cy="94" r="10" fill="#1e40af" {...ST} />
      <rect x="96" y="158" width="38" height="10" rx="5" fill="#1e40af" {...ST} />
      <rect x="170" y="158" width="38" height="10" rx="5" fill="#1e40af" {...ST} />

      {/* Center front zipper */}
      <line x1="152" y1="62" x2="152" y2="128" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
      <rect x="149" y="66" width="6" height="9" rx="2" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Baby furniture, transport, and safety (10 terms)
     ------------------------------------------------------------------------ */

  'baby carriage / pram (UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={96} ry={9} />

      {/* High curved push handle on left */}
      <path d="M 90 92 L 62 56 Q 54 46 44 50" fill="none" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 90 92 L 62 56 Q 54 46 44 50" fill="none" stroke="#94a3b8" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="44" cy="50" r="5" fill="#ffffff" {...ST_THIN} />

      {/* Graceful chrome C-spring suspension frame */}
      <path
        d="M 88 118 C 76 134 86 146 106 144 L 198 144 C 218 146 228 134 216 118"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M 88 118 C 76 134 86 146 106 144 L 198 144 C 218 146 228 134 216 118"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* Deep horizontal boat-shaped pram body (carries baby lying flat!) */}
      <path
        d="M 78 84 L 228 84 L 214 120 C 210 128 198 130 184 130 L 118 130 C 104 130 92 128 88 120 Z"
        fill="#1e3a8a"
        {...ST}
      />
      {/* Crisp white trim stripe & flat mattress apron */}
      <line x1="86" y1="98" x2="220" y2="98" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 82 84 Q 124 75 162 84 Z" fill="#ffffff" {...ST} />

      {/* Tall arched folding pram hood on right */}
      <path
        d="M 158 84 L 158 34 C 198 30 228 52 228 84 Z"
        fill="#2563eb"
        {...ST}
      />
      <line x1="158" y1="84" x2="188" y2="39" stroke="#bfdbfe" strokeWidth="1.8" />
      <line x1="158" y1="84" x2="214" y2="56" stroke="#bfdbfe" strokeWidth="1.8" />
      {/* Chrome stretcher hinge bar */}
      <path d="M 168 78 L 192 72 L 208 78" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />

      {/* Large vintage spoked wheels */}
      {[106, 198].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="146" r="21" fill="#ffffff" opacity="0.2" />
          <circle cx={wx} cy="146" r="20" fill="none" stroke="#1e2f47" strokeWidth="4" />
          <circle cx={wx} cy="146" r="17" fill="none" stroke="#e2e8f0" strokeWidth="1.8" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={wx}
              y1="128"
              x2={wx}
              y2="164"
              stroke="#64748b"
              strokeWidth="1.4"
              transform={`rotate(${deg} ${wx} 146)`}
            />
          ))}
          <circle cx={wx} cy="146" r="4.5" fill="#3b82f6" {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'baby monitor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={88} cy={164} rx={42} ry={8} />
      <GroundShadow cx={214} cy={164} rx={46} ry={8} />

      {/* Left: Nursery transmitter unit */}
      <g>
        <line x1="74" y1="74" x2="74" y2="44" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="74" cy="42" r="4.5" fill="#3b82f6" {...ST_THIN} />
        <path
          d="M 54 158 L 58 98 C 60 72 116 72 118 98 L 122 158 Z"
          fill="#ffffff"
          {...ST}
        />
        <rect x="48" y="152" width="80" height="10" rx="5" fill="#dbeafe" {...ST} />
        <circle cx="88" cy="108" r="16" fill="#eff6ff" {...ST_THIN} />
        {[-6, 0, 6].map((dy) => (
          <line key={dy} x1="80" y1={108 + dy} x2="96" y2={108 + dy} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        ))}
        <circle cx="88" cy="136" r="3.5" fill="#22c55e" />
      </g>

      {/* Center: Animated wireless audio/signal waves */}
      <g>
        <circle cx="148" cy="86" r="16" fill="none" stroke="#3b82f6" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
        <path d="M 132 76 A 18 18 0 0 1 132 98" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 140 68 A 28 28 0 0 1 140 106" fill="none" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 150 60 A 38 38 0 0 1 150 114" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Right: Parent handheld video/audio receiver */}
      <g>
        <line x1="234" y1="64" x2="234" y2="36" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="234" cy="34" r="4.5" fill="#ef4444" {...ST_THIN} />
        <rect x="176" y="60" width="76" height="102" rx="16" fill="#ffffff" {...ST} />
        {/* Glowing nursery screen */}
        <rect x="186" y="72" width="56" height="44" rx="7" fill="#1e293b" {...ST_THIN} />
        {/* Sleeping moon icon on screen */}
        <path d="M 214 84 A 10 10 0 1 0 222 98 A 8 8 0 1 1 214 84 Z" fill="#fde047" />
        {/* Sound level LED meter */}
        {[192, 200, 208, 216, 224].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y="124"
            width="5"
            height="8"
            rx="2"
            fill={idx < 3 ? '#22c55e' : idx === 3 ? '#f59e0b' : '#e2e8f0'}
          />
        ))}
        {/* Control buttons */}
        <circle cx="214" cy="146" r="8" fill="#dbeafe" {...ST_THIN} />
        <circle cx="194" cy="146" r="4" fill="#94a3b8" />
        <circle cx="234" cy="146" r="4" fill="#94a3b8" />
      </g>
    </VocabSvgCanvas>
  ),

  'car seat': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={72} ry={9} />
      {/* Molded safety base */}
      <path
        d="M 96 146 L 208 146 L 216 164 C 216 168 208 170 198 170 L 106 170 C 96 170 88 168 88 164 Z"
        fill="#334155"
        {...ST}
      />
      {/* Blue belt-guide clips on base */}
      <rect x="108" y="152" width="16" height="8" rx="3" fill="#38bdf8" />
      <rect x="180" y="152" width="16" height="8" rx="3" fill="#38bdf8" />

      {/* Outer side-impact shell */}
      <path
        d="M 102 36
           C 102 20 202 20 202 36
           L 214 114
           C 216 138 196 150 176 150
           L 128 150
           C 108 150 88 138 90 114 Z"
        fill="#475569"
        {...ST}
      />

      {/* Plush padded seat liner & side bolster wings */}
      <path
        d="M 112 40
           C 112 28 192 28 192 40
           L 200 112
           C 202 130 186 140 170 140
           L 134 140
           C 118 140 102 130 104 112 Z"
        fill="#93c5fd"
        {...ST}
      />
      {/* Infant padded head pillow */}
      <rect x="124" y="34" width="56" height="32" rx="14" fill="#eff6ff" {...ST} />
      {/* Inner seat cushion */}
      <rect x="122" y="68" width="60" height="58" rx="12" fill="#dbeafe" {...ST_THIN} />

      {/* Unmistakable 5-point safety harness + chest clip + red release buckle */}
      <path
        d="M 138 66 L 146 106 L 122 126 M 166 66 L 158 106 L 182 126 M 152 108 L 152 136"
        fill="none"
        stroke="#1e293b"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Padded shoulder strap covers */}
      <rect x="133" y="70" width="11" height="22" rx="4" fill="#3b82f6" {...ST_THIN} />
      <rect x="160" y="70" width="11" height="22" rx="4" fill="#3b82f6" {...ST_THIN} />
      {/* Chest clip */}
      <rect x="142" y="88" width="20" height="7" rx="3" fill="#ffffff" {...ST_THIN} />
      {/* Center 5-point buckle */}
      <circle cx="152" cy="110" r="7" fill="#1e293b" {...ST_THIN} />
      <circle cx="152" cy="110" r="3.2" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'crib': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={170} rx={102} ry={9} />

      {/* Back rail & vertical slats */}
      <path d="M 64 56 Q 152 44 240 56 L 240 132 L 64 132 Z" fill="#e6b88a" opacity="0.45" />
      <path d="M 64 56 Q 152 44 240 56" fill="none" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      {[84, 102, 120, 138, 156, 174, 192, 210, 226].map((x) => (
        <line key={x} x1={x} y1="54" x2={x} y2="124" stroke="#9a6538" strokeWidth="2.4" />
      ))}

      {/* Cozy pastel mattress, pillow & tucked quilt inside crib */}
      <rect x="66" y="112" width="172" height="22" rx="6" fill="#ffffff" {...ST} />
      <ellipse cx="94" cy="108" rx="20" ry="8" fill="#dbeafe" {...ST_THIN} />
      <path d="M 118 106 Q 178 100 236 110 L 236 132 L 118 132 Z" fill="#93c5fd" {...ST} />

      {/* Front safety rail + evenly spaced vertical slats */}
      {[80, 96, 112, 128, 144, 160, 176, 192, 208, 224].map((x) => (
        <rect key={x} x={x - 2.5} y="68" width="5" height="68" fill="#d99b66" {...ST_THIN} />
      ))}
      {/* Top & bottom front horizontal rails */}
      <rect x="64" y="62" width="176" height="9" rx="4" fill="#b47b4c" {...ST} />
      <rect x="64" y="132" width="176" height="12" rx="4" fill="#b47b4c" {...ST} />

      {/* Sturdy corner posts with rounded wooden finials */}
      <rect x="54" y="42" width="12" height="126" rx="4" fill="#b47b4c" {...ST} />
      <rect x="238" y="42" width="12" height="126" rx="4" fill="#b47b4c" {...ST} />
      <circle cx="60" cy="37" r="6.5" fill="#d99b66" {...ST} />
      <circle cx="244" cy="37" r="6.5" fill="#d99b66" {...ST} />
    </VocabSvgCanvas>
  ),

  'mobile': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Curved wooden crib-attachment arm at top left */}
      <path
        d="M 48 176 L 48 54 C 48 22 92 18 152 20"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <path
        d="M 48 176 L 48 54 C 48 22 92 18 152 20"
        fill="none"
        stroke="#b47b4c"
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <circle cx="152" cy="20" r="5" fill="#fde68a" {...ST_THIN} />

      {/* Gently swaying nursery mobile assembly */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 20px' }}>
        <line x1="152" y1="25" x2="152" y2="52" {...ST_THIN} />

        {/* Crossed wooden mobile hanger ring/bars */}
        <ellipse cx="152" cy="56" rx="68" ry="12" fill="none" stroke="#1e2f47" strokeWidth="8.5" />
        <ellipse cx="152" cy="56" rx="68" ry="12" fill="none" stroke="#d99b66" strokeWidth="4.6" />
        <circle cx="152" cy="48" r="6" fill="#38bdf8" {...ST_THIN} />

        {/* Left cord: Fluffy white cloud */}
        <line x1="88" y1="59" x2="88" y2="108" {...ST_THIN} />
        <path
          d="M 72 118 C 64 118 64 106 73 105 C 75 96 89 96 93 103 C 103 102 106 118 96 118 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Center-left cord: Twinkling pastel star */}
        <line x1="126" y1="67" x2="126" y2="132" {...ST_THIN} />
        <path
          d="M 126 126 L 130 135 L 140 136 L 133 143 L 135 152 L 126 147 L 117 152 L 119 143 L 112 136 L 122 135 Z"
          fill="#fb7185"
          {...ST_THIN}
        />

        {/* Center cord: Golden crescent moon */}
        <line x1="158" y1="68" x2="158" y2="112" {...ST_THIN} />
        <path
          d="M 162 98 A 18 18 0 1 0 174 124 A 14 14 0 1 1 162 98 Z"
          fill="#fbbf24"
          {...ST}
        />

        {/* Right cord: Sky-blue star */}
        <line x1="214" y1="59" x2="214" y2="118" {...ST_THIN} />
        <path
          d="M 214 112 L 218 121 L 228 122 L 221 129 L 223 138 L 214 133 L 205 138 L 207 129 L 200 122 L 210 121 Z"
          fill="#60a5fa"
          {...ST_THIN}
        />
      </g>

      <StarFourPoint cx={106} cy={88} r={5.5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={192} cy={92} r={6} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'Moses basket': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={162} rx={98} ry={11} />

      {/* Back woven carry handle */}
      <path
        d="M 122 82 C 122 36 182 36 182 82"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <path d="M 122 82 C 122 36 182 36 182 82" fill="none" stroke="#c68b59" strokeWidth="6" strokeLinecap="round" />

      {/* Woven hood at one end of Moses basket */}
      <path
        d="M 62 94 C 58 50 98 42 126 78 Z"
        fill="#eab308"
        opacity="0.28"
      />
      <path
        d="M 62 94 C 58 50 98 42 126 78"
        fill="#f5deb3"
        {...ST}
      />
      <path d="M 66 90 L 106 54 M 76 92 L 118 66" stroke="#b47b4c" strokeWidth="1.8" />

      {/* Interior cozy baby pillow & pastel quilt */}
      <ellipse cx="152" cy="94" rx="90" ry="20" fill="#ffffff" {...ST} />
      <ellipse cx="102" cy="92" rx="22" ry="9" fill="#fef3c7" {...ST_THIN} />
      <path d="M 124 84 Q 182 80 232 94 Q 182 112 124 104 Z" fill="#bae6fd" {...ST_THIN} />

      {/* Main oval woven palm/wicker basket body */}
      <path
        d="M 58 96
           Q 152 116 246 96
           L 232 146
           C 226 158 192 162 152 162
           C 112 162 78 158 72 146 Z"
        fill="#e6b87d"
        {...ST}
      />

      {/* Woven basket diagonal & horizontal texture */}
      <path d="M 68 122 Q 152 138 236 122" fill="none" stroke="#9a6538" strokeWidth="1.9" />
      <path d="M 72 140 Q 152 154 232 140" fill="none" stroke="#9a6538" strokeWidth="1.9" />
      {[84, 106, 128, 152, 176, 198, 220].map((x) => (
        <line key={x} x1={x - 4} y1="108" x2={x + 4} y2="156" stroke="#9a6538" strokeWidth="1.6" />
      ))}

      {/* Scalloped white waffle-cotton liner draped over rim */}
      <path
        d="M 56 94
           Q 72 112 88 102 Q 104 116 120 105 Q 136 118 152 106 Q 168 118 184 105 Q 200 116 216 102 Q 232 112 248 94
           Q 152 112 56 94 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Front braided carry handle */}
      <path
        d="M 128 106 C 128 54 190 54 190 106"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <path d="M 128 106 C 128 54 190 54 190 106" fill="none" stroke="#d99b66" strokeWidth="6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'nursery': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Warm wooden nursery floor */}
      <rect x="0" y="138" width="304" height="54" fill="#f3dfc1" />
      <line x1="0" y1="138" x2="304" y2="138" {...ST} />

      {/* Cheerful bunting flags across nursery wall */}
      <path d="M 18 22 Q 96 44 174 20" fill="none" {...ST_THIN} />
      <polygon points="40,27 54,31 45,44" fill="#fb7185" {...ST_THIN} />
      <polygon points="72,33 88,34 79,48" fill="#fbbf24" {...ST_THIN} />
      <polygon points="106,33 122,31 115,46" fill="#34d399" {...ST_THIN} />
      <polygon points="138,29 152,25 147,41" fill="#60a5fa" {...ST_THIN} />

      {/* Sunny nursery window with curtains */}
      <rect x="190" y="26" width="68" height="62" rx="6" fill="#bae6fd" {...ST} />
      <circle cx="234" cy="46" r="10" fill="#fde047" />
      <line x1="224" y1="26" x2="224" y2="88" {...ST_THIN} />
      <line x1="190" y1="57" x2="258" y2="57" {...ST_THIN} />
      <path d="M 184 24 L 200 24 L 194 92 L 182 90 Z" fill="#fbcfe8" {...ST_THIN} />
      <path d="M 264 24 L 248 24 L 254 92 L 266 90 Z" fill="#fbcfe8" {...ST_THIN} />

      {/* Left: Baby crib inside the room */}
      <g>
        <rect x="30" y="88" width="92" height="44" rx="4" fill="#ffffff" {...ST} />
        <rect x="34" y="114" width="84" height="14" fill="#93c5fd" />
        {[44, 58, 72, 86, 100, 112].map((x) => (
          <line key={x} x1={x} y1="88" x2={x} y2="132" stroke="#b47b4c" strokeWidth="2.2" />
        ))}
        <rect x="26" y="78" width="8" height="68" rx="3" fill="#b47b4c" {...ST} />
        <rect x="120" y="78" width="8" height="68" rx="3" fill="#b47b4c" {...ST} />
        <rect x="30" y="86" width="92" height="6" fill="#d99b66" {...ST_THIN} />
        <rect x="30" y="128" width="92" height="7" fill="#d99b66" {...ST_THIN} />
      </g>

      {/* Right: Small nursery chest of drawers + night lamp */}
      <rect x="206" y="102" width="66" height="44" rx="5" fill="#ffffff" {...ST} />
      <line x1="206" y1="124" x2="272" y2="124" {...ST_THIN} />
      <circle cx="239" cy="113" r="2.5" fill="#b47b4c" />
      <circle cx="239" cy="135" r="2.5" fill="#b47b4c" />
      <path d="M 228 102 L 250 102 L 246 86 L 232 86 Z" fill="#fde68a" {...ST_THIN} />

      {/* Soft oval woven nursery rug + tiny toy blocks on floor */}
      <ellipse cx="158" cy="164" rx="56" ry="15" fill="#ddd6fe" {...ST} />
      <ellipse cx="158" cy="164" rx="38" ry="9" fill="#ede9fe" />
      <rect x="146" y="152" width="11" height="11" rx="2" fill="#ef4444" {...ST_THIN} />
      <rect x="159" y="154" width="10" height="10" rx="2" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'playpen': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={110} ry={12} />

      {/* Back enclosed playpen rails & mesh */}
      <polygon points="74,48 230,48 258,92 46,92" fill="#e0f2fe" opacity="0.6" />
      <rect x="70" y="44" width="164" height="54" rx="6" fill="#dbeafe" opacity="0.55" {...ST} />
      {[92, 112, 132, 152, 172, 192, 212].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="96" stroke="#93c5fd" strokeWidth="2" />
      ))}

      {/* Cushioned colorful foam playmat floor inside enclosure */}
      <polygon points="72,96 232,96 256,152 48,152" fill="#fef3c7" {...ST} />
      <polygon points="72,96 152,96 152,124 60,124" fill="#bbf7d0" />
      <polygon points="152,124 244,124 256,152 152,152" fill="#fbcfe8" />
      <polygon points="72,96 232,96 256,152 48,152" fill="none" {...ST} />

      {/* Safe baby toys inside playpen (striped ball & stacking ring) */}
      <circle cx="122" cy="126" r="12" fill="#fb7185" {...ST_THIN} />
      <path d="M 111 123 Q 122 131 133 123" fill="none" stroke="#ffffff" strokeWidth="2.4" />
      <ellipse cx="184" cy="134" rx="14" ry="6" fill="#38bdf8" {...ST_THIN} />
      <ellipse cx="184" cy="128" rx="10" ry="5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="184" cy="122" r="4.5" fill="#ef4444" {...ST_THIN} />

      {/* Side panels in 3/4 perspective */}
      <polygon points="48,88 72,44 72,96 48,152" fill="#bfdbfe" opacity="0.55" {...ST} />
      <polygon points="256,88 232,44 232,96 256,152" fill="#bfdbfe" opacity="0.55" {...ST} />

      {/* Front breathable mesh & vertical bars */}
      <rect x="48" y="92" width="208" height="62" fill="#ffffff" opacity="0.45" {...ST} />
      {[70, 90, 110, 130, 152, 174, 194, 214, 234].map((x) => (
        <line key={x} x1={x} y1="96" x2={x} y2="152" stroke="#64748b" strokeWidth="2.2" />
      ))}

      {/* Padded top safety rails & rounded corner bumpers */}
      <rect x="44" y="86" width="216" height="10" rx="5" fill="#285bcc" {...ST} />
      <rect x="44" y="148" width="216" height="9" rx="4.5" fill="#285bcc" {...ST} />
      <circle cx="48" cy="91" r="7" fill="#fbbf24" {...ST} />
      <circle cx="256" cy="91" r="7" fill="#fbbf24" {...ST} />
      <circle cx="72" cy="46" r="6" fill="#fbbf24" {...ST} />
      <circle cx="232" cy="46" r="6" fill="#fbbf24" {...ST} />
    </VocabSvgCanvas>
  ),

  'stair gate': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      {/* Ascending wooden stairs behind safety gate */}
      <polygon points="62,166 242,166 242,24 148,24" fill="#f5ead6" />
      {[0, 1, 2, 3, 4].map((step) => {
        const y = 142 - step * 24
        const xLeft = 78 + step * 14
        return (
          <g key={step}>
            <rect x={xLeft} y={y} width={236 - xLeft} height="8" fill="#d99b66" {...ST_THIN} />
            <rect x={xLeft + 4} y={y + 8} width={232 - xLeft} height="16" fill="#f8fafc" {...ST_THIN} />
          </g>
        )
      })}

      {/* Left wall pillar & right wooden stair newel post + banister */}
      <rect x="36" y="20" width="28" height="150" rx="3" fill="#e2e8f0" {...ST} />
      <line x1="226" y1="86" x2="274" y2="30" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
      <line x1="226" y1="86" x2="274" y2="30" stroke="#b47b4c" strokeWidth="6.8" strokeLinecap="round" />
      <rect x="220" y="68" width="22" height="102" rx="4" fill="#b47b4c" {...ST} />
      <circle cx="231" cy="61" r="7" fill="#d99b66" {...ST} />

      {/* Floor line */}
      <line x1="20" y1="170" x2="284" y2="170" {...ST} />

      {/* Crisp white pressure-mounted metal safety stair gate */}
      <g>
        {/* Pressure bolts against wall & post */}
        <line x1="64" y1="88" x2="76" y2="88" stroke="#475569" strokeWidth="4" />
        <line x1="64" y1="154" x2="76" y2="154" stroke="#475569" strokeWidth="4" />
        <line x1="208" y1="88" x2="220" y2="88" stroke="#475569" strokeWidth="4" />
        <line x1="208" y1="154" x2="220" y2="154" stroke="#475569" strokeWidth="4" />

        {/* Vertical gate spindles */}
        {[92, 110, 128, 146, 164, 182, 196].map((x) => (
          <g key={x}>
            <line x1={x} y1="80" x2={x} y2="162" stroke="#1e2f47" strokeWidth="7.5" />
            <line x1={x} y1="80" x2={x} y2="162" stroke="#ffffff" strokeWidth="3.8" />
          </g>
        ))}
        {/* Outer gate frame */}
        <rect x="74" y="78" width="136" height="86" rx="4" fill="none" stroke="#1e2f47" strokeWidth="10.5" />
        <rect x="74" y="78" width="136" height="86" rx="4" fill="none" stroke="#ffffff" strokeWidth="6" />

        {/* Highlighted childproof top safety latch */}
        <rect x="184" y="71" width="28" height="14" rx="5" fill="#ef4444" {...ST} />
        <circle cx="194" cy="78" r="2.5" fill="#ffffff" />
        <DirectionArrow x1={198} y1={46} x2={198} y2={66} color="#ef4444" width={2.8} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'stroller / buggy (often UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={170} rx={84} ry={9} />

      {/* Angled lightweight push frame & ergonomic umbrella grip */}
      <path d="M 118 144 L 84 42 Q 78 28 66 32" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <path d="M 66 32 Q 78 28 84 42" fill="none" stroke="#ef4444" strokeWidth="6.5" strokeLinecap="round" />

      {/* Under-seat mesh shopping basket */}
      <polygon points="116,132 186,132 178,148 122,148" fill="#cbd5e1" {...ST_THIN} />
      <line x1="112" y1="146" x2="202" y2="146" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="154" y1="98" x2="204" y2="146" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />

      {/* Compact folding sun visor canopy */}
      <path
        d="M 102 44 C 128 24 166 30 176 58 L 114 74 Z"
        fill="#0d9488"
        {...ST}
      />
      <line x1="114" y1="74" x2="152" y2="34" stroke="#5eead4" strokeWidth="1.8" />

      {/* Forward-facing upright reclined toddler seat (contrasts pram!) */}
      <path
        d="M 108 58
           L 138 112
           L 188 112
           L 202 134
           L 188 138
           L 178 122
           L 126 122
           L 96 64 Z"
        fill="#14b8a6"
        {...ST}
      />
      {/* Front bumper bar & 5-point strap */}
      <path d="M 146 96 Q 186 84 188 112" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="120" y1="74" x2="144" y2="108" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
      {/* Footrest plate */}
      <rect x="190" y="132" width="22" height="6" rx="3" fill="#1e293b" />

      {/* Rear wheel with red brake pedal + compact dual swivel front wheel */}
      <g>
        <circle cx="112" cy="152" r="16" fill="#1e293b" {...ST} />
        <circle cx="112" cy="152" r="8" fill="#e2e8f0" {...ST_THIN} />
        <rect x="92" y="144" width="10" height="5" rx="2" fill="#ef4444" {...ST_THIN} />
      </g>
      <g>
        <circle cx="198" cy="154" r="13" fill="#475569" {...ST} />
        <circle cx="206" cy="154" r="13" fill="#1e293b" {...ST} />
        <circle cx="206" cy="154" r="6" fill="#e2e8f0" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Toys and indoor games (20 terms)
     ------------------------------------------------------------------------ */

  'toys': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={148} cy={168} rx={106} ry={10} />

      {/* Open hinged wooden toy-box lid tilted back BEHIND the toys */}
      <polygon points="68,88 214,88 206,40 76,40" fill="#fef3c7" {...ST} />
      <polygon points="78,86 204,86 199,48 83,48" fill="#fde68a" />

      {/* Toys peeking out of open wooden toy chest */}
      {/* Rainbow stacking rings on left inside box */}
      <ellipse cx="102" cy="84" rx="18" ry="7" fill="#3b82f6" {...ST_THIN} />
      <ellipse cx="102" cy="76" rx="14" ry="6" fill="#22c55e" {...ST_THIN} />
      <ellipse cx="102" cy="68" rx="10" ry="5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="102" cy="60" r="5.5" fill="#ef4444" {...ST_THIN} />

      {/* Cute teddy bear peeking over center */}
      <circle cx="134" cy="58" r="7" fill="#b47b4c" {...ST_THIN} />
      <circle cx="162" cy="58" r="7" fill="#b47b4c" {...ST_THIN} />
      <circle cx="148" cy="72" r="18" fill="#c68b59" {...ST} />
      <circle cx="142" cy="69" r="2.2" fill="#1e2f47" />
      <circle cx="154" cy="69" r="2.2" fill="#1e2f47" />
      <ellipse cx="148" cy="75" rx="6" ry="4" fill="#fde68a" />
      <circle cx="148" cy="74" r="2" fill="#1e2f47" />

      {/* Spinning colorful pinwheel sticking out on right */}
      <line x1="184" y1="92" x2="196" y2="50" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '196px 50px' }}>
        <path d="M 196 50 L 196 28 Q 212 32 196 50 Z" fill="#ef4444" {...ST_THIN} />
        <path d="M 196 50 L 218 50 Q 214 66 196 50 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M 196 50 L 196 72 Q 180 68 196 50 Z" fill="#3b82f6" {...ST_THIN} />
        <path d="M 196 50 L 174 50 Q 178 34 196 50 Z" fill="#22c55e" {...ST_THIN} />
        <circle cx="196" cy="50" r="3.5" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Front wooden toy box wall */}
      <rect x="68" y="88" width="146" height="72" rx="8" fill="#f59e0b" {...ST} />
      <rect x="78" y="98" width="126" height="52" rx="5" fill="#fbbf24" {...ST_THIN} />
      <StarFourPoint cx={141} cy={124} r={12} fill="#ffffff" />

      {/* Small red toy car on floor beside chest */}
      <g>
        <path d="M 220 154 L 268 154 L 266 140 L 254 140 L 246 128 L 230 128 L 224 140 Z" fill="#ef4444" {...ST} />
        <polygon points="232,131 244,131 250,140 228,140" fill="#bae6fd" {...ST_THIN} />
        <circle cx="232" cy="156" r="7" fill="#1e293b" {...ST_THIN} />
        <circle cx="256" cy="156" r="7" fill="#1e293b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'games': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={106} ry={10} />

      {/* Left: Game spinner wheel with spinning pointer */}
      <g>
        <circle cx="96" cy="98" r="44" fill="#ffffff" {...ST} />
        <path d="M 96 98 L 96 58 A 40 40 0 0 1 136 98 Z" fill="#f87171" />
        <path d="M 96 98 L 136 98 A 40 40 0 0 1 96 138 Z" fill="#60a5fa" />
        <path d="M 96 98 L 96 138 A 40 40 0 0 1 56 98 Z" fill="#4ade80" />
        <path d="M 96 98 L 56 98 A 40 40 0 0 1 96 58 Z" fill="#fde047" />
        <circle cx="96" cy="98" r="40" fill="none" {...ST_THIN} />
        <line x1="56" y1="98" x2="136" y2="98" {...ST_THIN} />
        <line x1="96" y1="58" x2="96" y2="138" {...ST_THIN} />
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '96px 98px' }}>
          <polygon points="96,66 101,98 96,106 91,98" fill="#1e2f47" />
          <circle cx="96" cy="98" r="4.5" fill="#ffffff" {...ST_THIN} />
        </g>
      </g>

      {/* Top-right: Pair of spotted dice bouncing */}
      <g className="vv-box vv-anim-bounce">
        <g transform="rotate(-14 184 62)">
          <rect x="164" y="42" width="38" height="38" rx="8" fill="#ffffff" {...ST} />
          <circle cx="174" cy="52" r="3" fill="#1e2f47" />
          <circle cx="183" cy="61" r="3" fill="#ef4444" />
          <circle cx="192" cy="70" r="3" fill="#1e2f47" />
        </g>
        <g transform="rotate(16 232 76)">
          <rect x="212" y="56" width="38" height="38" rx="8" fill="#ffffff" {...ST} />
          <circle cx="222" cy="66" r="2.8" fill="#1e2f47" />
          <circle cx="240" cy="66" r="2.8" fill="#1e2f47" />
          <circle cx="231" cy="75" r="2.8" fill="#1e2f47" />
          <circle cx="222" cy="84" r="2.8" fill="#1e2f47" />
          <circle cx="240" cy="84" r="2.8" fill="#1e2f47" />
        </g>
      </g>

      {/* Bottom-right: Colorful player pawns / meeples */}
      <g>
        <path d="M 164 156 L 172 126 L 184 126 L 192 156 Z" fill="#2563eb" {...ST} />
        <circle cx="178" cy="118" r="9" fill="#3b82f6" {...ST} />

        <path d="M 204 158 L 212 130 L 224 130 L 232 158 Z" fill="#16a34a" {...ST} />
        <circle cx="218" cy="122" r="8.5" fill="#22c55e" {...ST} />

        <path d="M 240 154 L 247 128 L 257 128 L 264 154 Z" fill="#ef4444" {...ST} />
        <circle cx="252" cy="120" r="8" fill="#fb7185" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'ball': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={48} ry={9} />
      <defs>
        <clipPath id={`${uid}-ball`}>
          <circle cx="152" cy="96" r="54" />
        </clipPath>
      </defs>

      {/* Glossy bouncing striped play ball */}
      <g className="vv-box vv-anim-bounce">
        <g clipPath={`url(#${uid}-ball)`}>
          <circle cx="152" cy="96" r="54" fill="#ffffff" />
          {/* Curved meridian color panels */}
          <path d="M 136 42 C 92 64 92 128 136 150 L 94 152 L 94 40 Z" fill="#ef4444" />
          <path d="M 136 42 C 118 72 118 120 136 150 C 156 126 156 66 136 42 Z" fill="#fbbf24" />
          <path d="M 136 42 C 166 64 166 128 136 150 C 188 134 196 68 136 42 Z" fill="#ffffff" />
          <path d="M 164 40 C 194 72 194 120 164 152 L 212 152 L 212 40 Z" fill="#2563eb" />
          {/* Panel seam strokes */}
          <path d="M 136 42 C 92 64 92 128 136 150" fill="none" {...ST_THIN} />
          <path d="M 136 42 C 118 72 118 120 136 150" fill="none" {...ST_THIN} />
          <path d="M 136 42 C 166 64 166 128 136 150" fill="none" {...ST_THIN} />
          <path d="M 164 40 C 194 72 194 120 164 152" fill="none" {...ST_THIN} />
        </g>
        <circle cx="152" cy="96" r="54" fill="none" {...ST} />
        {/* Top white polar seam cap */}
        <ellipse cx="138" cy="54" rx="13" ry="9" transform="rotate(-22 138 54)" fill="#ffffff" {...ST} />
        {/* Glossy specular arc */}
        <path d="M 114 68 A 42 42 0 0 1 142 50" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'balloon': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Secondary pastel balloon floating behind */}
      <g className="vv-box vv-anim-float-delay">
        <path d="M 196 116 Q 204 136 194 154 Q 186 168 196 180" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="196,110 191,117 201,117" fill="#38bdf8" {...ST_THIN} />
        <path
          d="M 196 36 C 224 36 234 64 226 88 C 220 104 204 112 196 112 C 188 112 172 104 166 88 C 158 64 168 36 196 36 Z"
          fill="#60a5fa"
          {...ST}
        />
        <path d="M 178 54 A 20 24 0 0 1 190 44" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Primary glossy coral-red helium balloon */}
      <g className="vv-box vv-anim-float">
        <path d="M 126 124 Q 114 144 128 160 Q 138 172 124 184" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        {/* Neck knot */}
        <polygon points="126,116 119,125 133,125" fill="#ef4444" {...ST} />
        {/* Classic pear-teardrop latex balloon silhouette */}
        <path
          d="M 126 22
             C 164 22 178 56 166 88
             C 158 108 138 118 126 118
             C 114 118 94 108 86 88
             C 74 56 88 22 126 22 Z"
          fill="#fb7185"
          {...ST}
        />
        <path d="M 120 118 L 132 118" {...ST_THIN} />
        {/* Crisp glossy highlight */}
        <path d="M 100 48 A 28 32 0 0 1 118 32" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
        <circle cx="96" cy="60" r="2.6" fill="#ffffff" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  'board games': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={164} rx={116} ry={11} />

      {/* Isometric folded-open tabletop game board */}
      <polygon points="36,126 84,54 244,54 268,144" fill="#1e3a8a" {...ST} />
      <polygon points="44,122 88,58 238,58 258,138" fill="#fef9c3" {...ST} />
      {/* Center fold crease */}
      <line x1="163" y1="58" x2="151" y2="131" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />

      {/* Winding colorful board-game tile path */}
      <path
        d="M 74 112 L 134 112 C 150 112 152 92 136 92 L 96 92 C 82 92 86 74 102 74 L 214 74 C 232 74 236 116 212 118 L 182 118"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Individual colored track squares */}
      {[
        [74, 112, '#4ade80'],
        [96, 112, '#fde047'],
        [118, 112, '#fb7185'],
        [136, 92, '#60a5fa'],
        [114, 92, '#c084fc'],
        [104, 74, '#fde047'],
        [130, 74, '#4ade80'],
        [156, 74, '#fb7185'],
        [182, 74, '#60a5fa'],
        [208, 74, '#fde047'],
        [222, 102, '#4ade80'],
        [192, 118, '#f59e0b'],
      ].map(([cx, cy, color], idx) => (
        <rect key={idx} x={cx - 8} y={cy - 6} width="16" height="12" rx="3" fill={color} {...ST_THIN} />
      ))}

      {/* Standing red & blue game pawns on the path */}
      <g>
        <ellipse cx="118" cy="112" rx="7" ry="3.5" fill="#991b1b" />
        <path d="M 111 112 L 115 90 L 121 90 L 125 112 Z" fill="#ef4444" {...ST_THIN} />
        <circle cx="118" cy="86" r="5.5" fill="#ef4444" {...ST_THIN} />
      </g>
      <g>
        <ellipse cx="182" cy="74" rx="7" ry="3.5" fill="#1e40af" />
        <path d="M 175 74 L 179 52 L 185 52 L 189 74 Z" fill="#2563eb" {...ST_THIN} />
        <circle cx="182" cy="48" r="5.5" fill="#3b82f6" {...ST_THIN} />
      </g>

      {/* Die foreground */}
      <g transform="rotate(-12 96 154)">
        <rect x="80" y="138" width="28" height="28" rx="6" fill="#ffffff" {...ST} />
        <circle cx="88" cy="146" r="2.2" fill="#1e2f47" />
        <circle cx="100" cy="146" r="2.2" fill="#1e2f47" />
        <circle cx="88" cy="158" r="2.2" fill="#1e2f47" />
        <circle cx="100" cy="158" r="2.2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'building blocks': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={166} rx={98} ry={9} />

      {/* Classic smooth wooden & painted geometric blocks (積み木 castle) */}
      {/* Base left & right wooden cubes */}
      <rect x="64" y="122" width="40" height="40" rx="3" fill="#e6b87d" {...ST} />
      <rect x="200" y="122" width="40" height="40" rx="3" fill="#e6b87d" {...ST} />

      {/* Central bridge arch block + two cylindrical columns */}
      <rect x="112" y="114" width="20" height="48" rx="2" fill="#60a5fa" {...ST} />
      <rect x="172" y="114" width="20" height="48" rx="2" fill="#60a5fa" {...ST} />
      <path
        d="M 108 78 L 196 78 L 196 114 L 172 114 A 20 20 0 0 0 132 114 L 108 114 Z"
        fill="#fbbf24"
        {...ST}
      />

      {/* Second-tier square block & side turret blocks */}
      <rect x="132" y="46" width="40" height="32" rx="2" fill="#4ade80" {...ST} />
      <rect x="70" y="92" width="28" height="30" rx="2" fill="#f87171" {...ST} />
      <rect x="206" y="92" width="28" height="30" rx="2" fill="#f87171" {...ST} />

      {/* Triangular roof prisms on top (smooth geometric solids, zero studs!) */}
      <polygon points="152,18 126,46 178,46" fill="#ef4444" {...ST} />
      <polygon points="84,70 66,92 102,92" fill="#3b82f6" {...ST} />
      <polygon points="220,70 202,92 238,92" fill="#3b82f6" {...ST} />

      {/* Subtle wood grain lines on natural base blocks */}
      <path d="M 72 134 Q 84 138 96 134 M 72 148 Q 84 152 96 148" fill="none" stroke="#b47b4c" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 208 134 Q 220 138 232 134 M 208 148 Q 220 152 232 148" fill="none" stroke="#b47b4c" strokeWidth="1.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'building bricks': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />

      {/* Interlocking plastic bricks with raised cylindrical studs */}
      {/* Bottom left: Yellow 4-stud brick */}
      <g>
        <rect x="56" y="122" width="92" height="38" rx="3" fill="#fbbf24" {...ST} />
        <line x1="62" y1="128" x2="142" y2="128" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
        {[70, 92, 114, 136].map((sx) => (
          <rect key={sx - 7} x={sx - 7} y="113" width="14" height="9" rx="2" fill="#fcd34d" {...ST_THIN} />
        ))}
      </g>

      {/* Bottom right: Green 4-stud brick */}
      <g>
        <rect x="156" y="122" width="92" height="38" rx="3" fill="#22c55e" {...ST} />
        <line x1="162" y1="128" x2="242" y2="128" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" />
        {[170, 192, 214, 236].map((sx) => (
          <rect key={sx - 7} x={sx - 7} y="113" width="14" height="9" rx="2" fill="#4ade80" {...ST_THIN} />
        ))}
      </g>

      {/* Middle bridging brick: Blue 4-stud brick locking left & right together */}
      <g>
        <rect x="106" y="84" width="92" height="38" rx="3" fill="#2563eb" {...ST} />
        <line x1="112" y1="90" x2="192" y2="90" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        {[120, 142, 164, 186].map((sx) => (
          <rect key={sx - 7} x={sx - 7} y="75" width="14" height="9" rx="2" fill="#3b82f6" {...ST_THIN} />
        ))}
      </g>

      {/* Top brick hovering & clicking down onto the studs */}
      <g className="vv-box vv-anim-float">
        <line x1="130" y1="62" x2="130" y2="72" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1="174" y1="62" x2="174" y2="72" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="3 3" />
        <rect x="128" y="28" width="48" height="34" rx="3" fill="#ef4444" {...ST} />
        <line x1="134" y1="34" x2="170" y2="34" stroke="#fca5a5" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="134" y="19" width="14" height="9" rx="2" fill="#f87171" {...ST_THIN} />
        <rect x="156" y="19" width="14" height="9" rx="2" fill="#f87171" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'doll': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={170} rx={52} ry={8} />

      {/* Braided yarn pigtails + pink ribbons */}
      <circle cx="116" cy="54" r="9" fill="#d97706" {...ST} />
      <circle cx="110" cy="68" r="8" fill="#d97706" {...ST} />
      <circle cx="106" cy="80" r="6" fill="#f59e0b" {...ST_THIN} />
      <path d="M 114 44 L 106 38 L 108 48 Z M 118 44 L 126 38 L 124 48 Z" fill="#ec4899" {...ST_THIN} />

      <circle cx="188" cy="54" r="9" fill="#d97706" {...ST} />
      <circle cx="194" cy="68" r="8" fill="#d97706" {...ST} />
      <circle cx="198" cy="80" r="6" fill="#f59e0b" {...ST_THIN} />
      <path d="M 186 44 L 178 38 L 180 48 Z M 190 44 L 198 38 L 196 48 Z" fill="#ec4899" {...ST_THIN} />

      {/* Arms & legs */}
      <path d="M 128 84 L 98 106 C 92 110 98 118 104 114 L 130 96 Z" fill="#fbd3b4" {...ST} />
      <path d="M 176 84 L 206 106 C 212 110 206 118 200 114 L 174 96 Z" fill="#fbd3b4" {...ST} />

      {/* Striped stockings & Mary Jane shoes */}
      <rect x="134" y="132" width="13" height="28" rx="5" fill="#ffffff" {...ST} />
      <line x1="134" y1="142" x2="147" y2="142" stroke="#fb7185" strokeWidth="3" />
      <line x1="134" y1="150" x2="147" y2="150" stroke="#fb7185" strokeWidth="3" />
      <ellipse cx="138" cy="162" rx="11" ry="6" fill="#1e2f47" />

      <rect x="157" y="132" width="13" height="28" rx="5" fill="#ffffff" {...ST} />
      <line x1="157" y1="142" x2="170" y2="142" stroke="#fb7185" strokeWidth="3" />
      <line x1="157" y1="150" x2="170" y2="150" stroke="#fb7185" strokeWidth="3" />
      <ellipse cx="166" cy="162" rx="11" ry="6" fill="#1e2f47" />

      {/* A-line polka-dot dress & Peter Pan collar */}
      <polygon points="134,76 170,76 190,136 114,136" fill="#f43f5e" {...ST} />
      <path d="M 114 130 Q 152 138 190 130 L 190 136 L 114 136 Z" fill="#ffffff" {...ST_THIN} />
      <circle cx="140" cy="102" r="3" fill="#ffffff" />
      <circle cx="162" cy="100" r="3" fill="#ffffff" />
      <circle cx="152" cy="116" r="3" fill="#ffffff" />
      <circle cx="130" cy="120" r="3" fill="#ffffff" />
      <circle cx="174" cy="120" r="3" fill="#ffffff" />
      <path d="M 136 76 Q 144 88 152 78 Q 160 88 168 76 Z" fill="#ffffff" {...ST_THIN} />

      {/* Sweet rag-doll head, yarn bangs, rosy cheeks & smile */}
      <circle cx="152" cy="52" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 128 48 C 130 24 174 24 176 48 Q 164 38 152 44 Q 140 38 128 48 Z" fill="#d97706" {...ST} />
      <circle cx="143" cy="53" r="2.6" fill="#1e2f47" />
      <circle cx="161" cy="53" r="2.6" fill="#1e2f47" />
      <circle cx="136" cy="59" r="4" fill="#fda4af" opacity="0.7" />
      <circle cx="168" cy="59" r="4" fill="#fda4af" opacity="0.7" />
      <path d="M 146 61 Q 152 66 158 61" fill="none" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'dollhouse / doll’s house': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={98} ry={8} />

      {/* Chimney & pitched shingled roof of open-front dollhouse */}
      <rect x="196" y="20" width="16" height="26" rx="2" fill="#ef4444" {...ST} />
      <polygon points="152,14 64,62 240,62" fill="#fb7185" {...ST} />
      <polygon points="152,24 80,62 224,62" fill="#fef3c7" {...ST_THIN} />
      <circle cx="152" cy="46" r="8" fill="#bae6fd" {...ST_THIN} />

      {/* Main 2-story open interior box (4 miniature furnished rooms) */}
      <rect x="76" y="62" width="152" height="106" fill="#ffffff" {...ST} />
      {/* Room wallpaper fills */}
      <rect x="78" y="64" width="73" height="50" fill="#fce7f3" />
      <rect x="153" y="64" width="73" height="50" fill="#e0f2fe" />
      <rect x="78" y="116" width="73" height="50" fill="#fef9c3" />
      <rect x="153" y="116" width="73" height="50" fill="#dcfce7" />

      {/* Interior floor & dividing wall */}
      <line x1="76" y1="115" x2="228" y2="115" stroke="#b47b4c" strokeWidth="4" />
      <line x1="152" y1="62" x2="152" y2="168" stroke="#b47b4c" strokeWidth="4" />
      <rect x="76" y="62" width="152" height="106" fill="none" {...ST} />
      <rect x="70" y="164" width="164" height="6" rx="3" fill="#b47b4c" {...ST} />

      {/* Upstairs left: Miniature bed & lamp */}
      <rect x="86" y="96" width="44" height="16" rx="3" fill="#f472b6" {...ST_THIN} />
      <rect x="86" y="88" width="6" height="24" fill="#b47b4c" {...ST_THIN} />
      <rect x="92" y="91" width="14" height="6" rx="2" fill="#ffffff" {...ST_THIN} />

      {/* Upstairs right: Miniature bathtub & mirror */}
      <ellipse cx="190" cy="80" rx="8" ry="10" fill="#ffffff" {...ST_THIN} />
      <path d="M 168 100 L 214 100 C 212 112 170 112 168 100 Z" fill="#ffffff" {...ST_THIN} />

      {/* Downstairs left: Miniature dining table & two chairs */}
      <rect x="102" y="144" width="26" height="4" fill="#b47b4c" {...ST_THIN} />
      <line x1="115" y1="148" x2="115" y2="164" {...ST_THIN} />
      <path d="M 90 136 L 90 164 M 90 152 L 98 152 L 98 164" fill="none" {...ST_THIN} />
      <path d="M 138 136 L 138 164 M 138 152 L 130 152 L 130 164" fill="none" {...ST_THIN} />

      {/* Downstairs right: Miniature sofa & floor lamp */}
      <rect x="164" y="146" width="40" height="16" rx="4" fill="#38bdf8" {...ST_THIN} />
      <rect x="168" y="138" width="32" height="10" rx="3" fill="#60a5fa" {...ST_THIN} />
      <line x1="214" y1="134" x2="214" y2="164" {...ST_THIN} />
      <polygon points="208,134 220,134 217,126 211,126" fill="#fde047" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'jigsaw puzzle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={164} rx={88} ry={9} />

      {/* Piece 1 (Top-Left: Blue sky + golden sun) */}
      <path
        d="M 64 38
           L 140 38
           L 140 58 C 154 54 154 78 140 74 L 140 96
           L 116 96 C 120 110 96 110 100 96 L 64 96 Z"
        fill="#60a5fa"
        {...ST}
      />
      <circle cx="96" cy="64" r="13" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />

      {/* Piece 3 (Bottom-Left: Green meadow hill) */}
      <path
        d="M 64 96
           L 100 96 C 96 110 120 110 116 96 L 140 96
           L 140 118 C 126 114 126 138 140 134 L 140 154
           L 64 154 Z"
        fill="#4ade80"
        {...ST}
      />

      {/* Piece 4 (Bottom-Right: Warm path & flowers) */}
      <path
        d="M 140 96
           L 168 96 C 164 82 188 82 184 96 L 216 96
           L 216 154
           L 140 154
           L 140 134 C 126 138 126 114 140 118 Z"
        fill="#22c55e"
        {...ST}
      />
      <circle cx="186" cy="130" r="6" fill="#fb7185" {...ST_THIN} />
      <circle cx="186" cy="130" r="2.2" fill="#fde047" />

      {/* Piece 2 (Top-Right): Animated sliding smoothly into its interlocking slot! */}
      <g className="vv-box vv-anim-slide-left">
        <g transform="translate(22, -6)">
          <path
            d="M 140 38
               L 216 38
               L 216 96
               L 184 96 C 188 82 164 82 168 96 L 140 96
               L 140 74 C 154 78 154 54 140 58 Z"
            fill="#fbbf24"
            {...ST}
          />
          {/* White cloud detail on piece */}
          <path d="M 166 68 C 160 68 160 58 168 58 C 170 51 182 51 185 57 C 193 57 194 68 186 68 Z" fill="#ffffff" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'kite': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Breezy sky clouds & wind lines */}
      <path d="M 34 62 Q 66 56 96 62" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 206 116 Q 238 110 268 116" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave-delay" />
      <path d="M 42 128 C 32 128 32 114 42 114 C 46 104 62 104 66 112 C 76 112 78 128 66 128 Z" fill="#ffffff" opacity="0.85" />

      {/* Taut kite string from bottom left */}
      <path d="M 52 178 Q 108 138 160 82" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

      {/* Soaring 4-color diamond kite + ribbon tail */}
      <g className="vv-box vv-anim-float">
        {/* Looping tail & colorful bow ties */}
        <path
          d="M 136 116 C 152 138 182 126 196 146 C 210 166 238 152 252 168"
          fill="none"
          {...ST}
        />
        {[
          [158, 129, '#ef4444'],
          [192, 141, '#3b82f6'],
          [226, 159, '#fbbf24'],
        ].map(([bx, by, col], idx) => (
          <g key={idx}>
            <polygon points={`${bx},${by} ${bx - 8},${by - 6} ${bx - 6},${by + 6}`} fill={col} {...ST_THIN} />
            <polygon points={`${bx},${by} ${bx + 8},${by - 6} ${bx + 6},${by + 6}`} fill={col} {...ST_THIN} />
          </g>
        ))}

        {/* Four diamond quadrants tilted into the breeze */}
        <polygon points="184,24 160,68 124,56" fill="#ef4444" {...ST} />
        <polygon points="184,24 204,80 160,68" fill="#fbbf24" {...ST} />
        <polygon points="124,56 160,68 136,116" fill="#3b82f6" {...ST} />
        <polygon points="160,68 204,80 136,116" fill="#22c55e" {...ST} />

        {/* Wooden cross-spars */}
        <line x1="184" y1="24" x2="136" y2="116" {...ST} />
        <line x1="124" y1="56" x2="204" y2="80" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'marbles': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      {/* Chalk/sand play ring on ground */}
      <ellipse cx="168" cy="112" rx="92" ry="48" fill="#f5ead6" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="7 5" />

      {/* Cluster of glossy glass marbles with internal cat's-eye swirls */}
      {[
        { cx: 146, cy: 92, r: 17, bg: '#dbeafe', swirl: '#2563eb' },
        { cx: 188, cy: 86, r: 16, bg: '#dcfce7', swirl: '#16a34a' },
        { cx: 214, cy: 114, r: 18, bg: '#fef3c7', swirl: '#d97706' },
        { cx: 168, cy: 124, r: 19, bg: '#ffe4e6', swirl: '#e11d48' },
      ].map((m, idx) => (
        <g key={idx}>
          <ellipse cx={m.cx + 3} cy={m.cy + m.r} rx={m.r * 0.85} ry={m.r * 0.32} fill="#0f172a" opacity="0.12" />
          <circle cx={m.cx} cy={m.cy} r={m.r} fill={m.bg} {...ST} />
          {/* Internal twisted ribbon cat's-eye */}
          <path
            d={`M ${m.cx - m.r * 0.65} ${m.cy + m.r * 0.35} C ${m.cx - m.r * 0.2} ${m.cy - m.r * 0.6} ${m.cx + m.r * 0.2} ${m.cy + m.r * 0.6} ${m.cx + m.r * 0.65} ${m.cy - m.r * 0.35}`}
            fill="none"
            stroke={m.swirl}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx={m.cx - m.r * 0.35} cy={m.cy - m.r * 0.35} r={m.r * 0.22} fill="#ffffff" />
        </g>
      ))}

      {/* Large shooter marble rolling into the ring */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="78" cy="139" rx="18" ry="6" fill="#0f172a" opacity="0.14" />
        <circle cx="76" cy="118" r="22" fill="#ede9fe" {...ST} />
        <path
          d="M 61 128 C 68 102 84 134 91 108"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="68" cy="109" r="5" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'playing cards': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={88} ry={9} />

      {/* Left card: Red Diamond */}
      <g transform="rotate(-20 120 118)">
        <rect x="74" y="34" width="84" height="120" rx="9" fill="#ffffff" {...ST} />
        <polygon points="86,44 92,52 86,60 80,52" fill="#ef4444" />
        <polygon points="116,68 134,94 116,120 98,94" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Center card: Navy Spade */}
      <g>
        <rect x="110" y="26" width="84" height="120" rx="9" fill="#ffffff" {...ST} />
        <circle cx="122" cy="43" r="4.5" fill="#1e2f47" />
        <path
          d="M 152 60
             C 152 60 128 84 128 97
             C 128 106 136 111 144 107
             L 140 118 L 164 118 L 160 107
             C 168 111 176 106 176 97
             C 176 84 152 60 152 60 Z"
          fill="#1e2f47"
        />
      </g>

      {/* Right card: Crimson Heart */}
      <g transform="rotate(20 184 118)">
        <rect x="146" y="34" width="84" height="120" rx="9" fill="#ffffff" {...ST} />
        <path
          d="M 160 58 C 153 52 154 45 158 45 C 160 45 160 47 160 48 C 160 47 161 45 163 45 C 167 45 168 52 160 58 Z"
          fill="#ef4444"
        />
        <path
          d="M 188 118
             C 162 98 164 74 178 74
             C 184 74 188 80 188 84
             C 188 80 192 74 198 74
             C 212 74 214 98 188 118 Z"
          fill="#ef4444"
          {...ST_THIN}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'puppet': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={176} rx={44} ry={7} />

      {/* Marionette string puppet swaying from wooden cross-bar controller */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 22px' }}>
        {/* Wooden cross control bar at top */}
        <rect x="104" y="18" width="96" height="9" rx="4" fill="#b47b4c" {...ST} />
        <rect x="147" y="10" width="10" height="24" rx="3" fill="#d99b66" {...ST} />

        {/* Taut marionette control strings */}
        <line x1="114" y1="27" x2="110" y2="96" stroke="#64748b" strokeWidth="1.6" />
        <line x1="190" y1="27" x2="194" y2="96" stroke="#64748b" strokeWidth="1.6" />
        <line x1="152" y1="34" x2="152" y2="56" stroke="#64748b" strokeWidth="1.6" />
        <line x1="136" y1="27" x2="138" y2="144" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="168" y1="27" x2="166" y2="144" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="3 3" />

        {/* Articulated wooden legs */}
        <line x1="144" y1="128" x2="136" y2="162" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
        <line x1="160" y1="128" x2="168" y2="162" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
        <circle cx="140" cy="144" r="4" fill="#fde68a" {...ST_THIN} />
        <circle cx="164" cy="144" r="4" fill="#fde68a" {...ST_THIN} />
        <ellipse cx="132" cy="165" rx="9" ry="5" fill="#ef4444" {...ST_THIN} />
        <ellipse cx="172" cy="165" rx="9" ry="5" fill="#ef4444" {...ST_THIN} />

        {/* Articulated arms raised by strings */}
        <path d="M 136 92 L 110 96" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
        <path d="M 168 92 L 194 96" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
        <circle cx="108" cy="96" r="5.5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="196" cy="96" r="5.5" fill="#fbd3b4" {...ST_THIN} />

        {/* Colorful puppet tunic & ruffled collar */}
        <polygon points="136,84 168,84 174,128 130,128" fill="#ef4444" {...ST} />
        <circle cx="152" cy="100" r="3" fill="#fde047" />
        <circle cx="152" cy="114" r="3" fill="#fde047" />
        <path d="M 134 84 L 143 92 L 152 84 L 161 92 L 170 84 Z" fill="#fef08a" {...ST_THIN} />

        {/* Puppet head & pointed cap */}
        <circle cx="152" cy="68" r="16" fill="#fbd3b4" {...ST} />
        <polygon points="136,58 168,58 156,36" fill="#22c55e" {...ST} />
        <circle cx="156" cy="36" r="4" fill="#fde047" {...ST_THIN} />
        <circle cx="147" cy="67" r="2.2" fill="#1e2f47" />
        <circle cx="157" cy="67" r="2.2" fill="#1e2f47" />
        <path d="M 147 74 Q 152 78 157 74" fill="none" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'rattle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={52} ry={8} />

      {/* Shaking baby rattle + sound arcs */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 146px' }}>
        {/* Sound / shake motion lines */}
        <path d="M 96 52 A 28 28 0 0 0 92 84" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 84 46 A 38 38 0 0 0 80 90" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 208 52 A 28 28 0 0 1 212 84" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 220 46 A 38 38 0 0 1 224 90" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />

        {/* Bottom teething ring */}
        <circle cx="152" cy="148" r="15" fill="none" stroke="#1e2f47" strokeWidth="10.5" />
        <circle cx="152" cy="148" r="15" fill="none" stroke="#fbbf24" strokeWidth="6" />

        {/* Turned handle */}
        <rect x="145" y="96" width="14" height="40" rx="7" fill="#ffffff" {...ST} />
        <rect x="142" y="112" width="20" height="8" rx="4" fill="#fb7185" {...ST_THIN} />

        {/* Round rattle globe with clear bead window */}
        <circle cx="152" cy="66" r="34" fill="#38bdf8" {...ST} />
        <rect x="118" y="60" width="68" height="12" rx="6" fill="#fde047" {...ST} />
        {/* Clear top dome window showing colorful beads inside */}
        <path d="M 124 60 A 28 28 0 0 1 180 60 Z" fill="#f0f9ff" {...ST} />
        <circle cx="140" cy="50" r="5" fill="#ef4444" {...ST_THIN} />
        <circle cx="153" cy="44" r="5" fill="#22c55e" {...ST_THIN} />
        <circle cx="164" cy="51" r="5" fill="#f59e0b" {...ST_THIN} />
        <circle cx="148" cy="54" r="4" fill="#a855f7" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'soft toy': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={166} rx={68} ry={9} />

      {/* Ultra-plush pastel floppy-eared bunny cuddling a quilted plush star */}
      {/* Woven soft fabric care tag on side */}
      <rect x="194" y="132" width="16" height="10" rx="2" fill="#ffffff" {...ST_THIN} />

      {/* Long floppy plush rabbit ears */}
      <path
        d="M 134 52 C 102 36 86 68 96 102 C 100 112 114 108 116 94 C 118 76 126 64 138 62 Z"
        fill="#ede9fe"
        {...ST}
      />
      <path d="M 124 60 C 106 56 98 76 104 96" fill="none" stroke="#f9a8d4" strokeWidth="6" strokeLinecap="round" />

      <path
        d="M 170 52 C 202 36 218 68 208 102 C 204 112 190 108 188 94 C 186 76 178 64 166 62 Z"
        fill="#ede9fe"
        {...ST}
      />
      <path d="M 180 60 C 198 56 206 76 200 96" fill="none" stroke="#f9a8d4" strokeWidth="6" strokeLinecap="round" />

      {/* Soft rounded bunny body & feet */}
      <ellipse cx="152" cy="126" rx="42" ry="36" fill="#ede9fe" {...ST} />
      <ellipse cx="118" cy="154" rx="16" ry="11" fill="#ddd6fe" {...ST} />
      <ellipse cx="186" cy="154" rx="16" ry="11" fill="#ddd6fe" {...ST} />

      {/* Bunny head */}
      <circle cx="152" cy="68" r="28" fill="#f5f3ff" {...ST} />
      {/* Closed peaceful sleepy plush eyes & pink stitched nose */}
      <path d="M 136 66 Q 141 71 146 66" fill="none" {...ST_THIN} />
      <path d="M 158 66 Q 163 71 168 66" fill="none" {...ST_THIN} />
      <polygon points="152,75 148,71 156,71" fill="#f472b6" />
      <circle cx="132" cy="74" r="4.5" fill="#fbcfe8" opacity="0.75" />
      <circle cx="172" cy="74" r="4.5" fill="#fbcfe8" opacity="0.75" />

      {/* Quilted soft yellow star cushion hugged in paws */}
      <path
        d="M 152 94 L 160 110 L 178 112 L 165 124 L 168 142 L 152 133 L 136 142 L 139 124 L 126 112 L 144 110 Z"
        fill="#fef08a"
        {...ST}
      />
      {/* Paws hugging the star */}
      <ellipse cx="128" cy="118" rx="12" ry="8" transform="rotate(20 128 118)" fill="#f5f3ff" {...ST} />
      <ellipse cx="176" cy="118" rx="12" ry="8" transform="rotate(-20 176 118)" fill="#f5f3ff" {...ST} />
    </VocabSvgCanvas>
  ),

  'spinning top': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Ground spin trail swirl */}
      <path
        d="M 152 162 C 188 162 206 148 180 142 C 156 136 112 144 118 158 C 124 172 198 174 224 156"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />
      <GroundShadow cx={152} cy={162} rx={36} ry={6} />

      <defs>
        <clipPath id={`${uid}-top`}>
          <path d="M 96 78 C 96 52 208 52 208 78 C 208 108 164 134 152 154 C 140 134 96 108 96 78 Z" />
        </clipPath>
      </defs>

      {/* Fast-humming spinning top balanced on point */}
      <g className="vv-box vv-anim-shiver">
        {/* Top grip spindle */}
        <rect x="145" y="26" width="14" height="32" rx="6" fill="#ef4444" {...ST} />
        <ellipse cx="152" cy="28" rx="9" ry="4" fill="#fca5a5" {...ST_THIN} />

        {/* Striped conical body */}
        <g clipPath={`url(#${uid}-top)`}>
          <rect x="92" y="50" width="120" height="24" fill="#3b82f6" />
          <rect x="92" y="74" width="120" height="20" fill="#fbbf24" />
          <rect x="92" y="94" width="120" height="22" fill="#ef4444" />
          <rect x="92" y="116" width="120" height="44" fill="#14b8a6" />
          {/* Curved 3D band lines */}
          <path d="M 92 74 Q 152 84 212 74" fill="none" {...ST_THIN} />
          <path d="M 96 94 Q 152 104 208 94" fill="none" {...ST_THIN} />
          <path d="M 108 116 Q 152 124 196 116" fill="none" {...ST_THIN} />
        </g>
        <path
          d="M 96 78 C 96 52 208 52 208 78 C 208 108 164 134 152 154 C 140 134 96 108 96 78 Z"
          fill="none"
          {...ST}
        />

        {/* Metal balance tip */}
        <polygon points="148,150 156,150 152,162" fill="#94a3b8" {...ST_THIN} />
        {/* Specular shine */}
        <path d="M 112 68 Q 116 94 136 122" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Dynamic equatorial speed rings */}
      <path d="M 80 78 A 74 16 0 0 0 116 92" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 224 78 A 74 16 0 0 1 188 92" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  'stuffed animal': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={164} rx={78} ry={10} />

      {/* Adorable plush safari elephant stuffed animal with stitched seams */}
      {/* Corded plush tail with tuft */}
      <path d="M 216 122 Q 236 126 234 142" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="234" cy="144" r="5" fill="#64748b" {...ST_THIN} />

      {/* Back legs */}
      <rect x="132" y="132" width="24" height="30" rx="10" fill="#94a3b8" {...ST} />
      <rect x="184" y="132" width="24" height="30" rx="10" fill="#94a3b8" {...ST} />

      {/* Plump stuffed elephant body */}
      <ellipse cx="172" cy="116" rx="48" ry="36" fill="#cbd5e1" {...ST} />
      {/* Stitched fabric patch & seam line */}
      <path d="M 148 84 Q 174 82 198 88" fill="none" stroke="#475569" strokeWidth="1.8" strokeDasharray="4 4" />
      <rect x="176" y="106" width="18" height="18" rx="4" transform="rotate(12 185 115)" fill="#bae6fd" {...ST_THIN} />

      {/* Front legs with pastel fabric foot pads */}
      <rect x="118" y="130" width="26" height="34" rx="11" fill="#cbd5e1" {...ST} />
      <rect x="168" y="130" width="26" height="34" rx="11" fill="#cbd5e1" {...ST} />
      <ellipse cx="128" cy="158" rx="9" ry="5" fill="#fbcfe8" {...ST_THIN} />
      <ellipse cx="178" cy="158" rx="9" ry="5" fill="#fbcfe8" {...ST_THIN} />

      {/* Elephant head & curled joyful trunk */}
      <path
        d="M 118 52
           C 88 52 78 76 78 98
           C 78 118 62 120 62 108
           C 62 101 70 101 70 107
           C 70 128 96 126 102 104
           C 116 110 142 102 142 78
           C 142 60 132 52 118 52 Z"
        fill="#cbd5e1"
        {...ST}
      />
      {/* Button eye with cross-stitch */}
      <circle cx="98" cy="78" r="5" fill="#1e2f47" />
      <line x1="96" y1="76" x2="100" y2="80" stroke="#ffffff" strokeWidth="1.4" />
      <line x1="100" y1="76" x2="96" y2="80" stroke="#ffffff" strokeWidth="1.4" />
      <circle cx="92" cy="88" r="4.5" fill="#fda4af" opacity="0.7" />

      {/* Big floppy elephant ear with pink gingham/cotton lining */}
      <path
        d="M 122 60 C 158 50 170 96 140 112 C 122 118 112 96 122 60 Z"
        fill="#cbd5e1"
        {...ST}
      />
      <path
        d="M 126 68 C 150 62 158 94 138 104 C 126 108 120 92 126 68 Z"
        fill="#fbcfe8"
        {...ST_THIN}
      />
    </VocabSvgCanvas>
  ),

  'teddy bear': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={68} ry={9} />

      {/* Classic honey-brown teddy bear sitting front-and-center */}
      {/* Round bear ears */}
      <circle cx="118" cy="40" r="15" fill="#b47b4c" {...ST} />
      <circle cx="118" cy="40" r="8" fill="#fde68a" />
      <circle cx="186" cy="40" r="15" fill="#b47b4c" {...ST} />
      <circle cx="186" cy="40" r="8" fill="#fde68a" />

      {/* Outstretched cuddly arms */}
      <ellipse cx="106" cy="108" rx="22" ry="13" transform="rotate(-28 106 108)" fill="#b47b4c" {...ST} />
      <ellipse cx="198" cy="108" rx="22" ry="13" transform="rotate(28 198 108)" fill="#b47b4c" {...ST} />

      {/* Plump teddy body & cream belly patch with vertical stitch */}
      <ellipse cx="152" cy="122" rx="40" ry="38" fill="#c68b59" {...ST} />
      <ellipse cx="152" cy="124" rx="24" ry="25" fill="#fde68a" {...ST_THIN} />
      <line x1="152" y1="102" x2="152" y2="146" stroke="#9a6538" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Seated teddy legs with oval paw pads facing viewer */}
      <ellipse cx="116" cy="150" rx="20" ry="17" fill="#b47b4c" {...ST} />
      <ellipse cx="116" cy="152" rx="11" ry="9" fill="#fde68a" {...ST_THIN} />
      <ellipse cx="188" cy="150" rx="20" ry="17" fill="#b47b4c" {...ST} />
      <ellipse cx="188" cy="152" rx="11" ry="9" fill="#fde68a" {...ST_THIN} />

      {/* Teddy head & tan snout */}
      <circle cx="152" cy="62" r="31" fill="#c68b59" {...ST} />
      <ellipse cx="152" cy="70" rx="15" ry="11" fill="#fde68a" {...ST_THIN} />
      <ellipse cx="152" cy="66" rx="5.5" ry="4" fill="#1e2f47" />
      <path d="M 152 70 L 152 75 M 146 74 Q 152 79 158 74" fill="none" {...ST_THIN} />
      <circle cx="139" cy="56" r="3.2" fill="#1e2f47" />
      <circle cx="165" cy="56" r="3.2" fill="#1e2f47" />

      {/* Bright crimson satin bow tie */}
      <polygon points="152,93 136,85 136,101" fill="#ef4444" {...ST_THIN} />
      <polygon points="152,93 168,85 168,101" fill="#ef4444" {...ST_THIN} />
      <circle cx="152" cy="93" r="4.5" fill="#dc2626" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'train set': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Oval wooden railway track in elevated 3/4 view */}
      <ellipse cx="152" cy="116" rx="116" ry="50" fill="none" stroke="#d99b66" strokeWidth="18" />
      {/* Wooden sleepers around track */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI * 2) / 16
        const x1 = 152 + Math.cos(a) * 105
        const y1 = 116 + Math.sin(a) * 41
        const x2 = 152 + Math.cos(a) * 127
        const y2 = 116 + Math.sin(a) * 59
        return (
          <line
            key={i}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke="#85532c"
            strokeWidth="3"
          />
        )
      })}
      <ellipse cx="152" cy="116" rx="122" ry="55" fill="none" {...ST} />
      <ellipse cx="152" cy="116" rx="108" ry="44" fill="#dcfce7" {...ST} />

      {/* Miniature trees & red-roofed station inside track loop */}
      <rect x="136" y="96" width="32" height="22" fill="#ffffff" {...ST_THIN} />
      <polygon points="152,82 132,96 172,96" fill="#ef4444" {...ST_THIN} />
      <rect x="148" y="106" width="8" height="12" fill="#b47b4c" />

      <rect x="96" y="106" width="5" height="10" fill="#85532c" />
      <polygon points="98.5,86 88,108 109,108" fill="#16a34a" {...ST_THIN} />
      <rect x="204" y="108" width="5" height="10" fill="#85532c" />
      <polygon points="206.5,88 196,110 217,110" fill="#16a34a" {...ST_THIN} />

      {/* Toy steam locomotive + two colorful carriages on front track */}
      {/* Carriage 2 (Blue) */}
      <rect x="74" y="142" width="34" height="20" rx="4" fill="#3b82f6" {...ST} />
      <circle cx="83" cy="164" r="5.5" fill="#1e293b" {...ST_THIN} />
      <circle cx="99" cy="164" r="5.5" fill="#1e293b" {...ST_THIN} />
      <line x1="108" y1="154" x2="116" y2="154" {...ST} />

      {/* Carriage 1 (Yellow) */}
      <rect x="116" y="144" width="36" height="20" rx="4" fill="#fbbf24" {...ST} />
      <circle cx="125" cy="166" r="5.5" fill="#1e293b" {...ST_THIN} />
      <circle cx="143" cy="166" r="5.5" fill="#1e293b" {...ST_THIN} />
      <line x1="152" y1="156" x2="160" y2="156" {...ST} />

      {/* Red Steam Locomotive */}
      <g>
        <rect x="160" y="132" width="22" height="30" rx="3" fill="#ef4444" {...ST} />
        <rect x="164" y="137" width="14" height="10" rx="2" fill="#bae6fd" {...ST_THIN} />
        <rect x="182" y="142" width="28" height="20" rx="4" fill="#dc2626" {...ST} />
        <rect x="196" y="128" width="8" height="14" rx="2" fill="#1e293b" {...ST_THIN} />
        <polygon points="210,154 218,162 210,162" fill="#fbbf24" {...ST_THIN} />
        <circle cx="170" cy="164" r="6.5" fill="#fde047" {...ST_THIN} />
        <circle cx="188" cy="164" r="5.5" fill="#fde047" {...ST_THIN} />
        <circle cx="203" cy="164" r="5.5" fill="#fde047" {...ST_THIN} />

        {/* Rising white puff clouds */}
        <circle cx="200" cy="116" r="6.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" className="vv-anim-steam" />
        <circle cx="192" cy="104" r="8.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" className="vv-anim-steam-2" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Outdoor play and playground equipment (7 terms)
     ------------------------------------------------------------------------ */

  'climbing frame': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Soft green park ground */}
      <path d="M 0 156 Q 152 148 304 156 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <line x1="20" y1="156" x2="284" y2="156" {...ST} />
      <GroundShadow cx={152} cy={164} rx={108} ry={8} />

      {/* Back jungle-gym bars (depth layer) */}
      <line x1="78" y1="48" x2="78" y2="154" stroke="#60a5fa" strokeWidth="4.5" />
      <line x1="152" y1="36" x2="152" y2="154" stroke="#60a5fa" strokeWidth="4.5" />
      <line x1="226" y1="48" x2="226" y2="154" stroke="#60a5fa" strokeWidth="4.5" />

      {/* Right section: Diagonal rope climbing net */}
      <polygon points="184,56 238,56 250,156 184,156" fill="none" stroke="#b47b4c" strokeWidth="2.2" />
      {[76, 96, 116, 136].map((y) => (
        <line key={y} x1="184" y1={y} x2={238 + (y - 56) * 0.12} y2={y} stroke="#d97706" strokeWidth="2" />
      ))}
      <line x1="202" y1="56" x2="206" y2="156" stroke="#d97706" strokeWidth="2" />
      <line x1="220" y1="56" x2="228" y2="156" stroke="#d97706" strokeWidth="2" />

      {/* Main steel climbing frame grid & monkey bars */}
      {/* Vertical main posts */}
      <line x1="58" y1="56" x2="58" y2="158" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="58" y1="56" x2="58" y2="158" stroke="#ef4444" strokeWidth="5.4" strokeLinecap="round" />

      <line x1="118" y1="40" x2="118" y2="158" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="118" y1="40" x2="118" y2="158" stroke="#2563eb" strokeWidth="5.4" strokeLinecap="round" />

      <line x1="184" y1="40" x2="184" y2="158" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="184" y1="40" x2="184" y2="158" stroke="#2563eb" strokeWidth="5.4" strokeLinecap="round" />

      <line x1="238" y1="56" x2="250" y2="158" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="238" y1="56" x2="250" y2="158" stroke="#16a34a" strokeWidth="5.4" strokeLinecap="round" />

      {/* Left ladder rungs */}
      {[74, 94, 114, 134].map((y) => (
        <line key={y} x1="58" y1={y} x2="118" y2={y} stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
      ))}

      {/* Overhead arched monkey-bar dome */}
      <path d="M 58 56 L 118 40 L 184 40 L 238 56" fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 58 56 L 118 40 L 184 40 L 238 56" fill="none" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[134, 150, 168].map((x) => (
        <line key={x} x1={x} y1="36" x2={x} y2="48" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
      ))}
      {/* Mid platform crossbar */}
      <line x1="118" y1="98" x2="184" y2="98" stroke="#22c55e" strokeWidth="5.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'jump rope / skipping rope (UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={88} ry={8} />

      {/* Overhead swinging jump rope arc */}
      <path
        d="M 68 120 C 78 14 226 14 236 120"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M 68 120 C 78 14 226 14 236 120"
        fill="none"
        stroke="#2563eb"
        strokeWidth="4.6"
        strokeLinecap="round"
      />

      {/* Dynamic circular swing arrows around top & bottom */}
      <g className="vv-box vv-anim-wave">
        <path d="M 134 22 Q 152 14 170 22" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="172,23 164,17 165,26" fill="#ef4444" />
      </g>
      <path d="M 170 154 Q 152 162 134 154" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="4 4" strokeLinecap="round" />

      {/* Left ergonomic striped handle */}
      <g transform="rotate(-24 62 136)">
        <rect x="54" y="114" width="16" height="44" rx="8" fill="#ef4444" {...ST} />
        <rect x="52" y="112" width="20" height="8" rx="4" fill="#fde047" {...ST_THIN} />
        <line x1="56" y1="130" x2="68" y2="130" stroke="#ffffff" strokeWidth="2" />
        <line x1="56" y1="140" x2="68" y2="140" stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Right ergonomic striped handle */}
      <g transform="rotate(24 242 136)">
        <rect x="234" y="114" width="16" height="44" rx="8" fill="#ef4444" {...ST} />
        <rect x="232" y="112" width="20" height="8" rx="4" fill="#fde047" {...ST_THIN} />
        <line x1="236" y1="130" x2="248" y2="130" stroke="#ffffff" strokeWidth="2" />
        <line x1="236" y1="140" x2="248" y2="140" stroke="#ffffff" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'playground': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Sunny outdoor park panorama */}
      <SunWithRays cx={256} cy={40} r={16} rayLen={6} />
      <path d="M 38 48 C 28 48 28 36 38 36 C 42 28 56 28 60 35 C 68 35 70 48 60 48 Z" fill="#ffffff" />

      {/* Rolling green park grass & golden sand play zone */}
      <path d="M 0 128 Q 92 116 196 126 T 304 122 L 304 192 L 0 192 Z" fill="#86efac" />
      <ellipse cx="152" cy="158" rx="126" ry="26" fill="#fde68a" stroke="#eab308" strokeWidth="2" />

      {/* Background park tree */}
      <rect x="24" y="96" width="8" height="32" fill="#85532c" {...ST_THIN} />
      <circle cx="28" cy="86" r="18" fill="#22c55e" {...ST_THIN} />

      {/* Left: Wooden playhouse tower + curved red slide */}
      <g>
        <rect x="64" y="76" width="38" height="72" fill="#d99b66" {...ST} />
        <polygon points="83,50 56,76 110,76" fill="#ef4444" {...ST} />
        <rect x="74" y="88" width="18" height="22" rx="9" fill="#fef9c3" {...ST_THIN} />
        {/* Ladder on left */}
        <line x1="54" y1="106" x2="64" y2="106" {...ST_THIN} />
        <line x1="50" y1="122" x2="64" y2="122" {...ST_THIN} />
        <line x1="46" y1="138" x2="64" y2="138" {...ST_THIN} />
        <line x1="64" y1="98" x2="42" y2="150" {...ST} />
        {/* Curved slide chute sloping down */}
        <path
          d="M 102 104 C 122 104 128 148 152 152 L 152 160 C 120 158 116 114 102 114 Z"
          fill="#fb7185"
          {...ST}
        />
      </g>

      {/* Right: Park swing set frame */}
      <g>
        <line x1="176" y1="74" x2="262" y2="74" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <line x1="180" y1="74" x2="164" y2="152" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="180" y1="74" x2="196" y2="152" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="258" y1="74" x2="242" y2="152" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="258" y1="74" x2="274" y2="152" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        {/* Two swings */}
        <line x1="206" y1="76" x2="206" y2="126" {...ST_THIN} />
        <line x1="220" y1="76" x2="220" y2="126" {...ST_THIN} />
        <rect x="202" y="126" width="22" height="5" rx="2.5" fill="#ef4444" {...ST_THIN} />

        <line x1="234" y1="76" x2="234" y2="126" {...ST_THIN} />
        <line x1="248" y1="76" x2="248" y2="126" {...ST_THIN} />
        <rect x="230" y="126" width="22" height="5" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'sandbox / sandpit (UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={116} ry={12} />

      {/* Wooden-framed sandbox in 3/4 view */}
      <polygon points="68,78 236,78 266,136 38,136" fill="#fde047" {...ST} />
      {/* Rippled golden sand mounds inside pit */}
      <path
        d="M 52 126 Q 94 96 142 114 Q 194 94 252 126 L 262 136 L 42 136 Z"
        fill="#fcd34d"
      />
      <path d="M 76 122 Q 108 112 136 122" fill="none" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />

      {/* Sandcastle with turret & tiny blue flag */}
      <g>
        <rect x="112" y="72" width="44" height="38" rx="2" fill="#f59e0b" {...ST} />
        <rect x="122" y="52" width="24" height="22" rx="2" fill="#fbbf24" {...ST} />
        {/* Battlements */}
        <rect x="112" y="66" width="8" height="8" fill="#fbbf24" {...ST_THIN} />
        <rect x="148" y="66" width="8" height="8" fill="#fbbf24" {...ST_THIN} />
        <path d="M 128 110 L 128 94 A 6 6 0 0 1 140 94 L 140 110 Z" fill="#92400e" />
        {/* Flag */}
        <line x1="134" y1="52" x2="134" y2="32" {...ST_THIN} />
        <polygon points="134,32 150,38 134,44" fill="#2563eb" {...ST_THIN} />
      </g>

      {/* Red sand bucket & blue spade stuck in sand */}
      <g>
        <polygon points="180,90 212,90 206,122 186,122" fill="#ef4444" {...ST} />
        <ellipse cx="196" cy="90" rx="16" ry="5" fill="#fca5a5" {...ST} />
        <path d="M 180 90 C 180 72 212 72 212 90" fill="none" stroke="#ffffff" strokeWidth="2.5" />
      </g>
      <g transform="rotate(22 92 98)">
        <line x1="92" y1="74" x2="92" y2="108" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="85" y="68" width="14" height="7" rx="3" fill="#3b82f6" {...ST_THIN} />
        <path d="M 83 106 L 101 106 L 98 122 Q 92 126 86 122 Z" fill="#60a5fa" {...ST_THIN} />
      </g>

      {/* Front & side wooden sandbox planks + corner bench seats */}
      <polygon points="38,136 266,136 266,156 38,156" fill="#b47b4c" {...ST} />
      <polygon points="38,136 68,78 68,94 48,136" fill="#d99b66" {...ST} />
      <polygon points="266,136 236,78 236,94 256,136" fill="#d99b66" {...ST} />
      {/* Triangular corner seats */}
      <polygon points="38,136 66,136 48,120" fill="#eab308" {...ST_THIN} />
      <polygon points="266,136 238,136 256,120" fill="#eab308" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'seesaw': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Ground line */}
      <path d="M 22 152 L 282 152" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <GroundShadow cx={152} cy={156} rx={96} ry={7} />

      {/* Sturdy central triangle fulcrum bolted to base */}
      <polygon points="152,116 126,152 178,152" fill="#2563eb" {...ST} />
      <rect x="118" y="148" width="68" height="8" rx="4" fill="#1e40af" {...ST} />

      {/* Tilting seesaw plank + seats + curved grab handles */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 116px' }}>
        {/* Left & right seats + arched loop handles */}
        <path d="M 88 112 C 88 94 102 94 102 112" fill="none" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="56" y="104" width="28" height="8" rx="4" fill="#ef4444" {...ST} />

        <path d="M 202 112 C 202 94 216 94 216 112" fill="none" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="220" y="104" width="28" height="8" rx="4" fill="#ef4444" {...ST} />

        {/* Shock bumper tires under ends */}
        <rect x="64" y="120" width="12" height="7" rx="3" fill="#334155" />
        <rect x="228" y="120" width="12" height="7" rx="3" fill="#334155" />

        {/* Long painted seesaw beam */}
        <rect x="50" y="112" width="204" height="10" rx="5" fill="#fbbf24" {...ST} />
      </g>

      {/* Center pivot axle bolt */}
      <circle cx="152" cy="116" r="7" fill="#ffffff" {...ST} />
      <circle cx="152" cy="116" r="2.8" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'slide': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Park ground line */}
      <line x1="28" y1="164" x2="278" y2="164" {...ST} />
      <GroundShadow cx={158} cy={168} rx={98} ry={8} />

      {/* Tall rear safety ladder & yellow handrails */}
      <path d="M 74 52 C 74 30 98 30 98 52" fill="none" stroke="#1e2f47" strokeWidth="8.2" strokeLinecap="round" />
      <path d="M 74 52 C 74 30 98 30 98 52" fill="none" stroke="#f59e0b" strokeWidth="4.4" strokeLinecap="round" />

      <line x1="50" y1="164" x2="76" y2="52" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <line x1="50" y1="164" x2="76" y2="52" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
      <line x1="98" y1="164" x2="98" y2="52" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <line x1="98" y1="164" x2="98" y2="52" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />

      {/* Ladder steps */}
      {[74, 94, 114, 134, 150].map((y, idx) => (
        <line
          key={y}
          x1={72 - idx * 4.5}
          y1={y}
          x2="98"
          y2={y}
          stroke="#fbbf24"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      ))}

      {/* Support leg under chute */}
      <line x1="196" y1="126" x2="196" y2="164" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      {/* Smooth S-curved bright coral-red slide chute */}
      <path
        d="M 88 52
           L 114 52
           C 152 52 168 144 248 148
           L 248 162
           C 154 158 142 68 106 68
           L 88 68 Z"
        fill="#ef4444"
        {...ST}
      />
      {/* Raised smooth side rim highlight along chute */}
      <path
        d="M 92 54 L 114 54 C 150 54 166 144 244 148"
        fill="none"
        stroke="#fecaca"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Animated downward-gliding motion arrow along the slide */}
      <g className="vv-anim-slide-down">
        <path d="M 148 56 Q 178 96 218 122" fill="none" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="224,126 212,126 218,116" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'swings': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Park ground */}
      <path d="M 0 158 Q 152 150 304 158 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <line x1="24" y1="158" x2="280" y2="158" {...ST} />
      <GroundShadow cx={152} cy={165} rx={104} ry={8} />

      {/* Back A-frame legs */}
      <line x1="78" y1="36" x2="102" y2="156" stroke="#1d4ed8" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="226" y1="36" x2="202" y2="156" stroke="#1d4ed8" strokeWidth="5.5" strokeLinecap="round" />

      {/* Swing 1 (Left) swinging gently */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '124px 36px' }}>
        <line x1="112" y1="38" x2="112" y2="122" stroke="#475569" strokeWidth="2.4" strokeDasharray="4 2" />
        <line x1="136" y1="38" x2="136" y2="122" stroke="#475569" strokeWidth="2.4" strokeDasharray="4 2" />
        <rect x="106" y="120" width="36" height="8" rx="4" fill="#ef4444" {...ST} />
      </g>

      {/* Swing 2 (Right) swinging gently */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '182px 36px' }}>
        <line x1="170" y1="38" x2="170" y2="114" stroke="#475569" strokeWidth="2.4" strokeDasharray="4 2" />
        <line x1="194" y1="38" x2="194" y2="114" stroke="#475569" strokeWidth="2.4" strokeDasharray="4 2" />
        {/* Toddler bucket swing seat */}
        <path d="M 166 106 L 198 106 L 194 122 L 170 122 Z" fill="#fbbf24" {...ST} />
        <circle cx="177" cy="116" r="3" fill="#eef6ff" />
        <circle cx="187" cy="116" r="3" fill="#eef6ff" />
      </g>

      {/* Front A-frame legs & heavy top steel crossbar */}
      <line x1="78" y1="36" x2="50" y2="160" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="78" y1="36" x2="50" y2="160" stroke="#3b82f6" strokeWidth="5.4" strokeLinecap="round" />
      <line x1="62" y1="108" x2="92" y2="108" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />

      <line x1="226" y1="36" x2="254" y2="160" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="226" y1="36" x2="254" y2="160" stroke="#3b82f6" strokeWidth="5.4" strokeLinecap="round" />
      <line x1="212" y1="108" x2="242" y2="108" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />

      <rect x="68" y="30" width="168" height="10" rx="5" fill="#2563eb" {...ST} />
      {[112, 136, 170, 194].map((x) => (
        <circle key={x} cx={x} cy="35" r="3" fill="#fde047" />
      ))}
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
