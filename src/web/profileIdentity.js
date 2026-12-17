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
