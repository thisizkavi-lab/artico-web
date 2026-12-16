import {W,H,ease,mix,sin,TAU} from '../routine04/ink.js'

const field='#e8e5d3',paper='#f6edd8',canvas='#d7ddc8',ink='#4c5650',sage='#8fa387',teal='#789394',wood='#b99a78',clay='#ad765f'
const meet=(t,a,b)=>ease((t-a)/(b-a))
const cutAt=1.84,nextAt=1.48
export function interrupt40Pose(t){
 const a=t>=.5&&t<cutAt,b=t>=nextAt&&t<3.04
 return {a,b,cut:t>=cutAt,taking:t>=nextAt,firstShown:t>=.5,
  aMouth:a?(4+5*Math.abs(sin(t*TAU*4.2))):0,bMouth:b?(4+4*Math.abs(sin(t*TAU*4.9))):0,
  lean:meet(t,1.25,1.86)*(1-meet(t,2.95,3.43)),
  reaction:meet(t,1.65,2.02)}
}
export function timer40Pose(t){
 const rest=t<.42?3:Math.max(0,3-Math.floor(t-.42))
 const speaking=rest>0
 return {rest,seconds:`0:0${rest}`,current:2,total:5,remaining:3,speaking,
  arm:meet(t,.39,.71)*(1-meet(t,3.42,3.91)),
  mouth:speaking?3+5*Math.abs(sin(t*TAU*4.6)):0,
  finishedPulse:meet(t,3.41,3.65)}
}
function write(p,s,x,y,size=25,col=ink,weight=650){
 const c=p.c;c.fillStyle=col;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)
}
function room(p){
 p.box(p.grad(0,0,W,H,field,'#dfd8bc'),0,0,W,H)
 p.box('#c6d1b7',50,46,102,133,7);p.line(paper,3,'M101 49v127m-48-64h96')
 p.box('#c3a882',0,291,W,93)
 p.line('#aa9070',2.5,'M0 322h608m-608 34h608')
}
function speaker(p,x,y,{who=0,s=1,reverse=false,mouth=0,point=0,reaction=0}){
 const skin=who?'#a77761':'#c89b7d',shadow=who?'#835b4d':'#9a755d',coat=who?teal:sage,hair=who?'#5b4d42':'#695a46'
 p.group(x,y,0,()=>{
  p.fill(coat,'M-59 91q5-62 33-82l28-2q40 4 57 84Z')
  p.fill(skin,'M-13-9H9v27h-22Z')
  const head='M-35-23q-13-28 12-51 16-12 39 1 16 8 19 24l7 13-9 7-6 16q-12 15-38 1-19-10-24-11Z'
  p.fill(skin,head);p.line(shadow,2.4,head)
  p.fill(hair,'M-34-31q-13-12-12-29 2-23 32-27 30 1 46 24-23 4-34-9-11 24-32 41Z')
  p.line(shadow,2.8,'M19-51h4m-14-6 14-1')
  if(mouth>0){p.oval(shadow,23,-25,8,mouth*.65);p.line('#f0c09d',1.2,'M17-27h11')}else p.line(shadow,2.1,`M15 ${-25-reaction*2}q6 4 15 0`)
  const hx=43+43*point,hy=69-98*point,cx=35+19*point,cy=66-32*point
  p.line('#5c776b',24,`M22 40Q${cx} ${cy} ${hx-3} ${hy+2}`)
  p.line(coat,20,`M22 40Q${cx} ${cy} ${hx-3} ${hy+2}`)
  p.oval(skin,hx,hy,12,7,-.2)
  if(point>.6)p.line(skin,6,`M${hx} ${hy}l20 -12`)
 },reverse?-s:s,s)
}
function bubble(p,x,y,w,side,dark,words,italics=false){
 const wall=dark?'#d9b49c':paper,edge=dark?clay:'#90a389'
 p.box(wall,x,y,w,76,12)
 p.box(edge,x+10,y+10,3,56,2)
 p.fill(wall,side==='left'?`M${x+32} ${y+68}l17 18 13-18Z`:`M${x+w-61} ${y+68}l18 19 10-19Z`)
 write(p,words,x+w/2+3,y+39,italics?22:24,ink,650)
}
function actualInterrupt(p,t){
 const f=interrupt40Pose(t)
 room(p)
 p.box('#ccd6bf',156,40,294,109,9)
 if(f.firstShown) bubble(p,25,53,262,'left',false,t<1.02?'We could start':'We could start with…')
 if(f.taking) bubble(p,298,54,282,'right',true,'But the deadline…')
 speaker(p,173,223,{who:0,s:1.06,mouth:f.aMouth,point:.20*(f.a?1:0),reaction:f.reaction})
 speaker(p,444-20*f.lean,228-10*f.lean,{who:1,reverse:true,s:1.06,mouth:f.bMouth,point:f.lean*.85})
 p.box(wood,26,292,556,35,8);p.line('#927d64',3,'M40 314h528')
 if(f.cut){
  p.line(clay,4,'M278 146l15 12-14 11 17 13')
  write(p,'First sentence cut short',304,354,25,ink,700)
 }
}
function actualTimer(p,t){
 const f=timer40Pose(t)
 room(p)
 p.box('#9eae9a',210,44,359,220,13)
 p.box(paper,218,41,343,206,11)
 p.line('#8f9d89',2.8,'M234 192h310')
 p.box('#bdb796',243,87,55,84,5)
 p.box('#99b0a5',306,111,45,61,5)
 p.box('#b3c1a8',360,68,52,104,5)
 p.line('#91a691',3,'M424 92h100m-100 20h74m-74 20h91m-91 20h69')
 for(let i=0;i<5;i++){
  const x=253+i*61
  p.box(i===f.current-1?clay:i<f.current?sage:'#dedac3',x,214,42,16,4)
 }
 write(p,`Slide ${f.current} / ${f.total}`,391,280,26,ink,720)
 speaker(p,115,221,{who:0,s:1.04,mouth:f.mouth,point:f.arm*.93})
 p.box(wood,51,307,134,29,6)
 p.box(f.rest?'#bcbe9f':clay,407,296,156,65,12)
 write(p,f.seconds,485,327,44,f.rest?ink:'#fff4d8',820)
 if(f.rest===0)write(p,'3 slides left',279,334,26,ink,730)
}
export const meeting40Motion=Object.freeze({
 interrupt:{id:'meeting40-interrupt',duration:4.68,poster:3.20,draw:actualInterrupt},
 'run out of time':{id:'meeting40-timer',duration:5.29,poster:4.45,draw:actualTimer},
})
