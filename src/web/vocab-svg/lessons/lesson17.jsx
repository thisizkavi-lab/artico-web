import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 17: Appearance (58 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function PortraitBase({
  cx = 116,
  skin = '#fbd3b4',
  skinShade = '#eab38f',
  shirt = '#285bcc',
  shirtTrim = '#dbeafe',
  eyeColor = '#1e2f47',
  smile = true,
  backHair = null,
  frontHair = null,
  faceExtra = null,
}) {
  return (
    <g>
      <GroundShadow cx={cx} cy={174} rx={56} ry={7} />
      {backHair}
      {/* Torso / Shoulders */}
      <path
        d={`M ${cx - 52} 172 C ${cx - 50} 142 ${cx - 28} 131 ${cx - 13} 129 L ${cx + 13} 129 C ${cx + 28} 131 ${cx + 50} 142 ${cx + 52} 172 Z`}
        fill={shirt}
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Collar V / Crew */}
      <path
        d={`M ${cx - 16} 130 Q ${cx} 145 ${cx + 16} 130`}
        fill={shirtTrim}
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Neck */}
      <rect
        x={cx - 11}
        y="107"
        width="22"
        height="25"
        rx="9"
        fill={skin}
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      <path
        d={`M ${cx - 10} 114 Q ${cx} 121 ${cx + 10} 114`}
        fill={skinShade}
        opacity="0.65"
      />
      {/* Ears */}
      <circle cx={cx - 32} cy="82" r="7" fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx={cx + 32} cy="82" r="7" fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
      {/* Head */}
      <path
        d={`M ${cx - 31} 73 C ${cx - 31} 47 ${cx - 18} 38 ${cx} 38 C ${cx + 18} 38 ${cx + 31} 47 ${cx + 31} 73 C ${cx + 31} 98 ${cx + 17} 115 ${cx} 115 C ${cx - 17} 115 ${cx - 31} 98 ${cx - 31} 73 Z`}
        fill={skin}
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      {/* Cheek blush */}
      <ellipse cx={cx - 18} cy="89" rx="5.5" ry="3.2" fill="#f43f5e" opacity="0.18" />
      <ellipse cx={cx + 18} cy="89" rx="5.5" ry="3.2" fill="#f43f5e" opacity="0.18" />
      {/* Eyebrows */}
      <path
        d={`M ${cx - 19} 70 Q ${cx - 12} 66 ${cx - 6} 69`}
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx + 6} 69 Q ${cx + 12} 66 ${cx + 19} 70`}
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Eyes */}
      <circle cx={cx - 12} cy="78" r="3.4" fill={eyeColor} />
      <circle cx={cx - 11} cy="76.8" r="1.1" fill="#ffffff" />
      <circle cx={cx + 12} cy="78" r="3.4" fill={eyeColor} />
      <circle cx={cx + 13} cy="76.8" r="1.1" fill="#ffffff" />
      {/* Nose */}
      <path
        d={`M ${cx} 79 L ${cx - 2} 88 Q ${cx} 90.5 ${cx + 3} 88.5`}
        stroke="#1e2f47"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mouth */}
      {smile ? (
        <path
          d={`M ${cx - 8.5} 97 Q ${cx} 103.5 ${cx + 8.5} 97`}
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      ) : (
        <line
          x1={cx - 7}
          y1="98"
          x2={cx + 7}
          y2="98"
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}
      {faceExtra}
      {frontHair}
    </g>
  )
}

function ColorSwatchCard({ x = 204, y = 46, mainColor, shineColor, rimColor = '#1e2f47', extra = null }) {
  return (
    <g>
      <rect x={x} y={y + 4} width="72" height="92" rx="14" fill="#0f172a" opacity="0.08" />
      <rect x={x} y={y} width="72" height="92" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect
        x={x + 10}
        y={y + 10}
        width="52"
        height="52"
        rx="10"
        fill={mainColor}
        stroke={rimColor}
        strokeWidth="2.2"
      />
      <path
        d={`M ${x + 17} ${y + 24} Q ${x + 36} ${y + 15} ${x + 54} ${y + 23}`}
        stroke={shineColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <line x1={x + 14} y1={y + 73} x2={x + 48} y2={y + 73} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={x + 56} cy={y + 73} r="4.5" fill={mainColor} />
      {extra}
    </g>
  )
}

function EyeColorMacro({
  uid,
  bg = '#f4f8fd',
  irisOuter,
  irisMid,
  irisInner,
  spokeColor,
  skinBg = '#fce5cf',
  browColor = '#334155',
  swatchSecond = null,
  lashStyle = 0,
}) {
  const clipId = `${uid}-eye-clip`
  const cx = 112
  const cy = 102
  return (
    <VocabSvgCanvas bg={bg}>
      <defs>
        <clipPath id={clipId}>
          <path d={`M ${cx - 62} ${cy} Q ${cx} ${cy - 42} ${cx + 62} ${cy} Q ${cx} ${cy + 40} ${cx - 62} ${cy} Z`} />
        </clipPath>
      </defs>

      {/* Soft skin card framing the close-up eye */}
      <rect x="24" y="26" width="176" height="140" rx="22" fill={skinBg} stroke="#e2c6ad" strokeWidth="2" />
      {/* Eyebrow */}
      <path
        d={
          lashStyle % 2 === 0
            ? `M ${cx - 56} ${cy - 34} Q ${cx - 8} ${cy - 54} ${cx + 54} ${cy - 32}`
            : `M ${cx - 54} ${cy - 32} C ${cx - 22} ${cy - 52} ${cx + 22} ${cy - 50} ${cx + 56} ${cy - 30}`
        }
        stroke={browColor}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Upper eyelid crease */}
      <path
        d={`M ${cx - 56} ${cy - 12} Q ${cx} ${cy - 44} ${cx + 56} ${cy - 12}`}
        stroke="#b98b6d"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Sclera + Clipped Iris */}
      <g clipPath={`url(#${clipId})`}>
        <rect x={cx - 68} y={cy - 46} width="136" height="92" fill="#ffffff" />
        <path
          d={`M ${cx - 66} ${cy - 12} Q ${cx} ${cy - 38} ${cx + 66} ${cy - 12} L ${cx + 66} ${cy - 46} L ${cx - 66} ${cy - 46} Z`}
          fill="#e2e8f0"
          opacity="0.65"
        />
        {/* Outer limbal ring + Mid Iris */}
        <circle cx={cx} cy={cy - 2} r="28" fill={irisMid} stroke={irisOuter} strokeWidth="4.2" />
        {/* Inner iris ring (especially rich for hazel / layered eyes) */}
        <circle cx={cx} cy={cy - 2} r="18" fill={irisInner} opacity="0.88" />
        {/* Radial iris fibers */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          const x1 = cx + Math.cos(a) * 11
          const y1 = cy - 2 + Math.sin(a) * 11
          const x2 = cx + Math.cos(a) * 24
          const y2 = cy - 2 + Math.sin(a) * 24
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={spokeColor}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          )
        })}
        {/* Pupil */}
        <circle cx={cx} cy={cy - 2} r="10.5" fill="#0f172a" />
        {/* Corneal specular catchlights */}
        <circle cx={cx - 9} cy={cy - 11} r="5.2" fill="#ffffff" />
        <circle cx={cx + 8} cy={cy + 6} r="2.6" fill="#ffffff" opacity="0.9" />
      </g>

      {/* Crisp almond outline & eyelashes */}
      <path
        d={`M ${cx - 62} ${cy} Q ${cx} ${cy - 42} ${cx + 62} ${cy} Q ${cx} ${cy + 40} ${cx - 62} ${cy} Z`}
        stroke="#1e2f47"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d={`M ${cx - 62} ${cy} Q ${cx} ${cy - 42} ${cx + 62} ${cy}`}
        stroke="#1e2f47"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {[-42, -22, 0, 22, 42].map((dx, idx) => (
        <path
          key={idx}
          d={`M ${cx + dx} ${cy - (20 - Math.abs(dx) * 0.25)} L ${cx + dx * 1.14} ${cy - (29 - Math.abs(dx) * 0.22)}`}
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      ))}

      {/* Right-side Iris Color Swatch Badge + Pointer */}
      <rect x="218" y="48" width="64" height="96" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <circle cx="250" cy="84" r="21" fill={irisMid} stroke={irisOuter} strokeWidth="3.2" />
      {swatchSecond ? (
        <path d="M 250 63 A 21 21 0 0 1 250 105 Z" fill={swatchSecond} />
      ) : (
        <circle cx="250" cy="84" r="10" fill={irisInner} opacity="0.8" />
      )}
      <circle cx="243" cy="77" r="4" fill="#ffffff" opacity="0.85" />
      <line x1="232" y1="122" x2="268" y2="122" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="238" y1="131" x2="262" y2="131" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />

      <DirectionArrow x1={214} y1={84} x2={152} y2={94} color={irisOuter} width={3} head={7} />
    </VocabSvgCanvas>
  )
}

function SkinToneSpectrum({ activeIdx }) {
  const tones = ['#fff3ea', '#fde2c8', '#cfa173', '#be7c46', '#593522']
  return (
    <g>
      <rect x="224" y="24" width="54" height="144" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      {tones.map((tone, i) => {
        const y = 33 + i * 26
        const active = i === activeIdx
        return (
          <g key={i}>
            <rect
              x={active ? 229 : 234}
              y={y}
              width={active ? 44 : 34}
              height="20"
              rx="6"
              fill={tone}
              stroke={active ? '#285bcc' : '#94a3b8'}
              strokeWidth={active ? '2.8' : '1.5'}
            />
            {active && (
              <circle cx="220" cy={y + 10} r="4" fill="#285bcc" />
            )}
          </g>
        )
      })}
    </g>
  )
}

