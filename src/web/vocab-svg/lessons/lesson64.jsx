import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

function NoteEighth({ x, y, scale = 1, color = '#285bcc', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx="0" cy="0" rx="5.5" ry="4.2" transform="rotate(-22)" fill={color} />
        <line x1="4.4" y1="-1" x2="4.4" y2="-19" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M 4.4 -19 C 11 -16 14 -11 11.5 -5"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

function NoteBeamed({ x, y, scale = 1, color = '#285bcc', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx="-8" cy="2" rx="5.2" ry="3.9" transform="rotate(-20 -8 2)" fill={color} />
        <ellipse cx="8" cy="-1" rx="5.2" ry="3.9" transform="rotate(-20 8 -1)" fill={color} />
        <path
          d="M -3.6 1 L -3.6 -17 L 12.4 -20 L 12.4 -2"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="-3.6" y1="-13.5" x2="12.4" y2="-16.5" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </g>
  )
}

function TrebleClefGlyph({ x, y, scale = 1, color = '#1e2f47' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M 2 22 C 2 27 -5 28 -6 23 C -7 19 -2 17 1 19 M 2 22 L 2 -24 C 2 -31 11 -29 10 -20 C 9 -11 -10 -3 -10 8 C -10 17 0 21 8 17 C 15 13 15 3 7 1 C 0 -1 -4 5 -1 10"
        fill="none"
        stroke={color}
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Musical instruments (15 terms)
     ======================================================================== */

  'cello': (uid) => (
    <VocabSvgCanvas bg="#f7f4ee">
      <defs>
        <linearGradient id={`${uid}-cello`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
      </defs>
      <line x1="64" y1="175" x2="240" y2="175" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <GroundShadow cx={142} cy={175} rx={48} ry={6} opacity={0.14} />

      {/* Long metal floor endpin - hallmark of the cello */}
      <line x1="142" y1="145" x2="142" y2="175" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="137" y="144" width="10" height="6" rx="2" fill="#1e2f47" />
      <circle cx="142" cy="175" r="3" fill="#1e2f47" />

      {/* Scroll & tuning pegs */}
      <line x1="130" y1="22" x2="154" y2="22" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="129" y1="29" x2="155" y2="29" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="129" cy="22" r="2.5" fill={INK} />
      <circle cx="155" cy="22" r="2.5" fill={INK} />
      <circle cx="128" cy="29" r="2.5" fill={INK} />
      <circle cx="156" cy="29" r="2.5" fill={INK} />
      <rect x="138" y="16" width="8" height="19" rx="3" fill="#92400e" stroke={INK} strokeWidth="2.2" />
      <circle cx="142" cy="14" r="4.5" fill="#b45309" stroke={INK} strokeWidth="2.2" />

      {/* Deep upright cello figure-8 body */}
      <path
        d="M 142 52 C 118 52 108 66 112 81 C 115 90 124 91 124 98 C 124 105 102 108 102 126 C 102 142 120 147 142 147 C 164 147 182 142 182 126 C 182 108 160 105 160 98 C 160 91 169 90 172 81 C 176 66 166 52 142 52 Z"
        fill={`url(#${uid}-cello)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Specular wood highlight */}
      <path
        d="M 122 63 C 117 70 118 77 121 82 M 114 115 C 110 124 114 135 124 139"
        stroke="#fde68a"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Fingerboard, bridge, tailpiece & 4 strings */}
      <path d="M 138 34 L 146 34 L 148 96 L 136 96 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      {/* F-holes */}
      <path d="M 124 99 C 121 106 121 116 118 122" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="119" y1="111" x2="125" y2="111" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 160 99 C 163 106 163 116 166 122" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="159" y1="111" x2="165" y2="111" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Bridge & tailpiece */}
      <rect x="132" y="109" width="20" height="4.5" rx="1.5" fill="#fde68a" stroke={INK} strokeWidth="1.8" />
      <path d="M 136 124 L 148 124 L 145 144 L 139 144 Z" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
      {[-3, -1, 1, 3].map((dx) => (
        <line key={dx} x1={142 + dx * 0.8} y1="35" x2={142 + dx * 1.3} y2="124" stroke="#f8fafc" strokeWidth="1" opacity="0.9" />
      ))}

      {/* Horizontal cello bow drawn across strings */}
      <g transform="rotate(-10 166 106)">
        <line x1="92" y1="108" x2="236" y2="108" stroke="#fef3c7" strokeWidth="2.2" />
        <path d="M 90 103 L 238 103 L 236 107" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="90" y="103" width="14" height="6" rx="1.5" fill="#1e293b" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'clarinet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={72} ry={8} />
      <g transform="rotate(38 152 96)">
        {/* Beaked mouthpiece & pale cane reed at top */}
        <path
          d="M 148 12 L 156 12 L 158 32 L 146 32 Z"
          fill="#1e293b"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="149" y="16" width="6" height="14" rx="1" fill="#fde68a" opacity="0.85" />
        {/* Silver ligature bands */}
        <line x1="146" y1="23" x2="158" y2="23" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="146" y1="27" x2="158" y2="27" stroke="#cbd5e1" strokeWidth="2.2" />

        {/* Barrel & cylindrical black grenadilla body */}
        <rect x="145" y="32" width="14" height="16" rx="2" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
        <rect x="144" y="47" width="16" height="3.5" rx="1" fill="#e2e8f0" stroke={INK} strokeWidth="1.5" />
        <rect x="145" y="50" width="14" height="86" fill="#0f172a" stroke={INK} strokeWidth="2.4" />
        <rect x="144" y="92" width="16" height="3.5" rx="1" fill="#e2e8f0" stroke={INK} strokeWidth="1.5" />
        <rect x="144" y="135" width="16" height="3.5" rx="1" fill="#e2e8f0" stroke={INK} strokeWidth="1.5" />

        {/* Iconic flared clarinet bell with silver ring */}
        <path
          d="M 145 138 C 145 152 136 164 133 170 L 171 170 C 168 164 159 152 159 138 Z"
          fill="#0f172a"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="133" y1="170" x2="171" y2="170" stroke="#cbd5e1" strokeWidth="3.4" strokeLinecap="round" />

        {/* Specular highlight down body */}
        <line x1="148" y1="54" x2="148" y2="132" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />

        {/* Silver round tone-hole keys & side rods */}
        <line x1="162" y1="56" x2="162" y2="128" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
        {[60, 71, 82, 101, 112, 123].map((ky) => (
          <g key={ky}>
            <circle cx="152" cy={ky} r="3.6" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
            <line x1="155.5" y1={ky} x2="162" y2={ky} stroke="#cbd5e1" strokeWidth="1.8" />
          </g>
        ))}
        {/* Pinky spatula levers near bottom */}
        <path d="M 144 122 L 138 131 M 160 122 L 166 131" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'drum / drums': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={9} />

      {/* Cymbal stands & golden brass cymbals */}
      <line x1="68" y1="74" x2="68" y2="164" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 54 164 L 68 152 L 82 164" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="68" cy="74" rx="24" ry="5.5" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
      <ellipse cx="68" cy="70" rx="24" ry="5.5" fill="#fcd34d" stroke="#b45309" strokeWidth="2.2" />

      <line x1="234" y1="62" x2="234" y2="164" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 220 164 L 234 152 L 248 164" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="rotate(-12 234 62)">
        <ellipse cx="234" cy="62" rx="28" ry="6.5" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
        <ellipse cx="234" cy="61" rx="7" ry="2.2" fill="#f59e0b" />
      </g>

      {/* Snare drum on left & floor tom on right */}
      <line x1="96" y1="124" x2="96" y2="164" stroke="#64748b" strokeWidth="2.8" />
      <rect x="74" y="102" width="44" height="20" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="96" cy="102" rx="22" ry="5.5" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <line x1="84" y1="108" x2="84" y2="121" stroke="#e2e8f0" strokeWidth="2" />
      <line x1="108" y1="108" x2="108" y2="121" stroke="#e2e8f0" strokeWidth="2" />

      <line x1="194" y1="144" x2="191" y2="165" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="226" y1="144" x2="229" y2="165" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="188" y="102" width="44" height="42" rx="5" fill="#dc2626" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="210" cy="102" rx="22" ry="6" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      {[196, 210, 224].map((lx) => (
        <line key={lx} x1={lx} y1="109" x2={lx} y2="142" stroke="#fca5a5" strokeWidth="1.8" />
      ))}

      {/* Two upper rack toms */}
      <g transform="rotate(8 128 80)">
        <rect x="110" y="68" width="36" height="24" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
        <ellipse cx="128" cy="68" rx="18" ry="5" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      </g>
      <g transform="rotate(-8 176 80)">
        <rect x="158" y="68" width="36" height="24" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
        <ellipse cx="176" cy="68" rx="18" ry="5" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Center kick/bass drum */}
      <line x1="120" y1="154" x2="112" y2="167" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <line x1="184" y1="154" x2="192" y2="167" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="128" r="35" fill="#dc2626" stroke={INK} strokeWidth="2.8" />
      <circle cx="152" cy="128" r="29" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <circle cx="164" cy="138" r="5.5" fill="#1e2f47" />
      {/* Kick pedal beater */}
      <rect x="148" y="148" width="8" height="19" rx="2" fill="#475569" stroke={INK} strokeWidth="1.8" />
      <circle cx="152" cy="136" r="5" fill="#f1f5f9" stroke={INK} strokeWidth="2" />

      {/* Crossed wooden drumsticks above */}
      <g>
        <line x1="126" y1="32" x2="178" y2="52" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="179" cy="52.5" r="3" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
        <line x1="178" y1="32" x2="126" y2="52" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="125" cy="52.5" r="3" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'electric guitar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={169} rx={84} ry={8} />

      {/* Plugged-in curved instrument cable leading to mini amp jack */}
      <path
        d="M 148 152 C 166 174 206 172 228 152 C 238 142 242 134 252 134"
        fill="none"
        stroke="#1e293b"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <rect x="248" y="106" width="34" height="46" rx="5" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <rect x="253" y="116" width="24" height="30" rx="2" fill="#475569" />
      <circle cx="257" cy="111" r="2" fill="#ef4444" />
      <circle cx="265" cy="111" r="2" fill="#cbd5e1" />

      <g transform="rotate(-34 142 96)">
        {/* Solid double-cutaway Stratocaster electric body */}
        <path
          d="M 116 96 C 102 82 104 62 115 62 C 122 62 122 76 130 78 L 154 78 C 161 76 160 66 167 66 C 176 66 177 84 167 98 C 178 112 184 134 174 150 C 164 164 120 164 110 150 C 100 134 106 112 116 96 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* White contoured pickguard */}
        <path
          d="M 125 83 L 156 83 C 160 98 164 118 158 134 C 148 140 128 136 124 122 C 122 110 122 94 125 83 Z"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />

        {/* Maple neck & 6-in-line angled headstock */}
        <rect x="136" y="20" width="12" height="72" rx="2" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
        {[30, 40, 50, 60, 70, 80].map((fy) => (
          <line key={fy} x1="137" y1={fy} x2="147" y2={fy} stroke="#92400e" strokeWidth="1.3" />
        ))}
        <path
          d="M 136 20 L 133 2 C 133 -3 147 -4 151 5 C 153 11 148 16 148 20 Z"
          fill="#fde68a"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {[2, 6, 10, 14].map((py) => (
          <circle key={py} cx="131" cy={py} r="2" fill="#94a3b8" stroke={INK} strokeWidth="1.2" />
        ))}

        {/* Three single-coil pickups + bridge + whammy bar + knobs */}
        {[96, 109, 122].map((py) => (
          <rect key={py} x="132" y={py} width="20" height="5.5" rx="2.5" fill="#f8fafc" stroke={INK} strokeWidth="1.6" />
        ))}
        <rect x="131" y="136" width="22" height="7" rx="1.5" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <path d="M 152 139 L 166 126" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="160" cy="130" r="3" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <circle cx="164" cy="140" r="3" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <rect x="115" y="146" width="8" height="5" rx="1" fill="#94a3b8" stroke={INK} strokeWidth="1.4" />

        {/* Strings */}
        {[-3, -1, 1, 3].map((dx) => (
          <line key={dx} x1={142 + dx} y1="20" x2={142 + dx} y2="136" stroke="#e2e8f0" strokeWidth="0.9" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'flute': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-flute`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={132} rx={114} ry={7} />

      <g transform="rotate(-8 152 96)">
        {/* Long horizontal silver concert flute */}
        <rect x="28" y="90" width="8" height="12" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2" />
        <rect x="36" y="88" width="234" height="16" rx="4" fill={`url(#${uid}-flute)`} stroke={INK} strokeWidth="2.4" />

        {/* Joint rings */}
        <line x1="104" y1="88" x2="104" y2="104" stroke={INK} strokeWidth="2.2" />
        <line x1="228" y1="88" x2="228" y2="104" stroke={INK} strokeWidth="2.2" />

        {/* Lip plate & dark oval embouchure blow-hole on headjoint */}
        <ellipse cx="68" cy="89" rx="12" ry="5.5" fill="#f8fafc" stroke={INK} strokeWidth="2" />
        <ellipse cx="68" cy="89" rx="5.2" ry="2.8" fill="#0f172a" />

        {/* Long mechanism rod along top */}
        <line x1="110" y1="84" x2="262" y2="84" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />

        {/* Row of circular silver key cups */}
        {[118, 134, 150, 170, 186, 202, 216, 240, 254].map((kx) => (
          <g key={kx}>
            <line x1={kx} y1="84" x2={kx} y2="90" stroke="#475569" strokeWidth="1.8" />
            <ellipse cx={kx} cy="94" rx="5.2" ry="3.6" fill="#f8fafc" stroke={INK} strokeWidth="1.8" />
          </g>
        ))}

        {/* Specular shine */}
        <line x1="42" y1="99" x2="264" y2="99" stroke="#ffffff" strokeWidth="1.6" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  'guitar': (uid) => (
    <VocabSvgCanvas bg="#f7f4ee">
      <defs>
        <linearGradient id={`${uid}-spruce`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fcd34d" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={146} cy={168} rx={78} ry={8} />

      <g transform="rotate(-38 152 98)">
        {/* Symmetrical 3+3 wooden headstock & tuning pegs */}
        <rect x="134" y="4" width="16" height="22" rx="4" fill="#78350f" stroke={INK} strokeWidth="2.2" />
        {[8, 14, 20].map((py) => (
          <g key={py}>
            <line x1="127" y1={py} x2="134" y2={py} stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <circle cx="126" cy={py} r="2.2" fill="#fef3c7" stroke={INK} strokeWidth="1.3" />
            <line x1="150" y1={py} x2="157" y2={py} stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <circle cx="158" cy={py} r="2.2" fill="#fef3c7" stroke={INK} strokeWidth="1.3" />
          </g>
        ))}

        {/* Acoustic figure-8 wooden body */}
        <path
          d="M 142 74 C 114 74 104 90 109 106 C 112 114 121 116 121 122 C 121 129 98 133 98 153 C 98 172 118 179 142 179 C 166 179 186 172 186 153 C 186 133 163 129 163 122 C 163 116 172 114 175 106 C 180 90 170 74 142 74 Z"
          fill={`url(#${uid}-spruce)`}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Inner cream binding highlight */}
        <path
          d="M 116 88 C 112 95 113 102 116 107 M 107 142 C 105 154 112 166 126 171"
          stroke="#fef9c3"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Round central soundhole with rosette & teardrop pickguard */}
        <circle cx="142" cy="112" r="16.5" fill="none" stroke="#78350f" strokeWidth="2.6" strokeDasharray="4 2" />
        <circle cx="142" cy="112" r="13" fill="#291509" stroke={INK} strokeWidth="2" />
        <path d="M 155 110 C 166 112 168 128 156 134 C 151 128 152 118 155 110 Z" fill="#7c2d12" opacity="0.85" />

        {/* Fretboard & wooden bridge */}
        <rect x="136" y="25" width="12" height="75" fill="#451a03" stroke={INK} strokeWidth="2" />
        {[35, 45, 55, 65, 75, 85].map((fy) => (
          <line key={fy} x1="137" y1={fy} x2="147" y2={fy} stroke="#d6d3d1" strokeWidth="1.2" />
        ))}
        <rect x="125" y="145" width="34" height="9" rx="2.5" fill="#451a03" stroke={INK} strokeWidth="2" />
        <line x1="130" y1="149" x2="154" y2="149" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" />

        {/* 6 strings */}
        {[-4, -2.4, -0.8, 0.8, 2.4, 4].map((dx) => (
          <line key={dx} x1={142 + dx * 0.9} y1="25" x2={142 + dx * 1.1} y2="148" stroke="#fef9c3" strokeWidth="0.9" opacity="0.9" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'harmonica': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={146} rx={98} ry={9} />

      <g transform="rotate(-5 152 96)">
        {/* Top brushed-chrome cover plate */}
        <path
          d="M 56 76 L 70 60 L 234 60 L 248 76 Z"
          fill={`url(#${uid}-chrome)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="84" y1="68" x2="220" y2="68" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="68" cy="70" r="2.5" fill="#475569" />
        <circle cx="236" cy="70" r="2.5" fill="#475569" />

        {/* Bottom chrome cover plate */}
        <path
          d="M 56 106 L 68 120 L 236 120 L 248 106 Z"
          fill="#94a3b8"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Warm wooden/brass comb front with 10 distinct air holes */}
        <rect x="48" y="76" width="208" height="30" rx="5" fill="#d97706" stroke={INK} strokeWidth="2.6" />
        <rect x="52" y="79" width="200" height="5" rx="2" fill="#fbbf24" opacity="0.7" />

        {Array.from({ length: 10 }, (_, i) => {
          const hx = 61 + i * 18.8
          return (
            <rect
              key={i}
              x={hx}
              y="84"
              width="12"
              height="15"
              rx="2.2"
              fill="#0f172a"
              stroke="#78350f"
              strokeWidth="1.5"
            />
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'keyboard': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={96} ry={8} />

      {/* Folding metal X-stand */}
      <line x1="92" y1="108" x2="212" y2="170" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <line x1="212" y1="108" x2="92" y2="170" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <circle cx="152" cy="139" r="5" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <line x1="78" y1="170" x2="112" y2="170" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <line x1="192" y1="170" x2="226" y2="170" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />

      {/* Electronic synthesizer / keyboard chassis */}
      <rect x="34" y="46" width="236" height="66" rx="8" fill="#1e293b" stroke={INK} strokeWidth="2.6" />

      {/* Top synth control panel: pitch wheels, glowing cyan LCD, beat pads & knobs */}
      <rect x="44" y="56" width="7" height="22" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="55" y="56" width="7" height="22" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="118" y="53" width="68" height="16" rx="3" fill="#06b6d4" stroke="#0e7490" strokeWidth="1.6" />
      <path d="M 124 63 Q 138 56 152 62 T 180 60" stroke="#ecfeff" strokeWidth="1.8" fill="none" />

      {[74, 88, 102].map((kx) => (
        <circle key={kx} cx={kx} cy="61" r="4" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.4" />
      ))}
      {[198, 212, 226, 240].map((px, idx) => (
        <rect
          key={px}
          x={px}
          y="54"
          width="10"
          height="14"
          rx="2"
          fill={idx % 2 === 0 ? '#f59e0b' : '#ec4899'}
        />
      ))}

      {/* Crisp white & black electronic piano keys */}
      <rect x="68" y="75" width="192" height="32" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      {Array.from({ length: 13 }, (_, i) => (
        <line key={i} x1={68 + (i + 1) * 13.7} y1="75" x2={68 + (i + 1) * 13.7} y2="107" stroke="#94a3b8" strokeWidth="1.4" />
      ))}
      {[0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map((wi) => (
        <rect
          key={wi}
          x={68 + (wi + 1) * 13.7 - 4.2}
          y="75"
          width="8.4"
          height="19"
          rx="1.5"
          fill="#0f172a"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'saxophone': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-sax`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <GroundShadow cx={158} cy={173} rx={58} ry={8} />

      {/* Black mouthpiece & curved golden gooseneck */}
      <path d="M 88 30 L 106 25 L 108 32 L 90 35 Z" fill="#0f172a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M 107 28 C 126 24 138 34 136 52"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 107 28 C 126 24 138 34 136 52"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Iconic conical J-shaped saxophone body & upturned flared bell */}
      <path
        d="M 131 50 L 142 52 L 154 134 C 156 148 172 148 175 133 L 182 96 L 214 96 L 198 140 C 192 164 144 170 135 140 Z"
        fill={`url(#${uid}-sax)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Flared bell opening */}
      <ellipse cx="198" cy="96" rx="20" ry="7.5" fill="#92400e" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="198" cy="96" rx="14" ry="4.5" fill="#451a03" />

      {/* Brace between body & bell */}
      <line x1="152" y1="120" x2="180" y2="120" stroke="#b45309" strokeWidth="3.2" />

      {/* Pearl-inlaid brass keys down the front tube */}
      {[64, 77, 90, 103, 116, 129].map((ky, idx) => (
        <circle key={ky} cx={139 + idx * 1.6} cy={ky} r="4.2" fill="#fef9c3" stroke={INK} strokeWidth="1.6" />
      ))}

      {/* Specular shine */}
      <line x1="135" y1="58" x2="145" y2="132" stroke="#fef9c3" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'tambourine': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      <GroundShadow cx={152} cy={170} rx={64} ry={8} />

      <g transform="rotate(-14 152 96)">
        {/* 6 pairs of golden brass jingles (zills) protruding around wooden rim */}
        {[35, 90, 145, 215, 270, 325].map((deg) => {
          const rad = (deg * Math.PI) / 180
          const cx = 152 + Math.cos(rad) * 58
          const cy = 96 + Math.sin(rad) * 58
          return (
            <g key={deg} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${deg + 90})`}>
              <ellipse cx="-3" cy="0" rx="9" ry="4.2" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
              <ellipse cx="3" cy="-2" rx="9" ry="4.2" fill="#fde047" stroke={INK} strokeWidth="1.8" />
            </g>
          )
        })}

        {/* Circular warm birch-wood tambourine frame & taut cream drumhead */}
        <circle cx="152" cy="96" r="58" fill="#d97706" stroke={INK} strokeWidth="2.8" />
        <circle cx="152" cy="96" r="46" fill="#fef3c7" stroke="#92400e" strokeWidth="2.4" />

        {/* Specular arc on taut drumhead */}
        <path d="M 122 72 A 36 36 0 0 1 176 68" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

        {/* Thumb grip cutout at bottom */}
        <circle cx="152" cy="148" r="6" fill="#f7f4ee" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'trombone': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={156} rx={112} ry={8} />

      {/* Rear tuning bow on left */}
      <path
        d="M 92 68 L 52 68 A 18 18 0 0 0 52 104 L 128 104"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 92 68 L 52 68 A 18 18 0 0 0 52 104 L 128 104"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <line x1="68" y1="68" x2="68" y2="104" stroke={INK} strokeWidth="3.2" />

      {/* Flared golden bell section above */}
      <path
        d="M 90 64 L 146 64 C 164 64 176 52 184 42 L 184 94 C 176 84 164 72 146 72 L 90 72 Z"
        fill={`url(#${uid}-brass)`}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="184" cy="68" rx="6.5" ry="26" fill="#b45309" stroke={INK} strokeWidth="2.4" />

      {/* Cupped silver mouthpiece */}
      <path d="M 88 94 L 100 97 L 100 103 L 88 106 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="100" y1="100" x2="128" y2="100" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="100" y1="100" x2="128" y2="100" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

      {/* Long U-shaped telescoping hand slide extending right */}
      <path
        d="M 124 100 L 258 100 A 15 15 0 0 1 258 130 L 124 130"
        fill="none"
        stroke={INK}
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M 124 100 L 258 100 A 15 15 0 0 1 258 130 L 124 130"
        fill="none"
        stroke="#fde047"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Slide hand cross-braces */}
      <line x1="130" y1="100" x2="130" y2="130" stroke={INK} strokeWidth="3.4" />
      <line x1="164" y1="100" x2="164" y2="130" stroke={INK} strokeWidth="3.4" />
    </VocabSvgCanvas>
  ),

  'trumpet': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-trp`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={154} rx={96} ry={8} />

      {/* Silver cup mouthpiece on left */}
      <path d="M 38 82 L 54 86 L 54 94 L 38 98 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="54" y="87" width="12" height="6" fill="#cbd5e1" stroke={INK} strokeWidth="2" />

      {/* Lower tuning slide loop */}
      <path
        d="M 66 90 L 198 90 A 14 14 0 0 1 198 118 L 96 118 A 14 14 0 0 1 96 90"
        fill="none"
        stroke={INK}
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M 66 90 L 198 90 A 14 14 0 0 1 198 118 L 96 118 A 14 14 0 0 1 96 90"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Three vertical piston valves with pearl finger buttons */}
      {[126, 144, 162].map((vx) => (
        <g key={vx}>
          <rect x={vx - 5} y="66" width="10" height="62" rx="3" fill={`url(#${uid}-trp)`} stroke={INK} strokeWidth="2.2" />
          <line x1={vx} y1="58" x2={vx} y2="66" stroke={INK} strokeWidth="2.6" />
          <ellipse cx={vx} cy="57" rx="5.5" ry="2.8" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}
      {/* Pinky hook */}
      <path d="M 176 74 A 6 6 0 0 1 188 74" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Top pipe flaring into bright brass bell on right */}
      <path
        d="M 96 74 L 196 74 C 222 74 242 58 258 44 L 258 112 C 242 98 222 82 196 82 L 96 82 Z"
        fill={`url(#${uid}-trp)`}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="258" cy="78" rx="7" ry="34" fill="#b45309" stroke={INK} strokeWidth="2.4" />
      <line x1="104" y1="77" x2="210" y2="77" stroke="#fef9c3" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </VocabSvgCanvas>
  ),

  'violin': (uid) => (
    <VocabSvgCanvas bg="#f7f4ee">
      <defs>
        <linearGradient id={`${uid}-vln`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="55%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={76} ry={8} />

      {/* Compact spruce violin angled at 38 deg - NO floor endpin, HAS curved chinrest */}
      <g transform="rotate(38 134 96)">
        {/* Pegbox & carved scroll */}
        <line x1="122" y1="22" x2="146" y2="22" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="122" y1="28" x2="146" y2="28" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="121" cy="22" r="2.2" fill={INK} />
        <circle cx="147" cy="22" r="2.2" fill={INK} />
        <circle cx="121" cy="28" r="2.2" fill={INK} />
        <circle cx="147" cy="28" r="2.2" fill={INK} />
        <rect x="130" y="16" width="8" height="18" rx="2.5" fill="#9a3412" stroke={INK} strokeWidth="2" />
        <circle cx="134" cy="13" r="4" fill="#ea580c" stroke={INK} strokeWidth="2" />

        {/* Violin body with crisp pointed C-bout corners */}
        <path
          d="M 134 58 C 114 58 106 70 110 83 L 116 86 C 121 90 121 98 115 102 L 107 106 C 101 120 112 142 134 142 C 156 142 167 120 161 106 L 153 102 C 147 98 147 90 152 86 L 158 83 C 162 70 154 58 134 58 Z"
          fill={`url(#${uid}-vln)`}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Ebony chinrest on bottom-left bout (distinctive hallmark of violin!) */}
        <ellipse cx="118" cy="131" rx="13" ry="8.5" transform="rotate(18 118 131)" fill="#0f172a" stroke={INK} strokeWidth="2" />

        {/* Fingerboard, f-holes, bridge, tailpiece & 4 strings */}
        <path d="M 130 34 L 138 34 L 140 94 L 128 94 Z" fill="#0f172a" stroke={INK} strokeWidth="1.8" />
        <path d="M 119 98 C 117 104 117 112 114 117" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 149 98 C 151 104 151 112 154 117" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <rect x="125" y="106" width="18" height="4" rx="1" fill="#fde68a" stroke={INK} strokeWidth="1.6" />
        <path d="M 129 119 L 139 119 L 136 139 L 132 139 Z" fill="#0f172a" stroke={INK} strokeWidth="1.6" />
        {[-2.4, -0.8, 0.8, 2.4].map((dx) => (
          <line key={dx} x1={134 + dx} y1="34" x2={134 + dx} y2="119" stroke="#fef9c3" strokeWidth="0.9" />
        ))}
        <circle cx="134" cy="143" r="2.2" fill="#0f172a" />
      </g>

      {/* Separate slender violin bow placed cleanly alongside */}
      <g transform="rotate(38 198 104)">
        <line x1="198" y1="32" x2="198" y2="162" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        <line x1="194" y1="35" x2="194" y2="158" stroke="#fef3c7" strokeWidth="1.8" />
        <rect x="193" y="150" width="7" height="10" rx="1.5" fill="#0f172a" stroke={INK} strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'instrument': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Arched musical ribbon header uniting the 3 instrument families */}
      <path d="M 42 36 Q 152 14 262 36" fill="none" stroke="#93c5fd" strokeWidth="2" />
      <path d="M 42 42 Q 152 20 262 42" fill="none" stroke="#93c5fd" strokeWidth="2" />
      <circle cx="152" cy="28" r="14" fill="#285bcc" stroke="#ffffff" strokeWidth="2.4" />
      <NoteEighth x={150} y={33} scale={0.75} color="#ffffff" />

      {/* Card 1 (Wind): Golden horn */}
      <rect x="26" y="54" width="76" height="104" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <circle cx="64" cy="106" r="22" fill="none" stroke="#f59e0b" strokeWidth="5.5" />
      <circle cx="64" cy="106" r="22" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M 78 122 L 94 138 L 78 142 Z" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="42" y1="84" x2="54" y2="92" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Card 2 (Strings): Warm wooden lute / mini guitar */}
      <rect x="114" y="54" width="76" height="104" rx="14" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      <g transform="rotate(-28 152 106)">
        <rect x="149" y="68" width="6" height="32" rx="2" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="152" cy="118" rx="16" ry="20" fill="#d97706" stroke={INK} strokeWidth="2.2" />
        <circle cx="152" cy="114" r="5" fill="#451a03" />
        <line x1="147" y1="126" x2="157" y2="126" stroke="#451a03" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Card 3 (Percussion): Red drum & crossed mallets */}
      <rect x="202" y="54" width="76" height="104" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect x="218" y="102" width="44" height="28" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="240" cy="102" rx="22" ry="6.5" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <polyline points="220,108 229,126 240,108 251,126 260,108" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinejoin="round" />
      <line x1="224" y1="78" x2="252" y2="96" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="253" cy="97" r="3" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
      <line x1="256" y1="78" x2="228" y2="96" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="227" cy="97" r="3" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'piano': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={170} rx={94} ry={9} />

      {/* Three tapered grand piano legs & brass foot pedal lyre */}
      <rect x="82" y="122" width="8" height="44" rx="2" fill="#0f172a" stroke={INK} strokeWidth="2" />
      <rect x="192" y="122" width="8" height="44" rx="2" fill="#0f172a" stroke={INK} strokeWidth="2" />
      <rect x="234" y="116" width="7" height="40" rx="2" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="86" cy="167" r="2.8" fill="#f59e0b" />
      <circle cx="196" cy="167" r="2.8" fill="#f59e0b" />
      <circle cx="237.5" cy="157" r="2.5" fill="#f59e0b" />

      {/* Brass pedal lyre */}
      <path d="M 134 122 L 138 158 L 154 158 L 158 122" fill="none" stroke="#1e293b" strokeWidth="3.2" strokeLinejoin="round" />
      <line x1="134" y1="160" x2="158" y2="160" stroke="#f59e0b" strokeWidth="3.4" strokeLinecap="round" />

      {/* Propped-open angled grand piano lid & golden harp inside */}
      <path
        d="M 88 86 L 238 86 C 244 74 226 68 202 70 L 88 76 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2"
      />
      {[75, 79, 83].map((sy) => (
        <line key={sy} x1="100" y1={sy} x2="222" y2={sy + 2} stroke="#92400e" strokeWidth="1.2" />
      ))}
      {/* Brass lid prop stick */}
      <line x1="196" y1="86" x2="182" y2="42" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M 78 82 L 218 22 C 236 28 248 42 240 54 L 92 86 Z"
        fill="#0f172a"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <line x1="94" y1="78" x2="214" y2="28" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

      {/* Glossy ebony grand piano body & curved rim */}
      <path
        d="M 68 86 L 248 86 L 248 116 C 220 116 208 124 188 124 L 68 124 Z"
        fill="#0f172a"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Music desk above keys */}
      <path d="M 86 72 L 128 72 L 124 86 L 82 86 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <rect x="92" y="74" width="26" height="11" rx="1.5" fill="#ffffff" />

      {/* Crisp 88-key front keyboard */}
      <rect x="62" y="98" width="112" height="20" rx="2.5" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={62 + (i + 1) * 11.2} y1="98" x2={62 + (i + 1) * 11.2} y2="118" stroke="#94a3b8" strokeWidth="1.3" />
      ))}
      {[0, 1, 3, 4, 5, 7, 8].map((wi) => (
        <rect key={wi} x={62 + (wi + 1) * 11.2 - 3.3} y="98" width="6.6" height="12" rx="1" fill="#0f172a" />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Musicians and groups (10 terms)
     ======================================================================== */

  'band': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Stage floor */}
      <path d="M 18 148 L 286 148 L 304 192 L 0 192 Z" fill="#dbe6f5" />
      <line x1="18" y1="148" x2="286" y2="148" stroke="#94a3b8" strokeWidth="2.4" />

      {/* Floating band notes */}
      <NoteEighth x={52} y={42} scale={0.9} color="#285bcc" className="vv-anim-float" />
      <NoteBeamed x={246} y={40} scale={0.85} color="#ec4899" className="vv-anim-float-delay" />

      {/* Back-right-center Drummer + Drum Kit (cleanly separated from front singer) */}
      <g>
        {/* Cymbal stands & cymbals */}
        <line x1="155" y1="73" x2="155" y2="132" stroke="#475569" strokeWidth="2" />
        <line x1="209" y1="73" x2="209" y2="132" stroke="#475569" strokeWidth="2" />
        <ellipse cx="155" cy="72" rx="13" ry="3.4" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="209" cy="72" rx="13" ry="3.4" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        {/* Drummer behind kit */}
        <path d="M 167 88 C 167 74 197 74 197 88 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <circle cx="182" cy="59" r="9.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
        <path d="M 172.5 57 C 174 47 190 47 191.5 57 Z" fill="#78350f" />
        {/* Drumsticks */}
        <line x1="170" y1="84" x2="160" y2="75" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="194" y1="84" x2="204" y2="75" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        {/* Bass drum */}
        <circle cx="182" cy="112" r="21" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        <circle cx="182" cy="112" r="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="168" y1="130" x2="163" y2="146" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <line x1="196" y1="130" x2="201" y2="146" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Left Bassist */}
      <g>
        <line x1="49" y1="126" x2="44" y2="158" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="63" y1="126" x2="68" y2="158" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 42 90 C 42 77 70 77 70 90 L 68 126 L 44 126 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <circle cx="56" cy="65" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 45.5 62 C 47 51 66 51 66.5 62 Z" fill="#1e2f47" />
        {/* Electric bass + hands */}
        <g transform="rotate(-24 58 108)">
          <ellipse cx="52" cy="112" rx="13" ry="9.5" fill="#38bdf8" stroke={INK} strokeWidth="2" />
          <line x1="63" y1="112" x2="91" y2="112" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <circle cx="54" cy="112" r="3.6" fill="#fbd3b4" stroke={INK} strokeWidth="1.5" />
        <circle cx="77" cy="100" r="3.6" fill="#fbd3b4" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Front-left-center Singer at mic */}
      <g>
        <line x1="107" y1="134" x2="103" y2="164" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="121" y1="134" x2="125" y2="164" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 100 98 C 100 84 128 84 128 98 L 126 134 L 102 134 Z" fill="#ec4899" stroke={INK} strokeWidth="2.2" />
        <circle cx="114" cy="72" r="10.5" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
        <path d="M 103.5 70 C 104 58 124 58 124.5 70 Z" fill="#1e293b" />
        {/* Arm holding mic stand */}
        <path d="M 124 98 L 135 90" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 124 98 L 135 90" stroke="#ec4899" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="135" y1="84" x2="135" y2="166" stroke="#475569" strokeWidth="2.4" />
        <circle cx="133" cy="82" r="4" fill="#1e293b" />
        <circle cx="135" cy="91" r="3.8" fill="#dfa378" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Right Lead Guitarist */}
      <g>
        <line x1="239" y1="126" x2="234" y2="158" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="253" y1="126" x2="258" y2="158" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 232 90 C 232 77 260 77 260 90 L 258 126 L 234 126 Z" fill="#7c3aed" stroke={INK} strokeWidth="2.2" />
        <circle cx="246" cy="65" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 235.5 62 C 237 51 256 51 256.5 62 Z" fill="#0f172a" />
        <g transform="rotate(-26 247 108)">
          <polygon points="229,104 253,112 229,120 235,112" fill="#ef4444" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <line x1="247" y1="112" x2="275" y2="112" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <circle cx="243" cy="112" r="3.6" fill="#fbd3b4" stroke={INK} strokeWidth="1.5" />
        <circle cx="265" cy="100" r="3.6" fill="#fbd3b4" stroke={INK} strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'choir': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Arched church/hall window backdrop */}
      <path d="M 96 74 L 96 38 A 56 32 0 0 1 208 38 L 208 74 Z" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2.2" />
      <line x1="152" y1="10" x2="152" y2="74" stroke="#93c5fd" strokeWidth="1.8" />

      {/* Floating harmonious choir notes */}
      <NoteEighth x={66} y={40} scale={0.85} color="#285bcc" className="vv-anim-float" />
      <NoteBeamed x={236} y={38} scale={0.85} color="#285bcc" className="vv-anim-float-delay" />

      {/* Stepped wooden choir risers */}
      <rect x="44" y="142" width="216" height="14" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <rect x="34" y="156" width="236" height="16" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.2" />

      {/* Back row (3 singers) */}
      {[104, 152, 200].map((cx, i) => (
        <g key={cx}>
          <path d={`M ${cx - 17} 98 L ${cx + 17} 98 L ${cx + 20} 142 L ${cx - 20} 142 Z`} fill="#2563eb" stroke={INK} strokeWidth="2.2" />
          <polygon points={`${cx - 8},98 ${cx},112 ${cx + 8},98`} fill="#fbbf24" />
          <circle cx={cx} cy="78" r="11.5" fill={i === 1 ? '#dfa378' : '#fbd3b4'} stroke={INK} strokeWidth="2.2" />
          <ellipse cx={cx} cy="82" rx="3" ry="3.8" fill="#991b1b" />
          {/* Open choir hymnal folder */}
          <path d={`M ${cx - 12} 108 L ${cx} 113 L ${cx + 12} 108 L ${cx + 12} 122 L ${cx} 127 L ${cx - 12} 122 Z`} fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ))}

      {/* Front row (3 singers) */}
      {[78, 128, 178, 226].map((cx, i) => (
        <g key={cx}>
          <path d={`M ${cx - 16} 118 L ${cx + 16} 118 L ${cx + 19} 156 L ${cx - 19} 156 Z`} fill="#1d4ed8" stroke={INK} strokeWidth="2.2" />
          <polygon points={`${cx - 8},118 ${cx},132 ${cx + 8},118`} fill="#fcd34d" />
          <circle cx={cx} cy="99" r="11" fill={i % 2 === 0 ? '#fbd3b4' : '#dfa378'} stroke={INK} strokeWidth="2.2" />
          <ellipse cx={cx} cy="103" rx="2.8" ry="3.6" fill="#991b1b" />
          <path d={`M ${cx - 11} 128 L ${cx} 133 L ${cx + 11} 128 L ${cx + 11} 141 L ${cx} 146 L ${cx - 11} 141 Z`} fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'composer': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />

      {/* Warm portrait medallion backdrop highlighting the person */}
      <circle cx="144" cy="94" r="62" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />

      {/* Thought bubble of musical score inspiration */}
      <g className="vv-box vv-anim-float">
        <circle cx="198" cy="54" r="4" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
        <rect x="206" y="18" width="76" height="44" rx="14" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" />
        <line x1="216" y1="34" x2="272" y2="34" stroke="#93c5fd" strokeWidth="1.5" />
        <line x1="216" y1="40" x2="272" y2="40" stroke="#93c5fd" strokeWidth="1.5" />
        <line x1="216" y1="46" x2="272" y2="46" stroke="#93c5fd" strokeWidth="1.5" />
        <NoteBeamed x={244} y={44} scale={0.8} color="#285bcc" />
      </g>

      {/* Composer half-body character portrait with wavy maestro hair, cravat & quill */}
      <path d="M 96 156 C 96 122 192 122 192 156 Z" fill="#312e81" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="132,124 144,146 156,124" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <path d="M 138 130 L 150 130 L 147 146 L 141 146 Z" fill="#dc2626" />

      {/* Wavy hair & face */}
      <path
        d="M 114 94 C 110 72 122 54 144 54 C 166 54 178 72 174 94 C 170 102 166 96 166 88 L 122 88 C 122 96 118 102 114 94 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.4"
      />
      <circle cx="144" cy="86" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 122 76 Q 134 62 146 72 Q 158 62 166 76" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <circle cx="136" cy="84" r="2.2" fill={INK} />
      <circle cx="152" cy="84" r="2.2" fill={INK} />
      <path d="M 138 95 Q 144 99 150 95" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Desk ledge with rolled manuscript & hand holding feather quill */}
      <rect x="64" y="154" width="176" height="16" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="82" y="144" width="66" height="12" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="144" cy="150" r="5" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
      {/* Feather quill held in hand */}
      <path d="M 168 148 L 194 112" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 176 136 C 182 114 198 104 206 108 C 202 122 190 132 176 136 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <circle cx="168" cy="148" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'conductor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={78} ry={8} />

      {/* Soft portrait halo */}
      <circle cx="152" cy="88" r="58" fill="#e2ecf9" />

      {/* Formal Maestro in black tuxedo & bow tie behind podium stand */}
      <path
        d="M 104 146 C 104 108 200 108 200 146 Z"
        fill="#0f172a"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* White tuxedo shirt V & bow tie */}
      <polygon points="136,112 152,140 168,112" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon points="142,115 152,120 142,125" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
      <polygon points="162,115 152,120 162,125" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
      <circle cx="152" cy="120" r="2.5" fill="#dc2626" />

      {/* Head */}
      <circle cx="152" cy="76" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 130 72 C 130 50 174 50 174 72 C 166 64 138 64 130 72 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <circle cx="144" cy="76" r="2.2" fill={INK} />
      <circle cx="160" cy="76" r="2.2" fill={INK} />
      <path d="M 145 86 Q 152 91 159 86" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Raised tuxedo arm holding slender white conductor baton */}
      <path d="M 188 122 L 214 96" stroke="#0f172a" strokeWidth="13" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '216px 94px' }}>
        <line x1="218" y1="92" x2="254" y2="52" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="218" y1="92" x2="254" y2="52" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <circle cx="216" cy="94" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Conductor's podium rail & open orchestral score stand */}
      <rect x="86" y="156" width="132" height="14" rx="4" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <line x1="152" y1="142" x2="152" y2="156" stroke={INK} strokeWidth="3.2" />
      <path d="M 114 128 L 152 134 L 190 128 L 186 146 L 152 150 L 118 146 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="124" y1="136" x2="146" y2="139" stroke="#94a3b8" strokeWidth="1.6" />
      <line x1="158" y1="139" x2="180" y2="136" stroke="#94a3b8" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'group': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />

      {/* Cohesive dashed grouping ring uniting the 4 pop vocal members */}
      <ellipse
        cx="152"
        cy="104"
        rx="118"
        ry="68"
        fill="#eff6ff"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeDasharray="7 5"
      />

      {/* Coordinated 4-member pop vocal group standing shoulder-to-shoulder */}
      {[
        { cx: 80, shirt: '#3b82f6', skin: '#fbd3b4', hair: '#1e293b', yOff: 6 },
        { cx: 128, shirt: '#ec4899', skin: '#dfa378', hair: '#78350f', yOff: 0 },
        { cx: 176, shirt: '#8b5cf6', skin: '#fbd3b4', hair: '#f59e0b', yOff: 0 },
        { cx: 224, shirt: '#14b8a6', skin: '#dfa378', hair: '#0f172a', yOff: 6 },
      ].map(({ cx, shirt, skin, hair, yOff }) => (
        <g key={cx} transform={`translate(0 ${yOff})`}>
          <line x1={cx - 7} y1="130" x2={cx - 9} y2="156" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
          <line x1={cx + 7} y1="130" x2={cx + 9} y2="156" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
          <path d={`M ${cx - 18} 94 C ${cx - 18} 80 ${cx + 18} 80 ${cx + 18} 94 L ${cx + 16} 130 L ${cx - 16} 130 Z`} fill={shirt} stroke={INK} strokeWidth="2.2" />
          <circle cx={cx} cy="66" r="13" fill={skin} stroke={INK} strokeWidth="2.2" />
          <path d={`M ${cx - 13} 63 C ${cx - 13} 48 ${cx + 13} 48 ${cx + 13} 63 Z`} fill={hair} stroke={INK} strokeWidth="1.8" />
          {/* Headset mic */}
          <path d={`M ${cx + 11} 68 Q ${cx + 8} 74 ${cx + 2} 73`} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={cx + 2} cy="73" r="1.8" fill={INK} />
        </g>
      ))}

      <StarFourPoint cx={152} cy={26} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'guitar player': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      <GroundShadow cx={148} cy={173} rx={72} ry={8} />

      {/* Wooden stool */}
      <line x1="126" y1="132" x2="118" y2="171" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="158" y1="132" x2="166" y2="171" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="122" y1="152" x2="162" y2="152" stroke="#85532c" strokeWidth="3" />
      <ellipse cx="142" cy="132" rx="24" ry="5" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />

      {/* Seated musician playing guitar */}
      <path d="M 128 126 L 116 168 M 154 126 L 170 168" stroke="#1e3a8a" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 118 82 C 118 66 166 66 166 82 L 164 126 L 120 126 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      <circle cx="142" cy="50" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 127 46 C 128 30 158 30 157 46 Z" fill="#78350f" stroke={INK} strokeWidth="2" />
      <path d="M 137 54 Q 142 58 147 54" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Acoustic guitar held across lap */}
      <g transform="rotate(-16 150 106)">
        <rect x="158" y="99" width="56" height="8" rx="2" fill="#78350f" stroke={INK} strokeWidth="2" />
        <ellipse cx="126" cy="103" rx="20" ry="18" fill="#d97706" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="148" cy="103" rx="15" ry="14" fill="#d97706" stroke={INK} strokeWidth="2.4" />
        <circle cx="142" cy="103" r="6.5" fill="#451a03" />
        <line x1="122" y1="103" x2="210" y2="103" stroke="#fef9c3" strokeWidth="1.4" />
      </g>

      {/* Left hand fretting neck + animated right strumming arm */}
      <path d="M 164 84 L 190 92" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
      <circle cx="192" cy="92" r="5" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />

      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '122px 84px' }}>
        <path d="M 122 84 L 136 108" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
        <circle cx="138" cy="110" r="5.2" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />
      </g>

      <NoteEighth x={218} y={54} scale={0.95} color="#d97706" className="vv-anim-float" />
      <NoteBeamed x={242} y={78} scale={0.8} color="#285bcc" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'orchestra': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      {/* Semicircular symphony concert stage viewed from elevated angle */}
      <path d="M 16 154 A 144 120 0 0 1 288 154 Z" fill="#f5ead6" stroke="#b47b4c" strokeWidth="3" />
      <path d="M 46 154 A 110 92 0 0 1 258 154" fill="none" stroke="#d97706" strokeWidth="1.8" strokeDasharray="5 4" />
      <path d="M 82 154 A 72 60 0 0 1 222 154" fill="none" stroke="#d97706" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Back percussion: pair of copper timpani kettledrums */}
      <ellipse cx="138" cy="48" rx="11" ry="8" fill="#c2410c" stroke={INK} strokeWidth="2" />
      <ellipse cx="138" cy="45" rx="11" ry="4.5" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="166" cy="48" rx="11" ry="8" fill="#c2410c" stroke={INK} strokeWidth="2" />
      <ellipse cx="166" cy="45" rx="11" ry="4.5" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />

      {/* Outer arc: Brass & woodwind players (7 musicians) */}
      {[-72, -48, -24, 0, 24, 48, 72].map((deg, idx) => {
        const rad = ((deg - 90) * Math.PI) / 180
        const cx = 152 + Math.cos(rad) * 108
        const cy = 156 + Math.sin(rad) * 86
        return (
          <g key={deg}>
            <path d={`M ${cx - 8} ${cy + 12} A 8 8 0 0 1 ${cx + 8} ${cy + 12} Z`} fill="#1e293b" stroke={INK} strokeWidth="1.6" />
            <circle cx={cx} cy={cy} r="5.5" fill={idx % 2 === 0 ? '#fbd3b4' : '#dfa378'} stroke={INK} strokeWidth="1.6" />
            <circle cx={cx + 7} cy={cy + 4} r="3.2" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
          </g>
        )
      })}

      {/* Inner arc: Strings section with tiny bows & violins/cellos (6 musicians) */}
      {[-68, -42, -18, 18, 42, 68].map((deg, idx) => {
        const rad = ((deg - 90) * Math.PI) / 180
        const cx = 152 + Math.cos(rad) * 68
        const cy = 156 + Math.sin(rad) * 54
        return (
          <g key={deg}>
            <path d={`M ${cx - 9} ${cy + 13} A 9 9 0 0 1 ${cx + 9} ${cy + 13} Z`} fill="#0f172a" stroke={INK} strokeWidth="1.8" />
            <circle cx={cx} cy={cy} r="6" fill={idx % 2 === 0 ? '#dfa378' : '#fbd3b4'} stroke={INK} strokeWidth="1.8" />
            <ellipse cx={cx + 6} cy={cy + 8} rx="4" ry="6" transform={`rotate(-25 ${cx + 6} ${cy + 8})`} fill="#d97706" stroke={INK} strokeWidth="1.3" />
            <line x1={cx - 2} y1={cy + 8} x2={cx + 12} y2={cy + 5} stroke="#78350f" strokeWidth="1.5" />
          </g>
        )
      })}

      {/* Center podium & conductor from behind facing the orchestra */}
      <rect x="136" y="148" width="32" height="10" rx="2" fill="#85532c" stroke={INK} strokeWidth="2" />
      <path d="M 140 150 C 140 132 164 132 164 150 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <circle cx="152" cy="126" r="7.5" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <line x1="162" y1="134" x2="174" y2="120" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'singer': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Warm stage spotlight cone highlighting the performer */}
      <polygon points="120,0 184,0 232,174 72,174" fill="#fef08a" opacity="0.38" />
      <GroundShadow cx={152} cy={173} rx={68} ry={8} />

      {/* Singer standing confidently at a chrome stand microphone */}
      <line x1="130" y1="132" x2="124" y2="169" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <line x1="150" y1="132" x2="156" y2="169" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M 114 88 C 114 70 166 70 166 88 L 162 134 L 118 134 Z"
        fill="#ec4899"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="132,76 140,98 148,76" fill="#fef3c7" />

      {/* Head & hairstyle */}
      <path d="M 118 56 C 116 32 164 32 162 58 L 166 74 L 114 74 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <circle cx="140" cy="56" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="135" cy="54" r="2" fill={INK} />
      <circle cx="147" cy="54" r="2" fill={INK} />
      <ellipse cx="144" cy="63" rx="3.8" ry="4.5" fill="#be123c" />

      {/* Arm holding chrome stand microphone */}
      <path d="M 158 90 L 178 82" stroke="#ec4899" strokeWidth="9" strokeLinecap="round" />
      <circle cx="180" cy="80" r="5" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />

      <line x1="182" y1="68" x2="182" y2="171" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="182" cy="171" rx="18" ry="4.5" fill="#334155" stroke={INK} strokeWidth="2" />
      <rect x="175" y="54" width="12" height="16" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <line x1="175" y1="62" x2="187" y2="62" stroke={INK} strokeWidth="1.6" />

      <StarFourPoint cx={96} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <NoteEighth x={214} y={54} scale={0.9} color="#285bcc" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'solo': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Empty dimmed chairs on left and right in shadow - emphasizing ALONE / 1 */}
      {[56, 248].map((sx) => (
        <g key={sx} opacity="0.32">
          <line x1={sx - 10} y1="126" x2={sx - 12} y2="152" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1={sx + 10} y1="126" x2={sx + 12} y2="152" stroke="#94a3b8" strokeWidth="2.5" />
          <rect x={sx - 13} y="122" width="26" height="5" rx="2" fill="#64748b" />
          <rect x={sx - 11} y="100" width="22" height="22" rx="3" fill="none" stroke="#64748b" strokeWidth="2.4" />
        </g>
      ))}

      {/* Single bright golden spotlight cone onto ONE lone soloist */}
      <polygon points="128,0 176,0 208,162 96,162" fill="#fde047" opacity="0.22" />
      <ellipse cx="152" cy="162" rx="54" ry="11" fill="#fef08a" opacity="0.38" />

      {/* Lone soloist playing violin at center with connected arms */}
      <line x1="145" y1="124" x2="142" y2="160" stroke="#f8fafc" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="159" y1="124" x2="162" y2="160" stroke="#f8fafc" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 136 86 C 136 72 168 72 168 86 L 166 124 L 138 124 Z" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
      <circle cx="152" cy="60" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      {/* Left arm supporting violin neck */}
      <path d="M 164 84 L 178 78" stroke="#ffffff" strokeWidth="8.4" strokeLinecap="round" />
      <path d="M 164 84 L 178 78" stroke="#3b82f6" strokeWidth="5.2" strokeLinecap="round" />
      {/* Violin & bow in solo spotlight */}
      <ellipse cx="166" cy="78" rx="9" ry="5.5" transform="rotate(-15 166 78)" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="179" cy="76" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.4" />
      <line x1="154" y1="90" x2="184" y2="66" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Right arm drawing bow */}
      <path d="M 140 84 Q 146 95 157 88" fill="none" stroke="#ffffff" strokeWidth="8.4" strokeLinecap="round" />
      <path d="M 140 84 Q 146 95 157 88" fill="none" stroke="#3b82f6" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="157" cy="88" r="3.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.4" />

      <NoteEighth x={188} y={48} scale={0.9} color="#fde047" className="vv-anim-float" />
      <StarFourPoint cx={116} cy={46} r={6.5} fill="#fde047" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'musician': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={84} ry={8} />

      {/* Circular music-staff halo framing the versatile musician */}
      <circle cx="152" cy="94" r="66" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2.4" />
      <circle cx="152" cy="94" r="58" fill="none" stroke="#dbeafe" strokeWidth="1.6" strokeDasharray="5 4" />

      {/* Orbiting musical attributes: treble clef, notes, piano corner */}
      <g transform="translate(88 64)">
        <TrebleClefGlyph x={0} y={0} scale={0.72} color="#285bcc" />
      </g>
      <NoteBeamed x={214} y={60} scale={0.85} color="#ec4899" className="vv-anim-float" />
      <NoteEighth x={216} y={118} scale={0.85} color="#f59e0b" className="vv-anim-float-delay" />

      {/* Friendly skilled musician holding an acoustic violin & seated beside piano keys */}
      <path d="M 112 152 C 112 116 192 116 192 152 Z" fill="#0d9488" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="152" cy="82" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 132 78 C 132 56 172 56 172 78 C 162 70 142 70 132 78 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="145" cy="82" r="2.2" fill={INK} />
      <circle cx="159" cy="82" r="2.2" fill={INK} />
      <path d="M 145 91 Q 152 96 159 91" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Instrument tucked under arm */}
      <g transform="rotate(24 176 128)">
        <rect x="173" y="96" width="6" height="24" fill="#78350f" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="176" cy="132" rx="13" ry="17" fill="#d97706" stroke={INK} strokeWidth="2" />
        <circle cx="176" cy="129" r="4" fill="#451a03" />
      </g>

      {/* Mini piano key ledge at front */}
      <rect x="96" y="150" width="112" height="16" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      {[112, 128, 144, 160, 176, 192].map((kx) => (
        <line key={kx} x1={kx} y1="150" x2={kx} y2="166" stroke="#94a3b8" strokeWidth="1.4" />
      ))}
      {[109, 125, 157, 173, 189].map((bx) => (
        <rect key={bx} x={bx} y="150" width="6" height="10" rx="1" fill="#0f172a" />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Styles and genres (10 terms)
     ======================================================================== */

  'classical': () => (
    <VocabSvgCanvas bg="#faf6ee">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />

      {/* Fluted white marble Ionic column on left */}
      <rect x="40" y="152" width="52" height="14" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <rect x="48" y="50" width="36" height="102" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      {[56, 66, 76].map((fx) => (
        <line key={fx} x1={fx} y1="54" x2={fx} y2="148" stroke="#cbd5e1" strokeWidth="2" />
      ))}
      <rect x="40" y="38" width="52" height="12" rx="3" fill="#f1f5f9" stroke={INK} strokeWidth="2.2" />
      <circle cx="44" cy="46" r="7" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <circle cx="88" cy="46" r="7" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />

      {/* Classical powdered-wig marble bust on pedestal at center */}
      <rect x="118" y="144" width="64" height="22" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <path d="M 116 144 C 118 116 182 116 184 144 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      <circle cx="150" cy="86" r="20" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      {/* Rolled Classical wig curls */}
      <path
        d="M 128 84 C 122 64 138 54 150 56 C 162 54 178 64 172 84"
        fill="#e2e8f0"
        stroke={INK}
        strokeWidth="2.4"
      />
      <circle cx="127" cy="86" r="5.5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <circle cx="127" cy="96" r="5.5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <circle cx="173" cy="86" r="5.5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <circle cx="173" cy="96" r="5.5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />

      {/* Golden classical lyre & parchment score on right */}
      <path
        d="M 214 148 L 254 148 L 248 136 L 220 136 Z"
        fill="#d97706"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M 222 136 C 204 114 206 80 218 68 C 224 74 220 84 224 88 M 246 136 C 264 114 262 80 250 68 C 244 74 248 84 244 88"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M 222 136 C 204 114 206 80 218 68 M 246 136 C 264 114 262 80 250 68"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line x1="215" y1="80" x2="253" y2="80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {[228, 234, 240].map((sx) => (
        <line key={sx} x1={sx} y1="80" x2={sx} y2="136" stroke="#b45309" strokeWidth="1.5" />
      ))}
      <NoteEighth x={234} y={46} scale={0.85} color="#b45309" />
    </VocabSvgCanvas>
  ),

  'country': () => (
    <VocabSvgCanvas bg="#fef3c7">
      {/* Warm Western sunset desert horizon + saguaro cactus */}
      <circle cx="232" cy="64" r="28" fill="#fb923c" opacity="0.45" />
      <path d="M 0 144 Q 90 132 184 142 T 304 138 L 304 192 L 0 192 Z" fill="#f59e0b" opacity="0.35" />
      <path
        d="M 52 142 L 52 86 M 52 114 L 38 114 L 38 96 M 52 106 L 66 106 L 66 90"
        fill="none"
        stroke="#15803d"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <GroundShadow cx={158} cy={168} rx={94} ry={8} />

      {/* Acoustic guitar leaning beside Western cowboy boot */}
      <g transform="rotate(16 184 108)">
        <rect x="180" y="34" width="10" height="54" rx="2" fill="#78350f" stroke={INK} strokeWidth="2" />
        <ellipse cx="185" cy="104" rx="22" ry="18" fill="#d97706" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="185" cy="134" rx="28" ry="22" fill="#d97706" stroke={INK} strokeWidth="2.4" />
        <circle cx="185" cy="114" r="9" fill="#451a03" />
        <rect x="172" y="138" width="26" height="6" rx="1.5" fill="#451a03" />
      </g>

      {/* Tan Western cowboy hat perched proudly at upper-left */}
      <g transform="rotate(-12 122 68)">
        <path
          d="M 88 76 C 92 44 106 42 114 50 C 120 55 124 55 130 50 C 138 42 152 44 156 76 Z"
          fill="#d97706"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 90 72 L 154 72" stroke="#78350f" strokeWidth="4.5" />
        <rect x="118" y="69" width="8" height="6" rx="1" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
        <path
          d="M 68 70 C 86 84 158 84 176 70 C 164 88 80 88 68 70 Z"
          fill="#b45309"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Leather cowboy boot with golden star spur */}
      <path
        d="M 96 102 Q 114 108 132 102 L 128 146 L 156 154 C 164 156 164 166 152 166 L 94 166 L 94 154 Z"
        fill="#92400e"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="86" y1="158" x2="96" y2="158" stroke="#f59e0b" strokeWidth="2.6" />
      <circle cx="84" cy="158" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <NoteBeamed x={244} y={50} scale={0.85} color="#b45309" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'hip-hop': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />

      {/* Classic retro boombox behind + DJ dual-turntable deck in front */}
      <path d="M 110 38 L 110 24 L 194 24 L 194 38" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <rect x="64" y="38" width="176" height="62" rx="8" fill="#334155" stroke={INK} strokeWidth="2.5" />
      <circle cx="96" cy="69" r="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
      <circle cx="96" cy="69" r="7" fill="#38bdf8" />
      <circle cx="208" cy="69" r="20" fill="#0f172a" stroke="#ec4899" strokeWidth="2.4" />
      <circle cx="208" cy="69" r="7" fill="#ec4899" />
      {/* Equalizer bars in boombox center */}
      {[134, 143, 152, 161, 170].map((bx, i) => (
        <rect
          key={bx}
          x={bx - 3}
          y={54 + (i % 2) * 6}
          width="6"
          height={26 - (i % 2) * 6}
          rx="2"
          fill={i % 2 === 0 ? '#22d3ee' : '#f472b6'}
          className="vv-box vv-anim-grow"
        />
      ))}

      {/* Dual-turntable DJ controller deck at foreground */}
      <rect x="38" y="106" width="228" height="60" rx="10" fill="#1e293b" stroke={INK} strokeWidth="2.6" />

      {/* Left spinning vinyl platter */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '86px 136px' }}>
        <circle cx="86" cy="136" r="23" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="86" cy="136" r="9" fill="#f59e0b" />
        <line x1="86" y1="115" x2="86" y2="124" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="86" cy="136" r="2.5" fill="#0f172a" />

      {/* Right spinning vinyl platter */}
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '218px 136px' }}>
        <circle cx="218" cy="136" r="23" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="218" cy="136" r="9" fill="#ec4899" />
        <line x1="218" y1="115" x2="218" y2="124" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="218" cy="136" r="2.5" fill="#0f172a" />

      {/* Center crossfader & mixer sliders */}
      <line x1="138" y1="120" x2="138" y2="142" stroke="#64748b" strokeWidth="2.5" />
      <rect x="133" y="126" width="10" height="5" rx="1.5" fill="#38bdf8" />
      <line x1="166" y1="120" x2="166" y2="142" stroke="#64748b" strokeWidth="2.5" />
      <rect x="161" y="132" width="10" height="5" rx="1.5" fill="#ec4899" />
      <line x1="134" y1="154" x2="170" y2="154" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="148" y="149" width="8" height="10" rx="2" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'jazz': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Warm smoky midnight jazz club spotlight */}
      <polygon points="80,0 160,0 220,192 20,192" fill="#f59e0b" opacity="0.14" />

      {/* Upright double bass silhouette in smoky background */}
      <g opacity="0.38">
        <rect x="58" y="34" width="6" height="44" fill="#94a3b8" />
        <ellipse cx="61" cy="100" rx="18" ry="22" fill="#64748b" />
        <ellipse cx="61" cy="136" rx="24" ry="26" fill="#64748b" />
      </g>

      {/* Cool jazz saxophonist in tilted fedora hat & dark sunglasses */}
      <path d="M 96 176 C 96 126 164 126 164 176 Z" fill="#1e293b" stroke="#60a5fa" strokeWidth="2.2" />
      <polygon points="122,128 130,154 138,128" fill="#e2e8f0" />
      <line x1="130" y1="132" x2="130" y2="152" stroke="#2563eb" strokeWidth="3.5" />

      <circle cx="130" cy="92" r="19" fill="#dfa378" stroke={INK} strokeWidth="2.4" />
      {/* Cool dark sunglasses */}
      <rect x="122" y="85" width="11" height="7" rx="2" fill="#090d16" />
      <rect x="136" y="85" width="11" height="7" rx="2" fill="#090d16" />
      <line x1="114" y1="87" x2="147" y2="87" stroke="#090d16" strokeWidth="2" />

      {/* Tilted fedora hat */}
      <g transform="rotate(-12 128 72)">
        <path d="M 108 74 L 114 54 L 144 54 L 150 74 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
        <line x1="110" y1="70" x2="148" y2="70" stroke="#fbbf24" strokeWidth="3.5" />
        <ellipse cx="129" cy="75" rx="30" ry="5.5" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Gleaming golden saxophone held to lips */}
      <path d="M 146 98 Q 166 96 166 112 L 176 154 C 179 166 198 164 202 146 L 210 116 L 190 116 L 186 142" fill="none" stroke="#fbbf24" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="200" cy="116" rx="14" ry="5" fill="#b45309" stroke="#fde047" strokeWidth="2.2" />

      {/* Syncopated golden jazz notes floating up */}
      <NoteEighth x={228} y={84} scale={0.95} color="#fde047" className="vv-anim-float" />
      <NoteBeamed x={252} y={50} scale={0.9} color="#fbbf24" className="vv-anim-float-delay" />
      <StarFourPoint cx={210} cy={36} r={6} fill="#fde047" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'latin': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={102} ry={8} />

      {/* Twin wooden bongo / conga fiesta drums */}
      <path d="M 114 102 L 156 102 L 150 164 L 120 164 Z" fill="#ea580c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="135" cy="102" rx="21" ry="6" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <line x1="118" y1="124" x2="152" y2="124" stroke="#fde047" strokeWidth="3" />

      <path d="M 160 112 L 198 112 L 193 164 L 165 164 Z" fill="#dc2626" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="179" cy="112" rx="19" ry="5.5" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <line x1="163" y1="132" x2="195" y2="132" stroke="#2dd4bf" strokeWidth="3" />
      <rect x="150" y="128" width="14" height="8" rx="2" fill="#475569" stroke={INK} strokeWidth="1.6" />

      {/* Animated pair of hand-painted fiesta maracas shaking */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '78px 136px' }}>
        <rect x="74" y="100" width="8" height="44" rx="4" fill="#b45309" stroke={INK} strokeWidth="2" />
        <ellipse cx="78" cy="76" rx="21" ry="26" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        <polyline points="59,76 69,68 78,78 87,68 97,76" fill="none" stroke="#fde047" strokeWidth="3.2" strokeLinejoin="round" />
        <line x1="60" y1="86" x2="96" y2="86" stroke="#14b8a6" strokeWidth="2.8" />
      </g>

      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '236px 136px' }}>
        <rect x="232" y="96" width="8" height="44" rx="4" fill="#b45309" stroke={INK} strokeWidth="2" />
        <ellipse cx="236" cy="72" rx="20" ry="25" fill="#14b8a6" stroke={INK} strokeWidth="2.4" />
        <polyline points="218,72 227,64 236,74 245,64 254,72" fill="none" stroke="#fde047" strokeWidth="3.2" strokeLinejoin="round" />
        <line x1="219" y1="82" x2="253" y2="82" stroke="#ef4444" strokeWidth="2.8" />
      </g>

      {/* Crimson flamenco/salsa rose */}
      <g transform="translate(154 62)">
        <path d="M 0 12 Q 16 14 24 4 Q 14 2 0 12 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
        <circle cx="0" cy="0" r="14" fill="#e11d48" stroke={INK} strokeWidth="2.2" />
        <path d="M -6 -2 C -4 -9 6 -9 7 -1 C 8 6 -5 7 -6 1 C -6 -3 2 -4 2 0" fill="none" stroke="#fecdd3" strokeWidth="2" strokeLinecap="round" />
      </g>

      <NoteBeamed x={122} y={36} scale={0.85} color="#ea580c" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'opera': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Grand crimson velvet opera house curtains with gold tassels */}
      <path d="M 0 0 L 76 0 C 66 56 54 114 34 192 L 0 192 Z" fill="#b91c1c" stroke={INK} strokeWidth="2.4" />
      <path d="M 304 0 L 228 0 C 238 56 250 114 270 192 L 304 192 Z" fill="#b91c1c" stroke={INK} strokeWidth="2.4" />
      <path d="M 0 0 Q 76 34 152 14 Q 228 34 304 0 L 304 22 Q 228 48 152 28 Q 76 48 0 22 Z" fill="#dc2626" stroke="#fbbf24" strokeWidth="2.2" />

      {/* Dramatic operatic diva in grand gown & horned Valkyrie crown hitting high C */}
      <path d="M 108 176 C 114 118 190 118 196 176 Z" fill="#7c3aed" stroke="#fbbf24" strokeWidth="2.5" />
      <polygon points="138,124 152,152 166,124" fill="#fde68a" />
      <circle cx="152" cy="88" r="19" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      {/* Dramatic open mouth singing soaring note */}
      <ellipse cx="152" cy="95" rx="5.5" ry="7" fill="#7f1d1d" stroke={INK} strokeWidth="1.6" />
      <path d="M 142 82 Q 146 78 149 82 M 155 82 Q 158 78 162 82" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Classic operatic Valkyrie horned crown */}
      <path d="M 134 74 C 118 68 114 52 122 44 C 122 56 128 64 138 68" fill="#fef3c7" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 170 74 C 186 68 190 52 182 44 C 182 56 176 64 166 68" fill="#fef3c7" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 133 76 A 19 14 0 0 1 171 76 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />

      {/* Clasped dramatic hands */}
      <circle cx="152" cy="134" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Pulsing acoustic rings from high note */}
      <circle cx="152" cy="95" r="32" fill="none" stroke="#fde047" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      {/* Golden lorgnette opera glasses in foreground right */}
      <g transform="translate(226 144)">
        <line x1="20" y1="8" x2="28" y2="38" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="-6" cy="0" r="10" fill="#38bdf8" stroke="#fbbf24" strokeWidth="3" />
        <circle cx="14" cy="0" r="10" fill="#38bdf8" stroke="#fbbf24" strokeWidth="3" />
        <line x1="2" y1="-2" x2="6" y2="-2" stroke="#fbbf24" strokeWidth="3" />
      </g>
    </VocabSvgCanvas>
  ),

  'pop': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      {/* Sparkling silver disco mirror ball hanging from top */}
      <line x1="152" y1="0" x2="152" y2="24" stroke="#64748b" strokeWidth="2.4" />
      <circle cx="152" cy="48" r="24" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      {[-12, 0, 12].map((dy) => (
        <line key={dy} x1="130" y1={48 + dy} x2="174" y2={48 + dy} stroke="#94a3b8" strokeWidth="1.5" />
      ))}
      {[-10, 0, 10].map((dx) => (
        <line key={dx} x1={152 + dx} y1="25" x2={152 + dx} y2="71" stroke="#94a3b8" strokeWidth="1.5" />
      ))}
      <StarFourPoint cx={112} cy={38} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={194} cy={44} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Bright star-shaped pop stage emblem + glossy popping bubbles */}
      <polygon
        points="152,80 165,108 196,112 173,133 179,164 152,148 125,164 131,133 108,112 139,108"
        fill="#ec4899"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <NoteBeamed x={152} y={128} scale={0.95} color="#ffffff" />

      {/* Glossy pastel bubbles popping into musical sparkles */}
      <g className="vv-box vv-anim-float">
        <circle cx="68" cy="112" r="22" fill="#fbcfe8" stroke="#ec4899" strokeWidth="2.2" />
        <path d="M 56 102 A 14 14 0 0 1 68 96" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        <NoteEighth x={66} y={118} scale={0.8} color="#be185d" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <circle cx="236" cy="108" r="20" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />
        <path d="M 226 98 A 12 12 0 0 1 236 93" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <NoteEighth x={234} y={114} scale={0.75} color="#0369a1" />
      </g>
      <circle cx="236" cy="108" r="24" fill="none" stroke="#38bdf8" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
    </VocabSvgCanvas>
  ),

  'rap': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={112} cy={173} rx={72} ry={8} />

      {/* MC in hoodie, gold chain, and backwards flat-brim cap gripping mic up close */}
      <path d="M 56 168 C 58 118 150 118 152 168 Z" fill="#1e293b" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* Hoodie strings & golden chain */}
      <path d="M 84 124 A 20 18 0 0 0 124 124" fill="none" stroke="#fbbf24" strokeWidth="3.5" />
      <circle cx="104" cy="144" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />

      <circle cx="104" cy="84" r="22" fill="#dfa378" stroke={INK} strokeWidth="2.4" />
      <circle cx="112" cy="82" r="2.3" fill={INK} />
      <ellipse cx="118" cy="93" rx="4" ry="4.5" fill="#7f1d1d" />

      {/* Backwards crimson flat-brim street cap */}
      <path d="M 82 78 A 22 20 0 0 1 126 78 Z" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
      <line x1="60" y1="78" x2="88" y2="78" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="60" y1="78" x2="88" y2="78" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />

      {/* Bent hoodie arm & hand cupping dynamic microphone right at mouth */}
      <path d="M 130 140 Q 148 130 140 108" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
      <path d="M 130 140 Q 148 130 140 108" fill="none" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
      <g transform="rotate(25 144 98)">
        <rect x="138" y="92" width="10" height="32" rx="3" fill="#334155" stroke={INK} strokeWidth="2" />
        <circle cx="143" cy="86" r="9" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      </g>
      <circle cx="140" cy="106" r="8" fill="#dfa378" stroke={INK} strokeWidth="2" />

      {/* Rapid-fire rhythmic flow blocks & beats shooting forward */}
      <g className="vv-anim-slide-right">
        <rect x="172" y="64" width="84" height="18" rx="9" fill="#285bcc" />
        <rect x="180" y="70" width="22" height="6" rx="3" fill="#ffffff" />
        <rect x="208" y="70" width="14" height="6" rx="3" fill="#93c5fd" />
        <rect x="228" y="70" width="20" height="6" rx="3" fill="#ffffff" />

        <rect x="182" y="92" width="90" height="18" rx="9" fill="#f59e0b" />
        <rect x="190" y="98" width="14" height="6" rx="3" fill="#ffffff" />
        <rect x="210" y="98" width="28" height="6" rx="3" fill="#fef3c7" />
        <rect x="244" y="98" width="18" height="6" rx="3" fill="#ffffff" />

        <NoteBeamed x={218} y={134} scale={0.85} color="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'rock (music)': () => (
    <VocabSvgCanvas bg="#111827">
      {/* Dual rock amplifier speaker cabinet stack blasting sound */}
      <rect x="28" y="46" width="74" height="52" rx="5" fill="#1f2937" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="49" cy="72" r="13" fill="#0f172a" stroke="#475569" strokeWidth="2" />
      <circle cx="81" cy="72" r="13" fill="#0f172a" stroke="#475569" strokeWidth="2" />
      <rect x="28" y="102" width="74" height="58" rx="5" fill="#1f2937" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="49" cy="131" r="14" fill="#0f172a" stroke="#475569" strokeWidth="2" />
      <circle cx="81" cy="131" r="14" fill="#0f172a" stroke="#475569" strokeWidth="2" />
      <circle cx="65" cy="102" r="34" fill="none" stroke="#ef4444" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />

      {/* Jagged crimson Flying-V rock guitar */}
      <g transform="rotate(-28 174 106)">
        <rect x="169" y="20" width="10" height="76" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
        <polygon points="169,20 165,4 183,4 179,20" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <polygon
          points="174,84 141,158 161,158 174,124 187,158 207,158"
          fill="#ef4444"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="166" y="96" width="16" height="5" rx="1.5" fill="#f8fafc" />
        <rect x="166" y="106" width="16" height="5" rx="1.5" fill="#f8fafc" />
      </g>

      {/* High-voltage golden lightning bolts */}
      <polygon
        points="222,20 204,52 220,52 206,82 238,44 222,44"
        fill="#fde047"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
        className="vv-box vv-anim-twinkle"
      />

      {/* Classic rock-on horns hand sign anchored to bottom frame with studded cuff & sleeve */}
      <g transform="translate(256 136)">
        <rect x="-17" y="28" width="34" height="34" rx="4" fill="#1f2937" stroke="#64748b" strokeWidth="2" />
        <rect x="-15" y="19" width="30" height="10" rx="2.5" fill="#0f172a" stroke="#64748b" strokeWidth="1.8" />
        {[-8, 0, 8].map((sx) => (
          <circle key={sx} cx={sx} cy="24" r="1.9" fill="#e2e8f0" />
        ))}
        <rect x="-14" y="-6" width="28" height="27" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <rect x="-14" y="-28" width="7.5" height="24" rx="3.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <rect x="6.5" y="-26" width="7.5" height="22" rx="3.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <rect x="-6.5" y="-12" width="6.5" height="12" rx="3" fill="#dfa378" stroke={INK} strokeWidth="1.8" />
        <rect x="0" y="-12" width="6.5" height="12" rx="3" fill="#dfa378" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'soul': (uid) => (
    <VocabSvgCanvas bg="#2e1065">
      <defs>
        <radialGradient id={`${uid}-soul`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm golden Motown / Soul aura */}
      <circle cx="152" cy="94" r="82" fill={`url(#${uid}-soul)`} />

      {/* Smooth warm golden gospel/soul waves */}
      <path d="M 24 128 Q 88 98 152 124 T 280 116" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.65" className="vv-anim-wave" />
      <path d="M 24 142 Q 88 116 152 138 T 280 132" fill="none" stroke="#ec4899" strokeWidth="2.6" opacity="0.65" className="vv-anim-wave-delay" />

      {/* Glowing heartfelt soul emblem behind vintage chrome ribbon mic */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 128 C 102 96 106 46 132 46 C 144 46 152 56 152 62 C 152 56 160 46 172 46 C 198 46 202 96 152 128 Z"
          fill="#fb7185"
          stroke="#fde047"
          strokeWidth="2.8"
        />
      </g>

      {/* Classic 1960s chrome Motown pill/ribbon microphone at center */}
      <line x1="152" y1="120" x2="152" y2="180" stroke="#cbd5e1" strokeWidth="4" />
      <path d="M 134 94 A 18 18 0 0 0 170 94" fill="none" stroke="#cbd5e1" strokeWidth="3.2" />
      <rect x="139" y="68" width="26" height="38" rx="13" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      {[76, 82, 88, 94].map((gy) => (
        <line key={gy} x1="143" y1={gy} x2="161" y2={gy} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      ))}

      <NoteEighth x={88} y={64} scale={0.95} color="#fde047" className="vv-anim-float" />
      <NoteBeamed x={218} y={66} scale={0.9} color="#fde047" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Music, listening, and recordings (12 terms)
     ======================================================================== */

  'album': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-sleeve`}>
          <rect x="46" y="32" width="128" height="128" rx="8" />
        </clipPath>
      </defs>
      <GroundShadow cx={154} cy={170} rx={98} ry={8} />

      {/* Black 12-inch vinyl LP record peeking out the right side of the square album cover */}
      <circle cx="192" cy="96" r="58" fill="#0f172a" stroke={INK} strokeWidth="2.6" />
      <circle cx="192" cy="96" r="46" fill="none" stroke="#334155" strokeWidth="1.4" />
      <circle cx="192" cy="96" r="34" fill="none" stroke="#334155" strokeWidth="1.4" />
      <circle cx="192" cy="96" r="19" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      <circle cx="192" cy="96" r="4" fill="#f4f8fd" />

      {/* Square illustrated album cover sleeve */}
      <g clipPath={`url(#${uid}-sleeve)`}>
        <rect x="46" y="32" width="128" height="128" fill="#1e3a8a" />
        <circle cx="110" cy="80" r="26" fill="#fbbf24" />
        <polygon points="46,160 88,98 130,160" fill="#2563eb" />
        <polygon points="88,160 132,92 174,160" fill="#0d9488" />
        <NoteBeamed x={82} y={64} scale={0.75} color="#ffffff" />
      </g>
      <rect x="46" y="32" width="128" height="128" rx="8" fill="none" stroke={INK} strokeWidth="2.8" />
    </VocabSvgCanvas>
  ),

  'lyrics': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={78} ry={8} />

      {/* Song lyrics sheet / karaoke card with highlighted verse lines (zero alphabetic letters!) */}
      <rect x="68" y="20" width="168" height="150" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="68" y="20" width="168" height="32" rx="14" fill="#285bcc" />
      <rect x="68" y="38" width="168" height="14" fill="#285bcc" />

      {/* Header singing-note + quotation marks emblem */}
      <NoteEighth x={94} y={41} scale={0.72} color="#ffffff" />
      <rect x="114" y="33" width="64" height="6" rx="3" fill="#93c5fd" />

      {/* Stanza 1 lines */}
      <rect x="88" y="66" width="114" height="7" rx="3.5" fill="#cbd5e1" />
      {/* Active highlighted karaoke lyric line with bouncing note cursor */}
      <rect x="82" y="82" width="140" height="20" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
      <rect x="90" y="89" width="58" height="7" rx="3.5" fill="#d97706" />
      <rect x="154" y="89" width="56" height="7" rx="3.5" fill="#fcd34d" />
      <g className="vv-box vv-anim-wave">
        <circle cx="148" cy="79" r="5" fill="#ef4444" />
      </g>

      {/* Stanza 2 lines */}
      <rect x="88" y="112" width="122" height="7" rx="3.5" fill="#cbd5e1" />
      <rect x="88" y="128" width="96" height="7" rx="3.5" fill="#cbd5e1" />
      <rect x="88" y="144" width="110" height="7" rx="3.5" fill="#e2e8f0" />

      {/* Mini vocal microphone badge at bottom-right */}
      <circle cx="234" cy="148" r="18" fill="#ec4899" stroke="#ffffff" strokeWidth="2.5" />
      <rect x="230" y="138" width="8" height="12" rx="4" fill="#ffffff" />
      <path d="M 227 146 A 7 7 0 0 0 241 146 M 234 153 L 234 159" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'music': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Flowing five-line musical staff sweeping gracefully across the canvas */}
      {[0, 9, 18, 27, 36].map((dy) => (
        <path
          key={dy}
          d={`M 18 ${88 + dy} C 96 ${56 + dy} 198 ${116 + dy} 286 ${74 + dy}`}
          fill="none"
          stroke="#93c5fd"
          strokeWidth="2"
        />
      ))}

      {/* Sculpted blue Treble Clef on left */}
      <TrebleClefGlyph x={54} y={98} scale={1.35} color="#285bcc" />

      {/* Rich symphony of colorful floating musical notes */}
      <NoteEighth x={112} y={92} scale={1.15} color="#ef4444" className="vv-anim-float" />
      <NoteBeamed x={166} y={108} scale={1.15} color="#f59e0b" className="vv-anim-float-delay" />
      <NoteEighth x={222} y={104} scale={1.15} color="#0d9488" className="vv-anim-float" />
      <NoteBeamed x={256} y={64} scale={0.95} color="#7c3aed" className="vv-anim-float-delay" />

      <StarFourPoint cx={142} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={146} r={6} fill="#60a5fa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'music store': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk */}
      <rect x="0" y="158" width="304" height="34" fill="#e2e8f0" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#94a3b8" strokeWidth="2.4" />

      {/* Music shop building facade */}
      <rect x="44" y="42" width="216" height="116" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.6" />

      {/* Rooftop emblem sign: guitar + eighth note (zero English text!) */}
      <rect x="108" y="14" width="88" height="28" rx="8" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <g transform="rotate(-25 138 28)">
        <ellipse cx="134" cy="29" rx="7" ry="5.5" fill="#f59e0b" />
        <line x1="140" y1="29" x2="152" y2="29" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <NoteEighth x={168} y={33} scale={0.72} color="#38bdf8" />

      {/* Striped red-and-white storefront awning */}
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M ${40 + i * 24.8} 42 L ${40 + (i + 1) * 24.8} 42 L ${40 + (i + 1) * 24.8} 60 A 12.4 8 0 0 1 ${40 + i * 24.8} 60 Z`}
          fill={i % 2 === 0 ? '#ef4444' : '#ffffff'}
          stroke={INK}
          strokeWidth="2"
        />
      ))}

      {/* Large display window showing guitars, drum & saxophone inside */}
      <rect x="58" y="74" width="128" height="68" rx="5" fill="#eaf3ff" stroke={INK} strokeWidth="2.2" />
      {/* Hanging guitars */}
      <line x1="84" y1="74" x2="84" y2="88" stroke="#64748b" strokeWidth="2" />
      <ellipse cx="84" cy="108" rx="11" ry="15" fill="#d97706" stroke={INK} strokeWidth="1.8" />
      <circle cx="84" cy="106" r="3.5" fill="#451a03" />

      <line x1="116" y1="74" x2="116" y2="88" stroke="#64748b" strokeWidth="2" />
      <polygon points="116,96 106,122 116,116 126,122" fill="#2563eb" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Red drum & golden sax in display window */}
      <circle cx="148" cy="126" r="12" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <circle cx="148" cy="126" r="8.5" fill="#ffffff" />
      <path d="M 166 92 L 168 122 C 169 128 176 128 178 118" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />

      {/* Glass shop entrance door */}
      <rect x="198" y="78" width="48" height="80" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <circle cx="206" cy="120" r="2.8" fill="#f59e0b" stroke={INK} strokeWidth="1.4" />
      <rect x="194" y="158" width="56" height="7" rx="2" fill="#b45309" />
    </VocabSvgCanvas>
  ),

  'microphone': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-micbody`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />

      {/* Subtle acoustic capture ring around grille */}
      <circle cx="180" cy="65" r="36" fill="none" stroke="#60a5fa" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      {/* Cord curving from bottom XLR plug */}
      <path d="M 106.5 146.5 C 86 168 134 178 178 164" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />

      <g transform="rotate(42 152 96)">
        {/* Tapered dark handheld microphone body + ON/OFF slider */}
        <path
          d="M 136 74 L 168 74 L 160 156 L 144 156 Z"
          fill={`url(#${uid}-micbody)`}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect x="148" y="96" width="8" height="18" rx="3" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.4" />
        <rect x="149" y="98" width="6" height="8" rx="2" fill="#22c55e" />
        <rect x="147" y="156" width="10" height="8" rx="2" fill="#334155" stroke={INK} strokeWidth="2" />

        {/* Spherical silver wire-mesh grille */}
        <circle cx="152" cy="54" r="24" fill="#cbd5e1" stroke={INK} strokeWidth="2.6" />
        {[-12, -4, 4, 12].map((off) => (
          <g key={off}>
            <line x1={132} y1={54 + off} x2={172} y2={54 + off} stroke="#64748b" strokeWidth="1.3" />
            <line x1={152 + off} y1={34} x2={152 + off} y2={74} stroke="#64748b" strokeWidth="1.3" />
          </g>
        ))}
        {/* Metallic collar band */}
        <rect x="127" y="51" width="50" height="6" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'beat': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Concentric shockwave rings from heavy bass downbeat */}
      <circle cx="152" cy="84" r="54" fill="none" stroke="#ef4444" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="84" r="64" fill="none" stroke="#fca5a5" strokeWidth="1.8" />

      {/* Thumping speaker woofer / kick drum cone */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="84" r="46" fill="#1e293b" stroke={INK} strokeWidth="2.8" />
        <circle cx="152" cy="84" r="34" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        <circle cx="152" cy="84" r="15" fill="#0f172a" stroke="#fca5a5" strokeWidth="2" />
        <path d="M 145 78 A 10 10 0 0 1 157 76" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* 4 steady equal beat markers (1 - 2 - 3 - 4) with heavy downbeat accent on 1 */}
      <line x1="70" y1="158" x2="234" y2="158" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
      {[76, 126.7, 177.3, 228].map((bx, i) => (
        <g key={bx}>
          <circle
            cx={bx}
            cy="158"
            r={i === 0 ? 13 : 9.5}
            fill={i === 0 ? '#ef4444' : '#ffffff'}
            stroke={i === 0 ? '#991b1b' : '#285bcc'}
            strokeWidth="2.4"
          />
          <text
            x={bx}
            y="162"
            textAnchor="middle"
            fill={i === 0 ? '#ffffff' : '#1e2f47'}
            fontSize={i === 0 ? '12' : '10.5'}
            fontWeight="800"
          >
            {i + 1}
          </text>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'headphones': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />

      {/* Padded curved over-ear headband */}
      <path
        d="M 82 106 A 70 68 0 0 1 222 106"
        fill="none"
        stroke={INK}
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M 82 106 A 70 68 0 0 1 222 106"
        fill="none"
        stroke="#285bcc"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Soft top inner cushion */}
      <path
        d="M 114 44 A 48 44 0 0 1 190 44"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Metal yokes */}
      <rect x="78" y="96" width="8" height="22" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <rect x="218" y="96" width="8" height="22" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2" />

      {/* Left & right plush over-ear cups */}
      <g transform="rotate(8 86 130)">
        <rect x="66" y="106" width="26" height="48" rx="13" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
        <rect x="86" y="104" width="14" height="52" rx="7" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      </g>
      <g transform="rotate(-8 218 130)">
        <rect x="212" y="106" width="26" height="48" rx="13" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
        <rect x="204" y="104" width="14" height="52" rx="7" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Sound equalizer bars dancing between the earcups */}
      {[128, 140, 152, 164, 176].map((ex, i) => {
        const h = [24, 40, 52, 36, 22][i]
        return (
          <rect
            key={ex}
            x={ex - 3.5}
            y={146 - h}
            width="7"
            height={h}
            rx="3.5"
            fill={i % 2 === 0 ? '#3b82f6' : '#ec4899'}
            className="vv-box vv-anim-grow"
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'melody': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Faint five-line staff showing vertical pitch height */}
      {[54, 74, 94, 114, 134].map((sy) => (
        <line key={sy} x1="28" y1={sy} x2="276" y2={sy} stroke="#dbeafe" strokeWidth="2" />
      ))}

      {/* Graceful rising-and-falling pitch contour connecting notes of varying heights */}
      <path
        d="M 46 126 C 78 126 84 68 112 68 C 138 68 144 106 168 106 C 192 106 202 48 226 48 C 246 48 254 84 264 84"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M 46 126 C 78 126 84 68 112 68 C 138 68 144 106 168 106 C 192 106 202 48 226 48 C 246 48 254 84 264 84"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.32"
      />

      {/* Glowing melody notes perched at each rising & falling pitch vertex */}
      {[
        [46, 126, '#3b82f6'],
        [112, 68, '#ec4899'],
        [168, 106, '#f59e0b'],
        [226, 48, '#10b981'],
        [264, 84, '#7c3aed'],
      ].map(([nx, ny, col], idx) => (
        <g key={idx} className={idx % 2 === 0 ? 'vv-box vv-anim-float' : 'vv-box vv-anim-float-delay'}>
          <circle cx={nx} cy={ny} r="10" fill={col} stroke="#ffffff" strokeWidth="2.6" />
          <line x1={nx + 7} y1={ny} x2={nx + 7} y2={ny - 24} stroke={col} strokeWidth="2.8" strokeLinecap="round" />
          <path d={`M ${nx + 7} ${ny - 24} Q ${nx + 16} ${ny - 19} ${nx + 14} ${ny - 12}`} fill="none" stroke={col} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'playlist': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={175} rx={82} ry={7} />

      {/* Modern playlist / track-queue UI card */}
      <rect x="58" y="16" width="188" height="158" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Playlist header with cover square + green circular Play button */}
      <rect x="72" y="28" width="32" height="32" rx="7" fill="#285bcc" />
      <NoteBeamed x={88} y={48} scale={0.68} color="#ffffff" />
      <rect x="112" y="34" width="66" height="8" rx="4" fill="#1e2f47" />
      <rect x="112" y="48" width="44" height="6" rx="3" fill="#94a3b8" />
      <circle cx="218" cy="44" r="14" fill="#16a34a" stroke={INK} strokeWidth="2" />
      <polygon points="214,38 226,44 214,50" fill="#ffffff" />

      {/* 4 stacked numbered track rows */}
      {[
        { n: 1, y: 70, col: '#f59e0b', active: false },
        { n: 2, y: 95, col: '#ec4899', active: true },
        { n: 3, y: 120, col: '#06b6d4', active: false },
        { n: 4, y: 145, col: '#8b5cf6', active: false },
      ].map(({ n, y, col, active }) => (
        <g key={n}>
          <rect
            x="70"
            y={y}
            width="164"
            height="20"
            rx="6"
            fill={active ? '#dbeafe' : '#f8fafc'}
            stroke={active ? '#3b82f6' : 'none'}
            strokeWidth="1.6"
          />
          <text x="80" y={y + 14} textAnchor="middle" fill={active ? '#1d4ed8' : '#64748b'} fontSize="10.5" fontWeight="800">
            {n}
          </text>
          <rect x="90" y={y + 4} width="12" height="12" rx="3" fill={col} />
          <rect x="108" y={y + 7} width={active ? '78' : '94'} height="6" rx="3" fill={active ? '#1e2f47' : '#94a3b8'} />
          {active && (
            <g>
              <rect x="208" y={y + 6} width="3.2" height="10" rx="1.5" fill="#16a34a" className="vv-box vv-anim-grow" />
              <rect x="214" y={y + 4} width="3.2" height="12" rx="1.5" fill="#16a34a" className="vv-box vv-anim-grow" />
              <rect x="220" y={y + 8} width="3.2" height="8" rx="1.5" fill="#16a34a" className="vv-box vv-anim-grow" />
            </g>
          )}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'rhythm': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      <GroundShadow cx={78} cy={164} rx={42} ry={7} />

      {/* Classic wooden pyramid metronome with swinging pendulum on left */}
      <polygon points="46,158 64,42 92,42 110,158" fill="#b47b4c" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="58,144 68,54 88,54 98,144" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
      {[68, 84, 100, 116, 132].map((ty) => (
        <line key={ty} x1="73" y1={ty} x2="83" y2={ty} stroke="#92400e" strokeWidth="1.5" />
      ))}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '78px 142px' }}>
        <line x1="78" y1="142" x2="78" y2="50" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="71,78 85,78 82,90 74,90" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      </g>
      <circle cx="78" cy="142" r="4.5" fill={INK} />

      {/* Syncopated LONG - short - short - LONG - short rhythmic duration blocks on right */}
      <line x1="130" y1="126" x2="280" y2="126" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      {[
        { x: 132, w: 38, col: '#285bcc' },
        { x: 176, w: 16, col: '#ec4899' },
        { x: 198, w: 16, col: '#ec4899' },
        { x: 220, w: 36, col: '#285bcc' },
        { x: 262, w: 16, col: '#f59e0b' },
      ].map(({ x, w, col }, idx) => (
        <g key={idx}>
          <rect x={x} y="102" width={w} height="18" rx="5" fill={col} stroke={INK} strokeWidth="2" />
          <line x1={x + w / 2} y1="126" x2={x + w / 2} y2="134" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Corresponding quarter & beamed eighth/sixteenth stems above */}
      <NoteEighth x={150} y={84} scale={0.9} color="#285bcc" />
      <NoteBeamed x={196} y={84} scale={0.9} color="#ec4899" />
      <NoteEighth x={238} y={84} scale={0.9} color="#285bcc" />
    </VocabSvgCanvas>
  ),

  'song': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />

      {/* Single-song vocal player card + joyful singing bluebird crest */}
      <rect x="64" y="22" width="176" height="148" rx="18" fill="#ffffff" stroke={INK} strokeWidth="2.6" />

      {/* Warm song artwork window featuring a singing bluebird + musical heart */}
      <rect x="80" y="34" width="144" height="80" rx="12" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      <g className="vv-box vv-anim-float">
        {/* Singing songbird */}
        <ellipse cx="132" cy="80" rx="18" ry="14" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
        <circle cx="144" cy="68" r="11" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
        <polygon points="154,65 165,62 156,70" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
        <polygon points="155,70 164,74 154,73" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
        <circle cx="146" cy="66" r="2" fill="#ffffff" />
        <path d="M 116 82 L 102 74 L 106 88 Z" fill="#1d4ed8" stroke={INK} strokeWidth="1.8" />
      </g>
      <NoteBeamed x={188} y={64} scale={0.9} color="#ec4899" className="vv-anim-float-delay" />
      <NoteEighth x={208} y={88} scale={0.75} color="#285bcc" className="vv-anim-float" />

      {/* Single-song playback progress scrubber & transport buttons */}
      <line x1="84" y1="128" x2="220" y2="128" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <line x1="84" y1="128" x2="162" y2="128" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />
      <circle cx="162" cy="128" r="5.5" fill="#285bcc" stroke="#ffffff" strokeWidth="2" />

      {/* Prev / Play / Next */}
      <polygon points="122,149 112,144 112,154" fill="#64748b" transform="rotate(180 117 149)" />
      <circle cx="152" cy="149" r="13" fill="#285bcc" />
      <polygon points="149,143 159,149 149,155" fill="#ffffff" />
      <polygon points="192,149 182,144 182,154" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  'streaming': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={176} rx={62} ry={6} />

      {/* Cloud in sky with musical note */}
      <path
        d="M 106 62 C 92 62 84 52 88 40 C 90 30 102 26 112 30 C 118 16 142 14 154 24 C 166 16 188 22 190 36 C 204 38 208 58 192 62 Z"
        fill="#ffffff"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <NoteBeamed x={144} y={48} scale={0.85} color="#285bcc" />

      {/* Wireless Wi-Fi signal waves & streaming notes flowing down to phone */}
      <path d="M 126 74 Q 152 86 178 74" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 136 84 Q 152 92 168 84" fill="none" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />

      <g className="vv-anim-slide-down">
        <NoteEighth x={136} y={102} scale={0.72} color="#ec4899" />
        <NoteEighth x={166} y={106} scale={0.72} color="#0d9488" />
      </g>

      {/* Smartphone at bottom with earbuds */}
      <rect x="118" y="114" width="68" height="58" rx="10" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
      <rect x="124" y="122" width="56" height="42" rx="5" fill="#dbeafe" />
      {/* Streaming audio wave inside phone */}
      {[136, 144, 152, 160, 168].map((wx, i) => (
        <rect
          key={wx}
          x={wx - 2.5}
          y={134 + (i % 2) * 5}
          width="5"
          height={20 - (i % 2) * 8}
          rx="2.5"
          fill="#2563eb"
          className="vv-box vv-anim-grow"
        />
      ))}

      {/* Wireless earbuds flanking the phone */}
      <circle cx="94" cy="140" r="8" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="91" y="146" width="6" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="210" cy="140" r="8" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="207" y="146" width="6" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Performing, rehearsing, and events (13 terms)
     ======================================================================== */

  'busk': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Outdoor street sidewalk & classic cast-iron streetlamp */}
      <rect x="0" y="152" width="304" height="40" fill="#e2e8f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#94a3b8" strokeWidth="2.4" />
      <line x1="46" y1="36" x2="46" y2="152" stroke="#334155" strokeWidth="4.5" />
      <polygon points="36,36 56,36 52,20 40,20" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
      <polygon points="33,20 59,20 46,12" fill="#334155" stroke={INK} strokeWidth="2" />

      {/* Street guitarist busking */}
      <line x1="100" y1="118" x2="94" y2="156" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="116" y1="118" x2="122" y2="156" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M 88 82 C 88 68 128 68 128 82 L 124 120 L 92 120 Z" fill="#0d9488" stroke={INK} strokeWidth="2.3" />
      <circle cx="108" cy="54" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <g transform="rotate(-18 114 98)">
        <ellipse cx="104" cy="100" rx="16" ry="13" fill="#d97706" stroke={INK} strokeWidth="2" />
        <line x1="118" y1="100" x2="148" y2="100" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      </g>
      <NoteEighth x={148} y={50} scale={0.85} color="#285bcc" className="vv-anim-float" />

      {/* Open velvet-lined guitar case on pavement filled with golden tip coins */}
      <ellipse cx="206" cy="162" rx="44" ry="12" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="206" cy="162" rx="37" ry="8.5" fill="#dc2626" />
      <ellipse cx="202" cy="146" rx="38" ry="8" transform="rotate(-10 202 146)" fill="#334155" stroke={INK} strokeWidth="2.2" />
      {[188, 204, 218].map((cx, i) => (
        <circle key={cx} cx={cx} cy={161 + (i % 2) * 2} r="5.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
      ))}

      {/* Passerby sleeve & hand entering from right edge dropping a golden $ coin into open case */}
      <path d="M 308 86 L 256 98" stroke={INK} strokeWidth="18.5" strokeLinecap="round" />
      <path d="M 308 86 L 256 98" stroke="#6366f1" strokeWidth="14" strokeLinecap="round" />
      <path d="M 254 98 L 231 103" stroke={INK} strokeWidth="12.5" strokeLinecap="round" />
      <path d="M 254 98 L 231 103" stroke="#dfa378" strokeWidth="8.2" strokeLinecap="round" />
      <circle cx="228" cy="104" r="6" fill="#dfa378" stroke={INK} strokeWidth="2" />
      <g className="vv-anim-slide-down">
        <circle cx="222" cy="124" r="9" fill="#fde047" stroke="#b45309" strokeWidth="2" />
        <text x="222" y="128" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'compose': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      {/* Row of reference piano keys at top of desk */}
      <rect x="44" y="12" width="216" height="28" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={44 + (i + 1) * 18} y1="12" x2={44 + (i + 1) * 18} y2="40" stroke="#cbd5e1" strokeWidth="1.4" />
      ))}
      {[0, 1, 3, 4, 5, 7, 8, 10].map((wi) => (
        <rect key={wi} x={44 + (wi + 1) * 18 - 4.5} y="12" width="9" height="17" rx="1.5" fill="#0f172a" />
      ))}

      {/* Angled sheet of five-line manuscript paper */}
      <g transform="rotate(-4 146 114)">
        <rect x="52" y="54" width="188" height="120" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        {[74, 83, 92, 101, 110].map((sy) => (
          <line key={sy} x1="68" y1={sy} x2="224" y2={sy} stroke="#94a3b8" strokeWidth="1.6" />
        ))}
        {[128, 137, 146, 155].map((sy) => (
          <line key={sy} x1="68" y1={sy} x2="224" y2={sy} stroke="#cbd5e1" strokeWidth="1.5" />
        ))}
        <TrebleClefGlyph x={78} y={92} scale={0.72} color={INK} />
        <NoteEighth x={108} y={96} scale={0.85} color={INK} />
        <NoteBeamed x={142} y={90} scale={0.85} color="#285bcc" />
        <circle cx="176" cy="92" r="5" fill="#285bcc" />
      </g>

      {/* Hand + fountain pen actively writing fresh musical notes onto the staff */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '296px 116px' }}>
        <path d="M 180 92 L 236 48" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
        <polygon points="174,97 183,88 186,94" fill="#f59e0b" stroke={INK} strokeWidth="1.4" />
        <circle cx="212" cy="72" r="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 222 72 L 314 126" stroke={INK} strokeWidth="19.5" strokeLinecap="round" />
        <path d="M 222 72 L 314 126" stroke="#3b82f6" strokeWidth="15" strokeLinecap="round" />
        <line x1="226" y1="68" x2="219" y2="80" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={266} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'concert': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Crossing stage spotlights in dark arena */}
      <polygon points="62,18 92,18 196,144 108,144" fill="#38bdf8" opacity="0.24" className="vv-box vv-anim-rays" />
      <polygon points="212,18 242,18 196,144 108,144" fill="#ec4899" opacity="0.24" className="vv-box vv-anim-rays" />
      <polygon points="138,18 166,18 228,144 76,144" fill="#fde047" opacity="0.2" />

      {/* Stage truss & speaker arrays */}
      <line x1="34" y1="22" x2="270" y2="22" stroke="#64748b" strokeWidth="4" />
      <rect x="36" y="28" width="22" height="52" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="246" y="28" width="22" height="52" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="2" />

      {/* Illuminated stage platform & band silhouettes */}
      <rect x="44" y="122" width="216" height="14" rx="3" fill="#3b82f6" />
      {[108, 152, 196].map((px, i) => (
        <g key={px}>
          <circle cx={px} cy={84 - (i === 1 ? 6 : 0)} r="8" fill="#fde047" />
          <path d={`M ${px - 10} 122 L ${px - 7} 94 L ${px + 7} 94 L ${px + 10} 122 Z`} fill="#f8fafc" />
        </g>
      ))}

      {/* Cheering audience silhouettes & raised arms along foreground */}
      {[28, 62, 98, 134, 170, 206, 242, 276].map((ax, i) => (
        <g key={ax}>
          <circle cx={ax} cy={158 + (i % 2) * 5} r="12" fill="#020617" />
          <ellipse cx={ax} cy="186" rx="18" ry="16" fill="#020617" />
          {i % 2 === 1 && (
            <g className="vv-box vv-anim-bounce">
              <line x1={ax + 8} y1="164" x2={ax + 13} y2="140" stroke="#020617" strokeWidth="4.5" strokeLinecap="round" />
              <line x1={ax + 13} y1="140" x2={ax + 16} y2="128" stroke="#22d3ee" strokeWidth="3.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'conduct': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Glowing curved 4/4 conducting beat-pattern trajectory in the air */}
      <path
        d="M 152 28 L 152 108 C 122 108 92 92 92 72 C 92 52 212 52 212 72 C 212 92 174 86 152 38"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={96} y1={66} x2={132} y2={58} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={186} y1={62} x2={208} y2={70} color="#285bcc" width={2.8} head={7} />

      {/* Open score stand at bottom */}
      <path d="M 102 142 L 152 148 L 202 142 L 196 172 L 152 176 L 108 172 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="152" y1="148" x2="152" y2="176" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="114" y1="154" x2="144" y2="157" stroke="#94a3b8" strokeWidth="1.8" />
      <line x1="160" y1="157" x2="190" y2="154" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Expressive left cueing hand anchored cleanly off bottom edge */}
      <path d="M 42 204 L 92 126" stroke={INK} strokeWidth="19" strokeLinecap="round" />
      <path d="M 42 204 L 92 126" stroke="#0f172a" strokeWidth="14.5" strokeLinecap="round" />
      <line x1="84" y1="127" x2="96" y2="135" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="96" cy="120" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

      {/* Animated right hand swinging conductor baton anchored cleanly off bottom edge */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '248px 194px' }}>
        <path d="M 260 206 L 214 132" stroke={INK} strokeWidth="19" strokeLinecap="round" />
        <path d="M 260 206 L 214 132" stroke="#0f172a" strokeWidth="14.5" strokeLinecap="round" />
        <line x1="210" y1="140" x2="222" y2="132" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="212" cy="126" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <line x1="210" y1="122" x2="156" y2="46" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="210" y1="122" x2="156" y2="46" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'dance': () => (
    <VocabSvgCanvas bg="#faf5ff">
      {/* Colorful lit disco dance-floor tiles */}
      {[
        [44, '#38bdf8'],
        [98, '#ec4899'],
        [152, '#fbbf24'],
        [206, '#a855f7'],
      ].map(([tx, col]) => (
        <polygon
          key={tx}
          points={`${tx},154 ${tx + 48},154 ${tx + 56},178 ${tx - 8},178`}
          fill={col}
          stroke={INK}
          strokeWidth="2"
          opacity="0.88"
        />
      ))}

      {/* Curved rhythmic motion swooshes */}
      <path d="M 76 118 A 34 22 0 0 1 92 78" fill="none" stroke="#ec4899" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />
      <path d="M 224 94 A 34 22 0 0 1 212 134" fill="none" stroke="#3b82f6" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />

      {/* Joyful dancer in mid-step dynamic bounce pose */}
      <g className="vv-box vv-anim-bounce">
        {/* Legs in dynamic dance step */}
        <path d="M 144 114 L 122 136 L 130 158" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 160 114 L 184 132 L 170 154" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Flared vibrant outfit & raised arms */}
        <path d="M 136 78 L 106 54" stroke={INK} strokeWidth="11.2" strokeLinecap="round" />
        <path d="M 136 78 L 106 54" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" />
        <path d="M 168 78 L 200 62" stroke={INK} strokeWidth="11.2" strokeLinecap="round" />
        <path d="M 168 78 L 200 62" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" />
        <path d="M 134 74 L 170 74 L 182 118 L 122 118 Z" fill="#ec4899" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

        <circle cx="152" cy="52" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path d="M 138 48 C 138 32 168 32 166 48 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <path d="M 147 56 Q 152 61 157 56" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>

      <NoteEighth x={74} y={48} scale={0.9} color="#7c3aed" className="vv-anim-float" />
      <NoteBeamed x={232} y={44} scale={0.9} color="#ec4899" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'festival': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Bright outdoor summer sun & festive bunting pennant flags across sky */}
      <SunWithRays cx={256} cy={42} r={16} rayLen={6} />
      <path d="M 12 22 Q 112 48 212 18" fill="none" stroke={INK} strokeWidth="2" />
      {[28, 56, 84, 112, 140, 168, 194].map((fx, i) => {
        const yTop = (25 + Math.sin(i * 0.5) * 8).toFixed(1)
        const yTip = (42 + Math.sin(i * 0.5) * 8).toFixed(1)
        return (
          <polygon
            key={fx}
            points={`${fx},${yTop} ${fx + 16},${yTop} ${fx + 8},${yTip}`}
            fill={['#ef4444', '#fbbf24', '#10b981', '#ec4899'][i % 4]}
            stroke={INK}
            strokeWidth="1.5"
          />
        )
      })}

      {/* Rolling green park field */}
      <path d="M 0 138 Q 92 126 196 136 T 304 132 L 304 192 L 0 192 Z" fill="#22c55e" />
      <path d="M 0 154 Q 120 144 304 152 L 304 192 L 0 192 Z" fill="#16a34a" />

      {/* Peaked festival pavilion tents on flanks */}
      <polygon points="22,138 56,92 90,138" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="42,138 56,92 70,138" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <line x1="56" y1="92" x2="56" y2="76" stroke={INK} strokeWidth="2" />
      <polygon points="56,76 72,81 56,86" fill="#fbbf24" />

      <polygon points="218,136 250,96 282,136" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="236,136 250,96 264,136" fill="#3b82f6" stroke={INK} strokeWidth="1.8" />

      {/* Open-air festival main stage arch */}
      <path d="M 104 138 L 104 76 A 48 26 0 0 1 200 76 L 200 138 Z" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <path d="M 114 138 L 114 86 A 38 18 0 0 1 190 86 L 190 138 Z" fill="#7c3aed" />
      <NoteBeamed x={152} y={114} scale={0.95} color="#fde047" className="vv-anim-float" />

      {/* Happy outdoor festival crowd heads on the lawn */}
      {[78, 108, 138, 168, 198, 228].map((cx, i) => (
        <circle key={cx} cx={cx} cy={166 + (i % 2) * 5} r="9" fill={i % 2 === 0 ? '#1e293b' : '#334155'} />
      ))}
    </VocabSvgCanvas>
  ),

  'listen': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={98} ry={8} />

      {/* Speaker cabinet on left emitting clear sound waves */}
      <rect x="28" y="54" width="56" height="92" rx="10" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
      <circle cx="56" cy="78" r="10" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
      <circle cx="56" cy="116" r="17" fill="#3b82f6" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="56" cy="116" r="6" fill="#0f172a" />

      {/* Acoustic waves & notes traveling directly from speaker into the ear */}
      <path d="M 96 82 A 34 34 0 0 1 96 122" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
      <path d="M 114 72 A 48 48 0 0 1 114 132" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      <g className="vv-anim-slide-right">
        <NoteEighth x={134} y={92} scale={0.9} color="#285bcc" />
        <NoteBeamed x={156} y={114} scale={0.8} color="#0d9488" />
      </g>

      {/* Side-profile listener with gently closed eyes & cupped hand behind ear */}
      <path d="M 186 168 C 188 134 256 134 258 168 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <circle cx="218" cy="94" r="34" fill="#fbd3b4" stroke={INK} strokeWidth="2.5" />
      {/* Nose & peaceful smile facing left */}
      <path d="M 184 94 L 176 102 L 185 105" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 194 90 Q 200 94 205 90" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 188 114 Q 196 118 202 113" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 192 70 C 198 52 246 52 252 84 C 254 104 244 114 238 112" fill="#1e293b" stroke={INK} strokeWidth="2.2" />

      {/* Prominent ear + connected arm & cupped hand amplifying the incoming sound */}
      <path d="M 218 90 A 9 12 0 1 1 218 112" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 244 152 Q 252 130 237 118" fill="none" stroke={INK} strokeWidth="15.5" strokeLinecap="round" />
      <path d="M 244 152 Q 252 130 237 118" fill="none" stroke="#0d9488" strokeWidth="11" strokeLinecap="round" />
      <path
        d="M 230 82 C 246 84 248 116 228 122"
        fill="none"
        stroke={INK}
        strokeWidth="13.5"
        strokeLinecap="round"
      />
      <path
        d="M 230 82 C 246 84 248 116 228 122"
        fill="none"
        stroke="#dfa378"
        strokeWidth="8.8"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'perform': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Stagespotlight beam */}
      <polygon points="124,0 198,0 242,158 84,158" fill="#fef08a" opacity="0.24" />

      {/* Red velvet stage curtain draped on left */}
      <path d="M 0 0 L 72 0 C 66 56 54 108 38 158 L 0 158 Z" fill="#dc2626" stroke={INK} strokeWidth="2.4" />
      <path d="M 38 96 Q 52 98 56 92" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Wooden theater stage floor & glowing footlights */}
      <rect x="0" y="156" width="304" height="36" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      {[68, 124, 180, 236].map((lx) => (
        <g key={lx}>
          <path d={`M ${lx - 9} 162 A 9 7 0 0 1 ${lx + 9} 162 Z`} fill="#0f172a" />
          <circle cx={lx} cy="158" r="4" fill="#fde047" />
        </g>
      ))}

      {/* Expressive performer taking center stage with guitar & bow/flourish */}
      <g className="vv-box vv-anim-float">
        <line x1="150" y1="120" x2="140" y2="156" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="168" y1="120" x2="178" y2="156" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 138 76 C 138 62 180 62 180 76 L 176 120 L 142 120 Z" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
        {/* Raised stage-salute arm */}
        <path d="M 176 80 L 208 54" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
        <circle cx="210" cy="52" r="5.5" fill="#fbd3b4" />

        <circle cx="159" cy="48" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 154 52 Q 159 57 164 52" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

        <g transform="rotate(-22 156 98)">
          <ellipse cx="148" cy="100" rx="16" ry="12" fill="#f59e0b" stroke={INK} strokeWidth="2" />
          <line x1="162" y1="100" x2="192" y2="100" stroke="#fde68a" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>

      <StarFourPoint cx={106} cy={46} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={72} r={7} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'play the trumpet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={116} cy={172} rx={78} ry={8} />

      {/* Side-profile musician with puffed cheeks actively blowing the golden trumpet */}
      <path d="M 48 168 C 50 120 128 120 130 168 Z" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <circle cx="88" cy="84" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 64 78 C 66 54 108 54 110 74 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="98" cy="80" r="2.2" fill={INK} />
      {/* Puffed embouchure cheek blowing air */}
      <circle cx="106" cy="94" r="7.5" fill="#fbcfe8" opacity="0.65" />
      <path d="M 102 88 A 7 7 0 0 1 102 100" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Arms raised holding the trumpet & pressing valves */}
      <path d="M 108 130 L 154 102" stroke={INK} strokeWidth="15.5" strokeLinecap="round" />
      <path d="M 108 130 L 154 102" stroke="#285bcc" strokeWidth="11" strokeLinecap="round" />
      <circle cx="158" cy="96" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Golden trumpet tilted slightly upward to the right */}
      <g transform="rotate(-10 156 92)">
        <line x1="112" y1="92" x2="188" y2="92" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <line x1="112" y1="92" x2="188" y2="92" stroke="#f59e0b" strokeWidth="6.8" strokeLinecap="round" />
        {[148, 158, 168].map((vx) => (
          <rect key={vx} x={vx - 2.5} y="80" width="5" height="22" rx="1.5" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
        ))}
        <path d="M 176 89 C 198 89 212 76 224 68 L 224 116 C 212 108 198 95 176 95 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="224" cy="92" rx="5.5" ry="24" fill="#b45309" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Brass sound waves & notes bursting dynamically out of the bell */}
      <path d="M 240 62 A 28 28 0 0 1 244 102" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
      <g className="vv-anim-slide-right">
        <NoteEighth x={260} y={64} scale={0.95} color="#d97706" />
        <NoteBeamed x={270} y={102} scale={0.85} color="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'practice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={172} rx={88} ry={8} />

      {/* Solo learner practicing repeatedly in front of a music stand */}
      <line x1="88" y1="128" x2="84" y2="168" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="104" y1="128" x2="108" y2="168" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M 76 88 C 76 74 116 74 116 88 L 112 128 L 80 128 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
      <circle cx="96" cy="60" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 82 57 C 84 43 108 43 110 57 Z" fill="#1e293b" />
      {/* Left arm supporting violin */}
      <path d="M 110 86 L 124 80" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M 110 86 L 124 80" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
      {/* Violin & bow */}
      <ellipse cx="114" cy="78" rx="11" ry="6.5" transform="rotate(-12 114 78)" fill="#d97706" stroke={INK} strokeWidth="2" />
      <circle cx="126" cy="77" r="4" fill="#fbd3b4" stroke={INK} strokeWidth="1.6" />
      <line x1="104" y1="92" x2="134" y2="66" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      {/* Right arm drawing bow */}
      <path d="M 82 88 Q 92 100 105 91" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M 82 88 Q 92 100 105 91" fill="none" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
      <circle cx="105" cy="91" r="4" fill="#fbd3b4" stroke={INK} strokeWidth="1.6" />

      {/* Tall music stand facing the learner */}
      <line x1="164" y1="100" x2="164" y2="168" stroke="#475569" strokeWidth="3" />
      <path d="M 150 168 L 164 158 L 178 168" fill="none" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="146,74 182,82 178,106 142,98" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <NoteBeamed x={162} y={94} scale={0.65} color="#285bcc" />

      {/* Prominent circular REPEAT loop arrow + 3 daily progress checkmarks on right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '234px 68px' }}>
        <path d="M 234 42 A 26 26 0 1 1 210 58" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <polygon points="204,62 212,48 219,60" fill="#16a34a" />
      </g>
      <NoteEighth x={232} y={73} scale={0.78} color="#16a34a" />

      {/* Daily repetition checkmark badges */}
      {[206, 234, 262].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="128" r="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <path d={`M ${cx - 4} 128 L ${cx - 1} 131 L ${cx + 5} 124`} fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'record': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Studio soundproof booth window */}
      <rect x="36" y="20" width="232" height="104" rx="12" fill="#0f172a" stroke={INK} strokeWidth="2.8" />
      <rect x="44" y="28" width="216" height="88" rx="7" fill="#1e293b" />

      {/* Acoustic foam wedges on studio back wall */}
      {[56, 84, 196, 224].map((fx) => (
        <rect key={fx} x={fx} y="38" width="20" height="68" rx="3" fill="#334155" />
      ))}

      {/* Studio condenser microphone + circular pop filter shield */}
      <line x1="152" y1="28" x2="152" y2="50" stroke="#94a3b8" strokeWidth="3.2" />
      <rect x="142" y="50" width="20" height="38" rx="10" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <line x1="142" y1="68" x2="162" y2="68" stroke="#285bcc" strokeWidth="2.4" />
      <circle cx="132" cy="70" r="14" fill="#0f172a" opacity="0.65" stroke="#64748b" strokeWidth="2.2" />

      {/* Live scrolling audio waveform bars inside monitor */}
      {[178, 186, 194, 202, 210].map((wx, i) => (
        <rect
          key={wx}
          x={wx}
          y={58 + (i % 2) * 6}
          width="4.5"
          height={26 - (i % 2) * 12}
          rx="2"
          fill="#22d3ee"
          className="vv-box vv-anim-grow"
        />
      ))}

      {/* Foreground studio recorder bar with pulsing glowing RED RECORD button */}
      <rect x="64" y="136" width="176" height="40" rx="20" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <circle cx="96" cy="156" r="14" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="96" cy="156" r="11" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />

      {/* Recorded waveform track timeline */}
      {[124, 134, 144, 154, 164, 174, 184, 194, 204, 214].map((tx, i) => {
        const h = [10, 20, 14, 24, 18, 8, 22, 16, 12, 18][i]
        return <rect key={tx} x={tx} y={156 - h / 2} width="4.5" height={h} rx="2" fill={i < 6 ? '#ef4444' : '#cbd5e1'} />
      })}
    </VocabSvgCanvas>
  ),

  'rehearse': () => (
    <VocabSvgCanvas bg="#f7f4ee">
      {/* Stage floor with yellow blocking X-marks (pre-show rehearsal!) */}
      <rect x="0" y="106" width="304" height="44" fill="#e5d5bc" stroke="#b47b4c" strokeWidth="2" />
      {[84, 152, 220].map((xx) => (
        <g key={xx}>
          <line x1={xx - 8} y1="126" x2={xx + 8} y2="134" stroke="#d97706" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={xx + 8} y1="126" x2={xx - 8} y2="134" stroke="#d97706" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}

      {/* 3 band/ensemble members in casual clothes rehearsing together with music stands */}
      {[
        { cx: 84, shirt: '#3b82f6' },
        { cx: 152, shirt: '#10b981' },
        { cx: 220, shirt: '#f59e0b' },
      ].map(({ cx, shirt }) => (
        <g key={cx}>
          <line x1={cx - 6} y1="98" x2={cx - 8} y2="128" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <line x1={cx + 6} y1="98" x2={cx + 8} y2="128" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <path d={`M ${cx - 14} 68 C ${cx - 14} 56 ${cx + 14} 56 ${cx + 14} 68 L ${cx + 12} 98 L ${cx - 12} 98 Z`} fill={shirt} stroke={INK} strokeWidth="2" />
          <circle cx={cx} cy="44" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
          {/* Rehearsal music stand in front of each player */}
          <line x1={cx + 18} y1="88" x2={cx + 18} y2="128" stroke="#475569" strokeWidth="2.2" />
          <rect x={cx + 9} y="76" width="18" height="12" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}

      {/* Row of completely EMPTY crimson theater seats in the foreground - no audience yet! */}
      {[36, 82, 128, 174, 220, 266].map((sx) => (
        <g key={sx}>
          <rect x={sx - 18} y="154" width="36" height="34" rx="8" fill="#dc2626" stroke={INK} strokeWidth="2.2" />
          <rect x={sx - 20} y="170" width="40" height="8" rx="3" fill="#991b1b" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}

      <NoteBeamed x={152} y={24} scale={0.8} color="#285bcc" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'sing': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={104} cy={173} rx={72} ry={8} />

      {/* Close-up side-profile head with joyful wide-open mouth singing out loud */}
      <path d="M 48 168 C 50 128 130 128 132 168 Z" fill="#ec4899" stroke={INK} strokeWidth="2.5" />
      <circle cx="92" cy="88" r="34" fill="#fbd3b4" stroke={INK} strokeWidth="2.5" />
      {/* Nose facing right */}
      <path d="M 125 84 L 135 92 L 125 96" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Joyful closed singing eye */}
      <path d="M 102 80 Q 108 75 114 80" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      {/* Hair */}
      <path d="M 58 92 C 56 48 116 44 122 72 C 106 62 76 66 66 96 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" />

      {/* Open singing mouth */}
      <path
        d="M 123 102 C 110 102 110 118 122 118 Z"
        fill="#991b1b"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <ellipse cx="117" cy="114" rx="4.5" ry="2.5" fill="#fb7185" />

      {/* Vibrating vocal sound-wave arcs radiating directly from mouth */}
      <path d="M 142 94 A 24 24 0 0 1 142 124" fill="none" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
      <path d="M 158 84 A 38 38 0 0 1 158 134" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />

      {/* Flowing stream of colorful vocal notes */}
      <g className="vv-anim-slide-right">
        <NoteEighth x={188} y={84} scale={1.1} color="#285bcc" />
        <NoteBeamed x={228} y={108} scale={1.05} color="#ec4899" />
        <NoteEighth x={266} y={76} scale={0.95} color="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
