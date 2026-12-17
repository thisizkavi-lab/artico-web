// Topic 01 only. No general vocabulary player changes and no network voices.
const NO_SINGLE_REGIONAL_FLAG = new Set(['eh', 'nc'])
const NON_SPEECH_VOICE = /\b(?:albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|hysterical|deranged)\b/i
const NATURAL_VOICE = /\b(?:premium|enhanced|natural|neural)\b/i
// Web Speech does not expose gender. Match only known female US voices,
// or explicit gender labels, rather than inferring from accent or quality.
const KNOWN_FEMALE_US = /\b(?:allison|aria|ava|flo|jenny|nora|samantha|susan|zoe|zira)\b/i
const FEMALE_MARKER = /\bfemale\b/i
const MALE_MARKER = /\bmale\b/i

export function atlasFlagCode(id, kind) {
  return /^[a-z]{2}$/.test(id) &&
    ['member', 'observer', 'territory', 'associated', 'other'].includes(kind) &&
    !NO_SINGLE_REGIONAL_FLAG.has(id) ? id : ''
}

export function chooseAtlasVoice(voices) {
  const candidates = Array.from(voices || []).filter(voice => {
    const identity = [voice.name,voice.voiceURI].filter(Boolean).join(' ')
    return voice.localService === true &&
      /^en[-_]US$/i.test(voice.lang || '') &&
      !NON_SPEECH_VOICE.test(identity) && !MALE_MARKER.test(identity) &&
      (KNOWN_FEMALE_US.test(identity) || FEMALE_MARKER.test(identity))
  })
  const score = voice => {
    const identity = [voice.name,voice.voiceURI].filter(Boolean).join(' ')
    return (NATURAL_VOICE.test(identity) ? 100 : 0) +
      (/\bsamantha\b/i.test(identity) ? 20 : 0) +
      (voice.default ? 4 : 0)
  }
  return candidates.sort((a, b) => score(b) - score(a))[0] ?? null
}

export function atlasSpokenName(place) {
  return place.name.replace(/\s*\/\s*/g, '. ')
}
