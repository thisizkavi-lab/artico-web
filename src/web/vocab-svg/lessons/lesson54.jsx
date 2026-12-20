import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

const S = {
  stroke: INK,
  strokeWidth: 2.3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const ST = {
  stroke: INK,
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function PastureBackdrop({ sky = '#eaf4ff', backHill = '#a7f3d0', frontHill = '#6ee7b7', fence = false }) {
  return (
    <g>
      <rect width="304" height="192" fill={sky} />
      <path d="M 0 136 Q 82 112 168 130 T 304 122 L 304 192 L 0 192 Z" fill={backHill} />
      {fence && (
        <g opacity="0.88">
          <rect x="18" y="108" width="268" height="5" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
          <rect x="18" y="121" width="268" height="5" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
          {[32, 78, 124, 170, 216, 262].map((px) => (
            <rect key={px} x={px} y="100" width="8" height="36" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.4" />
          ))}
        </g>
      )}
      <path d="M 0 146 Q 96 132 196 144 T 304 138 L 304 192 L 0 192 Z" fill={frontHill} />
    </g>
  )
}

function CozyFloor({ wall = '#f4f8fd', floor = '#e8eff8', line = '#cbd5e1', y = 144 }) {
  return (
    <g>
      <rect width="304" height={y} fill={wall} />
      <rect x="0" y={y} width="304" height={192 - y} fill={floor} />
      <line x1="0" y1={y} x2="304" y2={y} stroke={line} strokeWidth="2" />
    </g>
  )
}

function EyeDot({ cx, cy, r = 3.1, pupilFill = INK }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={pupilFill} />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.32} r={Math.max(1, r * 0.36)} fill="#ffffff" />
    </g>
  )
}

function PawEmblem({ cx, cy, scale = 1, fill = '#f43f5e', stroke = 'none', strokeWidth = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <ellipse cx="0" cy="3.5" rx="6.5" ry="5" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <ellipse cx="-6.5" cy="-3.5" rx="2.5" ry="3.2" transform="rotate(-18 -6.5 -3.5)" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <ellipse cx="-2.2" cy="-6" rx="2.4" ry="3.3" transform="rotate(-6 -2.2 -6)" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <ellipse cx="2.2" cy="-6" rx="2.4" ry="3.3" transform="rotate(6 2.2 -6)" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <ellipse cx="6.5" cy="-3.5" rx="2.5" ry="3.2" transform="rotate(18 6.5 -3.5)" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  )
}

function HeartBadge({ cx, cy, scale = 1, fill = '#fb7185', stroke = '#be123c', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        <path
          d="M 0 10 C -14 1 -13 -10 -6 -10 C -2 -10 0 -6 0 -4 C 0 -6 2 -10 6 -10 C 13 -10 14 1 0 10 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </g>
    </g>
  )
}

function BoneShape({ cx, cy, scale = 1, rotate = 0, fill = '#fef3c7', stroke = INK }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M -14 -4 A 4.5 4.5 0 1 0 -14 4 L 14 4 A 4.5 4.5 0 1 0 14 -4 A 4.5 4.5 0 1 0 10 -7 L -10 -7 A 4.5 4.5 0 1 0 -14 -4 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>
  )
}

