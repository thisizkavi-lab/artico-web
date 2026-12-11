import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import {
  IDEAS_BASE,
  IDEAS_LESSONS,
  ideasPartForLesson,
  ideasPath,
} from './curriculum/index'
import { formatTimestamp, getIdeasVideo } from './videoRegistry'
import {
  getClearThoughtFunction,
  getConceptualDistinction,
} from './languageData'
import {
  analyzeExpressionSurface,
  computeWordDiff,
  countWords,
} from './clarityDiagnostics'
import IdeasVideoPlayer from './IdeasVideoPlayer'
import IdeasLabWidget from './IdeasLabWidgets'

const PLAYBACK_RATES = [0.85, 1, 1.25]

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function pickSupportedAudioMime() {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return ''
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ]
  for (const candidate of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(candidate)) return candidate
    } catch {
      // Continue probing fallback codecs.
    }
  }
  return ''
}

function extensionForMime(mimeType) {
  if (!mimeType) return 'webm'
  if (mimeType.includes('mp4') || mimeType.includes('m4a')) return 'm4a'
  if (mimeType.includes('ogg')) return 'ogg'
  if (mimeType.includes('wav')) return 'wav'
  return 'webm'
}

function InlineSpeakingToolkit({ taskId, targetSeconds, tx }) {
  const initialSeconds = Math.max(15, Math.floor(Number(targetSeconds) || 60))

  const [remainingSec, setRemainingSec] = useState(initialSeconds)
  const [timerRunning, setTimerRunning] = useState(false)

  const [recordingState, setRecordingState] = useState('idle') // idle | requesting | recording | ready
  const [recordElapsedSec, setRecordElapsedSec] = useState(0)
  const [audioUrl, setAudioUrl] = useState('')
  const [audioExt, setAudioExt] = useState('webm')
  const [playbackRate, setPlaybackRate] = useState(1)
  const [micError, setMicError] = useState('')

  const mediaRecorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const audioUrlRef = useRef('')
  const audioElRef = useRef(null)
  const sessionEpochRef = useRef(0)

  const canRecord =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'

  const stopStreamTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop()
        } catch {
          // Ignore already-stopped media tracks.
        }
      })
      streamRef.current = null
    }
  }, [])

  const revokeCurrentAudio = useCallback(() => {
    if (audioUrlRef.current) {
      try {
        URL.revokeObjectURL(audioUrlRef.current)
      } catch {
        // Ignore revoke errors in constrained environments.
      }
      audioUrlRef.current = ''
    }
    setAudioUrl('')
  }, [])

  const cleanupRecorderAndAudio = useCallback(() => {
    sessionEpochRef.current += 1
    const recorder = mediaRecorderRef.current
    mediaRecorderRef.current = null
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.ondataavailable = null
        recorder.onstop = null
        recorder.onerror = null
        recorder.stop()
      } catch {
        // Ignore stop errors during cleanup.
      }
    }
    stopStreamTracks()
    chunksRef.current = []
    revokeCurrentAudio()
    setRecordingState('idle')
    setRecordElapsedSec(0)
    setMicError('')
  }, [revokeCurrentAudio, stopStreamTracks])

  useEffect(() => {
    setRemainingSec(initialSeconds)
    setTimerRunning(false)
    setPlaybackRate(1)
    cleanupRecorderAndAudio()
    return () => {
      cleanupRecorderAndAudio()
    }
  }, [taskId, initialSeconds, cleanupRecorderAndAudio])

  useEffect(() => {
    if (!timerRunning) return undefined
    const intervalId = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(intervalId)
  }, [timerRunning])

  useEffect(() => {
    if (recordingState !== 'recording') return undefined
    const intervalId = window.setInterval(() => {
      setRecordElapsedSec((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(intervalId)
  }, [recordingState])

  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.playbackRate = playbackRate
    }
  }, [playbackRate, audioUrl])

  const handleToggleTimer = () => {
    if (remainingSec <= 0) {
      setRemainingSec(initialSeconds)
      setTimerRunning(true)
      return
    }
    setTimerRunning((prev) => !prev)
  }

  const handleResetTimer = () => {
    setTimerRunning(false)
    setRemainingSec(initialSeconds)
  }

  const handleStartRecording = async () => {
    if (!canRecord || recordingState === 'recording' || recordingState === 'requesting') return
    setMicError('')
    setRecordingState('requesting')
    const currentEpoch = sessionEpochRef.current

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

      if (sessionEpochRef.current !== currentEpoch) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      revokeCurrentAudio()
      stopStreamTracks()
      streamRef.current = stream
      chunksRef.current = []

      const preferredMime = pickSupportedAudioMime()
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream)

      mediaRecorderRef.current = recorder
      setRecordElapsedSec(0)

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      recorder.onerror = () => {
        stopStreamTracks()
        mediaRecorderRef.current = null
        if (sessionEpochRef.current === currentEpoch) {
          setRecordingState('idle')
          setMicError(
            tx(
              'Audio capture was interrupted. Try again or speak with the timer.',
              '音声録音が中断されました。もう一度試すか、タイマーを使って練習してください。',
            ),
          )
        }
      }

      recorder.onstop = () => {
        stopStreamTracks()
        mediaRecorderRef.current = null
        if (sessionEpochRef.current !== currentEpoch) return
        const resolvedMime = recorder.mimeType || preferredMime || 'audio/webm'
        const blob = new Blob(chunksRef.current, { type: resolvedMime })
        chunksRef.current = []
        if (blob.size > 0) {
          const nextUrl = URL.createObjectURL(blob)
          audioUrlRef.current = nextUrl
          setAudioUrl(nextUrl)
          setAudioExt(extensionForMime(resolvedMime))
          setRecordingState('ready')
        } else {
          setRecordingState('idle')
        }
      }

      recorder.start()
      setRecordingState('recording')
    } catch (error) {
      stopStreamTracks()
      if (sessionEpochRef.current !== currentEpoch) return
      setRecordingState('idle')
      const denied =
        error && (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError')
      setMicError(
        denied
          ? tx(
              'Microphone permission was denied. Allow mic access or speak with the timer.',
              'マイクへのアクセスが許可されませんでした。ブラウザ設定を確認するかタイマーをお使いください。',
            )
          : tx(
              'Microphone unavailable on this device. Speak with the timer and jot notes below.',
              'この端末でマイクを起動できませんでした。タイマーを使って声に出し、下にメモを残せます。',
            ),
      )
    }
  }

  const handleStopRecording = () => {
    const recorder = mediaRecorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.stop()
      } catch {
        stopStreamTracks()
        setRecordingState('idle')
      }
    }
  }

  const handleDiscardRecording = () => {
    revokeCurrentAudio()
    setRecordElapsedSec(0)
    setRecordingState('idle')
    setMicError('')
  }

  const clockClass = timerRunning ? 'is-live' : remainingSec === 0 ? 'is-done' : ''

  return (
    <section
      className="id2-speak-bar"
      aria-label={tx('Speaking timer and local voice recorder', 'スピーキングタイマーと音声録音')}
    >
      <div className="id2-speak-bar-main">
        <div className="id2-speak-timer-cluster">
          <span
            className={`id2-speak-clock ${clockClass}`}
            role="timer"
            aria-live="off"
          >
            {formatClock(remainingSec)}
          </span>
          <span className="id2-muted">
            {tx(`Target ${initialSeconds}s`, `目安 ${initialSeconds}秒`)}
          </span>

          <button
            type="button"
            className="id2-btn id2-btn-primary id2-btn-sm"
            onClick={handleToggleTimer}
          >
            {timerRunning
              ? tx('Pause', '一時停止')
              : remainingSec === 0
                ? tx('Restart', 'もう一度')
                : remainingSec < initialSeconds
                  ? tx('Resume', '再開')
                  : tx('Start Timer', 'タイマー開始')}
          </button>

          {(timerRunning || remainingSec < initialSeconds) && (
            <button
              type="button"
              className="id2-btn id2-btn-ghost id2-btn-sm"
              onClick={handleResetTimer}
            >
              {tx('Reset', 'リセット')}
            </button>
          )}
        </div>

        <div className="id2-btn-row">
          {canRecord &&
            (recordingState !== 'recording' ? (
              <button
                type="button"
                className="id2-btn id2-btn-secondary id2-btn-sm"
                onClick={handleStartRecording}
                disabled={recordingState === 'requesting'}
              >
                {recordingState === 'requesting'
                  ? tx('Mic...', '確認中...')
                  : audioUrl
                    ? tx('Re-record', '再録音')
                    : tx('Record Voice', '音声を録音')}
              </button>
            ) : (
              <button
                type="button"
                className="id2-btn id2-btn-danger id2-btn-sm"
                onClick={handleStopRecording}
              >
                {tx(`Stop (${formatClock(recordElapsedSec)})`, `停止 (${formatClock(recordElapsedSec)})`)}
              </button>
            ))}

          <a href={`#${IDEAS_BASE}/speak`} className="id2-btn id2-btn-ghost id2-btn-sm">
            {tx('Spoken Studio →', '即興発話スタジオ →')}
          </a>
        </div>
      </div>

      {remainingSec === 0 && (
        <p className="id2-muted" role="status">
          {tx(
            'Target time reached. Finish your current sentence cleanly.',
            '目安時間に到達しました。今の文を落ち着いて言い切って終えましょう。',
          )}
        </p>
      )}

      {audioUrl && recordingState !== 'recording' && (
        <div className="id2-audio-strip">
          <audio
            ref={audioElRef}
            controls
            src={audioUrl}
            className="id2-audio-player"
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = playbackRate
            }}
            onPlay={(e) => {
              e.currentTarget.playbackRate = playbackRate
            }}
          />
          <div className="id2-chip-row" role="group" aria-label={tx('Playback speed', '再生速度')}>
            {PLAYBACK_RATES.map((rate) => (
              <button
                key={rate}
                type="button"
                className={`id2-chip${playbackRate === rate ? ' is-selected' : ''}`}
                aria-pressed={playbackRate === rate}
                onClick={() => setPlaybackRate(rate)}
              >
                {rate}x
              </button>
            ))}
          </div>
          <a
            href={audioUrl}
            download={`artico-ideas-take.${audioExt}`}
            className="id2-btn id2-btn-sm"
          >
            {tx('Download', '保存')}
          </a>
          <button
            type="button"
            className="id2-btn id2-btn-ghost id2-btn-sm"
            onClick={handleDiscardRecording}
          >
            {tx('Clear', '消去')}
          </button>
        </div>
      )}

      {micError && (
        <p className="id2-save-status is-warning" role="alert">
          {micError}
        </p>
      )}
    </section>
  )
}

