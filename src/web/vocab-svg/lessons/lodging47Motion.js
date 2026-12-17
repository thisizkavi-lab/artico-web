import {W,H,PI,ease,cos,sin,mix} from '../routine04/ink.js'
const ink='#495b53',paper='#f3e9ce',stone='#e2ddc1',floor='#c1a480',sage='#99ac8c',aqua='#779391',gold='#cfb17d',rust='#ad745e'
const span=(t,a,b)=>ease((t-a)/(b-a))
const RUNWAY=304
const gear={main:[-29,37,12],nose:[90,41,8]}
const rotate=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
export function arrival47Pose(kind,t){
 const inward=kind==='check in'
 const approach=inward?span(t,.29,1.25):1
 const exit=inward?span(t,2.94,4.1):span(t,2.84,4.14)
 const x=inward?mix(101,232,approach)+61*exit:232-112*exit
 const y=262
 const meet=[318,230]
 const guestOwns=inward?t>=2.14:t<2.14
 const clerkOwns=!guestOwns
 const swap=span(t,1.35,2.14),release=span(t,2.14,2.89)
 const guestRest=[x+54,243],clerkRest=[370,242]
 const goGuest=inward?span(t,1.6,2.14):swap
 const goClerk=inward?swap:span(t,1.65,2.14)
 const back=({start,phase,end})=>[mix(start[0],end[0],phase),mix(start[1],end[1],phase)]
 const guest=t<2.14?back({start:guestRest,phase:goGuest,end:meet}):back({start:meet,phase:release,end:guestRest})
 const clerk=t<2.14?back({start:clerkRest,phase:goClerk,end:meet}):back({start:meet,phase:release,end:clerkRest})
 const card=guestOwns?guest:clerk
 return {x,y,guest,clerk,guestOwns,clerkOwns,card,swap,exit,inward,atDesk:approach>.98&&exit<.25,travelling:inward?approach<.97||exit>.02:exit>.02}
}
export function landing47Pose(t){
 const contact=2.34,noseContact=3.28,air=t<contact,roll=t>=contact
 const levelling=span(t,contact,noseContact)
 const pitch=mix(-.15,0,levelling)
 const [_,mainDy]=rotate(gear.main[0],gear.main[1],pitch)
 const [__,noseDy]=rotate(gear.nose[0],gear.nose[1],pitch)
 const airHeight=air?96*(1-span(t,.35,contact)):0
 const y=RUNWAY-mainDy-gear.main[2]-airHeight
 const touchX=127+60*(contact-.16), along=Math.min(2.59,Math.max(0,t-contact))
 const x=t<contact?127+60*Math.max(0,t-.16):touchX+60*along-4.7*along*along
 const mainBottom=y+mainDy+gear.main[2],noseBottom=y+noseDy+gear.nose[2]
 const dRoll=Math.max(0,x-touchX)
 return {x,y,pitch,mainBottom,noseBottom,air,roll,noseDown:noseContact<=t,dRoll,contact,noseContact}
}
function word(p,s,x,y,size=27,col=ink,weight=680){
 const c=p.c;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)
}
function guestBody(p,x,y,face=1,guest=true,walk=0){
 const skin=guest?'#c38d70':'#a97b62',coat=guest?rust:aqua,hair=guest?'#655043':'#533f3e'
 p.group(x,y,0,()=>{
  if(guest){
   const q=4*walk;
   p.line('#6e7866',16,`M-6 -21Q-7 18 ${-20+q} 52m20-73q8 26 ${11-q} 73`)
   p.box(ink,-27+q,47,23,8,4);p.box(ink,8-q,47,21,8,4)
  }
  p.fill(coat,'M-42 1q3-41 19-62 22-18 46-10 20 0 30 36L43 0Z')
  p.fill(skin,'M-9-76h20v15H-9Z')
  p.oval(skin,2,-94,22,26)
  p.fill(hair,'M-19-84q-16-20 6-36 26-19 41 10-14 9-28-7-5 16-19 33Z')
  p.line('#8c6851',2.1,'M15-94h4m-9 13q4 3 10-1')
 },face,1)
}
function arm(p,from,to,shirt,skin){
 const [x,y]=from,[u,v]=to
 const ex=mix(x,u,.44),ey=mix(y,v,.53)+13;
 p.line(shirt,23,`M${x} ${y}Q${ex} ${ey} ${mix(x,u,.63)} ${mix(y,v,.69)}`)
 p.line(skin,14,`M${mix(x,u,.63)} ${mix(y,v,.69)}L${u} ${v}`)
 p.oval(skin,u,v,9,6,-.14)
}
function case47(p,x,y,pos){
 p.box('#a87868',x-20,y-38,40,49,8)
 p.box('#c19178',x-15,y-33,30,37,6)
 p.line(ink,3,`M${x-7} ${y-37}v-30h14v30`)
 for(const key of [-12,12])p.group(x+key,y+12,pos/8,()=>{
  p.oval(ink,0,0,5);p.line(paper,1,'M-3 0h6')
 })
}
function lobby(p,f,t){
 p.box(p.grad(0,0,W,H,'#f2ead0',stone),0,0,W,H)
 p.box('#c1caaa',34,70,115,224,10)
 p.box('#dbddbd',46,82,91,206,6)
 p.line('#9faf95',3,'M91 82v204m-44-113h87')
 p.box('#b6c2a3',409,74,154,121,9)
 p.line('#829681',2.6,'M486 82v103m-61-52h122')
 p.box('#d2be9b',0,310,W,74)
 p.line('#ad9679',3,'M0 322h608m-608 26h608')
 p.box('#c2ac81',319,57,191,42,7);word(p,'Reception',415,78,24)
 const face=!f.inward&&f.exit>.13?-1:1;
 const roll=f.travelling?sin(f.x/8):0
 guestBody(p,413,255,-1,false)
 p.box('#9eac91',434,214,75,40,5)
 p.box('#ad9877',298,257,265,64,8)
 p.box('#c2ac88',292,245,277,17,6)
 p.line('#948263',2.4,'M304 275h250m-234 9h217')
 guestBody(p,f.x,f.y,face,true,roll)
 const offset=-65,caseX=f.x+offset,handle=[caseX,248]
 case47(p,caseX,308,f.x)
 arm(p,[f.x+face*5,218],handle,'#ad745e','#c38d70')
 if(f.atDesk||f.exit<.5)arm(p,[f.x+19,217],f.guest,'#ad745e','#c38d70')
 arm(p,[394,213],f.clerk,'#779391','#a97b62')
 p.box('#8fae96',f.card[0]-10,f.card[1]-9,25,13,3)
 p.line(ink,1.25,`M${f.card[0]-7} ${f.card[1]-6}h14`)
 p.box('#d5caac',0,346,W,38)
 word(p,f.inward?(f.guestOwns?'Guest receives the room card':'Guest arrives with luggage'):(f.guestOwns?'Guest prepares to leave':'Guest returns the room card'),304,366,24)
}
function plane(p,f){
 p.group(f.x,f.y,f.pitch,()=>{
  const fus='M-107-12q13-17 38-18L76-29q24 5 41 17l21 17q4 6-13 8l-198 1-43-8Z'
  p.fill('#d8dfbd',fus);p.line('#738c81',3.2,fus)
  p.fill(aqua,'M-105-12l-23-42h20l40 37Z');p.line('#69847b',2.2,'M-128-54h20l40 37')
  p.line('#8eaa9a',3,'M-104 2h222')
  p.fill('#77978d','M-11-3 23-1-28 40h-31Z');p.line('#66887d',2.3,'M-11-3 23-1-28 40h-31Z')
  p.fill('#aebfa6','M3 15 45 14q12 3 13 11-6 10-22 11H0q-10-10 3-21Z')
  p.fill('#829a8c','M96-18l14 5 10 9-28-1Z')
  for(let i=0;i<7;i++)p.oval('#8ba99c',-53+i*20,-12,4,3)
  for(const k of ['main','nose']){
   const [x,y,r]=gear[k],turn=f.dRoll/r
   p.line('#5d6b62',5,`M${x} 10v${y-10}`)
   p.oval(ink,x,y,r);p.oval('#b5bd9f',x,y,r*.43)
   p.group(x,y,f.roll?turn:0,()=>p.line('#758a7c',1.35,`M${-r*.65} 0h${r*1.3}`))
  }
 })
}
function runway(p,t){
 const f=landing47Pose(t)
 p.box(p.grad(0,0,W,H,'#e9e9cf','#d0dec2'),0,0,W,H)
 p.oval('#f4e9c5',94,77,47)
 p.fill('#bacead','M0 252q102-67 203-11 114-88 189-21 109-56 216 18v66H0Z')
 p.box('#9fa896',0,304,W,80)
 p.line('#eff0d2',3,'M0 305h608')
 for(let n=0;n<12;n++)p.box('#d6d8be',n*58,322,33,3,1)
 p.oval('#627d6c30',f.x,306,116-f.noseBottom*.083,5)
 plane(p,f)
 word(p,f.air?'Wheels above the runway':f.noseDown?'All wheels rolling':'Main wheels touch first',304,362,26)
}
export const lodging47Motion=Object.freeze({
 'check in':{id:'lodging47-in',duration:4.82,poster:2.67,draw:(p,t)=>lobby(p,arrival47Pose('check in',t),t)},
 'check out':{id:'lodging47-out',duration:4.82,poster:3.12,draw:(p,t)=>lobby(p,arrival47Pose('check out',t),t)},
 'land at the airport':{id:'lodging47-land',duration:5.33,poster:3.66,draw:runway},
})
