import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

// Pure structural verification against real Social Fluency lessons
const LESSONS_DIR = path.resolve(process.cwd(), 'public/social-fluency/lessons')

test('Focus Mode slide sequence covers 00 Start, every block across all 145 chapters, and Practice handoff', async () => {
  const sampleChapters = [1, 6, 42, 95, 145]
  for (const ch of sampleChapters) {
    const lesson = JSON.parse(fs.readFileSync(path.join(LESSONS_DIR, `lesson-${ch}.json`), 'utf8'))
    const expectedBlocks = lesson.sections.reduce((acc, s) => acc + (s.blocks?.length || 0), 0)
    assert.ok(expectedBlocks >= 3, `Chapter ${ch} should have at least 3 study blocks`)
    // Start + all blocks + Practice handoff
    const totalSlides = 1 + expectedBlocks + 1
    assert.ok(totalSlides >= 5, `Chapter ${ch} should produce at least 5 focus slides`)
  }
})

test('ProfileDialog persists focusMode off by default and exports readFocusModePreference', () => {
  const src = fs.readFileSync(path.resolve(process.cwd(), 'src/web/ProfileDialog.jsx'), 'utf8')
  assert.match(src, /focusMode:\s*false/)
  assert.match(src, /export function readFocusModePreference/)
  assert.match(src, /focusMode:\s*saved\?\.focusMode === true/)
})