export default function IdeasLessonStudio({ lesson, mode, taskId, store }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = useCallback((en, ja) => (isJa ? ja : en), [isJa])

  const storeState = store?.state || {}
  const storeChange = store?.change
  const storeStatus = store?.status || 'saved'

  const lessonId = lesson?.id || ''
  const isPractice = mode === 'practice'

  const isAlreadyVisited = Boolean(lessonId && storeState.visitedLessons?.[lessonId])
  useEffect(() => {
    if (!lessonId || typeof storeChange !== 'function' || isAlreadyVisited) return
    storeChange((prev) => {
      if (prev.visitedLessons?.[lessonId]) return prev
      return {
        ...prev,
        visitedLessons: {
          ...(prev.visitedLessons || {}),
          [lessonId]: true,
        },
      }
    })
  }, [lessonId, isAlreadyVisited, storeChange])

  const part = useMemo(() => (lessonId ? ideasPartForLesson(lessonId) : null), [lessonId])

  const { prevLesson, nextLesson } = useMemo(() => {
    const idx = IDEAS_LESSONS.findIndex((item) => item.id === lessonId)
    return {
      prevLesson: idx > 0 ? IDEAS_LESSONS[idx - 1] : null,
      nextLesson: idx >= 0 && idx < IDEAS_LESSONS.length - 1 ? IDEAS_LESSONS[idx + 1] : null,
    }
  }, [lessonId])

  const videos = useMemo(() => {
    if (!Array.isArray(lesson?.videoIds)) return []
    return lesson.videoIds.map((id) => getIdeasVideo(id)).filter(Boolean)
  }, [lesson?.videoIds])

  const languageFunctions = useMemo(() => {
    if (!Array.isArray(lesson?.languageFunctionIds)) return []
    return lesson.languageFunctionIds.map((id) => getClearThoughtFunction(id)).filter(Boolean)
  }, [lesson?.languageFunctionIds])

  const distinctions = useMemo(() => {
    if (!Array.isArray(lesson?.distinctionIds)) return []
    return lesson.distinctionIds.map((id) => getConceptualDistinction(id)).filter(Boolean)
  }, [lesson?.distinctionIds])

  const tasks = useMemo(() => (Array.isArray(lesson?.tasks) ? lesson.tasks : []), [lesson?.tasks])

  const activeTask = useMemo(() => {
    if (tasks.length === 0) return null
    return tasks.find((t) => t.id === taskId) || tasks[0]
  }, [tasks, taskId])

  const activeTaskIndex = useMemo(() => {
    if (!activeTask) return -1
    return tasks.findIndex((t) => t.id === activeTask.id)
  }, [tasks, activeTask])

  const nextTaskInLesson =
    activeTaskIndex >= 0 && activeTaskIndex < tasks.length - 1 ? tasks[activeTaskIndex + 1] : null

  const [selectedVideoId, setSelectedVideoId] = useState(() => videos[0]?.id || '')
  const [openSteps, setOpenSteps] = useState({ 0: true })
  const [surfaceTarget, setSurfaceTarget] = useState('draft')
  const [showWordDiff, setShowWordDiff] = useState(true)

  useEffect(() => {
    setSelectedVideoId(videos[0]?.id || '')
    setOpenSteps({ 0: true })
  }, [lessonId, videos])

  useEffect(() => {
    setSurfaceTarget('draft')
    setShowWordDiff(true)
  }, [activeTask?.id])

  const activeVideo = useMemo(() => {
    if (videos.length === 0) return null
    return videos.find((v) => v.id === selectedVideoId) || videos[0]
  }, [videos, selectedVideoId])

  const activeTaskId = activeTask?.id || ''
  const draftText = activeTaskId ? storeState.drafts?.[activeTaskId] || '' : ''
  const revisionText = activeTaskId ? storeState.revisions?.[activeTaskId] || '' : ''
  const reflectionText = activeTaskId ? storeState.reflections?.[activeTaskId] || '' : ''
  const isTaskCompleted = Boolean(activeTaskId && storeState.completed?.[activeTaskId])

  const completedInLesson = useMemo(
    () => tasks.filter((task) => Boolean(storeState.completed?.[task.id])).length,
    [tasks, storeState.completed],
  )

  const effectiveSurfaceTarget =
    surfaceTarget === 'revision' && revisionText.trim().length > 0 ? 'revision' : 'draft'

  const surfaceText = effectiveSurfaceTarget === 'revision' ? revisionText : draftText
  const surfaceReport = useMemo(() => analyzeExpressionSurface(surfaceText), [surfaceText])
  const scopingSignalTotal = useMemo(
    () => (surfaceReport.scopingSignals || []).reduce((sum, item) => sum + (item.count || 0), 0),
    [surfaceReport],
  )

  const wordDiff = useMemo(() => {
    if (!draftText.trim() || !revisionText.trim()) return null
    return computeWordDiff(draftText, revisionText)
  }, [draftText, revisionText])

  const handleToggleWatchedVideo = useCallback(
    (videoId) => {
      if (!videoId || typeof storeChange !== 'function') return
      storeChange((prev) => {
        const nextWatched = { ...(prev.watchedVideos || {}) }
        if (nextWatched[videoId]) {
          delete nextWatched[videoId]
        } else {
          nextWatched[videoId] = true
        }
        return {
          ...prev,
          watchedVideos: nextWatched,
        }
      })
    },
    [storeChange],
  )

  const handleUpdateTextMap = useCallback(
    (field, key, value) => {
      if (!key || typeof storeChange !== 'function') return
      storeChange((prev) => ({
        ...prev,
        [field]: {
          ...(prev[field] || {}),
          [key]: value,
        },
      }))
    },
    [storeChange],
  )

  const handleToggleCheck = useCallback(
    (checkKey) => {
      if (!checkKey || typeof storeChange !== 'function') return
      storeChange((prev) => {
        const nextChecks = { ...(prev.checks || {}) }
        if (nextChecks[checkKey]) {
          delete nextChecks[checkKey]
        } else {
          nextChecks[checkKey] = true
        }
        return {
          ...prev,
          checks: nextChecks,
        }
      })
    },
    [storeChange],
  )

  const handleToggleCompleted = useCallback(() => {
    if (!activeTaskId || typeof storeChange !== 'function') return
    storeChange((prev) => {
      const nextCompleted = { ...(prev.completed || {}) }
      if (nextCompleted[activeTaskId]) {
        delete nextCompleted[activeTaskId]
      } else {
        nextCompleted[activeTaskId] = true
      }
      return {
        ...prev,
        completed: nextCompleted,
      }
    })
  }, [activeTaskId, storeChange])

  const handleToggleStep = (index) => {
    setOpenSteps((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  if (!lesson) {
    return (
      <section className="id2-empty-state" aria-label={tx('Lesson unavailable', 'レッスンが見つかりません')}>
        <h3>{tx('Lesson not found', '指定されたレッスンが見つかりませんでした')}</h3>
        <p>
          {tx(
            'Return to the curriculum to choose one of the 30 lessons in Ideas & Expression.',
            'カリキュラム一覧に戻って、全30レッスンから学びたいテーマを選んでください。',
          )}
        </p>
        <a href={`#${IDEAS_BASE}`} className="id2-btn id2-btn-primary">
          {tx('Curriculum', 'カリキュラムへ')}
        </a>
      </section>
    )
  }

  const principles = Array.isArray(lesson.principles) ? lesson.principles : []
  const beforeAfter = lesson.beforeAfter || null
  const steps = Array.isArray(beforeAfter?.steps) ? beforeAfter.steps : []
  const frames = Array.isArray(lesson.frames) ? lesson.frames : []
  const allStepsOpen = steps.length > 0 && steps.every((_, idx) => Boolean(openSteps[idx]))

  const handleToggleAllSteps = () => {
    if (allStepsOpen) {
      setOpenSteps({})
      return
    }
    const next = {}
    steps.forEach((_, idx) => {
      next[idx] = true
    })
    setOpenSteps(next)
  }

  const activeTaskChecks = Array.isArray(activeTask?.checks) ? activeTask.checks : []
  const checkedCount = activeTaskChecks.filter((_, idx) =>
    Boolean(storeState.checks?.[`${activeTaskId}-${idx}`]),
  ).length
  const workedApproaches = Array.isArray(activeTask?.workedApproaches)
    ? activeTask.workedApproaches
    : []

  const draftWords = countWords(draftText)
  const revisionWords = countWords(revisionText)

  return (
    <div className="id2-stack-lg">
      {/* Lesson Header */}
      <header className="id2-lesson-header">
        <div className="id2-row-between">
          <div className="id2-meta-line">
            <span className="id2-kicker">
              {tx(
                `Part ${lesson.partNum}${part?.title ? ` · ${part.title}` : ''}`,
                `Part ${lesson.partNum}${part?.titleJa ? ` · ${part.titleJa}` : ''}`,
              )}
            </span>
            <span className="id2-meta-dot" aria-hidden="true">·</span>
            <span>{tx(`Lesson ${lesson.id} of ${IDEAS_LESSONS.length}`, `第${Number(lesson.id)}課 / 全${IDEAS_LESSONS.length}課`)}</span>
            {lesson.estimatedMinutes && (
              <>
                <span className="id2-meta-dot" aria-hidden="true">·</span>
                <span>{tx(`${lesson.estimatedMinutes} min`, `約${lesson.estimatedMinutes}分`)}</span>
              </>
            )}
            {tasks.length > 0 && completedInLesson > 0 && (
              <>
                <span className="id2-meta-dot" aria-hidden="true">·</span>
                <span>{tx(`${completedInLesson}/${tasks.length} reviewed`, `${completedInLesson}/${tasks.length} 完了`)}</span>
              </>
            )}
          </div>

          <nav
            className="id2-mode-switch"
            aria-label={tx('Lesson mode switcher', '学習・実践モード切替')}
          >
            <a
              href={`#${ideasPath(lesson.id, 'study')}`}
              className={!isPractice ? 'is-active' : undefined}
              aria-current={!isPractice ? 'page' : undefined}
            >
              {tx('Study', '学習')}
            </a>
            <a
              href={`#${ideasPath(lesson.id, 'practice')}`}
              className={isPractice ? 'is-active' : undefined}
              aria-current={isPractice ? 'page' : undefined}
            >
              {tx(`Deliberate Practice (${tasks.length})`, `実践演習 (${tasks.length})`)}
            </a>
          </nav>
        </div>

        <h1 lang="en">{lesson.title}</h1>

        {isJa && lesson.titleJa && (
          <p className="id2-jp" lang="ja">
            {lesson.titleJa}
          </p>
        )}

        <p className="id2-lesson-goal" lang={isJa && lesson.goalJa ? 'ja' : 'en'}>
          <strong>{tx('Focus:', '目標:')}</strong>
          {isJa && lesson.goalJa ? lesson.goalJa : lesson.goal}
        </p>
      </header>

      {/* ====================================================================
          STUDY MODE
          ==================================================================== */}
      {!isPractice && (
        <div className="id2-study-stack">
          {/* Step 1: Core Framing & Principles */}
          <section aria-labelledby="id2-step-1-heading" className="id2-stack-sm">
            <div className="id2-section-head">
              <div>
                <span className="id2-overline">
                  {tx('01 · Principles', '01 · 原則と仕組み')}
                </span>
                <h2 id="id2-step-1-heading">
                  {tx('Examine the Underlying Mechanism', '思考と表現の仕組みをつかむ')}
                </h2>
              </div>
            </div>

            {lesson.intro && (
              <div className="id2-stack-xs">
                {isJa && lesson.summaryJa && (
                  <p className="id2-jp" lang="ja">
                    {lesson.summaryJa}
                  </p>
                )}
                <p className="id2-lead" lang="en">
                  {lesson.intro}
                </p>
              </div>
            )}

            {principles.length > 0 && (
              <div className="id2-principle-grid">
                {principles.map((principle, idx) => (
                  <article key={idx} className="id2-principle-card">
                    <span className="id2-overline">
                      {tx(
                        `Principle ${String(idx + 1).padStart(2, '0')}`,
                        `原則 ${String(idx + 1).padStart(2, '0')}`,
                      )}
                    </span>
                    <h3 lang="en">{principle.title}</h3>
                    <p lang="en">{principle.body}</p>

                    {(principle.scholarlyAnchor || principle.misconception) && (
                      <div className="id2-principle-notes">
                        {principle.scholarlyAnchor && (
                          <div className="id2-principle-note">
                            <strong>{tx('Research anchor:', '学術的根拠:')}</strong>{' '}
                            <span lang="en">{principle.scholarlyAnchor}</span>
                          </div>
                        )}
                        {principle.misconception && (
                          <div className="id2-principle-note is-pitfall">
                            <strong>{tx('Common pitfall:', '陥りやすい罠:')}</strong>{' '}
                            <span lang="en">{principle.misconception}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Step 2: Observe Verified Thinkers */}
          {videos.length > 0 && activeVideo && (
            <section aria-labelledby="id2-step-2-heading" className="id2-stack-sm">
              <div className="id2-section-head">
                <div>
                  <span className="id2-overline">
                    {tx('02 · Live Speech Analysis', '02 · 実例の思考観察')}
                  </span>
                  <h2 id="id2-step-2-heading">
                    {tx('Watch the Intellectual Move in Live Speech', '生の発話の中で思考の動きを観察する')}
                  </h2>
                </div>

                <a
                  href={`#${IDEAS_BASE}/thinkers?video=${encodeURIComponent(activeVideo.id)}`}
                  className="id2-btn id2-btn-secondary id2-btn-sm"
                >
                  {tx('Open in Thinkers Archive →', '思想家アーカイブで開く →')}
                </a>
              </div>

              {videos.length > 1 && (
                <div
                  className="id2-chip-row"
                  role="group"
                  aria-label={tx('Select lesson video clip', '動画クリップを選択')}
                >
                  {videos.map((video, idx) => {
                    const isSelected = video.id === activeVideo.id
                    const isWatched = Boolean(storeState.watchedVideos?.[video.id])
                    return (
                      <button
                        key={video.id}
                        type="button"
                        className={`id2-chip${isSelected ? ' is-selected' : isWatched ? ' is-correct' : ''}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedVideoId(video.id)}
                      >
                        <span lang="en">
                          {idx + 1}. {video.speaker} ({formatTimestamp(video.startSec)} -{' '}
                          {formatTimestamp(video.endSec)})
                        </span>
                        {isWatched && <span>{tx('· Studied', '· 済')}</span>}
                      </button>
                    )
                  })}
                </div>
              )}

              <IdeasVideoPlayer
                video={activeVideo}
                isWatched={Boolean(storeState.watchedVideos?.[activeVideo.id])}
                onMarkWatched={handleToggleWatchedVideo}
              />
            </section>
          )}

          {/* Step 3: Watch a Thought Transform */}
          {beforeAfter && (
            <section aria-labelledby="id2-step-3-heading" className="id2-stack-sm">
              <div className="id2-section-head">
                <div>
                  <span className="id2-overline">
                    {tx('03 · Transformation', '03 · 思考の変換プロセス')}
                  </span>
                  <h2 id="id2-step-3-heading">
                    {tx('From Unrefined Impulse to Scoped Clarity', '曖昧な思いつきから明晰な表現へ')}
                  </h2>
                </div>
              </div>

              <div className="id2-before-after">
                {beforeAfter.question && (
                  <div className="id2-ba-section">
                    <span className="id2-ba-label">
                      {tx('Question Under Examination', '検討する問い')}
                    </span>
                    <p className="id2-quote-excerpt" lang="en">
                      {beforeAfter.question}
                    </p>
                  </div>
                )}

                <div className="id2-ba-section is-weak">
                  <span className="id2-ba-label">
                    {tx('Unrefined Thought', '未整理の最初の考え')}
                  </span>
                  <p className="id2-prose-text" lang="en">
                    {beforeAfter.weak}
                  </p>
                  {beforeAfter.weakDiagnosis && (
                    <p className="id2-ba-diagnosis">
                      <strong>{tx('Why it stalls:', '弱点の診断:')}</strong>{' '}
                      <span lang="en">{beforeAfter.weakDiagnosis}</span>
                    </p>
                  )}
                </div>

                {steps.length > 0 && (
                  <div className="id2-ba-section id2-stack-sm">
                    <div className="id2-row-between">
                      <span className="id2-label">
                        {tx('Revision Moves', '変換ステップ')}
                      </span>
                      <button
                        type="button"
                        className="id2-btn id2-btn-ghost id2-btn-sm"
                        onClick={handleToggleAllSteps}
                      >
                        {allStepsOpen
                          ? tx('Collapse reasoning', '理由を閉じる')
                          : tx('Expand all reasoning', '理由をすべて開く')}
                      </button>
                    </div>

                    <div className="id2-step-list">
                      {steps.map((step, idx) => {
                        const isOpen = Boolean(openSteps[idx])
                        return (
                          <div key={idx} className="id2-step-item">
                            <button
                              type="button"
                              className="id2-step-toggle"
                              aria-expanded={isOpen}
                              onClick={() => handleToggleStep(idx)}
                            >
                              <div className="id2-step-toggle-head">
                                <strong>
                                  {tx(`Move ${idx + 1}: `, `ステップ ${idx + 1}: `)}
                                  <span lang="en">{step.name}</span>
                                </strong>
                                <span className="id2-step-toggle-action">
                                  {isOpen ? tx('Hide why', '閉じる') : tx('Why it works', '理由を見る')}
                                </span>
                              </div>
                              <span lang="en">{step.text}</span>
                            </button>

                            {isOpen && step.why && (
                              <div className="id2-step-why">
                                <strong>{tx('Why this move works:', 'この操作の意図:')}</strong>{' '}
                                <span lang="en">{step.why}</span>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div className="id2-ba-section is-strong">
                  <span className="id2-ba-label">
                    {tx('Clear, Scoped Expression', '明晰で範囲の定まった表現')}
                  </span>
                  <p className="id2-prose-text" lang="en">
                    {beforeAfter.strong}
                  </p>
                </div>

                {beforeAfter.soundnessCheck && (
                  <div className="id2-ba-section">
                    <span className="id2-ba-label">
                      {tx('Boundary & Soundness Check', '適用境界と妥当性')}
                    </span>
                    <p className="id2-prose-text" lang="en">
                      {beforeAfter.soundnessCheck}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Step 4: Interactive Thinking Lab */}
          {lesson.lab && (
            <section aria-labelledby="id2-step-4-heading" className="id2-stack-sm">
              <div className="id2-section-head">
                <div>
                  <span className="id2-overline">
                    {tx('04 · Interactive Lab', '04 · 思考の実験ラボ')}
                  </span>
                  <h2 id="id2-step-4-heading">
                    {tx('Test the Concept Directly', '自分の手で概念を検証する')}
                  </h2>
                </div>
              </div>

              <IdeasLabWidget key={lesson.id} lab={lesson.lab} />
            </section>
          )}

          {/* Step 5: Language & Conceptual Links */}
          {(frames.length > 0 || languageFunctions.length > 0 || distinctions.length > 0) && (
            <section aria-labelledby="id2-step-5-heading" className="id2-stack-sm">
              <div className="id2-section-head">
                <div>
                  <span className="id2-overline">
                    {tx('05 · Language & Distinctions', '05 · 表現と概念リンク')}
                  </span>
                  <h2 id="id2-step-5-heading">
                    {tx('Discourse Openings & Related Studio Tools', '導入表現と関連スタジオ')}
                  </h2>
                </div>
              </div>

              <div className="id2-card id2-stack">
                {frames.length > 0 && (
                  <div className="id2-stack-xs">
                    <h3 className="id2-subhead">
                      {tx('Natural Discourse Openings', '思考を運ぶ導入フレーズ')}
                    </h3>
                    <p className="id2-muted">
                      {tx(
                        'Adapt or drop any phrase so your actual claim leads.',
                        '自分の主張に合わせて言い換えるか、不要なら省いて自然な英語で述べてください。',
                      )}
                    </p>
                    <ul className="id2-frames-list">
                      {frames.map((frame, idx) => (
                        <li key={idx} lang="en">
                          {frame}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {languageFunctions.length > 0 && (
                  <div className={frames.length > 0 ? 'id2-hairline-section id2-stack-xs' : 'id2-stack-xs'}>
                    <span className="id2-label">
                      {tx('Related Discourse Functions', '関連する思考・表現機能')}
                    </span>
                    <div className="id2-chip-row">
                      {languageFunctions.map((fn) => (
                        <a
                          key={fn.id}
                          href={`#${IDEAS_BASE}/language?fn=${encodeURIComponent(fn.id)}`}
                          className="id2-chip"
                        >
                          <span className="id2-mono">{String(fn.num).padStart(2, '0')}</span>
                          <span lang="en">{fn.title}</span>
                          {isJa && fn.titleJa && <span lang="ja">({fn.titleJa})</span>}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {distinctions.length > 0 && (
                  <div
                    className={
                      frames.length > 0 || languageFunctions.length > 0
                        ? 'id2-hairline-section id2-stack-xs'
                        : 'id2-stack-xs'
                    }
                  >
                    <span className="id2-label">
                      {tx('Related Conceptual Distinctions', '関連する概念的区別')}
                    </span>
                    <div className="id2-chip-row">
                      {distinctions.map((dist) => (
                        <a
                          key={dist.id}
                          href={`#${IDEAS_BASE}/language?tab=distinctions&dist=${encodeURIComponent(dist.id)}`}
                          className="id2-chip"
                        >
                          <span lang="en">
                            {dist.left} vs. {dist.right}
                          </span>
                          {isJa && dist.leftJa && dist.rightJa && (
                            <span lang="ja">
                              ({dist.leftJa} / {dist.rightJa})
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Lesson Footer */}
          <footer className="id2-lesson-footer" aria-label={tx('Lesson navigation', 'レッスン移動')}>
            <div className="id2-btn-row">
              <a
                href={`#${ideasPath(lesson.id, 'practice')}`}
                className="id2-btn id2-btn-primary"
              >
                {tx('Start Deliberate Practice →', '実践演習へ進む →')}
              </a>
              <a
                href={`#${IDEAS_BASE}/lab`}
                className="id2-btn id2-btn-secondary"
              >
                {tx('Ideas Laboratory', 'アイデア・ラボ')}
              </a>
            </div>

            <div className="id2-btn-row">
              {prevLesson && (
                <a
                  href={`#${ideasPath(prevLesson.id, 'study')}`}
                  className="id2-btn id2-btn-wrap"
                  title={prevLesson.title}
                >
                  {tx(`← Lesson ${prevLesson.id}`, `← 第${Number(prevLesson.id)}課`)}
                </a>
              )}
              {nextLesson ? (
                <a
                  href={`#${ideasPath(nextLesson.id, 'study')}`}
                  className="id2-btn id2-btn-wrap"
                  title={nextLesson.title}
                >
                  {tx(`Lesson ${nextLesson.id} →`, `第${Number(nextLesson.id)}課 →`)}
                </a>
              ) : (
                <a href={`#${IDEAS_BASE}`} className="id2-btn">
                  {tx('Curriculum →', 'カリキュラムへ →')}
                </a>
              )}
            </div>
          </footer>
        </div>
      )}

      {/* ====================================================================
          PRACTICE MODE
          ==================================================================== */}
      {isPractice && (
        <div className="id2-stack">
          {/* Task Selector Tabs */}
          {tasks.length > 0 && (
            <nav
              className="id2-task-tabs"
              aria-label={tx('Lesson practice tasks', '実践タスクの選択')}
            >
              {tasks.map((task, idx) => {
                const isActive = activeTask?.id === task.id
                const isDone = Boolean(storeState.completed?.[task.id])
                const kindLabel =
                  task.kind === 'speak'
                    ? tx(`Speak ${task.seconds || 60}s`, `話す ${task.seconds || 60}秒`)
                    : tx('Write', '書く')
                return (
                  <a
                    key={task.id}
                    href={`#${ideasPath(lesson.id, 'practice', task.id)}`}
                    className={`id2-task-tab${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="id2-mono">
                      {tx(`Task ${idx + 1}`, `演習 ${idx + 1}`)}
                    </span>
                    <span className="id2-muted">({kindLabel})</span>
                    <span lang="en">{task.title}</span>
                    {isDone && <span className="id2-tag is-sage">{tx('Done', '済')}</span>}
                  </a>
                )
              })}
            </nav>
          )}

          {/* Active Deliberate Practice Workspace */}
          {activeTask ? (
            <section
              className="id2-practice-panel"
              aria-labelledby={`id2-task-heading-${activeTask.id}`}
            >
              <div className="id2-stack-xs">
                <div className="id2-meta-line">
                  <span className="id2-kicker">
                    {activeTask.kind === 'speak'
                      ? tx(`Speaking · ${activeTask.seconds || 60}s`, `スピーキング · ${activeTask.seconds || 60}秒`)
                      : tx('Writing', 'ライティング')}
                  </span>
                  {isTaskCompleted && (
                    <>
                      <span className="id2-meta-dot" aria-hidden="true">·</span>
                      <span>{tx('Reviewed', '振り返り済み')}</span>
                    </>
                  )}
                </div>

                <h2
                  id={`id2-task-heading-${activeTask.id}`}
                  className="id2-task-title"
                  lang="en"
                >
                  {activeTask.title}
                </h2>

                <p className="id2-lead" lang="en">
                  {activeTask.prompt}
                </p>

                {activeTask.starting && (
                  <details key={`starting-${activeTask.id}`} className="id2-drawer">
                    <summary>
                      {tx('Optional starting angle', '考え始めるためのヒント（任意）')}
                    </summary>
                    <div className="id2-drawer-body">
                      <p className="id2-quote-excerpt" lang="en">
                        {activeTask.starting}
                      </p>
                    </div>
                  </details>
                )}
              </div>

              {/* Sleek 1-Row Speaking Bar for Speak Tasks */}
              {activeTask.kind === 'speak' && (
                <InlineSpeakingToolkit
                  taskId={activeTask.id}
                  targetSeconds={activeTask.seconds || 60}
                  tx={tx}
                />
              )}

              {/* 1. First Attempt Draft */}
              <div className="id2-field">
                <div className="id2-row-between">
                  <label htmlFor={`id2-draft-${activeTask.id}`} className="id2-label">
                    {activeTask.kind === 'speak'
                      ? tx(
                          '1. First Attempt (Spoken Notes or Transcript)',
                          '1. 最初の試み（話した内容のメモ・書き起こし）',
                        )
                      : tx('1. First Attempt', '1. 最初の下書き')}
                  </label>
                  <span className="id2-muted id2-mono">
                    {tx(`${draftWords} words`, `${draftWords} 語`)}
                  </span>
                </div>
                <textarea
                  id={`id2-draft-${activeTask.id}`}
                  className="id2-textarea"
                  rows={5}
                  lang="en"
                  value={draftText}
                  onChange={(e) => handleUpdateTextMap('drafts', activeTask.id, e.target.value)}
                  placeholder={
                    activeTask.kind === 'speak'
                      ? tx(
                          'Capture what you actually said aloud, pauses and rough edges included...',
                          '声に出して話した内容をそのまま書き留めてください...',
                        )
                      : tx(
                          'Write a candid first pass in English before tightening...',
                          'まずは整えすぎず、今の考えを英語でそのまま書き出してみてください...',
                        )
                  }
                />
              </div>

              {/* Compact Surface Metrics Line */}
              <div
                className="id2-diagnostics-bar"
                aria-label={tx('Expression metrics', '表現メトリクス')}
              >
                <div className="id2-row-between">
                  <div className="id2-diag-metrics">
                    <span>
                      {tx('Words:', '語数:')} <strong>{surfaceReport.wordCount}</strong>
                    </span>
                    <span>
                      {tx('Sentences:', '文数:')} <strong>{surfaceReport.sentenceCount}</strong>
                    </span>
                    <span>
                      {tx('Avg / sentence:', '平均語数/文:')}{' '}
                      <strong>{surfaceReport.avgSentenceWords}</strong>
                    </span>
                    <span>
                      {tx('Scoping markers:', '条件・範囲表現:')}{' '}
                      <strong>{scopingSignalTotal}</strong>
                    </span>
                    <span>
                      {tx('Fillers:', 'フィラー:')} <strong>{surfaceReport.fillerCount}</strong>
                    </span>
                  </div>

                  {revisionText.trim().length > 0 && (
                    <div className="id2-chip-row" role="group" aria-label={tx('Inspect text', '対象テキスト')}>
                      <button
                        type="button"
                        className={`id2-chip${effectiveSurfaceTarget === 'draft' ? ' is-selected' : ''}`}
                        aria-pressed={effectiveSurfaceTarget === 'draft'}
                        onClick={() => setSurfaceTarget('draft')}
                      >
                        {tx('Draft', '下書き')}
                      </button>
                      <button
                        type="button"
                        className={`id2-chip${effectiveSurfaceTarget === 'revision' ? ' is-selected' : ''}`}
                        aria-pressed={effectiveSurfaceTarget === 'revision'}
                        onClick={() => setSurfaceTarget('revision')}
                      >
                        {tx('Revision', '推敲版')}
                      </button>
                    </div>
                  )}
                </div>

                {surfaceReport.observations.length > 0 && (
                  <div className="id2-diag-observations">
                    {surfaceReport.observations.map((obs, idx) => (
                      <div key={idx} className="id2-diag-obs">
                        <strong lang="en">{obs.title}:</strong>{' '}
                        <span lang="en">{obs.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Self-Audit Checklist */}
              {activeTaskChecks.length > 0 && (
                <div className="id2-stack-xs">
                  <div className="id2-row-between">
                    <span className="id2-label">
                      {tx('2. Self-Audit Checklist', '2. 自己点検チェック')}
                    </span>
                    <span className="id2-muted id2-mono">
                      {tx(
                        `${checkedCount} / ${activeTaskChecks.length}`,
                        `${checkedCount} / ${activeTaskChecks.length}`,
                      )}
                    </span>
                  </div>

                  <div className="id2-check-list">
                    {activeTaskChecks.map((checkItem, idx) => {
                      const checkKey = `${activeTask.id}-${idx}`
                      const isChecked = Boolean(storeState.checks?.[checkKey])
                      return (
                        <label key={checkKey} className="id2-check-row">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleCheck(checkKey)}
                          />
                          <span lang="en">{checkItem}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* 3. Revised Expression */}
              <div className="id2-field">
                <div className="id2-row-between">
                  <label htmlFor={`id2-revision-${activeTask.id}`} className="id2-label">
                    {tx('3. Revised Expression', '3. 推敲後の表現')}
                  </label>
                  <span className="id2-muted id2-mono">
                    {tx(`${revisionWords} words`, `${revisionWords} 語`)}
                  </span>
                </div>
                <textarea
                  id={`id2-revision-${activeTask.id}`}
                  className="id2-textarea"
                  rows={5}
                  lang="en"
                  value={revisionText}
                  onChange={(e) => handleUpdateTextMap('revisions', activeTask.id, e.target.value)}
                  placeholder={tx(
                    'Tighten your claim, cut warm-up clutter, and state the exact scope...',
                    '自己点検を踏まえて、余分な前置きを削り、範囲と根拠が明確な文に整えます...',
                  )}
                />
              </div>

              {/* Live Draft → Revision Word Diff */}
              {wordDiff && (
                <div className="id2-stack-xs">
                  <div className="id2-row-between">
                    <div className="id2-badge-row">
                      <span className="id2-label">
                        {tx('Draft → Revision Diff', '下書き → 推敲版の差分')}
                      </span>
                      <span className="id2-tag is-sage id2-mono">
                        +{wordDiff.addedCount}
                      </span>
                      <span className="id2-tag is-crimson id2-mono">
                        -{wordDiff.removedCount}
                      </span>
                      <span className="id2-muted id2-mono">
                        {wordDiff.deltaWords < 0
                          ? tx(
                              `${wordDiff.deltaWords} words (${wordDiff.compressionPct}% tighter)`,
                              `${wordDiff.deltaWords} 語 (${wordDiff.compressionPct}% 短縮)`,
                            )
                          : wordDiff.deltaWords > 0
                            ? tx(`+${wordDiff.deltaWords} words`, `+${wordDiff.deltaWords} 語`)
                            : tx('0 word delta', '語数変化なし')}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="id2-btn id2-btn-ghost id2-btn-sm"
                      aria-expanded={showWordDiff}
                      onClick={() => setShowWordDiff((prev) => !prev)}
                    >
                      {showWordDiff ? tx('Hide diff', '閉じる') : tx('Show diff', '差分を表示')}
                    </button>
                  </div>

                  {showWordDiff && (
                    <div
                      className="id2-diff-view"
                      lang="en"
                      aria-label={tx('Word-level comparison from draft to revision', '単語レベルの差分')}
                    >
                      {wordDiff.tokens.map((token, idx) => (
                        <span key={idx}>
                          {idx > 0 ? ' ' : ''}
                          {token.type === 'add' ? (
                            <ins className="id2-diff-add">{token.value}</ins>
                          ) : token.type === 'del' ? (
                            <del className="id2-diff-del">{token.value}</del>
                          ) : (
                            token.value
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 4. Reflection */}
              <div className="id2-field">
                <label htmlFor={`id2-reflection-${activeTask.id}`} className="id2-label">
                  {tx('4. What Changed in Your Thinking?', '4. 思考の変化メモ')}
                </label>
                <textarea
                  id={`id2-reflection-${activeTask.id}`}
                  className="id2-textarea id2-textarea-compact"
                  rows={2}
                  value={reflectionText}
                  onChange={(e) => handleUpdateTextMap('reflections', activeTask.id, e.target.value)}
                  placeholder={tx(
                    'Note any hidden assumption surfaced or boundary clarified...',
                    '気づいた前提や明確になった境界条件を短く記録します...',
                  )}
                />
              </div>

              {/* Worked Approaches Drawer */}
              {workedApproaches.length > 0 && (
                <details key={`worked-${activeTask.id}`} className="id2-drawer">
                  <summary>
                    {tx(
                      `Compare ${workedApproaches.length} worked approaches`,
                      `${workedApproaches.length}通りの解答アプローチを比較する`,
                    )}
                  </summary>
                  <div className="id2-drawer-body">
                    <div className="id2-worked-grid">
                      {workedApproaches.map((approach, idx) => (
                        <article key={idx} className="id2-worked-card">
                          <strong lang="en">{approach.label}</strong>
                          <p lang="en">{approach.text}</p>
                          {approach.note && <small lang="en">{approach.note}</small>}
                        </article>
                      ))}
                    </div>
                  </div>
                </details>
              )}

              {/* Action Row */}
              <div className="id2-hairline-section id2-row-between">
                <div className="id2-btn-row">
                  <button
                    type="button"
                    className={`id2-btn ${isTaskCompleted ? 'id2-btn-secondary' : 'id2-btn-primary'}`}
                    aria-pressed={isTaskCompleted}
                    onClick={handleToggleCompleted}
                  >
                    {isTaskCompleted
                      ? tx('Reviewed (Undo)', '振り返り済み（解除）')
                      : tx('Mark as Reviewed', '振り返り済みにする')}
                  </button>

                  {nextTaskInLesson && (
                    <a
                      href={`#${ideasPath(lesson.id, 'practice', nextTaskInLesson.id)}`}
                      className="id2-btn"
                    >
                      {tx('Next Task →', '次の演習へ →')}
                    </a>
                  )}
                </div>

                <span
                  className={`id2-save-status${storeStatus === 'unavailable' ? ' is-warning' : ''}`}
                  role="status"
                >
                  {storeStatus === 'unavailable'
                    ? tx(
                        'Browser storage unavailable; copy notes before leaving.',
                        'ローカル保存が利用できません。離れる前にコピーしてください。',
                      )
                    : tx('Saved locally in this browser.', 'このブラウザ内に自動保存されます。')}
                </span>
              </div>
            </section>
          ) : (
            <section className="id2-empty-state">
              <h3>{tx('No practice tasks configured for this lesson.', '実践タスクが登録されていません。')}</h3>
              <a href={`#${ideasPath(lesson.id, 'study')}`} className="id2-btn id2-btn-primary">
                {tx('Return to Study', '学習へ戻る')}
              </a>
            </section>
          )}

          {/* Practice Bottom Navigation */}
          <footer
            className="id2-lesson-footer"
            aria-label={tx('Practice navigation', '実践ナビゲーション')}
          >
            <div className="id2-btn-row">
              <a href={`#${ideasPath(lesson.id, 'study')}`} className="id2-btn">
                {tx('← Study', '← 学習へ戻る')}
              </a>
              <a href={`#${IDEAS_BASE}/lab`} className="id2-btn id2-btn-secondary">
                {tx('Ideas Laboratory', 'アイデア・ラボ')}
              </a>
            </div>

            <div className="id2-btn-row">
              {nextLesson ? (
                <a
                  href={`#${ideasPath(nextLesson.id, 'study')}`}
                  className="id2-btn id2-btn-primary id2-btn-wrap"
                  title={nextLesson.title}
                >
                  {tx(`Next: Lesson ${nextLesson.id} →`, `次へ: 第${Number(nextLesson.id)}課 →`)}
                </a>
              ) : (
                <a href={`#${IDEAS_BASE}`} className="id2-btn id2-btn-primary">
                  {tx('Curriculum →', 'カリキュラムへ →')}
                </a>
              )}
            </div>
          </footer>
        </div>
      )}
    </div>
  )
}
