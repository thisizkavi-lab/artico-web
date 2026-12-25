import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { Icon } from './components'
import Glyph from './Glyph'
import { getLearnerVoiceGender } from './voicePreference'
import { LanguageSelector, useLanguage } from './Language'
import { isArticoIOS, triggerIOSHaptic } from './iosCourseHost'
import { PersonAvatar } from './social-fluency/components/PersonAvatar'

const FloatingClockSettings =
  import.meta.env.MODE === 'ios'
    ? null
    : lazy(() => import('./floating-clock/FloatingClock').then((m) => ({ default: m.FloatingClockSettings })))
const FloatingNotesSettings = lazy(() =>
  import('./notes/FloatingNotes').then((m) => ({ default: m.FloatingNotesSettings })),
)
import {
  avatarOptions,
  learningProfiles,
  learningPortraits,
  nameLimit,
  normalizeAvatar,
  normalizeCustomPhoto,
  normalizeExternalPhotoUrl,
  normalizeHandle,
  normalizeLearningRole,
  normalizeName,
  profileInitials,
  resolveAccountPortrait,
  suggestedLearningRole,
} from './profileIdentity'
import { useAccount } from './account/AccountContext'
import { learnerStorage } from './account/learnerStorage'
import './profile-dialog.css'

const key = 'artico.preferences.v1'
const themes = { paper: 'Paper', mist: 'Mist', sage: 'Sage', ink: 'Ink', sand: 'Sand', lilac: 'Lilac' }
const voices = { female: 'Female', male: 'Male' }
const defaultSettings = { name: '', avatar: '', customPhoto: '', handle: '', learningRole: '', theme: 'paper', reduceMotion: false, focusMode: false, guideMode: false, sceneNuance: true, voiceGender: 'female', onboardingDone: false }

