// Per-learner isolated storage + guest-to-account migration & cloud sync.
// Keeps separate accounts isolated on shared browsers. When accounts mode is
// active on the web, signed-out guest progress stays temporary in sessionStorage
// (surviving OAuth sign-in redirects so first sign-in migrates it to the account),
// while signing in saves progress persistently and syncs it to the cloud.
import { isProtectedMode } from './accessPolicy'

const MIGRATION_FLAG_PREFIX = 'artico.migrated.v1:'
const PREFS_KEY = 'artico.preferences.v1'
const GUEST_KEYS = [
  'artico.web.learning.v1',
  PREFS_KEY,
  'artico-web-en:v5',
]

let activeUserId = null
let syncTimer = null
let cloudSyncEnabled = false

function getGuestSessionStorage() {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage : null
  } catch {
    return null
  }
}

function isEphemeralGuestProgressKey(key) {
  return isProtectedMode() && !activeUserId && key !== PREFS_KEY
}

function namespacedKey(key, userId = activeUserId) {
  if (!userId || !GUEST_KEYS.includes(key)) return key
  return `${key}::${userId}`
}

export function getActiveLearnerId() {
  return activeUserId
}

export function selectLearner(userId, storage) {
  activeUserId = userId || null
  if (!userId || !storage) return
  try {
    const flag = MIGRATION_FLAG_PREFIX + userId
    if (!storage.getItem(flag)) {
      const session = getGuestSessionStorage()
      // Seed new local account namespace with any guest progress so work done
      // right before signing in is never lost.
      for (const baseKey of GUEST_KEYS) {
        const nsKey = namespacedKey(baseKey, userId)
        if (!storage.getItem(nsKey)) {
          const guestVal = (baseKey !== PREFS_KEY ? session?.getItem(baseKey) : null) || storage.getItem(baseKey)
          if (guestVal) storage.setItem(nsKey, guestVal)
        }
        if (baseKey !== PREFS_KEY) {
          try { session?.removeItem(baseKey) } catch { /* ignore */ }
        }
      }
      storage.setItem(flag, '1')
    }
  } catch {
    // Private browsing mode
  }
}

export function learnerStorage(rawStorage) {
  if (!rawStorage) return rawStorage
  return {
    getItem(key) {
      if (isEphemeralGuestProgressKey(key)) {
        const session = getGuestSessionStorage()
        if (session) return session.getItem(key)
      }
      return rawStorage.getItem(namespacedKey(key))
    },
    setItem(key, value) {
      if (isEphemeralGuestProgressKey(key)) {
        const session = getGuestSessionStorage()
        if (session) {
          session.setItem(key, value)
          return
        }
      }
      rawStorage.setItem(namespacedKey(key), value)
      if (activeUserId && cloudSyncEnabled && GUEST_KEYS.includes(key)) {
        scheduleCloudSync(rawStorage)
      }
    },
    removeItem(key) {
      if (isEphemeralGuestProgressKey(key)) {
        const session = getGuestSessionStorage()
        if (session) {
          session.removeItem(key)
          return
        }
      }
      rawStorage.removeItem(namespacedKey(key))
    },
  }
}

function safeParseJson(str) {
  if (!str) return null
  try {
    const parsed = JSON.parse(str)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export async function hydrateCloudProgress(userId, rawStorage) {
  if (!userId || !rawStorage) return
  cloudSyncEnabled = true
  try {
    const res = await fetch('/api/artico/progress', { credentials: 'same-origin' })
    if (!res.ok) return
    const { progress } = await res.json()
    if (progress && typeof progress === 'object') {
      const hasCloudLearning = progress.learning && Object.keys(progress.learning).length > 0
      const hasCloudPrefs = progress.preferences && Object.keys(progress.preferences).length > 0
      const hasCloudSocial = progress.social_store && Object.keys(progress.social_store).length > 0
      if (hasCloudLearning) {
        rawStorage.setItem(namespacedKey('artico.web.learning.v1', userId), JSON.stringify(progress.learning))
      }
      if (hasCloudPrefs) {
        rawStorage.setItem(namespacedKey('artico.preferences.v1', userId), JSON.stringify(progress.preferences))
      }
      if (hasCloudSocial) {
        rawStorage.setItem(namespacedKey('artico-web-en:v5', userId), JSON.stringify(progress.social_store))
      }
      // If cloud had nothing yet, upload any migrated guest progress immediately
      if (!hasCloudLearning && !hasCloudSocial) {
        await pushCloudProgressNow(rawStorage)
      }
    } else {
      await pushCloudProgressNow(rawStorage)
    }
  } catch {
    // Non-fatal: local per-account storage remains intact
  }
}

export async function pushCloudProgressNow(rawStorage) {
  if (!activeUserId || !rawStorage) return
  try {
    const learning = safeParseJson(rawStorage.getItem(namespacedKey('artico.web.learning.v1'))) || {}
    const preferences = safeParseJson(rawStorage.getItem(namespacedKey('artico.preferences.v1'))) || {}
    const socialStore = safeParseJson(rawStorage.getItem(namespacedKey('artico-web-en:v5'))) || {}
    if (!Object.keys(learning).length && !Object.keys(preferences).length && !Object.keys(socialStore).length) return
    await fetch('/api/artico/progress', {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ learning, preferences, socialStore }),
    })
  } catch {
    // Retry on next state save
  }
}

export function scheduleCloudSync(rawStorage) {
  if (!activeUserId || !cloudSyncEnabled) return
  if (syncTimer) clearTimeout(syncTimer)
  syncTimer = setTimeout(() => {
    syncTimer = null
    void pushCloudProgressNow(rawStorage)
  }, 1500)
}
