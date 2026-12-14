// The window, people, and table share one viewBox. Keep the spoken lines
// as live controls over the scene so they work with keyboard and touch.
const ink = '#26374b'
const cream = '#fff9e9'

function Street() {
  return (
    <g stroke="none">
      <defs>
        <clipPath id="al-window">
          <path d="M53 403V285a257 246 0 0 1 514 0v118Z" />
        </clipPath>
        <pattern id="al-windows" width="13" height="15" patternUnits="userSpaceOnUse">
          <rect width="6" height="8" fill="#f9f8ec" />
        </pattern>
      </defs>
      <g clipPath="url(#al-window)">
        <path fill="#d9ebf9" d="M50 34h520v370H50Z" />
        <circle cx="333" cy="175" r="52" fill="#ffe5a5" />
        <path fill="#fffef6" d="M75 145h261q-26-12-55-11-23-27-53-9-42-61-90 9-43-3-63 11ZM381 180h222v-84q-42 43-74 50-17-44-66-3-31-12-51 25Z" />
        <g fill="none" stroke="#7697b0" strokeWidth="2.3" className="al-birds">
          <path d="M277 181q9-6 16 1 2-7 12-8m-4 22q7-4 13 2 3-6 10-6m-65 17q6-4 9 0 4-6 10-6" />
        </g>
        <path fill="#acccdb" d="M53 319v-94h57v35h56v-32h34v17h29v20h42v-28h24v28h48v-39h31v-9h11v21h31v-10h63v38h55v-80h40v168H53Z" />
        <path fill="url(#al-windows)" opacity=".6" d="M234 274h61v32h-61zM350 241h44v48h-44zM54 238h45v44H54z" />
        <path fill="#f8dfb4" d="M299 305v-61h38v62m-82 26v-60h33v60" />
        <path fill="#e4977a" d="M292 245h50l-13-14h-24zm-48 28h50l-12-11h-28z" />
        <path fill="#9eb6c5" d="M305 251h7v13h-7zm16 0h8v13h-8zM304 274h8v14h-8zm17 0h8v14h-8zm-62 7h7v14h-7zm15 0h7v14h-7z" />
        <path fill="#a8c8a4" d="M38 274q22-33 71-5 3-48 53-35 48-8 63 56 29-14 42 8 7-15 30-6 10-16 28-13 9-19 26-12 25-26 52-3 28-63 65-32 43-57 78-14l24 36v131H34Z"/>
        <path fill="#709d87" d="M27 288q15-37 52-24 36-20 66 27 31-3 51 29 33-22 69 0 15-18 33 1 5-20 26-16 21-26 47-8 10-38 60-29 23-54 83-10 17-32 61-21v148H27Z"/>
        <path stroke="#e4edb9" strokeWidth="3" d="m292 330-5-9m24-12 4-8m28 1-3-6m-91 1-7-5m123-34 8-7m-118 70 1-8m15-7 5-6m101 20 7-7" />
        <path stroke="#faf9f0" strokeWidth="12" d="M106 30v374M247 34v371M389 38v367M519 34v371M38 336h559" />
        <path fill="#e5c198" d="M56 342h516v11H56z" />
        <path fill="#fbead4" d="M53 353h522v53H53z" />
      </g>
      <path fill="#edd6b5" d="M40 406h542l-52 30H96Z" opacity=".65" />
      <ellipse cx="310" cy="454" rx="275" ry="17" fill="#3a4c65" opacity=".09" />
    </g>
  )
}

