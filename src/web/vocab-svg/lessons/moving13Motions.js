import { W,H,PI,ease,mix,sin,clip01 } from '../routine04/ink.js'
import { shoeAt } from '../routine04/workScenes.js'

const paper='#e0dcc6',window='#bdcabb',wall='#e7d2b8', clay='#af7d66', card='#ba956e'
const ink='#515a56',steel='#8b9690',skin='#d1a082',hair='#554954',sweater='#72938a'
const k=(v,a,b)=>ease((v-a)/(b-a))
const center=([x,y])=>[Math.round(10*x)/10,Math.round(10*y)/10]
const move=(a,b,z,h=0)=>center([mix(a[0],b[0],z),mix(a[1],b[1],z)-sin(PI*z)*h])
const inFrom=[[171,207],[111,207]],inTo=[[449,288],[521,288]]
const outFrom=[[477,288]],outTo=[[173,207]]
const moveInTime=[{lift:[.62,1.06],walk:[1.06,2.66],drop:[2.66,3]},{lift:[4.68,5.08],walk:[5.08,6.71],drop:[6.71,7.1]}]
const moveOutTime=[{lift:[.78,1.16],walk:[1.16,2.89],drop:[2.89,3.29]}]
const threshold=366

export function thresholdMovePose(kind,t){
 const entering=kind==='move in'
 const sources=entering?inFrom:outFrom, target=entering?inTo:outTo, times=entering?moveInTime:moveOutTime
 const items=sources.map((from,i)=>{
  const end=target[i],time=times[i],d=entering?1:-1
  const lift=k(t,...time.lift),walk=k(t,...time.walk),drop=k(t,...time.drop)
  const fromHeld=[from[0]+d*52,214],toHeld=[end[0],214]
  let q
  if(t<time.walk[0])q=move(from,fromHeld,lift,14)
  else if(t<time.drop[0])q=move(fromHeld,toHeld,walk,6*sin(PI*walk))
  else q=move(toHeld,end,drop,7)
  const carrying=t>=time.lift[0]&&t<time.drop[1]
  return {q,from,end,carrying,delivered:t>=time.drop[1],facing:d,walk,lift,drop}
 })
 const carrying=items.find(b=>b.carrying)
 if(carrying){
   const carrier=carrying.q[0]-carrying.facing*36
   const low=Math.max(0,carryFromOrTo(carrying,times,t))
   return {items,carrier,facing:carrying.facing,box:carrying.q,travel:carrySamples(carrier,times,t),low,threshold}
 }
 const before=items.findIndex(b=>!b.delivered)
 if(entering&&before===1){
   const w=k(t,3.13,4.58)
   return {items,carrier:mix(413,80,w),facing:-1,box:null,travel:(413-80)*w,low:0,threshold}
 }
 return {items,carrier:entering?(before===0?137:486):(before===0?518:209),facing:entering?1:-1,box:null,travel:0,low:0,threshold}
}
function carryFromOrTo(v,schedule,t){
 const a=schedule.find(e=>t>=e.lift[0]&&t<e.drop[1])
 if(!a)return 0
 if(t<a.lift[1])return (1-v.lift)*(v.from[1]>225?.68:.12)
 if(t>=a.drop[0])return v.drop*(v.end[1]>225?.75:.15)
 return 0
}
function carrySamples(carrier,schedule,t){
 const i=schedule.findIndex(e=>t>=e.walk[0]&&t<=e.walk[1])
 if(i<0)return 0
 const at=schedule[i];return Math.abs(carrier-(schedule===moveInTime?inFrom[i][0]+16:outFrom[0][0]-16))*k(t,at.walk[0]-.05,at.walk[0]+.08)
}
function exterior(p){
 const {box,line,fill,oval,grad}=p
 box(grad(0,0,W,H,'#bac9bd',paper),0,0,W,H)
 fill('#a3ab91','M0 265q67-27 125 0 119-19 246 7l241-5v65H0Z')
 box('#b6a78d',0,320,W,64);line('#9b866d',2,'M0 320H608M0 349H608M0 373H608')
 line('#a49780',1.3,'M62 320l-33 64m168-64-12 64m222-64 26 64')
 box('#728b83',29,162,174,114,9)
 pathVan(p)
 box('#a39c88',365,160,243,159)
 box(wall,374,140,234,178,6)
 fill('#b99b7a','M353 142l141-81 114 55v29H353Z')
 fill('#946d61','M339 143 492 51 613 110v17L494 68 355 153Z')
 box('#77665a',357,148,20,170,3)
 box('#bea287',370,149,13,169,2)
 box('#876e5c',369,315,239,6,2)
 box('#a18971',503,185,67,63,4);box('#b8c8bb',508,189,57,55,3)
 line('#eae0c1',2.5,'M537 190v54m-29-26h56')
 line('#ad987e',1.3,'M397 303h190m-188-4h185')
}
function pathVan(p){
 const {box,fill,line,oval}=p
 fill('#78938b','M29 196l27-36h27v115H30Z')
 fill('#c4d2c4','M37 192l23-29h17v31H37Z')
 box('#4c665c',82,161,126,110,3)
 box('#5d786e',90,173,109,86,4);line('#9db0a0',2,'M96 239H199m-104-62h99')
 fill('#81988a','M201 162l37-12v118l-38-3Z')
 line('#4f6b63',4,'M207 162h-2v106m22-87v47')
 line('#aebcaf',2.2,'M212 180l19-6m-17 39 17-7')
 box('#8c9382',89,239,118,13,1)
 line('#687b71',9,'M203 246l50 74')
 line('#a6ac99',4,'M206 251l44 68')
 for(const x of [65,178]){oval('#4c5353',x,273,19,16);oval(steel,x,273,9,8)}
}
function carton(p,x,y,index=0){
 const {box,fill,line}=p
 const top='#cfab7c'
 box('#61594f',x-27,y-25,54,54,3)
 box(index===0?card:'#b3896e',x-25,y-23,50,49,2)
 fill(top,`M${x-24} ${y-24}l9-5h46l-6 6Z`)
 box('#dcc39a',x-6,y-23,12,index===0?26:18,1.5)
 line('#9c785d',1.7,`M${x-25} ${y-23}h50m-45 39h10`)
 if(index)box('#859281',x+9,y+9,9,7,1)
}
function workerWalk(p,f){
 const {fill,line,oval,group}=p
 const {carrier:x,facing:d,box:b,travel,low}=f
 const hipY=249+low*32, shoulderY=178+low*35, headY=135+low*34
 const stance=Math.round((hipY-249)*.8)
 oval('#695c4934',x,323,49,8)
 for(const [phase,o,col] of [[.5,-7,'#77717b'],[0,10,'#5f626c']]){
  const z=shoeAt(travel,x*d+o-travel,phase,320)
  const heel=[z[0]*d,z[1]],hip=[x+o*d,hipY]
  const knee=center([mix(hip[0],heel[0],.54)+d*(6+stance),mix(hip[1],heel[1],.52)])
  line(col,18,`M${hip}L${knee}L${heel[0]} ${heel[1]-6}`)
  group(heel[0],heel[1],0,()=>fill(clay,'M-10-9q13-5 22 3l4 6h-29q-2-5 3-9z'),d,1)
 }
 group(x,hipY,0,()=>{
   fill(sweater,'M-27 2q-10-37-1-68 7-25 29-20 24 4 36 31 9 19-1 56-34 12-63 3z')
   line('#acafa0',2.4,'M-21-52q5-14 25-18')
 },d,1)
 group(x+d*7,headY,0,()=>{
   oval(skin,2,4,27,32,-.04)
   fill(hair,'M-23 8q-11-29 8-41 29-14 46 13-11 5-28-5-11 18-26 33Z')
   line('#9b6e5d',2,'M20 7l7 8-5 3m-3 4q-5 2-8-1')
   line(ink,1.4,'M17 6l5 0')
 },d,1)
 if(b){
  const handA=[b[0]-d*23,b[1]+14],handB=[b[0]+d*21,b[1]+17]
  arm(p,[x+d*12,shoulderY],handA)
  arm(p,[x+d*22,shoulderY+8],handB)
 }else{
  arm(p,[x+d*10,shoulderY],[x+d*18+sin(travel*.14)*12,shoulderY+52])
 }
}
function arm(p,start,end){
 const {line,oval}=p
 const middle=[mix(start[0],end[0],.55),mix(start[1],end[1],.56)+10]
 const cuff=[mix(middle[0],end[0],.74),mix(middle[1],end[1],.74)]
 line('#587269',16,`M${start}Q${middle} ${cuff}`);line(sweater,12,`M${start}Q${middle} ${cuff}`)
 line(skin,9,`M${cuff}L${end}`);oval(skin,...end,8.7,5.6)
}
function fadeLoop(p,t,duration){
 p.fade(1-k(t,0,.17),()=>p.box(paper,0,0,W,H))
 p.fade(k(t,duration-.32,duration-.045),()=>p.box(paper,0,0,W,H))
}
function transfer(p,t,kind){
 const f=thresholdMovePose(kind,t)
 exterior(p)
 f.items.forEach((b,i)=>{if(!b.carrying)carton(p,...b.q,i)})
 if(f.box){carton(p,...f.box,f.items.findIndex(b=>b.carrying));workerWalk(p,f)}
 else workerWalk(p,f)
 fadeLoop(p,t,kind==='move in'?8.1:4.6)
}

