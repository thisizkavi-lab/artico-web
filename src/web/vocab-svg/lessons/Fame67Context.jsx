import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#405751',paper='#e8eadc',light='#eee8d2',stone='#d1dcc7',mint='#acc2a8',moss='#78998b',deep='#5c7c70',
 blue='#8197a0',clay='#ab7869',dark='#825f56',wood='#bb9c80',skin='#c59577',gold='#bfa171'
const frame={stroke:ink,strokeWidth:1.33,strokeLinecap:'round',strokeLinejoin:'round'}
const people=['become a celebrity','celebrity','celebrity culture','influencer','paparazzi','red carpet','reality show','opening night']
const media=['attention-grabbing','exclusive interview','headline news','media','newspaper headline','sensationalize']
const social=['account','comment','follow','like','share','social media']
const fame=['claim to fame','exploit','expose','go to somebody’s head','have your name in lights','household name','in the public eye','meteoric rise']
export const fame67Terms=Object.freeze([...people,...media,...social,...fame])
function W({x=152,y,t,size=10.8,color=ink,weight=660}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight} fill={color}>{t}</text>
}
function Room({shade=stone}){
 return <><rect x="25" y="20" width="254" height="123" rx="11" fill={shade}/><path d="M25 111h254v32H25Z" fill={wood} opacity=".64"/><path d="M25 127h254" stroke={deep} opacity=".45"/></>
}
function Person({x,y,s=1,kind=0,t=skin,c=moss,face=1,hands='down'}){
 const hair=['M-14-13q-7-16 3-24 12-7 22 1 7 7 4 16l-6-3-5-9q-6 7-15 8l-1 10Z','M-13-20q-4-16 9-19 17-4 19 14l-7 1-7-7-12 10Z','M-14-21q-5-16 8-20 10-3 18 8l2 12-5-2-2-8q-13 6-21 10Z']
 return <g transform={`translate(${x} ${y}) scale(${s*face} ${s})`} {...frame}>
 <path d="M-9 29l-5 24m23-24 5 24" stroke={deep} strokeWidth="5.4" fill="none"/>
 <path d="M-19 54h9m20 0h9" strokeWidth="2.4"/>
 <path d="M-21 31l6-34q8-7 15-6 10 0 16 6l5 34Z" fill={c}/><path d="M-4-9v-6h8v6" fill={t}/>
 <ellipse cx="0" cy="-21" rx="13" ry="15" fill={t}/><path d={hair[kind%3]} fill={ink}/>
 <path d="M-5-21h1m8 0h1m-5 8 3-1" fill="none" strokeWidth="1.1"/>
 <path d={hands==='high'?'M-16 4l-14-20m46 20 14-20':hands==='point'?'M-16 5l-7 22m39-22 12 3 12-11':hands==='read'?'M-16 4l-8 11 15 4m25-15 9 11-16 4':'M-16 5l-7 22m39-22 7 22'} stroke={t} strokeWidth="4.5" fill="none"/>
 </g>
}
function Card({x,y,w,h,fill=light,mark=false}){
 return <rect x={x} y={y} width={w} height={h} rx="5" fill={fill} stroke={mark?clay:deep} strokeWidth={mark?2:1.15}/>
}
function Photo({x,y,s=.82}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...frame}><path d="M-24-6h12l4-8H8l6 8h12v21h-50Z" fill={blue}/><circle cx="1" cy="4" r="8" fill={ink}/><circle cx="1" cy="4" r="4" fill={stone}/><path d="M20 0h3" stroke={light}/></g>
}
function Screened({x=45,y=28,w=214,h=106}){
 return <><rect x={x} y={y} width={w} height={h} rx="7" fill={deep}/><rect x={x+5} y={y+5} width={w-10} height={h-10} rx="4" fill={stone}/></>
}
const caption={
 'become a celebrity':'A performer goes from almost unknown to widely recognized',celebrity:'A person many people already recognize',
 'celebrity culture':'News, fans and advertising focus on famous people',
 influencer:'A creator’s recommendation changes what people choose',
 paparazzi:'Photographers crowd around a known person for pictures',
 'red carpet':'A ceremonial arrival before a public event',
 'reality show':'Cameras follow people through real or arranged situations',
 'opening night':'The first public performance of the run',
 'attention-grabbing':'One unusual design draws the eye before the others',
 'exclusive interview':'Only one outlet has this conversation',
 'headline news':'The lead story people hear first in the bulletin',
 media:'Several forms can bring the same story to the public',
 'newspaper headline':'The short title printed directly above the article',
 sensationalize:'Make a small event sound bigger or more shocking',
 account:'A named profile owned by an individual user',
 comment:'Someone writes a response under the original post',
 follow:'Keep seeing future posts from this creator',
 like:'React positively to this one post',
 share:'Send someone else the same post',
 'social media':'People post, respond and pass things along',
 'claim to fame':'The specific achievement she is known for',
 exploit:'One person uses the performer’s work for unfair gain',
 expose:'Show evidence of something someone tried to hide',
 'go to somebody’s head':'Praise makes her start believing she is better than others',
 'have your name in lights':'The performer’s name gets top billing in public',
 'household name':'Very different people already recognize her name',
 'in the public eye':'People keep watching and reporting even everyday moments',
 'meteoric rise':'From barely known to a headline act in a few months',
}
function Caption({term}){
 const text=caption[term]
 if(text.length<=45)return <W y={157} t={text} size={10.7}/>
 const mid=text.lastIndexOf(' ',Math.ceil(text.length*.56))
 return <><W y={152} t={text.slice(0,mid)} size={10.1}/><W y={166} t={text.slice(mid+1)} size={10.1}/></>
}
function Event({term}){
 const carpet=term==='red carpet',pap=term==='paparazzi',star=term==='celebrity',opening=term==='opening night'
 if(term==='become a celebrity'||term==='celebrity culture')return <g data-fame67-feature={term}>
  <Room/>{term==='become a celebrity'?<g>
   <Card x={40} y={30} w={99} h={99}/><Card x={165} y={30} w={99} h={99} mark/>
   <W x={88} y={44} t="A small local gig" size={9.1}/><W x={215} y={44} t="Recognized widely" size={9.1}/>
   <Person x={89} y={83} s={.61} c={clay}/><Person x={215} y={83} s={.61} c={clay}/>
   <path d="M140 80h23m-6-5 6 5-6 5" fill="none" stroke={deep} strokeWidth="1.8"/>
   <Photo x={233} y={107} s={.30}/><Photo x={251} y={97} s={.32}/>
  </g>:<g>
   <Person x={151} y={82} s={.87} c={clay}/>
   <Card x={38} y={39} w={68} h={63}/><Card x={201} y={39} w={64} h={63}/><Card x={76} y={105} w={55} h={26}/>
   <W x={72} y={51} t="Style desk" size={8.5}/><W x={234} y={51} t="Fan page" size={8.5}/><W x={104} y={118} t="Campaign" size={8.5}/>
   <path d="M48 74h45m-44 7h38m120-5h46m-44 7h37" stroke={deep} strokeWidth="1.65" fill="none"/>
  </g>}
  <Caption term={term}/>
 </g>
 if(term==='influencer'||term==='reality show')return <g data-fame67-feature={term}>
  <Screened/>
  <rect x="53" y="100" width="198" height="24" fill={wood}/>
  {term==='influencer'?<>
   <Person x={102} y={85} s={.67} hands="point" c={clay}/>
   <Card x={143} y={41} w={100} h={73}/>
   <path d="M161 53h14v9l5 8v21h-25V70l6-8Z" stroke={deep} fill={blue}/>
   <W x={207} y={62} t="I use this" size={8.8}/><W x={206} y={85} t="I’ll try it" size={8.4}/>
   <path d="M183 75h29" stroke={deep}/>
  </>:<>
   <Person x={108} y={91} s={.60} c={clay}/><Person x={182} y={91} s={.60} kind={1} face={-1}/>
   <path d="M56 97h42v11H56m130-11h61v10h-61" stroke={deep} fill="none"/>
   <Photo x={62} y={49} s={.35}/><Photo x={242} y={46} s={.35}/>
   <circle cx="72" cy="40" r="3.0" fill={clay}/><W x={144} y={50} t="Day 6 · At the house" size={9.5}/>
  </>}
  <Caption term={term}/>
 </g>
 return <g data-fame67-feature={term}>
  <Room shade="#c5d1be"/>
  <path d="M59 36h186v55H59Z" fill={moss} stroke={deep}/><path d="M119 63h65v28h-65Z" fill={light}/>
  <W y={49} t={opening?'Harbor Lights · Premiere':'Harbor Lights'} size={11.3}/>
  {opening&&<W y={65} t="First public show · 19:30" size={8.8}/>}
  <path d="M122 85h59l49 53H76Z" fill={carpet?clay:'#b88c77'} stroke={dark}/>
  <Person x={151} y={101} s={.72} c={carpet?blue:clay}/>
  {pap||star?<g>
   <Person x={64} y={95} s={.58} kind={1} c={blue} hands="point"/>
   <Person x={237} y={95} s={.58} kind={2} c={moss} face={-1} hands="point"/>
   <Photo x={84} y={84} s={pap?.63:.42}/><Photo x={216} y={84} s={pap?.63:.42}/>
   {pap&&<path d="M97 68l13 4m-14 8 12 3m97-15-13 4m14 9-12 3" fill="none" stroke={gold} strokeWidth="2.2"/>}
   {star&&<W y={64} t="Mina Vale" size={9.8}/>}
  </g>:<path d="M70 111v24m164-24v24m-161-19q13 11 29 0m99 0q13 11 29 0" stroke={deep} strokeWidth="2" fill="none"/>}
  <Caption term={term}/>
 </g>
}
function Publication({x,y,w=92,h=94,heading,emph=false,copy=[],tint=light}){
 return <g {...frame}><Card x={x} y={y} w={w} h={h} mark={emph} fill={tint}/>
 <W x={x+w/2} y={y+11} t="HARBOR DAILY" size={w>120?9.6:7.8}/>
 <path d={`M${x+8} ${y+21}h${w-16}`} stroke={deep}/>
 <W x={x+w/2} y={y+33} t={heading} size={w>120?11:9.2} color={emph?dark:ink}/>
 {copy.map((t,i)=><W key={t} x={x+w/2} y={y+46+i*10} t={t} size={w>120?9.3:7.7} weight={550}/>)}
 <path d={`M${x+10} ${y+h-12}h${w-20}m-${w-20} 5h${w-30}`} stroke={deep} opacity=".63"/>
 </g>
}
function Media({term}){
 const headline=term==='newspaper headline',sens=term==='sensationalize'
 return <g data-fame67-feature={term}><Room/>
 {mediaView(headline,sens,term)}
 <Caption term={term}/>
 </g>
}
function mediaView(headline,sens,term){
 if(headline)return <><Publication x={78} y={29} w={147} h={104} emph heading="Pier reopens Monday" copy={['The ferry will run from Gate 2','after a two-day safety check.']}/><path d="M86 49h131v23H86Z" fill="none" stroke={clay} strokeWidth="1.65" strokeDasharray="3 2"/></>
 if(sens)return <>
  <Publication x={37} y={29} w={103} h={104} heading="Ferry runs late" copy={['A ten-minute delay']}/>
  <path d="M144 79h16m-5-5 5 5-5 5" fill="none" stroke={deep} strokeWidth="1.65"/>
  <Publication x={163} y={29} w={103} h={104} emph heading="Travel chaos!" copy={['The same 10 minutes']}/>
 </>
 if(term==='exclusive interview')return <>
  <Card x={93} y={30} w={135} h={101} mark/><Card x={37} y={50} w={50} h={65}/>
  <W x={162} y={45} t="Harbor Daily only" size={9.7}/>
  <Person x={128} y={88} s={.55} kind={1} hands="point"/><Person x={199} y={88} s={.55} c={clay} face={-1}/>
  <W x={62} y={72} t="Other outlets" size={6.8}/><path d="M54 89h16m-8-8v16" stroke={deep} strokeWidth="1.5"/>
 </>
 if(term==='headline news')return <>
  <Screened x={62} y={34} w={180} h={96}/><Person x={107} y={84} s={.58} c={blue}/>
  <rect x="134" y="48" width="90" height="59" rx="4" fill={light}/><W x={179} y={65} t="Lead story" size={8.8}/>
  <W x={179} y={85} t="Pier reopens" size={10.4}/><path d="M74 117h157" stroke={clay} strokeWidth="3.1"/>
 </>
 if(term==='attention-grabbing')return <>
  {['Gates open','Pier reopened!','Bus route 4'].map((t,i)=><g key={t}><Card x={36+i*80} y={48-(i===1?12:0)} w={73} h={i===1?89:67} fill={i===1?'#dfc1a8':light} mark={i===1}/>
   <W x={72+i*80} y={i===1?69:71} t={t} size={i===1?9.1:8.6}/><path d={`M${45+i*80} ${i===1?88:87}h54`} stroke={deep}/></g>)}
 </>
 return <>
 <Publication x={38} y={40} w={70} h={76} heading="Pier reopens"/>
 <Screened x={116} y={45} w={75} h={61}/><W x={153} y={69} t="Pier reopens" size={7.2}/>
 <Card x={199} y={43} w={66} h={66}/><path d="M212 82q13-22 19 0 8 12 16-6" stroke={deep} strokeWidth="1.5" fill="none"/>
 <W x={232} y={58} t="Pier reopens" size={7.3}/>
 <W x={72} y={126} t="Print" size={8.2}/><W x={153} y={124} t="TV" size={8.2}/><W x={232} y={123} t="Radio" size={8.2}/>
 </>
}
function Site({x=63,y=31,w=177,h=101,name=true}){
 return <g {...frame}><Card x={x} y={y} w={w} h={h}/>
 <path d={`M${x} ${y+18}h${w}`} fill="none"/>
 {[x+8,x+14,x+20].map((cx,i)=><circle key={cx} cx={cx} cy={y+9} r="1.5" fill={[clay,moss,blue][i]} stroke="none"/>)}
 {name&&<W x={x+w*.55} y={y+9.4} t="Harbor Community" size={7.8}/>}
 </g>
}
const socialMark={account:'profile-identity',comment:'reply-under-post',follow:'future-creator-posts',like:'positive-reaction',share:'same-post-to-another-person','social media':'networked-posts'}
function Social({term}){
 return <g data-fame67-feature={socialMark[term]}><Room/>
 {term==='share'?<>
  <Site x={44} y={38} w={83} h={90} name={false}/><Site x={177} y={38} w={83} h={90} name={false}/>
  <W x={85} y={65} t="From Mina" size={8.4}/><W x={219} y={65} t="To Jo" size={8.4}/>
  <W x={85} y={92} t="Pier opens" size={8.9}/><W x={219} y={92} t="Pier opens" size={8.9}/>
  <path d="M132 83h40m-9-7 9 7-9 7" stroke={clay} strokeWidth="2.1" fill="none"/>
 </>:<>
  <Site/>
  <Card x={73} y={53} w={65} h={74} fill="#d3dec8"/>
  <Person x={105} y={83} s={.51} c={clay}/>
  <W x={107} y={118} t={term==='account'?'@minavale':'Mina Vale'} size={8.9}/>
  {term==='account'?<>
   <W x={184} y={66} t="Profile" size={10.4}/><path d="M153 78h68m-68 9h57m-57 10h37" stroke={deep} strokeWidth="1.6"/>
   <W x={183} y={112} t="Preferences" size={8.6}/></>:term==='comment'?<>
    <Card x={146} y={56} w={88} h={27}/><Card x={146} y={91} w={88} h={25} mark/>
    <W x={190} y={70} t="Pier opens at 9" size={8.1}/><W x={190} y={105} t="Jo: I’ll see you there!" size={7.4}/>
  </>:term==='follow'?<>
   <W x={188} y={63} t="New posts" size={9.4}/>
   <path d="M144 91h14m-7-5v10" stroke={deep} strokeWidth="1.8"/>
   <Card x={164} y={73} w={61} h={15}/><Card x={164} y={92} w={61} h={15}/>
   <W x={194} y={81} t="Tuesday" size={7.5}/><W x={194} y={101} t="Friday" size={7.5}/>
  </>:term==='like'?<>
   <Card x={151} y={62} w={77} h={59} mark/>
   <W x={190} y={72} t="Pier opens at 9" size={7.5}/>
   <path d="M178 99q-8-5-8-9 0-6 5-5 3 0 4 3 3-4 6-3 6 3 2 8Z" fill={clay}/>
   <W x={202} y={96} t="+1" size={9}/>
  </>:<>
   <Card x={148} y={54} w={82} h={30}/><Card x={148} y={89} w={82} h={31}/>
   <W x={189} y={64} t="Jo · I found the map" size={7.4}/><W x={189} y={75} t="Mina · Thanks!" size={7.5}/>
   <W x={189} y={101} t="Lee · Sending to Aya" size={7.1}/>
  </>}
 </>}
 <Caption term={term}/>
 </g>
}
function Fame({term}){
 return <g data-fame67-feature={term}><Room/>
 {term==='meteoric rise'?<>
   {[['March','Local gig'],['April','Radio guests'],['May','Top billing']].map(([a,b],i)=><g key={a}>
    <Card x={37+i*79} y={35-i*3} w={72} h={93} mark={i===2}/>
    <W x={73+i*79} y={49-i*3} t={a} size={8.8}/><Person x={73+i*79} y={81-i*3} s={.47} c={clay}/>
    <W x={73+i*79} y={118-i*3} t={b} size={8.1}/>
   </g>)}
  </>:term==='household name'?<>
   <W y={39} t="“Mina Vale? Of course I know her.”" size={10.2}/>
   {[65,120,184,240].map((x,i)=><Person key={x} x={x} y={85} s={.66} kind={i} c={[blue,moss,clay,moss][i]} t={['#a97d65','#ca9c79','#d0ae8f','#ad7c63'][i]}/>)}
   <path d="M53 63h17m43 0h19m41 0h19m38 0h17" stroke={clay} strokeWidth="1.45"/>
  </>:term==='have your name in lights'?<>
   <g {...frame}><path d="M70 34h164v78H70Z" fill={moss}/><path d="M79 42h146v58H79Z" fill={dark}/>
   {[86,110,134,158,182,206,218].map(x=><g key={x}><circle cx={x} cy="48" r="2.4" fill={gold}/><circle cx={x} cy="94" r="2.4" fill={gold}/></g>)}
   <W y={67} t="MINA VALE" size={17.2} color={light}/><W y={84} t="Harbor Lights" size={8.9} color={light}/>
   <path d="M134 112v21m36-21v21" fill="none"/>
   </g>
  </>:term==='go to somebody’s head'?<>
   <Card x={37} y={35} w={106} h={94}/><Card x={161} y={35} w={106} h={94} mark/>
   <W x={90} y={47} t="Yesterday: front page" size={8.6}/><W x={215} y={47} t="Today: cuts in line" size={8.6}/>
   <Person x={90} y={80} s={.57} c={clay}/><Person x={195} y={80} s={.57} c={clay} hands="point"/>
   <Person x={244} y={85} s={.47} kind={1} face={-1}/>
   <W x={215} y={117} t="“I shouldn’t have to wait.”" size={7.4}/>
  </>:term==='in the public eye'?<>
   <Card x={37} y={31} w={105} h={98}/><Card x={163} y={31} w={105} h={98}/>
   <W x={89} y={44} t="At a premiere" size={9.0}/><W x={215} y={44} t="Buying groceries" size={9.0}/>
   <Person x={89} y={85} s={.60} c={clay}/><Person x={215} y={85} s={.60} c={clay}/>
   <Photo x={118} y={90} s={.40}/><Photo x={244} y={91} s={.40}/>
   <path d="M109 108h14v10h-14Zm124 0h14v10h-14Z" fill={moss} stroke={deep}/>
  </>:term==='claim to fame'?<>
   <Person x={83} y={86} s={.83} c={clay} hands="point"/>
   <Card x={137} y={34} w={126} h={92} mark/>
   <W x={201} y={50} t="FESTIVAL WINNER" size={9.9}/>
   <W x={201} y={72} t="Mina Vale" size={13}/>
   <W x={201} y={94} t="Restored a lost film" size={9.1}/>
  </>:term==='exploit'?<>
   <Card x={37} y={32} w={105} h={98}/><Card x={163} y={32} w={105} h={98} mark/>
   <W x={89} y={48} t="Performer" size={9.7}/><W x={214} y={48} t="Manager" size={9.7}/>
   <Person x={89} y={79} s={.55} c={clay}/><Person x={215} y={79} s={.55} kind={1}/>
   <W x={88} y={118} t="All the work" size={8.8}/><W x={214} y={118} t="Keeps the pay" size={8.8}/>
   <path d="M142 82h20m-6-5 6 5-6 5" stroke={clay} strokeWidth="2" fill="none"/>
  </>:<>
   <Card x={39} y={35} w={92} h={92}/>
   <W x={84} y={48} t="Internal receipts" size={8.6}/>
   <path d="M51 66h69m-69 8h59m-59 9h51m-51 9h64" stroke={deep} strokeWidth="1.55"/>
   <path d="M134 78h23m-6-5 6 5-6 5" stroke={clay} strokeWidth="1.8" fill="none"/>
   <Publication x={162} y={34} w={104} h={95} heading="Hidden fees found" copy={['Receipts confirm the fees']} emph/>
  </>}
 <Caption term={term}/>
 </g>
}
export function Fame67Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-fame67-art={term}>
 {people.includes(term)?<Event term={term}/>:media.includes(term)?<Media term={term}/>:social.includes(term)?<Social term={term}/>:<Fame term={term}/>}
 </g></VocabSvgCanvas>
}
