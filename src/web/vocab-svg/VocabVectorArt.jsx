import React, { useEffect, useId, useRef, useState } from 'react'
import {
  getCachedLessonRenderer,
  loadLessonVectorModule,
  resolveRendererFromModule,
} from './registry'
import './vocab-vector.css'

export default function VocabVectorArt({ lesson, term, still = false }) {
  const stageRef = useRef(null)
  const reactId = useId()
  const uid = `vv-${lesson}-${reactId.replace(/[^a-zA-Z0-9]/g, '')}`

  const [holder, setHolder] = useState(() => ({
    fn: getCachedLessonRenderer(lesson, term) || null,
  }))

  const [inView, setInView] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    let cancelled = false
    const cached = getCachedLessonRenderer(lesson, term)
    if (cached) {
      setHolder({ fn: cached })
      return undefined
    }
    loadLessonVectorModule(lesson).then((mod) => {
      if (cancelled) return
      const fn = resolveRendererFromModule(mod, term)
      setHolder({ fn: fn || null })
    })
    return () => {
      cancelled = true
    }
  }, [lesson, term])

  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true)
      return undefined
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting)
        }
      },
      { rootMargin: '80px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <span
      ref={stageRef}
      className={`vv-stage${inView ? ' is-in-view' : ''}`}
      aria-hidden="true"
    >
      {holder.fn ? holder.fn(uid, term, still) : null}
    </span>
  )
}
