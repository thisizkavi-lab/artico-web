// Vertically centered frosted Focus Mode theater for IELTS Parts and About Skill pages.
// Matches TOEIC Focus Mode: clean top bar (title, X / N, Exit focus), directional spring
// card transitions, keyboard arrows + Esc, and full 6-theme (incl. Ink) compatibility.

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { IconChevronLeft, IconChevronRight } from './RefIcons.jsx'

export interface IeltsFocusSlide {
  readonly id: string
  readonly content: React.ReactNode
}

interface Props {
  title: string
  slides: readonly IeltsFocusSlide[]
  initialIndex?: number
  onClose: () => void
}

export function IeltsFocusIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 7V4.5A1.5 1.5 0 0 1 4.5 3H7M13 3h2.5A1.5 1.5 0 0 1 17 4.5V7M17 13v2.5a1.5 1.5 0 0 1-1.5 1.5H13M7 17H4.5A1.5 1.5 0 0 1 3 15.5V13" />
      <rect x="6.5" y="6.5" width="7" height="7" rx="1.6" />
    </svg>
  )
}

export function IeltsFocusTheater({ title, slides, initialIndex = 0, onClose }: Props) {
  const total = slides.length
  const [index, setIndex] = useState(() => Math.max(0, Math.min(total - 1, initialIndex)))
  const [direction, setDirection] = useState<'next' | 'prev' | 'fade'>('fade')
  const stageRef = useRef<HTMLDivElement | null>(null)

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next))
      if (clamped === index) return
      setDirection(clamped > index ? 'next' : 'prev')
      setIndex(clamped)
      stageRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    },
    [index, total],
  )

  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const root = document.documentElement
    const prevAttr = root.getAttribute('data-artico-focus')
    root.setAttribute('data-artico-focus', 'active')
    return () => {
      if (prevAttr) root.setAttribute('data-artico-focus', prevAttr)
      else root.removeAttribute('data-artico-focus')
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight' && index < total - 1) {
        e.preventDefault()
        goTo(index + 1)
      } else if (e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault()
        goTo(index - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo, index, onClose, total])

  const activeSlide = slides[index] || slides[0]
  if (!activeSlide) return null
  const pct = total > 0 ? ((index + 1) / total) * 100 : 100

  const content = (
    <div
      className="ie2-ref iec-fm-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Focus mode: ${title}`}
    >
      <header className="iec-fm-topbar">
        <div className="iec-fm-topbar-inner">
          <span className="iec-fm-title">{title}</span>
          <div className="iec-fm-actions">
            <span className="iec-fm-counter" aria-live="polite">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              className="iec-fm-exit"
              onClick={onClose}
              title="Exit focus mode (Esc)"
            >
              Exit focus
            </button>
          </div>
        </div>
        <div className="iec-fm-progress" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
      </header>

      <div className="iec-fm-stage" ref={stageRef}>
        <div className={`iec-fm-card-wrap is-dir-${direction}`} key={activeSlide.id}>
          {activeSlide.content}
        </div>
      </div>

      <footer className="iec-fm-footer">
        <div className="iec-fm-footer-inner">
          <button
            type="button"
            className="iec-fm-nav-btn"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            <IconChevronLeft size={16} />
            <span>Previous</span>
          </button>

          <div className="iec-fm-dots" role="tablist" aria-label="Jump to card">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Card ${i + 1}`}
                className={`iec-fm-step-dot${i === index ? ' is-current' : ''}${i < index ? ' is-done' : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className="iec-fm-nav-btn is-primary"
            disabled={index === total - 1}
            onClick={() => goTo(index + 1)}
          >
            <span>Next</span>
            <IconChevronRight size={16} />
          </button>
        </div>
      </footer>
    </div>
  )

  if (typeof document === 'undefined') return content
  const portalRoot = document.querySelector('.aw-app') || document.body
  return createPortal(content, portalRoot)
}
