import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 55: Wild animals (55 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

const INK = '#1e2f47'

function SavannahBackdrop({ hill = '#f2dfc0', ground = '#ebd0a2', y = 148 }) {
  return (
    <g>
      <path d={`M 0 ${y} Q 86 ${y - 16} 176 ${y - 4} T 304 ${y - 10} L 304 192 L 0 192 Z`} fill={hill} />
      <path d={`M 0 ${y + 10} Q 108 ${y + 2} 206 ${y + 12} T 304 ${y + 6} L 304 192 L 0 192 Z`} fill={ground} />
    </g>
  )
}

function WoodlandBackdrop({ back = '#d8ecde', front = '#c2e0cb', y = 148 }) {
  return (
    <g>
      <path d={`M 0 ${y} Q 74 ${y - 18} 162 ${y - 4} T 304 ${y - 12} L 304 192 L 0 192 Z`} fill={back} />
      <path d={`M 0 ${y + 10} Q 116 ${y} 214 ${y + 12} T 304 ${y + 6} L 304 192 L 0 192 Z`} fill={front} />
    </g>
  )
}

function GrassTuft({ x, y, color = '#65a30d', scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -6 0 Q -8 -10 -12 -13 M 0 0 Q 0 -12 2 -16 M 6 0 Q 9 -9 13 -12"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Wild mammals (Part 1: antelope -> jaguar)
     ------------------------------------------------------------------------ */

  'antelope': () => (
    <VocabSvgCanvas bg="#fdf8ee">
      <SavannahBackdrop />
      <GrassTuft x={52} y={160} color="#b48a3e" />
      <GrassTuft x={256} y={162} color="#b48a3e" scale={0.85} />
      <GroundShadow cx={150} cy={165} rx={58} ry={8} />

      {/* Far legs */}
      <path d="M 114 114 L 106 142 L 110 162" stroke="#85441e" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 172 114 L 170 142 L 174 162" stroke="#85441e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Lyre-shaped ringed horns (far & near) */}
      <path d="M 192 52 C 184 32 164 28 156 14" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      <path d="M 197 52 C 192 30 172 26 166 12" stroke={INK} strokeWidth="4.8" strokeLinecap="round" fill="none" />
      {[0.25, 0.45, 0.65].map((t, i) => (
        <circle key={i} cx={197 - t * 26} cy={52 - t * 34} r="2.2" fill="#94a3b8" />
      ))}

      {/* Tail */}
      <path d="M 94 94 Q 80 98 82 112 Q 90 108 96 100 Z" fill="#fef3c7" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Slender body + neck */}
      <path
        d="M 94 96 C 94 78 134 78 168 84 L 188 50 L 203 56 L 188 98 C 188 114 162 118 140 114 C 120 112 96 114 94 96 Z"
        fill="#c86d32"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* White underbelly & dark lateral flank band */}
      <path d="M 106 111 C 128 106 160 107 180 111 C 164 117 128 117 106 111 Z" fill="#fffbeb" />
      <path d="M 108 105 Q 144 101 178 106" stroke="#4a1f0c" strokeWidth="4.2" strokeLinecap="round" />

      {/* Near legs with hooves */}
      <path
        d="M 102 104 C 114 108 114 124 102 138 L 106 162"
        stroke={INK}
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 102 104 C 114 108 114 124 102 138 L 106 162" stroke="#c86d32" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 180 106 L 184 138 L 186 162" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M 180 106 L 184 138 L 186 162" stroke="#c86d32" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="102" y="159" width="8" height="5" rx="1.5" fill={INK} />
      <rect x="182" y="159" width="8" height="5" rx="1.5" fill={INK} />

      {/* Ear & sculpted head */}
      <path d="M 188 53 Q 172 44 174 37 Q 186 40 192 50 Z" fill="#c86d32" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path
        d="M 188 50 C 198 46 214 52 222 61 C 224 65 218 69 210 67 L 194 63 Z"
        fill="#c86d32"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 194 62 Q 204 66 214 66" stroke="#fffbeb" strokeWidth="3" strokeLinecap="round" />
      <circle cx="203" cy="56" r="2.6" fill={INK} />
      <circle cx="203.8" cy="55.2" r="0.9" fill="#ffffff" />
      <circle cx="220" cy="62" r="2.2" fill={INK} />
    </VocabSvgCanvas>
  ),

  'armadillo': (uid) => (
    <VocabSvgCanvas bg="#fbf6ec">
      <SavannahBackdrop hill="#f0e2c8" ground="#e5d0ad" y={150} />
      {/* Background saguaro cactus silhouette */}
      <path
        d="M 48 148 L 48 106 M 48 126 Q 36 126 36 114 L 36 108 M 48 120 Q 60 120 60 110 L 60 102"
        stroke="#84a98c"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <GroundShadow cx={152} cy={162} rx={68} ry={8} />

      {/* Sturdy clawed legs */}
      <path d="M 114 134 L 108 156 L 118 158" stroke="#7c6352" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 176 134 L 174 156 L 184 158" stroke="#7c6352" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="96" y="136" width="14" height="22" rx="6" fill="#bfa38c" stroke={INK} strokeWidth="2.2" />
      <rect x="166" y="136" width="14" height="22" rx="6" fill="#bfa38c" stroke={INK} strokeWidth="2.2" />
      <path d="M 108 157 L 115 159 M 178 157 L 185 159" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Ringed armored tail */}
      <path
        d="M 90 128 Q 62 134 40 150 Q 64 148 94 140 Z"
        fill="#a68a73"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {[56, 68, 80].map((tx) => (
        <line key={tx} x1={tx} y1={146 - (tx - 50) * 0.35} x2={tx + 3} y2={136 - (tx - 50) * 0.22} stroke={INK} strokeWidth="1.7" />
      ))}

      {/* Domed carapace shell with movable armor bands */}
      <defs>
        <clipPath id={`${uid}-shell`}>
          <path d="M 84 138 C 80 92 118 72 152 74 C 184 76 202 98 198 136 Q 142 144 84 138 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-shell)`}>
        <rect x="80" y="70" width="122" height="76" fill="#b0937b" />
        <rect x="122" y="70" width="44" height="76" fill="#c9ae96" />
        {[122, 131, 140, 149, 158, 166].map((bx) => (
          <path key={bx} d={`M ${bx} 72 Q ${bx + 5} 106 ${bx - 2} 144`} stroke={INK} strokeWidth="2" fill="none" />
        ))}
        {/* Subtle osteoderm armor dots */}
        {[96, 108, 176, 186].map((dx) => (
          <circle key={dx} cx={dx} cy="112" r="2" fill="#7c6352" opacity="0.65" />
        ))}
      </g>
      <path
        d="M 84 138 C 80 92 118 72 152 74 C 184 76 202 98 198 136 Q 142 144 84 138 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 88 135 Q 142 141 194 133" stroke="#e7d6c6" strokeWidth="3" strokeLinecap="round" />

      {/* Pointed upright ears & elongated armored snout */}
      <ellipse cx="194" cy="96" rx="5.5" ry="13" transform="rotate(-14 194 96)" fill="#bfa38c" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="203" cy="98" rx="5.5" ry="13" transform="rotate(6 203 98)" fill="#d6beaa" stroke={INK} strokeWidth="2.1" />
      <path
        d="M 192 108 C 208 106 228 118 242 130 C 245 134 241 139 234 138 L 194 132 Z"
        fill="#c9ae96"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="212" cy="119" r="2.5" fill={INK} />
      <circle cx="212.8" cy="118.2" r="0.8" fill="#ffffff" />
      <circle cx="240" cy="133" r="3" fill="#fda4af" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'bat': () => (
    <VocabSvgCanvas bg="#131e3a">
      <CrescentMoon cx={250} cy={42} r={17} />
      <StarFourPoint cx={54} cy={38} r={5.5} fill="#fde68a" className="vv-anim-twinkle" />
      <StarFourPoint cx={96} cy={26} r={4} fill="#bfdbfe" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={210} cy={148} r={4.5} fill="#fde68a" className="vv-anim-twinkle-3" />

      {/* Echolocation sonar waves */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 174 114 A 22 22 0 0 1 154 136" stroke="#38bdf8" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M 186 118 A 34 34 0 0 1 156 150" stroke="#7dd3fc" strokeWidth="1.9" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* Animated flying bat */}
      <g className="vv-box vv-anim-float">
        {/* Left & right scalloped leathery wings */}
        <path
          d="M 132 88 C 102 58 64 56 32 76 C 52 84 62 96 58 110 C 78 104 92 110 96 122 C 110 112 124 112 134 118 Z"
          fill="#433867"
          stroke="#9f8fef"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 160 88 C 190 58 228 56 260 76 C 240 84 230 96 234 110 C 214 104 200 110 196 122 C 182 112 168 112 158 118 Z"
          fill="#433867"
          stroke="#9f8fef"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Wing bone struts */}
        <path d="M 102 70 L 58 110 M 102 70 L 96 122 M 190 70 L 234 110 M 190 70 L 196 122" stroke="#6d5cae" strokeWidth="1.8" strokeLinecap="round" />

        {/* Large pointed ears */}
        <path d="M 136 74 L 126 44 L 145 64 Z" fill="#31274f" stroke="#9f8fef" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 156 74 L 166 44 L 147 64 Z" fill="#31274f" stroke="#9f8fef" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 136 69 L 130 51 L 142 65 Z" fill="#f472b6" opacity="0.7" />
        <path d="M 156 69 L 162 51 L 150 65 Z" fill="#f472b6" opacity="0.7" />

        {/* Body, feet & cute fanged head */}
        <ellipse cx="146" cy="104" rx="17" ry="22" fill="#31274f" stroke="#9f8fef" strokeWidth="2.2" />
        <path d="M 139 125 L 136 133 M 153 125 L 156 133" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="146" cy="79" r="15" fill="#3b305e" stroke="#9f8fef" strokeWidth="2.2" />
        <circle cx="140" cy="77" r="3" fill="#fde047" />
        <circle cx="152" cy="77" r="3" fill="#fde047" />
        <circle cx="140" cy="77" r="1.2" fill={INK} />
        <circle cx="152" cy="77" r="1.2" fill={INK} />
        <path d="M 140 85 Q 146 89 152 85" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="142,86 143.5,90 145,86" fill="#ffffff" />
        <polygon points="147,86 148.5,90 150,86" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'bear': () => (
    <VocabSvgCanvas bg="#f2f7f4">
      {/* Distant pine silhouettes */}
      <polygon points="44,104 28,150 60,150" fill="#a7d1b5" />
      <polygon points="262,98 244,150 280,150" fill="#a7d1b5" />
      <WoodlandBackdrop />
      <GroundShadow cx={148} cy={164} rx={72} ry={9} />

      {/* Far legs */}
      <rect x="96" y="122" width="22" height="38" rx="9" fill="#5c3419" stroke={INK} strokeWidth="2.3" />
      <rect x="174" y="122" width="22" height="38" rx="9" fill="#5c3419" stroke={INK} strokeWidth="2.3" />

      {/* Stubby round tail & round back ear */}
      <circle cx="68" cy="104" r="9" fill="#7c4a27" stroke={INK} strokeWidth="2.3" />
      <circle cx="196" cy="58" r="9.5" fill="#5c3419" stroke={INK} strokeWidth="2.2" />

      {/* Massive grizzly body with shoulder hump */}
      <path
        d="M 68 112 C 66 78 98 70 132 74 C 148 76 156 62 174 64 C 194 66 206 82 204 114 C 202 138 180 142 136 142 C 94 142 70 134 68 112 Z"
        fill="#7c4a27"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 96 84 Q 128 80 156 82" stroke="#9a6037" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Near legs & plantigrade paws with claws */}
      <path
        d="M 78 118 L 78 152 Q 78 162 90 162 L 106 162 Q 110 154 102 150 L 102 122"
        fill="#7c4a27"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 158 118 L 158 152 Q 158 162 170 162 L 186 162 Q 190 154 182 150 L 182 122"
        fill="#7c4a27"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 106 158 L 111 161 M 186 158 L 191 161" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" />

      {/* Broad bear head, round ear & tan muzzle */}
      <circle cx="206" cy="84" r="24" fill="#7c4a27" stroke={INK} strokeWidth="2.5" />
      <circle cx="192" cy="62" r="9.5" fill="#7c4a27" stroke={INK} strokeWidth="2.3" />
      <circle cx="192" cy="62" r="4.5" fill="#d6a87c" />
      <path
        d="M 214 78 C 228 78 240 84 240 93 C 240 102 228 106 214 103 C 208 101 206 82 214 78 Z"
        fill="#d6a87c"
        stroke={INK}
        strokeWidth="2.2"
      />
      <ellipse cx="236" cy="86" rx="5.5" ry="4.2" fill={INK} />
      <path d="M 222 96 Q 230 100 236 94" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="212" cy="78" r="2.8" fill={INK} />
      <circle cx="212.8" cy="77.2" r="1" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'beaver': (uid) => (
    <VocabSvgCanvas bg="#eef7fb">
      {/* Riverbank & blue pond water */}
      <path d="M 164 142 L 304 142 L 304 192 L 140 192 Z" fill="#7dd3fc" />
      <path d="M 192 162 Q 222 157 252 162 T 292 162" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 0 144 Q 90 136 184 152 L 178 192 L 0 192 Z" fill="#c7dfb9" />
      <GroundShadow cx={136} cy={158} rx={64} ry={8} />

      {/* Gnawed wooden log stick in pond/bank */}
      <g transform="translate(208 136) rotate(-10)">
        <rect x="-24" y="-7" width="58" height="14" rx="5" fill="#92400e" stroke={INK} strokeWidth="2.1" />
        <path d="M -6 -7 L 2 -2 L 10 -7 L 10 7 L 2 2 L -6 7 Z" fill="#fde68a" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        <ellipse cx="34" cy="0" rx="4" ry="7" fill="#fde68a" stroke={INK} strokeWidth="1.9" />
      </g>

      {/* Wide flat cross-hatched paddle tail */}
      <defs>
        <clipPath id={`${uid}-paddle`}>
          <ellipse cx="72" cy="144" rx="34" ry="13" transform="rotate(-10 72 144)" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-paddle)`}>
        <rect x="34" y="124" width="78" height="40" fill="#475569" />
        {[-24, -12, 0, 12, 24, 36].map((d) => (
          <g key={d}>
            <line x1={56 + d} y1="124" x2={80 + d} y2="164" stroke="#334155" strokeWidth="1.6" />
            <line x1={80 + d} y1="124" x2={56 + d} y2="164" stroke="#334155" strokeWidth="1.6" />
          </g>
        ))}
      </g>
      <ellipse cx="72" cy="144" rx="34" ry="13" transform="rotate(-10 72 144)" fill="none" stroke={INK} strokeWidth="2.4" />

      {/* Plump chestnut beaver body & webbed foot */}
      <path
        d="M 96 138 C 92 98 118 78 150 82 C 176 85 188 108 184 138 C 180 154 110 156 96 138 Z"
        fill="#854d27"
        stroke={INK}
        strokeWidth="2.5"
      />
      <ellipse cx="158" cy="124" rx="18" ry="22" fill="#a86a3d" opacity="0.55" />
      <path d="M 132 150 L 154 154 L 150 146 Z" fill="#475569" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Round head, small ear, whiskers & iconic buck teeth */}
      <circle cx="170" cy="88" r="21" fill="#854d27" stroke={INK} strokeWidth="2.4" />
      <circle cx="156" cy="71" r="6" fill="#5c3419" stroke={INK} strokeWidth="2" />
      {/* Two prominent orange-ivory incisors */}
      <rect x="182" y="96" width="9" height="11" rx="2" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      <line x1="186.5" y1="96" x2="186.5" y2="107" stroke={INK} strokeWidth="1.5" />
      {/* Muzzle pads & nose */}
      <ellipse cx="186" cy="91" rx="8" ry="6" fill="#b97a4b" stroke={INK} strokeWidth="2" />
      <ellipse cx="192" cy="88" rx="4" ry="3" fill={INK} />
      <circle cx="174" cy="82" r="2.6" fill={INK} />
      <circle cx="174.8" cy="81.2" r="0.9" fill="#ffffff" />
      {/* Front paw */}
      <path d="M 164 114 Q 182 114 188 122 Q 180 128 164 124" fill="#5c3419" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'bison': () => (
    <VocabSvgCanvas bg="#fcf7eb">
      <SavannahBackdrop hill="#f0dfb8" ground="#e3cb96" />
      <GrassTuft x={44} y={160} color="#a17c38" />
      <GrassTuft x={262} y={162} color="#a17c38" />
      <GroundShadow cx={150} cy={164} rx={76} ry={9} />

      {/* Far legs */}
      <path d="M 96 126 L 94 158" stroke="#5c3419" strokeWidth="9" strokeLinecap="round" />
      <path d="M 182 132 L 182 158" stroke="#2e190d" strokeWidth="10" strokeLinecap="round" />

      {/* Tufted tail & sleeker lighter-brown hindquarters */}
      <path d="M 66 96 Q 54 108 58 124" stroke="#452715" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="58" cy="126" r="4.5" fill="#452715" />
      <path
        d="M 68 102 C 68 82 98 78 142 82 L 146 132 C 114 134 72 128 68 102 Z"
        fill="#9a6238"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 80 116 L 80 160" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M 80 116 L 80 158" stroke="#9a6238" strokeWidth="5.5" strokeLinecap="round" />

      {/* Colossal shaggy dark-chocolate shoulder hump, cape & beard */}
      <path
        d="M 132 82 C 140 52 162 42 184 48 C 206 54 222 72 224 98 C 224 126 204 142 178 140 C 154 140 134 132 132 82 Z"
        fill="#4a2816"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Shaggy foreleg */}
      <path d="M 164 126 L 166 160" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      <path d="M 164 126 L 166 158" stroke="#4a2816" strokeWidth="7" strokeLinecap="round" />
      {/* Fur texture arcs */}
      <path d="M 152 68 Q 164 76 156 88 M 176 62 Q 188 70 180 84" stroke="#6b3d24" strokeWidth="2.4" strokeLinecap="round" fill="none" />

      {/* Heavy lowered head, woolly crown, chin beard & short upward horns */}
      <path d="M 208 118 Q 212 138 202 146 Q 194 136 198 118 Z" fill="#321a0e" stroke={INK} strokeWidth="2" />
      <path
        d="M 196 76 C 214 72 234 82 238 104 C 240 116 228 124 214 120 L 194 112 Z"
        fill="#3b2011"
        stroke={INK}
        strokeWidth="2.4"
      />
      <circle cx="212" cy="78" r="14" fill="#4a2816" stroke={INK} strokeWidth="2.2" />
      {/* Short curved upward bison horns */}
      <path d="M 212 78 Q 222 68 218 56 Q 210 64 206 76 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <circle cx="218" cy="96" r="2.6" fill={INK} />
      <circle cx="218.7" cy="95.3" r="0.9" fill="#ffffff" />
      <ellipse cx="234" cy="110" rx="4.5" ry="3.5" fill={INK} />
    </VocabSvgCanvas>
  ),

  'boar': () => (
    <VocabSvgCanvas bg="#f4f7f1">
      <WoodlandBackdrop />
      <GroundShadow cx={152} cy={162} rx={66} ry={8} />

      {/* Far trotters */}
      <line x1="106" y1="128" x2="104" y2="158" stroke="#3b2f28" strokeWidth="7" strokeLinecap="round" />
      <line x1="182" y1="128" x2="184" y2="158" stroke="#3b2f28" strokeWidth="7" strokeLinecap="round" />

      {/* Tufted straight tail & spiky dorsal bristle crest */}
      <path d="M 74 102 Q 58 96 54 108" stroke="#3b2f28" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path
        d="M 96 82 L 106 72 L 116 80 L 128 68 L 140 78 L 154 66 L 166 76 L 180 68 L 190 78"
        fill="#3b2f28"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Wedge-shaped bristly wild boar body & head */}
      <path
        d="M 72 108 C 72 86 108 76 158 76 C 194 76 220 92 238 106 L 238 122 C 218 126 196 134 166 136 C 122 138 74 132 72 108 Z"
        fill="#5c493e"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Grizzled fur ticks */}
      <path d="M 104 98 L 116 98 M 134 94 L 148 95 M 122 112 L 136 112 M 162 102 L 176 104" stroke="#8a7265" strokeWidth="2.2" strokeLinecap="round" />

      {/* Near cloven legs */}
      <line x1="92" y1="126" x2="90" y2="158" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
      <line x1="92" y1="126" x2="90" y2="156" stroke="#5c493e" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="168" y1="128" x2="170" y2="158" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
      <line x1="168" y1="128" x2="170" y2="156" stroke="#5c493e" strokeWidth="4.5" strokeLinecap="round" />

      {/* Pointed hairy ear, flat pig snout disc & sharp upward white tusks */}
      <path d="M 188 80 L 178 62 L 198 74 Z" fill="#5c493e" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="239" cy="114" rx="5.5" ry="9.5" fill="#d49b94" stroke={INK} strokeWidth="2.2" />
      <circle cx="239" cy="111" r="1.5" fill={INK} />
      <circle cx="239" cy="117" r="1.5" fill={INK} />

      {/* Upward-curving ivory tusks */}
      <path d="M 218 120 Q 228 114 225 96 Q 218 108 212 118 Z" fill="#fffbeb" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M 226 121 Q 234 116 232 102" stroke="#fde68a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="208" cy="96" r="2.6" fill={INK} />
      <circle cx="208.8" cy="95.2" r="0.9" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'buffalo': () => (
    <VocabSvgCanvas bg="#eef6fb">
      {/* Watering hole & grassy shore */}
      <path d="M 0 146 Q 92 138 188 148 L 304 144 L 304 192 L 0 192 Z" fill="#bae6fd" />
      <path d="M 0 142 Q 78 134 148 148 L 0 162 Z" fill="#d9e8c4" />
      <path d="M 76 168 Q 136 163 196 168 T 276 168" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Far dark-slate legs */}
      <line x1="94" y1="126" x2="94" y2="160" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />
      <line x1="168" y1="126" x2="168" y2="160" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />

      {/* Tail & sleek muscular charcoal-slate Cape buffalo body (no shaggy hump!) */}
      <path d="M 64 96 Q 50 110 54 128" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path
        d="M 64 104 C 64 80 100 74 148 76 C 182 78 198 90 196 116 C 194 134 166 136 128 136 C 88 136 64 128 64 104 Z"
        fill="#334155"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M 86 86 Q 134 82 174 86" stroke="#64748b" strokeWidth="3" strokeLinecap="round" opacity="0.55" />

      {/* Near legs standing in water */}
      <line x1="80" y1="122" x2="80" y2="160" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="80" y1="122" x2="80" y2="158" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="154" y1="122" x2="154" y2="160" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="154" y1="122" x2="154" y2="158" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />

      {/* 3/4 turned head showing iconic sweeping bossed Cape buffalo horns & drooping ears */}
      <g>
        {/* Drooping ears beneath horns */}
        <ellipse cx="182" cy="92" rx="11" ry="5.5" transform="rotate(-24 182 92)" fill="#334155" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="238" cy="92" rx="11" ry="5.5" transform="rotate(24 238 92)" fill="#334155" stroke={INK} strokeWidth="2.1" />
        {/* Head & broad wet muzzle */}
        <path
          d="M 192 78 L 228 78 L 224 116 Q 210 124 196 116 Z"
          fill="#334155"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="197" y="106" width="26" height="15" rx="7" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <circle cx="204" cy="113" r="2" fill="#64748b" />
        <circle cx="216" cy="113" r="2" fill="#64748b" />
        <circle cx="199" cy="94" r="2.4" fill="#ffffff" />
        <circle cx="199" cy="94" r="1.3" fill={INK} />
        <circle cx="221" cy="94" r="2.4" fill="#ffffff" />
        <circle cx="221" cy="94" r="1.3" fill={INK} />

        {/* Massive bossed horns sweeping down, wide out, and hooking up */}
        <path
          d="M 210 72 C 194 70 180 78 174 90 C 166 84 166 68 176 58 C 174 70 180 78 192 80 C 200 82 206 78 210 78 C 214 78 220 82 228 80 C 240 78 246 70 244 58 C 254 68 254 84 246 90 C 240 78 226 70 210 72 Z"
          fill="#cbd5e1"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="210" y1="72" x2="210" y2="79" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'camel': () => (
    <VocabSvgCanvas bg="#fef8e8">
      <SunWithRays cx={54} cy={40} r={14} rayLen={6} />
      {/* Layered golden sand dunes */}
      <path d="M 0 144 Q 94 118 190 142 T 304 132 L 304 192 L 0 192 Z" fill="#f5d799" />
      <path d="M 0 156 Q 118 140 226 156 T 304 150 L 304 192 L 0 192 Z" fill="#eab965" />
      <GroundShadow cx={148} cy={166} rx={64} ry={8} />

      {/* Long far legs */}
      <path d="M 106 116 L 104 162" stroke="#a66c28" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 168 116 L 166 162" stroke="#a66c28" strokeWidth="6.5" strokeLinecap="round" />

      {/* Tufted tail */}
      <path d="M 84 92 Q 72 106 74 122" stroke="#a66c28" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="74" cy="124" rx="3" ry="5" fill="#78350f" />

      {/* Two-humped camel torso + sweeping U-curved neck + aristocratic head */}
      <path
        d="M 84 96 C 84 82 94 80 100 76 C 106 54 124 54 130 78 C 136 82 140 82 144 76 C 150 54 168 54 174 80 C 182 86 186 98 194 98 C 202 98 206 74 208 52 C 210 42 228 42 238 50 C 242 54 238 62 226 62 L 220 62 C 218 88 212 118 192 118 C 180 118 176 114 166 114 L 104 114 C 90 114 84 106 84 96 Z"
        fill="#d99543"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Highlight & fuzzy throat */}
      <path d="M 108 66 Q 115 58 122 66 M 152 66 Q 159 58 166 66" stroke="#f6c883" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Near legs with wide padded desert feet */}
      <path d="M 94 110 L 92 162 M 158 110 L 158 162" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 94 110 L 92 160 M 158 110 L 158 160" stroke="#d99543" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="94" cy="163" rx="8" ry="3.2" fill="#92400e" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="160" cy="163" rx="8" ry="3.2" fill="#92400e" stroke={INK} strokeWidth="1.8" />

      {/* Small rounded ear & eye */}
      <circle cx="211" cy="46" r="5" fill="#d99543" stroke={INK} strokeWidth="2" />
      <circle cx="222" cy="50" r="2.4" fill={INK} />
      <circle cx="222.7" cy="49.3" r="0.8" fill="#ffffff" />
      <path d="M 232 57 Q 237 59 239 55" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'cheetah': () => (
    <VocabSvgCanvas bg="#fefaf0">
      <SavannahBackdrop hill="#f5e6c4" ground="#edd59f" y={152} />
      {/* Blazing speed lines */}
      <g className="vv-anim-slide-left" opacity="0.65">
        <line x1="22" y1="74" x2="68" y2="74" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="14" y1="96" x2="54" y2="96" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="30" y1="118" x2="72" y2="118" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <GroundShadow cx={156} cy={160} rx={64} ry={6} opacity={0.07} />

      {/* Sprinting cheetah in full airborne extension */}
      <g className="vv-box vv-anim-float">
        {/* Long rudder tail with black rings & white tip */}
        <path
          d="M 94 94 Q 58 88 28 100"
          stroke={INK}
          strokeWidth="7.5"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M 94 94 Q 58 88 34 98" stroke="#f5b041" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        <path d="M 38 96 L 28 100" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="46" cy="93" r="2.6" fill={INK} />
        <circle cx="58" cy="91" r="2.4" fill={INK} />

        {/* Far extended legs */}
        <path d="M 102 104 L 64 134 L 52 138" stroke="#c88320" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 198 102 L 242 122 L 254 120" stroke="#c88320" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Aerodynamic deep-chested, narrow-waisted body */}
        <path
          d="M 90 94 C 102 78 144 80 184 82 L 214 66 L 226 78 L 204 106 C 188 114 166 110 146 102 C 126 96 106 106 90 94 Z"
          fill="#f5b041"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 136 100 Q 168 108 196 106" stroke="#fffbeb" strokeWidth="3.2" strokeLinecap="round" />

        {/* Near extended hind & front legs */}
        <path d="M 98 98 L 62 122 L 46 126" stroke={INK} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 98 98 L 62 122 L 46 126" stroke="#f5b041" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 196 98 L 240 108 L 256 106" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 196 98 L 240 108 L 256 106" stroke="#f5b041" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Solid round black spots (cheetah hallmark!) */}
        {[
          [110, 89], [122, 86], [134, 91], [148, 86], [162, 90], [176, 87],
          [190, 92], [118, 96], [156, 96], [184, 98], [84, 108], [202, 82],
        ].map(([sx, sy], idx) => (
          <circle key={idx} cx={sx} cy={sy} r="2.4" fill={INK} />
        ))}

        {/* Small rounded head & iconic black tear-mark stripe */}
        <circle cx="215" cy="64" r="5" fill="#f5b041" stroke={INK} strokeWidth="2" />
        <path
          d="M 212 62 C 224 58 238 64 240 74 C 240 82 228 84 216 80 Z"
          fill="#f5b041"
          stroke={INK}
          strokeWidth="2.3"
        />
        <circle cx="226" cy="69" r="2.4" fill={INK} />
        {/* Black tear mark from eye corner to mouth */}
        <path d="M 227 71 Q 230 77 227 81" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="238" cy="73" r="2" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'chipmunk': () => (
    <VocabSvgCanvas bg="#f5f8f2">
      <WoodlandBackdrop />
      <GroundShadow cx={148} cy={162} rx={54} ry={8} />

      {/* Bushy upright cinnamon tail */}
      <path
        d="M 110 144 C 78 142 66 108 74 78 C 80 58 98 58 102 76 C 104 92 98 118 116 134 Z"
        fill="#c87533"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 86 74 C 82 94 86 118 102 132" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* Upright arched chipmunk body */}
      <path
        d="M 108 142 C 102 108 114 82 140 82 C 164 82 174 106 170 142 C 166 154 114 154 108 142 Z"
        fill="#c87533"
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Cream belly */}
      <path d="M 148 96 C 166 102 168 134 156 148 L 138 148 C 146 130 144 108 148 96 Z" fill="#fffbeb" />
      {/* Racing stripes down back (black - cream - black) */}
      <path d="M 118 90 C 110 110 112 130 118 144" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 124 88 C 116 110 118 130 124 144" stroke="#fffbeb" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 130 88 C 122 110 124 130 130 144" stroke={INK} strokeWidth="3.6" strokeLinecap="round" fill="none" />

      {/* Hind foot */}
      <ellipse cx="144" cy="154" rx="18" ry="6" fill="#c87533" stroke={INK} strokeWidth="2.2" />

      {/* Chubby head with chipmunk cheek/eye stripes */}
      <circle cx="142" cy="56" r="7" fill="#c87533" stroke={INK} strokeWidth="2.2" />
      <path
        d="M 132 60 C 148 52 174 58 182 72 C 186 82 176 92 158 90 C 140 90 128 76 132 60 Z"
        fill="#c87533"
        stroke={INK}
        strokeWidth="2.4"
      />
      <circle cx="166" cy="80" r="9.5" fill="#e59a59" />
      <path d="M 142 66 Q 158 64 172 68" stroke="#fffbeb" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M 142 71 Q 158 69 174 73" stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M 144 76 Q 158 75 172 78" stroke="#fffbeb" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="159" cy="70" r="3" fill={INK} />
      <circle cx="160" cy="69" r="1" fill="#ffffff" />
      <circle cx="181" cy="73" r="2.5" fill={INK} />

      {/* Acorn held in front paws */}
      <g transform="translate(190 108) rotate(12)">
        <path d="M -11 -2 C -11 12 0 18 0 18 C 0 18 11 12 11 -2 Z" fill="#b45309" stroke={INK} strokeWidth="2.1" />
        <path d="M -13 -2 C -13 -11 13 -11 13 -2 Z" fill="#5c3419" stroke={INK} strokeWidth="2.1" />
        <line x1="0" y1="-10" x2="0" y2="-15" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      </g>
      <path d="M 156 102 Q 174 102 182 108" stroke={INK} strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M 156 102 Q 174 102 182 108" stroke="#c87533" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'deer': () => (
    <VocabSvgCanvas bg="#f3f9f4">
      <WoodlandBackdrop />
      <GroundShadow cx={148} cy={165} rx={58} ry={8} />

      {/* Far legs */}
      <path d="M 110 116 L 106 162 M 170 116 L 168 162" stroke="#85481f" strokeWidth="5.8" strokeLinecap="round" />

      {/* Branching multi-tine tree-like buck antlers */}
      <g stroke="#78350f" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 194 48 C 184 34 182 20 192 14" />
        <path d="M 186 36 L 172 30 M 185 25 L 174 18" />
        <path d="M 202 48 C 204 32 214 22 222 16" />
        <path d="M 206 36 L 220 34 M 212 26 L 206 16" />
      </g>

      {/* Raised white-and-russet flag tail */}
      <path d="M 92 92 Q 76 76 80 68 Q 94 74 98 90 Z" fill="#fffbeb" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

      {/* Graceful russet deer body & long slender neck */}
      <path
        d="M 90 98 C 90 80 130 80 166 84 L 188 46 L 204 54 L 186 100 C 186 116 158 118 134 116 C 110 116 90 112 90 98 Z"
        fill="#c27036"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* White chest & belly + white fawn dapples on back */}
      <path d="M 198 62 L 186 102 C 180 114 166 116 156 115 L 182 96 Z" fill="#fffbeb" />
      {[
        [106, 90], [118, 87], [130, 91], [144, 88], [156, 92], [114, 98], [138, 98],
      ].map(([dx, dy], idx) => (
        <circle key={idx} cx={dx} cy={dy} r="2.5" fill="#fffbeb" />
      ))}

      {/* Near delicate legs */}
      <path d="M 100 108 L 96 138 L 98 162 M 178 108 L 180 162" stroke={INK} strokeWidth="6.8" strokeLinecap="round" />
      <path d="M 100 108 L 96 138 L 98 160 M 178 108 L 180 160" stroke="#c27036" strokeWidth="3.4" strokeLinecap="round" />

      {/* Leaf-shaped ear & gentle deer head */}
      <path d="M 188 50 Q 170 44 168 34 Q 182 34 192 46 Z" fill="#c27036" stroke={INK} strokeWidth="2.1" />
      <path
        d="M 188 46 C 202 44 218 50 224 58 C 225 63 218 66 208 65 L 192 60 Z"
        fill="#c27036"
        stroke={INK}
        strokeWidth="2.3"
      />
      <circle cx="204" cy="54" r="2.7" fill={INK} />
      <circle cx="204.8" cy="53.2" r="0.9" fill="#ffffff" />
      <circle cx="222" cy="59" r="2.5" fill={INK} />
    </VocabSvgCanvas>
  ),

  'elephant': () => (
    <VocabSvgCanvas bg="#f0f6fc">
      <SavannahBackdrop hill="#e4ecf5" ground="#d3e1ef" y={150} />
      <GroundShadow cx={142} cy={165} rx={78} ry={9} />

      {/* Water spray droplets from raised trunk */}
      <g className="vv-box vv-anim-float">
        <path d="M 252 54 Q 256 36 268 32" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M 248 54 Q 244 34 232 30" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="272" cy="38" r="3" fill="#38bdf8" />
        <circle cx="228" cy="36" r="3" fill="#38bdf8" />
        <circle cx="250" cy="24" r="3.2" fill="#60a5fa" />
      </g>

      {/* Far pillar legs */}
      <rect x="92" y="120" width="22" height="42" rx="7" fill="#64748b" stroke={INK} strokeWidth="2.3" />
      <rect x="166" y="120" width="22" height="42" rx="7" fill="#64748b" stroke={INK} strokeWidth="2.3" />

      {/* Thin tufted tail */}
      <path d="M 64 100 Q 50 116 54 134" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <ellipse cx="54" cy="136" rx="3" ry="5" fill={INK} />

      {/* Domed elephant body + head + curling trunk */}
      <path
        d="M 64 106 C 64 68 106 56 150 62 C 176 66 186 58 202 62 C 220 66 226 84 228 96 C 232 108 246 106 248 90 C 250 76 244 66 250 62 C 256 58 262 66 260 84 C 258 112 238 124 220 116 C 208 110 202 104 196 124 C 190 138 156 138 118 138 C 82 138 64 128 64 106 Z"
        fill="#8b9bb0"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Near pillar legs with pale toenails */}
      <rect x="76" y="116" width="24" height="46" rx="8" fill="#8b9bb0" stroke={INK} strokeWidth="2.4" />
      <rect x="150" y="116" width="24" height="46" rx="8" fill="#8b9bb0" stroke={INK} strokeWidth="2.4" />
      {[81, 88, 95].map((nx) => (
        <path key={nx} d={`M ${nx} 162 A 3 4 0 0 1 ${nx + 5} 162`} fill="#e2e8f0" stroke={INK} strokeWidth="1.4" />
      ))}
      {[155, 162, 169].map((nx) => (
        <path key={nx} d={`M ${nx} 162 A 3 4 0 0 1 ${nx + 5} 162`} fill="#e2e8f0" stroke={INK} strokeWidth="1.4" />
      ))}

      {/* Huge African fan ear */}
      <path
        d="M 186 64 C 160 56 146 72 152 98 C 156 116 174 118 186 104 C 194 94 194 72 186 64 Z"
        fill="#75869c"
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Ivory tusk & gentle eye */}
      <path
        d="M 210 102 Q 230 110 242 98 Q 232 118 206 110 Z"
        fill="#fffbeb"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="212" cy="82" r="2.8" fill={INK} />
      <circle cx="212.8" cy="81.2" r="1" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'fox': () => (
    <VocabSvgCanvas bg="#faf6f0">
      <WoodlandBackdrop back="#e8dfc8" front="#dccba8" />
      <GroundShadow cx={154} cy={162} rx={62} ry={8} />

      {/* Huge fluffy orange tail with jagged snowy-white tip */}
      <path
        d="M 114 138 C 78 148 42 128 40 96 C 38 78 58 72 74 84 C 92 98 100 118 118 128 Z"
        fill="#ea580c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 40 96 C 38 78 58 72 70 81 L 62 90 L 70 96 L 56 102 L 62 110 C 48 110 41 104 40 96 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Far dark-socked legs */}
      <path d="M 122 126 L 118 158 M 178 126 L 180 158" stroke="#1e293b" strokeWidth="6.2" strokeLinecap="round" />

      {/* Lithe rufous-orange sitting/trotting fox body */}
      <path
        d="M 106 124 C 104 98 130 88 164 88 L 184 68 L 198 84 L 188 122 C 180 134 120 138 106 124 Z"
        fill="#ea580c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Near legs with signature black socks */}
      <path d="M 114 122 L 110 158 M 170 120 L 172 158" stroke={INK} strokeWidth="7.2" strokeLinecap="round" />
      <path d="M 114 122 L 112 140 M 170 120 L 171 140" stroke="#ea580c" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 112 140 L 110 158 M 171 140 L 172 158" stroke="#1e293b" strokeWidth="4.2" strokeLinecap="round" />

      {/* Snowy-white chest bib */}
      <path d="M 180 86 C 194 94 194 114 180 124 C 170 116 170 96 180 86 Z" fill="#ffffff" stroke={INK} strokeWidth="1.9" />

      {/* Pointed black-tipped ears & triangular fox face with white cheeks */}
      <path d="M 180 68 L 174 42 L 192 58 Z" fill="#1e293b" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M 196 66 L 204 40 L 210 62 Z" fill="#ea580c" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <polygon points="201,49 204,40 207,50" fill="#1e293b" />

      <path
        d="M 178 68 C 192 58 214 62 232 76 C 216 88 194 92 178 82 Z"
        fill="#ea580c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 180 78 Q 202 74 230 77 C 214 88 194 90 180 82 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="204" cy="71" r="2.5" fill={INK} />
      <circle cx="204.7" cy="70.3" r="0.8" fill="#ffffff" />
      <circle cx="231" cy="76" r="3" fill={INK} />
    </VocabSvgCanvas>
  ),

  'gazelle': () => (
    <VocabSvgCanvas bg="#fefaf1">
      <SavannahBackdrop />
      {/* Graceful bounding arc line */}
      <path d="M 48 156 Q 152 122 256 156" stroke="#eab308" strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" fill="none" />
      <GroundShadow cx={152} cy={162} rx={48} ry={6} opacity={0.07} />

      {/* Pronking / bounding Thomson's gazelle */}
      <g className="vv-box vv-anim-bounce">
        {/* Ringed S-curved gazelle horns */}
        <path d="M 198 48 Q 186 30 172 24" stroke="#475569" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <path d="M 203 48 Q 194 28 180 20" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />

        {/* Far tucked/extended bounding legs */}
        <path d="M 110 96 L 84 124 L 70 132" stroke="#b3772e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 184 96 L 212 118 L 204 130" stroke="#b3772e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Petite black tail */}
        <path d="M 98 84 L 86 92" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

        {/* Dainty golden body + bold black gazelle flank band + snowy belly */}
        <path
          d="M 98 86 C 102 70 142 70 176 76 L 196 46 L 208 52 L 192 92 C 186 106 158 106 136 104 C 114 102 96 98 98 86 Z"
          fill="#dfa053"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M 110 99 Q 148 97 182 100 C 166 106 126 106 110 99 Z" fill="#ffffff" />
        {/* Signature bold black Thomson's gazelle side stripe */}
        <path d="M 110 94 Q 146 92 182 95" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />

        {/* Near bounding legs */}
        <path d="M 104 92 L 78 116 L 62 122" stroke={INK} strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 104 92 L 78 116 L 62 122" stroke="#dfa053" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 186 90 L 220 108 L 214 124" stroke={INK} strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 186 90 L 220 108 L 214 124" stroke="#dfa053" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Long narrow ear & striped gazelle face */}
        <path d="M 196 48 Q 182 40 182 32 Q 192 34 200 45 Z" fill="#dfa053" stroke={INK} strokeWidth="2" />
        <path
          d="M 196 46 C 208 42 222 48 228 56 C 228 61 220 63 212 61 L 198 57 Z"
          fill="#dfa053"
          stroke={INK}
          strokeWidth="2.2"
        />
        {/* White & black gazelle facial markings */}
        <line x1="206" y1="51" x2="224" y2="55" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="206" y1="54" x2="223" y2="58" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="208" cy="51" r="2.3" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'giraffe': (uid) => (
    <VocabSvgCanvas bg="#fdf8ed">
      <SavannahBackdrop y={154} />
      {/* High green acacia canopy for giraffe to nibble */}
      <g>
        <path d="M 278 158 L 274 48 L 248 36 M 274 62 L 296 44" stroke="#78350f" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="264" cy="34" rx="34" ry="12" fill="#22c55e" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="242" cy="42" rx="20" ry="9" fill="#4ade80" stroke={INK} strokeWidth="2" />
      </g>
      <GroundShadow cx={136} cy={168} rx={52} ry={7} />

      {/* Far stilt legs */}
      <line x1="98" y1="122" x2="96" y2="166" stroke="#b45309" strokeWidth="5.8" strokeLinecap="round" />
      <line x1="146" y1="122" x2="148" y2="166" stroke="#b45309" strokeWidth="5.8" strokeLinecap="round" />

      {/* Short mane ridge along back of long neck */}
      <path d="M 138 96 L 182 32" stroke="#92400e" strokeWidth="6" strokeDasharray="4 3" />

      {/* Tufted tail */}
      <path d="M 82 110 Q 70 124 72 142" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <ellipse cx="72" cy="144" rx="2.8" ry="4.8" fill={INK} />

      {/* Sloping giraffe body + extraordinarily long neck, clipped with chestnut patches */}
      <defs>
        <clipPath id={`${uid}-giraffe`}>
          <path d="M 80 112 C 80 96 112 94 140 98 L 184 28 L 198 34 L 158 118 C 154 128 128 128 106 126 C 88 124 80 120 80 112 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-giraffe)`}>
        <rect x="76" y="24" width="130" height="110" fill="#fde68a" />
        {[
          [94, 108, 9], [114, 104, 10], [134, 112, 9], [104, 120, 8], [148, 98, 8],
          [158, 82, 7.5], [168, 66, 7], [178, 50, 6.5], [186, 36, 5.5], [128, 122, 7],
        ].map(([px, py, pr], idx) => (
          <rect key={idx} x={px - pr} y={py - pr * 0.75} width={pr * 1.9} height={pr * 1.5} rx="3.5" fill="#b45309" />
        ))}
      </g>
      <path
        d="M 80 112 C 80 96 112 94 140 98 L 184 28 L 198 34 L 158 118 C 154 128 128 128 106 126 C 88 124 80 120 80 112 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Near long legs with dark hooves */}
      <line x1="88" y1="118" x2="86" y2="166" stroke={INK} strokeWidth="6.8" strokeLinecap="round" />
      <line x1="88" y1="118" x2="86" y2="164" stroke="#fde68a" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="138" y1="118" x2="140" y2="166" stroke={INK} strokeWidth="6.8" strokeLinecap="round" />
      <line x1="138" y1="118" x2="140" y2="164" stroke="#fde68a" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="83" y="163" width="7" height="4.5" rx="1.2" fill={INK} />
      <rect x="137" y="163" width="7" height="4.5" rx="1.2" fill={INK} />

      {/* Ossicones (knobbed horns), ear & head reaching acacia leaf */}
      <line x1="188" y1="26" x2="185" y2="15" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="185" cy="14" r="3.2" fill="#78350f" stroke={INK} strokeWidth="1.6" />
      <line x1="195" y1="26" x2="195" y2="15" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="195" cy="14" r="3.2" fill="#78350f" stroke={INK} strokeWidth="1.6" />
      <ellipse cx="180" cy="28" rx="6.5" ry="3.2" transform="rotate(-22 180 28)" fill="#fde68a" stroke={INK} strokeWidth="1.9" />
      <path
        d="M 184 26 C 198 23 214 28 218 36 C 218 41 210 43 200 41 L 188 37 Z"
        fill="#fde68a"
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle cx="199" cy="32" r="2.3" fill={INK} />
      <circle cx="215" cy="36" r="2" fill="#92400e" />
    </VocabSvgCanvas>
  ),

  'gorilla': () => (
    <VocabSvgCanvas bg="#eef7f1">
      {/* Tropical jungle leaves */}
      <circle cx="34" cy="40" r="30" fill="#bbf7d0" opacity="0.65" />
      <circle cx="276" cy="34" r="26" fill="#bbf7d0" opacity="0.65" />
      <WoodlandBackdrop back="#cde6d6" front="#b5d8c1" y={150} />
      <GroundShadow cx={152} cy={164} rx={74} ry={9} />

      {/* Far leg & arm */}
      <path d="M 106 122 L 102 156" stroke="#1e293b" strokeWidth="15" strokeLinecap="round" />
      <path d="M 182 104 L 194 154" stroke="#1e293b" strokeWidth="16" strokeLinecap="round" />

      {/* Powerful silverback gorilla torso in knuckle-walking stance */}
      <path
        d="M 80 116 C 78 90 108 74 148 64 C 174 58 198 66 204 92 C 206 118 184 134 152 132 C 122 130 82 136 80 116 Z"
        fill="#2d3748"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Signature silverback saddle */}
      <path
        d="M 102 86 C 120 74 146 66 164 68 C 166 94 152 120 132 128 C 114 128 100 110 102 86 Z"
        fill="#cbd5e1"
        opacity="0.88"
      />

      {/* Muscular hind leg & massive long knuckle-walking forelimb */}
      <path
        d="M 82 108 C 98 108 104 128 96 158 L 80 158 Q 74 134 82 108 Z"
        fill="#2d3748"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 168 82 C 194 82 214 114 218 156 L 198 158 C 192 130 178 112 164 104"
        fill="#2d3748"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Curled knuckles */}
      <rect x="198" y="150" width="22" height="10" rx="5" fill="#475569" stroke={INK} strokeWidth="2.1" />

      {/* Domed sagittal-crest head, heavy brow ridge & expressive dark face */}
      <path
        d="M 176 62 C 178 38 204 36 214 54 C 222 68 220 88 202 90 C 184 92 174 78 176 62 Z"
        fill="#2d3748"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Bare slate facial mask & heavy brow */}
      <path
        d="M 192 58 L 216 58 C 220 66 220 82 208 86 C 196 88 190 76 192 58 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M 190 57 Q 205 53 218 58" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="199" cy="63" r="2" fill={INK} />
      <circle cx="211" cy="63" r="2" fill={INK} />
      <ellipse cx="207" cy="73" rx="6.5" ry="4.5" fill="#334155" stroke={INK} strokeWidth="1.7" />
      <circle cx="204.5" cy="73" r="1.4" fill={INK} />
      <circle cx="209.5" cy="73" r="1.4" fill={INK} />
      <path d="M 199 81 Q 207 83 214 80" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'hippopotamus': () => (
    <VocabSvgCanvas bg="#ebf6fc">
      {/* Calm blue river lagoon */}
      <rect x="0" y="122" width="304" height="70" fill="#93c5fd" />
      <rect x="0" y="138" width="304" height="54" fill="#60a5fa" opacity="0.55" />

      {/* Barrel back & massive hippo head half-submerged above waterline */}
      <path
        d="M 56 124 C 58 84 98 76 144 82 C 162 84 172 72 192 72 C 214 72 222 86 220 124 Z"
        fill="#7c6d8a"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M 78 92 Q 116 86 148 92" stroke="#9f90ad" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Two perky high-set ears & raised eye turrets */}
      <ellipse cx="174" cy="68" rx="6" ry="9" transform="rotate(-16 174 68)" fill="#7c6d8a" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="174" cy="68" rx="3" ry="5" transform="rotate(-16 174 68)" fill="#f9a8d4" />
      <ellipse cx="198" cy="66" rx="6" ry="9" transform="rotate(14 198 66)" fill="#7c6d8a" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="198" cy="66" rx="3" ry="5" transform="rotate(14 198 66)" fill="#f9a8d4" />

      <circle cx="190" cy="80" r="7" fill="#7c6d8a" stroke={INK} strokeWidth="2.1" />
      <circle cx="192" cy="80" r="3" fill={INK} />
      <circle cx="192.8" cy="79.2" r="1" fill="#ffffff" />

      {/* Enormous bulbous rosy-mauve hippo snout with comma nostrils */}
      <path
        d="M 196 86 C 228 80 252 92 250 114 L 248 124 L 192 124 C 190 106 190 92 196 86 Z"
        fill="#a38eb3"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="222" cy="96" rx="6" ry="4" fill="#7c6d8a" stroke={INK} strokeWidth="1.9" />
      <ellipse cx="238" cy="97" rx="5.5" ry="3.8" fill="#7c6d8a" stroke={INK} strokeWidth="1.9" />
      <circle cx="222" cy="96" r="2" fill={INK} />
      <circle cx="238" cy="97" r="1.9" fill={INK} />
      <path d="M 206 114 Q 228 120 246 113" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <rect x="218" y="116" width="5" height="5" rx="1.5" fill="#fffbeb" stroke={INK} strokeWidth="1.4" />
      <rect x="234" y="115" width="5" height="5" rx="1.5" fill="#fffbeb" stroke={INK} strokeWidth="1.4" />

      {/* Animated water ripples lapping around hippo */}
      <line x1="42" y1="124" x2="264" y2="124" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 56 138 Q 98 133 140 138 T 226 138" stroke="#dbeafe" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-wave-delay" />
      <path d="M 96 154 Q 148 149 200 154 T 268 154" stroke="#dbeafe" strokeWidth="2" strokeLinecap="round" fill="none" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'jaguar': () => (
    <VocabSvgCanvas bg="#eef8f1">
      {/* Lush Amazon rainforest leaves */}
      <path d="M 0 0 L 82 0 Q 68 38 28 54 L 0 42 Z" fill="#86efac" opacity="0.6" />
      <path d="M 304 0 L 228 0 Q 240 36 278 52 L 304 40 Z" fill="#86efac" opacity="0.6" />
      <WoodlandBackdrop back="#c6e8d2" front="#addbb9" y={148} />
      <GroundShadow cx={150} cy={164} rx={72} ry={8} />

      {/* Far muscular legs */}
      <path d="M 98 124 L 94 158 M 182 124 L 186 158" stroke="#b45309" strokeWidth="9.5" strokeLinecap="round" />

      {/* Thick spotted tail */}
      <path
        d="M 74 102 C 50 110 40 136 52 146 C 60 152 68 144 62 136"
        stroke={INK}
        strokeWidth="8.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 74 102 C 50 110 40 136 52 146"
        stroke="#f59e0b"
        strokeWidth="4.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Stocky muscular deep-amber jaguar torso */}
      <path
        d="M 72 104 C 72 80 110 76 158 78 C 190 80 208 88 206 114 C 204 132 174 134 138 132 C 102 130 72 126 72 104 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M 104 128 Q 146 124 184 128" stroke="#fef3c7" strokeWidth="4" strokeLinecap="round" />

      {/* Near muscular legs & heavy paws */}
      <path d="M 84 114 L 80 158 L 92 158" stroke={INK} strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 84 114 L 80 156 L 90 156" stroke="#f59e0b" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 168 114 L 172 158 L 184 158" stroke={INK} strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 168 114 L 172 156 L 182 156" stroke="#f59e0b" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Signature jaguar polygonal rosettes WITH central black dots! */}
      {[
        [96, 96], [122, 92], [148, 96], [174, 92], [110, 112], [138, 114], [164, 110],
      ].map(([rx, ry], idx) => (
        <g key={idx}>
          <circle cx={rx} cy={ry} r="6.8" fill="#d97706" stroke={INK} strokeWidth="2.1" strokeDasharray="9 3" />
          <circle cx={rx} cy={ry} r="1.8" fill={INK} />
        </g>
      ))}

      {/* Broad, heavy-jawed jaguar head */}
      <circle cx="196" cy="70" r="7" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <circle cx="226" cy="70" r="7" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <circle cx="212" cy="86" r="21" fill="#f59e0b" stroke={INK} strokeWidth="2.5" />
      {/* Forehead spots & white muzzle pads */}
      <circle cx="206" cy="73" r="1.8" fill={INK} />
      <circle cx="218" cy="73" r="1.8" fill={INK} />
      <circle cx="204" cy="84" r="2.6" fill={INK} />
      <circle cx="220" cy="84" r="2.6" fill={INK} />
      <ellipse cx="207" cy="95" rx="6.5" ry="5" fill="#fffbeb" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="217" cy="95" rx="6.5" ry="5" fill="#fffbeb" stroke={INK} strokeWidth="1.8" />
      <polygon points="208,90 216,90 212,95" fill="#f472b6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 0: Wild mammals (Part 2: kangaroo -> zebra)
     ------------------------------------------------------------------------ */

  'kangaroo': () => (
    <VocabSvgCanvas bg="#fdf4eb">
      <SavannahBackdrop hill="#f3d5b8" ground="#e7be96" y={150} />
      <GroundShadow cx={152} cy={164} rx={54} ry={7} opacity={0.08} />

      <g className="vv-box vv-anim-bounce">
        {/* Thick muscular balancing tail */}
        <path
          d="M 122 126 C 96 138 64 152 38 144 C 58 160 98 154 130 138 Z"
          fill="#c87842"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Far hind leg */}
        <path d="M 142 126 L 130 148 L 166 152" stroke="#9a5628" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Upright pear-shaped kangaroo torso & neck */}
        <path
          d="M 118 122 C 114 96 138 78 158 66 L 166 44 L 180 48 L 176 82 C 186 102 182 132 160 138 C 140 142 120 136 118 122 Z"
          fill="#c87842"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Cream chest & belly pouch with cute baby joey peeking out! */}
        <path d="M 168 82 C 182 98 180 128 162 136 C 150 132 152 104 168 82 Z" fill="#fde68a" />
        {/* Baby joey head & ears in pouch */}
        <ellipse cx="172" cy="100" rx="4" ry="8" transform="rotate(-18 172 100)" fill="#d98c56" stroke={INK} strokeWidth="1.7" />
        <ellipse cx="180" cy="101" rx="4" ry="8" transform="rotate(16 180 101)" fill="#d98c56" stroke={INK} strokeWidth="1.7" />
        <circle cx="176" cy="109" r="8" fill="#d98c56" stroke={INK} strokeWidth="1.9" />
        <circle cx="178" cy="108" r="1.7" fill={INK} />
        <path d="M 164 114 Q 176 122 183 113" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="#fde68a" />

        {/* Powerful Z-shaped springy hind leg & long foot */}
        <circle cx="136" cy="124" r="15" fill="#c87842" stroke={INK} strokeWidth="2.3" />
        <path d="M 136 134 L 122 154 L 164 158" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 136 134 L 122 154 L 162 158" stroke="#c87842" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Short tucked forearms */}
        <path d="M 168 84 L 188 92 L 184 98" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 168 84 L 188 92 L 184 98" stroke="#c87842" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Long upright rabbit-like kangaroo ears & head */}
        <ellipse cx="164" cy="34" rx="5" ry="14" transform="rotate(-18 164 34)" fill="#c87842" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="174" cy="33" rx="5" ry="14" transform="rotate(8 174 33)" fill="#c87842" stroke={INK} strokeWidth="2.1" />
        <path
          d="M 164 44 C 178 40 194 46 198 54 C 198 60 188 62 178 60 L 166 56 Z"
          fill="#c87842"
          stroke={INK}
          strokeWidth="2.3"
        />
        <circle cx="180" cy="50" r="2.3" fill={INK} />
        <circle cx="196" cy="54" r="2.2" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'koala': () => (
    <VocabSvgCanvas bg="#eef8f5">
      {/* Eucalyptus tree trunk, branch & blue-green lance leaves */}
      <path
        d="M 106 192 L 126 14 L 148 14 L 132 192 Z"
        fill="#d6d3cb"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 134 128 L 218 86 L 224 98 L 132 146 Z" fill="#d6d3cb" stroke={INK} strokeWidth="2.3" />
      {/* Eucalyptus leaves */}
      <g fill="#2dd4bf" stroke={INK} strokeWidth="1.9">
        <ellipse cx="226" cy="76" rx="14" ry="5.5" transform="rotate(-28 226 76)" />
        <ellipse cx="238" cy="92" rx="15" ry="5.5" transform="rotate(14 238 92)" />
        <ellipse cx="94" cy="48" rx="15" ry="5.5" transform="rotate(-32 94 48)" />
        <ellipse cx="88" cy="64" rx="14" ry="5.5" transform="rotate(18 88 64)" />
      </g>

      {/* Plump ash-grey koala clinging hugs-style to the trunk */}
      <ellipse cx="164" cy="118" rx="28" ry="32" fill="#94a3b8" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="168" cy="122" rx="16" ry="22" fill="#f1f5f9" />
      {/* Wrapping arms & legs gripping eucalyptus bark */}
      <path d="M 154 96 Q 130 90 120 96 Q 120 106 146 108" fill="#94a3b8" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 152 134 Q 126 130 118 138 Q 120 148 150 146" fill="#94a3b8" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Big fuzzy white-fringed round ears */}
      <circle cx="148" cy="66" r="15" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
      <circle cx="148" cy="66" r="9" fill="#ffffff" />
      <circle cx="196" cy="66" r="15" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
      <circle cx="196" cy="66" r="9" fill="#ffffff" />

      {/* Round koala face & iconic large dark vertical spoon nose */}
      <circle cx="172" cy="74" r="22" fill="#94a3b8" stroke={INK} strokeWidth="2.4" />
      <circle cx="160" cy="72" r="2.6" fill={INK} />
      <circle cx="160.8" cy="71.2" r="0.9" fill="#ffffff" />
      <circle cx="184" cy="72" r="2.6" fill={INK} />
      <circle cx="184.8" cy="71.2" r="0.9" fill="#ffffff" />
      <ellipse cx="172" cy="77" rx="6.8" ry="10.5" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <ellipse cx="170" cy="74" rx="2" ry="3.5" fill="#64748b" opacity="0.65" />
      <path d="M 166 90 Q 172 93 178 90" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'leopard': () => (
    <VocabSvgCanvas bg="#fdf7ec">
      <SavannahBackdrop hill="#f3e2be" ground="#ead2a4" y={160} />
      {/* Gnarled horizontal acacia tree limb */}
      <path
        d="M 0 118 Q 84 110 172 116 T 304 108 L 304 126 Q 190 132 96 126 L 0 134 Z"
        fill="#78350f"
        stroke={INK}
        strokeWidth="2.4"
      />
      <ellipse cx="44" cy="96" rx="26" ry="11" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <ellipse cx="268" cy="88" rx="24" ry="10" fill="#22c55e" stroke={INK} strokeWidth="2" />

      {/* Long spotted tail hanging lazily down below branch */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '88px 116px' }}>
        <path
          d="M 88 114 C 84 138 86 160 96 174"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 88 114 C 84 138 86 160 96 174"
          stroke="#fbbf24"
          strokeWidth="4.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="86" cy="138" r="2.2" fill={INK} />
        <circle cx="89" cy="156" r="2.2" fill={INK} />
        <circle cx="96" cy="173" r="3.5" fill={INK} />
      </g>

      {/* Lithe golden-yellow leopard lounging atop branch */}
      <path
        d="M 84 108 C 84 86 122 82 168 86 C 194 88 212 96 210 112 L 88 116 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Draped front leg hanging relaxed over the limb */}
      <path
        d="M 182 106 C 188 122 188 138 182 146 C 176 150 170 146 172 138 L 172 112"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Open hollow ring rosettes (NO central dot - leopard hallmark!) */}
      {[
        [104, 98], [124, 94], [146, 98], [166, 94], [136, 106], [158, 106], [114, 106],
      ].map(([rx, ry], idx) => (
        <circle key={idx} cx={rx} cy={ry} r="4.8" fill="none" stroke={INK} strokeWidth="2.1" strokeDasharray="7 3" />
      ))}

      {/* Alert leopard head resting above branch */}
      <circle cx="198" cy="76" r="6" fill="#fbbf24" stroke={INK} strokeWidth="2.1" />
      <circle cx="222" cy="76" r="6" fill="#fbbf24" stroke={INK} strokeWidth="2.1" />
      <circle cx="210" cy="90" r="17" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <circle cx="204" cy="88" r="2.3" fill={INK} />
      <circle cx="216" cy="88" r="2.3" fill={INK} />
      <ellipse cx="210" cy="96" rx="7" ry="4.5" fill="#fffbeb" />
      <polygon points="207,93 213,93 210,97" fill="#f472b6" stroke={INK} strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'lion': () => (
    <VocabSvgCanvas bg="#fef8ec">
      <SavannahBackdrop hill="#f4e0b6" ground="#e7ca91" y={152} />
      {/* Sunlit rocky pride ledge */}
      <path d="M 48 164 L 68 148 L 242 148 L 260 164 Z" fill="#d6c29f" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Far legs */}
      <path d="M 102 122 L 98 148 M 176 122 L 178 148" stroke="#c88a1e" strokeWidth="9" strokeLinecap="round" />

      {/* Tufted lion tail */}
      <path d="M 78 104 C 54 106 46 86 58 76" stroke={INK} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <path d="M 78 104 C 54 106 46 86 58 76" stroke="#eab308" strokeWidth="4.6" strokeLinecap="round" fill="none" />
      <path d="M 58 76 C 52 68 62 62 68 70 C 66 78 60 80 58 76 Z" fill="#7c2d12" stroke={INK} strokeWidth="2" />

      {/* Golden tawny lion body & strong legs */}
      <path
        d="M 76 106 C 76 84 114 82 158 84 L 174 126 C 142 128 80 128 76 106 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 88 114 L 86 148 L 98 148 M 162 114 L 164 148 L 176 148" stroke={INK} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 88 114 L 86 146 L 96 146 M 162 114 L 164 146 L 174 146" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Voluminous scalloped mahogany-brown lion mane */}
      <path
        d="M 192 40 C 206 36 222 44 228 56 C 240 66 240 86 230 98 C 226 114 208 126 190 126 C 170 126 156 112 154 96 C 148 82 152 62 166 52 C 174 42 182 40 192 40 Z"
        fill="#7c2d12"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="194" cy="82" r="29" fill="#9a3412" />

      {/* Round ears & noble golden lion face */}
      <circle cx="174" cy="56" r="6.5" fill="#f59e0b" stroke={INK} strokeWidth="2.1" />
      <circle cx="216" cy="56" r="6.5" fill="#f59e0b" stroke={INK} strokeWidth="2.1" />
      <path
        d="M 174 72 C 174 56 216 56 216 72 C 218 92 208 104 195 104 C 182 104 172 92 174 72 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.3"
      />
      <circle cx="186" cy="76" r="2.5" fill={INK} />
      <circle cx="204" cy="76" r="2.5" fill={INK} />
      <ellipse cx="189" cy="91" rx="6.5" ry="5" fill="#fffbeb" stroke={INK} strokeWidth="1.7" />
      <ellipse cx="201" cy="91" rx="6.5" ry="5" fill="#fffbeb" stroke={INK} strokeWidth="1.7" />
      <polygon points="190,84 200,84 195,90" fill="#9a3412" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'meerkat': () => (
    <VocabSvgCanvas bg="#fdf6ea">
      <SavannahBackdrop hill="#f2dfc0" ground="#e6cb9e" y={154} />
      {/* Sandy desert lookout mound */}
      <path d="M 88 168 Q 152 134 216 168 Z" fill="#d4a36a" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Stiff bracing tail on mound */}
      <path d="M 140 140 Q 116 150 100 160" stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M 140 140 Q 116 150 102 159" stroke="#c89258" strokeWidth="2.8" strokeLinecap="round" fill="none" />

      {/* Bolt-upright sentinel meerkat body & hind feet */}
      <ellipse cx="146" cy="152" rx="10" ry="4.5" fill="#c89258" stroke={INK} strokeWidth="2" />
      <ellipse cx="160" cy="152" rx="10" ry="4.5" fill="#c89258" stroke={INK} strokeWidth="2" />
      <path
        d="M 136 146 C 134 114 136 82 144 68 L 162 68 C 170 82 170 114 166 146 Z"
        fill="#d6a26c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="153" cy="112" rx="9.5" ry="28" fill="#fef3c7" />
      {/* Back stripes */}
      <path d="M 136 106 L 143 106 M 136 116 L 143 116 M 136 126 L 144 126" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />

      {/* Neatly folded lookout front paws */}
      <path d="M 140 88 Q 148 98 152 104 M 164 88 Q 158 98 154 104" stroke={INK} strokeWidth="5.8" strokeLinecap="round" fill="none" />
      <path d="M 140 88 Q 148 98 152 104 M 164 88 Q 158 98 154 104" stroke="#d6a26c" strokeWidth="2.8" strokeLinecap="round" fill="none" />

      {/* Alert meerkat head with signature dark "sunglasses" eye mask */}
      <circle cx="137" cy="54" r="4.5" fill="#334155" stroke={INK} strokeWidth="1.8" />
      <circle cx="169" cy="54" r="4.5" fill="#334155" stroke={INK} strokeWidth="1.8" />
      <path
        d="M 136 52 C 136 38 170 38 170 52 C 170 64 160 70 153 70 C 146 70 136 64 136 52 Z"
        fill="#e5b887"
        stroke={INK}
        strokeWidth="2.3"
      />
      {/* Dark eye patches */}
      <ellipse cx="146" cy="52" rx="5.8" ry="4.5" fill="#1e293b" />
      <ellipse cx="160" cy="52" rx="5.8" ry="4.5" fill="#1e293b" />
      <circle cx="146" cy="52" r="2" fill="#ffffff" />
      <circle cx="146.5" cy="52" r="1.1" fill={INK} />
      <circle cx="160" cy="52" r="2" fill="#ffffff" />
      <circle cx="160.5" cy="52" r="1.1" fill={INK} />
      <circle cx="153" cy="61" r="2.8" fill={INK} />
    </VocabSvgCanvas>
  ),

  'mole (animal)': () => (
    <VocabSvgCanvas bg="#edf7f0">
      {/* Green meadow grass */}
      <rect x="0" y="132" width="304" height="60" fill="#86efac" />
      <GrassTuft x={44} y={136} color="#16a34a" />
      <GrassTuft x={260} y={138} color="#16a34a" />

      {/* Back rim of fresh earth molehill */}
      <path d="M 68 152 Q 152 106 236 152 Z" fill="#78350f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Velvety dark-charcoal mole emerging halfway out of molehill */}
      <path
        d="M 114 138 C 114 86 130 64 152 64 C 174 64 190 86 190 138 Z"
        fill="#334155"
        stroke={INK}
        strokeWidth="2.5"
      />
      <ellipse cx="152" cy="116" rx="20" ry="20" fill="#475569" opacity="0.6" />

      {/* Front clods of loose brown dirt mound */}
      <path
        d="M 62 156 Q 98 128 134 140 Q 152 132 172 140 Q 208 128 242 156 Q 152 168 62 156 Z"
        fill="#92400e"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="94" cy="150" r="3.5" fill="#78350f" />
      <circle cx="208" cy="148" r="4" fill="#78350f" />
      <circle cx="154" cy="154" r="3" fill="#78350f" />

      {/* Two huge outward-turned rosy-pink digging spade paws with claws */}
      <g>
        <ellipse cx="110" cy="130" rx="15" ry="10" transform="rotate(-18 110 130)" fill="#fda4af" stroke={INK} strokeWidth="2.2" />
        {[-10, -4, 2, 8].map((dx, idx) => (
          <path key={idx} d={`M ${106 + dx} 138 L ${104 + dx} 145`} stroke="#fffbeb" strokeWidth="2.6" strokeLinecap="round" />
        ))}
        <ellipse cx="194" cy="130" rx="15" ry="10" transform="rotate(18 194 130)" fill="#fda4af" stroke={INK} strokeWidth="2.2" />
        {[-8, -2, 4, 10].map((dx, idx) => (
          <path key={idx} d={`M ${198 + dx} 138 L ${200 + dx} 145`} stroke="#fffbeb" strokeWidth="2.6" strokeLinecap="round" />
        ))}
      </g>

      {/* Tiny squinty eyes, whiskers & upturned rosy-pink mole snout */}
      <path d="M 139 84 Q 143 82 146 84 M 158 84 Q 161 82 165 84" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 142 78 L 152 54 L 162 78 Z" fill="#475569" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="152" cy="54" r="5.5" fill="#fb7185" stroke={INK} strokeWidth="2" />
      <path d="M 136 68 L 122 65 M 136 73 L 122 74 M 168 68 L 182 65 M 168 73 L 182 74" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'mongoose': () => (
    <VocabSvgCanvas bg="#faf7ef">
      <SavannahBackdrop hill="#ede2ca" ground="#dfd0b0" y={150} />
      <GrassTuft x={54} y={158} color="#84a955" />
      <GrassTuft x={256} y={158} color="#84a955" />
      <GroundShadow cx={152} cy={160} rx={76} ry={7} />

      {/* Far short quick legs */}
      <path d="M 124 128 L 120 154 M 198 128 L 202 154" stroke="#6e5036" strokeWidth="6.5" strokeLinecap="round" />

      {/* Thick tapering bushy tail + very long sleek weasel-like body */}
      <path
        d="M 110 116 C 84 114 56 122 36 134 C 58 140 88 138 114 130 Z"
        fill="#9c7654"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 106 118 C 114 96 164 94 206 104 L 246 102 C 250 106 246 114 234 116 L 206 122 C 194 134 132 134 106 118 Z"
        fill="#a67f5b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Pale throat & belly + grizzled fur ticks */}
      <path d="M 124 126 Q 168 124 228 114 C 206 128 154 132 124 126 Z" fill="#efe2d0" />
      <path
        d="M 132 106 L 140 106 M 152 104 L 160 104 M 172 106 L 180 106 M 144 113 L 152 113 M 166 114 L 174 114"
        stroke="#5c4028"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Near nimble legs */}
      <path d="M 114 124 L 108 156 L 118 156 M 190 124 L 194 156 L 204 156" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 114 124 L 108 154 L 116 154 M 190 124 L 194 154 L 202 154" stroke="#a67f5b" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Small cheek-set round ear & fierce amber eye */}
      <circle cx="214" cy="100" r="5" fill="#a67f5b" stroke={INK} strokeWidth="2" />
      <circle cx="228" cy="104" r="3" fill="#f59e0b" stroke={INK} strokeWidth="1.5" />
      <circle cx="228.5" cy="104" r="1.2" fill={INK} />
      <circle cx="247" cy="105" r="2.4" fill="#fb7185" stroke={INK} strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'monkey': () => (
    <VocabSvgCanvas bg="#f1faf3">
      {/* Tropical canopy branch overhead */}
      <path d="M 0 28 Q 92 40 184 22 L 184 12 Q 92 28 0 14 Z" fill="#78350f" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="48" cy="34" rx="22" ry="9" fill="#22c55e" stroke={INK} strokeWidth="1.9" />
      <WoodlandBackdrop y={152} />
      <GroundShadow cx={154} cy={164} rx={52} ry={8} />

      {/* Long spiraled prehensile curly tail */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '124px 138px' }}>
        <path
          d="M 126 138 C 88 144 64 116 74 88 C 82 68 106 70 104 90 C 102 104 86 102 88 90"
          stroke={INK}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 126 138 C 88 144 64 116 74 88 C 82 68 106 70 104 90 C 102 104 86 102 88 90"
          stroke="#92400e"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Sitting monkey body, feet & arm */}
      <ellipse cx="152" cy="124" rx="26" ry="30" fill="#92400e" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="126" rx="16" ry="21" fill="#fde68a" />
      <ellipse cx="134" cy="154" rx="12" ry="6" fill="#fde68a" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="170" cy="154" rx="12" ry="6" fill="#fde68a" stroke={INK} strokeWidth="2.1" />
      <path d="M 130 106 Q 114 122 126 134" stroke={INK} strokeWidth="7.5" strokeLinecap="round" fill="none" />
      <path d="M 130 106 Q 114 122 126 134" stroke="#92400e" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Big round side ears & cheerful heart-masked monkey head */}
      <circle cx="122" cy="72" r="11" fill="#92400e" stroke={INK} strokeWidth="2.3" />
      <circle cx="122" cy="72" r="6.5" fill="#fde68a" />
      <circle cx="182" cy="72" r="11" fill="#92400e" stroke={INK} strokeWidth="2.3" />
      <circle cx="182" cy="72" r="6.5" fill="#fde68a" />
      <circle cx="152" cy="70" r="24" fill="#92400e" stroke={INK} strokeWidth="2.4" />
      {/* Tan heart-shaped eye mask + wide oval muzzle */}
      <circle cx="143" cy="66" r="10" fill="#fde68a" />
      <circle cx="161" cy="66" r="10" fill="#fde68a" />
      <ellipse cx="152" cy="80" rx="16" ry="11" fill="#fde68a" />
      <circle cx="144" cy="67" r="2.8" fill={INK} />
      <circle cx="144.8" cy="66.2" r="0.9" fill="#ffffff" />
      <circle cx="160" cy="67" r="2.8" fill={INK} />
      <circle cx="160.8" cy="66.2" r="0.9" fill="#ffffff" />
      <circle cx="149" cy="76" r="1.6" fill={INK} />
      <circle cx="155" cy="76" r="1.6" fill={INK} />
      <path d="M 142 82 Q 152 90 162 82" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />

      {/* Arm holding a bright yellow curved banana */}
      <path d="M 174 106 Q 194 108 202 98" stroke={INK} strokeWidth="7.5" strokeLinecap="round" fill="none" />
      <path d="M 174 106 Q 194 108 202 98" stroke="#92400e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path
        d="M 196 80 C 216 82 226 102 212 118 C 204 106 202 94 196 80 Z"
        fill="#facc15"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'moose': () => (
    <VocabSvgCanvas bg="#edf5f8">
      {/* Boreal spruce pines & lake shore */}
      <polygon points="40,94 24,148 56,148" fill="#94bfa7" />
      <polygon points="62,104 48,148 76,148" fill="#abd0bb" />
      <WoodlandBackdrop back="#cbe3d6" front="#b5d4c3" y={148} />
      <GroundShadow cx={142} cy={166} rx={68} ry={8} />

      {/* Long paler far legs */}
      <line x1="94" y1="120" x2="92" y2="164" stroke="#5c3a28" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="164" y1="120" x2="166" y2="164" stroke="#5c3a28" strokeWidth="6.5" strokeLinecap="round" />

      {/* Enormous wide flat palmate (shovel-like) antlers */}
      <path
        d="M 192 58 C 174 52 154 40 156 24 L 164 32 L 170 18 L 178 30 L 186 18 L 190 32 L 198 22 C 202 36 198 50 192 58 Z"
        fill="#d6b384"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 202 58 C 212 46 228 38 238 24 L 238 36 L 248 28 L 244 42 L 252 38 C 244 52 222 58 202 58 Z"
        fill="#e5c89e"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Massive dark-chocolate moose body with high shoulder hump */}
      <path
        d="M 68 106 C 68 86 98 84 128 84 C 146 84 154 66 172 68 C 188 70 194 84 190 112 C 186 126 154 126 124 124 C 92 122 68 120 68 106 Z"
        fill="#4a2c1d"
        stroke={INK}
        strokeWidth="2.5"
      />

      {/* Long near legs */}
      <line x1="82" y1="116" x2="80" y2="164" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <line x1="82" y1="116" x2="80" y2="162" stroke="#855a42" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="154" y1="116" x2="156" y2="164" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <line x1="154" y1="116" x2="156" y2="162" stroke="#855a42" strokeWidth="3.8" strokeLinecap="round" />

      {/* Hanging throat bell (dewlap) & huge bulbous overhanging moose snout */}
      <path d="M 196 88 Q 202 110 194 116 Q 186 108 188 88 Z" fill="#3b2114" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="184" cy="64" rx="9" ry="4" transform="rotate(-24 184 64)" fill="#4a2c1d" stroke={INK} strokeWidth="2" />
      <path
        d="M 188 62 C 208 58 238 68 242 84 C 244 96 228 100 214 94 L 188 88 Z"
        fill="#4a2c1d"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="206" cy="72" r="2.5" fill={INK} />
      <circle cx="206.7" cy="71.3" r="0.8" fill="#ffffff" />
      <ellipse cx="234" cy="86" rx="4" ry="2.8" fill={INK} />
    </VocabSvgCanvas>
  ),

  'panda': () => (
    <VocabSvgCanvas bg="#eff9f2">
      {/* Segmented green bamboo grove stalks */}
      {[42, 62, 256].map((bx) => (
        <g key={bx}>
          <line x1={bx} y1="14" x2={bx} y2="162" stroke="#4ade80" strokeWidth="7" />
          <line x1={bx - 4} y1="56" x2={bx + 4} y2="56" stroke="#15803d" strokeWidth="2.2" />
          <line x1={bx - 4} y1="104" x2={bx + 4} y2="104" stroke="#15803d" strokeWidth="2.2" />
        </g>
      ))}
      <WoodlandBackdrop y={152} />
      <GroundShadow cx={148} cy={164} rx={62} ry={8} />

      {/* Plump white panda body & black shoulder saddle */}
      <ellipse cx="148" cy="124" rx="42" ry="34" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path
        d="M 110 106 C 118 90 178 90 186 106 C 192 118 184 126 172 122 C 162 114 134 114 124 122 C 112 126 104 118 110 106 Z"
        fill="#1e293b"
        stroke={INK}
        strokeWidth="2.2"
      />

      {/* Big round black hind feet with grey paw pads */}
      <circle cx="114" cy="148" r="15" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
      <circle cx="114" cy="149" r="6" fill="#64748b" />
      <circle cx="182" cy="148" r="15" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
      <circle cx="182" cy="149" r="6" fill="#64748b" />

      {/* Round black ears & round white panda head */}
      <circle cx="120" cy="46" r="11" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
      <circle cx="176" cy="46" r="11" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
      <circle cx="148" cy="72" r="30" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Tilted oval black eye patches, sparkling eyes & button nose */}
      <ellipse cx="135" cy="72" rx="8.5" ry="10.5" transform="rotate(20 135 72)" fill="#1e293b" />
      <ellipse cx="161" cy="72" rx="8.5" ry="10.5" transform="rotate(-20 161 72)" fill="#1e293b" />
      <circle cx="136" cy="70" r="2.8" fill="#ffffff" />
      <circle cx="136" cy="70" r="1.4" fill={INK} />
      <circle cx="160" cy="70" r="2.8" fill="#ffffff" />
      <circle cx="160" cy="70" r="1.4" fill={INK} />
      <ellipse cx="148" cy="81" rx="5" ry="3.5" fill="#1e293b" />
      <path d="M 142 87 Q 148 92 154 87" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />

      {/* Held leafy bamboo shoot + black panda front paws */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '166px 128px' }}>
        <line x1="154" y1="138" x2="206" y2="66" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <ellipse cx="214" cy="72" rx="11" ry="4" transform="rotate(22 214 72)" fill="#22c55e" stroke={INK} strokeWidth="1.7" />
        <ellipse cx="196" cy="60" rx="11" ry="4" transform="rotate(-28 196 60)" fill="#4ade80" stroke={INK} strokeWidth="1.7" />
      </g>
      <ellipse cx="130" cy="116" rx="13" ry="8" transform="rotate(20 130 116)" fill="#1e293b" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="168" cy="116" rx="13" ry="8" transform="rotate(-20 168 116)" fill="#1e293b" stroke={INK} strokeWidth="2.1" />
    </VocabSvgCanvas>
  ),

  'polar bear': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Drifting Arctic snowflakes */}
      <circle cx="58" cy="36" r="3.5" fill="#ffffff" className="vv-anim-snow" />
      <circle cx="144" cy="28" r="3" fill="#ffffff" className="vv-anim-snow-2" />
      <circle cx="248" cy="42" r="3.5" fill="#ffffff" className="vv-anim-snow-3" />

      {/* Distant glacier peaks & deep Arctic ocean */}
      <polygon points="0,136 52,96 108,136" fill="#eff6ff" />
      <polygon points="208,136 258,100 304,136" fill="#eff6ff" />
      <rect x="0" y="136" width="304" height="56" fill="#1d4ed8" />

      {/* Floating layered sea-ice floe */}
      <polygon points="36,154 62,140 242,140 268,154 252,170 52,170" fill="#93c5fd" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="36,154 62,140 242,140 268,154 248,158 56,158" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <GroundShadow cx={148} cy={152} rx={68} ry={6} opacity={0.1} />

      {/* Far legs */}
      <rect x="94" y="114" width="20" height="36" rx="8" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <rect x="172" y="114" width="20" height="36" rx="8" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />

      {/* Creamy-white Arctic polar bear with longer streamlined neck & snout */}
      <circle cx="68" cy="96" r="7.5" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <path
        d="M 68 102 C 66 70 104 64 148 68 C 176 70 192 64 210 68 C 228 72 244 82 244 92 C 244 100 230 104 214 100 C 202 98 198 112 192 126 C 184 132 94 132 72 118 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Subtle cool glacier shadow along belly */}
      <path d="M 88 122 Q 140 128 186 122" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Near thick furred polar bear legs */}
      <path
        d="M 78 108 L 78 144 Q 78 152 90 152 L 104 152 Q 106 144 98 142 L 98 114"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 156 108 L 156 144 Q 156 152 168 152 L 182 152 Q 184 144 176 142 L 176 114"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Small rounded ear, black eye & jet-black polar nose */}
      <circle cx="204" cy="64" r="7" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="218" cy="79" r="2.5" fill={INK} />
      <ellipse cx="241" cy="88" rx="4.5" ry="3.5" fill={INK} />
      <path d="M 228 96 Q 235 98 240 94" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'raccoon': (uid) => (
    <VocabSvgCanvas bg="#eef3f9">
      <WoodlandBackdrop back="#d5e1ee" front="#bfd0e3" y={150} />
      <GroundShadow cx={152} cy={162} rx={68} ry={8} />

      {/* Bushy black-and-grey ringed raccoon tail */}
      <defs>
        <clipPath id={`${uid}-rtail`}>
          <path d="M 104 128 C 72 114 38 120 34 142 C 32 156 68 158 104 142 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-rtail)`}>
        <rect x="30" y="112" width="78" height="50" fill="#cbd5e1" />
        {[36, 52, 68, 84].map((rx) => (
          <rect key={rx} x={rx} y="112" width="8.5" height="50" fill="#1e293b" />
        ))}
      </g>
      <path
        d="M 104 128 C 72 114 38 120 34 142 C 32 156 68 158 104 142 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Nimble dark legs & arched peppered-grey raccoon body */}
      <path d="M 116 134 L 112 158 M 176 134 L 180 158" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M 96 124 C 94 92 128 80 164 86 C 188 90 198 108 192 134 C 184 146 112 146 96 124 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M 106 132 L 102 158 M 166 132 L 170 158" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 106 132 L 102 156 M 166 132 L 170 156" stroke="#334155" strokeWidth="4" strokeLinecap="round" />

      {/* 3/4 front raccoon head with signature black bandit mask! */}
      <path d="M 176 74 L 172 54 L 188 66 Z" fill="#64748b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 220 74 L 224 54 L 208 66 Z" fill="#64748b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path
        d="M 170 84 C 172 64 224 64 226 84 L 234 94 L 198 112 L 162 94 Z"
        fill="#94a3b8"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* White brow/cheek outline + black bandit mask */}
      <path d="M 168 88 C 176 78 220 78 228 88 L 198 106 Z" fill="#ffffff" />
      <path
        d="M 172 88 C 178 80 192 82 198 88 C 204 82 218 80 224 88 C 222 96 206 98 198 92 C 190 98 174 96 172 88 Z"
        fill="#1e293b"
      />
      <circle cx="185" cy="88" r="2.6" fill="#ffffff" />
      <circle cx="185" cy="88" r="1.4" fill={INK} />
      <circle cx="211" cy="88" r="2.6" fill="#ffffff" />
      <circle cx="211" cy="88" r="1.4" fill={INK} />
      <circle cx="198" cy="105" r="3.8" fill={INK} />
    </VocabSvgCanvas>
  ),

  'rhinoceros': () => (
    <VocabSvgCanvas bg="#f8f6f0">
      <SavannahBackdrop hill="#eae3d2" ground="#ddd3bc" y={150} />
      <GroundShadow cx={146} cy={164} rx={78} ry={9} />

      {/* Far legs */}
      <rect x="88" y="124" width="22" height="36" rx="6" fill="#475569" stroke={INK} strokeWidth="2.3" />
      <rect x="168" y="124" width="22" height="36" rx="6" fill="#475569" stroke={INK} strokeWidth="2.3" />

      {/* Heavy armor-plated slate-grey rhino body */}
      <path d="M 60 102 Q 48 114 52 126" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path
        d="M 58 106 C 58 74 98 68 148 72 C 178 74 196 80 198 106 C 198 134 170 138 128 138 C 84 138 58 130 58 106 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Armor-plate skin fold lines on hip & shoulder */}
      <path d="M 96 76 C 102 98 100 118 94 134 M 162 76 C 156 98 158 118 164 134" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Near pillar legs with 3 toenails */}
      <rect x="74" y="118" width="24" height="44" rx="7" fill="#64748b" stroke={INK} strokeWidth="2.4" />
      <rect x="152" y="118" width="24" height="44" rx="7" fill="#64748b" stroke={INK} strokeWidth="2.4" />
      {[79, 86, 93, 157, 164, 171].map((nx) => (
        <path key={nx} d={`M ${nx} 162 A 2.8 3.8 0 0 1 ${nx + 4.5} 162`} fill="#cbd5e1" stroke={INK} strokeWidth="1.4" />
      ))}

      {/* Tubular ears, low-slung armored head & two dramatic upward nasal horns */}
      <ellipse cx="192" cy="72" rx="5" ry="10" transform="rotate(-16 192 72)" fill="#64748b" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="202" cy="73" rx="5" ry="10" transform="rotate(8 202 73)" fill="#64748b" stroke={INK} strokeWidth="2.1" />
      <path
        d="M 188 80 C 208 78 232 92 250 102 C 254 114 246 126 226 124 L 188 116 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Smaller rear horn + large sweeping front nasal horn */}
      <path d="M 220 92 Q 228 82 228 70 Q 236 82 232 96 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 234 98 Q 252 82 260 56 Q 266 84 248 106 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="212" cy="96" r="2.6" fill={INK} />
      <path d="M 234 116 Q 242 118 247 114" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'sloth': () => (
    <VocabSvgCanvas bg="#eef8f3">
      {/* Horizontal rainforest branch across the top */}
      <path
        d="M 0 34 Q 108 44 214 32 T 304 38 L 304 52 Q 204 46 108 56 L 0 48 Z"
        fill="#78350f"
        stroke={INK}
        strokeWidth="2.4"
      />
      <ellipse cx="52" cy="58" rx="18" ry="7" transform="rotate(24 52 58)" fill="#22c55e" stroke={INK} strokeWidth="1.9" />
      <ellipse cx="258" cy="54" rx="20" ry="7.5" transform="rotate(-20 258 54)" fill="#4ade80" stroke={INK} strokeWidth="1.9" />

      {/* Peaceful sleep bubbles floating up */}
      <circle cx="232" cy="84" r="3.5" fill="#93c5fd" className="vv-anim-steam" />
      <circle cx="244" cy="70" r="5" fill="#60a5fa" className="vv-anim-steam-2" />

      {/* Three-toed sloth hanging upside-down by all four limbs */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 44px' }}>
        {/* Far limbs hooked over branch */}
        <path d="M 118 104 L 114 48 M 182 104 L 186 48" stroke="#6b503b" strokeWidth="10" strokeLinecap="round" />

        {/* Shaggy upside-down arched sloth torso */}
        <path
          d="M 102 102 C 102 138 188 142 198 104 C 180 94 122 92 102 102 Z"
          fill="#8c6d53"
          stroke={INK}
          strokeWidth="2.4"
        />
        {/* Near long limbs + curved pale three-toed claws hooked over top of branch */}
        <path d="M 108 106 C 100 84 102 62 106 42" stroke={INK} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 108 106 C 100 84 102 62 106 42" stroke="#8c6d53" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 176 106 C 178 84 178 62 174 42" stroke={INK} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 176 106 C 178 84 178 62 174 42" stroke="#8c6d53" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Curved claws on top of branch */}
        <path d="M 102 40 Q 106 32 112 40 M 170 40 Q 174 32 180 40" stroke="#fef3c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Serene smiling sloth face */}
        <circle cx="198" cy="104" r="19" fill="#8c6d53" stroke={INK} strokeWidth="2.4" />
        <circle cx="201" cy="105" r="13.5" fill="#f5ead6" />
        {/* Characteristic brown eye-stripe patches & closed sleepy smile */}
        <ellipse cx="195" cy="102" rx="5.5" ry="3.5" transform="rotate(-18 195 102)" fill="#5c4330" />
        <ellipse cx="208" cy="102" rx="5.5" ry="3.5" transform="rotate(18 208 102)" fill="#5c4330" />
        <path d="M 193 102 Q 195 104 198 102 M 205 102 Q 208 104 210 102" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <circle cx="202" cy="107" r="2.4" fill={INK} />
        <path d="M 196 112 Q 202 116 208 112" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'tapir': (uid) => (
    <VocabSvgCanvas bg="#eef8f2">
      <WoodlandBackdrop back="#cce8d6" front="#b4dac2" y={150} />
      <GrassTuft x={46} y={158} color="#16a34a" />
      <GrassTuft x={260} y={160} color="#16a34a" />
      <GroundShadow cx={148} cy={163} rx={68} ry={8} />

      {/* Far black legs */}
      <rect x="92" y="122" width="16" height="36" rx="6" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      <rect x="168" y="122" width="16" height="36" rx="6" fill="#0f172a" stroke={INK} strokeWidth="2.2" />

      {/* Malayan tapir barrel body with unmistakable black-white-black saddle blanket! */}
      <defs>
        <clipPath id={`${uid}-tapir`}>
          <path d="M 68 108 C 68 76 106 70 152 74 C 184 76 202 86 200 116 C 198 134 166 136 128 136 C 88 136 68 128 68 108 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-tapir)`}>
        <rect x="64" y="66" width="142" height="76" fill="#1e293b" />
        {/* Crisp white Malayan saddle blanket across mid-back & rump */}
        <path d="M 74 68 L 156 68 Q 164 104 152 140 L 74 140 Z" fill="#f8fafc" />
      </g>
      <path
        d="M 68 108 C 68 76 106 70 152 74 C 184 76 202 86 200 116 C 198 134 166 136 128 136 C 88 136 68 128 68 108 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
      />

      {/* Near black legs */}
      <rect x="78" y="118" width="18" height="40" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
      <rect x="154" y="118" width="18" height="40" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.3" />

      {/* White-rimmed oval ear & drooping flexible tapir proboscis snout */}
      <ellipse cx="192" cy="74" rx="7" ry="9" transform="rotate(-14 192 74)" fill="#1e293b" stroke="#ffffff" strokeWidth="2.6" />
      <ellipse cx="192" cy="74" rx="7.8" ry="9.8" transform="rotate(-14 192 74)" fill="none" stroke={INK} strokeWidth="1.6" />
      <path
        d="M 190 78 C 214 76 240 88 244 108 C 245 116 236 120 232 114 C 228 108 220 108 212 112 L 192 110 Z"
        fill="#1e293b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="210" cy="90" r="2.3" fill="#ffffff" />
      <circle cx="210.5" cy="90" r="1.2" fill={INK} />
      <circle cx="239" cy="111" r="2" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  'tiger': (uid) => (
    <VocabSvgCanvas bg="#f4faf2">
      <WoodlandBackdrop back="#d4ebd8" front="#bde0c3" y={150} />
      <GroundShadow cx={150} cy={164} rx={72} ry={8} />

      {/* Far legs */}
      <path d="M 98 122 L 94 158 M 178 122 L 182 158" stroke="#c2410c" strokeWidth="9" strokeLinecap="round" />

      {/* Striped orange-and-black tail */}
      <path d="M 74 98 C 48 98 36 78 46 66" stroke={INK} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <path d="M 74 98 C 48 98 36 78 46 66" stroke="#f97316" strokeWidth="4.4" strokeLinecap="round" fill="none" />
      <circle cx="46" cy="66" r="3.8" fill={INK} />
      <circle cx="44" cy="82" r="2.8" fill={INK} />
      <circle cx="58" cy="94" r="2.8" fill={INK} />

      {/* Powerful Bengal tiger torso with clipped vertical black stripes */}
      <defs>
        <clipPath id={`${uid}-tiger`}>
          <path d="M 72 104 C 72 80 112 76 160 78 C 190 80 204 90 202 114 C 200 132 170 132 136 130 C 102 128 72 124 72 104 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-tiger)`}>
        <rect x="70" y="74" width="136" height="62" fill="#f97316" />
        <ellipse cx="142" cy="130" rx="48" ry="10" fill="#ffffff" />
        {[88, 104, 120, 136, 152, 168, 184].map((sx, idx) => (
          <path
            key={sx}
            d={`M ${sx} 74 Q ${sx + (idx % 2 === 0 ? 5 : -4)} 96 ${sx + 2} 116`}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </g>
      <path
        d="M 72 104 C 72 80 112 76 160 78 C 190 80 204 90 202 114 C 200 132 170 132 136 130 C 102 128 72 124 72 104 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
      />

      {/* Near muscular legs */}
      <path d="M 84 114 L 80 158 L 92 158 M 166 114 L 170 158 L 182 158" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 84 114 L 80 156 L 90 156 M 166 114 L 170 156 L 180 156" stroke="#f97316" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Regal tiger head with fluffy white cheek ruffs & forehead stripes */}
      <circle cx="192" cy="66" r="7" fill={INK} />
      <circle cx="192" cy="66" r="3" fill="#ffffff" />
      <circle cx="226" cy="66" r="7" fill={INK} />
      <circle cx="226" cy="66" r="3" fill="#ffffff" />
      <path
        d="M 184 84 L 176 92 L 186 102 C 198 108 220 108 232 102 L 242 92 L 234 84 C 234 64 184 64 184 84 Z"
        fill="#f97316"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* White cheek ruffs & muzzle */}
      <path d="M 180 90 Q 186 104 209 104 Q 232 104 238 90 Q 226 88 209 92 Q 192 88 180 90 Z" fill="#ffffff" />
      {/* Cheek & forehead tiger stripes */}
      <path d="M 209 68 L 209 78 M 201 70 L 205 76 M 217 70 L 213 76 M 184 92 L 192 94 M 234 92 L 226 94" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="199" cy="83" r="2.4" fill={INK} />
      <circle cx="219" cy="83" r="2.4" fill={INK} />
      <polygon points="205,89 213,89 209,94" fill="#fb7185" stroke={INK} strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'whale': (uid) => (
    <VocabSvgCanvas bg="#e8f4fd">
      {/* Blowhole fountain water spout */}
      <g className="vv-anim-steam">
        <path d="M 206 76 C 206 48 188 32 174 36" stroke="#38bdf8" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <path d="M 210 76 C 210 48 228 32 242 36" stroke="#38bdf8" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <circle cx="170" cy="44" r="3" fill="#60a5fa" />
        <circle cx="246" cy="44" r="3" fill="#60a5fa" />
      </g>
      <circle cx="208" cy="26" r="3.5" fill="#38bdf8" className="vv-anim-steam-2" />

      {/* Deep blue ocean background */}
      <rect x="0" y="132" width="304" height="60" fill="#0284c7" />

      {/* Surfacing blue whale with grooved pale throat pleats & raised tail fluke */}
      <g className="vv-box vv-anim-float">
        {/* Raised notched tail fluke */}
        <path
          d="M 64 96 C 50 84 34 78 28 66 C 46 66 58 76 66 86 C 72 74 84 62 98 60 C 94 74 82 86 72 98 Z"
          fill="#1d4ed8"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />

        <defs>
          <clipPath id={`${uid}-whale`}>
            <path d="M 62 96 C 84 114 106 84 156 76 C 208 68 256 80 262 110 C 266 130 228 144 176 142 C 122 140 80 122 62 96 Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${uid}-whale)`}>
          <rect x="58" y="68" width="210" height="80" fill="#2563eb" />
          {/* Pale pleated ventral throat & belly */}
          <path d="M 134 118 Q 204 102 266 114 L 266 150 L 134 150 Z" fill="#dbeafe" />
          {[122, 128, 134].map((gy) => (
            <path key={gy} d={`M 160 ${gy + 6} Q 212 ${gy - 4} 258 ${gy + 2}`} stroke="#93c5fd" strokeWidth="1.7" fill="none" />
          ))}
        </g>
        <path
          d="M 62 96 C 84 114 106 84 156 76 C 208 68 256 80 262 110 C 266 130 228 144 176 142 C 122 140 80 122 62 96 Z"
          fill="none"
          stroke={INK}
          strokeWidth="2.5"
        />
        {/* Mouth curve, friendly eye & pectoral flipper */}
        <path d="M 206 114 Q 236 106 261 112" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="222" cy="102" r="2.8" fill={INK} />
        <circle cx="222.8" cy="101.2" r="1" fill="#ffffff" />
        <path
          d="M 178 122 C 166 140 150 152 142 148 C 142 138 156 126 166 120 Z"
          fill="#1d4ed8"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Foreground animated ocean waves */}
      <path
        d="M 0 132 Q 38 124 76 132 T 152 132 T 228 132 T 304 132 L 304 192 L 0 192 Z"
        fill="#0369a1"
        opacity="0.45"
      />
      <path d="M 18 134 Q 56 126 94 134 T 170 134 T 246 134" stroke="#bae6fd" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'wolf': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Big luminous full moon & night stars */}
      <circle cx="234" cy="54" r="34" fill="#fef08a" opacity="0.18" />
      <circle cx="234" cy="54" r="24" fill="#fef08a" stroke="#eab308" strokeWidth="2" />
      <StarFourPoint cx={48} cy={36} r={5} fill="#bfdbfe" className="vv-anim-twinkle" />
      <StarFourPoint cx={112} cy={24} r={4} fill="#fde68a" className="vv-anim-twinkle-2" />

      {/* Distant dark spruce silhouettes */}
      <polygon points="256,126 240,178 272,178" fill="#1e3a5f" />
      <polygon points="282,114 264,178 300,178" fill="#172d4d" />

      {/* Howl sound arcs rising toward the moon */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 178 46 A 18 18 0 0 1 190 62" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M 186 38 A 28 28 0 0 1 202 62" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
      </g>

      {/* Rocky mountain cliff ledge */}
      <polygon points="0,162 56,144 196,148 228,192 0,192" fill="#334155" stroke="#94a3b8" strokeWidth="2" strokeLinejoin="round" />

      {/* Howling grey-and-silver timber wolf */}
      {/* Bushy straight wolf tail */}
      <path
        d="M 88 124 C 66 132 54 150 62 158 C 72 156 84 142 94 132 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.2"
      />
      {/* Far legs */}
      <path d="M 108 128 L 104 148 M 158 124 L 164 148" stroke="#475569" strokeWidth="7" strokeLinecap="round" />

      {/* Seated/standing wolf torso, thick silver chest ruff & skyward-tilted howling head */}
      <path
        d="M 86 126 C 84 104 114 96 142 88 L 150 56 L 164 44 C 168 44 170 48 166 54 L 172 52 C 174 56 170 62 164 66 L 166 102 C 166 122 148 134 128 134 L 96 148 L 86 148 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Silver-white neck ruff & chest */}
      <path d="M 164 66 C 170 84 168 108 156 122 C 146 112 148 86 156 68 Z" fill="#e2e8f0" />
      {/* Near front leg */}
      <path d="M 152 114 L 156 148" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 152 114 L 156 146" stroke="#cbd5e1" strokeWidth="3.8" strokeLinecap="round" />
      {/* Pinned-back pointed wolf ears & closed howling eye */}
      <polygon points="148,60 136,52 146,68" fill="#64748b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 155 56 Q 158 54 160 57" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <circle cx="165" cy="45" r="2" fill={INK} />
    </VocabSvgCanvas>
  ),

  'zebra': (uid) => (
    <VocabSvgCanvas bg="#faf7ef">
      <SavannahBackdrop />
      <GroundShadow cx={148} cy={165} rx={64} ry={8} />

      {/* Far legs */}
      <line x1="104" y1="120" x2="100" y2="162" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="168" y1="120" x2="170" y2="162" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" />

      {/* Upright striped mohawk mane */}
      <path
        d="M 164 82 L 188 46 L 196 42 L 172 86 Z"
        fill="#1e293b"
        stroke={INK}
        strokeWidth="2"
      />
      {[0.2, 0.45, 0.7].map((t, idx) => (
        <line
          key={idx}
          x1={166 + t * 24}
          y1={82 - t * 36}
          x2={172 + t * 24}
          y2={85 - t * 36}
          stroke="#ffffff"
          strokeWidth="3.2"
        />
      ))}

      {/* Striped tail with black tuft */}
      <path d="M 80 96 Q 66 112 68 130" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <ellipse cx="68" cy="133" rx="3.5" ry="6" fill="#1e293b" />

      {/* Zebra body, neck & head clipped cleanly with bold jet-black stripes */}
      <defs>
        <clipPath id={`${uid}-zebra`}>
          <path d="M 78 100 C 78 80 118 80 162 84 L 190 44 C 204 42 222 54 228 66 C 230 74 222 78 212 74 L 198 68 L 184 106 C 182 122 154 124 128 122 C 98 122 78 116 78 100 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-zebra)`}>
        <rect x="74" y="38" width="160" height="92" fill="#ffffff" />
        {[86, 98, 110, 122, 134, 146, 158, 170].map((zx, idx) => (
          <path
            key={zx}
            d={`M ${zx} 76 Q ${zx + (idx % 2 === 0 ? 6 : -4)} 102 ${zx + 2} 126`}
            stroke="#1e293b"
            strokeWidth="5.2"
            fill="none"
          />
        ))}
        {/* Neck & face stripes + black velvet muzzle */}
        <path d="M 172 78 L 192 86 M 178 66 L 198 74 M 184 54 L 204 62" stroke="#1e293b" strokeWidth="4.6" />
        <circle cx="225" cy="70" r="11" fill="#1e293b" />
      </g>
      <path
        d="M 78 100 C 78 80 118 80 162 84 L 190 44 C 204 42 222 54 228 66 C 230 74 222 78 212 74 L 198 68 L 184 106 C 182 122 154 124 128 122 C 98 122 78 116 78 100 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Near striped legs & black hooves */}
      <line x1="90" y1="114" x2="88" y2="162" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <line x1="90" y1="114" x2="88" y2="160" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="90" y1="126" x2="89" y2="146" stroke="#1e293b" strokeWidth="4" strokeDasharray="4 4" />
      <line x1="160" y1="114" x2="162" y2="162" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <line x1="160" y1="114" x2="162" y2="160" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="160" y1="126" x2="161" y2="146" stroke="#1e293b" strokeWidth="4" strokeDasharray="4 4" />
      <rect x="84" y="159" width="8" height="5" rx="1.5" fill="#1e293b" />
      <rect x="158" y="159" width="8" height="5" rx="1.5" fill="#1e293b" />

      {/* Zebra ear & eye */}
      <path d="M 192 46 L 188 32 L 200 42 Z" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="206" cy="55" r="2.5" fill={INK} />
      <circle cx="206.7" cy="54.3" r="0.8" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Reptiles and amphibians (4 terms)
     ------------------------------------------------------------------------ */

  'crocodile': () => (
    <VocabSvgCanvas bg="#ecf8f5">
      {/* River lagoon & sandy basking bank */}
      <path d="M 124 140 L 304 140 L 304 192 L 96 192 Z" fill="#7dd3fc" />
      <path d="M 186 164 Q 224 159 262 164 T 298 164" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" fill="none" className="vv-anim-wave" />
      <path d="M 0 136 Q 92 132 178 154 L 160 192 L 0 192 Z" fill="#e7d6ad" />
      <GroundShadow cx={148} cy={148} rx={94} ry={7} opacity={0.1} />

      {/* Spiky dorsal scute ridge triangles along tail & back */}
      <path
        d="M 42 120 L 50 110 L 58 118 L 68 108 L 78 116 L 90 104 L 102 114 L 116 102 L 130 112 L 146 102 L 162 112 L 176 104 L 186 112"
        fill="#14532d"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Armored green crocodile tail, low body & V-shaped open jaws */}
      <path
        d="M 26 126 C 48 116 86 112 134 110 L 188 110 L 196 98 L 208 106 L 274 102 C 276 107 272 112 264 113 L 210 118 L 268 126 C 270 132 262 136 248 136 L 194 134 C 164 138 112 138 74 134 C 48 132 34 130 26 126 Z"
        fill="#16a34a"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Yellow-green ribbed belly scales */}
      <path d="M 74 132 Q 134 136 194 132 L 194 127 Q 134 130 74 128 Z" fill="#bef264" />

      {/* Interlocking sharp white crocodile teeth */}
      {[218, 230, 242, 254, 264].map((tx) => (
        <polygon key={`u-${tx}`} points={`${tx},112 ${tx + 3},118 ${tx + 6},111`} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      ))}
      {[224, 236, 248, 259].map((tx) => (
        <polygon key={`l-${tx}`} points={`${tx},125 ${tx + 3},119 ${tx + 6},126`} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      ))}

      {/* Short splayed clawed reptile legs */}
      <path d="M 108 128 L 98 144 L 112 146 M 174 128 L 168 144 L 182 146" stroke={INK} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 108 128 L 98 144 L 110 146 M 174 128 L 168 144 L 180 146" stroke="#15803d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Raised golden slit-pupil crocodile eye & nostril bump */}
      <circle cx="201" cy="104" r="4.5" fill="#facc15" stroke={INK} strokeWidth="1.8" />
      <line x1="201" y1="100.5" x2="201" y2="107.5" stroke={INK} strokeWidth="1.8" />
      <circle cx="268" cy="103" r="2.5" fill="#15803d" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'frog': () => (
    <VocabSvgCanvas bg="#e6f5fc">
      {/* Pond water & animated concentric water ripple */}
      <rect x="0" y="114" width="304" height="78" fill="#7dd3fc" />
      <ellipse cx="152" cy="148" rx="98" ry="26" fill="none" stroke="#ffffff" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Notched green lily pad + pink lotus blossom */}
      <path
        d="M 152 148 L 228 142 A 80 22 0 1 1 222 134 Z"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <g transform="translate(68 134)">
        <path d="M -10 2 Q -12 -10 0 -14 Q 12 -10 10 2 Z" fill="#f472b6" stroke={INK} strokeWidth="1.9" />
        <path d="M -5 2 Q 0 -12 5 2 Z" fill="#fbcfe8" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Tiny buzzing winged fly */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="226" cy="58" rx="5" ry="3" transform="rotate(-25 226 58)" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
        <ellipse cx="232" cy="58" rx="5" ry="3" transform="rotate(25 232 58)" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
        <circle cx="229" cy="62" r="3" fill={INK} />
      </g>

      {/* Folded Z-shaped springy hind legs */}
      <ellipse cx="112" cy="128" rx="18" ry="13" transform="rotate(-24 112 128)" fill="#15803d" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="192" cy="128" rx="18" ry="13" transform="rotate(24 192 128)" fill="#15803d" stroke={INK} strokeWidth="2.3" />
      <path d="M 94 143 L 116 143 M 188 143 L 210 143" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 95 143 L 116 143 M 188 143 L 209 143" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />

      {/* Plump bright-emerald frog body, cream throat & front legs */}
      <ellipse cx="152" cy="116" rx="36" ry="28" fill="#16a34a" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="152" cy="122" rx="24" ry="19" fill="#dcfce7" />
      <path d="M 132 122 L 128 146 M 172 122 L 176 146" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M 132 122 L 128 144 M 172 122 L 176 144" stroke="#22c55e" strokeWidth="3.6" strokeLinecap="round" />

      {/* Wide frog head + two big bulging golden eyes perched high on top */}
      <ellipse cx="152" cy="92" rx="34" ry="20" fill="#22c55e" stroke={INK} strokeWidth="2.4" />
      <circle cx="132" cy="72" r="12" fill="#22c55e" stroke={INK} strokeWidth="2.3" />
      <circle cx="172" cy="72" r="12" fill="#22c55e" stroke={INK} strokeWidth="2.3" />
      <circle cx="132" cy="72" r="7.5" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      <circle cx="172" cy="72" r="7.5" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="132" cy="72" rx="4" ry="2.4" fill={INK} />
      <ellipse cx="172" cy="72" rx="4" ry="2.4" fill={INK} />
      <circle cx="134" cy="70.5" r="1.2" fill="#ffffff" />
      <circle cx="174" cy="70.5" r="1.2" fill="#ffffff" />
      {/* Wide cheerful frog smile & rosy cheeks */}
      <circle cx="126" cy="95" r="4.5" fill="#86efac" />
      <circle cx="178" cy="95" r="4.5" fill="#86efac" />
      <path d="M 126 94 Q 152 106 178 94" stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'lizard': () => (
    <VocabSvgCanvas bg="#fdf6ec">
      <SunWithRays cx={52} cy={38} r={14} rayLen={6} />
      {/* Warm angled sandstone desert rock slab */}
      <polygon
        points="18,166 56,118 262,96 288,154 244,174"
        fill="#e7c294"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <polygon points="18,166 244,174 288,154 288,168 242,184 18,176" fill="#c89b68" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

      {/* Splayed lizard legs gripping the rock with 5 toes */}
      <g stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 134 114 L 118 94 L 108 92" />
        <path d="M 188 102 L 176 82 L 168 80" />
        <path d="M 140 124 L 146 146 L 158 150" />
        <path d="M 194 112 L 204 134 L 216 136" />
      </g>
      <g stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 134 114 L 118 94 L 108 92" />
        <path d="M 188 102 L 176 82 L 168 80" />
        <path d="M 140 124 L 146 146 L 158 150" />
        <path d="M 194 112 L 204 134 L 216 136" />
      </g>

      {/* Flicking forked pink tongue */}
      <path d="M 244 88 L 258 84 L 264 80 M 258 84 L 265 87" stroke="#f43f5e" strokeWidth="2.1" strokeLinecap="round" fill="none" />

      {/* Long sinuous whip tail + agile emerald lizard body + diamond head */}
      <path
        d="M 38 152 C 56 154 78 138 118 122 C 146 110 176 100 206 94 L 228 80 C 238 78 248 84 246 90 C 244 96 232 102 214 106 C 184 116 156 126 122 132 C 84 140 60 158 38 152 Z"
        fill="#10b981"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Golden dorsal chevron markings */}
      {[132, 150, 168, 186].map((lx, idx) => (
        <circle key={lx} cx={lx} cy={118 - idx * 4.5} r="3.2" fill="#fde047" />
      ))}
      <circle cx="230" cy="88" r="2.8" fill="#fde047" stroke={INK} strokeWidth="1.5" />
      <circle cx="230" cy="88" r="1.1" fill={INK} />
    </VocabSvgCanvas>
  ),

  'snake': () => (
    <VocabSvgCanvas bg="#f4faf3">
      <WoodlandBackdrop y={150} />
      <GrassTuft x={54} y={158} color="#16a34a" />
      <GrassTuft x={254} y={158} color="#16a34a" />
      <GroundShadow cx={150} cy={164} rx={72} ry={8} />

      {/* Tapering rattle/tail tip on left */}
      <path d="M 92 146 Q 68 146 58 134 Q 72 134 94 138 Z" fill="#15803d" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Bottom resting snake coil */}
      <rect x="86" y="138" width="128" height="22" rx="11" fill="#15803d" stroke={INK} strokeWidth="2.4" />
      {/* Middle resting snake coil with diamond markings */}
      <rect x="98" y="120" width="104" height="21" rx="10.5" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
      {[118, 142, 166, 186].map((sx) => (
        <polygon key={sx} points={`${sx},125 ${sx + 6},130 ${sx},135 ${sx - 6},130`} fill="#fde047" />
      ))}

      {/* Raised S-curved upper neck, sculpted head & flicking forked red tongue */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 134 122 C 118 98 136 62 166 56 L 188 52 C 202 52 208 60 198 68 L 172 72 C 152 76 144 98 156 122 Z"
          fill="#22c55e"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Pale ribbed ventral belly scales */}
        <path d="M 154 120 C 144 98 152 76 172 72" stroke="#dcfce7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        {/* Darting red forked tongue */}
        <path d="M 204 60 L 222 58 L 230 53 M 222 58 L 230 63" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <circle cx="188" cy="59" r="3.2" fill="#fde047" stroke={INK} strokeWidth="1.5" />
        <line x1="188" y1="56.5" x2="188" y2="61.5" stroke={INK} strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Animal body parts (3 terms - muted context + bright focal highlight!)
     ------------------------------------------------------------------------ */

  'tail (animal)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={128} cy={164} rx={72} ry={8} />

      {/* Muted contextual animal hindquarters on the left */}
      <g opacity="0.52">
        <path d="M 48 118 L 44 158 M 118 118 L 114 158" stroke="#64748b" strokeWidth="9" strokeLinecap="round" />
        <path
          d="M 18 82 L 122 82 C 144 82 152 96 148 118 C 144 134 114 136 18 136 Z"
          fill="#cbd5e1"
          stroke="#475569"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 104 114 L 100 158 L 112 158" stroke="#475569" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Glowing focal spotlight ring around the tail */}
      <circle cx="208" cy="96" r="52" fill="#fff7ed" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="6 5" />

      {/* Vibrant wagging highlighted animal tail */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '146px 98px' }}>
        <path
          d="M 144 94 C 176 92 192 54 226 58 C 250 60 252 92 228 106 C 204 120 176 116 144 108 Z"
          fill="#f97316"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Fluffy golden-cream tail tip & stripes */}
        <path
          d="M 216 58 C 244 58 250 88 228 106 L 218 92 L 226 82 L 212 74 Z"
          fill="#fef3c7"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M 172 90 L 176 112 M 192 78 L 198 112" stroke="#9a3412" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Focal indicator arrow */}
      <DirectionArrow x1={258} y1={148} x2={228} y2={118} color="#ef4444" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),

  'trunk': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted contextual elephant head & ear silhouette on the left */}
      <g opacity="0.5">
        <path
          d="M 16 42 C 68 36 132 42 148 66 C 156 80 152 118 134 134 L 16 146 Z"
          fill="#cbd5e1"
          stroke="#475569"
          strokeWidth="2.4"
        />
        <path
          d="M 88 52 C 54 46 38 72 46 106 C 52 128 78 130 94 110 C 106 94 104 62 88 52 Z"
          fill="#94a3b8"
          stroke="#475569"
          strokeWidth="2.3"
        />
        <circle cx="126" cy="74" r="3" fill="#475569" />
      </g>

      {/* Glowing focal callout ring around the elephant's trunk */}
      <circle cx="204" cy="102" r="54" fill="#eff6ff" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="6 5" />

      {/* Vivid highlighted curling prehensile elephant trunk */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '142px 88px' }}>
        <path
          d="M 138 74 C 166 74 184 94 192 114 C 200 132 222 134 228 114 C 232 98 218 86 226 80 C 234 74 248 86 244 112 C 240 142 206 154 182 134 C 166 120 156 104 136 104 Z"
          fill="#3b82f6"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Transverse trunk muscle ridges */}
        {[
          [160, 82, 152, 98],
          [174, 94, 164, 108],
          [186, 110, 174, 122],
          [202, 126, 196, 138],
          [224, 126, 234, 132],
        ].map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" />
        ))}
      </g>

      {/* Focal indicator arrow */}
      <DirectionArrow x1={256} y1={44} x2={226} y2={70} color="#ef4444" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),

  'tusk': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted contextual elephant head & lowered trunk on the left */}
      <g opacity="0.48">
        <path
          d="M 16 38 C 72 34 132 42 150 68 C 162 86 168 124 162 166 L 142 166 C 144 134 138 114 124 114 L 16 138 Z"
          fill="#cbd5e1"
          stroke="#475569"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 84 50 C 52 46 36 72 44 106 C 50 128 76 128 92 108 C 102 92 100 60 84 50 Z"
          fill="#94a3b8"
          stroke="#475569"
          strokeWidth="2.3"
        />
        <circle cx="128" cy="74" r="3" fill="#475569" />
      </g>

      {/* Glowing amber focal spotlight ring around the ivory tusk */}
      <circle cx="206" cy="98" r="52" fill="#fffbeb" stroke="#d97706" strokeWidth="2.4" strokeDasharray="6 5" />

      {/* Far ivory tusk & gleaming foreground curved ivory tusk */}
      <path
        d="M 146 96 C 180 106 214 96 234 68 C 224 102 190 118 144 108 Z"
        fill="#fde68a"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 138 100 C 180 118 224 106 246 68 C 238 112 194 136 136 116 Z"
        fill="#fffbeb"
        stroke={INK}
        strokeWidth="2.7"
        strokeLinejoin="round"
      />
      <path d="M 152 108 Q 198 118 232 88" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Ivory gleam sparkles & focal indicator arrow */}
      <StarFourPoint cx={246} cy={58} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={188} cy={84} r={5} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <DirectionArrow x1={258} y1={146} x2={224} y2={118} color="#ef4444" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Animal actions and habitats (6 terms)
     ------------------------------------------------------------------------ */

  'burrow': () => (
    <VocabSvgCanvas bg="#e8f4fd">
      {/* Surface shrub & grassy meadow strip */}
      <circle cx="48" cy="52" r="16" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <circle cx="66" cy="56" r="13" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <rect x="0" y="62" width="304" height="12" fill="#4ade80" stroke={INK} strokeWidth="2" />

      {/* Underground earth cutaway */}
      <rect x="0" y="72" width="304" height="120" fill="#78350f" />
      {/* Soil pebbles & roots */}
      <circle cx="42" cy="112" r="5" fill="#5c2808" />
      <circle cx="58" cy="156" r="6.5" fill="#5c2808" />
      <circle cx="274" cy="104" r="5.5" fill="#5c2808" />
      <path d="M 48 72 Q 44 88 36 96 M 256 72 Q 260 86 268 92" stroke="#a16207" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Winding underground burrow tunnel + cozy widened subterranean den */}
      <path
        d="M 78 62 C 78 106 112 128 152 128 C 166 106 238 104 248 134 C 256 160 228 172 192 172 C 156 172 142 158 136 148 C 94 148 56 116 56 62 Z"
        fill="#fef3c7"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Surface dirt rim mound at burrow entrance */}
      <ellipse cx="67" cy="64" rx="18" ry="5.5" fill="#92400e" stroke={INK} strokeWidth="2.1" />

      {/* Cute burrowing rabbit curled cozy inside the underground den */}
      <g transform="translate(196 144)">
        <ellipse cx="0" cy="16" rx="28" ry="6" fill="#fde047" opacity="0.65" />
        <circle cx="-18" cy="6" r="5.5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="-2" cy="4" rx="17" ry="12" fill="#d6a26c" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="10" cy="-12" rx="3.5" ry="9" transform="rotate(-14 10 -12)" fill="#d6a26c" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="16" cy="-11" rx="3.5" ry="9" transform="rotate(10 16 -11)" fill="#d6a26c" stroke={INK} strokeWidth="1.8" />
        <circle cx="14" cy="-1" r="9" fill="#d6a26c" stroke={INK} strokeWidth="2" />
        <circle cx="17" cy="-2" r="1.8" fill={INK} />
      </g>

      {/* Entry arrow pointing down into the burrow */}
      <g className="vv-box vv-anim-float">
        <DirectionArrow x1={67} y1={22} x2={67} y2={52} color="#ef4444" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'hunt': () => (
    <VocabSvgCanvas bg="#fdf7eb">
      <SavannahBackdrop y={150} />

      {/* Speed streaks */}
      <g opacity="0.6">
        <line x1="16" y1="88" x2="48" y2="88" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="12" y1="108" x2="42" y2="108" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Lunging tawny predator cat pouncing forward */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 52 98 Q 30 92 22 104" stroke={INK} strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <path d="M 52 98 Q 30 92 22 104" stroke="#eab308" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <path
          d="M 50 100 C 62 82 104 82 136 86 L 154 74 C 166 74 174 82 170 92 L 154 96 L 180 106 L 176 114 L 142 108 C 122 114 96 112 78 106 L 46 130 L 38 124 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="152" cy="72" r="5" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <circle cx="162" cy="82" r="2.2" fill={INK} />
        {/* Sharp extended claws */}
        <path d="M 181 106 L 187 105 M 180 111 L 186 112" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Pursuit direction arrow & target reticle on fleeing prey */}
      <DirectionArrow x1={174} y1={96} x2={208} y2={96} color="#ef4444" width={3.2} head={8} />
      <circle cx="246" cy="100" r="28" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="246" y1="66" x2="246" y2="76" stroke="#ef4444" strokeWidth="2" />
      <line x1="246" y1="124" x2="246" y2="134" stroke="#ef4444" strokeWidth="2" />

      {/* Fleeing hare / quarry silhouette mid-leap */}
      <g>
        <circle cx="226" cy="108" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <path
          d="M 228 106 C 234 94 252 92 262 98 L 274 90 C 278 92 278 98 272 102 L 282 110 L 260 110 L 226 118 Z"
          fill="#c89258"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <ellipse cx="264" cy="82" rx="3.2" ry="9" transform="rotate(-24 264 82)" fill="#c89258" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'prowl': (uid) => (
    <VocabSvgCanvas bg="#162847">
      <defs>
        <radialGradient id={`${uid}-moon`} cx="82%" cy="22%" r="72%">
          <stop offset="0%" stopColor="#335384" />
          <stop offset="55%" stopColor="#1b3054" />
          <stop offset="100%" stopColor="#0f1d36" />
        </radialGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-moon)`} />
      <circle cx="256" cy="38" r="34" fill="#fef08a" opacity="0.14" />
      <CrescentMoon cx={256} cy={38} r={14} />
      {/* Dark twilight ground */}
      <path d="M 0 144 Q 152 136 304 146 L 304 192 L 0 192 Z" fill="#0b1324" />

      {/* Quiet stealth pawprints trailing behind */}
      {[28, 48, 68].map((px, idx) => (
        <g key={px} transform={`translate(${px} ${156 + (idx % 2) * 5})`} opacity="0.82">
          <circle cx="0" cy="0" r="3.2" fill="#94a3b8" />
          <circle cx="4.2" cy="-3.2" r="1.5" fill="#94a3b8" />
          <circle cx="5.4" cy="0" r="1.5" fill="#94a3b8" />
          <circle cx="4.2" cy="3.2" r="1.5" fill="#94a3b8" />
        </g>
      ))}

      {/* Back swaying night reeds */}
      <g className="vv-anim-wave-delay" stroke="#1e5645" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M 88 144 Q 94 106 104 82" />
        <path d="M 196 144 Q 204 104 214 78" />
        <path d="M 264 146 Q 272 110 282 86" />
      </g>

      {/* Low-slung stealthy panther creeping silently through the night */}
      <g className="vv-box vv-anim-wave">
        {/* Long low S-curved tail */}
        <path d="M 92 126 C 64 134 46 124 38 114" stroke="#cbd5e1" strokeWidth="7.5" strokeLinecap="round" fill="none" />
        <path d="M 92 126 C 64 134 46 124 38 114" stroke="#172033" strokeWidth="4.2" strokeLinecap="round" fill="none" />

        {/* Creeping torso with high shoulder blade & raised silent front paw */}
        <path
          d="M 86 124 C 92 104 128 108 158 102 C 174 98 188 94 198 108 L 222 108 C 236 108 242 118 234 126 C 224 130 210 128 202 124 L 220 136 C 224 140 220 146 212 144 L 188 134 C 166 136 126 136 102 132 L 90 146 L 80 146 Z"
          fill="#172033"
          stroke="#cbd5e1"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Moonlit back rim highlight */}
        <path
          d="M 98 114 C 122 112 152 108 178 102 C 186 100 192 104 196 110"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path d="M 176 128 L 174 146 L 184 146" stroke="#cbd5e1" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 176 128 L 174 146 L 184 146" stroke="#172033" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Pinned-low ears & piercing glowing yellow panther eyes */}
        <polygon points="212,108 204,98 220,104" fill="#172033" stroke="#cbd5e1" strokeWidth="2.1" strokeLinejoin="round" />
        <ellipse cx="225" cy="115" rx="4.4" ry="2.8" transform="rotate(12 225 115)" fill="#fde047" />
        <circle cx="226" cy="115" r="1.2" fill={INK} />
      </g>

      {/* Foreground tall grass blades */}
      <g className="vv-anim-wave" stroke="#347d5e" strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d="M 124 152 Q 130 124 138 108" />
        <path d="M 244 152 Q 250 122 258 104" />
      </g>
    </VocabSvgCanvas>
  ),

  'roar': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Fierce acoustic roar shockwaves blasting outward */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 196 68 A 36 36 0 0 1 196 128" stroke="#ef4444" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <path d="M 218 54 A 54 54 0 0 1 218 142" stroke="#f97316" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      </g>
      <path d="M 242 40 A 74 74 0 0 1 242 156" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="10 6" fill="none" />
      {/* Jagged sound burst lines */}
      <path d="M 188 76 L 212 62 M 192 98 L 222 98 M 188 120 L 212 134" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

      {/* Dramatic roaring maned lion head in profile with wide-open fanged jaws */}
      <path
        d="M 124 28 C 94 24 62 40 44 66 L 56 76 L 34 98 L 52 110 L 38 136 C 64 158 104 166 136 154 L 146 134 C 132 108 136 58 156 42 Z"
        fill="#9a3412"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="122" cy="52" r="8" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />

      {/* Roaring lion face + gaping mouth interior + sharp white fangs */}
      <path
        d="M 114 52 C 142 46 172 56 184 74 L 148 96 L 178 122 C 168 136 144 138 122 128 C 102 118 98 72 114 52 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Dark mouth cavity & red tongue */}
      <path d="M 146 96 L 180 76 Q 166 98 176 120 Z" fill="#7f1d1d" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 150 104 Q 166 102 172 112 Q 160 116 150 104 Z" fill="#fb7185" />
      {/* Upper & lower canine fangs */}
      <polygon points="172,79 176,91 180,76" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <polygon points="168,119 173,107 177,118" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />

      {/* Fierce angled brow, eye & nose */}
      <path d="M 142 64 L 156 70" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="148" cy="71" r="2.6" fill={INK} />
      <polygon points="176,68 184,73 177,77" fill="#7c2d12" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'swing': () => (
    <VocabSvgCanvas bg="#edf9f1">
      {/* Lush overhead jungle canopy limb */}
      <rect x="0" y="0" width="304" height="22" fill="#78350f" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="48" cy="24" rx="28" ry="10" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <ellipse cx="256" cy="24" rx="28" ry="10" fill="#22c55e" stroke={INK} strokeWidth="2" />
      {/* Secondary vine waiting on the right */}
      <path d="M 248 22 Q 242 68 250 112" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Curved dashed swing trajectory arc at bottom */}
      <path d="M 78 140 Q 152 176 226 140" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" fill="none" />
      <path d="M 216 138 L 226 140 L 222 150 M 88 138 L 78 140 L 82 150" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Monkey swinging dynamically on hanging jungle liana vine */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '148px 18px' }}>
        <line x1="148" y1="18" x2="148" y2="96" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="140" cy="48" rx="8" ry="3.5" transform="rotate(-28 140 48)" fill="#4ade80" stroke={INK} strokeWidth="1.6" />

        {/* Curly tail */}
        <path d="M 134 128 C 110 134 102 114 114 106 C 122 102 124 112 116 114" stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 134 128 C 110 134 102 114 114 106" stroke="#92400e" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Reaching monkey arm gripping vine + body + cheerful head */}
        <path d="M 148 68 L 148 96 M 156 100 L 178 88" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M 148 68 L 148 96 M 156 100 L 178 88" stroke="#92400e" strokeWidth="3.6" strokeLinecap="round" />
        <ellipse cx="148" cy="116" rx="16" ry="20" fill="#92400e" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="148" cy="118" rx="10" ry="13" fill="#fde68a" />
        <path d="M 140 134 L 132 146 M 156 134 L 164 146" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 140 134 L 132 146 M 156 134 L 164 146" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />

        <circle cx="146" cy="88" r="6" fill="#92400e" stroke={INK} strokeWidth="1.9" />
        <circle cx="162" cy="88" r="14" fill="#92400e" stroke={INK} strokeWidth="2.2" />
        <circle cx="164" cy="90" r="9.5" fill="#fde68a" />
        <circle cx="162" cy="87" r="2" fill={INK} />
        <circle cx="169" cy="87" r="2" fill={INK} />
        <path d="M 161 93 Q 165 97 170 93" stroke={INK} strokeWidth="1.7" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'habitat': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={176} rx={108} ry={7} />
      <defs>
        <clipPath id={`${uid}-hab`}>
          <rect x="26" y="18" width="252" height="152" rx="18" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-hab)`}>
        {/* Top-Left: Polar Ice Habitat */}
        <rect x="26" y="18" width="126" height="76" fill="#dbeafe" />
        <polygon points="34,94 68,42 104,94" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.8" />
        <polygon points="84,94 112,56 140,94" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
        <rect x="26" y="80" width="126" height="14" fill="#2563eb" />

        {/* Top-Right: Tropical Rainforest Habitat */}
        <rect x="152" y="18" width="126" height="76" fill="#dcfce7" />
        <circle cx="188" cy="48" r="24" fill="#22c55e" />
        <circle cx="228" cy="42" r="28" fill="#16a34a" />
        <rect x="184" y="64" width="8" height="30" fill="#78350f" />
        <rect x="224" y="64" width="9" height="30" fill="#78350f" />
        <rect x="152" y="82" width="126" height="12" fill="#15803d" />

        {/* Bottom-Left: Golden Savannah Habitat */}
        <rect x="26" y="94" width="126" height="76" fill="#fef3c7" />
        <circle cx="60" cy="118" r="11" fill="#fbbf24" />
        <path d="M 108 156 L 108 124 M 108 132 L 94 122 M 108 130 L 122 122" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="108" cy="120" rx="24" ry="7" fill="#65a30d" />
        <rect x="26" y="152" width="126" height="18" fill="#eab308" />

        {/* Bottom-Right: Aquatic Ocean / River Habitat */}
        <rect x="152" y="94" width="126" height="76" fill="#bae6fd" />
        <path d="M 152 124 Q 184 116 216 124 T 278 124 L 278 170 L 152 170 Z" fill="#0284c7" />
        {/* Little jumping fish / whale fluke in water */}
        <path d="M 206 144 C 218 134 234 134 244 144 C 234 154 218 154 206 144 Z" fill="#fde047" />
        <polygon points="206,144 196,136 196,152" fill="#fde047" />
      </g>

      {/* Crisp grid dividers & outer frame */}
      <line x1="152" y1="18" x2="152" y2="170" stroke="#ffffff" strokeWidth="4" />
      <line x1="26" y1="94" x2="278" y2="94" stroke="#ffffff" strokeWidth="4" />
      <rect x="26" y="18" width="252" height="152" rx="18" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Center natural ecosystem leaf-home medallion */}
      <circle cx="152" cy="94" r="21" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 142 102 C 140 86 152 78 164 82 C 164 96 154 106 142 102 Z"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M 142 102 L 158 88" stroke="#14532d" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 4: Wildlife and conservation (4 terms)
     ------------------------------------------------------------------------ */

  'endangered': () => (
    <VocabSvgCanvas bg="#fdf5f5">
      {/* Declining population sparkline in background */}
      <path d="M 32 54 L 88 72 L 140 94 L 188 116" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" fill="none" />

      {/* Three faded dashed ghost animal silhouettes on the left (disappearing population) */}
      {[34, 82].map((gx, idx) => (
        <g key={gx} transform={`translate(${gx} ${102 + idx * 4}) scale(0.68)`} opacity={0.32 - idx * 0.06}>
          <path
            d="M 0 28 C 0 8 28 4 56 8 C 72 10 86 18 94 26 L 102 10 L 100 32 L 78 38 L 78 56 L 64 56 L 64 42 L 22 42 L 22 56 L 8 56 L 8 38 Z"
            fill="#cbd5e1"
            stroke="#64748b"
            strokeWidth="2.8"
            strokeDasharray="5 4"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Spotlight conservation halo & cupped protective green-teal arc around last surviving rhino */}
      <circle cx="196" cy="112" r="52" fill="#ffffff" stroke="#fecaca" strokeWidth="2.4" />
      <path
        d="M 146 136 C 162 160 230 160 246 136"
        stroke="#0d9488"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Surviving full-color living rhinoceros */}
      <g transform="translate(150 82)">
        <rect x="12" y="34" width="12" height="22" rx="4" fill="#64748b" stroke={INK} strokeWidth="2.1" />
        <rect x="50" y="34" width="12" height="22" rx="4" fill="#64748b" stroke={INK} strokeWidth="2.1" />
        <path
          d="M 4 24 C 4 6 28 4 54 6 C 72 8 84 18 92 24 C 94 32 88 38 76 36 L 62 34 C 58 42 16 42 4 24 Z"
          fill="#64748b"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M 80 20 Q 90 10 94 -2 Q 98 12 88 26 Z" fill="#fffbeb" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="72" cy="19" r="2.2" fill={INK} />
      </g>

      {/* Pulsing red alert warning triangle badge (!) in top-right (drawn purely with SVG shapes) */}
      <circle cx="248" cy="48" r="22" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 248 24 L 270 62 Q 272 66 267 66 L 229 66 Q 224 66 226 62 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="248" y1="36" x2="248" y2="51" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="248" cy="58.5" r="2.3" fill={INK} />
    </VocabSvgCanvas>
  ),

  'safari': () => (
    <VocabSvgCanvas bg="#fef2d6">
      {/* Warm golden African sunset sun */}
      <circle cx="232" cy="68" r="34" fill="#fdba74" opacity="0.65" />
      <circle cx="232" cy="68" r="24" fill="#fb923c" opacity="0.7" />

      {/* Distant acacia tree & wild giraffe silhouette on horizon */}
      <g fill="#78350f" opacity="0.82">
        <path d="M 262 136 L 262 102 L 246 92 M 262 108 L 278 94" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="262" cy="90" rx="26" ry="7" />
        {/* Distant giraffe silhouette */}
        <path d="M 206 138 L 206 122 L 218 120 L 228 92 L 234 94 L 224 124 L 224 138 L 220 138 L 220 126 L 210 126 L 210 138 Z" />
      </g>

      <SavannahBackdrop hill="#f3d49b" ground="#e5be78" y={138} />
      <GroundShadow cx={112} cy={162} rx={76} ry={8} />

      {/* Open-top khaki 4x4 safari jeep + explorer with pith hat & binoculars */}
      <g className="vv-box vv-anim-float">
        {/* Explorer in safari pith hat holding binoculars */}
        <rect x="104" y="84" width="18" height="22" rx="6" fill="#d97706" stroke={INK} strokeWidth="2.1" />
        <circle cx="114" cy="74" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
        {/* Safari pith helmet */}
        <path d="M 102 72 C 102 60 126 60 126 72 Z" fill="#e7d6ad" stroke={INK} strokeWidth="2" />
        <line x1="98" y1="72" x2="130" y2="72" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        {/* Raised arm & hand holding binoculars */}
        <path d="M 118 92 L 128 88 L 126 77" fill="none" stroke={INK} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 118 92 L 128 88 L 126 77" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Binoculars & sighting dashed line */}
        <rect x="120" y="70" width="14" height="7" rx="2.5" fill="#1e293b" stroke={INK} strokeWidth="1.6" />
        <circle cx="126" cy="76.5" r="3.4" fill="#fbd3b4" stroke={INK} strokeWidth="1.5" />
        <line x1="138" y1="73" x2="218" y2="96" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 4" />

        {/* Windshield & roll bar */}
        <path d="M 86 106 L 86 78 L 136 78 L 146 106" stroke={INK} strokeWidth="3" strokeLinejoin="round" fill="none" />

        {/* Spare rear tire */}
        <rect x="30" y="108" width="12" height="26" rx="5" fill="#334155" stroke={INK} strokeWidth="2.2" />

        {/* Olive-khaki 4x4 jeep body */}
        <path
          d="M 40 106 L 148 106 L 182 112 Q 188 114 188 122 L 188 140 L 40 140 Z"
          fill="#849b5c"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="92" y="112" width="38" height="20" rx="3" fill="#6b8046" stroke={INK} strokeWidth="1.8" />
        <circle cx="186" cy="122" r="4.5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />

        {/* Chunky treaded safari wheels */}
        <circle cx="72" cy="144" r="16" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
        <circle cx="72" cy="144" r="7" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <circle cx="154" cy="144" r="16" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
        <circle cx="154" cy="144" r="7" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'wild': () => (
    <VocabSvgCanvas bg="#e8f4fd">
      <SunWithRays cx={250} cy={42} r={15} rayLen={6} />
      {/* Soaring eagle V-silhouettes in open sky */}
      <path d="M 56 44 Q 64 38 70 45 Q 76 38 84 44" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 92 32 Q 98 27 102 33 Q 106 27 112 32" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Towering untamed snow-capped mountain peaks */}
      <polygon points="10,136 86,38 162,136" fill="#64748b" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="63,68 86,38 109,68 98,62 86,70 74,62" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="118,136 192,52 272,136" fill="#94a3b8" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="169,78 192,52 215,78 202,73 192,80 182,73" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Evergreen pine forest & open mountain meadows */}
      <polygon points="28,142 14,104 42,142" fill="#15803d" />
      <polygon points="48,142 36,110 60,142" fill="#16a34a" />
      <polygon points="262,142 248,106 276,142" fill="#15803d" />
      <WoodlandBackdrop back="#86efac" front="#4ade80" y={136} />

      {/* Winding rushing turquoise mountain river */}
      <path
        d="M 176 136 C 162 150 208 160 188 192 L 244 192 C 254 162 198 150 200 136 Z"
        fill="#38bdf8"
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M 192 158 Q 204 154 216 158" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" className="vv-anim-wave" />

      {/* Free bounding wild stag leaping across open unfenced wilderness */}
      <g className="vv-box vv-anim-float">
        <path d="M 138 92 L 130 78 M 134 84 L 124 84 M 142 92 L 146 78" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M 92 122 C 98 106 120 106 134 108 L 142 90 L 152 94 L 144 118 L 164 130 L 158 134 L 136 124 C 122 126 108 124 98 120 L 78 136 L 74 130 Z"
          fill="#b45309"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'zoo': () => (
    <VocabSvgCanvas bg="#f0f7fd">
      {/* Green park lawn & paved stone visitor walkway down the center */}
      <rect x="0" y="136" width="304" height="56" fill="#bbf7d0" />
      <polygon points="120,136 184,136 212,192 92,192" fill="#e2e8f0" stroke={INK} strokeWidth="2" />

      {/* Left enclosure: friendly spotted giraffe peeking above trees */}
      <circle cx="44" cy="118" r="22" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <g>
        <path d="M 62 142 L 74 78 L 86 82 L 76 142 Z" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
        <circle cx="70" cy="108" r="4" fill="#b45309" />
        <circle cx="74" cy="94" r="3.5" fill="#b45309" />
        <line x1="76" y1="78" x2="74" y2="70" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="74" cy="69" r="2.5" fill="#78350f" />
        <ellipse cx="82" cy="80" rx="9" ry="5.5" fill="#fde68a" stroke={INK} strokeWidth="2.1" />
        <circle cx="83" cy="79" r="1.8" fill={INK} />
      </g>

      {/* Right enclosure: grey elephant on rocky habitat outcrop */}
      <circle cx="262" cy="116" r="22" fill="#86efac" stroke={INK} strokeWidth="2" />
      <g>
        <path
          d="M 214 142 C 214 106 254 102 264 118 C 268 128 268 142 264 142 Z"
          fill="#94a3b8"
          stroke={INK}
          strokeWidth="2.2"
        />
        <circle cx="228" cy="116" r="13" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
        <circle cx="238" cy="118" r="9" fill="#64748b" stroke={INK} strokeWidth="1.9" />
        <path d="M 218 118 C 210 122 208 134 214 136" stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 218 118 C 210 122 208 134 214 136" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="223" cy="114" r="1.8" fill={INK} />
      </g>

      {/* Enclosure viewing railings on left & right */}
      <g stroke={INK} strokeWidth="2.2" fill="#ffffff">
        <rect x="14" y="138" width="94" height="6" rx="2" fill="#cbd5e1" />
        {[24, 44, 64, 84, 100].map((fx) => (
          <line key={`lf-${fx}`} x1={fx} y1="138" x2={fx} y2="160" />
        ))}
        <rect x="196" y="138" width="94" height="6" rx="2" fill="#cbd5e1" />
        {[204, 220, 240, 260, 280].map((fx) => (
          <line key={`rf-${fx}`} x1={fx} y1="138" x2={fx} y2="160" />
        ))}
      </g>

      {/* Grand arched ZOO entrance gate pillars & wrought-iron animal emblem arch (NO English text!) */}
      <rect x="102" y="56" width="18" height="96" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      <rect x="98" y="52" width="26" height="9" rx="3" fill="#d97706" stroke={INK} strokeWidth="2.2" />
      <rect x="184" y="56" width="18" height="96" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      <rect x="180" y="52" width="26" height="9" rx="3" fill="#d97706" stroke={INK} strokeWidth="2.2" />

      {/* Arched wrought-iron banner header with animal pawprint medallion */}
      <path
        d="M 104 52 C 114 20 190 20 200 52 L 186 52 C 178 32 126 32 118 52 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="152" cy="34" r="13" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
      {/* Pawprint emblem inside arch crest */}
      <ellipse cx="152" cy="37" rx="4.5" ry="3.5" fill={INK} />
      <circle cx="147" cy="31.5" r="1.8" fill={INK} />
      <circle cx="152" cy="30" r="1.8" fill={INK} />
      <circle cx="157" cy="31.5" r="1.8" fill={INK} />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
