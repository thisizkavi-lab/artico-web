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
  // the active explanation script, after the initial render.
  useEffect(() => {
    if (import.meta.env?.MODE === 'ios' || !languageFonts[activeLanguage]) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = languageFonts[activeLanguage]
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

  return (
    <div className={`aw-language ${profile ? 'aw-language-profile' : ''}`}>
      {profile && <span className="aw-language-label">{t('Explanation language')}</span>}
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
      {profile && (
        <div className="aw-support-picker">
          <span className="aw-support-picker-label">
            {t('Your language in the top toggle')}
          </span>
          <div
            className="aw-support-grid"
            role="radiogroup"
            aria-label={t('Choose your support language')}
          >
            {supportLanguages.map((item) => {
              const selected = supportLanguage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`aw-support-choice${selected ? ' is-selected' : ''}`}
                  onClick={() => setSupportLanguage(item.id)}
                >
                  <strong lang={item.id}>{item.label}</strong>
                  <span>{t(item.english)}</span>
                </button>
              )
            })}
          </div>
          <small>{t('Your choice appears next to EN in the top toggle. Orientation, Level Zero, and Social Fluency are available in five explanation languages.')}</small>
        </div>
      )}
      {profile && !persistent && (
        <small role="status">{t('Your language choice is saved for this visit only.')}</small>
      )}
    </div>
  )
}
