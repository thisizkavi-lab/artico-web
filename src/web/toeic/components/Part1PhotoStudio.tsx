import { useMemo, useRef, useState } from 'react'
import { localizeToeicTag } from '../tagLabels'
import type { AudioTimingRecord, AudioTimingSegment, ToeicLanguage, ToeicOption, ToeicPhoto } from '../types/toeic'
import ToeicWaveformPlayer, { type ToeicWaveformPlayerHandle } from './ToeicWaveformPlayer'
import audioTimings from '../audioTimings.generated.json'

function findSegments(
  src?: string | null,
  overrideTimings?: readonly AudioTimingSegment[] | null,
): readonly AudioTimingSegment[] {
  if (Array.isArray(overrideTimings) && overrideTimings.length) return overrideTimings
  if (!src) return []
  const normalized = String(src).replace(/^\/+/, '')
  const map = audioTimings as Record<string, AudioTimingRecord>
  for (const record of Object.values(map)) {
    if (record && record.out === normalized && Array.isArray(record.timings)) {
      return record.timings
    }
  }
  return []
}

export interface Part1PhotoStudioProps {
  readonly questionNumber?: number
  readonly photo: ToeicPhoto
  readonly audioSrc?: string
  readonly accents?: readonly string[]
  readonly options?: readonly ToeicOption[]
  readonly correctKey?: string
  readonly segmentTimings?: readonly AudioTimingSegment[] | null
  readonly mode?: 'study' | 'practice' | 'exam'
  readonly selectedKey?: string | null
  readonly onSelect?: (key: string) => void
  readonly showFeedback?: boolean
  readonly instantStudyReveal?: boolean
  readonly singlePlay?: boolean
  readonly autoPlay?: boolean
  readonly isFocused?: boolean
  readonly onFocusItem?: () => void
  readonly language?: ToeicLanguage | string
  readonly onPlayStart?: () => void
  readonly onAudioEnded?: () => void
}

