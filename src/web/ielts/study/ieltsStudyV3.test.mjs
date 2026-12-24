import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'

const REPO_ROOT = new URL('../../../../', import.meta.url)

const BANNED_CLICHES = [
  /\bdelve\b/i,
  /\btapestry\b/i,
  /\bmultifaceted\b/i,
  /double-edged sword/i,
  /fast-paced world/i,
  /cannot be overstated/i,
  /\bmyriad\b/i,
  /since the dawn of/i,
  /this essay will discuss/i,
]

function verifyOrderedAnnotations(text, annotations, label) {
  let cursor = 0
  for (const ann of annotations || []) {
    const pos = text.indexOf(ann.phrase, cursor)
    assert.ok(pos >= 0, `${label}: phrase "${ann.phrase}" not found in order after index ${cursor}`)
    assert.ok(ann.note && ann.note.trim().length >= 10, `${label}: missing annotation note for "${ann.phrase}"`)
    cursor = pos + ann.phrase.length
  }
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length
}

test('IELTS Study v3 has zero em/en dashes, zero AI cliches, valid schemas, and 100% verbatim annotations', async () => {
  const dirs = [
    'src/web/ielts/study/',
    'src/web/ielts/study/data/',
  ]
  for (const dirRel of dirs) {
    const dirUrl = new URL(dirRel, REPO_ROOT)
    for (const name of readdirSync(dirUrl)) {
      if (!/\.(ts|tsx|css)$/.test(name)) continue
      const raw = readFileSync(new URL(name, dirUrl), 'utf8')
      assert.doesNotMatch(raw, /\u2014/, `Em dash in ${dirRel}${name}`)
      assert.doesNotMatch(raw, /\u2013/, `En dash in ${dirRel}${name}`)
    }
  }

  const { createServer } = await import('vite')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const { SKILL_METHODS, PART_PLAYBOOKS } = await vite.ssrLoadModule('/src/web/ielts/study/data/skillMethods.ts')
    const { LISTENING_WALKTHROUGHS, READING_WALKTHROUGHS } = await vite.ssrLoadModule('/src/web/ielts/study/data/listeningReadingWalkthroughs.ts')
    const { TASK1_ACADEMIC_MODELS, TASK1_GT_LETTER_MODELS } = await vite.ssrLoadModule('/src/web/ielts/study/data/writingTask1Models.ts')
    const { TASK2_ESSAY_MODELS, TASK2_TYPE_BLUEPRINTS } = await vite.ssrLoadModule('/src/web/ielts/study/data/writingTask2Models.ts')
    const { SPEAKING_PART1_TOPICS } = await vite.ssrLoadModule('/src/web/ielts/study/data/speakingPart1Models.ts')
    const { SPEAKING_PART2_CARDS } = await vite.ssrLoadModule('/src/web/ielts/study/data/speakingPart2Models.ts')
    const { SPEAKING_PART3_SETS } = await vite.ssrLoadModule('/src/web/ielts/study/data/speakingPart3Models.ts')
    const { SPEAKING_STUDY_AUDIO_META } = await vite.ssrLoadModule('/src/web/ielts/study/data/speakingAudioMeta.ts')
    const { STUDY_V3_UI } = await vite.ssrLoadModule('/src/web/ielts/study/studyI18n.ts')

    // 5-language UI coverage
    for (const lang of ['en', 'ja', 'ne', 'zh', 'ko']) {
      assert.ok(STUDY_V3_UI[lang]?.stepByStepMethod, `Missing UI for ${lang}`)
      assert.ok(STUDY_V3_UI[lang]?.band9Model, `Missing band9Model for ${lang}`)
    }

    // Skill methods & time budgets
    for (const key of ['listening', 'reading', 'writing-ac', 'writing-gt', 'speaking']) {
      const m = SKILL_METHODS[key]
      assert.ok(m, `Missing SKILL_METHODS.${key}`)
      const sum = m.timeBudget.reduce((acc, s) => acc + s.share, 0)
      assert.equal(sum, 100, `Time budget for ${key} must sum to 100, got ${sum}`)
      assert.ok(m.steps.length >= 4, `${key} needs >= 4 clear steps`)
    }
    assert.equal(PART_PLAYBOOKS.length, 17)

    // Listening & Reading walkthroughs
    assert.equal(LISTENING_WALKTHROUGHS.length, 4)
    for (const lw of LISTENING_WALKTHROUGHS) {
      assert.equal(lw.items.length, 4)
      for (const turn of lw.transcript) {
        verifyOrderedAnnotations(turn.text, turn.annotations, `Listening ${lw.id}`)
      }
      const mp3 = new URL(`public/audio/ielts-study-v3/${lw.audioId}.mp3`, REPO_ROOT)
      assert.ok(existsSync(mp3) && statSync(mp3).size > 5000, `Missing studio MP3 for ${lw.audioId}`)
    }

    assert.equal(READING_WALKTHROUGHS.length, 6)
    for (const rw of READING_WALKTHROUGHS) {
      assert.equal(rw.paragraphs.length, 3)
      for (const p of rw.paragraphs) {
        verifyOrderedAnnotations(p.text, p.annotations, `Reading ${rw.id}/${p.label}`)
      }
      for (const item of rw.items) {
        const para = rw.paragraphs.find((p) => p.label === item.paragraphLabel)
        assert.ok(para, `Reading ${rw.id} Q${item.number}: missing paragraph ${item.paragraphLabel}`)
        assert.ok(para.text.includes(item.evidenceQuote), `Reading ${rw.id} Q${item.number}: evidence quote not found verbatim`)
      }
    }

    // Writing Task 1 Academic (7 visuals) & GT (6 letters)
    assert.equal(TASK1_ACADEMIC_MODELS.length, 7)
    for (const m of TASK1_ACADEMIC_MODELS) {
      const totalWords = wordCount(m.paragraphs.map((p) => p.text).join(' '))
      assert.ok(totalWords >= 155, `AC Task 1 ${m.id} too short: ${totalWords} words`)
      for (const p of m.paragraphs) {
        verifyOrderedAnnotations(p.text, p.annotations, `AC Task 1 ${m.id}/${p.role}`)
        for (const rx of BANNED_CLICHES) {
          assert.doesNotMatch(p.text, rx, `Cliche in AC Task 1 ${m.id}: ${rx}`)
        }
      }
    }

    assert.equal(TASK1_GT_LETTER_MODELS.length, 6)
    for (const m of TASK1_GT_LETTER_MODELS) {
      const totalWords = wordCount(m.paragraphs.map((p) => p.text).join(' '))
      assert.ok(totalWords >= 155, `GT Task 1 ${m.id} too short: ${totalWords} words`)
      for (const p of m.paragraphs) {
        verifyOrderedAnnotations(p.text, p.annotations, `GT Task 1 ${m.id}/${p.role}`)
        for (const rx of BANNED_CLICHES) {
          assert.doesNotMatch(p.text, rx, `Cliche in GT Task 1 ${m.id}: ${rx}`)
        }
      }
    }

    // Writing Task 2 (10 essays across 5 types)
    assert.equal(TASK2_TYPE_BLUEPRINTS.length, 5)
    assert.equal(TASK2_ESSAY_MODELS.length, 10)
    for (const e of TASK2_ESSAY_MODELS) {
      const totalWords = wordCount(e.paragraphs.map((p) => p.text).join(' '))
      assert.ok(totalWords >= 260 && totalWords <= 325, `Task 2 ${e.id} word count ${totalWords} out of Band 9 range`)
      for (const p of e.paragraphs) {
        verifyOrderedAnnotations(p.text, p.annotations, `Task 2 ${e.id}/${p.role}`)
        for (const rx of BANNED_CLICHES) {
          assert.doesNotMatch(p.text, rx, `Cliche in Task 2 ${e.id}: ${rx}`)
        }
      }
    }

    // Speaking Parts 1, 2, 3 + 100% (all 80) Speaking studio MP3s and waveform metadata
    const seenSpeakingAudioIds = new Set()
    assert.equal(SPEAKING_PART1_TOPICS.length, 10)
    let p1Count = 0
    for (const t of SPEAKING_PART1_TOPICS) {
      for (const q of t.questions) {
        p1Count += 1
        verifyOrderedAnnotations(q.model.text, q.model.annotations, `Speaking P1 ${q.id}`)
        assert.ok(q.model.audioId, `Missing audioId for Speaking P1 ${q.id}`)
        assert.ok(!seenSpeakingAudioIds.has(q.model.audioId), `Duplicate audioId ${q.model.audioId}`)
        seenSpeakingAudioIds.add(q.model.audioId)
        const mp3 = new URL(`public/audio/ielts-study-v3/${q.model.audioId}.mp3`, REPO_ROOT)
        assert.ok(existsSync(mp3) && statSync(mp3).size > 5000, `Missing studio MP3 for ${q.model.audioId}`)
        const meta = SPEAKING_STUDY_AUDIO_META[q.model.audioId]
        assert.ok(meta && meta.peaks.length === 280 && meta.lines.length >= 2, `Missing waveform/turn meta for ${q.model.audioId}`)
      }
    }
    assert.equal(p1Count, 40)

    assert.equal(SPEAKING_PART2_CARDS.length, 10)
    for (const c of SPEAKING_PART2_CARDS) {
      const wc = wordCount(c.model.text)
      assert.ok(wc >= 220, `Speaking P2 ${c.id} too short: ${wc} words`)
      verifyOrderedAnnotations(c.model.text, c.model.annotations, `Speaking P2 ${c.id}`)
      assert.ok(c.model.audioId, `Missing audioId for Speaking P2 ${c.id}`)
      seenSpeakingAudioIds.add(c.model.audioId)
      const mp3 = new URL(`public/audio/ielts-study-v3/${c.model.audioId}.mp3`, REPO_ROOT)
      assert.ok(existsSync(mp3) && statSync(mp3).size > 15000, `Missing studio MP3 for ${c.model.audioId}`)
      const meta = SPEAKING_STUDY_AUDIO_META[c.model.audioId]
      assert.ok(meta && meta.peaks.length === 280 && meta.lines.length === 4, `Missing 4-beat meta for ${c.model.audioId}`)
    }

    assert.equal(SPEAKING_PART3_SETS.length, 10)
    let p3Count = 0
    for (const s of SPEAKING_PART3_SETS) {
      for (const q of s.questions) {
        p3Count += 1
        verifyOrderedAnnotations(q.model.text, q.model.annotations, `Speaking P3 ${q.id}`)
        assert.ok(q.model.audioId, `Missing audioId for Speaking P3 ${q.id}`)
        assert.ok(!seenSpeakingAudioIds.has(q.model.audioId), `Duplicate audioId ${q.model.audioId}`)
        seenSpeakingAudioIds.add(q.model.audioId)
        const mp3 = new URL(`public/audio/ielts-study-v3/${q.model.audioId}.mp3`, REPO_ROOT)
        assert.ok(existsSync(mp3) && statSync(mp3).size > 5000, `Missing studio MP3 for ${q.model.audioId}`)
        const meta = SPEAKING_STUDY_AUDIO_META[q.model.audioId]
        assert.ok(meta && meta.peaks.length === 280 && meta.lines.length >= 2, `Missing waveform/turn meta for ${q.model.audioId}`)
      }
    }
    assert.equal(p3Count, 30)
    assert.equal(seenSpeakingAudioIds.size, 80)
  } finally {
    await vite.close()
  }
})
