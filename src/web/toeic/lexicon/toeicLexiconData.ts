// Prototype data for Artico TOEIC Lexicon: Decision-First Annotated Cards + Workplace Micro-Scene + Worksheet.
// Strictly uses clean TypeScript interfaces matching Artico Essential Grammar's visual semantics.

export type SemanticTone = 'a' | 'b'

export interface AnnotatedPart {
  text: string
  tone?: SemanticTone
  arrow?: string
  align?: 'left' | 'center' | 'right'
  pos?: 'top' | 'bottom'
}

export interface HeroSentence {
  audioId: string
  accent: 'US' | 'UK' | 'CA' | 'AU'
  parts: AnnotatedPart[]
}

export interface DecisionChoice {
  id: string
  label: string
  isCorrect: boolean
  feedback: string
}

export interface MultiSenseRow {
  word: string
  senseA: string
  senseB: string
}

export interface DialogueLine {
  speaker: 'A' | 'B'
  audioId: string
  accent: 'US' | 'UK' | 'CA' | 'AU'
  parts: AnnotatedPart[]
}

export interface NoticeSnippet {
  from: string
  subject: string
  parts: AnnotatedPart[]
}

export interface LexiconCard {
  id: string
  number: number
  patternTag: string
  termA: { text: string; pos?: string; audioId: string }
  termB: { text: string; pos?: string; audioId: string }
  decision: {
    audioId: string
    accent: 'US' | 'UK' | 'CA' | 'AU'
    line: string
    question: string
    showRightHalfVisual?: boolean
    choices: [DecisionChoice, DecisionChoice]
  }
  explain: string
  heroes: [HeroSentence, HeroSentence]
  visual:
    | { kind: 'diptych'; src: string; alt: string; labelA: string; labelB: string }
    | { kind: 'pipeline' }
    | { kind: 'timeline' }
    | { kind: 'table'; caption: string; headers: [string, string, string]; rows: MultiSenseRow[] }
  note: {
    parts: Array<{ text: string; underline?: boolean; tone?: SemanticTone }>
  }
  dialogue?: DialogueLine[]
  notice?: NoticeSnippet
}

export interface SceneToken {
  text: string
  entryId?: string
}

export interface SceneLexiconEntry {
  id: string
  term: string
  pos: string
  meaning: string
  commonUse: string
  watchFor: string
  spokenText: string
}

export interface SlashTrapItem {
  id: string
  before: string
  options: [string, string]
  correct: string
  after: string
  why: string
}

export interface ListenTrapItem {
  id: string
  audioId: string
  accent: 'UK' | 'AU'
  question: string
  options: [string, string]
  correct: string
  transcript: AnnotatedPart[]
  why: string
}

export interface ConfusableCheckItem {
  id: string
  promptBefore: string
  options: [string, string]
  correct: string
  promptAfter: string
  contrastNote: string
}

export const LEXICON_CHAPTER_META = {
  id: '01',
  title: 'When a Plan Shifts',
  subtitle: 'Five words that flip a date, status, action, or limit on TOEIC, plus one real workplace notice.',
  recap: [
    { lead: 'postpone vs cancel', summary: 'Any new date or later time means postponed, never canceled.' },
    { lead: 'submit vs approve', summary: 'Sending a form starts review; payment or booking is not confirmed until approved.' },
    { lead: 'put on vs be wearing', summary: 'In photos, putting on is mid-action; wearing is an item already on.' },
    { lead: 'address (v) vs address (n)', summary: 'After a subject and before an issue, address means deal with, not a street.' },
    { lead: 'no later than vs no earlier than', summary: 'No later than caps the deadline; no earlier than sets the earliest entry time.' },
  ],
} as const

