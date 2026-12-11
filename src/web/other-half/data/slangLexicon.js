import courseSource from '../../other-half-source.md?raw'

const EM_DASH_CHAR = String.fromCodePoint(8212)
const BULLET_LINE_RE = new RegExp(
  `^-\\s+\\*\\*(.+?)\\*\\*\\s*(?:[${EM_DASH_CHAR}:-]\\s*)?(.*)$`,
)

function cleanSourceText(text) {
  if (!text) return ''
  return text
    .split(EM_DASH_CHAR)
    .join(' - ')
    .replace(/\s+-\s+-\s+/g, ' - ')
    .replace(/\s*\x2d>\s*/g, ' → ')
    .replace(/\s*<\x2d\s*/g, ' ← ')
    .trim()
}

export const SLANG_CATEGORIES = [
  { id: 'all', label: 'All', ja: 'すべて' },
  { id: 'positive', label: 'Positive', ja: '褒める・最高' },
  { id: 'negative', label: 'Critical', ja: '批判・イマイチ' },
  { id: 'social', label: 'Social & People', ja: '人間関係' },
  { id: 'intensifiers', label: 'Intensifiers', ja: '強調・つなぎ' },
  { id: 'internet', label: 'Texting & Web', ja: 'ネット・略語' },
  { id: 'money', label: 'Money & Life', ja: 'お金・生活' },
  { id: 'emotions', label: 'Emotions', ja: '感情・反応' },
  { id: 'classic', label: 'Classic', ja: '定番・レトロ' },
  { id: 'phrases', label: 'Phrases', ja: '決まり文句' },
  { id: 'regional', label: 'Regional', ja: '地域発' },
]

export const FEATURED_SLANG = [
  {
    term: 'lowkey',
    pos: 'adv. / adj.',
    origin: 'Internet & youth speech, 2010s',
    meaning: 'Quietly, somewhat, or understatedly (often used to soften an honest opinion).',
    ja: 'ひそかに・実はちょっと・控えめに',
    example: "I'm lowkey glad the meeting got canceled.",
    note: 'Opposite: highkey ("very obviously"). Safe and common across ages under 40.',
  },
  {
    term: 'no cap',
    pos: 'phrase',
    origin: 'AAVE ("capping" = exaggerating or lying)',
    meaning: 'For real, honestly, without exaggerating.',
    ja: 'マジで・嘘じゃなく本当に',
    example: 'No cap, that was the best ramen I have had all year.',
    note: '"That\'s cap" means "that is a lie." Widely recognized, mostly casual peer speech.',
  },
  {
    term: 'bet',
    pos: 'interj.',
    origin: 'AAVE / urban American speech → national',
    meaning: 'Okay, deal, sounds good, or "you can count on it."',
    ja: '了解・いいよ・任せて',
    example: 'A: "Meet outside at seven?"  B: "Bet."',
    note: 'Also used playfully as a challenge ("Oh, you think you can beat me? Bet.").',
  },
  {
    term: 'vibe',
    pos: 'n. / v.',
    origin: '1960s counterculture ("vibrations") → everyday standard',
    meaning: 'The emotional mood of a place, person, or moment; as a verb, to click effortlessly.',
    ja: '雰囲気・空気感・波長が合う',
    example: 'This coffee shop has such a calm vibe. I could work here all day.',
    note: 'One of the safest modern informal words in General American English.',
  },
  {
    term: 'mid',
    pos: 'adj.',
    origin: 'Originally mid-grade quality → Gen Z mainstream',
    meaning: 'Mediocre, underwhelming, or not worth the hype.',
    ja: '微妙・普通以下・期待外れ',
    example: 'Everyone hyped up that sequel, but honestly it was kind of mid.',
    note: 'Punchier than "average." Mildly dismissive.',
  },
  {
    term: 'cooked',
    pos: 'adj.',
    origin: 'AAVE ("done / exhausted") → 2024 viral shift',
    meaning: 'Doomed, ruined, or completely burned out.',
    ja: '終わった・詰んだ・ヘトヘト',
    example: 'I forgot we have an exam tomorrow morning. I am cooked.',
    note: 'Contrast with "let him cook" (= let someone keep doing something brilliant).',
  },
  {
    term: 'slay',
    pos: 'v.',
    origin: 'Black LGBTQ+ Harlem ballroom culture (1980s) → mainstream',
    meaning: 'To do something with extraordinary style, skill, or confidence.',
    ja: '圧倒的に決める・最高にこなす',
    example: 'She walked into that defense and completely slayed the Q&A.',
    note: 'Rooted in Harlem ballroom culture; upbeat and playful.',
  },
  {
    term: 'ghost',
    pos: 'v.',
    origin: 'Dating app culture, ~2010s → everyday speech',
    meaning: 'To abruptly cut off all texts and calls with zero explanation.',
    ja: '突然連絡を絶つ・音信不通にする',
    example: 'We went on three great dates, and then he completely ghosted me.',
    note: 'Now also used in job hunting ("The recruiter ghosted me after the final round").',
  },
  {
    term: 'rizz',
    pos: 'n. / v.',
    origin: 'Clipped from "charisma", popularized on Twitch ~2021 (Oxford Word of the Year 2023)',
    meaning: 'Effortless charm, especially romantic or social magnetism.',
    ja: '人を惹きつける魅力・モテ力',
    example: 'He barely said two words and still got her number. Unbelievable rizz.',
    note: 'Playful and youth-coded; recognize it everywhere, use sparingly unless joking.',
  },
  {
    term: 'cringe',
    pos: 'adj. / v.',
    origin: 'Standard verb "to flinch" → internet adjective',
    meaning: 'Painfully awkward, secondhand-embarrassing, or trying too hard.',
    ja: '痛々しい・見ていて恥ずかしい',
    example: 'Reading my old posts from high school is so cringe.',
    note: 'Widespread across Millennials and Gen Z.',
  },
  {
    term: 'the ick',
    pos: 'n.',
    origin: 'UK reality TV (Love Island) → US dating slang',
    meaning: 'A sudden, irrational wave of repulsion toward someone you liked a moment ago.',
    ja: '急に冷めてしまう瞬間（蛙化現象に近い）',
    example: 'He clapped when the plane landed and it instantly gave me the ick.',
    note: 'Usually told humorously among friends.',
  },
  {
    term: 'rage bait',
    pos: 'n.',
    origin: 'Social media algorithms (Oxford Word of the Year 2025)',
    meaning: 'Online posts deliberately engineered to make viewers angry so they comment and share.',
    ja: '怒りを煽って反応を稼ぐ投稿（炎上狙い）',
    example: "Don't reply to that clip, it's obvious rage bait.",
    note: 'Essential recognition term for navigating modern English social feeds.',
  },
]

