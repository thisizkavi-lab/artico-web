// Part 4 Spoken & Executive Formulas (Lessons 22-27): Executive Clarity & AI Hygiene
import type { SpokenFormula } from '../types'

export const PART_04_FORMULAS: Record<string, SpokenFormula[]> = {
  '22': [
    {
      id: 'b22-f1',
      cueId: 'b22-f1',
      situation: 'Open an executive email or verbal pitch with the conclusion first (BLUF)',
      segments: [
        { kind: 'fixed', text: 'Bottom line: we should ' },
        { kind: 'slot', slotId: 'rec' },
        { kind: 'fixed', text: ' to ' },
        { kind: 'fixed', text: 'save ', stress: true },
        { kind: 'slot', slotId: 'payoff' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'rec', label: 'recommendation', options: ['switch to Carrier B', 'add a night-shift queue', 'consolidate two tools'] },
        { id: 'payoff', label: 'clear payoff', options: ['$42k a year', '40% wait time', 'six hours a week'] },
      ],
      mouthCue: 'Short pause after "Bottom line:" / crisp emphasis on the recommendation and number.',
    },
    {
      id: 'b22-f2',
      cueId: 'b22-f2',
      situation: 'Group supporting evidence cleanly without walking through your research diary',
      segments: [
        { kind: 'fixed', text: 'Three reasons drive this: ' },
        { kind: 'slot', slotId: 'pillars' },
        { kind: 'fixed', text: '. Full numbers are in the ' },
        { kind: 'fixed', text: 'attached sheet.', stress: true },
      ],
      slots: [
        { id: 'pillars', label: 'three pillars', options: ['cost, speed, and reliability', 'margin, risk, and timing', 'quality, uptime, and support'] },
      ],
      mouthCue: 'Even rhythmic beats on the three items: ONE, TWO, and THREE.',
    },
  ],
  '23': [
    {
      id: 'b23-f1',
      cueId: 'b23-f1',
      situation: 'Frame a crisp one-page proposal around pain and a bounded pilot',
      segments: [
        { kind: 'fixed', text: 'Right now, ' },
        { kind: 'slot', slotId: 'pain' },
        { kind: 'fixed', text: '. We propose a ' },
        { kind: 'fixed', text: 'two-week pilot ', stress: true },
        { kind: 'fixed', text: 'for ' },
        { kind: 'slot', slotId: 'cost' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'pain', label: 'current problem', options: ['returns take four minutes each', 'manual triage misses 15% of alerts', 'onboarding takes three weeks'] },
        { id: 'cost', label: 'bounded cost', options: ['$600', 'two sites', 'ten accounts'] },
      ],
      mouthCue: 'Crisp drop on the pain / energetic clarity on "two-week PI-lot".',
    },
    {
      id: 'b23-f2',
      cueId: 'b23-f2',
      situation: 'Name the main risk honestly alongside your recommendation',
      segments: [
        { kind: 'fixed', text: 'The main risk is ' },
        { kind: 'slot', slotId: 'risk' },
        { kind: 'fixed', text: ', which we\'ll limit by ' },
        { kind: 'slot', slotId: 'mit' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'risk', label: 'risk', options: ['a two-week overlap', 'initial staff training', 'higher upfront setup'] },
        { id: 'mit', label: 'safeguard', options: ['keeping our current carrier at 20%', 'running a 1-hour kickoff', 'capping the pilot at two sites'] },
      ],
      mouthCue: 'Steady, transparent delivery / link "which we\'ll" -> "which-will".',
    },
  ],
  '24': [
    {
      id: 'b24-f1',
      cueId: 'b24-f1',
      situation: 'Brief a client calmly without leaking internal chaos',
      segments: [
        { kind: 'fixed', text: 'Quick update on ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ': ' },
        { kind: 'slot', slotId: 'impact' },
        { kind: 'fixed', text: ', and we\'ll ' },
        { kind: 'fixed', text: 'confirm final timing ', stress: true },
        { kind: 'fixed', text: 'by 2 p.m.' },
      ],
      slots: [
        { id: 'item', label: 'order/project', options: ['your Friday shipment', 'the dashboard update', 'your Q3 batch'] },
        { id: 'impact', label: 'clean fact', options: ['80 units ship today and 20 tomorrow', 'reports are live while exports finish tonight', 'phase one is ready and phase two follows Monday'] },
      ],
      mouthCue: 'Composed, steady cadence / pause cleanly after the colon.',
    },
    {
      id: 'b24-f2',
      cueId: 'b24-f2',
      situation: 'Give your manager the risk and what help you need in one breath',
      segments: [
        { kind: 'fixed', text: 'Risk flag: ' },
        { kind: 'slot', slotId: 'issue' },
        { kind: 'fixed', text: '. No help needed yet, unless ' },
        { kind: 'slot', slotId: 'trigger' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'issue', label: 'issue', options: ['printer downtime delayed 20 labels', 'customs asked for a second form', 'the staging build failed once'] },
        { id: 'trigger', label: 'escalation trigger', options: ['the backup unit misses noon', 'carrier cutoff shifts', 'we need weekend overtime'] },
      ],
      mouthCue: 'Crisp label "Risk flag:" / reassuring rhythm on "No help needed yet".',
    },
  ],
  '25': [
    {
      id: 'b25-f1',
      cueId: 'b25-f1',
      situation: 'Compress a long report into Status, Implication, and Ask',
      segments: [
        { kind: 'fixed', text: 'In short: ' },
        { kind: 'slot', slotId: 'status' },
        { kind: 'fixed', text: ', which means ' },
        { kind: 'slot', slotId: 'imp' },
        { kind: 'fixed', text: '. Next step is ' },
        { kind: 'fixed', text: 'approving the fix.', stress: true },
      ],
      slots: [
        { id: 'status', label: 'status', options: ['94% of hubs passed audit', 'trial sign-ups rose 12%', 'latency dropped to 80ms'] },
        { id: 'imp', label: 'implication', options: ['only Osaka needs rework', 'we need one more trainer', 'we can open EU traffic'] },
      ],
      mouthCue: 'Three crisp clauses / pause cleanly before "Next step is...".',
    },
    {
      id: 'b25-f2',
      cueId: 'b25-f2',
      situation: 'Separate a blocking doc comment from an optional polish suggestion',
      segments: [
        { kind: 'fixed', text: 'Optional polish on ' },
        { kind: 'slot', slotId: 'place' },
        { kind: 'fixed', text: ', not blocking. The ' },
        { kind: 'fixed', text: 'only must-fix ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'must' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'place', label: 'section', options: ['page two', 'the intro slide', 'the FAQ wording'] },
        { id: 'must', label: 'blocking fix', options: ['the pricing table total', 'the warranty disclaimer', 'the launch date'] },
      ],
      mouthCue: 'Light tone on "not blocking" / clear stress on "ON-ly must-FIX".',
    },
  ],
  '26': [
    {
      id: 'b26-f1',
      cueId: 'b26-f1',
      situation: 'Correct an AI meeting summary that invented a fake approval',
      segments: [
        { kind: 'fixed', text: 'Quick correction to the AI recap: ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' was ' },
        { kind: 'fixed', text: 'discussed, not approved. ', stress: true },
        { kind: 'fixed', text: 'Finance still needs to review it.' },
      ],
      slots: [
        { id: 'item', label: 'misstated item', options: ['the $40k add-on', 'the May launch date', 'adding two contractors'] },
      ],
      mouthCue: 'Sharp pitch contrast on "dis-CUSSED / NOT ap-PROVED".',
    },
    {
      id: 'b26-f2',
      cueId: 'b26-f2',
      situation: 'Disclose an AI-assisted draft clearly while owning the verification',
      segments: [
        { kind: 'fixed', text: 'I used AI for the ' },
        { kind: 'fixed', text: 'first pass, ', stress: true },
        { kind: 'fixed', text: 'and I\'ve ' },
        { kind: 'fixed', text: 'verified ', stress: true },
        { kind: 'slot', slotId: 'what' },
        { kind: 'fixed', text: ' directly.' },
      ],
      slots: [
        { id: 'what', label: 'checked facts', options: ['all numbers and dates', 'every contract clause', 'the customer quotes'] },
      ],
      mouthCue: 'Transparent and confident / stress FIRST pass and VER-i-fied.',
    },
  ],
  '27': [
    {
      id: 'b27-f1',
      cueId: 'b27-f1',
      situation: 'Ask cleanly for recording or AI-notetaker consent before starting a call',
      segments: [
        { kind: 'fixed', text: 'Before we start, is everyone ' },
        { kind: 'fixed', text: 'okay if we record ', stress: true },
        { kind: 'fixed', text: 'for ' },
        { kind: 'slot', slotId: 'reason' },
        { kind: 'fixed', text: '? Happy to turn it off if not.' },
      ],
      slots: [
        { id: 'reason', label: 'purpose', options: ['internal notes', 'teammates in Tokyo', 'our project summary'] },
      ],
      mouthCue: 'Warm, unhurried tone / make "Happy to turn it off" genuinely easy to accept.',
    },
    {
      id: 'b27-f2',
      cueId: 'b27-f2',
      situation: 'Frame a redacted file cleanly when sharing data externally',
      segments: [
        { kind: 'fixed', text: 'I\'ve shared the ' },
        { kind: 'slot', slotId: 'doc' },
        { kind: 'fixed', text: ' with ' },
        { kind: 'fixed', text: 'client names removed ', stress: true },
        { kind: 'fixed', text: 'so we keep privacy intact.' },
      ],
      slots: [
        { id: 'doc', label: 'file', options: ['benchmark summary', 'incident log', 'case study'] },
      ],
      mouthCue: 'Matter-of-fact professionalism / stress CLI-ent names re-MOVED.',
    },
  ],
}
