// Part 4 Spoken & Writing Formulas (Lessons 22-27): Clear Writing, Recaps & Safe AI
import type { SpokenFormula } from '../types'

export const PART_04_FORMULAS: Record<string, SpokenFormula[]> = {
  '22': [
    {
      id: 'b22-f1',
      cueId: 'b22-f1',
      situation: 'Lead a short email or spoken recommendation with the answer first',
      segments: [
        { kind: 'fixed', text: 'Bottom line: we should ' },
        { kind: 'slot', slotId: 'rec' },
        { kind: 'fixed', text: ' to ' },
        { kind: 'fixed', text: 'save ', stress: true },
        { kind: 'slot', slotId: 'payoff' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'rec', label: 'recommendation', options: ['switch to PrintWorks', 'add a Saturday support shift', 'combine two software tools'] },
        { id: 'payoff', label: 'clear payoff', options: ['$36k a year', '40% wait time', 'six hours a week'] },
      ],
      mouthCue: 'Short pause after "Bottom line:" / crisp emphasis on the recommendation and payoff.',
    },
    {
      id: 'b22-f2',
      cueId: 'b22-f2',
      situation: 'Group 2 to 3 clean reasons without walking through your research diary',
      segments: [
        { kind: 'fixed', text: 'Three reasons drive this: ' },
        { kind: 'slot', slotId: 'pillars' },
        { kind: 'fixed', text: '. Full numbers are in the ' },
        { kind: 'fixed', text: 'attached sheet.', stress: true },
      ],
      slots: [
        { id: 'pillars', label: 'three reasons', options: ['cost, speed, and support', 'price, risk, and timing', 'quality, speed, and customer ratings'] },
      ],
      mouthCue: 'Even rhythmic beats on the three items: ONE, TWO, and THREE.',
    },
  ],
  '23': [
    {
      id: 'b23-f1',
      cueId: 'b23-f1',
      situation: 'Open a short proposal with the real customer problem and a low-risk trial',
      segments: [
        { kind: 'fixed', text: 'Right now, ' },
        { kind: 'slot', slotId: 'pain' },
        { kind: 'fixed', text: '. We propose a ' },
        { kind: 'fixed', text: 'four-week trial ', stress: true },
        { kind: 'fixed', text: 'for ' },
        { kind: 'slot', slotId: 'cost' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'pain', label: 'current problem', options: ['weekend shoppers wait 40 hours for help', 'manual order checks miss 15% of errors', 'new-client setup takes three weeks'] },
        { id: 'cost', label: 'bounded cost', options: ['$1,800', 'two support reps', 'twenty accounts'] },
      ],
      mouthCue: 'Clean drop on the problem / clear energy on "four-week TRI-al".',
    },
    {
      id: 'b23-f2',
      cueId: 'b23-f2',
      situation: 'Name the main tradeoff honestly alongside your safeguard',
      segments: [
        { kind: 'fixed', text: 'The ' },
        { kind: 'fixed', text: 'main tradeoff ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'risk' },
        { kind: 'fixed', text: ', which we\'ll limit by ' },
        { kind: 'slot', slotId: 'mit' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'risk', label: 'tradeoff', options: ['lighter Tuesday coverage', 'one hour of team training', 'a small setup fee'] },
        { id: 'mit', label: 'safeguard', options: ['keeping email support active all day', 'running a short Friday walkthrough', 'capping the trial at four weeks'] },
      ],
      mouthCue: 'Steady, honest delivery / link "which we\'ll" smoothly into "limit by".',
    },
  ],
  '24': [
    {
      id: 'b24-f1',
      cueId: 'b24-f1',
      situation: 'Update a customer calmly without leaking internal chaos',
      segments: [
        { kind: 'fixed', text: 'Quick update on ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ': ' },
        { kind: 'slot', slotId: 'impact' },
        { kind: 'fixed', text: ', and I\'ll ' },
        { kind: 'fixed', text: 'follow up with final timing ', stress: true },
        { kind: 'fixed', text: 'by 3 p.m.' },
      ],
      slots: [
        { id: 'item', label: 'order or project', options: ['your order batch', 'the account update', 'your quarterly invoice'] },
        { id: 'impact', label: 'clean fact', options: ['80 orders are ready and 20 follow tomorrow', 'your main dashboard is live while reports finish tonight', 'phase one is done and phase two follows Monday'] },
      ],
      mouthCue: 'Composed, steady cadence / pause cleanly after the colon.',
    },
    {
      id: 'b24-f2',
      cueId: 'b24-f2',
      situation: 'Give your manager the risk and whether help is needed in one breath',
      segments: [
        { kind: 'fixed', text: 'Heads-up: ', stress: true },
        { kind: 'slot', slotId: 'issue' },
        { kind: 'fixed', text: '. ' },
        { kind: 'fixed', text: 'No help needed yet, ', stress: true },
        { kind: 'fixed', text: 'unless ' },
        { kind: 'slot', slotId: 'trigger' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'issue', label: 'issue', options: ['a payment sync issue delayed 20 orders', 'Billing asked for a second confirmation', 'the weekly report failed to export'] },
        { id: 'trigger', label: 'escalation trigger', options: ['the fix misses noon', 'the cutoff shifts', 'we need extra support hours'] },
      ],
      mouthCue: 'Crisp label "Heads-up:" / reassuring rhythm on "No help needed yet".',
    },
  ],
  '25': [
    {
      id: 'b25-f1',
      cueId: 'b25-f1',
      situation: 'Compress a long report into Status, Impact, and Next Step',
      segments: [
        { kind: 'fixed', text: 'In short: ' },
        { kind: 'slot', slotId: 'status' },
        { kind: 'fixed', text: ', which means ' },
        { kind: 'slot', slotId: 'imp' },
        { kind: 'fixed', text: '. Next step is ' },
        { kind: 'fixed', text: 'signing off on the fix.', stress: true },
      ],
      slots: [
        { id: 'status', label: 'status', options: ['82% of shoppers want faster checkout', 'trial sign-ups rose 12%', 'weekend tickets doubled in May'] },
        { id: 'imp', label: 'impact', options: ['we should simplify the payment page', 'we need one more onboarding guide', 'we should test weekend chat'] },
      ],
      mouthCue: 'Three crisp clauses / pause cleanly before "Next step is...".',
    },
    {
      id: 'b25-f2',
      cueId: 'b25-f2',
      situation: 'Separate a must-fix doc comment from optional phrasing polish',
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
        { id: 'place', label: 'section', options: ['page two', 'the intro paragraph', 'the FAQ wording'] },
        { id: 'must', label: 'must-fix error', options: ['the pricing table total', 'the refund policy line', 'the launch date'] },
      ],
      mouthCue: 'Light tone on "not blocking" / clear stress on "ON-ly must-FIX".',
    },
  ],
  '26': [
    {
      id: 'b26-f1',
      cueId: 'b26-f1',
      situation: 'Correct an AI meeting recap that marked a proposal as approved',
      segments: [
        { kind: 'fixed', text: 'Quick correction to the AI recap: ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' was ' },
        { kind: 'fixed', text: 'discussed, not approved. ', stress: true },
        { kind: 'fixed', text: 'Finance still needs to sign off on it.' },
      ],
      slots: [
        { id: 'item', label: 'misstated item', options: ['the $40k software add-on', 'the May launch date', 'adding weekend shifts'] },
      ],
      mouthCue: 'Clear pitch contrast on "dis-CUSSED / NOT ap-PROVED".',
    },
    {
      id: 'b26-f2',
      cueId: 'b26-f2',
      situation: 'Disclose an AI-assisted draft clearly while owning the verification',
      segments: [
        { kind: 'fixed', text: 'I used AI for the ' },
        { kind: 'fixed', text: 'first pass, ', stress: true },
        { kind: 'fixed', text: 'and I\'ve ' },
        { kind: 'fixed', text: 'checked ', stress: true },
        { kind: 'slot', slotId: 'what' },
        { kind: 'fixed', text: ' myself.' },
      ],
      slots: [
        { id: 'what', label: 'checked facts', options: ['all numbers and dates', 'every policy detail', 'the customer summary'] },
      ],
      mouthCue: 'Natural and confident / stress FIRST pass and CHECKED.',
    },
  ],
  '27': [
    {
      id: 'b27-f1',
      cueId: 'b27-f1',
      situation: 'Ask politely for recording consent before starting a call',
      segments: [
        { kind: 'fixed', text: 'Before we start, is everyone ' },
        { kind: 'fixed', text: 'okay if we record ', stress: true },
        { kind: 'fixed', text: 'for ' },
        { kind: 'slot', slotId: 'reason' },
        { kind: 'fixed', text: '? Happy to turn it off if not.' },
      ],
      slots: [
        { id: 'reason', label: 'purpose', options: ['internal notes', 'our Chicago teammates', 'our project recap'] },
      ],
      mouthCue: 'Warm, unhurried tone / make "Happy to turn it off" genuinely easy to accept.',
    },
    {
      id: 'b27-f2',
      cueId: 'b27-f2',
      situation: 'Frame a cleaned summary clearly when sharing data externally',
      segments: [
        { kind: 'fixed', text: 'I\'ve shared the ' },
        { kind: 'slot', slotId: 'doc' },
        { kind: 'fixed', text: ' with ' },
        { kind: 'fixed', text: 'customer names removed ', stress: true },
        { kind: 'fixed', text: 'so we keep privacy intact.' },
      ],
      slots: [
        { id: 'doc', label: 'file', options: ['customer metrics summary', 'support report', 'case study draft'] },
      ],
      mouthCue: 'Calm professionalism / stress CUS-to-mer names re-MOVED.',
    },
  ],
}
