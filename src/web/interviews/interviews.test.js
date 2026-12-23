import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { emptyLearning, parseRoute, sanitizeLearning } from '../learning.js'
import { classifyApplicationRoute } from '../account/accessPolicy.js'
import outlines from '../publicCourseOutlines.json' with { type: 'json' }
import {
  INTERVIEWS_STORAGE_KEY,
  attemptStorageKey,
  commitInterviewsStore,
  createEmptyAttempt,
  getFamilyQuestion,
  getGuidedQuestion,
  insertPhraseAtCaret,
  INTERVIEW_CURRICULUM_BANK,
  INTERVIEW_PATHWAYS,
  loadInterviewsStore,
  resolveActiveNotes,
} from './interviewsData.js'
import { interviewsHref, interviewCourseGroup, interviewCourseLabel } from './interviewsNavigation.js'
import {
  INTERVIEW_CARD_ASSETS,
  INTERVIEW_HERO_ASSET,
  STUDIO_AVATAR_POSTER,
} from './interviewsAssetManifest.js'
import {
  STUDIO_FOLLOWUP_AUDIO,
  STUDIO_PROMPT_AUDIO,
  getStudioFollowUpAudio,
  getStudioPromptAudio,
} from './studio/studioAudioManifest.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.resolve(__dirname, '../../../public')

test('Interviews routes and legacy interview URLs parse cleanly', () => {
  assert.deepEqual(parseRoute('#/application/interviews'), {
    path: '/application/interviews',
    page: 'application',
    id: 'interviews',
    section: 'home',
  })
  assert.equal(parseRoute('#/application/interviews?panel=about').panel, 'about')
  assert.equal(parseRoute('#/application/interviews?panel=jobs').panel, 'jobs')
  assert.equal(parseRoute('#/application/interviews?panel=academia').panel, 'academia')

  const questions = parseRoute('#/application/interviews/questions?pathway=phd')
  assert.equal(questions.section, 'questions')
  assert.equal(questions.pathway, 'phd')

  const spaceCv = parseRoute('#/application/interviews/space?pathway=job&panel=cv')
  assert.equal(spaceCv.section, 'space')
  assert.equal(spaceCv.pathway, 'job')
  assert.equal(spaceCv.panel, 'cv')

  const builder = parseRoute('#/application/interviews/practice?pathway=research&family=5-overlap&panel=builder')
  assert.equal(builder.section, 'practice')
  assert.equal(builder.pathway, 'research')
  assert.equal(builder.family, '5-overlap')
  assert.equal(builder.panel, 'builder')

  const studio = parseRoute('#/application/interviews/studio?pathway=award&family=2')
  assert.equal(studio.section, 'studio')
  assert.equal(studio.pathway, 'award')
  assert.equal(studio.family, '2')

  // Legacy routes remain recognized
  for (const legacy of ['curriculum', 'resume', 'cover-letter', 'stories', 'mock']) {
    const parsed = parseRoute(`#/application/interviews/${legacy}`)
    assert.equal(parsed.id, 'interviews')
    assert.equal(parsed.section, legacy)
  }

  // interviewsHref round-trips canonical links
  assert.equal(interviewsHref('home'), '#/application/interviews')
  assert.equal(interviewsHref('home', undefined, undefined, 'about'), '#/application/interviews?panel=about')
  assert.equal(interviewsHref('space', 'job', undefined, 'cv'), '#/application/interviews/space?pathway=job&panel=cv')
  assert.equal(interviewsHref('practice', 'job', 0, 'builder'), '#/application/interviews/practice?pathway=job&family=0&panel=builder')
  assert.equal(interviewsHref('studio', 'phd', 3), '#/application/interviews/studio?pathway=phd&family=3')
  assert.equal(interviewCourseGroup('job'), 'jobs')
  assert.equal(interviewCourseGroup('phd'), 'academia')
  assert.equal(interviewCourseLabel('job', false), 'Job Interviews')
  assert.equal(interviewCourseLabel('award', true), '進学・奨学金')
})

