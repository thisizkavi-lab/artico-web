import MotionSvg from '../../MotionSvg'
import { ink, coat, red, paper } from '../../landing/People'

const gold = '#ffb527'
const green = '#258163'
const cream = '#fff4d6'
const sky = '#d9eeff'

function StarMark({ cx, cy, r = 6.2 }) {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? r : r * 0.44
    pts.push(`${(cx + Math.cos(angle) * rad).toFixed(1)},${(cy + Math.sin(angle) * rad).toFixed(1)}`)
  }
  return <polygon points={pts.join(' ')} fill={gold} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
}

/* 1. Elementary: Open illustrated storybook with sunlit hills, cottage, and first sentences */
function ElementaryScene() {
  return (
    <>
      <path d="M36 179q124 4 274-2m-170 8 84-1" strokeWidth="2.5" />
      <ellipse cx="177" cy="175" rx="116" ry="7" fill={ink} opacity=".1" stroke="none" />

      {/* Outer hardcover board & layered page edges */}
      <path d="M52 67q66-5 125 14 59-19 125-14l4 102q-66-5-129 11-63-16-129-11Z" fill={coat} />
      <path d="M62 60q59-5 115 15 56-20 115-15l3 96q-59-6-118 11-59-17-118-11Z" fill={cream} />
      <path d="M65 52q56-5 112 16v95q-56-16-112-10Z" fill={paper} />
      <path d="M177 68q56-21 112-16v101q-56-6-112 10Z" fill={paper} />
      <path d="M177 68v95" strokeWidth="2.4" />

      {/* Left page: framed picture-book landscape */}
      <path d="M80 68q42-4 83 8v64q-41-10-83-6Z" fill={sky} stroke="none" />
      <circle cx="103" cy="87" r="10.5" fill={gold} stroke={ink} strokeWidth="2.1" />
      <path d="M103 71v-4m14 9 3-2m-28 2-3-2" stroke={gold} strokeWidth="2.4" />
      <path d="M80 120q23-16 44-5t39 5v20q-41-10-83-6Z" fill={green} stroke="none" />
      <path d="M111 135q9-11 20-15l6 3q-9 6-13 15Z" fill={cream} stroke="none" />
      {/* Tiny red-roofed storybook cottage */}
      <path d="M132 105h20v16h-20Z" fill={paper} strokeWidth="2.1" />
      <path d="M128 106l14-12 14 12Z" fill={red} strokeWidth="2.1" />
      <path d="M140 113h5v8h-5Z" fill={gold} strokeWidth="1.8" />
      <path d="M80 68q42-4 83 8v64q-41-10-83-6Z" fill="none" strokeWidth="2.3" />

      {/* Right page: bold first-sentence lines + warm highlight + coral ribbon */}
      <path d="M254 54v33l7-6.5 7 6.5V52Z" fill={red} strokeWidth="2.2" />
      <rect x="191" y="79" width="53" height="13" rx="5" fill="#ffdf85" stroke="none" className="rc-art-hl" />
      <path d="M196 86h43" stroke={ink} strokeWidth="3.8" />
      <path d="M196 102h69m-69 13h58m-58 13h64m-64 13h42" stroke={ink} strokeWidth="2.8" />

      {/* Story imagination rising above the spread */}
      <g className="rc-art-float">
        <path d="M164 38q12-16 23-5 4-17 20-20-16 8-18 24-9-7-25 1Z" fill={red} stroke={red} strokeWidth="2.4" />
        <path d="M214 27q8-10 17-5 6-11 18-10-10 3-17 15-6-5-18 0Z" fill={ink} stroke={ink} strokeWidth="2" />
        <path d="M132 30l3-7 3 7 7 3-7 3-3 7-3-7-7-3Z" fill={gold} stroke="none" />
      </g>
    </>
  )
}

