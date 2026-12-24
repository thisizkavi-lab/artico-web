// Modular lazy loader & stimulus/solution separation layer for Artico TOEIC.
// Keeps the compact course catalog lightweight for instant Home/SSR render
// while dynamically importing practice collections, diagnostic, and full mock forms.

import type {
  MockCatalogItem,
  MockLauncherPayload,
  PracticeCatalogItem,
  ToeicMockForm,
  ToeicPracticeTask,
  ToeicSectionId,
} from './types/toeic.ts'
import { ALL_TOEIC_PRACTICE_TASKS, getPracticeTaskById } from './practice/index.ts'
import { TOEIC_MOCK_LAUNCHERS as LEGACY_MOCK_LAUNCHERS } from './mocks/index.ts'

const NEW_MOCK_CATALOG: readonly MockCatalogItem[] = [
  {
    id: 'diagnostic-30',
    formId: 'diagnostic-30',
    parentFormId: 'diagnostic-30',
    mode: 'diagnostic',
    tier: 'new',
    badge: '30 Qs · ~20 min',
    jaBadge: '30問 · 約20分',
    title: '30-Question First-Session Diagnostic',
    jaTitle: '30問 初回診断チェック (Part 1-7)',
    summary: 'Dedicated unseen check across all 7 parts (12 Listening + 18 Reading) to find your highest-leverage focus.',
    jaSummary: '全7パートの未見30問（L12問＋R18問）で最優先の弱点パートを特定します。',
  },
  {
    id: 'mock-form-02',
    formId: 'mock-form-02',
    parentFormId: 'mock-form-02',
    mode: 'full',
    tier: 'new',
    badge: 'Unseen Form 02 · 200 Qs',
    jaBadge: '未見 Form 02 · 200問',
    title: 'Full-Length 200-Question Mock Exam (Form 02)',
    jaTitle: '200問フル模擬試験 (Form 02 · 未見新版)',
    summary: 'Complete unseen 200-question paper with real licensed Part 1 photos, narrated Part 3 & 4 questions, and calibrated 45m L + 75m R timing.',
    jaSummary: '実写Part 1写真・設問読み上げ付きリスニング（約45分）＋75分リーディングの完全未見200問模試。',
  },
  {
    id: 'mock-form-02-listening',
    formId: 'mock-form-02',
    parentFormId: 'mock-form-02',
    mode: 'listening',
    tier: 'new',
    badge: 'Form 02 · 100 Qs L',
    jaBadge: 'Form 02 · リスニング100問',
    title: 'Listening Section Mock (Form 02 · Parts 1-4)',
    jaTitle: 'リスニングセクション模試 (Form 02 · 100問)',
    summary: '100 unseen Listening items with narrated questions, 4 accents, 3-speaker sets, and graphics. Marks Form 02 as exposed.',
    jaSummary: 'Form 02 のリスニング100問のみを連続1回再生で受験します（受験後はForm 02が既出扱いになります）。',
  },
  {
    id: 'mock-form-02-reading',
    formId: 'mock-form-02',
    parentFormId: 'mock-form-02',
    mode: 'reading',
    tier: 'new',
    badge: 'Form 02 · 100 Qs R · 75m',
    jaBadge: 'Form 02 · リーディング100問 · 75分',
    title: 'Reading Section Mock (Form 02 · Parts 5-7)',
    jaTitle: 'リーディングセクション模試 (Form 02 · 100問)',
    summary: '100 unseen Reading items in 75 minutes across 30 Part 5, 16 Part 6, and 54 Part 7 (10 single, 2 double, 3 triple).',
    jaSummary: 'Form 02 のリーディング100問を75分制限で受験します（シングル10・ダブル2・トリプル3）。',
  },
  {
    id: 'mock-form-03',
    formId: 'mock-form-03',
    parentFormId: 'mock-form-03',
    mode: 'full',
    tier: 'new',
    badge: 'Unseen Form 03 · 200 Qs',
    jaBadge: '未見 Form 03 · 200問',
    title: 'Full-Length 200-Question Mock Exam (Form 03)',
    jaTitle: '200問フル模擬試験 (Form 03 · 未見新版)',
    summary: 'Second full unseen 200-question paper with real licensed Part 1 photos, narrated Part 3 & 4 questions, and ~45m L + 75m R exam timing.',
    jaSummary: '実写Part 1写真・設問読み上げ付きリスニング（約45分）＋75分リーディングの第2未見200問模試。',
  },
  {
    id: 'mock-form-03-listening',
    formId: 'mock-form-03',
    parentFormId: 'mock-form-03',
    mode: 'listening',
    tier: 'new',
    badge: 'Form 03 · 100 Qs L',
    jaBadge: 'Form 03 · リスニング100問',
    title: 'Listening Section Mock (Form 03 · Parts 1-4)',
    jaTitle: 'リスニングセクション模試 (Form 03 · 100問)',
    summary: '100 unseen Form 03 Listening items with narrated questions, 4 accents, 3-speaker sets, and graphics. Marks Form 03 as exposed.',
    jaSummary: 'Form 03 のリスニング100問のみを連続1回再生で受験します（受験後はForm 03が既出扱いになります）。',
  },
  {
    id: 'mock-form-03-reading',
    formId: 'mock-form-03',
    parentFormId: 'mock-form-03',
    mode: 'reading',
    tier: 'new',
    badge: 'Form 03 · 100 Qs R · 75m',
    jaBadge: 'Form 03 · リーディング100問 · 75分',
    title: 'Reading Section Mock (Form 03 · Parts 5-7)',
    jaTitle: 'リーディングセクション模試 (Form 03 · 100問)',
    summary: '100 unseen Form 03 Reading items in 75 minutes across 30 Part 5, 16 Part 6, and 54 Part 7 (10 single, 2 double, 3 triple).',
    jaSummary: 'Form 03 のリーディング100問を75分制限で受験します（シングル10・ダブル2・トリプル3）。',
  },
  {
    id: 'mock-form-04',
    formId: 'mock-form-04',
    parentFormId: 'mock-form-04',
    mode: 'full',
    tier: 'new',
    badge: 'Unseen Form 04 · 200 Qs',
    jaBadge: '未見 Form 04 · 200問',
    title: 'Full-Length 200-Question Mock Exam (Form 04)',
    jaTitle: '200問フル模擬試験 (Form 04 · 未見新版)',
    summary: 'Third unseen 200-question paper with Artico documentary Part 1 photos, narrated Part 3 & 4 questions, and calibrated ~45m L + 75m R timing.',
    jaSummary: '実写Part 1写真・設問読み上げ付きリスニング（約45分）＋75分リーディングの第3未見200問模試。',
  },
  {
    id: 'mock-form-04-listening',
    formId: 'mock-form-04',
    parentFormId: 'mock-form-04',
    mode: 'listening',
    tier: 'new',
    badge: 'Form 04 · 100 Qs L',
    jaBadge: 'Form 04 · リスニング100問',
    title: 'Listening Section Mock (Form 04 · Parts 1-4)',
    jaTitle: 'リスニングセクション模試 (Form 04 · 100問)',
    summary: '100 unseen Form 04 Listening items with narrated questions, 4 accents, 3-speaker sets, and graphics. Marks Form 04 as exposed.',
    jaSummary: 'Form 04 のリスニング100問のみを連続1回再生で受験します（受験後はForm 04が既出扱いになります）。',
  },
  {
    id: 'mock-form-04-reading',
    formId: 'mock-form-04',
    parentFormId: 'mock-form-04',
    mode: 'reading',
    tier: 'new',
    badge: 'Form 04 · 100 Qs R · 75m',
    jaBadge: 'Form 04 · リーディング100問 · 75分',
    title: 'Reading Section Mock (Form 04 · Parts 5-7)',
    jaTitle: 'リーディングセクション模試 (Form 04 · 100問)',
    summary: '100 unseen Form 04 Reading items in 75 minutes across 30 Part 5, 16 Part 6, and 54 Part 7 (10 single, 2 double, 3 triple).',
    jaSummary: 'Form 04 のリーディング100問を75分制限で受験します（シングル10・ダブル2・トリプル3）。',
  },
  {
    id: 'mock-form-05',
    formId: 'mock-form-05',
    parentFormId: 'mock-form-05',
    mode: 'full',
    tier: 'new',
    badge: 'Unseen Form 05 · 200 Qs',
    jaBadge: '未見 Form 05 · 200問',
    title: 'Full-Length 200-Question Mock Exam (Form 05)',
    jaTitle: '200問フル模擬試験 (Form 05 · 未見新版)',
    summary: 'Fourth unseen 200-question paper with Artico documentary Part 1 photos, narrated Part 3 & 4 questions, and calibrated ~45m L + 75m R timing.',
    jaSummary: '実写Part 1写真・設問読み上げ付きリスニング（約45分）＋75分リーディングの第4未見200問模試。',
  },
  {
    id: 'mock-form-05-listening',
    formId: 'mock-form-05',
    parentFormId: 'mock-form-05',
    mode: 'listening',
    tier: 'new',
    badge: 'Form 05 · 100 Qs L',
    jaBadge: 'Form 05 · リスニング100問',
    title: 'Listening Section Mock (Form 05 · Parts 1-4)',
    jaTitle: 'リスニングセクション模試 (Form 05 · 100問)',
    summary: '100 unseen Form 05 Listening items with narrated questions, 4 accents, 3-speaker sets, and graphics. Marks Form 05 as exposed.',
    jaSummary: 'Form 05 のリスニング100問のみを連続1回再生で受験します（受験後はForm 05が既出扱いになります）。',
  },
  {
    id: 'mock-form-05-reading',
    formId: 'mock-form-05',
    parentFormId: 'mock-form-05',
    mode: 'reading',
    tier: 'new',
    badge: 'Form 05 · 100 Qs R · 75m',
    jaBadge: 'Form 05 · リーディング100問 · 75分',
    title: 'Reading Section Mock (Form 05 · Parts 5-7)',
    jaTitle: 'リーディングセクション模試 (Form 05 · 100問)',
    summary: '100 unseen Form 05 Reading items in 75 minutes across 30 Part 5, 16 Part 6, and 54 Part 7 (10 single, 2 double, 3 triple).',
    jaSummary: 'Form 05 のリーディング100問を75分制限で受験します（シングル10・ダブル2・トリプル3）。',
  },
]

