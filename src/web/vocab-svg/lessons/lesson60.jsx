import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 60: Sports (67 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   Zero alphabetic text leaks, scoped gradient IDs, cohesive Artico palette.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Team and ball sports (15 terms)
     ------------------------------------------------------------------------ */

  'football / American football': (uid) => (
    <VocabSvgCanvas bg="#eff7f1">
      <defs>
        <linearGradient id={`${uid}-leather`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b4532a" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
      </defs>
      {/* Green turf field with yard lines */}
      <path d="M 0 128 L 304 128 L 304 192 L 0 192 Z" fill="#22a055" />
      <path d="M 0 128 L 304 128" stroke="#15803d" strokeWidth="2.2" />
      {[48, 102, 156, 210, 264].map((x, i) => (
        <line
          key={i}
          x1={x}
          y1="128"
          x2={x + (x - 152) * 0.35}
          y2="192"
          stroke="#dcfce7"
          strokeWidth="2.2"
          opacity="0.8"
        />
      ))}
      {/* Yellow H-shaped American football goalpost in background */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M 244 128 L 244 94" stroke="#d97706" strokeWidth="5" />
        <path d="M 244 128 L 244 94" stroke="#fbbf24" strokeWidth="3" />
        <path d="M 220 94 L 268 94" stroke="#1e2f47" strokeWidth="5.2" />
        <path d="M 220 38 L 220 94 M 268 38 L 268 94" stroke="#1e2f47" strokeWidth="5.2" />
        <path d="M 220 94 L 268 94 M 220 38 L 220 94 M 268 38 L 268 94" stroke="#fbbf24" strokeWidth="3.2" />
      </g>
      {/* Spiral pass trajectory */}
      <path
        d="M 30 124 Q 82 68 132 88"
        stroke="#3b82f6"
        strokeWidth="2.4"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <GroundShadow cx={128} cy={156} rx={52} ry={8} opacity={0.14} />
      {/* Prolate pointed American football with white end stripes & laces */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-22 128 92)">
          <path
            d="M 66 92 Q 128 44 190 92 Q 128 140 66 92 Z"
            fill={`url(#${uid}-leather)`}
            stroke="#1e2f47"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* White end stripes */}
          <path d="M 86 78 Q 92 92 86 106" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
          <path d="M 170 78 Q 164 92 170 106" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
          {/* Longitudinal seam & 6 cross laces */}
          <line x1="94" y1="84" x2="162" y2="84" stroke="#1e2f47" strokeWidth="2" />
          <line x1="106" y1="84" x2="150" y2="84" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          {[110, 117, 124, 131, 138, 145].map((lx) => (
            <line
              key={lx}
              x1={lx}
              y1="78"
              x2={lx}
              y2="90"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
          {/* Specular leather highlight */}
          <path d="M 98 69 Q 128 58 154 68" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  badminton: () => (
    <VocabSvgCanvas bg="#f3f8fe">
      {/* Court floor & high badminton net */}
      <rect x="0" y="150" width="304" height="42" fill="#dbeafe" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#93c5fd" strokeWidth="2" />
      {/* Net post & mesh on right-center */}
      <line x1="176" y1="86" x2="176" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="176" y="88" width="102" height="36" fill="#e2e8f0" opacity="0.55" stroke="#475569" strokeWidth="1.6" />
      {[192, 208, 224, 240, 256, 272].map((nx) => (
        <line key={nx} x1={nx} y1="88" x2={nx} y2="124" stroke="#94a3b8" strokeWidth="1.2" />
      ))}
      <line x1="176" y1="100" x2="278" y2="100" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="176" y1="112" x2="278" y2="112" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="175" y="86" width="104" height="5" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* High shuttlecock arc */}
      <path
        d="M 118 72 Q 168 20 218 58"
        stroke="#60a5fa"
        strokeWidth="2.2"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />

      {/* Slim-shaft isometric badminton racket swinging */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '64px 158px' }}>
        <g transform="rotate(-32 92 108)">
          {/* String grid */}
          <ellipse cx="92" cy="68" rx="25" ry="32" fill="#ffffff" fillOpacity="0.65" />
          {[-14, -7, 0, 7, 14].map((dx) => (
            <line key={dx} x1={92 + dx} y1="39" x2={92 + dx} y2="97" stroke="#94a3b8" strokeWidth="1.1" />
          ))}
          {[-20, -10, 0, 10, 20].map((dy) => (
            <line key={dy} x1="69" y1={68 + dy} x2="115" y2={68 + dy} stroke="#94a3b8" strokeWidth="1.1" />
          ))}
          {/* Frame, slim shaft, grip */}
          <ellipse cx="92" cy="68" rx="25" ry="32" fill="none" stroke="#2563eb" strokeWidth="4.2" />
          <ellipse cx="92" cy="68" rx="25" ry="32" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1="92" y1="100" x2="92" y2="140" stroke="#1e2f47" strokeWidth="3" />
          <path d="M 88 138 L 96 138 L 95 168 L 89 168 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <line x1="89" y1="146" x2="95" y2="148" stroke="#60a5fa" strokeWidth="1.6" />
          <line x1="89" y1="156" x2="95" y2="158" stroke="#60a5fa" strokeWidth="1.6" />
        </g>
      </g>

      {/* Feathered shuttlecock flying over net */}
      <g className="vv-box vv-anim-bounce">
        <g transform="translate(216 58) rotate(38)">
          {/* Conical feathered skirt */}
          <path
            d="M -9 -2 L -22 -32 L -11 -30 L -4 -34 L 4 -34 L 11 -30 L 22 -32 L 9 -2 Z"
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="-5" y1="-3" x2="-13" y2="-30" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="0" y1="-3" x2="0" y2="-33" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="5" y1="-3" x2="13" y2="-30" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Red band & rounded cork nose */}
          <rect x="-9" y="-4" width="18" height="4.5" rx="1.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
          <path d="M -9 0.5 A 9 9.5 0 0 0 9 0.5 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.1" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  baseball: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-bat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3c68f" />
          <stop offset="55%" stopColor="#d4944e" />
          <stop offset="100%" stopColor="#9c6025" />
        </linearGradient>
      </defs>
      {/* Green outfield & clay diamond dirt with white home plate */}
      <path d="M 0 134 Q 152 114 304 134 L 304 192 L 0 192 Z" fill="#22a055" />
      <path d="M 46 192 Q 152 134 258 192 Z" fill="#c88a55" />
      <polygon
        points="134,160 170,160 170,172 152,183 134,172"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Turned ash-wood baseball bat swinging */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '68px 144px' }}>
        <path
          d="M 62 146 L 166 42 C 174 34 186 46 178 54 L 70 152 Z"
          fill={`url(#${uid}-bat)`}
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Grip tape & pommel knob */}
        <path d="M 64 144 L 92 116 L 98 122 L 70 150 Z" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="63" cy="149" r="6" fill="#b47534" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Crack impact star */}
      <StarFourPoint cx={166} cy={58} r={10} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Stitched white leather baseball flying */}
      <g className="vv-box vv-anim-float">
        <path d="M 174 68 Q 192 62 204 64" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="222" cy="68" r="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 204 88 A 24 24 0 0 0 242 52" stroke="#e2e8f0" strokeWidth="5" fill="none" opacity="0.6" />
        {/* Two curved red seams + stitches */}
        <path d="M 204 49 Q 218 68 204 87" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        <path d="M 240 49 Q 226 68 240 87" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        {[54, 61, 68, 75, 82].map((sy, idx) => (
          <g key={idx} stroke="#ef4444" strokeWidth="1.7" strokeLinecap="round">
            <line x1="206" y1={sy - 2} x2="213" y2={sy} />
            <line x1="238" y1={sy - 2} x2="231" y2={sy} />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  basketball: (uid) => (
    <VocabSvgCanvas bg="#f4f7fc">
      <defs>
        <radialGradient id={`${uid}-bball`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="65%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
      </defs>
      {/* Backboard & pole support */}
      <rect x="242" y="54" width="12" height="126" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="136" y="22" width="122" height="78" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="142" y="28" width="110" height="66" rx="4" fill="#eff6ff" opacity="0.65" />
      {/* Shooter's target square */}
      <rect x="174" y="54" width="46" height="34" fill="none" stroke="#ef4444" strokeWidth="3" />

      {/* Net diamond cords & steel rim */}
      <path
        d="M 164 90 L 173 136 L 221 136 L 230 90"
        fill="#ffffff"
        fillOpacity="0.45"
        stroke="#cbd5e1"
        strokeWidth="1.8"
      />
      {[170, 182, 194, 206, 218].map((nx) => (
        <g key={nx} stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round">
          <line x1={nx} y1="92" x2={nx + 8} y2="135" />
          <line x1={nx + 10} y1="92" x2={nx + 2} y2="135" />
        </g>
      ))}
      <rect x="191" y="86" width="12" height="7" fill="#dc2626" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="160" y="87" width="72" height="6.5" rx="3.2" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Arcing shot trajectory */}
      <path
        d="M 52 118 Q 108 16 184 68"
        stroke="#f97316"
        strokeWidth="2.4"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />

      {/* Ribbed orange basketball dropping toward hoop */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="96" cy="76" r="28" fill={`url(#${uid}-bball)`} stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 68 76 L 124 76" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 96 48 L 96 104" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 75 57 Q 92 76 75 95" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 117 57 Q 100 76 117 95" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 80 58 A 20 20 0 0 1 106 54" stroke="#ffedd5" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  bowling: (uid) => (
    <VocabSvgCanvas bg="#f7f5f0">
      <defs>
        <radialGradient id={`${uid}-bball3`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
      </defs>
      {/* Polished maple bowling lane in perspective */}
      <polygon points="18,176 92,98 256,98 292,176" fill="#f3d5a5" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {[124, 156, 188, 220].map((lx, i) => (
        <line key={i} x1={lx} y1="98" x2={46 + i * 62} y2="176" stroke="#d9a96c" strokeWidth="1.5" />
      ))}

      {/* Standing bowling pins */}
      {[
        [198, 52],
        [232, 52],
        [215, 56],
      ].map(([px, py], idx) => (
        <g key={idx}>
          <path
            d={`M ${px - 6} ${py + 52} C ${px - 13} ${py + 42} ${px - 12} ${py + 26} ${px - 5} ${py + 18} C ${px - 4} ${py + 12} ${px - 7} ${py} ${px} ${py} C ${px + 7} ${py} ${px + 4} ${py + 12} ${px + 5} ${py + 18} C ${px + 12} ${py + 26} ${px + 13} ${py + 42} ${px + 6} ${py + 52} Z`}
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <line x1={px - 5} y1={py + 15} x2={px + 5} y2={py + 15} stroke="#ef4444" strokeWidth="2.6" />
          <line x1={px - 5.5} y1={py + 20} x2={px + 5.5} y2={py + 20} stroke="#ef4444" strokeWidth="2.2" />
        </g>
      ))}

      {/* Flying struck pin */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '256px 84px' }}>
        <g transform="translate(256 44) rotate(28)">
          <path
            d="M -6 50 C -12 40 -11 25 -5 17 C -4 11 -7 0 0 0 C 7 0 4 11 5 17 C 11 25 12 40 6 50 Z"
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <line x1="-5" y1="15" x2="5" y2="15" stroke="#ef4444" strokeWidth="2.5" />
          <line x1="-5" y1="20" x2="5" y2="20" stroke="#ef4444" strokeWidth="2.1" />
        </g>
      </g>
      <StarFourPoint cx={180} cy={78} r={9} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Rolling 3-hole bowling ball */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="42" y1="138" x2="72" y2="138" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="50" y1="148" x2="76" y2="148" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <GroundShadow cx={112} cy={156} rx={30} ry={6} opacity={0.18} />
        <circle cx="112" cy="128" r="28" fill={`url(#${uid}-bball3)`} stroke="#1e2f47" strokeWidth="2.6" />
        <circle cx="122" cy="114" r="3.6" fill="#0f172a" />
        <circle cx="130" cy="121" r="3.6" fill="#0f172a" />
        <circle cx="119" cy="125" r="4" fill="#0f172a" />
        <path d="M 94 110 A 20 20 0 0 1 114 104" stroke="#dbeafe" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
      </g>
    </VocabSvgCanvas>
  ),

  cricket: () => (
    <VocabSvgCanvas bg="#f1f9f2">
      {/* Green oval field & tan cricket pitch */}
      <rect x="0" y="132" width="304" height="60" fill="#22a055" />
      <polygon points="36,192 78,132 246,132 276,192" fill="#e5c494" stroke="#b8925a" strokeWidth="1.8" />
      <line x1="184" y1="148" x2="262" y2="148" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />

      {/* Three wooden stumps + bails (one popping up!) */}
      {[208, 224, 240].map((sx) => (
        <rect
          key={sx}
          x={sx - 3.5}
          y="68"
          width="7"
          height="80"
          rx="2.5"
          fill="#eab676"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
      ))}
      <rect x="206" y="63" width="17" height="5" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
      <g className="vv-box vv-anim-bounce">
        <rect
          x="225"
          y="53"
          width="17"
          height="5"
          rx="2"
          transform="rotate(24 233 55)"
          fill="#d97706"
          stroke="#1e2f47"
          strokeWidth="1.8"
        />
      </g>

      {/* Flat-bladed English willow cricket bat swinging */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '66px 42px' }}>
        <g transform="rotate(-26 96 96)">
          {/* Cane grip handle */}
          <rect x="91" y="28" width="10" height="40" rx="4" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="91" y1="38" x2="101" y2="38" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="91" y1="48" x2="101" y2="48" stroke="#ffffff" strokeWidth="1.8" />
          {/* Wide rectangular willow blade */}
          <path
            d="M 80 68 L 91 64 L 101 64 L 112 68 L 112 146 Q 96 152 80 146 Z"
            fill="#f3cba0"
            stroke="#1e2f47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="96" y1="68" x2="96" y2="144" stroke="#c88d48" strokeWidth="2.2" />
        </g>
      </g>

      {/* Crimson seamed cricket ball bouncing off pitch */}
      <path d="M 128 118 L 160 148 L 204 94" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 4" fill="none" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="164" cy="112" r="15" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 151 105 Q 164 116 177 105" fill="none" stroke="#fef2f2" strokeWidth="2" strokeDasharray="2.5 2" />
        <circle cx="159" cy="105" r="3" fill="#fca5a5" opacity="0.6" />
      </g>
    </VocabSvgCanvas>
  ),

  hockey: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Green astro-turf pitch for field hockey */}
      <rect x="0" y="122" width="304" height="70" fill="#16a34a" />
      <path d="M 148 122 Q 190 156 286 164" fill="none" stroke="#dcfce7" strokeWidth="2.6" />
      {/* Field hockey goal cage in upper right */}
      <g stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="218" y="68" width="64" height="54" fill="#ffffff" fillOpacity="0.65" />
        <rect x="218" y="110" width="64" height="12" fill="#1e3a8a" />
        {[232, 246, 260, 274].map((gx) => (
          <line key={gx} x1={gx} y1="68" x2={gx} y2="110" stroke="#94a3b8" strokeWidth="1.3" />
        ))}
      </g>

      {/* J-hook curved field hockey stick */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '86px 40px' }}>
        <path
          d="M 76 34 L 118 140 C 122 151 136 154 143 144 C 148 136 142 127 135 130 C 131 132 130 137 126 135 L 86 30 Z"
          fill="#0d9488"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 76 34 L 92 74 L 101 70 L 86 30 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <line x1="104" y1="104" x2="113" y2="100" stroke="#fbbf24" strokeWidth="3.5" />
      </g>

      {/* Dimpled white spherical field hockey ball rolling across grass */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="138" y1="148" x2="156" y2="148" stroke="#bbf7d0" strokeWidth="2.5" strokeLinecap="round" />
        <GroundShadow cx={174} cy={156} rx={15} ry={4.5} opacity={0.22} />
        <circle cx="174" cy="143" r="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="170" cy="139" r="1.5" fill="#94a3b8" />
        <circle cx="177" cy="138" r="1.5" fill="#94a3b8" />
        <circle cx="174" cy="145" r="1.5" fill="#94a3b8" />
        <circle cx="180" cy="145" r="1.5" fill="#94a3b8" />
      </g>
    </VocabSvgCanvas>
  ),

  'ice hockey': () => (
    <VocabSvgCanvas bg="#eef7ff">
      {/* Shimmering ice rink surface, red goal line & blue goal crease */}
      <rect x="0" y="106" width="304" height="86" fill="#dbeafe" />
      <polygon points="36,106 82,106 28,192 0,192" fill="#ffffff" opacity="0.55" />
      <polygon points="148,106 184,106 124,192 88,192" fill="#ffffff" opacity="0.45" />
      <line x1="0" y1="122" x2="304" y2="122" stroke="#ef4444" strokeWidth="2.8" opacity="0.75" />
      <path d="M 206 122 A 34 22 0 0 0 274 122 Z" fill="#93c5fd" opacity="0.6" stroke="#2563eb" strokeWidth="2" />

      {/* Red tubular ice hockey goal net */}
      <path
        d="M 216 120 L 216 68 L 274 68 L 274 120"
        fill="#ffffff"
        fillOpacity="0.65"
        stroke="#dc2626"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[230, 245, 260].map((nx) => (
        <line key={nx} x1={nx} y1="70" x2={nx} y2="120" stroke="#94a3b8" strokeWidth="1.3" />
      ))}
      <line x1="218" y1="86" x2="272" y2="86" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="218" y1="104" x2="272" y2="104" stroke="#94a3b8" strokeWidth="1.3" />

      {/* Flat L-bladed ice hockey stick slapping */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '64px 30px' }}>
        <path
          d="M 56 26 L 98 144 L 146 144 C 151 144 152 132 145 132 L 106 132 L 66 22 Z"
          fill="#f59e0b"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Black blade tape */}
        <rect x="114" y="132" width="24" height="12" fill="#1e293b" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="122" y1="132" x2="122" y2="144" stroke="#64748b" strokeWidth="1.4" />
        <line x1="130" y1="132" x2="130" y2="144" stroke="#64748b" strokeWidth="1.4" />
      </g>

      {/* Cylindrical black rubber puck streaking across ice */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 132 146 L 160 146 M 140 153 L 164 153" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M 164 142 L 164 151 A 17 6.5 0 0 0 198 151 L 198 142 Z"
          fill="#0f172a"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        <ellipse cx="181" cy="142" rx="17" ry="6.5" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  pool: () => (
    <VocabSvgCanvas bg="#eef3f9">
      {/* Mahogany wood pool table corner & green baize felt */}
      <rect x="20" y="20" width="264" height="152" rx="14" fill="#7c2d12" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="38" y="38" width="228" height="116" rx="6" fill="#0f8a5f" stroke="#065f46" strokeWidth="2.4" />
      {/* Corner leather pocket */}
      <circle cx="256" cy="48" r="20" fill="#0f172a" stroke="#d97706" strokeWidth="3" />

      {/* Dashed aiming line */}
      <line x1="142" y1="112" x2="200" y2="78" stroke="#bbf7d0" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="200" y1="78" x2="246" y2="53" stroke="#bbf7d0" strokeWidth="2" strokeDasharray="4 4" />

      {/* Yellow solid ball & red-striped ball */}
      <circle cx="176" cy="58" r="13" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="172" cy="54" r="3.5" fill="#fef9c3" opacity="0.8" />
      <g>
        <circle cx="224" cy="108" r="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 212 103 L 236 103 L 236 113 L 212 113 Z" fill="#ef4444" />
        <circle cx="224" cy="108" r="13" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Iconic black 8-ball */}
      <g>
        <GroundShadow cx={202} cy={92} rx={13} ry={4} opacity={0.25} />
        <circle cx="202" cy="78" r="15" fill="#111827" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="202" cy="78" r="7" fill="#ffffff" />
        <text x="202" y="81.5" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="800">
          8
        </text>
      </g>

      {/* White cue ball */}
      <GroundShadow cx={142} cy={126} rx={13} ry={4} opacity={0.22} />
      <circle cx="142" cy="112" r="14" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="137" cy="107" r="3.5" fill="#ffffff" />

      {/* Tapered wooden cue stick sliding forward */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 22 176 L 116 123 L 119 128 L 28 184 Z"
          fill="#d99b56"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 111 126 L 116 123 L 119 128 L 114 131 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M 116 123 L 120 121 L 123 126 L 119 128 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  rugby: () => (
    <VocabSvgCanvas bg="#eff8f1">
      {/* Green rugby pitch with white try line */}
      <rect x="0" y="130" width="304" height="62" fill="#16a34a" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#dcfce7" strokeWidth="3" />
      {/* Tall white H-shaped rugby union goalposts on left */}
      <g stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round">
        <line x1="56" y1="24" x2="56" y2="146" />
        <line x1="94" y1="24" x2="94" y2="146" />
        <line x1="56" y1="88" x2="94" y2="88" />
      </g>
      <g stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round">
        <line x1="56" y1="24" x2="56" y2="146" />
        <line x1="94" y1="24" x2="94" y2="146" />
        <line x1="56" y1="88" x2="94" y2="88" />
      </g>

      {/* Lateral rugby pass arc */}
      <path
        d="M 108 118 Q 148 92 184 96"
        stroke="#2563eb"
        strokeWidth="2.4"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <GroundShadow cx={188} cy={160} rx={48} ry={8} opacity={0.16} />

      {/* Plump white leather rugby ball with blue/red curved trim (no laces) */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-16 188 94)">
          <ellipse cx="188" cy="94" rx="48" ry="30" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
          {/* Classic curved blue & red rugby panel stripes */}
          <path d="M 145 81 Q 188 64 231 81 Q 188 73 145 81 Z" fill="#2563eb" />
          <path d="M 145 107 Q 188 124 231 107 Q 188 115 145 107 Z" fill="#ef4444" />
          {/* Longitudinal panel seam */}
          <path d="M 140 94 Q 188 88 236 94" fill="none" stroke="#1e2f47" strokeWidth="2" />
          <ellipse cx="188" cy="94" rx="48" ry="30" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  soccer: () => (
    <VocabSvgCanvas bg="#eef7f2">
      {/* Striped green soccer pitch */}
      <rect x="0" y="126" width="304" height="66" fill="#22a055" />
      <rect x="0" y="146" width="304" height="22" fill="#16a34a" />
      <line x1="156" y1="126" x2="294" y2="126" stroke="#dcfce7" strokeWidth="2.4" />
      {/* White soccer goal frame + mesh */}
      <rect x="172" y="42" width="108" height="84" fill="#ffffff" fillOpacity="0.55" stroke="#1e2f47" strokeWidth="4.4" strokeLinejoin="round" />
      <rect x="172" y="42" width="108" height="84" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
      {[190, 208, 226, 244, 262].map((gx) => (
        <line key={gx} x1={gx} y1="44" x2={gx} y2="126" stroke="#cbd5e1" strokeWidth="1.4" />
      ))}
      {[62, 82, 102].map((gy) => (
        <line key={gy} x1="174" y1={gy} x2="278" y2={gy} stroke="#cbd5e1" strokeWidth="1.4" />
      ))}

      {/* Curved banana-kick goal trajectory */}
      <path
        d="M 96 116 Q 154 44 242 66"
        stroke="#f59e0b"
        strokeWidth="2.8"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <StarFourPoint cx={246} cy={66} r={9} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Classic pentagon-hexagon soccer ball */}
      <GroundShadow cx={96} cy={156} rx={32} ry={6.5} opacity={0.18} />
      <g className="vv-box vv-anim-bounce">
        <circle cx="96" cy="112" r="32" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        {/* Center black pentagon */}
        <polygon
          points="96,98 109,107 104,122 88,122 83,107"
          fill="#1e293b"
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Radiating hexagon seams & outer pentagon patches */}
        <line x1="96" y1="98" x2="96" y2="85" stroke="#1e2f47" strokeWidth="2" />
        <line x1="109" y1="107" x2="122" y2="102" stroke="#1e2f47" strokeWidth="2" />
        <line x1="104" y1="122" x2="114" y2="134" stroke="#1e2f47" strokeWidth="2" />
        <line x1="88" y1="122" x2="78" y2="134" stroke="#1e2f47" strokeWidth="2" />
        <line x1="83" y1="107" x2="70" y2="102" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 86 82 L 96 86 L 106 82 A 31 31 0 0 0 86 82 Z" fill="#1e293b" />
        <path d="M 121 95 L 122 105 L 127 110 A 31 31 0 0 0 121 95 Z" fill="#1e293b" />
        <path d="M 71 95 L 70 105 L 65 110 A 31 31 0 0 1 71 95 Z" fill="#1e2f47" />
        <circle cx="96" cy="112" r="32" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  squash: () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Enclosed 3D squash court front wall, side wall, floor & red lines */}
      <polygon points="92,20 284,20 284,136 92,136" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <polygon points="0,192 92,136 284,136 304,192" fill="#e5cfa8" stroke="#c8ab7b" strokeWidth="2" />
      <polygon points="0,0 92,20 92,136 0,192" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
      {/* Red squash front-wall lines + bottom tin */}
      <line x1="92" y1="30" x2="284" y2="30" stroke="#ef4444" strokeWidth="3" />
      <line x1="92" y1="84" x2="284" y2="84" stroke="#ef4444" strokeWidth="2.4" />
      <line x1="92" y1="122" x2="284" y2="122" stroke="#ef4444" strokeWidth="3" />

      {/* Wall rebound V-path + impact ring */}
      <circle cx="222" cy="64" r="12" fill="none" stroke="#f59e0b" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 122 108 L 222 64 L 166 96" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeDasharray="4 4" />

      {/* Teardrop-throated squash racket */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '54px 162px' }}>
        <g transform="rotate(-28 84 114)">
          <path
            d="M 84 50 C 106 50 112 76 102 102 L 88 130 L 80 130 L 66 102 C 56 76 62 50 84 50 Z"
            fill="#ffffff"
            fillOpacity="0.7"
            stroke="#0d9488"
            strokeWidth="4.4"
          />
          {[-10, 0, 10].map((dx) => (
            <line key={dx} x1={84 + dx} y1="54" x2={84 + dx * 0.7} y2="112" stroke="#94a3b8" strokeWidth="1.2" />
          ))}
          {[64, 76, 88, 100].map((sy) => (
            <line key={sy} x1="65" y1={sy} x2="103" y2={sy} stroke="#94a3b8" strokeWidth="1.2" />
          ))}
          <path
            d="M 84 50 C 106 50 112 76 102 102 L 88 130 L 80 130 L 66 102 C 56 76 62 50 84 50 Z"
            fill="none"
            stroke="#1e2f47"
            strokeWidth="2"
          />
          <rect x="80" y="130" width="8" height="36" rx="3" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        </g>
      </g>

      {/* Small matte-black rubber double-yellow-dot squash ball */}
      <g className="vv-box vv-anim-slide-left">
        <circle cx="176" cy="88" r="11" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" />
        <circle cx="173" cy="86" r="2.1" fill="#facc15" />
        <circle cx="179" cy="89" r="2.1" fill="#facc15" />
      </g>
    </VocabSvgCanvas>
  ),

  'table tennis': () => (
    <VocabSvgCanvas bg="#f2f6fc">
      <GroundShadow cx={152} cy={166} rx={118} ry={9} opacity={0.11} />
      {/* Table legs */}
      <rect x="64" y="142" width="8" height="24" rx="2" fill="#334155" />
      <rect x="232" y="142" width="8" height="24" rx="2" fill="#334155" />
      {/* Royal blue 3D ping-pong tabletop with crisp white borders & center line */}
      <polygon
        points="24,144 68,94 236,94 280,144"
        fill="#1d4ed8"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon
        points="31,140 71,97 233,97 273,140"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="51" y1="118.5" x2="253" y2="118.5" stroke="#ffffff" strokeWidth="1.8" />
      {/* Center net */}
      <rect x="149" y="76" width="6" height="68" fill="#1e293b" opacity="0.7" />
      <line x1="152" y1="74" x2="152" y2="146" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

      {/* Left red-rubber paddle swinging */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '58px 104px' }}>
        <g transform="rotate(-24 72 78)">
          <rect x="66" y="92" width="12" height="26" rx="3" fill="#c88d48" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="72" cy="68" r="26" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.5" />
          <path d="M 50 82 L 94 82" stroke="#eab676" strokeWidth="3.5" />
          <path d="M 56 54 A 18 18 0 0 1 78 48" stroke="#fecaca" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>

      {/* Right black-rubber paddle */}
      <g transform="rotate(22 232 78)">
        <rect x="226" y="92" width="12" height="26" rx="3" fill="#c88d48" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="232" cy="68" r="24" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
        <path d="M 212 81 L 252 81" stroke="#eab676" strokeWidth="3.2" />
      </g>

      {/* Ping-pong ball arcing over the net */}
      <path d="M 106 66 Q 152 32 198 68" fill="none" stroke="#fb923c" strokeWidth="2.2" strokeDasharray="4 4" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="152" cy="52" r="9.5" fill="#fb923c" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="149" cy="49" r="2.5" fill="#ffedd5" />
      </g>
    </VocabSvgCanvas>
  ),

  tennis: () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Blue hardcourt + green outer apron + white court lines */}
      <rect x="0" y="132" width="304" height="60" fill="#16a34a" />
      <polygon points="24,192 64,132 284,132 304,192" fill="#2563eb" />
      <line x1="64" y1="132" x2="284" y2="132" stroke="#ffffff" strokeWidth="2.6" />
      <line x1="168" y1="132" x2="188" y2="192" stroke="#ffffff" strokeWidth="2.6" />

      {/* Strung open-throat tennis racket swinging */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '68px 156px' }}>
        <g transform="rotate(-32 106 96)">
          <ellipse cx="106" cy="66" rx="32" ry="40" fill="#ffffff" fillOpacity="0.72" />
          {[-18, -9, 0, 9, 18].map((dx) => (
            <line key={dx} x1={106 + dx} y1="29" x2={106 + dx} y2="103" stroke="#94a3b8" strokeWidth="1.2" />
          ))}
          {[-24, -12, 0, 12, 24].map((dy) => (
            <line key={dy} x1="77" y1={66 + dy} x2="135" y2={66 + dy} stroke="#94a3b8" strokeWidth="1.2" />
          ))}
          <ellipse cx="106" cy="66" rx="32" ry="40" fill="none" stroke="#2563eb" strokeWidth="5.2" />
          <ellipse cx="106" cy="66" rx="32" ry="40" fill="none" stroke="#1e2f47" strokeWidth="2" />
          {/* Open V-throat */}
          <path d="M 92 103 L 102 128 M 120 103 L 110 128" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="100" y="126" width="12" height="36" rx="3" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="100" y1="136" x2="112" y2="139" stroke="#cbd5e1" strokeWidth="1.8" />
          <line x1="100" y1="146" x2="112" y2="149" stroke="#cbd5e1" strokeWidth="1.8" />
        </g>
      </g>

      {/* Optic-yellow fuzzy tennis ball with curved white seam */}
      <path d="M 152 78 Q 184 54 214 76" fill="none" stroke="#84cc16" strokeWidth="2.4" strokeDasharray="4 4" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="216" cy="78" r="21" fill="#a3e635" stroke="#1e2f47" strokeWidth="2.5" />
        <path d="M 200 65 Q 216 78 200 91" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 232 65 Q 216 78 232 91" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  volleyball: () => (
    <VocabSvgCanvas bg="#fffaf0">
      {/* High taut volleyball net with red-and-white striped side antennas */}
      <rect x="28" y="116" width="248" height="44" fill="#1e293b" fillOpacity="0.12" stroke="#334155" strokeWidth="1.8" />
      {[52, 76, 100, 124, 148, 172, 196, 220, 244].map((nx) => (
        <line key={nx} x1={nx} y1="116" x2={nx} y2="160" stroke="#94a3b8" strokeWidth="1.3" />
      ))}
      <line x1="28" y1="131" x2="276" y2="131" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="28" y1="146" x2="276" y2="146" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="26" y="112" width="252" height="7" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Striped net antennas */}
      {[36, 268].map((ax) => (
        <g key={ax}>
          <line x1={ax} y1="88" x2={ax} y2="160" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <line x1={ax} y1="88" x2={ax} y2="112" stroke="#ef4444" strokeWidth="4" strokeDasharray="5 5" />
        </g>
      ))}
      <line x1="28" y1="112" x2="28" y2="184" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="276" y1="112" x2="276" y2="184" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />

      {/* Dynamic upward volley trajectory arcs over the high net */}
      <path d="M 74 110 Q 108 58 134 58" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      <path d="M 170 58 Q 198 58 232 108" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      <DirectionArrow x1={216} y1={84} x2={232} y2={106} color="#f59e0b" width={2.6} head={7} />

      {/* Classic 18-panel tri-color swirl volleyball */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="152" cy="58" r="28" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 126 48 Q 152 36 178 48 Q 162 60 126 48 Z" fill="#2563eb" />
        <path d="M 129 74 Q 152 62 178 70 A 28 28 0 0 1 129 74 Z" fill="#fbbf24" />
        <path d="M 126 48 Q 152 36 178 48" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 124 58 Q 152 48 180 58" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 129 74 Q 152 62 178 70" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 152 30 Q 142 58 156 85" fill="none" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="152" cy="58" r="28" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Athletics and individual sports (13 terms)
     ------------------------------------------------------------------------ */

  archery: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={224} cy={168} rx={44} ry={7} opacity={0.12} />
      {/* Wooden tripod target stand */}
      <line x1="224" y1="92" x2="196" y2="168" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="224" y1="92" x2="252" y2="168" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="224" y1="42" x2="224" y2="166" stroke="#a16207" strokeWidth="4.5" strokeLinecap="round" />

      {/* 5-ring World Archery concentric target */}
      <circle cx="224" cy="94" r="44" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="224" cy="94" r="35" fill="#1e293b" />
      <circle cx="224" cy="94" r="26" fill="#0ea5e9" />
      <circle cx="224" cy="94" r="17" fill="#ef4444" />
      <circle cx="224" cy="94" r="8.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      <circle cx="224" cy="94" r="14" fill="none" stroke="#fde047" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Recurve bow on left */}
      <path
        d="M 52 34 C 74 42 74 68 62 84 L 62 104 C 74 120 74 146 52 154"
        fill="none"
        stroke="#2563eb"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M 52 34 C 74 42 74 68 62 84 L 62 104 C 74 120 74 146 52 154"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="58" y="82" width="8" height="24" rx="3" fill="#1e293b" />
      <path d="M 52 34 L 44 94 L 52 154" fill="none" stroke="#64748b" strokeWidth="1.8" />

      {/* Fletched arrow flying straight toward gold bullseye */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="88" y1="94" x2="178" y2="94" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="186,94 174,89 174,99" fill="#475569" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="88,94 98,87 104,87 96,94" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
        <polygon points="88,94 98,101 104,101 96,94" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  boxing: (uid) => (
    <VocabSvgCanvas bg="#fdf4f5">
      <defs>
        <linearGradient id={`${uid}-glove`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="35%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      {/* Boxing ring corner post & 3 horizontal ropes */}
      <rect x="24" y="34" width="14" height="136" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="38" y1="58" x2="304" y2="58" stroke="#ef4444" strokeWidth="4" />
      <line x1="38" y1="96" x2="304" y2="96" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="38" y1="134" x2="304" y2="134" stroke="#2563eb" strokeWidth="4" />

      {/* Rear guard glove */}
      <g transform="rotate(-14 96 116)">
        <rect x="66" y="118" width="32" height="24" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <path
          d="M 64 118 C 56 96 68 74 92 76 C 114 78 122 96 112 118 Z"
          fill="#b91c1c"
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
      </g>

      {/* Punching lead crimson boxing glove + impact burst */}
      <StarFourPoint cx={254} cy={82} r={14} fill="#fbbf24" className="vv-anim-twinkle" />
      <path d="M 244 62 L 258 52 M 252 104 L 266 114" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />

      <g className="vv-box vv-anim-slide-right">
        {/* White laced wrist cuff */}
        <rect x="122" y="74" width="34" height="36" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
        <line x1="132" y1="82" x2="146" y2="88" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="146" y1="82" x2="132" y2="88" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="132" y1="94" x2="146" y2="100" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        {/* Padded fist & tucked thumb */}
        <path
          d="M 154 68 C 166 50 206 50 222 68 C 234 82 232 108 214 116 C 194 124 166 118 154 108 Z"
          fill={`url(#${uid}-glove)`}
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M 162 94 C 166 80 188 80 194 94 C 196 104 176 110 164 104 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        <path d="M 172 62 Q 196 56 214 68" stroke="#fecaca" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  discus: () => (
    <VocabSvgCanvas bg="#f1f8f3">
      {/* Green throwing field + concrete discus circle & white sector lines */}
      <rect x="0" y="132" width="304" height="60" fill="#22a055" />
      <ellipse cx="76" cy="158" rx="40" ry="12" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="108" y1="152" x2="294" y2="134" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="104" y1="164" x2="288" y2="188" stroke="#ffffff" strokeWidth="2.2" />

      {/* Rotational release athlete silhouette in throwing ring */}
      <g stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="76" cy="100" r="8" fill="#fbd3b4" />
        <path d="M 76 108 L 72 134 L 58 154 M 72 134 L 90 156" fill="none" strokeWidth="4" />
        <path d="M 54 118 L 76 112 L 104 98" fill="none" stroke="#2563eb" strokeWidth="4.5" />
      </g>

      {/* Flight trajectory arc */}
      <path d="M 110 96 Q 152 54 196 66" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="5 5" />

      {/* Detailed close-up wood-and-steel rimmed discus spinning */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '210px 76px' }}>
        <circle cx="210" cy="76" r="34" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.6" />
        <circle cx="210" cy="76" r="27" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="210" cy="76" r="9" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
        {/* Rotational sheen marks so spin is visibly dynamic */}
        <path d="M 192 56 A 26 26 0 0 1 228 56" fill="none" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 228 96 A 26 26 0 0 1 192 96" fill="none" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  golf: () => (
    <VocabSvgCanvas bg="#eef9f3">
      {/* Rolling fairway, sand bunker, putting green, cup & fluttering pin flag */}
      <path d="M 0 138 Q 92 120 190 134 T 304 126 L 304 192 L 0 192 Z" fill="#16a34a" />
      <ellipse cx="118" cy="164" rx="34" ry="9" fill="#fde68a" stroke="#d97706" strokeWidth="1.6" />
      <ellipse cx="222" cy="148" rx="64" ry="20" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
      <ellipse cx="236" cy="146" rx="9" ry="3.5" fill="#1e293b" />
      <line x1="236" y1="54" x2="236" y2="146" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <polygon points="236,54 268,65 236,76" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* Golf driver/iron club swinging on left */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '54px 36px' }}>
        <line x1="54" y1="36" x2="82" y2="142" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="54" y1="36" x2="62" y2="66" stroke="#1e293b" strokeWidth="5.2" strokeLinecap="round" />
        <path
          d="M 80 140 L 102 138 C 108 138 108 149 98 150 L 78 148 Z"
          fill="#cbd5e1"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>

      {/* High tee-shot arc & dimpled white golf ball */}
      <path d="M 106 138 Q 168 38 228 136" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeDasharray="4 5" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="166" cy="84" r="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="162" cy="81" r="1.3" fill="#cbd5e1" />
        <circle cx="168" cy="79" r="1.3" fill="#cbd5e1" />
        <circle cx="166" cy="86" r="1.3" fill="#cbd5e1" />
        <circle cx="171" cy="85" r="1.3" fill="#cbd5e1" />
      </g>
    </VocabSvgCanvas>
  ),

  gymnastics: () => (
    <VocabSvgCanvas bg="#f6f4ff">
      {/* Blue landing crash mat & suede gymnastics balance beam */}
      <rect x="28" y="160" width="248" height="14" rx="5" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 74 138 L 62 160 M 230 138 L 242 160" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="46" y="130" width="212" height="10" rx="3" fill="#d6a87c" stroke="#1e2f47" strokeWidth="2.3" />

      {/* Suspended wooden gymnastics rings in upper right */}
      <line x1="238" y1="0" x2="238" y2="52" stroke="#475569" strokeWidth="2.2" />
      <line x1="264" y1="0" x2="264" y2="52" stroke="#475569" strokeWidth="2.2" />
      <circle cx="238" cy="61" r="9" fill="none" stroke="#b47b4c" strokeWidth="3.6" />
      <circle cx="264" cy="61" r="9" fill="none" stroke="#b47b4c" strokeWidth="3.6" />

      {/* Gymnast performing a poised split handstand on the balance beam */}
      <StarFourPoint cx={88} cy={62} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={194} cy={52} r={6} fill="#c084fc" className="vv-anim-twinkle-2" />
      <g className="vv-box vv-anim-float">
        {/* Supporting vertical arms */}
        <path d="M 146 130 L 146 96 M 156 130 L 156 96" stroke="#1e2f47" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 146 130 L 146 96 M 156 130 L 156 96" stroke="#fbd3b4" strokeWidth="4.8" strokeLinecap="round" />
        {/* Head */}
        <circle cx="133" cy="100" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="126" cy="96" r="4.5" fill="#1e293b" />
        {/* Leotard torso */}
        <path
          d="M 143 96 Q 152 80 154 68 L 164 72 Q 162 88 156 98 Z"
          fill="#7c3aed"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* 180-degree split legs with pointed toes */}
        <path d="M 156 70 L 102 64" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 156 70 L 102 64" stroke="#fbd3b4" strokeWidth="5.6" strokeLinecap="round" />
        <path d="M 160 70 L 212 60" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 160 70 L 212 60" stroke="#fbd3b4" strokeWidth="5.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'high jump': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Thick blue foam high-jump landing pit */}
      <GroundShadow cx={166} cy={172} rx={86} ry={7} opacity={0.14} />
      <rect x="84" y="132" width="164" height="36" rx="8" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="88" y="136" width="156" height="10" rx="4" fill="#60a5fa" opacity="0.55" />

      {/* Vertical upright standards & horizontal striped crossbar */}
      <line x1="98" y1="34" x2="98" y2="168" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="234" y1="34" x2="234" y2="168" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="94" y1="82" x2="238" y2="82" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="98" y1="82" x2="234" y2="82" stroke="#ef4444" strokeWidth="4.5" strokeDasharray="10 10" />

      {/* Upward jump trajectory arc */}
      <path d="M 42 156 Q 94 26 178 48" fill="none" stroke="#0ea5e9" strokeWidth="2.4" strokeDasharray="5 5" />
      <DirectionArrow x1={48} y1={144} x2={72} y2={98} color="#285bcc" width={2.8} head={7} />

      {/* Athlete arching backward (Fosbury flop) cleanly OVER the bar */}
      <g className="vv-box vv-anim-float">
        {/* Arched legs, red singlet torso, head */}
        <path d="M 134 74 Q 146 52 162 54" fill="none" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" />
        <path d="M 134 74 Q 146 52 162 54" fill="none" stroke="#fbd3b4" strokeWidth="5.2" strokeLinecap="round" />
        <path
          d="M 160 52 Q 178 48 192 58 L 186 67 Q 174 59 158 62 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="199" cy="64" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'horse riding': () => (
    <VocabSvgCanvas bg="#f2f9f1">
      {/* Green meadow & equestrian striped show-jumping fence */}
      <rect x="0" y="146" width="304" height="46" fill="#22a055" />
      <rect x="150" y="114" width="8" height="48" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="218" y="114" width="8" height="48" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <line x1="154" y1="124" x2="222" y2="124" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <line x1="158" y1="124" x2="218" y2="124" stroke="#ef4444" strokeWidth="6" strokeDasharray="9 9" />
      <line x1="154" y1="138" x2="222" y2="138" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <line x1="158" y1="138" x2="218" y2="138" stroke="#2563eb" strokeWidth="6" strokeDasharray="9 9" />

      {/* Jumping chestnut horse + equestrian rider */}
      <g className="vv-box vv-anim-bounce">
        {/* Flowing dark tail & mane */}
        <path d="M 88 94 Q 62 96 56 116 Q 74 112 92 102 Z" fill="#451a03" stroke="#1e2f47" strokeWidth="2" />
        {/* Horse body, neck, head & tucked jumping legs */}
        <path
          d="M 88 94 C 98 76 144 74 166 82 L 188 54 L 208 62 L 204 72 L 186 72 L 176 96 C 188 104 198 112 184 116 L 170 106 L 116 108 L 92 132 L 82 128 L 98 106 Z"
          fill="#9a3412"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Leather saddle & reins */}
        <path d="M 124 77 Q 140 88 156 79 Z" fill="#451a03" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 152 62 Q 178 72 202 68" fill="none" stroke="#451a03" strokeWidth="1.8" />
        {/* Rider in helmet, navy coat, breeches & tall boot */}
        <path d="M 134 78 L 146 96 L 138 106" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
        <path
          d="M 128 78 L 136 52 L 152 58 L 144 80 Z"
          fill="#1d4ed8"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="144" cy="42" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 135 41 A 9.5 9.5 0 0 1 155 41 L 158 43 L 135 43 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  javelin: () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Track approach & green throwing field */}
      <rect x="0" y="144" width="304" height="48" fill="#22a055" />
      <rect x="0" y="148" width="96" height="18" fill="#ea580c" />
      <path d="M 96 148 Q 104 157 96 166" fill="none" stroke="#ffffff" strokeWidth="3" />

      {/* Athlete launching javelin on left */}
      <g stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="66" cy="96" r="8.5" fill="#fbd3b4" />
        <path d="M 66 105 L 62 130 L 44 152 M 62 130 L 82 152" fill="none" strokeWidth="4.5" />
        <path d="M 46 108 L 66 110 L 88 94" fill="none" stroke="#2563eb" strokeWidth="4.5" />
      </g>

      {/* Parabolic flight arc */}
      <path d="M 96 90 Q 178 46 268 58" fill="none" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="5 5" />

      {/* Long tapered metallic spear (javelin) with cord grip soaring skyward */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="94" y1="84" x2="122" y2="75" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="104" y1="92" x2="132" y2="83" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        {/* Tapered spear shaft */}
        <polygon
          points="98,78 186,50 264,28 188,55"
          fill="#cbd5e1"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Steel tip & red cord grip */}
        <polygon points="246,32 268,27 248,37" fill="#475569" stroke="#1e2f47" strokeWidth="1.6" />
        <line x1="168" y1="57" x2="192" y2="50" stroke="#ef4444" strokeWidth="5.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  judo: () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Traditional green & red-bordered judo tatami mat */}
      <rect x="20" y="144" width="264" height="24" rx="4" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="34" y="144" width="236" height="18" fill="#65a30d" stroke="#1e2f47" strokeWidth="2" />

      {/* Dynamic semicircular throw motion arc */}
      <path d="M 218 128 A 68 68 0 0 0 98 54" fill="none" stroke="#2563eb" strokeWidth="2.8" strokeDasharray="5 5" />
      <DirectionArrow x1={116} y1={48} x2={94} y2={58} color="#2563eb" width={3} head={8} />

      {/* Judoka executing clean hip throw: White judogi (Tori) vs Blue judogi (Uke) */}
      <g>
        {/* Standing/pivoting Tori in white judogi + black belt */}
        <path d="M 122 118 L 108 146 M 138 118 L 154 146" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 122 118 L 108 146 M 138 118 L 154 146" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
        <path
          d="M 112 84 L 148 84 L 152 122 L 108 122 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* V-lapel & black belt */}
        <path d="M 120 84 L 130 102 L 140 84" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
        <rect x="107" y="106" width="46" height="6.5" rx="2" fill="#111827" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 128 112 L 122 128 M 133 112 L 139 128" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
        {/* Tori's pulling arm gripping Uke's sleeve */}
        <path d="M 116 90 L 98 76 L 116 66" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 116 90 L 98 76 L 116 66" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="130" cy="70" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      </g>

      {/* Airborne Uke (in official blue judogi) flipped cleanly across hip */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '146px 78px' }}>
        <path d="M 186 58 L 222 40 M 192 70 L 230 62" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 186 58 L 222 40 M 192 70 L 230 62" stroke="#2563eb" strokeWidth="9.2" strokeLinecap="round" />
        <path
          d="M 156 50 L 192 48 L 196 76 L 158 78 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="182" y1="48" x2="186" y2="76" stroke="#111827" strokeWidth="5.5" />
        <circle cx="147" cy="54" r="9.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'long jump': () => (
    <VocabSvgCanvas bg="#fffbf2">
      {/* Sprint approach track, white wooden takeoff board & wide golden sand pit */}
      <rect x="0" y="144" width="106" height="18" fill="#ea580c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="106" y="144" width="12" height="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon
        points="122,140 288,140 296,170 116,170"
        fill="#fcd34d"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Distance ruler stakes along sand pit */}
      {[160, 204, 248].map((rx, idx) => (
        <g key={rx}>
          <line x1={rx} y1="132" x2={rx} y2="140" stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={rx - 9} y="118" width="18" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
          <text x={rx} y="128.5" textAnchor="middle" fill="#1e2f47" fontSize="9" fontWeight="800">
            {idx + 6}
          </text>
        </g>
      ))}

      {/* Wide horizontal jump trajectory arc */}
      <path d="M 112 142 Q 178 62 246 138" fill="none" stroke="#2563eb" strokeWidth="2.6" strokeDasharray="5 5" />
      <DirectionArrow x1={120} y1={124} x2={156} y2={92} color="#2563eb" width={2.8} head={7} />

      {/* Athlete leaping horizontally forward in pike posture */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="192" cy="72" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path
          d="M 168 88 L 186 78 L 194 90 L 174 98 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Both legs & arms reaching forward toward toes */}
        <path d="M 174 96 L 214 96" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" />
        <path d="M 174 96 L 214 96" stroke="#fbd3b4" strokeWidth="5.4" strokeLinecap="round" />
        <path d="M 188 80 L 216 86" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
        <path d="M 188 80 L 216 86" stroke="#fbd3b4" strokeWidth="4.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'motor racing': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Asphalt racetrack with red-and-white striped racing kerbs */}
      <rect x="0" y="116" width="304" height="76" fill="#334155" />
      <line x1="0" y1="116" x2="304" y2="116" stroke="#ffffff" strokeWidth="8" />
      <line x1="0" y1="116" x2="304" y2="116" stroke="#ef4444" strokeWidth="8" strokeDasharray="16 16" />
      <line x1="0" y1="184" x2="304" y2="184" stroke="#ffffff" strokeWidth="6" />
      <line x1="0" y1="184" x2="304" y2="184" stroke="#ef4444" strokeWidth="6" strokeDasharray="16 16" />

      {/* Waving checkered flag in upper-left */}
      <line x1="36" y1="24" x2="36" y2="86" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <rect x="36" y="26" width="44" height="28" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        {[0, 1, 2, 3].map((c) =>
          [0, 1].map((r) =>
            (c + r) % 2 === 0 ? (
              <rect key={`${c}-${r}`} x={36 + c * 11} y={26 + r * 14} width="11" height="14" fill="#111827" />
            ) : null,
          ),
        )}
      </g>

      {/* Sleek crimson Formula open-wheel race car streaking right */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="28" y1="138" x2="66" y2="138" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="18" y1="150" x2="60" y2="150" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        {/* Rear wing */}
        <path d="M 74 112 L 94 112 L 98 138 L 80 138 Z" fill="#b91c1c" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Low-slung aero chassis, cockpit halo & front wing */}
        <path
          d="M 82 146 L 96 124 L 154 120 L 182 130 L 252 140 L 256 150 L 82 150 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Driver helmet + halo */}
        <circle cx="156" cy="118" r="7.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 142 122 Q 164 108 182 128" fill="none" stroke="#1e293b" strokeWidth="3" />
        {/* Front wing endplate */}
        <rect x="242" y="144" width="22" height="7" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        {/* Wide slick racing wheels */}
        {[108, 218].map((wx) => (
          <g key={wx} className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${wx}px 150px` }}>
            <circle cx={wx} cy="150" r="17" fill="#111827" stroke="#1e2f47" strokeWidth="2.4" />
            <circle cx={wx} cy="150" r="9" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="7 5" />
            <circle cx={wx} cy="150" r="3.5" fill="#cbd5e1" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  running: () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Curved 4-lane terracotta athletics stadium track */}
      <path d="M 0 104 Q 152 88 304 108 L 304 192 L 0 192 Z" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 0 126 Q 152 110 304 130" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 0 150 Q 152 134 304 154" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 0 174 Q 152 158 304 178" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      {/* Track lane numbers (numeric only) */}
      {[
        [24, 118, '1'],
        [24, 142, '2'],
        [24, 166, '3'],
      ].map(([lx, ly, num]) => (
        <text key={num} x={lx} y={ly} fill="#ffffff" fontSize="11" fontWeight="800">
          {num}
        </text>
      ))}
      {/* Starting blocks in lane 2 */}
      <polygon points="56,138 72,138 68,128" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Stopwatch emblem in upper-right */}
      <g>
        <rect x="247" y="20" width="8" height="5" rx="1.5" fill="#475569" />
        <circle cx="251" cy="44" r="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="251" y1="44" x2="251" y2="32" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="251" y1="44" x2="260" y2="47" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Track sprinter surging down Lane 2 */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="98" y1="90" x2="122" y2="90" stroke="#fb923c" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="172" cy="64" r="9.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path
          d="M 152 78 L 168 74 L 162 104 L 146 102 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Sprinting legs & spiked track shoes */}
        <path d="M 158 102 L 184 112 L 178 134" fill="none" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 158 102 L 184 112 L 178 134" fill="none" stroke="#dfa378" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 150 102 L 128 118 L 114 132" fill="none" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 150 102 L 128 118 L 114 132" fill="none" stroke="#dfa378" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 138 82 L 158 78 L 182 88" fill="none" stroke="#1e2f47" strokeWidth="8" strokeLinecap="round" />
        <path d="M 138 82 L 158 78 L 182 88" fill="none" stroke="#dfa378" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'running a marathon': () => (
    <VocabSvgCanvas bg="#eef5ff">
      {/* Distant city skyline silhouette */}
      <path
        d="M 0 132 L 24 132 L 24 94 L 46 94 L 46 112 L 64 112 L 64 78 L 88 78 L 88 132 L 304 132"
        fill="#cbd5e1"
      />
      {/* City asphalt road */}
      <rect x="0" y="132" width="304" height="60" fill="#475569" />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#fde047" strokeWidth="2.8" strokeDasharray="14 12" />

      {/* Inflatable marathon finish arch with 42.2 km numeric badge */}
      <path
        d="M 124 152 L 124 44 Q 124 28 140 28 L 244 28 Q 260 28 260 44 L 260 152"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M 124 152 L 124 44 Q 124 28 140 28 L 244 28 Q 260 28 260 44 L 260 152"
        fill="none"
        stroke="#2563eb"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <rect x="162" y="20" width="60" height="22" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="192" y="35" textAnchor="middle" fill="#1e2f47" fontSize="12" fontWeight="800">
        42.2
      </text>
      {/* Finish ribbon tape */}
      <path d="M 124 118 Q 166 126 184 114 M 260 118 Q 218 126 200 114" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />

      {/* Endurance runner with numbered race bib #204 crossing with raised arms */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="192" cy="70" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Headband */}
        <line x1="183" y1="67" x2="201" y2="67" stroke="#ef4444" strokeWidth="3" />
        {/* Celebratory raised V-arms */}
        <path d="M 166 58 L 182 84 M 218 58 L 202 84" stroke="#1e2f47" strokeWidth="8.8" strokeLinecap="round" />
        <path d="M 166 58 L 182 84 M 218 58 L 202 84" stroke="#fbd3b4" strokeWidth="5" strokeLinecap="round" />
        {/* Singlet + white race bib 204 */}
        <rect x="180" y="82" width="24" height="30" rx="4" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="183" y="90" width="18" height="13" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
        <text x="192" y="99.5" textAnchor="middle" fill="#1e2f47" fontSize="7.5" fontWeight="800">
          204
        </text>
        {/* Running legs */}
        <path d="M 186 112 L 176 148 M 198 112 L 208 144" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" />
        <path d="M 186 112 L 176 148 M 198 112 L 208 144" stroke="#fbd3b4" strokeWidth="5.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Water sports and activities (10 terms)
     ------------------------------------------------------------------------ */

  canoeing: () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Distant pine shore & calm lake */}
      <path d="M 0 112 Q 90 96 196 108 T 304 102 L 304 192 L 0 192 Z" fill="#bae6fd" />
      <rect x="0" y="122" width="304" height="70" fill="#38bdf8" opacity="0.55" />

      {/* Open-top Canadian canoe with upturned bow/stern & single-bladed paddle */}
      <g className="vv-box vv-anim-float">
        {/* Seated paddler */}
        <circle cx="148" cy="70" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 136 82 L 160 82 L 162 112 L 134 112 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />

        {/* Open gunwales, wooden thwarts & curved red canoe hull */}
        <ellipse cx="152" cy="112" rx="76" ry="10" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />
        <line x1="112" y1="106" x2="112" y2="118" stroke="#92400e" strokeWidth="3" />
        <line x1="192" y1="106" x2="192" y2="118" stroke="#92400e" strokeWidth="3" />
        <path
          d="M 62 92 C 74 110 104 112 152 112 C 200 112 230 110 242 92 C 244 124 212 134 152 134 C 92 134 60 124 62 92 Z"
          fill="#dc2626"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 78 122 Q 152 128 226 122" fill="none" stroke="#fde68a" strokeWidth="2.4" />

        {/* Single-bladed wooden canoe paddle with T-grip */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '148px 88px' }}>
          <line x1="138" y1="68" x2="174" y2="132" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="133" y1="71" x2="143" y2="65" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M 168 122 L 178 118 L 188 142 C 189 147 179 151 176 146 Z"
            fill="#d97706"
            stroke="#1e2f47"
            strokeWidth="2"
          />
        </g>
      </g>
      <path d="M 84 142 Q 152 148 220 142" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  diving: () => (
    <VocabSvgCanvas bg="#eef8ff">
      {/* Cantilevered springboard diving tower on left */}
      <rect x="0" y="54" width="38" height="102" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="18" y="46" width="96" height="8" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="98" y="46" width="16" height="8" rx="3" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />

      {/* Sparkling pool water & splash crown at bottom */}
      <rect x="0" y="148" width="304" height="44" fill="#0ea5e9" opacity="0.75" />
      <path d="M 0 148 Q 76 142 152 148 T 304 148" fill="none" stroke="#0284c7" strokeWidth="2.6" />
      <path d="M 196 148 Q 204 132 214 146 M 232 148 Q 224 132 214 146" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />

      {/* Parabolic swan-dive arc from board to water */}
      <path d="M 114 44 Q 186 24 214 140" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="5 5" />

      {/* Diver plunging gracefully head-first */}
      <g className="vv-box vv-anim-slide-down">
        <g transform="translate(186 84) rotate(62)">
          <path d="M -34 0 L -6 0" stroke="#1e2f47" strokeWidth="9.8" strokeLinecap="round" />
          <path d="M -34 0 L -6 0" stroke="#fbd3b4" strokeWidth="5.8" strokeLinecap="round" />
          <rect x="-8" y="-6" width="24" height="12" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
          <circle cx="24" cy="0" r="7.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 16 -3 L 40 0 L 16 3" fill="none" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
          <path d="M 16 -3 L 40 0 L 16 3" fill="none" stroke="#fbd3b4" strokeWidth="4.4" strokeLinecap="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  fishing: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Wooden pier corner on left */}
      <rect x="18" y="96" width="12" height="52" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="0" y="88" width="52" height="10" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Split above/below water view */}
      <rect x="0" y="124" width="304" height="68" fill="#38bdf8" opacity="0.45" />
      <path d="M 0 124 Q 76 118 152 124 T 304 124" fill="none" stroke="#0284c7" strokeWidth="2.5" />

      {/* Curved flexible fishing rod + reel + taut line */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '34px 78px' }}>
        <path d="M 28 82 Q 108 18 198 46" fill="none" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="52" cy="70" r="6.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <line x1="198" y1="46" x2="198" y2="158" stroke="#475569" strokeWidth="1.5" />
        {/* J-hook underwater */}
        <path d="M 198 156 L 198 165 A 5 5 0 0 1 189 164" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Red-and-white bobber floating on surface */}
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="198" cy="126" rx="18" ry="4" fill="none" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="198" cy="122" r="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 189 122 A 9 9 0 0 1 207 122 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Silvery-teal fish swimming toward the hook underwater */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 214 162 C 226 148 250 148 262 160 L 276 150 L 274 172 L 262 164 C 250 174 226 174 214 162 Z"
          fill="#0d9488"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="225" cy="159" r="2.2" fill="#ffffff" />
        <circle cx="224.5" cy="159" r="1.1" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  kayaking: () => (
    <VocabSvgCanvas bg="#e6f7fb">
      {/* Frothy whitewater river rapids */}
      <rect x="0" y="116" width="304" height="76" fill="#06b6d4" opacity="0.45" />
      <path d="M 12 148 Q 62 138 112 148 T 212 148 T 296 146" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Closed-deck sleek pointed kayak + spray skirt + DOUBLE-BLADED paddle */}
      <g className="vv-box vv-anim-float">
        {/* Closed pointed kayak hull */}
        <path
          d="M 46 118 Q 152 94 258 118 Q 152 144 46 118 Z"
          fill="#f97316"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 68 118 Q 152 106 236 118" fill="none" stroke="#fed7aa" strokeWidth="2.2" />
        {/* Neoprene cockpit spray-skirt */}
        <ellipse cx="152" cy="114" rx="24" ry="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        {/* Paddler in helmet & life vest */}
        <path d="M 136 84 L 168 84 L 170 114 L 134 114 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="152" cy="68" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 141 67 A 11 11 0 0 1 163 67 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

        {/* Signature DOUBLE-BLADED kayak paddle (blades on BOTH ends!) */}
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 96px' }}>
          <line x1="82" y1="74" x2="222" y2="118" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
          <ellipse cx="74" cy="71" rx="16" ry="6.5" transform="rotate(18 74 71)" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
          <ellipse cx="230" cy="121" rx="16" ry="6.5" transform="rotate(18 230 121)" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  rowing: () => (
    <VocabSvgCanvas bg="#dcf0ff">
      {/* Overhead-angled regatta water course with lane buoys */}
      {[42, 102, 162, 222, 276].map((bx) => (
        <g key={bx}>
          <circle cx={bx} cy="28" r="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
          <circle cx={bx} cy="164" r="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
        </g>
      ))}
      <line x1="0" y1="28" x2="304" y2="28" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="5 5" />
      <line x1="0" y1="164" x2="304" y2="164" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Needle-thin racing scull shell with symmetrical outriggers & TWO long oars */}
      <g className="vv-box vv-anim-slide-left">
        {/* Wake line */}
        <line x1="258" y1="96" x2="294" y2="96" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        {/* Port & starboard metal outrigger triangles */}
        <polygon points="140,89 166,89 154,64" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="140,103 166,103 154,128" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Needle-sleek scull hull */}
        <path
          d="M 30 96 Q 112 85 262 96 Q 112 107 30 96 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        <rect x="122" y="90" width="56" height="12" rx="4" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.6" />

        {/* Symmetrical port & starboard oars pivoting in oarlocks */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '154px 64px' }}>
          <line x1="150" y1="88" x2="184" y2="38" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
          <polygon points="178,45 186,34 196,40 186,51" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '154px 128px' }}>
          <line x1="150" y1="104" x2="184" y2="154" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
          <polygon points="178,147 186,158 196,152 186,141" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
        </g>

        {/* Overhead rower head & shoulders */}
        <ellipse cx="148" cy="96" rx="10" ry="12" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="148" cy="96" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  sailing: () => (
    <VocabSvgCanvas bg="#eaf5ff">
      <SunWithRays cx={56} cy={44} r={16} rayLen={6} />
      {/* Wind swirls */}
      <path d="M 42 92 Q 74 84 96 92" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      {/* Deep blue rolling sea */}
      <path d="M 0 144 Q 76 134 152 144 T 304 144 L 304 192 L 0 192 Z" fill="#0284c7" />

      {/* Sloop sailboat with billowing mainsail & jib */}
      <g className="vv-box vv-anim-float">
        {/* Mast */}
        <line x1="154" y1="26" x2="154" y2="134" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        {/* Billowing mainsail */}
        <path
          d="M 158 30 Q 222 68 214 122 L 158 122 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 158 76 Q 190 78 206 84 L 209 94 Q 188 88 158 86 Z" fill="#2563eb" />
        {/* Forward jib sail */}
        <path
          d="M 150 40 Q 116 80 104 122 L 150 122 Z"
          fill="#f8fafc"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Hull */}
        <path
          d="M 94 128 L 222 128 L 204 148 L 112 148 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="102" y1="135" x2="214" y2="135" stroke="#ffffff" strokeWidth="2.5" />
      </g>
      <path d="M 76 154 Q 152 146 228 154" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  'scuba diving': (uid) => (
    <VocabSvgCanvas bg="#0369a1">
      <defs>
        <linearGradient id={`${uid}-ocean`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-ocean)`} />
      {/* Sunlit caustic beams from far above */}
      <polygon points="48,0 88,0 128,192 72,192" fill="#ffffff" opacity="0.08" />
      <polygon points="168,0 202,0 248,192 204,192" fill="#ffffff" opacity="0.07" />

      {/* Coral reef & seabed at bottom */}
      <path d="M 0 166 Q 96 154 204 164 T 304 158 L 304 192 L 0 192 Z" fill="#eab308" opacity="0.35" />
      <path
        d="M 48 180 L 48 152 M 48 166 L 36 154 M 48 162 L 60 150"
        stroke="#fb7185"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Tiny orange reef fish */}
      <path d="M 248 144 Q 260 136 270 144 L 278 138 L 278 150 L 270 144 Q 260 152 248 144 Z" fill="#fb923c" />

      {/* Rising compressed-air bubbles */}
      <g className="vv-anim-steam">
        <circle cx="218" cy="74" r="4.5" fill="#e0f2fe" opacity="0.85" />
        <circle cx="226" cy="58" r="6" fill="#e0f2fe" opacity="0.75" />
      </g>
      <g className="vv-anim-steam-2">
        <circle cx="214" cy="48" r="3.5" fill="#e0f2fe" opacity="0.8" />
        <circle cx="224" cy="34" r="5" fill="#e0f2fe" opacity="0.7" />
      </g>

      {/* Deep-water diver in wetsuit with yellow SCUBA air cylinder tank & fins */}
      <g className="vv-box vv-anim-float">
        {/* Long yellow split fins */}
        <polygon points="56,104 26,92 30,108 56,110" fill="#facc15" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="62,114 32,116 34,130 62,120" fill="#eab308" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        {/* Wetsuit legs & torso */}
        <path d="M 56 108 L 116 102 L 178 96" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" />
        <line x1="124" y1="101" x2="168" y2="97" stroke="#38bdf8" strokeWidth="3" />
        {/* Yellow compressed-air SCUBA tank on back + regulator hose */}
        <rect x="122" y="72" width="46" height="16" rx="8" fill="#facc15" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="166" y="76" width="8" height="8" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 174 80 Q 214 72 206 98" fill="none" stroke="#1e293b" strokeWidth="2.4" />
        {/* Head, dive mask & mouthpiece */}
        <circle cx="196" cy="94" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="196" y="87" width="14" height="9" rx="3" fill="#7dd3fc" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="206" cy="100" r="3.5" fill="#334155" />
      </g>
    </VocabSvgCanvas>
  ),

  'snorkeling / snorkelling': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Split view: bright sunny air at top (y < 68), shallow clear reef below */}
      <rect x="0" y="68" width="304" height="124" fill="#38bdf8" opacity="0.48" />
      <path d="M 0 68 Q 38 62 76 68 T 152 68 T 228 68 T 304 68" fill="none" stroke="#0284c7" strokeWidth="2.8" />

      {/* Shallow coral & starfish on sandy bottom */}
      <path d="M 0 170 Q 152 158 304 168 L 304 192 L 0 192 Z" fill="#fde68a" />
      <polygon
        points="214,162 218,170 227,171 220,176 222,185 214,180 206,185 208,176 201,171 210,170"
        fill="#fb7185"
        stroke="#be123c"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M 82 174 C 72 154 96 146 96 164 C 106 148 120 158 108 174 Z" fill="#10b981" stroke="#047857" strokeWidth="1.8" />

      {/* Swimmer floating RIGHT AT THE SURFACE with J-tube snorkel poking into air (NO tank!) */}
      <g className="vv-box vv-anim-float">
        {/* Swim fins at surface */}
        <polygon points="62,74 34,66 36,80 62,80" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
        {/* Legs, swim trunks & bare back at water surface */}
        <path d="M 62 76 L 122 74 L 182 74" fill="none" stroke="#1e2f47" strokeWidth="15.5" strokeLinecap="round" />
        <path d="M 62 76 L 122 74 L 182 74" fill="none" stroke="#fbd3b4" strokeWidth="11" strokeLinecap="round" />
        <rect x="114" y="67" width="26" height="14" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
        {/* Face-down head looking down through mask */}
        <circle cx="196" cy="76" r="11.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="192" y="80" width="14" height="8" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
        {/* Signature J-shaped breathing snorkel rising ABOVE y=68 water surface! */}
        <path
          d="M 198 86 L 212 86 Q 218 86 218 78 L 218 36"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M 198 86 L 212 86 Q 218 86 218 78 L 218 36"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Bright orange dry-top splash guard */}
        <rect x="214" y="30" width="8" height="9" rx="2.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  surfing: () => (
    <VocabSvgCanvas bg="#e8f7ff">
      {/* Giant curling turquoise barrel wave */}
      <path
        d="M 0 192 L 0 54 C 58 24 156 20 198 58 C 154 46 98 68 98 118 C 98 152 158 154 304 138 L 304 192 Z"
        fill="#0284c7"
      />
      <path
        d="M 16 62 C 68 36 146 34 198 58 C 176 68 158 64 146 56"
        fill="#ffffff"
        stroke="#0369a1"
        strokeWidth="2"
        strokeLinejoin="round"
        className="vv-anim-wave"
      />
      <circle cx="188" cy="58" r="9" fill="#ffffff" />
      <circle cx="204" cy="64" r="7" fill="#ffffff" />

      {/* Surfer carving across the wave on a pointed surfboard */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(14 176 126)">
          {/* Pointed surfboard with racing stripe */}
          <path
            d="M 118 134 Q 178 116 244 132 Q 178 148 118 134 Z"
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="128" y1="134" x2="234" y2="133" stroke="#ef4444" strokeWidth="3.2" />
        </g>
        {/* Crouched surfer in balance stance */}
        <circle cx="176" cy="72" r="9" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 146 86 L 174 84 L 204 78" fill="none" stroke="#1e2f47" strokeWidth="8.4" strokeLinecap="round" />
        <path d="M 146 86 L 174 84 L 204 78" fill="none" stroke="#dfa378" strokeWidth="4.8" strokeLinecap="round" />
        <path d="M 166 84 L 182 84 L 184 106 L 164 106 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 168 106 L 154 126 M 180 106 L 196 130" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  swimming: () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Olympic multi-lane swimming pool deck & lanes */}
      <rect x="0" y="0" width="48" height="192" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="48" y="0" width="256" height="192" fill="#38bdf8" />
      {/* Dark pool-floor T-lines */}
      {[48, 96, 144].map((ly) => (
        <g key={ly}>
          <line x1="82" y1={ly} x2="290" y2={ly} stroke="#0369a1" strokeWidth="4" opacity="0.35" />
          <line x1="82" y1={ly - 7} x2="82" y2={ly + 7} stroke="#0369a1" strokeWidth="4" opacity="0.35" />
        </g>
      ))}
      {/* Beaded red-and-white floating lane ropes */}
      {[24, 72, 120, 168].map((ry) => (
        <g key={ry}>
          <line x1="48" y1={ry} x2="304" y2={ry} stroke="#ffffff" strokeWidth="4.5" />
          <line x1="48" y1={ry} x2="304" y2={ry} stroke="#ef4444" strokeWidth="4.5" strokeDasharray="8 8" />
        </g>
      ))}
      {/* Starting blocks with numbers 1, 2, 3 */}
      {[
        [48, '1'],
        [96, '2'],
        [144, '3'],
      ].map(([by, num]) => (
        <g key={num}>
          <rect x="18" y={by - 11} width="24" height="22" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <text x="30" y={by + 4} textAnchor="middle" fill="#1e2f47" fontSize="10.5" fontWeight="800">
            {num}
          </text>
        </g>
      ))}

      {/* Swimmers racing down the lanes with white foam wakes */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 122 96 L 172 96" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="186" cy="96" rx="14" ry="7" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="202" cy="96" r="6.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 192 90 L 214 86 M 190 102 L 174 106" stroke="#fbd3b4" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-slide-right">
        <path d="M 96 48 L 138 48" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
        <ellipse cx="150" cy="48" rx="13" ry="6.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.9" />
        <circle cx="165" cy="48" r="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.9" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Adventure, wheels, and winter sports (13 terms)
     ------------------------------------------------------------------------ */

  'rappelling / abseiling (mainly UK)': () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Vertical granite cliff face on left */}
      <polygon
        points="0,0 108,0 116,44 104,96 114,148 106,192 0,192"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 32 36 L 78 52 M 24 114 L 84 128" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />

      {/* Top anchor bolt & vertical orange rappelling rope */}
      <circle cx="102" cy="18" r="5.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <line x1="158" y1="18" x2="102" y2="18" stroke="#f97316" strokeWidth="3" />
      <line x1="158" y1="18" x2="158" y2="186" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" />

      {/* Clear downward descent arrow */}
      <DirectionArrow x1={232} y1={56} x2={232} y2={132} color="#285bcc" width={3.2} head={9} />

      {/* Climber leaning perpendicular (feet flat on vertical wall) descending rope */}
      <g className="vv-box vv-anim-slide-down">
        {/* Legs braced horizontally against cliff wall */}
        <path d="M 156 104 L 110 108 M 156 112 L 112 120" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        {/* Harness, torso leaned back & helmeted head */}
        <path
          d="M 156 108 L 184 82 L 194 90 L 164 116 Z"
          fill="#0d9488"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="158" cy="106" r="4.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 180 86 L 158 96" stroke="#fbd3b4" strokeWidth="4.8" strokeLinecap="round" />
        <circle cx="194" cy="74" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 185 72 A 10 10 0 0 1 204 75 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'bungee jumping': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Deep canyon walls & winding river far below */}
      <polygon points="0,78 58,96 78,192 0,192" fill="#94a3b8" opacity="0.55" />
      <polygon points="304,78 246,96 226,192 304,192" fill="#94a3b8" opacity="0.55" />
      <path d="M 78 174 Q 152 162 226 174 L 226 192 L 78 192 Z" fill="#38bdf8" />

      {/* High steel arch bridge truss across top */}
      <rect x="0" y="16" width="304" height="12" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 18 28 Q 152 2 286 28" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="136" y="28" width="32" height="10" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Elastic coiled bungee cord + head-first jumper rebounding */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 152 38 Q 160 50 152 60 Q 144 70 152 80 Q 160 90 152 100"
          fill="none"
          stroke="#16a34a"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Ankle harness & inverted head-first jumper */}
        <rect x="145" y="96" width="14" height="6" rx="2" fill="#1e293b" />
        <path d="M 148 102 L 146 122 M 156 102 L 158 122" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="142" y="120" width="20" height="22" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Spread-eagle arms */}
        <path d="M 118 130 L 142 134 M 186 130 L 162 134" stroke="#1e2f47" strokeWidth="8.2" strokeLinecap="round" />
        <path d="M 118 130 L 142 134 M 186 130 L 162 134" stroke="#fbd3b4" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="152" cy="152" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  cycling: () => (
    <VocabSvgCanvas bg="#eff7ff">
      {/* Rolling green hills & asphalt road */}
      <path d="M 0 128 Q 92 106 196 124 T 304 116 L 304 152 L 0 152 Z" fill="#86efac" />
      <rect x="0" y="148" width="304" height="44" fill="#475569" />
      <g className="vv-anim-slide-left">
        <line x1="24" y1="170" x2="296" y2="170" stroke="#fde047" strokeWidth="3" strokeDasharray="18 16" />
      </g>

      {/* Speed streaks */}
      <line x1="34" y1="88" x2="72" y2="88" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="26" y1="104" x2="62" y2="104" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />

      {/* Spinning spoked road wheels */}
      {[106, 204].map((wx) => (
        <g key={wx} className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${wx}px 134px` }}>
          <circle cx={wx} cy="134" r="25" fill="none" stroke="#1e2f47" strokeWidth="4.2" />
          <circle cx={wx} cy="134" r="21" fill="none" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1={wx - 21} y1="134" x2={wx + 21} y2="134" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1={wx} y1="113" x2={wx} y2="155" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1={wx - 15} y1="119" x2={wx + 15} y2="149" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1={wx + 15} y1="119" x2={wx - 15} y2="149" stroke="#94a3b8" strokeWidth="1.5" />
        </g>
      ))}

      {/* Road bike diamond frame & aero cyclist */}
      <polygon
        points="106,134 148,134 176,98 132,98"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <line x1="176" y1="98" x2="204" y2="134" stroke="#2563eb" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 172 90 L 194 90 Q 204 90 202 100 Q 198 106 190 104" fill="none" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="126" y1="88" x2="138" y2="88" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />

      {/* Crouched cyclist in aero helmet & yellow jersey */}
      <path d="M 134 86 L 154 114 L 148 134" fill="none" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 134 86 L 154 114 L 148 134" fill="none" stroke="#fbd3b4" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M 126 84 C 132 66 158 62 174 72 L 166 84 L 136 88 Z"
        fill="#fbbf24"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 168 76 L 192 92" stroke="#fbd3b4" strokeWidth="4.8" strokeLinecap="round" />
      <circle cx="182" cy="64" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 170 62 C 174 51 192 52 194 62 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'hang gliding': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Distant alpine peaks at bottom */}
      <polygon points="0,192 54,136 116,192" fill="#94a3b8" />
      <polygon points="84,192 162,126 244,192" fill="#64748b" />
      <polygon points="144,142 162,126 180,142 168,140 156,144" fill="#ffffff" />
      <polygon points="204,192 268,140 304,174 304,192" fill="#94a3b8" />

      {/* Rigid delta-wing triangular hang glider + prone pilot suspended beneath */}
      <g className="vv-box vv-anim-float">
        {/* Control A-frame bar */}
        <polygon points="152,66 132,110 172,110" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Prone (belly-down horizontal) pilot pod */}
        <path
          d="M 116 98 L 168 94 C 176 94 176 104 166 105 L 116 106 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        <circle cx="176" cy="98" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 170 96 A 7 7 0 0 1 183 96 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

        {/* Sharp swept delta wing */}
        <polygon
          points="178,34 52,82 142,68 248,84"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon points="178,34 86,76 142,68 218,78" fill="#fbbf24" opacity="0.85" />
        <line x1="178" y1="34" x2="142" y2="68" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  paragliding: () => (
    <VocabSvgCanvas bg="#ecf6ff">
      {/* Green alpine hills below */}
      <path d="M 0 162 Q 88 138 184 156 T 304 148 L 304 192 L 0 192 Z" fill="#4ade80" />
      <path d="M 0 174 Q 124 154 304 168 L 304 192 L 0 192 Z" fill="#16a34a" />

      {/* Arched cellular banana-shaped ram-air paraglider canopy + seated upright pilot */}
      <g className="vv-box vv-anim-float">
        {/* Fan of suspension lines */}
        {[82, 108, 134].map((lx) => (
          <line key={lx} x1={lx} y1="54" x2="144" y2="112" stroke="#64748b" strokeWidth="1.3" />
        ))}
        {[170, 196, 222].map((lx) => (
          <line key={lx} x1={lx} y1="54" x2="160" y2="112" stroke="#64748b" strokeWidth="1.3" />
        ))}

        {/* Curved cellular ram-air canopy */}
        <path
          d="M 64 62 C 88 18 216 18 240 62 C 208 46 96 46 64 62 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M 108 51 C 128 28 176 28 196 51 C 172 47 132 47 108 51 Z"
          fill="#38bdf8"
        />
        {[94, 118, 140, 164, 186, 210].map((cx) => (
          <line key={cx} x1={cx} y1="30" x2={cx} y2="51" stroke="#1e2f47" strokeWidth="1.5" opacity="0.55" />
        ))}

        {/* Upright seated pilot in seat harness */}
        <path d="M 142 114 L 162 114 L 164 134 L 140 134 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 148 134 L 142 146 M 156 134 L 162 146" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="152" cy="102" r="7.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 144 101 A 8 8 0 0 1 160 101 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'rock climbing': () => (
    <VocabSvgCanvas bg="#f3f7fc">
      {/* Steep craggy rock face on right studded with colorful holds */}
      <polygon
        points="134,0 304,0 304,192 106,192 118,136 108,84"
        fill="#a8a29e"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="184,0 304,0 304,192 166,192 182,118" fill="#78716c" opacity="0.45" />
      {/* Colorful climbing holds */}
      <circle cx="148" cy="36" r="5.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="164" cy="64" r="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="136" cy="96" r="5.5" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="158" cy="134" r="6" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="130" cy="160" r="5.5" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Upward ascent arrow */}
      <DirectionArrow x1={62} y1={138} x2={62} y2={54} color="#16a34a" width={3.2} head={9} />

      {/* Climber reaching UPWARD for high yellow hold */}
      <g className="vv-box vv-anim-slide-up">
        <line x1="138" y1="118" x2="128" y2="192" stroke="#3b82f6" strokeWidth="2.2" />
        {/* Stemmed climbing legs */}
        <path d="M 136 118 L 156 132 M 132 118 L 128 156" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        {/* Torso & chalk bag */}
        <rect x="126" y="88" width="18" height="30" rx="5" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="123" cy="114" r="4.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        {/* High reaching right arm & left hand on hold */}
        <path d="M 142 92 L 162 66 M 128 94 L 136 96" stroke="#fbd3b4" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M 142 92 L 162 66" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="135" cy="76" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 126 75 A 9 9 0 0 1 144 75 Z" fill="#0ea5e9" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'roller-skating': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <rect x="0" y="156" width="304" height="36" fill="#f1f5f9" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#cbd5e1" strokeWidth="2.4" />

      {/* Retro high-top QUAD roller skate boot with 4 urethane wheels + toe-stop */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="48" y1="126" x2="78" y2="126" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="56" y1="138" x2="82" y2="138" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" />

        {/* Back-side peeking quad wheels */}
        <circle cx="128" cy="141" r="13" fill="#be185d" />
        <circle cx="188" cy="141" r="13" fill="#be185d" />

        {/* Aluminum chassis & front rubber toe-stop */}
        <rect x="104" y="122" width="96" height="9" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="200,126 216,132 212,144 198,136" fill="#0ea5e9" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Classic white high-top boot with retro stripes & laces */}
        <path
          d="M 102 44 L 146 44 L 152 86 L 198 100 C 210 104 210 122 198 122 L 102 122 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 102 74 L 136 96 M 102 86 L 132 106" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        {[56, 68, 80].map((ly) => (
          <line key={ly} x1="138" y1={ly} x2="150" y2={ly} stroke="#0ea5e9" strokeWidth="2.4" strokeLinecap="round" />
        ))}

        {/* Front-side spinning quad wheels */}
        {[118, 178].map((wx) => (
          <g key={wx} className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${wx}px 142px` }}>
            <circle cx={wx} cy="142" r="14" fill="#ec4899" stroke="#1e2f47" strokeWidth="2.4" />
            <circle cx={wx} cy="142" r="6" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
            <line x1={wx - 5} y1="142" x2={wx + 5} y2="142" stroke="#1e2f47" strokeWidth="1.6" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  skateboarding: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Concrete skatepark quarter-pipe ramp & coping */}
      <path d="M 0 92 Q 36 160 144 164 L 304 164 L 304 192 L 0 192 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="4" cy="92" r="5" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />

      {/* Complete skateboarder popping mid-air ollie above quarter-pipe ramp */}
      <GroundShadow cx={166} cy={168} rx={54} ry={6.5} opacity={0.16} />
      <g className="vv-box vv-anim-bounce">
        <g transform="rotate(-14 166 116)">
          {/* Full skater body: head with skate helmet, hoodie, outstretched balance arms & bent knees */}
          <path d="M 118 66 L 152 62 L 198 54" fill="none" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
          <path d="M 118 66 L 152 62 L 198 54" fill="none" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
          {/* Bent skate jeans legs */}
          <path d="M 148 84 L 132 98 L 136 116 M 166 84 L 182 96 L 186 114" fill="none" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 148 84 L 132 98 L 136 116 M 166 84 L 182 96 L 186 114" fill="none" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Hoodie torso */}
          <path d="M 144 54 L 172 54 L 170 86 L 144 86 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
          {/* Head + helmet */}
          <circle cx="158" cy="39" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
          <path d="M 147 38 A 11.5 11.5 0 0 1 169 38 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
          {/* Canvas skate sneakers on grip tape */}
          <rect x="124" y="111" width="24" height="9.5" rx="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.1" />
          <rect x="174" y="111" width="24" height="9.5" rx="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.1" />

          {/* Double-kicktail skateboard deck */}
          <path
            d="M 96 116 L 114 124 L 214 124 L 232 116"
            fill="none"
            stroke="#1e2f47"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 98 117 L 114 124 L 214 124 L 230 117"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Metal trucks & street wheels */}
          <rect x="124" y="126" width="12" height="6" fill="#64748b" stroke="#1e2f47" strokeWidth="1.6" />
          <rect x="192" y="126" width="12" height="6" fill="#64748b" stroke="#1e2f47" strokeWidth="1.6" />
          <circle cx="130" cy="136" r="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="198" cy="136" r="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  skating: () => (
    <VocabSvgCanvas bg="#edf7ff">
      {/* Frosted ice rink surface with figure-8 ice tracings */}
      <rect x="0" y="142" width="304" height="50" fill="#bae6fd" />
      <path d="M 24 166 Q 112 148 188 166 T 292 162" fill="none" stroke="#ffffff" strokeWidth="2.6" />
      <polygon points="84,142 132,142 96,192 48,192" fill="#ffffff" opacity="0.45" />

      {/* Gentle snowflakes */}
      <circle cx="58" cy="48" r="3.5" fill="#93c5fd" className="vv-anim-snow" />
      <circle cx="244" cy="58" r="3.5" fill="#93c5fd" className="vv-anim-snow-2" />

      {/* Sleek white leather figure ICE SKATE boot with gleaming steel blade */}
      <g className="vv-box vv-anim-slide-right">
        {/* Ice crystal spray at heel */}
        <path d="M 68 144 L 86 146 M 74 136 L 88 142" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        {/* Steel blade + stanchions + toe-picks */}
        <rect x="112" y="126" width="8" height="14" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="180" y="126" width="8" height="14" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <path
          d="M 94 142 L 204 142 Q 220 142 222 128"
          fill="none"
          stroke="#64748b"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 94 142 L 204 142 Q 220 142 222 128"
          fill="none"
          stroke="#f8fafc"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Leather figure boot + brown heel */}
        <rect x="102" y="118" width="28" height="10" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
        <path
          d="M 104 42 L 148 42 L 154 84 L 202 100 C 214 104 212 124 198 124 L 130 124 L 130 118 L 104 118 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {[54, 66, 78].map((ly) => (
          <line key={ly} x1="140" y1={ly} x2="152" y2={ly} stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  skiing: () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Steep snowy mountain slope + evergreen pines */}
      <polygon points="0,48 304,162 304,192 0,192" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <polygon points="44,34 28,68 60,68" fill="#15803d" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="258,92 242,128 274,128" fill="#15803d" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Downhill skier on TWO parallel skis with TWO ski poles */}
      <g className="vv-box vv-anim-slide-right">
        <g transform="rotate(20 154 104)">
          {/* Twin ski tracks */}
          <line x1="64" y1="126" x2="110" y2="126" stroke="#bae6fd" strokeWidth="2.8" />
          <line x1="68" y1="134" x2="114" y2="134" stroke="#bae6fd" strokeWidth="2.8" />
          {/* Two long parallel skis with upturned tips */}
          <path d="M 102 122 L 206 122 Q 218 122 222 112" fill="none" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 108 130 L 212 130 Q 224 130 228 120" fill="none" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" />

          {/* Skier legs, red jacket, helmet & goggles */}
          <path d="M 142 96 L 158 112 L 148 126" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M 136 96 L 154 70 L 172 78 L 156 102 Z"
            fill="#ef4444"
            stroke="#1e2f47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="170" cy="60" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 160 58 A 10 10 0 0 1 180 60 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="170" y="57" width="10" height="5.5" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />

          {/* Two ski poles with snow baskets */}
          <line x1="160" y1="84" x2="106" y2="96" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="112" y1="91" x2="110" y2="99" stroke="#1e2f47" strokeWidth="2.4" />
          <line x1="166" y1="90" x2="112" y2="104" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  skydiving: () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Far-below patchwork green/gold fields & fluffy white clouds */}
      <rect x="0" y="164" width="304" height="28" fill="#86efac" />
      <polygon points="48,164 118,164 98,192 24,192" fill="#fde68a" opacity="0.75" />
      <polygon points="184,164 258,164 278,192 198,192" fill="#4ade80" opacity="0.75" />
      <g fill="#ffffff" opacity="0.88">
        <circle cx="56" cy="118" r="14" />
        <circle cx="72" cy="116" r="18" />
        <circle cx="88" cy="120" r="12" />
        <circle cx="242" cy="54" r="13" />
        <circle cx="258" cy="52" r="16" />
      </g>

      {/* Upward rushing freefall wind lines */}
      <g className="vv-anim-slide-up" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round">
        <line x1="68" y1="78" x2="68" y2="48" />
        <line x1="232" y1="108" x2="232" y2="76" />
        <line x1="112" y1="138" x2="112" y2="114" />
      </g>

      {/* Skydiver in classic belly-to-earth arched X-spread freefall */}
      <g className="vv-box vv-anim-float">
        {/* Parachute container rig on back */}
        <rect x="136" y="66" width="32" height="18" rx="5" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        {/* Jumpsuit torso */}
        <rect x="132" y="76" width="40" height="22" rx="8" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.3" />
        {/* Arched arms & bent knees in X-pose */}
        <path d="M 132 82 L 108 66 L 98 52 M 172 82 L 196 66 L 206 52" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 132 82 L 108 66 L 98 52 M 172 82 L 196 66 L 206 52" fill="none" stroke="#f97316" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 136 96 L 114 108 L 104 92 M 168 96 L 190 108 L 200 92" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 136 96 L 114 108 L 104 92 M 168 96 L 190 108 L 200 92" fill="none" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Head + goggles */}
        <circle cx="152" cy="88" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="143" y="85" width="18" height="7" rx="3" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  snowboarding: () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Snowy halfpipe curve */}
      <path d="M 0 148 Q 148 138 304 68 L 304 192 L 0 192 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.2" />
      {/* Powder spray arc */}
      <path d="M 96 142 Q 134 156 176 138" fill="none" stroke="#bae6fd" strokeWidth="6" strokeLinecap="round" />

      {/* Rider standing SIDEWAYS with BOTH feet locked onto ONE wide snowboard (no poles) */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-16 156 108)">
          {/* Single wide rounded twin-tip snowboard */}
          <rect
            x="96"
            y="122"
            width="120"
            height="16"
            rx="8"
            fill="#0d9488"
            stroke="#1e2f47"
            strokeWidth="2.5"
          />
          <path d="M 118 122 L 142 138 M 168 122 L 192 138" stroke="#fde047" strokeWidth="3.5" />

          {/* Both boots strapped sideways into bindings */}
          <path d="M 134 124 L 142 98 M 178 124 L 168 98" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
          {/* Parka jacket + balance arms */}
          <path
            d="M 138 72 L 172 72 L 174 102 L 136 102 Z"
            fill="#7c3aed"
            stroke="#1e2f47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M 112 80 L 138 78 M 198 68 L 172 78" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
          <path d="M 112 80 L 138 78 M 198 68 L 172 78" stroke="#7c3aed" strokeWidth="6" strokeLinecap="round" />
          {/* Beanie & ski goggles */}
          <circle cx="155" cy="57" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
          <path d="M 145 55 A 10 10 0 0 1 165 55 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
          <rect x="147" y="54" width="16" height="6.5" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  bike: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Crisp static studio side-profile of a classic diamond-frame bicycle */}
      <GroundShadow cx={152} cy={162} rx={96} ry={8} opacity={0.12} />

      {/* Rear & front spoked bicycle wheels */}
      {[92, 212].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="126" r="32" fill="none" stroke="#1e293b" strokeWidth="5.5" />
          <circle cx={wx} cy="126" r="27" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={wx - 26}
              y1="126"
              x2={wx + 26}
              y2="126"
              transform={`rotate(${deg} ${wx} 126)`}
              stroke="#94a3b8"
              strokeWidth="1.4"
            />
          ))}
        </g>
      ))}

      {/* Chainstay, seatstay, main diamond frame & front fork */}
      <g fill="none" stroke="#2563eb" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="92,126 146,126 128,80" />
        <polygon points="146,126 190,78 128,80" />
        <line x1="186" y1="68" x2="212" y2="126" />
      </g>
      <g fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="92,126 146,126 128,80" />
        <polygon points="146,126 190,78 128,80" />
        <line x1="186" y1="68" x2="212" y2="126" />
      </g>

      {/* Seatpost + leather saddle */}
      <line x1="128" y1="80" x2="123" y2="66" stroke="#475569" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 108 66 Q 124 62 138 66 Q 126 72 108 66 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Stem, handlebars, grip & bell */}
      <path d="M 186 68 L 182 54 L 198 54" fill="none" stroke="#475569" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="194" y1="54" x2="206" y2="56" stroke="#1e293b" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="188" cy="49" r="3.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Crankset chainring & pedals */}
      <circle cx="146" cy="126" r="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="146" cy="126" r="3.5" fill="#1e2f47" />
      <line x1="146" y1="126" x2="154" y2="142" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="149" y1="142" x2="159" y2="142" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 4: Playing, training, and results (16 terms)
     ------------------------------------------------------------------------ */

  'sport / sports': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={88} ry={8} opacity={0.11} />
      {/* Central athletic shield crest */}
      <path
        d="M 112 42 L 192 42 L 192 98 C 192 128 152 148 152 148 C 152 148 112 128 112 98 Z"
        fill="#dbeafe"
        stroke="#2563eb"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <StarFourPoint cx={152} cy={30} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Crossed tennis racket (top-left) */}
      <g transform="rotate(-34 94 74)">
        <ellipse cx="94" cy="58" rx="18" ry="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="94" y1="38" x2="94" y2="78" stroke="#cbd5e1" strokeWidth="1.3" />
        <line x1="78" y1="58" x2="110" y2="58" stroke="#cbd5e1" strokeWidth="1.3" />
        <rect x="91" y="80" width="6" height="24" rx="2" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Ribbed orange basketball (top-right) */}
      <g>
        <circle cx="206" cy="68" r="22" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="184" y1="68" x2="228" y2="68" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="206" y1="46" x2="206" y2="90" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 191 53 Q 204 68 191 83 M 221 53 Q 208 68 221 83" fill="none" stroke="#1e2f47" strokeWidth="1.7" />
      </g>

      {/* Classic black-and-white soccer ball (bottom-left) */}
      <g>
        <circle cx="114" cy="128" r="23" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="114,118 123,124 120,135 108,135 105,124" fill="#1e293b" />
        <line x1="114" y1="118" x2="114" y2="105" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="123" y1="124" x2="136" y2="120" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="105" y1="124" x2="92" y2="120" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Athletic running shoe + optic tennis ball (bottom-right) */}
      <g>
        <path
          d="M 164 134 L 182 118 L 196 128 L 222 134 C 230 136 230 148 220 148 L 164 148 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <rect x="164" y="143" width="62" height="6" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="176" y1="134" x2="196" y2="140" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="152" cy="90" r="11" fill="#a3e635" stroke="#1e2f47" strokeWidth="2.1" />
      </g>
    </VocabSvgCanvas>
  ),

  coach: () => (
    <VocabSvgCanvas bg="#f3f8fd">
      <GroundShadow cx={152} cy={172} rx={94} ry={8} opacity={0.11} />
      {/* Sideline coach character wearing cap & whistle on lanyard */}
      <g>
        {/* Tracksuit torso */}
        <path
          d="M 52 168 L 58 106 C 60 94 74 90 92 90 C 110 90 124 94 126 106 L 132 168 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 80 90 L 92 108 L 104 90" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        {/* Red lanyard + silver pea whistle + sound rings */}
        <path d="M 78 92 L 92 126 L 106 92" fill="none" stroke="#ef4444" strokeWidth="2.6" />
        <circle cx="92" cy="131" r="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <rect x="96" y="128" width="7" height="5" rx="1.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="106" cy="130" r="10" fill="none" stroke="#f59e0b" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

        {/* Head & coach baseball cap */}
        <circle cx="92" cy="64" r="19" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="86" cy="63" r="2.2" fill="#1e2f47" />
        <circle cx="99" cy="63" r="2.2" fill="#1e2f47" />
        <path d="M 87 72 Q 93 76 98 72" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 72 56 A 20 18 0 0 1 112 56 Z" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 90 56 L 122 58 Q 118 51 102 52 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Tactical play-diagram clipboard with circles & crossed-line X marks (zero <text>!) */}
      <g>
        <rect x="156" y="36" width="114" height="126" rx="10" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
        <rect x="165" y="48" width="96" height="105" rx="5" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
        <rect x="195" y="30" width="36" height="13" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Half-court markings */}
        <line x1="165" y1="100" x2="261" y2="100" stroke="#86efac" strokeWidth="1.8" />
        <circle cx="213" cy="100" r="15" fill="none" stroke="#86efac" strokeWidth="1.8" />
        {/* Tactical play circles & geometric X crosses + curved play arrows */}
        <circle cx="188" cy="128" r="6" fill="none" stroke="#2563eb" strokeWidth="2.6" />
        <circle cx="234" cy="124" r="6" fill="none" stroke="#2563eb" strokeWidth="2.6" />
        <g stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round">
          <line x1="184" y1="68" x2="194" y2="78" />
          <line x1="194" y1="68" x2="184" y2="78" />
          <line x1="228" y1="72" x2="238" y2="82" />
          <line x1="238" y1="72" x2="228" y2="82" />
        </g>
        <path d="M 188 118 Q 190 92 210 74" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeDasharray="4 3" />
        <DirectionArrow x1={234} y1={114} x2={222} y2={88} color="#2563eb" width={2.4} head={6} />
      </g>
    </VocabSvgCanvas>
  ),

  game: () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Stadium floodlight towers left & right */}
      {[38, 266].map((tx, idx) => (
        <g key={tx}>
          <line x1={tx} y1="36" x2={tx} y2="104" stroke="#475569" strokeWidth="3.5" />
          <rect x={tx - 12} y="24" width="24" height="14" rx="3" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
          <line
            x1={tx}
            y1="38"
            x2={idx === 0 ? tx + 34 : tx - 34}
            y2="76"
            stroke="#fef08a"
            strokeWidth="12"
            opacity="0.45"
          />
        </g>
      ))}

      {/* 3D stadium match pitch divided between Blue vs Red opposing sides */}
      <GroundShadow cx={152} cy={170} rx={124} ry={8} opacity={0.12} />
      <polygon
        points="22,158 58,88 246,88 282,158"
        fill="#16a34a"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="32,152 63,93 241,93 272,152" fill="none" stroke="#dcfce7" strokeWidth="2" />
      <line x1="152" y1="93" x2="152" y2="152" stroke="#dcfce7" strokeWidth="2.2" />
      <ellipse cx="152" cy="122" rx="22" ry="11" fill="none" stroke="#dcfce7" strokeWidth="2" />

      {/* Center kickoff pulse + ball */}
      <circle cx="152" cy="122" r="14" fill="none" stroke="#fbbf24" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="122" r="5.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />

      {/* Opposing Blue vs Red team players facing off in live game */}
      {[
        [92, 112, '#2563eb'],
        [114, 134, '#2563eb'],
        [76, 136, '#2563eb'],
        [212, 112, '#ef4444'],
        [190, 134, '#ef4444'],
        [228, 136, '#ef4444'],
      ].map(([px, py, color], i) => (
        <g key={i}>
          <rect x={px - 6} y={py - 6} width="12" height="13" rx="3" fill={color} stroke="#1e2f47" strokeWidth="1.8" />
          <circle cx={px} cy={py - 12} r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  gym: () => (
    <VocabSvgCanvas bg="#f4f7fb">
      {/* Fitness center / gym interior wall mirror & rubber mat floor */}
      <rect x="0" y="142" width="304" height="50" fill="#cbd5e1" />
      <line x1="0" y1="142" x2="304" y2="142" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="32" y="24" width="144" height="72" rx="6" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="2.4" />
      <line x1="56" y1="84" x2="96" y2="36" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <line x1="74" y1="86" x2="110" y2="42" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

      {/* Left dumbbell rack */}
      <path d="M 30 156 L 38 106 L 78 106 L 86 156" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
      <line x1="35" y1="122" x2="81" y2="122" stroke="#334155" strokeWidth="3" />
      <line x1="33" y1="138" x2="83" y2="138" stroke="#334155" strokeWidth="3" />
      {[46, 68].map((dx) => (
        <g key={dx} fill="#1e293b">
          <circle cx={dx} cy="103" r="5" />
          <circle cx={dx} cy="119" r="5.5" />
          <circle cx={dx} cy="135" r="6" />
        </g>
      ))}

      {/* Center weight bench press + loaded Olympic barbell */}
      <line x1="118" y1="88" x2="118" y2="156" stroke="#475569" strokeWidth="4" />
      <line x1="178" y1="88" x2="178" y2="156" stroke="#475569" strokeWidth="4" />
      <line x1="94" y1="94" x2="202" y2="94" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
      {[102, 109, 187, 194].map((bx, i) => (
        <rect
          key={bx}
          x={bx}
          y={i % 2 === 0 ? 78 : 82}
          width="6"
          height={i % 2 === 0 ? 32 : 24}
          rx="2"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="1.8"
        />
      ))}
      <rect x="116" y="130" width="64" height="10" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="130" y1="140" x2="130" y2="162" stroke="#334155" strokeWidth="4" />
      <line x1="166" y1="140" x2="166" y2="162" stroke="#334155" strokeWidth="4" />

      {/* Right motorized treadmill */}
      <polygon points="214,158 278,150 284,158 214,166" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 268 152 L 260 88 L 246 84" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="242" y="76" width="24" height="12" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  lose: () => (
    <VocabSvgCanvas bg="#f4f6fa">
      {/* Scoreboard at top showing 1 : 4 defeat (home side 1 dimmed/coral) */}
      <rect x="86" y="20" width="132" height="52" rx="10" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="98" y="28" width="44" height="36" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
      <rect x="162" y="28" width="44" height="36" rx="6" fill="#334155" />
      <text x="120" y="54" textAnchor="middle" fill="#fca5a5" fontSize="22" fontWeight="800">
        1
      </text>
      <circle cx="152" cy="41" r="2.5" fill="#94a3b8" />
      <circle cx="152" cy="51" r="2.5" fill="#94a3b8" />
      <text x="184" y="54" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">
        4
      </text>

      {/* Downward defeat arrow */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={58} y1={42} x2={58} y2={88} color="#ef4444" width={3.6} head={9} />
      </g>

      {/* Dejected slumped player sitting on ground beside motionless ball */}
      <GroundShadow cx={152} cy={170} rx={82} ry={8} opacity={0.13} />
      <g>
        {/* Slumped jersey back & bent knees */}
        <path
          d="M 108 164 C 104 134 118 112 142 114 L 154 148 L 138 164 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 136 164 L 164 144 L 176 164" fill="none" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        {/* Bowed head resting in hands + gloom droplet */}
        <circle cx="154" cy="108" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 138 122 L 158 116" stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 172 94 Q 176 102 172 106 Q 168 102 172 94 Z" fill="#60a5fa" className="vv-anim-drip" />
        {/* Still ball */}
        <circle cx="206" cy="154" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <polygon points="206,147 212,152 210,159 202,159 200,152" fill="#475569" />
      </g>
    </VocabSvgCanvas>
  ),

  player: () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Stadium turf spotlight circle */}
      <polygon points="104,0 200,0 238,176 66,176" fill="#ffffff" opacity="0.55" />
      <ellipse cx="152" cy="164" rx="74" ry="13" fill="#22a055" stroke="#15803d" strokeWidth="2.2" />

      {/* Confident team athlete in #10 jersey with foot resting on ball */}
      <g>
        {/* Legs & striped socks */}
        <line x1="142" y1="120" x2="138" y2="160" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <line x1="142" y1="120" x2="138" y2="160" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
        <line x1="140" y1="142" x2="138" y2="160" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
        <path d="M 162 120 L 176 132 L 172 144" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 162 120 L 176 132 L 172 144" fill="none" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Ball under right cleat */}
        <circle cx="176" cy="154" r="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <polygon points="176,148 181,152 179,158 173,158 171,152" fill="#1e293b" />

        {/* Athletic shorts & #10 V-neck jersey */}
        <path d="M 134 106 L 170 106 L 172 124 L 154 124 L 152 116 L 150 124 L 132 124 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <path
          d="M 124 68 L 180 68 L 172 108 L 132 108 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon points="144,68 152,78 160,68" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
        <text x="152" y="96" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">
          10
        </text>

        {/* Hands on hips & smiling head */}
        <path d="M 128 72 L 116 88 L 132 98 M 176 72 L 188 88 L 172 98" fill="none" stroke="#1e2f47" strokeWidth="8.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 128 72 L 116 88 L 132 98 M 176 72 L 188 88 L 172 98" fill="none" stroke="#fbd3b4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="152" cy="46" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 138 42 C 140 28 164 28 166 42 Z" fill="#1e293b" />
        <path d="M 147 51 Q 152 55 157 51" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  practice: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Green training ground */}
      <rect x="0" y="96" width="304" height="96" fill="#22a055" />
      <line x1="0" y1="96" x2="304" y2="96" stroke="#15803d" strokeWidth="2.2" />

      {/* Wire basket of extra practice balls in upper-left */}
      <g>
        <circle cx="42" cy="66" r="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="58" cy="66" r="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="50" cy="56" r="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="28,68 72,68 66,98 34,98" fill="#cbd5e1" fillOpacity="0.65" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="42" y1="68" x2="44" y2="98" stroke="#475569" strokeWidth="1.6" />
        <line x1="58" y1="68" x2="56" y2="98" stroke="#475569" strokeWidth="1.6" />
      </g>

      {/* Zigzag slalom drill arrow weaving around 4 orange training cones */}
      <path
        d="M 46 156 C 72 114 102 114 126 146 C 150 178 178 178 202 146 C 224 116 250 118 274 146"
        fill="none"
        stroke="#fef08a"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={258} y1={132} x2={278} y2={148} color="#fef08a" width={3} head={8} />

      {[88, 146, 204, 256].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="150" rx="15" ry="5" fill="#ea580c" stroke="#1e2f47" strokeWidth="2" />
          <polygon points={`${cx},116 ${cx - 11},149 ${cx + 11},149`} fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
          <path d={`M ${cx - 6} 134 L ${cx + 6} 134 L ${cx + 8} 140 L ${cx - 8} 140 Z`} fill="#ffffff" />
        </g>
      ))}

      {/* Dribbling ball practicing along the cone path */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="118" cy="134" r="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <polygon points="118,128 123,132 121,138 115,138 113,132" fill="#1e293b" />
      </g>
    </VocabSvgCanvas>
  ),

  run: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Clean ground horizon & pure action motion lines */}
      <line x1="24" y1="158" x2="280" y2="158" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <DirectionArrow x1={216} y1={96} x2={272} y2={96} color="#285bcc" width={3.6} head={10} />

      {/* Explosive full-stride runner silhouette/figure in pure forward motion */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="46" y1="78" x2="86" y2="78" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="36" y1="98" x2="78" y2="98" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
        {/* Dust puffs at rear takeoff foot */}
        <circle cx="82" cy="152" r="5" fill="#cbd5e1" />
        <circle cx="92" cy="154" r="3.5" fill="#e2e8f0" />

        {/* Back leg extended + front knee driven high */}
        <path d="M 140 106 L 112 128 L 94 148" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 148 106 L 178 112 L 168 144" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="163" y="140" width="18" height="8" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <rect x="86" y="142" width="16" height="8" rx="4" transform="rotate(-35 94 146)" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />

        {/* Forward-leaning athletic shirt & 90-degree pumping arms */}
        <path
          d="M 134 68 L 164 68 L 154 108 L 132 106 Z"
          fill="#2563eb"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 142 74 L 122 86 L 134 98 M 156 74 L 178 88 L 190 74" fill="none" stroke="#1e2f47" strokeWidth="9.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 142 74 L 122 86 L 134 98 M 156 74 L 178 88 L 190 74" fill="none" stroke="#fbd3b4" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="158" cy="48" r="12.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 146 44 C 148 32 168 32 170 44 Z" fill="#1e293b" />
      </g>
    </VocabSvgCanvas>
  ),

  score: () => (
    <VocabSvgCanvas bg="#f3f7fc">
      {/* Electronic stadium scoreboard with glowing 3 : 2 + upward +1 point badge */}
      <GroundShadow cx={152} cy={172} rx={96} ry={8} opacity={0.11} />
      <rect x="52" y="24" width="200" height="86" rx="14" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Left scoring flip card (highlighted green) */}
      <rect x="70" y="38" width="66" height="58" rx="8" fill="#16a34a" stroke="#4ade80" strokeWidth="2.4" />
      <line x1="70" y1="67" x2="136" y2="67" stroke="#15803d" strokeWidth="2" />
      <text x="103" y="79" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800">
        3
      </text>

      {/* Center colon */}
      <circle cx="152" cy="57" r="3.5" fill="#fbbf24" />
      <circle cx="152" cy="77" r="3.5" fill="#fbbf24" />

      {/* Right flip card */}
      <rect x="168" y="38" width="66" height="58" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2.2" />
      <line x1="168" y1="67" x2="234" y2="67" stroke="#0f172a" strokeWidth="2" />
      <text x="201" y="79" textAnchor="middle" fill="#e2e8f0" fontSize="34" fontWeight="800">
        2
      </text>

      {/* Floating +1 point pill */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="24" y="36" width="38" height="24" rx="12" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="43" y="53" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">
          +1
        </text>
      </g>

      {/* Ball rippling into goal net below scoreboard */}
      <path d="M 88 128 L 216 128 L 206 166 L 98 166 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {[112, 136, 160, 184].map((nx) => (
        <line key={nx} x1={nx} y1="128" x2={nx} y2="166" stroke="#cbd5e1" strokeWidth="1.5" />
      ))}
      <line x1="93" y1="147" x2="211" y2="147" stroke="#cbd5e1" strokeWidth="1.5" />
      <circle cx="152" cy="148" r="14" fill="#fb923c" stroke="#1e2f47" strokeWidth="2.3" />
      <StarFourPoint cx={122} cy={144} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={142} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  season: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={114} ry={8} opacity={0.11} />
      {/* Multi-month sports season schedule calendar + seasonal emblems -> Championship cup */}
      <rect x="24" y="28" width="194" height="134" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 24 42 Q 24 28 38 28 L 204 28 Q 218 28 218 42 L 218 62 L 24 62 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      {[56, 121, 186].map((rx) => (
        <rect key={rx} x={rx - 4} y="19" width="8" height="16" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Four seasonal icons in header: sprout, sun, leaf, snowflake */}
      <circle cx="52" cy="46" r="6" fill="#4ade80" />
      <circle cx="98" cy="46" r="6.5" fill="#fbbf24" />
      <polygon points="144,39 150,47 144,53 138,47" fill="#f97316" />
      <StarFourPoint cx={190} cy={46} r={6.5} fill="#bae6fd" />

      {/* Schedule grid cells with match-day markers */}
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2].map((row) => {
          const gx = 38 + col * 44
          const gy = 72 + row * 27
          const isMatch = (col + row) % 2 === 0
          return (
            <g key={`${col}-${row}`}>
              <rect
                x={gx}
                y={gy}
                width="34"
                height="20"
                rx="4"
                fill={isMatch ? '#dbeafe' : '#f1f5f9'}
                stroke={isMatch ? '#3b82f6' : '#cbd5e1'}
                strokeWidth="1.6"
              />
              {isMatch && <circle cx={gx + 17} cy={gy + 10} r="4.5" fill="#2563eb" />}
            </g>
          )
        }),
      )}

      {/* Progression arrow from season schedule to end-of-season trophy */}
      <DirectionArrow x1={218} y1={112} x2={244} y2={112} color="#f59e0b" width={3.2} head={8} />
      <g className="vv-box vv-anim-float">
        <path
          d="M 248 84 L 284 84 L 280 112 C 278 124 254 124 252 112 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="266" y1="121" x2="266" y2="134" stroke="#d97706" strokeWidth="5" />
        <rect x="254" y="134" width="24" height="8" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  swim: () => (
    <VocabSvgCanvas bg="#e6f7ff">
      {/* Dynamic action verb: close-up freestyle front-crawl swimmer slicing forward */}
      <rect x="0" y="98" width="304" height="94" fill="#0ea5e9" opacity="0.65" />
      <DirectionArrow x1={218} y1={52} x2={274} y2={52} color="#0284c7" width={3.4} head={9} />

      {/* Kick splash droplets */}
      <circle cx="52" cy="84" r="4" fill="#ffffff" />
      <circle cx="66" cy="76" r="3" fill="#bae6fd" />

      {/* Swimmer body, swim cap, goggles & rotating overhead stroke arm */}
      <g>
        <path d="M 64 102 L 178 96" stroke="#fbd3b4" strokeWidth="14" strokeLinecap="round" />
        <rect x="108" y="89" width="32" height="16" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
        {/* Extended lead arm */}
        <path d="M 182 98 L 238 100" stroke="#1e2f47" strokeWidth="10.8" strokeLinecap="round" />
        <path d="M 182 98 L 238 100" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" />
        {/* Head in yellow swim cap + goggles */}
        <circle cx="192" cy="88" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 179 86 A 13.5 13.5 0 0 1 205 86 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="199" cy="88" rx="5" ry="3.2" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Overhead freestyle windmill arm */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '164px 92px' }}>
          <path
            d="M 164 92 L 152 62 L 184 54"
            fill="none"
            stroke="#1e2f47"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 164 92 L 152 62 L 184 54"
            fill="none"
            stroke="#fbd3b4"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Foreground wave crest */}
      <path
        d="M 0 104 Q 38 94 76 104 T 152 104 T 228 104 T 304 104"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
    </VocabSvgCanvas>
  ),

  team: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} opacity={0.12} />
      {/* Team shield crest above unified lineup */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 136 18 L 168 18 L 168 38 C 168 48 152 56 152 56 C 152 56 136 48 136 38 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        <StarFourPoint cx={152} cy={35} r={7} fill="#ffffff" />
      </g>

      {/* Linking arms across shoulders */}
      <line x1="62" y1="104" x2="242" y2="104" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <line x1="62" y1="104" x2="242" y2="104" stroke="#2563eb" strokeWidth="9.5" strokeLinecap="round" />

      {/* Five teammates side-by-side in matching blue-and-gold team uniforms */}
      {[
        [68, '#fbd3b4'],
        [110, '#dfa378'],
        [152, '#fbd3b4'],
        [194, '#dfa378'],
        [236, '#fbd3b4'],
      ].map(([px, skin], idx) => (
        <g key={px}>
          <line x1={px - 6} y1="140" x2={px - 6} y2="166" stroke={skin} strokeWidth="5.5" strokeLinecap="round" />
          <line x1={px + 6} y1="140" x2={px + 6} y2="166" stroke={skin} strokeWidth="5.5" strokeLinecap="round" />
          <rect x={px - 13} y="132" width="26" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <rect x={px - 15} y="98" width="30" height="36" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1={px - 14} y1="114" x2={px + 14} y2="114" stroke="#fbbf24" strokeWidth="4" />
          <circle cx={px} cy="78" r="12.5" fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
          <path d={`M ${px - 11} 74 C ${px - 9} 62 ${px + 9} 62 ${px + 11} 74 Z`} fill={idx % 2 === 0 ? '#1e293b' : '#78350f'} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  tie: () => (
    <VocabSvgCanvas bg="#f4f7fc">
      {/* Stadium scoreboard displaying equal 2 : 2 score + pulsing = badge */}
      <rect x="64" y="20" width="176" height="58" rx="12" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="78" y="30" width="52" height="38" rx="6" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
      <rect x="174" y="30" width="52" height="38" rx="6" fill="#ef4444" stroke="#fca5a5" strokeWidth="2" />
      <text x="104" y="56" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800">
        2
      </text>
      <text x="200" y="56" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800">
        2
      </text>
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="49" r="15" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="145" y1="45.5" x2="159" y2="45.5" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <line x1="145" y1="52.5" x2="159" y2="52.5" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Level turf & Blue vs Red players shaking hands evenly at center line */}
      <rect x="28" y="160" width="248" height="12" rx="6" fill="#22a055" stroke="#1e2f47" strokeWidth="2" />
      <line x1="152" y1="92" x2="152" y2="160" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />

      {/* Left Blue player */}
      <rect x="96" y="116" width="28" height="44" rx="6" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="110" cy="98" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Right Red player */}
      <rect x="180" y="116" width="28" height="44" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="194" cy="98" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Equal handshake in exact center */}
      <path d="M 124 128 L 152 132 L 180 128" fill="none" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 124 128 L 152 132 L 180 128" fill="none" stroke="#fbd3b4" strokeWidth="5.6" strokeLinecap="round" />
      <circle cx="152" cy="132" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  tournament: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Symmetrical 8-team knockout tournament bracket converging on central trophy */}
      {/* Left bracket tree */}
      <g fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 46 38 L 76 38 L 76 58 L 46 58" />
        <path d="M 46 134 L 76 134 L 76 154 L 46 154" />
        <path d="M 76 48 L 106 48 L 106 144 L 76 144" />
        {/* Right bracket tree */}
        <path d="M 258 38 L 228 38 L 228 58 L 258 58" />
        <path d="M 258 134 L 228 134 L 228 154 L 258 154" />
        <path d="M 228 48 L 198 48 L 198 144 L 228 144" />
      </g>

      {/* Highlighted winning path from left & right into the final */}
      <path
        d="M 46 38 L 76 38 L 76 48 L 106 48 L 106 96 L 128 96"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 258 154 L 228 154 L 228 144 L 198 144 L 198 96 L 176 96"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 8 colored team seed shields */}
      {[
        [38, 38, '#2563eb'],
        [38, 58, '#16a34a'],
        [38, 134, '#f97316'],
        [38, 154, '#7c3aed'],
        [266, 38, '#0ea5e9'],
        [266, 58, '#eab308'],
        [266, 134, '#ec4899'],
        [266, 154, '#ef4444'],
      ].map(([sx, sy, col], idx) => (
        <circle key={idx} cx={sx} cy={sy} r="8" fill={col} stroke="#1e2f47" strokeWidth="2" />
      ))}

      {/* Central championship cup in the grand final */}
      <circle cx="152" cy="96" r="32" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
      <circle cx="152" cy="96" r="34" fill="none" stroke="#fbbf24" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 136 76 L 168 76 L 164 100 C 162 110 142 110 140 100 Z"
        fill="#fbbf24"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 136 80 C 128 80 128 94 138 94 M 168 80 C 176 80 176 94 166 94" fill="none" stroke="#d97706" strokeWidth="2.4" />
      <line x1="152" y1="108" x2="152" y2="117" stroke="#d97706" strokeWidth="4.5" />
      <rect x="140" y="116" width="24" height="6" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  win: () => (
    <VocabSvgCanvas bg="#fffdf5">
      <GroundShadow cx={152} cy={176} rx={106} ry={7} opacity={0.12} />
      {/* Confetti & celebratory stars */}
      <StarFourPoint cx={74} cy={44} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={230} cy={40} r={9} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <rect x="96" y="28" width="8" height="4" rx="1" transform="rotate(25 100 30)" fill="#3b82f6" />
      <rect x="204" y="56" width="8" height="4" rx="1" transform="rotate(-30 208 58)" fill="#ef4444" />
      <rect x="64" y="76" width="8" height="4" rx="1" transform="rotate(40 68 78)" fill="#16a34a" />

      {/* 3-step victory podium (2, 1, 3 numerals only) */}
      <rect x="58" y="138" width="60" height="36" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
      <text x="88" y="162" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="800">
        2
      </text>
      <rect x="186" y="146" width="60" height="28" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2.3" />
      <text x="216" y="166" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">
        3
      </text>
      <rect x="118" y="120" width="68" height="54" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="152" cy="147" r="14" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <text x="152" y="153" textAnchor="middle" fill="#1e2f47" fontSize="17" fontWeight="800">
        1
      </text>

      {/* Champion standing atop #1 hoisting gleaming gold trophy overhead */}
      <g>
        <rect x="136" y="84" width="32" height="36" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        {/* Gold medal on ribbon */}
        <path d="M 144 84 L 152 100 L 160 84" fill="none" stroke="#ffffff" strokeWidth="2.2" />
        <circle cx="152" cy="103" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="152" cy="68" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 147 72 Q 152 76 157 72" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        {/* Raised victory arms + bouncing golden cup */}
        <path d="M 138 88 L 126 56 M 166 88 L 178 56" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 138 88 L 126 56 M 166 88 L 178 56" stroke="#fbd3b4" strokeWidth="5.6" strokeLinecap="round" />

        <g className="vv-box vv-anim-bounce">
          <path
            d="M 134 22 L 170 22 L 165 46 C 163 55 141 55 139 46 Z"
            fill="#fbbf24"
            stroke="#1e2f47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M 134 26 C 125 26 125 40 136 40 M 170 26 C 179 26 179 40 168 40" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="143" y="54" width="18" height="6" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  workout: () => (
    <VocabSvgCanvas bg="#f3f8fc">
      {/* Teal exercise yoga/workout mat & water bottle */}
      <polygon
        points="42,168 68,144 236,144 262,168"
        fill="#0d9488"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="246" y="118" width="14" height="32" rx="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="249" y="112" width="8" height="6" rx="1.5" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Pulsing heart-rate + ECG wave badge */}
      <g className="vv-box vv-anim-heartbeat">
        <rect x="30" y="32" width="62" height="38" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polyline
          points="38,52 48,52 54,40 61,62 67,46 72,52 84,52"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Energetic athlete pressing heavy hex dumbbells + sweat drops */}
      <path d="M 182 54 Q 186 62 182 66 Q 178 62 182 54 Z" fill="#38bdf8" className="vv-anim-drip" />
      <g>
        <path d="M 140 124 L 132 158 M 164 124 L 172 158" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="134" y="84" width="36" height="42" rx="7" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="152" cy="64" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="140" y1="59" x2="164" y2="59" stroke="#2563eb" strokeWidth="3.8" strokeLinecap="round" />

        {/* Muscular curling/pressing arms + pair of hex dumbbells */}
        <g className="vv-box vv-anim-bounce">
          <path
            d="M 134 92 L 108 88 L 108 66 M 170 92 L 196 88 L 196 66"
            fill="none"
            stroke="#1e2f47"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 134 92 L 108 88 L 108 66 M 170 92 L 196 88 L 196 66"
            fill="none"
            stroke="#fbd3b4"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left & right hex dumbbells */}
          {[108, 196].map((dx) => (
            <g key={dx}>
              <line x1={dx - 16} y1="64" x2={dx + 16} y2="64" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
              <rect x={dx - 20} y="54" width="9" height="20" rx="3" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
              <rect x={dx + 11} y="54" width="9" height="20" rx="3" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
            </g>
          ))}
        </g>
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