/* 2. Intermediate: Real-world formats (smartphone chat, work email envelope & star review card) */
function IntermediateScene() {
  return (
    <>
      <path d="M36 179q124 4 274-2m-170 8 84-1" strokeWidth="2.5" />
      <ellipse cx="177" cy="175" rx="112" ry="6.5" fill={ink} opacity=".1" stroke="none" />

      {/* Back-right: article & review card with golden stars */}
      <g transform="rotate(7 240 88)">
        <rect x="184" y="34" width="102" height="108" rx="9" fill={gold} />
        <rect x="190" y="27" width="102" height="108" rx="9" fill={paper} />
        <rect x="202" y="39" width="44" height="9" rx="4" fill={green} stroke="none" />
        <StarMark cx={210} cy={62} r={6.4} />
        <StarMark cx={227} cy={62} r={6.4} />
        <StarMark cx={244} cy={62} r={6.4} />
        <path d="M202 80h76m-76 11h64m-64 11h70m-70 11h46" strokeWidth="2.4" />
      </g>

      {/* Left-center: angled smartphone with live message bubbles */}
      <g transform="rotate(-5 128 104)">
        <rect x="70" y="25" width="114" height="149" rx="17" fill={ink} />
        <rect x="79" y="38" width="96" height="123" rx="10" fill={paper} />
        <path d="M116 32h22" stroke="#6c828b" strokeWidth="3" />

        {/* Incoming message */}
        <rect x="87" y="49" width="60" height="24" rx="10" fill={cream} strokeWidth="2.2" />
        <path d="M96 58h38m-38 7h24" strokeWidth="2.2" />

        {/* Outgoing reply with gold idiom highlight */}
        <rect x="103" y="81" width="64" height="27" rx="10" fill={coat} strokeWidth="2.2" />
        <path d="M112 91h42m-42 8h18" stroke={paper} strokeWidth="2.3" />
        <path d="M134 99h20" stroke={gold} strokeWidth="3" />

        {/* Follow-up bubble */}
        <rect x="87" y="116" width="54" height="21" rx="9" fill="#def3ea" strokeWidth="2.2" />
        <path d="M96 127h32" strokeWidth="2.2" />

        {/* Floating reaction badge */}
        <g className="rc-art-pop">
          <circle cx="169" cy="80" r="11.5" fill={red} />
          <path d="M169 85.2c-4.5-2.8-6.4-5.2-6.4-7.2 0-1.9 1.5-3.2 3.2-3.2 1.3 0 2.4.7 3.2 1.9.8-1.2 1.9-1.9 3.2-1.9 1.7 0 3.2 1.3 3.2 3.2 0 2-1.9 4.4-6.4 7.2Z" fill={paper} stroke="none" />
        </g>
      </g>

      {/* Bottom-right foreground: work email envelope with green verified seal */}
      <g transform="rotate(-4 252 146)">
        <rect x="202" y="116" width="98" height="58" rx="8" fill={paper} />
        <path d="M204 119l47 30 47-30" strokeWidth="2.5" />
        <circle cx="251" cy="147" r="10.5" fill={green} />
        <path d="M246.2 147.2l3.4 3.4 6.6-6.8" stroke={paper} strokeWidth="2.6" />
      </g>
    </>
  )
}

