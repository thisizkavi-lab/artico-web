import { useId } from 'react'

function Window({x,y,w=56,h=56,box=false}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x="-4" y="-4" width={w+8} height={h+8} rx="2" fill="#adbaaf"/>
    <rect width={w} height={h} rx="1" fill="#e1ede7" stroke="#345354" strokeWidth="3"/>
    <path d={`M${w/2} 0v${h}M0 ${h/2}h${w}`} stroke="#345354" strokeWidth="2"/>
    <path d={`m6 ${h-5} ${Math.max(8,w/2-3)} -${Math.round(h*.48)} m${Math.round(w/2+4)} -${Math.round(h*.32)} -${Math.round(w*.36)} ${Math.round(h*.43)}`} fill="none" stroke="#fcfff5" strokeWidth="2" opacity=".65"/>
    <path d={`M-7 ${h+3}h${w+14}v5H-7z`} fill="#6b7e69"/>
    {box && <><path d={`M1 ${h+4}h${w-2}l-4 9H7z`} fill="#926148"/><path d={`M4 ${h+3}q10 -13 19-4t17 -3t12 7`} fill="#557253" stroke="#426451" strokeWidth="1.7"/></>}
  </g>
}

function Plant({x,y,s=1}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#476858" strokeWidth="2">
    <path d="M0 0q8-20 2-40M5-16q12-10 15-18M3-13q-9-12-19-14"/>
    <path fill="#76936a" d="M3-23Q-8-30-1-46Q10-39 3-23ZM11-20q0-17 13-18-1 13-13 18ZM-2-14q-15-2-18-16 13-2 18 16Z"/>
    <path d="M-10-1h23L10 12H-6z" fill="#b87c5d" stroke="#814f41"/>
    <path d="M-12-4h27v5h-27z" fill="#ca9573" stroke="#814f41"/>
  </g>
}

function Tree({x,y,s=1}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-1 13C2-10 3-27-3-48M0-21l20-19M1-22L-19-38" fill="none" stroke="#6f7056" strokeWidth="5" strokeLinecap="round"/>
    <path d="M-3-72q-27-16-40 9-15 6-14 28 3 22 30 19 13 12 35 3 29 4 43-13 14-28-9-35-6-24-45-11Z" fill="#8aa079"/>
    <path d="M-20-66q-27 14-18 34 7 14 23 15M16-67q22 10 25 30M-25-50q26-13 55 3" stroke="#5c815e" strokeWidth="1.9" fill="none" opacity=".58"/>
  </g>
}

function Dresser({x,y,w=42,h=37,knobs=3}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x="1" y="3" width={w} height={h} rx="2" fill="#ad7756" stroke="#664c42" strokeWidth="1.4"/>
    <path d={`M1 ${h+1}v5m${w-4} -5v5`} stroke="#664c42" strokeWidth="2"/>
    {Array.from({length:knobs},(_,i)=>{
      const step=(h-8)/knobs, off=7+i*step
      return <g key={i}><rect x="4" y={off} width={w-6} height={step-1} rx="1" fill={i%2?'#b7835e':'#c5926b'} stroke="#7e5684" strokeWidth=".4"/><circle cx={Math.round(w/2)+1} cy={off+step*.5} r="1.6" fill="#564238"/></g>
    })}
    <path d={`M0 4h${w+2}`} stroke="#694c40" strokeWidth="2"/>
  </g>
}

function Rug({x,y,w,h,color='#bd8066'}) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx={w/2} cy={h/2} rx={w/2} ry={h/2} fill={color} stroke="#835a4d" strokeWidth=".6"/>
    <ellipse cx={w/2} cy={h/2} rx={Math.max(3,w/2-6)} ry={Math.max(3,h/2-3)} fill="none" stroke="#f2c99e" strokeWidth="1.2"/>
    <path d={`M${w*.27} ${h*.5}h${w*.46}`} stroke="#f2c99e" strokeWidth="1.3" strokeDasharray="3 4"/>
  </g>
}

