// Modular lazy loader & stimulus/solution separation layer for Artico TOEIC.
// Keeps the compact course catalog lightweight for instant Home/SSR render
// while dynamically importing practice collections, diagnostic, and full mock forms.

import { ALL_TOEIC_PRACTICE_TASKS, getPracticeTaskById } from './practice/index.js'
import { TOEIC_MOCK_LAUNCHERS as LEGACY_MOCK_LAUNCHERS } from './mocks/index.js'
import { EXPANSION_1_CATALOG } from './banks/expansionPractice1Catalog.js'

const PILOT_PRACTICE_CATALOG = [
  {
    id: 'prac-p1-pilot-01',
    section: 'listening',
    part: 1,
    kind: 'part1',
    tier: 'pilot',
    title: 'Part 1 Set: Real Photographs (Single & Group)',
    jaTitle: 'Part 1 演習: 実写写真（1人動作・グループ描写）',
    summary: 'Two licensed photographs testing action-phase and background details.',
    jaSummary: '実写写真2問。動作中・人物の姿勢・背景の詳細を正確に聞き分けます。',
    targetSeconds: 50,
    itemCount: 2,
    remedialLessonId: 'l1-photo-aspect',
  },
  {
    id: 'prac-p2-pilot-01',
    section: 'listening',
    part: 2,
    kind: 'part2',
    tier: 'pilot',
    title: 'Part 2 Set: Indirect Replies & Sound Traps (5 Qs)',
    jaTitle: 'Part 2 演習: 間接応答と音のひっかけ (5問)',
    summary: 'Five unseen audio-only Question-Response items covering indirect replies, negative polarity, and sound-alike echoes.',
    jaSummary: '間接応答・否定疑問・似た音のひっかけを含む未見5問。',
    targetSeconds: 110,
    itemCount: 5,
    remedialLessonId: 'l2-indirect-responses',
  },
  {
    id: 'prac-p3-pilot-01',
    section: 'listening',
    part: 3,
    kind: 'part34',
    tier: 'pilot',
    title: 'Part 3 Set: 3-Speaker Product Launch Call',
    jaTitle: 'Part 3 演習: 3人会話（新製品ローンチ会議）',
    summary: 'Three speakers (US, UK, AU) resolving a launch adjustment with speaker intention and task attribution.',
    jaSummary: '米・英・豪の3人会話。話者の意図と担当者の振り分けを確認します。',
    targetSeconds: 95,
    itemCount: 3,
    remedialLessonId: 'l3-intention-graphics',
  },
  {
    id: 'prac-p3-pilot-02',
    section: 'listening',
    part: 3,
    kind: 'part34',
    tier: 'pilot',
    title: 'Part 3 Set: Warehouse Dispatch & Schedule Table',
    jaTitle: 'Part 3 演習: 倉庫出荷と表の照合',
    summary: 'Cross-reference spoken shipping constraints with a printed loading-bay table.',
    jaSummary: '音声の条件と印刷された出荷表を組み合わせて解答します。',
    targetSeconds: 95,
    itemCount: 3,
    remedialLessonId: 'l3-intention-graphics',
  },
  {
    id: 'prac-p4-pilot-01',
    section: 'listening',
    part: 4,
    kind: 'part34',
    tier: 'pilot',
    title: 'Part 4 Set: Conference Hall Update & Floorplan',
    jaTitle: 'Part 4 演習: 会場変更アナウンスとフロア図',
    summary: 'Track a mid-talk time change and map spoken directions onto a six-room floorplan.',
    jaSummary: '途中の時刻変更とフロア図の位置照合を1回再生で処理します。',
    targetSeconds: 95,
    itemCount: 3,
    remedialLessonId: 'l4-graphic-intention',
  },
  {
    id: 'prac-p5-pilot-01',
    section: 'reading',
    part: 5,
    kind: 'part5',
    tier: 'pilot',
    title: 'Part 5 Set: Clause Structure, Connectors & Collocations (6 Qs)',
    jaTitle: 'Part 5 演習: 文構造・接続語・ビジネス語彙 (6問)',
    summary: 'Six high-precision incomplete sentences testing adverbs, time clauses, semicolon adverbs, and transitivity.',
    jaSummary: '品詞・時制・接続副詞・他動詞の頻出ポイントを6問で確認します。',
    targetSeconds: 120,
    itemCount: 6,
    remedialLessonId: 'r5-clause-skeleton',
  },
  {
    id: 'prac-p6-pilot-01',
    section: 'reading',
    part: 6,
    kind: 'part6',
    tier: 'pilot',
    title: 'Part 6 Set: Vendor Contract Notice (4 Blanks)',
    jaTitle: 'Part 6 演習: 取引先契約通知（4空所・文挿入あり）',
    summary: 'Complete a four-blank workplace notice including one bidirectional sentence insertion.',
    jaSummary: '文脈のつながりと一文挿入を含むビジネス通知の4空所を解きます。',
    targetSeconds: 120,
    itemCount: 4,
    remedialLessonId: 'r6-bidirectional-insertion',
  },
  {
    id: 'prac-p7-pilot-01',
    section: 'reading',
    part: 7,
    kind: 'part7',
    tier: 'pilot',
    title: 'Part 7 Double Set: AV Rental Schedule & Coordinator E-Mail (5 Qs)',
    jaTitle: 'Part 7 ダブル文書: 機材料金表と担当者メール (5問)',
    summary: 'Link a rental package table with a nonprofit event e-mail to verify discounts and equipment.',
    jaSummary: '料金表とメールを照合し、適用パッケージと割引後の合計額を算出します。',
    targetSeconds: 240,
    itemCount: 5,
    remedialLessonId: 'r7-double-triple-synthesis',
  },
  {
    id: 'prac-p7-pilot-single1',
    section: 'reading',
    part: 7,
    kind: 'part7',
    tier: 'pilot',
    title: 'Part 7 Single Set: Port Gate Rerouting Advisory (2 Qs)',
    jaTitle: 'Part 7 シングル文書: 港湾ゲート迂回通知 (2問)',
    summary: 'Scan a concise freight notice for changed entry gates and document requirements.',
    jaSummary: '短い業務通知から変更されたゲートと必要書類を素早く読み取ります。',
    targetSeconds: 110,
    itemCount: 2,
    remedialLessonId: 'r7-genre-scanning',
  },
  {
    id: 'prac-p7-pilot-single2',
    section: 'reading',
    part: 7,
    kind: 'part7',
    tier: 'pilot',
    title: 'Part 7 Single Set: Bakery Supply Text Chain (2 Qs)',
    jaTitle: 'Part 7 シングル文書: チャット履歴と意図問題 (2問)',
    summary: 'Interpret a timestamped workplace text-message chain and a writer-intention quote.',
    jaSummary: '時刻入りチャットのやり取りから書き手の意図を読み解きます。',
    targetSeconds: 110,
    itemCount: 2,
    remedialLessonId: 'r7-chat-and-insertion',
  },
  {
    id: 'prac-p7-pilot-triple',
    section: 'reading',
    part: 7,
    kind: 'part7',
    tier: 'pilot',
    title: 'Part 7 Triple Set: Trade Fair Brochure, Order & Audit E-Mail (5 Qs)',
    jaTitle: 'Part 7 トリプル文書: 展示会案内・注文書・経理メール (5問)',
    summary: 'Synthesize three linked documents to trace a billing credit, booth rule, and deadline.',
    jaSummary: '3つの文書を横断し、請求調整額・ブース条件・提出期限を照合します。',
    targetSeconds: 280,
    itemCount: 5,
    remedialLessonId: 'r7-double-triple-synthesis',
  },
]

