import { useEffect, useRef } from 'react'
import type { ToeicLanguage } from '../types/toeic'

export interface ToeicBookletOmrItem {
  readonly key: string | number
  readonly number: number
  readonly part?: number
  readonly optionKeys?: readonly string[]
}

export interface ToeicBookletOmrProps {
  readonly items?: readonly ToeicBookletOmrItem[]
  readonly answers?: Readonly<Record<string | number, string>>
  readonly currentNumber?: number | null
  readonly currentRange?: readonly [number, number] | null
  readonly onSelect?: (key: string | number, letter: string, number: number) => void
  readonly onJump?: (number: number, key: string | number) => void
  readonly lockedNavigation?: boolean
  readonly reviewKeys?: Readonly<Record<string | number, string>> | null
  readonly actionLabel?: string | null
  readonly onAction?: (() => void) | null
  readonly actionDisabled?: boolean
  readonly secondaryLabel?: string | null
  readonly onSecondary?: (() => void) | null
  readonly language?: ToeicLanguage | string
}

export default function ToeicBookletOmr({
  items = [],
  answers = {},
  currentNumber = null,
  currentRange = null,
  onSelect,
  onJump,
  lockedNavigation = false,
  reviewKeys = null,
  actionLabel = null,
  onAction = null,
  actionDisabled = false,
  secondaryLabel = null,
  onSecondary = null,
  language = 'en',
}: ToeicBookletOmrProps) {
  const ja = language === 'ja'
  const listRef = useRef<HTMLDivElement | null>(null)
  const activeRef = useRef<HTMLDivElement | null>(null)

  const answeredCount = items.filter((item) => Boolean(answers[item.key])).length

  useEffect(() => {
    const list = listRef.current
    const row = activeRef.current
    if (!list || !row) return
    const top = row.offsetTop - list.offsetTop
    list.scrollTop = Math.max(0, top - list.clientHeight / 2 + row.clientHeight / 2)
  }, [currentNumber])

  return (
    <aside className="tc-omr-sheet" aria-label={ja ? 'マークシート解答用紙' : 'Answer sheet'}>
      <div className="tc-omr-head">
        <span>{ja ? '解答用紙 (OMR)' : 'Answer sheet'}</span>
        <span>{answeredCount}/{items.length}</span>
      </div>

      <div ref={listRef} className="tc-omr-list">
        {items.map((item) => {
          const letters = item.optionKeys || (item.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'])
          const picked = answers[item.key]
          const correctKey = reviewKeys?.[item.key]
          const isCurrent = Array.isArray(currentRange)
            ? item.number >= currentRange[0] && item.number <= currentRange[1]
            : currentNumber === item.number
          const isFirstActive = Array.isArray(currentRange)
            ? item.number === currentRange[0]
            : currentNumber === item.number

          return (
            <div
              key={item.key}
              ref={isFirstActive ? activeRef : undefined}
              className={`tc-omr-row${isCurrent ? ' is-current' : ''}`}
            >
              <button
                type="button"
                className="tc-omr-num"
                disabled={lockedNavigation || !onJump}
                onClick={() => !lockedNavigation && onJump?.(item.number, item.key)}
                title={lockedNavigation ? undefined : `Jump to Q${item.number}`}
              >
                {item.number}
              </button>
              <div className="tc-omr-ovals" role="group" aria-label={`Question ${item.number}`}>
                {letters.map((letter) => {
                  let cls = 'tc-oval'
                  if (correctKey) {
                    if (letter === correctKey && picked === correctKey) cls += ' is-correct'
                    else if (letter === correctKey && !picked) cls += ' is-missed'
                    else if (letter === correctKey) cls += ' is-correct'
                    else if (picked === letter && picked !== correctKey) cls += ' is-wrong'
                  } else if (picked === letter) {
                    cls += ' is-filled'
                  }
                  return (
                    <button
                      key={letter}
                      type="button"
                      className={cls}
                      disabled={Boolean(correctKey) || (lockedNavigation && !isCurrent)}
                      aria-label={`Q${item.number} ${letter}`}
                      aria-pressed={picked === letter}
                      onClick={() => onSelect?.(item.key, letter, item.number)}
                    >
                      {letter}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {(actionLabel || secondaryLabel) && (
        <div className="tc-omr-foot">
          {actionLabel && onAction && (
            <button
              type="button"
              className="tc-btn tc-btn-primary tc-btn-block"
              disabled={actionDisabled}
              onClick={onAction}
            >
              {actionLabel}
            </button>
          )}
          {secondaryLabel && onSecondary && (
            <button
              type="button"
              className="tc-btn tc-btn-block tc-btn-sm"
              onClick={onSecondary}
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      )}
    </aside>
  )
}