function Roof({id,cutaway=false}) {
  return <g>
    {!cutaway && <>
      <path d="M118 228 414 82l301 146h-35L414 102 149 232Z" fill="#69473d"/>
      <path d="M125 221 415 71 713 221H125Z" fill="#926455" stroke="#5e493f" strokeWidth="2"/>
      <path d="M125 221 415 71 713 221H125Z" fill={`url(#${id}-shingle)`} opacity=".64"/>
    </>}
    <path d="M119 223 415 69l301 155-13 9L414 84 132 233Z" fill="#6f4f43" stroke="#5e493f" strokeWidth="1.7"/>
    <path d="M410 75 665 201M129 224 414 76" stroke="#c68a6d" strokeWidth="2" fill="none" opacity=".55"/>
  </g>
}

function Outside({id}) {
  return <>
    <path d="M0 370Q93 331 180 376T386 354Q529 329 672 348t158-13v220H0Z" fill="#e5e3c9"/>
    <path d="M0 410Q169 368 290 409t220-20 320 7v159H0Z" fill="#d8dfbb"/>
    <path d="M18 390Q100 382 160 396m512-20 134 16M26 500q48-21 118-10m355 17q57 12 100-8"
      stroke="#a5ae84" strokeWidth="1.4" fill="none"/>
    <path d="M568 450q71-3 76 21l49 20 115 64H532l3-53Z" fill="#bfb5a1" stroke="#a39987" strokeWidth="2"/>
    <path d="m589 478 35 16 94 61M553 508l114 47m-88-56 77-2m-62 14 91 3"
      stroke="#a39987" strokeWidth=".9" fill="none" opacity=".75"/>
    <path d="M639 352q72 5 166 45v47l-171-45Z" fill="#a8bb89" opacity=".75"/>
    <path d="M666 350 805 388M666 371l139 36M667 343v45m43-35v45m44-31v44m51-27v45"
      stroke="#9e927a" strokeWidth="3" fill="none"/>
    <Tree x={97} y={401} s={1.17}/><Tree x={766} y={405} s={1.02}/>
    <path d="M91 451q48-39 105-27l44 27-37 30-102-9Z" fill="#a7a675" stroke="#828455" strokeWidth="1.2"/>
    <path d="M98 451q62 9 115-8M112 467q28-12 84-8" stroke="#686e54" strokeWidth="2" fill="none" opacity=".55"/>
    {[[103,446,.52],[126,446,.68],[155,452,.75],[185,451,.6],[158,472,.55],[113,467,.48]].map(([x,y,s])=><Plant key={x+'-'+y} x={x} y={y} s={s}/>)}
    <path d="M151 245 675 241l24 11v197l-24 17H151Z" fill="#b4ae91" stroke="#756953" strokeWidth="2.7"/>
    <path d="M151 220h521v241H151Z" fill="#e8dfc2" stroke="#756953" strokeWidth="2.5"/>
    <path d="M151 220h521v241H151Z" fill={`url(#${id}-siding)`} opacity=".64"/>
    <path d="M175 223 413 102l245 121Z" fill="#e5d9ba"/>
    <path d="M175 223 413 102l245 121Z" fill={`url(#${id}-siding)`} opacity=".62"/>
    <path d="M546 110v51l39 17v-68Z" fill="#98765e" stroke="#684f41" strokeWidth="1.8"/>
    <path d="M541 108h49v10h-49zM547 128h36m-36 14h36m-36 14h36"
      stroke="#705346" strokeWidth="1.8" fill="none"/>
    <Roof id={id}/>
    <path d="M162 228H663v14H162Z" fill="#e5d9ba" stroke="#756953" strokeWidth="1.6"/>
    <Window x={386} y={174} w={60} h={50}/>
    <Window x={207} y={252} w={67} h={62} box/>
    <Window x={365} y={251} w={61} h={58}/>
    <Window x={508} y={245} w={68} h={66}/>
    <Window x={194} y={349} w={84} h={60} box/>
    <Window x={499} y={358} w={94} h={59}/>
    <path d="M477 286h135v39H477Z" fill="#a47d58" stroke="#655245" strokeWidth="2"/>
    <path d="M477 292h135m-128 2v33m17-33v33m18-33v33m17-33v33m17-33v33m17-33v33m18-33v33m16-33v33"
      stroke="#604d40" strokeWidth="3" fill="none"/>
    <path d="M468 324h148v9H468Z" fill="#765847" stroke="#655245" strokeWidth="2"/>
    <Plant x={590} y={307} s={.62}/>
    <path d="M360 452V350q0-20 17-20h42q19 0 19 19v103Z" fill="#496e60" stroke="#354b48" strokeWidth="3"/>
    <path d="M374 447v-93h51v93z" fill="#587d70" stroke="#395a54" strokeWidth="1.6"/>
    <path d="M378 360h43v31h-43z" fill="#cddfd0" stroke="#395a54" strokeWidth="2"/>
    <path d="M400 361v30m-22 15h42m-42 32h42" stroke="#395a54" strokeWidth="1.4"/>
    <circle cx="415" cy="411" r="3.1" fill="#e1bd7d"/>
    <path d="M318 339 389 306l76 29v9H318Z" fill="#9d6c53" stroke="#655245" strokeWidth="2"/>
    <path d="M311 340h160v8H311Zm11 9v105h9V349Zm128 0v105h10V349Z" fill="#787b61" stroke="#595c4d" strokeWidth="1.8"/>
    <path d="M313 449h163v11H313Zm29 13h100v11H342Zm-9 11h119v10H333Zm-10 10h137v10H323Z" fill="#a98869" stroke="#78604c" strokeWidth="1.6"/>
    <path d="M317 461h155" stroke="#6b584c" strokeWidth="1.6"/>
    <Plant x={456} y={440} s={.65}/><Plant x={319} y={441} s={.58}/>
    <path d="M18 528q55-18 99-3m45 11q26-14 52-8m31-17q21-10 45-7m-134 33q52 8 113 5m449-10q26-12 60 3"
      stroke="#809464" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </>
}

