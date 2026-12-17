import React from 'react'
import Pantry31Context, {pantry31IllustratedTerms} from './Pantry31Context'
import {
  GroundShadow,
  StarFourPoint,
  ST,
  ST_THIN,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 31: Bread, desserts, and condiments (54 terms)
   Geometric & Animated Vector Illustrations - viewBox="0 0 304 192"
   ========================================================================== */

function SteamWisps({ cx = 152, topY = 44, spread = 22, color = '#94a3b8' }) {
  return (
    <g>
      <path
        d={`M ${cx - spread} ${topY + 18} C ${cx - spread - 6} ${topY + 8} ${cx - spread + 6} ${topY + 2} ${cx - spread} ${topY - 8}`}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.72"
        className="vv-anim-steam"
      />
      <path
        d={`M ${cx} ${topY + 14} C ${cx - 6} ${topY + 4} ${cx + 6} ${topY - 2} ${cx} ${topY - 12}`}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.8"
        className="vv-anim-steam-2"
      />
      <path
        d={`M ${cx + spread} ${topY + 18} C ${cx + spread - 6} ${topY + 8} ${cx + spread + 6} ${topY + 2} ${cx + spread} ${topY - 8}`}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.72"
        className="vv-anim-steam"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Bread, grains, and staple foods
     ======================================================================== */

  'bagel': (uid) => (
    <VocabSvgCanvas bg="#fdf8f1">
      <defs>
        <linearGradient id={`${uid}-crust`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={158} rx={94} ry={12} />
      {/* Back sliced bagel half with cream cheese schmear */}
      <g transform="translate(46, -12)">
        <ellipse cx={148} cy={88} rx={48} ry={30} fill="#b45309" {...ST} />
        <ellipse cx={148} cy={83} rx={46} ry={27} fill="#fef3c7" {...ST} />
        <path
          d="M 108 82 C 114 64 182 64 188 82 C 184 98 112 98 108 82 Z"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />
        <ellipse cx={148} cy={82} rx={13} ry={7.5} fill="#fdf8f1" {...ST} />
      </g>
      {/* Front whole glazed sesame bagel */}
      <g>
        <ellipse cx={130} cy={118} rx={64} ry={41} fill="#92400e" {...ST} />
        <ellipse cx={130} cy={111} rx={64} ry={39} fill={`url(#${uid}-crust)`} {...ST} />
        {/* Glossy baker glaze highlight */}
        <path
          d="M 80 98 A 52 29 0 0 1 176 95"
          stroke="#fde68a"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Inner bagel hole with depth */}
        <ellipse cx={130} cy={111} rx={21} ry={12} fill="#78350f" {...ST} />
        <path d="M 111 114 A 20 10 0 0 1 149 114" fill="#fdf8f1" stroke="#1e2f47" strokeWidth="2" />
        <ellipse cx={130} cy={115} rx={15} ry={6.5} fill="#fdf8f1" />
        {/* Sesame & poppy seeds */}
        {[
          [92, 96, -20], [108, 86, 15], [130, 82, 5], [152, 86, -18],
          [170, 98, 25], [84, 114, 40], [175, 116, -35], [102, 132, 12],
          [126, 138, -8], [154, 133, 22], [116, 94, -30], [144, 93, 18],
        ].map(([sx, sy, rot], i) => (
          <ellipse
            key={i}
            cx={sx}
            cy={sy}
            rx="3.1"
            ry="1.6"
            transform={`rotate(${rot} ${sx} ${sy})`}
            fill={i % 3 === 0 ? '#1e293b' : '#fef9c3'}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'bread': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={154} cy={160} rx={108} ry={11} />
      {/* Wooden bread board */}
      <path
        d="M 44 148 L 258 148 C 266 148 270 156 262 160 L 42 160 C 34 156 38 148 44 148 Z"
        fill="#cfa072"
        {...ST}
      />
      {/* Main golden pullman/artisan loaf */}
      <path
        d="M 66 86 L 66 144 C 66 147 70 148 74 148 L 194 148 L 194 86 Z"
        fill="#d97706"
        {...ST}
      />
      {/* Domed loaf crown */}
      <path
        d="M 60 88 C 56 62 84 48 130 48 C 176 48 202 62 198 88 C 194 92 64 92 60 88 Z"
        fill="#b45309"
        {...ST}
      />
      {/* Diagonal score slashes on top */}
      {[92, 118, 144].map((x, i) => (
        <path
          key={i}
          d={`M ${x} 60 Q ${x + 12} 66 ${x + 18} 76`}
          stroke="#fde68a"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      ))}
      {/* Open cut face of loaf */}
      <path
        d="M 168 88 L 168 148 L 204 148 L 204 88 C 208 66 190 54 186 54 C 174 54 164 68 168 88 Z"
        fill="#fef3c7"
        {...ST}
      />
      {/* Leaning bread slice 1 */}
      <g transform="translate(26, 8) rotate(8 206 120)">
        <path
          d="M 182 88 L 182 140 C 182 143 185 144 188 144 L 226 144 C 229 144 232 143 232 140 L 232 88 C 237 68 220 58 207 58 C 194 58 177 68 182 88 Z"
          fill="#d97706"
          {...ST}
        />
        <path
          d="M 187 90 L 187 139 L 227 139 L 227 90 C 231 73 218 64 207 64 C 196 64 183 73 187 90 Z"
          fill="#fffbeb"
          {...ST_THIN}
        />
        <circle cx="201" cy="102" r="2" fill="#fde68a" />
        <circle cx="215" cy="116" r="2.2" fill="#fde68a" />
        <circle cx="198" cy="124" r="1.8" fill="#fde68a" />
      </g>
    </VocabSvgCanvas>
  ),

  'cereal': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={104} ry={11} />
      {/* Colorful breakfast box in background */}
      <g>
        <rect x="62" y="26" width="84" height="122" rx="8" fill="#f59e0b" {...ST} />
        <path d="M 62 56 Q 104 72 146 52 L 146 140 a 8 8 0 0 1 -8 8 L 70 148 a 8 8 0 0 1 -8 -8 Z" fill="#fef3c7" {...ST_THIN} />
        <circle cx="104" cy="54" r="15" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        {/* Wheat stalk emblem on box */}
        <line x1="104" y1="128" x2="104" y2="86" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        {[94, 104, 114].map((wy, idx) => (
          <g key={idx}>
            <ellipse cx="97" cy={wy} rx="5" ry="2.6" transform={`rotate(-30 97 ${wy})`} fill="#f59e0b" />
            <ellipse cx="111" cy={wy} rx="5" ry="2.6" transform={`rotate(30 111 ${wy})`} fill="#f59e0b" />
          </g>
        ))}
      </g>
      {/* Spoon dipping into bowl */}
      <g className="vv-box vv-anim-float">
        <path d="M 214 96 L 254 54 C 258 50 263 55 259 59 L 222 100 Z" fill="#cbd5e1" {...ST} />
      </g>
      {/* Milk & crunchy O-ring cereal bowl in foreground */}
      <ellipse cx="176" cy="108" rx="60" ry="18" fill="#ffffff" {...ST} />
      <ellipse cx="176" cy="110" rx="52" ry="13" fill="#eff6ff" />
      {/* Golden cereal rings & flakes floating in milk */}
      {[
        [144, 108, '#f59e0b'], [162, 103, '#fbbf24'], [180, 109, '#d97706'],
        [198, 104, '#f59e0b'], [212, 110, '#fbbf24'], [154, 114, '#d97706'],
        [172, 115, '#fbbf24'], [190, 114, '#f59e0b'],
      ].map(([cx, cy, col], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="6.5" fill={col} stroke="#92400e" strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r="2.2" fill="#eff6ff" />
        </g>
      ))}
      {/* Bowl body */}
      <path
        d="M 116 108 C 118 148 144 160 176 160 C 208 160 234 148 236 108 C 216 122 136 122 116 108 Z"
        fill="#3b82f6"
        {...ST}
      />
      <path d="M 126 126 Q 176 138 226 126" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      <rect x="154" y="158" width="44" height="6" rx="3" fill="#1d4ed8" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'croissant': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={154} rx={96} ry={11} />
      {/* Crescent horns (outermost layers) */}
      <path
        d="M 68 122 C 48 128 46 148 68 148 C 86 148 94 134 90 116 Z"
        fill="#b45309"
        {...ST}
      />
      <path
        d="M 236 122 C 256 128 258 148 236 148 C 218 148 210 134 214 116 Z"
        fill="#b45309"
        {...ST}
      />
      {/* Secondary curved laminated pleats */}
      <path
        d="M 96 86 C 72 90 64 116 80 134 C 96 142 112 126 114 96 Z"
        fill="#d97706"
        {...ST}
      />
      <path
        d="M 208 86 C 232 90 240 116 224 134 C 208 142 192 126 190 96 Z"
        fill="#d97706"
        {...ST}
      />
      {/* Inner shoulder layers */}
      <path
        d="M 126 66 C 98 68 92 104 108 124 C 124 132 138 116 140 76 Z"
        fill="#f59e0b"
        {...ST}
      />
      <path
        d="M 178 66 C 206 68 212 104 196 124 C 180 132 166 116 164 76 Z"
        fill="#f59e0b"
        {...ST}
      />
      {/* Tallest central laminated belly */}
      <path
        d="M 152 52 C 126 52 120 92 130 120 C 140 130 164 130 174 120 C 184 92 178 52 152 52 Z"
        fill="#fbbf24"
        {...ST}
      />
      {/* Golden egg-wash shine */}
      <path d="M 140 66 Q 152 60 164 66" stroke="#fef9c3" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <path d="M 106 80 Q 114 76 120 82" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <path d="M 184 82 Q 190 76 198 80" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      {/* Tiny flaky pastry crumbs */}
      <circle cx="116" cy="148" r="2.2" fill="#d97706" />
      <circle cx="144" cy="152" r="1.8" fill="#b45309" />
      <circle cx="186" cy="149" r="2.4" fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  'dumplings': () => (
    <VocabSvgCanvas bg="#fdf8f2">
      <GroundShadow cx={146} cy={162} rx={96} ry={11} />
      <SteamWisps cx={142} topY={38} spread={28} />
      {/* Bamboo steamer rim */}
      <ellipse cx="138" cy="126" rx="78" ry="26" fill="#d6a874" {...ST} />
      <path
        d="M 60 126 L 60 146 C 60 162 95 172 138 172 C 181 172 216 162 216 146 L 216 126 C 216 142 181 152 138 152 C 95 152 60 142 60 126 Z"
        fill="#cfa06b"
        {...ST}
      />
      <path d="M 60 137 C 60 153 95 163 138 163 C 181 163 216 153 216 137" stroke="#85532c" strokeWidth="2" />
      <ellipse cx="138" cy="126" rx="70" ry="21" fill="#a87644" {...ST_THIN} />

      {/* Three plump pleated dumplings inside steamer */}
      {[
        [106, 118],
        [168, 118],
        [137, 130],
      ].map(([dx, dy], idx) => (
        <g key={idx} className={idx === 2 ? 'vv-box vv-anim-float' : undefined}>
          <path
            d={`M ${dx - 24} ${dy + 4} C ${dx - 26} ${dy - 16} ${dx - 10} ${dy - 26} ${dx} ${dy - 30} C ${dx + 10} ${dy - 26} ${dx + 26} ${dy - 16} ${dx + 24} ${dy + 4} C ${dx + 16} ${dy + 12} ${dx - 16} ${dy + 12} ${dx - 24} ${dy + 4} Z`}
            fill="#fffbeb"
            {...ST}
          />
          {/* Pleat folds */}
          <path d={`M ${dx} ${dy - 28} Q ${dx - 8} ${dy - 16} ${dx - 12} ${dy - 4}`} stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
          <path d={`M ${dx} ${dy - 28} L ${dx} ${dy - 6}`} stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
          <path d={`M ${dx} ${dy - 28} Q ${dx + 8} ${dy - 16} ${dx + 12} ${dy - 4}`} stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={dx} cy={dy - 28} r="3.2" fill="#fde68a" {...ST_THIN} />
        </g>
      ))}
      {/* Small soy sauce dipping dish on the right */}
      <ellipse cx="248" cy="146" rx="26" ry="10" fill="#ffffff" {...ST} />
      <ellipse cx="248" cy="147" rx="19" ry="6.5" fill="#451a03" />
      {/* Chopsticks resting at top right */}
      <line x1="196" y1="74" x2="274" y2="44" stroke="#92400e" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="200" y1="84" x2="278" y2="58" stroke="#b45309" strokeWidth="3.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'flour': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={162} rx={104} ry={11} />
      {/* Open rustic paper sack */}
      <path
        d="M 68 62 L 62 148 C 62 154 68 158 76 158 L 154 158 C 162 158 168 154 168 148 L 162 62 Z"
        fill="#f5ead6"
        {...ST}
      />
      {/* Rolled cuff at top of bag with white flour inside */}
      <ellipse cx="115" cy="60" rx="46" ry="12" fill="#ffffff" {...ST} />
      <path
        d="M 64 58 C 64 68 88 74 115 74 C 142 74 166 68 166 58 L 170 68 C 166 78 142 84 115 84 C 88 84 64 78 60 68 Z"
        fill="#e7d6b9"
        {...ST}
      />
      {/* Golden wheat emblem on sack front (zero text) */}
      <line x1="115" y1="142" x2="115" y2="96" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
      {[104, 114, 124].map((wy, i) => (
        <g key={i}>
          <ellipse cx="107" cy={wy} rx="6" ry="3" transform={`rotate(-32 107 ${wy})`} fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
          <ellipse cx="123" cy={wy} rx="6" ry="3" transform={`rotate(32 123 ${wy})`} fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
        </g>
      ))}
      <ellipse cx="115" cy="94" rx="3.2" ry="6" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />

      {/* Soft sifted white flour mound on the right */}
      <path
        d="M 152 156 C 164 128 186 112 206 112 C 226 112 246 128 258 156 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 178 138 Q 206 124 228 140" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />

      {/* Wooden flour scoop */}
      <g transform="rotate(-18 216 102)">
        <path d="M 184 96 C 184 82 222 82 226 96 L 222 110 C 206 114 188 110 184 96 Z" fill="#cfa072" {...ST} />
        <path d="M 188 95 Q 205 86 221 95" fill="#ffffff" />
        <rect x="224" y="94" width="26" height="9" rx="4.5" fill="#9a683a" {...ST} />
      </g>
      {/* Floating fine flour dust */}
      <circle cx="192" cy="76" r="2" fill="#cbd5e1" className="vv-anim-float" />
      <circle cx="212" cy="70" r="1.6" fill="#cbd5e1" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'noodles': () => (
    <VocabSvgCanvas bg="#fdf7f2">
      <GroundShadow cx={152} cy={166} rx={86} ry={10} />
      <SteamWisps cx={112} topY={46} spread={18} />
      {/* Chopsticks lifting golden wavy noodles high */}
      <g className="vv-box vv-anim-float">
        {[138, 147, 156, 165].map((nx, idx) => (
          <path
            key={idx}
            d={`M ${nx} 50 Q ${nx - 5} 68 ${nx + 2} 84 T ${nx - 2} 116`}
            stroke="#fbbf24"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        ))}
        <line x1="128" y1="52" x2="238" y2="34" stroke="#78350f" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="130" y1="62" x2="240" y2="52" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
      </g>

      {/* Ramen bowl rim & rich golden broth */}
      <ellipse cx="152" cy="112" rx="72" ry="20" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="114" rx="64" ry="15" fill="#d97706" />
      {/* Coiled noodles & toppings inside bowl */}
      <path d="M 106 114 Q 128 106 150 114 T 196 114" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
      <path d="M 114 120 Q 138 112 162 120 T 190 118" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      {/* Narutomaki fishcake swirl */}
      <circle cx="118" cy="113" r="10" fill="#ffffff" {...ST_THIN} />
      <path d="M 118 113 m -5 0 a 5 5 0 1 1 8 4 a 3 3 0 1 1 -5 -3" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
      {/* Scallion rings */}
      <circle cx="182" cy="112" r="4" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" />
      <circle cx="192" cy="116" r="3.5" fill="#4ade80" stroke="#15803d" strokeWidth="1.4" />

      {/* Ceramic bowl exterior */}
      <path
        d="M 80 112 C 84 152 114 164 152 164 C 190 164 220 152 224 112 C 196 128 108 128 80 112 Z"
        fill="#dc2626"
        {...ST}
      />
      <path d="M 90 128 Q 152 142 214 128" stroke="#fef2f2" strokeWidth="3" strokeLinecap="round" />
      <rect x="128" y="162" width="48" height="7" rx="3.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'pasta': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={160} rx={108} ry={11} />
      {/* Soft linen placement mat */}
      <rect x="38" y="38" width="228" height="118" rx="22" fill="#fffbeb" stroke="#e2d5be" strokeWidth="2.2" />

      {/* 1. Farfalle (bow-tie pasta) - top left */}
      <g transform="translate(96, 76) rotate(-12)">
        <path
          d="M -28 -16 L -24 -8 L -28 0 L -24 8 L -28 16 C -14 16 -6 6 0 4 C 6 6 14 16 28 16 L 24 8 L 28 0 L 24 -8 L 28 -16 C 14 -16 6 -6 0 -4 C -6 -6 -14 -16 -28 -16 Z"
          fill="#fbbf24"
          {...ST}
        />
        <rect x="-5" y="-8" width="10" height="16" rx="4" fill="#f59e0b" {...ST_THIN} />
      </g>

      {/* 2. Penne rigate (diagonal ridged pasta tubes) - top right */}
      <g transform="translate(202, 74) rotate(-26)">
        <polygon points="-32,-9 22,-9 32,9 -22,9" fill="#fcd34d" {...ST} />
        <line x1="-18" y1="-3" x2="18" y2="-3" stroke="#d97706" strokeWidth="1.6" />
        <line x1="-14" y1="3" x2="22" y2="3" stroke="#d97706" strokeWidth="1.6" />
        <ellipse cx="27" cy="0" rx="4" ry="8" transform="rotate(-28 27 0)" fill="#b45309" {...ST_THIN} />
      </g>

      {/* 3. Macaroni elbows - bottom left */}
      <g transform="translate(104, 124)">
        <path
          d="M -22 6 A 20 20 0 0 1 22 6 L 11 10 A 9 9 0 0 0 -11 10 Z"
          fill="#f59e0b"
          {...ST}
        />
        <path
          d="M 8 -14 A 18 18 0 0 1 36 12 L 25 14 A 8 8 0 0 0 12 -3 Z"
          fill="#fbbf24"
          {...ST}
        />
      </g>

      {/* 4. Fusilli spiral pasta - bottom right */}
      <g transform="translate(198, 124) rotate(14)">
        {[-22, -11, 0, 11, 22].map((fx, i) => (
          <ellipse
            key={i}
            cx={fx}
            cy="0"
            rx="7"
            ry="11"
            transform={`rotate(28 ${fx} 0)`}
            fill={i % 2 === 0 ? '#fbbf24' : '#f59e0b'}
            {...ST_THIN}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'rice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={164} rx={84} ry={10} />
      <SteamWisps cx={142} topY={36} spread={24} />
      {/* Fluffy snowy dome of cooked white rice */}
      <path
        d="M 76 112 C 78 66 108 50 142 50 C 176 50 206 66 208 112 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Bumpy scalloped rice-cluster rim + individual plump grain highlights */}
      {[
        [114, 72, 20], [134, 64, -15], [154, 68, 25], [172, 80, -22],
        [100, 90, -10], [124, 88, 14], [148, 86, -18], [168, 96, 12],
        [112, 102, 28], [138, 100, -8], [160, 104, 18], [184, 100, -24],
      ].map(([gx, gy, rot], idx) => (
        <ellipse
          key={idx}
          cx={gx}
          cy={gy}
          rx="5.5"
          ry="2.6"
          transform={`rotate(${rot} ${gx} ${gy})`}
          fill="#f1f5f9"
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />
      ))}

      {/* Traditional blue-and-white ceramic rice bowl */}
      <path
        d="M 72 110 C 76 148 104 162 142 162 C 180 162 208 148 212 110 Z"
        fill="#285bcc"
        {...ST}
      />
      <path d="M 78 122 Q 142 134 206 122" stroke="#dbeafe" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="118" y="160" width="48" height="7" rx="3.5" fill="#1e3a8a" {...ST_THIN} />

      {/* Wooden rice paddle (shamoji) on the right */}
      <g transform="rotate(20 236 112)">
        <ellipse cx="234" cy="92" rx="18" ry="26" fill="#eab676" {...ST} />
        <rect x="229" y="114" width="10" height="40" rx="5" fill="#cfa06b" {...ST} />
        {/* Tiny rice grains stuck to paddle */}
        <ellipse cx="229" cy="88" rx="4" ry="2" fill="#ffffff" />
        <ellipse cx="239" cy="95" rx="4" ry="2" transform="rotate(30 239 95)" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'roll (bread)': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={160} rx={98} ry={11} />
      {/* Soft bread basket liner plate */}
      <ellipse cx="152" cy="142" rx="102" ry="22" fill="#e2ecf9" {...ST} />

      {/* Back crusty dinner roll */}
      <g transform="translate(46, -14)">
        <path
          d="M 96 116 C 92 84 114 68 142 68 C 170 68 192 84 188 116 C 184 128 100 128 96 116 Z"
          fill="#d97706"
          {...ST}
        />
        <path d="M 122 80 Q 142 90 162 80" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 142 72 Q 136 88 142 102" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Front plump golden Kaiser bread roll with classic 5-fold pinwheel score & butter pat */}
      <g>
        <path
          d="M 68 134 C 62 94 90 74 128 74 C 166 74 194 94 188 134 C 182 150 74 150 68 134 Z"
          fill="#f59e0b"
          {...ST}
        />
        {/* Lower baked shadow band */}
        <path
          d="M 70 126 C 84 144 172 144 186 126 C 184 146 72 146 70 126 Z"
          fill="#b45309"
        />
        {/* 5-petal Kaiser roll spiral scoring */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M 128 98 Q 142 88 154 96"
            transform={`rotate(${deg} 128 98)`}
            stroke="#fef3c7"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
        {/* Glossy crust highlight */}
        <path d="M 86 96 A 40 22 0 0 1 116 82" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
      </g>
    </VocabSvgCanvas>
  ),

  'spaghetti': () => (
    <VocabSvgCanvas bg="#fdf7f4">
      <GroundShadow cx={152} cy={162} rx={108} ry={11} />
      {/* Wide Italian ceramic dinner plate */}
      <ellipse cx="148" cy="136" rx="104" ry="26" fill="#ffffff" {...ST} />
      <ellipse cx="148" cy="136" rx="82" ry="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Mound of coiled golden spaghetti strands */}
      <path
        d="M 80 134 C 82 96 110 80 148 80 C 186 80 214 96 216 134 C 194 146 102 146 80 134 Z"
        fill="#fbbf24"
        {...ST}
      />
      {[
        'M 90 126 Q 118 106 148 122 T 204 124',
        'M 96 114 Q 128 96 162 112 T 198 112',
        'M 86 132 Q 124 122 158 134 T 208 130',
      ].map((d, idx) => (
        <path key={idx} d={d} stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
      ))}

      {/* Rich red tomato marinara sauce & meatballs on top */}
      <path
        d="M 106 98 C 110 80 186 80 190 98 C 194 112 178 118 168 112 C 158 120 138 120 128 112 C 118 118 102 112 106 98 Z"
        fill="#dc2626"
        {...ST}
      />
      <circle cx="134" cy="92" r="11" fill="#7c2d12" {...ST} />
      <circle cx="162" cy="95" r="11" fill="#7c2d12" {...ST} />
      {/* Fresh green garnish */}
      <path d="M 148 82 Q 140 68 152 66 Q 160 72 148 82 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 148 82 Q 162 72 166 80 Q 158 88 148 82 Z" fill="#22c55e" {...ST_THIN} />

      {/* Silver fork twirling spaghetti nest on top right */}
      <g className="vv-box vv-anim-float">
        <line x1="202" y1="74" x2="266" y2="38" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="196" cy="78" rx="16" ry="11" transform="rotate(-28 196 78)" fill="#fde047" {...ST} />
        <path d="M 184 80 Q 196 72 208 78" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'toast': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      <SteamWisps cx={146} topY={28} spread={26} />

      {/* Popping golden toasted slices */}
      <g className="vv-box vv-anim-bounce">
        {/* Back toast slice */}
        <path
          d="M 114 54 L 114 96 L 176 96 L 176 54 C 180 38 164 32 145 32 C 126 32 110 38 114 54 Z"
          fill="#b45309"
          {...ST}
        />
        {/* Front toast slice with golden-brown grill marks & melting butter */}
        <path
          d="M 96 64 L 96 106 L 166 106 L 166 64 C 170 46 152 40 131 40 C 110 40 92 46 96 64 Z"
          fill="#d97706"
          {...ST}
        />
        <path
          d="M 102 66 L 102 102 L 160 102 L 160 66 C 163 52 148 46 131 46 C 114 46 99 52 102 66 Z"
          fill="#f59e0b"
        />
        {/* Toasted diagonal grill marks */}
        <line x1="112" y1="62" x2="122" y2="86" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" opacity="0.6" />
        <line x1="128" y1="58" x2="138" y2="86" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" opacity="0.6" />
        <line x1="144" y1="62" x2="152" y2="84" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" opacity="0.6" />
        {/* Melting square butter pat */}
        <rect x="122" y="64" width="18" height="16" rx="3" transform="rotate(12 131 72)" fill="#fef08a" {...ST_THIN} />
      </g>

      {/* Retro chrome & sky-blue pop-up toaster */}
      <path
        d="M 74 96 C 74 86 84 82 96 82 L 196 82 C 208 82 218 86 218 96 L 222 154 C 222 158 218 160 212 160 L 80 160 C 74 160 70 158 70 154 Z"
        fill="#60a5fa"
        {...ST}
      />
      {/* Chrome top trim & base */}
      <path d="M 80 86 L 212 86" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <rect x="66" y="154" width="160" height="8" rx="4" fill="#cbd5e1" {...ST} />
      {/* Side push-down lever & dial */}
      <rect x="222" y="102" width="8" height="34" rx="3" fill="#e2e8f0" {...ST_THIN} />
      <rect x="220" y="106" width="18" height="8" rx="4" fill="#1e2f47" />
      <circle cx="192" cy="136" r="9" fill="#ffffff" {...ST_THIN} />
      <line x1="192" y1="136" x2="197" y2="131" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Desserts and sweets
     ======================================================================== */

  'cake': () => (
    <VocabSvgCanvas bg="#fef6f8">
      <GroundShadow cx={152} cy={166} rx={88} ry={10} />
      {/* Pedestal cake stand */}
      <path d="M 132 146 L 172 146 L 182 164 L 122 164 Z" fill="#cbd5e1" {...ST} />
      <rect x="68" y="140" width="168" height="8" rx="4" fill="#ffffff" {...ST} />

      {/* Cake sponge body */}
      <rect x="86" y="78" width="132" height="62" rx="8" fill="#fef3c7" {...ST} />
      {/* Strawberry jam middle filling stripe */}
      <line x1="88" y1="112" x2="216" y2="112" stroke="#f43f5e" strokeWidth="5" />

      {/* Glossy pink scalloped frosting drip */}
      <path
        d="M 84 84 C 84 74 94 72 104 72 L 200 72 C 210 72 220 74 220 84 L 220 96 C 212 106 204 92 196 102 C 188 112 178 92 170 100 C 162 108 152 92 142 104 C 132 114 122 92 114 100 C 106 108 94 94 84 98 Z"
        fill="#fb7185"
        {...ST}
      />
      {/* Whipped cream rosettes & strawberries on top */}
      {[106, 136, 168, 198].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy="70" r="8" fill="#ffffff" {...ST_THIN} />
          <path d={`M ${cx - 5} 66 L ${cx} 56 L ${cx + 5} 66 Z`} fill="#e11d48" {...ST_THIN} />
        </g>
      ))}
      {/* Center birthday candle + animated flame */}
      <rect x="148" y="42" width="8" height="30" rx="2" fill="#38bdf8" {...ST_THIN} />
      <line x1="148" y1="50" x2="156" y2="54" stroke="#ffffff" strokeWidth="2" />
      <line x1="148" y1="60" x2="156" y2="64" stroke="#ffffff" strokeWidth="2" />
      <g className="vv-anim-flame" style={{ transformOrigin: '152px 40px' }}>
        <path
          d="M 152 22 C 158 30 159 38 152 40 C 145 38 146 30 152 22 Z"
          fill="#fbbf24"
          stroke="#ea580c"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'candy': () => (
    <VocabSvgCanvas bg="#fdf6fb">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />
      <StarFourPoint cx={66} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={58} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />

      {/* 1. Large spiral lollipop on white stick */}
      <g transform="rotate(-14 112 96)">
        <rect x="109" y="98" width="6" height="62" rx="3" fill="#ffffff" {...ST} />
        <circle cx="112" cy="74" r="34" fill="#ffffff" {...ST} />
        <path d="M 112 40 A 34 34 0 0 1 146 74 L 112 74 Z" fill="#fb7185" />
        <path d="M 146 74 A 34 34 0 0 1 112 108 L 112 74 Z" fill="#fde047" />
        <path d="M 112 108 A 34 34 0 0 1 78 74 L 112 74 Z" fill="#38bdf8" />
        <circle cx="112" cy="74" r="34" fill="none" {...ST} />
        <path
          d="M 112 74 m -4 0 a 4 4 0 1 1 8 0 a 9 9 0 1 1 -18 0 a 15 15 0 1 1 30 0 a 22 22 0 1 1 -44 0"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      {/* 2. Classic twisted-wrapper hard candy bonbon */}
      <g transform="translate(198, 114) rotate(16)">
        {/* Left wrapper fan */}
        <path d="M -24 0 L -46 -16 L -42 0 L -46 16 Z" fill="#a855f7" {...ST} />
        {/* Right wrapper fan */}
        <path d="M 24 0 L 46 -16 L 42 0 L 46 16 Z" fill="#a855f7" {...ST} />
        {/* Center round candy */}
        <ellipse cx="0" cy="0" rx="26" ry="20" fill="#c084fc" {...ST} />
        <path d="M -12 -18 Q 0 0 -12 18" stroke="#f3e8ff" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 12 -18 Q 0 0 12 18" stroke="#f3e8ff" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="-6" cy="-7" rx="6" ry="3" fill="#ffffff" opacity="0.65" />
      </g>

      {/* 3. Glossy fruit drop candy */}
      <circle cx="152" cy="144" r="13" fill="#34d399" {...ST} />
      <circle cx="148" cy="140" r="3.5" fill="#ffffff" opacity="0.8" />
    </VocabSvgCanvas>
  ),

  'cheesecake': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={160} rx={104} ry={11} />
      {/* Dessert plate */}
      <ellipse cx="152" cy="144" rx="104" ry="22" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="144" rx="80" ry="15" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.6" />

      {/* Graham cracker biscuit base layer */}
      <polygon points="84,128 214,142 224,116 214,128 84,116" fill="#b45309" {...ST} />
      <polygon points="84,128 214,142 214,132 84,118" fill="#d97706" {...ST} />

      {/* Creamy pale-gold cheesecake wedge side */}
      <polygon points="84,96 214,110 214,132 84,118" fill="#fef3c7" {...ST} />
      {/* Cheesecake sloped top surface */}
      <path
        d="M 84 96 L 178 64 C 204 72 220 90 214 110 Z"
        fill="#fffbeb"
        {...ST}
      />
      {/* Curved baked outer crust edge on back right */}
      <path
        d="M 178 64 C 204 72 220 90 214 110 L 214 142 C 224 128 224 102 218 86 C 212 72 196 64 178 64 Z"
        fill="#d97706"
        {...ST}
      />

      {/* Glossy ruby strawberry coulis & ripe berry on top */}
      <path
        d="M 122 86 C 138 76 168 74 180 86 C 186 94 174 102 166 96 C 158 106 146 106 142 96 C 132 100 118 94 122 86 Z"
        fill="#e11d48"
        {...ST_THIN}
      />
      <path d="M 152 60 C 142 62 140 78 152 86 C 164 78 162 62 152 60 Z" fill="#f43f5e" {...ST} />
      <path d="M 145 60 L 152 64 L 159 60" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'chocolate': () => (
    <VocabSvgCanvas bg="#fdf7f2">
      <GroundShadow cx={152} cy={162} rx={92} ry={11} />
      {/* Tilted dark-milk chocolate bar */}
      <g transform="translate(144, 96) rotate(-12)">
        {/* Main molded chocolate bar */}
        <rect x="-52" y="-62" width="96" height="124" rx="8" fill="#451a03" {...ST} />
        {/* 2x3 beveled chocolate squares */}
        {[-42, -2].map((bx) =>
          [-52, -16, 20].map((by) => {
            // Leave top-right corner broken off!
            if (bx === -2 && by === -52) return null
            return (
              <g key={`${bx}-${by}`}>
                <rect x={bx} y={by} width="34" height="30" rx="3" fill="#78350f" stroke="#290f02" strokeWidth="1.6" />
                <rect x={bx + 5} y={by + 5} width="24" height="20" rx="2" fill="#92400e" />
                <line x1={bx + 7} y1={by + 7} x2={bx + 20} y2={by + 7} stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            )
          }),
        )}
        {/* Jagged bite/snap edge at top-right */}
        <polygon points="-4,-63 45,-63 45,-20 26,-24 14,-18 2,-26 -4,-20" fill="#fdf7f2" />
        <polyline points="-4,-62 -2,-22 14,-18 26,-24 44,-20" fill="none" {...ST} />

        {/* Crinkly gold foil edge */}
        <polygon points="-56,4 48,-6 48,18 -56,28" fill="#fbbf24" {...ST} />
        <line x1="-38" y1="8" x2="-30" y2="20" stroke="#d97706" strokeWidth="1.8" />
        <line x1="6" y1="2" x2="14" y2="14" stroke="#d97706" strokeWidth="1.8" />

        {/* Red outer wrapper sleeve */}
        <rect x="-56" y="14" width="104" height="54" rx="6" fill="#dc2626" {...ST} />
        <path d="M -38 40 Q -4 30 30 40" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Snapped-off corner chocolate square floating nearby */}
      <g transform="translate(214, 52) rotate(18)" className="vv-box vv-anim-float">
        <rect x="-18" y="-16" width="36" height="32" rx="4" fill="#451a03" {...ST} />
        <rect x="-12" y="-10" width="24" height="20" rx="2" fill="#92400e" />
      </g>
    </VocabSvgCanvas>
  ),

  'cookie': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={158} rx={94} ry={11} />
      {/* Back chocolate-chip cookie */}
      <g transform="translate(46, -12)">
        <circle cx="144" cy="94" r="42" fill="#d97706" {...ST} />
        <circle cx="132" cy="76" r="5.5" fill="#451a03" />
        <circle cx="158" cy="82" r="6" fill="#451a03" />
        <circle cx="168" cy="104" r="5" fill="#451a03" />
      </g>

      {/* Main golden chocolate-chip cookie with organic scalloped bite */}
      <path
        d="M 126 48 C 148 48 164 56 172 68 C 160 72 158 86 168 92 C 162 100 168 112 178 112 C 170 136 150 150 126 150 C 96 150 74 128 74 99 C 74 70 96 48 126 48 Z"
        fill="#f59e0b"
        {...ST}
      />
      {/* Warm baked shading arc */}
      <path d="M 84 114 A 44 44 0 0 0 162 132" stroke="#d97706" strokeWidth="5" strokeLinecap="round" opacity="0.6" />

      {/* Rich dark chocolate chunks */}
      {[
        [104, 72, 6.5], [134, 68, 6], [94, 98, 7], [124, 96, 7.5],
        [148, 108, 6], [104, 124, 6.5], [134, 130, 7], [116, 114, 4.5],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r} fill="#451a03" stroke="#290f02" strokeWidth="1.4" />
          <circle cx={cx - 1.8} cy={cy - 1.8} r={r * 0.28} fill="#92400e" />
        </g>
      ))}

      {/* Cookie crumbs near the bite */}
      <circle cx="182" cy="86" r="3.2" fill="#d97706" {...ST_THIN} />
      <circle cx="192" cy="96" r="2.4" fill="#f59e0b" {...ST_THIN} />
      <circle cx="186" cy="104" r="1.8" fill="#78350f" />
    </VocabSvgCanvas>
  ),

  'cupcake': () => (
    <VocabSvgCanvas bg="#fef6fa">
      <GroundShadow cx={152} cy={164} rx={64} ry={10} />
      {/* Pleated pastel-blue cupcake liner */}
      <polygon points="104,108 200,108 186,158 118,158" fill="#60a5fa" {...ST} />
      {[120, 136, 152, 168, 184].map((lx, idx) => (
        <line
          key={idx}
          x1={lx}
          y1="110"
          x2={152 + (lx - 152) * 0.72}
          y2="156"
          stroke="#2563eb"
          strokeWidth="1.8"
        />
      ))}

      {/* Golden sponge dome peeking above liner */}
      <path d="M 100 108 C 102 92 202 92 204 108 Z" fill="#f59e0b" {...ST} />

      {/* Three-tier swirled pink buttercream frosting */}
      <path
        d="M 96 104 C 92 86 112 80 152 80 C 192 80 212 86 208 104 C 202 114 102 114 96 104 Z"
        fill="#f472b6"
        {...ST}
      />
      <path
        d="M 108 84 C 106 68 124 62 152 62 C 180 62 198 68 196 84 C 188 92 116 92 108 84 Z"
        fill="#fb7185"
        {...ST}
      />
      <path
        d="M 122 66 C 122 50 144 42 152 38 C 162 46 182 50 182 66 C 174 72 130 72 122 66 Z"
        fill="#f472b6"
        {...ST}
      />

      {/* Rainbow sprinkles */}
      {[
        [118, 96, '#fde047', -25], [150, 98, '#38bdf8', 18], [182, 95, '#4ade80', -30],
        [130, 78, '#ffffff', 25], [170, 76, '#fde047', -15], [148, 58, '#38bdf8', 32],
      ].map(([sx, sy, col, rot], i) => (
        <rect
          key={i}
          x={sx - 4}
          y={sy - 1.8}
          width="8"
          height="3.6"
          rx="1.8"
          transform={`rotate(${rot} ${sx} ${sy})`}
          fill={col}
        />
      ))}

      {/* Glossy red cherry & stem on top */}
      <path d="M 154 32 Q 164 16 176 18" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="152" cy="36" r="10.5" fill="#e11d48" {...ST} />
      <circle cx="149" cy="33" r="3" fill="#ffffff" opacity="0.85" />
    </VocabSvgCanvas>
  ),

  'desserts': () => (
    <VocabSvgCanvas bg="#fdf7fa">
      <GroundShadow cx={152} cy={164} rx={114} ry={10} />
      <StarFourPoint cx={54} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={250} cy={44} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />

      {/* Elegant dessert serving platter */}
      <ellipse cx="152" cy="148" rx="116" ry="20" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="148" rx="96" ry="13" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1.6" />

      {/* Item 1 (left): Classic caramel flan / creme pudding */}
      <g transform="translate(88, 122)">
        <polygon points="-24,20 24,20 17,-14 -17,-14" fill="#fde047" {...ST} />
        <path d="M -17 -14 L 17 -14 L 15 -4 Q 6 2 0 -4 Q -8 4 -15 -4 Z" fill="#92400e" {...ST_THIN} />
        <circle cx="0" cy="-18" r="5" fill="#ffffff" {...ST_THIN} />
        <circle cx="0" cy="-23" r="3.5" fill="#e11d48" />
      </g>

      {/* Item 2 (center): Tall berry cream tartlet */}
      <g transform="translate(152, 114)">
        <polygon points="-28,28 28,28 32,8 -32,8" fill="#d97706" {...ST} />
        <path d="M -28 8 C -26 -10 26 -10 28 8 Z" fill="#fffbeb" {...ST} />
        <circle cx="-10" cy="-4" r="8" fill="#e11d48" {...ST_THIN} />
        <circle cx="10" cy="-4" r="8" fill="#e11d48" {...ST_THIN} />
        <circle cx="0" cy="-14" r="9" fill="#f43f5e" {...ST_THIN} />
        <circle cx="-14" cy="4" r="4" fill="#312e81" />
        <circle cx="14" cy="4" r="4" fill="#312e81" />
      </g>

      {/* Item 3 (right): Stacked French macarons */}
      <g transform="translate(216, 126)">
        <rect x="-22" y="4" width="44" height="10" rx="5" fill="#f472b6" {...ST_THIN} />
        <line x1="-20" y1="14" x2="20" y2="14" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="-22" y="15" width="44" height="9" rx="4.5" fill="#f472b6" {...ST_THIN} />

        <g transform="translate(2, -20) rotate(-8)">
          <rect x="-20" y="0" width="40" height="9" rx="4.5" fill="#34d399" {...ST_THIN} />
          <line x1="-18" y1="9.5" x2="18" y2="9.5" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
          <rect x="-20" y="11" width="40" height="8.5" rx="4.2" fill="#34d399" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'fruit salad': () => (
    <VocabSvgCanvas bg="#f5fbf7">
      <GroundShadow cx={152} cy={164} rx={86} ry={10} />
      {/* Colorful cut fruits heaped above the glass bowl */}
      {/* Orange segment */}
      <path d="M 92 98 A 26 26 0 0 1 138 78 L 116 102 Z" fill="#fb923c" stroke="#ea580c" strokeWidth="2.2" />
      {/* Kiwi slice with seeds */}
      <circle cx="174" cy="84" r="22" fill="#84cc16" {...ST} />
      <circle cx="174" cy="84" r="9" fill="#ecfccb" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle
          key={deg}
          cx={174 + Math.cos((deg * Math.PI) / 180) * 12}
          cy={84 + Math.sin((deg * Math.PI) / 180) * 12}
          r="1.4"
          fill="#1e293b"
        />
      ))}
      {/* Golden pineapple chunks */}
      <polygon points="116,96 144,88 148,112 120,116" fill="#facc15" {...ST} />
      <polygon points="184,96 210,104 202,122 178,116" fill="#fde047" {...ST} />
      {/* Red strawberry half */}
      <path d="M 148 70 C 134 72 134 98 152 108 C 170 98 170 72 148 70 Z" fill="#f43f5e" {...ST} />
      <path d="M 148 80 L 148 98" stroke="#fecdd3" strokeWidth="2.5" strokeLinecap="round" />
      {/* Plump blueberries */}
      <circle cx="104" cy="110" r="8" fill="#4338ca" {...ST_THIN} />
      <circle cx="166" cy="108" r="8.5" fill="#3730a3" {...ST_THIN} />
      <circle cx="134" cy="112" r="7.5" fill="#4338ca" {...ST_THIN} />

      {/* Translucent glass bowl wrapping fruit */}
      <path
        d="M 76 106 C 80 148 110 162 152 162 C 194 162 224 148 228 106 Z"
        fill="#dbeafe"
        fillOpacity="0.48"
        {...ST}
      />
      <ellipse cx="152" cy="106" rx="76" ry="12" fill="none" {...ST} />
      {/* Crisp glass specular reflection */}
      <path d="M 92 120 Q 102 144 124 150" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
    </VocabSvgCanvas>
  ),

  'ice cream': () => (
    <VocabSvgCanvas bg="#fdf7fa">
      <GroundShadow cx={152} cy={170} rx={48} ry={8} />
      {/* Crisp waffle cone */}
      <polygon points="118,98 186,98 152,168" fill="#eab676" {...ST} />
      <line x1="126" y1="100" x2="160" y2="150" stroke="#b47b4c" strokeWidth="1.8" />
      <line x1="144" y1="100" x2="168" y2="134" stroke="#b47b4c" strokeWidth="1.8" />
      <line x1="162" y1="100" x2="176" y2="118" stroke="#b47b4c" strokeWidth="1.8" />
      <line x1="178" y1="100" x2="144" y2="150" stroke="#b47b4c" strokeWidth="1.8" />
      <line x1="160" y1="100" x2="136" y2="134" stroke="#b47b4c" strokeWidth="1.8" />
      <line x1="142" y1="100" x2="128" y2="118" stroke="#b47b4c" strokeWidth="1.8" />

      {/* Left scoop: Mint green */}
      <circle cx="130" cy="80" r="24" fill="#6ee7b7" {...ST} />
      {/* Right scoop: Vanilla cream */}
      <circle cx="174" cy="80" r="24" fill="#fef3c7" {...ST} />
      {/* Top center scoop: Strawberry pink */}
      <circle cx="152" cy="52" r="26" fill="#fb7185" {...ST} />
      {/* Scalloped scoop skirt */}
      <path
        d="M 106 96 C 114 106 126 94 134 102 C 142 110 156 94 166 102 C 176 110 190 96 198 96"
        fill="#fb7185"
        {...ST}
      />
      {/* Melting pink drop down cone */}
      <circle cx="136" cy="112" r="4.5" fill="#fb7185" className="vv-anim-drip" />
      {/* Specular shine */}
      <path d="M 138 40 A 16 16 0 0 1 154 32" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </VocabSvgCanvas>
  ),

  'meringue': () => (
    <VocabSvgCanvas bg="#f6f9fd">
      <GroundShadow cx={152} cy={160} rx={100} ry={10} />
      <StarFourPoint cx={82} cy={56} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={62} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Pastel blue dessert plate */}
      <ellipse cx="152" cy="144" rx="102" ry="20" fill="#dbeafe" {...ST} />
      <ellipse cx="152" cy="144" rx="80" ry="13" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />

      {/* Three piped fluted meringue kisses (left, right, center-tall) */}
      {[
        [104, 134, 0.82, '#fff1f2', '#fda4af'],
        [200, 134, 0.82, '#fffbeb', '#fcd34d'],
        [152, 142, 1.08, '#ffffff', '#cbd5e1'],
      ].map(([mx, my, sc, fill, rib], idx) => (
        <g key={idx} transform={`translate(${mx}, ${my}) scale(${sc})`}>
          <path
            d="M -30 0 C -34 -18 -18 -36 -6 -52 C -2 -58 2 -66 -4 -72 C 8 -68 12 -56 12 -48 C 22 -34 34 -18 30 0 C 20 8 -20 8 -30 0 Z"
            fill={fill}
            {...ST}
          />
          {/* Delicate star-tip piping flutes */}
          <path d="M -16 2 C -18 -18 -8 -36 -2 -56" stroke={rib} strokeWidth="2" strokeLinecap="round" />
          <path d="M 0 4 C 0 -16 2 -36 2 -56" stroke={rib} strokeWidth="2" strokeLinecap="round" />
          <path d="M 16 2 C 18 -18 10 -34 4 -52" stroke={rib} strokeWidth="2" strokeLinecap="round" />
          {/* Lightly toasted golden peak blush */}
          <circle cx="-1" cy="-64" r="4" fill="#fde68a" opacity="0.65" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'mousse': () => (
    <VocabSvgCanvas bg="#fdf7f4">
      <GroundShadow cx={152} cy={168} rx={58} ry={9} />
      {/* Crispy rolled wafer pirouette stick */}
      <g transform="rotate(24 184 56)">
        <rect x="178" y="24" width="11" height="58" rx="5.5" fill="#eab676" {...ST} />
        <line x1="179" y1="36" x2="188" y2="42" stroke="#92400e" strokeWidth="2" />
        <line x1="179" y1="50" x2="188" y2="56" stroke="#92400e" strokeWidth="2" />
        <line x1="179" y1="64" x2="188" y2="70" stroke="#92400e" strokeWidth="2" />
      </g>

      {/* Stemmed glass coupe base */}
      <ellipse cx="152" cy="164" rx="34" ry="7" fill="#e2ecf9" {...ST} />
      <rect x="147" y="132" width="10" height="32" rx="4" fill="#dbeafe" {...ST} />

      {/* Layered dark & milk chocolate mousse inside glass bowl */}
      <path
        d="M 96 76 C 98 118 122 136 152 136 C 182 136 206 118 208 76 Z"
        fill="#78350f"
        {...ST}
      />
      {/* Lower dark chocolate mousse layer */}
      <path
        d="M 104 102 C 112 126 130 136 152 136 C 174 136 192 126 200 102 Z"
        fill="#451a03"
      />
      {/* Airy mousse whipped swirl dome on top */}
      <path
        d="M 96 76 C 102 62 198 62 208 76 Z"
        fill="#92400e"
        {...ST}
      />
      {/* Silky whipped cream dollop & chocolate curl */}
      <path
        d="M 126 72 C 126 56 144 48 152 42 C 160 50 178 56 178 72 C 166 78 138 78 126 72 Z"
        fill="#fffbeb"
        {...ST}
      />
      {/* Glass bowl rim & shine */}
      <ellipse cx="152" cy="76" rx="56" ry="10" fill="none" {...ST} />
      <path d="M 110 88 Q 118 114 134 124" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
    </VocabSvgCanvas>
  ),

  'pancakes': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={164} rx={104} ry={11} />
      <SteamWisps cx={152} topY={32} spread={28} />
      {/* Breakfast plate */}
      <ellipse cx="152" cy="148" rx="104" ry="20" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="148" rx="84" ry="13" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.6" />

      {/* Stack of 4 fluffy golden pancakes */}
      {[134, 118, 102, 86].map((py, idx) => (
        <g key={idx}>
          <path
            d={`M 92 ${py} C 92 ${py + 16} 212 ${py + 16} 212 ${py} L 212 ${py - 8} C 212 ${py + 8} 92 ${py + 8} 92 ${py - 8} Z`}
            fill="#fef3c7"
            {...ST}
          />
          <ellipse cx="152" cy={py - 8} rx="60" ry="14" fill="#d97706" {...ST} />
        </g>
      ))}

      {/* Glossy amber maple syrup cascade + animated drip */}
      <path
        d="M 112 76 C 128 68 176 68 192 78 C 196 86 184 94 182 108 C 180 116 172 116 172 104 C 170 92 158 92 156 118 C 155 128 145 128 144 114 C 142 94 128 94 126 106 C 124 114 116 112 116 100 C 116 90 106 84 112 76 Z"
        fill="#b45309"
        stroke="#78350f"
        strokeWidth="1.8"
      />
      <circle cx="150" cy="130" r="4.5" fill="#b45309" className="vv-anim-drip" />

      {/* Square melting butter pat on top */}
      <polygon points="136,72 164,68 170,80 142,84" fill="#fef08a" {...ST} />
    </VocabSvgCanvas>
  ),

  'pie': (uid) => (
    <VocabSvgCanvas bg="#fdf7f2">
      <defs>
        <clipPath id={`${uid}-pie-top`}>
          <ellipse cx="152" cy="104" rx="74" ry="26" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={162} rx={98} ry={11} />
      <SteamWisps cx={152} topY={44} spread={22} />

      {/* Ceramic fluted pie dish */}
      <polygon points="72,110 232,110 214,152 90,152" fill="#e2ecf9" {...ST} />
      <path d="M 90 152 C 116 160 188 160 214 152" fill="#e2ecf9" {...ST} />

      {/* Ruby cherry/apple filling + woven golden lattice strips clipped to pie oval */}
      <ellipse cx="152" cy="104" rx="74" ry="26" fill="#be123c" {...ST} />
      <g clipPath={`url(#${uid}-pie-top)`}>
        <circle cx="126" cy="102" r="7" fill="#e11d48" />
        <circle cx="154" cy="96" r="8" fill="#f43f5e" />
        <circle cx="178" cy="106" r="7" fill="#e11d48" />
        {[-60, -30, 0, 30, 60].map((off, i) => (
          <g key={i}>
            <line
              x1={112 + off}
              y1="70"
              x2={192 + off}
              y2="138"
              stroke="#eab308"
              strokeWidth="9"
            />
            <line
              x1={112 + off}
              y1="70"
              x2={192 + off}
              y2="138"
              stroke="#92400e"
              strokeWidth="1.4"
            />
            <line
              x1={192 + off}
              y1="70"
              x2={112 + off}
              y2="138"
              stroke="#f59e0b"
              strokeWidth="9"
            />
          </g>
        ))}
      </g>

      {/* Scalloped crimped golden pie crust rim */}
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i * Math.PI * 2) / 18
        const cx = 152 + Math.cos(a) * 76
        const cy = 104 + Math.sin(a) * 27
        return <circle key={i} cx={cx.toFixed(1)} cy={cy.toFixed(1)} r="8.5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" />
      })}
      <ellipse cx="152" cy="104" rx="68" ry="21" fill="none" stroke="#92400e" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'sorbet': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={64} ry={9} />
      <StarFourPoint cx={86} cy={54} r={7} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={220} cy={50} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />

      {/* Citrus wheel garnish on rim */}
      <circle cx="200" cy="76" r="18" fill="#fde047" stroke="#eab308" strokeWidth="2.4" />
      <circle cx="200" cy="76" r="13" fill="#fef9c3" />
      <line x1="187" y1="76" x2="213" y2="76" stroke="#eab308" strokeWidth="1.5" />
      <line x1="200" y1="63" x2="200" y2="89" stroke="#eab308" strokeWidth="1.5" />

      {/* Two icy crystalline sorbet scoops (raspberry magenta & mango-citrus gold) */}
      <circle cx="132" cy="84" r="26" fill="#ec4899" {...ST} />
      <polygon points="118,76 130,66 142,78 128,86" fill="#f9a8d4" opacity="0.55" />
      <circle cx="168" cy="86" r="25" fill="#fb923c" {...ST} />
      <polygon points="158,76 172,68 180,82 164,88" fill="#fed7aa" opacity="0.6" />
      {/* Fresh mint leaf on top */}
      <path d="M 148 64 Q 140 46 154 44 Q 162 54 148 64 Z" fill="#10b981" {...ST_THIN} />

      {/* Chilled frosted glass sorbet dish */}
      <ellipse cx="152" cy="162" rx="36" ry="7" fill="#bae6fd" {...ST} />
      <rect x="146" y="136" width="12" height="26" rx="4" fill="#e0f2fe" {...ST} />
      <path
        d="M 92 94 C 98 126 122 138 152 138 C 182 138 206 126 212 94 Z"
        fill="#e0f2fe"
        fillOpacity="0.82"
        {...ST}
      />
      {/* Scalloped wavy glass rim */}
      <path
        d="M 92 94 Q 107 88 122 94 T 152 94 T 182 94 T 212 94"
        stroke="#1e2f47"
        strokeWidth="2.4"
        fill="none"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Herbs, spices, and flavorings
     ======================================================================== */

  'basil': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={164} rx={68} ry={9} />
      {/* Central upright basil stem */}
      <path d="M 152 158 Q 150 104 152 44" stroke="#15803d" strokeWidth="4.2" strokeLinecap="round" />

      {/* Lush cupped smooth-edged sweet Genovese basil leaves */}
      {/* Lower left leaf */}
      <g transform="translate(150, 124) rotate(-42)">
        <path d="M 0 0 C -26 -6 -52 -2 -58 -28 C -46 -48 -14 -42 0 0 Z" fill="#16a34a" {...ST} />
        <path d="M -4 -4 Q -28 -18 -48 -26" stroke="#86efac" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Lower right leaf */}
      <g transform="translate(154, 122) rotate(40)">
        <path d="M 0 0 C 26 -6 52 -2 58 -28 C 46 -48 14 -42 0 0 Z" fill="#22c55e" {...ST} />
        <path d="M 4 -4 Q 28 -18 48 -26" stroke="#bbf7d0" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Mid left leaf */}
      <g transform="translate(151, 88) rotate(-32)">
        <path d="M 0 0 C -22 -8 -44 -6 -48 -28 C -36 -44 -10 -38 0 0 Z" fill="#22c55e" {...ST} />
        <path d="M -4 -4 Q -22 -16 -38 -24" stroke="#bbf7d0" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Mid right leaf */}
      <g transform="translate(153, 86) rotate(32)">
        <path d="M 0 0 C 22 -8 44 -6 48 -28 C 36 -44 10 -38 0 0 Z" fill="#16a34a" {...ST} />
        <path d="M 4 -4 Q 22 -16 38 -24" stroke="#86efac" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Crown pair of young basil leaves */}
      <path d="M 152 54 C 134 40 138 22 152 24 C 166 22 170 40 152 54 Z" fill="#4ade80" {...ST} />
      <line x1="152" y1="50" x2="152" y2="30" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'chili flakes / chilli flakes (UK spelling)': () => (
    <VocabSvgCanvas bg="#fef6f4">
      <GroundShadow cx={188} cy={162} rx={62} ry={9} />
      {/* Tilted spice shaker jar */}
      <g transform="translate(116, 78) rotate(48)">
        <rect x="-26" y="-36" width="52" height="76" rx="10" fill="#ffffff" {...ST} />
        <rect x="-22" y="-12" width="44" height="48" rx="6" fill="#dc2626" />
        {/* Seeds inside jar */}
        <circle cx="-8" cy="4" r="3" fill="#fde047" />
        <circle cx="10" cy="12" r="2.8" fill="#fde047" />
        <circle cx="-4" cy="22" r="3" fill="#fef08a" />
        {/* Red chili emblem band */}
        <rect x="-26" y="-8" width="52" height="22" fill="#fffbeb" {...ST_THIN} />
        <path d="M -10 2 Q 2 10 12 -2 Q 6 -6 -10 2 Z" fill="#ef4444" />
        {/* Perforated shaker cap */}
        <rect x="-22" y="-48" width="44" height="14" rx="5" fill="#ef4444" {...ST} />
      </g>

      {/* Falling crushed red chili flakes & pale seeds */}
      <g className="vv-anim-rain">
        <polygon points="164,104 172,108 166,115" fill="#dc2626" />
        <circle cx="178" cy="116" r="2.8" fill="#fde047" stroke="#b45309" strokeWidth="1" />
        <polygon points="186,102 194,108 188,114" fill="#b91c1c" />
      </g>
      <g className="vv-anim-rain-2">
        <polygon points="172,118 180,122 174,129" fill="#ef4444" />
        <circle cx="192" cy="124" r="2.6" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
      </g>

      {/* Coarse mound of chili flakes & seeds below */}
      <path d="M 144 158 C 156 138 174 134 190 134 C 206 134 224 138 236 158 Z" fill="#b91c1c" {...ST} />
      <polygon points="172,146 180,142 182,150" fill="#ef4444" />
      <polygon points="196,144 205,148 198,154" fill="#f87171" />
      <circle cx="186" cy="146" r="2.8" fill="#fde047" />
      <circle cx="208" cy="152" r="2.6" fill="#fde047" />
      <circle cx="166" cy="152" r="2.6" fill="#fef08a" />
    </VocabSvgCanvas>
  ),

  'chives': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />
      {/* Bundle of long slender tubular green chive blades */}
      {[
        'M 58 142 Q 134 108 228 48',
        'M 62 148 Q 140 116 238 62',
        'M 66 154 Q 148 124 244 78',
        'M 54 136 Q 128 96 212 38',
        'M 72 158 Q 154 132 246 94',
      ].map((d, idx) => (
        <path
          key={idx}
          d={d}
          stroke={idx % 2 === 0 ? '#16a34a' : '#22c55e'}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      ))}
      {/* Signature round purple-pink chive blossom puff on top stalk */}
      <g transform="translate(214, 38)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx={Math.cos((deg * Math.PI) / 180) * 8}
            cy={Math.sin((deg * Math.PI) / 180) * 8}
            rx="6"
            ry="3.5"
            transform={`rotate(${deg} ${Math.cos((deg * Math.PI) / 180) * 8} ${Math.sin((deg * Math.PI) / 180) * 8})`}
            fill="#d946ef"
            stroke="#86198f"
            strokeWidth="1.2"
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#f0abfc" />
      </g>

      {/* Kitchen twine wrap around bundle */}
      <rect x="116" y="106" width="14" height="34" rx="5" transform="rotate(-26 123 123)" fill="#d6a874" {...ST} />

      {/* Freshly snipped hollow green chive rings in foreground */}
      {[
        [182, 146], [198, 152], [212, 142], [226, 150], [192, 138],
      ].map(([rx, ry], idx) => (
        <g key={idx}>
          <ellipse cx={rx} cy={ry} rx="6.5" ry="4.5" fill="#22c55e" stroke="#14532d" strokeWidth="1.8" />
          <ellipse cx={rx} cy={ry} rx="2.6" ry="1.6" fill="#dcfce7" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'cilantro': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={164} rx={72} ry={9} />
      {/* Delicate branching cilantro / coriander stems */}
      <path d="M 152 160 Q 150 116 152 68" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 151 132 Q 124 114 104 94" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 153 126 Q 180 110 200 90" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />

      {/* Fan-shaped scalloped/lobed cilantro leaves (unmistakable pakchi silhouette) */}
      {[
        [102, 90, -38],
        [202, 86, 38],
        [124, 68, -18],
        [180, 68, 18],
        [152, 52, 0],
      ].map(([lx, ly, rot], idx) => (
        <g key={idx} transform={`translate(${lx}, ${ly}) rotate(${rot})`}>
          <path
            d="M 0 18 L -18 4 C -24 -4 -18 -12 -12 -10 C -14 -18 -6 -22 -2 -16 C 0 -24 8 -22 6 -14 C 12 -18 22 -12 16 -4 C 24 -2 22 8 14 8 Z"
            fill={idx % 2 === 0 ? '#22c55e' : '#16a34a'}
            {...ST_THIN}
          />
          <line x1="0" y1="16" x2="0" y2="-8" stroke="#bbf7d0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="0" y1="8" x2="-10" y2="-2" stroke="#bbf7d0" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="0" y1="8" x2="10" y2="-2" stroke="#bbf7d0" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'flavorings': () => (
    <VocabSvgCanvas bg="#fdf8f2">
      <GroundShadow cx={152} cy={162} rx={104} ry={10} />
      {/* Fragrant aroma swirls rising */}
      <SteamWisps cx={152} topY={32} spread={44} color="#a855f7" />

      {/* 1. Left: Dark amber vanilla extract bottle + cured vanilla bean pods */}
      <g transform="translate(88, 108)">
        <rect x="-22" y="-22" width="44" height="62" rx="8" fill="#78350f" {...ST} />
        <rect x="-10" y="-36" width="20" height="16" rx="3" fill="#78350f" {...ST} />
        <rect x="-12" y="-44" width="24" height="10" rx="3" fill="#1e2f47" />
        <rect x="-16" y="-6" width="32" height="30" rx="4" fill="#fef3c7" {...ST_THIN} />
        {/* Vanilla flower icon */}
        <circle cx="0" cy="9" r="4" fill="#f59e0b" />
        {[0, 72, 144, 216, 288].map((d) => (
          <ellipse key={d} cx={Math.cos((d * Math.PI) / 180) * 7} cy={9 + Math.sin((d * Math.PI) / 180) * 7} rx="3.5" ry="2" transform={`rotate(${d} ${Math.cos((d * Math.PI) / 180) * 7} ${9 + Math.sin((d * Math.PI) / 180) * 7})`} fill="#fde68a" />
        ))}
      </g>
      {/* Crossed dark vanilla pods in front */}
      <path d="M 52 154 Q 82 142 114 148" stroke="#451a03" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 58 144 Q 86 154 112 138" stroke="#290f02" strokeWidth="4" strokeLinecap="round" />

      {/* 2. Center: Glass flavoring dropper releasing a fragrant golden drop */}
      <g transform="translate(154, 114)">
        <rect x="-20" y="-14" width="40" height="54" rx="10" fill="#fef08a" {...ST} />
        <rect x="-14" y="2" width="28" height="24" rx="4" fill="#ffffff" {...ST_THIN} />
        <circle cx="0" cy="14" r="7" fill="#facc15" stroke="#eab308" strokeWidth="1.5" />
      </g>
      {/* Floating glass pipette & falling drop */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="154" cy="48" rx="8" ry="12" fill="#f43f5e" {...ST} />
        <rect x="146" y="58" width="16" height="7" rx="2" fill="#e2e8f0" {...ST_THIN} />
        <polygon points="150,65 158,65 155,86 153,86" fill="#fef08a" {...ST_THIN} />
      </g>
      <circle cx="154" cy="92" r="3.5" fill="#f59e0b" className="vv-anim-drip" />

      {/* 3. Right: Cool peppermint/almond essence bottle */}
      <g transform="translate(218, 112)">
        <rect x="-20" y="-18" width="40" height="58" rx="8" fill="#a7f3d0" {...ST} />
        <rect x="-9" y="-32" width="18" height="14" rx="3" fill="#a7f3d0" {...ST} />
        <rect x="-11" y="-40" width="22" height="9" rx="3" fill="#0d9488" {...ST} />
        <rect x="-14" y="-2" width="28" height="26" rx="4" fill="#ffffff" {...ST_THIN} />
        <path d="M 0 18 Q -10 10 0 4 Q 10 10 0 18 Z" fill="#10b981" />
      </g>
    </VocabSvgCanvas>
  ),

  'ginger': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={160} rx={98} ry={11} />
      {/* Knobby branching tan-gold ginger rhizome */}
      <path
        d="M 64 114 C 56 96 74 82 94 88 C 98 68 122 62 136 78 C 148 56 176 58 182 80 C 204 76 222 92 214 112 C 228 122 222 144 200 144 C 184 144 174 134 164 138 C 148 148 122 146 112 134 C 90 142 68 132 64 114 Z"
        fill="#d6a874"
        {...ST}
      />
      {/* Characteristic papery growth-ring striations on ginger skin */}
      <path d="M 88 94 Q 94 112 86 128" stroke="#a87644" strokeWidth="2" strokeLinecap="round" />
      <path d="M 124 82 Q 132 108 120 132" stroke="#a87644" strokeWidth="2" strokeLinecap="round" />
      <path d="M 164 78 Q 170 104 160 130" stroke="#a87644" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="158" cy="68" rx="10" ry="5" fill="#e7c697" {...ST_THIN} />

      {/* Two freshly cut pale-yellow ginger coin slices in front */}
      <g transform="translate(186, 140)">
        <ellipse cx="0" cy="0" rx="22" ry="15" fill="#cfa06b" {...ST} />
        <ellipse cx="0" cy="-2" rx="19" ry="12.5" fill="#fef08a" {...ST_THIN} />
        <ellipse cx="0" cy="-2" rx="11" ry="7" fill="none" stroke="#eab308" strokeWidth="1.4" strokeDasharray="3 3" />
      </g>
      <g transform="translate(222, 146) rotate(12)">
        <ellipse cx="0" cy="0" rx="20" ry="13.5" fill="#cfa06b" {...ST} />
        <ellipse cx="0" cy="-2" rx="17" ry="11" fill="#fef9c3" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'herbs': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={166} rx={104} ry={10} />

      {/* Herb 1 (left): Woody upright rosemary sprigs */}
      <g transform="translate(94, 112)">
        <line x1="0" y1="6" x2="-8" y2="-56" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        {[-10, -22, -34, -46].map((ry, i) => (
          <g key={i}>
            <line x1="-4" y1={ry} x2="-18" y2={ry - 10} stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="-4" y1={ry} x2="10" y2={ry - 12} stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Herb 2 (center): Lush broad-leaf basil/sage */}
      <g transform="translate(152, 112)">
        <line x1="0" y1="6" x2="0" y2="-58" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="-16" cy="-26" rx="16" ry="9" transform="rotate(-28 -16 -26)" fill="#22c55e" {...ST_THIN} />
        <ellipse cx="16" cy="-26" rx="16" ry="9" transform="rotate(28 16 -26)" fill="#16a34a" {...ST_THIN} />
        <ellipse cx="-12" cy="-48" rx="13" ry="7.5" transform="rotate(-24 -12 -48)" fill="#4ade80" {...ST_THIN} />
        <ellipse cx="12" cy="-48" rx="13" ry="7.5" transform="rotate(24 12 -48)" fill="#22c55e" {...ST_THIN} />
      </g>

      {/* Herb 3 (right): Delicate thyme sprigs */}
      <g transform="translate(210, 112)">
        <path d="M -4 6 Q 2 -26 10 -52" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 4 6 Q -6 -24 -12 -48" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
        {[
          [-8, -18], [6, -20], [0, -34], [10, -40], [-12, -36], [8, -50], [-10, -48],
        ].map(([tx, ty], i) => (
          <circle key={i} cx={tx} cy={ty} r="4.5" fill="#34d399" stroke="#065f46" strokeWidth="1.4" />
        ))}
      </g>

      {/* Terracotta windowsill planter box */}
      <rect x="56" y="106" width="192" height="14" rx="5" fill="#ea580c" {...ST} />
      <polygon points="64,120 240,120 228,162 76,162" fill="#c2410c" {...ST} />
      <line x1="78" y1="136" x2="226" y2="136" stroke="#9a3412" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'dill': () => (
    <VocabSvgCanvas bg="#f4fbf7">
      <GroundShadow cx={152} cy={164} rx={72} ry={9} />
      {/* Central slender dill weed stem */}
      <path d="M 136 160 Q 148 106 164 44" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />

      {/* Feathery thread-like pinnate dill fronds */}
      {[
        [142, 132, -48, 1],
        [145, 122, 42, 1],
        [149, 98, -44, 0.9],
        [153, 90, 44, 0.9],
        [158, 68, -38, 0.75],
      ].map(([bx, by, rot, sc], idx) => (
        <g key={idx} transform={`translate(${bx}, ${by}) rotate(${rot}) scale(${sc})`}>
          <line x1="0" y1="0" x2="0" y2="-48" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
          {[-12, -24, -36].map((fy, j) => (
            <g key={j}>
              <line x1="0" y1={fy} x2="-16" y2={fy - 10} stroke="#059669" strokeWidth="1.7" strokeLinecap="round" />
              <line x1="-8" y1={fy - 5} x2="-18" y2={fy - 2} stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1={fy} x2="16" y2={fy - 10} stroke="#059669" strokeWidth="1.7" strokeLinecap="round" />
              <line x1="8" y1={fy - 5} x2="18" y2={fy - 2} stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ))}

      {/* Characteristic yellow dill umbel flower cluster at crown */}
      <g transform="translate(166, 42)">
        {[-22, -11, 0, 11, 22].map((ux, i) => (
          <g key={i}>
            <line x1="0" y1="6" x2={ux} y2="-10" stroke="#16a34a" strokeWidth="1.5" />
            <circle cx={ux} cy="-12" r="3.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'lemongrass': () => (
    <VocabSvgCanvas bg="#f6fbf4">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />
      {/* Long arching grassy green upper blades */}
      <path d="M 118 118 Q 178 82 246 38" stroke="#65a30d" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 124 126 Q 186 96 254 60" stroke="#84cc16" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 112 110 Q 168 68 228 28" stroke="#4d7c0f" strokeWidth="5.5" strokeLinecap="round" />

      {/* Bulbous ivory-pale-green fibrous lower lemongrass stalks */}
      <g transform="rotate(-30 104 126)">
        <path d="M 52 118 C 52 108 82 108 136 113 L 136 123 C 82 128 52 128 52 118 Z" fill="#ecfccb" {...ST} />
        <path d="M 56 132 C 56 122 86 122 140 127 L 140 137 C 86 142 56 142 56 132 Z" fill="#fef9c3" {...ST} />
        {/* Twine tie */}
        <rect x="114" y="109" width="8" height="32" rx="3" fill="#b47b4c" {...ST_THIN} />
      </g>

      {/* Sliced diagonal lemongrass cross-section rings (ivory + lavender core) */}
      {[
        [184, 142],
        [214, 148],
        [202, 130],
      ].map(([sx, sy], i) => (
        <g key={i} transform={`translate(${sx}, ${sy}) rotate(-15)`}>
          <ellipse cx="0" cy="0" rx="13" ry="9" fill="#ecfccb" {...ST} />
          <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#fef9c3" stroke="#a855f7" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="2.5" fill="#d8b4fe" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'mint': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={164} rx={72} ry={9} />
      {/* Cool minty sparkle stars */}
      <StarFourPoint cx={82} cy={58} r={7} fill="#2dd4bf" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={68} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Mint stem */}
      <path d="M 142 156 Q 150 112 156 54" stroke="#059669" strokeWidth="4" strokeLinecap="round" />

      {/* Pointed saw-toothed (serrated) spearmint leaves with crisp herringbone veins */}
      {[
        [146, 122, -48, 1.05],
        [150, 118, 46, 1.05],
        [153, 84, -36, 0.88],
        [155, 82, 38, 0.88],
      ].map(([mx, my, rot, sc], idx) => (
        <g key={idx} transform={`translate(${mx}, ${my}) rotate(${rot}) scale(${sc})`}>
          <path
            d="M 0 0 L -10 -8 L -8 -14 L -16 -22 L -12 -28 L -16 -38 L -8 -44 L 0 -56 L 8 -44 L 16 -38 L 12 -28 L 16 -22 L 8 -14 L 10 -8 Z"
            fill={idx % 2 === 0 ? '#10b981' : '#059669'}
            {...ST}
          />
          <line x1="0" y1="-4" x2="0" y2="-48" stroke="#a7f3d0" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="0" y1="-16" x2="-8" y2="-24" stroke="#a7f3d0" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="0" y1="-16" x2="8" y2="-24" stroke="#a7f3d0" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="0" y1="-30" x2="-7" y2="-38" stroke="#a7f3d0" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="0" y1="-30" x2="7" y2="-38" stroke="#a7f3d0" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
      {/* Crown mint bud */}
      <polygon points="156,58 148,42 156,28 164,42" fill="#34d399" {...ST} />
    </VocabSvgCanvas>
  ),

  'parsley': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={164} rx={76} ry={9} />
      {/* Branching crisp green parsley stems */}
      <path d="M 152 162 L 152 72" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 152 136 L 106 96" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <path d="M 152 132 L 198 94" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />

      {/* Characteristic 3-pointed deeply cleft triangular flat-leaf parsley leaflets */}
      {[
        [104, 94, -40],
        [198, 92, 40],
        [152, 68, 0],
      ].map(([px, py, rot], idx) => (
        <g key={idx} transform={`translate(${px}, ${py}) rotate(${rot})`}>
          {/* Left lobe */}
          <polygon
            points="-2,4 -28,-2 -22,-10 -30,-16 -18,-20 -14,-12 -6,-8"
            fill="#16a34a"
            {...ST_THIN}
          />
          {/* Right lobe */}
          <polygon
            points="2,4 28,-2 22,-10 30,-16 18,-20 14,-12 6,-8"
            fill="#16a34a"
            {...ST_THIN}
          />
          {/* Center top lobe */}
          <polygon
            points="0,2 -14,-16 -8,-22 -12,-32 0,-40 12,-32 8,-22 14,-16"
            fill="#22c55e"
            {...ST_THIN}
          />
          <line x1="0" y1="2" x2="0" y2="-30" stroke="#bbf7d0" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'pepper': () => (
    <VocabSvgCanvas bg="#fdf8f2">
      <GroundShadow cx={152} cy={164} rx={88} ry={10} />
      {/* Classic turned-wood pepper mill grinder */}
      <g transform="translate(122, 92)">
        {/* Brass finial knob */}
        <circle cx="0" cy="-64" r="6.5" fill="#fbbf24" {...ST} />
        {/* Turned top cap */}
        <path d="M -22 -40 C -24 -56 24 -56 22 -40 Z" fill="#92400e" {...ST} />
        <rect x="-24" y="-40" width="48" height="8" rx="4" fill="#b45309" {...ST} />
        {/* Hourglass wooden body */}
        <path
          d="M -18 -32 C -12 -6 -12 16 -24 44 L 24 44 C 12 16 12 -6 18 -32 Z"
          fill="#a16207"
          {...ST}
        />
        {/* Flared grinder base */}
        <rect x="-26" y="44" width="52" height="14" rx="5" fill="#78350f" {...ST} />
        {/* Wood highlight */}
        <path d="M -10 -26 C -6 -2 -6 18 -14 38" stroke="#eab308" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
      </g>

      {/* Whole dark peppercorns + freshly cracked pepper specks */}
      {[
        [180, 148, 5.5], [196, 154, 5], [208, 146, 5.5],
        [190, 140, 4.8], [220, 152, 5],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#1e293b" stroke="#0f172a" strokeWidth="1.4" />
          <circle cx={cx - 1.5} cy={cy - 1.5} r="1.4" fill="#64748b" />
        </g>
      ))}
      {/* Cracked pepper scatter */}
      <g className="vv-anim-rain">
        <circle cx="164" cy="134" r="2" fill="#1e293b" />
        <circle cx="174" cy="128" r="1.8" fill="#334155" />
        <circle cx="158" cy="144" r="1.8" fill="#0f172a" />
      </g>
    </VocabSvgCanvas>
  ),

  'salt': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={186} cy={162} rx={68} ry={9} />
      {/* Tilted ribbed glass salt shaker with silver dome cap */}
      <g transform="translate(114, 78) rotate(46)">
        <path
          d="M -22 -28 L 22 -28 L 27 32 Q 28 38 22 38 L -22 38 Q -28 38 -27 32 Z"
          fill="#ffffff"
          {...ST}
        />
        <polygon points="-21,0 21,-8 25,35 -25,35" fill="#f1f5f9" />
        <line x1="-10" y1="-22" x2="-12" y2="32" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        <line x1="0" y1="-22" x2="0" y2="32" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="-22" x2="12" y2="32" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        {/* Perforated chrome dome cap */}
        <path d="M -22 -28 C -22 -48 22 -48 22 -28 Z" fill="#cbd5e1" {...ST} />
        <rect x="-24" y="-31" width="48" height="7" rx="3" fill="#94a3b8" {...ST_THIN} />
      </g>

      {/* Falling white crystalline salt grains */}
      <g className="vv-anim-rain">
        <rect x="164" y="102" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
        <rect x="178" y="110" width="4" height="4" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
        <rect x="190" y="100" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
      </g>
      <g className="vv-anim-rain-2">
        <rect x="172" y="118" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
        <rect x="186" y="122" width="4" height="4" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
      </g>

      {/* Sparkling white salt mound + enlarged cubic salt crystals */}
      <path d="M 142 158 C 156 136 176 130 194 130 C 212 130 232 136 246 158 Z" fill="#ffffff" {...ST} />
      <rect x="228" y="144" width="12" height="12" rx="2" fill="#f8fafc" {...ST_THIN} />
      <rect x="242" y="148" width="10" height="10" rx="1.5" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'spices': () => (
    <VocabSvgCanvas bg="#fdf7f0">
      <GroundShadow cx={152} cy={164} rx={108} ry={11} />
      {/* 1. Bowl of vibrant burnt-orange turmeric/paprika spice cone */}
      <g transform="translate(106, 122)">
        <path d="M -38 0 L 0 -34 L 38 0 Z" fill="#ea580c" {...ST} />
        <path d="M -18 -16 L 0 -34 L 14 -18 Z" fill="#f97316" />
        <path d="M -42 0 C -40 26 -22 34 0 34 C 22 34 40 26 42 0 Z" fill="#78350f" {...ST} />
      </g>

      {/* 2. Rolled cinnamon bark sticks */}
      <g transform="translate(198, 134) rotate(-18)">
        <rect x="-36" y="-8" width="72" height="12" rx="6" fill="#b45309" {...ST} />
        <circle cx="34" cy="-2" r="5" fill="#78350f" {...ST_THIN} />
        <rect x="-32" y="2" width="72" height="12" rx="6" transform="rotate(14 4 8)" fill="#92400e" {...ST} />
      </g>

      {/* 3. Whole 8-pointed Star Anise (iconic spice geometry!) */}
      <g transform="translate(202, 78)">
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-15"
            rx="5.5"
            ry="13"
            transform={`rotate(${i * 45})`}
            fill="#7c2d12"
            {...ST_THIN}
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* 4. Green cardamom pods */}
      <ellipse cx="148" cy="150" rx="9" ry="5" transform="rotate(-20 148 150)" fill="#84cc16" {...ST_THIN} />
      <ellipse cx="164" cy="154" rx="9" ry="5" transform="rotate(16 164 154)" fill="#65a30d" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'sugar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />
      <StarFourPoint cx={224} cy={76} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Porcelain sugar bowl with lid & silver spoon */}
      <g transform="translate(116, 114)">
        {/* Side handles */}
        <path d="M -44 -6 C -58 -6 -58 14 -42 16" stroke="#1e2f47" strokeWidth="3" fill="none" />
        <path d="M 44 -6 C 58 -6 58 14 42 16" stroke="#1e2f47" strokeWidth="3" fill="none" />
        {/* Spoon sticking out */}
        <line x1="18" y1="-22" x2="48" y2="-48" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        {/* White sugar mound peeking out */}
        <ellipse cx="0" cy="-16" rx="38" ry="12" fill="#ffffff" {...ST_THIN} />
        {/* Bowl body */}
        <path d="M -44 -14 C -44 26 -24 42 0 42 C 24 42 44 26 44 -14 Z" fill="#60a5fa" {...ST} />
        <path d="M -34 4 Q 0 14 34 4" stroke="#dbeafe" strokeWidth="3" strokeLinecap="round" />
        {/* Domed lid tilted slightly */}
        <g transform="translate(-8, -28) rotate(-14)">
          <path d="M -34 6 C -30 -16 30 -16 34 6 Z" fill="#93c5fd" {...ST} />
          <circle cx="0" cy="-14" r="6" fill="#ffffff" {...ST} />
        </g>
      </g>

      {/* Crisp stacked 3D white sugar cubes in foreground right */}
      {[
        [182, 134],
        [208, 134],
        [195, 112],
      ].map(([qx, qy], idx) => (
        <g key={idx}>
          <rect x={qx} y={qy} width="22" height="22" rx="3" fill="#ffffff" {...ST} />
          <polygon points={`${qx},${qy} ${qx + 7},${qy - 6} ${qx + 29},${qy - 6} ${qx + 22},${qy}`} fill="#f8fafc" {...ST_THIN} />
          <polygon points={`${qx + 22},${qy} ${qx + 29},${qy - 6} ${qx + 29},${qy + 16} ${qx + 22},${qy + 22}`} fill="#e2e8f0" {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Sauces, spreads, and cooking ingredients
     ======================================================================== */

  'butter': () => (
    <VocabSvgCanvas bg="#fdf9f0">
      <GroundShadow cx={152} cy={160} rx={108} ry={11} />
      {/* Porcelain butter dish platter */}
      <ellipse cx="152" cy="138" rx="108" ry="24" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="138" rx="86" ry="16" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* 3D rectangular block of creamy yellow butter */}
      <g transform="translate(80, 74)">
        {/* Top face */}
        <polygon points="0,16 86,0 120,16 34,32" fill="#fef08a" {...ST} />
        {/* Left front face */}
        <polygon points="0,16 34,32 34,64 0,48" fill="#fde047" {...ST} />
        {/* Long right face */}
        <polygon points="34,32 120,16 120,48 34,64" fill="#facc15" {...ST} />
      </g>

      {/* Two sliced square pats of butter leaning in front */}
      <g transform="translate(178, 108)">
        <polygon points="0,8 22,2 30,28 8,34" fill="#fef08a" {...ST} />
        <polygon points="16,14 38,8 46,34 24,40" fill="#fde047" {...ST} />
      </g>

      {/* Silver butter spreader knife with soft butter curl */}
      <g transform="rotate(-12 132 146)">
        <path d="M 56 146 L 128 142 C 136 142 138 152 126 154 L 56 152 Z" fill="#cbd5e1" {...ST_THIN} />
        <rect x="40" y="144" width="26" height="10" rx="5" fill="#60a5fa" {...ST_THIN} />
        <path d="M 102 142 Q 114 134 124 142" fill="#fef08a" stroke="#eab308" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'chutney': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={164} rx={92} ry={10} />
      {/* Faceted preserve jar filled with chunky golden-spice mango chutney */}
      <g transform="translate(132, 108)">
        <rect x="-40" y="-34" width="80" height="84" rx="14" fill="#d97706" {...ST} />
        {/* Chunky diced mango, ruby chili flecks, & mustard seeds visible inside */}
        <rect x="-26" y="-18" width="12" height="10" rx="2" fill="#fde047" />
        <rect x="12" y="-14" width="13" height="11" rx="2" fill="#facc15" />
        <rect x="-20" y="20" width="14" height="10" rx="2" fill="#fde047" />
        <rect x="8" y="24" width="12" height="10" rx="2" fill="#fbbf24" />
        <circle cx="-12" cy="8" r="3" fill="#dc2626" />
        <circle cx="22" cy="8" r="3" fill="#dc2626" />
        <circle cx="0" cy="-22" r="2.2" fill="#451a03" />
        <circle cx="-24" cy="36" r="2.2" fill="#451a03" />

        {/* Decorative diamond emblem label with mango & spice leaf */}
        <polygon points="0,-16 24,8 0,32 -24,8" fill="#fffbeb" {...ST_THIN} />
        <path d="M -6 12 C -10 2 0 -4 8 2 C 12 8 4 18 -6 12 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.4" />
        <path d="M 4 0 Q 10 -6 14 -2" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />

        {/* Ruffled cloth jar topper tied with cord */}
        <path
          d="M -44 -34 C -46 -48 46 -48 44 -34 L 48 -24 Q 32 -30 16 -24 Q 0 -30 -16 -24 Q -32 -30 -48 -24 Z"
          fill="#fb923c"
          {...ST}
        />
        <line x1="-42" y1="-34" x2="42" y2="-34" stroke="#78350f" strokeWidth="3" />
      </g>

      {/* Small bowl/spoon of chunky chutney & fresh mango slice on right */}
      <path d="M 192 146 C 196 126 240 126 244 146 Z" fill="#f59e0b" {...ST} />
      <path d="M 188 146 C 192 162 244 162 248 146 Z" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  'condiments': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={10} />
      {/* Center metal wire handle of diner condiment caddy */}
      <path d="M 144 120 L 144 32 A 8 8 0 0 1 160 32 L 160 120" stroke="#64748b" strokeWidth="3.5" fill="none" />

      {/* 1. Left: Red Ketchup squeeze bottle */}
      <g transform="translate(96, 102)">
        <polygon points="-5,-48 5,-48 8,-34 -8,-34" fill="#dc2626" {...ST_THIN} />
        <rect x="-12" y="-34" width="24" height="8" rx="3" fill="#ffffff" {...ST_THIN} />
        <rect x="-22" y="-26" width="44" height="76" rx="10" fill="#ef4444" {...ST} />
        <circle cx="0" cy="10" r="12" fill="#ffffff" {...ST_THIN} />
        <circle cx="0" cy="11" r="6.5" fill="#dc2626" />
        <path d="M -3 4 L 0 6 L 3 4" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 2. Middle-Right: Yellow Mustard squeeze bottle */}
      <g transform="translate(152, 106)">
        <polygon points="-5,-48 5,-48 8,-34 -8,-34" fill="#eab308" {...ST_THIN} />
        <rect x="-12" y="-34" width="24" height="8" rx="3" fill="#eab308" {...ST_THIN} />
        <rect x="-21" y="-26" width="42" height="72" rx="10" fill="#facc15" {...ST} />
        <polygon points="0,-2 12,10 0,22 -12,10" fill="#ffffff" {...ST_THIN} />
        <path d="M -5 10 Q 0 5 5 10 T 0 15" stroke="#ca8a04" strokeWidth="2" fill="none" />
      </g>

      {/* 3. Right: Green Relish / Sauce jar */}
      <g transform="translate(208, 114)">
        <rect x="-18" y="-32" width="36" height="10" rx="3" fill="#cbd5e1" {...ST} />
        <rect x="-22" y="-22" width="44" height="60" rx="9" fill="#22c55e" {...ST} />
        <rect x="-15" y="-4" width="30" height="24" rx="4" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="0" cy="8" rx="8" ry="4.5" transform="rotate(-20 0 8)" fill="#15803d" />
      </g>

      {/* Diner caddy basket front rail */}
      <rect x="62" y="126" width="180" height="32" rx="8" fill="#cbd5e1" fillOpacity="0.45" {...ST} />
      <line x1="62" y1="142" x2="242" y2="142" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'honey': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={142} cy={164} rx={78} ry={10} />
      {/* Hexagonal golden glass honey pot */}
      <g transform="translate(132, 114)">
        <polygon points="-34,-34 34,-34 46,4 34,44 -34,44 -46,4" fill="#f59e0b" {...ST} />
        <polygon points="-30,-28 30,-28 40,4 30,38 -30,38 -40,4" fill="#fbbf24" />
        {/* Hexagonal honeycomb cells on front */}
        {[
          [0, -4], [-13, 4], [13, 4], [0, 12],
        ].map(([hx, hy], idx) => (
          <polygon
            key={idx}
            points={`${hx},${hy - 8} ${hx + 7},${hy - 4} ${hx + 7},${hy + 4} ${hx},${hy + 8} ${hx - 7},${hy + 4} ${hx - 7},${hy - 4}`}
            fill="#fef08a"
            stroke="#b45309"
            strokeWidth="1.5"
          />
        ))}
        <rect x="-30" y="-44" width="60" height="11" rx="4" fill="#d97706" {...ST} />
      </g>

      {/* Grooved wooden honey dipper above pot + dripping golden honey */}
      <g transform="translate(184, 52) rotate(-22)">
        <rect x="-3" y="-36" width="6" height="46" rx="3" fill="#cfa06b" {...ST_THIN} />
        {[-6, 0, 6, 12].map((gy, i) => (
          <ellipse key={i} cx="0" cy={gy} rx={i === 1 || i === 2 ? 14 : 10} ry="3.5" fill="#eab676" {...ST_THIN} />
        ))}
      </g>
      <path d="M 188 68 C 194 74 184 82 188 90" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M 188 96 C 193 103 193 110 188 110 C 183 110 183 103 188 96 Z"
        fill="#f59e0b"
        stroke="#b45309"
        strokeWidth="1.4"
        className="vv-anim-drip"
      />

      {/* Cute striped honeybee hovering */}
      <g className="vv-box vv-anim-float" transform="translate(230, 74)">
        <ellipse cx="-3" cy="-9" rx="7" ry="4.5" transform="rotate(-25 -3 -9)" fill="#e0f2fe" {...ST_THIN} />
        <ellipse cx="4" cy="-9" rx="7" ry="4.5" transform="rotate(25 4 -9)" fill="#e0f2fe" {...ST_THIN} />
        <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#facc15" {...ST_THIN} />
        <line x1="-3" y1="-7" x2="-3" y2="7" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="3" y1="-7" x2="3" y2="7" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'jam': () => (
    <VocabSvgCanvas bg="#fef6f7">
      <GroundShadow cx={152} cy={164} rx={88} ry={10} />
      {/* Plump round glass jar of ruby strawberry jam */}
      <g transform="translate(136, 108)">
        <rect x="-42" y="-32" width="84" height="82" rx="18" fill="#be123c" {...ST} />
        <rect x="-36" y="-26" width="72" height="70" rx="14" fill="#e11d48" />
        {/* Tiny strawberry seed specks */}
        {[
          [-26, -12], [24, -14], [-28, 18], [26, 22], [-18, 34], [18, 36],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="1.6" fill="#fda4af" />
        ))}
        {/* Scalloped white label with red strawberry emblem (zero text) */}
        <rect x="-24" y="-8" width="48" height="36" rx="8" fill="#ffffff" {...ST_THIN} />
        <path d="M 0 2 C -12 4 -10 20 0 24 C 10 20 12 4 0 2 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="1.5" />
        <path d="M -6 1 L 0 5 L 6 1" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />

        {/* Classic red-and-white gingham cloth lid */}
        <path
          d="M -44 -32 C -46 -46 46 -46 44 -32 L 48 -22 Q 24 -28 0 -22 Q -24 -28 -48 -22 Z"
          fill="#fda4af"
          {...ST}
        />
        <line x1="-22" y1="-42" x2="-22" y2="-25" stroke="#e11d48" strokeWidth="3" />
        <line x1="0" y1="-43" x2="0" y2="-23" stroke="#e11d48" strokeWidth="3" />
        <line x1="22" y1="-42" x2="22" y2="-25" stroke="#e11d48" strokeWidth="3" />
      </g>

      {/* Fresh whole strawberry beside the jar */}
      <g transform="translate(212, 144) rotate(16)">
        <path d="M 0 -16 C -16 -14 -14 10 0 18 C 14 10 16 -14 0 -16 Z" fill="#f43f5e" {...ST} />
        <path d="M -8 -16 L 0 -11 L 8 -16" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="-4" cy="-4" r="1.2" fill="#fef08a" />
        <circle cx="4" cy="-2" r="1.2" fill="#fef08a" />
        <circle cx="0" cy="6" r="1.2" fill="#fef08a" />
      </g>
    </VocabSvgCanvas>
  ),

  'ketchup': () => (
    <VocabSvgCanvas bg="#fef6f4">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      {/* Classic long-necked red ketchup bottle */}
      <g transform="translate(116, 98)">
        <rect x="-12" y="-66" width="24" height="12" rx="4" fill="#ffffff" {...ST} />
        <polygon points="-10,-54 10,-54 16,-24 -16,-24" fill="#dc2626" {...ST} />
        <rect x="-15" y="-38" width="30" height="9" rx="2" fill="#ffffff" {...ST_THIN} />
        <path
          d="M -16 -24 C -28 -14 -30 0 -30 18 L -30 52 C -30 58 -24 62 -18 62 L 18 62 C 24 62 30 58 30 52 L 30 18 C 30 0 28 -14 16 -24 Z"
          fill="#ef4444"
          {...ST}
        />
        {/* Keystone white shield label with ripe tomato graphic */}
        <polygon points="-20,-2 20,-2 16,34 -16,34" fill="#ffffff" {...ST_THIN} />
        <circle cx="0" cy="18" r="9.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.4" />
        <path d="M -5 9 L 0 12 L 5 9" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Crispy golden french fries + glossy red ketchup swirl beside bottle */}
      <g transform="translate(202, 138)">
        <rect x="-28" y="-12" width="52" height="10" rx="3" transform="rotate(-14 -2 -7)" fill="#facc15" {...ST_THIN} />
        <rect x="-24" y="0" width="54" height="10" rx="3" transform="rotate(-4 3 5)" fill="#fbbf24" {...ST_THIN} />
        <rect x="-20" y="10" width="50" height="10" rx="3" transform="rotate(6 5 15)" fill="#eab308" {...ST_THIN} />
        {/* Glossy ketchup dollop */}
        <path
          d="M 10 14 C 10 2 38 2 38 14 C 38 22 10 22 10 14 Z"
          fill="#dc2626"
          {...ST}
        />
        <path d="M 18 10 Q 24 6 30 10" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'marmalade': () => (
    <VocabSvgCanvas bg="#fff9f0">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      {/* Translucent glowing orange marmalade jar showing suspended orange-peel strips */}
      <g transform="translate(128, 108)">
        <rect x="-38" y="-44" width="76" height="12" rx="4" fill="#f59e0b" {...ST} />
        <rect x="-42" y="-32" width="84" height="82" rx="14" fill="#fb923c" {...ST} />
        <rect x="-36" y="-26" width="72" height="70" rx="10" fill="#f97316" opacity="0.7" />
        {/* Suspended curls/shreds of citrus rind peel inside marmalade! */}
        <path d="M -28 -16 Q -18 -22 -12 -14" stroke="#9a3412" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 16 -18 Q 26 -12 20 -4" stroke="#9a3412" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M -26 24 Q -16 32 -8 24" stroke="#9a3412" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 14 28 Q 24 22 28 32" stroke="#9a3412" strokeWidth="2.6" strokeLinecap="round" />

        {/* Front label with segmented citrus orange wheel */}
        <rect x="-24" y="-8" width="48" height="34" rx="7" fill="#fffbeb" {...ST_THIN} />
        <circle cx="0" cy="9" r="11" fill="#fb923c" stroke="#ea580c" strokeWidth="1.6" />
        <line x1="-9" y1="9" x2="9" y2="9" stroke="#fffbeb" strokeWidth="1.4" />
        <line x1="0" y1="0" x2="0" y2="18" stroke="#fffbeb" strokeWidth="1.4" />
      </g>

      {/* Fresh cut orange half & curled peel ribbon beside jar */}
      <g transform="translate(212, 138)">
        <path d="M -26 0 A 26 26 0 0 0 26 0 Z" fill="#ea580c" {...ST} />
        <path d="M -21 0 A 21 21 0 0 0 21 0 Z" fill="#fdba74" />
        <line x1="0" y1="0" x2="-14" y2="14" stroke="#fff7ed" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="0" y2="20" stroke="#fff7ed" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="14" y2="14" stroke="#fff7ed" strokeWidth="1.6" />
        {/* Curled orange zest peel */}
        <path d="M 18 18 C 32 18 34 6 24 6 C 18 6 20 14 28 14" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'mayonnaise': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      {/* Wide-mouth jar of rich creamy ivory mayonnaise with blue cap & ribbon */}
      <g transform="translate(126, 108)">
        <rect x="-36" y="-44" width="72" height="13" rx="4" fill="#2563eb" {...ST} />
        <rect x="-42" y="-31" width="84" height="82" rx="16" fill="#fffbeb" {...ST} />
        {/* Blue label band with egg emblem (zero text) */}
        <rect x="-42" y="-6" width="84" height="34" fill="#dbeafe" {...ST_THIN} />
        <ellipse cx="0" cy="11" rx="9" ry="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.8" />
        <circle cx="0" cy="13" r="4.5" fill="#facc15" />
      </g>

      {/* Small bowl holding a velvety whipped ivory mayonnaise swirl peak + spoon */}
      <g transform="translate(212, 138)">
        <line x1="8" y1="-8" x2="36" y2="-32" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
        <path
          d="M -26 2 C -24 -16 -6 -20 0 -28 C 6 -18 24 -16 26 2 Z"
          fill="#fefce8"
          {...ST}
        />
        <path d="M -28 2 C -26 18 26 18 28 2 Z" fill="#3b82f6" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'mustard': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      {/* Iconic pointed-nozzle yellow mustard squeeze bottle */}
      <g transform="translate(116, 104)">
        <polygon points="-6,-64 6,-64 11,-42 -11,-42" fill="#eab308" {...ST} />
        <rect x="-15" y="-42" width="30" height="9" rx="3" fill="#ca8a04" {...ST} />
        <rect x="-30" y="-33" width="60" height="88" rx="14" fill="#facc15" {...ST} />
        {/* Diamond emblem with yellow 4-petal mustard blossom */}
        <polygon points="0,-12 20,10 0,32 -20,10" fill="#fef9c3" {...ST_THIN} />
        {[0, 90, 180, 270].map((d) => (
          <circle
            key={d}
            cx={Math.cos((d * Math.PI) / 180) * 6}
            cy={10 + Math.sin((d * Math.PI) / 180) * 6}
            r="4.2"
            fill="#eab308"
          />
        ))}
        <circle cx="0" cy="10" r="2.5" fill="#854d0e" />
      </g>

      {/* Classic zig-zag squiggle of bright yellow mustard on white plate */}
      <g transform="translate(208, 136)">
        <ellipse cx="0" cy="6" rx="42" ry="18" fill="#ffffff" {...ST} />
        <path
          d="M -24 2 Q -14 -8 -6 4 T 12 4 T 26 6"
          stroke="#eab308"
          strokeWidth="7.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M -24 2 Q -14 -8 -6 4 T 12 4 T 26 6"
          stroke="#fef08a"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'oil (cooking)': () => (
    <VocabSvgCanvas bg="#fdfbf2">
      <GroundShadow cx={152} cy={164} rx={96} ry={10} />
      {/* Tall glass cooking oil bottle with cork & pour spout */}
      <g transform="translate(116, 98)">
        <polygon points="-7,-68 7,-68 9,-54 -9,-54" fill="#cfa06b" {...ST} />
        <rect x="-9" y="-54" width="18" height="24" rx="3" fill="#fef9c3" {...ST} />
        {/* Side curved glass handle */}
        <path d="M -10 -44 C -28 -44 -28 -20 -16 -16" stroke="#1e2f47" strokeWidth="3" fill="none" />
        {/* Bottle body filled with luminous golden oil */}
        <path
          d="M -10 -30 C -26 -20 -28 -6 -28 14 L -28 54 C -28 60 -22 64 -16 64 L 16 64 C 22 64 28 60 28 54 L 28 14 C 28 -6 26 -20 10 -30 Z"
          fill="#eab308"
          {...ST}
        />
        <path d="M -20 -8 L -20 50" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
        {/* Label with olive/cooking leaf & oil drop */}
        <rect x="-18" y="4" width="36" height="34" rx="5" fill="#fffbeb" {...ST_THIN} />
        <path d="M 0 11 C 7 20 7 28 0 28 C -7 28 -7 20 0 11 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
      </g>

      {/* Skillet pan on the right catching a golden cooking-oil droplet */}
      <g transform="translate(204, 144)">
        <ellipse cx="-6" cy="4" rx="36" ry="12" fill="#334155" {...ST} />
        <ellipse cx="-6" cy="5" rx="22" ry="6.5" fill="#eab308" />
        <line x1="28" y1="2" x2="60" y2="-8" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      <path
        d="M 198 100 C 204 108 204 116 198 116 C 192 116 192 108 198 100 Z"
        fill="#eab308"
        stroke="#a16207"
        strokeWidth="1.5"
        className="vv-anim-drip"
      />
    </VocabSvgCanvas>
  ),

  'peanut butter': () => (
    <VocabSvgCanvas bg="#fdf8f1">
      <GroundShadow cx={152} cy={164} rx={96} ry={10} />
      {/* Jar of creamy roasted-tan peanut butter */}
      <g transform="translate(124, 108)">
        <rect x="-36" y="-44" width="72" height="13" rx="4" fill="#dc2626" {...ST} />
        <rect x="-42" y="-31" width="84" height="82" rx="14" fill="#cfa06b" {...ST} />
        {/* Label band with twin-lobed peanut graphic */}
        <rect x="-42" y="-6" width="84" height="34" fill="#fef3c7" {...ST_THIN} />
        <path
          d="M -12 6 C -18 6 -18 18 -10 18 C -4 18 -2 15 2 15 C 6 15 8 18 14 18 C 20 18 20 6 14 6 C 8 6 6 9 2 9 C -2 9 -6 6 -12 6 Z"
          fill="#d6a874"
          stroke="#85532c"
          strokeWidth="1.8"
        />
      </g>

      {/* Whole roasted peanut shells + knife spreading thick peanut butter */}
      <g transform="translate(208, 146) rotate(-14)">
        <path
          d="M -18 -8 C -28 -8 -28 10 -16 10 C -8 10 -4 6 2 6 C 8 6 12 10 20 10 C 30 10 30 -8 18 -8 C 10 -8 6 -4 2 -4 C -4 -4 -10 -8 -18 -8 Z"
          fill="#e7c697"
          {...ST}
        />
        <line x1="-18" y1="1" x2="18" y2="1" stroke="#a87644" strokeWidth="1.4" strokeDasharray="3 3" />
      </g>
      {/* Spreader knife aloft with creamy peanut butter swirl */}
      <g transform="translate(212, 96) rotate(-25)">
        <path d="M -26 -4 L 18 -4 C 24 -4 24 6 16 6 L -26 4 Z" fill="#cbd5e1" {...ST_THIN} />
        <rect x="18" y="-5" width="24" height="10" rx="4" fill="#78350f" {...ST_THIN} />
        <path d="M -22 -4 C -16 -16 2 -14 6 -4 Z" fill="#b47b4c" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'soy sauce': () => (
    <VocabSvgCanvas bg="#fdf8f4">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      {/* Iconic Japanese conical glass soy-sauce dispenser with red pour cap */}
      <g transform="translate(118, 104)">
        {/* Red spout cap */}
        <path
          d="M -16 -40 L -12 -58 C -10 -64 10 -64 12 -58 L 16 -40 Z"
          fill="#dc2626"
          {...ST}
        />
        <path d="M 12 -52 L 26 -56 L 24 -48 L 14 -44 Z" fill="#dc2626" {...ST_THIN} />
        {/* Flared glass bottle filled with dark mahogany soy sauce */}
        <polygon points="-16,-40 16,-40 34,54 -34,54" fill="#e2e8f0" {...ST} />
        <polygon points="-20,-14 20,-14 31,51 -31,51" fill="#290f02" />
        {/* Glossy glass reflection */}
        <line x1="-12" y1="-32" x2="-24" y2="44" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* Gold diamond emblem */}
        <polygon points="0,6 13,19 0,32 -13,19" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        <circle cx="0" cy="19" r="4" fill="#dc2626" />
      </g>

      {/* White porcelain dipping saucer filled with dark soy sauce */}
      <g transform="translate(212, 144)">
        <ellipse cx="0" cy="0" rx="38" ry="14" fill="#ffffff" {...ST} />
        <ellipse cx="0" cy="2" rx="27" ry="8.5" fill="#3b1506" />
        <path d="M -14 0 Q 0 -3 14 0" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'vinegar': () => (
    <VocabSvgCanvas bg="#f6faf7">
      <GroundShadow cx={152} cy={164} rx={92} ry={10} />
      {/* Slender glass cruet bottle of golden-apple / grape vinegar */}
      <g transform="translate(122, 98)">
        <polygon points="-6,-68 6,-68 8,-52 -8,-52" fill="#cfa06b" {...ST} />
        <rect x="-8" y="-52" width="16" height="28" rx="3" fill="#ffffff" {...ST} />
        {/* Teardrop glass cruet bulb */}
        <path
          d="M -8 -24 C -34 -6 -36 28 -26 54 C -22 62 22 62 26 54 C 36 28 34 -6 8 -24 Z"
          fill="#fef3c7"
          {...ST}
        />
        <path
          d="M -29 10 C -33 30 -28 48 -24 54 C -20 60 20 60 24 54 C 28 48 33 30 29 10 Q 0 16 -29 10 Z"
          fill="#f59e0b"
          opacity="0.78"
        />
        {/* Crisp label with purple grape cluster emblem (wine/cider vinegar) */}
        <rect x="-18" y="14" width="36" height="30" rx="6" fill="#ffffff" {...ST_THIN} />
        <circle cx="-4" cy="25" r="3.5" fill="#7c3aed" />
        <circle cx="4" cy="25" r="3.5" fill="#7c3aed" />
        <circle cx="0" cy="31" r="3.5" fill="#6d28d9" />
        <path d="M 0 21 L 3 18" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Salad greens bowl on the right with tangy vinaigrette splash lines */}
      <g transform="translate(212, 138)">
        <ellipse cx="-8" cy="-4" rx="14" ry="8" transform="rotate(-22 -8 -4)" fill="#22c55e" {...ST_THIN} />
        <ellipse cx="10" cy="-6" rx="14" ry="8" transform="rotate(20 10 -6)" fill="#4ade80" {...ST_THIN} />
        <path d="M -30 0 C -28 18 28 18 30 0 Z" fill="#ffffff" {...ST} />
        {/* Tangy sour sparkle lines */}
        <line x1="-18" y1="-22" x2="-24" y2="-30" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="0" y1="-24" x2="0" y2="-34" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="18" y1="-22" x2="24" y2="-30" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(pantry31IllustratedTerms.map(kind => [kind, () => <Pantry31Context kind={kind} />])),
}

export default LESSON_VECTORS
