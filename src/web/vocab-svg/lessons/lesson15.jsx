import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 15: Clothes (56 terms)
   Geometric & Animated Vector Vocabulary Module
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

function HangerHook({ cx = 152, yTop = 22, width = 54, yBar = 44 }) {
  return (
    <g>
      <path
        d={`M ${cx} ${yBar - 10} L ${cx} ${yTop + 8} A 7 7 0 1 1 ${cx + 7} ${yTop + 1}`}
        fill="none"
        stroke="#64748b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - width / 2} ${yBar} L ${cx} ${yBar - 11} L ${cx + width / 2} ${yBar} Z`}
        fill="#d99b66"
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </g>
  )
}

function FocalBadgeRing({ cx, cy, r = 20, color = '#f59e0b' }) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        className="vv-box vv-anim-pulse-ring"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.82}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Everyday and outer clothing (16 terms)
     ======================================================================== */

  clothes: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={116} ry={8} />
      {/* Wardrobe garment rack frame */}
      <line x1="42" y1="34" x2="42" y2="168" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="262" y1="34" x2="262" y2="168" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="30" y1="168" x2="274" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="36" y1="38" x2="268" y2="38" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="36" cy="38" r="4.5" fill="#1e2f47" />
      <circle cx="268" cy="38" r="4.5" fill="#1e2f47" />

      {/* Left hanger: coral sweater */}
      <HangerHook cx={86} yTop={30} width={38} yBar={56} />
      <path
        d="M 67 54 L 52 76 L 62 82 L 69 68 L 69 132 L 103 132 L 103 68 L 110 82 L 120 76 L 105 54 Q 86 61 67 54 Z"
        fill="#fb7185"
        {...ST}
      />
      <line x1="69" y1="125" x2="103" y2="125" stroke="#be123c" strokeWidth="2" />

      {/* Center hanger: cobalt jacket */}
      <HangerHook cx={150} yTop={30} width={42} yBar={56} />
      <path
        d="M 129 53 L 114 82 L 125 87 L 132 69 L 132 140 L 168 140 L 168 69 L 175 87 L 186 82 L 171 53 L 158 66 L 142 66 Z"
        fill="#3b82f6"
        {...ST}
      />
      <path d="M 142 53 L 150 72 L 158 53" fill="#dbeafe" {...ST_THIN} />
      <line x1="150" y1="72" x2="150" y2="140" stroke="#1e2f47" strokeWidth="2" />

      {/* Right hanger: pleated amber skirt */}
      <HangerHook cx={214} yTop={30} width={40} yBar={56} />
      <rect x="194" y="55" width="40" height="9" rx="2" fill="#f59e0b" {...ST} />
      <path
        d="M 194 64 L 182 130 L 246 130 L 234 64 Z"
        fill="#fbbf24"
        {...ST}
      />
      <line x1="204" y1="64" x2="198" y2="130" stroke="#b45309" strokeWidth="1.6" />
      <line x1="214" y1="64" x2="214" y2="130" stroke="#b45309" strokeWidth="1.6" />
      <line x1="224" y1="64" x2="230" y2="130" stroke="#b45309" strokeWidth="1.6" />

      {/* Folded stack on bottom rack shelf */}
      <rect x="184" y="154" width="58" height="12" rx="5" fill="#14b8a6" {...ST_THIN} />
      <rect x="188" y="143" width="50" height="11" rx="5" fill="#a78bfa" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  blouse: () => (
    <VocabSvgCanvas bg="#fdf4f8">
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />
      {/* Soft puffed bishop sleeves */}
      <path
        d="M 106 48 C 78 52 64 82 72 126 C 74 134 80 138 88 138 L 96 134 C 98 110 104 88 110 74 Z"
        fill="#fbcfe8"
        {...ST}
      />
      <path
        d="M 198 48 C 226 52 240 82 232 126 C 230 134 224 138 216 138 L 208 134 C 206 110 200 88 194 74 Z"
        fill="#fbcfe8"
        {...ST}
      />
      {/* Ruffled elastic wrist cuffs */}
      <path d="M 73 136 Q 80 145 86 138 Q 92 145 98 136 L 95 129 L 74 130 Z" fill="#ffffff" {...ST_THIN} />
      <path d="M 231 136 Q 224 145 218 138 Q 212 145 206 136 L 209 129 L 230 130 Z" fill="#ffffff" {...ST_THIN} />

      {/* Feminine contoured blouse bodice */}
      <path
        d="M 106 48 Q 152 56 198 48 L 194 94 Q 190 116 202 150 Q 152 158 102 150 Q 114 116 110 94 Z"
        fill="#fce7f3"
        {...ST}
      />
      {/* Specular fold highlight */}
      <path d="M 122 68 Q 126 104 118 140" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

      {/* Rounded Peter Pan ruffled collar */}
      <path
        d="M 124 44 C 118 60 136 68 152 58 C 168 68 186 60 180 44 Q 152 52 124 44 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Placket & pearl buttons */}
      <line x1="152" y1="58" x2="152" y2="153" stroke="#f472b6" strokeWidth="2" />
      {[88, 108, 128, 144].map((cy) => (
        <circle key={cy} cx="152" cy={cy} r="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      ))}

      {/* Decorative ribbon pussy-bow at neckline */}
      <path d="M 152 60 C 134 52 130 72 148 66 Z" fill="#ec4899" {...ST_THIN} />
      <path d="M 152 60 C 170 52 174 72 156 66 Z" fill="#ec4899" {...ST_THIN} />
      <path d="M 150 64 L 142 84 M 154 64 L 162 84" stroke="#ec4899" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="152" cy="62" r="4" fill="#db2777" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  coat: () => (
    <VocabSvgCanvas bg="#f5f7fb">
      <GroundShadow cx={152} cy={173} rx={68} ry={7} />
      {/* Long camel wool winter overcoat */}
      <path
        d="M 110 34 L 78 58 L 66 124 L 84 128 L 96 76 L 92 164 L 212 164 L 208 76 L 220 128 L 238 124 L 226 58 L 194 34 Z"
        fill="#d99b52"
        {...ST}
      />
      {/* Inner dark collar neck */}
      <path d="M 130 34 Q 152 44 174 34 L 152 68 Z" fill="#78350f" {...ST_THIN} />
      {/* Wide notched overcoat lapels */}
      <path
        d="M 130 32 L 108 46 L 118 56 L 110 64 L 152 92 L 152 66 Z"
        fill="#e5b06d"
        {...ST}
      />
      <path
        d="M 174 32 L 196 46 L 186 56 L 194 64 L 152 92 L 152 66 Z"
        fill="#e5b06d"
        {...ST}
      />
      {/* Double-breasted front overlap */}
      <line x1="164" y1="84" x2="164" y2="164" stroke="#1e2f47" strokeWidth="2.1" />
      {/* Waist belt & buckle */}
      <rect x="93" y="106" width="118" height="12" rx="3" fill="#b47332" {...ST} />
      <rect x="143" y="104" width="18" height="16" rx="3" fill="#fef3c7" {...ST} />
      <rect x="148" y="108" width="8" height="8" rx="1" fill="#b47332" />

      {/* Double-breasted dark buttons */}
      {[92, 128, 146].map((cy) => (
        <g key={cy}>
          <circle cx="140" cy={cy} r="3.4" fill="#451a03" />
          <circle cx="158" cy={cy} r="3.4" fill="#451a03" />
        </g>
      ))}
      {/* Angled welt pockets */}
      <line x1="104" y1="138" x2="120" y2="126" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="200" y1="138" x2="184" y2="126" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  dress: () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={171} rx={76} ry={8} />
      <HangerHook cx={152} yTop={16} width={44} yBar={38} />
      {/* Fitted sleeveless/cap-sleeve bodice */}
      <path
        d="M 122 36 Q 152 52 182 36 L 192 50 L 182 60 L 176 90 L 128 90 L 122 60 L 112 50 Z"
        fill="#f43f5e"
        {...ST}
      />
      {/* Flared A-line pleated dress skirt */}
      <path
        d="M 128 94 L 88 158 Q 118 167 152 160 Q 186 167 216 158 L 176 94 Z"
        fill="#e11d48"
        {...ST}
      />
      {/* Graceful skirt drape folds */}
      <path d="M 138 96 L 116 160" stroke="#9f1239" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 152 96 L 152 160" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M 166 96 L 188 160" stroke="#9f1239" strokeWidth="1.9" strokeLinecap="round" />
      {/* Satin waist sash & ribbon */}
      <rect x="126" y="86" width="52" height="10" rx="4" fill="#fecdd3" {...ST} />
      <circle cx="164" cy="91" r="4.5" fill="#ffffff" {...ST_THIN} />
      <path d="M 162 94 L 156 112 M 166 94 L 172 112" stroke="#fecdd3" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  jacket: () => (
    <VocabSvgCanvas bg="#f2f8f7">
      <GroundShadow cx={152} cy={166} rx={74} ry={8} />
      {/* Contrasting sporty sleeves (varsity/bomber cropped jacket) */}
      <path
        d="M 104 46 L 68 72 L 58 128 L 80 134 L 94 84 L 104 72 Z"
        fill="#f8fafc"
        {...ST}
      />
      <path
        d="M 200 46 L 236 72 L 246 128 L 224 134 L 210 84 L 200 72 Z"
        fill="#f8fafc"
        {...ST}
      />
      {/* Striped ribbed wrist cuffs */}
      <path d="M 58 128 L 80 134 L 77 144 L 55 138 Z" fill="#0f766e" {...ST} />
      <path d="M 246 128 L 224 134 L 227 144 L 249 138 Z" fill="#0f766e" {...ST} />

      {/* Cropped waist-length teal jacket body */}
      <path
        d="M 104 46 Q 152 54 200 46 L 204 134 L 100 134 Z"
        fill="#0d9488"
        {...ST}
      />
      {/* Ribbed elastic waist hem */}
      <rect x="100" y="134" width="104" height="14" rx="4" fill="#115e59" {...ST} />
      <line x1="104" y1="141" x2="200" y2="141" stroke="#99f6e4" strokeWidth="1.8" />
      {/* Ribbed bomber collar */}
      <path
        d="M 122 42 Q 152 58 182 42 Q 174 32 152 34 Q 130 32 122 42 Z"
        fill="#115e59"
        {...ST}
      />
      {/* Center metallic zipper */}
      <line x1="152" y1="50" x2="152" y2="148" stroke="#e2e8f0" strokeWidth="4" />
      <line x1="152" y1="50" x2="152" y2="148" stroke="#1e2f47" strokeWidth="1.5" strokeDasharray="3 2" />
      <rect x="148" y="64" width="8" height="13" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      {/* Angled slash pockets */}
      <line x1="114" y1="102" x2="126" y2="124" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
      <line x1="190" y1="102" x2="178" y2="124" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  jeans: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={58} ry={7} />
      {/* Classic blue denim jeans */}
      <path
        d="M 106 28 L 198 28 L 206 162 L 166 162 L 152 86 L 138 162 L 98 162 Z"
        fill="#2563eb"
        {...ST}
      />
      {/* Washed denim thigh highlights */}
      <ellipse cx="128" cy="106" rx="11" ry="30" fill="#60a5fa" opacity="0.38" />
      <ellipse cx="176" cy="106" rx="11" ry="30" fill="#60a5fa" opacity="0.38" />
      {/* Waistband */}
      <rect x="106" y="28" width="92" height="14" rx="2" fill="#1d4ed8" {...ST} />
      {/* Belt loops */}
      {[116, 136, 168, 188].map((lx) => (
        <rect key={lx} x={lx} y="27" width="5" height="16" rx="1.5" fill="#3b82f6" {...ST_THIN} />
      ))}
      {/* Copper waist button & zipper fly J-stitch */}
      <circle cx="152" cy="35" r="3.4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.4" />
      <path
        d="M 152 42 L 152 74 Q 152 80 159 80"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeDasharray="3 2"
      />
      {/* Curved scoop pockets + tiny coin pocket */}
      <path d="M 107 42 Q 112 62 128 64" fill="none" stroke="#1e2f47" strokeWidth="2.1" />
      <path d="M 197 42 Q 192 62 176 64" fill="none" stroke="#1e2f47" strokeWidth="2.1" />
      <rect x="176" y="46" width="14" height="12" rx="1.5" fill="#1e40af" stroke="#fbbf24" strokeWidth="1.5" />
      {/* Copper rivets */}
      <circle cx="128" cy="64" r="2" fill="#f59e0b" />
      <circle cx="176" cy="64" r="2" fill="#f59e0b" />
      {/* Turned-up denim cuffs */}
      <rect x="97" y="153" width="42" height="10" rx="2" fill="#93c5fd" {...ST} />
      <rect x="165" y="153" width="42" height="10" rx="2" fill="#93c5fd" {...ST} />
      {/* Gold denim outseam topstitching */}
      <line x1="109" y1="44" x2="102" y2="150" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2.5" />
      <line x1="195" y1="44" x2="202" y2="150" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2.5" />
    </VocabSvgCanvas>
  ),

  leggings: () => (
    <VocabSvgCanvas bg="#f7f5ff">
      <GroundShadow cx={152} cy={170} rx={48} ry={7} />
      {/* Form-fitting high-waisted tapered athletic leggings */}
      <path
        d="M 118 28 L 186 28 C 194 56 192 80 184 108 C 179 128 176 144 174 158 L 159 158 C 158 138 156 112 152 80 C 148 112 146 138 145 158 L 130 158 C 128 144 125 128 120 108 C 112 80 110 56 118 28 Z"
        fill="#7c3aed"
        {...ST}
      />
      {/* Wide high-rise compression waistband */}
      <path
        d="M 118 28 L 186 28 L 189 48 Q 152 53 115 48 Z"
        fill="#5b21b6"
        {...ST}
      />
      {/* Athletic contoured side stretch panels */}
      <path
        d="M 116 52 C 122 80 128 114 133 156"
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 188 52 C 182 80 176 114 171 156"
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Four-way stretch elasticity indicator on right */}
      <g opacity="0.88">
        <DirectionArrow x1={212} y1={94} x2={232} y2={94} color="#7c3aed" width={2.4} head={6} />
        <DirectionArrow x1={212} y1={94} x2={198} y2={94} color="#7c3aed" width={2.4} head={6} />
        <DirectionArrow x1={215} y1={84} x2={215} y2={70} color="#7c3aed" width={2.2} head={5} />
        <DirectionArrow x1={215} y1={104} x2={215} y2={118} color="#7c3aed" width={2.2} head={5} />
      </g>
    </VocabSvgCanvas>
  ),

  pants: () => (
    <VocabSvgCanvas bg="#f7f6f2">
      <GroundShadow cx={152} cy={172} rx={60} ry={7} />
      {/* Tailored khaki/tan everyday slacks / trousers */}
      <path
        d="M 104 30 L 200 30 L 204 162 L 164 162 L 152 84 L 140 162 L 100 162 Z"
        fill="#d6c1a3"
        {...ST}
      />
      {/* Leather belt through loops */}
      <rect x="104" y="30" width="96" height="13" rx="2" fill="#78350f" {...ST} />
      <rect x="144" y="29" width="16" height="15" rx="2.5" fill="#fbbf24" {...ST_THIN} />
      <rect x="148" y="33" width="8" height="7" rx="1" fill="#78350f" />
      {[116, 134, 170, 188].map((lx) => (
        <rect key={lx} x={lx} y="29" width="5" height="15" rx="1" fill="#c7ae8b" {...ST_THIN} />
      ))}
      {/* Straight slant side pockets */}
      <line x1="105" y1="46" x2="120" y2="70" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <line x1="199" y1="46" x2="184" y2="70" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      {/* Fly seam */}
      <line x1="152" y1="43" x2="152" y2="76" stroke="#1e2f47" strokeWidth="2" />
      {/* Crisp center-pressed trouser creases */}
      <line x1="124" y1="64" x2="120" y2="158" stroke="#9a7b56" strokeWidth="1.7" strokeDasharray="6 3" />
      <line x1="180" y1="64" x2="184" y2="158" stroke="#9a7b56" strokeWidth="1.7" strokeDasharray="6 3" />
    </VocabSvgCanvas>
  ),

  raincoat: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={173} rx={70} ry={7} />
      {/* Animated falling raindrops */}
      <line x1="56" y1="36" x2="50" y2="50" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="84" y1="22" x2="78" y2="36" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="228" y1="26" x2="222" y2="40" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-3" />
      <line x1="252" y1="48" x2="246" y2="62" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />

      {/* Hood of yellow slicker raincoat */}
      <path
        d="M 122 54 C 118 24 134 16 152 16 C 170 16 186 24 182 54 Z"
        fill="#facc15"
        {...ST}
      />
      <ellipse cx="152" cy="40" rx="18" ry="15" fill="#a16207" {...ST_THIN} />

      {/* Waterproof flared yellow raincoat body & sleeves */}
      <path
        d="M 118 50 L 76 80 L 66 124 L 86 130 L 98 90 L 90 162 L 214 162 L 206 90 L 218 130 L 238 124 L 228 80 L 186 50 Z"
        fill="#fde047"
        {...ST}
      />
      {/* Storm placket & snap buttons */}
      <rect x="145" y="54" width="14" height="108" fill="#facc15" {...ST} />
      {[68, 92, 116, 140].map((cy) => (
        <circle key={cy} cx="152" cy={cy} r="2.8" fill="#1e2f47" />
      ))}
      {/* Flap rain pockets */}
      <rect x="104" y="118" width="28" height="9" rx="2" fill="#eab308" {...ST_THIN} />
      <rect x="172" y="118" width="28" height="9" rx="2" fill="#eab308" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  shirt: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />
      {/* Long sleeves with buttoned cuffs */}
      <path
        d="M 106 46 L 70 68 L 58 134 L 78 140 L 92 84 L 106 72 Z"
        fill="#bfdbfe"
        {...ST}
      />
      <path
        d="M 198 46 L 234 68 L 246 134 L 226 140 L 212 84 L 198 72 Z"
        fill="#bfdbfe"
        {...ST}
      />
      <path d="M 58 134 L 78 140 L 75 150 L 55 144 Z" fill="#ffffff" {...ST} />
      <path d="M 246 134 L 226 140 L 229 150 L 249 144 Z" fill="#ffffff" {...ST} />

      {/* Crisp collared dress shirt torso with curved shirttail hem */}
      <path
        d="M 106 46 L 198 46 L 198 148 Q 152 162 106 148 Z"
        fill="#dbeafe"
        {...ST}
      />
      {/* Center white button placket */}
      <rect x="146" y="54" width="12" height="101" fill="#ffffff" {...ST_THIN} />
      {[70, 90, 110, 130, 146].map((cy) => (
        <circle key={cy} cx="152" cy={cy} r="2.3" fill="#285bcc" />
      ))}
      {/* Pointed dress shirt collar */}
      <path d="M 130 34 L 152 54 L 174 34 Q 152 40 130 34 Z" fill="#93c5fd" {...ST_THIN} />
      <polygon points="130,34 118,58 146,54 152,48" fill="#ffffff" {...ST} />
      <polygon points="174,34 186,58 158,54 152,48" fill="#ffffff" {...ST} />
      {/* Left chest patch pocket */}
      <path d="M 168 76 L 188 76 L 188 96 L 178 102 L 168 96 Z" fill="#eff6ff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  shorts: () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={152} cy={156} rx={68} ry={8} />
      {/* Breezy summer drawstring shorts */}
      <path
        d="M 96 52 L 208 52 L 220 132 L 162 132 L 152 96 L 142 132 L 84 132 Z"
        fill="#fb923c"
        {...ST}
      />
      {/* Sporty white side racing stripes */}
      <line x1="99" y1="66" x2="89" y2="130" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="205" y1="66" x2="215" y2="130" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      {/* Ribbed elastic waistband */}
      <rect x="96" y="48" width="112" height="16" rx="5" fill="#ea580c" {...ST} />
      {[110, 124, 138, 166, 180, 194].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="62" stroke="#9a3412" strokeWidth="1.5" />
      ))}
      {/* Curved side pockets */}
      <path d="M 98 66 Q 112 86 122 86" fill="none" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 206 66 Q 192 86 182 86" fill="none" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      {/* White drawstring cords */}
      <circle cx="146" cy="56" r="2.2" fill="#1e2f47" />
      <circle cx="158" cy="56" r="2.2" fill="#1e2f47" />
      <path d="M 146 56 Q 140 74 143 84" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <path d="M 158 56 Q 164 74 161 84" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  skirt: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={82} ry={8} />
      {/* Pleated A-line skirt */}
      <path
        d="M 114 54 L 78 146 L 98 152 L 116 146 L 134 152 L 152 146 L 170 152 L 188 146 L 206 152 L 226 146 L 190 54 Z"
        fill="#3b82f6"
        {...ST}
      />
      {/* Alternating darker pleat facets for 3D depth */}
      <polygon points="124,54 98,151 116,146 134,54" fill="#2563eb" opacity="0.7" />
      <polygon points="146,54 134,151 152,146 156,54" fill="#2563eb" opacity="0.7" />
      <polygon points="168,54 170,151 188,146 178,54" fill="#2563eb" opacity="0.7" />
      {/* Crisp pleat lines */}
      <line x1="124" y1="54" x2="98" y2="152" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="138" y1="54" x2="116" y2="146" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="152" y1="54" x2="152" y2="146" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="166" y1="54" x2="188" y2="146" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="180" y1="54" x2="206" y2="152" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Fitted waistband with button tab */}
      <rect x="112" y="40" width="80" height="14" rx="4" fill="#1d4ed8" {...ST} />
      <circle cx="126" cy="47" r="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'suit (clothing)': () => (
    <VocabSvgCanvas bg="#f3f6fb">
      <GroundShadow cx={152} cy={175} rx={68} ry={7} />
      {/* Matching formal suit trousers peeking below blazer */}
      <path
        d="M 114 130 L 190 130 L 188 168 L 158 168 L 152 142 L 146 168 L 116 168 Z"
        fill="#1e293b"
        {...ST}
      />
      {/* Crisp white dress shirt V-insert + crimson tie */}
      <polygon points="132,34 172,34 152,98" fill="#ffffff" {...ST_THIN} />
      <polygon points="147,42 157,42 155,50 149,50" fill="#dc2626" {...ST_THIN} />
      <polygon points="149,50 155,50 158,88 152,98 146,88" fill="#ef4444" {...ST_THIN} />

      {/* Formal charcoal-navy tailored suit blazer */}
      <path
        d="M 108 36 L 78 58 L 70 128 L 88 130 L 98 76 L 100 138 Q 128 144 152 134 Q 176 144 204 138 L 206 76 L 216 130 L 234 128 L 226 58 L 196 36 L 172 34 L 152 98 L 132 34 Z"
        fill="#334155"
        {...ST}
      />
      {/* Notched blazer lapels */}
      <polygon points="132,34 116,46 124,54 118,60 152,98" fill="#475569" {...ST} />
      <polygon points="172,34 188,46 180,54 186,60 152,98" fill="#475569" {...ST} />
      {/* White pocket square in breast pocket */}
      <polygon points="172,74 180,65 188,74" fill="#ffffff" {...ST_THIN} />
      <line x1="168" y1="75" x2="192" y2="75" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      {/* Suit buttons */}
      <circle cx="152" cy="108" r="3" fill="#0f172a" />
      <circle cx="152" cy="122" r="3" fill="#0f172a" />
    </VocabSvgCanvas>
  ),

  sweater: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={72} ry={8} />
      {/* Chunky winter knit pullover sweater */}
      <path
        d="M 104 46 L 64 74 L 54 132 L 76 138 L 94 86 L 98 146 L 206 146 L 210 86 L 228 138 L 250 132 L 240 74 L 200 46 Z"
        fill="#f97316"
        {...ST}
      />
      {/* Thick ribbed collar, cuffs, and bottom band */}
      <ellipse cx="152" cy="46" rx="26" ry="10" fill="#ea580c" {...ST} />
      <ellipse cx="152" cy="44" rx="17" ry="5" fill="#fed7aa" {...ST_THIN} />
      <rect x="98" y="138" width="108" height="14" rx="4" fill="#ea580c" {...ST} />
      {[112, 126, 140, 154, 168, 182, 196].map((x) => (
        <line key={x} x1={x} y1="139" x2={x} y2="151" stroke="#9a3412" strokeWidth="1.6" />
      ))}
      <path d="M 54 132 L 76 138 L 73 148 L 51 142 Z" fill="#ea580c" {...ST} />
      <path d="M 250 132 L 228 138 L 231 148 L 253 142 Z" fill="#ea580c" {...ST} />

      {/* Cable-knit diamond & braid pattern down chest */}
      {[66, 86, 106, 122].map((cy) => (
        <g key={cy}>
          <polygon
            points={`152,${cy - 8} 162,${cy} 152,${cy + 8} 142,${cy}`}
            fill="none"
            stroke="#ffedd5"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d={`M 122 ${cy - 6} L 128 ${cy} L 122 ${cy + 6}`} fill="none" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
          <path d={`M 182 ${cy - 6} L 176 ${cy} L 182 ${cy + 6}`} fill="none" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'T-shirt / t-shirt (alternate capitalization)': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={68} ry={8} />
      {/* Iconic short-sleeve crew-neck T-shirt */}
      <path
        d="M 110 42 L 64 66 L 78 96 L 104 82 L 104 152 L 200 152 L 200 82 L 226 96 L 240 66 L 194 42 Q 152 58 110 42 Z"
        fill="#10b981"
        {...ST}
      />
      {/* Ribbed crew neckline */}
      <path
        d="M 124 42 Q 152 62 180 42 Q 152 48 124 42 Z"
        fill="#059669"
        {...ST}
      />
      <path d="M 120 44 Q 152 68 184 44" fill="none" stroke="#047857" strokeWidth="2.2" />
      {/* Twin-needle sleeve & bottom hem stitches */}
      <line x1="75" y1="90" x2="101" y2="76" stroke="#d1fae5" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="229" y1="90" x2="203" y2="76" stroke="#d1fae5" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="106" y1="145" x2="198" y2="145" stroke="#d1fae5" strokeWidth="1.6" strokeDasharray="3 2" />
      {/* Subtle geometric chest stripe highlight */}
      <path d="M 116 64 L 116 136" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
    </VocabSvgCanvas>
  ),

  uniform: () => (
    <VocabSvgCanvas bg="#f3f6fc">
      <GroundShadow cx={152} cy={170} rx={86} ry={8} />
      {/* Structured service/school uniform jacket with gold epaulets & crest */}
      <path
        d="M 88 52 L 58 76 L 52 142 L 70 144 L 78 90 L 80 154 L 184 154 L 186 90 L 194 144 L 212 142 L 206 76 L 176 52 L 154 48 L 132 86 L 110 48 Z"
        fill="#1e3a8a"
        {...ST}
      />
      {/* Shirt & tie at uniform neck */}
      <polygon points="110,48 154,48 132,86" fill="#ffffff" {...ST_THIN} />
      <polygon points="129,52 135,52 137,78 132,86 127,78" fill="#dc2626" {...ST_THIN} />
      {/* Gold shoulder epaulets */}
      <rect x="82" y="48" width="24" height="8" rx="3" transform="rotate(-14 82 48)" fill="#fbbf24" {...ST_THIN} />
      <rect x="158" y="42" width="24" height="8" rx="3" transform="rotate(14 158 42)" fill="#fbbf24" {...ST_THIN} />
      {/* Gold shield crest emblem on left chest */}
      <path
        d="M 150 78 L 168 78 L 168 92 Q 159 102 150 92 Z"
        fill="#fbbf24"
        {...ST_THIN}
      />
      {/* Brass uniform buttons */}
      {[96, 114, 132].map((cy) => (
        <circle key={cy} cx="132" cy={cy} r="3.2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.3" />
      ))}

      {/* Matching peaked uniform cap beside jacket */}
      <g transform="translate(0, 6)">
        <path d="M 214 96 Q 246 108 278 96 Q 246 116 214 96 Z" fill="#0f172a" {...ST} />
        <path d="M 212 94 L 206 74 Q 246 58 286 74 L 280 94 Z" fill="#1e3a8a" {...ST} />
        <rect x="214" y="88" width="64" height="7" fill="#fbbf24" {...ST_THIN} />
        <circle cx="246" cy="77" r="5.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Sleepwear, underwear, and socks (11 terms)
     ======================================================================== */

  bathrobe: () => (
    <VocabSvgCanvas bg="#eefbfd">
      <GroundShadow cx={152} cy={172} rx={68} ry={8} />
      {/* Floating spa soap bubbles for clear post-bath context */}
      <g className="vv-box vv-anim-float">
        <circle cx="62" cy="52" r="10" fill="#cffafe" stroke="#06b6d4" strokeWidth="1.8" />
        <circle cx="58" cy="48" r="2.5" fill="#ffffff" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="242" cy="42" r="7" fill="#cffafe" stroke="#06b6d4" strokeWidth="1.6" />
        <circle cx="252" cy="60" r="4.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
      </g>

      {/* Plush white/ice-aqua terrycloth bathrobe */}
      <path
        d="M 110 34 L 74 62 L 66 112 L 88 116 L 98 78 L 94 162 L 210 162 L 206 78 L 216 116 L 238 112 L 230 62 L 194 34 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Wrap front diagonal overlap */}
      <line x1="132" y1="74" x2="174" y2="162" stroke="#1e2f47" strokeWidth="2.1" />
      {/* Plush terry shawl collar & sleeve cuffs */}
      <path
        d="M 130 28 C 114 34 114 68 152 94 C 190 68 190 34 174 28 Q 152 36 130 28 Z"
        fill="#cffafe"
        {...ST}
      />
      <polygon points="134,30 170,30 152,72" fill="#e2e8f0" {...ST_THIN} />
      <rect x="64" y="106" width="24" height="10" rx="3" transform="rotate(10 64 106)" fill="#cffafe" {...ST_THIN} />
      <rect x="216" y="110" width="24" height="10" rx="3" transform="rotate(-10 216 110)" fill="#cffafe" {...ST_THIN} />

      {/* Tied terrycloth belt sash */}
      <rect x="95" y="104" width="114" height="11" rx="5" fill="#a5f3fc" {...ST} />
      <circle cx="144" cy="110" r="6" fill="#67e8f9" {...ST} />
      <path d="M 140 115 L 132 142 L 141 144 L 146 116 Z" fill="#a5f3fc" {...ST_THIN} />
      <path d="M 148 115 L 158 140 L 149 143 L 144 116 Z" fill="#a5f3fc" {...ST_THIN} />
      {/* Patch pockets */}
      <rect x="104" y="126" width="24" height="24" rx="4" fill="#ecfeff" {...ST_THIN} />
      <rect x="176" y="126" width="24" height="24" rx="4" fill="#ecfeff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'boxer shorts': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={70} ry={8} />
      <defs>
        <clipPath id={`${uid}-boxer-clip`}>
          <path d="M 94 64 L 210 64 L 218 136 L 160 136 L 152 104 L 144 136 L 86 136 Z" />
        </clipPath>
      </defs>
      {/* Loose-cut striped woven boxer shorts */}
      <g clipPath={`url(#${uid}-boxer-clip)`}>
        <rect x="82" y="62" width="140" height="80" fill="#dbeafe" />
        {Array.from({ length: 13 }, (_, i) => (
          <line
            key={i}
            x1={88 + i * 11}
            y1="62"
            x2={88 + i * 11}
            y2="142"
            stroke="#60a5fa"
            strokeWidth="3.5"
          />
        ))}
      </g>
      <path
        d="M 94 64 L 210 64 L 218 136 L 160 136 L 152 104 L 144 136 L 86 136 Z"
        fill="none"
        {...ST}
      />
      {/* Wide gathered white elastic waistband with center patch */}
      <rect x="94" y="48" width="116" height="17" rx="4" fill="#ffffff" {...ST} />
      {[106, 118, 130, 174, 186, 198].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="63" stroke="#cbd5e1" strokeWidth="1.6" />
      ))}
      <rect x="140" y="52" width="24" height="9" rx="2" fill="#285bcc" />
      {/* Two-button front fly */}
      <path d="M 152 65 L 152 102" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="147" cy="77" r="2.2" fill="#1e2f47" />
      <circle cx="147" cy="90" r="2.2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  bra: () => (
    <VocabSvgCanvas bg="#f8f5ff">
      <GroundShadow cx={152} cy={156} rx={68} ry={7} />
      {/* Adjustable shoulder straps with sliders */}
      <path d="M 104 88 L 104 38 C 104 32 112 32 112 38 L 112 82" fill="none" stroke="#7c3aed" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 200 88 L 200 38 C 200 32 192 32 192 38 L 192 82" fill="none" stroke="#7c3aed" strokeWidth="4.2" strokeLinecap="round" />
      <rect x="100" y="54" width="9" height="6" rx="1.5" fill="#fbbf24" {...ST_THIN} />
      <rect x="195" y="54" width="9" height="6" rx="1.5" fill="#fbbf24" {...ST_THIN} />

      {/* Side & underbust band */}
      <path
        d="M 76 112 L 96 98 L 208 98 L 228 112 L 224 126 Q 152 134 80 126 Z"
        fill="#c4b5fd"
        {...ST}
      />
      {/* Contoured lavender cups */}
      <path
        d="M 94 102 C 92 74 124 72 148 108 C 134 128 98 128 94 102 Z"
        fill="#ede9fe"
        {...ST}
      />
      <path
        d="M 210 102 C 212 74 180 72 156 108 C 170 128 206 128 210 102 Z"
        fill="#ede9fe"
        {...ST}
      />
      {/* Scalloped neckline trim & center bow */}
      <path d="M 108 82 Q 128 92 148 108" fill="none" stroke="#8b5cf6" strokeWidth="2.2" strokeDasharray="3 3" />
      <path d="M 196 82 Q 176 92 156 108" fill="none" stroke="#8b5cf6" strokeWidth="2.2" strokeDasharray="3 3" />
      <circle cx="152" cy="112" r="4" fill="#7c3aed" {...ST_THIN} />
      <path d="M 150 115 L 145 124 M 154 115 L 159 124" stroke="#7c3aed" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'dressing gown': () => (
    <VocabSvgCanvas bg="#fdf4f6">
      <GroundShadow cx={152} cy={173} rx={72} ry={8} />
      {/* Cozy evening context: crescent moon & twinkling star */}
      <CrescentMoon cx={54} cy={42} r={14} />
      <StarFourPoint cx={246} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Flowing quilted velvet burgundy dressing gown */}
      <path
        d="M 110 34 L 74 62 L 64 118 L 86 122 L 98 80 L 88 164 L 216 164 L 206 80 L 218 122 L 240 118 L 230 62 L 194 34 Z"
        fill="#9f1239"
        {...ST}
      />
      {/* Quilted satin shawl collar & cuffs with gold piping */}
      <path
        d="M 130 28 C 112 36 114 70 152 96 C 190 70 192 36 174 28 Q 152 36 130 28 Z"
        fill="#fb7185"
        {...ST}
      />
      <path d="M 124 44 L 136 56 M 132 62 L 144 74 M 180 44 L 168 56 M 172 62 L 160 74" stroke="#ffe4e6" strokeWidth="1.5" />
      <polygon points="134,30 170,30 152,72" fill="#4c0519" {...ST_THIN} />
      <rect x="63" y="112" width="24" height="10" rx="3" transform="rotate(10 63 112)" fill="#fb7185" {...ST_THIN} />
      <rect x="217" y="116" width="24" height="10" rx="3" transform="rotate(-10 217 116)" fill="#fb7185" {...ST_THIN} />

      {/* Gold tasseled cord belt */}
      <line x1="94" y1="108" x2="210" y2="108" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
      <circle cx="152" cy="108" r="5.5" fill="#f59e0b" {...ST_THIN} />
      <path d="M 148 112 L 138 140 M 156 112 L 166 140" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="138,138 133,148 143,148" fill="#f59e0b" {...ST_THIN} />
      <polygon points="166,138 161,148 171,148" fill="#f59e0b" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'jockey shorts': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={64} ry={8} />
      {/* Classic white cotton Y-front briefs */}
      <path
        d="M 92 64 L 212 64 L 210 92 C 190 100 174 116 166 138 L 138 138 C 130 116 114 100 94 92 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Sporty striped elastic waistband */}
      <rect x="92" y="48" width="120" height="16" rx="3" fill="#1e3a8a" {...ST} />
      <line x1="94" y1="56" x2="210" y2="56" stroke="#ef4444" strokeWidth="3.2" />
      {/* Iconic inverted-Y contoured front seam piping */}
      <path d="M 134 64 L 152 96 L 170 64" fill="none" stroke="#94a3b8" strokeWidth="2.8" strokeLinejoin="round" />
      <line x1="152" y1="96" x2="152" y2="138" stroke="#94a3b8" strokeWidth="2.8" />
      {/* Ribbed leg-opening trim */}
      <path d="M 94 92 C 114 100 130 116 138 138" fill="none" stroke="#cbd5e1" strokeWidth="3.5" />
      <path d="M 210 92 C 190 100 174 116 166 138" fill="none" stroke="#cbd5e1" strokeWidth="3.5" />
    </VocabSvgCanvas>
  ),

  'pajamas / pyjamas (UK spelling)': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Twinkling bedtime stars & moon */}
      <CrescentMoon cx={256} cy={36} r={13} />
      <StarFourPoint cx={48} cy={38} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={226} cy={28} r={5} fill="#fde047" className="vv-anim-twinkle-2" />

      {/* Right side: matching pajama pants */}
      <path
        d="M 168 62 L 238 62 L 244 158 L 210 158 L 203 104 L 196 158 L 162 158 Z"
        fill="#a5b4fc"
        {...ST}
      />
      <rect x="168" y="54" width="70" height="10" rx="3" fill="#818cf8" {...ST} />
      <path d="M 200 59 L 196 72 M 206 59 L 210 72" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      {/* Tiny sleepwear star dots on pants */}
      {[[182, 86], [222, 92], [178, 128], [226, 134]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.6" fill="#fef08a" />
      ))}

      {/* Left/front: button-up pajama top with white piping */}
      <path
        d="M 74 44 L 46 66 L 40 118 L 58 120 L 66 80 L 66 140 L 154 140 L 154 80 L 162 120 L 180 118 L 174 66 L 146 44 Z"
        fill="#c7d2fe"
        {...ST}
      />
      {/* Pajama notched collar & piping */}
      <polygon points="94,40 110,64 126,40" fill="#818cf8" {...ST_THIN} />
      <polygon points="94,40 82,54 110,64" fill="#eef2ff" {...ST} />
      <polygon points="126,40 138,54 110,64" fill="#eef2ff" {...ST} />
      <line x1="110" y1="64" x2="110" y2="140" stroke="#ffffff" strokeWidth="2.8" />
      {[78, 98, 118].map((cy) => (
        <circle key={cy} cx="110" cy={cy} r="2.5" fill="#4f46e5" />
      ))}
      <rect x="122" y="82" width="18" height="18" rx="3" fill="#a5b4fc" stroke="#ffffff" strokeWidth="1.6" />
      {[[82, 86], [86, 118], [134, 122]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.6" fill="#fef08a" />
      ))}
    </VocabSvgCanvas>
  ),

  panties: () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={152} rx={64} ry={7} />
      {/* Delicate pastel-pink cotton bikini-cut panties with scalloped lace trim */}
      <path
        d="M 90 66 Q 152 74 214 66 L 210 82 C 184 92 168 112 162 134 L 142 134 C 136 112 120 92 94 82 Z"
        fill="#fbcfe8"
        {...ST}
      />
      {/* Scalloped waist lace border */}
      <path
        d="M 90 66 Q 100 58 110 66 Q 120 58 130 66 Q 141 58 152 66 Q 163 58 174 66 Q 184 58 194 66 Q 204 58 214 66"
        fill="#fce7f3"
        stroke="#db2777"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Scalloped leg lace accents */}
      <path d="M 96 84 C 120 94 134 112 140 132" fill="none" stroke="#f472b6" strokeWidth="2.6" strokeDasharray="4 3" />
      <path d="M 208 84 C 184 94 170 112 164 132" fill="none" stroke="#f472b6" strokeWidth="2.6" strokeDasharray="4 3" />
      {/* Tiny center satin ribbon bow */}
      <path d="M 152 72 L 143 67 L 143 77 Z M 152 72 L 161 67 L 161 77 Z" fill="#ec4899" {...ST_THIN} />
      <circle cx="152" cy="72" r="2.8" fill="#be185d" />
    </VocabSvgCanvas>
  ),

  pantyhose: () => (
    <VocabSvgCanvas bg="#f8f6f4">
      <GroundShadow cx={152} cy={173} rx={52} ry={7} />
      {/* Subtle display card behind sheer legs to prove nylon translucency */}
      <rect x="96" y="42" width="112" height="104" rx="12" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="108" y1="94" x2="196" y2="94" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Sheer translucent nylon pantyhose with footed toes */}
      <path
        d="M 120 24 L 184 24 L 188 64 C 186 98 182 128 180 152 L 194 162 C 198 165 194 170 186 168 L 166 162 L 152 68 L 138 162 L 118 168 C 110 170 106 165 110 162 L 124 152 C 122 128 118 98 116 64 Z"
        fill="#e7c6a8"
        fillOpacity="0.62"
        {...ST}
      />
      {/* Darker reinforced panty top brief & waistband */}
      <path
        d="M 120 24 L 184 24 L 187 56 L 152 68 L 117 56 Z"
        fill="#c99b76"
        fillOpacity="0.82"
        {...ST_THIN}
      />
      <rect x="120" y="24" width="64" height="9" fill="#9a6b48" {...ST_THIN} />
      {/* Reinforced sheer nylon toe caps */}
      <path d="M 118 156 L 110 162 C 106 165 110 170 118 168 L 128 165 Z" fill="#b6845e" opacity="0.78" />
      <path d="M 186 156 L 194 162 C 198 165 194 170 186 168 L 176 165 Z" fill="#b6845e" opacity="0.78" />
    </VocabSvgCanvas>
  ),

  socks: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={76} ry={8} />
      {/* Back sock of the pair */}
      <g transform="translate(26, -6) rotate(8 152 96)">
        <path
          d="M 132 38 L 166 38 L 166 106 C 166 118 160 126 148 132 L 118 144 C 106 148 98 136 108 124 L 132 106 Z"
          fill="#fde68a"
          {...ST}
        />
        <line x1="132" y1="50" x2="166" y2="50" stroke="#285bcc" strokeWidth="4" />
        <line x1="132" y1="58" x2="166" y2="58" stroke="#ef4444" strokeWidth="4" />
      </g>

      {/* Front crew sock with contrasting heel & toe patches */}
      <g transform="translate(-18, 4)">
        <path
          d="M 130 34 L 168 34 L 168 108 C 168 122 160 130 146 136 L 112 148 C 98 153 90 138 102 126 L 130 106 Z"
          fill="#fef3c7"
          {...ST}
        />
        {/* Coral toe cap & heel patch */}
        <path
          d="M 114 118 L 102 126 C 90 138 98 153 112 148 L 124 144 Q 124 128 114 118 Z"
          fill="#ef4444"
          {...ST_THIN}
        />
        <path
          d="M 168 98 C 154 98 148 116 158 128 C 165 122 168 114 168 98 Z"
          fill="#ef4444"
          {...ST_THIN}
        />
        {/* Ribbed athletic stripes at cuff */}
        <rect x="130" y="34" width="38" height="12" fill="#fde68a" {...ST} />
        <line x1="131" y1="52" x2="167" y2="52" stroke="#285bcc" strokeWidth="4.2" />
        <line x1="131" y1="60" x2="167" y2="60" stroke="#ef4444" strokeWidth="4.2" />
      </g>
    </VocabSvgCanvas>
  ),

  tights: () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={173} rx={54} ry={7} />
      {/* Opaque thick ribbed knit footed tights */}
      <path
        d="M 118 24 L 186 24 C 192 64 186 106 182 148 L 198 158 C 204 162 198 170 188 168 L 164 160 L 152 72 L 140 160 L 116 168 C 106 170 100 162 106 158 L 122 148 C 118 106 112 64 118 24 Z"
        fill="#0d9488"
        {...ST}
      />
      {/* High ribbed elastic waist */}
      <rect x="118" y="24" width="68" height="14" rx="2" fill="#115e59" {...ST} />
      {/* Vertical knit rib texture lines proving heavy opaque fabric */}
      <path d="M 130 42 L 128 148" stroke="#5eead4" strokeWidth="1.6" opacity="0.55" />
      <path d="M 140 42 L 136 152" stroke="#134e4a" strokeWidth="1.6" opacity="0.6" />
      <path d="M 164 42 L 168 152" stroke="#134e4a" strokeWidth="1.6" opacity="0.6" />
      <path d="M 174 42 L 176 148" stroke="#5eead4" strokeWidth="1.6" opacity="0.55" />
      {/* Opaque heel & toe knit seams */}
      <path d="M 116 152 Q 120 160 116 168" fill="none" stroke="#ccfbf1" strokeWidth="2" />
      <path d="M 188 152 Q 184 160 188 168" fill="none" stroke="#ccfbf1" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  underwear: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Ghosted outer garment boundary showing base-layer context */}
      <rect
        x="38"
        y="22"
        width="228"
        height="144"
        rx="18"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="6 4"
      />

      {/* Left: everyday white cotton undershirt / tank */}
      <path
        d="M 74 42 L 90 42 C 94 58 118 58 122 42 L 138 42 L 134 72 L 138 146 L 74 146 L 78 72 Z"
        fill="#f8fafc"
        {...ST}
      />
      <path d="M 88 42 C 94 62 118 62 124 42" fill="none" stroke="#cbd5e1" strokeWidth="3" />
      <line x1="76" y1="138" x2="136" y2="138" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="3 2" />

      {/* Right: everyday cotton briefs */}
      <path
        d="M 158 78 L 242 78 L 240 98 C 224 106 214 118 208 136 L 192 136 C 186 118 176 106 160 98 Z"
        fill="#f8fafc"
        {...ST}
      />
      <rect x="158" y="66" width="84" height="12" rx="3" fill="#3b82f6" {...ST} />
      <path d="M 188 78 L 200 102 L 212 78" fill="none" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="200" y1="102" x2="200" y2="136" stroke="#cbd5e1" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Clothing parts and accessories (8 terms)
     ======================================================================== */

  button: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={124} cy={164} rx={58} ry={8} />
      {/* Shirt placket context strip on right */}
      <rect x="206" y="28" width="56" height="136" rx="10" fill="#dbeafe" {...ST} />
      <line x1="234" y1="28" x2="234" y2="164" stroke="#93c5fd" strokeWidth="2" />
      {[56, 96, 136].map((cy) => (
        <g key={cy}>
          <circle cx="234" cy={cy} r="9" fill={cy === 96 ? '#f97316' : '#ffffff'} {...ST_THIN} />
          <circle cx="231.5" cy={cy - 2} r="1.2" fill="#1e2f47" />
          <circle cx="236.5" cy={cy - 2} r="1.2" fill="#1e2f47" />
          <circle cx="231.5" cy={cy + 2} r="1.2" fill="#1e2f47" />
          <circle cx="236.5" cy={cy + 2} r="1.2" fill="#1e2f47" />
        </g>
      ))}
      <line x1="176" y1="96" x2="220" y2="96" stroke="#f97316" strokeWidth="2" strokeDasharray="4 3" />

      {/* Large tactile 4-hole clothing button with crossed thread */}
      <circle cx="122" cy="96" r="52" fill="#ea580c" {...ST} />
      <circle cx="122" cy="96" r="40" fill="#fb923c" stroke="#9a3412" strokeWidth="2.2" />
      <path d="M 92 68 A 42 42 0 0 1 148 64" fill="none" stroke="#ffedd5" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      {[
        [108, 82],
        [136, 82],
        [108, 110],
        [136, 110],
      ].map(([hx, hy], i) => (
        <circle key={i} cx={hx} cy={hy} r="6.5" fill="#431407" />
      ))}
      {/* Crisscross stitched thread through holes */}
      <line x1="108" y1="82" x2="136" y2="110" stroke="#fef3c7" strokeWidth="5.2" strokeLinecap="round" />
      <line x1="136" y1="82" x2="108" y2="110" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'collar (shirt)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted upper shirt context */}
      <path
        d="M 68 80 L 112 58 L 192 58 L 236 80 L 244 166 L 60 166 Z"
        fill="#e2e8f0"
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="152" y1="82" x2="152" y2="166" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="152" cy="108" r="3" fill="#94a3b8" />
      <circle cx="152" cy="134" r="3" fill="#94a3b8" />

      {/* Brightly highlighted focal SHIRT COLLAR */}
      <path d="M 118 44 Q 152 56 186 44 L 178 68 L 152 78 L 126 68 Z" fill="#f59e0b" {...ST} />
      <polygon points="118,44 102,88 144,78 152,68" fill="#fde047" {...ST} />
      <polygon points="186,44 202,88 160,78 152,68" fill="#fde047" {...ST} />
      <circle cx="152" cy="74" r="3.5" fill="#ffffff" {...ST_THIN} />

      {/* Focal indicator arrow & pulse */}
      <FocalBadgeRing cx={202} cy={72} r={16} color="#ef4444" />
      <DirectionArrow x1={258} y1={46} x2={208} y2={64} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  cuff: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={166} rx={78} ry={8} />
      {/* Muted shirt sleeve coming diagonally from top-left */}
      <path
        d="M 28 34 L 96 24 L 184 98 L 146 138 L 28 76 Z"
        fill="#dbeafe"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Subtle hand emerging from wrist */}
      <path
        d="M 192 122 C 218 118 238 130 236 146 C 234 158 212 160 184 150 Z"
        fill="#fbd3b4"
        {...ST}
      />

      {/* Brightly highlighted focal WRIST CUFF */}
      <polygon
        points="184,96 212,118 174,158 146,136"
        fill="#fbbf24"
        {...ST}
      />
      <line x1="176" y1="104" x2="204" y2="126" stroke="#b45309" strokeWidth="1.8" strokeDasharray="3 2" />
      {/* Cuff button & buttonhole */}
      <circle cx="178" cy="134" r="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="178" cy="134" r="1.5" fill="#1e2f47" />

      <FocalBadgeRing cx={180} cy={128} r={30} color="#ef4444" />
      <DirectionArrow x1={246} y1={62} x2={202} y2={102} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  'hood (clothing)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted grey pullover torso below */}
      <path
        d="M 66 126 L 108 104 L 196 104 L 238 126 L 246 174 L 58 174 Z"
        fill="#e2e8f0"
        stroke="#64748b"
        strokeWidth="2.2"
      />

      {/* Brightly highlighted focal HOOD raised up */}
      <path
        d="M 106 108 C 94 64 114 22 152 22 C 190 22 210 64 198 108 Q 152 118 106 108 Z"
        fill="#3b82f6"
        {...ST}
      />
      {/* Center hood crown seam */}
      <path d="M 152 22 Q 156 36 152 46" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
      {/* Warm contrasting inner hood opening */}
      <ellipse cx="152" cy="72" rx="28" ry="30" fill="#dbeafe" {...ST} />
      <ellipse cx="152" cy="74" rx="20" ry="22" fill="#1e3a8a" opacity="0.22" />
      {/* Drawstrings hanging from hood base */}
      <circle cx="134" cy="108" r="2.8" fill="#1e2f47" />
      <circle cx="170" cy="108" r="2.8" fill="#1e2f47" />
      <path d="M 134 108 Q 130 132 134 146" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 170 108 Q 174 132 170 146" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

      <FocalBadgeRing cx={194} cy={52} r={18} color="#f59e0b" />
      <DirectionArrow x1={258} y1={42} x2={208} y2={50} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  pocket: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted garment front backdrop */}
      <rect x="64" y="20" width="176" height="152" rx="16" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.2" />
      <line x1="82" y1="20" x2="82" y2="172" stroke="#cbd5e1" strokeWidth="3" />

      {/* Coral card/handkerchief tucked inside pocket (slides subtly to show pocket opening) */}
      <g className="vv-box vv-anim-float">
        <rect x="128" y="48" width="52" height="44" rx="6" transform="rotate(6 154 70)" fill="#fb7185" {...ST} />
        <line x1="138" y1="60" x2="168" y2="63" stroke="#ffe4e6" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Brightly highlighted focal PATCH POCKET */}
      <path
        d="M 108 74 L 196 74 L 196 132 L 152 154 L 108 132 Z"
        fill="#3b82f6"
        {...ST}
      />
      <line x1="108" y1="86" x2="196" y2="86" stroke="#1d4ed8" strokeWidth="2.2" />
      <path
        d="M 114 80 L 114 128 L 152 147 L 190 128 L 190 80"
        fill="none"
        stroke="#fde047"
        strokeWidth="1.7"
        strokeDasharray="3.5 2.5"
      />
      <DirectionArrow x1={254} y1={112} x2={206} y2={112} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  sleeve: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={144} cy={168} rx={76} ry={8} />
      {/* Ghosted shirt torso & left arm so the entire right SLEEVE stands out unmistakably */}
      <path
        d="M 88 46 L 56 68 L 48 132 L 66 136 L 78 82 L 88 72 L 88 152 L 172 152 L 172 46 Q 130 56 88 46 Z"
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="5 3"
      />

      {/* Brightly highlighted full-length right SLEEVE (shoulder seam to wrist) */}
      <path
        d="M 172 46 C 194 50 222 72 242 134 L 218 142 C 202 98 186 80 172 74 Z"
        fill="#f97316"
        {...ST}
      />
      <line x1="172" y1="46" x2="172" y2="74" stroke="#fbbf24" strokeWidth="3" />
      {/* Full-length span bracket parallel to sleeve */}
      <line x1="196" y1="38" x2="260" y2="126" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="190" y1="43" x2="202" y2="33" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="254" y1="131" x2="266" y2="121" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={254} y1={52} x2={216} y2={78} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'tie (clothing)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={44} ry={6} />
      {/* Subtle shirt collar context at top */}
      <polygon points="114,24 152,44 130,62 104,40" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
      <polygon points="190,24 152,44 174,62 200,40" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Narrow back tail peeking slightly */}
      <polygon points="156,98 168,136 160,144 150,136" fill="#991b1b" {...ST_THIN} />

      <defs>
        <clipPath id={`${uid}-tie-clip`}>
          <polygon points="145,56 159,56 172,140 152,166 132,140" />
        </clipPath>
      </defs>
      {/* Classic striped silk necktie blade */}
      <g clipPath={`url(#${uid}-tie-clip)`}>
        <rect x="128" y="54" width="48" height="116" fill="#dc2626" />
        {[66, 88, 110, 132, 154].map((y) => (
          <g key={y}>
            <line x1="124" y1={y} x2="180" y2={y - 22} stroke="#fbbf24" strokeWidth="5" />
            <line x1="124" y1={y + 7} x2="180" y2={y - 15} stroke="#1e293b" strokeWidth="3.5" />
          </g>
        ))}
      </g>
      <polygon points="145,56 159,56 172,140 152,166 132,140" fill="none" {...ST} />
      {/* Windsor triangular knot */}
      <polygon points="140,38 164,38 159,56 145,56" fill="#b91c1c" {...ST} />
      <line x1="152" y1="56" x2="152" y2="66" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  sneakers: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={156} rx={98} ry={9} />
      {/* Second sneaker slightly behind for plural "sneakers" */}
      <g transform="translate(22, -16) scale(0.92)" opacity="0.88">
        <path
          d="M 74 134 L 224 134 C 228 122 216 112 198 110 L 154 90 L 138 72 L 116 76 L 112 92 L 80 86 L 74 134 Z"
          fill="#60a5fa"
          {...ST}
        />
        <rect x="72" y="132" width="154" height="14" rx="6" fill="#ffffff" {...ST} />
      </g>

      {/* Foreground iconic athletic sneaker */}
      <g transform="translate(-10, 8)">
        {/* Padded collar & tongue */}
        <path d="M 122 66 L 146 56 L 160 80 L 130 86 Z" fill="#ef4444" {...ST} />
        {/* Main cobalt & white paneled upper */}
        <path
          d="M 72 78 C 86 88 106 90 120 76 L 146 72 L 194 98 C 216 100 232 110 234 126 L 68 126 L 66 86 Q 66 78 72 78 Z"
          fill="#2563eb"
          {...ST}
        />
        {/* Heel counter & toe cap */}
        <path d="M 68 126 L 67 96 C 84 96 98 108 100 126 Z" fill="#ef4444" {...ST_THIN} />
        <path d="M 196 99 C 218 101 232 110 234 126 L 192 126 Q 190 110 196 99 Z" fill="#dbeafe" {...ST_THIN} />
        {/* Sporty geometric side swoosh/chevron */}
        <polygon points="112,102 158,96 174,112 122,116" fill="#ffffff" {...ST_THIN} />
        {/* White criss-cross shoelaces */}
        {[
          [144, 74, 154, 68],
          [156, 80, 166, 74],
          [168, 86, 178, 80],
          [180, 92, 190, 86],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        ))}
        {/* Chunky vulcanized white rubber midsole & tread */}
        <rect x="64" y="124" width="174" height="16" rx="7" fill="#ffffff" {...ST} />
        <line x1="68" y1="132" x2="234" y2="132" stroke="#ef4444" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Materials, patterns, and styles (11 terms)
     ======================================================================== */

  'checked / checkered': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      <defs>
        <clipPath id={`${uid}-check-swatch`}>
          <path d="M 76 30 Q 152 22 228 30 Q 236 96 228 160 Q 152 168 76 160 Q 68 96 76 30 Z" />
        </clipPath>
      </defs>
      {/* Checkered / gingham woven fabric swatch */}
      <g clipPath={`url(#${uid}-check-swatch)`}>
        <rect x="66" y="20" width="172" height="152" fill="#ffffff" />
        {Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 8 }, (_, c) => {
            const x = 68 + c * 22
            const y = 22 + r * 22
            const sum = (r + c) % 2
            const bothDark = r % 2 === 0 && c % 2 === 0
            const fill = bothDark ? '#1e3a8a' : sum === 0 ? '#ffffff' : '#60a5fa'
            return <rect key={`${r}-${c}`} x={x} y={y} width="22" height="22" fill={fill} />
          }),
        )}
      </g>
      <path
        d="M 76 30 Q 152 22 228 30 Q 236 96 228 160 Q 152 168 76 160 Q 68 96 76 30 Z"
        fill="none"
        {...ST}
      />
      {/* Textile fringe ticks on bottom edge */}
      {Array.from({ length: 11 }, (_, i) => (
        <line
          key={i}
          x1={86 + i * 13}
          y1="162"
          x2={86 + i * 13}
          y2="169"
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  cotton: () => (
    <VocabSvgCanvas bg="#f4f9f5">
      <GroundShadow cx={152} cy={170} rx={82} ry={8} />
      {/* Woody cotton plant stem & leaves */}
      <path d="M 118 164 Q 124 122 134 82" fill="none" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
      <path d="M 124 128 Q 160 116 184 96" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <path d="M 122 138 Q 92 134 82 114 Q 106 112 122 138 Z" fill="#16a34a" {...ST_THIN} />

      {/* Main fluffy white cotton boll */}
      <g transform="translate(124, 68)">
        <circle cx="-18" cy="2" r="18" fill="#ffffff" {...ST} />
        <circle cx="18" cy="2" r="18" fill="#ffffff" {...ST} />
        <circle cx="0" cy="-16" r="19" fill="#ffffff" {...ST} />
        <circle cx="0" cy="6" r="17" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
        {/* Brown woody calyx base */}
        <path d="M -22 14 L -8 26 L 0 16 L 8 26 L 22 14 L 0 30 Z" fill="#92400e" {...ST} />
      </g>

      {/* Secondary fluffy cotton boll on right branch */}
      <g transform="translate(194, 88) scale(0.78)">
        <circle cx="-16" cy="2" r="17" fill="#ffffff" {...ST} />
        <circle cx="16" cy="2" r="17" fill="#ffffff" {...ST} />
        <circle cx="0" cy="-14" r="18" fill="#ffffff" {...ST} />
        <path d="M -20 14 L 0 28 L 20 14 L 0 18 Z" fill="#92400e" {...ST} />
      </g>

      {/* Soft folded white cotton cloth stack on right */}
      <rect x="196" y="146" width="60" height="14" rx="6" fill="#e2e8f0" {...ST_THIN} />
      <rect x="200" y="134" width="54" height="13" rx="6" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  denim: (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={168} rx={86} ry={8} />
      <defs>
        <clipPath id={`${uid}-denim-swatch`}>
          <rect x="64" y="34" width="152" height="122" rx="14" />
        </clipPath>
      </defs>
      {/* Heavy indigo diagonal twill denim fabric swatch */}
      <g clipPath={`url(#${uid}-denim-swatch)`}>
        <rect x="64" y="34" width="152" height="122" fill="#1e40af" />
        {Array.from({ length: 24 }, (_, i) => (
          <line
            key={i}
            x1={30 + i * 12}
            y1="160"
            x2={100 + i * 12}
            y2="30"
            stroke="#60a5fa"
            strokeWidth="2.2"
            opacity="0.45"
          />
        ))}
      </g>
      <rect x="64" y="34" width="152" height="122" rx="14" fill="none" {...ST} />
      {/* Signature orange-gold double denim topstitching & copper rivets */}
      <rect
        x="73"
        y="43"
        width="134"
        height="104"
        rx="8"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />
      <circle cx="82" cy="52" r="4" fill="#d97706" stroke="#1e2f47" strokeWidth="1.4" />
      <circle cx="198" cy="52" r="4" fill="#d97706" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Magnifying loupe zooming in on diagonal indigo-and-white twill weave */}
      <line x1="226" y1="126" x2="252" y2="152" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <circle cx="206" cy="106" r="28" fill="#1d4ed8" stroke="#ffffff" strokeWidth="4" />
      <circle cx="206" cy="106" r="28" fill="none" {...ST} />
      {[-14, -4, 6, 16].map((d) => (
        <line
          key={d}
          x1={188 + d * 0.6}
          y1={122}
          x2={216 + d * 0.6}
          y2={90}
          stroke="#dbeafe"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  leather: () => (
    <VocabSvgCanvas bg="#fbf6f0">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Classic organic tanned saddle-brown leather hide silhouette */}
      <path
        d="M 106 28 Q 152 38 198 28 L 222 46 Q 204 68 208 96 Q 214 126 228 146 L 200 162 Q 178 148 152 152 Q 126 148 104 162 L 76 146 Q 90 126 96 96 Q 100 68 82 46 Z"
        fill="#b45309"
        {...ST}
      />
      {/* Burnished warm sheen & saddle stitch inner contour */}
      <path
        d="M 114 38 Q 152 46 190 38 L 208 50 Q 194 70 198 96 Q 202 122 212 140 L 196 150 Q 174 138 152 142 Q 130 138 108 150 L 92 140 Q 102 122 106 96 Q 110 70 96 50 Z"
        fill="none"
        stroke="#fcd34d"
        strokeWidth="1.6"
        strokeDasharray="4 3"
        opacity="0.75"
      />
      {/* Natural leather grain pore clusters */}
      {[
        [134, 72],
        [142, 78],
        [168, 92],
        [160, 100],
        [136, 118],
        [146, 124],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.7" fill="#78350f" opacity="0.65" />
      ))}
      <path d="M 122 58 Q 142 52 156 64" fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
    </VocabSvgCanvas>
  ),

  'plain (adjective)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={176} cy={168} rx={72} ry={8} />
      {/* Dimmed patterned swatches crossed out in background on left for clear contrast */}
      <g opacity="0.48">
        <rect x="34" y="44" width="54" height="54" rx="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />
        <line x1="36" y1="58" x2="86" y2="58" stroke="#64748b" strokeWidth="3" />
        <line x1="36" y1="72" x2="86" y2="72" stroke="#64748b" strokeWidth="3" />
        <line x1="36" y1="86" x2="86" y2="86" stroke="#64748b" strokeWidth="3" />

        <rect x="46" y="106" width="54" height="50" rx="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />
        <circle cx="62" cy="122" r="4" fill="#64748b" />
        <circle cx="84" cy="122" r="4" fill="#64748b" />
        <circle cx="73" cy="140" r="4" fill="#64748b" />
      </g>

      {/* Front-and-center smooth, unadorned solid-color PLAIN garment */}
      <path
        d="M 142 38 L 106 60 L 118 86 L 138 74 L 138 156 L 226 156 L 226 74 L 246 86 L 258 60 L 222 38 Q 182 52 142 38 Z"
        fill="#60a5fa"
        {...ST}
      />
      <path d="M 156 39 Q 182 55 208 39" fill="none" stroke="#2563eb" strokeWidth="2.4" />
      {/* Clean unpatterned sheen + sparkle */}
      <path d="M 152 62 L 152 138" stroke="#dbeafe" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
      <StarFourPoint cx={254} cy={38} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'polka dot': (uid) => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      <defs>
        <clipPath id={`${uid}-polka-clip`}>
          <path d="M 80 30 Q 152 38 224 30 Q 238 96 226 160 Q 152 150 78 160 Q 68 96 80 30 Z" />
        </clipPath>
      </defs>
      {/* Cherry-red fabric covered in evenly spaced uniform round white polka dots */}
      <g clipPath={`url(#${uid}-polka-clip)`}>
        <rect x="66" y="24" width="176" height="144" fill="#e11d48" />
        {[44, 72, 100, 128, 152].map((cy, row) =>
          [86, 118, 150, 182, 214].map((cx, col) => (
            <circle
              key={`${row}-${col}`}
              cx={cx + (row % 2 === 1 ? 16 : 0)}
              cy={cy}
              r="7.5"
              fill="#ffffff"
            />
          )),
        )}
      </g>
      <path
        d="M 80 30 Q 152 38 224 30 Q 238 96 226 160 Q 152 150 78 160 Q 68 96 80 30 Z"
        fill="none"
        {...ST}
      />
    </VocabSvgCanvas>
  ),

  silk: (uid) => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={88} ry={7} />
      <defs>
        <linearGradient id={`${uid}-silk-sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="28%" stopColor="#fdf2f8" />
          <stop offset="55%" stopColor="#ec4899" />
          <stop offset="82%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#be185d" />
        </linearGradient>
      </defs>
      {/* Fluid, lustrous undulating silk scarf/ribbon drape */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 38 118 C 76 42 128 142 174 68 C 204 22 242 54 268 38 L 260 112 C 228 134 196 96 162 142 C 118 182 78 106 46 154 Z"
          fill={`url(#${uid}-silk-sheen)`}
          {...ST}
        />
        <path
          d="M 56 122 C 90 66 132 142 178 82 C 206 46 234 64 254 56"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.78"
        />
      </g>
      {/* White silkworm cocoon + golden thread accent at top-left */}
      <ellipse cx="64" cy="48" rx="18" ry="12" transform="rotate(-18 64 48)" fill="#fefce8" {...ST} />
      <path d="M 52 50 Q 64 40 76 46" fill="none" stroke="#fde047" strokeWidth="1.6" />
      <StarFourPoint cx={224} cy={32} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={136} cy={46} r={5.5} fill="#f9a8d4" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  spotted: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Warm cream cape/scarf swatch with irregular organic spots of varied sizes */}
      <path
        d="M 76 34 C 118 24 186 24 228 34 L 236 154 C 186 166 118 166 68 154 Z"
        fill="#fef3c7"
        {...ST}
      />
      {/* Organic irregular varied spots (distinct from uniform geometric polka dots) */}
      <ellipse cx="104" cy="58" rx="11" ry="8" transform="rotate(-18 104 58)" fill="#451a03" />
      <circle cx="146" cy="50" r="6" fill="#92400e" />
      <ellipse cx="192" cy="60" rx="13" ry="9" transform="rotate(24 192 60)" fill="#451a03" />
      <ellipse cx="124" cy="88" rx="14" ry="9" transform="rotate(12 124 88)" fill="#78350f" />
      <circle cx="168" cy="84" r="5.5" fill="#451a03" />
      <ellipse cx="206" cy="98" rx="9" ry="12" transform="rotate(-14 206 98)" fill="#92400e" />
      <ellipse cx="96" cy="116" rx="9" ry="7" fill="#92400e" />
      <ellipse cx="150" cy="122" rx="15" ry="10" transform="rotate(-20 150 122)" fill="#451a03" />
      <circle cx="116" cy="142" r="6.5" fill="#451a03" />
      <ellipse cx="192" cy="138" rx="12" ry="8" transform="rotate(16 192 138)" fill="#78350f" />
    </VocabSvgCanvas>
  ),

  striped: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={72} ry={8} />
      <defs>
        <clipPath id={`${uid}-stripe-shirt`}>
          <path d="M 106 40 L 62 66 L 74 92 L 102 78 L 102 154 L 202 154 L 202 78 L 230 92 L 242 66 L 198 40 Q 152 54 106 40 Z" />
        </clipPath>
      </defs>
      {/* Classic Breton horizontal striped shirt */}
      <g clipPath={`url(#${uid}-stripe-shirt)`}>
        <rect x="58" y="36" width="188" height="122" fill="#ffffff" />
        {[58, 76, 94, 112, 130, 148].map((y) => (
          <rect key={y} x="58" y={y} width="188" height="9" fill="#1e3a8a" />
        ))}
      </g>
      <path
        d="M 106 40 L 62 66 L 74 92 L 102 78 L 102 154 L 202 154 L 202 78 L 230 92 L 242 66 L 198 40 Q 152 54 106 40 Z"
        fill="none"
        {...ST}
      />
      <path d="M 122 42 Q 152 58 182 42" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  styles: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={7} />
      {/* Card 1: Casual / Streetwear style */}
      <rect x="22" y="28" width="78" height="134" rx="12" fill="#ffffff" {...ST} />
      <path d="M 48 60 C 48 44 74 44 74 60 Z" fill="#14b8a6" {...ST_THIN} />
      <path d="M 42 60 L 32 78 L 40 84 L 45 74 L 45 108 L 77 108 L 77 74 L 82 84 L 90 78 L 80 60 Z" fill="#0d9488" {...ST_THIN} />
      <path d="M 47 110 L 75 110 L 77 146 L 64 146 L 61 124 L 58 146 L 45 146 Z" fill="#3b82f6" {...ST_THIN} />

      {/* Card 2: Formal / Tailored style */}
      <rect x="113" y="28" width="78" height="134" rx="12" fill="#ffffff" {...ST} />
      <polygon points="144,54 160,54 152,82" fill="#f8fafc" {...ST_THIN} />
      <line x1="152" y1="56" x2="152" y2="80" stroke="#ef4444" strokeWidth="3" />
      <path d="M 134 54 L 124 72 L 126 112 L 178 112 L 180 72 L 170 54 L 160 54 L 152 82 L 144 54 Z" fill="#1e293b" {...ST_THIN} />
      <path d="M 136 112 L 168 112 L 166 148 L 154 148 L 152 126 L 150 148 L 138 148 Z" fill="#334155" {...ST_THIN} />

      {/* Card 3: Summer / Chic Resort style */}
      <rect x="204" y="28" width="78" height="134" rx="12" fill="#ffffff" {...ST} />
      <ellipse cx="243" cy="52" rx="22" ry="5" fill="#fbbf24" {...ST_THIN} />
      <path d="M 232 50 Q 243 36 254 50 Z" fill="#f59e0b" {...ST_THIN} />
      <path d="M 232 66 L 254 66 L 252 92 L 268 144 Q 243 150 218 144 L 234 92 Z" fill="#f43f5e" {...ST_THIN} />
      <line x1="233" y1="92" x2="253" y2="92" stroke="#fde047" strokeWidth="3" />
    </VocabSvgCanvas>
  ),

  size: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={114} ry={7} />
      {/* Baseline ruler & ascending dimension arrow */}
      <line x1="28" y1="154" x2="280" y2="154" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <DirectionArrow x1={38} y1={32} x2={264} y2={18} color="#285bcc" width={2.6} head={7} />

      {/* Small shirt */}
      <path
        d="M 42 98 L 28 108 L 33 118 L 40 113 L 40 148 L 76 148 L 76 113 L 83 118 L 88 108 L 74 98 Q 58 104 42 98 Z"
        fill="#93c5fd"
        {...ST}
      />
      {/* Vector 'S' emblem */}
      <path d="M 62 117 C 54 114 53 122 58 123 C 63 124 62 132 54 129" fill="none" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />

      {/* Medium shirt */}
      <path
        d="M 118 76 L 98 90 L 105 104 L 116 97 L 116 148 L 166 148 L 166 97 L 177 104 L 184 90 L 164 76 Q 141 84 118 76 Z"
        fill="#3b82f6"
        {...ST}
      />
      {/* Vector 'M' emblem */}
      <path d="M 133 119 L 133 105 L 141 114 L 149 105 L 149 119" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Large shirt */}
      <path
        d="M 206 50 L 182 68 L 191 86 L 204 78 L 204 148 L 268 148 L 268 78 L 281 86 L 290 68 L 266 50 Q 236 62 206 50 Z"
        fill="#1d4ed8"
        {...ST}
      />
      {/* Vector 'L' emblem */}
      <path d="M 231 88 L 231 106 L 243 106" fill="none" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Getting dressed and fit (10 terms)
     ======================================================================== */

  'change (clothes)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={76} cy={158} rx={44} ry={6} />
      <GroundShadow cx={228} cy={158} rx={44} ry={6} />

      {/* Left outfit: sunny casual T-shirt & shorts */}
      <path
        d="M 56 54 L 36 66 L 42 78 L 52 72 L 52 108 L 100 108 L 100 72 L 110 78 L 116 66 L 96 54 Q 76 60 56 54 Z"
        fill="#fbbf24"
        {...ST}
      />
      <path d="M 54 112 L 98 112 L 102 142 L 80 142 L 76 126 L 72 142 L 50 142 Z" fill="#fb923c" {...ST} />

      {/* Exchange / swap arrows in center */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={124} y1={76} x2={176} y2={76} color="#285bcc" width={3.6} head={9} />
      </g>
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={176} y1={116} x2={124} y2={116} color="#0d9488" width={3.6} head={9} />
      </g>

      {/* Right outfit: formal evening jacket & tie */}
      <polygon points="218,52 238,52 228,84" fill="#ffffff" {...ST_THIN} />
      <line x1="228" y1="54" x2="228" y2="82" stroke="#ef4444" strokeWidth="3.2" />
      <path
        d="M 204 52 L 188 68 L 184 128 L 198 128 L 202 84 L 204 142 L 252 142 L 254 84 L 258 128 L 272 128 L 268 68 L 252 52 L 238 52 L 228 84 L 218 52 Z"
        fill="#1e3a8a"
        {...ST}
      />
    </VocabSvgCanvas>
  ),

  'do up': () => (
    <VocabSvgCanvas bg="#fff5f5">
      {/* Jacket front zipper closing UPWARD */}
      <path d="M 46 22 L 122 22 L 148 92 L 148 172 L 46 172 Z" fill="#ef4444" {...ST} />
      <path d="M 258 22 L 182 22 L 156 92 L 156 172 L 258 172 Z" fill="#ef4444" {...ST} />
      {/* Inner shirt visible in top open V */}
      <polygon points="122,22 182,22 152,94" fill="#dbeafe" {...ST_THIN} />

      {/* Closed meshed zipper teeth below y=92 */}
      <rect x="147" y="92" width="10" height="80" fill="#cbd5e1" {...ST_THIN} />
      {[100, 110, 120, 130, 140, 150, 160].map((y) => (
        <line key={y} x1="147" y1={y} x2="157" y2={y} stroke="#475569" strokeWidth="2.2" />
      ))}
      {/* Open teeth along upper V */}
      {[34, 48, 62, 76].map((y, idx) => (
        <g key={y}>
          <rect x={125 + idx * 5.5} y={y} width="5" height="4" fill="#94a3b8" />
          <rect x={174 - idx * 5.5} y={y} width="5" height="4" fill="#94a3b8" />
        </g>
      ))}

      {/* Zipper slider + pull tab sliding UP */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="143" y="84" width="18" height="20" rx="4" fill="#f8fafc" {...ST} />
        <rect x="146" y="102" width="12" height="22" rx="5" fill="#fbbf24" {...ST} />
        <circle cx="152" cy="116" r="3" fill="#ffffff" />
        <DirectionArrow x1={212} y1={124} x2={212} y2={54} color="#285bcc" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  fasten: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={156} rx={108} ry={7} />
      {/* Left leather belt half with gold brass buckle */}
      <rect x="24" y="80" width="118" height="32" rx="6" fill="#92400e" {...ST} />
      <line x1="30" y1="86" x2="134" y2="86" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="30" y1="106" x2="134" y2="106" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="126" y="70" width="38" height="52" rx="9" fill="#fbbf24" {...ST} />
      <rect x="136" y="80" width="18" height="32" rx="4" fill="#fffbeb" {...ST_THIN} />

      {/* Right notched belt tongue sliding IN to fasten securely */}
      <g className="vv-box vv-anim-slide-left">
        <path
          d="M 148 83 L 268 83 L 282 96 L 268 109 L 148 109 Z"
          fill="#b45309"
          {...ST}
        />
        {[162, 182, 202, 222].map((hx) => (
          <circle key={hx} cx={hx} cy="96" r="3.2" fill="#1e2f47" />
        ))}
        <DirectionArrow x1={236} y1={52} x2={176} y2={52} color="#16a34a" width={3.6} head={9} />
      </g>
      {/* Buckle prong locking into hole */}
      <line x1="136" y1="96" x2="156" y2="96" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
      <FocalBadgeRing cx={150} cy={96} r={34} color="#16a34a" />
    </VocabSvgCanvas>
  ),

  fit: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />
      {/* Person head & neck cleanly seated inside collar */}
      <rect x="145" y="48" width="14" height="18" rx="4" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="152" cy="36" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 137 33 C 138 19 166 19 167 33 Q 152 26 137 33 Z" fill="#475569" {...ST_THIN} />
      <circle cx="147" cy="36" r="1.8" fill="#1e2f47" />
      <circle cx="157" cy="36" r="1.8" fill="#1e2f47" />
      <path d="M 148 42 Q 152 46 156 42" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Perfectly tailored teal top matching shoulder & waist contour */}
      <path
        d="M 110 58 L 80 78 L 88 102 L 108 90 L 112 152 L 192 152 L 196 90 L 216 102 L 224 78 L 194 58 L 166 58 Q 152 70 138 58 Z"
        fill="#0d9488"
        {...ST}
      />
      <path d="M 138 58 Q 152 71 166 58" fill="none" stroke="#99f6e4" strokeWidth="2.4" strokeLinecap="round" />
      {/* Snug yellow tailor's measuring tape wrapping the waist */}
      <path
        d="M 108 118 Q 152 128 196 118 L 196 130 Q 152 140 108 130 Z"
        fill="#fde047"
        {...ST}
      />
      {[120, 132, 144, 156, 168, 180].map((tx) => (
        <line key={tx} x1={tx} y1="121" x2={tx} y2="127" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Exact-fit alignment guide brackets at shoulders */}
      <DirectionArrow x1={54} y1={72} x2={76} y2={76} color="#16a34a" width={2.8} head={7} />
      <DirectionArrow x1={250} y1={72} x2={228} y2={76} color="#16a34a" width={2.8} head={7} />

      {/* Green exact-fit check badge */}
      <circle cx="236" cy="134" r="18" fill="#16a34a" {...ST} />
      <path d="M 228 134 L 234 140 L 245 128" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={258} cy={112} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'get changed': () => (
    <VocabSvgCanvas bg="#f7f5ff">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />
      {/* Dressing room / changing booth curtain rod & purple drape in center */}
      <line x1="28" y1="26" x2="276" y2="26" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M 122 26 L 166 26 L 160 162 Q 142 168 126 162 Z"
        fill="#8b5cf6"
        {...ST}
      />
      <line x1="136" y1="28" x2="138" y2="162" stroke="#6d28d9" strokeWidth="1.8" />
      <line x1="150" y1="28" x2="148" y2="162" stroke="#c4b5fd" strokeWidth="1.8" />

      {/* Left of curtain: discarded sporty clothes on wall hook */}
      <circle cx="68" cy="48" r="3.5" fill="#1e2f47" />
      <path d="M 52 54 L 84 54 L 88 98 L 48 98 Z" fill="#94a3b8" {...ST_THIN} />
      <path d="M 50 102 L 86 102 L 88 128 L 70 128 L 68 114 L 66 128 L 48 128 Z" fill="#cbd5e1" {...ST_THIN} />

      {/* Transition arrow across changing curtain */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={96} y1={94} x2={182} y2={94} color="#f59e0b" width={3.6} head={9} />
      </g>

      {/* Right of curtain: person stepping out freshly dressed */}
      <circle cx="222" cy="52" r="14" fill="#fbd3b4" {...ST} />
      <path
        d="M 198 70 L 184 94 L 194 98 L 202 82 L 202 120 L 242 120 L 242 82 L 250 98 L 260 94 L 246 70 Z"
        fill="#2563eb"
        {...ST}
      />
      <path d="M 204 120 L 240 120 L 242 162 L 226 162 L 222 138 L 218 162 L 202 162 Z" fill="#1e293b" {...ST} />
    </VocabSvgCanvas>
  ),

  'put on (clothes)': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={172} rx={68} ry={8} />
      {/* Person's lower torso in rounded undershirt + friendly head emerging through sweater collar */}
      <path d="M 116 112 C 116 100 188 100 188 112 L 190 166 L 114 166 Z" fill="#e2e8f0" {...ST} />
      <rect x="145" y="54" width="14" height="14" rx="4" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="152" cy="40" r="16" fill="#fbd3b4" {...ST} />
      <path d="M 136 36 C 138 20 166 20 168 36 Q 152 28 136 36 Z" fill="#78350f" {...ST_THIN} />
      <circle cx="146" cy="40" r="1.9" fill="#1e2f47" />
      <circle cx="158" cy="40" r="1.9" fill="#1e2f47" />
      <path d="M 148 46 Q 152 50 156 46" fill="none" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />

      {/* Bright coral-orange sweater sliding DOWN onto body */}
      <g className="vv-box vv-anim-slide-down">
        <path
          d="M 108 72 L 74 50 L 84 36 L 118 60 L 186 60 L 220 36 L 230 50 L 196 72 L 194 134 L 110 134 Z"
          fill="#f97316"
          {...ST}
        />
        <ellipse cx="152" cy="61" rx="20" ry="6.5" fill="#ea580c" {...ST_THIN} />
        {/* Hands emerging through sleeves */}
        <circle cx="77" cy="41" r="6.5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="227" cy="41" r="6.5" fill="#fbd3b4" {...ST_THIN} />

        {/* Downward "putting on" action arrows */}
        <DirectionArrow x1={54} y1={72} x2={54} y2={126} color="#285bcc" width={3.6} head={9} />
        <DirectionArrow x1={250} y1={72} x2={250} y2={126} color="#285bcc" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'suit (someone)': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={104} cy={170} rx={50} ry={7} />
      <GroundShadow cx={218} cy={170} rx={44} ry={7} />

      {/* Full-length arched vanity mirror on right */}
      <rect x="180" y="24" width="76" height="142" rx="38" fill="#cbd5e1" {...ST} />
      <rect x="187" y="31" width="62" height="128" rx="31" fill="#e0f2fe" {...ST_THIN} />
      <line x1="198" y1="58" x2="222" y2="38" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
      <line x1="202" y1="72" x2="232" y2="48" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      {/* Reflected flattering silhouette inside mirror */}
      <path d="M 206 72 C 206 58 230 58 230 72 Z" fill="#78350f" opacity="0.6" />
      <circle cx="218" cy="74" r="11" fill="#fbd3b4" opacity="0.82" />
      <path d="M 198 90 L 238 90 L 242 142 L 194 142 Z" fill="#ec4899" opacity="0.78" />
      <polygon points="210,90 226,90 218,108" fill="#fef08a" opacity="0.85" />

      {/* Smiling person wearing stylish rose blazer + V-neck gold blouse & connected hands */}
      <rect x="96" y="70" width="12" height="14" rx="4" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="102" cy="56" r="16" fill="#fbd3b4" {...ST} />
      <path d="M 86 52 C 86 35 118 35 118 52 Q 102 44 86 52 Z" fill="#78350f" {...ST_THIN} />
      <circle cx="96" cy="56" r="1.9" fill="#1e2f47" />
      <circle cx="108" cy="56" r="1.9" fill="#1e2f47" />
      <path d="M 97 63 Q 102 68 107 63" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Hands emerging cleanly at ends of blazer sleeves */}
      <circle cx="62" cy="116" r="6" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="144" cy="111" r="6" fill="#fbd3b4" {...ST_THIN} />
      <path
        d="M 74 80 L 58 112 L 70 116 L 78 96 L 78 158 L 126 158 L 126 96 L 138 112 L 148 106 L 130 80 Z"
        fill="#ec4899"
        {...ST}
      />
      {/* Chic tailored V-neck lapel & gold blouse */}
      <polygon points="90,80 114,80 102,110" fill="#fde047" {...ST_THIN} />
      <path d="M 88 80 L 95 104 L 102 110 M 116 80 L 109 104 L 102 110" fill="none" stroke="#be185d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Appreciative heart & flattering sparkles */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 154 76 C 142 66 144 52 151 52 C 154 52 154 56 154 58 C 154 56 154 52 157 52 C 164 52 166 66 154 76 Z"
          fill="#f43f5e"
          {...ST_THIN}
        />
      </g>
      <StarFourPoint cx={54} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={154} cy={32} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={268} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'take off': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={172} rx={68} ry={8} />
      {/* Person staying stationary below in clean white undershirt, raising arms to pull sweater off */}
      <path d="M 122 118 L 104 86 M 182 118 L 200 86" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
      <path d="M 122 118 L 104 86 M 182 118 L 200 86" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 116 116 C 116 106 188 106 188 116 L 190 166 L 114 166 Z" fill="#ffffff" {...ST} />
      <rect x="145" y="102" width="14" height="12" rx="4" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="152" cy="92" r="15" fill="#fbd3b4" {...ST} />
      <circle cx="147" cy="93" r="1.8" fill="#1e2f47" />
      <circle cx="157" cy="93" r="1.8" fill="#1e2f47" />
      <path d="M 148 99 Q 152 103 156 99" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Blue pullover sweater lifting UP and OFF over head */}
      <g className="vv-box vv-anim-slide-up">
        <path
          d="M 110 48 L 80 32 L 88 20 L 118 38 L 186 38 L 216 20 L 224 32 L 194 48 L 192 86 Q 152 78 112 86 Z"
          fill="#3b82f6"
          {...ST}
        />
        {/* Upward "taking off" action arrows */}
        <DirectionArrow x1={54} y1={128} x2={54} y2={66} color="#ef4444" width={3.6} head={9} />
        <DirectionArrow x1={250} y1={128} x2={250} y2={66} color="#ef4444" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  undo: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shirt front placket separating as buttons are UNDONE */}
      <path d="M 44 22 L 122 22 L 146 112 L 146 172 L 44 172 Z" fill="#bfdbfe" {...ST} />
      <path d="M 260 22 L 182 22 L 154 112 L 154 172 L 260 172 Z" fill="#dbeafe" {...ST} />
      {/* Open V-gap showing undershirt beneath */}
      <polygon points="122,22 182,22 150,114" fill="#f8fafc" {...ST_THIN} />

      {/* Buttonholes on left placket */}
      <rect x="116" y="48" width="12" height="4" rx="2" fill="#1e2f47" />
      <rect x="126" y="82" width="12" height="4" rx="2" fill="#1e2f47" />
      {/* Bottom button still fastened */}
      <circle cx="150" cy="142" r="8" fill="#f59e0b" {...ST} />

      {/* Middle button popping OUT of buttonhole + outward arrows */}
      <circle cx="180" cy="50" r="8" fill="#f59e0b" {...ST} />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="168" cy="84" r="9.5" fill="#fb923c" {...ST} />
        <circle cx="166" cy="82" r="1.4" fill="#1e2f47" />
        <circle cx="170" cy="86" r="1.4" fill="#1e2f47" />
        <DirectionArrow x1={182} y1={84} x2={228} y2={84} color="#ef4444" width={3.4} head={8} />
      </g>
      <DirectionArrow x1={108} y1={84} x2={68} y2={84} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  unfasten: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={92} cy={154} rx={52} ry={6} />
      <GroundShadow cx={216} cy={154} rx={52} ry={6} />

      {/* Left buckle socket pulling apart to the left */}
      <g className="vv-box vv-anim-slide-left">
        <rect x="24" y="80" width="76" height="32" rx="6" fill="#1e3a8a" {...ST} />
        <rect x="96" y="70" width="40" height="52" rx="8" fill="#334155" {...ST} />
        <rect x="122" y="82" width="14" height="28" rx="2" fill="#fef2f2" {...ST_THIN} />
        <DirectionArrow x1={116} y1={48} x2={58} y2={48} color="#ef4444" width={3.6} head={9} />
      </g>

      {/* Right prong clasp releasing & pulling apart to the right */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="204" y="80" width="76" height="32" rx="6" fill="#1e3a8a" {...ST} />
        <path
          d="M 206 74 L 182 74 L 182 82 L 162 82 L 162 90 L 182 90 L 182 102 L 162 102 L 162 110 L 182 110 L 182 118 L 206 118 Z"
          fill="#fbbf24"
          {...ST}
        />
        <DirectionArrow x1={188} y1={48} x2={246} y2={48} color="#ef4444" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
