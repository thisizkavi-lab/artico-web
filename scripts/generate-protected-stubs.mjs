#!/usr/bin/env node
/**
 * Generates zero-leak protected metadata + Free Lesson 1 stubs in .protected-stubs/
 * directly from the canonical origin/main course data modules.
 *
 * Used ONLY when ARTICO_VERCEL_PROTECTED=1 so that:
 * - Every Application Layer course renders the 100% authentic origin/main (GitHub Pages)
 *   Hub, Course Outline, Skill Entrance, Library Shelf, Overview, and Free Lesson 1 UI.
 * - ZERO paid lessons (Lesson 2+), ZERO paid mock exams/passages/answer keys, and
 *   ZERO paid reading texts enter the public Vite JS bundle.
 */
import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = path.resolve(import.meta.dirname, '..')
const OUT_DIR = path.join(REPO_ROOT, '.protected-stubs')

fs.rmSync(OUT_DIR, { recursive: true, force: true })
fs.mkdirSync(OUT_DIR, { recursive: true })

function writeStub(filename, content) {
  fs.writeFileSync(path.join(OUT_DIR, filename), content, 'utf8')
}

function j(value) {
  return JSON.stringify(value)
}

// ---------------------------------------------------------------------------
// 1. IELTS - metadata-only unified bank & empty legacy banks
// ---------------------------------------------------------------------------
{
  const ielts = await import('../src/web/ielts/ref/data/refUnifiedBank.js')
  const listeningByPart = {}
  for (const p of [1, 2, 3, 4]) {
    listeningByPart[p] = ielts.getUnifiedListeningSets(p).map((s) => ({
      id: s.id,
      category: s.category,
    }))
  }
  const readingAcByPart = {}
  const readingGtByPart = {}
  for (const p of [1, 2, 3]) {
    readingAcByPart[p] = ielts.getUnifiedReadingSets(p, false).map((s) => ({
      id: s.id,
      category: s.category,
    }))
    readingGtByPart[p] = ielts.getUnifiedReadingSets(p, true).map((s) => ({
      id: s.id,
      category: s.category,
    }))
  }
  const writingAcByPart = {}
  const writingGtByPart = {}
  for (const p of [1, 2]) {
    writingAcByPart[p] = ielts.getUnifiedWritingSets(p, false).map((s) => ({
      id: s.id,
      category: s.category,
    }))
    writingGtByPart[p] = ielts.getUnifiedWritingSets(p, true).map((s) => ({
      id: s.id,
      category: s.category,
    }))
  }
  const speakingByPart = {}
  for (const p of [1, 2, 3]) {
    speakingByPart[p] = ielts.getUnifiedSpeakingSets(p).map((s) => ({
      id: s.id,
      category: s.category,
    }))
  }
  const mocksAc = ielts.getUnifiedMockTests(false).map((t) => ({
    id: t.id,
    number: t.number,
    title: t.title,
    subtitle: t.subtitle,
    durationLabel: t.durationLabel,
  }))
  const mocksGt = ielts.getUnifiedMockTests(true).map((t) => ({
    id: t.id,
    number: t.number,
    title: t.title,
    subtitle: t.subtitle,
    durationLabel: t.durationLabel,
  }))

  writeStub(
    'ielts-unified-bank.js',
    `// Auto-generated metadata-only stub for protected Vercel preview (zero exam questions/answers)
const LISTENING_META = ${j(listeningByPart)}
const READING_AC_META = ${j(readingAcByPart)}
const READING_GT_META = ${j(readingGtByPart)}
const WRITING_AC_META = ${j(writingAcByPart)}
const WRITING_GT_META = ${j(writingGtByPart)}
const SPEAKING_META = ${j(speakingByPart)}
const MOCKS_AC = ${j(mocksAc)}
const MOCKS_GT = ${j(mocksGt)}

export const getUnifiedListeningSets = (partNum) => LISTENING_META[partNum] || []
export const getUnifiedReadingSets = (partNum, isGt = false) => (isGt ? READING_GT_META : READING_AC_META)[partNum] || []
export const getUnifiedWritingSets = (partNum, isGt = false) => (isGt ? WRITING_GT_META : WRITING_AC_META)[partNum] || []
export const getUnifiedSpeakingSets = (partNum) => SPEAKING_META[partNum] || []
export const getUnifiedMockTests = (isGt = false) => (isGt ? MOCKS_GT : MOCKS_AC)
export const adaptSimFormToMockSpec = () => null
export const adaptV2ListeningTask = () => null
export const adaptV2ReadingTask = () => null
export const buildV2AudioTrack = () => null
export const isUnifiedAnswerCorrect = () => false
export const resolveUnifiedMockTest = async () => null
`,
  )

  writeStub(
    'ielts-empty-data.js',
    `// Empty stub for locked legacy IELTS banks in protected Vercel preview
export const OVERVIEW_LESSONS = []
export const LISTENING_LESSONS = []
export const READING_LESSONS = []
export const WRITING_LESSONS = []
export const SPEAKING_LESSONS = []
export const LISTENING_PRACTICE_TASKS = []
export const READING_PRACTICE_TASKS = []
export const WRITING_PRACTICE_TASKS = []
export const SPEAKING_PRACTICE_TASKS = []
export const GUIDED_TEST_SETS = []
export const MOCK_EXAM_FORMS = []
export const AUDIO_TIMINGS_V2 = {}
export const REF_AUDIO_TRACKS = {}
export const REF_TRANSCRIPT_LINES = {}
export const getRefAudioTrack = () => null
`,
  )
}

