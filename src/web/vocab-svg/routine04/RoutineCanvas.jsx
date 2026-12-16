import React, { useEffect, useRef } from 'react'
import { W, H, mod, pen, paper } from './ink.js'

export default function RoutineCanvas({scene,still=false}) {
  const ref=useRef(null)
  useEffect(()=>{
    const canvas=ref.current
    let ctx
    try {ctx=canvas?.getContext('2d',{alpha:false})} catch {}
    if(!ctx) return
    const app=canvas.closest('.aw-app')
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible=!('IntersectionObserver' in window),active=false,disposed=false
    let time=scene.poster,last=null,raf=0
    const reduced=()=>still||preference.matches||app?.dataset.motion==='reduced'
    function draw() {
      ctx.save()
      ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
      scene.draw(pen(ctx),mod(time,scene.duration))
      paper(ctx)
      ctx.restore()
      canvas.dataset.rendered='true'
      // An observable time for inspectors without triggering React or layout.
      canvas.__articoFrameTime=time
    }
    function tick(at) {
      if(!active||disposed)return
      if(last!==null)time=mod(time+Math.min(.055,(at-last)/1000),scene.duration)
      last=at
      draw()
      raf=requestAnimationFrame(tick)
    }
    function sync() {
      const wanted=!disposed&&!reduced()&&visible&&!document.hidden
      if(!wanted&&raf) cancelAnimationFrame(raf)
      if(!wanted){active=false;last=null;raf=0;return}
      if(!active){active=true;last=null;raf=requestAnimationFrame(tick)}
    }
    function resize() {
      const width=Math.min(1216,Math.max(304,Math.round((canvas.clientWidth||304)*Math.min(devicePixelRatio||1,2)/19)*19))
      if(canvas.width!==width||canvas.height!==width*12/19) {
        canvas.width=width;canvas.height=width*12/19
      }
      draw()
    }
    function preferences() {
      if(reduced()){time=scene.poster;draw()}
      sync()
    }
    const io='IntersectionObserver' in window
      ? new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.04})
      : null
    const ro='ResizeObserver' in window ? new ResizeObserver(resize) : null
    const mo=app&&'MutationObserver' in window ? new MutationObserver(preferences) : null
    resize();sync()
    io?.observe(canvas);ro?.observe(canvas);mo?.observe(app,{attributes:true,attributeFilter:['data-motion']})
    preference.addEventListener?.('change',preferences)
    document.addEventListener('visibilitychange',sync)
    window.addEventListener('resize',resize)
    return ()=>{
      disposed=true;sync();io?.disconnect();ro?.disconnect();mo?.disconnect()
      preference.removeEventListener?.('change',preferences)
      document.removeEventListener('visibilitychange',sync)
      window.removeEventListener('resize',resize)
    }
  },[scene,still])
  return <canvas ref={ref} width={608} height={384}
    data-motion-scene={scene.id} aria-hidden="true"
    style={{display:'block',width:'100%',height:'100%',aspectRatio:'19 / 12'}}/>
}
