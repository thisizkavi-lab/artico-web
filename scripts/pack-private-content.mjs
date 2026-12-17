#!/usr/bin/env node
/**
 * Packs Artico's paid course content and audio into compact per-chapter private
 * artifacts for Supabase Storage (`artico-private` bucket), keeping 100% of paid
 * lessons, answers, timings, and audio OUT of Vercel's public `dist/` build.
 *
 * Free scope (stays public on Vercel CDN):
 * - Orientation & Level Zero
 * - Social Fluency Chapter 01 (Greetings)
 * - Vocabulary Chapters 01–04 (Countries + World Atlas, Numbers, Time, Daily Routine)
 * - First free lesson/overview of each Application course + all public course outlines
 *
 * Paid scope (packed here into /tmp/artico-private-stage -> uploaded to artico-private):
 * - Social Fluency Chapters 02–145 (lesson JSONs, audio index, MP3 byte-range packs, InkStage timings)
 * - Vocabulary Chapters 05–78 (audio index, MP3 byte-range packs)
 * - Paid IELTS & TOEIC audio files
 */
import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(REPO_ROOT, 'public')
const OUT_DIR = process.env.ARTICO_PRIVATE_STAGE || '/tmp/artico-private-stage'

fs.rmSync(OUT_DIR, { recursive: true, force: true })
fs.mkdirSync(OUT_DIR, { recursive: true })

function ensureDir(p) {
  fs.mkdirSync(path.dirname(p), { recursive: true })
}

let totalFiles = 0
let totalBytes = 0

function writeStageFile(relPath, bufOrStr) {
  const full = path.join(OUT_DIR, relPath)
  ensureDir(full)
  fs.writeFileSync(full, bufOrStr)
  const sz = Buffer.isBuffer(bufOrStr) ? bufOrStr.length : Buffer.byteLength(bufOrStr, 'utf8')
  totalFiles++
  totalBytes += sz
  return sz
}

// 1. Social Fluency Chapters 2..145 lesson JSONs
let sfLessonBytes = 0
for (let n = 2; n <= 145; n++) {
  const src = path.join(PUBLIC_DIR, `social-fluency/lessons/lesson-${n}.json`)
  if (!fs.existsSync(src)) throw new Error(`Missing ${src}`)
  const buf = fs.readFileSync(src)
  sfLessonBytes += writeStageFile(`sf/lessons/lesson-${n}.json`, buf)
}

// 2. Social Fluency InkStage timings for l2..l145 (single compact JSON map)
const timingsDir = path.join(PUBLIC_DIR, 'ink-stage/timings')
const paidTimings = {}
if (fs.existsSync(timingsDir)) {
  for (const fn of fs.readdirSync(timingsDir).sort()) {
    if (!fn.endsWith('.json')) continue
    const blockId = fn.slice(0, -5)
    // Keep Chapter 1 (l1-*) public; pack l2..l145 private
    if (/^l1-/.test(blockId)) continue
    paidTimings[blockId] = JSON.parse(fs.readFileSync(path.join(timingsDir, fn), 'utf8'))
  }
}
const timingsBytes = writeStageFile('ink/timings.json', JSON.stringify(paidTimings))

// 3. Paid audio groups: Social Fluency lesson-002..145 + Vocabulary vocab-05..78
const audioRoot = path.join(PUBLIC_DIR, 'audio/artico-course/v1')
const paidGroups = [
  ...Array.from({ length: 144 }, (_, i) => `lesson-${String(i + 2).padStart(3, '0')}`),
  ...Array.from({ length: 74 }, (_, i) => `vocab-${String(i + 5).padStart(2, '0')}`),
]

let packBytes = 0
let totalPackedClips = 0
for (const group of paidGroups) {
  const idxPath = path.join(audioRoot, 'index', `${group}.json`)
  if (!fs.existsSync(idxPath)) throw new Error(`Missing audio index ${idxPath}`)
  const idxRaw = fs.readFileSync(idxPath, 'utf8')
  const idx = JSON.parse(idxRaw)
  writeStageFile(`audio/index/${group}.json`, idxRaw)

  // Deduplicate MP3 assets within this group and concatenate into one .pack binary
  const uniqueAssets = new Set()
  for (const entry of Object.values(idx.clips || {})) {
    if (Array.isArray(entry) && typeof entry[1] === 'string') {
      uniqueAssets.add(entry[1])
    }
  }
  const chunks = []
  const offsets = {}
  let cursor = 0
  for (const rel of [...uniqueAssets].sort()) {
    const mp3Path = path.join(audioRoot, rel)
    if (!fs.existsSync(mp3Path)) throw new Error(`Missing clip ${mp3Path} referenced by ${group}`)
    const buf = fs.readFileSync(mp3Path)
    offsets[rel] = [cursor, buf.length]
    chunks.push(buf)
    cursor += buf.length
    totalPackedClips++
  }
  const packBuf = Buffer.concat(chunks, cursor)
  packBytes += writeStageFile(`audio/packs/${group}.pack`, packBuf)
  writeStageFile(`audio/offsets/${group}.json`, JSON.stringify(offsets))
}

// 4. Paid IELTS & TOEIC audio (pack per subfolder or keep individual files < 50MB)
// Note: IELTS has 290 files (164 MiB), TOEIC has 97 files (20.4 MiB) = 387 files total.
// Keeping individual files under app-media/audio/ielts/... and app-media/audio/toeic/...
// allows direct 60-second signed Supabase Storage URLs (302 redirect) with zero proxy overhead!
let appAudioCount = 0
let appAudioBytes = 0
function walkCopy(srcDir, stagePrefix) {
  if (!fs.existsSync(srcDir)) return
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const full = path.join(srcDir, entry.name)
    const rel = `${stagePrefix}/${entry.name}`
    if (entry.isDirectory()) {
      walkCopy(full, rel)
    } else if (entry.isFile() && /\.(mp3|m4a|wav|ogg|json)$/i.test(entry.name)) {
      const buf = fs.readFileSync(full)
      appAudioBytes += writeStageFile(rel, buf)
      appAudioCount++
    }
  }
}
walkCopy(path.join(PUBLIC_DIR, 'audio/ielts'), 'app-media/audio/ielts')
walkCopy(path.join(PUBLIC_DIR, 'audio/toeic'), 'app-media/audio/toeic')

// Write upload manifest for resumable batch uploader
const manifestEntries = []
function scanOut(dir, prefix = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name
    if (entry.isDirectory()) scanOut(full, rel)
    else {
      manifestEntries.push({ path: rel, size: fs.statSync(full).size })
    }
  }
}
scanOut(OUT_DIR)
fs.writeFileSync(path.join(OUT_DIR, '_manifest.json'), JSON.stringify(manifestEntries, null, 2))

console.log(JSON.stringify({
  outDir: OUT_DIR,
  totalStageFiles: totalFiles,
  totalStageMiB: +(totalBytes / 1048576).toFixed(2),
  breakdown: {
    sfLessonsMiB: +(sfLessonBytes / 1048576).toFixed(2),
    inkTimingsCount: Object.keys(paidTimings).length,
    inkTimingsMiB: +(timingsBytes / 1048576).toFixed(2),
    audioPacksCount: paidGroups.length,
    totalPackedClips,
    audioPacksMiB: +(packBytes / 1048576).toFixed(2),
    appAudioCount,
    appAudioMiB: +(appAudioBytes / 1048576).toFixed(2),
  },
}, null, 2))
