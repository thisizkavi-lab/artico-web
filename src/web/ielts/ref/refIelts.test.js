import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { REF_AUDIO_TRACKS, REF_TRANSCRIPT_LINES } from './refAudioManifest.js'
import { REF_SPEECH_CUES } from './refSpeechCues.js'
import {
  REF_ACADEMIC_READING_PAPERS,
  REF_GT_READING_PAPERS,
  REF_LISTENING_PAPERS,
  isRefAnswerCorrect,
  primaryRefAnswer,
} from './data/refPapersData.js'
import { REF_LISTENING_STUDIES } from './data/refListeningData.js'
import { REF_GUIDED_STEPS } from './data/refGuidedData.js'
import { REF_PART_INTROS } from './data/refGuideData.js'
import {
  getUnifiedListeningSets,
  getUnifiedMockTests,
  getUnifiedReadingSets,
  getUnifiedSpeakingSets,
  getUnifiedWritingSets,
  isUnifiedAnswerCorrect,
  resolveUnifiedMockTest,
} from './data/refUnifiedBank.js'
import { parseRoute } from '../../learning.js'
import {
  refGuidedHref,
  refHomeHref,
  refMocksHubHref,
  refOverviewHref,
  refPartIntroHref,
  refPartPracticeHref,
  refPartStudyHref,
  refSimulationHref,
} from './refRoutes.js'

test('all 25 reference IELTS MP3 files and 3 Speaking Studio GLBs exist in public/', () => {
  const keys = Object.keys(REF_AUDIO_TRACKS)
  assert.equal(keys.length, 25)
  for (const key of keys) {
    const track = REF_AUDIO_TRACKS[key]
    assert.ok(
      existsSync(new URL('../../../../public/' + track.audioPath, import.meta.url)),
      `Missing audio file: ${track.audioPath}`
    )
    assert.ok(track.duration > 1, `Invalid duration for ${key}`)
    assert.ok(Array.isArray(track.lines) && track.lines.length >= 1, `Missing lines for ${key}`)
    assert.ok(Array.isArray(REF_TRANSCRIPT_LINES[key]), `Missing transcript for ${key}`)
    assert.equal(
      track.lines.length,
      REF_TRANSCRIPT_LINES[key].length,
      `Line count mismatch for ${key}`
    )
    for (let i = 0; i < track.lines.length; i++) {
      assert.ok(track.lines[i].start <= track.lines[i].end, `Inverted timestamps in ${key}[${i}]`)
    }
  }

  for (const actor of ['examiner', 'luke', 'sam']) {
    assert.ok(
      existsSync(new URL(`../../../../public/models/ielts-studio/${actor}.glb`, import.meta.url)),
      `Missing 3D Speaking actor GLB: ${actor}.glb`
    )
  }

  for (const speechKey of ['sam1', 'sam2', 'sam3', 'longturn', 'interview', 's1', 's3', 'q1', 'q2', 'q3']) {
    assert.ok(Array.isArray(REF_SPEECH_CUES[speechKey]) && REF_SPEECH_CUES[speechKey].length > 10)
  }
})

