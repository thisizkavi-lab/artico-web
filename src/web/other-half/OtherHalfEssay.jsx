import { useEffect, useState } from 'react'
import './other-half-essay.css'

const guideSrc = (import.meta.env.BASE_URL || '/') + 'other-half-guide.html'

export default function OtherHalfEssay() {
  const [frameHeight, setFrameHeight] = useState(5200)

  useEffect(() => {
    const onMessage = (event) => {
      if (event?.data?.type === 'artico-other-half-height') {
        const next = Number(event.data.height)
        if (Number.isFinite(next) && next > 400) {
          setFrameHeight(Math.ceil(next) + 16)
        }
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="oh-guide-shell">
      <iframe
        className="oh-guide-frame"
        src={guideSrc}
        title="The Other Half of English"
        style={{ height: frameHeight + 'px' }}
        scrolling="no"
      />
    </div>
  )
}