function Cutaway({id}) {
  return <>
    <path d="M0 495h830v122H0Z" fill="#eae2d2"/>
    <path d="M0 514h830v103H0Z" fill={`url(#${id}-soil)`} opacity=".75"/>
    <path d="M142 231 414 96l273 134v361H142Z" fill="#c0a289" stroke="#695746" strokeWidth="3"/>
    <path d="M154 226 414 105l261 121v365H154Z" fill="#eedfc6" stroke="#715b4c" strokeWidth="2"/>
    <path d="M161 227 415 106l255 121v19H161Z" fill="#ead5b7"/>
    <path d="M170 230 413 115l239 115M187 230 412 127l224 103M416 125v104" stroke="#947556" strokeWidth="6" fill="none" opacity=".87"/>
    <path d="M176 232h491m-357 0 40-70m196 70-42-70" fill="none" stroke="#b18864" strokeWidth="4"/>
    <Roof id={id} cutaway/>
    <path d="M349 233h139m-43-15h42v15h-42zm-76-7h47v21h-47zm27-24h34v42h-34z" stroke="#856649" strokeWidth="1.4" fill="#c99968"/>
    <path d="m396 188 17 4 17-4m-17 4v34m31-6h42m-111-3h35" stroke="#866a51" strokeWidth="1.1" fill="none"/>
    <path d="M153 246h523v138H153Zm0 143h523v108H153Zm0 114h523v86H153Z" fill="#f3e7cd"/>
    <path d="M158 251h230v128H158Z" fill="#eadbd2"/>
    <path d="M391 250h166v129H391Z" fill="#d1e2db"/>
    <path d="M391 250h166v129H391Z" fill={`url(#${id}-tile)`} opacity=".9"/>
    <path d="M561 250h112v129H561Z" fill="#eadfbe"/>
    <path d="M157 389h178v107H157Z" fill="#e7dfc5"/>
    <path d="M342 389h140v107H342Z" fill="#e9d9c3"/>
    <path d="M487 389h186v107H487Z" fill="#ead9bd"/>
    <path d="M487 389h186v107H487Z" fill={`url(#${id}-tile)`} opacity=".55"/>
    <path d="M157 505h321v84H157Z" fill="#d5bea1"/>
    <path d="M484 505h190v84H484Z" fill="#c4d6d0"/>
    <path d="M154 375h520v8H154Zm0 113h520v9H154Zm0 91h520v9H154Z"
      fill={`url(#${id}-wood)`} stroke="#987657" strokeWidth="1"/>
    <path d="M386 246h7v140h-7zm169 0h7v140h-7zM334 387h7v108h-7zM480 387h7v108h-7zm-3 115h7v88h-7z"
      fill="#ad8b72" stroke="#795f52" strokeWidth="1.4"/>
    <Window x={285} y={254} w={42} h={37}/>
    <Window x={468} y={256} w={25} h={27}/>
    <Window x={626} y={278} w={26} h={25}/>
    <Window x={188} y={397} w={52} h={38}/>
    <Window x={365} y={395} w={75} h={43}/>
    <Window x={567} y={394} w={35} h={29}/>
    <Window x={511} y={513} w={38} h={20}/>
    <g stroke="#705847" strokeWidth="1.6">
      <path d="M198 362v-52q0-7 7-7h63v55Z" fill="#956e6f"/>
      <path d="M206 323H272q16 0 18 13v19h-84z" fill="#f0d1af"/>
      <path d="M206 341h84v16h-84z" fill="#a26866"/>
      <path d="M209 335v-9q20-5 37 0l2 9Z" fill="#f4e2c8"/>
      <path d="M248 336h38m-75 21v9m75-9v9" stroke="#705847"/>
      <Dresser x={164} y={333} w={29} h={26} knobs={1}/>
      <path d="M181 328v-21m-12 1h24l-5-14h-15z" fill="#e2b477"/>
      <path d="M309 291h46v43h-46zM332 291v43" fill="#af8a63"/>
      <path d="M328 311v5m8-5v5" stroke="#624c3c"/>
      <Dresser x={304} y={342} w={47} h={28} knobs={2}/>
      <Dresser x={355} y={313} w={29} h={55} knobs={4}/>
    </g>
    <g stroke="#688a81" strokeWidth="1.7">
      <path d="M392 295h56v48h-56z" fill="#a2c8bc" opacity=".68"/>
      <path d="M397 292v48m46-49v51m-47-50h49m-20 7q-5-8-15 0m15 0v13" stroke="#638d85" fill="none" />
      <path d="M410 345h63q5 0 3 5l-6 12h-51q-5-4-9-17z" fill="#fcf0d8"/>
      <path d="M412 346h65" stroke="#5f8078" strokeWidth="2.3"/>
      <path d="M463 345v-7q0-5 7-5v5" fill="none"/>
      <path d="M490 293h30m-25 2v28h16v-28" fill="#b17b68"/>
      <path d="M514 331h15v12q14 0 14 8t-8 10h-18v-15h-3Z" fill="#fbefdb"/>
      <path transform="translate(-9 0)" d="M549 317v46m-13-47h25q-2 9-12 9-10 0-13-9zm9-3v-6q6-3 8 2" fill="#faf0de"/>
    </g>
    <g stroke="#745848" strokeWidth="1.5">
      <path d="M565 277h35v92h-35z" fill="#a57858"/>
      <path d="M568 303h29m-29 26h29m-29 25h29" stroke="#674b3d"/>
      <path d="M571 285v15m7-13v13m7-16v16m7-15v15m-21 7v18m9-17v17m7-14v14m-14 10v15m9-13v12m7-15v15" stroke="#e0bd89" strokeWidth="3"/>
      <path d="M609 323h55v6h-55zm5 6v39m45-39v39" fill="#a98461" />
      <path d="M626 320l11-5 10 3-11 4z" fill="#e9ebd2"/>
      <path transform="translate(-5 0)" d="M648 340h24v9h-24zm18-23h8v27m-23 3v19m19-18v19" fill="#958671"/>
      <path d="M653 248v21m-10 7 5-9h11l6 9z" fill="#e0b16c"/>
    </g>
    <Rug x={188} y={470} w={119} h={21}/>
    <g stroke="#6c6250" strokeWidth="1.5">
      <path d="M179 453v-21q0-8 9-8h60q11 0 11 10v21h-80z" fill="#809374"/>
      <path d="M176 441h11v-8h62v8h13v21h-86z" fill="#9ea982"/>
      <path d="M187 445h25v11h-25zM214 445h35v11h-35z" fill="#b2b893"/>
      <path d="m222 437 3-13 13 4-3 14Z" fill="#b88260"/>
      <path d="M176 463v5m86-5v5" />
      <path d="M272 462v-29h24q4 0 4 8v21z" fill="#b08364"/>
      <path d="M268 449h8v-14h23v13h8v18h-39Z" fill="#bd9575"/>
      <path d="M272 467v7m31-7v7" />
      <path d="M303 406h25v17h-25z" fill="#3d5150" stroke="#596660"/>
      <path d="m307 409 16 .6v10h-16z" fill="#7a9490"/>
      <path d="M314 424v6m-14 1h31m-26 4v17m21-17v17" />
    </g>
    <g stroke="#765749" strokeWidth="1.5">
      <path d="M365 444h13v29h-13zm69 0h13v29h-13z" fill="#a97a5e"/>
      <path d="M364 458q39-17 84 0v8h-84Z" fill="#c18c66"/>
      <path d="M370 466v20m70-20v20" />
      <path d="M381 456q19-8 36-3m-14-4v-8m-6-3 8-3 5 5-5 4-6-2" stroke="#807353" fill="#aaa582"/>
    </g>
    <g stroke="#765f4b" strokeWidth="1.5">
      <path d="M493 411h35v74h-35z" fill="#88a49e"/>
      <path d="M493 441h35m-8-25v16m0 14v22" stroke="#496f67" />
      <path d="M555 395h40v31h-40z" fill="#b99165"/><path d="M574 395v31m-22 0h45" stroke="#846649"/><path d="M614 395h42v31h-42z" fill="#95714f"/><path d="M616 416h37" stroke="#675644"/><path d="M618 407h12l-2 7h-7Zm14 3h12l-2 4h-8Zm-12 10h22v2h-22z" fill="#f6ebd4" stroke="#715d4c" strokeWidth=".8"/><path d="M647 396l16-4v34l-16-1z" fill="#b99165"/>
      <path d="M534 447h134v38H534Z" fill="#ba9572"/>
      <path d="M534 445h135v7H534Z" fill="#7b7970"/>
      <path d="M548 451h34v34h-34Z" fill="#a5b7ad"/>
      <path d="M551 454h26m7-2v31m26-30v32" stroke="#6b695e"/>
      <g transform="translate(-24 0)"><path d="M640 447h33v38h-33z" fill="#767d77"/>
      <path d="M642 457h28m-23 4h17v16h-17zm-3-11h22" fill="#4f6763" stroke="#424f4f"/>
      <circle cx="648" cy="450" r="2.2" fill="#bad0c3"/><circle cx="663" cy="450" r="2.2" fill="#bad0c3"/></g>
      <g transform="translate(-7 0)"><path d="M592 445h28l-4 8h-18z" fill="#b6c9c0" stroke="#526f66"/><path d="M609 444v-7q-8-4-8 3" fill="none" stroke="#526f66"/></g>
      <path transform="translate(-23 0)" d="M677 468h16l-2 20h-12zM675 467h20" fill="#87998b" stroke="#526a5c"/>
    </g>
    <g stroke="#706755" strokeWidth="1.6">
      <path d="M205 548h57v29h-57z" fill="#a1aaa0"/>
      <path d="M203 547h61v6h-61zm18 8h17" fill="#c2c9b7"/>
      <path d="M357 527h76m-72 0v51m68-51v51m-65-29h60m-60 17h60" fill="none" stroke="#816b4e" strokeWidth="2.5"/>
      <path d="M371 535h20v13h-20zM396 533h17v15h-17zm-16 17h17v15h-17z" fill="#bc986d"/>
      <path d="M555 535h33v36h-33zm38 0h33v36h-33z" fill="#f0efdc"/>
      <circle cx="572" cy="556" r="10" fill="#829b97"/><circle cx="610" cy="556" r="10" fill="#829b97"/>
      <path d="M602 540h20m-59 0h20m-63-10h27v6h-27z" />
      <g transform="translate(-5 0)"><path d="M645 549h29l-2 25h-25Z" fill="#94a89a"/>
      <path d="M643 549l4-6h25l4 6Z" fill="#c1cbb2"/><path d="M656 546v-4h8v4m-13 9 1 13m15-13-1 13" fill="none" stroke="#63786c" strokeWidth="1.3"/></g>
    </g>
    <path d="M137 243h551v7H137Zm0 140h551v7H137Zm0 112h551v8H137Zm0 94h551v7H137Z"
      fill="#a88366" stroke="#735a4b" strokeWidth="1.7"/>
    <path d="M140 243v349m543-349v349" stroke="#775b49" strokeWidth="10"/>
    <path d="M450 487v-12h5v-12h5v-12h5v-12h5v-12h5v-12h5v-12h5v-14h5v98Z"
      fill="#c59b72" stroke="#84674e" strokeWidth="1.4"/>
    <path d="M454 465 489 384m-30 67v14m13-38v15m12-39v15" fill="none" stroke="#79624a" strokeWidth="2"/>
    <path d="M701 291h43m-43 165h43" stroke="#9b8169" strokeWidth="1.4" strokeDasharray="3 5"/>
  </>
}