const NEW_MOCK_CATALOG = [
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
]

const EXTRA_PRACTICE_CATALOG = [...PILOT_PRACTICE_CATALOG, ...EXPANSION_1_CATALOG]
const EXTRA_PRACTICE_LOADERS = new Map([
  ...PILOT_PRACTICE_CATALOG.map((meta) => [meta.id, () => import('./banks/pilotPractice.js')]),
  ...EXPANSION_1_CATALOG.map((meta) => [meta.id, () => import('./banks/expansionPractice1.js')]),
])

const EXTRA_MOCK_CATALOG = [...NEW_MOCK_CATALOG]
const EXTRA_MOCK_LOADERS = new Map([
  ['diagnostic-30', () => import('./banks/diagnostic30.js')],
  ['mock-form-02', () => import('./banks/mockForm02.js')],
  ['mock-form-02-listening', () => import('./banks/mockForm02.js')],
  ['mock-form-02-reading', () => import('./banks/mockForm02.js')],
  ['mock-form-03', () => import('./banks/mockForm03.js')],
  ['mock-form-03-listening', () => import('./banks/mockForm03.js')],
  ['mock-form-03-reading', () => import('./banks/mockForm03.js')],
])

export function registerPracticeCollection(entries, loader) {
  for (const meta of entries) {
    if (!EXTRA_PRACTICE_CATALOG.some((x) => x.id === meta.id)) {
      EXTRA_PRACTICE_CATALOG.push(meta)
    }
    EXTRA_PRACTICE_LOADERS.set(meta.id, loader)
  }
}

