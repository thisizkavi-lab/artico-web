import { FLAGSHIP_PRACTICE_TASKS } from './flagshipPractice.js'
import { EXPANDED_PRACTICE_TASKS } from './expandedPractice.js'

export const ALL_TOEIC_PRACTICE_TASKS = [
  ...FLAGSHIP_PRACTICE_TASKS,
  ...EXPANDED_PRACTICE_TASKS,
].sort((a, b) => a.part - b.part || a.id.localeCompare(b.id))

export function getPracticeTasks(section, partFilter = null, difficultyFilter = null) {
  return ALL_TOEIC_PRACTICE_TASKS.filter((task) => {
    if (section && task.section !== section) return false
    if (partFilter !== null && partFilter !== undefined && task.part !== Number(partFilter)) return false
    if (difficultyFilter && task.difficulty !== difficultyFilter) return false
    return true
  })
}

export function getPracticeTaskById(taskId) {
  return ALL_TOEIC_PRACTICE_TASKS.find((task) => task.id === taskId) ?? null
}
