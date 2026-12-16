import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#425751',field='#dee3cc',pale='#e8e8d5',paper='#f3ead0',blue='#79999a',deep='#557778',leaf='#8c9f85',grass='#9eb28f',clay='#a7735d',sand='#c3a68a',gold='#d5b97f',skin='#bd8b72'
const rule={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
const climate=['carbon emissions','climate change','dire consequences','global warming','greenhouse gases','harmful to the environment','irreversible change','pollution']
const supply=['alternative energy','fossil fuels','green energy sources','renewable energy','solar power']
const responses=['conservation','consume','reduce your carbon footprint','sustainable','tackle pollution']
const populations=['endangered','extinct']
export const environment53Terms=Object.freeze([...climate,...supply,...responses,...populations])
function Word({x=152,y,children,size=11.8,weight=650,fill=ink}){
 return <text x={x} y={y} fill={fill} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight={weight} fontSize={size}>{children}</text>
}
function Caption({children}){return <Word y={174}>{children}</Word>}
function Arrow({d,c=clay,w=2.3}){
 return <path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
}
function Tree({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...rule}>
  <path d="M-3 4V-16h7V4Z" fill={sand}/>
  <path d="M-18-13q-8-13 6-20-3-13 9-17 9-4 16 5 11 0 10 12 12 13-2 19Z" fill={grass}/>
 </g>
}
function Bird({x,y,s=1,dead=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dead ? .45 : 1} {...rule}>
  <path d="M-24 3-34-1l11-10q5-17 23-15 12-2 20 9 15-8 16 4 1 7-11 10-2 15-21 22-19 2-28-16Z" fill={dead?paper:blue} strokeDasharray={dead?'3 3':undefined}/>
  <path d="M37-11l9 4-9 3M-2 18v9m12-10v10m-16 0h9m4 0h8" fill="none" stroke={clay} strokeWidth="2.8"/>
  <path d="M-21 1q9-15 26-11L-1 8q-7 5-20-7Z" fill={leaf}/><circle cx="28" cy="-10" r="2" fill={ink}/>
 </g>
}
function Figure({x,y,s=1,d=1,coat=blue,action='idle'}){
 const work=action!=='idle'
 return <g transform={`translate(${x} ${y}) scale(${s*d} ${s})`} {...rule}>
  <path d={work?'M-6-28-19-4 0-1m9-27 8 28h11':'M-8-28-10-4h-8m27-24 8 24h8'} fill="none" stroke={leaf} strokeWidth="6.5"/>
  <path d={work?'M-18-27q-3-30 3-34 19-11 32 2 5 9 5 33Z':'M-21-26q2-34 11-39 16-7 27 7 8 9 11 32Z'} fill={coat}/>
  <path d="M-6-63v-10h10v13" fill={skin}/>
  <ellipse cx="1" cy="-79" rx="13" ry="16" fill={skin}/>
  <path d="M-10-75q-8-17 7-21 20-3 21 12-6 4-15-3-4 8-13 12Z" fill="#635048"/>
  <path d="M9-80h1m-3 7 4-1" fill="none" strokeWidth="1.15"/>
  <path d={action==='pick'?'M12-54q10 13 21 28':action==='carry'?'M13-56q16 11 24 8':action==='walk'?'M13-58q8 7 6 22':'M12-55q11 12 5 24'} fill="none" stroke={skin} strokeWidth="6.5"/>
 </g>
}
function Globe({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...rule}>
  <circle r="31" fill={blue}/>
  <path d="M-20-23l21-7 9 13-4 11-17 4-10-7Zm24 23 13 2 13-8q4 22-17 32L3 17Z" fill={grass}/>
  <path d="M-27 11q21 11 53 3" fill="none" stroke={paper} strokeWidth="1.4"/>
 </g>
}
function Plot({kind}){
 const changed=kind==='climate change'
 return <>
  <rect x="22" y="31" width="259" height="115" rx="8" fill={paper} {...rule}/>
  <path d="M51 112h199M51 63v49" fill="none" stroke={leaf} strokeWidth="1.75"/>
  <path d="M52 104l18-7 16 5 18-9 20 5 18-12 21 6 23-10 15 3 22-12 24 1" fill="none" stroke={clay} strokeWidth="2.5" strokeLinecap="round"/>
  {changed?<path d="M52 69q36-18 66 0t62 5q30-12 67 18" fill="none" stroke={blue} strokeWidth="2.75" strokeDasharray="5 4" strokeLinecap="round"/>:
  <Globe x={220} y={68} s={.64}/>}
  <Word x={69} y={131} size={9.5}>Earlier</Word><Word x={234} y={131} size={9.5}>Later</Word>
  <Word y={52} size={13}>{changed?'Heat and rain patterns over time':'Earth’s average surface temperature'}</Word>
  <Caption>{changed?'Long-term shifts in climate patterns':'The long-term rise in Earth’s average temperature'}</Caption>
 </>
}
function Mechanism({gas}){
 return <>
  <rect x="21" y="25" width="262" height="122" rx="8" fill={paper} {...rule}/>
  {gas?<>
   <path d="M25 126q132-46 254 0v19H25Z" fill={grass}/>
   <path d="M34 85q114-25 236 0" fill="none" stroke={blue} strokeWidth="4.5" opacity=".7"/>
   <circle cx="67" cy="48" r="13" fill={gold}/><Arrow d="M76 60l38 51m-7-3 7 3-2-8" c={gold}/>
   <Arrow d="M142 112V75m-4 7 4-7 4 7m26-6V43m-4 7 4-7 4 7m35 31v33m-4-6 4 6 4-6" />
   <circle cx="191" cy="74" r="6" fill={blue}/><circle cx="208" cy="73" r="5" fill={blue}/>
   <Word x={218} y={56} size={11}>CO₂ · CH₄</Word>
  </>:<>
   <path d="M37 131V96l42-11 13 12 30-12v46Zm29-37V57h20v34m16-3V69h12v17" fill={leaf} {...rule}/>
   <path d="M147 126v-14l24-15h40l20 14h22v16Z" fill={blue} {...rule}/>
   <circle cx="172" cy="127" r="8" fill={deep}/><circle cx="232" cy="127" r="8" fill={deep}/>
   <Arrow d="M77 54q0-16 28-22m-8-1 8 1-6 7m155 71q20-14 11-37m-4 7 4-7 5 5" />
   <Word x={135} y={44} size={15}>CO₂</Word><Word x={246} y={64} size={15}>CO₂</Word>
   <Word x={145} y={79} size={10}>Gas, not visible smoke</Word>
  </>}
  <Caption>{gas?'Examples of gases that absorb and re-emit heat':'One example: burning fuels releases carbon dioxide'}</Caption>
 </>
}
function Damaged({harm=false,consequences=false}){
 if(!harm&&!consequences)return <>
  <rect x="23" y="28" width="258" height="118" rx="8" fill={paper} {...rule}/>
  <path d="M107 44v85m90-85v85" stroke={field} strokeWidth="1.7"/>
  <path d="M40 106V83l24-12 10 11 14-8v32Z" fill={leaf} {...rule}/>
  <path d="M63 80V58h9v21m4-22q7-6 14-8" stroke={rockLike} strokeWidth="2.8" strokeLinecap="round" strokeDasharray="4 2" fill="none"/>
  <path d="M123 89q29-10 56 0v17h-56Z" fill={blue}/><path d="M135 74l10 19h19" stroke={clay} strokeWidth="3" fill="none" strokeLinecap="round"/>
  <path d="M215 95h50v11h-50Z" fill={sand}/><path d="M220 94l6-12 15 7-10 8m13-3 9-14 9 12" fill={clay} {...rule}/>
  <Word x={66} y={128} size={11}>Air</Word><Word x={151} y={128} size={11}>Water</Word><Word x={239} y={128} size={11}>Land</Word>
  <Caption>Harmful material in air, water or land</Caption>
 </>
 return <>
  <path d="M0 91q74-31 161-8 89-19 143-9v74H0Z" fill={harm?sage:grass}/>
  <path d="M0 125q81-21 138-5 99-17 166 0v28H0Z" fill={blue}/>
  {consequences?<>
   <path d="M74 122V83l32-22 31 22v38Zm92 6V96l31-21 31 21v32Z" fill={paper} {...rule}/>
   <path d="M69 86l37-30 35 30m19 13 37-29 36 29" stroke={clay} strokeWidth="5.7" fill="none"/>
   <path d="M39 114q40 6 80-2t82 2 82 0" fill="none" stroke={paper} strokeWidth="3"/>
   <path d="M32 52v51m9-24 9 24-11 18m-18-10 19-7" stroke={rockLike} strokeWidth="4.3" fill="none"/>
   <Word x={76} y={47} size={10}>Barrier fails</Word><Word x={201} y={59} size={10}>Homes flood</Word>
  </>:<>
   <path d="M24 103V70l45-16 12 14v-6l27-7 7 48Z" fill={sand} {...rule}/>
   <path d="M73 103v28h29" stroke={rockLike} strokeWidth="10" fill="none"/>
   <path d="M94 135q40-19 76-7 28 10 104 5v15H91Z" fill={deep}/>
   <path d="M105 131q48-16 61-9m20 11q20 7 53 1" stroke={clay} strokeWidth="2.1" fill="none"/>
   <Tree x={240} y={125} s={1.04}/>
   <Bird x={192} y={124} s={.35}/>
   <Word x={140} y={49} size={10}>{harm?'Contaminated water harms wildlife':'Waste enters the water'}</Word>
  </>}
  <Caption>{consequences?'A failure leads to severe harm':harm?'An example of damage to local wildlife and water':'Harmful material in air, water or land'}</Caption>
 </>
}
const rockLike='#8e9582',sage='#acb79a'
function Wind({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...rule}>
  <path d="M-3 7v-47h5V7Z" fill={blue}/>
  <path d="M-2-38l-2-26h5l-1 25 23 10-3 4-21-11-18 15-3-4Z" fill={paper}/>
  <circle cy="-38" r="4" fill={leaf}/>
 </g>
}
function Panel({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...rule}>
  <path d="M2 20V4m-11 17h21" fill="none"/>
  <path d="M-27 3l9-29h47l-8 29Z" fill={blue}/>
  <path d="M-23-7h47m-44-8h47m-31-10-9 28m25-28-9 28" stroke={paper} strokeWidth="1.25"/>
 </g>
}
function Supply({kind}){
 const alt=kind==='alternative energy',green=kind==='green energy sources',fossil=kind==='fossil fuels',solar=kind==='solar power'
 if(green)return <>
  <rect x="23" y="26" width="258" height="120" rx="8" fill={paper} {...rule}/>
  <path d="M28 115q76-15 135-10 67-23 111 0v38H28Z" fill={grass}/>
  <Wind x={230} y={112} s={1.04}/><path d="M84 124V87l45-29 46 29v37Z" fill={sand} {...rule}/>
  <Panel x={140} y={83} s={.67}/>
  <path d="M106 103h14v13h-14Zm38 0h14v13h-14Z" fill={gold} {...rule}/>
  <Arrow d="M226 108q-15 26-57 21" c={leaf}/>
  <Word x={69} y={57} size={10.8}>Rooftop solar</Word><Word x={234} y={60} size={10.8}>Local wind</Word>
  <Caption>Examples with lower environmental impact</Caption>
 </>
 if(solar)return <>
  <rect x="22" y="29" width="260" height="116" rx="8" fill={paper} {...rule}/>
  <circle cx="57" cy="61" r="16" fill={gold}/>
  <Arrow d="M76 72l51 33m-8-2 8 2-3-8" c={gold}/>
  <Panel x={156} y={106} s={1.38}/>
  <Arrow d="M189 107h43v-21m-4 6 4-6 4 6" c={leaf}/>
  <path d="M218 79q-8-21 15-22 25 0 15 21l-6 6h-17Z" fill={gold} {...rule}/>
  <path d="M227 84h14m-14 5h12" stroke={ink} strokeWidth="1.4"/>
  <Caption>Sunlight supplies energy; here, electricity</Caption>
 </>
 return <>
  <rect x="24" y="28" width="256" height="118" rx="8" fill={paper} {...rule}/>
  <path d="M108 44v81m88-81v81" stroke={field} strokeWidth="1.8"/>
  {fossil?<>
   <path d="M43 93l10-23 18-2 19 18-4 11Z" fill={rockLike} {...rule}/>
   <path d="M151 63q-15 19-15 25 0 10 15 11 13-1 13-11 0-9-13-25Z" fill={deep} {...rule}/>
   <path d="M236 99q-16-8-8-21l6-12 6 12q5-12 8-14 12 26-2 35Z" fill={blue} {...rule}/>
   <Word x={65} y={124} size={11}>Coal</Word><Word x={151} y={124} size={11}>Oil</Word><Word x={239} y={124} size={11}>Natural gas</Word>
  </>:<>
   {alt?<path d="M36 104V78l28-18 29 17v27Z" fill={sand} {...rule}/>:<><Wind x={66} y={105} s={.98}/></>}
   <Panel x={151} y={95} s={1.02}/>
   {alt?<><Wind x={240} y={105} s={.97}/><path d="M78 54q74-24 149-5m-8 2 8-2-5-5" stroke={clay} strokeWidth="2" fill="none"/></>:
   <path d="M214 89q11-18 24-5 11 10 26-3m-50 12q11-18 24-4 11 8 26-4" fill="none" stroke={blue} strokeWidth="4" strokeLinecap="round"/>}
   <Word x={67} y={126} size={10.5}>{alt?'Coal-based':'Wind'}</Word><Word x={151} y={126} size={10.5}>Sunlight</Word><Word x={239} y={126} size={10.5}>{alt?'Wind':'Moving water'}</Word>
  </>}
  <Caption>{fossil?'Energy from finite deposits underground':alt?'Other ways to supply energy instead':green?'Examples with lower environmental impact':'Energy sources that nature replenishes'}</Caption>
 </>
}
function Response({kind}){
 const use=kind==='consume',foot=kind==='reduce your carbon footprint',safe=kind==='conservation',tackle=kind==='tackle pollution'
 if(foot||use)return <>
  <rect x="23" y="28" width="258" height="118" rx="8" fill={paper} {...rule}/>
  {foot?<>
   <path d="M40 91v-12l21-14h38l23 15v11Z" fill={blue} {...rule}/>
   <circle cx="61" cy="91" r="7.5" fill={ink}/><circle cx="106" cy="91" r="7.5" fill={ink}/>
   <Arrow d="M131 75h46m-6-5 6 5-6 5"/>
   <Figure x={219} y={111} s={.7} action="walk"/>
   <Word x={80} y={124} size={10.2}>Drive the short trip</Word><Word x={217} y={124} size={10.2}>Walk it instead</Word>
  </>:<>
   <path d="M43 51h48v65H43Z" fill={blue} {...rule}/>
   <Word x={66} y={78} size={11} fill={paper}>Meter</Word>
   <path d="M92 95h65l24-17" stroke={leaf} strokeWidth="3" fill="none"/>
   <path d="M197 63q23-14 38 8l-15 24h-22Z" fill={gold} {...rule}/>
   <path d="M200 96v27m-16 0h31" {...rule}/>
   <Word x={224} y={120} size={11}>Lamp on</Word>
  </>}
  <Caption>{foot?'One example of cutting the emissions you cause':'The lamp uses electricity while it is on'}</Caption>
 </>
 return <>
  <path d="M0 119q73-30 167-15 77-18 137 0v46H0Z" fill={grass}/>
  <path d="M0 135q61-20 106-13 96-2 198 9v18H0Z" fill={blue}/>
  {safe?<>
   <Tree x={207} y={110} s={1.1}/><Tree x={249} y={105} s={.82}/><Tree x={273} y={119} s={.7}/>
   <path d="M23 115h143m-110 2V91m60 26V91m45 25V90" stroke={sand} strokeWidth="4.5" strokeLinecap="round"/>
   <path d="M163 114v-32m0 0h49v-23h-49Z" fill={paper} {...rule}/>
   <Word x={185} y={74} size={8.6}>Keep out</Word><Bird x={217} y={131} s={.42}/>
  </>:tackle?<>
   <Figure x={72} y={141} s={.83} action="pick"/>
   <Figure x={173} y={141} s={.83} action="carry"/>
   <path d="M98 118l16 15m-10-6 13-1 3 10-11 5Z" fill={sand} {...rule}/>
   <path d="M227 134l-6-33h30l-5 33Z" fill={sand} {...rule}/><path d="M218 99h36" stroke={ink} strokeWidth="3" fill="none"/>
   <path d="M175 97l34 4" stroke={leaf} strokeWidth="2.3" strokeDasharray="3 3"/>
  </>:<>
   <Tree x={55} y={117} s={.96}/><Tree x={153} y={117} s={.96}/><Tree x={252} y={117} s={.96}/>
   <path d="M37 132h43m52 0h43m56 0h43" stroke={paper} strokeWidth="2"/>
   <path d="M75 85h51m-7-4 7 4-7 4m55-4h51m-7-4 7 4-7 4" stroke={clay} strokeWidth="2" fill="none"/>
   <Word x={54} y={48} size={11}>Use a little</Word><Word x={153} y={48} size={11}>Let it regrow</Word><Word x={252} y={48} size={11}>Keep going</Word>
  </>}
  <Caption>{safe?'Protecting a habitat and the life it supports':tackle?'People take action to remove the waste':'Use resources in a way that can continue'}</Caption>
 </>
}
function Population({kind}){
 const gone=kind==='extinct',permanent=kind==='irreversible change'
 return <>
  <rect x="21" y="30" width="262" height="116" rx="8" fill={paper} {...rule}/>
  {permanent?<>
   <Bird x={78} y={95} s={.76}/><Bird x={228} y={95} s={.76} dead/>
   <Arrow d="M124 92h56m-7-5 7 5-7 5"/>
   <Word x={80} y={130} size={10}>The species lived</Word><Word x={231} y={130} size={10}>No survivors</Word>
  </>:gone?<>
   <Bird x={152} y={92} s={1.05} dead/>
   <path d="M123 112l53-45" stroke={clay} strokeWidth="3.8" strokeLinecap="round"/>
   <Word y={57} size={14}>None alive anywhere</Word><Word y={133} size={9.9}>Illustrative species</Word>
  </>:<>
   {[74,152,230].map((x,i)=><Bird key={x} x={x} y={98} s={i===1?.7:.52}/>)}
   <Word y={56} size={14}>Still alive but at serious risk</Word><Word y={132} size={9.9}>Illustrative species</Word>
  </>}
  <Caption>{permanent?'One example of a change that cannot be undone':gone?'No living members remain':'At serious risk of disappearing'}</Caption>
 </>
}
export function Environment53Art({kind}){
 return <VocabSvgCanvas bg={pale}><g data-environment53-art={kind}>
  <rect y="151" width="304" height="41" fill="#d1d9c1"/>
  {kind==='climate change'||kind==='global warming'?<Plot kind={kind}/>:kind==='carbon emissions'||kind==='greenhouse gases'?<Mechanism gas={kind==='greenhouse gases'}/>:
   kind==='dire consequences'||kind==='harmful to the environment'||kind==='pollution'?<Damaged harm={kind==='harmful to the environment'} consequences={kind==='dire consequences'}/>:
   supply.includes(kind)?<Supply kind={kind}/>:responses.includes(kind)?<Response kind={kind}/>:<Population kind={kind}/>}
 </g></VocabSvgCanvas>
}
