// Modular registry of all 44 standalone Business English lessons across Parts 1-6,
// automatically enriched with each lesson's extractable Spoken Formulas.

import type { BusinessLessonData } from '../types'
import { ALL_BUSINESS_FORMULAS } from '../formulas'
import { PART_01_LESSONS } from './part01'
import { PART_02_LESSONS } from './part02'
import { PART_03_LESSONS } from './part03'
import { PART_04_LESSONS } from './part04'
import { PART_05_LESSONS } from './part05'
import { PART_06_LESSONS } from './part06'

const RAW_LESSONS: Record<string, BusinessLessonData> = {
  ...PART_01_LESSONS,
  ...PART_02_LESSONS,
  ...PART_03_LESSONS,
  ...PART_04_LESSONS,
  ...PART_05_LESSONS,
  ...PART_06_LESSONS,
}

export const ALL_BUSINESS_LESSONS: Record<string, BusinessLessonData> = Object.fromEntries(
  Object.entries(RAW_LESSONS).map(([id, lesson]) => [
    id,
    {
      ...lesson,
      formulas: lesson.formulas ?? ALL_BUSINESS_FORMULAS[id] ?? [],
    },
  ]),
)

export function getBusinessLesson(lessonId: string): BusinessLessonData | null {
  const padded = lessonId.padStart(2, '0')
  return ALL_BUSINESS_LESSONS[padded] ?? null
}
