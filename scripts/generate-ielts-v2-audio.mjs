#!/usr/bin/env node
/**
 * Multi-Accent macOS Speech Synthesis & Timestamp Pipeline for Artico IELTS v2.
 *
 * Reads every audio script across Listening Study, Listening Practice, Speaking
 * Study/Practice, Guided Tests, and CD-IELTS Mock Forms, synthesizes crisp
 * UK/AU/IE/US/IN `.m4a` files into `public/audio/ielts/v2/`, and writes exact
 * per-line start/end timestamps to `src/web/ielts/data/audioTimingsV2.js`.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { LISTENING_LESSONS } from '../src/web/ielts/data/listeningCurriculum.js'
import { LISTENING_PRACTICE_TASKS } from '../src/web/ielts/data/listeningPracticeBank.js'
import { SPEAKING_LESSONS } from '../src/web/ielts/data/speakingCurriculum.js'
import { SPEAKING_PRACTICE_TASKS } from '../src/web/ielts/data/speakingPracticeBank.js'
import { GUIDED_TEST_SETS } from '../src/web/ielts/data/guidedTestsData.js'
import { MOCK_EXAM_FORMS } from '../src/web/ielts/data/mockFormsData.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const PUBLIC_DIR = join(ROOT, 'public')
const TIMINGS_OUT = join(ROOT, 'src/web/ielts/data/audioTimingsV2.js')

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

function synthClip(tmpDir, idx, voiceKey, text) {
  const prof = VOICE_MAP[voiceKey] || VOICE_MAP['UK-M']
  const aiff = join(tmpDir, `s-${idx}.aiff`)
  const wav = join(tmpDir, `s-${idx}.wav`)
  execFileSync('/usr/bin/say', ['-v', prof.voice, '-r', String(prof.rate), '-o', aiff, text])
  execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16@22050', '-c', '1', aiff, wav])
  return wav
}

function buildTrack(relPath, segments, force = false) {
  const absOut = join(PUBLIC_DIR, relPath)
  mkdirSync(dirname(absOut), { recursive: true })
  const tmpDir = join('/tmp', `ielts-v2-${relPath.replace(/[^a-z0-9]/gi, '_')}-${process.pid}`)
  mkdirSync(tmpDir, { recursive: true })
  try {
    const stitchSpec = segments.map((seg, i) => ({
      id: seg.id || `line-${i}`,
      wav: synthClip(tmpDir, i, seg.voiceKey || 'UK-M', seg.text),
      pauseBefore: seg.pauseBefore ?? 0,
      pauseAfter: seg.pauseAfter ?? 0.42,
    }))
    const stitchedWav = join(tmpDir, 'combined.wav')
    const rawJson = execFileSync('/usr/bin/python3', ['-c', PYTHON_STITCHER, JSON.stringify(stitchSpec), stitchedWav], {
      encoding: 'utf8',
    })
    if (force || !existsSync(absOut)) {
      execFileSync('/usr/bin/afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', stitchedWav, absOut])
    }
    return JSON.parse(rawJson.trim())
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
}

const jobs = []

// 1. Listening Study Lab Clips
for (const lesson of LISTENING_LESSONS) {
  const lab = lesson.workedLab
  if (lab?.audio?.startsWith('audio/ielts/v2/') && Array.isArray(lab.transcript) && lab.transcript.length) {
    jobs.push({
      relPath: lab.audio,
      segments: lab.transcript.map((l) => ({ id: l.id, voiceKey: l.voiceKey || 'UK-M', text: l.text, pauseAfter: 0.45 })),
    })
  }
}

// 2. Listening Practice Sets (8 Full Multi-Accent Sets)
for (const task of LISTENING_PRACTICE_TASKS) {
  if (task.audio?.startsWith('audio/ielts/v2/') && Array.isArray(task.transcript) && task.transcript.length) {
    jobs.push({
      relPath: task.audio,
      segments: task.transcript.map((l) => ({ id: l.id, voiceKey: l.voiceKey || 'UK-F', text: l.text, pauseAfter: 0.42 })),
    })
  }
}

// 3. Speaking Study Model Clips
for (const lesson of SPEAKING_LESSONS) {
  const lab = lesson.workedLab
  if (lab?.audio?.startsWith('audio/ielts/v2/')) {
    if (Array.isArray(lab.audioScript) && lab.audioScript.length) {
      jobs.push({
        relPath: lab.audio,
        segments: lab.audioScript.map((line, i) => ({
          id: `sp-study-${i}`,
          voiceKey: /examiner/i.test(line.speaker || '')
            ? 'EXAMINER'
            : /candidate a|band 6/i.test(line.speaker || '')
              ? 'US-M'
              : 'MODEL_F',
          text: line.text,
          pauseAfter: 0.7,
        })),
      })
    } else {
      const spoken = lab.modelTranscript || lab.cueCard?.modelTranscript || lab.band8Sample || lab.instruction
      if (spoken) {
        jobs.push({
          relPath: lab.audio,
          segments: [{ id: 'model', voiceKey: 'MODEL_F', text: spoken, pauseAfter: 0.3 }],
        })
      }
    }
  }
}

// 4. Speaking Practice Examiner Prompts & Full ~1:50 Part 2 Models
for (const task of SPEAKING_PRACTICE_TASKS) {
  if (task.examinerAudio?.startsWith('audio/ielts/v2/') && Array.isArray(task.questions)) {
    jobs.push({
      relPath: task.examinerAudio,
      segments: task.questions.map((q, idx) => ({
        id: q.id || `sq-${idx}`,
        voiceKey: 'EXAMINER',
        text: `Question ${idx + 1}. ${q.prompt}`,
        pauseAfter: 1.4,
      })),
    })
  }
  if (task.modelAudio?.startsWith('audio/ielts/v2/') && task.cueCard?.modelTranscript) {
    jobs.push({
      relPath: task.modelAudio,
      segments: [{ id: 'part2-model', voiceKey: idxParity(jobs.length), text: task.cueCard.modelTranscript, pauseAfter: 0.3 }],
    })
  }
}

function idxParity(n) {
  return n % 2 === 0 ? 'MODEL_F' : 'MODEL_M'
}

// 5. Guided Tests Listening & Speaking Clips
for (const set of GUIDED_TEST_SETS) {
  if (set.listening?.audio?.startsWith('audio/ielts/v2/') && Array.isArray(set.listening.transcript)) {
    jobs.push({
      relPath: set.listening.audio,
      segments: set.listening.transcript.map((l) => ({ id: l.id, voiceKey: l.voiceKey || 'UK-M', text: l.text, pauseAfter: 0.45 })),
    })
  }
  if (set.speaking?.modelAudio?.startsWith('audio/ielts/v2/') && set.speaking.band8Text) {
    jobs.push({
      relPath: set.speaking.modelAudio,
      segments: [{ id: 'guided-sp', voiceKey: set.speaking.modelVoiceKey || 'MODEL_F', text: set.speaking.band8Text, pauseAfter: 0.3 }],
    })
  }
}

// 6. CD-IELTS Mock Forms (Unseen Form 02 Listening + All 4 Forms Speaking Examiner Prompts)
for (const form of MOCK_EXAM_FORMS) {
  for (const part of form.listening.parts) {
    if (part.audio?.startsWith('audio/ielts/v2/') && Array.isArray(part.transcript) && part.transcript.length) {
      jobs.push({
        relPath: part.audio,
        segments: part.transcript.map((l) => ({ id: l.id, voiceKey: l.voiceKey || 'UK-M', text: l.text, pauseAfter: 0.42 })),
      })
    }
  }
  if (form.speaking?.part1?.audio?.startsWith('audio/ielts/v2/')) {
    jobs.push({
      relPath: form.speaking.part1.audio,
      segments: form.speaking.part1.questions.map((q, i) => ({
        id: `p1-${i}`,
        voiceKey: form.speaking.part1.voiceKey || 'EXAMINER',
        text: `Question ${i + 1}. ${q}`,
        pauseAfter: 1.3,
      })),
    })
  }
  if (form.speaking?.part2?.audio?.startsWith('audio/ielts/v2/')) {
    jobs.push({
      relPath: form.speaking.part2.audio,
      segments: [
        {
          id: 'p2-prompt',
          voiceKey: form.speaking.part2.voiceKey || 'EXAMINER',
          text: `Now I am going to give you a topic and I would like you to talk about it for one to two minutes. Before you talk, you have one minute to think about what you are going to say. Here is your topic. ${form.speaking.part2.topic}.`,
          pauseAfter: 0.5,
        },
      ],
    })
  }
  if (form.speaking?.part3?.audio?.startsWith('audio/ielts/v2/')) {
    jobs.push({
      relPath: form.speaking.part3.audio,
      segments: form.speaking.part3.questions.map((q, i) => ({
        id: `p3-${i}`,
        voiceKey: form.speaking.part3.voiceKey || 'EXAMINER',
        text: `Question ${i + 1}. ${q}`,
        pauseAfter: 1.5,
      })),
    })
  }
}

const force = process.argv.includes('--force')
const timings = {}
console.log(`Synthesizing ${jobs.length} IELTS v2 audio tracks...`)

for (let i = 0; i < jobs.length; i++) {
  const job = jobs[i]
  const meta = buildTrack(job.relPath, job.segments, force)
  timings[job.relPath] = meta
  process.stdout.write(`  [${i + 1}/${jobs.length}] ${job.relPath} (${meta.duration}s)\n`)
}

const outSrc = `/**
 * Auto-generated per-line audio timing manifest for Artico IELTS v2.
 * Generated by scripts/generate-ielts-v2-audio.mjs.
 */
export const AUDIO_TIMINGS_V2 = ${JSON.stringify(timings, null, 2)}
`
writeFileSync(TIMINGS_OUT, outSrc, 'utf8')
console.log(`Wrote exact timings manifest for ${Object.keys(timings).length} tracks to ${TIMINGS_OUT}`)
