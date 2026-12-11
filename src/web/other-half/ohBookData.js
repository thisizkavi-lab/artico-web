import courseSource from '../other-half-source.md?raw'

const EM_DASH = String.fromCodePoint(8212)

export function cleanBookText(text = '') {
  return String(text)
    .split(EM_DASH)
    .join(' - ')
    .replace(/\s+-\s+-\s+/g, ' - ')
    .replace(/\s*\x2d>\s*/g, ' → ')
    .replace(/\s*<\x2d\s*/g, ' ← ')
    .trim()
}

export const OH_SIDEBAR_NAV = [
  { id: 'start', kind: 'intro', marker: '↳', title: 'Start here', href: '#/other-half' },
  { id: 'habits', kind: 'intro', marker: '↳', title: 'Conversations', href: '#/other-half?view=habits' },
  { id: 'ch-01', kind: 'lesson', num: 1, title: 'Where slang comes from', subtitle: 'Slang tells you more than its meaning.', href: '#/other-half/01' },
  { id: 'ch-02', kind: 'lesson', num: 2, title: 'Everyday slang', subtitle: 'What does that word mean here?', href: '#/other-half/02' },
  { id: 'ch-03', kind: 'lesson', num: 3, title: 'Adult language', subtitle: 'One word. Several meanings.', href: '#/other-half/03' },
  { id: 'ch-04', kind: 'lesson', num: 4, title: 'How formal should I be?', subtitle: 'Same message. Different people.', href: '#/other-half/04' },
  { id: 'ch-05', kind: 'lesson', num: 5, title: 'Hidden meanings', subtitle: 'Hear what isn’t said.', href: '#/other-half/05' },
  { id: 'ch-06', kind: 'lesson', num: 6, title: 'How speech flows', subtitle: 'Real speech is not a written sentence.', href: '#/other-half/06' },
  { id: 'ch-07', kind: 'lesson', num: 7, title: 'Humor & sarcasm', subtitle: 'Are they joking or serious?', href: '#/other-half/07' },
  { id: 'ch-08', kind: 'lesson', num: 8, title: 'Swearing', subtitle: 'A swear word isn’t always an attack.', href: '#/other-half/08' },
  { id: 'ch-09', kind: 'lesson', num: 9, title: 'Cultural references', subtitle: 'Two words can hold a whole story.', href: '#/other-half/09' },
  { id: 'ch-10', kind: 'lesson', num: 10, title: 'Regional English', subtitle: 'Same country. Different ways to speak.', href: '#/other-half/10' },
  { id: 'ch-11', kind: 'lesson', num: 11, title: 'Insider language', subtitle: 'Every group has its own shorthand.', href: '#/other-half/11' },
  { id: 'ch-12', kind: 'lesson', num: 12, title: 'How English changes', subtitle: 'Words change as life changes.', href: '#/other-half/12' },
  { id: 'ch-13', kind: 'lesson', num: 13, title: 'Voice & body language', subtitle: 'The voice changes the message.', href: '#/other-half/13' },
]

export const COURSE_MAP_ITEMS = [
  { code: '00', title: 'What they say / what they mean', href: '#/other-half?view=unspoken' },
  { code: '01', title: 'How conversations move', href: '#/other-half?view=habits' },
  { code: '02', title: 'Where slang comes from', href: '#/other-half/01' },
  { code: '03', title: 'Everyday slang', href: '#/other-half/02' },
  { code: '04', title: 'Adult language', href: '#/other-half/03' },
  { code: '05', title: 'How formal should I be?', href: '#/other-half/04' },
  { code: '06', title: 'Hidden meanings', href: '#/other-half/05' },
  { code: '07', title: 'How speech flows', href: '#/other-half/06' },
  { code: '08', title: 'Humor & sarcasm', href: '#/other-half/07' },
  { code: '09', title: 'Swearing', href: '#/other-half/08' },
  { code: '10', title: 'Cultural references', href: '#/other-half/09' },
  { code: '11', title: 'Regional English', href: '#/other-half/10' },
  { code: '12', title: 'Insider language', href: '#/other-half/11' },
  { code: '13', title: 'How English changes', href: '#/other-half/12' },
  { code: '14', title: 'Voice & body language', href: '#/other-half/13' },
  { code: 'R1', title: 'Everyday slang dictionary', href: '#/other-half?view=slang' },
  { code: 'R2', title: 'Adult-language reference', href: '#/other-half?view=adult' },
  { code: 'R3', title: 'Full source reference', href: '#/other-half?view=reference' },
]

