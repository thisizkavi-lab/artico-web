import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 38: Money and finance (50 bespoke geometric & animated vectors)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic English recall spoilers inside <text>; zero em dashes.
   ========================================================================== */

const INK = '#1e2f47'

function GoldCoin({ cx, cy, r = 16, symbol = '$', rim = '#d97706', face = '#fbbf24', inner = '#fde68a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 2.2} r={r} fill={rim} stroke={INK} strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r={r} fill={face} stroke={INK} strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke={inner} strokeWidth="1.6" />
      <path
        d={`M ${(cx - r * 0.55).toFixed(1)} ${(cy - r * 0.35).toFixed(1)} A ${(r * 0.65).toFixed(1)} ${(r * 0.65).toFixed(1)} 0 0 1 ${(cx + r * 0.25).toFixed(1)} ${(cy - r * 0.62).toFixed(1)}`}
        stroke="#fef9c3"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      {symbol && (
        <text
          x={cx}
          y={cy + r * 0.34}
          textAnchor="middle"
          fill="#92400e"
          fontSize={Math.round(r * 0.95)}
          fontWeight="800"
        >
          {symbol}
        </text>
      )}
    </g>
  )
}

function CoinStack({ x, yBottom, count = 4, rx = 18, ry = 5.5, step = 6.5, body = '#f59e0b', top = '#fde047' }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const cy = yBottom - i * step
        return (
          <g key={i}>
            <path
              d={`M ${x - rx} ${cy - step * 0.7} L ${x - rx} ${cy} A ${rx} ${ry} 0 0 0 ${x + rx} ${cy} L ${x + rx} ${cy - step * 0.7} Z`}
              fill={body}
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <ellipse
              cx={x}
              cy={cy - step * 0.7}
              rx={rx}
              ry={ry}
              fill={top}
              stroke={INK}
              strokeWidth="2"
            />
          </g>
        )
      })}
    </g>
  )
}

function BanknoteRect({
  x,
  y,
  w = 96,
  h = 52,
  rotate = 0,
  fill = '#dcfce7',
  accent = '#16a34a',
  symbol = '$',
}) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={INK} strokeWidth="2.3" />
      <rect
        x={x + 5}
        y={y + 5}
        width={w - 10}
        height={h - 10}
        rx="4"
        fill="none"
        stroke={accent}
        strokeWidth="1.6"
        strokeDasharray="4 2"
      />
      <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.27} fill={accent} opacity="0.18" />
      <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.25} fill="none" stroke={accent} strokeWidth="1.8" />
      <circle cx={x + 13} cy={y + 13} r="3" fill={accent} opacity="0.55" />
      <circle cx={x + w - 13} cy={y + h - 13} r="3" fill={accent} opacity="0.55" />
      {symbol && (
        <text
          x={cx}
          y={cy + h * 0.13}
          textAnchor="middle"
          fill={accent}
          fontSize={Math.round(h * 0.38)}
          fontWeight="800"
        >
          {symbol}
        </text>
      )}
    </g>
  )
}