function StandingFigure({
  cx,
  topY,
  bottomY = 164,
  bodyWidth = 28,
  skin = '#fbd3b4',
  topFill = '#3b82f6',
  pantsFill = '#1e3a8a',
  hairFill = '#451a03',
  dimmed = false,
}) {
  const totalH = bottomY - topY
  const headR = Math.max(9.5, Math.min(13.5, totalH * 0.11))
  const headCy = topY + headR + 2
  const neckY = headCy + headR
  const torsoTop = neckY + 3
  const torsoBottom = topY + totalH * 0.58
  const legBottom = bottomY - 5
  const op = dimmed ? 0.36 : 1
  const stroke = dimmed ? '#64748b' : '#1e2f47'
  const halfW = bodyWidth / 2

  return (
    <g opacity={op}>
      <GroundShadow cx={cx} cy={bottomY + 2} rx={halfW + 8} ry={4.5} opacity={dimmed ? 0.05 : 0.12} />
      {/* Legs */}
      <rect
        x={cx - halfW * 0.68}
        y={torsoBottom - 2}
        width={halfW * 0.56}
        height={legBottom - torsoBottom + 2}
        rx="4"
        fill={dimmed ? '#cbd5e1' : pantsFill}
        stroke={stroke}
        strokeWidth="2.1"
      />
      <rect
        x={cx + halfW * 0.12}
        y={torsoBottom - 2}
        width={halfW * 0.56}
        height={legBottom - torsoBottom + 2}
        rx="4"
        fill={dimmed ? '#cbd5e1' : pantsFill}
        stroke={stroke}
        strokeWidth="2.1"
      />
      {/* Shoes */}
      <rect x={cx - halfW * 0.78} y={legBottom - 2} width={halfW * 0.7} height="7" rx="3.5" fill={stroke} />
      <rect x={cx + halfW * 0.08} y={legBottom - 2} width={halfW * 0.7} height="7" rx="3.5" fill={stroke} />
      {/* Arms */}
      <rect
        x={cx - halfW - 6}
        y={torsoTop + 2}
        width="7"
        height={(torsoBottom - torsoTop) * 0.88}
        rx="3.5"
        fill={dimmed ? '#e2e8f0' : topFill}
        stroke={stroke}
        strokeWidth="2"
      />
      <rect
        x={cx + halfW - 1}
        y={torsoTop + 2}
        width="7"
        height={(torsoBottom - torsoTop) * 0.88}
        rx="3.5"
        fill={dimmed ? '#e2e8f0' : topFill}
        stroke={stroke}
        strokeWidth="2"
      />
      {/* Torso */}
      <rect
        x={cx - halfW}
        y={torsoTop}
        width={bodyWidth}
        height={torsoBottom - torsoTop}
        rx="8"
        fill={dimmed ? '#cbd5e1' : topFill}
        stroke={stroke}
        strokeWidth="2.2"
      />
      {/* Head + simple hair cap */}
      <circle
        cx={cx}
        cy={headCy}
        r={headR}
        fill={dimmed ? '#e2e8f0' : skin}
        stroke={stroke}
        strokeWidth="2.2"
      />
      <path
        d={`M ${cx - headR} ${headCy - 1} A ${headR} ${headR} 0 0 1 ${cx + headR} ${headCy - 1} Q ${cx} ${headCy - headR * 0.55} ${cx - headR} ${headCy - 1} Z`}
        fill={dimmed ? '#94a3b8' : hairFill}
        stroke={stroke}
        strokeWidth="1.8"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Hair color, length, and texture (14 terms)
     ======================================================================== */

  'hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={104}
        shirt="#3b82f6"
        backHair={
          <path
            d="M 64 76 C 60 32 148 32 144 76 L 148 128 C 136 132 72 132 60 128 Z"
            fill="#5c3a21"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            <path
              d="M 72 72 C 74 36 134 36 136 72 C 124 54 96 52 72 72 Z"
              fill="#6f4729"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 86 48 Q 106 42 124 50" stroke="#a6754d" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        }
      />
      {/* Magnifying zoom circle showing individual hair strands & follicles */}
      <line x1="138" y1="54" x2="184" y2="68" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="4 3" />
      <circle cx="228" cy="96" r="46" fill="#ffffff" stroke="#285bcc" strokeWidth="3" />
      {/* Scalp cross-section inside zoom */}
      <path d="M 186 114 Q 228 106 270 114 L 264 134 Q 228 144 192 134 Z" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      {[208, 228, 248].map((sx, idx) => (
        <g key={sx}>
          <ellipse cx={sx} cy="122" rx="4.5" ry="6.5" fill="#d99b72" />
          <path
            d={`M ${sx} 123 C ${sx - 6 + idx * 3} 96 ${sx + 8 - idx * 2} 76 ${sx + 4} 56`}
            stroke="#5c3a21"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d={`M ${sx + 1} 102 Q ${sx + 5} 86 ${sx + 4} 68`}
            stroke="#b47b4c"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="136" cy="52" r="6" fill="none" stroke="#285bcc" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'black hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={112}
        shirt="#f59e0b"
        shirtTrim="#fef3c7"
        backHair={
          <path
            d="M 70 74 C 66 28 158 28 154 74 L 156 122 C 142 128 82 128 68 122 Z"
            fill="#0f172a"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            <path
              d="M 78 74 C 76 34 148 34 146 74 C 134 54 118 50 104 58 C 94 52 84 58 78 74 Z"
              fill="#0f172a"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Cool slate-blue sheen typical of glossy jet-black hair */}
            <path d="M 88 48 Q 112 40 136 49" stroke="#475569" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M 94 53 Q 112 47 128 53" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        }
      />
      <ColorSwatchCard x={206} y={46} mainColor="#0f172a" shineColor="#64748b" />
      <DirectionArrow x1={202} y1={76} x2={156} y2={62} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'blond hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={112}
        shirt="#285bcc"
        shirtTrim="#dbeafe"
        eyeColor="#1d4ed8"
        backHair={
          <path
            d="M 68 78 C 64 28 160 28 156 78 C 162 104 156 126 146 132 L 78 132 C 68 126 62 104 68 78 Z"
            fill="#eab308"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            <path
              d="M 76 74 C 76 32 148 32 148 74 C 136 52 114 48 92 64 C 84 68 80 70 76 74 Z"
              fill="#fde047"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 88 47 Q 114 39 138 50" stroke="#fef9c3" strokeWidth="3.8" strokeLinecap="round" />
            <StarFourPoint cx={138} cy={42} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
          </g>
        }
      />
      <ColorSwatchCard x={206} y={46} mainColor="#facc15" shineColor="#fef9c3" rimColor="#a16207" />
      <DirectionArrow x1={202} y1={76} x2={156} y2={62} color="#d97706" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'brown hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={112}
        shirt="#0d9488"
        shirtTrim="#ccfbf1"
        eyeColor="#451a03"
        backHair={
          <path
            d="M 72 76 C 68 30 156 30 152 76 L 150 116 L 74 116 Z"
            fill="#6c3b1c"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            <path
              d="M 78 72 C 78 34 146 34 146 72 C 132 58 122 52 112 52 C 102 52 92 58 78 72 Z"
              fill="#854d27"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 90 48 Q 112 41 134 48" stroke="#c2855a" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        }
      />
      <ColorSwatchCard x={206} y={46} mainColor="#854d27" shineColor="#d69e72" />
      <DirectionArrow x1={202} y1={76} x2={154} y2={62} color="#854d27" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'curly hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={110}
        skin="#dfa378"
        skinShade="#c5865a"
        shirt="#7c3aed"
        shirtTrim="#ede9fe"
        backHair={
          <g fill="#3b2314" stroke="#1e2f47" strokeWidth="2.2">
            {[
              [70, 56, 17],
              [88, 38, 18],
              [110, 34, 19],
              [132, 38, 18],
              [150, 56, 17],
              [64, 80, 16],
              [156, 80, 16],
              [68, 104, 15],
              [152, 104, 15],
            ].map(([x, y, r], idx) => (
              <circle key={idx} cx={x} cy={y} r={r} />
            ))}
          </g>
        }
        frontHair={
          <g fill="none" stroke="#85532c" strokeWidth="2.2" strokeLinecap="round">
            <path d="M 82 44 A 7 7 0 1 1 92 52" />
            <path d="M 104 38 A 7 7 0 1 1 116 46" />
            <path d="M 128 44 A 7 7 0 1 1 138 52" />
            <path d="M 64 78 A 6 6 0 1 1 72 86" />
            <path d="M 148 78 A 6 6 0 1 1 156 86" />
          </g>
        }
      />
      {/* Bouncy spiral ringlet callout */}
      <circle cx="234" cy="96" r="42" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.6" />
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 234 62 C 252 62 252 78 234 78 C 216 78 216 94 234 94 C 252 94 252 110 234 110 C 218 110 218 126 236 128"
          fill="none"
          stroke="#3b2314"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M 234 62 C 252 62 252 78 234 78 C 216 78 216 94 234 94 C 252 94 252 110 234 110"
          fill="none"
          stroke="#a16207"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'frizzy hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={114}
        shirt="#ec4899"
        shirtTrim="#fce7f3"
        smile={false}
        backHair={
          <polygon
            points="114,20 132,26 150,22 162,38 176,48 168,68 180,86 168,104 174,122 152,126 76,126 54,122 60,104 48,86 60,68 52,48 66,38 78,22 96,26"
            fill="#6b4423"
            stroke="#1e2f47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
        }
        frontHair={
          <g>
            <path
              d="M 78 66 L 88 56 L 98 62 L 108 52 L 118 60 L 128 52 L 140 62 L 148 68 C 142 42 86 42 78 66 Z"
              fill="#6b4423"
              stroke="#1e2f47"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Unruly zig-zag static flyaway hairs */}
            <g className="vv-box vv-anim-shiver" stroke="#451a03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="62,42 50,34 54,26 44,20" />
              <polyline points="164,40 176,32 172,24 184,18" />
              <polyline points="50,76 38,72 42,64 32,62" />
              <polyline points="176,78 188,74 184,66 194,64" />
              <polyline points="114,22 110,12 118,8" />
            </g>
          </g>
        }
      />
      {/* Humidity + static zig-zag callout */}
      <circle cx="242" cy="96" r="38" fill="#ffffff" stroke="#ec4899" strokeWidth="2.4" />
      <polyline
        points="222,68 232,76 220,86 234,96 222,106 232,118 224,124"
        stroke="#6b4423"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="246,66 258,76 244,88 260,98 246,110 256,122"
        stroke="#6b4423"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'gray hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={112}
        shirt="#1e3a8a"
        shirtTrim="#dbeafe"
        faceExtra={
          <g stroke="#d99b72" strokeWidth="1.5" strokeLinecap="round">
            <line x1="88" y1="78" x2="84" y2="76" />
            <line x1="136" y1="78" x2="140" y2="76" />
          </g>
        }
        frontHair={
          <g>
            <path
              d="M 76 78 C 72 34 152 34 148 78 C 142 58 128 50 112 52 C 96 50 82 58 76 78 Z"
              fill="#94a3b8"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Silver-white temple & crown streaks */}
            <path d="M 88 50 Q 112 40 136 50" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
            <path d="M 80 68 Q 84 56 94 52" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 144 68 Q 140 56 130 52" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        }
      />
      <ColorSwatchCard x={206} y={46} mainColor="#94a3b8" shineColor="#f8fafc" rimColor="#475569" />
      <DirectionArrow x1={202} y1={76} x2={154} y2={60} color="#475569" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'long hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shoulder reference line */}
      <line x1="48" y1="118" x2="210" y2="118" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
      <PortraitBase
        cx={118}
        shirt="#ec4899"
        shirtTrim="#fbcfe8"
        backHair={
          <path
            d="M 76 68 C 72 26 164 26 160 68 C 164 104 170 138 162 166 C 142 172 94 172 74 166 C 66 138 72 104 76 68 Z"
            fill="#451a03"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            {/* Long front locks cascading well past shoulders to waist */}
            <path
              d="M 84 68 C 84 32 152 32 152 68 L 158 160 C 148 164 142 158 140 144 L 138 72 C 126 52 110 52 98 72 L 96 144 C 94 158 88 164 78 160 Z"
              fill="#5c2808"
              stroke="#1e2f47"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M 94 48 Q 118 39 142 48" stroke="#a16207" strokeWidth="3" strokeLinecap="round" />
          </g>
        }
      />
      {/* Vertical full-length measurement bracket + downward arrow */}
      <path d="M 196 36 L 208 36 L 208 164 L 196 164" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={232} y1={42} x2={232} y2={160} color="#285bcc" width={3.4} head={9} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'ponytail': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={124} cy={172} rx={52} ry={7} />
      {/* Side-profile neck & shoulders facing left */}
      <path
        d="M 86 170 C 90 140 108 132 126 132 C 144 132 160 142 164 170 Z"
        fill="#0d9488"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      <rect x="114" y="106" width="22" height="30" rx="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Side-profile face facing left */}
      <path
        d="M 102 62 C 102 42 122 36 140 40 C 156 44 162 62 156 86 C 152 104 138 114 118 114 C 104 114 98 106 98 96 L 90 86 L 98 78 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Profile eye, ear, smile */}
      <circle cx="108" cy="76" r="3.2" fill="#1e2f47" />
      <path d="M 103 68 Q 109 65 115 68" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 100 98 Q 107 102 112 97" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <circle cx="134" cy="84" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Pulled-back crown hair */}
      <path
        d="M 102 62 C 104 36 146 32 162 56 C 166 68 162 84 152 94 C 150 78 140 72 132 76 C 128 62 114 58 102 62 Z"
        fill="#78350f"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 116 48 Q 138 45 158 56" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />

      {/* Animated Ponytail swinging from the hair-tie pivot */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '166px 58px' }}>
        <path
          d="M 166 54 C 198 44 228 68 226 112 C 225 132 234 142 242 146 C 218 150 198 134 196 106 C 194 84 182 72 164 66 Z"
          fill="#78350f"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 176 58 C 202 56 214 78 214 106" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Bright coral scrunchie / hairband at tie point */}
      <rect
        x="159"
        y="49"
        width="12"
        height="20"
        rx="6"
        transform="rotate(18 165 59)"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2.3"
      />
      <DirectionArrow x1={246} y1={42} x2={206} y2={62} color="#ef4444" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'red hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={112}
        skin="#fde2c8"
        skinShade="#ecc29f"
        shirt="#15803d"
        shirtTrim="#dcfce7"
        eyeColor="#166534"
        backHair={
          <path
            d="M 68 78 C 64 28 160 28 156 78 C 162 106 154 130 144 136 L 80 136 C 70 130 62 106 68 78 Z"
            fill="#c2410c"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            <path
              d="M 76 74 C 76 32 148 32 148 74 C 136 56 122 48 106 58 C 92 54 84 62 76 74 Z"
              fill="#ea580c"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 88 47 Q 112 39 136 49" stroke="#fdba74" strokeWidth="3.4" strokeLinecap="round" />
          </g>
        }
      />
      <ColorSwatchCard x={206} y={46} mainColor="#ea580c" shineColor="#fed7aa" rimColor="#9a3412" />
      <DirectionArrow x1={202} y1={76} x2={156} y2={62} color="#ea580c" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'short hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Reference lines showing hair stays high above ears & shoulders */}
      <line x1="52" y1="74" x2="212" y2="74" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="52" y1="130" x2="212" y2="130" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 4" />
      <PortraitBase
        cx={118}
        shirt="#285bcc"
        shirtTrim="#dbeafe"
        frontHair={
          <g>
            {/* Crisp cropped pixie / crew cut well above the ears */}
            <path
              d="M 86 68 C 84 34 152 34 150 68 C 142 56 132 54 124 58 L 118 52 L 110 58 C 100 54 92 58 86 68 Z"
              fill="#334155"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 98 45 Q 118 39 138 45" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        }
      />
      {/* Compact vertical measurement bracket highlighting the short cropped height */}
      <path d="M 188 38 L 200 38 L 200 72 L 188 72" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={236} y1={96} x2={206} y2={56} color="#285bcc" width={3.2} head={8} />
      <rect x="218" y="98" width="54" height="36" rx="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <line x1="228" y1="112" x2="262" y2="112" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="228" y1="121" x2="248" y2="121" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'shoulder-length hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={128}
        shirt="#0d9488"
        shirtTrim="#ccfbf1"
        backHair={
          /* Bob / lob ending cleanly right on the y=131 shoulder line */
          <path
            d="M 84 72 C 80 28 176 28 172 72 L 176 130 L 80 130 Z"
            fill="#451a03"
            stroke="#1e2f47"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        }
        frontHair={
          <g>
            <path
              d="M 92 70 C 92 34 164 34 164 70 L 168 130 L 154 130 L 154 74 C 142 54 114 54 102 74 L 102 130 L 88 130 Z"
              fill="#6c3b1c"
              stroke="#1e2f47"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M 104 47 Q 128 40 152 47" stroke="#b47b4c" strokeWidth="3" strokeLinecap="round" />
          </g>
        }
      />
      {/* Bright horizontal shoulder target line where hair tips touch */}
      <line x1="36" y1="131" x2="268" y2="131" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 4" />
      <circle cx="86" cy="131" r="5.5" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      <circle cx="170" cy="131" r="5.5" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      {/* Bracket from crown down to exact shoulder line */}
      <path d="M 206 38 L 218 38 L 218 131 L 206 131" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={254} y1={84} x2={224} y2={126} color="#ef4444" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'straight hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={110}
        shirt="#3b82f6"
        shirtTrim="#dbeafe"
        backHair={
          <rect
            x="68"
            y="34"
            width="84"
            height="118"
            rx="38"
            fill="#1e293b"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            {/* Pin-straight vertical curtains */}
            <path
              d="M 70 72 C 70 34 150 34 150 72 L 150 152 L 134 152 L 134 68 L 110 50 L 86 68 L 86 152 L 70 152 Z"
              fill="#334155"
              stroke="#1e2f47"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Ruler-straight vertical shine lines */}
            <line x1="78" y1="64" x2="78" y2="146" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="142" y1="64" x2="142" y2="146" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          </g>
        }
      />
      {/* Parallel ruler-straight strands + smooth gliding comb callout */}
      <circle cx="234" cy="96" r="42" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      {[216, 226, 236].map((lx) => (
        <line key={lx} x1={lx} y1="62" x2={lx} y2="130" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      ))}
      <g className="vv-box vv-anim-slide-down">
        <rect x="246" y="76" width="12" height="36" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
        {[82, 88, 94, 100, 106].map((ty) => (
          <line key={ty} x1="238" y1={ty} x2="246" y2={ty} stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'bald': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={152}
        shirt="#0d9488"
        shirtTrim="#ccfbf1"
        frontHair={
          <g>
            {/* Completely hairless smooth dome with bright curved specular highlight */}
            <path
              d="M 130 52 A 24 18 0 0 1 168 48"
              stroke="#ffffff"
              strokeWidth="4.8"
              strokeLinecap="round"
              opacity="0.92"
            />
            <circle cx="173" cy="54" r="2.6" fill="#ffffff" opacity="0.92" />
            <StarFourPoint cx={182} cy={36} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
            <StarFourPoint cx={118} cy={42} r={6} fill="#fde68a" className="vv-anim-twinkle-2" />
          </g>
        }
      />
      <DirectionArrow x1={222} y1={52} x2={184} y2={52} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Haircuts and grooming (7 terms)
     ======================================================================== */

  'get your hair cut': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Seated person in striped salon cape getting hair actively snipped */}
      <GroundShadow cx={124} cy={174} rx={64} ry={7} />
      <path
        d="M 64 172 C 68 138 92 128 124 128 C 156 128 180 138 184 172 Z"
        fill="#dbeafe"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      {/* Salon cape stripes */}
      <line x1="94" y1="132" x2="86" y2="172" stroke="#60a5fa" strokeWidth="3" />
      <line x1="124" y1="128" x2="124" y2="172" stroke="#60a5fa" strokeWidth="3" />
      <line x1="154" y1="132" x2="162" y2="172" stroke="#60a5fa" strokeWidth="3" />
      {/* Neck + Face + Hair */}
      <rect x="113" y="108" width="22" height="22" rx="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="92" cy="84" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="156" cy="84" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 93 74 C 93 48 106 40 124 40 C 142 40 155 48 155 74 C 155 98 141 114 124 114 C 107 114 93 98 93 74 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      <circle cx="112" cy="79" r="3" fill="#1e2f47" />
      <circle cx="136" cy="79" r="3" fill="#1e2f47" />
      <path d="M 116 97 Q 124 103 132 97" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M 90 72 C 88 32 162 32 160 72 C 146 54 112 52 90 72 Z"
        fill="#78350f"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      {/* Lock being trimmed on right side */}
      <path d="M 152 50 Q 174 44 184 56" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />

      {/* Snipping Barber Scissors */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '204px 62px' }}>
        <line x1="168" y1="54" x2="232" y2="70" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <line x1="168" y1="70" x2="232" y2="54" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="204" cy="62" r="3.5" fill="#1e2f47" />
        <circle cx="240" cy="49" r="9" fill="none" stroke="#285bcc" strokeWidth="3.2" />
        <circle cx="240" cy="75" r="9" fill="none" stroke="#285bcc" strokeWidth="3.2" />
      </g>

      {/* Falling cut hair snippets */}
      <path d="M 176 86 Q 182 94 174 100" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-rain" />
      <path d="M 194 94 Q 188 102 196 108" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-rain-2" />
      <path d="M 182 112 Q 188 120 180 126" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-rain-3" />
    </VocabSvgCanvas>
  ),

  'grow your hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* 3-stage hair growth progression over time */}
      {[
        { cx: 56, stage: 0, cardBg: '#ffffff', border: '#cbd5e1' },
        { cx: 152, stage: 1, cardBg: '#ffffff', border: '#93c5fd' },
        { cx: 248, stage: 2, cardBg: '#eff6ff', border: '#285bcc' },
      ].map(({ cx, stage, cardBg, border }) => (
        <g key={stage}>
          <rect
            x={cx - 38}
            y="34"
            width="76"
            height="128"
            rx="14"
            fill={cardBg}
            stroke={border}
            strokeWidth={stage === 2 ? '2.8' : '2'}
          />
          {/* Long / Medium back hair */}
          {stage === 1 && (
            <rect x={cx - 24} y="60" width="48" height="46" rx="14" fill="#6c3b1c" stroke="#1e2f47" strokeWidth="2" />
          )}
          {stage === 2 && (
            <path
              d={`M ${cx - 26} 64 L ${cx + 26} 64 L ${cx + 30} 146 Q ${cx} 154 ${cx - 30} 146 Z`}
              fill="#6c3b1c"
              stroke="#1e2f47"
              strokeWidth="2.2"
            />
          )}
          {/* Mini shoulders + head */}
          <path
            d={`M ${cx - 28} 152 C ${cx - 26} 132 ${cx + 26} 132 ${cx + 28} 152 Z`}
            fill={stage === 2 ? '#285bcc' : '#94a3b8'}
            stroke="#1e2f47"
            strokeWidth="2"
          />
          <circle cx={cx} cy="88" r="20" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx={cx - 7} cy="88" r="2.2" fill="#1e2f47" />
          <circle cx={cx + 7} cy="88" r="2.2" fill="#1e2f47" />
          <path d={`M ${cx - 5} 97 Q ${cx} 101 ${cx + 5} 97`} stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
          {/* Top hair cap */}
          <path
            d={`M ${cx - 20} 84 C ${cx - 20} 60 ${cx + 20} 60 ${cx + 20} 84 C ${cx + 10} 72 ${cx - 10} 72 ${cx - 20} 84 Z`}
            fill="#854d27"
            stroke="#1e2f47"
            strokeWidth="2"
          />
        </g>
      ))}
      <DirectionArrow x1={96} y1={98} x2={111} y2={98} color="#285bcc" width={2.8} head={6} />
      <DirectionArrow x1={192} y1={98} x2={207} y2={98} color="#285bcc" width={2.8} head={6} className="vv-box vv-anim-slide-right" />
      <StarFourPoint cx={274} cy={48} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'hair cut': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Salon mirror framing a crisp, freshly trimmed haircut + comb & shears emblem */}
      <GroundShadow cx={120} cy={174} rx={64} ry={7} />
      <rect x="44" y="20" width="152" height="152" rx="24" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="52" y="28" width="136" height="136" rx="18" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
      {/* Mirror diagonal sheen */}
      <line x1="64" y1="54" x2="88" y2="36" stroke="#dbeafe" strokeWidth="4" strokeLinecap="round" />

      {/* Crisp freshly cut head inside mirror */}
      <path d="M 82 164 C 86 140 102 132 120 132 C 138 132 154 140 158 164 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="120" cy="92" r="26" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="110" cy="92" r="2.8" fill="#1e2f47" />
      <circle cx="130" cy="92" r="2.8" fill="#1e2f47" />
      <path d="M 113 104 Q 120 109 127 104" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Super-clean geometric fade/trim line */}
      <path
        d="M 93 86 C 92 54 148 54 147 86 L 142 74 L 98 74 Z"
        fill="#1e293b"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 88 58 A 38 34 0 0 1 152 58" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
      <StarFourPoint cx={162} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Right badge: Barber Comb & Scissors icon */}
      <circle cx="246" cy="96" r="36" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <rect x="226" y="76" width="12" height="42" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      {[82, 88, 94, 100, 106, 112].map((ty) => (
        <line key={ty} x1="238" y1={ty} x2="245" y2={ty} stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      ))}
      <line x1="252" y1="74" x2="266" y2="108" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="266" y1="74" x2="252" y2="108" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="253" cy="113" r="5" fill="none" stroke="#285bcc" strokeWidth="2.2" />
      <circle cx="265" cy="113" r="5" fill="none" stroke="#285bcc" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'have your hair cut': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-pole`}>
          <rect x="246" y="42" width="18" height="62" rx="9" />
        </clipPath>
      </defs>
      <GroundShadow cx={142} cy={174} rx={96} ry={8} />

      {/* Barber pole on salon wall */}
      <rect x="244" y="34" width="22" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <rect x="244" y="104" width="22" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <rect x="246" y="42" width="18" height="62" rx="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <g clipPath={`url(#${uid}-pole)`}>
        <g className="vv-anim-scan">
          {[30, 50, 70, 90, 110].map((py, idx) => (
            <line
              key={py}
              x1="240"
              y1={py}
              x2="270"
              y2={py - 14}
              stroke={idx % 2 === 0 ? '#ef4444' : '#285bcc'}
              strokeWidth="6"
            />
          ))}
        </g>
      </g>

      {/* Stylist / Barber standing on the left cutting the seated client's hair */}
      <path d="M 46 172 C 48 124 64 112 82 112 C 100 112 112 124 114 172 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="82" cy="78" r="20" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 62 74 C 62 52 102 52 102 74 C 92 64 72 64 62 74 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="89" cy="78" r="2.5" fill="#1e2f47" />
      <path d="M 85 88 Q 91 91 95 87" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Stylist extended arm & scissors working on client's hair */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '104px 118px' }}>
        <path d="M 102 118 L 136 86" stroke="#1e2f47" strokeWidth="15.5" strokeLinecap="round" />
        <path d="M 102 118 L 136 86" stroke="#0d9488" strokeWidth="11" strokeLinecap="round" />
        <circle cx="140" cy="83" r="6" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        <line x1="144" y1="78" x2="164" y2="70" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1="144" y1="72" x2="164" y2="80" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Seated Client in coral salon cape */}
      <rect x="172" y="154" width="10" height="18" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <line x1="156" y1="172" x2="198" y2="172" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 138 164 C 142 132 158 122 178 122 C 198 122 214 132 218 164 Z" fill="#fb7185" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="178" cy="94" r="22" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 156 90 C 156 64 200 64 200 90 C 188 78 168 78 156 90 Z" fill="#78350f" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="171" cy="94" r="2.6" fill="#1e2f47" />
      <circle cx="186" cy="94" r="2.6" fill="#1e2f47" />
      <path d="M 173 104 Q 179 109 185 104" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'shave': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={136} cy={174} rx={68} ry={7} />
      {/* Close-up lower face, jaw, and neck */}
      <rect x="116" y="128" width="40" height="38" rx="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 80 42 L 192 42 L 188 94 C 186 128 162 144 136 144 C 110 144 86 128 84 94 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.5"
      />
      {/* Nose tip & relaxed smile */}
      <path d="M 132 58 Q 136 66 142 60" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 122 82 Q 136 89 150 82" stroke="#1e2f47" strokeWidth="2.3" strokeLinecap="round" />

      {/* Fluffy white shaving cream covering left jaw & chin */}
      <path
        d="M 80 86 C 72 88 70 104 80 112 C 76 126 92 138 108 138 C 118 148 140 148 146 136 C 146 116 144 98 144 88 C 130 96 114 96 102 86 C 94 80 86 82 80 86 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 92 104 Q 104 98 114 106" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />

      {/* Clean-shaven smooth strip on the right cheek + sparkle */}
      <path d="M 146 84 L 180 84 L 176 124 L 146 128 Z" fill="#fde6d2" opacity="0.7" />
      <StarFourPoint cx={166} cy={98} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Safety cartridge razor gliding cleanly down */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="144" y="106" width="38" height="12" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="149" y1="111" x2="177" y2="111" stroke="#64748b" strokeWidth="1.6" />
        <path d="M 163 118 L 178 162" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 163 118 L 178 162" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'style your hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Person sculpting a stylish wave using a warm blow-dryer & styling comb */}
      <PortraitBase
        cx={176}
        shirt="#7c3aed"
        shirtTrim="#ede9fe"
        frontHair={
          <g>
            {/* Sculpted voluminous swept pompadour wave */}
            <path
              d="M 142 74 C 138 38 158 22 188 26 C 214 30 226 42 214 58 C 206 68 208 74 208 74 C 196 54 162 52 142 74 Z"
              fill="#3b2314"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 156 44 Q 184 32 206 44" stroke="#a16207" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        }
      />

      {/* Handheld Hairdryer on the left */}
      <g transform="rotate(-12 68 68)">
        <rect x="48" y="68" width="16" height="36" rx="6" fill="#1e2f47" />
        <path
          d="M 34 46 C 34 34 78 36 96 42 L 96 64 C 78 70 34 72 34 58 Z"
          fill="#ec4899"
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        <rect x="96" y="45" width="10" height="16" rx="2" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="54" cy="53" r="6" fill="#fbcfe8" />
      </g>

      {/* Animated warm styling airflow waves */}
      <path
        d="M 112 44 Q 124 38 136 44"
        stroke="#f59e0b"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 110 56 Q 124 50 138 56"
        stroke="#fbbf24"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />

      {/* Round styling brush / pomade jar accent at bottom-left */}
      <ellipse cx="66" cy="154" rx="22" ry="8" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="44" y="142" width="44" height="12" rx="4" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="66" cy="142" rx="22" ry="6" fill="#0284c7" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'tie your hair back': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={64} ry={7} />
      {/* Back-of-head view with both hands gathering hair inward into an elastic band */}
      <path
        d="M 94 172 C 98 140 120 130 152 130 C 184 130 206 140 210 172 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      {/* Raised elbows/arms reaching behind head */}
      <path
        d="M 98 142 L 66 96 L 122 86"
        fill="none"
        stroke="#fbd3b4"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 98 142 L 66 96 L 122 86"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 206 142 L 238 96 L 182 86"
        fill="none"
        stroke="#fbd3b4"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 206 142 L 238 96 L 182 86"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Back of head hair gathered toward center knot */}
      <circle cx="152" cy="76" r="38" fill="#5c3a21" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Tension lines converging toward the hairband */}
      <path d="M 120 56 Q 136 74 148 84" stroke="#85532c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 184 56 Q 168 74 156 84" stroke="#85532c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 152 42 L 152 82" stroke="#85532c" strokeWidth="2.2" strokeLinecap="round" />

      {/* Gathered tail falling neatly down center */}
      <path
        d="M 142 90 C 134 118 136 146 152 158 C 168 146 170 118 162 90 Z"
        fill="#451a03"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />

      {/* Elastic hairband + pulsing ring */}
      <circle cx="152" cy="88" r="16" fill="none" stroke="#ec4899" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <rect x="137" y="82" width="30" height="11" rx="5.5" fill="#ec4899" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="130" cy="86" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="174" cy="86" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Twin inward arrows showing pulling hair back */}
      <DirectionArrow x1={52} y1={56} x2={104} y2={70} color="#ec4899" width={3} head={7} />
      <DirectionArrow x1={252} y1={56} x2={200} y2={70} color="#ec4899" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Facial hair (6 terms)
     ======================================================================== */

  'facial hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Central portrait highlighting all facial hair zones + 4 mini style callouts */}
      <PortraitBase
        cx={152}
        shirt="#334155"
        shirtTrim="#e2e8f0"
        smile={false}
        frontHair={
          <path
            d="M 120 70 C 120 36 184 36 184 70 C 172 54 132 54 120 70 Z"
            fill="#451a03"
            stroke="#1e2f47"
            strokeWidth="2.3"
          />
        }
        faceExtra={
          <g>
            {/* Highlighted lower-face zone */}
            <ellipse cx="152" cy="100" rx="38" ry="22" fill="#f59e0b" opacity="0.18" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
            {/* Sideburns + Mustache + Beard combo */}
            <path
              d="M 121 76 L 126 76 L 127 94 C 132 104 142 106 152 106 C 162 106 172 104 177 94 L 178 76 L 183 76 L 182 98 C 178 114 166 122 152 122 C 138 122 126 114 122 98 Z"
              fill="#5c3a21"
              stroke="#1e2f47"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 138 95 Q 152 89 166 95 Q 158 100 152 97 Q 146 100 138 95 Z"
              fill="#3b2314"
              stroke="#1e2f47"
              strokeWidth="1.8"
            />
          </g>
        }
      />
      {/* Left & Right mini callout emblems showing variety of facial hair */}
      <rect x="24" y="42" width="56" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M 36 66 C 42 58 48 62 52 65 C 56 62 62 58 68 66 C 62 70 56 68 52 66 C 48 68 42 70 36 66 Z" fill="#451a03" />
      <line x1="80" y1="72" x2="134" y2="93" stroke="#f59e0b" strokeWidth="2" />

      <rect x="224" y="42" width="56" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M 238 56 C 238 74 266 74 266 56 L 262 56 C 260 66 244 66 242 56 Z" fill="#451a03" />
      <line x1="224" y1="72" x2="178" y2="108" stroke="#f59e0b" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'beard': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={128}
        shirt="#15803d"
        shirtTrim="#dcfce7"
        smile={false}
        frontHair={
          <path
            d="M 96 70 C 96 36 160 36 160 70 C 148 54 108 54 96 70 Z"
            fill="#5c3a21"
            stroke="#1e2f47"
            strokeWidth="2.3"
          />
        }
        faceExtra={
          <g>
            {/* Full lush rounded beard covering jaw, cheeks, and chin */}
            <path
              d="M 97 78 L 103 78 C 104 92 112 96 128 96 C 144 96 152 92 153 78 L 159 78 C 162 104 152 132 128 134 C 104 132 94 104 97 78 Z"
              fill="#5c3a21"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Mustache + warm smile opening inside beard */}
            <path d="M 112 96 Q 128 90 144 96" stroke="#3b2314" strokeWidth="4" strokeLinecap="round" />
            <path d="M 120 102 Q 128 107 136 102" stroke="#fbd3b4" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 110 116 Q 128 124 146 116" stroke="#85532c" strokeWidth="2" strokeLinecap="round" />
          </g>
        }
      />
      {/* Focal bracket + arrow highlighting the full beard */}
      <path d="M 172 82 L 184 82 L 184 134 L 172 134" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={244} y1={108} x2={192} y2={108} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'goatee': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={128}
        shirt="#285bcc"
        shirtTrim="#dbeafe"
        smile={false}
        frontHair={
          <path
            d="M 96 68 C 96 36 160 36 160 68 C 148 54 108 54 96 68 Z"
            fill="#1e293b"
            stroke="#1e2f47"
            strokeWidth="2.3"
          />
        }
        faceExtra={
          <g>
            {/* Clean-shaven smooth cheeks; sculpted chin goatee + circle frame */}
            <path
              d="M 115 95 Q 128 90 141 95 L 142 108 C 142 120 135 126 128 126 C 121 126 114 120 114 108 Z"
              fill="#1e293b"
              stroke="#1e2f47"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Mouth skin opening inside circle goatee */}
            <rect x="119" y="97" width="18" height="8" rx="4" fill="#fbd3b4" />
            <line x1="122" y1="101" x2="134" y2="101" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
            {/* Dashed red focus circle strictly around the chin goatee */}
            <circle cx="128" cy="111" r="22" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="5 4" />
          </g>
        }
      />
      <DirectionArrow x1={238} y1={111} x2={156} y2={111} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'mustache / moustache (also UK spelling)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={128}
        shirt="#7c3aed"
        shirtTrim="#ede9fe"
        smile={false}
        frontHair={
          <path
            d="M 96 70 C 96 36 160 36 160 70 C 146 52 110 52 96 70 Z"
            fill="#451a03"
            stroke="#1e2f47"
            strokeWidth="2.3"
          />
        }
        faceExtra={
          <g>
            {/* Prominent classic handlebar mustache on upper lip; completely clean chin */}
            <path
              d="M 128 95 C 122 89 112 89 104 96 C 100 99 96 97 98 93 M 100 96 C 108 103 120 102 128 97 C 136 102 148 103 156 96 C 160 93 156 99 152 96 C 144 89 134 89 128 95 Z"
              fill="#451a03"
              stroke="#1e2f47"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M 121 104 Q 128 108 135 104" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
          </g>
        }
      />
      {/* Zoomed handlebar mustache emblem on the right */}
      <circle cx="236" cy="96" r="38" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.4" />
      <path
        d="M 236 96 C 228 86 214 86 206 98 C 203 102 209 105 214 102 C 222 98 230 100 236 96 C 242 100 250 98 258 102 C 263 105 269 102 266 98 C 258 86 244 86 236 96 Z"
        fill="#451a03"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <DirectionArrow x1={194} y1={96} x2={164} y2={96} color="#7c3aed" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'sideburns': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={152}
        shirt="#d97706"
        shirtTrim="#fef3c7"
        frontHair={
          <path
            d="M 120 68 C 120 34 184 34 184 68 C 172 52 132 52 120 68 Z"
            fill="#3b2314"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        faceExtra={
          <g>
            {/* Distinct bold sideburns extending down in front of BOTH ears; clean chin & lip */}
            <path
              d="M 121 68 L 129 70 L 131 98 L 122 98 Z"
              fill="#3b2314"
              stroke="#1e2f47"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M 183 68 L 175 70 L 173 98 L 182 98 Z"
              fill="#3b2314"
              stroke="#1e2f47"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Highlight boxes around both sideburns */}
            <rect x="118" y="66" width="16" height="36" rx="5" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 3" />
            <rect x="170" y="66" width="16" height="36" rx="5" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 3" />
          </g>
        }
      />
      {/* Twin arrows pointing directly to both sideburns */}
      <DirectionArrow x1={62} y1={84} x2={112} y2={84} color="#ef4444" width={3.2} head={8} />
      <DirectionArrow x1={242} y1={84} x2={192} y2={84} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'stubble': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={110}
        shirt="#475569"
        shirtTrim="#e2e8f0"
        frontHair={
          <path
            d="M 78 68 C 78 36 142 36 142 68 C 130 54 90 54 78 68 Z"
            fill="#1e293b"
            stroke="#1e2f47"
            strokeWidth="2.3"
          />
        }
        faceExtra={
          <g>
            {/* Subtle 5-o'clock shadow shading along jaw + tiny stubble dots */}
            <path
              d="M 81 84 C 82 106 94 114 110 114 C 126 114 138 106 139 84 C 132 94 122 92 110 92 C 98 92 88 94 81 84 Z"
              fill="#94a3b8"
              opacity="0.26"
            />
            {[
              [87, 92], [92, 98], [97, 104], [104, 108], [110, 110], [116, 108], [123, 104], [128, 98], [133, 92],
              [91, 90], [98, 94], [104, 93], [116, 93], [122, 94], [129, 90], [102, 104], [110, 106], [118, 104],
            ].map(([sx, sy], idx) => (
              <circle key={idx} cx={sx} cy={sy} r="1.15" fill="#1e293b" />
            ))}
          </g>
        }
      />
      {/* Magnifying zoom circle showing tiny short 1mm stubble sprouts on skin */}
      <line x1="132" y1="102" x2="188" y2="96" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="4 3" />
      <circle cx="232" cy="96" r="42" fill="#fbd3b4" stroke="#285bcc" strokeWidth="3" />
      {[
        [208, 78], [224, 74], [240, 76], [254, 82],
        [204, 96], [220, 94], [236, 95], [252, 98],
        [212, 114], [228, 112], [244, 114],
      ].map(([zx, zy], idx) => (
        <line
          key={idx}
          x1={zx}
          y1={zy + 3}
          x2={zx + 2}
          y2={zy - 3}
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Eyes and skin (14 terms)
     ======================================================================== */

  'eyes': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Expressive symmetrical pair of eyes */}
      <defs>
        <clipPath id={`${uid}-left-eye`}>
          <path d="M 42 102 Q 92 68 142 102 Q 92 132 42 102 Z" />
        </clipPath>
        <clipPath id={`${uid}-right-eye`}>
          <path d="M 162 102 Q 212 68 262 102 Q 212 132 162 102 Z" />
        </clipPath>
      </defs>
      <rect x="22" y="34" width="260" height="124" rx="24" fill="#fde6d2" stroke="#e2c6ad" strokeWidth="2" />

      {[
        { cx: 92, clip: `${uid}-left-eye`, browD: 'M 44 68 Q 92 50 138 72' },
        { cx: 212, clip: `${uid}-right-eye`, browD: 'M 166 72 Q 212 50 260 68' },
      ].map(({ cx, clip, browD }, idx) => (
        <g key={idx}>
          <path d={browD} stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
          <g clipPath={`url(#${clip})`}>
            <rect x={cx - 54} y="66" width="108" height="72" fill="#ffffff" />
            <circle cx={cx} cy="100" r="20" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="3.2" />
            <circle cx={cx} cy="100" r="8.5" fill="#0f172a" />
            <circle cx={cx - 6} cy="93" r="4" fill="#ffffff" />
            <circle cx={cx + 5} cy="105" r="2" fill="#ffffff" />
          </g>
          <path
            d={`M ${cx - 50} 102 Q ${cx} 68 ${cx + 50} 102 Q ${cx} 132 ${cx - 50} 102 Z`}
            stroke="#1e2f47"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d={`M ${cx - 50} 102 Q ${cx} 68 ${cx + 50} 102`} stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'blue eyes': (uid) =>
    EyeColorMacro({
      uid,
      irisOuter: '#1d4ed8',
      irisMid: '#3b82f6',
      irisInner: '#93c5fd',
      spokeColor: '#dbeafe',
      skinBg: '#fde6d2',
      browColor: '#92400e',
      lashStyle: 0,
    }),

  'brown eyes': (uid) =>
    EyeColorMacro({
      uid,
      irisOuter: '#451a03',
      irisMid: '#78350f',
      irisInner: '#b45309',
      spokeColor: '#d97706',
      skinBg: '#f6d0b0',
      browColor: '#291509',
      lashStyle: 1,
    }),

  'gray eyes': (uid) =>
    EyeColorMacro({
      uid,
      irisOuter: '#475569',
      irisMid: '#94a3b8',
      irisInner: '#cbd5e1',
      spokeColor: '#f1f5f9',
      skinBg: '#fce8d8',
      browColor: '#475569',
      lashStyle: 0,
    }),

  'green eyes': (uid) =>
    EyeColorMacro({
      uid,
      irisOuter: '#14532d',
      irisMid: '#16a34a',
      irisInner: '#4ade80',
      spokeColor: '#bbf7d0',
      skinBg: '#fde4cf',
      browColor: '#9a3412',
      lashStyle: 1,
    }),

  'hazel eyes': (uid) =>
    EyeColorMacro({
      uid,
      irisOuter: '#3f6212',
      irisMid: '#65a30d',
      irisInner: '#d97706',
      spokeColor: '#fbbf24',
      skinBg: '#f7d5b8',
      browColor: '#5c3a21',
      swatchSecond: '#d97706',
      lashStyle: 0,
    }),

  'dark skin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={108}
        skin="#593522"
        skinShade="#3e2214"
        shirt="#f59e0b"
        shirtTrim="#fef3c7"
        eyeColor="#0f172a"
        frontHair={
          <path
            d="M 74 72 C 70 30 146 30 142 72 C 130 54 86 54 74 72 Z"
            fill="#0f172a"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        faceExtra={
          /* Warm cheek specular highlight on rich dark skin */
          <g opacity="0.32">
            <ellipse cx="91" cy="86" rx="5" ry="3" fill="#a67254" />
            <ellipse cx="125" cy="86" rx="5" ry="3" fill="#a67254" />
          </g>
        }
      />
      <SkinToneSpectrum activeIdx={4} />
      <DirectionArrow x1={214} y1={147} x2={156} y2={106} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'fair skin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={108}
        skin="#fde2c8"
        skinShade="#ecc6a5"
        shirt="#1e3a8a"
        shirtTrim="#dbeafe"
        eyeColor="#2563eb"
        frontHair={
          <path
            d="M 76 74 C 74 34 142 34 140 74 C 128 54 92 52 76 74 Z"
            fill="#d97706"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
      />
      <SkinToneSpectrum activeIdx={1} />
      <DirectionArrow x1={214} y1={69} x2={148} y2={84} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'freckles': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Close-up of nose bridge and cheeks sprinkled with warm cinnamon freckles */}
      <rect x="26" y="28" width="158" height="136" rx="24" fill="#fde2c8" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Eyes + Nose bridge + Smile */}
      <circle cx="72" cy="68" r="5" fill="#15803d" />
      <circle cx="74" cy="66" r="1.6" fill="#ffffff" />
      <circle cx="138" cy="68" r="5" fill="#15803d" />
      <circle cx="140" cy="66" r="1.6" fill="#ffffff" />
      <path d="M 60 56 Q 72 50 84 55" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 126 55 Q 138 50 150 56" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 105 68 L 101 96 Q 105 101 111 97" stroke="#1e2f47" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M 90 126 Q 105 135 120 126" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      {/* Cluster of freckles across both cheeks and nose bridge */}
      <g fill="#b45309">
        {[
          [52, 92, 2], [60, 88, 1.6], [68, 95, 2.2], [56, 102, 1.8], [66, 106, 1.6], [76, 98, 2], [82, 92, 1.5],
          [94, 90, 1.6], [105, 88, 1.8], [116, 90, 1.6],
          [128, 92, 1.8], [136, 98, 2.2], [146, 89, 1.7], [156, 94, 2], [142, 106, 1.8], [152, 104, 1.6],
        ].map(([fx, fy, fr], idx) => (
          <circle key={idx} cx={fx} cy={fy} r={fr} />
        ))}
      </g>

      {/* Magnifying zoom circle highlighting the scattered freckle cluster */}
      <circle cx="238" cy="96" r="40" fill="#fde2c8" stroke="#d97706" strokeWidth="3" />
      {[
        [218, 82, 3.2], [234, 76, 2.6], [250, 84, 3.5], [224, 98, 3],
        [242, 96, 3.6], [258, 102, 2.6], [228, 112, 2.8], [246, 114, 3.2],
      ].map(([zx, zy, zr], idx) => (
        <circle key={idx} cx={zx} cy={zy} r={zr} fill="#b45309" />
      ))}
      <DirectionArrow x1={194} y1={96} x2={164} y2={96} color="#d97706" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'mole (skin)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Smooth cheek & jawline featuring ONE distinct beauty mark / skin mole */}
      <PortraitBase
        cx={108}
        skin="#fbd3b4"
        skinShade="#eab38f"
        shirt="#0d9488"
        shirtTrim="#ccfbf1"
        frontHair={
          <path
            d="M 76 72 C 76 34 140 34 140 72 C 128 52 88 52 76 72 Z"
            fill="#334155"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        faceExtra={
          <g>
            {/* Pulsing focus ring around the single beauty mark on the cheek */}
            <circle cx="124" cy="93" r="10" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
            <circle cx="124" cy="93" r="3.2" fill="#3b2314" />
          </g>
        }
      />
      {/* Magnifying loupe zooming in on the single distinct skin mole */}
      <line x1="132" y1="93" x2="192" y2="96" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="236" cy="96" r="40" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="236" cy="96" r="9.5" fill="#3b2314" stroke="#291509" strokeWidth="1.8" />
      <circle cx="233" cy="93" r="2.2" fill="#85532c" opacity="0.65" />
      {/* Magnifier handle */}
      <line x1="266" y1="124" x2="282" y2="140" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'olive skin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PortraitBase
        cx={108}
        skin="#b8956c"
        skinShade="#927053"
        shirt="#0f766e"
        shirtTrim="#ccfbf1"
        eyeColor="#3b2314"
        frontHair={
          <path
            d="M 74 74 C 72 32 144 32 142 74 C 130 54 86 54 74 74 Z"
            fill="#1e293b"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
      />
      <SkinToneSpectrum activeIdx={2} />
      <DirectionArrow x1={214} y1={95} x2={150} y2={92} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'pale skin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sun-blocking shade umbrella keeping porcelain-pale skin out of sunlight */}
      <path d="M 38 44 A 62 28 0 0 1 156 44 Z" fill="#6366f1" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="58" y1="30" x2="58" y2="168" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <PortraitBase
        cx={112}
        skin="#fff3ea"
        skinShade="#edd7c7"
        shirt="#334155"
        shirtTrim="#e2e8f0"
        frontHair={
          <path
            d="M 80 72 C 80 36 144 36 144 72 C 132 54 92 54 80 72 Z"
            fill="#1e293b"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
      />
      <SkinToneSpectrum activeIdx={0} />
      <DirectionArrow x1={214} y1={43} x2={152} y2={76} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'tan / tanned skin': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <SunWithRays cx={52} cy={44} r={18} rayLen={7} />
      <PortraitBase
        cx={126}
        skin="#be7c46"
        skinShade="#9e602e"
        shirt="#0284c7"
        shirtTrim="#e0f2fe"
        frontHair={
          <path
            d="M 94 72 C 94 36 158 36 158 72 C 146 54 106 54 94 72 Z"
            fill="#451a03"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
      />
      {/* Forearm detail badge showing clear sun-tan vs lighter watch-strap tan line */}
      <rect x="192" y="114" width="92" height="52" rx="12" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.2" />
      <rect x="202" y="128" width="72" height="24" rx="11" fill="#be7c46" stroke="#1e2f47" strokeWidth="2" />
      <rect x="228" y="128" width="16" height="24" fill="#fde2c8" />
      <line x1="228" y1="128" x2="228" y2="152" stroke="#9e602e" strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1="244" y1="128" x2="244" y2="152" stroke="#9e602e" strokeWidth="1.5" strokeDasharray="3 2" />
      <DirectionArrow x1={236} y1={68} x2={166} y2={88} color="#d97706" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'glasses': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={94} ry={8} />
      {/* Temple arms */}
      <path d="M 48 82 L 88 52 C 98 45 108 48 110 56" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M 256 82 L 216 52 C 206 45 196 48 194 56" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" fill="none" />

      {/* Left & Right Eyeglass Frames + Sky-tinted Lenses */}
      <rect x="42" y="76" width="94" height="66" rx="20" fill="#dbeafe" stroke="#1e2f47" strokeWidth="5.5" />
      <rect x="168" y="76" width="94" height="66" rx="20" fill="#dbeafe" stroke="#1e2f47" strokeWidth="5.5" />

      {/* Bridge + Nose pads + Frame end-pieces */}
      <path d="M 136 96 Q 152 86 168 96" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <rect x="34" y="82" width="10" height="12" rx="3" fill="#1e2f47" />
      <rect x="260" y="82" width="10" height="12" rx="3" fill="#1e2f47" />
      <ellipse cx="139" cy="112" rx="3" ry="6" transform="rotate(-15 139 112)" fill="#94a3b8" />
      <ellipse cx="165" cy="112" rx="3" ry="6" transform="rotate(15 165 112)" fill="#94a3b8" />

      {/* Crisp diagonal specular lens glints */}
      <line x1="62" y1="126" x2="94" y2="88" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
      <line x1="80" y1="128" x2="104" y2="100" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <line x1="188" y1="126" x2="220" y2="88" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
      <line x1="206" y1="128" x2="230" y2="100" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <StarFourPoint cx={244} cy={92} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Age, height, and build (8 terms)
     ======================================================================== */

  'average height': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Bell-curve normal distribution arc peaking over the central average-height group */}
      <path
        d="M 28 66 C 78 66 108 24 152 24 C 196 24 226 66 276 66"
        stroke="#93c5fd"
        strokeWidth="2.4"
        fill="none"
      />
      <line x1="24" y1="164" x2="280" y2="164" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      {/* Horizontal mean/average height line */}
      <line x1="24" y1="62" x2="280" y2="62" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="6 4" />

      {/* 5 figures: 1 short, 3 clustering around the average line (center highlighted), 1 very tall */}
      <StandingFigure cx={52} topY={94} bodyWidth={22} dimmed />
      <StandingFigure cx={102} topY={64} bodyWidth={24} dimmed />
      <StandingFigure cx={152} topY={62} bodyWidth={26} topFill="#285bcc" pantsFill="#1e3a8a" />
      <StandingFigure cx={202} topY={63} bodyWidth={24} dimmed />
      <StandingFigure cx={252} topY={32} bodyWidth={26} dimmed />

      <DirectionArrow x1={152} y1={28} x2={152} y2={54} color="#285bcc" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  'medium height': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall stadiometer ruler on the left + 3 stepped figures (Short, MEDIUM highlighted, Tall) */}
      <line x1="36" y1="24" x2="36" y2="164" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      {[32, 52, 72, 92, 112, 132, 152].map((ty) => (
        <line key={ty} x1="36" y1={ty} x2={ty % 40 === 12 ? 48 : 43} y2={ty} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <line x1="28" y1="164" x2="280" y2="164" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Highlight frame around the middle-step figure */}
      <rect x="122" y="52" width="66" height="116" rx="12" fill="#ccfbf1" opacity="0.45" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="5 4" />
      <line x1="36" y1="62" x2="188" y2="62" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="4 3" />

      <StandingFigure cx={84} topY={94} bodyWidth={23} dimmed />
      <StandingFigure cx={155} topY={62} bodyWidth={26} topFill="#0d9488" pantsFill="#115e59" />
      <StandingFigure cx={232} topY={30} bodyWidth={27} dimmed />

      <DirectionArrow x1={155} y1={30} x2={155} y2={55} color="#0d9488" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  'middle-aged': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Life-stage progression: young child (left, dimmed), MIDDLE-AGED ~45yo adult (center, highlighted), elderly senior (right, dimmed) */}
      <line x1="28" y1="166" x2="276" y2="166" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <StandingFigure cx={58} topY={96} bottomY={164} bodyWidth={22} dimmed />

      {/* Elderly figure with cane on right (dimmed) */}
      <g opacity="0.36">
        <StandingFigure cx={242} topY={66} bottomY={164} bodyWidth={24} dimmed />
        <path d="M 262 114 A 6 6 0 0 1 272 118 L 272 164" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>

      <DirectionArrow x1={82} y1={116} x2={104} y2={116} color="#94a3b8" width={2.4} head={6} />
      <DirectionArrow x1={200} y1={116} x2={220} y2={116} color="#94a3b8" width={2.4} head={6} />

      {/* Central detailed Middle-Aged Portrait Bust on focal card */}
      <rect x="106" y="22" width="92" height="148" rx="18" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
      <path d="M 118 166 C 120 140 134 132 152 132 C 170 132 184 140 186 166 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="152,132 142,150 152,146 162,150" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="143" y="112" width="18" height="22" rx="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="84" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Subtle temple silver touch + gentle smile lines of middle age */}
      <path d="M 128 80 C 128 52 176 52 176 80 C 166 66 138 66 128 80 Z" fill="#451a03" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 129 76 Q 132 68 138 66" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <path d="M 175 76 Q 172 68 166 66" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <circle cx="143" cy="84" r="2.6" fill="#1e2f47" />
      <circle cx="161" cy="84" r="2.6" fill="#1e2f47" />
      {/* Subtle laugh lines */}
      <path d="M 138 92 Q 136 96 139 99" stroke="#d99b72" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 166 92 Q 168 96 165 99" stroke="#d99b72" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 145 96 Q 152 101 159 96" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'muscular': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={72} ry={8} />
      {/* Athletic V-taper torso in sport tank top + double-biceps flex pose */}
      <g className="vv-box vv-anim-heartbeat">
        {/* Left flexed arm + bulging bicep peak */}
        <path
          d="M 112 112 L 68 110 C 56 108 50 98 54 84 L 62 58 C 66 50 76 52 74 62 L 68 84 C 78 74 96 76 104 90 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Right flexed arm + bulging bicep peak */}
        <path
          d="M 192 112 L 236 110 C 248 108 254 98 250 84 L 242 58 C 238 50 228 52 230 62 L 236 84 C 226 74 208 76 200 90 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Clenched fists */}
        <circle cx="67" cy="56" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="237" cy="56" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Bicep peak contour arcs */}
        <path d="M 74 88 Q 86 78 96 88" stroke="#d99b72" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 208 88 Q 218 78 230 88" stroke="#d99b72" strokeWidth="2.2" strokeLinecap="round" />
        {/* Flex energy lines above biceps */}
        <line x1="82" y1="68" x2="78" y2="60" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="90" y1="68" x2="94" y2="60" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="214" y1="68" x2="210" y2="60" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="222" y1="68" x2="226" y2="60" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Broad muscular V-torso + tank top */}
      <path
        d="M 104 92 L 200 92 L 184 170 L 120 170 Z"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 132 92 Q 152 114 172 92" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Pectoral & abdominal definition lines on tank */}
      <path d="M 124 122 Q 138 128 150 122 M 154 122 Q 166 128 180 122" stroke="#b91c1c" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="152" y1="126" x2="152" y2="162" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />

      {/* Neck & Confident Head */}
      <rect x="140" y="76" width="24" height="20" rx="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="56" r="22" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 130 52 C 130 30 174 30 174 52 C 162 42 142 42 130 52 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="144" cy="56" r="2.6" fill="#1e2f47" />
      <circle cx="160" cy="56" r="2.6" fill="#1e2f47" />
      <path d="M 145 66 Q 152 71 159 66" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'old': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={64} ry={8} />
      {/* Kindly elderly person with white hair, round glasses, wrinkles, cozy cardigan, and wooden cane */}
      <path
        d="M 96 170 C 100 132 120 122 146 122 C 172 122 190 134 196 170 Z"
        fill="#7c3aed"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      {/* Cardigan V-neck & buttons */}
      <polygon points="146,122 132,122 146,154 160,122" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="146" cy="159" r="2.4" fill="#1e2f47" />
      <circle cx="146" cy="166" r="2.4" fill="#1e2f47" />

      {/* Hand resting on curved wooden walking cane */}
      <path
        d="M 196 132 C 196 118 214 118 214 132 L 214 170"
        fill="none"
        stroke="#85532c"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M 196 132 C 196 118 214 118 214 132 L 214 170"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="204" cy="134" r="7.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Elderly Head with silver-white hair, wrinkles, and round reading glasses */}
      <circle cx="116" cy="84" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="176" cy="84" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="146" cy="82" r="30" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Fluffy white side/top hair */}
      <path
        d="M 114 76 C 110 46 182 46 178 76 C 170 60 122 60 114 76 Z"
        fill="#f1f5f9"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      {/* Forehead & smile wrinkles */}
      <path d="M 134 66 Q 146 64 158 66" stroke="#d99b72" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 136 70 Q 146 68 156 70" stroke="#d99b72" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 128 92 Q 124 96 128 100" stroke="#d99b72" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 164 92 Q 168 96 164 100" stroke="#d99b72" strokeWidth="1.7" strokeLinecap="round" />
      {/* Round spectacles */}
      <circle cx="135" cy="83" r="8" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.1" />
      <circle cx="157" cy="83" r="8" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.1" />
      <line x1="143" y1="83" x2="149" y2="83" stroke="#1e2f47" strokeWidth="2.1" />
      <circle cx="135" cy="83" r="2.2" fill="#1e2f47" />
      <circle cx="157" cy="83" r="2.2" fill="#1e2f47" />
      <path d="M 138 98 Q 146 104 154 98" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'short': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Stadiometer comparison: SHORT figure vividly highlighted on left, tall figure dimmed on right */}
      <line x1="42" y1="24" x2="42" y2="164" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      {[32, 56, 80, 104, 128, 152].map((ty) => (
        <line key={ty} x1="42" y1={ty} x2="50" y2={ty} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <line x1="32" y1="164" x2="272" y2="164" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Horizontal height bar right over the short figure */}
      <line x1="42" y1="92" x2="152" y2="92" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="5 4" />
      <StandingFigure cx={112} topY={92} bodyWidth={25} topFill="#ef4444" pantsFill="#1e3a8a" />
      <StandingFigure cx={212} topY={30} bodyWidth={28} dimmed />

      <DirectionArrow x1={112} y1={52} x2={112} y2={84} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'slim': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="36" y1="166" x2="268" y2="166" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      {/* Dimmed wide/broad figure on left for clear contrast */}
      <StandingFigure cx={84} topY={46} bottomY={164} bodyWidth={48} dimmed />

      {/* Vividly highlighted SLIM, narrow-waisted figure on right */}
      <StandingFigure cx={198} topY={42} bottomY={164} bodyWidth={18} topFill="#0d9488" pantsFill="#1e293b" />

      {/* Twin inward horizontal arrows emphasizing the slender narrow build */}
      <DirectionArrow x1={148} y1={98} x2={180} y2={98} color="#0d9488" width={3.2} head={7} />
      <DirectionArrow x1={248} y1={98} x2={216} y2={98} color="#0d9488" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  'tall': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Stadiometer comparison: dimmed short figure on left, TALL figure vividly reaching top on right */}
      <line x1="262" y1="20" x2="262" y2="164" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      {[26, 50, 74, 98, 122, 146].map((ty) => (
        <line key={ty} x1="254" y1={ty} x2="262" y2={ty} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <line x1="32" y1="164" x2="272" y2="164" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      <StandingFigure cx={96} topY={94} bodyWidth={24} dimmed />
      <line x1="158" y1="24" x2="262" y2="24" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="5 4" />
      <StandingFigure cx={196} topY={24} bodyWidth={28} topFill="#285bcc" pantsFill="#1e293b" />

      <DirectionArrow x1={154} y1={92} x2={154} y2={28} color="#285bcc" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 5: Overall appearance and clothing style (9 terms)
     ======================================================================== */

  'appearance': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={88} cy={168} rx={32} ry={6} />
      <GroundShadow cx={208} cy={170} rx={48} ry={7} />

      {/* Person standing on the left checking overall head-to-toe look in a full-length mirror */}
      <StandingFigure cx={88} topY={42} bottomY={164} bodyWidth={26} topFill="#285bcc" pantsFill="#1e293b" />

      {/* Dashed reflection rays between person and mirror */}
      <line x1="112" y1="62" x2="174" y2="62" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="112" y1="122" x2="174" y2="122" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 4" />

      {/* Full-length standing mirror on the right */}
      <line x1="238" y1="98" x2="258" y2="168" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <rect x="168" y="22" width="76" height="146" rx="38" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="175" y="29" width="62" height="132" rx="31" fill="#eaf3ff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Reflected figure inside the mirror */}
      <g opacity="0.82">
        <StandingFigure cx={206} topY={48} bottomY={154} bodyWidth={23} topFill="#3b82f6" pantsFill="#334155" />
      </g>
      <line x1="184" y1="54" x2="202" y2="36" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <StarFourPoint cx={224} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'beautiful': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      {/* Soft luminous halo + graceful portrait with flowing waves, pearl earring, and floral accent */}
      <circle cx="152" cy="96" r="72" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="2" />
      <PortraitBase
        cx={152}
        skin="#fde2c8"
        skinShade="#ecc6a5"
        shirt="#db2777"
        shirtTrim="#fce7f3"
        eyeColor="#1d4ed8"
        backHair={
          <path
            d="M 102 74 C 98 24 206 24 202 74 C 212 108 202 138 188 148 L 116 148 C 102 138 92 108 102 74 Z"
            fill="#5c2808"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
        }
        frontHair={
          <g>
            <path
              d="M 116 72 C 116 32 188 32 188 72 C 174 52 152 46 132 60 C 124 66 120 68 116 72 Z"
              fill="#78350f"
              stroke="#1e2f47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 128 47 Q 152 38 176 49" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
            {/* Delicate rose blossom tucked in hair */}
            <g className="vv-box vv-anim-float">
              <circle cx="186" cy="60" r="10" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2" />
              <circle cx="186" cy="60" r="4.5" fill="#fda4af" />
            </g>
          </g>
        }
        faceExtra={
          <g>
            {/* Eyelashes + luminous pearl earrings */}
            <line x1="135" y1="75" x2="132" y2="72" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
            <line x1="169" y1="75" x2="172" y2="72" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
            <circle cx="120" cy="92" r="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
            <circle cx="184" cy="92" r="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
          </g>
        }
      />
      <StarFourPoint cx={74} cy={52} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={232} cy={56} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={224} cy={128} r={6} fill="#f472b6" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'casual': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={104} cy={168} rx={48} ry={7} />
      <GroundShadow cx={216} cy={164} rx={44} ry={7} />

      {/* Relaxed drawstring hoodie / casual t-shirt */}
      <path
        d="M 52 62 L 76 42 L 132 42 L 156 62 L 144 82 L 132 72 L 132 156 L 76 156 L 76 72 L 64 82 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Hood + drawstrings + kangaroo pocket */}
      <path d="M 82 42 Q 104 58 126 42 Q 104 28 82 42 Z" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="96" y1="52" x2="96" y2="74" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="112" y1="52" x2="112" y2="74" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 86 122 L 122 122 L 126 146 L 82 146 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Cuffed blue denim jeans + low-top canvas sneaker on the right */}
      <path
        d="M 184 34 L 240 34 L 246 116 L 220 116 L 212 68 L 204 116 L 178 116 Z"
        fill="#1d4ed8"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="184" y1="44" x2="240" y2="44" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 3" />
      <rect x="177" y="108" width="28" height="8" rx="2" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="219" y="108" width="28" height="8" rx="2" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Casual sneaker */}
      <path
        d="M 180 156 L 252 156 C 254 144 242 138 226 138 L 208 126 L 184 132 Z"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="178" y="152" width="76" height="8" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <line x1="210" y1="134" x2="218" y2="132" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="216" y1="139" x2="224" y2="137" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'elegant': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={174} rx={52} ry={7} />
      {/* Graceful Midnight-Sapphire Evening Gown + Pearl Necklace + Chignon Bun */}
      {/* Swept-up chignon hair bun */}
      <circle cx="152" cy="28" r="10" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="48" r="15" fill="#fde2c8" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 137 46 C 137 30 167 30 167 46 C 158 38 146 38 137 46 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />

      {/* Graceful neck & shoulders */}
      <path d="M 128 78 Q 152 68 176 78 L 168 92 L 136 92 Z" fill="#fde2c8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="147" y="61" width="10" height="14" rx="4" fill="#fde2c8" />

      {/* Luminous Pearl Necklace */}
      {[-12, -6, 0, 6, 12].map((dx) => (
        <circle key={dx} cx={152 + dx} cy={75 + (12 - Math.abs(dx)) * 0.28} r="2.8" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
      ))}

      {/* Sleek Draped Evening Gown Silhouette */}
      <path
        d="M 134 80 Q 152 88 170 80 L 166 112 C 174 134 190 154 198 172 Q 152 178 106 172 C 114 154 130 134 138 112 Z"
        fill="#1e3a8a"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Subtle silk drape lines */}
      <path d="M 146 112 Q 140 144 128 170" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      <path d="M 158 112 Q 164 144 176 170" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      <StarFourPoint cx={188} cy={62} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'formal': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={68} ry={8} />
      {/* Classic Black-Tie Tuxedo Jacket, Crisp Pleated White Shirt, and Symmetrical Bow Tie */}
      <path
        d="M 76 62 L 116 42 L 188 42 L 228 62 L 218 168 L 86 168 Z"
        fill="#0f172a"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* White pleated dress shirt front */}
      <polygon points="122,42 182,42 152,134" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Satin peak lapels */}
      <polygon points="122,42 102,78 152,134 132,74" fill="#334155" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="182,42 202,78 152,134 172,74" fill="#334155" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Wingtip collar + Crisp Bow Tie */}
      <polygon points="126,42 152,58 136,64" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="178,42 152,58 168,64" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.8" />
      <path
        d="M 134 50 L 152 58 L 134 66 Z M 170 50 L 152 58 L 170 66 Z"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="148" y="53" width="8" height="10" rx="3" fill="#b91c1c" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Onyx shirt studs + White pocket square */}
      <circle cx="152" cy="78" r="2.6" fill="#0f172a" />
      <circle cx="152" cy="94" r="2.6" fill="#0f172a" />
      <circle cx="152" cy="110" r="2.6" fill="#0f172a" />
      <polygon points="184,96 202,96 196,84 190,90" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="182" y1="96" x2="204" y2="96" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'glamorous': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Red-carpet spotlight, velvet stanchions, dazzling sequined gold outfit & camera flashes */}
      {/* Spotlight cone from top */}
      <polygon points="152,0 78,192 226,192" fill="#fef08a" opacity="0.14" />
      {/* Red carpet at bottom */}
      <polygon points="62,192 106,138 198,138 242,192" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />

      {/* Gold velvet-rope stanchions */}
      <line x1="56" y1="112" x2="56" y2="174" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <circle cx="56" cy="110" r="5" fill="#fde047" />
      <line x1="248" y1="112" x2="248" y2="174" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <circle cx="248" cy="110" r="5" fill="#fde047" />
      <path d="M 56 124 Q 82 142 106 126" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 198 126 Q 222 142 248 124" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Starlet bust with flowing Hollywood waves behind neck, cat-eye sunglasses, pearl choker & gold sequined gown */}
      {/* Back Hollywood blonde waves behind shoulders & neck */}
      <path
        d="M 114 78 C 108 32 196 32 190 78 C 198 104 202 126 190 138 L 114 138 C 102 126 106 104 114 78 Z"
        fill="#fbbf24"
        stroke="#b45309"
        strokeWidth="2.2"
      />
      <path d="M 106 176 C 110 142 128 132 152 132 C 176 132 194 142 198 176 Z" fill="#f59e0b" stroke="#fef08a" strokeWidth="2.2" />
      {/* Fur/feather boa around shoulders */}
      <path
        d="M 102 146 C 102 126 128 124 152 130 C 176 124 202 126 202 146 C 184 154 120 154 102 146 Z"
        fill="#fdf2f8"
        stroke="#fbcfe8"
        strokeWidth="2"
      />
      {/* Slender neck & sparkling pearl necklace clearly visible */}
      <rect x="142" y="102" width="20" height="28" rx="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      {[143, 149, 155, 161].map((px) => (
        <circle key={px} cx={px} cy="120" r="2.6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      ))}
      <circle cx="152" cy="80" r="26" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Swept glamorous blonde side wave across top of forehead */}
      <path
        d="M 125 74 C 126 48 178 48 179 74 C 168 60 144 58 125 74 Z"
        fill="#fbbf24"
        stroke="#b45309"
        strokeWidth="2"
      />
      {/* Chic cat-eye sunglasses + red lipstick + diamond drop earrings */}
      <path d="M 124 72 L 148 76 L 144 86 L 128 84 Z M 180 72 L 156 76 L 160 86 L 176 84 Z" fill="#0f172a" stroke="#fef08a" strokeWidth="1.8" />
      <path d="M 144 97 Q 152 103 160 97 Q 152 94 144 97 Z" fill="#e11d48" />
      <polygon points="122,94 118,104 122,112 126,104" fill="#bae6fd" stroke="#ffffff" strokeWidth="1.4" />
      <polygon points="182,94 178,104 182,112 186,104" fill="#bae6fd" stroke="#ffffff" strokeWidth="1.4" />

      {/* Camera flash bursts */}
      <StarFourPoint cx={66} cy={52} r={14} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={236} cy={46} r={12} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={94} cy={88} r={8} fill="#fbcfe8" className="vv-anim-twinkle-3" />
      <StarFourPoint cx={214} cy={84} r={9} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'handsome': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <circle cx="152" cy="96" r="72" fill="#dbeafe" stroke="#bfdbfe" strokeWidth="2" />
      <GroundShadow cx={152} cy={174} rx={58} ry={7} />

      {/* Tailored navy blazer + crisp collar */}
      <path
        d="M 96 172 C 98 140 120 128 152 128 C 184 128 206 140 208 172 Z"
        fill="#1e3a8a"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      <polygon points="134,128 170,128 152,162" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="134,128 122,148 152,162" fill="#172554" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="170,128 182,148 152,162" fill="#172554" stroke="#1e2f47" strokeWidth="2" />

      {/* Strong symmetrical chiseled jawline + neck */}
      <rect x="140" y="106" width="24" height="24" rx="7" fill="#f5c6a5" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="118" cy="80" r="7" fill="#f5c6a5" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="186" cy="80" r="7" fill="#f5c6a5" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 120 68 C 120 44 134 36 152 36 C 170 36 184 44 184 68 L 181 94 L 164 114 L 140 114 L 123 94 Z"
        fill="#f5c6a5"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Defined eyebrows, warm eyes, confident bright smile */}
      <path d="M 131 68 L 145 69" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 159 69 L 173 68" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="138" cy="77" r="3.3" fill="#1e2f47" />
      <circle cx="139" cy="76" r="1.1" fill="#ffffff" />
      <circle cx="166" cy="77" r="3.3" fill="#1e2f47" />
      <circle cx="167" cy="76" r="1.1" fill="#ffffff" />
      <path d="M 152 76 L 150 87 Q 152 89 155 87" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 141 96 Q 152 104 163 96 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Neat side-parted wavy hair */}
      <path
        d="M 118 72 C 116 32 152 24 176 34 C 190 40 190 56 184 72 C 176 54 158 48 136 54 C 128 58 122 64 118 72 Z"
        fill="#291d16"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 136 42 Q 160 34 178 44" stroke="#6b4f3f" strokeWidth="2.8" strokeLinecap="round" />

      <StarFourPoint cx={212} cy={54} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={92} cy={62} r={7} fill="#60a5fa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'smart': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={124} cy={172} rx={58} ry={7} />
      {/* Sharp, neatly pressed smart-business blazer, crisp collared shirt & striped tie */}
      <path
        d="M 64 60 L 98 42 L 150 42 L 184 60 L 176 164 L 72 164 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Crisp white collared shirt */}
      <polygon points="102,42 146,42 124,118" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Neatly knotted striped necktie */}
      <polygon points="118,48 130,48 127,58 121,58" fill="#dc2626" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="121,58 127,58 131,106 124,116 117,106" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="120" y1="70" x2="128" y2="66" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="119" y1="84" x2="129" y2="79" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="118" y1="98" x2="130" y2="92" stroke="#ffffff" strokeWidth="2.2" />

      {/* Sharp blazer lapels + two neat gold buttons */}
      <polygon points="102,42 86,74 124,118 110,72" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="146,42 162,74 124,118 138,72" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="124" cy="128" r="3.2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      <circle cx="124" cy="142" r="3.2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Polished brown Oxford dress shoe + crisp neatness checkmark badge on the right */}
      <circle cx="236" cy="72" r="24" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
      <path d="M 225 72 L 233 80 L 248 64" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={194} cy={50} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      <path
        d="M 196 156 L 268 156 C 268 144 254 140 238 138 L 222 128 L 200 134 Z"
        fill="#854d27"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="194" y="154" width="76" height="6" rx="3" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'styles': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Boutique clothing rail showcasing 3 distinct fashion styles side-by-side */}
      <line x1="22" y1="28" x2="282" y2="28" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      {[62, 152, 242].map((hx) => (
        <g key={hx}>
          <path d={`M ${hx} 28 A 5 5 0 1 1 ${hx + 4} 22 L ${hx} 38`} stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <polygon points={`${hx},38 ${hx - 18},50 ${hx + 18},50`} fill="none" stroke="#475569" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      ))}

      {/* Style 1 (Left): Sporty / Casual Streetwear Hoodie */}
      <GroundShadow cx={62} cy={168} rx={32} ry={5} />
      <path
        d="M 28 62 L 44 48 L 80 48 L 96 62 L 88 78 L 80 72 L 80 148 L 44 148 L 44 72 L 36 78 Z"
        fill="#f97316"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 48 48 Q 62 60 76 48" fill="#ffedd5" stroke="#1e2f47" strokeWidth="2" />
      <rect x="50" y="114" width="24" height="18" rx="4" fill="#ea580c" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Style 2 (Center): Classic Tailored Trench / Blazer */}
      <GroundShadow cx={152} cy={168} rx={34} ry={5} />
      <path
        d="M 118 60 L 134 48 L 170 48 L 186 60 L 180 154 L 124 154 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polygon points="138,48 166,48 152,102" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="149,54 155,54 157,92 152,100 147,92" fill="#0f172a" />

      {/* Style 3 (Right): Elegant / Summer Flared Dress */}
      <GroundShadow cx={242} cy={168} rx={36} ry={5} />
      <path
        d="M 224 48 L 232 48 Q 242 58 252 48 L 260 48 L 256 92 L 276 154 Q 242 162 208 154 L 228 92 Z"
        fill="#ec4899"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="228" y="88" width="28" height="7" rx="3.5" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="230" cy="126" r="4" fill="#fce7f3" />
      <circle cx="252" cy="120" r="4" fill="#fce7f3" />
      <circle cx="242" cy="138" r="4" fill="#fce7f3" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
