#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Generates crisp, text-free, 4:3 editorial scene plates for Part 1 Photographs
// complementing the photorealistic .jpg photographs. Every visual detail is
// constructed to verify unambiguous Part 1 statements (action vs stative vs 0-person).

const OUT_DIR = resolve(process.cwd(), 'public/assets/toeic/part1')
mkdirSync(OUT_DIR, { recursive: true })

function wrapSvg(body: string, bgTop = '#e8eff7', bgBottom = '#f6f8fb'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="100%" stop-color="${bgBottom}"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  ${body}
</svg>`
}

const PLATES: Record<string, string> = {
  // 0-person empty conference hall: chairs neatly arranged in rows facing a podium
  'p1-study-02.svg': wrapSvg(`
    <!-- Back wall & tall sunlit windows -->
    <rect x="0" y="0" width="800" height="330" fill="#eef2f6"/>
    <rect x="0" y="330" width="800" height="270" fill="#d9cbb8"/>
    <polygon points="0,330 800,330 800,600 0,600" fill="#cbb9a1" opacity="0.55"/>
    <!-- Tall windows right wall -->
    ${[490, 585, 680].map((x) => `
      <rect x="${x}" y="42" width="76" height="238" rx="4" fill="#cfe2f5" stroke="#8a9aad" stroke-width="4"/>
      <line x1="${x + 38}" y1="42" x2="${x + 38}" y2="280" stroke="#8a9aad" stroke-width="3"/>
      <line x1="${x}" y1="160" x2="${x + 76}" y2="160" stroke="#8a9aad" stroke-width="3"/>
      <polygon points="${x},280 ${x + 76},280 ${x - 70},470 ${x - 140},470" fill="#ffffff" opacity="0.22"/>
    `).join('')}
    <!-- Front wooden podium (empty, zero people) -->
    <rect x="115" y="198" width="94" height="145" rx="6" fill="#6f4e37"/>
    <polygon points="103,198 221,198 209,182 115,182" fill="#8b6548"/>
    <rect x="155" y="160" width="4" height="24" fill="#3a4552"/>
    <ellipse cx="157" cy="158" rx="7" ry="4" fill="#2c3642"/>
    <!-- Projection screen on front wall -->
    <rect x="85" y="52" width="290" height="118" rx="4" fill="#ffffff" stroke="#b8c4d1" stroke-width="3"/>
    <!-- Rows of neatly arranged wooden chairs facing the podium -->
    ${[0, 1, 2].map((row) => {
      const y = 355 + row * 72
      return [0, 1, 2, 3, 4].map((col) => {
        const x = 265 + col * 92 - row * 16
        return `
          <g transform="translate(${x},${y})">
            <rect x="6" y="42" width="6" height="34" fill="#5b402c"/>
            <rect x="44" y="42" width="6" height="34" fill="#5b402c"/>
            <rect x="4" y="34" width="48" height="12" rx="3" fill="#254878"/>
            <rect x="38" y="0" width="14" height="38" rx="4" fill="#1e3c66"/>
          </g>`
      }).join('')
    }).join('')}
  `, '#e9eef4', '#dfe5ec'),

  // Group meeting with blueprints, background potted plant by glass doors, coats on rack
  'p1-study-03.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="345" fill="#f1f4f8"/>
    <rect x="0" y="345" width="800" height="255" fill="#cfd6de"/>
    <!-- Glass sliding doors in background -->
    <rect x="380" y="40" width="320" height="295" fill="#d9eaf7" stroke="#8093a8" stroke-width="5"/>
    <line x1="540" y1="40" x2="540" y2="335" stroke="#8093a8" stroke-width="5"/>
    <rect x="526" y="175" width="6" height="44" rx="2" fill="#4f6075"/>
    <!-- Large potted plant beside glass doors -->
    <polygon points="718,335 768,335 760,278 726,278" fill="#a8643e"/>
    <ellipse cx="743" cy="242" rx="34" ry="44" fill="#2d6e52"/>
    <ellipse cx="722" cy="252" rx="22" ry="30" fill="#3b8766"/>
    <ellipse cx="764" cy="250" rx="20" ry="28" fill="#255d45"/>
    <!-- Wooden coat rack on left wall with two hanging dark coats -->
    <line x1="88" y1="115" x2="88" y2="340" stroke="#6f4e37" stroke-width="7"/>
    <line x1="60" y1="340" x2="116" y2="340" stroke="#6f4e37" stroke-width="6"/>
    <path d="M88,136 C68,144 58,215 62,272 L90,272 Z" fill="#27364c"/>
    <path d="M88,136 C108,146 118,210 114,264 L88,264 Z" fill="#3a4c66"/>
    <!-- Three seated colleagues around conference table -->
    <!-- Left colleague -->
    <circle cx="235" cy="222" r="24" fill="#d9a684"/>
    <path d="M210,218 C212,192 258,192 258,218 Z" fill="#242c37"/>
    <path d="M192,340 C192,265 278,265 278,340 Z" fill="#1e3c66"/>
    <!-- Center colleague -->
    <circle cx="400" cy="212" r="24" fill="#e5b899"/>
    <path d="M374,210 C376,184 426,184 426,214 Z" fill="#4d3423"/>
    <path d="M352,338 C352,258 448,258 448,338 Z" fill="#1b6b63"/>
    <!-- Right colleague -->
    <circle cx="565" cy="222" r="24" fill="#c99370"/>
    <path d="M540,216 C542,190 588,190 588,216 Z" fill="#1f252d"/>
    <path d="M522,340 C522,265 608,265 608,340 Z" fill="#46576e"/>
    <!-- Conference table with open architectural blueprints -->
    <polygon points="150,342 650,342 715,520 85,520" fill="#c49a6c" stroke="#9e764d" stroke-width="4"/>
    <polygon points="275,365 535,365 560,468 250,468" fill="#eef6ff" stroke="#1b3a6b" stroke-width="2.5"/>
    <rect x="295" y="384" width="120" height="62" fill="none" stroke="#2c5ca0" stroke-width="2"/>
    <line x1="295" y1="415" x2="415" y2="415" stroke="#2c5ca0" stroke-width="1.5"/>
    <circle cx="478" cy="415" r="28" fill="none" stroke="#2c5ca0" stroke-width="2"/>
  `, '#eaf0f6', '#dfe6ee'),

  // Empty waterfront cafe patio overlooking harbor with moored sailboats (0 people)
  'p1-study-04.svg': wrapSvg(`
    <!-- Sky and calm harbor water -->
    <rect x="0" y="0" width="800" height="190" fill="#cde4f7"/>
    <rect x="0" y="190" width="800" height="150" fill="#5e96c2"/>
    <rect x="0" y="210" width="800" height="6" fill="#7cb1d9" opacity="0.5"/>
    <rect x="0" y="260" width="800" height="6" fill="#7cb1d9" opacity="0.45"/>
    <!-- Distant pier & moored white sailboats -->
    <rect x="40" y="232" width="440" height="14" fill="#826348"/>
    ${[110, 235, 365].map((x) => `
      <g transform="translate(${x},165)">
        <line x1="26" y1="0" x2="26" y2="62" stroke="#ffffff" stroke-width="3"/>
        <polygon points="26,5 54,50 26,50" fill="#ffffff" opacity="0.92"/>
        <path d="M0,58 L58,58 L48,72 L10,72 Z" fill="#f7f9fc" stroke="#2d496b" stroke-width="2"/>
      </g>
    `).join('')}
    <!-- Cafe patio terrace & railing -->
    <rect x="0" y="340" width="800" height="260" fill="#d9cbb7"/>
    <rect x="0" y="328" width="800" height="12" fill="#594635"/>
    ${[60, 180, 300, 420, 540, 660, 760].map((x) => `<rect x="${x}" y="335" width="8" height="32" fill="#594635"/>`).join('')}
    <!-- Three round wooden tables with open canvas patio umbrellas (0 people) -->
    ${[175, 420, 650].map((cx) => `
      <g>
        <line x1="${cx}" y1="255" x2="${cx}" y2="495" stroke="#5c422c" stroke-width="8"/>
        <path d="M${cx - 95},315 Q${cx},220 ${cx + 95},315 Z" fill="#f6f1e6" stroke="#b9a98f" stroke-width="3"/>
        <ellipse cx="${cx}" cy="445" rx="68" ry="22" fill="#9a6e47" stroke="#755031" stroke-width="3"/>
        <!-- Two empty chairs tucked around table -->
        <rect x="${cx - 90}" y="438" width="32" height="58" rx="4" fill="#46586e"/>
        <rect x="${cx + 58}" y="438" width="32" height="58" rx="4" fill="#46586e"/>
      </g>
    `).join('')}
  `, '#cbe3f7', '#dce8f2'),

  // Maintenance worker walking across courtyard carrying folded aluminum ladder under arm (NOT climbing!)
  'p1-prac-01.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="340" fill="#d9e8f5"/>
    <!-- Brick building facade -->
    <rect x="40" y="55" width="720" height="285" fill="#e5dfd5" stroke="#c3b9aa" stroke-width="3"/>
    ${[105, 255, 495, 635].map((x) => `<rect x="${x}" y="110" width="90" height="125" rx="3" fill="#bed4e8" stroke="#7d8f9e" stroke-width="4"/>`).join('')}
    <!-- Paved stone courtyard -->
    <rect x="0" y="340" width="800" height="260" fill="#c9cfd6"/>
    ${[400, 465, 530].map((y) => `<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="#b4bcc6" stroke-width="2"/>`).join('')}
    <!-- Walking maintenance worker carrying FOLDED ladder horizontally under arm -->
    <g transform="translate(340,210)">
      <circle cx="62" cy="36" r="24" fill="#d8a581"/>
      <path d="M38,30 C42,8 84,8 88,30 Z" fill="#1e3c66"/>
      <rect x="34" y="64" width="56" height="106" rx="12" fill="#1f6b63"/>
      <!-- Legs in mid-stride walking -->
      <line x1="50" y1="170" x2="26" y2="278" stroke="#2c3a4b" stroke-width="18" stroke-linecap="round"/>
      <line x1="74" y1="170" x2="104" y2="274" stroke="#2c3a4b" stroke-width="18" stroke-linecap="round"/>
      <!-- Horizontal folded aluminum stepladder tucked under right arm -->
      <rect x="-125" y="106" width="350" height="14" rx="4" fill="#9ba9b8" stroke="#5d6b7a" stroke-width="2.5"/>
      <rect x="-125" y="128" width="350" height="14" rx="4" fill="#b4c0cc" stroke="#5d6b7a" stroke-width="2.5"/>
      ${[-90, -35, 20, 75, 130, 185].map((rx) => `<rect x="${rx}" y="106" width="8" height="36" fill="#6f7e8e"/>`).join('')}
      <!-- Arm gripping ladder -->
      <path d="M74,84 L92,130" stroke="#1f6b63" stroke-width="16" stroke-linecap="round"/>
      <circle cx="94" cy="134" r="10" fill="#d8a581"/>
    </g>
  `),

  // Barista wiping stainless-steel espresso counter with cloth (NOT pouring coffee)
  'p1-prac-02.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="360" fill="#f3efe9"/>
    <!-- Subway tile backsplash -->
    ${[80, 140, 200, 260].map((y) => `<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="#dfd8ce" stroke-width="2"/>`).join('')}
    <!-- Espresso machine left (idle, no cup pouring) -->
    <rect x="95" y="185" width="190" height="175" rx="8" fill="#adb8c4" stroke="#647486" stroke-width="4"/>
    <rect x="115" y="210" width="150" height="45" rx="4" fill="#354457"/>
    <rect x="145" y="275" width="90" height="12" fill="#4d5d70"/>
    <!-- Barista in dark apron wiping counter with folded cloth -->
    <circle cx="485" cy="172" r="30" fill="#e2b494"/>
    <path d="M452,168 C456,132 518,132 520,174 Z" fill="#2c241f"/>
    <path d="M430,360 C430,224 542,224 542,360 Z" fill="#253548"/>
    <!-- Extended arm & cloth wiping the counter top -->
    <path d="M455,260 L375,342" stroke="#ffffff" stroke-width="22" stroke-linecap="round"/>
    <circle cx="372" cy="346" r="13" fill="#e2b494"/>
    <rect x="330" y="346" width="64" height="18" rx="6" fill="#edf6f5" stroke="#176963" stroke-width="2.5"/>
    <!-- Shiny stainless counter -->
    <rect x="0" y="360" width="800" height="44" fill="#c7d1dc" stroke="#8595a6" stroke-width="3"/>
    <rect x="0" y="404" width="800" height="196" fill="#6f4f38"/>
  `),

  // Two warehouse workers actively loading brown cardboard boxes onto a wooden pallet
  'p1-prac-03.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="390" fill="#eceff3"/>
    <rect x="0" y="390" width="800" height="210" fill="#c6ccd4"/>
    <!-- Metal warehouse storage racks in back -->
    ${[60, 290, 520].map((x) => `
      <rect x="${x}" y="55" width="185" height="335" fill="none" stroke="#536478" stroke-width="8"/>
      <line x1="${x}" y1="165" x2="${x + 185}" y2="165" stroke="#536478" stroke-width="7"/>
      <line x1="${x}" y1="275" x2="${x + 185}" y2="275" stroke="#536478" stroke-width="7"/>
      <rect x="${x + 18}" y="95" width="65" height="65" fill="#c79b6b" stroke="#8f673f" stroke-width="2"/>
      <rect x="${x + 95}" y="105" width="72" height="55" fill="#d3a978" stroke="#8f673f" stroke-width="2"/>
      <rect x="${x + 25}" y="205" width="80" height="65" fill="#c79b6b" stroke="#8f673f" stroke-width="2"/>
    `).join('')}
    <!-- Wooden pallet foreground -->
    <rect x="265" y="485" width="270" height="28" fill="#a87e52" stroke="#6f4e2c" stroke-width="3"/>
    <rect x="285" y="410" width="95" height="75" fill="#cfa372" stroke="#8c643b" stroke-width="3"/>
    <rect x="390" y="410" width="105" height="75" fill="#d6ad7e" stroke="#8c643b" stroke-width="3"/>
    <!-- Worker 1 (left) actively lifting cardboard box onto pallet -->
    <circle cx="195" cy="242" r="24" fill="#d8a580"/>
    <rect x="166" y="272" width="58" height="108" rx="10" fill="#d9a422"/>
    <rect x="166" y="310" width="58" height="10" fill="#f6f9fb"/>
    <line x1="184" y1="380" x2="174" y2="495" stroke="#2c3a4b" stroke-width="18" stroke-linecap="round"/>
    <line x1="208" y1="380" x2="225" y2="495" stroke="#2c3a4b" stroke-width="18" stroke-linecap="round"/>
    <!-- Box being lifted mid-air by Worker 1 -->
    <rect x="230" y="305" width="94" height="72" fill="#cfa372" stroke="#8a6239" stroke-width="3"/>
    <line x1="215" y1="305" x2="245" y2="338" stroke="#1b3a6b" stroke-width="14" stroke-linecap="round"/>
    <!-- Worker 2 (right) placing box onto stack -->
    <circle cx="600" cy="242" r="24" fill="#e1b392"/>
    <rect x="572" y="272" width="58" height="108" rx="10" fill="#d9a422"/>
    <rect x="572" y="310" width="58" height="10" fill="#f6f9fb"/>
    <line x1="590" y1="380" x2="575" y2="495" stroke="#2c3a4b" stroke-width="18" stroke-linecap="round"/>
    <line x1="615" y1="380" x2="628" y2="495" stroke="#2c3a4b" stroke-width="18" stroke-linecap="round"/>
    <rect x="468" y="325" width="90" height="72" fill="#d6ad7e" stroke="#8a6239" stroke-width="3"/>
    <line x1="578" y1="308" x2="545" y2="345" stroke="#1b3a6b" stroke-width="14" stroke-linecap="round"/>
  `),

  // Empty bookstore interior: hardcover books stacked neatly on wooden display tables, pendant lamps overhead (0 people)
  'p1-prac-04.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="360" fill="#f4efe6"/>
    <rect x="0" y="360" width="800" height="240" fill="#c7a57c"/>
    <!-- Pendant lamps hanging from ceiling -->
    ${[210, 400, 590].map((cx) => `
      <line x1="${cx}" y1="0" x2="${cx}" y2="112" stroke="#2e3947" stroke-width="3"/>
      <path d="M${cx - 38},148 Q${cx},98 ${cx + 38},148 Z" fill="#233754"/>
      <ellipse cx="${cx}" cy="150" rx="22" ry="6" fill="#fdeca6"/>
    `).join('')}
    <!-- Tall wall bookshelves -->
    <rect x="55" y="170" width="690" height="185" fill="#7c573a"/>
    ${[215, 265, 315].map((y) => `
      <line x1="55" y1="${y}" x2="745" y2="${y}" stroke="#593c26" stroke-width="6"/>
      ${[75, 110, 148, 215, 250, 310, 355, 425, 470, 535, 590, 650, 695].map((bx, i) =>
        `<rect x="${bx}" y="${y - 36}" width="24" height="34" fill="${['#1b3a6b', '#176963', '#8c3b34', '#c99345'][i % 4]}"/>`
      ).join('')}
    `).join('')}
    <!-- Foreground wooden display table with neatly stacked hardcover books (0 people) -->
    <rect x="135" y="425" width="530" height="26" rx="4" fill="#8b603d"/>
    <rect x="165" y="451" width="18" height="115" fill="#6b482c"/>
    <rect x="617" y="451" width="18" height="115" fill="#6b482c"/>
    ${[185, 310, 435, 550].map((sx, idx) => `
      <rect x="${sx}" y="408" width="76" height="17" rx="2" fill="${['#1e3d6b', '#176963', '#7f3c38', '#3c5472'][idx]}"/>
      <rect x="${sx + 4}" y="391" width="68" height="17" rx="2" fill="#f7f4ec" stroke="#47586c" stroke-width="2"/>
      <rect x="${sx + 2}" y="374" width="72" height="17" rx="2" fill="${['#29528f', '#247f77', '#a64d47', '#4f6d91'][idx]}"/>
    `).join('')}
  `),

  // Two pedestrians standing with backs turned AWAY from storefront window
  'p1-prac-05.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="350" fill="#e6ecf3"/>
    <!-- Glass storefront display window right behind them -->
    <rect x="70" y="55" width="660" height="275" fill="#d3e5f5" stroke="#4d5d70" stroke-width="8"/>
    <rect x="160" y="215" width="90" height="90" fill="#ffffff" stroke="#8fa4ba" stroke-width="2"/>
    <rect x="520" y="195" width="110" height="110" fill="#ffffff" stroke="#8fa4ba" stroke-width="2"/>
    <!-- Wide stone sidewalk -->
    <rect x="0" y="350" width="800" height="250" fill="#c7cdd6"/>
    <!-- Two pedestrians FACING AWAY from shop window (facing outward toward viewer/street!) -->
    <!-- Pedestrian 1 (left) -->
    <g transform="translate(270,195)">
      <circle cx="52" cy="34" r="24" fill="#dfae8b"/>
      <circle cx="44" cy="30" r="3" fill="#1e2835"/>
      <circle cx="60" cy="30" r="3" fill="#1e2835"/>
      <path d="M44,44 Q52,49 60,44" fill="none" stroke="#7d4a35" stroke-width="2.5"/>
      <path d="M24,30 C28,4 78,4 80,30 Z" fill="#2c241f"/>
      <path d="M18,225 L26,64 L78,64 L86,225 Z" fill="#254472"/>
      <line x1="38" y1="225" x2="38" y2="305" stroke="#222d3a" stroke-width="16" stroke-linecap="round"/>
      <line x1="66" y1="225" x2="66" y2="305" stroke="#222d3a" stroke-width="16" stroke-linecap="round"/>
    </g>
    <!-- Pedestrian 2 (right) -->
    <g transform="translate(425,202)">
      <circle cx="52" cy="34" r="23" fill="#d49f7d"/>
      <circle cx="44" cy="30" r="3" fill="#1e2835"/>
      <circle cx="60" cy="30" r="3" fill="#1e2835"/>
      <path d="M45,44 Q52,48 59,44" fill="none" stroke="#7d4a35" stroke-width="2.5"/>
      <path d="M26,28 C28,2 78,2 80,32 Z" fill="#463225"/>
      <path d="M20,218 L28,62 L76,62 L84,218 Z" fill="#8f6f52"/>
      <line x1="39" y1="218" x2="39" y2="298" stroke="#2d3947" stroke-width="15" stroke-linecap="round"/>
      <line x1="65" y1="218" x2="65" y2="298" stroke="#2d3947" stroke-width="15" stroke-linecap="round"/>
    </g>
  `),

  // Male technician kneeling beside open commercial photocopier examining paper drawer holding screwdriver
  'p1-prac-06.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="365" fill="#eff3f8"/>
    <rect x="0" y="365" width="800" height="235" fill="#d6dce3"/>
    <!-- Commercial office photocopier with pulled-out paper tray -->
    <rect x="135" y="180" width="275" height="260" rx="8" fill="#e2e8f0" stroke="#7d8ea3" stroke-width="4"/>
    <rect x="135" y="160" width="275" height="24" rx="4" fill="#3a4c63"/>
    <!-- Pulled-out bottom paper drawer -->
    <rect x="330" y="335" width="135" height="55" rx="4" fill="#ffffff" stroke="#53657b" stroke-width="3.5"/>
    <rect x="342" y="348" width="110" height="16" fill="#edf4fc"/>
    <!-- Kneeling technician inspecting open drawer holding screwdriver -->
    <g transform="translate(470,225)">
      <circle cx="72" cy="36" r="24" fill="#dba986"/>
      <path d="M48,30 C52,8 96,8 96,30 Z" fill="#252c36"/>
      <path d="M42,66 L102,66 L112,174 L48,174 Z" fill="#1b3a6b"/>
      <!-- Kneeling legs -->
      <path d="M58,174 L30,226 L88,226" fill="none" stroke="#2d3b4d" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Arm extending screwdriver toward drawer -->
      <line x1="48" y1="95" x2="-12" y2="128" stroke="#1b3a6b" stroke-width="16" stroke-linecap="round"/>
      <circle cx="-14" cy="130" r="10" fill="#dba986"/>
      <line x1="-18" y1="130" x2="-58" y2="126" stroke="#4f5f72" stroke-width="5"/>
      <rect x="-24" y="123" width="16" height="14" rx="3" fill="#c97d1d"/>
    </g>
  `),

  // Mock Q1: Female shopper holding an orange examining fresh produce crates at outdoor market
  'p1-mock-01.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="320" fill="#d9eaf7"/>
    <rect x="0" y="320" width="800" height="280" fill="#c9c4bb"/>
    <!-- Market canopy awning -->
    <polygon points="40,70 760,70 725,135 75,135" fill="#176963"/>
    <!-- Produce display stand with wooden crates of oranges and apples -->
    <rect x="85" y="305" width="430" height="175" rx="6" fill="#8b623f"/>
    <rect x="108" y="255" width="175" height="65" rx="4" fill="#b78a5b" stroke="#6d4c2d" stroke-width="3"/>
    <rect x="310" y="255" width="175" height="65" rx="4" fill="#b78a5b" stroke="#6d4c2d" stroke-width="3"/>
    ${[132, 165, 198, 231, 260].map((cx) => `<circle cx="${cx}" cy="252" r="16" fill="#e68a24"/>`).join('')}
    ${[334, 368, 402, 436, 464].map((cx) => `<circle cx="${cx}" cy="252" r="16" fill="#c23c32"/>`).join('')}
    <!-- Female shopper in light trench coat holding ONE orange and looking at it -->
    <g transform="translate(515,155)">
      <circle cx="88" cy="40" r="27" fill="#e2b494"/>
      <path d="M58,38 C60,4 118,4 118,46 Z" fill="#3a281e"/>
      <path d="M44,335 L54,74 L122,74 L132,335 Z" fill="#c8b392" stroke="#9e8969" stroke-width="3"/>
      <!-- Extended arm holding orange -->
      <line x1="60" y1="108" x2="-15" y2="118" stroke="#c8b392" stroke-width="20" stroke-linecap="round"/>
      <circle cx="-18" cy="118" r="11" fill="#e2b494"/>
      <circle cx="-26" cy="108" r="15" fill="#e68a24"/>
    </g>
  `),

  // Mock Q2: Empty commuter train platform (0 people): metal benches lined up under glass canopy, bicycle leaning against railing
  'p1-mock-02.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="250" fill="#d3e5f5"/>
    <!-- Sheltered glass canopy -->
    <polygon points="0,85 800,120 800,155 0,130" fill="#b9d6ec" stroke="#5c7188" stroke-width="4"/>
    ${[140, 390, 640].map((x) => `<rect x="${x}" y="130" width="14" height="240" fill="#5c7188"/>`).join('')}
    <!-- Platform stone surface (ZERO people) -->
    <rect x="0" y="360" width="800" height="240" fill="#cfd5dd"/>
    <rect x="0" y="545" width="800" height="18" fill="#e6c347"/>
    <!-- Metal benches lined up evenly along platform -->
    ${[170, 365, 555].map((x) => `
      <g transform="translate(${x},330)">
        <rect x="0" y="0" width="135" height="36" rx="4" fill="#4f637a"/>
        <rect x="0" y="40" width="135" height="16" rx="3" fill="#354659"/>
        <rect x="14" y="56" width="8" height="36" fill="#2d3947"/>
        <rect x="113" y="56" width="8" height="36" fill="#2d3947"/>
      </g>
    `).join('')}
    <!-- Metal railing on far left with commuter bicycle LEANING against it -->
    <line x1="20" y1="360" x2="145" y2="360" stroke="#47586c" stroke-width="7"/>
    <line x1="20" y1="360" x2="20" y2="445" stroke="#47586c" stroke-width="6"/>
    <line x1="145" y1="360" x2="145" y2="445" stroke="#47586c" stroke-width="6"/>
    <g transform="translate(36,375)">
      <circle cx="24" cy="64" r="24" fill="none" stroke="#1e3c66" stroke-width="5"/>
      <circle cx="96" cy="64" r="24" fill="none" stroke="#1e3c66" stroke-width="5"/>
      <polyline points="24,64 56,30 96,64 56,64 24,64" fill="none" stroke="#176963" stroke-width="4.5"/>
      <line x1="56" y1="30" x2="48" y2="18" stroke="#2c3a4b" stroke-width="4"/>
      <line x1="82" y1="24" x2="96" y2="64" stroke="#2c3a4b" stroke-width="4"/>
    </g>
  `),

  // Mock Q5: Empty hotel dining room before opening (0 people): cloth napkins & water glasses arranged on round tables, chairs tucked under
  'p1-mock-05.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="330" fill="#f3eee6"/>
    <rect x="0" y="330" width="800" height="270" fill="#c2b29f"/>
    <!-- Elegant wall sconces & arched windows -->
    ${[120, 400, 680].map((cx) => `<rect x="${cx - 65}" y="50" width="130" height="210" rx="65" fill="#d9e7f4" stroke="#b39c82" stroke-width="5"/>`).join('')}
    <!-- Three round white-clothed tables with folded napkins, water glasses, and chairs neatly tucked under (0 people) -->
    ${[190, 420, 635].map((cx, i) => {
      const y = i === 1 ? 425 : 405
      return `
        <g>
          <!-- Tucked chairs -->
          <rect x="${cx - 92}" y="${y - 26}" width="26" height="86" rx="5" fill="#4f3928"/>
          <rect x="${cx + 66}" y="${y - 26}" width="26" height="86" rx="5" fill="#4f3928"/>
          <!-- White tablecloth -->
          <path d="M${cx - 78},${y} L${cx + 78},${y} L${cx + 88},${y + 92} L${cx - 88},${y + 92} Z" fill="#ffffff" stroke="#d4dce5" stroke-width="2.5"/>
          <ellipse cx="${cx}" cy="${y}" rx="78" ry="24" fill="#f8fafd" stroke="#d4dce5" stroke-width="2.5"/>
          <!-- Folded cloth napkins & clear water glasses -->
          <polygon points="${cx - 38},${y - 4} ${cx - 22},${y - 22} ${cx - 6},${y - 4}" fill="#1b3a6b"/>
          <polygon points="${cx + 6},${y - 4} ${cx + 22},${y - 22} ${cx + 38},${y - 4}" fill="#1b3a6b"/>
          <rect x="${cx - 26}" y="${y - 16}" width="10" height="16" rx="2" fill="#cde5f8" stroke="#7c9cb8" stroke-width="1.5"/>
          <rect x="${cx + 16}" y="${y - 16}" width="10" height="16" rx="2" fill="#cde5f8" stroke="#7c9cb8" stroke-width="1.5"/>
        </g>`
    }).join('')}
  `),

  // Mock Q6: Male gardener outdoors trimming green shrub row with hedge shears beside stone pathway & wheelbarrow
  'p1-mock-06.svg': wrapSvg(`
    <rect x="0" y="0" width="800" height="250" fill="#cde4f7"/>
    <rect x="0" y="250" width="800" height="350" fill="#82b372"/>
    <!-- Stone garden pathway -->
    <polygon points="0,415 800,385 800,520 0,555" fill="#d3cec5"/>
    <!-- Neat green shrub hedge row -->
    <rect x="40" y="265" width="440" height="145" rx="28" fill="#2e6b46" stroke="#1f4f32" stroke-width="4"/>
    <ellipse cx="145" cy="275" rx="75" ry="32" fill="#3a8055"/>
    <ellipse cx="320" cy="272" rx="85" ry="34" fill="#3a8055"/>
    <!-- Plastic wheelbarrow parked on grass right -->
    <g transform="translate(565,335)">
      <polygon points="10,20 145,20 125,75 32,75" fill="#176963"/>
      <line x1="125" y1="68" x2="178" y2="55" stroke="#47586c" stroke-width="6"/>
      <line x1="34" y1="75" x2="24" y2="112" stroke="#47586c" stroke-width="6"/>
      <circle cx="148" cy="100" r="22" fill="#2d3947"/>
    </g>
    <!-- Male gardener using long-handled hedge shears to trim hedge -->
    <g transform="translate(420,185)">
      <circle cx="62" cy="36" r="24" fill="#d8a580"/>
      <path d="M36,28 C44,8 84,8 90,28 Z" fill="#c7a96f"/>
      <rect x="34" y="64" width="56" height="106" rx="10" fill="#3d5e48"/>
      <line x1="48" y1="170" x2="42" y2="275" stroke="#453e34" stroke-width="18" stroke-linecap="round"/>
      <line x1="76" y1="170" x2="84" y2="275" stroke="#453e34" stroke-width="18" stroke-linecap="round"/>
      <!-- Arms holding long-handled shears into hedge -->
      <line x1="38" y1="92" x2="-22" y2="115" stroke="#3d5e48" stroke-width="16" stroke-linecap="round"/>
      <line x1="-22" y1="115" x2="-82" y2="95" stroke="#5b6d80" stroke-width="6"/>
      <line x1="-22" y1="115" x2="-82" y2="130" stroke="#5b6d80" stroke-width="6"/>
    </g>
  `),
}

let written = 0
for (const [filename, svg] of Object.entries(PLATES)) {
  writeFileSync(resolve(OUT_DIR, filename), svg, 'utf8')
  written += 1
}
console.log(`Generated ${written} crisp 4:3 Part 1 scene plates in ${OUT_DIR}`)
