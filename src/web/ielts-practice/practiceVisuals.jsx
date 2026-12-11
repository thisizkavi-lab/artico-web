/**
 * Artico IELTS Practice & Simulation Custom SVG Visuals
 * Crisp, data-accurate, high-contrast vector maps, charts, and process diagrams
 * shared across Practice Workbooks and the CD-IELTS Exam Simulator.
 */

import React from 'react'

export function KestrelBotanicMapSvg() {
  return (
    <figure className="ie-visual-fig">
      <svg viewBox="0 0 640 356" width="100%" role="img" aria-label="Site map of Kestrel Botanic Conservatory with compass rose, Main Gate at south, Central Pond, Tea Pavilion, and lettered locations A to F">
        <rect x="0" y="0" width="640" height="356" rx="8" fill="#fbfaf7" />
        {/* Compass Rose */}
        <g transform="translate(592, 48)">
          <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#b9c6c2" strokeWidth="1.5" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#285bcc" strokeWidth="1.5" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#7d8d90" strokeWidth="1" />
          <polygon points="0,-16 -4,-7 4,-7" fill="#285bcc" />
          <text x="0" y="-25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#285bcc">N</text>
          <text x="27" y="4" textAnchor="middle" fontSize="10" fill="#5b696d">E</text>
          <text x="-27" y="4" textAnchor="middle" fontSize="10" fill="#5b696d">W</text>
          <text x="0" y="34" textAnchor="middle" fontSize="10" fill="#5b696d">S</text>
        </g>

        {/* Outer Boundary */}
        <rect x="40" y="24" width="504" height="292" rx="8" fill="#ffffff" stroke="#263b3b" strokeWidth="2" />

        {/* Clean Perimeter Gravel Footpath Loop (does not cross any building box) */}
        <path
          d="M 292 316 L 292 232 M 292 236 L 154 236 L 154 102 L 408 102 L 408 236 L 292 236"
          fill="none"
          stroke="#dfe6e2"
          strokeWidth="12"
          strokeLinejoin="round"
        />

        {/* Central Pond */}
        <ellipse cx="282" cy="170" rx="74" ry="40" fill="#e5f1fb" stroke="#285bcc" strokeWidth="1.8" />
        <text x="282" y="174" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d448f">Central Pond</text>

        {/* Tea Pavilion (east side of entrance, immediately on the right inside Main Gate) */}
        <rect x="336" y="250" width="114" height="44" rx="5" fill="#fdf4ea" stroke="#b86b2c" strokeWidth="1.5" />
        <text x="393" y="276" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#8b4a16">Tea Pavilion</text>

        {/* Spot A: strictly SOUTH of the westbound gravel footpath (walker's LEFT when heading west!) */}
        <rect x="166" y="250" width="84" height="44" rx="5" fill="#eef3fc" stroke="#285bcc" strokeWidth="1.8" />
        <text x="208" y="277" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f3a6d">A</text>

        {/* Spot B: north along western edge */}
        <rect x="56" y="144" width="82" height="58" rx="5" fill="#eef3fc" stroke="#285bcc" strokeWidth="1.8" />
        <text x="97" y="178" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f3a6d">B</text>

        {/* Spot C: far north-west corner */}
        <rect x="56" y="36" width="96" height="54" rx="5" fill="#eef3fc" stroke="#285bcc" strokeWidth="1.8" />
        <text x="104" y="68" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f3a6d">C</text>

        {/* Spot D: northern wall directly behind Central Pond */}
        <rect x="206" y="36" width="152" height="52" rx="5" fill="#eef3fc" stroke="#285bcc" strokeWidth="1.8" />
        <text x="282" y="67" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f3a6d">D</text>

        {/* Spot E: north-east corner */}
        <rect x="424" y="36" width="102" height="54" rx="5" fill="#eef3fc" stroke="#285bcc" strokeWidth="1.8" />
        <text x="475" y="68" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f3a6d">E</text>

        {/* Spot F: midway down eastern path overlooking pond */}
        <rect x="424" y="144" width="102" height="58" rx="5" fill="#eef3fc" stroke="#285bcc" strokeWidth="1.8" />
        <text x="475" y="178" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f3a6d">F</text>

        {/* Main Gate (South) */}
        <rect x="234" y="306" width="116" height="24" rx="5" fill="#285bcc" />
        <text x="292" y="322" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">Main Gate (South)</text>
      </svg>
      <figcaption>Kestrel Botanic Conservatory grounds. Stand at the Main Gate facing north and match each named feature to letters A through F.</figcaption>
    </figure>
  )
}

