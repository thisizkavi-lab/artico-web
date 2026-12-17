import React from 'react'
import Vegetables30Context, {vegetables30IllustratedTerms} from './Vegetables30Context'
import {
  GroundShadow,
  ST,
  ST_THIN,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 30: Vegetables (25 terms)
   100% bespoke botanical geometry, layered shading, crisp #1e2f47 strokes.
   Zero <text> nodes (blind English recall safe).
   ========================================================================== */

function ArtichokeScale({ cx, cy, w, h, fill = '#5b9268', tip = '#8b5cf6', highlight = true }) {
  const hw = w / 2
  const d = `M ${cx - hw} ${cy + h * 0.42} Q ${cx - hw * 1.06} ${cy - h * 0.14} ${cx} ${cy - h * 0.58} Q ${cx + hw * 1.06} ${cy - h * 0.14} ${cx + hw} ${cy + h * 0.42} Q ${cx} ${cy + h * 0.56} ${cx - hw} ${cy + h * 0.42} Z`
  const tipD = `M ${cx - hw * 0.44} ${cy - h * 0.25} Q ${cx} ${cy - h * 0.58} ${cx + hw * 0.44} ${cy - h * 0.25} Q ${cx} ${cy - h * 0.14} ${cx - hw * 0.44} ${cy - h * 0.25} Z`
  return (
    <g>
      <path d={d} fill={fill} {...ST} strokeWidth="2.1" />
      <path d={tipD} fill={tip} opacity="0.45" />
      {highlight && (
        <path
          d={`M ${cx - hw * 0.55} ${cy + h * 0.18} Q ${cx - hw * 0.58} ${cy - h * 0.12} ${cx - 2} ${cy - h * 0.42}`}
          stroke="#bbf7d0"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.6"
        />
      )}
    </g>
  )
}

function ArtichokesIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f3f8f4">
      <defs>
        <linearGradient id={`${uid}-stem`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="55%" stopColor="#4d7c57" />
          <stop offset="100%" stopColor="#36593e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={165} rx={84} ry={9} />

      {/* Left-back companion artichoke tilted */}
      <g transform="translate(104 114) rotate(-20) scale(0.76) translate(-168 -102)">
        <path d="M 161 134 L 159 164 Q 168 168 177 164 L 175 134 Z" fill={`url(#${uid}-stem)`} {...ST} />
        <ArtichokeScale cx={168} cy={54} w={26} h={34} fill="#65a36f" tip="#9333ea" highlight={false} />
        <ArtichokeScale cx={150} cy={72} w={28} h={36} fill="#52855e" tip="#7e22ce" highlight={false} />
        <ArtichokeScale cx={186} cy={72} w={28} h={36} fill="#52855e" tip="#7e22ce" highlight={false} />
        <ArtichokeScale cx={168} cy={76} w={30} h={38} fill="#65a36f" tip="#9333ea" />
        <ArtichokeScale cx={138} cy={96} w={28} h={36} fill="#3f6b4a" tip="#6b21a8" highlight={false} />
        <ArtichokeScale cx={198} cy={96} w={28} h={36} fill="#3f6b4a" tip="#6b21a8" highlight={false} />
        <ArtichokeScale cx={154} cy={100} w={30} h={38} fill="#4d7c57" tip="#7e22ce" highlight={false} />
        <ArtichokeScale cx={182} cy={100} w={30} h={38} fill="#4d7c57" tip="#7e22ce" highlight={false} />
        <ArtichokeScale cx={168} cy={104} w={32} h={38} fill="#5b9268" tip="#7e22ce" />
        <path d="M 136 122 Q 168 144 200 122 Q 186 140 168 140 Q 150 140 136 122 Z" fill="#3f6b4a" {...ST} />
      </g>

      {/* Main upright foreground globe artichoke */}
      <g>
        {/* Basal stem leaf arching right */}
        <path
          d="M 173 150 Q 204 148 224 128 Q 204 126 194 134 Q 202 122 212 114 Q 190 118 173 142 Z"
          fill="#4d7c57"
          {...ST}
        />
        {/* Ribbed stalk */}
        <path d="M 159 132 L 157 162 Q 168 166 179 162 L 177 132 Z" fill={`url(#${uid}-stem)`} {...ST} />
        <line x1="165" y1="136" x2="164" y2="161" stroke="#36593e" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="171" y1="136" x2="172" y2="161" stroke="#bbf7d0" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />

        {/* Crown apex bud */}
        <ArtichokeScale cx={168} cy={46} w={26} h={34} fill="#74b37e" tip="#9333ea" />

        {/* Tier 1: upper inner bracts */}
        <ArtichokeScale cx={150} cy={62} w={28} h={36} fill="#5b9268" tip="#9333ea" />
        <ArtichokeScale cx={186} cy={62} w={28} h={36} fill="#5b9268" tip="#9333ea" />
        <ArtichokeScale cx={168} cy={66} w={31} h={38} fill="#6ea878" tip="#a855f7" />

        {/* Tier 2: middle widest bracts */}
        <ArtichokeScale cx={134} cy={84} w={28} h={38} fill="#467350" tip="#7e22ce" highlight={false} />
        <ArtichokeScale cx={202} cy={84} w={28} h={38} fill="#467350" tip="#7e22ce" highlight={false} />
        <ArtichokeScale cx={151} cy={88} w={31} h={40} fill="#588e64" tip="#9333ea" />
        <ArtichokeScale cx={185} cy={88} w={31} h={40} fill="#588e64" tip="#9333ea" />
        <ArtichokeScale cx={168} cy={92} w={33} h={40} fill="#67a172" tip="#9333ea" />

        {/* Tier 3: lower cupping bracts */}
        <ArtichokeScale cx={139} cy={111} w={29} h={34} fill="#3f6b4a" tip="#6b21a8" highlight={false} />
        <ArtichokeScale cx={197} cy={111} w={29} h={34} fill="#3f6b4a" tip="#6b21a8" highlight={false} />
        <ArtichokeScale cx={156} cy={115} w={31} h={34} fill="#4d7c57" tip="#7e22ce" />
        <ArtichokeScale cx={180} cy={115} w={31} h={34} fill="#4d7c57" tip="#7e22ce" />
        <ArtichokeScale cx={168} cy={118} w={31} h={32} fill="#5b9268" tip="#7e22ce" />

        {/* Receptacle base collar */}
        <path
          d="M 142 128 Q 168 144 194 128 Q 184 139 168 139 Q 152 139 142 128 Z"
          fill="#3f6b4a"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  )
}

