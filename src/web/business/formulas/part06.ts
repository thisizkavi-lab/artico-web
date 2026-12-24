// Part 6 Spoken Formulas (Lessons 37-44): Numbers, Leadership & Hiring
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
        { id: 'metric', label: 'KPI', options: ['Trial conversion', 'On-time delivery', 'Renewal rate'] },
        { id: 'move', label: 'from -> to', options: ['10% to 15%', '82% to 87%', '70% to 75%'] },
      ],
      mouthCue: 'Slow slightly on the numbers / crisp emphasis on "per-CEN-tage points".',
    },
    {
      id: 'b37-f2',
      cueId: 'b37-f2',
      situation: 'Name the denominator and baseline so nobody misreads a chart',
      segments: [
        { kind: 'fixed', text: 'That\'s measured across ' },
        { kind: 'slot', slotId: 'base' },
        { kind: 'fixed', text: ', compared with ' },
        { kind: 'slot', slotId: 'comp' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'base', label: 'denominator', options: ['all active enterprise accounts', 'shipped APAC units', 'completed onboarding cohorts'] },
        { id: 'comp', label: 'baseline', options: ['the same quarter last year', 'our Q1 plan', 'last month\'s average'] },
      ],
      mouthCue: 'Clean breath pause before "compared with".',
    },
  ],
  '38': [
    {
      id: 'b38-f1',
      cueId: 'b38-f1',
      situation: 'Explain why revenue rose while profit dipped (separating one-off vs. recurring)',
      segments: [
        { kind: 'fixed', text: 'Revenue grew ' },
        { kind: 'slot', slotId: 'rev' },
        { kind: 'fixed', text: ', while operating margin dipped due to ' },
        { kind: 'fixed', text: 'a one-off ', stress: true },
        { kind: 'slot', slotId: 'cost' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'rev', label: 'growth', options: ['18%', '12% year-over-year', 'by $1.4M'] },
        { id: 'cost', label: 'one-off driver', options: ['air-freight surge', 'factory retooling cost', 'legal settlement'] },
      ],
      mouthCue: 'Pause before "while" / stress ONE-off so leadership hears it is non-recurring.',
    },
    {
      id: 'b38-f2',
      cueId: 'b38-f2',
      situation: 'Give an honest forecast range with clear assumptions',
      segments: [
        { kind: 'fixed', text: 'We\'re forecasting ' },
        { kind: 'slot', slotId: 'range' },
        { kind: 'fixed', text: ', assuming ' },
        { kind: 'slot', slotId: 'assump' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'range', label: 'range', options: ['$2.1M to $2.4M', '8% to 10% growth', 'break-even by Q4'] },
        { id: 'assump', label: 'key assumption', options: ['freight rates normalize in July', 'renewals hold above 90%', 'two enterprise deals close on time'] },
      ],
      mouthCue: 'Steady executive tone / pause gently before "assuming".',
    },
  ],
  '39': [
    {
      id: 'b39-f1',
      cueId: 'b39-f1',
      situation: 'Delegate with real ownership and clear decision boundaries',
      segments: [
        { kind: 'fixed', text: 'You ' },
        { kind: 'fixed', text: 'own ', stress: true },
        { kind: 'slot', slotId: 'scope' },
        { kind: 'fixed', text: '. You can approve ' },
        { kind: 'slot', slotId: 'right' },
        { kind: 'fixed', text: '; loop me in only if ' },
        { kind: 'fixed', text: 'it exceeds that.', stress: true },
      ],
      slots: [
        { id: 'scope', label: 'owned area', options: ['Singapore distributor onboarding', 'the Q3 event budget', 'vendor QA follow-ups'] },
        { id: 'right', label: 'decision right', options: ['changes under $2,000', 'schedule shifts up to three days', 'standard discount tiers'] },
      ],
      mouthCue: 'Trusting, clear tone on "You OWN..." / calm clarity on the boundary.',
    },
    {
      id: 'b39-f2',
      cueId: 'b39-f2',
      situation: 'Confirm shared understanding after handing off a task (without micromanaging)',
      segments: [
        { kind: 'fixed', text: 'How are you thinking of ' },
        { kind: 'fixed', text: 'tackling the first week? ', stress: true },
        { kind: 'fixed', text: 'Let\'s check in ' },
        { kind: 'slot', slotId: 'when' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'when', label: 'checkpoint', options: ['Thursday afternoon', 'after the kickoff call', 'next Tuesday'] },
      ],
      mouthCue: 'Warm coaching curiosity / open pitch on "first week?".',
    },
  ],
  '40': [
    {
      id: 'b40-f1',
      cueId: 'b40-f1',
      situation: 'Ask an open coaching question in a 1:1 instead of jumping straight to advice',
      segments: [
        { kind: 'fixed', text: 'What\'s ' },
        { kind: 'fixed', text: 'slowing you down ', stress: true },
        { kind: 'fixed', text: 'most on ' },
        { kind: 'slot', slotId: 'work' },
        { kind: 'fixed', text: ', and what options have you weighed?' },
      ],
      slots: [
        { id: 'work', label: 'project', options: ['the regional rollout', 'the client handoff', 'cross-team reviews'] },
      ],
      mouthCue: 'Unrushed, attentive pace / wait patiently after asking.',
    },
    {
      id: 'b40-f2',
      cueId: 'b40-f2',
      situation: 'Support growth milestones honestly without making an accidental promotion promise',
      segments: [
        { kind: 'fixed', text: 'Leading ' },
        { kind: 'slot', slotId: 'stretch' },
        { kind: 'fixed', text: ' builds the exact track record we look for, ' },
        { kind: 'fixed', text: 'and we\'ll review readiness ', stress: true },
        { kind: 'fixed', text: 'in Q4.' },
      ],
      slots: [
        { id: 'stretch', label: 'growth milestone', options: ['two client QBRs', 'the APAC migration', 'onboarding our next hire'] },
      ],
      mouthCue: 'Encouraging yet clear / stress "re-VIEW READ-i-ness".',
    },
  ],
  '41': [
    {
      id: 'b41-f1',
      cueId: 'b41-f1',
      situation: 'Give direct, fair SBI feedback (Situation -> Behavior -> Impact)',
      segments: [
        { kind: 'fixed', text: 'In ' },
        { kind: 'slot', slotId: 'sit' },
        { kind: 'fixed', text: ', when ' },
        { kind: 'slot', slotId: 'beh' },
        { kind: 'fixed', text: ', the impact was ' },
        { kind: 'fixed', text: 'the client lost confidence in timing.', stress: true },
      ],
      slots: [
        { id: 'sit', label: 'situation', options: ['yesterday\'s client review', 'Tuesday\'s release sync', 'the Q2 budget call'] },
        { id: 'beh', label: 'observable behavior', options: ['the delay came up in the last minute', 'we skipped the risk slide', 'changes went out without a heads-up'] },
      ],
      mouthCue: 'Calm, respectful voice / describe facts, never attack personality.',
    },
    {
      id: 'b41-f2',
      cueId: 'b41-f2',
      situation: 'Lock one clear habit change after giving constructive feedback',
      segments: [
        { kind: 'fixed', text: 'Next time, could you ' },
        { kind: 'slot', slotId: 'habit' },
        { kind: 'fixed', text: ' so we can ' },
        { kind: 'fixed', text: 'adjust early?', stress: true },
      ],
      slots: [
        { id: 'habit', label: 'new habit', options: ['flag risks in the first five minutes', 'send the draft 24 hours ahead', 'align with Ops before the client call'] },
      ],
      mouthCue: 'Forward-looking and supportive / warm lift on "ad-JUST EAR-ly?".',
    },
  ],
  '42': [
    {
      id: 'b42-f1',
      cueId: 'b42-f1',
      situation: 'Stay composed under vague criticism and ask for one concrete example',
      segments: [
        { kind: 'fixed', text: 'I want to fix that. Could you share ' },
        { kind: 'fixed', text: 'one specific example ', stress: true },
        { kind: 'fixed', text: 'from ' },
        { kind: 'slot', slotId: 'area' },
        { kind: 'fixed', text: ' so I focus on the right thing?' },
      ],
      slots: [
        { id: 'area', label: 'area', options: ['last week\'s handoff', 'the Q2 deck', 'recent client calls'] },
      ],
      mouthCue: 'Zero defensiveness / steady, curious tone on "ONE spe-CIF-ic ex-AM-ple".',
    },
    {
      id: 'b42-f2',
      cueId: 'b42-f2',
      situation: 'Correct a factual misunderstanding calmly while still owning your next step',
      segments: [
        { kind: 'fixed', text: 'One quick fact check: ' },
        { kind: 'slot', slotId: 'fact' },
        { kind: 'fixed', text: '. Still, I should have ' },
        { kind: 'fixed', text: 'flagged it sooner, ', stress: true },
        { kind: 'fixed', text: 'so I\'ll do that going forward.' },
      ],
      slots: [
        { id: 'fact', label: 'missing fact', options: ['the tablet bug blocked the sync for two hours', 'Finance held the form until Tuesday', 'the file went out Monday morning'] },
      ],
      mouthCue: 'Balanced and mature / calm ownership on "FLAGGED it SOON-er".',
    },
  ],
  '43': [
    {
      id: 'b43-f1',
      cueId: 'b43-f1',
      situation: 'Probe past polished "we delivered" claims when interviewing as a hiring manager',
      segments: [
        { kind: 'fixed', text: 'Tell me about a time ' },
        { kind: 'slot', slotId: 'sit' },
        { kind: 'fixed', text: '. What did ' },
        { kind: 'fixed', text: 'you personally ', stress: true },
        { kind: 'fixed', text: 'decide?' },
      ],
      slots: [
        { id: 'sit', label: 'workplace challenge', options: ['a key supplier slipped late', 'two teams disagreed on priorities', 'a launch missed its target'] },
      ],
      mouthCue: 'Friendly curiosity / clear, gentle emphasis on "YOU PER-son-ally".',
    },
    {
      id: 'b43-f2',
      cueId: 'b43-f2',
      situation: 'Give objective, evidence-based input in a hiring debrief',
      segments: [
        { kind: 'fixed', text: 'On the scorecard, they showed ' },
        { kind: 'slot', slotId: 'str' },
        { kind: 'fixed', text: ', and less depth on ' },
        { kind: 'slot', slotId: 'gap' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'str', label: 'observed strength', options: ['strong crisis triage', 'clear stakeholder writing', 'hands-on SQL depth'] },
        { id: 'gap', label: 'observed gap', options: ['budget ownership', 'cross-border vendors', 'managing senior pushback'] },
      ],
      mouthCue: 'Neutral, rubric-anchored delivery / pause cleanly before "and less depth".',
    },
  ],
  '44': [
    {
      id: 'b44-f1',
      cueId: 'b44-f1',
      situation: 'Announce a team change honestly: confirmed facts, unchanged parts, and open items',
      segments: [
        { kind: 'fixed', text: 'Starting ' },
        { kind: 'slot', slotId: 'date' },
        { kind: 'fixed', text: ', ' },
        { kind: 'slot', slotId: 'change' },
        { kind: 'fixed', text: '. Your day-to-day ' },
        { kind: 'fixed', text: 'projects stay the same.', stress: true },
      ],
      slots: [
        { id: 'date', label: 'effective date', options: ['May 1st', 'next quarter', 'June 2nd'] },
        { id: 'change', label: 'confirmed change', options: ['APAC Ops reports into Elena', 'Support and Onboarding merge', 'Tokyo and Singapore share one lead'] },
      ],
      mouthCue: 'Calm, steady pace / clear reassurance on "projects STAY the SAME".',
    },
    {
      id: 'b44-f2',
      cueId: 'b44-f2',
      situation: 'Mediate friction between two teammates neutrally and lock a shared rule',
      segments: [
        { kind: 'fixed', text: 'Both teams want ' },
        { kind: 'slot', slotId: 'shared' },
        { kind: 'fixed', text: '. Going forward, let\'s agree on ' },
        { kind: 'fixed', text: 'one handoff rule: ', stress: true },
        { kind: 'slot', slotId: 'rule' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'shared', label: 'shared goal', options: ['faster customer delivery', 'clean Friday releases', 'fewer billing errors'] },
        { id: 'rule', label: 'agreed rule', options: ['no date goes to clients without Ops sign-off', 'specs lock 48 hours before build', 'every escalation names one owner'] },
      ],
      mouthCue: 'Even-handed, calm voice / pause before stating the agreed rule.',
    },
  ],
}
