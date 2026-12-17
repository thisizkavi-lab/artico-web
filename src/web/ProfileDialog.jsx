import { useEffect, useId, useRef, useState } from 'react'
import { Icon } from './components'
import Glyph from './Glyph'
import { getLearnerVoiceGender } from './voicePreference'
import { LanguageSelector, useLanguage } from './Language'
import { FloatingClockSettings } from './floating-clock/FloatingClock'
import { isArticoIOS } from './iosCourseHost'
import { PersonAvatar } from './social-fluency/components/PersonAvatar'
import { avatarOptions, effectiveProfileAvatar, learningProfiles, learningPortraits, nameLimit, normalizeAvatar, normalizeHandle, normalizeLearningRole, normalizeName, profileInitials, suggestedLearningRole } from './profileIdentity'
import { useAccount } from './account/AccountContext'
import { learnerStorage } from './account/learnerStorage'
import './profile-dialog.css'

const key = 'artico.preferences.v1'
const themes = { paper: 'Paper', mist: 'Mist', sage: 'Sage', ink: 'Ink', sand: 'Sand', lilac: 'Lilac' }
const voices = { female: 'Female', male: 'Male' }
const defaultSettings = { name: '', avatar: '', handle: '', learningRole: '', theme: 'paper', reduceMotion: false, voiceGender: 'female', onboardingDone: false }

function readPreferences() {
  try {
    const saved = JSON.parse(learnerStorage(window.localStorage).getItem(key))
    return {
      theme: typeof saved?.theme === 'string' && Object.hasOwn(themes, saved.theme) ? saved.theme : 'paper',
      name: normalizeName(saved?.name),
      avatar: normalizeAvatar(saved?.avatar),
      handle: normalizeHandle(saved?.handle) ?? '',
      learningRole: normalizeLearningRole(saved?.learningRole),
      reduceMotion: saved?.reduceMotion === true,
      voiceGender: getLearnerVoiceGender(),
      onboardingDone: saved?.onboardingDone === true,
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
      if (event.type === 'artico:preferences-change' && event.detail?.persistent === false) {
        const { persistent, ...patch } = event.detail
        setValues(prev => ({ ...prev, ...patch }))
        setPersistent(false)
      } else if (event.type === 'artico:preferences-change' || event.key === key || event.key === null) {
        setValues(readPreferences())
        setPersistent(true)
      }
    }
    window.addEventListener('storage', sync)
    window.addEventListener('artico:preferences-change', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('artico:preferences-change', sync)
    }
  }, [])
  function change(patch) {
    const next = { ...values, ...patch }
    setValues(next)
    let saved = false
    try {
      learnerStorage(window.localStorage).setItem(key, JSON.stringify(next))
      saved = true
    } catch { /* Keep settings in memory for this visit. */ }
    setPersistent(saved)
    window.dispatchEvent(new CustomEvent('artico:preferences-change', { detail: { ...next, persistent: saved } }))
  }
  const initials = profileInitials(values.name)
  return { ...values, change, persistent, initials }
}

export function ProfilePortrait({ avatar, initials, size = 54 }) {
  return (
    <span className="ap-portrait" style={{ '--ap-avatar-size': size + 'px' }} aria-hidden="true">
      {avatar ? <PersonAvatar avatar={avatar} size={size} /> : initials || (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
          strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="3.3" /><path d="M5 19v-1a7 7 0 0 1 14 0v1" />
        </svg>
      )}
    </span>
  )
}

function Pencil() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m4 20 1-4L16 5a2 2 0 0 1 3 3L8 19l-4 1Zm10-13 3 3" />
  </svg>
}

