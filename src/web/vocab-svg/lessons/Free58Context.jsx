import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const bg='#e8ebdb',ink='#465a53',sage='#8ba698',dark='#648b80',wood='#af9b7e',skin='#bb8e72',
 soft='#c1cdb7',cream='#f3ecd7',pink='#ad7d80',blue='#83a0a9',gold='#c4ae73'
const line={stroke:ink,strokeWidth:1.55,strokeLinecap:'round',strokeLinejoin:'round'}
const screen=['browse the internet','surf the internet','gaming','play video games','video games']
const outside=['foraging','go foraging','jogging','go jogging','do exercise','exercise']
const inside=['hobby','arrange flowers','make models','shopping','go shopping']
export const free58Terms=Object.freeze([...screen,...outside,...inside])
const labels={
 hobby:'Something you enjoy doing regularly',
 'arrange flowers':'Place stems deliberately in a vase',
 'make models':'Construct a smaller version of a real object',
 'browse the internet':'Look through a selection of pages online',
 'surf the internet':'Follow links and explore the web',
 gaming:'The activity of playing digital games',
 'play video games':'Use the controller and take part in the game',
 'video games':'Different digital games you can play',
 foraging:'Looking for food that grows in the wild',
 'go foraging':'Go out to search for wild food',
 jogging:'Running at an easy, steady pace',
 'go jogging':'Head out for a run at an easy pace',
 exercise:'Physical activity to move and strengthen',
 'do exercise':'Actually move through a set of exercises',
 shopping:'Looking at and choosing things to buy',
 'go shopping':'Go somewhere to look for things to buy',
}
function Actor({x,y,s=1,palette=dark,pose='stand',right=false}){
 const poses={
  stand:['M-11 7l-4 26-8 11m32-37 4 26 6 11','M-18-26q-12 16-19 27m52-28q13 17 23 23'],
  reach:['M-12 7l-3 24-12 10m35-35 4 25 8 11','M-18-25q-14 12-14 26m49-31q15-11 30-19'],
  seat:['M-8 6l27 14 9 19m-37-31 21 20 16 16','M-17-24q8 14 25 13m-7-18q13 17 29 16'],
  grip:['M-8 6l27 14 9 19m-37-31 21 20 16 16','M-17-24q8 23 30 27l11 2M5-29q9 30 29 28'],
  run:['M-14 8q-12 22-22 30l-16 5m52-36 22 16-14 17','M-15-26q-9 19-22 13m41-18q11 11 16 2l10-11'],
  walk:['M-10 8-22 30-28 41m23-31 25 16 8 13','M-16-27q-5 18-19 20m41-26q11 13 18 6'],
  ex:['M-10 4-23 23-34 43m36-39 26 20 10 19','M-19-27-29-44-37-50m54 24 7-15 17-5'],
 }
 const [legs,arms]=poses[pose]
 return <g transform={`translate(${x} ${y}) scale(${right?-s:s} ${s})`} {...line}>
  <path d={legs} fill="none" stroke="#5f766e" strokeWidth="6.75"/>
  <path d={arms} fill="none" stroke={skin} strokeWidth="6.8"/>
  <path d="M-18-30Q-3-38 13-32l4 42q-17 8-32 3Z" fill={palette}/>
  <ellipse cx="0" cy="-48" rx="12" ry="14" fill={skin}/>
  <path d="M-12-49q0-18 14-14 10 2 11 10-10 0-16-4-4 10-9 8Z" fill="#5e6b5f"/>
  <circle cx="5.5" cy="-47" r="1.4" fill={ink} stroke="none"/>
 </g>
}
function Interior({upper=false}){
 return <>
  <path d="M0 123h304v32H0Z" fill="#cdc5a8"/>
  <path d="M14 52h65v49H14Z" fill="#cdd9bd" opacity=".7"/><path d="M46 52v49m-32-24h65" fill="none" stroke="#e7ebd3" strokeWidth="2"/>
  {upper&&<path d="M0 133h304m33-12H25m198 25h22" fill="none" stroke="#aaa894" strokeWidth="1.4"/>}
 </>
}
function Lawn(){
 return <>
  <path d="M0 114q70-40 142-16 90-28 162-14v72H0Z" fill="#b2c4a6"/>
  <path d="M0 142q72-27 124-9 95 17 180-18v41H0Z" fill="#9aae91"/>
  <path d="M4 147q52-12 87-11m115 9q36 2 69-14" fill="none" stroke="#89a38b" strokeWidth="1.5"/>
 </>
}
function Stool({x,y,floor}){return <g {...line}><path d={`M${x-17} ${y}h30v4h-30Z`} fill={wood}/><path d={`M${x-12} ${y+4}l-5 ${floor-y-4}m26 ${y+4-floor} 5 ${floor-y-4}`} fill="none" stroke={dark} strokeWidth="2.5"/></g>}
function Petal({x,y,shade}){
 return <g transform={`translate(${x} ${y})`} stroke="none">{[0,60,120,180,240,300].map(a=><ellipse key={a} cx="0" cy="-5.6" rx="4.2" ry="5.1" fill={shade} transform={`rotate(${a})`}/>)}<circle r="3.4" fill={gold}/></g>
}
function houseOrShop({shop,term}){
 return <g {...line}>
  <rect x="146" y="57" width="121" height="84" rx="3" fill="#ebded0"/><rect x="223" y="93" width="26" height="48" fill="#617e7c"/><rect x="156" y="92" width="58" height="34" rx="2" fill="#c6d6c8"/>
  <path d="M145 59h122l6 19q-9 8-17 0-9 6-19 0-9 6-20 0-9 6-21 0-10 6-20 0-9 6-17 0-9 6-17 0Z" fill={pink}/>
  <path d="M161 118h48m-34-1-2-9h-7l-3 9m36 0v-9h-8v9" fill="none" stroke="#829486"/>
 </g>
}
function HomeCraft({term}){
 if(term==='hobby')return <><Interior/><path d="M128 95h136v8H128Zm9 8h6v41h-6Zm108 0h6v41h-6Z" fill={wood} {...line}/>
  <Stool x={111} y={123} floor={151}/><Actor x={111} y={111} s={.75} pose="seat" palette={dark}/>
  <path d="M148 93l22-5 22 5 20-5 19 5-19 3-22-1-21 0Z" fill={cream} {...line}/><path d="M202 86l17-7" stroke={pink} strokeWidth="2.2"/>
  <g {...line}><rect x="214" y="40" width="58" height="39" rx="3" fill={cream}/><path d="M215 51h56m-43 8 5 5 12-11m7 6 5 5 12-11" fill="none" stroke={dark} strokeWidth="2"/></g>
 </>;
 if(term==='arrange flowers')return <><Interior/>
  <Actor x={109} y={109} s={.77} pose="reach" palette={pink}/>
  <rect x="142" y="122" width="120" height="6" fill={wood} {...line}/>
  <path d="M173 94h46l-8 28h-29Z" fill={blue} {...line}/>
  <path d="M193 107l-15-36m17 33-1-51m3 47 18-36m-36 16 11-22" fill="none" stroke={dark} strokeWidth="2"/>
  <Petal x={179} y={73} shade={pink}/><Petal x={195} y={52} shade={blue}/><Petal x={214} y={63} shade={pink}/><Petal x={188} y={61} shade="#b2a179"/>
  <g data-free58-part="stem-held-by-hand">
   <path d="M132 54 145 71l30 32" fill="none" stroke={dark} strokeWidth="2.15" strokeLinecap="round"/>
   <path d="M155 82q8-5 13-1-4 6-12 5" fill="#9aae8b"/>
   <Petal x={132} y={54} shade={pink}/>
   <circle cx="145" cy="71" r="3.6" fill={skin}/>
   <path d="M144 68l4 3" stroke="#956e5d" strokeWidth="1.05" strokeLinecap="round"/>
  </g>
 </>;
 if(term==='make models')return <><Interior/><Stool x={129} y={123} floor={151}/><Actor x={129} y={112} s={.83} pose="seat"/>
  <path d="M116 120h160v6H116Z" fill={wood} {...line}/>
  <path d="M151 115h117m-94-9-15 9 22 0 28-5 37 1 16-5-26-5-31 1-19-13-6 1 8 13Z" fill={blue} {...line}/>
  <path d="M162 61h93v23h-93Z" fill={cream} {...line}/><path d="M167 74l37-2 20-6 18 3-19 4 15 4-10 2-16-5-27 4Z" fill={soft} stroke={dark} strokeWidth="1.5"/>
 </>;
 if(term==='go shopping')return <><Interior upper/>{houseOrShop({shop:true,term})}<Actor x={97} y={112} s={.68} pose="walk" palette={dark}/>
  <path d="M106 115q35 5 61 0" fill="none" stroke={dark} strokeDasharray="4 4"/>
 </>;
 return <><Interior/>
  <path d="M156 50h103v76H156Zm0 40h103m-103 32h103" fill="none" {...line}/>
  <path d="M163 70h15v18h-15m22-13h11v13h-11m27-23h13v23h-13m7 13h19v19h-19m24-48h10v16h-10" fill={soft} {...line}/>
  <Actor x={114} y={111} s={.81} pose="reach" palette={blue}/>
  <path d="M112 103q-4-16 13-14 10 2 8 16l-1 23h-24Z" fill={cream} {...line}/>
 </>;
}
function WebOrGame({term}){
 const surf=term==='surf the internet',browse=term==='browse the internet',digital=surf||browse,play=term==='play video games'
 return <>
  <Interior/>
  <g {...line} data-free58-part={digital?'actual-browser':'game-system'}>
   <rect x={digital?104:121} y="44" width={digital?155:135} height="78" rx="7" fill="#657e78"/>
   <rect x={digital?111:128} y="51" width={digital?141:121} height="62" rx="3.5" fill={cream}/>
   {digital&&<>
    <path d="M112 66h139m-130-8h78" stroke={dark} fill="none"/>
    {[0,1,2].map(i=><circle key={i} cx={234+6*i} cy="58" r="1.5" stroke="none" fill={ink}/>)}
   </>}
   {browse&&<>
    <rect x="119" y="74" width="33" height="29" rx="3" fill={soft}/><rect x="158" y="74" width="38" height="29" rx="3" fill="#d8c7a5"/><rect x="202" y="74" width="39" height="29" rx="3" fill="#d4bcad"/>
    <path d="M125 83h20m-20 8h14m24-8h25m-25 8h23m19-8h22m-22 8h18" stroke={dark} fill="none" />
   </>}
   {surf&&<>
    <rect x="121" y="74" width="30" height="20" rx="3" fill={soft}/><rect x="160" y="79" width="30" height="22" rx="3" fill="#c8d3c1"/><rect x="205" y="73" width="35" height="26" rx="3" fill="#d4bcad"/>
    <path d="M146 94q8 7 15 0m21 7q19 6 27-8" stroke={dark} strokeWidth="2.1" fill="none"/>
    <path d="M147 87l19 17-7-1-3 6Z" fill={dark}/>
   </>}
   {!digital&&<>
    <rect x="132" y="56" width="113" height="50" rx="2" fill="#a7bec0"/>
    <path d="M133 93h23v-10h16v10h24V76h22v17h25v12H133Z" fill="#728f87"/>
    <path d="M183 77l3 8-6 5-6-5 3-8Z" fill={pink}/>
    {[141,204,229].map(x=><circle key={x} cx={x} cy="66" r="3.2" fill={gold} stroke="none"/>)}
   </>}
   <path d="M163 122h50l8 8h-65Z" fill={wood}/>
   <path d="M28 137h252" stroke={wood} strokeWidth="5"/>
   {!digital&&(play||term==='gaming')&&<>
    <path d="M135 126q3-6 13-6h12l9 9-2 5-9-2h-10l-7 4-6-2Z" fill={blue}/>
    <path d="M141 128h7m-3-3v6m14-3h2" fill="none"/>
   </>}
   {term==='video games'&&<><rect x="23" y="97" width="28" height="29" rx="2" fill={pink}/><rect x="52" y="91" width="29" height="35" rx="2" fill={blue}/><rect x="81" y="99" width="26" height="27" rx="2" fill={soft}/><path d="M29 110h13m16-6h15m12 9h15" stroke={cream}/></>}
  </g>
  {term!=='video games'&&<><Stool x={digital?96:114} y={133} floor={155}/><Actor x={digital?96:113} y={119} s={play?.96:.86} pose={digital?'seat':'grip'} palette={surf?pink:dark}/></>}
 </>
}
function Outdoors({term}){
 const forage=term.includes('forag'),go=term.startsWith('go '),exercise=term.includes('exercise')
 if(forage)return <>
  <Lawn/>
  <g {...line} data-free58-part="fruit-on-wild-bush">
   <path d="M168 128q-22-20 7-37-8-24 12-25 18-11 31 16 20-5 22 10 22 0 29 15-9 26-30 22Z" fill="#8fae8c"/>
   <path d="m222 134-9-35m6 22-16-13m12 5 16-19M190 121l-4-22 15-15" fill="none" stroke="#6a8b73"/>
   {[[201,84],[196,92],[203,98],[221,105],[230,95],[235,104],[185,96],[184,103]].map(([x,y])=><circle key={x+y} cx={x} cy={y} r="2.8" fill="#a26f72" stroke="none"/>)}
  </g>
  <Actor x={go?100:129} y={115} s={.78} pose={go?'walk':'reach'} palette={pink}/>
  <path d={go?'M102 95q17-15 26 3l-4 23h-22l-4-20Z':'M153 115q12-16 22 0l-3 16h-18Z'} fill={wood} {...line}/>
 </>;
 if(exercise)return <><Lawn/>
  <path d="M79 142 100 130H210l31 12Z" fill="#ccbc9c" {...line}/>
  <Actor x={153} y={107} s={.84} pose="ex" palette={term==='exercise'?dark:pink}/>
  <path d="M111 62h13m58 1h13" fill="none" stroke={ink} strokeWidth="4"/>
 </>;
 return <>
  <Lawn/>
  {go?<path d="M12 153q91-55 113-54l60 10-80 46Z" fill="#d2c5a3"/>:<path d="M0 125q170 11 304-2v24q-152 12-304 0Z" fill="#c8b28d"/>}
  <Actor x={go?111:180} y={111} s={.84} pose="run" palette={go?pink:dark}/>
  <path d={go?'M53 108h14l28-4':'M87 102h44m-24-9h31'} stroke={dark} strokeLinecap="round" fill="none" opacity=".83"/>
 </>
}
export function Free58Context({term}){
 const view=screen.includes(term)?<WebOrGame term={term}/>:outside.includes(term)?<Outdoors term={term}/>:<HomeCraft term={term}/>
 return <VocabSvgCanvas bg={bg}><g data-free58-art={term}>{view}
  <path d="M0 157h304v35H0Z" fill="#edf0e1"/>
  <text x="152" y="178" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontWeight="650" fontSize="11.6">{labels[term]}</text>
 </g></VocabSvgCanvas>
}
