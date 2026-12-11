export function SlangLifecycleSvg() {
  return (
    <svg viewBox="0 0 760 205" fill="none" aria-hidden="true">
      <path
        d="M55 152 C155 150, 210 112, 325 76 C410 50, 470 46, 540 56"
        stroke="#285BCC"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M540 56 C600 62, 650 56, 705 56"
        stroke="#285BCC"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M540 56 C605 72, 650 120, 705 162"
        stroke="#94A3B8"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {[
        { x: 55, y: 152, num: '01', top: 'Origin group', sub: 'AAVE, ballroom, campus' },
        { x: 205, y: 120, num: '02', top: 'Subculture', sub: 'Music, gaming, local' },
        { x: 365, y: 66, num: '03', top: 'Media wave', sub: 'TikTok, film, TV' },
        { x: 540, y: 56, num: '04', top: 'Mainstream peak', sub: 'Everyone hears it' },
      ].map((pt) => (
        <g key={pt.num}>
          <circle cx={pt.x} cy={pt.y} r="7" fill="#285BCC" stroke="#FFFFFF" strokeWidth="3" />
          <text x={pt.x} y={pt.y - 22} textAnchor="middle" fill="#285BCC" fontSize="11" fontWeight="700">
            {pt.num}
          </text>
          <text x={pt.x} y={pt.y + 24} textAnchor="middle" fill="#1B2D45" fontSize="13" fontWeight="700">
            {pt.top}
          </text>
          <text x={pt.x} y={pt.y + 40} textAnchor="middle" fill="#64748B" fontSize="11">
            {pt.sub}
          </text>
        </g>
      ))}

      <circle cx="705" cy="56" r="6" fill="#285BCC" />
      <text x="695" y="34" textAnchor="end" fill="#1B2D45" fontSize="12" fontWeight="700">
        Settles into everyday English
      </text>
      <text x="695" y="48" textAnchor="end" fill="#5B6777" fontSize="11">
        cool, chill, vibe, OK
      </text>

      <circle cx="705" cy="162" r="6" fill="#64748B" />
      <text x="695" y="182" textAnchor="end" fill="#4B5E76" fontSize="12" fontWeight="700">
        Fades or feels dated
      </text>
      <text x="695" y="196" textAnchor="end" fill="#64748B" fontSize="11">
        on fleek, cheugy, groovy
      </text>
    </svg>
  )
}

