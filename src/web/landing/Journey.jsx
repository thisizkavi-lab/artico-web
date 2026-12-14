import { memo, useId } from 'react'
import { ink, red, paper, Traveller, turn } from './People'
import { Accent, Friend } from './Conversation'

const green = '#266354'
const ochre = '#efb849'

function Cypress({ x, y, size }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-2 0L1-24C-26-15-22-82-4-145L0-138L4-157C17-117 31-24 5-25L4 1Z" fill={green}/>
    <path d="M-16-41L-6-113L-7-63L4-88L-4-40M4-33L15-99L10-46" fill="#174d45"/>
    <path stroke="#93ac72" strokeWidth="2" d="M-7-98l-6 22m0 6l-2 15M8-114l4 23"/>
  </g>
}

function House({x,y,size,wall,roof}) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path fill={wall} d="M-35-59L-10-79L35-59L36 0L-35 1Z"/>
    <path fill="#b47856" opacity=".25" d="M1-58L34-60L33 0H0Z"/>
    <path fill={roof} d="M-42-57L-15-84L21-84L41-58L-1-56L-16-77Z"/>
    <path fill="#426361" d="M-25-48l7-1v15h-7ZM-10-49h8v14h-8ZM8-41h8v11h-8ZM24-43h7v12h-7ZM-19 0v-17a6 6 0 0 1 12 0V0Z"/>
    <path fill="#eec397" d="M15-82v-14h7v20Z"/>
  </g>
}

const HillTown = memo(function HillTown() {
  return <g>
    <path fill="#8da78a" d="M345 336L524 270L633 181Q733 133 831 152L838 365L528 359Z"/>
    <Cypress x={621} y={232} size={.61}/><Cypress x={675} y={204} size={.52}/>
    <Cypress x={696} y={234} size={.95}/><Cypress x={579} y={231} size={.36}/>
    <House x={523} y={275} size={.7} wall={paper} roof="#da734a"/>
    <House x={635} y={264} size={1.08} wall="#e8ad55" roof="#be593b"/>
    <path fill="#fff1cf" d="M547 263L548 148L574 146L576 260Z"/>
    <path fill={red} d="M543 151L562 110L578 150Z"/>
    <path fill="#335754" d="M553 178V164Q560 152 567 164V177Z"/>
    <path fill="none" stroke="#9f8157" strokeWidth="2" d="M562 104V120M548 184L575 182"/>
    <circle cx="561" cy="200" r="8" fill="#e6b358"/>
    <House x={563} y={288} size={.8} wall="#ffe2af" roof="#dd6a3f"/>
    <House x={700} y={298} size={1.38} wall="#f9deb1" roof="#b84b36"/>
    <House x={487} y={308} size={.7} wall="#ebac72" roof="#e46038"/>
    <House x={615} y={312} size={1.16} wall="#fff3d7" roof="#d75735"/>
    <path fill={green} d="M416 323Q425 288 458 311Q471 292 495 303Q511 272 540 288Q555 285 576 308Q619 259 651 298Q709 238 789 269V348Z"/>
    <path fill="#e5ae71" d="M383 335L509 309L501 317L605 303L581 316L738 299L807 318L799 356L575 356Z"/>
    <path fill="#ad714a" d="M463 333l45-12-17 11 53-7-21 13 120-14-39 19Z"/>
  </g>
})

const Sea = memo(function Sea() {
  return <g>
    <circle cx="435" cy="137" r="77" fill="#ffb832"/>
    <path fill="#fef9e9" d="M48 175Q76 158 124 159Q150 117 179 142Q222 140 226 165L285 171ZM369 162L453 154Q468 133 501 150L524 148L541 157Z"/>
    <path fill="#90b8bf" d="M-25 291Q43 234 102 258Q170 220 242 270L320 287L449 260L490 312H-25Z"/>
    <path fill="#709c98" d="M-15 226L71 262L155 281L182 304H-13Z"/>
    <path fill="#488fbb" d="M-15 286L459 284L730 312L766 430H-10Z"/>
    <path fill="#2662a1" d="M-20 317L210 320L102 326L182 333L45 344L278 338L399 365L560 350L854 375L770 419L-8 416Z"/>
    <path fill="#81bacc" d="M55 368L199 355L123 369L277 368L170 383L367 380L313 394L-3 404Z"/>
    <HillTown/>
    <path fill={paper} d="M149 329L197 272L197 328ZM202 289L225 329H202ZM416 348L437 313L437 348Z"/>
    <path fill={red} d="M151 334L228 333L213 341L173 342Z"/>
    <path fill={ink} d="M407 353l47-3-12 6h-24Z"/>
    <path fill="none" stroke="#fff5d9" strokeWidth="2.5" d="M87 348l112-3m8 6l39-1m128-23l33 1m-81 39l78-3m72 9l58-3m-34 15l89-2M182 295l-45 1M374 297l69-2M396 302l22 1"/>
    <path fill="none" stroke="#faf3d7" strokeWidth="5" d="M68 378l66-4M353 341l45-1m30-6l21-1M420 312h21"/>
    <path fill="#fff0ca" d="M-5 395L660 385L790 348V410L-5 445Z"/>
    <path fill="#c9935a" d="M-5 404L692 392L790 363L784 385L-5 423Z"/>
    <path fill="#eccfa2" d="M-5 413L655 398L768 385L771 446L-10 446Z"/>
    <path fill="#b59061" d="M33 421l76-4 1 8-87 1M167 411l26-1-12 10-24-2M431 412l63-8-4 8-64 6M473 420l37-5 3 7-46 1"/>
    <Cypress x={56} y={414} size={2.08}/><Cypress x={101} y={412} size={1.3}/>
    <Cypress x={666} y={420} size={1.31}/><Cypress x={706} y={416} size={2.21}/>
  </g>
})

