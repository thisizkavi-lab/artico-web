import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { IDEA_STARTER_SEEDS, SPOKEN_SCAFFOLDS } from './languageData'
import { createSpokenSession } from './ideasStorage'
import { analyzeExpressionSurface, computeWordDiff, countWords } from './clarityDiagnostics'

const PREP_SECONDS = 5
const MAX_SAVED_SESSIONS = 30
const PLAYBACK_RATES = [0.85, 1.0, 1.25]

const DURATION_PRESETS = [
  {
    seconds: 45,
    labelEn: '45s (Sharp Take)',
    labelJa: '45秒 (鋭い要点)',
    shortEn: '45s',
    shortJa: '45秒',
  },
  {
    seconds: 90,
    labelEn: '90s (Scaffolded Thought)',
    labelJa: '90秒 (構造化した思考)',
    shortEn: '90s',
    shortJa: '90秒',
  },
  {
    seconds: 180,
    labelEn: '180s (Explore & Stress-Test)',
    labelJa: '180秒 (深掘りと検証)',
    shortEn: '180s',
    shortJa: '180秒',
  },
  {
    seconds: 0,
    labelEn: 'Untimed',
    labelJa: '時間制限なし',
    shortEn: 'Untimed',
    shortJa: '制限なし',
  },
]

const SELF_AUDIT_ITEMS = [
  {
    id: 'centralPoint',
    en: 'Clear central point',
    ja: '明確な中心主張がある',
  },
  {
    id: 'concreteExample',
    en: 'Concrete example',
    ja: '具体的な実例が入っている',
  },
  {
    id: 'explicitBoundary',
    en: 'Explicit boundary or qualifier',
    ja: '適用範囲・条件が明示されている',
  },
  {
    id: 'ownVoice',
    en: 'Sounds like my own voice',
    ja: '自分の声として自然に響く',
  },
]

const EMPTY_AUDIT = {
  centralPoint: false,
  concreteExample: false,
  explicitBoundary: false,
  ownVoice: false,
}

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

function supportsMediaRecorder() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  return Boolean(navigator.mediaDevices?.getUserMedia) && typeof window.MediaRecorder === 'function'
}

function pickSupportedAudioMime() {
  if (typeof window === 'undefined' || typeof window.MediaRecorder !== 'function') return ''
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ]
  if (typeof window.MediaRecorder.isTypeSupported !== 'function') return ''
  for (const mime of candidates) {
    try {
      if (window.MediaRecorder.isTypeSupported(mime)) return mime
    } catch {
      // Ignore probe errors on unsupported MIME strings.
    }
  }
  return ''
}

function extensionForAudioMime(mime) {
  const lower = String(mime || '').toLowerCase()
  if (lower.includes('mp4')) return 'm4a'
  if (lower.includes('ogg')) return 'ogg'
  return 'webm'
}

function getCurrentHashBase() {
  if (typeof window === 'undefined' || !window.location) return ''
  const rawHash = window.location.hash || ''
  const qIndex = rawHash.indexOf('?')
  return qIndex === -1 ? rawHash : rawHash.slice(0, qIndex)
}

function readHashQueryParams() {
  if (typeof window === 'undefined' || !window.location) return new URLSearchParams()
  const hash = window.location.hash || ''
  const queryStart = hash.indexOf('?')
  if (queryStart !== -1) {
    return new URLSearchParams(hash.slice(queryStart + 1))
  }
  if (window.location.search) {
    return new URLSearchParams(window.location.search)
  }
  return new URLSearchParams()
}

function readHashOnlyQueryParams() {
  if (typeof window === 'undefined' || !window.location) return new URLSearchParams()
  const hash = window.location.hash || ''
  const queryStart = hash.indexOf('?')
  return queryStart !== -1 ? new URLSearchParams(hash.slice(queryStart + 1)) : new URLSearchParams()
}

