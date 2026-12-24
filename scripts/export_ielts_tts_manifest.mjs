#!/usr/bin/env node
/**
 * Exports the complete Artico IELTS Studio TTS Manifest from canonical JS banks.
 * Covers 100% of active non-ref IELTS audio (125 MP3 tracks across Listening Practice,
 * Speaking Practice, Listening/Speaking Study Labs, Guided Tests, Mock Forms 2-3,
 * and Flagship Simulated Tests 4-10) so zero robotic macOS `say` `.m4a` files remain.
 */
import fs from 'node:fs'
import path from 'node:path'
import { LISTENING_PRACTICE_TASKS } from '../src/web/ielts/data/listeningPracticeBank.js'
import { SPEAKING_PRACTICE_TASKS } from '../src/web/ielts/data/speakingPracticeBank.js'
import { LISTENING_LESSONS } from '../src/web/ielts/data/listeningCurriculum.js'
import { SPEAKING_LESSONS } from '../src/web/ielts/data/speakingCurriculum.js'
import { GUIDED_TEST_SETS } from '../src/web/ielts/data/guidedTestsData.js'
import { MOCK_EXAM_FORMS } from '../src/web/ielts/data/mockFormsData.js'
import { SIM25_SPECS, loadSim25Form } from '../src/web/ielts/ref/data/simTests/manifest.js'

const OUT_PATH =
  process.argv[2] ||
  '/Users/kavi/.gemini/antigravity/brain/160a05f1-3ae0-442d-803d-541846e3a404/scratch/ielts-tts-manifest.json'

function toMp3(audioPath) {
  return String(audioPath || '').replace(/\.m4a$/i, '.mp3')
}

const SPEAKER_VOICE_MAP = {
  clerk: 'UK-M',
  visitor: 'US-F',
  guide: 'UK-M',
  'dr patel': 'IN-M',
  nora: 'UK-F',
  sam: 'AU-M',
  lecturer: 'UK-F2',
  owen: 'UK-M',
  miriam: 'AU-F',
  coordinator: 'US-F',
  tutor: 'UK-F',
  claire: 'UK-F2',
  ben: 'CA-M',
  examiner: 'EXAMINER',
  'candidate a': 'UK-M',
  'candidate b': 'UK-F2',
  candidate: 'UK-F2',
}

function resolveVoiceForAccentLabel(label, fallback = 'UK-F') {
  const s = String(label || '').toLowerCase()
  if (s.includes('irish')) return 'IE-F'
  if (s.includes('new zealand') || s.includes('nz')) return 'NZ-M'
  if (s.includes('indian')) return 'IN-M'
  if (s.includes('australian')) return 'AU-F'
  if (s.includes('canadian')) return 'CA-M'
  if (s.includes('american') || s.includes('us')) return 'US-F'
  if (s.includes('scottish') || s.includes('british') || s.includes('uk')) return 'UK-F'
  return fallback
}

/**
 * Splits inline multi-speaker dialogue lines (e.g. "Clerk: Hello... Visitor: Hi...")
 * into distinct voice sub-units while preserving the outer lineId for exact timestamps.
 */
function splitInlineDialogue(text, defaultVoiceKey, speakerHint = '') {
  const clean = String(text || '').trim()
  // Detect repeated "Name: " dialogue markers inside one line
  const speakerRe = /(?:^|\s)([A-Z][A-Za-z.]+(?:\s+[A-Z][A-Za-z.]+)?):\s+/g
  const matches = [...clean.matchAll(speakerRe)]
  if (!matches.length) {
    return [{ voiceKey: defaultVoiceKey || 'UK-F', text: clean, pauseAfter: 0.45 }]
  }
  const subs = []
  for (let i = 0; i < matches.length; i += 1) {
    const m = matches[i]
    const spk = m[1].trim()
    const contentStart = m.index + m[0].length
    const contentEnd = i + 1 < matches.length ? matches[i + 1].index : clean.length
    const body = clean.slice(contentStart, contentEnd).trim()
    if (!body) continue
    const key = spk.toLowerCase()
    const v =
      SPEAKER_VOICE_MAP[key] ||
      (key === 'lecturer' && /au/i.test(defaultVoiceKey) ? 'AU-F' : defaultVoiceKey || 'UK-F')
    subs.push({
      voiceKey: v,
      speaker: spk,
      text: body,
      pauseAfter: i + 1 < matches.length ? 0.38 : 0.55,
    })
  }
  return subs.length ? subs : [{ voiceKey: defaultVoiceKey || 'UK-F', text: clean, pauseAfter: 0.45 }]
}

