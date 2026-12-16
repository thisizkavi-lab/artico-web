import { ease,mix,sin,PI } from './ink.js'
import { shoeAt } from './workScenes.js'

const cream='#eee5cf',skin='#da9a77',hair='#55424e',cloth='#528880'
const step=(t,a,b)=>ease((t-a)/(b-a))
const lerp=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)]

function wall(p){
  const {box,fill,line,grad}=p
  box(grad(0,0,608,384,'#dfd8bf','#e6d5b8'),0,0,608,384)
  box('#c1ac91',0,305,608,79);line('#a78e77',3,'M0 305H608')
  box('#9baba0',402,34,141,107,5)
  box(grad(0,39,0,136,'#acc3b6','#efe1b0'),408,39,129,96,4)
  fill('#9eb5a7','M408 115q25-30 61-18t68 5v33H408Z')
  line('#d8bb93',3,'M465 39v96M408 97h129')
  box('#a27c5e',398,134,151,9,4)
  fill('#edc88770','M410 143H534L442 305H268Z')
}

function helper(p,x,y,travel=null){
  const {box,fill,line,oval}=p
  if(travel===null){
    fill('#585360',`M${x-35} ${y+128}l22-5 3 157h-17zm23 18 31-11 16 136-20 3-17-62z`)
    box('#895953',x-29,y+269,32,12,3);box('#895953',x+17,y+268,28,13,3)
  }else{
    for(const [phase,color] of [[.5,'#6e6270'],[0,'#545460']]){
      const root=[x+phase*13-12,y+139],shoe=shoeAt(travel,x-travel+phase*13-12,phase,y+281)
      const knee=[mix(root[0],shoe[0],.46)+9,mix(root[1],shoe[1],.49)]
      line(color,16,`M${root}L${knee}L${shoe[0]} ${shoe[1]-8}`)
      fill('#895953',`M${shoe[0]-8} ${shoe[1]-11}h12l13 6q3 3-2 5h-25Z`)
    }
  }
  fill(cloth,`M${x-43} ${y+148}q-1-61 11-86 17-27 42-18 21 6 29 32l-2 78q-40 8-80-6z`)
  fill('#91a791',`M${x-23} ${y+58}q10-10 37-9v12q-16 2-31 14z`)
  oval(skin,x,y,34,40,-.09);fill(hair,`M${x-32} ${y+9}q-14-33 11-46 28-18 48 9l3 13q-14 1-33-11-14 21-29 35z`)
  line('#a26e60',2,`M${x+14} ${y+2}l8 10-5 3m2 9q-7 3-15-2`)
  line('#524249',2,`M${x+7} ${y-3}q4 3 10 0`)
}

function forearm(p,x,y,hand,handSize=6){
  const {line,oval}=p
  const elbow=[mix(x,hand[0],.55)-6,mix(y,hand[1],.55)+18]
  const path=`M${x} ${y}Q${elbow} ${hand}`
  line('#4f565a',16,path);line(cloth,12,path)
  const wrist=lerp(elbow,hand,.75)
  line(skin,8,`M${wrist}L${hand}`)
  oval(skin,...hand,handSize,5.7)
}

const plates=[{x:399,y:206,r:36,a:1,b:1.86},{x:333,y:213,r:40,a:2.48,b:3.37}]
const rack=[220,226]
export function clearPose(t) {
  return plates.map(({x,y,r,a,b},i)=>{
    const take=step(t,a,b)
    const lift=32*sin(PI*take)
    return {x:mix(x,rack[0],take),y:mix(y,rack[1]-i*11,take)-lift,r,gripped:t>=a&&t<b,out:t>=b}
  })
}

