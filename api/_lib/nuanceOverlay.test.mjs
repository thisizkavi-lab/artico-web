import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { applyLessonNuanceOverlay } from './nuanceOverlay.js'

const REPO_ROOT = path.resolve(import.meta.dirname, '../..')

test('applyLessonNuanceOverlay injects valid Option C nuanceItems across all paid chapters 2-145', () => {
  let totalTurns = 0
  for (let n = 2; n <= 145; n++) {
    const fp = path.join(REPO_ROOT, `public/social-fluency/lessons/lesson-${n}.json`)
    const canonical = JSON.parse(fs.readFileSync(fp, 'utf8'))
    // Simulate a legacy cached lesson JSON from Supabase Storage with no nuanceItems and legacy nuance
    const simulated = structuredClone(canonical)
    for (const sec of simulated.sections || []) {
      for (const blk of sec.blocks || []) {
        if (blk.kind === 'conversation' && blk.mode !== 'email-thread') {
          for (const t of blk.turns || []) {
            delete t.nuanceItems
            t.nuance = { en: 'stale legacy note' }
          }
        }
      }
    }

    applyLessonNuanceOverlay(simulated, n)

    for (const sec of simulated.sections || []) {
      for (const blk of sec.blocks || []) {
        if (blk.kind === 'conversation' && blk.mode !== 'email-thread') {
          for (const t of blk.turns || []) {
            assert.ok(Array.isArray(t.nuanceItems) && t.nuanceItems.length >= 2, `Lesson ${n} turn ${t.id} missing nuanceItems`)
            assert.equal('nuance' in t, false, `Lesson ${n} turn ${t.id} should strip stale legacy nuance`)
            totalTurns++
          }
        }
      }
    }
  }
  assert.equal(totalTurns, 1154)
})
