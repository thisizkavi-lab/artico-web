import {W,H,PI,TAU,sin,cos,ease,mix,rng,turn} from '../routine04/ink.js'

const paper='#eee4cc',warm='#b99576',ink='#4e564b',skin='#cd997c',shade='#956d58',shirt='#789184',apron='#ad9680',steel='#91a09a'
const green='#7b9081',silver='#c8c9ae',potInk='#586d65'
const k=(t,a,b)=>ease((t-a)/(b-a))
const wave=(t,a,b,c,d)=>k(t,a,b)*(1-k(t,c,d))
const xy=p=>p.map(n=>Math.round(n*100)/100)
const tasks={grate:[1.26,2.03,2.81],mash:[1.14,1.88,2.62,3.33],roll:[1.10,1.78,2.49,3.21]}
const gCenter=[412,255],stoveCenter=[414,253]
const wok='M-103 8h206L83 68q-6 14-21 14H-63q-12 0-17-11Z'
const liquidArc='M-102 9a102 28 0 1 0 204 0 102 28 0 1 0-204 0Z'
function hits(kind,t,lag=.04){
 const states=tasks[kind].map(v=>wave(t,v-.30,v-.03,v+.05,v+.29))
 const energy=Math.max(...states,0)
 const after=tasks[kind].filter(v=>t>=v+lag).length
 return {energy,after}
}
export function kitchen33Bubbles(kind,t){
 const boil=kind==='boil'
 if(!(boil||kind==='simmer'))return []
 const n=boil?19:5
 const seeded=rng(345)
 return Array.from({length:n},(_,i)=>{
  const a=seeded()*TAU,d=boil?15+seeded()*77:66+seeded()*27,f=seeded()
  const start=(i*.271+f*.4)%(boil?1.27:2.4)
  const time=t+start
  const cycle=boil?.86+f*.35:2.05+f*.42
  const phase=(time%cycle)/cycle
  if(phase>(boil?.72:.30))return null
  const lifetime=phase/(boil?.72:.30)
  const r=(boil?5+7*f:2+3*f)*(.20+.85*ease(lifetime))
  return {x:cos(a)*d,y:10+sin(a)*d*.23,r,life:lifetime,f}
 }).filter(Boolean)
}
export function kitchen33Pose(kind,t){
 let bowl=[...gCenter],right=[427,210],left=[307,257],zoom=0,force=0,progress=0,after=0,spoon=null,lag=null,fragment=null,shownBand=0,theta=0
 if(kind==='grate'){
  const {energy,after:n}=hits(kind,t);force=energy;after=n
  const contact=[406+12*force,180+66*force]
  right=[contact[0]-34,contact[1]-17];left=[366,185]
  fragment=contact
 }
 if(kind==='mash'||kind==='roll'){
  const frame=hits(kind,t,0);force=frame.energy;after=frame.after
  if(kind==='mash'){
   bowl=[407,255];right=[408,162+58*force];left=[316,264];progress=after/4
  }else{
   zoom=sin(TAU*(t-.36)/1.42)*28
   progress=Math.min(1,Math.max(0,(t-.52)/2.58))
   const axisY=244+zoom
   right=[463,axisY-15];left=[322,axisY-15];theta=zoom*.083
  }
 }
 if(kind==='mix'||kind==='stir'){
  const held=wave(t,.15,.55,3.85,4.30)
  theta=(t-.12)*(kind==='mix'?TAU/1.30:TAU/1.46)
  const cx=kind==='mix'?405:stoveCenter[0]
  const cy=kind==='mix'?255:stoveCenter[1]
  bowl=[cx,cy]
  spoon=[cx+sin(theta)*57*held,cy+cos(theta)*15*held]
  lag=[cx+sin(theta-1.13)*57*held,cy+cos(theta-1.13)*15*held]
  right=[spoon[0]+4,spoon[1]-96];left=[cx-98,cy+10]
  progress=kind==='mix'?k(t,.72,3.81):held
 }
 if(kind==='peel'){
  shownBand=k(t,.73,3.06)
  theta=shownBand*2.51
  right=[379+shownBand*37,181+sin(theta)*34]
  left=[340,248]
  fragment=[right[0]+21,right[1]+21]
 }
 if(kind==='boil'||kind==='simmer'){
  bowl=[...stoveCenter];left=[315,262];right=[472,315]
 }
 return {kind,t,bowl,right,left,zoom,force,progress,after,spoon,lag,fragment,shownBand,theta,bubbles:kitchen33Bubbles(kind,t)}
}
function stoveRoom(p){
 const {grad,line,fill,box}=p
 box(grad(0,0,W,H,paper,'#e0cfac'),0,0,W,H)
 box('#b4bba9',48,30,122,85,8);line('#e2dac1',3,'M109 35v75m-57-39h114')
 line('#b9aa88',3,'M346 62h206')
 fill('#ae9374','M444 67h28v39h-28Z');line('#8e775c',1.7,'M455 72v29')
 box('#bfab8b',0,291,608,52)
 box(warm,0,329,608,55)
 line('#9a806a',2,'M0 330h608m-608 28h608')
}
const shoulderR=[227,205],shoulderL=[178,220]
function elbow(a,b,upper,lower,orient){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)
 const h=Math.min(upper,(upper*upper-lower*lower+L*L)/(2*Math.max(L,.001))),q=Math.sqrt(Math.max(0,upper*upper-h*h))
 return [a[0]+h*dx/L-orient*q*dy/L,a[1]+h*dy/L+orient*q*dx/L]
}
function actor(p,f){
 const {oval,fill,line}=p
 fill(hair,'M131 99q-17-36 7-62 21-19 62-19 34 10 41 42l-6 26-49 35Z')
 fill(skin,'M164 92h45l6 43 14 20-66 22-29-42 25-23Z')
 const profile='M150 67q5-36 40-34 28 5 30 31l10 18q2 5-8 9l-7 19q-18 18-37 9-20-8-28-51Z'
 fill(skin,profile);line(shade,2.4,profile)
 fill(hair,'M145 75q-18-13-10-37 11-21 41-22 35 1 43 25-22 10-36-1-9 25-34 37Z')
 line('#7d6456',2.2,'M151 40q22-21 41-16')
 oval('#d3a184',160,78,8,14,-.28)
 line(shade,2.1,'M198 69l11-1m-8 8 5 1m-6 23q9 4 14-2')
 fill(shirt,'M83 330q3-75 21-121 15-41 40-49l21-14q7 17 34 13 14 3 24-16 28 15 45 46 20 49 22 144Z')
 fill(apron,'M141 167l11-10 27 41h38l10-43 11 8-3 42 22 128H121Z')
 line('#88755e',2.1,'M139 270h77v41h-77Z')
 for(const [i,end] of [f.left,f.right].entries()){
  const up=i?shoulderR:shoulderL,e=elbow(up,end,i?150:114,i?136:121,i?1:-1)
  const c=xy([mix(e[0],end[0],.16),mix(e[1],end[1],.16)])
  line('#546e62',44,`M${up}L${xy(e)} ${c}`)
  line(shirt,39,`M${up}L${xy(e)} ${c}`)
  line(shade,24,`M${c}L${xy(end)}`)
  line(skin,20,`M${c}L${xy(end)}`)
 }
}
const hair='#554a49'
function finger(p,x,y,angle=0,col=skin){
 p.group(x,y,angle,()=>{
  const d='M-13-9q10-11 24-10 9 0 9 6l-4 5q9 0 10 6 0 6-9 6l-3 5q-8 7-22 2-12-6-5-20Z'
  p.fill(col,d);p.line(shade,1.7,d);p.line('#ac795f',1.7,'M3-9 15-9M7-2l10-2')
 })
}
function board(p){
 p.box('#9f825f',289,285,252,41,10)
 p.box('#bd9e75',289,280,250,29,8)
 p.line('#98795b',2,'M297 301h235m-218-13 117 1 76-1')
}
function grate(p,f){
 const {box,line,fill,oval,group}=p
 board(p)
 const d='M372 147h37l47 132h-99Z'
 fill(steel,d);line(ink,2.8,d)
 fill('#b6bcab','M373 149h38l38 120h-72Z');line('#6f7e71',2,'M388 147v-24h31v24')
 for(let i=0;i<20;i++){
  const x=377+(i%4)*14+Math.floor(i/4)*4,y=168+Math.floor(i/4)*19
  oval('#788a80',x,y,3.2,3.5,.26)
 }
 const [x,y]=f.fragment
 group(x-23,y-9,.55,()=>{
  const carr='M-39-14q7-11 16-7l59 21-2 9-59-1q-12-2-14-22Z'
  fill('#d18e62',carr);line('#93694e',2.4,carr)
  line('#e4a274',2,'M-22-12l11 3m-17 1 8 3m21-1 6 3')
 })
 finger(p,...f.left,-.31);finger(p,...f.right,.34)
 for(let i=0;i<f.after*5;i++){
  const a=(i*7.3)%77
  line(i%2?'#ad704c':'#c5895d',2.65,`M${394+a} ${294+i%3*4}q6-4 13 0`)
 }
 if(f.force>.21){
  for(let i=0;i<3;i++){
   const d=xy([x+5+i*3,y+8+i*10+f.force*18])
   line('#bd8a5f',2.4,`M${d}q3 8 2 12`)
  }
 }
}
function bowl(p,x,y,contents='#d5bb8b'){
 const {group,line,fill,oval}=p
 group(x,y,0,()=>{
  fill(green,wok);line(ink,2.5,wok)
  oval(contents,0,9,102,28);line(ink,2.25,liquidArc)
  line('#b1c0a9',3,'M-77 54q90 22 153 0')
 })
}
function mash(p,f){
 const {fill,line,oval,group}=p
 bowl(p,...f.bowl,'#d6c19a')
 group(...f.bowl,0,()=>{
  for(let i=0;i<11;i++){
   const x=-70+(i%6)*27,y=1+Math.floor(i/6)*15+i%2*3
   const collapse=f.progress
   if(collapse>i/11)oval('#d9c092',x,y,15+collapse*9,5-collapse*2)
   else{ const d=`M${x-9} ${y-4}q10-8 18 1l3 12-23 1Z`
    fill('#dac79e',d);line('#a68e64',2,d)}
  }
 })
 const [x,y]=f.right,baseY=212+f.force*50
 line(shade,11,`M${x} ${y-18}v34`);line(steel,5,`M${x} ${y+12}V${baseY-5}`)
 oval(silver,x,baseY,33,7)
 line('#75857a',2,`M${x-22} ${baseY}q19 5 44-1`)
 finger(p,...f.left,-.45);finger(p,...f.right,-1.09)
}
function peel(p,f){
 const {fill,line,oval,group,mask}=p
 board(p)
 const r='M-50-10q0-30 24-37 16-4 26 3 14-10 31-2 26 16 20 47-2 28-23 39-18 12-30 4-21 5-36-9-12-15-12-45Z'
 group(388,223,-f.theta*.22,()=>{
  fill('#a96a5a',r);line('#785745',2.9,r)
  mask(r,()=>{
   const z=f.shownBand*86
   fill('#e2c796',`M${-43+z} -54q-19 38-25 95H-45q-13-45 4-91Z`)
   for(let i=0;i<4;i++)line('#bc8a6b',1.85,`M${-36+i*12+z*.48} -36q-8 24-6 51`)
  })
  line('#77674c',4,'M-4-41q-2-12 5-19')
  oval('#cf9380',-19,-23,12,5,-.45)
 })
 if(f.shownBand>.03)p.fade(k(f.shownBand,0,.14),()=>{
  const [x,y]=f.fragment,[right,down]=xy([x+f.shownBand*41,y+f.shownBand*61])
  const curl=`M${xy([x,y])}Q${x-12} ${y+17} ${right-16} ${down-12}q35 9 18-9-7-7-15 5`
  line('#8d533f',7,curl);line('#be836b',4.1,curl)
 })
 const [x,y]=f.right
 line('#6a786e',8,`M${x-10} ${y-8}l30 24`)
 const cut=[x+17,y+11]
 line('#b8beac',6,`M${cut[0]} ${cut[1]}l11 1 2 12m-1-12-15 12`)
 finger(p,...f.right,.34);finger(p,...f.left,-.55)
}
function roll(p,f){
 const {line,oval,fill,group,box}=p
 board(p)
 const rx=mix(37,92,f.progress),ry=mix(22,33,f.progress),base=263,pinY=244+f.zoom
 oval('#af8f64',392,base+6,rx,ry)
 oval('#dec097',392,base,rx,ry)
 line('#b89b73',2,`M${392-rx*.65} ${base+ry*.52}q52 9 ${rx*1.29} 0`)
 group(392,pinY-8,0,()=>{
  line('#926e53',12,'M-74 0H75');box('#b08057',-54,-14,108,27,11)
  fill('#c09065','M-51-6Q0-16 52-8v12q-55 7-104 0Z')
  const shaft1=sin(f.theta)*8
  const shaft2=sin(f.theta+2.6)*8
  line('#886649',1.8,`M-49 ${shaft1.toFixed(2)}h97m-97 ${(shaft2-shaft1).toFixed(2)}h97`)
  oval('#9f7451',51,0,6.1,12)
 })
 finger(p,...f.left,-.56);finger(p,...f.right,-.92)
}
function kitchenPot(p,x,y,liquid='#9ba995'){
 const {group,fill,line,oval,box}=p
 group(x,y,0,()=>{
  box('#69746a',-121,68,242,21,5);box('#c5b79c',-125,85,250,12,3)
  oval('#6d756b',0,72,96,19);line('#9b9a81',2,'M-88 80q93 18 173 0')
  const a='M-103 19h-30v17h34m201-17h31v17h-33'
  line(potInk,9,a);line('#94a699',4,a)
  fill('#81988d',wok);line(potInk,2.85,wok)
  oval(liquid,0,9,102,28);line(potInk,2.2,liquidArc)
  line('#aebeb1',2.65,'M-67 62q68 17 133 0')
 })
}
function stirring(p,f){
 const {group,fill,line,mask,oval}=p
 const {kind,bowl:pos,spoon,lag,progress}=f,stir=kind==='stir'
 if(stir)kitchenPot(p,...pos,'#a9a787');else bowl(p,...pos,'#d3ad83')
 group(...pos,0,()=>{
  mask(liquidArc,()=>{
   if(!stir){
    const o=k(progress,.06,.98),sw=f.theta*.48
    p.fade(1-o*.75,()=>group(0,9,sw,()=>{
     fill('#ab7961','M-104-10q42-12 106-14 44-2 95 14 21 19 16 46-33-21-104-14-53 11-119 1Z')
     fill('#dfbd89','M-100 23q45-29 85-18l55 15q38 8 79-18v27H-100Z')
    }))
    p.fade(o*.81,()=>oval('#bf9375',0,9,103,28))
   }
   const x=lag[0]-pos[0],y=lag[1]-pos[1]
   line(stir?'#cfcc9f':'#e4b990',3.3,`M${(x-29).toFixed(2)} ${(y+2).toFixed(2)}q24-13 52-3-19 12-39 7`)
  })
 })
 const [x,y]=f.right,[u,v]=spoon
 const shaft=`M${xy([x+6,y-26])}L${xy([u,v-4])}`
 if(stir){line('#795c46',11,shaft);line('#a4815b',7,shaft);oval('#97774f',u,v-3,15,6,-.35)}
 else{
  line('#8b8870',7,shaft)
  for(const a of [-.9,0,.9])line('#bdbfa7',1.7,`M${xy([u,v-28])}q${16*a} 25 1 27-12-3-1-27`)
 }
 finger(p,...f.left,-.51);finger(p,...f.right,-1.08)
}
function boiling(p,f){
 const {group,line,oval}=p,hard=f.kind==='boil'
 kitchenPot(p,...f.bowl,'#a8b5a0')
 group(...f.bowl,0,()=>{
  for(const b of f.bubbles){
   p.fade(Math.min(1,.62+b.life),()=>{
    oval('#d3dcc0',b.x,b.y,b.r,b.r*.52)
    line(hard?'#78978a':'#546c60',hard?1.75:2.0,`M${xy([b.x-b.r,b.y])}q${(b.r*.92).toFixed(2)} ${(-b.r*.96).toFixed(2)} ${(b.r*1.92).toFixed(2)} 0`)
   })
  }
  for(let i=0;i<(hard?5:2);i++){
   const x= -68+i*(hard?32:128),y=-10-((f.t*36+(i*15))%52)
   p.fade((1-(Math.abs(y)/70))*.82,()=>line('#ecdec1',hard?3:2,`M${x} ${y}Q${x-13} ${y-9} ${x} ${y-17}t3-17`))
  }
 })
 finger(p,...f.left,-.46);finger(p,...f.right,.5)
}
function draw(p,t,kind){
 stoveRoom(p)
 const f=kitchen33Pose(kind,t)
 actor(p,f)
 if(kind==='grate')grate(p,f)
 else if(kind==='mash')mash(p,f)
 else if(kind==='peel')peel(p,f)
 else if(kind==='roll')roll(p,f)
 else if(kind==='mix'||kind==='stir')stirring(p,f)
 else boiling(p,f)
}
function scene(kind,duration,poster){
 return {id:`kitchen33-${kind}`,poster,duration,draw:(p,t)=>{
  draw(p,t,kind)
  p.fade((1-k(t,0,.15)+k(t,duration-.30,duration-.06))*.9,()=>p.box(paper,0,0,W,H))
 }}
}
export const kitchen33Motion={
 grate:scene('grate',4.15,2.07),mash:scene('mash',4.24,2.68),mix:scene('mix',4.47,2.04),
 peel:scene('peel',4.18,2.32),'roll (action)':scene('roll',4.19,2.60),
 stir:scene('stir',4.47,2.21),boil:scene('boil',4.13,1.68),simmer:scene('simmer',4.13,1.61)
}