/* 3. Advanced: Clothbound library stack, annotated literary manuscript, spectacles & fountain nib */
function AdvancedScene() {
  return (
    <>
      <path d="M36 179q124 4 274-2m-170 8 84-1" strokeWidth="2.5" />
      <ellipse cx="176" cy="175" rx="116" ry="6.5" fill={ink} opacity=".1" stroke="none" />

      {/* Literary essay page rising behind the volumes */}
      <g transform="rotate(-6 196 74)">
        <rect x="142" y="18" width="110" height="122" rx="8" fill={gold} />
        <rect x="148" y="13" width="110" height="122" rx="8" fill={paper} />
        <path d="M233 13v25l6.5-6 6.5 6V13Z" fill={red} strokeWidth="2.1" />
        <path d="M164 34h54" stroke={ink} strokeWidth="4.4" />
        <rect x="162" y="61" width="76" height="10" rx="4" fill="#ffdf85" stroke="none" className="rc-art-hl" />
        <path d="M164 51h76m-76 15h72m-72 13h66m-66 13h74m-74 13h50" strokeWidth="2.3" />
      </g>

      {/* Stacked clothbound hardcover volumes */}
      {/* Bottom cobalt volume */}
      <path d="M56 141q-12 2-10 22l4 10h168v-32Z" fill={coat} />
      <path d="M214 147H72q-10 10 0 20h142Z" fill={paper} strokeWidth="2.2" />
      <path d="M84 157h94" stroke={ink} opacity=".4" strokeWidth="1.8" />
      <path d="M56 143v29m8-29v29" stroke={gold} strokeWidth="3.5" />

      {/* Middle forest-green monograph */}
      <path d="M68 109q-12 2-9 22l4 10h144v-32Z" fill={green} />
      <path d="M77 110q-4 15 1 30m9-30q-4 15 1 30" stroke={gold} strokeWidth="3.8" />
      <path d="M104 125h78" stroke={cream} strokeWidth="3" opacity=".75" />

      {/* Top slim terracotta essay edition */}
      <path d="M58 84q-10 1-7 17l3 8h130V84Z" fill={red} />
      <path d="M180 89H72q-8 7 0 15h108Z" fill={cream} strokeWidth="2.1" />

      {/* Foreground right: round gold reading spectacles */}
      <g transform="rotate(6 250 144)" className="rc-art-float">
        <path d="M202 140l-12-13m108 13 9-15" strokeWidth="2.8" />
        <circle cx="224" cy="145" r="22" fill={gold} />
        <circle cx="224" cy="145" r="16.5" fill="#eaf7fa" />
        <path d="M214 139l9-7m-5 15 11-9" stroke={paper} strokeWidth="2.8" />

        <circle cx="276" cy="145" r="22" fill={gold} />
        <circle cx="276" cy="145" r="16.5" fill="#eaf7fa" />
        <path d="M266 139l9-7m-5 15 11-9" stroke={paper} strokeWidth="2.8" />

        <path d="M246 143q4-6 8 0" strokeWidth="3.2" />
      </g>

      {/* Angled fountain pen beside the essay */}
      <g transform="translate(274 74) rotate(-32)">
        <rect x="-6" y="-26" width="12" height="40" rx="5" fill={coat} />
        <rect x="-6" y="6" width="12" height="6" fill={gold} />
        <path d="M-5 14h10l-5 15Z" fill={paper} strokeWidth="2.2" />
        <path d="M0 19v9" strokeWidth="1.8" />
        <circle cx="0" cy="19" r="1.6" fill={ink} stroke="none" />
      </g>
    </>
  )
}

const levelScenes = {
  elementary: <ElementaryScene />,
  intermediate: <IntermediateScene />,
  advanced: <AdvancedScene />,
}

export function ReadingLevelArtwork({ levelId }) {
  return (
    <MotionSvg
      className="ag-scene rc-level-scene"
      aria-hidden="true"
      focusable="false"
      viewBox="15 -8 325 215"
      fill="none"
      stroke={ink}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {levelScenes[levelId] || levelScenes.elementary}
    </MotionSvg>
  )
}

/* Compact multi-color Artico companion emblems (TrackArtwork style) for Continue & Everything About Reading */
const miniBlue = '#96baf5'
const miniMint = '#9bd1be'
const miniSun = '#ffd273'
const miniCoral = '#f68b72'
const miniWhite = '#fffdf4'

