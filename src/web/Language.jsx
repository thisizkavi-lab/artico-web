import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import ja from './locales/ja'
import supportNavigation from './locales/supportNavigation'
import {
  DEFAULT_LANGUAGE,
  DEFAULT_SUPPORT_LANGUAGE,
  LANGUAGE_KEY,
  SUPPORT_LANGUAGE_KEY,
  getSupportLanguageOption,
  isLanguage,
  isSupportLanguage,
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

export function LanguageProvider({ children }) {
  const [supportLanguage, setSupportLanguageState] = useState(() =>
    readSupportLanguage(safeStorage()),
  )
  const [activeLanguage, setActiveLanguageState] = useState(() =>
    readLanguage(safeStorage()),
  )
  const [persistent, setPersistent] = useState(true)

  const chooseLanguage = useCallback((value) => {
    if (!isLanguage(value)) return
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
        setSupportLanguageState(readSupportLanguage(safeStorage()))
      }
      if (event.key === LANGUAGE_KEY || event.key === null) {
        const next = readLanguage(safeStorage())
        setActiveLanguageState(next)
        if (isSupportLanguage(next)) {
          setSupportLanguageState(next)
        }
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [activeLanguage])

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