test('Listening 4x10 and Reading 40-item papers have valid IDs, ranges, evidence spans, and strict grading', () => {
  // Listening: 4 sets of 10 = 40
  assert.equal(REF_LISTENING_PAPERS.length, 4)
  const lNums = []
  for (const paper of REF_LISTENING_PAPERS) {
    assert.equal(paper.items.length, 10, `${paper.title} must have 10 items`)
    const lineCount = REF_TRANSCRIPT_LINES[paper.audio].length
    for (const q of paper.items) {
      lNums.push(q.n)
      const [from, to] = Array.isArray(q.proof) ? q.proof : [q.proof, q.proof]
      assert.ok(from >= 0 && to < lineCount && from <= to, `Invalid audio proof range on Q${q.n}`)
      assert.equal(isRefAnswerCorrect(q, primaryRefAnswer(q)), true)
      assert.equal(isRefAnswerCorrect(q, '  ' + primaryRefAnswer(q).toUpperCase() + '  '), true)
      assert.equal(isRefAnswerCorrect(q, ''), false)
      assert.equal(isRefAnswerCorrect(q, 'completely wrong answer'), false)
    }
  }
  assert.deepEqual(lNums, Array.from({ length: 40 }, (_, i) => i + 1))

  // Accepted vs near-miss fixtures (Q2 of Photography classes: 14th|14|fourteenth|14th May|14 May|May 14|May 14th)
  const qDate = REF_LISTENING_PAPERS[0].items[1]
  assert.equal(isRefAnswerCorrect(qDate, '14th'), true)
  assert.equal(isRefAnswerCorrect(qDate, ' 14  may '), true)
  assert.equal(isRefAnswerCorrect(qDate, '21'), false)
  assert.equal(isRefAnswerCorrect(qDate, '14th June'), false)

  // Academic and GT Reading: 3 sets summing to 40 each, all non-null proofs match verbatim
  for (const [label, papers] of [
    ['Academic', REF_ACADEMIC_READING_PAPERS],
    ['GT', REF_GT_READING_PAPERS],
  ]) {
    assert.equal(papers.length, 3, `${label} Reading must have 3 papers`)
    const nums = []
    for (const paper of papers) {
      for (const q of paper.items) {
        nums.push(q.n)
        if (q.proof) {
          assert.ok(
            paper.paragraphs.some((p) => p.includes(q.proof)),
            `${label} Q${q.n} evidence span not found verbatim: "${q.proof}"`
          )
        }
        assert.equal(isRefAnswerCorrect(q, primaryRefAnswer(q)), true)
      }
    }
    assert.deepEqual(nums, Array.from({ length: 40 }, (_, i) => i + 1))
  }

  // Worked example ranges stay in bounds
  for (const [key, study] of Object.entries(REF_LISTENING_STUDIES)) {
    const maxIdx = REF_TRANSCRIPT_LINES[key].length - 1
    for (const item of study.items) {
      assert.ok(item.from >= 0 && item.to <= maxIdx && item.from <= item.to, `Bad range in ${key}`)
    }
  }

  assert.equal(REF_GUIDED_STEPS.length, 17)
})

test('all reference IELTS routes parse cleanly under #/application/tests/ielts', () => {
  const routes = [
    refHomeHref('academic'),
    refHomeHref('gt'),
    refOverviewHref(1, 'academic'),
    refOverviewHref(4, 'gt'),
    refPartIntroHref('listening', 1, 'academic'),
    refPartStudyHref('listening', 1, 'academic'),
    refPartPracticeHref('listening', 1, 'academic'),
    refPartPracticeHref('listening', 1, 'academic', true),
    refPartIntroHref('speaking', 2, 'academic'),
    refPartStudyHref('speaking', 2, 'academic'),
    refPartPracticeHref('speaking', 2, 'academic'),
    refMocksHubHref('academic'),
    refGuidedHref('academic'),
    refSimulationHref('gt'),
  ]
  for (const href of routes) {
    const parsed = parseRoute(href)
    assert.equal(parsed.exam, 'ielts', `Route failed to parse as IELTS: ${href}`)
    assert.ok(parsed.path.startsWith('/application/tests/ielts/'), `Unexpected path: ${parsed.path}`)
  }
})