function LearningProfilePicker({ value, suggestion, onChange, roleLabel }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const id = useId()
  const trigger = useRef(null)
  const options = [...learningProfiles, { id: '' }]
  const selected = learningProfiles.find(profile => profile.id === value)
  const title = t('Learning profile')
  const nameOf = profile => profile?.id ? roleLabel(profile) : t('No learning profile')
  const portrait = (profile, size) => profile?.id
    ? <ProfilePortrait avatar={learningPortraits[profile.id]} size={size} />
    : <span className="ap-role-empty" style={{ '--ap-avatar-size': size + 'px' }} aria-hidden="true">
        <Glyph name="compass" size={18} />
      </span>

  return <div className="ap-role-control" onKeyDown={event => {
    if (!open || event.key !== 'Escape' || event.nativeEvent.isComposing) return
    event.preventDefault()
    event.stopPropagation()
    setOpen(false)
    trigger.current?.focus()
  }}>
    <span className="ap-account-label" id={id + '-label'}>{title}</span>
    <button className="ap-role-trigger" ref={trigger} type="button" aria-expanded={open}
      aria-controls={id + '-options'} aria-labelledby={id + '-label ' + id + '-choice'}
      onClick={() => setOpen(!open)}>
      {portrait(selected, 32)}
      <span id={id + '-choice'}>{nameOf(selected)}</span>
      <Glyph name="chevron" size={18} />
    </button>
    <fieldset className="ap-role-options" id={id + '-options'} aria-labelledby={id + '-label'} hidden={!open}>
      {open && options.map(profile => (
        <label className="ap-role-option" key={profile.id} data-learning-profile={profile.id || 'none'}>
          <input type="radio" name={id + '-profile'} value={profile.id} checked={value === profile.id}
            onChange={() => onChange(profile.id)}
            aria-labelledby={id + '-option-' + profile.id}
            aria-describedby={profile.id && suggestion === profile.id ? id + '-suggestion' : undefined} />
          {portrait(profile, 33)}
          <span className="ap-role-option-copy">
            <span id={id + '-option-' + profile.id}>{nameOf(profile)}</span>
            {profile.id && suggestion === profile.id &&
              <small id={id + '-suggestion'}>{t('Suggested by Orientation')}</small>}
          </span>
          <span className="ap-role-mark" aria-hidden="true">
            {value === profile.id && <Glyph name="check" size={13} />}
          </span>
        </label>
      ))}
    </fieldset>
  </div>
}

