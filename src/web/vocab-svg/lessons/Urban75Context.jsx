import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#435c53',cream='#f2ecd8',stone='#dce2d0',wood='#b4a18a',sage='#8ba694',moss='#658173',blue='#829ea8',clay='#b88070',silt='#d9c6a4'
const line={stroke:ink,strokeWidth:1.3,strokeLinejoin:'round',strokeLinecap:'round'}
export const urban75Terms=Object.freeze(['community','cosmopolitan','historic buildings','suburb','urban life','rush hour','carnival','fast-paced','greater choice','lively nightlife','pace of life','crime rate','crowded','overcrowding'])
const captions={
 community:'People who share a place and take part together',cosmopolitan:'People and cultures from around the world in one place',
 'historic buildings':'Older buildings linked to the history of a place',suburb:'A neighborhood outside the center of a city',
 'urban life':'Everyday life in a city','rush hour':'The busiest time for people traveling to or from work',
 carnival:'A public celebration, often with music or a parade','fast-paced':'Many things happen quickly, one after another',
 'greater choice':'More options to choose from','lively nightlife':'Lots happening in town after dark',
 'pace of life':'How fast or slow everyday life feels','crime rate':'Reported crimes relative to population over a set period',
 crowded:'Lots of people are in the same space',overcrowding:'More people than the space is meant to hold',
}
function Text({x=152,y=155,t,s=10.6,w=650,fill=ink}){
 return <text x={x} y={y} fill={fill} fontSize={s} fontWeight={w} fontFamily="system-ui,sans-serif" dominantBaseline="middle" textAnchor="middle">{t}</text>
}
function Caption({term}){
 const t=captions[term]
 if(t.length<=43)return <Text t={t}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.57))
 return <><Text y={150} t={t.slice(0,i)} s={10.2}/><Text y={165} t={t.slice(i+1)} s={10.2}/></>
}
function Room({night=false}){return <><rect x="24" y="22" width="256" height="115" rx="9" fill={night?'#687b7c':stone}/><path d="M36 119h232v17H36Z" fill={night?ink:wood} opacity=".65"/></>}
function Person({x,y,s=1,c=blue,t='#c19880',on=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-7 22v12m14-12v12" strokeWidth="2.9"/>
  <path d="M-13 22l4-24 9-5 9 5 4 24Z" fill={c}/><path d={on?'M-10 0l-15-4m34 4 15-5':'M-10 0l-8 16m27-16 8 16'} fill="none" stroke={t} strokeWidth="3.4"/>
  <circle cy="-13" r="9" fill={t}/><path d="M-9-13q-6-12 9-13 11 0 12 9l-7-2-2-5Z" fill={ink}/>
  <path d="M-3-13h1m5 0h1" strokeWidth=".85"/>
 </g>
}
function Shop({x,y,w=58,h=61,title,c=sage,night=false,classic=false}){
 const built=classic?
 `M${x} ${y+10}l${w/2}-10 ${w/2} 10v${h-10}H${x}Z`:
 `M${x} ${y}h${w}v${h}H${x}Z`
 return <g {...line}><path d={built} fill={night?'#abc1af':cream}/>
  <path d={`M${x+4} ${y+13}h${w-8}v15h-${w-8}Z`} fill={c}/><Text x={x+w/2} y={y+20} t={title} s={8.8} fill="#fffcec"/>
  <path d={`M${x+w*.37} ${y+h-24}h${w*.29}v24h-${w*.29}Z`} fill={night?silt:blue}/>
  {[x+8,x+w-15].map(xx=><rect key={xx} x={xx} y={y+h-25} width="8" height="10" rx="1.3" fill={night?silt:sage}/>)}
 </g>
}
function Tree({x,y,r=10}){return <g {...line}><path d={`M${x} ${y-2}v17`} stroke={wood} strokeWidth="3"/><circle cx={x} cy={y-5} r={r} fill={sage}/></g>}
function Local({term}){
 return <g data-urban75-feature={term}><Room night={term==='lively nightlife'}/>
  {term==='community'?<>
   <path d="M49 103h205v20H49Z" fill={wood} {...line}/>
   <ActorLine x={75} y={93}/><ActorLine x={124} y={97}/><ActorLine x={179} y={94}/><ActorLine x={224} y={96}/>
   {[55,111,153,213].map((x,i)=><Person key={x} x={x+15} y={82-i%2*4} s={.74} c={[blue,clay,sage,moss][i]} t={['#bb9077','#a77563','#caab8c','#aa7968'][i]} on/>)}
   <Tree x={65} y={53} r={9}/><Tree x={232} y={47} r={10}/>
  </>:term==='historic buildings'?<>
   <Shop x={65} y={41} w={82} h={77} title="Built 1810" c={moss} classic/>
   <Shop x={169} y={57} w={66} h={61} title="Built 1908" c="#906d61"/>
   <path d="M54 119h197m-180 7h167" stroke={wood} strokeWidth="1.5"/>
  </>:term==='suburb'?<>
   <path d="M41 111q54-12 127-24l79-56v84H41Z" fill={sage} opacity=".7"/>
   <path d="M64 118q83-27 187-49" fill="none" stroke={cream} strokeWidth="8"/>
   <Shop x={50} y={70} w={51} h={39} title="Home" c={moss} classic/>
   <Shop x={94} y={61} w={51} h={43} title="Home" c={moss} classic/>
   <g fill={blue} {...line}><path d="M196 73V40h19v33Zm20 0V29h20v44Zm21 0V50h20v23Z"/></g>
   <Text x={223} y={94} t="City center" s={9}/>
   <Tree x={68} y={72} r={8}/>
  </>:term==='cosmopolitan'?<>
    <Shop x={51} y={49} w={62} h={63} title="Hello" c={moss}/>
    <Shop x={123} y={57} w={61} h={55} title="Bonjour" c="#936e62"/>
    <Shop x={194} y={44} w={60} h={68} title="Hola" c="#566f75"/>
    {[89,135,171,221].map((x,i)=><Person key={x} x={x} y={112} s={.53} c={[blue,clay,sage,moss][i]} t={['#be957d','#a87864','#cbaa8e','#ac7d68'][i]}/>)}
  </>:term==='lively nightlife'?<>
    <Shop x={51} y={49} w={62} h={64} title="Food" c="#78554e" night/>
    <Shop x={123} y={56} w={59} h={57} title="Music" c="#506b78" night/>
    <Shop x={192} y={48} w={61} h={65} title="Cinema" c="#4d7269" night/>
    <circle cx="238" cy="35" r="7" fill={cream}/><circle cx="241" cy="32" r="6.5" fill="#687b7c"/>
    {[86,133,166,223].map((x,i)=><Person key={x} x={x} y={112} s={.51} c={[blue,clay,sage,moss][i]}/>)}
  </>:<>
    <Shop x={50} y={54} w={57} h={58} title="Café" c={moss}/>
    <Shop x={196} y={47} w={56} h={65} title="Station" c="#566f75"/>
    <Tree x={151} y={84} r={13}/><path d="M125 105h53" stroke={wood} strokeWidth="6"/>
    <Person x={111} y={107} s={.55} c={clay}/><Person x={179} y={104} s={.62} c={moss}/><Person x={237} y={109} s={.48}/>
  </>}
 </g>
}
function ActorLine({x,y}){return <g {...line}><path d={`M${x-13} ${y+11}h27v9h-27Z`} fill={moss}/>
 <path d={`M${x-8} ${y+11}l-1-9m9 9V${y-1}m7 12 4-9`} fill="none" stroke={sage} strokeWidth="3.3"/></g>}
function Transit({term}){
 const rush=term==='rush hour',dense=term==='overcrowding',n=dense?15:rush?11:9
 return <g data-urban75-feature={term}><Room/>
  <path d="M43 49h218v66h-218Z" fill={cream} {...line}/><path d="M43 54h218" stroke={moss}/>
  <path d="M47 60h139v46H47Z" fill={blue} opacity=".54"/><path d="M189 60h66v46h-66Z" fill={sage} opacity=".48"/>
  <path d="M86 62v44m46-44v44m56-44v44" stroke={cream} strokeWidth="2"/>
  {Array.from({length:n},(_,i)=>{
   const rows=dense?3:2,cols=Math.ceil(n/rows),col=i%cols,row=Math.floor(i/cols)
   return <Person key={i} x={61+29*col+(row%2)*7} y={73+row*14} s={.42} c={[sage,blue,clay,moss][i%4]} t={['#b58773','#c8a489','#b78874','#a87865'][i%4]}/>
  })}
  <Sign x={194} y={72} w={52} t={rush?'8:15 am':dense?'Over limit':'Many riders'} c={dense?'#926358':moss}/>
  <Text x={152} y={126} t={rush?'Morning peak':dense?'Example: 15 riders / space for 12':'Example: 9 riders / space for 12'} s={rush||dense?10.2:9.5}/>
 </g>
}
function Sign({x,y,w,t,c=moss}){return <><rect x={x} y={y} width={w} height="16" rx="3" fill={c}/><Text x={x+w/2} y={y+8} t={t} s={8.95} fill="#fff9e7"/></>}
function Comparisons({term}){
 const pace=term==='pace of life',fast=term==='fast-paced'
 return <g data-urban75-feature={term}><Room/>
  {[{x:51,t:pace?'Slower':fast?'8:00 am':term==='greater choice'?'Two options':'Example A'},
    {x:162,t:pace?'Faster':fast?'8:10 am':term==='greater choice'?'Five options':'Example B'}].map(({x,t},i)=><g key={t}>
    <rect x={x} y="45" width="91" height="75" rx="4" fill={cream} {...line}/>
    <Sign x={x+4} y={50} w={83} t={t}/>
    {pace||fast?<><Person x={x+24} y={92} s={.5} c={i?clay:blue} on={!!i}/>
      <path d={i?`M${x+42} 82h32m-32 9h25m-25 9h21`:`M${x+47} 99h31`} stroke={i?clay:moss} strokeWidth="1.9"/>
      {fast&&<Text x={x+65} y={112} t={i?'Run to work':'Get coffee'} s={7.6}/>}
    </>:term==='greater choice'?<>
      {Array.from({length:i?5:2},(_,j)=><g key={j} transform={`translate(${x+18+j*14} 91)`} {...line}><path d="M-5-7h10L4 7h-8Z" fill={[blue,clay,sage,moss,wood][j]}/><path d="M-6-7H6m-10 11h8" stroke={cream}/></g>)}
      <Text x={x+45} y={112} t="Drink menu" s={8.0} w={550}/>
    </>:<>
      <Text x={x+45} y={85} t={i?'5 per 1,000':'2 per 1,000'} s={11}/>
      <Text x={x+45} y={102} t="One year" s={8.4} w={550}/>
    </>}
  </g>)}
 </g>
}
function Parade(){
 return <g data-urban75-feature="example-parade"><Room/>
  <path d="M56 52q96 37 191-3" fill="none" stroke={moss}/>
  {[72,104,136,169,201,229].map((x,i)=><path key={x} d={`M${x} ${68+8*Math.sin(i/5*Math.PI)}l11-1-4 10Z`} fill={[clay,sage,blue][i%3]}/>)}
  {[92,143,193,223].map((x,i)=><Person key={x} x={x} y={99-i%2*7} s={.75} c={[blue,clay,sage,moss][i]} on={i<3}/>)}
  <path d="M116 101h27v14h-27Zm0-2h27m-24 17h22" fill={silt} {...line}/>
 </g>
}
export function Urban75Context({term}){
 let a=['community','cosmopolitan','historic buildings','suburb','urban life','lively nightlife'].includes(term)?<Local term={term}/>:
 ['rush hour','crowded','overcrowding'].includes(term)?<Transit term={term}/>:term==='carnival'?<Parade/>:<Comparisons term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-urban75-art={term}>{a}<Caption term={term}/></g></VocabSvgCanvas>
}
