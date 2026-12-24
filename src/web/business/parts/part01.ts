// Part 1: Everyday Work Talk, Requests & Updates (Lessons 01-07)
// Spoken-first workplace conversations (desk, room, call) plus 3-channel invariance in Lesson 05.

import type { BusinessLessonData } from '../types'

export const PART_01_LESSONS: Record<string, BusinessLessonData> = {
  '01': {
    id: '01',
    partId: 1,
    title: 'Clear Requests & Context First',
    illustration: {
      src: 'assets/business/l01-channel.jpg',
      alt: 'Office professional preparing one clear workplace request at a sunlit Tokyo desk',
      tone: 'a',
    },
    ideaHeading: 'Put the ask, exact scope, and real cutoff upfront',
    ideaExplain: 'Whether you walk up to a desk, jump on a quick call, or drop a team chat note, give your colleague everything they need to answer in one go.',
    heroes: [
      {
        cueId: 'b01-p2',
        parts: [
          { text: 'Could you check', tone: 'a', arrow: 'specific action', pos: 'top' },
          { text: ' ' },
          { text: 'column D for tax', tone: 'b', arrow: 'exact scope', pos: 'bottom', align: 'center' },
          { text: ' by 14:00 JST?' },
        ],
      },
      {
        cueId: 'b01-p3',
        parts: [
          { text: 'FYI,', tone: 'a', arrow: 'info only', pos: 'bottom', align: 'right' },
          { text: ' the updated price sheet is in the folder. ' },
          { text: 'No action needed.', tone: 'b', arrow: 'clear boundary', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'Skip vague ' },
      { text: '"ASAP"' , underline: true },
      { text: ' or ' },
      { text: '"Got a sec?"', underline: true },
      { text: ' when you already know the exact section and real deadline. Keep sensitive coaching private; keep shared project timing visible to everyone affected.' },
    ],
    workspaceDemo: {
      heading: 'Hear it at the desk',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Quick Desk Check-In · Ops & Compliance',
      groupCueId: 'b01-dlg',
      participants: [
        { speaker: 'A', name: 'Kenji', initials: 'KJ', city: 'Tokyo', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Priya', initials: 'PR', city: 'Singapore', accent: 'UK', tone: 'teal' },
      ],
      weakLabel: 'Vague ask',
      strongLabel: 'Clear ask',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Kenji', role: 'Ops', accent: 'US', text: 'Hey Priya, quick question, can you look at that cold-chain spec sheet ASAP? Thanks!' },
        { id: 'w2', speaker: 'B', name: 'Priya', role: 'Compliance', accent: 'UK', text: 'Wait, which file and which section? And when do you actually need it?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Kenji', role: 'Ops', accent: 'US', text: 'Hi Priya, quick check on the Singapore spec sheet: could you confirm Section 3 on the battery label by 3 p.m. today? We need it to clear customs before pickup.', cueId: 'b01-s1' },
        { id: 's2', speaker: 'B', name: 'Priya', role: 'Compliance', accent: 'UK', text: 'Got it. Just Section 3, right? I\'ll check it right after lunch and confirm by 2 p.m.', cueId: 'b01-s2' },
      ],
      weakTakeaway: 'Vague urgency forces two extra rounds of follow-up questions before work can even start.',
      strongTakeaway: 'Names the file, the exact section, the real 3 p.m. cutoff, and why it matters in one calm breath.',
    },
    phrases: [
      { id: 'b01-p1', cueId: 'b01-p1', runs: [{ text: 'Bringing this up here so ', tone: 'a' }, { text: 'Sales and Ops have the same cutoff date.' }], intent: 'Keep everyone aligned on one timeline' },
      { id: 'b01-p2', cueId: 'b01-p2', runs: [{ text: 'Could you check ', tone: 'a' }, { text: 'column D for tax ', tone: 'b' }, { text: 'by 14:00 JST? That is the only part I need.' }], intent: 'Bound the exact scope' },
      { id: 'b01-p3', cueId: 'b01-p3', runs: [{ text: 'FYI, ', tone: 'a' }, { text: 'the updated price sheet is in the folder. ' }, { text: 'No action needed.', tone: 'b' }], intent: 'Mark zero-action updates clearly' },
      { id: 'b01-p4', cueId: 'b01-p4', runs: [{ text: 'When you have capacity this week, ', tone: 'a' }, { text: 'could you suggest two backup carriers?' }], intent: 'Signal true low urgency' },
    ],
    contrasts: [
      { insteadOf: 'Hi. Can you look at this ASAP?', say: 'Hi Mina, could you check Section 3 by 15:00 JST? Customs closes at 16:00.' },
      { insteadOf: 'Everyone, please see the attached draft.', say: 'Priya, could you confirm Section 3 by 15:00? For everyone else, just FYI.' },
    ],
    recapPoints: [
      [{ text: 'Put ' }, { text: 'shared work in channels', tone: 'a' }, { text: ' and ' }, { text: 'feedback or sensitive topics in DMs', tone: 'b' }, { text: '.' }],
      [{ text: 'Pack ' }, { text: 'ask + exact section + real deadline', tone: 'a' }, { text: ' into message one.' }],
      [{ text: 'Separate ' }, { text: 'FYI (no action)', tone: 'b' }, { text: ' from ' }, { text: 'Action needed (@owner)', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b01-q1',
        kind: 'choice',
        context: 'You need Finance (Mei) to confirm whether ¥180,000 includes installation before you send a quote at 16:00 JST.',
        question: 'Which request gets the cleanest answer?',
        options: [
          { id: 'a', text: 'Hey Mei, quick question when you have a sec!', correct: false, feedback: 'Leaves Mei waiting for the real question and hides the 16:00 JST cutoff.' },
          { id: 'b', text: 'Hi Mei, could you check the quote [link] by 15:00 JST? I only need to confirm whether ¥180,000 includes installation before we send it at 16:00.', correct: true, feedback: 'Exact scope, direct link, real deadline, and clear reason.' },
          { id: 'c', text: '@channel Can someone from Finance look at the quote ASAP please?', correct: false, feedback: 'Noisy @channel tag with no link and vague urgency.' },
        ],
      },
      {
        id: 'b01-q2',
        kind: 'choice',
        context: 'A junior teammate forgot to attach the customs sheet twice this week. You want to coach them.',
        question: 'Where should you send that message?',
        options: [
          { id: 'a', text: 'In #ops-apac-shipments so everyone learns from the mistake.', correct: false, feedback: 'Public correction hurts trust. Coaching belongs in a private DM or 1-on-1.' },
          { id: 'b', text: 'In a private DM, asking for a quick 5-minute sync to review the pre-send checklist.', correct: true, feedback: 'Protects trust while fixing the workflow.' },
          { id: 'c', text: 'Email their manager and CC the teammate.', correct: false, feedback: 'Escalating before a private conversation creates avoidable tension.' },
        ],
      },
      {
        id: 'b01-q3',
        kind: 'rewrite',
        context: 'Rewrite: "Hi. Can you check the pricing file ASAP? Thanks." You need column C checked by 14:00 JST for today\'s client call.',
        question: 'Write one crisp message:',
        sampleAnswer: 'Hi [Name], could you check column C in the pricing file [link] by 14:00 JST? We need it verified before today\'s client call.',
        checkKeywords: ['column', '14:00', 'client'],
        hint: 'Include column C, the 14:00 JST cutoff, and today\'s client call.',
      },
    ],
  },

  '02': {
    id: '02',
    partId: 1,
    title: 'Confirming Ownership & Sign-Off',
    illustration: {
      src: 'assets/business/l02.jpg',
      alt: 'Two coworkers over a laptop while a finance approver holds a stamped folder nearby',
      tone: 'b',
    },
    ideaHeading: 'Separate seeing, owning, and approving',
    ideaExplain: 'A thumbs-up reaction or "looks good" from a teammate does not authorize spend or assign work. Name the owner and ask for explicit sign-off.',
    heroes: [
      {
        cueId: 'b02-h1',
        parts: [
          { text: 'I\'ll own', tone: 'a', arrow: 'clear owner', pos: 'top' },
          { text: ' the supplier draft; Finance still needs to ' },
          { text: 'sign off', tone: 'b', arrow: 'formal approval', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b02-h2',
        parts: [
          { text: 'Got it.', tone: 'a', arrow: 'seen only', pos: 'bottom', align: 'right' },
          { text: ' I\'ll check stock and ' },
          { text: 'confirm by 15:00', tone: 'b', arrow: 'explicit next step', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'A ' },
      { text: '👍 reaction', underline: true },
      { text: ' can mean "seen," "nice work," or "agreed." For budget, pricing, or release gates, always get ' },
      { text: 'written confirmation from the actual approver', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear it in a team huddle',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Pricing Huddle · Sales & Finance',
      groupCueId: 'b02-dlg',
      participants: [
        { speaker: 'A', name: 'Sam', initials: 'SM', city: 'Chicago', accent: 'US', tone: 'amber' },
        { speaker: 'B', name: 'Elena', initials: 'EL', city: 'London', accent: 'UK', tone: 'plum' },
      ],
      weakLabel: 'Assumed approval',
      strongLabel: 'Confirmed sign-off',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Sam', role: 'Sales', accent: 'US', text: 'Everyone nodded on the 10% Q3 bundle discount earlier, so I\'m sending the new pricing deck to clients now.' },
        { id: 'w2', speaker: 'B', name: 'Elena', role: 'Finance', accent: 'UK', text: 'Hold on, I only said the draft looked clear. Finance hasn\'t signed off on 10% yet.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Sam', role: 'Sales', accent: 'US', text: 'Thanks for the quick feedback earlier. Just to be sure, Elena, is Finance signing off on the 10% Q3 discount, or should we hold the client deck until you confirm by 4 p.m.?', cueId: 'b02-s1' },
        { id: 's2', speaker: 'B', name: 'Elena', role: 'Finance', accent: 'UK', text: 'Good check. Hold it until 3 p.m. I\'ll confirm for pilot accounts up to 200 units and drop you a one-line approval.', cueId: 'b02-s2' },
      ],
      weakTakeaway: 'Treating casual nods or "sounds good" as formal approval nearly sent unauthorized pricing to clients.',
      strongTakeaway: 'Separates peer feedback from formal sign-off cleanly in ten spoken seconds.',
    },
    phrases: [
      { id: 'b02-p1', cueId: 'b02-p1', runs: [{ text: 'Happy to ', tone: 'a' }, { text: 'review the draft ', tone: 'b' }, { text: 'if that helps.' }], intent: 'Offer bounded help without silently owning everything' },
      { id: 'b02-p2', cueId: 'b02-p2', runs: [{ text: 'Maya is the ', tone: 'a' }, { text: 'point of contact', tone: 'b' }, { text: ', not the person approving refunds.' }], intent: 'Clarify contact vs. decision authority' },
      { id: 'b02-p3', cueId: 'b02-p3', runs: [{ text: 'Can you confirm ', tone: 'a' }, { text: 'whether this is formal sign-off ', tone: 'b' }, { text: 'to place the order?' }], intent: 'Turn vague "LGTM" into clear authorization' },
      { id: 'b02-p4', cueId: 'b02-p4', runs: [{ text: 'Looping in Kenji ', tone: 'a' }, { text: 'for visibility; ', tone: 'b' }, { text: 'no action needed from Ops.' }], intent: 'Add someone without implying assignment' },
    ],
    contrasts: [
      { insteadOf: 'Everyone said "sounds good," so we are approved.', say: 'Elena, can you confirm Finance sign-off before we send this out?' },
      { insteadOf: 'Looping in Priya on this.', say: 'Looping in Priya so she owns the compliance check by Thursday.' },
    ],
    recapPoints: [
      [{ text: 'Distinguish ' }, { text: 'seen (👍 / noted)', tone: 'muted' }, { text: ', ' }, { text: 'owned (I will drive this)', tone: 'a' }, { text: ', and ' }, { text: 'approved (signed off)', tone: 'b' }, { text: '.' }],
      [{ text: 'Never treat a peer\'s ' }, { text: '"looks good to me"', tone: 'a' }, { text: ' as budget or legal sign-off.' }],
      [{ text: '"Looping someone in" shares context; ' }, { text: 'state explicitly if you need them to act', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b02-q1',
        kind: 'choice',
        context: 'You post a proposed refund policy change. Two peers add 👍 reactions, while the Legal lead has not replied yet.',
        question: 'What is the actual status?',
        options: [
          { id: 'a', text: 'Approved by consensus; publish it to support agents.', correct: false, feedback: 'Peer reactions never replace required owner approval.' },
          { id: 'b', text: 'Pending Legal sign-off; ask the Legal lead explicitly before changing anything.', correct: true, feedback: 'Exact right judgment. Keep the old policy live until the approver confirms.' },
          { id: 'c', text: 'Rejected because Legal stayed silent.', correct: false, feedback: 'Silence means unreviewed, not rejected.' },
        ],
      },
      {
        id: 'b02-q2',
        kind: 'choice',
        context: 'A teammate writes "LGTM!" on your $12,000 vendor quote in team chat.',
        question: 'What is the safest reply?',
        options: [
          { id: 'a', text: 'Great, I\'ll tell the vendor to start production today!', correct: false, feedback: 'LGTM is review feedback, not automatically purchase authorization.' },
          { id: 'b', text: 'Thanks! Just to confirm, does Procurement still need to issue the PO before we give the vendor a green light?', correct: true, feedback: 'Verifies the actual approval gate cleanly.' },
          { id: 'c', text: 'Thanks, I\'ll ignore Procurement since you approved it.', correct: false, feedback: 'Skipping formal spend gates causes serious compliance trouble.' },
        ],
      },
      {
        id: 'b02-q3',
        kind: 'rewrite',
        context: 'Your manager asks: "Can you take care of the warehouse audit?" You can gather the data by Friday, but Finance must approve any write-offs. Reply clearly.',
        question: 'Write your reply clarifying ownership vs. approval:',
        sampleAnswer: 'Got it. I\'ll own gathering the warehouse audit numbers by Friday, and then route any write-offs to Finance for sign-off.',
        checkKeywords: ['own', 'friday', 'finance'],
        hint: 'Accept ownership of gathering the audit by Friday, and name Finance as the approver.',
      },
    ],
  },

  '03': {
    id: '03',
    partId: 1,
    title: 'Crisp Status Updates & Raising Blockers',
    illustration: {
      src: 'assets/business/l03.jpg',
      alt: 'Coordinator standing beside a clean glass whiteboard with neat task cards in sunlight',
      tone: 'a',
    },
    ideaHeading: 'Report Done, Waiting, and Next in three lines',
    ideaExplain: 'Replace vague "almost done" logs with what is finished, what is blocking you, and who can unblock it.',
    heroes: [
      {
        cueId: 'b03-h1',
        parts: [
          { text: 'Done:', tone: 'a', arrow: 'completed fact', pos: 'top' },
          { text: ' draft sent. ' },
          { text: 'Waiting on', tone: 'b', arrow: 'exact blocker', pos: 'bottom', align: 'center' },
          { text: ' Finance numbers. Next update tomorrow at 11:00.' },
        ],
      },
      {
        cueId: 'b03-h2',
        parts: [
          { text: 'I\'m blocked on', tone: 'a', arrow: 'stops progress', pos: 'bottom', align: 'right' },
          { text: ' customs sign-off. ' },
          { text: 'Impact:', tone: 'b', arrow: 'why it matters', pos: 'bottom', align: 'left' },
          { text: ' Thursday pickup slips.' },
        ],
      },
    ],
    note: [
      { text: 'A ' },
      { text: 'blocker', underline: true },
      { text: ' stops work right now; a ' },
      { text: 'risk', underline: true },
      { text: ' might hurt delivery later. Never write "almost done" without stating ' },
      { text: 'what step remains', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a 20-second standup update',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Morning Standup · Operations Team',
      groupCueId: 'b03-dlg',
      participants: [
        { speaker: 'A', name: 'Taro', initials: 'TR', city: 'Osaka', accent: 'US', tone: 'amber' },
        { speaker: 'B', name: 'Priya', initials: 'PR', city: 'Singapore', accent: 'UK', tone: 'teal' },
      ],
      weakLabel: 'Rambling update',
      strongLabel: 'Done / Blocker / Next',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Taro', role: 'Ops', accent: 'US', text: 'So yesterday we spent all afternoon packing boxes and checking sensors, we\'re basically almost done, except labels won\'t print because some code is missing, so yeah, pretty busy!' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Taro', role: 'Ops', accent: 'US', text: 'Quick update on Osaka: all 40 sensors are packed and QA-checked. Right now we\'re blocked on the export permit code, so Friday pickup is at risk. Priya, could you share that code by 10 a.m.?', cueId: 'b03-s1' },
        { id: 's2', speaker: 'B', name: 'Priya', role: 'Compliance', accent: 'UK', text: 'Yes, I\'ll send the permit code right after standup so you can print labels before lunch.', cueId: 'b03-s2' },
      ],
      weakTakeaway: 'Buries the real blocker inside "almost done" with no impact and nobody asked to unblock it.',
      strongTakeaway: 'Three crisp spoken beats: what is done, what is blocked, and who can clear it.',
    },
    phrases: [
      { id: 'b03-p1', cueId: 'b03-p1', runs: [{ text: 'We\'ve finished the draft; ', tone: 'a' }, { text: 'we\'re waiting on ', tone: 'b' }, { text: 'Hana\'s review.' }], intent: 'Give status plus dependency without sounding defensive' },
      { id: 'b03-p2', cueId: 'b03-p2', runs: [{ text: 'This isn\'t blocking us yet, ', tone: 'b' }, { text: 'but it puts Friday\'s launch at risk.', tone: 'a' }], intent: 'Flag an early risk cleanly' },
      { id: 'b03-p3', cueId: 'b03-p3', runs: [{ text: 'While waiting on the permit, ', tone: 'b' }, { text: 'I\'ll prepare the packing list.', tone: 'a' }], intent: 'Show momentum while unblocked work continues' },
      { id: 'b03-p4', cueId: 'b03-p4', runs: [{ text: 'No major changes today. ', tone: 'a' }, { text: 'Pilot stays on track for Wednesday.' }], intent: 'Keep calm green updates brief' },
    ],
    contrasts: [
      { insteadOf: 'We are almost done with the rollout.', say: '28 of 30 units are tested; 2 await firmware upload by 15:00.' },
      { insteadOf: 'I can\'t finish this because IT didn\'t reply.', say: 'Blocked on IT drive access; @IT-help, can you approve ticket #412 today?' },
    ],
    recapPoints: [
      [{ text: 'Use ' }, { text: 'Done / Blocker / Next', tone: 'a' }, { text: ' so readers scan status in five seconds.' }],
      [{ text: 'Separate ' }, { text: 'on track', tone: 'b' }, { text: ', ' }, { text: 'at risk', tone: 'warn' }, { text: ', and ' }, { text: 'blocked', tone: 'a' }, { text: '.' }],
      [{ text: 'Always pair a blocker with ' }, { text: 'its impact and who can unblock it', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b03-q1',
        kind: 'choice',
        context: 'You finished testing 3 of 4 features. The fourth cannot start until Legal approves the privacy text, which could slip Friday\'s release.',
        question: 'Which standup update helps the team most?',
        options: [
          { id: 'a', text: 'Mostly done, just waiting on Legal for the last bit.', correct: false, feedback: 'Hides the Friday release risk and gives no actionable request.' },
          { id: 'b', text: 'Done: 3 of 4 features passed QA. Blocked: feature 4 needs Legal privacy sign-off. Impact: Friday release at risk unless approved by Thursday noon.', correct: true, feedback: 'Crystal-clear progress, exact blocker, and visible schedule impact.' },
          { id: 'c', text: 'Legal is holding everyone up again so Friday is dead.', correct: false, feedback: 'Blaming teammates triggers friction without proposing a cutoff.' },
        ],
      },
      {
        id: 'b03-q2',
        kind: 'choice',
        context: 'A typhoon may delay next week\'s container ship, though packing is still running normally today.',
        question: 'How should you label this in your status update?',
        options: [
          { id: 'a', text: 'Blocked: packing cannot continue.', correct: false, feedback: 'Work is still moving today, so it is not blocked.' },
          { id: 'b', text: 'Risk: packing is on track, but next week\'s ocean freight may slip due to weather; checking air backup.', correct: true, feedback: 'Distinguishes an active task from a future risk with mitigation.' },
          { id: 'c', text: 'Done: everything is fine.', correct: false, feedback: 'Hiding an obvious weather risk surprises stakeholders later.' },
        ],
      },
      {
        id: 'b03-q3',
        kind: 'rewrite',
        context: 'Turn this into a 3-part status note: You checked 18 of 20 invoices, 2 are missing PO numbers from Ops, and you need them by 16:00 JST.',
        question: 'Write a crisp Done / Blocker / Next update:',
        sampleAnswer: 'Done: 18 of 20 invoices cleared. Blocker: 2 invoices are missing PO numbers. Next: @Ops, could you add them by 16:00 JST so we close today?',
        checkKeywords: ['18', 'po', '16:00'],
        hint: 'Include completed count (18/20), missing PO numbers, and the 16:00 JST ask.',
      },
    ],
  },

  '04': {
    id: '04',
    partId: 1,
    title: 'Confirming Scope & Stopping Scope Creep',
    illustration: {
      src: 'assets/business/l04.jpg',
      alt: 'Product lead drawing a clean boundary box on a notebook across a wooden office table',
      tone: 'b',
    },
    ideaHeading: 'Name what is in, what is out, and what "done" means',
    ideaExplain: 'Most late projects fail before day one because scope was vague. Put explicit exclusions in writing early and park new extras cleanly.',
    heroes: [
      {
        cueId: 'b04-h1',
        parts: [
          { text: 'This pilot covers ' },
          { text: 'Tokyo and Osaka', tone: 'a', arrow: 'in scope', pos: 'top' },
          { text: '; ' },
          { text: 'returns automation', tone: 'b', arrow: 'explicit exclusion', pos: 'bottom', align: 'center' },
          { text: ' is phase two.' },
        ],
      },
      {
        cueId: 'b04-h2',
        parts: [
          { text: 'That\'s a strong idea; let\'s ' },
          { text: 'track it separately', tone: 'a', arrow: 'parks cleanly', pos: 'bottom', align: 'right' },
          { text: ' so it does not ' },
          { text: 'block Friday', tone: 'b', arrow: 'protects deadline', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: '"Out of scope" means ' },
      { text: 'excluded from this phase, not unimportant', underline: true },
      { text: '. Always confirm ' },
      { text: 'two testable acceptance criteria', underline: true },
      { text: ' before starting work.' },
    ],
    workspaceDemo: {
      heading: 'Hear scope pushback live',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Pilot Check-In · Product & Regional Sales',
      groupCueId: 'b04-dlg',
      participants: [
        { speaker: 'A', name: 'Marco', initials: 'MC', city: 'Milan', accent: 'AU', tone: 'amber' },
        { speaker: 'B', name: 'Yuki', initials: 'YK', city: 'Tokyo', accent: 'US', tone: 'plum' },
      ],
      weakLabel: 'Silent scope creep',
      strongLabel: 'Clean tradeoff',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Marco', role: 'Sales', accent: 'AU', text: 'Love the pilot dashboard! Could we also squeeze in Korean, Chinese, and custom PDF exports before Friday\'s demo?' },
        { id: 'w2', speaker: 'B', name: 'Yuki', role: 'Product', accent: 'US', text: 'Sure, we can try to fit those in somehow!' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Marco', role: 'Sales', accent: 'AU', text: 'Love the pilot dashboard! Could we add Korean, Chinese, and custom PDF exports before Friday\'s demo?', cueId: 'b04-s1' },
        { id: 's2', speaker: 'B', name: 'Yuki', role: 'Product', accent: 'US', text: 'Great ideas for Phase 2. To hit Friday, scope stays on English and Japanese alerts. We can log those for next sprint, or push the demo to May 22 if you want them included. Which do you prefer?', cueId: 'b04-s2' },
      ],
      weakTakeaway: 'Saying "we can try" silently adds two weeks of work without moving Friday\'s launch.',
      strongTakeaway: 'Welcomes the idea warmly, protects Friday, and hands back a clear scope-or-date choice.',
    },
    phrases: [
      { id: 'b04-p1', cueId: 'b04-p1', runs: [{ text: 'Just to confirm scope: ', tone: 'a' }, { text: 'setup is included; ', tone: 'b' }, { text: 'staff training is separate.' }], intent: 'Lock boundaries before kickoff' },
      { id: 'b04-p2', cueId: 'b04-p2', runs: [{ text: 'We\'ll call this done once ', tone: 'a' }, { text: 'all three alert fields export cleanly.', tone: 'b' }], intent: 'Set testable acceptance criteria' },
      { id: 'b04-p3', cueId: 'b04-p3', runs: [{ text: 'Useful idea, though it ', tone: 'b' }, { text: 'doesn\'t need to block this release.', tone: 'a' }], intent: 'Defer extras without dismissing them' },
      { id: 'b04-p4', cueId: 'b04-p4', runs: [{ text: 'Adding custom exports ', tone: 'b' }, { text: 'moves launch by five working days. ', tone: 'a' }, { text: 'Which do you prefer?' }], intent: 'Expose the real tradeoff' },
    ],
    contrasts: [
      { insteadOf: 'Okay, we\'ll try to squeeze that in too.', say: 'That is outside phase-one scope. We can log it for sprint two or push launch to May 22.' },
      { insteadOf: 'We\'ll make the report better.', say: 'Done means load time under two seconds and zero missing invoice lines.' },
    ],
    recapPoints: [
      [{ text: 'Confirm ' }, { text: 'in scope, out of scope, and acceptance criteria', tone: 'a' }, { text: ' before building.' }],
      [{ text: 'Never agree to mid-sprint extras ' }, { text: 'without trading timeline or another task', tone: 'b' }, { text: '.' }],
      [{ text: 'Log parked ideas visibly so stakeholders feel heard ' }, { text: 'without derailing launch', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b04-q1',
        kind: 'choice',
        context: 'Three days before launch, Sales asks to add a brand-new regional currency converter to the pilot.',
        question: 'What is the cleanest response?',
        options: [
          { id: 'a', text: 'No problem, we\'ll work the weekend to add it.', correct: false, feedback: 'Silently rewards scope creep and creates quality risk.' },
          { id: 'b', text: 'Good idea for phase two. Keeping Friday\'s launch means USD and JPY only; adding multi-currency moves launch to next Thursday. Which should we prioritize?', correct: true, feedback: 'Respectful, protects scope, and gives the stakeholder an honest choice.' },
          { id: 'c', text: 'That is completely impossible, stop asking for changes.', correct: false, feedback: 'Defensive tone damages cross-team collaboration.' },
        ],
      },
      {
        id: 'b04-q2',
        kind: 'choice',
        context: 'You are starting a warehouse label redesign. Which line defines clear acceptance criteria?',
        options: [
          { id: 'a', text: 'The new labels should look much cleaner and more modern.', correct: false, feedback: 'Subjective wording guarantees endless revisions.' },
          { id: 'b', text: 'Done means barcode scans in under 1 second on existing handhelds and fits the 100x50mm thermal roll.', correct: true, feedback: 'Concrete, testable, and impossible to misread.' },
          { id: 'c', text: 'Everyone on the team feels happy with the design.', correct: false, feedback: 'Not measurable or bounded.' },
        ],
      },
      {
        id: 'b04-q3',
        kind: 'rewrite',
        context: 'Confirm scope for a two-week store trial: hardware setup and email alerts are included; legacy ERP integration is excluded.',
        question: 'Write one clear scope-confirmation sentence:',
        sampleAnswer: 'Just to confirm scope, the two-week trial covers hardware setup and email alerts; legacy ERP integration is out of scope for phase one.',
        checkKeywords: ['setup', 'erp', 'scope'],
        hint: 'Name what is included (setup + alerts) and explicitly mark ERP integration out of scope.',
      },
    ],
  },

  '05': {
    id: '05',
    partId: 1,
    title: 'Target, Estimate (ETA) & Commitment',
    illustration: {
      src: 'assets/business/l05-shipment.jpg',
      alt: 'Logistics coordinator checking a tablet beside neatly packed sensor crates',
      tone: 'b',
    },
    ideaHeading: 'Promise the next update, not an unverified arrival',
    ideaExplain: 'Target, estimate, and commitment are three separate states. When a dependency is still open, lock the exact time of your next update.',
    heroes: [
      {
        cueId: 'b05-p1',
        parts: [
          { text: 'Friday is our ' },
          { text: 'current estimate', tone: 'a', arrow: 'not a guarantee', pos: 'top' },
          { text: ', ' },
          { text: 'assuming', tone: 'b', arrow: 'the condition', pos: 'bottom', align: 'right' },
          { text: ' the carrier confirms pickup by noon.' },
        ],
      },
      {
        cueId: 'b05-p3',
        parts: [
          { text: 'I will ' },
          { text: 'update you by 15:00 JST', tone: 'a', arrow: 'your real promise', pos: 'bottom', align: 'right' },
          { text: ' either way, even if timing is ' },
          { text: 'still pending', tone: 'b', arrow: 'stays honest', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'An ' },
      { text: 'ETA is an estimate, not a promise', underline: true },
      { text: '. When you shift from team chat to a client email, tone changes, ' },
      { text: 'never the factual commitment', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Same facts across Team Chat & Email',
      kind: 'channel-morph',
      variants: [
        {
          id: 'peer',
          label: 'Team Chat',
          appKind: 'slack',
          channel: '#sg-rollout',
          slackMessages: [
            { sender: 'Claire', initials: 'CL', avatarTone: 'plum', time: '10:05', text: 'Singapore hospital is asking if the 40 sensors will definitely land Friday.' },
            {
              sender: 'Ren',
              initials: 'RN',
              avatarTone: 'teal',
              time: '10:08',
              text: 'Heads-up: the SG order is on hold waiting on Finance freight sign-off. We need approval by 14:00 JST today to keep Friday as our target. I will update the client by Thursday noon JST either way.',
              runs: [
                { text: 'Heads-up: ', tone: 'a' },
                { text: 'the SG order is on hold waiting on Finance freight sign-off. ' },
                { text: 'We need approval by 14:00 JST today ', tone: 'b' },
                { text: 'to keep Friday as our target. ' },
                { text: 'I will update the client by Thursday noon JST either way.', tone: 'a' },
              ],
              reactions: ['👍 2'],
              cueId: 'b05-v-peer',
            },
          ],
          takeaway: 'Internal team chat: short, names the exact dependency (Finance) and cutoff (14:00 JST).',
        },
        {
          id: 'manager',
          label: 'Manager',
          appKind: 'slack',
          channel: '@ops-director',
          slackMessages: [
            {
              sender: 'Ren',
              initials: 'RN',
              avatarTone: 'teal',
              time: '10:11',
              text: 'Friday delivery is at risk: the 40-unit Singapore order is awaiting Finance freight approval. If we get sign-off by 14:00 JST today, Friday remains achievable; otherwise dispatch shifts to Monday. Can you nudge Finance? Next client update goes out Thursday at 12:00 JST.',
              runs: [
                { text: 'Friday delivery is at risk: ', tone: 'warn' },
                { text: 'the 40-unit Singapore order is awaiting Finance freight approval. ' },
                { text: 'If we get sign-off by 14:00 JST today, ', tone: 'b' },
                { text: 'Friday remains achievable; otherwise dispatch shifts to Monday. ' },
                { text: 'Can you nudge Finance? Next client update goes out Thursday at 12:00 JST.', tone: 'a' },
              ],
              cueId: 'b05-v-manager',
            },
          ],
          takeaway: 'Manager DM: leads with risk, states the consequence (Monday slip), and asks for one action.',
        },
        {
          id: 'client',
          label: 'Client Email',
          appKind: 'email',
          email: {
            from: 'Ren Sato <ren@kestrelsystems.com>',
            to: 'Rachel Tan <r.tan@sghospital.sg>',
            subject: 'Update: 40 cold-chain sensors delivery schedule',
            time: '10:18 JST',
            attachment: 'SG_Rollout_Schedule.pdf',
            cueId: 'b05-v-client',
            lines: [
              [{ text: 'Hi Rachel,' }],
              [{ text: 'We are completing final shipping clearance for your 40 sensors. ' }, { text: 'Friday remains our delivery target, ', tone: 'b' }, { text: 'though I cannot confirm final arrival until the carrier locks the slot.' }],
              [{ text: 'I will send you an update by 12:00 JST tomorrow either way ', tone: 'a' }, { text: 'so your Saturday installation team can plan cleanly.' }],
              [{ text: 'Best,\nRen' }],
            ],
          },
          takeaway: 'Client email: drops internal blame, keeps uncertainty honest, and protects their Saturday crew.',
        },
      ],
    },
    phrases: [
      { id: 'b05-p1', cueId: 'b05-p1', runs: [{ text: 'Friday is our current estimate, ', tone: 'a' }, { text: 'assuming the carrier confirms pickup by noon.', tone: 'b' }], intent: 'Tie an ETA to its dependency' },
      { id: 'b05-p2', cueId: 'b05-p2', runs: [{ text: 'We can hit Thursday ', tone: 'a' }, { text: 'if Finance signs off by 14:00 JST; ', tone: 'b' }, { text: 'otherwise, Monday is realistic.' }], intent: 'Present a clean conditional choice' },
      { id: 'b05-p3', cueId: 'b05-p3', runs: [{ text: 'I will update you by 15:00 JST tomorrow ', tone: 'a' }, { text: 'either way, even if timing is still pending.', tone: 'b' }], intent: 'Commit to the update time' },
      { id: 'b05-p4', cueId: 'b05-p4', runs: [{ text: 'I can commit to sending tracking today; ', tone: 'a' }, { text: 'I cannot guarantee customs clearance by Friday.', tone: 'warn' }], intent: 'Separate what you control' },
    ],
    contrasts: [
      { insteadOf: 'Should be there Friday, no problem!', say: 'Friday is the target if pickup clears today. I will confirm by noon tomorrow.' },
      { insteadOf: 'I will let you know once we hear back.', say: 'I will send a status update by 16:00 JST tomorrow either way.' },
    ],
    recapPoints: [
      [{ text: 'Keep four states separate: ' }, { text: 'target / estimate / commitment / confirmed result', tone: 'a' }, { text: '.' }],
      [{ text: 'When delivery is unconfirmed, ' }, { text: 'lock the exact time of your next update', tone: 'b' }, { text: '.' }],
      [{ text: 'Moving from team chat to email changes tone, ' }, { text: 'never the factual promise', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b05-q1',
        kind: 'choice',
        context: 'Your supplier says valves "should arrive Tuesday," with no tracking yet. Your client asks: "Can we book installers for Wednesday morning?"',
        question: 'Which reply protects trust without over-promising?',
        options: [
          { id: 'a', text: 'Yes, Tuesday is the ETA so Wednesday morning should work fine.', correct: false, feedback: 'Turns an unverified ETA into an implied go-ahead for installers.' },
          { id: 'b', text: 'Tuesday is our current estimate, but the supplier has not confirmed dispatch yet. Hold off on locking Wednesday morning until my update at 14:00 JST tomorrow.', correct: true, feedback: 'Honest about the open step, protects their crew, and locks an exact update time.' },
          { id: 'c', text: 'Our supplier is being slow again, so I have no idea when they will show up.', correct: false, feedback: 'Blames a partner and gives zero next step.' },
        ],
      },
      {
        id: 'b05-q2',
        kind: 'choice',
        context: 'Read this line: "I\'ll send you an update by 3 p.m. JST today."',
        question: 'What has the speaker actually committed to?',
        options: [
          { id: 'a', text: 'Fixing the entire issue by 3 p.m. JST.', correct: false, feedback: 'No. It promises information, not resolution.' },
          { id: 'b', text: 'Sharing current status by 3 p.m. JST, even if the fix is still underway.', correct: true, feedback: 'Exactly. Update commitment and delivery commitment are separate.' },
          { id: 'c', text: 'Guaranteeing the final shipping date by 3 p.m. JST.', correct: false, feedback: 'Only if they explicitly promised confirmation.' },
        ],
      },
      {
        id: 'b05-q3',
        kind: 'rewrite',
        context: 'Your warehouse packed the order, but the courier has not confirmed pickup. Rewrite: "It will definitely arrive Thursday." Commit to an 11:00 JST update tomorrow.',
        question: 'Write a clear client reply:',
        sampleAnswer: 'Your order is packed and Thursday remains our current estimate. The courier has not confirmed pickup yet, so I will update you by 11:00 JST tomorrow either way.',
        checkKeywords: ['estimate', '11:00', 'update'],
        hint: 'Mark Thursday as an estimate and promise an update by 11:00 JST tomorrow.',
      },
    ],
  },

  '06': {
    id: '06',
    partId: 1,
    title: 'Global Time Zones & Clean Handoffs',
    illustration: {
      src: 'assets/business/l06.jpg',
      alt: 'Split evening and morning sunlit desk evoking smooth Tokyo to London timezone handoff',
      tone: 'a',
    },
    ideaHeading: 'State the exact time zone and lock the handoff',
    ideaExplain: 'Never rely on "EOD" or "tomorrow" across borders. Hand work off with current state, one link, and explicit next-owner acceptance.',
    heroes: [
      {
        cueId: 'b06-h1',
        parts: [
          { text: 'Could we meet ' },
          { text: 'Tue 14 May at 09:00 BST', tone: 'a', arrow: 'explicit date + zone', pos: 'top' },
          { text: ' (' },
          { text: '17:00 JST', tone: 'b', arrow: 'their local time', pos: 'bottom', align: 'left' },
          { text: ')?' },
        ],
      },
      {
        cueId: 'b06-h2',
        parts: [
          { text: 'Handing over', tone: 'a', arrow: 'clear transfer', pos: 'bottom', align: 'right' },
          { text: ' carrier ticket #408. ' },
          { text: 'Can you confirm', tone: 'b', arrow: 'closes the loop', pos: 'bottom', align: 'left' },
          { text: ' you can pick this up?' },
        ],
      },
    ],
    note: [
      { text: 'A handoff is ' },
      { text: 'not finished when you log off', underline: true },
      { text: '; it is finished when the next teammate has ' },
      { text: 'access, context, and confirms ownership', underline: true },
      { text: '. Always convert times to both zones.' },
    ],
    workspaceDemo: {
      heading: 'Hear a Tokyo-to-London shift handoff',
      kind: 'call-contrast',
      setting: 'call',
      callTitle: 'End-of-Day Handover Call · Tokyo -> London',
      groupCueId: 'b06-dlg',
      participants: [
        { speaker: 'A', name: 'Kenji', initials: 'KJ', city: 'Tokyo · 17:45 JST', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Liam', initials: 'LM', city: 'London · 09:45 BST', accent: 'UK', tone: 'teal' },
      ],
      weakLabel: 'Fuzzy sign-off',
      strongLabel: 'Clean handover',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Kenji', role: 'Tokyo Ops', accent: 'US', text: 'Hey Liam, signing off for the day! The carrier still hasn\'t replied about Berlin, could you handle it by EOD?' },
        { id: 'w2', speaker: 'B', name: 'Liam', role: 'London Ops', accent: 'UK', text: 'Wait, which order number, who is the carrier contact, and Tokyo EOD or London EOD?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Kenji', role: 'Tokyo Ops', accent: 'US', text: 'Handing over Berlin shipment 408 to you, Liam. Pallets are packed and customs docs are in the shared folder. The one open item is pickup time: if DHL doesn\'t confirm by 11 a.m. London time, please give them a quick call. Got everything you need?', cueId: 'b06-s1' },
        { id: 's2', speaker: 'B', name: 'Liam', role: 'London Ops', accent: 'UK', text: 'Confirmed, I see folder 408 right here. I\'ll chase DHL at 11 a.m. BST if they haven\'t emailed.', cueId: 'b06-s2' },
      ],
      weakTakeaway: 'No order number, no explicit time zone, and no confirmation leaves London scrambling.',
      strongTakeaway: 'Done, open item, explicit London time, and live confirmation in two clean turns.',
    },
    phrases: [
      { id: 'b06-p1', cueId: 'b06-p1', runs: [{ text: 'My EOD is earlier than yours; ', tone: 'b' }, { text: 'could we use 12:00 UTC as the cutoff?', tone: 'a' }], intent: 'Remove EOD ambiguity globally' },
      { id: 'b06-p2', cueId: 'b06-p2', runs: [{ text: 'Sending now for your morning; ', tone: 'a' }, { text: 'no need to reply outside working hours.', tone: 'b' }], intent: 'Respect global boundaries warmly' },
      { id: 'b06-p3', cueId: 'b06-p3', runs: [{ text: 'OOO Friday, back Monday. ', tone: 'a' }, { text: 'Please ping Aki for urgent order changes.', tone: 'b' }], intent: 'State leave plus clear coverage' },
      { id: 'b06-p4', cueId: 'b06-p4', runs: [{ text: 'I\'ll take it from here ', tone: 'a' }, { text: 'and update the client once pickup confirms.', tone: 'b' }], intent: 'Accept a handoff cleanly' },
    ],
    contrasts: [
      { insteadOf: 'Send this by EOD tomorrow.', say: 'Please send this by 17:00 JST (09:00 BST) on Thursday 14 May.' },
      { insteadOf: 'Signing off, see the notes above.', say: 'Handing over to Liam: pallets are packed, docs are linked, pending carrier pickup.' },
    ],
    recapPoints: [
      [{ text: 'Replace "EOD" and "tomorrow" with ' }, { text: 'day + date + both time zones', tone: 'a' }, { text: '.' }],
      [{ text: 'Every handoff names ' }, { text: 'done, pending, file link, and next owner', tone: 'b' }, { text: '.' }],
      [{ text: 'Wait for explicit ' }, { text: 'recipient confirmation', tone: 'a' }, { text: ' before calling a handover complete.' }],
    ],
    practice: [
      {
        id: 'b06-q1',
        kind: 'choice',
        context: 'You are in Tokyo (JST) scheduling a 20-minute sync with a colleague in Chicago (CDT).',
        question: 'Which invite line prevents confusion?',
        options: [
          { id: 'a', text: 'Let\'s meet tomorrow at 8!', correct: false, feedback: 'AM or PM? Whose tomorrow? Which time zone?' },
          { id: 'b', text: 'Does Wed 15 May at 08:30 JST (Tue 14 May, 18:30 CDT) work for you?', correct: true, feedback: 'Explicit day, date, and both local zones eliminate all calendar errors.' },
          { id: 'c', text: 'Let\'s sync sometime before EOD Tuesday.', correct: false, feedback: 'Vague and ambiguous across the International Date Line.' },
        ],
      },
      {
        id: 'b06-q2',
        kind: 'choice',
        context: 'You are taking Friday off and a live supplier quote needs follow-up.',
        question: 'Which OOO note is most helpful?',
        options: [
          { id: 'a', text: 'OOO Friday!', correct: false, feedback: 'Gives zero coverage for the live quote.' },
          { id: 'b', text: 'OOO Friday 16 May, back Monday. For the Osaka supplier quote [link], @Mina is covering and has folder access.', correct: true, feedback: 'Clear return date, named backup, and verified access.' },
          { id: 'c', text: 'Off Friday, I\'ll try to check messages from the airport.', correct: false, feedback: 'Creates fuzzy expectations instead of real coverage.' },
        ],
      },
      {
        id: 'b06-q3',
        kind: 'rewrite',
        context: 'Hand off an open client invoice mismatch (#1508) to London (Claire): invoice is attached, discrepancy is 10 units, and accounts needs a reply by 14:00 BST.',
        question: 'Write a crisp handoff note:',
        sampleAnswer: 'Handing over invoice #1508 [link] to @Claire. Pending: 10-unit discrepancy with supplier. Next: follow up with accounts if unresolved by 14:00 BST. Can you confirm?',
        checkKeywords: ['1508', '10', '14:00'],
        hint: 'Include invoice #1508, the 10-unit discrepancy, and the 14:00 BST checkpoint.',
      },
    ],
  },

  '07': {
    id: '07',
    partId: 1,
    title: 'Tactful Follow-Ups & Closing the Loop',
    illustration: {
      src: 'assets/business/l07.jpg',
      alt: 'Professional closing a neat folder beside a delivered box on a sunny desk',
      tone: 'b',
    },
    ideaHeading: 'Follow up with context, then close with proof',
    ideaExplain: 'Empty "just checking in" pings feel nagging and force people to dig. Restate the ask calmly with impact, and confirm completion cleanly.',
    heroes: [
      {
        cueId: 'b07-h1',
        parts: [
          { text: 'Checking in on', tone: 'a', arrow: 'calm opener', pos: 'top' },
          { text: ' the supplier form. Are we still on track for ' },
          { text: 'Thursday noon', tone: 'b', arrow: 'specific date', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b07-h2',
        parts: [
          { text: 'Closing the loop:', tone: 'a', arrow: 'signals completion', pos: 'bottom', align: 'right' },
          { text: ' corrected quote uploaded. ' },
          { text: 'Please flag any issue by Friday.', tone: 'b', arrow: 'clear finish line', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'Skip ' },
      { text: '"Just a friendly reminder"', underline: true },
      { text: ', which surveys rank among the most passive-aggressive workplace phrases. State ' },
      { text: 'the item, why timing matters, and an easy out', underline: true },
      { text: ' if dates moved.' },
    ],
    workspaceDemo: {
      heading: 'Hear a tactful follow-up call',
      kind: 'call-contrast',
      setting: 'call',
      callTitle: 'Vendor Follow-Up · Production Schedule',
      groupCueId: 'b07-dlg',
      participants: [
        { speaker: 'A', name: 'Ren', initials: 'RN', city: 'Tokyo', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Sydney', accent: 'AU', tone: 'teal' },
      ],
      weakLabel: 'Pushy nudge',
      strongLabel: 'Context-first follow-up',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Ren', role: 'Ops', accent: 'US', text: 'Hi Hannah, just a friendly reminder that I still haven\'t heard back from my last email. Can you send it ASAP?' },
        { id: 'w2', speaker: 'B', name: 'Hannah', role: 'Supplier', accent: 'AU', text: 'Oh, sorry, which quote was that again?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Ren', role: 'Ops', accent: 'US', text: 'Hi Hannah, checking back on the revised quote for the 200 sensor casings. Are we still on track to get the PDF by 3 p.m. tomorrow? We lock our May production schedule Thursday.', cueId: 'b07-s1' },
        { id: 's2', speaker: 'B', name: 'Hannah', role: 'Supplier', accent: 'AU', text: 'Thanks for the context, Ren. Yes, pricing is ready and I\'ll send it over before noon tomorrow.', cueId: 'b07-s2' },
      ],
      weakTakeaway: 'Sounds irritated while hiding what document is needed and why timing matters.',
      strongTakeaway: 'Zero guilt trip: names the exact item, real cutoff, and invites an honest schedule update.',
    },
    phrases: [
      { id: 'b07-p1', cueId: 'b07-p1', runs: [{ text: 'Following up on ', tone: 'a' }, { text: 'the supplier form. Are we still on track for Thursday?', tone: 'b' }], intent: 'Calm pre-deadline nudge' },
      { id: 'b07-p2', cueId: 'b07-p2', runs: [{ text: 'If timing has shifted, ', tone: 'b' }, { text: 'please let me know so I can adjust the schedule.', tone: 'a' }], intent: 'Make honesty easy after a missed date' },
      { id: 'b07-p3', cueId: 'b07-p3', runs: [{ text: 'Closing the loop: ', tone: 'a' }, { text: 'the signed PO is uploaded here [link]. ', tone: 'b' }, { text: 'Nothing left open.' }], intent: 'Confirm clean closure with proof' },
      { id: 'b07-p4', cueId: 'b07-p4', runs: [{ text: 'Bumping this for visibility ', tone: 'a' }, { text: 'since Customs needs a decision before 15:00.', tone: 'b' }], intent: 'Nudge a busy channel neutrally' },
    ],
    contrasts: [
      { insteadOf: 'Just a friendly reminder that this is overdue.', say: 'Checking in on invoice #410; Finance closes the books at 16:00 JST today.' },
      { insteadOf: 'Done!', say: 'Done: all 40 labels are printed and handed to shipping. Tracking follows at 17:00.' },
    ],
    recapPoints: [
      [{ text: 'Replace ' }, { text: '"just checking in"', tone: 'muted' }, { text: ' with ' }, { text: 'item + cutoff + why it matters', tone: 'a' }, { text: '.' }],
      [{ text: 'Invite a clean reset: ' }, { text: '"If timing has shifted, please let me know."', tone: 'b' }],
      [{ text: 'Close the loop with ' }, { text: 'where the output lives and what stays open', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b07-q1',
        kind: 'choice',
        context: 'Legal missed yesterday\'s review target for an NDA you need before tomorrow\'s client workshop.',
        question: 'Which follow-up gets the fastest cooperative reply?',
        options: [
          { id: 'a', text: 'Per my last email, this was due yesterday. Please prioritize ASAP.', correct: false, feedback: 'Passive-aggressive phrasing puts Legal on the defensive.' },
          { id: 'b', text: 'Checking in on the Kestrel-Apex NDA [link]. Our workshop starts tomorrow at 10:00 JST; is it realistic to clear review by 16:00 today, or should we hold sharing technical slides?', correct: true, feedback: 'Calm, gives link + impact + concrete fallback.' },
          { id: 'c', text: 'Just checking in! :)', correct: false, feedback: 'Missing link, missing urgency, easy to ignore.' },
        ],
      },
      {
        id: 'b07-q2',
        kind: 'choice',
        context: 'You fixed a billing bug and updated the customer spreadsheet. How should you close the loop?',
        options: [
          { id: 'a', text: 'All good now.', correct: false, feedback: 'Does not tell the requester where to check or confirm nothing else changed.' },
          { id: 'b', text: 'Closing the loop: billing bug is fixed and the updated sheet is live here [link]. April totals stayed unchanged; please flag any issue by Friday.', correct: true, feedback: 'Gives direct evidence, confirms boundaries, and sets a clear finish line.' },
          { id: 'c', text: 'Say nothing so you don\'t bother the channel.', correct: false, feedback: 'Leaving requesters guessing forces extra follow-up messages.' },
        ],
      },
      {
        id: 'b07-q3',
        kind: 'rewrite',
        context: 'Rewrite this nagging note: "Just a friendly reminder that I still need your slide deck." You need it by 13:00 JST to merge before the 15:00 client review.',
        question: 'Write a tactful follow-up:',
        sampleAnswer: 'Checking in on your slide deck [link]. Could you send it by 13:00 JST so I can merge everything before the 15:00 client review?',
        checkKeywords: ['13:00', 'slide', '15:00'],
        hint: 'Drop "friendly reminder," name the deck, the 13:00 JST cutoff, and the 15:00 review.',
      },
    ],
  },
}
