import { useState, type ReactNode } from 'react'
import type { ToeicDocument, ToeicLanguage, ToeicPart6Blank } from '../types/toeic'

interface Part6DocSegment {
  readonly blank?: number
  readonly cohesion?: string | boolean
  readonly text?: string
}

function renderSegmentText(
  segment: string | Part6DocSegment,
  activeBlankNumber: number | undefined,
  answers: Readonly<Record<number, string>>,
  blankMap: Map<number, ToeicPart6Blank>,
  onSelectBlank: (num: number) => void,
  showCohesion: boolean,
  showFeedback: boolean,
): ReactNode {
  if (typeof segment === 'string') return segment
  if (segment.blank) {
    const blankNum = segment.blank
    const chosen = answers[blankNum]
    const active = activeBlankNumber === blankNum
    const meta = blankMap.get(blankNum)
    const statusCls = showFeedback && meta
      ? chosen === meta.correctKey ? ' is-correct' : ' is-wrong'
      : ''
    return (
      <button
        type="button"
        aria-pressed={active}
        className={`tc-p6-blank${active ? ' is-active' : ''}${statusCls}`}
        onClick={() => onSelectBlank(blankNum)}
        aria-label={`Blank ${blankNum}`}
      >
        {blankNum}.{chosen ? ` (${chosen})` : ' -------'}
        {showFeedback && meta ? (chosen === meta.correctKey ? ' ✓' : ' ✗') : ''}
      </button>
    )
  }
  if (segment.cohesion === 'backward' && showCohesion) {
    return <span className="tc-cohesion-back">{segment.text}</span>
  }
  if (segment.cohesion === 'forward' && showCohesion) {
    return <span className="tc-cohesion-forward">{segment.text}</span>
  }
  return segment.text || ''
}

export interface Part6CohesionDeskProps {
  readonly doc?: (ToeicDocument & { readonly docType?: string }) | null
  readonly blanks?: readonly ToeicPart6Blank[]
  readonly answers?: Readonly<Record<number, string>>
  readonly onSelect?: (blankNumber: number, key: string) => void
  readonly activeBlankNumber?: number | null
  readonly onActiveBlankChange?: (blankNumber: number) => void
  readonly showFeedback?: boolean
  readonly mode?: 'study' | 'practice' | 'exam'
  readonly zeroMarkExam?: boolean
  readonly language?: ToeicLanguage | string
}

