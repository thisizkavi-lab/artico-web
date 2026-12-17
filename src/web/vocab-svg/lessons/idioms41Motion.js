import {W,H,ease,mix,sin} from '../routine04/ink.js'
const ink='#475851',paper='#f5ecd7',ground='#e6e1c9',sage='#91a88f',teal='#779292',soft='#d6ddc5',wood='#b9a080',rust='#aa6c57'
const span=(t,a,b)=>ease((t-a)/(b-a))
export function restart41Pose(t){
 const step= t>=2.38?1:t>=.63?2:1
 return {step,hit:t>=1.51&&t<2.35,fallback:t>=2.38,
  left:74,opening:84,sample:121,
  move:span(t,.75,1.51)*(1-span(t,1.82,2.36)),
  returnToDraft:span(t,1.96,2.43)}
}
export function goalpost41Pose(t){
 const original=5,revised=8
 const moved=span(t,1.54,2.23), placed=t>=2.64
 return {original,revised,target:moved>=1?8:5,marker:mix(5,8,moved),packed:placed?5:4,placed,
  adjusted:moved>=1,grabbed:t>=1.54&&t<=2.23,reach:span(t,1.34,1.83)*(1-span(t,2.23,2.64)),
  progress:span(t,.7,2.64)}
}
function type(p,s,x,y,size=25,col=ink,weight=650){
 const c=p.c;c.fillStyle=col;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)
}
function room(p){
 p.box(p.grad(0,0,W,H,'#eee6d1',ground),0,0,W,H)
 p.box('#c7d1b4',48,72,96,123,8)
 p.line(paper,3,'M96 75v116m-45-58h90')
 p.box('#c9b297',0,279,W,105)
 p.line('#ad9275',2.2,'M0 319h608m-608 38h608')
}
function figure(p,x,y,{reach=0,reverse=false,who=0,size=1,hold=false,hideArm=false}){
 const skin=who?'#a77762':'#bf9579',coat=who?teal:sage,shade=who?'#80584c':'#916d58',hair=who?'#574b43':'#6e5c47'
 p.group(x,y,0,()=>{
  p.fill(coat,'M-53 83q4-60 28-75 30-18 56 8 17 18 23 67Z')
  p.fill(skin,'M-10-13H10V9h-20Z')
  const d='M-28-40q-6-25 12-37 28-14 45 15l10 24-8 8-6 14q-18 15-40 2-12-8-13-26Z'
  p.fill(skin,d);p.line(shade,2.3,d)
  p.fill(hair,'M-29-44q-13-16-1-35 19-17 41-10 18 3 26 23-22 4-33-11-11 24-33 33Z')
  p.line(shade,2.1,'M21-51h5m-15 18q5 5 12 3')
  const hx=42+57*reach,hy=55-48*reach
  if(!hideArm){
   p.line(coat,22,`M18 33Q${31+34*reach} ${54-27*reach} ${hx-5} ${hy+3}`)
   p.oval(skin,hx,hy,12,8,-.32)
   if(hold)p.line(skin,5,`M${hx+5} ${hy}l10 -10`)
  }
 },reverse?-size:size,size)
}
function steps(p,step){
 const arr=['Design','Test fit','Put it up']
 arr.forEach((v,i)=>{
  const x=25+i*190
  p.box(i+1===step?sage:paper,x,22,178,55,9)
  type(p,v,x+89,50,24)
  if(i<2)p.line(rust,2.75,`M${x+176} 48h15m-6-5 6 5-6 5`)
 })
}
function projectReset(p,t){
 const f=restart41Pose(t);room(p);steps(p,f.step)
 figure(p,125,211,{reach:f.move*.89})
 p.box('#b09b80',237,262,142,18,4)
 p.box(paper,247,207,123,57,4)
 p.line(teal,2.45,'M258 225h82m-82 9h55m-55 8h73')
 // The near edge of the sign reaches the test frame, but its width cannot fit.
 const sw=f.sample, signL=231+f.move*190, signY=197
 p.box('#a59577',220,223,332,9,3)
 p.box('#936d52',signL,signY,sw,27,5)
 p.box('#c6a38b',signL+4,signY+3,sw-8,20,4)
 p.line(paper,2.2,`M${signL+16} ${signY+13}h${sw-32}`)
 p.box(wood,433,127,13,120,3);p.box(wood,433+f.opening,127,13,120,3)
 p.line('#b1987c',3,'M439 124h86m-87 124h90')
 if(f.hit){
  type(p,'Too wide',473,105,28,rust,780)
  p.line(rust,4,'M430 194l-10-11m14 8-4-14m100 17 10-10m-7 20 15-3')
  type(p,'Test failed',304,332,30,rust,720)
 }else if(f.fallback){
  p.box(sage,233,299,141,45,8)
  type(p,'Redesign',304,322,27,ink,730)
 }else{
  type(p,f.step===1?'First design':'Try the first design',304,332,27,ink,695)
 }
}
const gx=n=>152+n*49
function crate(p,x,y,full=true){
 const col=full?'#c29c78':'#d6c6a7'
 p.box(col,x-16,y,32,28,4)
 p.line('#8f795c',1.8,`M${x-15} ${y+8}h30m-17-7v10h5V${y+1}`)
}
function changingGoal(p,t){
 const f=goalpost41Pose(t);room(p)
 p.box('#d3dcc6',123,34,452,162,12)
 p.line('#819e8a',2.6,'M147 164h397')
 for(let i=0;i<=8;i++){
  const x=gx(i)
  p.line('#97aa93',2,`M${x} 160v8`)
  type(p,i,x,182,16)
 }
 p.line(teal,3,`M${gx(5)} 72v82`)
 if(f.adjusted)type(p,'Agreed: 5',320,59,28)
 const marker=gx(f.marker)
 p.line(rust,5.5,`M${marker} 111v45`)
 p.fill(rust,`M${marker} 111h-32l10 10-10 10h32Z`)
 if(f.adjusted)type(p,'New: 8',469,59,31,rust,730)
 else type(p,'Agreed: 5',382,59,30,rust,730)
 for(let i=1;i<=f.packed;i++)crate(p,gx(i),127)
 if(!f.placed) {
  const x=106+f.progress*85,y=249-16*sin(f.progress*3.14159)
  crate(p,x,y)
 }
 figure(p,79,226,{reach:f.progress*.6,hold:!f.placed})
 figure(p,529,255,{reverse:true,who:1,reach:f.reach*.55,size:.92,hideArm:f.grabbed})
 if(f.grabbed){
  const ex=(marker+511)/2+24,ey=204
  p.line(teal,23,`M510 270Q528 238 ${ex} ${ey}`)
  p.line('#a77762',13,`M${ex} ${ey}Q${marker+16} 169 ${marker} 144`)
  p.oval('#a77762',marker,143,9,7,-.25)
 }
 p.box(wood,22,309,563,34,6)
 type(p,`${f.packed} packed`,211,327,30)
 type(p,f.adjusted?'Requirement changed':'Almost at the agreed target',411,366,f.adjusted?24:22,ink,690)
}
export const idioms41Motion=Object.freeze({
 'back to square one':{id:'idiom41-reset',duration:4.75,poster:3.16,draw:projectReset},
 'move the goalposts':{id:'idiom41-goal',duration:5.16,poster:3.86,draw:changingGoal},
})
