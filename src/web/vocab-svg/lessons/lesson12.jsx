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
   Lesson 12: Tools and gardening (58 terms)
   Standard viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Hand tools and hardware (26 terms)
     ------------------------------------------------------------------------ */

  tools: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-board`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8eff8" />
          <stop offset="100%" stopColor="#dbe6f4" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={173} rx={108} ry={7} />
      {/* Workshop pegboard backdrop */}
      <rect x="34" y="20" width="236" height="146" rx="12" fill={`url(#${uid}-board)`} {...ST} />
      <rect x="42" y="28" width="220" height="130" rx="8" fill="none" stroke="#c3d4ea" strokeWidth="1.5" strokeDasharray="2 12" />
      {[56, 86, 116, 146, 176, 206, 236].map((px) =>
        [44, 72, 100, 128].map((py) => (
          <circle key={`${px}-${py}`} cx={px} cy={py} r="2" fill="#94a3b8" opacity="0.55" />
        )),
      )}

      {/* 1. Handsaw hanging on left */}
      <g>
        <polygon points="62,56 84,56 81,144 65,144" fill="#cbd5e1" {...ST_THIN} />
        <path d="M 65 62 L 61 66 L 65 70 L 61 74 L 65 78 L 61 82 L 65 86 L 61 90 L 65 94 L 61 98 L 65 102 L 61 106 L 65 110 L 61 114 L 65 118 L 61 122 L 65 126 L 61 130 L 65 134" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="57" y="36" width="32" height="22" rx="5" fill="#ea580c" {...ST} />
        <rect x="64" y="42" width="18" height="9" rx="3" fill="#e8eff8" {...ST_THIN} />
      </g>

      {/* 2. Claw hammer in left-center */}
      <g>
        <rect x="115" y="64" width="11" height="82" rx="4" fill="#b47b4c" {...ST} />
        <rect x="114" y="124" width="13" height="22" rx="4" fill="#1e2f47" />
        <path d="M 98 48 L 132 48 L 132 52 L 140 46 L 140 64 L 132 58 L 132 64 L 108 64 Q 99 64 95 72 Q 97 56 98 48 Z" fill="#94a3b8" {...ST} />
        <line x1="104" y1="53" x2="128" y2="53" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 3. Open-end spanner wrench in right-center */}
      <g>
        <rect x="169" y="56" width="12" height="76" rx="5" fill="#cbd5e1" {...ST} />
        <path d="M 163 46 A 14 14 0 1 1 187 46 L 182 56 L 168 56 Z" fill="#cbd5e1" {...ST} />
        <polygon points="170,35 170,46 180,46 180,35" fill="#e2ecf8" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="175" cy="138" r="12" fill="#cbd5e1" {...ST} />
        <circle cx="175" cy="138" r="5.5" fill="#e2ecf8" {...ST_THIN} />
      </g>

      {/* 4. Screwdriver on right */}
      <g>
        <rect x="223" y="84" width="6" height="54" rx="2" fill="#e2e8f0" {...ST_THIN} />
        <polygon points="221,138 231,138 228,148 224,148" fill="#94a3b8" {...ST_THIN} />
        <rect x="215" y="38" width="22" height="46" rx="8" fill="#285bcc" {...ST} />
        <rect x="213" y="76" width="26" height="8" rx="3" fill="#fbbf24" {...ST_THIN} />
        <line x1="221" y1="48" x2="221" y2="70" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="226" y1="46" x2="226" y2="72" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'toolbox / tool box (alternate spelling)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-red`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={98} ry={9} opacity={0.13} />

      {/* Open interior tray with tools peeking out */}
      <rect x="64" y="62" width="176" height="32" rx="4" fill="#334155" {...ST} />
      {/* Peeking hammer head */}
      <rect x="88" y="44" width="8" height="24" rx="2" fill="#b47b4c" {...ST_THIN} />
      <path d="M 78 36 L 106 36 L 106 46 L 84 46 Q 78 46 75 51 Z" fill="#cbd5e1" {...ST_THIN} />
      {/* Peeking wrench */}
      <g transform="rotate(18 144 52)">
        <rect x="139" y="36" width="10" height="32" rx="4" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="144" cy="34" r="10" fill="#e2e8f0" {...ST_THIN} />
        <rect x="140" y="22" width="8" height="10" fill="#f4f8fd" />
      </g>
      {/* Peeking screwdriver & tape measure */}
      <g transform="rotate(-14 188 50)">
        <rect x="180" y="30" width="16" height="28" rx="6" fill="#285bcc" {...ST_THIN} />
        <rect x="185" y="58" width="6" height="14" fill="#cbd5e1" {...ST_THIN} />
      </g>
      <rect x="206" y="46" width="24" height="20" rx="5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="218" cy="56" r="5" fill="#1e2f47" />

      {/* Tilted back lid with top carry handle */}
      <polygon points="58,64 246,64 236,46 68,46" fill="#b91c1c" {...ST} />
      <path d="M 128 46 L 128 32 Q 128 26 134 26 L 170 26 Q 176 26 176 32 L 176 46" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <rect x="138" y="23" width="28" height="7" rx="3.5" fill="#1e2f47" />

      {/* Main red steel toolbox body */}
      <rect x="56" y="84" width="192" height="78" rx="8" fill={`url(#${uid}-red)`} {...ST} />
      <rect x="56" y="84" width="192" height="16" rx="4" fill="#f87171" {...ST} />
      <line x1="66" y1="90" x2="238" y2="90" stroke="#fecaca" strokeWidth="2.2" strokeLinecap="round" />

      {/* Twin chrome front latches */}
      {[100, 204].map((lx) => (
        <g key={lx}>
          <rect x={lx - 9} y="92" width="18" height="24" rx="3" fill="#e2e8f0" {...ST_THIN} />
          <rect x={lx - 5} y="100" width="10" height="10" rx="2" fill="#94a3b8" {...ST_THIN} />
        </g>
      ))}
      {/* Center embossed nameplate */}
      <rect x="132" y="118" width="40" height="14" rx="3" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'Allen keys': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={94} ry={7} />

      {/* Fan-out set of graduated L-shaped hexagonal Allen keys on a holder ring */}
      <circle cx="84" cy="134" r="14" fill="none" stroke="#64748b" strokeWidth="3.2" />

      {/* Key 1 - Largest */}
      <path
        d="M 88 128 L 88 42 Q 88 30 100 30 L 154 30"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="12"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M 88 128 L 88 42 Q 88 30 100 30 L 154 30"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="7.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />

      {/* Key 2 - Medium-large */}
      <path
        d="M 102 136 L 116 62 Q 118 52 128 54 L 176 62"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M 102 136 L 116 62 Q 118 52 128 54 L 176 62"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="6"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />

      {/* Key 3 - Medium */}
      <path
        d="M 114 144 L 144 86 Q 148 78 156 82 L 194 100"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="8.4"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M 114 144 L 144 86 Q 148 78 156 82 L 194 100"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="4.6"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />

      {/* Key 4 - Small */}
      <path
        d="M 122 152 L 166 114 Q 172 108 178 114 L 204 136"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="6.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M 122 152 L 166 114 Q 172 108 178 114 L 204 136"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="3.2"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />

      {/* Red organizer clip binding the set */}
      <rect x="80" y="96" width="76" height="20" rx="6" transform="rotate(24 118 106)" fill="#ef4444" {...ST} />

      {/* Zoomed hexagonal profile badge on right */}
      <circle cx="240" cy="64" r="32" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      <polygon
        points="240,42 259,53 259,75 240,86 221,75 221,53"
        fill="#dbeafe"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon
        points="240,50 252,57 252,71 240,78 228,71 228,57"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'hex keys': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />

      {/* Wood / flat-pack furniture panel cutaway */}
      <rect x="64" y="118" width="176" height="42" rx="6" fill="#e7c39c" {...ST} />
      <line x1="74" y1="132" x2="226" y2="132" stroke="#c89666" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="88" y1="146" x2="210" y2="146" stroke="#c89666" strokeWidth="1.8" strokeLinecap="round" />

      {/* Recessed hex-socket cap screw sitting in counterbore */}
      <rect x="132" y="112" width="40" height="12" rx="3" fill="#94a3b8" {...ST} />
      <rect x="142" y="124" width="20" height="30" rx="2" fill="#cbd5e1" {...ST_THIN} />
      {[130, 136, 142, 148].map((ty) => (
        <line key={ty} x1="142" y1={ty} x2="162" y2={ty + 2} stroke="#475569" strokeWidth="1.6" />
      ))}

      {/* Precision L-shaped chrome hex key inserted vertically and turning */}
      <g className="vv-pivot vv-anim-wave" style={{ transformOrigin: '152px 112px' }}>
        <path
          d="M 152 112 L 152 52 Q 152 38 166 38 L 246 38"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="13"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
        <path
          d="M 152 112 L 152 52 Q 152 38 166 38 L 246 38"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="8.5"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
        <line x1="168" y1="36" x2="240" y2="36" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Curved rotation torque arrow around vertical shaft */}
      <path d="M 122 76 A 32 10 0 1 0 182 76" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="184,70 186,81 175,79" fill="#285bcc" />

      {/* Left top-down callout of hexagonal socket head */}
      <circle cx="76" cy="60" r="28" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <circle cx="76" cy="60" r="20" fill="#cbd5e1" {...ST_THIN} />
      <polygon
        points="76,47 87,53.5 87,66.5 76,73 65,66.5 65,53.5"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'ax / axe': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={168} rx={96} ry={9} opacity={0.13} />

      {/* Heavy wooden chopping stump & split log */}
      <path d="M 92 122 L 216 122 L 224 166 L 84 166 Z" fill="#9a643a" {...ST} />
      <ellipse cx="154" cy="122" rx="62" ry="11" fill="#eab676" {...ST} />
      <ellipse cx="154" cy="122" rx="44" ry="7" fill="none" stroke="#c2834b" strokeWidth="1.5" />
      <ellipse cx="154" cy="122" rx="24" ry="3.8" fill="none" stroke="#c2834b" strokeWidth="1.5" />
      {/* V-notch split crack in log */}
      <polygon points="146,120 156,144 164,120" fill="#451a03" />

      {/* Flying wood chips */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="118,98 128,94 124,104" fill="#eab676" {...ST_THIN} />
        <polygon points="186,92 196,98 188,104" fill="#d99b56" {...ST_THIN} />
      </g>

      {/* Swinging hickory axe */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '76px 104px' }}>
        {/* Curved ergonomic hickory handle */}
        <path
          d="M 64 106 Q 118 82 174 52 L 180 62 Q 124 92 70 118 Q 60 120 64 106 Z"
          fill="#b47b4c"
          {...ST}
        />
        <path d="M 64 106 Q 60 120 70 118 L 84 111 L 78 99 Z" fill="#dc2626" {...ST_THIN} />

        {/* Forged steel axe head with curved shiny bevel */}
        <path
          d="M 154 44 L 182 32 Q 204 54 196 86 Q 174 82 162 66 Z"
          fill="#64748b"
          {...ST}
        />
        {/* Polished silver cutting edge */}
        <path
          d="M 188 38 Q 204 56 196 86 L 187 83 Q 194 58 181 42 Z"
          fill="#e2e8f0"
          {...ST_THIN}
        />
      </g>
    </VocabSvgCanvas>
  ),

  bolt: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="45%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={86} ry={8} />

      {/* Large crisp steel hex-head machine bolt angled slightly for sculptural clarity */}
      <g transform="rotate(-28 152 96)">
        {/* Hexagonal bolt head (3 visible facets) */}
        <rect x="112" y="26" width="80" height="26" rx="4" fill="#cbd5e1" {...ST} />
        <rect x="112" y="26" width="22" height="26" rx="2" fill="#94a3b8" {...ST_THIN} />
        <rect x="134" y="26" width="36" height="26" fill="#e2e8f0" {...ST_THIN} />
        <rect x="170" y="26" width="22" height="26" rx="2" fill="#64748b" {...ST_THIN} />
        {/* Washer flange under head */}
        <rect x="106" y="52" width="92" height="7" rx="3" fill="#94a3b8" {...ST} />

        {/* Smooth unthreaded upper shank */}
        <rect x="134" y="59" width="36" height="36" fill={`url(#${uid}-steel)`} {...ST} />

        {/* Helical machine-threaded shaft with flat blunt chamfered end */}
        <rect x="134" y="95" width="36" height="62" fill={`url(#${uid}-steel)`} {...ST} />
        {[102, 111, 120, 129, 138, 147].map((ty) => (
          <g key={ty}>
            <polygon
              points={`130,${ty} 174,${ty - 4} 174,${ty + 1} 130,${ty + 5}`}
              fill="#cbd5e1"
              {...ST_THIN}
            />
          </g>
        ))}
        {/* Blunt chamfered tip (key identifier of a bolt vs a pointed screw!) */}
        <polygon points="134,157 170,157 165,164 139,164" fill="#94a3b8" {...ST} />
      </g>

      {/* Mini hex head profile emblem in top-right */}
      <polygon
        points="238,34 254,43 254,61 238,70 222,61 222,43"
        fill="#dbeafe"
        stroke="#285bcc"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="238" cy="52" r="9" fill="none" stroke="#285bcc" strokeWidth="1.8" strokeDasharray="3 2" />
    </VocabSvgCanvas>
  ),

  drill: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={98} ry={8} />

      {/* Vertical timber block being drilled on the right */}
      <rect x="228" y="34" width="44" height="128" rx="5" fill="#e6be94" {...ST} />
      <path d="M 244 42 Q 252 86 242 152" stroke="#c89666" strokeWidth="1.8" fill="none" />
      <path d="M 258 46 Q 264 96 256 150" stroke="#c89666" strokeWidth="1.8" fill="none" />
      {/* Drilled hole & flying sawdust */}
      <ellipse cx="228" cy="76" rx="4" ry="8" fill="#451a03" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="218" cy="58" r="2.5" fill="#d99b56" />
        <circle cx="214" cy="94" r="3" fill="#eab676" />
        <circle cx="222" cy="100" r="2" fill="#c89666" />
      </g>

      {/* Cordless power drill */}
      <g>
        {/* Battery pack base */}
        <rect x="58" y="138" width="58" height="24" rx="6" fill="#1e2f47" {...ST} />
        <rect x="64" y="144" width="18" height="6" rx="2" fill="#ef4444" />

        {/* Pistol grip & trigger */}
        <path d="M 74 92 L 106 92 L 98 138 L 68 138 Z" fill="#0d9488" {...ST} />
        <path d="M 80 96 L 94 96 L 89 134 L 76 134 Z" fill="#1e2f47" opacity="0.35" />
        <rect x="104" y="96" width="10" height="14" rx="3" fill="#ef4444" {...ST_THIN} />

        {/* Motor housing */}
        <rect x="54" y="54" width="96" height="42" rx="12" fill="#0d9488" {...ST} />
        <rect x="62" y="60" width="80" height="10" rx="5" fill="#2dd4bf" opacity="0.5" />
        {[68, 76, 84].map((vx) => (
          <line key={vx} x1={vx} y1="68" x2={vx} y2="86" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        ))}

        {/* Keyless chuck */}
        <polygon points="150,58 172,63 172,87 150,92" fill="#334155" {...ST} />
        <polygon points="172,66 182,70 182,80 172,84" fill="#94a3b8" {...ST} />

        {/* Spiral twist drill bit boring into wood */}
        <rect x="182" y="72" width="50" height="6" fill="#cbd5e1" {...ST_THIN} />
        {[186, 196, 206, 216].map((bx) => (
          <line key={bx} x1={bx} y1="78" x2={bx + 6} y2="72" stroke="#1e2f47" strokeWidth="2" />
        ))}

        {/* Spinning action ring around drill bit */}
        <ellipse
          cx="204"
          cy="75"
          rx="5"
          ry="15"
          fill="none"
          stroke="#285bcc"
          strokeWidth="2"
          strokeDasharray="5 4"
          className="vv-box vv-anim-pulse-ring"
        />
      </g>
    </VocabSvgCanvas>
  ),

  file: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />

      {/* Clamped steel workpiece block being filed smooth */}
      <rect x="58" y="114" width="88" height="44" rx="4" fill="#94a3b8" {...ST} />
      <polygon points="58,114 146,114 138,106 66,106" fill="#e2e8f0" {...ST_THIN} />
      {/* Sparkling metal filings */}
      <StarFourPoint cx={136} cy={92} r={5} fill="#fbbf24" className="vv-anim-twinkle" />
      <circle cx="154" cy="118" r="2" fill="#64748b" />
      <circle cx="160" cy="126" r="1.8" fill="#64748b" />

      {/* Cross-hatched flat metal file stroking across edge */}
      <g className="vv-box vv-anim-wave">
        <g transform="rotate(-22 158 88)">
          {/* Long rectangular steel blade with diamond rasp cross-hatching */}
          <path d="M 46 80 L 188 80 L 196 84 L 196 92 L 188 96 L 46 96 Q 40 88 46 80 Z" fill="#cbd5e1" {...ST} />
          {[56, 70, 84, 98, 112, 126, 140, 154, 168].map((fx) => (
            <g key={fx}>
              <line x1={fx} y1="81" x2={fx + 10} y2="95" stroke="#475569" strokeWidth="1.3" />
              <line x1={fx + 10} y1="81" x2={fx} y2="95" stroke="#475569" strokeWidth="1.3" />
            </g>
          ))}
          {/* Brass ferrule & ergonomic wooden handle */}
          <rect x="196" y="81" width="10" height="14" rx="2" fill="#fbbf24" {...ST_THIN} />
          <path d="M 206 78 Q 236 74 264 80 A 9 9 0 0 1 264 96 Q 236 102 206 98 Z" fill="#ea580c" {...ST} />
          <circle cx="256" cy="88" r="3.2" fill="#f4f8fd" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  hacksaw: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={102} ry={8} />

      {/* Metal pipe resting on support block being cut */}
      <rect x="82" y="138" width="96" height="20" rx="10" fill="#94a3b8" {...ST} />
      <ellipse cx="82" cy="148" rx="6" ry="10" fill="#475569" {...ST_THIN} />
      <line x1="92" y1="143" x2="168" y2="143" stroke="#f1f5f9" strokeWidth="2.2" strokeLinecap="round" />

      {/* Classic high-tension metal C-frame hacksaw */}
      <g className="vv-box vv-anim-wave">
        {/* Tubular metal bow frame */}
        <path
          d="M 56 122 L 56 56 Q 56 42 70 42 L 210 42 Q 224 42 224 56 L 224 118"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 56 122 L 56 56 Q 56 42 70 42 L 210 42 Q 224 42 224 56 L 224 118"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Closed D-handle grip on right */}
        <path
          d="M 222 60 L 250 66 Q 260 70 258 84 L 250 124 Q 246 134 234 130 L 220 122 Z"
          fill="#285bcc"
          {...ST}
        />
        <polygon points="228,72 246,76 241,114 226,110" fill="#f4f8fd" {...ST_THIN} />

        {/* Front wing-nut tensioner */}
        <path d="M 46 118 L 56 122 L 46 128 Z" fill="#fbbf24" {...ST_THIN} />

        {/* Narrow tensioned fine-tooth steel hacksaw blade */}
        <rect x="56" y="118" width="168" height="7" fill="#e2e8f0" {...ST_THIN} />
        <path
          d="M 62 125 L 66 128 L 70 125 L 74 128 L 78 125 L 82 128 L 86 125 L 90 128 L 94 125 L 98 128 L 102 125 L 106 128 L 110 125 L 114 128 L 118 125 L 122 128 L 126 125 L 130 128 L 134 125 L 138 128 L 142 125 L 146 128 L 150 125 L 154 128 L 158 125 L 162 128 L 166 125 L 170 128 L 174 125 L 178 128 L 182 125 L 186 128 L 190 125 L 194 128 L 198 125 L 202 128 L 206 125 L 210 128 L 214 125"
          stroke="#1e2f47"
          strokeWidth="1.2"
          fill="none"
        />
      </g>
    </VocabSvgCanvas>
  ),

  hammer: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Wooden plank & steel nail being driven in */}
      <rect x="64" y="138" width="176" height="24" rx="4" fill="#deb383" {...ST} />
      <line x1="74" y1="150" x2="228" y2="150" stroke="#b88450" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="191" y="108" width="5" height="32" fill="#94a3b8" {...ST_THIN} />
      <rect x="185" y="104" width="17" height="5" rx="2" fill="#cbd5e1" {...ST_THIN} />

      {/* Impact burst lines above nail */}
      <g className="vv-box vv-anim-rays">
        <line x1="176" y1="96" x2="168" y2="88" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="210" y1="96" x2="218" y2="88" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Swinging carpenter's claw hammer */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '80px 118px' }}>
        {/* Hickory handle + black rubberized grip */}
        <path d="M 70 114 L 176 58 L 182 70 L 76 126 Q 66 126 70 114 Z" fill="#b47b4c" {...ST} />
        <path d="M 70 114 L 110 93 L 116 105 L 76 126 Q 66 126 70 114 Z" fill="#1e2f47" {...ST} />

        {/* Forged steel head: curved V-claw on top-left, cylindrical bell striking face on bottom-right */}
        <path
          d="M 152 44 Q 166 42 176 50 L 186 68 L 194 64 L 204 82 L 188 90 L 182 78 L 168 62 Q 156 52 142 54 Q 146 46 152 44 Z"
          fill="#94a3b8"
          {...ST}
        />
        <rect x="189" y="65" width="13" height="20" rx="2" transform="rotate(-28 195 75)" fill="#e2e8f0" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'jigsaw (tool)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />

      {/* Wooden sheet with curved S-line cut path */}
      <polygon points="40,126 264,126 278,158 26,158" fill="#e6be94" {...ST} />
      <polygon points="26,158 278,158 278,166 26,166" fill="#be8c5a" {...ST} />
      {/* Already-cut dark kerf behind & dashed curved guide line ahead */}
      <path d="M 52 142 Q 96 130 144 142" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M 154 142 Q 204 154 248 136" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" fill="none" />

      {/* Electric handheld jigsaw */}
      <g>
        {/* Flat steel shoe / baseplate gliding on wood */}
        <rect x="116" y="120" width="84" height="6" rx="2" fill="#94a3b8" {...ST} />

        {/* Reciprocating vertical narrow blade */}
        <g className="vv-box vv-anim-shiver">
          <polygon points="184,102 190,102 189,148 185,148" fill="#e2e8f0" {...ST_THIN} />
        </g>

        {/* Jigsaw body with top D-handle & front guard */}
        <path
          d="M 118 120 L 122 62 Q 124 44 142 44 L 184 44 Q 198 44 198 62 L 198 120 Z"
          fill="#285bcc"
          {...ST}
        />
        {/* Open D-handle window */}
        <rect x="136" y="54" width="38" height="18" rx="6" fill="#f4f8fd" {...ST} />
        {/* Trigger switch */}
        <rect x="158" y="72" width="14" height="8" rx="3" fill="#ef4444" {...ST_THIN} />
        {/* Motor vents & yellow accent */}
        <rect x="128" y="88" width="46" height="18" rx="4" fill="#fbbf24" {...ST_THIN} />
        {[136, 144, 152, 160].map((vx) => (
          <line key={vx} x1={vx} y1="92" x2={vx} y2="102" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        ))}
        {/* Power cord tail on left */}
        <path d="M 120 96 Q 94 96 82 78" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  ladder: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={78} ry={8} opacity={0.13} />

      {/* Open A-frame step ladder */}
      {/* Back support legs (slightly darker aluminum/wood) */}
      <line x1="154" y1="26" x2="206" y2="168" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
      <line x1="138" y1="26" x2="184" y2="168" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
      {/* Back cross braces */}
      <line x1="158" y1="74" x2="188" y2="122" stroke="#64748b" strokeWidth="2.8" />
      <line x1="176" y1="74" x2="168" y2="122" stroke="#64748b" strokeWidth="2.8" />
      {/* Folding spreader bar */}
      <polyline points="122,98 154,104 178,98" fill="none" stroke="#1e2f47" strokeWidth="3" strokeLinejoin="round" />

      {/* Front climbing rails & wide anti-slip steps */}
      <polygon points="130,26 140,26 102,168 92,168" fill="#cbd5e1" {...ST} />
      {[52, 80, 108, 136].map((sy, idx) => {
        const xLeft = 128 - idx * 9
        return (
          <polygon
            key={sy}
            points={`${xLeft},${sy} ${xLeft + 34},${sy + 4} ${xLeft + 31},${sy + 11} ${xLeft - 3},${sy + 7}`}
            fill="#e2e8f0"
            {...ST}
          />
        )
      })}
      <polygon points="156,28 166,28 128,170 118,170" fill="#f1f5f9" {...ST} />

      {/* Top molded tool platform cap */}
      <polygon points="124,20 170,20 174,30 120,30" fill="#285bcc" {...ST} />
      {/* Non-slip rubber feet */}
      {[
        [90, 164],
        [116, 166],
        [180, 164],
        [202, 164],
      ].map(([fx, fy], i) => (
        <rect key={i} x={fx} y={fy} width="12" height="7" rx="2" fill="#ef4444" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  level: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={116} ry={8} />

      {/* Perfectly horizontal wooden beam being checked */}
      <rect x="26" y="114" width="252" height="34" rx="5" fill="#deb383" {...ST} />
      <line x1="38" y1="126" x2="264" y2="126" stroke="#b88450" strokeWidth="2" strokeLinecap="round" />
      <line x1="56" y1="138" x2="242" y2="138" stroke="#b88450" strokeWidth="1.8" strokeLinecap="round" />

      {/* Carpenter's yellow box-beam level resting flat on the beam */}
      <rect x="44" y="70" width="216" height="44" rx="6" fill="#fbbf24" {...ST} />
      {/* Black shock-absorbing end caps */}
      <rect x="44" y="70" width="14" height="44" rx="4" fill="#1e2f47" />
      <rect x="246" y="70" width="14" height="44" rx="4" fill="#1e2f47" />
      <line x1="62" y1="77" x2="242" y2="77" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />

      {/* Left vertical plumb vial */}
      <circle cx="84" cy="92" r="13" fill="#ffffff" {...ST_THIN} />
      <rect x="80" y="81" width="8" height="22" rx="4" fill="#bef264" {...ST_THIN} />
      <circle cx="84" cy="92" r="3" fill="#ffffff" stroke="#4d7c0f" strokeWidth="1.2" />

      {/* Center horizontal level vial */}
      <rect x="122" y="76" width="60" height="18" rx="9" fill="#ffffff" {...ST_THIN} />
      <rect x="128" y="80" width="48" height="10" rx="5" fill="#a3e635" {...ST_THIN} />
      <ellipse cx="152" cy="85" rx="6" ry="3.5" fill="#ffffff" stroke="#3f6212" strokeWidth="1.3" />
      <line x1="144" y1="79" x2="144" y2="91" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="160" y1="79" x2="160" y2="91" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Hand grip cutout slot */}
      <rect x="132" y="99" width="40" height="9" rx="4.5" fill="#f4f8fd" {...ST_THIN} />

      {/* Right 45-degree vial */}
      <circle cx="220" cy="92" r="13" fill="#ffffff" {...ST_THIN} />
      <g transform="rotate(45 220 92)">
        <rect x="216" y="81" width="8" height="22" rx="4" fill="#bef264" {...ST_THIN} />
      </g>

      {/* Horizontal check badge above */}
      <circle cx="152" cy="42" r="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <polyline points="145,42 150,47 160,37" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'monkey wrench': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />

      {/* Heavy-duty adjustable pipe / monkey wrench with 90-degree parallel jaws & knurled adjustment wheel */}
      <g transform="rotate(-28 152 98)">
        {/* Steel handle + red cast-iron housing */}
        <rect x="142" y="66" width="22" height="96" rx="8" fill="#dc2626" {...ST} />
        <circle cx="153" cy="150" r="4.5" fill="#f4f8fd" {...ST_THIN} />

        {/* Fixed top L-jaw */}
        <path
          d="M 104 26 L 166 26 L 166 72 L 146 72 L 146 44 L 104 44 Z"
          fill="#cbd5e1"
          {...ST}
        />
        {/* Serrated grip teeth on top jaw */}
        <path d="M 108 44 L 112 48 L 116 44 L 120 48 L 124 44 L 128 48 L 132 44" stroke="#1e2f47" strokeWidth="1.6" fill="none" />

        {/* Movable lower parallel jaw */}
        <path
          d="M 104 64 L 146 64 L 146 102 L 134 102 L 134 78 L 104 78 Z"
          fill="#94a3b8"
          {...ST}
        />
        <path d="M 108 64 L 112 60 L 116 64 L 120 60 L 124 64 L 128 60 L 132 64" stroke="#1e2f47" strokeWidth="1.6" fill="none" />

        {/* Knurled worm-screw thumbwheel */}
        <rect x="128" y="82" width="16" height="22" rx="3" fill="#fbbf24" {...ST} />
        {[86, 91, 96, 100].map((wy) => (
          <line key={wy} x1="129" y1={wy} x2="143" y2={wy} stroke="#92400e" strokeWidth="1.6" />
        ))}
      </g>

      {/* Jaw adjustment double-arrow indicator */}
      <DirectionArrow x1={82} y1={52} x2={82} y2={36} color="#285bcc" width={2.4} head={6} />
      <DirectionArrow x1={82} y1={56} x2={82} y2={72} color="#285bcc" width={2.4} head={6} />
    </VocabSvgCanvas>
  ),

  'nail / nails (plural)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={92} ry={8} />

      {/* Three crisp smooth-shank steel wire nails (contrasting with threaded screws/bolts) */}
      {/* Nail 1 - Large upright nail on left */}
      <g transform="rotate(-12 94 96)">
        <polygon points="90,42 98,42 98,138 94,154 90,138" fill="#cbd5e1" {...ST} />
        <line x1="93" y1="46" x2="93" y2="136" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="94" cy="40" rx="14" ry="4.5" fill="#e2e8f0" {...ST} />
      </g>

      {/* Nail 2 - Medium nail centered */}
      <g transform="rotate(8 154 100)">
        <polygon points="150,52 158,52 158,140 154,154 150,140" fill="#94a3b8" {...ST} />
        <line x1="153" y1="56" x2="153" y2="138" stroke="#f1f5f9" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="154" cy="50" rx="13" ry="4.2" fill="#cbd5e1" {...ST} />
      </g>

      {/* Nail 3 - Smaller finishing nail partially driven into timber block on right */}
      <rect x="188" y="124" width="76" height="36" rx="5" fill="#e6be94" {...ST} />
      <line x1="196" y1="138" x2="254" y2="138" stroke="#c89666" strokeWidth="1.8" strokeLinecap="round" />
      <g>
        <rect x="222" y="76" width="7" height="50" fill="#cbd5e1" {...ST} />
        <ellipse cx="225.5" cy="75" rx="12" ry="4" fill="#e2e8f0" {...ST} />
        {/* Dashed submerged point inside wood */}
        <polyline points="222,126 225.5,146 229,126" fill="none" stroke="#475569" strokeWidth="1.8" strokeDasharray="3 2" />
      </g>
    </VocabSvgCanvas>
  ),

  nuts: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={96} ry={9} />

      {/* Three heavy metallic hexagonal hardware nuts with internal female threads */}
      {/* Nut 1 - Large front-facing hex nut on left showing hexagonal outer profile + threaded center hole */}
      <g>
        <polygon
          points="96,46 132,67 132,109 96,130 60,109 60,67"
          fill="#cbd5e1"
          {...ST}
        />
        <circle cx="96" cy="88" r="30" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="96" cy="88" r="18" fill="#475569" {...ST} />
        <circle cx="96" cy="88" r="14" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="5 3" />
        <circle cx="96" cy="88" r="10" fill="#f4f8fd" {...ST_THIN} />
      </g>

      {/* Nut 2 - Isometric 3D hex nut on top-right */}
      <g>
        {/* Side facets */}
        <polygon points="168,62 192,72 222,68 236,54 236,76 222,90 192,94 168,84" fill="#94a3b8" {...ST} />
        <line x1="192" y1="72" x2="192" y2="94" {...ST_THIN} />
        <line x1="222" y1="68" x2="222" y2="90" {...ST_THIN} />
        {/* Top hexagon face */}
        <polygon points="168,62 182,48 212,44 236,54 222,68 192,72" fill="#e2e8f0" {...ST} />
        <ellipse cx="202" cy="58" rx="15" ry="7.5" fill="#475569" {...ST_THIN} />
        <ellipse cx="202" cy="60" rx="12" ry="5" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
      </g>

      {/* Nut 3 - Isometric 3D hex nut foreground bottom-right */}
      <g>
        <polygon points="150,124 176,136 210,132 226,116 226,142 210,158 176,162 150,150" fill="#64748b" {...ST} />
        <line x1="176" y1="136" x2="176" y2="162" {...ST_THIN} />
        <line x1="210" y1="132" x2="210" y2="158" {...ST_THIN} />
        <polygon points="150,124 166,108 200,104 226,116 210,132 176,136" fill="#cbd5e1" {...ST} />
        <ellipse cx="188" cy="120" rx="16" ry="8" fill="#334155" {...ST_THIN} />
        <ellipse cx="188" cy="122" rx="13" ry="5.5" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  plane: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />

      {/* Smooth timber plank being planed */}
      <rect x="28" y="130" width="248" height="30" rx="4" fill="#e6be94" {...ST} />
      <line x1="40" y1="144" x2="262" y2="144" stroke="#c89666" strokeWidth="1.8" strokeLinecap="round" />

      {/* Carpenter's bench hand plane gliding forward + curling golden wood shaving */}
      <g className="vv-box vv-anim-slide-right">
        {/* Cast-iron flat sole body */}
        <polygon points="74,130 226,130 218,108 92,108" fill="#334155" {...ST} />
        <rect x="74" y="124" width="152" height="6" fill="#cbd5e1" {...ST_THIN} />

        {/* Front wooden knob */}
        <ellipse cx="198" cy="96" rx="10" ry="14" fill="#b47b4c" {...ST} />
        <circle cx="198" cy="84" r="8" fill="#c98d5b" {...ST} />

        {/* Rear curved tote handle */}
        <path
          d="M 94 108 Q 86 78 96 68 Q 108 64 110 76 Q 104 90 110 108 Z"
          fill="#b47b4c"
          {...ST}
        />

        {/* Angled steel plane iron blade + red lever cap */}
        <polygon points="146,128 122,62 134,58 158,128" fill="#94a3b8" {...ST} />
        <polygon points="144,116 130,76 142,72 154,114" fill="#ef4444" {...ST_THIN} />
        <circle cx="131" cy="70" r="5" fill="#fbbf24" {...ST_THIN} />

        {/* Iconic golden wood shaving curling out of the throat */}
        <path
          d="M 156 112 C 166 78 196 68 190 50 C 185 36 164 42 168 56 C 171 66 184 62 180 52"
          fill="none"
          stroke="#eab676"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 156 112 C 166 78 196 68 190 50 C 185 36 164 42 168 56"
          fill="none"
          stroke="#92400e"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  pliers: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />

      {/* Copper wire held firmly in the pliers' jaws */}
      <path d="M 62 34 Q 88 64 98 76 Q 108 88 76 142" fill="none" stroke="#d97706" strokeWidth="4.2" strokeLinecap="round" />

      {/* Classic slip-joint pliers with red insulated handles */}
      <g transform="rotate(-32 148 96)">
        {/* Left jaw + right handle crossing at central pivot */}
        <path d="M 134 26 L 148 26 L 152 74 L 138 74 Q 130 50 134 26 Z" fill="#cbd5e1" {...ST} />
        <path d="M 150 74 Q 178 112 174 166 L 160 166 Q 162 118 140 82 Z" fill="#ef4444" {...ST} />

        {/* Right jaw + left handle crossing at central pivot */}
        <path d="M 166 26 L 152 26 L 148 74 L 162 74 Q 170 50 166 26 Z" fill="#94a3b8" {...ST} />
        <path d="M 150 74 Q 122 112 126 166 L 140 166 Q 138 118 160 82 Z" fill="#dc2626" {...ST} />

        {/* Serrated inner grip cutout */}
        <ellipse cx="150" cy="54" rx="5" ry="9" fill="#f4f8fd" {...ST_THIN} />
        <line x1="150" y1="26" x2="150" y2="44" stroke="#1e2f47" strokeWidth="2" />

        {/* Forged steel pivot joint + central rivet */}
        <circle cx="150" cy="74" r="13" fill="#cbd5e1" {...ST} />
        <circle cx="150" cy="74" r="5" fill="#64748b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  saw: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={102} ry={8} />

      {/* Timber plank on sawhorse support being cut halfway */}
      <rect x="44" y="122" width="136" height="26" rx="4" fill="#e6be94" {...ST} />
      <line x1="56" y1="135" x2="168" y2="135" stroke="#c89666" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="78" y1="148" x2="66" y2="170" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="146" y1="148" x2="158" y2="170" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />

      {/* Classic carpenter's wide-blade handsaw */}
      <g className="vv-box vv-anim-wave">
        <g transform="rotate(-24 166 96)">
          {/* Wide tapered steel blade */}
          <polygon points="56,82 214,70 214,112 56,98" fill="#cbd5e1" {...ST} />
          <line x1="68" y1="85" x2="202" y2="76" stroke="#f8fafc" strokeWidth="2.2" strokeLinecap="round" />
          {/* Sharp crosscut saw teeth */}
          <path
            d="M 58 98 L 63 105 L 68 99 L 73 106 L 78 100 L 83 107 L 88 101 L 93 108 L 98 102 L 103 109 L 108 102 L 113 110 L 118 103 L 123 111 L 128 104 L 133 111 L 138 105 L 143 112 L 148 106 L 153 113 L 158 107 L 163 114 L 168 108 L 173 115 L 178 109 L 183 116 L 188 110 L 193 117 L 198 111 L 203 118 L 208 112"
            fill="#94a3b8"
            stroke="#1e2f47"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Ergonomic wooden D-handle with brass medallions */}
          <path
            d="M 206 64 L 248 64 Q 260 66 258 80 L 252 118 Q 248 128 234 124 L 206 116 Z"
            fill="#b47b4c"
            {...ST}
          />
          <polygon points="222,76 244,78 240,108 220,104" fill="#f4f8fd" {...ST} />
          <circle cx="213" cy="78" r="3" fill="#fbbf24" {...ST_THIN} />
          <circle cx="213" cy="94" r="3" fill="#fbbf24" {...ST_THIN} />
          <circle cx="213" cy="108" r="3" fill="#fbbf24" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'screw / screws (plural)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />

      {/* Left: Large Phillips-head tapered wood screw */}
      <g transform="rotate(-14 102 98)">
        {/* Countersunk flat trumpet head */}
        <polygon points="74,40 130,40 112,56 92,56" fill="#cbd5e1" {...ST} />
        <ellipse cx="102" cy="40" rx="28" ry="6" fill="#e2e8f0" {...ST} />
        {/* Cross recess */}
        <line x1="90" y1="40" x2="114" y2="40" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="102" y1="36" x2="102" y2="44" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

        {/* Tapered shaft ending in a SHARP point (key contrast with blunt bolt!) */}
        <polygon points="92,56 112,56 102,158" fill="#94a3b8" {...ST} />
        {/* Sharp spiral helical threads */}
        {[66, 78, 90, 102, 114, 126, 138].map((ty, idx) => {
          const hw = 15 - idx * 1.6
          return (
            <polygon
              key={ty}
              points={`${102 - hw},${ty + 3} ${102 + hw},${ty - 3} ${102 + hw - 2},${ty + 2} ${102 - hw + 2},${ty + 7}`}
              fill="#e2e8f0"
              {...ST_THIN}
            />
          )
        })}
      </g>

      {/* Right: Second pan-head slotted screw + top-down Phillips head emblem */}
      <g transform="rotate(14 196 108)">
        <path d="M 174 62 A 22 12 0 0 1 218 62 Z" fill="#e2e8f0" {...ST} />
        <line x1="182" y1="57" x2="210" y2="57" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <polygon points="188,62 204,62 196,154" fill="#cbd5e1" {...ST} />
        {[72, 84, 96, 108, 120, 132].map((ty, idx) => {
          const hw = 12 - idx * 1.3
          return (
            <line
              key={ty}
              x1={196 - hw}
              y1={ty + 3}
              x2={196 + hw}
              y2={ty - 2}
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )
        })}
      </g>

      {/* Top-right Phillips cross drive badge */}
      <circle cx="242" cy="44" r="18" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <path d="M 239 34 L 245 34 L 245 41 L 252 41 L 252 47 L 245 47 L 245 54 L 239 54 L 239 47 L 232 47 L 232 41 L 239 41 Z" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  screwdriver: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={86} ry={8} />

      {/* Wood surface + partially driven screw at bottom */}
      <rect x="78" y="144" width="148" height="22" rx="4" fill="#e6be94" {...ST} />
      <polygon points="146,128 158,128 152,162" fill="#94a3b8" {...ST_THIN} />
      <ellipse cx="152" cy="126" rx="12" ry="4" fill="#cbd5e1" {...ST} />

      {/* Classic fluted screwdriver descending & turning screw */}
      <g className="vv-box vv-anim-float">
        {/* Chrome vanadium round shaft & magnetic wedge tip */}
        <rect x="148" y="76" width="8" height="40" fill="#e2e8f0" {...ST} />
        <polygon points="146,114 158,114 155,123 149,123" fill="#64748b" {...ST} />

        {/* Fluted ergonomic screwdriver handle */}
        <rect x="134" y="68" width="36" height="9" rx="4" fill="#fbbf24" {...ST} />
        <path
          d="M 136 68 L 132 34 A 20 16 0 0 1 172 34 L 168 68 Z"
          fill="#285bcc"
          {...ST}
        />
        {/* Handle flutes */}
        <rect x="139" y="32" width="6" height="30" rx="3" fill="#60a5fa" />
        <rect x="149" y="30" width="6" height="32" rx="3" fill="#1d4ed8" />
        <rect x="159" y="32" width="6" height="30" rx="3" fill="#1e3a8a" />
      </g>

      {/* Curved clockwise turning arrow */}
      <path d="M 122 102 A 30 9 0 1 0 182 102" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="184,96 186,107 175,105" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'spirit level': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <linearGradient id={`${uid}-vial`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9f99d" />
          <stop offset="55%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#4d7c0f" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={114} ry={8} />

      {/* Precision close-up of brushed-aluminum spirit level housing + glowing fluorescent spirit vial */}
      <rect x="26" y="62" width="252" height="72" rx="12" fill="#cbd5e1" {...ST} />
      <rect x="26" y="62" width="24" height="72" rx="10" fill="#ef4444" {...ST} />
      <rect x="254" y="62" width="24" height="72" rx="10" fill="#ef4444" {...ST} />
      <line x1="56" y1="72" x2="248" y2="72" stroke="#f8fafc" strokeWidth="2.6" strokeLinecap="round" />

      {/* Recessed white reflector cradle */}
      <rect x="78" y="76" width="148" height="44" rx="22" fill="#ffffff" {...ST} />

      {/* Clear cylindrical acrylic tube filled with glowing lime-green spirit alcohol */}
      <rect x="88" y="83" width="128" height="30" rx="15" fill={`url(#${uid}-vial)`} {...ST} />

      {/* Gently floating air bubble settling between the two hairlines */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="152" cy="94" rx="16" ry="8.5" fill="#f7fee7" stroke="#3f6212" strokeWidth="1.8" />
        <ellipse cx="147" cy="91" rx="6" ry="2.5" fill="#ffffff" />
      </g>

      {/* Crisp black calibration hairlines */}
      <line x1="130" y1="83" x2="130" y2="113" stroke="#1e2f47" strokeWidth="2.6" />
      <line x1="174" y1="83" x2="174" y2="113" stroke="#1e2f47" strokeWidth="2.6" />

      {/* Focal pointer highlighting the spirit bubble */}
      <DirectionArrow x1={152} y1={32} x2={152} y2={54} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'tape measure': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={114} ry={8} />

      {/* Extended stiff yellow steel blade with metric/imperial tick marks */}
      <rect x="118" y="114" width="154" height="24" rx="2" fill="#fde047" {...ST} />
      <line x1="118" y1="120" x2="270" y2="120" stroke="#fef9c3" strokeWidth="2" />
      {Array.from({ length: 18 }, (_, i) => {
        const tx = 128 + i * 8
        const major = i % 3 === 0
        return (
          <line
            key={i}
            x1={tx}
            y1="138"
            x2={tx}
            y2={major ? '125' : '131'}
            stroke="#1e2f47"
            strokeWidth={major ? '2' : '1.3'}
          />
        )
      })}
      {/* Riveted steel L-hook at end of blade */}
      <path d="M 266 112 L 274 112 L 274 146 L 268 146 L 268 138" fill="#cbd5e1" {...ST} />
      <circle cx="258" cy="126" r="2" fill="#64748b" />

      {/* Retractable pocket tape measure case */}
      <path
        d="M 40 138 L 40 82 Q 40 52 72 52 L 106 52 Q 130 52 130 84 L 130 138 Z"
        fill="#fbbf24"
        {...ST}
      />
      {/* Black rubberized grip armor */}
      <path d="M 40 94 Q 68 88 80 138 L 40 138 Z" fill="#1e2f47" {...ST} />
      <circle cx="86" cy="98" r="18" fill="#1e2f47" {...ST_THIN} />
      <circle cx="86" cy="98" r="9" fill="#ef4444" {...ST_THIN} />
      {/* Thumb lock switch */}
      <rect x="122" y="76" width="14" height="20" rx="4" fill="#ef4444" {...ST} />
      {/* Wrist strap loop */}
      <path d="M 40 124 Q 24 126 26 138 Q 28 146 42 138" fill="none" stroke="#1e2f47" strokeWidth="3" />

      {/* Sliding extension indicator arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={164} y1={94} x2={224} y2={94} color="#285bcc" width={3} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'measuring tape': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={108} ry={8} />

      {/* Flexible coiled ribbon measuring tape spiraling gracefully across work surface */}
      {/* Coiled roll on left */}
      <ellipse cx="86" cy="96" rx="42" ry="30" fill="#fde047" {...ST} />
      <ellipse cx="86" cy="86" rx="42" ry="26" fill="#fef08a" {...ST} />
      <ellipse cx="86" cy="86" rx="28" ry="16" fill="#facc15" {...ST_THIN} />
      <ellipse cx="86" cy="86" rx="14" ry="8" fill="#eab308" {...ST_THIN} />
      {/* Tick marks along outer coil wall */}
      {[54, 64, 74, 84, 94, 104, 114].map((cx) => (
        <line key={cx} x1={cx} y1="112" x2={cx} y2="122" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Flowing S-curved ribbon extending out to the right */}
      <path
        d="M 116 106 C 148 122 170 76 206 86 C 234 94 248 124 272 118 L 272 140 C 248 146 234 116 206 108 C 170 98 148 144 116 128 Z"
        fill="#fde047"
        {...ST}
      />
      {/* Metal end tab with brass eyelet */}
      <rect x="268" y="116" width="10" height="25" rx="2" fill="#cbd5e1" {...ST} />
      <circle cx="273" cy="128.5" r="2.2" fill="#f4f8fd" />

      {/* Graduated measurement ticks along ribbon */}
      {[
        [130, 129, 130, 119],
        [144, 130, 144, 122],
        [158, 124, 158, 114],
        [172, 115, 172, 107],
        [186, 108, 186, 98],
        [200, 107, 200, 99],
        [214, 112, 214, 102],
        [228, 121, 228, 113],
        [242, 132, 242, 122],
        [256, 139, 256, 131],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1e2f47" strokeWidth={idx % 2 === 0 ? '2' : '1.4'} />
      ))}
    </VocabSvgCanvas>
  ),

  'vise / vice (UK spelling; source order: vice / vise)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={7} />

      {/* Heavy wooden workbench edge */}
      <rect x="24" y="128" width="144" height="22" rx="3" fill="#deb383" {...ST} />
      <rect x="34" y="150" width="24" height="32" fill="#b47b4c" {...ST} />

      {/* Wooden block clamped tightly vertically between the vise jaws */}
      <rect x="148" y="42" width="28" height="78" rx="3" fill="#eab676" {...ST} />
      <line x1="158" y1="48" x2="158" y2="112" stroke="#b88450" strokeWidth="1.6" />

      {/* Cast-iron blue bench vise */}
      {/* Fixed rear jaw bolted to workbench */}
      <path
        d="M 94 128 L 148 128 L 148 64 L 132 64 Q 116 68 112 96 L 94 108 Z"
        fill="#285bcc"
        {...ST}
      />
      <rect x="142" y="64" width="6" height="26" fill="#cbd5e1" {...ST_THIN} />
      {/* Base mounting bolts */}
      <rect x="100" y="120" width="10" height="8" rx="1" fill="#94a3b8" {...ST_THIN} />

      {/* Horizontal slide bar & movable front jaw */}
      <rect x="130" y="96" width="84" height="16" rx="2" fill="#1d4ed8" {...ST} />
      <path
        d="M 176 64 L 194 64 Q 208 70 212 96 L 212 118 L 176 118 Z"
        fill="#3b82f6"
        {...ST}
      />
      <rect x="176" y="64" width="6" height="26" fill="#cbd5e1" {...ST_THIN} />

      {/* Lead screw hub & chrome T-bar tommy handle */}
      <rect x="212" y="96" width="18" height="16" rx="3" fill="#94a3b8" {...ST} />
      <line x1="224" y1="74" x2="224" y2="146" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <line x1="224" y1="74" x2="224" y2="146" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" opacity="0.25" />
      <circle cx="224" cy="72" r="5" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="224" cy="148" r="5" fill="#cbd5e1" {...ST_THIN} />

      {/* Twin inward clamping arrows */}
      <DirectionArrow x1={110} y1={52} x2={138} y2={52} color="#ef4444" width={3} head={7} />
      <DirectionArrow x1={214} y1={52} x2={186} y2={52} color="#ef4444" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  wrench: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />

      {/* Fixed steel plate + hexagonal bolt head at left */}
      <circle cx="96" cy="108" r="34" fill="#e2ecf8" stroke="#cbd5e1" strokeWidth="2" />
      <polygon
        points="96,88 113,98 113,118 96,128 79,118 79,98"
        fill="#94a3b8"
        {...ST}
      />
      <circle cx="96" cy="108" r="8" fill="#cbd5e1" {...ST_THIN} />

      {/* Classic chrome combination spanner / wrench gripping hex head & turning */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '96px 108px' }}>
        {/* Long recessed handle shaft */}
        <polygon points="118,92 232,56 238,74 124,110" fill="#cbd5e1" {...ST} />
        <line x1="134" y1="96" x2="220" y2="69" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />

        {/* Left open-end U-jaw gripping the hex nut */}
        <path
          d="M 80 86 A 28 28 0 1 1 94 134 L 114 118 L 114 98 L 88 98 Z"
          fill="#e2e8f0"
          {...ST}
        />

        {/* Right 12-point box-end ring */}
        <circle cx="244" cy="62" r="20" fill="#e2e8f0" {...ST} />
        <circle cx="244" cy="62" r="10" fill="#f4f8fd" {...ST} />
      </g>

      {/* Curved rotation arrow */}
      <path d="M 196 34 A 56 56 0 0 1 224 108" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Gardening equipment and tasks (16 terms)
     ------------------------------------------------------------------------ */

  gardening: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={254} cy={38} r={15} rayLen={6} />

      {/* Rich brown garden soil bed & green lawn strip */}
      <rect x="0" y="138" width="304" height="54" fill="#78350f" />
      <path d="M 0 138 Q 48 130 98 138 T 202 138 T 304 138" fill="#92400e" {...ST_THIN} />

      {/* Blooming garden flowers on left */}
      {[52, 96].map((fx, idx) => (
        <g key={fx} className={idx === 0 ? 'vv-box vv-anim-float' : 'vv-box vv-anim-float-delay'}>
          <line x1={fx} y1="138" x2={fx} y2="86" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
          <path d={`M ${fx} 116 Q ${fx - 18} 106 ${fx - 14} 96 Q ${fx - 2} 102 ${fx} 116 Z`} fill="#22c55e" {...ST_THIN} />
          <path d={`M ${fx} 110 Q ${fx + 18} 100 ${fx + 14} 90 Q ${fx + 2} 96 ${fx} 110 Z`} fill="#4ade80" {...ST_THIN} />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <circle
                key={deg}
                cx={(fx + Math.cos(rad) * 11).toFixed(1)}
                cy={(82 + Math.sin(rad) * 11).toFixed(1)}
                r="7"
                fill={idx === 0 ? '#f43f5e' : '#a855f7'}
                {...ST_THIN}
              />
            )
          })}
          <circle cx={fx} cy="82" r="6" fill="#fbbf24" {...ST_THIN} />
        </g>
      ))}

      {/* Terracotta flowerpot with leafy seedling in center */}
      <polygon points="136,110 174,110 168,144 142,144" fill="#ea580c" {...ST} />
      <rect x="132" y="102" width="44" height="9" rx="3" fill="#f97316" {...ST} />
      <path d="M 155 102 L 155 76" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <path d="M 155 88 Q 134 74 140 60 Q 156 66 155 88 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 155 84 Q 176 70 170 56 Q 154 62 155 84 Z" fill="#4ade80" {...ST_THIN} />

      {/* Green metal watering can on right */}
      <g transform="rotate(-14 222 108)">
        <path d="M 204 88 L 244 88 L 248 134 L 200 134 Z" fill="#0d9488" {...ST} />
        <path d="M 212 88 A 14 14 0 0 1 244 96 L 254 114 Q 256 126 246 124" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <polygon points="202,118 176,94 180,88 204,108" fill="#14b8a6" {...ST} />
        <ellipse cx="176" cy="90" rx="4" ry="8" transform="rotate(-40 176 90)" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'do the weeding': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      {/* Soil bed cutaway */}
      <rect x="0" y="132" width="304" height="60" fill="#78350f" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#451a03" strokeWidth="2.4" />

      {/* Neat healthy tulip flowers remaining on left & right */}
      {[56, 248].map((fx) => (
        <g key={fx}>
          <line x1={fx} y1="132" x2={fx} y2="96" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
          <path d={`M ${fx - 10} 84 C ${fx - 12} 100 ${fx + 12} 100 ${fx + 10} 84 L ${fx + 4} 90 L ${fx} 82 L ${fx - 4} 90 Z`} fill="#ec4899" {...ST_THIN} />
        </g>
      ))}

      {/* Jagged weed + long taproot being pulled UP out of the soil by a gloved hand */}
      <g clipPath={`url(#${uid}-frame)`}>
        <g className="vv-box vv-anim-slide-up">
          {/* Exposed taproot & flying soil crumbs */}
          <path d="M 148 112 Q 152 134 146 154" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 150 124 L 138 134 M 150 134 L 162 142" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
          <circle cx="134" cy="124" r="3" fill="#92400e" />
          <circle cx="166" cy="120" r="3.5" fill="#92400e" />

          {/* Jagged spiky weed rosette */}
          <polygon points="148,112 114,96 128,94 118,80 138,88 148,112" fill="#65a30d" {...ST_THIN} />
          <polygon points="148,112 182,96 168,94 178,80 158,88 148,112" fill="#84cc16" {...ST_THIN} />
          <line x1="148" y1="112" x2="148" y2="70" stroke="#4d7c0f" strokeWidth="4.5" strokeLinecap="round" />

          {/* Connected gardening sleeve & yellow rubber glove gripping weed stem */}
          <path d="M 190 38 L 296 -14 L 316 8 L 204 60 Z" fill="#16a34a" {...ST} />
          <path d="M 164 48 L 194 34 L 208 58 L 176 70 Z" fill="#f59e0b" {...ST} />
          <path d="M 186 38 L 198 62" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M 142 50 C 150 44 166 44 176 50 L 178 68 C 166 74 146 74 140 68 C 134 64 134 54 142 50 Z"
            fill="#fbbf24"
            {...ST}
          />
          <line x1="140" y1="57" x2="156" y2="57" stroke="#b45309" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="140" y1="64" x2="156" y2="64" stroke="#b45309" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 150 48 C 142 42 132 48 136 56 L 146 58" fill="#fde047" {...ST_THIN} />
        </g>
      </g>

      {/* Bold upward pull arrow */}
      <DirectionArrow x1={102} y1={84} x2={102} y2={42} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'fork (gardening)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />

      {/* Dark garden soil mound at bottom */}
      <path d="M 74 166 Q 152 132 230 166 Z" fill="#78350f" {...ST} />
      <path d="M 96 166 Q 152 144 208 166 Z" fill="#92400e" />

      {/* Heavy-duty 4-tine garden digging fork / spading fork */}
      <g transform="rotate(14 152 96)">
        {/* Top D-grip handle */}
        <path d="M 134 18 L 170 18 L 166 40 L 138 40 Z" fill="#16a34a" {...ST} />
        <rect x="142" y="24" width="20" height="9" rx="3" fill="#f4f8fd" {...ST_THIN} />

        {/* Ash wood shaft */}
        <rect x="147" y="40" width="10" height="62" fill="#b47b4c" {...ST} />

        {/* Forged steel shoulder bar + 4 sturdy square digging tines */}
        <rect x="124" y="100" width="56" height="9" rx="3" fill="#64748b" {...ST} />
        {[127, 141, 155, 169].map((tx) => (
          <polygon
            key={tx}
            points={`${tx},109 ${tx + 6},109 ${tx + 5},156 ${tx + 3},164 ${tx + 1},156`}
            fill="#cbd5e1"
            {...ST}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'garden hose': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Brick house wall corner & outdoor brass faucet on left */}
      <rect x="0" y="0" width="66" height="150" fill="#fca5a5" opacity="0.35" />
      <line x1="66" y1="0" x2="66" y2="150" stroke="#94a3b8" strokeWidth="2.4" />
      {/* Green lawn strip */}
      <rect x="0" y="150" width="304" height="42" fill="#86efac" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#16a34a" strokeWidth="2.4" />

      {/* Wall-mounted garden hose reel + coiled green garden hose */}
      <rect x="66" y="42" width="16" height="8" fill="#fbbf24" {...ST_THIN} />
      <line x1="74" y1="34" x2="74" y2="42" stroke="#fbbf24" strokeWidth="3" />
      <line x1="68" y1="34" x2="80" y2="34" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />

      {/* Neat wall reel coil */}
      <circle cx="96" cy="96" r="36" fill="#16a34a" {...ST} />
      <circle cx="96" cy="96" r="27" fill="#22c55e" {...ST_THIN} />
      <circle cx="96" cy="96" r="18" fill="#15803d" {...ST_THIN} />
      <circle cx="96" cy="96" r="9" fill="#94a3b8" {...ST} />

      {/* Hose trailing across grass to handheld trigger spray gun */}
      <path
        d="M 96 132 Q 124 158 164 142 Q 194 130 198 96"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 96 132 Q 124 158 164 142 Q 194 130 198 96"
        fill="none"
        stroke="#22c55e"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Trigger spray nozzle */}
      <g transform="rotate(-22 204 88)">
        <rect x="192" y="78" width="12" height="24" rx="4" fill="#fbbf24" {...ST} />
        <polygon points="192,78 222,74 222,88 192,86" fill="#0d9488" {...ST} />
      </g>

      {/* Sparkling water spray fan watering flowers */}
      <g className="vv-anim-rain">
        <line x1="226" y1="74" x2="262" y2="62" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="6 5" />
        <line x1="228" y1="80" x2="270" y2="82" stroke="#0ea5e9" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="6 5" />
        <line x1="226" y1="86" x2="264" y2="104" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="6 5" />
      </g>
    </VocabSvgCanvas>
  ),

  hoe: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={102} ry={8} />

      {/* Cultivated dark brown soil rows at bottom */}
      <path d="M 38 158 Q 74 138 110 158 Q 148 138 186 158 Q 224 138 262 158 L 272 172 L 32 172 Z" fill="#78350f" {...ST} />

      {/* Long-handled garden draw hoe with 90-degree flat steel blade chopping soil */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '68px 54px' }}>
        {/* Long wooden shaft */}
        <line x1="56" y1="42" x2="206" y2="114" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <line x1="56" y1="42" x2="206" y2="114" stroke="#b47b4c" strokeWidth="6" strokeLinecap="round" />

        {/* Gooseneck steel socket + perpendicular flat weeding/cultivating blade */}
        <path d="M 202 112 Q 216 118 210 130" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <polygon points="196,124 218,128 206,154 182,148" fill="#cbd5e1" {...ST} />
        <line x1="184" y1="147" x2="205" y2="152" stroke="#f8fafc" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  hose: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />

      {/* Flexible teal-green water hose in sculptural overlapping S-loops with brass couplings */}
      <path
        d="M 48 138 C 48 76 126 76 126 122 C 126 158 76 158 84 114 C 92 64 188 54 196 108 C 202 148 158 148 168 106 C 176 74 218 76 234 86"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M 48 138 C 48 76 126 76 126 122 C 126 158 76 158 84 114 C 92 64 188 54 196 108 C 202 148 158 148 168 106 C 176 74 218 76 234 86"
        fill="none"
        stroke="#10b981"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 48 138 C 48 76 126 76 126 122 C 126 158 76 158 84 114 C 92 64 188 54 196 108"
        fill="none"
        stroke="#6ee7b7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Brass threaded female coupling at tail end */}
      <rect x="40" y="136" width="16" height="14" rx="2" fill="#fbbf24" {...ST} />
      {/* Brass twist nozzle at head end */}
      <polygon points="230,78 250,86 246,98 226,92" fill="#fbbf24" {...ST} />

      {/* Flowing blue water stream shooting from nozzle */}
      <path d="M 250 92 Q 272 98 282 126" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="278" cy="138" r="3.5" fill="#0ea5e9" className="vv-box vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'lawn mower': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Neat green grass strip */}
      <rect x="24" y="152" width="256" height="12" rx="6" fill="#4ade80" {...ST_THIN} />
      <GroundShadow cx={156} cy={154} rx={88} ry={6} opacity={0.15} />

      {/* Classic side-profile rotary push lawn mower */}
      {/* Angled tubular push handle + safety bail bar */}
      <line x1="126" y1="112" x2="64" y2="36" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <path d="M 56 38 L 76 30" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      {/* Pull-cord T-grip */}
      <circle cx="96" cy="74" r="4" fill="#1e2f47" />

      {/* Rear grass-catcher bag */}
      <path d="M 88 88 L 138 96 L 134 136 L 82 132 Q 76 110 88 88 Z" fill="#334155" {...ST} />
      <line x1="92" y1="104" x2="128" y2="108" stroke="#64748b" strokeWidth="2" />
      <line x1="90" y1="118" x2="126" y2="122" stroke="#64748b" strokeWidth="2" />

      {/* Red steel mower deck + motor housing */}
      <path d="M 122 122 L 236 122 Q 246 122 246 138 L 118 138 Z" fill="#ef4444" {...ST} />
      <path d="M 148 92 L 204 92 L 212 122 L 140 122 Z" fill="#1e2f47" {...ST} />
      <rect x="156" y="84" width="38" height="10" rx="4" fill="#dc2626" {...ST} />

      {/* Rear & front wheels */}
      {[
        [130, 138, 17],
        [224, 140, 14],
      ].map(([wx, wy, wr], i) => (
        <g key={i}>
          <circle cx={wx} cy={wy} r={wr} fill="#1e2f47" {...ST} />
          <circle cx={wx} cy={wy} r={wr * 0.52} fill="#e2e8f0" {...ST_THIN} />
          <circle cx={wx} cy={wy} r="3" fill="#ef4444" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'mow the lawn': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={260} cy={34} r={13} rayLen={5} />

      {/* Base lawn ground */}
      <rect x="0" y="148" width="304" height="44" fill="#22c55e" />
      {/* Left side: freshly cut short neat turf */}
      <line x1="0" y1="148" x2="178" y2="148" stroke="#15803d" strokeWidth="3" />

      {/* Right side: tall shaggy uncut grass blades */}
      {[184, 194, 204, 214, 224, 234, 244, 254, 264, 274, 284, 294].map((gx, i) => (
        <path
          key={gx}
          d={`M ${gx} 150 Q ${gx + (i % 2 === 0 ? -4 : 5)} 128 ${gx + (i % 2 === 0 ? 3 : -3)} 116`}
          stroke="#16a34a"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      ))}

      {/* Moving mower rolling right + flying green clippings */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="96" y1="118" x2="52" y2="62" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <rect x="64" y="98" width="36" height="30" rx="5" fill="#334155" {...ST_THIN} />
        <path d="M 94 126 L 178 126 Q 186 126 186 138 L 90 138 Z" fill="#16a34a" {...ST} />
        <rect x="116" y="104" width="42" height="22" rx="5" fill="#fbbf24" {...ST} />
        <circle cx="102" cy="138" r="13" fill="#1e2f47" {...ST_THIN} />
        <circle cx="102" cy="138" r="6" fill="#ffffff" />
        <circle cx="170" cy="140" r="11" fill="#1e2f47" {...ST_THIN} />
        <circle cx="170" cy="140" r="5" fill="#ffffff" />

        {/* Flying grass blades */}
        <line x1="186" y1="116" x2="196" y2="108" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="192" y1="126" x2="204" y2="122" stroke="#22c55e" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'plant bulbs': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Underground cross-section of dark garden soil with dug planting holes */}
      <path
        d="M 0 88 L 62 88 Q 68 142 96 142 Q 124 142 130 88 L 174 88 Q 180 142 208 142 Q 236 142 242 88 L 304 88 L 304 192 L 0 192 Z"
        fill="#78350f"
        {...ST}
      />
      {/* Left bulb already nestled in soil with rootlets & green tip */}
      <g>
        <path d="M 96 102 C 114 114 116 138 96 138 C 76 138 78 114 96 102 Z" fill="#d97706" {...ST} />
        <path d="M 96 102 L 96 90" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <path d="M 90 138 L 86 148 M 96 139 L 96 150 M 102 138 L 106 148" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Right plump tulip bulb descending into its dug hole */}
      <g className="vv-box vv-anim-slide-down">
        <path d="M 208 58 C 228 72 230 98 208 98 C 186 98 188 72 208 58 Z" fill="#f59e0b" {...ST} />
        <path d="M 202 66 Q 198 84 204 96" stroke="#b45309" strokeWidth="1.6" fill="none" />
        <path d="M 214 66 Q 218 84 212 96" stroke="#b45309" strokeWidth="1.6" fill="none" />
        <path d="M 208 58 L 208 42" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={208} y1={106} x2={208} y2={130} color="#fde047" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'prune trees': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Tree trunk & healthy leafy canopy on left */}
      <path d="M 68 192 L 74 114 L 46 72 M 74 114 L 96 64 M 84 96 L 166 86" fill="none" stroke="#85532c" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="52" cy="58" r="28" fill="#22c55e" {...ST} />
      <circle cx="96" cy="50" r="32" fill="#16a34a" {...ST} />
      <circle cx="76" cy="36" r="22" fill="#4ade80" />

      {/* Snipped overgrown twig on right */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="184" y1="88" x2="238" y2="108" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="226" cy="96" rx="10" ry="5" transform="rotate(-20 226 96)" fill="#4ade80" {...ST_THIN} />
        <ellipse cx="244" cy="112" rx="10" ry="5" transform="rotate(15 244 112)" fill="#22c55e" {...ST_THIN} />
      </g>

      {/* Red-handled bypass pruning secateurs snipping the branch */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '174px 86px' }}>
        <path d="M 174 86 Q 184 68 168 62 Q 170 76 174 86 Z" fill="#e2e8f0" {...ST} />
        <path d="M 174 86 Q 192 78 190 92 Z" fill="#94a3b8" {...ST} />
        <path d="M 174 86 L 214 146" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
        <path d="M 174 86 L 188 154" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        <circle cx="174" cy="86" r="4.5" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  rake: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />

      {/* Pile of colorful autumn leaves gathered on right */}
      <g>
        <ellipse cx="218" cy="150" rx="14" ry="7" transform="rotate(-18 218 150)" fill="#f97316" {...ST_THIN} />
        <ellipse cx="238" cy="154" rx="15" ry="7" transform="rotate(14 238 154)" fill="#ef4444" {...ST_THIN} />
        <ellipse cx="228" cy="142" rx="13" ry="6.5" transform="rotate(-8 228 142)" fill="#fbbf24" {...ST_THIN} />
        <ellipse cx="204" cy="156" rx="12" ry="6" transform="rotate(22 204 156)" fill="#eab308" {...ST_THIN} />
      </g>

      {/* Fan-shaped spring leaf rake */}
      <g transform="rotate(-28 144 96)">
        {/* Long wooden shaft */}
        <rect x="139" y="16" width="8" height="104" rx="4" fill="#b47b4c" {...ST} />
        <rect x="138" y="14" width="10" height="16" rx="4" fill="#16a34a" {...ST_THIN} />

        {/* Fanned spring-steel tines */}
        <polygon points="138,116 148,116 184,156 102,156" fill="#22c55e" opacity="0.22" />
        {[-38, -28, -18, -9, 0, 9, 18, 28, 38].map((dx) => (
          <path
            key={dx}
            d={`M 143 118 L ${143 + dx} 158 L ${143 + dx} 163`}
            fill="none"
            stroke="#16a34a"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
        {/* Spreader bar */}
        <rect x="114" y="138" width="58" height="5" rx="2.5" fill="#15803d" {...ST_THIN} />
        <rect x="136" y="114" width="14" height="10" rx="2" fill="#15803d" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  shears: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Long two-handed garden hedge shears */}
      <g transform="rotate(-32 152 96)">
        {/* Lower blade + right wooden handle */}
        <path d="M 148 92 L 156 20 Q 168 42 162 92 Z" fill="#94a3b8" {...ST} />
        <rect x="152" y="96" width="12" height="68" rx="6" transform="rotate(-14 152 96)" fill="#b47b4c" {...ST} />

        {/* Animated upper blade + left wooden handle */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 94px' }}>
          <path d="M 156 92 L 148 20 Q 136 42 142 92 Z" fill="#e2e8f0" {...ST} />
          <rect x="140" y="96" width="12" height="68" rx="6" transform="rotate(14 152 96)" fill="#c98d5b" {...ST} />
        </g>

        {/* Central brass pivot bolt */}
        <circle cx="152" cy="94" r="7" fill="#fbbf24" {...ST} />
        <circle cx="152" cy="94" r="2.5" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  shovel: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />

      {/* Mound of dark garden soil on right */}
      <path d="M 158 166 Q 204 126 250 166 Z" fill="#78350f" {...ST} />
      <path d="M 176 166 Q 206 142 234 166 Z" fill="#92400e" />

      {/* Round-point digging shovel with D-handle & steel scoop */}
      <g transform="rotate(-24 134 96)">
        {/* D-grip top handle */}
        <path d="M 118 16 L 150 16 L 146 36 L 122 36 Z" fill="#ef4444" {...ST} />
        <rect x="125" y="21" width="18" height="8" rx="3" fill="#f4f8fd" {...ST_THIN} />

        {/* Wooden shaft */}
        <rect x="130" y="36" width="8" height="68" fill="#b47b4c" {...ST} />

        {/* Curved pointed steel shovel scoop */}
        <path
          d="M 110 104 L 158 104 L 156 138 Q 154 156 134 166 Q 114 156 112 138 Z"
          fill="#cbd5e1"
          {...ST}
        />
        {/* Reinforced central socket spine */}
        <path d="M 130 100 L 138 100 L 136 132 L 132 132 Z" fill="#94a3b8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  sprinkler: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Lush green lawn strip */}
      <rect x="0" y="146" width="304" height="46" fill="#4ade80" />
      <line x1="0" y1="146" x2="304" y2="146" stroke="#16a34a" strokeWidth="2.5" />
      <GroundShadow cx={152} cy={154} rx={54} ry={6} opacity={0.14} />

      {/* Trailing garden hose feeding sprinkler */}
      <path d="M 0 158 Q 62 164 114 148" fill="none" stroke="#15803d" strokeWidth="7" strokeLinecap="round" />

      {/* Symmetrical arcs of sparkling water jets */}
      {[
        'M 146 132 Q 110 42 44 142',
        'M 149 132 Q 124 28 76 142',
        'M 152 132 Q 152 22 152 84',
        'M 155 132 Q 180 28 228 142',
        'M 158 132 Q 194 42 260 142',
      ].map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="2.6"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
      ))}

      {/* Animated falling water droplets */}
      <g className="vv-anim-rain">
        <circle cx="66" cy="96" r="3" fill="#38bdf8" />
        <circle cx="102" cy="76" r="3" fill="#0284c7" />
        <circle cx="204" cy="78" r="3" fill="#0284c7" />
        <circle cx="240" cy="98" r="3" fill="#38bdf8" />
      </g>

      {/* Lawn sprinkler base & brass spray bar */}
      <path d="M 114 148 L 190 148 L 180 136 L 124 136 Z" fill="#285bcc" {...ST} />
      <rect x="132" y="130" width="40" height="8" rx="4" fill="#fbbf24" {...ST} />
    </VocabSvgCanvas>
  ),

  'trim a hedge': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <rect x="0" y="156" width="304" height="36" fill="#bbf7d0" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#16a34a" strokeWidth="2.2" />

      {/* Dense green boxwood hedge: left half neatly squared, right half shaggy */}
      <path
        d="M 38 156 L 38 82 L 156 82 Q 166 58 184 74 Q 202 52 220 72 Q 242 56 256 78 Q 272 92 264 118 Q 272 138 262 156 Z"
        fill="#16a34a"
        {...ST}
      />
      {/* Crisp dashed horizontal trimming guide line */}
      <line x1="32" y1="82" x2="274" y2="82" stroke="#285bcc" strokeWidth="2" strokeDasharray="6 4" />

      {/* Hedge shears snipping along the top guide line + flying leaf clippings */}
      <g className="vv-box vv-anim-wave">
        <polygon points="148,80 198,74 196,82 148,84" fill="#e2e8f0" {...ST_THIN} />
        <polygon points="148,82 198,88 196,80 148,80" fill="#94a3b8" {...ST_THIN} />
        <line x1="148" y1="81" x2="112" y2="56" stroke="#b47b4c" strokeWidth="6" strokeLinecap="round" />
        <line x1="148" y1="83" x2="108" y2="74" stroke="#c98d5b" strokeWidth="6" strokeLinecap="round" />
        <circle cx="148" cy="82" r="4" fill="#fbbf24" {...ST_THIN} />

        {/* Flying clipped leaves */}
        <ellipse cx="196" cy="54" rx="6" ry="3" transform="rotate(-30 196 54)" fill="#4ade80" {...ST_THIN} />
        <ellipse cx="214" cy="60" rx="6" ry="3" transform="rotate(25 214 60)" fill="#22c55e" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  trowel: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />

      {/* Small terracotta pot + potting soil mound on left */}
      <polygon points="48,118 96,118 88,158 56,158" fill="#ea580c" {...ST} />
      <rect x="44" y="110" width="56" height="9" rx="3" fill="#f97316" {...ST} />
      <path d="M 88 158 Q 116 138 142 158 Z" fill="#78350f" {...ST} />

      {/* Handheld curved-scoop garden hand trowel */}
      <g transform="rotate(-30 176 96)">
        {/* Scooped pointed stainless-steel blade */}
        <path
          d="M 102 96 Q 126 74 166 78 L 166 114 Q 126 118 102 96 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <path d="M 114 96 Q 134 86 160 88" stroke="#94a3b8" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Curved steel neck tang */}
        <path d="M 166 96 L 186 96" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />

        {/* Short ergonomic wooden handle with brass ferrule & leather hang loop */}
        <rect x="184" y="89" width="8" height="14" rx="2" fill="#fbbf24" {...ST_THIN} />
        <path d="M 192 87 Q 222 82 246 89 A 8 8 0 0 1 246 103 Q 222 110 192 105 Z" fill="#b47b4c" {...ST} />
        <circle cx="240" cy="96" r="3" fill="#f4f8fd" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Painting, fitting, and home repairs (16 terms)
     ------------------------------------------------------------------------ */

  'home improvements': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />

      {/* Cutaway house silhouette undergoing bright DIY renovation */}
      <polygon points="56,78 152,24 248,78" fill="#ef4444" {...ST} />
      <rect x="70" y="78" width="164" height="86" rx="4" fill="#ffffff" {...ST} />

      {/* Freshly painted accent wall half */}
      <rect x="72" y="80" width="82" height="82" fill="#bae6fd" />
      <line x1="154" y1="80" x2="154" y2="162" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />

      {/* Newly mounted wooden wall shelf + potted plant */}
      <rect x="86" y="108" width="52" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
      <rect x="104" y="96" width="12" height="12" rx="2" fill="#ea580c" />
      <circle cx="110" cy="91" r="7" fill="#22c55e" />

      {/* Mini step ladder + red toolbox on right floor */}
      <line x1="176" y1="98" x2="164" y2="160" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="184" y1="98" x2="196" y2="160" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="171" y1="118" x2="188" y2="118" stroke="#1e2f47" strokeWidth="2" />
      <line x1="168" y1="138" x2="192" y2="138" stroke="#1e2f47" strokeWidth="2" />

      <rect x="200" y="140" width="26" height="18" rx="3" fill="#ef4444" {...ST_THIN} />
      <rect x="208" y="135" width="10" height="5" rx="2" fill="none" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Sparkling improvement stars */}
      <StarFourPoint cx={48} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={264} cy={112} r={6} fill="#38bdf8" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'change a lightbulb': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      {/* Ceiling bar + pendant socket */}
      <rect x="0" y="0" width="304" height="18" fill="#cbd5e1" />
      <line x1="0" y1="18" x2="304" y2="18" stroke="#64748b" strokeWidth="2.2" />
      <line x1="168" y1="18" x2="168" y2="40" stroke="#1e2f47" strokeWidth="4" />
      <rect x="154" y="40" width="28" height="22" rx="4" fill="#334155" {...ST} />

      {/* Left: Old dim grayed-out bulb removed with outward arrow */}
      <g opacity="0.72">
        <rect x="66" y="72" width="16" height="12" rx="2" fill="#94a3b8" {...ST_THIN} />
        <circle cx="74" cy="100" r="18" fill="#cbd5e1" {...ST_THIN} />
        <polyline points="68,104 72,94 76,102 80,96" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="2 2" />
        <DirectionArrow x1={116} y1={94} x2={98} y2={94} color="#64748b" width={2.6} head={6} />
      </g>

      {/* Right/Center: New glowing warm bulb screwing UP into ceiling socket */}
      <g clipPath={`url(#${uid}-frame)`}>
        <g className="vv-box vv-anim-float">
          <circle cx="168" cy="106" r="34" fill="#fef08a" opacity="0.45" />
          <rect x="159" y="70" width="18" height="14" rx="2" fill="#cbd5e1" {...ST} />
          <path d="M 159 84 C 142 92 142 126 168 126 C 194 126 194 92 177 84 Z" fill="#fde047" {...ST} />
          <path d="M 162 94 L 165 106 L 171 106 L 174 94" fill="none" stroke="#d97706" strokeWidth="2" />

          {/* Connected hand, wrist & sleeve reaching cleanly from bottom edge to twist bulb */}
          <rect x="150" y="166" width="36" height="40" rx="4" fill="#3b82f6" {...ST} />
          <rect x="156" y="148" width="24" height="22" rx="4" fill="#fbd3b4" {...ST} />
          <path
            d="M 148 112 C 143 114 143 128 148 138 C 152 148 158 154 168 154 C 178 154 184 148 188 138 C 193 128 193 114 188 112 C 184 110 181 118 180 124 C 174 128 162 128 156 124 C 155 118 152 110 148 112 Z"
            fill="#fbd3b4"
            {...ST}
          />
          <line x1="158" y1="130" x2="158" y2="144" stroke="#d99c72" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="178" y1="130" x2="178" y2="144" stroke="#d99c72" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      </g>

      <DirectionArrow x1={216} y1={108} x2={216} y2={72} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'fit a carpet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Room walls & wooden baseboard corner in perspective */}
      <polygon points="0,0 152,48 152,86 0,124" fill="#e2ecf8" />
      <polygon points="304,0 152,48 152,86 304,124" fill="#dbe6f4" />
      <polyline points="0,116 152,78 304,116" fill="none" stroke="#ffffff" strokeWidth="6" />
      <polyline points="0,124 152,86 304,124" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="152" y1="0" x2="152" y2="86" stroke="#cbd5e1" strokeWidth="2" />

      {/* Exposed bare wood floorboards on right */}
      <polygon points="152,86 304,124 304,192 0,192 0,124" fill="#e6be94" />
      <line x1="152" y1="86" x2="260" y2="192" stroke="#c89666" strokeWidth="1.6" />
      <line x1="196" y1="97" x2="304" y2="180" stroke="#c89666" strokeWidth="1.6" />

      {/* Plush teal wall-to-wall carpet being unrolled snugly across the floor */}
      <polygon points="18,120 152,86 218,103 108,184 18,162" fill="#0d9488" {...ST} />
      {/* Cylindrical carpet roll at front edge */}
      <polygon points="104,174 214,96 226,108 116,188" fill="#14b8a6" {...ST} />
      <ellipse cx="110" cy="181" rx="8" ry="11" transform="rotate(-35 110 181)" fill="#99f6e4" {...ST} />
      <circle cx="110" cy="181" r="3" fill="#0f766e" />

      {/* Unrolling direction arrow toward bare floor */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={188} y1={142} x2={236} y2={156} color="#ef4444" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'light bulb': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="65%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#facc15" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={174} rx={44} ry={7} />

      {/* Warm radiant outer rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 80px' }}>
        {[0, 40, 80, 140, 180, 220, 260, 320].map((deg) => {
          const a = ((deg - 90) * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={(152 + Math.cos(a) * 52).toFixed(1)}
              y1={(80 + Math.sin(a) * 52).toFixed(1)}
              x2={(152 + Math.cos(a) * 64).toFixed(1)}
              y2={(80 + Math.sin(a) * 64).toFixed(1)}
              stroke="#f59e0b"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )
        })}
      </g>

      {/* Pear-shaped glass globe */}
      <path
        d="M 152 34 C 114 34 102 74 124 104 C 132 114 134 122 136 130 L 168 130 C 170 122 172 114 180 104 C 202 74 190 34 152 34 Z"
        fill={`url(#${uid}-glow)`}
        {...ST}
      />
      {/* Specular glass reflection */}
      <path d="M 124 62 A 28 28 0 0 1 144 44" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

      {/* Glowing tungsten filament */}
      <path d="M 144 130 L 140 88 L 146 82 L 152 90 L 158 82 L 164 88 L 160 130" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Threaded metallic Edison screw base */}
      <rect x="136" y="130" width="32" height="24" rx="4" fill="#cbd5e1" {...ST} />
      <line x1="136" y1="138" x2="168" y2="136" stroke="#475569" strokeWidth="2" />
      <line x1="136" y1="145" x2="168" y2="143" stroke="#475569" strokeWidth="2" />
      <polygon points="142,154 162,154 157,162 147,162" fill="#1e2f47" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'make curtains': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={7} />

      {/* Left: Compact home sewing machine stitching curtain fabric */}
      <rect x="28" y="138" width="96" height="12" rx="4" fill="#ffffff" {...ST} />
      <path d="M 96 138 L 96 86 L 44 86 L 44 110 L 58 110 L 58 98 L 80 98 L 80 138 Z" fill="#ffffff" {...ST} />
      <circle cx="102" cy="98" r="9" fill="#cbd5e1" {...ST_THIN} />
      {/* Sewing needle */}
      <g className="vv-box vv-anim-shiver">
        <line x1="51" y1="110" x2="51" y2="128" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Flowing coral pleated curtain fabric with metal grommet rings */}
      <path
        d="M 42 128 Q 92 128 134 156 L 172 156 Q 134 118 68 118 Z"
        fill="#fb7185"
        {...ST}
      />

      {/* Right: Window with curtain rod & newly hung pleated curtain panel */}
      <rect x="176" y="38" width="94" height="104" rx="4" fill="#bae6fd" {...ST} />
      <line x1="223" y1="38" x2="223" y2="142" {...ST_THIN} />
      <line x1="176" y1="90" x2="270" y2="90" {...ST_THIN} />
      {/* Curtain rod */}
      <line x1="164" y1="30" x2="282" y2="30" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="164" cy="30" r="4.5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="282" cy="30" r="4.5" fill="#fbbf24" {...ST_THIN} />

      {/* Finished pleated curtain panel on window */}
      <path
        d="M 174 30 L 218 30 L 214 152 Q 204 146 196 152 Q 186 146 174 152 Z"
        fill="#f43f5e"
        {...ST}
      />
      {[180, 194, 208].map((rx) => (
        <circle key={rx} cx={rx} cy="30" r="4" fill="#e2e8f0" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  paint: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={76} ry={9} opacity={0.14} />

      {/* Cylindrical metal paint can */}
      <path d="M 96 58 L 96 150 A 52 14 0 0 0 200 150 L 200 58 Z" fill="#e2e8f0" {...ST} />
      {/* Color label band */}
      <path d="M 96 86 L 96 132 A 52 14 0 0 0 200 132 L 200 86 A 52 14 0 0 1 96 86 Z" fill="#ffffff" {...ST_THIN} />
      <rect x="116" y="100" width="20" height="18" rx="3" fill="#285bcc" />
      <rect x="140" y="100" width="20" height="18" rx="3" fill="#38bdf8" />
      <rect x="164" y="100" width="16" height="18" rx="3" fill="#fbbf24" />

      {/* Wire bail handle */}
      <path d="M 94 74 C 74 116 222 116 202 74" fill="none" stroke="#64748b" strokeWidth="2.8" />

      {/* Open top rim filled with glossy cobalt-blue liquid paint */}
      <ellipse cx="148" cy="58" rx="52" ry="14" fill="#cbd5e1" {...ST} />
      <ellipse cx="148" cy="59" rx="44" ry="10" fill="#2563eb" {...ST_THIN} />
      <path d="M 118 57 Q 148 52 176 57" stroke="#93c5fd" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Thick glossy paint run + falling paint drop down the front of the can */}
      <path
        d="M 122 68 L 122 104 A 5 5 0 0 0 132 104 L 132 82 L 138 92 A 4 4 0 0 0 146 92 L 146 71 Z"
        fill="#2563eb"
        stroke="#1e3a8a"
        strokeWidth="1.6"
      />
      <circle cx="127" cy="118" r="4.5" fill="#2563eb" className="vv-box vv-anim-drip" />

      {/* Pried-off metal lid leaning against can */}
      <ellipse cx="222" cy="138" rx="14" ry="26" transform="rotate(18 222 138)" fill="#cbd5e1" {...ST} />
    </VocabSvgCanvas>
  ),

  'paint a room': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Interior room wall, baseboard, and drop cloth on floor */}
      <rect x="24" y="18" width="256" height="128" fill="#fef8ec" {...ST} />
      {/* Already-painted fresh teal-blue interior wall section */}
      <rect x="26" y="20" width="138" height="124" fill="#38bdf8" />
      {/* Wet vertical roller stripe being painted */}
      <rect x="158" y="34" width="38" height="110" fill="#38bdf8" />

      {/* Interior framed window on left wall confirming indoor room context */}
      <rect x="46" y="42" width="54" height="62" rx="3" fill="#f0f9ff" {...ST} />
      <line x1="73" y1="42" x2="73" y2="104" {...ST_THIN} />
      <line x1="46" y1="73" x2="100" y2="73" {...ST_THIN} />

      {/* White baseboard & floor canvas drop cloth */}
      <rect x="24" y="138" width="256" height="8" fill="#ffffff" {...ST_THIN} />
      <polygon points="24,146 280,146 292,176 12,176" fill="#e2e8f0" {...ST_THIN} />

      {/* Paint roller on extension pole gliding UP the interior wall */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="158" y="34" width="38" height="14" rx="6" fill="#0284c7" {...ST} />
        <path d="M 196 41 L 204 41 L 204 56 L 177 62 L 177 72" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinejoin="round" />
        <rect x="173" y="72" width="8" height="22" rx="3" fill="#ef4444" {...ST_THIN} />
        <line x1="177" y1="94" x2="177" y2="168" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'paint the house': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={46} cy={36} r={13} rayLen={5} />
      <rect x="0" y="154" width="304" height="38" fill="#86efac" />
      <line x1="0" y1="154" x2="304" y2="154" stroke="#16a34a" strokeWidth="2.2" />

      {/* Exterior pitched-roof house: left half freshly painted warm coral, right half weathered cream */}
      <rect x="78" y="76" width="148" height="78" fill="#fef8ec" {...ST} />
      <rect x="79" y="77" width="84" height="76" fill="#fb7185" />
      {/* Exterior clapboard siding lines */}
      {[92, 108, 124, 140].map((sy) => (
        <line key={sy} x1="78" y1={sy} x2="226" y2={sy} stroke="#1e2f47" strokeWidth="1.2" opacity="0.3" />
      ))}

      {/* Pitched roof & front door */}
      <polygon points="66,80 152,28 238,80" fill="#334155" {...ST} />
      <rect x="104" y="112" width="26" height="42" rx="2" fill="#ffffff" {...ST} />
      <rect x="180" y="94" width="28" height="26" rx="2" fill="#bae6fd" {...ST_THIN} />

      {/* Tall exterior ladder leaning against house wall + hanging paint bucket */}
      <line x1="172" y1="68" x2="198" y2="164" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <line x1="172" y1="68" x2="198" y2="164" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      {[86, 104, 122, 140].map((ry, i) => (
        <line key={ry} x1={174 + i * 5} y1={ry} x2={184 + i * 5} y2={ry} stroke="#1e2f47" strokeWidth="2.5" />
      ))}

      {/* Swinging exterior paintbrush painting clapboards */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '166px 96px' }}>
        <rect x="152" y="88" width="16" height="12" rx="2" fill="#f43f5e" {...ST_THIN} />
        <rect x="168" y="91" width="18" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  paintbrush: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />

      {/* Smooth curved stroke of wet coral-orange paint across canvas */}
      <path
        d="M 48 134 Q 98 112 146 132"
        fill="none"
        stroke="#f97316"
        strokeWidth="24"
        strokeLinecap="round"
      />
      <path d="M 54 130 Q 98 110 138 128" fill="none" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" />

      {/* Classic decorator's flat paintbrush at 35-degree angle */}
      <g transform="rotate(-35 168 92)">
        {/* Dense bristles dipped in wet orange paint */}
        <polygon points="98,74 136,76 136,108 98,110" fill="#fde68a" {...ST} />
        <path d="M 98 74 L 116 75 Q 112 84 118 92 Q 110 100 116 109 L 98 110 Z" fill="#f97316" {...ST_THIN} />
        <line x1="104" y1="82" x2="132" y2="82" stroke="#b45309" strokeWidth="1.3" />
        <line x1="104" y1="92" x2="132" y2="92" stroke="#b45309" strokeWidth="1.3" />
        <line x1="104" y1="102" x2="132" y2="102" stroke="#b45309" strokeWidth="1.3" />

        {/* Brushed stainless-steel ferrule with rivets */}
        <rect x="136" y="75" width="22" height="34" rx="2" fill="#cbd5e1" {...ST} />
        <circle cx="144" cy="83" r="2" fill="#64748b" />
        <circle cx="144" cy="92" r="2" fill="#64748b" />
        <circle cx="144" cy="101" r="2" fill="#64748b" />

        {/* Beaver-tail wooden handle */}
        <path
          d="M 158 76 Q 178 84 198 84 Q 232 82 252 88 A 7 7 0 0 1 252 96 Q 232 102 198 100 Q 178 100 158 108 Z"
          fill="#b47b4c"
          {...ST}
        />
        <circle cx="244" cy="92" r="3" fill="#f4f8fd" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'plaster the walls': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Exposed red brick wall background */}
      <rect x="34" y="24" width="236" height="140" rx="6" fill="#dc2626" {...ST} />
      {[48, 72, 96, 120, 144].map((by, row) => (
        <g key={by}>
          <line x1="34" y1={by} x2="270" y2={by} stroke="#fed7aa" strokeWidth="3" />
          {[74, 122, 170, 218].map((bx) => {
            const x = bx + (row % 2 === 0 ? 0 : 24)
            return x < 268 ? <line key={bx} x1={x} y1={by - 24} x2={x} y2={by} stroke="#fed7aa" strokeWidth="3" /> : null
          })}
        </g>
      ))}

      {/* Smooth creamy wet plaster coat spreading across the bricks */}
      <path
        d="M 36 26 L 176 26 Q 198 62 184 98 Q 204 132 172 162 L 36 162 Z"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="2.2"
      />
      <path d="M 56 64 A 42 42 0 0 1 124 58" fill="none" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 68 124 A 46 46 0 0 1 138 118" fill="none" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />

      {/* Rectangular steel plastering float / trowel smoothing the edge */}
      <g className="vv-box vv-anim-wave">
        <polygon points="164,58 202,68 194,132 156,122" fill="#cbd5e1" {...ST} />
        <rect x="178" y="80" width="12" height="32" rx="4" fill="#ea580c" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'put up shelves': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Interior room wall */}
      <rect x="28" y="20" width="248" height="148" rx="10" fill="#eaf3ff" stroke="#cbd5e1" strokeWidth="2" />

      {/* Lower shelf already mounted with books */}
      <path d="M 88 124 L 88 148 M 88 124 L 106 124 M 88 138 L 100 124" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 216 124 L 216 148 M 216 124 L 198 124 M 216 138 L 204 124" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="66" y="116" width="172" height="9" rx="2" fill="#b47b4c" {...ST} />
      <rect x="82" y="92" width="10" height="24" rx="1.5" fill="#285bcc" {...ST_THIN} />
      <rect x="93" y="96" width="10" height="20" rx="1.5" fill="#ef4444" {...ST_THIN} />
      <rect x="105" y="94" width="9" height="22" rx="1.5" fill="#fbbf24" {...ST_THIN} />

      {/* Upper wall L-brackets screwed in, with new wooden shelf board descending onto them */}
      <path d="M 88 68 L 88 92 M 88 68 L 106 68 M 88 82 L 100 68" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 216 68 L 216 92 M 216 68 L 198 68 M 216 82 L 204 68" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="88" cy="86" r="2" fill="#1e2f47" />
      <circle cx="216" cy="86" r="2" fill="#1e2f47" />

      <g className="vv-box vv-anim-float">
        <rect x="66" y="48" width="172" height="9" rx="2" fill="#deb383" {...ST} />
        {/* Small spirit level sitting atop the new shelf */}
        <rect x="132" y="40" width="40" height="8" rx="2" fill="#fbbf24" {...ST_THIN} />
        <rect x="146" y="42" width="12" height="4" rx="2" fill="#a3e635" />
      </g>
      <DirectionArrow x1={52} y1={46} x2={52} y2={66} color="#285bcc" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'roller (paint)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />

      {/* Angled ribbed paint tray with pool of coral-red paint */}
      <polygon points="48,118 228,118 248,158 68,158" fill="#cbd5e1" {...ST} />
      <polygon points="60,124 146,124 156,150 72,150" fill="#ef4444" {...ST_THIN} />
      {[160, 174, 188, 202, 216].map((rx) => (
        <line key={rx} x1={rx} y1="126" x2={rx + 10} y2="148" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      ))}

      {/* Close-up paint roller rolling across the ribbed tray */}
      <g className="vv-box vv-anim-wave">
        {/* Fluffy cylindrical roller sleeve half-coated in red paint */}
        <rect x="118" y="64" width="84" height="30" rx="12" fill="#fef3c7" {...ST} />
        <path d="M 118 79 L 202 79 L 202 82 A 12 12 0 0 1 190 94 L 130 94 A 12 12 0 0 1 118 82 Z" fill="#ef4444" {...ST_THIN} />

        {/* Bent chrome wire frame + ergonomic handle */}
        <path
          d="M 202 79 L 218 79 L 218 102 L 160 110 L 160 122"
          fill="none"
          stroke="#475569"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="152" y="120" width="16" height="44" rx="6" fill="#285bcc" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  shape: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={106} ry={8} />

      {/* Transformation from rough square wood block on left -> smooth sculpted curved form on right */}
      {/* Left: Rough angular wooden block with dotted target curve outline */}
      <rect x="40" y="76" width="70" height="76" rx="3" fill="#e6be94" {...ST} />
      <path
        d="M 56 152 C 44 126 68 112 60 94 C 54 82 96 82 90 94 C 82 112 106 126 94 152"
        fill="none"
        stroke="#285bcc"
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />

      {/* Transformation arrow */}
      <DirectionArrow x1={124} y1={114} x2={156} y2={114} color="#285bcc" width={3.2} head={8} />

      {/* Right: Smoothly shaped contoured wooden piece + woodworking chisel shaping its curve */}
      <path
        d="M 182 152 C 166 126 194 112 184 92 C 176 76 232 76 224 92 C 214 112 242 126 226 152 Z"
        fill="#deb383"
        {...ST}
      />
      <path d="M 192 90 Q 204 114 190 144" stroke="#fef3c7" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />

      {/* Chisel gently shaping top contour */}
      <g className="vv-box vv-anim-wave">
        <g transform="rotate(-32 238 62)">
          <polygon points="196,58 226,54 226,68 196,64" fill="#cbd5e1" {...ST} />
          <rect x="226" y="53" width="42" height="16" rx="6" fill="#ea580c" {...ST} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'tile the bathroom': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Bathroom wall mortar backing with combed adhesive ridges on right */}
      <rect x="30" y="20" width="244" height="128" rx="6" fill="#e2e8f0" {...ST} />
      {[36, 48, 60, 72, 84, 96].map((gy) => (
        <line key={gy} x1="176" y1={gy} x2="262" y2={gy} stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 3" />
      ))}

      {/* Crisp grid of glossy aqua ceramic bathroom tiles with white grout */}
      {[
        [36, 26], [82, 26], [128, 26],
        [36, 66], [82, 66], [128, 66],
        [36, 106], [82, 106], [128, 106], [174, 106], [220, 106],
      ].map(([tx, ty], i) => (
        <g key={i}>
          <rect x={tx} y={ty} width="42" height="36" rx="3" fill="#38bdf8" {...ST_THIN} />
          <line x1={tx + 6} y1={ty + 6} x2={tx + 22} y2={ty + 6} stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* White porcelain bathtub rim + chrome faucet at bottom confirming bathroom context */}
      <rect x="24" y="146" width="256" height="28" rx="8" fill="#ffffff" {...ST} />
      <path d="M 74 146 L 74 130 A 8 8 0 0 1 90 130 L 90 138" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      {/* Fresh square tile being pressed into place on the adhesive wall */}
      <g className="vv-box vv-anim-float">
        <rect x="182" y="54" width="42" height="36" rx="3" fill="#0ea5e9" {...ST} />
        <line x1="188" y1="60" x2="206" y2="60" stroke="#e0f2fe" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={248} y1={72} x2={230} y2={72} color="#ef4444" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'unblock the sink': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} />

      {/* White porcelain sink basin + chrome faucet */}
      <path d="M 88 98 L 88 76 A 14 14 0 0 1 116 76 L 116 88" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      <path d="M 56 102 L 248 102 L 232 146 Q 226 158 206 158 L 98 158 Q 78 158 72 146 Z" fill="#ffffff" {...ST} />
      {/* Standing water inside sink basin */}
      <path d="M 72 118 Q 112 112 152 118 T 232 118 L 226 146 L 78 146 Z" fill="#bae6fd" />
      <rect x="142" y="158" width="20" height="26" fill="#cbd5e1" {...ST} />

      {/* Classic red rubber cup plunger pumping up and down over the sink drain */}
      <g className="vv-box vv-anim-bounce">
        <rect x="148" y="24" width="8" height="74" rx="4" fill="#b47b4c" {...ST} />
        <path d="M 122 126 A 30 28 0 0 1 182 126 Z" fill="#ef4444" {...ST} />
        <rect x="118" y="124" width="68" height="7" rx="3.5" fill="#dc2626" {...ST} />
      </g>

      {/* Rising air bubbles as blockage breaks loose */}
      <circle cx="112" cy="132" r="3.5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-steam" />
      <circle cx="194" cy="130" r="4" fill="#ffffff" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'unclog the sink': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Upper stainless sink bowl + faucet */}
      <path d="M 68 52 L 236 52 L 224 84 L 80 84 Z" fill="#e2e8f0" {...ST} />
      <rect x="58" y="46" width="188" height="7" rx="3" fill="#cbd5e1" {...ST} />
      <path d="M 188 46 L 188 26 A 12 12 0 0 0 164 26 L 164 36" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      {/* Cutaway under-sink P-trap / U-bend pipe showing debris cleared & clean blue water rushing through */}
      <path
        d="M 152 84 L 152 134 A 24 24 0 0 0 200 134 L 200 116 A 16 16 0 0 1 232 116 L 268 116"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="24"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M 152 84 L 152 134 A 24 24 0 0 0 200 134 L 200 116 A 16 16 0 0 1 232 116 L 268 116"
        fill="none"
        stroke="#f8fafc"
        strokeWidth="18"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      {/* Clean blue water stream flowing freely through U-bend */}
      <path
        d="M 152 86 L 152 134 A 24 24 0 0 0 200 134 L 200 116 A 16 16 0 0 1 232 116 L 264 116"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="9"
        strokeDasharray="10 6"
        strokeLinecap="round"
      />

      {/* Flexible plumber's drain snake coil pushing past the U-bend */}
      <path
        d="M 118 32 Q 152 52 152 134 A 24 24 0 0 0 198 138"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="114" cy="30" r="10" fill="#ef4444" {...ST} />

      {/* Flow indicator arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={232} y1={144} x2={272} y2={144} color="#285bcc" width={3} head={7} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