function MusicNote({ cx, cy, color = '#285bcc', className = 'vv-anim-float' }) {
  return (
    <g className={`vv-box ${className}`}>
      <ellipse cx={cx - 4} cy={cy + 6} rx="4.2" ry="3.1" transform={`rotate(-20 ${cx - 4} ${cy + 6})`} fill={color} />
      <path d={`M ${cx - 0.5} ${cy + 5} L ${cx - 0.5} ${cy - 9} Q ${cx + 7} ${cy - 7} ${cx + 6} ${cy - 1}`} fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Pets and common companion animals (17 terms)
     ======================================================================== */
  'pets': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f5f9ff" floor="#e6eef9" y={146} />
      <ellipse cx="152" cy="154" rx="116" ry="18" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      <GroundShadow cx={92} cy={156} rx={34} ry={6} />
      <GroundShadow cx={154} cy={157} rx={26} ry={5} />
      <GroundShadow cx={218} cy={155} rx={28} ry={5.5} />

      {/* Friendly companion dog on left */}
      <g>
        <path d="M 64 134 Q 50 122 54 108" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="88" cy="132" rx="22" ry="20" fill="#f59e0b" {...S} />
        <ellipse cx="92" cy="136" rx="11" ry="13" fill="#fef3c7" />
        <rect x="74" y="138" width="8" height="18" rx="4" fill="#f59e0b" {...S} />
        <rect x="94" y="138" width="8" height="18" rx="4" fill="#f59e0b" {...S} />
        <circle cx="94" cy="102" r="16" fill="#fbbf24" {...S} />
        <path d="M 79 96 C 72 102 72 114 79 116 C 83 116 84 106 83 98 Z" fill="#b45309" {...S} />
        <path d="M 109 96 C 116 102 116 114 109 116 C 105 116 104 106 105 98 Z" fill="#b45309" {...S} />
        <ellipse cx="96" cy="107" rx="7.5" ry="5.5" fill="#fef3c7" {...ST} />
        <ellipse cx="96" cy="105" rx="3.2" ry="2.3" fill={INK} />
        <EyeDot cx={89} cy={99} r={2.4} />
        <EyeDot cx={101} cy={99} r={2.4} />
        <path d="M 82 115 Q 94 120 106 115" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Sleek companion cat in center */}
      <g>
        <path d="M 168 148 C 184 146 186 126 178 118" fill="none" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 138 154 C 136 130 142 116 154 116 C 166 116 172 130 170 154 Z" fill="#94a3b8" {...S} />
        <ellipse cx="154" cy="138" rx="8" ry="11" fill="#f1f5f9" />
        <polygon points="141,98 144,82 152,93" fill="#94a3b8" {...S} />
        <polygon points="167,98 164,82 156,93" fill="#94a3b8" {...S} />
        <circle cx="154" cy="104" r="13.5" fill="#94a3b8" {...S} />
        <EyeDot cx={149} cy={103} r={2.3} />
        <EyeDot cx={159} cy={103} r={2.3} />
        <polygon points="154,108 151.5,105.5 156.5,105.5" fill="#fb7185" />
      </g>

      {/* Goldfish bowl + perched songbird on right */}
      <g>
        <rect x="198" y="136" width="42" height="20" rx="5" fill="#b47b4c" {...S} />
        <circle cx="219" cy="116" r="21" fill="#e0f2fe" stroke={INK} strokeWidth="2.2" />
        <clipPath id={`${uid}-bowl`}>
          <circle cx="219" cy="116" r="19" />
        </clipPath>
        <g clipPath={`url(#${uid}-bowl)`}>
          <rect x="198" y="110" width="42" height="28" fill="#7dd3fc" opacity="0.65" />
          <g className="vv-box vv-anim-wave">
            <polygon points="208,121 201,116 201,126" fill="#f97316" />
            <ellipse cx="217" cy="121" rx="9" ry="5.5" fill="#fb923c" stroke={INK} strokeWidth="1.6" />
            <circle cx="221" cy="119.5" r="1.5" fill={INK} />
          </g>
        </g>
        {/* Songbird perched beside */}
        <g className="vv-box vv-anim-float">
          <ellipse cx="246" cy="84" rx="10" ry="7.5" transform="rotate(-15 246 84)" fill="#38bdf8" {...ST} />
          <circle cx="238" cy="77" r="6.5" fill="#38bdf8" {...ST} />
          <polygon points="231,77 225,79 231,81" fill="#f59e0b" {...ST} />
          <circle cx="237" cy="76" r="1.4" fill={INK} />
        </g>
      </g>

      <HeartBadge cx={154} cy={52} scale={1.25} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'cat': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f8fafc" floor="#ede9fe" line="#ddd6fe" y={150} />
      <GroundShadow cx={152} cy={156} rx={52} ry={8} />

      {/* Gently swaying tail */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '178px 144px' }}>
        <path
          d="M 176 144 C 208 144 222 114 210 92 C 205 84 196 88 200 97 C 207 112 197 132 174 134"
          fill="#f97316"
          {...S}
        />
        <path d="M 206 94 Q 211 98 208 103" stroke="#c2410c" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Seated tabby cat body */}
      <path
        d="M 118 154 C 114 118 126 92 150 92 C 174 92 186 118 182 154 Z"
        fill="#fb923c"
        {...S}
      />
      {/* Cream chest bib */}
      <path d="M 136 102 C 136 126 142 146 150 146 C 158 146 164 126 164 102 Z" fill="#ffedd5" />
      {/* Tabby side stripes */}
      <path d="M 121 116 Q 130 118 133 114" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
      <path d="M 119 128 Q 129 130 133 126" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
      <path d="M 179 116 Q 170 118 167 114" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
      <path d="M 181 128 Q 171 130 167 126" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />

      {/* Front paws */}
      <rect x="133" y="126" width="13" height="29" rx="6.5" fill="#fb923c" {...S} />
      <rect x="154" y="126" width="13" height="29" rx="6.5" fill="#fb923c" {...S} />
      <ellipse cx="139.5" cy="153" rx="8" ry="4.5" fill="#ffedd5" {...S} />
      <ellipse cx="160.5" cy="153" rx="8" ry="4.5" fill="#ffedd5" {...S} />

      {/* Pointed ears */}
      <polygon points="124,66 128,36 145,53" fill="#fb923c" {...S} />
      <polygon points="128,62 131,43 142,54" fill="#fda4af" />
      <polygon points="176,66 172,36 155,53" fill="#fb923c" {...S} />
      <polygon points="172,62 169,43 158,54" fill="#fda4af" />

      {/* Cat head */}
      <ellipse cx="150" cy="72" rx="26" ry="22" fill="#fb923c" {...S} />
      {/* Forehead M tabby marks */}
      <path d="M 143 56 L 146 62 L 150 57 L 154 62 L 157 56" fill="none" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Almond green cat eyes with vertical slit pupils */}
      <ellipse cx="139" cy="71" rx="6" ry="4.8" transform="rotate(-8 139 71)" fill="#bef264" stroke={INK} strokeWidth="1.9" />
      <ellipse cx="139" cy="71" rx="1.7" ry="3.8" fill={INK} />
      <circle cx="137.5" cy="69.5" r="1.1" fill="#ffffff" />

      <ellipse cx="161" cy="71" rx="6" ry="4.8" transform="rotate(8 161 71)" fill="#bef264" stroke={INK} strokeWidth="1.9" />
      <ellipse cx="161" cy="71" rx="1.7" ry="3.8" fill={INK} />
      <circle cx="159.5" cy="69.5" r="1.1" fill="#ffffff" />

      {/* Pink nose, W mouth, and whiskers */}
      <polygon points="150,79 146,75 154,75" fill="#fb7185" stroke={INK} strokeWidth="1.5" />
      <path d="M 150 79 Q 146 84 141 82 M 150 79 Q 154 84 159 82" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      <line x1="128" y1="75" x2="108" y2="72" {...ST} />
      <line x1="128" y1="79" x2="107" y2="80" {...ST} />
      <line x1="172" y1="75" x2="192" y2="72" {...ST} />
      <line x1="172" y1="79" x2="193" y2="80" {...ST} />
    </VocabSvgCanvas>
  ),

  'kitten': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <CozyFloor wall="#fdf4ff" floor="#fce7f3" line="#fbcfe8" y={150} />
      <GroundShadow cx={128} cy={156} rx={36} ry={6.5} />
      <GroundShadow cx={202} cy={156} rx={24} ry={5} />

      {/* Unraveling yarn strand */}
      <path d="M 152 152 Q 168 158 182 148" fill="none" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />

      {/* Tiny short pointed baby tail sticking up */}
      <path d="M 102 136 Q 84 118 90 102" fill="none" stroke={INK} strokeWidth="10.5" strokeLinecap="round" />
      <path d="M 102 136 Q 84 118 90 102" fill="none" stroke="#cbd5e1" strokeWidth="6.2" strokeLinecap="round" />

      {/* Small compact baby body */}
      <ellipse cx="124" cy="136" rx="22" ry="17" fill="#e2e8f0" {...S} />
      <ellipse cx="130" cy="139" rx="11" ry="11" fill="#ffffff" />
      <ellipse cx="112" cy="152" rx="7.5" ry="4.5" fill="#ffffff" {...S} />
      <ellipse cx="134" cy="152" rx="7.5" ry="4.5" fill="#ffffff" {...S} />

      {/* Raised playful batting paw */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '140px 128px' }}>
        <path d="M 138 128 Q 158 118 168 124" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <path d="M 138 128 Q 158 118 168 124" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Oversized baby ears & big round kitten head */}
      <polygon points="103,86 98,54 124,70" fill="#e2e8f0" {...S} />
      <polygon points="106,82 103,61 120,72" fill="#fbcfe8" />
      <polygon points="157,86 164,54 138,70" fill="#e2e8f0" {...S} />
      <polygon points="154,82 159,61 142,72" fill="#fbcfe8" />

      <circle cx="131" cy="94" r="25" fill="#f1f5f9" {...S} />
      {/* Huge shiny baby eyes */}
      <circle cx="120" cy="94" r="6.8" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <circle cx="120" cy="94" r="4" fill={INK} />
      <circle cx="117.8" cy="91.5" r="2.1" fill="#ffffff" />

      <circle cx="143" cy="94" r="6.8" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <circle cx="143" cy="94" r="4" fill={INK} />
      <circle cx="140.8" cy="91.5" r="2.1" fill="#ffffff" />

      <polygon points="131.5,102 128.5,99 134.5,99" fill="#f472b6" />
      <path d="M 131.5 102 Q 128 106 124 104 M 131.5 102 Q 135 106 139 104" fill="none" {...ST} />
      <line x1="108" y1="99" x2="94" y2="97" {...ST} />
      <line x1="108" y1="103" x2="95" y2="104" {...ST} />
      <line x1="154" y1="99" x2="168" y2="97" {...ST} />
      <line x1="154" y1="103" x2="167" y2="104" {...ST} />

      {/* Big pink yarn ball next to tiny kitten for scale */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="202" cy="134" r="21" fill="#f472b6" {...S} />
        <path d="M 185 124 Q 202 116 219 128" fill="none" stroke="#be185d" strokeWidth="2" />
        <path d="M 183 136 Q 204 128 222 140" fill="none" stroke="#be185d" strokeWidth="2" />
        <path d="M 192 115 Q 206 134 196 153" fill="none" stroke="#fbcfe8" strokeWidth="2" />
        <path d="M 206 114 Q 216 132 208 152" fill="none" stroke="#be185d" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'dog': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={150} cy={159} rx={64} ry={8.5} />

      {/* Wagging golden tail */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '104px 106px' }}>
        <path d="M 106 108 C 82 98 72 78 80 68 C 86 62 94 72 94 84 C 95 94 102 100 108 104 Z" fill="#d97706" {...S} />
      </g>

      {/* Back legs */}
      <rect x="108" y="118" width="13" height="38" rx="6" fill="#d97706" {...S} />
      <rect x="172" y="118" width="13" height="38" rx="6" fill="#d97706" {...S} />

      {/* Sturdy adult dog torso */}
      <path
        d="M 102 108 C 102 88 124 84 156 84 C 184 84 196 92 194 110 C 192 126 174 128 148 128 C 122 128 102 124 102 108 Z"
        fill="#f59e0b"
        {...S}
      />
      {/* Chest fluff */}
      <path d="M 176 86 C 196 90 202 108 190 122 C 182 120 176 112 176 86 Z" fill="#fef3c7" />

      {/* Front legs & paws */}
      <rect x="118" y="118" width="14" height="40" rx="6.5" fill="#fbbf24" {...S} />
      <ellipse cx="127" cy="156" rx="9" ry="4.5" fill="#fef3c7" {...S} />
      <rect x="180" y="116" width="14" height="42" rx="6.5" fill="#fbbf24" {...S} />
      <ellipse cx="189" cy="156" rx="9" ry="4.5" fill="#fef3c7" {...S} />

      {/* Neck, red collar & gold tag */}
      <path d="M 172 92 L 184 62 L 206 72 L 194 102 Z" fill="#fbbf24" />
      <path d="M 174 84 Q 190 92 202 82" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      <circle cx="196" cy="92" r="4.5" fill="#fde047" stroke={INK} strokeWidth="1.7" />

      {/* Adult dog head & muzzle */}
      <circle cx="196" cy="58" r="20" fill="#fbbf24" {...S} />
      <path d="M 206 54 L 228 58 C 232 60 232 72 224 74 L 202 72 Z" fill="#fef3c7" {...S} />
      <ellipse cx="227" cy="61" rx="4.8" ry="3.6" fill={INK} />
      {/* Happy smile & pink tongue */}
      <path d="M 208 70 Q 214 78 219 71" fill="#fb7185" stroke={INK} strokeWidth="1.6" />
      <path d="M 204 68 Q 216 72 224 68" fill="none" {...ST} />
      <EyeDot cx={203} cy={53} r={2.9} />

      {/* Floppy golden ear */}
      <path d="M 184 46 C 172 48 168 68 176 78 C 183 82 191 72 190 56 Z" fill="#b45309" {...S} />
    </VocabSvgCanvas>
  ),

  'puppy': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <CozyFloor wall="#fffbeb" floor="#fef3c7" line="#fde68a" y={150} />
      <GroundShadow cx={146} cy={157} rx={44} ry={7} />

      {/* Little wagging tail */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '116px 138px' }}>
        <path d="M 118 138 Q 98 128 102 114" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M 118 138 Q 98 128 102 114" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Roly-poly spotted puppy body */}
      <ellipse cx="144" cy="134" rx="25" ry="20" fill="#ffffff" {...S} />
      <ellipse cx="132" cy="130" rx="9" ry="7" fill="#92400e" />
      {/* Oversized clumsy puppy paws */}
      <ellipse cx="122" cy="151" rx="11" ry="6.5" fill="#ffffff" {...S} />
      <ellipse cx="142" cy="153" rx="10.5" ry="6.5" fill="#ffffff" {...S} />
      <ellipse cx="164" cy="152" rx="10.5" ry="6.5" fill="#ffffff" {...S} />

      {/* Big round puppy head tilted slightly */}
      <g transform="rotate(-7 152 88)">
        {/* One perked-floppy ear, one droopy ear */}
        <path d="M 126 72 C 110 74 106 96 116 106 C 123 108 130 94 130 78 Z" fill="#92400e" {...S} />
        <path d="M 174 68 C 188 60 194 74 184 86 C 178 90 172 80 172 72 Z" fill="#92400e" {...S} />

        <circle cx="152" cy="88" r="27" fill="#ffffff" {...S} />
        {/* Cute brown eye patch */}
        <ellipse cx="139" cy="84" rx="11" ry="10" transform="rotate(-15 139 84)" fill="#b45309" />

        <circle cx="139" cy="85" r="5.5" fill={INK} />
        <circle cx="137" cy="83" r="2" fill="#ffffff" />
        <circle cx="164" cy="85" r="5.5" fill={INK} />
        <circle cx="162" cy="83" r="2" fill="#ffffff" />

        <ellipse cx="152" cy="97" rx="11" ry="8" fill="#f8fafc" {...ST} />
        <ellipse cx="152" cy="94" rx="4.8" ry="3.4" fill={INK} />
        {/* Tiny blep tongue */}
        <path d="M 148 101 C 148 110 156 110 156 101 Z" fill="#fb7185" stroke={INK} strokeWidth="1.6" />
        <path d="M 145 100 Q 152 104 159 100" fill="none" {...ST} />
      </g>

      {/* Chew bone beside puppy */}
      <BoneShape cx={216} cy={148} scale={0.95} rotate={-12} fill="#fde68a" />
    </VocabSvgCanvas>
  ),

  'bird': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <circle cx="152" cy="96" r="68" fill="#cffafe" opacity="0.65" />
      {/* Branch extending from left */}
      <path d="M 16 138 Q 112 124 262 134" fill="none" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <path d="M 196 130 Q 222 112 246 114" fill="none" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 244 114 Q 258 104 266 114 Q 256 122 244 114 Z" fill="#22c55e" {...ST} />
      <path d="M 74 131 Q 58 118 46 124 Q 56 136 74 131 Z" fill="#4ade80" {...ST} />

      {/* Bird legs gripping branch */}
      <line x1="142" y1="114" x2="138" y2="130" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="156" y1="114" x2="154" y2="130" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />

      {/* Songbird body & tail */}
      <g className="vv-box vv-anim-float">
        <polygon points="116,102 74,116 82,126 122,110" fill="#0284c7" {...S} />
        <ellipse cx="146" cy="94" rx="28" ry="22" transform="rotate(-14 146 94)" fill="#38bdf8" {...S} />
        {/* Warm yellow breast */}
        <path d="M 142 82 C 166 80 176 96 164 110 C 152 116 134 112 132 100 Z" fill="#fde047" />
        {/* Layered wing */}
        <path d="M 122 92 C 134 78 158 84 154 98 C 146 106 124 106 116 98 Z" fill="#0ea5e9" {...S} />
        {/* Head & crest */}
        <circle cx="166" cy="72" r="16" fill="#38bdf8" {...S} />
        <path d="M 156 58 Q 160 48 168 56" fill="#0284c7" {...ST} />
        <polygon points="181,70 196,74 181,79" fill="#f59e0b" {...S} />
        <EyeDot cx={169} cy={70} r={2.8} />
      </g>

      <MusicNote cx={210} cy={60} color="#285bcc" className="vv-anim-float" />
      <MusicNote cx={234} cy={46} color="#0d9488" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'fish': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-water)`} />
      {/* Sandy seabed & swaying aquatic plants */}
      <path d="M 0 164 Q 90 152 192 164 T 304 158 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 52 164 Q 42 134 54 112 Q 64 134 56 164" fill="#16a34a" opacity="0.85" />
      <path d="M 64 166 Q 74 140 66 122 Q 56 142 62 166" fill="#22c55e" opacity="0.85" />
      <path d="M 252 162 Q 262 132 248 108 Q 238 134 248 162" fill="#16a34a" opacity="0.85" />

      {/* Swimming fantail goldfish */}
      <g className="vv-box vv-anim-wave">
        {/* Dorsal & pelvic fins */}
        <path d="M 128 74 C 142 46 170 48 176 72 Z" fill="#fdba74" {...S} />
        <path d="M 140 116 C 132 136 148 140 158 120 Z" fill="#fdba74" {...S} />
        <path d="M 172 114 C 168 130 180 132 186 116 Z" fill="#fdba74" {...S} />

        {/* Flowing double fantail */}
        <path
          d="M 114 96 C 84 68 62 72 68 94 C 58 104 74 128 114 104 Z"
          fill="#fed7aa"
          {...S}
        />
        <path d="M 106 96 L 76 84 M 106 100 L 76 112" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" />

        {/* Streamlined fish body */}
        <path
          d="M 110 98 C 122 68 178 66 208 96 C 178 128 122 126 110 98 Z"
          fill="#f97316"
          {...S}
        />
        {/* Specular highlight & gill + scale arcs */}
        <path d="M 134 80 Q 166 74 190 86" fill="none" stroke="#ffedd5" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M 182 82 Q 174 96 182 110" fill="none" {...S} />
        <path d="M 142 88 A 7 7 0 0 1 142 102 M 156 86 A 7 7 0 0 1 156 100 M 149 95 A 7 7 0 0 1 149 109" fill="none" stroke="#c2410c" strokeWidth="1.8" strokeLinecap="round" />
        {/* Pectoral fin */}
        <path d="M 174 102 C 160 108 160 118 176 112 Z" fill="#fed7aa" {...ST} />
        <EyeDot cx={193} cy={92} r={3.6} />
        <path d="M 207 96 L 201 99" {...S} />
      </g>

      {/* Rising bubbles */}
      <circle cx="222" cy="82" r="4.5" fill="#ffffff" opacity="0.8" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-steam" />
      <circle cx="232" cy="64" r="6" fill="#ffffff" opacity="0.8" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-steam-2" />
      <circle cx="220" cy="46" r="3.5" fill="#ffffff" opacity="0.8" stroke="#0284c7" strokeWidth="1.5" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  'ferret': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f8fafc" floor="#e2e8f0" line="#cbd5e1" y={148} />
      <GroundShadow cx={154} cy={155} rx={88} ry={8} />

      {/* Play tunnel on left */}
      <path d="M 28 106 L 82 106 A 14 24 0 0 1 82 154 L 28 154 A 12 24 0 0 1 28 106 Z" fill="#38bdf8" {...S} />
      <ellipse cx="82" cy="130" rx="11" ry="24" fill="#0f172a" stroke={INK} strokeWidth="2.2" />

      {/* Long sinuous arched Mustelid body + dark tail */}
      <path d="M 90 136 C 68 138 56 146 66 150 C 78 154 92 146 100 140" fill="#57534e" {...S} />
      {/* Back legs */}
      <rect x="98" y="136" width="11" height="19" rx="5" fill="#44403c" {...S} />
      <rect x="196" y="136" width="11" height="19" rx="5" fill="#44403c" {...S} />

      {/* High arched slender spine */}
      <path
        d="M 88 136 C 102 86 148 78 178 108 C 194 122 208 118 220 100 L 234 112 C 222 136 200 144 176 134 C 150 112 122 114 106 144 Z"
        fill="#f5ead6"
        {...S}
      />
      {/* Sable brown saddle shading */}
      <path d="M 106 112 C 124 90 152 90 172 112 C 154 106 128 106 106 112 Z" fill="#a8a29e" opacity="0.65" />

      {/* Short front legs */}
      <rect x="108" y="136" width="11" height="20" rx="5" fill="#57534e" {...S} />
      <rect x="206" y="136" width="11" height="20" rx="5" fill="#57534e" {...S} />

      {/* Rounded small ears & sleek head with iconic bandit mask */}
      <circle cx="222" cy="86" r="7" fill="#f5ead6" {...S} />
      <circle cx="242" cy="88" r="7" fill="#f5ead6" {...S} />
      <ellipse cx="236" cy="99" rx="18" ry="13" transform="rotate(8 236 99)" fill="#fef3c7" {...S} />
      {/* Sable bandit mask across eyes */}
      <path d="M 222 96 C 228 90 244 91 249 98 C 244 104 228 103 222 96 Z" fill="#44403c" />
      <EyeDot cx={231} cy={97} r={2.3} />
      <EyeDot cx={244} cy={98} r={2.3} />
      <ellipse cx="253" cy="102" rx="3" ry="2.2" fill="#fb7185" stroke={INK} strokeWidth="1.4" />
      <line x1="246" y1="104" x2="262" y2="102" {...ST} />
      <line x1="246" y1="107" x2="261" y2="108" {...ST} />
    </VocabSvgCanvas>
  ),

  'gerbil': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Warm desert sand substrate */}
      <path d="M 0 144 Q 98 134 196 144 T 304 138 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 0 156 Q 122 146 244 158 T 304 152 L 304 192 L 0 192 Z" fill="#fcd34d" />
      <GroundShadow cx={142} cy={156} rx={48} ry={7} />

      {/* Signature long furred tail with dark tufted brush tip */}
      <path
        d="M 118 144 C 166 156 218 150 246 122"
        fill="none"
        stroke={INK}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 118 144 C 166 156 218 150 246 122"
        fill="none"
        stroke="#d97706"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M 240 128 C 248 112 262 110 258 124 C 254 132 244 132 240 128 Z" fill="#78350f" {...S} />

      {/* Kangaroo-like long hind foot */}
      <ellipse cx="132" cy="153" rx="18" ry="5.5" fill="#fed7aa" {...S} />

      {/* Upright standing desert gerbil body */}
      <path
        d="M 106 144 C 102 114 112 84 132 82 C 150 82 156 108 150 144 Z"
        fill="#d97706"
        {...S}
      />
      {/* White belly */}
      <path d="M 128 90 C 144 92 148 120 142 144 L 124 144 C 122 120 122 96 128 90 Z" fill="#fffbeb" />

      {/* Rounded ears & alert head */}
      <ellipse cx="122" cy="58" rx="7" ry="10" transform="rotate(-14 122 58)" fill="#b45309" {...S} />
      <ellipse cx="138" cy="58" rx="7" ry="10" transform="rotate(10 138 58)" fill="#d97706" {...S} />
      <path d="M 116 74 C 116 58 142 56 154 70 C 158 76 152 86 136 86 C 122 86 116 82 116 74 Z" fill="#f59e0b" {...S} />
      <EyeDot cx={138} cy={70} r={3.2} />
      <circle cx="154" cy="74" r="2.3" fill="#fb7185" />
      <line x1="146" y1="76" x2="166" y2="73" {...ST} />
      <line x1="146" y1="79" x2="165" y2="81" {...ST} />

      {/* Tiny front paws holding a striped sunflower seed */}
      <ellipse cx="146" cy="102" rx="6" ry="4" fill="#fed7aa" {...ST} />
      <path d="M 152 94 C 162 90 166 100 154 104 Z" fill="#334155" stroke={INK} strokeWidth="1.6" />
      <line x1="154" y1="97" x2="161" y2="97" stroke="#f8fafc" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'guinea pig': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <CozyFloor wall="#f0fdf4" floor="#dcfce7" line="#bbf7d0" y={150} />
      <GroundShadow cx={148} cy={156} rx={68} ry={8.5} />

      {/* Plump, rounded, completely tailless tricolor cavy body */}
      <path
        d="M 80 132 C 78 96 106 78 148 78 C 188 78 214 96 214 126 C 214 146 196 152 146 152 C 96 152 80 146 80 132 Z"
        fill="#ffffff"
        {...S}
      />
      {/* Tricolor patches: warm ginger rear & dark chocolate saddle/cheek (clipped by clean paths) */}
      <path
        d="M 80 130 C 79 102 96 84 122 80 C 128 102 120 128 104 150 C 86 148 80 142 80 130 Z"
        fill="#ea580c"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M 148 78 C 178 78 206 90 212 114 C 194 120 172 114 162 96 C 156 86 152 82 148 78 Z"
        fill="#78350f"
        stroke={INK}
        strokeWidth="2.2"
      />

      {/* Short tiny pink feet */}
      <ellipse cx="106" cy="153" rx="9" ry="4.5" fill="#fbcfe8" {...S} />
      <ellipse cx="176" cy="153" rx="9" ry="4.5" fill="#fbcfe8" {...S} />

      {/* Petal-shaped floppy guinea pig ear */}
      <path d="M 174 86 C 164 86 160 100 170 104 C 180 106 184 94 178 88 Z" fill="#fda4af" {...S} />

      {/* Roman nose, bead eye, and whiskers */}
      <EyeDot cx={190} cy={104} r={3.4} />
      <ellipse cx="212" cy="122" rx="3.2" ry="2.6" fill="#fb7185" stroke={INK} strokeWidth="1.5" />
      <path d="M 208 128 Q 204 133 199 130" fill="none" {...ST} />
      <line x1="202" y1="122" x2="224" y2="118" {...ST} />
      <line x1="202" y1="126" x2="224" y2="127" {...ST} />

      {/* Crisp ruffled lettuce leaf & carrot coin being nibbled */}
      <path
        d="M 212 134 C 224 122 246 124 250 138 C 254 150 232 156 216 148 C 208 144 208 138 212 134 Z"
        fill="#4ade80"
        {...S}
      />
      <path d="M 218 141 Q 232 138 242 140" fill="none" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="248" cy="150" r="7" fill="#f97316" {...ST} />
    </VocabSvgCanvas>
  ),

  'hamster': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <CozyFloor wall="#fff7ed" floor="#fed7aa" line="#fdba74" y={152} />
      <GroundShadow cx={116} cy={158} rx={42} ry={6.5} />
      <GroundShadow cx={216} cy={158} rx={36} ry={6} />

      {/* Exercise wheel stand & spinning wheel on right */}
      <path d="M 188 156 L 216 102 L 244 156" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="180" y1="156" x2="252" y2="156" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '216px 102px' }}>
        <circle cx="216" cy="102" r="38" fill="#e0f2fe" fillOpacity="0.45" stroke="#0284c7" strokeWidth="4.5" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="216"
            y1="66"
            x2="216"
            y2="138"
            stroke="#38bdf8"
            strokeWidth="2"
            transform={`rotate(${deg} 216 102)`}
          />
        ))}
        <circle cx="216" cy="102" r="5.5" fill="#0284c7" />
      </g>

      {/* Tiny stubby hamster tail */}
      <circle cx="82" cy="142" r="5" fill="#fbcfe8" {...S} />

      {/* Chubby round golden-and-white Syrian hamster on left */}
      <ellipse cx="116" cy="122" rx="34" ry="32" fill="#f59e0b" {...S} />
      <ellipse cx="118" cy="128" rx="22" ry="24" fill="#ffffff" />

      {/* Round pink-lined ears */}
      <circle cx="94" cy="76" r="9.5" fill="#d97706" {...S} />
      <circle cx="94" cy="76" r="5" fill="#fda4af" />
      <circle cx="138" cy="76" r="9.5" fill="#d97706" {...S} />
      <circle cx="138" cy="76" r="5" fill="#fda4af" />

      {/* Head + puffy stuffed cheeks */}
      <ellipse cx="116" cy="92" rx="26" ry="21" fill="#fbbf24" {...S} />
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="94" cy="99" r="12.5" fill="#fef3c7" {...S} />
        <circle cx="138" cy="99" r="12.5" fill="#fef3c7" {...S} />
      </g>
      <EyeDot cx={106} cy={89} r={2.9} />
      <EyeDot cx={126} cy={89} r={2.9} />
      <polygon points="116,97 113,94 119,94" fill="#fb7185" />
      <path d="M 112 100 Q 116 103 120 100" fill="none" {...ST} />

      {/* Tiny paws holding a snack */}
      <ellipse cx="108" cy="118" rx="6" ry="4" fill="#fbcfe8" {...ST} />
      <ellipse cx="124" cy="118" rx="6" ry="4" fill="#fbcfe8" {...ST} />
      <circle cx="116" cy="116" r="4.5" fill="#92400e" {...ST} />
      <ellipse cx="100" cy="153" rx="8.5" ry="4.5" fill="#fbcfe8" {...S} />
      <ellipse cx="132" cy="153" rx="8.5" ry="4.5" fill="#fbcfe8" {...S} />
    </VocabSvgCanvas>
  ),

  'mouse (animal)': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <CozyFloor wall="#f8fafc" floor="#e2e8f0" line="#cbd5e1" y={148} />
      <GroundShadow cx={128} cy={154} rx={44} ry={6.5} />
      <GroundShadow cx={222} cy={154} rx={28} ry={5.5} />

      {/* Long thin hairless pink curved mouse tail */}
      <path
        d="M 88 142 C 52 146 38 122 54 106 C 66 94 78 106 70 116"
        fill="none"
        stroke="#fda4af"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M 88 142 C 52 146 38 122 54 106"
        fill="none"
        stroke="#be123c"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Small sleek gray house mouse */}
      <ellipse cx="114" cy="149" rx="9" ry="4" fill="#fbcfe8" {...S} />
      <ellipse cx="148" cy="149" rx="8" ry="4" fill="#fbcfe8" {...S} />
      <path
        d="M 86 142 C 84 114 108 102 134 106 C 156 110 172 124 176 138 C 176 146 154 148 124 148 C 96 148 86 146 86 142 Z"
        fill="#94a3b8"
        {...S}
      />
      <path d="M 102 146 C 118 136 144 136 164 145 Z" fill="#e2e8f0" />

      {/* Large round saucer ears */}
      <circle cx="142" cy="102" r="13" fill="#64748b" {...S} />
      <circle cx="142" cy="102" r="8" fill="#fda4af" />
      <circle cx="158" cy="106" r="12" fill="#94a3b8" {...S} />
      <circle cx="158" cy="106" r="7.5" fill="#fda4af" />

      {/* Pointed snout, bead eye & whiskers */}
      <EyeDot cx={158} cy={124} r={2.8} />
      <circle cx="177" cy="136" r="3.4" fill="#fb7185" stroke={INK} strokeWidth="1.5" />
      <line x1="166" y1="133" x2="188" y2="128" {...ST} />
      <line x1="166" y1="137" x2="189" y2="137" {...ST} />
      <line x1="165" y1="140" x2="186" y2="145" {...ST} />

      {/* Classic Swiss cheese wedge with holes */}
      <polygon points="196,150 248,150 248,122" fill="#facc15" {...S} />
      <polygon points="196,150 248,122 228,108 196,136" fill="#fde047" {...S} />
      <rect x="196" y="136" width="52" height="14" opacity="0" />
      <polygon points="196,136 196,150 248,150 248,122" fill="#eab308" {...S} />
      <circle cx="234" cy="138" r="4.5" fill="#ca8a04" />
      <circle cx="216" cy="143" r="3.2" fill="#ca8a04" />
      <ellipse cx="222" cy="122" rx="4" ry="2.2" fill="#eab308" />
    </VocabSvgCanvas>
  ),

  'parrot': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <circle cx="152" cy="92" r="68" fill="#d1fae5" opacity="0.7" />
      {/* Tropical wooden perch & palm leaves */}
      <path d="M 38 126 L 268 126" stroke="#85532c" strokeWidth="8" strokeLinecap="round" />
      <path d="M 232 126 C 254 106 278 112 282 128 C 264 134 246 132 232 126 Z" fill="#16a34a" {...ST} />
      <path d="M 52 126 C 34 108 18 116 22 132 C 36 136 46 132 52 126 Z" fill="#22c55e" {...ST} />

      {/* Long scarlet & blue tail feathers hanging below perch */}
      <polygon points="134,122 118,178 132,182 148,124" fill="#2563eb" {...S} />
      <polygon points="142,122 134,184 148,184 156,122" fill="#ef4444" {...S} />

      {/* Zygodactyl talons gripping perch */}
      <path d="M 140 120 C 138 128 144 132 146 126" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 158 120 C 156 128 162 132 164 126" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />

      {/* Scarlet macaw torso */}
      <path
        d="M 128 84 C 126 56 146 44 164 52 C 178 60 180 96 166 120 L 136 120 C 128 108 128 96 128 84 Z"
        fill="#ef4444"
        {...S}
      />
      {/* Multi-layered red / yellow / blue wing */}
      <path d="M 126 72 C 114 88 118 114 138 120 C 148 106 148 82 126 72 Z" fill="#2563eb" {...S} />
      <path d="M 126 70 C 118 82 122 102 138 106 C 146 94 144 76 126 70 Z" fill="#facc15" {...S} />
      <path d="M 128 66 C 122 76 126 90 138 92 C 144 82 142 70 128 66 Z" fill="#ef4444" {...S} />

      {/* Macaw head, white facial patch & hooked curved beak */}
      <circle cx="156" cy="48" r="18" fill="#ef4444" {...S} />
      <path d="M 156 38 C 168 38 173 48 168 56 C 161 58 154 52 156 38 Z" fill="#ffffff" {...ST} />
      <EyeDot cx={163} cy={46} r={2.6} />

      {/* Iconic curved ivory upper mandible & dark lower mandible */}
      <path d="M 171 42 C 188 42 192 58 182 66 C 180 56 175 52 170 52 Z" fill="#fef3c7" {...S} />
      <path d="M 168 52 C 175 52 178 58 172 62 C 167 60 166 56 168 52 Z" fill="#334155" {...S} />
    </VocabSvgCanvas>
  ),

  'rabbit': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <PastureBackdrop sky="#f0fdf4" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={142} cy={158} rx={52} ry={8} />

      {/* Fluffy white cotton pom-pom tail */}
      <circle cx="94" cy="138" r="11" fill="#ffffff" {...S} />

      {/* Tall upright rabbit ears */}
      <path d="M 142 82 C 132 42 138 20 148 22 C 158 24 158 50 152 82 Z" fill="#e2e8f0" {...S} />
      <path d="M 145 76 C 139 46 143 29 148 30 C 153 31 153 50 149 76 Z" fill="#fda4af" />
      <path d="M 156 82 C 156 42 166 20 176 24 C 184 28 176 54 166 84 Z" fill="#f8fafc" {...S} />
      <path d="M 160 76 C 160 48 167 30 173 32 C 177 35 171 54 164 76 Z" fill="#fda4af" />

      {/* Rounded rabbit body & powerful hind haunch */}
      <path
        d="M 98 140 C 96 108 120 94 148 98 C 170 102 178 122 172 152 L 104 152 Z"
        fill="#f8fafc"
        {...S}
      />
      <ellipse cx="118" cy="136" rx="18" ry="16" fill="#ffffff" {...S} />
      <ellipse cx="128" cy="153" rx="16" ry="5.5" fill="#ffffff" {...S} />
      <rect x="156" y="128" width="11" height="26" rx="5.5" fill="#ffffff" {...S} />
      <ellipse cx="164" cy="153" rx="9" ry="4.5" fill="#ffffff" {...S} />

      {/* Rabbit head, twitching pink nose & whiskers */}
      <ellipse cx="162" cy="92" rx="20" ry="17" fill="#ffffff" {...S} />
      <EyeDot cx={168} cy={88} r={3.1} />
      <polygon points="181,93 177,90 181,88" fill="#fb7185" />
      <path d="M 180 93 Q 176 98 172 96" fill="none" {...ST} />
      <line x1="170" y1="93" x2="190" y2="90" {...ST} />
      <line x1="170" y1="96" x2="189" y2="98" {...ST} />

      {/* Fresh orange carrot with leafy greens */}
      <g transform="translate(216 148) rotate(-16)">
        <path d="M 18 -4 C 28 -14 34 -8 24 0 C 34 2 30 10 18 2" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M -22 2 L 18 -6 C 22 -5 22 5 18 6 Z" fill="#f97316" {...S} />
        <line x1="-2" y1="-2" x2="-2" y2="3" stroke="#c2410c" strokeWidth="1.6" />
        <line x1="8" y1="-4" x2="8" y2="2" stroke="#c2410c" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'gecko': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Warm angled stone/terrarium glass panel showing climbing gecko with adhesive toe pads */}
      <rect x="34" y="18" width="236" height="156" rx="20" fill="#ccfbf1" stroke="#99f6e4" strokeWidth="2.4" />
      <circle cx="82" cy="52" r="24" fill="#ffffff" opacity="0.35" />

      {/* S-curved climbing gecko viewed from angled top-down */}
      <g transform="rotate(-28 152 96)">
        {/* Four splayed limbs with round sticky toe pads! */}
        {[
          { x1: 136, y1: 72, x2: 108, y2: 56, toes: [[100, 50], [102, 58], [108, 64]] },
          { x1: 168, y1: 72, x2: 196, y2: 56, toes: [[204, 50], [202, 58], [196, 64]] },
          { x1: 138, y1: 112, x2: 110, y2: 126, toes: [[102, 122], [104, 130], [112, 134]] },
          { x1: 166, y1: 112, x2: 194, y2: 126, toes: [[202, 122], [200, 130], [192, 134]] },
        ].map((limb, idx) => (
          <g key={idx}>
            <line x1={limb.x1} y1={limb.y1} x2={limb.x2} y2={limb.y2} stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
            <line x1={limb.x1} y1={limb.y1} x2={limb.x2} y2={limb.y2} stroke="#4ade80" strokeWidth="5" strokeLinecap="round" />
            {limb.toes.map(([tx, ty], ti) => (
              <g key={ti}>
                <line x1={limb.x2} y1={limb.y2} x2={tx} y2={ty} stroke="#16a34a" strokeWidth="2.2" />
                <circle cx={tx} cy={ty} r="3.4" fill="#bef264" stroke={INK} strokeWidth="1.5" />
              </g>
            ))}
          </g>
        ))}

        {/* Plump patterned gecko tail + torso + broad triangular head */}
        <path
          d="M 152 118 C 142 138 144 162 152 172 C 160 162 162 138 152 118 Z"
          fill="#22c55e"
          {...S}
        />
        <ellipse cx="152" cy="92" rx="17" ry="28" fill="#4ade80" {...S} />
        {/* Bright coral/amber day-gecko dorsal spots */}
        <circle cx="148" cy="84" r="3.5" fill="#f97316" />
        <circle cx="157" cy="94" r="4" fill="#f97316" />
        <circle cx="149" cy="105" r="3" fill="#f97316" />
        <circle cx="152" cy="136" r="3.2" fill="#fde047" />
        <circle cx="152" cy="150" r="2.6" fill="#fde047" />

        {/* Broad gecko head & big protruding side eyes */}
        <path d="M 136 66 C 134 46 144 32 152 32 C 160 32 170 46 168 66 Z" fill="#4ade80" {...S} />
        <circle cx="139" cy="48" r="4.8" fill="#fde047" stroke={INK} strokeWidth="1.8" />
        <circle cx="139" cy="48" r="2.2" fill={INK} />
        <circle cx="165" cy="48" r="4.8" fill="#fde047" stroke={INK} strokeWidth="1.8" />
        <circle cx="165" cy="48" r="2.2" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'iguana': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Sun-warmed basking rock & tropical foliage */}
      <circle cx="246" cy="42" r="22" fill="#fde68a" opacity="0.7" />
      <path d="M 28 164 L 64 128 L 236 122 L 278 164 Z" fill="#cbd5e1" {...S} />
      <path d="M 64 128 L 236 122 L 222 138 L 54 144 Z" fill="#e2e8f0" />

      {/* Long banded green-and-teal iguana tail curving down rock */}
      <path
        d="M 102 108 C 56 112 34 142 56 156 C 72 166 96 158 92 150 C 74 152 64 142 78 128 C 88 118 98 118 108 118 Z"
        fill="#16a34a"
        {...S}
      />
      <path d="M 66 132 L 75 138 M 55 144 L 65 148 M 72 153 L 78 160" stroke="#064e3b" strokeWidth="3.2" strokeLinecap="round" />

      {/* Row of prominent dorsal spines along spine! */}
      <polygon
        points="108,96 114,82 120,94 126,78 132,92 138,76 144,90 150,74 156,88 162,74 168,88 174,74 180,86 186,72 192,84"
        fill="#15803d"
        stroke={INK}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Muscular iguana torso */}
      <path
        d="M 100 110 C 108 88 156 84 196 88 L 196 116 C 164 122 122 122 100 110 Z"
        fill="#22c55e"
        {...S}
      />
      {/* Scaly belly highlight */}
      <path d="M 116 112 Q 154 118 188 112" fill="none" stroke="#bbf7d0" strokeWidth="3.5" strokeLinecap="round" />

      {/* Sturdy clawed legs gripping rock */}
      <path d="M 116 112 L 106 128 L 122 128" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 116 112 L 106 128 L 122 128" fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 178 112 L 186 126 L 202 126" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 178 112 L 186 126 L 202 126" fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Signature hanging throat dewlap flap */}
      <path d="M 192 98 C 196 122 218 124 222 102 Z" fill="#86efac" {...S} />
      <line x1="202" y1="104" x2="200" y2="115" stroke="#15803d" strokeWidth="1.5" />
      <line x1="210" y1="104" x2="210" y2="116" stroke="#15803d" strokeWidth="1.5" />

      {/* Iguana head + large subtympanic cheek scale */}
      <path d="M 190 84 C 194 68 220 68 234 82 C 236 92 222 100 194 98 Z" fill="#4ade80" {...S} />
      <circle cx="204" cy="90" r="5" fill="#bbf7d0" stroke={INK} strokeWidth="1.6" />
      <EyeDot cx={216} cy={79} r={2.8} />
      <path d="M 212 89 L 233 87" {...ST} />
    </VocabSvgCanvas>
  ),

  'tortoise': () => (
    <VocabSvgCanvas bg="#fefce8">
      <PastureBackdrop sky="#fefce8" backHill="#d9f99d" frontHill="#bef264" />
      <GroundShadow cx={148} cy={157} rx={68} ry={8.5} />

      {/* Short pointed tail */}
      <polygon points="78,132 62,136 78,141" fill="#84cc16" {...S} />

      {/* Back columnar legs */}
      <rect x="92" y="132" width="16" height="24" rx="6" fill="#65a30d" {...S} />
      <rect x="164" y="132" width="16" height="24" rx="6" fill="#65a30d" {...S} />

      {/* Gentle wrinkled neck & head stretching toward dandelion leaf */}
      <path
        d="M 196 130 C 212 128 218 112 228 110 C 242 108 248 118 242 128 C 236 136 216 140 198 140 Z"
        fill="#84cc16"
        {...S}
      />
      <EyeDot cx={234} cy={117} r={2.7} />
      <path d="M 236 125 Q 242 125 245 123" fill="none" {...ST} />

      {/* High domed terrestrial carapace shell with hexagonal scutes */}
      <path
        d="M 76 134 C 76 74 114 58 142 58 C 174 58 206 78 206 134 Z"
        fill="#a16207"
        {...S}
      />
      {/* Scute geometric pattern */}
      <polygon points="124,78 158,78 168,104 141,114 114,104" fill="#ca8a04" {...S} />
      <line x1="124" y1="78" x2="112" y2="65" {...S} />
      <line x1="158" y1="78" x2="170" y2="66" {...S} />
      <line x1="114" y1="104" x2="82" y2="112" {...S} />
      <line x1="168" y1="104" x2="198" y2="112" {...S} />
      <line x1="141" y1="114" x2="141" y2="134" {...S} />
      {/* Rim plastron band */}
      <rect x="72" y="128" width="138" height="10" rx="5" fill="#eab308" {...S} />

      {/* Sturdy elephantine front & hind terrestrial legs with blunt toenails */}
      <rect x="102" y="134" width="18" height="24" rx="7" fill="#84cc16" {...S} />
      <rect x="174" y="134" width="18" height="24" rx="7" fill="#84cc16" {...S} />
      <circle cx="107" cy="156" r="2.2" fill="#fef3c7" />
      <circle cx="114" cy="156" r="2.2" fill="#fef3c7" />
      <circle cx="180" cy="156" r="2.2" fill="#fef3c7" />
      <circle cx="187" cy="156" r="2.2" fill="#fef3c7" />

      {/* Dandelion flower snack */}
      <line x1="258" y1="154" x2="254" y2="132" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="254" cy="130" r="6.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Farm animals (13 terms)
     ======================================================================== */
  'farm animals': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      <PastureBackdrop sky="#e0f2fe" backHill="#bbf7d0" frontHill="#86efac" fence />

      {/* Classic red gambrel barn in background */}
      <g>
        <polygon points="108,118 108,76 124,54 152,44 180,54 196,76 196,118" fill="#ef4444" {...S} />
        <polyline points="104,78 122,52 152,40 182,52 200,78" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="136" y="84" width="32" height="34" fill="#b91c1c" stroke="#ffffff" strokeWidth="2.4" />
        <line x1="136" y1="84" x2="168" y2="118" stroke="#ffffff" strokeWidth="2" />
        <line x1="168" y1="84" x2="136" y2="118" stroke="#ffffff" strokeWidth="2" />
        <rect x="144" y="58" width="16" height="14" rx="2" fill="#1e293b" stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Dairy cow on left */}
      <g>
        <GroundShadow cx={78} cy={164} rx={34} ry={5.5} />
        <rect x="58" y="138" width="7" height="24" rx="3" fill="#ffffff" {...ST} />
        <rect x="92" y="138" width="7" height="24" rx="3" fill="#ffffff" {...ST} />
        <rect x="52" y="114" width="52" height="30" rx="12" fill="#ffffff" {...S} />
        <ellipse cx="70" cy="126" rx="10" ry="7" fill={INK} />
        <ellipse cx="92" cy="132" rx="7" ry="6" fill={INK} />
        <rect x="92" y="98" width="22" height="20" rx="7" fill="#ffffff" {...S} />
        <rect x="94" y="110" width="20" height="10" rx="5" fill="#fda4af" {...ST} />
        <circle cx="100" cy="105" r="2" fill={INK} />
      </g>

      {/* Rosy pig in center */}
      <g>
        <GroundShadow cx={154} cy={168} rx={24} ry={5} />
        <rect x="140" y="150" width="6" height="16" rx="3" fill="#f472b6" {...ST} />
        <rect x="162" y="150" width="6" height="16" rx="3" fill="#f472b6" {...ST} />
        <ellipse cx="154" cy="144" rx="22" ry="16" fill="#fbcfe8" {...S} />
        <circle cx="168" cy="138" r="12" fill="#fbcfe8" {...S} />
        <ellipse cx="176" cy="140" rx="5.5" ry="4" fill="#f472b6" {...ST} />
        <circle cx="170" cy="135" r="1.8" fill={INK} />
      </g>

      {/* Fluffy sheep on right */}
      <g>
        <GroundShadow cx={228} cy={164} rx={30} ry={5.5} />
        <rect x="214" y="142" width="6" height="20" rx="3" fill="#334155" {...ST} />
        <rect x="238" y="142" width="6" height="20" rx="3" fill="#334155" {...ST} />
        <path
          d="M 204 134 A 10 10 0 0 1 218 120 A 12 12 0 0 1 240 120 A 10 10 0 0 1 252 134 A 10 10 0 0 1 240 148 L 216 148 A 10 10 0 0 1 204 134 Z"
          fill="#ffffff"
          {...S}
        />
        <ellipse cx="210" cy="128" rx="10" ry="11" fill="#334155" {...S} />
        <circle cx="208" cy="126" r="1.8" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'bull': () => (
    <VocabSvgCanvas bg="#fef3c7">
      <PastureBackdrop sky="#fef3c7" backHill="#fde68a" frontHill="#bef264" />
      <GroundShadow cx={146} cy={159} rx={68} ry={8.5} />

      {/* Switch tail */}
      <path d="M 78 96 Q 60 112 66 132" fill="none" stroke="#451a03" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="66" cy="134" rx="4" ry="7" fill="#292524" />

      {/* Back legs */}
      <rect x="88" y="120" width="14" height="36" rx="5" fill="#451a03" {...S} />
      <rect x="160" y="122" width="14" height="32" rx="5" fill="#451a03" {...S} />

      {/* Muscular dark brown bull body with powerful shoulder hump */}
      <path
        d="M 76 104 C 76 82 104 82 136 80 C 154 66 184 64 198 84 C 204 106 190 126 164 126 L 94 126 C 80 126 76 116 76 104 Z"
        fill="#78350f"
        {...S}
      />

      {/* Front legs: one planted, one pawing the ground + dust puff */}
      <rect x="98" y="120" width="15" height="38" rx="5" fill="#92400e" {...S} />
      <path d="M 176 118 L 194 136 L 182 150" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 176 118 L 194 136 L 182 150" fill="none" stroke="#92400e" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="164" cy="150" r="7" fill="#fef3c7" opacity="0.85" className="vv-anim-steam" />
      <circle cx="152" cy="146" r="5" fill="#fef3c7" opacity="0.75" className="vv-anim-steam-2" />

      {/* Sweeping ivory horns, broad bull head, fierce brow, and brass nose ring */}
      <path d="M 192 66 C 176 50 178 34 192 32 C 186 42 190 54 202 60 Z" fill="#fef3c7" {...S} />
      <path d="M 224 66 C 242 50 242 34 228 32 C 234 42 230 54 216 60 Z" fill="#fef3c7" {...S} />

      <rect x="190" y="60" width="36" height="38" rx="12" fill="#78350f" {...S} />
      <rect x="193" y="84" width="32" height="18" rx="8" fill="#451a03" {...S} />
      {/* Fierce angled brows */}
      <line x1="196" y1="71" x2="205" y2="75" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="222" y1="71" x2="213" y2="75" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="201" cy="77" r="2.3" fill="#ffffff" />
      <circle cx="217" cy="77" r="2.3" fill="#ffffff" />
      {/* Brass nose ring */}
      <circle cx="209" cy="103" r="7.5" fill="none" stroke="#facc15" strokeWidth="3.4" />
      <circle cx="203" cy="92" r="2.2" fill={INK} />
      <circle cx="215" cy="92" r="2.2" fill={INK} />
    </VocabSvgCanvas>
  ),

  'cow': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={148} cy={160} rx={68} ry={8.5} />

      {/* Tail */}
      <path d="M 78 96 Q 64 116 68 136" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="68" cy="138" rx="3.8" ry="6.5" fill={INK} />

      {/* Prominent pink dairy udder between hind legs */}
      <ellipse cx="114" cy="128" rx="15" ry="11" fill="#fda4af" {...S} />
      <line x1="108" y1="138" x2="108" y2="143" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="115" y1="139" x2="115" y2="144" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="121" y1="138" x2="121" y2="143" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />

      {/* Back legs */}
      <rect x="86" y="122" width="12" height="36" rx="4" fill="#e2e8f0" {...S} />
      <rect x="162" y="122" width="12" height="36" rx="4" fill="#e2e8f0" {...S} />

      {/* Classic Holstein black-and-white cow body */}
      <rect x="78" y="82" width="114" height="46" rx="18" fill="#ffffff" {...S} />
      <path d="M 96 82 C 102 102 126 106 134 82 Z" fill={INK} />
      <path d="M 146 96 C 146 114 170 120 176 102 C 176 92 156 88 146 96 Z" fill={INK} />
      <path d="M 80 104 C 92 104 96 120 84 126 C 79 122 78 114 80 104 Z" fill={INK} />

      {/* Front legs & hooves */}
      <rect x="96" y="122" width="13" height="38" rx="4.5" fill="#ffffff" {...S} />
      <rect x="96" y="152" width="13" height="8" rx="2" fill="#334155" {...ST} />
      <rect x="174" y="122" width="13" height="38" rx="4.5" fill="#ffffff" {...S} />
      <rect x="174" y="152" width="13" height="8" rx="2" fill="#334155" {...ST} />

      {/* Collar & golden cowbell */}
      <line x1="184" y1="84" x2="196" y2="114" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
      <polygon points="191,114 201,114 204,124 188,124" fill="#facc15" {...ST} />

      {/* Gentle cow head, stubby horns, yellow ear tag & wide pink muzzle */}
      <path d="M 192 62 Q 190 52 196 52" fill="none" stroke="#fde68a" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 222 62 Q 224 52 218 52" fill="none" stroke="#fde68a" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="186" cy="70" rx="9" ry="5" transform="rotate(-20 186 70)" fill={INK} {...ST} />
      <polygon points="184,74 179,83 187,83" fill="#facc15" stroke={INK} strokeWidth="1.2" />
      <ellipse cx="228" cy="70" rx="9" ry="5" transform="rotate(20 228 70)" fill="#ffffff" {...ST} />

      <rect x="190" y="60" width="34" height="38" rx="12" fill="#ffffff" {...S} />
      <path d="M 190 72 C 198 76 204 68 202 60 L 194 60 Z" fill={INK} />
      <EyeDot cx={199} cy={74} r={2.6} />
      <EyeDot cx={215} cy={74} r={2.6} />
      <rect x="191" y="84" width="32" height="18" rx="9" fill="#fbcfe8" {...S} />
      <circle cx="201" cy="93" r="2.2" fill={INK} />
      <circle cx="213" cy="93" r="2.2" fill={INK} />
    </VocabSvgCanvas>
  ),

  'chicken': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <PastureBackdrop sky="#fffbeb" backHill="#fde68a" frontHill="#bef264" />
      <GroundShadow cx={126} cy={156} rx={44} ry={7} />
      <GroundShadow cx={212} cy={156} rx={22} ry={4.5} />

      {/* Plump reddish-brown farm hen */}
      <g>
        {/* Orange legs & claws */}
        <line x1="120" y1="132" x2="120" y2="154" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
        <line x1="114" y1="154" x2="128" y2="154" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="138" y1="132" x2="138" y2="154" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
        <line x1="132" y1="154" x2="146" y2="154" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" />

        {/* Rounded fan tail */}
        <path d="M 94 104 C 72 86 72 64 90 72 C 84 58 98 56 106 78 Z" fill="#9a3412" {...S} />

        {/* Plump hen body & wing */}
        <path
          d="M 88 106 C 88 134 114 140 142 136 C 166 132 174 112 166 86 C 160 66 144 68 140 86 C 122 88 94 88 88 106 Z"
          fill="#c2410c"
          {...S}
        />
        <path d="M 106 102 C 106 122 136 126 144 108 C 142 96 118 94 106 102 Z" fill="#ea580c" {...S} />

        {/* Red scalloped comb, red wattle & yellow beak */}
        <path
          d="M 146 66 C 144 54 154 52 156 60 C 160 50 168 54 166 64 C 172 58 176 66 168 72 Z"
          fill="#ef4444"
          {...S}
        />
        <path d="M 166 84 C 164 96 174 96 172 84 Z" fill="#ef4444" {...ST} />
        <polygon points="170,76 184,80 170,84" fill="#facc15" {...S} />
        <EyeDot cx={160} cy={76} r={2.5} />
      </g>

      {/* Fluffy little yellow chick beside mother hen */}
      <g className="vv-box vv-anim-bounce">
        <line x1="208" y1="142" x2="208" y2="154" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="218" y1="142" x2="218" y2="154" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="212" cy="132" rx="15" ry="13" fill="#fde047" {...S} />
        <circle cx="204" cy="118" r="11" fill="#fde047" {...S} />
        <polygon points="193,118 185,121 193,124" fill="#f97316" {...ST} />
        <EyeDot cx={201} cy={117} r={2} />
        <path d="M 208 130 Q 218 128 218 136" fill="none" stroke="#eab308" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'donkey': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PastureBackdrop sky="#f1f5f9" backHill="#d9f99d" frontHill="#a3e635" />
      <GroundShadow cx={148} cy={159} rx={62} ry={8} />

      {/* Hay bale on left */}
      <rect x="28" y="124" width="38" height="26" rx="4" fill="#facc15" {...S} />
      <line x1="40" y1="124" x2="40" y2="150" stroke="#b45309" strokeWidth="2" />
      <line x1="54" y1="124" x2="54" y2="150" stroke="#b45309" strokeWidth="2" />

      {/* Switch tail with dark tuft */}
      <path d="M 90 100 Q 76 116 80 134" fill="none" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="80" cy="136" rx="4" ry="7" fill="#334155" />

      {/* Sturdy gray legs & dark hooves */}
      <rect x="98" y="120" width="11" height="38" rx="4" fill="#64748b" {...S} />
      <rect x="158" y="120" width="11" height="38" rx="4" fill="#64748b" {...S} />
      <rect x="108" y="120" width="12" height="38" rx="4" fill="#94a3b8" {...S} />
      <rect x="108" y="151" width="12" height="7" rx="2" fill="#1e293b" />
      <rect x="170" y="120" width="12" height="38" rx="4" fill="#94a3b8" {...S} />
      <rect x="170" y="151" width="12" height="7" rx="2" fill="#1e293b" />

      {/* Gray donkey body + lighter cream belly */}
      <rect x="88" y="88" width="98" height="38" rx="16" fill="#94a3b8" {...S} />
      <path d="M 106 124 Q 138 118 168 124 Z" fill="#f1f5f9" />

      {/* Neck & upright dark brush mane */}
      <polygon points="164,94 182,58 202,68 186,104" fill="#94a3b8" {...S} />
      <polygon points="162,90 180,54 185,58 168,92" fill="#334155" />

      {/* Unmistakably tall upright donkey ears! */}
      <path d="M 184 56 C 176 24 184 14 192 22 C 196 30 194 46 192 58 Z" fill="#94a3b8" {...S} />
      <path d="M 186 52 C 181 30 186 22 190 26 C 192 32 191 44 190 52 Z" fill="#fda4af" />
      <path d="M 196 58 C 198 24 210 16 214 26 C 216 36 208 50 202 60 Z" fill="#94a3b8" {...S} />
      <path d="M 199 52 C 201 32 208 24 211 30 C 212 36 206 46 202 52 Z" fill="#fda4af" />

      {/* Donkey head + pale white muzzle */}
      <path d="M 182 56 L 222 72 C 228 76 224 90 214 90 L 184 78 Z" fill="#94a3b8" {...S} />
      <path d="M 208 66 L 222 72 C 228 76 224 90 214 90 L 204 86 Z" fill="#f8fafc" {...S} />
      <EyeDot cx={198} cy={67} r={2.6} />
      <circle cx="218" cy="79" r="2" fill={INK} />
    </VocabSvgCanvas>
  ),

  'duck': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Calm farm pond & cattail reeds */}
      <rect x="0" y="118" width="304" height="74" fill="#7dd3fc" />
      <line x1="42" y1="126" x2="42" y2="54" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <rect x="38.5" y="60" width="7" height="22" rx="3.5" fill="#78350f" />
      <line x1="56" y1="128" x2="62" y2="68" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />

      {/* Concentric pond ripples */}
      <ellipse cx="154" cy="142" rx="58" ry="11" fill="none" stroke="#bae6fd" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="154" cy="142" rx="44" ry="8" fill="none" stroke="#e0f2fe" strokeWidth="2" />

      {/* Gliding mallard duck */}
      <g className="vv-box vv-anim-wave">
        {/* Curled tail & buoyant body */}
        <path d="M 98 122 C 88 112 92 102 102 108" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M 96 124 C 96 104 124 98 156 102 C 182 106 194 120 188 136 L 102 136 C 96 132 96 128 96 124 Z"
          fill="#d6d3d1"
          {...S}
        />
        {/* Chestnut breast & blue speculum wing */}
        <path d="M 164 104 C 186 108 192 122 186 136 L 166 136 C 164 124 162 114 164 104 Z" fill="#92400e" {...S} />
        <path d="M 114 114 C 126 106 154 108 158 122 C 148 130 120 130 114 114 Z" fill="#a8a29e" {...S} />
        <rect x="128" y="114" width="16" height="8" rx="3" fill="#2563eb" />

        {/* White neck ring & emerald green mallard head + flat yellow-orange bill */}
        <path d="M 166 104 L 170 76 L 188 78 L 184 108 Z" fill="#059669" {...S} />
        <path d="M 166 98 Q 176 102 185 98" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="180" cy="72" r="15" fill="#059669" {...S} />
        <path d="M 193 68 L 216 71 C 220 72 220 79 214 80 L 192 78 Z" fill="#fbbf24" {...S} />
        <EyeDot cx={183} cy={69} r={2.5} />
      </g>
    </VocabSvgCanvas>
  ),

  'goat': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <PastureBackdrop sky="#f0f9ff" backHill="#d9f99d" frontHill="#86efac" />
      {/* Rocky mound that the agile goat stands atop */}
      <polygon points="74,162 98,132 152,126 206,134 228,162" fill="#94a3b8" {...S} />
      <polygon points="98,132 152,126 206,134 188,144 114,144" fill="#cbd5e1" />

      {/* Upright short tail */}
      <path d="M 106 88 L 96 72 L 108 78 Z" fill="#d6d3d1" {...S} />

      {/* Agile slender goat legs */}
      <line x1="112" y1="108" x2="110" y2="136" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <line x1="112" y1="108" x2="110" y2="136" stroke="#d6d3d1" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="124" y1="108" x2="124" y2="136" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <line x1="124" y1="108" x2="124" y2="136" stroke="#f5f5f4" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="164" y1="108" x2="164" y2="134" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <line x1="164" y1="108" x2="164" y2="134" stroke="#d6d3d1" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="176" y1="108" x2="180" y2="134" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <line x1="176" y1="108" x2="180" y2="134" stroke="#f5f5f4" strokeWidth="3.5" strokeLinecap="round" />

      {/* Goat torso & neck */}
      <rect x="104" y="78" width="80" height="34" rx="14" fill="#f5f5f4" {...S} />
      <path d="M 124 78 C 130 96 154 96 160 78 Z" fill="#a8a29e" />
      <polygon points="166,84 180,52 196,60 182,92" fill="#f5f5f4" {...S} />

      {/* Backward-curving ridged goat horns + goatee chin beard */}
      <path d="M 184 46 C 174 26 158 22 152 30 C 162 30 172 36 178 48 Z" fill="#a8a29e" {...S} />
      <path d="M 192 46 C 184 26 168 20 162 28 C 172 28 180 36 186 48 Z" fill="#d6d3d1" {...S} />
      {/* Pointed chin beard */}
      <path d="M 204 68 C 204 82 212 86 210 70 Z" fill="#d6d3d1" {...S} />

      {/* Goat head + ear + horizontal pupil eye */}
      <ellipse cx="176" cy="54" rx="8" ry="4" transform="rotate(-24 176 54)" fill="#f5f5f4" {...ST} />
      <path d="M 180 46 L 214 58 C 218 60 216 70 208 70 L 182 64 Z" fill="#f5f5f4" {...S} />
      <circle cx="194" cy="55" r="3.4" fill="#fde047" stroke={INK} strokeWidth="1.6" />
      <rect x="191.5" y="54" width="5" height="2" rx="1" fill={INK} />
    </VocabSvgCanvas>
  ),

  'goose': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <PastureBackdrop sky="#ecfeff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={148} cy={158} rx={46} ry={7.5} />

      {/* Orange webbed goose feet */}
      <line x1="138" y1="128" x2="138" y2="154" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="138,152 128,158 148,158" fill="#fb923c" {...ST} />
      <line x1="156" y1="128" x2="156" y2="154" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="156,152 146,158 166,158" fill="#fb923c" {...ST} />

      {/* Large white farm goose body with pointed tail & folded wing */}
      <path
        d="M 94 114 C 102 96 134 90 164 98 C 182 104 186 124 166 134 C 140 140 108 134 94 114 Z"
        fill="#ffffff"
        {...S}
      />
      <polygon points="98,112 78,104 88,120" fill="#ffffff" {...S} />
      <path d="M 114 106 C 128 98 158 102 162 118 C 148 126 120 124 114 106 Z" fill="#f1f5f9" {...S} />

      {/* Tall graceful S-curved goose neck & head */}
      <path
        d="M 162 102 C 176 90 166 56 178 40 C 186 30 198 34 196 46 C 194 56 184 62 184 82 C 184 98 178 108 168 114 Z"
        fill="#ffffff"
        {...S}
      />
      {/* Triangular orange bill with basal knob */}
      <path d="M 194 36 C 198 31 203 35 202 39 L 218 43 L 195 47 Z" fill="#f97316" {...S} />
      <EyeDot cx={189} cy={40} r={2.3} />
    </VocabSvgCanvas>
  ),

  'horse': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" fence />
      <GroundShadow cx={150} cy={160} rx={68} ry={8} />

      {/* Long flowing dark horse tail */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 92 92 C 70 96 64 124 72 146 C 80 138 84 118 94 102 Z"
          fill="#3f1d0b"
          {...S}
        />
      </g>

      {/* Long slender equine legs with dark stockings & hooves */}
      <rect x="98" y="112" width="10" height="46" rx="4" fill="#9a3412" {...S} />
      <rect x="98" y="142" width="10" height="16" rx="2" fill="#3f1d0b" {...ST} />
      <rect x="164" y="112" width="10" height="46" rx="4" fill="#9a3412" {...S} />
      <rect x="164" y="142" width="10" height="16" rx="2" fill="#3f1d0b" {...ST} />

      <rect x="110" y="112" width="11" height="46" rx="4" fill="#c2410c" {...S} />
      <rect x="110" y="142" width="11" height="16" rx="2" fill="#3f1d0b" {...ST} />
      <rect x="176" y="112" width="11" height="46" rx="4" fill="#c2410c" {...S} />
      <rect x="176" y="142" width="11" height="16" rx="2" fill="#3f1d0b" {...ST} />

      {/* Sleek chestnut bay horse torso & arched neck */}
      <path
        d="M 88 98 C 88 80 116 78 154 80 C 176 80 190 86 190 102 C 190 116 172 118 140 118 C 106 118 88 114 88 98 Z"
        fill="#c2410c"
        {...S}
      />
      {/* Flowing dark mane along arched neck */}
      <path d="M 164 82 C 170 58 180 42 192 36 C 180 56 176 72 174 84 Z" fill="#3f1d0b" {...S} />
      <path d="M 168 86 L 188 42 L 206 50 L 188 96 Z" fill="#c2410c" {...S} />

      {/* Noble equine head, pointed ears & white forehead star */}
      <polygon points="190,42 192,28 199,39" fill="#c2410c" {...S} />
      <polygon points="198,42 204,29 206,42" fill="#c2410c" {...S} />
      <path d="M 188 40 L 226 58 C 232 62 228 74 218 72 L 190 60 Z" fill="#c2410c" {...S} />
      <polygon points="204,47 208,49 205,53 201,50" fill="#ffffff" />
      <EyeDot cx={202} cy={50} r={2.5} />
      <circle cx="222" cy="64" r="2" fill={INK} />
    </VocabSvgCanvas>
  ),

  'llama': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Andean mountain peaks in far distance + green altiplano */}
      <rect width="304" height="192" fill="#e0f2fe" />
      <polygon points="18,142 74,78 132,142" fill="#cbd5e1" />
      <polygon points="58,96 74,78 90,96 80,92 74,98 66,92" fill="#ffffff" />
      <polygon points="186,142 246,84 298,142" fill="#cbd5e1" />
      <path d="M 0 142 Q 112 132 224 142 T 304 138 L 304 192 L 0 192 Z" fill="#86efac" />
      <GroundShadow cx={152} cy={160} rx={52} ry={7.5} />

      {/* Slender legs */}
      <rect x="114" y="122" width="9" height="38" rx="4" fill="#d6d3d1" {...S} />
      <rect x="158" y="122" width="9" height="38" rx="4" fill="#d6d3d1" {...S} />
      <rect x="124" y="122" width="10" height="38" rx="4" fill="#f5ead6" {...S} />
      <rect x="168" y="122" width="10" height="38" rx="4" fill="#f5ead6" {...S} />

      {/* Fluffy woolly cream llama torso + short tail */}
      <path d="M 108 98 C 96 96 94 110 108 112" fill="#fef3c7" {...S} />
      <path
        d="M 106 106 C 104 88 124 84 150 86 C 176 86 186 96 184 114 C 182 128 164 130 142 130 C 118 130 106 124 106 106 Z"
        fill="#fef3c7"
        {...S}
      />

      {/* Colorful Andean woven blanket saddle + red tassel */}
      <path d="M 128 86 L 160 86 L 164 114 L 124 114 Z" fill="#e11d48" {...S} />
      <line x1="126" y1="95" x2="162" y2="95" stroke="#facc15" strokeWidth="3" />
      <line x1="125" y1="104" x2="163" y2="104" stroke="#38bdf8" strokeWidth="3" />
      <circle cx="144" cy="118" r="3.5" fill="#f43f5e" />

      {/* Very long vertical woolly llama neck */}
      <path
        d="M 164 94 C 164 68 166 48 168 38 L 188 40 C 188 54 188 78 184 104 Z"
        fill="#fef3c7"
        {...S}
      />

      {/* Characteristic inward-curving banana-shaped llama ears! */}
      <path d="M 169 36 C 164 20 170 14 175 20 C 174 26 174 32 175 36 Z" fill="#fef3c7" {...S} />
      <path d="M 181 36 C 182 20 190 14 192 22 C 189 27 187 32 186 38 Z" fill="#fef3c7" {...S} />

      {/* Camelid head & gentle snout */}
      <path d="M 166 36 C 168 28 188 28 196 36 L 208 42 C 212 45 208 52 200 52 L 172 50 Z" fill="#f5ead6" {...S} />
      <EyeDot cx={186} cy={40} r={2.6} />
      <path d="M 202 45 Q 205 48 201 50" fill="none" {...ST} />
    </VocabSvgCanvas>
  ),

  'pig': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <PastureBackdrop sky="#eff6ff" backHill="#bbf7d0" frontHill="#86efac" />
      {/* Mud puddle beside happy pink pig */}
      <ellipse cx="216" cy="158" rx="44" ry="9" fill="#78350f" opacity="0.78" />
      <GroundShadow cx={136} cy={158} rx={56} ry={8} />

      {/* Classic corkscrew curly pig tail */}
      <path
        d="M 80 108 C 66 102 66 88 76 92 C 82 95 76 104 68 100 C 62 96 64 86 72 84"
        fill="none"
        stroke={INK}
        strokeWidth="7.8"
        strokeLinecap="round"
      />
      <path
        d="M 80 108 C 66 102 66 88 76 92 C 82 95 76 104 68 100 C 62 96 64 86 72 84"
        fill="none"
        stroke="#f472b6"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Short trotters */}
      <rect x="96" y="132" width="12" height="24" rx="5" fill="#f472b6" {...S} />
      <rect x="152" y="132" width="12" height="24" rx="5" fill="#f472b6" {...S} />
      <rect x="108" y="134" width="13" height="24" rx="5" fill="#fbcfe8" {...S} />
      <rect x="164" y="134" width="13" height="24" rx="5" fill="#fbcfe8" {...S} />

      {/* Plump rosy-pink pig body */}
      <ellipse cx="134" cy="114" rx="56" ry="34" fill="#fbcfe8" {...S} />
      <path d="M 98 94 Q 134 84 166 92" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />

      {/* Pig head, floppy forward ear & flat oval snout with two nostrils */}
      <circle cx="184" cy="106" r="24" fill="#fbcfe8" {...S} />
      <path d="M 172 86 C 168 74 184 72 190 84 Z" fill="#f472b6" {...S} />
      <path d="M 186 86 C 190 74 204 76 200 88 Z" fill="#f472b6" {...S} />

      <ellipse cx="208" cy="110" rx="11" ry="9" fill="#f472b6" {...S} />
      <ellipse cx="205" cy="110" rx="2.1" ry="3.4" fill={INK} />
      <ellipse cx="212" cy="110" rx="2.1" ry="3.4" fill={INK} />
      <EyeDot cx={190} cy={99} r={2.8} />
      <path d="M 190 118 Q 196 123 202 118" fill="none" {...ST} />
    </VocabSvgCanvas>
  ),

  'sheep': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={148} cy={159} rx={58} ry={8} />

      {/* Slender dark charcoal legs */}
      <rect x="106" y="128" width="9" height="30" rx="4" fill="#1e293b" {...S} />
      <rect x="156" y="128" width="9" height="30" rx="4" fill="#1e293b" {...S} />
      <rect x="118" y="130" width="10" height="30" rx="4" fill="#334155" {...S} />
      <rect x="168" y="130" width="10" height="30" rx="4" fill="#334155" {...S} />

      {/* Cloud-like scalloped cream-white fleece body */}
      <path
        d="M 86 110
           A 16 16 0 0 1 104 86
           A 20 20 0 0 1 138 78
           A 20 20 0 0 1 172 84
           A 16 16 0 0 1 192 106
           A 16 16 0 0 1 180 132
           A 18 18 0 0 1 146 136
           A 18 18 0 0 1 112 136
           A 16 16 0 0 1 86 110 Z"
        fill="#ffffff"
        {...S}
      />
      {/* Internal wool curl hints */}
      <path d="M 118 106 A 8 8 0 0 0 134 106 M 148 102 A 8 8 0 0 0 164 102" fill="none" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />

      {/* Dark charcoal face, horizontal ears & fluffy wool cap */}
      <ellipse cx="176" cy="92" rx="11" ry="4.5" transform="rotate(-18 176 92)" fill="#334155" {...S} />
      <ellipse cx="214" cy="92" rx="11" ry="4.5" transform="rotate(18 214 92)" fill="#334155" {...S} />
      <ellipse cx="196" cy="98" rx="15" ry="19" fill="#334155" {...S} />
      {/* Woolly topknot on head */}
      <path d="M 182 86 A 8 8 0 0 1 196 78 A 8 8 0 0 1 210 86 A 7 7 0 0 1 196 90 A 7 7 0 0 1 182 86 Z" fill="#ffffff" {...S} />
      <circle cx="190" cy="98" r="2.2" fill="#ffffff" />
      <circle cx="202" cy="98" r="2.2" fill="#ffffff" />
      <path d="M 193 108 L 196 111 L 199 108 M 196 111 L 196 114" fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'turkey': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <PastureBackdrop sky="#fffbeb" backHill="#fde68a" frontHill="#bef264" />
      <GroundShadow cx={148} cy={160} rx={58} ry={8} />

      {/* Grand semicircular bronze, copper & cream tail fan! */}
      <g>
        {Array.from({ length: 9 }, (_, i) => {
          const deg = -64 + i * 16
          return (
            <g key={i} transform={`rotate(${deg} 142 114)`}>
              <path
                d="M 134 114 L 128 44 A 14 10 0 0 1 156 44 L 150 114 Z"
                fill={i % 2 === 0 ? '#92400e' : '#b45309'}
                stroke={INK}
                strokeWidth="2"
              />
              <path d="M 130 52 A 12 8 0 0 1 154 52" fill="none" stroke="#fef3c7" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          )
        })}
      </g>

      {/* Sturdy legs */}
      <line x1="138" y1="134" x2="138" y2="156" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="130" y1="156" x2="146" y2="156" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="158" y1="134" x2="158" y2="156" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="150" y1="156" x2="166" y2="156" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />

      {/* Plump dark bronze body & wing */}
      <ellipse cx="150" cy="116" rx="32" ry="26" fill="#451a03" {...S} />
      <ellipse cx="144" cy="118" rx="18" ry="14" fill="#78350f" {...S} />

      {/* Bald blue-and-red turkey neck, head, beak, red wattle & hanging snood! */}
      <path d="M 168 106 C 176 92 174 74 180 68 C 188 62 196 68 192 78 C 188 88 188 104 178 116 Z" fill="#ef4444" {...S} />
      <circle cx="186" cy="68" r="11" fill="#60a5fa" {...S} />
      <polygon points="196,67 208,71 195,75" fill="#facc15" {...S} />
      {/* Signature red snood draping over beak + red throat wattle */}
      <path d="M 193 64 C 202 64 204 80 197 82 C 193 82 194 72 193 64 Z" fill="#dc2626" {...ST} />
      <path d="M 184 78 C 180 94 192 98 192 84 Z" fill="#ef4444" {...ST} />
      <EyeDot cx={187} cy={66} r={2.2} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Pet homes, equipment, and food (13 terms)
     ======================================================================== */
  'aquarium': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-ocean`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <clipPath id={`${uid}-window`}>
          <path d="M 24 148 L 24 62 A 128 46 0 0 1 280 62 L 280 148 Z" />
        </clipPath>
      </defs>

      {/* Panoramic public aquarium arched viewing window */}
      <g clipPath={`url(#${uid}-window)`}>
        <rect x="24" y="16" width="256" height="136" fill={`url(#${uid}-ocean)`} />
        {/* Sunbeams through water */}
        <polygon points="80,16 112,16 74,148 40,148" fill="#bae6fd" opacity="0.18" />
        <polygon points="178,16 208,16 182,148 148,148" fill="#bae6fd" opacity="0.15" />

        {/* Coral reef & swaying kelp */}
        <path d="M 24 148 Q 92 132 164 144 T 280 136 L 280 152 L 24 152 Z" fill="#fde68a" />
        <path d="M 48 146 C 42 126 52 108 46 92 C 56 106 58 126 56 146 Z" fill="#10b981" />
        <path d="M 62 146 C 68 128 60 114 68 100 C 74 114 72 130 68 146 Z" fill="#34d399" />
        {/* Branching pink coral */}
        <path d="M 232 144 L 232 118 M 232 130 L 218 118 M 232 126 L 246 114" stroke="#fb7185" strokeWidth="6" strokeLinecap="round" />

        {/* Gliding sea turtle */}
        <g className="vv-box vv-anim-wave">
          <ellipse cx="118" cy="78" rx="22" ry="13" transform="rotate(-10 118 78)" fill="#15803d" {...ST} />
          <path d="M 116 82 C 106 98 96 102 104 84 Z" fill="#4ade80" {...ST} />
          <path d="M 136 73 C 148 68 150 76 139 79 Z" fill="#4ade80" {...ST} />
          <circle cx="144" cy="73" r="1.4" fill={INK} />
        </g>

        {/* School of colorful reef fish */}
        <g className="vv-box vv-anim-wave-delay">
          <polygon points="184,96 174,90 174,102" fill="#facc15" />
          <ellipse cx="194" cy="96" rx="11" ry="7" fill="#f97316" stroke={INK} strokeWidth="1.5" />
          <line x1="194" y1="89" x2="194" y2="103" stroke="#ffffff" strokeWidth="2.5" />

          <polygon points="218,68 210,63 210,73" fill="#fde047" />
          <ellipse cx="226" cy="68" rx="9" ry="5.5" fill="#fde047" stroke={INK} strokeWidth="1.4" />
        </g>

        <circle cx="156" cy="112" r="3.5" fill="#ffffff" opacity="0.75" className="vv-anim-steam" />
        <circle cx="164" cy="92" r="5" fill="#ffffff" opacity="0.75" className="vv-anim-steam-2" />
      </g>

      {/* Panoramic frame, gallery rail & visitor silhouettes admiring the reef */}
      <path d="M 24 148 L 24 62 A 128 46 0 0 1 280 62 L 280 148 Z" fill="none" stroke="#64748b" strokeWidth="3.2" />
      <line x1="16" y1="158" x2="288" y2="158" stroke="#475569" strokeWidth="2.4" />
      {/* Visitor silhouettes at bottom */}
      <circle cx="88" cy="160" r="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <path d="M 74 192 C 74 172 102 172 102 192 Z" fill="#1e293b" />
      <circle cx="114" cy="166" r="6.5" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <path d="M 103 192 C 103 176 125 176 125 192 Z" fill="#1e293b" />
    </VocabSvgCanvas>
  ),

  'fish tank': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f4f8fd" floor="#e2e8f0" line="#cbd5e1" y={154} />
      <GroundShadow cx={152} cy={162} rx={92} ry={7.5} />

      {/* Rectangular home tabletop glass fish tank */}
      <rect x="56" y="46" width="192" height="108" rx="4" fill="#e0f2fe" {...S} />
      {/* Water fill & wavy water surface line */}
      <rect x="59" y="60" width="186" height="91" fill="#7dd3fc" opacity="0.55" />
      <path d="M 59 60 Q 106 56 152 60 T 245 60" fill="none" stroke="#0284c7" strokeWidth="2" />

      {/* Pebbled gravel substrate */}
      <rect x="59" y="136" width="186" height="15" fill="#fcd34d" />
      {[72, 92, 114, 136, 158, 180, 202, 224].map((gx, i) => (
        <ellipse key={gx} cx={gx} cy={143 + (i % 2) * 3} rx="6" ry="3" fill={i % 2 === 0 ? '#f59e0b' : '#fb923c'} />
      ))}

      {/* Miniature sunken castle ornament & green tank plant */}
      <rect x="186" y="106" width="32" height="30" fill="#cbd5e1" {...ST} />
      <polygon points="184,106 194,90 204,106" fill="#ef4444" {...ST} />
      <polygon points="200,106 210,94 220,106" fill="#ef4444" {...ST} />
      <path d="M 197 136 L 197 122 A 5 5 0 0 1 207 122 L 207 136 Z" fill="#334155" />

      <path d="M 84 136 Q 76 112 86 94 Q 94 114 88 136 Z" fill="#16a34a" {...ST} />
      <path d="M 92 136 Q 104 116 96 100 Q 88 118 90 136 Z" fill="#22c55e" {...ST} />

      {/* Hang-on-back water filter + rising bubbles */}
      <rect x="212" y="34" width="24" height="32" rx="3" fill="#475569" {...S} />
      <line x1="224" y1="66" x2="224" y2="96" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="216" cy="78" r="3" fill="#ffffff" opacity="0.85" className="vv-anim-steam" />
      <circle cx="222" cy="68" r="2.5" fill="#ffffff" opacity="0.85" className="vv-anim-steam-2" />

      {/* Pet goldfish swimming inside tank */}
      <g className="vv-box vv-anim-wave">
        <polygon points="122,102 110,94 110,110" fill="#fb923c" {...ST} />
        <ellipse cx="136" cy="102" rx="16" ry="10" fill="#f97316" {...S} />
        <EyeDot cx={145} cy={100} r={2.2} />
      </g>

      {/* Black top & bottom aquarium trim rims */}
      <rect x="52" y="40" width="200" height="9" rx="3" fill="#1e293b" {...S} />
      <rect x="52" y="149" width="200" height="9" rx="3" fill="#1e293b" {...S} />
      {/* Glass diagonal reflection */}
      <line x1="68" y1="68" x2="82" y2="54" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'basket': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <CozyFloor wall="#fffbeb" floor="#fef3c7" line="#fde68a" y={146} />
      <GroundShadow cx={152} cy={156} rx={88} ry={11} />

      {/* Plush quilted pet cushion nestled inside wicker basket */}
      <ellipse cx="152" cy="96" rx="76" ry="26" fill="#fecdd3" {...S} />
      <ellipse cx="152" cy="99" rx="64" ry="19" fill="#fb7185" {...ST} />
      <path d="M 112 96 Q 152 108 192 96" fill="none" stroke="#be123c" strokeWidth="1.8" strokeDasharray="5 5" />
      <PawEmblem cx={152} cy={95} scale={0.95} fill="#fff1f2" />

      {/* Woven wicker pet basket front wall with cutout dip */}
      <defs>
        <clipPath id={`${uid}-wicker`}>
          <path d="M 68 98 C 72 144 96 154 152 154 C 208 154 232 144 236 98 L 194 98 C 186 116 118 116 110 98 Z" />
        </clipPath>
      </defs>
      <path
        d="M 68 98 C 72 144 96 154 152 154 C 208 154 232 144 236 98 L 194 98 C 186 116 118 116 110 98 Z"
        fill="#d97706"
        {...S}
      />
      <g clipPath={`url(#${uid}-wicker)`} opacity="0.55">
        {[110, 122, 134, 146].map((ry) => (
          <line key={ry} x1="64" y1={ry} x2="240" y2={ry} stroke="#78350f" strokeWidth="2" />
        ))}
        {[82, 102, 122, 142, 162, 182, 202, 222].map((rx) => (
          <line key={rx} x1={rx} y1="94" x2={rx - 8} y2="158" stroke="#fef3c7" strokeWidth="2" />
        ))}
      </g>
      {/* Re-stroke outline & braided rolled wicker rim */}
      <path
        d="M 68 98 C 72 144 96 154 152 154 C 208 154 232 144 236 98 L 194 98 C 186 116 118 116 110 98 Z"
        fill="none"
        {...S}
      />
      <path
        d="M 64 98 Q 88 94 110 98 C 118 116 186 116 194 98 Q 216 94 240 98"
        fill="none"
        stroke={INK}
        strokeWidth="10.8"
        strokeLinecap="round"
      />
      <path
        d="M 64 98 Q 88 94 110 98 C 118 116 186 116 194 98 Q 216 94 240 98"
        fill="none"
        stroke="#b45309"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'bird seed': () => (
    <VocabSvgCanvas bg="#fefce8">
      <CozyFloor wall="#fefce8" floor="#fde68a" line="#fcd34d" y={148} />
      <GroundShadow cx={142} cy={156} rx={74} ry={9} />

      {/* Sunny sunflower blossom accent on right */}
      <g transform="translate(232 128)">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-20"
            rx="5.5"
            ry="11"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="1.4"
            transform={`rotate(${i * 36})`}
          />
        ))}
        <circle cx="0" cy="0" r="13" fill="#451a03" {...S} />
        <circle cx="-4" cy="-3" r="1.5" fill="#fde68a" />
        <circle cx="3" cy="-4" r="1.5" fill="#fde68a" />
        <circle cx="0" cy="3" r="1.5" fill="#fde68a" />
      </g>

      {/* Mound of mixed golden millet & striped sunflower bird seeds inside ceramic dish */}
      <path d="M 74 118 Q 134 72 194 118 Z" fill="#f59e0b" {...S} />
      {/* Individual striped sunflower seeds & millet grains */}
      {[
        [106, 108, -22],
        [128, 98, 15],
        [148, 104, -10],
        [166, 110, 28],
        [120, 112, 5],
        [140, 92, -30],
      ].map(([sx, sy, rot], idx) => (
        <g key={idx} transform={`translate(${sx} ${sy}) rotate(${rot})`}>
          <path d="M -6 0 C -4 -4 4 -4 7 0 C 4 4 -4 4 -6 0 Z" fill="#1e293b" stroke="#ffffff" strokeWidth="1" />
          <line x1="-4" y1="0" x2="5" y2="0" stroke="#f8fafc" strokeWidth="1.2" />
        </g>
      ))}
      {[96, 114, 134, 154, 174, 130, 158].map((mx, i) => (
        <circle key={i} cx={mx} cy={114 - (i % 3) * 5} r="3.2" fill="#fde047" stroke="#b45309" strokeWidth="1.2" />
      ))}

      {/* Terracotta feeder dish */}
      <path d="M 64 116 L 204 116 L 190 152 L 78 152 Z" fill="#ea580c" {...S} />
      <rect x="58" y="112" width="152" height="10" rx="5" fill="#fb923c" {...S} />

      {/* Scattered seeds on table */}
      <ellipse cx="62" cy="156" rx="5" ry="2.8" transform="rotate(-15 62 156)" fill="#1e293b" />
      <circle cx="74" cy="160" r="2.8" fill="#facc15" stroke="#b45309" strokeWidth="1" />
      <circle cx="198" cy="158" r="2.8" fill="#facc15" stroke="#b45309" strokeWidth="1" />
    </VocabSvgCanvas>
  ),

  'cage': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Curved hanging hook from top */}
      <path d="M 152 6 L 152 20 A 8 8 0 1 1 144 28" fill="none" stroke="#b45309" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="152" cy="30" r="5" fill="none" stroke="#d97706" strokeWidth="2.8" />
      <GroundShadow cx={152} cy={172} rx={58} ry={7.5} />

      {/* Domed brass wire birdcage silhouette */}
      <path
        d="M 96 146 L 96 86 A 56 52 0 0 1 208 86 L 208 146 Z"
        fill="#ffffff"
        fillOpacity="0.65"
        stroke="#d97706"
        strokeWidth="3.2"
      />

      {/* Swinging perch inside cage */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 44px' }}>
        <path d="M 134 88 L 152 46 L 170 88" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="128" y1="88" x2="176" y2="88" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Vertical wire cage bars & horizontal cross-bands */}
      {[112, 128, 144, 160, 176, 192].map((bx) => {
        const dx = Math.abs(bx - 152)
        const topY = 86 - Math.sqrt(Math.max(0, 56 * 56 - dx * dx)) * (52 / 56)
        return (
          <line key={bx} x1={bx} y1={topY.toFixed(1)} x2={bx} y2="146" stroke="#f59e0b" strokeWidth="1.8" />
        )
      })}
      <line x1="96" y1="86" x2="208" y2="86" stroke="#d97706" strokeWidth="2.6" />
      <line x1="96" y1="118" x2="208" y2="118" stroke="#d97706" strokeWidth="2.2" />

      {/* Arched cage door outline */}
      <path d="M 136 146 L 136 112 A 16 14 0 0 1 168 112 L 168 146" fill="none" stroke="#b45309" strokeWidth="2.8" />

      {/* Side seed & water cups + removable tray base */}
      <rect x="86" y="122" width="12" height="16" rx="3" fill="#bae6fd" {...ST} />
      <rect x="206" y="122" width="12" height="16" rx="3" fill="#fde68a" {...ST} />
      <rect x="88" y="146" width="128" height="16" rx="6" fill="#2563eb" {...S} />
      <line x1="96" y1="154" x2="208" y2="154" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'collar (pet)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={78} ry={10} />

      {/* 3D ring pet collar back half (darker crimson interior) */}
      <ellipse cx="152" cy="84" rx="76" ry="26" fill="#991b1b" {...S} />
      <ellipse cx="152" cy="90" rx="66" ry="18" fill="#f4f8fd" {...S} />

      {/* Front leather collar band */}
      <path
        d="M 76 84 C 76 110 228 110 228 84 L 228 106 C 228 132 76 132 76 106 Z"
        fill="#ef4444"
        {...S}
      />
      {/* White contrast top-stitching */}
      <path
        d="M 82 91 C 94 111 210 111 222 91"
        fill="none"
        stroke="#fecaca"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      <path
        d="M 82 110 C 94 130 210 130 222 110"
        fill="none"
        stroke="#fecaca"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />

      {/* Metal belt buckle, keeper loop & sizing eyelets */}
      <rect x="114" y="96" width="24" height="28" rx="5" fill="#e2e8f0" {...S} />
      <rect x="120" y="102" width="12" height="16" rx="2" fill="#ef4444" {...ST} />
      <line x1="120" y1="110" x2="136" y2="110" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="98" y="96" width="8" height="27" rx="2" fill="#dc2626" {...S} />
      {[178, 192, 206].map((hx) => (
        <circle key={hx} cx={hx} cy="111" r="3" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.5" />
      ))}

      {/* Silver split ring + dangling gold paw ID tag & jingle bell */}
      <circle cx="154" cy="124" r="6.5" fill="none" stroke="#94a3b8" strokeWidth="2.8" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '154px 128px' }}>
        <circle cx="154" cy="146" r="16" fill="#facc15" {...S} />
        <PawEmblem cx={154} cy={147} scale={0.95} fill="#b45309" />
      </g>
      <circle cx="174" cy="134" r="6" fill="#fde047" {...ST} />
      <line x1="171" y1="136" x2="177" y2="136" stroke={INK} strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'doghouse': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={152} cy={162} rx={84} ry={9} />

      {/* Warm wooden side wall (3D perspective) + front gable wall */}
      <polygon points="184,78 238,88 238,154 184,158" fill="#b47b4c" {...S} />
      <line x1="184" y1="104" x2="238" y2="110" stroke="#85532c" strokeWidth="1.8" />
      <line x1="184" y1="130" x2="238" y2="133" stroke="#85532c" strokeWidth="1.8" />

      <polygon points="72,82 128,42 184,82 184,158 72,158" fill="#d97706" {...S} />
      {[98, 118, 138].map((py) => (
        <line key={py} x1="72" y1={py} x2="184" y2={py} stroke="#92400e" strokeWidth="1.7" />
      ))}

      {/* Dark cozy arched doorway */}
      <path d="M 104 158 L 104 114 A 24 24 0 0 1 152 114 L 152 158 Z" fill="#1e293b" {...S} />

      {/* Bone plaque mounted above doorway */}
      <BoneShape cx={128} cy={76} scale={0.82} fill="#fffbeb" />

      {/* Red pitched shingled roof */}
      <polygon points="128,34 184,76 248,86 190,46" fill="#dc2626" {...S} />
      <polyline points="62,88 128,38 192,86" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="62,88 128,38 192,86" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Food bowl outside doorway */}
      <polygon points="212,152 242,152 246,162 208,162" fill="#3b82f6" {...ST} />
    </VocabSvgCanvas>
  ),

  'kennel': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f4f8fd" floor="#e2e8f0" line="#cbd5e1" y={150} />
      <GroundShadow cx={152} cy={160} rx={86} ry={9} />

      {/* Ergonomic top carry handle */}
      <path d="M 122 48 L 128 36 L 166 36 L 172 48" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Hard-sided molded two-tone portable pet travel kennel */}
      {/* Bottom slate-blue shell */}
      <polygon points="64,102 200,102 238,110 238,154 198,158 64,152" fill="#2563eb" {...S} />
      {/* Top cream shell */}
      <polygon points="68,102 78,48 194,48 236,60 238,110 200,102" fill="#f8fafc" {...S} />

      {/* Side ventilation slots */}
      {[84, 98, 112, 126, 140].map((vx) => (
        <line key={vx} x1={vx} y1="64" x2={vx - 3} y2="84" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      ))}

      {/* Molded seam rim with fastener bolts */}
      <polyline points="60,102 202,102 242,110" fill="none" stroke={INK} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="60,102 202,102 242,110" fill="none" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Front recessed doorway with latched metal wire grid door */}
      <polygon points="198,58 232,66 232,148 198,150" fill="#1e293b" {...S} />
      {/* Soft cushion peeking at bottom of doorway */}
      <polygon points="200,138 230,136 230,147 200,149" fill="#fbbf24" />
      {/* Metal wire bars & spring latch */}
      {[206, 214, 222].map((gx) => (
        <line key={gx} x1={gx} y1="61" x2={gx} y2="148" stroke="#e2e8f0" strokeWidth="2" />
      ))}
      {[80, 100, 120, 136].map((gy) => (
        <line key={gy} x1="199" y1={gy} x2="231" y2={gy} stroke="#cbd5e1" strokeWidth="1.8" />
      ))}
      <rect x="195" y="98" width="9" height="12" rx="2" fill="#facc15" {...ST} />
    </VocabSvgCanvas>
  ),

  'leash / lead (for a pet) (often UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={96} ry={8} />

      {/* Partial pet collar & D-ring on bottom right where leash clips on */}
      <path d="M 196 146 C 218 130 256 130 276 146" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
      <path d="M 196 146 C 218 130 256 130 276 146" fill="none" stroke="#ef4444" strokeWidth="11.5" strokeLinecap="round" />
      <path d="M 226 134 L 226 120 A 10 8 0 0 1 246 120 L 246 134" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />

      {/* Padded wrist handle loop on top left */}
      <path
        d="M 86 66 C 48 84 32 56 48 36 C 64 18 96 36 86 66 Z"
        fill="none"
        stroke={INK}
        strokeWidth="13"
        strokeLinejoin="round"
      />
      <path
        d="M 86 66 C 48 84 32 56 48 36 C 64 18 96 36 86 66 Z"
        fill="none"
        stroke="#2563eb"
        strokeWidth="8.5"
        strokeLinejoin="round"
      />
      {/* Reinforced box-stitching collar on handle */}
      <rect x="78" y="58" width="16" height="14" rx="3" transform="rotate(32 86 65)" fill="#1e293b" {...ST} />

      {/* Flowing S-curve nylon webbing strap */}
      <path
        d="M 90 68 C 138 102 104 146 154 140 C 186 136 184 96 216 106"
        fill="none"
        stroke={INK}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 90 68 C 138 102 104 146 154 140 C 186 136 184 96 216 106"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M 90 68 C 138 102 104 146 154 140 C 186 136 184 96 216 106"
        fill="none"
        stroke="#bfdbfe"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />

      {/* Detailed silver swivel snap-hook carabiner */}
      <g transform="translate(222 110) rotate(24)">
        <rect x="-8" y="-6" width="10" height="12" rx="2" fill="#cbd5e1" {...ST} />
        <path d="M 2 -4 L 14 -4 A 7 7 0 1 1 10 8 L 2 4 Z" fill="#e2e8f0" {...S} />
        <circle cx="12" cy="2" r="3" fill="#f4f8fd" {...ST} />
      </g>

      <DirectionArrow x1={236} y1={72} x2={236} y2={98} color="#285bcc" width={3} head={7} className="vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'litter box / litter tray (often UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f4f8fd" floor="#e2e8f0" line="#cbd5e1" y={148} />
      <GroundShadow cx={152} cy={158} rx={94} ry={10} />

      {/* Molded turquoise plastic litter tray (isometric 3D view) */}
      <polygon points="56,104 102,72 246,72 208,104" fill="#0d9488" {...S} />
      {/* Sandy clumping cat litter filling interior */}
      <polygon points="68,104 106,78 234,78 200,104" fill="#fde68a" {...ST} />

      {/* Granular texture dots & tiny cat paw impressions in the sand */}
      {[96, 118, 144, 176, 198, 214, 132, 162].map((lx, i) => (
        <circle key={i} cx={lx} cy={88 + (i % 3) * 5} r="1.5" fill="#b45309" opacity="0.55" />
      ))}
      <PawEmblem cx={126} cy={92} scale={0.55} fill="#d97706" />
      <PawEmblem cx={152} cy={88} scale={0.55} fill="#d97706" />

      {/* Front & right outer walls of litter tray + rolled rim */}
      <polygon points="56,104 208,104 202,148 62,148" fill="#14b8a6" {...S} />
      <polygon points="208,104 246,72 238,116 202,148" fill="#0f766e" {...S} />
      <polyline points="52,104 208,104 250,70" fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="52,104 208,104 250,70" fill="none" stroke="#5eead4" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Slotted plastic litter scoop resting on right side */}
      <g transform="translate(226 128) rotate(-28)">
        <rect x="14" y="-4" width="28" height="8" rx="4" fill="#f97316" {...S} />
        <path d="M -18 -12 L 14 -9 L 14 9 L -18 12 Z" fill="#fb923c" {...S} />
        <line x1="-10" y1="-6" x2="6" y2="-5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="-10" y1="0" x2="6" y2="0" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="-10" y1="6" x2="6" y2="5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'rabbit hutch': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={152} cy={164} rx={94} ry={8} />

      {/* Four sturdy elevated wooden legs keeping hutch off damp ground */}
      <rect x="64" y="126" width="10" height="36" rx="2" fill="#85532c" {...S} />
      <rect x="230" y="126" width="10" height="36" rx="2" fill="#85532c" {...S} />
      <rect x="82" y="126" width="8" height="30" rx="2" fill="#5c381c" {...ST} />
      <rect x="214" y="126" width="8" height="30" rx="2" fill="#5c381c" {...ST} />

      {/* Main elevated wooden hutch body */}
      <rect x="58" y="56" width="188" height="74" rx="4" fill="#d97706" {...S} />

      {/* Left compartment: wire-mesh exercise/feeding bay with hay & water bottle */}
      <rect x="68" y="66" width="96" height="54" fill="#292524" {...S} />
      {/* Golden hay mound & rabbit silhouette ears inside */}
      <path d="M 72 120 Q 98 98 126 120 Z" fill="#facc15" />
      <ellipse cx="138" cy="108" rx="12" ry="10" fill="#f8fafc" />
      <ellipse cx="135" cy="94" rx="3" ry="8" fill="#f8fafc" />
      <ellipse cx="142" cy="94" rx="3" ry="8" fill="#f8fafc" />
      {/* Galvanized wire mesh grid */}
      {[84, 100, 116, 132, 148].map((wx) => (
        <line key={wx} x1={wx} y1="66" x2={wx} y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
      ))}
      {[80, 94, 108].map((wy) => (
        <line key={wy} x1="68" y1={wy} x2="164" y2={wy} stroke="#cbd5e1" strokeWidth="1.5" />
      ))}
      {/* Hanging water sipper bottle on wire door */}
      <rect x="78" y="74" width="12" height="24" rx="5" fill="#bae6fd" {...ST} />
      <rect x="79" y="96" width="10" height="5" fill="#ef4444" />

      {/* Right compartment: enclosed cozy timber sleeping box with wood latch */}
      <rect x="172" y="66" width="64" height="54" fill="#b45309" {...S} />
      <line x1="193" y1="66" x2="193" y2="120" stroke="#78350f" strokeWidth="1.8" />
      <line x1="215" y1="66" x2="215" y2="120" stroke="#78350f" strokeWidth="1.8" />
      <rect x="176" y="90" width="10" height="6" rx="2" fill="#facc15" {...ST} />

      {/* Sloped weatherproof forest-green roof */}
      <polygon points="48,58 256,48 256,58 48,66" fill="#15803d" {...S} />
    </VocabSvgCanvas>
  ),

  'terrarium': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CozyFloor wall="#f4f8fd" floor="#e2e8f0" line="#cbd5e1" y={156} />
      <GroundShadow cx={152} cy={164} rx={94} ry={7.5} />

      <defs>
        <linearGradient id={`${uid}-heat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Glass front-opening reptile & plant terrarium */}
      <rect x="54" y="48" width="196" height="108" rx="4" fill="#ecfdf5" {...S} />

      {/* Overhead dome heat lamp casting warm basking cone */}
      <polygon points="184,48 228,48 244,136 162,136" fill={`url(#${uid}-heat)`} className="vv-box vv-anim-rays" />
      <path d="M 188 46 A 18 16 0 0 1 224 46 Z" fill="#334155" {...S} />
      <circle cx="206" cy="48" r="6" fill="#fde047" />

      {/* Sandy & bark substrate layer */}
      <path d="M 56 132 Q 116 124 178 132 T 248 128 L 248 154 L 56 154 Z" fill="#d97706" />
      <rect x="56" y="140" width="192" height="14" fill="#92400e" />

      {/* Basking slate rock, twisted driftwood branch & desert succulent / fern */}
      <polygon points="172,134 192,114 228,118 238,134" fill="#94a3b8" {...S} />
      <path d="M 96 134 C 118 118 148 98 184 96" fill="none" stroke="#85532c" strokeWidth="8" strokeLinecap="round" />
      <path d="M 136 110 L 122 92" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />

      {/* Agave / succulent rosette on left */}
      <path d="M 78 134 L 66 112 L 78 122 L 82 104 L 88 122 L 100 112 L 88 134 Z" fill="#16a34a" {...ST} />

      {/* Round analog thermometer-hygrometer dial on back glass */}
      <circle cx="88" cy="74" r="10" fill="#ffffff" {...ST} />
      <line x1="88" y1="74" x2="93" y2="69" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

      {/* Top screen lid, sliding glass door seam & front ventilation strip */}
      <rect x="52" y="42" width="200" height="7" rx="2" fill="#1e293b" {...S} />
      <rect x="52" y="142" width="200" height="14" rx="2" fill="#1e293b" {...S} />
      <line x1="152" y1="49" x2="152" y2="142" stroke="#94a3b8" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'food': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <CozyFloor wall="#fff7ed" floor="#fed7aa" line="#fdba74" y={150} />
      <GroundShadow cx={104} cy={156} rx={42} ry={6.5} />
      <GroundShadow cx={196} cy={158} rx={52} ry={7.5} />

      {/* Upright bag of crunchy pet food on left */}
      <g transform="rotate(-5 102 98)">
        <polygon points="68,42 136,42 140,152 64,152" fill="#f59e0b" {...S} />
        {/* Crimped top seal */}
        <rect x="66" y="34" width="72" height="10" rx="2" fill="#d97706" {...S} />
        <rect x="74" y="64" width="56" height="58" rx="10" fill="#ffffff" {...ST} />
        <PawEmblem cx={102} cy={88} scale={1.2} fill="#ef4444" />
        <BoneShape cx={102} cy={110} scale={0.62} fill="#fde68a" />
      </g>

      {/* Falling kibble pellets pouring into bowl */}
      <circle cx="168" cy="78" r="4" fill="#78350f" className="vv-anim-rain" />
      <circle cx="188" cy="72" r="4" fill="#92400e" className="vv-anim-rain-2" />
      <circle cx="204" cy="82" r="3.8" fill="#78350f" className="vv-anim-rain-3" />

      {/* Mound of brown kibble pellets + bone biscuit inside pet food bowl */}
      <path d="M 156 124 Q 196 88 236 124 Z" fill="#78350f" {...S} />
      {[
        [174, 116],
        [188, 108],
        [204, 109],
        [218, 117],
        [196, 118],
      ].map(([kx, ky], i) => (
        <circle key={i} cx={kx} cy={ky} r="5.5" fill="#92400e" stroke={INK} strokeWidth="1.4" />
      ))}
      <BoneShape cx={196} cy={99} scale={0.65} rotate={12} fill="#fde68a" />

      {/* Sturdy blue trapezium pet food bowl */}
      <polygon points="150,122 242,122 252,156 140,156" fill="#2563eb" {...S} />
      <ellipse cx="196" cy="122" rx="46" ry="6" fill="#93c5fd" {...S} />
      <BoneShape cx={196} cy={141} scale={0.58} fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Animal body parts (6 terms)
     ======================================================================== */
  'claw(s)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Bright focal spotlight ring highlighting the curved sharp claws */}
      <circle cx="186" cy="96" r="56" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="6 5" />
      <circle cx="186" cy="96" r="44" fill="#ffffff" opacity="0.65" />

      {/* Furry cat forearm & paw extending from left */}
      <path
        d="M 24 82 L 128 74 C 154 72 168 82 168 96 C 168 112 152 122 128 120 L 24 114 Z"
        fill="#fb923c"
        {...S}
      />
      <path d="M 46 79 L 52 94 M 74 77 L 80 94 M 102 76 L 108 92" stroke="#c2410c" strokeWidth="3.2" strokeLinecap="round" />

      {/* Three distinct furred digits with unsheathed curved sharp ivory claws! */}
      {[
        { ty: 78, cy: 70, rot: -14 },
        { ty: 96, cy: 94, rot: 0 },
        { ty: 114, cy: 118, rot: 14 },
      ].map((d, idx) => (
        <g key={idx}>
          <ellipse cx="162" cy={d.ty} rx="18" ry="9.5" fill="#fed7aa" {...S} />
          {/* Hooked sharp ivory claw */}
          <g transform={`translate(176 ${d.ty}) rotate(${d.rot})`}>
            <path
              d="M 0 -5 C 18 -6 32 4 36 18 C 24 10 12 6 0 5 Z"
              fill="#fffbeb"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 4 -2 Q 18 0 28 10" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </g>
      ))}

      <DirectionArrow x1={258} y1={52} x2={218} y2={76} color="#ea580c" width={3.4} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'ears': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Dual focal highlight halos behind both animal ears */}
      <circle cx="106" cy="58" r="38" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="5 4" />
      <circle cx="198" cy="58" r="38" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="5 4" />

      {/* Vivid highlighted upright animal ears (slightly twitching) */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '122px 92px' }}>
        <path d="M 102 96 C 84 62 90 24 110 24 C 128 24 134 62 128 94 Z" fill="#f59e0b" {...S} />
        <path d="M 107 88 C 95 62 99 36 110 36 C 121 36 124 62 120 88 Z" fill="#fda4af" stroke={INK} strokeWidth="1.5" />
      </g>

      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '182px 92px' }}>
        <path d="M 176 94 C 170 62 176 24 194 24 C 214 24 220 62 202 96 Z" fill="#f59e0b" {...S} />
        <path d="M 184 88 C 180 62 183 36 194 36 C 205 36 209 62 197 88 Z" fill="#fda4af" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Softly muted neutral animal head below for unmistakable anatomical context */}
      <ellipse cx="152" cy="126" rx="44" ry="38" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="136" cy="120" r="3.5" fill="#64748b" />
      <circle cx="168" cy="120" r="3.5" fill="#64748b" />
      <ellipse cx="152" cy="134" rx="14" ry="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
      <ellipse cx="152" cy="131" rx="5.5" ry="3.8" fill="#64748b" />

      {/* Focal arrows pointing squarely to both ears */}
      <DirectionArrow x1={40} y1={56} x2={76} y2={56} color="#285bcc" width={3.2} head={8} className="vv-anim-slide-right" />
      <DirectionArrow x1={264} y1={56} x2={228} y2={56} color="#285bcc" width={3.2} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'fur': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Small cat/dog silhouette on left for context */}
      <g opacity="0.85">
        <path d="M 42 152 C 40 120 52 98 72 98 C 92 98 102 120 100 152 Z" fill="#d97706" {...S} />
        <polygon points="54,84 58,66 68,78" fill="#d97706" {...S} />
        <polygon points="90,84 86,66 76,78" fill="#d97706" {...S} />
        <circle cx="72" cy="88" r="16" fill="#f59e0b" {...S} />
        <circle cx="80" cy="122" r="12" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="3 3" />
      </g>

      {/* Connector callout lines to zoom loupe */}
      <line x1="90" y1="114" x2="146" y2="52" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="90" y1="130" x2="152" y2="144" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 4" />

      {/* Magnified circular loupe showing dense, plush, silky golden fur strands & tufts! */}
      <defs>
        <clipPath id={`${uid}-furzoom`}>
          <circle cx="196" cy="96" r="56" />
        </clipPath>
        <linearGradient id={`${uid}-furgrad`} x1="144" y1="40" x2="246" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${uid}-furzoom)`}>
        <circle cx="196" cy="96" r="56" fill={`url(#${uid}-furgrad)`} />
        {/* Layered jagged feathered fur coat tufts sweeping diagonally down-right */}
        <path
          d="M 134 114 L 258 102 L 258 148 L 246 134 L 240 152 L 228 134 L 218 152 L 206 134 L 194 152 L 182 135 L 170 152 L 158 135 L 146 150 L 134 138 Z"
          fill="#d97706"
        />
        <path
          d="M 134 86 L 258 74 L 258 122 L 246 106 L 236 126 L 224 106 L 214 126 L 202 106 L 190 126 L 178 106 L 166 126 L 154 108 L 144 124 L 134 112 Z"
          fill="#f59e0b"
        />
        <path
          d="M 134 58 L 258 48 L 258 96 L 244 80 L 234 100 L 222 80 L 212 102 L 200 82 L 188 102 L 176 82 L 164 100 L 152 82 L 142 98 L 134 86 Z"
          fill="#fbbf24"
        />
        <path
          d="M 134 34 L 258 34 L 258 70 L 246 54 L 236 74 L 224 56 L 212 76 L 200 56 L 188 76 L 176 56 L 164 74 L 152 58 L 142 72 L 134 62 Z"
          fill="#fcd34d"
        />
        {/* Dense soft sweeping individual hair strands for unmistakable plush fur texture */}
        {[
          [148, 44, 156, 68, '#b45309', 1.8],
          [160, 42, 168, 66, '#fffbeb', 1.9],
          [172, 44, 182, 70, '#d97706', 1.8],
          [184, 40, 194, 68, '#fef3c7', 2],
          [198, 42, 208, 68, '#b45309', 1.7],
          [212, 44, 222, 70, '#fffbeb', 1.9],
          [226, 44, 236, 68, '#d97706', 1.8],
          [238, 48, 248, 72, '#fef3c7', 1.8],
          [144, 68, 154, 96, '#92400e', 1.8],
          [156, 66, 166, 94, '#fef3c7', 2],
          [168, 68, 178, 96, '#b45309', 1.9],
          [180, 66, 190, 96, '#fffbeb', 2.1],
          [194, 68, 204, 98, '#92400e', 1.9],
          [206, 66, 218, 96, '#fef3c7', 2],
          [220, 68, 230, 96, '#b45309', 1.8],
          [232, 68, 244, 96, '#fffbeb', 1.9],
          [148, 94, 158, 124, '#78350f', 1.8],
          [162, 92, 172, 122, '#fde68a', 2],
          [174, 94, 184, 124, '#92400e', 1.9],
          [188, 94, 198, 124, '#fef3c7', 2.1],
          [200, 92, 212, 122, '#78350f', 1.9],
          [214, 94, 224, 124, '#fde68a', 2],
          [226, 94, 238, 122, '#92400e', 1.8],
          [238, 96, 248, 122, '#fef3c7', 1.8],
          [156, 120, 166, 148, '#78350f', 1.9],
          [170, 120, 180, 148, '#fcd34d', 2],
          [184, 120, 194, 150, '#78350f', 1.9],
          [198, 120, 208, 150, '#fde68a', 2],
          [212, 118, 222, 148, '#78350f', 1.9],
          [226, 120, 236, 146, '#fcd34d', 1.9],
        ].map(([x1, y1, x2, y2, col, sw], i) => (
          <path
            key={i}
            d={`M ${x1} ${y1} Q ${x1 + 2} ${(y1 + y2) / 2} ${x2} ${y2}`}
            fill="none"
            stroke={col}
            strokeWidth={sw}
            strokeLinecap="round"
            opacity="0.88"
          />
        ))}
        {/* Soft glossy fur coat sheen band */}
        <path d="M 156 76 Q 196 64 236 78" fill="none" stroke="#fffbeb" strokeWidth="3.2" strokeLinecap="round" opacity="0.6" />
      </g>
      <circle cx="196" cy="96" r="56" fill="none" stroke="#285bcc" strokeWidth="4" />
      <StarFourPoint cx={232} cy={62} r={7} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'legs': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={162} rx={76} ry={8} />

      {/* Highlight zone backdrop behind the four animal legs */}
      <rect x="74" y="102" width="142" height="62" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="6 4" />

      {/* FOUR vivid highlighted jointed animal legs (two back, two front) */}
      <path d="M 94 104 L 88 130 L 92 156" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 94 104 L 88 130 L 92 156" fill="none" stroke="#d97706" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 172 104 L 168 130 L 170 156" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 172 104 L 168 130 L 170 156" fill="none" stroke="#d97706" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 112 104 L 106 132 L 112 156" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 112 104 L 106 132 L 112 156" fill="none" stroke="#fbbf24" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 190 104 L 194 132 L 190 156" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 190 104 L 194 132 L 190 156" fill="none" stroke="#fbbf24" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Softly muted neutral upper body, tail & head above */}
      <path d="M 86 82 Q 66 74 70 58" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      <rect x="82" y="68" width="122" height="38" rx="18" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="204" cy="54" r="18" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.2" />
      <rect x="212" y="50" width="22" height="14" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <path d="M 192 44 C 184 46 182 62 190 68 C 196 68 198 56 196 46 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="1.8" />

      <DirectionArrow x1={266} y1={132} x2={224} y2={132} color="#d97706" width={3.4} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'paws': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      {/* Focal highlight halo */}
      <circle cx="144" cy="98" r="64" fill="#ffffff" stroke="#ec4899" strokeWidth="2.6" strokeDasharray="6 5" />

      {/* Two upturned furry paws displaying soft pink central pads and toe beans! */}
      {[98, 184].map((px, idx) => (
        <g key={px} transform={`translate(${px} 106) rotate(${idx === 0 ? -8 : 8})`}>
          {/* Furry wrist */}
          <rect x="-22" y="8" width="44" height="52" rx="16" fill="#cbd5e1" {...S} />
          {/* Rounded furry paw contour */}
          <ellipse cx="0" cy="-2" rx="30" ry="26" fill="#f8fafc" {...S} />
          {/* Soft pink central metacarpal heart-lobed pad */}
          <path
            d="M -12 8 C -14 -2 -5 -6 0 -4 C 5 -6 14 -2 12 8 C 10 15 -10 15 -12 8 Z"
            fill="#f472b6"
            stroke={INK}
            strokeWidth="1.8"
          />
          {/* Four pink oval toe beans */}
          <ellipse cx="-16" cy="-8" rx="4.8" ry="6.5" transform="rotate(-20 -16 -8)" fill="#f472b6" stroke={INK} strokeWidth="1.7" />
          <ellipse cx="-6" cy="-15" rx="4.8" ry="6.8" transform="rotate(-6 -6 -15)" fill="#f472b6" stroke={INK} strokeWidth="1.7" />
          <ellipse cx="6" cy="-15" rx="4.8" ry="6.8" transform="rotate(6 6 -15)" fill="#f472b6" stroke={INK} strokeWidth="1.7" />
          <ellipse cx="16" cy="-8" rx="4.8" ry="6.5" transform="rotate(20 16 -8)" fill="#f472b6" stroke={INK} strokeWidth="1.7" />
        </g>
      ))}

      {/* Subtle paw print trail on right + directional arrow */}
      <PawEmblem cx={256} cy={138} scale={0.95} fill="#fbcfe8" />
      <DirectionArrow x1={266} y1={68} x2={224} y2={84} color="#db2777" width={3.2} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'tail (animal)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={118} cy={158} rx={58} ry={8} />

      {/* Softly muted pet rear & torso on left */}
      <rect x="66" y="120" width="12" height="36" rx="5" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.1" />
      <rect x="134" y="120" width="12" height="36" rx="5" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.1" />
      <rect x="52" y="86" width="108" height="42" rx="20" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="62" cy="72" r="17" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.2" />
      <polygon points="50,60 54,44 64,56" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />

      {/* Bright focal zone & dashed wagging motion arcs */}
      <circle cx="206" cy="84" r="50" fill="#fef3c7" opacity="0.7" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 4" />
      <path d="M 176 48 A 42 42 0 0 1 236 62" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 4" />

      {/* Vivid, fluffy golden-orange wagging tail! */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '158px 98px' }}>
        <path
          d="M 156 98 C 176 92 184 52 214 48 C 232 46 238 64 222 78 C 206 92 190 108 158 108 Z"
          fill="#f97316"
          {...S}
        />
        {/* Cream fluffy tail tip */}
        <path
          d="M 204 51 C 222 46 236 58 224 74 C 214 70 206 62 204 51 Z"
          fill="#fffbeb"
          {...ST}
        />
      </g>

      <DirectionArrow x1={266} y1={124} x2={228} y2={98} color="#ea580c" width={3.4} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Animal sounds and actions (15 terms)
     ======================================================================== */
  'bark': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <CozyFloor wall="#eff6ff" floor="#dbeafe" line="#bfdbfe" y={154} />
      <GroundShadow cx={106} cy={160} rx={52} ry={7.5} />

      {/* Alert golden dog sitting upright, head tilted up with wide-open barking jaws */}
      <path d="M 68 144 Q 50 132 56 112" fill="none" stroke="#d97706" strokeWidth="7" strokeLinecap="round" />
      <path d="M 72 154 C 70 116 86 96 108 98 C 128 100 136 122 132 154 Z" fill="#f59e0b" {...S} />
      <rect x="114" y="124" width="13" height="32" rx="6" fill="#fbbf24" {...S} />
      <path d="M 94 102 Q 112 108 126 98" fill="none" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />

      {/* Barking head tilted upward with wide open mouth */}
      <g transform="rotate(-18 118 76)">
        <circle cx="116" cy="74" r="21" fill="#fbbf24" {...S} />
        <path d="M 98 66 C 88 72 88 90 98 94 C 105 94 106 80 104 68 Z" fill="#b45309" {...S} />
        {/* Upper snout & open lower jaw */}
        <path d="M 128 62 L 156 58 C 160 59 160 69 152 71 L 128 74 Z" fill="#fef3c7" {...S} />
        <path d="M 126 76 L 150 82 C 152 87 146 91 138 89 L 120 84 Z" fill="#fef3c7" {...S} />
        <polygon points="128,74 148,71 144,81 126,77" fill="#be123c" />
        <ellipse cx="156" cy="61" rx="4.2" ry="3" fill={INK} />
        <EyeDot cx={123} cy={65} r={2.8} />
      </g>

      {/* Sharp energetic acoustic bark bursts & expanding sound waves */}
      <g className="vv-box vv-anim-slide-right">
        <polygon points="168,54 192,38 184,52 204,46 178,62" fill="#ef4444" />
        <polygon points="174,72 202,68 190,77 208,80 178,82" fill="#f97316" />
      </g>
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 206 40 A 34 34 0 0 1 214 92" fill="none" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 224 28 A 50 50 0 0 1 236 104" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M 242 18 A 66 66 0 0 1 256 116" fill="none" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'bleat': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={112} cy={159} rx={52} ry={7.5} />

      {/* Fluffy white sheep/lamb tilting head up to bleat */}
      <rect x="82" y="128" width="8" height="30" rx="4" fill="#1e293b" {...S} />
      <rect x="126" y="128" width="8" height="30" rx="4" fill="#1e293b" {...S} />
      <rect x="92" y="130" width="9" height="30" rx="4" fill="#334155" {...S} />
      <rect x="136" y="130" width="9" height="30" rx="4" fill="#334155" {...S} />

      <path
        d="M 66 112 A 15 15 0 0 1 84 90 A 18 18 0 0 1 116 84 A 18 18 0 0 1 146 92 A 15 15 0 0 1 156 118 A 16 16 0 0 1 128 136 L 88 136 A 15 15 0 0 1 66 112 Z"
        fill="#ffffff"
        {...S}
      />

      {/* Tilted dark face with open pink bleating mouth */}
      <g transform="rotate(-18 156 88)">
        <ellipse cx="140" cy="84" rx="10" ry="4.5" transform="rotate(-18 140 84)" fill="#334155" {...S} />
        <ellipse cx="158" cy="86" rx="17" ry="14" fill="#334155" {...S} />
        <path d="M 144 76 A 8 8 0 0 1 164 76 Z" fill="#ffffff" {...S} />
        <circle cx="160" cy="82" r="2.2" fill="#ffffff" />
        {/* Open pink mouth */}
        <polygon points="172,85 180,82 178,92 170,90" fill="#fb7185" stroke={INK} strokeWidth="1.4" />
      </g>

      {/* Quavering sinusoidal tremolo bleat sound waves */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 186 72 Q 196 62 206 72 T 226 72 T 246 72 T 266 72"
          fill="none"
          stroke="#0d9488"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 192 54 Q 202 44 212 54 T 232 54 T 252 54"
          fill="none"
          stroke="#14b8a6"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 184 56 A 26 26 0 0 1 188 92" fill="none" stroke="#2dd4bf" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'croak': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Pond water & notched green lily pad */}
      <rect x="0" y="114" width="304" height="78" fill="#38bdf8" opacity="0.55" />
      <ellipse cx="136" cy="150" rx="84" ry="18" fill="none" stroke="#0284c7" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 136 148 L 204 142 A 68 18 0 1 1 198 134 Z"
        fill="#22c55e"
        {...S}
      />

      {/* Plump green pond frog sitting on lily pad */}
      {/* Folded hind frog legs */}
      <ellipse cx="96" cy="134" rx="18" ry="12" transform="rotate(-20 96 134)" fill="#16a34a" {...S} />
      <ellipse cx="94" cy="144" rx="16" ry="5" fill="#15803d" {...S} />

      {/* Frog torso */}
      <ellipse cx="128" cy="122" rx="30" ry="24" fill="#4ade80" {...S} />
      <rect x="118" y="126" width="9" height="20" rx="4" fill="#22c55e" {...S} />
      <rect x="142" y="126" width="9" height="20" rx="4" fill="#22c55e" {...S} />

      {/* Broad frog head & bulging golden eyes */}
      <ellipse cx="140" cy="94" rx="26" ry="16" fill="#4ade80" {...S} />
      <circle cx="128" cy="80" r="8.5" fill="#4ade80" {...S} />
      <circle cx="128" cy="80" r="5" fill="#fde047" stroke={INK} strokeWidth="1.5" />
      <circle cx="128" cy="80" r="2.3" fill={INK} />

      <circle cx="152" cy="80" r="8.5" fill="#4ade80" {...S} />
      <circle cx="152" cy="80" r="5" fill="#fde047" stroke={INK} strokeWidth="1.5" />
      <circle cx="152" cy="80" r="2.3" fill={INK} />
      <path d="M 122 96 Q 144 102 164 95" fill="none" {...S} />

      {/* Huge inflated round vocal throat sac pulsing! */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="158" cy="112" r="20" fill="#fef08a" {...S} />
        <path d="M 148 102 A 14 14 0 0 1 168 102" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Deep resonant bass croak sound arcs */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 190 88 A 32 32 0 0 1 190 132" fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 210 76 A 48 48 0 0 1 210 144" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M 230 64 A 64 64 0 0 1 230 156" fill="none" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'crow (cockerel)': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-dawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="65%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fdba74" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-dawn)`} />
      {/* Rising morning sun */}
      <SunWithRays cx={246} cy={128} r={28} rayLen={11} fill="#fde047" rayColor="#f59e0b" />
      <path d="M 0 150 Q 98 136 204 148 T 304 144 L 304 192 L 0 192 Z" fill="#4ade80" />

      {/* Wooden fence post */}
      <rect x="88" y="128" width="28" height="64" fill="#85532c" {...S} />
      <rect x="18" y="144" width="136" height="9" rx="2" fill="#b47b4c" {...S} />

      {/* Proud rooster (cockerel) standing on fence post throwing head back to crow */}
      <line x1="96" y1="112" x2="96" y2="128" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="108" y1="112" x2="108" y2="128" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />

      {/* Arching emerald-teal sickle tail plumes */}
      <path d="M 78 96 C 48 68 36 86 44 114 C 50 96 60 92 78 104 Z" fill="#0f766e" {...S} />
      <path d="M 82 92 C 56 54 38 66 42 94 C 52 78 64 80 82 98 Z" fill="#115e59" {...S} />

      {/* Puffed chest & golden-copper hackles */}
      <path
        d="M 76 98 C 76 118 102 122 120 112 C 134 102 132 82 122 64 L 104 68 C 102 82 86 84 76 98 Z"
        fill="#ea580c"
        {...S}
      />
      <ellipse cx="98" cy="102" rx="14" ry="10" fill="#9a3412" {...S} />

      {/* Red crown comb, wattle & wide-open crowing beak */}
      <path d="M 102 58 C 98 44 108 40 112 50 C 116 40 124 44 122 54 Z" fill="#ef4444" {...S} />
      <circle cx="116" cy="60" r="10" fill="#f97316" {...S} />
      <polygon points="124,54 142,46 126,61" fill="#facc15" {...S} />
      <polygon points="125,61 140,63 123,66" fill="#facc15" {...S} />
      <path d="M 120 66 C 118 78 128 78 126 66 Z" fill="#ef4444" {...ST} />
      <EyeDot cx={116} cy={57} r={2} />

      {/* Bold sunrise crowing sound waves */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 152 38 A 28 28 0 0 1 160 76" fill="none" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 170 28 A 44 44 0 0 1 182 86" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <path d="M 188 18 A 60 60 0 0 1 204 96" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'gallop': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      {/* Airborne shadow smaller & lighter beneath leaping horse */}
      <GroundShadow cx={158} cy={162} rx={62} ry={5.5} opacity={0.07} />

      {/* Speed wind lines & kicked-up turf dust puffs */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="24" y1="78" x2="68" y2="78" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
        <line x1="16" y1="98" x2="56" y2="98" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="32" y1="118" x2="72" y2="118" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <circle cx="62" cy="148" r="8" fill="#fef3c7" opacity="0.85" className="vv-anim-steam" />
      <circle cx="48" cy="152" r="6" fill="#fef3c7" opacity="0.75" className="vv-anim-steam-2" />

      {/* Full airborne galloping horse (all four hooves off the ground!) */}
      <g className="vv-box vv-anim-bounce">
        {/* Streaming horizontal tail */}
        <path d="M 96 92 C 66 84 46 92 38 104 C 58 104 76 102 96 100 Z" fill="#3f1d0b" {...S} />

        {/* Extended rear & front galloping legs */}
        <path d="M 104 104 L 78 122 L 62 134" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 104 104 L 78 122 L 62 134" fill="none" stroke="#9a3412" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M 116 106 L 96 128 L 80 138" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 116 106 L 96 128 L 80 138" fill="none" stroke="#c2410c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M 184 100 L 214 114 L 228 130" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 184 100 L 214 114 L 228 130" fill="none" stroke="#9a3412" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M 192 98 L 228 104 L 248 118" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 192 98 L 228 104 L 248 118" fill="none" stroke="#c2410c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Muscular galloping torso & forward-stretched neck */}
        <ellipse cx="148" cy="96" rx="52" ry="20" transform="rotate(-6 148 96)" fill="#c2410c" {...S} />
        <path d="M 178 82 C 188 64 202 52 218 48 L 226 62 C 212 72 200 86 192 98 Z" fill="#c2410c" {...S} />
        {/* Streaming mane */}
        <path d="M 174 80 C 178 62 194 48 212 46 C 194 58 186 70 182 82 Z" fill="#3f1d0b" {...S} />

        {/* Forward equine head */}
        <polygon points="216,48 220,35 225,46" fill="#c2410c" {...S} />
        <path d="M 216 46 L 254 58 C 258 61 256 71 246 70 L 218 62 Z" fill="#c2410c" {...S} />
        <EyeDot cx={231} cy={54} r={2.4} />
      </g>
    </VocabSvgCanvas>
  ),

  'hiss': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <CozyFloor wall="#fef2f2" floor="#fee2e2" line="#fecaca" y={152} />
      <GroundShadow cx={116} cy={158} rx={54} ry={7.5} />

      {/* Defensive arched-back cat with bristled spine & bottle-brush tail */}
      <g className="vv-box vv-anim-shiver">
        {/* Puffed bottle-brush vertical tail */}
        <path
          d="M 68 116 C 52 94 50 52 64 46 C 78 42 80 86 76 116 Z"
          fill="#334155"
          {...S}
        />

        {/* Stiff straight legs & high Halloween-arched bristled spine */}
        <rect x="74" y="114" width="10" height="40" rx="4" fill="#1e293b" {...S} />
        <rect x="86" y="116" width="10" height="38" rx="4" fill="#334155" {...S} />
        <rect x="136" y="114" width="10" height="40" rx="4" fill="#1e293b" {...S} />
        <rect x="148" y="116" width="10" height="38" rx="4" fill="#334155" {...S} />

        <path
          d="M 70 120 C 74 62 104 50 116 52 L 120 44 L 125 54 L 131 46 L 135 58 C 148 68 156 92 158 120 C 138 96 94 96 70 120 Z"
          fill="#334155"
          {...S}
        />

        {/* Flattened airplane ears, fierce slit eyes & wide-open hissing jaws with fangs! */}
        <polygon points="146,84 128,74 148,74" fill="#334155" {...S} />
        <polygon points="166,80 150,68 168,72" fill="#334155" {...S} />
        <circle cx="160" cy="92" r="18" fill="#334155" {...S} />
        {/* Open pink hissing mouth + sharp white fangs */}
        <polygon points="164,92 182,88 178,106 162,102" fill="#fb7185" {...ST} />
        <polygon points="172,90 174,96 176,90" fill="#ffffff" />
        <polygon points="171,104 173,99 175,104" fill="#ffffff" />
        {/* Angry yellow cat eye */}
        <ellipse cx="164" cy="85" rx="4.8" ry="3.5" transform="rotate(14 164 85)" fill="#fde047" stroke={INK} strokeWidth="1.5" />
        <line x1="164" y1="82" x2="164" y2="88" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Pressurized serpentine hiss air streams */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 190 92 C 206 84 218 100 236 90 C 250 82 260 94 274 88" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 192 104 C 208 98 220 112 238 104 C 252 98 262 108 272 104" fill="none" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 188 80 Q 208 70 228 76" fill="none" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'hop': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />

      {/* Grassy launch pad on left & landing tuft on right + dashed parabolic hop arcs! */}
      <ellipse cx="58" cy="154" rx="22" ry="6" fill="#22c55e" />
      <ellipse cx="244" cy="154" rx="22" ry="6" fill="#22c55e" />
      <path
        d="M 58 148 Q 116 58 182 114"
        fill="none"
        stroke="#285bcc"
        strokeWidth="2.8"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={214} y1={120} x2={236} y2={142} color="#285bcc" width={3} head={8} />

      {/* Energetic white bunny mid-hop high in the air */}
      <GroundShadow cx={154} cy={156} rx={36} ry={5} opacity={0.07} />
      <g className="vv-box vv-anim-bounce">
        <circle cx="114" cy="96" r="9" fill="#ffffff" {...S} />
        {/* Powerful kicking hind legs */}
        <ellipse cx="116" cy="116" rx="18" ry="6" transform="rotate(28 116 116)" fill="#ffffff" {...S} />

        {/* Streamlined leaping rabbit body */}
        <ellipse cx="150" cy="94" rx="34" ry="18" transform="rotate(-14 150 94)" fill="#ffffff" {...S} />
        {/* Reached-forward front paws */}
        <ellipse cx="186" cy="98" rx="12" ry="5" transform="rotate(18 186 98)" fill="#ffffff" {...S} />

        {/* Swept-back bunny ears & happy head */}
        <ellipse cx="162" cy="58" rx="6" ry="18" transform="rotate(-38 162 58)" fill="#e2e8f0" {...S} />
        <ellipse cx="170" cy="56" rx="6" ry="18" transform="rotate(-28 170 56)" fill="#ffffff" {...S} />
        <ellipse cx="170" cy="56" rx="3" ry="12" transform="rotate(-28 170 56)" fill="#fda4af" />

        <circle cx="180" cy="76" r="15" fill="#ffffff" {...S} />
        <EyeDot cx={185} cy={73} r={2.5} />
        <circle cx="195" cy="76" r="2.3" fill="#fb7185" />
      </g>
    </VocabSvgCanvas>
  ),

  'meow': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <CozyFloor wall="#fdf4ff" floor="#fae8ff" line="#f5d0fe" y={152} />
      <GroundShadow cx={116} cy={158} rx={48} ry={7.5} />

      {/* Sweet sitting cream-and-ginger cat looking upward with open pink mouth */}
      <path d="M 84 146 C 62 142 58 116 70 106" fill="none" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" />
      <path d="M 88 154 C 86 122 98 100 116 100 C 134 100 144 122 142 154 Z" fill="#fed7aa" {...S} />
      <rect x="104" y="126" width="11" height="28" rx="5.5" fill="#fffbeb" {...S} />
      <rect x="120" y="126" width="11" height="28" rx="5.5" fill="#fffbeb" {...S} />

      {/* Head tilted gently up with open melodic mouth */}
      <g transform="rotate(-12 122 78)">
        <polygon points="100,66 102,42 118,56" fill="#fb923c" {...S} />
        <polygon points="140,66 140,42 124,56" fill="#fb923c" {...S} />
        <circle cx="122" cy="76" r="21" fill="#fed7aa" {...S} />
        <EyeDot cx={115} cy={71} r={2.8} />
        <EyeDot cx={131} cy={71} r={2.8} />
        <polygon points="125,77 122,74 128,74" fill="#fb7185" />
        {/* Open oval meow mouth */}
        <ellipse cx="126" cy="85" rx="5.5" ry="6.5" fill="#fb7185" {...ST} />
      </g>

      {/* Smooth melodic sound arcs & floating musical notes */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 158 62 A 24 24 0 0 1 164 92" fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
        <path d="M 176 52 A 38 38 0 0 1 184 102" fill="none" stroke="#c084fc" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
      </g>
      <MusicNote cx={206} cy={62} color="#9333ea" className="vv-anim-float" />
      <MusicNote cx={234} cy={46} color="#ec4899" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'molt': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <CozyFloor wall="#f0f9ff" floor="#e0f2fe" line="#bae6fd" y={154} />
      {/* Perch branch */}
      <line x1="36" y1="98" x2="216" y2="98" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />

      {/* Perched bird puffing & shaking loose old feathers */}
      <g className="vv-box vv-anim-shiver">
        <line x1="118" y1="84" x2="116" y2="98" stroke="#d97706" strokeWidth="2.5" />
        <line x1="132" y1="84" x2="132" y2="98" stroke="#d97706" strokeWidth="2.5" />
        <polygon points="98,74 68,84 74,92 104,80" fill="#0284c7" {...S} />
        <ellipse cx="124" cy="68" rx="24" ry="18" fill="#38bdf8" {...S} />
        {/* Ruffled raised wing shedding feathers */}
        <path d="M 110 62 C 102 40 128 34 138 56 C 132 68 116 70 110 62 Z" fill="#7dd3fc" {...S} />
        <circle cx="144" cy="54" r="13" fill="#38bdf8" {...S} />
        <polygon points="156,52 168,56 156,60" fill="#f59e0b" {...S} />
        <EyeDot cx={146} cy={52} r={2.3} />
      </g>

      {/* Drifting shed feathers floating down through the air! */}
      <g className="vv-anim-snow">
        <path d="M 176 74 C 188 68 202 74 206 84 C 194 86 182 82 176 74 Z" fill="#38bdf8" {...ST} />
        <line x1="172" y1="73" x2="204" y2="83" stroke="#ffffff" strokeWidth="1.4" />
      </g>
      <g className="vv-anim-snow-2">
        <path d="M 218 96 C 232 92 244 98 246 108 C 234 110 222 104 218 96 Z" fill="#7dd3fc" {...ST} />
        <line x1="214" y1="95" x2="244" y2="107" stroke="#ffffff" strokeWidth="1.4" />
      </g>
      <g className="vv-anim-snow-3">
        <path d="M 82 110 C 94 104 108 110 110 120 C 98 122 86 118 82 110 Z" fill="#0ea5e9" {...ST} />
      </g>

      {/* Shed feathers already resting on floor below */}
      <path d="M 144 158 C 158 152 174 154 178 162 C 164 166 150 164 144 158 Z" fill="#38bdf8" {...ST} />
      <path d="M 188 162 C 202 156 218 158 222 166 C 208 170 194 168 188 162 Z" fill="#7dd3fc" {...ST} />
    </VocabSvgCanvas>
  ),

  'purr': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <CozyFloor wall="#fffbeb" floor="#fef3c7" line="#fde68a" y={148} />
      <GroundShadow cx={152} cy={156} rx={78} ry={10} />

      {/* Soft round lavender sleeping cushion */}
      <ellipse cx="152" cy="144" rx="74" ry="20" fill="#ddd6fe" {...S} />

      {/* Gentle concentric sinusoidal purr vibration rings radiating from curled cat */}
      <g className="vv-box vv-anim-pulse-ring">
        <ellipse cx="152" cy="116" rx="68" ry="38" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="7 5" />
        <ellipse cx="152" cy="116" rx="84" ry="48" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="5 6" opacity="0.7" />
      </g>

      {/* Peacefully curled-up sleeping tabby cat (mouth closed, crescent happy eyes) */}
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="152" cy="126" rx="50" ry="26" fill="#fb923c" {...S} />
        <path d="M 134 102 L 138 116 M 150 100 L 152 116 M 166 102 L 164 116" stroke="#c2410c" strokeWidth="3.2" strokeLinecap="round" />

        {/* Curled tail tucked snugly around front */}
        <path
          d="M 106 132 C 106 148 158 152 184 140 C 190 136 186 128 176 132 C 156 140 120 138 116 128"
          fill="#f97316"
          {...S}
        />

        {/* Contented sleeping cat head resting on paws */}
        <polygon points="166,106 170,88 182,100" fill="#fb923c" {...S} />
        <polygon points="202,108 202,90 190,100" fill="#fb923c" {...S} />
        <circle cx="186" cy="116" r="19" fill="#fed7aa" {...S} />
        {/* Closed smiling crescent eyes */}
        <path d="M 175 115 Q 179 119 183 115" fill="none" {...S} />
        <path d="M 190 115 Q 194 119 198 115" fill="none" {...S} />
        <polygon points="186,122 183.5,119.5 188.5,119.5" fill="#fb7185" />
        <path d="M 182 125 Q 186 128 190 125" fill="none" {...ST} />
      </g>

      <HeartBadge cx={152} cy={52} scale={1.15} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'quack': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <PastureBackdrop sky="#ecfeff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={116} cy={159} rx={46} ry={7.5} />

      {/* White Pekin farm duck standing on grass, flapping wing & quacking */}
      <line x1="108" y1="132" x2="108" y2="155" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="108,153 98,159 118,159" fill="#fb923c" {...ST} />
      <line x1="126" y1="132" x2="126" y2="155" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="126,153 116,159 136,159" fill="#fb923c" {...ST} />

      <path
        d="M 72 114 C 78 96 112 92 138 100 C 154 106 156 128 136 136 C 110 140 82 134 72 114 Z"
        fill="#ffffff"
        {...S}
      />
      <polygon points="76,112 58,104 68,120" fill="#ffffff" {...S} />

      {/* Flapping wing */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '116px 108px' }}>
        <path d="M 94 106 C 98 86 128 88 134 108 C 122 118 98 118 94 106 Z" fill="#f1f5f9" {...S} />
      </g>

      {/* Neck, head & wide-open V-shaped orange duck bill */}
      <path d="M 130 104 L 138 68 L 156 72 L 148 110 Z" fill="#ffffff" {...S} />
      <circle cx="148" cy="64" r="15" fill="#ffffff" {...S} />
      {/* Wide-open upper & lower flat orange duck mandibles */}
      <path d="M 160 58 L 188 48 C 192 48 192 55 186 58 L 161 64 Z" fill="#f97316" {...S} />
      <path d="M 161 65 L 186 73 C 190 76 186 81 180 79 L 158 70 Z" fill="#fb923c" {...S} />
      <EyeDot cx={151} cy={60} r={2.5} />

      {/* Bright quack acoustic bursts & expanding rings */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="198" y1="54" x2="218" y2="46" stroke="#ea580c" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="200" y1="64" x2="222" y2="64" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="198" y1="74" x2="218" y2="82" stroke="#ea580c" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 228 42 A 34 34 0 0 1 228 86" fill="none" stroke="#0284c7" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 246 30 A 50 50 0 0 1 246 98" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'scratch': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <CozyFloor wall="#fff7ed" floor="#fed7aa" line="#fdba74" y={154} />
      <GroundShadow cx={152} cy={162} rx={78} ry={8} />

      {/* Tall sisal-wrapped cat scratching post on right */}
      <rect x="172" y="148" width="76" height="12" rx="4" fill="#2563eb" {...S} />
      <rect x="196" y="32" width="28" height="116" rx="4" fill="#d97706" {...S} />
      {[44, 58, 72, 86, 100, 114, 128, 140].map((sy) => (
        <line key={sy} x1="196" y1={sy} x2="224" y2={sy} stroke="#92400e" strokeWidth="1.8" />
      ))}

      {/* Three vivid diagonal claw scratch gouges + flying sisal shreds! */}
      <line x1="198" y1="68" x2="218" y2="96" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
      <line x1="204" y1="64" x2="222" y2="92" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
      <line x1="210" y1="60" x2="224" y2="84" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
      <circle cx="236" cy="82" r="2.2" fill="#d97706" className="vv-anim-rain" />
      <circle cx="242" cy="94" r="2" fill="#92400e" className="vv-anim-rain-2" />

      {/* Stretching orange cat standing on hind legs raking front paws downward */}
      <path d="M 88 144 C 66 142 60 116 72 104" fill="none" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      <rect x="92" y="128" width="12" height="28" rx="5" fill="#ea580c" {...S} />
      <rect x="108" y="130" width="12" height="26" rx="5" fill="#fb923c" {...S} />

      <path
        d="M 90 136 C 98 104 122 80 148 68 C 162 62 170 76 158 92 C 142 110 124 128 116 142 Z"
        fill="#fb923c"
        {...S}
      />

      {/* Animated raking front arm & extended claws */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '154px 72px' }}>
        <path d="M 152 72 L 194 68" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M 152 72 L 194 68" stroke="#fed7aa" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 196 64 L 204 72 M 196 69 L 204 77 M 195 74 L 203 82" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Cat head */}
      <polygon points="134,54 136,34 150,46" fill="#fb923c" {...S} />
      <polygon points="164,54 166,34 152,46" fill="#fb923c" {...S} />
      <circle cx="152" cy="58" r="16" fill="#fb923c" {...S} />
      <EyeDot cx={158} cy={55} r={2.4} />
    </VocabSvgCanvas>
  ),

  'sniff': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <PastureBackdrop sky="#eef6ff" backHill="#bbf7d0" frontHill="#86efac" />
      <GroundShadow cx={124} cy={158} rx={64} ry={8} />

      {/* Fragrant blooming flower & buried bone scent target on right */}
      <line x1="244" y1="154" x2="244" y2="128" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="244" cy="120" r="10" fill="#fb7185" {...ST} />
      <circle cx="244" cy="120" r="4" fill="#fde047" />

      {/* Swirling aroma scent ribbons streaming directly into the hound's nose! */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 234 118 C 218 108 212 126 196 122" fill="none" stroke="#0d9488" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="5 4" />
        <path d="M 236 132 C 218 140 208 128 194 132" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="5 4" />
      </g>

      {/* Hound dog walking nose-to-the-ground tracking the scent */}
      <path d="M 56 96 Q 38 82 44 68" fill="none" stroke="#b45309" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="64" y="114" width="12" height="40" rx="5" fill="#b45309" {...S} />
      <rect x="128" y="116" width="12" height="38" rx="5" fill="#b45309" {...S} />
      <rect x="78" y="116" width="12" height="40" rx="5" fill="#f59e0b" {...S} />
      <rect x="142" y="118" width="12" height="38" rx="5" fill="#f59e0b" {...S} />

      {/* Sloped torso angling downward toward snout */}
      <path
        d="M 54 102 C 56 82 94 82 134 92 C 154 98 162 114 152 124 C 132 126 66 122 54 102 Z"
        fill="#f59e0b"
        {...S}
      />

      {/* Lowered hound head, long trailing bloodhound ear & twitching nose at ground level */}
      <circle cx="164" cy="116" r="17" fill="#fbbf24" {...S} />
      <path d="M 168 108 L 194 122 C 198 125 194 136 184 136 L 160 128 Z" fill="#fef3c7" {...S} />
      {/* Long droopy hound ear almost touching grass */}
      <path d="M 154 108 C 144 114 144 144 156 148 C 166 148 168 126 164 112 Z" fill="#92400e" {...S} />
      <ellipse cx="194" cy="126" rx="5" ry="4" fill={INK} className="vv-box vv-anim-heartbeat" />
      <EyeDot cx={171} cy={112} r={2.5} />
    </VocabSvgCanvas>
  ),

  'snort': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <circle cx="124" cy="102" r="72" fill="#dbeafe" opacity="0.6" />

      {/* Expressive close-up of a powerful chestnut horse head & neck snorting forcefully */}
      {/* Flowing dark mane & muscular arched neck from bottom-left */}
      <path d="M 24 192 C 32 122 58 64 96 36 C 78 82 68 134 66 192 Z" fill="#3f1d0b" {...S} />
      <path d="M 48 192 C 56 126 78 72 112 46 L 146 68 C 128 108 118 150 116 192 Z" fill="#c2410c" {...S} />

      {/* Pointed equine ears */}
      <polygon points="104,48 106,20 122,40" fill="#9a3412" {...S} />
      <polygon points="118,46 128,18 138,44" fill="#c2410c" {...S} />

      {/* Sculpted horse head with flared nostrils */}
      <path
        d="M 106 44 C 134 40 166 64 194 94 C 204 106 196 126 178 126 C 164 126 156 116 142 112 C 122 108 106 88 106 44 Z"
        fill="#c2410c"
        {...S}
      />
      {/* White blaze along bridge of nose */}
      <path d="M 134 52 L 184 96 L 178 102 L 128 58 Z" fill="#ffffff" opacity="0.9" />
      <EyeDot cx={138} cy={68} r={3.6} />

      {/* Wide flared dark nostril */}
      <ellipse cx="184" cy="108" rx="6.5" ry="5" transform="rotate(-20 184 108)" fill={INK} />
      <path d="M 168 118 Q 180 122 190 116" fill="none" {...S} />

      {/* Forceful twin spiraling white air/steam clouds blasting out of nostrils! */}
      <g className="vv-anim-steam">
        <path
          d="M 196 106 C 218 96 232 82 248 86 A 14 14 0 1 1 244 114 C 228 116 212 112 196 106 Z"
          fill="#ffffff"
          stroke="#94a3b8"
          strokeWidth="2"
        />
      </g>
      <g className="vv-anim-steam-2">
        <path
          d="M 194 114 C 216 124 232 142 252 138 A 12 12 0 1 0 256 116 C 238 114 216 116 194 114 Z"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="2"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'squeak': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <CozyFloor wall="#f8fafc" floor="#e2e8f0" line="#cbd5e1" y={152} />
      <GroundShadow cx={122} cy={158} rx={36} ry={6} />

      {/* Tiny gray mouse sitting upright on hind feet tilting pointed snout up to squeak */}
      <path d="M 96 148 C 66 150 54 130 68 116" fill="none" stroke="#fda4af" strokeWidth="4.8" strokeLinecap="round" />
      <ellipse cx="114" cy="153" rx="11" ry="4.5" fill="#fbcfe8" {...S} />
      <ellipse cx="132" cy="153" rx="10" ry="4.5" fill="#fbcfe8" {...S} />

      <path d="M 98 148 C 96 120 108 102 124 102 C 140 102 146 122 142 148 Z" fill="#94a3b8" {...S} />
      <ellipse cx="126" cy="128" rx="11" ry="16" fill="#e2e8f0" />
      <ellipse cx="136" cy="120" rx="5.5" ry="3.5" fill="#fbcfe8" {...ST} />

      {/* Big round mouse ears & upturned pointed snout with tiny open mouth */}
      <circle cx="110" cy="84" r="12" fill="#64748b" {...S} />
      <circle cx="110" cy="84" r="7.5" fill="#fda4af" />
      <circle cx="126" cy="80" r="12" fill="#94a3b8" {...S} />
      <circle cx="126" cy="80" r="7.5" fill="#fda4af" />

      <path d="M 114 96 C 118 82 142 78 156 88 C 156 98 142 106 122 104 Z" fill="#94a3b8" {...S} />
      <polygon points="146,94 155,91 152,99" fill="#fb7185" stroke={INK} strokeWidth="1.3" />
      <circle cx="157" cy="88" r="2.8" fill="#fb7185" stroke={INK} strokeWidth="1.4" />
      <EyeDot cx={138} cy={88} r={2.5} />

      {/* High-pitched staccato treble pips, zig-zag chirps & tight ultrasonic rings! */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 170 72 A 16 16 0 0 1 174 96" fill="none" stroke="#ec4899" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 184 64 A 26 26 0 0 1 190 102" fill="none" stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <polyline
        points="198,66 208,54 206,64 220,50"
        fill="none"
        stroke="#eab308"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="vv-box vv-anim-twinkle"
      />
      <StarFourPoint cx={228} cy={72} r={6} fill="#ec4899" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={206} cy={42} r={5} fill="#3b82f6" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Adoption and care (3 terms)
     ======================================================================== */
  'adopt': () => (
    <VocabSvgCanvas bg="#fff1f2">
      {/* Soft warm home aura */}
      <circle cx="164" cy="98" r="70" fill="#ffe4e6" />

      {/* Open pet shelter crate in background left + transition arrow */}
      <g opacity="0.82">
        <rect x="24" y="88" width="54" height="58" rx="6" fill="#cbd5e1" {...ST} />
        <rect x="32" y="96" width="38" height="42" fill="#334155" />
        {/* Swung-open wire door */}
        <polygon points="70,96 90,88 90,130 70,138" fill="#e2e8f0" {...ST} />
      </g>
      <DirectionArrow x1={88} y1={114} x2={118} y2={114} color="#e11d48" width={3} head={7} className="vv-anim-slide-right" />

      {/* Cozy house roofline silhouette framing the adopted puppy */}
      <polyline
        points="116,74 184,28 252,74"
        fill="none"
        stroke="#fb7185"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Happy adopted puppy with red collar & tag */}
      <ellipse cx="184" cy="122" rx="24" ry="22" fill="#fbbf24" {...S} />
      <ellipse cx="184" cy="126" rx="13" ry="14" fill="#fef3c7" />
      <path d="M 168 108 Q 184 114 200 108" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      <circle cx="184" cy="116" r="4" fill="#fde047" stroke={INK} strokeWidth="1.4" />

      <circle cx="184" cy="88" r="21" fill="#fbbf24" {...S} />
      <path d="M 164 80 C 154 84 154 102 163 106 C 169 106 171 94 169 82 Z" fill="#b45309" {...S} />
      <path d="M 204 80 C 214 84 214 102 205 106 C 199 106 197 94 199 82 Z" fill="#b45309" {...S} />
      <EyeDot cx={176} cy={86} r={2.6} />
      <EyeDot cx={192} cy={86} r={2.6} />
      <ellipse cx="184" cy="95" rx="8" ry="5.5" fill="#fef3c7" {...ST} />
      <ellipse cx="184" cy="93" rx="3.5" ry="2.5" fill={INK} />
      <path d="M 181 98 C 181 104 187 104 187 98 Z" fill="#fb7185" stroke={INK} strokeWidth="1.3" />

      {/* Two gentle welcoming human hands cradling & receiving the pet! */}
      <path
        d="M 118 148 C 132 132 152 130 174 136 C 180 138 178 148 170 148 C 154 148 140 154 126 164 Z"
        fill="#fbd3b4"
        {...S}
      />
      <path
        d="M 250 148 C 236 132 216 130 194 136 C 188 138 190 148 198 148 C 214 148 228 154 242 164 Z"
        fill="#fbd3b4"
        {...S}
      />

      <HeartBadge cx={184} cy={52} scale={1.1} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'shelter': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Cool rainy sky outside while the animal shelter keeps pets warm & dry inside */}
      <rect width="304" height="156" fill="#cbd5e1" />
      <rect x="0" y="156" width="304" height="36" fill="#86efac" />
      <GroundShadow cx={152} cy={162} rx={98} ry={8} />

      {/* Slanted rain falling ONLY outside the protective shelter roof */}
      <line x1="34" y1="36" x2="26" y2="54" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="56" y1="24" x2="48" y2="42" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="38" y1="88" x2="30" y2="106" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-3" />
      <line x1="268" y1="34" x2="260" y2="52" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="282" y1="78" x2="274" y2="96" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />

      {/* Welcoming Animal Shelter building */}
      <polygon points="68,82 152,32 236,82 236,158 68,158" fill="#ffffff" {...S} />

      {/* Protective overhanging teal pitched roof */}
      <polyline points="54,88 152,28 250,88" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="54,88 152,28 250,88" fill="none" stroke="#0d9488" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Heart + Paw shelter emblem on front gable */}
      <circle cx="152" cy="64" r="16" fill="#fef2f2" {...ST} />
      <PawEmblem cx={152} cy={65} scale={0.95} fill="#e11d48" />

      {/* Warm glowing arched windows showing safe cat (left) & safe dog (right) + central door */}
      <rect x="82" y="98" width="38" height="38" rx="8" fill="#fef3c7" {...S} />
      {/* Safe cat silhouette in warm window */}
      <polygon points="94,116 96,106 102,114" fill="#fb923c" />
      <polygon points="108,116 106,106 100,114" fill="#fb923c" />
      <circle cx="101" cy="120" r="8" fill="#fb923c" />
      <rect x="94" y="126" width="14" height="10" rx="4" fill="#fb923c" />

      <rect x="184" y="98" width="38" height="38" rx="8" fill="#fef3c7" {...S} />
      {/* Safe dog silhouette in warm window */}
      <circle cx="203" cy="118" r="8.5" fill="#b45309" />
      <ellipse cx="194" cy="120" rx="3.5" ry="6" fill="#78350f" />
      <ellipse cx="212" cy="120" rx="3.5" ry="6" fill="#78350f" />
      <rect x="195" y="125" width="16" height="11" rx="4" fill="#b45309" />

      {/* Welcoming central shelter doorway */}
      <path d="M 136 158 L 136 114 A 16 14 0 0 1 168 114 L 168 158 Z" fill="#2563eb" {...S} />
      <circle cx="162" cy="138" r="2.2" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  'vet': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <CozyFloor wall="#f0fdfa" floor="#ccfbf1" line="#99f6e4" y={156} />

      {/* Veterinary medical cross + paw wall plaque */}
      <g transform="translate(238 56)">
        <circle cx="0" cy="0" r="26" fill="#ffffff" {...S} />
        <path
          d="M -7 -17 L 7 -17 L 7 -7 L 17 -7 L 17 7 L 7 7 L 7 17 L -7 17 L -7 7 L -17 7 L -17 -7 L -7 -7 Z"
          fill="#0d9488"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <PawEmblem cx={0} cy={1} scale={0.75} fill="#ffffff" />
      </g>

      {/* Stainless-steel veterinary exam table */}
      <rect x="128" y="138" width="14" height="38" fill="#94a3b8" {...S} />
      <rect x="218" y="138" width="14" height="38" fill="#94a3b8" {...S} />
      <rect x="108" y="130" width="144" height="10" rx="4" fill="#e2e8f0" {...S} />

      {/* Calm golden dog sitting on the exam table */}
      <path d="M 218 120 Q 234 110 230 96" fill="none" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 176 130 C 174 102 186 88 202 88 C 218 88 224 104 222 130 Z" fill="#fbbf24" {...S} />
      <rect x="180" y="108" width="10" height="22" rx="4.5" fill="#fef3c7" {...S} />
      <circle cx="190" cy="74" r="15" fill="#fbbf24" {...S} />
      <path d="M 198 68 C 206 70 208 84 200 88 C 195 88 194 78 196 70 Z" fill="#b45309" {...S} />
      <path d="M 178 72 L 164 75 C 161 76 161 84 168 85 L 182 83 Z" fill="#fef3c7" {...S} />
      <circle cx="164" cy="77" r="2.8" fill={INK} />
      <EyeDot cx={184} cy={71} r={2.3} />

      {/* Friendly veterinarian in crisp white lab coat with stethoscope */}
      <g>
        {/* Teal scrubs + white doctor coat */}
        <path d="M 48 176 L 54 102 C 56 90 108 90 112 102 L 118 176 Z" fill="#0d9488" {...S} />
        <path d="M 48 176 L 54 102 L 74 102 L 78 176 Z" fill="#ffffff" {...S} />
        <path d="M 92 102 L 112 102 L 118 176 L 88 176 Z" fill="#ffffff" {...S} />

        {/* Vet head & warm smile */}
        <circle cx="83" cy="68" r="20" fill="#fbd3b4" {...S} />
        <path d="M 63 66 C 62 46 104 44 103 66 C 96 56 72 56 63 66 Z" fill="#334155" {...S} />
        <EyeDot cx={77} cy={68} r={2.3} />
        <EyeDot cx={91} cy={68} r={2.3} />
        <path d="M 79 77 Q 85 81 90 77" fill="none" {...ST} />

        {/* Extended arm gently holding stethoscope chestpiece to the dog's chest */}
        <path d="M 104 108 L 166 106" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M 104 108 L 166 106" stroke="#ffffff" strokeWidth="8.5" strokeLinecap="round" />

        {/* Stethoscope tubing & chestpiece on dog's heart */}
        <path
          d="M 70 86 C 70 114 96 114 96 86 M 83 108 C 86 132 162 126 178 106"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="179" cy="105" r="5.5" fill="#e2e8f0" {...S} />
        <circle cx="171" cy="106" r="5.8" fill="#fbd3b4" {...ST} />
      </g>

      <HeartBadge cx={152} cy={46} scale={0.95} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
