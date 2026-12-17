#!/usr/bin/env node
/**
 * Protected Vercel production/preview build for Artico.
 *
 * 1. Compiles course manifests and locales (Node-only; skips Python cairosvg steps whose
 *    outputs are already committed in public/).
 * 2. Builds the Vite SPA with VITE_ARTICO_ACCOUNTS=1 and ARTICO_VERCEL_PROTECTED=1,
 *    serving from base '/' and replacing locked Application Layer course bundles with
 *    ProtectedApplicationCourse (public outlines + free Lesson 1 previews + server gate).
 * 3. Selectively copies ONLY explicitly free and shared runtime public assets into dist/:
 *    - Free audio: Orientation / Level Zero, Social Fluency Ch. 01 (Greetings), Vocabulary Ch. 01–04
 *    - Free lesson JSON: Social Fluency manifest.json + lesson-1.json
 *    - Free InkStage timings: l1-* only
 *    - Shared artwork: icons, fonts, InkStage sprites/rooms, vocabulary illustrations, course art
 *    - EXCLUDES 100% of paid lessons (Ch. 02–145), paid search-index, paid audio indexes & MP3s
 *      (lesson-002..145, vocab-05..78, ielts, toeic, everyday), paid InkStage timings (l2..l145),
 *      paid reading/toeic artwork, and unused prototype directories.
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

console.log('[build-vercel] 2/3 Copying whitelisted free & shared assets into dist/…')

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
for (const rootFile of ['favicon.svg', 'landing-hero-background.svg']) {
  const src = path.join(PUBLIC_DIR, rootFile)
  if (fs.existsSync(src)) copyFile(src, path.join(DIST_DIR, rootFile))
}

// Shared UI & course artwork (EXCLUDING paid reading & toeic asset trees)
const ALLOWED_PUBLIC_DIRS = [
  'fonts',
  'assets/alphabet',
  'assets/application',
  'assets/course',
  'assets/figma',
  'assets/greetings',
  'assets/illustrations',
  'assets/landing',
  'assets/vocabulary',
  // Level Zero free audio & first-time onboarding voice previews
  'audio/alphabet',
  'audio/ipa-words-ga',
  'audio/onboarding',
  'audio/segments',
  'audio/tongue-twisters',
  // Shared ambient beds (subtle background noise, no speech)
  'audio/artico-course/v1/ambience',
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
  'social-fluency/manifest.json',
  'social-fluency/lessons/lesson-1.json',
  'audio/artico-course/v1/index/lesson-001.json',
  'audio/artico-course/v1/index/vocab-01.json',
  'audio/artico-course/v1/index/vocab-02.json',
  'audio/artico-course/v1/index/vocab-03.json',
  'audio/artico-course/v1/index/vocab-04.json',
]
for (const rel of MUST_EXIST) {
  if (!fs.existsSync(path.join(DIST_DIR, rel))) {
    throw new Error(`Security check failed: expected free file missing from dist/${rel}`)
  }
}

const MUST_NOT_EXIST = [
  'social-fluency/search-index.json',
  'social-fluency/lessons/lesson-2.json',
  'social-fluency/lessons/lesson-145.json',
  'social-fluency-prototype',
  'audio/everyday',
  'audio/ielts',
  'audio/toeic',
  'audio/artico-course/v1/index/lesson-002.json',
  'audio/artico-course/v1/index/vocab-05.json',
  'assets/reading',
  'assets/toeic',
  'models',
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

// Verify ZERO locked Application Layer course chunks were emitted into dist/assets/
const FORBIDDEN_CHUNK_PREFIXES = [
  'IeltsCourse',
  'ToeicCourse',
  'ReadingCourse',
  'OtherHalfCourse',
  'IdeasCourse',
  'JobsCourse',
  'PresentationCourse',
  'AcademicCourse',
  'WritingStudio',
]
const assetFiles = fs.readdirSync(path.join(DIST_DIR, 'assets'))
for (const fn of assetFiles) {
  for (const prefix of FORBIDDEN_CHUNK_PREFIXES) {
    if (fn.startsWith(prefix + '-') || fn === prefix + '.js') {
      throw new Error(`SECURITY LEAK DETECTED: locked course chunk dist/assets/${fn} was bundled!`)
    }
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

if (fileCount > 14000) {
  throw new Error(`dist/ has ${fileCount} files, too close to Vercel Hobby 15,000 file limit!`)
}

console.log(
  `[build-vercel] OK! dist/ ready: ${fileCount} files, ${(totalBytes / 1048576).toFixed(1)} MiB, ` +
    `${freeClipRelPaths.size} free MP3 clips, ${timingFiles.length} free InkStage timings, 0 leaked paid files.`,
)