export const LEXICON_CARDS: LexiconCard[] = [
  {
    id: 'postpone-cancel',
    number: 1,
    patternTag: 'Schedule shift',
    termA: { text: 'postpone', pos: 'v', audioId: 'c1-w1' },
    termB: { text: 'cancel', pos: 'v', audioId: 'c1-w2' },
    decision: {
      audioId: 'c1-prompt',
      accent: 'UK',
      line: 'The awards ceremony has been postponed until May.',
      question: 'Will the ceremony still happen?',
      choices: [
        {
          id: 'yes',
          label: 'Yes, at a later date',
          isCorrect: true,
          feedback: 'Right. Postponed moves the event forward to May instead of calling it off.',
        },
        {
          id: 'no',
          label: 'No, it was called off',
          isCorrect: false,
          feedback: 'Careful. That is the classic trap: postponed means moved to later, not canceled.',
        },
      ],
    },
    explain: 'Use postpone when an event moves to a later time. Use cancel when it will not happen at all.',
    heroes: [
      {
        audioId: 'c1-prompt',
        accent: 'UK',
        parts: [
          { text: 'The awards ceremony has been ' },
          { text: 'postponed', tone: 'a', arrow: 'moved to later', align: 'right', pos: 'bottom' },
          { text: ' ' },
          { text: 'until May', tone: 'a', arrow: 'new date exists', align: 'left', pos: 'top' },
          { text: '.' },
        ],
      },
      {
        audioId: 'c1-h2',
        accent: 'CA',
        parts: [
          { text: 'The outdoor tour was ' },
          { text: 'canceled', tone: 'b', arrow: 'called off completely', align: 'right', pos: 'bottom' },
          { text: ' due to heavy rain.' },
        ],
      },
    ],
    visual: {
      kind: 'diptych',
      src: '/assets/toeic-lexicon/postpone-cancel.jpg',
      alt: 'Calendar moving a marked date forward versus crossing out a date',
      labelA: 'postpone',
      labelB: 'cancel',
    },
    note: {
      parts: [
        { text: 'If a speaker or email gives a ' },
        { text: 'new date or later time', underline: true, tone: 'a' },
        { text: ', the event is postponed or rescheduled, ' },
        { text: 'never canceled', underline: true, tone: 'b' },
        { text: '.' },
      ],
    },
    dialogue: [
      {
        speaker: 'A',
        audioId: 'c1-d1',
        accent: 'AU',
        parts: [
          { text: 'Did they ' },
          { text: 'cancel', tone: 'b' },
          { text: " Friday's awards ceremony?" },
        ],
      },
      {
        speaker: 'B',
        audioId: 'c1-d2',
        accent: 'US',
        parts: [
          { text: 'No, they ' },
          { text: 'postponed', tone: 'a' },
          { text: ' it until the second week of May.' },
        ],
      },
    ],
  },
  {
    id: 'submit-approve',
    number: 2,
    patternTag: 'Status chain',
    termA: { text: 'submit', pos: 'v', audioId: 'c2-w1' },
    termB: { text: 'approve', pos: 'v', audioId: 'c2-w2' },
    decision: {
      audioId: 'c2-prompt',
      accent: 'AU',
      line: 'I submitted my expense report this morning.',
      question: 'Has the speaker been paid back yet?',
      choices: [
        {
          id: 'not-yet',
          label: 'Not yet, still pending',
          isCorrect: true,
          feedback: 'Exact. Submitting only sends the form in. Approval and reimbursement come later.',
        },
        {
          id: 'yes-paid',
          label: 'Yes, it was reimbursed',
          isCorrect: false,
          feedback: 'Not yet. In TOEIC emails, sending a request never proves it was approved or paid.',
        },
      ],
    },
    explain: 'To submit is only to turn something in for review. Nothing is confirmed or paid until someone approves it.',
    heroes: [
      {
        audioId: 'c2-prompt',
        accent: 'AU',
        parts: [
          { text: 'I ' },
          { text: 'submitted', tone: 'a', arrow: 'sent in for review', align: 'right', pos: 'bottom' },
          { text: ' my expense report this morning.' },
        ],
      },
      {
        audioId: 'c2-h2',
        accent: 'US',
        parts: [
          { text: 'Accounting ' },
          { text: 'approved', tone: 'b', arrow: 'officially accepted', align: 'right', pos: 'bottom' },
          { text: ' the claim and will ' },
          { text: 'reimburse', tone: 'b', arrow: 'pay back spent money', align: 'left', pos: 'top' },
          { text: ' you Friday.' },
        ],
      },
    ],
    visual: { kind: 'pipeline' },
    note: {
      parts: [
        { text: 'Words like ' },
        { text: 'submit, apply, and request', underline: true, tone: 'a' },
        { text: ' only start the chain. Check the second email to see whether ' },
        { text: 'approval or payment', underline: true, tone: 'b' },
        { text: ' actually happened.' },
      ],
    },
    notice: {
      from: 'Finance Office · Travel Claims',
      subject: 'Expense reimbursement timeline',
      parts: [
        { text: 'Once your ' },
        { text: 'submitted', tone: 'a' },
        { text: ' receipts are ' },
        { text: 'approved', tone: 'b' },
        { text: ', funds are transferred to your account within five business days.' },
      ],
    },
  },
  {
    id: 'puton-wearing',
    number: 3,
    patternTag: 'Photo state',
    termA: { text: 'put on', pos: 'phrasal v', audioId: 'c3-w1' },
    termB: { text: 'be wearing', pos: 'v phrase', audioId: 'c3-w2' },
    decision: {
      audioId: 'c3-h2',
      accent: 'UK',
      line: 'Look at the technician in the picture.',
      question: 'Which statement fits this photograph?',
      showRightHalfVisual: true,
      choices: [
        {
          id: 'put-on',
          label: 'The technician is putting on gloves.',
          isCorrect: false,
          feedback: 'Part 1 trap. Putting on describes the moment of pulling gloves on; here they are already on.',
        },
        {
          id: 'wearing',
          label: 'The technician is wearing gloves.',
          isCorrect: true,
          feedback: 'Spot on. The gloves are already on while holding the clipboard, so wearing is the right state.',
        },
      ],
    },
    explain: 'Use put on for the visible motion of dressing. Use be wearing when the clothing or gear is already on.',
    heroes: [
      {
        audioId: 'c3-prompt',
        accent: 'CA',
        parts: [
          { text: 'A technician is ' },
          { text: 'putting on', tone: 'a', arrow: 'pulling on right now', align: 'right', pos: 'bottom' },
          { text: ' protective gloves.' },
        ],
      },
      {
        audioId: 'c3-h2',
        accent: 'UK',
        parts: [
          { text: 'The technician is ' },
          { text: 'wearing', tone: 'b', arrow: 'already on', align: 'right', pos: 'bottom' },
          { text: ' protective gloves while checking the clipboard.' },
        ],
      },
    ],
    visual: {
      kind: 'diptych',
      src: '/assets/toeic-lexicon/puton-wearing.jpg',
      alt: 'Technician pulling on a work glove versus already wearing gloves while holding a clipboard',
      labelA: 'putting on (action)',
      labelB: 'wearing (state)',
    },
    note: {
      parts: [
        { text: 'In Part 1 photos, an action verb like ' },
        { text: 'putting on', underline: true, tone: 'a' },
        { text: ' is wrong if the person ' },
        { text: 'already has the item on', underline: true, tone: 'b' },
        { text: '. Same rule for trying on vs wearing.' },
      ],
    },
  },
  {
    id: 'address-senses',
    number: 4,
    patternTag: 'Two senses',
    termA: { text: 'address', pos: 'v', audioId: 'c4-w1' },
    termB: { text: 'address', pos: 'n', audioId: 'c4-w2' },
    decision: {
      audioId: 'c4-prompt',
      accent: 'US',
      line: 'The revised procedure addresses staff concerns about parking.',
      question: 'What does addresses mean here?',
      choices: [
        {
          id: 'street',
          label: 'Lists a street location',
          isCorrect: false,
          feedback: 'Look at the words right after it: staff concerns. As a verb, address means deal with.',
        },
        {
          id: 'solve',
          label: 'Deals with an issue',
          isCorrect: true,
          feedback: 'Right. In workplace memos and meetings, verb address means respond to or fix a concern.',
        },
      ],
    },
    explain: 'As a verb before a problem or question, address means handle or respond to it. As a noun, it is a location.',
    heroes: [
      {
        audioId: 'c4-prompt',
        accent: 'US',
        parts: [
          { text: 'The revised procedure ' },
          { text: 'addresses', tone: 'a', arrow: 'deals with', align: 'right', pos: 'bottom' },
          { text: ' ' },
          { text: 'staff concerns', tone: 'a', arrow: 'issue = verb sense', align: 'left', pos: 'top' },
          { text: ' about parking.' },
        ],
      },
      {
        audioId: 'c4-h2',
        accent: 'CA',
        parts: [
          { text: 'Please confirm your ' },
          { text: 'billing address', tone: 'b', arrow: 'mailing location', align: 'right', pos: 'bottom' },
          { text: ' before dispatch.' },
        ],
      },
    ],
    visual: {
      kind: 'table',
      caption: 'Three high-transfer words with two TOEIC meanings',
      headers: ['Word', 'Workplace sense', 'Everyday sense'],
      rows: [
        { word: 'address', senseA: 'deal with an issue (v)', senseB: 'street or email location (n)' },
        { word: 'charge', senseA: 'a fee or price (n / v)', senseB: 'in charge of = responsible' },
        { word: 'outlet', senseA: 'discount retail store', senseB: 'wall electrical socket' },
      ],
    },
    note: {
      parts: [
        { text: 'Check the ' },
        { text: 'word right after it', underline: true, tone: 'a' },
        { text: ': address + concern / issue / audience is a verb; ' },
        { text: 'billing / shipping address', underline: true, tone: 'b' },
        { text: ' is a location.' },
      ],
    },
  },
  {
    id: 'later-earlier',
    number: 5,
    patternTag: 'Limit & time',
    termA: { text: 'no later than', pos: 'phrase', audioId: 'c5-w1' },
    termB: { text: 'no earlier than', pos: 'phrase', audioId: 'c5-w2' },
    decision: {
      audioId: 'c5-prompt',
      accent: 'UK',
      line: 'Passengers may enter the lounge no earlier than 8 a.m.',
      question: 'Can a passenger walk in at 7:45 a.m.?',
      choices: [
        {
          id: 'yes',
          label: 'Yes, before 8 is fine',
          isCorrect: false,
          feedback: 'Read the word after no: no earlier than 8 means you must wait until 8 a.m. or after.',
        },
        {
          id: 'no',
          label: 'No, entry starts at 8 a.m.',
          isCorrect: true,
          feedback: 'Correct. 8 a.m. is the opening gate, not a deadline to arrive before.',
        },
      ],
    },
    explain: 'No later than sets the final cutoff time. No earlier than sets the earliest moment access opens.',
    heroes: [
      {
        audioId: 'c5-h1',
        accent: 'AU',
        parts: [
          { text: 'Submit your time sheet ' },
          { text: 'no later than', tone: 'a', arrow: 'at or before 12:00', align: 'right', pos: 'bottom' },
          { text: ' noon tomorrow.' },
        ],
      },
      {
        audioId: 'c5-prompt',
        accent: 'UK',
        parts: [
          { text: 'Passengers may enter the lounge ' },
          { text: 'no earlier than', tone: 'b', arrow: 'at or after 8:00', align: 'right', pos: 'bottom' },
          { text: ' 8 a.m.' },
        ],
      },
    ],
    visual: { kind: 'timeline' },
    note: {
      parts: [
        { text: 'Do not skim past ' },
        { text: 'later vs earlier', underline: true, tone: 'a' },
        { text: '. Under time pressure, many readers see "no ... than 8 a.m." and wrongly treat it as a ' },
        { text: 'before-8 deadline', underline: true, tone: 'b' },
        { text: '.' },
      ],
    },
  },
]

