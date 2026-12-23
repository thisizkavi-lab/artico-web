/**
 * Neuroscience- and curriculum-grounded pace model for Artico's Orientation
 * Fluency Reality Calculator.
 *
 * All curriculum counts match the actual shipped catalog:
 * - Social Fluency: 145 chapters, 4,913 spoken phrases
 * - Vocabulary: 78 topics, 4,212 terms
 * Combined raw total: 9,125 items (~7,800 effective unique productive targets).
 */

export const COURSE_VOLUME = Object.freeze({
  socialChapters: 145,
  socialPhrases: 4913,
  vocabTopics: 78,
  vocabTerms: 4212,
  totalItems: 9125,
  uniqueTargets: 7800,
})

export const PACE_LIMITS = Object.freeze({
  minMinutes: 15,
  maxMinutes: 300,
  stepMinutes: 15,
  defaultMinutes: 120,
  sleepCapMinutes: 165,
})

export const PACE_PRESETS = Object.freeze([30, 60, 120, 180, 300])

const DAYS_PER_MONTH = 30.4375

const HOURS_TARGET = Object.freeze({
  basics: {
    course: 620,
    fluency: 1350,
  },
  scratch: {
    course: 740,
    fluency: 1650,
  },
})

function clampDailyMinutes(raw) {
  const n = Number(raw)
  if (!Number.isFinite(n)) return PACE_LIMITS.defaultMinutes
  return Math.min(
    PACE_LIMITS.maxMinutes,
    Math.max(PACE_LIMITS.minMinutes, Math.round(n)),
  )
}

function buildMonthRange(midMonths, lowFactor, highFactor) {
  const minMonths = Math.max(1, Math.round(midMonths * lowFactor))
  const maxMonths = Math.max(minMonths + 1, Math.round(midMonths * highFactor))
  return [minMonths, maxMonths]
}

/**
 * Calculate realistic steady-state daily time allocation and honest timeline
 * ranges for mastering Social Fluency + Vocabulary and reaching comfortable
 * everyday conversational fluency.
 *
 * @param {number} rawDailyMinutes - Daily time budget in minutes (15 to 300).
 * @param {'basics' | 'scratch'} [startingLevel='basics'] - Starting background.
 */
export function calculateFluencyPace(rawDailyMinutes, startingLevel = 'basics') {
  const dailyMinutes = clampDailyMinutes(rawDailyMinutes)
  const level = startingLevel === 'scratch' ? 'scratch' : 'basics'

  // Structured Artico study ramps smoothly toward the ~2.5-3h/day sleep
  // consolidation ceiling (165 min max), allocating extra hours to real
  // unscripted listening and live speaking.
  let articoMinutes
  if (dailyMinutes <= 90) {
    articoMinutes = dailyMinutes
  } else if (dailyMinutes <= 180) {
    articoMinutes = Math.round(90 + ((dailyMinutes - 90) * 50) / 90)
  } else {
    articoMinutes = Math.round(140 + ((dailyMinutes - 180) * 25) / 120)
  }

  const immersionMinutes = dailyMinutes - articoMinutes
  const newMinutes = Math.round(articoMinutes * 0.4)
  const reviewMinutes = articoMinutes - newMinutes

  // Below 60 min/day, forgetting-curve drag lowers net retained progress.
  const retentionFactor =
    dailyMinutes >= 60 ? 1 : 0.72 + ((dailyMinutes - 15) / 45) * 0.28

  const targets = HOURS_TARGET[level]

  // Real listening and speaking slightly ease review friction without letting
  // learners bypass the daily hippocampal encoding limit for new chapters.
  const effectiveCourseHoursPerDay =
    (articoMinutes / 60) * retentionFactor + (immersionMinutes / 60) * 0.14
  const courseMidMonths =
    targets.course / (effectiveCourseHoursPerDay * DAYS_PER_MONTH)
  const courseMonthsRange = buildMonthRange(courseMidMonths, 0.88, 1.14)

  // Live listening and speaking accelerate proceduralization, with gentle
  // cognitive fatigue after the first full hour of unscripted immersion.
  const immersionHours = immersionMinutes / 60
  const effectiveImmersionHours =
    Math.min(immersionHours, 1) * 1.05 + Math.max(0, immersionHours - 1) * 0.78
  const effectiveFluencyHoursPerDay =
    (articoMinutes / 60) * retentionFactor + effectiveImmersionHours
  const fluencyMidMonths =
    targets.fluency / (effectiveFluencyHoursPerDay * DAYS_PER_MONTH)
  const fluencyMonthsRange = buildMonthRange(fluencyMidMonths, 0.9, 1.16)

  const newItemsPerDay = Math.max(3, Math.round(newMinutes / 1.8))

  let tier
  if (dailyMinutes <= 30) {
    tier = 'low'
  } else if (dailyMinutes <= 90) {
    tier = 'steady'
  } else if (dailyMinutes <= 180) {
    tier = 'sweetspot'
  } else {
    tier = 'immersion'
  }

  const newPct = (newMinutes / dailyMinutes) * 100
  const reviewPct = (reviewMinutes / dailyMinutes) * 100
  const immersionPct = (immersionMinutes / dailyMinutes) * 100

  return {
    dailyMinutes,
    startingLevel: level,
    articoMinutes,
    newMinutes,
    reviewMinutes,
    immersionMinutes,
    newPct,
    reviewPct,
    immersionPct,
    newItemsPerDay,
    hitsSleepCap: dailyMinutes > 180,
    tier,
    courseMonthsRange,
    fluencyMonthsRange,
  }
}

