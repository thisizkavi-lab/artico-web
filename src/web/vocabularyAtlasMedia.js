// Topic 01 only. No general vocabulary player changes and no network voices.
const NO_SINGLE_REGIONAL_FLAG = new Set(['eh', 'nc'])
const NON_SPEECH_VOICE = /\b(?:albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|hysterical|deranged)\b/i
const NATURAL_VOICE = /\b(?:premium|enhanced|natural|neural)\b/i
const KNOWN_CLEAR = /\b(?:alex|ava|daniel|moira|nathan|reed|samantha|serena|tessa|zoe)\b/i

export function atlasFlagCode(id, kind) {
  return /^[a-z]{2}$/.test(id) &&
    ['member', 'observer', 'territory', 'associated', 'other'].includes(kind) &&
    !NO_SINGLE_REGIONAL_FLAG.has(id) ? id : ''
}

export function chooseAtlasVoice(voices) {
  const candidates = Array.from(voices || []).filter(voice =>
    voice.localService === true &&
    /^en(?:[-_]|$)/i.test(voice.lang || '') &&
    !NON_SPEECH_VOICE.test(voice.name))
  const score = voice =>
    (NATURAL_VOICE.test(voice.name) ? 100 : 0) +
    (/^en[-_]US$/i.test(voice.lang) ? 23 : 0) +
    (KNOWN_CLEAR.test(voice.name) ? 15 : 0) +
    (voice.default ? 4 : 0)
  return candidates.sort((a, b) => score(b) - score(a))[0] ?? null
}

export function atlasSpokenName(place) {
  return place.name.replace(/\s*\/\s*/g, '. ')
}