const ACCOUNT_UI_COPY = {
  en: {
    signIn: 'Sign in',
    signInToSave: 'Sign in to save your progress across devices.',
    signOut: 'Sign out',
    deleteAccount: 'Delete account',
    deleteTitle: 'Delete your account permanently?',
    deleteBody: 'Your account and synced cloud progress will be removed permanently. This cannot be undone.',
    deleteCancel: 'Cancel',
    deleteConfirm: 'Delete permanently',
    deleteError: 'Could not delete your account right now. Please try again.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    focusMode: 'Open lessons in focus mode',
    focusModeHint: 'Start lessons one card at a time by default (exit anytime for a single session)',
    guideMode: 'Guide mode',
    guideModeHint: 'Show the Guide button on Chapters 02–145',
    sceneNuance: 'Scene nuance',
    sceneNuanceHint: 'Show friendly notes on why native speakers phrase lines that way',
  },
  ja: {
    signIn: 'サインイン',
    signInToSave: 'ログインすると進捗を端末間で保存できます。',
    signOut: 'ログアウト',
    deleteAccount: 'アカウントを削除',
    deleteTitle: 'アカウントを完全に削除しますか？',
    deleteBody: 'アカウントとクラウド上の学習記録が完全に削除されます。この操作は取り消せません。',
    deleteCancel: 'キャンセル',
    deleteConfirm: '完全に削除する',
    deleteError: '現在アカウントを削除できませんでした。もう一度お試しください。',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
    focusMode: '常にフォーカスモードで開く',
    focusModeHint: 'レッスンを1枚ずつ集中表示で開きます（いつでも一時終了できます）',
    guideMode: 'ガイドモード',
    guideModeHint: '第2章以降でもガイドボタンを表示',
    sceneNuance: 'シーンのニュアンス解説',
    sceneNuanceHint: 'なぜネイティブがその言い回しを選んだかを会話ごとに表示',
  },
  ne: {
    signIn: 'साइन इन',
    signInToSave: 'प्रगति सुरक्षित राख्न साइन इन गर्नुहोस्।',
    signOut: 'साइन आउट',
    deleteAccount: 'खाता मेटाउनुहोस्',
    deleteTitle: 'खाता स्थायी रूपमा मेटाउने?',
    deleteBody: 'तपाईंको खाता र क्लाउडमा सुरक्षित प्रगति स्थायी रूपमा मेटिनेछ। यो फिर्ता गर्न सकिँदैन।',
    deleteCancel: 'रद्द गर्नुहोस्',
    deleteConfirm: 'स्थायी रूपमा मेटाउनुहोस्',
    deleteError: 'अहिले खाता मेटाउन सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
    privacy: 'गोपनीयता नीति',
    terms: 'सेवा सर्तहरू',
    focusMode: 'सधैँ फोकस मोडमा खोल्नुहोस्',
    focusModeHint: 'पाठहरू स्वतः फोकस मोडमा खुल्छन् (कुनै पनि बेला यो सत्रको लागि बन्द गर्न मिल्छ)',
    guideMode: 'गाइड मोड',
    guideModeHint: 'अध्याय ०२–१४५ मा पनि गाइड बटन देखाउनुहोस्',
    sceneNuance: 'संवादको भावार्थ',
    sceneNuanceHint: 'वक्ताले किन त्यो अभिव्यक्ति छाने भन्ने सहज टिपोट देखाउनुहोस्',
  },
  zh: {
    signIn: '登录',
    signInToSave: '登录即可跨设备保存学习进度。',
    signOut: '退出登录',
    deleteAccount: '删除账号',
    deleteTitle: '确定要永久删除账号吗？',
    deleteBody: '您的账号和云端同步进度将被永久移除，且无法恢复。',
    deleteCancel: '取消',
    deleteConfirm: '永久删除',
    deleteError: '暂时无法删除账号，请稍后再试。',
    privacy: '隐私政策',
    terms: '服务条款',
    focusMode: '默认以专注模式打开课程',
    focusModeHint: '打开课程时自动逐张呈现（可随时退出本次专注）',
    guideMode: '引导模式',
    guideModeHint: '在第 2–145 章中也显示引导按钮',
    sceneNuance: '对话语气解读',
    sceneNuanceHint: '在场景对话中显示地道用法与潜台词小贴士',
  },
  ko: {
    signIn: '로그인',
    signInToSave: '로그인하면 학습 진도를 기기 간에 저장할 수 있어요.',
    signOut: '로그아웃',
    deleteAccount: '계정 삭제',
    deleteTitle: '계정을 영구적으로 삭제할까요?',
    deleteBody: '계정과 클라우드에 동기화된 학습 기록이 영구 삭제되며 복구할 수 없습니다.',
    deleteCancel: '취소',
    deleteConfirm: '영구 삭제',
    deleteError: '지금은 계정을 삭제할 수 없습니다. 다시 시도해 주세요.',
    privacy: '개인정보처리방침',
    terms: '이용약관',
    focusMode: '항상 집중 모드로 열기',
    focusModeHint: '레슨을 기본으로 한 카드씩 엽니다 (언제든 이번 세션만 종료 가능)',
    guideMode: '가이드 모드',
    guideModeHint: '2~145장에서도 가이드 버튼 표시',
    sceneNuance: '대화 뉘앙스 해설',
    sceneNuanceHint: '원어민이 왜 그렇게 표현했는지 친근한 팁으로 표시',
  },
}

export function readGuideModePreference() {
  try {
    const saved = JSON.parse(learnerStorage(window.localStorage).getItem(key))
    return saved?.guideMode === true
  } catch {
    return false
  }
}

export function readFocusModePreference() {
  try {
    const saved = JSON.parse(learnerStorage(window.localStorage).getItem(key))
    return saved?.focusMode === true
  } catch {
    return false
  }
}

export function readSceneNuancePreference() {
  try {
    const saved = JSON.parse(learnerStorage(window.localStorage).getItem(key))
    return saved?.sceneNuance !== false
  } catch {
    return true
  }
}

export function writeSceneNuancePreference(enabled) {
  const nextVal = Boolean(enabled)
  let next = { ...readPreferences(), sceneNuance: nextVal }
  let saved = false
  try {
    learnerStorage(window.localStorage).setItem(key, JSON.stringify(next))
    saved = true
  } catch {
    // Keep preference in memory for this visit
  }
  try {
    window.dispatchEvent(new CustomEvent('artico:preferences-change', { detail: { ...next, persistent: saved } }))
  } catch {
    // Ignore SSR
  }
  return nextVal
}