export const OPENING_MOMENTS_DATA = [
  {
    num: '01',
    scene: 'moment-01',
    title: 'In a chilly conference room beside an open window',
    literal: '"Please close the window. I am cold." (Grammatically clear, yet can sound abrupt among peers.)',
    natural: '"Is it just me, or is it kind of freezing in here?"',
    why: 'Framing the request as a shared question lets someone offer to shut the window voluntarily instead of feeling ordered around.',
    how: 'Notice "Is it just me" + "kind of": commenting on discomfort near a fixable problem almost always invites action.',
  },
  {
    num: '02',
    scene: 'moment-02',
    title: 'A coworker invites you to a busy weekend plan',
    literal: '"No, I do not want to attend on Saturday." (Direct refusal without cushioning feels blunt in casual social life.)',
    natural: '"Ooh, this weekend is a little crazy - let me check my schedule and get back to you."',
    why: 'Pointing to a hectic schedule protects both people from an awkward flat rejection.',
    how: 'A warm "Ooh" plus an open-ended delay (with no counter-day offered) usually signals a gentle decline.',
  },
  {
    num: '03',
    scene: 'moment-03',
    title: 'A team lead reviewing slides ten minutes before a client call',
    literal: '"You forgot to put the budget slide in the presentation." (Starting with "You forgot" puts personal blame at the center.)',
    natural: '"Quick heads-up - it looks like the deck is missing the budget slide."',
    why: 'Making "the deck" the grammatical subject flags the urgent fix without embarrassing a teammate.',
    how: 'An object-focused observation right before a deadline is a polite action request ("Good catch, adding it now!").',
  },
  {
    num: '04',
    scene: 'moment-04',
    title: "Tasting a friend's experimental homemade soup",
    literal: '"I do not like the taste of this soup." (Honest, yet stings when someone cooked for you personally.)',
    natural: '"Oh... wow, that has a really interesting flavor!"',
    why: 'When someone shares personal effort, speakers reach for neutral curiosity words to avoid hurting their pride.',
    how: 'Listen for the tiny hesitation ("Oh...") plus "interesting" or "different" where enthusiastic praise would normally sit.',
  },
]

export const MOVE_SHORT_LABELS = [
  'Read the moment',
  'Open from what you share',
  'Give them a detail',
  'Follow the thread',
  'Share the floor',
  'Repair a stumble',
  'Respect boundaries',
  'Close warmly',
]

export const MOVE_MINI_CHATS = {
  '01': [
    { who: 'YOU', avatar: 'you', side: 'left', line: 'Is this your first time here?' },
    { who: 'SAM', avatar: 'sam', side: 'right', line: 'Yeah, I just signed up last week.' },
  ],
  '02': [
    { who: 'YOU', avatar: 'you', side: 'left', line: 'I liked that example in the talk. What did you think?' },
    { who: 'MAYA', avatar: 'maya', side: 'right', line: 'Same! It finally made sense.' },
  ],
  '03': [
    { who: 'MAYA', avatar: 'maya', side: 'left', line: 'How was your weekend?' },
    { who: 'YOU', avatar: 'you', side: 'right', line: 'Pretty good! I tried baking bread. It came out like a brick.' },
  ],
  '04': [
    { who: 'SAM', avatar: 'sam', side: 'left', line: 'I spent Saturday fixing my bike.' },
    { who: 'YOU', avatar: 'you', side: 'right', line: 'Nice! Did you get it working?' },
  ],
  '05': [
    { who: 'EMMA', avatar: 'emma', side: 'left', line: 'I love coming here after work.' },
    { who: 'YOU', avatar: 'you', side: 'right', line: 'Same. It’s a nice way to reset.' },
  ],
  '06': [
    { who: 'YOU', avatar: 'you', side: 'left', line: 'Sorry, I missed the cafe name. What was it?' },
    { who: 'LEO', avatar: 'leo', side: 'right', line: 'Oak Street Coffee.' },
  ],
  '07': [
    { who: 'SAM', avatar: 'sam', side: 'left', line: 'Yeah. I’ve got to finish this.' },
    { who: 'YOU', avatar: 'you', side: 'right', line: 'No worries, I’ll let you get back to it!' },
  ],
  '08': [
    { who: 'YOU', avatar: 'you', side: 'left', line: 'I should catch my train. Nice talking with you!' },
    { who: 'MAYA', avatar: 'maya', side: 'right', line: 'You too! See you around.' },
  ],
}