function Sprig({x, y, rotation, scale, tint}) {
  return <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <path fill="none" stroke={tint} strokeWidth="2" d="M0 0Q-23-71 0-143"/>
    <path fill={tint} d="M-4-30Q-47-32-58-82Q-22-77-4-30M-11-39Q-8-83 31-94Q24-56-11-39M-10-76Q-42-89-41-126Q-12-113-10-76M-9-99Q-5-123 24-136Q22-110-9-99M-4-121Q-10-168 12-178Q23-149-4-121"/>
    <path fill="none" stroke="#bcca8d" strokeWidth="1.6" d="M-11-38Q-21-45-40-65M-6-52L22-81M-12-84L-31-111"/>
  </g>
}

export function Garden({x,y,scale=1}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Sprig x={11} y={0} rotation={29} tint="#659364" scale={1.11}/>
    <Sprig x={0} y={7} rotation={-23} tint={green} scale={1.29}/>
    <Sprig x={-4} y={28} rotation={-72} tint="#296954" scale={.97}/>
    <Sprig x={19} y={28} rotation={72} tint="#255546" scale={.95}/>
    <Sprig x={5} y={0} rotation={-8} tint="#1b4943" scale={.76}/>
    <path fill="none" stroke={green} strokeWidth="3" d="M8 1Q38-47 88-113M-1-5Q-30-99-90-126M24-15L35-143"/>
    {[[-86,-124],[-57,-105],[36,-134],[66,-96],[94,-120],[109,-78],[49,-60]].map(([a,b],i)=>
      <g key={a} transform={`translate(${a} ${b}) rotate(${i*43})`}>
        <path fill={i%3===1?ochre:red} d="M0 11Q-28 1-14-10Q-8-16 0-8Q6-25 15-13Q23 3 0 11"/>
        <circle fill="#8e3f25" cy="1" r="4"/>
      </g>)}
  </g>
}

const Café = memo(function Café() {
  return <g transform="translate(760)">
    <path fill="#f3d5a6" d="M-13 0L765-20L790 445L-35 442Z"/>
    <path fill="#edc081" d="M-13 226L812 165V226L-22 289Z"/>
    <path fill="#365a51" d="M77 173L228 166L225 420L70 421Z"/>
    <path fill="#719385" d="M86 180L211 182L212 312L85 314ZM85 328L209 322L209 410L84 410Z"/>
    <path stroke="#eed9b0" strokeWidth="4" d="M148 180L146 310M86 238L211 235M190 336L191 361"/>
    <path fill="#255049" d="M366 143H681L683 360L365 363Z"/>
    <path fill="#60877e" d="M380 166L521 158V332L377 340ZM532 159L659 163L663 332L539 331Z"/>
    <path fill="#8aac99" d="M389 186L450 177L380 302M633 172L546 288L541 307L664 179"/>
    <path fill="#fff0cf" d="M344 334L704 332L701 352L351 360Z"/>
    <path fill="#e76037" d="M-23 66L739 65L796 167L-21 179Z"/>
    {Array.from({length:13}, (_, i) => <g key={i} transform={`translate(${i*66-27} ${-i})`}>
      <path fill={i%2 ? '#fff1d1' : '#db502f'} d={`M${34-i*3} 66H${97-i*3}L66 183Q38 224 0 184Z`}/>
      <path fill="none" stroke={i%2 ? '#e3c99e' : '#b54831'} strokeWidth="3" d="M2 175L64 173"/>
    </g>)}
    <path fill="#f3daae" d="M243 409l15-212h25l-3 216Z"/>
    <path fill="#b36537" d="M-12 428L700 414L762 440L-20 466Z"/>
    <Garden x={52} y={397} scale={.94}/>
    <path fill="#c85732" d="M-8 361L118 357L98 451L13 453Z"/>
    <path fill="#a04226" d="M-12 356L119 356L117 374L-13 381Z"/>
    <g transform="translate(53 0)">
      <path fill="#253e42" d="M469 304L558 299L578 439L543 440L511 343L497 445L458 444Z"/>
    <path fill={ink} d="M455 434L493 435L497 450L419 450L422 444ZM543 432L579 432L586 449L519 452L521 444Z"/>
    </g>
    <Garden x={725} y={439} scale={1.1}/>
  </g>
})

