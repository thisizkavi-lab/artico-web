import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#40594f',paper='#f2ecda',cream='#f5efdd',sage='#8eaa95',moss='#658473',stone='#dce4d1',blue='#819da6',clay='#b88171',skin='#c49d84',wood='#b6a084'
const out={stroke:ink,strokeWidth:1.3,strokeLinecap:'round',strokeLinejoin:'round'}
export const store74Terms=Object.freeze(['department store','supermarket','first floor / ground floor','second floor','cashier','customer','guarantee','convenient','self-checkout','cash register','till','out of stock','upmarket','special offer'])
const captions={
 'department store':'Different departments sell different kinds of goods',supermarket:'A large self-service shop, mainly for food',
 'first floor / ground floor':'Street level: first floor in US English; ground floor in UK English',
 'second floor':'“Second floor” points to different levels in US and UK English',
 cashier:'The worker taking payment',customer:'The person shopping or paying',
 guarantee:'A promise about the product and what the seller will do',
 convenient:'Easy to reach or easy to use', 'self-checkout':'The shopper scans and pays without going to a cashier',
 'cash register':'The shop machine that records sales and holds cash',
 till:'In a shop, the register or its money drawer',
 'out of stock':'The shop has none of that item available now',
 upmarket:'Aimed at customers looking for higher-priced goods or services',
 'special offer':'A particular deal made available for a limited time',
}
function Text({x=152,y=156,t,s=10.65,w=650,fill=ink}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={fill} fontSize={s} fontWeight={w} fontFamily="system-ui,sans-serif">{t}</text>
}
function Caption({term}){
 const t=captions[term]
 if(t.length<=43)return <Text t={t}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.54))
 return <><Text y={150} t={t.slice(0,i)} s={10.3}/><Text y={164} t={t.slice(i+1)} s={10.3}/></>
}
function Room(){return <><rect x="24" y="22" width="256" height="114" rx="9" fill={stone}/><path d="M37 120h230v16H37Z" fill={wood} opacity=".58"/></>}
function Person({x,y,c=blue,tone=skin,s=1,reach=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...out}>
 <path d="M-16 29l4-26 7-7h10l7 7 4 26Z" fill={c}/>
 <path d={reach?'M-11 4l-10 15m33-14 16 11':'M-11 4l-10 18m33-17 8 18'} stroke={tone} strokeWidth="4.5" fill="none"/>
 <path d="M-5 29v16m10-16v16" strokeWidth="2.5"/>
 <circle cy="-13" r="10" fill={tone}/><path d="M-10-14q-3-16 9-15 11-1 12 10l-4 5-6-9Z" fill={ink}/><path d="M-4-15h1m8 0h1" fill="none" strokeWidth=".9"/>
 </g>
}
function MiniProduct({x,y,c=clay,kind='box'}){
 return <g transform={`translate(${x},${y})`} {...out}>
  {kind==='coat'?<path d="M-8-6l5-5 3 3 3-3 5 5 5 8-5 3-4-4v10h-8V1l-4 4-5-3Z" fill={c}/>:kind==='chair'?
   <path d="M-9-11h13v15h7v5H-9Zm-8 20v3m15-3v3" fill={c}/>:kind==='bottle'?<path d="M-3-12h6v6l4 4v14H-7V-2l4-4Z" fill={c}/>:
   <path d="M-9-8H9V9H-9Zm0 5H9m-5-5v4H-3v-4" fill={c}/>}
 </g>
}
function FloorPlate({term}){
 const store=term==='department store'||term==='supermarket'
 if(store){
  const dep=term==='department store'
  return <g data-store74-feature={dep?'separate-departments':'food-departments'}><Room/>
   <path d={dep?'M45 42h214v83H45Z':'M45 52h214v73H45Z'} fill={cream} {...out}/>
   {dep?<><path d="M50 69h205M50 93h205" stroke={moss} strokeWidth="2.1"/>
    {[[58,'Clothing','coat',blue],[84,'Home','chair',sage],[108,'Cosmetics','bottle',clay]].map(([y,name,kind,c])=><g key={name}>
     <MiniProduct x={73} y={y} c={c} kind={kind}/><Text x={161} y={y} t={name} s={10}/><path d={`M218 ${y-5}h22v10h-22Z`} fill={stone}/>
    </g>)}
   </>:<>{[['Produce',80,'box',sage],['Packaged',151,'box',clay],['Dairy',222,'bottle',blue]].map(([n,x,k,c])=><g key={n}>
     <Text x={x} y={66} t={n} s={10}/>
     <MiniProduct x={x-13} y={91} kind={k} c={c}/><MiniProduct x={x+11} y={89} kind={k} c={c}/>
     <path d={`M${x-25} 105h50`} stroke={moss} strokeWidth="2.3"/>
    </g>)}</>}
  </g>
 }
 const base=term==='first floor / ground floor'
 return <g data-store74-feature={base?'street-level':'regional-floor-numbering'}><Room/>
  <path d="M51 43h98v78H51Z" fill={cream} {...out}/><path d="M47 43h106m-102 25h99m-99 26h99m-102 27h111" fill="none" stroke={moss} strokeWidth="1.6"/>
  {[57,82,108].map((y,i)=><g key={y}>
   <rect x="56" y={y-9} width="88" height="19" rx="3" fill={(base?i===2:i!==2)?(i===0?clay:sage):stone} opacity=".8"/>
   <path d={`M63 ${y-5}h13v10H63Zm22 0h13v10H85Zm22 0h13v10h-13Z`} fill={paper} stroke={moss} strokeWidth=".8"/>
  </g>)}
  <path d="M130 119v-16h10v16m-94 4h109" fill={moss} stroke={moss}/>
  {base?<><Text x={209} y={103} t="US first / UK ground" s={10.25}/><path d="M158 108h-11" stroke={moss} strokeWidth="1.9"/><Text x={209} y={117} t="Street entrance" s={8.95} w={535}/></>:
  <><Text x={205} y={57} t="UK second" s={10.5}/><Text x={205} y={82} t="US second" s={10.5}/><path d="M147 57h23m-23 25h23" stroke={moss} strokeWidth="1.5"/><Text x={203} y={110} t="Street entrance below" s={8.6} w={560}/></>}
 </g>
}
function Checkout({term}){
 const worker=term==='cashier',self=term==='self-checkout'
 return <g data-store74-feature={self?'shopper-self-scans':worker?'person-taking-payment':'person-paying'}><Room/>
  <Person x={91} y={83} c={blue} s={.84} reach/>
  {!self&&<Person x={202} y={76} c={sage} s={.79} tone="#ad7f6b"/>}
  <path d={self?'M148 90h97v36h-97Z':'M143 94h105v32H143Z'} fill={wood} {...out}/>
  <MiniProduct x={130} y={96}/>
  <path d={self?'M160 70h44v38h-44Zm15 37v7m-11 1h40':'M150 86h44v15h-44Zm9-18h26v18h-26Z'} fill={blue} {...out}/>
  {self?<><path d="M166 76h33v20h-33Z" fill={cream}/><path d="M173 86l5 4 9-7" fill="none" stroke={moss} strokeWidth="1.7"/>
   <path d="M128 105h43m-16 6h17" stroke={clay} fill="none"/></>:<>
   <circle cx={worker?203:92} cy={worker?53:59} r="16" fill="none" stroke="#9f6251" strokeWidth="2.1" strokeDasharray="3 2"/>
   <path d="M163 74h18v7h-18Z" fill={cream}/>
  </>}
 </g>
}
function Register({term}){
 const till=term==='till'
 return <g data-store74-feature={till?'money-drawer':'register-machine'}><Room/><g {...out}>
  <path d="M66 107l18-42h130l22 42v17H66Z" fill={blue}/>
  <path d="M102 55h67v27h-67Z" fill={moss}/><path d="M108 59h55v16h-55Z" fill={cream}/>
  <Text x={135} y={67} t="$23.50" s={10}/>
  <path d="M186 73h25v25h-25Z" fill={sage}/>
  <path d="M192 79h3m7 0h3m-13 6h3m7 0h3m-13 5h3m7 0h3" stroke={ink}/>
  {till?<><path d="M76 101h150v28H76Z" fill={cream}/><path d="M80 102h142v18H80Z" fill={sage}/><path d="M109 102v17m28-17v17m30-17v17m29-17v17" stroke={cream} strokeWidth="2.1"/>
  <rect x="78" y="99" width="146" height="25" rx="3" fill="none" stroke={clay} strokeWidth="2.4"/></>:<path d="M88 107h125v12H88Z" fill={moss}/>}
 </g></g>
}
function Sign({x,y,w,t,c=moss}){return <><rect x={x} y={y} width={w} height="16" rx="3" fill={c}/><Text x={x+w/2} y={y+8} t={t} s={9.3} fill={cream}/></>}
function Availability({term}){
 if(term==='out of stock'){
  return <g data-store74-feature="one-empty-shelf"><Room/><path d="M53 48h199v76H53Z" fill={cream} {...out}/><path d="M57 90h190m-132-39v70m72-70v70" stroke={wood} strokeWidth="1.6"/>
   <MiniProduct x={75} y={75} c={clay}/><MiniProduct x={97} y={75} c={clay}/>
   <Sign x={124} y={62} w={54} t="Sold out" c="#976857"/>
   <MiniProduct x={205} y={76} c={sage} kind="bottle"/><MiniProduct x={230} y={76} c={sage} kind="bottle"/>
   <Text x={151} y={108} t="Other items are still on the shelf" s={8.8}/>
  </g>
 }
 if(term==='upmarket')return <g data-store74-feature="premium-shop-example"><Room/>
  <path d="M52 47h200v74H52Z" fill={cream} {...out}/><Sign x={66} y={50} w={172} t="Premium home goods"/>
  <MiniProduct x={105} y={87} c={blue} kind="chair"/><MiniProduct x={150} y={89} c={clay} kind="bottle"/><MiniProduct x={197} y={90} c={sage} kind="box"/>
  <path d="M70 105h167" stroke={wood} strokeWidth="2"/>
  <Text x={150} y={115} t="Higher-priced collection" s={9} w={560}/>
 </g>
 if(term==='special offer')return <g data-store74-feature="limited-store-deal"><Room/>
  <path d="M62 47h180v80H62Z" fill={cream} {...out}/><Sign x={83} y={53} w={138} t="This weekend only" c="#976857"/>
  <MiniProduct x={120} y={92} c={sage} kind="bottle"/><MiniProduct x={149} y={92} c={sage} kind="bottle"/>
  <Text x={190} y={91} t="2 for $5" s={11.7}/><Text x={152} y={113} t="Usually $3 each" s={9}/>
 </g>
 if(term==='guarantee')return <g data-store74-feature="product-promise"><Room/>
  <path d="M132 38h106v87H132Z" fill={cream} {...out}/><Sign x={145} y={49} w={80} t="Store promise"/>
  <Text x={184} y={83} t="If it has a fault," s={9.1}/><Text x={185} y={98} t="we’ll replace it." s={9.1} w={690}/>
  <MiniProduct x={83} y={87} c={blue}/><path d="M104 87h20" stroke={moss} strokeDasharray="3 2"/>
 </g>
 return <g data-store74-feature="simple-nearby-trip"><Room/>
  <path d="M44 88h216v24H44Z" fill={cream}/><path d="M64 101h178" stroke={wood} strokeDasharray="5 3"/>
  <path d="M65 75l22-18 22 18v27H65Zm132-10h51v37h-51Z" fill={cream} {...out}/><Sign x={196} y={68} w={53} t="Shop"/>
  <Person x={144} y={97} s={.52} c={clay}/><Text x={86} y={86} t="Home" s={9}/>
  <path d="M110 116h90m-6-4 6 4-6 4" stroke={moss} fill="none"/>
 </g>
}
export function Store74Context({term}){
 const art=['department store','supermarket','first floor / ground floor','second floor'].includes(term)?<FloorPlate term={term}/>:
 ['cashier','customer','self-checkout'].includes(term)?<Checkout term={term}/>:
 ['cash register','till'].includes(term)?<Register term={term}/>:<Availability term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-store74-art={term}>{art}<Caption term={term}/></g></VocabSvgCanvas>
}