function AsparagusSpear({ x, yTop, yBot = 158, w = 12, stalkGrad }) {
  const hw = w / 2
  const tipH = 26
  const yNeck = yTop + tipH
  return (
    <g>
      {/* Cylindrical stalk */}
      <path
        d={`M ${x - hw} ${yNeck} L ${x - hw - 0.8} ${yBot} Q ${x} ${yBot + 4} ${x + hw + 0.8} ${yBot} L ${x + hw} ${yNeck} Z`}
        fill={stalkGrad}
        {...ST}
        strokeWidth="2.1"
      />
      {/* Pale cut base rim */}
      <ellipse cx={x} cy={yBot} rx={hw + 0.6} ry="3" fill="#dcfce7" {...ST_THIN} />
      {/* Stalk highlight */}
      <line
        x1={x - hw * 0.42}
        y1={yNeck + 6}
        x2={x - hw * 0.45}
        y2={yBot - 6}
        stroke="#bbf7d0"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Lateral triangular stem scales */}
      {[0.25, 0.52, 0.78].map((t, idx) => {
        const sy = yNeck + (yBot - yNeck) * t
        const dir = idx % 2 === 0 ? -1 : 1
        return (
          <path
            key={idx}
            d={`M ${x + dir * (hw - 1)} ${sy + 4} L ${x + dir * (hw + 2.5)} ${sy - 5} L ${x + dir * 0.5} ${sy + 1} Z`}
            fill="#15803d"
            stroke="#1e2f47"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )
      })}
      {/* Conical tightly-scaled spear tip */}
      <path
        d={`M ${x - hw - 1} ${yNeck + 2} Q ${x - hw * 1.15} ${yTop + tipH * 0.45} ${x} ${yTop} Q ${x + hw * 1.15} ${yTop + tipH * 0.45} ${x + hw + 1} ${yNeck + 2} Q ${x} ${yNeck + 6} ${x - hw - 1} ${yNeck + 2} Z`}
        fill="#15803d"
        {...ST}
        strokeWidth="2.1"
      />
      {/* Purple-tinged overlapping bud chevrons on spear tip */}
      <path
        d={`M ${x - hw * 0.65} ${yTop + 11} L ${x} ${yTop + 3} L ${x + hw * 0.65} ${yTop + 11}`}
        fill="#581c87"
        opacity="0.4"
      />
      <path
        d={`M ${x - hw * 0.85} ${yTop + 16} L ${x} ${yTop + 9} L ${x + hw * 0.85} ${yTop + 16}`}
        stroke="#1e2f47"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${x - hw * 0.95} ${yTop + 23} L ${x - 1} ${yTop + 16} L ${x + hw * 0.95} ${yTop + 23}`}
        stroke="#1e2f47"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function AsparagusIllustration(uid) {
  const grad = `url(#${uid}-stalk)`
  return (
    <VocabSvgCanvas bg="#f3f9f5">
      <defs>
        <linearGradient id={`${uid}-stalk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={164} rx={72} ry={9} />

      <g transform="rotate(-7 152 96)">
        {/* Back two spears */}
        <AsparagusSpear x={122} yTop={36} yBot={154} w={11.5} stalkGrad={grad} />
        <AsparagusSpear x={182} yTop={38} yBot={154} w={11.5} stalkGrad={grad} />
        {/* Mid two spears */}
        <AsparagusSpear x={137} yTop={26} yBot={157} w={12} stalkGrad={grad} />
        <AsparagusSpear x={167} yTop={28} yBot={157} w={12} stalkGrad={grad} />
        {/* Center tall foreground spear */}
        <AsparagusSpear x={152} yTop={20} yBot={159} w={12.5} stalkGrad={grad} />

        {/* Rustic natural twine band & bow */}
        <rect x="113" y="112" width="78" height="6.5" rx="3.2" fill="#d97706" {...ST} strokeWidth="2" />
        <rect x="113" y="118.5" width="78" height="6.5" rx="3.2" fill="#b45309" {...ST} strokeWidth="2" />
        <line x1="118" y1="114.5" x2="186" y2="114.5" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
        {/* Twine bow loops */}
        <path
          d="M 152 118 C 136 106 128 122 146 123 Z"
          fill="#f59e0b"
          {...ST}
          strokeWidth="2"
        />
        <path
          d="M 152 118 C 168 106 176 122 158 123 Z"
          fill="#f59e0b"
          {...ST}
          strokeWidth="2"
        />
        <path d="M 150 121 Q 143 134 138 140" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 154 121 Q 161 134 166 139" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="152" cy="119" r="4" fill="#fbbf24" {...ST} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  )
}

function BroccoliIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f2f9f4">
      <defs>
        <linearGradient id={`${uid}-trunk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#bbf7d0" />
          <stop offset="55%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={164} rx={86} ry={9} />

      {/* Main broccoli head */}
      <g>
        {/* Back dark forest crown puffs */}
        <circle cx="96" cy="78" r="24" fill="#14532d" {...ST} />
        <circle cx="190" cy="80" r="23" fill="#14532d" {...ST} />
        <circle cx="122" cy="52" r="27" fill="#14532d" {...ST} />
        <circle cx="164" cy="52" r="27" fill="#14532d" {...ST} />

        {/* Branching sturdy broccoli stalk */}
        <path
          d="M 129 158 L 127 118 L 102 88 L 114 80 L 135 104 L 142 78 L 154 78 L 156 105 L 176 82 L 187 90 L 161 119 L 159 158 Q 144 163 129 158 Z"
          fill={`url(#${uid}-trunk)`}
          {...ST}
        />
        {/* Stalk ribs & small side leaf scar */}
        <path d="M 137 114 L 136 154" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 149 112 L 150 154" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        <path d="M 127 132 Q 117 128 114 134 Q 121 139 128 138" fill="#4ade80" {...ST_THIN} />

        {/* Sculpted lush emerald floret crown */}
        <path
          d="M 80 86 C 72 68 88 50 106 54 C 110 34 134 26 148 36 C 164 26 188 36 188 56 C 206 54 216 74 202 90 C 206 104 188 112 174 104 C 164 112 148 108 143 100 C 136 108 118 112 110 102 C 94 110 76 100 80 86 Z"
          fill="#15803d"
          {...ST}
        />

        {/* Foreground lighter floret clusters */}
        <path
          d="M 92 84 C 90 70 106 62 118 70 C 124 58 144 58 148 72 C 156 60 176 64 176 78 C 188 76 196 90 184 98 C 172 104 158 98 154 92 C 146 100 130 100 124 92 C 112 100 94 96 92 84 Z"
          fill="#16a34a"
          stroke="#14532d"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Crisp C-cleft curves & highlight arcs */}
        <path d="M 112 52 A 14 14 0 0 1 136 44" stroke="#4ade80" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        <path d="M 154 44 A 15 15 0 0 1 178 54" stroke="#4ade80" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        <path d="M 90 74 A 12 12 0 0 1 104 64" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        <path d="M 120 74 Q 134 64 146 74" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M 152 78 Q 166 68 178 80" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />

        {/* Granular broccoli bud stipples */}
        {[
          [104, 78], [112, 84], [128, 52], [136, 58], [144, 48],
          [160, 56], [168, 50], [134, 82], [142, 86], [162, 86],
          [172, 82], [186, 74], [192, 84], [96, 90], [120, 62],
        ].map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r="1.9" fill={i % 2 === 0 ? '#86efac' : '#14532d'} opacity="0.78" />
        ))}
      </g>

      {/* Detached small broccoli floret on the right */}
      <g transform="translate(218 136) rotate(22)">
        <path d="M -6 6 L -5 22 Q 0 25 5 22 L 6 6 Z" fill="#86efac" {...ST} strokeWidth="2" />
        <path
          d="M -20 4 C -24 -8 -12 -16 -4 -11 C 2 -19 16 -15 16 -4 C 24 -2 24 10 12 12 C 4 15 -4 14 -12 12 C -20 12 -22 8 -20 4 Z"
          fill="#16a34a"
          {...ST}
          strokeWidth="2"
        />
        <circle cx="-6" cy="-4" r="1.7" fill="#86efac" />
        <circle cx="5" cy="-5" r="1.7" fill="#14532d" />
        <circle cx="8" cy="3" r="1.7" fill="#86efac" />
      </g>
    </VocabSvgCanvas>
  )
}

function CabbageIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f3faf5">
      <defs>
        <radialGradient id={`${uid}-head`} cx="42%" cy="35%" r="62%">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="52%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#22c55e" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={162} rx={86} ry={10} />

      {/* Outer broad wrapper leaf left */}
      <path
        d="M 122 146 C 84 148 64 122 68 92 C 70 72 86 56 108 58 C 98 84 104 120 122 146 Z"
        fill="#22c55e"
        {...ST}
      />
      <path d="M 110 136 Q 84 116 80 86" stroke="#bbf7d0" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 92 114 L 78 108 M 86 98 L 75 92" stroke="#bbf7d0" strokeWidth="1.6" strokeLinecap="round" />

      {/* Outer broad wrapper leaf right */}
      <path
        d="M 182 146 C 220 148 240 122 236 92 C 234 72 218 56 196 58 C 206 84 200 120 182 146 Z"
        fill="#16a34a"
        {...ST}
      />
      <path d="M 194 136 Q 220 116 224 86" stroke="#86efac" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 212 114 L 226 108 M 218 98 L 229 92" stroke="#86efac" strokeWidth="1.6" strokeLinecap="round" />

      {/* Dense spherical inner cabbage head */}
      <ellipse cx="152" cy="96" rx="55" ry="51" fill={`url(#${uid}-head)`} {...ST} />

      {/* Tightly wrapped overlapping leaf seams & creamy midribs */}
      <path
        d="M 152 147 C 134 120 128 76 164 46"
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M 152 147 C 174 118 178 80 140 47"
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M 104 118 C 126 96 162 94 202 114"
        stroke="#15803d"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Creamy prominent cabbage leaf ribs fanning from core */}
      <path d="M 152 146 Q 142 112 148 72" stroke="#f0fdf4" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 146 112 Q 126 98 116 82" stroke="#f0fdf4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 147 94 Q 132 80 126 66" stroke="#f0fdf4" strokeWidth="2" strokeLinecap="round" />
      <path d="M 154 122 Q 174 106 186 86" stroke="#f0fdf4" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 168 104 Q 182 98 192 94" stroke="#f0fdf4" strokeWidth="1.8" strokeLinecap="round" />

      {/* Foreground basal cradling leaf & core stem */}
      <path
        d="M 98 122 Q 124 142 152 138 Q 180 142 206 122 Q 194 152 152 153 Q 110 152 98 122 Z"
        fill="#4ade80"
        {...ST}
      />
      <path d="M 143 151 L 145 158 Q 152 161 159 158 L 161 151 Z" fill="#ecfccb" {...ST} strokeWidth="2" />
    </VocabSvgCanvas>
  )
}

function CauliflowerIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f8faf5">
      <defs>
        <radialGradient id={`${uid}-curd`} cx="45%" cy="35%" r="62%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fde68a" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={163} rx={88} ry={9} />

      {/* Back green jacket leaves cupping upward */}
      <path d="M 96 102 Q 72 68 92 40 Q 116 48 124 74 Z" fill="#15803d" {...ST} />
      <path d="M 208 102 Q 232 68 212 40 Q 188 48 180 74 Z" fill="#15803d" {...ST} />
      <path d="M 126 56 Q 152 24 178 56 Z" fill="#166534" {...ST} />

      {/* Compact bumpy ivory-cream cauliflower curd dome */}
      <path
        d="M 92 104 C 82 86 94 64 112 64 C 116 44 138 36 152 44 C 166 36 188 44 192 64 C 210 64 222 86 212 104 C 214 122 194 136 176 132 C 164 140 140 140 128 132 C 110 136 90 122 92 104 Z"
        fill={`url(#${uid}-curd)`}
        {...ST}
      />

      {/* Internal bumpy curd floret clefts */}
      <path d="M 114 78 C 122 64 144 64 150 78 C 158 64 180 64 188 78" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 104 98 C 116 86 134 88 140 100 C 148 88 166 88 172 102 C 180 90 196 92 202 102" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 124 58 A 14 14 0 0 1 146 52" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 158 52 A 14 14 0 0 1 180 58" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />

      {/* Subtle cream curd texture dimples */}
      {[
        [118, 86], [126, 82], [146, 62], [154, 66], [172, 82],
        [180, 88], [134, 108], [152, 98], [160, 108], [108, 108], [192, 108],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill="#eab308" opacity="0.28" />
      ))}

      {/* Front ribbed green jacket leaves hugging the curd */}
      {/* Left front jacket leaf */}
      <path
        d="M 148 152 C 102 152 72 124 76 86 C 98 92 122 114 148 152 Z"
        fill="#22c55e"
        {...ST}
      />
      <path d="M 140 146 Q 106 124 84 94" stroke="#dcfce7" strokeWidth="3" strokeLinecap="round" />
      <path d="M 114 126 L 98 124 M 102 113 L 88 110" stroke="#dcfce7" strokeWidth="1.6" strokeLinecap="round" />

      {/* Right front jacket leaf */}
      <path
        d="M 156 152 C 202 152 232 124 228 86 C 206 92 182 114 156 152 Z"
        fill="#16a34a"
        {...ST}
      />
      <path d="M 164 146 Q 198 124 220 94" stroke="#bbf7d0" strokeWidth="3" strokeLinecap="round" />
      <path d="M 190 126 L 206 124 M 202 113 L 216 110" stroke="#bbf7d0" strokeWidth="1.6" strokeLinecap="round" />

      {/* Center bottom cupping leaf */}
      <path
        d="M 112 136 Q 152 112 192 136 Q 176 158 152 158 Q 128 158 112 136 Z"
        fill="#4ade80"
        {...ST}
      />
      <line x1="152" y1="126" x2="152" y2="156" stroke="#ecfccb" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  )
}