const CHAPTER_2_HEADING_MAP = [
  ['## 1. Positive Evaluation', 'positive'],
  ['## 2. Negative or Critical Evaluation', 'negative'],
  ['## 3. Social Interaction', 'social'],
  ['## 4. Intensifiers', 'intensifiers'],
  ['## 5. Internet', 'internet'],
  ['## 6. Money', 'money'],
  ['## 7. Emotions', 'emotions'],
  ['## 8. Classic', 'classic'],
  ['## 9. Phrases', 'phrases'],
  ['## 10. Regional', 'regional'],
]

const EXTRA_MODERN_SLANG = [
  { term: 'Brain rot', category: 'internet', meaning: 'Mental fog from endless scrolling through trivial online clips (Oxford Word of the Year 2024).', notes: 'Self-deprecating internet humor' },
  { term: 'Rage bait', category: 'internet', meaning: 'Content engineered to provoke anger for clicks and engagement (Oxford Word of the Year 2025).', notes: 'Social media literacy' },
  { term: 'Slop', category: 'internet', meaning: 'Mass-produced, low-quality AI text, images, or video flooding feeds (Merriam-Webster Word of the Year 2025).', notes: 'Tech & media critique' },
  { term: 'Delulu', category: 'emotions', meaning: 'Playfully delusional or unrealistically optimistic ("delulu is the solulu").', notes: 'K-pop fandom → TikTok' },
  { term: 'Touch grass', category: 'phrases', meaning: 'Go outside and reconnect with the real world (said when someone is overly online).', notes: 'Teasing internet expression' },
  { term: 'Locked in', category: 'emotions', meaning: 'Deeply focused, dialed in, and committed to a task or game.', notes: 'Sports & gaming → everyday' },
  { term: 'Glazing', category: 'negative', meaning: 'Over-praising or flattering someone to an embarrassing degree.', notes: 'Streaming & Gen Z slang' },
]

function parseMarkdownSlangSection(startMarker, endMarker, headingMap) {
  const startIdx = courseSource.indexOf(startMarker)
  if (startIdx < 0) return []
  const endIdx = endMarker ? courseSource.indexOf(endMarker, startIdx + startMarker.length) : -1
  const chunk = courseSource.slice(startIdx, endIdx < 0 ? courseSource.length : endIdx)
  const lines = chunk.split('\n')

  let currentCat = headingMap[0][1]
  const entries = []

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue

    const matchedHeading = headingMap.find(([prefix]) => line.startsWith(prefix))
    if (matchedHeading) {
      currentCat = matchedHeading[1]
      continue
    }

    if (line.startsWith('|')) {
      const cells = line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => cleanSourceText(c))
      if (cells.length < 2) continue
      if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue
      if (/^(?:Term|Abbreviation|Period)$/i.test(cells[0])) continue
      entries.push({
        term: cells[0],
        category: currentCat,
        meaning: cells[1] || '',
        uses: cells.length >= 4 ? cells[2] : '',
        notes: cells.length >= 4 ? cells[3] : (cells[2] || ''),
      })
      continue
    }

    const bullet = line.match(BULLET_LINE_RE)
    if (bullet && !/Usage Guidance/i.test(currentCat)) {
      entries.push({
        term: cleanSourceText(bullet[1]),
        category: currentCat,
        meaning: cleanSourceText(bullet[2]),
        uses: '',
        notes: '',
      })
    }
  }

  return entries
}