test('Interviews protected access policy keeps Hub + The big picture open and gates courses & tools', () => {
  assert.equal(classifyApplicationRoute(parseRoute('#/application/interviews'), outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute(parseRoute('#/application/interviews?panel=about'), outlines).kind, 'free')
  for (const hash of [
    '#/application/interviews?panel=jobs',
    '#/application/interviews?panel=academia',
    '#/application/interviews/space',
    '#/application/interviews/space?panel=cv',
    '#/application/interviews/practice?pathway=job&family=0&panel=builder',
    '#/application/interviews/studio?pathway=job&family=0',
    '#/application/interviews/questions?pathway=job',
  ]) {
    const classified = classifyApplicationRoute(parseRoute(hash), outlines)
    assert.equal(classified.kind, 'locked', hash)
    assert.equal(classified.freeHref, '#/application/interviews?panel=about')
  }
})

test('Legacy Interviews storage (v2) and legacy Artico learning drafts survive round-trips intact', () => {
  const originalWindow = globalThis.window
  const storage = new Map()
  const seeded = {
    pathway: 'job',
    phrases: ['At the moment, I focus on'],
    career: {
      cv: JSON.stringify({
        template: 'professional',
        layout: 'classic',
        paper: 'a4',
        fields: { name: 'Aoi Sato', experience: 'Led platform migration' },
      }),
      letter: 'Saved letter note',
      sop: 'Saved SOP note',
      evidence: 'Saved evidence story',
    },
    attempts: {
      'job:0': {
        ...createEmptyAttempt(),
        draft: 'Right now I work on distributed search indexing.',
        builderNotes: ['Current role', 'Key project'],
        deskMode: 'outline',
        savedNote: true,
        touched: 1730000000000,
      },
      'research:5': {
        ...createEmptyAttempt(),
        draft: 'Overlap research draft.',
        savedNote: true,
        touched: 1730000000001,
      },
    },
  }
  storage.set(INTERVIEWS_STORAGE_KEY, JSON.stringify(seeded))
  storage.set('artico.jobs.career.v1', '{"stories":[{"id":"legacy-1"}]}')

  globalThis.window = {
    localStorage: {
      getItem: (k) => storage.get(k) ?? null,
      setItem: (k, v) => storage.set(k, v),
    },
  }

  try {
    const loaded = loadInterviewsStore()
    assert.equal(loaded.canSave, true)
    assert.equal(loaded.store.attempts['job:0'].draft, 'Right now I work on distributed search indexing.')
    assert.deepEqual(resolveActiveNotes(loaded.store.attempts['job:0']), ['Current role', 'Key project'])
    assert.equal(attemptStorageKey('research', '5-overlap'), 'research:5')
    assert.equal(attemptStorageKey('research', 5), 'research:5-scores')
    assert.equal(attemptStorageKey('job', undefined), 'job:guided')

    // Commit a new edit and verify existing keys and artico.jobs.career.v1 stay intact
    const updated = commitInterviewsStore(
      (prev) => ({
        ...prev,
        phrases: [...prev.phrases, 'What drew me to this role is'],
      }),
      loaded.store,
    )
    assert.equal(updated.canSave, true)
    assert.equal(updated.store.phrases.length, 2)
    assert.equal(updated.store.career.evidence, 'Saved evidence story')
    assert.equal(storage.get('artico.jobs.career.v1'), '{"stories":[{"id":"legacy-1"}]}')

    // Caret insertion preserves surrounding text cleanly
    const inserted = insertPhraseAtCaret('Hello world', 5, 'I focus on')
    assert.equal(inserted.value, 'Hello I focus on world')
    assert.equal(inserted.caret, 'Hello I focus on'.length)

    // Legacy learning.responses['application-jobs-*'] remain untouched
    const cleaned = sanitizeLearning({
      ...emptyLearning,
      responses: { 'application-jobs-note-3.7': 'My legacy note', 'application-jobs-done-3.7': '1' },
    })
    assert.equal(cleaned.responses['application-jobs-note-3.7'], 'My legacy note')
  } finally {
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})

test('Every Interviews static media, audio, and local Typst/PDF.js asset exists on disk', () => {
  const stripLeadingSlash = (p) => String(p || '').replace(/^\/+/, '')

  for (const rel of [
    INTERVIEW_HERO_ASSET.src,
    INTERVIEW_HERO_ASSET.videoSrc,
    STUDIO_AVATAR_POSTER,
  ]) {
    assert.ok(existsSync(path.join(PUBLIC_DIR, stripLeadingSlash(rel))), `Missing asset: ${rel}`)
  }

  for (const [key, item] of Object.entries(INTERVIEW_CARD_ASSETS)) {
    assert.ok(existsSync(path.join(PUBLIC_DIR, stripLeadingSlash(item.src))), `Missing poster for ${key}`)
    assert.ok(existsSync(path.join(PUBLIC_DIR, stripLeadingSlash(item.videoSrc))), `Missing video for ${key}`)
  }

  assert.equal(Object.keys(STUDIO_PROMPT_AUDIO).length, 44)
  assert.equal(Object.keys(STUDIO_FOLLOWUP_AUDIO).length, 45)
  for (const [q, rel] of Object.entries(STUDIO_PROMPT_AUDIO)) {
    assert.ok(existsSync(path.join(PUBLIC_DIR, stripLeadingSlash(rel))), `Missing prompt audio for "${q}": ${rel}`)
  }
  for (const [q, rel] of Object.entries(STUDIO_FOLLOWUP_AUDIO)) {
    assert.ok(existsSync(path.join(PUBLIC_DIR, stripLeadingSlash(rel))), `Missing followup audio for "${q}": ${rel}`)
  }

  // Every canonical pathway question has a prompt audio clip
  for (const pathway of INTERVIEW_PATHWAYS) {
    const guided = getGuidedQuestion(pathway)
    assert.ok(getStudioPromptAudio(guided.q), `Missing guided prompt audio for ${pathway.id}`)
    assert.ok(getStudioFollowUpAudio(guided.ask), `Missing guided followup audio for ${pathway.id}`)
    for (let idx = 0; idx < INTERVIEW_CURRICULUM_BANK.lessons.length; idx++) {
      const q = getFamilyQuestion(pathway, idx)
      assert.ok(getStudioPromptAudio(q.q), `Missing prompt audio for ${pathway.id}:${idx}`)
    }
  }

  // Local Typst + PDF.js runtime assets
  const typstManifestPath = path.join(PUBLIC_DIR, 'typst-assets/manifest.json')
  assert.ok(existsSync(typstManifestPath), 'Missing public/typst-assets/manifest.json')
  const manifest = JSON.parse(readFileSync(typstManifestPath, 'utf8'))
  assert.ok(Array.isArray(manifest.files) && manifest.files.length >= 20, 'Typst manifest files list')
  assert.ok(Array.isArray(manifest.fontFiles) && manifest.fontFiles.length >= 10, 'Typst manifest fontFiles')
  for (const entry of manifest.files) {
    assert.ok(existsSync(path.join(PUBLIC_DIR, 'typst-assets', entry.file)), `Missing typst asset: ${entry.file}`)
  }
})

test('InterviewsCourse SSR renders every native screen cleanly and Typst source generator escapes & localizes properly', { timeout: 45000 }, async () => {
  const originalWindow = globalThis.window
  const storage = new Map([['artico.explanation-language.v1', 'en']])
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, val) => storage.set(key, val),
    },
  }
  let vite
  try {
    vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
    const { LanguageProvider } = await vite.ssrLoadModule('/src/web/Language.jsx')
    const { default: InterviewsCourse } = await vite.ssrLoadModule('/src/web/interviews/InterviewsCourse.jsx')
    const { default: DocumentWorkspace } = await vite.ssrLoadModule('/src/web/interviews/documents/DocumentWorkspace.jsx')
    const { default: RehearsalStudio } = await vite.ssrLoadModule('/src/web/interviews/studio/RehearsalStudio.jsx')
    const { articoDocumentTypstSource } = await vite.ssrLoadModule('/src/web/interviews/documents/documentTypstSource.ts')

    const renderCourse = (hash) =>
      renderToStaticMarkup(
        createElement(LanguageProvider, null, createElement(InterviewsCourse, { route: parseRoute(hash) })),
      )

    // 1. Landing
    const landing = renderCourse('#/application/interviews')
    assert.ok(landing.includes('Understand interviews.'))
    assert.ok(landing.includes('Develop your own answers.'))
    assert.ok(landing.includes('Rehearse until speaking feels natural.'))
    assert.ok(landing.includes('The big picture'))
    assert.ok(landing.includes('Job Interviews'))
    assert.ok(landing.includes('Admissions &amp; Scholarships'))
    assert.ok(landing.includes('artico-nav-slider'))

    // 2. The big picture
    const about = renderCourse('#/application/interviews?panel=about')
    assert.ok(about.includes('An interview is essentially a conversation'))
    assert.ok(about.includes('responding in the moment'))

    // 3. Job Interviews & Admissions courses: 10 modules, clean collapsed rows with no counts/subtitles
    for (const [panel, heading] of [
      ['jobs', 'Job Interviews'],
      ['academia', 'Admissions &amp; Scholarships'],
    ]) {
      const html = renderCourse(`#/application/interviews?panel=${panel}`)
      assert.ok(html.includes(heading), panel)
      const moduleTriggers = [...html.matchAll(/<summary[^>]*class="uc-summary"[^>]*>([\s\S]*?)<\/summary>/g)]
      assert.equal(moduleTriggers.length, 10, `${panel} has 10 modules`)
      for (const [, inner] of moduleTriggers) {
        const plain = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
        assert.doesNotMatch(plain, /\b\d+\s+(?:questions?|lessons?|minutes?)\b/i, `no counts on ${plain}`)
      }
    }

    // 4. Question Bank, My Space, Answer Builder Hub, Writing Desk
    for (const [hash, expected] of [
      ['#/application/interviews/questions?pathway=job', 'Interview questions'],
      ['#/application/interviews/space', 'Answer Builder'],
      ['#/application/interviews/space?panel=builder', 'Answer Builder'],
      ['#/application/interviews/space?panel=answers', 'My notes'],
      ['#/application/interviews/practice?pathway=job&family=0&panel=builder', 'Tell me about yourself.'],
    ]) {
      const html = renderCourse(hash)
      assert.ok(html.length > 500, hash)
      assert.ok(html.includes(expected), `${hash} missing ${expected}`)
    }

    // 5. Document Workspace (cv, letter, sop)
    for (const kind of ['cv', 'letter', 'sop']) {
      const html = renderToStaticMarkup(
        createElement(DocumentWorkspace, {
          kind,
          japanese: false,
          career: {},
          updateCareer: () => {},
          questionHref: '#/application/interviews/practice?pathway=job&family=2&panel=builder',
          canSave: true,
        }),
      )
      assert.ok(html.includes('Live preview'), `${kind} live preview`)
      assert.ok(html.includes('Application details'), `${kind} application details`)
      assert.ok(html.includes('Example'), `${kind} example button`)
    }

    // 6. Rehearsal Studio
    const studioHtml = renderToStaticMarkup(
      createElement(RehearsalStudio, {
        japanese: false,
        question: 'Tell me about yourself.',
        followUp: 'What part of that work was actually yours?',
        pathwayName: 'Job Interviews',
        backHref: '#/application/interviews/practice?pathway=job&family=0&panel=builder',
        notesHref: '#/application/interviews/space?pathway=job&panel=answers',
        cues: ['Distributed indexing', 'Cut p95 latency by 32%'],
        draft: 'Right now I work on search indexing.',
        sessionKey: 'job:0',
        audioSrc: getStudioPromptAudio('Tell me about yourself.'),
        followUpAudioSrc: getStudioFollowUpAudio('What part of that work was actually yours?'),
      }),
    )
    assert.ok(studioHtml.includes('Rehearsal Studio'))
    assert.ok(studioHtml.includes('Tell me about yourself.'))
    assert.ok(studioHtml.includes('My cue card'))
    assert.ok(studioHtml.includes('Hide interviewer'))
    assert.ok(studioHtml.includes('Right now I work on search indexing.'))

    // 7. Japanese localization check
    storage.set('artico.explanation-language.v1', 'ja')
    const landingJa = renderCourse('#/application/interviews')
    assert.ok(landingJa.includes('面接の全体像'))
    assert.ok(landingJa.includes('就職面接'))
    assert.ok(landingJa.includes('進学・奨学金の面接'))

    // 8. Typst source generator: layouts, literal escaping, CJK/Devanagari fonts, edited copy
    const typstCv = articoDocumentTypstSource({
      kind: 'cv',
      style: 'modern',
      format: 'a4',
      sections: [
        { id: 'name', heading: 'Name and contact', text: 'Aoi Sato\naoi@example.com | Tokyo' },
        { id: 'experience', heading: 'Relevant experience', text: 'Senior Engineer "Acme" \\ #1 ($50k)' },
      ],
    })
    assert.ok(typstCv.includes('#set page(paper: "a4"'))
    assert.ok(typstCv.includes('"Source Sans 3"'))
    assert.ok(typstCv.includes('\\"Acme\\"'))
    assert.ok(typstCv.includes('\\\\ #1'))
    assert.ok(!typstCv.includes('undefined'))

    const typstJa = articoDocumentTypstSource({
      kind: 'letter',
      style: 'classic',
      format: 'letter',
      sections: [
        { id: 'sender', heading: 'Sender', text: '佐藤 葵' },
        { id: 'opening', heading: 'Opening', text: '貴社の開発ポジションに応募いたします。' },
      ],
    })
    assert.ok(typstJa.includes('Noto Sans CJK JP'))
    assert.ok(typstJa.includes('#set page(paper: "us-letter"'))

    const typstNe = articoDocumentTypstSource({
      kind: 'sop',
      style: 'compact',
      format: 'a4',
      sections: [{ id: 'opening', heading: 'Opening', text: 'मेरो अनुसन्धान अनुभव' }],
    })
    assert.ok(typstNe.includes('Noto Sans Devanagari'))

    const typstEdited = articoDocumentTypstSource({
      kind: 'cv',
      style: 'classic',
      format: 'a4',
      sections: [{ id: 'name', heading: 'Name', text: 'Structured Name' }],
      editedText: 'Custom Edited Copy #2',
    })
    assert.ok(typstEdited.includes('Custom Edited Copy #2'))
    assert.ok(!typstEdited.includes('Structured Name'))
  } finally {
    await vite?.close()
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})
