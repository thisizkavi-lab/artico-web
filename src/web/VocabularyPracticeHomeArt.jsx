const base = '#f4f2ee', edge = '#425169', line = '#607087', wall = '#ece5d8'
const blue = '#7290b3', windowBlue = '#bbcedc', floor = '#d4b99a', muted = '#dbdfe2', shadow = '#c7c5be'
export function vocabularyPracticeHomeScene(topic, term) {
  if (Number(topic) !== 9) return null
  if (term === 'apartment') return 'unit'
  if (term === 'apartment building / apartment block (UK)') return 'building'
  return null
}

function Windows({ x=0, y=0, compact=false, highlight }) {
  return <g transform={`translate(${x} ${y})`} strokeWidth={1.3}>
    {[0,1,2].flatMap((row) => [0,1,2].map(col => {
      const lit = highlight && row===1 && col===1
      const xx=col*30, yy=row*25
      return <g key={row+':'+col} transform={`translate(${xx} ${yy})`}>
        <rect width="21" height="17" rx="2" fill={lit ? '#edf3f8' : compact ? '#c8d0d5' : windowBlue} stroke={lit ? '#49729c' : line} strokeWidth={lit ? 3 : 1.3} />
        <path d="M10.5 1v15M1 10h19" fill="none" stroke={lit ? '#49729c' : line} opacity={lit ? 1 : .64} />
      </g>
    }))}
  </g>
}

function Building({ inset=false }) {
  return <g strokeLinejoin="round" transform={inset?'translate(307 51) scale(.78)':'translate(85 11) scale(1.48)'}>
    <path d="M-2 137h151l-29 12H-22Z" fill={shadow} opacity=".35" />
    <path d="M102 17h19l21 124-23 3-18-14Z" fill={inset?'#b9c3cc':'#adbcc7'} stroke={line} strokeWidth="1.6" />
    <path d="M119 16 137 8v129l-18 7Z" fill={inset?'#ceced0':'#bfc6cd'} stroke={line} strokeWidth="1.5" />
    <path d="M11 15 29 6h108l-18 10Z" fill={inset?'#e3e2dc':'#dbd4c8'} stroke={edge} strokeWidth="1.6" />
    <rect x="10" y="16" width="109" height="126" rx="2" fill={inset?'#e4e2de':'#eee8de'} stroke={edge} strokeWidth="1.7" />
    <path d="M10 39h109m-109 25h109M10 89h109" fill="none" stroke={line} strokeWidth=".65" opacity=".38" />
    <Windows x={24} y={23} compact={inset} highlight={inset}/>
    <path d="M50 142v-22a5 5 0 0 1 5-5h18a5 5 0 0 1 5 5v22" fill={inset?'#c2cacf':blue} stroke={edge} strokeWidth="1.6" />
    <path d="M64 118v24M48 143h33m-39 3h44" fill="none" stroke={line} strokeWidth="1.4" />
    <path d="M21 127h15m56 0h15" stroke={line} strokeWidth="1.6" strokeLinecap="round" />
    {!inset && <>
      <path d="M-6 141v-20m154 20v-19" stroke="#718573" strokeWidth="2" strokeLinecap="round" />
      <path d="M-6 128c-13-3-15-16-7-21 9-5 17 1 15 9 5 4 2 10-8 12ZM148 129c-10-5-9-18-1-22 8-4 15 3 12 11 4 4 0 10-11 11Z" fill="#9da992" stroke="#728379" strokeWidth="1" />
    </>}
  </g>
}

function Unit() {
  return <g stroke={edge} strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
    <path d="M34 184l58-36 172 8 42 24-67 33H55Z" fill={shadow} opacity=".33" stroke="none" />
    <path d="m32 79 56-29 188 1v92l-60 39-184-3Z" fill="#f6efdf" />
    <path d="M32 79 88 50v92l-56 37Z" fill="#e1e5e7" />
    <path d="M88 50h188v92H88Z" fill={wall} />
    <path d="M32 178 88 142h188l-60 40H32Z" fill={floor} />
    <path d="m32 178 184 4 60-39v7l-60 38H32Z" fill="#a78e78" />
    <path d="M54 170h178m-161-10h174m-161-9h175" fill="none" stroke="#bca080" strokeWidth=".9" />
    {/* Large window, shared exterior palette and a distinct front door */}
    <rect x="112" y="65" width="59" height="36" rx="2" fill={windowBlue} />
    <path d="M141.5 65v36m-29-16h59" stroke="#72859c" />
    <path d="M235 143V83h25v60Z" fill={blue} />
    <circle cx="241" cy="114" r="1.5" fill="#cfba8c" stroke="none" />
    <path d="M38 103l37-20m-37 34 37-20" stroke="#b4bcc6" strokeWidth="1" />
    {/* Sofa, rug and table make the full unit readable rather than a window */}
    <path d="m74 155 26-14h62l-23 17Z" fill="#e5ddce" stroke="#947e6b" strokeWidth="1.15" />
    <path d="M99 131v-18c0-8 5-11 11-11h52c7 0 10 4 10 9v21Z" fill={blue} />
    <path d="M97 120c-6 0-8 4-8 8v10h91v-10c0-5-4-8-9-8h-8v8h-57v-8Z" fill="#90a6bf" />
    <path d="M96 138v5m76-5v5m-46-38v19m19-19v19" stroke={line} strokeWidth="1.3" />
    <path d="m107 154 12-5h29l-9 6Zm6 0v6m25-5v6" fill="#ae8f74" />
    {/* Separate sleeping nook shows a whole dwelling, not only its living room */}
    <path d="M185 88v57l-13 9V96Z" fill="#d5c7b1" />
    <path d="M183 144h28l-18 20h-28l13-14" stroke="none" fill="#b39d85" opacity=".55" />
    <path d="M204 126v-12h21v20l-21 15h-23v-8Z" fill="#9f826c" />
    <path d="M204 120h19v9l-19 15h-21v-6Z" fill="#eee5d6" />
    <path d="M198 132l20-14m-6 7v9" stroke="#b8a38b" strokeWidth="1" />
    <path d="M245 147q5-11 8-12m-1 11q3-13 9-14" stroke="#81937b" strokeWidth="2.3" fill="none" />
    <path d="M242 145h15l-4 11h-8Z" fill="#b2957b" />
  </g>
}

export default function VocabularyPracticeHomeArt({ scene }) {
  return (
    <svg className="vpr-home-scene" data-home-cue={scene} width="420" height="230" viewBox="0 0 420 230" aria-hidden="true">
      <rect width="420" height="230" rx="13" fill={base} />
      {scene === 'unit'
        ? <>
            <Unit /><Building inset />
            <path d="M278 106h23l14-10h30" stroke={blue} strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
            <circle cx="279" cy="106" r="3" fill={blue} />
          </>
        : <Building />}
    </svg>
  )
}
