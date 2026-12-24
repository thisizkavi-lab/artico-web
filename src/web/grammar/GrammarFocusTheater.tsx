// Vertically centered frosted Focus Mode theater for Essential Grammar cards.
// Keyboard Left/Right/Escape, swipe navigation, slide counter, and optional speed pill.

import React, { useEffect, useRef } from 'react'
import { GRAMMAR_UI } from './i18n/ui'
import type { GrammarLang } from './i18n/types'

interface GrammarFocusTheaterProps {
  open: boolean
  title: string
  lang?: GrammarLang
  total: number
  index: number
  audioReady?: boolean
  slow?: boolean
  onToggleSlow?: () => void
  onIndexChange: (next: number) => void
  onClose: () => void
  children: React.ReactNode
}

export function GrammarFocusTheater({
  open,
  title,
  lang = 'en',
  total,
  index,
  audioReady = false,
  slow = false,
  onToggleSlow,
  onIndexChange,
  onClose,
  children,
}: GrammarFocusTheaterProps) {
  const ui = GRAMMAR_UI[lang]
  const touchStartX = useRef<number | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) {
        if (event.key === 'Escape') onClose()
        return
      }
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight' && index < total - 1) {
        event.preventDefault()
        onIndexChange(index + 1)
      } else if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault()
        onIndexChange(index - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, index, total, onIndexChange, onClose])

  useEffect(() => {
    if (open && stageRef.current) {
      stageRef.current.scrollTop = 0
    }
  }, [open, index])

  if (!open) return null

  return (
    <div
      className="gm-focus-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} focus mode`}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
        touchStartX.current = null
        if (Math.abs(dx) < 52) return
        if (dx < 0 && index < total - 1) onIndexChange(index + 1)
        if (dx > 0 && index > 0) onIndexChange(index - 1)
      }}
    >
      <div className="gm-focus-top">
        <span className="gm-focus-title">{title}</span>
        <span className="gm-focus-count">
          {index + 1} / {total}
        </span>
        <div className="gm-focus-top-actions">
          {audioReady && onToggleSlow && (
            <button
              type="button"
              className={`gm-speed-btn${slow ? ' is-slow' : ''}`}
              aria-pressed={slow}
              title={ui.speedTitle}
              onClick={onToggleSlow}
            >
              {slow ? ui.slowSpeed : ui.normalSpeed}
            </button>
          )}
          <button type="button" className="gm-focus-close" onClick={onClose} aria-label={ui.exitFocus}>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
            <span>{ui.exitFocus}</span>
          </button>
        </div>
      </div>

      <div className="gm-focus-stage" ref={stageRef}>
        <div className="gm-focus-card-wrap">{children}</div>
      </div>

      <div className="gm-focus-foot">
        <button
          type="button"
          className="gm-focus-nav"
          disabled={index <= 0}
          onClick={() => onIndexChange(index - 1)}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{ui.previousBtn}</span>
        </button>

        <div className="gm-focus-dots" role="tablist" aria-label="Card progress">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Card ${i + 1}`}
              className={`gm-focus-dot${i === index ? ' is-active' : ''}`}
              onClick={() => onIndexChange(i)}
            />
          ))}
        </div>

        <button
          type="button"
          className="gm-focus-nav is-primary"
          disabled={index >= total - 1}
          onClick={() => onIndexChange(index + 1)}
        >
          <span>{ui.nextBtn}</span>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.5 5 12.5 10l-5 5" />
          </svg>
        </button>
      </div>
    </div>
  )
}