export default function Part6CohesionDesk({
  doc,
  blanks = [],
  answers = {},
  onSelect,
  activeBlankNumber = null,
  onActiveBlankChange,
  showFeedback = false,
  mode = 'study',
  zeroMarkExam = false,
  language = 'en',
}: Part6CohesionDeskProps) {
  const ja = language === 'ja'
  const [internalBlankNum, setInternalBlankNum] = useState<number | null>(blanks[0]?.number ?? null)
  const [cohesionOverride, setCohesionOverride] = useState<boolean | null>(null)

  const resolvedBlankNum = activeBlankNumber ?? internalBlankNum
  const activeBlank = blanks.find((b) => b.number === resolvedBlankNum) || blanks[0]
  const blankMap = new Map<number, ToeicPart6Blank>()
  for (const b of blanks) {
    if (typeof b.number === 'number') blankMap.set(b.number, b)
  }
  const cohesionVisible = cohesionOverride !== null ? cohesionOverride : showFeedback
  const allowCohesionHighlight =
    !zeroMarkExam &&
    Boolean(activeBlank?.isInsertion) &&
    cohesionVisible &&
    (showFeedback || mode === 'study')

  const selectBlank = (num: number) => {
    setInternalBlankNum(num)
    onActiveBlankChange?.(num)
  }

  if (!doc || !activeBlank) return null

  return (
    <div className={`tc-split-2${zeroMarkExam ? ' tc-zero-mark' : ''}`}>
      <article className="tc-paper-doc">
        <div className="tc-paper-doc-head">
          <div className="tc-action-spread">
            <span className="tc-paper-doc-tag">{doc.docType || 'PART 6 · WORKPLACE TEXT'}</span>
            {!zeroMarkExam && activeBlank.isInsertion && (mode === 'study' || showFeedback) && (
              <button
                type="button"
                className="tc-btn tc-btn-sm"
                aria-pressed={allowCohesionHighlight}
                onClick={() => setCohesionOverride(!allowCohesionHighlight)}
              >
                {allowCohesionHighlight
                  ? (ja ? '前後の手がかりを隠す' : 'Hide context cues')
                  : (ja ? '前後の手がかりを表示' : 'Context cues')}
              </button>
            )}
          </div>
          <h3 className="tc-paper-doc-title" lang="en">{doc.title}</h3>
          {doc.meta && (
            <dl className="tc-paper-meta">
              {doc.meta.map(([label, val]) => (
                <div key={label} className="tc-paper-meta-row">
                  <dt lang="en">{label}:</dt>
                  <dd lang="en">{val}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="tc-paper-body" lang="en">
          {(doc.paragraphs || []).map((para, pIdx) => (
            <p key={pIdx}>
              {(Array.isArray(para) ? para : [para]).map((seg, sIdx) => (
                <span key={sIdx}>
                  {renderSegmentText(seg as string | Part6DocSegment, activeBlank.number, answers, blankMap, selectBlank, allowCohesionHighlight, showFeedback)}
                </span>
              ))}
            </p>
          ))}
          {allowCohesionHighlight && (
            <div className="tc-pill-row" style={{ marginTop: 12, fontSize: '0.78rem' }}>
              <span className="tc-cohesion-back">{ja ? '直前文の手がかり' : 'Link to previous sentence'}</span>
              <span className="tc-cohesion-forward">{ja ? '直後文の手がかり' : 'Link to next sentence'}</span>
            </div>
          )}
        </div>
      </article>

      <div className="tc-surface">
        <div className="tc-pill-row" style={{ marginBottom: 14 }} role="group" aria-label="Part 6 blanks">
          {blanks.map((blank) => {
            const bNum = blank.number ?? 0
            const chosen = answers[bNum]
            const mark = showFeedback ? (chosen === blank.correctKey ? ' ✓' : ' ✗') : ''
            return (
              <button
                key={bNum}
                type="button"
                aria-pressed={activeBlank.number === bNum}
                className={`tc-pill${activeBlank.number === bNum ? ' is-active' : ''}`}
                onClick={() => selectBlank(bNum)}
              >
                Q{bNum}
                {blank.isInsertion ? (ja ? ' 文挿入' : ' Sentence') : ''}
                {chosen ? ` · ${chosen}` : ''}
                {mark}
              </button>
            )
          })}
        </div>

        <div className="tc-pill-row" style={{ marginBottom: 10 }}>
          <strong>Q{activeBlank.number}</strong>
          {activeBlank.isInsertion && (
            <span className="tc-tag is-blue">{ja ? '一文挿入問題' : 'Sentence insertion'}</span>
          )}
        </div>

        <div className="tc-booklet-choices" role="radiogroup" aria-label={`Blank ${activeBlank.number} options`}>
          {activeBlank.options.map((opt) => {
            const bNum = activeBlank.number ?? 0
            const isSelected = answers[bNum] === opt.key
            const isCorrect = showFeedback && opt.key === activeBlank.correctKey
            const isWrong = showFeedback && isSelected && opt.key !== activeBlank.correctKey
            const cls = `tc-choice-btn${!showFeedback && isSelected ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-disabled={showFeedback}
                className={cls}
                onClick={() => !showFeedback && onSelect?.(bNum, opt.key)}
              >
                <span className="tc-choice-letter">({opt.key})</span>
                <span style={{ flex: 1 }}>
                  <span lang="en" style={{ fontWeight: isCorrect ? 700 : 450 }}>{opt.text}</span>
                  {showFeedback && (opt.explain || opt.jaExplain) && (
                    <span className="tc-choice-explain">
                      {ja ? opt.jaExplain || opt.explain : opt.explain}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {showFeedback && (activeBlank.cohesionNote || activeBlank.jaCohesionNote) && (
          <div className="tc-coach is-ok">
            <span className="tc-coach-title">{ja ? '文脈のつながり' : 'Context note'}</span>
            <p>{ja ? activeBlank.jaCohesionNote || activeBlank.cohesionNote : activeBlank.cohesionNote}</p>
          </div>
        )}
      </div>
    </div>
  )
}
