#!/usr/bin/env node
/**
 * Atomically switches all active Artico IELTS audio references from legacy robotic
 * macOS `say` `.m4a` files to our new `gemini-3.8-flash-tts` studio `.mp3` files,
 * verifies every single referenced MP3 exists on disk, and removes obsolete `.m4a`
 * files under public/audio/ielts/{sim,v2,sim25}/.
 */
import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(REPO_ROOT, 'public')

const TARGET_FILES = [
  'src/web/ielts/data/listeningPracticeBank.js',
  'src/web/ielts/data/speakingPracticeBank.js',
  'src/web/ielts/data/listeningCurriculum.js',
  'src/web/ielts/data/speakingCurriculum.js',
  'src/web/ielts/data/guidedTestsData.js',
  'src/web/ielts/data/mockFormsData.js',
  'src/web/ielts/data/mocks/formAc01.js',
  'src/web/ielts/data/mocks/formAc02.js',
  'src/web/ielts/data/mocks/formGt01.js',
  'src/web/ielts/data/mocks/formGt02.js',
  'src/web/ielts/ref/data/simTests/t04-shared.js',
  'src/web/ielts/ref/data/simTests/t05-shared.js',
  'src/web/ielts/ref/data/simTests/t06-shared.js',
  'src/web/ielts/ref/data/simTests/t07-shared.js',
  'src/web/ielts/ref/data/simTests/t08-shared.js',
  'src/web/ielts/ref/data/simTests/t09-shared.js',
  'src/web/ielts/ref/data/simTests/t10-shared.js',
  'src/web/ieltsV2.test.js',
]

// 1. Collect all referenced audio paths after .m4a -> .mp3 conversion and verify every MP3 exists
const missing = []
let plannedReplacements = 0

for (const rel of TARGET_FILES) {
  const full = path.join(REPO_ROOT, rel)
  const text = fs.readFileSync(full, 'utf8')
  const matches = [...text.matchAll(/audio\/ielts\/[a-zA-Z0-9_/-]+\.m4a/g)]
  for (const m of matches) {
    const mp3Rel = m[0].replace(/\.m4a$/, '.mp3')
    const mp3Full = path.join(PUBLIC_DIR, mp3Rel)
    if (!fs.existsSync(mp3Full) || fs.statSync(mp3Full).size < 2000) {
      missing.push(`${rel} -> ${mp3Rel}`)
    } else {
      plannedReplacements += 1
    }
  }
}

if (missing.length) {
  console.error(`[switch-mp3] ABORTING: ${missing.length} studio MP3 files missing or empty:`)
  missing.slice(0, 20).forEach((m) => console.error('  -', m))
  process.exit(1)
}

// 2. Apply .m4a -> .mp3 replacements across all active source files
for (const rel of TARGET_FILES) {
  const full = path.join(REPO_ROOT, rel)
  const text = fs.readFileSync(full, 'utf8')
  const updated = text.replace(/(audio\/ielts\/[a-zA-Z0-9_/-]+)\.m4a/g, '$1.mp3')
  if (updated !== text) {
    fs.writeFileSync(full, updated, 'utf8')
  }
}

// 3. Remove obsolete robotic macOS `say` .m4a files under public/audio/ielts/{sim,v2,sim25}
let removedCount = 0
let freedBytes = 0
for (const sub of ['sim', 'v2', 'sim25']) {
  const dir = path.join(PUBLIC_DIR, 'audio', 'ielts', sub)
  if (!fs.existsSync(dir)) continue
  for (const entry of fs.readdirSync(dir)) {
    if (!entry.endsWith('.m4a')) continue
    const p = path.join(dir, entry)
    freedBytes += fs.statSync(p).size
    fs.unlinkSync(p)
    removedCount += 1
  }
}

console.log(
  `[switch-mp3] Switched ${plannedReplacements} references to studio MP3s and deleted ${removedCount} robotic .m4a files (freed ${(freedBytes / (1024 * 1024)).toFixed(1)} MB).`
)
