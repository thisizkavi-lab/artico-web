export const TOEIC_BASE = '/application/tests/toeic'

export const TOEIC_SECTIONS = [
  {
    id: 'overview',
    title: 'Everything about TOEIC',
    jaTitle: 'TOEIC L&R の全体像',
    icon: 'compass',
    tone: 'blue',
    summary: '7-part format, 75-minute Reading pacing, score bands, Public vs. IP Online formats, and Japan test-day rules.',
    jaSummary: '7パート構成、リーディング75分の時間配分、目標スコア目安、公開テストとIPオンラインの違い、当日の注意点。',
  },
  {
    id: 'listening',
    title: 'Listening',
    jaTitle: 'リスニング (Parts 1-4)',
    icon: 'ear',
    tone: 'blue',
    summary: 'Parts 1-4 · 100 questions in ~45 minutes across US, UK, Canadian, and Australian workplace voices.',
    jaSummary: 'Part 1-4 (100問・約45分) · 4か国発音・音声変化・間接応答・図表問題・話者の意図を実戦形式で練習。',
  },
  {
    id: 'reading',
    title: 'Reading',
    jaTitle: 'リーディング (Parts 5-7)',
    icon: 'book',
    tone: 'blue',
    summary: 'Parts 5-7 · 100 questions in 75 minutes covering fast grammar, text completion, and workplace passages.',
    jaSummary: 'Part 5-7 (100問・75分) · 短文穴埋め・文挿入・ビジネスメールやチャットなど複数文書の読解と時間配分。',
  },
  {
    id: 'mocks',
    title: 'Mock Tests',
    jaTitle: '模擬試験 (Mock Tests)',
    icon: 'clock',
    tone: 'blue',
    summary: 'Full 200-question exam and 100-question section mocks with single-play audio and a digital OMR sheet.',
    jaSummary: '日本の公開テスト（1回再生・書き込み禁止・マークシート）に準拠した200問フル模試とセクション別模試。',
  },
]

export const TOEIC_PARTS = [
  {
    number: 1,
    section: 'listening',
    name: 'Photographs',
    jaName: '写真描写問題',
    count: 6,
    range: 'Q1-Q6',
    options: 4,
    audioOnly: true,
    summary: 'Hear four spoken statements about a workplace or everyday photo and choose the one that matches what you see.',
    jaSummary: '写真を見て音声で流れる4つの描写から最も正確な1文を選びます。動作中か状態かの見極めが鍵です。',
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
    summary: 'Hear one spoken question or statement and pick the most natural reply from three audio choices (A-C).',
    jaSummary: '質問や発言を聞き、3つの音声選択肢(A-C)から自然な返答を選びます。間接的な返答と似た音のひっかけに注意します。',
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
    summary: 'Listen to 13 two- or three-speaker workplace conversations (3 questions each), including graphic and intention questions.',
    jaSummary: '2-3名の職場会話13セット(各3問)。設問の先読みペース、話者の意図、図表との照合がポイントになります。',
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
    summary: 'Listen to 10 single-speaker workplace talks (voicemails, announcements, updates, tours) with 3 questions each.',
    jaSummary: '留守電・案内放送・社内連絡など10セット(各3問)。冒頭の状況把握と後半の予定変更、図表の照合を練習します。',
  },
  {
    number: 5,
    section: 'reading',
    name: 'Incomplete Sentences',
    jaName: '短文穴埋め問題',
    count: 30,
    range: 'Q101-Q130',
    options: 4,
    audioOnly: false,
    summary: 'Complete 30 workplace sentences testing word forms, verb grammar, connectors, and business vocabulary at ~20 seconds per item.',
    jaSummary: '30問の短文穴埋め。品詞・動詞の形・接続詞と前置詞の使い分け・ビジネス語彙を1問約20秒のペースで解きます。',
  },
  {
    number: 6,
    section: 'reading',
    name: 'Text Completion',
    jaName: '長文穴埋め問題',
    count: 16,
    range: 'Q131-Q146',
    options: 4,
    audioOnly: false,
    summary: 'Complete 4 short workplace notices or emails (4 blanks each), including one full-sentence insertion per text.',
    jaSummary: '4文書×4空所。各文書に1問含まれる「文挿入問題」では、空所の前後の文との自然なつながりを確認します。',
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
    summary: 'Read 10 single passages (29 Qs), 2 double-passage sets (10 Qs), and 3 triple-passage sets (15 Qs) across emails, chats, notices, and schedules.',
    jaSummary: 'シングル10文書(29問)・ダブル2組(10問)・トリプル3組(15問)。チャット問題・文挿入・複数文書の情報照合を解きます。',
  },
]

export function toeicPath(area = 'home', params = {}) {
  const safeArea = /^(?:home|overview|listening|reading|mocks)$/.test(area) ? area : 'home'
  const query = new URLSearchParams()
  if ((safeArea === 'listening' || safeArea === 'reading') && (params.mode === 'study' || params.mode === 'practice')) {
    query.set('mode', params.mode)
  }
  if (
    params.part !== undefined &&
    params.part !== null &&
    ((safeArea === 'listening' && /^[0-4]$/.test(String(params.part))) ||
      (safeArea === 'reading' && /^(?:0|[5-7])$/.test(String(params.part))))
  ) {
    query.set('part', String(params.part))
  }
  for (const key of ['lesson', 'task', 'form']) {
    if (params[key] && /^[a-z0-9-]{1,64}$/.test(String(params[key]))) {
      query.set(key, String(params[key]))
    }
  }
  return `${TOEIC_BASE}/${safeArea}${query.size ? `?${query}` : ''}`
}

export function toeicHash(area = 'home', params = {}) {
  return `#${toeicPath(area, params)}`
}

export function toeicSectionById(area) {
  return TOEIC_SECTIONS.find((item) => item.id === area) ?? null
}

export function toeicPartByNumber(partNumber) {
  return TOEIC_PARTS.find((item) => item.number === Number(partNumber)) ?? null
}