const Studio = memo(function Studio() {
  return <g transform="translate(1520)">
    <path fill="#d4e2cf" d="M-12 0H769V443L-20 446Z"/>
    <path fill="#ffefd0" d="M28 44L198 39L176 334L20 336Z"/>
    <path stroke="#abc6b2" strokeWidth="10" d="M121 32L107 350M16 199L192 201"/>
    <path fill="#afc9af" d="M409 134L666 116L728 162L695 430L413 435Z"/>
    <path fill="#9fbbaa" d="M-12 23L17 13L5 422L-14 446ZM713 8L777 5V430L722 431Z"/>
    <path fill="#eac896" d="M700 14L724 6L738 419L697 423Z"/>
    <path fill="#86b5c1" d="M30 53L193 40L178 105L30 90Z"/>
    <path fill="#f1bf65" d="M127 146L193 103L172 299L140 310Z"/>
    <path fill="#46736c" d="M45 235L49 152L99 110L102 225Z"/>
    <path stroke="#8d633d" strokeWidth="9" d="M496 252L423 448M564 243L656 448M521 250L531 418"/>
    <path fill="#fff8e6" d="M372 110L674 104L670 341L379 346Z"/>
    <path fill={ink} d="M370 103L678 98L675 108L375 115ZM365 341L693 333L690 346L370 352Z"/>
    <path fill="#364f49" d="M409 144L507 139L503 146L410 152ZM412 159L455 155L457 159L411 163Z"/>
    <path fill={ochre} d="M601 286L642 283V166L604 167Z"/>
    <path fill="#638d74" d="M538 285L574 283L574 222L537 223Z"/>
    <path fill="#335db4" d="M474 287L512 285L510 250H476Z"/>
    <path fill="none" stroke="#344840" strokeWidth="2.5" d="M423 213L427 289L647 285M466 302l49-1m24-1h34m25-1h43"/>
    <path stroke={red} fill="none" strokeWidth="5" d="M452 247Q540 224 595 151M579 151L599 146L598 165"/>
    <Garden x={106} y={388} scale={1.15}/>
    <path fill="#986246" d="M57 355L160 354L152 438L72 439Z"/>
    <path stroke="#d4a971" strokeWidth="5" d="M55 367L160 365M63 381L157 381"/>
  </g>
})

function Listener({ x, y, shirt, hair, scale }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path fill={shirt} d="M-69 130Q-75 77-31 68L22 62Q81 67 86 126L76 200H-53Z"/>
    <path fill="#ce8356" d="M-27 15L15 25L21 67L-16 79L-23 72Z"/>
    <path fill={hair} d="M-25 60Q-39 39-33 20Q-41 3-22-6Q-3-22 15-8Q48-7 40 27L24 65Q-6 82-25 60"/>
    <path stroke="#ebc693" opacity=".6" fill="none" strokeWidth="2" d="M26 14Q39 29 15 60M-29 6Q-23-4-14-3"/>
  </g>
}

function Gulls({ time }) {
  return <g stroke={ink} strokeWidth="2.7" fill="none">
    {[[159,141,1.1],[121,160,.65],[217,94,.7],[537,77,.57]].map(([x,y,size],i) => {
      const wing = Math.sin(3*time+i)*8
      return <path key={i} transform={`translate(${x+time*6} ${y+Math.sin(2*time+i)*3}) scale(${size}) rotate(-10)`}
        d={`M-23 ${wing-9}Q-6 -10 0 0Q5 -9 21 ${wing-6}`}/>
    })}
  </g>
}

