// Per-learner isolated storage + guest-to-account migration & cloud sync.
// Keeps separate accounts isolated on shared browsers while preserving guest
// tour progress (Orientation, Level Zero, Ch. 01, Vocab 01-04) on first sign-in.

const MIGRATION_FLAG_PREFIX = 'artico.migrated.v1:'
const GUEST_KEYS = [
  'artico.web.learning.v1',
  'artico.preferences.v1',
  'artico-web-en:v5',
]

let activeUserId = null
let syncTimer = null
let cloudSyncEnabled = false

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
      // Seed new local account namespace with any guest progress so tour work is never lost
      for (const baseKey of GUEST_KEYS) {
        const nsKey = namespacedKey(baseKey, userId)
        if (!storage.getItem(nsKey)) {
          const guestVal = storage.getItem(baseKey)
          if (guestVal) storage.setItem(nsKey, guestVal)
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
      return rawStorage.getItem(namespacedKey(key))
    },
    setItem(key, value) {
      rawStorage.setItem(namespacedKey(key), value)
      if (activeUserId && cloudSyncEnabled && GUEST_KEYS.includes(key)) {
        scheduleCloudSync(rawStorage)
      }
    },
    removeItem(key) {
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