test('unified categorized Practice & Simulated Mock banks expose all sets cleanly', () => {
  for (let p = 1; p <= 4; p++) {
    const sets = getUnifiedListeningSets(p)
    assert.equal(sets.length, 3, `Listening Part ${p} should have 3 unified sets`)
    for (const s of sets) {
      assert.equal(s.items.length, 10)
      for (const q of s.items) {
        assert.equal(isUnifiedAnswerCorrect(q, primaryRefAnswer(q)), true, `Failed grading ${s.id} Q${q.n}`)
      }
    }
  }
  for (const isGt of [false, true]) {
    for (let p = 1; p <= 3; p++) {
      const sets = getUnifiedReadingSets(p, isGt)
      assert.equal(sets.length, 3, `Reading ${isGt ? 'GT' : 'AC'} P${p} should have 3 unified sets`)
      for (const s of sets) {
        assert.ok(s.items.length >= 13 && s.paragraphs.length >= 3)
      }
    }
    const mocks = getUnifiedMockTests(isGt)
    assert.equal(mocks.length, 10, `${isGt ? 'GT' : 'AC'} should expose 10 flagship simulated tests`)
    for (const m of mocks.slice(0, 3)) {
      assert.equal(m.listeningPapers.length, 4)
      assert.equal(m.readingPapers.length, 3)
    }
  }
  assert.ok(getUnifiedWritingSets(1, false).length >= 10)
  assert.ok(getUnifiedWritingSets(1, true).length >= 7)
  assert.ok(getUnifiedWritingSets(2, false).length >= 11)
  const sp1 = getUnifiedSpeakingSets(1)
  const sp2 = getUnifiedSpeakingSets(2)
  const sp3 = getUnifiedSpeakingSets(3)
  assert.ok(sp1.length >= 7)
  assert.ok(sp2.length >= 9)
  assert.ok(sp3.length >= 7)
  // Verify Bug #8 fix: all Part 1 & Part 3 speaking practice questions and Part 2 cue card topics are hydrated
  const p1PracticeCount = sp1.slice(1).reduce((acc, s) => acc + (s.questions?.length || 0), 0)
  const p3PracticeCount = sp3.slice(1).reduce((acc, s) => acc + (s.questions?.length || 0), 0)
  assert.equal(p1PracticeCount, 48, 'Part 1 practice bank should expose all 48 questions')
  assert.equal(p3PracticeCount, 36, 'Part 3 practice bank should expose all 36 questions')
  for (const s of sp2.slice(1)) {
    assert.ok(s.prompt && s.prompt.startsWith('Describe '), `Part 2 ${s.id} should preserve cueCard.topic`)
    assert.ok(Array.isArray(s.roundingOff) && s.roundingOff.length >= 2, `Part 2 ${s.id} should preserve roundingOff array`)
  }
  // Verify Bug #4/#11 fix: optionBank is hydrated for headings, featureBank, wordBank, endingsBank
  const acReadingAll = [1, 2, 3].flatMap((p) => getUnifiedReadingSets(p, false))
  const ac4 = acReadingAll.find((s) => s.id === 'rp-ac-4')
  assert.ok(ac4.groups.some((g) => g.optionBankKind === 'wordbank' && g.optionBank.length === 9))
  const ac3 = acReadingAll.find((s) => s.id === 'rp-ac-3')
  assert.ok(ac3.groups.some((g) => g.optionBankKind === 'headings' && g.optionBank.length === 8))
  assert.ok(ac3.groups.some((g) => g.optionBankKind === 'matching-features' && g.optionBank.length === 4))
  const ac5 = acReadingAll.find((s) => s.id === 'rp-ac-5')
  assert.ok(ac5.groups.some((g) => g.optionBankKind === 'sentence-endings' && g.optionBank.length === 7))
})

test('all 10 Academic and 10 General Training flagship simulated tests resolve with 40L/40R/2W/3S and valid grading', async () => {
  for (const isGt of [false, true]) {
    const catalog = getUnifiedMockTests(isGt)
    assert.equal(catalog.length, 10)
    for (const entry of catalog.slice(3)) {
      const resolved = await resolveUnifiedMockTest(entry.id, isGt)
      assert.equal(resolved.number, entry.number)
      assert.equal(resolved.listeningPapers.length, 4, `${entry.id} listening parts`)
      assert.equal(resolved.readingPapers.length, 3, `${entry.id} reading sections`)
      assert.equal(resolved.writingTasks.length, 2, `${entry.id} writing tasks`)
      assert.ok(resolved.speakingData?.part1?.questions?.length >= 4, `${entry.id} speaking p1`)
      assert.ok(resolved.speakingData?.part2?.bullets?.length >= 4, `${entry.id} speaking p2`)
      assert.ok(resolved.speakingData?.part3?.questions?.length >= 4, `${entry.id} speaking p3`)
      assert.ok(resolved.speakingData?.audioTracks?.part1?.src, `${entry.id} speaking p1 audio track`)
      assert.ok(resolved.speakingData?.audioTracks?.part2?.src, `${entry.id} speaking p2 audio track`)
      assert.ok(resolved.speakingData?.audioTracks?.part3?.src, `${entry.id} speaking p3 audio track`)

      const lItems = resolved.listeningPapers.flatMap((p) => p.items)
      const rItems = resolved.readingPapers.flatMap((p) => p.items)
      assert.equal(lItems.length, 40, `${entry.id} listening count`)
      assert.equal(rItems.length, 40, `${entry.id} reading count`)
      for (const q of [...lItems, ...rItems]) {
        assert.equal(
          isUnifiedAnswerCorrect(q, primaryRefAnswer(q)),
          true,
          `${entry.id} (${isGt ? 'gt' : 'ac'}) Q${q.n} failed grading`
        )
      }
      for (const p of resolved.readingPapers) {
        for (const q of p.items) {
          if (q.proof) {
            assert.ok(
              p.paragraphs.some((para) => para.includes(q.proof)),
              `${entry.id} (${isGt ? 'gt' : 'ac'}) Q${q.n} proof span not found verbatim`
            )
          }
        }
      }
    }
  }
})

