import {W,H,PI,sin,cos,mod,mix} from '../routine04/ink.js'
import {floor59 as floor,span59 as S,blend59 as B,shift59 as P,joint59,jumpCamera59,run59Pose,crawl59Pose,climb59Pose,jump59Pose,fall59Pose,chair59Pose,wind59Pose,ball59Pose,lift59Pose,door59Pose,cart59Pose,shake59Pose} from './actions59Geometry.js'

const ink='#384e47',linen='#e8e7d6',chalk='#efedda',sage='#c2ceb5',mint='#a0b39b',
 olive='#849b85',teal='#628982',deep='#526c68',smoke='#6d827e',skin='#b9896e',bright='#d0a58a',
 black='#586c60',blue='#809fa7',gold='#c8a979',wood='#a78d70',clay='#aa7870',russet='#966657'
const poly=(a)=>a.map((pt,i)=>(i?'L':'M')+pt.join(' ')).join('')+'Z'
const path=(a)=>a.map((pt,i)=>(i?'L':'M')+pt.join(' ')).join('')
export function studio59(p,mode='gym'){
 p.box(p.grad(0,0,W,H,mode==='out'?'#dce9da':linen,mode==='out'?'#cad9bf':'#dadcc8'),0,0,W,H)
 if(mode==='out'){
  p.oval('#efead0',109,103,35)
  p.fill('#b9cab2','M0 263q116-39 223-13 108-43 239-12 60-13 146-8v110H0Z')
  p.fill('#a3ba9e','M0 287q113-26 252-14 156 10 356-12v84H0Z')
  p.box('#b8bb9f',0,floor,W,26)
 }else{
  p.box('#ced6be',72,56,116,113,7)
  p.box('#e4e8d1',79,63,102,98,5)
  p.line('#c1cdb3',3.25,'M130 63v98m-51-50h102')
  p.box(mode==='court'?'#c9b49b':'#c8c0a3',0,floor,W,29)
  if(mode==='court')p.line('#ecdfc4',2.5,'M18 326h244m124-1h211')
 }
 p.line('#9cad93',2,`M0 ${floor}h608`)
}
function copy(p,text){
 p.box('#e4debf',0,348,W,36)
 const c=p.c;c.fillStyle=ink;c.font='650 25px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,304,366)
}
function toe(p,pt,col=ink,d=1){
 const [x,y]=pt;p.fill(col,`M${x-9} ${y-16}q12 5 19 3l${12*d} 8-5 5h-29Z`)
}
function limb(p,a,j,b,w,col){
 p.line('#60766d',w+2.8,path([a,j,b]))
 p.line(col,w,path([a,j,b]))
 p.oval(col,...j,w*.38)
}
export function rig59(p,s,{tone=teal,shoes=true,kneeBend=-1}={}){
 const [x,y]=s.hip,angle=s.lean,up=[sin(angle),-cos(angle)],across=[cos(angle),sin(angle)]
 const R=(back,along)=>[x+up[0]*along+across[0]*back,y+up[1]*along+across[1]*back]
 const shoulder=R(0,72), head=R(6,110), far=R(-11,67),hands=s.hands
 const a0=R(-7,0),a1=R(10,1),legs=s.feet
 const sh0=[far[0]-2,far[1]+4],sh1=[shoulder[0]+4,shoulder[1]]
 const ankles=legs.map((f)=>P(f,-2,shoes?-10:-8))
 const joints=s.knees??[joint59(a0,ankles[0],73,68,kneeBend),joint59(a1,ankles[1],73,68,kneeBend)]
 p.oval('#667e6538',x+(legs[0][0]+legs[1][0]-2*x)*.55,floor+2,71,7)
 limb(p,a0,joints[0],ankles[0],17,'#778e85')
 limb(p,a1,joints[1],ankles[1],19,deep)
 if(shoes){toe(p,legs[0],'#5b776c');toe(p,legs[1],ink)}
 const e0=joint59(sh0,hands[0],53,57,1),e1=joint59(sh1,hands[1],58,61,-1)
 limb(p,sh0,e0,hands[0],12,skin)
 p.fill(tone,poly([R(-16,-9),R(-24,58),R(-17,76),R(16,76),R(23,61),R(19,-7),R(8,-14)]))
 p.line('#57726a',1.9,poly([R(-16,-9),R(-24,58),R(-17,76),R(16,76),R(23,61),R(19,-7),R(8,-14)]))
 p.line(bright,18,path([R(4,73),R(4,98)]))
 p.group(...head,angle*.62,()=>{
  p.oval(skin,1,0,22,25)
  p.fill('#596b5e','M-18 7Q-34-24-13-29q20-10 31 11l-9 7-6-4-13 7-4 17Z')
  p.oval(bright,-11,5,5.5,7)
  p.fill(skin,'M18-5 26 3 18 10Z')
  p.oval(ink,11,-3,2.7);p.line('#835c50',1.55,'M14 12q6 1 8-1')
 })
 limb(p,sh1,e1,hands[1],15,bright)
 p.oval(skin,...hands[0],8.2,6.8);p.oval(bright,...hands[1],8.5,7.1)
}