const PHOTO_UI_COPY = {
  en: {
    googlePhoto: 'Google photo',
    uploadPhoto: 'Upload photo',
    changePhoto: 'Change photo',
    removePhoto: 'Remove',
    customPhotoActive: 'Custom photo',
    photoError: 'Could not read that image. Try a PNG, JPG, or WebP photo.',
  },
  ja: {
    googlePhoto: 'Googleプロフィール写真',
    uploadPhoto: '写真をアップロード',
    changePhoto: '写真を変更',
    removePhoto: '削除',
    customPhotoActive: 'カスタム写真',
    photoError: '画像を読み込めませんでした。PNG・JPG・WebPをお試しください。',
  },
  ne: {
    googlePhoto: 'Google फोटो',
    uploadPhoto: 'फोटो अपलोड गर्नुहोस्',
    changePhoto: 'फोटो फेर्नुहोस्',
    removePhoto: 'हटाउनुहोस्',
    customPhotoActive: 'आफ्नै फोटो',
    photoError: 'त्यो तस्बिर पढ्न सकिएन। PNG, JPG वा WebP प्रयास गर्नुहोस्।',
  },
  zh: {
    googlePhoto: 'Google 头像',
    uploadPhoto: '上传照片',
    changePhoto: '更换照片',
    removePhoto: '移除',
    customPhotoActive: '自定义照片',
    photoError: '无法读取该图片，请尝试 PNG、JPG 或 WebP 格式。',
  },
  ko: {
    googlePhoto: 'Google 프로필 사진',
    uploadPhoto: '사진 업로드',
    changePhoto: '사진 변경',
    removePhoto: '제거',
    customPhotoActive: '내 사진',
    photoError: '이미지를 불러올 수 없어요. PNG, JPG 또는 WebP 사진을 선택해 주세요.',
  },
}

function resizePhotoFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || typeof file.type !== 'string' || !file.type.startsWith('image/')) {
      reject(new Error('invalid_image'))
      return
    }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      try {
        const size = 160
        const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height)
        const sx = Math.max(0, ((img.naturalWidth || img.width) - side) / 2)
        const sy = Math.max(0, ((img.naturalHeight || img.height) - side) / 2)
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('canvas_unavailable')
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)
        let dataUrl = canvas.toDataURL('image/jpeg', 0.84)
        if (dataUrl.length > 85_000) dataUrl = canvas.toDataURL('image/jpeg', 0.68)
        const clean = normalizeCustomPhoto(dataUrl)
        if (!clean) throw new Error('photo_too_large')
        resolve(clean)
      } catch (err) {
        reject(err)
      } finally {
        URL.revokeObjectURL(url)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image_load_failed'))
    }
    img.src = url
  })
}

