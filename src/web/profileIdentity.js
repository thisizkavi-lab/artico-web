import { buildOrientationResult, choices, parseOrientationAnswers, roles } from './orientationProfile.js'

// These are local profile preferences, not credentials or unique usernames.
export const avatarOptions = [
  ['', 'Default avatar'],
  ['alex', 'Alex'],
  ['sara', 'Sara'],
  ['sam', 'Sam'],
  ['maya', 'Maya'],
  ['dan', 'Dan'],
]
export const nameLimit = 32
export const learningProfiles = Object.entries(roles).map(([id, role]) => ({ id, en: role.en, ja: role.ja }))
export const learningPortraits = {
  conversationalist: 'sara',
  thinker: 'maya',
  storyteller: 'sam',
  explorer: 'alex',
  collaborator: 'dan',
}

export function normalizeLearningRole(value) {
  return typeof value === 'string' && Object.hasOwn(roles, value) ? value : ''
}

export function suggestedLearningRole(raw) {
  const answers = parseOrientationAnswers(raw)
  const result = buildOrientationResult(answers)
  if (result) return result.roleId
  const chosen = choices.goal.find(goal => goal.id === answers.goal)
  return chosen ? Object.keys(chosen.weights)[0] : ''
}

export function effectiveProfileAvatar(avatar, role) {
  return normalizeAvatar(avatar) || learningPortraits[normalizeLearningRole(role)] || ''
}

export function normalizeName(value) {
  if (typeof value !== 'string') return ''
  // Keep the length limit without splitting a surrogate pair at the boundary.
  return value.trim().slice(0, nameLimit).replace(/[\uD800-\uDBFF]$/, '').trimEnd()
}

export function normalizeAvatar(value) {
  return avatarOptions.some(([id]) => id === value) ? value : ''
}

const MAX_CUSTOM_PHOTO_CHARS = 90_000
const CUSTOM_PHOTO_RE = /^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/

export function normalizeCustomPhoto(value) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > MAX_CUSTOM_PHOTO_CHARS) return ''
  return CUSTOM_PHOTO_RE.test(trimmed) ? trimmed : ''
}

export function normalizeExternalPhotoUrl(value) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 2048) return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' ? parsed.href : ''
  } catch {
    return ''
  }
}

/**
 * Resolves the conditional portrait shown in the top-right Account button,
 * mobile Account tab, and Account profile sheet:
 * 1) User-uploaded custom photo (when no preset avatar override is chosen)
 * 2) User-selected illustrated preset avatar (Alex, Sara, Sam, Maya, Dan)
 * 3) Signed-in Google profile photo (when using Google and no override is chosen)
 * 4) Learning profile illustrated portrait (from Orientation role)
 * 5) Name initials (local display name or signed-in account name)
 * 6) Default generic user icon
 */
export function resolveAccountPortrait({
  avatar = '',
  customPhoto = '',
  learningRole = '',
  googlePhoto = '',
  name = '',
  accountName = '',
} = {}) {
  const safeAvatar = normalizeAvatar(avatar)
  const safeCustom = normalizeCustomPhoto(customPhoto)
  const safeGoogle = normalizeExternalPhotoUrl(googlePhoto)
  const roleAvatar = learningPortraits[normalizeLearningRole(learningRole)] || ''
  const initials = profileInitials(normalizeName(name) || normalizeName(accountName))

  if (!safeAvatar && safeCustom) {
    return { kind: 'photo', photoUrl: safeCustom, avatar: '', initials, source: 'custom' }
  }
  if (safeAvatar) {
    return { kind: 'avatar', photoUrl: '', avatar: safeAvatar, initials, source: 'preset' }
  }
  if (safeGoogle) {
    return { kind: 'photo', photoUrl: safeGoogle, avatar: roleAvatar, initials, source: 'google' }
  }
  if (roleAvatar) {
    return { kind: 'avatar', photoUrl: '', avatar: roleAvatar, initials, source: 'role' }
  }
  if (initials) {
    return { kind: 'initials', photoUrl: '', avatar: '', initials, source: 'initials' }
  }
  return { kind: 'icon', photoUrl: '', avatar: '', initials: '', source: 'icon' }
}

// Empty input clears the optional handle; null indicates invalid input.
export function normalizeHandle(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed) return ''
  const handle = trimmed.replace(/^@/, '')
  return /^[a-z0-9_]{3,20}$/i.test(handle) ? handle.toLowerCase() : null
}

export function profileInitials(name) {
  return name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase()
}
