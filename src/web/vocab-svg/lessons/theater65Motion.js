import {W,H,TAU,cos,sin,ease,mix} from '../routine04/ink.js'

const ink='#4e574c',green='#78988a',blue='#7992a0',dark='#556d63',clay='#a97268',warm='#c1a683',
 skin='#c29277',pale='#d6b087',paper='#ede9d3',shade='#b59f83',deep='#80695d'
export const encoreTiming65=Object.freeze({bow:[.53,.91,1.31],leave:[1.44,2.24],wait:[2.24,2.83],return:[2.83,3.76],extra:4.12})
export function encorePose65(t){
 const e=encoreTiming65
 const left=ease((t-e.leave[0])/(e.leave[1]-e.leave[0]))
 const ret=ease((t-e.return[0])/(e.return[1]-e.return[0]))
 const bow=.83*ease((t-e.bow[0])/(e.bow[1]-e.bow[0]))*(1-ease((t-e.bow[1])/(e.bow[2]-e.bow[1])))
 const x=mix(mix(304,540,left),304,ret)
 const walking=(left>0&&left<1)||(ret>0&&ret<1)
 return {x,bow,walking,offstage:t>=e.wait[0]&&t<e.wait[1],extra:t>=e.extra,phase:ret>0?x/24+1:x/24,applaud:t>=.59}
}
const seats=[{x:102,y:267,wait:1.23,color:blue,tone:'#d4a987'},{x:205,y:267,wait:1.50,color:green,tone:'#b98872'},{x:307,y:267,wait:1.70,color:clay,tone:'#cb9d7a'},{x:411,y:267,wait:1.47,color:green,tone:'#99755f'},{x:512,y:267,wait:1.85,color:blue,tone:'#d09f83'}]
export const riseDelay65=Object.freeze(seats.map(s=>s.wait))
export function risePose65(t,i){
 const s=seats[i]
 const rise=ease((t-s.wait)/.67)
 const clef=cos(TAU*(t*2.11+i*.14))
 const gap=13+21*(clef*.5+.5)
 return {...s,rise,gap,headY:s.y-107-48*rise,hipsY:s.y-44-42*rise,feetY:s.y+1,contact:gap<15}
}
function label(p,t,x,y,size=20,fontWeight=650,color=ink){
 const c=p.c;c.font=fontWeight+' '+size+'px system-ui,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;c.fillText(t,x,y)
}
function eventBar(p,entries,state){
 p.box('#e8e1c9',0,309,W,75)
 for(const [i,t] of entries.entries()){
  const x=53+i*174,active=state===i
  p.box(active?'#c7d2b8':'#e3e4d1',x,329,154,33,7)
  if(active)p.box(dark,x+12,342,8,8,4)
  label(p,t,x+77+(active?3:0),346,17,active?690:550)
 }
}
function stage(p){
 p.box(p.grad(0,0,W,H,'#e3e3d0','#ccd7c5'),0,0,W,H)
 p.box('#af9c86',36,28,536,263,12)
 p.box('#d7dbc7',49,39,510,224,8)
 p.fill('#dbcba9','M99 247 151 61h305l48 186Z')
 p.fill('#dfd4b6','M233 56h143l44 190H187Z')
 p.box('#c0a58a',49,240,510,53)
 p.line('#a38e77',2,'M49 255h510m-510 15h510m-510 15h510')
}
function wings(p){
 p.fill(clay,'M41 30h80q3 89-25 158l13 64H43Zm526 0h-80q-3 89 25 158l-13 64h68Z')
 p.fill('#8f645b','M48 44h18l3 203H47Zm495 0h18v203h-23Z')
 p.line('#d6b398',2.1,'M83 48q18 96-9 145l12 54m439-199q-18 96 9 145l-12 54')
 p.fill(clay,'M40 30h529v31q-63 22-132 1-66 25-133 1-66 24-133 0-66 21-131-2Z')
 p.line('#d0a890',2,'M49 61q63 19 122 0 67 24 133 1 68 23 132 0 59 18 122 0')
}
function actor(p,t,s){
 const stride=s.walking?sin(s.phase*1.7):0,step=Math.abs(stride)*12
 const hipsY=212-(s.walking?step*.18:0)
 const foot1=s.x-13+15*stride,foot2=s.x+13-15*stride
 p.oval('#a9947855',s.x,260,37,7)
 p.line(dark,15,`M${s.x-8} ${hipsY}l-5 22 ${foot1-s.x+13} ${18-(stride<0?step:0)}M${s.x+9} ${hipsY}l4 22 ${foot2-s.x-13} ${18-(stride>0?step:0)}`)
 p.line(ink,7,`M${foot1-5} ${255-(stride<0?step:0)}h12m${foot2-foot1-1} ${(stride<0?step:0)-(stride>0?step:0)}h12`)
 p.group(s.x,hipsY,s.bow,()=>{
  p.fill(blue,'M-25 0l6-65q10-13 19-12 14 0 21 12l7 63Z')
  p.line('#c7d2c0',2.2,'M-2-69l4 54')
  p.oval(skin,0,-92,16,22)
  p.fill(ink,'M-15-90q-9-23 11-26 25-3 22 18l-6 7-3-10q-12 5-22 5Z')
  p.line(ink,1.3,'M-2-91h2m7-2h1m-6 12 5-2')
  if(s.extra){
   const dy=sin((t-4.12)*16)*4
   p.line(blue,13,`M16-62l14 16-7 ${-36+dy}`)
   p.oval(pale,24,-80+dy,5,6)
   p.line(ink,4.1,`M25 ${-80+dy}l-12-5`)
   p.oval('#a0a89d',12,-86+dy,5,4)
   p.line(deep,2,`M26 ${-103+dy}l8-7m-8 15h11`)
  }else{
   p.line(blue,14,`M-17-65l-8 23 ${11+stride*7} 21m31-45 8 20 ${-8-stride*6} 22`)
   p.oval(skin,-14+stride*7,-21,5.5,7)
   p.oval(skin,17-stride*6,-23,5.5,7)
  }
 })
}
function audienceSilhouette(p,t,active){
 for(const [i,x] of [55,120,181,246,362,426,488,552].entries()){
  const y=295-(i%2)*5,d=active?7+8*(sin(t*14+i)*.5+.5):22
  p.oval('#6f8171',x,y,11,13)
  p.fill('#6f8171',`M${x-17} 310q1-18 17-16 16-2 17 16Z`)
  if(active){
   p.line(deep,3,`M${x-12} 304l${12-d} -20m${2*d} 0 ${12-d} 20`)
   p.oval(skin,x-d,y-13,2.4,4);p.oval(skin,x+d,y-13,2.4,4)
  }
 }
}
function encore(p,t){
 const s=encorePose65(t)
 stage(p)
 p.mask('M91 62h426v233H91Z',()=>{if(!s.offstage)actor(p,t,s)})
 wings(p);audienceSilhouette(p,t,s.applaud)
 eventBar(p,['A bow','Leaves the stage','One extra song'],t<1.44?0:t<3.76?1:2)
}
function viewer(p,t,i){
 const s=risePose65(t,i),x=s.x,y=s.y,hip=s.hipsY,head=s.headY
 p.box('#a37768',x-31,y-61,62,47,8)
 p.box('#bf8e78',x-34,y-26,68,11,5)
 p.line(deep,4,`M${x-26} ${y-18}l-4 21m56-21 4 21`)
 const knee=14+11*(1-s.rise),ky=mix(hip+15,y-7,.39)
 p.line('#625c55',12,`M${x-11} ${hip}L${x-knee} ${ky} ${x-13} ${s.feetY}M${x+12} ${hip}L${x+knee} ${ky} ${x+14} ${s.feetY}`)
 p.line(ink,6,`M${x-18} ${s.feetY+2}h13m12 0h13`)
 p.fill(s.color,`M${x-31} ${hip}l7 ${head-hip+23}q11-12 24-12 14 0 25 12l8 ${hip-head-23}Z`)
 p.oval(s.tone,x,head,16,19)
 if(i!==1)p.fill(ink,`M${x-15} ${head+2}q-6-17 5-20 7-8 18-2 10 6 8 14l-5 4-4-10q-14 5-22 5Z`)
 if(i===1)p.fill(ink,`M${x-16} ${head+3}q-6-26 13-26 19-5 21 15l-7 7-3-14q-11 9-22 10Z`)
 p.line(ink,1.2,`M${x-6} ${head+1}h2m9 0h2m-7 6 3-1`)
 const wristY=head+42
 for(const side of [-1,1]){
  const outer=x+side*33,wrist=x+side*s.gap
  p.line(s.color,12,`M${x+side*21} ${head+23}L${outer} ${head+54}`)
  p.line(s.tone,9,`M${outer} ${head+54}l${wrist-outer} -11`)
  p.oval(s.tone,wrist,wristY,13,7,side*-.32)
 }
 if(s.contact)p.line('#a46855',1.9,`M${x-9} ${wristY-11}l-5-6m14 4v-9m9 11 5-6`)
}
function ovation(p,t){
 p.box(p.grad(0,0,W,H,'#e7e6d2','#cbd7c2'),0,0,W,H)
 p.box('#d6d8c0',37,25,534,263,12)
 p.box('#baa489',49,200,510,94)
 p.line('#a7957c',2,'M49 269h510m-510 17h510')
 p.line('#a6aa94',2,'M64 49h477')
 for(let i=0;i<seats.length;i++)viewer(p,t,i)
 eventBar(p,['Clap seated','Rise from the seat','Clap standing'],t<1.23?0:t<2.52?1:2)
}
export const theater65Motion=Object.freeze({
 encore:{id:'theater65-encore',duration:5.84,poster:4.50,draw:encore},
 'standing ovation':{id:'theater65-ovation',duration:5.55,poster:1.99,draw:ovation},
})
