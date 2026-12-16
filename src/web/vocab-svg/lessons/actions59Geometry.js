import {PI,sin,cos,mix,ease,clip01,mod} from '../routine04/ink.js'
export const floor59=319
export const span59=(t,a,b)=>ease((t-a)/(b-a))
export const blend59=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
export const shift59=([x,y],dx,dy)=>[x+dx,y+dy]
const arc=(x)=>sin(PI*clip01(x))
const S=span59,B=blend59,P=shift59,floor=floor59
export function joint59(a,b,upper,lower,bend=1){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.0001
 const fixed=Math.max(Math.abs(upper-lower)+.001,Math.min(d,upper+lower-.001))
 const l=(upper*upper-lower*lower+fixed*fixed)/(2*fixed)
 const h=Math.sqrt(Math.max(0,upper*upper-l*l))*bend
 return [a[0]+(dx*l-dy*h)/d,a[1]+(dy*l+dx*h)/d]
}
const track59=(t,weight,rate,origin,move)=>{
 const ph=t*rate,phase=mod(ph,1),dist=move/rate,lap=Math.floor(ph),x=origin+lap*dist
 if(phase<weight)return [x,floor]
 const lift=(phase-weight)/(1-weight)
 return [x+dist*ease(lift),floor-44*arc(lift)]
}
export function run59Pose(t){
 const ts=Math.min(4.65,Math.max(0,t-.21)),speed=76,rate=1.36,fraction=.408
 const a=track59(ts,fraction,rate,143,speed),b=track59(ts+.5/rate,fraction,rate,120,speed)
 const center=139+ts*speed,bob=10*cos(ts*2*PI*rate*2-.37)
 const hip=[center,188+bob],lean=.31,sh=[center+26,111+bob]
 const swing=.5+.5*sin(ts*2*PI*rate)
 return {hip,lean,feet:[a,b],hands:[P(sh,-46+89*swing,42),P(sh,49-89*swing,49)],air:a[1]<floor-.5&&b[1]<floor-.5}
}
export function crawl59Pose(t){
 const ts=Math.min(4.55,Math.max(0,t-.21)),speed=58,rate=.85,travel=speed/rate,hip=[145+ts*speed,252],lean=1.39
 const anchor=(off,dx,dy)=>{
  const phase=(ts*rate)+off,u=mod(phase,1),base=dx+(Math.floor(phase)-off)*travel
  if(u<.61)return [base,floor-dy]
  const v=(u-.61)/.39
  return [base+travel*ease(v),floor-dy-26*arc(v)]
 }
 const hands=[anchor(0,246,4),anchor(.5,270,10)]
 const knees=[anchor(.5,143,11),anchor(0,154,6)]
 const feet=knees.map((k,i)=>P(k,-43,i?7:8))
 return {hip,lean,hands,knees,feet}
}
const ladderX=372,rungs=[311,271,231,191,151,111,71]
const ladderMoves=[
 [{from:2,to:3,a:.57,b:1.21},{from:3,to:4,a:2.60,b:3.23}],
 [{from:3,to:4,a:1.71,b:2.34},{from:4,to:5,a:3.71,b:4.33}],
 [{from:0,to:1,a:1.14,b:1.81},{from:1,to:2,a:3.24,b:3.90}],
 [{from:1,to:2,a:2.11,b:2.77},{from:2,to:3,a:4.06,b:4.65}],
]
export function climb59Pose(t){
 const contact=(i)=>{
  const x=i%2===0?ladderX-10:ladderX+12,seq=ladderMoves[i]
  for(const m of seq){
   if(t<m.a)return [x,rungs[m.from]]
   if(t<m.b){const h=S(t,m.a,m.b);return [x-26*arc(h),mix(rungs[m.from],rungs[m.to],h)]}
  }
  return [x,rungs[seq.at(-1).to]]
 }
 return {hip:[266+12*S(t,1.09,3.87),246-81*S(t,1.10,4.68)],lean:.38,
  hands:[contact(0),contact(1)],feet:[contact(2),contact(3)],ladderX,rungs}
}
export const jumpCamera59=Object.freeze({scale:.748,tx:76,ty:floor*(1-.748)})
export function jump59Pose(t){
 const lo=S(t,.25,.98),take=S(t,.98,1.24),land=S(t,2.57,2.83),stand=S(t,2.83,3.79)
 const u=clip01((t-1.23)/1.39),arcPx=110*4*u*(1-u),sink=24*lo*(1-take)+26*land*(1-stand)
 const x=304+55*u,y=181+sink-arcPx
 const arm=.28*(1-land)+.72*S(t,.84,1.41)*(1-S(t,2.36,2.82))
 return {hip:[x,y],lean:.13+.12*lo*(1-take),feet:[[x-13,floor-arcPx],[x+14,floor-arcPx]],
  hands:[[x-49-20*arm,y-64-54*arm],[x+36+37*arm,y-68-60*arm]],arcPx,sink}
}
export function fall59Pose(t){
 const tip=S(t,.46,1.33),drop=S(t,1.04,2.27),settle=S(t,2.21,3.2),a=.15+1.32*drop+.09*tip
 const x=234+147*drop,y=185+87*drop+8*settle
 const pivot=1-S(t,1.03,2.20)
 return {hip:[x,y],lean:a,feet:[[235+111*(1-pivot),floor-33*drop+20*settle],[250+70*(1-pivot),floor-54*drop+35*settle]],
  hands:[[x-36+33*drop,y-56+62*drop],[x+43+52*drop,y-58+68*drop]],drop,settle,matTop:floor-10}
}
export function chair59Pose(t,rise=false){
 const prog=S(t,.54,3.02),down=rise?1-prog:prog
 const hip=[mix(326,258,down),mix(169,229,down)]
 const lean=.12+.49*arc(down),s0=Math.sin(PI*down)
 const h0=[mix(309,318,down)+28*s0,mix(212,209,down)-14*s0]
 return {hip,lean,feet:[[323,floor],[347,floor]],hands:[h0,P(h0,18,8)],down,seat:[260,241]}
}
export function wind59Pose(t){
 const w=S(t,.60,.96)*(1-S(t,3.16,3.55)),phase=Math.max(0,t-.65)
 const rotation=phase<2.63?Math.min(2.63,phase)*4.8:2.63*4.8+2.7*(1-Math.exp(-(phase-2.63)*2))
 return {w,t,phase,rotation,mouth:[247,150],pin:[425,149]}
}
export function ball59Pose(t,kind){
 if(kind==='catch'){
  const close=S(t,1.4,1.85),receive=S(t,.42,1.83),absorb=S(t,1.83,2.19)
  const anchor=[mix(356,306,absorb),mix(169,181,absorb)]
  const ball=receive===1?anchor:[mix(535,anchor[0],receive),mix(115,169,receive)+32*arc(receive)]
  return {pressure:close,hip:[262-14*absorb,190+10*absorb],lean:.21-.13*absorb,
   hands:[P(anchor,-10-8*(1-close),-17-11*(1-close)),P(anchor,-4-14*(1-close),16+19*(1-close))],
   feet:[[258,floor],[308,floor]],ball,r:16,held:receive===1,event:1.83,kind}
 }
 if(kind==='throw'){
  const wind=S(t,.48,1.28),emit=S(t,1.29,1.91),fly=clip01((t-1.91)/2.63),follow=S(t,1.91,2.17)
  const hand=[mix(251-61*wind,366,emit)+40*follow,153-38*wind+13*emit+51*follow]
  const atRelease=[366,128],r=16
  const ball=t<1.91?P(hand,r,0):[atRelease[0]+r+185*fly,atRelease[1]-45*arc(fly)+88*fly]
  return {hip:[249+35*emit,189],lean:.05-.51*wind*(1-emit)+.42*emit,hands:[hand,[270+38*emit,198]],feet:[[238,floor],[309,floor]],ball,r,held:fly<=0,event:1.91,kind}
 }
 const kick=kind==='kick',event=kick?1.73:1.45,lift=S(t,.49,.96),drive=S(t,.96,event),shot=clip01((t-event)/2.47),settle=S(t,event,event+.74)
 const x=kick?373:378,y=kick?floor-16:120,r=16
 const striking=kick?[mix(294-68*lift,x-r-22,drive)+31*settle,mix(floor-28*lift,y+10,drive)-24*arc(settle)]:
  [mix(256-28*lift,x-r-4,drive)+18*settle,mix(158-76*lift,y-2,drive)+73*settle]
 const bx=kick?x+177*shot:t<event?x+144*(1-S(t,.39,event)):x+165*shot
 const by=kick?y-36*arc(shot):t<event?y-23*arc(S(t,.39,event)):y+73*shot-61*arc(shot)
 return {hip:[285+8*drive,187-(kick?1:13)*drive],lean:.14+.27*drive,
  hands:kick?[[233,171],[321,140]]:[striking,[276,184]],feet:kick?[[270,floor],striking]:[[263,floor],[313,floor]],
  ball:[bx,by],r,striking,held:false,event,kind}
}
export function lift59Pose(t){
 const squat=S(t,.26,.99),grip=S(t,.86,1.21),up=S(t,1.29,3.12),clear=S(t,3.12,3.36)
 const box=[382,289-91*up],hip=[279+24*squat-22*up,175+50*squat-53*up],reach=grip
 const handles=[[box[0]-49,box[1]+4],[box[0]-19,box[1]+17]]
 return {box,hip,lean:.09+.62*squat*(1-up)+.22*up,hands:[B([295,221],handles[0],reach),B([331,214],handles[1],reach)],
  feet:[[296,floor],[326,floor]],handles,up,clear}
}
export function door59Pose(t,close=false){
 const u=S(t,.57,3.48),angle=1.17*(close?1-u:u),hinge=[339,81],far=[hinge[0]+131*cos(angle),hinge[1]+34*sin(angle)],height=233
 const handle=B(P(hinge,0,116),P(far,0,116),.82)
 return {angle,hinge,far,height,handle,gap:131*(1-cos(angle)),hip:[handle[0]-86,196],lean:.31-.20*sin(angle),
  hands:[handle,[handle[0]-120,224]],feet:[[308,floor],[341,floor]],closes:close}
}
export function cart59Pose(t,pull=false){
 const u=S(t,.59,3.6),x=mix(pull?462:369,pull?369:462,u),h=[x-42,172],hip=[245+(x-369)*.46,185]
 const lw=29
 return {x,hip,lean:pull?.47-.33*u:.23+.39*u,hands:[h,P(h,-5,5)],feet:[[235,floor],[299,floor]],
  handle:h,wheels:[x+18,x+105],wheelY:floor-lw,wheelR:lw,rotation:(x-(pull?462:369))/lw,pull,u}
}
export function shake59Pose(t){
 const amount=S(t,.46,1.06)*(1-S(t,3.57,4.19)),v=(t-.42)*2*PI*2.04
 const x=389+38*amount*sin(v),y=165+5*amount*sin(2*v+.29),a=.15*amount*cos(v)
 return {jar:[x,y],tilt:a,amount,hip:[244,188],lean:.22+.07*amount*sin(v),hands:[[x-23,y+14],[280,222]],feet:[[234,floor],[281,floor]],
  fillerLag:amount*sin(v-1.36),phase:v}
}
