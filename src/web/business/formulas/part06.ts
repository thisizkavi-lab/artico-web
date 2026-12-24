// Part 6 Spoken Formulas (Lessons 37-44): Numbers, Feedback & Leading People
import type { SpokenFormula } from '../types'

export const PART_06_FORMULAS: Record<string, SpokenFormula[]> = {
  '37': [
    {
      id: 'b37-f1',
      cueId: 'b37-f1',
      situation: 'Explain a percentage change accurately without mixing up percentage points',
      segments: [
        { kind: 'slot', slotId: 'metric' },
        { kind: 'fixed', text: ' rose from ' },
        { kind: 'slot', slotId: 'move' },
        { kind: 'fixed', text: ', a gain of ' },
        { kind: 'fixed', text: 'five percentage points.', stress: true },
      ],
      slots: [
        { id: 'metric', label: 'metric', options: ['Trial signups', 'On-time delivery', 'Customer renewals'] },
        { id: 'move', label: 'from -> to', options: ['10% to 15%', '82% to 87%', '70% to 75%'] },
      ],
      mouthCue: 'Slow slightly on the numbers / crisp emphasis on "per-CEN-tage points".',
    },
    {
      id: 'b37-f2',
      cueId: 'b37-f2',
      situation: 'Name the group counted and comparison period so nobody misreads a chart',
      segments: [
        { kind: 'fixed', text: 'That\'s measured across ' },
        { kind: 'slot', slotId: 'base' },
        { kind: 'fixed', text: ', ' },
        { kind: 'fixed', text: 'compared with ', stress: true },
        { kind: 'slot', slotId: 'comp' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'base', label: 'group counted', options: ['all active business accounts', 'online retail orders', 'new trial signups'] },
        { id: 'comp', label: 'baseline', options: ['the same quarter last year', 'our Q1 plan', 'last month\'s average'] },
      ],
      mouthCue: 'Clean breath pause before "compared with".',
    },
  ],
  '38': [
    {
      id: 'b38-f1',
      cueId: 'b38-f1',
      situation: 'Explain why sales rose while profit margin dipped (one-off vs. recurring)',
      segments: [
        { kind: 'fixed', text: 'Sales grew ' },
        { kind: 'slot', slotId: 'rev' },
        { kind: 'fixed', text: ', while profit margin dipped due to ' },
        { kind: 'fixed', text: 'a one-off ', stress: true },
        { kind: 'slot', slotId: 'cost' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'rev', label: 'growth', options: ['18%', '12% year over year', 'by $240,000'] },
        { id: 'cost', label: 'one-off cost', options: ['launch discount push', 'rush printing cost', 'annual event spend'] },
      ],
      mouthCue: 'Pause before "while" / stress ONE-off so Finance hears it will not repeat.',
    },
    {
      id: 'b38-f2',
      cueId: 'b38-f2',
      situation: 'Give an honest next-quarter forecast range with clear assumptions',
      segments: [
        { kind: 'fixed', text: 'We\'re forecasting ' },
        { kind: 'slot', slotId: 'range' },
        { kind: 'fixed', text: ', ' },
        { kind: 'fixed', text: 'assuming ', stress: true },
        { kind: 'slot', slotId: 'assump' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'range', label: 'range', options: ['$460,000 to $510,000', '6% to 8% growth', 'a 42% to 44% profit margin'] },
        { id: 'assump', label: 'key assumption', options: ['vendor turnaround stays normal', 'renewals hold above 90%', 'two major accounts close on time'] },
      ],
      mouthCue: 'Steady, realistic tone / pause gently before "assuming".',
    },
  ],
  '39': [
    {
      id: 'b39-f1',
      cueId: 'b39-f1',
      situation: 'Delegate with clear ownership and exact decision boundaries',
      segments: [
        { kind: 'fixed', text: 'You ' },
        { kind: 'fixed', text: 'own ', stress: true },
        { kind: 'slot', slotId: 'scope' },
        { kind: 'fixed', text: '. You can approve ' },
        { kind: 'slot', slotId: 'right' },
        { kind: 'fixed', text: '; loop me in only if ' },
        { kind: 'fixed', text: 'it goes above that.', stress: true },
      ],
      slots: [
        { id: 'scope', label: 'owned project', options: ['the Midwest partner rollout', 'the Q3 event budget', 'vendor follow-ups'] },
        { id: 'right', label: 'authority limit', options: ['costs under $2,000', 'schedule shifts up to three days', 'standard customer credits'] },
      ],
      mouthCue: 'Trusting, clear tone on "You OWN..." / calm clarity on the boundary.',
    },
    {
      id: 'b39-f2',
      cueId: 'b39-f2',
      situation: 'Confirm a shared picture after delegating without micromanaging',
      segments: [
        { kind: 'fixed', text: 'How are you thinking of ' },
        { kind: 'fixed', text: 'tackling the first week? ', stress: true },
        { kind: 'fixed', text: 'Let\'s check in ' },
        { kind: 'slot', slotId: 'when' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'when', label: 'checkpoint', options: ['Friday afternoon', 'after the kickoff call', 'next Tuesday'] },
      ],
      mouthCue: 'Warm coaching curiosity / open pitch on "first week?".',
    },
  ],
  '40': [
    {
      id: 'b40-f1',
      cueId: 'b40-f1',
      situation: 'Ask an open coaching question in a 1:1 before jumping in with advice',
      segments: [
        { kind: 'fixed', text: 'What\'s ' },
        { kind: 'fixed', text: 'slowing you down ', stress: true },
        { kind: 'fixed', text: 'most on ' },
        { kind: 'slot', slotId: 'work' },
        { kind: 'fixed', text: ', and what options have you weighed?' },
      ],
      slots: [
        { id: 'work', label: 'project', options: ['the client rollout', 'the team handoff', 'quarterly reviews'] },
      ],
      mouthCue: 'Unrushed, attentive pace / wait patiently after asking.',
    },
    {
      id: 'b40-f2',
      cueId: 'b40-f2',
      situation: 'Talk honestly about growth steps without promising an unapproved promotion',
      segments: [
        { kind: 'fixed', text: 'Leading ' },
        { kind: 'slot', slotId: 'stretch' },
        { kind: 'fixed', text: ' builds the exact track record we look for, ' },
        { kind: 'fixed', text: 'and we\'ll review readiness ', stress: true },
        { kind: 'fixed', text: 'in Q4.' },
      ],
      slots: [
        { id: 'stretch', label: 'growth step', options: ['two client kickoffs', 'the Dallas partner launch', 'onboarding our next teammate'] },
      ],
      mouthCue: 'Encouraging yet clear / stress "re-VIEW READ-i-ness".',
    },
  ],
  '41': [
    {
      id: 'b41-f1',
      cueId: 'b41-f1',
      situation: 'Give clear, constructive feedback using Moment -> Action -> Impact',
      segments: [
        { kind: 'fixed', text: 'In ' },
        { kind: 'slot', slotId: 'sit' },
        { kind: 'fixed', text: ', when ' },
        { kind: 'slot', slotId: 'beh' },
        { kind: 'fixed', text: ', the impact was ' },
        { kind: 'fixed', text: 'the team couldn\'t prepare in time.', stress: true },
      ],
      slots: [
        { id: 'sit', label: 'moment', options: ['yesterday\'s client review', 'Tuesday\'s launch sync', 'last week\'s account rollout'] },
        { id: 'beh', label: 'specific action', options: ['the delay came up at the last minute', 'the risk slide was skipped', 'date changes went out without a heads-up'] },
      ],
      mouthCue: 'Calm, respectful voice / name facts clearly, never label personality.',
    },
    {
      id: 'b41-f2',
      cueId: 'b41-f2',
      situation: 'Agree on one concrete next habit after constructive feedback',
      segments: [
        { kind: 'fixed', text: 'Next time, could you ' },
        { kind: 'slot', slotId: 'habit' },
        { kind: 'fixed', text: ' so we can ' },
        { kind: 'fixed', text: 'adjust early?', stress: true },
      ],
      slots: [
        { id: 'habit', label: 'new habit', options: ['flag timeline risks 48 hours ahead', 'send the draft one day early', 'loop support in before the client call'] },
      ],
      mouthCue: 'Forward-looking and supportive / warm lift on "ad-JUST EAR-ly?".',
    },
  ],
  '42': [
    {
      id: 'b42-f1',
      cueId: 'b42-f1',
      situation: 'Stay calm under blunt criticism and ask for one concrete example',
      segments: [
        { kind: 'fixed', text: 'I want to fix that. Could you share ' },
        { kind: 'fixed', text: 'one specific example ', stress: true },
        { kind: 'fixed', text: 'from ' },
        { kind: 'slot', slotId: 'area' },
        { kind: 'fixed', text: ' so I focus on the right thing?' },
      ],
      slots: [
        { id: 'area', label: 'area', options: ['last week\'s customer follow-ups', 'the Q2 summary deck', 'recent client calls'] },
      ],
      mouthCue: 'Zero defensiveness / steady, curious tone on "ONE spuh-SIF-ic ex-AM-ple".',
    },
    {
      id: 'b42-f2',
      cueId: 'b42-f2',
      situation: 'Clarify a wrong fact calmly while still owning your next step',
      segments: [
        { kind: 'fixed', text: 'One quick fact check: ' },
        { kind: 'slot', slotId: 'fact' },
        { kind: 'fixed', text: '. Still, I should have ' },
        { kind: 'fixed', text: 'flagged it sooner, ', stress: true },
        { kind: 'fixed', text: 'so I\'ll check that daily going forward.' },
      ],
      slots: [
        { id: 'fact', label: 'verified fact', options: ['the shared inbox held reassigned drafts', 'Finance queued the form until Tuesday', 'my reply went out Monday morning'] },
      ],
      mouthCue: 'Balanced and mature / calm ownership on "FLAGGED it SOON-er".',
    },
  ],
  '43': [
    {
      id: 'b43-f1',
      cueId: 'b43-f1',
      situation: 'Check individual contribution past "we" answers when interviewing a candidate',
      segments: [
        { kind: 'fixed', text: 'Tell me about a time ' },
        { kind: 'slot', slotId: 'sit' },
        { kind: 'fixed', text: '. What did ' },
        { kind: 'fixed', text: 'you personally ', stress: true },
        { kind: 'fixed', text: 'own?' },
      ],
      slots: [
        { id: 'sit', label: 'workplace challenge', options: ['a key vendor missed a delivery', 'two teams disagreed on priorities', 'an order rollout slipped late'] },
      ],
      mouthCue: 'Friendly curiosity / gentle, clear stress on "YOU PER-son-ally".',
    },
    {
      id: 'b43-f2',
      cueId: 'b43-f2',
      situation: 'Share fair, example-based notes in a hiring debrief',
      segments: [
        { kind: 'fixed', text: 'In the interview, they showed ' },
        { kind: 'slot', slotId: 'str' },
        { kind: 'fixed', text: ', and ' },
        { kind: 'fixed', text: 'less depth on ', stress: true },
        { kind: 'slot', slotId: 'gap' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'str', label: 'observed strength', options: ['strong vendor follow-through', 'clear customer writing', 'calm deadline triage'] },
        { id: 'gap', label: 'observed gap', options: ['budget tracking', 'managing upset clients', 'leading cross-team meetings'] },
      ],
      mouthCue: 'Neutral, fair delivery / pause cleanly before "and less depth".',
    },
  ],
  '44': [
    {
      id: 'b44-f1',
      cueId: 'b44-f1',
      situation: 'Share a team structure update calmly: confirmed facts and what stays unchanged',
      segments: [
        { kind: 'fixed', text: 'Starting ' },
        { kind: 'slot', slotId: 'date' },
        { kind: 'fixed', text: ', ' },
        { kind: 'slot', slotId: 'change' },
        { kind: 'fixed', text: '. Your day-to-day ' },
        { kind: 'fixed', text: 'accounts stay the same.', stress: true },
      ],
      slots: [
        { id: 'date', label: 'start date', options: ['July 1', 'next quarter', 'June 2'] },
        { id: 'change', label: 'confirmed change', options: ['Support and Onboarding report to Hannah', 'Sales Ops moves under Alex', 'both regional teams share one lead'] },
      ],
      mouthCue: 'Calm, steady pace / clear reassurance on "accounts STAY the SAME".',
    },
    {
      id: 'b44-f2',
      cueId: 'b44-f2',
      situation: 'Bridge friction between two teams neutrally and agree on one clear rule',
      segments: [
        { kind: 'fixed', text: 'Both teams want ' },
        { kind: 'slot', slotId: 'shared' },
        { kind: 'fixed', text: '. Going forward, let\'s agree on ' },
        { kind: 'fixed', text: 'one handoff rule: ', stress: true },
        { kind: 'slot', slotId: 'rule' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'shared', label: 'shared goal', options: ['faster customer delivery', 'smooth Monday launches', 'fewer billing mistakes'] },
        { id: 'rule', label: 'agreed rule', options: ['no launch date goes to clients without Ops sign-off', 'order specs lock 48 hours ahead', 'every urgent ticket names one owner'] },
      ],
      mouthCue: 'Even-handed, calm voice / pause before stating the agreed rule.',
    },
  ],
}
