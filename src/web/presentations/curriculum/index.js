import { PRESENTATION_MODULES_A, PRESENTATION_LESSONS_A } from './modules1to3.js'
import { PRESENTATION_MODULES_B, PRESENTATION_LESSONS_B } from './modules4to6.js'

export const PRESENTATION_MODULES = [...PRESENTATION_MODULES_A, ...PRESENTATION_MODULES_B]

export const PRESENTATION_LESSONS = [...PRESENTATION_LESSONS_A, ...PRESENTATION_LESSONS_B]

export function getPresentationLesson(id) {
  return PRESENTATION_LESSONS.find((l) => l.id === id) || null
}

export function getPresentationModule(moduleId) {
  return PRESENTATION_MODULES.find((m) => m.id === moduleId) || null
}

export function getModuleLessons(moduleId) {
  return PRESENTATION_LESSONS.filter((l) => l.moduleId === moduleId)
}