function climb(p,t){
 const s=climb59Pose(t)
 studio59(p)
 p.box('#d5d5bc',388,40,220,275)
 p.line('#b9c5ab',2,'M417 47v262m57-253v259m48-258v258m49-258v258')
 p.line('#786f59',14,'M349 54v262m60-262v262')
 p.line('#ac9775',8,'M349 54v262m60-262v262')
 for(const y of s.rungs){p.line('#81755c',11,`M348 ${y}h59`);p.line('#b7a07d',4,`M350 ${y-2}h57`)}
 rig59(p,s,{tone:teal})
 copy(p,t<1.25?'A hand finds a higher rung':'Hands and feet alternate as the body rises')
}
function crawl(p,t){
 const s=crawl59Pose(t)
 studio59(p)
 p.box('#b3b898',72,319,474,10,6)
 rig59(p,s,{tone:teal})
 copy(p,'Stay low: opposite hand and knee advance')
}
function jump(p,t){
 const s=jump59Pose(t)
 studio59(p,'out')
 p.line('#758c77',2.2,'M134 316h380')
 const k=jumpCamera59
 p.group(k.tx,k.ty,0,()=>rig59(p,s,{tone:teal}),k.scale)
 copy(p,s.arcPx>9?'Both feet leave the ground':s.sink>14?(t<1.3?'Knees bend before takeoff':'Knees bend as both feet land'):'Feet start together on the ground')
}
function fall(p,t){
 const s=fall59Pose(t)
 studio59(p)
 p.box('#93a998',263,s.matTop,282,15,7)
 p.line('#b7c5ab',2,'M272 312h257')
 rig59(p,s,{tone:clay})
 copy(p,s.settle>.5?'The mat supports the landing':s.drop>.12?'Body drops without pushing off':'Balance slips before the drop')
}
function chair(p,t,up){
 const s=chair59Pose(t,up)
 studio59(p)
 p.line('#856f57',12,'M216 170v147m65-75v75')
 p.line('#af9874',7,'M216 170v147m65-75v75')
 p.box('#b69b78',205,164,13,70,4)
 p.box('#aa9272',211,s.seat[1],88,12,5)
 p.line('#c5ae8e',2.8,`M216 ${s.seat[1]+2}h76`)
 rig59(p,s,{tone:up?teal:blue})
 copy(p,s.down>.96?'Hips are supported by the same seat':s.down<.05?'Both feet flat; the legs are straight':up?'Hips rise and the knees straighten':'Hips move back and down; feet stay planted')
}
function blow(p,t){
 const s=wind59Pose(t)
 studio59(p)
 p.fill(teal,'M105 316q20-73 83-109 53-17 109 51l17 58Z')
 p.line(bright,30,'M191 186q4 34-11 60')
 p.oval(skin,182,132,46,60)
 p.fill('#53675e','M151 174q-38-44-13-82 19-40 62-23 24 9 30 37-30-9-45 9-14 9-25 8l-9 51Z')
 p.fill(skin,'M220 118q12 6 14 17l17 8-2 12-18 2q-3 39-37 37Z')
 p.oval(bright,166,143,10,13);p.oval(ink,220,116,3.8)
 p.oval(russet,...s.mouth,6,2.75+2*s.w)
 p.line('#8d7b63',11,'M425 160v119m-18 0h34')
 if(s.w>.055){
  for(let i=0;i<4;i++){
   const r=mod(s.phase*.86+i*.245,1),x=252+164*r,y=150+sin(r*PI)*(i-1.5)*19
   p.fade(s.w*(1-.53*r),()=>p.line('#7e9f98',3.2,`M${x} ${y}q12-5 21 1`))
  }
 }
 p.group(...s.pin,s.rotation,()=>{
  for(const [i,c] of [gold,teal,clay,blue].entries())p.group(0,0,i*PI*.5,()=>p.fill(c,'M0 0Q-37-15-26-55l31 17Z'))
  p.oval('#eadfc8',0,0,9);p.oval(ink,0,0,3.3)
 })
 copy(p,s.w>.15?'Breath from the mouth turns the blades':s.phase<1?'The pinwheel is still before the breath':'The pinwheel coasts to a stop')
}
function sportBall(p,x,y,r,kind){
 p.oval('#7d976f42',x,floor+1,r*1.2,4)
 p.oval(kind==='kick'?'#e5e2d3':gold,x,y,r)
 if(kind==='kick'){
  p.fill(ink,`M${x-3} ${y-7}l8 1 5 7-6 7-9-3-3-7Z`)
  p.line(ink,1.5,`M${x-8} ${y-2}l-7-4m24 5 6-2m-11 10-1 7`)
 }else{
  p.line('#a48261',2,`M${x-r+3} ${y-2}q${r} 4 ${r*1.68} -4m-${r*1.08} -${r*.61}q11 13 1 ${r*1.56}`)
 }
}
function sport(p,t,kind){
 const s=ball59Pose(t,kind)
 studio59(p,'court')
 if(kind==='kick'){
  p.line('#f5e8c8',2.8,'M0 309h607')
  p.line('#b0b096',3,'M528 200h38v118m-38-119v120')
 }
 if(kind==='hit'){
  p.line('#909c88',2.3,'M472 184v133m94-133v133m-90-125h86m-86 9h86m-86 9h86m-78-24v25m17-25v25m17-25v25m17-25v25m17-25v25')
 }
 if(kind==='catch'&&s.held)sportBall(p,...s.ball,s.r,kind)
 rig59(p,s,{tone:kind==='hit'?clay:teal})
 if(kind!=='catch'||!s.held)sportBall(p,...s.ball,s.r,kind)
 const contact=Math.abs(t-s.event)<.10
 if(contact){
  p.line('#9d7258',2.4,`M${s.ball[0]-17} ${s.ball[1]-17}l-6-5m17 0-3-6m20 12 5-3`)
 }
 const notes={
  kick:t<s.event-.07?'One foot plants while the other swings':contact?'The moving foot contacts the ball':'The ball travels after foot contact',
  hit:t<s.event-.07?'The hand moves toward the incoming ball':contact?'One contact changes the ball’s direction':'The ball goes back over the net',
  catch:s.held?'The ball stays between the hands':'The hands get ready for the incoming ball',
  throw:s.held?'The hand carries the ball into the throw':contact?'The ball leaves the fingertips':'The hand follows through; the ball travels',
 }
 copy(p,notes[kind])
}
function crate(p,x,y){
 p.box(wood,x-57,y-30,114,60,4)
 p.line('#826d58',2.5,`M${x-57} ${y-9}h114m-114 20h114m-107-32 99 45m0-45-99 45`)
 p.box('#655e4c',x-54,y-2,22,9,3);p.box('#655e4c',x-26,y+12,22,9,3)
}
function lift(p,t){
 const s=lift59Pose(t)
 studio59(p)
 crate(p,...s.box)
 rig59(p,s,{tone:teal})
 copy(p,s.up>.55?'The box rises with the hands':s.up>.03?'The box leaves its support':'Hands reach the box while it rests')
}
function door(p,t,close){
 const s=door59Pose(t,close),[[x,y],[fx,fy],h]=[s.hinge,s.far,s.height]
 studio59(p)
 p.box('#8e9278',x-11,y-8,153,h+13,3)
 p.box('#c1d0b8',x-1,y+1,135,h)
 p.line('#b4aa8d',9,`M${x-4} ${y+h+4}h145`)
 p.fill('#afa486',poly([[x,y+h],[x+129,y+h],[fx,fy+h],[x+4,y+h+21]]))
 p.fill(wood,poly([[x,y],[fx,fy],[fx,fy+h],[x,y+h]]))
 p.line('#755f4a',2.9,poly([[x,y],[fx,fy],[fx,fy+h],[x,y+h]]))
 for(const yy of [30,132]){
  const left=P([x,y],10,yy),right=P([fx,fy],-8,yy)
  p.fill('#bfa17c',poly([left,right,P(right,0,61),P(left,0,61)]))
  p.line('#957755',1.7,poly([left,right,P(right,0,61),P(left,0,61)]))
 }
 p.oval('#655f4f',...s.handle,7)
 rig59(p,s,{tone:close?clay:teal})
 p.line('#8c8065',2.1,`M${x} ${y+10}v${h-16}`)
 copy(p,close?s.gap<3?'The door sits flush again':'The door swings back and the gap narrows':s.gap<3?'The door starts flush with the frame':'The door swings on one hinge; the gap widens')
}
function cart(p,t,pull){
 const s=cart59Pose(t,pull)
 studio59(p)
 p.line('#736c59',11,`M${s.handle.join(' ')}l48 63h124`)
 p.box(wood,s.x,206,128,58,5)
 p.line('#88785f',2.4,`M${s.x+4} 224h119m-119 20h119`)
 for(const x of s.wheels){
  p.oval('#596d63',x,s.wheelY,s.wheelR)
  p.oval('#a1aa8a',x,s.wheelY,s.wheelR-6)
  p.group(x,s.wheelY,s.rotation,()=>{
   p.line('#617861',3.6,'M0-18V18m-18-18h36m-12-12 24 24m0-24-24 24')
   p.oval('#586c62',0,0,5.2)
  })
 }
 rig59(p,s,{tone:pull?clay:teal})
 if(s.u>.07&&s.u<.97){
  const m=pull?-1:1,a=pull?s.x+138:s.x-10,y=168
  p.line('#6b8679',2.7,`M${a} ${y}h${60*m}m${-10*m}-7 ${10*m} 7 ${-10*m} 7`)
 }
 copy(p,pull?'Hands draw the cart toward the body':'Hands move the cart away from the body')
}
function shake(p,t){
 const s=shake59Pose(t)
 studio59(p)
 rig59(p,s,{tone:teal})
 p.group(...s.jar,s.tilt,()=>{
  p.box('#c6cebb',-24,-47,47,81,8)
  p.line('#677b6a',2.6,'M-24-30v55q0 9 11 9h25q12 0 12-9v-62h-48Z')
  p.mask('M-21-27h42v56h-42Z',()=>{
   for(let i=0;i<8;i++){
    const x=-14+(i%4)*9-13*s.fillerLag
    const y=22-8*Math.floor(i/4)-13*s.amount*Math.abs(sin(s.phase+i*.31))
    p.oval(i%3===0?clay:gold,x,y,3.9,4.8)
   }
  })
  p.box('#748b7d',-25,-48,49,15,4)
  p.line('#9cb19d',2,'M-16-42h31')
 })
 p.oval(bright,...s.hands[0],9.6,7.1)
 copy(p,s.amount>.15?'The jar reverses; the contents lag behind':'The closed jar is held steady')
}

