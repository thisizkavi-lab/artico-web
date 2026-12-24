// Annotated Chapter Review Note pop-up card for Essential Grammar (5-language ready).
// Appears when finishing Notes (before moving to Worksheet) or when marking a chapter complete,
// showing color-coded takeaways, editorial underlines, and example chips.

import React, { useEffect, useMemo } from 'react'
import {
  annotateGrammarText,
  buildChapterToneLexicon,
  inferRecapTone,
  splitRecapExample,
  type ToneToken,
} from './grammarAnnotator'
import { GRAMMAR_UI } from './i18n/ui'
import type { GrammarChapterLocale, GrammarLang } from './i18n/types'
import type { GrammarChapter, GrammarChapterMeta } from './types'

export function AnnotatedGrammarText({
  text,
  lexicon,
  mode,
}: {
  text: string
  lexicon: readonly ToneToken[]
  mode: 'note' | 'recap'
}) {
  const segments = annotateGrammarText(text, lexicon, mode)
  return (
    <>
      {segments.map((seg, idx) =>
        seg.kind ? (
          <span key={idx} className={`gm-ann gm-ann-${seg.kind}`}>
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        ),
      )}
    </>
  )
}

export interface GrammarRecapModalProps {
  open: boolean
  variant: 'notes' | 'complete'
  chapter: GrammarChapter
  chapterLocale?: GrammarChapterLocale | null
  lang?: GrammarLang
  nextLesson: GrammarChapterMeta | null
  nextLessonTitle?: string
  worksheetHref: string
  nextChapterHref: string
  onClose: () => void
  onNavigate: (href: string) => void
}

export function getChapterRecapItems(
  chapter: GrammarChapter,
  chapterLocale?: GrammarChapterLocale | null,
): string[] {
  if (chapterLocale && Array.isArray(chapterLocale.recap) && chapterLocale.recap.length > 0) {
    return chapterLocale.recap
  }
  if (Array.isArray(chapter.recap) && chapter.recap.length > 0) {
    return chapter.recap
  }
  return chapter.points.map((pt) => pt.explain)
}

export function ChapterRecapRows({
  chapter,
  chapterLocale,
  lang = 'en',
  showCheck = false,
}: {
  chapter: GrammarChapter
  chapterLocale?: GrammarChapterLocale | null
  lang?: GrammarLang
  showCheck?: boolean
}) {
  const ui = GRAMMAR_UI[lang]
  const lexicon = useMemo(() => buildChapterToneLexicon(chapter), [chapter])
  const items = getChapterRecapItems(chapter, chapterLocale)
  const aLabel = chapterLocale?.colorKey?.aLabel || chapter.colorKey.aLabel
  const bLabel = chapterLocale?.colorKey?.bLabel || chapter.colorKey.bLabel

  return (
    <>
      <div className="gm-recap-legend" aria-label="Color guide">
        <span className="gm-key-chip is-a">
          <span className="gm-key-dot" aria-hidden="true" />
          {aLabel}
        </span>
        <span className="gm-key-chip is-b">
          <span className="gm-key-dot" aria-hidden="true" />
          {bLabel}
        </span>
      </div>

      <ul className="gm-recap-list">
        {items.map((line, idx) => {
          const { rule, example } = splitRecapExample(line)
          const ruleSegs = annotateGrammarText(rule, lexicon, 'recap')
          const tone = inferRecapTone(chapter, idx, ruleSegs)

          return (
            <li key={idx} className={`gm-recap-item is-tone-${tone}`}>
              <span
                className={`gm-recap-badge${showCheck ? ' is-done' : ` is-tone-${tone}`}`}
                aria-hidden="true"
              >
                {showCheck ? (
                  <svg viewBox="0 0 18 18" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9.5 7.4 12.8 14 5.8" />
                  </svg>
                ) : (
                  idx + 1
                )}
              </span>

              <div className="gm-recap-content">
                <p className="gm-recap-rule">
                  <AnnotatedGrammarText text={rule} lexicon={lexicon} mode="recap" />
                </p>
                {example && (
                  <div className="gm-recap-ex">
                    <span className="gm-recap-ex-tag">{ui.recapExampleTag}</span>
                    <span className="gm-recap-ex-text" lang="en">
                      <AnnotatedGrammarText text={example} lexicon={lexicon} mode="recap" />
                    </span>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export function GrammarRecapModal({
  open,
  variant,
  chapter,
  chapterLocale,
  lang = 'en',
  nextLesson,
  nextLessonTitle,
  worksheetHref,
  nextChapterHref,
  onClose,
  onNavigate,
}: GrammarRecapModalProps) {
  const ui = GRAMMAR_UI[lang]

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const isComplete = variant === 'complete'
  const resolvedNextTitle = nextLessonTitle || nextLesson?.title || ''

  return (
    <div
      className="gm-recap-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Chapter ${chapter.id} recap`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="gm-recap-card">
        <div className="gm-recap-top">
          <span className={`gm-recap-pill${isComplete ? ' is-done' : ''}`}>
            {isComplete ? (
              <>
                <svg viewBox="0 0 18 18" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 9.5 7.4 12.8 14 5.8" />
                </svg>
                <span>{ui.recapPillComplete(chapter.id)}</span>
              </>
            ) : (
              <span>{ui.recapPillReview(chapter.id)}</span>
            )}
          </span>
          <button type="button" className="gm-recap-x" onClick={onClose} aria-label={ui.pdfClose}>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>

        <h2 className="gm-recap-heading">{ui.recapHeading}</h2>

        <ChapterRecapRows chapter={chapter} chapterLocale={chapterLocale} lang={lang} showCheck={isComplete} />

        <div className="gm-recap-actions">
          <button type="button" className="gm-secondary-cta" onClick={onClose}>
            {isComplete ? ui.recapStayOnWorksheet : ui.recapBackToNotes}
          </button>

          {isComplete ? (
            <button
              type="button"
              className="gm-primary-cta"
              onClick={() => onNavigate(nextChapterHref)}
            >
              <span>{nextLesson ? ui.nextChapter(resolvedNextTitle) : ui.allChapters}</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              className="gm-primary-cta"
              onClick={() => onNavigate(worksheetHref)}
            >
              <span>{ui.recapMoveToWorksheet}</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
