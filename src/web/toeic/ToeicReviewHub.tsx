import React, { useMemo, useState } from 'react'
import type { MistakeRecord, ToeicMark, ToeicState } from './types/toeic'
import ToeicIcon from './components/ToeicIcons'
import { ToeicAnnotatedText, ToeicAnnotationsBar } from './components/ToeicAnnotatedText'
import ToeicWaveformPlayer from './components/ToeicWaveformPlayer'
import { localizeToeicTag } from './tagLabels'
import { getAllActiveMistakes, getDueMistakes } from './toeicState'
import { toeicHash } from './toeicNavigation'

function canBlindRequiz(item: MistakeRecord): boolean {
  return Boolean(item?.snapshot && Array.isArray(item.snapshot.options) && item.snapshot.options.length >= 3)
}

function pickLocalizedTextAndMarks(
  ja: boolean,
  enText?: string,
  jaText?: string,
  enMarks?: readonly ToeicMark[],
  jaMarks?: readonly ToeicMark[],
): { text: string; marks: readonly ToeicMark[] | undefined } {
  if (ja) {
    if (jaText) return { text: jaText, marks: jaMarks }
    return { text: enText || '', marks: enMarks }
  }
  if (enText) return { text: enText, marks: enMarks }
  return { text: jaText || '', marks: jaMarks }
}

export interface ToeicReviewHubProps {
  state: ToeicState
  onMarkReviewed?: (item: MistakeRecord) => void
  onRecordReviewOutcome?: (item: MistakeRecord, ok: boolean, picked: string) => void
  language?: string
}