// ---------------------------------------------------------------------------
// 2. TOEIC - Free Part 1 Lesson 1 + metadata-only catalog + 2-clip timings
// ---------------------------------------------------------------------------
{
  const toeicStudy = await import('../src/web/toeic/study/index.ts')
  const toeicLoader = await import('../src/web/toeic/bankLoader.ts')
  const FREE_TOEIC_LESSON_ID = 'l1-photo-aspect'

  const stripToeicLesson = (l) =>
    l.id === FREE_TOEIC_LESSON_ID
      ? l
      : {
          id: l.id,
          section: l.section,
          part: l.part,
          partLabel: l.partLabel,
          jaPartLabel: l.jaPartLabel,
          title: l.title,
          jaTitle: l.jaTitle,
          minutes: l.minutes,
        }

  const listeningMeta = toeicStudy.LISTENING_STUDY_LESSONS.map(stripToeicLesson)
  const readingMeta = toeicStudy.READING_STUDY_LESSONS.map(stripToeicLesson)

  writeStub(
    'toeic-study-index.js',
    `// Auto-generated TOEIC study stub: full Free Part 1 Lesson 1 + metadata only for Parts 2-7
export const LISTENING_STUDY_LESSONS = ${j(listeningMeta)}
export const READING_STUDY_LESSONS = ${j(readingMeta)}
export const ALL_TOEIC_STUDY_LESSONS = [...LISTENING_STUDY_LESSONS, ...READING_STUDY_LESSONS]
export function getStudyLessons(section, part = null) {
  const pool = section === 'listening' ? LISTENING_STUDY_LESSONS : section === 'reading' ? READING_STUDY_LESSONS : ALL_TOEIC_STUDY_LESSONS
  return part === null || part === undefined ? pool : pool.filter((l) => l.part === Number(part))
}
export function getStudyLessonById(id) {
  return ALL_TOEIC_STUDY_LESSONS.find((l) => l.id === id) || null
}
`,
  )

  const mockCatalog = toeicLoader.getAllMockCatalog().map((m) => ({
    id: m.id,
    formId: m.formId,
    parentFormId: m.parentFormId,
    mode: m.mode,
    badge: m.badge,
    jaBadge: m.jaBadge,
    title: m.title,
    jaTitle: m.jaTitle,
    summary: m.summary,
    jaSummary: m.jaSummary,
    draft: toeicLoader.isDraftMock(m.id),
  }))
  const practiceCatalog = toeicLoader.getAllPracticeCatalog().map((p) => ({
    id: p.id,
    section: p.section,
    part: p.part,
    title: p.title,
    jaTitle: p.jaTitle,
    itemCount: p.itemCount,
    draft: toeicLoader.isDraftPractice(p.id),
  }))

  writeStub(
    'toeic-bank-loader.js',
    `// Auto-generated metadata-only TOEIC bank loader stub (zero paid practice/mock questions; Diagnostic 30 free)
const MOCK_CATALOG = ${j(mockCatalog)}
const PRACTICE_CATALOG = ${j(practiceCatalog)}
const DRAFT_MOCK_IDS = new Set(MOCK_CATALOG.filter((m) => m.draft).map((m) => m.id))
const DRAFT_PRAC_IDS = new Set(PRACTICE_CATALOG.filter((p) => p.draft).map((p) => p.id))

export const getAllMockCatalog = () => MOCK_CATALOG
export const getAllPracticeCatalog = (section = null, part = null) =>
  PRACTICE_CATALOG.filter(
    (p) => (!section || p.section === section) && (part === null || part === undefined || p.part === Number(part)),
  )
export const isDraftMock = (id) => DRAFT_MOCK_IDS.has(id)
export const isDraftPractice = (id) => DRAFT_PRAC_IDS.has(id)
export const loadMockLauncherPayload = async (launcherId) => {
  if (launcherId !== 'diagnostic-30') return null
  const item = MOCK_CATALOG.find((m) => m.id === 'diagnostic-30')
  if (!item || item.draft) return null
  const mod = await import('../src/web/toeic/banks/diagnostic30.ts')
  return {
    id: item.id,
    formId: item.formId || 'diagnostic-30',
    parentFormId: item.parentFormId || 'diagnostic-30',
    mode: 'diagnostic',
    badge: item.badge,
    jaBadge: item.jaBadge,
    title: item.title,
    jaTitle: item.jaTitle,
    summary: item.summary,
    jaSummary: item.jaSummary,
    form: mod.FORM,
  }
}
export const loadPracticeTaskPayload = async () => null
export const stripSolutionsForAttempt = (x) => x
`,
  )

  writeStub(
    'toeic-empty.js',
    `export const ALL_TOEIC_PRACTICE_TASKS = []
export const getPracticeTaskById = () => null
export const TOEIC_MOCK_LAUNCHERS = []
export const getMockLauncherById = () => null
`,
  )

  // Only timings for the 2 free Part 1 Lesson 1 clips and the 8 free Diagnostic 30 tracks
  const rawTimings = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'src/web/toeic/audioTimings.generated.json'), 'utf8'),
  )
  const FREE_TOEIC_AUDIO = new Set([
    'audio/toeic/study/study-p1-lab-dial.mp3',
    'audio/toeic/study/study-p1-empty-hall.mp3',
    'audio/toeic/diag30/diag-p1-q01.mp3',
    'audio/toeic/diag30/diag-p1-q02.mp3',
    'audio/toeic/diag30/diag-p2-q03.mp3',
    'audio/toeic/diag30/diag-p2-q04.mp3',
    'audio/toeic/diag30/diag-p2-q05.mp3',
    'audio/toeic/diag30/diag-p2-q06.mp3',
    'audio/toeic/diag30/diag-p3-01.mp3',
    'audio/toeic/diag30/diag-p4-01.mp3',
  ])
  const filteredTimings = Object.fromEntries(
    Object.entries(rawTimings).filter(([, rec]) => rec && FREE_TOEIC_AUDIO.has(rec.out)),
  )
  writeStub('toeic-timings.json', JSON.stringify(filteredTimings, null, 2))
}