export const MOVE_CONNECTED_AWARENESS = {
  '05': 'In American English, a 1-2 second thinking pause feels natural, whereas a longer hesitation right before a neutral word like "interesting" usually signals soft reluctance.',
  '06': 'Speakers repair themselves mid-sentence all the time too ("that new Thai spot on... no, wait, Oak Street"). Both listener repair and speaker self-repair are built into natural English.',
  '07': 'Recognize the polite American exit cue - when someone says "Well, I\'ll let you get back to it!", they are gently closing the chat by framing it as respecting your time, never coldness.',
  '08': 'Decoding "So good running into you! We should totally grab coffee sometime." - in American English, "sometime" without a specific day is warm social goodwill as you part ways, not a calendar invite. You never have to invent future promises when closing yourself.',
}

export const CHAPTER_BOOK_META = {
  1: {
    pageIndex: 4,
    eyebrow: 'CHAPTER 01 / THE MAP OF SLANG',
    shortTitle: 'Where slang comes from',
    title: 'Where slang comes from',
    tagline: 'Slang tells you more than its meaning.',
    question: 'Why does slang exist?',
    subtitle: 'Slang tells you more than its meaning.',
    sceneId: 'ch01',
    wordsInConversation: [
      { term: 'chill', gloss: 'Relaxed or calm.' },
      { term: 'mid', gloss: 'Not particularly good.' },
      { term: 'vibe', gloss: 'The feel of a place or moment.' },
    ],
    patternHeading: 'Words travel',
    patternLead: 'A word moves from one group to another. It may stick around, change, or disappear.',
    detailTitle: 'How they spread',
    refId: 'ref-01',
    bigIdeaTitle: 'A word moves from one group to another. It may stick around, change, or disappear.',
    takeaway: 'Every slang word has a community of origin and a lifespan. Recognize the trajectory before deciding whether to adopt it.',
    yourTurn: {
      prompt: 'A colleague says “That place is chill.” A teenager calls a trend “on fleek.” Which is the safer word to adopt?',
      answer: 'Chill. It is durable and broadly understood; on fleek is more strongly tied to a past trend.',
    },
    prev: { label: 'Conversations', href: '#/other-half?view=habits' },
    next: { label: 'Next', href: '#/other-half/02' },
  },
  2: {
    pageIndex: 5,
    eyebrow: 'CHAPTER 02 / SLANG IN EVERYDAY USE',
    shortTitle: 'Everyday slang',
    title: 'Everyday slang',
    tagline: 'What does that word mean here?',
    question: 'What does that word mean here?',
    subtitle: 'What does that word mean here?',
    sceneId: 'ch02',
    wordsInConversation: [
      { term: 'lowkey', gloss: 'Somewhat; quietly.' },
      { term: 'cooked', gloss: 'Exhausted or in trouble.' },
      { term: 'bet', gloss: 'Sounds good; agreed.' },
    ],
    patternHeading: 'Slang in context',
    patternLead: 'A word can show approval, agreement, or frustration. Who uses it and when matters.',
    detailTitle: 'Find a word',
    refId: 'ref-02',
    bigIdeaTitle: 'A word can show approval, agreement, or frustration. Who uses it and when matters.',
    takeaway: 'Start by recognizing high-frequency terms and their tone. Knowing who says a word matters as much as its definition.',
    yourTurn: {
      prompt: 'Your teammate replies “Bet” when you suggest noon. Is this a wager?',
      answer: 'Usually no: it is casual agreement (“sounds good”).',
    },
    prev: { label: 'Where slang comes from', href: '#/other-half/01' },
    next: { label: 'Next', href: '#/other-half/03' },
  },
  3: {
    pageIndex: 6,
    eyebrow: 'CHAPTER 03 / ADULT & EXPLICIT SLANG',
    shortTitle: 'Adult language',
    title: 'Adult language',
    tagline: 'One word. Several meanings.',
    question: 'Is that word angry, friendly, or sexual?',
    subtitle: 'One word. Several meanings.',
    adultBanner: true,
    sceneId: 'ch03',
    wordsInConversation: [
      { term: 'messing with me', gloss: 'Teasing or joking with me.' },
      { term: 'lost it', gloss: 'Started laughing hard.' },
      { term: 'read the room', gloss: 'Notice how people are reacting.' },
    ],
    patternHeading: 'Adult meanings',
    patternLead: 'An insult aimed at someone is different from a word that expresses shock or enthusiasm.',
    detailTitle: 'Adult reference',
    refId: 'ref-03',
    bigIdeaTitle: 'An insult aimed at someone is different from a word that expresses shock or enthusiasm.',
    takeaway: 'Recognition protects you from misreading tone or stumbling into high-risk language. Production is always optional.',
    yourTurn: {
      prompt: 'A comedian says “That was fucking incredible.” Are they necessarily angry?',
      answer: 'No. Here it is an intensifier for praise.',
    },
    prev: { label: 'Everyday slang', href: '#/other-half/02' },
    next: { label: 'Next', href: '#/other-half/04' },
  },
  4: {
    pageIndex: 7,
    eyebrow: 'CHAPTER 04 / REGISTER & SOCIAL CALIBRATION',
    shortTitle: 'How formal should I be?',
    title: 'How formal should I be?',
    tagline: 'Same message. Different people.',
    question: 'Why do I talk differently to different people?',
    subtitle: 'Same message. Different people.',
    sceneId: 'ch04',
    wordsInConversation: [
      { term: 'send over', gloss: 'Send something to someone.' },
      { term: 'get a sec', gloss: 'Have a moment.' },
      { term: 'my bad', gloss: 'My mistake.' },
    ],
    patternHeading: 'Choose your tone',
    patternLead: 'Consider who has authority, how well you know them, and how close you are.',
    detailTitle: 'Compare requests',
    refId: 'ref-04',
    bigIdeaTitle: 'Consider who has authority, how well you know them, and how close you are.',
    takeaway: 'Grammatically perfect English can still feel stiff or disrespectful when the register misses the relationship.',
    yourTurn: {
      prompt: 'You need a report from a client you have never met. “Shoot me the report” or “Could you please send me the report”?',
      answer: 'The latter is the safer starting register.',
    },
    prev: { label: 'Adult language', href: '#/other-half/03' },
    next: { label: 'Next', href: '#/other-half/05' },
  },
  5: {
    pageIndex: 8,
    eyebrow: 'CHAPTER 05 / MEANING BEYOND WORDS',
    shortTitle: 'Hidden meanings',
    title: 'Hidden meanings',
    tagline: 'Hear what isn’t said.',
    question: 'What are they really asking me?',
    subtitle: 'Hear what isn’t said.',
    sceneId: 'ch05',
    wordsInConversation: [
      { term: 'kind of', gloss: 'A little; somewhat.' },
      { term: 'good catch', gloss: 'Thanks for noticing.' },
      { term: 'tag along', gloss: 'Join someone’s plans.' },
    ],
    patternHeading: 'Read the situation',
    patternLead: 'Separate what the words say from what the speaker may be trying to do.',
    detailTitle: 'More situations',
    refId: 'ref-05',
    bigIdeaTitle: 'Separate what the words say from what the speaker may be trying to do.',
    takeaway: 'Literal words are only the opening clue. Context, relationship, and face-saving supply the actual message.',
    yourTurn: {
      prompt: 'A friend says “We should grab coffee sometime” while leaving. Is a meeting scheduled?',
      answer: 'No. It may be sincere goodwill; a day and time are needed for a concrete plan.',
    },
    prev: { label: 'How formal should I be?', href: '#/other-half/04' },
    next: { label: 'Next', href: '#/other-half/06' },
  },
  6: {
    pageIndex: 9,
    eyebrow: 'CHAPTER 06 / THE GRAMMAR OF CONVERSATION',
    shortTitle: 'How speech flows',
    title: 'How speech flows',
    tagline: 'Real speech is not a written sentence.',
    question: 'Why don’t people speak in complete sentences?',
    subtitle: 'Real speech is not a written sentence.',
    sceneId: 'ch06',
    wordsInConversation: [
      { term: 'so', gloss: 'Introduces a new thought.' },
      { term: 'I mean', gloss: 'Clarifies or adjusts a point.' },
      { term: 'mm-hmm', gloss: 'I’m listening.' },
    ],
    patternHeading: 'Listen to the flow',
    patternLead: 'Small words like “so,” “well,” and “actually” help people follow the flow.',
    detailTitle: 'Speech patterns',
    refId: 'ref-06',
    bigIdeaTitle: 'Small words like “so,” “well,” and “actually” help people follow the flow.',
    takeaway: 'Spoken English is planned out loud in real time. Fragments, fillers, and quick repairs are features, not mistakes.',
    yourTurn: {
      prompt: '“The curry? Incredible.” Is the speaker making a grammatical error?',
      answer: 'Not in ordinary conversation. The context supplies the missing words.',
    },
    prev: { label: 'Hidden meanings', href: '#/other-half/05' },
    next: { label: 'Next', href: '#/other-half/07' },
  },
  7: {
    pageIndex: 10,
    eyebrow: 'CHAPTER 07 / HUMOR, SARCASM & PLAYFULNESS',
    shortTitle: 'Humor & sarcasm',
    title: 'Humor & sarcasm',
    tagline: 'Are they joking or serious?',
    question: 'Are they joking or serious?',
    subtitle: 'Are they joking or serious?',
    sceneId: 'ch07',
    wordsInConversation: [
      { term: 'tiny drizzle', gloss: 'Playful understatement here.' },
      { term: 'classic Monday', gloss: 'A familiar, annoying pattern.' },
      { term: 'weighs a ton', gloss: 'Exaggeration: very heavy.' },
    ],
    patternHeading: 'Spot the joke',
    patternLead: 'Check the situation, voice, face, and relationship. No single cue proves intent.',
    detailTitle: 'More kinds of humor',
    refId: 'ref-07',
    bigIdeaTitle: 'Check the situation, voice, face, and relationship. No single cue proves intent.',
    takeaway: 'When literal words clash with the situation, check pitch, facial expression, and closeness before reacting.',
    yourTurn: {
      prompt: 'Someone spills a drink and a close friend says “Nice job” in a flat voice. What should you check?',
      answer: 'The clash with the situation, pitch and relationship suggest sarcasm.',
    },
    prev: { label: 'How speech flows', href: '#/other-half/06' },
    next: { label: 'Next', href: '#/other-half/08' },
  },
  8: {
    pageIndex: 11,
    eyebrow: 'CHAPTER 08 / TABOO LANGUAGE & SWEARING',
    shortTitle: 'Swearing',
    title: 'Swearing',
    tagline: 'A swear word isn’t always an attack.',
    question: 'Why do people swear?',
    subtitle: 'A swear word isn’t always an attack.',
    adultBanner: false,
    sceneId: 'ch08',
    wordsInConversation: [
      { term: 'oh shoot', gloss: 'Mild surprise or frustration.' },
      { term: 'what the heck', gloss: 'Mild disbelief.' },
      { term: 'freaking awesome', gloss: 'Very good; casual emphasis.' },
    ],
    patternHeading: 'Notice the target',
    patternLead: 'The target, audience, and setting matter as much as the word itself.',
    detailTitle: 'Strength and substitutes',
    refId: 'ref-08',
    bigIdeaTitle: 'The target, audience, and setting matter as much as the word itself.',
    takeaway: 'Function, intensity, direction, and audience decide social risk far more than the dictionary word alone.',
    yourTurn: {
      prompt: '“Oh shit!” after dropping a phone and “You’re a fucking idiot” target what differently?',
      answer: 'The first is non-directed release; the second attacks a person.',
    },
    prev: { label: 'Humor & sarcasm', href: '#/other-half/07' },
    next: { label: 'Next', href: '#/other-half/09' },
  },
  9: {
    pageIndex: 12,
    eyebrow: 'CHAPTER 09 / CULTURAL REFERENCES & SHARED KNOWLEDGE',
    shortTitle: 'Cultural references',
    title: 'Cultural references',
    tagline: 'Two words can hold a whole story.',
    question: 'Why does this sentence make no sense even though I know every word?',
    subtitle: 'Two words can hold a whole story.',
    sceneId: 'ch09',
    wordsInConversation: [
      { term: 'Hail Mary', gloss: 'A desperate last attempt.' },
      { term: 'Groundhog Day', gloss: 'The same situation on repeat.' },
      { term: 'pitch', gloss: 'A proposal or presentation.' },
    ],
    patternHeading: 'Recognize the story',
    patternLead: 'Learn the original story, then the meaning it carries in a new situation.',
    detailTitle: 'Reference cards',
    refId: 'ref-09',
    bigIdeaTitle: 'Learn the original story, then the meaning it carries in a new situation.',
    takeaway: 'When every word looks familiar yet the sentence still feels opaque, look for a cultural reference, not a grammar rule.',
    yourTurn: {
      prompt: 'A coworker calls a last-minute proposal a Hail Mary. What do they mean?',
      answer: 'A desperate final attempt, not a prayer request.',
    },
    prev: { label: 'Swearing', href: '#/other-half/08' },
    next: { label: 'Next', href: '#/other-half/10' },
  },
  10: {
    pageIndex: 13,
    eyebrow: 'CHAPTER 10 / REGIONAL & SOCIAL VARIATION',
    shortTitle: 'Regional English',
    title: 'Regional English',
    tagline: 'Same country. Different ways to speak.',
    question: 'Why do Americans say different things for the same object?',
    subtitle: 'Same country. Different ways to speak.',
    sceneId: 'ch10',
    wordsInConversation: [
      { term: 'y’all', gloss: 'You all.' },
      { term: 'ope', gloss: 'Small apology or reaction.' },
      { term: 'pop', gloss: 'Soft drink in some regions.' },
    ],
    patternHeading: 'Listen for differences',
    patternLead: 'Recognize differences without pretending that everyone from a place talks the same way.',
    detailTitle: 'Compare varieties',
    refId: null,
    bigIdeaTitle: 'Recognize differences without pretending that everyone from a place talks the same way.',
    takeaway: 'General American is a broadcast convention, not the only real English. Regional and community varieties follow rules of their own.',
    yourTurn: {
      prompt: 'Someone from Chicago says “pop.” What is the likely meaning?',
      answer: 'A carbonated soft drink. The term is regional, not a mistake.',
    },
    prev: { label: 'Cultural references', href: '#/other-half/09' },
    next: { label: 'Next', href: '#/other-half/11' },
  },
  11: {
    pageIndex: 14,
    eyebrow: 'CHAPTER 11 / LANGUAGE OF DOMAINS & SUBCULTURES',
    shortTitle: 'Insider language',
    title: 'Insider language',
    tagline: 'Every group has its own shorthand.',
    question: 'What are these people talking about?',
    subtitle: 'Every group has its own shorthand.',
    sceneId: 'ch11',
    wordsInConversation: [
      { term: 'in-network', gloss: 'Within an insurance plan’s network.' },
      { term: 'PCP', gloss: 'Primary care provider/physician.' },
      { term: 'vitals', gloss: 'Basic health measurements.' },
    ],
    patternHeading: 'Decode the setting',
    patternLead: 'Learn the terms that affect what you need to do. Ask when the meaning is unclear.',
    detailTitle: 'Explore five domains',
    refId: 'ref-11',
    bigIdeaTitle: 'Learn the terms that affect what you need to do. Ask when the meaning is unclear.',
    takeaway: 'General English opens the front door; each workplace or hobby has its own shorthand and unwritten rules.',
    yourTurn: {
      prompt: 'A restaurant worker calls “Behind!” as you stand in the kitchen. Are they being rude?',
      answer: 'No. It is a safety call indicating someone is moving behind you.',
    },
    prev: { label: 'Regional English', href: '#/other-half/10' },
    next: { label: 'Next', href: '#/other-half/12' },
  },
  12: {
    pageIndex: 15,
    eyebrow: 'CHAPTER 12 / HOW LANGUAGE CHANGES',
    shortTitle: 'How English changes',
    title: 'How English changes',
    tagline: 'Words change as life changes.',
    question: 'How does a word get a new meaning?',
    subtitle: 'Words change as life changes.',
    sceneId: 'ch12',
    wordsInConversation: [
      { term: 'brain rot', gloss: 'Mental dullness associated with low-quality content.' },
      { term: 'AI slop', gloss: 'Low-quality mass-produced AI content.' },
      { term: 'rage bait', gloss: 'Content meant to provoke anger.' },
    ],
    patternHeading: 'See what changed',
    patternLead: 'A new use can exist alongside the old one. New does not automatically mean better or worse.',
    detailTitle: 'Word histories',
    refId: 'ref-12',
    bigIdeaTitle: 'A new use can exist alongside the old one. New does not automatically mean better or worse.',
    takeaway: 'Textbooks freeze one snapshot of English. Real-time change is normal evolution, not decay.',
    yourTurn: {
      prompt: 'A colleague says a low-quality AI-generated feed is full of “slop.” What changed?',
      answer: 'An older word acquired a newer metaphorical meaning.',
    },
    prev: { label: 'Insider language', href: '#/other-half/11' },
    next: { label: 'Next', href: '#/other-half/13' },
  },
  13: {
    pageIndex: 16,
    eyebrow: 'CHAPTER 13 / VOICE, GESTURE & SILENCE',
    shortTitle: 'Voice & body language',
    title: 'Voice & body language',
    tagline: 'The voice changes the message.',
    question: 'What can I hear that the words don’t tell me?',
    subtitle: 'The voice changes the message.',
    sceneId: 'ch13',
    wordsInConversation: [
      { term: 'sure…', gloss: 'May signal reluctance; listen to the tone.' },
      { term: 'up for', gloss: 'Willing or interested.' },
      { term: 'let someone down', gloss: 'Disappoint someone.' },
    ],
    patternHeading: 'Listen beyond the words',
    patternLead: 'These are clues, not a way to read someone’s mind. Check gently if it matters.',
    detailTitle: 'Stress, pitch and gestures',
    refId: 'ref-13',
    bigIdeaTitle: 'These are clues, not a way to read someone’s mind. Check gently if it matters.',
    takeaway: 'When words and tone disagree, listeners almost always trust the voice, face, and timing over the words.',
    yourTurn: {
      prompt: 'Someone says “Sure…” slowly after you ask for a favor. What is a good response?',
      answer: 'Treat reluctance as possible, not certain: “No pressure if now isn’t a good time.”',
    },
    prev: { label: 'How English changes', href: '#/other-half/12' },
    next: { label: 'Back to 1', href: '#/other-half/01' },
  },
}

