import {W,H,PI,sin,cos,clip01,ease,mix} from '../routine04/ink.js'
import {rig59,studio59} from './actions59Motion.js'
const ink='#43554d',blue='#7f9eaa',deep='#658493',teal='#6e9082',sage='#9bb5a0',cream='#e8e3c9',wash='#dce9db',
 skin='#ba8b71',gold='#bfa478',ground='#99ad90',clay='#a77468',wood='#aa9474'
const S=(t,a,b)=>ease((t-a)/(b-a)),span=(t,a,b)=>clip01((t-a)/(b-a)),P=([x,y],dx,dy)=>[x+dx,y+dy]
const rot=([x,y],a,dx,dy)=>[x+cos(a)*dx-sin(a)*dy,y+sin(a)*dx+cos(a)*dy]
const floor=319,matTop=298,bar=168,board=210,water=300,scoreLine=440,ballRadius=15
export function high60Pose(t){
 const take=S(t,.40,.98),flight=span(t,.98,3.17),land=S(t,3.18,3.57)
 const x=274+54*take+162*flight,y=239-144*4*flight*(1-flight)+33*S(flight,.72,1)+3*land
 const a=-PI*.5+1.68*S(flight,0,.49)+.28*S(flight,.49,.79)-.26*S(flight,.81,1)
 const center=[x,y],s=.72
 return {center,a,s,head:rot(center,a,67*s,-9*s),feet:rot(center,a,-111*s,10*s),bar,barX:404,flight,land,clear:t>1.61&&t<2.43}
}
export const longCamera60=Object.freeze({s:.748,tx:56,ty:floor*(1-.748)})
export function long60Pose(t){
 const approach=span(t,.2,1.34),air=span(t,1.34,3.24),squat=S(t,3.24,3.59),recovery=S(t,3.59,4.35)
 const x=130+90*approach+242*air+19*recovery
 const clear=111*4*air*(1-air),y=190-clear+33*squat-16*recovery
 const ready=t<=1.34,gliding=air>0&&air<1
 const stride=(Math.sin(approach*PI*4.55)*.5+.5)*51
 const feet=ready?[[x-11-stride,floor-32*S(stride,20,51)],[Math.min(228,x+26),floor-22*S(approach,.42,.79)*(1-S(approach,.79,.99))]]:
  gliding?[[x-32+85*S(air,0,.87),floor-clear-53*sin(PI*air)],[x+8+61*S(air,0,.85),floor-clear-68*sin(PI*air)]]:
  [[x+53,floor],[x+69,floor]]
 const hands=[[x-48+81*S(air,.37,.88),y-34],[x+24+61*S(air,.44,1),y-71+26*S(air,.38,.86)]]
 return {hip:[x,y],lean:.2+.44*squat-.21*recovery,feet,hands,air,clear,boardX:226}
}
export function dive60Pose(t){
 const prep=S(t,.24,.88),u=span(t,.88,3.43),drop=span(t,2.38,3.43)
 const s=.73,angle=-PI*.5 +2.88*S(u,.15,.71)+.24*S(u,.71,.99)
 const x=169+270*u,y=board-102*s + 245*u*u-60*sin(PI*u)
 const center=[x,y],hands=rot(center,angle,105*s,0),head=rot(center,angle,63*s,-4*s),feet=rot(center,angle,-102*s,0)
 return {center,angle,s,hands,head,feet,water,u,prep,drop,wet:hands[1]>=water}
}
export function bungee60Pose(t){
 const approach=S(t,.25,.82),drop=span(t,.82,2.52),rise=S(t,2.52,3.57),easeout=S(t,3.57,4.48)
 const x=268+36*approach+48*S(drop,0,.62)-25*rise+5*easeout
 const y=73+193*drop*drop-69*rise+33*easeout
 const angle=-PI*.5+PI*.99*S(drop,.04,.83)-.4*rise+.39*easeout
 const center=[x,y],s=.66,ankle=rot(center,angle,-102*s,0),anchor=[302,142]
 return {center,s,angle,ankle,anchor,dist:Math.hypot(ankle[0]-anchor[0],ankle[1]-anchor[1]),drop,rise,easeout}
}
export function score60Pose(t){
 const travel=span(t,.72,3.4),ball=[235+246*travel,270-24*sin(PI*travel)]
 const crossed=ball[0]-ballRadius>=scoreLine
 return {ball,scoreLine,ballRadius,crossed,score:crossed?2:1,opponent:1,travel}
}
function caption(p,text){
 p.box('#e3ddc1',0,348,W,36)
 const c=p.c;c.fillStyle=ink;c.font='650 25px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,304,366)
}
function linked(p,a,b,c,width,col){
 const d=`M${a.join(' ')}Q${b.join(' ')} ${c.join(' ')}`
 p.line(ink,width+2.4,d);p.line(col,width,d)
}
function jumper(p,pos,angle,s,mode='jump',arch=0){
 const dive=mode==='dive',corded=mode==='cord',flight=mode==='jump'
 p.group(...pos,angle,()=>{
  const shoulder=[29,-3],hip=[-28,0]
  const f0=flight?[-99,-18-27*arch]:[-96,13],f1=flight?[-111,10-34*arch]:[-102,0],
       h0=dive?[105,1]:corded?[49,-45]:[55,-39],h1=dive?[105,-2]:corded?[70,37]:[58,34]
  linked(p,hip,[-69,flight?36-25*arch:-14],f0,15,deep)
  linked(p,hip,[-60,flight?32-29*arch:2],f1,18,teal)
  p.fill(ink,`M${f0[0]-5} ${f0[1]-8}l13 5-2 13-16-2Z`)
  p.fill(ink,`M${f1[0]-5} ${f1[1]-8}l14 5-2 13-16-2Z`)
  linked(p,shoulder,dive?[76,13]:[42,-33],h0,12,skin)
  p.fill(clay,'M-38-16Q-17-23 15-24l20 5 7 30Q22 21-9 24l-32-10Z')
  p.line(ink,2,'M-38-16Q-17-23 15-24l20 5 7 30Q22 21-9 24l-32-10Z')
  p.line(skin,15,'M34 0l25-6')
  p.oval(skin,62,-7,18,18.5);p.fill('#5e7063','M49-13q2-26 23-13 6 4 8 12-15-3-24 5Z')
  p.oval(ink,70,-8,2.8)
  linked(p,[32,-9],dive?[81,-10]:[37,30],h1,12.5,skin)
  p.oval(skin,...h1,6.6)
 },s)
}
function high(p,t){
 const s=high60Pose(t)
 studio59(p,'out')
 p.box('#9badad',359,matTop,200,24,6);p.line('#bdccbf',2.8,'M367 301h177')
 p.line('#8b7b67',7,'M316 172v147m174-147v147')
 p.line('#a6796b',6,`M315 ${bar}h179`)
 jumper(p,s.center,s.a,s.s,'jump',S(s.flight,.16,.43)*(1-S(s.flight,.61,.91)))
 caption(p,t<.98?'Ready for the fixed bar':t<1.61?'Takeoff lifts the jumper toward the bar':s.clear?'The jumper clears the fixed bar':'Land on the mat beyond the bar')
}
function long(p,t){
 const s=long60Pose(t)
 studio59(p,'out')
 p.box('#b7a48b',0,310,230,35)
 p.box('#f0e9cb',217,310,16,36)
 p.line('#8b775a',2.6,'M233 308v35')
 p.box('#c5ae7e',234,310,374,36)
 p.line('#e4cf9b',3,'M246 330h353')
 for(let j=0;j<8;j++){const x=248+j*41;p.line('#b29b70',1.8,`M${x} 315h12m-4 16h23`)}
 if(s.air>=1)for(const [i,x] of [s.feet[0][0],s.feet[1][0],s.feet[1][0]+11].entries())p.oval('#b69568',x,319+i,12,3)
 const camera=longCamera60
 p.group(camera.tx,camera.ty,0,()=>rig59(p,s,{tone:clay}),camera.s)
 caption(p,s.air>=1?'Both heels land in the sand':s.air>.01?'The jumper travels forward through the air':'Take off from the board before the sand')
}
function dive(p,t){
 const s=dive60Pose(t)
 p.box(p.grad(0,0,0,H,'#e5eddf','#cadad1'),0,0,W,H)
 p.box('#abae9b',52,208,58,92);p.box('#c5be9e',51,207,145,12,4)
 p.line('#e1d9b9',2,'M56 209h135')
 p.box('#a7c5be',0,water,W,61)
 p.line('#709a99',3,`M0 ${water}h608`)
 p.line('#83a8a4',2,'M13 324h158m19 17h330m-110-21h108')
 if(s.wet){
  p.mask(`M0 0h608v${water}H0Z`,()=>jumper(p,s.center,s.angle,s.s,'dive'))
  p.fade(.43,()=>p.mask(`M0 ${water}h608v46H0Z`,()=>jumper(p,s.center,s.angle,s.s,'dive')))
 }else jumper(p,s.center,s.angle,s.s,'dive')
 if(s.wet){
  const ds=S(t,2.7,3.24),x= Math.min(442,s.hands[0])
  p.line('#f1eee3',3.6,`M${x-36*ds} ${water}q${24*ds} -12 ${34*ds} 0t${37*ds} 1`)
  for(let j=0;j<6;j++)p.oval('#f6f1dd',x+(j-3)*9*ds,water-16*sin(j*.61)*ds,4.7-ds*1.5)
 }
 caption(p,s.wet?'The hands enter before the head':s.u>.06?'The body turns toward the water':'The diver starts on the board')
}
function bungee(p,t){
 const s=bungee60Pose(t)
 p.box(p.grad(0,0,0,H,'#e3ecd9','#cad9c8'),0,0,W,H)
 p.fill('#b6c2ab','M0 99q58 44 112 30l26 42 53 131H0ZM608 92q-60 27-111 24l-36 62-48 145h195Z')
 p.fill('#a9b69e','M0 149q83 3 113 24l52 136H0ZM608 152q-79 6-113 20l-57 154h170Z')
 p.box('#94ada4',0,332,W,16);p.line('#c8d2ba',2.3,'M180 333h231')
 p.box('#9f987f',70,142,239,15,3);p.line('#bfb498',3,'M76 141h229')
 p.line('#7b8b78',4,'M86 141v-18h187v18m-146-18v18m48-18v18m45-18v18')
 p.line('#7e9182',4.7,`M${s.anchor.join(' ')}Q${mix(s.anchor[0],s.ankle[0],.55)-37*(1-s.drop)} ${mix(s.anchor[1],s.ankle[1],.52)+22*(1-s.drop)} ${s.ankle.join(' ')}`)
 p.oval('#62756a',...s.anchor,5.8)
 jumper(p,s.center,s.angle,s.s,'cord')
 p.oval(ink,...s.ankle,5.7)
 caption(p,t<.82?'The cord starts loose as the jumper leaves':t<2.51?'The jumper drops and the cord stretches':t<3.58?'The stretched cord lifts the jumper back up':'The rebound slows')
}
function soccer(p,x,y,r){
 p.oval('#ede9d4',x,y,r)
 p.fill(ink,`M${x-3} ${y-7}l8 1 5 7-6 7-9-3-3-7Z`)
 p.line(ink,1.5,`M${x-8} ${y-2}l-7-4m24 5 6-2m-11 10-1 7`)
}
function score(p,t){
 const s=score60Pose(t)
 p.box(wash,0,0,W,H)
 p.fill('#a2b79a','M0 211q151-19 312-2 151 7 296 0v133H0Z')
 p.line('#e6e8cc',3,'M0 256h607m-607 63h607')
 p.line('#f2edcf',4.4,`M${scoreLine} 215v111`)
 p.fill('#b1c1a8',`M${scoreLine} 184h94v126h-94Z`)
 p.line('#718c7d',2.1,`M${scoreLine} 190l94 24v96l-94-19m15-97v103m17-100v106m17-103v105m17-102v105m17-101v100m-81-87 93 24m-93-2 93 23m-93-2 93 24`)
 p.line('#eee8cd',7,`M${scoreLine} 312V183h95v129`)
 const kick=S(t,.24,.75)*(1-S(t,1.02,1.37)),x=172
 rig59(p,{hip:[x,213],lean:.18,hands:[[x-43,160],[x+29,155]],feet:[[x-13,319],[x+7+19*kick,319-39*kick]]},{tone:teal})
 soccer(p,...s.ball,ballRadius)
 p.box('#667e76',219,57,182,56,9)
 p.box(s.crossed?'#bfd2b0':'#a5baa1',231,67,66,36,5)
 p.box('#d3cdad',323,67,66,36,5)
 const c=p.c;c.fillStyle='#334b44';c.textAlign='center';c.textBaseline='middle';c.font='700 29px system-ui,sans-serif'
 c.fillText(String(s.score),264,87);c.fillText(':',310,86);c.fillText(String(s.opponent),357,87)
 caption(p,s.crossed?'The whole ball crosses; the score increases':'The score stays the same until the ball crosses')
}
export const sports60Motion=Object.freeze({
 'high jump':{id:'sports60-high',duration:4.75,poster:2.05,draw:high},
 'long jump':{id:'sports60-long',duration:4.88,poster:2.37,draw:long},
 diving:{id:'sports60-dive',duration:4.83,poster:2.86,draw:dive},
 'bungee jumping':{id:'sports60-bungee',duration:4.88,poster:2.95,draw:bungee},
 score:{id:'sports60-score',duration:4.85,poster:3.57,draw:score},
})
