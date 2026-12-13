#!/usr/bin/env node
/**
 * Parallel Multi-Accent macOS Audio Generator for Artico IELTS Simulated Tests 4 to 25.
 *
 * Synthesizes all 88 Listening recordings + 66 Speaking examiner recordings (154 `.m4a`
 * files total) into `public/audio/ielts/sim25/` using 6 concurrent macOS `say` + `afconvert`
 * workers (32kbps mono speech-optimized AAC @ 22050 Hz) and writes exact per-line timestamps
 * into `src/web/ielts/ref/data/simTests/audioTimingsSim25.js`.
 *
 * Usage:
 *   node scripts/generate-ielts-sim25-audio.mjs [--tests 4-25] [--force] [--workers 6]
 */
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const execFileAsync = promisify(execFile)
const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const SIM_DIR = join(ROOT, 'src/web/ielts/ref/data/simTests')
const PUBLIC_DIR = join(ROOT, 'public')
const TIMINGS_OUT = join(SIM_DIR, 'audioTimingsSim25.js')

const VOICE_MAP = {
  'UK-M': { voice: 'Daniel (English (UK))', rate: 162 },
  'UK-F': { voice: 'Shelley (English (UK))', rate: 164 },
  'UK-M2': { voice: 'Reed (English (UK))', rate: 162 },
  'UK-F2': { voice: 'Flo (English (UK))', rate: 164 },
  'AU-F': { voice: 'Karen', rate: 164 },
  'IE-F': { voice: 'Moira (English (Ireland))', rate: 162 },
  'US-F': { voice: 'Samantha (English (US))', rate: 164 },
  'US-M': { voice: 'Reed (English (US))', rate: 162 },
  'IN-M': { voice: 'Rishi', rate: 160 },
  EXAMINER: { voice: 'Daniel (English (UK))', rate: 158 },
  MODEL_F: { voice: 'Karen', rate: 154 },
  MODEL_M: { voice: 'Daniel (English (UK))', rate: 154 },
}

const PYTHON_STITCHER = `
import json, sys, wave

spec = json.loads(sys.argv[1])
out_wav = sys.argv[2]
sample_rate = 22050
lines = {}
pcm_chunks = []
cursor = 0.0

def silence(sec):
    return b'\\x00\\x00' * max(0, int(round(sec * sample_rate)))

for seg in spec:
    pb = float(seg.get('pauseBefore', 0.0))
    if pb > 0:
        pcm_chunks.append(silence(pb))
        cursor += pb
    start = round(cursor, 2)
    with wave.open(seg['wav'], 'rb') as wf:
        frames = wf.readframes(wf.getnframes())
        dur = wf.getnframes() / float(wf.getframerate())
    pcm_chunks.append(frames)
    cursor += dur
    end = round(cursor, 2)
    if seg.get('id'):
        lines[seg['id']] = {'start': start, 'end': end}
    pa = float(seg.get('pauseAfter', 0.42))
    if pa > 0:
        pcm_chunks.append(silence(pa))
        cursor += pa

with wave.open(out_wav, 'wb') as out:
    out.setnchannels(1)
    out.setsampwidth(2)
    out.setframerate(sample_rate)
    out.writeframes(b''.join(pcm_chunks))

print(json.dumps({'duration': round(cursor, 2), 'lines': lines}))
`

const args = process.argv.slice(2)
const force = args.includes('--force')
const wIdx = args.indexOf('--workers')
const workers = wIdx >= 0 ? Math.max(1, Number(args[wIdx + 1]) || 6) : 6
const testsIdx = args.indexOf('--tests')
let testNums = Array.from({ length: 22 }, (_, i) => i + 4)
if (testsIdx >= 0 && args[testsIdx + 1]) {
  const raw = args[testsIdx + 1]
  if (raw.includes('-')) {
    const [a, b] = raw.split('-').map(Number)
    testNums = Array.from({ length: b - a + 1 }, (_, i) => a + i)
  } else {
    testNums = raw.split(',').map(Number)
  }
}

let existingTimings = {}
if (existsSync(TIMINGS_OUT)) {
  try {
    const mod = await import(pathToFileURL(TIMINGS_OUT).href)
    existingTimings = { ...(mod.AUDIO_TIMINGS_SIM25 || {}) }
  } catch {
    existingTimings = {}
  }
}

async function synthClip(tmpDir, idx, voiceKey, text) {
  const prof = VOICE_MAP[voiceKey] || VOICE_MAP['UK-M']
  const aiff = join(tmpDir, `s-${idx}.aiff`)
  const wav = join(tmpDir, `s-${idx}.wav`)
  await execFileAsync('/usr/bin/say', ['-v', prof.voice, '-r', String(prof.rate), '-o', aiff, text])
  await execFileAsync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16@22050', '-c', '1', aiff, wav])
  return wav
}