const companionPictures = {
  guide: (
    <>
      {/* Open guidebook with terracotta bookmark + golden pocket compass */}
      <path d="M6 14h46v28q-12-3-23 1-11-4-23-1Z" fill={miniMint} />
      <path d="M29 15q-10-6-20-4v26q10-2 20 4 10-6 20-4V11q-11-2-20 4Z" fill={miniWhite} />
      <path d="M29 15v25M14 19l10 2m-10 5 8 1.5" strokeWidth="1.5" />
      <path d="M36 11v11l3-2.6 3 2.6V10Z" fill={miniCoral} />
      {/* Miniature brass compass tucked at lower-right */}
      <circle cx="49" cy="34" r="11.5" fill={miniSun} />
      <circle cx="49" cy="34" r="8.2" fill={miniWhite} strokeWidth="1.5" />
      <path d="M49 28l2.8 6-2.8 6-2.8-6Z" fill="#29374a" strokeWidth="1.2" />
      <path d="M49 28l2.8 6h-5.6Z" fill={miniCoral} strokeWidth="1.2" />
    </>
  ),
  chat: (
    <>
      {/* Overlapping multi-tone real-world chat bubbles + coral reaction spark */}
      <path d="M8 14q0-5 5-5h27q5 0 5 5v14q0 5-5 5H21l-8 6 1-6h-1q-5 0-5-5Z" fill={miniWhite} />
      <path d="M15 18h18m-18 5h12" strokeWidth="1.7" />
      <path d="M24 24q0-5 5-5h24q5 0 5 5v12q0 5-5 5h-2l1 6-8-6H29q-5 0-5-5Z" fill={miniBlue} />
      <path d="M31 28h18" stroke={miniWhite} strokeWidth="1.9" />
      <path d="M31 33h12" stroke={miniSun} strokeWidth="2.1" />
      <circle cx="55" cy="18" r="5.5" fill={miniCoral} />
    </>
  ),
  mail: (
    <>
      {/* Folded correspondence envelope + golden letter + mint seal */}
      <g transform="rotate(-6 33 25)">
        <rect x="14" y="8" width="38" height="28" rx="3" fill={miniSun} />
      </g>
      <rect x="10" y="16" width="46" height="28" rx="4" fill={miniWhite} />
      <path d="M12 18l21 15 21-15" strokeWidth="1.8" />
      <circle cx="33" cy="32" r="5.5" fill={miniMint} />
    </>
  ),
  book: (
    <>
      {/* Open illustrated storybook with sunlit hill & coral bookmark */}
      <path d="M6 13h54v32q-15-4-27 1-12-5-27-1Z" fill={miniBlue} />
      <path d="M33 14q-11-7-23-5v30q11-2 23 4 11-6 23-4V9q-13-2-23 5Z" fill={miniWhite} />
      <circle cx="19" cy="19" r="3.4" fill={miniSun} strokeWidth="1.4" />
      <path d="M13 31q5-6 11-3t6 2v4q-8-2-17-1Z" fill={miniMint} stroke="none" />
      <path d="M33 14v28m6-16 12-2m-12 7 9-1.5" strokeWidth="1.5" />
      <path d="M43 10v12l3-3 4 2V9Z" fill={miniCoral} />
    </>
  ),
  monograph: (
    <>
      {/* Clothbound monograph stack + gold spine bands + round reading lens */}
      <rect x="9" y="29" width="40" height="13" rx="3" fill={miniBlue} />
      <rect x="13" y="16" width="38" height="13" rx="3" fill={miniMint} />
      <path d="M18 16v13m5-13v13" stroke={miniSun} strokeWidth="2.4" />
      <path d="M15 35h22" stroke={miniWhite} strokeWidth="1.8" />
      <circle cx="49" cy="24" r="9.5" fill={miniSun} />
      <circle cx="49" cy="24" r="6.5" fill="#d9eeff" strokeWidth="1.5" />
      <path d="M46 23l4-3.5" stroke={miniWhite} strokeWidth="2" />
    </>
  ),
  library: (
    <>
      {/* Curated lifelong bookshelf with terracotta, cobalt, sage & golden spines */}
      <path d="M7 42h52" strokeWidth="2.4" />
      <rect x="11" y="14" width="9" height="28" rx="2" fill={miniBlue} />
      <rect x="21" y="10" width="10" height="32" rx="2" fill={miniCoral} />
      <rect x="32" y="16" width="9" height="26" rx="2" fill={miniMint} />
      <g transform="rotate(-10 47 28)">
        <rect x="43" y="13" width="10" height="29" rx="2" fill={miniSun} />
      </g>
      <path d="M14 21h3m8-4h4m8 6h3" stroke={miniWhite} strokeWidth="1.6" />
    </>
  ),
}

export function ReadingCompanionIcon({ kind = 'guide' }) {
  return (
    <svg
      className="rc-companion-art"
      viewBox="0 0 66 54"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="#29374a"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="33" cy="48" rx="22" ry="2.8" fill="#29374a" opacity=".09" stroke="none" />
      {companionPictures[kind] || companionPictures.guide}
    </svg>
  )
}