export function registerMockForm(launchers, loader) {
  for (const meta of launchers) {
    if (!EXTRA_MOCK_CATALOG.some((x) => x.id === meta.id)) {
      EXTRA_MOCK_CATALOG.push(meta)
    }
    EXTRA_MOCK_LOADERS.set(meta.id, loader)
  }
}

export function getAllPracticeCatalog(section = null, part = null) {
  const combined = [
    ...EXTRA_PRACTICE_CATALOG,
    ...ALL_TOEIC_PRACTICE_TASKS.map((t) => ({
      id: t.id,
      section: t.section,
      part: t.part,
      kind: t.kind,
      title: t.title,
      jaTitle: t.jaTitle,
      summary: t.summary,
      jaSummary: t.jaSummary,
      targetSeconds: t.targetSeconds,
      itemCount:
        t.kind === 'part1' || t.kind === 'part2' || t.kind === 'part5'
          ? (t.items?.length || 0)
          : t.kind === 'part6'
            ? (t.blanks?.length || 0)
            : (t.questions?.length || 0),
      tier: 'legacy',
      remedialLessonId: t.remedialLessonId,
    })),
  ]
  return combined.filter((t) => {
    if (section && t.section !== section) return false
    if (part !== null && part !== undefined && t.part !== Number(part)) return false
    return true
  })
}

export function getAllMockCatalog() {
  const legacy = LEGACY_MOCK_LAUNCHERS.map((l) => ({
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
  return [...EXTRA_MOCK_CATALOG, ...legacy]
}

export async function loadPracticeTaskPayload(taskId) {
  const loader = EXTRA_PRACTICE_LOADERS.get(taskId)
  if (loader) {
    const mod = await loader()
    const list = mod.TASKS || mod.default || []
    return list.find((t) => t.id === taskId) || null
  }
  return getPracticeTaskById(taskId) || null
}

export async function loadMockLauncherPayload(launcherId) {
  const loader = EXTRA_MOCK_LOADERS.get(launcherId)
  if (loader) {
    const mod = await loader()
    const form = mod.FORM || mod.default
    const meta = EXTRA_MOCK_CATALOG.find((m) => m.id === launcherId)
    if (!form || !meta) return null
    return { ...meta, form }
  }
  return LEGACY_MOCK_LAUNCHERS.find((l) => l.id === launcherId) || null
}

// Allowlist sanitizer: strips answer keys, rationales, and hidden scripts for
// client-side attempt payloads before grading.
export function stripSolutionsForAttempt(item) {
  if (!item || typeof item !== 'object') return item
  const cleanOptions = Array.isArray(item.options)
    ? item.options.map((o) => ({ key: o.key, text: o.text }))
    : undefined
  const out = { ...item }
  delete out.correctKey
  delete out.answer
  delete out.explain
  delete out.jaExplain
  delete out.why
  delete out.evidence
  delete out.l1Trap
  delete out.jaL1Trap
  delete out.cohesionNote
  delete out.jaCohesionNote
  if (cleanOptions) out.options = cleanOptions
  return out
}