function Profile({ preferences, orientationAnswers }) {
  const { t, activeLanguage } = useLanguage()
  const { name, handle, avatar, learningRole = '', change, initials } = preferences
  const [draft, setDraft] = useState(null)
  const [invalid, setInvalid] = useState(false)
  const inputId = useId()
  const nameInput = useRef(null)
  const handleInput = useRef(null)
  const avatarInputs = useRef(null)
  const editButton = useRef(null)
  const avatarButton = useRef(null)
  const entry = useRef(null)
  const editing = Boolean(draft)
  const handleError = t('Enter 3–20 letters (A–Z), numbers or underscores.')
  const shownHandle = draft ? normalizeHandle(draft.handle) : handle
  const shownRole = draft ? draft.learningRole : learningRole
  const shownAvatar = effectiveProfileAvatar(draft ? draft.avatar : avatar, shownRole)
  const suggestion = suggestedLearningRole(orientationAnswers)
  const roleLabel = profile => activeLanguage === 'ja' ? profile.ja : t(profile.en)
  const roleProfile = learningProfiles.find(profile => profile.id === shownRole)

  useEffect(() => {
    if (!entry.current) return
    if (editing) {
      if (entry.current === 'avatar') avatarInputs.current?.querySelector('input:checked')?.focus()
      else {
        nameInput.current?.focus()
        nameInput.current?.select()
      }
    } else {
      (entry.current === 'avatar' ? avatarButton : editButton).current?.focus({ preventScroll: true })
      entry.current = null
    }
  }, [editing])

  function startEditing(from) {
    entry.current = from
    setInvalid(false)
    setDraft({ name, handle, avatar, learningRole })
  }

  function finishEditing() {
    setDraft(null)
  }

  function submit(event) {
    event.preventDefault()
    const nextName = normalizeName(draft.name)
    const nextHandle = normalizeHandle(draft.handle)
    if (nextHandle === null) {
      setInvalid(true)
      handleInput.current?.focus()
      return
    }
    if (nextName !== name || nextHandle !== handle || draft.avatar !== avatar || draft.learningRole !== learningRole) {
      change({ name: nextName, handle: nextHandle, avatar: draft.avatar, learningRole: draft.learningRole })
    }
    finishEditing()
  }

  return (
    <section className="ap-account" aria-label={t('Your profile')}>
      <div className="ap-name">
        {draft ? (
          <ProfilePortrait avatar={shownAvatar} initials={profileInitials(normalizeName(draft.name))} />
        ) : (
          <button className="ap-avatar-opener" ref={avatarButton} type="button" aria-label={t('Change avatar')}
            onClick={() => startEditing('avatar')}>
            <ProfilePortrait avatar={shownAvatar} initials={initials} />
            <span className="ap-avatar-pencil"><Pencil /></span>
          </button>
        )}
        <div className="ap-name-copy" id={inputId + '-name'}>
          <h2>{(draft ? normalizeName(draft.name) : name) || t('Guest')}</h2>
          {shownHandle && <p className="ap-handle" dir="ltr">@{shownHandle}</p>}
          {roleProfile && <p className="ap-role-label">{roleLabel(roleProfile)}</p>}
          {!shownHandle && !roleProfile && <p>{t('Local profile')}</p>}
        </div>
        {!draft && <button className="ap-edit-profile" type="button" ref={editButton}
          aria-label={t('Edit profile')} aria-describedby={inputId + '-name'} onClick={() => startEditing('profile')}>
          <span>{t('Edit profile')}</span><span aria-hidden="true">{t('Edit')}</span>
        </button>}
      </div>
      {draft && (
        <form className="ap-name-form" onSubmit={submit} onKeyDown={event => {
          if (event.key !== 'Escape' || event.nativeEvent.isComposing || event.keyCode === 229) return
          event.preventDefault()
          event.stopPropagation()
          finishEditing()
        }}>
          <div className="ap-name-fields">
            <div>
              <label className="ap-account-label" htmlFor={inputId}>{t('Display name')}</label>
              <input ref={nameInput} id={inputId} name="displayName" autoComplete="nickname"
                maxLength={nameLimit} value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })}
                placeholder={t('Guest')} spellCheck={false} dir="auto" />
            </div>
            <div>
              <label className="ap-account-label" htmlFor={inputId + '-handle'}>{t('Handle (optional)')}</label>
              <input ref={handleInput} id={inputId + '-handle'} name="handle" autoComplete="off"
                autoCapitalize="none" spellCheck={false} dir="ltr"
                value={draft.handle} onChange={event => {
                  const handleValue = event.target.value.replace(/^\s*@/, '')
                  setDraft({ ...draft, handle: handleValue })
                  if (invalid && normalizeHandle(handleValue) !== null) setInvalid(false)
                }} aria-invalid={invalid || undefined} aria-describedby={invalid ? inputId + '-handle-error' : undefined} />
              {invalid && <p id={inputId + '-handle-error'} className="ap-handle-error" role="alert">{handleError}</p>}
            </div>
          </div>
          <LearningProfilePicker value={draft.learningRole} roleLabel={roleLabel} suggestion={suggestion}
            onChange={learningRole => setDraft({ ...draft, learningRole })} />
          <fieldset className="ap-avatars">
            <legend>{t('Choose an avatar')}</legend>
            <div ref={avatarInputs}>
              {avatarOptions.map(([id, title]) => (
                <label key={id} data-avatar={id || 'default'} title={t(!id && shownRole ? 'Match learning profile' : title)}>
                  <input type="radio" name={inputId + '-avatar'} checked={draft.avatar === id}
                    onChange={() => setDraft({ ...draft, avatar: id })} />
                  <ProfilePortrait avatar={id}
                    initials={!id && shownRole ? '' : profileInitials(normalizeName(draft.name))} size={38} />
                  <span className="ap-sr-only">{t(!id && shownRole ? 'Match learning profile' : title)}</span>
                  {draft.avatar === id && <span className="ap-avatar-check" aria-hidden="true"><Glyph name="check" size={12} /></span>}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="ap-name-actions">
            <button type="button" onClick={finishEditing}>{t('Cancel')}</button>
            <button className="ap-name-save" type="submit">{t('Save')}</button>
          </div>
        </form>
      )}
    </section>
  )
}

