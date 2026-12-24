// Part 3 Spoken Formulas (Lessons 15-21): Reading Subtext, Diplomacy & Tone
import type { SpokenFormula } from '../types'

export const PART_03_FORMULAS: Record<string, SpokenFormula[]> = {
  '15': [
    {
      id: 'b15-f1',
      cueId: 'b15-f1',
      situation: 'Check the real decision when someone uses polite workplace softening',
      segments: [
        { kind: 'fixed', text: 'Just to ' },
        { kind: 'fixed', text: 'check my read: ', stress: true },
        { kind: 'fixed', text: 'are we ' },
        { kind: 'slot', slotId: 'action' },
        { kind: 'fixed', text: ' for now?' },
      ],
      slots: [
        { id: 'action', label: 'implied decision', options: ['holding the rewards page until Q4', 'pausing the new add-on', 'cutting the extra tier'] },
      ],
      mouthCue: 'Calm, neutral pitch / short pause right after "check my READ:".',
    },
    {
      id: 'b15-f2',
      cueId: 'b15-f2',
      situation: 'Pin down a real date when someone says "let\'s circle back later"',
      segments: [
        { kind: 'fixed', text: 'When you say ' },
        { kind: 'fixed', text: 'circle back later, ', stress: true },
        { kind: 'fixed', text: 'should we put a check-in on ' },
        { kind: 'slot', slotId: 'date' },
        { kind: 'fixed', text: ', or close it out?' },
      ],
      slots: [
        { id: 'date', label: 'review point', options: ['the Q4 calendar', 'next Thursday', 'next month\'s review'] },
      ],
      mouthCue: 'Light, practical curiosity / avoid sounding defensive on "close it out".',
    },
  ],
  '16': [
    {
      id: 'b16-f1',
      cueId: 'b16-f1',
      situation: 'Point pushback at the work item rather than the person',
      segments: [
        { kind: 'fixed', text: 'The current ' },
        { kind: 'slot', slotId: 'artifact' },
        { kind: 'fixed', text: ' has ' },
        { kind: 'fixed', text: 'one gap ', stress: true },
        { kind: 'fixed', text: 'on ' },
        { kind: 'slot', slotId: 'issue' },
        { kind: 'fixed', text: ' we should clear up first.' },
      ],
      slots: [
        { id: 'artifact', label: 'work item', options: ['client deck', 'rollout plan', 'pricing sheet'] },
        { id: 'issue', label: 'specific gap', options: ['refund timing', 'weekend coverage', 'billing terms'] },
      ],
      mouthCue: 'Keep "The current client deck" calm and neutral / stress ONE gap.',
    },
    {
      id: 'b16-f2',
      cueId: 'b16-f2',
      situation: 'Drop softeners right away when sign-off, pricing, or legal rules are at risk',
      segments: [
        { kind: 'fixed', text: 'Please ' },
        { kind: 'fixed', text: 'hold off: ', stress: true },
        { kind: 'slot', slotId: 'gate' },
        { kind: 'fixed', text: ' has ' },
        { kind: 'fixed', text: 'not signed off yet, ', stress: true },
        { kind: 'fixed', text: 'so we can\'t send this out.' },
      ],
      slots: [
        { id: 'gate', label: 'approver', options: ['Finance', 'Legal', 'our director'] },
      ],
      mouthCue: 'Firm, clear beat after "HOLD off:" / steady downward tone on "NOT signed off yet".',
    },
  ],
  '17': [
    {
      id: 'b17-f1',
      cueId: 'b17-f1',
      situation: 'Say a clear "no" warmly without sounding harsh or vague',
      segments: [
        { kind: 'fixed', text: 'We ' },
        { kind: 'fixed', text: 'can\'t hit ', stress: true },
        { kind: 'slot', slotId: 'old' },
        { kind: 'fixed', text: ' cleanly. The ' },
        { kind: 'fixed', text: 'earliest realistic date ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'next' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'old', label: 'requested date', options: ['Friday', 'May 1st', 'next Tuesday'] },
        { id: 'next', label: 'realistic date', options: ['Tuesday at noon', 'next Thursday', 'May 14th'] },
      ],
      mouthCue: 'Do not soften "can\'t hit" into "might be tough" / offer the real date warmly.',
    },
    {
      id: 'b17-f2',
      cueId: 'b17-f2',
      situation: 'Check unspoken hesitation when a coworker says "that might be tight"',
      segments: [
        { kind: 'fixed', text: 'When you say ' },
        { kind: 'fixed', text: 'it\'s tight, ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'date' },
        { kind: 'fixed', text: ' still doable, or should we push it out?' },
      ],
      slots: [
        { id: 'date', label: 'deadline', options: ['Friday', 'next week', 'the end of the month'] },
      ],
      mouthCue: 'Warm, helpful tone so it feels completely safe to say "let\'s push it out".',
    },
  ],
  '18': [
    {
      id: 'b18-f1',
      cueId: 'b18-f1',
      situation: 'Defuse tension calmly instead of writing "Per my last email"',
      segments: [
        { kind: 'fixed', text: 'Sharing ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' again here for ' },
        { kind: 'fixed', text: 'quick reference. ', stress: true },
        { kind: 'fixed', text: 'Let me know if anything looks off.' },
      ],
      slots: [
        { id: 'item', label: 'file or fact', options: ['Tuesday\'s quote', 'the signed agreement', 'the Q2 customer sheet'] },
      ],
      mouthCue: 'Keep your voice completely cool and factual / zero edge on "again here".',
    },
    {
      id: 'b18-f2',
      cueId: 'b18-f2',
      situation: 'Move a tense written thread onto a calm 5-minute live call',
      segments: [
        { kind: 'fixed', text: 'Got ' },
        { kind: 'fixed', text: 'five minutes ', stress: true },
        { kind: 'fixed', text: 'to touch base live? Tone gets lost fast over ' },
        { kind: 'slot', slotId: 'channel' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'channel', label: 'channel', options: ['email', 'team chat', 'doc comments'] },
      ],
      mouthCue: 'Friendly, relaxed rhythm / link "Got five" smoothly into "touch base live?".',
    },
  ],
  '19': [
    {
      id: 'b19-f1',
      cueId: 'b19-f1',
      situation: 'Turn an overloaded manager ask into a clear priority choice',
      segments: [
        { kind: 'fixed', text: 'I can finish ' },
        { kind: 'slot', slotId: 'a' },
        { kind: 'fixed', text: ' or ' },
        { kind: 'slot', slotId: 'b' },
        { kind: 'fixed', text: ' by Friday, ' },
        { kind: 'fixed', text: 'not both. ', stress: true },
        { kind: 'fixed', text: 'Which takes priority?' },
      ],
      slots: [
        { id: 'a', label: 'task A', options: ['the client deck', 'the B2C release', 'the pricing review'] },
        { id: 'b', label: 'task B', options: ['the Q3 forecast', 'the onboarding guide', 'the vendor review'] },
      ],
      mouthCue: 'Calm, matter-of-fact beat on "NOT both" / open question on "WHICH takes pri-OR-i-ty?".',
    },
    {
      id: 'b19-f2',
      cueId: 'b19-f2',
      situation: 'Name the schedule tradeoff clearly right away',
      segments: [
        { kind: 'fixed', text: 'If I take on ' },
        { kind: 'slot', slotId: 'urgent' },
        { kind: 'fixed', text: ' first, ' },
        { kind: 'slot', slotId: 'other' },
        { kind: 'fixed', text: ' moves to ' },
        { kind: 'fixed', text: 'Tuesday. ', stress: true },
        { kind: 'fixed', text: 'Does that work?' },
      ],
      slots: [
        { id: 'urgent', label: 'new urgent ask', options: ['the client deck', 'this billing fix', 'the budget review'] },
        { id: 'other', label: 'shifted task', options: ['the B2C rollout', 'the help-center update', 'onboarding prep'] },
      ],
      mouthCue: 'Steady neutral pitch / never sound guilty for having finite hours.',
    },
  ],
  '20': [
    {
      id: 'b20-f1',
      cueId: 'b20-f1',
      situation: 'Turn fast office lingo into one clean plain-English action',
      segments: [
        { kind: 'fixed', text: 'Just to keep it ' },
        { kind: 'fixed', text: 'concrete: ', stress: true },
        { kind: 'fixed', text: 'we\'re focusing on ' },
        { kind: 'slot', slotId: 'focus' },
        { kind: 'fixed', text: ' first, right?' },
      ],
      slots: [
        { id: 'focus', label: 'concrete priority', options: ['our top three client accounts', 'cutting signup time', 'weekend customer support'] },
      ],
      mouthCue: 'Light pause after "con-CRETE:" / keep the phrase crisp and easy to follow.',
    },
    {
      id: 'b20-f2',
      cueId: 'b20-f2',
      situation: 'Flag a firm meeting cutoff cleanly before time runs out',
      segments: [
        { kind: 'fixed', text: 'Quick heads-up: I have a ' },
        { kind: 'fixed', text: 'hard stop ', stress: true },
        { kind: 'fixed', text: 'at ' },
        { kind: 'slot', slotId: 'time' },
        { kind: 'fixed', text: ', so let\'s wrap up next steps five minutes early.' },
      ],
      slots: [
        { id: 'time', label: 'cutoff time', options: ['three', 'the half hour', 'noon'] },
      ],
      mouthCue: 'Stress HARD stop / smooth, unhurried pace through "wrap up next steps".',
    },
  ],
  '21': [
    {
      id: 'b21-f1',
      cueId: 'b21-f1',
      situation: 'Give a warm, casual peer update without sounding blunt or stiff',
      segments: [
        { kind: 'fixed', text: 'Hey ' },
        { kind: 'slot', slotId: 'name' },
        { kind: 'fixed', text: ', ' },
        { kind: 'fixed', text: 'quick heads-up: ', stress: true },
        { kind: 'slot', slotId: 'update' },
        { kind: 'fixed', text: '. Mind adjusting on your end?' },
      ],
      slots: [
        { id: 'name', label: 'teammate', options: ['Hannah', 'Alex', 'Daniel'] },
        { id: 'update', label: 'schedule shift', options: ['the launch moved to Thursday', 'our review shifted to 3 p.m.', 'the client deck is ready for comments'] },
      ],
      mouthCue: 'Warm, relaxed cadence / light lift on "Mind adjusting on your end?".',
    },
    {
      id: 'b21-f2',
      cueId: 'b21-f2',
      situation: 'Give a calm, polite client update without stiff textbook over-apologizing',
      segments: [
        { kind: 'fixed', text: 'Thanks for your ' },
        { kind: 'fixed', text: 'patience. ', stress: true },
        { kind: 'fixed', text: 'We\'re shifting ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' to ' },
        { kind: 'slot', slotId: 'day' },
        { kind: 'fixed', text: ', and I\'ll follow up the afternoon before.' },
      ],
      slots: [
        { id: 'item', label: 'deliverable', options: ['your account rollout', 'the onboarding call', 'the updated proposal'] },
        { id: 'day', label: 'new timing', options: ['Thursday morning', 'Monday at 10 a.m.', 'next Tuesday'] },
      ],
      mouthCue: 'Steady, reassuring tone / clean drop on "PA-tience." before the new date.',
    },
  ],
}