function SingleLeek({ gradId }) {
  return (
    <g>
      {/* Arching blue-green V-folded flag leaves at right/top */}
      <path
        d="M 146 84 Q 186 52 230 34 Q 212 58 164 96 Z"
        fill="#0f766e"
        {...ST}
        strokeWidth="2.1"
      />
      <path
        d="M 154 94 Q 204 72 246 68 Q 218 90 162 108 Z"
        fill="#115e59"
        {...ST}
        strokeWidth="2.1"
      />
      <path
        d="M 142 88 Q 184 44 214 22 Q 202 52 158 98 Z"
        fill="#15803d"
        {...ST}
        strokeWidth="2.1"
      />
      <path
        d="M 150 92 Q 198 58 242 48 Q 214 74 160 106 Z"
        fill="#16a34a"
        {...ST}
        strokeWidth="2.1"
      />

      {/* Cylindrical white-to-lime leek shank */}
      <path
        d="M 76 134 L 146 84 Q 156 92 162 106 L 90 154 Q 80 148 76 134 Z"
        fill={`url(#${gradId})`}
        {...ST}
      />

      {/* Overlapping V-sheath collar lines in transition zone */}
      <path d="M 122 101 L 136 108 L 135 123" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 136 91 L 150 98 L 149 114" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Fine longitudinal striations on white shank */}
      <line x1="86" y1="136" x2="124" y2="109" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="92" y1="145" x2="130" y2="118" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />

      {/* Root plate & wispy rootlets at bottom-left */}
      <ellipse cx="82" cy="144" rx="4.5" ry="12" transform="rotate(-35 82 144)" fill="#e7e5e4" {...ST_THIN} />
      <g stroke="#78716c" strokeWidth="1.6" strokeLinecap="round">
        <path d="M 76 139 Q 64 142 58 148" />
        <path d="M 79 144 Q 66 150 60 157" />
        <path d="M 82 149 Q 72 157 66 164" />
        <path d="M 86 152 Q 79 160 76 166" />
      </g>
    </g>
  )
}

function LeeksIllustration(uid) {
  const gradId = `${uid}-shank`
  return (
    <VocabSvgCanvas bg="#f4f9f7">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="52%" stopColor="#f8fafc" />
          <stop offset="78%" stopColor="#bef264" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={150} cy={164} rx={94} ry={9} />

      {/* Companion leek angled slightly steeper behind */}
      <g transform="translate(-12 -2) rotate(-9 152 96) scale(0.9)">
        <SingleLeek gradId={gradId} />
      </g>

      {/* Prominent foreground leek */}
      <g transform="translate(6 3)">
        <SingleLeek gradId={gradId} />
      </g>
    </VocabSvgCanvas>
  )
}

function LettuceIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f5fbf2">
      <defs>
        <radialGradient id={`${uid}-heart`} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#f7fee7" />
          <stop offset="58%" stopColor="#bef264" />
          <stop offset="100%" stopColor="#65a30d" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={162} rx={88} ry={9} />

      {/* Outer frilly emerald salad leaves (deeply scalloped margins) */}
      <path
        d="M 152 150 C 112 154 78 136 68 110 Q 60 96 74 86 Q 64 70 82 62 Q 82 44 102 46 Q 112 30 132 38 Q 152 24 172 38 Q 192 30 202 46 Q 222 44 222 62 Q 240 70 230 86 Q 244 96 236 110 C 226 136 192 154 152 150 Z"
        fill="#22c55e"
        {...ST}
      />

      {/* Mid-tier ruffled spring-green & chartreuse leaves */}
      <path
        d="M 148 148 C 110 140 84 118 86 94 Q 80 80 96 74 Q 94 56 114 60 Q 124 46 142 56 Q 148 96 148 148 Z"
        fill="#4ade80"
        {...ST}
        strokeWidth="2"
      />
      <path
        d="M 156 148 C 194 140 220 118 218 94 Q 224 80 208 74 Q 210 56 190 60 Q 180 46 162 56 Q 156 96 156 148 Z"
        fill="#4ade80"
        {...ST}
        strokeWidth="2"
      />

      {/* Upright ruffled inner butterhead-leaf heart */}
      <path
        d="M 152 148 C 122 142 104 116 110 92 Q 106 76 122 72 Q 126 54 144 62 Q 152 48 160 62 Q 178 54 182 72 Q 198 76 194 92 C 200 116 182 142 152 148 Z"
        fill={`url(#${uid}-heart)`}
        {...ST}
      />

      {/* Crisp translucent white branching ribs */}
      <path d="M 144 144 Q 116 118 102 84" stroke="#f7fee7" strokeWidth="3" strokeLinecap="round" />
      <path d="M 160 144 Q 188 118 202 84" stroke="#f7fee7" strokeWidth="3" strokeLinecap="round" />
      <path d="M 152 146 L 152 72" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <path d="M 152 114 L 132 94 M 152 100 L 172 84 M 152 88 L 138 74" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />

      {/* Front curled frilly leaf apron & white stem base */}
      <path
        d="M 106 128 Q 118 116 132 124 Q 152 110 172 124 Q 186 116 198 128 Q 190 150 152 152 Q 114 150 106 128 Z"
        fill="#a3e635"
        {...ST}
        strokeWidth="2"
      />
      <path d="M 143 149 L 145 158 Q 152 161 159 158 L 161 149 Z" fill="#ffffff" {...ST} strokeWidth="2" />

      {/* Fresh salad water droplets */}
      <circle cx="96" cy="98" r="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
      <circle cx="94.8" cy="96.8" r="1.3" fill="#ffffff" />
      <circle cx="182" cy="78" r="3.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
      <circle cx="181" cy="77" r="1.2" fill="#ffffff" />
    </VocabSvgCanvas>
  )
}

function SpinachLeaf({ fill = '#15803d', vein = '#86efac' }) {
  // Smooth glossy spade-ovate spinach blade + slender stem from (0, 44) up to blade tip (0, -48)
  return (
    <g>
      {/* Petiole stem */}
      <path d="M -2.5 18 L -2 54 L 2 54 L 2.5 18 Z" fill="#4ade80" {...ST_THIN} />
      {/* Smooth spade/ovate blade with gently flared basal auricles */}
      <path
        d="M 0 -48 C 22 -42 36 -16 32 8 C 30 22 16 28 6 20 L 0 15 L -6 20 C -16 28 -30 22 -32 8 C -36 -16 -22 -42 0 -48 Z"
        fill={fill}
        {...ST}
        strokeWidth="2.2"
      />
      {/* Glossy highlight */}
      <path
        d="M -18 -20 C -16 -32 -8 -39 -2 -41"
        stroke="#bbf7d0"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Pinnate leaf veins */}
      <path d="M 0 18 L 0 -38" stroke={vein} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 0 4 Q -14 -2 -20 -12" stroke={vein} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 0 -2 Q 14 -8 20 -18" stroke={vein} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 0 -14 Q -12 -20 -16 -28" stroke={vein} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 0 -18 Q 11 -24 15 -31" stroke={vein} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  )
}

function SpinachIllustration() {
  return (
    <VocabSvgCanvas bg="#f2f8f4">
      <GroundShadow cx={154} cy={163} rx={88} ry={9} />

      {/* Gathered bunch of 3 glossy dark-green spinach leaves */}
      <g transform="translate(114 96) rotate(-26) scale(0.92)">
        <SpinachLeaf fill="#14532d" vein="#4ade80" />
      </g>
      <g transform="translate(164 98) rotate(14) scale(0.94)">
        <SpinachLeaf fill="#166534" vein="#86efac" />
      </g>
      <g transform="translate(140 86) rotate(-4)">
        <SpinachLeaf fill="#15803d" vein="#bbf7d0" />
      </g>

      {/* Characteristic rosy-pink spinach root crown where petioles meet */}
      <path
        d="M 132 138 L 154 143 L 146 157 Q 139 161 133 155 Z"
        fill="#fb7185"
        {...ST}
        strokeWidth="2"
      />
      <path d="M 136 156 Q 132 163 128 166 M 143 157 Q 144 164 147 166" stroke="#9f1239" strokeWidth="1.5" strokeLinecap="round" />

      {/* Single tender baby spinach leaf lying in front-right */}
      <g transform="translate(212 132) rotate(56) scale(0.66)">
        <SpinachLeaf fill="#16a34a" vein="#dcfce7" />
      </g>
    </VocabSvgCanvas>
  )
}

function CarrotIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#fffaf3">
      <defs>
        <linearGradient id={`${uid}-carrot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <GroundShadow cx={156} cy={162} rx={92} ry={9} />

      {/* Back companion carrot fanned alongside */}
      <g transform="translate(162 88) rotate(-65)">
        <path d="M 0 -46 Q -12 -64 -18 -78 M 0 -46 Q 2 -68 0 -82 M 0 -46 Q 12 -64 18 -76" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M -15 -42 C -16 -52 16 -52 15 -42 L 4 56 C 3 62 -3 62 -4 56 Z"
          fill="#ea580c"
          {...ST}
        />
        <line x1="-10" y1="-22" x2="-2" y2="-22" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="2" y1="2" x2="9" y2="2" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Main foreground carrot with lush feathery tops */}
      <g transform="translate(148 106) rotate(-52)">
        {/* Feathery fern-like carrot greens */}
        <g fill="#16a34a" {...ST} strokeWidth="2">
          <path d="M -3 -46 C -18 -62 -28 -76 -22 -90 C -12 -88 -6 -74 -2 -58 Z" />
          <path d="M 3 -46 C 18 -62 28 -76 22 -90 C 12 -88 6 -74 2 -58 Z" />
          <path d="M 0 -46 C -10 -70 -8 -94 0 -100 C 8 -94 10 -70 0 -46 Z" fill="#22c55e" />
        </g>

        {/* Tapered conical orange root */}
        <path
          d="M -19 -42 C -20 -55 20 -55 19 -42 L 4 68 C 2.5 75 -2.5 75 -4 68 Z"
          fill={`url(#${uid}-carrot)`}
          {...ST}
        />
        {/* Specular highlight strip */}
        <path d="M -11 -36 L -3 44" stroke="#fed7aa" strokeWidth="3.4" strokeLinecap="round" opacity="0.72" />
        {/* Root lenticel grooves */}
        <line x1="-16" y1="-24" x2="-4" y2="-24" stroke="#9a3412" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="3" y1="-10" x2="14" y2="-10" stroke="#9a3412" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="-12" y1="8" x2="-2" y2="8" stroke="#9a3412" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="1" y1="24" x2="9" y2="24" stroke="#9a3412" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="-7" y1="42" x2="1" y2="42" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Two crisp carrot coin slices in foreground-left */}
      <g>
        <ellipse cx="104" cy="144" rx="16" ry="12" fill="#ea580c" {...ST} />
        <ellipse cx="104" cy="142" rx="15" ry="10.5" fill="#f97316" {...ST_THIN} />
        <ellipse cx="104" cy="142" rx="7.5" ry="5" fill="#fde047" stroke="#ea580c" strokeWidth="1.4" />

        <ellipse cx="128" cy="151" rx="15" ry="11" fill="#ea580c" {...ST} />
        <ellipse cx="128" cy="149" rx="14" ry="9.5" fill="#fb923c" {...ST_THIN} />
        <ellipse cx="128" cy="149" rx="6.8" ry="4.5" fill="#fde047" stroke="#ea580c" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  )
}

function GarlicIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#faf8f5">
      <defs>
        <radialGradient id={`${uid}-bulb`} cx="42%" cy="45%" r="58%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </radialGradient>
      </defs>
      <GroundShadow cx={154} cy={162} rx={88} ry={9} />

      {/* Whole papery white garlic bulb */}
      <g>
        {/* Whiskery dry root tuft under base */}
        <g stroke="#a8a29e" strokeWidth="1.7" strokeLinecap="round">
          <path d="M 124 149 Q 118 158 112 161" />
          <path d="M 131 151 Q 128 160 125 163" />
          <path d="M 138 152 L 138 164" />
          <path d="M 145 151 Q 148 160 151 163" />
          <path d="M 152 149 Q 158 158 164 161" />
        </g>

        {/* Bulb outer lobed silhouette + tall dry papery neck */}
        <path
          d="M 132 32 L 144 32 L 146 66 C 154 78 192 84 192 118 C 192 142 170 152 138 152 C 106 152 84 142 84 118 C 84 84 122 78 130 66 Z"
          fill={`url(#${uid}-bulb)`}
          {...ST}
        />
        {/* Cut papery stem top */}
        <ellipse cx="138" cy="32" rx="6" ry="2.4" fill="#e7e5e4" {...ST_THIN} />

        {/* Lavender-purple papery vertical striation veins */}
        <path d="M 133 66 C 114 84 102 106 108 147" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <path d="M 143 66 C 162 84 174 106 168 147" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <path d="M 136 60 C 122 86 116 114 122 150" stroke="#94a3b8" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M 140 60 C 154 86 160 114 154 150" stroke="#94a3b8" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M 138 40 L 138 151" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Companion unpeeled pinkish-skinned garlic clove */}
      <path
        d="M 196 102 C 214 110 220 132 208 146 C 200 152 190 148 188 138 C 186 124 190 112 196 102 Z"
        fill="#f3e8ff"
        {...ST}
      />
      <path d="M 197 108 C 206 118 208 132 202 143" stroke="#c084fc" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />

      {/* Foreground peeled glossy creamy-ivory crescent garlic clove */}
      <path
        d="M 216 114 C 238 118 242 142 224 154 C 214 158 204 152 206 142 C 208 132 214 124 216 114 Z"
        fill="#fef9c3"
        {...ST}
      />
      <path d="M 222 124 Q 230 132 224 144" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="212" cy="151" rx="4.5" ry="2.2" transform="rotate(20 212 151)" fill="#d6d3d1" {...ST_THIN} />
    </VocabSvgCanvas>
  )
}

function OnionIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#fffaf2">
      <defs>
        <radialGradient id={`${uid}-onion`} cx="38%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="48%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
      </defs>
      <GroundShadow cx={156} cy={163} rx={94} ry={9} />

      {/* Whole golden-amber onion bulb on left */}
      <g>
        {/* Root whiskers */}
        <g stroke="#92400e" strokeWidth="1.7" strokeLinecap="round">
          <path d="M 110 150 Q 104 158 99 160" />
          <path d="M 117 152 L 115 162" />
          <path d="M 124 153 L 124 163" />
          <path d="M 131 152 L 133 162" />
          <path d="M 138 150 Q 144 158 149 160" />
        </g>

        {/* Golden-copper bulb tapering into twisted papery top chute */}
        <path
          d="M 124 28 C 129 36 127 46 132 56 C 154 68 174 84 174 110 C 174 138 152 152 124 152 C 96 152 74 138 74 110 C 74 84 94 68 116 56 C 120 46 118 36 124 28 Z"
          fill={`url(#${uid}-onion)`}
          {...ST}
        />

        {/* Meridian papery tunic lines */}
        <path d="M 121 56 C 98 76 90 112 106 150" stroke="#92400e" strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />
        <path d="M 124 54 L 124 152" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
        <path d="M 127 56 C 150 76 158 112 142 150" stroke="#92400e" strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />

        {/* Glossy curved highlight */}
        <path d="M 88 98 A 34 34 0 0 1 108 72" stroke="#fef3c7" strokeWidth="3.6" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* Halved cross-section onion showing unmistakable concentric rings */}
      <g transform="translate(198 124) rotate(-8)">
        {/* Golden papery outer skin cup */}
        <path
          d="M -44 0 A 44 37 0 0 0 44 0 L 42 -5 A 42 33 0 0 1 -42 -5 Z"
          fill="#d97706"
          {...ST}
        />
        {/* Crisp ivory cut face */}
        <ellipse cx="0" cy="-4" rx="43" ry="33" fill="#ffffff" {...ST} />
        {/* Nested concentric onion rings */}
        <ellipse cx="0" cy="-4" rx="35" ry="26.5" fill="none" stroke="#f59e0b" strokeWidth="1.8" opacity="0.65" />
        <ellipse cx="0" cy="-4" rx="26.5" ry="20" fill="none" stroke="#c084fc" strokeWidth="1.8" opacity="0.65" />
        <ellipse cx="0" cy="-4" rx="18" ry="13.5" fill="none" stroke="#eab308" strokeWidth="1.8" opacity="0.7" />
        <ellipse cx="0" cy="-4" rx="9.5" ry="7" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.6" />
        {/* Pale lime sprout center */}
        <ellipse cx="-2.5" cy="-4" rx="2.4" ry="1.8" fill="#a3e635" />
        <ellipse cx="2.5" cy="-4" rx="2.4" ry="1.8" fill="#a3e635" />
      </g>
    </VocabSvgCanvas>
  )
}

function PotatoIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#fbf8f3">
      <defs>
        <radialGradient id={`${uid}-spud`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f3d5a5" />
          <stop offset="58%" stopColor="#d4a373" />
          <stop offset="100%" stopColor="#9c6644" />
        </radialGradient>
      </defs>
      <GroundShadow cx={154} cy={160} rx={94} ry={10} />

      {/* Back tilted russet potato */}
      <g transform="translate(114 92) rotate(-22)">
        <path
          d="M -44 -4 C -46 -26 -22 -38 6 -36 C 32 -34 48 -18 46 6 C 44 28 20 38 -8 36 C -32 34 -42 18 -44 -4 Z"
          fill="#c68b59"
          {...ST}
        />
        <path d="M -22 -16 Q -18 -20 -14 -16" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="-18" cy="-13" r="1.4" fill="#78350f" />
        <path d="M 10 -8 Q 14 -12 18 -8" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14" cy="-5" r="1.4" fill="#78350f" />
      </g>

      {/* Main plump golden-russet potato */}
      <g transform="translate(178 114) rotate(8)">
        <path
          d="M -56 2 C -58 -24 -32 -38 2 -36 C 36 -34 58 -20 58 4 C 58 28 32 38 -2 38 C -36 38 -54 24 -56 2 Z"
          fill={`url(#${uid}-spud)`}
          {...ST}
        />
        {/* Soft highlight */}
        <path d="M -36 -16 Q -14 -26 14 -22" stroke="#fef3c7" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />
        {/* Characteristic dimpled potato eyes */}
        {[
          [-26, -4], [4, -12], [28, -2], [-10, 14], [20, 16],
        ].map(([ex, ey], i) => (
          <g key={i}>
            <path d={`M ${ex - 4} ${ey + 2} Q ${ex} ${ey + 5} ${ex + 4} ${ey + 2}`} stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx={ex} cy={ey} r="1.5" fill="#78350f" />
          </g>
        ))}
      </g>

      {/* Cut potato wedge in foreground-left showing creamy starchy interior */}
      <g transform="translate(106 136) rotate(14)">
        <path
          d="M -34 0 A 34 22 0 0 0 34 0 L 34 -6 L -34 -6 Z"
          fill="#b07d4f"
          {...ST}
        />
        <ellipse cx="0" cy="-6" rx="34" ry="20" fill="#fef9c3" {...ST} />
        <ellipse cx="0" cy="-6" rx="25" ry="13.5" fill="none" stroke="#fde047" strokeWidth="1.5" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  )
}

function SweetPotatoesIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#fdf6f8">
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#be185d" />
          <stop offset="55%" stopColor="#9d174d" />
          <stop offset="100%" stopColor="#701a3c" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={160} rx={96} ry={9} />

      {/* Whole spindle-shaped (fusiform) ruby-purple sweet potato */}
      <g transform="translate(136 94) rotate(-26)">
        <path
          d="M -78 4 C -58 -14 -28 -28 4 -26 C 36 -24 62 -10 78 0 C 62 14 34 28 -2 28 C -36 28 -60 16 -78 4 Z"
          fill={`url(#${uid}-skin)`}
          {...ST}
        />
        {/* Pointed root tail tips */}
        <path d="M -78 4 L -85 5 M 78 0 L 85 -1" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        {/* Dusty-rose skin sheen & rootlet scars */}
        <path d="M -42 -8 Q -8 -18 28 -12" stroke="#f9a8d4" strokeWidth="3.2" strokeLinecap="round" opacity="0.48" />
        <line x1="-26" y1="6" x2="-18" y2="6" stroke="#500724" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="12" y1="-2" x2="21" y2="-2" stroke="#500724" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="34" y1="9" x2="42" y2="9" stroke="#500724" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Bias-cut halved sweet potato revealing glowing orange flesh */}
      <g transform="translate(192 128) rotate(12)">
        {/* Garnet-purple tapered lower half */}
        <path
          d="M -42 -4 C -36 18 -10 26 22 22 C 38 20 50 12 58 2 C 44 -8 18 -14 -42 -4 Z"
          fill="#831843"
          {...ST}
        />
        {/* Vibrant orange oval cut face */}
        <ellipse cx="0" cy="-4" rx="42" ry="21" fill="#fed7aa" stroke="#9d174d" strokeWidth="2.8" />
        <ellipse cx="0" cy="-4" rx="38" ry="18" fill="#fb923c" />
        <ellipse cx="0" cy="-4" rx="26" ry="11.5" fill="#f97316" opacity="0.65" />
        <ellipse cx="0" cy="-4" rx="42" ry="21" fill="none" {...ST} />
      </g>
    </VocabSvgCanvas>
  )
}

function AvocadosIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f4faf3">
      <defs>
        <radialGradient id={`${uid}-flesh`} cx="50%" cy="56%" r="54%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="68%" stopColor="#d9f99d" />
          <stop offset="100%" stopColor="#84cc16" />
        </radialGradient>
        <radialGradient id={`${uid}-pit`} cx="36%" cy="34%" r="64%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="55%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>
      </defs>
      <GroundShadow cx={154} cy={163} rx={88} ry={9} />

      {/* Whole bumpy dark-green pear-shaped avocado on left */}
      <g transform="translate(116 96) rotate(-10)">
        <rect x="-4" y="-61" width="8" height="9" rx="2.5" fill="#78350f" {...ST} strokeWidth="2" />
        <path
          d="M 0 -54 C 18 -54 24 -32 28 -14 C 34 6 40 22 36 38 C 32 54 18 62 0 62 C -18 62 -32 54 -36 38 C -40 22 -34 6 -28 -14 C -24 -32 -18 -54 0 -54 Z"
          fill="#14532d"
          {...ST}
        />
        {/* Pebbly skin sheen & texture dots */}
        <path d="M -16 -34 C -20 -14 -26 8 -24 28" stroke="#4ade80" strokeWidth="3.2" strokeLinecap="round" opacity="0.35" />
        {[
          [-8, -28], [8, -22], [-14, -4], [12, 2], [0, 14],
          [-18, 24], [16, 26], [-6, 40], [10, 44],
        ].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r="1.8" fill="#22c55e" opacity="0.4" />
        ))}
      </g>

      {/* Halved avocado on right showing creamy green-yellow flesh & glossy pit */}
      <g transform="translate(186 102) rotate(10)">
        {/* Dark green outer rind */}
        <path
          d="M 0 -54 C 18 -54 24 -32 28 -14 C 34 6 40 22 36 38 C 32 54 18 62 0 62 C -18 62 -32 54 -36 38 C -40 22 -34 6 -28 -14 C -24 -32 -18 -54 0 -54 Z"
          fill="#166534"
          {...ST}
        />
        {/* Creamy lime-to-butter interior flesh */}
        <path
          d="M 0 -49 C 14 -49 19 -29 23 -12 C 29 6 34 21 31 36 C 27 50 15 57 0 57 C -15 57 -27 50 -31 36 C -34 21 -29 6 -23 -12 C -19 -29 -14 -49 0 -49 Z"
          fill={`url(#${uid}-flesh)`}
        />
        {/* Pit shadow & spherical mahogany pit */}
        <circle cx="2" cy="21" r="21" fill="#65a30d" opacity="0.35" />
        <circle cx="0" cy="18" r="20.5" fill={`url(#${uid}-pit)`} {...ST} />
        <path d="M -11 10 A 13 13 0 0 1 -2 5" stroke="#fde68a" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
      </g>
    </VocabSvgCanvas>
  )
}

function ButternutSquashIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#fff9f2">
      <defs>
        <linearGradient id={`${uid}-buff`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde6c4" />
          <stop offset="52%" stopColor="#eab676" />
          <stop offset="100%" stopColor="#c88a4b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={164} rx={88} ry={9} />

      {/* Whole peanut/bell-shaped creamy-tan butternut squash on left */}
      <g transform="translate(116 94) rotate(-6)">
        {/* Angled woody peduncle stem */}
        <path d="M -5 -60 L -2 -72 L 8 -70 L 6 -59 Z" fill="#92400e" {...ST} strokeWidth="2" />
        {/* Cylindrical neck flaring into bulbous base */}
        <path
          d="M 0 -60 C 18 -60 25 -50 24 -28 C 23 -10 24 0 32 14 C 42 30 38 56 18 62 C 6 65 -6 65 -18 62 C -38 56 -42 30 -32 14 C -24 0 -23 -10 -24 -28 C -25 -50 -18 -60 0 -60 Z"
          fill={`url(#${uid}-buff)`}
          {...ST}
        />
        {/* Subtle vertical gourd ribs & specular highlight */}
        <path d="M -14 -52 C -14 -18 -26 16 -16 58" stroke="#fffbeb" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
        <path d="M 10 -54 C 10 -18 22 16 12 58" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" opacity="0.32" />
      </g>

      {/* Longitudinal half on right showing deep orange flesh & lower seed cavity */}
      <g transform="translate(192 100) rotate(8)">
        <path d="M -4 -58 L -1 -68 L 7 -66 L 5 -57 Z" fill="#92400e" {...ST} strokeWidth="2" />
        {/* Buff outer rind border */}
        <path
          d="M 0 -58 C 17 -58 24 -48 23 -26 C 22 -8 23 2 31 15 C 40 30 36 54 17 60 C 6 63 -6 63 -17 60 C -36 54 -40 30 -31 15 C -23 2 -22 -8 -23 -26 C -24 -48 -17 -58 0 -58 Z"
          fill="#eab676"
          {...ST}
        />
        {/* Solid vibrant orange flesh */}
        <path
          d="M 0 -53 C 13 -53 19 -44 18 -25 C 17 -7 18 3 26 16 C 34 29 31 50 14 55 C 5 58 -5 58 -14 55 C -31 50 -34 29 -26 16 C -18 3 -17 -7 -18 -25 C -19 -44 -13 -53 0 -53 Z"
          fill="#f97316"
        />
        {/* Circular seed cavity in lower bulb */}
        <circle cx="0" cy="30" r="16.5" fill="#c2410c" stroke="#ea580c" strokeWidth="2" />
        {/* Cream teardrop squash seeds */}
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="21"
            rx="3"
            ry="5.5"
            transform={`rotate(${deg} 0 30)`}
            fill="#fef3c7"
            stroke="#9a3412"
            strokeWidth="1"
          />
        ))}
      </g>
    </VocabSvgCanvas>
  )
}

function CucumberSlice({ cx, cy }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle cx="0" cy="0" r="20" fill="#15803d" {...ST} strokeWidth="2.1" />
      <circle cx="0" cy="0" r="16.5" fill="#dcfce7" />
      <circle cx="0" cy="0" r="10.5" fill="#bbf7d0" />
      {[30, 150, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <ellipse cx="-2.4" cy="-6" rx="1.6" ry="3" fill="#fef9c3" />
          <ellipse cx="2.4" cy="-6" rx="1.6" ry="3" fill="#fef9c3" />
        </g>
      ))}
    </g>
  )
}

function CucumberIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f2faf5">
      <defs>
        <linearGradient id={`${uid}-cuke`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="50%" stopColor="#15803d" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={161} rx={96} ry={9} />

      {/* Long gently curved dark-green cucumber */}
      <g transform="rotate(-20 146 94)">
        <path
          d="M 56 96 C 56 80 74 78 96 80 Q 148 85 198 78 C 220 75 236 80 236 95 C 236 110 220 116 196 118 Q 148 123 96 117 C 74 115 56 111 56 96 Z"
          fill={`url(#${uid}-cuke)`}
          {...ST}
        />
        {/* Small cucumber stem button on left */}
        <path d="M 50 95 L 57 93 L 57 99 L 50 98 Z" fill="#4ade80" {...ST_THIN} />
        {/* Pale longitudinal stripe & subtle cucumber prickle bumps */}
        <path d="M 74 90 Q 148 96 218 88" stroke="#86efac" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d="M 80 105 Q 148 111 214 103" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
        {[88, 114, 142, 168, 196].map((bx, i) => (
          <circle key={bx} cx={bx} cy={i % 2 === 0 ? 96 : 102} r="1.5" fill="#bbf7d0" opacity="0.65" />
        ))}
      </g>

      {/* Three crisp watery-mint round cucumber slices */}
      <CucumberSlice cx={166} cy={136} />
      <CucumberSlice cx={196} cy={143} />
      <CucumberSlice cx={222} cy={131} />
    </VocabSvgCanvas>
  )
}

function SingleEggplant({ gradId }) {
  return (
    <g>
      {/* Glossy royal-purple teardrop body */}
      <path
        d="M 0 -52 C 14 -52 18 -32 24 -14 C 32 8 38 28 32 46 C 26 60 14 66 0 66 C -14 66 -26 60 -32 46 C -38 28 -32 8 -24 -14 C -18 -32 -14 -52 0 -52 Z"
        fill={`url(#${gradId})`}
        {...ST}
      />
      {/* Glassy curved lavender-white specular reflection */}
      <path
        d="M -13 -28 C -18 -8 -23 14 -19 36"
        stroke="#e9d5ff"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.72"
      />
      <circle cx="-16" cy="46" r="2.6" fill="#e9d5ff" opacity="0.72" />

      {/* Thick curved green stem + 5-pointed leafy calyx cap */}
      <path
        d="M -4 -50 C -4 -64 4 -72 14 -70 C 16 -69 16 -64 12 -64 C 6 -64 4 -58 4 -50 Z"
        fill="#15803d"
        {...ST}
        strokeWidth="2.1"
      />
      <path
        d="M -16 -44 Q -10 -54 0 -54 Q 10 -54 16 -44 L 18 -30 L 8 -38 L 0 -28 L -8 -38 L -18 -30 Z"
        fill="#16a34a"
        {...ST}
        strokeWidth="2.1"
      />
    </g>
  )
}

function EggplantsIllustration(uid) {
  const gradId = `${uid}-aubergine`
  return (
    <VocabSvgCanvas bg="#f8f5fc">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#7e22ce" />
          <stop offset="52%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#2e1065" />
        </radialGradient>
      </defs>
      <GroundShadow cx={154} cy={163} rx={88} ry={9} />

      {/* Upright tilted eggplant on left */}
      <g transform="translate(114 96) rotate(-16) scale(0.9)">
        <SingleEggplant gradId={gradId} />
      </g>

      {/* Reclining glossy eggplant in foreground-right */}
      <g transform="translate(184 114) rotate(-56) scale(0.92)">
        <SingleEggplant gradId={gradId} />
      </g>
    </VocabSvgCanvas>
  )
}

function BellPepper({ mainFill, sideFill, hiColor }) {
  return (
    <g>
      {/* Curved green stem emerging from recessed crown */}
      <path
        d="M -4 -36 C -4 -52 6 -60 16 -56 L 14 -48 C 8 -50 4 -45 4 -36 Z"
        fill="#15803d"
        {...ST}
        strokeWidth="2.1"
      />
      <path d="M -12 -35 Q 0 -41 12 -35 Q 6 -30 0 -30 Q -6 -30 -12 -35 Z" fill="#22c55e" {...ST_THIN} />

      {/* Left & right outer lobes */}
      <path
        d="M -10 -34 C -32 -38 -42 -20 -38 8 C -35 30 -26 42 -12 40 Z"
        fill={sideFill}
        {...ST}
      />
      <path
        d="M 10 -34 C 32 -38 42 -20 38 8 C 35 30 26 42 12 40 Z"
        fill={sideFill}
        {...ST}
      />
      {/* Plump central foreground lobe */}
      <path
        d="M 0 -33 C 18 -35 22 -14 20 12 C 18 34 10 44 0 42 C -10 44 -18 34 -20 12 C -22 -14 -18 -35 0 -33 Z"
        fill={mainFill}
        {...ST}
      />
      {/* Glossy lobe highlights */}
      <path d="M -29 -18 Q -32 0 -28 18" stroke={hiColor} strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
      <path d="M -9 -18 Q -11 2 -8 22" stroke={hiColor} strokeWidth="3.6" strokeLinecap="round" opacity="0.8" />
    </g>
  )
}

function PeppersIllustration() {
  return (
    <VocabSvgCanvas bg="#fffaf4">
      <GroundShadow cx={152} cy={162} rx={96} ry={9} />

      {/* Back crisp green bell pepper */}
      <g transform="translate(152 86) scale(0.84)">
        <BellPepper mainFill="#22c55e" sideFill="#16a34a" hiColor="#bbf7d0" />
      </g>

      {/* Left sunny golden-yellow bell pepper */}
      <g transform="translate(106 110) rotate(-10) scale(0.9)">
        <BellPepper mainFill="#facc15" sideFill="#eab308" hiColor="#fef9c3" />
      </g>

      {/* Right vibrant crimson-red bell pepper */}
      <g transform="translate(198 110) rotate(8) scale(0.92)">
        <BellPepper mainFill="#ef4444" sideFill="#dc2626" hiColor="#fecaca" />
      </g>
    </VocabSvgCanvas>
  )
}

function TomatoIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#fff6f6">
      <defs>
        <radialGradient id={`${uid}-tom`} cx="36%" cy="34%" r="64%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="32%" stopColor="#ef4444" />
          <stop offset="82%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>
      <GroundShadow cx={156} cy={161} rx={92} ry={9} />

      {/* Plump vine-ripened red tomato on left */}
      <g>
        <ellipse cx="122" cy="106" rx="49" ry="43" fill={`url(#${uid}-tom)`} {...ST} />
        {/* Glossy window highlight */}
        <path d="M 88 94 A 32 28 0 0 1 108 74" stroke="#fee2e2" strokeWidth="4.2" strokeLinecap="round" opacity="0.8" />
        {/* Star-shaped curling green sepal calyx + short stem */}
        <path
          d="M 122 65 L 102 58 L 114 69 L 96 76 L 117 74 L 120 86 L 126 74 L 146 77 L 130 69 L 142 58 L 125 65 Z"
          fill="#16a34a"
          {...ST}
          strokeWidth="2"
        />
        <path d="M 121 66 C 121 54 126 46 132 44" stroke="#15803d" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 121 66 C 121 54 126 46 132 44" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Juicy halved/sliced tomato in foreground-right showing seed locules */}
      <g transform="translate(200 124) rotate(-8)">
        <path d="M -42 0 A 42 33 0 0 0 42 0 L 42 -6 L -42 -6 Z" fill="#b91c1c" {...ST} />
        <ellipse cx="0" cy="-6" rx="42" ry="31" fill="#ef4444" {...ST} />
        <ellipse cx="0" cy="-6" rx="35" ry="25" fill="#fca5a5" />

        {/* 4 darker-ruby juicy seed chambers */}
        {[
          [-16, -15, -24],
          [16, -15, 24],
          [-16, 3, 24],
          [16, 3, -24],
        ].map(([lx, ly, rot], idx) => (
          <g key={idx} transform={`translate(${lx} ${ly}) rotate(${rot})`}>
            <ellipse cx="0" cy="0" rx="12" ry="7" fill="#991b1b" />
            <circle cx="-5" cy="0" r="1.8" fill="#fde047" />
            <circle cx="0" cy="-1.5" r="1.8" fill="#fde047" />
            <circle cx="5" cy="0.5" r="1.8" fill="#fde047" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  )
}

function ZucchiniSlice({ cx, cy, rot = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {/* Dark green speckled cylindrical side */}
      <path d="M -25 0 A 25 15 0 0 0 25 0 L 25 -8 L -25 -8 Z" fill="#14532d" {...ST} strokeWidth="2.1" />
      {/* Creamy off-white solid interior (distinct from cucumber's watery green jelly) */}
      <ellipse cx="0" cy="-8" rx="25" ry="15" fill="#166534" {...ST} strokeWidth="2.1" />
      <ellipse cx="0" cy="-8" rx="22" ry="12.5" fill="#fefce8" />
      <ellipse cx="0" cy="-8" rx="11" ry="6" fill="#fef9c3" stroke="#fde68a" strokeWidth="1.2" />
      <circle cx="-4" cy="-9" r="1.2" fill="#eab308" opacity="0.55" />
      <circle cx="4" cy="-9" r="1.2" fill="#eab308" opacity="0.55" />
      <circle cx="0" cy="-5.5" r="1.2" fill="#eab308" opacity="0.55" />
    </g>
  )
}

function ZucchiniIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f4faf4">
      <defs>
        <linearGradient id={`${uid}-zuc`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="42%" stopColor="#166534" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={161} rx={96} ry={9} />

      {/* Whole club-tapered zucchini with prominent ridged woody crown stem */}
      <g transform="rotate(18 152 94)">
        {/* Signature flared angular woody stem peduncle on left */}
        <path
          d="M 52 88 L 74 80 L 76 108 L 52 100 Z"
          fill="#65a36f"
          {...ST}
        />
        <line x1="55" y1="92" x2="73" y2="88" stroke="#36593e" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="55" y1="96" x2="73" y2="98" stroke="#bbf7d0" strokeWidth="1.6" strokeLinecap="round" />

        {/* Club-tapered zucchini body widening slightly toward blossom end */}
        <path
          d="M 72 80 C 112 78 176 74 218 76 C 236 77 244 85 244 95 C 244 106 236 114 218 115 C 176 116 112 110 72 108 Q 68 94 72 80 Z"
          fill={`url(#${uid}-zuc)`}
          {...ST}
        />
        {/* Characteristic mottled lime flecks & broken longitudinal stripes */}
        <path d="M 86 86 L 114 85 M 126 84 L 164 83 M 178 83 L 218 84" stroke="#a3e635" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="8 6" opacity="0.65" />
        <path d="M 94 101 L 138 103 M 152 104 L 208 105" stroke="#84cc16" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 7" opacity="0.5" />
        {/* Blossom scar nub on right end */}
        <circle cx="243" cy="95" r="2.6" fill="#a3e635" {...ST_THIN} />
      </g>

      {/* Two thick bias-cut zucchini medallions showing solid creamy-white interior */}
      <ZucchiniSlice cx={108} cy={138} rot={-8} />
      <ZucchiniSlice cx={148} cy={147} rot={6} />
    </VocabSvgCanvas>
  )
}