function Preferences({ theme, reduceMotion, voiceGender = 'female', change }) {
  const { t } = useLanguage()
  return (
    <>
      <LanguageSelector profile />
      <fieldset className="ap-voice">
        <legend>{t('Study voice')}</legend>
        <div>
          {Object.entries(voices).map(([id, title]) => (
            <label key={id}>
              <input type="radio" name="voiceGender" checked={voiceGender === id} onChange={() => change({ voiceGender: id })} />
              <span>{t(title)}</span>
              {voiceGender === id && <Glyph name="check" size={16} />}
            </label>
          ))}
        </div>
      </fieldset>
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

function AccountPanel({ preferences, onClose, storageAvailable, orientationAnswers }) {
  const { t } = useLanguage()
  const { enabled: accountsEnabled, user, canStudySocial, canStudyApplication, socialFluencyStatus, openSignInModal, signOut, busy } = useAccount()
  return (
    <div className="ap-panel">
      <header>
        <h1>{t('Account')}</h1>
        {onClose && <button type="button" className="ap-close" onClick={onClose} aria-label={t('Close')}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="m5 5 10 10M5 15 15 5" />
          </svg>
        </button>}
      </header>
      <Profile preferences={preferences} orientationAnswers={orientationAnswers} />
      {accountsEnabled && (
        <section className="ac-gate-card" style={{ marginTop: 12, padding: 14 }} aria-label="Account session">
          {user ? (
            <>
              <div style={{ display: 'grid', gap: 3 }}>
                <strong style={{ fontSize: 14 }}>{user.name || user.email}</strong>
                {user.email && <small className="ac-sandbox">{user.email}</small>}
                <small className="ac-sandbox">
                  {canStudySocial
                    ? (socialFluencyStatus === 'beta' ? 'Social Fluency · Approved beta access' : 'Social Fluency · Unlocked')
                    : 'Social Fluency · Free Chapter 01 (locked beyond Ch. 01)'}
                  {canStudyApplication ? ' · Application Layer unlocked' : ''}
                </small>
              </div>
              <button type="button" className="ac-secondary-btn" disabled={busy} onClick={() => signOut()}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <small className="ac-sandbox">Browsing as a guest. Sign in to save progress across devices or unlock full courses.</small>
              <button
                type="button"
                className="ac-primary-btn"
                disabled={busy}
                onClick={() => {
                  onClose?.()
                  openSignInModal(window.location.hash || '#/home', { showTour: false })
                }}
              >
                Sign in
              </button>
            </>
          )}
        </section>
      )}
      {storageAvailable === false && <small role="status">{t('Storage is unavailable. Progress may be lost when you close this tab.')}</small>}
      <Preferences {...preferences} />
      {!isArticoIOS && <FloatingClockSettings />}
      {!preferences.persistent && <small role="status">{t('Settings are saved for this visit only.')}</small>}
      <div className="ap-shortcuts">
        <a href="#/foundation/orientation/study" onClick={onClose}>
          <Glyph name="book" /><span>{t('How artico works')}</span><Glyph name="chevronRight" />
        </a>
        <a href="https://artico-connect.discourse.group/c/fina-a-learning-partner/5"
          target="_blank" rel="noopener noreferrer">
          <Icon name="user" /><span>{t('Practice with other learners')}</span><Glyph name="arrow" />
        </a>
      </div>
    </div>
  )
}

export function Account(props) {
  return <div className="ap-settings ap-page"><AccountPanel {...props} /></div>
}

export default function ProfileDialog({ onClose, ...props }) {
  const { t } = useLanguage()
  const dialog = useRef(null)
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
    <dialog className="ap-settings" ref={dialog} aria-label={t('Account')}
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose() }}>
      <AccountPanel onClose={onClose} {...props} />
    </dialog>
  )
}
