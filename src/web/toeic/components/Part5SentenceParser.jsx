import { useState } from 'react'
import { localizeToeicTag } from '../tagLabels'

export default function Part5SentenceParser({
  questionNumber,
  sentence,
  chunks = [],
  options = [],
  correctKey,
  skillTag,
  jaSkillTag,
  l1Trap,
  jaL1Trap,
  mode = 'study',
  selectedKey = null,
  onSelect,
  showFeedback = false,
  isFocused = false,
  onFocusItem,
  language = 'en',
}) {
  const ja = language === 'ja'
  const [skeletonOverride, setSkeletonOverride] = useState(null)

  const canToggleSkeleton = chunks.length > 0 && mode !== 'exam' && (showFeedback || mode === 'study')
  const showSkeleton = canToggleSkeleton && (skeletonOverride !== null ? skeletonOverride : showFeedback)

  return (
    <div
      className={`tc-item-panel${isFocused ? ' is-focused' : ''}`}
      onClick={() => onFocusItem?.()}
    >
      <div className="tc-item-head">
        <div className="tc-item-meta">
          <strong>{questionNumber ? `Q${questionNumber}` : 'Part 5'}</strong>
          <span>· {ja ? '短文穴埋め' : 'Incomplete Sentences'}</span>
          {showFeedback && skillTag && (
            <span>· {ja ? jaSkillTag || skillTag : skillTag}</span>
          )}
        </div>
        {canToggleSkeleton && (
          <button
            type="button"
            className="tc-btn tc-btn-sm"
            aria-pressed={showSkeleton}
            onClick={(e) => {
              e.stopPropagation()
              setSkeletonOverride(!showSkeleton)
            }}
          >
            {showSkeleton
              ? (ja ? '文の構造を隠す' : 'Hide structure')
              : (ja ? '文の構造を見る' : 'Sentence structure')}
          </button>
        )}
      </div>

      <p className="tc-sentence-prompt" lang="en">
        {sentence}
      </p>

      {showSkeleton && (
        <div className="tc-clause-strip" aria-label={ja ? '文の構造' : 'Sentence structure'}>
          {chunks.map((chunk, idx) => (
            <div key={`${chunk.text}-${idx}`} className={`tc-clause-chunk role-${chunk.role || 'modifier'}`}>
              <span className="tc-clause-role">
                {ja ? chunk.jaLabel || chunk.label : chunk.label}
              </span>
              <span className="tc-clause-text" lang="en">{chunk.text}</span>
            </div>
          ))}
        </div>
      )}

      <div className="tc-options" role="radiogroup" aria-label="Part 5 options">
        {options.map((opt) => {
          const isSelected = selectedKey === opt.key
          const isCorrect = showFeedback && opt.key === correctKey
          const isWrong = showFeedback && isSelected && opt.key !== correctKey
          const cls = `tc-option${isSelected && !showFeedback ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={cls}
              onClick={() => onSelect?.(opt.key)}
            >
              <span className="tc-option-key">{opt.key}</span>
              <span className="tc-option-body">
                <span lang="en" className="tc-option-text-strong">{opt.text}</span>
                {showFeedback && opt.tag && (
                  <span className="tc-option-meta">
                    {ja ? opt.jaTag || localizeToeicTag(opt.tag, true) : opt.tag}
                  </span>
                )}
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

      {showFeedback && (l1Trap || jaL1Trap) && (
        <div className="tc-inline-note">
          <span className="tc-note-label">
            {ja ? 'つまずきやすい点' : 'Common Trap'}
          </span>
          <p className="tc-note-copy">{ja ? jaL1Trap || l1Trap : l1Trap}</p>
        </div>
      )}
    </div>
  )
}