// Ordered list of the 12 supplied original reference documents (section 10 is absent in the appendix source).
export const ORIGINAL_REF_LIST = [
  { id: 'ref-01', num: '01', title: 'Complete map of slangs', marker: '# 1. Complete Map of Slangs' },
  { id: 'ref-02', num: '02', title: 'Exhaustive slang list', marker: '# 2. Exhaustive Slang List' },
  { id: 'ref-03', num: '03', title: '18+ / explicit slang list', marker: '# 3. 18+ / Explicit Slang List' },
  { id: 'ref-04', num: '04', title: 'Register and social calibration', marker: '# 4. Register and Social Calibration' },
  { id: 'ref-05', num: '05', title: 'Pragmatics: meaning beyond words', marker: '# 5. Pragmatics: Meaning Beyond Words' },
  { id: 'ref-06', num: '06', title: 'Discourse markers, fillers, and spoken grammar', marker: '# 6. Discourse Markers, Fillers, and Spoken Grammar' },
  { id: 'ref-07', num: '07', title: 'Humor, sarcasm, and playfulness', marker: '# 7. Humor, Sarcasm, and Playfulness' },
  { id: 'ref-08', num: '08', title: 'Taboo language and swearing', marker: '# 8. Taboo Language and Swearing' },
  { id: 'ref-09', num: '09', title: 'Cultural references and shared knowledge', marker: '# Cultural References and Shared Knowledge in General American English' },
  { id: 'ref-11', num: '11', title: 'Language of specific domains and subcultures', marker: '# Language of Specific Domains and Subcultures in American English' },
  { id: 'ref-12', num: '12', title: 'How language changes in real time', marker: '# 12. How Language Changes in Real Time' },
  { id: 'ref-13', num: '13', title: 'Nonverbal and paralinguistic signals', marker: '# 13. Nonverbal and Paralinguistic Signals' },
]