function transcriptToLines(transcript, styleKind = 'default') {
  return (transcript || []).map((entry, idx) => {
    const lineId = entry.id || `line-${idx}`
    const vk = entry.voiceKey || SPEAKER_VOICE_MAP[String(entry.speaker || '').toLowerCase()] || 'UK-F'
    const subTurns = splitInlineDialogue(entry.text, vk, entry.speaker)
    return {
      lineId,
      speaker: entry.speaker || 'Speaker',
      styleKind,
      subTurns,
    }
  })
}

const tracks = []
const seenOut = new Set()

function addTrack(track) {
  if (!track.out || seenOut.has(track.out)) return
  seenOut.add(track.out)
  tracks.push(track)
}

// 1. Listening Practice Bank (8 sets)
for (const task of LISTENING_PRACTICE_TASKS) {
  const isPart4 = /4/.test(String(task.part || ''))
  addTrack({
    id: task.id,
    targetManifest: 'v2',
    out: toMp3(task.audio),
    legacyKey: task.audio,
    lines: transcriptToLines(task.transcript, isPart4 ? 'lecture' : 'default'),
  })
}

// 2. Speaking Practice Bank (20 sets: 6 P1 examiner, 8 P2 models, 6 P3 examiner)
const EXAMINER_ROTATION = ['EXAMINER', 'AU-F', 'CA-F', 'UK-M', 'IE-F', 'UK-F2']
SPEAKING_PRACTICE_TASKS.forEach((task, idx) => {
  if (task.part === 2 && task.modelAudio && task.cueCard?.modelTranscript) {
    const candVoice = resolveVoiceForAccentLabel(task.accentLabel, 'UK-F2')
    // Split long monologue by sentences into clean ~2-3 sentence breath groups for crisp TTS fidelity
    const sentences = task.cueCard.modelTranscript.match(/[^.!?]+[.!?]+/g) || [task.cueCard.modelTranscript]
    const chunks = []
    for (let i = 0; i < sentences.length; i += 2) {
      chunks.push(sentences.slice(i, i + 2).join(' ').trim())
    }
    addTrack({
      id: `${task.id}-model`,
      targetManifest: 'v2',
      out: toMp3(task.modelAudio),
      legacyKey: task.modelAudio,
      lines: [
        {
          lineId: 'model',
          speaker: 'Candidate',
          styleKind: 'candidate',
          subTurns: chunks.map((text, ci) => ({
            voiceKey: candVoice,
            text,
            pauseAfter: ci + 1 < chunks.length ? 0.35 : 0.4,
          })),
        },
      ],
    })
  } else if (task.examinerAudio && Array.isArray(task.questions)) {
    const exVoice = resolveVoiceForAccentLabel(task.accentLabel, EXAMINER_ROTATION[idx % EXAMINER_ROTATION.length])
    addTrack({
      id: `${task.id}-examiner`,
      targetManifest: 'v2',
      out: toMp3(task.examinerAudio),
      legacyKey: task.examinerAudio,
      lines: task.questions.map((q) => ({
        lineId: q.id,
        speaker: 'Examiner',
        styleKind: 'examiner',
        subTurns: [{ voiceKey: exVoice, text: q.prompt, pauseAfter: 1.15 }],
      })),
    })
  }
})

// 3. Listening Study Labs (7 clips)
for (const u of LISTENING_LESSONS) {
  if (!u.workedLab?.audio) continue
  addTrack({
    id: `ls-${u.id}`,
    targetManifest: 'v2',
    out: toMp3(u.workedLab.audio),
    legacyKey: u.workedLab.audio,
    lines: transcriptToLines(u.workedLab.transcript, u.id === 'l-07' ? 'lecture' : 'default'),
  })
}