export default function VocabularyHouseArt({ view, box }) {
  const id=useId()
  return <svg className="vhs-illustration" aria-hidden="true" viewBox={box.join(' ')} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={id+'-paper'} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor="#f5efdc"/><stop offset="1" stopColor="#eee6d1"/>
      </linearGradient>
      <pattern id={id+'-grain'} width="23" height="23" patternUnits="userSpaceOnUse">
        <path d="M1 2h1m14 6h1m-6 8h1m8 5h1m-18-3h1" stroke="#9e8d69" strokeWidth=".59" />
      </pattern>
      <pattern id={id+'-shingle'} width="27" height="13" patternUnits="userSpaceOnUse">
        <path d="M0 11q7 5 14 0 7 5 14 0m-21 1V4m14 9V4" fill="none" stroke="#513f37" strokeWidth="1.2"/>
        <path d="M0 9q7 4 14 0 7 4 14 0" stroke="#cb9274" strokeWidth=".55" fill="none"/>
      </pattern>
      <pattern id={id+'-siding'} width="40" height="8" patternUnits="userSpaceOnUse">
        <path d="M0 7h40" fill="none" stroke="#b69f7d" strokeWidth=".9"/>
      </pattern>
      <pattern id={id+'-tile'} width="16" height="13" patternUnits="userSpaceOnUse">
        <path d="M0 12.5h16m-.5-13v13" fill="none" stroke="#a19881" strokeWidth=".5" opacity=".52"/>
      </pattern>
      <pattern id={id+'-wood'} width="37" height="12" patternUnits="userSpaceOnUse">
        <rect width="37" height="12" fill="#be956d"/><path d="M0 7h37M8 2h12m-4 8h16" stroke="#937455" strokeWidth=".8" opacity=".72"/>
      </pattern>
      <pattern id={id+'-soil'} width="22" height="15" patternUnits="userSpaceOnUse">
        <path d="m2 3 3 1m14 6 2-2M8 12l3-1" stroke="#a4947a" strokeWidth="1" opacity=".55"/>
      </pattern>
    </defs>
    <path d="M0 0h830v625H0Z" fill={`url(#${id}-paper)`}/>
    {view==='outside' ? <Outside id={id}/> : <Cutaway id={id}/>}
    <path d="M0 0h830v625H0Z" fill={`url(#${id}-grain)`} opacity=".42" pointerEvents="none"/>
  </svg>
}

