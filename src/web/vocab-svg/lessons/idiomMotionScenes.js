import { W,H,TAU,PI,ease,clip01,mix,cos,sin,ink } from '../routine04/ink.js'

const skin='#dc9d76',hair='#4d3e4c',cloth='#588980'
const shift=(t,a,b)=>ease((t-a)/(b-a))
const pulse=(t,a,b)=>t<=a||t>=b?0:sin(PI*(t-a)/(b-a))**2
const count=3.05
const placement=2.71

export function deadlinePose(t){
 const slide=shift(t,1.98,placement)
 return {time:Math.max(0,count-t),x:mix(447,358,slide),y:mix(253,213,slide),tilt:mix(-.32,0,slide),
   hand:shift(t,.5,1.06)*(1-shift(t,2.74,3.05)),completion:t>=placement,zero:t>=count}
}
const puzzle='M-39-32H-8q3-6 0-10t5-8q7-2 10 5t-1 13h33V-9q-5 6-10 3-7-4-11 1-6 7 1 12 5 3 10-3 6-3 10 0V32H8q-7-4-2-12 2-5-3-8-9-4-12 3-1 5 3 9t-2 8h-31V9q5-3 10 1t10-1q6-6 1-12-5-4-10 0t-11 1Z'

function timer(p,t,x=498,y=91){
 const {box,line}=p
 box('#5c565f',x-63,y-33,126,70,10)
 box('#a3a998',x-54,y-24,108,49,6)
 box('#d4d5ae',x-48,y-19,96,39,3)
 p.c.save();p.c.font='700 24px monospace';p.c.fillStyle=t===0?'#9c6959':'#585c57';p.c.textAlign='center';p.c.textBaseline='middle'
 p.c.fillText('0:0'+Math.ceil(t),x,y+2);p.c.restore()
 line('#e2d6b3',2,'M474 112h48')
}
function jigsaw(p,t){
 const {box,fill,line,oval,group,fade,grad}=p
 const f=deadlinePose(t)
 box(grad(0,0,W,H,'#c7a68a','#d6bd98'),0,0,W,H)
 for(const y of [65,127,194,267,333])line('#b59678',2,'M0 '+y+'H608')
 box('#6c7971',122,116,287,200,11);box('#c0c09e',132,125,268,184,8)
 box('#d9d1a8',138,131,253,174,7)
 fill('#9dab96','M144 245Q193 152 239 215Q265 250 316 220L389 289V304H141Z')
 fill('#c7a476','M141 263Q210 234 266 258Q316 266 387 244V304H141Z')
 line('#7f8e84',2,'M222 133v30q-24-9-19 8 1 7 17 3v40q-17-8-16 5 2 8 16 5v30q18-7 18 7-1 7-18 4v38M305 133v30q16-9 18 4 0 10-17 5v44q10-14 18-7 7 7-12 14v32q20-7 18 7 0 9-18 4v37M140 191h34q-1-17 11-14 7 3 2 14h51q-1 18 9 16 8-2 5-18h53m-165 63h42q-4 13 9 14 9 1 7-16h41q1-17 10-17 8 0 4 17h36')
 group(353,217,0,()=>{fill('#817d6b',puzzle);line('#655f57',2,puzzle)})
 timer(p,f.time)
 group(f.x-5,f.y+4,f.tilt,()=>{ fill('#7f9e8e',puzzle);line('#586b66',2.3,puzzle);line('#b7bf9d',2.6,'M-25-13Q-5-24 25 4');fill('#d6b184','M-37 13q45-14 74 4v14h-30q-7-4-5-11-4-8-13-4-6 7-1 15h-25Z') })
 // The two visible fingers follow the same target coordinates as the piece.
 const grip=[f.x+20,f.y-19]
 const retreat=shift(t,2.71,3.1)
 const gripX=mix(grip[0],494,retreat),gripY=mix(grip[1],208,retreat)
 if(t>.38){
  const handVisibility=shift(t,.38,.62)*(1-shift(t,3.5,3.86))
  fade(handVisibility,()=>{
   line('#4d6b64',42,`M627 274Q556 248 ${gripX+28} ${gripY+19}`)
   line(cloth,32,`M627 274Q554 245 ${gripX+28} ${gripY+19}`)
   line('#996651',16,`M${gripX+29} ${gripY+19}L${gripX} ${gripY}`)
   line(skin,11,`M${gripX+28} ${gripY+19}L${gripX} ${gripY}`)
   oval(skin,gripX,gripY,11.5,8.4,.33)
   if(!f.completion)line('#986552',2.1,`M${gripX-5} ${gripY+2}l9 5`)
  })
 }
 if(f.completion&&!f.zero){
  line('#eee0af',3,'M378 169l9-7m-2 13 10-4')
 }
 fade(shift(t,3.78,4.2),()=>box('#d7ba94',0,0,W,H))
 fade(1-shift(t,0,.13),()=>box('#d7ba94',0,0,W,H))
}
const rhythm=1.91,period=.74
export function skipPose(t){
 const ago=t-rhythm
 if(ago>=0){
  const f=(ago/period)%1
  const lift=41*pulse(f,.235,.765)
  return {f,lift,center:198-140*cos(TAU*f),tangled:false,stage:'rhythm',front:f>.16&&f<.82}
 }
 let f,lift=0,tangled=false,stage
 if(t<.72){
  f=mix(.08,.5,shift(t,0,.59));tangled=t>.53;stage='first snag'
 }else if(t<.99){
  f=(mix(.5,1.04,shift(t,.72,.99)))%1;stage='step around rope'
 }else if(t<1.62){
  f=mix(.04,.5,shift(t,.99,1.53));lift=24*pulse(t,1.02,1.34);tangled=t>1.45;stage='second snag'
 }else{
  f=(mix(.5,1,shift(t,1.62,rhythm)))%1;stage='step around rope'
 }
 return {f,lift,center:198-140*cos(TAU*f),tangled,stage,front:f>.16&&f<.82}
}

