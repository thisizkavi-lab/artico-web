import { W,H,TAU,PI,ink,milk,clip01,ease,mix,sin,cos,mod,turn } from './ink.js'

const skin='#dfa581', shade='#bb795e', light='#f3c49f', hair='#35334c'
const teal='#367b78', aqua='#6ba598', midnight='#354454', slipper='#b26050'
const glow='#eebb7d', dawn='#d9d5bb'
const between=(t,a,b)=>ease((t-a)/(b-a))
const swell=(t,a,b,c)=>between(t,a,b)*(1-between(t,b,c))

function room(p,wide=false) {
  const {box,fill,line,oval,grad}=p
  box(grad(0,0,W,H,'#efdfc5','#c6cac0'),0,0,W,H)
  box(grad(0,300,0,H,'#b4a38c','#b7a28e'),0,312,W,H-312)
  line('#9f9684',3,'M0 311H608')
  const x=wide?78:387
  box('#879b91',x-7,26,140,132,8)
  box(grad(0,30,0,152,'#91b8bd','#eee2b5'),x,33,126,118,4)
  oval('#f6d5a0',x+91,86,19)
  fill('#829f8f',`M${x} 129q24-25 58-13t68 5v30H${x}Z`)
  line('#d9c4a8',5,`M${x+61} 34v117M${x} 98h126`)
  box('#96795f',x-13,148,152,10,4)
  fill('#e7bf8f79',wide?'M158 158L325 311H501L216 158Z':'M463 158L222 312H331L528 158Z')
}

function glowLines(p,x,y,strength,side) {
  const {line,fade}=p
  fade(strength,()=>{
    line('#ab5949',4,`M${x} ${y}q${11*side} -9 ${20*side} -6m${-21*side} -6q${9*side} -12 ${21*side} -13`)
  })
}

export function alarmPose(t) {
  const point=between(t,.48,1.18)*(1-between(t,3.82,4.2))
  const sound=between(t,1.18,1.31)*(1-between(t,2.75,3.12))
  const tilt=.57*swing(t-1.18)*sound
  return {minute:mix(-6,0,point),hour:mix(209.5,210,point),sound,tilt}
}
function swing(t){return sin(t*TAU*2.35)}

export function alarmScene(p,t) {
  const {box,oval,line,fill,group,grad,fade}=p
  room(p)
  box('#986f58',73,306,462,50,8);box('#bb8d67',63,294,481,24,8)
  line('#deb494',4,'M83 299H525')
  oval('#594d4b42',308,291,122,14)
  box('#7f654e',419,253,62,38,5);box('#b38a61',412,246,77,14,5)
  fill('#694955','M435 253Q401 223 420 202Q464 206 454 249z M451 251Q459 215 480 212Q497 240 451 254Z')
  line('#b47972',3,'M426 213Q444 229 444 246M480 220Q474 237 455 249')
  const {minute,hour,sound,tilt}=alarmPose(t)
  const x=300,y=213
  line(ink,16,'M247 260L225 293M350 261L373 293')
  line('#ca9583',8,'M247 261L228 290M350 262L370 290')
  line(ink,13,'M254 162L242 135M344 161L357 135')
  line('#bc7e5f',6,'M254 161L242 136M344 161L357 136')
  for(const side of [-1,1]) {
    const cx=x+side*49
    group(cx,123,side*.2,()=>{
      fill('#472f43','M-29 10Q-29-22 0-29Q29-22 29 10Q0 24-29 10Z')
      fill(grad(-23,-15,25,14,'#d7836e','#a05351'),'M-27 9Q-25-19 0-26Q25-19 27 9Q0 17-27 9Z')
      line('#f7be95',5,'M-19-8Q-8-20 5-17')
      line('#b97562',2,'M-18 9Q0 14 19 9')
    })
    if(side*tilt>.25) glowLines(p,cx+side*22,105,sound*(.6+Math.abs(tilt)/2),side)
  }
  const strike=turn([300,157],tilt,0,-37)
  line(ink,7,`M300 157L${strike}`)
  oval('#e7af65',...strike,7.5);oval('#ffe1aa',strike[0]-1,strike[1]-2,3)
  oval(ink,x,y,91);oval(grad(234,138,363,273,'#bd765d','#884953'),x,y,86)
  oval('#f7edcf',x,y,74);oval('#ddc6a3',x,y,72)
  oval(grad(262,151,351,264,'#fff7db','#ece3cb'),x,y,66)
  for(let i=0;i<60;i++) {
    const s=TAU*i/60, a=i%5===0?56:62
    line(i%5===0?'#63575c':'#b39a83',i%5===0?2.6:1.5,`M${x+a*sin(s)} ${y-a*cos(s)}L${x+64*sin(s)} ${y-64*cos(s)}`)
  }
  for(const [a,label] of [[0,'12'],[90,'3'],[180,'6'],[210,'7'],[270,'9']]) {
    p.c.save();p.c.fillStyle='#5a4a53';p.c.font='bold 15px sans-serif';p.c.textAlign='center';p.c.textBaseline='middle'
    p.c.fillText(label,x+46*sin(a*PI/180),y-46*cos(a*PI/180));p.c.restore()
  }
  const hand=(degree,len,width,col)=>{
    const a=degree*PI/180
    line(col,width,`M${x-7*sin(a)} ${y+7*cos(a)}L${x+len*sin(a)} ${y-len*cos(a)}`)
  }
  hand(hour,32,7,'#504851');hand(minute,48,4.7,'#72636c')
  oval('#ae615e',x,y,5)
}

