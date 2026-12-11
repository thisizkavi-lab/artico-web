import { useState } from 'react'
import ToeicAudioConsole from './ToeicAudioConsole'
import { localizeToeicTag } from '../tagLabels'

export default function Part1PhotoStudio({
  questionNumber,
  photo,
  audioSrc,
  accents = ['US'],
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
  const [preScanOverride, setPreScanOverride] = useState(null)
  const [revealStatements, setRevealStatements] = useState(false)

  const showPreScan = mode === 'study' && (preScanOverride !== null ? preScanOverride : showFeedback)
  const reveal = showFeedback || (mode === 'study' && revealStatements)

  return (
    <div
      className={`tc-item-panel${isFocused ? ' is-focused' : ''}`}
      onClick={() => onFocusItem?.()}
    >
      <div className="tc-item-head">
        <div className="tc-item-meta">
          <strong>{questionNumber ? `Q${questionNumber}` : 'Part 1'}</strong>
          <span>· {ja ? '写真描写' : 'Photographs'}</span>
          {mode !== 'exam' && photo?.sceneType && (
            <span>· {ja ? photo.jaSceneType || photo.sceneType : photo.sceneType}</span>
          )}
        </div>
        {mode === 'study' && photo?.focusChecklist?.length > 0 && (
          <button
            type="button"
            className="tc-btn tc-btn-sm"
            aria-pressed={showPreScan}
            onClick={(e) => {
              e.stopPropagation()
              setPreScanOverride(!showPreScan)
            }}
          >
            {showPreScan
              ? (ja ? 'チェックポイントを隠す' : 'Hide photo cues')
              : (ja ? '写真チェックポイント' : 'Photo cues')}
          </button>
        )}
      </div>

      <div className="tc-stimulus-split">
        <div>
          <figure className="tc-photo-figure">
            <div className="tc-photo-frame">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
          </figure>
          {showPreScan && photo?.focusChecklist?.length > 0 && (
            <div className="tc-inline-note">
              <span className="tc-note-label">
                {ja ? '音声前の1秒チェック' : '1-second photo check'}
              </span>
              <ul className="tc-clean-list">
                {(ja && photo.jaFocusChecklist ? photo.jaFocusChecklist : photo.focusChecklist).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <ToeicAudioConsole
            key={`${audioSrc}-${singlePlay}`}
            src={audioSrc}
            title={ja ? '4つの音声描写 (A-D)' : 'Four spoken statements (A-D)'}
            accents={accents}
            singlePlay={singlePlay}
            allowTranscript={false}
            language={language}
            onPlayStart={onPlayStart}
            onEnded={onAudioEnded}
          />

          {!reveal && (
            <p className="tc-helper-text">
              {ja
                ? '選択肢の英文は印刷されません。音声を聞いて A〜D を選んでください。'
                : 'Choices are spoken only. Listen and choose A, B, C, or D.'}
            </p>
          )}

          <div className="tc-options" role="radiogroup" aria-label="Part 1 answer choices">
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
                    {reveal ? (
                      <>
                        <span
                          lang="en"
                          className={opt.key === correctKey && showFeedback ? 'tc-option-text-strong' : undefined}
                        >
                          {opt.text}
                        </span>
                        {opt.aspectTag && (
                          <span className="tc-option-meta">
                            {ja ? opt.jaAspectTag || localizeToeicTag(opt.aspectTag, true) : opt.aspectTag}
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
                        {ja ? `選択肢 (${opt.key})` : `Statement (${opt.key})`}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          {mode === 'study' && !showFeedback && (
            <div className="tc-inline-note">
              <button
                type="button"
                className="tc-btn tc-btn-sm"
                onClick={() => setRevealStatements((prev) => !prev)}
              >
                {revealStatements
                  ? (ja ? '英文スクリプトを隠す' : 'Hide statements')
                  : (ja ? '英文スクリプトを見る' : 'Show statements')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
