import { useRef } from 'react'
import useDrawingVisibility from './useDrawingVisibility'
import './motion-svg.css'

export default function MotionSvg(props) {
  const ref = useRef(null)
  const visible = useDrawingVisibility(ref)
  return <svg {...props} ref={ref} data-art-motion={visible ? 'running' : 'paused'} />
}
