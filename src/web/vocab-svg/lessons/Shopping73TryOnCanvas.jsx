import {useLayoutEffect,useRef} from 'react'
import {pen,paper,W,H} from '../routine04/ink.js'
import {shopping73Motion} from './shopping73Motion.js'

// A user-requested single take, instead of an automatically looping Study
// animation. Practice uses the same artwork with the normal viewport controls.
export default function Shopping73TryOnCanvas({progress}){
 const ref=useRef(null)
 useLayoutEffect(()=>{
  const node=ref.current,scene=shopping73Motion['try on'],t=Math.min(scene.duration-.01,progress*scene.duration)
  const ctx=node.getContext('2d',{alpha:false})
  if(!ctx)return
  scene.draw(pen(ctx),t)
  paper(ctx)
  node.dataset.rendered='true'
  node.__articoFrameTime=t
 },[progress])
 return <canvas ref={ref} width={W} height={H} data-motion-scene="shopping73-fit" aria-hidden="true"
   style={{display:'block',width:'100%',height:'100%',aspectRatio:'19 / 12'}}/>
}
