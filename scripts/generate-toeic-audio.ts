#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

// Multi-accent macOS speech synthesis pipeline for TOEIC Listening tracks.
// Maps every regional accent strictly to authentic phonetic voices of that region
// (US/CA = rhotic North American en_US, UK = non-rhotic en_GB, AU = Australian en_AU)
// and inserts clean 0.32s option-letter pauses ("A." -> pause -> statement) on Parts 1 & 2.

interface VoiceProfile {
  readonly voice: string
  readonly rate: number
}

export interface AudioSegmentInput {
  readonly voiceKey?: string
  readonly rate?: number
  readonly text: string
  readonly speaker?: string
  readonly accent?: string
  readonly pauseBefore?: number
  readonly pauseAfter?: number
}

export interface SynthesizeTrackInput {
  readonly id: string
  readonly outPath: string
  readonly segments: readonly AudioSegmentInput[]
}

export interface TimingEntry {
  readonly index: number
  readonly speaker: string
  readonly accent: string
  readonly start: number
  readonly end: number
}

export interface SynthesizeTrackResult {
  readonly duration: number
  readonly timings: readonly TimingEntry[]
}

interface AudioManifest {
  readonly tracks: readonly {
    readonly id: string
    readonly out: string
    readonly segments: readonly AudioSegmentInput[]
  }[]
}

const VOICE_MAP: Record<string, VoiceProfile> = {
  'US-F': { voice: 'Samantha', rate: 174 },
  'US-F2': { voice: 'Samantha', rate: 168 },
  'US-M': { voice: 'Reed (English (US))', rate: 172 },
  'US-M2': { voice: 'Eddy (English (US))', rate: 170 },
  'UK-M': { voice: 'Daniel', rate: 172 },
  'UK-F': { voice: 'Shelley (English (UK))', rate: 172 },
  'UK-F2': { voice: 'Flo (English (UK))', rate: 170 },
  'UK-M2': { voice: 'Reed (English (UK))', rate: 170 },
  'AU-F': { voice: 'Karen', rate: 174 },
  'AU-F2': { voice: 'Karen', rate: 166 },
  'CA-F': { voice: 'Samantha', rate: 178 },
  'CA-M': { voice: 'Reed (English (US))', rate: 178 },
  NARRATOR: { voice: 'Samantha', rate: 166 },
}

const PYTHON_STITCHER = `
import json, sys, wave

spec = json.loads(sys.argv[1])
out_wav = sys.argv[2]
sample_rate = 22050
timings = []
pcm_chunks = []
cursor = 0.0

def silence_bytes(sec):
    n = int(round(sec * sample_rate))
    return b'\\x00\\x00' * max(0, n)

for idx, seg in enumerate(spec):
    pause_before = float(seg.get('pauseBefore', 0.0))
    if pause_before > 0:
        pcm_chunks.append(silence_bytes(pause_before))
        cursor += pause_before
    start = round(cursor, 2)
    parts = seg.get('parts', [])
    for p_idx, part in enumerate(parts):
        with wave.open(part['wav'], 'rb') as wf:
            frames = wf.readframes(wf.getnframes())
            dur = wf.getnframes() / float(wf.getframerate())
        pcm_chunks.append(frames)
        cursor += dur
        gap = float(part.get('gapAfter', 0.0))
        if gap > 0 and p_idx < len(parts) - 1:
            pcm_chunks.append(silence_bytes(gap))
            cursor += gap
    end = round(cursor, 2)
    timings.append({
        'index': idx,
        'speaker': seg.get('speaker', ''),
        'accent': seg.get('accent', ''),
        'start': start,
        'end': end,
    })
    pause_after = float(seg.get('pauseAfter', 0.45))
    if pause_after > 0:
        pcm_chunks.append(silence_bytes(pause_after))
        cursor += pause_after

with wave.open(out_wav, 'wb') as out:
    out.setnchannels(1)
    out.setsampwidth(2)
    out.setframerate(sample_rate)
    out.writeframes(b''.join(pcm_chunks))

print(json.dumps({'duration': round(cursor, 2), 'timings': timings}))
`

function synthUnit(tmpDir: string, tag: string, voice: string, rate: number, text: string): string {
  const aiffPath = join(tmpDir, `${tag}.aiff`)
  const wavPath = join(tmpDir, `${tag}.wav`)
  execFileSync('/usr/bin/say', ['-v', voice, '-r', String(rate), '-o', aiffPath, text])
  execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16@22050', '-c', '1', aiffPath, wavPath])
  return wavPath
}

