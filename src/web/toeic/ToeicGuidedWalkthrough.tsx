import React, { useMemo, useState } from 'react'
import type {
  ToeicMark,
  ToeicMockForm,
  ToeicMockSetPart34,
  ToeicMockSetPart6,
  ToeicMockSetPart7,
  ToeicOption,
  ToeicPartMeta,
  ToeicQuestion,
} from './types/toeic'
import ToeicIcon from './components/ToeicIcons'
import { ToeicAnnotatedText, ToeicAnnotationsBar } from './components/ToeicAnnotatedText'
import ToeicWaveformPlayer from './components/ToeicWaveformPlayer'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import { EtsDocument, EtsReferenceLine, renderPart5Sentence } from './components/ToeicEtsBooklet'
import { toeicHash, toeicPartByNumber } from './toeicNavigation'

const GUIDED_PART_TIPS: Readonly<Record<number, { readonly en: string; readonly ja: string }>> = {
  1: {
    en: 'Scan the photo before pressing play. Focus on who is doing what, and watch out for "is being" traps in empty scenes.',
    ja: '再生前に写真を観察します。人物の動作と状態を見分け、無人写真の is being 罠に注意しましょう。',
  },
  2: {
    en: 'Catch the very first question word (Who, When, Where, Why). Sound-alike word echoes are usually traps.',
    ja: '冒頭の疑問詞 (Who / When / Where / Why) を確実につかみます。質問の単語を繰り返す応答は罠が多いです。',
  },
  3: {
    en: 'Read the three questions before listening. Track speaker roles and mid-conversation changes.',
    ja: '音声の前に3つの設問を先読みし、話者の立場と会話途中の予定変更を追います。',
  },
  4: {
    en: 'Identify the speaker and audience in the opening sentence, then listen for announcements, changes and next steps.',
    ja: '冒頭で話し手と聞き手をつかみ、変更点や依頼事項を聞き取ります。',
  },
  5: {
    en: 'Check the four choices first. If they share the same root word, solve by sentence grammar in seconds.',
    ja: 'まず選択肢4つを見て品詞問題か語彙問題かを見分け、文の骨格から素早く絞ります。',
  },
  6: {
    en: 'Read the sentences directly before and after each blank. For full-sentence insertion, match pronouns and connectors both ways.',
    ja: '空所の前後をつなげて読みます。一文挿入では代名詞と論理のつながりを前後両方向で確認します。',
  },
  7: {
    en: 'Identify the document genre and header first, then link concrete facts (dates, prices, names) across linked documents.',
    ja: '文書の種類と見出しを先に確認し、日付・料金・固有名詞などの根拠を文書間で照合します。',
  },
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

interface GuidedOptionListProps {
  qNum: number
  options: readonly ToeicOption[]
  correctKey: string
  selected?: string
  revealed: boolean
  showMarks: boolean
  hideTextUntilRevealed?: boolean
  onChoose: (qNum: number, key: string) => void
  ja: boolean
}

function GuidedOptionList({
  qNum,
  options,
  correctKey,
  selected,
  revealed,
  showMarks,
  hideTextUntilRevealed = false,
  onChoose,
  ja,
}: GuidedOptionListProps): React.ReactElement {
  return (
    <div className="tc-guided-opts">
      {options.map((opt) => {
        const isPicked = selected === opt.key
        const isCorrect = opt.key === correctKey
        let cls = 'tc-guided-opt'
        if (revealed) {
          if (isCorrect) cls += ' is-good'
          else if (isPicked) cls += ' is-bad'
        } else if (isPicked) {
          cls += ' is-picked'
        }
        const exp = pickLocalizedTextAndMarks(ja, opt.explain, opt.jaExplain, opt.explainMarks, opt.jaExplainMarks)
        return (
          <button
            key={opt.key}
            type="button"
            className={cls}
            aria-pressed={isPicked}
            onClick={() => onChoose(qNum, opt.key)}
          >
            <span className="tc-guided-key">{opt.key}</span>
            <span className="tc-guided-opt-body">
              <span className="tc-guided-opt-text">
                {hideTextUntilRevealed && !revealed
                  ? (ja ? `選択肢 (${opt.key}) を選ぶ` : `Choice (${opt.key})`)
                  : opt.text}
              </span>
              {revealed && exp.text && (
                <span className="tc-guided-opt-why">
                  <ToeicAnnotatedText text={exp.text} marks={exp.marks} active={showMarks} />
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function GuidedL1Note({
  item,
  ja,
  showMarks,
}: {
  item: ToeicQuestion
  ja: boolean
  showMarks: boolean
}): React.ReactElement | null {
  const l1 = pickLocalizedTextAndMarks(ja, item.l1Trap, item.jaL1Trap, item.l1TrapMarks, item.jaL1TrapMarks)
  if (!l1.text) return null
  return (
    <div className="tc-rev-l1">
      <strong>{ja ? 'ポイント / L1注意' : 'Key note'}</strong>
      <span>
        <ToeicAnnotatedText text={l1.text} marks={l1.marks} active={showMarks} />
      </span>
    </div>
  )
}

export interface ToeicGuidedWalkthroughProps {
  form: ToeicMockForm
  language?: string
}

export default function ToeicGuidedWalkthrough({ form, language = 'en' }: ToeicGuidedWalkthroughProps): React.ReactElement {
  const ja = language === 'ja'
  const [partNum, setPartNum] = useState(1)
  const [stepIdx, setStepIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({})
  const [showMarks, setShowMarks] = useState(true)

  const section = partNum <= 4 ? 'listening' : 'reading'
  const partMeta = toeicPartByNumber(partNum) as ToeicPartMeta
  const partTip = GUIDED_PART_TIPS[partNum]

  const items = useMemo<readonly (ToeicQuestion | ToeicMockSetPart34 | ToeicMockSetPart6 | ToeicMockSetPart7)[]>(() => {
    if (!form) return []
    if (partNum === 1) return form.listening?.part1 || []
    if (partNum === 2) return form.listening?.part2 || []
    if (partNum === 3) return form.listening?.part3 || []
    if (partNum === 4) return form.listening?.part4 || []
    if (partNum === 5) return form.reading?.part5 || []
    if (partNum === 6) return form.reading?.part6 || []
    return form.reading?.part7 || []
  }, [form, partNum])

  const safeIdx = Math.min(stepIdx, Math.max(0, items.length - 1))
  const current = items[safeIdx] || null

  const stepKey = `${partNum}-${safeIdx}`
  const isRevealed = Boolean(revealedKeys[stepKey])

  const selectPart = (nextPart: number): void => {
    setPartNum(nextPart)
    setStepIdx(0)
  }

  const chooseAnswer = (qNum: number, key: string): void => {
    setAnswers((prev) => ({ ...prev, [qNum]: key }))
  }

  const toggleReveal = (): void => {
    setRevealedKeys((prev) => ({ ...prev, [stepKey]: !prev[stepKey] }))
  }

  const goNext = (): void => {
    if (safeIdx < items.length - 1) {
      setStepIdx(safeIdx + 1)
    } else if (partNum < 7) {
      selectPart(partNum + 1)
    }
  }

  const goPrev = (): void => {
    if (safeIdx > 0) {
      setStepIdx(safeIdx - 1)
    } else if (partNum > 1) {
      selectPart(partNum - 1)
    }
  }

  const evidenceHighlights = useMemo<string[]>(() => {
    if (!isRevealed || !current || partNum !== 7) return []
    const set = current as ToeicMockSetPart7
    if (!Array.isArray(set.questions)) return []
    return set.questions.flatMap((q) =>
      Array.isArray(q.evidence) ? q.evidence : q.evidence ? [q.evidence] : [],
    )
  }, [isRevealed, current, partNum])

  const sectionParts = section === 'listening' ? [1, 2, 3, 4] : [5, 6, 7]

  const posLabel = useMemo(() => {
    if (!current) return ''
    if (partNum === 3 || partNum === 4 || partNum === 6 || partNum === 7) {
      const set = current as ToeicMockSetPart34 | ToeicMockSetPart6 | ToeicMockSetPart7
      return ja
        ? `セット ${safeIdx + 1} / ${items.length} (Q${set.range?.[0]}-${set.range?.[1]})`
        : `Set ${safeIdx + 1} of ${items.length} (Q${set.range?.[0]}-${set.range?.[1]})`
    }
    const q = current as ToeicQuestion
    return ja
      ? `問題 ${safeIdx + 1} / ${items.length} (Q${q.number})`
      : `Question ${safeIdx + 1} of ${items.length} (Q${q.number})`
  }, [current, items.length, ja, partNum, safeIdx])

  return (
    <div className="tc-guided">
      <a href={toeicHash('mocks')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>{ja ? '模擬試験' : 'Mock tests'}</span>
      </a>

      <header className="tc-guided-head">
        <div>
          <p className="tc-guided-eyebrow">
            {ja ? 'ガイド付き模試 · 全7パート' : 'Guided test · All 7 parts'}
          </p>
          <h1>{ja ? 'ガイド付き模試' : 'Guided test'}</h1>
          <p className="mute sm">
            {ja
              ? '自分のペースで全7パートを体験します。音声の一時停止・聞き直しや根拠の確認がいつでもできます。'
              : 'Work through all 7 parts at your own pace with replayable audio, coaching hints and annotated evidence.'}
          </p>
        </div>

        <nav className="tabs" aria-label="Guided section" data-mode={section === 'reading' ? 'practice' : 'study'}>
          <button
            type="button"
            aria-pressed={section === 'listening'}
            onClick={() => selectPart(1)}
          >
            <ToeicIcon name="headphones" />
            <span>Listening</span>
          </button>
          <button
            type="button"
            aria-pressed={section === 'reading'}
            onClick={() => selectPart(5)}
          >
            <ToeicIcon name="book-open" />
            <span>Reading</span>
          </button>
        </nav>
      </header>

      <div className="tc-guided-parts" role="tablist" aria-label="TOEIC parts">
        {sectionParts.map((num) => {
          const meta = toeicPartByNumber(num) as ToeicPartMeta
          const active = num === partNum
          return (
            <button
              key={num}
              type="button"
              role="tab"
              aria-selected={active}
              className={`tc-guided-part-btn${active ? ' is-active' : ''}`}
              onClick={() => selectPart(num)}
            >
              <span>Part {num}</span>
              <small>{ja ? meta.jaName : meta.name}</small>
            </button>
          )
        })}
      </div>

      {partTip && (
        <div className="tc-guided-coach">
          <strong>Part {partNum} · {ja ? partMeta.jaName : partMeta.name}:</strong>{' '}
          {ja ? partTip.ja : partTip.en}
        </div>
      )}

      {current && (
        <section className="tc-guided-stage">
          <div className="tc-guided-stage-bar">
            <span className="tc-guided-pos">{posLabel}</span>

            <div className="line" style={{ flexWrap: 'wrap' }}>
              <ToeicAnnotationsBar
                showMarks={showMarks}
                onToggle={() => setShowMarks((v) => !v)}
                language={language}
              />
              <button
                type="button"
                className={`tc-guided-reveal${isRevealed ? ' is-open' : ''}`}
                aria-pressed={isRevealed}
                onClick={toggleReveal}
              >
                <ToeicIcon name="lamp-desk" />
                <span>
                  {isRevealed
                    ? (ja ? '解説を閉じる' : 'Hide coaching & answers')
                    : (ja ? '答えと解説を見る' : 'Check & show coaching')}
                </span>
              </button>
            </div>
          </div>

          {/* Part 1: Photo + Audio + 4 audio-only choices */}
          {partNum === 1 && (() => {
            const q = current as ToeicQuestion
            const qNum = q.number ?? safeIdx + 1
            return (
              <div className="tc-guided-p1">
                {q.photo?.src && (
                  <figure className="tc-guided-photo">
                    <img src={q.photo.src} alt={q.photo.alt || ''} />
                  </figure>
                )}
                <div className="tc-guided-p1-body">
                  {q.audioSrc && (
                    <ToeicWaveformPlayer
                      key={q.audioSrc}
                      src={q.audioSrc}
                      singlePlay={false}
                      language={language}
                    />
                  )}
                  <GuidedOptionList
                    qNum={qNum}
                    options={q.options}
                    correctKey={q.correctKey}
                    selected={answers[qNum]}
                    revealed={isRevealed}
                    showMarks={showMarks}
                    hideTextUntilRevealed
                    onChoose={chooseAnswer}
                    ja={ja}
                  />
                  {isRevealed && <GuidedL1Note item={q} ja={ja} showMarks={showMarks} />}
                </div>
              </div>
            )
          })()}

          {/* Part 2: Audio + 3 choices + revealed spoken prompt */}
          {partNum === 2 && (() => {
            const q = current as ToeicQuestion
            const qNum = q.number ?? safeIdx + 1
            return (
              <div className="tc-guided-stack">
                {q.audioSrc && (
                  <ToeicWaveformPlayer
                    key={q.audioSrc}
                    src={q.audioSrc}
                    singlePlay={false}
                    language={language}
                  />
                )}
                {isRevealed && q.promptText && (
                  <div className="tc-guided-script">
                    <p className="tc-guided-script-label">{ja ? '設問音声' : 'Spoken prompt'}</p>
                    <p className="tc-guided-prompt-quote">“{q.promptText}”</p>
                  </div>
                )}
                <GuidedOptionList
                  qNum={qNum}
                  options={q.options}
                  correctKey={q.correctKey}
                  selected={answers[qNum]}
                  revealed={isRevealed}
                  showMarks={showMarks}
                  hideTextUntilRevealed
                  onChoose={chooseAnswer}
                  ja={ja}
                />
                {isRevealed && <GuidedL1Note item={q} ja={ja} showMarks={showMarks} />}
              </div>
            )
          })()}

          {/* Part 3 & Part 4: Audio + optional graphic + 3 questions + transcript when revealed */}
          {(partNum === 3 || partNum === 4) && (() => {
            const set = current as ToeicMockSetPart34
            return (
              <div className="tc-guided-stack">
                {set.audioSrc && (
                  <ToeicWaveformPlayer
                    key={set.audioSrc}
                    src={set.audioSrc}
                    singlePlay={false}
                    language={language}
                  />
                )}
                {set.graphic && <ToeicGraphicCard graphic={set.graphic} />}
                {isRevealed && Array.isArray(set.turns) && (
                  <div className="tc-guided-script">
                    <p className="tc-guided-script-label">{ja ? 'スクリプト' : 'Transcript'}</p>
                    <div className="tc-guided-turns">
                      {set.turns.map((turn, idx) => (
                        <p key={idx}>
                          <strong>{turn.speaker || `Speaker ${idx + 1}`}:</strong> {turn.text}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
                <div className="tc-guided-qlist">
                  {(set.questions || []).map((q, qi) => {
                    const qNum = q.number ?? qi + 1
                    return (
                      <div key={qNum} className="tc-guided-qblock">
                        <p className="tc-guided-qstem">
                          <strong>Q{qNum}.</strong> {q.prompt}
                        </p>
                        <GuidedOptionList
                          qNum={qNum}
                          options={q.options}
                          correctKey={q.correctKey}
                          selected={answers[qNum]}
                          revealed={isRevealed}
                          showMarks={showMarks}
                          onChoose={chooseAnswer}
                          ja={ja}
                        />
                        {isRevealed && <GuidedL1Note item={q} ja={ja} showMarks={showMarks} />}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })()}

          {/* Part 5: Single sentence + 4 choices */}
          {partNum === 5 && (() => {
            const q = current as ToeicQuestion
            const qNum = q.number ?? safeIdx + 1
            return (
              <div className="tc-guided-stack">
                <p className="tc-guided-sentence">
                  <strong>Q{qNum}.</strong> {renderPart5Sentence(q.sentence)}
                </p>
                <GuidedOptionList
                  qNum={qNum}
                  options={q.options}
                  correctKey={q.correctKey}
                  selected={answers[qNum]}
                  revealed={isRevealed}
                  showMarks={showMarks}
                  onChoose={chooseAnswer}
                  ja={ja}
                />
                {isRevealed && <GuidedL1Note item={q} ja={ja} showMarks={showMarks} />}
              </div>
            )
          })()}

          {/* Part 6: Workplace doc + 4 blanks */}
          {partNum === 6 && (() => {
            const set = current as ToeicMockSetPart6
            return (
              <div className="tc-guided-split">
                <div className="tc-guided-docs">
                  <EtsReferenceLine range={set.range} docs={[set.doc]} />
                  <EtsDocument doc={set.doc} isPart6={true} blanks={set.blanks || []} showMarks={isRevealed && showMarks} />
                </div>
                <div className="tc-guided-qlist">
                  {(set.blanks || []).map((b, bi) => {
                    const qNum = b.number ?? bi + 1
                    const note = pickLocalizedTextAndMarks(
                      ja,
                      b.cohesionNote,
                      b.jaCohesionNote,
                      b.cohesionNoteMarks,
                      b.jaCohesionNoteMarks,
                    )
                    return (
                      <div key={qNum} className="tc-guided-qblock">
                        <p className="tc-guided-qstem">
                          <strong>Q{qNum}.</strong>{' '}
                          {b.isInsertion
                            ? (ja ? '文脈に最も合う一文を選んでください。' : 'Choose the sentence that best fits the blank.')
                            : (ja ? '空所に入る最適な語句を選んでください。' : 'Choose the best option for the blank.')}
                        </p>
                        {isRevealed && note.text && (
                          <p className="tc-guided-note">
                            <ToeicAnnotatedText text={note.text} marks={note.marks} active={showMarks} />
                          </p>
                        )}
                        <GuidedOptionList
                          qNum={qNum}
                          options={b.options}
                          correctKey={b.correctKey}
                          selected={answers[qNum]}
                          revealed={isRevealed}
                          showMarks={showMarks}
                          onChoose={chooseAnswer}
                          ja={ja}
                        />
                        {isRevealed && <GuidedL1Note item={b} ja={ja} showMarks={showMarks} />}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })()}

          {/* Part 7: Single / Double / Triple docs + questions */}
          {partNum === 7 && (() => {
            const set = current as ToeicMockSetPart7
            return (
              <div className="tc-guided-split">
                <div className="tc-guided-docs">
                  <EtsReferenceLine range={set.range} docs={set.docs || []} />
                  {(set.docs || []).map((doc, dIdx) => (
                    <EtsDocument
                      key={doc.id || dIdx}
                      doc={doc}
                      highlights={evidenceHighlights}
                      showMarks={isRevealed && showMarks}
                    />
                  ))}
                </div>
                <div className="tc-guided-qlist">
                  {(set.questions || []).map((q, qi) => {
                    const qNum = q.number ?? qi + 1
                    return (
                      <div key={qNum} className="tc-guided-qblock">
                        <p className="tc-guided-qstem">
                          <strong>Q{qNum}.</strong> {q.prompt}
                        </p>
                        <GuidedOptionList
                          qNum={qNum}
                          options={q.options}
                          correctKey={q.correctKey}
                          selected={answers[qNum]}
                          revealed={isRevealed}
                          showMarks={showMarks}
                          onChoose={chooseAnswer}
                          ja={ja}
                        />
                        {isRevealed && <GuidedL1Note item={q} ja={ja} showMarks={showMarks} />}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })()}

          <footer className="tc-guided-foot">
            <button
              type="button"
              className="action ghost"
              onClick={goPrev}
              disabled={partNum === 1 && safeIdx === 0}
            >
              <ToeicIcon name="chevron-left" />
              <span>{ja ? '前へ' : 'Previous'}</span>
            </button>

            {partNum === 7 && safeIdx === items.length - 1 ? (
              <a href={toeicHash('mocks', { form: 'mock-form-01' })} className="action">
                <span>{ja ? '模擬試験 1 を受ける' : 'Start Simulated test 1'}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            ) : (
              <button type="button" className="action" onClick={goNext}>
                <span>
                  {safeIdx < items.length - 1
                    ? (ja ? '次へ' : 'Next')
                    : (ja ? `Part ${partNum + 1} へ` : `Continue to Part ${partNum + 1}`)}
                </span>
                <ToeicIcon name="arrow-right" />
              </button>
            )}
          </footer>
        </section>
      )}
    </div>
  )
}
