// Distraction-free Focus Mode card theater for TOEIC Parts.
// Presents one calm card at a time over a frosted theme-native backdrop with
// directional spring transitions, progress bar, step dots, keyboard arrows, and Esc exit.

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ToeicPartModule } from '../types/toeic'
import ToeicIcon from './ToeicIcons'
import { ToeicStudyCardRenderer, type ToeicGuideAudioController } from './ToeicStudyCardRenderer'

interface Props {
  module: ToeicPartModule
  ja: boolean
  audio: ToeicGuideAudioController
  initialIndex?: number
  onClose: () => void
  onSelectPart: (part: number) => void
  onOpenPractice: (part?: number) => void
  onReachEnd?: (moduleId: string) => void
}

export function ToeicFocusIcon() {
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

export function ToeicFocusTheater({
  module,
  ja,
  audio,
  initialIndex = 0,
  onClose,
  onSelectPart,
  onOpenPractice,
  onReachEnd,
}: Props) {
  const total = module.cards.length
  const [index, setIndex] = useState(() => Math.max(0, Math.min(total - 1, initialIndex)))
  const [direction, setDirection] = useState<'next' | 'prev' | 'fade'>('fade')
  const stageRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setIndex(0)
    setDirection('fade')
    audio.stop()
  }, [module.id])

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next))
      if (clamped === index) return
      audio.stop()
      setDirection(clamped > index ? 'next' : 'prev')
      setIndex(clamped)
      if (clamped === total - 1) onReachEnd?.(module.id)
      stageRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    },
    [audio, index, module.id, onReachEnd, total],
  )

  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const root = document.documentElement
    const prevAttr = root.getAttribute('data-artico-focus')
    root.setAttribute('data-artico-focus', 'active')
    return () => {
      audio.stop()
      if (prevAttr) root.setAttribute('data-artico-focus', prevAttr)
      else root.removeAttribute('data-artico-focus')
    }
  }, [audio])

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

  const activeCard = module.cards[index] || module.cards[0]
  const pct = total > 0 ? ((index + 1) / total) * 100 : 100
  const heading =
    module.part === 0
      ? ja ? module.title.ja : module.title.en
      : `${ja ? module.partTag.ja : module.partTag.en} · ${ja ? module.title.ja : module.title.en}`

  const content = (
    <div
      className="tc-page tc-fm-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={ja ? `集中モード: ${heading}` : `Focus mode: ${heading}`}
      lang={ja ? 'ja' : 'en'}
    >
      <header className="tc-fm-topbar">
        <div className="tc-fm-topbar-inner">
          <div className="tc-fm-meta">
            <span className="tc-fm-ch-title">{heading}</span>
          </div>

          <div className="tc-fm-actions">
            <span className="tc-fm-counter" aria-live="polite">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              className="tc-fm-exit"
              onClick={onClose}
              title={ja ? '集中モードを終了 (Esc)' : 'Exit focus mode (Esc)'}
            >
              <span>{ja ? '終了' : 'Exit focus'}</span>
            </button>
          </div>
        </div>
        <div className="tc-fm-progress" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
      </header>

      <div className="tc-fm-stage" ref={stageRef}>
        <div
          className={`tc-fm-card-wrap is-dir-${direction}`}
          key={`${module.id}-${activeCard.id}`}
        >
          <ToeicStudyCardRenderer
            card={activeCard}
            ja={ja}
            showMarks
            audio={audio}
            section={module.section}
            inFocus
            onSelectPart={onSelectPart}
            onOpenPractice={onOpenPractice}
            onExitFocus={onClose}
          />
        </div>
      </div>

      <footer className="tc-fm-footer">
        <div className="tc-fm-footer-inner">
          <button
            type="button"
            className="tc-fm-nav-btn"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            <ToeicIcon name="chevron-left" />
            <span>{ja ? '前へ' : 'Previous'}</span>
          </button>

          <div className="tc-fm-dots" role="tablist" aria-label={ja ? 'カードを選ぶ' : 'Jump to card'}>
            {module.cards.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={ja ? `カード ${i + 1}` : `Card ${i + 1}`}
                className={`tc-fm-step-dot${i === index ? ' is-current' : ''}${i < index ? ' is-done' : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className="tc-fm-nav-btn is-primary"
            disabled={index === total - 1}
            onClick={() => goTo(index + 1)}
          >
            <span>{ja ? '次へ' : 'Next'}</span>
            <ToeicIcon name="chevron-right" />
          </button>
        </div>
      </footer>
    </div>
  )

  if (typeof document === 'undefined') return content
  const portalRoot = document.querySelector('.aw-app') || document.body
  return createPortal(content, portalRoot)
}
