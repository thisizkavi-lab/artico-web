import { gunzipSync } from 'node:zlib'
import { NUANCE_GZIP_B64 } from './nuanceData.js'

let cachedMap = null

function getNuanceByLesson() {
  if (!cachedMap) {
    const raw = gunzipSync(Buffer.from(NUANCE_GZIP_B64, 'base64')).toString('utf8')
    cachedMap = JSON.parse(raw)
  }
  return cachedMap
}

/**
 * Overlays Option C whole-sentence nuanceItems onto an already-authorized
 * Social Fluency lesson JSON (Chapters 2-145), replacing any legacy single-string
 * `turn.nuance` field so Vercel Preview/Production match the canonical repo JSONs.
 */
export function applyLessonNuanceOverlay(lesson, lessonNumber) {
  if (!lesson || typeof lesson !== 'object') return lesson
  const byLesson = getNuanceByLesson()
  const turnMap = byLesson[String(lessonNumber)]
  if (!turnMap) return lesson

  const sections = Array.isArray(lesson.sections) ? lesson.sections : []
  for (const sec of sections) {
    const blocks = Array.isArray(sec?.blocks) ? sec.blocks : []
    for (const blk of blocks) {
      if (blk?.kind !== 'conversation' || !Array.isArray(blk.turns)) continue
      for (const turn of blk.turns) {
        if (turn?.id && Object.prototype.hasOwnProperty.call(turnMap, turn.id)) {
          turn.nuanceItems = turnMap[turn.id]
          if ('nuance' in turn) delete turn.nuance
          if ('nuanceTone' in turn) delete turn.nuanceTone
        }
      }
    }
  }
  return lesson
}
