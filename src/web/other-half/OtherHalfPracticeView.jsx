import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { isSupportLang, resolveText, UI_STRINGS } from '../social-fluency/lib/i18n'
import { stopSpeech } from '../social-fluency/lib/speech'
import { useLearnerStore } from '../social-fluency/lib/store'
import { PhrasePickerGrid } from '../social-fluency/components/practice/PhrasePickerGrid'
import { PracticeFocusSession } from '../social-fluency/components/practice/PracticeFocusSession'
import '../social-fluency/components/practice/practice-clean.css'
import { useLanguage } from '../Language'
import { OTHER_HALF_ROOT, chapterStudyHref } from './components'
import { otherHalfChapterByNumber } from './data/chaptersMeta'
import { OTHER_HALF_PRACTICE } from './data/otherHalfScenesAndPractice'

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

function OtherHalfSituationCheck({ questions, lang, ja, chapterNumber }) {
  const ui = UI_STRINGS[lang] || UI_STRINGS.en
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answersByIdx, setAnswersByIdx] = useState({})
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    setCurrentIndex(0)
    setAnswersByIdx({})
    setFinished(false)
  }, [chapterNumber, questions])

  if (!questions || questions.length === 0) return null

  const currentQuestion = questions[currentIndex] || questions[0]
  const selectedOption =
    answersByIdx[currentIndex] !== undefined ? answersByIdx[currentIndex] : null
  const isRevealed = selectedOption !== null
  const isCorrectChoice = isRevealed && selectedOption === currentQuestion.correctIndex

  const correctCount = Object.entries(answersByIdx).reduce((sum, [idxStr, chosen]) => {
    const q = questions[Number(idxStr)]
    return q && q.correctIndex === chosen ? sum + 1 : sum
  }, 0)

  const promptEn = resolveText(currentQuestion.prompt, 'en')
  const promptJa = resolveText(currentQuestion.prompt, 'ja')
  const showJaPrompt = Boolean(ja && promptJa && promptJa !== promptEn)

  const explanationEn = resolveText(currentQuestion.explanation, 'en')
  const explanationJa = resolveText(currentQuestion.explanation, 'ja')
  const showJaExplanation = Boolean(ja && explanationJa && explanationJa !== explanationEn)

  const handleSelectOption = (optionIndex) => {
    if (selectedOption !== null) return
    setAnswersByIdx((prev) => ({ ...prev, [currentIndex]: optionIndex }))
  }

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setAnswersByIdx({})
    setFinished(false)
  }

  return (
    <section
      id="ip-situations"
      className="oh-quiz-surface"
      role="region"
      aria-labelledby="oh-quiz-heading"
    >
      <header className="oh-quiz-head">
        <div>
          <span className="oh-sec-kicker">
            {ja ? '文脈とニュアンスの確認' : 'Pragmatics & context check'}
          </span>
          <h2 id="oh-quiz-heading">{ui.testYourselfHeading}</h2>
        </div>

        {!finished && (
          <div className="oh-quiz-meta">
            <div className="oh-quiz-dots" role="tablist" aria-label="Situation steps">
              {questions.map((q, idx) => {
                const ans = answersByIdx[idx]
                const isAnswered = ans !== undefined
                const isRight = isAnswered && ans === q.correctIndex
                const isCurrent = idx === currentIndex
                const canJump = isAnswered || idx <= Object.keys(answersByIdx).length
                return (
                  <button
                    key={q.id || idx}
                    type="button"
                    disabled={!canJump}
                    aria-label={`Situation ${idx + 1}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`oh-quiz-dot${isCurrent ? ' is-current' : ''}${
                      isAnswered ? (isRight ? ' is-right' : ' is-wrong') : ''
                    }`}
                    onClick={() => setCurrentIndex(idx)}
                  />
                )
              })}
            </div>
            <span className="oh-quiz-count">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
        )}
      </header>

      {finished ? (
        <div className="oh-quiz-finished">
          <div className="oh-quiz-finish-badge" aria-hidden="true">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </div>
          <strong className="oh-quiz-score">
            {correctCount} / {questions.length}
          </strong>
          <p className="oh-quiz-finish-note">
            {ja
              ? '場面ごとのニュアンスや解説をもう一度見直すこともできます。'
              : 'Revisit any scenario whenever you want to review the pragmatic cues.'}
          </p>
          <button
            type="button"
            className="ip-primary oh-quiz-next-btn"
            onClick={handleRestart}
          >
            {ui.resetQuiz}
          </button>
        </div>
      ) : (
        <>
          <div className="oh-quiz-prompt-block">
            <p className="oh-quiz-prompt" lang="en">
              {promptEn}
            </p>
            {showJaPrompt && (
              <p className="oh-quiz-prompt-ja" lang="ja">
                {promptJa}
              </p>
            )}
          </div>

          <div
            className="oh-quiz-options"
            role="group"
            aria-label={ui.testYourselfHeading}
          >
            {currentQuestion.options.map((opt, idx) => {
              const isAnswer = idx === currentQuestion.correctIndex
              const isChosenWrong = isRevealed && idx === selectedOption && !isAnswer
              const isDimmed = isRevealed && !isAnswer && !isChosenWrong

              let stateClass = ''
              if (isRevealed && isAnswer) stateClass = ' is-correct'
              else if (isChosenWrong) stateClass = ' is-incorrect'
              else if (isDimmed) stateClass = ' is-dimmed'

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  className={`oh-quiz-option${stateClass}`}
                  disabled={isRevealed}
                  onClick={() => handleSelectOption(idx)}
                >
                  <span className="oh-quiz-marker" aria-hidden="true">
                    {isRevealed && isAnswer
                      ? '✓'
                      : isChosenWrong
                        ? '×'
                        : OPTION_LETTERS[idx] || String(idx + 1)}
                  </span>
                  <span className="oh-quiz-option-text" lang="en">
                    {opt}
                  </span>
                </button>
              )
            })}
          </div>

          {isRevealed && (
            <div className="oh-quiz-feedback" role="status">
              <div className="oh-quiz-feedback-copy">
                <strong
                  className={`oh-quiz-verdict${
                    isCorrectChoice ? ' is-correct' : ' is-review'
                  }`}
                >
                  {isCorrectChoice
                    ? ja
                      ? '正解 · なぜこの読み方が自然なのか'
                      : 'Spot on · Why this reading fits'
                    : ja
                      ? `正解は ${OPTION_LETTERS[currentQuestion.correctIndex]} · 見分けるポイント`
                      : `Best reading: ${OPTION_LETTERS[currentQuestion.correctIndex]} · Why this fits`}
                </strong>
                {explanationEn && (
                  <p className="oh-quiz-exp" lang="en">
                    {explanationEn}
                  </p>
                )}
                {showJaExplanation && (
                  <p className="oh-quiz-exp-ja" lang="ja">
                    {explanationJa}
                  </p>
                )}
              </div>

              <button
                type="button"
                className="ip-primary oh-quiz-next-btn"
                onClick={handleNext}
              >
                <span>
                  {currentIndex + 1 < questions.length
                    ? ui.nextCard
                    : ja
                      ? '結果を見る'
                      : 'See summary'}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

const SELECTION_STORAGE_KEY = 'artico.other-half.practice-selected.v1'

function readStoredSelections() {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(SELECTION_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

function writeStoredSelections(nextMap) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(SELECTION_STORAGE_KEY, JSON.stringify(nextMap))
  } catch {
    /* ignore storage quota errors */
  }
}

export default function OtherHalfPracticeView({ chapter }) {
  const { activeLanguage, language } = useLanguage()
  const rawLang = activeLanguage || language || 'en'
  const lang = isSupportLang(rawLang) ? rawLang : 'en'
  const ja = language === 'ja' || rawLang === 'ja'

  const {
    phraseRatings,
    setPhraseRating,
    toggleSavedPhrase,
    isPhraseSaved,
  } = useLearnerStore()

  const chapterData = OTHER_HALF_PRACTICE[chapter.number] || {
    phrases: [],
    questions: [],
  }
  const phrases = chapterData.phrases
  const questions = chapterData.questions
  const syntheticLessonNumber = 1000 + chapter.number

  const phraseById = useMemo(() => {
    const map = new Map()
    for (const p of phrases) map.set(p.id, p)
    return map
  }, [phrases])

  const defaultStarterIds = useMemo(() => {
    const core = phrases.filter((p) => p.isCoreStarter).map((p) => p.id)
    return core.length > 0 ? core : phrases.slice(0, Math.min(8, phrases.length)).map((p) => p.id)
  }, [phrases])

  const [selectedMap, setSelectedMap] = useState(readStoredSelections)
  const [sessionActive, setSessionActive] = useState(false)
  const [sessionPhraseIds, setSessionPhraseIds] = useState([])
  const [sessionRunKey, setSessionRunKey] = useState(0)

  useEffect(() => {
    stopSpeech()
    setSessionActive(false)
    return () => stopSpeech()
  }, [chapter.number])

  const selectedIds = useMemo(() => {
    const stored = selectedMap[chapter.number]
    if (Array.isArray(stored)) {
      const valid = stored.filter((id) => phraseById.has(id))
      if (stored.length > 0 && valid.length === 0) return defaultStarterIds
      const validSet = new Set(valid)
      return phrases.filter((p) => validSet.has(p.id)).map((p) => p.id)
    }
    const starterSet = new Set(defaultStarterIds)
    return phrases.filter((p) => starterSet.has(p.id)).map((p) => p.id)
  }, [chapter.number, defaultStarterIds, phraseById, phrases, selectedMap])

  const updateChapterSelection = useCallback(
    (ids) => {
      setSelectedMap((prev) => {
        const next = { ...prev, [chapter.number]: ids }
        writeStoredSelections(next)
        return next
      })
    },
    [chapter.number],
  )

  const handleTogglePhrase = useCallback(
    (phraseId) => {
      const set = new Set(selectedIds)
      if (set.has(phraseId)) set.delete(phraseId)
      else set.add(phraseId)
      const ordered = phrases.filter((p) => set.has(p.id)).map((p) => p.id)
      updateChapterSelection(ordered)
    },
    [phrases, selectedIds, updateChapterSelection],
  )

  const handleSelectAll = useCallback(
    (phraseIds) => {
      const set = new Set(phraseIds)
      const ordered = phrases.filter((p) => set.has(p.id)).map((p) => p.id)
      updateChapterSelection(ordered)
    },
    [phrases, updateChapterSelection],
  )

  const handleSelectCoreStarters = useCallback(() => {
    updateChapterSelection(defaultStarterIds)
  }, [defaultStarterIds, updateChapterSelection])

  const handleClearSelection = useCallback(() => {
    updateChapterSelection([])
  }, [updateChapterSelection])

  const handleStartSession = useCallback(() => {
    if (selectedIds.length === 0) return
    stopSpeech()
    setSessionPhraseIds(selectedIds)
    setSessionRunKey((k) => k + 1)
    setSessionActive(true)
    if (typeof window !== 'undefined') {
      document.getElementById('ip-practice-start')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [selectedIds])

  const needsWorkIds = useMemo(
    () => phrases.filter((p) => phraseRatings[p.id] === 'needs-work').map((p) => p.id),
    [phraseRatings, phrases],
  )

  const handlePracticeNeedsWork = useCallback(() => {
    if (needsWorkIds.length === 0) return
    stopSpeech()
    updateChapterSelection(needsWorkIds)
    setSessionPhraseIds(needsWorkIds)
    setSessionRunKey((k) => k + 1)
    setSessionActive(true)
  }, [needsWorkIds, updateChapterSelection])

  const sessionItems = useMemo(
    () => sessionPhraseIds.map((id) => phraseById.get(id)).filter(Boolean),
    [phraseById, sessionPhraseIds],
  )

  const nextChapter = otherHalfChapterByNumber[chapter.number + 1] || null
  const nextLessonMeta = nextChapter
    ? { lessonNumber: nextChapter.number, title: nextChapter.title }
    : null

  return (
    <div id="ip-practice-start" className="ip-practice-content prac-clean-root">
      {sessionActive && sessionItems.length > 0 ? (
        <PracticeFocusSession
          key={`oh-${chapter.number}-${sessionRunKey}`}
          lessonNumber={syntheticLessonNumber}
          lang={lang}
          sessionItems={sessionItems}
          initialIndex={0}
          needsWorkCount={needsWorkIds.length}
          nextLesson={nextLessonMeta}
          nextLessonHref={nextChapter ? chapterStudyHref(nextChapter.number) : undefined}
          allLessonsHref={OTHER_HALF_ROOT}
          phraseRatings={phraseRatings}
          isPhraseSaved={isPhraseSaved}
          onRatePhrase={setPhraseRating}
          onToggleSave={toggleSavedPhrase}
          onExitToPicker={() => {
            stopSpeech()
            setSessionActive(false)
          }}
          onPracticeNeedsWork={handlePracticeNeedsWork}
        />
      ) : (
        <>
          <PhrasePickerGrid
            lessonNumber={syntheticLessonNumber}
            lang={lang}
            sections={[]}
            phrases={phrases}
            selectedIds={selectedIds}
            phraseRatings={phraseRatings}
            onTogglePhrase={handleTogglePhrase}
            onSelectAll={handleSelectAll}
            onSelectCoreStarters={handleSelectCoreStarters}
            onClearSelection={handleClearSelection}
            onStartSession={handleStartSession}
          />
          <OtherHalfSituationCheck
            questions={questions}
            lang={lang}
            ja={ja}
            chapterNumber={chapter.number}
          />
        </>
      )}
    </div>
  )
}
