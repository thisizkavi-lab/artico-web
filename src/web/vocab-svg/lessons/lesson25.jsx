import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {language25Repeat} from './language25Motion'
import Language25Context from './Language25Context'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 25: Speaking a foreign language (28 terms)
   Pure geometric & animated vector illustrations (viewBox="0 0 304 192")
   Zero leaked English <text>; pure SVG path glyphs for scripts & phonetics.
   ========================================================================== */

function GlyphLatinA({ cx, cy, s = 12, color = '#1d4ed8', accent = false }) {
  return (
    <g>
      <path
        d={`M ${(cx - s * 0.56).toFixed(1)} ${(cy + s * 0.68).toFixed(1)} L ${cx} ${(cy - s * 0.62).toFixed(1)} L ${(cx + s * 0.56).toFixed(1)} ${(cy + s * 0.68).toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1={(cx - s * 0.36).toFixed(1)}
        y1={(cy + s * 0.22).toFixed(1)}
        x2={(cx + s * 0.36).toFixed(1)}
        y2={(cy + s * 0.22).toFixed(1)}
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {accent && (
        <line
          x1={(cx + s * 0.05).toFixed(1)}
          y1={(cy - s * 0.88).toFixed(1)}
          x2={(cx + s * 0.38).toFixed(1)}
          y2={(cy - s * 1.16).toFixed(1)}
          stroke="#ef4444"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
    </g>
  )
}

function GlyphKanjiBun({ cx, cy, s = 12, color = '#be123c' }) {
  return (
    <g>
      <line
        x1={cx}
        y1={(cy - s * 0.78).toFixed(1)}
        x2={cx}
        y2={(cy - s * 0.44).toFixed(1)}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <line
        x1={(cx - s * 0.72).toFixed(1)}
        y1={(cy - s * 0.42).toFixed(1)}
        x2={(cx + s * 0.72).toFixed(1)}
        y2={(cy - s * 0.42).toFixed(1)}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${(cx + s * 0.42).toFixed(1)} ${(cy - s * 0.42).toFixed(1)} Q ${(cx + s * 0.14).toFixed(1)} ${(cy + s * 0.28).toFixed(1)} ${(cx - s * 0.68).toFixed(1)} ${(cy + s * 0.72).toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${(cx - s * 0.4).toFixed(1)} ${(cy - s * 0.16).toFixed(1)} Q ${(cx + s * 0.06).toFixed(1)} ${(cy + s * 0.34).toFixed(1)} ${(cx + s * 0.68).toFixed(1)} ${(cy + s * 0.72).toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </g>
  )
}

function GlyphOmega({ cx, cy, s = 12, color = '#0f766e' }) {
  return (
    <path
      d={`M ${(cx - s * 0.7).toFixed(1)} ${(cy + s * 0.62).toFixed(1)} L ${(cx - s * 0.28).toFixed(1)} ${(cy + s * 0.62).toFixed(1)} A ${(s * 0.56).toFixed(1)} ${(s * 0.58).toFixed(1)} 0 1 1 ${(cx + s * 0.28).toFixed(1)} ${(cy + s * 0.62).toFixed(1)} L ${(cx + s * 0.7).toFixed(1)} ${(cy + s * 0.62).toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

function GlyphScriptWave({ cx, cy, s = 12, color = '#b45309' }) {
  return (
    <g>
      <path
        d={`M ${(cx + s * 0.72).toFixed(1)} ${(cy - s * 0.12).toFixed(1)} Q ${(cx + s * 0.32).toFixed(1)} ${(cy + s * 0.56).toFixed(1)} ${(cx - s * 0.08).toFixed(1)} ${(cy + s * 0.06).toFixed(1)} Q ${(cx - s * 0.46).toFixed(1)} ${(cy + s * 0.58).toFixed(1)} ${(cx - s * 0.72).toFixed(1)} ${(cy + s * 0.04).toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx={(cx - s * 0.18).toFixed(1)} cy={(cy - s * 0.42).toFixed(1)} r="2" fill={color} />
      <circle cx={(cx + s * 0.22).toFixed(1)} cy={(cy - s * 0.42).toFixed(1)} r="2" fill={color} />
    </g>
  )
}

function SpeechBubble({
  x,
  y,
  w,
  h,
  rx = 13,
  fill = '#dbeafe',
  stroke = '#285bcc',
  tail = 'bl',
  className = '',
  children,
}) {
  let tailPath = null
  if (tail === 'bl') {
    tailPath = `M ${x + 16} ${y + h - 2} L ${x + 8} ${y + h + 11} L ${x + 28} ${y + h - 2}`
  } else if (tail === 'br') {
    tailPath = `M ${x + w - 28} ${y + h - 2} L ${x + w - 8} ${y + h + 11} L ${x + w - 16} ${y + h - 2}`
  } else if (tail === 'left') {
    tailPath = `M ${x + 2} ${y + h * 0.52} L ${x - 11} ${y + h * 0.68} L ${x + 2} ${y + h * 0.78}`
  } else if (tail === 'right') {
    tailPath = `M ${x + w - 2} ${y + h * 0.52} L ${x + w + 11} ${y + h * 0.68} L ${x + w - 2} ${y + h * 0.78}`
  }
  return (
    <g className={className || undefined}>
      <rect x={x} y={y + 3} width={w} height={h} rx={rx} fill="#0f172a" opacity="0.07" />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth="2.3" />
      {tailPath && (
        <path
          d={tailPath}
          fill={fill}
          stroke={stroke}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {tail === 'bl' && <line x1={x + 17} y1={y + h} x2={x + 27} y2={y + h} stroke={fill} strokeWidth="3.2" />}
      {tail === 'br' && <line x1={x + w - 27} y1={y + h} x2={x + w - 17} y2={y + h} stroke={fill} strokeWidth="3.2" />}
      {tail === 'left' && <line x1={x} y1={y + h * 0.54} x2={x} y2={y + h * 0.76} stroke={fill} strokeWidth="3.2" />}
      {tail === 'right' && <line x1={x + w} y1={y + h * 0.54} x2={x + w} y2={y + h * 0.76} stroke={fill} strokeWidth="3.2" />}
      <line
        x1={x + 10}
        y1={y + 5}
        x2={x + w - 14}
        y2={y + 5}
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.65"
      />
      {children}
    </g>
  )
}

function SpeakerProfile({
  cx,
  cy,
  flip = false,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  shirt = '#285bcc',
  speaking = true,
  scale = 1,
}) {
  const sx = flip ? -scale : scale
  return (
    <g transform={`translate(${cx} ${cy}) scale(${sx} ${scale})`}>
      {/* Shoulders */}
      <path
        d="M -28 42 C -26 20 -14 14 0 14 C 14 14 26 20 28 42 Z"
        fill={shirt}
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M -9 15 L 0 25 L 9 15" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Neck */}
      <rect x="-7" y="4" width="13" height="14" rx="5" fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
      {/* Head with side-profile nose */}
      <path
        d="M -18 -14 C -18 -29 -6 -36 8 -34 C 18 -32 22 -24 22 -16 L 28 -9 C 29 -7 27 -5 23 -5 L 22 2 C 21 9 14 12 4 12 C -10 12 -18 2 -18 -14 Z"
        fill={skin}
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Hair cap */}
      <path
        d="M -19 -11 C -21 -28 -8 -39 9 -37 C 20 -36 25 -29 23 -21 C 16 -24 8 -23 1 -19 C -5 -16 -9 -10 -12 -4 C -16 -5 -18 -8 -19 -11 Z"
        fill={hair}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Ear */}
      <path d="M -8 -11 A 5 6 0 1 0 -8 1" fill={skin} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Eye & brow */}
      <circle cx="11" cy="-15" r="2.3" fill="#1e2f47" />
      <path d="M 7 -20 Q 11 -23 15 -20" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      {/* Mouth */}
      {speaking ? (
        <path
          d="M 22 -1 Q 15 -1 15 4 Q 16 8 21 7"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path d="M 14 2 Q 18 6 22 2" fill="none" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      )}
    </g>
  )
}

function PersonBust({
  cx,
  cy,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  shirt = '#285bcc',
  smile = true,
  scale = 1,
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {/* Shoulders */}
      <path
        d="M -34 40 C -32 18 -18 12 0 12 C 18 12 32 18 34 40 Z"
        fill={shirt}
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M -10 13 Q 0 23 10 13" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Neck */}
      <rect x="-7" y="2" width="14" height="14" rx="5" fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
      {/* Ears */}
      <circle cx="-22" cy="-11" r="5.5" fill={skin} stroke="#1e2f47" strokeWidth="2.1" />
      <circle cx="22" cy="-11" r="5.5" fill={skin} stroke="#1e2f47" strokeWidth="2.1" />
      {/* Head */}
      <circle cx="0" cy="-13" r="22" fill={skin} stroke="#1e2f47" strokeWidth="2.4" />
      {/* Hair */}
      <path
        d="M -22 -15 C -23 -32 -10 -39 2 -38 C 15 -38 24 -30 22 -14 C 16 -22 6 -24 -4 -22 C -12 -21 -18 -18 -22 -15 Z"
        fill={hair}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="-8" cy="-12" r="2.3" fill="#1e2f47" />
      <circle cx="8" cy="-12" r="2.3" fill="#1e2f47" />
      <path d="M -12 -18 Q -8 -21 -4 -18" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 4 -18 Q 8 -21 12 -18" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      {/* Cheeks */}
      <ellipse cx="-13" cy="-6" rx="3.5" ry="2" fill="#fb7185" opacity="0.35" />
      <ellipse cx="13" cy="-6" rx="3.5" ry="2" fill="#fb7185" opacity="0.35" />
      {/* Mouth */}
      {smile ? (
        <path d="M -6 -3 Q 0 3 6 -3" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <circle cx="0" cy="-2" r="3.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.9" />
      )}
    </g>
  )
}

function CheckBadge({ cx, cy, r = 11, fill = '#16a34a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#ffffff" strokeWidth="2.2" />
      <path
        d={`M ${(cx - r * 0.42).toFixed(1)} ${cy} L ${(cx - r * 0.1).toFixed(1)} ${(cy + r * 0.34).toFixed(1)} L ${(cx + r * 0.46).toFixed(1)} ${(cy - r * 0.32).toFixed(1)}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Language and proficiency (11 terms)
     ======================================================================== */
  'languages': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="152" cy="96" r="43" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      <circle cx="152" cy="96" r="58" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="5 5" />

      {/* Central Earth Globe */}
      <g clipPath={`url(#${uid}-globe)`}>
        <circle cx="152" cy="96" r="43" fill="#38bdf8" />
        <path d="M 114 66 Q 136 60 144 78 Q 150 96 136 112 Q 124 128 112 118 Z" fill="#22c55e" />
        <path d="M 162 58 Q 186 64 190 88 Q 186 116 170 130 Q 158 116 164 94 Z" fill="#4ade80" />
        <ellipse cx="152" cy="96" rx="21" ry="43" stroke="#ffffff" strokeWidth="1.4" opacity="0.45" />
        <line x1="109" y1="96" x2="195" y2="96" stroke="#ffffff" strokeWidth="1.4" opacity="0.45" />
      </g>
      <circle cx="152" cy="96" r="43" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 124 72 A 34 34 0 0 1 150 60" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />

      {/* Four distinct world-script speech bubbles */}
      <SpeechBubble x={24} y={20} w={68} h={44} fill="#dbeafe" stroke="#285bcc" tail="br" className="vv-box vv-anim-float">
        <GlyphLatinA cx={58} cy={43} s={12} color="#1d4ed8" accent />
      </SpeechBubble>

      <SpeechBubble x={212} y={20} w={68} h={44} fill="#ffe4e6" stroke="#e11d48" tail="bl" className="vv-box vv-anim-float-delay">
        <GlyphKanjiBun cx={246} cy={43} s={12} color="#be123c" />
      </SpeechBubble>

      <SpeechBubble x={24} y={122} w={68} h={44} fill="#ccfbf1" stroke="#0d9488" tail="right" className="vv-box vv-anim-float-delay">
        <GlyphOmega cx={58} cy={144} s={12} color="#0f766e" />
      </SpeechBubble>

      <SpeechBubble x={212} y={122} w={68} h={44} fill="#fef3c7" stroke="#d97706" tail="left" className="vv-box vv-anim-float">
        <GlyphScriptWave cx={246} cy={144} s={12} color="#b45309" />
      </SpeechBubble>
    </VocabSvgCanvas>
  ),

  'accent': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Prosody & Acute Accent Mark Card */}
      <rect x="28" y="30" width="174" height="130" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="115" cy="92" r="32" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />

      {/* Unstressed left & right syllable blocks */}
      <rect x="46" y="102" width="28" height="12" rx="6" fill="#cbd5e1" />
      <rect x="156" y="102" width="28" height="12" rx="6" fill="#cbd5e1" />

      {/* Bold geometric vowel 'e' + bouncing acute accent mark */}
      <path
        d="M 103 99 L 127 99 A 12 13 0 1 0 125 108"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 111 72 L 126 53"
          stroke="#ef4444"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </g>

      {/* Pitch stress contour */}
      <path
        d="M 52 138 Q 84 138 97 124 Q 115 104 133 124 Q 146 138 178 138"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="115" cy="114" r="4.5" fill="#ef4444" />

      {/* Right-side vocal stress wave */}
      <SpeakerProfile cx={236} cy={116} flip skin="#fbd3b4" hair="#4338ca" shirt="#285bcc" speaking scale={0.88} />
      <rect x="218" y="42" width="8" height="22" rx="4" fill="#93c5fd" />
      <rect x="232" y="26" width="10" height="38" rx="5" fill="#ef4444" className="vv-box vv-anim-grow" />
      <rect x="248" y="44" width="8" height="20" rx="4" fill="#93c5fd" />
    </VocabSvgCanvas>
  ),

  'bilingual': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={68} ry={7} />
      {/* Symmetry mastery arc between two equal languages */}
      <path d="M 88 54 Q 152 20 216 54" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="5 4" />
      <StarFourPoint cx={152} cy={38} r={9} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Language 1 Bubble */}
      <SpeechBubble x={22} y={36} w={98} h={58} fill="#dbeafe" stroke="#285bcc" tail="br" className="vv-box vv-anim-float">
        <GlyphLatinA cx={56} cy={65} s={13} color="#1d4ed8" />
        <line x1="78" y1="58" x2="106" y2="58" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
        <line x1="78" y1="70" x2="100" y2="70" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
        <circle cx="34" cy="48" r="8" fill="#285bcc" />
        <text x="34" y="52" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">1</text>
      </SpeechBubble>

      {/* Language 2 Bubble */}
      <SpeechBubble x={184} y={36} w={98} h={58} fill="#ccfbf1" stroke="#0d9488" tail="bl" className="vv-box vv-anim-float-delay">
        <GlyphKanjiBun cx={218} cy={65} s={13} color="#0f766e" />
        <line x1="240" y1="58" x2="268" y2="58" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
        <line x1="240" y1="70" x2="262" y2="70" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" />
        <circle cx="196" cy="48" r="8" fill="#0d9488" />
        <text x="196" y="52" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">2</text>
      </SpeechBubble>

      {/* Single speaker fluent in both */}
      <PersonBust cx={152} cy={132} skin="#fbd3b4" hair="#1e2f47" shirt="#3b82f6" smile />
    </VocabSvgCanvas>
  ),

  'conversational': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={126} cy={170} rx={86} ry={7} />
      {/* Casual cafe tabletop + two warm mugs */}
      <rect x="26" y="146" width="188" height="12" rx="6" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Left Mug + Steam */}
      <path d="M 64 118 Q 60 110 66 104" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 76 118 Q 72 110 78 104" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
      <path d="M 86 126 A 7 7 0 0 1 86 140" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="54" y="122" width="32" height="24" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Right Mug + Steam */}
      <path d="M 158 118 Q 154 110 160 104" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
      <path d="M 146 126 A 7 7 0 0 0 146 140" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="146" y="122" width="32" height="24" rx="6" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Relaxed everyday chat bubbles */}
      <SpeechBubble x={30} y={30} w={96} h={54} fill="#dbeafe" stroke="#285bcc" tail="bl" className="vv-box vv-anim-float">
        <circle cx="58" cy="57" r="13" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="54" cy="54" r="1.8" fill="#1e2f47" />
        <circle cx="62" cy="54" r="1.8" fill="#1e2f47" />
        <path d="M 53 60 Q 58 65 63 60" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <line x1="80" y1="51" x2="112" y2="51" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
        <line x1="80" y1="63" x2="104" y2="63" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      </SpeechBubble>

      <SpeechBubble x={114} y={50} w={96} h={52} fill="#fef3c7" stroke="#d97706" tail="br" className="vv-box vv-anim-float-delay">
        <path
          d="M 144 82 C 133 74 134 63 140 63 C 143 63 144 66 144 68 C 144 66 145 63 148 63 C 154 63 155 74 144 82 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="1.8"
        />
        <line x1="162" y1="70" x2="196" y2="70" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        <line x1="162" y1="81" x2="188" y2="81" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      </SpeechBubble>

      {/* Right-side conversational level meter */}
      <rect x="232" y="32" width="48" height="126" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect x="242" y="44" width="28" height="28" rx="6" fill="#eff4fb" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="240" y="80" width="32" height="32" rx="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
      <CheckBadge cx={256} cy={96} r={9} fill="#16a34a" />
      <rect x="242" y="120" width="28" height="26" rx="6" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'fluent': (uid) => (
    <VocabSvgCanvas bg="#f0f7ff">
      <defs>
        <linearGradient id={`${uid}-stream`} x1="92" y1="96" x2="280" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#285bcc" />
          <stop offset="55%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      <GroundShadow cx={68} cy={166} rx={42} ry={7} />
      <SpeakerProfile cx={64} cy={112} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking />

      {/* Unbroken, smooth, effortless flow ribbons of speech & writing */}
      <g className="vv-anim-wave">
        <path
          d="M 96 102 C 132 62 172 134 214 88 C 238 62 258 76 280 68"
          fill="none"
          stroke={`url(#${uid}-stream)`}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.24"
        />
        <path
          d="M 96 102 C 132 62 172 134 214 88 C 238 62 258 76 278 68"
          fill="none"
          stroke={`url(#${uid}-stream)`}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M 100 118 C 138 86 178 148 220 108 C 244 86 262 96 280 90"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />

      {/* Sleek fountain-pen nib gliding effortlessly along the flow */}
      <g transform="translate(248 54) rotate(32)" className="vv-box vv-anim-float">
        <path d="M 0 -18 L 9 4 L 4 14 L -4 14 L -9 4 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
        <line x1="0" y1="-18" x2="0" y2="-2" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="2.2" fill="#1e2f47" />
      </g>

      <StarFourPoint cx={148} cy={62} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={52} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={264} cy={118} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'fluent in (languages)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-targetglobe`}>
          <circle cx="216" cy="98" r="37" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={170} rx={98} ry={7} />

      {/* Speaker on left */}
      <SpeakerProfile cx={54} cy={110} skin="#f3be96" hair="#312e81" shirt="#0d9488" speaking scale={0.94} />

      {/* Smooth stream entering target language */}
      <path d="M 84 102 C 108 82 126 114 152 98" fill="none" stroke="#0d9488" strokeWidth="4.5" strokeLinecap="round" className="vv-anim-wave" />
      <DirectionArrow x1={122} y1={98} x2={156} y2={98} color="#285bcc" width={3.6} head={9} className="vv-anim-slide-right" />

      {/* Visual parentheses brackets around target language globe */}
      <path d="M 172 48 Q 156 98 172 148" fill="none" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 260 48 Q 276 98 260 148" fill="none" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" />

      {/* Target Language Globe Medallion */}
      <g clipPath={`url(#${uid}-targetglobe)`}>
        <circle cx="216" cy="98" r="37" fill="#dbeafe" />
        <path d="M 180 74 Q 204 66 212 92 Q 218 116 196 132 L 178 124 Z" fill="#86efac" />
        <path d="M 226 68 Q 248 76 250 108 L 230 124 Z" fill="#4ade80" />
      </g>
      <circle cx="216" cy="98" r="37" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="216" cy="98" r="19" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" />
      <GlyphKanjiBun cx={216} cy={98} s={11} color="#1d4ed8" />

      {/* Mastery stars + checkmark */}
      <StarFourPoint cx={198} cy={44} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={38} r={8.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={234} cy={44} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-3" />
      <CheckBadge cx={246} cy={128} r={11} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'good ear for languages': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={188} cy={170} rx={58} ry={7} />

      {/* Golden talent aura around the ear */}
      <circle cx="196" cy="98" r="56" fill="#fef3c7" opacity="0.55" />
      <circle cx="196" cy="98" r="56" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 5" />

      {/* Sculpted anatomical human ear */}
      <path
        d="M 172 68 C 172 42 224 40 226 78 C 228 104 214 114 208 128 C 204 140 184 144 178 130 C 175 123 178 116 182 114"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner helix & tragus */}
      <path
        d="M 182 72 C 186 56 212 58 212 80 C 212 96 200 104 196 116"
        fill="none"
        stroke="#dfa378"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 174 92 C 184 90 186 104 176 106"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="188" cy="98" r="14" stroke="#f59e0b" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Incoming multilingual sound tokens */}
      <g className="vv-box vv-anim-float">
        <circle cx="52" cy="50" r="18" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <GlyphLatinA cx={52} cy={51} s={9.5} color="#1d4ed8" accent />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="42" cy="98" r="18" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2.2" />
        <GlyphKanjiBun cx={42} cy={98} s={9.5} color="#be123c" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="52" cy="146" r="18" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.2" />
        <GlyphOmega cx={52} cy={146} s={9.5} color="#0f766e" />
      </g>

      <DirectionArrow x1={78} y1={56} x2={152} y2={82} color="#285bcc" width={2.8} head={7} className="vv-anim-slide-right" />
      <DirectionArrow x1={68} y1={98} x2={150} y2={98} color="#e11d48" width={2.8} head={7} className="vv-anim-slide-right" />
      <DirectionArrow x1={78} y1={140} x2={152} y2={114} color="#0d9488" width={2.8} head={7} className="vv-anim-slide-right" />

      <CheckBadge cx={234} cy={52} r={12} fill="#16a34a" />
      <StarFourPoint cx={162} cy={44} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'have a good ear for languages': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={124} cy={172} rx={64} ry={7} />

      {/* Incoming foreign sound waves on left */}
      <path d="M 32 82 A 34 34 0 0 0 32 130" fill="none" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <path d="M 48 88 A 24 24 0 0 0 48 124" fill="none" stroke="#0d9488" strokeWidth="3" strokeLinecap="round" />
      <DirectionArrow x1={54} y1={106} x2={82} y2={106} color="#f59e0b" width={3.2} head={7} className="vv-anim-slide-right" />

      {/* Person possessing a sharp ear */}
      <PersonBust cx={124} cy={126} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" smile scale={1.06} />

      {/* Focal highlight spotlighting the person's ear */}
      <circle cx="99" cy="114" r="17" fill="#fbbf24" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="99" cy="114" r="12" fill="none" stroke="#f59e0b" strokeWidth="2.8" />
      {/* Cupped listening hand */}
      <path d="M 91 104 C 84 108 84 122 92 126" fill="none" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />

      {/* Instant recognition thought bubble sorting scripts */}
      <circle cx="158" cy="88" r="4.5" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
      <circle cx="170" cy="76" r="6.5" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
      <g className="vv-box vv-anim-float">
        <rect x="176" y="24" width="104" height="58" rx="18" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
        <GlyphLatinA cx={200} cy={54} s={10} color="#1d4ed8" accent />
        <GlyphKanjiBun cx={228} cy={54} s={10} color="#be123c" />
        <GlyphOmega cx={256} cy={54} s={10} color="#0f766e" />
        <CheckBadge cx={272} cy={28} r={10} fill="#16a34a" />
      </g>
      <StarFourPoint cx={96} cy={82} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'lingua franca': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={7} />

      {/* Geometric bridge uniting two speakers of different native languages */}
      <path
        d="M 84 156 L 84 132 Q 152 104 220 132 L 220 156 L 198 156 A 46 24 0 0 0 106 156 Z"
        fill="#93c5fd"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 78 132 Q 152 100 226 132" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />

      {/* Diverse Speaker A (left) and Speaker B (right) */}
      <SpeakerProfile cx={52} cy={132} skin="#fbd3b4" hair="#7c2d12" shirt="#e11d48" speaking scale={0.84} />
      <SpeakerProfile cx={252} cy={132} flip skin="#dfa378" hair="#1e2f47" shirt="#0d9488" speaking scale={0.84} />

      {/* Small distinct native badges below */}
      <circle cx="26" cy="152" r="11" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.8" />
      <GlyphKanjiBun cx={26} cy={152} s={6.5} color="#be123c" />
      <circle cx="278" cy="152" r="11" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.8" />
      <GlyphOmega cx={278} cy={152} s={6.5} color="#0f766e" />

      {/* Connectors into ONE shared bridge language bubble */}
      <path d="M 76 106 Q 102 82 122 76" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
      <path d="M 228 106 Q 202 82 182 76" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />

      {/* Shared common-language bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="96" y="22" width="112" height="58" rx="18" fill="#fef3c7" stroke="#d97706" strokeWidth="2.6" />
        <circle cx="134" cy="51" r="16" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 124 46 Q 134 40 138 52 Q 132 62 124 56 Z" fill="#4ade80" />
        <ellipse cx="134" cy="51" rx="8" ry="16" stroke="#ffffff" strokeWidth="1.2" opacity="0.6" />
        {/* Interlocking unity rings */}
        <circle cx="168" cy="51" r="9" fill="none" stroke="#285bcc" strokeWidth="2.6" />
        <circle cx="180" cy="51" r="9" fill="none" stroke="#0d9488" strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'native speaker': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={7} />

      {/* Homeland / birthplace house-pin emblem on left */}
      <path
        d="M 64 148 C 36 118 30 94 30 76 A 34 34 0 1 1 98 76 C 98 94 92 118 64 148 Z"
        fill="#dbeafe"
        stroke="#285bcc"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Cozy home inside birthplace pin */}
      <polygon points="64,52 44,70 84,70" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="49" y="70" width="30" height="24" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="59" y="78" width="10" height="16" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.7" />

      <DirectionArrow x1={102} y1={108} x2={122} y2={108} color="#285bcc" width={3} head={7} />

      {/* Natural, effortless native speaker */}
      <SpeakerProfile cx={154} cy={118} skin="#fbd3b4" hair="#1e2f47" shirt="#16a34a" speaking scale={0.96} />

      {/* Heart-to-mouth natural speech bubble */}
      <SpeechBubble x={190} y={32} w={92} h={58} fill="#dcfce7" stroke="#16a34a" tail="bl" className="vv-box vv-anim-float">
        <path
          d="M 218 69 C 207 60 208 49 214 49 C 217 49 218 52 218 54 C 218 52 219 49 222 49 C 228 49 229 60 218 69 Z"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="1.8"
        />
        <line x1="236" y1="54" x2="268" y2="54" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="236" y1="66" x2="262" y2="66" stroke="#22c55e" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="272" cy="36" r="9" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.8" />
        <text x="272" y="40" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">1</text>
      </SpeechBubble>
      <StarFourPoint cx={182} cy={30} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'rusty': (uid) => (
    <VocabSvgCanvas bg="#f8f5f0">
      <defs>
        <linearGradient id={`${uid}-metal`} x1="60" y1="36" x2="216" y2="142" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={144} cy={168} rx={84} ry={8} />

      {/* Metallic speech bubble corroded with orange-brown rust */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 74 40 L 198 40 A 16 16 0 0 1 214 56 L 214 120 A 16 16 0 0 1 198 136 L 108 136 L 84 156 L 90 136 L 74 136 A 16 16 0 0 1 58 120 L 58 56 A 16 16 0 0 1 74 40 Z"
          fill={`url(#${uid}-metal)`}
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Cobweb in top-left corner from long disuse */}
        <line x1="60" y1="42" x2="94" y2="54" stroke="#64748b" strokeWidth="1.5" />
        <line x1="60" y1="42" x2="84" y2="68" stroke="#64748b" strokeWidth="1.5" />
        <line x1="60" y1="42" x2="68" y2="76" stroke="#64748b" strokeWidth="1.5" />
        <path d="M 78 48 Q 74 56 64 60" fill="none" stroke="#64748b" strokeWidth="1.4" />
        <path d="M 90 52 Q 82 64 66 70" fill="none" stroke="#64748b" strokeWidth="1.4" />

        {/* Jammed rusty speech gears */}
        <circle cx="122" cy="90" r="21" fill="#cbd5e1" stroke="#475569" strokeWidth="3" strokeDasharray="8 5" />
        <circle cx="122" cy="90" r="8" fill="#64748b" />
        <circle cx="162" cy="96" r="17" fill="#cbd5e1" stroke="#475569" strokeWidth="3" strokeDasharray="7 4" />
        <circle cx="162" cy="96" r="6.5" fill="#64748b" />

        {/* Mottled rust patches */}
        <path d="M 164 40 L 198 40 A 16 16 0 0 1 214 56 L 214 78 Q 192 82 182 66 Q 170 54 164 40 Z" fill="#c2410c" opacity="0.88" />
        <circle cx="188" cy="58" r="7" fill="#ea580c" />
        <path d="M 58 104 Q 78 100 86 116 Q 94 130 82 136 L 74 136 A 16 16 0 0 1 58 120 Z" fill="#9a3412" opacity="0.86" />
        <circle cx="136" cy="82" r="9" fill="#c2410c" opacity="0.85" />
        <circle cx="146" cy="98" r="7" fill="#ea580c" opacity="0.9" />
      </g>

      {/* Oil can + falling golden lubricant drop */}
      <g transform="translate(248 42) rotate(-28)">
        <rect x="-14" y="-10" width="32" height="22" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M -14 -2 L -36 2 L -36 5 L -14 6 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 18 -6 A 8 8 0 1 1 18 8" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
      <path
        d="M 214 64 Q 218 72 214 76 A 4 4 0 1 1 210 72 Z"
        fill="#fbbf24"
        stroke="#b45309"
        strokeWidth="1.5"
        className="vv-anim-drip"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Language skills and study (9 terms)
     ======================================================================== */
  'grammar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={110} ry={7} />
      <rect x="24" y="22" width="256" height="144" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="24" y="22" width="256" height="24" rx="16" fill="#e2ecf9" />
      <rect x="24" y="34" width="256" height="12" fill="#e2ecf9" />

      {/* Syntax tree branches from top node */}
      <circle cx="152" cy="56" r="5" fill="#1e2f47" />
      <line x1="152" y1="56" x2="76" y2="78" stroke="#64748b" strokeWidth="2.2" />
      <line x1="152" y1="56" x2="152" y2="78" stroke="#64748b" strokeWidth="2.2" />
      <line x1="152" y1="56" x2="228" y2="78" stroke="#64748b" strokeWidth="2.2" />

      {/* Block 1: Subject puzzle piece (Blue) */}
      <path
        d="M 42 80 L 106 80 L 106 98 A 8 8 0 1 1 106 114 L 106 132 L 42 132 Z"
        fill="#dbeafe"
        stroke="#2563eb"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="99" r="7" fill="#2563eb" />
      <path d="M 60 120 C 60 110 84 110 84 120" fill="#2563eb" />

      {/* Block 2: Verb puzzle piece (Amber, interlocking) */}
      <path
        d="M 106 80 L 196 80 L 196 98 A 8 8 0 1 1 196 114 L 196 132 L 106 132 L 106 114 A 8 8 0 1 0 106 98 Z"
        fill="#fef3c7"
        stroke="#d97706"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon points="154,89 143,107 152,107 148,123 163,103 153,103" fill="#f59e0b" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round" />

      {/* Block 3: Object puzzle piece (Green, interlocking) */}
      <path
        d="M 196 80 L 262 80 L 262 132 L 196 132 L 196 114 A 8 8 0 1 0 196 98 Z"
        fill="#dcfce7"
        stroke="#16a34a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <StarFourPoint cx={231} cy={106} r={11} fill="#16a34a" className="vv-anim-twinkle" />

      {/* Sentence structure bracket & rule check */}
      <path d="M 44 144 L 44 150 L 252 150 L 252 144" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="262" cy="148" r="3" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'listening': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={98} ry={7} />

      {/* Audio player card on left */}
      <rect x="26" y="48" width="94" height="96" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="73" cy="84" r="20" fill="#285bcc" />
      <polygon points="68,74 68,94 84,84" fill="#ffffff" />
      <line x1="42" y1="122" x2="104" y2="122" stroke="#dbeafe" strokeWidth="5" strokeLinecap="round" />
      <line x1="42" y1="122" x2="76" y2="122" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" />
      <circle cx="76" cy="122" r="5" fill="#285bcc" />

      {/* Propagating acoustic soundwaves */}
      <path d="M 132 78 A 28 28 0 0 1 132 114" fill="none" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 146 68 A 40 40 0 0 1 146 124" fill="none" stroke="#0d9488" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="136" cy="96" r="16" stroke="#60a5fa" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <DirectionArrow x1={126} y1={96} x2={166} y2={96} color="#285bcc" width={3} head={7} className="vv-anim-slide-right" />

      {/* Learner wearing over-ear headphones */}
      <PersonBust cx={218} cy={118} skin="#fbd3b4" hair="#1e2f47" shirt="#0d9488" smile />
      {/* Headband & cushioned earcups */}
      <path d="M 188 104 A 30 32 0 0 1 248 104" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <rect x="181" y="94" width="12" height="24" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="243" y="94" width="12" height="24" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'pronunciation': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-mouth`}>
          <circle cx="88" cy="98" r="48" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={170} rx={102} ry={7} />

      {/* Articulatory mouth & lips study frame */}
      <circle cx="88" cy="98" r="48" fill="#ffe4e6" stroke="#1e2f47" strokeWidth="2.5" />
      <g clipPath={`url(#${uid}-mouth)`}>
        <rect x="38" y="48" width="100" height="100" fill="#fbd3b4" />
        {/* Oral cavity */}
        <ellipse cx="88" cy="100" rx="32" ry="20" fill="#4c0519" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Upper teeth */}
        <path d="M 62 88 Q 88 94 114 88 L 112 96 Q 88 100 64 96 Z" fill="#ffffff" />
        {/* Tongue arch */}
        <path d="M 68 114 Q 88 98 108 114 Q 88 122 68 114 Z" fill="#fb7185" />
        {/* Sculpted upper and lower lips */}
        <path
          d="M 52 98 Q 70 76 82 84 Q 88 88 94 84 Q 106 76 124 98 Q 106 88 88 90 Q 70 88 52 98 Z"
          fill="#e11d48"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M 52 98 Q 88 114 124 98 Q 108 126 88 126 Q 68 126 52 98 Z"
          fill="#f43f5e"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="88" cy="98" r="48" fill="none" stroke="#1e2f47" strokeWidth="2.5" />

      <DirectionArrow x1={142} y1={98} x2={166} y2={98} color="#e11d48" width={3.2} head={7} className="vv-anim-slide-right" />

      {/* IPA Phonetic Transcription Card: / əː / */}
      <rect x="172" y="46" width="106" height="104" rx="16" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      {/* Left slash / */}
      <line x1="190" y1="122" x2="204" y2="74" stroke="#285bcc" strokeWidth="3.8" strokeLinecap="round" />
      {/* Pure vector schwa symbol */}
      <path
        d="M 234 98 L 210 98 A 12 13 0 1 0 212 89"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Phonetic length triangles */}
      <polygon points="242,88 246,94 238,94" fill="#1e2f47" />
      <polygon points="242,108 246,102 238,102" fill="#1e2f47" />
      {/* Right slash / */}
      <line x1="250" y1="122" x2="264" y2="74" stroke="#285bcc" strokeWidth="3.8" strokeLinecap="round" />

      <circle cx="264" cy="58" r="8" stroke="#3b82f6" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
    </VocabSvgCanvas>
  ),

  'reading': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Focused reader head looking down at pages */}
      <circle cx="152" cy="54" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 128 52 C 128 32 142 24 154 24 C 168 24 178 34 176 52 C 168 42 140 42 128 52 Z"
        fill="#1e2f47"
        stroke="#1e2f47"
        strokeWidth="2"
      />
      {/* Downward-focused reading eyes */}
      <path d="M 140 56 Q 144 60 148 56" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 156 56 Q 160 60 164 56" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

      {/* Open hardcover book */}
      <rect x="46" y="76" width="212" height="88" rx="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      <path
        d="M 54 72 Q 103 66 152 76 L 152 158 Q 103 148 54 154 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 250 72 Q 201 66 152 76 L 152 158 Q 201 148 250 154 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Left page lines & mini picture */}
      <rect x="68" y="84" width="32" height="24" rx="4" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.6" />
      <line x1="108" y1="88" x2="138" y2="90" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="108" y1="100" x2="138" y2="102" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="118" x2="138" y2="122" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="132" x2="128" y2="135" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Right page text lines + animated reading highlight scan */}
      <line x1="166" y1="90" x2="236" y2="87" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="166" y1="104" x2="236" y2="101" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="166" y1="118" x2="236" y2="115" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="166" y1="132" x2="222" y2="130" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      <g className="vv-anim-scan">
        <rect x="163" y="106" width="76" height="10" rx="5" fill="#fde047" opacity="0.65" />
      </g>

      {/* Hands holding the book edges */}
      <ellipse cx="48" cy="118" rx="9" ry="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="256" cy="118" rx="9" ry="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'speaking': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={170} rx={82} ry={7} />

      {/* Confident speaker */}
      <SpeakerProfile cx={68} cy={114} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking />

      {/* Studio microphone */}
      <rect x="122" y="90" width="18" height="30" rx="9" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="124" y1="102" x2="138" y2="102" stroke="#64748b" strokeWidth="1.8" />
      <path d="M 117 108 A 14 14 0 0 0 145 108" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="131" y1="122" x2="131" y2="156" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="117" y1="156" x2="145" y2="156" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Expanding voice sound arcs */}
      <path d="M 152 84 A 24 24 0 0 1 152 116" fill="none" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <circle cx="146" cy="100" r="18" stroke="#3b82f6" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      {/* Active speech bubble with live voice waveform bars */}
      <SpeechBubble x={170} y={34} w={110} h={72} fill="#dbeafe" stroke="#285bcc" tail="left" className="vv-box vv-anim-float">
        {[
          [192, 22, '#60a5fa', ''],
          [208, 38, '#285bcc', 'vv-box vv-anim-grow'],
          [224, 46, '#0d9488', 'vv-box vv-anim-grow'],
          [240, 34, '#285bcc', 'vv-box vv-anim-grow'],
          [256, 20, '#60a5fa', ''],
        ].map(([bx, bh, col, cls], idx) => (
          <rect
            key={idx}
            x={bx}
            y={70 - bh / 2}
            width="8"
            height={bh}
            rx="4"
            fill={col}
            className={cls || undefined}
          />
        ))}
      </SpeechBubble>
    </VocabSvgCanvas>
  ),

  'translation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={110} ry={7} />

      {/* Source Document (Left) */}
      <rect x="28" y="28" width="98" height="134" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="28" y="28" width="98" height="28" rx="12" fill="#dbeafe" />
      <rect x="28" y="44" width="98" height="12" fill="#dbeafe" />
      <GlyphKanjiBun cx={50} cy={42} s={9} color="#1d4ed8" />
      <line x1="68" y1="42" x2="112" y2="42" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      {[74, 96, 118, 140].map((ly, i) => (
        <line key={ly} x1="42" y1={ly} x2={i === 3 ? 96 : 112} y2={ly} stroke={i === 0 ? '#3b82f6' : '#94a3b8'} strokeWidth="3.5" strokeLinecap="round" />
      ))}

      {/* Line-for-line correspondence links + equivalence seal */}
      {[74, 96, 118].map((ly) => (
        <line key={ly} x1="128" y1={ly} x2="176" y2={ly} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      ))}
      <circle cx="152" cy="96" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
      <line x1="145" y1="92" x2="159" y2="92" stroke="#b45309" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="145" y1="100" x2="159" y2="100" stroke="#b45309" strokeWidth="3.2" strokeLinecap="round" />

      {/* Translated Document (Right) */}
      <rect x="178" y="28" width="98" height="134" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="178" y="28" width="98" height="28" rx="12" fill="#dcfce7" />
      <rect x="178" y="44" width="98" height="12" fill="#dcfce7" />
      <GlyphLatinA cx={200} cy={43} s={9} color="#15803d" />
      <line x1="218" y1="42" x2="262" y2="42" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      {[74, 96, 118, 140].map((ly, i) => (
        <line key={ly} x1="192" y1={ly} x2={i === 3 ? 244 : 262} y2={ly} stroke={i === 0 ? '#16a34a' : '#94a3b8'} strokeWidth="3.5" strokeLinecap="round" />
      ))}
      <CheckBadge cx={268} cy={154} r={11} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'translate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={7} />

      {/* Input language card (Left) */}
      <SpeechBubble x={22} y={58} w={76} h={68} fill="#dbeafe" stroke="#285bcc" tail="bl" className="vv-box vv-anim-float">
        <GlyphKanjiBun cx={60} cy={92} s={15} color="#1d4ed8" />
      </SpeechBubble>

      <DirectionArrow x1={104} y1={96} x2={122} y2={96} color="#285bcc" width={3.4} head={7} className="vv-anim-slide-right" />

      {/* Active rotating conversion engine in center */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <circle cx="152" cy="96" r="27" fill="none" stroke="#0d9488" strokeWidth="3.2" strokeDasharray="14 8" />
      </g>
      <circle cx="152" cy="96" r="20" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 142 91 L 160 91 L 155 86" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 162 101 L 144 101 L 149 106" fill="none" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      <DirectionArrow x1={182} y1={96} x2={200} y2={96} color="#0d9488" width={3.4} head={7} className="vv-anim-slide-right" />

      {/* Converted output language card (Right) */}
      <SpeechBubble x={206} y={58} w={76} h={68} fill="#ccfbf1" stroke="#0d9488" tail="br" className="vv-box vv-anim-float-delay">
        <GlyphLatinA cx={244} cy={93} s={15} color="#0f766e" accent />
      </SpeechBubble>
      <StarFourPoint cx={272} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'vocabulary': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={94} ry={8} />

      {/* Fanned back flashcards */}
      <g transform="rotate(-16 152 146)">
        <rect x="96" y="28" width="110" height="132" rx="14" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.2" />
        <StarFourPoint cx={132} cy={66} r={10} fill="#a855f7" />
      </g>
      <g transform="rotate(16 152 146)">
        <rect x="96" y="28" width="110" height="132" rx="14" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.2" />
        <polygon points="176,54 164,66 188,66" fill="#0d9488" />
        <rect x="168" y="66" width="16" height="14" fill="#14b8a6" />
      </g>

      {/* Hero foreground vocabulary flashcard */}
      <g className="vv-box vv-anim-float">
        <rect x="97" y="24" width="110" height="136" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        {/* Binder ring */}
        <circle cx="114" cy="40" r="4.5" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 98 30 A 12 12 0 1 1 114 40" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />

        {/* Illustrated concept frame (crisp red apple) */}
        <rect x="113" y="48" width="78" height="62" rx="10" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.8" />
        <path d="M 152 64 Q 155 55 160 57" fill="none" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 153 61 Q 164 54 167 63 Q 158 66 153 61 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
        <path
          d="M 152 66 C 142 62 132 70 134 83 C 136 95 145 101 152 98 C 159 101 168 95 170 83 C 172 70 162 62 152 66 Z"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="2"
        />
        <path d="M 140 74 A 8 10 0 0 1 145 69" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.75" />

        {/* Word & definition bars */}
        <rect x="117" y="122" width="70" height="8" rx="4" fill="#285bcc" />
        <rect x="125" y="136" width="54" height="6" rx="3" fill="#94a3b8" />
      </g>
    </VocabSvgCanvas>
  ),

  'pick something up quickly': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={206} cy={172} rx={68} ry={7} />

      {/* Fast zooming language tiles + speed lines */}
      <g className="vv-anim-slide-right">
        <line x1="20" y1="62" x2="48" y2="62" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="54" y="44" width="38" height="34" rx="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <GlyphLatinA cx={73} cy={61} s={9.5} color="#1d4ed8" />

        <line x1="16" y1="108" x2="42" y2="108" stroke="#2dd4bf" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="48" y="90" width="38" height="34" rx="9" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.2" />
        <GlyphKanjiBun cx={67} cy={107} s={9.5} color="#0f766e" />
      </g>

      {/* Horseshoe magnet snapping up new skills */}
      <g transform="translate(136 86) rotate(-90)">
        <path
          d="M -22 -18 L -22 6 A 22 22 0 0 0 22 6 L 22 -18 L 10 -18 L 10 6 A 10 10 0 0 1 -10 6 L -10 -18 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <rect x="-22" y="-22" width="12" height="9" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
        <rect x="10" y="-22" width="12" height="9" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <path d="M 104 72 Q 112 86 104 100" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Quick learner smiling */}
      <PersonBust cx={218} cy={124} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" smile />

      {/* Speed lightning badge emphasizing "quickly" */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="256" cy="48" r="21" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
        <polygon
          points="260,33 247,50 256,50 252,65 266,46 257,46"
          fill="#f59e0b"
          stroke="#b45309"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={182} cy={48} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Understanding and interaction (8 terms)
     ======================================================================== */
  'conversation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />

      {/* Two speakers facing one another in warm dialogue */}
      <SpeakerProfile cx={64} cy={126} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking scale={0.95} />
      <SpeakerProfile cx={240} cy={126} flip skin="#f3be96" hair="#7c2d12" shirt="#f97316" speaking scale={0.95} />

      {/* Overlapping back-and-forth speech bubbles */}
      <SpeechBubble x={86} y={24} w={88} h={48} fill="#dbeafe" stroke="#285bcc" tail="bl" className="vv-box vv-anim-float">
        <line x1="104" y1="42" x2="156" y2="42" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="104" y1="54" x2="142" y2="54" stroke="#60a5fa" strokeWidth="3.2" strokeLinecap="round" />
      </SpeechBubble>

      <SpeechBubble x={130} y={54} w={88} h={48} fill="#ffedd5" stroke="#ea580c" tail="br" className="vv-box vv-anim-float-delay">
        <circle cx="150" cy="78" r="4" fill="#ea580c" />
        <circle cx="164" cy="78" r="4" fill="#ea580c" />
        <line x1="178" y1="78" x2="202" y2="78" stroke="#fb923c" strokeWidth="3.2" strokeLinecap="round" />
      </SpeechBubble>
    </VocabSvgCanvas>
  ),

  'language barrier': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={7} />

      {/* Left speaker blocked */}
      <SpeakerProfile cx={48} cy={128} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking scale={0.88} />
      <SpeechBubble x={70} y={48} w={54} h={42} fill="#dbeafe" stroke="#285bcc" tail="bl">
        <GlyphLatinA cx={97} cy={69} s={10} color="#1d4ed8" />
      </SpeechBubble>
      <g className="vv-box vv-anim-bounce">
        <text x="46" y="64" textAnchor="middle" fill="#ef4444" fontSize="22" fontWeight="800">?</text>
      </g>

      {/* Right speaker blocked */}
      <SpeakerProfile cx={256} cy={128} flip skin="#dfa378" hair="#1e2f47" shirt="#0d9488" speaking scale={0.88} />
      <SpeechBubble x={180} y={66} w={54} h={42} fill="#ccfbf1" stroke="#0d9488" tail="br">
        <GlyphKanjiBun cx={207} cy={87} s={10} color="#0f766e" />
      </SpeechBubble>
      <g className="vv-box vv-anim-bounce">
        <text x="258" y="64" textAnchor="middle" fill="#ef4444" fontSize="22" fontWeight="800">?</text>
      </g>

      {/* Heavy brick wall dividing the two speakers */}
      <rect x="134" y="22" width="36" height="146" rx="4" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.6" />
      {[42, 62, 82, 102, 122, 142].map((wy, idx) => (
        <g key={wy}>
          <line x1="134" y1={wy} x2="170" y2={wy} stroke="#f1f5f9" strokeWidth="2.2" />
          <line
            x1={idx % 2 === 0 ? 152 : 144}
            y1={wy - 20}
            x2={idx % 2 === 0 ? 152 : 144}
            y2={wy}
            stroke="#f1f5f9"
            strokeWidth="2.2"
          />
        </g>
      ))}
      {/* Blocked impact marks on wall */}
      <path d="M 127 64 L 133 69 L 127 74" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 177 82 L 171 87 L 177 92" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'language exchange': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />

      {/* Partner 1 (Left) and Partner 2 (Right) */}
      <PersonBust cx={56} cy={122} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" smile scale={0.9} />
      <PersonBust cx={248} cy={122} skin="#f3be96" hair="#7c2d12" shirt="#0d9488" smile scale={0.9} />

      {/* Top arc: Language A moving Left -> Right */}
      <path d="M 86 64 Q 152 24 218 64" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="6 4" />
      <g className="vv-anim-slide-right">
        <rect x="122" y="22" width="52" height="36" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <GlyphLatinA cx={148} cy={40} s={9.5} color="#1d4ed8" />
      </g>
      <DirectionArrow x1={192} y1={50} x2={216} y2={64} color="#285bcc" width={3.2} head={8} />

      {/* Bottom arc: Language B moving Right -> Left */}
      <path d="M 214 134 Q 152 172 90 134" fill="none" stroke="#e11d48" strokeWidth="2.8" strokeDasharray="6 4" />
      <g className="vv-anim-slide-left">
        <rect x="130" y="132" width="52" height="36" rx="10" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2.2" />
        <GlyphKanjiBun cx={156} cy={150} s={9.5} color="#be123c" />
      </g>
      <DirectionArrow x1={112} y1={146} x2={88} y2={134} color="#e11d48" width={3.2} head={8} />

      {/* Central mutual swap emblem */}
      <circle cx="152" cy="96" r="19" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <path d="M 142 91 L 162 91 L 157 86" fill="none" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 162 101 L 142 101 L 147 106" fill="none" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'make yourself understood': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />

      {/* Speaker actively gesturing to get point across */}
      <SpeakerProfile cx={58} cy={126} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking scale={0.92} />
      {/* Expressive gesturing hand */}
      <g className="vv-box vv-anim-wave">
        <path d="M 80 136 Q 98 128 104 114" fill="none" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
        <circle cx="106" cy="110" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Clear pictorial speech bubble sent across */}
      <SpeechBubble x={92} y={30} w={78} h={56} fill="#fef3c7" stroke="#d97706" tail="bl" className="vv-box vv-anim-float">
        {/* Universal house/location icon inside bubble */}
        <polygon points="131,40 115,54 147,54" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="120" y="54" width="22" height="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="128" y="60" width="6" height="12" fill="#285bcc" />
      </SpeechBubble>

      <DirectionArrow x1={176} y1={62} x2={206} y2={62} color="#16a34a" width={3.6} head={8} className="vv-anim-slide-right" />

      {/* Listener nodding with bright comprehension checkmark */}
      <SpeakerProfile cx={246} cy={126} flip skin="#f3be96" hair="#7c2d12" shirt="#0d9488" speaking={false} scale={0.92} />
      <circle cx="238" cy="54" r="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
      <path d="M 229 54 L 236 61 L 249 47" fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={268} cy={36} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'mean': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={106} ry={7} />

      {/* Speaker on left */}
      <SpeakerProfile cx={52} cy={124} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking scale={0.9} />

      {/* Uttered abstract symbol bubble */}
      <SpeechBubble x={76} y={48} w={70} h={52} fill="#dbeafe" stroke="#285bcc" tail="bl">
        <path d="M 90 74 Q 100 60 111 74 T 132 74" fill="none" stroke="#1d4ed8" strokeWidth="3.4" strokeLinecap="round" />
      </SpeechBubble>

      {/* Bold equals + pointer arrow (= ->) signifying intended meaning */}
      <line x1="154" y1="70" x2="170" y2="70" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="154" y1="78" x2="170" y2="78" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <DirectionArrow x1={174} y1={74} x2={196} y2={74} color="#f59e0b" width={3.6} head={8} className="vv-anim-slide-right" />

      {/* Intended concrete meaning cloud on right */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 216 106 C 202 106 196 94 202 82 C 196 68 206 52 222 54 C 230 40 254 40 262 54 C 278 54 284 72 276 86 C 282 98 272 108 258 106 Z"
          fill="#fef3c7"
          stroke="#d97706"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M 240 91 C 223 79 224 63 233 63 C 237 63 240 67 240 70 C 240 67 243 63 247 63 C 256 63 257 79 240 91 Z"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="2.2"
          className="vv-box vv-anim-heartbeat"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'repeat': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={7} />

      {/* Speaker saying the same utterance again */}
      <SpeakerProfile cx={58} cy={116} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking scale={0.94} />

      {/* Echoed first speech bubble */}
      <rect x="100" y="74" width="78" height="54" rx="13" fill="#e2ecf9" stroke="#64748b" strokeWidth="2.2" strokeDasharray="5 4" />
      <rect x="120" y="92" width="7" height="18" rx="3.5" fill="#64748b" />
      <rect x="135" y="85" width="7" height="32" rx="3.5" fill="#64748b" />
      <rect x="150" y="94" width="7" height="14" rx="3.5" fill="#64748b" />
      <circle cx="111" cy="84" r="7.5" fill="#64748b" />
      <text x="111" y="88" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">1</text>

      {/* Circular replay loop badge */}
      <circle cx="186" cy="44" r="18" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '186px 44px' }}>
        <path d="M 176 44 A 10 10 0 1 1 186 54" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="181,54 188,50 188,58" fill="#285bcc" />
      </g>

      {/* Repeated identical foreground speech bubble */}
      <SpeechBubble x={194} y={74} w={84} h={54} fill="#dbeafe" stroke="#285bcc" tail="bl" className="vv-box vv-anim-float">
        <rect x="218" y="92" width="7" height="18" rx="3.5" fill="#285bcc" />
        <rect x="233" y="85" width="7" height="32" rx="3.5" fill="#0d9488" />
        <rect x="248" y="94" width="7" height="14" rx="3.5" fill="#285bcc" />
        <circle cx="206" cy="85" r="8" fill="#285bcc" />
        <text x="206" y="89" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">2</text>
      </SpeechBubble>
    </VocabSvgCanvas>
  ),

  'speak accurately': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={7} />

      {/* Focused speaker */}
      <SpeakerProfile cx={56} cy={112} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" speaking scale={0.94} />

      {/* Target stand */}
      <line x1="210" y1="136" x2="198" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="238" y1="136" x2="250" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />

      {/* Concentric bullseye target */}
      <circle cx="224" cy="96" r="46" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="224" cy="96" r="34" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="224" cy="96" r="22" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="224" cy="96" r="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="224" cy="96" r="18" stroke="#fbbf24" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

      {/* Precision speech arrow hitting exact center bullseye */}
      <rect x="88" y="80" width="52" height="32" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.3" />
      <line x1="98" y1="92" x2="128" y2="92" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <line x1="98" y1="101" x2="120" y2="101" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      <DirectionArrow x1={142} y1={96} x2={222} y2={96} color="#1e2f47" width={3.6} head={9} className="vv-anim-slide-right" />

      <CheckBadge cx={262} cy={52} r={12} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'understand': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={68} ry={7} />

      {/* Left: faded question mark resolving into clarity */}
      <circle cx="58" cy="92" r="20" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <text x="58" y="100" textAnchor="middle" fill="#94a3b8" fontSize="24" fontWeight="800">?</text>
      <DirectionArrow x1={84} y1={92} x2={112} y2={92} color="#64748b" width={2.8} head={7} className="vv-anim-slide-right" />

      {/* Radiant Aha! Lightbulb above head */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 52px' }}>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI * 2) / 8
          const x1 = 152 + Math.cos(a) * 27
          const y1 = 52 + Math.sin(a) * 27
          const x2 = 152 + Math.cos(a) * 36
          const y2 = 52 + Math.sin(a) * 36
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#f59e0b"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <path
        d="M 136 52 A 16 16 0 1 1 168 52 C 168 61 161 65 160 72 L 144 72 C 143 65 136 61 136 52 Z"
        fill="#fde047"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 148 58 L 148 49 Q 152 44 156 49 L 156 58" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
      <rect x="145" y="72" width="14" height="7" rx="2.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Smiling person grasping the meaning */}
      <PersonBust cx={152} cy={136} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" smile />

      {/* Right: clear comprehension exclamation & check */}
      <DirectionArrow x1={192} y1={92} x2={220} y2={92} color="#16a34a" width={2.8} head={7} className="vv-anim-slide-right" />
      <CheckBadge cx={246} cy={92} r={18} fill="#16a34a" />
      <StarFourPoint cx={268} cy={68} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

LESSON_VECTORS.repeat=(_uid,_term,still)=> <RoutineCanvas scene={language25Repeat} still={still}/>

for(const kind of [
 'accent','bilingual','fluent','fluent in (languages)','good ear for languages','have a good ear for languages',
 'lingua franca','native speaker','rusty','pick something up quickly','language barrier',
 'make yourself understood','mean','speak accurately','understand',
]) LESSON_VECTORS[kind]=()=> <Language25Context kind={kind}/>

export default LESSON_VECTORS