function skipping(p,t){
 const {box,fill,line,oval,fade,grad}=p
 const f=skipPose(t),shiftY=f.lift
 box(grad(0,0,W,H,'#e5d5b9','#bfd2c1'),0,0,W,H)
 box('#b6ad92',0,293,W,91)
 line('#e6d3aa',4,'M0 337H608');line('#a39380',2,'M0 292H608')
 box('#94a891',46,155,156,10,4);line('#897e6c',5,'M65 164l-4 57m115-57 6 57')
 box('#9d8471',478,144,59,66,4)
 fill('#779380','M493 143q-21-20-17-47 30 17 27 39 2-41 24-47 1 31-12 50z')
 box('#cbac89',126,38,107,68,7);box('#c8d3b4',132,44,95,54,4);line('#e8d8b4',3,'M181 44V98M132 71H227')
 oval('#786e6555',305,341,52-(shiftY*.39),9)
 const handDrop=f.tangled?15:3*sin(TAU*f.f)
 const left=[220,223-shiftY+handDrop],right=[389,223-shiftY+handDrop]
 const center=f.tangled?342:f.center
 const top=2*center-(left[1]+right[1])/2
 const rope=f.tangled
  ?`M${left}Q229 334 281 338Q306 350 317 330Q366 344 ${right}`
  :`M${left}Q303 ${top} ${right}`
 const renderRope=()=>{line('#a3655b',5,rope);line('#e5a988',2,rope)}
 if(!f.front)renderRope()
 const hipY=245-shiftY
 const heel=336-shiftY
 line('#4d5966',20,`M286 ${hipY}Q275 ${282-shiftY+shiftY*.34} 281 ${heel-7}M319 ${hipY}Q333 ${286-shiftY+shiftY*.3} 326 ${heel-6}`)
 fill('#9d655a',`M268 ${heel-9}q16-7 24 2l7 8h-38q-2-5 7-10ZM319 ${heel-9}q16-7 24 2l7 8h-38q-2-5 7-10Z`)
 fill(cloth,`M272 ${hipY+1}q-10-42 2-74q14-16 34-16 28 0 37 23l-11 67q-27 9-62 0Z`)
 line('#8bada0',3,`M276 ${179-shiftY}q28-13 62-2m-64 10q30-11 63-2`)
 const collarY=169-shiftY
 box(skin,294,collarY-38,22,29,6)
 oval(skin,302,120-shiftY,34,41,.07)
 fill(hair,`M270 ${123-shiftY}q-18-31 8-46 32-19 57 11l4 20q-17-3-37-19-7 17-32 34Z`)
 line('#715569',2.3,`M273 ${97-shiftY}q10-17 26-18m8 4q11 2 21 12`)
 const y=113-shiftY
 line(ink,2.2,`M284 ${y}q6 ${f.tangled?3:-3} 11 0m15 0q6 ${f.tangled?3:-3} 12 0`)
 line('#9d6c5e',2.5,`M296 ${y+23}q8 ${f.tangled?-6:7} 17-1`)
 for(const [hand,shoulder,local] of [[left,[276,178-shiftY],251],[right,[338,178-shiftY],359]]){
  const arm=`M${shoulder}Q${local} ${220-shiftY} ${hand}`
  line('#4b6766',15,arm);line(cloth,11,arm)
  oval(skin,...hand,9);line('#644c58',4,`M${hand[0]-6} ${hand[1]+5}l9-8`)
 }
 if(f.front)renderRope()
 if(f.tangled)line('#bb7d65',3,`M258 325l-11-6m13 0-9-10`)
 fade(shift(t,4.66,5.04),()=>box('#ddcdb0',0,0,W,H))
 fade(1-shift(t,0,.12),()=>box('#ddcdb0',0,0,W,H))
}
export const idiomMotionScenes={
 deadline:{id:'deadline-last-piece',draw:jigsaw,duration:4.25,poster:2.62},
 rhythm:{id:'learn-skipping',draw:skipping,duration:5.05,poster:2.29},
}
