#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const outPath = process.argv[2] || '/tmp/ielts-study-v3-audio.json'

const VOICE_ACCENT_LABEL = {
  EXAMINER: 'British',
  'UK-F': 'British',
  'UK-F2': 'British',
  'UK-M': 'British',
  'UK-M2': 'British',
  'AU-F': 'Australian',
  'AU-F2': 'Australian',
  'AU-M': 'Australian',
  'CA-F': 'Canadian',
  'CA-M': 'Canadian',
  'US-F': 'American',
  'US-M': 'American',
  'IE-F': 'Irish',
  'IE-M': 'Irish',
  'NZ-M': 'New Zealand',
  'IN-M': 'Indian',
}

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false },
  logLevel: 'error',
})

try {
  const { LISTENING_WALKTHROUGHS } = await vite.ssrLoadModule(
    '/src/web/ielts/study/data/listeningReadingWalkthroughs.ts',
  )
  const { SPEAKING_PART1_TOPICS } = await vite.ssrLoadModule(
    '/src/web/ielts/study/data/speakingPart1Models.ts',
  )
  const { SPEAKING_PART2_CARDS } = await vite.ssrLoadModule(
    '/src/web/ielts/study/data/speakingPart2Models.ts',
  )
  const { SPEAKING_PART3_SETS } = await vite.ssrLoadModule(
    '/src/web/ielts/study/data/speakingPart3Models.ts',
  )
  const { SPEAKING_PRACTICE_TASKS } = await vite.ssrLoadModule(
    '/src/web/ielts/data/speakingPracticeBank.js',
  )

  const tracks = []

  // 4 Listening Walkthroughs (multi-speaker or authentic monologue)
  const listeningVoices = {
    'lw-p1': ['UK-F', 'AU-M'],
    'lw-p2': ['AU-F'],
    'lw-p3': ['UK-M', 'CA-F'],
    'lw-p4': ['UK-M2'],
  }

  for (const lw of LISTENING_WALKTHROUGHS) {
    const palette = listeningVoices[lw.audioId] || ['UK-F', 'UK-M']
    const speakerMap = new Map()
    const turns = lw.transcript.map((line) => {
      if (!speakerMap.has(line.speaker)) {
        speakerMap.set(line.speaker, palette[speakerMap.size % palette.length])
      }
      return {
        voice: speakerMap.get(line.speaker),
        text: line.text,
        style: lw.part === 4 ? 'lectureStyle' : 'defaultStyle',
      }
    })
    tracks.push({
      id: lw.audioId,
      outRel: `audio/ielts-study-v3/${lw.audioId}.mp3`,
      turns,
    })
  }

  // Speaking Part 1: ALL 40 questions (Examiner asks -> Candidate replies naturally)
  // One consistent candidate voice per topic so all 4 questions feel like a real interview room.
  const sp1Voices = [
    'UK-F2',
    'AU-M',
    'CA-F',
    'US-M',
    'IE-F',
    'UK-M',
    'AU-F',
    'NZ-M',
    'US-F',
    'CA-M',
  ]
  SPEAKING_PART1_TOPICS.forEach((topic, tIdx) => {
    const candVoice = sp1Voices[tIdx % sp1Voices.length]
    for (const q of topic.questions) {
      if (!q.model.audioId) continue
      tracks.push({
        id: q.model.audioId,
        kind: 'sp1',
        outRel: `audio/ielts-study-v3/${q.model.audioId}.mp3`,
        gapSec: 0.55,
        candidateVoice: candVoice,
        candidateAccent: VOICE_ACCENT_LABEL[candVoice] || 'British',
        turns: [
          {
            role: 'examiner',
            voice: 'EXAMINER',
            text: q.question,
            style: 'examinerStyle',
          },
          {
            role: 'candidate',
            voice: candVoice,
            text: q.model.text,
            style: 'candidateStyle',
          },
        ],
      })
    }
  })

  // Speaking Part 2: ALL 10 cue cards (continuous natural 2-minute spoken talk)
  const sp2Voices = [
    'UK-F',
    'CA-M',
    'AU-F',
    'UK-M',
    'US-F',
    'IE-M',
    'NZ-M',
    'UK-F2',
    'AU-M',
    'CA-F',
  ]
  SPEAKING_PART2_CARDS.forEach((card, idx) => {
    if (!card.model.audioId) return
    const candVoice = sp2Voices[idx % sp2Voices.length]
    tracks.push({
      id: card.model.audioId,
      kind: 'sp2',
      outRel: `audio/ielts-study-v3/${card.model.audioId}.mp3`,
      candidateVoice: candVoice,
      candidateAccent: VOICE_ACCENT_LABEL[candVoice] || 'British',
      turns: [
        {
          role: 'candidate',
          voice: candVoice,
          text: card.model.text,
          style: 'candidateStyle',
        },
      ],
    })
  })

  // Speaking Part 3: ALL 30 questions (Examiner asks -> Candidate responds analytically & naturally)
  const sp3Voices = [
    'UK-M2',
    'AU-F2',
    'CA-M',
    'IE-F',
    'US-F',
    'UK-F',
    'NZ-M',
    'AU-M',
    'CA-F',
    'UK-M',
  ]
  SPEAKING_PART3_SETS.forEach((set, sIdx) => {
    const candVoice = sp3Voices[sIdx % sp3Voices.length]
    for (const q of set.questions) {
      if (!q.model.audioId) continue
      tracks.push({
        id: q.model.audioId,
        kind: 'sp3',
        outRel: `audio/ielts-study-v3/${q.model.audioId}.mp3`,
        gapSec: 0.6,
        candidateVoice: candVoice,
        candidateAccent: VOICE_ACCENT_LABEL[candVoice] || 'British',
        turns: [
          {
            role: 'examiner',
            voice: 'EXAMINER',
            text: q.question,
            style: 'examinerStyle',
          },
          {
            role: 'candidate',
            voice: candVoice,
            text: q.model.text,
            style: 'candidateStyle',
          },
        ],
      })
    }
  })

  // Speaking Practice Part 2 Examiner cue-card prompts (8 sets: sp-p2-1..8)
  for (const task of SPEAKING_PRACTICE_TASKS.filter((t) => t.part === 2)) {
    const topicLine = (task.cueCard?.topic || task.cueCard?.prompt || task.title || '').trim()
    const cleanPrompt = topicLine.replace(/\.+$/, '')
    const spokenIntro = `Now I am going to give you a topic, and I would like you to talk about it for one to two minutes. Before you talk, you have one minute to think about what you are going to say, and you can make some notes if you wish. I would like you to ${cleanPrompt.charAt(0).toLowerCase()}${cleanPrompt.slice(1)}.`
    tracks.push({
      id: `${task.id}-examiner`,
      kind: 'practice-p2-examiner',
      outRel: `audio/ielts/v2/${task.id}-examiner.mp3`,
      turns: [
        {
          role: 'examiner',
          voice: 'EXAMINER',
          text: spokenIntro,
          style: 'examinerStyle',
        },
      ],
    })
  }

  writeFileSync(outPath, JSON.stringify({ tracks }, null, 2), 'utf8')
  console.log(`Exported ${tracks.length} IELTS Study v3 + Speaking Practice audio tracks to ${outPath}`)
} finally {
  await vite.close()
}
