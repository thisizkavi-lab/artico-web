import {W,H,PI,sin,cos,mix,ease,clip01,mod} from '../routine04/ink.js'

const ink='#485b50',sky='#e7e8cf',sage='#a0af91',deep='#6b887e',grass='#bdc4a2',yellow='#d6bb85',sand='#caad85',rust='#a9745a',hide='#ad826a',warm='#bba68a'
const floor=318
const step=(t,a,b)=>ease((t-a)/(b-a))
const blend=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
function blendTrack(points,t){
 const after=points.findIndex(p=>p[0]>=t)
 if(after===0)return points[0].slice(1)
 if(after===-1)return points.at(-1).slice(1)
 const [a,...x]=points[after-1],[b,...y]=points[after]
 return blend(x,y,ease((t-a)/(b-a)))
}
const legDef=Object.freeze([
 {id:'far hind',anchor:-79,on:.01,off:.16,front:false,far:true},
 {id:'near hind',anchor:-92,on:.14,off:.30,front:false,far:false},
 {id:'far fore',anchor:71,on:.29,off:.46,front:true,far:true},
 {id:'near fore',anchor:86,on:.45,off:.63,front:true,far:false},
])
const stride=188,period=.91
export function gallop54Pose(t){
 const travel=Math.max(0,t),phase=mod(travel/period,1),world=travel/period*stride
 const x=302,y=218-11*step(phase,.57,.81)*(1-step(phase,.83,1)) + 3*sin(phase*PI*4)
 const legs=legDef.map(leg=>{
  const worldPhase=mod(phase-leg.on,1),stance=leg.off-leg.on,isGrounded=worldPhase<stance
  const dx=34-stance*stride;let toe
  if(isGrounded)toe=[x+leg.anchor+34-worldPhase*stride,floor]
  else{
   const p=(worldPhase-stance)/(1-stance)
   const route=[[0,dx,floor],[.24,leg.front?-44:-48,268],[.49,leg.front?-26:14,245],[.73,leg.front?55:53,270],[1,34,floor]]
   const [footX,footY]=blendTrack(route,p);toe=[x+leg.anchor+footX+0,y+footY-218]
   const gap=Math.min(1,p*10,(1-p)*10);toe[1]=Math.min(floor,mix(floor,toe[1],gap))
  }
  return {...leg,hoof:toe,grounded:isGrounded,root:[x+leg.anchor,y+(leg.front?1:5)],worldHoof:[toe[0]-x+world,toe[1]]}
 })
 return {x,y,phase,world,legs,air:legs.every(l=>!l.grounded)}
}
const jumps=[{start:.82,end:1.52},{start:2.22,end:2.92}]
export function hop54Pose(t){
 let dx=0,raise=0,compression=0,launches=0
 for(const j of jumps){
  const u=clip01((t-j.start)/(j.end-j.start)),live=t>=j.start&&t<j.end
  dx+=98*u
  if(live)raise=59*sin(u*PI)
  if(t>=j.end)launches++
  compression+=5*step(t,j.start-.23,j.start-.015)*(1-step(t,j.start,j.start+.12))
 }
 const x=175+dx,grounded=raise<.01,y=229-raise+compression
 const sole=[x+13,floor-raise],tucked=[x-4,268-raise+compression]
 return {x,y,raise,compression,grounded,sole,tucked,launches}
}
export function molt54Pose(t){
 const time=[0,1.05,2.02,3.14,4.49],drop=step(t,time[1],time[2])
 const growth=step(t,time[2],time[4]),seconds=Math.max(0,t-time[1])
 return {oldPresent:t<time[1], falling:t>=time[1]&&drop<1,progress:drop,growth,
         old:[270-40*drop+6*sin(seconds*10)*drop*(1-drop),233+83*drop*drop],
         name:t<time[1]?'Older, worn feathers':growth<.16?'Worn feathers come away':growth<.82?'New feathers grow in over time':'Fresh feathers replace the old ones'}
}
export function scratch54Pose(t){
 const lift=step(t,.45,1.16),down=step(t,3.88,4.55),contact=t>=1.16&&t<3.88
 const q=contact?sin((t-1.16)*18.3):0,ear=[348,174]
 const toe=blend([277,310],[ear[0]-2,ear[1]+8],lift*(1-down))
 toe[0]+=q*2.8;toe[1]+=q*9
 return {x:260,y:228,ear,toe,contact,settled:t>=4.55,root:[260,248],front:[352,floor],far:[384,floor],flex:q}
}
export function sniff54Pose(t){
 const lower=step(t,.45,1.46)*(1-step(t,4.15,4.72)),walk=step(t,.32,1.43)+step(t,2.58,3.31)
 const x=202+54*walk,y=216
 let inhale=0
 for(const n of [1.42,2.03,2.73,3.4,3.91]){
  const q=step(t,n,n+.11)*(1-step(t,n+.12,n+.28))
  inhale=Math.max(inhale,q)
 }
 const nose=[x+146+16*lower,y-17+73*lower-3*inhale],tail=[x-67,y+5]
 return {x,y,lower,inhale,nose,tail,walk,close:nose[1]>260,
         pawL:[x+30,floor],pawR:[x+75,floor]}
}
function penText(p,label){
 const c=p.c;c.font='650 25px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(label,304,365)
}
function grounds(p,world=0){
 p.box(p.grad(0,0,W,H,sky,'#cfdbc2'),0,0,W,H)
 p.oval('#f0e2b2',103,81,39)
 for(let n=-1;n<=3;n++){
  const x=n*251-mod(world*.4,251)
  p.fill('#b6c5a7',`M${x} 261q75-61 128-23 75-35 123 16v74H${x}Z`)
 }
 p.box(grass,0,303,W,81)
 p.line('#85987b',2.7,'M0 318h608')
 for(let i=0;i<18;i++){const x=i*41-mod(world,41);p.line('#96a684',1.3,`M${x} 326h10`)}
}
function caption(p,t){p.box('#ddd0ad',0,346,W,38);penText(p,t)}
function elbow(a,b,l1,l2,d){
 const x=b[0]-a[0],y=b[1]-a[1],dist=Math.max(.001,Math.hypot(x,y)),nx=x/dist,ny=y/dist
 const adj=Math.max(-l1,Math.min(l1,(dist*dist+l1*l1-l2*l2)/(2*dist))),out=Math.sqrt(Math.max(0,l1*l1-adj*adj))*d
 return [a[0]+adj*nx-out*ny,a[1]+adj*ny+out*nx]
}
function doubleLeg(p,a,b,c,reverse=1,w=17){
 const [x,y]=a,[u,v]=b,k=elbow(a,b,63,63,reverse)
 p.line(c,w,`M${x} ${y}L${k[0]} ${k[1]}`)
 p.line(c,w*.58,`M${k[0]} ${k[1]}L${u} ${v-2}`)
}
function hoof(p,l){
 doubleLeg(p,l.root,l.hoof,l.far?'#877868':hide,l.front?-1:1,l.far?19:22)
 p.box('#635a50',l.hoof[0]-7,l.hoof[1]-7,18,7,3)
 if(l.grounded)p.oval('#9f98809a',l.hoof[0]-3,floor+2,13,2.5)
}
function horse(p,s){
 const {x,y,phase}=s
 for(const l of s.legs.filter(l=>l.far))hoof(p,l)
 p.group(x,y,0,()=>{
  const elevation=2*sin(phase*PI*2)
  p.fill('#746052',`M-95-12q-52-${3+Math.abs(elevation)}-67-29-16-12-29 0 22 25 65 41l24 4Z`)
  p.fill(hide,'M-116-6q5-46 47-54 47 11 95 6 53-16 75 12 17 30-12 43-63 13-126 11-63 5-79-18Z')
  p.fill(hide,'M62-48q25-27 42-46 13-13 27-19l16 12-14 24-16 36-9 27Z')
  p.fill('#766456','M65-48q20-26 29-47 13-21 40-24l11 14-15 4q-29 25-38 56Z')
  p.group(141,-99,elevation*.045,()=>{
   p.fill(hide,'M-17 0q-8-24 13-25l24 5 29 16q12 9 1 19l-29 3-16-10Z')
   p.fill(hide,'M-9-17l4-23 10 16m-2 2 16-21 2 23Z')
   p.fill('#92715f','M38 0q13-3 19 5 2 5-6 12l-16 1-8-5Z')
   p.oval(ink,13,-12,3.4,2.5);p.line('#63594f',1.6,'M33 11q11 1 16-4')
  })
  p.line('#c19e7d',2.5,'M-70-51q39 9 77 5')
 })
 for(const l of s.legs.filter(l=>!l.far))hoof(p,l)
}
function gallop(p,t){
 const s=gallop54Pose(t)
 grounds(p,s.world)
 p.oval('#75866b56',s.x,floor+2,s.air?108:125,s.air?6:8)
 horse(p,s)
 caption(p,s.air?'All four hooves briefly in the air':'Uneven hoofbeats, then a brief flight')
}
function bird(p,x,y,angles={rear:0,pitch:0,small:false}){
 p.group(x,y,angles.pitch??0,()=>{
  p.fill('#708c86','M-41 8-86-4q-16 5-26 20l62 14 22-9Z')
  p.oval('#a2b497',-2,2,64,42,-.11)
  p.oval('#d1c8a1',23,12,41,27,.08)
  p.oval('#879f91',44,-32,33,30)
  p.fill('#728f87','M17-43q4-26 39-18 22 5 21 22l-26-5-23 11Z')
  p.fill(yellow,'M69-25l23 9-24 10Z');p.oval(ink,56,-31,4,3.6);p.oval('#efe4c3',57,-32,1.2)
  if(!angles.wingless)p.group(-21,-6,angles.rear??0,()=>{
   p.fill('#819f90','M-39 0q12-33 51-21 25 18 11 37-41 24-62-16Z')
   p.line('#648579',2.2,'M-30 4q29-20 55-12m-52 20q32-17 54-11')
  })
 },angles.small?.78:1)
}
function claws(p,x,y,c='#806f57',scale=1){
 p.group(x,y,0,()=>{
  p.line(c,2.9,'M-2 0 5-1 14 2m-10-1 9 6m-9-5-7 4')
 },scale)
}
function hop(p,t){
 const s=hop54Pose(t)
 grounds(p)
 for(const x of [188,286,384])p.oval('#aebd92',x,322,19,3)
 p.oval('#76897145',s.x,floor+1,s.grounded?45:31,6)
 p.line('#987a5c',5,`M${s.x-9} ${s.y+25}q-6 10 -8 19l${s.tucked[0]-s.x+17} ${s.tucked[1]-s.y-44}`)
 claws(p,...s.tucked,'#987a5c',.69)
 p.line('#9b805e',5.8,`M${s.x+7} ${s.y+29}Q${s.x+1} ${s.y+59} ${s.sole[0]} ${s.sole[1]}`)
 claws(p,...s.sole,'#796a52',.92)
 bird(p,s.x,s.y,{small:true,pitch:s.raise*.0019,rear:-s.raise*.004})
 caption(p,s.raise>8?'Springs from one foot':s.launches===1?'Land, then spring again':s.launches>=2?'Two small springs':'One foot lifts')
}
function feather(p,x,y,a,scale,fresh){
 p.group(x,y,a,()=>{
  p.fill(fresh?'#729791':'#a7aa88',fresh?'M0 0Q-18-16-10-49-7-67 0-70 12-59 13-36 16-14 0 0Z':'M0 0Q-18-16-10-49l3-12 6 7 4-10 3 7 5-4q6 26 3 41Q13-7 0 0Z')
  p.line(fresh?'#557c72':'#8a896b',1.7,'M0 4Q-1-31 1-64m0 54-8-10m8 1 8-12m-9 4-8-13m7 4 8-10')
 },scale)
}
function molt(p,t){
 const s=molt54Pose(t)
 grounds(p)
 p.box('#ab9274',107,284,408,8,4)
 p.line('#817457',2.3,'M112 288h402m-353 1-27 21m342-21 23 21')
 for(const x of [285,312]){
  p.line('#9a825e',4.6,`M${x} 245q-5 19 2 39`);claws(p,x+2,280,'#9a825e',.7)
 }
 bird(p,304,221,{pitch:-.01*sin(t*2.4),wingless:true})
 p.oval('#9cad98',263,221,44,26,-.25)
 const slots=[[253,223,-1.54,.8],[270,233,-1.38,.77],[295,240,-1.23,.73],[314,236,-1.05,.65]]
 for(const [j,v] of slots.entries()){
  const [x,y,a,z]=v
  if(j===1){
   if(s.oldPresent)feather(p,x,y,a,.71,false)
   if(s.growth>.05)feather(p,x,y,a,.18+.59*s.growth,true)
  }else if(j===2){
   feather(p,x,y,a,z*(.87+s.growth*.13),s.growth>.58)
  }else feather(p,x,y,a,z,j===3)
 }
 if(s.falling)feather(p,s.old[0],s.old[1],-1.38+2.76*s.progress,.71,false)
 if(s.progress>=1)feather(p,230,316,1.38,.71,false)
 p.line('#8d9c81',1.6,'M278 232q100-11 151-102')
 p.oval('#e3e3c8',478,99,54,53)
 p.line('#93a389',2.2,'M424 100q8-53 54-55 50 3 54 55-4 53-54 53-47-2-54-53Z')
 p.line('#a89a77',2.1,'M451 128h53')
 if(s.oldPresent)feather(p,481,127,-.2,.94,false)
 if(s.growth>.04)feather(p,481,127,-.2,.24+.78*s.growth,true)

 p.box('#e4e1c3',24,25,157,35,6)
 const c=p.c;c.font='650 18px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(t<1.05?'Earlier':t<2.75?'During replacement':'Later',102,42)
 caption(p,s.name)
}
function dogBody(p,x,y,pose){
 p.group(x,y,0,()=>{
  const t=pose==='sit'
  p.fill('#9e755f',t?'M-24 67q-7-45 24-72 40-20 82-4 26 21 23 47-24 26-54 37Z':'M-63 6q-9-26 21-37 35-11 91-6 31-2 49 18 14 27-15 43-27 7-104 6Z')
  p.fill('#b48669',t?'M-19 68q8-29 45-44 39-8 63 14-14 41-62 43Z':'M-54 13q25 10 91 2 31-2 47-10-4 22-21 24-68 11-111-4Z')
 })
}
function dogHead(p,x,y,angle=0,notice=0){
 p.group(x,y,angle,()=>{
  p.fill(hide,'M-36 3q-12-28 9-43 33-18 55 8l17 12 15 2q11 5 1 17l-32 6-16 13-28-1Z')
  p.fill('#805f51',`M-31-33q-16-15-23 4-4 16 6 35 4 7 13 5 17-7 9-27L${-31+notice}-33Z`)
  p.oval('#63564d',57,-12,7,5)
  p.oval(ink,17,-22,3.7,2.8)
  p.line('#7b5d4c',1.8,'M33 1q11-1 23-6')
 })
}
function scratch(p,t){
 const s=scratch54Pose(t)
 grounds(p)
 p.oval('#7b8c6e50',326,321,115,8)
 p.line(hide,13,'M245 285q-45 11-64 0-10-11 1-24')
 doubleLeg(p,[351,230],s.far,'#96715b',-1,18)
 p.box('#8b6b57',s.far[0]-7,s.far[1]-9,21,9,5)
 dogBody(p,s.x,s.y,'sit')
 doubleLeg(p,[341,225],s.front,hide,-1,20)
 p.box(hide,s.front[0]-7,s.front[1]-9,24,9,5)
 p.fill(hide,'M321 226q13-20 39-48l21 15-2 18q-18 38-47 39Z')
 dogHead(p,390,188,.09,s.flex*1.2)
 doubleLeg(p,s.root,s.toe,'#b48b70',1,21)
 p.oval('#b48b70',s.toe[0],s.toe[1]-4,11,8,-.18)
 if(s.contact){
  p.line('#f2e4bd',2.1,`M${s.ear[0]-7} ${s.ear[1]-7}l-6-7m3 11-11-2m9 9-9 4`)
 }
 caption(p,s.contact?'Quick strokes behind the same ear':s.settled?'The paw returns to the ground':'A hind paw lifts to the itchy spot')
}
function sniff(p,t){
 const s=sniff54Pose(t)
 grounds(p)
 p.oval('#7b8c6e50',s.x+51,320,135,9)
 p.line(hide,11,`M${s.tail[0]} ${s.tail[1]}q-32-5-47-19`)
 const move=sin((t-.3)*15)*(Math.abs(sniff54Pose(Math.max(0,t-.045)).walk-s.walk)>.002?1:0)
 for(const [dx,shade] of [[-52,'#96715b'],[-27,hide],[34,'#96715b'],[58,hide]]){
  const paw=[s.x+dx+move*(dx%2?11:-9),floor]
  doubleLeg(p,[s.x+dx,s.y+17],paw,shade,dx<0?1:-1,16)
  p.box(shade,paw[0]-8,floor-9,24,9,5)
 }
 dogBody(p,s.x,s.y,'stand')
 const a=.09+.17*s.lower,headX=s.nose[0]-57*cos(a)-12*sin(a),headY=s.nose[1]-57*sin(a)+12*cos(a)
 p.line(hide,36,`M${s.x+64} ${s.y-15}L${headX-8} ${headY-2}`)
 dogHead(p,headX,headY,a)
 for(let i=0;i<11;i++)p.oval('#85957a',292+i*24,300+3*sin(i*1.5),3.8,1.5)
 if(s.inhale>.05&&s.close)p.fade(s.inhale,()=>{
  const [x,y]=s.nose
  for(let i=0;i<3;i++)p.line('#eae0b8',2.35,`M${x+18+i*9} ${y+20+i*2}q-5-9-13-10`)
 })
 caption(p,s.close?'Several short breaths close to a scent':'The nose searches along the scent trail')
}
export const animals54Motion=Object.freeze({
 gallop:{id:'animals54-gallop',duration:4.83,poster:2.52,draw:gallop},
 hop:{id:'animals54-hop',duration:4.23,poster:2.62,draw:hop},
 molt:{id:'animals54-molt',duration:5.14,poster:3.75,draw:molt},
 scratch:{id:'animals54-scratch',duration:5.06,poster:2.89,draw:scratch},
 sniff:{id:'animals54-sniff',duration:5.28,poster:3.5,draw:sniff},
})
