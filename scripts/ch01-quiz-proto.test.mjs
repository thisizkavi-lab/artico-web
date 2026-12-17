import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const REPO = path.resolve(import.meta.dirname, '..')
const LANGS = ['en', 'ja', 'ne', 'zh', 'ko']

test('Chapter 01 Check real situations prototype has 10 questions, 5-lang per-option explanations, and 100% dual-voice audio for all 40 options', () => {
  const l1 = JSON.parse(fs.readFileSync(path.join(REPO, 'public/social-fluency/lessons/lesson-1.json'), 'utf8'))
  const qs = l1.situationalQuestions
  assert.equal(qs.length, 10)

  const audioRoot = path.join(REPO, 'public/audio/artico-course/v1')
  const idx = JSON.parse(fs.readFileSync(path.join(audioRoot, 'index/lesson-001.json'), 'utf8'))

  for (const q of qs) {
    assert.equal(q.options.length, 4, `${q.id} options length`)
    assert.equal(new Set(q.options).size, 4, `${q.id} distinct options`)
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `${q.id} valid correctIndex`)
    assert.equal(q.optionExplanations?.length, 4, `${q.id} optionExplanations length`)
    for (const lang of LANGS) {
      assert.ok(q.prompt?.[lang]?.trim(), `${q.id} prompt.${lang}`)
      assert.ok(q.explanation?.[lang]?.trim(), `${q.id} explanation.${lang}`)
      for (let i = 0; i < 4; i++) {
        assert.ok(q.optionExplanations[i]?.[lang]?.trim(), `${q.id} optionExplanations[${i}].${lang}`)
      }
    }

    for (let i = 0; i < 4; i++) {
      const text = q.options[i]
      for (const suffix of ['', '__female', '__male']) {
        const key = `quiz-${q.id}-opt${i}${suffix}`
        const entry = idx.clips[key]
        assert.ok(Array.isArray(entry), `Missing clip key ${key}`)
        assert.equal(entry[0], text, `Transcript mismatch for ${key}`)
        const mp3Path = path.join(audioRoot, entry[1])
        assert.ok(fs.existsSync(mp3Path), `Missing MP3 ${mp3Path}`)
        assert.ok(fs.statSync(mp3Path).size > 1100, `MP3 too small: ${mp3Path}`)
      }
    }

    // Legacy correct-answer key preserved too
    for (const suffix of ['', '__female', '__male']) {
      const key = `quiz-${q.id}${suffix}`
      const entry = idx.clips[key]
      assert.ok(Array.isArray(entry), `Missing legacy key ${key}`)
      assert.equal(entry[0], q.options[q.correctIndex], `Legacy transcript mismatch ${key}`)
    }
  }
})