export default function ToeicReviewHub({
  state,
  onMarkReviewed,
  onRecordReviewOutcome,
  language = 'en',
}: ToeicReviewHubProps): React.ReactElement {
  const ja = language === 'ja'
  const dueMistakes = useMemo(() => getDueMistakes(state) as MistakeRecord[], [state])
  const allMistakes = useMemo(() => getAllActiveMistakes(state) as MistakeRecord[], [state])
  const dueIds = useMemo(() => new Set(dueMistakes.map((m) => m.itemId)), [dueMistakes])

  const playableDue = useMemo(() => dueMistakes.filter(canBlindRequiz), [dueMistakes])
  const playableAll = useMemo(() => allMistakes.filter(canBlindRequiz), [allMistakes])

  const [quizQueue, setQuizQueue] = useState<MistakeRecord[] | null>(null)
  const [quizIdx, setQuizIdx] = useState(0)
  const [pickedKey, setPickedKey] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 })
  const [showMarks, setShowMarks] = useState(true)

  const startQuiz = (items: readonly MistakeRecord[]): void => {
    if (!items.length) return
    setQuizQueue(items.slice(0, 15))
    setQuizIdx(0)
    setPickedKey(null)
    setQuizScore({ correct: 0, total: 0 })
  }

  const exitQuiz = (): void => {
    setQuizQueue(null)
    setQuizIdx(0)
    setPickedKey(null)
  }

  // Interactive Blind Spaced-Repetition Re-Quiz Mode
  if (quizQueue) {
    const finished = quizIdx >= quizQueue.length
    if (finished) {
      return (
        <div>
          <button type="button" className="back" onClick={exitQuiz}>
            <ToeicIcon name="chevron-left" />
            <span>{ja ? '間違いノートに戻る' : 'Back to Review'}</span>
          </button>
          <div className="callout late">
            <h2>{ja ? '復習セッション完了' : 'Review session complete'}</h2>
            <p>
              {ja
                ? `${quizScore.correct} / ${quizScore.total} 問正解しました。正解した問題は次の復習間隔（3日・7日・14日）へ進みました。`
                : `You recovered ${quizScore.correct} of ${quizScore.total}. Correct items advanced to their next spaced interval (3, 7, or 14 days).`}
            </p>
            <div className="studyFoot">
              <button type="button" className="action" onClick={exitQuiz}>
                <span>{ja ? '一覧に戻る' : 'Done'}</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    const current = quizQueue[quizIdx]
    const snap = current.snapshot
    if (!snap) return <></>
    const revealed = pickedKey !== null
    const gotIt = revealed && pickedKey === current.correctKey
    const correctOpt = snap.options.find((o) => o.key === current.correctKey)
    const primary = correctOpt
      ? pickLocalizedTextAndMarks(ja, correctOpt.explain, correctOpt.jaExplain, correctOpt.explainMarks, correctOpt.jaExplainMarks)
      : { text: '', marks: undefined }
    const l1 = pickLocalizedTextAndMarks(ja, snap.l1Trap, snap.jaL1Trap, snap.l1TrapMarks, snap.jaL1TrapMarks)

    const handlePick = (letter: string): void => {
      if (revealed) return
      const ok = letter === current.correctKey
      setPickedKey(letter)
      setQuizScore((prev) => ({ correct: prev.correct + (ok ? 1 : 0), total: prev.total + 1 }))
      if (onRecordReviewOutcome) {
        onRecordReviewOutcome(current, ok, letter)
      } else if (ok && onMarkReviewed) {
        onMarkReviewed(current)
      }
    }

    const handleNext = (): void => {
      setPickedKey(null)
      setQuizIdx((prev) => prev + 1)
    }

    return (
      <div>
        <div className="split" style={{ flexWrap: 'wrap' }}>
          <button type="button" className="back" onClick={exitQuiz}>
            <ToeicIcon name="chevron-left" />
            <span>{ja ? '復習を終了' : 'Exit review'}</span>
          </button>
          <div className="line" style={{ flexWrap: 'wrap' }}>
            <ToeicAnnotationsBar
              showMarks={showMarks}
              onToggle={() => setShowMarks((v) => !v)}
              language={language}
            />
            <span className="mute sm">
              {ja
                ? `Part ${current.part} · ${quizIdx + 1} / ${quizQueue.length}`
                : `Part ${current.part} · ${quizIdx + 1} of ${quizQueue.length}`}
            </span>
          </div>
        </div>

        <div className="tc-requiz-card late">
          {snap.photoSrc && (
            <img
              className={revealed ? 'tablePhoto' : 'ets-p1-photo'}
              src={snap.photoSrc}
              alt={snap.photoAlt || ''}
            />
          )}

          {snap.audioSrc && (
            <div className="late">
              <ToeicWaveformPlayer key={current.itemId} src={snap.audioSrc} language={language} />
            </div>
          )}

          {(snap.sentence || snap.prompt || (revealed && snap.promptText)) && (
            <p className="tc-rev-stem" lang="en">
              {snap.sentence || snap.prompt || snap.promptText}
            </p>
          )}

          {!revealed && current.part <= 2 && (
            <p className="mute sm">
              {ja ? '音声を聴いて、もっとも適切な選択肢を選んでください。' : 'Listen and select the best response without seeing your earlier guess.'}
            </p>
          )}

          <div className="tc-requiz-choices" role="radiogroup" aria-label={ja ? '復習の選択肢' : 'Review choices'}>
            {snap.options.map((opt) => {
              const isKey = revealed && opt.key === current.correctKey
              const isWrongPick = revealed && pickedKey === opt.key && !isKey
              const hideAudioText = !revealed && current.part <= 2
              const rawTag = opt.trapTag || ''
              const locTag = ja ? opt.jaTrapTag || localizeToeicTag(rawTag, true) : rawTag
              const optExp = pickLocalizedTextAndMarks(ja, opt.explain, opt.jaExplain, opt.explainMarks, opt.jaExplainMarks)
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={pickedKey === opt.key}
                  disabled={revealed}
                  className={`tc-requiz-opt${isKey ? ' is-correct' : ''}${isWrongPick ? ' is-wrong' : ''}`}
                  onClick={() => handlePick(opt.key)}
                >
                  <span className="tag">{opt.key}</span>
                  <div className="tc-requiz-opt-body">
                    <div className="tc-rev-choice-head">
                      <strong lang="en">{hideAudioText ? `Option ${opt.key}` : opt.text}</strong>
                      {revealed && locTag && !isKey && <span className="tc-rev-trap-chip">{locTag}</span>}
                    </div>
                    {revealed && optExp.text && (
                      <p>
                        <ToeicAnnotatedText text={optExp.text} marks={optExp.marks} active={showMarks} />
                      </p>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {revealed && (
            <div className="tc-requiz-feedback">
              <div className="solution">
                {gotIt ? (
                  <>
                    <ToeicIcon name="check" /> {ja ? '正解・記憶定着を更新しました' : 'Correct · spaced interval extended'}
                  </>
                ) : (
                  <span className="miss">
                    {ja ? `正解は ${current.correctKey}（明日もう一度出題します）` : `Correct answer is ${current.correctKey} · returns tomorrow`}
                  </span>
                )}
              </div>
              {primary.text && (
                <p>
                  <ToeicAnnotatedText text={primary.text} marks={primary.marks} active={showMarks} />
                </p>
              )}
              {l1.text && (
                <div className="tc-rev-l1">
                  <strong>{ja ? 'ポイント / L1注意' : 'Key note'}</strong>
                  <span>
                    <ToeicAnnotatedText text={l1.text} marks={l1.marks} active={showMarks} />
                  </span>
                </div>
              )}
              {Array.isArray(snap.chunks) && snap.chunks.length > 0 && (
                <div className="tc-rev-skeleton">
                  {snap.chunks.map((c, idx) => (
                    <div key={`${c.text}-${idx}`} className={`tc-rev-chunk is-${c.role || 'part'}`}>
                      <span className="tc-rev-chunk-role">{ja ? c.jaLabel || c.label : c.label}</span>
                      <span className="tc-rev-chunk-text" lang="en">{c.text}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="studyFoot">
                <button type="button" className="action" onClick={handleNext}>
                  <span>{quizIdx + 1 < quizQueue.length ? (ja ? '次の問題へ' : 'Next item') : (ja ? '結果を見る' : 'Finish review')}</span>
                  <ToeicIcon name="arrow-right" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <a href={toeicHash('mocks')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>{ja ? '模擬試験' : 'Mock tests'}</span>
      </a>

      <div className="split late">
        <h1>{ja ? '間違いノート' : 'Review'}</h1>
        <span className="mute sm">
          {ja
            ? `復習対象 ${dueMistakes.length} 問 / 記録 ${allMistakes.length} 問`
            : `${dueMistakes.length} due · ${allMistakes.length} saved`}
        </span>
      </div>

      <p className="late mute">
        {ja
          ? '演習や模擬試験で間違えた問題が 1日・3日・7日・14日 の間隔で復習リストに入ります。'
          : 'Items missed in Practice, the 30-question check, or Mock tests return here on a 1, 3, 7, and 14-day schedule.'}
      </p>

      {(playableDue.length > 0 || playableAll.length > 0) && (
        <div className="studyFoot">
          {playableDue.length > 0 ? (
            <button type="button" className="action" onClick={() => startQuiz(playableDue)}>
              <ToeicIcon name="play" />
              <span>
                {ja ? `期日の復習クイズを開始 (${playableDue.length}問)` : `Start blind re-quiz (${playableDue.length} due)`}
              </span>
            </button>
          ) : (
            <button type="button" className="action" onClick={() => startQuiz(playableAll)}>
              <ToeicIcon name="play" />
              <span>
                {ja ? `保存した間違いを今すぐ再挑戦 (${playableAll.length}問)` : `Re-quiz saved mistakes (${playableAll.length})`}
              </span>
            </button>
          )}
        </div>
      )}

      {allMistakes.length === 0 ? (
        <div className="callout late">
          <h3>{ja ? '記録された間違いはまだありません' : 'Nothing due for review yet'}</h3>
          <p>
            {ja
              ? '演習セットや模擬試験を提出すると、間違えた設問が自動的にここへ追加されます。'
              : 'Submit any Practice set or Mock test and missed items will appear here automatically.'}
          </p>
          <div className="studyFoot">
            <a className="action" href={toeicHash('listening', { mode: 'practice', part: 2 })}>
              <span>{ja ? 'Part 2 を練習する' : 'Practice Part 2'}</span>
              <ToeicIcon name="arrow-right" />
            </a>
          </div>
        </div>
      ) : (
        <div className="late">
          {allMistakes.map((item) => {
            const isDue = dueIds.has(item.itemId)
            const sourceHref =
              item.sourceKind === 'practice' && item.sourceId
                ? toeicHash(item.section, { mode: 'practice', task: item.sourceId })
                : item.remedialLessonId
                  ? toeicHash(item.section, { mode: 'study', lesson: item.remedialLessonId })
                  : toeicHash(item.section, { mode: 'study', part: item.part })

            return (
              <div key={item.itemId} className="ansReview">
                <div className="split">
                  <div className="line">
                    <b>Part {item.part}</b>
                    <span className={isDue ? 'miss' : 'mute sm'}>
                      {isDue ? (ja ? '復習期日' : 'Due now') : `${item.nextDueAt.slice(0, 10)} (${item.intervalDays}d)`}
                    </span>
                    <span className="mute sm">
                      {ja ? `選択 ${item.userChoice || '-'} / 正解 ${item.correctKey}` : `Yours ${item.userChoice || '-'} · Key ${item.correctKey}`}
                    </span>
                  </div>
                  <div className="line">
                    <a href={sourceHref} className="bare">
                      <span>{ja ? '元を開く' : 'Open'}</span>
                    </a>
                    {onMarkReviewed && (
                      <button type="button" className="bare" onClick={() => onMarkReviewed(item)}>
                        <ToeicIcon name="check" />
                        <span>{ja ? '確認済み' : 'Reviewed'}</span>
                      </button>
                    )}
                  </div>
                </div>
                <p lang="en">{item.promptPreview}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