// ---------------------------------------------------------------------------
// 3. Reading - Full Free Story 1 (lion-and-mouse) + metadata-only shelves
// ---------------------------------------------------------------------------
{
  const elem = await import('../src/web/reading/data/elementaryIndex.js')
  const inter = await import('../src/web/reading/data/intermediateData.js')
  const adv = await import('../src/web/reading/data/advancedData.js')

  const FREE_STORY_ID = 'lion-and-mouse'
  const elemMeta = elem.ELEMENTARY_STORIES.map((s) =>
    s.id === FREE_STORY_ID
      ? s
      : {
          id: s.id,
          stage: s.stage,
          band: s.band,
          culture: s.culture,
          cultureLabel: s.cultureLabel,
          jaCultureLabel: s.jaCultureLabel,
          title: s.title,
          jaTitle: s.jaTitle,
          subtitle: s.subtitle,
          jaSubtitle: s.jaSubtitle,
          cover: s.cover,
          layoutMode: s.layoutMode,
          readingMinutes: s.readingMinutes,
          // Keep page count for shelf card label without leaking any story text
          pages: Array.from({ length: Array.isArray(s.pages) ? s.pages.length : 0 }, () => null),
        },
  )

  writeStub(
    'reading-elementary.js',
    `export const ELEMENTARY_BANDS = ${j(elem.ELEMENTARY_BANDS)}
export const ELEMENTARY_CULTURES = ${j(elem.ELEMENTARY_CULTURES)}
export const ELEMENTARY_STORIES = ${j(elemMeta)}
export const ELEMENTARY_STORY_BY_ID = Object.fromEntries(ELEMENTARY_STORIES.map((s) => [s.id, s]))
`,
  )

  const interMeta = inter.INTERMEDIATE_ITEMS.map((item) => ({
    id: item.id,
    stage: item.stage,
    tier: item.tier,
    tierLabel: item.tierLabel,
    domain: item.domain,
    jaDomain: item.jaDomain,
    title: item.title,
    jaTitle: item.jaTitle,
    subtitle: item.subtitle,
    jaSubtitle: item.jaSubtitle,
    readingMinutes: item.readingMinutes,
  }))

  writeStub(
    'reading-intermediate.js',
    `export const INTERMEDIATE_TIERS = ${j(inter.INTERMEDIATE_TIERS)}
export const INTERMEDIATE_ITEMS = ${j(interMeta)}
export const INTERMEDIATE_BY_ID = Object.fromEntries(INTERMEDIATE_ITEMS.map((i) => [i.id, i]))
`,
  )

  const advMeta = adv.ADVANCED_WORKS.map((w) => ({
    id: w.id,
    stage: w.stage,
    shelf: w.shelf,
    author: w.author,
    title: w.title,
    jaTitle: w.jaTitle,
    summary: w.summary,
    jaSummary: w.jaSummary,
    readingMinutes: w.readingMinutes,
  }))

  writeStub(
    'reading-advanced.js',
    `export const ADVANCED_SHELVES = ${j(adv.ADVANCED_SHELVES)}
export const ADVANCED_WORKS = ${j(advMeta)}
export const ADVANCED_BY_ID = Object.fromEntries(ADVANCED_WORKS.map((w) => [w.id, w]))
`,
  )
}

