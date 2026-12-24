// Compact companion pieces for the seven Application tracks.
const blue = '#96baf5'
const mint = '#9bd1be'
const sun = '#ffd273'
const coral = '#f68b72'
const white = '#fffdf4'

const pictures = {
  tests: <>
    <g transform="rotate(-11 25 27)">
      <rect x="9" y="8" width="30" height="38" rx="2" fill={white} />
      <path d="M15 15h18M15 20h10"/>
      {[26,33,40].map((y,i) => <g key={y}>{[16,23,30].map((x,j) =>
        <circle key={x} cx={x} cy={y} r="1.7" strokeWidth="1.3" fill={i===j ? '#29374a' : 'none'}/>)}</g>)}
    </g>
    <path d="M30 34v-8a14 14 0 0 1 28 0v8h-4v-8a10 10 0 0 0-20 0v8Z" fill={blue}/>
    <rect x="29" y="29" width="9" height="15" rx="4" fill="#52668e"/>
    <rect x="50" y="29" width="9" height="15" rx="4" fill="#52668e"/>
    <path d="M35 33v6M53 33v6" stroke={white} strokeWidth="1.4"/>
  </>,
  interviews: <>
    <path d="M23 19v-6q0-4 4-4h11q4 0 4 4v6h-5v-5h-9v5Z" fill={coral}/>
    <rect x="8" y="17" width="49" height="29" rx="5" fill="#cd805e" />
    <path d="M8 22q0-5 5-5h39q5 0 5 5v6l-21 5h-7L8 28Z" fill="#edac7e"/>
    <rect x="29" y="29" width="7" height="8" rx="2" fill={sun}/>
    <g transform="rotate(12 49 36)">
      <rect x="42" y="24" width="17" height="23" rx="2" fill={white}/>
      <circle cx="48" cy="30" r="2.3" fill={mint} strokeWidth="1.3"/>
      <path d="M46 36h9m-9 4h6" strokeWidth="1.5"/>
    </g>
  </>,
  presentations: <>
    <path d="M33 8v32m-12 7 9-13h6l9 13" strokeWidth="3"/>
    <rect x="11" y="10" width="44" height="27" rx="2" fill={white}/>
    <rect x="8" y="7" width="50" height="5" rx="2" fill={blue}/>
    <path d="M18 30v-7h6v7m4 0V19h6v11" fill={mint}/>
    <path d="M16 31h20"/>
    <circle cx="45" cy="23" r="6.8" fill={sun}/>
    <path d="M45 16.2V23h6.8a6.8 6.8 0 0 0-6.8-6.8Z" fill={coral}/>
  </>,
  academic: <>
    <path d="M44 12H14q-6 0-6 6v22q0 5 6 5h30Z" fill={mint}/>
    <path d="M44 37H13c-7 0-7 8 0 8h31Z" fill={white}/>
    <path d="M15 12v25m6-18h13m-13 5h9"/>
    <g transform="rotate(-43 43 23)">
      <rect x="40" y="32" width="6" height="20" rx="3" fill={coral}/>
      <circle cx="43" cy="23" r="13" fill={sun}/>
      <circle cx="43" cy="23" r="9.5" fill="#d9eeff"/>
      <path d="m39 23 5-5" stroke="white" strokeWidth="2.8"/>
    </g>
  </>,
  business: <>
    <rect x="11" y="13" width="38" height="24" rx="2.5" fill="#52668e"/>
    <rect x="14" y="16" width="32" height="18" rx="1" fill={white}/>
    <path d="M18 22h14m-14 5h20" strokeWidth="1.5"/>
    <path d="M7 37h46l3 7H4Z" fill={blue}/>
    <path d="M40 16l19-8-6 15-5-4Z" fill={coral}/>
    <path d="M40 16l19-8-11 11-1 5-2-6Z" fill={white}/>
    <path d="M35 24q6-6 12-8" stroke={coral} strokeWidth="1.5" strokeDasharray="2 2.5"/>
  </>,
  writing: <>
    <path d="M9 12h36v34H9Z" fill={white}/>
    <path d="M15 20h20m-20 6h13m-13 7h8m-8 7h9" stroke="#8394af"/>
    <path d="m29 31 21-24q3-3 6 0l3 3q2 2-1 5L37 38l-12 4Z" fill={sun}/>
    <path d="m29 31 8 7-12 4Z" fill="#ffddbc"/>
    <path d="m46 12 8 7 5-5q2-2 0-5l-4-3q-2-2-5 1Z" fill={coral}/>
    <path d="m43 16 7 7M27 38l3 2"/>
  </>,
  reading: <>
    <path d="M6 13h54v32q-15-4-27 1-12-5-27-1Z" fill={blue}/>
    <path d="M33 14q-11-7-23-5v30q11-2 23 4 11-6 23-4V9q-13-2-23 5Z" fill={white}/>
    <path d="M33 14v28M15 18l12 2m-12 5 10 2m14 0 12-2m-12 8 9-2" strokeWidth="1.5"/>
    <path d="M43 10v12l3-3 4 2V9Z" fill={coral}/>
  </>,
  ideas: <>
    <path d="M26 36c0-9-9-8-9-18C17 .5 49 .5 49 18c0 10-9 10-9 18Z" fill={sun}/>
    <path d="m30 36-2-15 5 4 5-4-2 15" fill="none"/>
    <path d="M26 36h14v5l-4 5h-6l-4-5Z" fill={blue}/>
    <path d="M26 40h14"/>
    <path d="m12 10-5-3m4 14-6 1m9 9-4 4m44-24 5-4m-4 14 6 1m-9 9 4 4" stroke="#da765b" strokeWidth="2.8"/>
    <path d="M23 17q1-5 6-6" stroke={white} strokeWidth="3"/>
  </>,
}

export default function TrackArtwork({ name }) {
  return <svg className="track-art" viewBox="0 0 66 54" aria-hidden="true" focusable="false"
    fill="none" stroke="#29374a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="33" cy="47" rx="23" ry="3" fill="#29374a" opacity=".09" stroke="none"/>
    {pictures[name]}
  </svg>
}
