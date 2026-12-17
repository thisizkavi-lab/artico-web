import {W,H,PI,sin,cos,ease,mix,turn} from '../routine04/ink.js'

// The same paper-cut actor, table, mouth and elbow across all six observations.
const paper='#ece2ca',ink='#4a5046',shade='#855e54',skin='#c79070',skinLight='#d8a17c',hair='#53484a',shirt='#728b7b',sleeve='#879b84'
const gx=220,gy=151,lip=[72,10],shoulder=[218,258]
const f=(t,a,b)=>ease((t-a)/(b-a))
const on=(t,a,b,c,d)=>f(t,a,b)*(1-f(t,c,d))
const hold=(t,a,b,c,d)=>on(t,a,b,c,d)
const point=(p)=>p.map(v=>Math.round(v*100)/100)
const lerp=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)]
const taskTimes={bite:[1.24],nibble:[1.16,1.55,1.96]}
export const glassOutline=Object.freeze([[-39,0],[39,0],[29,104],[-28,104]].map(Object.freeze))
function area(points){
 let v=0
 for(let i=0;i<points.length;i++){const p=points[i],q=points[(i+1)%points.length];v+=p[0]*q[1]-p[1]*q[0]}
 return Math.abs(v/2)
}
function below(polygon,y) {
 const out=[]
 polygon.forEach((p,i)=>{
  const q=polygon[(i+1)%polygon.length],a=p[1]>=y,b=q[1]>=y
  if(a)out.push(p)
  if(a!==b){const k=(y-p[1])/(q[1]-p[1]);out.push([mix(p[0],q[0],k),y])}
 })
 return out
}
export function glassLiquid(center,rotation,amount){
 const glass=glassOutline.map(([x,y])=>turn(center,rotation,x,y))
 let low=Math.min(...glass.map(v=>v[1])), high=Math.max(...glass.map(v=>v[1]))
 const a=area(glass)
 for(let i=0;i<22;i++){
  const level=(low+high)/2
  if(area(below(glass,level))>a*amount)low=level
  else high=level
 }
 const y=(low+high)/2,water=below(glass,y)
 return {glass,water,y,actual:area(water)/a}
}
export function maxLoadedTilt(amount){
 let low=0,high=PI*.49
 const total=area(glassOutline)
 for(let i=0;i<13;i++){
  const a=(low+high)/2
  const polygon=glassOutline.map(([x,y])=>turn([0,0],-a,x,y))
  const held=area(below(polygon,polygon[0][1]))/total
  if(held>=amount+.002)low=a
  else high=a
 }
 return low
}
export function drawArmElbow(wrist,up=shoulder) {
 // Same upper/forearm lengths at each key pose. Choose the lower reachable elbow.
 const dx=wrist[0]-up[0],dy=wrist[1]-up[1],l=Math.hypot(dx,dy)
 const a=110,b=101,den=Math.max(l,.001)
 const h=Math.min(a,(a*a-b*b+l*l)/(2*den)),drop=Math.sqrt(Math.max(0,a*a-h*h))
 return [up[0]+(h*dx-drop*dy)/den,up[1]+(h*dy+drop*dx)/den]
}
export function tablePose(kind,t) {
 const fluid=kind==='sip'||kind==='gulp',gulp=kind==='gulp'
 const isBite=kind==='bite',nibble=kind==='nibble',chew=kind==='chew',swallow=kind==='swallow'
 let reach=0,rotation=0,amount=0,open=0,jaw=0,throat=0,food=null,count=0,offer=0
 if(fluid){
  reach=hold(t,.30,1.03,gulp?1.60:1.58,2.31)
  amount=mix(gulp?.72:.87,gulp?.38:.81,f(t,gulp?1.31:1.30,gulp?1.55:1.53))
  const intention=mix(.04,gulp?1.07:.32,hold(t,.69,gulp?1.31:1.14,gulp?1.55:1.54,2.21))
  rotation=-Math.min(intention,maxLoadedTilt(amount))
  throat=Math.sin(PI*f(t,gulp?1.39:1.46,gulp?1.68:1.61))*(gulp?1.0:.35)
  open=reach*.19
 }
 if(isBite||nibble){
  reach=hold(t,.25,1.06,isBite?1.30:2.05,isBite?2.02:2.59)
  count=taskTimes[kind].filter(x=>t>=x).length
  const fast=taskTimes[kind].reduce((a,x)=>Math.max(a,hold(t,x-.17,x-.065,x-.037,x+.046)),0)
  open=fast*(isBite?1:.42)
  jaw=fast*(isBite?.85:.38)
  food=isBite?'apple':'cracker'
 }
 if(chew||swallow){
  if(chew){offer=hold(t,.10,.60,.69,1.05);if(t<.68)food='morsel';open=hold(t,.29,.59,.62,.70)*.46}
  const engaged=chew?hold(t,.68,.87,2.03,2.40):hold(t,.10,.21,.73,.94)
  jaw=engaged*(.29+.62*((1-Math.cos(14*t))/2))
  if(swallow){
   throat=Math.sin(PI*f(t,.95,1.53))
   open=hold(t,1.65,1.83,2.17,2.39)*.63
  }
 }
 const a=fluid?-reach*(gulp?.13:.06):0
 const mouth=turn([gx,gy],a,...lip)
 const edgeY=nibble?mix(10,-1,f(t,1.24,1.47))-9*f(t,1.63,1.89):7
 const object=fluid?lerp(gulp?[389,226]:[390,240],turn(mouth,rotation,39,0),reach):
  chew?lerp([387,271],[mouth[0]+12,mouth[1]+4],offer):
  food?lerp([394,267], [mouth[0]+(isBite?43:49)+2.6*(1-open),mouth[1]+edgeY],reach):[412,275]
 const wrist=fluid?turn(object,rotation,19,72):chew?[object[0]+12,object[1]+13]:food?[object[0]+13,object[1]+(isBite?32:23)]:[403,287]
 return {fluid,gulp,kind,reach,rotation,amount,open,jaw,throat,food,count,a,mouth,object,wrist,elbow:drawArmElbow(wrist)}
}
function room(p){
 const {line,box,grad}=p
 box(grad(0,0,W,H,paper,'#e1d1b4'),0,0,W,H)
 box('#b0b39d',407,33,154,80,8)
 line('#ddd6b7',3,'M483 38v70m-70-37h142')
 box('#dbc9a7',49,47,112,11,4)
 box('#ac9374',0,335,W,49)
 box('#c2a882',0,334,W,12)
 line('#9e896c',2,'M0 345h608m-608 21h608')
}
function actor(p,f){
 const {fill,group,line,oval}=p
 const {a}=f
 fill(shirt,'M106 346q12-69 47-87 28-16 63-15 58 5 83 102Z')
 fill('#637c70','M111 343q9-46 41-72 14 27 31 72Z')
 line('#587468',3,'M111 346q12-69 43-84m72-14q57 18 74 98')
 const lift=13*f.throat, profile=`M250 184Q257 195 266 ${211-lift*.66}Q${278+f.throat*5} ${214-lift} ${276+f.throat*4} ${225-lift}Q${276+f.throat*2} ${234-lift*.61} 265 242Q252 260 237 264`
 fill(skin,`${profile}l-63-9 9-66Z`)
 line(shade,2.7,profile)
 line('#ae775e',2.4,`M255 ${227-lift*.76}q7 ${-4*f.throat} 15 0`)
 group(gx,gy,a,()=>{
  const j=f.jaw*12,h=f.open*19
  const d=`M-47-12q-4-46 30-62 45-19 73 10 12 13 14 33l17 18q1 6-10 9l-9 2q1 6 8 8-2 4-4 5 6 ${.4*h+3} 1 ${.44*h+8}l-6 6q5 13-5 ${12+j*.71}-16 ${11+j*.22}-40 ${2+j*.4}-44-12-56-48Z`
  fill(skin,d);line(shade,2.8,d)
  fill(hair,'M-47 4q-17-15-12-47 3-34 33-49 37-17 67 7 18 11 26 30-19-6-29-16-20 20-54 21-4 27-22 42Z')
  line('#77605a',2.3,'M-47-48q13-31 37-32m-18 32q20-25 44-23')
  oval(skinLight,-18,-8,15,20,-.32)
  line(shade,2.2,'M-23-10q10-10 15 1-8 2-8 11')
  line(shade,2.15,'M48-40q8-5 15-1m-14 9q6 3 13-1')
  if(h>2){
   fill('#65443f',`M59 9q10-3 17 1-4 ${h+2} -15 ${h-1}Q55 ${h+2} 59 9Z`)
   fill('#e9d5a8',`M61 10q8-3 14 0l-2 ${Math.min(h*.30,5)}-11-1Z`)
   if(h>9)fill('#e4cda6',`M63 ${h+5}l8-3-1 5q-3 3-7-2Z`)
  }else line('#704e47',2.35,`M59 12q8 ${2+f.jaw*3} 15-2`)
  oval('#c38472',40,2+j*.3,13+j*.5,7+j*.33,.2)
  line('#a6735f',2,`M32 ${23+j*.31}q5 5 13 6`)
 })
}
function withArm(p,f){
 const {line,group,fill,oval}=p, e=point(f.elbow), w=point(f.wrist)
 const s=shoulder, cuff=point(lerp(e,w,.16))
 line('#61786a',48,`M${s}Q${point(lerp(s,e,.68))} ${e}L${cuff}`)
 line(sleeve,42,`M${s}Q${point(lerp(s,e,.68))} ${e}L${cuff}`)
 line(shade,24,`M${cuff}Q${point(lerp(e,w,.55))} ${w}`)
 line(skin,20,`M${cuff}Q${point(lerp(e,w,.55))} ${w}`)
 group(...w,f.fluid?f.rotation*.62:-.12,()=>{
  fill(skin,'M-15-11q14-14 32-14 7 1 7 8l-4 4q15-3 15 4-1 6-11 8 12-1 13 5-2 6-13 7-5 6-16 8-14 3-22-7Z')
  line(shade,2.2,'M4-15q9-3 16 1m-15 9 17-3m-10 11 13-2')
  oval(skinLight,-2,-14,6,3,.4)
 })
}
function apple(p,f){
 const {group,fill,line,oval}=p
 group(...f.object,-.10,()=>{
  const withBite=f.count>0
  const core=withBite?'M-13-34q-28 0-30 18 0 13 17 16-1 10-13 11 3 15 14 22 13 7 23 2 17 6 34-9 15-16 13-36-3-22-27-31-17-6-32 7Z':
   'M-13-34q-29-7-33 15-8 25 7 46 14 17 36 9 18 6 35-9 15-16 13-36-3-22-27-31-17-6-32 6Z'
  fill('#ab6857',core);line('#724e47',2.6,core)
  if(withBite){fill('#eed5a0','M-41-19q-6 12 15 19 2 8-13 11 5-11-2-30Z');line('#b68c62',1.65,'M-42-19q-3 12 16 19 1 7-12 10')}
  line('#79634c',4,'M-4-34q8-10 6-21')
  fill('#7a9574','M1-49q14-11 27-2-12 10-27 2Z')
  oval('#d39b79',-17,-20,9,4,.3)
 })
}
function cracker(p,f){
 const {fill,line,group,oval}=p
 group(...f.object,.04,()=>{
  const n=f.count
  const edge=`V13${n>=3?'Q-43 10-50 7':'V7'}V5${n>=2?'Q-39 1-50-3':'V-3'}V-6${n>=1?'Q-38-10-50-15':'V-15'}V-20`
  const d=`M-50-20H45Q53-19 53-13V13q0 7-8 7H-50${edge}Z`
  fill('#be9b62',d);line('#7f7055',2.2,d)
  for(const [x,y] of [[-26,-8],[-13,5],[-4,-9],[12,8],[24,-8],[40,6]])oval('#967d53',x,y,1.8,1.55)
 })
 for(let i=0;i<Math.min(f.count,3);i++){
  const x=f.object[0]-48-i*4,y=f.object[1]+22+i*4
  oval('#b49260',x,y,2.8-i*.4,1.8,.3)
 }
}
function glass(p,f) {
 const {fill,line,oval}=p,{glass,water,y}=glassLiquid(f.object,f.rotation,f.amount)
 const path=(pts)=>'M'+pts.map(point).join('L')+'Z'
 fill('#dde3c5',path(glass));line('#789084',3.3,path(glass))
 fill('#92b2a7',path(water))
 const at=water.filter(v=>Math.abs(v[1]-y)<.01).sort((a,b)=>a[0]-b[0])
 if(at.length>1)line('#c0d3b9',3,`M${point(at[0])}L${point(at.at(-1))}`)
 const [e,g]=[glass[0],glass[1]]
 line('#6d897e',2.4,`M${point(e)}L${point(g)}`)
 const h=turn(f.object,f.rotation,-12,75)
 if(f.amount<.8)oval('#b8cbbc',...h,4,2,-.2)
}
function paint(p,t,kind){
 room(p)
 const f=tablePose(kind,t)
 actor(p,f)
 // Arms lie behind the near edge; the same wrist follows the accepted contact point.
 withArm(p,f)
 if(f.fluid){glass(p,f);p.oval(skinLight,...turn(f.object,f.rotation,23,79),10,7,f.rotation)}
 if(f.food==='apple')apple(p,f)
 if(f.food==='cracker')cracker(p,f)
 if(f.food==='morsel'){p.oval('#bf9a66',...f.object,11,7,-.22);p.oval('#e0b882',f.object[0]-3,f.object[1]-2,4,2,-.22)}
 if(!f.fluid&&!f.food){
   p.oval('#ccbaa0',449,330,52,10)
   p.oval('#ede4c9',448,324,48,9)
   p.line('#536b60',1.6,'M407 322q42 8 82 1')
 }
}
function scene(kind,duration,poster){
 return {id:`table32-${kind}`,duration,poster,draw:(p,t)=>{
  paint(p,t,kind)
  p.fade((1-f(t,0,.16)+f(t,duration-.33,duration-.08))*.92,()=>p.box(paper,0,0,W,H))
 }}
}
export const table32Motion={
 bite:scene('bite',3.62,1.64),chew:scene('chew',3.58,1.57),
 gulp:scene('gulp',3.64,1.42),nibble:scene('nibble',3.93,2.22),
 sip:scene('sip',3.55,1.36),swallow:scene('swallow',3.57,1.21),
}