// ---------------------------------------------------------------------------
// 4. Jobs & Interviews - Full Lesson 01 + metadata-only Lessons 02..24
// ---------------------------------------------------------------------------
{
  const jobs = await import('../src/web/jobs/curriculum/index.js')
  const FREE_JOB_ID = jobs.JOBS_LESSONS[0].id
  const lessonsMeta = jobs.JOBS_LESSONS.map((l) =>
    l.id === FREE_JOB_ID
      ? l
      : {
          id: l.id,
          number: l.number,
          stageId: l.stageId,
          kind: l.kind,
          title: l.title,
          jaTitle: l.jaTitle,
          subtitle: l.subtitle,
          jaSubtitle: l.jaSubtitle,
          estimatedMinutes: l.estimatedMinutes,
        },
  )

  writeStub(
    'jobs-curriculum.js',
    `export const JOBS_STAGES = ${j(jobs.JOBS_STAGES)}
export const JOBS_LESSONS = ${j(lessonsMeta)}
export const getJobsStage = (id) => JOBS_STAGES.find((s) => s.id === id) || null
export const getJobsLesson = (id) => JOBS_LESSONS.find((l) => l.id === id) || null
export const getStageLessons = (stageId) => JOBS_LESSONS.filter((l) => l.stageId === stageId)
`,
  )
}