export const SCENE_LEXICON_ENTRIES: Record<string, SceneLexiconEntry> = {
  effective: {
    id: 'effective',
    term: 'effective',
    pos: 'adj',
    meaning: 'starting to apply from a specific date',
    commonUse: 'effective Monday / effective July 15',
    watchFor: 'Does not mean efficient. Old rules still apply before that date.',
    spokenText: 'The revised delivery rules are effective July 15.',
  },
  outOfService: {
    id: 'outOfService',
    term: 'out of service',
    pos: 'phrase',
    meaning: 'temporarily not operating',
    commonUse: 'elevator is out of service',
    watchFor: 'Temporary closure or repair, not permanently removed.',
    spokenText: 'The north loading lift will be out of service until Thursday.',
  },
  designatedArea: {
    id: 'designatedArea',
    term: 'designated area',
    pos: 'n phrase',
    meaning: 'space specifically assigned for one purpose',
    commonUse: 'park in the designated area',
    watchFor: 'Means the assigned zone only, not any empty spot.',
    spokenText: 'Drivers must unload in the designated area by the east gate.',
  },
  uponArrival: {
    id: 'uponArrival',
    term: 'upon arrival',
    pos: 'phrase',
    meaning: 'right when you arrive',
    commonUse: 'check in upon arrival',
    watchFor: 'Happens at check-in, not before departure or after finishing.',
    spokenText: 'Please check in at security upon arrival.',
  },
  complimentary: {
    id: 'complimentary',
    term: 'complimentary',
    pos: 'adj',
    meaning: 'provided free of charge',
    commonUse: 'complimentary shuttle / pass',
    watchFor: 'Do not confuse with complementary (goes well with something).',
    spokenText: 'Visitors receive a complimentary temporary parking pass.',
  },
  within: {
    id: 'within',
    term: 'within',
    pos: 'prep',
    meaning: 'before the end of a stated time window',
    commonUse: 'within three business days',
    watchFor: 'No more than three days, not guaranteed to take exactly three.',
    spokenText: 'Replacement passes arrive within two business days.',
  },
  businessDays: {
    id: 'businessDays',
    term: 'business days',
    pos: 'n phrase',
    meaning: 'regular working days (usually Monday to Friday)',
    commonUse: 'two business days of receipt',
    watchFor: 'Weekends and public holidays usually do not count.',
    spokenText: 'Allow two business days for processing.',
  },
  forYourRecords: {
    id: 'forYourRecords',
    term: 'for your records',
    pos: 'phrase',
    meaning: 'to keep as your own copy or proof',
    commonUse: 'keep this receipt for your records',
    watchFor: 'Not asking you to sign or send a reply back.',
    spokenText: 'Please keep this notice for your records.',
  },
}

