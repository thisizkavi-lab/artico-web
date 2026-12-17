import {W,H,TAU,ease,mix,clip01,rng} from '../routine04/ink.js'
const ink='#466056',sage='#8ca995',moss='#688777',paper='#efe9d4',wood='#b8a387',wall='#dce4d1',
 blue='#7b9da8',water='#9dbecc',ice='#a7cdd5',iceLight='#dcebed',clay='#b88472',iron='#596965'
const grain=Array.from({length:34},()=>[0,0,0])
const rand=rng(782);for(const a of grain){a[0]=rand();a[1]=rand();a[2]=rand()}
const transition=(t,a,b)=>ease((t-a)/(b-a))
function label(p,t,x=304,y=362,s=20,color=ink,w=670){
 const c=p.c;c.font=w+' '+s+'px system-ui,sans-serif';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)
}
function note(p,t){p.box(paper,0,334,W,50);label(p,t)}
function room(p){
 p.box(wall,0,0,W,H);p.box('#c9d1b9',0,292,W,42);p.box(wood,0,292,W,3)
}
function dashed(p,c,w,d){
 p.c.save();p.c.setLineDash([8,7]);p.line(c,w,d);p.c.restore()
}
const glassShape='M161 115L181 287Q302 303 426 287L447 115Z'
function glass(p,fillY,draw,ref=null){
 p.box('#c3d1c2',161,115,286,173,11)
 p.mask(glassShape,()=>{
  p.box('#d8e4d8',153,105,302,190)
  p.box(water,151,fillY,301,300-fillY)
  p.line(blue,3,`M163 ${fillY}Q300 ${fillY-3} 447 ${fillY}`)
  draw?.()
  if(ref!==null)dashed(p,ink,2,`M163 ${ref}H445`)
 })
 p.line(ink,3.2,glassShape);p.oval(paper,304,115,143,9);p.line(blue,2.6,'M162 115Q304 97 447 115')
 p.line(moss,1.2,'M192 138l10 126m220-125-12 129')
}
export function dissolve78(t){
 const u=transition(t,.69,3.55),sweep=TAU*.92*t,L=164
 return {u,sweep,L,display:1-u}
}
function dissolve(p,t){
 const s=dissolve78(t);room(p)
 glass(p,s.L,()=>{
  const mixup=Math.sin(Math.PI*s.u),ve=-62*mixup;
  for(const [a,b,c] of grain){
   const alpha=clip01(1-s.u*(1+c*.7)),x=221+169*a+35*Math.sin(s.sweep+a*TAU)*mixup,
    y=267-9*b+ve-19*c*mixup
   p.fade(alpha,()=>p.oval(a>.5?'#9b7858':'#bb946d',x,y,2.7+c*2.05))
  }
  const x=305+24*Math.cos(s.sweep);p.line(iron,5.3,`M${x-8} 107l${15-15*Math.cos(s.sweep)} 133`)
  if(s.u>0&&s.u<.98)p.fade(.52,()=>p.line(paper,3,'M233 233q51 22 109-4m-101 11q33 15 75 7'))
 })
 label(p,'Same water level',471,165,13)
 note(p,s.u<.989?'Grains spread through the water':'No visible grains remain; the waterline stays')
}
export function evaporation78(t){
 const u=transition(t,.73,4.28)
 return {u,L:mix(156,239,u),reference:156}
}
function evaporate(p,t){
 const s=evaporation78(t);room(p)
 glass(p,s.L,null,s.reference)
 if(s.u>0)for(const [a,b,c] of grain.slice(0,16)){
  const q=(t*.52+a)%1,x=195+219*b+Math.sin(q*TAU+c*5)*8,y=s.L-15-q*135
  p.fade(.5*Math.sin(Math.PI*q),()=>p.oval(moss,x,y,2.8))
 }
 label(p,'Start level',484,155,13)
 p.line(wood,1.8,`M442 156h11m-8 ${s.L-156}h9`)
 note(p,s.u<.21?'Start with water in the dish':'Water goes into the air; the level drops')
}
export function freeze78(t){
 const freeze=transition(t,.47,2.65),lift=transition(t,2.78,4.18)
 return {freeze,lift,held:freeze>.98&&lift>.81}
}
function tray(p){
 p.fill(blue,'M133 167h294l50 77-49 34H178l-48-33Z')
 p.fill('#abc0b7','M138 174h283l38 63H173Z')
}
function cube(p,x,y,r,g=ice){
 p.group(x,y,0,()=>{
  p.fill(g,`M${-r} 0l${r} ${-r*.47} ${r} ${r*.47}v${r*.88}l${-r} ${r*.52} ${-r} ${-r*.52}Z`)
  p.fill(iceLight,`M${-r} 0 0 ${-r*.47} ${r} 0 0 ${r*.48}Z`)
  p.fill('#8cb6c3',`M0 ${r*.47}l${r} ${-r*.47}v${r*.88}l${-r} ${r*.52}Z`)
  p.line('#60838d',2.1,`M${-r} 0l${r} ${-r*.47} ${r} ${r*.47}v${r*.88}l${-r} ${r*.52} ${-r} ${-r*.52}Z`)
 })
}
function freeze(p,t){
 const s=freeze78(t);room(p);tray(p)
 const positions=[[195,187],[284,187],[373,187],[222,226],[310,226],[398,226]]
 positions.forEach(([x,y],i)=>{
  const well=(radius,depth)=>`M${x-radius} ${y}l${radius}-${depth} ${radius} ${depth}-${radius} ${depth}Z`
  p.fill(ink,well(32,15))
  p.fade(1-s.freeze,()=>{
   p.fill(water,well(28,12))
   p.line(iceLight,1.7,`M${x-13} ${y+2}q7-4 15 0t11 0`)
  })
  if(i===2&&s.lift>.07){
   const cx=x-20*s.lift,cy=y-4-94*s.lift
   p.fade(ease(s.lift*3.8),()=>{
    p.fill('#c39a80',`M${cx+27} ${cy+5}q-11-4-6-9 10-6 20-5l25 3 24-11 35-5 11 17-41 12-31 1-16 11-16-1Z`)
   })
  }
  p.fade(s.freeze,()=>cube(p,x-(i===2?20:0)*s.lift,y-4-(i===2?94:4)*s.lift,28))
 })
 note(p,s.freeze<.70?'The tray contains liquid water':s.lift<.55?'The water becomes solid in its molds':'A lifted piece keeps the shape of its mold')
}
export function melt78(t){
 const u=transition(t,.44,4.13)
 return {u,size:mix(63,8,u),puddle:mix(46,164,u),base:267}
}
function melt(p,t){
 const s=melt78(t);room(p)
 p.oval(water,304,266,s.puddle,21+9*s.u)
 p.oval(iceLight,304-12*s.u,265,s.puddle*.65,6.2)
 if(s.u<.995)cube(p,305,s.base-s.size*1.18,s.size)
 p.line(iceLight,2.7,`M${304-s.puddle*.65} 273q${s.puddle*.60} 9 ${s.puddle*1.24} 0`)
 note(p,s.u<.41?'The solid ice cube starts to shrink':'The remaining solid shrinks; liquid spreads')
}
export function sink78(t){
 const u=transition(t,.6,2.95),L=165,y=mix(127,271,u)
 return {u,L,y,under:y-14>L,bottom:y>=269}
}
function stone(p,x,y,c=iron){
 p.group(x,y,0,()=>{
  p.fill(c,'M-24 3-17-10-7-17l17 1 11 7 5 14-13 10h-28Z')
  p.line('#8c9991',2.3,'M-16 1l9-9 13 1')
 })
}
function sink(p,t){
 const s=sink78(t);room(p)
 glass(p,s.L,()=>{
  stone(p,305,s.y,s.under?'#5f7574':iron)
  if(s.y>s.L-12&&s.y<s.L+23)p.fade(.64,()=>p.line(paper,2.5,'M257 173q16-8 32-1m31 0q16-7 33 1'))
 })
 if(s.y-17<119)p.mask('M256 89h100v30H256Z',()=>stone(p,305,s.y))
 if(s.bottom)p.fade(.57,()=>p.oval(iron,304,285,34,4))
 note(p,s.bottom?'The stone comes to rest at the bottom':s.under?'The stone moves below the surface':'The stone crosses the waterline')
}
export function magnet78(repel,t){
 const flip=repel?transition(t,.42,1.84):0,ready=repel?1.99:.64
 const u=transition(t,ready,repel?4.03:3.37),gap=repel?mix(36,221,u):mix(181,19,u),w=107
 const left=304-gap/2-w/2,right=304+gap/2+w/2
 return {u,gap,flip,left,right,w,opposite:flip<.5,free:t>=ready}
}
function bar(p,x,y,w,flip=false,scale=1){
 p.group(x,y,0,()=>{
  const cL=flip?clay:blue,cR=flip?blue:clay
  p.box(cL,-w/2,-22,w/2+1,44,3);p.box(cR,0,-22,w/2,44,3)
  p.line(ink,1.9,`M${-w/2} -22h${w}v44H${-w/2}Z`)
  if(scale>.34){textN(p,flip?'N':'S',-w*.27);textN(p,flip?'S':'N',w*.27)}
 },scale,1)
}
function textN(p,t,x){label(p,t,x,0,19,'#fff6df',740)}
function magnet(p,t,repel){
 const s=magnet78(repel,t),y=181;room(p)
 p.box('#b4c3ad',97,235,414,15,5);p.line('#879a84',2,'M109 242h391')
 for(const x of [s.left,s.right]){
  p.box(wood,x-35,208,70,16,5);p.oval(ink,x-22,230,6,6);p.oval(ink,x+22,230,6,6)
 }
 bar(p,s.left,y,s.w)
 const rotated=repel&&s.flip>.5
 bar(p,s.right,y,s.w,rotated,repel?Math.max(.16,Math.abs(Math.cos(Math.PI*s.flip))):1)
 const l=s.left+s.w/2,r=s.right-s.w/2
 if(s.free){
  p.line(moss,2.3,`M${l+4} 143h${Math.max(4,r-l-8)}`)
  label(p,repel?'Gap gets wider':'Gap gets smaller',304,123,17)
 }else{
  p.box(wood,291,216,25,22,3)
  label(p,repel?'Turn the right magnet':'Held apart at first',304,119,17)
 }
 note(p,repel?(s.opposite?'Turn one magnet before letting go':'Same poles face; the magnets move apart'):
  s.free?'Opposite poles face; the magnets move closer':'Opposite poles are facing each other')
}
export const science78Motion=Object.freeze({
 dissolve:{id:'science78-dissolve',duration:5.07,poster:1.93,draw:dissolve},
 evaporate:{id:'science78-evaporate',duration:5.60,poster:3.15,draw:evaporate},
 freeze:{id:'science78-freeze',duration:5.53,poster:3.85,draw:freeze},
 melt:{id:'science78-melt',duration:5.38,poster:2.75,draw:melt},
 'sink (action)':{id:'science78-sink',duration:4.80,poster:2.14,draw:sink},
 attract:{id:'science78-attract',duration:4.90,poster:1.76,draw:(p,t)=>magnet(p,t,false)},
 repel:{id:'science78-repel',duration:5.38,poster:3.26,draw:(p,t)=>magnet(p,t,true)},
})
