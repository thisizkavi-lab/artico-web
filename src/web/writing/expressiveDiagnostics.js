// Deterministic, transparent client-side expressive craft observations for Artico's Writing studio.
//
// HONESTY & VOICE-PRESERVATION GUARANTEE:
// This module runs 100% locally in JavaScript with zero server calls, zero automated grades,
// zero fake "creativity scores", and zero AI rewriting. Surface observations exist solely to
// act as a calm mirror supporting the writer's own ear, judgment, and unmistakable voice.

export const EXPRESSIVE_DIAGNOSTIC_NOTE =
  'Highlights sentence rhythm, stock phrases, stiff wording, word echoes, and sensory detail as you read your draft aloud.'

export const EXPRESSIVE_DIAGNOSTIC_NOTE_JA =
  '文のリズム、定型表現、硬い語彙、語の反復、五感の描写を可視化し、声に出して読み返す手がかりを示します。'

export const VOICE_REFLECTION_DIMENSIONS = [
  {
    id: 'grammatical-accuracy',
    title: 'Grammatical Accuracy',
    jaTitle: '文法の正確さ',
    question:
      'Read your draft aloud slowly. Did you spot any unintended tense shift, subject-verb mismatch, missing article (a/the), or tangled clause?',
    jaQuestion:
      '声に出してゆっくり読み返したとき、意図しない時制のずれ、主語と動詞の不一致、冠詞の抜け、絡まった節に気づきましたか？',
  },
  {
    id: 'naturalness',
    title: 'Naturalness',
    jaTitle: '自然な英語らしさ',
    question:
      'Do your verb-noun pairings, prepositions, and idioms sound like English someone would naturally say or publish, rather than literal word-for-word translation?',
    jaQuestion:
      '動詞と名詞の組み合わせや前置詞、イディオムは、直訳ではなく自然な英語の語感として響いていますか？',
  },
  {
    id: 'clarity-coherence',
    title: 'Clarity & Coherence',
    jaTitle: '明快さとつながり',
    question:
      'Does each paragraph hold one clear center of gravity, and can a reader follow every pronoun (it, this, they) and shift in thought without pausing to re-read?',
    jaQuestion:
      '各段落に明確な中心があり、代名詞（it / this / they）や話題の移り変わりを読み返さずにたどれますか？',
  },
  {
    id: 'vocabulary-precision',
    title: 'Vocabulary Precision',
    jaTitle: '語彙の的確さ',
    question:
      'Where you reached for a broad word (nice, thing, very, interesting), would one exact verb, concrete noun, or subtler emotional shade say what you actually meant?',
    jaQuestion:
      '漠然とした語（nice / thing / very など）を使った箇所で、より的確な動詞・具体名詞・細やかな感情語に置き換えられる部分はありますか？',
  },
  {
    id: 'depth-of-development',
    title: 'Depth of Development',
    jaTitle: '内容の深まり',
    question:
      'Did you move past your first predictable thought into a concrete example, lived scene, honest complication, or quiet turn in perspective?',
    jaQuestion:
      '最初に浮かんだ一般的な結論にとどまらず、具体的な場面や実例、率直な葛藤、視点の変化まで踏み込めていますか？',
  },
  {
    id: 'personal-voice',
    title: 'Personal Voice',
    jaTitle: 'あなた自身の声',
    question:
      'If your name were removed, would this still sound recognizably like your temperament, humor, pacing, and candor rather than a generic template?',
    jaQuestion:
      '名前を伏せても、型にはまった模範解答ではなく、あなた特有の視点・温度感・リズム・率直さが伝わりますか？',
  },
]

