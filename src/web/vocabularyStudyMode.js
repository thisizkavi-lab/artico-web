// These topics have an authored contextual study and an individual word bank.
export const splitVocabularyTopics = new Set(['01', '07', '09', '14'])
export const hasVocabularyStudySplit = topic => splitVocabularyTopics.has(String(topic).padStart(2, '0'))
const validTopic = /^(?:0[1-9]|[1-6]\d|7[0-8])$/
const validWordToken = /^[a-f0-9]{16}$/
export const vocabularyModeHref = (topic, mode='study', phase, word) => {
  const id=String(topic).padStart(2, '0')
  const practice = validTopic.test(id) && mode==='practice'
  const review = practice && phase === 'review'
  return '#/lesson/146/study/'+id+(practice ? '?mode=practice'+(review ? '&phase=review'+(validWordToken.test(word ?? '') ? '&word='+word : '') : '') : '')
}

// A stable compact reference to the permanent authored row, not its
// translated/display word. Two 32-bit mixes keep bookmark URLs safely ASCII.
export function vocabularyWordToken(id) {
  let a=0x811c9dc5, b=0x53aa2ad5
  for (const char of String(id)) {
    const code=char.codePointAt(0)
    a=Math.imul(a ^ code,0x01000193)
    b=Math.imul(b ^ code,0x5bd1e995)
  }
  return (a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')
}
export const vocabularyBookmarkId = (topic, itemId) => 'vocab-'+String(topic).padStart(2,'0')+'-'+vocabularyWordToken(itemId)
export function parseVocabularyBookmark(id) {
  const match=/^vocab-(0[1-9]|[1-6]\d|7[0-8])-([a-f0-9]{16})$/.exec(id ?? '')
  return match ? { topic:match[1], word:match[2] } : null
}
export const vocabularyPracticeWordToken = value => validWordToken.test(value ?? '') ? value : null
// These reviewed words have no Topic 07 or 09 audio entry of their own.
// Each uses the already-published recording under the same exact word key.
const recordedReviewTopic = {
  7: { city: 1, state: 1, 'ZIP code': 1 },
  9: { bed: 4, shower: 4 },
  73: { fit: 15 },
}
export const vocabularyReviewAudioTopic = (topic,term) =>
  Object.hasOwn(recordedReviewTopic[topic] || {},term) ? recordedReviewTopic[topic][term] : undefined