// 4. Speaking Study Labs (5 clips)
for (const u of SPEAKING_LESSONS) {
  if (!u.workedLab?.audio) continue
  addTrack({
    id: `ss-${u.id}`,
    targetManifest: 'v2',
    out: toMp3(u.workedLab.audio),
    legacyKey: u.workedLab.audio,
    lines: (u.workedLab.audioScript || []).map((entry, idx) => {
      const vk =
        entry.voiceKey ||
        SPEAKER_VOICE_MAP[String(entry.speaker || '').toLowerCase()] ||
        (entry.speaker === 'Examiner' ? 'EXAMINER' : 'UK-F2')
      const text = String(entry.text || '').trim()
      const sentences = text.length > 360 ? (text.match(/[^.!?]+[.!?]+/g) || [text]) : [text]
      const chunks = []
      if (sentences.length > 2) {
        for (let i = 0; i < sentences.length; i += 2) {
          chunks.push(sentences.slice(i, i + 2).join(' ').trim())
        }
      } else {
        chunks.push(text)
      }
      return {
        lineId: entry.id || `sp-study-${idx}`,
        speaker: entry.speaker || 'Speaker',
        styleKind: entry.speaker === 'Examiner' ? 'examiner' : 'candidate',
        subTurns: chunks.map((chunk, ci) => ({
          voiceKey: vk,
          text: chunk,
          pauseAfter: ci + 1 < chunks.length ? 0.35 : 0.75,
        })),
      }
    }),
  })
}

// 5. Guided Tests (4 Listening + 4 Speaking models)
for (const g of GUIDED_TEST_SETS) {
  if (g.listening?.audio) {
    addTrack({
      id: `${g.id}-listening`,
      targetManifest: 'v2',
      out: toMp3(g.listening.audio),
      legacyKey: g.listening.audio,
      lines: transcriptToLines(g.listening.transcript, 'default'),
    })
  }
  if (g.speaking?.modelAudio && g.speaking?.band8Text) {
    const vk = g.speaking.modelVoiceKey || 'UK-F'
    const paras = String(g.speaking.band8Text).split(/\n\n+/).filter(Boolean)
    addTrack({
      id: `${g.id}-speaking`,
      targetManifest: 'v2',
      out: toMp3(g.speaking.modelAudio),
      legacyKey: g.speaking.modelAudio,
      lines: paras.map((para, idx) => ({
        lineId: `p-${idx}`,
        speaker: 'Candidate',
        styleKind: 'candidate',
        subTurns: [{ voiceKey: vk, text: para.trim(), pauseAfter: 0.7 }],
      })),
    })
  }
}

// 6. Mock Exam Forms 2 & 3 (4 forms: form-ac-01, form-ac-02, form-gt-01, form-gt-02)
const MOCK_EXAMINERS = ['EXAMINER', 'UK-M', 'AU-F', 'CA-F']
MOCK_EXAM_FORMS.forEach((form, fIdx) => {
  form.listening.parts.forEach((part, pIdx) => {
    addTrack({
      id: `${form.id}-l-${pIdx + 1}`,
      targetManifest: 'v2',
      out: toMp3(part.audio),
      legacyKey: part.audio,
      lines: transcriptToLines(part.transcript, pIdx === 3 ? 'lecture' : 'default'),
    })
  })
  const exVoice = MOCK_EXAMINERS[fIdx % MOCK_EXAMINERS.length]
  if (form.speaking?.part1?.audio) {
    addTrack({
      id: `${form.id}-sp1`,
      targetManifest: 'v2',
      out: toMp3(form.speaking.part1.audio),
      legacyKey: form.speaking.part1.audio,
      lines: (form.speaking.part1.questions || []).map((q, i) => ({
        lineId: `p1-${i}`,
        speaker: 'Examiner',
        styleKind: 'examiner',
        subTurns: [{ voiceKey: exVoice, text: q, pauseAfter: 1.15 }],
      })),
    })
  }
  if (form.speaking?.part2?.audio) {
    const p2Text = `${form.speaking.part2.prompt || form.speaking.part2.topic}. You have one minute to prepare your notes.`
    addTrack({
      id: `${form.id}-sp2`,
      targetManifest: 'v2',
      out: toMp3(form.speaking.part2.audio),
      legacyKey: form.speaking.part2.audio,
      lines: [
        {
          lineId: 'p2-prompt',
          speaker: 'Examiner',
          styleKind: 'examiner',
          subTurns: [{ voiceKey: exVoice, text: p2Text, pauseAfter: 0.5 }],
        },
      ],
    })
  }
  if (form.speaking?.part3?.audio) {
    addTrack({
      id: `${form.id}-sp3`,
      targetManifest: 'v2',
      out: toMp3(form.speaking.part3.audio),
      legacyKey: form.speaking.part3.audio,
      lines: (form.speaking.part3.questions || []).map((q, i) => ({
        lineId: `p3-${i}`,
        speaker: 'Examiner',
        styleKind: 'examiner',
        subTurns: [{ voiceKey: exVoice, text: q, pauseAfter: 1.15 }],
      })),
    })
  }
})

