import { useEffect, useRef, useState } from 'react'
import { Journey } from './Journey'
import { Study } from './Study'
import { Social } from './Conversation'
import Miniatures from './Miniatures'

const drawings = { journey: Journey, study: Study, social: Social }

// Advance in drawn frames. Time spent in another tab, below the fold,
// or paused never advances a drawing when the reader comes back.
function Drawing({ Scene, running }) {
  const elapsed = useRef(0)
  const [time, setTime] = useState(0)
  useEffect(() => {
    if (!running) return
    let frame
    let last = performance.now()
    const tick = now => {
      if (now - last >= 1000 / 18) {
        elapsed.current += Math.min(100, now - last)
        last = now
        setTime(elapsed.current / 1000)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running])
  return <Scene time={time}/>
}

export default function Film({ name, paused, label }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    let inFrame = !('IntersectionObserver' in window)
    function check() {
      setVisible(inFrame && !document.hidden)
    }
    const observer = inFrame ? null : new IntersectionObserver(([entry]) => {
      inFrame = entry.isIntersecting
      check()
    })
    check()
    observer?.observe(node)
    document.addEventListener('visibilitychange', check)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  const running = visible && !paused
  const Scene = drawings[name]
  return <div className={'al-film al-film-' + name} ref={ref} data-running={running}
    role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    {Scene ? <Drawing Scene={Scene} running={running}/> : <Miniatures name={name}/>}
  </div>
}
