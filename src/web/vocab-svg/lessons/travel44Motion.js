import {W,H,PI,sin,cos,ease,mix} from '../routine04/ink.js'

const ink='#495756',pale='#e6e6cf',wall='#e8e0c8',road='#a4a79b',curb='#cbbaa0',sill='#d4c29d'
const teal='#779896',light='#bfd0bd',busTeal='#739393',busDark='#536f73',ochre='#c6a16f',taxiDark='#997a59',rust='#ae785e',cream='#f5eada'
const span=(t,a,b)=>ease((t-a)/(b-a))
const lerp=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)]
const shoe=(x,y)=>[x,y]
const sequences={
 busOn:{
  face:1,feet:[shoe(213,326),shoe(252,326)],
  a:[[.45,.92,294,326,24],[1.54,1.99,357,304,23],[2.54,2.96,412,265,22],[3.49,3.82,422,265,13]],
  b:[[1,1.48,335,326,23],[2.04,2.48,387,284,23],[3.01,3.44,442,265,25]],
  hips:[[0,232,229],[.91,272,232],[1.46,313,229],[1.99,345,221],[2.48,378,210],[2.96,403,194],[3.45,426,185],[3.84,429,181]],
 },
 busOff:{
  face:-1,feet:[shoe(429,265),shoe(408,265)],
  a:[[.42,.85,390,284,19],[1.52,1.98,336,326,22],[2.56,3.02,276,326,23]],
  b:[[.91,1.46,362,304,18],[2.04,2.49,302,326,23],[3.09,3.48,257,326,18]],
  hips:[[0,417,182],[.87,407,188],[1.48,385,201],[1.99,352,218],[2.5,320,228],[3.03,291,230],[3.5,266,228]],
 },
 taxiIn:{
  face:1,feet:[shoe(208,326),shoe(245,326)],
  a:[[.55,1.01,283,326,24],[1.63,2.04,361,309,20],[2.58,3.08,416,294,20]],
  b:[[1.08,1.57,325,326,22],[2.09,2.53,391,294,23],[3.12,3.50,437,294,20]],
  hips:[[0,227,229],[1.01,258,230],[1.58,304,227],[2.06,347,226],[2.54,382,226],[3.07,417,224],[3.49,454,239]],
 },
 taxiOut:{
  face:-1,feet:[shoe(418,294),shoe(438,294)],
  a:[[.46,1.05,366,309,17],[1.65,2.08,324,326,17],[2.59,3.06,262,326,21]],
  b:[[1.10,1.59,344,326,19],[2.11,2.54,290,326,22],[3.1,3.46,246,326,15]],
  hips:[[0,450,239],[1.02,420,219],[1.59,377,221],[2.08,346,225],[2.55,311,229],[3.05,279,229],[3.46,257,228]],
 },
 trainCatch:{
  face:1,feet:[shoe(141,326),shoe(177,326)],
  a:[[.36,.79,222,326,27],[1.18,1.57,304,326,25],[2.00,2.42,378,299,26]],
  b:[[.83,1.15,269,326,26],[1.62,1.96,346,299,25],[2.46,2.76,408,299,18]],
  hips:[[0,158,229],[.79,199,225],[1.15,242,226],[1.57,287,227],[1.97,326,214],[2.41,360,208],[2.8,389,202]],
 },
 trainMiss:{
  face:1,feet:[shoe(127,326),shoe(151,326)],
  a:[[1.12,1.59,204,326,25],[2.13,2.57,261,326,23]],
  b:[[1.64,2.09,238,326,24],[2.61,3.05,281,326,17]],
  hips:[[0,142,232],[1.12,151,228],[1.59,182,225],[2.09,219,226],[2.58,250,230],[3.07,269,229]],
 },
}
function footTrack(t,start,events){
 let point=start
 for(const [from,to,x,y,lift] of events){
  if(t<from)return {point,planted:true}
  if(t<to){
   const u=(t-from)/(to-from),v=ease(u),s=lerp(point,[x,y],v)
   return {point:[s[0],s[1]-lift*sin(PI*u)**2],planted:false}
  }
  point=[x,y]
 }
 return {point,planted:true}
}
function hipTrack(t,frames){
 if(t<=frames[0][0])return frames[0].slice(1)
 for(let i=1;i<frames.length;i++)if(t<frames[i][0]){
  const [a,x,y]=frames[i-1],[b,u,v]=frames[i]
  const f=span(t,a,b)
  return [mix(x,u,f),mix(y,v,f)]
 }
 return frames.at(-1).slice(1)
}
const times={trainCatch:{close:2.94,closed:3.41,leave:3.66},trainMiss:{close:.94,closed:1.53,leave:2.16}}
export const legLength44=Object.freeze({thigh:56,shin:53})
export function knee44([x,y],[u,v],face=1){
 const dx=u-x,dy=v-y,d=Math.max(.001,Math.hypot(dx,dy)),{thigh,shin}=legLength44
 const m=(d*d+thigh*thigh-shin*shin)/(2*d),h=Math.sqrt(Math.max(0,thigh*thigh-m*m))*face
 return [x+(m*dx+h*dy)/d,y+(m*dy-h*dx)/d]
}
export function travel44Pose(kind,t){
 const s=sequences[kind],left=footTrack(t,s.feet[0],s.a),right=footTrack(t,s.feet[1],s.b)
 const hip=hipTrack(t,s.hips),bus=kind.startsWith('bus'),taxi=kind.startsWith('taxi'),train=times[kind]
 let face=s.face,lean=0,seated=0;
 if(taxi){
  seated=kind==='taxiIn'?span(t,2.37,3.44):1-span(t,.6,1.76)
  lean=mix(-.11,.12,seated)
  if(kind==='taxiIn'&&t>2.65)face=-1
 }
 // Set a standing pelvis from the support points, with a small retained bend.
 // The seated sequence opts out while its hips meet the taxi's actual cushion.
 const target=104.7;
 const rising=[left,right].map((f,i)=>{
  const [x,y]=f.point,side=i?1:-1,dx=x-(hip[0]+side*4);
  return y-8-side*2-Math.sqrt(Math.max(0,target*target-dx*dx))
 });
 hip[1]=mix(hip[1],Math.min(hip[1],Math.max(...rising)),.93*(1-seated))
 const shift=train?span(t,train.leave,train.leave+2.18)*348:0
 const closure=train?span(t,train.close,train.closed):0
 const inside=kind==='trainCatch'&&t>=2.77
 const actuated=taxi?span(t,.05,.57):0
 const settle=kind==='busOn'?t>=3.44:kind==='busOff'?t>=2.51:kind==='taxiIn'?t>=3.5:kind==='taxiOut'?t>=2.11:inside
 return {hip,feet:[left,right],face,lean,shift,closure,inside,actuated,settle,kind,bus,taxi}
}
function label(p,str,x,y,size=27,col=ink,weight=690){
 const c=p.c;c.fillStyle=col;c.font=`${weight} ${size}px system-ui,sans-serif`
 c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)
}
function landscape(p,setting){
 p.box(p.grad(0,0,W,H,'#eee6ce',pale),0,0,W,H)
 p.box('#c9d0b5',0,223,W,74)
 p.line('#b5c2a8',2,'M0 263h608')
 if(setting==='rail'){
  p.box('#c3af91',0,328,W,56)
  p.box(sill,0,321,W,8)
  for(let i=0;i<20;i++)p.box('#af9773',i*35,324,10,1.5)
  p.box('#a8b199',48,95,7,217);p.box('#9dac98',40,88,99,53,5)
  label(p,'Platform',89,115,17)
  p.line('#b5c1a7',3,'M75 72h501')
 }else{
  p.box(road,0,318,W,66)
  p.box(curb,0,319,346,33)
  p.box(sill,0,325,346,8)
  p.line('#ad9a7b',2,'M0 349h346v-23')
  p.box('#a8b199',48,109,7,211);p.box('#a8b199',37,108,48,49,6)
  label(p,setting==='bus'?'BUS':'TAXI',61,133,15)
 }
}
function tire(p,x,y,r=28){
 p.oval('#4f5c5b',x,y,r)
 p.oval('#9ea79a',x,y,r*.50);p.oval('#56675e',x,y,r*.18)
}
function busArt(p){
 p.fill(busTeal,'M328 66q4-23 25-23h250v257H328Z')
 p.line(busDark,4,'M328 66q4-23 25-23h250')
 p.box(light,338,59,264,155,9)
 p.box(busDark,344,49,106,219,8)
 p.box('#a8b49b',353,54,91,213,5)
 p.box('#acbb9f',455,107,148,104,6)
 p.box('#c3d0b7',473,115,126,42,4)
 p.line('#819a89',2.5,'M517 114v96m48-96v96')
 const step='M349 325V304h25v-20h27v-19h51v60Z'
 p.fill('#8d9d8c',step);p.line('#606f63',3,step)
 p.line(sill,3.2,'M349 304h25m0-20h27m0-19h50')
 p.line(cream,3,'M349 57v214m94-214v212')
 p.box(busDark,451,227,151,67)
 p.line('#9db3a0',3,'M458 231h144m-144 8h112')
 tire(p,533,300,26)
}
function taxiBase(p,angle){
 const shell='M315 275q2-35 16-47l30-14 34-67q14-15 39-15h59q23 1 32 18l32 62 33 12q18 7 20 42v39H317Z'
 p.fill(ochre,shell);p.line(taxiDark,3.8,shell)
 p.fill('#b6bc9d','M372 213l32-65h90q14 0 24 16l24 49Z')
 p.fill('#d8d0ae','M488 149h-72l-27 57h98Z')
 p.box(taxiDark,342,194,132,96,8)
 p.box('#c1a884',355,200,110,85,6)
 p.box('#d2bd97',371,265,103,31,6)
 p.box('#927d68',449,228,52,19,6)
 p.box('#927d68',471,195,20,42,6)
 p.line(sill,3,'M331 309h39m0-15h103')
 p.box('#b28361',473,240,115,47,6)
 p.line(cream,2.4,'M492 232h54m-52-9h30')
 p.box(cream,451,103,66,23,5);label(p,'TAXI',484,115,13)
 p.box(cream,585,238,16,11,3)
 tire(p,352,300,24);tire(p,546,300,25)
 const theta=angle*1.12,x=470-144*cos(theta),y=211+18*sin(theta)
 p.fade(.67+(.22*(1-angle)),()=>{
  p.fill('#d2a859',`M470 197L${x} ${y-40}V${y+65}L470 282Z`)
  p.line(taxiDark,2.7,`M470 197L${x} ${y-40}V${y+65}L470 282Z`)
 })
 if(angle<.72)p.line(cream,2.3,`M${x+15} ${y+5}h19`)
}
function trainArt(p,u){
 p.fill('#8a9f9a','M313 81q14-17 33-17h262v235H313Z')
 p.line('#5e7978',4,'M313 81q14-17 33-17h262m-293 20v214')
 p.box(light,317,103,291,142,12)
 p.box('#627e7c',331,78,97,220,7)
 p.box('#aab9a0',339,83,81,210,6)
 for(const x of [449,519]){
  p.box('#547575',x,119,57,63,7)
  p.box('#b3c8b1',x+5,124,47,53,5)
 }
 p.line('#7d9691',2.6,'M317 231h291m-291 9h291')
 p.box(busDark,432,253,180,42,3)
 p.line(cream,3,'M328 300h105')
 tire(p,482,303,19)
}
function trainDoors(p,u){
 const s=u.closure*43
 if(s<.05)return
 for(const k of [0,1]){
  const x=k?420-s:338
  p.box('#9eafa3',x,85,s,205,3)
  if(s>18)p.box('#b7cbbc',x+4,121,s-8,54,3)
  p.line('#5b7774',2.4,`M${k?x:x+s} 88v201`)
 }
}
function avatar(p,pose,{fade=1}={}){
 const {hip,feet,face,lean}=pose,seat=pose.taxi && (pose.kind==='taxiIn'?hip[0]>415:hip[0]>402)
 const body='#758f84',skin='#c89779',hair='#625344',shade='#986f57',boot='#485653'
 p.fade(fade,()=>{
  p.oval('#88745a28',hip[0],Math.max(...feet.map(a=>a.point[1]))+2,41,5)
  for(const i of [1,0]){
   const [px,py]=feet[i].point,a=[px,py-8],root=[hip[0]+(i?1:-1)*4,hip[1]+(i?1:-1)*2]
   const k=knee44(root,a,face)
   const shadeLeg=i?'#657b72':'#4e6b66'
   p.line('#687d70',22,`M${root}L${k} ${a}`)
   p.line(shadeLeg,18,`M${root}L${k} ${a}`)
   p.box(boot,px-(face===1?9:18),py-9,27,9,4)
  }
  p.group(hip[0],hip[1],lean*face,()=>{
   p.fill(body,'M-25 1q-7-43 4-65 18-14 34-6 15 9 20 29L28 1Z')
   const hd='M-19-82q-2-18 12-24 17-7 30 6l12 18-8 6-4 12q-15 9-29-1Z'
   p.fill(skin,hd);p.line(shade,2.2,hd)
   p.fill(hair,'M-19-83q-11-15 2-27 17-11 31 0 9 3 14 14-15 5-27-5-7 10-20 18Z')
   p.line(shade,2.4,'M22-90h4m-7 15 6 1')
   const shoulder=[13,-54],hand=seat?[30,-19]:[45,-22]
   p.line(lean>0?'#687c70':'#6a8479',17,`M${shoulder}Q28 -42 ${hand}`)
   p.oval(skin,hand[0],hand[1],7,5,-.3)
  },face,1)
 })
}
function relation(p,text,face){
 p.line(rust,4,`M${face>0?123:471} 351H${face>0?471:123}m${face>0?-11:11}-8 ${face>0?11:-11} 8 ${face>0?-11:11} 8`)
 label(p,text,304,374,25)
}
function travelDraw(kind){
 return (p,t)=>{
  const f=travel44Pose(kind,t)
  if(f.bus){
   landscape(p,'bus');busArt(p);avatar(p,f)
   relation(p,kind==='busOn'?'Pavement → inside':'Inside → pavement',kind==='busOn'?1:-1)
  }else if(f.taxi){
   landscape(p,'taxi');taxiBase(p,f.actuated);avatar(p,f)
   relation(p,kind==='taxiIn'?'Curb → seat':'Seat → curb',kind==='taxiIn'?1:-1)
  }else{
   landscape(p,'rail')
   p.group(f.shift,0,0,()=>trainArt(p,f))
   if(f.inside){p.group(f.shift,0,0,()=>avatar(p,f,{fade:1-f.closure*.62}))}
   else avatar(p,f)
   p.group(f.shift,0,0,()=>trainDoors(p,f))
   const text=kind==='trainCatch'?(f.inside?'Inside before doors close':'Doors still open'):(f.shift>10?'Too late: doors shut':'Doors close before arrival')
   label(p,text,304,363,25)
  }
 }
}
export const travel44Motion=Object.freeze({
 'catch a train':{id:'travel44-catch',duration:6.16,poster:2.90,draw:travelDraw('trainCatch')},
 'get in a taxi':{id:'travel44-taxi-in',duration:4.78,poster:3.71,draw:travelDraw('taxiIn')},
 'get off a bus':{id:'travel44-off',duration:4.71,poster:3.73,draw:travelDraw('busOff')},
 'get on a bus':{id:'travel44-on',duration:4.89,poster:3.91,draw:travelDraw('busOn')},
 'get out of a taxi':{id:'travel44-taxi-out',duration:4.68,poster:3.64,draw:travelDraw('taxiOut')},
 'miss a train':{id:'travel44-miss',duration:4.92,poster:3.44,draw:travelDraw('trainMiss')},
})
