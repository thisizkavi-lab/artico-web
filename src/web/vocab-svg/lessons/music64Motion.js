import {W,H,PI,sin,cos,clip01,ease,mix} from '../routine04/ink.js'

const ink='#425752',green='#78988c',dark='#54746b',stone='#d9e1cd',paper='#ede7d2',wood='#b69c7c',clay='#a87060',skin='#ba896e',light='#d2ab88',navy='#596f7b'
export const musicPulse64=Object.freeze([.65,1.47,2.29,3.11])
export const musicClaps64=Object.freeze([.65,1.06,2.29,2.70,3.93])
const fifth=3.93
const grip=(t,when,lead=.17,hold=.062,late=.18)=>{
 const d=t-when
 return d<-lead||d>hold+late?0:d<0?ease((d+lead)/lead):1-ease((d-hold)/late)
}
const strength=(t,marks,lead,hold,late)=>Math.max(...marks.map(when=>grip(t,when,lead,hold,late)))
export function musicTime64(t,kind){
 const rhythm=kind==='rhythm'
 const boots=rhythm?[...musicPulse64,fifth]:musicPulse64
 const foot=strength(t,boots,.17,.064,.20)
 const clap=rhythm?strength(t,musicClaps64,.12,.055,.16):0
 const half=16.6+111*(1-clap),angle=-.26*(1-foot)
 return {foot,clap,angle,heel:[252,227],sole:[252+116*cos(angle),227+116*sin(angle)],handLeft:304-half,handRight:304+half,elbowSpread:83+30*(1-clap),
  feetDone:boots.filter(n=>t>=n).length,clapsDone:musicClaps64.filter(n=>t>=n).length,pulseOn:foot===1,clapOn:clap===1}
}
export const musicCue64=1.48
export function conductPose64(t){
 const raise=ease((t-.30)/.66),down=ease((t-1.15)/(musicCue64-1.15))
 const phrase=t>musicCue64?sin((t-musicCue64)*7.7):0
 const cue=t>=musicCue64,repeat=cue?ease((t-musicCue64)/.39):0
 const x=384+25*raise-20*down+repeat*13*phrase
 const y=162-69*raise+84*down+repeat*25*phrase
 return {cue,hand:[x,y],baton:[x+49+6*down,y-40+19*down+repeat*11*phrase],bow:cue?28*sin((t-musicCue64)*6):0}
}
function word(p,s,x,y,size=19,fill=ink,weight=650){
 const c=p.c;c.fillStyle=fill;c.font=weight+' '+size+'px system-ui,sans-serif';c.textBaseline='middle';c.textAlign='center'
 c.fillText(s,x,y)
}
function background(p,two=false){
 p.box(p.grad(0,0,W,H,'#e8e8da','#dce2d0'),0,0,W,H)
 p.box('#e8e3cd',38,23,532,215,12)
 p.box('#cbd3bc',49,35,510,184,9)
 p.line('#b0bda5',2,'M49 160h510')
 p.box(two?'#c4b797':'#cabda0',49,211,510,27)
 p.line('#a2977f',2,'M49 234h510')
 p.box('#e9e4ce',0,251,W,133)
}
function ruler(p,t,rhythm){
 const xx=x=>151+(x-.65)*111
 const y=rhythm?301:314,start=xx(.65),end=xx(3.93)
 word(p,rhythm?'Even pulse':'Even taps',82,y,17)
 p.line('#9cab96',2.1,`M${start} ${y}H${end+12}`)
 const beats=rhythm?[...musicPulse64,fifth]:musicPulse64
 for(const [i,b] of beats.entries()){
  const x=xx(b),here=t>=b&&t<b+.14
  p.line('#a0b19d',1.25,`M${x} ${y-12}v${rhythm?56:23}`)
  if(here)p.oval('#caa691',x,y,13)
  p.oval(t>=b?dark:'#e9e5d3',x,y,8)
  word(p,String(i+1),x,y+20,12,ink,580)
 }
 if(rhythm) {
  const cy=350
  word(p,'Clap pattern',79,cy,16)
  p.line('#a0ad99',1.35,`M${start} ${cy}H${end+12}`)
  for(const [i,b] of musicClaps64.entries()){
   const x=xx(b)
   p.oval(t>=b?clay:'#e4c6ab',x,cy,t>=b&&t<b+.13?9:5.5)
   if(i>0)word(p,b-musicClaps64[i-1]>.8?'long':'short',(x+xx(musicClaps64[i-1]))/2,cy+19,13,ink,530)
  }
 }else word(p,'Four taps, equally spaced',304,358,20)
}
function boot(p,s,rhythm){
 const sy=rhythm?.48:1
 p.group(rhythm?23:0,rhythm?117:0,0,()=>{
  p.line('#678276',27,'M191 46q-20 29-13 86l-4 76')
  p.line('#6c8272',25,'M188 64q23 29 74 42L255 213')
  p.line('#9cae97',3,'M263 113l-7 79')
  p.oval('#a6987e7a',311,230,72,8)
  p.group(...s.heel,s.angle,()=>{
   p.fill(ink,'M-9 -13q16-5 28 3l20 4 19-2q15 0 27 2l22-2q15-1 14 8 0 7-16 7H10q-11 1-18-7Z')
   p.fill(dark,'M-7 -13q14-7 31 3l31 6 55-4q10 0 10 6-21 5-41 3l-68 1Q-3 1-7-6Z')
   p.line('#c4ccb4',2,'M24-10l-4 9m14-7-5 8m15-6-4 7')
   p.line('#c7c5a7',2,'M-6 1q14 5 38 3l77-1')
  })
  if(s.pulseOn)p.line(clay,3,`M${s.sole[0]+5} 220l12-5m-9 13h13m-17 7 11 4`)
 },sy)
}
function clapper(p,s){
 p.oval('#b6bda5',303,210,173,22)
 p.fill(green,'M236 225l10-78q14-24 43-27l35-1q32 1 47 30l12 76Z')
 p.fill(skin,'M285 104l36-2 4 26q-22 20-42 0Z')
 p.oval(light,305,83,38,46)
 p.fill(ink,'M267 88q-13-35 5-50 16-20 40-15 31 5 34 38l-5 17-10-22q-15 5-30-9-8 15-28 15Z')
 p.line(ink,1.6,'M286 83h5m24 0h5m-24 21q7 4 14-1')
 const xy=[[s.handLeft,-1],[s.handRight,1]]
 for(const [x,k] of xy){
  const src=304+k*60,elbow=304+k*s.elbowSpread
  p.line(navy,32,`M${src} 150Q${elbow} 196 ${elbow} 208`)
  p.line(light,23,`M${elbow} 207Q${mix(elbow,x,.59)} 198 ${x} 175`)
  p.group(x,170,k*.14,()=>{
   p.oval(skin,0,0,17,24)
   p.line(light,3,'M-7 5q-1-9 0-21M0 5v-21m7 21 2-17')
  })
 }
 if(s.clapOn)p.line(clay,2.3,'M295 139l-5-11m14 10v-14m9 14 5-11')
}
function drawTime(p,t,rhythm){
 const s=musicTime64(t,rhythm?'rhythm':'beat')
 background(p,rhythm)
 if(rhythm){clapper(p,s);boot(p,s,true)}
 else{
  p.fill('#a39175','M102 33h86v67h-5v129h-13V109h-57v124H99V34Z')
  p.fill(green,'M147 39q47 0 75 31l-21 41-53-6-17-65Z')
  boot(p,s,false)
 }
 ruler(p,t,rhythm)
}
function player(p,x,y,k,s,index){
 const occupied=s.cue, bow=s.bow*(index%2?.96:1)
 p.group(x,y,0,()=>{
  p.box('#bfb59b',-35,53,70,12,4)
  p.line('#9d9b81',4,'M-24 60l-5 41m53-41 5 41')
  p.fill(k,'M-38 54l6-32Q-20 4-6 5l17-1q24 2 28 17l5 33Z')
  p.oval(index===1?'#cbb397':light,0,-18,19,23)
  p.fill(ink,'M-20-14q-6-28 19-28 23 1 21 19l-7 2q-9-3-13-10-7 9-19 13Z')
  p.line(ink,1.2,'M-6-16h2m10 1h2m-8 9h4')
  p.line(skin,10,'M-21 26l12 11')
  p.line(ink,6,'M-8 27l27 1 12-10')
  p.fill(clay,'M-11 32q-8-1-10 5-15 1-15-6-2-7 13-9 0-6 10-5l19 9-3 6Z')
  p.line('#e3bd99',1.15,'M-22 27h39m-40 3h40')
  p.line(skin,9,`M25 30Q20 40 ${12+bow*.19} ${occupied?30:39}`)
  p.line('#6f6853',2.6,`M${-21+bow} ${occupied?42:64}l37 ${occupied?-31:-24}`)
  p.line('#eadbc1',1.1,`M${-21+bow} ${occupied?44:66}l37 ${occupied?-31:-24}`)
 },.95)
}
export function drawConduct64(p,t){
 const s=conductPose64(t)
 p.box(p.grad(0,0,W,H,'#e6e6d5','#cad8c4'),0,0,W,H)
 p.box('#d6c6a9',43,28,522,225,13);p.box('#e5e2cc',57,42,494,187,8)
 p.line('#c0b699',2,'M57 166h494m-494 27h494m-494 27h494')
 for(const [i,x] of [150,251,353,454].entries())player(p,x,91+(i===0||i===3?12:0),[green,navy,clay,green][i],s,i)
 p.oval('#afbaa333',302,269,159,26)
 p.fill('#e9e0c4','M222 230q41-42 80-20 40-25 79 20l-17 35-62-8-62 8Z')
 p.line(dark,2,'M302 216v42m-60-18 44-3m33 0 39 3')
 p.fill(navy,'M239 346l11-70q13-29 47-29h24q33 1 49 34l21 65Z')
 p.oval(skin,307,230,28,34)
 p.fill(ink,'M279 245q-15-54 24-56 30-3 34 28l-10 31-8-3q-12 7-25 1l-7 4Z')
 p.line(ink,24,'M264 272q-35-8-55-30')
 p.line(skin,12,'M209 240l-15-14')
 const [x,y]=s.hand
 p.line(navy,22,`M353 273Q405 249 ${x} ${y}`)
 p.oval(light,x,y,10,8,-.52)
 p.line(ink,3.8,`M${x} ${y}L${s.baton.join(' ')}`)
 p.line(paper,1.65,`M${x+2} ${y}L${s.baton.join(' ')}`)
 p.box('#e8e3cd',0,345,W,40)
 word(p,s.cue?'The cue starts the players together':'Players watch the raised baton',304,365,21)
}
export const music64Motion=Object.freeze({
 beat:{id:'music64-beat',duration:4.85,poster:2.29,draw:(p,t)=>drawTime(p,t,false)},
 rhythm:{id:'music64-rhythm',duration:5.08,poster:3.93,draw:(p,t)=>drawTime(p,t,true)},
 conduct:{id:'music64-conduct',duration:4.74,poster:1.62,draw:drawConduct64}
})