function readPreferences() {
  try {
    const saved = JSON.parse(learnerStorage(window.localStorage).getItem(key))
    return {
      theme: typeof saved?.theme === 'string' && Object.hasOwn(themes, saved.theme) ? saved.theme : 'paper',
      name: normalizeName(saved?.name),
      avatar: normalizeAvatar(saved?.avatar),
      customPhoto: normalizeCustomPhoto(saved?.customPhoto),
      handle: normalizeHandle(saved?.handle) ?? '',
      learningRole: normalizeLearningRole(saved?.learningRole),
      reduceMotion: saved?.reduceMotion === true,
      focusMode: saved?.focusMode === true,
      guideMode: saved?.guideMode === true,
      sceneNuance: saved?.sceneNuance !== false,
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

export function ProfilePortrait({ avatar, photoUrl = '', initials, size = 54 }) {
  const [photoBroken, setPhotoBroken] = useState(false)
  useEffect(() => {
    setPhotoBroken(false)
  }, [photoUrl])
  const showPhoto = Boolean(photoUrl && !photoBroken)
  return (
    <span className={'ap-portrait' + (showPhoto ? ' has-photo' : '')} style={{ '--ap-avatar-size': size + 'px' }} aria-hidden="true">
      {showPhoto ? (
        <img
          className="ap-portrait-photo"
          src={photoUrl}
          alt=""
          referrerPolicy="no-referrer"
          decoding="async"
          onError={() => setPhotoBroken(true)}
        />
      ) : avatar ? <PersonAvatar avatar={avatar} size={size} /> : initials || (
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

function Profile({ preferences, orientationAnswers, onClose }) {
  const { t, activeLanguage } = useLanguage()
  const { enabled: accountsEnabled, user, accountBadge, openSignInModal, signOut, deleteAccount, busy } = useAccount()
  const accountCopy = ACCOUNT_UI_COPY[activeLanguage] || ACCOUNT_UI_COPY.en
  const badgeTag = accountBadge === 'admin' || accountBadge === 'beta' ? accountBadge : null
  const { name, handle, avatar, customPhoto = '', learningRole = '', change } = preferences
  const [draft, setDraft] = useState(null)
  const [invalid, setInvalid] = useState(false)
  const [photoError, setPhotoError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const inputId = useId()
  const nameInput = useRef(null)
  const handleInput = useRef(null)
  const avatarInputs = useRef(null)
  const photoInput = useRef(null)
  const editButton = useRef(null)
  const avatarButton = useRef(null)
  const entry = useRef(null)
  const editing = Boolean(draft)
  const photoCopy = PHOTO_UI_COPY[activeLanguage] || PHOTO_UI_COPY.en
  const googlePhoto = normalizeExternalPhotoUrl(user?.avatar)
  const accountName = normalizeName(user?.name)
  const handleError = t('Enter 3–20 letters (A–Z), numbers or underscores.')
  const shownHandle = draft ? normalizeHandle(draft.handle) : handle
  const shownRole = draft ? draft.learningRole : learningRole
  const shownName = (draft ? normalizeName(draft.name) : name) || accountName
  const shownPortrait = resolveAccountPortrait({
    avatar: draft ? draft.avatar : avatar,
    customPhoto: draft ? draft.customPhoto : customPhoto,
    learningRole: shownRole,
    googlePhoto,
    name: draft ? draft.name : name,
    accountName,
  })
  const suggestion = suggestedLearningRole(orientationAnswers)
  const roleLabel = profile => activeLanguage === 'ja' ? profile.ja : t(profile.en)
  const roleProfile = learningProfiles.find(profile => profile.id === shownRole)

  useEffect(() => {
    if (!entry.current) return
    if (editing) {
      if (entry.current === 'avatar') {
        ;(avatarInputs.current?.querySelector('input:checked') || avatarInputs.current?.querySelector('input'))?.focus()
      } else {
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
    setPhotoError('')
    setDraft({ name, handle, avatar, customPhoto, learningRole })
  }

  function finishEditing() {
    setPhotoError('')
    setDraft(null)
  }

  async function handlePhotoSelected(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setPhotoError('')
    try {
      const dataUrl = await resizePhotoFileToDataUrl(file)
      setDraft(prev => prev ? { ...prev, avatar: '', customPhoto: dataUrl } : prev)
    } catch {
      setPhotoError(photoCopy.photoError)
    }
  }

  function submit(event) {
    event.preventDefault()
    const nextName = normalizeName(draft.name)
    const nextHandle = normalizeHandle(draft.handle)
    const nextCustomPhoto = draft.avatar ? '' : normalizeCustomPhoto(draft.customPhoto)
    if (nextHandle === null) {
      setInvalid(true)
      handleInput.current?.focus()
      return
    }
    if (
      nextName !== name ||
      nextHandle !== handle ||
      draft.avatar !== avatar ||
      nextCustomPhoto !== customPhoto ||
      draft.learningRole !== learningRole
    ) {
      change({
        name: nextName,
        handle: nextHandle,
        avatar: draft.avatar,
        customPhoto: nextCustomPhoto,
        learningRole: draft.learningRole,
      })
    }
    finishEditing()
  }

  return (
    <section className="ap-account" aria-label={t('Your profile')}>
      <div className="ap-name">
        <div className="ap-avatar-col">
          {draft ? (
            <ProfilePortrait photoUrl={shownPortrait.photoUrl} avatar={shownPortrait.avatar} initials={shownPortrait.initials} />
          ) : (
            <button className="ap-avatar-opener" ref={avatarButton} type="button" aria-label={t('Change avatar')}
              onClick={() => startEditing('avatar')}>
              <ProfilePortrait photoUrl={shownPortrait.photoUrl} avatar={shownPortrait.avatar} initials={shownPortrait.initials} />
              <span className="ap-avatar-pencil"><Pencil /></span>
            </button>
          )}
          {badgeTag && (
            <span className={`ap-role-tag is-${badgeTag}`} lang="en">
              {badgeTag}
            </span>
          )}
        </div>
        <div className="ap-name-copy" id={inputId + '-name'}>
          <h2>{shownName || t('Guest')}</h2>
          {shownHandle && <p className="ap-handle" dir="ltr">@{shownHandle}</p>}
          {roleProfile && <p className="ap-role-label">{roleLabel(roleProfile)}</p>}
          {!shownHandle && !roleProfile && <p>{user?.email || t('Local profile')}</p>}
        </div>
        {!draft && <button className="ap-edit-profile" type="button" ref={editButton}
          aria-label={t('Edit profile')} aria-describedby={inputId + '-name'} onClick={() => startEditing('profile')}>
          <span>{t('Edit profile')}</span><span aria-hidden="true">{t('Edit')}</span>
        </button>}
      </div>
      {accountsEnabled && !draft && (
        <div className="ap-account-session">
          {user ? (
            <div className="ap-session-stack">
              <button
                type="button"
                className="ap-session-btn is-signout"
                disabled={busy}
                onClick={() => signOut()}
              >
                {accountCopy.signOut}
              </button>
              {!confirmDelete ? (
                <button
                  type="button"
                  className="ap-delete-trigger"
                  disabled={busy}
                  onClick={() => {
                    setDeleteError('')
                    setConfirmDelete(true)
                  }}
                >
                  {accountCopy.deleteAccount}
                </button>
              ) : (
                <div className="ap-delete-confirm" role="alertdialog" aria-labelledby={inputId + '-del-title'}>
                  <strong id={inputId + '-del-title'}>{accountCopy.deleteTitle}</strong>
                  <p>{accountCopy.deleteBody}</p>
                  {deleteError && <p className="ap-handle-error" role="alert">{deleteError}</p>}
                  <div className="ap-delete-actions">
                    <button
                      type="button"
                      className="ap-session-btn is-signout"
                      disabled={busy}
                      onClick={() => setConfirmDelete(false)}
                    >
                      {accountCopy.deleteCancel}
                    </button>
                    <button
                      type="button"
                      className="ap-session-btn is-danger"
                      disabled={busy}
                      onClick={async () => {
                        setDeleteError('')
                        const res = await deleteAccount()
                        if (!res?.ok) setDeleteError(accountCopy.deleteError)
                      }}
                    >
                      {accountCopy.deleteConfirm}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="ap-session-stack">
              <p className="ap-signin-hint">{accountCopy.signInToSave}</p>
              <button
                type="button"
                className="ap-session-btn is-signin"
                disabled={busy}
                onClick={() => {
                  onClose?.()
                  openSignInModal(window.location.hash || '#/home', { showTour: false, initialIntent: 'signin' })
                }}
              >
                {accountCopy.signIn}
              </button>
            </div>
          )}
        </div>
      )}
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
                placeholder={accountName || t('Guest')} spellCheck={false} dir="auto" />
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
              {avatarOptions.map(([id, title]) => {
                const isDefaultTile = !id
                const isSelected = !draft.customPhoto && draft.avatar === id
                const defaultTitle = googlePhoto
                  ? photoCopy.googlePhoto
                  : t(shownRole ? 'Match learning profile' : title)
                const tileTitle = isDefaultTile ? defaultTitle : t(title)
                return (
                  <label key={id} data-avatar={id || 'default'} title={tileTitle}>
                    <input type="radio" name={inputId + '-avatar'} checked={isSelected}
                      onChange={() => {
                        setPhotoError('')
                        setDraft({ ...draft, avatar: id, customPhoto: '' })
                      }} />
                    <ProfilePortrait
                      avatar={id}
                      photoUrl={isDefaultTile ? googlePhoto : ''}
                      initials={isDefaultTile && (shownRole || googlePhoto) ? '' : profileInitials(normalizeName(draft.name) || accountName)}
                      size={38}
                    />
                    <span className="ap-sr-only">{tileTitle}</span>
                    {isSelected && <span className="ap-avatar-check" aria-hidden="true"><Glyph name="check" size={12} /></span>}
                  </label>
                )
              })}
            </div>
            <div className="ap-photo-upload-row">
              <input
                ref={photoInput}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handlePhotoSelected}
              />
              <button
                type="button"
                className={'ap-photo-upload-btn' + (draft.customPhoto ? ' is-active' : '')}
                onClick={() => photoInput.current?.click()}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span>{draft.customPhoto ? photoCopy.changePhoto : photoCopy.uploadPhoto}</span>
              </button>
              {draft.customPhoto && (
                <button
                  type="button"
                  className="ap-photo-remove-btn"
                  onClick={() => {
                    setPhotoError('')
                    setDraft({ ...draft, customPhoto: '' })
                  }}
                >
                  {photoCopy.removePhoto}
                </button>
              )}
            </div>
            {photoError && <p className="ap-handle-error" role="alert">{photoError}</p>}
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

function Preferences({ theme, reduceMotion, focusMode = false, guideMode = false, sceneNuance = true, voiceGender = 'female', change }) {
  const { t, activeLanguage } = useLanguage()
  const accountCopy = ACCOUNT_UI_COPY[activeLanguage] || ACCOUNT_UI_COPY.en
  const updatePref = (patch) => {
    triggerIOSHaptic('selection')
    change(patch)
  }
  return (
    <>
      <LanguageSelector profile />
      <fieldset className="ap-voice">
        <legend>{t('Study voice')}</legend>
        <div>
          {Object.entries(voices).map(([id, title]) => (
            <label key={id}>
              <input type="radio" name="voiceGender" checked={voiceGender === id} onChange={() => updatePref({ voiceGender: id })} />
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
              <input type="radio" name="theme" checked={theme === id} onChange={() => updatePref({ theme: id })} />
              <span className="ap-sample" aria-hidden="true"><i /><i /><i /></span>
              <span>{t(title)}</span>
              {theme === id && <Glyph name="check" size={16} />}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="ap-motion ap-guide-switch" type="button" role="switch" aria-checked={focusMode}
        onClick={() => updatePref({ focusMode: !focusMode })}>
        <div className="ap-switch-copy">
          <strong>{accountCopy.focusMode}</strong>
          <small>{accountCopy.focusModeHint}</small>
        </div>
        <span aria-hidden="true" />
      </button>
      <button className="ap-motion ap-guide-switch" type="button" role="switch" aria-checked={sceneNuance}
        onClick={() => updatePref({ sceneNuance: !sceneNuance })}>
        <div className="ap-switch-copy">
          <strong>{accountCopy.sceneNuance}</strong>
          <small>{accountCopy.sceneNuanceHint}</small>
        </div>
        <span aria-hidden="true" />
      </button>
      <button className="ap-motion ap-guide-switch" type="button" role="switch" aria-checked={guideMode}
        onClick={() => updatePref({ guideMode: !guideMode })}>
        <div className="ap-switch-copy">
          <strong>{accountCopy.guideMode}</strong>
          <small>{accountCopy.guideModeHint}</small>
        </div>
        <span aria-hidden="true" />
      </button>
      <button className="ap-motion" type="button" role="switch" aria-checked={reduceMotion}
        onClick={() => updatePref({ reduceMotion: !reduceMotion })}>
        {t('Reduce motion')}<span aria-hidden="true" />
      </button>
    </>
  )
}

function AccountPanel({ preferences, onClose, storageAvailable, orientationAnswers }) {
  const { t, activeLanguage } = useLanguage()
  const accountCopy = ACCOUNT_UI_COPY[activeLanguage] || ACCOUNT_UI_COPY.en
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
      <Profile preferences={preferences} orientationAnswers={orientationAnswers} onClose={onClose} />
      {storageAvailable === false && <small role="status">{t('Storage is unavailable. Progress may be lost when you close this tab.')}</small>}
      <Preferences {...preferences} />
      {!isArticoIOS && FloatingClockSettings && (
        <Suspense fallback={null}>
          <FloatingClockSettings />
        </Suspense>
      )}
      <Suspense fallback={null}>
        <FloatingNotesSettings />
      </Suspense>
      {!preferences.persistent && <small role="status">{t('Settings are saved for this visit only.')}</small>}
      <div className="ap-shortcuts">
        <a href="#/connect" onClick={onClose}>
          <Icon name="discuss" /><span>{t('Discussion with other learners')}</span><Glyph name="chevronRight" />
        </a>
      </div>
      <nav className="ap-legal-links" aria-label="Legal">
        <a href="#/privacy" onClick={onClose}>{accountCopy.privacy}</a>
        <span aria-hidden="true">·</span>
        <a href="#/terms" onClick={onClose}>{accountCopy.terms}</a>
      </nav>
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