const CLICHE_RULES = [
  {
    phrase: 'at the end of the day',
    regex: /\bat the end of the day\b/gi,
    note: 'Very common wrap-up phrase; consider stating the plain conclusion directly.',
  },
  {
    phrase: 'since the dawn of time',
    regex: /\bsince the dawn of time\b/gi,
    note: 'Sweeping opener that rarely adds concrete grounding; try a real era or moment.',
  },
  {
    phrase: "in today's fast-paced world",
    regex: /\bin today['’]s fast-paced world\b/gi,
    note: 'Heavily overused essay opener; anchor in one concrete daily detail instead.',
  },
  {
    phrase: 'needless to say',
    regex: /\bneedless to say\b/gi,
    note: 'If it is truly needless to say, cut the phrase or simply say the point directly.',
  },
  {
    phrase: 'each and every',
    regex: /\beach and every\b/gi,
    note: 'Doubled quantifier; "each" or "every" alone usually carries cleaner weight.',
  },
  {
    phrase: 'think outside the box',
    regex: /\bthink(?:s|ing)? outside the box\b/gi,
    note: 'Worn corporate idiom; name the concrete unconventional move instead.',
  },
  {
    phrase: 'first and foremost',
    regex: /\bfirst and foremost\b/gi,
    note: 'Stock signpost; opening with the substance itself is often stronger.',
  },
  {
    phrase: 'all things considered',
    regex: /\ball things considered\b/gi,
    note: 'Soft filler bridge; check whether the weighing of factors is already clear.',
  },
  {
    phrase: 'last but not least',
    regex: /\blast but not least\b/gi,
    note: 'Predictable transition; let your final point land on its own weight.',
  },
  {
    phrase: 'in conclusion',
    regex: /\bin conclusion\b/gi,
    note: 'Exam-style closer; in expressive prose, a concrete image or direct turn closes more memorably.',
  },
  {
    phrase: 'since time immemorial',
    regex: /\bsince time immemorial\b/gi,
    note: 'Grandiose stock phrase; naming an actual timeframe feels more truthful.',
  },
  {
    phrase: 'a double-edged sword',
    regex: /\b(?:a\s+)?double-edged sword\b/gi,
    note: 'Familiar metaphor; naming the exact benefit and exact cost is sharper.',
  },
  {
    phrase: 'plays a vital role',
    regex: /\bplay(?:s|ed|ing)? a vital role\b/gi,
    note: 'Vague praise phrase; a direct action verb shows what it actually does.',
  },
  {
    phrase: 'in this day and age',
    regex: /\bin this day and age\b/gi,
    note: 'Wordy time filler; "today" or "now" (or cutting it entirely) reads cleaner.',
  },
  {
    phrase: 'easier said than done',
    regex: /\beasier said than done\b/gi,
    note: 'Familiar idiom; showing one concrete obstacle brings the difficulty alive.',
  },
  {
    phrase: 'in a nutshell',
    regex: /\bin a nutshell\b/gi,
    note: 'Stock summary tag; simply give the crisp summary.',
  },
  {
    phrase: 'beyond a shadow of a doubt',
    regex: /\bbeyond a shadow of a doubt\b/gi,
    note: 'Melodramatic intensifier; concrete evidence persuades more quietly.',
  },
  {
    phrase: 'rollercoaster of emotions',
    regex: /\broller\s?-?coaster of emotions\b/gi,
    note: 'Blurs specific feelings; naming two exact contrasting emotions hits deeper.',
  },
  {
    phrase: 'walk down memory lane',
    regex: /\bwalk down memory lane\b/gi,
    note: 'Worn nostalgia phrase; step directly into one remembered sensory detail.',
  },
  {
    phrase: 'words cannot describe',
    regex: /\bwords cannot describe\b/gi,
    note: 'Resigns from description; one small imperfect detail says far more.',
  },
  {
    phrase: 'live life to the fullest',
    regex: /\blive life to the fullest\b/gi,
    note: 'Broad slogan; what does an unhurried, vivid day actually look like to you?',
  },
  {
    phrase: 'when all is said and done',
    regex: /\bwhen all is said and done\b/gi,
    note: 'Long wrap-up cushion; trimming it lets the real takeaway breathe.',
  },
]

const INFLATION_RULES = [
  { word: 'delve', regex: /\bdelve\b/gi, suggestion: 'explore / look closely at / dig into' },
  { word: 'delves', regex: /\bdelves\b/gi, suggestion: 'explores / looks closely at' },
  { word: 'delving', regex: /\bdelving\b/gi, suggestion: 'exploring / digging into' },
  { word: 'tapestry', regex: /\btapestry\b/gi, suggestion: 'mix / pattern / blend (unless literal fabric)' },
  { word: 'myriad', regex: /\bmyriad\b/gi, suggestion: 'many / countless / a wide range of' },
  { word: 'aforementioned', regex: /\baforementioned\b/gi, suggestion: 'that / this / the earlier' },
  { word: 'utilize', regex: /\butilize(?:s|d|ing)?\b/gi, suggestion: 'use / rely on' },
  { word: 'commence', regex: /\bcommence(?:s|d|ing)?\b/gi, suggestion: 'begin / start' },
  { word: 'endeavor', regex: /\bendeavor(?:s|ed|ing)?\b/gi, suggestion: 'try / effort / project' },
  { word: 'pivotal', regex: /\bpivotal\b/gi, suggestion: 'turning / decisive / key' },
  { word: 'realm', regex: /\brealm\b/gi, suggestion: 'world / area / field' },
  { word: 'testament', regex: /\btestament\b/gi, suggestion: 'proof / sign / reminder' },
  { word: 'underscores', regex: /\bunderscores?\b/gi, suggestion: 'shows / highlights / reveals' },
  { word: 'multifaceted', regex: /\bmultifaceted\b/gi, suggestion: 'layered / complex / varied' },
  { word: 'noteworthy', regex: /\bnoteworthy\b/gi, suggestion: 'striking / worth noticing / unusual' },
  { word: 'groundbreaking', regex: /\bgroundbreaking\b/gi, suggestion: 'new / original / bold' },
  { word: 'intricate', regex: /\bintricate\b/gi, suggestion: 'detailed / tangled / delicate' },
  { word: 'meticulously', regex: /\bmeticulously\b/gi, suggestion: 'carefully / patiently / closely' },
  { word: 'elucidate', regex: /\belucidate(?:s|d|ing)?\b/gi, suggestion: 'clarify / explain' },
  { word: 'whilst', regex: /\bwhilst\b/gi, suggestion: 'while (General American standard)' },
]

const FILLER_RULES = [
  { phrase: 'a lot of', regex: /\ba lot of\b/gi },
  { phrase: 'kind of', regex: /\bkind of\b/gi },
  { phrase: 'sort of', regex: /\bsort of\b/gi },
  { phrase: 'very', regex: /\bvery\b/gi },
  { phrase: 'really', regex: /\breally\b/gi },
  { phrase: 'totally', regex: /\btotally\b/gi },
  { phrase: 'literally', regex: /\bliterally\b/gi },
  { phrase: 'basically', regex: /\bbasically\b/gi },
  { phrase: 'actually', regex: /\bactually\b/gi },
  { phrase: 'stuff', regex: /\bstuff\b/gi },
  { phrase: 'things', regex: /\bthings\b/gi },
]

const STOPWORDS = new Set([
  'about', 'above', 'across', 'after', 'again', 'against', 'almost', 'alone', 'along', 'already',
  'also', 'although', 'always', 'among', 'another', 'anyone', 'anything', 'around', 'because',
  'become', 'becomes', 'became', 'been', 'before', 'behind', 'being', 'below', 'between', 'both',
  'cannot', 'could', 'didnt', 'does', 'doesnt', 'doing', 'done', 'dont', 'down', 'during', 'each',
  'either', 'else', 'enough', 'even', 'ever', 'every', 'everyone', 'everything', 'feel', 'feeling',
  'felt', 'first', 'found', 'from', 'gave', 'getting', 'give', 'gives', 'going', 'gone', 'good',
  'great', 'hadnt', 'hasnt', 'have', 'havent', 'having', 'here', 'hers', 'herself', 'himself',
  'however', 'into', 'isnt', 'itself', 'just', 'keep', 'kept', 'knew', 'know', 'knowing', 'known',
  'last', 'later', 'least', 'less', 'like', 'likely', 'little', 'long', 'look', 'looked', 'looking',
  'made', 'make', 'makes', 'making', 'many', 'maybe', 'might', 'mine', 'more', 'most', 'much',
  'must', 'myself', 'near', 'need', 'needed', 'never', 'next', 'none', 'nothing', 'often', 'once',
  'only', 'onto', 'other', 'others', 'ours', 'ourselves', 'over', 'part', 'people', 'perhaps',
  'person', 'place', 'quite', 'rather', 'right', 'said', 'same', 'says', 'seem', 'seemed', 'seems',
  'seen', 'several', 'shall', 'should', 'since', 'some', 'someone', 'something', 'sometimes', 'soon',
  'still', 'such', 'sure', 'take', 'taken', 'taking', 'tell', 'telling', 'than', 'that', 'their',
  'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they', 'thing', 'things', 'think',
  'thinking', 'this', 'those', 'though', 'thought', 'through', 'time', 'times', 'today', 'together',
  'told', 'took', 'toward', 'towards', 'truly', 'under', 'until', 'upon', 'used', 'using', 'very',
  'want', 'wanted', 'wasnt', 'well', 'went', 'were', 'werent', 'what', 'whatever', 'when', 'where',
  'whether', 'which', 'while', 'whoever', 'whole', 'whom', 'whose', 'will', 'with', 'within',
  'without', 'wont', 'work', 'would', 'wouldnt', 'year', 'years', 'your', 'yours', 'yourself',
  // Also exclude filler tokens already audited by fillerHits
  'really', 'totally', 'literally', 'basically', 'actually', 'stuff', 'kind', 'sort',
])

const SENSORY_BANKS = {
  sight: new Set([
    'amber', 'ash', 'bright', 'blue', 'blurred', 'brass', 'candle', 'chalk', 'chipped', 'clear',
    'cloud', 'clouds', 'color', 'colors', 'copper', 'cracked', 'crimson', 'crooked', 'dark',
    'darkness', 'dawn', 'dim', 'dusk', 'dust', 'faded', 'flicker', 'flickered', 'fog', 'glare',
    'glass', 'gleam', 'glimmer', 'glint', 'glow', 'glowed', 'golden', 'gray', 'green', 'haze',
    'indigo', 'ink', 'lantern', 'light', 'lit', 'mirror', 'mist', 'moon', 'neon', 'pale', 'pane',
    'panes', 'rain', 'red', 'reflection', 'rust', 'rusted', 'shadow', 'shadows', 'shine', 'shining',
    'silhouette', 'silver', 'sky', 'smoke', 'smudge', 'snow', 'spark', 'stain', 'stained', 'steam',
    'sun', 'sunlight', 'white', 'window', 'yellow',
  ]),
  sound: new Set([
    'bang', 'bark', 'bell', 'bells', 'boom', 'buzz', 'buzzing', 'chatter', 'chime', 'chirp',
    'clack', 'clang', 'clap', 'clatter', 'click', 'clicked', 'cough', 'crack', 'crackle', 'creak',
    'creaked', 'crunch', 'cry', 'crying', 'din', 'drum', 'drummed', 'echo', 'echoed', 'gasp',
    'groan', 'grunt', 'hiss', 'honk', 'hum', 'hummed', 'humming', 'hush', 'knock', 'knocked',
    'laugh', 'laughter', 'loud', 'louder', 'melody', 'murmur', 'murmured', 'music', 'mutter',
    'muttered', 'noise', 'patter', 'pattered', 'quiet', 'rattle', 'rattled', 'ring', 'ringing',
    'roar', 'roared', 'rustle', 'scrape', 'screech', 'shriek', 'sigh', 'sighed', 'silence',
    'silent', 'sing', 'singing', 'slam', 'slammed', 'snap', 'song', 'static', 'tap', 'tapped',
    'thud', 'thump', 'tick', 'ticking', 'tone', 'tune', 'twittering', 'voice', 'voices', 'volume',
    'whisper', 'whispered', 'whistle',
  ]),
  touch: new Set([
    'blister', 'breeze', 'brittle', 'burn', 'burned', 'burning', 'chill', 'chilled', 'chilly',
    'clammy', 'coarse', 'cold', 'cool', 'cotton', 'crisp', 'damp', 'dry', 'fabric', 'feather',
    'feathers', 'firm', 'flannel', 'freezing', 'frost', 'fuzzy', 'grain', 'greasy', 'grit',
    'gritty', 'hard', 'heat', 'heavy', 'hot', 'humid', 'ice', 'iced', 'icy', 'itchy', 'leather',
    'linen', 'lukewarm', 'marble', 'metallic', 'moist', 'oily', 'paper', 'plush', 'prickly',
    'rough', 'rubbery', 'sandy', 'scratchy', 'sharp', 'silky', 'slick', 'slippery', 'smooth',
    'soaked', 'soft', 'soggy', 'solid', 'spongy', 'steel', 'sticky', 'stiff', 'stone', 'sweat',
    'tender', 'thick', 'thin', 'tight', 'velvet', 'warm', 'warmth', 'wet', 'wind', 'wood', 'wool',
  ]),
  smellTaste: new Set([
    'acrid', 'aroma', 'baked', 'basil', 'bitter', 'bland', 'bleach', 'bread', 'brine', 'broth',
    'burnt', 'butter', 'buttery', 'caramel', 'cedar', 'cinnamon', 'citrus', 'clove', 'coffee',
    'crispy', 'earthy', 'espresso', 'flavor', 'floral', 'fragrance', 'fragrant', 'fresh', 'fried',
    'fruit', 'frying', 'garlic', 'ginger', 'honey', 'incense', 'lemon', 'lilac', 'metallic',
    'mildew', 'mint', 'musty', 'nutty', 'odor', 'odour', 'oil', 'onion', 'orange', 'peach',
    'pepper', 'peppery', 'perfume', 'pine', 'pungent', 'rich', 'ripe', 'roast', 'roasted', 'rose',
    'roses', 'salt', 'salty', 'savory', 'scent', 'scented', 'sesame', 'smell', 'smelled', 'smoky',
    'soap', 'soapy', 'soup', 'sour', 'spice', 'spicy', 'stale', 'stew', 'sugar', 'sweet', 'tangy',
    'tart', 'taste', 'tasted', 'tea', 'toast', 'vanilla', 'vinegar', 'yeast',
  ]),
  bodyAction: new Set([
    'ache', 'ached', 'ankles', 'arm', 'arms', 'back', 'blink', 'blinked', 'breath', 'breathe',
    'breathed', 'breathing', 'cheek', 'cheeks', 'chest', 'chin', 'clench', 'clenched', 'clenching',
    'clutch', 'clutched', 'clutching', 'collar', 'dizzy', 'elbow', 'eyelids', 'eyes', 'face',
    'feet', 'finger', 'fingers', 'fist', 'fists', 'flinch', 'flinched', 'flush', 'flushed', 'foot',
    'forehead', 'frown', 'frowned', 'gaze', 'gazed', 'gazing', 'glance', 'glanced', 'grasp',
    'grasped', 'grin', 'grinned', 'grip', 'gripped', 'hand', 'hands', 'head', 'heart', 'heartbeat',
    'heel', 'inhale', 'inhaled', 'jaw', 'knee', 'knees', 'kneel', 'knot', 'lean', 'leaned',
    'leaning', 'lip', 'lips', 'lungs', 'neck', 'nod', 'nodded', 'palm', 'palms', 'pace', 'paced',
    'pause', 'paused', 'peer', 'peered', 'plunge', 'plunged', 'posture', 'pulse', 'reach',
    'reached', 'ribs', 'shiver', 'shivered', 'shoulder', 'shoulders', 'shrug', 'shrugged',
    'sit', 'sitting', 'skin', 'smile', 'smiled', 'spine', 'squint', 'squinted', 'stagger',
    'stand', 'standing', 'stare', 'stared', 'step', 'stepped', 'stomach', 'stood', 'stroll',
    'strolling', 'swallow', 'swallowed', 'sweating', 'tense', 'throat', 'thumb', 'tighten',
    'tremble', 'trembled', 'turned', 'unzip', 'walk', 'walked', 'walking', 'wrist',
  ]),
}

const ABBREVIATION_PLACEHOLDER_REGEX =
  /\b(Mr|Mrs|Ms|Dr|Prof|St|Sr|Jr|U\.S|U\.K|a\.m|p\.m|e\.g|i\.e|vs|etc|No|Apt|Fig|Inc|Ltd)\./gi

function countProseWords(str) {
  const trimmed = String(str ?? '').trim()
  if (!trimmed) return 0
  const matches = trimmed.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)
  return matches ? matches.length : 0
}

