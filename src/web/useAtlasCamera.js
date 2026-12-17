import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const ATLAS_MAX_ZOOM = 28
const clamp = (v, low, high) => Math.max(low, Math.min(high, v))

export function boundAtlasCamera(view, width, height) {
  const k = clamp(view.k, 1, ATLAS_MAX_ZOOM)
  return {
    k,
    x: clamp(view.x, width * (1-k), 0),
    y: clamp(view.y, height * (1-k), 0),
  }
}
export function atlasZoomAt(view, amount, toX, toY, fromX = toX, fromY = toY) {
  const k = clamp(view.k * amount, 1, ATLAS_MAX_ZOOM)
  return {
    k, x: toX - (fromX - view.x) * k / view.k,
    y: toY - (fromY - view.y) * k / view.k,
  }
}
export function atlasFit(feature, width, height, point=feature?.pin) {
  if (!feature) return { k: 1, x: 0, y: 0 }
  const [l,t,r,b] = feature.bounds ?? []
  const water = !feature.bounds
  const [cx,cy] = water ? point : [(l+r)/2,(t+b)/2]
  const k = water ? (feature.kind === 'ocean' ? 1.38 : 4.5)
    : clamp(Math.min(width*.52/Math.max(r-l,1),height*.57/Math.max(b-t,1)), 1.22, 22)
  return boundAtlasCamera({ k, x:width/2-cx*k, y:height/2-cy*k },width,height)
}

