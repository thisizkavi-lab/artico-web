// Exact original audio keys for legacy entries whose visible term was split or
// normalized after recording. The audio retains the original lexical variants.
const families = {
  4: [
    ['eat breakfast','have breakfast'],
    ['eat lunch','have lunch'],
    ['eat dinner','have dinner'],
    ['do the dishes','wash the dishes'],
    ['drink tea or coffee','have tea or coffee'],
    ['check your emails','check email'],
  ],
  8: [
    ['be on the fence','on the fence','sit on the fence'],
    ['cold feet','get cold feet'],
    ['have a heart of gold','heart of gold'],
  ],
}
const exactAliases = {
  3:Object.fromEntries(['Always','Usually','Often','Sometimes','Rarely / seldom','Never'].map(key=>[key.toLowerCase(),key])),
}

export function vocabularyArtworkKey(term,topic) {
  const variants=families[topic]?.find(group=>group.includes(term))
  return variants ? variants.join(' / ') : term
}

export function vocabularyIsLiteralIdiomArt(term,topic) {
  return topic===8 && [
    'be on the fence / on the fence / sit on the fence','cold feet / get cold feet',
    'have a heart of gold / heart of gold','let the cat out of the bag',
    'face the music','piece of cake','head over heels','pain in the neck',
    'pulling your leg','hear something on the grapevine','hit the nail on the head',
    'on the ball','take something with a pinch of salt','spill the beans',
  ].includes(vocabularyArtworkKey(term,topic))
}

export function vocabularyReviewedAudio(term,topic) {
  const key=vocabularyArtworkKey(term,topic)
  if(key!==term) return { key,topic }
  const recorded=exactAliases[topic]?.[term]
  if(recorded) return {key:recorded,topic}
  if(topic===11 && term==='do the dishes') return {key:'do the dishes / wash the dishes',topic:4}
  if(topic===73 && term==='percentages') return {key:'percentages / percentage / percent',topic:2}
  return null
}

// These drawings are fine as metaphors but don't provide a reliable prompt
// for the sense taught in an actual recall card.
const textFirst = {
  6:new Set(['brilliant','fantastic','horrible']),
  12:new Set(['monkey wrench']),
  18:new Set(['secretive','dishonest','arrogant','brave']),
  19:new Set(['depressed','moods']),
}
export function vocabularyIsTextFirstArt(term,topic) {
  return vocabularyIsLiteralIdiomArt(term,topic) || Boolean(textFirst[topic]?.has(term))
}
