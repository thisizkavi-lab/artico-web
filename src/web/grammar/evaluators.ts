// Shared worksheet evaluators for Artico Essential Grammar.
// Pure, zero-dependency, data-driven checks for inline transforms and Your Turn drafts.

import type { YourTurnCheckRule } from './types'

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019`]/g, "'")
    .replace(/[.!?,;:]+$/g, '')
    .replace(/\s+/g, ' ')
}

export function isTransformCorrect(input: string, accepted: string[]): boolean {
  const clean = normalizeAnswer(input)
  if (!clean) return false
  return accepted.some((ans) => normalizeAnswer(ans) === clean)
}

export interface YourTurnFeedback {
  tone: 'empty' | 'nudge' | 'good'
  message: string
}

export interface YourTurnLocaleMessages {
  minWordsMessage?: string
  hint?: string
  success?: string | null
  defaultSuccess?: string
}

export function evaluateYourTurn(
  rule: YourTurnCheckRule,
  raw: string,
  localeMessages?: YourTurnLocaleMessages,
): YourTurnFeedback {
  const text = raw.trim().replace(/[\u2018\u2019`]/g, "'")
  if (!text) return { tone: 'empty', message: '' }

  const minWords = rule.minWords ?? 4
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length < minWords) {
    return {
      tone: 'nudge',
      message:
        localeMessages?.minWordsMessage ??
        'Write a full short sentence so you can hear how the pattern sounds.',
    }
  }

  for (const group of rule.groups) {
    const matched = group.some((pattern) => {
      try {
        return new RegExp(pattern, 'i').test(text)
      } catch {
        return false
      }
    })
    if (!matched) {
      return { tone: 'nudge', message: localeMessages?.hint || rule.hint }
    }
  }

  return {
    tone: 'good',
    message:
      localeMessages?.success ||
      rule.success ||
      localeMessages?.defaultSuccess ||
      'Nice! Say it aloud once so the rhythm sticks.',
  }
}