export const WORKPLACE_MICRO_SCENE = {
  from: 'Operations Desk · Harbor Logistics',
  date: 'July 12',
  subject: 'Revised Delivery & Facility Access',
  paragraphs: [
    [
      { text: 'Please note that our revised loading rules are ' },
      { text: 'effective', entryId: 'effective' },
      { text: ' July 15. Because the north freight lift is ' },
      { text: 'out of service', entryId: 'outOfService' },
      { text: ' for inspection, couriers must use the ' },
      { text: 'designated area', entryId: 'designatedArea' },
      { text: ' at the east entrance.' },
    ],
    [
      { text: 'Visiting drivers should collect a ' },
      { text: 'complimentary', entryId: 'complimentary' },
      { text: ' badge from reception ' },
      { text: 'upon arrival', entryId: 'uponArrival' },
      { text: '. Updated gate permits are issued ' },
      { text: 'within', entryId: 'within' },
      { text: ' two ' },
      { text: 'business days', entryId: 'businessDays' },
      { text: '. Keep this confirmation ' },
      { text: 'for your records', entryId: 'forYourRecords' },
      { text: '.' },
    ],
  ] as SceneToken[][],
}

export const SLASH_TRAPS: SlashTrapItem[] = [
  {
    id: 'sl-1',
    before: 'Because the keynote speaker missed her flight, the talk was ',
    options: ['postponed', 'canceled'],
    correct: 'postponed',
    after: ' until 3 p.m.',
    why: 'A new time (3 p.m.) is stated, so the talk moved later rather than being canceled.',
  },
  {
    id: 'sl-2',
    before: 'Our supervisor ',
    options: ['submitted', 'approved'],
    correct: 'approved',
    after: ' the repair quote, so the technician can begin tomorrow.',
    why: 'Work can begin only after approval, not just submission.',
  },
  {
    id: 'sl-3',
    before: 'The updated training manual ',
    options: ['addresses', 'relocates'],
    correct: 'addresses',
    after: ' the most frequent questions from new hires.',
    why: 'Address + questions means respond to or cover those questions.',
  },
  {
    id: 'sl-4',
    before: 'All grant applications must reach our office ',
    options: ['no later than', 'no earlier than'],
    correct: 'no later than',
    after: ' Friday at 5 p.m.',
    why: 'Friday at 5 p.m. is the submission deadline (at or before).',
  },
]

