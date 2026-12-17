import React from 'react'
import Food28Context, {food28IllustratedTerms} from './Food28Context'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

function SteamWisps({ x = 152, y = 52, spread = 24, color = '#94a3b8' }) {
  return (
    <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round">
      <path
        d={`M ${x - spread} ${y + 10} C ${x - spread - 6} ${y + 2} ${x - spread + 6} ${y - 6} ${x - spread} ${y - 14}`}
        className="vv-anim-steam"
      />
      <path
        d={`M ${x} ${y + 6} C ${x - 6} ${y - 2} ${x + 6} ${y - 10} ${x} ${y - 18}`}
        className="vv-anim-steam-2"
      />
      <path
        d={`M ${x + spread} ${y + 10} C ${x + spread - 6} ${y + 2} ${x + spread + 6} ${y - 6} ${x + spread} ${y - 14}`}
        className="vv-anim-steam"
      />
    </g>
  )
}

function AnimalBadge({ cx = 54, cy = 46, type = 'cow' }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 2} r="25" fill="#0f172a" opacity="0.07" />
      <circle cx={cx} cy={cy} r="25" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      {type === 'cow' && (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Horns */}
          <path d={`M ${cx - 11} ${cy - 9} Q ${cx - 17} ${cy - 17} ${cx - 11} ${cy - 18} Q ${cx - 8} ${cy - 14} ${cx - 7} ${cy - 10}`} fill="#fef3c7" />
          <path d={`M ${cx + 11} ${cy - 9} Q ${cx + 17} ${cy - 17} ${cx + 11} ${cy - 18} Q ${cx + 8} ${cy - 14} ${cx + 7} ${cy - 10}`} fill="#fef3c7" />
          {/* Ears */}
          <ellipse cx={cx - 15} cy={cy - 4} rx="5" ry="2.8" transform={`rotate(-20 ${cx - 15} ${cy - 4})`} fill="#f8fafc" />
          <ellipse cx={cx + 15} cy={cy - 4} rx="5" ry="2.8" transform={`rotate(20 ${cx + 15} ${cy - 4})`} fill="#334155" />
          {/* Head */}
          <rect x={cx - 11} y={cy - 11} width="22" height="20" rx="8" fill="#f8fafc" />
          <path d={`M ${cx + 1} ${cy - 11} Q ${cx + 11} ${cy - 11} ${cx + 11} ${cy - 2} Q ${cx + 3} ${cy} ${cx + 1} ${cy - 11} Z`} fill="#334155" stroke="none" />
          {/* Muzzle */}
          <ellipse cx={cx} cy={cy + 7} rx="12" ry="7.5" fill="#fbcfe8" />
          <circle cx={cx - 4.5} cy={cy - 2} r="1.6" fill={INK} stroke="none" />
          <circle cx={cx + 4.5} cy={cy - 2} r="1.6" fill={INK} stroke="none" />
          <circle cx={cx - 4} cy={cy + 7} r="1.5" fill={INK} stroke="none" />
          <circle cx={cx + 4} cy={cy + 7} r="1.5" fill={INK} stroke="none" />
        </g>
      )}
      {type === 'pig' && (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Ears */}
          <path d={`M ${cx - 13} ${cy - 6} L ${cx - 16} ${cy - 17} L ${cx - 5} ${cy - 12} Z`} fill="#f9a8d4" />
          <path d={`M ${cx + 13} ${cy - 6} L ${cx + 16} ${cy - 17} L ${cx + 5} ${cy - 12} Z`} fill="#f9a8d4" />
          {/* Head */}
          <circle cx={cx} cy={cy + 1} r="14" fill="#fbcfe8" />
          {/* Snout */}
          <ellipse cx={cx} cy={cy + 4} rx="7.5" ry="5.2" fill="#f472b6" />
          <line x1={cx - 2.6} y1={cy + 2.8} x2={cx - 2.6} y2={cy + 5.2} stroke={INK} strokeWidth="1.8" />
          <line x1={cx + 2.6} y1={cy + 2.8} x2={cx + 2.6} y2={cy + 5.2} stroke={INK} strokeWidth="1.8" />
          <circle cx={cx - 5.5} cy={cy - 3.5} r="1.6" fill={INK} stroke="none" />
          <circle cx={cx + 5.5} cy={cy - 3.5} r="1.6" fill={INK} stroke="none" />
        </g>
      )}
      {type === 'lamb' && (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Droopy ears */}
          <ellipse cx={cx - 15} cy={cy + 1} rx="5.5" ry="2.8" transform={`rotate(-25 ${cx - 15} ${cy + 1})`} fill="#e2e8f0" />
          <ellipse cx={cx + 15} cy={cy + 1} rx="5.5" ry="2.8" transform={`rotate(25 ${cx + 15} ${cy + 1})`} fill="#e2e8f0" />
          {/* Face */}
          <ellipse cx={cx} cy={cy + 3} rx="10" ry="11" fill="#f1f5f9" />
          {/* Fluffy wool cap */}
          <path
            d={`M ${cx - 11} ${cy - 3} A 5 5 0 0 1 ${cx - 6} ${cy - 11} A 6 6 0 0 1 ${cx + 6} ${cy - 11} A 5 5 0 0 1 ${cx + 11} ${cy - 3} Q ${cx} ${cy - 1} ${cx - 11} ${cy - 3} Z`}
            fill="#ffffff"
          />
          <circle cx={cx - 4} cy={cy + 2} r="1.5" fill={INK} stroke="none" />
          <circle cx={cx + 4} cy={cy + 2} r="1.5" fill={INK} stroke="none" />
          <path d={`M ${cx - 2.5} ${cy + 7} L ${cx} ${cy + 9} L ${cx + 2.5} ${cy + 7}`} fill="none" />
        </g>
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Meat and poultry (11 terms)
     ======================================================================== */

  meat: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={164} rx={104} ry={10} />
      {/* Butcher cutting board */}
      <rect x="40" y="96" width="224" height="62" rx="14" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="44" y="92" width="216" height="56" rx="12" fill="#d9a06c" stroke={INK} strokeWidth="2.2" />
      <circle cx="242" cy="120" r="6" fill="#fdf8f3" stroke={INK} strokeWidth="2" />

      {/* Back tied roast cut */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="66" y="54" width="92" height="50" rx="22" fill="#991b1b" />
        <ellipse cx="152" cy="79" rx="16" ry="24" fill="#ef4444" />
        <ellipse cx="152" cy="79" rx="10" ry="16" fill="#fca5a5" stroke="none" />
        {/* Butcher twine */}
        <path d="M 88 54 Q 84 79 88 104" fill="none" stroke="#fef3c7" strokeWidth="2.4" />
        <path d="M 112 54 Q 108 79 112 104" fill="none" stroke="#fef3c7" strokeWidth="2.4" />
        <path d="M 134 54 Q 130 79 134 104" fill="none" stroke="#fef3c7" strokeWidth="2.4" />
      </g>

      {/* Foreground thick T-bone steak */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* 3D thickness */}
        <path
          d="M 112 106 C 110 132 142 142 184 138 C 220 135 236 120 234 102 L 234 114 C 236 132 220 147 184 150 C 142 154 110 144 112 118 Z"
          fill="#7f1d1d"
        />
        {/* Top face */}
        <path
          d="M 112 106 C 110 82 146 74 186 78 C 220 82 236 92 234 106 C 232 124 214 135 184 138 C 142 142 114 130 112 106 Z"
          fill="#dc2626"
        />
        {/* Fat rim & T-bone */}
        <path
          d="M 122 104 C 122 88 152 81 186 84 C 212 87 224 94 224 106"
          fill="none"
          stroke="#fee2e2"
          strokeWidth="4.5"
        />
        <path d="M 168 83 L 164 134 M 148 105 L 194 108" stroke="#f8fafc" strokeWidth="5.5" />
        {/* Marbling */}
        <path d="M 132 104 Q 144 98 152 108 M 184 96 Q 198 94 208 104 M 186 120 Q 202 118 212 124" fill="none" stroke="#fecaca" strokeWidth="2" />
      </g>

      {/* Fresh herb sprig */}
      <path d="M 62 126 Q 82 118 100 124" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="74" cy="120" rx="6" ry="2.6" transform="rotate(-25 74 120)" fill="#22c55e" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="88" cy="124" rx="6" ry="2.6" transform="rotate(18 88 124)" fill="#22c55e" stroke={INK} strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  bacon: () => (
    <VocabSvgCanvas bg="#fdf6f0">
      <GroundShadow cx={152} cy={160} rx={98} ry={9} />
      <SteamWisps x={152} y={42} spread={38} />

      {/* Strip 1 (upper wavy rasher) */}
      <g transform="rotate(-8 152 82)" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 48 64 C 82 50 116 78 152 64 C 188 50 222 78 256 64 L 252 96 C 218 110 184 82 148 96 C 112 110 78 82 44 96 Z"
          fill="#b91c1c"
        />
        <path
          d="M 47 73 C 81 59 115 87 151 73 C 187 59 221 87 255 73 L 254 81 C 220 95 186 67 150 81 C 114 95 80 67 46 81 Z"
          fill="#fde2e4"
          stroke="none"
        />
        <path
          d="M 45 86 C 79 72 113 100 149 86 C 185 72 219 100 253 86 L 252 92 C 218 106 184 78 148 92 C 112 106 78 78 44 92 Z"
          fill="#fecdd3"
          stroke="none"
        />
        <path
          d="M 48 64 C 82 50 116 78 152 64 C 188 50 222 78 256 64 L 252 96 C 218 110 184 82 148 96 C 112 110 78 82 44 96 Z"
          fill="none"
        />
      </g>

      {/* Strip 2 (lower wavy rasher) */}
      <g transform="rotate(-8 152 128)" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 52 112 C 86 98 120 126 156 112 C 192 98 226 126 260 112 L 256 144 C 222 158 188 130 152 144 C 116 158 82 130 48 144 Z"
          fill="#991b1b"
        />
        <path
          d="M 51 121 C 85 107 119 135 155 121 C 191 107 225 135 259 121 L 258 129 C 224 143 190 115 154 129 C 118 143 84 115 50 129 Z"
          fill="#fde2e4"
          stroke="none"
        />
        <path
          d="M 49 134 C 83 120 117 148 153 134 C 189 120 223 148 257 134 L 256 140 C 222 154 188 126 152 140 C 116 154 82 126 48 140 Z"
          fill="#fecdd3"
          stroke="none"
        />
        <path
          d="M 52 112 C 86 98 120 126 156 112 C 192 98 226 126 260 112 L 256 144 C 222 158 188 130 152 144 C 116 158 82 130 48 144 Z"
          fill="none"
        />
      </g>
    </VocabSvgCanvas>
  ),

  beef: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={170} cy={160} rx={94} ry={10} />
      <AnimalBadge cx={54} cy={46} type="cow" />

      {/* Butcher paper diamond */}
      <polygon points="84,122 172,72 268,118 176,168" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Thick marbled ribeye beef steak */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Side depth */}
        <path
          d="M 98 106 C 98 134 136 146 184 142 C 224 138 248 122 246 102 L 246 118 C 248 138 224 154 184 158 C 136 162 98 150 98 122 Z"
          fill="#7f1d1d"
        />
        {/* Outer fat cap */}
        <path
          d="M 98 106 C 98 78 142 66 190 72 C 228 76 248 88 246 104 C 244 124 222 138 184 142 C 136 146 98 132 98 106 Z"
          fill="#fef2f2"
        />
        {/* Deep ruby ribeye muscle + spinalis cap */}
        <path
          d="M 108 106 C 108 84 144 74 188 79 C 220 82 236 92 235 105 C 233 120 214 132 182 135 C 142 138 108 126 108 106 Z"
          fill="#b91c1c"
        />
        {/* Ribeye fat kernel & rich marbling veins */}
        <ellipse cx="168" cy="102" rx="11" ry="6" fill="#fee2e2" stroke="none" />
        <path
          d="M 124 102 Q 142 94 156 102 M 136 118 Q 156 112 174 122 M 182 94 Q 202 88 218 98 M 188 114 Q 208 110 224 116 M 148 88 Q 160 94 166 98"
          fill="none"
          stroke="#fecaca"
          strokeWidth="2.4"
        />
      </g>
    </VocabSvgCanvas>
  ),

  breast: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={206} cy={156} rx={72} ry={9} />

      {/* Left poultry anatomy diagram highlighting the BREAST */}
      <g stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Whole roasted bird silhouette */}
        <path
          d="M 32 118 C 32 88 56 72 84 76 C 100 78 110 90 108 108 C 106 124 88 132 60 132 C 42 132 32 126 32 118 Z"
          fill="#e2e8f0"
        />
        {/* Drumstick tucked at back */}
        <path d="M 38 114 C 26 112 22 122 30 126 L 54 124" fill="#cbd5e1" />
        {/* Highlighted breast lobe at front */}
        <path
          d="M 68 77 C 92 76 110 88 108 108 C 106 120 92 126 76 124 C 66 112 64 92 68 77 Z"
          fill="#fb923c"
          stroke="#c2410c"
          strokeWidth="2.4"
        />
      </g>
      <circle cx="90" cy="100" r="18" fill="none" stroke="#f97316" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      <DirectionArrow x1={116} y1={100} x2={142} y2={100} color="#ea580c" width={3} head={7} />

      {/* Right plate with plump boneless chicken breast fillets */}
      <ellipse cx="206" cy="122" rx="74" ry="36" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="206" cy="122" rx="58" ry="26" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Chicken breast fillet 1 (back) */}
      <path
        d="M 156 106 C 154 84 186 74 218 82 C 242 88 254 102 246 114 C 238 124 198 126 172 120 C 160 116 156 112 156 106 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.2"
      />
      {/* Chicken breast fillet 2 (front, sliced showing tender white interior) */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 164 124 C 162 102 194 94 226 102 C 250 108 260 122 250 134 C 240 144 200 146 176 138 C 166 134 164 130 164 124 Z"
          fill="#fbbf24"
        />
        {/* Grill sear stripes */}
        <path d="M 182 104 L 174 128 M 198 102 L 190 134 M 214 104 L 206 136 M 230 108 L 224 134" stroke="#92400e" strokeWidth="2.4" />
        {/* White interior cut face */}
        <ellipse cx="174" cy="124" rx="8" ry="13" transform="rotate(-12 174 124)" fill="#fffbeb" />
      </g>
    </VocabSvgCanvas>
  ),

  chicken: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={162} rx={104} ry={10} />
      <SteamWisps x={152} y={42} spread={30} />

      {/* Serving platter */}
      <ellipse cx="152" cy="144" rx="108" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="144" rx="88" ry="15" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Garnish greens around platter */}
      {[72, 98, 126, 178, 206, 230].map((gx, i) => (
        <circle key={i} cx={gx} cy={i % 2 === 0 ? 144 : 148} r="8" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      ))}

      {/* Golden roast chicken body */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 78 124 C 74 82 110 56 158 60 C 196 64 218 88 216 122 C 214 138 186 144 146 144 C 104 144 80 138 78 124 Z"
          fill="#d97706"
        />
        {/* Specular golden highlight */}
        <path d="M 106 78 C 128 66 164 66 186 78" fill="none" stroke="#fde68a" strokeWidth="4" opacity="0.65" />

        {/* Tucked wing */}
        <path
          d="M 112 104 C 110 90 134 88 152 100 C 162 108 158 124 140 126 C 122 128 114 116 112 104 Z"
          fill="#b45309"
        />

        {/* Roasted drumstick + paper frill */}
        <path
          d="M 156 110 C 174 96 206 96 226 108 C 232 112 232 122 222 126 C 202 134 166 130 156 110 Z"
          fill="#ea580c"
        />
        <rect x="224" y="106" width="18" height="12" rx="3" transform="rotate(-10 233 112)" fill="#f8fafc" />
        {/* Ruffled paper manchette */}
        <path
          d="M 236 101 L 248 98 L 245 106 L 252 110 L 245 115 L 248 122 L 236 119 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  ham: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={162} rx={104} ry={10} />

      {/* Platter */}
      <ellipse cx="152" cy="144" rx="108" ry="24" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Glazed cured bone-in ham */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Hock bone on left */}
        <path d="M 52 112 L 74 112 L 74 124 L 52 124 A 5 5 0 1 1 52 116 A 5 5 0 1 1 52 112 Z" fill="#f8fafc" />
        {/* Main honey-glazed dome */}
        <path
          d="M 70 118 C 70 74 114 54 168 58 C 194 60 208 72 208 104 L 208 134 C 174 142 96 140 70 126 Z"
          fill="#9a3412"
        />
        {/* Diamond glaze scoring + cloves */}
        <path
          d="M 96 74 L 142 124 M 120 62 L 172 118 M 150 58 L 188 100 M 142 60 L 92 116 M 170 62 L 118 124"
          stroke="#7c2d12"
          strokeWidth="1.8"
        />
        {[
          [119, 86],
          [145, 86],
          [132, 102],
          [158, 102],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#451a03" stroke="none" />
        ))}

        {/* Flat sliced pink face of the ham */}
        <ellipse cx="204" cy="102" rx="22" ry="36" fill="#fda4af" stroke="#fef2f2" strokeWidth="4" />
        <ellipse cx="204" cy="102" rx="24" ry="38" fill="none" stroke={INK} strokeWidth="2.4" />
        <circle cx="202" cy="106" r="5.5" fill="#fff1f2" stroke={INK} strokeWidth="1.8" />

        {/* Two thin ham slices draped on platter in front */}
        <ellipse cx="182" cy="142" rx="28" ry="11" transform="rotate(-6 182 142)" fill="#fb7185" />
        <ellipse cx="212" cy="146" rx="28" ry="11" transform="rotate(-4 212 146)" fill="#fda4af" />
      </g>
    </VocabSvgCanvas>
  ),

  kebab: () => (
    <VocabSvgCanvas bg="#fdf7f0">
      <GroundShadow cx={152} cy={164} rx={102} ry={9} />
      <SteamWisps x={156} y={38} spread={36} />

      {/* Two diagonal skewers with grilled meat cubes & vegetables */}
      {[
        { yOff: -22, rot: -10 },
        { yOff: 26, rot: -6 },
      ].map((sk, idx) => (
        <g key={idx} transform={`translate(0 ${sk.yOff}) rotate(${sk.rot} 152 98)`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Metal skewer rod + ring handle */}
          <circle cx="44" cy="98" r="9" fill="none" stroke="#64748b" strokeWidth="3" />
          <line x1="53" y1="98" x2="266" y2="98" stroke="#64748b" strokeWidth="3.2" />
          <polygon points="266,95 276,98 266,101" fill="#64748b" stroke="none" />

          {/* Cherry tomato */}
          <circle cx="78" cy="98" r="13" fill="#ef4444" />
          <path d="M 73 92 A 6 6 0 0 1 79 89" fill="none" stroke="#fecaca" strokeWidth="2" />

          {/* Grilled meat cube 1 */}
          <rect x="94" y="82" width="28" height="32" rx="6" fill="#92400e" />
          <line x1="100" y1="88" x2="114" y2="108" stroke="#451a03" strokeWidth="2.4" />
          <line x1="108" y1="86" x2="118" y2="100" stroke="#451a03" strokeWidth="2.4" />

          {/* Green bell pepper */}
          <path d="M 126 80 Q 138 82 138 98 Q 138 114 126 116 Q 131 98 126 80 Z" fill="#16a34a" />

          {/* Red onion wedge */}
          <path d="M 142 82 Q 154 84 154 98 Q 154 112 142 114 Z" fill="#d946ef" />

          {/* Grilled meat cube 2 */}
          <rect x="158" y="82" width="28" height="32" rx="6" fill="#78350f" />
          <line x1="164" y1="88" x2="178" y2="108" stroke="#451a03" strokeWidth="2.4" />

          {/* Yellow pepper */}
          <rect x="190" y="83" width="14" height="30" rx="4" fill="#facc15" />

          {/* Grilled meat cube 3 */}
          <rect x="208" y="82" width="28" height="32" rx="6" fill="#92400e" />
          <line x1="214" y1="88" x2="228" y2="108" stroke="#451a03" strokeWidth="2.4" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  lamb: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={172} cy={160} rx={88} ry={9} />
      <AnimalBadge cx={54} cy={46} type="lamb" />

      {/* Platter */}
      <ellipse cx="174" cy="136" rx="92" ry="28" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Two frenched lamb chops with long curved white rib bones */}
      {[
        { dx: -24, dy: -10, rot: -14 },
        { dx: 18, dy: 6, rot: -4 },
      ].map((ch, i) => (
        <g key={i} transform={`translate(${ch.dx} ${ch.dy}) rotate(${ch.rot} 174 116)`} stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          {/* Long frenched rib bone */}
          <path
            d="M 164 96 C 184 72 208 54 232 44 L 238 51 C 214 62 192 80 174 104 Z"
            fill="#f8fafc"
          />
          {/* Fat tail along bone base */}
          <path
            d="M 126 120 C 124 98 148 88 172 96 C 184 100 188 114 178 126 C 166 138 128 138 126 120 Z"
            fill="#fef2f2"
          />
          {/* Deep rose lamb loin eye */}
          <ellipse cx="152" cy="116" rx="21" ry="15" fill="#be123c" />
          <path d="M 142 114 Q 152 108 162 116" fill="none" stroke="#fda4af" strokeWidth="2" />
          {/* Rosemary herb crust */}
          <path d="M 134 102 Q 152 96 168 102" fill="none" stroke="#15803d" strokeWidth="2.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  leg: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={204} cy={156} rx={68} ry={9} />

      {/* Left poultry diagram highlighting the LEG */}
      <g stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 32 108 C 32 80 56 66 84 70 C 100 72 110 84 108 100 C 106 116 88 124 60 124 C 42 124 32 118 32 108 Z"
          fill="#e2e8f0"
        />
        {/* Highlighted leg/drumstick */}
        <path
          d="M 52 98 C 66 94 78 104 74 118 C 70 128 52 132 34 128 L 22 132 A 4 4 0 1 1 20 124 L 34 120 C 38 108 44 100 52 98 Z"
          fill="#fb923c"
          stroke="#c2410c"
          strokeWidth="2.4"
        />
      </g>
      <circle cx="52" cy="116" r="20" fill="none" stroke="#f97316" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      <DirectionArrow x1={114} y1={108} x2={140} y2={108} color="#ea580c" width={3} head={7} />

      {/* Big unmistakable roasted poultry drumstick (LEG) */}
      <g transform="rotate(-26 206 106)" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Exposed white knuckle bone handle */}
        <path
          d="M 234 98 L 266 98 A 7 7 0 1 1 268 88 A 7 7 0 1 1 268 112 A 7 7 0 1 1 266 106 L 234 108 Z"
          fill="#f8fafc"
        />
        {/* Plump golden-brown roasted drumstick meat */}
        <path
          d="M 142 104 C 142 74 176 68 206 80 C 224 88 234 94 238 98 L 238 108 C 232 112 222 118 206 126 C 176 138 142 132 142 104 Z"
          fill="#d97706"
        />
        {/* Specular highlight */}
        <path d="M 158 86 C 174 78 196 82 212 90" fill="none" stroke="#fde68a" strokeWidth="3.6" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  pork: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={172} cy={160} rx={90} ry={9} />
      <AnimalBadge cx={54} cy={46} type="pig" />

      {/* Wooden board */}
      <ellipse cx="174" cy="130" rx="94" ry="34" fill="#d9a06c" stroke={INK} strokeWidth="2.4" />

      {/* Bone-in pork loin chop (pale rose-pink meat + white fat rim + L-bone) */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* 3D side */}
        <path
          d="M 106 112 C 106 136 146 146 192 140 C 226 136 242 120 240 104 L 240 116 C 242 132 226 148 192 152 C 146 158 106 148 106 124 Z"
          fill="#be123c"
        />
        {/* White outer fat rim */}
        <path
          d="M 106 112 C 106 84 146 72 192 78 C 228 82 242 94 240 108 C 238 124 222 136 192 140 C 146 146 106 134 106 112 Z"
          fill="#fff1f2"
        />
        {/* Tender rose-pink pork loin interior */}
        <path
          d="M 118 112 C 118 90 150 82 190 86 C 218 89 230 98 228 108 C 226 120 212 130 188 132 C 148 136 118 126 118 112 Z"
          fill="#fda4af"
        />
        {/* L-shaped chine/rib bone on left edge */}
        <path d="M 114 96 L 126 92 L 122 128 L 146 134 L 142 140 L 112 132 Z" fill="#f8fafc" />
        {/* Delicate marbling */}
        <path d="M 148 102 Q 168 96 188 104 M 156 118 Q 178 114 202 118" fill="none" stroke="#ffe4e6" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  sausages: () => (
    <VocabSvgCanvas bg="#fdf7f0">
      <GroundShadow cx={152} cy={160} rx={102} ry={10} />
      <SteamWisps x={152} y={46} spread={36} />

      {/* Twine/casing twists linking 3 plump curved grilled sausages */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Link connectors */}
        <path d="M 116 108 Q 124 102 130 112" fill="none" stroke="#b45309" strokeWidth="3" />
        <path d="M 190 92 Q 198 88 204 98" fill="none" stroke="#b45309" strokeWidth="3" />

        {/* Sausage 1 (left) */}
        <g transform="rotate(-14 82 114)">
          <path d="M 40 114 L 33 110 L 35 119 Z" fill="#9a3412" />
          <path
            d="M 40 104 C 62 92 98 92 120 106 C 128 112 126 124 116 128 C 94 118 64 118 42 126 C 34 122 34 110 40 104 Z"
            fill="#c2410c"
          />
          <line x1="60" y1="98" x2="56" y2="114" stroke="#451a03" strokeWidth="2.4" />
          <line x1="78" y1="96" x2="74" y2="113" stroke="#451a03" strokeWidth="2.4" />
          <line x1="96" y1="98" x2="92" y2="115" stroke="#451a03" strokeWidth="2.4" />
        </g>

        {/* Sausage 2 (center-top) */}
        <g transform="rotate(8 160 96)">
          <path
            d="M 122 88 C 144 74 178 74 200 88 C 208 94 206 106 196 110 C 174 100 146 100 124 108 C 116 104 116 94 122 88 Z"
            fill="#b45309"
          />
          <line x1="142" y1="80" x2="138" y2="96" stroke="#451a03" strokeWidth="2.4" />
          <line x1="160" y1="78" x2="156" y2="95" stroke="#451a03" strokeWidth="2.4" />
          <line x1="178" y1="80" x2="174" y2="97" stroke="#451a03" strokeWidth="2.4" />
        </g>

        {/* Sausage 3 (right-front) */}
        <g transform="rotate(-10 232 122)">
          <path d="M 272 122 L 280 118 L 278 127 Z" fill="#9a3412" />
          <path
            d="M 194 114 C 216 100 250 100 272 114 C 280 120 278 132 268 136 C 246 126 218 126 196 134 C 188 130 188 120 194 114 Z"
            fill="#c2410c"
          />
          <line x1="214" y1="106" x2="210" y2="122" stroke="#451a03" strokeWidth="2.4" />
          <line x1="232" y1="104" x2="228" y2="121" stroke="#451a03" strokeWidth="2.4" />
          <line x1="250" y1="106" x2="246" y2="123" stroke="#451a03" strokeWidth="2.4" />
        </g>

        {/* Yellow mustard swirl */}
        <path
          d="M 134 144 C 134 134 152 132 156 140 C 162 136 174 140 170 148 C 166 154 136 154 134 144 Z"
          fill="#facc15"
        />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Fish and seafood (18 terms)
     ======================================================================== */

  fish: () => (
    <VocabSvgCanvas bg="#ecf6fd">
      {/* Rising water bubbles */}
      <g className="vv-anim-slide-up" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6">
        <circle cx="58" cy="72" r="5" />
        <circle cx="48" cy="54" r="3.5" />
        <circle cx="66" cy="42" r="2.5" />
      </g>

      {/* Swimming whole fish */}
      <g className="vv-box vv-anim-float" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Dorsal & ventral fins */}
        <path d="M 122 66 Q 152 40 184 66 Z" fill="#38bdf8" />
        <path d="M 132 126 Q 146 144 166 128 Z" fill="#38bdf8" />
        <path d="M 178 122 Q 190 138 202 120 Z" fill="#38bdf8" />
        {/* Forked tail fin */}
        <path d="M 216 96 L 256 66 Q 244 96 256 126 Z" fill="#0284c7" />

        {/* Streamlined silver-blue body */}
        <path
          d="M 56 96 C 78 60 156 56 220 96 C 156 136 78 132 56 96 Z"
          fill="#60a5fa"
        />
        {/* Pale silver belly */}
        <path
          d="M 62 100 C 92 126 158 128 214 98 C 160 112 96 112 62 100 Z"
          fill="#e0f2fe"
          stroke="none"
        />
        {/* Gill curve & eye */}
        <path d="M 98 76 Q 108 96 98 116" fill="none" />
        <circle cx="80" cy="90" r="5.5" fill="#ffffff" />
        <circle cx="79" cy="90" r="2.8" fill={INK} stroke="none" />
        {/* Pectoral fin */}
        <path d="M 108 102 Q 128 96 126 114 Q 112 114 108 102 Z" fill="#93c5fd" />
        {/* Scales */}
        <path
          d="M 134 84 A 7 7 0 0 1 134 98 M 148 78 A 7 7 0 0 1 148 92 M 148 94 A 7 7 0 0 1 148 108 M 164 84 A 7 7 0 0 1 164 98 M 180 88 A 7 7 0 0 1 180 102"
          fill="none"
          stroke="#1e40af"
          strokeWidth="1.7"
        />
      </g>
    </VocabSvgCanvas>
  ),

  seafood: () => (
    <VocabSvgCanvas bg="#eef7fc">
      {/* 2x2 Categorical Marine Food Grid */}
      <rect x="34" y="20" width="112" height="72" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.2" />
      <rect x="158" y="20" width="112" height="72" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.2" />
      <rect x="34" y="100" width="112" height="72" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.2" />
      <rect x="158" y="100" width="112" height="72" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.2" />

      {/* Tile 1: Fish */}
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 114 56 L 130 44 L 126 56 L 130 68 Z" fill="#0284c7" />
        <path d="M 54 56 C 68 38 100 38 116 56 C 100 74 68 74 54 56 Z" fill="#38bdf8" />
        <circle cx="68" cy="53" r="2.2" fill={INK} />
      </g>

      {/* Tile 2: Prawn */}
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 192 44 C 216 34 238 46 232 66 C 228 76 210 78 202 70 C 212 70 218 62 216 56 C 214 50 202 50 192 44 Z"
          fill="#fb923c"
        />
        <path d="M 198 68 L 190 76 M 204 71 L 198 80" stroke="#ea580c" />
      </g>

      {/* Tile 3: Mussel & Scallop */}
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 62 152 C 56 126 76 114 92 120 C 96 138 84 156 62 152 Z" fill="#1e3a8a" />
        <ellipse cx="78" cy="136" rx="7" ry="11" transform="rotate(24 78 136)" fill="#fb923c" />
        <path d="M 98 152 L 128 152 C 134 130 120 118 113 118 C 106 118 92 130 98 152 Z" fill="#fed7aa" />
      </g>

      {/* Tile 4: Crab */}
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="214" cy="140" rx="20" ry="13" fill="#ef4444" />
        <path d="M 196 132 Q 186 118 196 114 Q 202 120 198 126" fill="#ef4444" />
        <path d="M 232 132 Q 242 118 232 114 Q 226 120 230 126" fill="#ef4444" />
        <path d="M 194 140 L 182 144 M 196 146 L 186 154 M 234 140 L 246 144 M 232 146 L 242 154" />
      </g>

      {/* Central Ocean Wave Emblem */}
      <circle cx="152" cy="96" r="18" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
      <path d="M 140 96 Q 146 90 152 96 T 164 96" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  cod: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={206} cy={164} rx={68} ry={8} />

      {/* Atlantic cod fish: olive-greenish back, 3 dorsal fins, pale lateral line, chin barbel */}
      <g className="vv-box vv-anim-float" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* 3 characteristic rounded dorsal fins */}
        <path d="M 96 60 Q 108 42 122 58 Z" fill="#84a98c" />
        <path d="M 128 58 Q 146 42 164 60 Z" fill="#84a98c" />
        <path d="M 168 62 Q 182 48 196 66 Z" fill="#84a98c" />
        {/* 2 anal fins */}
        <path d="M 134 102 Q 148 116 164 100 Z" fill="#94a3b8" />
        <path d="M 170 98 Q 182 110 194 94 Z" fill="#94a3b8" />
        {/* Square-cut tail */}
        <polygon points="202,78 232,60 228,96" fill="#6b9080" />

        {/* Streamlined cod body */}
        <path
          d="M 40 80 C 62 52 142 50 206 78 C 146 108 66 108 40 80 Z"
          fill="#6b9080"
        />
        {/* White belly */}
        <path d="M 46 84 C 82 104 148 102 200 80 C 148 92 84 92 46 84 Z" fill="#f8fafc" stroke="none" />
        {/* Pale curved lateral line (signature of cod) */}
        <path d="M 76 72 C 110 66 150 76 198 78" fill="none" stroke="#fef9c3" strokeWidth="2.2" />
        {/* Signature chin barbel */}
        <path d="M 52 89 Q 50 98 44 100" fill="none" stroke={INK} strokeWidth="2.2" />
        {/* Speckled back & eye */}
        <circle cx="62" cy="75" r="4.2" fill="#ffffff" />
        <circle cx="61" cy="75" r="2" fill={INK} stroke="none" />
        {[94, 114, 136, 158].map((sx, i) => (
          <circle key={i} cx={sx} cy={68 + (i % 2) * 3} r="1.6" fill="#3f6212" stroke="none" />
        ))}
      </g>

      {/* Flaky pure-white cod fillet slice in foreground */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="206" cy="146" rx="66" ry="20" fill="#d9a06c" />
        <path
          d="M 154 138 C 160 118 206 114 246 128 C 254 132 252 146 238 148 C 204 152 162 150 154 138 Z"
          fill="#ffffff"
        />
        {/* Flake segments */}
        <path d="M 178 122 Q 186 134 176 146 M 202 120 Q 210 134 200 148 M 224 124 Q 230 136 222 148" fill="none" stroke="#cbd5e1" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  crab: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={162} rx={88} ry={9} />

      <g className="vv-box vv-anim-wave" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* 8 jointed walking legs */}
        {[1, -1].map((dir) => (
          <g key={dir} transform={dir === -1 ? 'translate(304 0) scale(-1 1)' : undefined}>
            <path d="M 104 102 L 70 92 L 52 110" fill="none" stroke="#dc2626" strokeWidth="5" />
            <path d="M 102 112 L 66 110 L 50 130" fill="none" stroke="#dc2626" strokeWidth="5" />
            <path d="M 106 122 L 72 126 L 60 146" fill="none" stroke="#dc2626" strokeWidth="4.5" />
            <path d="M 114 130 L 88 142 L 80 156" fill="none" stroke="#dc2626" strokeWidth="4" />
            <path d="M 104 102 L 70 92 L 52 110 M 102 112 L 66 110 L 50 130 M 106 122 L 72 126 L 60 146 M 114 130 L 88 142 L 80 156" fill="none" stroke={INK} strokeWidth="2.2" />
          </g>
        ))}

        {/* Two raised front pincer claws */}
        <path d="M 114 88 Q 92 72 96 54 M 190 88 Q 212 72 208 54" fill="none" stroke={INK} strokeWidth="11.4" />
        <path d="M 114 88 Q 92 72 96 54" fill="none" stroke="#ef4444" strokeWidth="6.8" />
        <path
          d="M 96 58 C 76 54 74 32 94 30 L 98 44 L 108 34 C 118 42 112 58 96 58 Z"
          fill="#ef4444"
        />
        <path d="M 190 88 Q 212 72 208 54" fill="none" stroke="#ef4444" strokeWidth="6.8" />
        <path
          d="M 208 58 C 228 54 230 32 210 30 L 206 44 L 196 34 C 186 42 192 58 208 58 Z"
          fill="#ef4444"
        />

        {/* Stalked eyes */}
        <line x1="138" y1="80" x2="136" y2="68" stroke={INK} strokeWidth="2.6" />
        <line x1="166" y1="80" x2="168" y2="68" stroke={INK} strokeWidth="2.6" />
        <circle cx="136" cy="66" r="4.5" fill={INK} />
        <circle cx="168" cy="66" r="4.5" fill={INK} />
        <circle cx="135" cy="65" r="1.5" fill="#ffffff" stroke="none" />
        <circle cx="167" cy="65" r="1.5" fill="#ffffff" stroke="none" />

        {/* Broad scalloped red-orange carapace */}
        <ellipse cx="152" cy="110" rx="52" ry="34" fill="#ef4444" />
        <path d="M 116 96 A 38 22 0 0 1 188 96" fill="none" stroke="#fca5a5" strokeWidth="3.2" opacity="0.7" />
        <path d="M 140 122 Q 152 128 164 122" fill="none" stroke="#991b1b" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  lobster: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={164} rx={94} ry={9} />

      <g transform="rotate(-28 152 98)" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Long sweeping antennae */}
        <path d="M 160 44 C 184 18 228 24 252 54" fill="none" stroke="#dc2626" strokeWidth="2" />
        <path d="M 144 44 C 120 18 76 24 52 54" fill="none" stroke="#dc2626" strokeWidth="2" />

        {/* Walking legs */}
        {[1, -1].map((d) => (
          <g key={d} transform={d === -1 ? 'translate(304 0) scale(-1 1)' : undefined}>
            <path d="M 136 78 L 112 72 L 104 82 M 136 90 L 110 88 L 102 98 M 138 102 L 114 104 L 108 114 M 140 114 L 120 118 L 114 128" fill="none" />
          </g>
        ))}

        {/* Huge heavy front claws */}
        <path d="M 138 66 C 116 58 108 42 114 28 M 166 66 C 188 58 196 42 190 28" fill="none" stroke={INK} strokeWidth="11.2" />
        <path d="M 138 66 C 116 58 108 42 114 28" fill="none" stroke="#dc2626" strokeWidth="6.8" />
        <path
          d="M 114 34 C 96 28 98 4 118 6 L 120 22 L 128 10 C 136 18 130 36 114 34 Z"
          fill="#dc2626"
        />
        <path d="M 166 66 C 188 58 196 42 190 28" fill="none" stroke="#dc2626" strokeWidth="6.8" />
        <path
          d="M 190 34 C 208 28 206 4 186 6 L 184 22 L 176 10 C 168 18 174 36 190 34 Z"
          fill="#dc2626"
        />

        {/* Fan tail (5 lobes) */}
        <ellipse cx="136" cy="158" rx="8" ry="13" transform="rotate(24 136 158)" fill="#b91c1c" />
        <ellipse cx="168" cy="158" rx="8" ry="13" transform="rotate(-24 168 158)" fill="#b91c1c" />
        <ellipse cx="144" cy="162" rx="8" ry="14" transform="rotate(10 144 162)" fill="#dc2626" />
        <ellipse cx="160" cy="162" rx="8" ry="14" transform="rotate(-10 160 162)" fill="#dc2626" />
        <ellipse cx="152" cy="164" rx="8" ry="14" fill="#ef4444" />

        {/* Segmented abdomen & carapace */}
        <rect x="140" y="134" width="24" height="14" rx="6" fill="#dc2626" />
        <rect x="138" y="121" width="28" height="15" rx="7" fill="#ef4444" />
        <rect x="136" y="107" width="32" height="16" rx="8" fill="#dc2626" />
        <rect x="135" y="93" width="34" height="16" rx="8" fill="#ef4444" />
        <path d="M 134 94 C 132 66 142 46 152 38 C 162 46 172 66 170 94 Z" fill="#dc2626" />
        <circle cx="145" cy="48" r="2.6" fill={INK} />
        <circle cx="159" cy="48" r="2.6" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  mackerel: () => (
    <VocabSvgCanvas bg="#eaf5fc">
      {/* Sleek torpedo mackerel with unmistakable wavy blue-navy dorsal tiger stripes & tail finlets */}
      <g className="vv-box vv-anim-float" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Dorsal & anal fins + characteristic mackerel finlets */}
        <polygon points="154,72 132,50 116,70" fill="#38bdf8" />
        <polygon points="104,76 92,62 84,78" fill="#38bdf8" />
        <polygon points="104,114 92,126 84,112" fill="#94a3b8" />
        {[74, 65, 56].map((fx, i) => (
          <g key={i}>
            <polygon points={`${fx},84 ${fx - 4},77 ${fx - 7},86`} fill="#0284c7" strokeWidth="1.4" />
            <polygon points={`${fx},106 ${fx - 4},113 ${fx - 7},104`} fill="#94a3b8" strokeWidth="1.4" />
          </g>
        ))}

        {/* Deeply forked sharp V-tail */}
        <polygon points="48,95 22,66 36,95 22,124" fill="#0369a1" />

        {/* Streamlined torpedo body facing right */}
        <path
          d="M 262 95 C 228 64 126 62 46 95 C 126 128 228 126 262 95 Z"
          fill="#0ea5e9"
        />
        {/* Metallic silver lower half */}
        <path
          d="M 258 96 C 218 124 126 124 50 96 C 126 102 214 102 258 96 Z"
          fill="#f1f5f9"
          stroke="none"
        />

        {/* Signature wavy tiger stripes on upper back */}
        <path
          d="M 206 76 Q 202 86 208 93 M 192 73 Q 186 84 194 93 M 178 71 Q 172 83 180 93 M 164 71 Q 158 83 166 93 M 150 71 Q 144 83 152 93 M 136 72 Q 130 84 138 93 M 122 74 Q 116 84 124 93 M 108 77 Q 104 86 110 93 M 94 80 Q 90 88 96 93"
          fill="none"
          stroke="#1e3a8a"
          strokeWidth="2.8"
        />

        {/* Gill & eye */}
        <path d="M 218 78 Q 210 95 218 112" fill="none" />
        <circle cx="236" cy="90" r="4.8" fill="#ffffff" />
        <circle cx="237" cy="90" r="2.3" fill={INK} stroke="none" />
      </g>
    </VocabSvgCanvas>
  ),

  mussel: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={162} rx={94} ry={9} />

      {/* Back closed deep blue-black mussel shell */}
      <g transform="rotate(-16 120 92)" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 62 110 C 64 68 114 48 164 62 C 180 68 182 92 162 112 C 134 132 76 126 62 110 Z"
          fill="#1e293b"
        />
        <path d="M 80 104 C 86 76 122 62 156 70" fill="none" stroke="#3b82f6" strokeWidth="2.2" opacity="0.65" />
        <path d="M 94 110 C 102 88 130 78 156 84" fill="none" stroke="#60a5fa" strokeWidth="1.8" opacity="0.55" />
      </g>

      {/* Foreground open mussel shell revealing plump orange mussel meat */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Upper open valve */}
        <path
          d="M 108 134 C 118 92 172 72 222 84 C 236 88 234 108 210 124 C 176 142 122 144 108 134 Z"
          fill="#1e3a8a"
        />
        {/* Lower open valve with pearly rim */}
        <path
          d="M 108 136 C 128 110 188 106 236 124 C 248 130 242 150 214 158 C 174 166 118 154 108 136 Z"
          fill="#0f172a"
        />
        <path
          d="M 118 136 C 136 116 186 114 228 128 C 236 132 230 146 208 152 C 174 158 126 148 118 136 Z"
          fill="#dbeafe"
          stroke="none"
        />
        {/* Plump orange-amber mussel meat */}
        <path
          d="M 142 134 C 146 118 182 116 204 128 C 214 134 208 148 188 150 C 164 152 140 146 142 134 Z"
          fill="#f97316"
        />
        <path d="M 156 128 Q 176 124 192 132" fill="none" stroke="#fed7aa" strokeWidth="2.4" />
        {/* Parsley leaf */}
        <circle cx="172" cy="136" r="5" fill="#22c55e" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  octopus: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <g className="vv-box vv-anim-float" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* 8 curling tentacles with suction cups */}
        <path
          d="M 130 96 C 102 104 68 96 54 116 C 46 128 60 140 72 130 M 136 102 C 106 118 82 132 76 150 C 72 160 88 164 94 152 M 144 106 C 126 128 114 148 118 162 C 122 170 136 166 136 154 M 150 106 C 146 130 146 150 154 162 M 174 96 C 202 104 236 96 250 116 C 258 128 244 140 232 130 M 168 102 C 198 118 222 132 228 150 C 232 160 216 164 210 152 M 160 106 C 178 128 190 148 186 162 C 182 170 168 166 168 154 M 156 106 C 162 128 162 146 158 158"
          fill="none"
          stroke={INK}
          strokeWidth="14.5"
        />
        <path d="M 130 96 C 102 104 68 96 54 116 C 46 128 60 140 72 130" fill="none" stroke="#e11d48" strokeWidth="10" />
        <path d="M 136 102 C 106 118 82 132 76 150 C 72 160 88 164 94 152" fill="none" stroke="#f43f5e" strokeWidth="10" />
        <path d="M 144 106 C 126 128 114 148 118 162 C 122 170 136 166 136 154" fill="none" stroke="#fb7185" strokeWidth="9.5" />
        <path d="M 150 106 C 146 130 146 150 154 162" fill="none" stroke="#e11d48" strokeWidth="9.5" />

        <path d="M 174 96 C 202 104 236 96 250 116 C 258 128 244 140 232 130" fill="none" stroke="#e11d48" strokeWidth="10" />
        <path d="M 168 102 C 198 118 222 132 228 150 C 232 160 216 164 210 152" fill="none" stroke="#f43f5e" strokeWidth="10" />
        <path d="M 160 106 C 178 128 190 148 186 162 C 182 170 168 166 168 154" fill="none" stroke="#fb7185" strokeWidth="9.5" />
        <path d="M 156 106 C 162 128 162 146 158 158" fill="none" stroke="#f43f5e" strokeWidth="8.5" />

        {/* Suction cup dots */}
        {[
          [78, 108],
          [94, 106],
          [96, 134],
          [110, 122],
          [226, 108],
          [210, 106],
          [208, 134],
          [194, 122],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="3" fill="#ffe4e6" stroke={INK} strokeWidth="1.3" />
        ))}

        {/* Bulbous rounded octopus head/mantle */}
        <path
          d="M 118 76 C 114 40 134 26 152 26 C 170 26 190 40 186 76 C 184 94 172 104 152 104 C 132 104 120 94 118 76 Z"
          fill="#f43f5e"
        />
        <path d="M 132 42 A 22 22 0 0 1 164 36" fill="none" stroke="#fda4af" strokeWidth="3.5" />

        {/* Expressive eyes */}
        <circle cx="138" cy="82" r="6" fill="#ffffff" />
        <circle cx="166" cy="82" r="6" fill="#ffffff" />
        <circle cx="138" cy="82" r="2.8" fill={INK} stroke="none" />
        <circle cx="166" cy="82" r="2.8" fill={INK} stroke="none" />
      </g>
    </VocabSvgCanvas>
  ),

  oyster: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={148} cy={162} rx={96} ry={10} />

      {/* Crushed ice crystals under oyster */}
      <polygon points="56,144 82,126 112,146 84,158" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.8" />
      <polygon points="184,146 214,128 242,148 210,160" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.8" />

      {/* Rough craggy rock-gray oyster on the half shell */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 68 118 L 78 96 L 96 86 L 118 74 L 146 76 L 172 70 L 198 82 L 214 100 L 220 120 L 204 140 L 178 150 L 148 156 L 114 150 L 86 140 Z"
          fill="#94a3b8"
        />
        {/* Pearlescent white nacreous interior */}
        <path
          d="M 84 118 C 88 94 124 84 166 86 C 194 88 206 106 198 126 C 188 144 142 148 106 138 C 90 132 82 126 84 118 Z"
          fill="#f8fafc"
        />
        {/* Plump glossy cream-gray oyster meat */}
        <path
          d="M 106 118 C 110 100 142 96 168 102 C 184 106 186 122 172 130 C 154 138 118 136 106 118 Z"
          fill="#e2e8f0"
        />
        <path d="M 118 110 Q 142 104 162 110" fill="none" stroke="#ffffff" strokeWidth="3" />
      </g>

      {/* Lemon wedge squeezing a fresh drop */}
      <g transform="rotate(-24 226 60)" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 198 60 A 28 28 0 0 0 254 60 Z" fill="#facc15" />
        <path d="M 204 60 A 22 22 0 0 0 248 60 Z" fill="#fef08a" stroke="none" />
        <line x1="226" y1="60" x2="212" y2="76" stroke="#eab308" strokeWidth="1.6" />
        <line x1="226" y1="60" x2="226" y2="82" stroke="#eab308" strokeWidth="1.6" />
        <line x1="226" y1="60" x2="240" y2="76" stroke="#eab308" strokeWidth="1.6" />
      </g>
      <path
        d="M 198 76 Q 202 84 198 88 A 4 4 0 1 1 194 84 Z"
        fill="#fde047"
        stroke="#ca8a04"
        strokeWidth="1.6"
        className="vv-anim-drip"
      />
    </VocabSvgCanvas>
  ),

  prawn: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={164} rx={86} ry={8} />

      {/* Large whole head-on king/tiger prawn */}
      <g className="vv-box vv-anim-float" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Long sweeping antennae */}
        <path d="M 88 76 C 50 56 36 96 68 128" fill="none" stroke="#ea580c" strokeWidth="2" />
        <path d="M 92 70 C 44 36 122 24 198 40" fill="none" stroke="#ea580c" strokeWidth="1.8" />

        {/* Walking legs & swimmerets */}
        <path
          d="M 116 98 L 98 122 L 88 120 M 128 98 L 114 124 L 104 124 M 142 96 L 132 122 L 122 124 M 166 96 L 160 114 M 180 100 L 174 118 M 192 108 L 184 124"
          fill="none"
          stroke="#ea580c"
          strokeWidth="2.4"
        />

        {/* Tail fan */}
        <path d="M 204 134 L 234 128 L 224 146 L 208 156 L 194 144 Z" fill="#ea580c" />

        {/* Segmented curved body + big head carapace with serrated rostrum */}
        <path
          d="M 64 76 L 94 72 C 106 58 128 54 148 56 C 194 60 226 88 214 126 C 210 138 198 144 190 138 C 198 118 184 96 150 94 C 130 94 112 98 98 92 L 86 84 Z"
          fill="#fb923c"
        />
        {/* Tiger stripes & shell segment arcs */}
        <path
          d="M 148 56 Q 152 76 146 94 M 168 60 Q 168 78 160 95 M 188 68 Q 182 86 174 100 M 204 82 Q 194 98 186 108 M 212 102 Q 200 112 192 120"
          fill="none"
          stroke="#c2410c"
          strokeWidth="3"
        />
        {/* Bead eye */}
        <circle cx="96" cy="76" r="4.5" fill={INK} />
        <circle cx="95" cy="75" r="1.5" fill="#ffffff" stroke="none" />
      </g>
    </VocabSvgCanvas>
  ),

  salmon: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />

      {/* Slate serving board */}
      <rect x="44" y="114" width="216" height="44" rx="10" fill="#334155" stroke={INK} strokeWidth="2.4" />

      {/* Thick vibrant coral-orange salmon fillet with white chevron striations & silver skin */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Silver-blue scaly skin base */}
        <path
          d="M 72 122 L 228 112 L 234 128 L 76 138 Z"
          fill="#64748b"
        />
        {/* Side face */}
        <path
          d="M 72 96 L 224 84 L 228 114 L 72 124 Z"
          fill="#f43f5e"
        />
        {/* Top angled salmon fillet block */}
        <path
          d="M 72 96 C 84 66 134 58 214 66 L 224 84 L 72 96 Z"
          fill="#fb7185"
        />
        {/* Signature white chevron fat striations */}
        <path
          d="M 96 74 L 108 92 L 102 120 M 120 70 L 132 90 L 126 118 M 144 67 L 156 88 L 150 117 M 168 66 L 180 86 L 174 115 M 192 67 L 204 85 L 198 114"
          fill="none"
          stroke="#ffe4e6"
          strokeWidth="2.6"
        />
      </g>

      {/* Dill sprig & lemon slice */}
      <circle cx="236" cy="136" r="14" fill="#fde047" stroke={INK} strokeWidth="2" />
      <circle cx="236" cy="136" r="10" fill="#fef9c3" stroke="#eab308" strokeWidth="1.4" />
      <path d="M 92 64 Q 116 52 140 58" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 104 58 L 98 50 M 114 56 L 112 46 M 126 56 L 128 48" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  sardines: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={162} rx={102} ry={10} />

      {/* Classic rectangular pull-back tin of sardines */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer tin body */}
        <rect x="64" y="54" width="188" height="100" rx="18" fill="#cbd5e1" />
        <rect x="72" y="62" width="172" height="84" rx="12" fill="#f59e0b" />

        {/* Four sleek little silver sardines packed snugly side-by-side in olive oil */}
        {[74, 92, 110, 128].map((sy, idx) => (
          <g key={idx}>
            <polygon points={`224,${sy} 238,${sy - 6} 235,${sy} 238,${sy + 6}`} fill="#64748b" strokeWidth="1.6" />
            <path
              d={`M 98 ${sy} C 118 ${sy - 9} 188 ${sy - 9} 224 ${sy} C 188 ${sy + 9} 118 ${sy + 9} 98 ${sy} Z`}
              fill={idx % 2 === 0 ? '#e2e8f0' : '#cbd5e1'}
              strokeWidth="1.8"
            />
            <path d={`M 106 ${sy - 2} L 212 ${sy - 2}`} stroke="#3b82f6" strokeWidth="1.6" opacity="0.55" />
            <circle cx="110" cy={sy - 1} r="1.8" fill={INK} stroke="none" />
          </g>
        ))}

        {/* Rolled-back metal lid scroll on the left + pull ring */}
        <rect x="52" y="50" width="32" height="108" rx="14" fill="#94a3b8" />
        <ellipse cx="68" cy="56" rx="12" ry="5" fill="#e2e8f0" />
        <circle cx="40" cy="104" r="10" fill="none" stroke="#64748b" strokeWidth="3.2" />
      </g>
    </VocabSvgCanvas>
  ),

  scallops: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={182} cy={160} rx={82} ry={9} />

      {/* Back-left open fluted scallop shell with white scallop + coral roe */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 76 122 L 106 122 L 128 74 C 110 56 72 56 54 74 Z" fill="#fed7aa" />
        <line x1="91" y1="122" x2="72" y2="68" stroke="#ea580c" strokeWidth="1.4" />
        <line x1="91" y1="122" x2="91" y2="62" stroke="#ea580c" strokeWidth="1.4" />
        <line x1="91" y1="122" x2="110" y2="68" stroke="#ea580c" strokeWidth="1.4" />
        {/* Coral roe + round white scallop muscle inside shell */}
        <path d="M 88 90 C 106 86 114 102 100 110 C 90 114 82 108 88 90 Z" fill="#f97316" />
        <circle cx="86" cy="98" r="13" fill="#ffffff" />
      </g>

      {/* Foreground plate with 3 plump cylindrical golden-seared sea scallops */}
      <ellipse cx="186" cy="136" rx="84" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {[
        { cx: 148, cy: 126 },
        { cx: 188, cy: 134 },
        { cx: 224, cy: 124 },
      ].map((sc, idx) => (
        <g key={idx} stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d={`M ${sc.cx - 17} ${sc.cy - 10} L ${sc.cx - 17} ${sc.cy + 8} A 17 8 0 0 0 ${sc.cx + 17} ${sc.cy + 8} L ${sc.cx + 17} ${sc.cy - 10} Z`}
            fill="#fffbeb"
          />
          <ellipse cx={sc.cx} cy={sc.cy - 10} rx="17" ry="8" fill="#d97706" />
          <line x1={sc.cx - 9} y1={sc.cy - 13} x2={sc.cx + 7} y2={sc.cy - 7} stroke="#78350f" strokeWidth="2" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'seafood platter': () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />

      {/* Grand silver pedestal platter heaped with crushed ice & assorted seafood */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Pedestal base */}
        <path d="M 118 164 L 186 164 L 170 144 L 134 144 Z" fill="#94a3b8" />
        {/* Wide silver tray */}
        <ellipse cx="152" cy="126" rx="112" ry="28" fill="#cbd5e1" strokeWidth="2.4" />
        {/* Faceted pale-blue crushed ice mound */}
        <polygon
          points="56,124 84,96 118,86 156,82 196,88 228,100 248,124 212,138 152,144 92,138"
          fill="#dbeafe"
          stroke="#60a5fa"
          strokeWidth="1.8"
        />

        {/* Red lobster claw & tail centerpiece */}
        <path d="M 136 92 C 132 62 152 42 172 46 L 166 64 L 180 56 C 186 70 170 92 136 92 Z" fill="#ef4444" />
        {/* Mussels */}
        <path d="M 88 106 C 84 82 108 72 122 86 C 122 102 104 114 88 106 Z" fill="#1e3a8a" />
        <circle cx="104" cy="94" r="6" fill="#fb923c" />
        {/* Oysters */}
        <ellipse cx="136" cy="122" rx="18" ry="10" fill="#f8fafc" />
        <ellipse cx="136" cy="122" rx="10" ry="5.5" fill="#cbd5e1" />
        <ellipse cx="176" cy="122" rx="18" ry="10" fill="#f8fafc" />
        <ellipse cx="176" cy="122" rx="10" ry="5.5" fill="#cbd5e1" />
        {/* Draped cocktail shrimp */}
        <path d="M 68 118 C 56 120 56 138 72 138 C 78 138 80 130 74 128 M 234 118 C 246 120 246 138 230 138 C 224 138 222 130 228 128" fill="none" stroke={INK} strokeWidth="11" />
        <path d="M 68 118 C 56 120 56 138 72 138 C 78 138 80 130 74 128" fill="none" stroke="#fb7185" strokeWidth="6.8" />
        <path d="M 234 118 C 246 120 246 138 230 138 C 224 138 222 130 228 128" fill="none" stroke="#fb7185" strokeWidth="6.8" />
        {/* Lemon wedges */}
        <path d="M 192 96 A 16 16 0 0 0 222 104 Z" fill="#facc15" />
      </g>
      <StarFourPoint cx={82} cy={62} r={7} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  shell: () => (
    <VocabSvgCanvas bg="#fdf8ee">
      {/* Sandy shore curve */}
      <GroundShadow cx={152} cy={156} rx={104} ry={12} opacity={0.08} />
      <ellipse cx="152" cy="152" rx="118" ry="20" fill="#f3e5c8" />

      {/* Large classic fluted seashell centerpiece */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Hinge wings */}
        <polygon points="104,136 156,136 168,148 92,148" fill="#fdba74" />
        {/* Scalloped fan body */}
        <path
          d="M 96 138 L 72 90 C 78 62 104 44 130 44 C 156 44 182 62 188 90 L 164 138 Z"
          fill="#fed7aa"
        />
        {/* Radial fluted ridges */}
        {[-28, -14, 0, 14, 28].map((dx, i) => (
          <line key={i} x1="130" y1="138" x2={130 + dx * 1.7} y2={50 + Math.abs(dx) * 0.55} stroke="#ea580c" strokeWidth="1.8" />
        ))}
      </g>

      {/* Smaller spiral conch shell on the right */}
      <g transform="rotate(24 222 124)" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 222 92 L 240 138 L 222 152 L 204 138 Z" fill="#fde68a" />
        <path d="M 214 108 L 230 112 M 210 120 L 234 126 M 208 134 L 234 138" stroke="#d97706" strokeWidth="1.8" />
      </g>

      <StarFourPoint cx={74} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  shrimp: () => (
    <VocabSvgCanvas bg="#eef7fc">
      <GroundShadow cx={152} cy={162} rx={82} ry={9} />

      {/* Chilled cocktail dish with red dipping sauce */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 126 158 L 178 158 L 160 134 L 144 134 Z" fill="#e2e8f0" />
        <path d="M 92 96 C 96 130 124 138 152 138 C 180 138 208 130 212 96 Z" fill="#f8fafc" />
        <ellipse cx="152" cy="96" rx="60" ry="16" fill="#ffffff" />
        <ellipse cx="152" cy="98" rx="46" ry="10" fill="#dc2626" />

        {/* Three small peeled pink C-curled cocktail shrimp */}
        {[
          { cx: 88, cy: 88, flip: 1 },
          { cx: 152, cy: 70, flip: 1 },
          { cx: 216, cy: 88, flip: -1 },
        ].map((sh, i) => (
          <g key={i} transform={`translate(${sh.cx} ${sh.cy}) scale(${sh.flip} 1)`}>
            {/* Red tail fan */}
            <polygon points="8,16 20,12 18,24 6,24" fill="#ef4444" strokeWidth="1.8" />
            {/* Tightly curled C-body (headless peeled shrimp) */}
            <path
              d="M -6 -14 C -24 -12 -26 16 -4 20 C 6 22 12 18 10 12 C 2 12 -8 8 -8 -2 C -8 -8 -2 -8 4 -6 C 10 -4 12 -12 -6 -14 Z"
              fill="#fda4af"
            />
            <path d="M -18 -4 L -8 -2 M -18 6 L -8 4 M -10 16 L -4 10" stroke="#fb7185" strokeWidth="2" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  squid: () => (
    <VocabSvgCanvas bg="#eef7fc">
      {/* Sleek diagonal spear squid (yari-ika) with triangular apex fins + sliced squid rings */}
      <g className="vv-box vv-anim-float" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Trailing 8 short arms + 2 longer feeding tentacles */}
        <path d="M 104 114 C 82 128 58 148 44 146 M 112 122 C 94 142 74 162 60 164" fill="none" stroke="#f9a8d4" strokeWidth="4.5" />
        <path
          d="M 102 108 Q 76 118 64 128 M 106 114 Q 82 128 70 140 M 112 120 Q 92 138 82 148 M 118 124 Q 102 142 96 152"
          fill="none"
          stroke="#fbcfe8"
          strokeWidth="5"
        />
        <path
          d="M 102 108 Q 76 118 64 128 M 106 114 Q 82 128 70 140 M 112 120 Q 92 138 82 148 M 118 124 Q 102 142 96 152"
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
        />

        {/* Arrow/diamond tail fins at apex */}
        <polygon points="222,32 174,38 198,66 226,80" fill="#f472b6" />

        {/* Conical torpedo mantle + head collar */}
        <path
          d="M 222 32 L 134 114 L 114 94 Z"
          fill="#fce7f3"
        />
        <path d="M 114 94 L 98 106 L 118 126 L 134 114 Z" fill="#fbcfe8" />
        <circle cx="108" cy="106" r="4" fill="#ffffff" />
        <circle cx="108" cy="106" r="2" fill={INK} stroke="none" />
        <circle cx="118" cy="116" r="4" fill="#ffffff" />
        <circle cx="118" cy="116" r="2" fill={INK} stroke="none" />
      </g>

      {/* Two tender white calamari squid rings at bottom-right */}
      <g stroke={INK} strokeWidth="2.2">
        <ellipse cx="208" cy="142" rx="22" ry="12" fill="#ffffff" />
        <ellipse cx="208" cy="142" rx="11" ry="5" fill="#eef7fc" />
        <ellipse cx="242" cy="150" rx="22" ry="12" fill="#ffffff" />
        <ellipse cx="242" cy="150" rx="11" ry="5" fill="#eef7fc" />
      </g>
    </VocabSvgCanvas>
  ),

  sushi: () => (
    <VocabSvgCanvas bg="#fdf8f2">
      <GroundShadow cx={152} cy={164} rx={108} ry={10} />

      {/* Wooden geta sushi board */}
      <rect x="64" y="140" width="24" height="18" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="216" y="140" width="24" height="18" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="42" y="116" width="220" height="26" rx="6" fill="#d9a06c" stroke={INK} strokeWidth="2.4" />

      {/* Salmon nigiri */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="62" y="96" width="54" height="22" rx="10" fill="#ffffff" />
        <path d="M 56 98 C 60 80 118 80 122 98 C 106 104 72 104 56 98 Z" fill="#fb923c" />
        <path d="M 72 86 L 80 100 M 88 85 L 96 100 M 104 86 L 110 99" stroke="#ffedd5" strokeWidth="2" />
      </g>

      {/* Tuna nigiri */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="128" y="96" width="54" height="22" rx="10" fill="#ffffff" />
        <path d="M 122 98 C 126 80 184 80 188 98 C 172 104 138 104 122 98 Z" fill="#dc2626" />
        <rect x="148" y="83" width="12" height="35" fill="#14532d" />
      </g>

      {/* Nori maki roll cylinder */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 198 84 L 198 116 A 20 8 0 0 0 238 116 L 238 84 Z" fill="#14532d" />
        <ellipse cx="218" cy="84" rx="20" ry="8" fill="#ffffff" />
        <ellipse cx="218" cy="84" rx="8" ry="3.5" fill="#ef4444" stroke="none" />
        <circle cx="211" cy="84" r="2.5" fill="#22c55e" stroke="none" />
      </g>

      {/* Wasabi dab & chopsticks */}
      <path d="M 244 114 Q 250 102 256 114 Z" fill="#4ade80" stroke={INK} strokeWidth="1.8" />
      <line x1="74" y1="54" x2="236" y2="38" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="74" y1="62" x2="236" y2="52" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Dairy and eggs (15 terms)
     ======================================================================== */

  dairy: () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={152} cy={164} rx={106} ry={10} />

      {/* Tall glass milk bottle (back-left) */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 80 34 L 108 34 L 108 46 L 120 74 L 120 150 A 8 8 0 0 1 112 158 L 76 158 A 8 8 0 0 1 68 150 L 68 74 L 80 46 Z"
          fill="#e0f2fe"
        />
        <rect x="71" y="78" width="46" height="77" rx="5" fill="#ffffff" stroke="none" />
        <rect x="76" y="28" width="36" height="8" rx="4" fill="#2563eb" />
      </g>

      {/* Yogurt pot (back-right) */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="178,90 232,90 224,154 186,154" fill="#ffffff" />
        <rect x="174" y="84" width="62" height="8" rx="4" fill="#60a5fa" />
        <rect x="184" y="108" width="42" height="22" rx="4" fill="#dbeafe" stroke="none" />
      </g>

      {/* Swiss cheese wedge (front-left) */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="88,130 156,114 156,144" fill="#fef08a" />
        <polygon points="88,130 156,144 156,164 88,150" fill="#facc15" />
        <circle cx="136" cy="148" r="5" fill="#eab308" strokeWidth="1.6" />
        <circle cx="114" cy="144" r="3.5" fill="#eab308" strokeWidth="1.6" />
      </g>

      {/* Butter block on dish (front-right) */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="212" cy="158" rx="42" ry="9" fill="#ffffff" />
        <rect x="188" y="134" width="48" height="22" rx="3" fill="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  butter: () => (
    <VocabSvgCanvas bg="#fefcf3">
      <GroundShadow cx={152} cy={160} rx={104} ry={10} />

      {/* White porcelain butter dish */}
      <ellipse cx="152" cy="136" rx="108" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="134" rx="86" ry="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Rectangular golden-yellow block of butter */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Top face */}
        <polygon points="78,92 164,78 192,92 106,106" fill="#fef08a" />
        {/* Front-left face */}
        <polygon points="78,92 106,106 106,136 78,122" fill="#facc15" />
        {/* Right side face */}
        <polygon points="106,106 192,92 192,122 106,136" fill="#fde047" />

        {/* Two sliced square pats of butter */}
        <polygon points="198,96 208,94 208,124 198,126" fill="#fde047" />
        <polygon points="184,88 194,86 208,94 198,96" fill="#fef08a" />
        <polygon points="214,102 224,100 224,130 214,132" fill="#facc15" />

        {/* Butter knife resting across dish rim */}
        <path d="M 140 148 L 214 138 C 224 136 226 144 214 146 L 142 154 Z" fill="#cbd5e1" />
        <rect x="108" y="148" width="36" height="8" rx="4" transform="rotate(-7 126 152)" fill="#d97706" />
      </g>
    </VocabSvgCanvas>
  ),

  cheese: () => (
    <VocabSvgCanvas bg="#fefcf3">
      <GroundShadow cx={152} cy={160} rx={98} ry={10} />

      {/* Iconic triangular wedge of yellow Swiss/Emmental cheese with holes */}
      <g stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Top sloping triangle face */}
        <path
          d="M 62 104 L 194 56 C 224 68 240 88 242 108 L 62 104 Z"
          fill="#fef08a"
        />
        {/* Front vertical rectangle/wedge face */}
        <polygon points="62,104 242,108 242,150 62,142" fill="#facc15" />

        {/* Characteristic cheese holes */}
        <circle cx="136" cy="126" r="11" fill="#eab308" strokeWidth="2" />
        <circle cx="192" cy="128" r="8.5" fill="#eab308" strokeWidth="2" />
        <circle cx="96" cy="122" r="6.5" fill="#eab308" strokeWidth="2" />
        <ellipse cx="178" cy="86" rx="11" ry="6" fill="#eab308" strokeWidth="2" />
        <ellipse cx="134" cy="92" rx="7" ry="4" fill="#eab308" strokeWidth="1.8" />
        {/* Edge bite notch */}
        <path d="M 214 107 A 8 8 0 0 1 230 108" fill="#eab308" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'cottage cheese': () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={152} cy={162} rx={86} ry={10} />

      {/* Wide ceramic bowl filled with mounded lumpy white curds */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Lumpy curd mounds rising above bowl rim */}
        {[
          [104, 96, 16],
          [128, 86, 18],
          [154, 82, 20],
          [180, 88, 17],
          [200, 98, 15],
          [118, 102, 15],
          [144, 98, 17],
          [170, 100, 16],
          [190, 104, 14],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? '#ffffff' : '#f8fafc'} stroke="#cbd5e1" strokeWidth="1.8" />
        ))}
        {/* Smaller distinct curd bumps + green chive flecks */}
        {[
          [116, 92],
          [136, 82],
          [158, 76],
          [176, 84],
          [148, 92],
          [166, 94],
          [128, 98],
          [186, 96],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        ))}
        <line x1="142" y1="80" x2="148" y2="83" stroke="#16a34a" strokeWidth="2.4" />
        <line x1="164" y1="86" x2="170" y2="84" stroke="#16a34a" strokeWidth="2.4" />
        <line x1="128" y1="90" x2="133" y2="94" stroke="#16a34a" strokeWidth="2.4" />

        {/* Spoon scooping curds */}
        <path d="M 192 84 L 252 54" stroke="#94a3b8" strokeWidth="4.5" />
        <ellipse cx="186" cy="88" rx="16" ry="8" transform="rotate(-24 186 88)" fill="#cbd5e1" />

        {/* Bowl front */}
        <path d="M 78 104 C 82 146 114 158 152 158 C 190 158 222 146 226 104 Z" fill="#3b82f6" />
        <path d="M 78 104 L 226 104" stroke="#eff6ff" strokeWidth="5" />
        <path d="M 78 104 C 82 146 114 158 152 158 C 190 158 222 146 226 104 Z" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'cream (dairy)': () => (
    <VocabSvgCanvas bg="#fefcf5">
      <GroundShadow cx={182} cy={162} rx={76} ry={9} />

      {/* Tilted porcelain creamer pitcher pouring rich dairy cream */}
      <g transform="rotate(26 98 64)" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 66 48 C 50 48 50 78 68 78" fill="none" strokeWidth="4" />
        <path
          d="M 68 40 L 126 34 L 118 86 A 14 14 0 0 1 104 98 L 80 98 A 14 14 0 0 1 66 84 Z"
          fill="#ffffff"
        />
        <path d="M 72 56 L 120 52" stroke="#93c5fd" strokeWidth="3" />
      </g>

      {/* Velvety cream stream + falling droplet */}
      <path
        d="M 132 72 C 152 78 156 98 158 118"
        fill="none"
        stroke={INK}
        strokeWidth="13.5"
        strokeLinecap="round"
      />
      <path
        d="M 132 72 C 152 78 156 98 158 118"
        fill="none"
        stroke="#fffbeb"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M 132 72 C 152 78 156 98 158 118"
        fill="none"
        stroke="#fde68a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="158" cy="96" r="4.5" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" className="vv-anim-drip" />

      {/* Bowl of soft peaked whipped dairy cream + strawberry */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 132 124 C 132 106 154 98 168 104 C 176 90 200 92 204 108 C 218 106 232 114 228 126 Z"
          fill="#fffbeb"
        />
        <path d="M 124 124 C 128 152 152 160 180 160 C 208 160 232 152 236 124 Z" fill="#e2e8f0" />
        {/* Red strawberry */}
        <path d="M 206 118 C 216 112 224 122 214 130 C 204 128 200 122 206 118 Z" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  margarine: () => (
    <VocabSvgCanvas bg="#fefcf3">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />

      {/* Tilted snap-on tub lid behind */}
      <ellipse cx="98" cy="88" rx="46" ry="18" transform="rotate(-24 98 88)" fill="#fde047" stroke={INK} strokeWidth="2.2" />

      {/* Rounded spreadable plastic tub of margarine + sunflower plant-oil emblem */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 90 96 L 102 150 A 56 14 0 0 0 210 150 L 222 96 Z" fill="#fef9c3" />
        {/* Rim & soft swirled yellow spread inside */}
        <ellipse cx="156" cy="96" rx="68" ry="20" fill="#ffffff" />
        <ellipse cx="156" cy="96" rx="58" ry="15" fill="#fde047" />
        <path d="M 122 96 Q 152 86 184 98 Q 162 106 138 98" fill="none" stroke="#eab308" strokeWidth="2.2" />

        {/* Sunflower / leaf plant-oil emblem on front of tub */}
        <circle cx="156" cy="130" r="13" fill="#facc15" stroke="#ca8a04" strokeWidth="1.8" />
        <circle cx="156" cy="130" r="5.5" fill="#78350f" stroke="none" />
        <path d="M 136 136 Q 142 126 148 134 Z" fill="#22c55e" strokeWidth="1.5" />
        <path d="M 176 136 Q 170 126 164 134 Z" fill="#22c55e" strokeWidth="1.5" />

        {/* Spreader knife scooping soft margarine */}
        <path d="M 176 92 L 246 58 L 252 66 L 182 100 Z" fill="#cbd5e1" />
      </g>
    </VocabSvgCanvas>
  ),

  milk: () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={152} cy={166} rx={86} ry={9} />

      {/* Tall clear glass milk bottle */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 102 28 L 134 28 L 134 44 L 150 76 L 150 152 A 10 10 0 0 1 140 162 L 96 162 A 10 10 0 0 1 86 152 L 86 76 L 102 44 Z"
          fill="#dbeafe"
        />
        {/* Pure white milk inside bottle */}
        <rect x="90" y="76" width="56" height="82" rx="6" fill="#ffffff" stroke="none" />
        <ellipse cx="118" cy="76" rx="28" ry="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Blue bottle cap & neck band */}
        <rect x="98" y="22" width="40" height="9" rx="4.5" fill="#2563eb" />
        <rect x="86" y="104" width="64" height="22" fill="#eff6ff" stroke="none" />
        <circle cx="110" cy="115" r="5" fill="#1e293b" stroke="none" />
        <circle cx="124" cy="112" r="3.5" fill="#1e293b" stroke="none" />
      </g>

      {/* Drinking glass of white milk beside it */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="170,92 222,92 214,162 178,162" fill="#dbeafe" />
        <polygon points="174,110 218,110 212,159 180,159" fill="#ffffff" stroke="none" />
        <ellipse cx="196" cy="110" rx="22" ry="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="178" y1="100" x2="182" y2="150" stroke="#ffffff" strokeWidth="2.5" opacity="0.8" />
      </g>
    </VocabSvgCanvas>
  ),

  yogurt: () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={152} cy={164} rx={74} ry={9} />

      {/* Single-serve flared yogurt cup with peeled foil lid, smooth swirl & berries */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Peeled-back silver foil lid */}
        <path d="M 96 76 C 72 62 66 38 88 34 C 106 32 114 58 118 74" fill="#cbd5e1" />

        {/* Flared pot body */}
        <polygon points="94,76 210,76 194,158 110,158" fill="#ffffff" />
        <polygon points="99,106 205,106 200,136 104,136" fill="#fce7f3" stroke="none" />

        {/* Rim + smooth creamy yogurt peak */}
        <rect x="88" y="70" width="128" height="9" rx="4.5" fill="#f472b6" />
        <path
          d="M 106 70 C 118 52 146 58 154 46 C 162 58 186 54 198 70 Z"
          fill="#ffffff"
        />

        {/* Fresh blueberries & raspberry on top */}
        <circle cx="136" cy="64" r="6.5" fill="#312e81" />
        <circle cx="148" cy="66" r="6" fill="#4338ca" />
        <circle cx="168" cy="63" r="7.5" fill="#e11d48" />

        {/* Spoon dipped in */}
        <path d="M 176 64 L 222 30" stroke="#94a3b8" strokeWidth="4.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'egg / eggs (plural)': () => (
    <VocabSvgCanvas bg="#fefcf5">
      <GroundShadow cx={152} cy={162} rx={94} ry={10} />

      {/* Molded pulp carton cradle at back */}
      <path
        d="M 56 124 L 68 98 L 204 98 L 216 124 L 206 146 L 66 146 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Three whole smooth uncooked eggs (two brown, one white) */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Egg 1 (left brown egg) */}
        <path
          d="M 102 52 C 122 52 134 80 134 104 C 134 124 120 136 102 136 C 84 136 70 124 70 104 C 70 80 82 52 102 52 Z"
          fill="#e6b88a"
        />
        <path d="M 86 78 A 18 26 0 0 1 98 62" fill="none" stroke="#fff7ed" strokeWidth="3" opacity="0.7" />

        {/* Egg 2 (back-right white egg) */}
        <path
          d="M 168 48 C 188 48 200 76 200 100 C 200 120 186 132 168 132 C 150 132 136 120 136 100 C 136 76 148 48 168 48 Z"
          fill="#ffffff"
        />

        {/* Egg 3 (foreground brown egg) */}
        <path
          d="M 212 72 C 232 72 244 100 244 124 C 244 144 230 156 212 156 C 194 156 180 144 180 124 C 180 100 192 72 212 72 Z"
          fill="#dfa378"
        />
        <path d="M 196 98 A 18 26 0 0 1 208 82" fill="none" stroke="#fff7ed" strokeWidth="3" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'egg white': () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={152} cy={164} rx={78} ry={9} />

      {/* Cracked egg shell halves at top keeping the golden yolk inside the shell */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Left shell half */}
        <path
          d="M 84 52 C 84 30 112 24 128 32 L 122 44 L 130 52 L 120 62 L 128 70 C 110 76 84 70 84 52 Z"
          fill="#e6b88a"
        />
        {/* Right shell half holding the yellow yolk back */}
        <circle cx="170" cy="54" r="14" fill="#f59e0b" />
        <path
          d="M 206 54 C 206 32 178 26 162 34 L 168 46 L 160 54 L 170 64 L 162 72 C 180 78 206 72 206 54 Z"
          fill="#e6b88a"
        />
      </g>

      {/* Translucent albumen (egg white) dripping down into clear glass bowl */}
      <path
        d="M 146 68 Q 152 84 146 92 A 6 6 0 1 1 140 84 Z"
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="1.8"
        className="vv-anim-drip"
      />

      {/* Bowl filled ONLY with glossy translucent egg white + focal arrow */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 92 118 C 96 152 122 160 152 160 C 182 160 208 152 212 118 Z" fill="#ffffff" />
        <ellipse cx="152" cy="118" rx="60" ry="15" fill="#e0f2fe" />
        <ellipse cx="152" cy="119" rx="44" ry="9" fill="#f8fafc" stroke="#bae6fd" strokeWidth="1.6" />
      </g>

      <DirectionArrow x1={48} y1={118} x2={84} y2={118} color="#285bcc" width={3.2} head={8} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'boiled egg': () => (
    <VocabSvgCanvas bg="#fefcf5">
      <GroundShadow cx={102} cy={162} rx={44} ry={8} />
      <GroundShadow cx={206} cy={156} rx={52} ry={8} />

      {/* Left: Boiled egg upright in porcelain egg cup */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 102 44 C 122 44 134 72 134 96 L 70 96 C 70 72 82 44 102 44 Z"
          fill="#e6b88a"
        />
        {/* Cracked top line */}
        <polyline points="78,68 90,74 102,66 114,74 126,68" fill="none" strokeWidth="2" />
        {/* Egg cup pedestal */}
        <path d="M 66 96 C 68 126 86 134 102 134 C 118 134 136 126 138 96 Z" fill="#60a5fa" />
        <path d="M 94 134 L 110 134 L 122 158 L 82 158 Z" fill="#3b82f6" />
      </g>

      {/* Right: Peeled hard-boiled egg sliced cleanly in half showing solid white + round yellow yolk */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 206 66 C 230 66 244 96 244 122 C 244 144 228 156 206 156 C 184 156 168 144 168 122 C 168 96 182 66 206 66 Z"
          fill="#ffffff"
        />
        <circle cx="206" cy="124" r="20" fill="#facc15" />
        <circle cx="206" cy="124" r="14" fill="#eab308" stroke="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'fried egg': () => (
    <VocabSvgCanvas bg="#fdf8f2">
      <GroundShadow cx={136} cy={160} rx={86} ry={10} />
      <SteamWisps x={136} y={38} spread={28} />

      {/* Dark cast-iron skillet with handle */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 206 106 L 278 90 A 7 7 0 0 1 280 104 L 208 120 Z" fill="#334155" />
        <circle cx="268" cy="98" r="3" fill="#fdf8f2" stroke="none" />
        <ellipse cx="134" cy="116" rx="82" ry="42" fill="#1e293b" />
        <ellipse cx="134" cy="114" rx="72" ry="34" fill="#334155" />

        {/* Ruffled sunny-side-up fried egg white + glossy orange-yellow yolk dome */}
        <path
          d="M 78 112 C 76 94 98 86 118 90 C 134 82 164 84 178 98 C 192 106 190 126 172 132 C 154 140 124 140 104 134 C 86 130 78 124 78 112 Z"
          fill="#ffffff"
        />
        <ellipse cx="138" cy="110" rx="22" ry="16" fill="#f59e0b" />
        <path d="M 126 104 A 12 8 0 0 1 144 100" fill="none" stroke="#fef3c7" strokeWidth="3" />
      </g>
    </VocabSvgCanvas>
  ),

  omelet: () => (
    <VocabSvgCanvas bg="#fefcf3">
      <GroundShadow cx={152} cy={160} rx={104} ry={10} />

      {/* Breakfast plate */}
      <ellipse cx="152" cy="128" rx="108" ry="34" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Folded golden half-moon omelet with herbs & fillings */}
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Filling peeking from open fold */}
        <path d="M 86 124 Q 152 146 218 116" fill="none" stroke="#16a34a" strokeWidth="7" />
        <circle cx="128" cy="130" r="5" fill="#ef4444" />
        <circle cx="168" cy="130" r="5" fill="#ef4444" />
        <circle cx="148" cy="133" r="5" fill="#f97316" />

        {/* Fluffy folded golden egg blanket */}
        <path
          d="M 76 118 C 80 76 134 64 188 76 C 212 82 228 98 224 114 C 194 136 120 140 76 118 Z"
          fill="#facc15"
        />
        {/* Light golden-brown sear patches */}
        <ellipse cx="134" cy="96" rx="16" ry="7" fill="#eab308" stroke="none" />
        <ellipse cx="178" cy="100" rx="12" ry="6" fill="#eab308" stroke="none" />
        {/* Chopped chives on top */}
        <line x1="144" y1="88" x2="152" y2="92" stroke="#15803d" strokeWidth="2.4" />
        <line x1="162" y1="94" x2="168" y2="90" stroke="#15803d" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'poached egg': () => (
    <VocabSvgCanvas bg="#fefcf5">
      <GroundShadow cx={152} cy={162} rx={96} ry={10} />

      {/* Plate + golden toast slice */}
      <ellipse cx="152" cy="138" rx="100" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Toast slice */}
        <polygon points="94,126 154,104 214,124 154,148" fill="#d97706" />
        <polygon points="102,124 154,107 206,123 154,143" fill="#fde68a" stroke="none" />

        {/* Soft pillowy white poached egg pouch sliced slightly open with runny golden yolk */}
        <path
          d="M 114 114 C 112 86 134 72 154 72 C 174 72 196 86 194 114 C 192 126 174 132 154 132 C 134 132 116 126 114 114 Z"
          fill="#ffffff"
        />
        {/* Runny golden yolk cascading down */}
        <path
          d="M 138 92 C 146 84 166 84 172 94 C 170 106 164 114 164 128 C 164 134 154 134 154 126 C 154 114 146 106 138 92 Z"
          fill="#f59e0b"
        />
        <circle cx="159" cy="134" r="4" fill="#f59e0b" stroke="none" className="vv-anim-drip" />
      </g>
    </VocabSvgCanvas>
  ),

  'scrambled eggs': () => (
    <VocabSvgCanvas bg="#fefcf3">
      <GroundShadow cx={152} cy={160} rx={100} ry={10} />
      <SteamWisps x={152} y={44} spread={28} />

      {/* Plate */}
      <ellipse cx="152" cy="134" rx="102" ry="28" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Fluffy cloud-like yellow curds & ribbons of scrambled eggs */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 88 128 C 84 106 104 94 122 98 C 128 80 156 76 170 90 C 188 84 212 96 210 118 C 220 124 214 138 196 140 C 170 146 120 146 96 138 C 88 136 88 132 88 128 Z"
          fill="#fde047"
        />
        {/* Interior soft folds */}
        <path
          d="M 112 118 C 118 104 138 104 146 116 M 146 102 C 156 92 176 96 180 110 M 126 130 C 142 120 166 122 178 132"
          fill="none"
          stroke="#ca8a04"
          strokeWidth="2.2"
        />
        {/* Pepper & chive flecks */}
        <circle cx="136" cy="98" r="1.8" fill="#15803d" stroke="none" />
        <circle cx="162" cy="108" r="1.8" fill="#15803d" stroke="none" />
        <circle cx="148" cy="118" r="1.5" fill={INK} stroke="none" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Meals, snacks, and other foods (12 terms)
     ======================================================================== */

  burger: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={152} cy={164} rx={86} ry={10} />

      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Bottom bun */}
        <path d="M 80 136 L 224 136 A 14 14 0 0 1 210 154 L 94 154 A 14 14 0 0 1 80 136 Z" fill="#d97706" />

        {/* Thick seared beef patty */}
        <rect x="74" y="114" width="156" height="22" rx="11" fill="#78350f" />

        {/* Melted yellow cheddar cheese corners drooping over patty */}
        <polygon points="78,114 226,114 216,118 192,130 168,116 128,128 106,116" fill="#facc15" />

        {/* Red tomato slice */}
        <rect x="82" y="102" width="140" height="12" rx="6" fill="#ef4444" />

        {/* Wavy green lettuce frill */}
        <path
          d="M 70 100 Q 82 90 94 100 T 118 100 T 142 100 T 166 100 T 190 100 T 214 100 T 234 100"
          fill="none"
          stroke="#22c55e"
          strokeWidth="9"
        />
        <path
          d="M 70 100 Q 82 90 94 100 T 118 100 T 142 100 T 166 100 T 190 100 T 214 100 T 234 100"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
        />

        {/* Domed sesame-seed top bun */}
        <path d="M 78 94 C 78 44 226 44 226 94 Z" fill="#ea580c" />
        <path d="M 82 92 C 84 50 220 50 222 92 Z" fill="#f59e0b" stroke="none" />
        {/* Sesame seeds */}
        {[
          [124, 64],
          [152, 58],
          [180, 66],
          [138, 76],
          [168, 76],
          [110, 78],
          [194, 78],
        ].map(([sx, sy], i) => (
          <ellipse key={i} cx={sx} cy={sy} rx="3.8" ry="2" fill="#fef3c7" stroke="none" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  chips: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={154} cy={162} rx={102} ry={10} />

      {/* Open foil snack bag on the left spilling thin curved golden potato chips/crisps */}
      <g transform="rotate(-18 98 106)" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="48,54 134,54 128,150 54,150" fill="#ef4444" />
        <polygon points="46,46 136,46 134,56 48,56" fill="#facc15" />
        <ellipse cx="91" cy="54" rx="43" ry="9" fill="#94a3b8" />
        <circle cx="91" cy="104" r="18" fill="#fde047" stroke="none" />
      </g>

      {/* Thin saddle-curved golden potato chips spilling out */}
      {[
        { cx: 146, cy: 96, rx: 22, ry: 15, rot: 18 },
        { cx: 182, cy: 118, rx: 24, ry: 16, rot: -14 },
        { cx: 156, cy: 138, rx: 23, ry: 14, rot: 8 },
        { cx: 214, cy: 136, rx: 22, ry: 15, rot: 22 },
        { cx: 232, cy: 108, rx: 20, ry: 13, rot: -20 },
      ].map((ch, idx) => (
        <g key={idx} transform={`rotate(${ch.rot} ${ch.cx} ${ch.cy})`} stroke={INK} strokeWidth="2.1">
          <path
            d={`M ${ch.cx - ch.rx} ${ch.cy} C ${ch.cx - ch.rx * 0.5} ${ch.cy - ch.ry} ${ch.cx + ch.rx * 0.5} ${ch.cy - ch.ry * 0.6} ${ch.cx + ch.rx} ${ch.cy} C ${ch.cx + ch.rx * 0.5} ${ch.cy + ch.ry} ${ch.cx - ch.rx * 0.5} ${ch.cy + ch.ry * 0.6} ${ch.cx - ch.rx} ${ch.cy} Z`}
            fill="#fde047"
          />
          <circle cx={ch.cx - 5} cy={ch.cy - 2} r="1.6" fill="#ca8a04" stroke="none" />
          <circle cx={ch.cx + 7} cy={ch.cy + 3} r="1.4" fill="#ca8a04" stroke="none" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'fast food': () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={152} cy={166} rx={110} ry={9} />

      {/* Takeout combo tray */}
      <polygon points="36,144 268,144 254,160 50,160" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Tall striped soda cup with bent straw (back-left) */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="94,48 98,24 114,20" fill="none" stroke="#ef4444" strokeWidth="4" />
        <polygon points="68,54 116,54 108,144 76,144" fill="#ffffff" />
        <polygon points="71,72 113,72 110,108 74,108" fill="#ef4444" stroke="none" />
        <rect x="64" y="48" width="56" height="8" rx="4" fill="#f8fafc" />
      </g>

      {/* Kraft paper takeout bag (back-right) */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="176" y="46" width="62" height="98" rx="4" fill="#e6b88a" />
        <polygon points="176,46 238,46 234,62 180,62" fill="#cfa072" />
      </g>

      {/* Fry carton (center) */}
      <g stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        {[136, 146, 156, 166].map((fx, i) => (
          <rect key={i} x={fx} y={76 + (i % 2) * 6} width="8" height="34" rx="2" fill="#facc15" />
        ))}
        <path d="M 130 98 Q 155 106 180 98 L 174 144 L 136 144 Z" fill="#dc2626" />
      </g>

      {/* Burger (front-right) */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="174" y="136" width="68" height="10" rx="5" fill="#d97706" />
        <rect x="172" y="126" width="72" height="10" rx="5" fill="#78350f" />
        <path d="M 174 126 C 174 102 242 102 242 126 Z" fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  fries: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={148} cy={166} rx={76} ry={9} />
      <SteamWisps x={144} y={28} spread={26} />

      {/* Golden rectangular potato fries fanning out of classic red carton */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {[
          { x: 98, y: 52, h: 66, rot: -14 },
          { x: 112, y: 42, h: 72, rot: -8 },
          { x: 126, y: 36, h: 76, rot: -3 },
          { x: 140, y: 34, h: 78, rot: 1 },
          { x: 154, y: 38, h: 74, rot: 5 },
          { x: 168, y: 44, h: 70, rot: 10 },
          { x: 182, y: 54, h: 64, rot: 15 },
        ].map((f, i) => (
          <rect
            key={i}
            x={f.x}
            y={f.y}
            width="13"
            height={f.h}
            rx="3"
            transform={`rotate(${f.rot} ${f.x + 6} 100)`}
            fill={i % 2 === 0 ? '#facc15' : '#fde047'}
          />
        ))}

        {/* Flared red cardboard fry box */}
        <path
          d="M 90 88 Q 144 106 198 88 L 184 160 A 8 8 0 0 1 176 164 L 112 164 A 8 8 0 0 1 104 160 Z"
          fill="#dc2626"
        />
        <path d="M 118 138 A 26 22 0 0 1 170 138" fill="none" stroke="#facc15" strokeWidth="4" />

        {/* Ketchup dip on the right */}
        <ellipse cx="228" cy="154" rx="22" ry="9" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'hot dog': () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={152} cy={158} rx={98} ry={10} />

      <g transform="rotate(-12 152 104)" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Back bun half */}
        <rect x="60" y="76" width="184" height="36" rx="18" fill="#d97706" />

        {/* Plump grilled frankfurter extending slightly beyond bun ends */}
        <rect x="46" y="86" width="212" height="32" rx="16" fill="#b91c1c" />
        {/* Sine-wave yellow mustard squiggle */}
        <path
          d="M 66 100 Q 78 90 90 100 T 114 100 T 138 100 T 162 100 T 186 100 T 210 100 T 234 100"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
        />

        {/* Front bun half */}
        <rect x="60" y="106" width="184" height="36" rx="18" fill="#f59e0b" />
        <path d="M 78 116 L 226 116" stroke="#fde68a" strokeWidth="3" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  nuts: () => (
    <VocabSvgCanvas bg="#fdf8f0">
      <GroundShadow cx={152} cy={160} rx={96} ry={10} />

      {/* Assorted edible nuts: peanut in shell, almond, walnut half, hazelnut, cashew */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* 1. Figure-eight textured peanut in shell (left) */}
        <g transform="rotate(-22 86 96)">
          <path
            d="M 66 74 C 66 56 106 56 106 74 C 106 86 98 92 98 96 C 98 100 106 106 106 120 C 106 138 66 138 66 120 C 66 106 74 100 74 96 C 74 92 66 86 66 74 Z"
            fill="#e6b88a"
          />
          <path d="M 78 66 L 78 128 M 94 66 L 94 128 M 72 80 L 100 80 M 72 114 L 100 114" stroke="#b47b4c" strokeWidth="1.5" />
        </g>

        {/* 2. Brain-like wrinkled amber walnut half (center-top) */}
        <path
          d="M 152 46 C 132 42 120 60 124 78 C 120 94 134 108 152 104 C 170 108 184 94 180 78 C 184 60 172 42 152 46 Z"
          fill="#c28149"
        />
        <line x1="152" y1="48" x2="152" y2="102" stroke="#78350f" strokeWidth="2" />
        <path d="M 134 64 Q 144 68 142 78 M 170 64 Q 160 68 162 78 M 136 88 Q 144 84 146 94 M 168 88 Q 160 84 158 94" fill="none" stroke="#78350f" strokeWidth="1.8" />

        {/* 3. Pointed teardrop brown almond (right-top) */}
        <g transform="rotate(28 218 78)">
          <path d="M 218 48 C 236 68 238 96 218 106 C 198 96 200 68 218 48 Z" fill="#9a5828" />
          <path d="M 218 54 L 218 100 M 212 66 L 210 94 M 224 66 L 226 94" stroke="#78350f" strokeWidth="1.4" />
        </g>

        {/* 4. Hazelnut with textured woody cap (center-bottom) */}
        <circle cx="144" cy="136" r="18" fill="#b46934" />
        <path d="M 126 130 C 128 114 160 114 162 130 Q 144 136 126 130 Z" fill="#78350f" />

        {/* 5. Curved ivory cashew (bottom-right) */}
        <path
          d="M 192 122 C 216 112 238 126 232 146 C 228 158 208 158 202 146 C 212 146 216 138 214 132 C 212 126 200 128 192 122 Z"
          fill="#fef3c7"
        />
      </g>
    </VocabSvgCanvas>
  ),

  pizza: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={148} cy={164} rx={88} ry={9} />

      {/* Main 5/6 round pizza pie */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 138 98 L 194 46 A 76 76 0 1 0 212 114 Z"
          fill="#d97706"
        />
        <path
          d="M 138 98 L 185 55 A 63 63 0 1 0 200 111 Z"
          fill="#fde047"
        />
        {/* Pepperoni & basil leaves */}
        {[
          [116, 68],
          [92, 98],
          [116, 130],
          [154, 136],
          [142, 66],
        ].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r="9.5" fill="#dc2626" strokeWidth="1.8" />
        ))}
        <ellipse cx="122" cy="98" rx="7" ry="4" transform="rotate(-30 122 98)" fill="#16a34a" strokeWidth="1.6" />
        <ellipse cx="136" cy="118" rx="7" ry="4" transform="rotate(24 136 118)" fill="#16a34a" strokeWidth="1.6" />
      </g>

      {/* Pulled triangular pizza slice with melted cheese strands */}
      <line x1="158" y1="80" x2="178" y2="74" stroke="#fde047" strokeWidth="3.5" />
      <line x1="162" y1="102" x2="184" y2="100" stroke="#fde047" strokeWidth="3.5" />
      <g className="vv-box vv-anim-slide-right" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 162 90 L 218 38 A 76 76 0 0 1 236 106 Z" fill="#d97706" />
        <path d="M 162 90 L 209 47 A 63 63 0 0 1 224 103 Z" fill="#fde047" />
        <circle cx="202" cy="78" r="9" fill="#dc2626" strokeWidth="1.8" />
        <circle cx="186" cy="90" r="7" fill="#dc2626" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  salad: () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={164} rx={92} ry={10} />

      {/* Wooden salad servers */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round">
        <line x1="204" y1="92" x2="252" y2="42" stroke="#b47b4c" strokeWidth="5" />
        <line x1="216" y1="98" x2="264" y2="54" stroke="#92400e" strokeWidth="5" />
      </g>

      {/* Overflowing crisp salad greens, cherry tomatoes, cucumber & onion rings */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {[
          [94, 92, '#22c55e'],
          [122, 78, '#16a34a'],
          [154, 74, '#4ade80'],
          [184, 80, '#16a34a'],
          [208, 94, '#22c55e'],
          [110, 98, '#4ade80'],
          [142, 92, '#22c55e'],
          [174, 96, '#4ade80'],
        ].map(([lx, ly, col], i) => (
          <circle key={i} cx={lx} cy={ly} r="22" fill={col} />
        ))}

        {/* Cucumber slices */}
        <circle cx="128" cy="94" r="11" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.6" />
        <circle cx="182" cy="96" r="11" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.6" />
        {/* Cherry tomatoes */}
        <circle cx="104" cy="100" r="9" fill="#ef4444" />
        <circle cx="156" cy="88" r="9.5" fill="#ef4444" />
        <circle cx="198" cy="102" r="8.5" fill="#ef4444" />
        {/* Red onion ring */}
        <ellipse cx="152" cy="100" rx="14" ry="7" fill="none" stroke="#a21caf" strokeWidth="2.8" />

        {/* Wide white salad bowl */}
        <path d="M 68 106 C 74 150 110 162 152 162 C 194 162 230 150 236 106 Z" fill="#ffffff" strokeWidth="2.4" />
        <line x1="68" y1="106" x2="236" y2="106" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  sandwich: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={152} cy={160} rx={100} ry={10} />

      {/* Plate */}
      <ellipse cx="152" cy="142" rx="104" ry="24" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Two stacked diagonal club/deli triangle sandwich halves */}
      {[
        { dx: -24, dy: -16 },
        { dx: 22, dy: 8 },
      ].map((sw, idx) => (
        <g key={idx} transform={`translate(${sw.dx} ${sw.dy})`} stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          {/* Bottom bread slice */}
          <polygon points="88,128 198,128 158,86" fill="#fef3c7" />
          {/* Layered fillings: lettuce, tomato, cheese, ham */}
          <path d="M 88 122 Q 116 116 144 122 T 198 122" fill="none" stroke="#22c55e" strokeWidth="6" />
          <line x1="92" y1="116" x2="194" y2="116" stroke="#ef4444" strokeWidth="5" />
          <line x1="92" y1="111" x2="194" y2="111" stroke="#facc15" strokeWidth="4.5" />
          <line x1="90" y1="106" x2="196" y2="106" stroke="#fda4af" strokeWidth="5.5" />
          {/* Top triangular bread slice + crust */}
          <polygon points="88,102 198,102 154,60" fill="#fef3c7" />
          <polyline points="88,102 154,60 198,102" fill="none" stroke="#b45309" strokeWidth="4.5" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  snack: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={182} cy={160} rx={82} ry={9} />

      {/* 3:30 mid-afternoon clock showing "between meals" context */}
      <AnalogClockDial cx={66} cy={62} r={36} hourAngle={105} minuteAngle={180} rimColor="#f59e0b" />

      {/* Small light between-meal snack plate: knotted pretzel, apple wedge & chocolate-chip cookies */}
      <ellipse cx="184" cy="130" rx="86" ry="30" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Crisp brown pretzel */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 142 128 C 122 128 118 102 136 98 C 148 96 154 110 146 124 M 142 128 C 162 128 166 102 148 98 C 136 96 130 110 138 124"
          fill="none"
          stroke={INK}
          strokeWidth="10.8"
        />
        <path
          d="M 142 128 C 122 128 118 102 136 98 C 148 96 154 110 146 124 M 142 128 C 162 128 166 102 148 98 C 136 96 130 110 138 124"
          fill="none"
          stroke="#92400e"
          strokeWidth="6.6"
        />
        <circle cx="132" cy="104" r="1.4" fill="#ffffff" stroke="none" />
        <circle cx="152" cy="106" r="1.4" fill="#ffffff" stroke="none" />

        {/* Fresh apple slice */}
        <path d="M 168 106 A 24 24 0 0 0 212 106 Z" fill="#ef4444" />
        <path d="M 173 106 A 19 19 0 0 0 207 106 Z" fill="#fef9c3" stroke="none" />

        {/* Two bite-sized chocolate chip cookies */}
        <circle cx="188" cy="134" r="16" fill="#d97706" />
        <circle cx="183" cy="130" r="2.2" fill="#451a03" stroke="none" />
        <circle cx="193" cy="132" r="2.2" fill="#451a03" stroke="none" />
        <circle cx="187" cy="140" r="2.2" fill="#451a03" stroke="none" />

        <circle cx="218" cy="128" r="15" fill="#ea580c" />
        <circle cx="214" cy="124" r="2.2" fill="#451a03" stroke="none" />
        <circle cx="223" cy="130" r="2.2" fill="#451a03" stroke="none" />
      </g>
    </VocabSvgCanvas>
  ),

  soup: () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={152} cy={166} rx={94} ry={10} />
      <SteamWisps x={148} y={44} spread={28} />

      {/* Underplate + soup spoon + hot bowl of soup */}
      <ellipse cx="152" cy="152" rx="96" ry="18" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />

      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Spoon handle dipping into soup */}
        <path d="M 192 94 L 248 60 L 254 68 L 198 102 Z" fill="#cbd5e1" />

        {/* Ceramic soup bowl */}
        <path d="M 78 98 C 82 142 114 154 152 154 C 190 154 222 142 226 98 Z" fill="#ffffff" />
        <ellipse cx="152" cy="98" rx="74" ry="20" fill="#f8fafc" />
        {/* Rich golden-orange soup broth */}
        <ellipse cx="152" cy="100" rx="64" ry="15" fill="#f97316" />
        {/* Cream swirl, croutons & peas */}
        <path d="M 122 100 Q 152 92 178 102 Q 156 108 136 102" fill="none" stroke="#fffbeb" strokeWidth="3" />
        <rect x="132" y="94" width="8" height="8" rx="2" fill="#fde047" strokeWidth="1.6" />
        <rect x="164" y="98" width="8" height="8" rx="2" fill="#fde047" strokeWidth="1.6" />
        <circle cx="148" cy="104" r="3.5" fill="#22c55e" strokeWidth="1.5" />
        <circle cx="182" cy="98" r="3.5" fill="#22c55e" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  tofu: () => (
    <VocabSvgCanvas bg="#f7faf9">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />

      {/* Dark ceramic dish with shallow soy sauce pool */}
      <ellipse cx="152" cy="138" rx="100" ry="28" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="140" rx="78" ry="18" fill="#78350f" />

      {/* Two smooth crisp ivory rectangular blocks of tofu + scallion rings */}
      <g stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* Back-left tofu block */}
        <polygon points="88,88 140,74 176,88 124,102" fill="#ffffff" />
        <polygon points="88,88 124,102 124,136 88,122" fill="#f8fafc" />
        <polygon points="124,102 176,88 176,122 124,136" fill="#e2e8f0" />

        {/* Front-right tofu block */}
        <polygon points="134,102 186,88 222,102 170,116" fill="#ffffff" />
        <polygon points="134,102 170,116 170,148 134,134" fill="#f8fafc" />
        <polygon points="170,116 222,102 222,134 170,148" fill="#e2e8f0" />

        {/* Subtle tofu pore dots + grated ginger & green scallion rings */}
        <circle cx="154" cy="126" r="1.3" fill="#94a3b8" stroke="none" />
        <circle cx="160" cy="134" r="1.3" fill="#94a3b8" stroke="none" />
        <path d="M 168 102 Q 178 90 188 102 Z" fill="#fde047" strokeWidth="1.7" />
        <circle cx="174" cy="103" r="4" fill="none" stroke="#16a34a" strokeWidth="2.4" />
        <circle cx="184" cy="104" r="4" fill="none" stroke="#16a34a" strokeWidth="2.4" />
        <circle cx="132" cy="89" r="4" fill="none" stroke="#16a34a" strokeWidth="2.4" />
      </g>

      {/* Chopsticks poised above */}
      <line x1="184" y1="54" x2="266" y2="32" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="186" y1="64" x2="268" y2="46" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(food28IllustratedTerms.map(kind => [kind, () => <Food28Context kind={kind} />])),
}

export default LESSON_VECTORS
