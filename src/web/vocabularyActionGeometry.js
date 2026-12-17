const unit=value=>Math.min(1,Math.max(0,value))
const blend=(a,b,p)=>a+(b-a)*p
const ease=value=>{const p=unit(value);return p*p*(3-2*p)}
export const actionViewport=[320,200]
export const feedingBowl={left:172,right:224,lip:165,floor:182}
export function fittingPose(progress) {
  const amount=ease(progress)
  const neck=blend(94,70,amount), sleeve=blend(30,58,amount)
  return {neck,cuff:neck+sleeve,left:blend(12,17,amount),right:blend(12,17,amount),hem:blend(159,142,amount)}
}
export function feedingPose(progress) {
  const tilt=14+58*ease(progress/.45)*(1-ease((progress-.70)/.30))
  const radians=tilt*Math.PI/180
  const cx=blend(151,173,ease(progress/.40)*(1-ease((progress-.72)/.28)))
  const cy=blend(107,114,ease(progress/.4)*(1-ease((progress-.72)/.28)))
  const lipX=cx+Math.cos(radians)*20
  const lipY=cy+Math.sin(radians)*20
  const grains=progress>=1 ? [0,1,2,3].map(i=>[184+7*i,feedingBowl.lip+1-(i%2)*3])
    : [0,1,2,3].flatMap(i=>{
        const f=unit((progress-.30-i*.065)/.37)
        return f>0 ? [[blend(lipX,183+7*i,f),blend(lipY,feedingBowl.lip,f*f)]]:[]
      })
  return {cx,cy,tilt,lipX,lipY,grains,bend:24*ease((progress-.65)/.35)}
}
