import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#456056',cream='#f0ead8',stone='#dce4d1',blue='#839ea6',sage='#91ac98',forest='#628172',wood='#b6a087',clay='#b97e6c'
const out={stroke:ink,strokeWidth:1.35,strokeLinejoin:'round',strokeLinecap:'round'}
export const gadget76Terms=Object.freeze(['power cord','lead (electrical)','login','Wi-Fi','log in','log out','update'])
const captions={
 'power cord':'The cable that supplies electrical power to a device',
 'lead (electrical)':'A British English word for an electrical cable',
 login:'The account access screen or the details used there',
 'Wi-Fi':'A wireless link to a local network',
 'log in':'Move from the sign-in screen to the account',
 'log out':'Leave the account and go back to the sign-in screen',
 update:'Replace the earlier software version with a newer version',
}
function Words({x=152,y=155,t,s=10.6,w=660,c=ink}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={c} fontSize={s} fontWeight={w} fontFamily="system-ui,sans-serif">{t}</text>
}
function Caption({term}){
 const t=captions[term]
 if(t.length<=43)return <Words t={t}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.56))
 return <><Words y={150} t={t.slice(0,i)} s={10.3}/><Words y={165} t={t.slice(i+1)} s={10.3}/></>
}
function Board(){return <rect x="24" y="22" width="256" height="115" rx="8.5" fill={stone}/>}
function Label({x,y,w,t}){
 return <><rect x={x} y={y} width={w} height="15" rx="2.5" fill={forest}/><Words x={x+w/2} y={y+7.5} t={t} s={8.8} c={cream}/></>
}
function Screen({x,y,w=91,kind}){
 const inApp=kind==='account',version=kind==='old'||kind==='new',newer=kind==='new'
 return <g {...out}><rect x={x} y={y} width={w} height="77" rx="5" fill={cream}/>
  <Label x={x+5} y={y+5} w={w-10} t={version?'Notes app':inApp?'Your account':'Sign-in screen'}/>
  {version?<>
   <rect x={x+14} y={y+29} width={w-28} height="35" rx="4" fill={newer?sage:blue}/>
   <Words x={x+w/2} y={y+46} s={12} t={newer?'Version 2':'Version 1'}/>
  </>:inApp?<>
   <circle cx={x+w/2} cy={y+39} r="6" fill={sage}/>
   <path d={`M${x+w/2-11} ${y+57}q11-15 22 0Z`} fill={sage}/>
   <Words x={x+w/2} y={y+67} s={7.9} t="Signed in"/>
  </>:<>
   <rect x={x+16} y={y+26} width={w-32} height="14" rx="3" fill={stone}/>
   <rect x={x+16} y={y+45} width={w-32} height="14" rx="3" fill={stone}/>
   <path d={`M${x+22} ${y+33}h${w-57}m${-(w-57)} 19h${w-63}`} stroke={wood} strokeWidth="2" strokeDasharray="2 2"/>
   <Words x={x+w/2} y={y+67} s={7.8} t="Signed out"/>
  </>}
 </g>
}
function Account({term}){
 const start=term==='log out'?'account':term==='update'?'old':'sign',end=term==='log out'?'sign':term==='update'?'new':'account'
 return <g data-gadget76-feature={term}><Board/>
  {term==='login'?<Screen x={102} y={41} w={100} kind={start}/>:<>
   <Screen x={42} y={41} kind={start}/><Screen x={171} y={41} kind={end}/>
   <path d="M137 78h28m-5-4 5 4-5 4" fill="none" stroke={forest} strokeWidth="2"/>
  </>}
 </g>
}
function Wire({term}){
 const uk=term==='lead (electrical)'
 return <g data-gadget76-feature={uk?'electrical-lead-example':'power-source-device'}><Board/>
  <rect x="188" y="51" width="64" height="61" rx="6" fill={blue} {...out}/>
  <path d="M198 62h44v30h-44Z" fill={cream} {...out}/>
  <path d="M50 52h27v58H50Z" fill={cream} {...out}/><path d="M56 66h4m7 0h4m-15 18h4m7 0h4" stroke={forest} strokeWidth="2.4"/>
  <path d="M78 78h21q11 42 44 30L188 84" stroke={blue} strokeWidth="4.8" fill="none"/>
  <path d="M77 72h17v13H77Zm94 13 15-8 5 10-15 7Z" fill={forest} {...out}/>
  <Words x={135} y={124} t={uk?'One kind of electrical lead':'Power from outlet to device'} s={9.3}/>
 </g>
}
function Network(){
 return <g data-gadget76-feature="wireless-network-link"><Board/><g {...out}>
   <rect x="42" y="86" width="62" height="19" rx="5" fill={forest}/>
   <path d="M55 86V61m35 25V60" stroke={forest} strokeWidth="2.4"/>
   <circle cx="55" cy="96" r="2" fill={sage}/><circle cx="62" cy="96" r="2" fill={sage}/>
   <path d="M116 95q22-20 42 0m-50-10q31-28 59 0m-65-10q38-35 73 0" fill="none" stroke={blue} strokeWidth="2.3"/>
   <path d="M178 67h54v39h-54Z" fill={blue}/><path d="M181 70h48v30h-48Z" fill={cream}/>
   <path d="M175 106h60v7h-60Z" fill={sage}/><rect x="243" y="80" width="18" height="31" rx="3" fill={blue}/>
  </g>
  <Words x={75} y={122} t="Router" s={9.3}/><Words x={216} y={123} t="Device" s={9.3}/>
 </g>
}
export function Gadget76Context({term}){
 const art=term==='Wi-Fi'?<Network/>:['power cord','lead (electrical)'].includes(term)?<Wire term={term}/>:<Account term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-gadget76-art={term}>{art}<Caption term={term}/></g></VocabSvgCanvas>
}
