// Pluggable entitlement and account-isolation adapter for Artico TOEIC.
// Supports local sandbox verification of guest preview, entitled full access,
// expired/refunded access (history preserved read-only), and cross-account isolation.

export const TOEIC_ACCOUNT_KEY = 'artico.toeic.account.v1'

export const TOEIC_SANDBOX_ACCOUNTS = {
  entitled: {
    id: 'entitled',
    tier: 'entitled',
    label: 'Full Access Learner',
    jaLabel: '有料会員（全解放）',
    summary: 'Full access to all Study lessons, Practice banks, 30-Q Diagnostic, Spaced Review, and Full-Length Mock Exams.',
    jaSummary: '全レッスン・実践演習・30問診断・間隔復習・200問模試をすべて利用できます。',
  },
  guest: {
    id: 'guest',
    tier: 'guest',
    label: 'Guest Free Preview',
    jaLabel: '無料プレビュー',
    summary: 'Includes Test Guide, 30-Q Diagnostic, and flagship Part 2 & Part 7 lessons and practice sets.',
    jaSummary: 'テストガイド・30問診断・Part 2とPart 7の代表的な学習と実践演習を体験できます。',
  },
  expired: {
    id: 'expired',
    tier: 'expired',
    label: 'Expired / Refunded Plan',
    jaLabel: '期限切れ・返金済みプラン',
    summary: 'Past scores and completed history stay readable, while locked practice banks and full mocks require renewal.',
    jaSummary: '過去の受験履歴と正答記録は引き続き閲覧できます。有料演習と模試の再開にはプラン更新が必要です。',
  },
  'account-b': {
    id: 'account-b',
    tier: 'entitled',
    label: 'Secondary Learner (Account B)',
    jaLabel: '別アカウント（検証用 B）',
    summary: 'Isolated storage namespace to verify zero cross-account progress leakage.',
    jaSummary: '学習記録のアカウント分離を検証するための独立ストレージ環境です。',
  },
}

const FREE_LESSONS = new Set([
  'l2-indirect-responses',
  'l2-prompt-openers',
  'r7-double-triple-synthesis',
  'r7-genre-scanning',
  'l1-photo-aspect',
  'r5-clause-skeleton',
])

const FREE_PRACTICE_TASKS = new Set([
  'prac-p2-pilot-01',
  'prac-p7-pilot-01',
  'prac-p2-set1',
  'prac-p7-double',
])

const FREE_FORMS = new Set([
  'diagnostic-30',
])

export function getActiveToeicAccountId() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'entitled'
    const stored = window.localStorage.getItem(TOEIC_ACCOUNT_KEY)
    if (stored && Object.hasOwn(TOEIC_SANDBOX_ACCOUNTS, stored)) return stored
    return 'entitled'
  } catch {
    return 'entitled'
  }
}

export function setActiveToeicAccountId(accountId) {
  const safeId = Object.hasOwn(TOEIC_SANDBOX_ACCOUNTS, accountId) ? accountId : 'entitled'
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(TOEIC_ACCOUNT_KEY, safeId)
    }
  } catch {
    // Ignore storage quota or private-mode errors
  }
  return TOEIC_SANDBOX_ACCOUNTS[safeId]
}

export function getToeicAccount(accountId = getActiveToeicAccountId()) {
  return TOEIC_SANDBOX_ACCOUNTS[accountId] || TOEIC_SANDBOX_ACCOUNTS.entitled
}

export function checkToeicAccess(resourceType, resourceId, accountId = getActiveToeicAccountId()) {
  const account = getToeicAccount(accountId)
  if (account.tier === 'entitled') {
    return { allowed: true, reason: 'entitled', account }
  }
  if (resourceType === 'overview' || resourceType === 'review') {
    return { allowed: true, reason: 'always-free', account }
  }
  if (account.tier === 'guest') {
    if (resourceType === 'lesson' && FREE_LESSONS.has(resourceId)) {
      return { allowed: true, reason: 'free-preview', account }
    }
    if (resourceType === 'practice' && FREE_PRACTICE_TASKS.has(resourceId)) {
      return { allowed: true, reason: 'free-preview', account }
    }
    if (resourceType === 'mock' && FREE_FORMS.has(resourceId)) {
      return { allowed: true, reason: 'free-preview', account }
    }
    return {
      allowed: false,
      reason: 'guest-locked',
      account,
      message: 'Included in the full Artico TOEIC course. Try the free 30-question diagnostic or Part 2 & Part 7 samples first.',
      jaMessage: 'このセットは有料プランに含まれています。まずは無料の30問診断やPart 2・Part 7サンプルをお試しください。',
    }
  }
  if (account.tier === 'expired') {
    if (resourceType === 'mock' && FREE_FORMS.has(resourceId)) {
      return { allowed: true, reason: 'free-preview', account }
    }
    return {
      allowed: false,
      reason: 'expired-locked',
      account,
      message: 'Your TOEIC course access has expired. Your past results remain saved, and renewing unlocks all practice banks and mock forms.',
      jaMessage: 'プランの有効期限が切れています。これまでの学習履歴は保持されたまま、更新後すぐに全演習と模試を再開できます。',
    }
  }
  return { allowed: false, reason: 'unknown', account }
}

export function isFreePreviewResource(resourceType, resourceId) {
  if (resourceType === 'lesson') return FREE_LESSONS.has(resourceId)
  if (resourceType === 'practice') return FREE_PRACTICE_TASKS.has(resourceId)
  if (resourceType === 'mock') return FREE_FORMS.has(resourceId)
  return false
}