export function wakingPose(t) {
  const open=between(t,.53,.95)*(1-.92*swell(t,1.83,1.93,2.09))*(1-between(t,3.17,3.58))
  return {open,glance:mix(-2,4,between(t,.82,1.32)),head:[229,187]}
}
function wakeFace(p,t) {
  const {fill,line,oval,group,grad,mask}=p
  const {open,glance,head}=wakingPose(t)
  group(...head,-.17,()=>{
    fill(hair,'M-73 38Q-107 11-94-48Q-81-102-29-103Q28-103 53-51L58 36Q12 75-52 59Z')
    fill(grad(-50,-45,32,56,'#f1bd92','#c98669'),'M-65-39Q-26-80 13-58Q39-42 32-13L49 7Q46 16 34 15Q35 40 13 55Q-21 76-57 51Q-74 40-74 15Q-82 6-81-7Z')
    fill(shade,'M-61 38Q-34 60-2 54Q-28 75-55 52Z')
    fill(hair,'M-77 7Q-108-40-79-71Q-51-101-5-82Q25-77 38-49Q5-44-19-56Q-34-21-77 7Z')
    fill('#51445e','M-82-35Q-73-76-29-80Q-57-68-65-48M-44-68Q-9-84 12-63Q-18-68-33-61Z')
    line('#6f5266',3,'M-76-49Q-60-70-43-72M-21-62Q-1-73 17-59')
    fill(light,'M-72 2Q-92-3-89 12Q-86 31-70 26Z')
    line(shade,2.2,'M-83 10Q-79 5-74 14')
    for(const [x,y] of [[-25,-13],[13,-13]]) {
      const up=y-1-8*open
      line('#59424c',3.1,`M${x-13} ${y-13-open*2}q11-7 21-1`)
      const eye=`M${x-12} ${y}Q${x-2} ${up} ${x+10} ${y}Q${x} ${y+8*open} ${x-12} ${y}Z`
      if(open>.035){
        fill('#fff2db',eye)
        mask(eye,()=>{oval('#6c504b',x+glance,y-1,5.4,6);oval(ink,x+glance,y-1,2.4,3.4);oval(milk,x+glance+1,y-3,1.2)})
      }
      line(ink,2.4,`M${x-12} ${y}Q${x-2} ${up} ${x+10} ${y}`)
    }
    line('#965a58',3.2,'M8 32Q17 35 24 29')
    line('#ce9273',2.6,'M19 0L28 9')
    oval('#de8a73',-25,23,12,4.3,.17)
    oval('#ce8969',22,22,7,2.8)
  })
}

export function wakeScene(p,t) {
  const {box,line,fill,oval,grad}=p
  room(p,true)
  box('#806b61',47,112,55,218,10)
  box('#d3ac88',58,126,32,190,7)
  box('#9b775f',77,269,468,73,13)
  fill(grad(76,155,518,271,'#e9e8d0','#f8edd8'),'M93 173Q125 151 189 154L497 170Q526 174 539 205L545 291H83z')
  fill(grad(92,126,309,240,'#fff4da','#dfe2ca'),'M99 162Q110 140 158 140Q219 135 285 165Q306 183 292 225Q276 257 208 250Q142 257 99 228Q84 198 99 162Z')
  line('#e2ccb5',4,'M107 211Q144 233 195 235M145 149Q194 146 238 160')
  fill(teal,'M234 222Q289 184 376 212Q437 235 463 285L245 319Q217 270 234 222Z')
  line(aqua,6,'M249 233Q281 211 319 218M259 249Q287 234 322 239')
  wakeFace(p,t)
  fill(grad(237,205,467,354,'#82aca3','#4a8280'),'M217 276Q233 225 312 229Q366 226 426 234Q501 237 535 271L555 359H204Z')
  line('#add1b5',6,'M228 277Q277 231 321 242Q408 235 490 259')
  line('#65968a',3,'M246 335Q252 290 278 269M388 258Q428 255 485 288M430 340Q473 318 526 328')
  fill('#e4ae87','M275 242Q278 230 288 226L309 233Q319 238 313 245L307 250L293 246Q282 248 275 242Z')
  line('#ad7767',2,'M294 238l15 5')
}

