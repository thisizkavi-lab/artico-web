import {W,H,PI,TAU,sin,cos,ease,clip01,mix,mod,turn} from '../routine04/ink.js'
import {floor59 as floor,joint59,run59Pose} from './actions59Geometry.js'
import {rig59,studio59} from './actions59Motion.js'
const ink='#465952',moss='#7c9c8a',deep='#5c7a71',blue='#7b99a2',rose='#a87568',
 paper='#e7e2cc',wood='#b9a283',light='#d0a68a',skin='#bc9074'
const motion=(t,r=.68)=>.5-.5*cos(TAU*t*r)
const arc=u=>sin(PI*clip01(u))
const line=(p,c,w,...points)=>p.line(c,w,points.map((a,i)=>(i?'L':'M')+a.join(' ')).join(''))
function word(p,s,x=304,y=366,size=22,weight=635){
 const c=p.c;c.font=weight+' '+size+'px system-ui,sans-serif';c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';c.fillText(s,x,y)
}
function caption(p,s){p.box(paper,0,342,W,42);word(p,s)}
function studio(p,mode='gym'){
 studio59(p,mode)
 if(mode==='gym')p.box('#a9b9a4',84,314,440,7,3)
}
export function jog71(t){
 const slow=.74*Math.max(0,t-.16),base=run59Pose(slow)
 const a=.28+slow*88,y=base.hip[1],cx=83+a,by=188+(y-188)*.69
 const ratio=.78
 return {...base,hip:[cx,by],lean:.18,feet:base.feet.map(([x,fy])=>[cx+(x-base.hip[0])*ratio,floor-(floor-fy)*.71]),hands:base.hands.map(([x,hy])=>[cx+(x-base.hip[0])*.76,by+(hy-y)*.86])}
}
export function skip71(t){
 const q=Math.max(0,t-.14)*1.23,n=Math.floor(q),u=mod(q,1),x0=122+n*51,move=51*ease(u),phase=u<.46?'step':'hop'
 const bob=phase==='hop'?27*arc((u-.46)/.54):0
 const planted=[x0,floor-bob],next=[x0-25+82*ease(u),floor-15-27*arc(u)]
 const hips=[x0-5+move*.78,186-bob-u*3]
 const s=(n%2?1:-1)*sin(PI*u)
 return {lean:.07,hip:hips,phase,support:n%2,feet:n%2?[next,planted]:[planted,next],
  hands:[[hips[0]-34+37*s,hips[1]-37],[hips[0]+34-30*s,hips[1]-40]]}
}
const ropeBases=Object.freeze([.45,1.63,2.81])
export {ropeBases as fitness71RopeStarts}
export function rope71(t){
 const k=ropeBases.find(s=>t>=s&&t<s+1),u=k===undefined?0:clip01((t-k))
 const leap=35*arc((u-.22)/.61),x=304
 const hip=[x,183-leap],hands=[[x-65,151-leap*.63],[x+65,152-leap*.63]]
 const ropeY=hIpHeight(u,hands[0][1])
 return {hip,lean:0,feet:[[x-15,floor-leap],[x+15,floor-leap]],hands,ropeY,under:k!==undefined&&u>=.46&&u<=.57,leap}
}
function hIpHeight(u,y){return y-103*cos(TAU*u)+84*sin(PI*u)**2}
function jumpingRope(p,t){
 const pose=rope71(t);studio(p)
 const [a,b]=pose.hands
 const curve=`M${a.join(' ')}Q304 ${2*pose.ropeY-(a[1]+b[1])/2} ${b.join(' ')}`
 if(!pose.under)p.line(rose,3.8,curve)
 rig59(p,pose,{tone:blue})
 if(pose.under)p.line(rose,3.8,curve)
 for(const [i,h] of pose.hands.entries()){
  p.group(...h,i===0?-.35:.35,()=>p.box(ink,-6,-3,13,6,2))
 }
 caption(p,pose.under?'The cord passes under both feet':'Two feet leave the ground together')
}
export function push71(t){
 const b=motion(t,.68),toe=[142,317],palm=[456,316]
 const shoulder=[439,mix(202,265,b)],hip=[308,mix(toe[1]-11,shoulder[1],.56)]
 const elbow=joint59(shoulder,[451,311],56,57,1)
 return {b,toe,palm,shoulder,hip,elbow,head:[shoulder[0]+28,shoulder[1]-5]}
}
export function sit71(t){
 const up=motion(t,.62),hip=[317,295],theta=-PI/2+up*1.24
 return {up,hip,theta,shoulder:turn(hip,theta,0,-111),head:turn(hip,theta,0,-155),feet:[[445,317],[466,317]],knees:[[380,241],[402,246]]}
}
export function squat71(t){
 const down=motion(t,.61),hip=[mix(331,275,down),mix(178,227,down)],y=hip[1]
 return {lean:.11+.28*down,down,hip,feet:[[321,floor],[348,floor]],hands:[[367,y-76],[389,y-81]]}
}
function face(p,x,y,a=0){
 p.group(x,y,a,()=>{
  p.oval(light,0,0,22,24);p.fill(ink,'M-20 1q-7-29 15-31 24-4 29 22l-9 2q-9-5-12-11-10 8-21 11Z')
  p.line(ink,1.8,'M5 1h4m-1 13 5-2')
 })
}
function push(p,t){
 const s=push71(t);studio(p)
 line(p,deep,23,[s.toe[0]+5,s.toe[1]-14],s.hip)
 line(p,ink,8,[136,315],[153,315])
 line(p,blue,38,s.hip,s.shoulder)
 line(p,skin,14,[s.shoulder[0]-5,s.shoulder[1]+6],s.elbow,[s.palm[0]-5,s.palm[1]-5])
 line(p,light,8,[s.palm[0]-7,s.palm[1]-3],[s.palm[0]+10,s.palm[1]-3])
 line(p,light,18,s.shoulder,[s.head[0]-8,s.head[1]])
 face(p,...s.head,.12)
 caption(p,'Palms and toes stay fixed as the elbows bend')
}
function situp(p,t){
 const s=sit71(t);studio(p)
 for(const [i,ft] of s.feet.entries()){
  const knee=s.knees[i]
  line(p,i?deep:moss,19,[s.hip[0]+i*6,s.hip[1]+i*7],knee,[ft[0],ft[1]-10])
  line(p,ink,8,[ft[0]-8,ft[1]-3],[ft[0]+13,ft[1]-3])
 }
 line(p,blue,35,s.hip,s.shoulder)
 line(p,light,17,s.shoulder,[s.head[0]+10,s.head[1]])
 face(p,...s.head,s.theta*.78)
 const sh=s.shoulder
 const elbow=[sh[0]+38*cos(s.theta*.55),sh[1]+24]
 line(p,skin,12,sh,elbow,mixPoint71(sh,s.hip,.39))
 caption(p,'Feet stay still as the torso rises from the mat')
}
const mixPoint71=(a,b,x)=>[mix(a[0],b[0],x),mix(a[1],b[1],x)]
export function breath71(t){
 const long=t>=1.97,phase=long?clip01((t-1.97)/3.34):mod(t,.98)/.98
 const expand=arc(phase)**1.12*(long?1:.30)
 return {expand,long,phase,inward:phase<.5,ribL:246-15*expand,ribR:359+15*expand}
}
function breathing(p,t){
 const s=breath71(t);p.box(p.grad(0,0,W,H,'#e8e9d8','#d7e0ca'),0,0,W,H);p.box('#e2e3cf',54,31,500,245,11)
 p.fill(blue,`M${s.ribL-21} 268l8-75q9-27 43-39h46q37 12 45 39l9 75Z`)
 p.line('#a8b9a5',2,`M${s.ribL-10} 212q52 16 ${s.ribR+10} 0`)
 p.oval(light,305,111,42,49);p.fill(ink,'M265 115q-11-41 19-52 47-11 64 22l-2 23-16-24q-26 16-55 12Z')
 p.line(ink,2.1,'M290 112h5m19 0h5m-15 18 6-2')
 p.fill(skin,'M286 143h37v20q-17 15-35 0Z')
 const drawRib=(x,flip)=>p.group(x,218,0,()=>{
  p.fill('#c3cfb7','M0 17q-20 12-31 2-4-20 20-38 14-4 14 11Z')
  p.line(deep,1.55,'M-27 10q14-18 27-17')
 },flip,1)
 drawRib(293-12*s.expand,1);drawRib(317+12*s.expand,-1)
 if(s.long)p.line(rose,2.25,`M${s.ribL-45} 216h30m${s.ribR-s.ribL+31} 0h30`)
 p.line('#bac6ad',1.6,'M81 303h445')
 p.line(rose,2.8,`M81 303q33-21 63 0 31-21 64 0 ${s.long?`Q${208+145*s.phase} ${303-56*s.expand} ${208+296*s.phase} 303`:''}`)
 caption(p,s.long?(s.inward?'Chest expands slowly and more fully':'The larger breath is released slowly'):'Compare with normal, smaller breaths')
}
export const fitness71Motion=Object.freeze({
 jog:{id:'fitness71-jog',duration:4.82,poster:1.40,draw:(p,t)=>{studio(p,'out');rig59(p,jog71(t),{tone:blue});caption(p,'An easy pace with short springy steps')}},
 'jump rope':{id:'fitness71-rope',duration:4.55,poster:2.14,draw:jumpingRope},
 'push-up / press-up (often UK)':{id:'fitness71-push',duration:4.56,poster:2.22,draw:push},
 'sit-up':{id:'fitness71-sit',duration:4.28,poster:2.37,draw:situp},
 skip:{id:'fitness71-skip',duration:4.56,poster:2.42,draw:(p,t)=>{studio(p,'out');const s=skip71(t);rig59(p,s,{tone:moss});caption(p,(s.support?'Right foot: ':'Left foot: ')+(s.phase==='step'?'step':'hop'))}},
 squat:{id:'fitness71-squat',duration:4.37,poster:2.32,draw:(p,t)=>{studio(p);rig59(p,squat71(t),{tone:blue,kneeBend:-1});caption(p,'Hips lower and rise over the same planted feet')}},
 'deep breathing':{id:'fitness71-breath',duration:5.66,poster:3.43,draw:breathing},
})
