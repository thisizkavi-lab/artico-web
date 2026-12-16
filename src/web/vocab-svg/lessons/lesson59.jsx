import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {actions59Motion} from './actions59Motion'
import {Actions59Context,actions59Still} from './Actions59Context'
import './lesson59-chair-motion.css'
import {
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VV_PALETTE,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 59: Abilities and actions (61 terms)
   Bespoke geometric & animated vector illustrations on 304x192 canvas.
   ========================================================================== */

function FloorLine({ x1 = 34, x2 = 270, y = 162, color = '#cbd5e1' }) {
  return <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth="2.4" strokeLinecap="round" />
}

function Limb({ d, color = '#fbd3b4', width = 9.2, border = 2.3 }) {
  return (
    <g>
      <path d={d} stroke="#1e2f47" strokeWidth={width + border * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  )
}

// A single articulated figure shows the opposite verbs; feet and chair stay
// anchored, while knees, hips, torso, head, and arm move together.
function ChairAction({ rises = false }) {
  const color = rises ? '#16a34a' : '#285bcc'
  const pose = rises ? {
    rear: 'M 168 105 L 168 128 L 166 154',
    near: 'M 160 105 L 159 128 L 154 154',
    torso: 'M 151 69 L 170 69 L 173 109 L 151 109 Z',
    arm: 'M 154 75 L 147 91 L 148 108',
  } : {
    rear: 'M 195 117 L 169 123 L 166 154',
    near: 'M 188 117 L 156 122 L 154 154',
    torso: 'M 171 76 L 189 73 L 199 117 L 178 119 Z',
    arm: 'M 177 81 L 163 99 L 150 104',
  }
  return (
    <VocabSvgCanvas bg={rises ? '#f0fdf4' : '#f4f8fd'}>
      <g className={rises ? 'vv59-action vv59-rise' : 'vv59-action vv59-sit'}>
        <GroundShadow cx={167} cy={164} rx={66} ry={7} />
        <FloorLine x1={63} x2={249} y={161} color={rises ? '#b6e4cc' : '#cbd5e1'} />
        <path d="M 186 127 V 159 M 213 72 Q 217 71 217 78 V 159" stroke="#85532c" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 211 74 Q 221 68 229 74 L 228 94 Q 219 97 213 95 Z" fill="#e7b784" stroke="#6f442c" strokeWidth="2.1" strokeLinejoin="round" />
        <rect x="179" y="120" width="43" height="8" rx="3.5" fill="#cf9a68" stroke="#6f442c" strokeWidth="2.2" />
        <path d={rises ? 'M 107 119 C 103 106 103 91 108 76 M 99 83 L 108 74 L 114 86' : 'M 108 75 C 103 91 103 108 107 121 M 99 114 L 108 123 L 114 111'} stroke={color} strokeWidth="2.9" strokeOpacity=".75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g className="vv59-rear-leg"><Limb d={pose.rear} color="#345284" width={8.5} border={1.8} /></g>
        <Shoe cx={164} cy={156} dir={-1} color="#23477c" />
        <g className="vv59-near-leg"><Limb d={pose.near} color="#496aa3" width={9.4} border={2} /></g>
        <Shoe cx={151} cy={157} dir={-1} color={color} />
        <path className="vv59-torso" d={pose.torso} fill={rises ? '#32a87a' : '#5088dc'} stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <g className="vv59-arm"><Limb d={pose.arm} width={7.5} border={1.8} /></g>
        <g className="vv59-head" transform={rises ? 'translate(160 53)' : 'translate(176 59)'}>
          <path d="M -4 9 H 4 V 17 H -4 Z" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.8" />
          <HeadFront cx={0} cy={0} r={13.4} hair="#1e2f47" lookX={-1.8} />
        </g>
      </g>
    </VocabSvgCanvas>
  )
}

function HandCircle({ cx, cy, r = 4.6, fill = '#fbd3b4' }) {
  return <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#1e2f47" strokeWidth="2.1" />
}

function Shoe({ cx, cy, dir = 1, rot = 0, color = '#285bcc' }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${dir} 1)`}>
      <path
        d="M -7 -4 L 3 -4 C 8 -4 12 -0.5 12 3.5 L -8 3.5 C -9.5 3.5 -9.5 -4 -7 -4 Z"
        fill={color}
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <line x1="-8" y1="2.2" x2="11.2" y2="2.2" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  )
}

function HeadFront({ cx, cy, r = 13.5, hair = '#1e2f47', mood = 'smile', lookX = 0, lookY = 0, blush = false }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle cx="0" cy="0" r={r} fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path
        d={`M ${-r} -1 C ${-r} ${-r * 1.18} ${r} ${-r * 1.18} ${r} -1 C ${r * 0.55} ${-r * 0.55} ${-r * 0.45} ${-r * 0.55} ${-r} -1 Z`}
        fill={hair}
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {blush && (
        <>
          <circle cx={-r * 0.52} cy="2.5" r="2.6" fill="#fda4af" opacity="0.65" />
          <circle cx={r * 0.52} cy="2.5" r="2.6" fill="#fda4af" opacity="0.65" />
        </>
      )}
      {mood === 'strain' ? (
        <>
          <path d="M -6.5 -2 L -2.5 -0.2 L -6.5 1.6" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 6.5 -2 L 2.5 -0.2 L 6.5 1.6" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4.5 6.2 Q 0 3.2 4.5 6.2" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-4.4 + lookX} cy={-0.6 + lookY} r="1.8" fill="#1e2f47" />
          <circle cx={4.4 + lookX} cy={-0.6 + lookY} r="1.8" fill="#1e2f47" />
          {mood === 'open' ? (
            <ellipse cx="0" cy="5.6" rx="3.2" ry="3.6" fill="#be123c" stroke="#1e2f47" strokeWidth="1.8" />
          ) : mood === 'focus' ? (
            <line x1="-3.5" y1="5.6" x2="3.8" y2="5" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M -4.2 4.5 Q 0 8.2 4.2 4.5" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
          )}
        </>
      )}
    </g>
  )
}

function HeadSide({
  cx,
  cy,
  scale = 1,
  flip = false,
  hair = '#1e2f47',
  mouth = 'smile',
  eye = 'open',
  shirtColor = '#3b82f6',
}) {
  const sx = flip ? -scale : scale
  return (
    <g transform={`translate(${cx} ${cy}) scale(${sx} ${scale})`}>
      {/* Shoulders & neck */}
      <path
        d="M -24 44 C -22 32 -12 28 2 28 C 14 28 22 33 24 44 Z"
        fill={shirtColor}
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M -10 18 L -10 31 C -10 34 5 34 5 31 L 5 20 Z"
        fill="#dfa378"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Profile cranium + nose + chin */}
      <path
        d="M -5 -24 C 12 -24 21 -14 21 -3.5 L 27.5 3.5 C 29.2 5.3 28.2 7.8 25 8.4 L 21.5 9 L 21.5 19.5 C 21.5 24.8 15.5 27.5 8 27.5 L -4 25.5 C -16 23.5 -24 13.5 -24 0 C -24 -14 -15.5 -24 -5 -24 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Hair cap */}
      <path
        d="M -12 16 C -21 11 -25.5 2 -25.5 -4.5 C -25.5 -17.5 -15 -26.5 0 -26.5 C 13 -26.5 21.5 -19.5 23.5 -10.5 C 15.5 -13.5 5.5 -12.5 -3 -8 C -8 -5 -9 5.5 -12 16 Z"
        fill={hair}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M -14 -16 Q -3 -22 10 -18" stroke="#475569" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      {/* Ear */}
      <path d="M -3 -1 A 5.6 6.2 0 1 0 -3 10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M -5.2 2 A 2.4 2.8 0 1 0 -5.2 7.5" stroke="#dfa378" strokeWidth="1.6" strokeLinecap="round" />

      {/* Eye */}
      {eye === 'closed' ? (
        <path d="M 8 -2.5 Q 12.2 1.2 16.2 -2.5" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      ) : eye === 'happy' ? (
        <path d="M 8 -1.5 Q 12.2 -5.5 16.2 -1.5" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      ) : eye === 'up' ? (
        <>
          <path d="M 7.5 -8.5 Q 12.5 -11 16.5 -8.5" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="13" cy="-4.2" r="2.4" fill="#1e2f47" />
          <circle cx="13.8" cy="-5" r="0.8" fill="#ffffff" />
        </>
      ) : (
        <>
          <path d="M 7.5 -7.5 Q 12 -9.8 16.2 -7.5" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12.2" cy="-2.2" r="2.4" fill="#1e2f47" />
          <circle cx="13" cy="-3" r="0.8" fill="#ffffff" />
        </>
      )}

      {/* Mouth variations */}
      {mouth === 'pursed' && (
        <>
          <circle cx="11.5" cy="12" r="5.5" fill="#fda4af" opacity="0.55" />
          <path d="M 9 9.5 A 4.8 4.8 0 0 0 9 16.5" stroke="#dfa378" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="22.5" cy="14" r="2.6" fill="#f43f5e" stroke="#1e2f47" strokeWidth="1.9" />
        </>
      )}
      {mouth === 'wide' && (
        <path
          d="M 21.5 10.5 L 12 13.8 C 11 16 12.5 19.5 21.5 20.5 Z"
          fill="#991b1b"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {mouth === 'sing' && (
        <>
          <ellipse cx="18.5" cy="15.2" rx="3.6" ry="4.8" fill="#991b1b" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 16.5 17.5 Q 18.5 16 20.5 17.5" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {mouth === 'open' && (
        <path
          d="M 21.5 12 L 14.5 14.2 C 14.5 17.5 17 19.5 21.5 19.5 Z"
          fill="#be123c"
          stroke="#1e2f47"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      )}
      {mouth === 'smile' && <path d="M 13.5 14.2 Q 17.8 18 21.2 15" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />}
      {mouth === 'neutral' && <line x1="14.5" y1="15.5" x2="21" y2="15.2" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />}
    </g>
  )
}

function CheckBadge({ cx, cy, r = 14, className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <circle cx={cx} cy={cy + 2} r={r} fill="#0f172a" opacity="0.1" />
      <circle cx={cx} cy={cy} r={r} fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" />
      <path
        d={`M ${cx - r * 0.42} ${cy + 0.5} L ${cx - r * 0.1} ${cy + r * 0.36} L ${cx + r * 0.45} ${cy - r * 0.32}`}
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function CrossBadge({ cx, cy, r = 14, className = '' }) {
  const k = r * 0.36
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <circle cx={cx} cy={cy + 2} r={r} fill="#0f172a" opacity="0.1" />
      <circle cx={cx} cy={cy} r={r} fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1={cx - k} y1={cy - k} x2={cx + k} y2={cy + k} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <line x1={cx + k} y1={cy - k} x2={cx - k} y2={cy + k} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function GearShape({ cx, cy, r = 13, teeth = 8, fill = '#60a5fa', holeR = 4.8 }) {
  return (
    <g>
      {Array.from({ length: teeth }, (_, i) => {
        const deg = (i * 360) / teeth
        return (
          <rect
            key={i}
            x={cx - 3}
            y={cy - r - 3.2}
            width="6"
            height="6.5"
            rx="1.6"
            fill={fill}
            stroke="#1e2f47"
            strokeWidth="2"
            transform={`rotate(${deg} ${cx} ${cy})`}
          />
        )
      })}
      <circle cx={cx} cy={cy} r={r - 1} fill={fill} stroke="#1e2f47" strokeWidth="2.1" />
      <circle cx={cx} cy={cy} r={holeR} fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
    </g>
  )
}

function MusicNote({ cx, cy, color = '#7c3aed', beamed = false, className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      {beamed ? (
        <>
          <ellipse cx={cx - 6} cy={cy + 6} rx="4.2" ry="3.2" transform={`rotate(-18 ${cx - 6} ${cy + 6})`} fill={color} stroke="#1e2f47" strokeWidth="1.8" />
          <ellipse cx={cx + 7} cy={cy + 4} rx="4.2" ry="3.2" transform={`rotate(-18 ${cx + 7} ${cy + 4})`} fill={color} stroke="#1e2f47" strokeWidth="1.8" />
          <path d={`M ${cx - 2.4} ${cy + 5} L ${cx - 2.4} ${cy - 9} L ${cx + 10.6} ${cy - 11} L ${cx + 10.6} ${cy + 3}`} stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1={cx - 2.4} y1={cy - 5.5} x2={cx + 10.6} y2={cy - 7.5} stroke={color} strokeWidth="3.2" />
        </>
      ) : (
        <>
          <ellipse cx={cx - 2} cy={cy + 6} rx="4.5" ry="3.4" transform={`rotate(-18 ${cx - 2} ${cy + 6})`} fill={color} stroke="#1e2f47" strokeWidth="1.8" />
          <path d={`M ${cx + 1.8} ${cy + 5} L ${cx + 1.8} ${cy - 9} Q ${cx + 9} ${cy - 6} ${cx + 8} ${cy + 0.5}`} stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </g>
  )
}

const GROUP_0_1_2 = {
  /* ========================================================================
     Group 0: Abilities and learning (9 terms)
     ======================================================================== */

  abilities: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />
      {/* Connecting skill orbit arcs */}
      <circle cx="152" cy="108" r="64" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 5" />
      <line x1="152" y1="108" x2="72" y2="62" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="3 4" />
      <line x1="152" y1="108" x2="232" y2="62" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="3 4" />
      <line x1="152" y1="108" x2="62" y2="128" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="3 4" />
      <line x1="152" y1="108" x2="242" y2="128" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="3 4" />

      {/* Central confident figure bust */}
      <path d="M 118 164 C 120 132 134 122 152 122 C 170 122 184 132 186 164 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 142 122 L 152 136 L 162 122" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <HeadFront cx={152} cy={100} r={18} hair="#1e2f47" mood="smile" blush />
      <StarFourPoint cx={152} cy={52} r={9} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Badge 1: Art palette & brush (top-left) */}
      <g className="vv-box vv-anim-float">
        <circle cx="70" cy="58" r="22" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.6" />
        <path d="M 59 61 C 57 51 66 45 75 48 C 82 50 84 58 78 62 C 75 64 73 61 71 63 C 69 65 71 69 66 69 C 61 69 60 65 59 61 Z" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.9" />
        <circle cx="66" cy="53" r="2.2" fill="#ef4444" />
        <circle cx="73" cy="52" r="2.2" fill="#3b82f6" />
        <circle cx="76" cy="57" r="2.2" fill="#16a34a" />
      </g>

      {/* Badge 2: Music note (top-right) */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="234" cy="58" r="22" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.6" />
        <MusicNote cx={233} cy={58} color="#7c3aed" beamed />
      </g>

      {/* Badge 3: Logic / engineering gear (bottom-left) */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="62" cy="128" r="21" fill="#ffffff" stroke="#0d9488" strokeWidth="2.6" />
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '62px 128px' }}>
          <GearShape cx={62} cy={128} r={10.5} teeth={6} fill="#2dd4bf" holeR={3.8} />
        </g>
      </g>

      {/* Badge 4: Sports / speed star ball (bottom-right) */}
      <g className="vv-box vv-anim-float">
        <circle cx="242" cy="128" r="21" fill="#ffffff" stroke="#ef4444" strokeWidth="2.6" />
        <circle cx="242" cy="128" r="11.5" fill="#fb923c" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 231 128 L 253 128 M 242 117 L 242 139" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M 234 120 Q 242 128 234 136 M 250 120 Q 242 128 250 136" stroke="#1e2f47" strokeWidth="1.5" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'able to': () => (
    <VocabSvgCanvas bg="#f2fbf7">
      <GroundShadow cx={154} cy={165} rx={104} ry={8} />
      <FloorLine x1={30} x2={274} y={162} color="#a7f3d0" />

      {/* Open unlocked barrier gate */}
      <rect x="142" y="96" width="10" height="66" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '147px 102px' }}>
        <rect x="144" y="54" width="8" height="52" rx="4" transform="rotate(-28 147 102)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.1" />
      </g>

      {/* Unlocked padlock badge above gate */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 140 44 L 140 34 A 8 8 0 0 1 156 32" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" />
        <rect x="135" y="42" width="22" height="17" rx="4" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.1" />
        <circle cx="146" cy="50" r="2.2" fill="#1e2f47" />
      </g>

      {/* Confident person striding smoothly forward toward goal star */}
      <Limb d="M 82 96 L 68 112" color="#2563eb" width={8.5} />
      <HandCircle cx={67} cy={113} r={4.2} />
      <Limb d="M 88 124 L 72 156" color="#1e3a8a" width={9.5} />
      <Shoe cx={70} cy={159} dir={1} color="#ffffff" />
      <Limb d="M 94 124 L 114 140 L 118 156" color="#1d4ed8" width={9.5} />
      <Shoe cx={120} cy={159} dir={1} color="#ffffff" />
      <path d="M 78 88 L 100 88 L 102 126 L 78 126 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <Limb d="M 96 95 L 116 86" color="#3b82f6" width={8.5} />
      <HandCircle cx={118} cy={85} r={4.2} />
      <HeadFront cx={90} cy={71} r={13.5} hair="#1e2f47" mood="smile" lookX={1.2} />

      {/* Forward arrow through open path */}
      <DirectionArrow x1={126} y1={126} x2={196} y2={126} color="#16a34a" width={3.6} head={9} className="vv-box vv-anim-slide-right" />

      {/* Goal pedestal & trophy star */}
      <rect x="216" y="128" width="38" height="34" rx="5" fill="#bbf7d0" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon
        points="235,76 241,90 256,92 245,102 248,117 235,109 222,117 225,102 214,92 229,90"
        fill="#fbbf24"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <CheckBadge cx={256} cy={42} r={14} />
    </VocabSvgCanvas>
  ),

  can: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={76} ry={8} />
      <FloorLine x1={42} x2={262} y={162} color="#bbf7d0" />
      <circle cx="152" cy="104" r="62" fill="#dcfce7" opacity="0.65" />

      {/* Legs planted confidently */}
      <Limb d="M 143 128 L 135 156" color="#1e40af" width={10} />
      <Limb d="M 161 128 L 169 156" color="#1e40af" width={10} />
      <Shoe cx={133} cy={159} dir={-1} color="#16a34a" />
      <Shoe cx={171} cy={159} dir={1} color="#16a34a" />

      {/* Torso */}
      <path d="M 136 92 L 168 92 L 165 130 L 139 130 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Animated overhead barbell & arms */}
      <g className="vv-box vv-anim-bounce">
        <Limb d="M 138 96 L 122 72 L 126 48" color="#fbd3b4" width={8.8} />
        <Limb d="M 166 96 L 182 72 L 178 48" color="#fbd3b4" width={8.8} />
        {/* Heavy barbell held high overhead */}
        <line x1="78" y1="46" x2="226" y2="46" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <rect x="86" y="28" width="11" height="36" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="100" y="33" width="9" height="26" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="207" y="28" width="11" height="36" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="195" y="33" width="9" height="26" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
        <HandCircle cx={126} cy={46} r={4.8} />
        <HandCircle cx={178} cy={46} r={4.8} />
      </g>

      <HeadFront cx={152} cy={76} r={14} hair="#1e2f47" mood="smile" blush />
      <StarFourPoint cx={68} cy={78} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={228} cy={84} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <CheckBadge cx={252} cy={40} r={16} />
    </VocabSvgCanvas>
  ),

  "can't": () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={166} rx={92} ry={8.5} />
      <FloorLine x1={38} x2={266} y={162} color="#fecaca" />
      <circle cx="152" cy="108" r="60" fill="#fee2e2" opacity="0.55" />

      {/* Straining figure bending over immovable barbell */}
      <g className="vv-box vv-anim-shiver">
        <Limb d="M 140 120 L 126 140 L 130 156" color="#1e3a8a" width={9.5} />
        <Limb d="M 164 120 L 178 140 L 174 156" color="#1e3a8a" width={9.5} />
        <Shoe cx={128} cy={159} dir={-1} color="#ef4444" />
        <Shoe cx={176} cy={159} dir={1} color="#ef4444" />
        <path d="M 134 94 L 170 94 L 166 124 L 138 124 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <Limb d="M 139 102 L 132 146" color="#fbd3b4" width={8.5} />
        <Limb d="M 165 102 L 172 146" color="#fbd3b4" width={8.5} />
        <HeadFront cx={152} cy={82} r={14} hair="#1e2f47" mood="strain" blush />
      </g>

      {/* Sweat drop falling */}
      <path
        d="M 178 68 C 178 68 184 76 184 80 A 4 4 0 1 1 176 80 C 176 76 178 68 178 68 Z"
        fill="#38bdf8"
        stroke="#1e2f47"
        strokeWidth="1.6"
        className="vv-box vv-anim-drip"
      />

      {/* Immovable massive barbell glued to floor */}
      <line x1="68" y1="148" x2="236" y2="148" stroke="#1e2f47" strokeWidth="5.2" strokeLinecap="round" />
      <rect x="76" y="124" width="14" height="38" rx="4" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="93" y="130" width="11" height="32" rx="3.5" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="214" y="124" width="14" height="38" rx="4" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="200" y="130" width="11" height="32" rx="3.5" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <HandCircle cx={132} cy={148} r={4.6} />
      <HandCircle cx={172} cy={148} r={4.6} />

      <CrossBadge cx={252} cy={40} r={16} />
    </VocabSvgCanvas>
  ),

  improve: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      <FloorLine x1={40} x2={264} y={160} color="#cbd5e1" />

      {/* Four ascending progress bars */}
      <rect x="56" y="130" width="32" height="30" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="104" y="108" width="32" height="52" rx="6" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="152" y="82" width="32" height="78" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-box vv-anim-grow">
        <rect x="200" y="52" width="34" height="108" rx="6" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="208" y1="62" x2="208" y2="146" stroke="#86efac" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Sweeping upward improvement curve & arrowhead */}
      <path
        d="M 54 114 Q 130 96 194 36"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 181 36 L 196 34 L 194 49"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Shining star crowning the top bar */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="217,16 222,27 234,29 225,37 227,49 217,43 207,49 209,37 200,29 212,27"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={248} cy={38} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={62} r={6} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'know how to': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />

      {/* Confident profile thinker on left */}
      <HeadSide cx={78} cy={118} scale={1.05} hair="#1e2f47" mouth="smile" eye="open" shirtColor="#285bcc" />

      {/* Blueprint knowledge panel showing clear 1 -> 2 -> 3 mastery */}
      <circle cx="114" cy="78" r="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <circle cx="126" cy="66" r="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <rect x="138" y="22" width="142" height="106" rx="14" fill="#ffffff" stroke="#285bcc" strokeWidth="2.5" />
      <rect x="146" y="30" width="126" height="90" rx="9" fill="#eff6ff" />

      {/* Interlocking smooth gears inside blueprint */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '176px 62px' }}>
        <GearShape cx={176} cy={62} r={14} teeth={8} fill="#60a5fa" holeR={5} />
      </g>
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '205px 76px' }}>
        <GearShape cx={205} cy={76} r={10.5} teeth={6} fill="#fbbf24" holeR={3.6} />
      </g>

      {/* Step nodes 1 -> 2 -> 3 with green mastery check */}
      <line x1="164" y1="104" x2="252" y2="104" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      {[164, 208, 252].map((nx, idx) => (
        <g key={nx}>
          <circle cx={nx} cy="104" r="9.5" fill={idx === 2 ? '#16a34a' : '#285bcc'} stroke="#1e2f47" strokeWidth="2" />
          <text x={nx} y="108" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
            {idx + 1}
          </text>
        </g>
      ))}
      <CheckBadge cx={250} cy={52} r={13} className="vv-anim-float" />

      {/* Hands skillfully completing a neat Rubik/Origami cube below */}
      <rect x="190" y="138" width="28" height="28" rx="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="204" y1="138" x2="204" y2="166" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="190" y1="152" x2="218" y2="152" stroke="#1e2f47" strokeWidth="1.8" />
      <HandCircle cx={186} cy={154} r={5.5} />
      <HandCircle cx={222} cy={154} r={5.5} />
    </VocabSvgCanvas>
  ),

  'learn to': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={156} cy={166} rx={110} ry={8} />
      <FloorLine x1={32} x2={274} y={162} color="#cbd5e1" />

      {/* Open guide book on left */}
      <g className="vv-box vv-anim-float">
        <path d="M 34 86 Q 58 80 78 88 L 78 134 Q 58 126 34 132 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 122 86 Q 98 80 78 88 L 78 134 Q 98 126 122 132 Z" fill="#eff6ff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="44" y1="98" x2="68" y2="96" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="44" y1="108" x2="68" y2="106" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="44" y1="118" x2="64" y2="116" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="98" cy="104" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
        <path d="M 94 104 L 97 107 L 103 101" stroke="#285bcc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <DirectionArrow x1={130} y1={108} x2={162} y2={108} color="#285bcc" width={3.2} head={8} className="vv-box vv-anim-slide-right" />

      {/* Beginner bike with training wheel & helmeted learner */}
      <circle cx="192" cy="146" r="15" fill="none" stroke="#1e2f47" strokeWidth="3.2" />
      <circle cx="246" cy="146" r="15" fill="none" stroke="#1e2f47" strokeWidth="3.2" />
      {/* Training wheel */}
      <line x1="192" y1="146" x2="175" y2="155" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="173" cy="156" r="6" fill="#fca5a5" stroke="#1e2f47" strokeWidth="2" />
      {/* Frame */}
      <path d="M 192 146 L 214 122 L 240 122 L 246 146 M 214 122 L 218 146 L 192 146" stroke="#f59e0b" strokeWidth="3.2" strokeLinejoin="round" fill="none" />
      <path d="M 236 108 L 240 122 M 231 108 L 242 108" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />

      {/* Learner with protective helmet + sprouting lightbulb above */}
      <Limb d="M 208 100 L 216 122 L 218 142" color="#2563eb" width={8} />
      <path d="M 200 84 L 218 84 L 216 112 L 200 112 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <Limb d="M 214 90 L 234 108" color="#fbd3b4" width={7.2} />
      <HeadFront cx={212} cy={69} r={12.5} hair="#92400e" mood="smile" />
      <path d="M 198 67 A 14 13 0 0 1 226 67 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.1" />

      {/* Glowing learning sprout + spark above head */}
      <g className="vv-box vv-anim-grow">
        <line x1="212" y1="48" x2="212" y2="34" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 212 40 Q 200 34 203 24 Q 212 26 212 40 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
        <path d="M 212 37 Q 224 31 221 21 Q 212 23 212 37 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  practice: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={168} rx={96} ry={8} />

      {/* Left: continuous repeat drill loop */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '76px 96px' }}>
        <path d="M 76 62 A 34 34 0 1 1 45 82" stroke="#285bcc" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <polygon points="40,73 53,80 42,89" fill="#285bcc" />
      </g>
      <circle cx="76" cy="96" r="19" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <path d="M 68 96 L 74 102 L 85 90" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Target stand & concentric archery bullseye on right */}
      <line x1="194" y1="130" x2="176" y2="164" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="226" y1="130" x2="244" y2="164" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="210" cy="92" r="52" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="210" cy="92" r="39" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="210" cy="92" r="26" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="210" cy="92" r="13" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Earlier attempts progressing inward */}
      <line x1="158" y1="50" x2="180" y2="62" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="180" cy="62" r="2.5" fill="#1e2f47" />
      <line x1="162" y1="112" x2="190" y2="104" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="190" cy="104" r="2.5" fill="#1e2f47" />

      {/* Latest arrow hitting dead-center bullseye */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="132" y1="92" x2="208" y2="92" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <polygon points="210,92 200,87 200,97" fill="#1e2f47" />
        <polygon points="132,92 124,86 138,86 142,92 138,98 124,98" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={224} cy={78} r={7} fill="#fef08a" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  try: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={126} cy={166} rx={52} ry={6.5} />
      <FloorLine x1={38} x2={268} y={162} color="#fde68a" />

      {/* High hanging golden star ring on overhead bar */}
      <line x1="176" y1="22" x2="256" y2="22" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="214" y1="22" x2="214" y2="40" stroke="#f59e0b" strokeWidth="2.6" />
      <circle cx="214" cy="52" r="12" fill="none" stroke="#f59e0b" strokeWidth="4" />
      <StarFourPoint cx={214} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Dashed leap effort trajectory */}
      <path d="M 96 154 Q 124 98 176 68" stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />

      {/* Determined person stretching upward with all their might */}
      <g className="vv-box vv-anim-bounce">
        <Limb d="M 122 122 L 102 146" color="#1e40af" width={9.2} />
        <Shoe cx={99} cy={149} dir={1} rot={24} color="#f97316" />
        <Limb d="M 134 122 L 146 144" color="#1d4ed8" width={9.2} />
        <Shoe cx={148} cy={147} dir={1} rot={16} color="#f97316" />
        <Limb d="M 120 94 L 98 106" color="#fbd3b4" width={8} />
        <HandCircle cx={96} cy={107} r={4.2} />

        <path d="M 116 86 L 144 90 L 138 124 L 114 120 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <Limb d="M 140 90 L 178 66" color="#fbd3b4" width={8.5} />
        <HandCircle cx={181} cy={64} r={4.8} />
        <HeadFront cx={132} cy={71} r={13} hair="#1e2f47" mood="focus" lookX={2} lookY={-1.5} blush />

        {/* Effort droplets */}
        <circle cx="112" cy="60" r="2.4" fill="#38bdf8" />
        <circle cx="106" cy="67" r="1.9" fill="#38bdf8" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Movement and body position (12 terms)
     ======================================================================== */

  actions: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* 2x2 Action Quadrant Showcase */}
      {[
        { x: 32, y: 20, bg: '#eff6ff', border: '#3b82f6' },
        { x: 158, y: 20, bg: '#fef3c7', border: '#f59e0b' },
        { x: 32, y: 100, bg: '#dcfce7', border: '#16a34a' },
        { x: 158, y: 100, bg: '#fae8ff', border: '#a855f7' },
      ].map((q, idx) => (
        <rect key={idx} x={q.x} y={q.y} width="114" height="72" rx="12" fill={q.bg} stroke={q.border} strokeWidth="2.3" />
      ))}

      {/* Tile 1: Sprint silhouette */}
      <circle cx="96" cy="37" r="6.5" fill="#2563eb" />
      <path d="M 93 45 L 85 60 L 72 64 M 88 57 L 102 66 L 108 78 M 92 48 L 106 50 M 92 48 L 78 50" stroke="#2563eb" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="46" y1="52" x2="64" y2="52" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Tile 2: Jump star silhouette */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="215" cy="36" r="6.5" fill="#d97706" />
        <path d="M 215 44 L 215 60 M 215 48 L 198 36 M 215 48 L 232 36 M 215 60 L 201 76 M 215 60 L 229 76" stroke="#d97706" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Tile 3: Kick ball silhouette */}
      <circle cx="78" cy="117" r="6.5" fill="#15803d" />
      <path d="M 78 125 L 76 144 L 68 160 M 76 142 L 96 136 M 78 130 L 64 138 M 78 130 L 92 126" stroke="#15803d" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="112" cy="130" r="7" fill="#ffffff" stroke="#15803d" strokeWidth="2.2" className="vv-box vv-anim-float" />

      {/* Tile 4: Swim / wave action */}
      <circle cx="226" cy="126" r="6" fill="#7e22ce" />
      <path d="M 192 134 L 218 132 L 236 120" stroke="#7e22ce" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      <path d="M 172 148 Q 188 140 204 148 T 236 148 T 258 148" stroke="#9333ea" strokeWidth="3" strokeLinecap="round" fill="none" className="vv-anim-wave" />

      {/* Central dynamic burst emblem */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="96" r="18" fill="#1e2f47" stroke="#ffffff" strokeWidth="3" />
        <polygon points="147,87 163,96 147,105" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  climb: () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Steep rocky cliff on right + summit flag */}
      <path
        d="M 164 192 L 184 36 L 268 36 L 286 192 Z"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 184 36 L 216 36 L 204 192 L 164 192 Z" fill="#94a3b8" opacity="0.45" />
      {/* Handholds on cliff face */}
      {[62, 92, 124, 154].map((hy, i) => (
        <rect key={hy} x={176 - i * 4} y={hy} width="14" height="7" rx="3.5" fill={i % 2 === 0 ? '#ef4444' : '#f59e0b'} stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Summit flag */}
      <line x1="212" y1="12" x2="212" y2="36" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="212,12 238,19 212,26" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Safety rope */}
      <line x1="184" y1="36" x2="144" y2="112" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Climber ascending cliff */}
      <g className="vv-box vv-anim-float">
        <Limb d="M 146 118 L 166 124" color="#1e3a8a" width={9} />
        <Shoe cx={168} cy={125} dir={1} color="#f97316" />
        <Limb d="M 142 122 L 154 148 L 164 154" color="#1d4ed8" width={9} />
        <Shoe cx={166} cy={155} dir={1} color="#f97316" />
        <path d="M 130 92 L 154 94 L 150 124 L 128 122 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <Limb d="M 150 96 L 174 64" color="#fbd3b4" width={8.2} />
        <HandCircle cx={175} cy={63} r={4.5} />
        <Limb d="M 148 102 L 170 92" color="#fbd3b4" width={8.2} />
        <HandCircle cx={171} cy={92} r={4.5} />
        <HeadFront cx={136} cy={76} r={13} hair="#1e2f47" mood="smile" lookX={2} lookY={-1.5} />
        <path d="M 122 74 A 14 13 0 0 1 150 74 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Upward climb arrow */}
      <DirectionArrow x1={88} y1={148} x2={104} y2={68} color="#285bcc" width={3.6} head={9} className="vv-box vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  crawl: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={150} cy={160} rx={108} ry={8} />
      {/* Soft nursery floor rug */}
      <rect x="30" y="150" width="244" height="14" rx="7" fill="#bfdbfe" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Toy block goal on right */}
      <rect x="230" y="124" width="26" height="26" rx="5" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="243" cy="137" r="5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Crawling figure on hands and knees close to floor */}
      <g className="vv-box vv-anim-wave">
        {/* Back knee & arm */}
        <Limb d="M 104 122 L 90 144 L 72 144" color="#1d4ed8" width={9.5} />
        <Limb d="M 148 118 L 154 144" color="#fbd3b4" width={8.5} />
        {/* Horizontal torso */}
        <path d="M 98 106 L 156 104 C 162 104 164 124 154 126 L 100 126 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        {/* Front knee & reaching hand */}
        <Limb d="M 110 122 L 116 145 L 96 145" color="#2563eb" width={9.5} />
        <Limb d="M 154 116 L 174 144" color="#fbd3b4" width={8.5} />
        <HandCircle cx={175} cy={145} r={4.6} />
        <HandCircle cx={154} cy={145} r={4.6} />
        <HeadFront cx={172} cy={102} r={14} hair="#92400e" mood="smile" lookX={2} blush />
      </g>

      {/* Low forward motion arrow & trailing lines */}
      <line x1="42" y1="132" x2="62" y2="132" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="48" y1="140" x2="64" y2="140" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={116} y1={76} x2={198} y2={76} color="#16a34a" width={3.2} head={8} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  dance: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      {/* Stage spotlight cone */}
      <polygon points="152,0 82,168 222,168" fill="#fae8ff" opacity="0.85" />
      <GroundShadow cx={152} cy={165} rx={68} ry={8.5} />
      <ellipse cx="152" cy="165" rx="52" ry="6" fill="none" stroke="#d8b4fe" strokeWidth="2" />

      {/* Joyful dancer in expressive rhythm pose */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 158px' }}>
        <Limb d="M 148 122 L 146 156" color="#312e81" width={9.2} />
        <Shoe cx={145} cy={159} dir={1} color="#ec4899" />
        <Limb d="M 158 120 L 182 132 L 170 148" color="#312e81" width={9.2} />
        <Shoe cx={172} cy={150} dir={1} rot={32} color="#ec4899" />

        {/* Flowing flared outfit */}
        <path
          d="M 138 84 L 166 84 L 178 124 Q 152 132 126 124 Z"
          fill="#ec4899"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Curved expressive arms */}
        <Limb d="M 140 88 Q 114 74 122 50" color="#fbd3b4" width={8.2} />
        <HandCircle cx={123} cy={48} r={4.4} />
        <Limb d="M 164 88 Q 190 96 196 76" color="#fbd3b4" width={8.2} />
        <HandCircle cx={197} cy={74} r={4.4} />

        <HeadFront cx={152} cy={68} r={13.5} hair="#1e2f47" mood="smile" blush />
      </g>

      {/* Floating musical notes & stage sparkles */}
      <MusicNote cx={76} cy={72} color="#a855f7" beamed className="vv-anim-float" />
      <MusicNote cx={228} cy={64} color="#ec4899" className="vv-anim-float-delay" />
      <MusicNote cx={222} cy={118} color="#7c3aed" beamed className="vv-anim-float" />
      <StarFourPoint cx={86} cy={118} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={40} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'fall (action)': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={166} cy={166} rx={72} ry={8} />
      <FloorLine x1={32} x2={272} y={162} color="#fed7aa" />

      {/* Elevated ledge on left */}
      <path d="M 32 92 L 96 92 L 96 162 L 32 162 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Vertical speed lines */}
      <line x1="142" y1="24" x2="142" y2="50" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="176" y1="20" x2="176" y2="44" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Tumbling figure falling downward */}
      <g className="vv-box vv-anim-slide-down">
        <g transform="translate(162 108) rotate(32)">
          <Limb d="M -8 16 L -22 38" color="#1e40af" width={9} />
          <Shoe cx={-24} cy={40} dir={-1} color="#ef4444" />
          <Limb d="M 8 16 L 24 30" color="#1e40af" width={9} />
          <Shoe cx={26} cy={32} dir={1} color="#ef4444" />
          <path d="M -14 -14 L 14 -14 L 12 18 L -12 18 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
          <Limb d="M -13 -10 L -32 -26" color="#fbd3b4" width={8} />
          <HandCircle cx={-34} cy={-28} r={4.4} />
          <Limb d="M 13 -10 L 32 -24" color="#fbd3b4" width={8} />
          <HandCircle cx={34} cy={-26} r={4.4} />
          <HeadFront cx={0} cy={-29} r={13} hair="#1e2f47" mood="open" />
        </g>
      </g>

      {/* Bold downward drop arrow */}
      <DirectionArrow x1={232} y1={46} x2={232} y2={140} color="#ef4444" width={4} head={10} />
      <StarFourPoint cx={136} cy={150} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  fly: () => (
    <VocabSvgCanvas bg="#e8f4ff">
      {/* Drifting fluffy clouds */}
      <g className="vv-anim-wave" opacity="0.9">
        <path d="M 42 146 H 104 A 12 12 0 0 0 102 122 A 16 16 0 0 0 72 116 A 14 14 0 0 0 44 124 A 11 11 0 0 0 42 146 Z" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
      </g>
      <g className="vv-anim-wave-delay" opacity="0.9">
        <path d="M 206 66 H 262 A 10 10 0 0 0 260 46 A 14 14 0 0 0 234 42 A 12 12 0 0 0 208 48 A 9 9 0 0 0 206 66 Z" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
      </g>

      {/* Sweeping flight path arc */}
      <path d="M 38 118 Q 108 92 152 94" stroke="#60a5fa" strokeWidth="2.6" strokeDasharray="5 5" strokeLinecap="round" fill="none" />

      {/* Soaring bluebird with flapping wings */}
      <g className="vv-box vv-anim-float">
        {/* Back wing */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '150px 88px' }}>
          <path d="M 146 88 C 132 52 164 38 180 54 C 174 70 162 82 156 90 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
        {/* Tail feathers */}
        <polygon points="116,96 90,84 96,98 88,110 118,104" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Streamlined bird body */}
        <path
          d="M 114 96 C 126 78 168 74 194 88 C 188 112 146 118 114 96 Z"
          fill="#3b82f6"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 134 102 C 152 110 176 108 188 94 C 172 98 150 98 134 102 Z" fill="#dbeafe" />
        {/* Beak & eye */}
        <polygon points="193,85 212,90 192,95" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="182" cy="87" r="2.6" fill="#1e2f47" />
        <circle cx="183" cy="86" r="0.9" fill="#ffffff" />
        {/* Front wing */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '154px 94px' }}>
          <path d="M 144 94 C 118 62 152 44 172 64 C 168 80 158 90 154 98 Z" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  jump: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shrunk ground shadow far below airborne jumper */}
      <GroundShadow cx={152} cy={164} rx={36} ry={5.5} opacity={0.14} />
      <FloorLine x1={38} x2={266} y={164} color="#cbd5e1" />

      {/* Upward spring launch rings */}
      <ellipse cx="152" cy="154" rx="22" ry="4.5" stroke="#60a5fa" strokeWidth="2" fill="none" />
      <line x1="138" y1="146" x2="138" y2="128" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="166" y1="146" x2="166" y2="128" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />

      {/* High leaping figure with tucked knees & raised arms */}
      <g className="vv-box vv-anim-bounce">
        <Limb d="M 142 96 L 124 108 L 134 122" color="#1e3a8a" width={9.5} />
        <Shoe cx={132} cy={125} dir={-1} rot={-18} color="#f59e0b" />
        <Limb d="M 162 96 L 180 108 L 170 122" color="#1d4ed8" width={9.5} />
        <Shoe cx={172} cy={125} dir={1} rot={18} color="#f59e0b" />

        <path d="M 136 62 L 168 62 L 164 98 L 140 98 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <Limb d="M 138 66 L 116 40" color="#fbd3b4" width={8.5} />
        <HandCircle cx={114} cy={38} r={4.6} />
        <Limb d="M 166 66 L 188 40" color="#fbd3b4" width={8.5} />
        <HandCircle cx={190} cy={38} r={4.6} />

        <HeadFront cx={152} cy={46} r={13.5} hair="#1e2f47" mood="smile" blush />
      </g>

      <DirectionArrow x1={82} y1={148} x2={82} y2={62} color="#285bcc" width={3.6} head={9} />
      <StarFourPoint cx={216} cy={56} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  move: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={218} cy={156} rx={42} ry={7} />
      <FloorLine x1={32} x2={272} y={156} color="#cbd5e1" />

      {/* Position A: dashed ghost box on left */}
      <rect
        x="48"
        y="92"
        width="58"
        height="58"
        rx="10"
        fill="#e2e8f0"
        fillOpacity="0.45"
        stroke="#64748b"
        strokeWidth="2.3"
        strokeDasharray="6 5"
      />
      <circle cx="77" cy="168" r="4" fill="#94a3b8" />

      {/* Relocation arrow & motion streaks */}
      <line x1="116" y1="108" x2="162" y2="108" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="112" y1="134" x2="158" y2="134" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
      <DirectionArrow x1={114} y1={121} x2={174} y2={121} color="#285bcc" width={4} head={10} className="vv-box vv-anim-slide-right" />

      {/* Position B: solid vibrant wheeled block arriving on right */}
      <g className="vv-box vv-anim-wave">
        <rect x="188" y="92" width="60" height="58" rx="10" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.5" />
        <rect x="196" y="100" width="44" height="10" rx="4" fill="#93c5fd" opacity="0.65" />
        <circle cx="204" cy="153" r="6" fill="#1e2f47" />
        <circle cx="232" cy="153" r="6" fill="#1e2f47" />
      </g>
      <circle cx="218" cy="168" r="4.5" fill="#285bcc" />
      <line x1="77" y1="168" x2="218" y2="168" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  ride: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <path d="M 0 152 Q 86 138 178 148 T 304 144 L 304 192 L 0 192 Z" fill="#dcfce7" />
      <FloorLine x1={20} x2={284} y={162} color="#86efac" />
      <GroundShadow cx={158} cy={163} rx={78} ry={6.5} />

      {/* Breeze speed lines */}
      <line x1="34" y1="88" x2="72" y2="88" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="44" y1="108" x2="76" y2="108" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Spinning bicycle wheels */}
      {[114, 202].map((wx) => (
        <g key={wx} className="vv-pivot vv-anim-spin" style={{ transformOrigin: `${wx}px 140px` }}>
          <circle cx={wx} cy="140" r="21" fill="#ffffff" fillOpacity="0.5" stroke="#1e2f47" strokeWidth="3.6" />
          <line x1={wx - 18} y1="140" x2={wx + 18} y2="140" stroke="#94a3b8" strokeWidth="1.6" />
          <line x1={wx} y1="122" x2={wx} y2="158" stroke="#94a3b8" strokeWidth="1.6" />
          <line x1={wx - 13} y1="127" x2={wx + 13} y2="153" stroke="#94a3b8" strokeWidth="1.6" />
          <line x1={wx - 13} y1="153" x2={wx + 13} y2="127" stroke="#94a3b8" strokeWidth="1.6" />
          <circle cx={wx} cy="140" r="4" fill="#1e2f47" />
        </g>
      ))}

      {/* Bicycle diamond frame */}
      <path
        d="M 114 140 L 144 106 L 188 106 L 154 140 Z M 188 106 L 202 140 M 144 106 L 154 140"
        stroke="#ef4444"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <line x1="136" y1="100" x2="152" y2="100" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <path d="M 184 92 L 188 106 M 179 92 L 194 92" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Happy cyclist */}
      <Limb d="M 144 98 L 160 120 L 154 140" color="#1e3a8a" width={9} />
      <Shoe cx={156} cy={142} dir={1} color="#285bcc" />
      <path d="M 132 68 L 156 72 L 150 100 L 130 98 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <Limb d="M 152 74 L 182 92" color="#fbd3b4" width={8} />
      <HandCircle cx={184} cy={92} r={4.2} />
      <HeadFront cx={152} cy={53} r={13} hair="#1e2f47" mood="smile" lookX={2} />
      <path d="M 138 51 A 14 13 0 0 1 166 51 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.1" />
    </VocabSvgCanvas>
  ),

  run: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Running track lane */}
      <rect x="24" y="148" width="256" height="22" rx="6" fill="#fed7aa" stroke="#fdba74" strokeWidth="2" />
      <line x1="32" y1="159" x2="272" y2="159" stroke="#ffffff" strokeWidth="2" strokeDasharray="10 8" />
      <GroundShadow cx={164} cy={156} rx={52} ry={6} />

      {/* Speed streaks behind sprinter */}
      <line x1="42" y1="78" x2="96" y2="78" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="56" y1="100" x2="104" y2="100" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="48" y1="122" x2="90" y2="122" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Dynamic forward-leaning sprinter */}
      <g className="vv-box vv-anim-bounce">
        {/* Back arm & back leg */}
        <Limb d="M 156 82 L 134 96 L 122 86" color="#fbd3b4" width={8.4} />
        <HandCircle cx={121} cy={85} r={4.2} />
        <Limb d="M 154 112 L 128 130 L 110 122" color="#1e3a8a" width={9.5} />
        <Shoe cx={107} cy={122} dir={1} rot={-62} color="#ef4444" />

        {/* Angled athletic torso */}
        <path d="M 152 72 L 180 78 L 166 116 L 142 110 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="148" y1="92" x2="173" y2="97" stroke="#ffffff" strokeWidth="3" />

        {/* Front leg & pumping front arm */}
        <Limb d="M 164 112 L 194 124 L 190 148" color="#1d4ed8" width={9.5} />
        <Shoe cx={193} cy={151} dir={1} color="#ef4444" />
        <Limb d="M 174 82 L 194 96 L 208 82" color="#fbd3b4" width={8.4} />
        <HandCircle cx={209} cy={80} r={4.2} />

        <HeadFront cx={178} cy={57} r={13.5} hair="#1e2f47" mood="smile" lookX={2.2} blush />
      </g>
    </VocabSvgCanvas>
  ),

  'sit down': () => (
    <>
    <span className="vv59-study-only"><ChairAction /></span>
    <span className="vv59-legacy-only"><VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={165} rx={78} ry={8} />
      <FloorLine x1={38} x2={266} y={162} color="#cbd5e1" />

      {/* Ghosted standing silhouette before sitting */}
      <g opacity="0.34">
        <circle cx="132" cy="48" r="12" fill="#93c5fd" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="120" y="64" width="24" height="44" rx="7" fill="#93c5fd" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 3" />
      </g>

      {/* Sturdy wooden chair on right */}
      <line x1="176" y1="126" x2="176" y2="162" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="218" y1="70" x2="218" y2="162" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="170" y="120" width="52" height="9" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Solid seated person on chair */}
      <Limb d="M 192 122 L 160 124 L 158 156" color="#1e3a8a" width={9.5} />
      <Shoe cx={155} cy={159} dir={-1} color="#285bcc" />
      <path d="M 182 82 L 210 82 L 208 122 L 182 122 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <Limb d="M 190 90 L 172 110" color="#fbd3b4" width={8.2} />
      <HandCircle cx={170} cy={112} r={4.4} />
      <HeadFront cx={194} cy={66} r={13.5} hair="#1e2f47" mood="smile" lookX={-1.5} />

      {/* Prominent downward sitting arrow */}
      <g className="vv-box vv-anim-slide-down">
        <path d="M 88 54 Q 88 104 128 118" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 118 122 L 131 119 L 124 108" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </VocabSvgCanvas></span>
    </>
  ),

  'stand up': () => (
    <>
    <span className="vv59-study-only"><ChairAction rises /></span>
    <span className="vv59-legacy-only"><VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={156} cy={165} rx={82} ry={8} />
      <FloorLine x1={38} x2={266} y={162} color="#bbf7d0" />

      {/* Wooden chair on left with ghosted seated outline */}
      <line x1="82" y1="72" x2="82" y2="162" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="124" y1="126" x2="124" y2="162" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <rect x="78" y="120" width="52" height="9" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <g opacity="0.34">
        <circle cx="104" cy="72" r="11.5" fill="#86efac" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="92" y="86" width="24" height="34" rx="6" fill="#86efac" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 3" />
      </g>

      {/* Solid upright person standing tall on right */}
      <Limb d="M 186 116 L 180 156" color="#1e3a8a" width={9.5} />
      <Limb d="M 202 116 L 208 156" color="#1d4ed8" width={9.5} />
      <Shoe cx={178} cy={159} dir={-1} color="#16a34a" />
      <Shoe cx={210} cy={159} dir={1} color="#16a34a" />
      <path d="M 178 74 L 210 74 L 206 118 L 182 118 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <Limb d="M 180 80 L 168 108" color="#fbd3b4" width={8.2} />
      <HandCircle cx={167} cy={110} r={4.4} />
      <Limb d="M 208 80 L 220 108" color="#fbd3b4" width={8.2} />
      <HandCircle cx={221} cy={110} r={4.4} />
      <HeadFront cx={194} cy={57} r={13.5} hair="#1e2f47" mood="smile" />

      {/* Prominent upward rising arrow */}
      <g className="vv-box vv-anim-slide-up">
        <path d="M 134 114 Q 144 64 166 56" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 156 52 L 169 55 L 162 67" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </VocabSvgCanvas></span>
    </>
  ),

  /* ========================================================================
     Group 2: Using and moving objects (16 terms)
     ======================================================================== */

  blow: () => (
    <VocabSvgCanvas bg="#eef8ff">
      {/* Side profile with puffed cheek & pursed lips */}
      <HeadSide cx={74} cy={104} scale={1.12} hair="#1e2f47" mouth="pursed" eye="happy" shirtColor="#285bcc" />

      {/* Curved airflow gusts streaming from lips */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 110 118 Q 146 112 178 118 A 7 7 0 1 0 172 106" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 112 126 Q 152 134 190 126 A 6 6 0 1 1 185 137" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M 116 110 Q 142 98 164 98" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Spinning colorful pinwheel + floating bubbles */}
      <line x1="230" y1="104" x2="230" y2="168" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '230px 104px' }}>
        {[
          { deg: 0, fill: '#ef4444' },
          { deg: 90, fill: '#fbbf24' },
          { deg: 180, fill: '#22c55e' },
          { deg: 270, fill: '#3b82f6' },
        ].map((b) => (
          <path
            key={b.deg}
            d="M 230 104 L 230 74 Q 252 78 246 104 Z"
            fill={b.fill}
            stroke="#1e2f47"
            strokeWidth="2"
            strokeLinejoin="round"
            transform={`rotate(${b.deg} 230 104)`}
          />
        ))}
        <circle cx="230" cy="104" r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      <circle cx="192" cy="64" r="10" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" className="vv-box vv-anim-float" />
      <circle cx="189" cy="61" r="2.5" fill="#ffffff" />
      <circle cx="258" cy="54" r="7" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.8" className="vv-box vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  carry: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={166} rx={78} ry={8} />
      <FloorLine x1={34} x2={270} y={162} color="#cbd5e1" />

      {/* Walking person carrying two stacked cardboard boxes */}
      <g className="vv-box vv-anim-float">
        <Limb d="M 118 122 L 102 156" color="#1e3a8a" width={9.5} />
        <Shoe cx={100} cy={159} dir={1} color="#285bcc" />
        <Limb d="M 132 122 L 148 156" color="#1d4ed8" width={9.5} />
        <Shoe cx={150} cy={159} dir={1} color="#285bcc" />

        <path d="M 110 80 L 140 80 L 138 124 L 112 124 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />

        {/* Two stacked parcels held out in front */}
        <rect x="138" y="88" width="46" height="32" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="155" y="88" width="12" height="12" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="142" y="60" width="38" height="28" rx="4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="156" y="60" width="10" height="10" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.6" />

        {/* Supporting arm cradling underneath boxes */}
        <Limb d="M 120 90 L 142 118 L 172 118" color="#fbd3b4" width={8.4} />
        <HandCircle cx={174} cy={118} r={4.6} />
        <HeadFront cx={125} cy={63} r={13.5} hair="#1e2f47" mood="smile" lookX={2} />
      </g>

      <DirectionArrow x1={198} y1={134} x2={248} y2={134} color="#0d9488" width={3.6} head={9} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  catch: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={204} cy={168} rx={62} ry={7.5} />

      {/* Incoming flight arc from left */}
      <path d="M 32 58 Q 108 38 176 90" stroke="#93c5fd" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" fill="none" />

      {/* Leather catcher's mitt / cupped hands on right */}
      <path d="M 226 168 L 208 124" stroke="#285bcc" strokeWidth="18" strokeLinecap="round" />
      <path d="M 226 168 L 208 124" stroke="#1e2f47" strokeWidth="22.5" strokeLinecap="round" opacity="0.15" />
      <path
        d="M 172 114 C 164 88 182 62 206 66 C 216 68 220 78 216 88 C 228 84 236 96 230 112 C 224 128 190 136 172 114 Z"
        fill="#b47b4c"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 184 82 Q 198 96 188 114" stroke="#85532c" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Ball landing squarely inside mitt pocket */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="192" cy="96" r="15" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 182 86 Q 190 96 182 106 M 202 86 Q 194 96 202 106" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Capture impact rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '192px 96px' }}>
        <line x1="164" y1="68" x2="172" y2="76" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="196" y1="50" x2="195" y2="60" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="154" y1="100" x2="164" y2="99" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  dig: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Grassy lawn & dug soil pit cross-section */}
      <path d="M 0 132 L 96 132 C 104 158 148 158 156 132 L 304 132 L 304 192 L 0 192 Z" fill="#92400e" />
      <path d="M 0 126 L 98 126 L 94 136 L 0 136 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 154 126 L 304 126 L 304 136 L 158 136 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      {/* Dug hole shadow */}
      <path d="M 98 132 C 104 160 148 160 154 132 Z" fill="#451a03" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Mound of excavated dirt on right */}
      <path d="M 178 132 Q 214 96 252 132 Z" fill="#b45309" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="206" cy="122" r="3" fill="#78350f" />
      <circle cx="224" cy="118" r="2.5" fill="#78350f" />

      {/* Animated shovel scooping dirt out of the hole */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '86px 46px' }}>
        <line x1="76" y1="38" x2="128" y2="118" stroke="#b47b4c" strokeWidth="6" strokeLinecap="round" />
        <line x1="76" y1="38" x2="128" y2="118" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        {/* D-handle */}
        <path d="M 66 44 L 86 31 L 78 20 L 58 33 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Steel spade blade + clump of earth */}
        <path d="M 116 114 L 140 99 L 152 126 C 154 136 138 144 128 136 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M 124 116 Q 138 106 148 122 Z" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  hit: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={84} ry={7.5} />

      {/* Swinging wooden baseball bat */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '72px 142px' }}>
        <path
          d="M 64 148 L 166 64 C 174 58 184 68 176 76 L 72 154 Z"
          fill="#d97706"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="60" y="142" width="16" height="10" rx="3" transform="rotate(-38 68 147)" fill="#1e2f47" />
        <line x1="112" y1="112" x2="162" y2="72" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Bright contact starburst flash */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '176px 76px' }}>
        <polygon
          points="176,44 184,62 204,56 192,74 208,86 188,88 190,108 176,92 160,104 166,84 148,76 168,68"
          fill="#fde047"
          stroke="#f59e0b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Struck ball launching off bat */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="218" cy="64" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 210 55 Q 216 64 210 73 M 226 55 Q 220 64 226 73" stroke="#ef4444" strokeWidth="1.9" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  hold: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={68} ry={7.5} />

      {/* Steady hands gently cradling a glowing glass orb / heart snowglobe */}
      <g className="vv-box vv-anim-float">
        {/* Sleeves */}
        <path d="M 48 146 L 96 122 L 106 142 L 62 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 256 146 L 208 122 L 198 142 L 242 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

        {/* Precious glowing glass sphere */}
        <circle cx="152" cy="92" r="40" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.5" />
        <circle cx="152" cy="92" r="32" fill="#eff6ff" />
        <path
          d="M 152 106 C 134 94 136 78 145 78 C 150 78 152 83 152 85 C 152 83 154 78 159 78 C 168 78 170 94 152 106 Z"
          fill="#fb7185"
          stroke="#1e2f47"
          strokeWidth="2"
        />
        <path d="M 126 74 A 30 30 0 0 1 148 60" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

        {/* Left & right cupped palms and fingers wrapping securely */}
        <path
          d="M 96 122 C 102 104 114 96 122 102 C 126 106 122 118 136 124 C 144 128 148 136 140 140 C 122 144 108 142 96 122 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M 208 122 C 202 104 190 96 182 102 C 178 106 182 118 168 124 C 160 128 156 136 164 140 C 182 144 196 142 208 122 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={96} cy={58} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={58} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  kick: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <FloorLine x1={28} x2={276} y={160} color="#86efac" />
      <GroundShadow cx={114} cy={162} rx={48} ry={7} />

      {/* Planted left leg + swinging kicking right leg */}
      <Limb d="M 96 108 L 88 154" color="#1e3a8a" width={10} />
      <Shoe cx={86} cy={157} dir={1} color="#2563eb" />

      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '108px 108px' }}>
        <Limb d="M 108 108 L 148 128" color="#1d4ed8" width={10} />
        <Shoe cx={153} cy={129} dir={1} rot={-22} color="#ef4444" />
      </g>

      {/* Player torso & head */}
      <path d="M 88 68 L 118 70 L 114 112 L 88 110 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <Limb d="M 90 76 L 72 94" color="#fbd3b4" width={8} />
      <HandCircle cx={70} cy={95} r={4.2} />
      <Limb d="M 116 76 L 134 90" color="#fbd3b4" width={8} />
      <HandCircle cx={136} cy={91} r={4.2} />
      <HeadFront cx={104} cy={52} r={13.5} hair="#1e2f47" mood="smile" lookX={2.2} />

      {/* Impact burst + kicked soccer ball soaring up-right */}
      <polygon points="168,122 178,112 175,126 188,128 174,134 176,146 166,134" fill="#fbbf24" />
      <path d="M 176 122 Q 204 94 238 78" stroke="#16a34a" strokeWidth="2.8" strokeDasharray="5 5" fill="none" />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="236" cy="78" r="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
        <polygon points="236,70 244,75 241,84 231,84 228,75" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  lift: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={165} rx={78} ry={8} />
      <FloorLine x1={36} x2={268} y={162} color="#cbd5e1" />

      {/* Dashed ghost crate on floor showing starting low position */}
      <rect x="122" y="130" width="60" height="32" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />

      {/* Person lifting crate upward to chest height */}
      <Limb d="M 140 124 L 132 156" color="#1e3a8a" width={9.8} />
      <Limb d="M 164 124 L 172 156" color="#1d4ed8" width={9.8} />
      <Shoe cx={130} cy={159} dir={-1} color="#285bcc" />
      <Shoe cx={174} cy={159} dir={1} color="#285bcc" />
      <path d="M 134 80 L 170 80 L 168 126 L 136 126 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <HeadFront cx={152} cy={58} r={13.5} hair="#1e2f47" mood="smile" blush />

      {/* Rising wooden crate + gripping hands */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="120" y="80" width="64" height="40" rx="5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="120" y1="93" x2="184" y2="93" stroke="#b45309" strokeWidth="2" />
        <line x1="120" y1="107" x2="184" y2="107" stroke="#b45309" strokeWidth="2" />
        <line x1="130" y1="80" x2="174" y2="120" stroke="#d97706" strokeWidth="2" />
        <HandCircle cx={118} cy={104} r={5} />
        <HandCircle cx={186} cy={104} r={5} />
      </g>

      {/* Dual bold upward arrows */}
      <DirectionArrow x1={86} y1={144} x2={86} y2={76} color="#285bcc" width={3.8} head={9} />
      <DirectionArrow x1={218} y1={144} x2={218} y2={76} color="#285bcc" width={3.8} head={9} />
    </VocabSvgCanvas>
  ),

  open: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      <FloorLine x1={34} x2={270} y={162} color="#cbd5e1" />

      {/* Doorway frame revealing bright sunny sky inside */}
      <rect x="92" y="28" width="92" height="134" rx="4" fill="#fef9c3" stroke="#1e2f47" strokeWidth="3" />
      <SunWithRays cx={132} cy={66} r={13} rayLen={5} />
      <path d="M 94 136 Q 130 120 182 138 L 182 160 L 94 160 Z" fill="#86efac" />

      {/* Wooden door swung wide open to the right */}
      <polygon
        points="184,28 238,44 238,148 184,162"
        fill="#b47b4c"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon points="194,42 228,52 228,92 194,86" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="194,100 228,104 228,138 194,146" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="196" cy="96" r="3.6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Curved outward-opening arrow */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 122 104 Q 162 116 206 102" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 196 96 L 209 101 L 201 112" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  close: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      <FloorLine x1={34} x2={270} y={162} color="#cbd5e1" />

      {/* Ghosted open door leaf on right */}
      <polygon
        points="196,28 242,42 242,148 196,162"
        fill="#cbd5e1"
        fillOpacity="0.35"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="5 4"
      />

      {/* Solid closed door flush inside frame */}
      <rect x="100" y="28" width="96" height="134" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="3" />
      <rect x="114" y="42" width="68" height="44" rx="3" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
      <rect x="114" y="98" width="68" height="48" rx="3" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="116" cy="94" r="4.2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Latch click lines on left doorjamb */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '100px 94px' }}>
        <line x1="80" y1="84" x2="90" y2="89" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="78" y1="94" x2="89" y2="94" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="80" y1="104" x2="90" y2="99" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Curved inward-closing arrow */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 234 96 Q 198 112 152 98" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 162 93 L 149 97 L 158 109" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  pack: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />

      {/* Open suitcase lid tilted behind */}
      <polygon
        points="74,40 230,40 240,96 64,96"
        fill="#1e40af"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="84,48 220,48 228,90 76,90" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="82" y1="68" x2="222" y2="68" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="6 4" />

      {/* Open suitcase base compartment */}
      <rect x="60" y="96" width="184" height="64" rx="10" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="70" y="102" width="164" height="48" rx="6" fill="#eff6ff" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Handle at front */}
      <path d="M 134 160 L 134 168 L 170 168 L 170 160" stroke="#1e2f47" strokeWidth="3.5" strokeLinejoin="round" fill="none" />

      {/* Already packed folded clothes on left side */}
      <rect x="78" y="110" width="44" height="32" rx="5" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
      <rect x="126" y="116" width="38" height="26" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Folded sweater being packed downward into right slot */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="172" y="76" width="52" height="32" rx="6" fill="#fb7185" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="182" y1="92" x2="214" y2="92" stroke="#ffe4e6" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={198} y1={42} x2={198} y2={70} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  point: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Target spot on a board on the right */}
      <rect x="196" y="38" width="76" height="116" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <circle cx="234" cy="96" r="24" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.2" />
      <circle cx="234" cy="96" r="24" fill="none" stroke="#ef4444" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <circle cx="234" cy="96" r="9" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Dashed sightline from fingertip to exact spot */}
      <line x1="168" y1="96" x2="222" y2="96" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />

      {/* Crisp geometric hand pointing index finger straight right */}
      <g className="vv-box vv-anim-slide-right">
        {/* Cuff */}
        <rect x="28" y="80" width="34" height="40" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
        <circle cx="52" cy="110" r="3" fill="#fbbf24" />
        {/* Palm + extended index finger + curled fingers */}
        <path
          d="M 62 84 L 116 84 L 116 88 L 160 88 A 7 7 0 0 1 160 102 L 122 102 L 122 124 C 122 130 112 132 96 132 L 62 120 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Thumb & curled finger knuckles */}
        <path d="M 96 84 C 102 72 118 72 122 84" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="114" y="102" width="17" height="9" rx="4.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        <rect x="112" y="111" width="16" height="9" rx="4.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        <rect x="108" y="120" width="15" height="8.5" rx="4.2" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  pull: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={165} rx={108} ry={8} />
      <FloorLine x1={30} x2={276} y={162} color="#cbd5e1" />

      {/* Heavy crate on right being dragged leftward */}
      <g className="vv-box vv-anim-wave">
        <rect x="196" y="98" width="64" height="62" rx="6" fill="#d97706" stroke="#1e2f47" strokeWidth="2.5" />
        <line x1="196" y1="116" x2="260" y2="116" stroke="#92400e" strokeWidth="2.2" />
        <line x1="196" y1="142" x2="260" y2="142" stroke="#92400e" strokeWidth="2.2" />
        <line x1="204" y1="98" x2="252" y2="160" stroke="#b45309" strokeWidth="2.2" />
        <circle cx="196" cy="126" r="4.5" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        {/* Taut rope */}
        <line x1="114" y1="108" x2="196" y2="126" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
      </g>

      {/* Person leaning strongly backward pulling the rope */}
      <Limb d="M 88 122 L 114 156" color="#1e3a8a" width={9.5} />
      <Shoe cx={116} cy={159} dir={1} color="#285bcc" />
      <Limb d="M 78 120 L 62 156" color="#1d4ed8" width={9.5} />
      <Shoe cx={60} cy={159} dir={1} color="#285bcc" />

      <path d="M 64 84 L 92 90 L 94 124 L 68 120 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <Limb d="M 88 94 L 116 108" color="#fbd3b4" width={8.5} />
      <HandCircle cx={117} cy={108} r={4.8} />
      <HeadFront cx={72} cy={69} r={13.5} hair="#1e2f47" mood="focus" lookX={2} blush />

      {/* Bold leftward pull arrow */}
      <DirectionArrow x1={186} y1={72} x2={122} y2={72} color="#285bcc" width={4} head={10} className="vv-box vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  push: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={158} cy={165} rx={108} ry={8} />
      <FloorLine x1={30} x2={276} y={162} color="#fed7aa" />

      {/* Person leaning strongly forward shoving the crate rightward */}
      <Limb d="M 88 122 L 60 156" color="#1e3a8a" width={9.5} />
      <Shoe cx={58} cy={159} dir={1} color="#ea580c" />
      <Limb d="M 98 122 L 122 142 L 118 156" color="#1d4ed8" width={9.5} />
      <Shoe cx={120} cy={159} dir={1} color="#ea580c" />

      <path d="M 94 84 L 122 90 L 106 124 L 82 118 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <Limb d="M 116 92 L 154 108" color="#fbd3b4" width={8.5} />
      <Limb d="M 114 100 L 154 118" color="#fbd3b4" width={8.5} />
      <HeadFront cx={114} cy={69} r={13.5} hair="#1e2f47" mood="focus" lookX={2.2} blush />

      {/* Heavy crate sliding rightward */}
      <g className="vv-box vv-anim-wave">
        <rect x="156" y="94" width="68" height="66" rx="6" fill="#d97706" stroke="#1e2f47" strokeWidth="2.5" />
        <line x1="156" y1="114" x2="224" y2="114" stroke="#92400e" strokeWidth="2.2" />
        <line x1="156" y1="140" x2="224" y2="140" stroke="#92400e" strokeWidth="2.2" />
        <line x1="164" y1="94" x2="216" y2="160" stroke="#b45309" strokeWidth="2.2" />
        <HandCircle cx={155} cy={108} r={4.8} />
        <HandCircle cx={155} cy={119} r={4.8} />
      </g>

      {/* Bold rightward push arrow */}
      <DirectionArrow x1={232} y1={126} x2={274} y2={126} color="#ea580c" width={4} head={10} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  shake: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={58} ry={7} />

      {/* Double-sided curved oscillation brackets */}
      <path d="M 88 68 A 42 42 0 0 0 88 126" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 74 76 A 36 36 0 0 0 74 118" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M 216 68 A 42 42 0 0 1 216 126" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 230 76 A 36 36 0 0 1 230 118" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Vigorously vibrating drink shaker / bottle held in hand */}
      <g className="vv-box vv-anim-shiver">
        <g transform="rotate(-12 152 98)">
          {/* Bottle / shaker body */}
          <rect x="128" y="54" width="48" height="86" rx="14" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.6" />
          <path d="M 132 96 Q 152 88 172 98 L 172 128 A 10 10 0 0 1 162 138 L 142 138 A 10 10 0 0 1 132 128 Z" fill="#0284c7" />
          <circle cx="144" cy="112" r="3.5" fill="#bae6fd" />
          <circle cx="158" cy="122" r="4.5" fill="#bae6fd" />
          <circle cx="156" cy="104" r="2.8" fill="#bae6fd" />
          {/* Cap */}
          <rect x="138" y="38" width="28" height="16" rx="5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />

          {/* Gripping hand */}
          <rect x="122" y="84" width="60" height="12" rx="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
          <rect x="124" y="96" width="56" height="12" rx="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
          <rect x="126" y="108" width="52" height="11" rx="5.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.1" />
        </g>
      </g>

      {/* Flying kinetic droplets */}
      <circle cx="98" cy="50" r="3.5" fill="#38bdf8" className="vv-box vv-anim-float" />
      <circle cx="208" cy="48" r="4" fill="#f59e0b" className="vv-box vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  throw: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={92} cy={165} rx={52} ry={7.5} />
      <FloorLine x1={32} x2={272} y={162} color="#cbd5e1" />

      {/* Pitcher winding up and releasing ball */}
      <Limb d="M 80 120 L 66 156" color="#1e3a8a" width={9.5} />
      <Shoe cx={64} cy={159} dir={1} color="#285bcc" />
      <Limb d="M 96 120 L 116 156" color="#1d4ed8" width={9.5} />
      <Shoe cx={118} cy={159} dir={1} color="#285bcc" />

      <Limb d="M 78 86 L 58 98" color="#fbd3b4" width={8.2} />
      <HandCircle cx={56} cy={99} r={4.2} />
      <path d="M 74 78 L 104 80 L 100 122 L 74 120 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Animated throwing arm */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '100px 84px' }}>
        <Limb d="M 100 84 L 134 62" color="#fbd3b4" width={8.5} />
        <HandCircle cx={136} cy={60} r={4.6} />
      </g>
      <HeadFront cx={90} cy={61} r={13.5} hair="#1e2f47" mood="smile" lookX={2.2} />

      {/* Sweeping parabolic arc + flying ball */}
      <path d="M 144 58 Q 202 32 256 76" stroke="#285bcc" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" fill="none" />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="246" cy="70" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 238 61 Q 244 70 238 79 M 254 61 Q 248 70 254 79" stroke="#ef4444" strokeWidth="1.9" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),
}

const GROUP_3_4 = {
  /* ========================================================================
     Group 3: Senses and communication (9 terms)
     ======================================================================== */

  lick: () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={148} cy={170} rx={84} ry={7.5} />

      {/* Happy side profile leaning toward ice cream cone */}
      <HeadSide cx={88} cy={108} scale={1.12} hair="#92400e" mouth="open" eye="happy" shirtColor="#ec4899" />

      {/* Animated pink tongue extending out to lick scoop */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 109 124 Q 132 126 142 114 Q 145 108 137 107 Q 126 110 112 119 Z"
          fill="#fb7185"
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <line x1="118" y1="120" x2="134" y2="113" stroke="#e11d48" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Two-scoop waffle ice cream cone held up */}
      <polygon
        points="154,112 190,112 172,166"
        fill="#d97706"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="160" y1="124" x2="184" y2="124" stroke="#92400e" strokeWidth="1.6" />
      <line x1="164" y1="138" x2="180" y2="138" stroke="#92400e" strokeWidth="1.6" />
      <line x1="164" y1="112" x2="178" y2="148" stroke="#92400e" strokeWidth="1.5" />
      <line x1="180" y1="112" x2="166" y2="148" stroke="#92400e" strokeWidth="1.5" />

      {/* Vanilla + strawberry scoops */}
      <circle cx="172" cy="98" r="19" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="168" cy="74" r="16" fill="#fda4af" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="168" cy="54" r="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.9" />
      <HandCircle cx={186} cy={142} r={6.5} />

      <StarFourPoint cx={216} cy={68} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={228} cy={96} r={6} fill="#fb7185" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  listen: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={88} ry={7.5} />

      {/* Detailed human ear + cupped hand behind it */}
      <path
        d="M 72 60 C 48 64 42 98 56 128 C 62 140 76 144 82 134"
        fill="none"
        stroke="#dfa378"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 72 60 C 48 64 42 98 56 128 C 62 140 76 144 82 134"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Main ear pinna */}
      <path
        d="M 92 66 C 92 44 126 42 132 68 C 136 86 126 106 120 120 C 114 134 96 134 92 118"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 102 72 C 106 58 120 60 120 76 C 120 90 110 98 108 108"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="103" cy="96" r="5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />

      {/* Incoming concentric acoustic waves */}
      <g className="vv-box vv-anim-wave">
        <path d="M 154 78 A 26 26 0 0 1 154 114" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 172 66 A 42 42 0 0 1 172 126" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 190 54 A 58 58 0 0 1 190 138" stroke="#93c5fd" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>

      {/* Chime / audio source on right */}
      <g className="vv-box vv-anim-float">
        <circle cx="236" cy="96" r="24" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
        <MusicNote cx={235} cy={96} color="#285bcc" beamed />
      </g>
    </VocabSvgCanvas>
  ),

  see: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-sight`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* Field-of-vision cone */}
      <polygon points="116,96 258,38 258,154" fill={`url(#${uid}-sight)`} />
      <line x1="118" y1="88" x2="220" y2="56" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="118" y1="104" x2="220" y2="136" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 5" />

      {/* Crisp geometric eye on left */}
      <path d="M 38 72 Q 78 52 116 74" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path
        d="M 34 96 Q 76 58 118 96 Q 76 134 34 96 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="82" cy="96" r="16" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="84" cy="96" r="7.5" fill="#1e2f47" />
      <circle cx="88" cy="91" r="3" fill="#ffffff" />

      {/* Observed object: vibrant butterfly / apple in clear focus on right */}
      <g className="vv-box vv-anim-float">
        <path d="M 232 68 Q 238 56 248 60" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M 236 64 Q 252 54 256 68 Q 244 74 236 64 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
        <path
          d="M 232 72 C 214 66 200 84 206 108 C 210 124 224 130 232 124 C 240 130 254 124 258 108 C 264 84 250 66 232 72 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 215 84 A 14 18 0 0 1 224 76" stroke="#fecaca" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  shout: () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={92} cy={170} rx={58} ry={7.5} />

      {/* Tilted side profile shouting with cupped hand */}
      <g transform="rotate(-10 82 114)">
        <HeadSide cx={82} cy={114} scale={1.12} hair="#1e2f47" mouth="wide" eye="open" shirtColor="#ef4444" />
        {/* Cupped hand amplifying voice */}
        <path
          d="M 102 120 C 114 118 122 128 118 138 C 114 146 102 144 98 136"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </g>

      {/* High-energy jagged sound bursts & shockwave arcs */}
      <g className="vv-box vv-anim-slide-right">
        <polygon points="130,104 176,72 166,92 208,76 172,106" fill="#f97316" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="132,118 184,116 172,128 214,132 166,138" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="134" y1="111" x2="218" y2="104" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      </g>

      <path d="M 224 68 A 48 48 0 0 1 224 142" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" fill="none" className="vv-box vv-anim-pulse-ring" />

      {/* Bold exclamation mark symbol (pure vector shape) */}
      <g className="vv-box vv-anim-shiver">
        <rect x="250" y="64" width="12" height="42" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="256" cy="122" r="6.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      </g>
    </VocabSvgCanvas>
  ),

  sing: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={116} cy={170} rx={78} ry={7.5} />

      {/* Expressive singer in side profile */}
      <HeadSide cx={78} cy={112} scale={1.1} hair="#1e2f47" mouth="sing" eye="happy" shirtColor="#9333ea" />

      {/* Classic silver stage microphone on stand */}
      <line x1="138" y1="126" x2="138" y2="172" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <g transform="rotate(-24 128 118)">
        <rect x="123" y="114" width="10" height="24" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="128" cy="108" rx="9" ry="11" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="120" y1="108" x2="136" y2="108" stroke="#64748b" strokeWidth="1.6" />
      </g>

      {/* Flowing melodic ribbon wave + floating notes */}
      <path
        d="M 142 96 C 174 68 202 122 234 90 C 252 72 268 82 278 76"
        stroke="#ec4899"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />
      <path
        d="M 148 110 C 180 84 206 136 240 104 C 258 88 270 96 280 90"
        stroke="#a855f7"
        strokeWidth="2.4"
        strokeDasharray="5 5"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave-delay"
      />

      <MusicNote cx={176} cy={62} color="#ec4899" beamed className="vv-anim-float" />
      <MusicNote cx={226} cy={54} color="#7c3aed" className="vv-anim-float-delay" />
      <MusicNote cx={256} cy={112} color="#ec4899" beamed className="vv-anim-float" />
      <StarFourPoint cx={198} cy={126} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  smell: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={84} ry={7.5} />

      {/* Side profile gently leaning in with eyes closed to inhale */}
      <HeadSide cx={90} cy={98} scale={1.12} hair="#1e2f47" mouth="smile" eye="closed" shirtColor="#0d9488" />

      {/* Blooming fragrant rose in pot on right */}
      <polygon points="184,138 228,138 220,168 192,168" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="180" y="132" width="52" height="9" rx="4" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="206" y1="98" x2="206" y2="132" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <path d="M 206 118 Q 186 112 190 100 Q 202 104 206 118 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.9" />
      <path d="M 206 114 Q 226 108 222 96 Q 210 100 206 114 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.9" />
      {/* Rose blossom */}
      <path
        d="M 188 80 C 186 100 226 100 224 80 C 224 66 214 62 206 66 C 198 62 188 66 188 80 Z"
        fill="#f43f5e"
        stroke="#1e2f47"
        strokeWidth="2.3"
      />
      <path d="M 196 76 Q 206 86 216 76 Q 206 68 198 76" stroke="#ffe4e6" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Waiving aromatic scent wisps curling toward the nose */}
      <path
        d="M 196 58 C 184 44 162 56 148 48 C 136 42 132 68 126 88"
        stroke="#10b981"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam"
      />
      <path
        d="M 212 56 C 202 38 176 42 162 58 C 148 72 140 88 128 96"
        stroke="#34d399"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam-2"
      />
    </VocabSvgCanvas>
  ),

  speak: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={114} cy={170} rx={72} ry={7.5} />

      {/* Single speaker at wooden podium addressing outward */}
      <HeadSide cx={82} cy={92} scale={1.05} hair="#1e2f47" mouth="open" eye="open" shirtColor="#285bcc" />
      {/* Podium & gooseneck mic */}
      <polygon points="98,132 148,132 140,170 106,170" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="92" y="124" width="62" height="10" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 122 124 Q 124 106 114 104" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="112" cy="104" r="3.6" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Structured speech bubble with animated voice waveform bars */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 154 40 H 256 A 14 14 0 0 1 270 54 V 98 A 14 14 0 0 1 256 112 H 178 L 152 126 L 160 112 H 154 A 14 14 0 0 1 140 98 V 54 A 14 14 0 0 1 154 40 Z"
          fill="#ffffff"
          stroke="#285bcc"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {[
          { x: 164, h: 20, c: '#93c5fd' },
          { x: 180, h: 38, c: '#3b82f6' },
          { x: 196, h: 28, c: '#2563eb' },
          { x: 212, h: 44, c: '#285bcc' },
          { x: 228, h: 30, c: '#3b82f6' },
          { x: 244, h: 18, c: '#93c5fd' },
        ].map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={76 - b.h / 2}
            width="8"
            height={b.h}
            rx="4"
            fill={b.c}
            className="vv-box vv-anim-grow"
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  talk: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Left speaker facing right */}
      <HeadSide cx={68} cy={120} scale={0.96} hair="#1e2f47" mouth="open" eye="open" shirtColor="#285bcc" />
      {/* Right speaker facing left */}
      <HeadSide cx={236} cy={120} scale={0.96} flip hair="#92400e" mouth="smile" eye="open" shirtColor="#f97316" />

      {/* Left blue speech bubble */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 88 28 H 168 A 12 12 0 0 1 180 40 V 72 A 12 12 0 0 1 168 84 H 116 L 96 98 L 100 84 H 88 A 12 12 0 0 1 76 72 V 40 A 12 12 0 0 1 88 28 Z"
          fill="#dbeafe"
          stroke="#285bcc"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="94" y1="48" x2="160" y2="48" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
        <line x1="94" y1="62" x2="142" y2="62" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Right warm coral/amber reply speech bubble */}
      <g className="vv-box vv-anim-float-delay">
        <path
          d="M 138 64 H 216 A 12 12 0 0 1 228 76 V 106 A 12 12 0 0 1 216 118 H 204 L 210 132 L 190 118 H 138 A 12 12 0 0 1 126 106 V 76 A 12 12 0 0 1 138 64 Z"
          fill="#fef3c7"
          stroke="#d97706"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="158" cy="91" r="4.5" fill="#d97706" />
        <circle cx="177" cy="91" r="4.5" fill="#d97706" />
        <circle cx="196" cy="91" r="4.5" fill="#d97706" />
      </g>
    </VocabSvgCanvas>
  ),

  taste: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={112} cy={170} rx={68} ry={7.5} />

      {/* Chef / taster savoring a spoonful */}
      <HeadSide cx={82} cy={112} scale={1.08} hair="#1e2f47" mouth="open" eye="happy" shirtColor="#0d9488" />
      {/* Chef toque hat */}
      <path
        d="M 60 76 C 50 66 58 50 72 54 C 78 42 98 44 102 56 C 114 56 116 72 104 78 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Tasting spoon held up to lips */}
      <g className="vv-box vv-anim-wave">
        <line x1="168" y1="142" x2="124" y2="128" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
        <ellipse cx="118" cy="126" rx="11" ry="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 110 124 Q 118 114 126 124 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
        <HandCircle cx={158} cy={139} r={5.5} />
      </g>

      {/* Three floating flavor sensation medallions: sweet berry, sour lemon, savory herb */}
      <g className="vv-box vv-anim-float">
        <circle cx="192" cy="58" r="21" fill="#ffffff" stroke="#fb7185" strokeWidth="2.4" />
        <path d="M 192 70 C 182 64 181 50 192 50 C 203 50 202 64 192 70 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.9" />
        <path d="M 187 49 L 192 52 L 197 49" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="248" cy="84" r="21" fill="#ffffff" stroke="#eab308" strokeWidth="2.4" />
        <path d="M 235 88 A 14 14 0 0 1 261 80 Z" fill="#fde047" stroke="#1e2f47" strokeWidth="1.9" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="212" cy="126" r="20" fill="#ffffff" stroke="#16a34a" strokeWidth="2.4" />
        <path d="M 212 136 Q 200 126 208 114 Q 222 120 212 136 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.9" />
      </g>
      <StarFourPoint cx={150} cy={82} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Thinking, making, and doing (15 terms)
     ======================================================================== */

  act: () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Warm stage floor & spotlight */}
      <polygon points="152,0 68,166 236,166" fill="#fef3c7" opacity="0.18" />
      <rect x="0" y="154" width="304" height="38" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Crimson velvet theatre curtains left & right */}
      <path d="M 0 0 H 62 Q 54 78 36 154 H 0 Z" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 304 0 H 242 Q 250 78 268 154 H 304 Z" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 0 0 H 304 V 22 Q 228 38 152 20 Q 76 38 0 22 Z" fill="#b91c1c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Comedy & Tragedy theatrical masks floating above stage */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(120 88) rotate(-10)">
          <path
            d="M -26 -28 H 26 V 4 C 26 24 12 34 0 34 C -12 34 -26 24 -26 4 Z"
            fill="#fef9c3"
            stroke="#1e2f47"
            strokeWidth="2.5"
          />
          <path d="M -16 -10 Q -10 -16 -4 -10" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 4 -10 Q 10 -16 16 -10" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M -14 6 Q 0 22 14 6 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
        </g>
      </g>

      <g className="vv-box vv-anim-float-delay">
        <g transform="translate(186 98) rotate(10)">
          <path
            d="M -26 -28 H 26 V 4 C 26 24 12 34 0 34 C -12 34 -26 24 -26 4 Z"
            fill="#dbeafe"
            stroke="#1e2f47"
            strokeWidth="2.5"
          />
          <path d="M -16 -12 Q -10 -6 -4 -12" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 4 -12 Q 10 -6 16 -12" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M -13 16 Q 0 2 13 16" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </g>
      </g>

      <StarFourPoint cx={86} cy={54} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={220} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  add: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      <rect x="24" y="28" width="256" height="136" rx="16" fill="#ffffff" stroke="#bbf7d0" strokeWidth="2.5" />

      {/* Left group: 2 blocks */}
      <rect x="42" y="88" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="42" y="56" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Glowing green PLUS badge */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="96" cy="86" r="16" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="89" y1="86" x2="103" y2="86" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="96" y1="79" x2="96" y2="93" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
      </g>

      {/* Middle group: 3 blocks */}
      <rect x="126" y="96" width="26" height="26" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="126" y="66" width="26" height="26" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="126" y="36" width="26" height="26" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Equals sign */}
      <line x1="170" y1="81" x2="186" y2="81" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="170" y1="91" x2="186" y2="91" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />

      {/* Combined total: 5 blocks on right */}
      <rect x="204" y="96" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="204" y="66" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="236" y="96" width="26" height="26" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="236" y="66" width="26" height="26" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="236" y="36" width="26" height="26" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" className="vv-box vv-anim-bounce" />

      {/* Numeric equation footer (numbers & math operators only) */}
      <text x="152" y="150" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">
        2 + 3 = 5
      </text>
    </VocabSvgCanvas>
  ),

  copy: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={106} ry={8} />

      {/* Original source sheet on left with scan bar */}
      <rect x="44" y="36" width="84" height="114" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="86,56 93,70 108,72 97,82 100,97 86,89 72,97 75,82 64,72 79,70" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="60" y1="114" x2="112" y2="114" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="128" x2="98" y2="128" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      {/* Scanning laser bar */}
      <line x1="48" y1="92" x2="124" y2="92" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" className="vv-box vv-anim-scan" />

      {/* Duplication arrow */}
      <DirectionArrow x1={136} y1={94} x2={168} y2={94} color="#285bcc" width={3.6} head={9} />

      {/* Identical duplicate copy emerging on right */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="182" y="42" width="84" height="114" rx="8" fill="#eff6ff" stroke="#285bcc" strokeWidth="2.4" />
        <polygon points="224,62 231,76 246,78 235,88 238,103 224,95 210,103 213,88 202,78 217,76" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="198" y1="120" x2="250" y2="120" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1="198" y1="134" x2="236" y2="134" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  count: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={110} ry={8} />
      <FloorLine x1={32} x2={272} y={146} color="#cbd5e1" />

      {/* Dotted counting hop arcs between items */}
      <path d="M 68 58 Q 96 36 124 58" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="4 4" fill="none" />
      <path d="M 124 58 Q 152 36 180 58" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="4 4" fill="none" />
      <path d="M 180 58 Q 208 36 236 58" stroke="#16a34a" strokeWidth="2.4" strokeDasharray="4 4" fill="none" />

      {/* Four colorful blocks with numbered badges 1, 2, 3, 4 */}
      {[
        { x: 68, c: '#60a5fa', n: '1' },
        { x: 124, c: '#38bdf8', n: '2' },
        { x: 180, c: '#fbbf24', n: '3' },
        { x: 236, c: '#22c55e', n: '4', active: true },
      ].map((item) => (
        <g key={item.n}>
          <g className={item.active ? 'vv-box vv-anim-bounce' : undefined}>
            <circle cx={item.x} cy="64" r="14" fill={item.active ? '#16a34a' : '#285bcc'} stroke="#1e2f47" strokeWidth="2.1" />
            <text x={item.x} y="69" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
              {item.n}
            </text>
          </g>
          <rect x={item.x - 18} y="96" width="36" height="48" rx="8" fill={item.c} stroke="#1e2f47" strokeWidth="2.3" />
          <circle cx={item.x} cy="120" r="5" fill="#ffffff" opacity="0.7" />
        </g>
      ))}

      {/* Pointing finger sliding beneath counted blocks */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 230 152 L 230 166 C 230 172 246 172 246 166 L 246 158 L 240 158 L 240 150 A 5 5 0 0 0 230 150 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.1"
        />
      </g>
    </VocabSvgCanvas>
  ),

  decide: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />

      {/* Forking path from bottom center: left unchosen (muted), right chosen (vibrant green) */}
      <path d="M 152 176 Q 152 128 84 96" stroke="#cbd5e1" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 152 176 Q 152 128 218 92" stroke="#86efac" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M 152 172 Q 152 128 214 96" stroke="#16a34a" strokeWidth="3.6" strokeDasharray="6 5" strokeLinecap="round" fill="none" />

      {/* Left rejected option card */}
      <g opacity="0.6">
        <rect x="40" y="34" width="76" height="58" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.2" />
        <line x1="66" y1="52" x2="90" y2="74" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1="90" y1="52" x2="66" y2="74" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Right selected option card with glowing star & checkmark */}
      <g className="vv-box vv-anim-bounce">
        <rect x="184" y="26" width="84" height="64" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="2.8" />
        <polygon points="226,38 232,50 245,52 235,61 238,74 226,67 214,74 217,61 207,52 220,50" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <CheckBadge cx={262} cy={30} r={13} />
      </g>

      {/* Person at fork pointing decisively to chosen right option */}
      <path d="M 134 146 L 170 146 L 174 178 L 130 178 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <Limb d="M 166 150 L 194 128" color="#fbd3b4" width={8.4} />
      <HandCircle cx={196} cy={126} r={4.6} />
      <HeadFront cx={152} cy={128} r={14} hair="#1e2f47" mood="smile" lookX={2.5} lookY={-1.5} />
    </VocabSvgCanvas>
  ),

  do: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={144} cy={170} rx={84} ry={8} />

      {/* Action task clipboard */}
      <rect x="68" y="28" width="136" height="140" rx="12" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="78" y="40" width="116" height="118" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="112" y="20" width="48" height="16" rx="5" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Completed task rows 1 & 2 */}
      {[62, 96].map((ry) => (
        <g key={ry}>
          <rect x="92" y={ry - 9} width="18" height="18" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <path d={`M 96 ${ry} L 100 ${ry + 4} L 107 ${ry - 4}`} stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="120" y1={ry} x2="178" y2={ry} stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Active row 3 being checked off right now */}
      <rect x="92" y="121" width="18" height="18" rx="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <path d="M 96 130 L 100 134 L 108 125" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="120" y1="130" x2="172" y2="130" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />

      {/* Energetic hand checking off the task */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '240px 150px' }}>
        <path d="M 108 126 L 178 96 L 184 106 L 112 132 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
        <polygon points="104,129 110,124 113,132" fill="#1e2f47" />
        <HandCircle cx={166} cy={106} r={10} />
      </g>
      <StarFourPoint cx={224} cy={56} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  fix: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall surface with shelf/bracket being firmly fixed/mounted in place */}
      <rect x="34" y="26" width="14" height="140" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Wooden shelf + L-bracket */}
      <rect x="48" y="68" width="152" height="14" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 48 82 H 112 L 108 92 H 58 V 138 H 48 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Top screw already flush; lower screw being fastened tightly by screwdriver */}
      <circle cx="53" cy="96" r="3.5" fill="#1e2f47" />
      <rect x="44" y="119" width="24" height="7" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Screwdriver driving the mounting screw horizontally into bracket */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="72" y1="122.5" x2="146" y2="122.5" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <line x1="72" y1="122.5" x2="146" y2="122.5" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="144" y="112" width="58" height="21" rx="9" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="156" y1="118" x2="190" y2="118" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Rotational tightening arrow around screwdriver shaft */}
      <path d="M 116 106 A 16 16 0 1 1 116 138" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <polygon points="116,101 124,107 114,111" fill="#285bcc" />
      <CheckBadge cx={238} cy={74} r={14} className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  make: () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Craft workbench surface */}
      <rect x="20" y="144" width="264" height="16" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="48" y1="160" x2="48" y2="188" stroke="#85532c" strokeWidth="7" />
      <line x1="256" y1="160" x2="256" y2="188" stroke="#85532c" strokeWidth="7" />

      {/* Raw materials on left: wood planks & glue/paint jar */}
      <rect x="36" y="130" width="46" height="14" rx="3" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />
      <rect x="42" y="118" width="40" height="12" rx="3" fill="#fcd34d" stroke="#1e2f47" strokeWidth="2" />
      <rect x="92" y="116" width="22" height="28" rx="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <line x1="103" y1="98" x2="108" y2="116" stroke="#85532c" strokeWidth="3" strokeLinecap="round" />

      {/* Handcrafted colorful birdhouse being assembled at center-right */}
      <rect x="148" y="92" width="56" height="52" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="176" cy="116" r="10" fill="#1e2f47" />
      <line x1="176" y1="132" x2="188" y2="132" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />

      {/* Roof piece lowering cleanly onto the birdhouse */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="138,88 176,56 214,88"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <HandCircle cx={152} cy={72} r={5.5} />
        <HandCircle cx={200} cy={72} r={5.5} />
      </g>

      <StarFourPoint cx={238} cy={66} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={252} cy={94} r={6.5} fill="#22c55e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'play (action)': () => (
    <VocabSvgCanvas bg="#eef9ff">
      {/* Sunny park lawn */}
      <path d="M 0 148 Q 152 134 304 148 L 304 192 L 0 192 Z" fill="#86efac" stroke="#22c55e" strokeWidth="2" />
      <SunWithRays cx={48} cy={42} r={14} rayLen={6} />

      {/* Left child tossing beach ball */}
      <Limb d="M 80 124 L 72 152" color="#1e3a8a" width={8.5} />
      <Limb d="M 92 124 L 102 152" color="#1d4ed8" width={8.5} />
      <path d="M 74 92 L 98 92 L 96 126 L 76 126 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <Limb d="M 94 96 L 112 76" color="#fbd3b4" width={7.8} />
      <HandCircle cx={114} cy={74} r={4} />
      <HeadFront cx={86} cy={77} r={12} hair="#1e2f47" mood="smile" lookX={2} blush />

      {/* Right child reaching up joyfully */}
      <Limb d="M 212 124 L 202 152" color="#1e3a8a" width={8.5} />
      <Limb d="M 224 124 L 232 152" color="#1d4ed8" width={8.5} />
      <path d="M 206 92 L 230 92 L 228 126 L 208 126 Z" fill="#ec4899" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <Limb d="M 210 96 L 192 76" color="#fbd3b4" width={7.8} />
      <HandCircle cx={190} cy={74} r={4} />
      <HeadFront cx={218} cy={77} r={12} hair="#92400e" mood="smile" lookX={-2} blush />

      {/* Bouncing colorful beach ball arcing between them */}
      <path d="M 118 68 Q 152 38 186 68" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="5 5" fill="none" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="152" cy="54" r="17" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 152 37 A 17 17 0 0 1 169 54 L 152 54 Z" fill="#ef4444" />
        <path d="M 152 71 A 17 17 0 0 1 135 54 L 152 54 Z" fill="#fbbf24" />
        <circle cx="152" cy="54" r="17" fill="none" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="152" cy="54" r="4" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  remember: () => (
    <VocabSvgCanvas bg="#fdf8f6">
      <GroundShadow cx={96} cy={172} rx={64} ry={7.5} />

      {/* Side profile smiling fondly up at recalled memory */}
      <HeadSide cx={82} cy={120} scale={1.05} hair="#1e2f47" mouth="smile" eye="up" shirtColor="#7c3aed" />

      {/* Memory trail bubbles leading to warm nostalgia cloud */}
      <circle cx="116" cy="86" r="4.5" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <circle cx="130" cy="74" r="6.5" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />

      <g className="vv-box vv-anim-float">
        <path
          d="M 154 98 H 246 A 20 20 0 0 0 248 58 A 24 24 0 0 0 204 42 A 22 22 0 0 0 162 52 A 19 19 0 0 0 154 98 Z"
          fill="#fffbeb"
          stroke="#f59e0b"
          strokeWidth="2.6"
        />
        {/* Framed memory snapshot inside cloud (sunny mountain trip) */}
        <rect x="178" y="52" width="52" height="38" rx="4" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="190" cy="63" r="4.5" fill="#fbbf24" />
        <polygon points="180,88 198,68 212,88" fill="#22c55e" />
        <polygon points="200,88 216,72 228,88" fill="#16a34a" />
      </g>

      {/* Classic red reminder ribbon bow on upright finger */}
      <rect x="234" y="132" width="14" height="38" rx="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="233" y1="148" x2="249" y2="148" stroke="#ef4444" strokeWidth="3.5" />
      <path d="M 241 148 C 231 140 231 156 241 148 C 251 140 251 156 241 148 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <StarFourPoint cx={148} cy={40} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  repair: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Mechanical clockwork / appliance casing being mended */}
      <rect x="64" y="56" width="112" height="102" rx="14" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="76" y="68" width="88" height="78" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />

      {/* Healed crack seam + restored gear */}
      <path d="M 88 76 L 98 92 L 90 106 L 102 122" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <GearShape cx={130} cy={110} r={19} teeth={8} fill="#60a5fa" holeR={6.5} />

      {/* Mechanic's open-end steel wrench tightening central bolt */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '130px 110px' }}>
        <path
          d="M 136 96 L 222 46 C 230 42 238 54 228 60 L 144 110 Z"
          fill="#94a3b8"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 118 100 A 15 15 0 1 0 142 120 L 134 114 L 126 106 Z"
          fill="#cbd5e1"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Red toolbox in bottom-right */}
      <rect x="196" y="122" width="64" height="40" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 216 122 V 114 H 240 V 122" stroke="#1e2f47" strokeWidth="2.6" fill="none" />
      <rect x="222" y="136" width="12" height="8" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <StarFourPoint cx={162} cy={42} r={8} fill="#22c55e" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  spell: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={112} ry={8} />

      {/* Picture prompt above: cheerful sun emblem */}
      <SunWithRays cx={152} cy={44} r={15} rayLen={6} />

      {/* Wooden tile rack */}
      <rect x="44" y="146" width="216" height="12" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.3" />

      {/* Tile 1: geometric vector 'S' (zero <text> tags) */}
      <rect x="60" y="88" width="52" height="56" rx="8" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 95 104 C 95 98 77 98 77 106 C 77 115 95 114 95 124 C 95 132 77 132 77 125"
        stroke="#1e2f47"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tile 2: geometric vector 'U' */}
      <rect x="126" y="88" width="52" height="56" rx="8" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 142 101 V 121 A 10 10 0 0 0 162 121 V 101"
        stroke="#1e2f47"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tile 3: geometric vector 'N' sliding into final slot */}
      <rect x="192" y="88" width="52" height="56" rx="8" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
      <g className="vv-box vv-anim-slide-down">
        <rect x="192" y="80" width="52" height="56" rx="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <path
          d="M 208 121 V 95 L 228 121 V 95"
          stroke="#1e2f47"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Connecting letter-order dots underneath */}
      <circle cx="86" cy="170" r="3.5" fill="#285bcc" />
      <circle cx="152" cy="170" r="3.5" fill="#285bcc" />
      <circle cx="218" cy="170" r="3.5" fill="#16a34a" />
      <line x1="86" y1="170" x2="218" y2="170" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  subtract: () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      <rect x="24" y="28" width="256" height="136" rx="16" fill="#ffffff" stroke="#fecaca" strokeWidth="2.5" />

      {/* Starting group of 5 blocks on left: 3 solid + 2 lifting away */}
      <rect x="44" y="96" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="44" y="66" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="76" y="96" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Dashed empty slots where 2 blocks were removed */}
      <rect x="76" y="66" width="26" height="26" rx="6" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="76" y="36" width="26" height="26" rx="6" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />

      {/* Two blocks lifting away */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="112" y="38" width="24" height="24" rx="5" fill="#fca5a5" stroke="#ef4444" strokeWidth="2" />
        <rect x="112" y="66" width="24" height="24" rx="5" fill="#fca5a5" stroke="#ef4444" strokeWidth="2" />
      </g>

      {/* Bold coral MINUS badge */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="158" cy="86" r="16" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="150" y1="86" x2="166" y2="86" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" />
      </g>

      {/* Equals sign */}
      <line x1="186" y1="81" x2="202" y2="81" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="186" y1="91" x2="202" y2="91" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />

      {/* Remaining 3 solid blocks on right */}
      <rect x="218" y="96" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="218" y="66" width="26" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="248" y="96" width="24" height="26" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Numeric equation footer (digits & operators only) */}
      <text x="152" y="150" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">
        5 - 2 = 3
      </text>
    </VocabSvgCanvas>
  ),

  think: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={172} rx={64} ry={7.5} />

      {/* Contemplative person resting chin on hand */}
      <HeadSide cx={82} cy={120} scale={1.06} hair="#1e2f47" mouth="neutral" eye="up" shirtColor="#285bcc" />
      <Limb d="M 88 164 L 106 144" color="#285bcc" width={10} />
      <HandCircle cx={105} cy={140} r={6} />

      {/* Thought bubble trail */}
      <circle cx="116" cy="84" r="4.5" fill="#ffffff" stroke="#285bcc" strokeWidth="2.1" />
      <circle cx="132" cy="70" r="7" fill="#ffffff" stroke="#285bcc" strokeWidth="2.1" />

      {/* Large fluffy thought cloud with turning gears & question mark */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 154 106 H 254 A 22 22 0 0 0 256 62 A 26 26 0 0 0 208 42 A 24 24 0 0 0 162 54 A 21 21 0 0 0 154 106 Z"
          fill="#ffffff"
          stroke="#285bcc"
          strokeWidth="2.6"
        />
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '188px 74px' }}>
          <GearShape cx={188} cy={74} r={14} teeth={8} fill="#60a5fa" holeR={4.8} />
        </g>
        <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '216px 84px' }}>
          <GearShape cx={216} cy={84} r={10} teeth={6} fill="#a855f7" holeR={3.5} />
        </g>
        {/* Pure geometric '?' mark */}
        <path
          d="M 234 62 A 7 6.5 0 1 1 243 71 C 240 73 240 75 240 78"
          stroke="#f59e0b"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="240" cy="85" r="2.2" fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  understand: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={96} cy={172} rx={64} ry={7.5} />

      {/* Bright smiling profile experiencing an Aha! moment */}
      <HeadSide cx={82} cy={124} scale={1.05} hair="#1e2f47" mouth="smile" eye="open" shirtColor="#16a34a" />

      {/* Glowing Aha! lightbulb directly above head */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '82px 52px' }}>
        <line x1="82" y1="20" x2="82" y2="28" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="56" y1="32" x2="62" y2="38" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="108" y1="32" x2="102" y2="38" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="48" y1="54" x2="56" y2="54" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1="54" x2="108" y2="54" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path
        d="M 68 52 A 14 14 0 1 1 96 52 C 96 60 90 64 90 70 H 74 C 74 64 68 60 68 52 Z"
        fill="#fde047"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="75" y="70" width="14" height="6" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Two jigsaw puzzle pieces clicking seamlessly together on right */}
      <g className="vv-box vv-anim-float">
        {/* Left blue puzzle piece with right tab */}
        <path
          d="M 148 68 H 196 V 86 A 9 9 0 1 1 196 104 V 122 H 148 Z"
          fill="#3b82f6"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Right green puzzle piece locked onto the tab */}
        <path
          d="M 196 68 H 246 V 122 H 196 V 104 A 9 9 0 1 0 196 86 Z"
          fill="#22c55e"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <CheckBadge cx={246} cy={66} r={13} />
      </g>
      <StarFourPoint cx={146} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export const LESSON_VECTORS = {
  ...GROUP_0_1_2,
  ...GROUP_3_4,
}

for (const term of actions59Still) LESSON_VECTORS[term]=()=> <Actions59Context term={term}/>
for (const [term,scene] of Object.entries(actions59Motion)) LESSON_VECTORS[term]=(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>

export default LESSON_VECTORS