const legA=62,legB=66
export function seatedKnee(hip,foot,upper=legA,lower=legB) {
  const [dx,dy]=[foot[0]-hip[0],foot[1]-hip[1]]
  const d=Math.hypot(dx,dy)
  const mid=(d*d+upper*upper-lower*lower)/(2*d)
  const offset=Math.sqrt(Math.max(0,upper*upper-mid*mid))
  return [hip[0]+(mid*dx+offset*dy)/d,hip[1]+(mid*dy-offset*dx)/d]
}
export function risingPose(t) {
  const plant=between(t,.17,.63),lean=between(t,.63,1.18),rise=between(t,1.18,2.16)
  const hip=[295+22*lean+26*rise,241+5*lean-37*rise]
  const shoulder=[hip[0]+21*lean-16*rise,hip[1]-62+8*lean-8*rise]
  const feet=[[326+7*plant,326+8*plant],[347+12*plant,324+10*plant]]
  const brace=1-between(t,1.57,1.91)
  const palm=[mix(shoulder[0]-4,285,brace),mix(shoulder[1]+61,234,brace)]
  const elbow=[(shoulder[0]+palm[0])/2-10*brace,(shoulder[1]+palm[1])/2+8]
  const hips=[[hip[0]-3,hip[1]-2],hip]
  return {hip,hips,shoulder,feet,palm,elbow,knees:feet.map((foot,i)=>seatedKnee(hips[i],foot))}
}

export function getUpScene(p,t) {
  const {fill,line,oval,box,group,grad,fade}=p
  room(p,true)
  const blend=Math.max(1-between(t,0,.22),between(t,3.54,3.83))
  fade(1-blend,()=>{
    const {hip,hips,shoulder,feet,palm,elbow,knees}=risingPose(t)
    oval('#b48968',346,349,121,16)
    oval('#e2ad81',346,347,119,14)
    line('#f2c99f',2,'M245 346Q341 357 447 347')
    box('#94725d',65,154,23,173,7)
    box('#ad886d',267,271,24,58,6)
    box('#ad886d',79,270,22,53,6)
    box('#c19777',80,251,219,31,5)
    fill('#f2e6c8','M79 229q6-14 33-15h176q9 0 12 9v33H80z')
    fill('#60918a','M112 228Q150 213 222 217L244 230L236 265H105Z')
    line('#99b7a2',3,'M111 232Q159 220 223 222M111 247l108-8')
    box('#fff0d4',84,200,76,23,9)
    const tr=(pt)=>pt.map(v=>v.toFixed(2)).join(' ')
    for(let j=0;j<2;j++){
      const f=feet[j],k=knees[j],base=hips[j]
      const cloth=j===0?'#465a66':midnight
      line(cloth,21,`M${tr(base)}L${tr(k)}L${tr(f)}`)
      line(j===0?'#607380':'#526574',3,`M${tr([k[0]-1,k[1]+4])}L${tr([f[0]-4,f[1]-7])}`)
      group(f[0],f[1],0,()=>{
        fill(j===0?'#9e675e':slipper,'M-11 -5Q-2-7 4-3Q21-2 23 6Q22 8-12 8Z')
        line('#f2c8a1',2.5,'M-11 8H20')
      })
    }
    const [sx,sy]=shoulder,[hx,hy]=hip
    fill(grad(sx-30,sy,hx+8,hy,'#658f85','#3a7774'),
      `M${sx-22} ${sy-8}Q${sx-7} ${sy-18} ${sx+15} ${sy-3}L${hx+16} ${hy+5}Q${hx-18} ${hy+12} ${hx-21} ${hy-7}Z`)
    line('#adbd9c',4,`M${sx-12} ${sy+9}L${sx+12} ${sy+18}M${sx-16} ${sy+20}L${sx+10} ${sy+30}`)
    line('#3e716c',17,`M${sx-10} ${sy+5}Q${tr(elbow)} ${tr([palm[0]+3,palm[1]-3])}`)
    line(skin,10,`M${tr(elbow)}L${tr(palm)}`)
    oval(light,palm[0],palm[1],8,4,-.2)
    group(sx,sy-23,.12*between(t,.63,1.18)-.09*between(t,1.25,2.16),()=>{
      fill(skin,'M-9 12H7L11 28Q2 34-12 25Z')
      fill(light,'M-15-22Q5-37 17-16L19-8L28-2Q28 2 21 4L19 11Q12 22-2 14L-13 7Z')
      fill(hair,'M-17 7Q-31-15-14-29Q3-43 19-25L23-17Q12-10 2-19Q-3-7-17 7Z')
      line('#624052',2,'M9-9q5-4 9-1')
      oval('#4b3c4d',15,-4,1.8,2.2)
      line('#935c5b',2,'M13 8q3 1 6-1')
      oval('#d58d76',6,5,4,2.8)
    })
  })
  fade(blend,()=>box(dawn,0,0,W,H))
}

export const wakingScenes={
  alarm:{id:'alarm',duration:4.2,poster:1.72,draw:alarmScene},
  awake:{id:'awake',duration:3.6,poster:1.32,draw:wakeScene},
  rise:{id:'rise-from-bed',duration:4.0,poster:1.71,draw:getUpScene},
}
