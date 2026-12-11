export const LANGUAGE_KEY = 'artico.explanation-language.v1'
export const SUPPORT_LANGUAGE_KEY = 'artico.support-language.v1'
export const DEFAULT_SUPPORT_LANGUAGE = 'ja'
export const DEFAULT_LANGUAGE = 'ja'

export const supportLanguages = [
  { id: 'ja', label: '日本語', english: 'Japanese' },
  { id: 'ne', label: 'नेपाली', english: 'Nepali' },
  { id: 'zh', label: '中文', english: 'Chinese' },
  { id: 'ko', label: '한국어', english: 'Korean' },
]

export const languages = [
  ...supportLanguages,
  { id: 'en', label: 'English', english: 'English' },
]

export const isSupportLanguage = (value) =>
  supportLanguages.some((item) => item.id === value)

export const isLanguage = (value) =>
  value === 'en' || isSupportLanguage(value)

export const getSupportLanguageOption = (value) =>
  supportLanguages.find((item) => item.id === value) ?? supportLanguages[0]

export function readSupportLanguage(storage) {
  try {
    const saved = storage.getItem(SUPPORT_LANGUAGE_KEY)
    if (isSupportLanguage(saved)) return saved
    const active = storage.getItem(LANGUAGE_KEY)
    if (isSupportLanguage(active)) return active
    return DEFAULT_SUPPORT_LANGUAGE
  } catch {
    return DEFAULT_SUPPORT_LANGUAGE
  }
}

export function readLanguage(storage) {
  try {
    const value = storage.getItem(LANGUAGE_KEY)
    if (isLanguage(value)) return value
    return readSupportLanguage(storage)
  } catch {
    return DEFAULT_LANGUAGE
  }
}

export function translate(messages, key, values = {}) {
  return (messages[key] ?? key ?? '').replace(
    /\{(\w+)\}/g,
    (match, name) => values[name] ?? match,
  )
}
