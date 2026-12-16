import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#445f54',moss='#638373',sage='#8fac98',blue='#819da8',clay='#b88272',cream='#f4eedb',wood='#b4a08a',stone='#dce4d0'
const out={stroke:ink,strokeWidth:1.3,strokeLinejoin:'round',strokeLinecap:'round'}
export const future77Terms=Object.freeze([
 'artificial intelligence (AI)','cybersecurity','digital age','privacy','breakthrough','cutting-edge','future-proof','innovation',
 'latest model','light-years ahead','obsolete','out of date','revolution','state-of-the-art','technophile','technophobe',
 'have an impact on something','impact','in the long run','make predictions','only a matter of time','only time will tell','shape of things to come',
])
const captions={
 'artificial intelligence (AI)':'A computer uses patterns in examples to perform a task',
 cybersecurity:'Protecting devices, information and online systems',privacy:'Control over who can see or use personal information',
 'digital age':'A time when digital technology shapes everyday life',
 breakthrough:'A major advance after a problem had been holding progress back',
 'cutting-edge':'Using ideas or techniques at the newest edge of development',
 'future-proof':'Designed to stay useful when needs or technology change',
 innovation:'A new idea or change that offers a useful improvement',
 'latest model':'The version released most recently',
 'light-years ahead':'An informal way to say much more advanced',
 obsolete:'No longer in normal use because something replaced it',
 'out of date':'No longer current; it may still be usable',
 revolution:'A major change in how things are done',
 'state-of-the-art':'Using the best technology currently available',
 technophile:'Someone who enjoys using or trying new technology',
 technophobe:'Someone who fears or strongly dislikes using technology',
 'have an impact on something':'To affect how something turns out',
 impact:'The effect that something has',
 'in the long run':'Consider the result after a long period of time',
 'make predictions':'Say what you think is likely to happen later',
 'only a matter of time':'The outcome is expected; the question is when',
 'only time will tell':'The outcome is still uncertain',
 'shape of things to come':'An early example of how the future might look',
}
function Text({x=152,y=155,t,s=10.5,w=650,c=ink}){
 return <text x={x} y={y} fill={c} dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={s} fontWeight={w}>{t}</text>
}
function Caption({term}){
 const v=captions[term]
 if(v.length<=44)return <Text t={v}/>
 const i=v.lastIndexOf(' ',Math.ceil(v.length*.58))
 return <><Text y={151} t={v.slice(0,i)} s={10.25}/><Text y={165} t={v.slice(i+1)} s={10.25}/></>
}
function Frame(){return <rect x="24" y="21" width="256" height="116" rx="8" fill={stone}/>}
function Chip({x,y,w,t,c=moss}){
 return <><rect x={x} y={y} width={w} height="15" rx="2.7" fill={c}/><Text x={x+w/2} y={y+7.5} t={t} s={8.9} c={cream}/></>
}
function Panel({x,y=36,w=99,title,children,highlight=false}){
 return <g {...out}><rect x={x} y={y} width={w} height="88" rx="5" fill={cream} stroke={highlight?clay:moss} strokeWidth={highlight?2.2:1.2}/>
  <Chip x={x+5} y={y+5} w={w-10} t={title} c={highlight?'#936958':moss}/>{children}</g>
}
function Device({x,y,w=59,h=36,model='screen',f=blue}){
 return <g {...out}><rect x={x-w/2} y={y-h/2} width={w} height={h} rx="4" fill={f}/>
 {model==='floppy'?<path d={`M${x-w*.26} ${y-9}h31v9h-31Zm5 14h21v7h-21Z`} fill={cream}/>:
  <><rect x={x-w/2+5} y={y-h/2+4} width={w-10} height={h-9} rx="2" fill={cream}/><path d={`M${x-9} ${y+2}h18m-14-7h11`} stroke={sage}/></>}
 </g>
}
function Person({x,y,t='#c3997d',c=blue,s=1,keen=false}){
 return <g transform={`translate(${x},${y}) scale(${s})`} {...out}>
  <path d="M-21 28l5-26 8-6h16l8 6 5 26Z" fill={c}/>
  <circle cy="-20" r="13" fill={t}/><path d="M-12-19q-6-18 7-19 16-2 19 12l-6 3-5-8Z" fill={ink}/>
  <path d={keen?'M-6-11q6 7 12 0m-12-9h2m8 0h2':'M-6-10q6-5 12 0m-12-9h2m8 0h2'} strokeWidth="1.4" fill="none"/>
  <path d={keen?'M-15 3l-10 15m41-15 22 8':'M-15 3l-9 18m40-18 18 15'} fill="none" stroke={t} strokeWidth="5"/>
 </g>
}
function ScreenStory({term}){
 if(term==='technophile'||term==='technophobe'){
  const keen=term==='technophile'
  return <g data-future77-feature={term}><Frame/><Person x={85} y={89} s={.94} c={keen?blue:sage} keen={keen}/><Device x={171} y={88} w={74} h={41}/>
   <Chip x={179} y={43} w={85} t={keen?'Wants to try it':'Would avoid it'} c={keen?moss:'#936958'}/>
   <path d="M125 111h90" stroke={wood} strokeWidth="3"/>
  </g>
 }
 if(term==='cybersecurity'||term==='privacy'){
  const secure=term==='cybersecurity'
  return <g data-future77-feature={term}><Frame/>
   <Panel x={51} title={secure?'Device and data':'Personal photo'}>
    {secure?<Device x={100.5} y={91}/>:<><rect x="75" y="68" width="50" height="42" rx="3" fill={blue}/><Person x={101} y={93} s={.42} c={clay} keen/></>}
   </Panel>
   <Panel x={167} w={83} title={secure?'Protection':'Who can see?'}>
    {secure?<><path d="M192 71h32v35h-32Z" fill={sage} {...out}/><path d="M200 83l7 7 11-13" fill="none" stroke={ink} strokeWidth="2.2"/>
    <Text x={208} y={102} t="Kept safe" s={8.6}/></>:<>
     <circle cx="185" cy="81" r="4" fill={sage}/><Text x={218} y={81} t="Only me" s={8.6}/>
     <circle cx="185" cy="100" r="4" fill="none" stroke={forestStroke}/><Text x={218} y={100} t="Anyone" s={8.6}/>
    </>}
   </Panel>
  </g>
 }
 if(term==='artificial intelligence (AI)'){
  return <g data-future77-feature="sort-from-examples"><Frame/>
   <Panel x={52} title="Example pictures">
    <circle cx="88" cy="86" r="11" fill={clay}/><path d="M87 76q9-14 14-6" stroke={moss} fill="none"/>
    <path d="M116 75q11 3 8 10 13 11 1 21-18 6-24-1-6-11 8-19-2-7 7-11Z" fill={sage}/>
    <Text x={103} y={113} t="Learn a pattern" s={8.3}/>
   </Panel>
   <path d="M154 84h21m-5-4 5 4-5 4" stroke={moss} fill="none"/>
   <Panel x={179} w={72} title="New picture">
    <path d="M214 73q8 3 6 10 12 9 3 17-15 6-20 0-5-8 7-16-2-7 4-11Z" fill={sage}/>
    <Text x={214.5} y={113} t="Suggests pear" s={8.3}/>
   </Panel>
  </g>
 }
 return <g data-future77-feature="digital-in-daily-life"><Frame/>
  {[['Travel','Ticket'],['Work','Files'],['Friends','Messages']].map(([u,v],i)=><Panel key={u} x={46+i*73} w={67} title={u}>
   <Device x={79.5+i*73} y={86} w={39} h={41} f={[blue,sage,clay][i]}/>
   <Text x={79.5+i*73} y={116} t={v} s={9.1}/>
  </Panel>)}
 </g>
}
const forestStroke='#5c776b'
const changes={
 breakthrough:['Several tests fail','One succeeds','Unsolved problem','Can continue'],
 'cutting-edge':['Common today','Newest technique','Regular camera','New sensor design'],
 'future-proof':['Works now','Needs change','Add a new part','Keep the same device'],
 innovation:['Old design','Useful new change','One fixed slot','Replaceable slot'],
 'latest model':['Model released first','Model released last','Series 1','Series 3'],
 'light-years ahead':['Older system','Far more capable','One task at a time','Many tasks together'],
 obsolete:['Once used','Replaced','Floppy disk','Modern device'],
 'out of date':['Still running','Newer version','Version 1','Version 3'],
 revolution:['Before','New common way','Local paper copies','Share widely online'],
 'state-of-the-art':['Earlier standard','Best available now','Basic setup','More capable setup'],
}
function Cells({x,y,count=4,c=blue}){
 return <g>{Array.from({length:count},(_,i)=><rect key={i} x={x+i%4*10} y={y+Math.floor(i/4)*8} width="7" height="5.8" rx="1" fill={c} stroke={ink} strokeWidth=".68"/>)}</g>
}
function Module({x,y,move=false}){
 return <g {...out}>
  <rect x={x-33} y={y-14} width="56" height="28" rx="4" fill={blue}/>
  <rect x={x-26} y={y-9} width="25" height="18" rx="2" fill={cream}/>
  <path d={`M${x-19} ${y-3}h10m-10 6h10`} stroke={moss}/>
  <rect x={x+(move?11:0)} y={y-11} width="18" height="22" rx="2.2" fill={clay}/>
  {move&&<path d={`M${x-3} ${y+18}h26m-5-3 5 3-5 3`} stroke={moss} fill="none"/>}
 </g>
}
function ChangePicture({term,x,y,newer=false}){
 if(term==='breakthrough'){
  return <g {...out}>
   <path d={`M${x-31} ${y+11}h${newer?59:27}`} stroke={newer?moss:wood} strokeWidth="2.2"/>
   <path d={newer?`M${x+20} ${y+5}l8 6-8 5M${x-4} ${y-14}l-6 7m19-8 6 5`:`M${x+1} ${y+16}v-30m10 30v-30m-10 4h10m-10 11h10`} stroke={newer?moss:clay} strokeWidth="2.1" fill="none"/>
  </g>
 }
 if(term==='cutting-edge')return <g {...out}><rect x={x-26} y={y-15} width="52" height="30" rx="3" fill={cream}/><Cells x={x-17} y={y-9} count={newer?12:4} c={newer?sage:blue}/></g>
 if(term==='future-proof'||term==='innovation')return <Module x={x} y={y} move={newer}/>
 if(term==='light-years ahead')return <g {...out}>
  <rect x={x-30} y={y-12} width="60" height="24" rx="4" fill={cream}/>
  <Cells x={x-18} y={y-7} count={newer?8:1} c={newer?sage:blue}/>
 </g>
 if(term==='obsolete'){
  if(!newer)return <Device x={x} y={y} model="floppy" w={37} h={35} f={blue}/>
  return <g {...out}><path d={`M${x-27} ${y-10}h41v20h-41Z`} fill={sage}/><path d={`M${x+13} ${y-6}h14v12h-14Zm4 3h4m-4 6h4`} fill={cream}/></g>
 }
 if(term==='out of date')return <g {...out}><rect x={x-24} y={y-13} width="48" height="25" rx="3" fill={newer?sage:blue}/><Text x={x} y={y} s={10.7} t={newer?'v3':'v1'}/></g>
 if(term==='revolution'){
  return <g {...out}>
   <path d={`M${x-10} ${y-12}h20v22h-20Zm4 6h12m-12 5h12m-12 5h12`} fill={cream}/>
   {newer?[[-25,-6],[-27,9],[25,-8],[28,9]].map(([a,b],i)=><g key={i}><path d={`M${x+Math.sign(a)*10} ${y+Math.sign(b)*5} ${x+a} ${y+b}`} fill="none" stroke={moss}/><circle cx={x+a} cy={y+b} r="3.25" fill={sage}/></g>):null}
  </g>
 }
 return <g {...out}>
  <path d={`M${x-23} ${y+12}h45m-42-1v-8h9v8m5 0v-14h9v14m5 0v${newer?-23:-16}h9v${newer?23:16}`} stroke={moss} fill={newer?sage:blue}/>
  {newer&&<circle cx={x+14} cy={y-17} r="4" fill={clay}/>}
 </g>
}
function Change({term}){
 const [a,b,c,d]=changes[term]
 if(term==='latest model')return <g data-future77-feature={term}><Frame/>
  {[1,2,3].map((m,i)=><Panel key={m} x={44+i*74} w={66} title={`Model ${m}`} highlight={i===2}>
   <Device x={77+i*74} y={83} w={39} h={34} f={i===2?sage:blue}/>
   <Text x={77+i*74} y={111} t={i===2?'Newest':i===0?'First':'Next'} s={8.85}/>
  </Panel>)}
 </g>
 return <g data-future77-feature={term}><Frame/>
  <Panel x={47} w={100} title={a}><ChangePicture term={term} x={97} y={85}/><Text x={97} y={112} t={c} s={8.85}/></Panel>
  <path d="M150 82h10m-4-4 4 4-4 4" fill="none" stroke={moss}/>
  <Panel x={163} w={94} title={b} highlight><ChangePicture term={term} x={210} y={85} newer/><Text x={210} y={112} t={d} s={8.7}/></Panel>
 </g>
}
function Graph({x=151,y=79,s=1,future=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-72-25v61H72" stroke={ink} strokeWidth="1.2" fill="none"/>
  <path d="M-65 26l20-6 22 4 24-13 18 0" fill="none" stroke={moss} strokeWidth="2.1"/>
  <path d={future?'M19 11l18-7 16-12 18-11':undefined} fill="none" stroke={clay} strokeWidth="1.65" strokeDasharray="4 2.5"/>
  <path d={future?'M19 11 38 15l17-4 15 4':undefined} fill="none" stroke={wood} strokeWidth="1.3" strokeDasharray="3 3"/>
 </g>
}
function Consequence({term}){
 const impact=term==='impact'||term==='have an impact on something'
 if(impact)return <g data-future77-feature={term}><Frame/>
  <Panel x={42} title="New bus route" highlight={term!=='impact'}><path d="M68 104q12-30 28-25t22-8" stroke={moss} fill="none" strokeWidth="3"/>
   {[{x:68,y:104},{x:96,y:79},{x:118,y:71}].map(o=><circle key={o.x} cx={o.x} cy={o.y} r="4" fill={clay}/>)}
  </Panel>
  <path d="M145 84h19m-5-4 5 4-5 4" stroke={moss} fill="none"/>
  <Panel x={169} w={91} title="More riders" highlight={term==='impact'}><Graph x={214} y={83} s={.44} future/><Text x={214} y={112} t="Example effect" s={8.6}/></Panel>
 </g>
 if(term==='make predictions')return <g data-future77-feature={term}><Frame/>
  <Text x={88} y={43} t="Observed so far" s={9.2}/><Text x={225} y={43} t="Possible futures" s={9.2}/>
  <Graph y={84} s={1.02} future/>
 </g>
 if(term==='shape of things to come')return <g data-future77-feature={term}><Frame/>
  <Panel x={44} title="One early example"><Device x={94} y={84} w={55} h={33}/><Text x={95} y={108} t="A digital ticket" s={8.35}/></Panel>
  <path d="M148 84h17" stroke={wood} strokeDasharray="3 2"/>
  <Panel x={170} w={90} title="Could become usual">
   {[190,215,240].map(x=><Device key={x} x={x} y={84} w={21} h={34} f={sage}/>)}
   <Text x={214} y={108} t="A preview of later" s={8.15}/>
  </Panel>
 </g>
 if(term==='in the long run')return <g data-future77-feature={term}><Frame/>
   <Text x={103} y={48} t="Set up today" s={9.7}/><Text x={208} y={48} t="Work months later" s={9.7}/>
   <path d="M54 111h196m-170 0V66h51v45m49 0V94h46v17" fill={sage} stroke={moss} strokeWidth="1.25"/>
   <Text x={106} y={124} t="More effort" s={8.75}/><Text x={204} y={124} t="Less effort per task" s={8.75}/>
 </g>
 const uncertainty=term==='only time will tell',long=false
 return <g data-future77-feature={term}><Frame/>
  <circle cx="65" cy="86" r="8" fill={moss}/><Text x={68} y={55} t={long?'Right now':'Today'} s={9.7}/>
  {uncertainty?<><path d="M72 86h63m0 0q30-2 57-23h46m-103 23q30 3 57 23h46" stroke={moss} fill="none" strokeWidth="2" strokeDasharray="4 2"/>
   <Text x={234} y={55} t="Outcome A?" s={9.8}/><Text x={234} y={126} t="Outcome B?" s={9.8}/></>:
  <><path d="M72 86h164m-7-5 7 5-7 5" stroke={moss} fill="none" strokeWidth="2"/>
    {[110,151,197].map(x=><path key={x} d={`M${x} 80v12`} stroke={blue} strokeWidth="1.5"/>)}
    <circle cx="240" cy="86" r="7.6" fill={clay}/>
    <Text x={232} y={55} t={long?'Months later':'Eventually'} s={9.7}/>
    <Text x={152} y={112} t={long?'Compare the longer-term result':'Expected outcome, timing unknown'} s={9.1}/>
   </>}
 </g>
}
export function Future77Context({term}){
 const art=changes[term]?<Change term={term}/>:
 ['artificial intelligence (AI)','cybersecurity','privacy','digital age','technophile','technophobe'].includes(term)?<ScreenStory term={term}/>:<Consequence term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-future77-art={term}>{art}<Caption term={term}/></g></VocabSvgCanvas>
}
