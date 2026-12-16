import {W,H,PI,sin,ease,mix} from '../routine04/ink.js'

const paper='#e8dfcb',wood='#b39770',dark='#7e6c55',ink='#46574e',green='#6d8b7e',skin='#c99373',shade='#9e705a'
const q=(t,a,b)=>ease((t-a)/(b-a))
const fmt=(a)=>a.map(x=>Math.round(x*100)/100)
const hits=[1.06,1.77]
export function knockWoodPose(t){
 let press=0
 for(const x of hits)press=Math.max(press,q(t,x-.19,x)*(1-q(t,x+.05,x+.31)))
 const reach=q(t,.31,.74)*(1-q(t,2.15,2.70))
 return {press,contact:press>.98,taps:hits.filter(x=>t>=x).length,
   wrist:[mix(258,283,reach),mix(202,210+36*press,reach)],
   woodY:280,knuckleY:mix(235,244+36*press,reach)}
}
const cast=[{x:94,d:1,skin:'#c99373',cloth:'#708d80'},{x:224,d:-1,skin:'#a97761',cloth:'#748b99'},
 {x:381,d:1,skin:'#d7a683',cloth:'#967d75'},{x:514,d:-1,skin:'#b08169',cloth:'#847c8d'}]
const events=[
 {from:0,to:1,t:.66,end:1.57,path:'M94 306H224'},
 {from:1,to:2,t:2.05,end:2.95,path:'M224 306H381'},
 {from:1,to:3,t:3.37,end:4.37,path:'M224 306Q319 352 514 309'},
]
export function rumorsPose(t){
 const seen=new Set([0])
 const completed=events.filter(e=>t>=e.end)
 for(const e of completed)seen.add(e.to)
 const active=events.find(e=>t>=e.t&&t<e.end)||null
 return {t,seen:[...seen],completed,active,fraction:active?q(t,active.t,active.end):0,phrase:'A café may open.'}
}
function room(p){
 const {box,line,grad}=p
 box(grad(0,0,W,H,paper,'#e1d2b3'),0,0,W,H)
 box('#c1ad8a',0,328,W,56)
 line('#ad9674',2,'M0 328h608m-608 31h608')
}
function grain(p,t){
 const {box,line,fill,oval,group}=p
 room(p)
 const f=knockWoodPose(t)
 box('#9e8460',42,278,522,67,10)
 box(wood,44,280,518,45,9)
 line('#8d7657',2,'M46 292q61-11 116-3 105 4 191-2 108 2 194 5M51 314q82-8 172 0 111 5 218-5 56-4 108 2')
 line('#af946c',1.7,'M50 300q78-12 164-2 105 7 196-4 56 1 128 4m-339 19q36 8 93 7')
 oval('#977d5a',437,302,20,6.5)
 oval('#b2976d',437,302,13,3.2)
 const end=f.wrist,elbow=[142,173+f.press*5]
 const cuff=[217,mix(188,214,f.press)]
 const stroke=`M1 149Q${elbow} ${cuff}`
 line('#557268',48,stroke);line('#769589',41,stroke)
 line('#846452',32,`M${cuff}Q${fmt([245,mix(191,229,f.press)])} ${fmt(end)}`)
 line(skin,27,`M${cuff}Q${fmt([245,mix(191,229,f.press)])} ${fmt(end)}`)
 group(...end,-.10*(1-f.press),()=>{
  const silhouette='M-20-12q27-16 51-4 23 9 18 22l-2 13q-4 5-10 6-8 10-22 9-10-1-14-10l-6-7-20-6Z'
  fill(skin,silhouette);line(shade,2.6,silhouette)
  line('#a3725b',2,`M12 17q4 12 12 9m1-10q8 7 13 1m-1-12q6 3 11-1`)
  line('#d7a785',2.5,'M-16-7Q7-21 26-12')
 })
 if(f.press>.83){
   const strength=q(f.press,.83,.99)
   p.fade(strength,()=>line('#756e54',2.6,`M302 ${f.woodY-2}l-12-9m51 7 12-10m-38 8-3-13m18 13 4-11`))
 }
}
function face(p,x,y,who,dir,action){
 const {group,fill,oval,line,box}=p
 group(x,y,0,()=>{
   fill(who.cloth,'M-46 78q11-43 31-50 20-6 28-5 27 4 40 55Z')
   fill('#8b6b57','M-9 4 11 5v25q-10 8-21 1Z')
   oval(who.skin,1,-12,26,34)
   fill('#554a4d','M-24-9q-11-17-1-31 11-18 32-11 16 5 20 23-17 5-29-8-6 13-20 20Z')
   line(ink,2.6,'M11-12h5m-5 13q7 2 11-1')
   if(action==='talk'){
    const a='M15 38q19-14 24-31l-9-10'
    line('#5a6056',15,a);line(who.skin,10,a);oval(who.skin,32,-2,8,5,.94)
   }
   if(action==='listen'){
    const a='M14 36q4-14-2-29L6-1'
    line('#5a6056',14,a);line(who.skin,9,a);oval(who.skin,5,-1,7,4,-.8)
   }
 },dir,1)
}
function rumor(p,t){
 room(p)
 const f=rumorsPose(t)
 const act=f.active
 const {fill,line,oval,box}=p
 box('#b3b7a1',45,54,95,68,7);line('#d8d7bb',2.7,'M91 58v62m-42-33h87')
 box('#b5b6a0',458,52,96,72,7);line('#dfd9bc',2.7,'M507 55v66m-45-39h91')
 for(const event of f.completed)line('#7e9988',3,event.path)
 if(act)p.fade(f.fraction,()=>line('#8d9980',3,act.path))
 const greeting=act?q(t,act.t,act.t+.27)*(1-q(t,act.end-.13,act.end)):0
 const center=act?(cast[act.from].x+cast[act.to].x)/2:0
 const fromX=act?mix(cast[act.from].x,center-34,greeting):0
 const toX=act?mix(cast[act.to].x,center+34,greeting):0
 for(const [i,who] of cast.entries()){
  if(f.seen.includes(i))oval('#b4c2a1',who.x,306,16,12)
  if(!act||(i!==act.from&&i!==act.to))p.fade(act ? .60 : 1,()=>face(p,who.x,act?169:190,who,who.d,''))
 }
 if(act){
  face(p,fromX,198,cast[act.from],1,'talk')
  face(p,toX,202,cast[act.to],-1,'listen')
  const from=fromX
  const left=Math.max(15,Math.min(375,from-41))
  box('#e6d5b3',left,75,208,51,11)
  fill('#e6d5b3',`M${Math.max(left+10,from-8)} 121l9 15 9-16Z`)
  p.c.font='700 19px system-ui';p.c.textAlign='center';p.c.fillStyle=ink;p.c.fillText(f.phrase,left+105,100)
  p.c.font='500 12px system-ui';p.c.fillText('unconfirmed',left+105,119)
 }
}
function scene(id,duration,poster,render){
 return {id,duration,poster,draw:(p,t)=>{
  render(p,t)
  p.fade((1-q(t,0,.16)+q(t,duration-.34,duration-.07))*.92,()=>p.box(paper,0,0,W,H))
 }}
}
export const beliefs26Motion={
 'knock on wood / touch wood (UK)':scene('knuckles-contact-wood-twice',3.75,1.78,grain),
 'spread a rumor':scene('whisper-reaches-more-people',5.50,4.18,rumor),
}
