import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { JOBS_INDUSTRIES } from './jobsNavigation.js'
import {
  MOCK_INTEGRITY_DISCLAIMER,
  MOCK_RUBRIC_CRITERIA,
  MOCK_TRACKS,
  QUESTION_FAMILY_LABELS,
  buildMockSessionQuestions,
} from './mockScenarios.js'

const RUBRIC_LEVELS = [
  { value: 1, label: '1 · Needs work', jaLabel: '1 · 要改善' },
  { value: 2, label: '2 · Developing', jaLabel: '2 · 練習中' },
  { value: 3, label: '3 · Solid', jaLabel: '3 · 安定' },
  { value: 4, label: '4 · Natural', jaLabel: '4 · 自然で明快' },
]

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function countWords(text) {
  const cleaned = String(text ?? '').trim()
  if (!cleaned) return 0
  return cleaned.split(/\s+/).filter(Boolean).length
}

function selectContextualFollowUp(question, initialAnswer) {
  const probes = Array.isArray(question?.followUps) ? question.followUps : []
  if (probes.length === 0) {
    return 'Could you walk me through one specific detail from that answer so I understand your part clearly?'
  }
  if (probes.length === 1) return probes[0]

  const lower = String(initialAnswer ?? '').toLowerCase()
  const weCount = (lower.match(/\b(we|our|us)\b/g) || []).length
  const iCount = (lower.match(/\b(i|my|myself)\b/g) || []).length
  const words = countWords(initialAnswer)

  if (words < 45 || weCount > iCount) {
    return probes[0]
  }
  return probes[1]
}

function pickAmericanVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices?.() || []
  if (!voices.length) return null
  const exactUs = voices.filter((voice) => /^en[-_]US$/i.test(voice.lang))
  const preferred = exactUs.find((voice) =>
    /samantha|alex|ava|allison|google us english|aria|jenny|guy/i.test(voice.name),
  )
  return preferred || exactUs[0] || voices.find((voice) => /^en/i.test(voice.lang)) || null
}