// Pointer moves write one transform per display frame. React state only
// commits when a gesture settles or a user picks an atlas feature.
export default function useAtlasCamera({ width, height, select, dismiss, anchor }) {
  const root = useRef(null)
  const map = useRef(null)
  const card = useRef(null)
  const camera = useRef({ k:1, x:0, y:0 })
  const painted = useRef(camera.current)
  const animation = useRef(null)
  const drawFrame = useRef(null)
  const zoomIdle = useRef(null)
  const fingers = useRef(new Map())
  const gesture = useRef(null)
  const blockClick = useRef(false)
  const armed = useRef(false)
  const selected = useRef(anchor)
  const pick = useRef(select)
  selected.current = anchor
  pick.current = select
  const [zoom, setZoom] = useState(1)
  const [touchMode, setTouchMode] = useState(false)

  function alignCard(view = camera.current) {
    if (!map.current || !root.current || !card.current || !selected.current) return
    const { clientWidth: w, clientHeight: h } = map.current
    if (!w || !h) return
    const size = card.current.offsetWidth
    const [x,y] = selected.current
    const px = (view.x+view.k*x)*w/width
    const py = (view.y+view.k*y)*h/height
    const leftSide = px + size + 28 > w
    const placedLeft = clamp(leftSide ? px-size-13 : px+13, 8, Math.max(8,w-size-8))
    const placedTop = clamp(py - 25,8,Math.max(8,h-card.current.offsetHeight-8))
    card.current.style.setProperty('--atlas-card-x', placedLeft+'px')
    card.current.style.setProperty('--atlas-card-y', placedTop+'px')
    card.current.dataset.side = leftSide ? 'left' : 'right'
    card.current.dataset.anchorVisible = px>=0 && px<=w && py>=0 && py<=h ? 'yes' : 'no'
  }

  function paint(view) {
    const svg = map.current
    if (!svg) return
    painted.current = view
    svg.style.setProperty('--atlas-k', view.k)
    svg.style.setProperty('--atlas-x', view.x + 'px')
    svg.style.setProperty('--atlas-y', view.y + 'px')
    svg.dataset.zoomBand = view.k >= 4.2 ? 'close' : view.k >= 1.72 ? 'near' : 'world'
    alignCard(view)
  }

  function cancelAnimation() {
    if (animation.current !== null) {
      cancelAnimationFrame(animation.current)
      animation.current = null
      camera.current = painted.current
    }
  }

  function drawSoon(view) {
    camera.current = boundAtlasCamera(view,width,height)
    if (drawFrame.current !== null) return
    drawFrame.current = requestAnimationFrame(() => {
      drawFrame.current = null
      paint(camera.current)
    })
  }

  function setArm(active) {
    armed.current = active
    if (map.current) map.current.dataset.zoomActive = active ? 'yes' : 'no'
  }

  function go(view, { smooth = false } = {}) {
    cancelAnimation()
    const target = boundAtlasCamera(view,width,height)
    clearTimeout(zoomIdle.current)
    setZoom(target.k)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      map.current?.closest('[data-motion=reduced]')
    if (!smooth || reduce) {
      drawSoon(target)
      return
    }
    if (drawFrame.current !== null) {
      cancelAnimationFrame(drawFrame.current)
      drawFrame.current = null
    }
    const start = painted.current
    const at = performance.now()
    function tick(time) {
      const t = Math.min(1,(time-at)/410)
      const ease = 1-(1-t)**3
      const from = (key) => start[key]+(target[key]-start[key])*ease
      camera.current = { k:from('k'),x:from('x'),y:from('y') }
      paint(camera.current)
      animation.current = t === 1 ? null : requestAnimationFrame(tick)
    }
    animation.current = requestAnimationFrame(tick)
  }

  function local(event) {
    const box = map.current.getBoundingClientRect()
    return [(event.clientX-box.left)*width/box.width,(event.clientY-box.top)*height/box.height]
  }

  function featureAt(event) {
    const target = event.target.closest?.('[data-atlas-feature]')
    const source = target?.dataset.atlasPoint?.split(',').map(Number)
    return target?.dataset.atlasFeature ? { id:target.dataset.atlasFeature, point:source } : null
  }

  function start(event) {
    const mouse = event.pointerType !== 'touch'
    if (mouse && event.button !== 0) return
    blockClick.current = mouse || touchMode
    if (mouse) {
      map.current.focus({ preventScroll:true })
      setArm(true)
    }
    if (!mouse && !touchMode) return
    cancelAnimation()
    const at = local(event)
    if (!fingers.current.size) gesture.current = { first:at, moved:false, feature:featureAt(event) }
    else if (gesture.current) gesture.current.moved = true
    fingers.current.set(event.pointerId,at)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  function move(event) {
    const was = fingers.current.get(event.pointerId)
    if (!was || !gesture.current) return
    const at = local(event)
    const other = [...fingers.current.entries()].find(([id]) => id !== event.pointerId)?.[1]
    const current = gesture.current
    if (!current.moved && Math.hypot(at[0]-current.first[0],at[1]-current.first[1]) > 6) current.moved=true
    fingers.current.set(event.pointerId, at)
    if (!current.moved) return
    map.current.dataset.dragging = 'yes'
    if (other) {
      const before = Math.max(1, Math.hypot(was[0]-other[0],was[1]-other[1]))
      const after = Math.max(1, Math.hypot(at[0]-other[0],at[1]-other[1]))
      drawSoon(atlasZoomAt(camera.current,after/before,(at[0]+other[0])/2,(at[1]+other[1])/2,
        (was[0]+other[0])/2,(was[1]+other[1])/2))
    } else drawSoon({ ...camera.current, x:camera.current.x+at[0]-was[0], y:camera.current.y+at[1]-was[1] })
  }

  function end(event, cancelled = false) {
    if (!fingers.current.delete(event.pointerId) || fingers.current.size) return
    if (map.current) delete map.current.dataset.dragging
    const finished = gesture.current
    gesture.current = null
    if (!cancelled && finished && !finished.moved && finished.feature) {
      pick.current(finished.feature.id,finished.feature.point)
    } else setZoom(camera.current.k)
  }

  const zoomBy = value => go(atlasZoomAt(camera.current,value,width/2,height/2),{ smooth:true })

  function keys(event) {
    const step = width * .08
    let dx=0,dy=0
    switch (event.key) {
      case 'ArrowLeft': dx=step; break
      case 'ArrowRight': dx=-step; break
      case 'ArrowUp': dy=step; break
      case 'ArrowDown': dy=-step; break
      case '+': case '=': zoomBy(1.5); event.preventDefault(); return
      case '-': zoomBy(1/1.5); event.preventDefault(); return
      case 'Home': pick.current(''); event.preventDefault(); return
      case 'Escape': setArm(false); setTouchMode(false); dismiss(); event.preventDefault(); return
      default: return
    }
    event.preventDefault()
    cancelAnimation()
    go({ ...camera.current,x:camera.current.x+dx,y:camera.current.y+dy })
  }

  useEffect(() => {
    const svg = map.current
    const wheel = event => {
      if (!armed.current && !event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      cancelAnimation()
      const delta = event.deltaMode === 1 ? 15 : event.deltaMode === 2 ? 185 : 1
      if (!event.ctrlKey && !event.metaKey && (event.shiftKey || Math.abs(event.deltaX)>Math.abs(event.deltaY))) {
        drawSoon({ ...camera.current, x:camera.current.x-(event.deltaX||event.deltaY)*delta })
      } else {
        const [x,y] = local(event)
        const amount=Math.exp(clamp(-event.deltaY*delta*.002,-.42,.42))
        drawSoon(atlasZoomAt(camera.current,amount,x,y))
      }
      clearTimeout(zoomIdle.current)
      zoomIdle.current = setTimeout(() => setZoom(camera.current.k),110)
    }
    svg?.addEventListener('wheel',wheel,{ passive:false })
    return () => {
      svg?.removeEventListener('wheel',wheel)
      clearTimeout(zoomIdle.current)
      if (animation.current !== null) cancelAnimationFrame(animation.current)
      if (drawFrame.current !== null) cancelAnimationFrame(drawFrame.current)
      animation.current = null
      drawFrame.current = null
    }
  // The mounted SVG and its view-box dimensions are permanent.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width,height])

  useLayoutEffect(() => {
    alignCard(painted.current)
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => alignCard(painted.current))
    if (map.current) observer.observe(map.current)
    if (card.current) observer.observe(card.current)
    return () => observer.disconnect()
  // Assessed after the selected card is measured.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anchor])

  return {
    root, map, card, zoom, touchMode, setTouchMode, zoomBy,
    focus: (feature,point) => go(atlasFit(feature,width,height,point),{ smooth:true }),
    handlers: {
      onPointerDown:start,onPointerMove:move,onPointerUp:end,onPointerCancel:event=>end(event,true),
      onLostPointerCapture:event=>end(event,true),
      onPointerLeave:() => { if(!fingers.current.size) setArm(false) },
      onBlur:() => setArm(false),onKeyDown:keys,
      onClick:event => {
        if (blockClick.current) { blockClick.current=false;return }
        const feature=featureAt(event)
        if (feature) pick.current(feature.id,feature.point)
      },
    },
  }
}