function KidneyBean({ cx, cy, rot = 0, scale = 1, fill = '#b91c1c', hi = '#fca5a5', spots = null }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${scale})`}>
      {/* Classic reniform (kidney-shaped) bean with concave upper hilum notch */}
      <path
        d="M -28 -4 C -28 -20 -12 -22 -4 -12 C 0 -8 4 -8 8 -12 C 16 -22 30 -18 30 -2 C 30 16 14 24 -2 24 C -18 24 -28 14 -28 -4 Z"
        fill={fill}
        {...ST}
        strokeWidth="2.2"
      />
      {/* Optional pinto speckles */}
      {spots && spots.map(([sx, sy], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx="3.2" ry="2" fill="#78350f" opacity="0.65" />
      ))}
      {/* Signature white oval hilum eye in the concave notch */}
      <ellipse cx="2" cy="-9.5" rx="5.5" ry="2.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
      {/* Glossy curved highlight */}
      <path d="M -18 4 Q -8 15 10 14" stroke={hi} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </g>
  )
}

function BeansIllustration() {
  return (
    <VocabSvgCanvas bg="#fbf8f4">
      <GroundShadow cx={154} cy={160} rx={94} ry={9} />

      {/* Two slender curved green snap beans (string beans) arching upper-left */}
      <g>
        <path
          d="M 56 106 C 72 64 122 40 168 50 C 174 52 174 58 166 59 C 124 52 82 74 66 112 C 62 118 54 114 56 106 Z"
          fill="#16a34a"
          {...ST}
        />
        <path
          d="M 68 118 C 90 78 140 56 188 64 C 194 66 193 72 185 73 C 142 68 98 88 78 124 C 74 130 66 125 68 118 Z"
          fill="#22c55e"
          {...ST}
        />
        <path d="M 56 106 L 51 112 M 188 64 Q 194 60 196 55" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      </g>

      {/* Assortment of glossy kidney-shaped beans with white hilum eyes */}
      <KidneyBean cx={210} cy={86} rot={24} scale={0.86} fill="#991b1b" hi="#fca5a5" />
      <KidneyBean
        cx={112}
        cy={128}
        rot={-16}
        scale={0.94}
        fill="#eab676"
        hi="#fef3c7"
        spots={[[-14, 2], [-4, 10], [12, 4], [18, -4]]}
      />
      <KidneyBean cx={208} cy={124} rot={-12} scale={0.92} fill="#fef3c7" hi="#ffffff" />
      <KidneyBean cx={154} cy={98} rot={10} scale={1.04} fill="#b91c1c" hi="#fecaca" />
      <KidneyBean cx={162} cy={140} rot={-6} scale={0.9} fill="#312e81" hi="#a5b4fc" />
    </VocabSvgCanvas>
  )
}

function CornIllustration(uid) {
  const cobPath = 'M 0 -58 C 20 -58 27 -30 28 8 C 28 38 20 54 0 54 C -20 54 -28 38 -28 8 C -27 -30 -20 -58 0 -58 Z'
  return (
    <VocabSvgCanvas bg="#fffcf2">
      <defs>
        <clipPath id={`${uid}-cob`}>
          <path d={cobPath} />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={164} rx={88} ry={9} />

      <g transform="translate(152 96) rotate(28)">
        {/* Golden corn silk strands at cob apex */}
        <g stroke="#eab308" strokeWidth="2" strokeLinecap="round">
          <path d="M -5 -56 Q -12 -70 -18 -76" />
          <path d="M 0 -58 Q -2 -74 0 -80" />
          <path d="M 5 -56 Q 12 -70 16 -75" />
        </g>

        {/* Back pale-green inner husk */}
        <path d="M -22 36 C -38 -2 -34 -38 -14 -56 L 14 -56 C 34 -38 38 -2 22 36 Z" fill="#86efac" {...ST} />

        {/* Golden cob base + clipped staggered kernel grid */}
        <path d={cobPath} fill="#d97706" />
        <g clipPath={`url(#${uid}-cob)`}>
          {Array.from({ length: 9 }, (_, r) => {
            const y = -54 + r * 12
            const offset = r % 2 === 0 ? 0 : 5
            return Array.from({ length: 7 }, (__, c) => {
              const x = -32 + c * 10.5 + offset
              const shade = (r + c) % 3 === 0 ? '#fde047' : (r + c) % 3 === 1 ? '#facc15' : '#fbbf24'
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width="9.5"
                    height="10.5"
                    rx="3.2"
                    fill={shade}
                    stroke="#b45309"
                    strokeWidth="1.1"
                  />
                  <circle cx={x + 3.2} cy={y + 3.4} r="1.3" fill="#fef9c3" opacity="0.85" />
                </g>
              )
            })
          })}
        </g>
        <path d={cobPath} fill="none" {...ST} />

        {/* Sweeping peeled-back green husk leaves & cob shank */}
        <path
          d="M -6 50 C -36 44 -64 14 -68 -18 C -44 -4 -26 16 -6 38 Z"
          fill="#22c55e"
          {...ST}
        />
        <path d="M -16 42 Q -42 24 -56 -4" stroke="#bbf7d0" strokeWidth="2" strokeLinecap="round" />

        <path
          d="M 6 50 C 36 44 64 14 68 -18 C 44 -4 26 16 6 38 Z"
          fill="#16a34a"
          {...ST}
        />
        <path d="M 16 42 Q 42 24 56 -4" stroke="#86efac" strokeWidth="2" strokeLinecap="round" />

        {/* Sturdy green cob base shank */}
        <path
          d="M -16 44 Q 0 34 16 44 L 8 68 Q 0 72 -8 68 Z"
          fill="#15803d"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  )
}

function MushroomsIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#faf8f5">
      <defs>
        <radialGradient id={`${uid}-cremini`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#e6ccb2" />
          <stop offset="48%" stopColor="#b07d4f" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <radialGradient id={`${uid}-whitecap`} cx="40%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#e7e5e4" />
          <stop offset="100%" stopColor="#d6d3d1" />
        </radialGradient>
      </defs>
      <GroundShadow cx={156} cy={161} rx={92} ry={9} />

      {/* Left large chestnut/cremini mushroom */}
      <g>
        {/* Underside dark gill shadow */}
        <ellipse cx="112" cy="94" rx="38" ry="9" fill="#451a03" {...ST} />
        {/* Sturdy ivory stipe stem */}
        <path
          d="M 98 92 L 95 144 C 95 152 129 152 129 144 L 126 92 Z"
          fill="#f8fafc"
          {...ST}
        />
        <path d="M 120 96 L 122 144" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
        {/* Plump rounded brown cap */}
        <path
          d="M 66 92 C 64 56 88 38 112 38 C 136 38 160 56 158 92 C 142 98 82 98 66 92 Z"
          fill={`url(#${uid}-cremini)`}
          {...ST}
        />
        <path d="M 82 68 A 28 22 0 0 1 106 48" stroke="#fef3c7" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Right tilted white button mushroom */}
      <g transform="translate(204 104) rotate(14)">
        <ellipse cx="0" cy="4" rx="30" ry="7" fill="#57534e" {...ST} />
        <path d="M -11 2 L -13 40 C -13 47 13 47 13 40 L 11 2 Z" fill="#f1f5f9" {...ST} />
        <path
          d="M -36 2 C -38 -26 -18 -40 0 -40 C 18 -40 38 -26 36 2 C 22 8 -22 8 -36 2 Z"
          fill={`url(#${uid}-whitecap)`}
          {...ST}
        />
      </g>

      {/* Foreground sliced mushroom cross-section revealing dark gills */}
      <g transform="translate(158 132) rotate(-6)">
        <path
          d="M -34 -4 C -34 -26 -18 -36 0 -36 C 18 -36 34 -26 34 -4 C 28 2 18 2 11 -2 L 12 24 C 12 29 -12 29 -12 24 L -11 -2 C -18 2 -28 2 -34 -4 Z"
          fill="#ffffff"
          {...ST}
        />
        {/* Left & right gill chambers under cap */}
        <path d="M -29 -6 Q -20 -14 -10 -7 Q -19 -2 -29 -6 Z" fill="#57534e" stroke="#1e2f47" strokeWidth="1.5" />
        <path d="M 29 -6 Q 20 -14 10 -7 Q 19 -2 29 -6 Z" fill="#57534e" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  )
}

