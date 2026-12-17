import organized from './vocabularyOrganized.json'
import japaneseGroups from './vocabularyGroupJapanese.json'
import { vocabularyGroupJapanese, vocabularyJapanese } from './vocabularySupport'
import { vocabularyStudyGroupLabels } from './vocabularyStudyGroupLabels'
import { numberGroups } from './vocabularyLesson02'
import { vocabularyIntroGloss } from './vocabularyIntroGlosses'
import { vocabularyCoreGloss } from './vocabularyCoreGlosses'
import { timeStudyGloss } from './vocabularyTimeSupport'
import { vocabularyEditorialGloss, vocabularyEditorialNote } from './vocabularyEditorialGloss'
export { vocabularyEditorialGloss, vocabularyEditorialNote } from './vocabularyEditorialGloss'

const organizedById = new Map(organized.lessons.map(topic => [topic.sourceLesson, topic]))
const supportIndex = { ne: 0, zh: 1, ko: 2 }
const countriesGroupTitles = {
  'country-names': ['Country names', '国名'],
  nationalities: ['Nationalities', '国籍'],
  'places-and-origins': ['Places and origins', '場所と出身地'],
  'where-you-are-from': ['Talking about where you are from', '出身地について話す'],
}
const numberGroupTitles = Object.fromEntries([
  ...numberGroups.map(group => [group.id, [group.en, group.ja]]),
  ['more-numbers', ['More numbers from the word list', '単語リストのその他の数字']],
])

export { vocabularyTopicTitle } from './vocabularyTopicTitles'

export function vocabularyStudyGroupTitle(topic, index, lang) {
  topic = Number(topic)
  const custom = topic === 1 ? countriesGroupTitles : topic === 2 ? numberGroupTitles : null
  const group = custom
    ? (typeof index === 'number' ? Object.keys(custom)[index] : index)
    : (typeof index === 'string' ? index.replace(/^group-/, '') : index)
  if (custom && !Object.hasOwn(custom, group)) return null
  if (lang === 'en') return custom?.[group]?.[0] ?? organizedById.get(topic)?.groups[group]?.title ?? null
  if (lang === 'ja') {
    return custom?.[group]?.[1]
      || japaneseGroups[topic]?.[group]
      || vocabularyGroupJapanese(topic,group)
      || null
  }
  return vocabularyStudyGroupLabels[topic]?.[group]?.[supportIndex[lang]] ?? null
}

export function vocabularyStudyGloss(term, topic, lang, japaneseOverride) {
  topic = Number(topic)
  if (typeof term !== 'string' || !term) return null
  const reviewed = vocabularyEditorialGloss(term, topic, lang)
  if (reviewed) return reviewed
  if (lang === 'ja' && japaneseOverride) return japaneseOverride
  const key = term.replace(/[‘’]/g,"'")
  const corrected=topic===3 ? timeStudyGloss(key,lang) : null
  if(corrected) return corrected
  if (lang === 'ja') return vocabularyIntroGloss(key,topic,'ja') || vocabularyJapanese(term,topic) || null
  return vocabularyIntroGloss(key,topic,supportIndex[lang])
    ?? vocabularyCoreGloss(key,topic,supportIndex[lang])
}