function plate(p,x,y,r,dirty){
  const {oval,line}=p
  oval('#51414b',x,y,r,13);oval('#f0ebd8',x,y-2,r-1.4,11.5)
  oval('#9eb0a0',x,y-2,r*.69,6.3);oval('#fbefd7',x,y-3,r*.64,5.3)
  if(dirty){
    line('#c09869',1.7,`M${x-9} ${y-5}q-3 4 8 4m5-4l7 1`)
    oval('#b47a52',x+4,y-2,2,1.4)
  }
}
function clearScene(p,t){
  const {box,line,oval,fade}=p
  wall(p);helper(p,282,61)
  box('#8d6f5f',238,212,305,17,4);box('#bb9369',230,200,320,18,6)
  line('#906f60',8,'M246 226L237 333M530 226L536 333')
  box('#8d7568',157,227,81,11,5);line('#8d7568',6,'M162 236l-3 80m74-80 4 80')
  const states=clearPose(t)
  const carry=states.find(s=>s.gripped)
  const upcoming=states.find(s=>!s.out)
  let hand=[281,211]
  if(carry) hand=[carry.x-carry.r+3,carry.y]
  else if(upcoming){
    const reach=upcoming===states[0]?step(t,.45,1):step(t,1.99,2.48)
    hand=lerp(hand,[upcoming.x-upcoming.r+3,upcoming.y],reach)
  }else hand=lerp([rack[0]-35,rack[1]-9],hand,step(t,3.37,3.91))
  for(const item of states)plate(p,item.x,item.y,item.r,true)
  forearm(p,309,135,hand)
  // Counter edge breaks the silhouette of the completed stack from the table.
  box('#74594f',153,232,90,8,4)
  oval('#72534514',229,314,107,15)
  fade(step(t,4.13,4.52),()=>box(cream,0,0,608,384))
  fade(1-step(t,0,.17),()=>box(cream,0,0,608,384))
}

export const creaseX=[277,297,317,337,357,377,397,417]
export function ironPose(t){
  const amount=step(t,.56,3.36)
  const tip=mix(268,452,amount)
  const smooth=creaseX.map(x=>1-step(tip,x-8,x+4))
  const travel=(tip-268)*.95
  return {tip,smooth,travel,grip:[tip-49,167],shoulder:[175+travel,143]}
}
function ironScene(p,t){
  const {box,fill,line,oval,fade,grad,mask}=p
  const pose=ironPose(t)
  wall(p);helper(p,148+pose.travel,74,pose.travel)
  line('#67736a',11,'M182 246L407 351M451 246L255 349')
  box('#808c7e',170,224,341,22,11);box('#a6b1a1',170,220,341,14,7)
  const shirt='M236 182l36-14 34 22 70-4 28-18 39 13-7 25-24-4-5 23H267l-5-22-22 5z'
  fill('#4a5666',shirt)
  mask(shirt,()=>{
    fill(grad(222,179,412,227,'#84aeb4','#99c7bf'),shirt)
    line('#e5ead2',2.5,'M266 219H411M306 189q28 9 69-3')
    line('#5f8e97',1.3,'M339 197v26M273 197l-10 14M403 189l11 20')
    const {smooth}=pose
    for(let i=0;i<creaseX.length;i++){
      const x=creaseX[i],y=i%2?198:195
      fade(smooth[i],()=>line('#688d97',2,`M${x} ${y}q-6 3 0 7t0 7`))
    }
  })
  const {tip,grip,shoulder}=pose
  const left=tip-99
  const d=`M${left} 207V182q23-14 46-10q20 1 28 10l25 25z`
  fill('#505966',d)
  fill('#c9a592',`M${left+8} 204v-18q22-10 41-10q16 0 24 9l19 19z`)
  box('#514e5c',left+1,205,101,9,3)
  line('#4f4e5b',8,`M${left+17} 182q2-28 54-19l10 17`)
  line('#848a82',3,`M${left+20} 178q11-17 44-13`)
  forearm(p,...shoulder,grip)
  fade(step(t,3.97,4.37),()=>box(cream,0,0,608,384))
  fade(1-step(t,0,.16),()=>box(cream,0,0,608,384))
}

export const houseworkScenes={
 clear:{id:'clear-table',draw:clearScene,duration:4.55,poster:1.43},
 iron:{id:'iron-shirt',draw:ironScene,duration:4.4,poster:2.1}
}
