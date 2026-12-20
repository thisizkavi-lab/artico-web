/**
 * Lazy wrapper around SpeakingStudio3D so Three.js (~690 KB) is never loaded
 * on IELTS Home, Listening, Reading, or Writing screens.
 */
import React, { lazy, Suspense } from 'react'

const SpeakingStudio3DImpl = lazy(() =>
  import('./SpeakingStudio3D.jsx').then((m) => ({ default: m.SpeakingStudio3D }))
)

export function SpeakingStudio3D(props) {
  if (typeof window === 'undefined') {
    return (
      <div
        className={`speaking-stage${props.solo ? ' solo' : ''}`}
        style={{
          minHeight: 320,
          borderRadius: 14,
          background: '#e9eef6',
          display: 'grid',
          placeItems: 'center',
          color: '#52627a',
          fontSize: 14,
        }}
      >
        Speaking studio
      </div>
    )
  }
  return (
    <Suspense
      fallback={
        <div
          className={`speaking-stage${props.solo ? ' solo' : ''}`}
          style={{
            minHeight: 320,
            borderRadius: 14,
            background: '#e9eef6',
            display: 'grid',
            placeItems: 'center',
            color: '#52627a',
            fontSize: 14,
          }}
        >
          Loading speaking room...
        </div>
      }
    >
      <SpeakingStudio3DImpl {...props} />
    </Suspense>
  )
}
