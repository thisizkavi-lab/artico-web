import { useState } from 'react'
import { localizeToeicTag } from '../tagLabels'
import type { PracticeClauseChunk, ToeicLanguage, ToeicOption } from '../types/toeic'

export interface Part5Option extends ToeicOption {
  readonly tag?: string
  readonly jaTag?: string
}

export interface Part5SentenceParserProps {
  readonly questionNumber?: number
  readonly sentence?: string
  readonly chunks?: readonly PracticeClauseChunk[]
  readonly options?: readonly Part5Option[]
  readonly correctKey?: string
  readonly skillTag?: string
  readonly jaSkillTag?: string
  readonly l1Trap?: string
  readonly jaL1Trap?: string
  readonly mode?: 'study' | 'practice' | 'exam'
  readonly selectedKey?: string | null
  readonly onSelect?: (key: string) => void
  readonly showFeedback?: boolean
  readonly instantStudyReveal?: boolean
  readonly isFocused?: boolean
  readonly onFocusItem?: () => void
  readonly language?: ToeicLanguage | string
}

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
  instantStudyReveal = false,
  isFocused = false,
  onFocusItem,
  language = 'en',
}: Part5SentenceParserProps) {
  const ja = language === 'ja'
  const [skeletonOverride, setSkeletonOverride] = useState<boolean | null>(null)

  const feedbackLive = showFeedback || (instantStudyReveal && Boolean(selectedKey))
  const canToggleSkeleton = chunks.length > 0 && mode !== 'exam' && (feedbackLive || mode === 'study')
  const showSkeleton = canToggleSkeleton && (skeletonOverride !== null ? skeletonOverride : feedbackLive)
  const isCorrectPick = Boolean(selectedKey) && selectedKey === correctKey
  const correctOpt = options.find((o) => o.key === correctKey)

  return (
    <div
      className={mode === 'exam' ? `tc-booklet-q${isFocused ? ' is-focused' : ''}` : 'tc-surface'}
      style={isFocused && mode !== 'exam' ? { borderColor: 'var(--tc-blue)' } : undefined}
      onClick={() => onFocusItem?.()}
    >
      {mode !== 'exam' && (
        <div className="tc-action-spread" style={{ marginBottom: 10 }}>
          <div className="tc-pill-row">
            <strong style={{ fontSize: '0.94rem', color: 'var(--tc-heading)' }}>
              {questionNumber ? `Q${questionNumber}` : 'Part 5'}
            </strong>
            <span className="tc-tag">{ja ? '短文穴埋め' : 'Incomplete Sentences'}</span>
            {feedbackLive && skillTag && (
              <span className="tc-tag is-blue">{ja ? jaSkillTag || skillTag : skillTag}</span>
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
                : (ja ? '文の構造を見る' : 'Clause structure')}
            </button>
          )}
        </div>
      )}

      <p className={mode === 'exam' ? 'tc-q-stem' : 'tc-p5-sentence'} lang="en">
        {mode === 'exam' && questionNumber ? `${questionNumber}. ` : ''}
        {sentence}
      </p>

      {showSkeleton && (
        <div className="tc-clause-strip" aria-label={ja ? '文の構造' : 'Sentence structure'}>
          {chunks.map((chunk, idx) => (
            <div key={`${chunk.text}-${idx}`} className="tc-clause-chunk">
              <span className="tc-clause-role">
                {ja ? chunk.jaLabel || chunk.label : chunk.label}
              </span>
              <span className="tc-clause-text" lang="en">{chunk.text}</span>
            </div>
          ))}
        </div>
      )}

      <div className="tc-booklet-choices" role="radiogroup" aria-label={`Part 5 Q${questionNumber || ''} choices`}>
        {options.map((opt) => {
          const isSelected = selectedKey === opt.key
          const isCorrect = feedbackLive && opt.key === correctKey
          const isWrong = feedbackLive && isSelected && opt.key !== correctKey
          const cls = `tc-choice-btn${!feedbackLive && isSelected ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={cls}
              onClick={() => !feedbackLive && onSelect?.(opt.key)}
            >
              <span className="tc-choice-letter">({opt.key})</span>
              <span style={{ flex: 1 }}>
                <span lang="en" style={{ fontWeight: isCorrect ? 700 : 500 }}>{opt.text}</span>
                {feedbackLive && opt.tag && (
                  <span className={`tc-tag${isCorrect ? ' is-green' : ' is-amber'}`} style={{ marginLeft: 8 }}>
                    {ja ? opt.jaTag || localizeToeicTag(opt.tag, true) : opt.tag}
                  </span>
                )}
                {feedbackLive && (opt.explain || opt.jaExplain) && (
                  <span className="tc-choice-explain">
                    {ja ? opt.jaExplain || opt.explain : opt.explain}
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {feedbackLive && (l1Trap || jaL1Trap || correctOpt) && mode !== 'exam' && (
        <div className={`tc-coach${isCorrectPick ? ' is-ok' : ''}`}>
          <span className="tc-coach-title">
            {isCorrectPick
              ? (ja ? `正解 (${correctKey})` : `Correct (${correctKey})`)
              : (ja ? `正解は (${correctKey})` : `Correct answer: (${correctKey})`)}
          </span>
          {(l1Trap || jaL1Trap) && (
            <p>{ja ? jaL1Trap || l1Trap : l1Trap}</p>
          )}
        </div>
      )}
    </div>
  )
}
