import { useEffect, useRef, useState } from 'react'
import './other-half-essay.css'

const guideSrc = (import.meta.env.BASE_URL || '/') + 'other-half-guide.html'

export default function OtherHalfEssay() {
  const frameRef = useRef(null)
  const [frameHeight, setFrameHeight] = useState(1200)

  const syncFromDocument = () => {
    try {
      const doc = frameRef.current?.contentDocument
      const page = doc?.querySelector('main.page')
      const next = page ? page.offsetTop + page.offsetHeight : doc?.body?.offsetHeight
      if (Number.isFinite(next) && next > 200) {
        setFrameHeight(Math.ceil(next))
      }
    } catch (_) {
      // Cross-origin fallback relies on postMessage from the guide iframe
    }
  }

  useEffect(() => {
    const onMessage = (event) => {
      if (event?.data?.type === 'artico-other-half-height') {
        const next = Number(event.data.height)
        if (Number.isFinite(next) && next > 200) {
          setFrameHeight(Math.ceil(next))
        }
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="oh-guide-shell">
      <iframe
        ref={frameRef}
        className="oh-guide-frame"
        src={guideSrc}
        title="The Other Half of English"
        style={{ height: frameHeight + 'px' }}
        scrolling="no"
        onLoad={syncFromDocument}
      />
    </div>
  )
}
