// Part 2 Spoken Formulas (Lessons 08-14): Meetings & Spoken Agility
import type { SpokenFormula } from '../types'

export const PART_02_FORMULAS: Record<string, SpokenFormula[]> = {
  '08': [
    {
      id: 'b08-f1',
      cueId: 'b08-f1',
      situation: 'Open a meeting with one clear decision goal instead of a vague topic',
      segments: [
        { kind: 'fixed', text: 'By the end of this ' },
        { kind: 'slot', slotId: 'time' },
        { kind: 'fixed', text: ', we need to ' },
        { kind: 'fixed', text: 'decide ', stress: true },
        { kind: 'slot', slotId: 'goal' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'time', label: 'duration', options: ['call', '25 minutes', 'half hour'] },
        { id: 'goal', label: 'decision', options: ['which site runs the pilot', 'whether to ship Friday or Monday', 'which vendor gets Q3'] },
      ],
      mouthCue: 'Pause lightly after the time / land clearly on "de-CIDE".',
    },
    {
      id: 'b08-f2',
      cueId: 'b08-f2',
      situation: 'Steer a drifting meeting gently even when you are not the chair',
      segments: [
        { kind: 'fixed', text: 'Quick time check: what\'s the ' },
        { kind: 'fixed', text: 'one call ', stress: true },
        { kind: 'fixed', text: 'we want to lock before ' },
        { kind: 'slot', slotId: 'time' },
        { kind: 'fixed', text: '?' },
      ],
      slots: [
        { id: 'time', label: 'end time', options: ['we wrap up', 'half past', 'the top of the hour'] },
      ],
      mouthCue: 'Friendly tone on "Quick time check" / stress ONE call.',
    },
  ],
  '09': [
    {
      id: 'b09-f1',
      cueId: 'b09-f1',
      situation: 'Jump cleanly into a fast-moving discussion without sounding rude',
      segments: [
        { kind: 'fixed', text: 'Can I ' },
        { kind: 'fixed', text: 'jump in ', stress: true },
        { kind: 'fixed', text: 'with one quick point on ' },
        { kind: 'slot', slotId: 'topic' },
        { kind: 'fixed', text: '?' },
      ],
      slots: [
        { id: 'topic', label: 'topic', options: ['staffing', 'budget timing', 'customer impact'] },
      ],
      mouthCue: 'Link "Can I" -> "Ke-nai" / keep it crisp and upbeat so people pause for you.',
    },
    {
      id: 'b09-f2',
      cueId: 'b09-f2',
      situation: 'Repair an accidental cut-off and pass the floor smoothly',
      segments: [
        { kind: 'fixed', text: 'Sorry, ' },
        { kind: 'slot', slotId: 'name' },
        { kind: 'fixed', text: ', go ahead first, ' },
        { kind: 'fixed', text: 'then I\'ll add ', stress: true },
        { kind: 'fixed', text: 'one note on ' },
        { kind: 'slot', slotId: 'topic' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'name', label: 'colleague', options: ['Priya', 'Claire', 'Kenji'] },
        { id: 'topic', label: 'your note', options: ['the timeline', 'shipping costs', 'QA coverage'] },
      ],
      mouthCue: 'Warm drop on "go ahead first" / hold your spot gently with "then I\'ll add".',
    },
  ],
  '10': [
    {
      id: 'b10-f1',
      cueId: 'b10-f1',
      situation: 'Recover cleanly when audio drops or someone speaks too fast',
      segments: [
        { kind: 'fixed', text: 'You ' },
        { kind: 'fixed', text: 'broke up ', stress: true },
        { kind: 'fixed', text: 'right after ' },
        { kind: 'slot', slotId: 'anchor' },
        { kind: 'fixed', text: '. Could you repeat the ' },
        { kind: 'fixed', text: 'last part?', stress: true },
      ],
      slots: [
        { id: 'anchor', label: 'last clear word', options: ['the Q3 number', 'the Singapore site', 'your point on pricing'] },
      ],
      mouthCue: 'Zero apology spiral / link "broke up" -> "bro-kup" cleanly.',
    },
    {
      id: 'b10-f2',
      cueId: 'b10-f2',
      situation: 'Clarify an unfamiliar acronym or idiom aloud without embarrassment',
      segments: [
        { kind: 'fixed', text: 'Just so we mean the ' },
        { kind: 'fixed', text: 'same thing: ', stress: true },
        { kind: 'fixed', text: 'when you say ' },
        { kind: 'slot', slotId: 'term' },
        { kind: 'fixed', text: ', are we talking about ' },
        { kind: 'slot', slotId: 'guess' },
        { kind: 'fixed', text: '?' },
      ],
      slots: [
        { id: 'term', label: 'acronym or term', options: ['"phase one"', '"net margin"', '"rollout ready"'] },
        { id: 'guess', label: 'your check', options: ['internal testing only', 'after freight costs', 'live for customers'] },
      ],
      mouthCue: 'Matter-of-fact confidence / pause cleanly after "same thing:".',
    },
  ],
  '11': [
    {
      id: 'b11-f1',
      cueId: 'b11-f1',
      situation: 'Play back the decision before ending a call to test real alignment',
      segments: [
        { kind: 'fixed', text: 'So just to ' },
        { kind: 'fixed', text: 'lock this in: ', stress: true },
        { kind: 'slot', slotId: 'owner' },
        { kind: 'fixed', text: ' owns ' },
        { kind: 'slot', slotId: 'action' },
        { kind: 'fixed', text: ', right?' },
      ],
      slots: [
        { id: 'owner', label: 'owner', options: ['Kenji', 'Ops', 'our team'] },
        { id: 'action', label: 'decision', options: ['sending the pilot quote Thursday', 'running staging checks only', 'confirming the vendor slot'] },
      ],
      mouthCue: 'Link "lock this in" -> "lock-thi-sin" / clear upward check on "right?".',
    },
    {
      id: 'b11-f2',
      cueId: 'b11-f2',
      situation: 'Separate what is decided from what is still open',
      segments: [
        { kind: 'fixed', text: 'We\'re ' },
        { kind: 'fixed', text: 'aligned on ', stress: true },
        { kind: 'slot', slotId: 'decided' },
        { kind: 'fixed', text: '; the only ' },
        { kind: 'fixed', text: 'open question ', stress: true },
        { kind: 'fixed', text: 'is ' },
        { kind: 'slot', slotId: 'open' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'decided', label: 'decided item', options: ['the June scope', 'using Carrier B', 'the pricing tier'] },
        { id: 'open', label: 'still open', options: ['when Marketing announces it', 'who signs the PO', 'weekend support staffing'] },
      ],
      mouthCue: 'Two clean halves: a-LIGNED on... / O-pen QUES-tion is...',
    },
  ],
  '12': [
    {
      id: 'b12-f1',
      cueId: 'b12-f1',
      situation: 'Disagree respectfully by backing the goal while flagging a real risk',
      segments: [
        { kind: 'fixed', text: 'I want to hit ' },
        { kind: 'slot', slotId: 'goal' },
        { kind: 'fixed', text: ' too. My ' },
        { kind: 'fixed', text: 'concern is ', stress: true },
        { kind: 'slot', slotId: 'risk' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'goal', label: 'shared goal', options: ['the Friday date', 'lower freight cost', 'the Q3 launch'] },
        { id: 'risk', label: 'concrete risk', options: ['skipping thermal QA', 'having no backup carrier', 'overloading support'] },
      ],
      mouthCue: 'Warm agreement on sentence one / calm, steady pitch on "My con-CERN is...".',
    },
    {
      id: 'b12-f2',
      cueId: 'b12-f2',
      situation: 'Offer a practical alternative right after raising an objection',
      segments: [
        { kind: 'fixed', text: 'Instead of ' },
        { kind: 'slot', slotId: 'risky' },
        { kind: 'fixed', text: ', could we ' },
        { kind: 'fixed', text: 'split it ', stress: true },
        { kind: 'fixed', text: 'and ' },
        { kind: 'slot', slotId: 'alt' },
        { kind: 'fixed', text: '?' },
      ],
      slots: [
        { id: 'risky', label: 'current plan', options: ['shipping all 100 untested', 'moving both launches together', 'switching to one carrier'] },
        { id: 'alt', label: 'safer option', options: ['ship half fully tested first', 'stagger them by a week', 'run an 80/20 split'] },
      ],
      mouthCue: 'Keep the voice constructive and open on "could we SPLIT it".',
    },
  ],
  '13': [
    {
      id: 'b13-f1',
      cueId: 'b13-f1',
      situation: 'Test an unexamined assumption without sounding combative',
      segments: [
        { kind: 'fixed', text: 'What ' },
        { kind: 'fixed', text: 'happens if ', stress: true },
        { kind: 'slot', slotId: 'stress' },
        { kind: 'fixed', text: '? Do we have a ' },
        { kind: 'fixed', text: 'fallback?', stress: true },
      ],
      slots: [
        { id: 'stress', label: 'stress test', options: ['volume doubles in peak week', 'customs holds the shipment two days', 'the main vendor slips'] },
      ],
      mouthCue: 'Curious tone on "What HAP-pens if..." / pause before "Do we have a FALL-back?".',
    },
    {
      id: 'b13-f2',
      cueId: 'b13-f2',
      situation: 'Invite a quiet remote colleague into a loud meeting room',
      segments: [
        { kind: 'fixed', text: 'Before we ' },
        { kind: 'fixed', text: 'decide, ', stress: true },
        { kind: 'slot', slotId: 'person' },
        { kind: 'fixed', text: ', what are we ' },
        { kind: 'fixed', text: 'missing ', stress: true },
        { kind: 'fixed', text: 'from your side?' },
      ],
      slots: [
        { id: 'person', label: 'remote colleague', options: ['Omar', 'the Bengaluru team', 'Aiko'] },
      ],
      mouthCue: 'Slow slightly on the person\'s name and leave a real 3-second pause after asking.',
    },
  ],
  '14': [
    {
      id: 'b14-f1',
      cueId: 'b14-f1',
      situation: 'Give a crisp 30-second update to busy leaders without rambling',
      segments: [
        { kind: 'fixed', text: 'Short version: ' },
        { kind: 'slot', slotId: 'status' },
        { kind: 'fixed', text: '. The ' },
        { kind: 'fixed', text: 'one decision ', stress: true },
        { kind: 'fixed', text: 'I need today is ' },
        { kind: 'slot', slotId: 'ask' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'status', label: 'status', options: ['the pilot cut alerts by 38%', 'Q2 onboarding is ahead of plan', 'factory yield hit 97%'] },
        { id: 'ask', label: 'ask', options: ['clearing two more hubs', 'approving the $4k tool', 'locking the July date'] },
      ],
      mouthCue: 'Crisp pause after "Short version:" / steady emphasis on "ONE de-CI-sion".',
    },
    {
      id: 'b14-f2',
      cueId: 'b14-f2',
      situation: 'Defer a missing number during Q&A with total confidence',
      segments: [
        { kind: 'fixed', text: 'I don\'t have the exact ' },
        { kind: 'slot', slotId: 'metric' },
        { kind: 'fixed', text: ' in front of me. I\'ll ' },
        { kind: 'fixed', text: 'verify and send it ', stress: true },
        { kind: 'fixed', text: 'by ' },
        { kind: 'slot', slotId: 'time' },
        { kind: 'fixed', text: '.' },
      ],
      slots: [
        { id: 'metric', label: 'detail', options: ['warranty breakdown', 'Q1 churn split', 'per-unit freight cost'] },
        { id: 'time', label: 'when', options: ['3 p.m. today', 'tomorrow morning', 'the end of the day'] },
      ],
      mouthCue: 'Zero nervous rambling / calm steady cadence on "I\'ll VER-i-fy and send it".',
    },
  ],
}
