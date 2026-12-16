import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#45564e',soft='#e5e7d8',paper='#f5ecd6',cream='#dcd8c0',field='#d2d7c0',sage='#82a091',sea='#78949a',wood='#c9b291',sand='#c6a072',rust='#ae7a66'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const examples={
 'Accounts (department)':{group:3,task:'Records what was paid.',artifact:'ledger',rows:['Invoice recorded','Payment matched']},
 'Administration (department)':{group:3,task:'Keeps ordinary records and routines organized.',artifact:'paper',rows:['Office records','Working calendar']},
 'customer service':{group:2,task:'Helps a customer track an order.',artifact:'service',rows:['Customer asks','Looks up delivery']},
 'department / departments (workplace)':{group:-1,task:'Different teams within the same business.',artifact:'network',rows:['One organization','Several teams']},
 'Facilities (department)':{group:3,task:'Keeps the building working.',artifact:'building',rows:['Workshop lights','Arrange repair']},
 'Finance (department)':{group:3,task:'Plans how company money is used.',artifact:'money',rows:['Workshop budget','Cash required']},
 'Human Resources / HR (department)':{group:3,task:'Handles hiring and staff matters.',artifact:'people',rows:['New team member','Training plan']},
 'Information Technology (department) / IT (department)':{group:3,task:'Keeps work devices and systems running.',artifact:'device',rows:['Team laptop','Restore access']},
 'Legal (department)':{group:3,task:'Reviews the company’s agreements.',artifact:'signed',rows:['Supply agreement','Check the terms']},
 'Marketing (department)':{group:2,task:'Plans who to reach and what to say.',artifact:'market',rows:['People who commute','Message about a bike']},
 'Office Services (department)':{group:3,task:'Handles workplace supplies and mail.',artifact:'mail',rows:['Incoming post','Restock the office']},
 'Public Relations / PR':{group:2,task:'Shares a public update with the press.',artifact:'news',rows:['Public statement','Answer reporters']},
 'Production (department)':{group:1,task:'Assembles products in batches.',artifact:'bike',rows:['Bike assembly','Run the line']},
 'Purchasing (department)':{group:0,task:'Orders parts from suppliers.',artifact:'supply',rows:['Needs bike parts','Supplier order']},
 'Research and Development / R & D':{group:1,task:'Tests a prototype before making it.',artifact:'prototype',rows:['Try a new frame','Measure and refine']},
 'Sales (department)':{group:2,task:'Takes customer orders.',artifact:'sale',rows:['Customer orders','Confirm the sale']},
}
const sectorTerms=['agriculture','farming','construction','construction industry','advertising industry','finance industry','hospitality','journalism','shipping industry','tourism industry','transportation industry','finance','industry / industries','marketing','sales']
export const industries36Terms=Object.freeze([...sectorTerms,...Object.keys(examples)])
function Type({x=152,y=175,t,size=11.4,align='middle',weight=630}){
 return <text x={x} y={y} fill={ink} textAnchor={align} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function Background({inside=true}){
 return <>
  <rect width="304" height="192" fill={inside?soft:'#ebe2d0'}/>
  <path d="M0 150h304v42H0Z" fill={inside?field:wood}/>
  <path d="M0 150h304m-304 21h304" fill="none" stroke={inside?'#bdc9b5':'#bea587'} strokeWidth="1.3"/>
 </>
}
function Actor({x,y,i=0,scale=1,reverse=false,reach=true}){
 const skin=['#c19477','#aa7862','#d2a68b'][i%3],coat=[sage,sea,rust][i%3],hair=['#5e524d','#5b4c49','#796454'][i%3]
 return <g transform={`translate(${x} ${y}) scale(${reverse?-scale:scale} ${scale})`} {...line}>
  <path d="M-23 39q4-22 12-28 11-7 25 0 10 10 15 28Z" fill={coat}/><path d="M-5-7h13V8H-5Z" fill={skin}/>
  <ellipse cx="1" cy="-20" rx="16" ry="20" fill={skin}/>
  <path d="M-15-13q-10-20 8-26 15-7 25 11-12 2-17-8-7 11-16 23Z" fill={hair}/>
  <path d="M9-19h1m-5 10q5 1 8-1" fill="none" strokeWidth="1.1"/>
  {reach&&<path d="M15 21q13 11 31 1" fill="none" stroke={skin} strokeWidth="6.5"/>}
 </g>
}
function Desk({x=165,y=134,w=109}){
 return <g {...line}><rect x={x} y={y} width={w} height="12" rx="2" fill="#ae967a"/><path d={`M${x+8} ${y+5}h${w-16}`} fill="none" stroke="#cdba98" strokeWidth="1.3"/></g>
}
function Bike({x,y,s=1,c=sea}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line} fill="none">
  <circle cx="-16" r="10"/><circle cx="17" r="10"/>
  <path d="M-16 0-5-16 3 0h-19L9-13 17 0m-22-17H0m9 4-1-6 5-2" stroke={c} strokeWidth="2.4"/>
 </g>
}
function Docs({x,y,s=1,kind}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <rect x="-25" y="-34" width="50" height="62" rx="4" fill={paper}/>
  <path d="M-17-20h34m-34 8h29m-29 10h32" fill="none" stroke={sea} strokeWidth="1.35"/>
  {kind==='signed'?<path d="M1 14q4-8 6-3 0 6 6 5l5-3" fill="none" stroke={rust} strokeWidth="1.8"/>:
   kind==='ledger'?<path d="M4-24v42m-20-8h34m-10-28h8m-8 8h8m-8 10h8m-8 6h8" fill="none" stroke={shade} strokeWidth="1.3"/>:null}
 </g>
}
const shade='#8b8d71'
function CompanyMap({group}){
 return <g data-industries36-map="" {...line}>
  <rect x="21" y="27" width="121" height="117" rx="6" fill={paper}/>
  <Type x={81.5} y={45} t="One bike company" size={10.6}/>
  <path d="M81 53v7m-37 0h73m-73 0v8m73-8v8m-73 30v11m73-11v11" fill="none" stroke="#a0ab95" strokeWidth="1.5"/>
  {['Supplies','Workshop','Customers','Operations'].map((word,i)=><g key={word} transform={`translate(${i%2?84:28} ${i>1?104:68})`} data-industries36-area={i} data-active={group===i?'true':'false'}>
   <rect width="50" height="26" rx="4" fill={group===i?sage:'#e7dec5'} stroke={group===i?ink:'#b1aa8a'} strokeWidth={group===i?2:1.2}/>
   <Type x={25} y={16} t={word} size={8.1}/>
  </g>)}
 </g>
}
function Artifact({kind}){
 if(['ledger','paper','signed','news'].includes(kind))return <>
  <Docs x={238} y={101} s={.89} kind={kind}/>
  {kind==='news'&&<path d="M249 114l12-7 10 17-14 6Z" fill={rust} {...line}/>}
 </>;
 if(kind==='bike'||kind==='prototype')return <>
   <Bike x={236} y={122} s={1.35} c={kind==='bike'?sea:ink}/>
   {kind==='prototype'&&<path d="M211 140h51m-51-3v6m51-6v6m-40-5h13" stroke={rust} strokeWidth="1.5" fill="none"/>}
  </>;
 if(kind==='device'||kind==='service'||kind==='market')return <g {...line}>
   <path d="M215 75h52v40h-52Zm21 40v10m-16 0h38" fill="#c3d2bc"/>
   {kind==='market'?<path d="M222 87h16v18h-16Zm21 0h16m-16 7h16m-16 7h16" fill="none" stroke={sea} strokeWidth="1.45"/>:
    kind==='service'?<path d="M225 89h31v12h-20l-7 5v-5h-4Z" fill={paper}/>:<path d="M229 89l6 7 12-13m-4 5 6 2" fill="none" stroke={sea} strokeWidth="1.8"/>}
 </g>;
 if(kind==='building'||kind==='network')return <g {...line}>
   <path d="M211 104v-28l29-17 29 17v28Zm0-28h58m-37 28V86h16v18" fill="#c0ccb6"/>
   {kind==='building'&&<path d="M234 83q0-11 7-12 7 1 7 12m-6-9v5" fill="none" stroke={rust} strokeWidth="1.7"/>}
 </g>;
 if(kind==='mail'||kind==='supply'||kind==='sale')return <g {...line}>
   <path d="M215 106h48v24h-48Z" fill={sand}/><path d="M219 88h39v24h-39Z" fill={paper}/><path d="M220 89l19 14 19-14" fill="none" stroke={rust} strokeWidth="1.4"/>
   {kind==='supply'&&<path d="M213 121h45m-9-5 9 5-9 5" fill="none" stroke={sea} strokeWidth="2"/>}
   {kind==='sale'&&<path d="M229 116h-13m5-5-6 5 6 6" fill="none" stroke={sea} strokeWidth="2"/>}
 </g>;
 if(kind==='money')return <g {...line}>
  <rect x="215" y="77" width="47" height="52" rx="3" fill={paper}/><path d="M224 117h30m-26-4v-9h6v9m4 0v-19h6v19m4 0V86h6v27" fill="none" stroke={sea} strokeWidth="1.55"/>
 </g>;
 return <g {...line} fill={sage}>{[219,238,258].map(x=><g key={x}><ellipse cx={x} cy="91" rx="7.5" ry="9" fill={sand}/><path d={`M${x-10} 112q10-21 20 0Z`}/></g>)}</g>
}
function Department({kind}){
 const d=examples[kind];return <>
  <Background/>
  <CompanyMap group={d.group}/>
  <Actor x={169} y={108} i={d.group<0?1:d.group} scale={.79}/><Artifact kind={d.artifact}/><Desk x={150} y={135} w={130}/>
  <Type x={221} y={36} t={d.rows[0]} size={10.2}/><Type x={221} y={51} t={d.rows[1]} size={9.8} weight={560}/>
  <Type t={d.task} size={d.task.length>42?10.4:11.5}/>
 </>
}
function Crop({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}><path d="M0 18v-44m0 31q-16-1-20-13 15 2 20 13Zm0-7q14-11 25-8-4 13-25 8Zm0-12q-12-6-10-17 12 9 10 17Z" fill={sage}/></g>
}
function Building({x,y,w=80,h=55,type}){
 const body=type==='trade'?sand:type==='service'?sea:'#9daf92'
 return <g transform={`translate(${x} ${y})`} {...line}>
  <path d={`M0 0h${w}v${h}H0Z`} fill={body}/><path d={`M-3 0l${w/2+3}-17 ${w/2+3} 17Z`} fill="#b9a281"/>
  <path d="M12 12h16v15H12Zm28 0h16v15H40Z" fill={paper}/>
  <path d={`M${w/2-8} ${h}v-18h16v18`} fill={paper}/>
 </g>
}
function ScaleSector({kind}){
 const farm=kind==='agriculture'||kind==='farming',industry=kind==='construction industry'
 return <>
  <Background inside={farm}/>
  {farm?<>
   <path d="M0 124q89-23 158-8 77-9 146 4v33H0Z" fill="#a1b38c"/>
   <path d="M14 146l68-28m-44 34 78-33m-39 35 78-31" stroke="#789575" strokeWidth="2" fill="none"/>
   <Actor x={67} y={111} i={0} scale={.86}/>
   <Crop x={126} y={133} s={.72}/><Crop x={185} y={134} s={.76}/><Crop x={232} y={130} s={.83}/>
   {kind==='agriculture'&&<><Building x={216} y={47} type="trade" h={50} w={67}/>
    <g transform="translate(207 109)" {...line}><path d="M-20-9h23l7 3 11-4 7 7-5 8h-12l-2 8H4L3 4h-12l-1 11h-5l-2-12-7-6Z" fill={cream}/><path d="M-17-8l8 12m9-12-1 11" stroke={sea} strokeWidth="3.2"/></g></>}
   <Type t={kind==='agriculture'?'Crops, livestock and related work.':'The activity of growing and raising food.'}/>
  </>:<>
   <Actor x={62} y={106} i={0} scale={.81}/>
   <Building x={119} y={71} h={69} type="trade" w={industry?66:89}/>
   {industry&&<Building x={213} y={66} h={74} type="service" w={64}/>}
   {!industry&&<g {...line}><path d="M211 47h48 2v94m-3-79h-14v46m-9 0h19m5 33h22" fill="none" strokeWidth="2.4"/><path d="M187 140V87h21v53m-21-39h21m-21 14h21m-21 13h21" fill="none" stroke={sea}/><path d="M222 110h33v10h-33Z" fill={rust}/></g>}
   <Type t={industry?'Companies that build many projects.':'A building being constructed.'}/>
  </>}
 </>
}
function Road({kind}){
 const ship=kind==='shipping industry',tour=kind==='tourism industry'
 return <>
  <Background inside={false}/>
  {ship?<>
   <path d="M0 113q123 10 304 0v46H0Z" fill="#8daca7"/>
   <g {...line}><path d="M48 117h186l-37 37H75Z" fill={sea}/>
    {[0,1,2,3,4].map(i=><rect key={i} x={76+i*25} y={i<2?91:96} width="23" height={i<2?26:21} fill={[sage,rust,sand,sea,rust][i]}/>)}
    <path d="M213 43h52v72m-14-70v33h-20" fill="none" strokeWidth="2.45"/></g>
   <Type t="Moves goods by ship in this example."/>
  </>:tour?<>
    <Building x={182} y={69} w={89} h={74} type="service"/>
    <Actor x={69} y={106} i={0}/><Actor x={126} y={119} i={1} scale={.72}/>
    <path d="M119 130h22v19h-22Zm5-2v-7h11v7" fill={rust} {...line}/>
    <Type t="Services for people visiting a place."/>
  </>:<>
   <path d="M0 117h304v40H0Z" fill="#9ea798"/><path d="M0 139h304" stroke="#ddd6b9" strokeWidth="1.5" strokeDasharray="18 18"/>
   <g {...line}><path d="M37 92h75l20 17v21H37Z" fill={sand}/><path d="M127 110h-17V96" fill={paper}/><path d="M157 82h98l19 20v30H157Z" fill={sea}/>
    {[169,192,215,238].map(x=><rect key={x} x={x} y="91" width="15" height="14" rx="1" fill={paper}/>)}
    {[56,111,179,246].map(x=><circle key={x} cx={x} cy="131" r="8" fill={ink}/>)}</g>
   <Type t="Moves goods or people by different modes."/>
  </>}
 </>
}
function Services({kind}){
 const fi=kind==='finance industry'||kind==='finance',market=kind==='marketing'||kind==='advertising industry',sale=kind==='sales',news=kind==='journalism'
 if(fi)return <>
  <Background/>
  {kind==='finance industry'?<>
    <Building x={37} y={69} w={65} h={66} type="trade"/><Building x={119} y={73} w={65} h={62} type="service"/><Building x={200} y={68} w={65} h={67} type="trade"/>
    <Type x={68} y={104} t="Bank" size={9.8}/><Type x={152} y={108} t="Insurance" size={9.3}/><Type x={232} y={103} t="Investing" size={9.6}/>
    <Type t="A sector of organizations and services."/>
  </>:<>
    <Actor x={83} y={113} i={0}/><Docs x={209} y={98} s={.96} kind="ledger"/>
    <Type t="Managing money and resources."/>
  </>}
 </>;
 if(kind==='industry / industries')return <>
  <Background inside={false}/>
  {[['Food',32,'trade'],['Banking',122,'service'],['Travel',213,'trade']].map(([label,x,t])=><g key={label}><Building x={x} y={65} w={60} h={65} type={t}/><Type x={x+30} y={102} t={label} size={9.9}/></g>)}
  <Type t="Different areas of economic activity."/>
 </>;
 return <>
  <Background inside={false}/>
  <Actor x={76} y={112} i={market?0:2}/><Actor x={225} y={113} i={1} reverse reach={!sale}/>
  <Desk x={52} y={138} w={210}/>
  {news?<><Docs x={156} y={104} s={.65}/><path d="M115 110l31 5" fill="none" {...line}/><Type t="Gathers and reports information."/></>:
   market?<><rect x="110" y="43" width="119" height="41" rx="4" fill={paper} {...line}/><Bike x={137} y={65} s={.60}/>
    <Type x={190} y={66} t={kind==='marketing'?'Who’s it for?':'Ad placement'} size={9.8}/>
    <Type t={kind==='marketing'?'Finds an audience and plans how to reach it.':'Makes and places ads for organizations.'}/></>:
   sale?<><Bike x={151} y={130} s={.68}/><Type t="An order is placed and confirmed."/></>:
    <><path d="M132 124h43v12h-43Z" fill={sea} {...line}/><path d="M143 124q2-13 11-13 12 0 13 13" fill={sand} {...line}/><Type t="Welcomes and looks after guests."/></>}
 </>
}
export default function Industries36Context({kind}){
 const View=examples[kind]?Department:['agriculture','farming','construction','construction industry'].includes(kind)?ScaleSector:
 ['shipping industry','tourism industry','transportation industry'].includes(kind)?Road:Services
 return <VocabSvgCanvas bg={soft}><g data-industries36-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
