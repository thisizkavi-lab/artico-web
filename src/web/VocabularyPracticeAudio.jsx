import { useEffect, useMemo, useState } from 'react'
import Glyph from './Glyph'
import PracticeSpeedControl, { clampPracticeRate } from './social-fluency/components/practice/PracticeSpeedControl'
import { loadRecordingGroup, recordedClip, vocabularyRecordingGroup } from './recordedCourseAudio'
import { useLearnerVoiceGender } from './voicePreference'
import { createPracticePlayback, idle } from './social-fluency/lib/practicePlayback'
import { createPracticeVoice, emptyVoice } from './social-fluency/lib/practiceVoice'

const SPEED_KEY = 'artico-practice-speed:v1'
function initialRate() {
  try {
    const saved = window.localStorage.getItem(SPEED_KEY)
    const rate = Number(saved)
    return saved && Number.isFinite(rate) ? clampPracticeRate(rate) : 1
  } catch { return 1 }
}

function playbackClip(item, topic, gender) {
  const group = vocabularyRecordingGroup(topic)
  const earlier = item.fallbackTopic && item.fallbackTopic !== topic ? vocabularyRecordingGroup(item.fallbackTopic) : null
  const pick = g => {
    const clip = recordedClip(g, item.audioKey, undefined, gender)
    return clip && { audioUrl: clip.url, fallbackUrl: clip.fallbackUrl }
  }
  return pick(group) || loadRecordingGroup(group).then(async () => {
    const primary = pick(group)
    if (primary || !earlier) return primary
    return pick(earlier) || loadRecordingGroup(earlier).then(() => pick(earlier))
  })
}

function Mic() {
  return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <rect x="8.5" y="2" width="7" height="12" rx="3.5" /><path d="M5 10.5a7 7 0 0 0 14 0M12 18v4M9 22h6" />
  </svg>
}

export default function VocabularyPracticeAudio({ item, topic, ui, listenControl, paired }) {
  const [gender] = useLearnerVoiceGender()
  const [audio, setAudio] = useState(idle)
  const [voice, setVoice] = useState(emptyVoice)
  const [speed, setSpeed] = useState(initialRate)
  const [speedOpen, setSpeedOpen] = useState(false)
  const [speakingPause, setSpeakingPause] = useState(false)
  const player = useMemo(() => createPracticePlayback(
    `vocab-practice:${item.id}`, item.audioKey, setAudio, () => playbackClip(item, topic, gender)
  ), [item, topic, gender])
  const recorder = useMemo(() => createPracticeVoice(player.stop, setVoice), [player])
  useEffect(() => {
    player.configure(speed, speakingPause)
    try { window.localStorage.setItem(SPEED_KEY, speed.toFixed(2)) } catch { /* still works locally */ }
  }, [player, speed, speakingPause])
  useEffect(() => {
    function stopHidden() {
      if (document.hidden) { player.stop(); recorder.interrupt() }
    }
    function drop() { player.stop(); recorder.clear() }
    document.addEventListener('visibilitychange', stopHidden)
    window.addEventListener('pagehide', drop)
    return () => {
      document.removeEventListener('visibilitychange', stopHidden)
      window.removeEventListener('pagehide', drop)
      drop()
    }
  }, [player, recorder])

  const recording = voice.status === 'recordingVoice'
  const requesting = voice.status === 'micRequest'
  const replaying = voice.status === 'playingVoice'
  const status = audio.failed ? ui.audioUnavailable : voice.status !== 'idle' ? ui[voice.status]
    : audio.yourTurn ? ui.repeatNow : audio.mode === 'loop' ? ui.listeningLoop : audio.mode === 'listen' ? ui.playingAudio : ''
  return (
    <div className="vpr-playback">
      <div className="ip-session-audio prac-audio-row vpr-actions">
        <div ref={listenControl}>
          <button type="button" className="artico-speak ip-listen vpr-listen"
            onClick={() => { recorder.interrupt(); player.toggleListen() }}>
            <Glyph name={audio.mode === 'listen' ? 'pause' : 'play'} size={16} />
            {audio.mode === 'listen' ? ui.stopAudio : ui.listen}
          </button>
        </div>
        <button type="button" className="ip-secondary ar-loop-btn" aria-pressed={audio.mode === 'loop'}
          onClick={() => { recorder.interrupt(); player.toggleLoop() }}>
          <Glyph name={audio.mode === 'loop' ? 'pause' : 'repeat'} size={16} />
          {audio.mode === 'loop' ? ui.stopLoop : ui.shadowLoop}
        </button>
        <PracticeSpeedControl ui={ui} rate={speed} setRate={setSpeed} open={speedOpen} onOpenChange={setSpeedOpen} />
        <button type="button" className="ip-secondary prac-record" aria-pressed={recording} onClick={recorder.toggleRecord}>
          {recording ? <Glyph name="pause" size={15} /> : <Mic />}
          {requesting ? ui.cancelRecording : recording ? ui.stopRecording : ui.recordVoice}
        </button>
        {voice.hasClip && <button type="button" className="ip-secondary prac-my-voice" aria-pressed={replaying}
          disabled={requesting || recording} onClick={recorder.togglePlayback}>
          <Glyph name={replaying ? 'pause' : 'play'} size={15} />{replaying ? ui.stopAudio : ui.playMyVoice}
        </button>}
      </div>
      {audio.mode === 'loop' && <label className="vpr-loop-pause">
        <input type="checkbox" checked={speakingPause} onChange={event => setSpeakingPause(event.target.checked)} />
        {ui.pauseForMe} <span aria-hidden="true">· ×{audio.count}</span>
      </label>}
      {paired && <p className="vpr-paired">{paired}</p>}
      {status && <p className="vpr-audio-status" role="status">{status}</p>}
    </div>
  )
}