function MiniBankIcon({ cx, cy, scale = 1, fill = '#e2e8f0', roof = '#cbd5e1' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <polygon
        points="0,-24 -28,-8 28,-8"
        fill={roof}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="-25" y="-8" width="50" height="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      {[-17, -6, 6, 17].map((px) => (
        <rect key={px} x={px - 3} y="-3" width="6" height="19" fill={fill} stroke={INK} strokeWidth="1.8" />
      ))}
      <rect x="-27" y="16" width="54" height="6" rx="2" fill={roof} stroke={INK} strokeWidth="2" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Cash, cards, and paying
     ======================================================================== */

  // 1. cash: crisp banded stack of paper bills + neat stacks of gold coins ready to pay
  'cash': (uid) => (
    <VocabSvgCanvas bg="#f2fbf6">
      <defs>
        <linearGradient id={`${uid}-bill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bbf7d0" />
          <stop offset="100%" stopColor="#86efac" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={160} rx={104} ry={10} />
      {/* Fanned back bills */}
      <BanknoteRect x={52} y={54} w={132} h={68} rotate={-9} fill="#dcfce7" accent="#15803d" symbol="" />
      <BanknoteRect x={56} y={60} w={132} h={68} rotate={-3} fill="#bbf7d0" accent="#16a34a" symbol="" />
      {/* Front main bill */}
      <g>
        <rect x="60" y="68" width="134" height="70" rx="8" fill={`url(#${uid}-bill)`} stroke={INK} strokeWidth="2.5" />
        <rect x="67" y="75" width="120" height="56" rx="5" fill="none" stroke="#15803d" strokeWidth="1.7" />
        <circle cx="127" cy="103" r="19" fill="#ffffff" opacity="0.65" stroke="#15803d" strokeWidth="2" />
        <text x="127" y="110" textAnchor="middle" fill="#15803d" fontSize="22" fontWeight="800">$</text>
        {/* Crisp white paper currency strap */}
        <rect x="148" y="66" width="22" height="74" rx="2" fill="#fffbeb" stroke={INK} strokeWidth="2.2" />
        <line x1="153" y1="78" x2="165" y2="78" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="153" y1="128" x2="165" y2="128" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Coins beside the banknotes */}
      <CoinStack x={218} yBottom={146} count={5} rx={19} ry={6} step={7} />
      <GoldCoin cx={246} cy={138} r={17} symbol="$" />
      <StarFourPoint cx={56} cy={42} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={66} r={6} fill="#34d399" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  // 2. cash register / till (UK, for a cash register)
  'cash register / till (UK, for a cash register)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={98} ry={9} />
      {/* Top price pole + digital display */}
      <rect x="172" y="34" width="8" height="22" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <rect x="138" y="16" width="76" height="24" rx="6" fill="#0f172a" stroke={INK} strokeWidth="2.3" />
      <text x="176" y="33" textAnchor="middle" fill="#4ade80" fontSize="13.5" fontWeight="800">$24.50</text>

      {/* Receipt tape peeking on left */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 92 56 L 92 32 L 122 32 L 122 56 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <line x1="98" y1="40" x2="116" y2="40" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="98" y1="47" x2="112" y2="47" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Main register upper body */}
      <path
        d="M 74 56 L 230 56 L 242 122 L 62 122 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 80 62 L 224 62 L 233 114 L 71 114 Z"
        fill="#e2e8f0"
      />
      {/* Keypad matrix */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const bx = 88 + col * 24
          const by = 70 + row * 14
          const isEnter = col === 3 && row === 2
          return (
            <rect
              key={`${row}-${col}`}
              x={bx}
              y={by}
              width="18"
              height="10"
              rx="2.5"
              fill={isEnter ? '#22c55e' : '#ffffff'}
              stroke={INK}
              strokeWidth="1.7"
            />
          )
        }),
      )}
      <rect x="192" y="70" width="28" height="38" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="1.9" />

      {/* Open cash till drawer (solidly aligned with register body) */}
      <g>
        <rect x="54" y="122" width="196" height="42" rx="7" fill="#94a3b8" stroke={INK} strokeWidth="2.5" />
        {/* Till interior tray with green bills & gold coins */}
        <rect x="64" y="126" width="176" height="14" rx="3" fill="#334155" />
        <rect x="70" y="128" width="44" height="10" rx="2" fill="#4ade80" stroke={INK} strokeWidth="1.4" />
        <rect x="120" y="128" width="44" height="10" rx="2" fill="#86efac" stroke={INK} strokeWidth="1.4" />
        <circle cx="182" cy="133" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
        <circle cx="196" cy="133" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
        <circle cx="212" cy="133" r="5" fill="#f59e0b" stroke={INK} strokeWidth="1.4" />
        {/* Front metallic handle */}
        <rect x="130" y="148" width="44" height="8" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  // 3. check (payment) / cheque (UK spelling): patterned bank slip + amount box + signature + fountain pen
  'check (payment) / cheque (UK spelling)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-chk`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eff6ff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={158} rx={114} ry={9} />
      {/* Paper check leaf */}
      <rect x="30" y="48" width="236" height="102" rx="8" fill={`url(#${uid}-chk)`} stroke={INK} strokeWidth="2.5" />
      <rect x="36" y="54" width="224" height="90" rx="5" fill="none" stroke="#93c5fd" strokeWidth="1.5" />

      {/* Top left mini bank mark + date bars */}
      <polygon points="52,62 42,70 62,70" fill="#285bcc" />
      <rect x="44" y="70" width="16" height="8" fill="#60a5fa" />
      <line x1="196" y1="68" x2="246" y2="68" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

      {/* Payee line + currency amount box */}
      <line x1="46" y1="94" x2="168" y2="94" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 52 89 Q 72 80 88 90 T 126 88" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="178" y="78" width="70" height="24" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <text x="213" y="95" textAnchor="middle" fill={INK} fontSize="13.5" fontWeight="800">$ 250</text>

      {/* Bottom MICR routing blocks + cursive signature line */}
      <rect x="46" y="130" width="16" height="5" rx="1.5" fill="#64748b" />
      <rect x="68" y="130" width="28" height="5" rx="1.5" fill="#64748b" />
      <rect x="102" y="130" width="20" height="5" rx="1.5" fill="#64748b" />

      <line x1="156" y1="132" x2="246" y2="132" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
      {/* Cursive ink signature */}
      <path
        d="M 164 128 C 170 112, 180 130, 188 118 C 194 110, 200 128, 212 122 C 218 119, 224 126, 232 124"
        fill="none"
        stroke="#1d4ed8"
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      {/* Classic fountain pen angled at signature */}
      <g transform="translate(232, 122) rotate(-38)">
        <polygon points="0,0 12,-5 12,5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="0" y1="0" x2="7" y2="0" stroke={INK} strokeWidth="1.4" />
        <rect x="12" y="-6" width="8" height="12" rx="1" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
        <rect x="20" y="-7" width="66" height="14" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.1" />
        <line x1="34" y1="-3" x2="72" y2="-3" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  // 4. coins: metallic stacks (gold, silver, bronze) + bouncing detailed coin
  'coins': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={162} rx={102} ry={10} />
      {/* Silver stack on left */}
      <CoinStack x={76} yBottom={148} count={4} rx={22} ry={6.5} step={8} body="#94a3b8" top="#e2e8f0" />
      {/* Tall gold stack in back-center */}
      <CoinStack x={136} yBottom={144} count={7} rx={23} ry={7} step={7.5} body="#d97706" top="#fde047" />
      {/* Copper/bronze stack on right */}
      <CoinStack x={228} yBottom={148} count={3} rx={20} ry={6} step={8} body="#c2410c" top="#fdba74" />

      {/* Front-facing silver coin */}
      <GoldCoin cx={104} cy={140} r={20} symbol="1" rim="#64748b" face="#cbd5e1" inner="#f8fafc" />
      {/* Front-facing large gold coin */}
      <GoldCoin cx={182} cy={136} r={25} symbol="5" rim="#b45309" face="#fbbf24" inner="#fef08a" />

      {/* Animated bouncing gold coin above */}
      <g className="vv-box vv-anim-bounce">
        <GoldCoin cx={182} cy={58} r={19} symbol="$" rim="#d97706" face="#facc15" inner="#fef9c3" />
      </g>
      <StarFourPoint cx={108} cy={56} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={78} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  // 5. credit card: deep indigo-gold EMV chip card + deferred billing cycle clock badge (+30)
  'credit card': (uid) => (
    <VocabSvgCanvas bg="#f4f6fc">
      <defs>
        <linearGradient id={`${uid}-cc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="55%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={136} cy={160} rx={98} ry={9} />
      {/* Main dark sapphire credit card */}
      <rect x="34" y="42" width="184" height="112" rx="14" fill={`url(#${uid}-cc)`} stroke={INK} strokeWidth="2.5" />
      {/* Subtle diagonal specular sheen */}
      <polygon points="62,42 114,42 74,154 34,154 34,108" fill="#ffffff" opacity="0.07" />

      {/* Golden EMV chip */}
      <rect x="52" y="72" width="30" height="22" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
      <line x1="62" y1="72" x2="62" y2="94" stroke="#b45309" strokeWidth="1.4" />
      <line x1="72" y1="72" x2="72" y2="94" stroke="#b45309" strokeWidth="1.4" />
      <line x1="52" y1="83" x2="82" y2="83" stroke="#b45309" strokeWidth="1.4" />

      {/* Contactless wave arcs */}
      <path d="M 94 79 A 8 8 0 0 1 94 87" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      <path d="M 99 75 A 13 13 0 0 1 99 91" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      <path d="M 104 71 A 18 18 0 0 1 104 95" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />

      {/* Embossed 4x4 groups */}
      {[52, 88, 124, 160].map((gx) => (
        <rect key={gx} x={gx} y="108" width="26" height="6" rx="3" fill="#e0e7ff" opacity="0.85" />
      ))}
      <rect x="52" y="128" width="58" height="6" rx="3" fill="#94a3b8" opacity="0.7" />

      {/* Overlapping dual-circle card network emblem */}
      <circle cx="180" cy="132" r="11" fill="#ef4444" opacity="0.92" />
      <circle cx="194" cy="132" r="11" fill="#f59e0b" opacity="0.88" />

      {/* Buy-now / pay-later credit cycle badge on right */}
      <circle cx="250" cy="78" r="28" fill="#ffffff" stroke="#6366f1" strokeWidth="2.4" />
      <path d="M 250 56 A 22 22 0 1 1 231 67" stroke="#6366f1" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="229,60 237,65 228,70" fill="#6366f1" />
      <text x="250" y="84" textAnchor="middle" fill="#312e81" fontSize="14" fontWeight="800">+30</text>
      <StarFourPoint cx={194} cy={60} r={6.5} fill="#fde68a" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  // 6. currency: world globe surrounded by 4 floating international currency medallions ($, €, £, ¥)
  'currency': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={76} ry={8} />
      {/* Dashed orbital ring */}
      <ellipse
        cx="152"
        cy="96"
        rx="106"
        ry="56"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      {/* Central globe */}
      <circle cx="152" cy="96" r="42" fill="#dbeafe" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="152" cy="96" rx="20" ry="42" fill="none" stroke="#3b82f6" strokeWidth="2" />
      <line x1="110" y1="96" x2="194" y2="96" stroke="#3b82f6" strokeWidth="2" />
      <path d="M 117 74 Q 152 84 187 74" fill="none" stroke="#3b82f6" strokeWidth="1.8" />
      <path d="M 117 118 Q 152 108 187 118" fill="none" stroke="#3b82f6" strokeWidth="1.8" />

      {/* Four international currency medallions */}
      <g className="vv-box vv-anim-float">
        <circle cx="56" cy="64" r="21" fill="#dcfce7" stroke={INK} strokeWidth="2.3" />
        <text x="56" y="72" textAnchor="middle" fill="#15803d" fontSize="22" fontWeight="800">$</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="248" cy="64" r="21" fill="#dbeafe" stroke={INK} strokeWidth="2.3" />
        <text x="248" y="72" textAnchor="middle" fill="#1d4ed8" fontSize="21" fontWeight="800">€</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="62" cy="132" r="21" fill="#ede9fe" stroke={INK} strokeWidth="2.3" />
        <text x="62" y="140" textAnchor="middle" fill="#6d28d9" fontSize="21" fontWeight="800">£</text>
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="242" cy="132" r="21" fill="#fef3c7" stroke={INK} strokeWidth="2.3" />
        <text x="242" y="140" textAnchor="middle" fill="#b45309" fontSize="21" fontWeight="800">¥</text>
      </g>
    </VocabSvgCanvas>
  ),

  // 7. debit card: emerald-teal bank card directly deducting instantly from personal bank balance
  'debit card': (uid) => (
    <VocabSvgCanvas bg="#f0fdfa">
      <defs>
        <linearGradient id={`${uid}-dc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={108} ry={9} />

      {/* Left: Debit card */}
      <rect x="24" y="50" width="144" height="92" rx="12" fill={`url(#${uid}-dc)`} stroke={INK} strokeWidth="2.5" />
      <rect x="24" y="64" width="144" height="16" fill="#1e293b" />
      <rect x="38" y="90" width="24" height="18" rx="3.5" fill="#fde047" stroke="#a16207" strokeWidth="1.6" />
      <rect x="38" y="118" width="76" height="6" rx="3" fill="#ccfbf1" />
      <circle cx="144" cy="120" r="10" fill="#fef08a" stroke={INK} strokeWidth="1.7" />
      <path d="M 140 120 L 143 123 L 149 117" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Direct instant link from personal bank account box on right */}
      <line x1="170" y1="96" x2="206" y2="96" stroke="#0d9488" strokeWidth="3" strokeDasharray="5 4" />
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={204} y1={96} x2={174} y2={96} color="#0d9488" width={3.4} head={8} />
      </g>

      {/* Right: Personal bank account vault/balance with direct instant deduction */}
      <rect x="208" y="42" width="74" height="108" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <MiniBankIcon cx={245} cy={70} scale={0.78} fill="#ccfbf1" roof="#99f6e4" />
      <rect x="218" y="98" width="54" height="20" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
      <text x="245" y="113" textAnchor="middle" fill="#15803d" fontSize="12" fontWeight="800">$840</text>
      <rect x="218" y="123" width="54" height="18" rx="5" fill="#fee2e2" />
      <text x="245" y="136" textAnchor="middle" fill="#dc2626" fontSize="11.5" fontWeight="800">-$40</text>
    </VocabSvgCanvas>
  ),

  // 8. money: classic tied canvas treasure sack ($) flanked by banknotes, gold coins, and sparkles
  'money': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={164} rx={96} ry={10} />
      {/* Back fanned banknotes */}
      <BanknoteRect x={50} y={88} w={88} h={46} rotate={-18} fill="#bbf7d0" accent="#15803d" symbol="$" />
      <BanknoteRect x={166} y={88} w={88} h={46} rotate={18} fill="#bbf7d0" accent="#15803d" symbol="$" />

      {/* Tied canvas money sack */}
      <path
        d="M 134 52 L 120 30 Q 136 36 152 28 Q 168 36 184 30 L 170 52 Z"
        fill="#eab308"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 132 54 C 100 72, 92 126, 108 150 C 118 162, 186 162, 196 150 C 212 126, 204 72, 172 54 Z"
        fill="#fde047"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Specular highlight on sack */}
      <path
        d="M 122 74 C 110 92, 108 118, 116 136"
        stroke="#fef9c3"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Red/cord tie around neck */}
      <rect x="130" y="50" width="44" height="8" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.1" />
      <text x="152" y="122" textAnchor="middle" fill="#854d0e" fontSize="42" fontWeight="800">$</text>

      {/* Foreground coins */}
      <CoinStack x={90} yBottom={156} count={4} rx={17} ry={5.5} step={6.5} />
      <GoldCoin cx={214} cy={144} r={18} symbol="$" />
      <StarFourPoint cx={82} cy={46} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={48} r={7.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  // 9. notes: three crisp multi-denomination paper banknotes (10, 20, 50) with zero coins
  'notes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={108} ry={9} />
      {/* Bottom purple-rose 50 banknote */}
      <BanknoteRect x={44} y={36} w={156} h={76} rotate={-8} fill="#fce7f3" accent="#be185d" symbol="50" />
      {/* Middle blue 20 banknote */}
      <BanknoteRect x={74} y={58} w={156} h={76} rotate={2} fill="#dbeafe" accent="#1d4ed8" symbol="20" />
      {/* Top emerald 10 banknote */}
      <g className="vv-box vv-anim-float">
        <rect x="100" y="80" width="160" height="78" rx="8" fill="#dcfce7" stroke={INK} strokeWidth="2.5" />
        <rect x="107" y="87" width="146" height="64" rx="5" fill="none" stroke="#15803d" strokeWidth="1.7" strokeDasharray="5 3" />
        {/* Holographic security strip */}
        <rect x="224" y="81" width="10" height="76" fill="#86efac" opacity="0.7" />
        {/* Center guilloche medallion */}
        <circle cx="176" cy="119" r="21" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
        <text x="176" y="127" textAnchor="middle" fill="#14532d" fontSize="22" fontWeight="800">10</text>
        <text x="120" y="104" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="800">10</text>
        <text x="244" y="144" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="800">10</text>
      </g>
    </VocabSvgCanvas>
  ),

  // 10. PIN: secure numeric keypad + masked 4-star screen (* * * *) + finger pressing key
  'PIN': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={172} rx={78} ry={8} />
      {/* Keypad terminal body */}
      <rect x="78" y="16" width="136" height="156" rx="16" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
      <rect x="88" y="26" width="116" height="34" rx="8" fill="#0f172a" stroke={INK} strokeWidth="2.2" />

      {/* Padlock icon on left of screen */}
      <path d="M 100 42 L 100 37 A 5 5 0 0 1 110 37 L 110 42" stroke="#38bdf8" strokeWidth="2" fill="none" />
      <rect x="98" y="42" width="14" height="10" rx="2" fill="#38bdf8" />

      {/* 4 secret code slots: 3 asterisks + 1 active cursor */}
      {[124, 144, 164].map((sx) => (
        <text key={sx} x={sx} y="50" textAnchor="middle" fill="#4ade80" fontSize="20" fontWeight="800">*</text>
      ))}
      <rect x="178" y="49" width="14" height="3" rx="1.5" fill="#fbbf24" />

      {/* 3x4 tactile number grid */}
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 3
        const row = Math.floor(i / 3)
        const kx = 94 + col * 36
        const ky = 70 + row * 23
        const active = i === 4
        return (
          <g key={i}>
            <rect
              x={kx}
              y={ky}
              width="30"
              height="18"
              rx="4.5"
              fill={active ? '#3b82f6' : i === 11 ? '#22c55e' : '#ffffff'}
              stroke={INK}
              strokeWidth="1.9"
            />
            {i < 9 && (
              <text
                x={kx + 15}
                y={ky + 13}
                textAnchor="middle"
                fill={active ? '#ffffff' : INK}
                fontSize="10.5"
                fontWeight="800"
              >
                {i + 1}
              </text>
            )}
          </g>
        )
      })}

      {/* Pulse ring + connected pointing hand & sleeve pressing center button '5' */}
      <circle cx="145" cy="102" r="14" fill="none" stroke="#2563eb" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <g>
        <path
          d="M 141 103 A 7 7 0 0 1 153 98 L 174 128 C 182 126 190 130 196 140 L 204 152 L 176 172 L 154 146 C 148 139 149 131 154 127 Z"
          fill="#fbd3b4"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="174,166 208,144 234,182 192,192"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  // 11. purse: classic rounded berry-rose leather clasp purse with brass kiss-lock balls & peeking coin
  'purse': (uid) => (
    <VocabSvgCanvas bg="#fdf2f8">
      <defs>
        <linearGradient id={`${uid}-prs`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#db2777" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={78} ry={9} />

      {/* Arched metal frame + gold coin peeking inside */}
      <GoldCoin cx={166} cy={62} r={14} symbol="$" />
      <path
        d="M 96 76 C 98 50, 206 50, 208 76"
        fill="none"
        stroke="#d97706"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 96 76 C 98 50, 206 50, 208 76"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Twin kiss-lock brass balls */}
      <circle cx="144" cy="48" r="8" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
      <circle cx="160" cy="48" r="8" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />

      {/* Pleated rounded pouch body */}
      <path
        d="M 92 76 C 68 98, 70 146, 102 156 C 126 164, 178 164, 202 156 C 234 146, 236 98, 212 76 Z"
        fill={`url(#${uid}-prs)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Decorative stitching curve + leather pleats */}
      <path
        d="M 96 86 C 80 106, 84 140, 108 148 C 130 154, 174 154, 196 148 C 220 140, 224 106, 208 86"
        fill="none"
        stroke="#fbcfe8"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />
      <path d="M 128 80 Q 122 104 126 124" stroke="#9d174d" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      <path d="M 176 80 Q 182 104 178 124" stroke="#9d174d" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    </VocabSvgCanvas>
  ),

  // 12. receipt: printed thermal receipt slip gliding from slot with itemized prices, total, and barcode
  'receipt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={64} ry={7} />
      {/* Top printer dispenser bezel */}
      <rect x="82" y="18" width="140" height="20" rx="6" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <rect x="96" y="28" width="112" height="6" rx="2" fill="#0f172a" />

      {/* Zigzag paper receipt emerging downward */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 102 31 L 202 31 L 202 162 L 192 155 L 182 162 L 172 155 L 162 162 L 152 155 L 142 162 L 132 155 L 122 162 L 112 155 L 102 162 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Store check circle */}
        <circle cx="152" cy="50" r="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <path d="M 148 50 L 151 53 L 157 47" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Itemized lines */}
        {[69, 82, 95].map((ly, idx) => (
          <g key={ly}>
            <line x1="114" y1={ly} x2={156 - idx * 8} y2={ly} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="174" y1={ly} x2="190" y2={ly} stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ))}

        <line x1="112" y1="108" x2="192" y2="108" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="122" y="124" fill={INK} fontSize="13" fontWeight="800">$</text>
        <text x="190" y="124" textAnchor="end" fill="#285bcc" fontSize="13.5" fontWeight="800">18.50</text>

        {/* Barcode stripes */}
        {[116, 121, 124, 130, 134, 140, 143, 149, 155, 159, 165, 171, 175, 181, 186].map((bx, i) => (
          <line
            key={bx}
            x1={bx}
            y1="134"
            x2={bx}
            y2="147"
            stroke={INK}
            strokeWidth={i % 3 === 0 ? '2.4' : '1.3'}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  // 13. tip: warm cafe table with steaming espresso cup + highlighted gratuity bill & gold coin left beside saucer
  'tip': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Tabletop horizon */}
      <rect x="0" y="126" width="304" height="66" fill="#f5ead6" />
      <line x1="0" y1="126" x2="304" y2="126" stroke="#d6c2a1" strokeWidth="2.2" />
      <GroundShadow cx={104} cy={144} rx={52} ry={8} />
      <GroundShadow cx={208} cy={146} rx={48} ry={8} />

      {/* Rising coffee steam */}
      <path d="M 92 66 Q 86 54 94 44" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 110 62 Q 116 50 108 40" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />

      {/* Coffee cup & saucer on left */}
      <ellipse cx="102" cy="138" rx="46" ry="9" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <path d="M 130 92 C 146 92, 146 116, 128 118" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 130 92 C 146 92, 146 116, 128 118" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M 72 82 L 132 82 L 126 126 C 124 136, 80 136, 78 126 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="102" cy="82" rx="30" ry="6" fill="#78350f" stroke={INK} strokeWidth="2.2" />

      {/* Highlighted gratuity banknote + gold coin on right with focal arrow */}
      <circle cx="208" cy="132" r="42" fill="#fde68a" opacity="0.45" />
      <BanknoteRect x={166} y={114} w={82} h={40} rotate={-8} fill="#bbf7d0" accent="#15803d" symbol="$" />
      <GoldCoin cx={226} cy={142} r={16} symbol="+" />

      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={208} y1={52} x2={208} y2={94} color="#ea580c" width={3.6} head={9} />
      </g>
      <StarFourPoint cx={246} cy={92} r={7.5} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  // 14. wallet: stitched saddle-brown bifold leather billfold with banknotes peeking at top & snap clasp
  'wallet': (uid) => (
    <VocabSvgCanvas bg="#f8f5f0">
      <defs>
        <linearGradient id={`${uid}-wlt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c28552" />
          <stop offset="100%" stopColor="#854d27" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={94} ry={9} />

      {/* Green banknotes tucked inside top pocket */}
      <BanknoteRect x={76} y={32} w={132} h={56} rotate={-5} fill="#86efac" accent="#15803d" symbol="$" />
      <BanknoteRect x={92} y={38} w={132} h={56} rotate={3} fill="#bbf7d0" accent="#16a34a" symbol="$" />

      {/* Back leather flap */}
      <rect x="62" y="56" width="174" height="98" rx="12" fill="#6c3b1c" stroke={INK} strokeWidth="2.5" />

      {/* Front stitched leather body */}
      <rect x="62" y="66" width="178" height="92" rx="12" fill={`url(#${uid}-wlt)`} stroke={INK} strokeWidth="2.5" />
      <rect
        x="70"
        y="74"
        width="162"
        height="76"
        rx="8"
        fill="none"
        stroke="#f5d0a9"
        strokeWidth="1.7"
        strokeDasharray="5 4"
      />

      {/* Left card slot edges peeking */}
      <rect x="78" y="84" width="58" height="10" rx="3" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />
      <rect x="78" y="98" width="58" height="10" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
      <line x1="74" y1="108" x2="140" y2="108" stroke={INK} strokeWidth="2" />

      {/* Snap tab strap + brass button */}
      <path
        d="M 240 96 L 194 96 A 14 14 0 0 0 194 124 L 240 124 Z"
        fill="#9a5b30"
        stroke={INK}
        strokeWidth="2.4"
      />
      <circle cx="198" cy="110" r="6" fill="#fbbf24" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Banking and accounts
     ======================================================================== */

  // 15. ATM / cash machine: wall kiosk with cyan screen, card slot, keypad & dispensing banknotes
  'ATM / cash machine': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={176} rx={86} ry={7} />
      {/* Outer recessed wall frame */}
      <rect x="64" y="14" width="176" height="162" rx="14" fill="#64748b" stroke={INK} strokeWidth="2.6" />
      <rect x="74" y="22" width="156" height="146" rx="10" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />

      {/* Blue top header bar */}
      <rect x="74" y="22" width="156" height="22" rx="10" fill="#285bcc" />
      <rect x="74" y="34" width="156" height="10" fill="#285bcc" />
      <circle cx="152" cy="33" r="6" fill="#fde047" />

      {/* Glowing ATM screen + side function buttons */}
      <rect x="92" y="52" width="84" height="50" rx="6" fill="#0ea5e9" stroke={INK} strokeWidth="2.2" />
      <rect x="98" y="58" width="72" height="38" rx="3" fill="#e0f2fe" />
      <text x="134" y="83" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="800">$ $</text>
      {[62, 76, 90].map((by) => (
        <g key={by}>
          <rect x="81" y={by} width="7" height="5" rx="1.5" fill="#475569" />
          <rect x="180" y={by} width="7" height="5" rx="1.5" fill="#475569" />
        </g>
      ))}

      {/* Card slot on right with inserted card */}
      <rect x="194" y="56" width="26" height="8" rx="3" fill="#0f172a" stroke="#22c55e" strokeWidth="1.8" />
      <rect x="198" y="60" width="18" height="20" rx="2.5" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />

      {/* Cash dispenser slot + animated green bills sliding out */}
      <rect x="92" y="114" width="96" height="12" rx="4" fill="#0f172a" stroke={INK} strokeWidth="2" />
      <g className="vv-box vv-anim-slide-down">
        <rect x="108" y="120" width="64" height="36" rx="4" fill="#4ade80" stroke={INK} strokeWidth="2.2" />
        <circle cx="140" cy="138" r="9" fill="#dcfce7" stroke="#15803d" strokeWidth="1.6" />
        <text x="140" y="142" textAnchor="middle" fill="#15803d" fontSize="11" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  // 16. balance: healthy positive account total card (+$1,250 above 0 line) paired with level equilibrium meter
  'balance': () => (
    <VocabSvgCanvas bg="#f2fbf6">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Account card */}
      <rect x="44" y="24" width="216" height="138" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="44" y="24" width="216" height="28" rx="16" fill="#285bcc" />
      <rect x="44" y="38" width="216" height="14" fill="#285bcc" />

      {/* Ledger inflows & outflows on left */}
      <rect x="62" y="64" width="84" height="18" rx="5" fill="#dcfce7" />
      <text x="72" y="77" fill="#15803d" fontSize="11.5" fontWeight="800">+ 1,500</text>
      <rect x="62" y="88" width="84" height="18" rx="5" fill="#fee2e2" />
      <text x="72" y="101" fill="#dc2626" fontSize="11.5" fontWeight="800">- 250</text>

      <line x1="62" y1="114" x2="146" y2="114" stroke="#94a3b8" strokeWidth="2" />

      {/* Highlighted resulting account balance box */}
      <rect x="58" y="122" width="96" height="28" rx="8" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.4" />
      <text x="106" y="141" textAnchor="middle" fill="#14532d" fontSize="14.5" fontWeight="800">= $1,250</text>

      {/* Right visual positive gauge well above 0 baseline */}
      <line x1="172" y1="138" x2="242" y2="138" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
      <text x="166" y="142" textAnchor="end" fill="#64748b" fontSize="10" fontWeight="700">0</text>
      <rect x="184" y="72" width="22" height="66" rx="5" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <rect x="214" y="84" width="22" height="54" rx="5" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <GoldCoin cx={207} cy={58} r={11} symbol="$" />
    </VocabSvgCanvas>
  ),

  // 17. bank: classical marble bank building with triangular pediment, $ tympanum, columns, and stone steps
  'bank': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={9} />
      {/* Soft clouds */}
      <path d="M 42 50 A 12 12 0 0 1 64 46 A 14 14 0 0 1 88 52 Z" fill="#ffffff" opacity="0.85" />
      <path d="M 224 44 A 10 10 0 0 1 242 42 A 12 12 0 0 1 262 48 Z" fill="#ffffff" opacity="0.85" />

      {/* Back recessed dark wall + bronze doors */}
      <rect x="78" y="74" width="148" height="72" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <rect x="134" y="98" width="36" height="48" rx="3" fill="#b45309" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="98" x2="152" y2="146" stroke={INK} strokeWidth="2" />

      {/* Four fluted marble columns */}
      {[88, 124, 180, 216].map((cx) => (
        <g key={cx}>
          <rect x={cx - 9} y="74" width="18" height="6" rx="2" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
          <rect x={cx - 7} y="80" width="14" height="60" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
          <line x1={cx} y1="84" x2={cx} y2="136" stroke="#cbd5e1" strokeWidth="1.6" />
          <rect x={cx - 9} y="140" width="18" height="6" rx="2" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
        </g>
      ))}

      {/* Entablature + triangular pediment with $ emblem */}
      <rect x="68" y="64" width="168" height="10" rx="2" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <polygon
        points="152,20 62,64 242,64"
        fill="#f1f5f9"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon points="152,28 82,60 222,60" fill="#dbeafe" />
      <circle cx="152" cy="47" r="12" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <text x="152" y="52" textAnchor="middle" fill="#78350f" fontSize="14" fontWeight="800">$</text>

      {/* Two-tier wide stone steps */}
      <rect x="64" y="146" width="176" height="9" rx="2" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <rect x="52" y="155" width="200" height="10" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
    </VocabSvgCanvas>
  ),

  // 18. bank account: personal account profile card with user avatar, masked account number, shield & funds
  'bank account': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      <rect x="38" y="28" width="228" height="132" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="38" y="28" width="228" height="32" rx="16" fill="#1e3a8a" />
      <rect x="38" y="44" width="228" height="16" fill="#1e3a8a" />

      {/* Mini bank icon in header + masked digits */}
      <polygon points="62,35 52,43 72,43" fill="#93c5fd" />
      <rect x="54" y="43" width="16" height="9" fill="#dbeafe" />
      <text x="248" y="49" textAnchor="end" fill="#e0e7ff" fontSize="12" fontWeight="700">**** 4821</text>

      {/* Personal owner avatar circle */}
      <circle cx="84" cy="106" r="26" fill="#dbeafe" stroke={INK} strokeWidth="2.3" />
      <circle cx="84" cy="98" r="9" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <path d="M 67 123 A 18 15 0 0 1 101 123" fill="#3b82f6" stroke={INK} strokeWidth="2" />

      {/* Account details & funds bars */}
      <rect x="124" y="76" width="122" height="32" rx="8" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
      <GoldCoin cx={142} cy={92} r={10} symbol="$" />
      <text x="234" y="97" textAnchor="end" fill="#15803d" fontSize="15" fontWeight="800">$ 3,400</text>

      <rect x="124" y="118" width="84" height="10" rx="5" fill="#cbd5e1" />
      <rect x="124" y="134" width="58" height="8" rx="4" fill="#e2e8f0" />

      {/* Verified green security shield */}
      <path
        d="M 234 114 L 248 120 L 248 132 C 248 142, 234 148, 234 148 C 234 148, 220 142, 220 132 L 220 120 Z"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M 229 131 L 233 135 L 240 127" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  // 19. bank statement: official A4 monthly transaction ledger listing chronological + and - entries
  'bank statement': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={72} ry={7} />
      {/* Back page sheet */}
      <rect x="94" y="16" width="128" height="154" rx="8" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      {/* Front statement page */}
      <rect x="84" y="20" width="132" height="154" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Header with mini bank emblem & month grid */}
      <MiniBankIcon cx={108} cy={42} scale={0.52} fill="#dbeafe" roof="#93c5fd" />
      <rect x="132" y="34" width="52" height="7" rx="3.5" fill="#285bcc" />
      <rect x="132" y="45" width="36" height="6" rx="3" fill="#94a3b8" />
      <line x1="96" y1="62" x2="204" y2="62" stroke="#cbd5e1" strokeWidth="2" />

      {/* Chronological transaction rows */}
      {[
        [76, true, '+850'],
        [94, false, '-120'],
        [112, false, '-45'],
        [130, true, '+300'],
      ].map(([ry, isPlus, amt]) => (
        <g key={ry}>
          <circle cx="102" cy={ry} r="4" fill={isPlus ? '#22c55e' : '#ef4444'} />
          <line x1="112" y1={ry} x2="156" y2={ry} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
          <text
            x="202"
            y={ry + 4}
            textAnchor="end"
            fill={isPlus ? '#15803d' : '#dc2626'}
            fontSize="10.5"
            fontWeight="800"
          >
            {amt}
          </text>
        </g>
      ))}

      <line x1="96" y1="145" x2="204" y2="145" stroke={INK} strokeWidth="1.8" />
      <rect x="96" y="151" width="108" height="14" rx="4" fill="#eff6ff" />
      <text x="200" y="162" textAnchor="end" fill="#1d4ed8" fontSize="11" fontWeight="800">$ 985</text>
    </VocabSvgCanvas>
  ),

  // 20. deposit: putting money INTO a bank vault/slot (relational pair with withdrawal: green inward arrow +)
  'deposit': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={188} cy={166} rx={78} ry={9} />

      {/* Bank vault / deposit safe on right */}
      <rect x="134" y="34" width="132" height="126" rx="14" fill="#cbd5e1" stroke={INK} strokeWidth="2.6" />
      <rect x="144" y="44" width="112" height="106" rx="9" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
      {/* Vertical deposit slot on left side of vault */}
      <rect x="150" y="66" width="10" height="62" rx="4" fill="#0f172a" stroke="#16a34a" strokeWidth="2" />
      {/* Safe dial wheel */}
      <circle cx="212" cy="97" r="24" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <circle cx="212" cy="97" r="8" fill="#16a34a" stroke={INK} strokeWidth="2" />
      {[0, 60, 120].map((deg) => (
        <line
          key={deg}
          x1="212"
          y1="78"
          x2="212"
          y2="116"
          stroke={INK}
          strokeWidth="2"
          transform={`rotate(${deg} 212 97)`}
        />
      ))}

      {/* Banknote & coin sliding INWARD into the slot */}
      <g className="vv-box vv-anim-slide-right">
        <BanknoteRect x={42} y={72} w={92} h={48} rotate={0} fill="#86efac" accent="#15803d" symbol="$" />
        <GoldCoin cx={54} cy={68} r={14} symbol="+" />
      </g>
      <DirectionArrow x1={34} y1={138} x2={140} y2={138} color="#16a34a" width={4} head={10} />
    </VocabSvgCanvas>
  ),

  // 21. mobile banking: vertical smartphone displaying banking app + wireless signal pulse
  'mobile banking': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={176} rx={56} ry={7} />

      {/* Wireless signal arcs at top right */}
      <circle cx="212" cy="36" r="14" fill="none" stroke="#3b82f6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 204 42 A 10 10 0 0 1 218 28" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M 208 46 A 16 16 0 0 1 224 30" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" fill="none" />

      {/* Smartphone chassis */}
      <rect x="98" y="16" width="108" height="158" rx="18" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="105" y="26" width="94" height="136" rx="12" fill="#f8fafc" />
      {/* Speaker pill */}
      <rect x="138" y="20" width="28" height="4" rx="2" fill="#64748b" />

      {/* App UI: mini bank header + card balance + action buttons */}
      <rect x="113" y="36" width="78" height="44" rx="8" fill="#285bcc" />
      <MiniBankIcon cx={130} cy={58} scale={0.42} fill="#dbeafe" roof="#93c5fd" />
      <text x="183" y="64" textAnchor="end" fill="#ffffff" fontSize="13.5" fontWeight="800">$920</text>

      {/* Two quick transfer/save round buttons */}
      <circle cx="132" cy="100" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
      <DirectionArrow x1={128} y1={104} x2={136} y2={96} color="#16a34a" width={2.2} head={5} />
      <circle cx="172" cy="100" r="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <text x="172" y="105" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="800">$</text>

      {/* Mini sparkline bars at bottom of app */}
      {[120, 136, 152, 168, 182].map((bx, i) => (
        <rect
          key={bx}
          x={bx}
          y={144 - (i + 2) * 5}
          width="8"
          height={(i + 2) * 5}
          rx="2"
          fill={i === 4 ? '#285bcc' : '#93c5fd'}
        />
      ))}
    </VocabSvgCanvas>
  ),

  // 22. online banking: widescreen laptop with HTTPS padlock browser & multi-panel web banking dashboard
  'online banking': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />

      {/* Laptop lid & screen */}
      <rect x="56" y="24" width="192" height="118" rx="10" fill="#334155" stroke={INK} strokeWidth="2.5" />
      <rect x="64" y="32" width="176" height="102" rx="5" fill="#ffffff" />

      {/* Browser top address bar with green padlock */}
      <rect x="64" y="32" width="176" height="18" rx="5" fill="#e2e8f0" />
      <circle cx="74" cy="41" r="3" fill="#ef4444" />
      <circle cx="83" cy="41" r="3" fill="#fbbf24" />
      <circle cx="92" cy="41" r="3" fill="#22c55e" />
      <rect x="104" y="35" width="124" height="12" rx="6" fill="#ffffff" />
      <rect x="110" y="39" width="7" height="6" rx="1.5" fill="#16a34a" />
      <line x1="122" y1="41" x2="186" y2="41" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* Web banking dashboard inside browser */}
      <MiniBankIcon cx={92} cy={78} scale={0.62} fill="#dbeafe" roof="#93c5fd" />
      <rect x="74" y="102" width="44" height="22" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
      <text x="96" y="117" textAnchor="middle" fill="#15803d" fontSize="11" fontWeight="800">$2,400</text>

      {/* Right panel chart & card widget */}
      <rect x="128" y="58" width="102" height="32" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <polyline
        points="136,82 154,72 172,76 194,65 220,68"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="128" y="96" width="64" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="136" y1="106" x2="180" y2="106" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="136" y1="115" x2="166" y2="115" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="212" cy="110" r="13" fill="#285bcc" />
      <DirectionArrow x1={206} y1={110} x2={218} y2={110} color="#ffffff" width={2.2} head={5} />

      {/* Laptop keyboard base */}
      <path
        d="M 38 142 L 266 142 L 254 156 L 50 156 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="130" y="142" width="44" height="5" rx="2.5" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  // 23. overdraft: account gauge plunging BELOW the 0 line into red (-$240) with warning !
  'overdraft': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      <rect x="40" y="22" width="224" height="142" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Red danger zone below the 0 threshold */}
      <rect x="42" y="92" width="220" height="70" rx="14" fill="#fee2e2" opacity="0.65" />
      <line x1="54" y1="92" x2="250" y2="92" stroke={INK} strokeWidth="2.4" strokeDasharray="6 4" />
      <text x="58" y="86" fill={INK} fontSize="12" fontWeight="800">0</text>

      {/* Positive bars shrinking then plunging below 0 into coral red */}
      <rect x="78" y="54" width="22" height="38" rx="4" fill="#86efac" stroke={INK} strokeWidth="1.9" />
      <rect x="112" y="72" width="22" height="20" rx="4" fill="#bbf7d0" stroke={INK} strokeWidth="1.9" />
      {/* Deep negative overdraft bar hanging DOWN from 0 line */}
      <rect x="148" y="92" width="28" height="54" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <DirectionArrow x1={162} y1={100} x2={162} y2={138} color="#ffffff" width={2.8} head={7} />

      {/* Negative amount callout + pulsing warning triangle */}
      <rect x="186" y="114" width="66" height="30" rx="8" fill="#dc2626" stroke={INK} strokeWidth="2" />
      <text x="219" y="134" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800">-$240</text>

      <g className="vv-box vv-anim-heartbeat">
        <polygon
          points="219,40 199,74 239,74"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <text x="219" y="69" textAnchor="middle" fill={INK} fontSize="17" fontWeight="800">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  // 24. transfer: structured routing between two bank accounts (Account 1 -> Account 2 with dual curved arrows)
  'transfer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={78} cy={160} rx={48} ry={7} />
      <GroundShadow cx={226} cy={160} rx={48} ry={7} />

      {/* Left Account Card (1) */}
      <rect x="26" y="48" width="96" height="98" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="26" y="48" width="96" height="24" rx="12" fill="#3b82f6" />
      <rect x="26" y="60" width="96" height="12" fill="#3b82f6" />
      <text x="74" y="65" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">#1</text>
      <MiniBankIcon cx={74} cy={98} scale={0.55} fill="#dbeafe" roof="#93c5fd" />
      <text x="74" y="135" textAnchor="middle" fill="#dc2626" fontSize="12.5" fontWeight="800">-100</text>

      {/* Right Account Card (2) */}
      <rect x="182" y="48" width="96" height="98" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="182" y="48" width="96" height="24" rx="12" fill="#0d9488" />
      <rect x="182" y="60" width="96" height="12" fill="#0d9488" />
      <text x="230" y="65" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">#2</text>
      <MiniBankIcon cx={230} cy={98} scale={0.55} fill="#ccfbf1" roof="#5eead4" />
      <text x="230" y="135" textAnchor="middle" fill="#15803d" fontSize="12.5" fontWeight="800">+100</text>

      {/* Curved transfer bridge arrows */}
      <path d="M 126 76 Q 152 46 176 74" fill="none" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="179,78 168,74 176,66" fill="#285bcc" />
      <path d="M 178 118 Q 152 146 128 120" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />

      <g className="vv-box vv-anim-slide-right">
        <circle cx="152" cy="64" r="10" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  // 25. transfer money: active sending of flying $ banknote & gold coin from sender wallet to receiver wallet
  'transfer money': () => (
    <VocabSvgCanvas bg="#eefbf5">
      <GroundShadow cx={64} cy={156} rx={40} ry={7} />
      <GroundShadow cx={240} cy={156} rx={40} ry={7} />

      {/* Left sender wallet */}
      <rect x="22" y="68" width="76" height="72" rx="12" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <path d="M 98 92 L 76 92 A 10 10 0 0 0 76 112 L 98 112 Z" fill="#85532c" stroke={INK} strokeWidth="2" />
      <circle cx="78" cy="102" r="4" fill="#fbbf24" />

      {/* Right receiver wallet with welcoming green glow */}
      <circle cx="242" cy="104" r="46" fill="#bbf7d0" opacity="0.5" />
      <rect x="206" y="68" width="76" height="72" rx="12" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <path d="M 206 92 L 228 92 A 10 10 0 0 1 228 112 L 206 112 Z" fill="#0f766e" stroke={INK} strokeWidth="2" />
      <circle cx="226" cy="102" r="4" fill="#fde047" />

      {/* Motion trail + flying money packet */}
      <line x1="106" y1="104" x2="196" y2="104" stroke="#16a34a" strokeWidth="2.8" strokeDasharray="6 5" />
      <DirectionArrow x1={112} y1={134} x2={192} y2={134} color="#16a34a" width={3.4} head={9} />

      <g className="vv-box vv-anim-slide-right">
        <BanknoteRect x={114} y={64} w={72} h={40} rotate={-6} fill="#86efac" accent="#15803d" symbol="$" />
        <GoldCoin cx={176} cy={104} r={13} symbol="$" />
      </g>
    </VocabSvgCanvas>
  ),

  // 26. withdrawal: pulling money OUT OF a bank vault/slot (relational opposite of deposit: outward arrow -)
  'withdrawal': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={112} cy={166} rx={76} ry={9} />

      {/* Bank vault / dispenser on left */}
      <rect x="36" y="34" width="132" height="126" rx="14" fill="#cbd5e1" stroke={INK} strokeWidth="2.6" />
      <rect x="46" y="44" width="112" height="106" rx="9" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
      {/* Safe dial wheel on left */}
      <circle cx="88" cy="97" r="24" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <circle cx="88" cy="97" r="8" fill="#ea580c" stroke={INK} strokeWidth="2" />
      {[0, 60, 120].map((deg) => (
        <line
          key={deg}
          x1="88"
          y1="78"
          x2="88"
          y2="116"
          stroke={INK}
          strokeWidth="2"
          transform={`rotate(${deg} 88 97)`}
        />
      ))}
      {/* Vertical slot on right side of vault */}
      <rect x="142" y="66" width="10" height="62" rx="4" fill="#0f172a" stroke="#ea580c" strokeWidth="2" />

      {/* Banknotes being pulled OUTWARD to the right */}
      <g className="vv-box vv-anim-slide-right">
        <BanknoteRect x={156} y={72} w={96} h={48} rotate={0} fill="#bbf7d0" accent="#15803d" symbol="$" />
        <circle cx="246" cy="70" r="14" fill="#fed7aa" stroke={INK} strokeWidth="2.1" />
        <text x="246" y="76" textAnchor="middle" fill="#c2410c" fontSize="18" fontWeight="800">-</text>
      </g>
      <DirectionArrow x1={164} y1={138} x2={268} y2={138} color="#ea580c" width={4} head={10} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Bills, prices, and expenses
     ======================================================================== */

  // 27. bill / bills: household utility bills (electricity bolt, water droplet, flame) emerging from envelope with $ due
  'bill / bills': () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />

      {/* Open postal envelope base in back */}
      <polygon
        points="66,94 152,44 238,94 238,162 66,162"
        fill="#fed7aa"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Fanned back bill sheet */}
      <rect
        x="82"
        y="28"
        width="126"
        height="112"
        rx="6"
        transform="rotate(-7 145 84)"
        fill="#f1f5f9"
        stroke={INK}
        strokeWidth="2.1"
      />

      {/* Front main utility bill sheet */}
      <rect x="92" y="24" width="126" height="118" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {/* Three utility medallions: electricity bolt, water drop, gas flame */}
      <circle cx="116" cy="48" r="11" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <polygon points="118,40 111,49 116,49 114,56 121,47 116,47" fill="#f59e0b" />

      <circle cx="155" cy="48" r="11" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
      <path d="M 155 40 C 155 40, 149 47, 149 51 A 6 6 0 0 0 161 51 C 161 47, 155 40, 155 40 Z" fill="#3b82f6" />

      <circle cx="194" cy="48" r="11" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.8" />
      <path d="M 194 40 C 199 45, 200 52, 194 55 C 188 52, 189 45, 194 40 Z" fill="#f97316" />

      {/* Charge lines + red payment box */}
      <line x1="108" y1="72" x2="176" y2="72" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="108" y1="84" x2="164" y2="84" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="108" y="96" width="94" height="24" rx="5" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
      <text x="155" y="113" textAnchor="middle" fill="#dc2626" fontSize="14" fontWeight="800">$ 145</text>

      {/* Envelope front flaps */}
      <polygon points="66,94 152,138 66,162" fill="#fdba74" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="238,94 152,138 238,162" fill="#fdba74" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="66,162 152,126 238,162" fill="#fed7aa" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  // 28. budget: allocation donut/pie chart dividing planned money slices + sleek pocket calculator
  'budget': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Planning card on left */}
      <rect x="28" y="24" width="164" height="142" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {/* 3-slice color-coded allocation pie chart at (110, 95), r=44 */}
      {/* Blue slice (50%): top to bottom on left */}
      <path d="M 110 95 L 110 51 A 44 44 0 1 0 110 139 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Green slice (30%): top right */}
      <path d="M 110 95 L 110 51 A 44 44 0 0 1 152 108 Z" fill="#22c55e" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Amber slice (20%): bottom right */}
      <path d="M 110 95 L 152 108 A 44 44 0 0 1 110 139 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Inner donut hole */}
      <circle cx="110" cy="95" r="17" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <text x="110" y="101" textAnchor="middle" fill={INK} fontSize="15" fontWeight="800">$</text>

      {/* Pocket calculator on right */}
      <rect x="206" y="42" width="72" height="114" rx="10" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <rect x="215" y="52" width="54" height="22" rx="4" fill="#bbf7d0" stroke={INK} strokeWidth="1.8" />
      <text x="263" y="68" textAnchor="end" fill="#14532d" fontSize="12" fontWeight="800">500</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={215 + c * 19}
            y={82 + r * 22}
            width="15"
            height="16"
            rx="3"
            fill={c === 2 ? '#f59e0b' : '#f8fafc'}
            stroke={INK}
            strokeWidth="1.6"
          />
        )),
      )}
    </VocabSvgCanvas>
  ),

  // 29. expenditure: cumulative spending breakdown chart + multiple outward-dispersing expense coins
  'expenditure': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={100} ry={8} />
      <rect x="34" y="34" width="166" height="124" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Expense category bars in warm coral/amber */}
      <rect x="54" y="88" width="22" height="52" rx="4" fill="#fdba74" stroke={INK} strokeWidth="2" />
      <rect x="88" y="68" width="22" height="72" rx="4" fill="#fb923c" stroke={INK} strokeWidth="2" />
      <rect x="122" y="52" width="22" height="88" rx="4" fill="#f97316" stroke={INK} strokeWidth="2" />
      <rect x="156" y="76" width="22" height="64" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <line x1="46" y1="140" x2="188" y2="140" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Outward dispersing coins & arrows on right */}
      <DirectionArrow x1={202} y1={96} x2={244} y2={58} color="#ea580c" width={3.2} head={8} />
      <DirectionArrow x1={204} y1={104} x2={252} y2={104} color="#ef4444" width={3.2} head={8} />
      <DirectionArrow x1={202} y1={112} x2={244} y2={146} color="#f59e0b" width={3.2} head={8} />

      <g className="vv-box vv-anim-float">
        <GoldCoin cx={264} cy={48} r={14} symbol="-" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <GoldCoin cx={272} cy={104} r={14} symbol="$" />
      </g>
      <GoldCoin cx={262} cy={152} r={13} symbol="-" />
    </VocabSvgCanvas>
  ),

  // 30. fee: fixed professional / admission service charge card with briefcase emblem + $50 payment tag
  'fee': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />

      {/* Professional service pass / certificate card */}
      <rect x="38" y="40" width="154" height="112" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="38" y="40" width="154" height="24" rx="14" fill="#4f46e5" />
      <rect x="38" y="52" width="154" height="12" fill="#4f46e5" />

      {/* Professional briefcase icon on left */}
      <path d="M 74 86 L 74 79 A 4 4 0 0 1 78 75 L 90 75 A 4 4 0 0 1 94 79 L 94 86" fill="none" stroke={INK} strokeWidth="2.2" />
      <rect x="62" y="84" width="44" height="32" rx="5" fill="#e0e7ff" stroke={INK} strokeWidth="2.2" />
      <line x1="62" y1="98" x2="106" y2="98" stroke={INK} strokeWidth="2" />
      <rect x="80" y="94" width="8" height="8" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Service checklist ticks */}
      <line x1="118" y1="88" x2="174" y2="88" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="118" y1="102" x2="166" y2="102" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="118" y1="116" x2="154" y2="116" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />

      {/* Fixed price/service tag attached on right */}
      <path d="M 184 74 Q 204 60 218 76" fill="none" stroke="#64748b" strokeWidth="2.4" />
      <polygon
        points="210,72 268,72 278,98 268,124 210,124"
        fill="#fef3c7"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="222" cy="98" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <text x="249" y="104" textAnchor="middle" fill="#b45309" fontSize="16" fontWeight="800">$50</text>
    </VocabSvgCanvas>
  ),

  // 31. go out: money streaming OUT through an open account/wallet doorway along exit arrows
  'go out': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={92} cy={166} rx={62} ry={8} />

      {/* Account / wallet vault with door swung open */}
      <rect x="36" y="38" width="102" height="118" rx="12" fill="#334155" stroke={INK} strokeWidth="2.5" />
      <rect x="48" y="50" width="78" height="94" rx="6" fill="#0f172a" />
      {/* Open hinged door angled outward */}
      <polygon
        points="126,50 156,36 156,156 126,144"
        fill="#94a3b8"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="148" cy="96" r="4" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Banknotes and coins actively flying OUTWARD to the right */}
      <DirectionArrow x1={164} y1={68} x2={266} y2={54} color="#ef4444" width={3.2} head={8} />
      <DirectionArrow x1={168} y1={128} x2={266} y2={140} color="#f97316" width={3.2} head={8} />

      <g className="vv-box vv-anim-slide-right">
        <BanknoteRect x={172} y={76} w={84} h={42} rotate={4} fill="#bbf7d0" accent="#15803d" symbol="$" />
        <GoldCoin cx={264} cy={80} r={13} symbol="$" />
        <GoldCoin cx={224} cy={136} r={11} symbol="$" />
      </g>
    </VocabSvgCanvas>
  ),

  // 32. invoice: itemized commercial shipment bill with parcel box header, quantity x3 table, and due-clock badge
  'invoice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={76} ry={7} />

      {/* Crisp commercial sheet */}
      <rect x="78" y="16" width="148" height="156" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="78" y="16" width="148" height="28" rx="8" fill="#0ea5e9" />
      <rect x="78" y="32" width="148" height="12" fill="#0ea5e9" />

      {/* 3D delivery box icon in header + document number */}
      <polygon points="100,22 110,27 100,32 90,27" fill="#fef08a" stroke={INK} strokeWidth="1.4" />
      <polygon points="90,27 100,32 100,40 90,35" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
      <polygon points="110,27 100,32 100,40 110,35" fill="#f59e0b" stroke={INK} strokeWidth="1.4" />
      <text x="214" y="35" textAnchor="end" fill="#ffffff" fontSize="12" fontWeight="800">#042</text>

      {/* Structured 3-column commercial table (item | qty | price) */}
      <rect x="90" y="54" width="124" height="66" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="146" y1="54" x2="146" y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="176" y1="54" x2="176" y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
      {[70, 88, 106].map((ry, i) => (
        <g key={ry}>
          <line x1="98" y1={ry} x2="138" y2={ry} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
          <text x="161" y={ry + 4} textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">
            {`x${i + 1}`}
          </text>
          <text x="208" y={ry + 4} textAnchor="end" fill={INK} fontSize="10" fontWeight="800">
            {`$${(i + 1) * 40}`}
          </text>
        </g>
      ))}

      {/* Total box + payment due clock badge */}
      <rect x="140" y="132" width="74" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
      <text x="177" y="148" textAnchor="middle" fill="#1e3a8a" fontSize="12.5" fontWeight="800">$240</text>
      <AnalogClockDial cx={108} cy={144} r={16} hourAngle={-30} minuteAngle={90} rimColor="#f59e0b" />
    </VocabSvgCanvas>
  ),

  // 33. outlay: heavy upfront lump-sum capital stack on left funding/launching a new shop & spinning gear on right
  'outlay': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={82} cy={164} rx={56} ry={8} />
      <GroundShadow cx={224} cy={164} rx={58} ry={8} />

      {/* Left: Upfront initial capital pedestal + tall stacks of money */}
      <rect x="34" y="144" width="96" height="14" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <BanknoteRect x={38} y={98} w={76} h={42} rotate={0} fill="#86efac" accent="#15803d" symbol="$" />
      <CoinStack x={100} yBottom={142} count={6} rx={16} ry={5} step={6.5} />
      <GoldCoin cx={62} cy={82} r={15} symbol="$" />

      {/* Bold startup investment arrow */}
      <DirectionArrow x1={134} y1={108} x2={174} y2={108} color="#285bcc" width={3.8} head={9} />

      {/* Right: Newly launched shopfront + rotating startup gear */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '254px 56px' }}>
        <circle cx="254" cy="56" r="14" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        {[0, 45, 90, 135].map((deg) => (
          <rect
            key={deg}
            x="251"
            y="38"
            width="6"
            height="36"
            rx="2"
            fill="#fbbf24"
            stroke={INK}
            strokeWidth="1.6"
            transform={`rotate(${deg} 254 56)`}
          />
        ))}
        <circle cx="254" cy="56" r="6" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      </g>

      <rect x="184" y="88" width="80" height="68" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {/* Striped shop awning */}
      <path d="M 178 88 L 186 68 L 262 68 L 270 88 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="198" y="108" width="24" height="48" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <rect x="230" y="108" width="22" height="24" rx="2" fill="#e0f2fe" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  // 34. tax: mandatory % slice taken from personal coins/income and directed to domed government capitol
  'tax': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={82} cy={162} rx={52} ry={8} />
      <GroundShadow cx={224} cy={162} rx={56} ry={8} />

      {/* Left: Citizen's pie of earnings with one % wedge lifted out */}
      <path
        d="M 80 112 L 80 68 A 44 44 0 1 0 122 98 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text x="68" y="126" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800">$</text>

      {/* Extracted tax wedge moving toward public treasury */}
      <path
        d="M 90 100 L 90 56 A 44 44 0 0 1 132 86 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="152" cy="72" r="16" fill="#fee2e2" stroke={INK} strokeWidth="2.1" />
      <text x="152" y="78" textAnchor="middle" fill="#dc2626" fontSize="16" fontWeight="800">%</text>
      <DirectionArrow x1={134} y1={104} x2={176} y2={104} color="#dc2626" width={3.4} head={8} className="vv-box vv-anim-slide-right" />

      {/* Right: Domed government capitol building */}
      <line x1="224" y1="28" x2="224" y2="44" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="224" y="28" width="14" height="9" rx="1.5" fill="#285bcc" />
      <path d="M 196 80 A 28 28 0 0 1 252 80 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <rect x="184" y="80" width="80" height="12" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <rect x="188" y="92" width="72" height="54" fill="#f8fafc" stroke={INK} strokeWidth="2.3" />
      {[198, 215, 233, 250].map((cx) => (
        <line key={cx} x1={cx} y1="94" x2={cx} y2="144" stroke="#94a3b8" strokeWidth="3.5" />
      ))}
      <rect x="180" y="146" width="88" height="10" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Loans and interest
     ======================================================================== */

  // 35. bank loan: classical bank institution extending a signed contract + $ bag with scheduled repayment loop
  'bank loan': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={74} cy={160} rx={50} ry={8} />
      <GroundShadow cx={230} cy={160} rx={48} ry={8} />

      {/* Left: Bank building */}
      <MiniBankIcon cx={74} cy={104} scale={1.55} fill="#f8fafc" roof="#cbd5e1" />
      <circle cx="74" cy="82" r="8" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <text x="74" y="86" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800">$</text>

      {/* Top lending arrow + contract scroll */}
      <DirectionArrow x1={124} y1={72} x2={186} y2={72} color="#285bcc" width={3.4} head={8} className="vv-box vv-anim-slide-right" />
      <rect x="138" y="34" width="34" height="28" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <line x1="144" y1="43" x2="166" y2="43" stroke="#94a3b8" strokeWidth="2" />
      <line x1="144" y1="51" x2="160" y2="51" stroke="#94a3b8" strokeWidth="2" />

      {/* Bottom dashed repayment return arrow */}
      <DirectionArrow x1={186} y1={134} x2={124} y2={134} color="#64748b" width={2.8} head={7} />
      <text x="155" y="152" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">+ %</text>

      {/* Right: Borrower receiving $ sack */}
      <circle cx="230" cy="82" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 206 132 A 24 22 0 0 1 254 132 L 254 148 L 206 148 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
      <GoldCoin cx={204} cy={106} r={16} symbol="$" />
    </VocabSvgCanvas>
  ),

  // 36. debt: heavy dark iron weight ball (-$) chained to a wallet on a bowed plank
  'debt': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={170} rx={104} ry={9} />

      {/* Bowed platform plank under heavy weight */}
      <path d="M 38 142 Q 152 162 266 142" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />

      {/* Small strained wallet on left */}
      <rect x="52" y="102" width="58" height="40" rx="8" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <circle cx="98" cy="122" r="4" fill="#fbbf24" />

      {/* Iron chain links connecting wallet to giant -$ iron ball */}
      {[118, 134, 150].map((lx, i) => (
        <ellipse
          key={lx}
          cx={lx}
          cy={124 + i * 2}
          rx="9"
          ry="5"
          fill="none"
          stroke="#334155"
          strokeWidth="3.2"
        />
      ))}

      {/* Massive heavy iron ball (-$) */}
      <circle cx="206" cy="102" r="46" fill="#334155" stroke={INK} strokeWidth="2.8" />
      <path d="M 176 80 A 34 34 0 0 1 206 66" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <rect x="176" y="88" width="60" height="28" rx="8" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <text x="206" y="108" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">- $</text>
    </VocabSvgCanvas>
  ),

  // 37. get into debt: dynamic downward stepped slope dropping below ground into a deep red (-$) pit
  'get into debt': () => (
    <VocabSvgCanvas bg="#fff5f5">
      {/* Safe ground on top-left stepping down into deep red pit on bottom-right */}
      <path
        d="M 0 68 L 76 68 L 76 96 L 128 96 L 128 126 L 178 126 L 178 172 L 264 172 L 264 126 L 304 126 L 304 192 L 0 192 Z"
        fill="#fecaca"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Deep crimson debt pit interior */}
      <rect x="180" y="128" width="82" height="43" fill="#ef4444" />
      <text x="221" y="156" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">- $</text>

      {/* Dashed 0 surface reference */}
      <line x1="76" y1="68" x2="284" y2="68" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Plunging curved red arrow */}
      <path d="M 56 38 Q 160 44 212 112" fill="none" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="216,118 204,112 214,104" fill="#dc2626" />

      {/* Animated coin/wallet tumbling down the steps into the pit */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="154" cy="86" r="17" fill="#fbbf24" stroke={INK} strokeWidth="2.3" />
        <text x="154" y="92" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  // 38. interest: base principal stack of coins growing a glowing extra golden +% layer over time
  'interest': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={162} cy={164} rx={88} ry={9} />

      {/* Time passage clock on left */}
      <AnalogClockDial cx={78} cy={104} r={32} hourAngle={-45} minuteAngle={60} animateMinute rimColor="#285bcc" />
      <DirectionArrow x1={116} y1={104} x2={144} y2={104} color="#285bcc" width={3} head={7} />

      {/* Base silver/blue principal stack */}
      <CoinStack x={188} yBottom={154} count={5} rx={28} ry={8} step={8.5} body="#60a5fa" top="#dbeafe" />

      {/* Glowing extra golden interest coins added on top! */}
      <g className="vv-box vv-anim-float">
        <CoinStack x={188} yBottom={98} count={3} rx={28} ry={8} step={8.5} body="#f59e0b" top="#fef08a" />
        <circle cx="238" cy="64" r="18" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.3" />
        <text x="238" y="70" textAnchor="middle" fill="#15803d" fontSize="15" fontWeight="800">+%</text>
      </g>
      <StarFourPoint cx={154} cy={54} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  // 39. interest rate: precision semicircular percentage gauge dial (2% .. 5% .. 8%) with pivoting needle
  'interest rate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Semicircular dial backdrop */}
      <path d="M 54 144 A 98 98 0 0 1 250 144 Z" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Colored rate bands (r=64, spanning r=58..70) leaving clean outer ring for % labels */}
      <path d="M 88 144 A 64 64 0 0 1 120 88.6" fill="none" stroke="#22c55e" strokeWidth="12" strokeLinecap="butt" />
      <path d="M 120 88.6 A 64 64 0 0 1 184 88.6" fill="none" stroke="#fbbf24" strokeWidth="12" strokeLinecap="butt" />
      <path d="M 184 88.6 A 64 64 0 0 1 216 144" fill="none" stroke="#ef4444" strokeWidth="12" strokeLinecap="butt" />

      {/* Rate percentage labels cleanly spaced in outer white dial ring */}
      <text x="70" y="128" textAnchor="middle" fill="#15803d" fontSize="11.5" fontWeight="800">2%</text>
      <text x="152" y="64" textAnchor="middle" fill={INK} fontSize="12.5" fontWeight="800">5%</text>
      <text x="234" y="128" textAnchor="middle" fill="#dc2626" fontSize="11.5" fontWeight="800">8%</text>

      {/* Pivoting gauge needle */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 144px' }}>
        <line x1="152" y1="144" x2="165" y2="88" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="165" cy="88" r="4" fill="#ef4444" />
      </g>

      {/* Center hub with bold % symbol */}
      <circle cx="152" cy="144" r="22" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <text x="152" y="151" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">%</text>
    </VocabSvgCanvas>
  ),

  // 40. loan: person-to-person handoff of money forward + future repayment return loop with clock
  'loan': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left lender hand offering money */}
      <path
        d="M 24 88 L 76 88 C 88 88, 96 96, 86 104 L 52 104 L 24 104 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="18" y="82" width="18" height="28" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

      {/* Right borrower hand receiving */}
      <path
        d="M 280 88 L 228 88 C 216 88, 208 96, 218 104 L 252 104 L 280 104 Z"
        fill="#dfa378"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="268" y="82" width="18" height="28" rx="3" fill="#0d9488" stroke={INK} strokeWidth="2.2" />

      {/* Top forward lend arrow + floating banknote */}
      <path d="M 92 54 Q 152 24 212 54" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="216,57 204,56 210,47" fill="#16a34a" />

      <g className="vv-box vv-anim-float">
        <BanknoteRect x={112} y={66} w={80} h={42} rotate={0} fill="#bbf7d0" accent="#15803d" symbol="$" />
      </g>

      {/* Bottom dashed return-later arrow with mini clock */}
      <path d="M 212 134 Q 152 166 92 134" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="6 4" strokeLinecap="round" />
      <polygon points="88,131 100,132 94,141" fill="#285bcc" />
      <AnalogClockDial cx={152} cy={152} r={15} hourAngle={0} minuteAngle={120} rimColor="#285bcc" />
    </VocabSvgCanvas>
  ),

  // 41. mortgage: cozy pitched-roof house + golden house key + multi-year loan contract with $
  'mortgage': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={102} cy={164} rx={64} ry={8} />
      <GroundShadow cx={228} cy={164} rx={48} ry={8} />

      {/* Cozy house on left */}
      <rect x="118" y="42" width="14" height="24" fill="#b45309" stroke={INK} strokeWidth="2.1" />
      <polygon
        points="98,38 38,88 158,88"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="52" y="88" width="92" height="70" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="86" y="118" width="24" height="40" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2.1" />
      <circle cx="104" cy="138" r="2.5" fill="#fbbf24" />
      <rect x="62" y="100" width="18" height="18" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
      <rect x="116" y="100" width="18" height="18" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />

      {/* Golden house key linking house & contract */}
      <circle cx="168" cy="72" r="12" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
      <circle cx="168" cy="72" r="4.5" fill="#fffbeb" stroke={INK} strokeWidth="1.8" />
      <rect x="165" y="84" width="6" height="28" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <rect x="171" y="98" width="8" height="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <rect x="171" y="106" width="10" height="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />

      {/* Right: Long-term bank loan contract */}
      <rect x="192" y="38" width="80" height="120" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <MiniBankIcon cx={232} cy={62} scale={0.55} fill="#dbeafe" roof="#93c5fd" />
      <line x1="204" y1="88" x2="260" y2="88" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="204" y1="100" x2="252" y2="100" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="204" y="114" width="56" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.9" />
      <text x="232" y="133" textAnchor="middle" fill="#15803d" fontSize="14" fontWeight="800">$ %</text>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Income, exchange, and business finance
     ======================================================================== */

  // 42. break even: cost line & revenue line intersecting at exact 0 net gain/loss equilibrium target
  'break even': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      <rect x="34" y="22" width="236" height="142" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Horizontal 0 equilibrium axis */}
      <line x1="52" y1="94" x2="252" y2="94" stroke="#64748b" strokeWidth="2.2" strokeDasharray="6 4" />
      <text x="46" y="98" textAnchor="end" fill={INK} fontSize="11.5" fontWeight="800">0</text>

      {/* Coral cost line (flat/high at start) & Emerald revenue line (rising from bottom-left) crossing at (152, 94) */}
      <line x1="60" y1="118" x2="244" y2="70" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="60" y1="146" x2="244" y2="42" stroke="#16a34a" strokeWidth="3.6" strokeLinecap="round" />

      {/* Left deficit zone label (-) & Right profit zone label (+) */}
      <circle cx="76" cy="112" r="11" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.8" />
      <text x="76" y="117" textAnchor="middle" fill="#dc2626" fontSize="14" fontWeight="800">-</text>
      <circle cx="228" cy="112" r="11" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
      <text x="228" y="117" textAnchor="middle" fill="#15803d" fontSize="14" fontWeight="800">+</text>

      {/* Exact break-even intersection bullseye at (152, 94) */}
      <circle cx="152" cy="94" r="22" fill="none" stroke="#f59e0b" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="94" r="14" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <text x="152" y="99" textAnchor="middle" fill={INK} fontSize="13.5" fontWeight="800">=0</text>
    </VocabSvgCanvas>
  ),

  // 43. change money: exchanging physical banknotes of two currencies ($ <-> €) through circular arrows
  'change money': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />

      {/* Circular exchange ring in backdrop */}
      <circle cx="152" cy="96" r="62" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.4" />
      <path d="M 106 58 A 58 58 0 0 1 198 58" fill="none" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="202,62 190,60 198,51" fill="#16a34a" />
      <path d="M 198 134 A 58 58 0 0 1 106 134" fill="none" stroke="#2563eb" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="102,130 114,132 106,141" fill="#2563eb" />

      {/* Top green $ banknote moving right */}
      <g className="vv-box vv-anim-slide-right">
        <BanknoteRect x={76} y={48} w={88} h={42} rotate={-4} fill="#bbf7d0" accent="#15803d" symbol="$" />
      </g>

      {/* Bottom blue € banknote moving left */}
      <g className="vv-box vv-anim-slide-left">
        <BanknoteRect x={140} y={102} w={88} h={42} rotate={4} fill="#dbeafe" accent="#1d4ed8" symbol="€" />
      </g>

      <GoldCoin cx={52} cy={96} r={15} symbol="$" />
      <GoldCoin cx={252} cy={96} r={15} symbol="¥" rim="#0284c7" face="#7dd3fc" inner="#e0f2fe" />
    </VocabSvgCanvas>
  ),

  // 44. economic downturn: macroeconomic city/factory bars shrinking with a steep plunging red recession line
  'economic downturn': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      <rect x="28" y="20" width="248" height="146" rx="14" fill="#1e293b" stroke={INK} strokeWidth="2.5" />

      {/* Subtle grid lines */}
      {[56, 92, 128].map((gy) => (
        <line key={gy} x1="42" y1={gy} x2="262" y2={gy} stroke="#334155" strokeWidth="1.4" />
      ))}

      {/* Macroeconomic city/GDP columns declining sharply left to right */}
      {[
        [52, 54, 96],
        [88, 72, 78],
        [124, 88, 62],
        [160, 108, 42],
        [196, 124, 26],
      ].map(([bx, by, bh]) => (
        <rect key={bx} x={bx} y={by} width="24" height={bh} rx="3" fill="#475569" />
      ))}

      {/* Jagged plunging crimson trend line */}
      <polyline
        points="54,44 96,64 128,58 168,98 202,94 242,138"
        fill="none"
        stroke="#ef4444"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="vv-box vv-anim-slide-down">
        <polygon points="250,146 232,142 246,128" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  // 45. exchange rate: electronic forex currency board showing numerical conversion ratios ($ 1 = ¥ 150, € 1 = £ 0.85)
  'exchange rate': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />
      {/* Digital forex display board */}
      <rect x="34" y="24" width="236" height="140" rx="14" fill="#0f172a" stroke={INK} strokeWidth="2.6" />
      <rect x="44" y="34" width="216" height="120" rx="8" fill="#1e293b" />

      {/* Row 1: $ -> ¥ */}
      <rect x="54" y="46" width="196" height="44" rx="7" fill="#0f172a" stroke="#334155" strokeWidth="1.6" />
      <circle cx="76" cy="68" r="13" fill="#22c55e" />
      <text x="76" y="73" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">$</text>
      <text x="108" y="73" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="800">1 =</text>
      <circle cx="144" cy="68" r="13" fill="#f59e0b" />
      <text x="144" y="73" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">¥</text>
      <text x="236" y="74" textAnchor="end" fill="#4ade80" fontSize="16" fontWeight="800">152.4</text>

      {/* Row 2: € -> £ */}
      <rect x="54" y="98" width="196" height="44" rx="7" fill="#0f172a" stroke="#334155" strokeWidth="1.6" />
      <circle cx="76" cy="120" r="13" fill="#3b82f6" />
      <text x="76" y="125" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">€</text>
      <text x="108" y="125" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="800">1 =</text>
      <circle cx="144" cy="120" r="13" fill="#8b5cf6" />
      <text x="144" y="125" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">£</text>
      <text x="236" y="126" textAnchor="end" fill="#38bdf8" fontSize="16" fontWeight="800">0.85</text>
    </VocabSvgCanvas>
  ),

  // 46. finance: comprehensive financial system composition (rising capital columns + upward growth arrow + pie + $ shield)
  'finance': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={106} ry={9} />
      {/* Pedestal ledger card */}
      <rect x="38" y="28" width="228" height="132" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Rising financial growth bars */}
      <rect x="60" y="112" width="24" height="32" rx="4" fill="#93c5fd" stroke={INK} strokeWidth="2" />
      <rect x="94" y="94" width="24" height="50" rx="4" fill="#60a5fa" stroke={INK} strokeWidth="2" />
      <rect x="128" y="74" width="24" height="70" rx="4" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <rect x="162" y="54" width="24" height="90" rx="4" fill="#16a34a" stroke={INK} strokeWidth="2" />
      <line x1="52" y1="144" x2="196" y2="144" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

      {/* Sweeping upward arrow across bars */}
      <path d="M 62 98 Q 116 74 174 38" fill="none" stroke="#15803d" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="180,34 167,36 174,46" fill="#15803d" />

      {/* Right side: portfolio pie + gold $ coin */}
      <circle cx="226" cy="72" r="22" fill="#dbeafe" stroke={INK} strokeWidth="2.1" />
      <path d="M 226 72 L 226 50 A 22 22 0 0 1 248 72 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <GoldCoin cx={226} cy={124} r={20} symbol="$" />
    </VocabSvgCanvas>
  ),

  // 47. income: money streaming INWARD from work/payday briefcase into an open wallet (+$ arrows)
  'income': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={68} cy={156} rx={42} ry={7} />
      <GroundShadow cx={224} cy={160} rx={56} ry={8} />

      {/* Left: Work briefcase source */}
      <path d="M 56 68 L 56 60 A 5 5 0 0 1 61 55 L 75 55 A 5 5 0 0 1 80 60 L 80 68" fill="none" stroke={INK} strokeWidth="2.3" />
      <rect x="34" y="68" width="68" height="52" rx="8" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <line x1="34" y1="90" x2="102" y2="90" stroke={INK} strokeWidth="2" />
      <rect x="62" y="85" width="12" height="10" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />

      {/* Inward green flow arrows + flying banknotes & +$ coins */}
      <DirectionArrow x1={110} y1={72} x2={176} y2={72} color="#16a34a" width={3.6} head={9} />
      <DirectionArrow x1={110} y1={124} x2={176} y2={124} color="#16a34a" width={3.6} head={9} />

      <g className="vv-box vv-anim-slide-right">
        <BanknoteRect x={112} y={78} w={70} h={36} rotate={0} fill="#86efac" accent="#15803d" symbol="+$" />
      </g>

      {/* Right: Open receiving household wallet full of funds */}
      <rect x="184" y="56" width="92" height="92" rx="14" fill="#b47b4c" stroke={INK} strokeWidth="2.5" />
      <GoldCoin cx={216} cy={52} r={14} symbol="+" />
      <GoldCoin cx={246} cy={56} r={14} symbol="$" />
      <rect x="196" y="76" width="68" height="58" rx="8" fill="#85532c" />
      <text x="230" y="112" textAnchor="middle" fill="#fde047" fontSize="22" fontWeight="800">+ $</text>
    </VocabSvgCanvas>
  ),

  // 48. make a loss: single shopfront/business ledger where towering red expenses outweigh tiny revenue & coins leak out
  'make a loss': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} />

      {/* Small business storefront box */}
      <path d="M 68 58 L 80 34 L 224 34 L 236 58 Z" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="76" y="58" width="152" height="84" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Inside business comparison: tiny green revenue vs tall coral cost + downward arrow */}
      <rect x="98" y="108" width="26" height="22" rx="3" fill="#86efac" stroke={INK} strokeWidth="1.9" />
      <text x="111" y="102" textAnchor="middle" fill="#15803d" fontSize="11" fontWeight="800">+</text>

      <rect x="138" y="70" width="26" height="60" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <text x="151" y="106" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">-</text>

      <DirectionArrow x1={194} y1={74} x2={194} y2={126} color="#dc2626" width={3.6} head={9} />

      {/* Cracked bottom drain with red -$ coin dripping out */}
      <path d="M 142 142 L 152 150 L 162 142" fill="#fee2e2" stroke={INK} strokeWidth="2" />
      <g className="vv-anim-drip">
        <circle cx="152" cy="154" r="11" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <text x="152" y="158" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">-$</text>
      </g>
    </VocabSvgCanvas>
  ),

  // 49. save: cheerful rounded pink ceramic piggy bank with animated golden $ coin dropping into top slot
  'save': (uid) => (
    <VocabSvgCanvas bg="#fdf2f8">
      <defs>
        <linearGradient id={`${uid}-pig`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9a8d4" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={78} ry={9} />

      {/* Animated gold coin dropping straight into top slot */}
      <g className="vv-box vv-anim-slide-down">
        <GoldCoin cx={152} cy={38} r={16} symbol="$" />
      </g>

      {/* Curly tail */}
      <path
        d="M 218 104 C 236 96, 238 114, 226 116 C 218 116, 224 104, 236 108"
        fill="none"
        stroke="#db2777"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Four stubby legs */}
      <rect x="110" y="142" width="16" height="20" rx="6" fill="#db2777" stroke={INK} strokeWidth="2.3" />
      <rect x="178" y="142" width="16" height="20" rx="6" fill="#db2777" stroke={INK} strokeWidth="2.3" />

      {/* Piggy bank plump body + snout + ear */}
      <ellipse cx="154" cy="112" rx="64" ry="44" fill={`url(#${uid}-pig)`} stroke={INK} strokeWidth="2.6" />
      {/* Snout on left */}
      <ellipse cx="86" cy="114" rx="12" ry="16" fill="#fbcfe8" stroke={INK} strokeWidth="2.4" />
      <circle cx="83" cy="110" r="2.2" fill={INK} />
      <circle cx="83" cy="119" r="2.2" fill={INK} />
      {/* Perky ear */}
      <path d="M 114 76 Q 108 54 130 68 Z" fill="#f472b6" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      {/* Cheerful eye + smile */}
      <circle cx="110" cy="98" r="3.6" fill={INK} />
      <path d="M 102 124 Q 110 130 118 124" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

      {/* Top coin slot */}
      <rect x="136" y="69" width="32" height="6" rx="3" fill="#0f172a" stroke="#fbcfe8" strokeWidth="1.5" />
      <StarFourPoint cx={206} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  // 50. stock exchange: dark electronic trading board with green/red candlesticks, wicks & live ticker bar
  'stock exchange': () => (
    <VocabSvgCanvas bg="#eef2f9">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Trading screen frame */}
      <rect x="26" y="20" width="252" height="148" rx="14" fill="#0f172a" stroke={INK} strokeWidth="2.6" />

      {/* Top live scrolling ticker strip */}
      <rect x="36" y="30" width="232" height="22" rx="5" fill="#1e293b" />
      <g className="vv-box vv-anim-wave">
        <polygon points="56,36 50,45 62,45" fill="#22c55e" />
        <text x="82" y="45" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800">+2.4%</text>
        <polygon points="134,45 128,36 140,36" fill="#ef4444" />
        <text x="160" y="45" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="800">-0.8%</text>
        <polygon points="208,36 202,45 214,45" fill="#22c55e" />
        <text x="234" y="45" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800">+4.1%</text>
      </g>

      {/* Grid lines */}
      {[78, 108, 138].map((gy) => (
        <line key={gy} x1="40" y1={gy} x2="264" y2={gy} stroke="#1e293b" strokeWidth="1.6" />
      ))}

      {/* Authentic financial candlesticks (wick + body) */}
      {[
        [56, 104, 144, 114, 134, true],
        [86, 94, 136, 100, 122, false],
        [116, 82, 128, 90, 118, true],
        [146, 72, 112, 78, 100, true],
        [176, 80, 120, 88, 110, false],
        [206, 62, 106, 70, 98, true],
        [236, 56, 96, 62, 86, true],
      ].map(([cx, wTop, wBot, bTop, bBot, bull]) => {
        const col = bull ? '#22c55e' : '#ef4444'
        return (
          <g key={cx}>
            <line x1={cx} y1={wTop} x2={cx} y2={wBot} stroke={col} strokeWidth="2.2" strokeLinecap="round" />
            <rect x={cx - 7} y={bTop} width="14" height={bBot - bTop} rx="2" fill={col} />
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
