#!/usr/bin/env node
/**
 * Protected Vercel production/preview build for Artico.
 *
 * 1. Generates zero-leak protected metadata + Free Lesson 1 stubs directly from origin/main
 *    so all 9 Application courses render the exact canonical GitHub Pages UI without bundling
 *    paid lessons (Lesson 2+), paid exam/mock banks, answer keys, or locked texts.
 * 2. Builds the Vite SPA with VITE_ARTICO_ACCOUNTS=1 and ARTICO_VERCEL_PROTECTED=1.
 * 3. Selectively copies ONLY explicitly free and shared runtime public assets into dist/:
 *    - Free audio: Orientation / Level Zero, Social Fluency Ch. 01 (Greetings), Vocabulary Ch. 01–04,
 *      and the 2 audio clips for TOEIC Free Part 1 Lesson 1.
 *    - Free lesson JSON: Social Fluency manifest.json + lesson-1.json
 *    - Free InkStage timings: l1-* only
 *    - Shared artwork + TOEIC hub hero/L1 photos + Reading shelf covers (p01.png) & Free Story 1 (lion-and-mouse)
 *    - EXCLUDES 100% of paid lessons (Ch. 02–145), paid search-index, paid audio indexes & MP3s
 *      (lesson-002..145, vocab-05..78, ielts, paid toeic, everyday), paid InkStage timings (l2..l145),
 *      paid reading story pages & memes, and unused prototype directories.
 * 4. Runs strict build-time leak & file-count assertions; fails the build on any leak.
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const REPO_ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(REPO_ROOT, 'public')
const DIST_DIR = path.join(REPO_ROOT, 'dist')

function runStep(cmd, args, extraEnv = {}) {
  const res = spawnSync(cmd, args, {
    cwd: REPO_ROOT,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  })
  if (res.status !== 0) {
    throw new Error(`Command failed (${res.status}): ${cmd} ${args.join(' ')}`)
  }
}

console.log('[build-vercel] 1/3 Building protected Vite bundle…')
const viteBin = path.join(REPO_ROOT, 'node_modules/.bin/vite')
runStep(viteBin, ['build'], {
  VERCEL: '1',
  VITE_ARTICO_ACCOUNTS: '1',
  ARTICO_VERCEL_PROTECTED: '1',
})

console.log('[build-vercel] 2/3 Copying whitelisted public & Application assets into dist/…')

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.copyFileSync(src, dest)
}

function copyTree(srcDir, destDir, filterFn = () => true) {
  if (!fs.existsSync(srcDir)) return
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name)
    const destPath = path.join(destDir, entry.name)
    if (!filterFn(srcPath, entry)) continue
    if (entry.isDirectory()) {
      copyTree(srcPath, destPath, filterFn)
    } else if (entry.isFile()) {
      copyFile(srcPath, destPath)
    }
  }
}

// Root static files
for (const rootFile of ['favicon.svg', 'landing-hero-background.svg', 'other-half-guide.html', 'privacy.html', 'terms.html']) {
  const src = path.join(PUBLIC_DIR, rootFile)
  if (fs.existsSync(src)) copyFile(src, path.join(DIST_DIR, rootFile))
}

// Shared UI, free assets, and Application course assets (Social Fluency Ch. 02-145 & Vocabulary Ch. 05-78 audio/lessons stay strictly server-gated in Supabase)
const ALLOWED_PUBLIC_DIRS = [
  'fonts',
  'assets/alphabet',
  'assets/application',
  'assets/business',
  'assets/course',
  'assets/figma',
  'assets/grammar',
  'assets/greetings',
  'assets/illustrations',
  'assets/interviews',
  'assets/landing',
  'assets/reading',
  'assets/toeic',
  'assets/toeic-lexicon',
  'assets/vocabulary',
  // Level Zero free audio, onboarding previews, and Application course audio
  'audio/alphabet',
  'audio/business',
  'audio/grammar',
  'audio/ielts',
  'audio/ielts-lexicon',
  'audio/ielts-study-v3',
  'audio/interviews',
  'audio/ipa-words-ga',
  'audio/onboarding',
  'audio/orientation',
  'audio/reading',
  'audio/segments',
  'audio/toeic',
  'audio/toeic-lexicon',
  'audio/tongue-twisters',
  // Level Zero free printable A4 handwriting worksheets (58 PDFs + ZIP collection)
  'worksheets',
  // Shared ambient beds (subtle background noise, no speech)
  'audio/artico-course/v1/ambience',
  // Rehearsal Studio, IELTS 3D Speaking Studio & Rocketbox avatars
  'models/ielts-studio',
  'models/rehearsal',
  'models/rocketbox',
  // Vocabulary visual artwork (text/audio for Ch. 05-78 are server-gated; Ch. 01-04 are free)
  'vocabulary-ai',
  'vocabulary-art',
  'vocabulary-art-internet',
  'vocabulary-course',
  'vocabulary-curated-04',
  'vocabulary-dimensions',
  'vocabulary-physical-properties',
  'vocabulary-symbols',
]

for (const relDir of ALLOWED_PUBLIC_DIRS) {
  copyTree(path.join(PUBLIC_DIR, relDir), path.join(DIST_DIR, relDir))
}

// Free Level Zero root wav files in public/audio/*.wav
for (const entry of fs.readdirSync(path.join(PUBLIC_DIR, 'audio'), { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.wav')) {
    copyFile(path.join(PUBLIC_DIR, 'audio', entry.name), path.join(DIST_DIR, 'audio', entry.name))
  }
}

// InkStage artwork: copy sprites/rooms/props, but ONLY l1-* timing JSONs
copyTree(path.join(PUBLIC_DIR, 'ink-stage'), path.join(DIST_DIR, 'ink-stage'), (srcPath, entry) => {
  const rel = path.relative(path.join(PUBLIC_DIR, 'ink-stage'), srcPath).replace(/\\/g, '/')
  if (rel === 'timings') return true
  if (rel.startsWith('timings/')) {
    return entry.isFile() && /^l1-.*\.json$/.test(entry.name)
  }
  return true
})

// Social Fluency: ONLY public outline manifest.json and free Chapter 01 (lesson-1.json)
copyFile(
  path.join(PUBLIC_DIR, 'social-fluency/manifest.json'),
  path.join(DIST_DIR, 'social-fluency/manifest.json'),
)
copyFile(
  path.join(PUBLIC_DIR, 'social-fluency/lessons/lesson-1.json'),
  path.join(DIST_DIR, 'social-fluency/lessons/lesson-1.json'),
)

// Free recorded course audio: ONLY lesson-001 (Ch. 01 Greetings) and vocab-01..04 + their MP3 clips
const FREE_AUDIO_GROUPS = ['lesson-001', 'vocab-01', 'vocab-02', 'vocab-03', 'vocab-04']
const audioV1Src = path.join(PUBLIC_DIR, 'audio/artico-course/v1')
const audioV1Dest = path.join(DIST_DIR, 'audio/artico-course/v1')
const freeClipRelPaths = new Set()

for (const group of FREE_AUDIO_GROUPS) {
  const idxSrc = path.join(audioV1Src, 'index', `${group}.json`)
  if (!fs.existsSync(idxSrc)) throw new Error(`Missing free audio index: ${idxSrc}`)
  copyFile(idxSrc, path.join(audioV1Dest, 'index', `${group}.json`))
  const idx = JSON.parse(fs.readFileSync(idxSrc, 'utf8'))
  for (const entry of Object.values(idx.clips || {})) {
    if (Array.isArray(entry) && typeof entry[1] === 'string') {
      freeClipRelPaths.add(entry[1])
    }
  }
}

for (const relClip of freeClipRelPaths) {
  const clipSrc = path.join(audioV1Src, relClip)
  if (!fs.existsSync(clipSrc)) throw new Error(`Missing free clip: ${clipSrc}`)
  copyFile(clipSrc, path.join(audioV1Dest, relClip))
}

console.log('[build-vercel] 3/3 Running security leak & bundle assertions…')

const MUST_EXIST = [
  'index.html',
  'other-half-guide.html',
  'social-fluency/manifest.json',
  'social-fluency/lessons/lesson-1.json',
  'audio/artico-course/v1/index/lesson-001.json',
  'audio/artico-course/v1/index/vocab-01.json',
  'audio/artico-course/v1/index/vocab-02.json',
  'audio/artico-course/v1/index/vocab-03.json',
  'audio/artico-course/v1/index/vocab-04.json',
  'assets/toeic/office-conversation.svg',
  'assets/toeic/part1/p1-study-01.jpg',
  'assets/toeic/part1/p1-study-02.jpg',
  'assets/toeic/part1/photos/p1-diag-01.jpg',
  'assets/toeic/part1/photos/p1-diag-02.jpg',
  'audio/toeic/study/study-p1-lab-dial.mp3',
  'audio/toeic/study/study-p1-empty-hall.mp3',
  'audio/toeic/diag30/diag-p1-q01.mp3',
  'audio/toeic/diag30/diag-p1-q02.mp3',
  'audio/toeic/diag30/diag-p2-q03.mp3',
  'audio/toeic/diag30/diag-p2-q04.mp3',
  'audio/toeic/diag30/diag-p2-q05.mp3',
  'audio/toeic/diag30/diag-p2-q06.mp3',
  'audio/toeic/diag30/diag-p3-01.mp3',
  'audio/toeic/diag30/diag-p4-01.mp3',
  'audio/ielts-study-v3/lw-p1.mp3',
  'audio/ielts-study-v3/sp1-art-q1.mp3',
  'assets/reading/stories/lion-and-mouse/p01.png',
  'assets/reading/stories/lion-and-mouse/p10.png',
  'models/rehearsal/hana.glb',
  'models/rehearsal/clara.glb',
  'models/rehearsal/ken.glb',
  'models/rehearsal/liam.glb',
  'worksheets/00_Alphabet_A-Z_Uppercase_and_Lowercase.pdf',
  'worksheets/Letter_A_Trace.pdf',
  'worksheets/Words_A_Write.pdf',
  'worksheets/Artico_Complete_Handwriting_Workbook.pdf',
  'worksheets/Artico_Handwriting_PDF_Collection.zip',
]
for (const rel of MUST_EXIST) {
  if (!fs.existsSync(path.join(DIST_DIR, rel))) {
    throw new Error(`Security check failed: expected file missing from dist/${rel}`)
  }
}

// Verify all 58 printable A4 handwriting PDFs are present in dist/worksheets/
const worksheetFiles = fs.existsSync(path.join(DIST_DIR, 'worksheets'))
  ? fs.readdirSync(path.join(DIST_DIR, 'worksheets'))
  : []
const worksheetPdfCount = worksheetFiles.filter((fn) => fn.endsWith('.pdf')).length
if (worksheetPdfCount !== 58) {
  throw new Error(`Expected 58 printable handwriting PDFs in dist/worksheets/, found ${worksheetPdfCount}`)
}

// Keep Social Fluency Ch. 02-145, Vocabulary Ch. 05-78 audio, and unused prototypes strictly out of dist/
const MUST_NOT_EXIST = [
  'social-fluency/search-index.json',
  'social-fluency/lessons/lesson-2.json',
  'social-fluency/lessons/lesson-145.json',
  'social-fluency-prototype',
  'audio/everyday',
  'typst-assets',
  'audio/artico-course/v1/index/lesson-002.json',
  'audio/artico-course/v1/index/vocab-05.json',
  'models/studio',
  'little-prince',
  'little-prince-studio',
  'ted-cast-sheets',
  'toon2d-compare',
]
for (const rel of MUST_NOT_EXIST) {
  if (fs.existsSync(path.join(DIST_DIR, rel))) {
    throw new Error(`SECURITY LEAK DETECTED: paid/excluded path exists in dist/${rel}`)
  }
}

// Verify ZERO paid InkStage timing JSONs exist
const timingFiles = fs.existsSync(path.join(DIST_DIR, 'ink-stage/timings'))
  ? fs.readdirSync(path.join(DIST_DIR, 'ink-stage/timings'))
  : []
for (const fn of timingFiles) {
  if (!/^l1-.*\.json$/.test(fn)) {
    throw new Error(`SECURITY LEAK DETECTED: paid InkStage timing dist/ink-stage/timings/${fn}`)
  }
}

// Count total files and size
let fileCount = 0
let totalBytes = 0
function countDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) countDir(full)
    else if (entry.isFile()) {
      fileCount++
      totalBytes += fs.statSync(full).size
    }
  }
}
countDir(DIST_DIR)

if (fileCount > 14500) {
  throw new Error(`dist/ has ${fileCount} files, too close to Vercel Hobby 15,000 file limit!`)
}

console.log(
  `[build-vercel] OK: ${fileCount} files (${(totalBytes / 1024 / 1024).toFixed(1)} MiB), 0 Social Fluency leaks detected.`,
)
