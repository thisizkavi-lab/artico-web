import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const SPEC_DIR = '/Users/kavi/.gemini/antigravity/brain/160a05f1-3ae0-442d-803d-541846e3a404/scratch/vocab_specs'

const lessonArgs = process.argv.slice(2).map((n) => Number(n)).filter(Boolean)
if (lessonArgs.length === 0) {
  console.error('Usage: node scripts/verify-vocab-svg-lesson.mjs <lessonNum> [lessonNum2 ...]')
  process.exit(1)
}

const normalize = (t) =>
  String(t || '')
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')
    .trim()

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error',
})

let failed = false

try {
  for (const num of lessonArgs) {
    const pad = String(num).padStart(2, '0')
    const specPath = path.join(SPEC_DIR, `lesson-${pad}.json`)
    const modRel = `/src/web/vocab-svg/lessons/lesson${pad}.jsx`
    const absMod = path.resolve('.' + modRel)

    if (!fs.existsSync(absMod)) {
      console.error(`[FAIL] Lesson ${pad}: missing file ${modRel}`)
      failed = true
      continue
    }

    const sourceCode = fs.readFileSync(absMod, 'utf8')
    if (sourceCode.includes('\u2014')) {
      console.error(`[FAIL] Lesson ${pad}: contains forbidden em dash (\\u2014)`)
      failed = true
    }

    const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'))
    const mod = await vite.ssrLoadModule(modRel)
    const map = mod.LESSON_VECTORS || mod.default
    if (!map || typeof map !== 'object') {
      console.error(`[FAIL] Lesson ${pad}: must export LESSON_VECTORS object`)
      failed = true
      continue
    }

    const normMap = new Map()
    for (const [k, fn] of Object.entries(map)) {
      normMap.set(normalize(k), fn)
    }

    const allItems = spec.groups.flatMap((g) => g.items)
    const missing = []
    const badMarkup = []
    const leakedWords = []
    const signatures = new Map()

    for (const [idx, item] of allItems.entries()) {
      const fn = map[item.term] || normMap.get(normalize(item.term))
      if (typeof fn !== 'function') {
        missing.push(item.term)
        continue
      }
      const uid = `v${pad}i${idx}`
      let html = ''
      try {
        const el = fn(uid, item.term)
        html = renderToStaticMarkup(el)
      } catch (err) {
        badMarkup.push(`${item.term} (render error: ${err.message})`)
        continue
      }

      if (!html.includes('<svg') || !html.includes('viewBox="0 0 304 192"')) {
        badMarkup.push(`${item.term} (missing <svg viewBox="0 0 304 192">)`)
      }

      // Check that no <text> node leaks the alphabetic English target word (>2 letters)
      const textContents = [...html.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/gi)].map((m) =>
        m[1].replace(/<[^>]+>/g, '').trim().toLowerCase(),
      )
      const headWords = normalize(item.term)
        .split(/[\s/(),'-]+/)
        .filter((w) => /^[a-z]{3,}$/.test(w))
      for (const txt of textContents) {
        if (headWords.some((hw) => txt.includes(hw))) {
          leakedWords.push(`${item.term} -> <text>${txt}</text>`)
        }
      }

      // Normalize uid out of markup to check uniqueness across terms
      const sig = html.replaceAll(uid, 'UID')
      signatures.set(sig, (signatures.get(sig) || 0) + 1)
    }

    const uniqueRatio = signatures.size / Math.max(1, allItems.length)

    if (missing.length > 0) {
      console.error(`[FAIL] Lesson ${pad} (${spec.topic}): missing ${missing.length}/${allItems.length} terms:`, missing.slice(0, 10))
      failed = true
    }
    if (badMarkup.length > 0) {
      console.error(`[FAIL] Lesson ${pad}: invalid SVG markup:`, badMarkup.slice(0, 5))
      failed = true
    }
    if (leakedWords.length > 0) {
      console.error(`[FAIL] Lesson ${pad}: English word leaked inside <text> (breaks Practice recall):`, leakedWords.slice(0, 5))
      failed = true
    }
    if (uniqueRatio < 0.9) {
      console.error(`[FAIL] Lesson ${pad}: low visual uniqueness (${signatures.size} unique SVGs for ${allItems.length} terms = ${(uniqueRatio * 100).toFixed(0)}%; require >=90% distinct SVGs!)`)
      failed = true
    }

    if (!missing.length && !badMarkup.length && !leakedWords.length && uniqueRatio >= 0.9) {
      console.log(`[PASS] Lesson ${pad} (${spec.topic}): ${allItems.length}/${allItems.length} terms verified, ${signatures.size} distinct SVGs (${(uniqueRatio * 100).toFixed(0)}% unique).`)
    }
  }
} finally {
  await vite.close()
}

if (failed) process.exit(1)