export const actions59Motion=Object.freeze({
 climb:{id:'actions59-climb',duration:5.1,poster:2.50,draw:climb},
 crawl:{id:'actions59-crawl',duration:5.1,poster:2.22,draw:crawl},
 'fall (action)':{id:'actions59-fall',duration:4.7,poster:1.89,draw:fall},
 jump:{id:'actions59-jump',duration:4.57,poster:1.89,draw:jump},
 run:{id:'actions59-run',duration:5.11,poster:2.06,draw:(p,t)=>{studio59(p,'out');const s=run59Pose(t);rig59(p,s);copy(p,s.air?'Both feet are briefly off the ground':'Alternate foot strikes while moving forward')}},
 'sit down':{id:'actions59-sit',duration:4.58,poster:2.77,draw:(p,t)=>chair(p,t,false)},
 'stand up':{id:'actions59-stand',duration:4.58,poster:2.77,draw:(p,t)=>chair(p,t,true)},
 blow:{id:'actions59-blow',duration:4.86,poster:2.15,draw:blow},
 catch:{id:'actions59-catch',duration:4.77,poster:2.54,draw:(p,t)=>sport(p,t,'catch')},
 hit:{id:'actions59-hit',duration:4.89,poster:1.45,draw:(p,t)=>sport(p,t,'hit')},
 kick:{id:'actions59-kick',duration:4.97,poster:1.74,draw:(p,t)=>sport(p,t,'kick')},
 lift:{id:'actions59-lift',duration:4.53,poster:2.68,draw:lift},
 open:{id:'actions59-open',duration:4.69,poster:3.24,draw:(p,t)=>door(p,t,false)},
 close:{id:'actions59-close',duration:4.69,poster:3.81,draw:(p,t)=>door(p,t,true)},
 pull:{id:'actions59-pull',duration:4.86,poster:2.64,draw:(p,t)=>cart(p,t,true)},
 push:{id:'actions59-push',duration:4.86,poster:2.64,draw:(p,t)=>cart(p,t,false)},
 shake:{id:'actions59-shake',duration:4.99,poster:2.11,draw:shake},
 throw:{id:'actions59-throw',duration:5.0,poster:2.13,draw:(p,t)=>sport(p,t,'throw')},
})