test('zero em dashes or en dashes in all new reference IELTS JS/JSX files', () => {
  const dirs = [
    new URL('./', import.meta.url),
    new URL('./data/', import.meta.url),
    new URL('./data/simTests/', import.meta.url),
    new URL('./studio/', import.meta.url),
  ]
  for (const dir of dirs) {
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.js') && !file.endsWith('.jsx')) continue
      const text = readFileSync(new URL(file, dir), 'utf8')
      assert.doesNotMatch(text, /\u2014/, `Em dash in ${file}`)
      assert.doesNotMatch(text, /\u2013/, `En dash in ${file}`)
    }
  }
})

test('part Study bookmarks open the real example without leaving the page', async t => {
  const { createServer } = await import('vite')
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  t.after(() => vite.close())
  const { default: IeltsCourse } = await vite.ssrLoadModule('/src/web/IeltsCourse.jsx')
  const render = href => renderToStaticMarkup(createElement(IeltsCourse, { route: parseRoute(href) }))

  for (const [skill, example] of [
    ['listening', /Booking a pottery class/],
    ['reading', /reading-reason/],
    ['writing', /writing-sample/],
    ['speaking', /There’s a little park just behind my flat/],
  ]) {
    for (const href of [refPartIntroHref(skill, 1), refPartStudyHref(skill, 1)]) {
      const html = render(href)
      assert.ok(html.includes('data-study-part="' + skill + '"'), href)
      assert.match(html, /Worked example/, href)
      assert.match(html, example, href)
      assert.doesNotMatch(html, /See the worked example|class="intro-link"/, href)
    }
  }

  const listen = render(refPartIntroHref('listening', 1))
  assert.match(listen, /aria-label="Question format"/)
  assert.match(listen, /aria-label="Question formats"/)
  assert.match(listen, /aria-label="Listening skill"/)
  assert.match(listen, /Form completion/)
  assert.match(listen, /Multiple choice/)
  assert.match(listen, /Spelling and numbers/)
  assert.doesNotMatch(listen, /class="intro-link"/)

  const intro = render(refPartIntroHref('speaking', 1))
  assert.match(intro, /Open speaking room/)
  assert.doesNotMatch(intro, /Compare example answers/)
  assert.match(render(refPartStudyHref('speaking', 1)), /Compare example answers/)

  const practicePicker = render(refPartPracticeHref('listening', 1))
  assert.doesNotMatch(practicePicker, /data-study-part=/)
  assert.match(practicePicker, /aria-label="Learning mode"/)
  assert.match(practicePicker, /3 practice sets/)
  assert.match(practicePicker, /set=ref-l-p1/)

  const practiceSession = render('#/application/tests/ielts/listening/practice?part=1&set=ref-l-p1')
  assert.match(practiceSession, /class="cdi-shell is-fullscreen"/)
  assert.match(practiceSession, /Questions 1 - 10/)

  const readingHub = render('#/application/tests/ielts/reading/practice')
  assert.match(readingHub, /By question type/)
  assert.match(readingHub, /Diagram labelling/)
  assert.match(readingHub, /Summary completion/)
  assert.doesNotMatch(readingHub, /Content next/, 'All 12 Academic Reading formats must have playable sets')
})

test('all REF_PART_INTROS inline annotations match verbatim in order and audio ranges stay in bounds', () => {
  for (const [bankKey, parts] of Object.entries(REF_PART_INTROS)) {
    parts.forEach(([, examples], partIdx) => {
      assert.ok(examples.length >= 2, `${bankKey} part ${partIdx + 1} needs examples`)
      for (const [label, prompt, quote, answer, explanation, audioRange, meta] of examples) {
        assert.ok(label && prompt && quote && answer && explanation, `${bankKey} p${partIdx + 1} missing fields`)
        assert.ok(Array.isArray(meta?.marks) && meta.marks.length >= 1, `${bankKey} p${partIdx + 1} ${label} missing marks`)
        let cursor = 0
        for (const [phrase, kind] of meta.marks) {
          assert.ok(['rejected', 'cue', 'answer'].includes(kind), `Bad mark kind "${kind}" in ${label}`)
          const idx = quote.indexOf(phrase, cursor)
          assert.ok(idx >= 0, `Mark "${phrase}" not found in order inside ${bankKey} p${partIdx + 1} ${label}`)
          cursor = idx + phrase.length
        }
        if (audioRange) {
          const [audioId, first, last] = audioRange
          const maxIdx = REF_TRANSCRIPT_LINES[audioId].length - 1
          assert.ok(first >= 0 && last <= maxIdx && first <= last, `Bad audio range for ${label}`)
        }
      }
    })
  }
})
