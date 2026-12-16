import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import { relationships21Motion } from './relationships21Motion'
import Relationship21Still from './Relationship21Still'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 21: Family and relationships (31 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function HeartEmblem({
  cx,
  cy,
  s = 14,
  fill = '#f43f5e',
  stroke = '#be123c',
  strokeWidth = 2.2,
  className = '',
}) {
  const d = `M ${cx} ${(cy + s * 0.82).toFixed(1)} C ${(cx - s * 1.15).toFixed(1)} ${(cy + s * 0.12).toFixed(1)} ${(cx - s * 1.05).toFixed(1)} ${(cy - s * 0.82).toFixed(1)} ${(cx - s * 0.48).toFixed(1)} ${(cy - s * 0.82).toFixed(1)} C ${(cx - s * 0.16).toFixed(1)} ${(cy - s * 0.82).toFixed(1)} ${cx} ${(cy - s * 0.52).toFixed(1)} ${cx} ${(cy - s * 0.34).toFixed(1)} C ${cx} ${(cy - s * 0.52).toFixed(1)} ${(cx + s * 0.16).toFixed(1)} ${(cy - s * 0.82).toFixed(1)} ${(cx + s * 0.48).toFixed(1)} ${(cy - s * 0.82).toFixed(1)} C ${(cx + s * 1.05).toFixed(1)} ${(cy - s * 0.82).toFixed(1)} ${(cx + s * 1.15).toFixed(1)} ${(cy + s * 0.12).toFixed(1)} ${cx} ${(cy + s * 0.82).toFixed(1)} Z`
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path
        d={`M ${(cx - s * 0.66).toFixed(1)} ${(cy - s * 0.34).toFixed(1)} A ${(s * 0.32).toFixed(1)} ${(s * 0.32).toFixed(1)} 0 0 1 ${(cx - s * 0.36).toFixed(1)} ${(cy - s * 0.6).toFixed(1)}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={Math.max(1.4, s * 0.13)}
        strokeLinecap="round"
        opacity="0.6"
      />
    </g>
  )
}

function MusicNote({ cx, cy, color = '#285bcc', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <ellipse cx={cx - 4} cy={cy + 6} rx="4.2" ry="3.2" transform={`rotate(-18 ${cx - 4} ${cy + 6})`} fill={color} />
      <path
        d={`M ${cx - 0.5} ${cy + 5} L ${cx - 0.5} ${cy - 9} Q ${cx + 7} ${cy - 7} ${cx + 8} ${cy - 1}`}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function PersonBust({
  cx,
  cy,
  scale = 1,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  hairStyle = 'short',
  shirt = '#285bcc',
  collar = '#ffffff',
  mood = 'smile',
  facing = 0,
  glasses = false,
  tilt = 0,
}) {
  const fx = facing * 2.6
  const ex1 = -5.2 + fx
  const ex2 = 5.2 + fx
  const ey = -1.5

  return (
    <g transform={`translate(${cx} ${cy}) rotate(${tilt}) scale(${scale})`}>
      {/* Back hair silhouettes */}
      {hairStyle === 'bob' && (
        <path
          d="M -18 -3 C -20 10 -18 16 -12 16 L 12 16 C 18 16 20 10 18 -3 Z"
          fill={hair}
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'bun' && (
        <circle cx={-facing * 10} cy="-21" r="7.5" fill={hair} stroke="#1e2f47" strokeWidth="2.1" />
      )}
      {hairStyle === 'ponytail' && (
        <path
          d={
            facing >= 0
              ? 'M -13 -6 Q -25 -4 -22 12 Q -15 10 -13 2 Z'
              : 'M 13 -6 Q 25 -4 22 12 Q 15 10 13 2 Z'
          }
          fill={hair}
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'curly' && (
        <g fill={hair} stroke="#1e2f47" strokeWidth="2">
          <circle cx="-14" cy="-7" r="6.8" />
          <circle cx="14" cy="-7" r="6.8" />
          <circle cx="-10" cy="-16.5" r="7.2" />
          <circle cx="10" cy="-16.5" r="7.2" />
          <circle cx="0" cy="-19.5" r="7.8" />
        </g>
      )}

      {/* Neck & Torso */}
      <rect x="-5" y="10" width="10" height="11" rx="4" fill={skin} stroke="#1e2f47" strokeWidth="2.1" />
      <path
        d="M -25 48 C -25 27 -15 18 0 18 C 15 18 25 27 25 48 Z"
        fill={shirt}
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M -7 18.5 L 0 26.5 L 7 18.5"
        fill="none"
        stroke={collar}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <path
        d="M -18 34 Q -13 24 -6 22.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.32"
      />

      {/* Ears & Head */}
      <circle cx="-15.5" cy="0" r="3.5" fill={skin} stroke="#1e2f47" strokeWidth="2" />
      <circle cx="15.5" cy="0" r="3.5" fill={skin} stroke="#1e2f47" strokeWidth="2" />
      <circle cx="0" cy="-1" r="15.5" fill={skin} stroke="#1e2f47" strokeWidth="2.3" />

      {/* Cheek blush */}
      {mood !== 'angry' && mood !== 'sad' && (
        <g opacity="0.38">
          <ellipse cx={-8.2 + fx * 0.6} cy="3.2" rx="3.1" ry="1.8" fill="#fb7185" />
          <ellipse cx={8.2 + fx * 0.6} cy="3.2" rx="3.1" ry="1.8" fill="#fb7185" />
        </g>
      )}

      {/* Front hair cap */}
      {hairStyle === 'curly' ? (
        <path
          d="M -14 -7 Q -7 -13 0 -8.5 Q 7 -13 14 -7 C 14 -16 7 -19.5 0 -19.5 C -7 -19.5 -14 -16 -14 -7 Z"
          fill={hair}
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : hairStyle === 'parted' || hairStyle === 'bob' || hairStyle === 'bun' || hairStyle === 'ponytail' ? (
        <path
          d="M -15.5 -2 C -16 -17 -6 -20 4 -19 C 13 -18 16 -11 15.5 -2 C 10 -9 2 -10.5 -3 -6.8 C -8 -9.5 -12 -7 -15.5 -2 Z"
          fill={hair}
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -15.5 -3 C -16 -16 -8 -20 2 -19 C 11 -18 16 -12 15.5 -3 C 11 -8 4 -10 -4 -9 C -10 -8 -13 -6 -15.5 -3 Z"
          fill={hair}
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}

      {/* Eyes & Brows */}
      {mood === 'warm' ? (
        <g fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round">
          <path d={`M ${ex1 - 2.6} ${ey + 0.5} Q ${ex1} ${ey - 2.8} ${ex1 + 2.6} ${ey + 0.5}`} />
          <path d={`M ${ex2 - 2.6} ${ey + 0.5} Q ${ex2} ${ey - 2.8} ${ex2 + 2.6} ${ey + 0.5}`} />
        </g>
      ) : mood === 'love' ? (
        <g>
          <HeartEmblem cx={ex1} cy={ey} s={3.3} fill="#f43f5e" stroke="#be123c" strokeWidth={1.1} />
          <HeartEmblem cx={ex2} cy={ey} s={3.3} fill="#f43f5e" stroke="#be123c" strokeWidth={1.1} />
        </g>
      ) : (
        <g>
          <circle cx={ex1} cy={mood === 'admire' ? ey - 1.2 : ey} r={mood === 'admire' ? 2.3 : 1.9} fill="#1e2f47" />
          <circle cx={ex2} cy={mood === 'admire' ? ey - 1.2 : ey} r={mood === 'admire' ? 2.3 : 1.9} fill="#1e2f47" />
          <circle cx={ex1 - 0.6} cy={mood === 'admire' ? ey - 1.9 : ey - 0.6} r="0.7" fill="#ffffff" />
          <circle cx={ex2 - 0.6} cy={mood === 'admire' ? ey - 1.9 : ey - 0.6} r="0.7" fill="#ffffff" />
        </g>
      )}

      {mood === 'angry' && (
        <g stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round">
          <line x1={ex1 - 3} y1={ey - 4.8} x2={ex1 + 2.4} y2={ey - 2.4} />
          <line x1={ex2 + 3} y1={ey - 4.8} x2={ex2 - 2.4} y2={ey - 2.4} />
        </g>
      )}
      {mood === 'sad' && (
        <g stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round">
          <line x1={ex1 - 2.6} y1={ey - 2.4} x2={ex1 + 2.4} y2={ey - 4.4} />
          <line x1={ex2 + 2.6} y1={ey - 2.4} x2={ex2 - 2.4} y2={ey - 4.4} />
        </g>
      )}

      {/* Optional round glasses */}
      {glasses && (
        <g>
          <circle cx={ex1} cy={ey} r="4.6" fill="#ffffff" fillOpacity="0.3" stroke="#2563eb" strokeWidth="1.8" />
          <circle cx={ex2} cy={ey} r="4.6" fill="#ffffff" fillOpacity="0.3" stroke="#2563eb" strokeWidth="1.8" />
          <line x1={ex1 + 4.6} y1={ey} x2={ex2 - 4.6} y2={ey} stroke="#2563eb" strokeWidth="1.8" />
        </g>
      )}

      {/* Mouth */}
      {mood === 'grin' ? (
        <path
          d={`M ${-5 + fx} 4.2 Q ${fx} 10.6 ${5 + fx} 4.2 Z`}
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      ) : mood === 'surprise' ? (
        <ellipse cx={fx} cy="6" rx="2.6" ry="3.3" fill="#1e2f47" />
      ) : mood === 'sad' || mood === 'angry' ? (
        <path
          d={`M ${-4.2 + fx} 7.6 Q ${fx} 4 ${4.2 + fx} 7.6`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M ${-4.2 + fx} 4.8 Q ${fx} 8.8 ${4.2 + fx} 4.8`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Family life and resemblance (6 terms)
     ======================================================================== */
  'families': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-fam-left`}>
          <rect x="20" y="64" width="118" height="98" rx="14" />
        </clipPath>
        <clipPath id={`${uid}-fam-right`}>
          <rect x="166" y="64" width="118" height="98" rx="14" />
        </clipPath>
      </defs>
      <GroundShadow cx={79} cy={168} rx={58} ry={7} />
      <GroundShadow cx={225} cy={168} rx={58} ry={7} />

      {/* Warm community arch linking plural households */}
      <path
        d="M 79 44 Q 152 12 225 44"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="2.6"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <HeartEmblem cx={152} cy={32} s={11} fill="#f43f5e" stroke="#be123c" className="vv-anim-heartbeat" />

      {/* Left Family House & Trio */}
      <rect x="20" y="64" width="118" height="98" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 14 68 L 79 34 L 144 68 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <g clipPath={`url(#${uid}-fam-left)`}>
        <PersonBust cx={52} cy={112} scale={0.78} skin="#f3c19d" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="smile" facing={1} />
        <PersonBust cx={106} cy={112} scale={0.78} skin="#fbd3b4" hair="#78350f" hairStyle="bob" shirt="#ec4899" mood="warm" facing={-1} />
        <PersonBust cx={79} cy={130} scale={0.58} skin="#fbd3b4" hair="#78350f" hairStyle="short" shirt="#fbbf24" mood="grin" />
      </g>
      <rect x="20" y="64" width="118" height="98" rx="14" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Right Family House & Multi-gen Quartet */}
      <rect x="166" y="64" width="118" height="98" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 160 68 L 225 34 L 290 68 Z" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <g clipPath={`url(#${uid}-fam-right)`}>
        <PersonBust cx={194} cy={110} scale={0.76} skin="#dfa378" hair="#cbd5e1" hairStyle="bun" shirt="#7c3aed" glasses mood="warm" facing={1} />
        <PersonBust cx={254} cy={110} scale={0.78} skin="#dfa378" hair="#1e2f47" hairStyle="parted" shirt="#0d9488" mood="smile" facing={-1} />
        <PersonBust cx={212} cy={132} scale={0.55} skin="#dfa378" hair="#1e2f47" hairStyle="curly" shirt="#22c55e" mood="grin" />
        <PersonBust cx={240} cy={134} scale={0.5} skin="#f3c19d" hair="#1e2f47" hairStyle="ponytail" shirt="#f59e0b" mood="smile" />
      </g>
      <rect x="166" y="64" width="118" height="98" rx="14" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'bring someone up / bring up someone (alternate word order)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-nurture-arc`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={168} rx={106} ry={8} />

      {/* Soft protective nurturing arch */}
      <path
        d="M 44 156 C 44 58 148 26 248 48"
        fill="none"
        stroke={`url(#${uid}-nurture-arc)`}
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Ascending childhood stepping blocks */}
      <rect x="126" y="142" width="42" height="22" rx="5" fill="#bfdbfe" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="168" y="124" width="42" height="40" rx="5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="210" y="104" width="44" height="60" rx="5" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Caring parent figure on left guiding & supporting child */}
      <PersonBust cx={82} cy={92} scale={1.04} skin="#f3c19d" hair="#78350f" hairStyle="bun" shirt="#285bcc" mood="warm" facing={1} />
      {/* Parent supportive arm reaching gently toward child */}
      <path
        d="M 98 118 Q 124 126 144 114"
        fill="none"
        stroke="#285bcc"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 98 118 Q 124 126 144 114"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="146" cy="113" r="5" fill="#f3c19d" stroke="#1e2f47" strokeWidth="2" />

      {/* Growing child stepping confidently upward */}
      <g className="vv-box vv-anim-float">
        <PersonBust cx={186} cy={88} scale={0.68} skin="#fbd3b4" hair="#78350f" hairStyle="short" shirt="#16a34a" mood="grin" facing={1} />
        <line x1="168" y1="108" x2="148" y2="113" stroke="#16a34a" strokeWidth="6.5" strokeLinecap="round" />
      </g>

      {/* Guiding upward arrow & heart */}
      <HeartEmblem cx={130} cy={58} s={9.5} fill="#fb7185" stroke="#be123c" className="vv-anim-heartbeat" />
      <DirectionArrow x1={194} y1={52} x2={240} y2={34} color="#f59e0b" width={3.6} className="vv-box vv-anim-slide-up" />
      <StarFourPoint cx={254} cy={32} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'give birth': (uid) => (
    <VocabSvgCanvas bg="#fdf4f7">
      <defs>
        <radialGradient id={`${uid}-baby-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GroundShadow cx={146} cy={170} rx={96} ry={8} />

      {/* Hanging nursery mobile at top right */}
      <line x1="238" y1="0" x2="238" y2="28" stroke="#94a3b8" strokeWidth="2" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '238px 28px' }}>
        <path d="M 212 36 Q 238 26 264 36" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="214" y1="36" x2="214" y2="52" stroke="#94a3b8" strokeWidth="1.6" />
        <line x1="262" y1="36" x2="262" y2="50" stroke="#94a3b8" strokeWidth="1.6" />
        <CrescentMoon cx={214} cy={60} r={9} fill="#fde047" stroke="#ca8a04" />
        <StarFourPoint cx={262} cy={58} r={7.5} fill="#93c5fd" />
      </g>

      {/* Cozy cushioned bed headboard & pillow */}
      <rect x="46" y="64" width="176" height="102" rx="18" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="58" y="76" width="112" height="54" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />

      {/* Radiant glow around newborn */}
      <circle cx="164" cy="122" r="42" fill={`url(#${uid}-baby-glow)`} />

      {/* Smiling mother resting and cradling baby */}
      <PersonBust cx={116} cy={88} scale={1.04} skin="#fbd3b4" hair="#78350f" hairStyle="bob" shirt="#a855f7" mood="warm" facing={1} />

      {/* Swaddled newborn baby bundle in mother's arms */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(156 126) rotate(-14)">
          <rect x="-28" y="-15" width="58" height="30" rx="15" fill="#fef9c3" stroke="#1e2f47" strokeWidth="2.3" />
          <path d="M -6 -15 Q 8 0 -6 15" fill="none" stroke="#eab308" strokeWidth="2" opacity="0.65" />
          <circle cx="-13" cy="0" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <path d="M -17 -1 Q -15 -3 -13 -1" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M -11 -1 Q -9 -3 -7 -1" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M -14 4 Q -12 6 -10 4" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M -14 -10 Q -11 -7 -12 -5" fill="none" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </g>

      {/* Mother's cradling forearm */}
      <path
        d="M 96 128 Q 134 150 176 136"
        fill="none"
        stroke="#fbd3b4"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 96 128 Q 134 150 176 136"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Blanket cover across bottom of bed */}
      <rect x="46" y="140" width="176" height="26" rx="10" fill="#f9a8d4" stroke="#1e2f47" strokeWidth="2.3" />

      <HeartEmblem cx={166} cy={66} s={11} fill="#f43f5e" stroke="#be123c" className="vv-anim-heartbeat" />
      <StarFourPoint cx={194} cy={88} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={138} cy={46} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'grow up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={166} rx={112} ry={7} />
      <line x1="26" y1="164" x2="278" y2="164" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />

      {/* Vertical wooden height-chart ruler on right */}
      <rect x="252" y="24" width="20" height="140" rx="5" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" />
      {Array.from({ length: 11 }, (_, i) => {
        const y = 34 + i * 12
        const major = i % 2 === 0
        return (
          <line
            key={i}
            x1={252}
            y1={y}
            x2={major ? 264 : 259}
            y2={y}
            stroke="#92400e"
            strokeWidth={major ? '2' : '1.4'}
            strokeLinecap="round"
          />
        )
      })}

      {/* Stage 1: Small toddler */}
      <rect x="52" y="144" width="16" height="20" rx="4" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2" />
      <PersonBust cx={60} cy={126} scale={0.54} skin="#fbd3b4" hair="#92400e" hairStyle="short" shirt="#f59e0b" mood="grin" facing={1} />
      <line x1="60" y1="114" x2="252" y2="114" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Stage 2: School-age child */}
      <rect x="122" y="130" width="22" height="34" rx="5" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.1" />
      <PersonBust cx={133} cy={100} scale={0.76} skin="#fbd3b4" hair="#92400e" hairStyle="short" shirt="#16a34a" mood="smile" facing={1} />
      <line x1="133" y1="84" x2="252" y2="84" stroke="#93c5fd" strokeWidth="1.6" strokeDasharray="4 4" />

      {/* Stage 3: Full-grown young adult */}
      <rect x="196" y="114" width="28" height="50" rx="6" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.2" />
      <PersonBust cx={210} cy={72} scale={1.0} skin="#fbd3b4" hair="#92400e" hairStyle="parted" shirt="#285bcc" mood="smile" />
      <line x1="210" y1="52" x2="252" y2="52" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="4 3" />
      <circle cx="252" cy="52" r="4" fill="#ef4444" />

      {/* Rising progression curve */}
      <path d="M 52 96 Q 118 58 184 34" fill="none" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />
      <DirectionArrow x1={154} y1={44} x2={188} y2={32} color="#285bcc" width={3.4} className="vv-box vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'run in the family': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-gen1`}><circle cx="152" cy="48" r="28" /></clipPath>
        <clipPath id={`${uid}-gen2`}><circle cx="78" cy="134" r="28" /></clipPath>
        <clipPath id={`${uid}-gen3`}><circle cx="226" cy="134" r="28" /></clipPath>
      </defs>

      {/* Soft green tree canopy silhouette */}
      <ellipse cx="152" cy="96" rx="116" ry="74" fill="#dcfce7" opacity="0.55" />

      {/* Family tree connector branches */}
      <path
        d="M 152 76 L 152 96 M 78 96 L 226 96 M 78 96 L 78 106 M 226 96 L 226 106"
        fill="none"
        stroke="#15803d"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Shared hereditary trait badge in center (pulsing ring + musical talent) */}
      <circle cx="152" cy="118" r="19" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="118" r="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
      <MusicNote cx={151} cy={118} color="#ea580c" className="vv-anim-float" />

      {/* Generation 1 (Grandparent): Identical bright curly orange hair + blue glasses */}
      <circle cx="152" cy="48" r="29" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-gen1)`}>
        <PersonBust cx={152} cy={52} scale={0.76} skin="#fbd3b4" hair="#f97316" hairStyle="curly" shirt="#7c3aed" glasses mood="warm" />
      </g>
      <circle cx="152" cy="48" r="29" fill="none" stroke="#f97316" strokeWidth="2.6" />

      {/* Generation 2 (Parent): Exact same curly orange hair + blue glasses */}
      <circle cx="78" cy="134" r="29" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-gen2)`}>
        <PersonBust cx={78} cy={138} scale={0.76} skin="#fbd3b4" hair="#f97316" hairStyle="curly" shirt="#285bcc" glasses mood="smile" />
      </g>
      <circle cx="78" cy="134" r="29" fill="none" stroke="#f97316" strokeWidth="2.6" />

      {/* Generation 3 (Child): Exact same curly orange hair + blue glasses */}
      <circle cx="226" cy="134" r="29" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-gen3)`}>
        <PersonBust cx={226} cy={140} scale={0.68} skin="#fbd3b4" hair="#f97316" hairStyle="curly" shirt="#0d9488" glasses mood="grin" />
      </g>
      <circle cx="226" cy="134" r="29" fill="none" stroke="#f97316" strokeWidth="2.6" />
    </VocabSvgCanvas>
  ),

  'take after someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={92} cy={166} rx={44} ry={7} />
      <GroundShadow cx={214} cy={166} rx={36} ry={6} />

      {/* Focal highlight halo on the child who takes after parent */}
      <circle cx="214" cy="118" r="44" fill="#dbeafe" opacity="0.7" />
      <circle cx="214" cy="118" r="44" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 4" />

      {/* Parent on left with distinctive copper-orange hair, glasses, and striped teal shirt */}
      <PersonBust cx={92} cy={98} scale={1.12} skin="#fbd3b4" hair="#ea580c" hairStyle="curly" shirt="#0d9488" glasses mood="grin" facing={1} />
      <line x1="70" y1="138" x2="114" y2="138" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />

      {/* Child on right with identical copper-orange curls, glasses, and striped teal shirt */}
      <PersonBust cx={214} cy={114} scale={0.78} skin="#fbd3b4" hair="#ea580c" hairStyle="curly" shirt="#0d9488" glasses mood="grin" facing={-1} />
      <line x1="199" y1="142" x2="229" y2="142" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />

      {/* Feature-matching dashed guide lines & resemblance arrow */}
      <line x1="114" y1="78" x2="196" y2="98" stroke="#f97316" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="114" y1="96" x2="196" y2="112" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="4 4" />
      <path d="M 196 58 Q 152 30 112 54" fill="none" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <DirectionArrow x1={132} y1={43} x2={110} y2={55} color="#285bcc" width={3.2} className="vv-box vv-anim-slide-left" />
      <StarFourPoint cx={246} cy={82} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Friends and everyday relationships (18 terms)
     ======================================================================== */
  'relationship / relationships (plural)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-rel-a`}><circle cx="152" cy="46" r="25" /></clipPath>
        <clipPath id={`${uid}-rel-b`}><circle cx="74" cy="138" r="25" /></clipPath>
        <clipPath id={`${uid}-rel-c`}><circle cx="230" cy="138" r="25" /></clipPath>
      </defs>

      {/* Central pulsing relationship hub */}
      <circle cx="152" cy="104" r="22" fill="#93c5fd" opacity="0.45" className="vv-box vv-anim-pulse-ring" />

      {/* Three two-way connection bridges */}
      <line x1="134" y1="66" x2="90" y2="118" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
      <line x1="170" y1="66" x2="214" y2="118" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
      <line x1="102" y1="138" x2="202" y2="138" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />

      {/* Midpoint connection emblems */}
      <circle cx="110" cy="92" r="11" fill="#fff1f2" stroke="#f43f5e" strokeWidth="2" />
      <HeartEmblem cx={110} cy={92} s={5.5} fill="#f43f5e" stroke="#be123c" />

      <circle cx="194" cy="92" r="11" fill="#f0fdfa" stroke="#0d9488" strokeWidth="2" />
      <StarFourPoint cx={194} cy={92} r={6.5} fill="#0d9488" />

      <circle cx="152" cy="138" r="11" fill="#eff6ff" stroke="#285bcc" strokeWidth="2" />
      <path d="M 147 138 A 4 4 0 1 1 153 138 A 4 4 0 1 1 157 138" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />

      {/* Three diverse connected people nodes */}
      <circle cx="152" cy="46" r="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-rel-a)`}>
        <PersonBust cx={152} cy={50} scale={0.72} skin="#f3c19d" hair="#1e2f47" hairStyle="bob" shirt="#ec4899" mood="warm" />
      </g>
      <circle cx="152" cy="46" r="26" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      <circle cx="74" cy="138" r="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-rel-b)`}>
        <PersonBust cx={74} cy={142} scale={0.72} skin="#fbd3b4" hair="#92400e" hairStyle="short" shirt="#285bcc" mood="smile" facing={1} />
      </g>
      <circle cx="74" cy="138" r="26" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      <circle cx="230" cy="138" r="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-rel-c)`}>
        <PersonBust cx={230} cy={142} scale={0.72} skin="#dfa378" hair="#1e2f47" hairStyle="curly" shirt="#0d9488" mood="grin" facing={-1} />
      </g>
      <circle cx="230" cy="138" r="26" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'best friend': () => (
    <VocabSvgCanvas bg="#fefaf2">
      <GroundShadow cx={152} cy={168} rx={84} ry={8} />

      {/* Golden #1 medal ribbon & interlocking heart badge at top center */}
      <path d="M 140 58 L 132 78 L 142 74 L 147 82 L 152 62" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 164 58 L 172 78 L 162 74 L 157 82 L 152 62" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="44" r="21" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="152" cy="44" r="16" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        {/* Crisp geometric "#1" numeral path (no <text>) */}
        <path
          d="M 149 38 L 153 35 L 153 52 M 148 52 L 158 52"
          fill="none"
          stroke="#b45309"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={114} cy={38} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={190} cy={38} r={7.5} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Two joyful best friends with arms draped around each other's shoulders */}
      <PersonBust cx={112} cy={112} scale={1.04} skin="#fbd3b4" hair="#78350f" hairStyle="ponytail" shirt="#285bcc" mood="grin" facing={1} />
      <PersonBust cx={192} cy={112} scale={1.04} skin="#dfa378" hair="#1e2f47" hairStyle="curly" shirt="#f97316" mood="grin" facing={-1} />

      {/* Interlocking shoulder-hug arms + split BFF heart locket */}
      <path d="M 128 132 Q 152 126 176 132" fill="none" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
      <path d="M 128 132 Q 152 126 176 132" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />
      <HeartEmblem cx={152} cy={136} s={12} fill="#f43f5e" stroke="#1e2f47" strokeWidth={2.2} />
      <path d="M 152 126 L 149 134 L 155 139 L 152 146" fill="none" stroke="#fecdd3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'close friend': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Warm intimate trust halo */}
      <circle cx="152" cy="98" r="68" fill="#fef3c7" opacity="0.72" />
      <circle cx="152" cy="98" r="68" fill="none" stroke="#fcd34d" strokeWidth="2" strokeDasharray="6 5" />

      {/* Cozy wooden park bench */}
      <rect x="54" y="114" width="196" height="14" rx="5" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="48" y="144" width="208" height="12" rx="5" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="70" y="128" width="10" height="36" rx="3" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />
      <rect x="224" y="128" width="10" height="36" rx="3" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />

      {/* Two close friends leaning together shoulder-to-shoulder */}
      <PersonBust cx={122} cy={102} scale={1.0} skin="#f3c19d" hair="#1e2f47" hairStyle="bob" shirt="#0d9488" mood="warm" facing={1} tilt={5} />
      <PersonBust cx={182} cy={102} scale={1.0} skin="#fbd3b4" hair="#92400e" hairStyle="bun" shirt="#ec4899" mood="warm" facing={-1} tilt={-5} />

      {/* Two warm mugs with rising steam */}
      <rect x="128" y="132" width="15" height="16" rx="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="161" y="132" width="15" height="16" rx="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 135 126 Q 132 120 136 115" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 168 126 Q 171 120 167 115" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Shared heartfelt speech bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="126" y="30" width="52" height="34" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="147,64 157,64 152,72" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="148" y1="64" x2="156" y2="64" stroke="#ffffff" strokeWidth="3" />
        <HeartEmblem cx={152} cy={47} s={9} fill="#fb7185" stroke="#be123c" />
      </g>
    </VocabSvgCanvas>
  ),

  'coworker': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={7} />

      {/* Shared office chart whiteboard on wall */}
      <rect x="92" y="18" width="120" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <rect x="108" y="48" width="14" height="18" rx="3" fill="#93c5fd" />
      <rect x="130" y="38" width="14" height="28" rx="3" fill="#3b82f6" />
      <rect x="152" y="28" width="14" height="38" rx="3" fill="#16a34a" />
      <line x1="176" y1="34" x2="198" y2="34" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="176" y1="44" x2="194" y2="44" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Focal highlight halo & pointer on the coworker */}
      <circle cx="212" cy="102" r="42" fill="#dbeafe" opacity="0.65" />
      <g className="vv-box vv-anim-bounce">
        <polygon points="212,48 205,36 219,36" fill="#285bcc" />
      </g>

      {/* Left worker + Right highlighted coworker with ID lanyard */}
      <PersonBust cx={92} cy={100} scale={0.98} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#475569" mood="smile" facing={1} />
      <PersonBust cx={212} cy={100} scale={0.98} skin="#dfa378" hair="#1e2f47" hairStyle="bun" shirt="#285bcc" mood="grin" facing={-1} />
      {/* Lanyard ID badge on coworker */}
      <path d="M 205 118 L 212 132 L 219 118" fill="none" stroke="#fde047" strokeWidth="2" />
      <rect x="207" y="131" width="10" height="12" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Shared office desk, open laptops, and coffee cup */}
      <rect x="34" y="144" width="236" height="14" rx="5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="74,144 122,144 116,120 68,120" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="95" cy="132" r="3.5" fill="#e2e8f0" />
      <polygon points="178,144 226,144 232,120 184,120" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="205" cy="132" r="3.5" fill="#e2e8f0" />
      <rect x="144" y="130" width="14" height="14" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'neighbor': () => (
    <VocabSvgCanvas bg="#eef7ff">
      {/* Green neighborhood lawn */}
      <rect x="0" y="144" width="304" height="48" fill="#bbf7d0" />
      <line x1="0" y1="144" x2="304" y2="144" stroke="#16a34a" strokeWidth="2.4" />

      {/* Left House */}
      <rect x="18" y="68" width="96" height="76" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="10,70 66,32 122,70" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="34" y="86" width="24" height="24" rx="4" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />

      {/* Right Next-Door House (highlighted) */}
      <circle cx="222" cy="98" r="62" fill="#fef3c7" opacity="0.65" />
      <rect x="190" y="68" width="96" height="76" rx="6" fill="#fffbeb" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="182,70 238,32 294,70" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="246" y="86" width="24" height="24" rx="4" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />

      {/* Focal pointer above next-door neighbor */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="200,72 193,58 207,58" fill="#ea580c" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* Left resident & Right waving neighbor */}
      <PersonBust cx={104} cy={112} scale={0.82} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="smile" facing={1} />
      <PersonBust cx={200} cy={112} scale={0.82} skin="#f3c19d" hair="#78350f" hairStyle="ponytail" shirt="#16a34a" mood="grin" facing={-1} />

      {/* Waving arm of the neighbor */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '184px 126px' }}>
        <line x1="184" y1="126" x2="170" y2="102" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
        <line x1="184" y1="126" x2="170" y2="102" stroke="#16a34a" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="169" cy="100" r="4.5" fill="#f3c19d" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* White wooden picket fence between yards */}
      <rect x="122" y="132" width="60" height="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      {[128, 142, 156, 170].map((fx) => (
        <polygon
          key={fx}
          points={`${fx},118 ${fx + 5},112 ${fx + 10},118 ${fx + 10},152 ${fx},152`}
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'roommate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Single shared apartment room frame under ONE roof */}
      <polygon points="20,42 152,14 284,42 284,172 20,172" fill="#fffdf9" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="20" y1="146" x2="284" y2="146" stroke="#cbd5e1" strokeWidth="2" />
      <ellipse cx="152" cy="159" rx="68" ry="8" fill="#fde68a" stroke="#d97706" strokeWidth="1.6" />

      {/* Shared ceiling pendant lamp */}
      <line x1="152" y1="14" x2="152" y2="34" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 136 46 A 16 14 0 0 1 168 46 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Left Twin Bed + Right Twin Bed inside the same room */}
      <rect x="32" y="116" width="66" height="34" rx="6" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="36" y="108" width="22" height="12" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="32" y="100" width="8" height="54" rx="3" fill="#92400e" stroke="#1e2f47" strokeWidth="2" />

      <rect x="206" y="116" width="66" height="34" rx="6" fill="#fb7185" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="246" y="108" width="22" height="12" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="264" y="100" width="8" height="54" rx="3" fill="#92400e" stroke="#1e2f47" strokeWidth="2" />

      {/* Two roommates in center sharing key to the room */}
      <circle cx="186" cy="106" r="34" fill="#dbeafe" opacity="0.65" />
      <PersonBust cx={118} cy={108} scale={0.84} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="smile" facing={1} />
      <PersonBust cx={186} cy={108} scale={0.84} skin="#dfa378" hair="#78350f" hairStyle="bob" shirt="#0d9488" mood="grin" facing={-1} />

      {/* Shared apartment key dangling between them */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 68px' }}>
        <circle cx="152" cy="72" r="7" fill="none" stroke="#f59e0b" strokeWidth="3" />
        <line x1="152" y1="79" x2="152" y2="96" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="152" y1="90" x2="158" y2="90" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="152" y1="95" x2="157" y2="95" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'bump into someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* City sidewalk & building corner backdrop */}
      <rect x="0" y="150" width="304" height="42" fill="#e2e8f0" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="134" y="16" width="36" height="134" fill="#cbd5e1" opacity="0.45" />
      <line x1="152" y1="16" x2="152" y2="150" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />

      {/* Left walker rounding corner with shopping bag */}
      <g className="vv-box vv-anim-slide-right">
        <PersonBust cx={94} cy={108} scale={0.96} skin="#fbd3b4" hair="#78350f" hairStyle="short" shirt="#285bcc" mood="surprise" facing={1} />
        <rect x="64" y="128" width="20" height="24" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 69 128 A 5 5 0 0 1 79 128" fill="none" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Right walker unexpectedly met */}
      <g className="vv-box vv-anim-slide-left">
        <PersonBust cx={210} cy={108} scale={0.96} skin="#dfa378" hair="#1e2f47" hairStyle="ponytail" shirt="#ec4899" mood="grin" facing={-1} />
        {/* Takeaway coffee cup */}
        <polygon points="224,132 238,132 236,150 226,150" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <rect x="222" y="128" width="18" height="5" rx="2" fill="#0d9488" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Joyful surprise burst & geometric exclamation mark in center */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="152,26 159,40 174,36 165,49 176,60 160,61 152,75 144,61 128,60 139,49 130,36 145,40"
          fill="#fde047"
          stroke="#ea580c"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="152" y1="41" x2="152" y2="52" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="152" cy="59" r="2.2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'click with someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={66} cy={166} rx={36} ry={6} />
      <GroundShadow cx={238} cy={166} rx={36} ry={6} />

      {/* Two smiling people instantly connecting */}
      <PersonBust cx={64} cy={116} scale={0.96} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="grin" facing={1} />
      <PersonBust cx={240} cy={116} scale={0.96} skin="#f3c19d" hair="#92400e" hairStyle="curly" shirt="#f97316" mood="grin" facing={-1} />

      {/* Interlocking jigsaw puzzle pieces snapping cleanly together at x=152 */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 106 62 L 148 62 L 148 76 A 8 8 0 1 1 148 92 L 148 106 L 106 106 Z"
          fill="#3b82f6"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
      <g className="vv-box vv-anim-slide-left">
        <path
          d="M 152 62 L 196 62 L 196 106 L 152 106 L 152 92 A 8 8 0 1 0 152 76 Z"
          fill="#fb923c"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Electric "click" sparks around the interlocking seam */}
      <g stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round">
        <line x1="152" y1="36" x2="152" y2="50" />
        <line x1="132" y1="42" x2="140" y2="52" />
        <line x1="172" y1="42" x2="164" y2="52" />
        <line x1="152" y1="118" x2="152" y2="132" />
      </g>
      <StarFourPoint cx={152} cy={26} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'get along': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={86} ry={8} />

      {/* Warm rainbow harmony arch behind two contrasting personalities */}
      <path d="M 72 124 A 80 80 0 0 1 232 124" fill="none" stroke="#bbf7d0" strokeWidth="14" strokeLinecap="round" />
      <path d="M 72 124 A 80 80 0 0 1 232 124" fill="none" stroke="#22c55e" strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" />

      {/* Two very different characters happily in sync */}
      <PersonBust cx={108} cy={112} scale={1.0} skin="#fbd3b4" hair="#1e2f47" hairStyle="parted" shirt="#285bcc" glasses mood="grin" facing={1} />
      <PersonBust cx={196} cy={112} scale={1.0} skin="#dfa378" hair="#ea580c" hairStyle="curly" shirt="#f97316" mood="grin" facing={-1} />

      {/* Shared green harmony badge + floating musical notes */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="56" r="20" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" />
        <path
          d="M 143 56 L 150 63 L 162 49"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <MusicNote cx={114} cy={52} color="#0d9488" className="vv-anim-float-delay" />
      <MusicNote cx={192} cy={52} color="#285bcc" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'get along with someone / get on with someone (UK; relationship sense)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={100} ry={7} />

      {/* Focal highlight on "someone" on the right */}
      <circle cx="220" cy="108" r="44" fill="#ccfbf1" opacity="0.75" />
      <circle cx="220" cy="108" r="44" fill="none" stroke="#0d9488" strokeWidth="2" strokeDasharray="5 4" />

      {/* Protagonist on left & warm companion on right */}
      <PersonBust cx={84} cy={106} scale={0.98} skin="#fbd3b4" hair="#78350f" hairStyle="short" shirt="#285bcc" mood="warm" facing={1} />
      <PersonBust cx={220} cy={106} scale={0.98} skin="#f3c19d" hair="#1e2f47" hairStyle="bob" shirt="#0d9488" mood="grin" facing={-1} />

      {/* Cafe table + classic blue teapot (nod to UK "get on with") & clinking teacups */}
      <rect x="96" y="148" width="112" height="12" rx="5" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="152" cy="138" rx="15" ry="11" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.1" />
      <path d="M 167 138 Q 175 132 176 128" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 137 134 A 6 6 0 0 0 137 144" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="125" r="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Clinking teacups & steam */}
      <path d="M 114 134 L 130 134 L 127 147 L 117 147 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 174 134 L 190 134 L 187 147 L 177 147 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 122 128 Q 120 121 124 116" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 182 128 Q 184 121 180 116" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Bidirectional warm rapport bridge */}
      <DirectionArrow x1={122} y1="62" x2={182} y2="62" color="#0d9488" width={3.2} />
      <DirectionArrow x1={182} y1="72" x2={122} y2="72" color="#285bcc" width={3.2} />
      <HeartEmblem cx={152} cy={42} s={9.5} fill="#fb7185" stroke="#be123c" className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'hang out': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Wide comfy lounge sofa */}
      <rect x="44" y="88" width="216" height="58" rx="18" fill="#4f46e5" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="32" y="106" width="24" height="46" rx="10" fill="#4338ca" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="248" y="106" width="24" height="46" rx="10" fill="#4338ca" stroke="#1e2f47" strokeWidth="2.3" />

      {/* Three relaxed friends lounging casually on the couch */}
      <PersonBust cx={94} cy={98} scale={0.84} skin="#fbd3b4" hair="#92400e" hairStyle="short" shirt="#f59e0b" mood="grin" facing={1} tilt={-4} />
      <PersonBust cx={152} cy={96} scale={0.86} skin="#dfa378" hair="#1e2f47" hairStyle="curly" shirt="#22c55e" mood="warm" />
      <PersonBust cx={210} cy={98} scale={0.84} skin="#f3c19d" hair="#1e2f47" hairStyle="ponytail" shirt="#ec4899" mood="grin" facing={-1} tilt={4} />

      {/* Sofa seat cushion & low coffee table with snacks/drinks */}
      <rect x="48" y="130" width="208" height="22" rx="8" fill="#6366f1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="86" y="152" width="132" height="12" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Soda cups with straws & pizza slice */}
      <rect x="108" y="136" width="12" height="16" rx="2.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="114" y1="136" x2="117" y2="128" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <polygon points="140,151 166,151 153,137" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="152" cy="146" r="2" fill="#ef4444" />
      <rect x="184" y="136" width="12" height="16" rx="2.5" fill="#06b6d4" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="190" y1="136" x2="187" y2="128" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

      {/* Floating chill music notes */}
      <MusicNote cx={84} cy={42} color="#4f46e5" className="vv-anim-float" />
      <MusicNote cx={154} cy={30} color="#ec4899" className="vv-anim-float-delay" />
      <MusicNote cx={220} cy={44} color="#0d9488" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'have something in common': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-venn-left`}>
          <circle cx="118" cy="88" r="56" />
        </clipPath>
      </defs>

      {/* Venn diagram: Left blue circle, Right amber circle, glowing green overlap */}
      <circle cx="118" cy="88" r="56" fill="#dbeafe" fillOpacity="0.8" stroke="#285bcc" strokeWidth="2.4" />
      <circle cx="186" cy="88" r="56" fill="#fef3c7" fillOpacity="0.8" stroke="#d97706" strokeWidth="2.4" />
      <g clipPath={`url(#${uid}-venn-left)`}>
        <circle cx="186" cy="88" r="56" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.8" />
      </g>
      <circle cx="118" cy="88" r="56" fill="none" stroke="#285bcc" strokeWidth="2.4" />

      {/* Shared passion inside the central overlap lens (music + camera/star) */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="88" r="20" fill="#ffffff" stroke="#15803d" strokeWidth="2.2" />
        <MusicNote cx={152} cy={88} color="#16a34a" />
      </g>
      <StarFourPoint cx={152} cy={52} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={152} cy={124} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Two people flanking the Venn diagram */}
      <PersonBust cx={46} cy={118} scale={0.88} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="smile" facing={1} />
      <PersonBust cx={258} cy={118} scale={0.88} skin="#dfa378" hair="#78350f" hairStyle="bun" shirt="#f59e0b" mood="smile" facing={-1} />
    </VocabSvgCanvas>
  ),

  'keep in touch': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Curved long-distance globe arc at bottom */}
      <path d="M 24 166 Q 152 124 280 166" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2.4" />
      <SunWithRays cx={46} cy={38} r={12} rayLen={5} />
      <CrescentMoon cx={258} cy={38} r={13} fill="#fde047" stroke="#ca8a04" />

      {/* Distant friends on opposite sides holding glowing smartphones */}
      <PersonBust cx={58} cy={120} scale={0.9} skin="#fbd3b4" hair="#78350f" hairStyle="bob" shirt="#285bcc" mood="warm" facing={1} />
      <rect x="82" y="114" width="13" height="22" rx="3" transform="rotate(-14 88 125)" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />

      <PersonBust cx={246} cy={120} scale={0.9} skin="#dfa378" hair="#1e2f47" hairStyle="short" shirt="#0d9488" mood="grin" facing={-1} />
      <rect x="209" y="114" width="13" height="22" rx="3" transform="rotate(14 215 125)" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />

      {/* Dashed communication arcs across distance */}
      <path d="M 96 98 Q 152 44 208 98" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="5 5" />
      <path d="M 208 116 Q 152 84 96 116" fill="none" stroke="#ec4899" strokeWidth="2.2" strokeDasharray="5 5" />

      {/* Paper airplane flying right + heart chat bubble flying left */}
      <g className="vv-box vv-anim-slide-right">
        <polygon points="136,64 168,56 148,78 146,68" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-slide-left">
        <rect x="136" y="88" width="32" height="22" rx="8" fill="#fce7f3" stroke="#db2777" strokeWidth="2" />
        <HeartEmblem cx={152} cy={99} s={5.5} fill="#ec4899" stroke="#be185d" strokeWidth={1.5} />
      </g>
    </VocabSvgCanvas>
  ),

  'look up to someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={74} cy={170} rx={38} ry={6} />
      <GroundShadow cx={218} cy={170} rx={52} ry={7} />

      {/* Radiant golden admiration aura behind the mentor on podium */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '218px 66px' }}>
        <circle cx="218" cy="66" r="44" fill="#fef3c7" />
        <circle cx="218" cy="66" r="34" fill="#fde68a" opacity="0.7" />
      </g>
      <StarFourPoint cx={174} cy={38} r={7.5} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={42} r={8.5} fill="#f59e0b" className="vv-anim-twinkle-2" />

      {/* Elevated stone pedestal on right */}
      <rect x="174" y="142" width="88" height="24" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="184" y="116" width="68" height="26" rx="5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />

      {/* Inspiring role model standing tall atop pedestal */}
      <PersonBust cx={218} cy={70} scale={1.0} skin="#dfa378" hair="#1e2f47" hairStyle="parted" shirt="#285bcc" mood="warm" facing={-1} />
      {/* Gold star pin on mentor's lapel */}
      <StarFourPoint cx={229} cy={98} r={5.5} fill="#fbbf24" />

      {/* Younger admirer on lower left tilting head UP */}
      <PersonBust cx={74} cy={126} scale={0.82} skin="#fbd3b4" hair="#92400e" hairStyle="short" shirt="#16a34a" mood="admire" facing={1} tilt={-14} />

      {/* Upward admiration gaze line & arrow */}
      <line x1="96" y1="112" x2="178" y2="76" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 4" />
      <DirectionArrow x1={134} y1={95} x2={176} y2={77} color="#f59e0b" width={3.4} className="vv-box vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'make friends with someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={82} cy={166} rx={40} ry={6} />
      <GroundShadow cx={222} cy={166} rx={40} ry={6} />

      {/* Soft welcoming highlight around new friend on right */}
      <circle cx="222" cy="110" r="42" fill="#dcfce7" opacity="0.7" />

      {/* Pulsing ring + blossoming friendship sprout above clasped hands */}
      <circle cx="152" cy="126" r="22" fill="#86efac" opacity="0.45" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-grow">
        <line x1="152" y1="98" x2="152" y2="66" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 152 86 Q 134 80 138 68 Q 148 70 152 86 Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
        <path d="M 152 82 Q 170 76 166 64 Q 156 66 152 82 Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
        <HeartEmblem cx={152} cy={52} s={10.5} fill="#fb7185" stroke="#be123c" />
      </g>

      {/* Two new friends reaching across and clasping hands */}
      <PersonBust cx={80} cy={108} scale={0.98} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="grin" facing={1} />
      <PersonBust cx={224} cy={108} scale={0.98} skin="#f3c19d" hair="#92400e" hairStyle="ponytail" shirt="#f97316" mood="grin" facing={-1} />

      {/* Clasped handshake bridge at x=152, y=128 */}
      <path d="M 102 132 Q 128 134 146 128" fill="none" stroke="#285bcc" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 202 132 Q 176 134 158 128" fill="none" stroke="#f97316" strokeWidth="8.5" strokeLinecap="round" />
      <ellipse cx="152" cy="128" rx="11" ry="7.5" fill="#f3c19d" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="147" y1="126" x2="157" y2="130" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'see eye to eye with someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={68} cy={166} rx={38} ry={6} />
      <GroundShadow cx={236} cy={166} rx={38} ry={6} />

      {/* Two people at exact identical eye height (y = 108) */}
      <PersonBust cx={68} cy={110} scale={1.02} skin="#fbd3b4" hair="#1e2f47" hairStyle="parted" shirt="#285bcc" mood="smile" facing={1} />
      <PersonBust cx={236} cy={110} scale={1.02} skin="#dfa378" hair="#78350f" hairStyle="bob" shirt="#0d9488" mood="smile" facing={-1} />

      {/* Direct horizontal eye-to-eye alignment beam */}
      <line x1="88" y1="108" x2="216" y2="108" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
      <line x1="88" y1="108" x2="216" y2="108" stroke="#0284c7" strokeWidth="2.4" strokeDasharray="6 4" strokeLinecap="round" />
      <circle cx="88" cy="108" r="4" fill="#0284c7" />
      <circle cx="216" cy="108" r="4" fill="#0284c7" />

      {/* Shared 100% agreement speech cloud & green checkmark */}
      <g className="vv-box vv-anim-float">
        <rect x="116" y="34" width="72" height="44" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="126" y1="78" x2="102" y2="92" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="178" y1="78" x2="202" y2="92" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="152" cy="56" r="14" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
        <path d="M 145 56 L 150 61 L 160 50" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'stick up for someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={168} rx={40} ry={6} />
      <GroundShadow cx={234} cy={168} rx={34} ry={5.5} />

      {/* Soft safe shelter dome around the defended friend on right */}
      <path d="M 188 164 C 188 78 278 78 278 164" fill="#dbeafe" opacity="0.65" />

      {/* Incoming hostile red accusation bolts from the left */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={24} y1={76} x2={92} y2={84} color="#ef4444" width={3.6} />
        <DirectionArrow x1={18} y1={104} x2={90} y2={104} color="#ef4444" width={3.8} />
        <DirectionArrow x1={26} y1={132} x2={92} y2={122} color="#ef4444" width={3.6} />
      </g>

      {/* Brave friend stepping firmly in front with protective heraldic shield */}
      <PersonBust cx={158} cy={106} scale={1.02} skin="#dfa378" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="angry" facing={-1} />
      <path
        d="M 102 64 L 136 64 L 136 104 C 136 124 119 138 119 142 C 119 138 102 124 102 104 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 108 72 L 130 72 L 130 102 C 130 116 119 127 119 130 C 119 127 108 116 108 102 Z"
        fill="#60a5fa"
      />
      <StarFourPoint cx={119} cy={96} r={8} fill="#fde047" />
      {/* Deflection sparks off shield */}
      <line x1="94" y1="66" x2="100" y2="72" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="94" y1="138" x2="100" y2="132" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Protected smaller friend behind defender */}
      <PersonBust cx={234} cy={118} scale={0.82} skin="#fbd3b4" hair="#92400e" hairStyle="curly" shirt="#16a34a" mood="warm" facing={-1} />
    </VocabSvgCanvas>
  ),

  'think the world of someone': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-world`}>
          <circle cx="198" cy="88" r="42" />
        </clipPath>
      </defs>
      <GroundShadow cx={68} cy={168} rx={38} ry={6} />

      {/* Admiring person on bottom-left */}
      <PersonBust cx={68} cy={118} scale={0.98} skin="#fbd3b4" hair="#78350f" hairStyle="short" shirt="#285bcc" mood="love" facing={1} />

      {/* Thought bubble trail leading to giant thought cloud */}
      <circle cx="106" cy="94" r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="122" cy="82" r="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="198" cy="88" r="60" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.6" />

      {/* Literal glowing Earth globe + beloved person inside the thought bubble */}
      <g clipPath={`url(#${uid}-world)`}>
        <circle cx="198" cy="88" r="42" fill="#38bdf8" />
        <path d="M 164 56 Q 186 64 182 88 Q 174 108 188 126 L 154 126 Z" fill="#4ade80" />
        <path d="M 208 52 Q 232 64 228 96 Q 218 118 206 122 Z" fill="#22c55e" />
        <PersonBust cx={198} cy={96} scale={0.78} skin="#f3c19d" hair="#1e2f47" hairStyle="bun" shirt="#ec4899" mood="warm" />
      </g>
      <circle cx="198" cy="88" r="42" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      <HeartEmblem cx={154} cy={46} s={9.5} fill="#f43f5e" stroke="#be123c" className="vv-anim-heartbeat" />
      <StarFourPoint cx={246} cy={46} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={126} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Dating, conflict, and separation (7 terms)
     ======================================================================== */
  'date': () => (
    <VocabSvgCanvas bg="#f6f1ff">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />

      {/* Warm romantic bistro string lights */}
      <path d="M 20 18 Q 152 44 284 18" fill="none" stroke="#cbd5e1" strokeWidth="1.8" />
      {[64, 118, 186, 240].map((lx, idx) => (
        <circle
          key={lx}
          cx={lx}
          cy={lx === 64 || lx === 240 ? 25 : 31}
          r="4.5"
          fill="#fde047"
          className={idx % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
        />
      ))}

      {/* Couple dressed nicely across a bistro table */}
      <PersonBust cx={74} cy={110} scale={0.98} skin="#fbd3b4" hair="#1e2f47" hairStyle="parted" shirt="#1e2f47" mood="warm" facing={1} />
      <PersonBust cx={230} cy={110} scale={0.98} skin="#f3c19d" hair="#78350f" hairStyle="bun" shirt="#be123c" mood="warm" facing={-1} />

      {/* Round white-tablecloth bistro table */}
      <line x1="152" y1="138" x2="152" y2="168" stroke="#1e2f47" strokeWidth="4" />
      <line x1="128" y1="168" x2="176" y2="168" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 102 132 L 202 132 L 194 148 L 110 148 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Glowing candle + two ruby wineglasses */}
      <rect x="148" y="112" width="8" height="20" rx="2" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" />
      <g className="vv-box vv-anim-flame">
        <path d="M 152 96 C 146 104 147 111 152 111 C 157 111 158 104 152 96 Z" fill="#f59e0b" stroke="#ea580c" strokeWidth="1.5" />
      </g>

      {/* Left & Right stemmed glasses */}
      <path d="M 118 114 C 118 123 128 123 128 114 Z" fill="#f43f5e" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="123" y1="122" x2="123" y2="132" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 176 114 C 176 123 186 123 186 114 Z" fill="#f43f5e" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="181" y1="122" x2="181" y2="132" stroke="#1e2f47" strokeWidth="1.8" />

      <HeartEmblem cx={152} cy={58} s={12} fill="#fb7185" stroke="#be123c" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'fall in love with someone': () => (
    <VocabSvgCanvas bg="#fff1f5">
      <GroundShadow cx={82} cy={168} rx={40} ry={6} />
      <GroundShadow cx={224} cy={168} rx={42} ry={6} />

      {/* Radiant rose-gold aura around beloved "someone" on right */}
      <circle cx="224" cy="102" r="46" fill="#fecdd3" opacity="0.65" />
      <circle cx="224" cy="102" r="36" fill="#fda4af" opacity="0.4" />
      <StarFourPoint cx={184} cy={64} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={68} r={7.5} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Smitten protagonist swooning head-over-heels on left */}
      <PersonBust cx={82} cy={112} scale={1.0} skin="#fbd3b4" hair="#92400e" hairStyle="short" shirt="#285bcc" mood="love" facing={1} tilt={-8} />
      <HeartEmblem cx={86} cy={142} s={8.5} fill="#f43f5e" stroke="#ffffff" strokeWidth={1.8} className="vv-anim-heartbeat" />

      {/* Beloved someone on right */}
      <PersonBust cx={224} cy={106} scale={1.0} skin="#f3c19d" hair="#1e2f47" hairStyle="bob" shirt="#ec4899" mood="warm" facing={-1} />

      {/* Cascading swirl of hearts + romantic golden arrow */}
      <path d="M 108 92 Q 152 46 190 78" fill="none" stroke="#f43f5e" strokeWidth="2.4" strokeDasharray="5 5" />
      <DirectionArrow x1={164} y1={63} x2={190} y2={78} color="#f43f5e" width={3} />
      <HeartEmblem cx={126} cy={66} s={8} fill="#fb7185" stroke="#be123c" className="vv-anim-float" />
      <HeartEmblem cx={154} cy={46} s={11.5} fill="#f43f5e" stroke="#be123c" className="vv-anim-heartbeat" />
      <HeartEmblem cx={156} cy={98} s={7} fill="#fda4af" stroke="#e11d48" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'break up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={64} cy={168} rx={36} ry={6} />
      <GroundShadow cx={240} cy={168} rx={36} ry={6} />

      {/* Symmetric two-half cracked heart splitting apart in center */}
      <g transform="translate(144 82) rotate(-11)">
        <path
          d="M 0 28 C -36 4 -33 -26 -15 -26 C -5 -26 0 -17 0 -11 L -5 -2 L 3 7 L -4 17 Z"
          fill="#f43f5e"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
      <g transform="translate(160 82) rotate(11)">
        <path
          d="M 0 28 L -4 17 L 3 7 L -5 -2 L 0 -11 C 0 -17 5 -26 15 -26 C 33 -26 36 4 0 28 Z"
          fill="#f43f5e"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Couple turning & moving apart in opposite directions */}
      <PersonBust cx={64} cy={114} scale={0.96} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#475569" mood="sad" facing={-1} />
      <PersonBust cx={240} cy={114} scale={0.96} skin="#f3c19d" hair="#78350f" hairStyle="ponytail" shirt="#64748b" mood="sad" facing={1} />

      <DirectionArrow x1={116} y1={134} x2={88} y2={134} color="#64748b" width={3.2} className="vv-box vv-anim-slide-left" />
      <DirectionArrow x1={188} y1={134} x2={216} y2={134} color="#64748b" width={3.2} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'break up with someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={78} cy={168} rx={38} ry={6} />
      <GroundShadow cx={224} cy={168} rx={40} ry={6} />

      {/* Highlight on the heartbroken "someone" receiving the breakup */}
      <circle cx="224" cy="112" r="44" fill="#fee2e2" opacity="0.6" />
      <line x1="158" y1="26" x2="158" y2="168" stroke="#cbd5e1" strokeWidth="2.2" strokeDasharray="5 5" />

      {/* Left initiator ending the relationship with a firm stop hand & speech bubble */}
      <PersonBust cx={76} cy={112} scale={0.98} skin="#fbd3b4" hair="#1e2f47" hairStyle="parted" shirt="#285bcc" mood="sad" facing={1} />
      {/* Raised open stop palm */}
      <rect x="108" y="102" width="14" height="18" rx="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Breakup speech bubble directed from left person toward right person */}
      <rect x="106" y="34" width="66" height="44" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="116,78 128,78 106,90" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="117" y1="78" x2="127" y2="78" stroke="#ffffff" strokeWidth="3" />
      <HeartEmblem cx={139} cy={56} s={10} fill="#fda4af" stroke="#be123c" strokeWidth={2} />
      <polyline points="139,45 135,54 143,59 139,67" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Heartbroken partner on right with falling teardrop */}
      <PersonBust cx={224} cy={112} scale={0.98} skin="#f3c19d" hair="#78350f" hairStyle="bob" shirt="#ec4899" mood="sad" facing={-1} />
      <path
        d="M 213 116 C 210 121 211 125 213 125 C 215 125 216 121 213 116 Z"
        fill="#38bdf8"
        stroke="#0284c7"
        strokeWidth="1.2"
        className="vv-anim-drip"
      />
    </VocabSvgCanvas>
  ),

  'drift apart': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Wide calm water expanse */}
      <rect x="0" y="132" width="304" height="60" fill="#bae6fd" />
      <path d="M 0 132 Q 38 126 76 132 T 152 132 T 228 132 T 304 132 L 304 192 L 0 192 Z" fill="#7dd3fc" />

      {/* Fading stretched thread across widening water gap */}
      <line x1="94" y1="104" x2="210" y2="104" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" />

      {/* Left raft slowly drifting left */}
      <g className="vv-box vv-anim-wave">
        <PersonBust cx={68} cy={100} scale={0.82} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="sad" facing={1} />
        <rect x="34" y="134" width="68" height="12" rx="6" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="50" y1="134" x2="50" y2="146" stroke="#78350f" strokeWidth="2" />
        <line x1="86" y1="134" x2="86" y2="146" stroke="#78350f" strokeWidth="2" />
      </g>

      {/* Right raft slowly drifting right */}
      <g className="vv-box vv-anim-wave-delay">
        <PersonBust cx={236} cy={100} scale={0.82} skin="#dfa378" hair="#78350f" hairStyle="bun" shirt="#0d9488" mood="sad" facing={-1} />
        <rect x="202" y="134" width="68" height="12" rx="6" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="218" y1="134" x2="218" y2="146" stroke="#78350f" strokeWidth="2" />
        <line x1="254" y1="134" x2="254" y2="146" stroke="#78350f" strokeWidth="2" />
      </g>

      {/* Gentle water ripples & outward drift arrows */}
      <path d="M 116 158 Q 152 152 188 158" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <DirectionArrow x1={134} y1={72} x2={106} y2={72} color="#64748b" width={2.6} />
      <DirectionArrow x1={170} y1={72} x2={198} y2={72} color="#64748b" width={2.6} />
    </VocabSvgCanvas>
  ),

  'fall out with someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={80} cy={168} rx={40} ry={6} />
      <GroundShadow cx={224} cy={168} rx={40} ry={6} />

      {/* Highlight on "someone" in the quarrel */}
      <circle cx="224" cy="116" r="44" fill="#fee2e2" opacity="0.65" />

      {/* Dark storm cloud + jagged lightning bolt splitting the two angry figures */}
      <path
        d="M 116 56 A 16 16 0 0 1 136 40 A 20 20 0 0 1 172 42 A 15 15 0 0 1 188 56 Z"
        fill="#475569"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <g className="vv-box vv-anim-flame">
        <polygon
          points="156,56 140,86 153,86 144,120 168,80 154,80"
          fill="#fbbf24"
          stroke="#ea580c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* Angry back-to-back figures with crossed-arm bar & clash sparks */}
      <g className="vv-box vv-anim-shiver">
        <line x1="122" y1="88" x2="112" y2="80" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="182" y1="88" x2="192" y2="80" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      <PersonBust cx={78} cy={114} scale={1.0} skin="#fbd3b4" hair="#1e2f47" hairStyle="short" shirt="#285bcc" mood="angry" facing={-1} />
      <rect x="60" y="138" width="36" height="10" rx="5" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2" />

      <PersonBust cx={226} cy={114} scale={1.0} skin="#dfa378" hair="#78350f" hairStyle="curly" shirt="#ef4444" mood="angry" facing={1} />
      <rect x="208" y="138" width="36" height="10" rx="5" fill="#b91c1c" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'put your foot down': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Floor plane & concentric shockwave impact rings under the stomping boot */}
      <rect x="0" y="154" width="304" height="38" fill="#e2e8f0" />
      <line x1="0" y1="154" x2="304" y2="154" stroke="#1e2f47" strokeWidth="2.6" />

      <ellipse cx="176" cy="158" rx="54" ry="11" fill="none" stroke="#ef4444" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="176" cy="158" rx="36" ry="7" fill="#fecaca" opacity="0.7" />

      {/* Determined authority figure on left + red octagonal boundary emblem on right */}
      <PersonBust cx={82} cy={78} scale={0.96} skin="#fbd3b4" hair="#1e2f47" hairStyle="parted" shirt="#285bcc" mood="angry" facing={1} />

      {/* Bold red STOP octagon with firm white horizontal bar (zero text!) */}
      <polygon
        points="226,34 248,34 264,50 264,72 248,88 226,88 210,72 210,50"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="222" y="57" width="30" height="8" rx="3" fill="#ffffff" />

      {/* Prominent stomping trouser leg + sturdy boot slamming firmly onto the floor */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={164} y1={56} x2={164} y2={88} color="#ef4444" width={3.6} />
        <rect x="144" y="94" width="30" height="40" rx="5" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" />
        <path
          d="M 142 130 L 176 130 L 184 142 L 208 145 C 214 146 216 156 208 156 L 140 156 Z"
          fill="#78350f"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="140" y="151" width="72" height="6" rx="2.5" fill="#1e2f47" />
      </g>

      {/* Crisp radial ground impact lines */}
      <g stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round">
        <line x1="124" y1="146" x2="112" y2="138" />
        <line x1="226" y1="146" x2="238" y2="138" />
        <line x1="122" y1="164" x2="108" y2="168" />
        <line x1="228" y1="164" x2="242" y2="168" />
      </g>
    </VocabSvgCanvas>
  ),
}

for(const [term,scene] of Object.entries(relationships21Motion))
 LESSON_VECTORS[term]=(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>

for(const kind of [
 'bring someone up / bring up someone (alternate word order)','bring someone up','bring up someone',
 'click with someone','look up to someone','see eye to eye with someone','stick up for someone',
 'think the world of someone','break up','break up with someone','fall out with someone','put your foot down',
]) LESSON_VECTORS[kind]=()=> <Relationship21Still kind={kind}/>

export default LESSON_VECTORS
