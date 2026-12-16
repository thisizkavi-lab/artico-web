import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#485d56',green='#8ba895',forest='#688477',paper='#eee9d9',stone='#dbe3d0',
  clay='#b68373',blue='#839da4',wood='#b8a486',sand='#d8c5a5',line='#b7b6a6',water='#93aeb3'
const frame={stroke:ink,strokeWidth:1.35,strokeLinejoin:'round',strokeLinecap:'round'}
export const places72Terms=Object.freeze(['commercial district','downtown','historic quarter','neighborhood','town','town square','village',
  'bus station','government building','town hall','tourist information','tourist office','leisure center','sports center','factory','office building','skyscraper'])
const mapKeys=places72Terms.slice(0,7)
const captions={
 'commercial district':'A cluster of shops and other businesses','downtown':'The central part of a town or city',
 'historic quarter':'An older part of town with historic buildings','neighborhood':'The area around where people live',
 town:'One whole settlement, usually larger than a village','town square':'An open public space in the town',
 village:'A small settlement, often in the countryside','bus station':'Several bus routes leave from here',
 'government building':'A building used by a government department','town hall':'The building for the town’s local administration',
 'tourist information':'Maps, directions or advice for visitors','tourist office':'A place where visitors can ask for help',
 'leisure center':'A place for recreation, often including sport','sports center':'A place with facilities for playing sports',
 factory:'A building where goods are made','office building':'A building containing offices',
 skyscraper:'A very tall building with many floors',
}
function Text({x=152,y,t,size=10,weight=650,fill=ink}){
 return <text x={x} y={y} fill={fill} textAnchor="middle" dominantBaseline="middle" fontSize={size} fontWeight={weight} fontFamily="system-ui,sans-serif">{t}</text>
}
function Caption({term}){
 const t=captions[term]
 if(t.length<=44)return <Text y={157} t={t} size={11}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.61))
 return <><Text y={151} t={t.slice(0,i)} size={10.75}/><Text y={165} t={t.slice(i+1)} size={10.75}/></>
}
function Panel(){return <rect x="22" y="20" width="260" height="118" rx="9" fill={stone}/>}
function Tree({x,y,s=1}){return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0-1v8" stroke={forest} strokeWidth="1.3"/><circle cy="-3" r="6.3" fill={green} stroke={forest} strokeWidth="1.1"/></g>}
function Roof({x,y,w=17,h=10,c=clay,flat=false}){return <g transform={`translate(${x},${y})`} {...frame}>
 <path d={flat?`M0 0h${w}v${h}H0Z`:`M0 4 ${w*.5} 0 ${w} 4v${h}H0Z`} fill={paper}/><path d={flat?`M0 1h${w}`:`M-1 5 ${w*.5}-1 ${w+1} 5Z`} fill={c} stroke={c}/><path d={`M${w*.42} ${h+(flat?-3:1)}h${w*.19}`} stroke={forest}/>
 </g>}
const blocks={
 'downtown':[112,47,64,48],
 'commercial district':[176,37,50,50],
 'historic quarter':[68,44,43,36],
 'neighborhood':[69,85,54,40],
 'town':[61,30,171,97],
 'town square':[135,79,22,15],
}
function Locator({term}){
 if(term==='village')return <g data-places72-feature="small-settlement"><Panel/><path d="M40 107q32-43 69-37 27-29 66-9 34-13 82 20v45H40Z" fill={green} opacity=".59"/>
  <path d="M83 130q54-28 92-30 26-1 67-17" fill="none" stroke={paper} strokeWidth="10"/>
  {[65,75,95,182,214,238].map((x,i)=><Tree key={x} x={x} y={[109,88,105,64,69,101][i]}/>)}
  <Roof x={108} y={87} w={20} h={12}/><Roof x={130} y={73} w={18} h={14} c={forest}/><Roof x={153} y={83} w={21} h={13}/><Roof x={185} y={92} w={17} h={11} c={blue}/>
 </g>
 const [x,y,w,h]=blocks[term]
 return <g data-places72-feature={term}><Panel/>
  <path d="M29 117q25-18 30-47 6-29 15-50H26v107Z" fill={water} opacity=".58"/><path d="M243 20h39v115h-53q12-21 11-53-2-31 3-62Z" fill={green} opacity=".5"/>
  <path d="M42 67h198M60 96h190M60 76l4-44h165M112 32v90m66-90v90m-48-15h102m-144-4h43M60 122h168" fill="none" stroke={paper} strokeWidth="5.4" strokeLinejoin="round"/>
  <path d="M126 51h42v17h-42Zm8 28h25v16h-25Z" fill={sand}/><ellipse cx="147" cy="87" rx="6.5" ry="3.2" fill={water}/><Tree x={138} y={88} s={.3}/><Tree x={156} y={88} s={.3}/>
  {[[74,45,16],[93,46,12],[79,54,13],[97,57,12],[77,62,13],[94,62,12],[73,81,17],[96,81,14],[70,98,16],[93,95,13],[103,107,15],[72,107,17],[126,40,17],[151,39,18],[122,68,12],[161,70,11],[186,43,18],[208,42,13],[184,58,17],[207,58,16],[187,71,17],[207,72,18],[185,84,19],[208,82,14],[137,100,13],[156,101,16],[131,109,20],[154,110,17],[186,104,18],[209,105,14]].map(([a,b,j],i)=><Roof key={i} x={a} y={b} w={j} h={6} flat={i>=12} c={i>=16&&i<24?blue:i<6?clay:forest}/>)}
  {[59,63,234,245,251,264].map((a,i)=><Tree key={a} x={a} y={[34,84,109,66,113,83][i]} s={.65}/>)}
  <rect x={x} y={y} width={w} height={h} rx={term==='town square'?2:6} fill="#ae6859" fillOpacity=".13" stroke="#fdf3e1" strokeWidth="4"/>
  <rect data-places72-boundary={term} x={x} y={y} width={w} height={h} rx={term==='town square'?2:6} fill="none" stroke="#9a584b" strokeWidth={term==='town square'?2.5:2.25} strokeDasharray={term==='town square'?undefined:'4 2'}/>
 </g>
}
function Sign({x,y,w,t}){
 return <g><rect x={x} y={y} width={w} height="15" rx="2.5" fill={forest}/><Text x={x+w/2} y={y+7.5} size={9} t={t} fill="#fffdf3"/></g>
}
function BayBus({x,y,c,d}){
 return <g transform={`translate(${x},${y})`} {...frame}><path d="M0 0h68l12 7v18H0Z" fill={c}/><path d="M5 4h58l9 4v7H5Z" fill={paper}/><path d="M20 4v11m18-11v11m19-11v11" stroke={blue} fill="none"/>
 <circle cx="14" cy="25" r="4.5" fill={ink}/><circle cx="65" cy="25" r="4.5" fill={ink}/><Text x={39} t={d} y={20} size={7.5}/></g>
}
function People({x,y,shirt=blue,skin='#b98772',s=1}){
 return <g transform={`translate(${x},${y}) scale(${s})`} {...frame}>
 <circle cy="-13" r="6.6" fill={skin}/><path d="M-6-15q4-9 12-2l1 4-6-4Z" fill={ink}/><path d="M-9 16l2-18q7-6 14 0l3 18Z" fill={shirt}/><path d="M-4 16v11m8-11v11" stroke={ink}/>
 </g>
}
function Ground(){return <><Panel/><path d="M32 118h240v19H32Z" fill={sand}/><path d="M32 118h240" stroke={line}/></>}
function Station(){
 return <g data-places72-feature="multiple-bays"><Ground/>
 <path d="M48 65h210l-13-19H63Z" fill={blue} {...frame}/><path d="M52 65h198m-187 1v51m88-51v51m87-51v51" {...frame}/>
 <Sign x={67} y={63} w={52} t="Bay 1"/><Sign x={169} y={63} w={52} t="Bay 2"/>
 <BayBus x={67} y={90} c={green} d="24"/><BayBus x={168} y={90} c={clay} d="51"/>
 </g>
}
function Civic({term}){
 const local=term==='town hall'
 return <g data-places72-feature={local?'local-government':'government-department'}><Ground/>
  <g {...frame}><path d="M69 56h166v61H69Z" fill={paper}/><path d="M60 57l91-25 94 25Z" fill={sand}/>
  <path d="M127 82h48v35h-48Z" fill={forest}/><path d="M151 84v33m-23-9h46" stroke={paper}/>
  {[87,104,188,206].map(x=><rect key={x} x={x} y="84" width="12" height="16" rx="2" fill={blue}/>)}
  <path d="M63 117h180m-130 6h76" stroke={forest}/></g>
  <Sign x={local?106:86} y={61} w={local?92:132} t={local?'Town Council':'Government Services'}/>
  {local?<People x={113} y={102} s={.6} shirt={clay}/>:<People x={204} y={109} s={.65}/>}
 </g>
}
function Visitor({term}){
 const info=term==='tourist information'
 if(info)return <g data-places72-feature="visitor-information"><Panel/>
  <path d="M50 36h92v86H50Z" fill={paper} {...frame}/><Sign x={54} y={40} w={84} t="Visitor Map"/>
  <path d="M59 61h74v53H59Z" fill={green}/><path d="M61 85h72m-55-23v50m25-52v52m-43-14h72" stroke={paper} strokeWidth="4"/>
  <circle cx="99" cy="87" r="4.7" fill={clay} stroke={ink}/><path d="M146 80h25" stroke={forest} strokeWidth="1.8" strokeDasharray="3 2"/>
  <path d="M176 47h75v69h-75Z" fill={paper} {...frame}/><Text x={213.5} y={62} t="Opening hours" size={9.5}/>
  <path d="M188 74h50m-50 9h38m-38 10h44m-44 10h33" stroke={forest} fill="none"/>
 </g>
 return <g data-places72-feature="visitor-office"><Ground/>
  <path d="M48 46h209v72H48Z" fill={paper} {...frame}/><Sign x={82} y={48} w={136} t="Visitor Information Office"/>
  <People x={175} y={92} s={.71}/><People x={99} y={106} s={.75} shirt={clay} skin="#c0a089"/>
  <path d="M139 95h84v24h-84Z" fill={green} {...frame}/><path d="M198 86h16v10h-16Z" fill={blue} {...frame}/>
  <path d="M65 72h19v23H65Z" fill={sand} {...frame}/><path d="M70 79h9m-9 5h9m-9 5h9" stroke={forest}/>
 </g>
}
function Venue({term}){
 const sport=term==='sports center'
 return <g data-places72-feature={sport?'sports-courts':'recreation-facilities'}><Panel/>
  <path d="M43 45h218v80H43Z" fill={paper} {...frame}/>
  {sport?<g {...frame}>
   <rect x="61" y="64" width="182" height="47" rx="2" fill={green}/>
   <path d="M66 69h173v37H66Zm85 0v37M69 87h167" fill="none" stroke={paper} strokeWidth="1.1"/>
   <circle cx="152" cy="88" r="9" fill="none" stroke={paper}/>
   <People x={111} y={90} s={.58} shirt={blue}/><People x={193} y={81} s={.53} shirt={clay}/><circle cx="145" cy="92" r="4" fill={clay}/>
  </g>:<>
   <rect x="56" y="70" width="78" height="43" rx="5" fill={blue} {...frame}/><path d="M67 82q8-5 15 0t15 0 15 0 13 0m-58 10q8-5 15 0t15 0 15 0 13 0m-58 10q8-5 15 0t15 0 15 0 13 0" fill="none" stroke={paper}/>
   <Sign x={61} y={54} w={66} t="Pool"/>
   <path d="M158 113h80V70h-80Z" fill={sand} {...frame}/><path d="M176 106v-12h42v12m-32-5v-12m20 12v-12" fill="none" stroke={forest} strokeWidth="2.4"/>
   <Sign x={165} y={54} w={66} t="Activities"/>
  </>}
 </g>
}
function Building({term}){
 const factory=term==='factory',tall=term==='skyscraper'
 return <g data-places72-feature={factory?'making-goods':tall?'relative-height':'office-work'}><Ground/>
 {factory?<g {...frame}>
  <path d="M43 115V63l35-14v14l38-14v14l38-14v14h104v54H43Z" fill={paper}/>
  <path d="M51 96h195v9H51Z" fill={forest}/><path d="M54 105v9m39-9v9m65-9v9m78-9v9" fill="none"/>
  {[60,150,204,229].map((x,i)=><rect key={x} x={x} y={i?82:78} width="15" height={i?13:18} rx="1" fill={i?clay:wood}/>)}
  <path d="M105 71h19l18 12-8 8-13-7h-16Z" fill={blue}/><circle cx="108" cy="77" r="4.8" fill={forest}/>
 </g>:tall?<g {...frame}>
  <path d="M46 92h44v26H46Zm175-9h40v35h-40ZM85 72h28v46H85Zm113 3h28v43h-28Z" fill={paper}/>
  <path d="M118 34h68v84h-68Zm10-10h47v10h-47Z" fill={blue}/>
  {Array.from({length:11},(_,i)=><path key={i} d={`M123 ${40+i*6.5}h58`} stroke={paper} strokeWidth="1.15"/>)}
  <path d="M140 35v79m23-79v79" stroke={forest}/>
  <path d="M212 72V25m-4 45 4 4 4-4m-8-43 4-4 4 4" fill="none" stroke={clay} strokeWidth="1.6"/>
 </g>:<g {...frame}><path d="M60 45h184v73H60Z" fill={paper}/><path d="M57 43h190v8H57Z" fill={blue}/>
  {[82,132,182].map(x=><g key={x}><path d={`M${x} 58h40v49h-40Z`} fill={blue}/><path d={`M${x} 81h40m-20-23v49`} stroke={paper}/>
  <path d={`M${x+4} 103h31m-20-6h11`} stroke={forest} strokeWidth="1.5"/><circle cx={x+10} cy="96" r="3.3" fill={clay}/></g>)}
 </g>}
 </g>
}
export function Places72Context({term}){
 let content=mapKeys.includes(term)?<Locator term={term}/>:term==='bus station'?<Station/>:
 ['government building','town hall'].includes(term)?<Civic term={term}/>:term.startsWith('tourist')?<Visitor term={term}/>:
 term.endsWith('center')?<Venue term={term}/>:<Building term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-places72-art={term}>{content}<Caption term={term}/></g></VocabSvgCanvas>
}
