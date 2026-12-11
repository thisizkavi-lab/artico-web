import { useLanguage } from './Language'
import { translate } from './locale'
import practice from './locales/foundationPractice'
import planning from './locales/foundationPlanning'
import twisters from './locales/foundationTwisters'

export function useFoundationLanguage() {
  const { activeLanguage: language, t: shared } = useLanguage()
  const sections = [practice[language], planning[language], twisters[language]]
  const t = (key, values) => {
    const dictionary = sections.find(messages => messages && Object.hasOwn(messages, key))
    return dictionary ? translate(dictionary, key, values) : shared(key, values)
  }
  return { language, t }
}

export function foundationCopy(copy, language, t) {
  return copy[language] ?? Object.fromEntries(
    Object.entries(copy.en).map(([key, value]) => [key, t(value)]),
  )
}
