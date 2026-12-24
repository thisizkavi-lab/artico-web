// Part 5 Spoken Formulas (Lessons 28-36): Clients, Sales, Negotiation & Ops
import type { SpokenFormula } from '../types'

export const PART_05_FORMULAS: Record<string, SpokenFormula[]> = {
  '28': [
    {
      id: 'b28-f1',
      cueId: 'b28-f1',
      situation: 'Introduce what your team does in one plain, problem-first sentence',
      segments: [
        { kind: 'fixed', text: 'We help ' },
        { kind: 'slot', slotId: 'who' },
        { kind: 'fixed', text: ' cut ' },
        { kind: 'slot', slotId: 'pain' },
        { kind: 'fixed', text: ' without ' },
        { kind: 'fixed', text: 'adding manual work.', stress: true },
      ],
      slots: [
        { id: 'who', label: 'customer', options: ['cold-chain teams', 'growing SaaS finance teams', 'regional hospitals'] },
        { id: 'pain', label: 'problem solved', options: ['temperature spoilage', 'month-end close time', 'missed equipment checks'] },
      ],
      mouthCue: 'Relaxed conversational pace / link "We help" -> natural stress on the customer and pain.',
    },
    {
      id: 'b28-f2',
      cueId: 'b28-f2',
      situation: 'Pivot smoothly from conference small talk into a real follow-up',
      segments: [
        { kind: 'fixed', text: 'Since you\'re looking at ' },
        { kind: 'slot', slotId: 'topic' },
        { kind: 'fixed', text: ' this quarter, should we grab ' },
        { kind: 'fixed', text: '15 minutes ', stress: true },
        { kind: 'fixed', text: 'next week?' },
      ],
      slots: [
        { id: 'topic', label: 'their priority', options: ['cold-storage alerts', 'APAC expansion', 'vendor consolidation'] },
      ],
      mouthCue: 'Warm, zero-pressure bridge / link "grab 15" smoothly.',
    },
  ],
  '29': [
    {
      id: 'b29-f1',
      cueId: 'b29-f1',
      situation: 'Welcome visiting clients warmly and check dietary needs with ease',
      segments: [
        { kind: 'fixed', text: 'So glad you made it to ' },
        { kind: 'slot', slotId: 'city' },
        { kind: 'fixed', text: '. Before we order, are there any ' },
        { kind: 'fixed', text: 'foods you avoid ', stress: true },
        { kind: 'fixed', text: 'or preferences?' },
      ],
      slots: [
        { id: 'city', label: 'city', options: ['Tokyo', 'Singapore', 'London'] },
      ],
      mouthCue: 'Warm hospitality pace / link "made it to" -> "may-dit-to".',
    },
    {
      id: 'b29-f2',
      cueId: 'b29-f2',
      situation: 'Keep dinner gracious and defer heavy contract talk to tomorrow\'s meeting',
      segments: [
        { kind: 'fixed', text: 'Let\'s enjoy dinner tonight, and we can ' },
        { kind: 'fixed', text: 'walk through ', stress: true },
        { kind: 'slot', slotId: 'topic' },
        { kind: 'fixed', text: ' fresh tomorrow morning.' },
      ],
      slots: [
        { id: 'topic', label: 'business topic', options: ['the rollout numbers', 'the contract terms', 'the pilot timeline'] },
      ],
      mouthCue: 'Relaxed, generous tone / pause softly after "tonight".',
    },
  ],
  '30': [
    {
      id: 'b30-f1',
      cueId: 'b30-f1',
      situation: 'Uncover real operational pain on a discovery call before pitching',
      segments: [
        { kind: 'fixed', text: 'When ' },
        { kind: 'slot', slotId: 'event' },
        { kind: 'fixed', text: ' happens today, what does that ' },
        { kind: 'fixed', text: 'actually cost ', stress: true },
        { kind: 'fixed', text: 'your team?' },
      ],
      slots: [
        { id: 'event', label: 'workflow pain', options: ['a freezer alert goes off overnight', 'an invoice mismatches', 'a release slips'] },
      ],
      mouthCue: 'Genuine curiosity / pause 2 seconds after asking so the buyer talks.',
    },
    {
      id: 'b30-f2',
      cueId: 'b30-f2',
      situation: 'Check who else needs to weigh in before drafting a quote',
      segments: [
        { kind: 'fixed', text: 'Besides your team, who else ' },
        { kind: 'fixed', text: 'signs off ', stress: true },
        { kind: 'fixed', text: 'on ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' before we lock a quote?' },
      ],
      slots: [
        { id: 'item', label: 'scope', options: ['new hardware vendors', 'security review', 'annual renewals'] },
      ],
      mouthCue: 'Casual, helpful tone / link "signs off on" -> "sain-zoff-on".',
    },
  ],
  '31': [
    {
      id: 'b31-f1',
      cueId: 'b31-f1',
      situation: 'Deliver a price cleanly, then hold a calm 3-second silence',
      segments: [
        { kind: 'fixed', text: 'For ' },
        { kind: 'slot', slotId: 'scope' },
        { kind: 'fixed', text: ', including ' },
        { kind: 'slot', slotId: 'value' },
        { kind: 'fixed', text: ', the annual investment is ' },
        { kind: 'fixed', text: '$48,000.', stress: true },
      ],
      slots: [
        { id: 'scope', label: 'scope', options: ['all six hubs', '50 team seats', 'both factories'] },
        { id: 'value', label: 'included value', options: ['24-hour alerts and replacements', 'onboarding and priority support', 'quarterly calibration'] },
      ],
      mouthCue: 'Drop your pitch calmly on the price, then STOP talking for 3 full seconds.',
    },
    {
      id: 'b31-f2',
      cueId: 'b31-f2',
      situation: 'Mirror a price objection calmly instead of offering a panic discount',
      segments: [
        { kind: 'fixed', text: 'It sounds like ' },
        { kind: 'slot', slotId: 'concern' },
        { kind: 'fixed', text: ' is the main constraint. What\'s ' },
        { kind: 'fixed', text: 'included ', stress: true },
        { kind: 'fixed', text: 'in the other quote?' },
      ],
      slots: [
        { id: 'concern', label: 'buyer concern', options: ['year-one spend', 'upfront cash outlay', 'budget approval'] },
      ],
      mouthCue: 'Warm, unruffled tone / steady curiosity on "What\'s in-CLU-ded".',
    },
  ],
  '32': [
    {
      id: 'b32-f1',
      cueId: 'b32-f1',
      situation: 'Trade a concession conditionally instead of giving it away free',
      segments: [
        { kind: 'fixed', text: 'If you can ' },
        { kind: 'slot', slotId: 'give' },
        { kind: 'fixed', text: ', we can ' },
        { kind: 'slot', slotId: 'get' },
        { kind: 'fixed', text: '. How does that look?' },
      ],
      slots: [
        { id: 'give', label: 'what they give', options: ['lock a two-year term by Friday', 'confirm 200 units up front', 'keep Net 30 terms'] },
        { id: 'get', label: 'what you give', options: ['waive the setup fee', 'include weekend support', 'hold 2026 pricing'] },
      ],
      mouthCue: 'Clean balanced rhythm: IF you can [X] / WE can [Y].',
    },
    {
      id: 'b32-f2',
      cueId: 'b32-f2',
      situation: 'Push back on an impossible demand with a calibrated "How" question',
      segments: [
        { kind: 'fixed', text: 'I want to make this work, though ' },
        { kind: 'fixed', text: 'how am I supposed to ', stress: true },
        { kind: 'slot', slotId: 'demand' },
        { kind: 'fixed', text: ' without changing ' },
        { kind: 'slot', slotId: 'lever' },
        { kind: 'fixed', text: '?' },
      ],
      slots: [
        { id: 'demand', label: 'their demand', options: ['cover Net 90 plus free install', 'cut 25% off unit cost', 'deliver in half the lead time'] },
        { id: 'lever', label: 'tradeoff lever', options: ['volume', 'scope', 'the contract length'] },
      ],
      mouthCue: 'Gentle, calm tone (never sarcastic) / let them help solve the math.',
    },
  ],
  '33': [
    {
      id: 'b33-f1',
      cueId: 'b33-f1',
      situation: 'Pull a stalled price-shopping email onto a quick live call',
      segments: [
        { kind: 'fixed', text: 'Before I send a revised number, can we take ' },
        { kind: 'fixed', text: 'ten minutes live ', stress: true },
        { kind: 'fixed', text: 'so we match ' },
        { kind: 'slot', slotId: 'what' },
        { kind: 'fixed', text: ' accurately?' },
      ],
      slots: [
        { id: 'what', label: 'alignment point', options: ['the exact rollout scope', 'your Q3 budget window', 'support and replacement terms'] },
      ],
      mouthCue: 'Helpful framing / stress TEN min-utes LIVE without sounding guarded.',
    },
    {
      id: 'b33-f2',
      cueId: 'b33-f2',
      situation: 'Reset a stalled negotiation once you get the buyer back on the phone',
      segments: [
        { kind: 'fixed', text: 'Thanks for jumping on. Setting price aside for one minute, is ' },
        { kind: 'slot', slotId: 'fit' },
        { kind: 'fixed', text: ' still the ' },
        { kind: 'fixed', text: 'right fit?', stress: true },
      ],
      slots: [
        { id: 'fit', label: 'solution', options: ['the six-hub rollout', 'our monitoring tier', 'the July schedule'] },
      ],
      mouthCue: 'Pause lightly after "for one minute," / sincere check on "RIGHT fit?".',
    },
  ],
  '34': [
    {
      id: 'b34-f1',
      cueId: 'b34-f1',
      situation: 'Acknowledge impact immediately with an upset client without making excuses',
      segments: [
        { kind: 'fixed', text: 'I know ' },
        { kind: 'slot', slotId: 'impact' },
        { kind: 'fixed', text: ' disrupted your team. Here is ' },
        { kind: 'fixed', text: 'what we\'ve fixed ', stress: true },
        { kind: 'fixed', text: 'and what happens next.' },
      ],
      slots: [
        { id: 'impact', label: 'real impact', options: ['last night\'s misfired alerts', 'the delayed shipment', 'the billing mistake'] },
      ],
      mouthCue: 'Low, steady, empathetic voice / pivot cleanly into action on "Here is WHAT we\'ve fixed".',
    },
    {
      id: 'b34-f2',
      cueId: 'b34-f2',
      situation: 'Commit to a prevention check so the client feels protected',
      segments: [
        { kind: 'fixed', text: 'To make sure this ' },
        { kind: 'fixed', text: 'doesn\'t repeat, ', stress: true },
        { kind: 'fixed', text: 'we\'ve added ' },
        { kind: 'slot', slotId: 'guard' },
        { kind: 'fixed', text: ', and I\'ll review the logs with you Friday.' },
      ],
      slots: [
        { id: 'guard', label: 'safeguard', options: ['a backup alert check', 'a pre-ship QA sign-off', 'automated invoice matching'] },
      ],
      mouthCue: 'Clear downward certainty on "doesn\'t re-PEAT" and "with you FRI-day".',
    },
  ],
  '35': [
    {
      id: 'b35-f1',
      cueId: 'b35-f1',
      situation: 'Clarify Incoterms, freight, and lead-time start clock on a supplier call',
      segments: [
        { kind: 'fixed', text: 'Does that quote include ' },
        { kind: 'slot', slotId: 'terms' },
        { kind: 'fixed', text: ', and does the lead time start from ' },
        { kind: 'fixed', text: 'PO or deposit?', stress: true },
      ],
      slots: [
        { id: 'terms', label: 'shipping/cost term', options: ['freight and customs (DDP)', 'tooling and packaging', 'export tax and insurance'] },
      ],
      mouthCue: 'Crisp apples-to-apples clarity / clean contrast on "P.O. or de-POS-it?".',
    },
    {
      id: 'b35-f2',
      cueId: 'b35-f2',
      situation: 'Flag an invoice mismatch neutrally and ask for a credit note',
      segments: [
        { kind: 'fixed', text: 'Invoice ' },
        { kind: 'slot', slotId: 'num' },
        { kind: 'fixed', text: ' shows ' },
        { kind: 'slot', slotId: 'gap' },
        { kind: 'fixed', text: '. Could you issue a ' },
        { kind: 'fixed', text: 'credit note ', stress: true },
        { kind: 'fixed', text: 'so we can clear payment?' },
      ],
      slots: [
        { id: 'num', label: 'invoice #', options: ['1508', '2041', '992'] },
        { id: 'gap', label: 'mismatch', options: ['10 extra units', 'the old unit rate', 'duplicate freight'] },
      ],
      mouthCue: 'Zero accusation / smooth link on "clear payment" so AP stays friendly.',
    },
  ],
  '36': [
    {
      id: 'b36-f1',
      cueId: 'b36-f1',
      situation: 'Flag a contract clause ("auto-renewal", "shall", "net 30") cleanly',
      segments: [
        { kind: 'fixed', text: 'Before we sign, Section ' },
        { kind: 'slot', slotId: 'sec' },
        { kind: 'fixed', text: ' has a ' },
        { kind: 'slot', slotId: 'clause' },
        { kind: 'fixed', text: '. Can we switch that to ' },
        { kind: 'fixed', text: 'written opt-in?', stress: true },
      ],
      slots: [
        { id: 'sec', label: 'section', options: ['8', '4.2', '11'] },
        { id: 'clause', label: 'risky clause', options: ['60-day auto-renewal', 'binding 30-day penalty', 'unlimited liability line'] },
      ],
      mouthCue: 'Calm, matter-of-fact check / stress WRIT-ten OPT-in.',
    },
    {
      id: 'b36-f2',
      cueId: 'b36-f2',
      situation: 'Give an honest live incident update without guessing the root cause',
      segments: [
        { kind: 'fixed', text: 'Status: ' },
        { kind: 'slot', slotId: 'state' },
        { kind: 'fixed', text: '. We\'re still verifying ' },
        { kind: 'fixed', text: 'root cause, ', stress: true },
        { kind: 'fixed', text: 'and the next update is in ' },
        { kind: 'slot', slotId: 'when' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'state', label: 'current state', options: ['alerts are restored and we are monitoring', 'traffic is routed to backup', 'EU logins are degraded'] },
        { id: 'when', label: 'next update', options: ['30 minutes', 'one hour', '15 minutes'] },
      ],
      mouthCue: 'Steady air-traffic-controller calm / clear pause after "Status:".',
    },
  ],
}
