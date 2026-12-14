import { memo } from 'react'
import { ink, paper, red, coat } from './People'
import { Accent, Friend, SeatedLearner } from './Conversation'
import { Garden } from './Journey'

function ease(amount) {
  const t = Math.max(0,Math.min(1,amount))
  return (3-2*t)*t*t
}

const Window = memo(function Window() {
  return <g>
    <path fill="#d6e8eb" d="M150 55L552 38L567 291L135 295Z"/>
    <circle fill="#eeba4b" cx="421" cy="113" r="42"/>
    <path fill={paper} d="M308 93Q326 78 347 79Q371 59 393 85L418 90ZM460 133L528 117L565 128L567 134Z"/>
    <path fill="#91afa2" d="M144 172L182 147L235 194L296 166L357 205L456 154L511 175L560 141L562 297L136 297Z"/>
    <path fill="#5d8770" d="M143 198Q195 150 230 217Q262 149 300 234Q361 182 402 208Q458 184 500 231Q511 177 563 198L565 283L139 294Z"/>
    <path fill="#f6d5a7" d="M312 282L315 224L378 210L405 232V279ZM445 285L446 227L469 197L536 227L539 289Z"/>
    <path fill="#dc7343" d="M305 225L331 200L377 199L410 232L375 215L355 230ZM431 229L467 194L515 196L545 231L493 227L467 203Z"/>
    <path fill="#406d68" d="M329 243h11v16h-10ZM378 244h9v16h-9ZM459 237h11v19h-11ZM490 237h11v19h-11Z"/>
    <path stroke={paper} strokeWidth="11" d="M356 47L352 293M145 166L555 153M137 283L571 280"/>
    <path stroke="#a7b0a2" strokeWidth="3" fill="none" d="M132 301L146 48L554 33L572 295M124 296L582 290"/>
  </g>
})

function Book({amount}) {
  return <g>
    <path fill={coat} d="M-65-9L42-29L196-12L117 18L34 11L-63 1Z"/>
    <path fill="#f4ddaf" d="M-53-16L9-41L62-19L130-34L188-14L115 13L42 8L-52-6Z"/>
    <path fill="#fffdf6" stroke="#ac9165" strokeWidth="1.6" d="M-61-12L-4-37Q43-44 71-27Q122-40 186-18L121 7Q69-3 47 5Q14-10-61-12Z"/>
    <path fill="none" stroke="#927c53" strokeWidth="1.5" d="M71-27L47 5M90-21l44 2m-49 4l37 1m-46 5l29 2"/>
    <path fill="none" stroke={ink} strokeWidth="2.3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-amount} d="M-1-27l34 4M-11-21l49 5M-20-16l58 7"/>
  </g>
}

function Headset() {
  return <g>
    <path d="M-8-4Q18-66 69-18" fill="none" stroke={ink} strokeWidth="8"/>
    <path d="M-8-4Q18-66 69-18" fill="none" stroke="#eaaa39" strokeWidth="4"/>
    <path fill={ink} d="M-16-20L8-20L17-3Q4 7-10 4ZM47-9L61-26L79-18L76 5L52 2Z"/>
    <path fill="#eaaa39" d="M-16-19L-9-20L-3 3L-11 4ZM63-26L79-18L75 3L62 2Z"/>
  </g>
}

export function Study({ time }) {
  const t = time%16
  const chat = ease((t-8.4)/1.5) - ease((t-14.3)/1.4)
  const headset = ease((t-2.8)/.62) - ease((t-8.05)/.52)
  const listen = headset > .5
  const shadow = t>5.3 && t<8.4
  const reply = t>11.7 && t<14.2
  const mouth = Math.sin(16*time)>-.1
  const tilt = 16 - 19*ease(t-2.55) + 19*ease(t-14.6) + Math.sin(4*time)*(listen?4:2)
  const write = t<3 || t>15.5
  return <svg viewBox="0 0 680 445" aria-hidden="true">
    <Window/>
    <g transform="translate(104 288) scale(.8)">
      <Garden x={0} y={-13} scale={.82}/>
      <path fill="#c95b35" d="M-52-32L59-31L44 63L-34 64Z"/>
      <path stroke="#843f2a" fill="none" strokeWidth="4" d="M-49-16l105-2"/>
    </g>
    <path fill="#ecbf7d" d="M29 334L637 326L668 387L437 399L371 396L401 401L61 393L87 388L25 383L45 377Z"/>
    <path stroke="#bd834f" strokeWidth="3" fill="none" d="M68 404L347 407M407 406L617 397M145 373L50 369M419 382L541 380"/>
    <path fill="#285344" d="M129 331L118 248Q105 207 188 227L231 336"/>
    <g transform={`translate(${290-57*chat} ${366-3*chat})`}>
      <Book amount={ease(t/3)-ease(t-14.5)}/>
    </g>
    <g transform={`translate(${227-43*chat} 83) scale(1.34)`}>
      <SeatedLearner time={time} writing={write} angle={tilt} conversation={chat} listen={headset} talking={(reply||shadow)&&mouth}/>
      {(reply||shadow) && <Accent x={62} y={55} strength={.8+Math.cos(17*time)*.08}/>}
      {listen && !shadow && <path fill="none" stroke={coat} strokeWidth="3" strokeLinecap="round"
        d="M-48 52Q-49 61-43 65M-60 49Q-61 61-54 71"/>}
    </g>
    <g transform={`translate(${494+102*(1-chat)} 79) scale(1.3)`} opacity={chat}>
      <Friend time={time} talking={!reply && mouth} greet={reply ? 0 : .2}/>
      {t>9.7 && t<11.5 && <Accent x={-65} y={53} facing={-1} strength={.8}/>}
    </g>
    <g transform="translate(475 378)">
      <path fill="#285344" d="M-60 0L-63-15L60-25L60-2Z"/>
      <path fill={paper} d="M-54-11L59-21V-6L-54-2Z"/>
      <path fill={red} d="M-43-15L-41-32L78-31L76-15Z"/>
      <path stroke={paper} strokeWidth="2" d="M-33-31v15m6-15v15m87-16v15"/>
      {headset < 1 && <g opacity={1-headset} transform={`translate(-13 ${-36 - 12*headset})`}><Headset/></g>}
    </g>
    <g transform="translate(111 366)">
      <path fill="none" stroke="#285048" strokeWidth="7" d="M-22-39Q-57-51-48-22Q-41-12-21-12"/>
      <path fill="#346956" d="M-27-48H26L21-3Q-1 4-22-3Z"/>
      <path fill="#754830" d="M-24-47Q0-52 23-47Q-3-42-24-47"/>
      <path stroke="#abb6af" fill="none" strokeWidth="2.5" d="M1-59Q-11-68-2-77T-3-96M10-65Q4-71 11-79"/>
    </g>
  </svg>
}
