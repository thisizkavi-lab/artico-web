import { AUDIO_TIMINGS_V2 } from './data/audioTimingsV2.js'

// The recording generator stores each scripted speaking turn under sp-study-N.
// Never invent sentence timestamps inside a long recorded turn.
export function speakingTurns(lab) {
  const timings = AUDIO_TIMINGS_V2[lab.audio]?.lines || {}
  return (lab.audioScript || []).map((line, index) => {
    const time = timings['sp-study-' + index]
    return { ...line, id: 'sp-study-' + index, start: time?.start ?? null, end: time?.end ?? null }
  })
}

export function turnAtTime(turns, time) {
  if (!turns.length) return -1
  let index = 0
  for (let i = 0; i < turns.length; i++) {
    if (turns[i].start != null && time >= turns[i].start) index = i
  }
  return index
}

export function isTurnSpeaking(turn, time) {
  return Boolean(turn && turn.start != null && turn.end != null && time >= turn.start && time < turn.end)
}

export function formatStudioTime(seconds) {
  const n = Math.max(0, Math.floor(Number(seconds) || 0))
  return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
}

export function speakerSide(speaker) {
  return /examiner|coach/i.test(speaker || '') ? 'left' : 'right'
}

export function answerOnly(sample) {
  return (sample || '').split(/\n\n\[Rubric audit:/)[0].trim()
}

export function exampleForTurn(lab, turn) {
  if (!turn) return null
  return (lab.examples || []).find(example => example.band8 === turn.text) ||
    (lab.reframes || []).find(example => example.band8 === turn.text || example.question === turn.text) || null
}