export function SolarBatteryBarSvg() {
  const states = [
    { name: 'Southland', v19: 14, v24: 46 },
    { name: 'Queensland', v19: 19, v24: 39 },
    { name: 'Victoria', v19: 9, v24: 34 },
    { name: 'Tasmania', v19: 6, v24: 15 },
  ]
  const yOf = (v) => 220 - v * 3.4
  return (
    <figure className="ie-visual-fig">
      <svg viewBox="0 0 600 280" width="100%" role="img" aria-label="Grouped bar chart comparing home battery storage installations per 1000 dwellings in four fictional states in 2019 and 2024">
        <rect x="0" y="0" width="600" height="280" rx="8" fill="#ffffff" />
        <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#1f3033">
          Home solar-battery systems installed (per 1,000 dwellings, 2019 vs. 2024 · fictional data)
        </text>
        {[0, 10, 20, 30, 40, 50].map((t) => (
          <g key={t}>
            <line x1="56" y1={yOf(t)} x2="565" y2={yOf(t)} stroke="#e8eeec" strokeWidth="1" />
            <text x="48" y={yOf(t) + 4} textAnchor="end" fontSize="11" fill="#5e6d71">{t}</text>
          </g>
        ))}
        {states.map((s, idx) => {
          const cx = 122 + idx * 124
          return (
            <g key={s.name}>
              <rect x={cx - 32} y={yOf(s.v19)} width="28" height={220 - yOf(s.v19)} rx="3" fill="#92addf" />
              <text x={cx - 18} y={yOf(s.v19) - 6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3a5282">{s.v19}</text>
              <rect x={cx + 4} y={yOf(s.v24)} width="28" height={220 - yOf(s.v24)} rx="3" fill="#285bcc" />
              <text x={cx + 18} y={yOf(s.v24) - 6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d448f">{s.v24}</text>
              <text x={cx} y="242" textAnchor="middle" fontSize="11.5" fontWeight="650" fill="#24363a">{s.name}</text>
            </g>
          )
        })}
        <g transform="translate(58, 260)">
          <rect x="0" y="-8" width="12" height="10" rx="2" fill="#92addf" />
          <text x="18" y="1" fontSize="11" fill="#24363a">2019</text>
          <rect x="76" y="-8" width="12" height="10" rx="2" fill="#285bcc" />
          <text x="94" y="1" fontSize="11" fill="#24363a">2024</text>
        </g>
      </svg>
    </figure>
  )
}

export function PortRedevMapSvg() {
  return (
    <figure className="ie-visual-fig">
      <svg viewBox="0 0 640 286" width="100%" role="img" aria-label="Before and after maps comparing Northgate Harbour in 2005 and 2025 with North compass indicator">
        <rect x="0" y="0" width="640" height="286" rx="8" fill="#fbfaf7" />
        {/* 2005 Panel */}
        <g transform="translate(16, 18)">
          <rect x="0" y="0" width="296" height="248" rx="6" fill="#ffffff" stroke="#cfd8d6" strokeWidth="1.5" />
          <text x="14" y="24" fontSize="13" fontWeight="750" fill="#1f3033">Northgate Harbour (2005)</text>
          {/* Compact North Arrow */}
          <g transform="translate(274, 20)">
            <line x1="0" y1="8" x2="0" y2="-6" stroke="#285bcc" strokeWidth="1.5" />
            <polygon points="0,-10 -3.5,-4 3.5,-4" fill="#285bcc" />
            <text x="-12" y="4" fontSize="9.5" fontWeight="700" fill="#285bcc">N</text>
          </g>
          <rect x="12" y="182" width="272" height="54" rx="4" fill="#dcecfb" />
          <text x="148" y="214" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#24508c">Harbour Basin (Cargo Ships)</text>
          <rect x="20" y="42" width="112" height="52" rx="4" fill="#ebe7e0" stroke="#7d776f" />
          <text x="76" y="72" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#3b3833">Timber Yard</text>
          <rect x="150" y="42" width="126" height="52" rx="4" fill="#ebe7e0" stroke="#7d776f" />
          <text x="213" y="72" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#3b3833">Coal Storage Sheds</text>
          <rect x="20" y="114" width="136" height="48" rx="4" fill="#f3eee6" stroke="#7d776f" />
          <text x="88" y="142" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#3b3833">Freight Rail Sidings</text>
          <rect x="176" y="114" width="100" height="48" rx="4" fill="#e5ece8" stroke="#466e5a" />
          <text x="226" y="142" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#275d3c">Customs House</text>
        </g>
        {/* 2025 Panel */}
        <g transform="translate(328, 18)">
          <rect x="0" y="0" width="296" height="248" rx="6" fill="#ffffff" stroke="#cfd8d6" strokeWidth="1.5" />
          <text x="14" y="24" fontSize="13" fontWeight="750" fill="#1f3033">Northgate Harbour (2025)</text>
          <g transform="translate(274, 20)">
            <line x1="0" y1="8" x2="0" y2="-6" stroke="#285bcc" strokeWidth="1.5" />
            <polygon points="0,-10 -3.5,-4 3.5,-4" fill="#285bcc" />
            <text x="-12" y="4" fontSize="9.5" fontWeight="700" fill="#285bcc">N</text>
          </g>
          <rect x="12" y="182" width="272" height="54" rx="4" fill="#dcecfb" />
          <rect x="64" y="172" width="60" height="28" rx="3" fill="#285bcc" />
          <text x="94" y="190" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">Ferry Pier</text>
          <text x="198" y="214" textAnchor="middle" fontSize="11" fontWeight="700" fill="#24508c">Public Marina</text>
          <rect x="20" y="42" width="112" height="52" rx="4" fill="#eaf5ee" stroke="#275d3c" />
          <text x="76" y="72" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#275d3c">Riverside Park</text>
          <rect x="150" y="42" width="126" height="52" rx="4" fill="#eef3fc" stroke="#285bcc" />
          <text x="213" y="72" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#1d448f">Apartments &amp; Shops</text>
          <rect x="20" y="114" width="136" height="48" rx="4" fill="#fdf6ec" stroke="#b86b2c" />
          <text x="88" y="142" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#8b4a16">Pedestrian Promenade</text>
          <rect x="176" y="114" width="100" height="48" rx="4" fill="#e5ece8" stroke="#466e5a" />
          <text x="226" y="137" textAnchor="middle" fontSize="10" fontWeight="650" fill="#275d3c">Maritime Museum</text>
          <text x="226" y="151" textAnchor="middle" fontSize="9" fill="#466e5a">(preserved building)</text>
        </g>
      </svg>
    </figure>
  )
}

export function GeothermalProcessSvg() {
  const stages = [
    { x: 24, y: 38, n: '1. Injection Well', lines: ['Cold water pumped', '4 km underground'] },
    { x: 222, y: 38, n: '2. Hot Rock Zone', lines: ['Water heated to 190°C', 'in fractured granite'] },
    { x: 420, y: 38, n: '3. Production Well', lines: ['Pressurised hot brine', 'rises to the surface'] },
    { x: 420, y: 152, n: '4. Heat Exchanger', lines: ['Heat transfers to', 'secondary working fluid'] },
    { x: 222, y: 152, n: '5. Vapour Turbine', lines: ['Expanding vapour spins', 'generator blades'] },
    { x: 24, y: 152, n: '6. Cooling Condenser', lines: ['Cooled fluid condenses;', 'closed loop repeats'] },
  ]
  return (
    <figure className="ie-visual-fig">
      <svg viewBox="0 0 620 248" width="100%" role="img" aria-label="Six-stage closed-loop geothermal binary power plant process diagram">
        <rect x="0" y="0" width="620" height="248" rx="8" fill="#fbfaf7" />
        <text x="24" y="22" fontSize="12" fontWeight="700" fill="#1f3033">Closed-Loop Binary Geothermal Power Generation (6 Stages)</text>
        {/* Connecting loop paths + arrowheads */}
        <path d="M 196 74 L 216 74 M 394 74 L 414 74 M 506 110 L 506 144 M 420 188 L 400 188 M 222 188 L 202 188 M 110 152 L 110 118" stroke="#285bcc" strokeWidth="2.2" fill="none" />
        <polygon points="222,74 214,69 214,79" fill="#285bcc" />
        <polygon points="420,74 412,69 412,79" fill="#285bcc" />
        <polygon points="506,151 501,143 511,143" fill="#285bcc" />
        <polygon points="394,188 402,183 402,193" fill="#285bcc" />
        <polygon points="196,188 204,183 204,193" fill="#285bcc" />
        <polygon points="110,111 105,119 115,119" fill="#285bcc" />
        {stages.map((st) => (
          <g key={st.n} transform={`translate(${st.x}, ${st.y})`}>
            <rect x="0" y="0" width="172" height="72" rx="7" fill="#ffffff" stroke="#b6c6c2" strokeWidth="1.5" />
            <text x="12" y="25" fontSize="11.5" fontWeight="750" fill="#1d448f">{st.n}</text>
            <text x="12" y="45" fontSize="10.2" fill="#3a4a4e">{st.lines[0]}</text>
            <text x="12" y="60" fontSize="10.2" fill="#3a4a4e">{st.lines[1]}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

export function PiePairEnergySvg() {
  // Circumference for r=52 is 2 * pi * 52 = 326.73
  return (
    <figure className="ie-visual-fig">
      <svg viewBox="0 0 600 278" width="100%" role="img" aria-label="Two donut charts comparing municipal waste disposal shares in Verdale in 2010 and 2025">
        <rect x="0" y="0" width="600" height="278" rx="8" fill="#ffffff" />
        <text x="20" y="22" fontSize="12.5" fontWeight="700" fill="#1f3033">Municipal Waste Disposal in Verdale (% share, 2010 vs. 2025 · fictional data)</text>
        {/* 2010: Landfill 60% (196.0), Recycling 20% (65.3), Compost 12% (39.2), Incineration 8% (26.1) */}
        <g transform="translate(150, 124)">
          <circle r="52" fill="none" stroke="#b84a14" strokeWidth="36" strokeDasharray="196.0 326.7" transform="rotate(-90)" />
          <circle r="52" fill="none" stroke="#285bcc" strokeWidth="36" strokeDasharray="65.3 326.7" strokeDashoffset="-196.0" transform="rotate(-90)" />
          <circle r="52" fill="none" stroke="#275d3c" strokeWidth="36" strokeDasharray="39.2 326.7" strokeDashoffset="-261.3" transform="rotate(-90)" />
          <circle r="52" fill="none" stroke="#859294" strokeWidth="36" strokeDasharray="26.2 326.7" strokeDashoffset="-300.5" transform="rotate(-90)" />
          <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="750" fill="#1f3033">2010</text>
          <text x="0" y="92" textAnchor="middle" fontSize="10.5" fill="#425357">Landfill 60% · Recycl. 20% · Compost 12% · Incin. 8%</text>
        </g>
        {/* 2025: Landfill 24% (78.4), Recycling 43% (140.5), Compost 22% (71.9), Incineration 11% (35.9) */}
        <g transform="translate(450, 124)">
          <circle r="52" fill="none" stroke="#b84a14" strokeWidth="36" strokeDasharray="78.4 326.7" transform="rotate(-90)" />
          <circle r="52" fill="none" stroke="#285bcc" strokeWidth="36" strokeDasharray="140.5 326.7" strokeDashoffset="-78.4" transform="rotate(-90)" />
          <circle r="52" fill="none" stroke="#275d3c" strokeWidth="36" strokeDasharray="71.9 326.7" strokeDashoffset="-218.9" transform="rotate(-90)" />
          <circle r="52" fill="none" stroke="#859294" strokeWidth="36" strokeDasharray="35.9 326.7" strokeDashoffset="-290.8" transform="rotate(-90)" />
          <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="750" fill="#1f3033">2025</text>
          <text x="0" y="92" textAnchor="middle" fontSize="10.5" fill="#425357">Landfill 24% · Recycl. 43% · Compost 22% · Incin. 11%</text>
        </g>
        {/* 4-Swatch Colour Legend */}
        <g transform="translate(76, 254)">
          <rect x="0" y="-9" width="12" height="12" rx="2" fill="#b84a14" />
          <text x="18" y="1" fontSize="11" fill="#1f3033">Landfill</text>
          <rect x="108" y="-9" width="12" height="12" rx="2" fill="#285bcc" />
          <text x="126" y="1" fontSize="11" fill="#1f3033">Recycling</text>
          <rect x="228" y="-9" width="12" height="12" rx="2" fill="#275d3c" />
          <text x="246" y="1" fontSize="11" fill="#1f3033">Composting</text>
          <rect x="356" y="-9" width="12" height="12" rx="2" fill="#859294" />
          <text x="374" y="1" fontSize="11" fill="#1f3033">Incineration</text>
        </g>
      </svg>
    </figure>
  )
}

export function PracticeVisual({ visualId }) {
  switch (visualId) {
    case 'kestrel-botanic-map':
      return <KestrelBotanicMapSvg />
    case 'solar-battery-bar':
      return <SolarBatteryBarSvg />
    case 'port-redev-map':
      return <PortRedevMapSvg />
    case 'geothermal-process':
      return <GeothermalProcessSvg />
    case 'pie-pair-waste':
      return <PiePairEnergySvg />
    default:
      return null
  }
}
