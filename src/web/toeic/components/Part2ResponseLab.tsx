import { useMemo, useRef, useState } from 'react'
import { localizeToeicTag } from '../tagLabels'
import type { AudioTimingRecord, AudioTimingSegment, ToeicLanguage, ToeicOption } from '../types/toeic'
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

export interface Part2ResponseLabProps {
  readonly questionNumber?: number
  readonly audioSrc?: string
  readonly accents?: readonly string[]
  readonly promptText?: string
  readonly promptCategory?: string
  readonly jaPromptCategory?: string
  readonly indirectPattern?: string
  readonly jaIndirectPattern?: string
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
}: Part2ResponseLabProps) {
  const ja = language === 'ja'
  const playerRef = useRef<ToeicWaveformPlayerHandle | null>(null)
  const [peekText, setPeekText] = useState(false)
  const [activeSeg, setActiveSeg] = useState<string | null>(null)

  const segments = useMemo(() => findSegments(audioSrc, segmentTimings), [audioSrc, segmentTimings])
  const segBySpeaker = useMemo(() => {
    const map: Record<string, AudioTimingSegment> = {}
    for (const seg of segments) {
      if (seg.speaker) map[seg.speaker] = seg
    }
    return map
  }, [segments])

  const hasAnswered = Boolean(selectedKey)
  const feedbackLive = showFeedback || (instantStudyReveal && hasAnswered)
  const reveal = feedbackLive || (mode === 'study' && peekText)
  const isCorrectPick = hasAnswered && selectedKey === correctKey
  const chosenOpt = options.find((o) => o.key === selectedKey)
  const correctOpt = options.find((o) => o.key === correctKey)

  const replaySpeaker = (speakerKey: string) => {
    const seg = segBySpeaker[speakerKey]
    if (!seg || singlePlay) return
    setActiveSeg(speakerKey)
    playerRef.current?.playSegment(seg.start, seg.end)
  }

  const handleTimeUpdate = (sec: number) => {
    const found = segments.find((s) => sec >= s.start && sec <= s.end)
    setActiveSeg(found?.speaker || null)
  }

  // Authentic paper-booklet rendering for active Practice / Mock exam
  if (mode === 'exam') {
    return (
      <div className="tc-booklet-q" onClick={() => onFocusItem?.()}>
        <ToeicWaveformPlayer
          ref={playerRef}
          key={`${audioSrc}-${singlePlay}`}
          src={audioSrc}
          title={questionNumber ? `Question ${questionNumber}` : 'Part 2'}
          accents={accents}
          singlePlay={singlePlay}
          autoPlay={autoPlay}
          language={language}
          onPlayStart={onPlayStart}
          onEnded={onAudioEnded}
        />
        <p className="tc-q-stem" lang="en">
          {questionNumber ? `${questionNumber}. ` : ''}Mark your answer on your answer sheet.
        </p>
        <div className="tc-pill-row" role="radiogroup" aria-label={`Question ${questionNumber || ''} choices A-C`}>
          {['A', 'B', 'C'].map((letter) => (
            <button
              key={letter}
              type="button"
              role="radio"
              aria-checked={selectedKey === letter}
              className={`tc-btn tc-btn-sm${selectedKey === letter ? ' tc-btn-primary' : ''}`}
              onClick={() => onSelect?.(letter)}
            >
              ({letter})
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`tc-surface${isFocused ? ' is-focused' : ''}`}
      style={isFocused ? { borderColor: 'var(--tc-blue)' } : undefined}
      onClick={() => onFocusItem?.()}
    >
      <div className="tc-action-spread" style={{ marginBottom: 12 }}>
        <div className="tc-pill-row">
          <strong style={{ fontSize: '0.94rem', color: 'var(--tc-heading)' }}>
            {questionNumber ? `Q${questionNumber}` : 'Part 2'}
          </strong>
          <span className="tc-tag">{ja ? '応答問題 (A-C)' : 'Question-Response (A-C)'}</span>
          {reveal && promptCategory && (
            <span className="tc-tag is-blue">{ja ? jaPromptCategory || promptCategory : promptCategory}</span>
          )}
          {reveal && indirectPattern && (
            <span className="tc-tag">{ja ? jaIndirectPattern || indirectPattern : indirectPattern}</span>
          )}
        </div>
        {mode === 'study' && !feedbackLive && (
          <button
            type="button"
            className="tc-btn tc-btn-sm"
            onClick={(e) => {
              e.stopPropagation()
              setPeekText((prev) => !prev)
            }}
          >
            {peekText ? (ja ? 'スクリプトを隠す' : 'Hide script') : (ja ? 'スクリプトを見る' : 'Show script')}
          </button>
        )}
      </div>

      <ToeicWaveformPlayer
        ref={playerRef}
        key={`${audioSrc}-${singlePlay}`}
        src={audioSrc}
        title={ja ? '質問・発言 + 3つの応答 (A, B, C)' : 'Spoken question + 3 replies (A, B, C)'}
        accents={accents}
        singlePlay={singlePlay}
        autoPlay={autoPlay}
        language={language}
        onPlayStart={onPlayStart}
        onEnded={onAudioEnded}
        onTimeUpdate={handleTimeUpdate}
      />

      {/* Audio-only talkmark before reveal, clickable speech bubble after reveal */}
      <div className="tc-exchange">
        {reveal ? (
          <button
            type="button"
            className={`tc-bubble-btn${activeSeg === 'Prompt' ? ' is-playing' : ''}`}
            onClick={() => replaySpeaker('Prompt')}
            title={ja ? 'クリックして質問音声を再生' : 'Click to replay prompt line'}
          >
            <span className="tc-bubble-key">Q</span>
            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--tc-dim)', marginBottom: 2 }}>
                {ja ? '質問・発言（クリックで再生）' : 'Spoken prompt (click to replay)'}
              </div>
              <div lang="en" style={{ fontWeight: 620, fontSize: '0.97rem' }}>{promptText}</div>
            </div>
          </button>
        ) : (
          <div className="tc-surface-paper" style={{ padding: '11px 14px', borderRadius: 10, border: '1px solid var(--tc-hairline)' }}>
            <div className="tc-talk-bar" aria-hidden="true">
              <span className="tc-bubble-key">Q</span>
              <span className="tc-talk-stripe" style={{ width: '58%' }} />
              <span className="tc-talk-stripe" style={{ width: '18%' }} />
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '0.83rem', color: 'var(--tc-dim)' }}>
              {ja
                ? '本番と同じく英文は隠れています。音声を聞いて最も自然な応答 (A-C) を選んでください。'
                : 'Audio only, just like test day. Listen once and pick the most natural reply (A-C).'}
            </p>
          </div>
        )}

        <div className="tc-stack" style={{ gap: 8 }} role="radiogroup" aria-label="Part 2 choices A-C">
          {options.slice(0, 3).map((opt) => {
            const isSelected = selectedKey === opt.key
            const isCorrect = feedbackLive && opt.key === correctKey
            const isWrong = feedbackLive && isSelected && opt.key !== correctKey
            const isPlayingLine = activeSeg === opt.key
            const cls = [
              'tc-bubble-btn',
              isPlayingLine ? 'is-playing' : '',
              isCorrect ? 'is-correct' : '',
              isWrong ? 'is-wrong' : '',
            ].filter(Boolean).join(' ')

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={cls}
                style={!feedbackLive && isSelected ? { borderColor: 'var(--tc-blue)', background: 'var(--tc-ice)' } : undefined}
                onClick={() => {
                  if (feedbackLive && !singlePlay && segBySpeaker[opt.key]) {
                    replaySpeaker(opt.key)
                  } else if (!feedbackLive) {
                    onSelect?.(opt.key)
                  }
                }}
              >
                <span className="tc-bubble-key">{opt.key}</span>
                <div style={{ flex: 1 }}>
                  {reveal ? (
                    <>
                      <div lang="en" style={{ fontWeight: isCorrect ? 700 : 540, fontSize: '0.95rem' }}>
                        {opt.text}
                      </div>
                      {feedbackLive && opt.trapTag && (
                        <div style={{ marginTop: 4 }}>
                          <span className={`tc-tag${isCorrect ? ' is-green' : ' is-amber'}`}>
                            {ja ? opt.jaTrapTag || localizeToeicTag(opt.trapTag, true) : opt.trapTag}
                          </span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="tc-talk-bar">
                      <span style={{ fontSize: '0.88rem', fontWeight: 620, color: 'var(--tc-ink)' }}>
                        {ja ? `応答 (${opt.key})` : `Reply (${opt.key})`}
                      </span>
                      <span className="tc-talk-stripe" style={{ width: opt.key === 'B' ? '44%' : opt.key === 'C' ? '34%' : '50%' }} />
                    </div>
                  )}
                </div>
                {feedbackLive && !singlePlay && segBySpeaker[opt.key] && (
                  <span style={{ fontSize: '0.78rem', color: 'var(--tc-blue)', fontWeight: 680 }}>
                    {ja ? '再生' : 'Play'}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Prototype-faithful coach verdict banner + auto-expanded comparison on miss */}
      {feedbackLive && correctOpt && (
        <>
          <div className={`tc-coach${isCorrectPick ? ' is-ok' : ''}`}>
            <div className="tc-coach-head">
              <span className="tc-coach-title">
                {isCorrectPick
                  ? (ja ? `正解 (${correctKey}) · なぜこれが自然か` : `Correct (${correctKey}) · Why this works`)
                  : hasAnswered
                    ? (ja ? `選択 ${selectedKey} / 正解 ${correctKey}` : `You chose ${selectedKey} · Correct answer ${correctKey}`)
                    : (ja ? `正解 (${correctKey})` : `Correct answer (${correctKey})`)}
              </span>
            </div>
            <p>
              {ja ? correctOpt.jaExplain || correctOpt.explain : correctOpt.explain}
            </p>
            {!isCorrectPick && chosenOpt && (chosenOpt.explain || chosenOpt.jaExplain) && (
              <p style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(147, 81, 34, 0.2)' }}>
                <strong>{ja ? `${selectedKey} が誤りの理由:` : `Why ${selectedKey} fails:`}</strong>{' '}
                {ja ? chosenOpt.jaExplain || chosenOpt.explain : chosenOpt.explain}
              </p>
            )}
          </div>

          <details className="tc-fold" open={!isCorrectPick}>
            <summary>
              {ja ? '3つの応答をすべて比較する' : 'Compare all three replies'}
            </summary>
            <div className="tc-fold-body">
              <div className="tc-stack" style={{ gap: 10 }}>
                {options.slice(0, 3).map((opt) => (
                  <div key={opt.key} style={{ paddingBottom: 8, borderBottom: '1px solid var(--tc-hairline)' }}>
                    <div className="tc-action-spread">
                      <strong lang="en" style={{ fontSize: '0.92rem' }}>
                        ({opt.key}) {opt.text}
                      </strong>
                      {!singlePlay && segBySpeaker[opt.key] && (
                        <button
                          type="button"
                          className="tc-text-link"
                          style={{ fontSize: '0.8rem' }}
                          onClick={() => replaySpeaker(opt.key)}
                        >
                          {ja ? 'この文を再生' : 'Replay line'}
                        </button>
                      )}
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--tc-body)', lineHeight: 1.5 }}>
                      {ja ? opt.jaExplain || opt.explain : opt.explain}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </details>
        </>
      )}
    </div>
  )
}
