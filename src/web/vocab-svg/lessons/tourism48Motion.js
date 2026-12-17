import {W,H,ease,sin,mix} from '../routine04/ink.js'

const ink='#444c44',paper='#f4e9cb',sky='#e9e7cc',tree='#99ae92',sea='#749497',rust='#ad6b55',sand='#c5aa83'
const f=(t,a,b)=>ease((t-a)/(b-a))
export function stopOff48Pose(t){
 const arrive=f(t,.22,1.28),leave=f(t,4.37,5.6)
 const carX=mix(-98,227,arrive)+447*leave,doorX=carX+21
 const out=f(t,1.37,1.89),shop=f(t,1.85,2.65),returning=f(t,3.08,3.88),inside=f(t,3.88,4.26)
 const x=doorX+32*out+160*shop-159*returning-33*inside,depth=mix(270,309,out*(1-inside))
 const inCar=t<1.43||t>=4.2,carDoor=t>=1.42&&t<2.02||t>=3.81&&t<4.23
 const routeX=t<1.3?mix(69,302,arrive):mix(302,539,leave)
 return {carX,doorX,x,depth,inCar,carDoor,routeX,bag:t>=2.85,actorScale:.52+.48*out*(1-inside),actorAlpha:f(t,1.43,1.59)*(1-f(t,4.02,4.2)),moving:(!inCar&&(t<2.65||t>=3.08)),
          dir:t>=3.08?-1:1,stage:t<1.42?'Travelling to the coast':t<4.26?'A quick stop in Riverside':'Back on the way to the coast'}
}
export function seeOff48Pose(t){
 const trainX=213+35*Math.max(0,t-.83)**2,windowX=trainX+100
 const lifted=f(t,.38,.93)*(1-f(t,4.1,4.65)), wave=lifted*sin((t-.46)*8.7)
 const friendPose=(t)=>.55*f(t,.46,1.03)*(1-f(t,3.27,3.69))+sin((t-.49)*8)*.15
 const friendHand=friendPose(t)
 return {trainX,windowX,fx:153,fy:320,lifted,wave,friendHand,
         waverShoulder:[166,246],waverElbow:[166+25*lifted,270-40*lifted],
         waverWrist:[170+31*lifted+9*wave,289-81*lifted+5*wave],
         stage:t<.94?'A friend comes to the station':windowX<608?'Waving as the train leaves':'One leaves; the other stays'}
}
function word(p,s,x,y,size=24,weight=650,col=ink){
 const c=p.c;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)
}
function base(p,bg=sky){
 p.box(p.grad(0,0,W,H,bg,'#cfdbc0'),0,0,W,H)
 p.fill('#c0c9aa','M0 166q94-46 175-10 115-50 216-4 118-53 217 7v105H0Z')
}
function marker(p,x,y,text,active){
 p.oval(active?rust:'#9cab97',x,y,active?9:6)
 word(p,text,x,y+25,17,660)
}
function body(p,x,y,d,walk=0,bag=false,tone='guest',scale=1){
 const skin=tone==='friend'?'#a67657':'#bf8f73',shirt=tone==='friend'?'#6b8c91':rust,hair=tone==='friend'?'#4f4543':'#615147'
 const gait=walk?sineStep(x):0
 p.group(x,y,0,()=>{
  p.line('#697b73',13,`M-7 -39q-3 20 ${-8-9*gait} 35m17-35q4 23 ${10+9*gait} 35`)
  p.box('#515d54',-16-9*gait,-7,15,7,3);p.box('#515d54',3+9*gait,-7,16,7,3)
  p.fill(shirt,'M-21-36q0-39 15-49 10-7 20 5 8 10 10 44Z')
  p.box('#c5ad82',-23,-73,13,27,6)
  p.box(skin,-4,-92,11,13,4);p.oval(skin,4,-103,14,17)
  p.fill(hair,'M-7-98q-9-12 0-20 19-10 27 6-1 7-10 4-2 5-17 10Z')
  p.line('#6c5548',1.5,'M14-103h1m-6 7q4 1 5-2')
  const hand=20+gait*4
  if(tone==='friend'){
   p.line(shirt,12,'M-15-73q-10 14-9 30');p.line(skin,7,'M-24-47v8')
  }else{
   p.line(shirt,12,`M10-73Q11-53 ${hand}-53`);p.line(skin,7,`M${hand-4}-56l4 5`)
  }
  if(bag){p.line('#85694f',2.3,`M${hand-1}-55q6-4 7 6`);p.box('#dcc096',hand-5,-49,19,21,2);p.line('#a78667',1.4,`M${hand-3}-43h15`)}
 },d*scale,scale)
}
function sineStep(x){return sin(x/8)}
function shop48(p){
 p.box('#c6ab86',365,150,174,112,7)
 p.fill('#97846b','M355 151h196l-13-26H371Z')
 p.box(paper,406,142,94,26,4);word(p,'BAKERY',453,156,16)
 p.box('#a7b3a1',380,182,46,55,4);p.box('#d3c9a7',387,187,31,39,3)
 p.line(ink,2,'M402 187v42m-14-13h29')
 p.box('#829587',433,177,43,81,4);p.box('#e1d5a7',440,184,28,44,2)
 p.oval(paper,462,240,3.5)
 p.box('#b5b69b',492,185,31,48,3);p.line(ink,2,'M507 188v39')
 p.box('#9b9f83',425,258,59,8,2)
}
function car48(p,s){
 p.group(s.carX,273,0,()=>{
  p.oval('#52655b40',7,33,94,7)
  const silhouette='M-98 4v-18q5-17 33-22l25-32q6-5 17-7h50q20 0 30 10l27 36q24 7 27 19v24q-6 9-18 9H-85q-13-1-13-19Z'
  p.fill(sea,silhouette);p.line(ink,2.6,silhouette)
  p.fill('#cbdaca','M-45-37l18-29h26v29Zm50-29h20q15 1 23 8l18 21H5Z')
  p.line('#566e67',2.3,'M1-33v46m66-49v49m-114-6H65m-39-30h13')
  if(s.inCar){
   p.mask('M5-66h20q15 1 23 8l18 21H5Z',()=>{
    p.oval('#b9896e',30,-56,9,12);p.fill('#635148','M23-55q-7-10 6-15 11-2 13 7-5 8-19 8Z');p.fill(rust,'M14-38q10-18 23-12 12 5 13 17H13Z')
   })
  }
  if(s.carDoor){p.fill('#8ca69d','M3-32l40 4 10 52-48-7Z');p.line(ink,2.2,'M3-32l40 4 10 52-48-7Z')}
  p.box('#e4d3ad',83,-22,19,13,4);p.box('#a97a65',-98,-12,11,13,3)
  for(const wx of [-64,72])p.group(wx,22,s.carX/14,()=>{
   p.oval('#576659',0,0,17);p.oval('#a7b09b',0,0,8);p.line('#697a6c',1.9,'M-5 0h10m-5-5v10')
  })
 })
}
function stopOff(p,t){
 const s=stopOff48Pose(t)
 base(p);shop48(p)
 p.box('#b0b4a4',0,265,W,47)
 for(let k=0;k<11;k++)p.box('#e4dfc8',k*62,296,37,2,1)
 p.box('#ccba95',0,311,W,73)
 p.line('#9fa088',3,'M0 312H608')
 car48(p,s)
 if(!s.inCar)p.fade(s.actorAlpha,()=>body(p,s.x,s.depth,s.dir,s.moving,s.bag,'guest',s.actorScale))
 p.box('#efe8d0',29,15,550,82,10)
 p.line('#8d9e90',3.4,'M69 39h470');p.line(sea,4,`M69 39h${s.routeX-69}`)
 marker(p,69,39,'Start',s.routeX<100);marker(p,302,39,'Riverside',s.routeX>290&&s.routeX<315)
 marker(p,539,39,'The coast',s.routeX>520);p.oval(rust,s.routeX,39,7)
 p.box('#e1d3b2',0,346,W,38);word(p,s.stage,304,365,25)
}
function station(p){
 base(p,'#e7e6ce')
 p.box('#bac6ae',0,109,W,91)
 p.box('#d8d5b2',0,93,W,15)
 p.line('#92a18e',4,'M54 109v91m499-91v91m-296-91v91')
 p.box('#e6dfbf',40,48,179,44,5);word(p,'Platform 2',129.5,69,23)
 p.box('#969f8f',0,242,W,35);p.line('#d0cbb3',3,'M0 256h608')
 p.box('#d0b997',0,273,W,111);p.line('#f1e2b1',4,'M0 282h608')
 p.line('#aa9579',3,'M0 309h608m-608 21h608')
}
function train(p,s){
 p.group(s.trainX,0,0,()=>{
  const face='M-226 228V137q0-19 20-19h400q29 0 62 26l39 28q9 7 9 20v36Z'
  p.fill('#c6b18f',face);p.line(ink,3,face);p.line(sea,6,'M-226 212h528')
  for(const cx of [-172,27,148]){
   p.box('#829a96',cx,145,58,43,5);p.box('#c7d9c6',cx+4,149,50,35,3);p.line('#8fa8a1',1.8,`M${cx+29} 150v33`)
  }
  p.box('#99aaa0',76,141,49,47,6)
  p.mask('M79 145h43v39H79Z',()=>{
   p.box('#d4ddbd',79,144,44,42,4);p.oval('#c08c72',97,160,9,11)
   p.fill('#5f4e45','M89 159q-5-13 7-14t12 10l-5 2q-4-4-8 0Z')
   p.fill('#a39175','M83 183q8-15 17-13t15 13Z')
   const wx=114+7*s.friendHand,wy=165-16*s.friendHand
   p.line('#a39175',5,`M101 174Q109 171 ${wx} ${wy+5}`);p.oval('#c08c72',wx,wy,3.5,5.2)
  })
  p.line(ink,2,'M77 141h48v47H77Z')
  p.box('#b4c6b3',247,152,28,20,5);p.box('#f1deb0',283,197,13,10,3)
  p.box('#ac8e76',-65,144,62,82,6);p.line(ink,1.8,'M-34 146v78m-19-68h12m14 0h12')
  for(const x of [-168,181]){p.oval('#65736a',x,236,20,10);p.oval('#a5ac95',x,236,8,5)}
 })
}
function waver(p,s){
 body(p,s.fx,s.fy,1,0,false,'friend')
 const [sx,sy]=s.waverShoulder,[ex,ey]=s.waverElbow,[wx,wy]=s.waverWrist
 p.line('#6b8c91',13,`M${sx} ${sy}L${ex} ${ey}`)
 p.line('#a67657',8,`M${ex} ${ey}L${wx} ${wy}`)
 p.oval('#a67657',wx,wy-2,5.5,8,-s.wave*.3)
}
function seeOff(p,t){
 const s=seeOff48Pose(t)
 station(p);train(p,s);waver(p,s)
 p.box('#e1d3b2',0,347,W,37);word(p,s.stage,304,366,25)
}
export const tourism48Motion=Object.freeze({
 'stop off':{id:'tourism48-stop',duration:6.27,poster:2.97,draw:stopOff},
 'see somebody off / see off somebody':{id:'tourism48-farewell',duration:5.19,poster:2.3,draw:seeOff},
})
