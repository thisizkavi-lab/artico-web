import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {Birds56Art,birds56Terms} from './Birds56Context'
import {birds56Motion} from './birds56Motion'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

function BirdEye({ cx, cy, r = 3.1, iris = null }) {
  return (
    <g>
      {iris && <circle cx={cx} cy={cy} r={r + 2.1} fill={iris} {...ST_THIN} />}
      <circle cx={cx} cy={cy} r={r} fill="#1e2f47" />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={Math.max(1, r * 0.36)} fill="#ffffff" />
    </g>
  )
}

function MusicalNote({ x, y, color = '#285bcc', doubleNote = false, className = '' }) {
  if (doubleNote) {
    return (
      <g className={className ? `vv-box ${className}` : undefined}>
        <ellipse cx={x} cy={y + 18} rx="5.5" ry="4.2" transform={`rotate(-18 ${x} ${y + 18})`} fill={color} />
        <ellipse cx={x + 16} cy={y + 14} rx="5.5" ry="4.2" transform={`rotate(-18 ${x + 16} ${y + 14})`} fill={color} />
        <path
          d={`M ${x + 4.5} ${y + 17} L ${x + 4.5} ${y + 2} L ${x + 20.5} ${y - 2} L ${x + 20.5} ${y + 13}`}
          fill="none"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1={x + 4.5} y1={y + 6} x2={x + 20.5} y2={y + 2} stroke={color} strokeWidth="3.2" />
      </g>
    )
  }
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <ellipse cx={x} cy={y + 16} rx="5.2" ry="4" transform={`rotate(-18 ${x} ${y + 16})`} fill={color} />
      <path
        d={`M ${x + 4.2} ${y + 15} L ${x + 4.2} ${y} C ${x + 11} ${y + 2} ${x + 13} ${y + 7} ${x + 10} ${y + 11}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Birds (22 terms)
     ======================================================================== */

  'bird / birds': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <ellipse cx="74" cy="40" rx="28" ry="11" fill="#ffffff" opacity="0.85" />
      <ellipse cx="94" cy="43" rx="20" ry="9" fill="#ffffff" opacity="0.85" />
      <ellipse cx="236" cy="36" rx="24" ry="9" fill="#ffffff" opacity="0.8" />

      {/* Leafy tree branch */}
      <path d="M 22 152 Q 128 138 278 118" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <path d="M 164 132 Q 204 106 248 98" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 56 146 Q 42 130 58 122 Q 70 132 56 146 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 176 132 Q 186 148 202 142 Q 194 126 176 132 Z" fill="#4ade80" {...ST_THIN} />
      <path d="M 248 98 Q 264 86 274 96 Q 262 108 248 98 Z" fill="#22c55e" {...ST_THIN} />

      {/* Main blue songbird on branch */}
      <g>
        <line x1="126" y1="126" x2="124" y2="140" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="138" y1="126" x2="138" y2="139" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 98 114 L 72 104 L 78 120 L 102 122 Z" fill="#1d4ed8" {...ST} />
        <path
          d="M 96 112 C 96 134 152 134 158 106 C 162 88 154 74 140 74 C 126 74 122 88 106 96 C 98 100 96 106 96 112 Z"
          fill="#3b82f6"
          {...ST}
        />
        <path d="M 118 124 C 138 130 156 120 156 102 C 144 102 128 110 118 124 Z" fill="#dbeafe" />
        <path d="M 106 102 C 122 96 138 102 136 114 C 122 118 106 114 106 102 Z" fill="#2563eb" {...ST_THIN} />
        <polygon points="157,84 170,88 157,93" fill="#f59e0b" {...ST_THIN} />
        <BirdEye cx={146} cy={85} r={2.8} />
      </g>

      {/* Companion coral finch on upper twig */}
      <g>
        <line x1="210" y1="98" x2="210" y2="108" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="218" y1="98" x2="218" y2="106" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
        <path d="M 196 90 L 180 84 L 184 95 L 198 95 Z" fill="#b91c1c" {...ST_THIN} />
        <path
          d="M 194 90 C 194 104 228 104 232 86 C 234 74 228 66 218 66 C 210 66 206 76 194 90 Z"
          fill="#ef4444"
          {...ST_THIN}
        />
        <path d="M 202 86 C 212 82 220 86 218 94 C 208 96 200 93 202 86 Z" fill="#dc2626" {...ST_THIN} />
        <polygon points="231,73 241,76 231,80" fill="#fbbf24" {...ST_THIN} />
        <BirdEye cx={223} cy={74} r={2.2} />
      </g>

      {/* Third golden bird fluttering above */}
      <g className="vv-box vv-anim-float">
        <path d="M 64 62 L 50 58 L 54 67 L 66 66 Z" fill="#d97706" {...ST_THIN} />
        <path d="M 74 56 Q 68 34 86 40 Q 88 52 78 58 Z" fill="#fde047" {...ST_THIN} />
        <ellipse cx="78" cy="62" rx="15" ry="10" fill="#fbbf24" {...ST_THIN} />
        <polygon points="92,59 101,62 92,65" fill="#ea580c" {...ST_THIN} />
        <BirdEye cx={85} cy={59} r={2} />
      </g>
    </VocabSvgCanvas>
  ),

  'chicken': () => (
    <VocabSvgCanvas bg="#fdf8ee">
      <GroundShadow cx={152} cy={164} rx={94} ry={10} />
      {/* Golden straw & grass tufts */}
      <path d="M 52 162 Q 152 154 252 162" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
      <path d="M 66 162 L 60 150 M 72 162 L 74 148 M 242 162 L 248 150" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />

      {/* Plump white barnyard hen */}
      <g>
        <line x1="128" y1="138" x2="126" y2="160" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 118 160 L 135 160" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="146" y1="138" x2="148" y2="160" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 140 160 L 157 160" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />

        {/* Tail plumes */}
        <path
          d="M 96 108 C 72 96 66 72 82 68 C 86 76 80 60 94 64 C 98 72 104 86 104 102 Z"
          fill="#fef3c7"
          {...ST}
        />

        {/* Scalloped red comb */}
        <path
          d="M 152 64 C 148 52 158 46 162 56 C 165 45 175 46 174 57 C 180 51 186 58 178 66 Z"
          fill="#ef4444"
          {...ST_THIN}
        />

        {/* Red wattle */}
        <path d="M 178 79 C 176 90 186 92 185 81 Z" fill="#ef4444" {...ST_THIN} />

        {/* Plump hen body */}
        <path
          d="M 90 108 C 88 144 176 146 180 106 C 182 88 182 62 166 62 C 154 62 150 82 134 88 C 114 94 94 92 90 108 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 104 128 C 130 140 166 136 174 114 C 156 122 126 124 104 128 Z" fill="#fef3c7" />

        {/* Rounded wing */}
        <path
          d="M 110 104 C 128 96 154 104 150 120 C 144 128 114 126 110 104 Z"
          fill="#fef9c3"
          {...ST}
        />
        <polygon points="180,71 194,75 180,80" fill="#f59e0b" {...ST_THIN} />
        <BirdEye cx={170} cy={72} r={2.8} />
      </g>

      {/* Little yellow chick companion */}
      <g>
        <line x1="214" y1="149" x2="213" y2="160" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="224" y1="149" x2="225" y2="160" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="218" cy="138" r="14" fill="#fde047" {...ST} />
        <circle cx="228" cy="124" r="10.5" fill="#fde047" {...ST} />
        <path d="M 211 136 Q 218 132 222 140 Q 214 144 211 136 Z" fill="#facc15" {...ST_THIN} />
        <polygon points="238,122 246,125 238,128" fill="#f97316" {...ST_THIN} />
        <BirdEye cx={231} cy={123} r={2} />
      </g>
    </VocabSvgCanvas>
  ),

  'crow (bird)': () => (
    <VocabSvgCanvas bg="#f5f6fa">
      <circle cx="228" cy="54" r="28" fill="#fde68a" opacity="0.6" />
      {/* Wooden fence post & rail */}
      <line x1="24" y1="146" x2="280" y2="146" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="6 4" />
      <path d="M 136 128 L 168 128 L 172 192 L 132 192 Z" fill="#85532c" {...ST} />
      <line x1="146" y1="132" x2="145" y2="188" stroke="#5c3a21" strokeWidth="1.8" opacity="0.6" />
      <line x1="158" y1="136" x2="159" y2="188" stroke="#5c3a21" strokeWidth="1.8" opacity="0.6" />

      {/* Sleek glossy black crow */}
      <g>
        <path d="M 146 114 L 144 128 M 138 128 L 151 128" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 160 112 L 160 128 M 154 128 L 167 128" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />

        {/* Fan-shaped black tail */}
        <path d="M 110 106 L 62 134 L 72 144 L 122 114 Z" fill="#0f172a" {...ST} />

        {/* Glossy crow body */}
        <path
          d="M 106 106 C 118 126 168 120 178 90 C 184 74 188 46 170 44 C 154 42 148 58 134 72 C 118 88 104 96 106 106 Z"
          fill="#1e293b"
          {...ST}
        />

        {/* Iridescent blue-slate wing & sheen */}
        <path
          d="M 104 108 C 120 82 152 72 162 84 C 166 96 132 114 104 108 Z"
          fill="#334155"
          {...ST}
        />
        <path d="M 120 94 Q 142 82 154 86" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        <path d="M 160 48 Q 170 44 177 49" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

        {/* Sturdy slightly curved crow beak */}
        <path
          d="M 183 51 C 198 51 210 55 214 60 C 202 61 192 61 182 60 Z"
          fill="#334155"
          {...ST}
        />
        <line x1="184" y1="56" x2="208" y2="58" stroke="#0f172a" strokeWidth="1.6" />
        <circle cx="173" cy="54" r="3" fill="#0f172a" stroke="#64748b" strokeWidth="1.2" />
        <circle cx="172" cy="53" r="1.1" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'dove': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <circle cx="152" cy="96" r="66" fill="#eff6ff" opacity="0.7" />
      <circle cx="152" cy="96" r="48" fill="#ffffff" opacity="0.45" />

      <g className="vv-box vv-anim-float">
        {/* Far raised white wing */}
        <path
          d="M 136 82 C 118 48 92 28 78 32 C 82 46 92 64 118 86 Z"
          fill="#f1f5f9"
          {...ST}
        />

        {/* White fanned tail */}
        <path
          d="M 106 98 L 64 106 L 70 118 L 78 128 L 114 108 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Graceful white dove body */}
        <path
          d="M 104 98 C 118 118 170 118 186 94 C 194 82 198 66 184 64 C 172 62 168 76 154 82 C 136 88 114 88 104 98 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Near layered white wing */}
        <path
          d="M 126 92 C 122 56 144 26 168 28 C 166 42 158 50 168 52 C 162 64 154 70 162 74 C 152 86 138 94 126 92 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 136 74 Q 148 56 158 44" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />

        {/* Small coral feet tucked in flight */}
        <path d="M 140 111 L 132 118 M 146 111 L 138 119" stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" />

        {/* Gentle beak & olive branch */}
        <polygon points="194,71 205,74 194,78" fill="#f59e0b" {...ST_THIN} />
        <BirdEye cx={186} cy={72} r={2.5} />

        {/* Olive branch */}
        <path d="M 192 84 Q 218 76 244 60" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="212" cy="70" rx="7" ry="3.5" transform="rotate(-35 212 70)" fill="#22c55e" {...ST_THIN} />
        <ellipse cx="224" cy="78" rx="7" ry="3.5" transform="rotate(20 224 78)" fill="#4ade80" {...ST_THIN} />
        <ellipse cx="230" cy="58" rx="7" ry="3.5" transform="rotate(-40 230 58)" fill="#22c55e" {...ST_THIN} />
        <ellipse cx="242" cy="67" rx="6.5" ry="3.2" transform="rotate(15 242 67)" fill="#4ade80" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'duck': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Reeds & cattail on left */}
      <line x1="54" y1="142" x2="54" y2="48" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <rect x="50" y="56" width="8" height="24" rx="4" fill="#78350f" {...ST_THIN} />
      <path d="M 44 144 Q 36 106 42 84" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 64 144 Q 72 112 68 92" stroke="#22c55e" strokeWidth="2.6" strokeLinecap="round" />

      {/* Pond water & ripples */}
      <ellipse cx="156" cy="148" rx="116" ry="24" fill="#bae6fd" />
      <path d="M 78 152 Q 118 146 158 152 T 238 152" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 102 162 Q 144 157 186 162" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave-delay" opacity="0.65" />

      {/* Mallard duck floating */}
      <g className="vv-box vv-anim-float">
        {/* Upturned tail */}
        <path d="M 92 118 L 74 102 L 84 102 L 102 114 Z" fill="#1e293b" {...ST} />

        {/* Grey body + chestnut breast */}
        <path
          d="M 88 122 C 88 144 188 144 194 120 C 196 106 186 96 174 96 C 158 98 118 98 88 122 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <path
          d="M 160 100 C 178 96 194 106 192 122 C 188 134 172 138 158 136 C 164 124 166 110 160 100 Z"
          fill="#b45309"
          {...ST_THIN}
        />

        {/* Folded wing with blue speculum */}
        <path d="M 104 114 C 124 104 156 108 154 122 C 148 130 112 130 104 114 Z" fill="#94a3b8" {...ST_THIN} />
        <rect x="116" y="114" width="22" height="7" rx="3" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />

        {/* Emerald mallard head & white neck ring */}
        <path
          d="M 166 96 L 170 72 C 170 56 196 56 198 72 L 194 96 Z"
          fill="#059669"
          {...ST}
        />
        <path d="M 166 93 Q 180 97 194 93" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />

        {/* Flat yellow duck bill */}
        <path
          d="M 196 68 C 208 68 220 70 222 76 C 222 80 208 81 195 79 Z"
          fill="#fbbf24"
          {...ST}
        />
        <circle cx="206" cy="72" r="1" fill="#1e2f47" />
        <BirdEye cx={186} cy={69} r={2.6} />
      </g>
    </VocabSvgCanvas>
  ),

  'eagle': () => (
    <VocabSvgCanvas bg="#e8f1fc">
      {/* Distant snowy mountain peaks */}
      <polygon points="18,166 76,78 132,166" fill="#cbd5e1" />
      <polygon points="58,105 76,78 94,105 84,100 76,108 68,100" fill="#ffffff" />
      <polygon points="186,166 242,88 294,166" fill="#dbeafe" />
      <polygon points="224,113 242,88 259,113 248,108 242,115 235,108" fill="#ffffff" />

      {/* Craggy rock perch */}
      <path d="M 68 192 L 88 146 L 184 146 L 214 192 Z" fill="#94a3b8" {...ST} />
      <path d="M 88 146 L 136 146 L 122 192 L 68 192 Z" fill="#64748b" opacity="0.35" />

      {/* Bald Eagle */}
      <g>
        {/* White fanned tail */}
        <path d="M 102 128 L 70 162 L 98 168 L 122 136 Z" fill="#ffffff" {...ST} />

        {/* Yellow talons gripping rock */}
        <path d="M 136 136 L 134 148 M 128 148 L 142 148" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 158 136 L 158 148 M 151 148 L 166 148" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />

        {/* Dark brown powerful body & broad wing */}
        <path
          d="M 100 124 C 102 88 126 62 158 64 C 176 66 180 108 168 138 C 146 144 114 140 100 124 Z"
          fill="#5c3a21"
          {...ST}
        />
        <path
          d="M 98 124 C 104 86 136 72 156 82 C 160 108 136 132 98 124 Z"
          fill="#78350f"
          {...ST}
        />
        <path d="M 114 102 Q 134 94 146 98 M 110 114 Q 130 108 142 110" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />

        {/* Iconic snow-white feathered head & ruff */}
        <path
          d="M 134 68 C 136 42 154 30 176 34 C 190 36 192 56 184 68 L 176 76 L 166 70 L 156 78 L 146 70 L 134 74 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Large hooked golden raptor beak */}
        <path
          d="M 184 44 C 204 43 218 50 214 66 C 209 62 204 59 196 59 L 184 58 Z"
          fill="#fbbf24"
          {...ST}
        />
        <BirdEye cx={173} cy={49} r={2.6} iris="#fde047" />
        <line x1="165" y1="44" x2="179" y2="46" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'flamingo': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Shallow turquoise lagoon */}
      <ellipse cx="152" cy="166" rx="108" ry="15" fill="#99f6e4" />
      <path d="M 94 166 Q 152 161 210 166" stroke="#14b8a6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Long pink legs in classic figure-4 pose */}
      <line x1="146" y1="108" x2="146" y2="166" stroke="#f43f5e" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="146" cy="136" r="2.8" fill="#be123c" />
      <path
        d="M 154 108 L 122 132 L 146 136"
        fill="none"
        stroke="#fb7185"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* S-curved slender pink neck */}
      <path
        d="M 168 92 C 194 86 192 64 172 52 C 156 42 162 26 180 28"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="12.5"
        strokeLinecap="round"
      />
      <path
        d="M 168 92 C 194 86 192 64 172 52 C 156 42 162 26 180 28"
        fill="none"
        stroke="#fb7185"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Coral-pink body & black-tipped wing */}
      <path
        d="M 96 102 C 104 78 168 74 176 94 C 180 110 132 118 106 108 L 92 116 Z"
        fill="#fb7185"
        {...ST}
      />
      <path
        d="M 108 98 C 122 84 156 84 160 98 C 148 108 122 108 108 98 Z"
        fill="#f43f5e"
        {...ST_THIN}
      />
      <path d="M 108 98 L 96 110 L 114 105 Z" fill="#1e2f47" />

      {/* Flamingo head & downward-bent black-tipped beak */}
      <circle cx="182" cy="30" r="9.5" fill="#fb7185" {...ST} />
      <path
        d="M 190 27 C 202 27 209 34 207 47 C 202 47 198 41 196 36 L 189 35 Z"
        fill="#fecdd3"
        {...ST}
      />
      <path d="M 198 36 C 204 36 208 40 207 47 C 202 47 199 42 198 36 Z" fill="#1e2f47" />
      <BirdEye cx={184} cy={29} r={2.2} iris="#fef08a" />
    </VocabSvgCanvas>
  ),

  'goose': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={148} cy={164} rx={84} ry={9} />
      <path d="M 32 164 Q 152 156 272 164" stroke="#4ade80" strokeWidth="4" strokeLinecap="round" />

      {/* Orange webbed feet */}
      <path d="M 130 138 L 128 160 M 120 160 L 138 160" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 150 138 L 154 160 M 146 160 L 164 160" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />

      {/* Plump white domestic goose body & upright neck */}
      <path
        d="M 80 112 L 66 102 L 72 120 C 82 146 168 148 178 116 C 184 96 180 68 184 44 C 186 30 168 30 166 44 C 162 68 158 88 144 94 C 120 96 96 100 80 112 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 100 132 C 130 142 164 138 174 118 C 154 126 124 128 100 132 Z" fill="#e2e8f0" />

      {/* Wing feather contour */}
      <path
        d="M 98 110 C 118 98 152 102 152 118 C 144 128 108 128 98 110 Z"
        fill="#f8fafc"
        {...ST}
      />

      {/* Stout orange goose bill with basal knob */}
      <path
        d="M 183 34 C 187 30 192 34 195 37 L 214 42 C 215 46 206 49 183 47 Z"
        fill="#f97316"
        {...ST}
      />
      <BirdEye cx={178} cy={40} r={2.5} />
    </VocabSvgCanvas>
  ),

  'hawk': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Thermal soaring wind arcs */}
      <path d="M 34 138 Q 96 118 152 134" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 168 52 Q 224 38 272 56" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />

      {/* Soaring Red-tailed Hawk */}
      <g className="vv-box vv-anim-float">
        {/* Iconic rufous-red fanned tail */}
        <path
          d="M 136 112 L 106 154 Q 134 168 164 156 L 152 112 Z"
          fill="#ea580c"
          {...ST}
        />
        <path d="M 112 148 Q 135 158 159 150" stroke="#1e2f47" strokeWidth="2.6" fill="none" />

        {/* Left outstretched mottled wing */}
        <path
          d="M 138 86 C 102 62 66 48 34 56 L 44 64 L 36 72 L 48 78 L 44 86 C 76 86 108 96 134 106 Z"
          fill="#92400e"
          {...ST}
        />
        <path d="M 56 76 C 82 76 108 86 132 98 L 134 106 C 106 96 76 86 48 84 Z" fill="#fde68a" {...ST_THIN} />

        {/* Right outstretched mottled wing */}
        <path
          d="M 158 84 C 196 56 234 42 270 48 L 260 56 L 268 64 L 256 72 L 260 80 C 226 80 192 92 162 104 Z"
          fill="#92400e"
          {...ST}
        />
        <path d="M 248 70 C 220 70 192 82 164 96 L 162 104 C 192 92 224 80 256 78 Z" fill="#fde68a" {...ST_THIN} />

        {/* Cream chest with speckled brown belly band */}
        <ellipse cx="148" cy="96" rx="18" ry="24" fill="#fef3c7" {...ST} />
        <path d="M 136 98 L 138 103 M 144 100 L 145 105 M 152 100 L 153 105 M 159 97 L 158 102" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />

        {/* Hawk head & hooked beak */}
        <circle cx="150" cy="68" r="12" fill="#78350f" {...ST} />
        <path d="M 159 64 C 169 64 173 69 170 76 C 166 73 162 72 158 72 Z" fill="#fbbf24" {...ST_THIN} />
        <BirdEye cx={154} cy={66} r={2.3} iris="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  'hummingbird': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Tropical trumpet flower on right */}
      <path d="M 284 152 Q 268 112 248 86" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <path d="M 268 122 Q 286 116 290 128 Q 278 134 268 122 Z" fill="#22c55e" {...ST_THIN} />
      <g>
        <line x1="238" y1="80" x2="202" y2="76" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="201" cy="76" r="3" fill="#fbbf24" />
        <path
          d="M 248 84 L 220 56 C 212 64 212 74 224 78 L 214 96 C 224 104 236 98 248 84 Z"
          fill="#fb7185"
          {...ST}
        />
        <circle cx="246" cy="82" r="11" fill="#f43f5e" {...ST} />
      </g>

      {/* Hovering jewel hummingbird */}
      <g className="vv-box vv-anim-float">
        {/* Rapidly vibrating translucent wings */}
        <g className="vv-pivot vv-anim-shiver" style={{ transformOrigin: '126px 82px' }}>
          <path
            d="M 124 80 C 98 44 82 36 74 44 C 72 56 96 76 122 86 Z"
            fill="#93c5fd"
            opacity="0.72"
            {...ST_THIN}
          />
          <path
            d="M 128 78 C 114 40 102 28 94 34 C 90 46 108 68 126 82 Z"
            fill="#bfdbfe"
            opacity="0.82"
            {...ST_THIN}
          />
        </g>

        {/* Forked teal tail */}
        <path d="M 102 108 L 68 126 L 78 134 L 94 124 L 88 140 L 112 116 Z" fill="#0f766e" {...ST} />

        {/* Emerald green arched body & ruby throat */}
        <path
          d="M 98 110 C 110 124 146 116 154 92 C 160 76 160 62 146 62 C 134 62 128 74 116 86 C 106 96 96 104 98 110 Z"
          fill="#10b981"
          {...ST}
        />
        <path d="M 118 114 C 136 116 148 106 152 92 C 140 94 128 102 118 114 Z" fill="#d1fae5" />
        <path d="M 144 74 C 154 74 158 82 152 90 C 144 88 142 80 144 74 Z" fill="#f43f5e" {...ST_THIN} />

        {/* Needle-thin long beak sipping nectar */}
        <line x1="158" y1="72" x2="202" y2="76" stroke="#1e2f47" strokeWidth="2.5" strokeLinecap="round" />
        <BirdEye cx={149} cy={70} r={2.3} />
      </g>
    </VocabSvgCanvas>
  ),

  'kiwi (bird)': () => (
    <VocabSvgCanvas bg="#f1f8f3">
      <GroundShadow cx={148} cy={164} rx={86} ry={9} />
      <path d="M 28 164 Q 152 156 276 164" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />

      {/* Curled green forest fern frond on left */}
      <path
        d="M 52 162 C 44 132 48 102 64 92 C 74 86 78 98 68 102 C 62 104 62 96 66 96"
        fill="none"
        stroke="#16a34a"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M 48 138 L 38 132 M 48 124 L 38 118 M 52 110 L 44 102 M 50 134 L 60 130 M 52 120 L 62 116" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" />

      {/* Sturdy pale kiwi legs */}
      <path d="M 126 138 L 122 162 M 114 162 L 132 162" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 148 138 L 152 162 M 144 162 L 162 162" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />

      {/* Pear-shaped wingless fuzzy brown kiwi body & small head */}
      <path
        d="M 88 118 C 86 82 122 66 154 74 C 174 78 196 76 198 92 C 198 104 184 108 176 122 C 166 144 90 148 88 118 Z"
        fill="#854d0e"
        {...ST}
      />
      {/* Shaggy hair-like kiwi feather texture */}
      <path
        d="M 106 94 L 116 90 M 126 84 L 138 82 M 114 112 L 126 110 M 138 104 L 150 102 M 122 128 L 134 126 M 150 120 L 160 118"
        stroke="#ca8a04"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Signature extra-long slender downcurved ivory bill */}
      <path
        d="M 196 88 Q 226 98 248 134 Q 245 136 242 134 Q 220 102 194 95 Z"
        fill="#fde68a"
        {...ST_THIN}
      />
      <circle cx="242" cy="129" r="1.2" fill="#1e2f47" />
      <BirdEye cx={186} cy={88} r={2.5} />
    </VocabSvgCanvas>
  ),

  'ostrich': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Savanna horizon & grass */}
      <path d="M 0 156 Q 152 148 304 156 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 48 164 L 44 152 M 54 164 L 58 150 M 242 166 L 238 154 M 248 166 L 254 152" stroke="#ca8a04" strokeWidth="2.2" strokeLinecap="round" />
      <GroundShadow cx={142} cy={172} rx={58} ry={7} />

      {/* Long powerful two-toed ostrich legs */}
      <path d="M 130 114 L 122 144 L 116 170 L 128 170" fill="none" stroke="#dfa378" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 146 114 L 152 144 L 158 170 L 170 170" fill="none" stroke="#fbd3b4" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 130 114 L 122 144 L 116 170 L 128 170 M 146 114 L 152 144 L 158 170 L 170 170" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Long upright bare pinkish neck */}
      <path d="M 164 88 L 172 32" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
      <path d="M 164 88 L 172 32" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />

      {/* Fluffy white tail plumes */}
      <path d="M 96 94 C 74 84 68 102 82 108 C 76 116 90 120 102 110 Z" fill="#ffffff" {...ST} />

      {/* Big round jet-black feathered body + white wing plumes */}
      <ellipse cx="134" cy="98" rx="38" ry="25" fill="#1e293b" {...ST} />
      <path
        d="M 106 94 C 118 82 148 82 154 96 C 156 108 142 112 134 106 C 126 114 110 110 106 94 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Small head, big eye, flat beak */}
      <ellipse cx="174" cy="28" rx="11" ry="8.5" fill="#fbd3b4" {...ST} />
      <path d="M 183 26 L 198 29 L 183 33 Z" fill="#fbbf24" {...ST_THIN} />
      <BirdEye cx={175} cy={27} r={2.8} />
    </VocabSvgCanvas>
  ),

  'owl': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      <CrescentMoon cx={244} cy={42} r={17} />
      <StarFourPoint cx={58} cy={38} r={5} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={94} cy={64} r={4} fill="#bae6fd" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={206} cy={74} r={4.5} fill="#fef08a" className="vv-anim-twinkle-3" />

      {/* Sturdy night branch */}
      <path d="M 28 154 Q 148 146 282 156" stroke="#5c3a21" strokeWidth="9" strokeLinecap="round" />
      <path d="M 28 152 Q 148 144 282 154" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />

      {/* Perched wise owl */}
      <g>
        {/* Brown body & ear tufts */}
        <path
          d="M 110 52 L 106 30 L 126 42 Q 144 38 162 42 L 182 30 L 178 52 C 190 74 188 126 170 148 L 118 148 C 100 126 98 74 110 52 Z"
          fill="#92400e"
          {...ST}
        />

        {/* Folded dark wings */}
        <path d="M 105 80 C 96 102 100 130 116 142 C 118 118 116 96 105 80 Z" fill="#78350f" {...ST} />
        <path d="M 183 80 C 192 102 188 130 172 142 C 170 118 172 96 183 80 Z" fill="#78350f" {...ST} />

        {/* Speckled cream belly */}
        <ellipse cx="144" cy="116" rx="24" ry="28" fill="#fef3c7" {...ST_THIN} />
        <path
          d="M 132 102 L 136 106 L 140 102 M 148 102 L 152 106 L 156 102 M 128 116 L 132 120 L 136 116 M 140 116 L 144 120 L 148 116 M 152 116 L 156 120 L 160 116 M 136 130 L 140 134 L 144 130 M 148 130 L 152 134 L 156 130"
          stroke="#78350f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Pale double facial disc & huge golden eyes */}
        <circle cx="130" cy="64" r="16" fill="#fde68a" {...ST_THIN} />
        <circle cx="158" cy="64" r="16" fill="#fde68a" {...ST_THIN} />
        <circle cx="130" cy="64" r="10.5" fill="#fbbf24" {...ST_THIN} />
        <circle cx="158" cy="64" r="10.5" fill="#fbbf24" {...ST_THIN} />
        <circle cx="130" cy="64" r="5.5" fill="#0f172a" />
        <circle cx="158" cy="64" r="5.5" fill="#0f172a" />
        <circle cx="128" cy="62" r="2" fill="#ffffff" />
        <circle cx="156" cy="62" r="2" fill="#ffffff" />

        {/* Diamond beak & gripping claws */}
        <polygon points="144,68 139,76 144,83 149,76" fill="#f59e0b" {...ST_THIN} />
        <path d="M 128 146 L 128 154 M 134 146 L 134 154 M 154 146 L 154 154 M 160 146 L 160 154" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'parrot': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Tropical palm/monstera leaves */}
      <path d="M 24 46 Q 62 32 82 64 Q 46 72 24 46 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 278 62 Q 240 48 226 82 Q 258 88 278 62 Z" fill="#4ade80" {...ST_THIN} />
      <path d="M 52 138 L 254 118" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />

      {/* Scarlet Macaw Parrot */}
      <g>
        {/* Long streaming blue & scarlet tail feathers */}
        <path d="M 126 124 L 94 180 L 106 182 L 138 128 Z" fill="#2563eb" {...ST} />
        <path d="M 134 126 L 110 184 L 122 184 L 146 126 Z" fill="#ef4444" {...ST} />

        {/* Scarlet body & head */}
        <path
          d="M 122 126 C 118 96 120 34 152 32 C 174 30 178 58 172 88 C 168 110 158 128 122 126 Z"
          fill="#ef4444"
          {...ST}
        />

        {/* Tri-color macaw wing: red, yellow, royal blue */}
        <path d="M 118 72 C 138 68 154 84 148 112 C 138 126 116 116 118 72 Z" fill="#2563eb" {...ST} />
        <path d="M 118 72 C 138 68 152 80 150 96 C 136 102 122 96 118 72 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M 118 72 C 134 68 148 74 148 84 C 136 88 122 84 118 72 Z" fill="#dc2626" {...ST_THIN} />

        {/* White facial patch & curved hooked parrot beak */}
        <ellipse cx="160" cy="48" rx="9" ry="8" fill="#ffffff" {...ST_THIN} />
        <path
          d="M 169 40 C 186 40 194 50 188 64 C 184 58 178 55 170 55 Z"
          fill="#fef3c7"
          {...ST}
        />
        <path d="M 170 55 C 178 55 182 60 176 64 C 171 64 168 60 170 55 Z" fill="#1e2f47" />
        <BirdEye cx={161} cy={47} r={2.3} />

        {/* Gripping feet */}
        <path d="M 136 124 L 136 132 M 150 123 L 150 130" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'pelican': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Sea waves & wooden dock piling */}
      <rect x="0" y="152" width="304" height="40" fill="#7dd3fc" />
      <path d="M 24 162 Q 74 156 124 162 T 224 162 T 290 162" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <rect x="114" y="138" width="36" height="54" rx="3" fill="#b47b4c" {...ST} />
      <line x1="126" y1="142" x2="126" y2="188" stroke="#85532c" strokeWidth="2" />

      {/* Coastal Pelican */}
      <g>
        <path d="M 124 128 L 124 138 M 140 128 L 140 138" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" />

        {/* White body & grey-tipped wing */}
        <path
          d="M 74 114 L 62 106 L 68 122 C 80 140 154 140 162 114 C 166 96 160 66 164 46 C 166 32 144 32 144 48 C 142 68 138 86 124 90 C 102 92 86 100 74 114 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 88 108 C 108 98 138 102 140 116 C 130 126 98 124 88 108 Z" fill="#94a3b8" {...ST_THIN} />
        <path d="M 88 108 L 74 118 L 94 118 Z" fill="#475569" {...ST_THIN} />

        {/* Signature huge expandable orange throat pouch */}
        <path
          d="M 162 48 L 236 48 C 228 84 196 100 160 80 Z"
          fill="#fb923c"
          {...ST}
        />
        <path d="M 174 56 C 192 78 210 78 224 54" stroke="#f97316" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Long flat yellow upper mandible */}
        <path
          d="M 162 40 L 238 42 C 242 44 240 50 235 51 L 162 49 Z"
          fill="#fbbf24"
          {...ST}
        />
        <BirdEye cx={155} cy={43} r={2.4} />
      </g>
    </VocabSvgCanvas>
  ),

  'penguin': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Polar water & icebergs */}
      <polygon points="32,148 64,98 98,148" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
      <polygon points="222,148 252,108 280,148" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />
      <rect x="0" y="148" width="304" height="44" fill="#7dd3fc" />

      {/* Floating ice floe */}
      <polygon points="74,154 96,144 208,144 230,154 216,168 88,168" fill="#ffffff" {...ST} />
      <polygon points="88,168 216,168 230,154 208,158 96,158 74,154" fill="#bae6fd" />

      {/* Tuxedo Penguin */}
      <g>
        {/* Orange webbed feet */}
        <ellipse cx="136" cy="149" rx="10" ry="4.5" fill="#f97316" {...ST_THIN} />
        <ellipse cx="168" cy="149" rx="10" ry="4.5" fill="#f97316" {...ST_THIN} />

        {/* Flipper wings */}
        <path d="M 118 76 C 98 88 94 112 102 122 C 110 120 116 104 120 92 Z" fill="#0f172a" {...ST} />
        <path d="M 186 76 C 206 88 210 112 202 122 C 194 120 188 104 184 92 Z" fill="#0f172a" {...ST} />

        {/* Outer black tuxedo body & head */}
        <path
          d="M 118 136 C 114 102 120 34 152 34 C 184 34 190 102 186 136 C 184 148 120 148 118 136 Z"
          fill="#0f172a"
          {...ST}
        />

        {/* White belly + warm golden Emperor chest glow */}
        <path
          d="M 128 136 C 126 106 130 68 152 68 C 174 68 178 106 176 136 C 174 144 130 144 128 136 Z"
          fill="#ffffff"
        />
        <path d="M 134 78 C 142 68 162 68 170 78 C 164 88 140 88 134 78 Z" fill="#fde047" opacity="0.85" />

        {/* Eyes & orange diamond beak */}
        <circle cx="141" cy="54" r="3" fill="#ffffff" />
        <circle cx="141" cy="54" r="1.7" fill="#0f172a" />
        <circle cx="163" cy="54" r="3" fill="#ffffff" />
        <circle cx="163" cy="54" r="1.7" fill="#0f172a" />
        <polygon points="152,57 144,64 152,72 160,64" fill="#f97316" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'pigeon': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Plaza cobblestone lines */}
      <line x1="26" y1="156" x2="278" y2="156" stroke="#cbd5e1" strokeWidth="2.4" />
      <line x1="68" y1="156" x2="54" y2="176" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="152" y1="156" x2="152" y2="178" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="236" y1="156" x2="250" y2="176" stroke="#cbd5e1" strokeWidth="2" />
      <GroundShadow cx={148} cy={156} rx={68} ry={7} />

      {/* City Rock Pigeon */}
      <g>
        {/* Coral-red pigeon feet */}
        <path d="M 136 134 L 134 154 M 126 154 L 143 154" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 154 134 L 158 154 M 150 154 L 167 154" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />

        {/* Slate tail with black terminal band */}
        <path d="M 102 114 L 66 124 L 72 136 L 112 124 Z" fill="#64748b" {...ST} />
        <path d="M 66 124 L 74 122 L 80 134 L 72 136 Z" fill="#1e293b" />

        {/* Plump slate-grey pigeon body */}
        <path
          d="M 96 114 C 102 140 176 140 184 106 C 188 86 188 46 170 46 C 156 46 154 68 140 78 C 122 90 102 98 96 114 Z"
          fill="#94a3b8"
          {...ST}
        />

        {/* Iridescent green & purple neck shimmer */}
        <path d="M 154 68 C 168 66 182 72 182 84 C 170 86 156 80 154 68 Z" fill="#10b981" opacity="0.85" />
        <path d="M 152 80 C 166 80 182 84 182 94 C 168 96 154 90 152 80 Z" fill="#a855f7" opacity="0.78" />

        {/* Pearl-grey wing with TWO classic black wing bars */}
        <path
          d="M 104 106 C 122 88 156 92 158 112 C 150 126 114 126 104 106 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <path d="M 122 96 L 116 120" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 136 96 L 130 121" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />

        {/* White cere, dark slender beak, orange-red eye */}
        <polygon points="184,55 200,59 184,62" fill="#334155" {...ST_THIN} />
        <ellipse cx="186" cy="55" rx="3.5" ry="2.4" fill="#ffffff" {...ST_THIN} />
        <BirdEye cx={174} cy={55} r={2.2} iris="#f97316" />
      </g>
    </VocabSvgCanvas>
  ),

  'seagull': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Ocean horizon & rock pier */}
      <rect x="0" y="136" width="304" height="56" fill="#38bdf8" />
      <path d="M 22 148 Q 78 142 134 148 T 246 148" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 88 192 L 104 148 L 196 148 L 214 192 Z" fill="#cbd5e1" {...ST} />

      {/* Coastal Herring Gull */}
      <g>
        {/* Yellow webbed legs */}
        <path d="M 136 128 L 134 148 M 126 148 L 143 148" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <path d="M 156 128 L 158 148 M 150 148 L 167 148" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

        {/* Pure white head, chest, belly, tail */}
        <path
          d="M 80 112 L 64 114 L 72 124 C 92 136 176 136 184 104 C 188 86 188 42 168 42 C 152 42 150 66 136 76 C 114 86 94 98 80 112 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Pearl-grey mantle/wing with black & white wingtips */}
        <path
          d="M 68 112 C 92 84 136 74 158 88 C 158 106 124 118 68 112 Z"
          fill="#94a3b8"
          {...ST}
        />
        <path d="M 68 112 L 88 100 L 94 113 Z" fill="#1e293b" {...ST_THIN} />
        <circle cx="80" cy="108" r="2" fill="#ffffff" />

        {/* Stout yellow gull bill with iconic red gonys spot */}
        <path
          d="M 183 49 L 212 51 C 215 53 213 59 208 60 L 183 59 Z"
          fill="#fbbf24"
          {...ST}
        />
        <circle cx="205" cy="57.5" r="2.6" fill="#ef4444" />
        <BirdEye cx={173} cy={50} r={2.3} iris="#fef08a" />
      </g>
    </VocabSvgCanvas>
  ),

  'stork': () => (
    <VocabSvgCanvas bg="#eef8ff">
      {/* Shallow marsh water & reeds */}
      <ellipse cx="152" cy="168" rx="102" ry="13" fill="#bae6fd" />
      <path d="M 56 168 L 50 132 M 64 168 L 68 138 M 242 168 L 248 136" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />

      {/* Very long slender bright-red legs */}
      <line x1="138" y1="108" x2="134" y2="168" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="154" y1="108" x2="158" y2="168" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 126 168 L 142 168 M 150 168 L 166 168" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />

      {/* White Stork body, tall neck & black wing feathers */}
      <path
        d="M 94 102 C 102 118 168 118 176 94 C 180 78 178 52 182 34 C 184 22 166 22 166 36 C 164 56 160 74 148 78 C 124 78 102 86 94 102 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 82 112 C 98 92 138 86 154 96 C 146 110 112 116 82 112 Z"
        fill="#1e293b"
        {...ST}
      />

      {/* Long straight dagger-sharp red beak */}
      <polygon points="181,28 234,36 181,38" fill="#ef4444" {...ST} />
      <BirdEye cx={175} cy={31} r={2.3} />
    </VocabSvgCanvas>
  ),

  'swan': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Mirror-like blue lake + pink waterlily */}
      <ellipse cx="152" cy="152" rx="118" ry="22" fill="#93c5fd" />
      <path d="M 68 156 Q 134 150 200 156" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" className="vv-anim-wave" />
      <ellipse cx="238" cy="154" rx="14" ry="5" fill="#22c55e" {...ST_THIN} />
      <path d="M 232 152 L 235 144 L 238 150 L 242 143 L 245 152 Z" fill="#f472b6" {...ST_THIN} />

      {/* Gliding Mute Swan */}
      <g className="vv-box vv-anim-float">
        {/* Voluminous arched white wing plumes */}
        <path
          d="M 74 134 L 60 126 C 72 96 106 78 142 88 C 134 78 112 74 96 80 C 118 68 152 76 164 106 C 170 120 170 138 156 142 C 128 146 94 144 74 134 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 92 114 Q 122 98 148 112 M 88 126 Q 120 114 148 126" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Graceful S-curved slender white neck */}
        <path
          d="M 160 130 C 192 122 194 90 176 70 C 164 56 172 36 190 40"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="13.5"
          strokeLinecap="round"
        />
        <path
          d="M 160 130 C 192 122 194 90 176 70 C 164 56 172 36 190 40"
          fill="none"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Head, black mask/knob, and orange swan bill */}
        <circle cx="192" cy="43" r="9" fill="#ffffff" {...ST} />
        <polygon points="200,41 218,48 199,50" fill="#f97316" {...ST_THIN} />
        <circle cx="200" cy="41" r="3.2" fill="#1e2f47" />
        <line x1="193" y1="42" x2="200" y2="42" stroke="#1e2f47" strokeWidth="2.4" />
        <BirdEye cx={192} cy={42} r={2} />
      </g>
    </VocabSvgCanvas>
  ),

  'toucan': (uid) => (
    <VocabSvgCanvas bg="#ecfdf5">
      <defs>
        <linearGradient id={`${uid}-bill`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>

      {/* Rainforest foliage & perch */}
      <path d="M 18 58 Q 56 44 74 78 Q 38 86 18 58 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 286 116 Q 252 98 242 128 Q 268 136 286 116 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 38 144 L 266 144" stroke="#85532c" strokeWidth="7.5" strokeLinecap="round" />

      {/* Toco Toucan */}
      <g>
        {/* Black tail & red undertail patch */}
        <path d="M 106 132 L 70 168 L 86 174 L 120 136 Z" fill="#0f172a" {...ST} />
        <circle cx="112" cy="134" r="6" fill="#ef4444" />

        {/* Sleek jet-black body */}
        <path
          d="M 102 128 C 98 96 110 38 144 38 C 166 38 166 76 158 112 C 152 134 118 140 102 128 Z"
          fill="#0f172a"
          {...ST}
        />
        <path d="M 106 94 C 122 86 140 96 136 120 C 122 126 106 116 106 94 Z" fill="#1e293b" stroke="#334155" strokeWidth="1.6" />

        {/* Bright yellow-white throat bib */}
        <path
          d="M 134 44 C 154 42 162 56 160 84 C 146 88 134 78 134 58 Z"
          fill="#fef08a"
          {...ST_THIN}
        />
        <path d="M 136 81 Q 148 88 160 84" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Enormous curved orange-gold toucan bill with black tip */}
        <path
          d="M 158 42 C 204 38 238 50 244 72 C 216 74 186 72 159 68 Z"
          fill={`url(#${uid}-bill)`}
          {...ST}
        />
        <path d="M 224 52 C 236 56 242 63 244 72 C 234 73 226 73 222 65 Z" fill="#0f172a" />
        <line x1="159" y1="58" x2="238" y2="68" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Bright blue eye ring & blue feet */}
        <BirdEye cx={146} cy={54} r={2.6} iris="#3b82f6" />
        <path d="M 124 136 L 124 144 M 140 136 L 140 144" stroke="#3b82f6" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'vulture': () => (
    <VocabSvgCanvas bg="#fef9c3">
      {/* Desert saguaro cactus in background */}
      <g opacity="0.78">
        <line x1="58" y1="168" x2="58" y2="86" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
        <path d="M 58 128 L 42 128 L 42 104 M 58 118 L 74 118 L 74 96" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Sun-bleached dead tree branch */}
      <path d="M 78 148 Q 168 138 268 152" stroke="#a8a29e" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 198 143 L 222 126" stroke="#a8a29e" strokeWidth="4" strokeLinecap="round" />

      {/* Hunched desert vulture */}
      <g>
        <path d="M 142 134 L 142 144 M 160 134 L 160 144" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <path d="M 110 126 L 86 154 L 102 158 L 124 134 Z" fill="#1c1917" {...ST} />

        {/* High hunched dark-brown cloak of wings */}
        <path
          d="M 106 124 C 102 82 126 56 156 62 C 178 66 184 102 172 134 C 150 140 120 136 106 124 Z"
          fill="#292524"
          {...ST}
        />
        <path d="M 112 118 C 114 84 136 68 156 76 C 160 100 142 124 112 118 Z" fill="#44403c" {...ST_THIN} />

        {/* Bare curved pink-coral neck & bald head */}
        <path
          d="M 168 78 C 188 80 194 64 206 60"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 168 78 C 188 80 194 64 206 60"
          fill="none"
          stroke="#fb7185"
          strokeWidth="7.5"
          strokeLinecap="round"
        />

        {/* Fluffy cream feather ruff collar */}
        <path
          d="M 154 68 C 162 60 176 66 178 78 C 178 90 164 92 156 84 C 150 78 150 72 154 68 Z"
          fill="#fef3c7"
          {...ST}
        />

        {/* Bald head & ivory hooked beak */}
        <ellipse cx="208" cy="58" rx="10" ry="8.5" fill="#fb7185" {...ST} />
        <path d="M 216 54 C 228 54 234 60 230 69 C 225 65 221 63 216 63 Z" fill="#fef3c7" {...ST_THIN} />
        <BirdEye cx={210} cy={57} r={2.2} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Insects, bugs, and other small creatures (14 terms)
     ======================================================================== */

  'bug / bugs': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Large diagonal garden leaf */}
      <path
        d="M 38 156 C 58 76 146 34 256 42 C 242 124 166 164 38 156 Z"
        fill="#4ade80"
        {...ST}
      />
      <path d="M 42 154 Q 148 96 252 44" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M 96 126 L 86 96 M 144 100 L 132 68 M 192 74 L 182 50 M 120 114 L 154 126 M 168 88 L 202 98" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />

      {/* Bug 1: Little red ladybug on lower leaf */}
      <g transform="translate(96, 118) rotate(-25)">
        <line x1="-10" y1="-6" x2="10" y2="-6" stroke="#1e2f47" strokeWidth="2" />
        <line x1="-11" y1="2" x2="11" y2="2" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="0" cy="-9" r="4.5" fill="#1e2f47" />
        <circle cx="0" cy="0" r="9.5" fill="#ef4444" {...ST_THIN} />
        <line x1="0" y1="-9" x2="0" y2="9.5" stroke="#1e2f47" strokeWidth="1.5" />
        <circle cx="-4" cy="-2" r="1.8" fill="#1e2f47" />
        <circle cx="4" cy="-2" r="1.8" fill="#1e2f47" />
        <circle cx="-3" cy="4" r="1.6" fill="#1e2f47" />
        <circle cx="3" cy="4" r="1.6" fill="#1e2f47" />
      </g>

      {/* Bug 2: Green pentagonal shield bug under lens */}
      <g transform="translate(154, 88) rotate(-20)">
        <path d="M -14 -8 L 14 -8 M -16 2 L 16 2 M -13 11 L 13 11" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M -4 -16 L -8 -23 M 4 -16 L 8 -23" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="0,-17 11,-8 9,10 0,16 -9,10 -11,-8" fill="#84cc16" {...ST_THIN} />
        <polygon points="-8,-6 8,-6 0,7" fill="#15803d" {...ST_THIN} />
      </g>

      {/* Bug 3: Golden striped beetle bug on upper leaf */}
      <g transform="translate(204, 66) rotate(-25)">
        <path d="M -10 -4 L 10 -4 M -11 3 L 11 3" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="0" cy="0" rx="8" ry="10" fill="#fbbf24" {...ST_THIN} />
        <line x1="-3" y1="-9" x2="-3" y2="9" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="3" y1="-9" x2="3" y2="9" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="0" cy="-10" r="4" fill="#1e2f47" />
      </g>

      {/* Magnifying glass inspecting the bugs */}
      <line x1="186" y1="120" x2="234" y2="164" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <line x1="186" y1="120" x2="234" y2="164" stroke="#b47b4c" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="154" cy="88" r="42" fill="#e0f2fe" fillOpacity="0.28" stroke="#285bcc" strokeWidth="5" />
      <path d="M 124 70 A 32 32 0 0 1 148 56" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
    </VocabSvgCanvas>
  ),

  'insect / insects': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Entomology specimen board */}
      <rect x="34" y="18" width="236" height="156" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <circle cx="50" cy="34" r="3.5" fill="#94a3b8" />
      <circle cx="254" cy="34" r="3.5" fill="#94a3b8" />
      <circle cx="50" cy="158" r="3.5" fill="#94a3b8" />
      <circle cx="254" cy="158" r="3.5" fill="#94a3b8" />

      {/* Six jointed legs (3 symmetrical pairs from thorax) */}
      <g stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 112 72 L 88 58 L 74 44" />
        <path d="M 148 72 L 172 58 L 186 44" />
        <path d="M 110 82 L 82 84 L 68 94" />
        <path d="M 150 82 L 178 84 L 192 94" />
        <path d="M 112 92 L 88 112 L 76 134" />
        <path d="M 148 92 L 172 112 L 184 134" />
      </g>

      {/* Translucent veined insect wings */}
      <path d="M 116 78 C 84 68 68 96 76 116 C 86 124 108 106 118 88 Z" fill="#dbeafe" fillOpacity="0.82" {...ST_THIN} />
      <path d="M 144 78 C 176 68 192 96 184 116 C 174 124 152 106 142 88 Z" fill="#dbeafe" fillOpacity="0.82" {...ST_THIN} />

      {/* 1. Head + 2 antennae */}
      <path d="M 124 44 Q 116 28 106 26 M 136 44 Q 144 28 154 26" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="130" cy="52" rx="13" ry="10.5" fill="#38bdf8" {...ST} />
      <circle cx="119" cy="49" r="3.5" fill="#1e2f47" />
      <circle cx="141" cy="49" r="3.5" fill="#1e2f47" />

      {/* 2. Thorax */}
      <ellipse cx="130" cy="80" rx="17" ry="15" fill="#2563eb" {...ST} />

      {/* 3. Segmented Abdomen */}
      <ellipse cx="130" cy="126" rx="19" ry="28" fill="#1d4ed8" {...ST} />
      <path d="M 113 114 Q 130 118 147 114 M 112 126 Q 130 130 148 126 M 114 138 Q 130 142 146 138" stroke="#93c5fd" strokeWidth="2" fill="none" />

      {/* 3-body-segment callout badges on right */}
      <line x1="150" y1="52" x2="218" y2="52" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="230" cy="52" r="9" fill="#38bdf8" {...ST_THIN} />
      <line x1="162" y1="80" x2="218" y2="80" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="230" cy="80" r="9" fill="#2563eb" {...ST_THIN} />
      <line x1="156" y1="126" x2="218" y2="126" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="230" cy="126" r="9" fill="#1d4ed8" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'ant': () => (
    <VocabSvgCanvas bg="#fef9ec">
      {/* Sandy trail & small anthill mound in background */}
      <path d="M 18 158 Q 52 122 86 158 Z" fill="#d97706" opacity="0.35" />
      <ellipse cx="52" cy="129" rx="7" ry="2.5" fill="#78350f" opacity="0.45" />
      <rect x="0" y="152" width="304" height="40" fill="#fde68a" />
      <GroundShadow cx={152} cy={156} rx={78} ry={6} />

      {/* Six jointed ant legs */}
      <g stroke="#451a03" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 148 112 L 130 92 L 112 152" />
        <path d="M 156 114 L 146 132 L 136 154" />
        <path d="M 164 112 L 164 94 L 162 154" />
        <path d="M 170 114 L 180 132 L 184 154" />
        <path d="M 176 110 L 194 94 L 208 152" />
        <path d="M 180 112 L 202 128 L 222 150" />
      </g>

      {/* Segmented gaster, narrow petiole node, thorax, head */}
      <ellipse cx="102" cy="110" rx="26" ry="18" transform="rotate(-10 102 110)" fill="#7c2d12" {...ST} />
      <path d="M 88 96 Q 104 90 116 98" stroke="#fdba74" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.65" />
      <circle cx="134" cy="114" r="6" fill="#9a3412" {...ST} />
      <ellipse cx="162" cy="110" rx="20" ry="11" transform="rotate(-8 162 110)" fill="#9a3412" {...ST} />
      <ellipse cx="202" cy="98" rx="16" ry="13" transform="rotate(12 202 98)" fill="#7c2d12" {...ST} />

      {/* Elbowed antennae, mandibles & eye */}
      <path d="M 210 88 L 222 68 L 240 72 M 204 86 L 210 64 L 226 62" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 216 96 Q 228 94 226 102 M 216 104 Q 228 108 226 100" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <BirdEye cx={206} cy={95} r={2.6} />

      {/* Leaf piece carried by ant */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 224 98 C 216 64 244 42 272 52 C 268 82 246 102 224 98 Z"
          fill="#22c55e"
          {...ST}
        />
        <path d="M 226 96 Q 248 74 268 54" stroke="#15803d" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'bee': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <clipPath id={`${uid}-bee-body`}>
          <ellipse cx="158" cy="106" rx="38" ry="25" />
        </clipPath>
      </defs>

      {/* Golden honeycomb cells in upper-left */}
      <g fill="#fbbf24" stroke="#d97706" strokeWidth="2" strokeLinejoin="round">
        <polygon points="56,28 70,36 70,52 56,60 42,52 42,36" />
        <polygon points="84,28 98,36 98,52 84,60 70,52 70,36" />
        <polygon points="70,52 84,60 84,76 70,84 56,76 56,60" fill="#f59e0b" />
        <polygon points="98,52 112,60 112,76 98,84 84,76 84,60" />
      </g>

      {/* Daisy flower in bottom-right */}
      <g>
        <line x1="246" y1="192" x2="246" y2="152" stroke="#16a34a" strokeWidth="3.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="246"
            cy="134"
            rx="5.5"
            ry="13"
            transform={`rotate(${deg} 246 148)`}
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="246" cy="148" r="8" fill="#f59e0b" {...ST_THIN} />
      </g>

      {/* Hovering Honeybee */}
      <g className="vv-box vv-anim-float">
        {/* Little bee legs */}
        <path d="M 144 128 L 138 142 M 160 130 L 158 144 M 176 128 L 180 142" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />

        {/* Translucent veined wings */}
        <ellipse cx="148" cy="68" rx="16" ry="24" transform="rotate(-24 148 68)" fill="#dbeafe" fillOpacity="0.88" {...ST} />
        <ellipse cx="168" cy="68" rx="15" ry="23" transform="rotate(18 168 68)" fill="#eff6ff" fillOpacity="0.92" {...ST} />

        {/* Stinger */}
        <polygon points="120,102 108,106 120,110" fill="#1e2f47" />

        {/* Striped plump bee body */}
        <g clipPath={`url(#${uid}-bee-body)`}>
          <rect x="116" y="78" width="84" height="56" fill="#facc15" />
          <rect x="128" y="78" width="12" height="56" fill="#1e2f47" />
          <rect x="152" y="78" width="13" height="56" fill="#1e2f47" />
          <rect x="177" y="78" width="11" height="56" fill="#1e2f47" />
        </g>
        <ellipse cx="158" cy="106" rx="38" ry="25" fill="none" {...ST} />

        {/* Cute bee head & antennae */}
        <circle cx="196" cy="102" r="16" fill="#facc15" {...ST} />
        <path d="M 200 86 Q 204 72 214 72 M 192 86 Q 194 70 202 68" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <BirdEye cx={202} cy={99} r={2.8} />
        <path d="M 199 108 Q 204 112 208 108" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'beetle': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={166} rx={58} ry={8} />

      {/* Six sturdy spiny beetle legs */}
      <g stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 120 72 L 94 56 L 82 40" />
        <path d="M 184 72 L 210 56 L 222 40" />
        <path d="M 114 102 L 82 100 L 68 112" />
        <path d="M 190 102 L 222 100 L 236 112" />
        <path d="M 118 130 L 92 148 L 80 168" />
        <path d="M 186 130 L 212 148 L 224 168" />
      </g>

      {/* Beetle head & impressive forked stag/rhino horn */}
      <path
        d="M 144 52 C 138 36 128 28 134 18 L 142 26 L 148 20 L 150 42 M 160 52 C 166 36 176 28 170 18 L 162 26 L 156 20 L 154 42"
        fill="#1e293b"
        {...ST_THIN}
      />
      <ellipse cx="152" cy="52" rx="16" ry="11" fill="#0f172a" {...ST} />

      {/* Armored pronotum thorax */}
      <path
        d="M 118 82 C 114 60 128 50 152 50 C 176 50 190 60 186 82 Z"
        fill="#115e59"
        {...ST}
      />

      {/* Domed metallic emerald elytra (hard wing cases) */}
      <path
        d="M 114 82 L 190 82 C 194 126 180 158 152 160 C 124 158 110 126 114 82 Z"
        fill="#0d9488"
        {...ST}
      />
      <polygon points="145,82 159,82 152,94" fill="#115e59" {...ST_THIN} />
      <line x1="152" y1="94" x2="152" y2="160" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 126 94 C 122 114 126 134 134 144" stroke="#99f6e4" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'butterfly': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Purple blossoms below */}
      <circle cx="64" cy="166" r="12" fill="#c084fc" opacity="0.55" />
      <circle cx="242" cy="162" r="14" fill="#f472b6" opacity="0.45" />

      <g className="vv-box vv-anim-float">
        {/* Left forewing & hindwing */}
        <path
          d="M 148 86 C 118 40 74 26 56 44 C 44 58 62 94 108 98 C 72 106 68 138 92 150 C 114 160 138 140 148 112 Z"
          fill="#1e2f47"
          {...ST}
        />
        <path d="M 142 84 C 116 48 80 38 66 52 C 58 62 74 88 116 92 Z" fill="#f97316" />
        <path d="M 142 106 C 122 104 86 110 88 134 C 90 144 122 146 142 114 Z" fill="#fbbf24" />
        <line x1="142" y1="88" x2="74" y2="66" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="142" y1="92" x2="88" y2="82" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="58" cy="52" r="2.5" fill="#ffffff" />
        <circle cx="62" cy="66" r="2.2" fill="#ffffff" />
        <circle cx="82" cy="138" r="2.4" fill="#ffffff" />

        {/* Right forewing & hindwing */}
        <path
          d="M 156 86 C 186 40 230 26 248 44 C 260 58 242 94 196 98 C 232 106 236 138 212 150 C 190 160 166 140 156 112 Z"
          fill="#1e2f47"
          {...ST}
        />
        <path d="M 162 84 C 188 48 224 38 238 52 C 246 62 230 88 188 92 Z" fill="#f97316" />
        <path d="M 162 106 C 182 104 218 110 216 134 C 214 144 182 146 162 114 Z" fill="#fbbf24" />
        <line x1="162" y1="88" x2="230" y2="66" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="162" y1="92" x2="216" y2="82" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="246" cy="52" r="2.5" fill="#ffffff" />
        <circle cx="242" cy="66" r="2.2" fill="#ffffff" />
        <circle cx="222" cy="138" r="2.4" fill="#ffffff" />

        {/* Slender body & clubbed antennae */}
        <path d="M 149 62 Q 138 36 126 32 M 155 62 Q 166 36 178 32" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="126" cy="32" r="3" fill="#1e2f47" />
        <circle cx="178" cy="32" r="3" fill="#1e2f47" />
        <ellipse cx="152" cy="98" rx="5.5" ry="34" fill="#1e2f47" />
        <circle cx="152" cy="62" r="6.5" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'caterpillar': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Green leaf with semicircular munch bites */}
      <path
        d="M 28 148 C 68 122 148 122 204 128 A 10 10 0 0 0 222 130 A 9 9 0 0 0 238 132 L 274 142 C 228 168 98 170 28 148 Z"
        fill="#16a34a"
        {...ST}
      />
      <path d="M 38 148 Q 154 146 266 142" stroke="#14532d" strokeWidth="2.2" fill="none" />

      {/* Segmented arched green caterpillar */}
      <g className="vv-box vv-anim-wave">
        {[
          [74, 122, 13, '#22c55e'],
          [94, 112, 14, '#4ade80'],
          [112, 94, 14.5, '#22c55e'],
          [134, 84, 15, '#4ade80'],
          [156, 92, 15, '#22c55e'],
          [174, 110, 15, '#4ade80'],
        ].map(([cx, cy, r, fill], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy + r} r="3.5" fill="#15803d" {...ST_THIN} />
            <circle cx={cx} cy={cy} r={r} fill={fill} {...ST} />
            <circle cx={cx} cy={cy - 4} r="3.2" fill="#fde047" />
          </g>
        ))}

        {/* Cheerful caterpillar head */}
        <path d="M 194 92 L 190 76 M 204 92 L 210 76" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="190" cy="76" r="3" fill="#f59e0b" />
        <circle cx="210" cy="76" r="3" fill="#f59e0b" />
        <circle cx="198" cy="108" r="16.5" fill="#86efac" {...ST} />
        <BirdEye cx={204} cy={104} r={2.8} />
        <path d="M 200 113 Q 205 117 210 113" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'cockroach': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Tile floor lines */}
      <line x1="0" y1="56" x2="304" y2="56" stroke="#e2e8f0" strokeWidth="1.8" />
      <line x1="0" y1="136" x2="304" y2="136" stroke="#e2e8f0" strokeWidth="1.8" />
      <line x1="96" y1="0" x2="96" y2="192" stroke="#e2e8f0" strokeWidth="1.8" />
      <line x1="208" y1="0" x2="208" y2="192" stroke="#e2e8f0" strokeWidth="1.8" />

      {/* Six spiny cockroach legs & rear cerci */}
      <g stroke="#7c2d12" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 164 82 L 176 58 L 194 46" />
        <path d="M 164 110 L 176 134 L 194 146" />
        <path d="M 138 80 L 132 52 L 116 42" />
        <path d="M 138 112 L 132 140 L 116 150" />
        <path d="M 112 84 L 92 58 L 70 52" />
        <path d="M 112 108 L 92 134 L 70 140" />
        <line x1="82" y1="90" x2="68" y2="82" />
        <line x1="82" y1="102" x2="68" y2="110" />
      </g>

      {/* Extra-long sweeping whip antennae */}
      <path d="M 196 90 C 224 78 244 62 268 46" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 196 102 C 224 114 244 130 268 146" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Glossy flattened oval reddish-brown wing cases */}
      <ellipse cx="130" cy="96" rx="48" ry="24" fill="#9a3412" {...ST} />
      <path d="M 84 96 Q 130 104 174 96" stroke="#451a03" strokeWidth="1.8" fill="none" />
      <path d="M 98 84 Q 132 78 158 84" stroke="#fdba74" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* Shield-shaped pronotum & head */}
      <ellipse cx="192" cy="96" rx="10" ry="9" fill="#451a03" {...ST} />
      <ellipse cx="176" cy="96" rx="16" ry="20" fill="#b45309" {...ST} />
      <ellipse cx="176" cy="96" rx="10" ry="13" fill="#7c2d12" />
    </VocabSvgCanvas>
  ),

  'ladybug / ladybird (often UK)': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Lush green leaf & sparkling dewdrop */}
      <path
        d="M 22 172 C 42 74 138 22 276 28 C 262 128 172 176 22 172 Z"
        fill="#22c55e"
        {...ST}
      />
      <path d="M 28 168 Q 150 96 270 32" stroke="#15803d" strokeWidth="3" fill="none" />
      <circle cx="236" cy="128" r="9" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
      <circle cx="233" cy="125" r="2.5" fill="#ffffff" />

      {/* Close-up Scarlet Ladybug */}
      <g transform="translate(148, 96) rotate(-32)">
        {/* Six little black legs & short antennae */}
        <g stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M -28 -20 L -48 -30" />
          <path d="M 28 -20 L 48 -30" />
          <path d="M -36 4 L -56 4" />
          <path d="M 36 4 L 56 4" />
          <path d="M -28 28 L -46 40" />
          <path d="M 28 28 L 46 40" />
          <path d="M -8 -50 L -16 -62 M 8 -50 L 16 -62" strokeWidth="2.4" />
        </g>

        {/* Black head & white-spotted pronotum */}
        <circle cx="0" cy="-44" r="12" fill="#1e2f47" />
        <path d="M -28 -20 C -28 -42 28 -42 28 -20 Z" fill="#1e2f47" {...ST} />
        <circle cx="-13" cy="-28" r="5" fill="#ffffff" />
        <circle cx="13" cy="-28" r="5" fill="#ffffff" />

        {/* Domed scarlet shell with 7 black spots */}
        <circle cx="0" cy="8" r="40" fill="#ef4444" {...ST} />
        <line x1="0" y1="-32" x2="0" y2="48" stroke="#1e2f47" strokeWidth="2.6" />
        <circle cx="0" cy="-14" r="6.5" fill="#1e2f47" />
        <circle cx="-20" cy="-2" r="6.5" fill="#1e2f47" />
        <circle cx="20" cy="-2" r="6.5" fill="#1e2f47" />
        <circle cx="-22" cy="20" r="6" fill="#1e2f47" />
        <circle cx="22" cy="20" r="6" fill="#1e2f47" />
        <circle cx="-10" cy="34" r="4.5" fill="#1e2f47" />
        <circle cx="10" cy="34" r="4.5" fill="#1e2f47" />
        <path d="M -28 -6 A 30 30 0 0 1 -12 -22" stroke="#fecaca" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  'locust': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Wheat stalks & sandy ground */}
      <path d="M 24 156 Q 152 148 280 156" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
      <g stroke="#eab308" strokeWidth="2.4" strokeLinecap="round">
        <line x1="48" y1="156" x2="62" y2="44" />
        <ellipse cx="56" cy="54" rx="4" ry="7" transform="rotate(-25 56 54)" fill="#facc15" />
        <ellipse cx="64" cy="64" rx="4" ry="7" transform="rotate(25 64 64)" fill="#facc15" />
        <ellipse cx="54" cy="72" rx="4" ry="7" transform="rotate(-25 54 72)" fill="#facc15" />
      </g>
      <GroundShadow cx={154} cy={156} rx={74} ry={7} />

      {/* Front & middle walking legs */}
      <path d="M 192 114 L 206 134 L 216 154 M 172 116 L 176 136 L 182 154" stroke="#65a30d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Segmented abdomen & long mottled locust forewing */}
      <path d="M 88 118 C 110 130 156 128 172 114 L 168 98 C 138 98 106 104 88 118 Z" fill="#eab308" {...ST} />
      <path
        d="M 68 114 C 98 90 144 86 174 94 L 170 112 C 136 114 96 120 68 114 Z"
        fill="#a16207"
        {...ST}
      />
      <path d="M 92 106 L 100 105 M 114 102 L 122 101 M 136 100 L 144 100" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />

      {/* Huge muscular hind jumping leg (femur + spiny tibia) */}
      <path
        d="M 156 114 C 136 92 114 66 102 58 C 94 54 92 64 102 76 C 118 96 138 114 150 120 Z"
        fill="#84cc16"
        {...ST}
      />
      <path d="M 98 62 L 126 148 L 142 152" stroke="#a16207" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Saddle pronotum, chewing head & antennae */}
      <path d="M 168 84 L 196 82 L 196 114 L 170 114 Z" fill="#65a30d" {...ST} />
      <path d="M 194 82 C 214 80 220 94 214 116 C 204 120 194 116 194 102 Z" fill="#84cc16" {...ST} />
      <path d="M 210 82 Q 222 62 238 56 M 206 82 Q 214 62 226 54" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="208" cy="92" rx="4" ry="5.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'mosquito': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={160} rx={84} ry={6} />

      {/* Six very long spindly stilt legs */}
      <g stroke="#334155" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 154 98 L 126 64 L 88 158 L 76 158" />
        <path d="M 158 100 L 138 78 L 114 160 L 104 160" />
        <path d="M 166 100 L 160 124 L 154 160 L 164 160" />
        <path d="M 170 98 L 178 122 L 184 160 L 194 160" />
        <path d="M 176 96 L 204 68 L 222 158 L 234 158" />
        <path d="M 174 98 L 196 82 L 208 158 L 218 158" />
      </g>

      {/* Banded mosquito abdomen with crimson hint */}
      <path
        d="M 92 108 C 110 92 140 88 156 94 C 154 108 122 118 92 108 Z"
        fill="#ef4444"
        {...ST}
      />
      <path d="M 108 100 L 110 112 M 122 96 L 124 110 M 136 93 L 138 106" stroke="#f8fafc" strokeWidth="3" />

      {/* Narrow translucent wings */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="134" cy="68" rx="32" ry="8" transform="rotate(22 134 68)" fill="#dbeafe" fillOpacity="0.85" {...ST_THIN} />
        <ellipse cx="140" cy="62" rx="28" ry="7" transform="rotate(28 140 62)" fill="#eff6ff" fillOpacity="0.85" {...ST_THIN} />
      </g>

      {/* Humped thorax, small head & long needle proboscis */}
      <ellipse cx="168" cy="88" rx="16" ry="12" fill="#475569" {...ST} />
      <circle cx="188" cy="90" r="8.5" fill="#334155" {...ST} />
      <path d="M 192 82 Q 202 68 214 68 M 188 82 Q 196 66 206 64" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <line x1="195" y1="94" x2="242" y2="128" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="190" cy="89" r="3" fill="#0f172a" />
    </VocabSvgCanvas>
  ),

  'moth': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Warm glowing night lamp halo at top */}
      <circle cx="152" cy="24" r="34" fill="#fef08a" opacity="0.22" className="vv-box vv-anim-rays" />
      <circle cx="152" cy="24" r="12" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
      <StarFourPoint cx={48} cy={52} r={4.5} fill="#bae6fd" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={46} r={5} fill="#fef08a" className="vv-anim-twinkle-2" />

      {/* Nocturnal Emperor Moth */}
      <g className="vv-box vv-anim-float">
        {/* Velvety dusty-ochre & taupe wings */}
        <path
          d="M 144 92 C 108 62 66 56 50 76 C 42 88 68 114 102 116 C 78 128 84 156 110 160 C 128 162 142 146 146 128 Z"
          fill="#b45309"
          {...ST}
        />
        <path
          d="M 160 92 C 196 62 238 56 254 76 C 262 88 236 114 202 116 C 226 128 220 156 194 160 C 176 162 162 146 158 128 Z"
          fill="#b45309"
          {...ST}
        />
        <path d="M 56 80 C 66 96 86 108 112 110 M 248 80 C 238 96 218 108 192 110" stroke="#fde68a" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Four concentric eyespots */}
        {[
          [92, 90, 11],
          [212, 90, 11],
          [114, 138, 8.5],
          [190, 138, 8.5],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={r} fill="#fde68a" {...ST_THIN} />
            <circle cx={cx} cy={cy} r={r * 0.65} fill="#38bdf8" />
            <circle cx={cx} cy={cy} r={r * 0.35} fill="#1e2f47" />
          </g>
        ))}

        {/* Feathery comb-like pectinate antennae */}
        <path d="M 146 78 Q 134 58 118 54 M 138 68 L 130 72 M 132 62 L 124 66 M 126 58 L 118 62" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M 158 78 Q 170 58 186 54 M 166 68 L 174 72 M 172 62 L 180 66 M 178 58 L 186 62" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        {/* Plump fuzzy moth body */}
        <ellipse cx="152" cy="112" rx="12" ry="30" fill="#fde68a" {...ST} />
        <ellipse cx="152" cy="84" rx="11" ry="9" fill="#fef3c7" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'snail': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <path d="M 24 152 L 280 152" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      {/* Silvery slime shimmer trail */}
      <path d="M 38 150 L 106 150" stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round" opacity="0.75" />

      {/* Soft cream-gold snail foot, head & eye stalks */}
      <path d="M 212 104 L 222 68 M 220 106 L 236 74" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="222" cy="66" r="4.5" fill="#fde68a" {...ST_THIN} />
      <circle cx="222" cy="66" r="2" fill="#1e2f47" />
      <circle cx="236" cy="72" r="4.5" fill="#fde68a" {...ST_THIN} />
      <circle cx="236" cy="72" r="2" fill="#1e2f47" />
      <path d="M 228 122 L 240 120 M 226 128 L 238 130" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

      <path
        d="M 74 148 C 92 134 176 136 196 122 C 204 114 202 96 218 98 C 232 100 232 126 226 142 C 222 150 96 152 74 148 Z"
        fill="#fde68a"
        {...ST}
      />

      {/* Spiral cinnamon-amber snail shell */}
      <circle cx="138" cy="100" r="40" fill="#d97706" {...ST} />
      <path
        d="M 178 100 A 34 34 0 1 0 110 122 A 24 24 0 1 0 158 88 A 15 15 0 1 0 128 106 A 7 7 0 1 0 143 98"
        fill="none"
        stroke="#78350f"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M 110 76 A 32 32 0 0 1 142 66" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'spider': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Geometric radial orb web */}
      <g stroke="#94a3b8" strokeWidth="1.5" opacity="0.72">
        <line x1="152" y1="0" x2="152" y2="192" />
        <line x1="36" y1="96" x2="268" y2="96" />
        <line x1="68" y1="18" x2="236" y2="174" />
        <line x1="236" y1="18" x2="68" y2="174" />
        <polygon points="152,24 204,44 228,96 204,148 152,168 100,148 76,96 100,44" fill="none" />
        <polygon points="152,48 186,62 202,96 186,130 152,144 118,130 102,96 118,62" fill="none" />
      </g>
      <line x1="152" y1="0" x2="152" y2="74" stroke="#475569" strokeWidth="2.2" />

      {/* Eight-legged orb-weaver spider */}
      <g className="vv-box vv-anim-float">
        <g stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* 4 Left legs */}
          <path d="M 142 106 L 112 78 L 92 58" />
          <path d="M 140 112 L 106 96 L 84 94" />
          <path d="M 140 118 L 108 118 L 88 130" />
          <path d="M 143 122 L 118 142 L 104 162" />
          {/* 4 Right legs */}
          <path d="M 162 106 L 192 78 L 212 58" />
          <path d="M 164 112 L 198 96 L 220 94" />
          <path d="M 164 118 L 196 118 L 216 130" />
          <path d="M 161 122 L 186 142 L 200 162" />
        </g>

        {/* Abdomen & cephalothorax */}
        <circle cx="152" cy="90" r="19" fill="#1e293b" {...ST} />
        <polygon points="152,80 158,89 152,98 146,89" fill="#ef4444" />
        <circle cx="152" cy="116" r="11" fill="#0f172a" {...ST} />
        <circle cx="148" cy="121" r="1.8" fill="#ffffff" />
        <circle cx="156" cy="121" r="1.8" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Body parts and nesting (5 terms)
     ======================================================================== */

  'beak': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted bird head context on left */}
      <path
        d="M 24 164 C 34 94 64 42 118 44 C 142 44 156 58 156 76 L 154 116 C 140 132 118 148 112 164 Z"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <BirdEye cx={124} cy={76} r={3.6} />

      {/* Focal highlight ring & arrow on the BEAK */}
      <circle cx="198" cy="96" r="48" fill="#fef3c7" opacity="0.55" />
      <circle cx="198" cy="96" r="48" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="6 5" />
      <DirectionArrow x1={264} y1={42} x2={226} y2={68} color="#ef4444" width={3.4} />

      {/* Vivid golden-amber upper & lower beak mandibles */}
      <path
        d="M 152 68 C 192 66 226 78 238 102 C 212 100 182 98 152 96 Z"
        fill="#fbbf24"
        {...ST}
      />
      <path
        d="M 152 96 C 180 98 206 100 222 106 C 204 116 176 116 152 112 Z"
        fill="#f59e0b"
        {...ST}
      />
      <ellipse cx="172" cy="80" rx="4.5" ry="2.2" transform="rotate(8 172 80)" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'claw(s)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wooden branch context */}
      <rect x="34" y="138" width="236" height="24" rx="12" fill="#b47b4c" {...ST} />

      {/* Muted scaly lower leg descending from top */}
      <path d="M 136 16 L 140 90 L 164 90 L 168 16 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.2" />
      <path d="M 140 42 Q 152 48 164 42 M 140 60 Q 152 66 164 60 M 140 78 Q 152 84 164 78" stroke="#64748b" strokeWidth="1.8" fill="none" />

      {/* Golden toes spreading over branch */}
      <path
        d="M 142 88 Q 112 96 98 122 L 108 128 Q 124 108 148 102 L 148 124 L 160 124 L 160 102 Q 184 108 200 128 L 210 122 Q 196 96 166 88 Z"
        fill="#fde68a"
        {...ST}
      />

      {/* Focal callout rings & arrows on the sharp curved CLAWS */}
      <circle cx="94" cy="138" r="20" fill="#fee2e2" opacity="0.65" />
      <circle cx="154" cy="140" r="20" fill="#fee2e2" opacity="0.65" />
      <circle cx="214" cy="138" r="20" fill="#fee2e2" opacity="0.65" />
      <DirectionArrow x1={54} y1={94} x2={82} y2={122} color="#ef4444" width={3.2} />
      <DirectionArrow x1={250} y1={94} x2={226} y2={122} color="#ef4444" width={3.2} />

      {/* Three razor-sharp hooked dark talons */}
      <path d="M 98 122 C 84 134 84 150 96 156 C 94 144 98 134 108 128 Z" fill="#0f172a" {...ST_THIN} />
      <path d="M 148 124 C 146 138 150 152 160 156 C 156 144 156 134 160 124 Z" fill="#0f172a" {...ST_THIN} />
      <path d="M 210 122 C 224 134 224 150 212 156 C 214 144 210 134 200 128 Z" fill="#0f172a" {...ST_THIN} />
      <StarFourPoint cx={92} cy={156} r={5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={156} r={5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'feather / feathers': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-f1`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id={`${uid}-f2`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="60%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>

      {/* Primary cobalt-turquoise quill feather */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 76 142 C 74 106 98 76 124 62 L 118 72 C 142 46 176 28 206 28 C 206 58 188 92 160 116 L 168 106 C 142 132 112 148 76 142 Z"
          fill={`url(#${uid}-f1)`}
          {...ST}
        />
        <path d="M 56 162 Q 128 96 202 32" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <path d="M 56 162 Q 128 96 202 32" stroke="#1e2f47" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Secondary warm coral-amber feather */}
      <g className="vv-box vv-anim-float-delay">
        <path
          d="M 176 152 C 176 124 196 98 220 86 L 216 94 C 232 78 252 68 268 70 C 268 92 252 118 232 136 C 214 150 194 156 176 152 Z"
          fill={`url(#${uid}-f2)`}
          {...ST}
        />
        <path d="M 162 166 Q 214 118 264 74" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M 162 166 Q 214 118 264 74" stroke="#1e2f47" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'wings': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted central bird body context */}
      <path d="M 144 126 L 134 156 L 170 156 L 160 126 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <ellipse cx="152" cy="100" rx="16" ry="28" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="152" cy="64" r="11" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.2" />
      <polygon points="152,50 148,56 156,56" fill="#94a3b8" />

      {/* Focal callout arrows highlighting BOTH wings */}
      <DirectionArrow x1={68} y1={34} x2={84} y2={56} color="#ef4444" width={3} />
      <DirectionArrow x1={236} y1={34} x2={220} y2={56} color="#ef4444" width={3} />

      {/* Magnificent wide-outstretched saturated blue WINGS */}
      <g className="vv-box vv-anim-float">
        {/* Left wing */}
        <path
          d="M 136 86 C 98 54 56 44 22 60 C 26 74 38 80 30 88 C 38 98 52 100 46 108 C 68 118 104 118 136 108 Z"
          fill="#3b82f6"
          {...ST}
        />
        <path d="M 136 86 C 104 62 68 54 38 66 C 58 82 98 92 136 96 Z" fill="#1d4ed8" {...ST_THIN} />

        {/* Right wing */}
        <path
          d="M 168 86 C 206 54 248 44 282 60 C 278 74 266 80 274 88 C 266 98 252 100 258 108 C 236 118 200 118 168 108 Z"
          fill="#3b82f6"
          {...ST}
        />
        <path d="M 168 86 C 200 62 236 54 266 66 C 246 82 206 92 168 96 Z" fill="#1d4ed8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'nest': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Y-fork tree branch & green leaves */}
      <path d="M 18 162 Q 112 138 286 150" stroke="#78350f" strokeWidth="10" strokeLinecap="round" />
      <path d="M 112 144 Q 186 122 268 74" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
      <path d="M 248 84 Q 262 64 278 70 Q 268 90 248 84 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 64 150 Q 48 132 62 122 Q 78 134 64 150 Z" fill="#4ade80" {...ST_THIN} />

      {/* Cozy inner hollow + three speckled Robin's-egg-blue eggs */}
      <ellipse cx="152" cy="100" rx="54" ry="18" fill="#5c3a21" {...ST} />
      {[
        [130, 98, -14],
        [152, 94, 4],
        [174, 98, 16],
      ].map(([cx, cy, rot], idx) => (
        <g key={idx} transform={`rotate(${rot} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx="12.5" ry="16" fill="#7dd3fc" {...ST} />
          <circle cx={cx - 4} cy={cy - 4} r="1.5" fill="#0369a1" />
          <circle cx={cx + 3} cy={cy + 2} r="1.3" fill="#0369a1" />
          <circle cx={cx - 2} cy={cy + 5} r="1.2" fill="#0369a1" />
          <ellipse cx={cx - 4} cy={cy - 6} rx="2.2" ry="4" fill="#ffffff" opacity="0.7" />
        </g>
      ))}

      {/* Woven twig nest bowl */}
      <path
        d="M 88 100 C 90 144 214 144 216 100 C 194 114 110 114 88 100 Z"
        fill="#b47b4c"
        {...ST}
      />
      <path
        d="M 94 110 Q 132 124 176 112 M 102 122 Q 152 136 202 120 M 118 114 L 194 126 M 108 126 L 178 114"
        stroke="#78350f"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M 84 102 Q 152 118 220 102" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Sounds and actions (10 terms)
     ======================================================================== */

  'buzz': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Looping flight trail */}
      <path
        d="M 28 116 C 58 68 96 138 68 96 C 48 66 96 64 128 96"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2.4"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />

      {/* Acoustic soundwave rings radiating outward */}
      <circle cx="164" cy="96" r="38" fill="none" stroke="#f59e0b" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <path d="M 206 72 A 34 34 0 0 1 206 120" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 224 58 A 50 50 0 0 1 224 134" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 242 44 A 68 68 0 0 1 242 148" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" fill="none" />

      {/* Vibrating buzzing bee + wing vibration zig-zags */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 142 54 L 136 48 L 144 44 M 176 54 L 182 48 L 174 44" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="152" cy="68" rx="13" ry="19" transform="rotate(-24 152 68)" fill="#dbeafe" {...ST_THIN} />
        <ellipse cx="166" cy="68" rx="13" ry="19" transform="rotate(24 166 68)" fill="#dbeafe" {...ST_THIN} />
        <polygon points="130,93 120,96 130,99" fill="#1e2f47" />
        <ellipse cx="158" cy="96" rx="28" ry="19" fill="#facc15" {...ST} />
        <line x1="146" y1="79" x2="146" y2="113" stroke="#1e2f47" strokeWidth="7" />
        <line x1="164" y1="78" x2="164" y2="114" stroke="#1e2f47" strokeWidth="7" />
        <BirdEye cx={176} cy={93} r={2.4} />
      </g>
    </VocabSvgCanvas>
  ),

  'flap': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Up-and-down wing motion arcs & ghosted blur positions */}
      <path d="M 52 54 Q 38 96 52 138" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="4 4" fill="none" />
      <DirectionArrow x1={48} y1={68} x2={54} y2={48} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={48} y1={124} x2={54} y2={144} color="#285bcc" width={2.8} head={7} />

      <path d="M 252 54 Q 266 96 252 138" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="4 4" fill="none" />
      <DirectionArrow x1={256} y1={68} x2={250} y2={48} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={256} y1={124} x2={250} y2={144} color="#285bcc" width={2.8} head={7} />

      {/* Ghosted upper & lower wing beats */}
      <path d="M 130 92 Q 92 52 64 62 Q 86 84 128 96 Z" fill="#93c5fd" opacity="0.3" />
      <path d="M 130 100 Q 92 136 64 128 Q 86 108 128 98 Z" fill="#93c5fd" opacity="0.3" />
      <path d="M 174 92 Q 212 52 240 62 Q 218 84 176 96 Z" fill="#93c5fd" opacity="0.3" />
      <path d="M 174 100 Q 212 136 240 128 Q 218 108 176 98 Z" fill="#93c5fd" opacity="0.3" />

      {/* Symmetrical hinged flapping wings */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '130px 96px' }}>
        <path
          d="M 132 90 C 98 72 68 74 56 88 C 68 104 98 110 132 104 Z"
          fill="#2563eb"
          {...ST}
        />
      </g>
      <g transform="translate(304 0) scale(-1 1)">
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '130px 96px' }}>
          <path
            d="M 132 90 C 98 72 68 74 56 88 C 68 104 98 110 132 104 Z"
            fill="#2563eb"
            {...ST}
          />
        </g>
      </g>

      {/* Front-facing plump bluebird body */}
      <path d="M 142 124 L 136 146 L 168 146 L 162 124 Z" fill="#1d4ed8" {...ST} />
      <circle cx="152" cy="98" r="25" fill="#3b82f6" {...ST} />
      <ellipse cx="152" cy="108" rx="16" ry="13" fill="#dbeafe" />
      <BirdEye cx={142} cy={90} r={2.8} />
      <BirdEye cx={162} cy={90} r={2.8} />
      <polygon points="152,92 146,98 152,104 158,98" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'fly': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Fluffy sky clouds */}
      <g fill="#ffffff" opacity="0.92">
        <ellipse cx="64" cy="52" rx="24" ry="11" />
        <ellipse cx="82" cy="55" rx="16" ry="9" />
        <ellipse cx="236" cy="44" rx="22" ry="10" />
        <ellipse cx="252" cy="47" rx="15" ry="8" />
      </g>

      {/* Miniature green hills & tiny houses far below */}
      <path d="M 0 172 Q 86 154 176 168 T 304 162 L 304 192 L 0 192 Z" fill="#4ade80" />
      <rect x="86" y="162" width="12" height="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.2" />
      <polygon points="84,162 92,155 100,162" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.2" />

      {/* Upward-forward flight trajectory & arrow */}
      <path d="M 32 134 Q 88 116 132 94" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" fill="none" />
      <DirectionArrow x1={216} y1={68} x2={258} y2={52} color="#285bcc" width={3.2} />

      {/* Soaring swallow/bluebird in high flight */}
      <g className="vv-box vv-anim-float">
        <path d="M 152 78 C 138 44 122 30 110 34 C 114 52 128 68 146 82 Z" fill="#1d4ed8" {...ST} />
        <path d="M 122 92 L 88 96 L 102 104 L 92 114 L 128 102 Z" fill="#1e40af" {...ST} />
        <path
          d="M 120 92 C 134 108 178 104 194 82 C 202 72 200 62 188 62 C 176 62 168 74 152 80 C 138 84 126 86 120 92 Z"
          fill="#3b82f6"
          {...ST}
        />
        <path d="M 146 88 C 142 54 158 32 174 36 C 174 56 164 76 154 90 Z" fill="#60a5fa" {...ST} />
        <polygon points="198,68 210,70 199,75" fill="#fbbf24" {...ST_THIN} />
        <BirdEye cx={189} cy={69} r={2.3} />
      </g>
    </VocabSvgCanvas>
  ),

  'glide': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <rect x="0" y="162" width="304" height="30" fill="#bae6fd" />

      {/* Smooth laminar horizontal air streamlines */}
      <path d="M 22 114 C 92 104 192 122 282 110" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-anim-wave" />
      <path d="M 38 130 C 108 120 202 138 274 126" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-wave-delay" opacity="0.7" />
      <path d="M 48 64 C 118 56 196 68 264 60" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" fill="none" className="vv-anim-wave" />

      {/* Effortlessly gliding seabird with flat locked wings */}
      <g className="vv-box vv-anim-slide-right">
        {/* Long straight far wing */}
        <path d="M 146 84 L 54 58 L 48 66 L 138 92 Z" fill="#64748b" {...ST} />
        {/* Streamlined white body */}
        <path d="M 112 92 L 96 90 L 102 98 C 122 106 176 104 192 90 C 198 84 194 76 184 78 C 166 80 134 84 112 92 Z" fill="#ffffff" {...ST} />
        {/* Long straight near wing */}
        <path d="M 148 92 L 246 106 L 254 98 L 164 84 Z" fill="#cbd5e1" {...ST} />
        <polygon points="193,81 206,83 194,87" fill="#f59e0b" {...ST_THIN} />
        <BirdEye cx={186} cy={82} r={2} />
      </g>
    </VocabSvgCanvas>
  ),

  'hatch': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={164} rx={72} ry={8} />
      {/* Warm straw nest bed */}
      <path d="M 78 156 Q 152 172 226 156" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M 88 152 Q 152 164 216 152" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Celebratory hatch rays & tiny flying shell shards */}
      <line x1="94" y1="62" x2="80" y2="50" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="112" y1="44" x2="104" y2="28" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="82,86 90,82 88,92" fill="#fef3c7" {...ST_THIN} />
      <polygon points="222,96 230,92 226,102" fill="#fef3c7" {...ST_THIN} />

      {/* Newborn yellow chick popping out */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 122 96 Q 108 84 114 76 Q 124 80 128 90 Z" fill="#fde047" {...ST_THIN} />
        <path d="M 182 96 Q 196 84 190 76 Q 180 80 176 90 Z" fill="#fde047" {...ST_THIN} />
        <circle cx="152" cy="88" r="26" fill="#fde047" {...ST} />
        <path d="M 148 62 L 146 54 M 154 62 L 158 54" stroke="#eab308" strokeWidth="2.4" strokeLinecap="round" />
        <BirdEye cx={141} cy={82} r={2.8} />
        <BirdEye cx={163} cy={82} r={2.8} />
        <polygon points="152,85 145,92 152,99 159,92" fill="#f97316" {...ST_THIN} />
      </g>

      {/* Bottom cracked eggshell cup */}
      <path
        d="M 108 104 L 124 116 L 138 102 L 152 116 L 168 102 L 182 116 L 196 104 C 198 140 180 160 152 160 C 124 160 106 140 108 104 Z"
        fill="#fef3c7"
        {...ST}
      />

      {/* Hinged cracked top eggshell cap */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '194px 72px' }}>
        <path
          d="M 142 52 C 158 26 196 32 204 66 L 190 72 L 178 60 L 164 70 L 152 56 Z"
          fill="#fef3c7"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'hoot': () => (
    <VocabSvgCanvas bg="#0f172a">
      <CrescentMoon cx={52} cy={42} r={15} />
      <StarFourPoint cx={108} cy={34} r={4} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={36} r={4.5} fill="#bae6fd" className="vv-anim-twinkle-2" />

      {/* Night tree branch */}
      <path d="M 18 158 Q 104 148 176 158" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />

      {/* Perched owl hooting with puffed throat & wide-open beak */}
      <g>
        <path
          d="M 76 70 L 72 52 L 88 62 Q 104 58 118 62 L 132 52 L 128 70 C 142 88 140 132 124 152 L 82 152 C 66 132 66 88 76 70 Z"
          fill="#92400e"
          {...ST}
        />
        <ellipse cx="106" cy="120" rx="18" ry="24" fill="#fef3c7" {...ST_THIN} />
        {/* Puffed throat & wide-open singing/hooting beak */}
        <circle cx="128" cy="86" r="12" fill="#fde68a" {...ST_THIN} />
        <polygon points="134,76 150,72 138,84" fill="#fbbf24" {...ST_THIN} />
        <polygon points="138,84 150,90 134,90" fill="#f59e0b" {...ST_THIN} />
        <circle cx="116" cy="76" r="7.5" fill="#fbbf24" {...ST_THIN} />
        <circle cx="117" cy="76" r="3.8" fill="#0f172a" />
        <circle cx="116" cy="74.5" r="1.4" fill="#ffffff" />
      </g>

      {/* Resonant night "hoo-hoo" acoustic rings & soundwaves */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="176" cy="76" rx="8" ry="12" stroke="#fbbf24" strokeWidth="3" fill="none" />
        <ellipse cx="204" cy="68" rx="11" ry="16" stroke="#38bdf8" strokeWidth="3" fill="none" />
        <ellipse cx="238" cy="60" rx="14" ry="21" stroke="#fbbf24" strokeWidth="2.8" fill="none" />
      </g>
      <path d="M 164 62 A 28 28 0 0 1 168 98" stroke="#fef08a" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-box vv-anim-pulse-ring" />
    </VocabSvgCanvas>
  ),

  'peck': () => (
    <VocabSvgCanvas bg="#fef9ec">
      {/* Ground & scattered golden seeds */}
      <rect x="0" y="148" width="304" height="44" fill="#fde68a" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#d97706" strokeWidth="2.4" />
      <ellipse cx="206" cy="146" rx="4.5" ry="2.6" fill="#d97706" {...ST_THIN} />
      <ellipse cx="222" cy="149" rx="4.5" ry="2.6" fill="#f59e0b" {...ST_THIN} />
      <ellipse cx="236" cy="145" rx="4.5" ry="2.6" fill="#d97706" {...ST_THIN} />

      {/* Impact starburst at pecking point */}
      <g stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round">
        <line x1="196" y1="134" x2="188" y2="124" />
        <line x1="206" y1="132" x2="208" y2="118" />
        <line x1="214" y1="136" x2="226" y2="128" />
      </g>

      {/* Standing bird body */}
      <line x1="112" y1="126" x2="110" y2="148" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="130" y1="126" x2="134" y2="148" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 74 106 L 54 96 L 60 112 L 82 116 Z" fill="#9a3412" {...ST} />
      <ellipse cx="114" cy="110" rx="40" ry="24" fill="#ea580c" {...ST} />
      <path d="M 92 106 C 110 96 134 102 134 116 C 124 124 98 122 92 106 Z" fill="#c2410c" {...ST_THIN} />

      {/* Pivoting neck & head pecking downward at seeds */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '146px 104px' }}>
        <path
          d="M 140 96 C 158 92 182 100 186 116 C 188 128 170 132 158 122 L 140 114 Z"
          fill="#ea580c"
          {...ST}
        />
        <polygon points="185,118 204,136 177,127" fill="#fbbf24" {...ST} />
        <BirdEye cx={174} cy={112} r={2.5} />
      </g>
    </VocabSvgCanvas>
  ),

  'sing': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      {/* Blossoming spring branch */}
      <path d="M 22 154 Q 98 134 186 146" stroke="#85532c" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="54" cy="144" r="7" fill="#f9a8d4" {...ST_THIN} />
      <circle cx="54" cy="144" r="2.2" fill="#fbbf24" />
      <circle cx="164" cy="142" r="6.5" fill="#f9a8d4" {...ST_THIN} />
      <circle cx="164" cy="142" r="2" fill="#fbbf24" />

      {/* Wavy melody staff ribbons */}
      <path d="M 148 92 Q 196 62 272 52" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 152 104 Q 204 78 276 72" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Cheerful canary/songbird with wide-open beak */}
      <g>
        <line x1="100" y1="126" x2="98" y2="140" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="114" y1="126" x2="114" y2="139" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 78 114 L 54 110 L 60 122 L 82 122 Z" fill="#eab308" {...ST} />
        <path
          d="M 76 112 C 80 134 134 134 138 104 C 140 88 138 68 122 68 C 108 68 104 84 90 94 C 80 100 76 106 76 112 Z"
          fill="#fde047"
          {...ST}
        />
        <path d="M 88 104 C 102 96 118 102 116 114 C 104 120 88 116 88 104 Z" fill="#facc15" {...ST_THIN} />
        {/* Wide-open singing beak */}
        <polygon points="134,74 149,68 138,81" fill="#f97316" {...ST_THIN} />
        <polygon points="138,81 149,86 134,86" fill="#ea580c" {...ST_THIN} />
        <BirdEye cx={126} cy={77} r={2.5} />
      </g>

      {/* Floating geometric musical notes */}
      <MusicalNote x={174} y={64} color="#285bcc" doubleNote className="vv-anim-float" />
      <MusicalNote x={224} y={36} color="#ec4899" className="vv-anim-float-delay" />
      <MusicalNote x={252} y={76} color="#f59e0b" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'sting': () => (
    <VocabSvgCanvas bg="#fff1f2">
      {/* Human forearm across bottom */}
      <path d="M 18 140 Q 152 132 286 142 L 286 192 L 18 192 Z" fill="#fbd3b4" {...ST} />

      {/* Red swollen bump, pain pulse ring & lightning sparks */}
      <ellipse cx="164" cy="136" rx="20" ry="7" fill="#ef4444" opacity="0.85" />
      <circle cx="164" cy="132" r="24" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <g stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <polyline points="132,126 122,118 126,112 114,104" />
        <polyline points="196,126 206,118 202,112 214,104" />
        <line x1="164" y1="146" x2="164" y2="156" />
      </g>

      {/* Wasp curving abdomen downward to sting */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '142px 68px' }}>
        <ellipse cx="136" cy="44" rx="22" ry="9" transform="rotate(-24 136 44)" fill="#dbeafe" {...ST_THIN} />
        <ellipse cx="152" cy="44" rx="20" ry="8" transform="rotate(18 152 44)" fill="#eff6ff" {...ST_THIN} />

        {/* Head & thorax */}
        <circle cx="114" cy="64" r="11" fill="#facc15" {...ST} />
        <path d="M 106 56 L 96 44 M 112 54 L 106 42" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <BirdEye cx={110} cy={63} r={2.3} />
        <ellipse cx="136" cy="66" rx="14" ry="11" fill="#1e2f47" {...ST} />

        {/* Curved striped wasp abdomen & sharp needle stinger */}
        <path
          d="M 148 68 C 174 72 182 98 168 118 C 154 114 148 94 146 74 Z"
          fill="#facc15"
          {...ST}
        />
        <path d="M 152 84 L 174 84 M 154 98 L 175 98" stroke="#1e2f47" strokeWidth="5.5" />
        <line x1="168" y1="118" x2="164" y2="134" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'swoop': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Meadow ground strip & tiny scurrying field mouse */}
      <path d="M 0 162 Q 152 154 304 162 L 304 192 L 0 192 Z" fill="#86efac" />
      <g>
        <path d="M 232 158 Q 218 156 214 162" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse cx="242" cy="157" rx="10" ry="6.5" fill="#94a3b8" {...ST_THIN} />
        <circle cx="248" cy="151" r="3.5" fill="#cbd5e1" {...ST_THIN} />
        <circle cx="250" cy="156" r="1.3" fill="#1e2f47" />
      </g>

      {/* Steep J-curve swooping dive trajectory & speed lines */}
      <path
        d="M 42 20 C 66 94 118 134 202 146"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.2"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={188} y1={144} x2={212} y2={148} color="#ef4444" width={3.4} />
      <line x1="72" y1="28" x2="94" y2="58" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="56" y1="48" x2="78" y2="78" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />

      {/* Aerodynamic diving raptor swooping down */}
      <g className="vv-box vv-anim-slide-down">
        {/* Outstretched yellow talons */}
        <path d="M 156 106 L 172 122 M 168 124 L 178 120" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

        {/* Swept-back pointed falcon wings & body */}
        <path d="M 134 78 L 88 34 L 106 72 Z" fill="#78350f" {...ST} />
        <path d="M 116 74 L 96 58 L 106 80 Z" fill="#92400e" {...ST} />
        <path
          d="M 110 74 C 122 98 158 114 176 104 C 182 96 174 84 158 80 C 140 76 122 70 110 74 Z"
          fill="#92400e"
          {...ST}
        />
        <path d="M 136 86 L 96 42 L 122 92 Z" fill="#b45309" {...ST} />
        <path d="M 176 96 C 185 98 187 104 182 110 L 173 104 Z" fill="#fbbf24" {...ST_THIN} />
        <BirdEye cx={170} cy={96} r={2.3} iris="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(birds56Terms.map(kind=>[kind,()=> <Birds56Art kind={kind}/>])),
  ...Object.fromEntries(Object.entries(birds56Motion).map(([term,scene])=>[term,(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>])),
}

export default LESSON_VECTORS