function stripInlineMd(str) {
  return cleanBookText(
    str
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*([^*\n]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1'),
  )
}

function parseReferenceMarkdown(rawChunk) {
  const lines = rawChunk.split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const raw = lines[i]
    const line = raw.trim()
    if (!line || /^-{3,}$/.test(line)) {
      i += 1
      continue
    }

    // Markdown table -> crisp key-value lines matching PDF Pages 20-22
    if (line.startsWith('|')) {
      const tableLines = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim())
        i += 1
      }
      const parsedRows = tableLines.map((row) =>
        row
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => stripInlineMd(c)),
      )
      const headers = parsedRows[0] || []
      const dataRows = parsedRows.slice(1).filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)))
      for (const cells of dataRows) {
        if (!cells[0]) continue
        const parts = []
        for (let col = 1; col < cells.length; col += 1) {
          const val = cells[col]
          if (!val) continue
          const head = headers[col] ? `${headers[col]}: ` : ''
          parts.push(`${head}${val}`)
        }
        blocks.push({
          type: 'kv',
          key: cells[0],
          detail: parts.join(' | '),
        })
      }
      continue
    }

    // Headings
    const h1 = line.match(/^#\s+(.+)$/)
    if (h1) {
      blocks.push({ type: 'h1', text: stripInlineMd(h1[1]) })
      i += 1
      continue
    }
    const h2 = line.match(/^##\s+(.+)$/)
    if (h2) {
      blocks.push({ type: 'h2', text: stripInlineMd(h2[1]) })
      i += 1
      continue
    }
    const h3 = line.match(/^###+\s+(.+)$/)
    if (h3) {
      blocks.push({ type: 'h3', text: stripInlineMd(h3[1]) })
      i += 1
      continue
    }

    // Bullet list
    if (/^[-*•]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        const content = lines[i].trim().replace(/^[-*•]\s+/, '')
        const boldLead = content.match(/^\*\*(.+?)\*\*\s*(?:[-:\u2014]\s*)?(.*)$/)
        if (boldLead) {
          items.push({ lead: stripInlineMd(boldLead[1]), rest: stripInlineMd(boldLead[2]) })
        } else {
          items.push({ lead: '', rest: stripInlineMd(content) })
        }
        i += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const content = lines[i].trim().replace(/^\d+\.\s+/, '')
        const boldLead = content.match(/^\*\*(.+?)\*\*\s*(?:[-:\u2014]\s*)?(.*)$/)
        if (boldLead) {
          items.push({ lead: stripInlineMd(boldLead[1]), rest: stripInlineMd(boldLead[2]) })
        } else {
          items.push({ lead: '', rest: stripInlineMd(content) })
        }
        i += 1
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    // Bold lead line ("**Label:** text" or "**Label**")
    const boldLine = line.match(/^\*\*(.+?)\*\*\s*(.*)$/)
    if (boldLine) {
      blocks.push({
        type: 'lead',
        lead: stripInlineMd(boldLine[1]),
        rest: stripInlineMd(boldLine[2]),
      })
      i += 1
      continue
    }

    blocks.push({ type: 'p', text: stripInlineMd(line) })
    i += 1
  }

  return blocks
}

export const ORIGINAL_REF_SECTIONS = (() => {
  const result = {}
  const positions = ORIGINAL_REF_LIST.map((item) => ({
    ...item,
    idx: courseSource.indexOf(item.marker),
  })).filter((item) => item.idx >= 0)

  for (let i = 0; i < positions.length; i += 1) {
    const cur = positions[i]
    const nextIdx = i + 1 < positions.length ? positions[i + 1].idx : courseSource.length
    const chunk = courseSource.slice(cur.idx, nextIdx)
    result[cur.id] = {
      ...cur,
      blocks: parseReferenceMarkdown(chunk),
    }
  }
  return result
})()

export const SLANG_PDF_CATEGORIES = [
  { id: 'positive', kicker: 'POSITIVE', title: 'Positive' },
  { id: 'negative', kicker: 'NEGATIVE', title: 'Negative' },
  { id: 'social', kicker: 'SOCIAL', title: 'Social' },
  { id: 'intensifiers', kicker: 'INTENSIFIERS', title: 'Intensifiers' },
  { id: 'internet', kicker: 'INTERNET', title: 'Internet' },
  { id: 'money', kicker: 'MONEY', title: 'Money' },
  { id: 'emotions', kicker: 'EMOTIONS', title: 'Emotions' },
  { id: 'classic', kicker: 'CLASSIC', title: 'Classic' },
  { id: 'phrases', kicker: 'PHRASES', title: 'Phrases' },
  { id: 'regional', kicker: 'REGIONAL', title: 'Regional' },
]

export const ADULT_PDF_GROUPS = [
  { level: 'medium', kicker: 'STRONG CASUAL / CRUDE', title: 'Strong casual / crude' },
  { level: 'severe', kicker: 'HIGH-RISK / LOADED', title: 'High-risk / loaded' },
  { level: 'mild', kicker: 'CASUAL ADULT', title: 'Casual adult' },
  { level: 'strong', kicker: 'EXPLICIT ADULT', title: 'Explicit adult' },
]