const Panorama = memo(function Panorama() {
  return <>
    <path fill="#c5e0ed" d="M-2 0H3050V440H-2Z"/>
    <g><Sea/></g>
    <g transform="translate(2280)"><Sea/></g>
    <Café/>
    <Studio/>
    <path fill="#b37349" d="M726 0L754 3L737 413L713 401Z"/>
    <path fill="#dfb172" d="M752 11L772 3L759 421L737 431Z"/>
    <path fill="#bf8757" d="M1477 0H1519L1507 429L1471 435Z"/>
    <path fill="#f1d8a7" d="M0 437H3040V536H0Z"/>
    <path fill="#ffedc5" d="M902 460L2043 436L1916 462L961 471Z"/>
    {[0,2280].map(x => <path key={x} fill="#ffedc5" transform={`translate(${x} 0)`} d="M0 450L760 445L730 458L230 464L0 482Z"/>)}
    {Array.from({length:4},(_,i) => <path key={i} fill="#c2955f" transform={`translate(${i*760} 0)`}
      d="M80 458l75-2-42 5ZM145 473l70 2-19 3ZM483 452l82-4-6 4ZM448 465l29-1-5 3ZM293 488l83-1-42 3Z"/>)}
  </>
})

const Foreground = memo(function Foreground() {
  return <>
    <Garden x={40} y={502} scale={1.12}/>
    <Garden x={707} y={490} scale={1.18}/>
    <Garden x={1512} y={491} scale={.87}/>
    <Listener x={2063} y={375} shirt="#b24b29" hair="#4a3930" scale={1.3}/>
    <Listener x={2200} y={330} shirt="#416a62" hair={ink} scale={1.42}/>
    <Garden x={2320} y={502} scale={1.12}/>
    <Garden x={2987} y={490} scale={1.18}/>
  </>
})

// A stop lasts three seconds. Ease the first and last half step while
// preserving a constant speed (and matching foot contact) between them.
function walk(time) {
  const local = time%8
  const travelled = Math.min(local,5)
  const ramp = .55
  let distance = travelled - ramp/2
  if (travelled < ramp) distance = travelled**2/(2*ramp)
  if (travelled > 5-ramp) distance = 5-ramp - (5-travelled)**2/(2*ramp)
  return {
    x: (Math.floor(time/8) + distance/(5-ramp)) * 760,
    stride: Math.max(0, Math.min(1, local/ramp, (5-local)/ramp)),
  }
}

export function Journey({ time }) {
  const id = useId()
  // Open at the seaside and wrap the panorama while stationary.
  const t = (time + 22.9)%24
  const {x, stride} = walk(t)
  const hello = t>4 && t<8
  const stage = t>12 && t<16
  const speak = hello || stage
  const lift = speak ? Math.min(1, (t%8-4)*1.65, (8-t%8)*2.3) : 0
  const greeting = hello && t<5.8
  const givingTalk = stage || (hello && !greeting)
  const parting = Math.max(0, Math.min(1, (t-8)*1.5))
  const wave = Math.sin(Math.PI*parting)
  const birds = t > 18 ? t-24 : t
  return <svg viewBox="0 0 760 540" aria-hidden="true" className="al-journey-scene">
    <defs>
      <clipPath id={id}>
        <path d="M22 433L30 409L21 410L41 345L32 352L55 298L39 310L56 269Q82 170 157 117L146 115Q246 45 380 35L362 27L453 32L443 24C570 42 633 102 666 154L677 150L699 218L706 199L711 250L716 238L724 318L738 298L729 378L738 375L731 430L753 462L730 458L741 487L667 478L678 485L605 481L621 487L523 477L530 485L420 484L439 490L354 487L373 494L214 484L235 492L87 479L97 485L22 472L33 468L5 460Z"/>
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>
      <g transform={`translate(${-x} 0)`}>
        <Panorama/>
        <g transform={`translate(${t>18?2280:0} 0)`}><Gulls time={birds}/></g>
        <g transform="translate(1318 100) scale(1.05)">
          <Friend time={time} talking={greeting && Math.sin(time*18)>.1} greet={hello ? .17*lift : wave*.36}/>
        </g>
        {greeting && <Accent x={1252} y={151} facing={-1} strength={lift}/>}
      </g>
      <g transform="translate(305 80) scale(1.045)">
        <Traveller phase={turn*(x/760*4+.5)} stride={stride}
          time={time} lift={lift*(stage ? .63 : 1)} speaking={givingTalk && Math.sin(16*time)>-.2}
          tilt={speak ? Math.sin(time*4)*3 : -4}/>
        {givingTalk && <Accent x={66} y={44} strength={.68*lift}/>}
      </g>
      <g transform={`translate(${-x} 0)`}><Foreground/></g>
    </g>
  </svg>
}
