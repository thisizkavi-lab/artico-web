import { useState } from 'react'

function renderSegmentText(segment, activeBlankNumber, answers, blankMap, onSelectBlank, showCohesion, showFeedback) {
  if (typeof segment === 'string') return segment
  if (segment.blank) {
    const chosen = answers[segment.blank]
    const active = activeBlankNumber === segment.blank
    const meta = blankMap.get(segment.blank)
    const statusCls = showFeedback && meta
      ? chosen === meta.correctKey ? ' is-correct' : ' is-wrong'
      : ''
    return (
      <button
        type="button"
        aria-pressed={active}
        className={`tc-p6-blank${active ? ' is-active' : ''}${statusCls}`}
        onClick={() => onSelectBlank(segment.blank)}
        aria-label={`Blank ${segment.blank}`}
      >
        [{segment.blank}]{chosen ? ` ${chosen}` : ''}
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
}) {
  const ja = language === 'ja'
  const [internalBlankNum, setInternalBlankNum] = useState(blanks[0]?.number ?? null)
  const [cohesionOverride, setCohesionOverride] = useState(null)

  const resolvedBlankNum = activeBlankNumber ?? internalBlankNum
  const activeBlank = blanks.find((b) => b.number === resolvedBlankNum) || blanks[0]
  const blankMap = new Map(blanks.map((b) => [b.number, b]))
  const cohesionVisible = cohesionOverride !== null ? cohesionOverride : showFeedback
  const allowCohesionHighlight =
    !zeroMarkExam &&
    Boolean(activeBlank?.isInsertion) &&
    cohesionVisible &&
    (showFeedback || mode === 'study')

  const selectBlank = (num) => {
    setInternalBlankNum(num)
    onActiveBlankChange?.(num)
  }

  if (!doc || !activeBlank) return null

  return (
    <div className={`tc-stimulus-split${zeroMarkExam ? ' tc-zero-mark' : ''}`}>
      <div className="tc-doc">
        <div className="tc-doc-header">
          <div className="tc-doc-header-row">
            <span className="tc-doc-type-tag">{doc.docType || 'PART 6 · WORKPLACE TEXT'}</span>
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
          <h3 className="tc-doc-title" lang="en">{doc.title}</h3>
          {doc.meta && (
            <dl className="tc-doc-meta">
              {doc.meta.map(([label, val]) => (
                <div key={label} className="tc-doc-meta-pair">
                  <dt lang="en">{label}:</dt>
                  <dd lang="en">{val}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="tc-doc-body" lang="en">
          {doc.paragraphs.map((para, pIdx) => (
            <p key={pIdx}>
              {para.map((seg, sIdx) => (
                <span key={sIdx}>
                  {renderSegmentText(seg, activeBlank.number, answers, blankMap, selectBlank, allowCohesionHighlight, showFeedback)}
                </span>
              ))}
            </p>
          ))}
          {allowCohesionHighlight && (
            <div className="tc-cohesion-legend">
              <span><span className="tc-cohesion-back">{ja ? '直前文の手がかり' : 'Link to previous sentence'}</span></span>
              <span><span className="tc-cohesion-forward">{ja ? '直後文の手がかり' : 'Link to next sentence'}</span></span>
            </div>
          )}
        </div>
      </div>

      <div className="tc-item-panel">
        <div className="tc-filter-bar">
          <div className="tc-filter-row" role="group" aria-label="Part 6 blanks">
            {blanks.map((blank) => {
              const chosen = answers[blank.number]
              const feedbackMark = showFeedback ? (chosen === blank.correctKey ? ' ✓' : ' ✗') : ''
              return (
                <button
                  key={blank.number}
                  type="button"
                  aria-pressed={activeBlank.number === blank.number}
                  className={`tc-part-tab${activeBlank.number === blank.number ? ' is-active' : ''}`}
                  onClick={() => selectBlank(blank.number)}
                >
                  Q{blank.number}
                  {blank.isInsertion ? (ja ? ' (文挿入)' : ' (Sentence)') : ''}
                  {chosen ? ` · ${chosen}` : ''}
                  {feedbackMark}
                </button>
              )
            })}
          </div>
        </div>

        <div className="tc-item-head">
          <div className="tc-item-meta">
            <strong>Q{activeBlank.number}</strong>
            {activeBlank.isInsertion && (
              <span>· {ja ? '文挿入問題' : 'Sentence insertion'}</span>
            )}
          </div>
        </div>

        <div className="tc-options" role="radiogroup" aria-label={`Blank ${activeBlank.number} options`}>
          {activeBlank.options.map((opt) => {
            const isSelected = answers[activeBlank.number] === opt.key
            const isCorrect = showFeedback && opt.key === activeBlank.correctKey
            const isWrong = showFeedback && isSelected && opt.key !== activeBlank.correctKey
            const cls = `tc-option${isSelected && !showFeedback ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-disabled={showFeedback}
                className={cls}
                onClick={() => !showFeedback && onSelect?.(activeBlank.number, opt.key)}
              >
                <span className="tc-option-key">{opt.key}</span>
                <span className="tc-option-body">
                  <span lang="en">{opt.text}</span>
                  {showFeedback && (opt.explain || opt.jaExplain) && (
                    <span className="tc-option-explain">
                      {ja ? opt.jaExplain || opt.explain : opt.explain}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {showFeedback && (activeBlank.cohesionNote || activeBlank.jaCohesionNote) && (
          <div className="tc-inline-note">
            <span className="tc-note-label">
              {ja ? '文脈のポイント' : 'Context Note'}
            </span>
            <p className="tc-note-copy">
              {ja ? activeBlank.jaCohesionNote || activeBlank.cohesionNote : activeBlank.cohesionNote}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
