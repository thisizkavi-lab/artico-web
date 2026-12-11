import { STAGES_PART_A, LESSONS_PART_A } from './stages1to3.js'
import { STAGES_PART_B, LESSONS_PART_B } from './stages4to6.js'

export const JOBS_STAGES = [...STAGES_PART_A, ...STAGES_PART_B]

export const JOBS_LESSONS = [...LESSONS_PART_A, ...LESSONS_PART_B]

export function getJobsLesson(id) {
  return JOBS_LESSONS.find((l) => l.id === id) || null
}

export function getJobsStage(stageId) {
  return JOBS_STAGES.find((s) => s.id === stageId) || null
}

export function getStageLessons(stageId) {
  return JOBS_LESSONS.filter((l) => l.stageId === stageId)
}
