export const LANGUAGE_KEY = 'artico.explanation-language.v1'
export const SUPPORT_LANGUAGE_KEY = 'artico.support-language.v1'
export const GEO_LANGUAGE_KEY = 'artico.geo-language.v1'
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

export const COUNTRY_TO_LANGUAGE = {
  JP: 'ja',
  NP: 'ne',
  KR: 'ko',
  CN: 'zh',
  TW: 'zh',
  HK: 'zh',
  MO: 'zh',
}

export const TIMEZONE_TO_LANGUAGE = {
  'Asia/Tokyo': 'ja',
  'Asia/Kathmandu': 'ne',
  'Asia/Katmandu': 'ne',
  'Asia/Seoul': 'ko',
  'Asia/Taipei': 'zh',
  'Asia/Hong_Kong': 'zh',
  'Asia/Macau': 'zh',
  'Asia/Macao': 'zh',
  'Asia/Shanghai': 'zh',
  'Asia/Chongqing': 'zh',
  'Asia/Chungking': 'zh',
  'Asia/Harbin': 'zh',
  'Asia/Urumqi': 'zh',
  'Asia/Kashgar': 'zh',
}

export const isSupportLanguage = (value) =>
  supportLanguages.some((item) => item.id === value)

export const isLanguage = (value) =>
  value === 'en' || isSupportLanguage(value)

export const getSupportLanguageOption = (value) =>
  supportLanguages.find((item) => item.id === value) ?? supportLanguages[0]

export function languageFromCountry(countryCode) {
  if (typeof countryCode !== 'string') return null
  const code = countryCode.trim().toUpperCase()
  if (!/^[A-Z]{2}$/.test(code)) return null
  return COUNTRY_TO_LANGUAGE[code] ?? 'en'
}

export function languageFromTimeZone(timeZone) {
  if (typeof timeZone !== 'string' || !timeZone.trim()) return null
  return TIMEZONE_TO_LANGUAGE[timeZone.trim()] ?? null
}

export function languageFromBrowserLanguages(langList, { supportOnly = false } = {}) {
  const raw = Array.isArray(langList)
    ? langList
    : typeof langList === 'string'
      ? langList.split(',').map((part) => part.split(';')[0].trim())
      : []
  for (const entry of raw) {
    if (typeof entry !== 'string') continue
    const primary = entry.trim().toLowerCase().split(/[-_]/)[0]
    if (isSupportLanguage(primary)) return primary
    if (!supportOnly && primary === 'en') return 'en'
  }
  return null
}

export function detectGeoLanguage({ country, timeZone, browserLanguages } = {}) {
  const code = typeof country === 'string' ? country.trim().toUpperCase() : ''
  if (/^[A-Z]{2}$/.test(code)) {
    if (COUNTRY_TO_LANGUAGE[code]) return COUNTRY_TO_LANGUAGE[code]
    // Outside Japan/Nepal/Korea/Greater China: honor browser support language if set, else English.
    return languageFromBrowserLanguages(browserLanguages, { supportOnly: true }) ?? 'en'
  }
  const fromTz = languageFromTimeZone(timeZone)
  if (fromTz) return fromTz
  const fromBrowser = languageFromBrowserLanguages(browserLanguages)
  if (fromBrowser) return fromBrowser
  return DEFAULT_LANGUAGE
}

export function hasSavedLanguageChoice(storage) {
  try {
    return (
      isLanguage(storage.getItem(LANGUAGE_KEY)) ||
      isSupportLanguage(storage.getItem(SUPPORT_LANGUAGE_KEY))
    )
  } catch {
    return false
  }
}

export function readCachedGeoLanguage(storage) {
  try {
    const cached = storage.getItem(GEO_LANGUAGE_KEY)
    return isLanguage(cached) ? cached : null
  } catch {
    return null
  }
}

export function readSupportLanguage(storage, fallback = DEFAULT_SUPPORT_LANGUAGE) {
  const safeFallback = isSupportLanguage(fallback) ? fallback : DEFAULT_SUPPORT_LANGUAGE
  try {
    const saved = storage.getItem(SUPPORT_LANGUAGE_KEY)
    if (isSupportLanguage(saved)) return saved
    const active = storage.getItem(LANGUAGE_KEY)
    if (isSupportLanguage(active)) return active
    const cachedGeo = readCachedGeoLanguage(storage)
    if (isSupportLanguage(cachedGeo)) return cachedGeo
    return safeFallback
  } catch {
    return safeFallback
  }
}

export function readLanguage(storage, fallback = DEFAULT_LANGUAGE) {
  const safeFallback = isLanguage(fallback) ? fallback : DEFAULT_LANGUAGE
  try {
    const value = storage.getItem(LANGUAGE_KEY)
    if (isLanguage(value)) return value
    const savedSupport = storage.getItem(SUPPORT_LANGUAGE_KEY)
    if (isSupportLanguage(savedSupport)) return savedSupport
    const cachedGeo = readCachedGeoLanguage(storage)
    if (cachedGeo) return cachedGeo
    return safeFallback
  } catch {
    return safeFallback
  }
}

export function translate(messages, key, values = {}) {
  return (messages[key] ?? key ?? '').replace(
    /\{(\w+)\}/g,
    (match, name) => values[name] ?? match,
  )
}