async function buildTrack(relPath, segments) {
  const absOut = join(PUBLIC_DIR, relPath)
  mkdirSync(dirname(absOut), { recursive: true })
  const tmpDir = join('/tmp', `ielts-sim25-${relPath.replace(/[^a-z0-9]/gi, '_')}-${process.pid}`)
  mkdirSync(tmpDir, { recursive: true })
  try {
    const stitchSpec = []
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i]
      const wav = await synthClip(tmpDir, i, seg.voiceKey || 'UK-M', seg.text)
      stitchSpec.push({
        id: seg.id || `line-${i}`,
        wav,
        pauseBefore: seg.pauseBefore ?? 0,
        pauseAfter: seg.pauseAfter ?? 0.42,
      })
    }
    const stitchedWav = join(tmpDir, 'combined.wav')
    const { stdout } = await execFileAsync('/usr/bin/python3', [
      '-c',
      PYTHON_STITCHER,
      JSON.stringify(stitchSpec),
      stitchedWav,
    ])
    await execFileAsync('/usr/bin/afconvert', [
      '-f', 'm4af', '-d', 'aac', '-b', '32000', stitchedWav, absOut,
    ])
    return JSON.parse(stdout.trim())
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
}

const jobs = []

for (const num of testNums) {
  const pad = String(num).padStart(2, '0')
  const fPath = join(SIM_DIR, `t${pad}-shared.js`)
  if (!existsSync(fPath)) continue
  const mod = await import(pathToFileURL(fPath).href)
  const data = mod.default || mod[`SIM_${pad}_SHARED`]

  for (const part of data.listening?.parts || []) {
    if (part.audio && Array.isArray(part.transcript) && part.transcript.length) {
      jobs.push({
        relPath: part.audio,
        segments: part.transcript.map((l) => ({
          id: l.id,
          voiceKey: l.voiceKey || 'UK-M',
          text: l.text,
          pauseAfter: 0.42,
        })),
      })
    }
  }

  const sp = data.speaking || {}
  if (sp.part1?.audio && Array.isArray(sp.part1.questions)) {
    jobs.push({
      relPath: sp.part1.audio,
      segments: sp.part1.questions.map((q, i) => ({
        id: `p1-${i}`,
        voiceKey: sp.part1.voiceKey || 'EXAMINER',
        text: `Question ${i + 1}. ${q}`,
        pauseAfter: 1.25,
      })),
    })
  }
  if (sp.part2?.audio && sp.part2?.prompt) {
    jobs.push({
      relPath: sp.part2.audio,
      segments: [
        {
          id: 'p2-prompt',
          voiceKey: sp.part2.voiceKey || 'EXAMINER',
          text: `Now I am going to give you a topic and I would like you to talk about it for one to two minutes. Before you talk, you have one minute to think about what you are going to say. Here is your topic. ${sp.part2.prompt}`,
          pauseAfter: 0.5,
        },
      ],
    })
  }
  if (sp.part3?.audio && Array.isArray(sp.part3.questions)) {
    jobs.push({
      relPath: sp.part3.audio,
      segments: sp.part3.questions.map((q, i) => ({
        id: `p3-${i}`,
        voiceKey: sp.part3.voiceKey || 'EXAMINER',
        text: `Question ${i + 1}. ${q}`,
        pauseAfter: 1.25,
      })),
    })
  }
}

const todo = jobs.filter(
  (j) => force || !existsSync(join(PUBLIC_DIR, j.relPath)) || !existingTimings[j.relPath]?.duration
)

console.log(`Found ${jobs.length} total audio tracks; ${todo.length} to synthesize (${workers} workers)...`)

let nextIdx = 0
let doneCount = 0
const startedAt = Date.now()

function saveTimings() {
  const sorted = Object.fromEntries(
    Object.keys(existingTimings)
      .sort()
      .map((k) => [k, existingTimings[k]])
  )
  const content = `/**\n * Auto-generated per-line audio timings for IELTS Simulated Tests 4 to 25.\n * Generated by scripts/generate-ielts-sim25-audio.mjs.\n */\nexport const AUDIO_TIMINGS_SIM25 = ${JSON.stringify(sorted, null, 2)}\n`
  writeFileSync(TIMINGS_OUT, content, 'utf8')
}

async function workerLoop() {
  while (true) {
    const myIdx = nextIdx++
    if (myIdx >= todo.length) break
    const job = todo[myIdx]
    const meta = await buildTrack(job.relPath, job.segments)
    existingTimings[job.relPath] = meta
    doneCount++
    if (doneCount % 10 === 0 || doneCount === todo.length) {
      saveTimings()
      const sec = ((Date.now() - startedAt) / 1000).toFixed(1)
      console.log(`  [${doneCount}/${todo.length}] ${job.relPath} (${meta.duration}s) · elapsed ${sec}s`)
    }
  }
}

await Promise.all(Array.from({ length: Math.min(workers, Math.max(1, todo.length)) }, () => workerLoop()))
saveTimings()
console.log(`Done! Timings saved to ${TIMINGS_OUT} (${Object.keys(existingTimings).length} tracks).`)