export const LISTEN_TRAPS: ListenTrapItem[] = [
  {
    id: 'lt-1',
    audioId: 'ws-listen-1',
    accent: 'AU',
    question: 'What happened to the regional budget review?',
    options: ['It moved to next Thursday.', 'It was called off completely.'],
    correct: 'It moved to next Thursday.',
    transcript: [
      { text: 'The regional budget review has been ' },
      { text: 'postponed', tone: 'a' },
      { text: ' until next Thursday afternoon.' },
    ],
    why: 'Postponed until next Thursday tells you the meeting is still happening on a new day.',
  },
  {
    id: 'lt-2',
    audioId: 'ws-listen-2',
    accent: 'UK',
    question: 'Can a truck enter the loading dock at 5:30 a.m.?',
    options: ['No, it must wait until 6 a.m.', 'Yes, before 6 a.m. is required.'],
    correct: 'No, it must wait until 6 a.m.',
    transcript: [
      { text: 'Please note that delivery trucks may enter the loading dock ' },
      { text: 'no earlier than', tone: 'b' },
      { text: ' 6 a.m.' },
    ],
    why: 'No earlier than 6 a.m. sets 6:00 as the earliest allowed entry.',
  },
]

export const CONFUSABLE_CHECK: ConfusableCheckItem = {
  id: 'conf-1',
  promptBefore: 'Hotel guests receive a ',
  options: ['complimentary', 'complementary'],
  correct: 'complimentary',
  promptAfter: ' shuttle pass from the front desk upon arrival.',
  contrastNote:
    'You saw complimentary (free, spelled with an "i") in the notice above. Complementary (with an "e") means two things complete or match each other well.',
}
