import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#465d55',paper='#eee8d6',cream='#f5eeda',sage='#8da995',moss='#5f8373',stone='#dbe3d0',blue='#7d9ba1',clay='#bc8875',skin='#bd9680',wood='#b59d83'
const out={stroke:ink,strokeWidth:1.25,strokeLinecap:'round',strokeLinejoin:'round'}
export const shopping73Terms=Object.freeze(['fish dealer','fishmonger','flea market','street market','delivery','pickup','shop around','bargain-hunting','on a tight budget','overpriced','rip-off','slash prices'])
const captions={
 'fish dealer':'A business or person that buys and sells fish','fishmonger':'A person or shop that sells fish to customers',
 'flea market':'Stalls where people often sell secondhand goods','street market':'Stalls set up outdoors along a street',
 delivery:'The shop sends the order to you',pickup:'You go to collect your order',
 'shop around':'Compare what different sellers offer',
 'bargain-hunting':'Look especially for things at a good price',
 'on a tight budget':'There is very little money available to spend',
 overpriced:'The price is high for what you get',
 'rip-off':'An unfairly expensive or dishonest deal',
 'slash prices':'Cut prices by a lot',
}
function Text({x=152,y=155,t,s=10.65,w=650,fill=ink}){return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={fill} fontSize={s} fontWeight={w} fontFamily="system-ui,sans-serif">{t}</text>}
function Caption({term}){
 const t=captions[term]
 if(t.length<=43)return <Text t={t}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.64))
 return <><Text y={151} t={t.slice(0,i)} s={10.3}/><Text y={165} t={t.slice(i+1)} s={10.3}/></>
}
function Room(){return <><rect x="25" y="22" width="254" height="115" rx="9" fill={stone}/><path d="M37 118h230v18H37Z" fill={wood} opacity=".56"/></>}
function Actor({x,y,c=blue,pose='down',s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...out}>
 <path d="M-14 28l3-30 11-4 11 4 3 30Z" fill={c}/><path d={pose==='reach'?'M-11 1l-2 15m24-14 18 7':'M-11 0l-9 20m31-18 6 18'} stroke={skin} strokeWidth="4.6" fill="none"/>
 <circle cy="-14" r="10" fill={skin}/><path d="M-9-13q-5-16 7-15 11 0 14 8l-5 4-6-6Z" fill={ink}/><path d="M-4-14h1m7 0h1" fill="none" strokeWidth=".9"/>
 </g>
}
function Fish({x,y,s=1}){return <g transform={`translate(${x} ${y}) scale(${s})`} {...out}><path d="M-18 0Q-6-12 9-3l11-6v18l-11-6Q-6 12-18 0Z" fill={blue}/><circle cx="-10" r="1.35" fill={ink}/></g>}
function SeaShop({term}){
 const wholesale=term==='fish dealer'
 return <g data-shopping73-feature={term}><Room/>
  <Actor x={wholesale?81:111} y={80} c={sage} pose="reach"/>
  {wholesale?<><path d="M109 89h128v31H109Z" fill={wood} {...out}/>
    {[127,174,218].map(x=><g key={x}><path d={`M${x-17} 75h34v20h-34Z`} fill={cream} {...out}/><Fish x={x} y={79} s={.58}/><path d={`M${x-13} 90h25`} stroke={wood}/></g>)}
    <path d="M123 108h103" stroke={cream}/></>:<>
    <path d="M70 89h150v37H70Z" fill={paper} {...out}/><path d="M92 92h103v22H92Z" fill={stone} {...out}/>
    {[109,141,171].map(x=><Fish key={x} x={x} y={103} s={.58}/>)}
    <Actor x={235} y={96} s={.83} c={clay}/>
   </>}
 </g>
}
function Tent({x,y,shade,used=false}){
 return <g {...out}><path d={`M${x-27} ${y+15}h55v36h-55Z`} fill={cream}/><path d={`M${x-31} ${y+15}l11-17h40l12 17Z`} fill={shade}/>
 <path d={`M${x} ${y-1}v15m${-16} 0 6-15m21 0 6 15`} stroke={paper} fill="none"/>
 {used?<><path d={`M${x-18} ${y+44}v-13h11v13m8-2v-18h11v18m5 0v-13h6v13`} fill={blue}/><path d={`M${x-5} ${y+32}v11`} stroke={moss}/></>:<g fill={clay}><circle cx={x-15} cy={y+37} r="5"/><circle cx={x-1} cy={y+39} r="6"/><circle cx={x+14} cy={y+37} r="5"/></g>}
 </g>
}
function Market({term}){
 const used=term==='flea market'
 return <g data-shopping73-feature={term}><Room/>
 {used?<><Tent x={90} y={56} shade={clay} used/><Tent x={173} y={52} shade={blue} used/><Actor x={230} y={92} s={.64} c={sage}/></>:<>
  <path d="M110 125l30-85h24l30 85Z" fill={wood}/><path d="M152 45v80" stroke={cream} strokeDasharray="3 4"/>
  <Tent x={90} y={69} shade={clay}/><Tent x={217} y={69} shade={moss}/><Actor x={151} y={100} s={.61} c={blue}/></>}
 </g>
}
function Tag({x,y,t,h=26,emphasis=false}){
 return <g {...out}><path d={`M${x-28} ${y-h/2+4}l8-4h48v${h}h-48l-8-4Z`} fill={emphasis?clay:cream}/>
 <circle cx={x-20} cy={y} r="1.7" fill={moss}/><Text x={x+3} y={y} t={t} s={11}/></g>
}
function Box({x,y}){return <g {...out}><path d={`M${x-15} ${y-12}h30v24h-30Z`} fill={wood}/><path d={`M${x-4} ${y-12}h8v13l-4-3-4 3Z`} fill={cream}/></g>}
function Place({x,y,home=false}){
 return <g {...out}><path d={`M${x-28} ${y-20}h56v44h-56Z`} fill={paper}/>
 <path d={home?`M${x-31} ${y-21}l31-23 31 23Z`:`M${x-33} ${y-21}l6-14h54l6 14Z`} fill={home?clay:moss}/>
 <path d={`M${x-7} ${y+24}v-24h14v24`} fill={blue}/>
 <Text x={x} y={y-12} t={home?'Home':'Shop'} s={8.9}/>
 </g>
}
function Fulfillment({term}){
 const deliver=term==='delivery'
 return <g data-shopping73-feature={term}><Room/><Place x={68} y={88}/><Place x={234} y={88} home/>
  <path d={deliver?'M107 100h85m-7-6 7 6-7 6':'M192 100h-85m7-6-7 6 7 6'} fill="none" stroke={moss} strokeWidth="2"/>
  {deliver?<Box x={151} y={83}/>:<><Actor x={154} y={82} s={.62} pose="reach" c={clay}/><Box x={103} y={84}/></>}
 </g>
}
function Deals({term}){
 let nodes
 if(term==='shop around'||term==='bargain-hunting'){
  nodes=<>{[73,152,231].map((x,i)=><g key={x}><Text x={x} y={53} t={['Shop A','Shop B','Shop C'][i]} s={9.5}/><Box x={x} y={77}/><Tag x={x} y={109} t={['$42','$28','$36'][i]} emphasis={term==='bargain-hunting'&&i===1}/></g>)}</>
 }else if(term==='on a tight budget'){
  nodes=<><Tag x={92} y={74} t="$25"/><Text x={92} y={113} t="Available" s={9}/><Tag x={211} y={74} t="$22" emphasis/><Text x={211} y={113} t="Needed" s={9}/><path d="M129 72h45m-6-4 6 4-6 4" stroke={moss} fill="none"/></>
 }else if(term==='slash prices'){
  nodes=<><Tag x={91} y={83} t="$80"/><path d="M72 101l44-42" stroke={clay} strokeWidth="2.6"/><Tag x={209} y={83} t="$29" emphasis/>
   <path d="M132 84h36m-5-5 5 5-5 5" stroke={moss} fill="none"/></>
 }else{
  const rip=term==='rip-off'
  nodes=<><g {...out}><path d="M51 56h92v66H51Z" fill={cream}/><path d="M162 56h92v66h-92Z" fill={cream}/></g>
   <Text x={96} y={68} t={rip?'Promised':'Typical price'} s={10}/><Text x={206} y={68} t={rip?'Actually charged':'This shop'} s={10}/>
   <Tag x={96} y={96} t={rip?'$20':'$24'}/><Tag x={206} y={96} t={rip?'$95':'$79'} emphasis /></>
 }
 return <g data-shopping73-feature={term}><Room/>{nodes}</g>
}
export function Shopping73Context({term}){
 const art=term.startsWith('fish')?<SeaShop term={term}/>:term.endsWith('market')?<Market term={term}/>:term==='delivery'||term==='pickup'?<Fulfillment term={term}/>:<Deals term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-shopping73-art={term}>{art}<Caption term={term}/></g></VocabSvgCanvas>
}