// 7. Flagship Simulated Tests 4-10 (7 shared exams: 28 Listening parts + 21 Speaking parts)
for (const [sIdx, spec] of SIM25_SPECS.entries()) {
  const { form } = await loadSim25Form(spec.id, false)
  form.listening.parts.forEach((part, pIdx) => {
    addTrack({
      id: `${spec.id}-l-${pIdx + 1}`,
      targetManifest: 'sim25',
      out: toMp3(part.audio),
      legacyKey: part.audio,
      lines: transcriptToLines(part.transcript, pIdx === 3 ? 'lecture' : 'default'),
    })
  })
  const exVoice = EXAMINER_ROTATION[sIdx % EXAMINER_ROTATION.length]
  if (form.speaking?.part1?.audio) {
    addTrack({
      id: `${spec.id}-sp1`,
      targetManifest: 'sim25',
      out: toMp3(form.speaking.part1.audio),
      legacyKey: form.speaking.part1.audio,
      lines: (form.speaking.part1.questions || []).map((q, i) => ({
        lineId: `p1-${i}`,
        speaker: 'Examiner',
        styleKind: 'examiner',
        subTurns: [{ voiceKey: exVoice, text: q, pauseAfter: 1.15 }],
      })),
    })
  }
  if (form.speaking?.part2?.audio) {
    const p2Text = `${form.speaking.part2.prompt || form.speaking.part2.topic}. You have one minute to prepare your notes.`
    addTrack({
      id: `${spec.id}-sp2`,
      targetManifest: 'sim25',
      out: toMp3(form.speaking.part2.audio),
      legacyKey: form.speaking.part2.audio,
      lines: [
        {
          lineId: 'p2-prompt',
          speaker: 'Examiner',
          styleKind: 'examiner',
          subTurns: [{ voiceKey: exVoice, text: p2Text, pauseAfter: 0.5 }],
        },
      ],
    })
  }
  if (form.speaking?.part3?.audio) {
    addTrack({
      id: `${spec.id}-sp3`,
      targetManifest: 'sim25',
      out: toMp3(form.speaking.part3.audio),
      legacyKey: form.speaking.part3.audio,
      lines: (form.speaking.part3.questions || []).map((q, i) => ({
        lineId: `p3-${i}`,
        speaker: 'Examiner',
        styleKind: 'examiner',
        subTurns: [{ voiceKey: exVoice, text: q, pauseAfter: 1.15 }],
      })),
    })
  }
}

const totalUnits = tracks.reduce(
  (sum, t) => sum + t.lines.reduce((a, l) => a + l.subTurns.length, 0),
  0
)

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true })
fs.writeFileSync(OUT_PATH, JSON.stringify({ generatedAt: new Date().toISOString(), trackCount: tracks.length, unitCount: totalUnits, tracks }, null, 2))
console.log(`Exported ${tracks.length} studio tracks (${totalUnits} TTS units) -> ${OUT_PATH}`)