export function SocialDialsSvg() {
  const dials = [
    { x: 120, title: 'Power', left: 'Equal peers', right: 'Boss / Judge', angle: -32, color: '#285BCC' },
    { x: 380, title: 'Distance', left: 'Close friend', right: 'Stranger', angle: 28, color: '#3B82F6' },
    { x: 640, title: 'Solidarity', left: 'Low warmth', right: 'Shared bond', angle: -18, color: '#1B2D45' },
  ]
  return (
    <svg viewBox="0 0 760 175" fill="none" aria-hidden="true">
      {dials.map((d) => (
        <g key={d.title} transform={`translate(${d.x}, 0)`}>
          <path d="M-64 110 A64 64 0 0 1 64 110" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round" />
          <path d="M-64 110 A64 64 0 0 1 18 48" stroke="#93C5FD" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
          <g transform={`translate(0, 110) rotate(${d.angle})`}>
            <line x1="0" y1="0" x2="0" y2="-48" stroke={d.color} strokeWidth="3.2" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="110" r="7" fill={d.color} />
          <text x="0" y="24" textAnchor="middle" fill="#1B2D45" fontSize="13" fontWeight="700">
            {d.title}
          </text>
          <text x="-68" y="136" textAnchor="start" fill="#64748B" fontSize="11">
            {d.left}
          </text>
          <text x="68" y="136" textAnchor="end" fill="#64748B" fontSize="11">
            {d.right}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function FaceBalanceSvg() {
  return (
    <svg viewBox="0 0 740 148" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="346" height="132" rx="14" fill="#EEF4FF" />
      <text x="28" y="36" fill="#285BCC" fontSize="12" fontWeight="700">
        Positive face · Warmth &amp; belonging
      </text>
      <text x="28" y="64" fill="#1B2D45" fontSize="15" fontWeight="700">
        “That was such a sharp point in the meeting.”
      </text>
      <text x="28" y="92" fill="#4B5E76" fontSize="13">
        Shows appreciation, closeness, and shared group
      </text>
      <text x="28" y="111" fill="#4B5E76" fontSize="13">
        membership. Protects the wish to feel valued.
      </text>

      <rect x="388" y="8" width="346" height="132" rx="14" fill="#F8FAFC" />
      <text x="410" y="36" fill="#1B2D45" fontSize="12" fontWeight="700">
        Negative face · Space &amp; easy exit
      </text>
      <text x="410" y="64" fill="#1B2D45" fontSize="15" fontWeight="700">
        “No pressure at all, totally fine if you’re busy.”
      </text>
      <text x="410" y="92" fill="#4B5E76" fontSize="13">
        Reduces imposition and respects autonomy.
      </text>
      <text x="410" y="111" fill="#4B5E76" fontSize="13">
        Protects the wish not to be cornered.
      </text>
    </svg>
  )
}

export function HumorComicSvg({ id }) {
  if (id === 'sarcasm') {
    return (
      <svg className="oh-comic-svg" viewBox="0 0 700 192" fill="none" aria-hidden="true">
        <rect x="0" y="4" width="336" height="184" rx="14" fill="#F8FAFC" />
        <text x="22" y="30" fill="#64748B" fontSize="11.5" fontWeight="700">
          1. The mishap
        </text>
        <rect x="48" y="138" width="244" height="12" rx="4" fill="#CBD5E1" />
        <path
          d="M168 134 C190 124, 240 126, 266 138 C242 146, 186 144, 168 134 Z"
          fill="#475569"
          opacity="0.72"
        />
        <rect
          x="134"
          y="114"
          width="34"
          height="22"
          rx="5"
          transform="rotate(-14 134 114)"
          fill="#FFFFFF"
          stroke="#1B2D45"
          strokeWidth="2"
        />
        <path d="M164 117 C174 115, 176 128, 166 128" stroke="#1B2D45" strokeWidth="2" />
        <circle cx="94" cy="78" r="18" fill="#E2E8F0" stroke="#1B2D45" strokeWidth="2" />
        <circle cx="88" cy="76" r="2" fill="#1B2D45" />
        <circle cx="100" cy="76" r="2" fill="#1B2D45" />
        <ellipse cx="94" cy="86" rx="3.5" ry="4.5" fill="#1B2D45" />
        <path
          d="M74 138 C76 112, 84 102, 94 102 C104 102, 112 112, 114 138"
          fill="#60A5FA"
          stroke="#1B2D45"
          strokeWidth="2"
        />
        <text x="190" y="76" fill="#285BCC" fontSize="12.5" fontWeight="700">
          *spill!*
        </text>

        <rect x="364" y="4" width="336" height="184" rx="14" fill="#EEF4FF" />
        <text x="386" y="30" fill="#285BCC" fontSize="11.5" fontWeight="700">
          2. Deadpan delivery
        </text>
        <circle cx="436" cy="98" r="20" fill="#DBEAFE" stroke="#1B2D45" strokeWidth="2" />
        <line x1="427" y1="94" x2="433" y2="94" stroke="#1B2D45" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="439" y1="92" x2="446" y2="94" stroke="#1B2D45" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="430" y1="106" x2="443" y2="106" stroke="#1B2D45" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M412 158 C414 128, 424 118, 436 118 C448 118, 458 128, 460 158"
          fill="#285BCC"
          stroke="#1B2D45"
          strokeWidth="2"
        />
        <rect x="482" y="62" width="194" height="62" rx="14" fill="#FFFFFF" />
        <text x="579" y="91" textAnchor="middle" fill="#1B2D45" fontSize="19" fontWeight="750">
          “Nice job.”
        </text>
        <text x="579" y="111" textAnchor="middle" fill="#5B6777" fontSize="11.5">
          Flat pitch · zero smile
        </text>
      </svg>
    )
  }

  if (id === 'self-dep') {
    return (
      <svg className="oh-comic-svg" viewBox="0 0 700 192" fill="none" aria-hidden="true">
        <rect x="0" y="4" width="336" height="184" rx="14" fill="#F8FAFC" />
        <text x="22" y="30" fill="#64748B" fontSize="11.5" fontWeight="700">
          1. Kitchen reality
        </text>
        <rect x="86" y="112" width="76" height="46" rx="8" fill="#FFFFFF" stroke="#1B2D45" strokeWidth="2" />
        <rect x="102" y="96" width="44" height="18" rx="4" fill="#475569" stroke="#1B2D45" strokeWidth="2" />
        <path d="M114 88 C110 74, 124 72, 120 56" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M134 86 C130 72, 144 68, 138 52" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="242" cy="58" r="14" fill="#EEF4FF" stroke="#285BCC" strokeWidth="2" />
        <circle cx="242" cy="58" r="4" fill="#285BCC" />
        <text x="242" y="88" textAnchor="middle" fill="#285BCC" fontSize="11.5" fontWeight="700">
          BEEP! BEEP!
        </text>

        <rect x="364" y="4" width="336" height="184" rx="14" fill="#EEF4FF" />
        <text x="386" y="30" fill="#285BCC" fontSize="11.5" fontWeight="700">
          2. Warm self-deprecation
        </text>
        <circle cx="428" cy="98" r="19" fill="#DBEAFE" stroke="#1B2D45" strokeWidth="2" />
        <circle cx="422" cy="95" r="1.8" fill="#1B2D45" />
        <circle cx="434" cy="95" r="1.8" fill="#1B2D45" />
        <path d="M421 104 Q428 111 435 104" stroke="#1B2D45" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M406 158 C408 130, 416 120, 428 120 C440 120, 448 130, 450 158"
          fill="#60A5FA"
          stroke="#1B2D45"
          strokeWidth="2"
        />
        <rect x="468" y="54" width="210" height="84" rx="14" fill="#FFFFFF" />
        <text x="484" y="80" fill="#1B2D45" fontSize="14" fontWeight="700">
          “I tried to cook and
        </text>
        <text x="484" y="100" fill="#1B2D45" fontSize="14" fontWeight="700">
          the fire alarm agreed
        </text>
        <text x="484" y="120" fill="#1B2D45" fontSize="14" fontWeight="700">
          with my method.”
        </text>
      </svg>
    )
  }

  return (
    <svg className="oh-comic-svg" viewBox="0 0 700 192" fill="none" aria-hidden="true">
      <rect x="0" y="4" width="336" height="184" rx="14" fill="#EEF4FF" />
      <text x="22" y="30" fill="#285BCC" fontSize="11.5" fontWeight="700">
        With a close friend · Warm tease
      </text>
      <circle cx="68" cy="98" r="18" fill="#DBEAFE" stroke="#1B2D45" strokeWidth="2" />
      <path d="M61 103 Q68 110 75 103" stroke="#1B2D45" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M48 156 C50 128, 58 118, 68 118 C78 118, 86 128, 88 156"
        fill="#285BCC"
        stroke="#1B2D45"
        strokeWidth="2"
      />
      <rect x="104" y="56" width="214" height="80" rx="14" fill="#FFFFFF" />
      <text x="118" y="82" fill="#1B2D45" fontSize="13.5" fontWeight="700">
        “Should I tell them
      </text>
      <text x="118" y="101" fill="#1B2D45" fontSize="13.5" fontWeight="700">
        you’ll arrive tomorrow?”
      </text>
      <text x="118" y="122" fill="#285BCC" fontSize="11.5" fontWeight="600">
        Both laugh · shared history
      </text>

      <rect x="364" y="4" width="336" height="184" rx="14" fill="#F8FAFC" />
      <text x="386" y="30" fill="#475569" fontSize="11.5" fontWeight="700">
        With a new client or boss · Misfire
      </text>
      <circle cx="420" cy="98" r="18" fill="#E2E8F0" stroke="#1B2D45" strokeWidth="2" />
      <line x1="413" y1="105" x2="427" y2="105" stroke="#1B2D45" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M400 156 C402 128, 410 118, 420 118 C430 118, 438 128, 440 156"
        fill="#64748B"
        stroke="#1B2D45"
        strokeWidth="2"
      />
      <rect x="456" y="56" width="222" height="80" rx="14" fill="#FFFFFF" />
      <text x="470" y="82" fill="#1B2D45" fontSize="13.5" fontWeight="700">
        Exact same words...
      </text>
      <text x="470" y="103" fill="#334155" fontSize="12.5" fontWeight="650">
        Sounds passive-aggressive
      </text>
      <text x="470" y="122" fill="#64748B" fontSize="11.5">
        Relationship decides the meaning
      </text>
    </svg>
  )
}

export function UsDialectMapSvg({ activeId, onSelect }) {
  const regions = [
    {
      id: 'west',
      label: 'West',
      sub: 'hella · the 405',
      baseFill: '#F8FAFC',
      d: 'M44 38 L220 38 L234 158 L214 246 L112 238 L66 182 L40 110 Z',
      tx: 134,
      ty: 140,
    },
    {
      id: 'midwest',
      label: 'Midwest',
      sub: 'Ope! · pop',
      baseFill: '#F1F5F9',
      d: 'M220 38 L454 38 L478 116 L436 172 L234 158 Z',
      tx: 346,
      ty: 106,
    },
    {
      id: 'south',
      label: 'South',
      sub: "y'all · fixin' to",
      baseFill: '#F4F7FC',
      d: 'M234 158 L436 172 L548 170 L560 278 L496 300 L452 250 L354 268 L310 310 L214 246 Z',
      tx: 376,
      ty: 226,
    },
    {
      id: 'mid-atlantic',
      label: 'Mid-Atlantic',
      sub: 'yinz · jawn · hoagie',
      baseFill: '#F8FAFC',
      d: 'M436 172 L478 116 L580 116 L594 166 L548 170 Z',
      tx: 520,
      ty: 142,
    },
    {
      id: 'northeast',
      label: 'Northeast',
      sub: 'wicked · bodega',
      baseFill: '#F1F5F9',
      d: 'M478 116 L526 56 L616 24 L656 76 L604 122 L580 116 Z',
      tx: 576,
      ty: 78,
    },
    {
      id: 'general',
      label: 'General American',
      sub: 'Broadcast & nationwide norm',
      baseFill: '#F4F7FC',
      d: 'M40 272 L252 272 Q262 272 262 282 L262 322 Q262 332 252 332 L40 332 Q30 332 30 322 L30 282 Q30 272 40 272 Z',
      tx: 146,
      ty: 298,
    },
  ]

  return (
    <svg
      className="oh-us-map-svg"
      viewBox="0 0 700 344"
      fill="none"
      role="img"
      aria-label="Stylized map of six American English varieties including General American"
    >
      {regions.map((r) => {
        const active = activeId === r.id
        return (
          <g
            key={r.id}
            className="oh-map-region"
            role="button"
            tabIndex={0}
            aria-pressed={active}
            onClick={() => onSelect(r.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(r.id)
              }
            }}
          >
            <path
              d={r.d}
              fill={active ? '#EEF4FF' : r.baseFill}
              stroke={active ? '#285BCC' : '#CBD5E1'}
              strokeWidth={active ? 2.8 : 1.6}
              strokeLinejoin="round"
            />
            <text
              x={r.tx}
              y={r.ty}
              textAnchor="middle"
              fill={active ? '#285BCC' : '#1B2D45'}
              fontSize={r.id === 'mid-atlantic' ? '12' : '13'}
              fontWeight="750"
            >
              {r.label}
            </text>
            <text
              x={r.tx}
              y={r.ty + 16}
              textAnchor="middle"
              fill={active ? '#1B2D45' : '#5B6777'}
              fontSize="11"
              fontWeight="500"
            >
              {r.sub}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function DiffusionCurveSvg() {
  return (
    <svg viewBox="0 0 760 185" fill="none" aria-hidden="true">
      <line x1="48" y1="146" x2="720" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
      <path
        d="M52 142 C180 140, 260 132, 340 94 C410 60, 480 34, 590 32 L706 32"
        stroke="#285BCC"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M476 44 C548 56, 616 116, 706 138"
        stroke="#94A3B8"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      <circle cx="98" cy="140" r="6" fill="#60A5FA" />
      <text x="98" y="168" textAnchor="middle" fill="#4B5E76" fontSize="11.5" fontWeight="650">
        Innovation
      </text>

      <circle cx="272" cy="118" r="6" fill="#3B82F6" />
      <text x="272" y="168" textAnchor="middle" fill="#4B5E76" fontSize="11.5" fontWeight="650">
        Early adopters
      </text>

      <circle cx="386" cy="70" r="6" fill="#285BCC" />
      <text x="386" y="168" textAnchor="middle" fill="#285BCC" fontSize="11.5" fontWeight="750">
        Viral tipping point
      </text>

      <circle cx="670" cy="32" r="6" fill="#285BCC" />
      <text x="670" y="20" textAnchor="middle" fill="#1B2D45" fontSize="11.5" fontWeight="700">
        Stabilizes (podcast, selfie)
      </text>

      <circle cx="670" cy="130" r="5.5" fill="#64748B" />
      <text x="670" y="168" textAnchor="middle" fill="#64748B" fontSize="11.5" fontWeight="700">
        Peaks &amp; fades
      </text>
    </svg>
  )
}

export function PitchContourSvg({ contour }) {
  const paths = {
    falling: 'M14 14 C60 14, 130 22, 226 36',
    flat: 'M14 28 L226 28',
    rising: 'M14 34 C80 34, 150 26, 226 10',
    scoop: 'M14 18 C75 34, 135 16, 226 34',
  }
  const colors = {
    falling: '#285BCC',
    flat: '#64748B',
    rising: '#285BCC',
    scoop: '#475569',
  }
  return (
    <svg className="oh-pitch-svg" viewBox="0 0 240 44" fill="none" aria-hidden="true">
      <line x1="12" y1="22" x2="228" y2="22" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
      <path
        d={paths[contour] || paths.falling}
        stroke={colors[contour] || '#285BCC'}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ProxemicsSvg() {
  return (
    <svg viewBox="0 0 740 215" fill="none" aria-hidden="true">
      <circle cx="154" cy="108" r="92" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
      <circle cx="154" cy="108" r="64" fill="#F1F5FB" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="154" cy="108" r="38" fill="#EEF4FF" stroke="#93C5FD" strokeWidth="1.5" />
      <circle cx="154" cy="108" r="16" fill="#285BCC" />
      <text x="154" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="750">
        YOU
      </text>

      {[
        {
          y: 40,
          color: '#285BCC',
          title: 'Intimate (0 - 1.5 ft / < 45 cm)',
          desc: 'Close family, partners, quiet private talk. Stepping here uninvited feels startling.',
        },
        {
          y: 86,
          color: '#3B82F6',
          title: 'Personal (1.5 - 4 ft / 45 - 120 cm)',
          desc: "Friends and casual conversation. Roughly an arm's length.",
        },
        {
          y: 132,
          color: '#64748B',
          title: 'Social & Office (4 - 12 ft / 1.2 - 3.6 m)',
          desc: 'New acquaintances, coworkers, and everyday service chats.',
        },
        {
          y: 178,
          color: '#94A3B8',
          title: 'Public (12+ ft / 3.6+ m)',
          desc: 'Lectures, presentations, and speaking across a room.',
        },
      ].map((z) => (
        <g key={z.title}>
          <circle cx="288" cy={z.y - 4} r="5.5" fill={z.color} />
          <text x="304" y={z.y} fill="#1B2D45" fontSize="13.5" fontWeight="700">
            {z.title}
          </text>
          <text x="304" y={z.y + 18} fill="#5B6777" fontSize="12.5">
            {z.desc}
          </text>
        </g>
      ))}
    </svg>
  )
}