// All 62 Practice sets (Parts 1-7), Diagnostic 30, and Mock Forms 01-05 are active.
const PRACTICE_DRAFT_IDS = new Set<string>()
const MOCK_DRAFT_IDS = new Set<string>()

export const isDraftPractice = (id: string): boolean => PRACTICE_DRAFT_IDS.has(id)
export const isDraftMock = (id: string): boolean => MOCK_DRAFT_IDS.has(id)

function countPracticeTaskItems(t: ToeicPracticeTask): number {
  if (Array.isArray(t.groups) && t.groups.length > 0) {
    return t.groups.reduce((sum, g) => sum + (g.questions?.length || g.blanks?.length || 0), 0)
  }
  if (t.kind === 'part1' || t.kind === 'part2' || t.kind === 'part5') {
    return t.items?.length || 0
  }
  if (t.kind === 'part6') {
    return t.blanks?.length || 0
  }
  return t.questions?.length || 0
}

export function getAllPracticeCatalog(
  section: ToeicSectionId | string | null = null,
  part: number | string | null = null,
): PracticeCatalogItem[] {
  const combined: PracticeCatalogItem[] = (ALL_TOEIC_PRACTICE_TASKS as readonly ToeicPracticeTask[]).map(
    (t): PracticeCatalogItem => ({
      id: t.id,
      section: t.section,
      part: t.part,
      kind: t.kind,
      title: t.title,
      jaTitle: t.jaTitle,
      summary: t.summary,
      jaSummary: t.jaSummary,
      targetSeconds: t.targetSeconds,
      itemCount: countPracticeTaskItems(t),
      tier: t.tier || 'core',
      remedialLessonId: t.remedialLessonId,
    }),
  )
  return combined.filter((t) => {
    if (section && t.section !== section) return false
    if (part !== null && part !== undefined && t.part !== Number(part)) return false
    return true
  })
}