export default function Part1PhotoStudio({
  questionNumber,
  photo,
  audioSrc,
  accents = ['US'],
  options = [],
  correctKey,
  segmentTimings = null,
  mode = 'study',
  selectedKey = null,
  onSelect,
  showFeedback = false,
  instantStudyReveal = false,
  singlePlay = false,
  autoPlay = false,
  isFocused = false,
  onFocusItem,
  language = 'en',
  onPlayStart,
  onAudioEnded,
}: Part1PhotoStudioProps) {
  const ja = language === 'ja'
  const playerRef = useRef<ToeicWaveformPlayerHandle | null>(null)
  const [showCues, setShowCues] = useState(false)
  const [revealStatements, setRevealStatements] = useState(false)

  const segments = useMemo(() => findSegments(audioSrc, segmentTimings), [audioSrc, segmentTimings])
  const segBySpeaker = useMemo(() => {
    const map: Record<string, AudioTimingSegment> = {}
    for (const seg of segments) {
      if (seg.speaker) map[seg.speaker] = seg
    }
    return map
  }, [segments])

  const feedbackLive = showFeedback || (instantStudyReveal && Boolean(selectedKey))
  const reveal = feedbackLive || (mode === 'study' && revealStatements)
  const isCorrectPick = Boolean(selectedKey) && selectedKey === correctKey
  const correctOpt = options.find((o) => o.key === correctKey)

  return (
    <div
      className={mode === 'exam' ? 'tc-booklet-q' : 'tc-surface'}
      style={isFocused && mode !== 'exam' ? { borderColor: 'var(--tc-blue)' } : undefined}
      onClick={() => onFocusItem?.()}
    >
      {mode !== 'exam' && (
        <div className="tc-action-spread" style={{ marginBottom: 12 }}>
          <div className="tc-pill-row">
            <strong style={{ fontSize: '0.94rem', color: 'var(--tc-heading)' }}>
              {questionNumber ? `Q${questionNumber}` : 'Part 1'}
            </strong>
            <span className="tc-tag">{ja ? '写真描写 (A-D)' : 'Photographs (A-D)'}</span>
            {photo?.sceneType && (
              <span className="tc-tag is-blue">{ja ? photo.jaSceneType || photo.sceneType : photo.sceneType}</span>
            )}
          </div>
          {mode === 'study' && photo?.focusChecklist && photo.focusChecklist.length > 0 && (
            <button
              type="button"
              className="tc-btn tc-btn-sm"
              aria-pressed={showCues}
              onClick={(e) => {
                e.stopPropagation()
                setShowCues((prev) => !prev)
              }}
            >
              {showCues ? (ja ? 'チェックポイントを隠す' : 'Hide photo cues') : (ja ? '写真チェックポイント' : 'Photo cues')}
            </button>
          )}
        </div>
      )}

      <div className="tc-split-2">
        <div>
          {mode === 'exam' && questionNumber && (
            <p className="tc-q-stem" style={{ marginBottom: 8 }}>{questionNumber}.</p>
          )}
          <figure style={{ margin: 0 }}>
            <div className="tc-photo-frame">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
            {photo.credit && (
              <figcaption className="tc-photo-credit">{photo.credit}</figcaption>
            )}
          </figure>
          {showCues && mode === 'study' && photo?.focusChecklist && photo.focusChecklist.length > 0 && (
            <div className="tc-coach" style={{ marginTop: 10 }}>
              <span className="tc-coach-title">{ja ? '音声前の1秒チェック' : '1-second photo scan'}</span>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.86rem' }}>
                {(ja && photo.jaFocusChecklist ? photo.jaFocusChecklist : photo.focusChecklist).map((item) => (
                  <li key={item} style={{ marginBottom: 3 }}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <ToeicWaveformPlayer
            ref={playerRef}
            key={`${audioSrc}-${singlePlay}`}
            src={audioSrc}
            title={ja ? '4つの描写音声 (A-D)' : 'Four spoken statements (A-D)'}
            accents={accents}
            singlePlay={singlePlay}
            autoPlay={autoPlay}
            language={language}
            onPlayStart={onPlayStart}
            onEnded={onAudioEnded}
          />

          {!reveal && (
            <p style={{ margin: '10px 0', fontSize: '0.84rem', color: 'var(--tc-dim)' }}>
              {ja
                ? '選択肢は音声のみです。写真をよく見て最も正確に描写する文 (A-D) を選んでください。'
                : 'Statements are spoken only. Look at the photograph and choose A, B, C, or D.'}
            </p>
          )}

          <div className="tc-booklet-choices" style={{ marginTop: 10 }} role="radiogroup" aria-label="Part 1 choices A-D">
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
                  onClick={() => {
                    if (feedbackLive && !singlePlay && segBySpeaker[opt.key]) {
                      playerRef.current?.playSegment(segBySpeaker[opt.key].start, segBySpeaker[opt.key].end)
                    } else if (!feedbackLive) {
                      onSelect?.(opt.key)
                    }
                  }}
                >
                  <span className="tc-choice-letter">({opt.key})</span>
                  <span style={{ flex: 1 }}>
                    {reveal ? (
                      <>
                        <span lang="en" style={{ fontWeight: isCorrect ? 700 : 450 }}>{opt.text}</span>
                        {feedbackLive && opt.aspectTag && (
                          <span className={`tc-tag${isCorrect ? ' is-green' : ' is-amber'}`} style={{ marginLeft: 8 }}>
                            {ja ? opt.jaAspectTag || localizeToeicTag(opt.aspectTag, true) : opt.aspectTag}
                          </span>
                        )}
                        {feedbackLive && (opt.explain || opt.jaExplain) && (
                          <span className="tc-choice-explain">
                            {ja ? opt.jaExplain || opt.explain : opt.explain}
                          </span>
                        )}
                      </>
                    ) : (
                      <span style={{ color: 'var(--tc-dim)' }}>
                        {ja ? `描写 (${opt.key})` : `Statement (${opt.key})`}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          {mode === 'study' && !feedbackLive && (
            <div style={{ marginTop: 10 }}>
              <button
                type="button"
                className="tc-btn tc-btn-sm"
                onClick={() => setRevealStatements((prev) => !prev)}
              >
                {revealStatements ? (ja ? '英文を隠す' : 'Hide statements') : (ja ? '英文スクリプトを見る' : 'Show statements')}
              </button>
            </div>
          )}

          {feedbackLive && correctOpt && (
            <div className={`tc-coach${isCorrectPick ? ' is-ok' : ''}`}>
              <span className="tc-coach-title">
                {isCorrectPick
                  ? (ja ? `正解 (${correctKey})` : `Correct (${correctKey})`)
                  : (ja ? `正解は (${correctKey})` : `Correct answer: (${correctKey})`)}
              </span>
              <p>{ja ? correctOpt.jaExplain || correctOpt.explain : correctOpt.explain}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
