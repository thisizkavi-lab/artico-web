import { useEffect, useState } from 'react'

// Keep the current frame when a drawing scrolls away or the browser tab is hidden.
export default function useDrawingVisibility(ref) {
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
  }, [ref])
  return visible
}