// ---------------------------------------------------------------------------
// 5. Presentations - Full Lesson 01 + metadata-only Lessons 02..20
// ---------------------------------------------------------------------------
{
  const pres = await import('../src/web/presentations/curriculum/index.js')
  const lessonsMeta = pres.PRESENTATION_LESSONS.map((l) =>
    l.id === '01'
      ? l
      : {
          id: l.id,
          slug: l.slug,
          moduleId: l.moduleId,
          kind: l.kind,
          title: l.title,
          jaTitle: l.jaTitle,
          subtitle: l.subtitle,
          jaSubtitle: l.jaSubtitle,
          summary: l.summary,
          jaSummary: l.jaSummary,
          estimatedMinutes: l.estimatedMinutes,
        },
  )

  writeStub(
    'presentations-curriculum.js',
    `export const PRESENTATION_MODULES = ${j(pres.PRESENTATION_MODULES)}
export const PRESENTATION_LESSONS = ${j(lessonsMeta)}
export const getPresentationModule = (id) => PRESENTATION_MODULES.find((m) => m.id === id) || null
export const getPresentationLesson = (id) => PRESENTATION_LESSONS.find((l) => l.id === id || l.slug === id) || null
export const getModuleLessons = (moduleId) => PRESENTATION_LESSONS.filter((l) => l.moduleId === moduleId)
`,
  )
}

// ---------------------------------------------------------------------------
// 6. Academic & Research Writing - Full Lesson 01 + metadata-only Lessons 02..32
// ---------------------------------------------------------------------------
{
  const acad = await import('../src/web/academic/curriculum/index.js')
  const lessonsMeta = acad.ACADEMIC_LESSONS.map((l) =>
    l.id === '01'
      ? l
      : {
          id: l.id,
          partId: l.partId,
          legacyIds: l.legacyIds,
          title: l.title,
          jaTitle: l.jaTitle,
          subtitle: l.subtitle,
          jaSubtitle: l.jaSubtitle,
          estMinutes: l.estMinutes,
        },
  )

  writeStub(
    'academic-curriculum.js',
    `export const ACADEMIC_PARTS = ${j(acad.ACADEMIC_PARTS)}
export const LEGACY_TO_CURRENT_LESSON_ID = ${j(acad.LEGACY_TO_CURRENT_LESSON_ID)}
export const ACADEMIC_LESSONS = ${j(lessonsMeta)}
export const getAcademicPart = (id) => ACADEMIC_PARTS.find((p) => p.id === id) || null
export const resolveLegacyLessonId = (raw) => {
  if (!raw) return null
  const s = String(raw).trim()
  if (LEGACY_TO_CURRENT_LESSON_ID[s]) return LEGACY_TO_CURRENT_LESSON_ID[s]
  const padded = /^\\d+$/.test(s) ? s.padStart(2, '0') : s
  return ACADEMIC_LESSONS.some((l) => l.id === padded) ? padded : null
}
export const getAcademicLesson = (raw) => {
  const id = resolveLegacyLessonId(raw)
  return id ? ACADEMIC_LESSONS.find((l) => l.id === id) || null : null
}
export const getPartLessons = (partId) => ACADEMIC_LESSONS.filter((l) => l.partId === partId)
`,
  )
}