function formatSessionDate(iso, isJa) {
  if (!iso) return ''
  try {
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString(isJa ? 'ja-JP' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return ''
  }
}

export default function MockInterviewSimulator({ state, onSaveSession }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const pastSessions = Array.isArray(state?.mockSessions) ? state.mockSessions : []
  const savedStories = Array.isArray(state?.stories) ? state.stories : []

  // Setup state
  const [phase, setPhase] = useState('setup')
  const [trackId, setTrackId] = useState(MOCK_TRACKS[0].id)
  const [industryId, setIndustryId] = useState(() =>
    JOBS_INDUSTRIES.some((item) => item.id === state?.profile?.industry)
      ? state.profile.industry
      : 'corporate-admin',
  )
  const [targetRole, setTargetRole] = useState(state?.profile?.targetRole || '')
  const [targetEmployer, setTargetEmployer] = useState(state?.profile?.targetEmployer || '')
  const [autoReadAudio, setAutoReadAudio] = useState(false)

  // Active interview state
  const [sessionId, setSessionId] = useState('')
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [questionStep, setQuestionStep] = useState('initial')
  const [draftText, setDraftText] = useState('')
  const [pendingInitialAnswer, setPendingInitialAnswer] = useState('')
  const [activeFollowUpPrompt, setActiveFollowUpPrompt] = useState('')
  const [entries, setEntries] = useState([])
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [endedEarly, setEndedEarly] = useState(false)
  const [inputNotice, setInputNotice] = useState('')

  // Speech synthesis & dictation state
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [micStatus, setMicStatus] = useState('idle')

  // Debrief state
  const [ratings, setRatings] = useState(() => ({}))
  const [takeaway, setTakeaway] = useState('')
  const [showStoryDrawer, setShowStoryDrawer] = useState(false)
  const [hasSavedDebrief, setHasSavedDebrief] = useState(false)
  const [expandedHistoryId, setExpandedHistoryId] = useState(null)

  const isMountedRef = useRef(true)
  const recognitionRef = useRef(null)
  const sessionStartMsRef = useRef(0)
  const questionStartMsRef = useRef(0)

  const speechSynthesisSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'

  const speechRecognitionSupported =
    typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)

  const activeTrack = useMemo(
    () => MOCK_TRACKS.find((item) => item.id === trackId) || MOCK_TRACKS[0],
    [trackId],
  )

  const activeIndustry = useMemo(
    () => JOBS_INDUSTRIES.find((item) => item.id === industryId) || JOBS_INDUSTRIES[0],
    [industryId],
  )

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    if (isMountedRef.current) {
      setIsSpeaking(false)
    }
  }, [])

  const stopDictation = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null
        recognitionRef.current.onerror = null
        recognitionRef.current.onend = null
        recognitionRef.current.stop()
      } catch {
        // ignore stop errors from ended sessions
      }
      recognitionRef.current = null
    }
    if (isMountedRef.current) {
      setMicStatus((prev) => (prev === 'listening' ? 'idle' : prev))
    }
  }, [])

  const speakPrompt = useCallback(
    (text) => {
      if (!speechSynthesisSupported || !text) return false
      try {
        window.speechSynthesis.cancel()
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'en-US'
        utterance.rate = 0.94
        const voice = pickAmericanVoice()
        if (voice) utterance.voice = voice
        utterance.onstart = () => {
          if (isMountedRef.current) setIsSpeaking(true)
        }
        utterance.onend = () => {
          if (isMountedRef.current) setIsSpeaking(false)
        }
        utterance.onerror = () => {
          if (isMountedRef.current) setIsSpeaking(false)
        }
        window.speechSynthesis.speak(utterance)
        return true
      } catch {
        if (isMountedRef.current) setIsSpeaking(false)
        return false
      }
    },
    [speechSynthesisSupported],
  )

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onresult = null
          recognitionRef.current.onerror = null
          recognitionRef.current.onend = null
          recognitionRef.current.stop()
        } catch {
          // ignore
        }
        recognitionRef.current = null
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  useEffect(() => {
    if (phase !== 'active') return undefined
    const intervalId = window.setInterval(() => {
      if (!sessionStartMsRef.current) return
      setElapsedSeconds(Math.floor((Date.now() - sessionStartMsRef.current) / 1000))
    }, 1000)
    return () => window.clearInterval(intervalId)
  }, [phase])

  const currentQuestion = questions[currentIndex] || null
  const activeSpokenText =
    questionStep === 'followup' ? activeFollowUpPrompt : currentQuestion?.prompt || ''

  useEffect(() => {
    if (phase !== 'active' || !autoReadAudio || !activeSpokenText) return undefined
    speakPrompt(activeSpokenText)
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [phase, autoReadAudio, activeSpokenText, speakPrompt])

  const handleToggleDictation = () => {
    if (micStatus === 'listening' && recognitionRef.current) {
      stopDictation()
      return
    }
    if (!speechRecognitionSupported) {
      setMicStatus('unavailable')
      return
    }
    stopSpeech()
    try {
      const RecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition
      const rec = new RecognitionCtor()
      rec.lang = 'en-US'
      rec.continuous = true
      rec.interimResults = false

      rec.onresult = (event) => {
        if (!isMountedRef.current) return
        const chunks = []
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i]
          if (result && result.isFinal && result[0]?.transcript) {
            chunks.push(result[0].transcript.trim())
          }
        }
        const transcript = chunks.filter(Boolean).join(' ')
        if (transcript) {
          setDraftText((prev) => {
            const next = prev.trim() ? `${prev.trimEnd()} ${transcript}` : transcript
            return next.slice(0, 4500)
          })
          setInputNotice('')
        }
      }

      rec.onerror = () => {
        recognitionRef.current = null
        if (isMountedRef.current) setMicStatus('error')
      }

      rec.onend = () => {
        recognitionRef.current = null
        if (isMountedRef.current) {
          setMicStatus((prev) => (prev === 'listening' ? 'idle' : prev))
        }
      }

      recognitionRef.current = rec
      setMicStatus('listening')
      rec.start()
    } catch {
      recognitionRef.current = null
      setMicStatus('error')
    }
  }

  const handleStartSimulation = () => {
    stopSpeech()
    stopDictation()
    const generated = buildMockSessionQuestions({
      trackId,
      industryId,
      targetRole,
      targetEmployer,
    })
    const now = Date.now()
    sessionStartMsRef.current = now
    questionStartMsRef.current = now
    setSessionId(`mock-${now}-${Math.random().toString(36).slice(2, 6)}`)
    setQuestions(generated)
    setCurrentIndex(0)
    setQuestionStep('initial')
    setDraftText('')
    setPendingInitialAnswer('')
    setActiveFollowUpPrompt('')
    setEntries([])
    setElapsedSeconds(0)
    setEndedEarly(false)
    setInputNotice('')
    setRatings({})
    setTakeaway('')
    setShowStoryDrawer(false)
    setHasSavedDebrief(false)
    setMicStatus('idle')
    setPhase('active')
  }

  const handleSubmitInitialResponse = () => {
    const cleaned = draftText.trim()
    if (!cleaned) {
      setInputNotice(
        isJa
          ? '回答を入力または音声入力してください (またはスキップを選べます)。'
          : 'Write or dictate a response before submitting, or skip this question.',
      )
      return
    }
    stopDictation()
    stopSpeech()
    const chosenFollowUp = selectContextualFollowUp(currentQuestion, cleaned)
    setPendingInitialAnswer(cleaned)
    setActiveFollowUpPrompt(chosenFollowUp)
    setDraftText('')
    setInputNotice('')
    setQuestionStep('followup')
  }

  const commitQuestionAndAdvance = ({ initialText, followUpPromptText, followUpText }) => {
    stopDictation()
    stopSpeech()
    const now = Date.now()
    const questionElapsed = Math.max(1, Math.floor((now - questionStartMsRef.current) / 1000))
    const combinedWords = countWords(initialText) + countWords(followUpText)
    const entry = {
      question: currentQuestion,
      initialAnswer: initialText,
      followUpPrompt: followUpPromptText,
      followUpAnswer: followUpText,
      elapsedSeconds: questionElapsed,
      initialWordCount: countWords(initialText),
      followUpWordCount: countWords(followUpText),
      wordCount: combinedWords,
      followUpAnswered: Boolean(followUpText.trim()),
    }

    const nextEntries = [...entries, entry]
    setEntries(nextEntries)
    setDraftText('')
    setPendingInitialAnswer('')
    setActiveFollowUpPrompt('')
    setInputNotice('')

    if (currentIndex + 1 < questions.length) {
      questionStartMsRef.current = now
      setCurrentIndex(currentIndex + 1)
      setQuestionStep('initial')
    } else {
      setElapsedSeconds(Math.max(1, Math.floor((now - sessionStartMsRef.current) / 1000)))
      setEndedEarly(false)
      setPhase('debrief')
    }
  }

  const handleSubmitFollowUp = () => {
    commitQuestionAndAdvance({
      initialText: pendingInitialAnswer,
      followUpPromptText: activeFollowUpPrompt,
      followUpText: draftText.trim(),
    })
  }

  const handleSkipQuestion = () => {
    stopDictation()
    stopSpeech()
    const now = Date.now()
    setDraftText('')
    setPendingInitialAnswer('')
    setActiveFollowUpPrompt('')
    setInputNotice('')
    if (currentIndex + 1 < questions.length) {
      questionStartMsRef.current = now
      setCurrentIndex(currentIndex + 1)
      setQuestionStep('initial')
    } else {
      setElapsedSeconds(Math.max(1, Math.floor((now - sessionStartMsRef.current) / 1000)))
      setPhase('debrief')
    }
  }

  const handleEndEarly = () => {
    stopDictation()
    stopSpeech()
    const now = Date.now()
    const totalElapsed = sessionStartMsRef.current
      ? Math.max(1, Math.floor((now - sessionStartMsRef.current) / 1000))
      : elapsedSeconds

    let finalEntries = entries
    if (currentQuestion) {
      if (questionStep === 'followup' && pendingInitialAnswer.trim()) {
        const followText = draftText.trim()
        finalEntries = [
          ...entries,
          {
            question: currentQuestion,
            initialAnswer: pendingInitialAnswer,
            followUpPrompt: activeFollowUpPrompt,
            followUpAnswer: followText,
            elapsedSeconds: Math.max(1, Math.floor((now - questionStartMsRef.current) / 1000)),
            initialWordCount: countWords(pendingInitialAnswer),
            followUpWordCount: countWords(followText),
            wordCount: countWords(pendingInitialAnswer) + countWords(followText),
            followUpAnswered: Boolean(followText),
          },
        ]
      } else if (questionStep === 'initial' && draftText.trim()) {
        const initText = draftText.trim()
        finalEntries = [
          ...entries,
          {
            question: currentQuestion,
            initialAnswer: initText,
            followUpPrompt: '',
            followUpAnswer: '',
            elapsedSeconds: Math.max(1, Math.floor((now - questionStartMsRef.current) / 1000)),
            initialWordCount: countWords(initText),
            followUpWordCount: 0,
            wordCount: countWords(initText),
            followUpAnswered: false,
          },
        ]
      }
    }

    setEntries(finalEntries)
    setElapsedSeconds(totalElapsed)
    setEndedEarly(true)
    setPhase('debrief')
  }

  const handleSelectRating = (criterionId, value) => {
    setRatings((prev) => ({ ...prev, [criterionId]: value }))
  }

  const handleSaveDebrief = () => {
    if (hasSavedDebrief) return
    const record = {
      id: sessionId || `mock-${Date.now()}`,
      createdAt: new Date().toISOString(),
      trackId: activeTrack.id,
      trackTitle: activeTrack.title,
      trackJaTitle: activeTrack.jaTitle,
      industryId: activeIndustry.id,
      targetRole: targetRole.trim(),
      targetEmployer: targetEmployer.trim(),
      totalSeconds: elapsedSeconds,
      answeredCount: entries.length,
      totalQuestions: questions.length,
      endedEarly,
      entries: entries.map((item) => ({
        questionId: item.question.id,
        family: item.question.family,
        prompt: item.question.prompt,
        initialAnswer: item.initialAnswer,
        followUpPrompt: item.followUpPrompt,
        followUpAnswer: item.followUpAnswer,
        elapsedSeconds: item.elapsedSeconds,
        wordCount: item.wordCount,
        followUpAnswered: item.followUpAnswered,
      })),
      ratings: { ...ratings },
      takeaway: takeaway.trim().slice(0, 1200),
    }
    if (typeof onSaveSession === 'function') {
      onSaveSession(record)
    }
    setHasSavedDebrief(true)
  }

  const handleResetToSetup = () => {
    stopSpeech()
    stopDictation()
    setPhase('setup')
  }

  // ============================================================================
  // PHASE 1: STREAMLINED PRE-FLIGHT SETUP
  // ============================================================================
  if (phase === 'setup') {
    return (
      <div className="jc2-stack">
        <section className="jc2-panel jc2-stack-md" aria-labelledby="jc2-mock-setup-heading">
          <div className="jc2-panel-head">
            <h2 id="jc2-mock-setup-heading" className="jc2-section-h">
              {isJa ? '模擬面接シミュレーター (Mock Interview)' : 'Mock Interview Simulator'}
            </h2>
            <p className="jc2-copy">
              {isJa
                ? '開始するとSTAR枠やストーリーメモは非表示になり、本番同様に自分の言葉で答えてから終了後に振り返ります。'
                : 'Frameworks and notes stay hidden during the session so you practice unscripted responses and live follow-up probes.'}
            </p>
          </div>

          <div className="jc2-stack-xs">
            <span className="jc2-toolbar-label">
              {isJa ? '1. 面接トラックを選択' : '1. Select Interview Track'}
            </span>
            <div className="jc2-track-grid">
              {MOCK_TRACKS.map((track) => {
                const selected = track.id === trackId
                return (
                  <button
                    key={track.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setTrackId(track.id)}
                    className={`jc2-track-option ${selected ? 'is-selected' : ''}`}
                  >
                    <div className="jc2-row-between">
                      <strong className="jc2-sub-h">
                        {isJa ? track.jaTitle : track.title}
                      </strong>
                      <span className="jc2-meta">
                        {isJa
                          ? `${track.questionCount}問 · ${track.jaDurationLabel}`
                          : `${track.questionCount} Qs · ${track.durationLabel}`}
                      </span>
                    </div>
                    <p className="jc2-copy">
                      {isJa ? track.jaSummary : track.summary}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="jc2-grid-3">
            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-mock-industry">
                {isJa ? '2. 業界・現場設定' : '2. Industry Sector'}
              </label>
              <select
                id="jc2-mock-industry"
                className="jc2-select"
                value={industryId}
                onChange={(e) => setIndustryId(e.target.value)}
              >
                {JOBS_INDUSTRIES.map((industry) => (
                  <option key={industry.id} value={industry.id}>
                    {isJa ? industry.jaLabel : industry.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-mock-role">
                {isJa ? '3. 志望職種 (任意)' : '3. Target Role (optional)'}
              </label>
              <input
                id="jc2-mock-role"
                type="text"
                className="jc2-input"
                maxLength={90}
                value={targetRole}
                placeholder={isJa ? '例: Shift Lead, Staff Accountant' : 'e.g., Shift Lead, Staff Accountant, RN'}
                onChange={(e) => setTargetRole(e.target.value)}
              />
            </div>

            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-mock-employer">
                {isJa ? '4. 応募先名 (任意)' : '4. Target Employer (optional)'}
              </label>
              <input
                id="jc2-mock-employer"
                type="text"
                className="jc2-input"
                maxLength={90}
                value={targetEmployer}
                placeholder={isJa ? '例: Harbor Market, Northwind' : 'e.g., Harbor Market, Northwind'}
                onChange={(e) => setTargetEmployer(e.target.value)}
              />
            </div>
          </div>

          <div className="jc2-panel-foot jc2-row-between">
            <label className={`jc2-checkbox-label ${speechSynthesisSupported ? '' : 'is-disabled'}`}>
              <input
                type="checkbox"
                checked={autoReadAudio}
                disabled={!speechSynthesisSupported}
                onChange={(e) => setAutoReadAudio(e.target.checked)}
              />
              <span>
                {isJa
                  ? '面接官の質問をアメリカ英語音声で自動読み上げ (en-US)'
                  : 'Auto-read interviewer prompts aloud (en-US)'}
              </span>
            </label>

            <button
              type="button"
              className="jc2-btn jc2-btn-primary"
              onClick={handleStartSimulation}
            >
              {isJa ? '模擬面接を開始 →' : 'Start Mock Interview →'}
            </button>
          </div>
        </section>

        {/* Past Mock Sessions */}
        <section className="jc2-panel" aria-labelledby="jc2-mock-history-heading">
          <div className="jc2-row-between">
            <h3 id="jc2-mock-history-heading" className="jc2-sub-h">
              {isJa ? '過去の模擬面接ログ' : 'Past Mock Sessions'}
            </h3>
            <span className="jc2-meta">
              {pastSessions.length} {isJa ? '件' : pastSessions.length === 1 ? 'session' : 'sessions'}
            </span>
          </div>

          {pastSessions.length === 0 ? (
            <p className="jc2-muted-note">
              {isJa
                ? '保存されたセッションはまだありません。終了後に振り返りを保存するとここに残ります。'
                : 'No saved debriefs yet. Complete a session and save your debrief to review past rounds.'}
            </p>
          ) : (
            <div className="jc2-entry-list">
              {pastSessions.map((session) => {
                const isExpanded = expandedHistoryId === session.id
                const indMeta = JOBS_INDUSTRIES.find((item) => item.id === session.industryId)
                const ratedEntries = Object.entries(session.ratings || {}).filter(([, val]) => Number(val) >= 1)
                return (
                  <div key={session.id} className="jc2-entry-item jc2-stack-sm">
                    <div className="jc2-row-between">
                      <div className="jc2-stack-xs">
                        <strong className="jc2-sub-h">
                          {isJa ? session.trackJaTitle || session.trackTitle : session.trackTitle}
                        </strong>
                        <span className="jc2-meta">
                          {[
                            session.createdAt && formatSessionDate(session.createdAt, isJa),
                            indMeta && (isJa ? indMeta.jaLabel : indMeta.label),
                            isJa
                              ? `${session.answeredCount}/${session.totalQuestions}問回答`
                              : `${session.answeredCount}/${session.totalQuestions} answered`,
                            formatClock(session.totalSeconds),
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="jc2-btn jc2-btn-sm"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedHistoryId(isExpanded ? null : session.id)}
                      >
                        {isExpanded
                          ? isJa ? '閉じる' : 'Hide'
                          : isJa ? '振り返りを見る' : 'View Debrief'}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="jc2-stack-sm">
                        {session.takeaway && (
                          <div className="jc2-inline-drawer">
                            <strong className="jc2-kicker">
                              {isJa ? '振り返りメモ' : 'Saved Takeaway'}
                            </strong>
                            <p className="jc2-copy-ink jc2-prewrap">{session.takeaway}</p>
                          </div>
                        )}

                        {ratedEntries.length > 0 && (
                          <div className="jc2-cluster-sm">
                            {MOCK_RUBRIC_CRITERIA.map((criterion) => {
                              const val = session.ratings?.[criterion.id]
                              if (!val) return null
                              return (
                                <span key={criterion.id} className="jc2-tag">
                                  {isJa ? criterion.jaTitle : criterion.title}: {val}/4
                                </span>
                              )
                            })}
                          </div>
                        )}

                        {Array.isArray(session.entries) && session.entries.length > 0 && (
                          <div className="jc2-entry-list">
                            {session.entries.map((entry, idx) => (
                              <div key={entry.questionId || idx} className="jc2-transcript-row">
                                <strong lang="en">Q{idx + 1}: {entry.prompt}</strong>
                                <div className="jc2-qa-turn">
                                  <span className="jc2-kicker">{isJa ? '回答' : 'Response'}</span>
                                  <p className="jc2-copy-ink jc2-prewrap">{entry.initialAnswer || '(none)'}</p>
                                </div>
                                {entry.followUpPrompt && (
                                  <div className="jc2-qa-turn jc2-qa-turn-probe">
                                    <span className="jc2-kicker">{isJa ? '追質問' : 'Follow-up'}</span>
                                    <p className="jc2-copy" lang="en">{entry.followUpPrompt}</p>
                                    <p className="jc2-copy-ink jc2-prewrap">
                                      {entry.followUpAnswer || (isJa ? '(未回答)' : '(skipped)')}
                                    </p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    )
  }

  // ============================================================================
  // PHASE 2: CALM, 100% UNASSISTED ACTIVE INTERVIEW
  // ============================================================================
  if (phase === 'active' && currentQuestion) {
    const isFinalQuestion = currentIndex + 1 >= questions.length
    return (
      <section className="jc2-mock-stage" aria-label={isJa ? '進行中の模擬面接' : 'Active Mock Interview'}>
        <div className="jc2-mock-bar">
          <div className="jc2-cluster">
            <strong>{isJa ? activeTrack.jaTitle : activeTrack.title}</strong>
            <span className="jc2-mock-pill">
              {isJa
                ? `質問 ${currentIndex + 1} / ${questions.length}`
                : `Question ${currentIndex + 1} of ${questions.length}`}
            </span>
            {questionStep === 'followup' && (
              <span className="jc2-mock-pill jc2-mock-pill-probe">
                {isJa ? '深掘り追質問' : 'Follow-Up'}
              </span>
            )}
          </div>

          <div className="jc2-cluster">
            <span className="jc2-clock" aria-label={isJa ? '経過時間' : 'Elapsed time'}>
              {formatClock(elapsedSeconds)}
            </span>
            <button
              type="button"
              className="jc2-btn jc2-btn-sm jc2-mock-end-btn"
              onClick={handleEndEarly}
            >
              {isJa ? '終了して振り返る' : 'End & Debrief'}
            </button>
          </div>
        </div>

        <div className="jc2-mock-body">
          <div className="jc2-mock-prompt-box">
            <div className="jc2-row-between">
              <span className="jc2-tag jc2-tag-brand">
                {questionStep === 'followup'
                  ? isJa ? '面接官 · 追質問' : 'Interviewer · Follow-Up'
                  : isJa ? '面接官' : 'Interviewer'}
              </span>
              <div className="jc2-cluster-sm">
                <button
                  type="button"
                  className="jc2-btn jc2-btn-sm"
                  disabled={!speechSynthesisSupported}
                  onClick={() => speakPrompt(activeSpokenText)}
                >
                  {isJa ? '音声を聞く' : 'Hear Interviewer'}
                </button>
                {isSpeaking && (
                  <button type="button" className="jc2-btn jc2-btn-sm" onClick={stopSpeech}>
                    {isJa ? '停止' : 'Stop Audio'}
                  </button>
                )}
              </div>
            </div>

            {questionStep === 'followup' && pendingInitialAnswer && (
              <div className="jc2-quote-strip">
                <span className="jc2-kicker">
                  {isJa ? '直前の回答' : 'Your initial response'}
                </span>
                <span className="jc2-prewrap">{pendingInitialAnswer}</span>
              </div>
            )}

            <p lang="en" className="jc2-mock-prompt-text">
              {activeSpokenText}
            </p>
          </div>

          <div className="jc2-field jc2-field-tight">
            <div className="jc2-row-between">
              <label htmlFor="jc2-mock-response">
                {questionStep === 'followup'
                  ? isJa ? '追質問への回答' : 'Your Follow-Up Response'
                  : isJa ? 'あなたの回答' : 'Your Response'}
              </label>
              <button
                type="button"
                className={`jc2-btn jc2-btn-sm${micStatus === 'listening' ? ' is-selected' : ''}`}
                onClick={handleToggleDictation}
                disabled={!speechRecognitionSupported}
              >
                {micStatus === 'listening'
                  ? isJa ? '音声入力を停止 (聞き取り中...)' : 'Stop Dictation (Listening...)'
                  : isJa ? '音声入力 (en-US)' : 'Dictate in English'}
              </button>
            </div>

            <textarea
              id="jc2-mock-response"
              className="jc2-textarea"
              rows={7}
              maxLength={4500}
              value={draftText}
              placeholder={
                questionStep === 'followup'
                  ? 'Answer the follow-up directly in your own words...'
                  : 'Speak out loud using dictation or type your spoken answer naturally here...'
              }
              onChange={(e) => {
                setDraftText(e.target.value)
                if (inputNotice) setInputNotice('')
              }}
            />

            <span className="jc2-field-hint">
              {micStatus === 'unavailable' || !speechRecognitionSupported
                ? isJa
                  ? 'このブラウザでは音声入力は利用できません。文字入力はいつでも使えます。'
                  : 'Browser speech dictation is unavailable here. Typing is always available.'
                : micStatus === 'error'
                  ? isJa
                    ? '音声入力を開始できませんでした。マイク権限を確認するか文字入力を続けてください。'
                    : 'Could not start speech dictation. Check microphone permissions or continue typing.'
                  : isJa
                    ? '文字入力はこの端末内のみで処理されます。'
                    : 'Typed responses stay local on this device.'}
            </span>
          </div>

          {inputNotice && (
            <p role="status" className="jc2-note-bar">
              {inputNotice}
            </p>
          )}

          <div className="jc2-row-between">
            {questionStep === 'initial' ? (
              <>
                <button type="button" className="jc2-btn" onClick={handleSkipQuestion}>
                  {isFinalQuestion
                    ? isJa ? 'スキップして振り返りへ' : 'Skip & Open Debrief'
                    : isJa ? 'スキップ' : 'Skip Question'}
                </button>
                <button
                  type="button"
                  className="jc2-btn jc2-btn-primary"
                  onClick={handleSubmitInitialResponse}
                >
                  {isJa ? '回答を提出 →' : 'Submit Response →'}
                </button>
              </>
            ) : (
              <>
                <span className="jc2-meta">
                  {isJa
                    ? '追質問への返答を入力して次へ進んでください。'
                    : 'Respond directly to the follow-up, then continue.'}
                </span>
                <button
                  type="button"
                  className="jc2-btn jc2-btn-primary"
                  onClick={handleSubmitFollowUp}
                >
                  {isFinalQuestion
                    ? isJa ? '完了して振り返りを開く →' : 'Finish & Open Debrief →'
                    : isJa ? '次の質問へ →' : 'Next Question →'}
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    )
  }

  // ============================================================================
  // PHASE 3: FLATTENED DEBRIEF & HORIZONTAL 1-4 RUBRIC
  // ============================================================================
  const followUpsCompletedCount = entries.filter((entry) => entry.followUpAnswered).length

  return (
    <div className="jc2-stack">
      {/* Transcript & Story Bank Comparison */}
      <section className="jc2-panel jc2-stack-md" aria-labelledby="jc2-debrief-heading">
        <div className="jc2-panel-head jc2-row-between-start">
          <div className="jc2-stack-xs">
            <span className="jc2-eyebrow">
              {isJa ? '面接終了 · 振り返り準備完了' : 'Session Complete · Debrief Ready'}
            </span>
            <h2 id="jc2-debrief-heading" className="jc2-section-h">
              {isJa ? activeTrack.jaTitle : activeTrack.title}
            </h2>
            <p className="jc2-meta">
              {[
                isJa ? activeIndustry.jaLabel : activeIndustry.label,
                targetRole.trim(),
                targetEmployer.trim(),
                isJa
                  ? `${entries.length}/${questions.length}問回答${endedEarly ? ' (途中終了)' : ''}`
                  : `${entries.length}/${questions.length} answered${endedEarly ? ' (ended early)' : ''}`,
                formatClock(elapsedSeconds),
                isJa
                  ? `追質問 ${followUpsCompletedCount}/${entries.length}`
                  : `${followUpsCompletedCount}/${entries.length} follow-ups`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>

          <button
            type="button"
            className={`jc2-btn jc2-btn-sm ${showStoryDrawer ? 'is-selected' : ''}`}
            aria-expanded={showStoryDrawer}
            onClick={() => setShowStoryDrawer((prev) => !prev)}
          >
            {showStoryDrawer
              ? isJa ? 'ストーリーバンクを閉じる' : 'Hide Story Bank'
              : isJa ? `ストーリーバンクと照合 (${savedStories.length})` : `Compare Story Bank (${savedStories.length})`}
          </button>
        </div>

        {showStoryDrawer && (
          <div className="jc2-inline-drawer jc2-stack-xs">
            <strong className="jc2-sub-h">
              {isJa ? '保存済みストーリーバンク' : 'Saved Story Bank'}
            </strong>
            {savedStories.length === 0 ? (
              <p className="jc2-copy">
                {isJa
                  ? 'まだストーリーが保存されていません。思い出しにくかった話題をストーリーバンクに残しておきましょう。'
                  : 'No stories saved yet. Add moments that were hard to recall to your Story Bank.'}
              </p>
            ) : (
              <div className="jc2-hairline-list">
                {savedStories.map((story) => (
                  <div key={story.id} className="jc2-hairline-row">
                    <div className="jc2-stack-xs">
                      <div className="jc2-cluster-sm">
                        <strong className="jc2-sub-h">{story.title || '(Untitled Story)'}</strong>
                        {Array.isArray(story.families) &&
                          story.families.map((code) => (
                            <span key={code} className="jc2-tag jc2-tag-brand">
                              {code}
                            </span>
                          ))}
                      </div>
                      <p className="jc2-copy">{story.action || story.situation || '(No details yet)'}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {entries.length === 0 ? (
          <p className="jc2-muted-note">
            {isJa
              ? '回答が提出される前に終了しました。下のボタンから再開できます。'
              : 'No responses were submitted before ending. Start a new session below.'}
          </p>
        ) : (
          <div className="jc2-entry-list">
            {entries.map((entry, idx) => {
              const famMeta = QUESTION_FAMILY_LABELS[entry.question.family]
              return (
                <article key={entry.question.id} className="jc2-transcript-row">
                  <div className="jc2-row-between">
                    <div className="jc2-cluster-sm">
                      <span className="jc2-lesson-num">Q{idx + 1}</span>
                      {famMeta && (
                        <span className="jc2-tag jc2-tag-brand">
                          {famMeta.code} · {isJa ? famMeta.jaLabel : famMeta.label}
                        </span>
                      )}
                    </div>
                    <span className="jc2-meta">
                      {[
                        isJa ? `${entry.wordCount}語` : `${entry.wordCount} words`,
                        formatClock(entry.elapsedSeconds),
                        entry.followUpAnswered
                          ? isJa ? '追質問回答済' : 'Follow-up answered'
                          : isJa ? '追質問スキップ' : 'Follow-up skipped',
                      ].join(' · ')}
                    </span>
                  </div>

                  <p lang="en" className="jc2-sub-h">
                    {entry.question.prompt}
                  </p>

                  <div className="jc2-qa-turn">
                    <span className="jc2-kicker">
                      {isJa ? `最初の回答 (${entry.initialWordCount}語)` : `Initial response (${entry.initialWordCount} words)`}
                    </span>
                    <p className="jc2-copy-ink jc2-prewrap">{entry.initialAnswer}</p>
                  </div>

                  {entry.followUpPrompt && (
                    <div className="jc2-qa-turn jc2-qa-turn-probe">
                      <span className="jc2-kicker">
                        {isJa ? '追質問' : 'Interviewer follow-up'}
                      </span>
                      <p lang="en" className="jc2-copy">
                        {entry.followUpPrompt}
                      </p>
                      <span className="jc2-kicker">
                        {isJa ? '追質問への回答' : 'Your follow-up response'}
                      </span>
                      <p className="jc2-copy-ink jc2-prewrap">
                        {entry.followUpAnswer || (isJa ? '(未回答)' : '(No follow-up entered)')}
                      </p>
                    </div>
                  )}

                  <div className="jc2-debrief-focus">
                    <strong>{isJa ? '面接官が見ているポイント: ' : 'What interviewers listen for: '}</strong>
                    {isJa ? entry.question.jaDebriefFocus || entry.question.debriefFocus : entry.question.debriefFocus}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Compact Horizontal 1-4 Self-Reflection Rubric */}
      <section className="jc2-panel jc2-stack-md" aria-labelledby="jc2-rubric-heading">
        <div className="jc2-panel-head">
          <h3 id="jc2-rubric-heading" className="jc2-section-h">
            {isJa ? '7基準のセルフチェック' : '7-Criterion Self-Review'}
          </h3>
          <p className="jc2-copy">
            {isJa
              ? '次回の練習で意識する改善点1つを見つけるため、観察可能な7項目を1〜4で振り返ります。'
              : 'Rate each observable communication habit from 1 to 4 and note one concrete adjustment for your next round.'}
          </p>
        </div>

        <div className="jc2-entry-list">
          {MOCK_RUBRIC_CRITERIA.map((criterion, index) => {
            const currentVal = ratings[criterion.id] || 0
            return (
              <div key={criterion.id} className="jc2-rubric-row">
                <div className="jc2-stack-xs">
                  <strong className="jc2-sub-h">
                    {index + 1}. {isJa ? criterion.jaTitle : criterion.title}
                  </strong>
                  <p className="jc2-copy">{isJa ? criterion.jaPrompt : criterion.prompt}</p>
                  <span className="jc2-field-hint">
                    {isJa ? criterion.jaCheckCue : criterion.checkCue}
                  </span>
                </div>

                <div
                  className="jc2-segmented"
                  role="radiogroup"
                  aria-label={isJa ? criterion.jaTitle : criterion.title}
                >
                  {RUBRIC_LEVELS.map((level) => {
                    const selected = currentVal === level.value
                    return (
                      <button
                        key={level.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={hasSavedDebrief}
                        className={selected ? 'is-active' : ''}
                        onClick={() => handleSelectRating(criterion.id, level.value)}
                      >
                        {isJa ? level.jaLabel : level.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <div className="jc2-field jc2-field-tight">
          <label htmlFor="jc2-debrief-takeaway">
            {isJa
              ? '次回の練習に向けたメモ (1〜2点)'
              : 'Personal Takeaway (1-2 adjustments for your next round)'}
          </label>
          <textarea
            id="jc2-debrief-takeaway"
            className="jc2-textarea"
            rows={3}
            maxLength={1200}
            value={takeaway}
            disabled={hasSavedDebrief}
            placeholder={
              isJa
                ? '例: 冒頭1文目で結論を先に言い、チームの話でも自分の担当箇所をIで明確にする。'
                : 'e.g., Open with the main answer in sentence one, and keep backstory under 20 seconds.'
            }
            onChange={(e) => setTakeaway(e.target.value)}
          />
        </div>

        <div className="jc2-panel-foot jc2-row-between">
          <div className="jc2-cluster">
            <button
              type="button"
              className={`jc2-btn ${hasSavedDebrief ? 'is-selected' : 'jc2-btn-primary'}`}
              disabled={hasSavedDebrief}
              onClick={handleSaveDebrief}
            >
              {hasSavedDebrief
                ? isJa ? '履歴に保存済み' : 'Saved to Local History'
                : isJa ? '振り返りを保存' : 'Save Debrief'}
            </button>
            {hasSavedDebrief && (
              <span role="status" className="jc2-meta">
                {isJa ? '過去の模擬面接ログから見返せます。' : 'Saved under Past Mock Sessions.'}
              </span>
            )}
          </div>

          <button type="button" className="jc2-btn" onClick={handleResetToSetup}>
            {isJa ? '新しい模擬面接を設定' : 'New Mock Session'}
          </button>
        </div>
      </section>

      <p className="jc2-muted-note">
        {MOCK_INTEGRITY_DISCLAIMER[isJa ? 'ja' : 'en']}
      </p>
    </div>
  )
}
