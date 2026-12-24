// Part 5 Spoken Formulas (Lessons 28-36): Customers, Clients, Pricing & Vendors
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
        { id: 'who', label: 'customer', options: ['growing retail teams', 'online subscription brands', 'mid-size sales teams'] },
        { id: 'pain', label: 'problem solved', options: ['order mix-ups', 'billing mistakes', 'slow customer handoffs'] },
      ],
      mouthCue: 'Relaxed conversational pace / link "We help" -> natural stress on the customer and problem.',
    },
    {
      id: 'b28-f2',
      cueId: 'b28-f2',
      situation: 'Pivot smoothly from event small talk into a real follow-up',
      segments: [
        { kind: 'fixed', text: 'Since you\'re looking at ' },
        { kind: 'slot', slotId: 'topic' },
        { kind: 'fixed', text: ' this quarter, should we grab ' },
        { kind: 'fixed', text: '15 minutes ', stress: true },
        { kind: 'fixed', text: 'next week?' },
      ],
      slots: [
        { id: 'topic', label: 'their priority', options: ['customer renewals', 'faster online ordering', 'trimming vendor costs'] },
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
        { id: 'city', label: 'city', options: ['Chicago', 'Seattle', 'Austin'] },
      ],
      mouthCue: 'Warm hospitality pace / link "made it to" -> "may-dit-to".',
    },
    {
      id: 'b29-f2',
      cueId: 'b29-f2',
      situation: 'Keep lunch relaxed and save detailed business talk for the afternoon session',
      segments: [
        { kind: 'fixed', text: 'Let\'s enjoy lunch now, and we can ' },
        { kind: 'fixed', text: 'walk through ', stress: true },
        { kind: 'slot', slotId: 'topic' },
        { kind: 'fixed', text: ' fresh this afternoon.' },
      ],
      slots: [
        { id: 'topic', label: 'business topic', options: ['the rollout schedule', 'the annual plan terms', 'the pilot timeline'] },
      ],
      mouthCue: 'Relaxed, generous tone / pause softly after "now".',
    },
  ],
  '30': [
    {
      id: 'b30-f1',
      cueId: 'b30-f1',
      situation: 'Uncover real customer pain on a discovery call before pitching',
      segments: [
        { kind: 'fixed', text: 'When ' },
        { kind: 'slot', slotId: 'event' },
        { kind: 'fixed', text: ' happens today, what does that ' },
        { kind: 'fixed', text: 'actually cost ', stress: true },
        { kind: 'fixed', text: 'your team?' },
      ],
      slots: [
        { id: 'event', label: 'workflow pain', options: ['an order changes over the weekend', 'an invoice has an error', 'a renewal slips past due'] },
      ],
      mouthCue: 'Genuine curiosity / pause 2 seconds after asking so the client talks.',
    },
    {
      id: 'b30-f2',
      cueId: 'b30-f2',
      situation: 'Check who else needs to sign off before putting together a quote',
      segments: [
        { kind: 'fixed', text: 'Besides your team, who else ' },
        { kind: 'fixed', text: 'signs off ', stress: true },
        { kind: 'fixed', text: 'on ' },
        { kind: 'slot', slotId: 'item' },
        { kind: 'fixed', text: ' before we put together a quote?' },
      ],
      slots: [
        { id: 'item', label: 'scope', options: ['new software tools', 'annual vendor plans', 'budget approvals'] },
      ],
      mouthCue: 'Casual, helpful tone / link "signs off on" -> "sain-zoff-on".',
    },
  ],
  '31': [
    {
      id: 'b31-f1',
      cueId: 'b31-f1',
      situation: 'Frame value, state the price cleanly, then hold a calm 3-second pause',
      segments: [
        { kind: 'fixed', text: 'For ' },
        { kind: 'slot', slotId: 'scope' },
        { kind: 'fixed', text: ', including ' },
        { kind: 'slot', slotId: 'value' },
        { kind: 'fixed', text: ', the annual plan is ' },
        { kind: 'fixed', text: '$48,000.', stress: true },
      ],
      slots: [
        { id: 'scope', label: 'scope', options: ['all six locations', '50 team seats', 'both regional offices'] },
        { id: 'value', label: 'included value', options: ['onboarding and weekend support', 'team training and live chat', 'account setup and priority help'] },
      ],
      mouthCue: 'Drop your pitch calmly on the price, then STOP talking for 3 full seconds.',
    },
    {
      id: 'b31-f2',
      cueId: 'b31-f2',
      situation: 'Check apples-to-apples value calmly instead of offering a panic discount',
      segments: [
        { kind: 'fixed', text: 'It sounds like ' },
        { kind: 'slot', slotId: 'concern' },
        { kind: 'fixed', text: ' is the main constraint. What\'s ' },
        { kind: 'fixed', text: 'included ', stress: true },
        { kind: 'fixed', text: 'in the other quote?' },
      ],
      slots: [
        { id: 'concern', label: 'buyer concern', options: ['year-one spend', 'upfront cash outlay', 'quarterly budget approval'] },
      ],
      mouthCue: 'Warm, unruffled tone / steady curiosity on "What\'s in-CLU-ded".',
    },
  ],
  '32': [
    {
      id: 'b32-f1',
      cueId: 'b32-f1',
      situation: 'Trade give-for-get instead of giving away terms for free',
      segments: [
        { kind: 'fixed', text: 'If you commit to ', stress: true },
        { kind: 'slot', slotId: 'give' },
        { kind: 'fixed', text: ', ' },
        { kind: 'fixed', text: 'we can ', stress: true },
        { kind: 'slot', slotId: 'get' },
        { kind: 'fixed', text: '. How does that look?' },
      ],
      slots: [
        { id: 'give', label: 'what they give', options: ['a two-year plan by Friday', '200 seats upfront', 'standard Net 30 terms'] },
        { id: 'get', label: 'what you give', options: ['waive the setup fee', 'include weekend support', 'hold last year\'s pricing'] },
      ],
      mouthCue: 'Clean balanced rhythm: IF you commit to [X] / WE can [Y].',
    },
    {
      id: 'b32-f2',
      cueId: 'b32-f2',
      situation: 'Push back on a one-sided demand with a calm boundary question',
      segments: [
        { kind: 'fixed', text: 'I want to make this work, though ' },
        { kind: 'fixed', text: 'how can we make this work ', stress: true },
        { kind: 'fixed', text: 'with ' },
        { kind: 'slot', slotId: 'demand' },
        { kind: 'fixed', text: ' without adjusting ' },
        { kind: 'slot', slotId: 'lever' },
        { kind: 'fixed', text: '?' },
      ],
      slots: [
        { id: 'demand', label: 'their request', options: ['90-day payment and free setup', '25% off the annual rate', 'a half-length turnaround'] },
        { id: 'lever', label: 'tradeoff lever', options: ['order volume', 'setup scope', 'the plan length'] },
      ],
      mouthCue: 'Gentle, steady tone (never sarcastic) / invite them to solve the math together.',
    },
  ],
  '33': [
    {
      id: 'b33-f1',
      cueId: 'b33-f1',
      situation: 'Move a stalled price-shopping email onto a quick live call',
      segments: [
        { kind: 'fixed', text: 'Before I send a revised quote, can we take ' },
        { kind: 'fixed', text: 'ten minutes live ', stress: true },
        { kind: 'fixed', text: 'so we match ' },
        { kind: 'slot', slotId: 'what' },
        { kind: 'fixed', text: ' accurately?' },
      ],
      slots: [
        { id: 'what', label: 'alignment point', options: ['the exact rollout scope', 'your Q3 budget window', 'support and setup terms'] },
      ],
      mouthCue: 'Helpful framing / stress TEN min-utes LIVE without sounding guarded.',
    },
    {
      id: 'b33-f2',
      cueId: 'b33-f2',
      situation: 'Reset a stalled negotiation once you get the buyer back on the phone',
      segments: [
        { kind: 'fixed', text: 'Thanks for hopping on. Setting price aside for one minute, is ' },
        { kind: 'slot', slotId: 'fit' },
        { kind: 'fixed', text: ' still the ' },
        { kind: 'fixed', text: 'right fit?', stress: true },
      ],
      slots: [
        { id: 'fit', label: 'solution', options: ['the six-office rollout', 'our annual support tier', 'the July launch schedule'] },
      ],
      mouthCue: 'Pause lightly after "for one minute," / sincere check on "RIGHT fit?".',
    },
  ],
  '34': [
    {
      id: 'b34-f1',
      cueId: 'b34-f1',
      situation: 'Own impact calmly with an upset customer without making excuses',
      segments: [
        { kind: 'fixed', text: 'I know ' },
        { kind: 'slot', slotId: 'impact' },
        { kind: 'fixed', text: ' disrupted your team. Here is ' },
        { kind: 'fixed', text: 'what we\'ve fixed ', stress: true },
        { kind: 'fixed', text: 'and what happens next.' },
      ],
      slots: [
        { id: 'impact', label: 'real impact', options: ['that duplicate charge', 'the missed delivery window', 'yesterday\'s billing mistake'] },
      ],
      mouthCue: 'Low, steady, empathetic voice / pivot cleanly into action on "Here is WHAT we\'ve fixed".',
    },
    {
      id: 'b34-f2',
      cueId: 'b34-f2',
      situation: 'Share a concrete prevention step so the customer feels protected',
      segments: [
        { kind: 'fixed', text: 'To make sure this ' },
        { kind: 'fixed', text: 'doesn\'t repeat, ', stress: true },
        { kind: 'fixed', text: 'we\'ve added ' },
        { kind: 'slot', slotId: 'guard' },
        { kind: 'fixed', text: ', and I\'ll check in with you Friday.' },
      ],
      slots: [
        { id: 'guard', label: 'safeguard', options: ['a pre-billing check', 'a delivery confirmation step', 'an order verification alert'] },
      ],
      mouthCue: 'Clear downward certainty on "doesn\'t re-PEAT" and "with you FRI-day".',
    },
  ],
  '35': [
    {
      id: 'b35-f1',
      cueId: 'b35-f1',
      situation: 'Clarify full quote scope, turnaround start clock, and Net 30 terms on a vendor call',
      segments: [
        { kind: 'fixed', text: 'Does that quote include ' },
        { kind: 'slot', slotId: 'terms' },
        { kind: 'fixed', text: ', and does turnaround start from ' },
        { kind: 'fixed', text: 'PO or artwork sign-off?', stress: true },
      ],
      slots: [
        { id: 'terms', label: 'included items', options: ['setup, shipping, and tax', 'packaging and delivery', 'print proofs and rush handling'] },
      ],
      mouthCue: 'Crisp apples-to-apples clarity / clean contrast on "P.O. or ART-work sign-off?".',
    },
    {
      id: 'b35-f2',
      cueId: 'b35-f2',
      situation: 'Flag an invoice error politely and ask for a credit note',
      segments: [
        { kind: 'fixed', text: 'Invoice ' },
        { kind: 'slot', slotId: 'num' },
        { kind: 'fixed', text: ' shows ' },
        { kind: 'slot', slotId: 'gap' },
        { kind: 'fixed', text: '. Could you send a ' },
        { kind: 'fixed', text: 'credit note ', stress: true },
        { kind: 'fixed', text: 'so Finance can release payment?' },
      ],
      slots: [
        { id: 'num', label: 'invoice #', options: ['1508', '2041', '992'] },
        { id: 'gap', label: 'billing error', options: ['10 extra units', 'the old unit price', 'a duplicate setup fee'] },
      ],
      mouthCue: 'Zero accusation / smooth link on "release payment" so vendor billing stays friendly.',
    },
  ],
  '36': [
    {
      id: 'b36-f1',
      cueId: 'b36-f1',
      situation: 'Flag an auto-renewal clause in a vendor agreement cleanly before signing',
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
        { id: 'clause', label: 'risky clause', options: ['60-day auto-renewal', '30-day cancellation fee', 'automatic price increase'] },
      ],
      mouthCue: 'Calm, matter-of-fact check / stress WRIT-ten OPT-in.',
    },
    {
      id: 'b36-f2',
      cueId: 'b36-f2',
      situation: 'Give an honest live outage update without guessing the cause',
      segments: [
        { kind: 'fixed', text: 'Status: ' },
        { kind: 'slot', slotId: 'state' },
        { kind: 'fixed', text: '. We\'re still looking into the ' },
        { kind: 'fixed', text: 'main fix, ', stress: true },
        { kind: 'fixed', text: 'and our next update is in ' },
        { kind: 'slot', slotId: 'when' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'state', label: 'current step', options: ['workaround is live via our backup link', 'orders are going through normally again', 'checkout logins are currently delayed'] },
        { id: 'when', label: 'next update', options: ['30 minutes', 'one hour', '15 minutes'] },
      ],
      mouthCue: 'Steady, reassuring calm / clear pause after "Status:".',
    },
  ],
}