function splitExpressiveSentences(rawText) {
  const normalized = rawText.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const protectedText = normalized
    .replace(ABBREVIATION_PLACEHOLDER_REGEX, (m) => m.replace(/\./g, '__DOT__'))
    .replace(/\.{3}/g, '__ELLIPSIS__')
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2')

  return protectedText
    .split(/(?<=[.!?]["”’')\]]?)\s+|\n{2,}/)
    .map((part) => part.replace(/__DOT__/g, '.').replace(/__ELLIPSIS__/g, '...').trim())
    .filter((part) => countProseWords(part) > 0)
}

function lightStem(rawWord) {
  const w = rawWord.toLowerCase().replace(/^['’-]+|['’-]+$/g, '')
  if (w.length < 4) return w
  if (w.endsWith('ies') && w.length > 5) return `${w.slice(0, -3)}y`
  if (w.endsWith('ied') && w.length > 5) return `${w.slice(0, -3)}y`
  if (w.endsWith('ing') && w.length > 6) {
    const base = w.slice(0, -3)
    if (base.length >= 4 && base[base.length - 1] === base[base.length - 2]) {
      return base.slice(0, -1)
    }
    return base
  }
  if (w.endsWith('ed') && w.length > 5) {
    const base = w.slice(0, -2)
    if (base.length >= 4 && base[base.length - 1] === base[base.length - 2]) {
      return base.slice(0, -1)
    }
    return base
  }
  if (w.endsWith('es') && w.length > 5 && /(?:sh|ch|x|z|s)es$/.test(w)) {
    return w.slice(0, -2)
  }
  if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is') && w.length > 4) {
    return w.slice(0, -1)
  }
  return w
}

function bandForLength(len) {
  if (len <= 8) return 'short (1-8 words)'
  if (len <= 14) return 'compact (9-14 words)'
  if (len <= 20) return 'medium (15-20 words)'
  if (len <= 28) return 'long (21-28 words)'
  return 'extended (29+ words)'
}

function detectMonotonyRuns(sentenceLengths) {
  if (sentenceLengths.length < 4) return []
  const rawWindows = []
  for (let i = 0; i <= sentenceLengths.length - 4; i += 1) {
    const slice = sentenceLengths.slice(i, i + 4)
    const minW = Math.min(...slice)
    const maxW = Math.max(...slice)
    const sameBand = slice.every((len) => bandForLength(len) === bandForLength(slice[0]))
    if (maxW - minW <= 3 || (sameBand && maxW - minW <= 5)) {
      rawWindows.push({ start: i, end: i + 3 })
    }
  }
  if (rawWindows.length === 0) return []

  const merged = [rawWindows[0]]
  for (let i = 1; i < rawWindows.length; i += 1) {
    const cur = rawWindows[i]
    const prev = merged[merged.length - 1]
    if (cur.start <= prev.end) {
      prev.end = Math.max(prev.end, cur.end)
    } else {
      merged.push(cur)
    }
  }

  return merged.map(({ start, end }) => {
    const lengths = sentenceLengths.slice(start, end + 1)
    const minWords = Math.min(...lengths)
    const maxWords = Math.max(...lengths)
    return {
      startSentence: start + 1,
      endSentence: end + 1,
      lengths,
      minWords,
      maxWords,
      band: bandForLength(Math.round((minWords + maxWords) / 2)),
    }
  })
}

function extractExemptStems(options = {}) {
  const exempt = new Set()
  const addText = (str) => {
    if (typeof str !== 'string') return
    const tokens = str.toLowerCase().match(/[a-z]{3,}/g) || []
    for (const tok of tokens) {
      exempt.add(tok)
      exempt.add(lightStem(tok))
    }
  }
  if (options.promptText) addText(options.promptText)
  if (Array.isArray(options.promptKeywords)) {
    for (const kw of options.promptKeywords) addText(kw)
  } else if (typeof options.promptKeywords === 'string') {
    addText(options.promptKeywords)
  }
  return exempt
}

function detectEchoHits(text, exemptStems) {
  const tokens = text.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []
  const byStem = new Map()

  tokens.forEach((raw, idx) => {
    const lower = raw.toLowerCase().replace(/['’]s$/, '')
    if (lower.length < 4 || STOPWORDS.has(lower)) return
    const stem = lightStem(lower)
    if (stem.length < 3 || STOPWORDS.has(stem) || exemptStems.has(lower) || exemptStems.has(stem)) {
      return
    }
    let entry = byStem.get(stem)
    if (!entry) {
      entry = { stem, positions: [], formCounts: new Map() }
      byStem.set(stem, entry)
    }
    entry.positions.push(idx)
    entry.formCounts.set(lower, (entry.formCounts.get(lower) || 0) + 1)
  })

  const WINDOW_WORDS = 75
  const hits = []

  for (const entry of byStem.values()) {
    const pos = entry.positions
    if (pos.length < 3) continue
    let bestSpan = Infinity
    let maxInWindow = 0

    for (let i = 0; i <= pos.length - 3; i += 1) {
      let j = i + 2
      while (j + 1 < pos.length && pos[j + 1] - pos[i] <= WINDOW_WORDS) {
        j += 1
      }
      const span = pos[j] - pos[i]
      if (span <= WINDOW_WORDS) {
        const countInWin = j - i + 1
        if (countInWin > maxInWindow || (countInWin === maxInWindow && span < bestSpan)) {
          maxInWindow = countInWin
          bestSpan = span
        }
      }
    }

    if (maxInWindow >= 3) {
      const sortedForms = Array.from(entry.formCounts.entries()).sort((a, b) => b[1] - a[1])
      hits.push({
        word: sortedForms[0][0],
        stem: entry.stem,
        forms: sortedForms.map(([form]) => form),
        count: pos.length,
        windowCount: maxInWindow,
        windowSpanWords: bestSpan,
        note: 'Repeated close together. Keep it if the repetition creates deliberate emphasis or rhythm; vary it if accidental.',
      })
    }
  }

  hits.sort((a, b) => b.windowCount - a.windowCount || b.count - a.count || a.windowSpanWords - b.windowSpanWords)
  return hits.slice(0, 8)
}

function detectSensoryAnchors(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) || []
  const sets = {
    sight: new Set(),
    sound: new Set(),
    touch: new Set(),
    smellTaste: new Set(),
    bodyAction: new Set(),
  }

  for (const w of words) {
    if (SENSORY_BANKS.sight.has(w)) sets.sight.add(w)
    if (SENSORY_BANKS.sound.has(w)) sets.sound.add(w)
    if (SENSORY_BANKS.touch.has(w)) sets.touch.add(w)
    if (SENSORY_BANKS.smellTaste.has(w)) sets.smellTaste.add(w)
    if (SENSORY_BANKS.bodyAction.has(w)) sets.bodyAction.add(w)
  }

  const matches = {
    sight: Array.from(sets.sight),
    sound: Array.from(sets.sound),
    touch: Array.from(sets.touch),
    smellTaste: Array.from(sets.smellTaste),
    bodyAction: Array.from(sets.bodyAction),
  }

  const sight = matches.sight.length
  const sound = matches.sound.length
  const touch = matches.touch.length
  const smellTaste = matches.smellTaste.length
  const bodyAction = matches.bodyAction.length
  const total = sight + sound + touch + smellTaste + bodyAction
  const activeChannels = [
    sight > 0 ? 'sight' : null,
    sound > 0 ? 'sound' : null,
    touch > 0 ? 'touch' : null,
    smellTaste > 0 ? 'smellTaste' : null,
    bodyAction > 0 ? 'bodyAction' : null,
  ].filter(Boolean)

  return {
    sight,
    sound,
    touch,
    smellTaste,
    bodyAction,
    total,
    activeChannels,
    matches,
  }
}

function buildObservations({
  words,
  sentences,
  avgSentenceLength,
  sentenceLengths,
  monotonyRuns,
  longSentences,
  clicheHits,
  inflationHits,
  fillerHits,
  fillerDensityPct,
  fillerAlert,
  echoHits,
  sensoryAnchors,
}) {
  const obs = []

  // 1. Cadence & sentence rhythm observation
  if (monotonyRuns.length > 0) {
    const first = monotonyRuns[0]
    obs.push({
      level: 'notice',
      title: `Even sentence cadence (sentences ${first.startSentence}-${first.endSentence})`,
      jaTitle: `文の長さが均一な区間（第${first.startSentence}〜${first.endSentence}文）`,
      detail: `Sentences ${first.startSentence} through ${first.endSentence} stay within ${first.minWords}-${first.maxWords} words. Reading this passage aloud and pairing one brief turn with a longer flowing sentence can give your ear fresher momentum.`,
      jaDetail: `第${first.startSentence}〜${first.endSentence}文がいずれも${first.minWords}〜${first.maxWords}語に収まっています。声に出して読み、短い一文と少し長めの文を織り交ぜるとリズムに立体感が出ます。`,
    })
  } else if (sentences >= 3) {
    const minLen = Math.min(...sentenceLengths)
    const maxLen = Math.max(...sentenceLengths)
    obs.push({
      level: 'positive',
      title: `Varied sentence rhythm (${minLen}-${maxLen} words, avg ${avgSentenceLength})`,
      jaTitle: `変化のある文のリズム（${minLen}〜${maxLen}語・平均${avgSentenceLength}語）`,
      detail:
        longSentences.length > 0
          ? `Your sentences breathe across varied lengths. Notice ${longSentences.length} longer sentence${longSentences.length === 1 ? '' : 's'} (35+ words): keep them if their clauses flow naturally when read aloud.`
          : 'Your sentences vary naturally in length rather than marching in identical blocks, which keeps prose engaging to the ear.',
      jaDetail:
        longSentences.length > 0
          ? `文の長さに自然な緩急があります。35語以上の長文が${longSentences.length}文ありますので、声に出して息が続くか確かめてみてください。`
          : '文の長さに自然な変化があり、声に出したとき単調になりにくいリズムです。',
    })
  } else if (words > 0) {
    obs.push({
      level: 'info',
      title: `Early draft taking shape (${words} ${words === 1 ? 'word' : 'words'})`,
      jaTitle: `下書きの立ち上がり（${words}語）`,
      detail: 'Keep drafting freely first without worrying about polish. Once you have a few sentences, rhythm patterns and word echoes will become clearer to inspect.',
      jaDetail: 'まずは整えようとせず自由に書き出してみてください。数文たまったところで、リズムや語の反復が見えやすくなります。',
    })
  }

  // 2. Naturalness (cliches, artificial sophistication, or filler density)
  if (inflationHits.length > 0) {
    const sampleWords = inflationHits.slice(0, 3).map((h) => `"${h.word}"`).join(', ')
    obs.push({
      level: 'notice',
      title: `Elevated or stiff wording spotted (${sampleWords})`,
      jaTitle: `少しかしこまりすぎた語彙（${sampleWords}）`,
      detail: `Words like ${sampleWords} often sound more distant than intended in expressive prose. Check whether a plainer everyday verb or concrete phrase feels closer to your actual voice.`,
      jaDetail: `${sampleWords} のような語は、表現したい温度より少し硬く響くことがあります。日常の的確な動詞や具体的な言い回しのほうが、あなたの声に近づくかもしれません。`,
    })
  } else if (clicheHits.length > 0) {
    const samplePhrases = clicheHits.slice(0, 2).map((h) => `"${h.phrase}"`).join(', ')
    obs.push({
      level: 'notice',
      title: `Familiar stock phrasing (${samplePhrases})`,
      jaTitle: `聞き慣れた定型表現（${samplePhrases}）`,
      detail: `Spotted ${samplePhrases}. Stock phrases are natural in rough drafts; during revision, ask what sharper or more personal detail could replace them.`,
      jaDetail: `${samplePhrases} が使われています。初稿では自然に出てくる表現ですが、推敲のときに自分ならではの具体的な言葉へ置き換えられるか試してみてください。`,
    })
  } else if (fillerAlert) {
    const topFillers = fillerHits.slice(0, 3).map((h) => `"${h.phrase}" (${h.count})`).join(', ')
    obs.push({
      level: 'notice',
      title: `High filler density (${fillerDensityPct}%: ${topFillers})`,
      jaTitle: `曖昧な強調語・つなぎ語が多め（${fillerDensityPct}%）`,
      detail: `Casual qualifiers (${topFillers}) are normal in spoken rhythm, yet trimming a few often lets your core nouns and verbs land with clearer force.`,
      jaDetail: `${topFillers} は会話的なリズムに馴染みますが、いくつか削るだけでも名詞や動詞の輪郭がくっきりします。`,
    })
  } else if (words >= 30) {
    obs.push({
      level: 'positive',
      title: 'Fresh, unforced phrasing',
      jaTitle: '自然で気負いのない言葉遣い',
      detail: 'No common stock cliches or inflated thesaurus markers appeared in this draft, letting your own perspective stay front and center.',
      jaDetail: 'ありきたりな定型句や過度にかしこまった語が見当たらず、あなた自身の視点が素直に伝わっています。',
    })
  }

  // 3. Sensory & physical grounding
  if (sensoryAnchors.activeChannels.length >= 2) {
    obs.push({
      level: 'positive',
      title: `Grounded across ${sensoryAnchors.activeChannels.length} sensory and physical channels`,
      jaTitle: `${sensoryAnchors.activeChannels.length}つの感覚・身体の手がかり`,
      detail: `Your prose anchors experience in ${sensoryAnchors.total} concrete sensory or bodily cues, helping readers picture and feel the moment rather than only read summaries.`,
      jaDetail: `${sensoryAnchors.total}個の五感・身体描写が含まれており、要約だけでなく場面の質感まで読み手に届きやすくなっています。`,
    })
  } else if (words >= 45 && sensoryAnchors.total === 0) {
    obs.push({
      level: 'info',
      title: 'Room for one concrete sensory anchor',
      jaTitle: '五感の手がかりをひとつ添える余地',
      detail: 'If this piece describes a memory, scene, or emotion, adding one small physical detail (a sound, texture, temperature, or gesture) can bring abstract reflection down to earth.',
      jaDetail: '記憶や場面、感情を描く文章なら、音・手触り・温度・しぐさなどの小さな具体描写をひとつ加えるだけで立体感が増します。',
    })
  }

  // 4. Echo radar (accidental vs intentional repetition)
  if (echoHits.length > 0 && obs.length < 4) {
    const top = echoHits[0]
    obs.push({
      level: 'info',
      title: `Close word echo: "${top.word}" (${top.windowCount}x nearby)`,
      jaTitle: `近い位置での反復: "${top.word}"（付近で${top.windowCount}回）`,
      detail: `"${top.word}" recurs ${top.windowCount} times within ${top.windowSpanWords} words. Keep it if the repetition is deliberate cadence or emphasis; adjust it only if it caught your own ear as accidental.`,
      jaDetail: `"${top.word}" が${top.windowSpanWords}語の範囲で${top.windowCount}回重なっています。強調やリズムとして意図的であればそのままで構いません。偶然の重複なら言い換えも検討できます。`,
    })
  }

  // Ensure 2-4 observations whenever prose is non-empty
  if (words > 0 && obs.length < 2) {
    obs.push({
      level: 'info',
      title: 'Read aloud to trust your own ear',
      jaTitle: '声に出して耳で確かめる',
      detail: 'No surface check hears tone or honesty as accurately as reading one paragraph aloud at a natural speaking pace.',
      jaDetail: 'トーンや誠実さを最も正確に聞き分けられるのは、自然な速さで一段落を声に出して読むことです。',
    })
  }

  return obs.slice(0, 4)
}

export function analyzeExpressiveDraft(text, options = {}) {
  const input = typeof text === 'string' ? text : ''
  const trimmed = input.trim()

  if (!trimmed) {
    return {
      words: 0,
      sentences: 0,
      paragraphs: 0,
      readingTimeMin: 0,
      readingTimeSec: 0,
      readingTimeAloudSec: 0,
      sentenceLengths: [],
      avgSentenceLength: 0,
      monotonyRuns: [],
      longSentences: [],
      clicheHits: [],
      inflationHits: [],
      fillerHits: [],
      fillerCount: 0,
      fillerDensityPct: 0,
      fillerAlert: false,
      echoHits: [],
      sensoryAnchors: {
        sight: 0,
        sound: 0,
        touch: 0,
        smellTaste: 0,
        bodyAction: 0,
        total: 0,
        activeChannels: [],
        matches: { sight: [], sound: [], touch: [], smellTaste: [], bodyAction: [] },
      },
      observations: [
        {
          level: 'info',
          title: 'Ready when you are',
          jaTitle: '書き始めると観察が表示されます',
          detail:
            'Draft freely first. Whenever you pause to revise, Craft Check can show sentence rhythm, familiar phrases, word echoes, and sensory grounding.',
          jaDetail:
            'まずは自由に書いてみてください。見直したくなったときに、文のリズム・定型表現・語の反復・五感の手がかりを確認できます。',
        },
      ],
    }
  }

  const words = countProseWords(trimmed)
  const paragraphs = trimmed
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean).length

  const sentenceList = splitExpressiveSentences(trimmed)
  const sentences = sentenceList.length
  const sentenceLengths = sentenceList.map((s) => countProseWords(s))
  const avgSentenceLength =
    sentences > 0
      ? Number((sentenceLengths.reduce((sum, n) => sum + n, 0) / sentences).toFixed(1))
      : 0

  const readingTimeSec = words > 0 ? Math.max(1, Math.ceil((words / 238) * 60)) : 0
  const readingTimeAloudSec = words > 0 ? Math.max(1, Math.ceil((words / 183) * 60)) : 0
  const readingTimeMin = words > 0 ? Math.max(1, Math.round(words / 238)) : 0

  const monotonyRuns = detectMonotonyRuns(sentenceLengths)
  const longSentences = sentenceList
    .map((sentence, idx) => ({
      index: idx + 1,
      wordCount: sentenceLengths[idx],
      preview: sentence.length > 110 ? `${sentence.slice(0, 107).trim()}...` : sentence,
    }))
    .filter((item) => item.wordCount >= 35)

  const clicheHits = []
  for (const rule of CLICHE_RULES) {
    const matches = trimmed.match(rule.regex)
    if (matches && matches.length > 0) {
      clicheHits.push({ phrase: rule.phrase, count: matches.length, note: rule.note })
    }
  }

  const inflationHits = []
  for (const rule of INFLATION_RULES) {
    const matches = trimmed.match(rule.regex)
    if (matches && matches.length > 0) {
      inflationHits.push({
        word: rule.word,
        phrase: rule.word,
        count: matches.length,
        suggestion: rule.suggestion,
        note: `Often reads stiff or over-polished; consider a plainer everyday alternative (${rule.suggestion}).`,
      })
    }
  }

  const fillerHits = []
  let fillerCount = 0
  for (const rule of FILLER_RULES) {
    const matches = trimmed.match(rule.regex)
    if (matches && matches.length > 0) {
      fillerHits.push({ phrase: rule.phrase, count: matches.length })
      fillerCount += matches.length
    }
  }
  const fillerDensityPct = words > 0 ? Number(((fillerCount / words) * 100).toFixed(1)) : 0
  const maxSingleFiller = fillerHits.reduce((m, item) => Math.max(m, item.count), 0)
  const fillerAlert =
    (words >= 40 && fillerDensityPct >= 3.0) || (words < 250 && maxSingleFiller >= 3)

  const exemptStems = extractExemptStems(options)
  const echoHits = detectEchoHits(trimmed, exemptStems)
  const sensoryAnchors = detectSensoryAnchors(trimmed)

  const observations = buildObservations({
    words,
    sentences,
    avgSentenceLength,
    sentenceLengths,
    monotonyRuns,
    longSentences,
    clicheHits,
    inflationHits,
    fillerHits,
    fillerDensityPct,
    fillerAlert,
    echoHits,
    sensoryAnchors,
  })

  return {
    words,
    sentences,
    paragraphs,
    readingTimeMin,
    readingTimeSec,
    readingTimeAloudSec,
    sentenceLengths,
    avgSentenceLength,
    monotonyRuns,
    longSentences,
    clicheHits,
    inflationHits,
    fillerHits,
    fillerCount,
    fillerDensityPct,
    fillerAlert,
    echoHits,
    sensoryAnchors,
    observations,
  }
}
