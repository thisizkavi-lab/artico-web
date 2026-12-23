import type { ToeicAreaId, ToeicPartMeta, ToeicSectionMeta } from './types/toeic.ts'

export interface ToeicPathParams {
  readonly mode?: string | null
  readonly part?: number | string | null
  readonly lesson?: string | null
  readonly task?: string | null
  readonly form?: string | null
}

export const TOEIC_BASE = '/application/tests/toeic'

export const TOEIC_SECTIONS: readonly ToeicSectionMeta[] = [
  {
    id: 'overview',
    title: 'Test Guide',
    jaTitle: 'テストガイド',
    shortTitle: 'Test Guide',
  },
  {
    id: 'listening',
    title: 'Listening',
    jaTitle: 'リスニング',
    shortTitle: 'Listening',
    summary: 'Parts 1-4 · 100 questions · ~45 min · US, UK, CA & AU accents',
    jaSummary: 'Part 1-4 · 100問 · 約45分 · 米・英・加・豪の4アクセント',
  },
  {
    id: 'reading',
    title: 'Reading',
    jaTitle: 'リーディング',
    shortTitle: 'Reading',
    summary: 'Parts 5-7 · 100 questions · 75 min · Grammar, cohesion & multi-document synthesis',
    jaSummary: 'Part 5-7 · 100問 · 75分 · 文法・文脈・複数文書の照合',
  },
  {
    id: 'mocks',
    title: 'Mock Tests',
    jaTitle: '模擬試験',
    shortTitle: 'Mocks',
    summary: 'Unseen 200-question full tests and section tests with strict single-play audio and 75-minute Reading clock',
    jaSummary: '未見の200問フル模試とセクション別模試（1回再生音声・75分タイマー）',
  },
]

export const TOEIC_PARTS: readonly ToeicPartMeta[] = [
  {
    number: 1,
    section: 'listening',
    name: 'Photographs',
    jaName: '写真描写',
    count: 6,
    range: 'Q1-Q6',
    options: 4,
    audioOnly: true,
    summary: 'View one photograph and choose the single spoken statement that accurately describes what is visible.',
    jaSummary: '1枚の写真を見て、写っている動作や状態を正確に述べる英文を音声のみ4択から選びます。',
  },
  {
    number: 2,
    section: 'listening',
    name: 'Question-Response',
    jaName: '応答問題',
    count: 25,
    range: 'Q7-Q31',
    options: 3,
    audioOnly: true,
    summary: 'Hear one question or statement and three replies (A-C) with nothing printed in the booklet.',
    jaSummary: '問題用紙に英文は一切印刷されません。1つの質問・発言と3つの応答(A-C)を音声のみで聞き取ります。',
  },
  {
    number: 3,
    section: 'listening',
    name: 'Conversations',
    jaName: '会話問題',
    count: 39,
    range: 'Q32-Q70',
    options: 4,
    audioOnly: false,
    summary: '13 workplace conversations with 2 or 3 speakers, 3 questions each, including graphics and speaker intent.',
    jaSummary: '2〜3人の職場会話13セット(各3問)。話者の意図を問う設問や図表照合を含みます。',
  },
  {
    number: 4,
    section: 'listening',
    name: 'Short Talks',
    jaName: '説明文問題',
    count: 30,
    range: 'Q71-Q100',
    options: 4,
    audioOnly: false,
    summary: '10 single-speaker announcements, voicemails, tours, and briefings with 3 questions each.',
    jaSummary: '留守電・案内放送・社内報告など1人の話し手による10セット(各3問)を聞き取ります。',
  },
  {
    number: 5,
    section: 'reading',
    name: 'Incomplete Sentences',
    jaName: '短文穴埋め',
    count: 30,
    range: 'Q101-Q130',
    options: 4,
    audioOnly: false,
    summary: '30 single-sentence blanks testing clause structure, word forms, tense, connectors, and workplace vocabulary.',
    jaSummary: '文構造・品詞・時制・接続詞・ビジネス語彙を問う30問。1問20秒前後で正確に処理します。',
  },
  {
    number: 6,
    section: 'reading',
    name: 'Text Completion',
    jaName: '長文穴埋め',
    count: 16,
    range: 'Q131-Q146',
    options: 4,
    audioOnly: false,
    summary: '4 workplace texts with 4 blanks each, including full-sentence insertion tied to surrounding context.',
    jaSummary: '4つのビジネス文書(各4空所)。前後の文脈と代名詞でつなぐ文挿入問題を含みます。',
  },
  {
    number: 7,
    section: 'reading',
    name: 'Reading Comprehension',
    jaName: '読解問題',
    count: 54,
    range: 'Q147-Q200',
    options: 4,
    audioOnly: false,
    summary: '10 single texts (29 Qs) and 5 linked double/triple sets (25 Qs), including text chains and sentence placement.',
    jaSummary: 'シングル文書10題(29問)と複数文書5セット(25問)。チャット意図や文挿入、複数文書の照合を問います。',
  },
]

export function toeicPartByNumber(partNum: number | string): ToeicPartMeta {
  return TOEIC_PARTS.find((part) => part.number === Number(partNum)) || TOEIC_PARTS[0]
}

export function toeicSectionById(id: string): ToeicSectionMeta {
  if (id === 'home') {
    return {
      id: 'home',
      title: 'TOEIC Listening & Reading',
      jaTitle: 'TOEIC Listening & Reading',
      shortTitle: 'TOEIC L&R',
    }
  }
  return TOEIC_SECTIONS.find((section) => section.id === id) || TOEIC_SECTIONS[0]
}

export function toeicPath(area: ToeicAreaId | string = 'home', params: ToeicPathParams = {}): string {
  const safeArea = area === 'home' || TOEIC_SECTIONS.some((s) => s.id === area) ? area : 'home'
  const query = new URLSearchParams()
  if ((safeArea === 'listening' || safeArea === 'reading') && (params.mode === 'study' || params.mode === 'practice')) {
    query.set('mode', params.mode)
  }
  if (params.part !== undefined && params.part !== null && params.part !== '') {
    const partNum = Number(params.part)
    if (
      (safeArea === 'listening' && Number.isInteger(partNum) && partNum >= 0 && partNum <= 4) ||
      (safeArea === 'reading' && Number.isInteger(partNum) && (partNum === 0 || (partNum >= 5 && partNum <= 7)))
    ) {
      query.set('part', String(partNum))
    }
  }
  for (const key of ['lesson', 'task', 'form'] as const) {
    const val = params[key]
    if (typeof val === 'string' && /^[a-z0-9-]{1,64}$/.test(val)) {
      query.set(key, val)
    }
  }
  return `${TOEIC_BASE}/${safeArea}${query.size ? `?${query}` : ''}`
}

export function toeicHash(area: ToeicAreaId | string = 'home', params: ToeicPathParams = {}): string {
  return `#${toeicPath(area, params)}`
}