function formatHalfYear(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

export function formatDurationRange(rangeMonths, lang = 'en') {
  const [minMo, maxMo] = rangeMonths

  if (minMo >= 96) {
    switch (lang) {
      case 'ja':
        return '8年以上'
      case 'zh':
        return '8 年以上'
      case 'ko':
        return '8년 이상'
      case 'ne':
        return '8 वर्षभन्दा बढी'
      default:
        return '8+ years'
    }
  }

  if (maxMo <= 18) {
    switch (lang) {
      case 'ja':
        return `約${minMo}〜${maxMo}か月`
      case 'zh':
        return `约 ${minMo} 至 ${maxMo} 个月`
      case 'ko':
        return `약 ${minMo}~${maxMo}개월`
      case 'ne':
        return `करिब ${minMo} देखि ${maxMo} महिना`
      default:
        return `~${minMo} to ${maxMo} months`
    }
  }

  const minYr = Math.max(1, Math.round((minMo / 12) * 2) / 2)
  const maxYr = Math.max(minYr + 0.5, Math.round((maxMo / 12) * 2) / 2)
  const minText = formatHalfYear(minYr)
  const maxText = formatHalfYear(maxYr)

  switch (lang) {
    case 'ja':
      return `約${minText}〜${maxText}年`
    case 'zh':
      return `约 ${minText} 至 ${maxText} 年`
    case 'ko':
      return `약 ${minText}~${maxText}년`
    case 'ne':
      return `करिब ${minText} देखि ${maxText} वर्ष`
    default:
      return `~${minText} to ${maxText} years`
  }
}

export function formatDailyDuration(minutes, lang = 'en') {
  const hrs = Math.floor(minutes / 60)
  const mins = minutes % 60

  switch (lang) {
    case 'ja': {
      const base =
        hrs === 0 ? `${mins}分` : mins === 0 ? `${hrs}時間` : `${hrs}時間${mins}分`
      return `${base} / 日`
    }
    case 'zh': {
      const base =
        hrs === 0
          ? `${mins} 分钟`
          : mins === 0
            ? `${hrs} 小时`
            : `${hrs} 小时 ${mins} 分钟`
      return `每天 ${base}`
    }
    case 'ko': {
      const base =
        hrs === 0 ? `${mins}분` : mins === 0 ? `${hrs}시간` : `${hrs}시간 ${mins}분`
      return `하루 ${base}`
    }
    case 'ne': {
      const base =
        hrs === 0
          ? `${mins} मिनेट`
          : mins === 0
            ? `${hrs} घण्टा`
            : `${hrs} घण्टा ${mins} मिनेट`
      return `दैनिक ${base}`
    }
    default: {
      if (hrs === 0) return `${mins} min / day`
      if (mins === 0) return `${hrs} ${hrs === 1 ? 'hour' : 'hours'} / day`
      return `${hrs}h ${mins}m / day`
    }
  }
}

export function formatShortDuration(minutes, lang = 'en') {
  const hrs = Math.floor(minutes / 60)
  const mins = minutes % 60

  switch (lang) {
    case 'ja':
      if (hrs === 0) return `${mins}分`
      if (mins === 0) return `${hrs}時間`
      return `${hrs}時間${mins}分`
    case 'zh':
      if (hrs === 0) return `${mins}分`
      if (mins === 0) return `${hrs}小时`
      return `${hrs}小时${mins}分`
    case 'ko':
      if (hrs === 0) return `${mins}분`
      if (mins === 0) return `${hrs}시간`
      return `${hrs}시간 ${mins}분`
    case 'ne':
      if (hrs === 0) return `${mins} मि.`
      if (mins === 0) return `${hrs} घण्टा`
      return `${hrs} घण्टा ${mins} मि.`
    default:
      if (hrs === 0) return `${mins}m`
      if (mins === 0) return `${hrs}h`
      return `${hrs}h ${mins}m`
  }
}