export const EVERYDAY_SLANG = (() => {
  const parsed = parseMarkdownSlangSection(
    '# 2. Exhaustive Slang List',
    '## Usage Guidance for Learners',
    CHAPTER_2_HEADING_MAP,
  )
  const seen = new Set(parsed.map((e) => e.term.toLowerCase()))
  const merged = [...parsed]
  for (const item of EXTRA_MODERN_SLANG) {
    if (!seen.has(item.term.toLowerCase())) {
      merged.push({ ...item, uses: '' })
    }
  }
  return merged
})()

export const ADULT_CATEGORIES = [
  { id: 'all', label: 'All', ja: 'すべて' },
  { id: 'core', label: 'Core Vulgar', ja: '基本の強い語' },
  { id: 'body', label: 'Body', ja: '身体の俗語' },
  { id: 'acts', label: 'Sexual Acts', ja: '性行為の俗語' },
  { id: 'dating', label: 'Dating & Hookup', ja: '恋愛・フックアップ' },
  { id: 'media', label: 'Internet & Media', ja: 'ネット・メディア' },
  { id: 'insults', label: 'Loaded Insults', ja: '性的な罵倒語' },
  { id: 'phrases', label: 'Common Phrases', ja: '関連フレーズ' },
]

const CHAPTER_3_HEADING_MAP = [
  ['## 1. Core Vulgar', 'core'],
  ['## 2. Body Parts', 'body'],
  ['## 3. Sexual Acts', 'acts'],
  ['## 4. Hookup', 'dating'],
  ['## 5. Porn', 'media'],
  ['## 6. Insults', 'insults'],
  ['## 7. Additional', 'phrases'],
]

function inferAdultWeight(entry) {
  const t = entry.term.toLowerCase()
  if (/(cunt|slut|whore|incel|cuck|motherfucker|thot)/.test(t) || entry.category === 'insults') {
    return { level: 'severe', label: 'High-risk / loaded' }
  }
  if (entry.category === 'acts' || entry.category === 'media' || /(cock|pussy|cum|anal|blowjob|dick)/.test(t)) {
    return { level: 'strong', label: 'Explicit adult' }
  }
  if (/(fuck|shit|bitch|asshole)/.test(t)) {
    return { level: 'medium', label: 'Strong casual / crude' }
  }
  return { level: 'mild', label: 'Casual adult' }
}

export const ADULT_SLANG = parseMarkdownSlangSection(
  '# 3. 18+ / Explicit Slang List',
  '## Usage Guidance for Learners',
  CHAPTER_3_HEADING_MAP,
).map((entry) => ({
  ...entry,
  weight: inferAdultWeight(entry),
}))

export const FUCK_ANATOMY = [
  {
    role: 'Intensifier',
    jaRole: '強調（とても）',
    line: 'That concert was fucking incredible.',
    meaning: 'Pure enthusiasm. Zero anger or sexual meaning.',
  },
  {
    role: 'Pain / Shock',
    jaRole: '痛み・驚き',
    line: 'Oh fuck, I locked my keys inside the car.',
    meaning: 'Instant emotional release directed at the situation, not a person.',
  },
  {
    role: 'Confusion',
    jaRole: '困惑・驚き',
    line: 'What the fuck is going on with the train today?',
    meaning: 'Strong disbelief or frustration ("What on earth?").',
  },
  {
    role: 'Trouble / Ruin',
    jaRole: 'ピンチ・絶望',
    line: 'If the server crashes before launch, we are screwed / fucked.',
    meaning: 'In serious trouble.',
  },
  {
    role: 'Dismissal',
    jaRole: '無関心・拒絶',
    line: "Honestly, I don't give a fuck what they think.",
    meaning: 'Complete indifference (stronger than "I don\'t care").',
  },
  {
    role: 'Directed Attack',
    jaRole: '人への攻撃（最危険）',
    line: 'Fuck you.',
    meaning: 'Hostile personal attack. Completely different social risk from the five uses above.',
  },
]