function RoundPea({ cx, cy, r = 14, gradId }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${gradId})`} {...ST} strokeWidth="2.1" />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.24} fill="#dcfce7" opacity="0.85" />
    </g>
  )
}

function PeasIllustration(uid) {
  const peaGrad = `${uid}-pea`
  return (
    <VocabSvgCanvas bg="#f2fbf5">
      <defs>
        <radialGradient id={peaGrad} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="55%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </radialGradient>
      </defs>
      <GroundShadow cx={154} cy={161} rx={94} ry={9} />

      {/* Open boat-shaped garden pea pod cradling 6 spherical green peas */}
      <g transform="rotate(-16 150 94)">
        {/* Leafy calyx & curly vine tendril on left stem end */}
        <path
          d="M 46 94 C 34 86 30 70 42 64 C 50 60 54 70 46 74 C 38 78 38 62 52 54"
          fill="none"
          stroke="#16a34a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M 62 94 L 46 84 L 54 96 L 46 108 Z" fill="#15803d" {...ST} strokeWidth="2" />

        {/* Back upper pod valve + pale inner cradle */}
        <path
          d="M 56 96 C 84 62 204 62 244 94 C 212 122 92 122 56 96 Z"
          fill="#15803d"
          {...ST}
        />
        <path
          d="M 64 96 C 92 70 200 70 234 95 C 204 116 96 116 64 96 Z"
          fill="#bbf7d0"
        />

        {/* 6 perfectly spherical peas lined up snugly inside */}
        <RoundPea cx={86} cy={95} r={11.5} gradId={peaGrad} />
        <RoundPea cx={111} cy={94} r={13.5} gradId={peaGrad} />
        <RoundPea cx={139} cy={94} r={14.5} gradId={peaGrad} />
        <RoundPea cx={168} cy={94} r={14.5} gradId={peaGrad} />
        <RoundPea cx={196} cy={95} r={13.5} gradId={peaGrad} />
        <RoundPea cx={220} cy={95} r={11} gradId={peaGrad} />

        {/* Front lower pod lip cupping the bottom of the peas + pointed beak */}
        <path
          d="M 56 96 C 96 108 198 108 244 94 L 252 90 C 216 130 92 130 56 96 Z"
          fill="#22c55e"
          {...ST}
        />
        <path d="M 88 112 Q 152 121 216 110" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Two loose spherical green peas in foreground */}
      <GroundShadow cx={170} cy={156} rx={12} ry={3.5} opacity={0.12} />
      <GroundShadow cx={200} cy={150} rx={12} ry={3.5} opacity={0.12} />
      <RoundPea cx={170} cy={145} r={11.5} gradId={peaGrad} />
      <RoundPea cx={200} cy={139} r={11} gradId={peaGrad} />
    </VocabSvgCanvas>
  )
}

function VegetablesIllustration(uid) {
  return (
    <VocabSvgCanvas bg="#f7faf5">
      <defs>
        <linearGradient id={`${uid}-basket`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <clipPath id={`${uid}-weave`}>
          <path d="M 76 104 L 228 104 L 210 156 Q 152 162 94 156 Z" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={165} rx={94} ry={9} />

      {/* Back layer of diverse colorful vegetables rising from the basket */}
      {/* Ruffled lettuce leaves on right & left */}
      <path
        d="M 192 104 Q 204 68 228 76 Q 242 84 232 104 Z"
        fill="#84cc16"
        {...ST}
      />
      <path
        d="M 68 104 Q 60 82 78 78 Q 92 74 102 104 Z"
        fill="#4ade80"
        {...ST}
      />

      {/* Sunny yellow bell pepper in top-center */}
      <g transform="translate(152 68) scale(0.68)">
        <BellPepper mainFill="#facc15" sideFill="#eab308" hiColor="#fef9c3" />
      </g>

      {/* Glossy purple eggplant on left */}
      <g transform="translate(94 84) rotate(-26) scale(0.56)">
        <path
          d="M 0 -52 C 18 -52 34 8 32 46 C 26 62 -26 62 -32 46 C -34 8 -18 -52 0 -52 Z"
          fill="#581c87"
          {...ST}
          strokeWidth="3.6"
        />
        <path d="M -14 -24 Q -20 8 -16 32" stroke="#e9d5ff" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
        <path d="M -16 -44 Q 0 -56 16 -44 L 16 -28 L 0 -36 L -16 -28 Z" fill="#16a34a" {...ST} strokeWidth="3.4" />
      </g>

      {/* Bright orange carrot with green fronds angled upper-right */}
      <g transform="translate(196 76) rotate(28)">
        <path d="M 0 -30 Q -10 -48 -14 -58 M 0 -30 L 0 -62 M 0 -30 Q 10 -48 14 -56" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M -14 -28 C -14 -38 14 -38 14 -28 L 4 36 L -4 36 Z" fill="#f97316" {...ST} />
        <line x1="-9" y1="-14" x2="-1" y2="-14" stroke="#9a3412" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="1" y1="-2" x2="9" y2="-2" stroke="#9a3412" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {/* Lush broccoli crown on left-center */}
      <g>
        <path
          d="M 96 88 C 92 74 104 64 114 68 C 120 56 138 58 142 70 C 152 68 158 82 148 94 C 136 104 104 104 96 88 Z"
          fill="#15803d"
          {...ST}
        />
        <path d="M 114 66 A 12 12 0 0 1 134 66" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* Juicy crimson tomato nestled front-center */}
      <g>
        <ellipse cx="162" cy="92" rx="25" ry="22" fill="#ef4444" {...ST} />
        <path d="M 146 86 A 16 14 0 0 1 156 76" stroke="#fecaca" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M 162 71 L 152 67 L 158 74 L 150 78 L 162 76 L 174 78 L 166 74 L 172 67 Z" fill="#16a34a" {...ST_THIN} />
      </g>

      {/* Woven harvest basket */}
      <g>
        {/* Side handles */}
        <path d="M 72 102 C 56 102 56 122 76 122" fill="none" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 72 102 C 56 102 56 122 76 122" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 232 102 C 248 102 248 122 228 122" fill="none" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 232 102 C 248 102 248 122 228 122" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

        {/* Basket body + clipped woven lattice */}
        <path d="M 76 104 L 228 104 L 210 156 Q 152 162 94 156 Z" fill={`url(#${uid}-basket)`} />
        <g clipPath={`url(#${uid}-weave)`}>
          {[116, 128, 140, 152].map((wy) => (
            <line key={wy} x1="70" y1={wy} x2="234" y2={wy} stroke="#78350f" strokeWidth="2" opacity="0.65" />
          ))}
          {[96, 118, 140, 162, 184, 206].map((wx) => (
            <line key={wx} x1={wx} y1="102" x2={wx + (wx < 152 ? 6 : -6)} y2="162" stroke="#78350f" strokeWidth="2.2" opacity="0.6" />
          ))}
          <path d="M 84 110 L 98 154" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
        </g>
        <path d="M 76 104 L 228 104 L 210 156 Q 152 162 94 156 Z" fill="none" {...ST} />

        {/* Braided basket rim */}
        <rect x="68" y="95" width="168" height="12" rx="6" fill="#d97706" {...ST} />
        <line x1="76" y1="99" x2="228" y2="99" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  )
}

export const LESSON_VECTORS = {
  artichokes: (uid) => ArtichokesIllustration(uid),
  asparagus: (uid) => AsparagusIllustration(uid),
  broccoli: (uid) => BroccoliIllustration(uid),
  cabbage: (uid) => CabbageIllustration(uid),
  cauliflower: (uid) => CauliflowerIllustration(uid),
  leeks: (uid) => LeeksIllustration(uid),
  lettuce: (uid) => LettuceIllustration(uid),
  spinach: () => SpinachIllustration(),
  'carrot / carrots': (uid) => CarrotIllustration(uid),
  garlic: (uid) => GarlicIllustration(uid),
  'onion / onions': (uid) => OnionIllustration(uid),
  'potato / potatoes': (uid) => PotatoIllustration(uid),
  'sweet potatoes': (uid) => SweetPotatoesIllustration(uid),
  avocados: (uid) => AvocadosIllustration(uid),
  'butternut squash': (uid) => ButternutSquashIllustration(uid),
  'cucumber / cucumbers': (uid) => CucumberIllustration(uid),
  eggplants: (uid) => EggplantsIllustration(uid),
  'pepper / peppers': () => PeppersIllustration(),
  'tomato / tomatoes': (uid) => TomatoIllustration(uid),
  zucchini: (uid) => ZucchiniIllustration(uid),
  beans: () => BeansIllustration(),
  'corn / sweetcorn (mainly UK, for the vegetable)': (uid) => CornIllustration(uid),
  mushrooms: (uid) => MushroomsIllustration(uid),
  peas: (uid) => PeasIllustration(uid),
  vegetables: (uid) => VegetablesIllustration(uid),
  ...Object.fromEntries(vegetables30IllustratedTerms.map(kind => [kind, () => <Vegetables30Context kind={kind} />])),
}

export default LESSON_VECTORS
