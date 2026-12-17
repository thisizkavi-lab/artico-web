import { useEffect, useRef, useState } from 'react'
import { Icon } from './components'
import Glyph from './Glyph'
import PathArtwork from './PathArtwork'
import { LanguageSelector, useLanguage } from './Language'
import './profile-dialog.css'

const key = 'artico.preferences.v1'
const themes = { paper: 'Paper', mist: 'Mist', sage: 'Sage', ink: 'Ink', sand: 'Sand', lilac: 'Lilac' }
const defaultSettings = { name: '', theme: 'paper', reduceMotion: false }

function readPreferences() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(key))
    return {
      theme: typeof saved?.theme === 'string' && Object.hasOwn(themes, saved.theme) ? saved.theme : 'paper',
      name: typeof saved?.name === 'string' ? saved.name.trim().slice(0, 32) : '',
      reduceMotion: saved?.reduceMotion === true,
    }
  } catch {
    return defaultSettings
  }
}

export function usePreferences() {
  const [values, setValues] = useState(readPreferences)
  const [persistent, setPersistent] = useState(true)
  useEffect(() => {
    const sync = event => {
      if (event.key === key || event.key === null) setValues(readPreferences())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function change(patch) {
    const next = { ...values, ...patch }
    setValues(next)
    try {
      window.localStorage.setItem(key, JSON.stringify(next))
      setPersistent(true)
    } catch {
      setPersistent(false)
    }
  }
  const initials = values.name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase()
  return { ...values, change, persistent, initials }
}

function Profile({ preferences, storageAvailable, savedCount, onClose }) {
  const { t } = useLanguage()
  const [editing, setEditing] = useState(false)
  const { name, change, initials } = preferences
  return (
    <>
      <section className="ap-account">
        <span className="ap-avatar" aria-hidden="true">{initials || <Icon name="user" />}</span>
        {editing ? (
          <form onSubmit={event => {
            event.preventDefault()
            change({ name: event.currentTarget.elements.displayName.value.trim() })
            setEditing(false)
          }}>
            <label>{t('Display name')}
              <input autoFocus name="displayName" autoComplete="nickname" maxLength={32} defaultValue={name} placeholder={t('Guest')} />
            </label>
            <button type="submit">{t('Save')}</button>
            <button type="button" onClick={() => setEditing(false)}>{t('Cancel')}</button>
          </form>
        ) : (
          <div>
            <div className="ap-name">
              <h2>{name || t('Guest')}</h2>
              <button type="button" onClick={() => setEditing(true)}>{t('Edit name')}</button>
            </div>
            <p>{storageAvailable
              ? t('Your learning is saved on this device.')
              : t('Storage is unavailable. Progress may be lost when you close this tab.')}</p>
          </div>
        )}
      </section>
      <div className="ap-shortcuts">
        <a href="#/progress" onClick={onClose}>
          <Icon name="progress" /><span>{t('Progress')}</span><Glyph name="chevronRight" />
        </a>
        <a href="#/saved" onClick={onClose}>
          <Glyph name="save" size={23} /><span>{t('Saved phrases')}</span>
          <small>{savedCount}</small><Glyph name="chevronRight" />
        </a>
      </div>
      <a className="ap-connect" href="https://artico-connect.discourse.group/c/fina-a-learning-partner/5"
        target="_blank" rel="noopener noreferrer">
        <div>
          <h3>{t('Find a learning partner')}</h3>
          <p>{t('Meet other learners on artico Connect. A separate login is required.')}</p>
          <strong>artico Connect <Glyph name="arrow" size={18} /></strong>
        </div>
        <PathArtwork animated name="social" />
      </a>
    </>
  )
}

function Preferences({ theme, reduceMotion, change }) {
  const { t } = useLanguage()
  return (
    <>
      <LanguageSelector profile />
      <fieldset className="ap-themes">
        <legend>{t('Theme')}</legend>
        <div>
          {Object.entries(themes).map(([id, title]) => (
            <label key={id} data-swatch={id}>
              <input type="radio" name="theme" checked={theme === id} onChange={() => change({ theme: id })} />
              <span className="ap-sample" aria-hidden="true"><i /><i /><i /></span>
              <span>{t(title)}</span>
              {theme === id && <Glyph name="check" size={16} />}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="ap-motion" type="button" role="switch" aria-checked={reduceMotion}
        onClick={() => change({ reduceMotion: !reduceMotion })}>
        {t('Reduce motion')}<span aria-hidden="true" />
      </button>
    </>
  )
}

// Keep the existing personal dialog and expose its established language,
// theme and reduced-motion settings on mobile.
export function Account({ preferences }) {
  const { t } = useLanguage()
  return <section className="ap-settings ap-page" aria-labelledby="artico-settings-title">
    <div className="ap-panel">
      <header><h1 id="artico-settings-title">{t('Account')}</h1></header>
      <Preferences {...preferences} />
    </div>
  </section>
}

export default function ProfileDialog({ preferences, onClose, ...profileProps }) {
  const { t } = useLanguage()
  const dialog = useRef(null)
  const [personal, setPersonal] = useState(false)
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    element.showModal()
    return () => {
      element.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog className="ap-settings" ref={dialog} aria-label={t(personal ? 'Your profile' : 'Preferences')}
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose() }}>
      <div className="ap-panel">
        <header>
          <div className="ap-tabs">
            <button type="button" aria-pressed={personal} onClick={() => setPersonal(true)}>{t('Your profile')}</button>
            <button type="button" aria-pressed={!personal} onClick={() => setPersonal(false)}>{t('Preferences')}</button>
          </div>
          <button type="button" className="ap-close" onClick={onClose} aria-label={t('Close')}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="m5 5 10 10M5 15 15 5" />
            </svg>
          </button>
        </header>
        {personal
          ? <Profile preferences={preferences} onClose={onClose} {...profileProps} />
          : <Preferences {...preferences} />}
        {!preferences.persistent && <small role="status">{t('Settings are saved for this visit only.')}</small>}
      </div>
    </dialog>
  )
}
