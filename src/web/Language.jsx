import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import ja from './locales/ja'
import supportNavigation from './locales/supportNavigation'
import {
  DEFAULT_LANGUAGE,
  DEFAULT_SUPPORT_LANGUAGE,
  GEO_LANGUAGE_KEY,
  LANGUAGE_KEY,
  SUPPORT_LANGUAGE_KEY,
  detectGeoLanguage,
  getSupportLanguageOption,
  hasSavedLanguageChoice,
  isLanguage,
  isSupportLanguage,
  languageFromBrowserLanguages,
  readCachedGeoLanguage,
  readLanguage,
  readSupportLanguage,
  supportLanguages,
  translate,
} from './locale'
import { languageFonts } from './languageFonts'
import './language.css'

const LanguageContext = createContext({
  language: DEFAULT_LANGUAGE,
  activeLanguage: DEFAULT_LANGUAGE,
  supportLanguage: DEFAULT_SUPPORT_LANGUAGE,
  setLanguage: () => {},
  setSupportLanguage: () => {},
  persistent: true,
  t: (key) => key,
})

function safeStorage() {
  return { getItem: (key) => window.localStorage.getItem(key) }
}

function detectClientInitialLanguages() {
  if (typeof window === 'undefined') {
    return { active: DEFAULT_LANGUAGE, support: DEFAULT_SUPPORT_LANGUAGE }
  }
  let timeZone = ''
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    timeZone = ''
  }
  const browserLanguages =
    (Array.isArray(navigator?.languages) && navigator.languages.length
      ? navigator.languages
      : navigator?.language
        ? [navigator.language]
        : [])
  const active = detectGeoLanguage({ timeZone, browserLanguages })
  const support = isSupportLanguage(active)
    ? active
    : (languageFromBrowserLanguages(browserLanguages, { supportOnly: true }) ?? DEFAULT_SUPPORT_LANGUAGE)
  return { active, support }
}