export function synthesizeTrack({ id, outPath, segments }: SynthesizeTrackInput): SynthesizeTrackResult {
  const absOut = resolve(outPath)
  mkdirSync(dirname(absOut), { recursive: true })
  const tmpDir = join('/tmp', `toeic-audio-${id}-${process.pid}`)
  mkdirSync(tmpDir, { recursive: true })
  try {
    const stitchSpec: Record<string, unknown>[] = []
    for (let i = 0; i < segments.length; i += 1) {
      const seg = segments[i]
      const profile = (seg.voiceKey && VOICE_MAP[seg.voiceKey]) || VOICE_MAP['US-F']
      const rate = seg.rate || profile.rate
      // Split leading option letters ("A. ...", "B. ...", "C. ...", "D. ...") cleanly
      // with a 0.32s pause so "A. A worker" never merges into "AA worker".
      const optionMatch = String(seg.text || '').match(/^([A-D])\.\s+(.+)$/)
      const parts: { readonly wav: string; readonly gapAfter: number }[] = []
      if (optionMatch) {
        const [, letter, body] = optionMatch
        parts.push({
          wav: synthUnit(tmpDir, `seg-${i}-let`, profile.voice, Math.min(rate, 160), `${letter}.`),
          gapAfter: 0.32,
        })
        parts.push({
          wav: synthUnit(tmpDir, `seg-${i}-body`, profile.voice, rate, body),
          gapAfter: 0,
        })
      } else {
        parts.push({
          wav: synthUnit(tmpDir, `seg-${i}`, profile.voice, rate, seg.text),
          gapAfter: 0,
        })
      }
      stitchSpec.push({
        parts,
        speaker: seg.speaker || '',
        accent: seg.accent || (seg.voiceKey ? seg.voiceKey.split('-')[0] : 'US'),
        pauseBefore: seg.pauseBefore ?? 0,
        pauseAfter: seg.pauseAfter ?? 0.45,
      })
    }
    const mergedWav = join(tmpDir, 'merged.wav')
    const pyOut = execFileSync('/usr/bin/python3', ['-c', PYTHON_STITCHER, JSON.stringify(stitchSpec), mergedWav], {
      encoding: 'utf8',
    })
    const meta = JSON.parse(pyOut.trim()) as SynthesizeTrackResult
    execFileSync('/usr/bin/afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', mergedWav, absOut])
    return meta
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
}

async function main(): Promise<void> {
  const manifestPath = process.argv[2]
  if (!manifestPath) {
    console.error('Usage: node scripts/generate-toeic-audio.ts <manifest.json> [--force]')
    process.exit(1)
  }
  const force = process.argv.includes('--force')
  const root = resolve(process.cwd())
  const manifest = JSON.parse(readFileSync(resolve(manifestPath), 'utf8')) as AudioManifest
  const timingsPath = resolve(root, 'src/web/toeic/audioTimings.generated.json')
  const existing: Record<string, { out: string; duration: number; timings: readonly TimingEntry[] }> = existsSync(timingsPath)
    ? JSON.parse(readFileSync(timingsPath, 'utf8'))
    : {}
  let generated = 0
  let skipped = 0
  for (const track of manifest.tracks) {
    const outPath = resolve(root, 'public', track.out)
    if (!force && existsSync(outPath) && existing[track.id]) {
      skipped += 1
      continue
    }
    const meta = synthesizeTrack({ id: track.id, outPath, segments: track.segments })
    existing[track.id] = {
      out: track.out,
      duration: meta.duration,
      timings: meta.timings,
    }
    generated += 1
    process.stdout.write(`  [audio] ${track.id} (${meta.duration}s) -> ${track.out}\n`)
  }
  mkdirSync(dirname(timingsPath), { recursive: true })
  writeFileSync(timingsPath, JSON.stringify(existing, null, 2) + '\n', 'utf8')
  console.log(`Done. Generated: ${generated}, Skipped: ${skipped}, Total tracked: ${Object.keys(existing).length}`)
}

if (process.argv[1] && import.meta.url === `file://${resolve(process.argv[1])}`) {
  main()
}
