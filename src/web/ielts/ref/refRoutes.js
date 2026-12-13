/**
 * Canonical Artico IELTS route builders using the product URL prefix
 * `#/application/tests/ielts`.
 */

export const IELTS_BASE = '#/application/tests/ielts'

export function refHomeHref(track) {
  return track === 'gt'
    ? `${IELTS_BASE}/home/study?track=gt`
    : `${IELTS_BASE}/home/study`
}

export function refOverviewHref(chapter = 1, track) {
  const params = new URLSearchParams()
  if (chapter >= 1 && chapter <= 4) params.set('part', String(chapter))
  if (track === 'gt') params.set('track', 'gt')
  const qs = params.toString()
  return `${IELTS_BASE}/overview/study${qs ? `?${qs}` : ''}`
}

export function refSkillHref(skill, mode = 'study', opts = {}) {
  const m = mode === 'practice' ? 'practice' : 'study'
  const params = new URLSearchParams()
  if (opts.part) params.set('part', String(opts.part))
  if (opts.tab) params.set('tab', opts.tab)
  if (opts.track === 'gt') params.set('track', 'gt')
  const qs = params.toString()
  return `${IELTS_BASE}/${skill}/${m}${qs ? `?${qs}` : ''}`
}

export function refPartIntroHref(skill, part, track) {
  return refSkillHref(skill, 'study', { part, tab: 'intro', track })
}

export function refPartStudyHref(skill, part, track) {
  return refSkillHref(skill, 'study', { part, track })
}

export function refPartPracticeHref(skill, part, track, short = false) {
  return refSkillHref(skill, 'practice', { part, tab: short ? 'short' : undefined, track })
}

export function refMocksHubHref(track) {
  return track === 'gt'
    ? `${IELTS_BASE}/mock/practice?track=gt`
    : `${IELTS_BASE}/mock/practice`
}

export function refGuidedHref(track) {
  return track === 'gt'
    ? `${IELTS_BASE}/guided/study?track=gt`
    : `${IELTS_BASE}/guided/study`
}

export function refSimulationHref(track) {
  return track === 'gt'
    ? `${IELTS_BASE}/simulation/practice?track=gt`
    : `${IELTS_BASE}/simulation/practice`
}