export function LanguageProvider({ children }) {
  const initialHints = useMemo(() => detectClientInitialLanguages(), [])
  const manualChoiceRef = useRef(false)
  const [supportLanguage, setSupportLanguageState] = useState(() =>
    readSupportLanguage(safeStorage(), initialHints.support),
  )
  const [activeLanguage, setActiveLanguageState] = useState(() =>
    readLanguage(safeStorage(), initialHints.active),
  )
  const [persistent, setPersistent] = useState(true)

  const chooseLanguage = useCallback((value) => {
    if (!isLanguage(value)) return
    manualChoiceRef.current = true
    setActiveLanguageState(value)
    if (isSupportLanguage(value)) {
      setSupportLanguageState(value)
    }
    try {
      window.localStorage.setItem(LANGUAGE_KEY, value)
      if (isSupportLanguage(value)) {
        window.localStorage.setItem(SUPPORT_LANGUAGE_KEY, value)
      }
      setPersistent(true)
    } catch {
      setPersistent(false)
    }
  }, [])

  const chooseSupportLanguage = useCallback((value) => {
    if (!isSupportLanguage(value)) return
    manualChoiceRef.current = true
    setSupportLanguageState(value)
    setActiveLanguageState(value)
    try {
      window.localStorage.setItem(SUPPORT_LANGUAGE_KEY, value)
      window.localStorage.setItem(LANGUAGE_KEY, value)
      setPersistent(true)
    } catch {
      setPersistent(false)
    }
  }, [])

  // First-visit Vercel IP geo-detection: resolves exact country (JP -> ja, NP -> ne,
  // KR -> ko, TW/HK/MO/CN -> zh, others -> browser match or en) when the user has not
  // manually picked a language yet. Cached in localStorage so subsequent loads are 0ms.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (import.meta.env?.MODE === 'ios') return undefined
    if (manualChoiceRef.current) return undefined
    const storage = safeStorage()
    if (hasSavedLanguageChoice(storage) || readCachedGeoLanguage(storage)) return undefined

    let cancelled = false
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    const timer = window.setTimeout(() => controller?.abort(), 2500)

    fetch('/api/artico/geo', {
      method: 'GET',
      credentials: 'same-origin',
      signal: controller?.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || manualChoiceRef.current || !data) return
        if (hasSavedLanguageChoice(safeStorage())) return
        const nextLang = isLanguage(data.language) ? data.language : null
        const nextSupport = isSupportLanguage(data.supportLanguage)
          ? data.supportLanguage
          : isSupportLanguage(nextLang)
            ? nextLang
            : null
        if (!nextLang) return
        try {
          window.localStorage.setItem(GEO_LANGUAGE_KEY, nextLang)
        } catch {
          /* ignore blocked storage */
        }
        setActiveLanguageState(nextLang)
        if (nextSupport) setSupportLanguageState(nextSupport)
      })
      .catch(() => {
        /* local dev or offline: keep synchronous timezone/browser fallback */
      })
      .finally(() => {
        window.clearTimeout(timer)
      })

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      controller?.abort()
    }
  }, [])

  // The language picker and English typefaces are already local. Load only
  // the active explanation script, after the initial render (from bundled
  // local stylesheets on iOS or Google Fonts on web).
  useEffect(() => {
    if (!languageFonts[activeLanguage]) return undefined
    const href =
      import.meta.env?.MODE === 'ios'
        ? `./assets/fonts/${activeLanguage}.css`
        : languageFonts[activeLanguage]
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = href
    document.head.append(link)
    return () => link.remove()
  }, [activeLanguage])

  useEffect(() => {
    document.documentElement.lang = activeLanguage
    const sync = (event) => {
      if (event.key === SUPPORT_LANGUAGE_KEY || event.key === null) {
        setSupportLanguageState(readSupportLanguage(safeStorage(), initialHints.support))
      }
      if (event.key === LANGUAGE_KEY || event.key === null) {
        const next = readLanguage(safeStorage(), initialHints.active)
        setActiveLanguageState(next)
        if (isSupportLanguage(next)) {
          setSupportLanguageState(next)
        }
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [activeLanguage, initialHints.active, initialHints.support])

  // Some older course screens still use the English/Japanese content pair.
  const language = activeLanguage === 'ja' ? 'ja' : 'en'

  const value = useMemo(() => ({
    language,
    activeLanguage,
    supportLanguage,
    setLanguage: chooseLanguage,
    setSupportLanguage: chooseSupportLanguage,
    persistent,
    t: (key, values) => translate(language === 'ja' ? ja : (supportNavigation[activeLanguage] ?? {}), key, values),
  }), [language, activeLanguage, supportLanguage, chooseLanguage, chooseSupportLanguage, persistent])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)

export function LanguageSelector({ profile = false }) {
  const {
    activeLanguage,
    supportLanguage,
    setLanguage,
    setSupportLanguage,
    t,
    persistent,
  } = useLanguage()
  const supportOption = getSupportLanguageOption(supportLanguage)
  const isSupportActive = activeLanguage === supportLanguage

  if (profile) return (
    <fieldset className="ap-language">
      <legend>{t('Explanation language')}</legend>
      <div>
        <label lang="en">
          <input type="radio" name="language" checked={activeLanguage === 'en'} onChange={() => setLanguage('en')} />
          English
        </label>
        {supportLanguages.map(item => (
          <label key={item.id} lang={item.id}>
            <input type="radio" name="language" checked={activeLanguage === item.id}
              onChange={() => setSupportLanguage(item.id)} />
            {item.label}
          </label>
        ))}
      </div>
      {!persistent && <small role="status">{t('Your language choice is saved for this visit only.')}</small>}
    </fieldset>
  )
  return (
    <div className="aw-language">
      <div
        className="aw-language-toggle"
        data-language={activeLanguage}
        data-active-side={isSupportActive ? 'support' : 'en'}
        role="group"
        aria-label={t('Explanation language')}
      >
        <span className="aw-language-thumb" aria-hidden="true" />
        <button
          type="button"
          lang="en"
          className="aw-language-option"
          aria-pressed={!isSupportActive}
          onClick={() => setLanguage('en')}
        >
          EN
        </button>
        <button
          type="button"
          lang={supportOption.id}
          className="aw-language-option"
          aria-pressed={isSupportActive}
          onClick={() => setLanguage(supportOption.id)}
        >
          {supportOption.label}
        </button>
      </div>
    </div>
  )
}