function Fern({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale} ${Math.abs(scale)})`} stroke="#31564e" strokeWidth="2">
      <path d="M2 2q-1-58-49-95M6 2q-4-26 20-79M0 0q-17-39-40-43" fill="none" />
      <path fill="#87b891" d="M-12-47q-50-6-43-68 41 12 43 68ZM12-34q-5-57 31-62 7 51-31 62Z"/>
      <path fill="#639883" d="M-8-11q-48 4-54-43 41-1 54 43Zm7 5q-4-39 47-41Q42-6-1-6Z" />
      <path d="M-32-3h71l-11 63q-23 7-50 0Z" fill="#d88968" stroke={ink} />
      <rect x="-36" y="-9" width="80" height="15" rx="5" stroke={ink} fill="#f7b383" />
      <path d="M-14 17l5 31m8-31 2 32" stroke="#efad81" strokeWidth="4" />
    </g>
  )
}

function LeftSpeaker() {
  return (
    <g>
      <path fill="#dfb682" d="M78 446 59 345q-3-14 11-14l56 1 28 113Z" />
      <path fill="#f7d498" d="M73 449h104v8H73ZM59 332q-6 0-5 10l18 103h13L66 337q-1-5-7-5Z" />
      <path fill="#2d4052" d="M116 444q-5-23 27-49l62-3q42 16 52 58l-98-1Z" />
      <path fill="#f2b986" d="m160 218-6 52q26 46 55 45l-4-37q-18-5-14-39Z" />
      <path fill="#df9065" stroke="none" d="m160 227-2 24q13 19 35 22l-4-27Z" />
      <path fill="#fff1d2" d="M165 273q25 30 39 4 34 38 28 126h-73q-24-130 6-130Z"/>
      <path fill="#ef8f70" d="M91 414q1-69 10-102t55-52q37 22 44 122l34-41q2-24-26-64l-12-9q37 17 45 60l-2 82q-69 18-148 4Z" />
      <path fill="#c86c58" stroke="none" d="M143 318q-15 44-33 88l57 3Z" />
      <path fill="#faa98b" d="M149 259q-28 10-26 24l24 8-8 11 58 72q-11-96-48-115Z" />
      <path fill="none" d="M106 401q24 5 48 4m48-127 16 22-6 8 14 5-9 49" />
      <g className="al-left-face">
        <path fill="#24364a" d="M108 219q-28-30 3-69 35-41 99-22 55 16 32 81l-35-12-43 46q-28 12-56-24Z"/>
        <path fill="#2d4053" d="M121 169q-2-42-43-35-35 6-34 43 4 39 51 34Z"/>
        <g stroke="#5b7182" fill="none" strokeWidth="2">
          <path d="M61 191q-12-16 0-31t34-16M69 178q3-18 26-24" />
        </g>
        <path fill="#f1bc53" d="M93 202q-6-24 21-46l5 3q-22 26-18 45Z" />
        <path fill="#f7c192" d="M219 155q21 15 16 48l8 12q2 4-9 7-3 44-49 33-20-4-30-27-23 4-25-17-2-18 19-11l3-28Z"/>
        <path fill="#25374b" d="M105 196q-9-39 36-57 56-26 82 8 19 15 24 39-38-2-47-27-11 32-51 42l-1-2q-19-5-17 12-15 1-26-15Z" stroke="none" />
        <path d="M151 201q37-11 49-42 14 27 47 27M138 209q4-4 10 6m50-24q-12-4-17 2m47-4q-4-4-10-3" fill="none"/>
        <path d="M121 173q9-27 45-33m-38 49q20 0 39-20m-9 16q20-10 27-32" stroke="#546b80" strokeWidth="2.1" fill="none" />
        <circle cx="148" cy="230" r="6" fill="#ffcf56"/>
        <ellipse cx="192" cy="207" rx="3.8" ry="5.3" fill={ink} stroke="none"/>
        <ellipse cx="227" cy="204" rx="3.1" ry="4.9" fill={ink} stroke="none" />
        <ellipse cx="185" cy="219" rx="10" ry="5" fill="#eb876b" stroke="none" opacity=".75"/>
        <path className="al-smile" d="M203 227q9 3 20-3-7 23-20 3Z" fill="#fff8eb" strokeWidth="2.5"/>
      </g>
    </g>
  )
}

function RightSpeaker() {
  return (
    <g>
      <path fill="#f7d498" d="M483 450q2-26 20-106 3-14 12-14h54l-21 120Z"/>
      <path fill="#e9b571" d="M545 448h-12l27-114q2-10 13-6 5 2 0 18Z"/>
      <path fill="#31495e" d="M516 415q-3 20-7 38H385q8-37 35-55Z"/>
      <path fill="#ca8054" d="M420 238q5 33-8 44l-1 25 60-28-7-59Z"/>
      <path fill="#a46142" d="M421 265q17-2 35-27l-34-1Z" stroke="none"/>
      <path fill="#88adef" d="M381 382q10-88 33-101l14 8 45-29q48 21 50 65l-1 95q-56 11-119-4Z" />
      <path fill="#5d8ad7" d="M500 307q-41 21-31 86l-13 24-56-26Z" stroke="none" />
      <path fill={cream} d="M420 279q-9 7-5 25l13-13 12 24 43-41-13-17-42 31Z" />
      <path d="M425 301q-9 35-4 67m65-79q-20 24-18 59" fill="none" />
      <circle fill="#fff4d8" cx="431" cy="322" r="3" strokeWidth="1.5"/>
      <circle fill="#fff4d8" cx="429" cy="349" r="3" strokeWidth="1.5"/>
      <g className="al-right-face">
        <path fill="#24364b" d="M363 197q-21-12-8-31 6-10 21-9 10-26 35-18 30-12 46 2 33-8 36 22 29 15 15 43-2 23-40 34l-20-17-58-42Z"/>
        <path fill="#da9566" d="M471 209q15-13 18 4t-16 20q-16 25-56 24-37-2-39-32-12-4-9-8l8-14q-1-23 14-34l65 1Z"/>
        <path fill="#24364b" stroke="none" d="M366 176q10 24 40 5 26 12 36-4 1 20 16 21l3 17 10-6q-3-51-16-51Z"/>
        <path fill="none" d="M370 186q19 6 36-5 24 14 37-4 2 18 15 21l3 17 10-6m4 11q3-6 7-5m-99-17q7-5 12-1m20 2q9-6 16 1"/>
        <path d="M371 169q13 3 20-7m10 4q13 3 21-9m45 8q22 1 23 17" fill="none" stroke="#526b80" strokeWidth="2.5"/>
        <ellipse cx="390" cy="211" rx="3.3" ry="4.8" fill={ink} stroke="none" />
        <ellipse cx="419" cy="213" rx="3.8" ry="5.1" fill={ink} stroke="none" />
        <ellipse cx="434" cy="229" rx="9" ry="4.3" fill="#ba6249" stroke="none" />
        <path d="M397 230q12 5 22 0-14 20-22 0Z" className="al-smile" fill={cream} strokeWidth="2.4" />
        <g fill="none" strokeWidth="2.8">
          <circle cx="387" cy="212" r="13.3"/>
          <circle cx="424" cy="214" r="15.6"/>
          <path d="M400 211q4-4 8 1m31-1 20-4"/>
        </g>
      </g>
    </g>
  )
}

function Table() {
  return (
    <g>
      <path fill="#b47e56" d="M297 406h26v45h35l7 6H255l6-6h36z"/>
      <rect x="126" y="386" width="369" height="23" rx="11" fill="#e2ab77" />
      <ellipse cx="311" cy="384" rx="186" ry="14" fill="#ffda9c" />
      <g fill="none" stroke="#29384a" opacity=".16" strokeWidth="6">
        <path d="M352 386h60m-181-1h55" />
      </g>
      <path fill="#da9566" d="M401 358q-17-4-24 1-15 0-18 5l-12 6q-9 9 6 8 25 9 43-2l8-8Z" />
      <path fill="none" d="M376 367q-12 1-23 11m29-6q-14 4-17 8"/>
      <path fill="#88adef" d="M482 314q-6 7-19 36l-65 3-7 27q61 19 101 5 29-10 25-41l-1-25" />
      <path fill="#b7d3ff" d="m405 351-5 32-14-3 4-30Z"/>
      <path fill="none" d="m496 355-7 7m-28-11 8 4m-48 6 5 4"/>
      <g transform="translate(327 313)">
        <path fill="#fff7df" d="M46 12q29-8 30 8-3 22-30 21v-8q18 0 20-11 2-8-20-3Z" />
        <path fill="#fff9ed" d="M6 9h50l-4 35q-3 15-21 14T10 45Z"/>
        <ellipse fill="#996446" cx="31" cy="9" rx="25" ry="5" />
        <path stroke="#467aba" fill="none" d="m10 25q24 5 43-1m-43 6q24 5 43-1"/>
      </g>
      <path fill="#8fa9c5" d="M296 392h65l17-11-56-3-24 5Z" />
      <path fill={cream} d="M296 389v-6l60 2 21-8v5l-21 9Z"/>
      <path fill="#91bb99" d="m296 383 24-8 57 2-21 8Z"/>
      <path d="m310 378 50 1" stroke="#ee9967" strokeWidth="4"/>
      <path fill="#f19172" d="M113 319q-19 63 11 68 33 12 110-5l-5-36-61 1q-5-34-12-38"/>
      <path fill="none" d="M168 347q-10-1-17 5m44 1-5 7"/>
      <path fill="#f9c49b" d="m211 356 18-8q9-14 26-12l20 8q7 15-5 25l-53 10Z"/>
      <path fill="#ffc0a4" d="m220 344 9 39-15 3-10-39Z" />
      <g transform="translate(231 316)">
        <path fill="#fff8e7" d="M3 11h55l-6 42q0 11-21 11-20 0-22-10Z"/>
        <ellipse fill="#985b39" cx="30.5" cy="11" rx="27.5" ry="6"/>
        <path d="M10 30q21 5 45-1M10 36q21 5 45-1" stroke="#dc8661" fill="none" />
      </g>
      <path fill="#f9c49b" d="M227 349q0-10 12-11l17 2q9 2 3 9 7 4 2 10 3 8-4 11-5 8-27 5Z" stroke="none"/>
      <path d="M224 348q11-16 33-7 8 4 1 9l-14-2m14 2q8 3 2 10l-15-1m15 1q4 9-5 9l-8-1m8 1q-3 9-22 7l-5-1" fill="none"/>
      <g strokeWidth="2.7" fill="none" stroke="#5e787f">
        <path className="al-curl" d="M264 307q-10-8 0-15t-4-16"/>
        <path className="al-curl" d="M356 303q-9-5-2-15t-2-14"/>
      </g>
    </g>
  )
}

export default function LandingScene() {
  return (
    <svg viewBox="0 0 620 486" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"
      fill="none" stroke={ink} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <Street />
      <Fern x={55} y={401} scale={.8} />
      <LeftSpeaker />
      <RightSpeaker />
      <Table />
      <Fern x={561} y={401} scale={-.91} />
    </svg>
  )
}
