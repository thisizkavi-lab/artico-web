import {W,H,PI,sin,cos,clip01,ease,mix} from '../routine04/ink.js'
const ground=319
const cream='#e9e6c6',sky='#d8e0c9',blue='#7f9d95',leaf='#809782',olive='#9cac8f',sage='#b8c6a9',ink='#43594f',gold='#d1b37f',brown='#92745d',warm='#b69e7a',orange='#b58063'
const span=(t,a,b)=>ease((t-a)/(b-a))
const seedRows=Object.freeze([{x:269,a:.86,b:1.36},{x:304,a:1.92,b:2.43},{x:339,a:3.03,b:3.54}])
const wingRight='M0 0q25-25 65-28 38-2 67 19l-11 7-21-10 12 14-12 3-20-10 6 13-14 5-16-9 1 13-11 5-16-5-1 9-12 3-9-11-10-6Z'
const wingStripe='M13 5q47-26 103-9M35 20q37-19 66-15'
export function flap56Pose(t){
 const strength=span(t,.23,.59)*(1-span(t,4.32,4.67))
 return {x:304,y:184,angle:.74*sin((t-.28)*PI*3.2)*strength,
         footY:282,rootX:29,rootY:-8,strength}
}
export function glide56Pose(t){
 const u=clip01((t-.36)/4.34)
 return {x:123+346*u,y:104+37*u,angle:.07,bend:0,wings:[-.115,.11],speed:346/4.34}
}
const swoopPoints=[[125,91],[201,102],[233,302],[359,263],[432,234],[463,150],[484,147]]
const bezier=(p,q,r,s,t)=>(1-t)**3*p+3*(1-t)**2*t*q+3*(1-t)*t*t*r+t*t*t*s
function swoopPath(t){
 const u=clip01((t-.32)/4.22),part=u<.54?0:3
 const phase=part===0?u/.54:(u-.54)/.46
 const [a,b,c,d]=swoopPoints.slice(part,part+4)
 return [0,1].map(i=>bezier(a[i],b[i],c[i],d[i],phase))
}
export function swoop56Pose(t){
 const [x,y]=swoopPath(t),b=swoopPath(t-.017),a=swoopPath(t+.017)
 const angle=.53*Math.atan2(a[1]-b[1],Math.max(1e-5,a[0]-b[0]))
 const bend=.68*span(t,.52,1.45)*(1-span(t,2.32,3.82))
 return {x,y,angle,bend,wings:[-.12-bend,.11+bend*.7],clearance:ground-y}
}
export function hatch56Pose(t){
 const crack=span(t,.42,2.12),gap=span(t,2.03,3.24),rise=span(t,2.21,3.77)
 const beakY=mix(288,152,rise)
 return {crack,gap,rise,beakY,open:gap>.06,shell:[mix(304,216,gap),mix(207,266,gap)],angle:-.86*gap}
}
export function peck56Pose(t){
 const active=seedRows.find(k=>t>=k.a&&t<=k.b+.23)
 const settle=active?span(t,active.a,active.b-.08)*(1-span(t,active.b,active.b+.23)):0
 const now=active||seedRows.find(k=>k.a>t)||seedRows.at(-1)
 const bodyX=191+23*span(t,1.47,1.83)+24*span(t,2.59,2.98)
 const beak=[mix(bodyX+62,now.x,settle),mix(216,303,settle)]
 const headTilt=.42*settle
 const head=[beak[0]-40*cos(headTilt)+3*sin(headTilt),beak[1]-40*sin(headTilt)-3*cos(headTilt)]
 return {bodyX,beak,head,headTilt,settle,active:now.x,contact:settle>.991,
         seeds:seedRows.map(k=>({x:k.x,y:303,remaining:t<=k.b+.085}))}
}
function text(p,t){
 p.box('#d9d0a9',0,345,W,39)
 const c=p.c;c.fillStyle=ink;c.font='660 25px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,304,365)
}
function stage(p,{track=0,grounded=false}={}){
 p.box(p.grad(0,0,W,H,sky,'#c5d3b5'),0,0,W,H)
 p.oval('#eee1b6',121,78,33)
 for(let k=-1;k<4;k++){
  const x=k*256-track%256
  p.fill(sage,`M${x} 256q61-53 116-26 75-51 140 2v112H${x}Z`)
 }
 p.fill('#a5bb9e','M0 275q76-43 166-20 71-23 155 7t287-19v141H0Z')
 p.box('#a9b597',0,308,W,76)
 p.line('#829981',2.25,'M0 319h608')
 if(grounded)for(const x of [52,99,123,209,417,501,552,565])p.line(leaf,1.7,`M${x} 325q1-8-4-13m4 13 6-6`)
}
function wristWing(p,x,y,a,d,fill=blue){
 p.group(x,y,a,()=>{
  p.fill(fill,wingRight);p.line(ink,2.25,wingRight);p.line('#9db6a4',1.9,wingStripe)
 },d,1)
}
function beakHead(p,x,y,a=0,accent=gold){
 p.group(x,y,a,()=>{
  p.oval(blue,0,0,25,25)
  p.fill('#6d8a7f','M-23-6q-3-18 18-20 22-4 29 17-11 9-24 1-9 7-23 2Z')
  p.fill(accent,'M20-6l20 9-20 10Z')
  p.oval(ink,13,-6,3.5,3.3);p.oval(cream,14,-7,1.1)
 })
}
function toe(p,x,y,c=brown){
 p.line(c,3.2,`M${x-8} ${y+1}l10-2 9 3m-8-2 10 7`)
}
function flapping(p,t){
 const s=flap56Pose(t);stage(p,{grounded:true})
 p.line('#8f785d',15,'M79 292Q303 268 531 286')
 p.line('#aa916e',3,'M93 286q200-18 407-5')
 for(const x of [290,318]){
  p.line(brown,6,`M${x} 239q6 22 0 44`);toe(p,x,281)
 }
 wristWing(p,s.x-s.rootX,s.y+s.rootY,-s.angle,-1)
 wristWing(p,s.x+s.rootX,s.y+s.rootY,s.angle,1)
 p.oval('#98ae94',s.x,s.y+25,47,60)
 p.oval('#c6c3a1',s.x,s.y+35,29,37)
 p.oval(blue,s.x,s.y-33,33,36)
 p.oval(ink,s.x-13,s.y-39,3.4);p.oval(ink,s.x+13,s.y-39,3.4)
 p.fill(gold,`M${s.x-10} ${s.y-30}l20 0-10 16Z`)
 text(p,'Both wings move up and down')
}
function flying(p,t,dive){
 const s=dive?swoop56Pose(t):glide56Pose(t)
 stage(p,{track:t*(dive?8:27)})
 p.oval('#657b654c',s.x,ground+2,dive?50+(s.y-90)*.11:53,6)
 p.group(s.x,s.y,s.angle,()=>{
  wristWing(p,-10,-3,s.wings[0]-.45,-1,'#89a69c')
  p.fill('#7b948a','M-41 4-84-12q-8 12-36 20l62 9 27-7Z')
  p.fill('#9fad93','M-58 1q20-26 53-26 21-19 45-10 22 4 16 20-15 21-42 24-44 12-72-8Z')
  p.oval('#849c95',37,-20,19,17)
  p.fill(gold,'M47-20l18 5-17 7Z')
  p.oval(ink,43,-23,3.2,2.7)
  wristWing(p,4,-9,s.wings[1]+.25,1,'#78998d')
 },dive?.86:.89)
 text(p,dive?(s.angle>.16?'Steep drop toward the ground':s.angle<-.14?'Curves back upward':'A quick, low pass'):'Coasts forward without moving the wings')
}
const lowerEgg='M242 225l21-12 24 14 22-13 22 16 19-9 17 14q7 51-18 71-42 31-82 4-23-18-25-85Z'
const capEgg='M242 225q4-60 32-82 40-34 72 12 21 29 21 80l-17-14-19 9-22-16-22 13-24-14Z'
const splitEgg=[[242,225],[263,213],[287,227],[309,214],[331,230],[350,221],[367,235]]
function eggCrack(p,by,hidden=false){
 const n=clip01(by)*(splitEgg.length-1)
 const points=splitEgg.slice(0,Math.floor(n)+1)
 if(n<splitEgg.length-1){
  const idx=Math.floor(n),a=splitEgg[idx],b=splitEgg[idx+1],r=n-idx
  points.push([mix(a[0],b[0],r),mix(a[1],b[1],r)])
 }
 if(points.length>1)p.line(hidden?cream:brown,2.6,points.map(([x,y],i)=>`${i===0?'M':'L'}${x} ${y}`).join(''))
}
function hatch(p,t){
 const s=hatch56Pose(t);stage(p,{grounded:true})
 p.oval('#889d8048',304,322,109,8)
 p.fill('#b5a787','M195 308q31-14 64-21 71-13 158 18-11 21-108 25-78 1-114-22Z')
 p.line('#95785c',4,'M195 309q105 20 218-1m-202 8q89-15 197 2m-175 7q64 1 132-24')
 if(s.open)p.mask('M190 104h230v200H190Z',()=>{
  p.oval('#d5b477',303,s.beakY+64,42,49)
  p.oval('#e0c489',312,s.beakY+10,36,31)
  p.fill(orange,`M339 ${s.beakY+6}l18 7-16 8Z`)
  p.oval(ink,329,s.beakY+3,3.4,3.1);p.oval('#e8d6a1',289,s.beakY+57,16,22,.44)
 })
 p.fill('#e6dbb5',lowerEgg);p.line('#95866d',1.4,lowerEgg)
 p.group(s.shell[0]-304,s.shell[1]-207,0,()=>{
  const cap=()=>{
   p.fill('#e6dbb5',capEgg)
   if(s.gap>.01)p.line('#9d8d76',2.1,capEgg)
  }
  p.group(304,207,s.angle,()=>p.group(-304,-207,0,cap))
 })
 if(!s.open){
  if(s.crack<=.003)p.line('#e6dbb5',4,'M246 224 262 214 288 226 310 215 331 229 351 222 364 234')
  const around='M242 224q4-60 32-81 40-34 72 12 22 31 21 81 7 51-18 70-43 31-82 4-23-18-25-86Z'
  if(s.crack<.995){
   p.line('#e6dbb5',4,'M246 224 262 214 288 226 310 215 331 229 351 222 364 234')
   p.line('#95866d',1.7,around)
  }
  eggCrack(p,s.crack)
 }
 text(p,s.open?s.rise>.78?'The chick emerges':'The shell opens from inside':s.crack>.12?'A crack spreads across the shell':'Still inside the egg')
}
function peck(p,t){
 const s=peck56Pose(t),x=s.bodyX
 stage(p,{grounded:true})
 p.oval('#768c7150',x+26,321,94,7)
 for(const i of [3,34]){
  p.line(brown,4.6,`M${x+i} 263q5 22-1 49`)
  toe(p,x+i-1,312)
 }
 p.fill('#7d9b92',`M${x-20} 234l-61-13 13 17 61 16Z`)
 p.oval('#9cad95',x,239,56,35,-.06);p.oval('#80998b',x+9,238,37,20,-.17)
 p.line('#9cad95',29,`M${x+38} 228Q${x+59} 220 ${s.head[0]-6} ${s.head[1]+8}`)
 beakHead(p,...s.head,s.headTilt)
 for(const item of s.seeds)if(item.remaining)p.oval(gold,item.x,item.y,5.8,3.4)
 if(s.contact)p.line(cream,1.8,`M${s.active-8} 297l-3-3m13 1 3-4`)
 text(p,s.contact?'The beak touches one seed':'Short, repeated taps with the beak')
}
export const birds56Motion=Object.freeze({
 flap:{id:'birds56-flap',duration:5.04,poster:.95,draw:flapping},
 glide:{id:'birds56-glide',duration:5.15,poster:2.62,draw:(p,t)=>flying(p,t,false)},
 hatch:{id:'birds56-hatch',duration:5.15,poster:3.86,draw:hatch},
 peck:{id:'birds56-peck',duration:4.65,poster:2.41,draw:peck},
 swoop:{id:'birds56-swoop',duration:5.07,poster:2.48,draw:(p,t)=>flying(p,t,true)},
})