const booksOut=[[466,163],[528,163]],booksIn=[[331,239],[374,239]]
const bookTimes={pack:[[.91,1.63],[2.04,2.69]],unpack:[[1.21,1.85],[2.24,2.93]]}
export function cartonBooksPose(kind,t){
 const pack=kind==='pack',times=bookTimes[kind]
 const back=pack?k(t,2.84,3.28):1-k(t,.66,1.03)
 const front=pack?k(t,3.12,3.69):1-k(t,.35,.79)
 const closed=Math.min(back,front)
 let items=times.map(([a,b],i)=>{
   const from=(pack?booksOut:booksIn)[i],to=(pack?booksIn:booksOut)[i],fraction=k(t,a,b)
   return {from,to,q:move(from,to,fraction,24),carrying:t>=a&&t<b,finished:t>=b}
 })
 let hand=items.find(x=>x.carrying)?.q
 const flap=(pack?t>2.84&&t<3.71:t>.35&&t<1.03)
 if(!hand&&flap)hand=[pack?338:349,pack&&t<3.16||!pack&&t>.74?mix(201,233,back):mix(260,233,front)]
 if(!hand){
   const moving=items.findIndex(x=>!x.finished)
   if(moving>=0){
    const start=moving?items[moving-1].q:[242,236],base=moving?times[moving-1][1]:0
    hand=move(start,items[moving].q,k(t,base+.07,times[moving][0]),16)
   }else hand=move(items[1].q,[241,232],k(t,3,3.82),11)
 }
 return {items,hand,closed,flap,front,back}
}
function book(p,x,y,color){
 const {box,line}=p
 box('#4f665f',x-19,y-8,38,16,2)
 box(color,x-17,y-7,35,14,2);box('#e5d0ac',x-12,y-4,27,8,1.5)
 line('#8e7f68',1.15,`M${x-9} ${y-1}h20m-18 3h16`)
}
function tablePacking(p,t,kind){
 const {box,line,fill,mask,oval,grad}=p
 const f=cartonBooksPose(kind,t)
 box(grad(0,0,W,H,'#ddd4bb','#e9d7b8'),0,0,W,H)
 box('#b3a18c',0,330,W,54);line('#a48b73',2,'M0 331H608M0 355H608')
 box('#a29981',432,95,153,97,7);box('#c8b498',437,100,143,86,4)
 line('#9a7c66',6,'M437 170h143')
 box('#a88968',247,279,300,18,4);box('#c5a17d',245,272,304,12,3)
 line('#816950',10,'M260 296l-7 62m281-62 6 62')
 const actor=clamp(166+(f.hand[0]-244)*.59,166,295)
 const base={carrier:actor,facing:1,travel:0,low:0,box:null}
 workerWalk(p,base)
 fill('#a58365','M289 239l132 1v37l-132 2Z')
 fill('#6e6053','M298 222H410l11 20H289Z')
 line('#ac9478',2.5,'M298 222H410l11 20H289Z')
 const back=`M298 222H410L${mix(425,415,f.back)} ${mix(198,232,f.back)}H${mix(282,293,f.back)}Z`
 fill('#ccaa81',back);line('#907457',1.8,back)
 for(const [i,v] of f.items.entries()){
   const inside=kind==='pack'?v.finished:!v.carrying&&!v.finished
   if(!inside||f.closed<.94)book(p,...v.q,i?'#9f6f5e':'#6e8b7a')
 }
 const front=`M289 242H421L${mix(437,415,f.front)} ${mix(261,232,f.front)}H${mix(271,293,f.front)}Z`
 box('#bd946d',290,242,129,37,3);line('#8c6f55',2,'M290 242h129m-105 26h14')
 fill('#c3a17c',front);line('#907457',1.8,front)
 if(f.closed>.96) {box('#d8c19a',345,223,17,28,2);line('#988064',1.3,'M295 232h50m17 0h52')}
 arm(p,[actor+25,177],[f.hand[0]-14,f.hand[1]+1])
 fadeLoop(p,t,4.53)
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const moving13Motions=Object.freeze({
 'move in':{id:'move-into-home',duration:8.1,poster:2.33,draw:(p,t)=>transfer(p,t,'move in')},
 'move out':{id:'move-out-of-home',duration:4.6,poster:2.1,draw:(p,t)=>transfer(p,t,'move out')},
 pack:{id:'pack-box-and-close',duration:4.53,poster:2.44,draw:(p,t)=>tablePacking(p,t,'pack')},
 unpack:{id:'unpack-box-and-shelve',duration:4.53,poster:2.49,draw:(p,t)=>tablePacking(p,t,'unpack')},
})