// ---------------------------------------------------------------------------
// 7. Writing Studio - Full Expression Lesson 01 + metadata-only Hubs/Prompts
// ---------------------------------------------------------------------------
{
  const expr = await import('../src/web/writing/expression/expressionData.js')
  const creative = await import('../src/web/writing/creative/creativeData.js')
  const workshops = await import('../src/web/writing/workshops/workshopsData.js')
  const tax = await import('../src/web/writing/prompts/taxonomy.js')

  const exprMeta = expr.EXPRESSION_LESSONS.map((l) =>
    l.id === '01'
      ? l
      : {
          id: l.id,
          arcId: l.arcId,
          title: l.title,
          jaTitle: l.jaTitle,
          subtitle: l.subtitle,
          jaSubtitle: l.jaSubtitle,
          estMinutes: l.estMinutes,
          labKind: l.labKind,
        },
  )

  writeStub(
    'writing-expression.js',
    `export const EXPRESSION_ARCS = ${j(expr.EXPRESSION_ARCS)}
export const EMOTIONAL_GRANULARITY_MATRICES = []
export const EXPRESSION_LESSONS = ${j(exprMeta)}
export const getExpressionArc = (id) => EXPRESSION_ARCS.find((a) => a.id === id) || null
export const getExpressionLesson = (id) => EXPRESSION_LESSONS.find((l) => l.id === String(id || '').padStart(2, '0')) || null
`,
  )

  const creativeMeta = creative.CREATIVE_LESSONS.map((l) => ({
    id: l.id,
    title: l.title,
    jaTitle: l.jaTitle,
  }))
  writeStub(
    'writing-creative.js',
    `export const CREATIVE_MODULES = ${j(creative.CREATIVE_MODULES || [])}
export const CREATIVE_LESSONS = ${j(creativeMeta)}
export const getCreativeLesson = (id) => CREATIVE_LESSONS.find((l) => l.id === String(id || '').padStart(2, '0')) || null
export const getCreativeModule = (id) => CREATIVE_MODULES.find((m) => m.id === id) || null
`,
  )

  const workshopsMeta = workshops.CREATIVE_WORKSHOPS.map((w) => ({
    id: w.id,
    slug: w.slug,
    title: w.title,
    jaTitle: w.jaTitle,
    stages: [],
  }))
  writeStub(
    'writing-workshops.js',
    `export const CREATIVE_WORKSHOPS = ${j(workshopsMeta)}
export const getCreativeWorkshop = (slug) => CREATIVE_WORKSHOPS.find((w) => w.slug === slug || w.id === slug) || null
export const getWorkshopStageDraftId = (slug, step) => \`cw-\${slug}-s\${step}\`
`,
  )

  const promptIndexMeta = tax.WRITING_PROMPT_INDEX.map((p) => ({
    id: p.id,
    category: p.category,
    title: p.title,
    jaTitle: p.jaTitle,
  }))
  writeStub(
    'writing-taxonomy.js',
    `export const WRITING_CATEGORIES = ${j(tax.WRITING_CATEGORIES)}
export const WRITING_STYLES = ${j(tax.WRITING_STYLES || [])}
export const WORKSHEET_ARCHETYPES = []
export const WRITING_PROMPT_INDEX = ${j(promptIndexMeta)}
export const ALL_PROMPT_IDS = WRITING_PROMPT_INDEX.map((p) => p.id)
const PROMPT_BY_ID = Object.fromEntries(WRITING_PROMPT_INDEX.map((p) => [p.id, p]))
export const getPromptMeta = (id) => PROMPT_BY_ID[id] || null
export const getCategoryById = (id) => WRITING_CATEGORIES.find((c) => c.id === id) || null
export const getSubcategoryById = () => null
export const getStyleById = (id) => WRITING_STYLES.find((s) => s.id === id) || null
export const getPromptsByCategory = (cat) => WRITING_PROMPT_INDEX.filter((p) => p.category === cat)
export const getPromptsBySubcategory = () => []
export const getPromptsByBatch = () => []
`,
  )
}

// ---------------------------------------------------------------------------
// 8. Ideas & Expression - Full Lesson 01 + metadata-only Lessons 02..30
// ---------------------------------------------------------------------------
{
  const ideas = await import('../src/web/ideas/curriculum/index.js')
  const lessonsMeta = ideas.IDEAS_LESSONS.map((l) =>
    l.id === '01'
      ? l
      : {
          id: l.id,
          partId: l.partId,
          partNum: l.partNum,
          title: l.title,
          titleJa: l.titleJa,
          summary: l.summary,
          summaryJa: l.summaryJa,
          estimatedMinutes: l.estimatedMinutes,
          tasks: [],
        },
  )

  writeStub(
    'ideas-curriculum.js',
    `export const IDEAS_BASE = ${j(ideas.IDEAS_BASE)}
export const IDEAS_PARTS = ${j(ideas.IDEAS_PARTS)}
export const IDEAS_LESSONS = ${j(lessonsMeta)}
export const ideasLesson = (id) => IDEAS_LESSONS.find((l) => l.id === String(id || '').padStart(2, '0')) || null
export const ideasPartForLesson = (id) => IDEAS_PARTS.find((p) => p.lessonIds?.includes(id)) || null
export const ideasPath = (id, mode = 'study') => \`/application/ideas/\${id}/\${mode}\`
export const ideasSectionPath = (section) => \`/application/ideas/\${section}\`
export const ideasTask = () => null
`,
  )
}

const files = fs.readdirSync(OUT_DIR)
let totalKB = 0
for (const f of files) {
  totalKB += fs.statSync(path.join(OUT_DIR, f)).size / 1024
}
console.log(`[generate-protected-stubs] Generated ${files.length} zero-leak stubs (${totalKB.toFixed(1)} KB total)`)
