import {W,H,PI,ease,sin,mix} from '../routine04/ink.js'
const ink='#465950',road='#a5a899',paper='#efe8d1',cement='#c5b091',front='#778f89',tune='#bb9e74',rust='#ac725b',cream='#f5ebd4',sage='#9eb09a',teal='#729396'
const span=(t,a,b)=>ease((t-a)/(b-a))
const clamp=t=>Math.max(0,Math.min(1,t))
export const beats45=Object.freeze([.55,1.35,2.15,2.95,3.75])
export function speed45Pose(kind,t){
 const u=clamp((t-beats45[0])/(beats45.at(-1)-beats45[0]))
 const accelerating=kind==='speed up', dist=accelerating?u*u:1-(1-u)*(1-u)
 return {u,x:76+434*dist,accelerating,count:beats45.filter(a=>a<=t).length}
}
export function overtake45Pose(t){
 const s=Math.min(4.47,t), progress=span(s,.13,.76)
 const slower={x:196+s*43,y:226},passing={x:55+s*104,y:226-70*progress}
 return {slower,passing,ahead:passing.x>slower.x+70}
}
function footAt45(t,point,moves){
 let at=point
 for(const [a,b,x,y] of moves){
  if(t<a)return at
  if(t<b){
   const v=(t-a)/(b-a),u=ease(v)
   return [mix(at[0],x,u),mix(at[1],y,u)-17*sin(PI*v)**2]
  }
  at=[x,y]
 }
 return at
}
export function passenger45Pose(kind,t){
 const pick=kind==='pick someone up',arrived=t>=1.23,leave=t>=3.53
 const exchange=span(t,1.53,2.93),door=span(t,1.20,1.80)*(1-span(t,2.93,3.47))
 const station=172,carX=mix(-136,station,span(t,.05,1.23))+327*span(t,3.53,5.2)
 const standing=pick?1-exchange:exchange
 const curbX=222,seatX=station+148
 const x=mix(seatX,curbX,standing), hip=[x,270+6*sin(PI*standing)]
 const u=clamp((t-1.53)/1.4);
 const feet=pick?[
  footAt45(u,[208,323],[[.05,.29,249,323],[.48,.70,280,309],[.85,1,323,302]]),
  footAt45(u,[236,323],[[.28,.53,272,323],[.68,.88,307,302]]),
 ]:[
  footAt45(u,[321,302],[[.04,.30,281,310],[.47,.72,243,323],[.80,1,208,323]]),
  footAt45(u,[337,302],[[.24,.52,263,323],[.67,.92,236,323]]),
 ];
 const onBoard=pick?t>=2.93:t<1.53
 return {pick,arrived,leave,carX,exchange,door,standing,x,hip,feet,onBoard,driveHeads:onBoard?2:1,curbX,seatX}
}
export function breakdown45Pose(t){
 const cruise=clamp((t-.30)/1.22),coast=clamp((t-1.52)/1.34)
 const x=83+164*cruise+145*(1-(1-coast)*(1-coast))
 return {x,faltering:t>=1.42&&t<2.86,stopped:coast>=1,warn:t>=1.43}
}
function label(p,str,x,y,size=26,col=ink,weight=690){
 const c=p.c;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y)
}
function backdrop(p,side=false){
 p.box(p.grad(0,0,W,H,'#eee7d1','#e5e4cc'),0,0,W,H)
 p.box('#b8c5ad',0,106,W,140)
 p.box('#b7b9a3',0,260,W,124)
 if(side){
  p.box(cement,0,316,W,31)
  p.line('#a48e72',3,'M0 325h608m-608 17h608')
 }else{
  p.box(road,0,214,W,91)
  p.line('#a49879',2.5,'M0 305h608')
  for(let i=0;i<14;i++)p.box(paper,i*48,274,26,3,1)
 }
}
function wheel(p,x,y,r,d){
 p.oval('#4d5856',x,y,r)
 p.oval('#acb4a6',x,y,r*.52)
 p.group(x,y,d/r,()=>p.line('#61756d',1.5,`M${-r*.4} 0h${r*.8}m${-r*.4} ${-r*.4}v${r*.8}`))
}
function planCar(p,x,y,col){
 p.group(x,y,0,()=>{
  p.box('#617871',-48,-20,96,40,11)
  p.box(col,-45,-18,90,36,10)
  p.box('#c8d0b8',-25,-15,42,30,8)
  p.box('#75938c',-28,-12,13,24,4);p.box('#789791',12,-12,14,24,4)
  p.box(paper,36,-12,7,6,2);p.box(paper,36,6,7,6,2)
  p.box('#a65b49',-43,-12,5,7,2);p.box('#a65b49',-43,5,5,7,2)
 })
}
function sideCar(p,x,y,opts={}){
 const {c=front,s=1,driver=true,passenger=false,door=0,warn=false,d=0}=opts
 p.group(x,y,0,()=>{
  const d0='M-112 8q5-21 27-27l22-8 27-32q9-9 26-9h53q14 1 21 10l34 42 13 10 5 31H-112Z'
  p.fill(c,d0);p.line('#596c67',3,d0)
  p.fill('#c8cfb5','M-60-28l26-31h70q13 0 20 12l19 20Z')
  p.line('#718981',2.2,'M3-60v33m-76 9h145')
  if(passenger){
   p.oval('#b88b71',-24,-47,10,10)
   p.fill(rust,'M-39-28q3-17 15-15 12 1 14 15Z')
  }
  if(driver){
   p.oval('#c69577',38,-47,9,9)
   p.fill(teal,'M22-27q2-16 16-15 10 1 13 15Z')
  }
  p.box('#c1b28d',95,-5,14,6,2);p.box(warn?'#e1a864':'#98695d',-108,-5,9,7,2)
  if(door>.01){
   p.box('#a1ac91',-64,-27,60,48,6)
   p.fill('#97ad97',`M-6 -26L${-56+door*34} ${-17+door*19}v43L-6 20Z`)
   p.line('#647f73',1.8,`M-6 -26L${-56+door*34} ${-17+door*19}v43L-6 20Z`)
  }else p.line('#577069',1.8,'M-5-27v47m-59-47v47m16-36h11')
  wheel(p,-65,20,16,d);wheel(p,68,20,16,d)
 },s)
}
function person(p,f){
 const skin='#bd8d71',jacket=rust,dir=f.pick?1:-1,[x,y]=f.hip
 for(const i of [1,0]){
  const [fx,fy]=f.feet[i],sx=x+(i?4:-4),dy=fy-6-y,dx=fx-sx
  const d=Math.max(.001,Math.hypot(dx,dy)),upper=29,lower=24
  const m=(d*d+upper*upper-lower*lower)/(2*d),h=dir*Math.sqrt(Math.max(0,upper*upper-m*m))
  const kx=sx+(m*dx+h*dy)/d,ky=y+(m*dy-h*dx)/d
  p.line(i?'#5c7069':'#657c71',12,`M${sx} ${y}L${kx} ${ky} ${fx} ${fy-6}`)
  p.box('#4c5d55',fx-(dir>0?7:13),fy-6,20,6,2)
 }
 const torso=-18-14*f.standing
 p.group(x,y,0,()=>{
  p.fill(jacket,`M-19 0q-3 ${torso+6} 12 ${torso} 17-7 24 4l7 ${-torso-4}Z`)
  p.oval(skin,2,torso-12,13,14)
  p.fill('#67564c',`M-10 ${torso-9}q-11-11 4-19 16-6 22 8-11 3-16-6-3 13-10 17Z`)
  p.line(skin,6,`M13 ${torso+5}q7 10 18 12`)
 },dir,1)
}
function carStops(kind,p,t){
 const f=passenger45Pose(kind,t);backdrop(p,true)
 p.box('#a2b198',385,65,175,125,7)
 p.box('#d7d3aa',403,81,139,92,9)
 p.line('#8ba288',2.5,'M473 84v86m-67-43h133')
 p.box('#b3a589',438,205,88,67,7);p.line('#849a87',2.6,'M486 216v54')
 p.box('#98ab92',129,167,6,140,2);p.box('#9cae96',94,164,78,43,7)
 label(p,'Curb',133,185,17)
 sideCar(p,f.carX+172,284,{driver:true,passenger:f.onBoard,door:f.door,d:f.carX})
 if(!f.onBoard)person(p,f)
 let text=f.pick?'Passenger waits':'Both people in the car'
 if(f.arrived){
  text=f.pick?(f.onBoard?'Now they leave together':'The car has stopped'):(f.onBoard?'The car has stopped':'One person is at the curb')
  if(f.leave)text=f.pick?'Both ride away':'Driver leaves alone'
 }
 label(p,text,304,368,25)
}
function speedScene(kind,p,t){
 const f=speed45Pose(kind,t);backdrop(p)
 p.line('#87a18e',3.2,'M74 145H510')
 for(let i=0;i<f.count;i++){
  const x=speed45Pose(kind,beats45[i]).x
  p.line(i===f.count-1?rust:teal,3.8,`M${x} 140v31`)
  p.oval(i===f.count-1?rust:sage,x,140,6)
 }
 label(p,'Positions at equal time intervals',304,92,25)
 sideCar(p,f.x,246,{s:.60,c:front,d:f.x})
 label(p,f.accelerating?'Each gap gets longer':'Each gap gets shorter',304,352,32)
}
function passScene(p,t){
 const f=overtake45Pose(t)
 p.box('#e3e6cc',0,0,W,H);p.box('#a7ae9f',0,108,W,170)
 p.line(cream,3,'M0 111h608m-608 163h608')
 for(let i=0;i<13;i++)p.box(paper,i*49,188,26,4,2)
 planCar(p,f.slower.x,f.slower.y,teal);planCar(p,f.passing.x,f.passing.y,tune)
 label(p,'Both cars travel in the same direction',304,66,24)
 label(p,f.ahead?'The yellow car is now ahead':'The yellow car starts behind',304,338,29)
}
function breakScene(p,t){
 const f=breakdown45Pose(t);backdrop(p)
 sideCar(p,f.x,247,{c:front,driver:true,warn:f.warn,d:f.x})
 if(f.warn){
  p.box('#d6c09a',437,66,109,62,11)
  p.line(rust,3.4,'M463 93h11l8-12h22l6 12h10v20h-57Z')
  label(p,'!',493,100,24,ink,800)
 }
 label(p,f.stopped?'The car stops unexpectedly':f.faltering?'The engine falters':'Driving normally',304,351,29)
}
export const driving45Motion=Object.freeze({
 'drop someone off':{id:'driving45-drop',duration:5.46,poster:3.40,draw:(p,t)=>carStops('drop someone off',p,t)},
 'pass (overtake) / overtake':{id:'driving45-pass',duration:4.92,poster:4.09,draw:passScene},
 'pick someone up':{id:'driving45-pick',duration:5.46,poster:3.37,draw:(p,t)=>carStops('pick someone up',p,t)},
 'slow down':{id:'driving45-slow',duration:5.0,poster:4.18,draw:(p,t)=>speedScene('slow down',p,t)},
 'speed up':{id:'driving45-speed',duration:5.0,poster:4.18,draw:(p,t)=>speedScene('speed up',p,t)},
 'break down':{id:'driving45-break',duration:4.94,poster:3.88,draw:breakScene},
})
