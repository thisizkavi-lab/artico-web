import { useCallback, useEffect, useRef, useState } from 'react'
import Part1PhotoStudio from './components/Part1PhotoStudio'
import Part2ResponseLab from './components/Part2ResponseLab'
import ToeicAudioConsole from './components/ToeicAudioConsole'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import Part5SentenceParser from './components/Part5SentenceParser'
import Part6CohesionDesk from './components/Part6CohesionDesk'
import RealisticDocumentCard from './components/RealisticDocumentCard'
import { formatMmSs } from './toeicState'
import { toeicHash } from './toeicNavigation'
import { localizeToeicTag } from './tagLabels'

const KEY_TO_CHOICE = {
  a: 'A',
  A: 'A',
  '1': 'A',
  b: 'B',
  B: 'B',
  '2': 'B',
  c: 'C',
  C: 'C',
  '3': 'C',
  d: 'D',
  D: 'D',
  '4': 'D',
}

export default function ToeicPracticeRunner({
  task,
  previousRecord,
  onRecordResult,
  language = 'en',
}) {
  const ja = language === 'ja'
  const [practiceMode, setPracticeMode] = useState('untimed')
  const [attemptNonce, setAttemptNonce] = useState(0)
  const [started, setStarted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [answers, setAnswers] = useState({})
  const [activeDocIdx, setActiveDocIdx] = useState(0)
  const [focusedIndex, setFocusedIndex] = useState(0)
  const submittedRef = useRef(false)

  const items =
    task.kind === 'part1' || task.kind === 'part2' || task.kind === 'part5'
      ? task.items || []
      : task.kind === 'part6'
        ? task.blanks || []
        : task.questions || []

  useEffect(() => {
    if (!started || submitted) return undefined
    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [started, submitted])

  const finalizeAttempt = useCallback(() => {
    if (submittedRef.current) return
    submittedRef.current = true
    let correct = 0
    const missedTags = []
    for (const item of items) {
      const id = item.id ?? item.number
      if (answers[id] === item.correctKey) {
        correct += 1
      } else if (item.errorTag) {
        missedTags.push(item.errorTag)
      }
    }
    setSubmitted(true)
    onRecordResult?.({
      taskId: task.id,
      correct,
      total: items.length,
      seconds: elapsed,
      mode: practiceMode,
      missedTags,
    })
  }, [answers, elapsed, items, onRecordResult, practiceMode, task.id])

  useEffect(() => {
    if (practiceMode === 'timed' && started && !submitted && task.targetSeconds && elapsed >= task.targetSeconds) {
      finalizeAttempt()
    }
  }, [practiceMode, started, submitted, elapsed, task.targetSeconds, finalizeAttempt])

  const handleSelect = useCallback((id, key, indexHint = null) => {
    if (!started) setStarted(true)
    if (submitted) return
    if (typeof indexHint === 'number') setFocusedIndex(indexHint)
    setAnswers((prev) => ({ ...prev, [id]: key }))
  }, [started, submitted])

  // Keyboard A-D / 1-4 answer selection + ArrowUp / ArrowDown navigation across items
  useEffect(() => {
    if (submitted || !items.length) return undefined
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          (target.tagName === 'INPUT' && target.type !== 'button' && target.type !== 'radio'))
      ) {
        return
      }

      if (event.key === 'ArrowDown' || event.key === 'j') {
        if (items.length > 1) {
          event.preventDefault()
          setFocusedIndex((prev) => Math.min(items.length - 1, prev + 1))
        }
        return
      }
      if (event.key === 'ArrowUp' || event.key === 'k') {
        if (items.length > 1) {
          event.preventDefault()
          setFocusedIndex((prev) => Math.max(0, prev - 1))
        }
        return
      }

      const mappedChoice = KEY_TO_CHOICE[event.key]
      if (!mappedChoice) return
      const safeIdx = Math.min(focusedIndex, items.length - 1)
      const activeItem = items[safeIdx]
      if (!activeItem) return
      const validChoice = activeItem.options?.some((opt) => opt.key === mappedChoice)
      if (!validChoice) return

      event.preventDefault()
      const id = activeItem.id ?? activeItem.number
      handleSelect(id, mappedChoice, safeIdx)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [focusedIndex, handleSelect, items, submitted])

  const handleReset = (nextMode = practiceMode) => {
    submittedRef.current = false
    setPracticeMode(nextMode)
    setAttemptNonce((n) => n + 1)
    setStarted(false)
    setSubmitted(false)
    setElapsed(0)
    setAnswers({})
    setActiveDocIdx(0)
    setFocusedIndex(0)
  }

  const correctCount = submitted
    ? items.filter((item) => answers[item.id ?? item.number] === item.correctKey).length
    : 0
  const remaining = Math.max(0, (task.targetSeconds || 0) - elapsed)
  const showFeedback = submitted
  const missedPoints = submitted
    ? items.filter((item) => answers[item.id ?? item.number] !== item.correctKey && item.errorTag)
    : []

  return (
    <div>
      <header className="tc-page-head">
        <div className="tc-page-head-row">
          <div>
            <p className="tc-page-meta">
              Part {task.part} · {items.length} {ja ? '問' : 'questions'} ·{' '}
              {ja ? `目安 ${formatMmSs(task.targetSeconds)}` : `${formatMmSs(task.targetSeconds)} pace`}
              {previousRecord
                ? ` · ${ja ? `最高 ${previousRecord.bestCorrect}/${previousRecord.total}` : `Best ${previousRecord.bestCorrect}/${previousRecord.total}`}`
                : ''}
            </p>
            <h1>{ja ? task.jaTitle || task.title : task.title}</h1>
          </div>
          <a className="tc-back-link" href={toeicHash(task.section, { mode: 'practice' })}>
            <span aria-hidden="true">←</span>
            <span>
              {ja
                ? `${task.section === 'listening' ? 'リスニング' : 'リーディング'}演習一覧`
                : `All ${task.section === 'listening' ? 'Listening' : 'Reading'} practice sets`}
            </span>
          </a>
        </div>
        <p className="tc-page-lead">{ja ? task.jaSummary || task.summary : task.summary}</p>
      </header>

      {/* Untimed vs Timed Mode Control Strip */}
      <div className="tc-runner-bar">
        <div className="tc-segmented" role="group" aria-label={ja ? '演習モード選択' : 'Practice mode selector'}>
          <button
            type="button"
            className={practiceMode === 'untimed' ? 'is-active' : ''}
            aria-pressed={practiceMode === 'untimed'}
            onClick={() => handleReset('untimed')}
          >
            {ja ? '時間制限なし' : 'Untimed'}
          </button>
          <button
            type="button"
            className={practiceMode === 'timed' ? 'is-active' : ''}
            aria-pressed={practiceMode === 'timed'}
            onClick={() => handleReset('timed')}
          >
            {ja ? `本番タイマー (${formatMmSs(task.targetSeconds)})` : `Timed (${formatMmSs(task.targetSeconds)})`}
          </button>
        </div>

        <div className="tc-runner-status">
          <span className="tc-kbd-hint">
            {ja ? 'A-D / 1-4 キー対応' : 'Keys A-D or 1-4'}
          </span>
          <span className="tc-timer-readout">
            {practiceMode === 'timed'
              ? `${ja ? '残り' : 'Left'} ${formatMmSs(remaining)}`
              : `${ja ? '経過' : 'Time'} ${formatMmSs(elapsed)}`}
          </span>
          {!started && practiceMode === 'timed' && (
            <button type="button" className="tc-btn tc-btn-primary tc-btn-sm" onClick={() => setStarted(true)}>
              {ja ? '開始' : 'Start Timer'}
            </button>
          )}
        </div>
      </div>

      {/* Render Practice Items by Part */}
      {task.kind === 'part1' && (
        <div className="tc-stack">
          {task.items.map((item, idx) => (
            <Part1PhotoStudio
              key={`${item.id}-${attemptNonce}`}
              questionNumber={item.number}
              photo={item.photo}
              audioSrc={item.audioSrc}
              accents={item.accents}
              options={item.options}
              correctKey={item.correctKey}
              mode="practice"
              singlePlay={practiceMode === 'timed' && !submitted}
              selectedKey={answers[item.id] ?? null}
              onSelect={(choice) => handleSelect(item.id, choice, idx)}
              isFocused={!submitted && items.length > 1 && focusedIndex === idx}
              onFocusItem={() => setFocusedIndex(idx)}
              onPlayStart={() => !started && setStarted(true)}
              showFeedback={showFeedback}
              language={language}
            />
          ))}
        </div>
      )}

      {task.kind === 'part2' && (
        <div className="tc-stack">
          {task.items.map((item, idx) => (
            <Part2ResponseLab
              key={`${item.id}-${attemptNonce}`}
              questionNumber={item.number}
              audioSrc={item.audioSrc}
              accents={item.accents}
              promptText={item.promptText}
              promptCategory={item.promptCategory}
              jaPromptCategory={item.jaPromptCategory}
              indirectPattern={item.indirectPattern}
              jaIndirectPattern={item.jaIndirectPattern}
              options={item.options}
              correctKey={item.correctKey}
              mode="practice"
              singlePlay={practiceMode === 'timed' && !submitted}
              selectedKey={answers[item.id] ?? null}
              onSelect={(choice) => handleSelect(item.id, choice, idx)}
              isFocused={!submitted && items.length > 1 && focusedIndex === idx}
              onFocusItem={() => setFocusedIndex(idx)}
              onPlayStart={() => !started && setStarted(true)}
              showFeedback={showFeedback}
              language={language}
            />
          ))}
        </div>
      )}

      {task.kind === 'part34' && (
        <div className="tc-stack">
          <ToeicAudioConsole
            key={`${task.audioSrc}-${practiceMode}-${submitted}-${attemptNonce}`}
            src={task.audioSrc}
            title={ja ? `Part ${task.part} 演習音声` : `Part ${task.part} Audio`}
            accents={task.accents}
            turns={task.turns}
            singlePlay={practiceMode === 'timed' && !submitted}
            allowTranscript={submitted}
            defaultTranscriptOpen={submitted}
            language={language}
            onPlayStart={() => !started && setStarted(true)}
          />
          <div className={task.graphic ? 'tc-stimulus-split' : ''}>
            {task.graphic && <ToeicGraphicCard graphic={task.graphic} showBridge={submitted} language={language} />}
            <div className="tc-q-stack">
              {task.questions.map((q, idx) => (
                <div
                  key={q.number}
                  className={`tc-q-block${!submitted && items.length > 1 && focusedIndex === idx ? ' is-focused' : ''}`}
                  onClick={() => setFocusedIndex(idx)}
                >
                  <div className="tc-q-head">
                    <div className="tc-item-meta">
                      <strong>Q{q.number}</strong>
                    </div>
                  </div>
                  <p className="tc-q-prompt" lang="en">{q.prompt}</p>
                  <div className="tc-options" role="radiogroup" aria-label={`Question ${q.number}`}>
                    {q.options.map((opt) => {
                      const picked = answers[q.number] === opt.key
                      const isCorrect = submitted && opt.key === q.correctKey
                      const isWrong = submitted && picked && opt.key !== q.correctKey
                      const cls = `tc-option${picked && !submitted ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          role="radio"
                          aria-checked={picked}
                          className={cls}
                          onClick={() => handleSelect(q.number, opt.key, idx)}
                        >
                          <span className="tc-option-key">{opt.key}</span>
                          <span className="tc-option-body">
                            <span lang="en">{opt.text}</span>
                            {submitted && <span className="tc-option-explain">{ja ? opt.jaExplain || opt.explain : opt.explain}</span>}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {task.kind === 'part5' && (
        <div className="tc-stack">
          {task.items.map((item, idx) => (
            <Part5SentenceParser
              key={item.id}
              questionNumber={item.number}
              sentence={item.sentence}
              chunks={item.chunks}
              options={item.options}
              correctKey={item.correctKey}
              skillTag={item.skillTag}
              jaSkillTag={item.jaSkillTag}
              l1Trap={item.l1Trap}
              jaL1Trap={item.jaL1Trap}
              mode="practice"
              selectedKey={answers[item.id] ?? null}
              onSelect={(choice) => handleSelect(item.id, choice, idx)}
              isFocused={!submitted && items.length > 1 && focusedIndex === idx}
              onFocusItem={() => setFocusedIndex(idx)}
              showFeedback={showFeedback}
              language={language}
            />
          ))}
        </div>
      )}

      {task.kind === 'part6' && (
        <Part6CohesionDesk
          key={`${task.id}-${attemptNonce}`}
          doc={task.doc}
          blanks={task.blanks}
          answers={answers}
          activeBlankNumber={items[focusedIndex]?.number ?? task.blanks[0]?.number}
          onActiveBlankChange={(blankNum) => {
            const foundIdx = items.findIndex((b) => b.number === blankNum)
            if (foundIdx >= 0) setFocusedIndex(foundIdx)
          }}
          onSelect={(blankNum, choice) => {
            const foundIdx = items.findIndex((b) => b.number === blankNum)
            handleSelect(blankNum, choice, foundIdx >= 0 ? foundIdx : null)
          }}
          showFeedback={showFeedback}
          mode="practice"
          zeroMarkExam={practiceMode === 'timed' && !submitted}
          language={language}
        />
      )}

      {task.kind === 'part7' && (
        <div className="tc-stimulus-split">
          <div>
            {task.docs.length > 1 && (
              <div className="tc-doc-tabs" role="tablist" aria-label="Practice documents">
                {task.docs.map((doc, idx) => (
                  <button
                    key={doc.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDocIdx === idx}
                    className={`tc-part-tab${activeDocIdx === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveDocIdx(idx)}
                  >
                    {doc.tabLabel || `Doc ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
            <RealisticDocumentCard
              doc={task.docs[activeDocIdx] || task.docs[0]}
              evidenceHighlights={submitted ? task.questions.flatMap((q) => q.evidence || []) : []}
              allowHighlights={submitted}
              zeroMarkExam={practiceMode === 'timed' && !submitted}
            />
          </div>
          <div className="tc-q-stack">
            {task.questions.map((q, idx) => (
              <div
                key={q.number}
                className={`tc-q-block${!submitted && items.length > 1 && focusedIndex === idx ? ' is-focused' : ''}`}
                onClick={() => setFocusedIndex(idx)}
              >
                <div className="tc-q-head">
                  <div className="tc-item-meta">
                    <strong>Q{q.number}</strong>
                  </div>
                </div>
                <p className="tc-q-prompt" lang="en">{q.prompt}</p>
                <div className="tc-options" role="radiogroup" aria-label={`Question ${q.number}`}>
                  {q.options.map((opt) => {
                    const picked = answers[q.number] === opt.key
                    const isCorrect = submitted && opt.key === q.correctKey
                    const isWrong = submitted && picked && opt.key !== q.correctKey
                    const cls = `tc-option${picked && !submitted ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="radio"
                        aria-checked={picked}
                        className={cls}
                        onClick={() => handleSelect(q.number, opt.key, idx)}
                      >
                        <span className="tc-option-key">{opt.key}</span>
                        <span className="tc-option-body">
                          <span lang="en">{opt.text}</span>
                          {submitted && <span className="tc-option-explain">{ja ? opt.jaExplain || opt.explain : opt.explain}</span>}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submit & Post-Practice Summary */}
      <div className="tc-footer-bar">
        {!submitted ? (
          <>
            <span className="tc-section-hint">
              {ja
                ? `${Object.keys(answers).length} / ${items.length} 問選択済み`
                : `${Object.keys(answers).length} / ${items.length} answered`}
            </span>
            <button type="button" className="tc-btn tc-btn-primary" onClick={finalizeAttempt}>
              {ja ? '採点して解説を見る' : 'Check Answers'}
            </button>
          </>
        ) : (
          <div className="tc-full-width">
            <div className="tc-action-row-spread">
              <div className="tc-runner-status">
                <strong>
                  {ja ? `正解数: ${correctCount} / ${items.length}` : `Score: ${correctCount} / ${items.length}`}
                </strong>
                <span>· {ja ? `所要時間 ${formatMmSs(elapsed)}` : `Time ${formatMmSs(elapsed)}`}</span>
              </div>
              <div className="tc-action-row">
                <button type="button" className="tc-btn tc-btn-sm" onClick={() => handleReset(practiceMode)}>
                  {ja ? 'もう一度解く' : 'Try Again'}
                </button>
                {task.remedialLessonId && (
                  <a
                    className="tc-btn tc-btn-primary tc-btn-sm"
                    href={toeicHash(task.section, { mode: 'study', lesson: task.remedialLessonId })}
                  >
                    {ja ? '関連レッスンを見る →' : 'Related Lesson →'}
                  </a>
                )}
              </div>
            </div>

            {missedPoints.length > 0 && (
              <div className="tc-inline-note">
                <span className="tc-note-label">
                  {ja ? '復習ポイント' : 'Review Points'}
                </span>
                <p className="tc-note-copy">
                  {missedPoints
                    .map(
                      (item) =>
                        `Q${item.number ?? ''}: ${ja ? item.jaErrorTag || localizeToeicTag(item.errorTag, true) : item.errorTag}`,
                    )
                    .join(' · ')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
