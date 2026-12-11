import { useState } from 'react'
import ToeicAudioConsole from './ToeicAudioConsole'
import { localizeToeicTag } from '../tagLabels'

export default function Part2ResponseLab({
  questionNumber,
  audioSrc,
  accents = ['US', 'UK'],
  promptText,
  promptCategory,
  jaPromptCategory,
  indirectPattern,
  jaIndirectPattern,
  options = [],
  correctKey,
  mode = 'study',
  selectedKey = null,
  onSelect,
  showFeedback = false,
  singlePlay = false,
  isFocused = false,
  onFocusItem,
  language = 'en',
  onPlayStart,
  onAudioEnded,
}) {
  const ja = language === 'ja'
  const [peekText, setPeekText] = useState(false)
  const reveal = showFeedback || (mode === 'study' && peekText)

  return (
    <div
      className={`tc-item-panel${isFocused ? ' is-focused' : ''}`}
      onClick={() => onFocusItem?.()}
    >
      <div className="tc-item-head">
        <div className="tc-item-meta">
          <strong>{questionNumber ? `Q${questionNumber}` : 'Part 2'}</strong>
          <span>· {ja ? '応答問題 (3択 A-C)' : 'Question-Response (A-C)'}</span>
          {reveal && promptCategory && (
            <span>· {ja ? jaPromptCategory || promptCategory : promptCategory}</span>
          )}
          {reveal && indirectPattern && (
            <span>· {ja ? jaIndirectPattern || indirectPattern : indirectPattern}</span>
          )}
        </div>
        {mode === 'study' && !showFeedback && (
          <button
            type="button"
            className="tc-btn tc-btn-sm"
            onClick={(e) => {
              e.stopPropagation()
              setPeekText((prev) => !prev)
            }}
          >
            {peekText
              ? (ja ? 'スクリプトを隠す' : 'Hide script')
              : (ja ? 'スクリプトを見る' : 'Show script')}
          </button>
        )}
      </div>

      <ToeicAudioConsole
        key={`${audioSrc}-${singlePlay}`}
        src={audioSrc}
        title={ja ? '質問・発言 + 3つの応答 (A, B, C)' : 'Spoken prompt + 3 responses (A, B, C)'}
        accents={accents}
        singlePlay={singlePlay}
        allowTranscript={false}
        language={language}
        onPlayStart={onPlayStart}
        onEnded={onAudioEnded}
      />

      {reveal ? (
        <p className="tc-q-prompt" lang="en">
          {promptText}
        </p>
      ) : (
        <p className="tc-helper-text">
          {ja
            ? '質問文も選択肢(A-C)も音声のみです。文頭の疑問詞・主語と自然な返答に集中して選んでください。'
            : 'Neither the question nor the three replies (A-C) are printed. Focus on the opening words and pick the most natural reply.'}
        </p>
      )}

      <div className="tc-options" role="radiogroup" aria-label="Part 2 response options">
        {options.slice(0, 3).map((opt) => {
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
                {reveal ? (
                  <>
                    <span
                      lang="en"
                      className={opt.key === correctKey && showFeedback ? 'tc-option-text-strong' : undefined}
                    >
                      {opt.text}
                    </span>
                    {opt.trapTag && showFeedback && (
                      <span className="tc-option-meta">
                        {ja ? opt.jaTrapTag || localizeToeicTag(opt.trapTag, true) : opt.trapTag}
                      </span>
                    )}
                    {showFeedback && (opt.explain || opt.jaExplain) && (
                      <span className="tc-option-explain">
                        {ja ? opt.jaExplain || opt.explain : opt.explain}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="tc-option-placeholder">
                    {ja ? `応答 (${opt.key})` : `Response (${opt.key})`}
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
