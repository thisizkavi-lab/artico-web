import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#46534b',paper='#ece3d0',cloth='#d4bea0',cream='#f7edd5',sage='#819788',slate='#78928e',warm='#b37d67',gold='#c1996c'
const outline={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
export const restaurant33Terms=Object.freeze(['appetizer','entrée / entree','fixed menu','main course','set menu','side','side dish','side order','check (restaurant)','dine in','make a reservation','pay separately','receipt','reservation','service charge','split the check / split the bill','take out','takeout','tip'])
function Type({x,y,t,size=12,align='middle',w=630}){
 return <text x={x} y={y} textAnchor={align} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={w}>{t}</text>
}
function Table(){
 return <><rect width="304" height="192" fill={paper}/><path d="M0 149h304v43H0Z" fill={cloth}/>
  <path d="M0 149h304m-304 21h304" stroke="#c4ad91" strokeWidth="1.35" fill="none"/></>
}
function Plate({x,y,s=1,kind='main'}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...outline}>
   <ellipse cy="5" rx="55" ry="23" fill="#6a624f" opacity=".15" stroke="none"/>
   <ellipse rx="52" ry="22" fill={cream}/>
   <ellipse rx="44" ry="17" fill="none" stroke="#c4b18f" strokeWidth="1.25"/>
   {kind==='main'?<>
    <path d="M-31-6q6-13 23-10 18 2 15 11-2 12-27 16-14 0-11-17Z" fill={warm}/>
    <path d="M-23-4 0-9m-14 13 13-8" fill="none" stroke="#d2a688" strokeWidth="1.1"/>
    {[{x:15,y:-5},{x:25,y:2},{x:13,y:8}].map(({x,y})=><ellipse key={x+y} cx={x} cy={y} rx="6" ry="4.7" fill={sage}/>)}
   </>:kind==='dessert'?<path d="M-19-2l13-12 27 10v11h-40Zm0 4h40" fill="#caa384"/>:
    [1,2,3].map(i=><ellipse key={i} cx={(i-2)*14} cy={i%2?-1:3} rx="8.4" ry="5.3" fill={sage}/>)}
 </g>
}
function Card({x,y,w=110,h=125,title,rows=[],footer,active=-1,kind='page'}){
 return <g transform={`translate(${x} ${y})`} data-restaurant33-paper={kind}>
  <rect x="3" y="4" width={w} height={h} rx="5.5" fill="#6a6551" opacity=".12"/>
  <rect width={w} height={h} rx="5.5" fill={cream} {...outline}/>
  <Type x={w/2} y={20} size={title.length>15?10.1:12.3} t={title}/>
  <path d={`M9 27h${w-18}`} fill="none" stroke="#9fa98d" strokeWidth="1.4"/>
  {rows.map((row,i)=><g key={i}>
   {i===active&&<rect x="6" y={34+i*21} width={w-12} height="17" rx="3" fill="#ced4b6"/>}
   <Type x={12} y={46+i*21} align="start" size={row[0].length>13?8.5:10.5} t={row[0]}/>
   {row[1]&&<Type x={w-11} y={46+i*21} align="end" size={11} t={row[1]}/>}
   </g>)}
  {footer&&<Type x={w/2} y={h-9} size={9.2} t={footer}/>}
 </g>
}
function Course({kind}){
 const main=kind==='main course',app=kind==='appetizer',side=kind.startsWith('side')||kind==='side'
 return <>
  <Table/>
  {kind==='entrée / entree'?<>
   <Plate x={78} y={105} kind="main" s={1.06}/><Plate x={224} y={105} kind="small" s={.79}/>
   <Type x={78} y={50} t="U.S. menu example"/><Type x={224} y={50} t="Some other menus"/>
   <Type x={78} y={170} t="Main dish"/><Type x={225} y={170} t="First course"/>
  </>:main||app?<>
   <Plate x={52} y={106} kind="small" s={app?.9:.62}/><Plate x={154} y={106} kind="main" s={main?1:.80}/><Plate x={255} y={106} kind="dessert" s={.69}/>
   <path d={app?'M52 45v21m-6-4 6 6 6-6':'M154 44v19m-6-4 6 6 6-6'} fill="none" stroke="#799780" strokeWidth="2.2" strokeLinecap="round"/>
   <Type x={153} y={177} t={app?'A small dish before the main.':'The principal dish in the meal.'}/>
  </>:side?<>
   <Plate x={87} y={113} kind="main" s={1.04}/><Plate x={211} y={111} kind="small" s={.68}/>
   <path d="M211 52v20m-6-5 6 6 6-6" fill="none" stroke="#799a81" strokeWidth="2.2" strokeLinecap="round"/>
   <Type x={152} y={177} t={kind==='side order'?'Ordered in addition to the main.':kind==='side dish'?'Served alongside the main.':'A shorter name for the accompaniment.'}/>
  </>:<>
   <Card x={93} y={22} w={118} h={141} title="Three courses" rows={[[kind==='fixed menu'?'Soup':'Soup or salad'],[kind==='fixed menu'?'Roast chicken':'Chicken or tofu'],[kind==='fixed menu'?'Cake':'Cake or fruit']]} footer="One price: $32" kind="menu"/>
   <Plate x={58} y={132} kind="small" s={.65}/><Plate x={248} y={124} kind="main" s={.64}/>
  </>}
 </>
}
function Person({x,y,s=1,i=0,reverse=false}){
 const skin=i?'#ca9c81':'#b67e67',fabric=i?slate:sage
 return <g transform={`translate(${x} ${y}) scale(${reverse?-s:s} ${s})`} {...outline}>
  <path d="M-27 41q4-23 12-28 14-8 30-1 12 9 14 29Z" fill={fabric}/>
  <path d="M-6-6h13v15H-6Z" fill={skin}/><ellipse cx="1" cy="-20" rx="17" ry="21" fill={skin}/>
  <path d="M-16-18q-7-19 8-24 18-6 26 12-7 1-14-6-9 11-20 18Z" fill="#60524d"/>
  <path d="M11-19h1m-7 10q6 2 9-2" fill="none" strokeWidth="1.05"/>
  <path d="M13 20q14 7 26 1" stroke={skin} strokeWidth="6" strokeLinecap="round" fill="none"/>
 </g>
}
function Parcel({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...outline} data-restaurant33-parcel="">
  <path d="M-20-22q-4-24 16-24T10-23" fill="none" strokeWidth="3.3"/><path d="M-36-26h61l9 65h-76Z" fill="#b98f69"/>
  <path d="M-30-16h48m-49 45h53" stroke="#a87d58" fill="none"/>
  <path d="M7 14h53l-8 34h-37Z" fill={cream}/>
  <path d="M4 13l14-11h36l10 11M14 23h45" fill="#eedec0"/>
 </g>
}
function Served({kind}){
 return <>
  <Table/>
  {kind==='takeout'?<>
    <Parcel x={147} y={100} s={1.26}/><Type x={152} y={175} t="The meal in its bag."/>
  </>:kind==='take out'?<>
    <path d="M39 144V44h83v100Z" fill="#a4b8a4" {...outline}/><path d="M47 55h67v88H47Z" fill="#d8dec6" {...outline}/>
    <Person x={200} y={111} i={1} reverse/><Parcel x={148} y={125} s={.53}/>
    <path d="M191 42h69m-8-6 8 6-8 6" fill="none" stroke="#7c9985" strokeWidth="2.5" strokeLinecap="round"/>
    <Type x={152} y={175} t="Take the food with you."/>
   </>:<>
    <Person x={80} y={103}/><Person x={225} y={103} i={1} reverse/>
    <path d="M50 137h205v14H50Z" fill="#ac9371" {...outline}/>
    <Plate x={111} y={134} s={.48} kind="main"/><Plate x={202} y={134} s={.48} kind="main"/>
    <Type x={152} y={175} t="Eat at the restaurant."/>
  </>}
 </>
}
function Reservation({kind}){
 const creating=kind==='make a reservation'
 return <>
  <Table/>
  <Person x={74} y={110} i={0} reverse={!creating}/>
  <Card x={153} y={28} w={120} h={124} title={creating?'A booking request':'Table held'} rows={[[creating?'Mia: two guests':'Mia · two guests'],['7:30 p.m.'],[creating?'Can we book it?':'Confirmed']]} active={creating?1:2} kind="reservation"/>
  {creating&&<path d="M101 116q17-10 21-22 3-7 5-7" fill="none" stroke="#7c9986" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3"/>}
 </>
}
function Payment({kind}){
 const split=kind==='split the check / split the bill',solo=kind==='pay separately'
 const service=kind==='service charge',tip=kind==='tip',paid=kind==='receipt'
 return <>
  <Table/>
  {split||solo?<>
   <Card x={25} y={36} w={112} h={112} title="Mia" rows={split?[['Half of $40','$20']]:[['Soup','$17']]} footer="First diner" active={0} kind="first-diner"/>
   <Card x={168} y={36} w={112} h={112} title="Jo" rows={split?[['Half of $40','$20']]:[['Tofu','$23']]} footer="Second diner" active={0} kind="second-diner"/>
   <Type x={152} y={175} t={split?'Same $40 total, divided equally.':'Same $40 total, each pays their own.'}/>
  </>:<>
   <Person x={73} y={111} i={1}/><Card x={135} y={20} w={127} h={147} title={paid?'Payment recorded':service?'Amount added by house':tip?'Extra left by diner':'Amount due'} rows={
    service?[['Meal','$40'],['Service (example)','$4'],['Due','$44']]:
    tip?[['Meal paid','$40'],['Extra (example)','$5'],['Paid','$45']]:
    paid?[['Soup','$17'],['Tofu','$23'],['Paid','$40']]:
    [['Soup','$17'],['Tofu','$23'],['Due','$40']]} active={service||tip?1:2} footer="Fictional restaurant" kind={paid?'paid':tip?'extra':service?'added':'due'}/>
  </>}
 </>
}
export default function Restaurant33Context({kind}){
 const Scene=['appetizer','entrée / entree','fixed menu','main course','set menu','side','side dish','side order'].includes(kind)?Course:
 ['dine in','take out','takeout'].includes(kind)?Served:kind.includes('reservation')?Reservation:Payment
 return <VocabSvgCanvas bg={paper}><g data-restaurant33-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
