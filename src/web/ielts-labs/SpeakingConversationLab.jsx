/**
 * Speaking Conversation Lab
 * Conversational IELTS Speaking studio featuring:
 * - Synthesized multi-accent model/examiner audio playback on clean light surface
 * - Dual-Angle Band 8+ Illustrative Comparison (proving no single memorised script exists)
 * - Optional interactive Contrastive Stress Shifter (for prosody unit)
 * - Nation 4/3/2 Fluency Escalator countdown + on-device MediaRecorder self-playback
 */

import React, { useEffect, useRef, useState } from 'react'

function fmtTimer(sec) {
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function SpeakingConversationLab({ lab }) {
  const [angleIdx, setAngleIdx] = useState(0)
  const [stressIdx, setStressIdx] = useState(0)

  const rounds = lab.escalatorRounds || [120, 90, 60]
  const [roundIdx, setRoundIdx] = useState(0)
  const [remaining, setRemaining] = useState(rounds[0])
  const [timerRunning, setTimerRunning] = useState(false)

  const recorderRef = useRef(null)
  const streamRef = useRef(null)
  const urlRef = useRef(null)
  const [recStatus, setRecStatus] = useState('idle')
  const [recUrl, setRecUrl] = useState(null)
  const [recError, setRecError] = useState('')
  const [selfAudit, setSelfAudit] = useState({})

  useEffect(() => {
    setRemaining(rounds[roundIdx])
    setTimerRunning(false)
  }, [roundIdx])

  useEffect(() => {
    if (!timerRunning) return
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setTimerRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [timerRunning])

  useEffect(() => {
    return () => {
      if (recorderRef.current) {
        recorderRef.current.onstop = null
        if (recorderRef.current.state === 'recording') recorderRef.current.stop()
      }
      streamRef.current?.getTracks().forEach((t) => t.stop())
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    }
  }, [])

  const startRecording = async () => {
    setRecError('')
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setRecError('Browser recording is unavailable here. Practise aloud with the fluency timer above.')
      return
    }
    setRecStatus('requesting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const rec = new MediaRecorder(stream)
      const chunks = []
      recorderRef.current = rec
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data)
      }
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        if (urlRef.current) URL.revokeObjectURL(urlRef.current)
        const blobUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
        urlRef.current = blobUrl
        setRecUrl(blobUrl)
        setRecStatus('ready')
      }
      rec.start()
      setRecStatus('recording')
    } catch {
      streamRef.current?.getTracks().forEach((t) => t.stop())
      setRecError('Microphone permission was declined. You can still rehearse aloud with the fluency timer.')
      setRecStatus('idle')
    }
  }

  const stopRecording = () => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
  }

  const angle = lab.angles?.[angleIdx]

  return (
    <section className="il-lab il-lab-speaking" aria-label={lab.title}>
      <header className="il-lab-head">
        <div>
          <div className="il-lab-kicker">Speaking Studio</div>
          <h4 className="il-lab-title">{lab.title}</h4>
          <p className="il-lab-subtitle">{lab.subtitle}</p>
        </div>
        <span className="il-provenance-pill">Human-examiner format · local audio</span>
      </header>

      <div className="il-lab-body">
        {lab.audioClips?.length > 0 && (
          <div className="il-audio-stack">
            {lab.audioClips.map((clip) => (
              <div key={clip.src} className="il-audio-console">
                <div className="il-audio-top">
                  <div className="il-audio-meta">
                    <strong>{clip.label}</strong>
                    <span>{clip.voices}</span>
                  </div>
                </div>
                <audio
                  controls
                  preload="metadata"
                  className="il-native-audio"
                  src={`${import.meta.env.BASE_URL}${clip.src}`}
                />
              </div>
            ))}
          </div>
        )}

        {lab.promptCard && (
          <div className="il-note-strip il-note-strip-top">
            <strong>{lab.promptCard.heading}:</strong> {lab.promptCard.text}
            {lab.promptCard.bullets && (
              <ul className="il-note-list">
                {lab.promptCard.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {lab.stressLab && (
          <div className="il-angle-box">
            <div className="il-angle-label">Contrastive Stress Shifter</div>
            <p className="il-stress-intro">
              Select any word below to shift nuclear stress and see how the implied contrast changes:
            </p>
            <div className="il-stress-grid" role="group" aria-label="Select stressed word">
              {lab.stressLab.words.map((w, i) => (
                <button
                  key={i}
                  type="button"
                  className={`il-stress-word ${stressIdx === i ? 'il-stressed' : ''}`}
                  aria-pressed={stressIdx === i}
                  onClick={() => setStressIdx(i)}
                >
                  {w.word}
                </button>
              ))}
            </div>
            <p className="il-spoken-annot-item il-stress-meaning">
              <strong>Implied meaning:</strong> {lab.stressLab.words[stressIdx]?.meaning}
            </p>
          </div>
        )}

        {lab.angles?.length > 0 && (
          <div>
            <div className="il-tabs" role="group" aria-label="Compare distinct speaking angles">
              {lab.angles.map((a, idx) => (
                <button
                  key={a.label}
                  type="button"
                  aria-pressed={angleIdx === idx}
                  className={`il-tab ${angleIdx === idx ? 'il-active' : ''}`}
                  onClick={() => setAngleIdx(idx)}
                >
                  {a.label}
                </button>
              ))}
            </div>
            {angle && (
              <div className="il-angle-box">
                <div className="il-angle-label">{angle.strategyTitle}</div>
                {angle.keywordNotes && (
                  <p className="il-angle-notes">
                    <strong>12-word prep notes:</strong> {angle.keywordNotes}
                  </p>
                )}
                <p className="il-spoken-script">{angle.response}</p>
                <div className="il-spoken-annot">
                  {angle.annotations.map((ann, idx) => (
                    <div key={idx} className="il-spoken-annot-item">
                      <span className="il-criterion-tag">{ann.code}</span>
                      <strong>{ann.feature}:</strong> {ann.note}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="il-escalator-bar">
          <div>
            <strong className="il-escalator-title">Fluency Escalator (Nation 4/3/2 Method)</strong>
            <span className="il-escalator-sub">
              Deliver your answer clearly, then compress the same ideas into shorter rounds to smooth clause transitions.
            </span>
            <div className="il-chip-row il-escalator-rounds">
              {rounds.map((sec, idx) => (
                <button
                  key={sec}
                  type="button"
                  aria-pressed={roundIdx === idx}
                  className={`il-chip ${roundIdx === idx ? 'il-active' : ''}`}
                  onClick={() => setRoundIdx(idx)}
                >
                  Round {idx + 1} ({fmtTimer(sec)})
                </button>
              ))}
            </div>
          </div>

          <div className="il-escalator-clock">
            <span className="il-timer-readout" role="timer" aria-label="Fluency countdown">
              {fmtTimer(remaining)}
            </span>
            <button
              type="button"
              className="il-btn"
              onClick={() => {
                if (remaining === 0) setRemaining(rounds[roundIdx])
                setTimerRunning((v) => !v)
              }}
            >
              {timerRunning ? 'Pause' : remaining === 0 ? 'Restart' : 'Start timer'}
            </button>
          </div>
        </div>

        <div className="il-rec-row">
          <button
            type="button"
            className="il-btn il-btn-secondary"
            disabled={recStatus === 'requesting'}
            onClick={recStatus === 'recording' ? stopRecording : startRecording}
          >
            {recStatus === 'recording'
              ? 'Stop local recording'
              : recStatus === 'requesting'
              ? 'Waiting for microphone…'
              : recUrl
              ? 'Record another take'
              : 'Record take on this device'}
          </button>
          <span className="il-rec-note">
            {recStatus === 'recording'
              ? 'Recording locally (never uploaded).'
              : 'Optional self-check. Audio stays in your browser.'}
          </span>
        </div>
        {recError && <div className="il-audit-alert" role="alert">{recError}</div>}
        {recUrl && <audio controls src={recUrl} className="il-rec-playback" />}

        {lab.selfAudit?.length > 0 && (
          <div className="il-checklist">
            <strong className="il-checklist-heading">
              Self-review against the four IELTS Speaking criteria:
            </strong>
            {lab.selfAudit.map((item, idx) => (
              <label key={idx} className="il-check-item">
                <input
                  type="checkbox"
                  checked={Boolean(selfAudit[idx])}
                  onChange={(e) => setSelfAudit((prev) => ({ ...prev, [idx]: e.target.checked }))}
                />
                <span>
                  <span className="il-criterion-tag">{item.code}</span>
                  {item.check}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