/* Warm handcrafted storybook watercolor + pencil vignette fallback for books/spreads without custom PNGs yet */
const VIGNETTE_PALETTES = {
  rain: { wash: '#dcebf5', accent: '#5a89b5', warm: '#f4ca64', leaf: '#6d9b84', ink: '#2c3d4f' },
  sun: { wash: '#faecc8', accent: '#e5a43b', warm: '#df7b5b', leaf: '#6c9a75', ink: '#3e301d' },
  sage: { wash: '#ddebd9', accent: '#4f8669', warm: '#e8bc58', leaf: '#8ab18f', ink: '#283d32' },
  bakery: { wash: '#f5e4d4', accent: '#c9784e', warm: '#ecc165', leaf: '#7b9c7c', ink: '#422c20' },
  berry: { wash: '#f3dfe0', accent: '#bd5c61', warm: '#eab85a', leaf: '#6c927d', ink: '#432528' },
  dusk: { wash: '#e0e3f2', accent: '#58649b', warm: '#f0c66c', leaf: '#7d92a8', ink: '#292e4a' },
  linen: { wash: '#efe6d5', accent: '#7c8b73', warm: '#dfae56', leaf: '#93a68b', ink: '#2e3a34' },
}

function hashSeed(str) {
  let h = 0
  const s = String(str || 'artico')
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function BookStoryVignette({ seed = 'book', palette = 'linen', spreadIndex = 0, caption = '', compact = false }) {
  const p = VIGNETTE_PALETTES[palette] || VIGNETTE_PALETTES.linen
  const motif = (hashSeed(seed) + spreadIndex) % 6

  return (
    <div className={`rc-vignette ${compact ? 'is-compact' : ''}`}>
      <svg
        className="rc-vignette-svg"
        viewBox="0 0 240 200"
        fill="none"
        stroke={p.ink}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Soft hand-painted wash behind sketch */}
        <path
          d="M42 128c-16-34 8-84 56-94 46-10 102 10 108 58 6 44-24 76-78 82-46 5-72-14-86-46Z"
          fill={p.wash}
          stroke="none"
          opacity="0.88"
        />

        {motif === 0 && (
          /* Rolling hillside cottage, warm sun, winding path & cloud */
          <>
            <circle cx="76" cy="64" r="15" fill={p.warm} strokeWidth="1.9" />
            <path d="M76 42v-5m18 11 4-4m-36 4-4-4m40 20h5" stroke={p.warm} strokeWidth="2.1" />
            <path d="M138 56c6-9 20-10 26-2 7-2 15 3 14 11H130c-5 0-6-9 8-9Z" fill="#fffdf8" strokeWidth="1.7" />
            <path d="M36 144q48-28 96-10t72-4v22H36Z" fill={p.leaf} opacity="0.55" stroke="none" />
            <path d="M38 144q48-28 94-10t70-4" strokeWidth="2" />
            <rect x="116" y="102" width="42" height="32" rx="3" fill="#fffcf5" />
            <path d="M109 104l28-23 28 23Z" fill={p.accent} />
            <rect x="131" y="116" width="12" height="18" rx="1.5" fill={p.warm} />
            <circle cx="123" cy="116" r="4" fill="#e6f2fa" />
            <path d="M137 134q-8 10-22 18" stroke={p.ink} strokeDasharray="3 4" opacity="0.55" />
          </>
        )}

        {motif === 1 && (
          /* Raindrops, cozy umbrella & stepping puddles */
          <>
            <path d="M72 52v10m24-16v12m32-8v10m26-14v12m18 2v9" stroke={p.accent} strokeWidth="2" opacity="0.7" />
            <path d="M68 114c6-34 32-52 54-52s48 18 54 52c-10-8-22-8-28 0-8-8-18-8-26 0-8-8-18-8-26 0-6-8-18-8-28 0Z" fill={p.warm} />
            <path d="M122 56v76c0 10-14 12-16 3" strokeWidth="2.4" />
            <path d="M122 62c-16 14-24 32-26 52m26-52c16 14 24 32 26 52" strokeWidth="1.5" opacity="0.55" />
            <ellipse cx="122" cy="156" rx="54" ry="8" fill={p.accent} opacity="0.24" stroke="none" />
            <path d="M84 156q38 6 76 0" stroke={p.accent} strokeWidth="1.8" />
          </>
        )}

        {motif === 2 && (
          /* Open storybook, teacup & rising starlight */
          <>
            <path d="M52 132q34-8 68 8 34-16 68-8l-4-48q-32-7-64 9-32-16-64-9Z" fill="#fffdf7" />
            <path d="M120 93v47" strokeWidth="2" />
            <path d="M68 102h36m-36 11h32m-32 11h24" strokeWidth="1.7" opacity="0.6" />
            <path d="M134 102h34m-34 11h30m-30 11h22" strokeWidth="1.7" opacity="0.6" />
            <path d="M116 66l3-8 3 8 8 3-8 3-3 8-3-8-8-3Z" fill={p.warm} strokeWidth="1.5" />
            <circle cx="94" cy="58" r="3" fill={p.accent} stroke="none" />
            <circle cx="148" cy="54" r="3.5" fill={p.leaf} stroke="none" />
            <path d="M60 148h120" strokeWidth="1.8" opacity="0.45" />
          </>
        )}

        {motif === 3 && (
          /* Glowing paper lantern & night sky crescent */
          <>
            <path d="M120 34v22" strokeWidth="2" />
            <rect x="108" y="56" width="24" height="7" rx="2" fill={p.ink} />
            <ellipse cx="120" cy="96" rx="30" ry="34" fill={p.warm} opacity="0.92" />
            <ellipse cx="120" cy="96" rx="14" ry="34" fill="none" strokeWidth="1.5" opacity="0.55" />
            <rect x="109" y="128" width="22" height="7" rx="2" fill={p.ink} />
            <path d="M120 135v18m-5-16-4 14m14-14 4 14" stroke={p.accent} strokeWidth="1.9" />
            <path d="M174 58a14 14 0 1 1-14-14 11 11 0 0 0 14 14Z" fill="#fff8de" strokeWidth="1.8" />
            <circle cx="68" cy="70" r="3" fill={p.accent} stroke="none" />
            <circle cx="176" cy="108" r="2.5" fill={p.warm} stroke="none" />
          </>
        )}

        {motif === 4 && (
          /* Little paper boat sailing across gentle hand-drawn waves */
          <>
            <path d="M72 118h96l-16 20H88Z" fill="#fffdf7" />
            <path d="M120 66l-36 52h72Z" fill={p.warm} opacity="0.85" />
            <path d="M120 66v52" strokeWidth="2" />
            <path d="M120 66l24 14-24 10Z" fill={p.accent} />
            <path d="M48 144q18-9 36 0t36 0 36 0 36 0" stroke={p.accent} strokeWidth="2.2" />
            <path d="M62 158q16-7 32 0t32 0 32 0 22 0" stroke={p.accent} strokeWidth="1.8" opacity="0.6" />
            <path d="M66 64q8-7 16 0m10-10q7-6 14 0" strokeWidth="1.7" opacity="0.7" />
          </>
        )}

        {motif === 5 && (
          /* Tall storybook tree, singing bird & fallen leaves */
          <>
            <path d="M120 156V96m0 24-18-16m18 12 20-14" strokeWidth="4.2" stroke={p.ink} />
            <circle cx="120" cy="76" r="30" fill={p.leaf} opacity="0.82" />
            <circle cx="96" cy="88" r="20" fill={p.leaf} opacity="0.74" />
            <circle cx="144" cy="88" r="20" fill={p.leaf} opacity="0.74" />
            <circle cx="110" cy="72" r="4.5" fill={p.warm} strokeWidth="1.5" />
            <circle cx="136" cy="82" r="4.5" fill={p.accent} strokeWidth="1.5" />
            <path d="M74 156h92" strokeWidth="2" opacity="0.55" />
            <ellipse cx="88" cy="150" rx="6" ry="3" fill={p.warm} strokeWidth="1.4" />
            <ellipse cx="152" cy="149" rx="6" ry="3" fill={p.accent} strokeWidth="1.4" />
          </>
        )}
      </svg>
      {!compact && caption && <p className="rc-vignette-caption">{caption}</p>}
    </div>
  )
}
