import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const REPO = path.resolve(import.meta.dirname, '..')
const LANGS = ['en', 'ja', 'ne', 'zh', 'ko']
const SCRIPT_RE = {
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
  ne: /[\u0900-\u097F]/,
  zh: /[\u4E00-\u9FFF]/,
  ko: /[\uAC00-\uD7AF]/,
}

test('All 145 Social Fluency chapters have 10 situational questions, 5-lang per-option explanations, grounded Q6-Q10 answers, and 100% dual-voice audio', () => {
  const audioRoot = path.join(REPO, 'public/audio/artico-course/v1')
  let totalQuestions = 0
  let totalOptions = 0

  for (let n = 1; n <= 145; n++) {
    const lesson = JSON.parse(
      fs.readFileSync(path.join(REPO, `public/social-fluency/lessons/lesson-${n}.json`), 'utf8'),
    )
    const idx = JSON.parse(
      fs.readFileSync(path.join(audioRoot, `index/lesson-${String(n).padStart(3, '0')}.json`), 'utf8'),
    )
    const qs = lesson.situationalQuestions
    assert.equal(qs?.length, 10, `Ch ${n}: expected 10 situationalQuestions, got ${qs?.length}`)

    const taughtSet = new Set()
    for (const s of lesson.sections || []) {
      for (const b of s.blocks || []) {
        if (b.kind !== 'phrase-clusters') continue
        for (const cl of b.clusters || []) {
          if (cl.promptSpeaker === 'you') {
            for (const p of cl.prompts || []) if (p.en) taughtSet.add(p.en.trim())
          }
          for (const r of cl.replies || []) if (r.en) taughtSet.add(r.en.trim())
        }
      }
    }

    for (let qi = 0; qi < qs.length; qi++) {
      const q = qs[qi]
      totalQuestions++
      assert.equal(q.options.length, 4, `${q.id} options length`)
      assert.equal(new Set(q.options.map((o) => o.toLowerCase())).size, 4, `${q.id} distinct options`)
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `${q.id} valid correctIndex`)
      assert.equal(q.optionExplanations?.length, 4, `${q.id} optionExplanations length`)

      if (n >= 2 && qi >= 5) {
        assert.ok(
          taughtSet.has(q.options[q.correctIndex]),
          `${q.id}: new Q answer "${q.options[q.correctIndex]}" must be a verbatim taught phrase from Ch ${n}`,
        )
      }

      for (const lang of LANGS) {
        for (const [label, field] of [
          ['prompt', q.prompt],
          ['explanation', q.explanation],
          ...q.optionExplanations.map((oe, i) => [`optionExplanations[${i}]`, oe]),
        ]) {
          const val = (field?.[lang] || '').trim()
          assert.ok(val.length > 0, `${q.id} ${label}.${lang} missing`)
          if (SCRIPT_RE[lang]) {
            assert.match(val, SCRIPT_RE[lang], `${q.id} ${label}.${lang} missing native script`)
          }
        }
      }

      for (let i = 0; i < 4; i++) {
        totalOptions++
        const text = q.options[i]
        for (const suffix of ['', '__female', '__male']) {
          const key = `quiz-${q.id}-opt${i}${suffix}`
          const entry = idx.clips[key]
          assert.ok(Array.isArray(entry), `Ch ${n}: missing clip key ${key}`)
          assert.equal(entry[0], text, `Ch ${n}: transcript mismatch for ${key}`)
          const mp3Path = path.join(audioRoot, entry[1])
          assert.ok(fs.existsSync(mp3Path), `Ch ${n}: missing MP3 ${mp3Path}`)
          assert.ok(fs.statSync(mp3Path).size > 1100, `Ch ${n}: MP3 too small ${mp3Path}`)
        }
      }

      // Legacy correct-answer key preserved
      for (const suffix of ['', '__female', '__male']) {
        const key = `quiz-${q.id}${suffix}`
        const entry = idx.clips[key]
        assert.ok(Array.isArray(entry), `Ch ${n}: missing legacy key ${key}`)
        assert.equal(entry[0], q.options[q.correctIndex], `Ch ${n}: legacy transcript mismatch ${key}`)
      }
    }
  }

  assert.equal(totalQuestions, 1450)
  assert.equal(totalOptions, 5800)
})
