import { useEffect, useRef, useState } from 'react'

export const READING_COURSE_STORAGE_KEY = 'artico.reading.course.v1'

export function createInitialReadingCourseState() {
  return {
    version: 2,
    completedUnits: [],
    passedCheckpoints: [],
    unitPages: {},
    unitPositions: {}, // { [unitId]: { pageIndex, scrollRatio, updatedAt } }
    savedWords: [],
    highlights: {}, // { [unitId]: [{ word, color: 'amber'|'sage'|'sky'|'rose', style: 'highlight'|'underline'|'strike' }] }
    sketches: {}, // { [unitKey]: [{ tool, color, width, points }] }
    bookmarks: [], // [{ id, unitId, unitTitle, locationIndex, locationLabel, name, createdAt }]
    collections: {}, // { [unitId]: string[] }
    readingHistory: [], // [{ unitId, visitedAt }]
    graduationSaved: [], // ['grad-01', ...]
    // Reading Support & Translation
    support: 'guided', // 'guided' | 'on-demand' | 'independent'
    glossLocale: 'auto', // 'auto' | 'en' | 'ja' | 'ko' | 'zh' | 'ne'
    jpMode: 'off', // kept for compatibility
    showCraftNotes: true,
    // Typography
    readFont: 'serif', // 'serif' | 'sans' | 'charter' | 'dyslexic'
    readSize: 'md', // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    readWeight: 'normal', // 'normal' | 'medium'
    lineHeight: 'normal', // 'tight' | 'normal' | 'airy'
    paraSpacing: 'normal', // 'compact' | 'normal' | 'wide'
    readMargins: 'standard', // 'narrow' | 'standard' | 'wide'
    // Reading Layout & Appearance
    readLayout: 'double', // 'double' | 'single' | 'scroll' | 'reflow'
    theme: 'paper', // 'light' | 'paper' | 'sepia' | 'dark'
    // Audio & Focus
    speed: 1, // 0.75 | 0.85 | 1 | 1.15
    focusGuide: false,
    wordHighlight: true,
    sfxOn: true,
    seenIntermediateIntro: false,
    lastUnitId: null,
  }
}

export function loadReadingCourseState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialReadingCourseState()
  }
  try {
    const raw = window.localStorage.getItem(READING_COURSE_STORAGE_KEY)
    if (!raw) return createInitialReadingCourseState()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return createInitialReadingCourseState()
    const base = createInitialReadingCourseState()
    return {
      ...base,
      ...parsed,
      completedUnits: Array.isArray(parsed.completedUnits) ? parsed.completedUnits : [],
      passedCheckpoints: Array.isArray(parsed.passedCheckpoints) ? parsed.passedCheckpoints : [],
      unitPages: parsed.unitPages && typeof parsed.unitPages === 'object' ? parsed.unitPages : {},
      unitPositions: parsed.unitPositions && typeof parsed.unitPositions === 'object' ? parsed.unitPositions : {},
      savedWords: Array.isArray(parsed.savedWords) ? parsed.savedWords : [],
      highlights: parsed.highlights && typeof parsed.highlights === 'object' ? parsed.highlights : {},
      sketches: parsed.sketches && typeof parsed.sketches === 'object' ? parsed.sketches : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      collections: parsed.collections && typeof parsed.collections === 'object' ? parsed.collections : {},
      readingHistory: Array.isArray(parsed.readingHistory) ? parsed.readingHistory : [],
      graduationSaved: Array.isArray(parsed.graduationSaved) ? parsed.graduationSaved : [],
      support: ['guided', 'on-demand', 'independent'].includes(parsed.support) ? parsed.support : base.support,
      glossLocale: ['auto', 'en', 'ja', 'ko', 'zh', 'ne'].includes(parsed.glossLocale) ? parsed.glossLocale : base.glossLocale,
      jpMode: ['off', 'subline', 'parallel'].includes(parsed.jpMode) ? parsed.jpMode : base.jpMode,
      showCraftNotes: parsed.showCraftNotes !== false,
      readFont: ['serif', 'sans', 'charter', 'dyslexic'].includes(parsed.readFont) ? parsed.readFont : base.readFont,
      readSize: ['xs', 'sm', 'md', 'lg', 'xl'].includes(parsed.readSize) ? parsed.readSize : base.readSize,
      readWeight: ['normal', 'medium'].includes(parsed.readWeight) ? parsed.readWeight : base.readWeight,
      lineHeight: ['tight', 'normal', 'airy'].includes(parsed.lineHeight) ? parsed.lineHeight : base.lineHeight,
      paraSpacing: ['compact', 'normal', 'wide'].includes(parsed.paraSpacing) ? parsed.paraSpacing : base.paraSpacing,
      readMargins: ['narrow', 'standard', 'wide'].includes(parsed.readMargins) ? parsed.readMargins : base.readMargins,
      readLayout: ['double', 'single', 'scroll', 'reflow'].includes(parsed.readLayout) ? parsed.readLayout : base.readLayout,
      theme: ['light', 'paper', 'sepia', 'dark'].includes(parsed.theme) ? parsed.theme : base.theme,
      speed: [0.75, 0.78, 0.85, 1, 1.15].includes(parsed.speed) ? parsed.speed : base.speed,
      focusGuide: Boolean(parsed.focusGuide),
      wordHighlight: parsed.wordHighlight !== false,
      sfxOn: parsed.sfxOn !== false,
      seenIntermediateIntro: Boolean(parsed.seenIntermediateIntro),
    }
  } catch {
    return createInitialReadingCourseState()
  }
}

export function saveReadingCourseState(next) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.setItem(READING_COURSE_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota / private-mode errors
  }
}

export function useReadingCourseStore() {
  const [state, setState] = useState(loadReadingCourseState)
  const ref = useRef(state)

  const update = (updater) => {
    const next = typeof updater === 'function' ? updater(ref.current) : { ...ref.current, ...updater }
    ref.current = next
    setState(next)
    saveReadingCourseState(next)
  }

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== READING_COURSE_STORAGE_KEY) return
      const fresh = loadReadingCourseState()
      ref.current = fresh
      setState(fresh)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return { state, update }
}