export function getAllMockCatalog(): MockCatalogItem[] {
  const legacy: MockCatalogItem[] = (LEGACY_MOCK_LAUNCHERS as readonly MockLauncherPayload[]).map((l) => ({
    id: l.id,
    formId: l.form.id,
    parentFormId: l.form.id,
    mode: l.mode,
    badge: l.badge,
    jaBadge: l.jaBadge,
    title: l.title,
    jaTitle: l.jaTitle,
    summary: l.summary,
    jaSummary: l.jaSummary,
    tier: 'legacy',
  }))
  return [...NEW_MOCK_CATALOG, ...legacy]
}

export async function loadPracticeTaskPayload(taskId: string): Promise<ToeicPracticeTask | null> {
  if (isDraftPractice(taskId)) return null
  return (getPracticeTaskById(taskId) as ToeicPracticeTask | null) || null
}

export async function loadMockLauncherPayload(launcherId: string): Promise<MockLauncherPayload | null> {
  if (isDraftMock(launcherId)) return null

  const legacyFound = (LEGACY_MOCK_LAUNCHERS as readonly MockLauncherPayload[]).find((l) => l.id === launcherId)
  if (legacyFound) {
    return {
      id: legacyFound.id,
      formId: legacyFound.formId ?? legacyFound.form.id,
      parentFormId: legacyFound.parentFormId ?? legacyFound.form.id,
      mode: legacyFound.mode,
      badge: legacyFound.badge,
      jaBadge: legacyFound.jaBadge,
      title: legacyFound.title,
      jaTitle: legacyFound.jaTitle,
      summary: legacyFound.summary,
      jaSummary: legacyFound.jaSummary,
      form: legacyFound.form,
    }
  }

  const catalogItem = NEW_MOCK_CATALOG.find((item) => item.id === launcherId)
  if (!catalogItem) return null

  let form: ToeicMockForm | null = null
  if (catalogItem.formId === 'diagnostic-30') {
    const mod = await import('./banks/diagnostic30.ts')
    form = mod.FORM as unknown as ToeicMockForm
  } else if (catalogItem.formId === 'mock-form-02') {
    const mod = await import('./banks/mockForm02.ts')
    form = mod.FORM as unknown as ToeicMockForm
  } else if (catalogItem.formId === 'mock-form-03') {
    const mod = await import('./banks/mockForm03.ts')
    form = mod.FORM as unknown as ToeicMockForm
  } else if (catalogItem.formId === 'mock-form-04') {
    const mod = await import('./banks/mockForm04.ts')
    form = mod.FORM as unknown as ToeicMockForm
  } else if (catalogItem.formId === 'mock-form-05') {
    const mod = await import('./banks/mockForm05.ts')
    form = mod.FORM as unknown as ToeicMockForm
  }

  if (!form) return null

  return {
    id: catalogItem.id,
    formId: catalogItem.formId,
    parentFormId: catalogItem.parentFormId,
    mode: catalogItem.mode,
    badge: catalogItem.badge,
    jaBadge: catalogItem.jaBadge,
    title: catalogItem.title,
    jaTitle: catalogItem.jaTitle,
    summary: catalogItem.summary,
    jaSummary: catalogItem.jaSummary,
    form,
  }
}

export function stripSolutionsForAttempt<T extends Record<string, any>>(item: T): T {
  if (!item || typeof item !== 'object') return item
  const cleanOptions = Array.isArray(item.options)
    ? item.options.map((o: any) => ({ key: o.key, text: o.text }))
    : undefined
  const out: Record<string, any> = { ...item }
  delete out.correctKey
  delete out.answer
  delete out.explain
  delete out.jaExplain
  delete out.explainMarks
  delete out.jaExplainMarks
  delete out.why
  delete out.evidence
  delete out.l1Trap
  delete out.jaL1Trap
  delete out.l1TrapMarks
  delete out.jaL1TrapMarks
  delete out.cohesionNote
  delete out.jaCohesionNote
  delete out.cohesionNoteMarks
  delete out.jaCohesionNoteMarks
  if (cleanOptions) out.options = cleanOptions
  return out as T
}