function syncStudioHashQuery(nextKey, nextValue, expectedBaseHash) {
  if (typeof window === 'undefined' || !window.location || !window.history?.replaceState) return
  const hash = window.location.hash || ''
  if (!hash) return
  const queryStart = hash.indexOf('?')
  const baseHash = queryStart === -1 ? hash : hash.slice(0, queryStart)
  if (expectedBaseHash && baseHash !== expectedBaseHash) return
  const params = new URLSearchParams(queryStart === -1 ? '' : hash.slice(queryStart + 1))
  params.delete('seed')
  params.delete('idea')
  if (nextKey && nextValue) {
    params.set(nextKey, nextValue)
  }
  const qs = params.toString()
  const targetHash = qs ? `${baseHash}?${qs}` : baseHash
  const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`
  try {
    window.history.replaceState(window.history.state, '', nextUrl)
  } catch {
    // Ignore history API restrictions in embedded frames.
  }
}

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

function formatSessionDate(iso, isJa) {
  if (!iso || typeof iso !== 'string') return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso.slice(0, 10)
  try {
    return new Intl.DateTimeFormat(isJa ? 'ja-JP' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  } catch {
    return iso.slice(0, 10)
  }
}

function sumMatchCounts(matches) {
  if (!Array.isArray(matches)) return 0
  return matches.reduce((total, item) => total + (Number(item?.count) || 0), 0)
}

function extractIdeaContext(idea) {
  if (!idea || typeof idea !== 'object') {
    return { prompt: '', snippet: '', stageLabel: '' }
  }
  const stages = idea.stages && typeof idea.stages === 'object' ? idea.stages : {}
  const priority = [
    { key: 'underlying_question', label: 'Underlying Question' },
    { key: 'question_refinement', label: 'Question Refinement' },
    { key: 'central_idea', label: 'Central Idea' },
    { key: 'claim_formulation', label: 'Claim Formulation' },
    { key: 'clear_formulation', label: 'Clear Formulation' },
    { key: 'initial_thought', label: 'Initial Thought' },
  ]
  for (const item of priority) {
    const content = stages[item.key]?.content?.trim()
    if (content) {
      const shortSnippet = content.length > 260 ? `${content.slice(0, 257).trim()}...` : content
      const prompt =
        idea.title && !shortSnippet.toLowerCase().includes(idea.title.toLowerCase())
          ? `${idea.title}: ${shortSnippet}`
          : shortSnippet
      return {
        prompt: prompt.slice(0, 560),
        snippet: shortSnippet,
        stageLabel: item.label,
      }
    }
  }
  const fallback = idea.title?.trim() || 'Explain this idea aloud in your own words.'
  return {
    prompt: fallback.slice(0, 560),
    snippet: fallback,
    stageLabel: 'Idea Title',
  }
}

function serializeSelfReflection(audit, note) {
  const checkedLabels = SELF_AUDIT_ITEMS.filter((item) => audit[item.id]).map((item) => item.en)
  const parts = []
  if (checkedLabels.length > 0) {
    parts.push(`Self-audit: ${checkedLabels.join('; ')}`)
  }
  const trimmedNote = typeof note === 'string' ? note.trim() : ''
  if (trimmedNote) {
    parts.push(`Note: ${trimmedNote}`)
  }
  return parts.join('\n').slice(0, 4000)
}

function parseSelfReflection(raw) {
  const audit = { ...EMPTY_AUDIT }
  if (typeof raw !== 'string' || !raw.trim()) {
    return { audit, note: '' }
  }
  const lines = raw.split('\n')
  const noteLines = []
  for (const line of lines) {
    if (line.startsWith('Self-audit:')) {
      const body = line.slice('Self-audit:'.length).toLowerCase()
      for (const item of SELF_AUDIT_ITEMS) {
        if (body.includes(item.en.toLowerCase())) {
          audit[item.id] = true
        }
      }
    } else if (line.startsWith('Note:')) {
      noteLines.push(line.slice('Note:'.length).trim())
    } else if (line.trim()) {
      noteLines.push(line.trim())
    }
  }
  return { audit, note: noteLines.join('\n') }
}

function appendTranscriptChunk(previous, chunk) {
  const cleanChunk = String(chunk || '').trim()
  if (!cleanChunk) return previous
  if (!previous) return cleanChunk
  const needsSpace = !/[\s\n]$/.test(previous)
  return `${previous}${needsSpace ? ' ' : ''}${cleanChunk}`
}

function formatDeltaBadge(beforeVal, afterVal) {
  const diff = afterVal - beforeVal
  if (diff === 0) return `${beforeVal} → ${afterVal}`
  return `${beforeVal} → ${afterVal} (${diff > 0 ? `+${diff}` : diff})`
}

export default function IdeasSpokenStudio({ store }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = useCallback((en, ja) => (isJa ? ja : en), [isJa])

  const ideas = useMemo(
    () => (Array.isArray(store?.state?.ideas) ? store.state.ideas : []),
    [store?.state?.ideas],
  )
  const spokenSessions = useMemo(
    () => (Array.isArray(store?.state?.spokenSessions) ? store.state.spokenSessions : []),
    [store?.state?.spokenSessions],
  )

  const hasMediaRecorder = useMemo(() => supportsMediaRecorder(), [])
  const hasSpeechRecognition = useMemo(() => Boolean(getSpeechRecognitionCtor()), [])

  const initialContext = useMemo(() => {
    const params = readHashQueryParams()
    const seedParam = params.get('seed')
    const ideaParam = params.get('idea')

    if (ideaParam) {
      const matchedIdea = ideas.find((item) => item.id === ideaParam)
      if (matchedIdea) {
        const extracted = extractIdeaContext(matchedIdea)
        return {
          sourceMode: 'idea',
          selectedSeedId: IDEA_STARTER_SEEDS[0]?.id || 'seed-01',
          selectedIdeaId: matchedIdea.id,
          promptText: extracted.prompt,
          scaffoldId: 'pmeb',
          targetSeconds: 90,
        }
      }
    }

    if (seedParam) {
      const matchedSeed = IDEA_STARTER_SEEDS.find((item) => item.id === seedParam)
      if (matchedSeed) {
        const presetValid = DURATION_PRESETS.some((p) => p.seconds === matchedSeed.recommendedDurationSec)
        return {
          sourceMode: 'seed',
          selectedSeedId: matchedSeed.id,
          selectedIdeaId: ideas[0]?.id || '',
          promptText: matchedSeed.spokenPrompt,
          scaffoldId: matchedSeed.recommendedScaffold || 'pmeb',
          targetSeconds: presetValid ? matchedSeed.recommendedDurationSec : 90,
        }
      }
    }

    const defaultSeed = IDEA_STARTER_SEEDS[0]
    return {
      sourceMode: 'seed',
      selectedSeedId: defaultSeed?.id || 'seed-01',
      selectedIdeaId: ideas[0]?.id || '',
      promptText: defaultSeed?.spokenPrompt || '',
      scaffoldId: defaultSeed?.recommendedScaffold || 'pmeb',
      targetSeconds: defaultSeed?.recommendedDurationSec || 90,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [sourceMode, setSourceMode] = useState(initialContext.sourceMode)
  const [selectedSeedId, setSelectedSeedId] = useState(initialContext.selectedSeedId)
  const [selectedIdeaId, setSelectedIdeaId] = useState(initialContext.selectedIdeaId)
  const [promptText, setPromptText] = useState(initialContext.promptText)

  const [targetSeconds, setTargetSeconds] = useState(initialContext.targetSeconds)
  const [usePrepPause, setUsePrepPause] = useState(true)
  const [phase, setPhase] = useState('idle') // 'idle' | 'prep' | 'speaking' | 'paused' | 'finished'
  const [prepRemaining, setPrepRemaining] = useState(PREP_SECONDS)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [liveAnnouncement, setLiveAnnouncement] = useState('')

  const [selectedScaffoldId, setSelectedScaffoldId] = useState(initialContext.scaffoldId)

  const [recordAudioEnabled, setRecordAudioEnabled] = useState(hasMediaRecorder)
  const [isAcquiringMic, setIsAcquiringMic] = useState(false)
  const [isRecordingAudio, setIsRecordingAudio] = useState(false)
  const [audioUrl, setAudioUrl] = useState(null)
  const [audioMime, setAudioMime] = useState('')
  const [audioTakeLabel, setAudioTakeLabel] = useState(1)
  const [playbackRate, setPlaybackRate] = useState(1.0)
  const [micError, setMicError] = useState('')

  const [sttEnabled, setSttEnabled] = useState(false)
  const [sttActive, setSttActive] = useState(false)
  const [sttError, setSttError] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [usedSpeechCapture, setUsedSpeechCapture] = useState(false)
  const [usedManualCapture, setUsedManualCapture] = useState(false)

  const [takeNumber, setTakeNumber] = useState(1)
  const [rawTranscript, setRawTranscript] = useState('')
  const [refinedText, setRefinedText] = useState('')
  const [take2Transcript, setTake2Transcript] = useState('')
  const [diffMode, setDiffMode] = useState('refined') // 'refined' | 'take2'
  const [auditChecks, setAuditChecks] = useState(() => ({ ...EMPTY_AUDIT }))
  const [reflectionNote, setReflectionNote] = useState('')
  const [activeSessionId, setActiveSessionId] = useState(null)
  const [saveFeedback, setSaveFeedback] = useState('')

  const [confirmOverwriteRevision, setConfirmOverwriteRevision] = useState(false)
  const [confirmFreshReset, setConfirmFreshReset] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)

  const mountBaseHashRef = useRef(getCurrentHashBase())
  const mountedRef = useRef(true)
  const sessionEpochRef = useRef(0)
  const ideasRef = useRef(ideas)
  const phaseRef = useRef(phase)
  const takeNumberRef = useRef(takeNumber)
  const targetSecondsRef = useRef(targetSeconds)
  const sttEnabledRef = useRef(sttEnabled)

  const intervalRef = useRef(null)
  const phaseStartMsRef = useRef(0)
  const accumulatedMsRef = useRef(0)
  const prepEndMsRef = useRef(0)

  const streamRef = useRef(null)
  const isAcquiringMicRef = useRef(false)
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const audioUrlRef = useRef(null)
  const audioRef = useRef(null)
  const captureConsoleRef = useRef(null)

  const recognitionRef = useRef(null)
  const shouldRestartSttRef = useRef(false)
  const sttRestartTimerRef = useRef(null)
  const sttConsecutiveErrorsRef = useRef(0)

  ideasRef.current = ideas
  phaseRef.current = phase
  takeNumberRef.current = takeNumber
  targetSecondsRef.current = targetSeconds
  sttEnabledRef.current = sttEnabled

  const selectedSeed = useMemo(
    () => IDEA_STARTER_SEEDS.find((item) => item.id === selectedSeedId) || IDEA_STARTER_SEEDS[0],
    [selectedSeedId],
  )

  const selectedIdea = useMemo(
    () => ideas.find((item) => item.id === selectedIdeaId) || null,
    [ideas, selectedIdeaId],
  )

  const activeScaffold = useMemo(
    () => SPOKEN_SCAFFOLDS.find((item) => item.id === selectedScaffoldId) || SPOKEN_SCAFFOLDS[0],
    [selectedScaffoldId],
  )

  const rawDiag = useMemo(() => analyzeExpressionSurface(rawTranscript), [rawTranscript])
  const refinedDiag = useMemo(() => analyzeExpressionSurface(refinedText), [refinedText])
  const take2Diag = useMemo(() => analyzeExpressionSurface(take2Transcript), [take2Transcript])

  const hasTake2Text = take2Transcript.trim().length > 0
  const effectiveDiffMode = diffMode === 'take2' && hasTake2Text ? 'take2' : 'refined'
  const diffTargetText = effectiveDiffMode === 'take2' ? take2Transcript : refinedText
  const diffTargetDiag = effectiveDiffMode === 'take2' ? take2Diag : refinedDiag
  const hasDiffPair = rawTranscript.trim().length > 0 && diffTargetText.trim().length > 0

  const wordDiff = useMemo(
    () =>
      hasDiffPair
        ? computeWordDiff(rawTranscript, diffTargetText)
        : {
            tokens: [],
            beforeWords: 0,
            afterWords: 0,
            deltaWords: 0,
            compressionPct: 0,
            addedCount: 0,
            removedCount: 0,
          },
    [hasDiffPair, rawTranscript, diffTargetText],
  )

  const clearTimerInterval = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const stopStreamTracks = useCallback(() => {
    if (streamRef.current) {
      try {
        streamRef.current.getTracks().forEach((track) => track.stop())
      } catch {
        // Ignore already-stopped track errors.
      }
      streamRef.current = null
    }
  }, [])

  const revokeCurrentAudioUrl = useCallback(() => {
    if (audioUrlRef.current) {
      try {
        URL.revokeObjectURL(audioUrlRef.current)
      } catch {
        // Ignore revoke errors.
      }
      audioUrlRef.current = null
    }
    setAudioUrl(null)
  }, [])

  const stopSpeechRecognition = useCallback(() => {
    shouldRestartSttRef.current = false
    if (sttRestartTimerRef.current) {
      window.clearTimeout(sttRestartTimerRef.current)
      sttRestartTimerRef.current = null
    }
    if (recognitionRef.current) {
      const rec = recognitionRef.current
      recognitionRef.current = null
      rec.onstart = null
      rec.onresult = null
      rec.onerror = null
      rec.onend = null
      try {
        rec.stop()
      } catch {
        // Ignore stop errors if already ended.
      }
    }
    setSttActive(false)
    setInterimTranscript('')
  }, [])

  const abortMediaRecorderSilently = useCallback(() => {
    if (mediaRecorderRef.current) {
      const rec = mediaRecorderRef.current
      mediaRecorderRef.current = null
      rec.ondataavailable = null
      rec.onstop = null
      rec.onerror = null
      if (rec.state !== 'inactive') {
        try {
          rec.stop()
        } catch {
          // Ignore stop errors.
        }
      }
    }
    audioChunksRef.current = []
    setIsRecordingAudio(false)
    stopStreamTracks()
  }, [stopStreamTracks])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      sessionEpochRef.current += 1
      clearTimerInterval()
      if (sttRestartTimerRef.current) {
        window.clearTimeout(sttRestartTimerRef.current)
        sttRestartTimerRef.current = null
      }
      shouldRestartSttRef.current = false
      if (recognitionRef.current) {
        const rec = recognitionRef.current
        recognitionRef.current = null
        rec.onstart = null
        rec.onresult = null
        rec.onerror = null
        rec.onend = null
        try {
          rec.stop()
        } catch {
          // Ignore stop errors on unmount.
        }
      }
      if (mediaRecorderRef.current) {
        const mr = mediaRecorderRef.current
        mediaRecorderRef.current = null
        mr.ondataavailable = null
        mr.onstop = null
        mr.onerror = null
        if (mr.state !== 'inactive') {
          try {
            mr.stop()
          } catch {
            // Ignore stop errors on unmount.
          }
        }
      }
      if (streamRef.current) {
        try {
          streamRef.current.getTracks().forEach((track) => track.stop())
        } catch {
          // Ignore track stop errors on unmount.
        }
        streamRef.current = null
      }
      if (audioUrlRef.current) {
        try {
          URL.revokeObjectURL(audioUrlRef.current)
        } catch {
          // Ignore revoke errors on unmount.
        }
        audioUrlRef.current = null
      }
    }
  }, [clearTimerInterval])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate
    }
  }, [playbackRate, audioUrl])

  const startSpeechRecognition = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor()
    if (!Ctor) return false

    stopSpeechRecognition()
    setSttError('')
    sttConsecutiveErrorsRef.current = 0

    let rec
    try {
      rec = new Ctor()
    } catch {
      setSttError(
        tx(
          'Could not initialize browser speech recognition. Type or transcribe manually below.',
          '音声認識を初期化できませんでした。下のテキスト欄に入力してください。',
        ),
      )
      return false
    }

    rec.lang = 'en-US'
    rec.continuous = true
    rec.interimResults = true
    shouldRestartSttRef.current = true
    recognitionRef.current = rec

    rec.onstart = () => {
      if (!mountedRef.current) return
      sttConsecutiveErrorsRef.current = 0
      setSttActive(true)
    }

    rec.onresult = (event) => {
      if (!mountedRef.current) return
      let finalized = ''
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i]
        const text = result?.[0]?.transcript || ''
        if (result.isFinal) {
          finalized = appendTranscriptChunk(finalized, text)
        } else {
          interim = appendTranscriptChunk(interim, text)
        }
      }

      if (finalized) {
        setUsedSpeechCapture(true)
        if (takeNumberRef.current >= 2) {
          setTake2Transcript((prev) => appendTranscriptChunk(prev, finalized))
        } else {
          setRawTranscript((prev) => appendTranscriptChunk(prev, finalized))
        }
      }
      setInterimTranscript(interim)
    }

    rec.onerror = (event) => {
      if (!mountedRef.current) return
      const code = event?.error || 'unknown'
      if (code === 'aborted' && !shouldRestartSttRef.current) return
      if (code === 'no-speech') return
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        shouldRestartSttRef.current = false
        setSttActive(false)
        setInterimTranscript('')
        setSttError(
          tx(
            'Speech recognition permission was blocked. Manual transcription remains available below.',
            '音声認識の権限が拒否されました。下の欄で手動入力が可能です。',
          ),
        )
        return
      }
      if (code === 'network') {
        shouldRestartSttRef.current = false
        setSttActive(false)
        setInterimTranscript('')
        setSttError(
          tx(
            'Browser speech recognition encountered a network issue. Local audio and manual typing continue normally.',
            '音声認識でネットワークエラーが発生しました。録音と手動入力はそのまま利用できます。',
          ),
        )
        return
      }
      sttConsecutiveErrorsRef.current += 1
      if (sttConsecutiveErrorsRef.current >= 3) {
        shouldRestartSttRef.current = false
        setSttActive(false)
        setInterimTranscript('')
        setSttError(
          tx(
            'Live dictation paused unexpectedly. Continue speaking or finish transcribing below.',
            '音声認識が中断されました。このまま話すか、下で書き起こしを続けてください。',
          ),
        )
      }
    }

    rec.onend = () => {
      if (!mountedRef.current) return
      setInterimTranscript('')
      if (
        shouldRestartSttRef.current &&
        phaseRef.current === 'speaking' &&
        sttEnabledRef.current
      ) {
        sttRestartTimerRef.current = window.setTimeout(() => {
          if (
            !mountedRef.current ||
            !shouldRestartSttRef.current ||
            phaseRef.current !== 'speaking' ||
            !sttEnabledRef.current ||
            recognitionRef.current !== rec
          ) {
            return
          }
          try {
            rec.start()
          } catch {
            shouldRestartSttRef.current = false
            setSttActive(false)
          }
        }, 250)
      } else {
        setSttActive(false)
      }
    }

    try {
      rec.start()
      return true
    } catch {
      recognitionRef.current = null
      shouldRestartSttRef.current = false
      setSttActive(false)
      setSttError(
        tx(
          'Click "Start Dictation" directly or type manually below.',
          '「文字起こし開始」を押すか、下で手動入力してください。',
        ),
      )
      return false
    }
  }, [stopSpeechRecognition, tx])

  const beginMediaRecording = useCallback(
    (stream) => {
      if (!stream || typeof window === 'undefined' || typeof window.MediaRecorder !== 'function') {
        return false
      }
      const preferredMime = pickSupportedAudioMime()
      let recorder = null
      try {
        recorder = preferredMime
          ? new window.MediaRecorder(stream, { mimeType: preferredMime })
          : new window.MediaRecorder(stream)
      } catch {
        try {
          recorder = new window.MediaRecorder(stream)
        } catch {
          stopStreamTracks()
          setMicError(
            tx(
              'Local audio recording could not start. Continue with the timer and transcript below.',
              'ローカル録音を開始できませんでした。タイマーと下の入力欄をお使いください。',
            ),
          )
          return false
        }
      }

      audioChunksRef.current = []
      mediaRecorderRef.current = recorder

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      recorder.onerror = () => {
        if (!mountedRef.current) return
        setIsRecordingAudio(false)
        stopStreamTracks()
        setMicError(
          tx(
            'Audio recording was interrupted. You can continue drafting below.',
            '録音が中断されました。下の入力欄で推敲を続けられます。',
          ),
        )
      }

      recorder.onstop = () => {
        stopStreamTracks()
        mediaRecorderRef.current = null
        if (!mountedRef.current) return
        const chunks = audioChunksRef.current
        audioChunksRef.current = []
        setIsRecordingAudio(false)
        if (chunks.length > 0) {
          const resolvedType = recorder.mimeType || preferredMime || 'audio/webm'
          const blob = new Blob(chunks, { type: resolvedType })
          if (blob.size > 0) {
            revokeCurrentAudioUrl()
            const nextUrl = URL.createObjectURL(blob)
            audioUrlRef.current = nextUrl
            setAudioUrl(nextUrl)
            setAudioMime(resolvedType)
            setAudioTakeLabel(takeNumberRef.current)
          }
        }
      }

      try {
        recorder.start(250)
        setIsRecordingAudio(true)
        return true
      } catch {
        mediaRecorderRef.current = null
        stopStreamTracks()
        setIsRecordingAudio(false)
        return false
      }
    },
    [revokeCurrentAudioUrl, stopStreamTracks, tx],
  )

  const finishSession = useCallback(
    (forcedSeconds) => {
      clearTimerInterval()
      let finalSeconds = forcedSeconds
      if (typeof finalSeconds !== 'number') {
        const activeDelta =
          phaseRef.current === 'speaking' ? Date.now() - phaseStartMsRef.current : 0
        finalSeconds = Math.floor((accumulatedMsRef.current + activeDelta) / 1000)
      }
      setElapsedSeconds(Math.max(0, finalSeconds))
      stopSpeechRecognition()

      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop()
        } catch {
          mediaRecorderRef.current = null
          setIsRecordingAudio(false)
          stopStreamTracks()
        }
      } else {
        setIsRecordingAudio(false)
        stopStreamTracks()
      }

      phaseRef.current = 'finished'
      setPhase('finished')
      setLiveAnnouncement(
        tx(
          'Session complete. Review playback and refine your phrasing below.',
          '完了しました。再生して確認し、下で表現を整えましょう。',
        ),
      )
    },
    [clearTimerInterval, stopSpeechRecognition, stopStreamTracks, tx],
  )

  const startSpeakingClock = useCallback(() => {
    clearTimerInterval()
    phaseStartMsRef.current = Date.now()
    intervalRef.current = window.setInterval(() => {
      if (!mountedRef.current || phaseRef.current !== 'speaking') return
      const totalMs = accumulatedMsRef.current + (Date.now() - phaseStartMsRef.current)
      const secs = Math.floor(totalMs / 1000)
      setElapsedSeconds(secs)
      if (targetSecondsRef.current > 0 && totalMs >= targetSecondsRef.current * 1000) {
        finishSession(targetSecondsRef.current)
      }
    }, 200)
  }, [clearTimerInterval, finishSession])

  const beginSpeakingPhase = useCallback(
    (stream) => {
      clearTimerInterval()
      accumulatedMsRef.current = 0
      setElapsedSeconds(0)
      phaseRef.current = 'speaking'
      setPhase('speaking')

      if (stream) {
        beginMediaRecording(stream)
      }
      if (sttEnabledRef.current && hasSpeechRecognition) {
        startSpeechRecognition()
      }

      startSpeakingClock()
      setLiveAnnouncement(
        tx('Speaking timer started.', 'スピーキングを開始しました。'),
      )
    },
    [
      beginMediaRecording,
      clearTimerInterval,
      hasSpeechRecognition,
      startSpeakingClock,
      startSpeechRecognition,
      tx,
    ],
  )

  const handleStartSession = useCallback(async () => {
    if (isAcquiringMicRef.current) return
    sessionEpochRef.current += 1
    const currentEpoch = sessionEpochRef.current
    clearTimerInterval()
    stopSpeechRecognition()
    abortMediaRecorderSilently()
    revokeCurrentAudioUrl()
    setMicError('')
    setSttError('')
    setSaveFeedback('')

    let acquiredStream = null
    if (recordAudioEnabled && hasMediaRecorder) {
      isAcquiringMicRef.current = true
      setIsAcquiringMic(true)
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (!mountedRef.current || sessionEpochRef.current !== currentEpoch) {
          try {
            stream.getTracks().forEach((t) => t.stop())
          } catch {
            // Ignore track stop errors when superseded.
          }
          return
        }
        acquiredStream = stream
        streamRef.current = acquiredStream
      } catch (err) {
        if (!mountedRef.current || sessionEpochRef.current !== currentEpoch) return
        const errName = err && typeof err === 'object' ? err.name : ''
        if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
          setMicError(
            tx(
              'Microphone permission denied. Timer started in silent mode so you can speak aloud or type below.',
              'マイク権限が拒否されたため、サイレントモードでタイマーを開始しました。',
            ),
          )
        } else {
          setMicError(
            tx(
              'Microphone unavailable. Timer started in silent mode for spoken or typed practice.',
              'マイクが利用できないため、サイレントモードでタイマーを開始しました。',
            ),
          )
        }
      } finally {
        if (sessionEpochRef.current === currentEpoch) {
          isAcquiringMicRef.current = false
          if (mountedRef.current) setIsAcquiringMic(false)
        }
      }
    }

    if (!mountedRef.current || sessionEpochRef.current !== currentEpoch) return

    if (usePrepPause) {
      phaseRef.current = 'prep'
      setPhase('prep')
      setPrepRemaining(PREP_SECONDS)
      prepEndMsRef.current = Date.now() + PREP_SECONDS * 1000
      setLiveAnnouncement(
        tx('5-second prep started.', '5秒間の準備タイムを開始しました。'),
      )
      intervalRef.current = window.setInterval(() => {
        if (!mountedRef.current || phaseRef.current !== 'prep') return
        const remainingMs = prepEndMsRef.current - Date.now()
        if (remainingMs <= 0) {
          setPrepRemaining(0)
          beginSpeakingPhase(streamRef.current)
        } else {
          setPrepRemaining(Math.ceil(remainingMs / 1000))
        }
      }, 150)
    } else {
      beginSpeakingPhase(acquiredStream)
    }
  }, [
    abortMediaRecorderSilently,
    beginSpeakingPhase,
    clearTimerInterval,
    hasMediaRecorder,
    recordAudioEnabled,
    revokeCurrentAudioUrl,
    stopSpeechRecognition,
    tx,
    usePrepPause,
  ])

  const handleSkipPrep = useCallback(() => {
    if (phaseRef.current !== 'prep') return
    setPrepRemaining(0)
    beginSpeakingPhase(streamRef.current)
  }, [beginSpeakingPhase])

  const handlePause = useCallback(() => {
    if (phaseRef.current === 'prep') {
      clearTimerInterval()
      stopStreamTracks()
      phaseRef.current = 'idle'
      setPhase('idle')
      setPrepRemaining(PREP_SECONDS)
      setLiveAnnouncement(tx('Preparation cancelled.', '準備カウントを中止しました。'))
      return
    }
    if (phaseRef.current !== 'speaking') return

    clearTimerInterval()
    accumulatedMsRef.current += Date.now() - phaseStartMsRef.current
    setElapsedSeconds(Math.floor(accumulatedMsRef.current / 1000))

    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === 'recording' &&
      typeof mediaRecorderRef.current.pause === 'function'
    ) {
      try {
        mediaRecorderRef.current.pause()
      } catch {
        // Ignore pause errors.
      }
    }

    stopSpeechRecognition()
    phaseRef.current = 'paused'
    setPhase('paused')
    setLiveAnnouncement(tx('Speaking timer paused.', '一時停止しました。'))
  }, [clearTimerInterval, stopSpeechRecognition, stopStreamTracks, tx])

  const handleResume = useCallback(() => {
    if (phaseRef.current !== 'paused') return
    phaseRef.current = 'speaking'
    setPhase('speaking')

    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === 'paused' &&
      typeof mediaRecorderRef.current.resume === 'function'
    ) {
      try {
        mediaRecorderRef.current.resume()
      } catch {
        // Ignore resume errors.
      }
    }

    if (sttEnabledRef.current && hasSpeechRecognition) {
      startSpeechRecognition()
    }

    startSpeakingClock()
    setLiveAnnouncement(tx('Speaking timer resumed.', '再開しました。'))
  }, [hasSpeechRecognition, startSpeakingClock, startSpeechRecognition, tx])

  const handleResetControls = useCallback(
    (announce = true) => {
      sessionEpochRef.current += 1
      isAcquiringMicRef.current = false
      setIsAcquiringMic(false)
      clearTimerInterval()
      stopSpeechRecognition()
      abortMediaRecorderSilently()
      revokeCurrentAudioUrl()
      accumulatedMsRef.current = 0
      setElapsedSeconds(0)
      setPrepRemaining(PREP_SECONDS)
      setMicError('')
      setSttError('')
      phaseRef.current = 'idle'
      setPhase('idle')
      if (announce) {
        setLiveAnnouncement(tx('Timer and recorder reset.', 'リセットしました。'))
      }
    },
    [abortMediaRecorderSilently, clearTimerInterval, revokeCurrentAudioUrl, stopSpeechRecognition, tx],
  )

  const handleSelectSeed = useCallback((seedId) => {
    sessionEpochRef.current += 1
    if (isAcquiringMicRef.current) {
      isAcquiringMicRef.current = false
      setIsAcquiringMic(false)
    }
    setSourceMode('seed')
    setSelectedSeedId(seedId)
    setActiveSessionId(null)
    const found = IDEA_STARTER_SEEDS.find((item) => item.id === seedId)
    if (found) {
      setPromptText(found.spokenPrompt)
      if (found.recommendedScaffold) {
        setSelectedScaffoldId(found.recommendedScaffold)
      }
      if (DURATION_PRESETS.some((p) => p.seconds === found.recommendedDurationSec)) {
        setTargetSeconds(found.recommendedDurationSec)
      }
      syncStudioHashQuery('seed', found.id, mountBaseHashRef.current)
    }
  }, [])

  const handleSelectIdea = useCallback(
    (ideaId) => {
      sessionEpochRef.current += 1
      if (isAcquiringMicRef.current) {
        isAcquiringMicRef.current = false
        setIsAcquiringMic(false)
      }
      setSourceMode('idea')
      setSelectedIdeaId(ideaId)
      setActiveSessionId(null)
      const found = ideas.find((item) => item.id === ideaId)
      if (found) {
        const extracted = extractIdeaContext(found)
        setPromptText(extracted.prompt)
        syncStudioHashQuery('idea', found.id, mountBaseHashRef.current)
      }
    },
    [ideas],
  )

  const handleSwitchSourceMode = useCallback(
    (nextMode) => {
      sessionEpochRef.current += 1
      if (isAcquiringMicRef.current) {
        isAcquiringMicRef.current = false
        setIsAcquiringMic(false)
      }
      setSourceMode(nextMode)
      if (nextMode === 'seed') {
        const seed = IDEA_STARTER_SEEDS.find((item) => item.id === selectedSeedId) || IDEA_STARTER_SEEDS[0]
        if (seed) {
          setSelectedSeedId(seed.id)
          setPromptText(seed.spokenPrompt)
          if (seed.recommendedScaffold) setSelectedScaffoldId(seed.recommendedScaffold)
          if (DURATION_PRESETS.some((p) => p.seconds === seed.recommendedDurationSec)) {
            setTargetSeconds(seed.recommendedDurationSec)
          }
          syncStudioHashQuery('seed', seed.id, mountBaseHashRef.current)
        }
      } else if (nextMode === 'idea') {
        const idea = ideas.find((item) => item.id === selectedIdeaId) || ideas[0]
        if (idea) {
          setSelectedIdeaId(idea.id)
          setPromptText(extractIdeaContext(idea).prompt)
          syncStudioHashQuery('idea', idea.id, mountBaseHashRef.current)
        } else {
          syncStudioHashQuery(null, null, mountBaseHashRef.current)
        }
      } else {
        syncStudioHashQuery(null, null, mountBaseHashRef.current)
      }
    },
    [ideas, selectedIdeaId, selectedSeedId],
  )

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const handleHashChange = () => {
      if (mountBaseHashRef.current && getCurrentHashBase() !== mountBaseHashRef.current) {
        return
      }
      const params = readHashOnlyQueryParams()
      const ideaParam = params.get('idea')
      const seedParam = params.get('seed')

      if (phaseRef.current !== 'idle' || isAcquiringMicRef.current) {
        handleResetControls(false)
      } else {
        sessionEpochRef.current += 1
      }

      if (ideaParam) {
        const matchedIdea = ideasRef.current.find((item) => item.id === ideaParam)
        if (matchedIdea) {
          const extracted = extractIdeaContext(matchedIdea)
          setSourceMode('idea')
          setSelectedIdeaId(matchedIdea.id)
          setActiveSessionId(null)
          setPromptText(extracted.prompt)
          return
        }
      }

      if (seedParam) {
        const matchedSeed = IDEA_STARTER_SEEDS.find((item) => item.id === seedParam)
        if (matchedSeed) {
          setSourceMode('seed')
          setSelectedSeedId(matchedSeed.id)
          setActiveSessionId(null)
          setPromptText(matchedSeed.spokenPrompt)
          if (matchedSeed.recommendedScaffold) {
            setSelectedScaffoldId(matchedSeed.recommendedScaffold)
          }
          if (DURATION_PRESETS.some((p) => p.seconds === matchedSeed.recommendedDurationSec)) {
            setTargetSeconds(matchedSeed.recommendedDurationSec)
          }
          return
        }
      }

      const defaultSeed = IDEA_STARTER_SEEDS[0]
      setSourceMode('seed')
      setSelectedSeedId(defaultSeed?.id || 'seed-01')
      setActiveSessionId(null)
      setPromptText(defaultSeed?.spokenPrompt || '')
      setSelectedScaffoldId(defaultSeed?.recommendedScaffold || 'pmeb')
      setTargetSeconds(defaultSeed?.recommendedDurationSec || 90)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [handleResetControls])

  const handlePlaybackRate = useCallback((rate) => {
    setPlaybackRate(rate)
    if (audioRef.current) {
      audioRef.current.playbackRate = rate
    }
  }, [])

  const handleCopyRawToRefined = useCallback(() => {
    if (!rawTranscript.trim()) return
    if (refinedText.trim() && refinedText.trim() !== rawTranscript.trim()) {
      setConfirmOverwriteRevision(true)
      return
    }
    setRefinedText(rawTranscript)
    setConfirmOverwriteRevision(false)
  }, [rawTranscript, refinedText])

  const handleConfirmCopyRaw = useCallback(() => {
    setRefinedText(rawTranscript)
    setConfirmOverwriteRevision(false)
  }, [rawTranscript])

  const handleToggleAudit = useCallback((id) => {
    setAuditChecks((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const handleStartTake2 = useCallback(() => {
    handleResetControls(false)
    setTakeNumber((prev) => (prev < 2 ? 2 : prev + 1))
    setSaveFeedback('')
    setLiveAnnouncement(
      tx('Ready for Take 2.', 'テイク2の準備が整いました。'),
    )
    if (captureConsoleRef.current && typeof captureConsoleRef.current.scrollIntoView === 'function') {
      const behavior =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth'
      captureConsoleRef.current.scrollIntoView({ behavior, block: 'start' })
    }
  }, [handleResetControls, tx])

  const handleSaveSession = useCallback(() => {
    if (typeof store?.change !== 'function') return
    const trimmedPrompt = promptText.trim()
    const hasContent =
      trimmedPrompt.length > 0 ||
      rawTranscript.trim().length > 0 ||
      refinedText.trim().length > 0 ||
      take2Transcript.trim().length > 0

    if (!hasContent) {
      setSaveFeedback(
        tx('Add a prompt or transcript before saving.', '保存するにはお題か文字起こしを入力してください。'),
      )
      return
    }

    let captureMode = 'manual'
    if (usedSpeechCapture && usedManualCapture) {
      captureMode = 'mixed'
    } else if (usedSpeechCapture) {
      captureMode = 'speech'
    }

    const linkedIdeaId = sourceMode === 'idea' && selectedIdea ? selectedIdea.id : null
    const serializedReflection = serializeSelfReflection(auditChecks, reflectionNote)
    const nowIso = new Date().toISOString()

    let savedId = activeSessionId
    store.change((prev) => {
      const existingSessions = Array.isArray(prev.spokenSessions) ? prev.spokenSessions : []
      const existingIndex = savedId
        ? existingSessions.findIndex((item) => item.id === savedId)
        : -1
      const previousIdeaId = existingIndex >= 0 ? existingSessions[existingIndex].ideaId : null

      let nextSession
      let nextSessions
      if (existingIndex >= 0) {
        nextSession = {
          ...existingSessions[existingIndex],
          updatedAt: nowIso,
          prompt: trimmedPrompt.slice(0, 600),
          ideaId: linkedIdeaId,
          scaffoldId: selectedScaffoldId || null,
          targetSeconds,
          durationSeconds: Math.max(elapsedSeconds, existingSessions[existingIndex].durationSeconds || 0),
          take1Transcript: rawTranscript.slice(0, 12000),
          refinedText: refinedText.slice(0, 12000),
          take2Transcript: take2Transcript.slice(0, 12000),
          selfReflection: serializedReflection,
          captureMode,
        }
        nextSessions = [
          nextSession,
          ...existingSessions.filter((item) => item.id !== nextSession.id),
        ].slice(0, MAX_SAVED_SESSIONS)
      } else {
        nextSession = createSpokenSession({
          prompt: trimmedPrompt,
          ideaId: linkedIdeaId,
          scaffoldId: selectedScaffoldId || null,
          targetSeconds,
          durationSeconds: elapsedSeconds,
          take1Transcript: rawTranscript,
          refinedText,
          take2Transcript,
          selfReflection: serializedReflection,
          captureMode,
        })
        savedId = nextSession.id
        nextSessions = [nextSession, ...existingSessions].slice(0, MAX_SAVED_SESSIONS)
      }

      let nextIdeas = Array.isArray(prev.ideas) ? prev.ideas : []
      if (previousIdeaId && previousIdeaId !== linkedIdeaId) {
        nextIdeas = nextIdeas.map((idea) => {
          if (idea.id !== previousIdeaId) return idea
          const existingLinks = Array.isArray(idea.linkedSpokenSessionIds)
            ? idea.linkedSpokenSessionIds
            : []
          if (!existingLinks.includes(nextSession.id)) return idea
          return {
            ...idea,
            updatedAt: nowIso,
            linkedSpokenSessionIds: existingLinks.filter((id) => id !== nextSession.id),
          }
        })
      }
      if (linkedIdeaId) {
        nextIdeas = nextIdeas.map((idea) => {
          if (idea.id !== linkedIdeaId) return idea
          const existingLinks = Array.isArray(idea.linkedSpokenSessionIds)
            ? idea.linkedSpokenSessionIds
            : []
          if (existingLinks.includes(nextSession.id)) return idea
          return {
            ...idea,
            updatedAt: nowIso,
            linkedSpokenSessionIds: [nextSession.id, ...existingLinks].slice(0, 60),
          }
        })
      }

      return {
        ...prev,
        spokenSessions: nextSessions,
        ideas: nextIdeas,
      }
    })

    setActiveSessionId(savedId)
    setSaveFeedback(
      tx('Saved to your local spoken log.', 'ローカル履歴に保存しました。'),
    )
  }, [
    activeSessionId,
    auditChecks,
    elapsedSeconds,
    promptText,
    rawTranscript,
    refinedText,
    reflectionNote,
    selectedIdea,
    selectedScaffoldId,
    sourceMode,
    store,
    take2Transcript,
    targetSeconds,
    tx,
    usedManualCapture,
    usedSpeechCapture,
  ])

  const executeFreshReset = useCallback(() => {
    handleResetControls(false)
    setTakeNumber(1)
    setRawTranscript('')
    setRefinedText('')
    setTake2Transcript('')
    setDiffMode('refined')
    setAuditChecks({ ...EMPTY_AUDIT })
    setReflectionNote('')
    setActiveSessionId(null)
    setUsedSpeechCapture(false)
    setUsedManualCapture(false)
    setConfirmOverwriteRevision(false)
    setConfirmFreshReset(false)
    setSaveFeedback(
      tx('Workspace cleared for a fresh session.', '新しいセッション用にクリアしました。'),
    )
  }, [handleResetControls, tx])

  const handleRequestFreshSession = useCallback(() => {
    const hasDraft =
      rawTranscript.trim().length > 0 ||
      refinedText.trim().length > 0 ||
      take2Transcript.trim().length > 0
    if (hasDraft) {
      setConfirmFreshReset(true)
    } else {
      executeFreshReset()
    }
  }, [executeFreshReset, rawTranscript, refinedText, take2Transcript])

  const handleLoadSavedSession = useCallback(
    (session) => {
      if (!session) return
      handleResetControls(false)
      setActiveSessionId(session.id)
      setPromptText(session.prompt || '')
      if (session.scaffoldId && SPOKEN_SCAFFOLDS.some((s) => s.id === session.scaffoldId)) {
        setSelectedScaffoldId(session.scaffoldId)
      } else {
        setSelectedScaffoldId('freeform')
      }
      if (DURATION_PRESETS.some((p) => p.seconds === session.targetSeconds)) {
        setTargetSeconds(session.targetSeconds)
      } else {
        setTargetSeconds(90)
      }
      setElapsedSeconds(session.durationSeconds || 0)
      setRawTranscript(session.take1Transcript || '')
      setRefinedText(session.refinedText || '')
      setTake2Transcript(session.take2Transcript || '')
      setTakeNumber(session.take2Transcript?.trim() ? 2 : 1)
      setDiffMode('refined')

      const parsed = parseSelfReflection(session.selfReflection)
      setAuditChecks(parsed.audit)
      setReflectionNote(parsed.note)

      setUsedSpeechCapture(session.captureMode === 'speech' || session.captureMode === 'mixed')
      setUsedManualCapture(session.captureMode === 'manual' || session.captureMode === 'mixed')

      if (session.ideaId && ideas.some((item) => item.id === session.ideaId)) {
        setSourceMode('idea')
        setSelectedIdeaId(session.ideaId)
        syncStudioHashQuery('idea', session.ideaId, mountBaseHashRef.current)
      } else {
        const matchingSeed = IDEA_STARTER_SEEDS.find((s) => s.spokenPrompt === session.prompt)
        if (matchingSeed) {
          setSourceMode('seed')
          setSelectedSeedId(matchingSeed.id)
          syncStudioHashQuery('seed', matchingSeed.id, mountBaseHashRef.current)
        } else {
          setSourceMode('custom')
          syncStudioHashQuery(null, null, mountBaseHashRef.current)
        }
      }

      setConfirmDeleteId(null)
      setConfirmOverwriteRevision(false)
      setConfirmFreshReset(false)
      setSaveFeedback(
        tx('Loaded saved session into workbench.', '保存済みセッションを読み込みました。'),
      )
    },
    [handleResetControls, ideas, tx],
  )

  const handleConfirmDeleteSession = useCallback(
    (sessionId) => {
      if (typeof store?.change !== 'function') return
      store.change((prev) => {
        const nextSessions = (Array.isArray(prev.spokenSessions) ? prev.spokenSessions : []).filter(
          (item) => item.id !== sessionId,
        )
        const nextIdeas = (Array.isArray(prev.ideas) ? prev.ideas : []).map((idea) => {
          if (!Array.isArray(idea.linkedSpokenSessionIds)) return idea
          if (!idea.linkedSpokenSessionIds.includes(sessionId)) return idea
          return {
            ...idea,
            linkedSpokenSessionIds: idea.linkedSpokenSessionIds.filter((id) => id !== sessionId),
          }
        })
        return {
          ...prev,
          spokenSessions: nextSessions,
          ideas: nextIdeas,
        }
      })
      if (activeSessionId === sessionId) {
        setActiveSessionId(null)
      }
      setConfirmDeleteId(null)
    },
    [activeSessionId, store],
  )

  const timerRingClass =
    phase === 'prep'
      ? 'is-prep'
      : phase === 'speaking'
        ? 'is-live'
        : phase === 'finished'
          ? 'is-done'
          : ''

  const displayedClock = useMemo(() => {
    if (phase === 'prep') return `0:0${Math.max(0, prepRemaining)}`
    if (targetSeconds > 0) {
      return formatClock(Math.max(0, targetSeconds - elapsedSeconds))
    }
    return formatClock(elapsedSeconds)
  }, [elapsedSeconds, phase, prepRemaining, targetSeconds])

  const timerRingCaption = useMemo(() => {
    if (phase === 'prep') return tx('Prep', '準備')
    if (phase === 'speaking') return targetSeconds > 0 ? tx('Left', '残り') : tx('Elapsed', '経過')
    if (phase === 'paused') return tx('Paused', '一時停止')
    if (phase === 'finished') return tx('Done', '完了')
    return targetSeconds > 0 ? tx('Ready', '待機') : tx('Untimed', '制限なし')
  }, [phase, targetSeconds, tx])

  const progressPct = useMemo(() => {
    if (phase === 'prep') {
      return Math.min(100, Math.max(0, Math.round(((PREP_SECONDS - prepRemaining) / PREP_SECONDS) * 100)))
    }
    if (targetSeconds > 0) {
      return Math.min(100, Math.max(0, Math.round((elapsedSeconds / targetSeconds) * 100)))
    }
    if (phase === 'speaking' || phase === 'paused' || phase === 'finished') {
      return Math.min(100, Math.max(8, Math.round((elapsedSeconds / 180) * 100)))
    }
    return 0
  }, [elapsedSeconds, phase, prepRemaining, targetSeconds])

  const downloadFilename = useMemo(() => {
    const ext = extensionForAudioMime(audioMime)
    const stamp = new Date().toISOString().slice(0, 10)
    return `artico-spoken-take-${audioTakeLabel}-${stamp}.${ext}`
  }, [audioMime, audioTakeLabel])

  const signedWordPct = useMemo(() => {
    if (wordDiff.beforeWords <= 0) return 0
    return Math.round(((wordDiff.afterWords - wordDiff.beforeWords) / wordDiff.beforeWords) * 100)
  }, [wordDiff.afterWords, wordDiff.beforeWords])

  const selectedIdeaPreview = useMemo(
    () => (selectedIdea ? extractIdeaContext(selectedIdea) : null),
    [selectedIdea],
  )

  const isSessionLocked = phase === 'prep' || phase === 'speaking' || phase === 'paused'
  const checkedAuditCount = SELF_AUDIT_ITEMS.filter((item) => auditChecks[item.id]).length

  // Shared single-bar comparison diagnostics across Take 1 and active target (Refined or Take 2)
  const activeAnalysis = diffTargetText.trim().length > 0 ? diffTargetDiag : rawDiag
  const compareBase = hasDiffPair ? rawDiag : null
  const activeVague = sumMatchCounts(activeAnalysis.vaguePlaceholders)
  const activeAbsolutist = sumMatchCounts(activeAnalysis.absolutistFlags)
  const activeLong = activeAnalysis.longSentences.length
  const baseVague = compareBase ? sumMatchCounts(compareBase.vaguePlaceholders) : null
  const baseAbsolutist = compareBase ? sumMatchCounts(compareBase.absolutistFlags) : null
  const baseLong = compareBase ? compareBase.longSentences.length : null

  return (
    <section
      className="id2-spoken-studio"
      aria-label={tx('Spontaneous Spoken Studio', '即興発話スタジオ')}
    >
      <div className="id2-sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Compact Studio Header */}
      <header className="id2-studio-header">
        <div className="id2-studio-header-top">
          <h1>{tx('Spontaneous Spoken Studio', '即興発話スタジオ (Spontaneous Spoken)')}</h1>

          <div className="id2-btn-row">
            <button
              type="button"
              className={`id2-btn id2-btn-sm${historyOpen ? ' id2-btn-secondary' : ''}`}
              aria-expanded={historyOpen}
              onClick={() => setHistoryOpen((prev) => !prev)}
            >
              {tx(
                `Saved Takes (${spokenSessions.length})`,
                `保存済み履歴 (${spokenSessions.length})`,
              )}
            </button>
            <a href="#/application/ideas/lab" className="id2-btn id2-btn-ghost id2-btn-sm">
              {tx('Ideas Lab →', 'アイデア・ラボ →')}
            </a>
          </div>
        </div>
        <p className="id2-muted">
          {tx(
            'Speak from an unscripted prompt, listen back locally, and refine your phrasing side by side.',
            '台本なしで考えを声に出し、聞き返しながら隣り合わせで表現を研ぎ澄まします。',
          )}
        </p>
      </header>

      {/* =====================================================================
          ZONE 1: TOP 2-COLUMN CAPTURE CONSOLE (Zero scrolling to hit Start)
          ===================================================================== */}
      <section
        ref={captureConsoleRef}
        className="id2-spoken-console"
        aria-label={tx('Spontaneous capture console', '即興収録コンソール')}
      >
        {/* Left Column: Prompt Selector + Editable Prompt + Scaffold Pills */}
        <div className="id2-console-left">
          <div className="id2-row-between">
            <span className="id2-label">{tx('Speaking Prompt', '話すテーマ')}</span>

            <div
              className="id2-mode-switch"
              role="group"
              aria-label={tx('Prompt source', 'お題のソース')}
            >
              <button
                type="button"
                className={sourceMode === 'seed' ? 'is-active' : ''}
                aria-pressed={sourceMode === 'seed'}
                onClick={() => handleSwitchSourceMode('seed')}
              >
                {tx(`Seeds (${IDEA_STARTER_SEEDS.length})`, `シード (${IDEA_STARTER_SEEDS.length})`)}
              </button>
              <button
                type="button"
                className={sourceMode === 'idea' ? 'is-active' : ''}
                aria-pressed={sourceMode === 'idea'}
                onClick={() => handleSwitchSourceMode('idea')}
              >
                {tx(`Ideas Lab (${ideas.length})`, `ラボ (${ideas.length})`)}
              </button>
              <button
                type="button"
                className={sourceMode === 'custom' ? 'is-active' : ''}
                aria-pressed={sourceMode === 'custom'}
                onClick={() => handleSwitchSourceMode('custom')}
              >
                {tx('Custom', '自由入力')}
              </button>
            </div>
          </div>

          {sourceMode === 'seed' && (
            <div className="id2-stack-xs">
              <label className="id2-sr-only" htmlFor="id2-spoken-seed-select">
                {tx('Starter Seed', 'スターターお題')}
              </label>
              <select
                id="id2-spoken-seed-select"
                className="id2-select"
                value={selectedSeedId}
                onChange={(event) => handleSelectSeed(event.target.value)}
              >
                {IDEA_STARTER_SEEDS.map((seed) => (
                  <option key={seed.id} value={seed.id}>
                    {isJa ? `[${seed.domainLabelJa}] ${seed.title}` : `[${seed.domainLabel}] ${seed.title}`}
                  </option>
                ))}
              </select>

              {selectedSeed && (
                <details className="id2-drawer">
                  <summary>
                    {tx('Tension & counterexample hints', '緊張関係と反例のヒント')}
                  </summary>
                  <div className="id2-drawer-body" lang="en">
                    <div>
                      <strong>Tension:</strong> {selectedSeed.tension}
                    </div>
                    <div>
                      <strong>Hidden assumption:</strong> {selectedSeed.hiddenAssumptionHint}
                    </div>
                    <div>
                      <strong>Counterexample angle:</strong> {selectedSeed.counterexampleAngle}
                    </div>
                  </div>
                </details>
              )}
            </div>
          )}

          {sourceMode === 'idea' &&
            (ideas.length === 0 ? (
              <div className="id2-row-between">
                <span className="id2-muted">
                  {tx('No saved Ideas Lab threads yet.', 'アイデア・ラボの記録がまだありません。')}
                </span>
                <a href="#/application/ideas/lab" className="id2-btn id2-btn-secondary id2-btn-xs">
                  {tx('Open Ideas Lab →', 'アイデア・ラボへ →')}
                </a>
              </div>
            ) : (
              <div className="id2-stack-xs">
                <label className="id2-sr-only" htmlFor="id2-spoken-idea-select">
                  {tx('Saved Ideas Lab Thread', 'アイデア・ラボのスレッド')}
                </label>
                <select
                  id="id2-spoken-idea-select"
                  className="id2-select"
                  value={selectedIdeaId}
                  onChange={(event) => handleSelectIdea(event.target.value)}
                >
                  {ideas.map((idea) => (
                    <option key={idea.id} value={idea.id}>
                      {idea.title}
                    </option>
                  ))}
                </select>
                {selectedIdea && selectedIdeaPreview && (
                  <p className="id2-muted" lang="en">
                    <strong>{selectedIdeaPreview.stageLabel}:</strong> {selectedIdeaPreview.snippet}
                  </p>
                )}
              </div>
            ))}

          <div className="id2-field">
            <label className="id2-sr-only" htmlFor="id2-spoken-active-prompt">
              {tx('Active Speaking Prompt', '今回話すお題')}
            </label>
            <textarea
              id="id2-spoken-active-prompt"
              className="id2-textarea id2-textarea-compact"
              rows={2}
              maxLength={600}
              lang="en"
              value={promptText}
              placeholder={tx(
                'Enter a question, claim, or concept you want to explain aloud...',
                '声に出して説明・検証したい問いや主張を英語で入力...',
              )}
              onChange={(event) => setPromptText(event.target.value)}
            />
          </div>

          {/* Compact Scaffold Pills + Expandable Handholds */}
          <div className="id2-stack-xs">
            <div className="id2-row-between">
              <span className="id2-label">{tx('Optional Scaffold', '思考の足場（任意）')}</span>
              {activeScaffold && (
                <span className="id2-muted" lang="en">
                  &ldquo;{activeScaffold.trigger}&rdquo;
                </span>
              )}
            </div>

            <div className="id2-chip-row" role="group" aria-label={tx('Spoken scaffolds', '話し方の足場')}>
              {SPOKEN_SCAFFOLDS.map((scaffold) => {
                const isSelected = scaffold.id === selectedScaffoldId
                return (
                  <button
                    key={scaffold.id}
                    type="button"
                    className={`id2-chip${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedScaffoldId(scaffold.id)}
                  >
                    {isJa ? scaffold.nameJa : scaffold.name}
                  </button>
                )
              })}
            </div>

            {activeScaffold && (
              <>
                <div className="id2-scaffold-beats" lang="en">
                  {activeScaffold.beats.map((beat, idx) => (
                    <span key={beat.label} className="id2-scaffold-beat">
                      <strong>
                        {idx + 1}. {beat.label}:
                      </strong>{' '}
                      {beat.hint}
                    </span>
                  ))}
                </div>

                <details className="id2-drawer">
                  <summary>
                    {tx('Sample exchange & failure mode', '実例と陥りやすい失敗')}
                  </summary>
                  <div className="id2-drawer-body" lang="en">
                    <div>
                      <strong>Question:</strong> {activeScaffold.sampleQuestion}
                    </div>
                    <div>
                      <strong>Sample:</strong> {activeScaffold.sampleAnswer}
                    </div>
                    <div>
                      <strong>Watch for:</strong> {activeScaffold.failureMode}
                    </div>
                  </div>
                </details>
              </>
            )}
          </div>

          {takeNumber >= 2 && refinedText.trim().length > 0 && (
            <details className="id2-drawer" open>
              <summary>
                {tx(
                  'Refined notes cue (glance only, do not read aloud)',
                  '推敲メモ参照（暗読せず要点だけ確認）',
                )}
              </summary>
              <div className="id2-drawer-body">
                <p className="id2-prose-pre" lang="en">
                  {refinedText}
                </p>
              </div>
            </details>
          )}
        </div>

        {/* Right Column: Timer Ring + Duration Chips + Option Pills + Start Button */}
        <div className="id2-console-right">
          <div className="id2-row-between">
            <span className="id2-kicker">
              {takeNumber >= 2
                ? tx(`Take ${takeNumber} · Refined Delivery`, `テイク ${takeNumber} · 推敲後の発話`)
                : tx('Take 1 · Live Capture', 'テイク 1 · 即興収録')}
            </span>

            <div className="id2-badge-row">
              {isRecordingAudio && (
                <span className="id2-tag is-crimson">{tx('Recording', '録音中')}</span>
              )}
              {sttActive && (
                <span className="id2-tag is-accent">{tx('Dictating', '認識中')}</span>
              )}
            </div>
          </div>

          <div className="id2-console-timer-row">
            <div className={`id2-timer-ring ${timerRingClass}`} role="timer" aria-live="off">
              <strong>{displayedClock}</strong>
              <span>{timerRingCaption}</span>
            </div>

            <div className="id2-stack-sm">
              <div className="id2-chip-row" role="group" aria-label={tx('Duration presets', '目標時間')}>
                {DURATION_PRESETS.map((preset) => {
                  const selected = targetSeconds === preset.seconds
                  return (
                    <button
                      key={preset.seconds}
                      type="button"
                      className={`id2-chip${selected ? ' is-selected' : ''}`}
                      aria-pressed={selected}
                      disabled={isSessionLocked}
                      title={isJa ? preset.labelJa : preset.labelEn}
                      onClick={() => {
                        setTargetSeconds(preset.seconds)
                        if (phase === 'idle' || phase === 'finished') {
                          setElapsedSeconds(0)
                        }
                      }}
                    >
                      {isJa ? preset.shortJa : preset.shortEn}
                    </button>
                  )
                })}
              </div>

              <div className="id2-chip-row" role="group" aria-label={tx('Capture options', '収録オプション')}>
                <button
                  type="button"
                  className={`id2-chip${usePrepPause ? ' is-selected' : ''}`}
                  aria-pressed={usePrepPause}
                  disabled={isSessionLocked}
                  title={tx(
                    'Hold a 5-second quiet thinking pause before the timer starts',
                    '話し始める前に5秒間の静かな準備タイムを入れます',
                  )}
                  onClick={() => setUsePrepPause((prev) => !prev)}
                >
                  {tx('5s Prep', '5秒準備')}
                </button>

                {hasMediaRecorder && (
                  <button
                    type="button"
                    className={`id2-chip${recordAudioEnabled ? ' is-selected' : ''}`}
                    aria-pressed={recordAudioEnabled}
                    disabled={isSessionLocked || isAcquiringMic}
                    title={tx(
                      'Record audio locally in this browser tab for playback',
                      '聞き返し用にタブ内でローカル録音します',
                    )}
                    onClick={() => setRecordAudioEnabled((prev) => !prev)}
                  >
                    {tx('Local Mic', 'ローカル録音')}
                  </button>
                )}

                {hasSpeechRecognition && (
                  <button
                    type="button"
                    className={`id2-chip${sttEnabled ? ' is-selected' : ''}`}
                    aria-pressed={sttEnabled}
                    disabled={phase === 'prep'}
                    title={tx(
                      'Optional browser live speech-to-text in English',
                      'ブラウザ内蔵の英語ライブ文字起こし（任意）',
                    )}
                    onClick={() => {
                      const next = !sttEnabled
                      sttEnabledRef.current = next
                      setSttEnabled(next)
                      if (phaseRef.current === 'speaking') {
                        if (next) startSpeechRecognition()
                        else stopSpeechRecognition()
                      }
                    }}
                  >
                    {tx('Dictation', '自動文字起こし')}
                  </button>
                )}
              </div>
            </div>
          </div>

          <progress
            className="id2-progress-meter"
            value={progressPct}
            max={100}
            aria-hidden="true"
          />

          {/* Primary Transport Controls */}
          <div className="id2-btn-row">
            {(phase === 'idle' || phase === 'finished') && (
              <button
                type="button"
                className="id2-btn id2-btn-primary"
                disabled={isAcquiringMic}
                onClick={handleStartSession}
              >
                {isAcquiringMic
                  ? tx('Requesting Mic...', 'マイク確認中...')
                  : phase === 'finished'
                    ? tx(`Re-record Take ${takeNumber}`, `テイク${takeNumber}を録り直す`)
                    : tx(`Start Take ${takeNumber}`, `テイク${takeNumber}を開始`)}
              </button>
            )}

            {phase === 'prep' && (
              <>
                <button
                  type="button"
                  className="id2-btn id2-btn-primary"
                  onClick={handleSkipPrep}
                >
                  {tx('Speak Now', '今すぐ話す')}
                </button>
                <button type="button" className="id2-btn id2-btn-ghost" onClick={handlePause}>
                  {tx('Cancel', '中止')}
                </button>
              </>
            )}

            {phase === 'speaking' && (
              <>
                <button
                  type="button"
                  className="id2-btn id2-btn-primary"
                  onClick={() => finishSession()}
                >
                  {tx('Finish & Review', '終了して振り返る')}
                </button>
                <button type="button" className="id2-btn id2-btn-secondary" onClick={handlePause}>
                  {tx('Pause', '一時停止')}
                </button>
                {hasSpeechRecognition && sttEnabled && !sttActive && (
                  <button
                    type="button"
                    className="id2-btn id2-btn-sm"
                    onClick={startSpeechRecognition}
                  >
                    {tx('Start Dictation', '文字起こし開始')}
                  </button>
                )}
              </>
            )}

            {phase === 'paused' && (
              <>
                <button type="button" className="id2-btn id2-btn-primary" onClick={handleResume}>
                  {tx('Resume', '再開')}
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-secondary"
                  onClick={() => finishSession()}
                >
                  {tx('Finish & Review', '終了して振り返る')}
                </button>
              </>
            )}

            {(phase !== 'idle' || audioUrl || elapsedSeconds > 0 || isAcquiringMic) && (
              <button
                type="button"
                className="id2-btn id2-btn-ghost"
                onClick={() => handleResetControls(true)}
              >
                {tx('Reset', 'リセット')}
              </button>
            )}
          </div>

          {micError && (
            <p className="id2-muted" role="status">
              {micError}
            </p>
          )}
          {sttError && (
            <p className="id2-save-status is-warning" role="status">
              {sttError}
            </p>
          )}

          {audioUrl && (
            <div className="id2-audio-strip">
              <audio
                ref={audioRef}
                controls
                src={audioUrl}
                className="id2-audio-player"
                onLoadedMetadata={() => {
                  if (audioRef.current) audioRef.current.playbackRate = playbackRate
                }}
                onPlay={() => {
                  if (audioRef.current) audioRef.current.playbackRate = playbackRate
                }}
              />
              <div className="id2-chip-row" role="group" aria-label={tx('Playback speed', '再生速度')}>
                {PLAYBACK_RATES.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    className={`id2-chip${playbackRate === rate ? ' is-selected' : ''}`}
                    aria-pressed={playbackRate === rate}
                    onClick={() => handlePlaybackRate(rate)}
                  >
                    {rate === 1 ? '1.0x' : `${rate}x`}
                  </button>
                ))}
                <a
                  href={audioUrl}
                  download={downloadFilename}
                  className="id2-btn id2-btn-sm"
                >
                  {tx('Download', '保存')}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          ZONE 2: SIDE-BY-SIDE REVISION & WORD DIFF WORKBENCH
          ===================================================================== */}
      <section
        className="id2-spoken-workbench"
        aria-labelledby="id2-spoken-diff-heading"
      >
        <div className="id2-row-between">
          <div>
            <span className="id2-kicker">
              {tx('Revision & Word Diff Workbench', '推敲と単語差分ワークベンチ')}
            </span>
            <h2 id="id2-spoken-diff-heading" className="id2-subhead">
              {tx(
                'Capture Raw Thought, Cut Clutter, Compare Word by Word',
                '生の発話を記録し、余分な語を削いで差分を比較する',
              )}
            </h2>
          </div>

          {hasTake2Text && (
            <div
              className="id2-mode-switch"
              role="group"
              aria-label={tx('Comparison target', '比較対象')}
            >
              <button
                type="button"
                className={effectiveDiffMode === 'refined' ? 'is-active' : ''}
                aria-pressed={effectiveDiffMode === 'refined'}
                onClick={() => setDiffMode('refined')}
              >
                {tx('Take 1 → Refined', 'テイク1 → 推敲版')}
              </button>
              <button
                type="button"
                className={effectiveDiffMode === 'take2' ? 'is-active' : ''}
                aria-pressed={effectiveDiffMode === 'take2'}
                onClick={() => setDiffMode('take2')}
              >
                {tx('Take 1 → Take 2', 'テイク1 → テイク2')}
              </button>
            </div>
          )}
        </div>

        {/* Side-by-Side Raw & Refined Panes */}
        <div className="id2-transcript-grid">
          <div className="id2-field">
            <div className="id2-row-between">
              <label className="id2-label" htmlFor="id2-spoken-raw-textarea">
                {tx('Take 1 · Raw Capture', 'テイク1 · 生の発話')}
              </label>
              <span className="id2-muted id2-mono">
                {tx(`${rawDiag.wordCount} words`, `${rawDiag.wordCount} 語`)}
              </span>
            </div>

            {takeNumber === 1 && interimTranscript && (
              <p className="id2-muted" lang="en">
                <strong>{tx('Listening:', '認識中:')}</strong> {interimTranscript}
              </p>
            )}

            <textarea
              id="id2-spoken-raw-textarea"
              className="id2-textarea id2-textarea-tall"
              rows={6}
              maxLength={12000}
              lang="en"
              value={rawTranscript}
              placeholder={tx(
                'Transcribe your Take 1 playback, dictate live, or run a timed typing pass here...',
                'テイク1の聞き返し書き起こし、ライブ音声認識、またはタイム計測タイピングをここに入力...',
              )}
              onChange={(event) => {
                setRawTranscript(event.target.value)
                setUsedManualCapture(true)
              }}
            />
          </div>

          <div className="id2-field">
            <div className="id2-row-between">
              <label className="id2-label" htmlFor="id2-spoken-refined-textarea">
                {tx('Refined Expression', '推敲後の表現')}
              </label>
              <div className="id2-row-inline">
                <span className="id2-muted id2-mono">
                  {tx(`${refinedDiag.wordCount} words`, `${refinedDiag.wordCount} 語`)}
                </span>
                <button
                  type="button"
                  className="id2-btn id2-btn-secondary id2-btn-xs"
                  disabled={!rawTranscript.trim()}
                  onClick={handleCopyRawToRefined}
                >
                  {tx('Copy Take 1 →', 'テイク1をコピー →')}
                </button>
              </div>
            </div>

            {confirmOverwriteRevision && (
              <div className="id2-inline-confirm" role="alert">
                <span>
                  {tx(
                    'Replace your current refined version with Take 1?',
                    '推敲欄をテイク1の内容で上書きしますか？',
                  )}
                </span>
                <div className="id2-btn-row">
                  <button
                    type="button"
                    className="id2-btn id2-btn-danger id2-btn-xs"
                    onClick={handleConfirmCopyRaw}
                  >
                    {tx('Replace', '上書き')}
                  </button>
                  <button
                    type="button"
                    className="id2-btn id2-btn-xs"
                    onClick={() => setConfirmOverwriteRevision(false)}
                  >
                    {tx('Cancel', 'キャンセル')}
                  </button>
                </div>
              </div>
            )}

            <textarea
              id="id2-spoken-refined-textarea"
              className="id2-textarea id2-textarea-tall"
              rows={6}
              maxLength={12000}
              lang="en"
              value={refinedText}
              placeholder={tx(
                'Cut fillers and warm-up clauses, name the exact mechanism, and state one clear example or boundary...',
                'フィラーや前置きを削り、仕組み・具体例・適用範囲を明快な英語に整えます...',
              )}
              onChange={(event) => setRefinedText(event.target.value)}
            />
          </div>
        </div>

        {/* Take 2 Spoken Delivery Pane when active */}
        {(takeNumber >= 2 || hasTake2Text) && (
          <div className="id2-hairline-section id2-field">
            <div className="id2-row-between">
              <label className="id2-label" htmlFor="id2-spoken-take2-textarea">
                {tx(
                  `Take ${Math.max(2, takeNumber)} · Refined Spoken Delivery`,
                  `テイク${Math.max(2, takeNumber)} · 推敲後の発話記録`,
                )}
              </label>
              <span className="id2-muted id2-mono">
                {tx(`${take2Diag.wordCount} words`, `${take2Diag.wordCount} 語`)}
              </span>
            </div>

            {takeNumber >= 2 && interimTranscript && (
              <p className="id2-muted" lang="en">
                <strong>{tx('Listening:', '認識中:')}</strong> {interimTranscript}
              </p>
            )}

            <textarea
              id="id2-spoken-take2-textarea"
              className="id2-textarea"
              rows={4}
              maxLength={12000}
              lang="en"
              value={take2Transcript}
              placeholder={tx(
                'Capture your Take 2 spoken delivery here to compare directly with Take 1...',
                'テイク2の発話内容をここに記録し、テイク1との変化を比べます...',
              )}
              onChange={(event) => {
                setTake2Transcript(event.target.value)
                setUsedManualCapture(true)
              }}
            />
          </div>
        )}

        {/* ONE Shared Compact Metrics Bar */}
        <div
          className="id2-diagnostics-bar"
          aria-label={tx('Expression comparison metrics', '表現比較メトリクス')}
        >
          <div className="id2-diag-metrics">
            <span>
              {tx('Words:', '語数:')}{' '}
              <strong>
                {compareBase
                  ? `${formatDeltaBadge(compareBase.wordCount, activeAnalysis.wordCount)}${
                      wordDiff.beforeWords > 0
                        ? ` (${signedWordPct > 0 ? `+${signedWordPct}%` : `${signedWordPct}%`})`
                        : ''
                    }`
                  : activeAnalysis.wordCount}
              </strong>
            </span>
            <span>
              {tx('Fillers:', 'フィラー:')}{' '}
              <strong>
                {compareBase
                  ? formatDeltaBadge(compareBase.fillerCount, activeAnalysis.fillerCount)
                  : activeAnalysis.fillerCount}
              </strong>
            </span>
            <span>
              {tx('Long (>35w):', '長文 (>35語):')}{' '}
              <strong>
                {compareBase ? formatDeltaBadge(baseLong, activeLong) : activeLong}
              </strong>
            </span>
            <span>
              {tx('Vague terms:', '曖昧語:')}{' '}
              <strong>
                {compareBase ? formatDeltaBadge(baseVague, activeVague) : activeVague}
              </strong>
            </span>
            <span>
              {tx('Universal flags:', '断定表現:')}{' '}
              <strong>
                {compareBase
                  ? formatDeltaBadge(baseAbsolutist, activeAbsolutist)
                  : activeAbsolutist}
              </strong>
            </span>
          </div>

          {activeAnalysis.observations.length > 0 && (
            <div className="id2-diag-observations" lang="en">
              {activeAnalysis.observations.slice(0, 2).map((obs, idx) => (
                <div key={`${obs.title}-${idx}`} className="id2-diag-obs">
                  <strong>{obs.title}:</strong> {obs.detail}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Inline Word-Level Diff */}
        {hasDiffPair && (
          <div className="id2-stack-xs">
            <div className="id2-row-between">
              <span className="id2-label">
                {tx('Word-Level Revision Diff', '単語レベルの差分')}
              </span>
              <div className="id2-badge-row">
                <span className="id2-tag is-sage id2-mono">+{wordDiff.addedCount}</span>
                <span className="id2-tag is-crimson id2-mono">-{wordDiff.removedCount}</span>
              </div>
            </div>

            <div
              className="id2-diff-view"
              lang="en"
              aria-label={tx('Word-level diff between raw and refined expression', '単語レベルの差分表示')}
            >
              {wordDiff.tokens.map((token, idx) => {
                const spacer = idx > 0 ? ' ' : ''
                if (token.type === 'del') {
                  return (
                    <span key={idx}>
                      {spacer}
                      <del className="id2-diff-del">{token.value}</del>
                    </span>
                  )
                }
                if (token.type === 'add') {
                  return (
                    <span key={idx}>
                      {spacer}
                      <ins className="id2-diff-add">{token.value}</ins>
                    </span>
                  )
                }
                return (
                  <span key={idx}>
                    {spacer}
                    {token.value}
                  </span>
                )
              })}
            </div>
          </div>
        )}

        {/* Compact Self-Audit + Takeaway + Actions */}
        <div className="id2-hairline-section id2-stack-sm">
          <div className="id2-row-between">
            <span className="id2-label">{tx('Self-Audit', '自己点検')}</span>
            <span className="id2-muted id2-mono">
              {checkedAuditCount} / {SELF_AUDIT_ITEMS.length}
            </span>
          </div>

          <div className="id2-audit-strip">
            {SELF_AUDIT_ITEMS.map((item) => (
              <label key={item.id} className="id2-check-row">
                <input
                  type="checkbox"
                  checked={Boolean(auditChecks[item.id])}
                  onChange={() => handleToggleAudit(item.id)}
                />
                <span>{isJa ? item.ja : item.en}</span>
              </label>
            ))}
          </div>

          <div className="id2-field">
            <label className="id2-sr-only" htmlFor="id2-spoken-reflection">
              {tx('Takeaway note', '気づきメモ')}
            </label>
            <input
              id="id2-spoken-reflection"
              type="text"
              className="id2-input"
              maxLength={1000}
              value={reflectionNote}
              placeholder={tx(
                'Optional takeaway: what sharpened between Take 1 and your revision?',
                '任意のメモ: テイク1から推敲で何が明確になりましたか？',
              )}
              onChange={(event) => setReflectionNote(event.target.value)}
            />
          </div>

          <div className="id2-row-between">
            <div className="id2-btn-row">
              <button
                type="button"
                className="id2-btn id2-btn-primary"
                onClick={handleSaveSession}
              >
                {activeSessionId
                  ? tx('Update Saved Take', '保存済みテイクを更新')
                  : tx('Save Take', 'テイクを保存')}
              </button>
              <button
                type="button"
                className="id2-btn id2-btn-secondary"
                onClick={handleStartTake2}
              >
                {tx('Record Take 2 ↑', 'テイク2を収録 ↑')}
              </button>
              <button
                type="button"
                className="id2-btn id2-btn-ghost"
                onClick={handleRequestFreshSession}
              >
                {tx('Fresh Session', '新規セッション')}
              </button>
            </div>

            {saveFeedback && (
              <span className="id2-muted" role="status">
                {saveFeedback}
              </span>
            )}
          </div>

          {confirmFreshReset && (
            <div className="id2-inline-confirm" role="alert">
              <span>
                {tx(
                  'Clear current text panes for a fresh session? Saved sessions stay in your history.',
                  '現在の入力欄をクリアしますか？（保存済みの履歴は残ります。）',
                )}
              </span>
              <div className="id2-btn-row">
                <button
                  type="button"
                  className="id2-btn id2-btn-danger id2-btn-sm"
                  onClick={executeFreshReset}
                >
                  {tx('Clear Workspace', 'クリアする')}
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  onClick={() => setConfirmFreshReset(false)}
                >
                  {tx('Cancel', 'キャンセル')}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Collapsible Saved Sessions Drawer */}
      {historyOpen && (
        <section className="id2-card id2-stack-sm" aria-labelledby="id2-spoken-history-heading">
          <div className="id2-row-between">
            <h2 id="id2-spoken-history-heading" className="id2-subhead">
              {tx(
                `Saved Spoken Sessions (${spokenSessions.length} / ${MAX_SAVED_SESSIONS})`,
                `保存済みの発話セッション (${spokenSessions.length} / ${MAX_SAVED_SESSIONS})`,
              )}
            </h2>
            <button
              type="button"
              className="id2-btn id2-btn-ghost id2-btn-sm"
              onClick={() => setHistoryOpen(false)}
            >
              {tx('Close', '閉じる')}
            </button>
          </div>

          {spokenSessions.length === 0 ? (
            <p className="id2-muted">
              {tx(
                'No saved takes yet. Click "Save Take" above to record a session in this browser.',
                'まだ保存されたテイクはありません。「テイクを保存」を押すとここに記録されます。',
              )}
            </p>
          ) : (
            <div className="id2-history-list">
              {spokenSessions.map((session) => {
                const scaffoldObj = SPOKEN_SCAFFOLDS.find((s) => s.id === session.scaffoldId)
                const take1Words = countWords(session.take1Transcript)
                const refinedWords = countWords(session.refinedText)
                const take2Words = countWords(session.take2Transcript)
                const isConfirming = confirmDeleteId === session.id
                const isLoaded = activeSessionId === session.id

                return (
                  <article key={session.id} className="id2-history-row">
                    <div className="id2-row-start">
                      <div className="id2-stack-xs id2-min-zero">
                        <div className="id2-meta-line">
                          <span>{formatSessionDate(session.updatedAt || session.createdAt, isJa)}</span>
                          {scaffoldObj && (
                            <>
                              <span className="id2-meta-dot" aria-hidden="true">·</span>
                              <span>{isJa ? scaffoldObj.nameJa : scaffoldObj.name}</span>
                            </>
                          )}
                          <span className="id2-meta-dot" aria-hidden="true">·</span>
                          <span className="id2-mono">
                            {session.targetSeconds > 0
                              ? `${formatClock(session.durationSeconds)} / ${session.targetSeconds}s`
                              : formatClock(session.durationSeconds)}
                          </span>
                          {isLoaded && (
                            <span className="id2-tag is-accent">{tx('Loaded', '表示中')}</span>
                          )}
                        </div>
                        <p className="id2-prose-text">
                          {session.prompt ? (
                            <strong lang="en">{session.prompt}</strong>
                          ) : (
                            <strong>{tx('Untitled spoken session', '無題のセッション')}</strong>
                          )}
                        </p>
                      </div>

                      <div className="id2-btn-row">
                        <button
                          type="button"
                          className="id2-btn id2-btn-secondary id2-btn-xs"
                          onClick={() => handleLoadSavedSession(session)}
                        >
                          {tx('Load', '読み込む')}
                        </button>
                        <button
                          type="button"
                          className="id2-btn id2-btn-ghost id2-btn-xs"
                          onClick={() => setConfirmDeleteId(session.id)}
                        >
                          {tx('Delete', '削除')}
                        </button>
                      </div>
                    </div>

                    <div className="id2-diag-metrics">
                      <span>
                        {tx('Take 1:', 'テイク1:')} <strong>{take1Words}</strong>
                      </span>
                      <span>
                        {tx('Refined:', '推敲版:')} <strong>{refinedWords}</strong>
                      </span>
                      {take2Words > 0 && (
                        <span>
                          {tx('Take 2:', 'テイク2:')} <strong>{take2Words}</strong>
                        </span>
                      )}
                    </div>

                    {session.selfReflection && (
                      <p className="id2-muted">{session.selfReflection}</p>
                    )}

                    {isConfirming && (
                      <div className="id2-inline-confirm" role="alert">
                        <span>
                          {tx(
                            'Delete this saved spoken session?',
                            'このセッションを削除しますか？',
                          )}
                        </span>
                        <div className="id2-btn-row">
                          <button
                            type="button"
                            className="id2-btn id2-btn-danger id2-btn-xs"
                            onClick={() => handleConfirmDeleteSession(session.id)}
                          >
                            {tx('Delete', '削除する')}
                          </button>
                          <button
                            type="button"
                            className="id2-btn id2-btn-xs"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            {tx('Cancel', 'キャンセル')}
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </section>
      )}

      <p
        className={`id2-save-status${store?.status === 'unavailable' ? ' is-warning' : ''}`}
        role="status"
      >
        {store?.status === 'unavailable'
          ? tx(
              'Local browser storage is unavailable. Copy your text before leaving this page.',
              'ローカル保存が利用できません。ページを離れる前にテキストをコピーしてください。',
            )
          : tx(
              'Text logs save locally on this device; audio recordings stay in this browser tab until downloaded.',
              'テキスト履歴はこの端末内に保存され、録音音声はダウンロードするまでタブ内に保持されます。',
            )}
      </p>
    </section>
  )
}
