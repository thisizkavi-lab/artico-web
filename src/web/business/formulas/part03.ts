// Part 3 Spoken Formulas (Lessons 15-21): Corporate Subtext & Global Teams
import type { SpokenFormula } from '../types'

export const PART_03_FORMULAS: Record<string, SpokenFormula[]> = {
  '15': [
    {
      id: 'b15-f1',
      cueId: 'b15-f1',
      situation: 'Check the real decision when someone uses polite corporate softening',
      segments: [
        { kind: 'fixed', text: 'Just to ' },
        { kind: 'fixed', text: 'check my read: ', stress: true },
        { kind: 'fixed', text: 'are we ' },
        { kind: 'slot', slotId: 'action' },
        { kind: 'fixed', text: ' for now?' },
      ],
      slots: [
        { id: 'action', label: 'implied decision', options: ['holding the redesign until Q4', 'pausing the new hire', 'dropping the extra tier'] },
      ],
      mouthCue: 'Calm, neutral pitch / pause right after "check my READ:".',
    },
    {
      id: 'b15-f2',
      cueId: 'b15-f2',
      situation: 'Pin down a real date when someone says "let\'s circle back later"',
      segments: [
        { kind: 'fixed', text: 'When you say ' },
        { kind: 'fixed', text: 'revisit later, ', stress: true },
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
      situation: 'Point critique at the document or plan rather than the person',
      segments: [
        { kind: 'fixed', text: 'The current ' },
        { kind: 'slot', slotId: 'artifact' },
        { kind: 'fixed', text: ' leaves ' },
        { kind: 'fixed', text: 'one gap ', stress: true },
        { kind: 'fixed', text: 'on ' },
        { kind: 'slot', slotId: 'issue' },
        { kind: 'fixed', text: ' we should close first.' },
      ],
      slots: [
        { id: 'artifact', label: 'work item', options: ['draft', 'rollout plan', 'pricing sheet'] },
        { id: 'issue', label: 'specific gap', options: ['compliance', 'weekend coverage', 'data privacy'] },
      ],
      mouthCue: 'Keep "The current draft" calm and neutral / stress ONE gap.',
    },
    {
      id: 'b16-f2',
      cueId: 'b16-f2',
      situation: 'Drop all softeners immediately when safety, legal, or hard gates are at risk',
      segments: [
        { kind: 'fixed', text: 'Please ' },
        { kind: 'fixed', text: 'pause: ', stress: true },
        { kind: 'slot', slotId: 'gate' },
        { kind: 'fixed', text: ' has ' },
        { kind: 'fixed', text: 'not passed yet, ', stress: true },
        { kind: 'fixed', text: 'so we cannot ship.' },
      ],
      slots: [
        { id: 'gate', label: 'required gate', options: ['the thermal test', 'security review', 'legal sign-off'] },
      ],
      mouthCue: 'Firm, clear pause after "PAUSE:" / clean downward tone on "NOT passed yet".',
    },
  ],
  '17': [
    {
      id: 'b17-f1',
      cueId: 'b17-f1',
      situation: 'Say a clear "no" respectfully without sounding harsh or vague',
      segments: [
        { kind: 'fixed', text: 'We ' },
        { kind: 'fixed', text: 'can\'t hit ', stress: true },
        { kind: 'slot', slotId: 'old' },
        { kind: 'fixed', text: ' safely. The ' },
        { kind: 'fixed', text: 'earliest realistic date ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'next' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'old', label: 'requested date', options: ['Friday', 'May 1st', 'next Tuesday'] },
        { id: 'next', label: 'realistic date', options: ['Wednesday the 14th', 'next Thursday', 'June 3rd'] },
      ],
      mouthCue: 'Do not soften "can\'t hit" into "might be difficult" / offer the real date warmly.',
    },
    {
      id: 'b17-f2',
      cueId: 'b17-f2',
      situation: 'Check unspoken hesitation when a high-context teammate says "that may be tricky"',
      segments: [
        { kind: 'fixed', text: 'When you say ' },
        { kind: 'fixed', text: 'it\'s tight, ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'date' },
        { kind: 'fixed', text: ' still doable, or should we move it?' },
      ],
      slots: [
        { id: 'date', label: 'deadline', options: ['Friday', 'next week', 'the end of the month'] },
      ],
      mouthCue: 'Warm, collaborative tone so it feels completely safe to say "we should move it".',
    },
  ],
  '18': [
    {
      id: 'b18-f1',
      cueId: 'b18-f1',
      situation: 'Defuse tension cleanly instead of saying "Per my last email"',
      segments: [
        { kind: 'fixed', text: 'Sharing ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' again here for ' },
        { kind: 'fixed', text: 'quick reference. ', stress: true },
        { kind: 'fixed', text: 'Let me know if anything looks off.' },
      ],
      slots: [
        { id: 'item', label: 'file or fact', options: ['Tuesday\'s quote', 'the signed PO', 'the Q2 sheet'] },
      ],
      mouthCue: 'Keep the voice completely cool and factual / zero edge on "again here".',
    },
    {
      id: 'b18-f2',
      cueId: 'b18-f2',
      situation: 'Move a tense written thread onto a calm 5-minute live call',
      segments: [
        { kind: 'fixed', text: 'Got ' },
        { kind: 'fixed', text: 'five minutes ', stress: true },
        { kind: 'fixed', text: 'to sync live? Tone gets lost fast over ' },
        { kind: 'slot', slotId: 'channel' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'channel', label: 'channel', options: ['email', 'chat', 'comments'] },
      ],
      mouthCue: 'Friendly, relaxed cadence / link "Got five" -> "Gaht-faiv".',
    },
  ],
  '19': [
    {
      id: 'b19-f1',
      cueId: 'b19-f1',
      situation: 'Push back upward on workload by handing the priority choice to your manager',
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
        { id: 'a', label: 'task A', options: ['the board deck', 'the security patch', 'the pricing audit'] },
        { id: 'b', label: 'task B', options: ['the client migration', 'the Q3 forecast', 'the vendor review'] },
      ],
      mouthCue: 'Calm, matter-of-fact beat on "NOT both" / open question on "WHICH takes pri-OR-i-ty?".',
    },
    {
      id: 'b19-f2',
      cueId: 'b19-f2',
      situation: 'Make the schedule tradeoff crystal clear right away',
      segments: [
        { kind: 'fixed', text: 'If ' },
        { kind: 'slot', slotId: 'urgent' },
        { kind: 'fixed', text: ' comes first, ' },
        { kind: 'slot', slotId: 'other' },
        { kind: 'fixed', text: ' moves to ' },
        { kind: 'fixed', text: 'Tuesday. ', stress: true },
        { kind: 'fixed', text: 'Does that work?' },
      ],
      slots: [
        { id: 'urgent', label: 'new urgent ask', options: ['the board deck', 'this client fix', 'the budget review'] },
        { id: 'other', label: 'shifted task', options: ['the rollout plan', 'the supplier brief', 'onboarding prep'] },
      ],
      mouthCue: 'Steady neutral pitch / never sound apologetic for having finite hours.',
    },
  ],
  '20': [
    {
      id: 'b20-f1',
      cueId: 'b20-f1',
      situation: 'Translate dense corporate lingo into one clean plain-English action',
      segments: [
        { kind: 'fixed', text: 'Just to keep it ' },
        { kind: 'fixed', text: 'concrete: ', stress: true },
        { kind: 'fixed', text: 'we\'re focusing on ' },
        { kind: 'slot', slotId: 'focus' },
        { kind: 'fixed', text: ' first, right?' },
      ],
      slots: [
        { id: 'focus', label: 'concrete priority', options: ['the top three accounts', 'cutting onboarding time', 'the Osaka warehouse'] },
      ],
      mouthCue: 'Pause lightly after "con-CRETE:" / keep the phrase crisp and simple.',
    },
    {
      id: 'b20-f2',
      cueId: 'b20-f2',
      situation: 'Flag a firm meeting exit cleanly before the hour runs out',
      segments: [
        { kind: 'fixed', text: 'Quick heads-up: I have a ' },
        { kind: 'fixed', text: 'hard stop ', stress: true },
        { kind: 'fixed', text: 'at ' },
        { kind: 'slot', slotId: 'time' },
        { kind: 'fixed', text: ', so let\'s lock next steps in the last five minutes.' },
      ],
      slots: [
        { id: 'time', label: 'cutoff time', options: ['three', 'the half hour', 'noon'] },
      ],
      mouthCue: 'Stress HARD stop / smooth, unhurried pace through "last five minutes".',
    },
  ],
  '21': [
    {
      id: 'b21-f1',
      cueId: 'b21-f1',
      situation: 'Verify a regional phrase ("table it", "not bad", "kindly revert") without guessing',
      segments: [
        { kind: 'fixed', text: 'Just checking: by ' },
        { kind: 'slot', slotId: 'phrase' },
        { kind: 'fixed', text: ', do you mean ' },
        { kind: 'fixed', text: 'discuss it now ', stress: true },
        { kind: 'fixed', text: 'or ' },
        { kind: 'fixed', text: 'hold it for later?', stress: true },
      ],
      slots: [
        { id: 'phrase', label: 'ambiguous phrase', options: ['"table the proposal"', '"park this for now"', '"revisit the brief"'] },
      ],
      mouthCue: 'Clear pitch contrast between "dis-CUSS it now" (up) and "HOLD it for la-ter" (down).',
    },
    {
      id: 'b21-f2',
      cueId: 'b21-f2',
      situation: 'Confirm whether UK understatement ("not bad" / "quite good") means approval',
      segments: [
        { kind: 'fixed', text: 'Glad it looks solid. Are we ' },
        { kind: 'fixed', text: 'good to proceed ', stress: true },
        { kind: 'fixed', text: 'with ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ', or would you like any changes?' },
      ],
      slots: [
        { id: 'item', label: 'next step', options: ['sending the quote', 'the final layout', 'booking the venue'] },
      ],
      mouthCue: 'Warm, relaxed cadence / link "good to" -> "good-ta".',
    },
  ],
}
