import { useEffect, useRef } from 'react'
import type { ToeicLanguage } from '../types/toeic'

export interface ToeicOmrSheetProps {
  readonly startNumber?: number
  readonly endNumber?: number
  readonly answers?: Readonly<Record<number, string>>
  readonly currentNumber?: number | null
  readonly currentRange?: readonly [number, number] | null
  readonly onSelect?: (num: number, letter: string) => void
  readonly onJump?: (num: number) => void
  readonly lockedNavigation?: boolean
  readonly reviewKeys?: Readonly<Record<number, string>> | null
  readonly variant?: 'rail' | 'summary'
  readonly language?: ToeicLanguage | string
}

export default function ToeicOmrSheet({
  startNumber = 1,
  endNumber = 100,
  answers = {},
  currentNumber = null,
  currentRange = null,
  onSelect,
  onJump,
  lockedNavigation = false,
  reviewKeys = null,
  variant = 'rail',
  language = 'en',
}: ToeicOmrSheetProps) {
  const ja = language === 'ja'
  const gridRef = useRef<HTMLDivElement | null>(null)
  const activeRowRef = useRef<HTMLDivElement | null>(null)

  const numbers: number[] = []
  for (let n = startNumber; n <= endNumber; n += 1) numbers.push(n)

  const answeredCount = numbers.filter((n) => Boolean(answers[n])).length

  useEffect(() => {
    if (variant !== 'rail') return
    const grid = gridRef.current
    const row = activeRowRef.current
    if (!grid || !row) return
    const rowTop = row.offsetTop - grid.offsetTop
    const targetScroll = Math.max(0, rowTop - grid.clientHeight / 2 + row.clientHeight / 2)
    grid.scrollTop = targetScroll
  }, [currentNumber, variant])

  return (
    <aside
      className={`tc-omr-panel ${variant === 'summary' ? 'is-summary' : 'is-rail'}`}
      aria-label={ja ? 'マークシート' : 'OMR Answer Sheet'}
    >
      <div className="tc-omr-head">
        <span>
          {ja ? `Q${startNumber}-Q${endNumber}` : `OMR Q${startNumber}-Q${endNumber}`}
        </span>
        <span className="tc-omr-count">
          {answeredCount}/{numbers.length}
        </span>
      </div>
      {startNumber <= 31 && endNumber >= 7 && variant === 'rail' && (
        <p className="tc-omr-note">
          {ja
            ? 'Part 2 (Q7-Q31) は A-C の3択です'
            : 'Part 2 (Q7-Q31) uses 3 bubbles (A-C)'}
        </p>
      )}
      <div ref={gridRef} className="tc-omr-grid">
        {numbers.map((num) => {
          const letters = num >= 7 && num <= 31 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D']
          const picked = answers[num]
          const correctKey = reviewKeys?.[num]
          const isCurrent = Array.isArray(currentRange)
            ? num >= currentRange[0] && num <= currentRange[1]
            : currentNumber === num
          const isFirstActive = Array.isArray(currentRange)
            ? num === currentRange[0]
            : currentNumber === num

          return (
            <div
              key={num}
              ref={isFirstActive ? activeRowRef : undefined}
              className={`tc-omr-row${isCurrent ? ' is-current' : ''}`}
            >
              <button
                type="button"
                className="tc-omr-num"
                disabled={lockedNavigation}
                onClick={() => !lockedNavigation && onJump?.(num)}
                title={lockedNavigation ? undefined : `Jump to Q${num}`}
              >
                {num}
              </button>
              <div className="tc-omr-bubbles">
                {letters.map((letter) => {
                  let stateCls = ''
                  if (correctKey) {
                    if (letter === correctKey && picked === correctKey) stateCls = ' is-correct'
                    else if (letter === correctKey && !picked) stateCls = ' is-missed'
                    else if (letter === correctKey) stateCls = ' is-correct'
                    else if (picked === letter && picked !== correctKey) stateCls = ' is-wrong'
                  } else if (picked === letter) {
                    stateCls = ' is-filled'
                  }
                  return (
                    <button
                      key={letter}
                      type="button"
                      className={`tc-omr-bubble${stateCls}`}
                      disabled={Boolean(correctKey) || (lockedNavigation && !isCurrent)}
                      aria-label={`Q${num} ${letter}`}
                      aria-pressed={picked === letter}
                      onClick={() => onSelect?.(num, letter)}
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
    </aside>
  )
}
