import {W,H,PI,sin,cos,mix,clip01,ease} from '../routine04/ink.js'
import {rig59} from './actions59Motion.js'
const ink='#3d554e',linen='#e9ebd7',green='#abc5a5',grass='#96b497',lime='#b8ceb0',chalk='#edf0d5',teal='#6c9687',
 dark='#456a60',blue='#7196a3',blueDark='#496d78',coral='#b1786a',yellow='#d8bf85',wood='#b5a085'
const S=(t,a,b)=>ease((t-a)/(b-a)),L=(t,a,b)=>clip01((t-a)/(b-a)),P=([x,y],dx,dy)=>[x+dx,y+dy]
const E=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
const shotX=412,backNet=540,radius=15,tGoal=3.08,tPass=1.07,tTouch=3.54
const marking=Object.freeze({half:301,second:409,goal:548})
export function offside61Pose(t){
 const approach=S(t,.22,tPass),ballTravel=L(t,2.12,tTouch)
 const passer=[331,208],keeper=[524,178],opponents=[[409,237],[375,118]],receiverAtPass=[464,148]
 const receiver=E([421,154],receiverAtPass,approach)
 const involvement=S(t,2.37,tTouch)
 const active=[receiver[0]+15*involvement,receiver[1]+6*involvement]
 const ballAtPass=[351,200],receive=[active[0]-14,active[1]+4]
 return {passer,keeper,opponents,receiver:active,ball:ballTravel===1?receive:E(ballAtPass,receive,ballTravel),ballAtPass,
  judgeAtPass:receiverAtPass[0]>Math.max(ballAtPass[0],marking.second,marking.half),
  frozen:t>=tPass&&t<2.12,active:t>=tTouch,half:marking.half,second:marking.second,passTick:tPass,firstTouched:tTouch}
}
export function goal61Pose(t){
 const rolling=L(t,.63,tGoal),after=L(t,tGoal,4.20)
 const x=t<tGoal?228+(backNet-radius-228)*rolling:backNet-radius+16*sin(after*PI)-38*after
 const y=256-24*sin(PI*rolling)+11*after
 const crossed=x-radius>=shotX
 const impact=t>=tGoal
 const net=t<tGoal||after>=1?0:23*sin(PI*after)*Math.exp(-after*1.0)
 const kick=S(t,.3,.66)*(1-S(t,.86,1.25))
 return {ball:[x,y],radius,net,plane:shotX,backNet,crossed,impact,kick,goalKnown:crossed}
}
const throwTick=1.88,touchline=311
export function throw61Pose(t){
 const load=S(t,.40,.91),raise=S(t,.96,1.53),deliver=S(t,1.53,throwTick)
 const held=[224-31*load+34*raise+59*deliver,109-30*load-32*raise+14*deliver]
 const u=L(t,throwTick,4.25),release=[286,61]
 const ball=u===0?held:[release[0]+227*u,release[1]+181*u-68*sin(PI*u)]
 const hip=[226+21*deliver,189],feet=[[223,319],[270,319]]
 const hands=u===0?[P(ball,-10,5),P(ball,9,5)]:[[299+33*S(t,throwTick,2.35),71+129*S(t,2.18,3.4)],[299+24*S(t,throwTick,2.35),71+134*S(t,2.18,3.4)]]
 return {ball,hands,hip,feet,lean:.12-.26*load*(1-raise)+.47*deliver,throwTick,touchline,held:u===0,entered:ball[0]+radius>=touchline}
}
function caption(p,text){
 p.box('#e7e3c8',0,344,W,40)
 const c=p.c;c.fillStyle=ink;c.font=`${text.length>53?630:655} ${text.length>53?21:24}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,304,364)
}
function print(p,text,x,y,options={}){
 const c=p.c;c.fillStyle=options.fill||ink;c.font=`${options.weight||650} ${options.size||20}px system-ui,sans-serif`;c.textAlign=options.align||'center';c.textBaseline='middle';c.fillText(text,x,y)
}
function gBall(p,x,y,r=radius,light=true){
 p.oval(light?'#edead4':'#dde4cc',x,y,r);p.oval(ink,x,y,r*.40,r*.40)
 p.line(ink,Math.max(1,r/10),`M${x} ${y-r*.34}v-${r*.59}m${r*.21} ${r*.88}l${r*.48} ${r*.47}m-${r*.92} -${r*.45}l-${r*.61} ${r*.35}`)
}
function dashed(p,d,col=chalk,w=3){
 const c=p.c;c.save();c.setLineDash([9,7]);p.line(col,w,d);c.restore()
}
function pitch(p){
 p.box('#dbe6d2',0,0,W,H)
 p.box(grass,44,67,520,253,13)
 for(let i=0;i<5;i++)p.box(i%2===0?'#9cbb9d':'#abc4a7',49+i*101,72,101,242)
 p.line(chalk,3,'M51 75h505v234H51Zm250 0v234')
 p.line(chalk,2,'M52 134h63v118H52m504-118h-63v118h63m-2-90h-23v58h23m-502-58h23v58H52')
 const c=p.c;c.save();c.beginPath();c.arc(301,193,35,0,2*PI);c.strokeStyle=chalk;c.lineWidth=2.7;c.stroke();c.restore()
 p.oval(chalk,301,193,3)
 p.line(chalk,3,'M557 171h18v45h-18')
 p.line(dark,2.6,'M408 49h145m-9-6 9 6-9 6')
 print(p,'Attacking direction',474,33,{size:19})
}
function token(p,pos,fill,char,ring=false){
 if(ring)p.oval('#f0edcb',...pos,21)
 p.oval(fill,...pos,16.2);p.oval(fill,...pos,14.5)
 print(p,char,...pos,{size:18,fill:chalk})
}
function flag(p,x,y){
 p.line(ink,3,`M${x} ${y}v-29`)
 p.fill(yellow,`M${x} ${y-28}l31 7-31 11Z`)
 p.fill(coral,`M${x} ${y-28}l17 4-9 9-8 4Z`)
}
function offside(p,t){
 const s=offside61Pose(t)
 pitch(p)
 if(t>=tPass){
  p.fade(s.frozen?.16:.07,()=>p.box('#e1c784',s.second,75,147,234))
  dashed(p,`M${s.second} 77V308`,blueDark,3.5)
  p.box('#d9e3d2',338,268,141,25,5)
  print(p,'Second-last opponent',409,281,{size:12.4})
  dashed(p,`M${s.ballAtPass[0]} 198L${s.receiver[0]-11} ${s.receiver[1]+5}`,'#e8ead5',2.8)
 }
 token(p,s.passer,dark,'P')
 token(p,s.keeper,blueDark,'G')
 token(p,s.opponents[0],blueDark,'D',s.frozen)
 token(p,s.opponents[1],blueDark,'D')
 token(p,s.receiver,dark,'A',s.frozen||s.active)
 gBall(p,...s.ball,8)
 if(s.frozen){print(p,'AT THE PASS',125,48,{size:18});p.box(yellow,41,29,8,26,3)}
 if(s.active){
  flag(p,s.receiver[0]-5,97)
  print(p,'Touches pass',s.receiver[0],s.receiver[1]-32,{size:17,fill:dark})
 }
 caption(p,s.active?'A plays the pass: now the flag goes up':s.frozen?'Freeze the pass: A is beyond the ball and the blue line':t>tPass?'The pass travels; the flag is still down':'The opponent’s goal is to the right')
}
function sideField(p){
 p.box(p.grad(0,0,0,H,'#deead8','#bfcfbb'),0,0,W,H)
 p.fill('#a6bca3','M0 209q118-37 275-2 149-34 333-18v151H0Z')
 p.box(grass,0,253,W,89)
 p.line(chalk,2.3,'M0 318h608')
}
function goal(p,t){
 const s=goal61Pose(t)
 sideField(p)
 p.line(chalk,4.3,`M${s.plane} 204v115`)
 p.line('#718d7c',2.3,`M${s.plane+4} 144h126v174h-126`)
 const netSolid=(q,y)=>[mix(s.plane+4,s.backNet,q)+s.net*q*sin(PI*(y-148)/167),y]
 for(let j=1;j<=7;j++){
  const ratio=j/7,points=[148,177,205,230,257,287,313].map(y=>netSolid(ratio,y))
  p.line('#718d7c',1.55,points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(''))
 }
 for(const y of [163,188,214,239,265,290,313]){
  const [nx,ny]=netSolid(1,y);p.line('#819a86',1.55,`M${s.plane+4} ${y}H${nx}`)
 }
 p.line(chalk,7.4,`M${s.plane} 316V144h124v173`)
 rig59(p,{hip:[165,191],lean:.25,feet:[[156,319],[190+s.kick*14,319-36*s.kick]],
  hands:[[132,155],[211,165]]},{tone:teal})
 gBall(p,...s.ball,s.radius)
 if(s.crossed)print(p,'+1',488,118,{size:27,fill:dark})
 caption(p,s.impact?'The ball reaches the net and the net moves':s.crossed?'The whole ball has crossed the line':'The ball has not completely crossed')
}
function throwIn(p,t){
 const s=throw61Pose(t)
 sideField(p)
 p.box('#c9ccb0',0,176,s.touchline,166)
 p.box('#9fbb9c',s.touchline,176,608-s.touchline,166)
 p.line('#eff0d8',4.6,`M${s.touchline} 178v164`)
 p.line('#9bae92',2.1,`M22 319h${s.touchline-27}`)
 p.line('#d1dec1',1.8,`M${s.touchline+14} 320h280`)
 print(p,'OUTSIDE',105,211,{size:18});print(p,'FIELD',522,211,{size:18,fill:dark})
 const pick=L(t,2.45,4.27),receiver={hip:[484-21*pick,194],lean:-.12,feet:[[482,318],[517,318]],hands:[[443,208],[531,189]]}
 p.group(95,56,0,()=>rig59(p,receiver,{tone:blue}),.83)
 if(s.held)gBall(p,...s.ball,15)
 rig59(p,s,{tone:teal})
 if(!s.held)gBall(p,...s.ball,15)
 caption(p,s.entered?'The ball is back in the field':s.held?'Both hands bring the ball from behind and over the head':'The ball leaves both hands; the feet stay outside')
}
export const soccer61Motion=Object.freeze({
 offside:{id:'soccer61-offside',duration:5.25,poster:1.62,draw:offside},
 'score a goal':{id:'soccer61-goal',duration:4.89,poster:3.25,draw:goal},
 'throw-in':{id:'soccer61-throw',duration:4.96,poster:1.64,draw:throwIn},
})
