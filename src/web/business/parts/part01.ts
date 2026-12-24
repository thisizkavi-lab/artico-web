// Part 1: Everyday Work Talk, Requests & Updates (Lessons 01-07)
// Spoken-first workplace conversations at Northline (B2B + B2C) plus 3-channel invariance in Lesson 05.

import type { BusinessLessonData } from '../types'

export const PART_01_LESSONS: Record<string, BusinessLessonData> = {
  '01': {
    id: '01',
    partId: 1,
    title: 'Clear Requests & Context First',
    illustration: {
      src: 'assets/business/l01-channel.jpg',
      alt: 'Office professional preparing one clear workplace request at a sunlit desk',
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
          { text: 'column D for discounts', tone: 'b', arrow: 'exact scope', pos: 'bottom', align: 'center' },
          { text: ' by 2:00 p.m. Eastern?' },
        ],
      },
      {
        cueId: 'b01-p3',
        parts: [
          { text: 'FYI,', tone: 'a', arrow: 'info only', pos: 'bottom', align: 'right' },
          { text: ' the updated pricing sheet is in the shared folder. ' },
          { text: 'No action needed.', tone: 'b', arrow: 'clear boundary', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'Skip vague ' },
      { text: '"ASAP"', underline: true },
      { text: ' or ' },
      { text: '"Got a sec?"', underline: true },
      { text: ' when you already know the exact section and real deadline. Keep sensitive coaching private; keep shared project timing visible to everyone affected.' },
    ],
    workspaceDemo: {
      heading: 'Hear it at the desk',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Quick Desk Check-In · Operations & Finance',
      groupCueId: 'b01-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Sam', initials: 'SM', city: 'Chicago', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Vague ask',
      strongLabel: 'Clear ask',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Hey Sam, quick question, can you look into that pricing sheet ASAP? Thanks!' },
        { id: 'w2', speaker: 'B', name: 'Sam', role: 'Finance', accent: 'US', text: 'Wait, which pricing sheet and which tab? And when do you actually need it?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Hi Sam, quick check on the Northline Q3 pricing sheet: could you check column D for the B2B volume discounts by 2:00 p.m. today? Daniel needs it verified before his 3 p.m. client call.', cueId: 'b01-s1' },
        { id: 's2', speaker: 'B', name: 'Sam', role: 'Finance', accent: 'US', text: 'Got it. Just column D, right? I\'ll look into it right after lunch and get back to you by 1:30.', cueId: 'b01-s2' },
      ],
      weakTakeaway: 'Vague urgency forces two extra rounds of follow-up questions before work can even start.',
      strongTakeaway: 'Names the file, exact column, real 2:00 p.m. cutoff, and why it matters in one calm breath.',
    },
    phrases: [
      { id: 'b01-p1', cueId: 'b01-p1', runs: [{ text: 'Bringing this up here so ', tone: 'a' }, { text: 'Sales and Operations have the same cutoff time.' }], intent: 'Keep everyone aligned on one timeline' },
      { id: 'b01-p2', cueId: 'b01-p2', runs: [{ text: 'Could you check ', tone: 'a' }, { text: 'column D for discounts ', tone: 'b' }, { text: 'by 2:00 p.m. Eastern?' }], intent: 'Bound the exact scope' },
      { id: 'b01-p3', cueId: 'b01-p3', runs: [{ text: 'FYI, ', tone: 'a' }, { text: 'the updated pricing sheet is in the shared folder. ' }, { text: 'No action needed.', tone: 'b' }], intent: 'Mark zero-action updates clearly' },
      { id: 'b01-p4', cueId: 'b01-p4', runs: [{ text: 'When you have time this week, ', tone: 'a' }, { text: 'could you run this refund draft by Customer Support?' }], intent: 'Signal true low urgency' },
    ],
    contrasts: [
      { insteadOf: 'Hi. Can you look at this ASAP?', say: 'Hi Sam, could you check column D by 2:00 p.m. Eastern? Daniel has a client call at 3:00.' },
      { insteadOf: 'Everyone, please see the attached draft.', say: 'Sam, could you confirm column D by 2:00 p.m.? For everyone else, just FYI.' },
    ],
    recapPoints: [
      [{ text: 'Put ' }, { text: 'shared work in team channels', tone: 'a' }, { text: ' and ' }, { text: 'feedback or sensitive topics in private messages', tone: 'b' }, { text: '.' }],
      [{ text: 'Pack ' }, { text: 'ask + exact section + real deadline', tone: 'a' }, { text: ' into message one.' }],
      [{ text: 'Separate ' }, { text: 'FYI (no action)', tone: 'b' }, { text: ' from ' }, { text: 'Action needed (@owner)', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b01-q1',
        kind: 'choice',
        context: 'You need Sam in Finance to confirm whether Northline\'s $18,000 annual plan includes onboarding before you send a client quote at 4:00 p.m. Eastern.',
        question: 'Which request gets the cleanest answer?',
        options: [
          { id: 'a', text: 'Hey Sam, quick question when you have a sec!', correct: false, feedback: 'Leaves Sam waiting for the real question and hides the 4:00 p.m. cutoff.' },
          { id: 'b', text: 'Hi Sam, could you check the Oakridge quote [link] by 3:00 p.m. Eastern? I only need to confirm whether $18,000 includes onboarding before we send it at 4:00.', correct: true, feedback: 'Exact scope, direct link, real deadline, and clear reason.' },
          { id: 'c', text: '@channel Can someone from Finance look at the quote ASAP please?', correct: false, feedback: 'Noisy group alert with no link and vague urgency.' },
        ],
      },
      {
        id: 'b01-q2',
        kind: 'choice',
        context: 'A newer teammate forgot to include the customer refund link twice this week. You want to coach them.',
        question: 'Where should you bring that up?',
        options: [
          { id: 'a', text: 'In the main #customer-support channel so everyone learns from the mistake.', correct: false, feedback: 'Public correction hurts trust. Coaching belongs in a private message or 1-on-1.' },
          { id: 'b', text: 'In a private message, asking for a quick 5-minute check-in to walk through the checklist together.', correct: true, feedback: 'Protects trust while fixing the workflow.' },
          { id: 'c', text: 'Email their director and CC the teammate.', correct: false, feedback: 'Escalating before a private conversation creates avoidable tension.' },
        ],
      },
      {
        id: 'b01-q3',
        kind: 'rewrite',
        context: 'Rewrite: "Hi. Can you check the pricing sheet ASAP? Thanks." You need column C checked by 2:00 p.m. today before a 3:00 p.m. client call.',
        question: 'Write one crisp message:',
        sampleAnswer: 'Hi Sam, could you check column C in the pricing sheet [link] by 2:00 p.m. today? We need it verified before our 3:00 p.m. client call.',
        checkKeywords: ['column', '2:00', 'client'],
        hint: 'Include column C, the 2:00 p.m. cutoff, and the 3:00 p.m. client call.',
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
    ideaExplain: 'A thumbs-up reaction or "looks good" from a teammate does not authorize budget or assign work. Name the owner and ask for explicit sign-off.',
    heroes: [
      {
        cueId: 'b02-h1',
        parts: [
          { text: 'I\'ll take on', tone: 'a', arrow: 'clear owner', pos: 'top' },
          { text: ' the refund policy draft; Finance still needs to ' },
          { text: 'sign off', tone: 'b', arrow: 'formal approval', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b02-h2',
        parts: [
          { text: 'Got it.', tone: 'a', arrow: 'seen only', pos: 'bottom', align: 'right' },
          { text: ' I\'ll check the numbers and ' },
          { text: 'get back to you by 3 p.m.', tone: 'b', arrow: 'explicit next step', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'A ' },
      { text: '👍 reaction', underline: true },
      { text: ' can mean "seen," "nice work," or "agreed." For budget, pricing, or refund policies, always get ' },
      { text: 'explicit sign-off from the actual approver', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear it in a team huddle',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Quick Huddle · Operations & Finance',
      groupCueId: 'b02-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'amber' },
        { speaker: 'B', name: 'Sam', initials: 'SM', city: 'Chicago', accent: 'US', tone: 'plum' },
      ],
      weakLabel: 'Assumed approval',
      strongLabel: 'Confirmed sign-off',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Everyone on Hannah\'s team nodded on the 30-day B2C refund update earlier, so I\'m publishing it to the help center now.' },
        { id: 'w2', speaker: 'B', name: 'Sam', role: 'Finance', accent: 'US', text: 'Hold on, I only said the draft read clearly. Finance hasn\'t signed off on extending the refund window yet.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Thanks for the quick feedback earlier, Sam. Just to be sure, is Finance signing off on the 30-day B2C refund update, or should we hold the help center post until you confirm by 4 p.m.?', cueId: 'b02-s1' },
        { id: 's2', speaker: 'B', name: 'Sam', role: 'Finance', accent: 'US', text: 'Good check. Hold it until 3 p.m. I\'ll sign off for standard online orders under $200 and send you a one-line approval.', cueId: 'b02-s2' },
      ],
      weakTakeaway: 'Treating casual nods or "sounds good" as formal approval nearly published an unapproved refund rule.',
      strongTakeaway: 'Separates peer feedback from formal Finance sign-off cleanly in ten spoken seconds.',
    },
    phrases: [
      { id: 'b02-p1', cueId: 'b02-p1', runs: [{ text: 'Happy to ', tone: 'a' }, { text: 'look over the draft ', tone: 'b' }, { text: 'if that helps, though I can\'t take on the rollout.' }], intent: 'Offer bounded help without silently owning everything' },
      { id: 'b02-p2', cueId: 'b02-p2', runs: [{ text: 'Hannah is the ', tone: 'a' }, { text: 'main contact', tone: 'b' }, { text: ', not the person signing off on refunds.' }], intent: 'Clarify contact vs. decision authority' },
      { id: 'b02-p3', cueId: 'b02-p3', runs: [{ text: 'Can you confirm ', tone: 'a' }, { text: 'whether this is formal sign-off ', tone: 'b' }, { text: 'to launch the promo?' }], intent: 'Turn vague "looks good" into clear authorization' },
      { id: 'b02-p4', cueId: 'b02-p4', runs: [{ text: 'Looping in Maya ', tone: 'a' }, { text: 'for visibility; ', tone: 'b' }, { text: 'no action needed from leadership.' }], intent: 'Add someone without implying assignment' },
    ],
    contrasts: [
      { insteadOf: 'Everyone said "sounds good," so we are approved.', say: 'Sam, can you confirm Finance sign-off before we publish this policy?' },
      { insteadOf: 'Looping in Hannah on this.', say: 'Looping in Hannah so she owns the help center update by Thursday.' },
    ],
    recapPoints: [
      [{ text: 'Distinguish ' }, { text: 'seen (👍 / noted)', tone: 'muted' }, { text: ', ' }, { text: 'owned (I will take this on)', tone: 'a' }, { text: ', and ' }, { text: 'approved (signed off)', tone: 'b' }, { text: '.' }],
      [{ text: 'Never treat a peer\'s ' }, { text: '"looks good to me"', tone: 'a' }, { text: ' as budget or legal sign-off.' }],
      [{ text: '"Looping someone in" shares context; ' }, { text: 'state explicitly if you need them to act', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b02-q1',
        kind: 'choice',
        context: 'You post a proposed B2C refund policy update. Two teammates add 👍 reactions, while Sam in Legal has not replied yet.',
        question: 'What is the actual status?',
        options: [
          { id: 'a', text: 'Approved by consensus; publish it to customer support today.', correct: false, feedback: 'Peer reactions never replace required approver sign-off.' },
          { id: 'b', text: 'Pending Legal sign-off; ask Sam explicitly before changing anything.', correct: true, feedback: 'Exact right judgment. Keep the current policy live until the approver confirms.' },
          { id: 'c', text: 'Rejected because Legal stayed silent.', correct: false, feedback: 'Silence means unreviewed, not rejected.' },
        ],
      },
      {
        id: 'b02-q2',
        kind: 'choice',
        context: 'A teammate writes "Looks good to me!" on your $12,000 vendor design quote in team chat.',
        question: 'What is the safest reply?',
        options: [
          { id: 'a', text: 'Great, I\'ll tell the vendor to start work today!', correct: false, feedback: '"Looks good" is peer feedback, not budget authorization.' },
          { id: 'b', text: 'Thanks! Just to confirm, does Finance still need to sign off on the budget before we give the vendor a green light?', correct: true, feedback: 'Verifies the actual approval gate cleanly.' },
          { id: 'c', text: 'Thanks, I\'ll skip Finance since you liked it.', correct: false, feedback: 'Skipping formal spend gates causes serious budget trouble.' },
        ],
      },
      {
        id: 'b02-q3',
        kind: 'rewrite',
        context: 'Maya asks: "Can you take on the quarterly billing review?" You can gather the account data by Friday, but Finance must sign off on any customer credits. Reply clearly.',
        question: 'Write your reply clarifying ownership vs. approval:',
        sampleAnswer: 'Got it. I\'ll take on gathering the billing review data by Friday, and then route any customer credits to Finance for sign-off.',
        checkKeywords: ['friday', 'finance', 'sign'],
        hint: 'Accept ownership of gathering the data by Friday, and name Finance for sign-off.',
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
    ideaHeading: 'Report Done, Waiting, and Next in three beats',
    ideaExplain: 'Replace vague "almost done" updates with what is finished, what is blocking you, and who can help clear it.',
    heroes: [
      {
        cueId: 'b03-h1',
        parts: [
          { text: 'Done:', tone: 'a', arrow: 'completed fact', pos: 'top' },
          { text: ' promo emails drafted. ' },
          { text: 'Waiting on', tone: 'b', arrow: 'exact blocker', pos: 'bottom', align: 'center' },
          { text: ' vendor sign-off. Next update tomorrow at 11 a.m.' },
        ],
      },
      {
        cueId: 'b03-h2',
        parts: [
          { text: 'We\'re blocked on', tone: 'a', arrow: 'stops progress', pos: 'bottom', align: 'right' },
          { text: ' vendor approval. ' },
          { text: 'Impact:', tone: 'b', arrow: 'why it matters', pos: 'bottom', align: 'left' },
          { text: ' Friday\'s campaign launch slips.' },
        ],
      },
    ],
    note: [
      { text: 'A ' },
      { text: 'blocker', underline: true },
      { text: ' stops work right now; a ' },
      { text: 'risk', underline: true },
      { text: ' might hurt delivery later. Never say "almost done" without stating ' },
      { text: 'what step remains', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a 20-second standup update',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Morning Standup · Operations & Leadership',
      groupCueId: 'b03-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'amber' },
        { speaker: 'B', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Rambling update',
      strongLabel: 'Done / Blocker / Next',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'So yesterday we spent all afternoon reviewing banners and landing pages, we\'re basically almost done, except some vendor approval hasn\'t come through yet, so yeah, pretty busy!' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Quick update on the Q3 campaign: all six landing pages and B2C promo emails are done. Right now we\'re blocked on final logo approval from our print vendor, so Friday\'s launch is at risk. Maya, could you reach out to their account lead by 10 a.m.?', cueId: 'b03-s1' },
        { id: 's2', speaker: 'B', name: 'Maya', role: 'Director', accent: 'US', text: 'Yes, I\'ll reach out right after standup and get back to you before lunch so your team stays on track.', cueId: 'b03-s2' },
      ],
      weakTakeaway: 'Buries the real blocker inside "almost done" with no impact and nobody asked to unblock it.',
      strongTakeaway: 'Three crisp spoken beats: what is done, what is blocked, and who can clear it.',
    },
    phrases: [
      { id: 'b03-p1', cueId: 'b03-p1', runs: [{ text: 'We\'ve wrapped up the email copy; ', tone: 'a' }, { text: 'we\'re waiting on ', tone: 'b' }, { text: 'Sam\'s legal review.' }], intent: 'Give status plus dependency without sounding defensive' },
      { id: 'b03-p2', cueId: 'b03-p2', runs: [{ text: 'This isn\'t blocking us yet, ', tone: 'b' }, { text: 'but it puts Friday\'s campaign launch at risk.', tone: 'a' }], intent: 'Flag an early risk cleanly' },
      { id: 'b03-p3', cueId: 'b03-p3', runs: [{ text: 'While we wait on the vendor, ', tone: 'b' }, { text: 'I\'ll walk through the checklist with Support.', tone: 'a' }], intent: 'Show momentum while unblocked work continues' },
      { id: 'b03-p4', cueId: 'b03-p4', runs: [{ text: 'No big changes today. ', tone: 'a' }, { text: 'The B2C promo stays on track for Wednesday.' }], intent: 'Keep calm on-track updates brief' },
    ],
    contrasts: [
      { insteadOf: 'We are almost done with the launch prep.', say: '5 of 6 landing pages are ready; 1 awaits vendor logo approval by 3:00 p.m.' },
      { insteadOf: 'I can\'t finish this because Finance didn\'t reply.', say: 'Blocked on billing access; Sam, could you approve ticket #412 today?' },
    ],
    recapPoints: [
      [{ text: 'Use ' }, { text: 'Done / Blocker / Next', tone: 'a' }, { text: ' so listeners grasp status in five seconds.' }],
      [{ text: 'Separate ' }, { text: 'on track', tone: 'b' }, { text: ', ' }, { text: 'at risk', tone: 'warn' }, { text: ', and ' }, { text: 'blocked', tone: 'a' }, { text: '.' }],
      [{ text: 'Always pair a blocker with ' }, { text: 'its impact and who can unblock it', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b03-q1',
        kind: 'choice',
        context: 'You finished testing 3 of 4 customer signup pages. The fourth cannot go live until Legal approves the privacy note, which could slip Friday\'s launch.',
        question: 'Which standup update helps the team most?',
        options: [
          { id: 'a', text: 'Mostly done, just waiting on Legal for the last bit.', correct: false, feedback: 'Hides the Friday launch risk and gives no actionable request.' },
          { id: 'b', text: 'Done: 3 of 4 signup pages passed review. Blocked: page 4 needs Legal privacy sign-off. Impact: Friday launch at risk unless approved by Thursday noon.', correct: true, feedback: 'Crystal-clear progress, exact blocker, and visible schedule impact.' },
          { id: 'c', text: 'Legal is holding everyone up again so Friday is dead.', correct: false, feedback: 'Blaming teammates triggers friction without proposing a cutoff.' },
        ],
      },
      {
        id: 'b03-q2',
        kind: 'choice',
        context: 'Your print partner warned that next week\'s rush delivery slots might fill up, though design work is running normally today.',
        question: 'How should you label this in your status update?',
        options: [
          { id: 'a', text: 'Blocked: design work cannot continue.', correct: false, feedback: 'Work is still moving today, so it is not blocked.' },
          { id: 'b', text: 'Risk: design is on track, but next week\'s print slot may slip; checking a backup vendor now.', correct: true, feedback: 'Distinguishes an active task from a future risk with mitigation.' },
          { id: 'c', text: 'Done: everything is fine.', correct: false, feedback: 'Hiding a real schedule risk surprises stakeholders later.' },
        ],
      },
      {
        id: 'b03-q3',
        kind: 'rewrite',
        context: 'Turn this into a 3-part status note: You verified 18 of 20 client invoices, 2 are missing approval codes from Sales, and you need them by 4:00 p.m. Eastern.',
        question: 'Write a crisp Done / Blocker / Next update:',
        sampleAnswer: 'Done: 18 of 20 client invoices cleared. Blocker: 2 invoices are missing approval codes from Sales. Next: Daniel, could you add them by 4:00 p.m. Eastern so we wrap up today?',
        checkKeywords: ['18', 'sales', '4:00'],
        hint: 'Include completed count (18/20), missing codes from Sales, and the 4:00 p.m. Eastern ask.',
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
    ideaExplain: 'Most late projects fail before day one because scope was fuzzy. State clear exclusions early and park extra requests cleanly.',
    heroes: [
      {
        cueId: 'b04-h1',
        parts: [
          { text: 'Monday\'s launch covers ' },
          { text: 'core account setup', tone: 'a', arrow: 'in scope', pos: 'top' },
          { text: '; ' },
          { text: 'custom billing reports', tone: 'b', arrow: 'explicit exclusion', pos: 'bottom', align: 'center' },
          { text: ' come in phase two.' },
        ],
      },
      {
        cueId: 'b04-h2',
        parts: [
          { text: 'Great idea; let\'s ' },
          { text: 'park it for next week', tone: 'a', arrow: 'parks cleanly', pos: 'bottom', align: 'right' },
          { text: ' so it doesn\'t ' },
          { text: 'delay Monday', tone: 'b', arrow: 'protects deadline', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: '"Out of scope" means ' },
      { text: 'excluded from this phase, not unimportant', underline: true },
      { text: '. Always confirm ' },
      { text: 'two clear finish-line checks', underline: true },
      { text: ' before starting work.' },
    ],
    workspaceDemo: {
      heading: 'Hear scope pushback live',
      kind: 'call-contrast',
      setting: 'call',
      callTitle: 'Launch Check-In · Sales & Product',
      groupCueId: 'b04-dlg',
      participants: [
        { speaker: 'A', name: 'Daniel', initials: 'DN', city: 'Austin', accent: 'US', tone: 'amber' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'plum' },
      ],
      weakLabel: 'Silent scope creep',
      strongLabel: 'Clean tradeoff',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Daniel', role: 'B2B Sales', accent: 'US', text: 'Love the new onboarding flow! Could we also squeeze in two extra client onboarding pages before Monday\'s launch?' },
        { id: 'w2', speaker: 'B', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'Sure, we can try to fit those in somehow!' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Daniel', role: 'B2B Sales', accent: 'US', text: 'Love the new onboarding flow! Could we also add two extra client onboarding pages before Monday\'s launch?', cueId: 'b04-s1' },
        { id: 's2', speaker: 'B', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'Great ideas for Phase 2. To hit Monday, scope stays on the core setup pages. We can take those on next week, or push launch to Thursday if you want them included. Which works better for your clients?', cueId: 'b04-s2' },
      ],
      weakTakeaway: 'Saying "we can try" silently adds days of extra work without moving Monday\'s launch.',
      strongTakeaway: 'Welcomes the idea warmly, protects Monday, and hands back a clear scope-or-date choice.',
    },
    phrases: [
      { id: 'b04-p1', cueId: 'b04-p1', runs: [{ text: 'Just to clear up scope: ', tone: 'a' }, { text: 'account setup is included; ', tone: 'b' }, { text: 'custom team training is separate.' }], intent: 'Lock boundaries before kickoff' },
      { id: 'b04-p2', cueId: 'b04-p2', runs: [{ text: 'We\'ll call this done once ', tone: 'a' }, { text: 'all three onboarding pages pass our test checklist.', tone: 'b' }], intent: 'Set a clear finish line' },
      { id: 'b04-p3', cueId: 'b04-p3', runs: [{ text: 'Strong idea, though it ', tone: 'b' }, { text: 'doesn\'t need to hold up Monday\'s launch.', tone: 'a' }], intent: 'Defer extras without dismissing them' },
      { id: 'b04-p4', cueId: 'b04-p4', runs: [{ text: 'Taking on two extra pages ', tone: 'b' }, { text: 'pushes launch by three business days. ', tone: 'a' }, { text: 'Which do you prefer?' }], intent: 'Expose the real tradeoff' },
    ],
    contrasts: [
      { insteadOf: 'Okay, we\'ll try to squeeze that in too.', say: 'That is outside phase-one scope. We can log it for next week or push launch to Thursday.' },
      { insteadOf: 'We\'ll make the onboarding page better.', say: 'Done means new customers finish signup in under two minutes with zero missing fields.' },
    ],
    recapPoints: [
      [{ text: 'Confirm ' }, { text: 'in scope, out of scope, and the finish line', tone: 'a' }, { text: ' before starting.' }],
      [{ text: 'Never take on mid-week extras ' }, { text: 'without trading timeline or another task', tone: 'b' }, { text: '.' }],
      [{ text: 'Log parked ideas with an owner so teammates feel heard ' }, { text: 'without derailing launch', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b04-q1',
        kind: 'choice',
        context: 'Three days before launch, Sales asks to add two extra custom onboarding pages to Monday\'s B2B rollout.',
        question: 'What is the cleanest response?',
        options: [
          { id: 'a', text: 'No problem, we\'ll work the weekend to add them.', correct: false, feedback: 'Silently rewards scope creep and creates quality risk.' },
          { id: 'b', text: 'Great idea for phase two. Keeping Monday\'s launch means core setup only; adding those two pages moves launch to Thursday. Which should we prioritize?', correct: true, feedback: 'Respectful, protects scope, and gives Sales an honest choice.' },
          { id: 'c', text: 'That is completely impossible, stop asking for changes.', correct: false, feedback: 'Defensive tone damages cross-team collaboration.' },
        ],
      },
      {
        id: 'b04-q2',
        kind: 'choice',
        context: 'You are starting a B2C checkout page redesign. Which line sets a clear finish line?',
        options: [
          { id: 'a', text: 'The new checkout page should look much cleaner and more modern.', correct: false, feedback: 'Subjective wording guarantees endless revisions.' },
          { id: 'b', text: 'Done means promo codes apply cleanly on mobile and desktop and order confirmation emails arrive in under 10 seconds.', correct: true, feedback: 'Concrete, testable, and impossible to misread.' },
          { id: 'c', text: 'Everyone on the team feels happy with the design.', correct: false, feedback: 'Not measurable or bounded.' },
        ],
      },
      {
        id: 'b04-q3',
        kind: 'rewrite',
        context: 'Confirm scope for a two-week B2B pilot: account setup and welcome emails are included; custom billing reports are excluded.',
        question: 'Write one clear scope-confirmation sentence:',
        sampleAnswer: 'Just to confirm scope, the two-week pilot covers account setup and welcome emails; custom billing reports are out of scope for phase one.',
        checkKeywords: ['setup', 'billing', 'scope'],
        hint: 'Name what is included (setup + emails) and explicitly mark custom billing reports out of scope.',
      },
    ],
  },

  '05': {
    id: '05',
    partId: 1,
    title: 'Target, Estimate (ETA) & Commitment',
    illustration: {
      src: 'assets/business/l05-shipment.jpg',
      alt: 'Operations lead checking a tablet schedule beside neatly organized project folders',
      tone: 'b',
    },
    ideaHeading: 'Promise the next update, not an unverified launch date',
    ideaExplain: 'Target, estimate, and commitment are three separate states. When a review is still open, lock the exact time of your next update.',
    heroes: [
      {
        cueId: 'b05-p1',
        parts: [
          { text: 'Friday is our ' },
          { text: 'current estimate', tone: 'a', arrow: 'not a guarantee', pos: 'top' },
          { text: ', ' },
          { text: 'assuming', tone: 'b', arrow: 'the condition', pos: 'bottom', align: 'right' },
          { text: ' Legal signs off on the design review by noon.' },
        ],
      },
      {
        cueId: 'b05-p3',
        parts: [
          { text: 'I will ' },
          { text: 'get back to you by 3:00 p.m. Eastern', tone: 'a', arrow: 'your real promise', pos: 'bottom', align: 'right' },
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
          channel: '#client-launch',
          slackMessages: [
            { sender: 'Daniel', initials: 'DN', avatarTone: 'plum', time: '10:05', text: 'Chris at Oakridge is asking if the updated onboarding pages will definitely go live Friday.' },
            {
              sender: 'Alex',
              initials: 'AL',
              avatarTone: 'teal',
              time: '10:08',
              text: 'Heads-up: the Oakridge launch is on hold waiting on final design review sign-off from Legal. We need approval by 2:00 p.m. Eastern today to keep Friday as our target. I\'ll get back to Chris by Thursday noon Eastern either way.',
              runs: [
                { text: 'Heads-up: ', tone: 'a' },
                { text: 'the Oakridge launch is on hold waiting on final design review sign-off from Legal. ' },
                { text: 'We need approval by 2:00 p.m. Eastern today ', tone: 'b' },
                { text: 'to keep Friday as our target. ' },
                { text: 'I\'ll get back to Chris by Thursday noon Eastern either way.', tone: 'a' },
              ],
              reactions: ['👍 2'],
              cueId: 'b05-v-peer',
            },
          ],
          takeaway: 'Internal team chat: short, names the exact dependency (Legal sign-off) and cutoff (2:00 p.m. Eastern).',
        },
        {
          id: 'manager',
          label: 'Manager',
          appKind: 'slack',
          channel: '@maya-director',
          slackMessages: [
            {
              sender: 'Alex',
              initials: 'AL',
              avatarTone: 'teal',
              time: '10:11',
              text: 'Friday launch is at risk: the Oakridge onboarding rollout is waiting on Legal design sign-off. If we get approval by 2:00 p.m. Eastern today, Friday stays realistic; otherwise go-live shifts to Monday. Could you check in with Sam? Next client update goes out Thursday at noon Eastern.',
              runs: [
                { text: 'Friday launch is at risk: ', tone: 'warn' },
                { text: 'the Oakridge onboarding rollout is waiting on Legal design sign-off. ' },
                { text: 'If we get approval by 2:00 p.m. Eastern today, ', tone: 'b' },
                { text: 'Friday stays realistic; otherwise go-live shifts to Monday. ' },
                { text: 'Could you check in with Sam? Next client update goes out Thursday at noon Eastern.', tone: 'a' },
              ],
              cueId: 'b05-v-manager',
            },
          ],
          takeaway: 'Manager message: leads with risk, states the Monday slip, and asks for one specific action.',
        },
        {
          id: 'client',
          label: 'Client Email',
          appKind: 'email',
          email: {
            from: 'Alex Rivera <alex@northline.com>',
            to: 'Chris Morales <chris@oakridgeco.com>',
            subject: 'Update: Oakridge onboarding launch schedule',
            time: '10:18 AM ET',
            attachment: 'Oakridge_Launch_Schedule.pdf',
            cueId: 'b05-v-client',
            lines: [
              [{ text: 'Hi Chris,' }],
              [{ text: 'We are wrapping up our final design review for your onboarding pages. ' }, { text: 'Friday remains our target launch date, ', tone: 'b' }, { text: 'though I cannot confirm final go-live until that review signs off.' }],
              [{ text: 'I will get back to you by 12:00 p.m. Eastern tomorrow either way ', tone: 'a' }, { text: 'so your Monday training team can plan cleanly.' }],
              [{ text: 'Best,\nAlex' }],
            ],
          },
          takeaway: 'Client email: drops internal blame, stays honest on timing, and protects their Monday training team.',
        },
      ],
    },
    phrases: [
      { id: 'b05-p1', cueId: 'b05-p1', runs: [{ text: 'Friday is our current estimate, ', tone: 'a' }, { text: 'assuming Legal signs off on the design review by noon.', tone: 'b' }], intent: 'Tie an ETA to its dependency' },
      { id: 'b05-p2', cueId: 'b05-p2', runs: [{ text: 'We can hit Thursday ', tone: 'a' }, { text: 'if Finance signs off by 2:00 p.m. Eastern; ', tone: 'b' }, { text: 'otherwise, Monday is realistic.' }], intent: 'Present a clean conditional choice' },
      { id: 'b05-p3', cueId: 'b05-p3', runs: [{ text: 'I will get back to you by 3:00 p.m. Eastern ', tone: 'a' }, { text: 'either way, even if timing is still pending.', tone: 'b' }], intent: 'Commit to the update time' },
      { id: 'b05-p4', cueId: 'b05-p4', runs: [{ text: 'I can commit to sending the draft today; ', tone: 'a' }, { text: 'I cannot guarantee final approval by Friday.', tone: 'warn' }], intent: 'Separate what you control' },
    ],
    contrasts: [
      { insteadOf: 'Should be live Friday, no problem!', say: 'Friday is the target if the design review clears today. I will confirm by noon tomorrow.' },
      { insteadOf: 'I will let you know once we hear back.', say: 'I will get back to you by 4:00 p.m. Eastern tomorrow either way.' },
    ],
    recapPoints: [
      [{ text: 'Keep four states separate: ' }, { text: 'target / estimate / commitment / confirmed result', tone: 'a' }, { text: '.' }],
      [{ text: 'When a date is unconfirmed, ' }, { text: 'lock the exact time of your next update', tone: 'b' }, { text: '.' }],
      [{ text: 'Moving from team chat to email changes tone, ' }, { text: 'never the factual promise', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b05-q1',
        kind: 'choice',
        context: 'Your print vendor says event brochures "should be ready Tuesday," with no final proof yet. Your client asks: "Can we invite guests for Wednesday morning?"',
        question: 'Which reply protects trust without over-promising?',
        options: [
          { id: 'a', text: 'Yes, Tuesday is the ETA so Wednesday morning should work fine.', correct: false, feedback: 'Turns an unverified estimate into an implied go-ahead.' },
          { id: 'b', text: 'Tuesday is our current estimate, but the print vendor has not confirmed final turnaround yet. Hold off on locking Wednesday morning until my update at 2:00 p.m. Eastern tomorrow.', correct: true, feedback: 'Honest about the open step, protects their event, and locks an exact update time.' },
          { id: 'c', text: 'Our vendor is being slow again, so I have no idea when they will be ready.', correct: false, feedback: 'Blames a partner and gives zero next step.' },
        ],
      },
      {
        id: 'b05-q2',
        kind: 'choice',
        context: 'Read this line: "I\'ll get back to you with an update by 3 p.m. Eastern today."',
        question: 'What has the speaker actually committed to?',
        options: [
          { id: 'a', text: 'Finishing the entire project by 3 p.m. Eastern.', correct: false, feedback: 'No. It promises information, not full completion.' },
          { id: 'b', text: 'Sharing current status by 3 p.m. Eastern, even if the work is still underway.', correct: true, feedback: 'Exactly. Update commitment and delivery commitment are separate.' },
          { id: 'c', text: 'Guaranteeing final client approval by 3 p.m. Eastern.', correct: false, feedback: 'Only if they explicitly promised approval.' },
        ],
      },
      {
        id: 'b05-q3',
        kind: 'rewrite',
        context: 'Your team finished the B2C promo pages, but Billing has not confirmed the promo code yet. Rewrite: "It will definitely launch Thursday." Commit to an 11:00 a.m. Eastern update tomorrow.',
        question: 'Write a clear reply:',
        sampleAnswer: 'The promo pages are ready and Thursday remains our current estimate. Billing has not confirmed the promo code yet, so I will get back to you with an update by 11:00 a.m. Eastern tomorrow either way.',
        checkKeywords: ['estimate', '11:00', 'update'],
        hint: 'Mark Thursday as an estimate and promise an update by 11:00 a.m. Eastern tomorrow.',
      },
    ],
  },

  '06': {
    id: '06',
    partId: 1,
    title: 'Phone Calls, Voicemail & Clean Handoffs',
    illustration: {
      src: 'assets/business/l06.jpg',
      alt: 'Split afternoon and morning sunlit desk evoking smooth phone calls and clean time-zone handoffs',
      tone: 'a',
    },
    ideaHeading: 'Confirm voice details clearly and hand off with both zones',
    ideaExplain: 'On a voice-only phone call, there is no screen to save you. Ask before placing someone on hold, read back numbers slowly, leave 15-second voicemails, and state both time zones when handing work off.',
    heroes: [
      {
        cueId: 'b06-h1',
        parts: [
          { text: 'Let me ' },
          { text: 'read that number back', tone: 'a', arrow: 'voice-only check', pos: 'top' },
          { text: ': 617-555-0194, and mind if I ' },
          { text: 'put you on a quick hold', tone: 'b', arrow: 'polite hold cue', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b06-h2',
        parts: [
          { text: 'Handing off', tone: 'a', arrow: 'clear transfer', pos: 'bottom', align: 'right' },
          { text: ' order #4082 by 4:00 p.m. Eastern (1:00 p.m. Pacific). ' },
          { text: 'Can you confirm', tone: 'b', arrow: 'closes the loop', pos: 'bottom', align: 'left' },
          { text: ' you\'ve got it?' },
        ],
      },
    ],
    note: [
      { text: 'For a crisp ' },
      { text: '15-second voicemail', underline: true },
      { text: ', give your name, company, one-line reason, and ' },
      { text: 'your callback number spoken slowly twice', underline: true },
      { text: '. For handoffs across shifts or coasts, convert times to both zones and wait for confirmation.' },
    ],
    workspaceDemo: {
      heading: 'Hear a voice-only phone call & handoff',
      kind: 'call-contrast',
      setting: 'call',
      callTitle: 'Voice-Only Client Phone Call · Chicago & Boston',
      groupCueId: 'b06-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago · CST', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Chris', initials: 'CH', city: 'Boston · EST', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Rushed phone call',
      strongLabel: 'Clear call & handoff',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Hello? Oh, hold on a sec! Wait, what order number was that? Just text me and someone on the West Coast will maybe call you by EOD.' },
        { id: 'w2', speaker: 'B', name: 'Chris', role: 'B2B Client', accent: 'US', text: 'Wait, which time zone EOD, and did you even write down my callback number?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Northline Operations, this is Alex. Got it, Chris: order 4082 and a billing address update. Mind holding for 30 seconds while I look into your account? First, let me read back your callback number: 617-555-0194, right?', cueId: 'b06-s1' },
        { id: 's2', speaker: 'B', name: 'Chris', role: 'B2B Client', accent: 'US', text: 'Yes, 617-555-0194, and my email is c-h-r-i-s at oakridgeco.com. If you hand this off to Hannah in Seattle, anytime before 4:00 p.m. Eastern, 1:00 p.m. Pacific works great.', cueId: 'b06-s2' },
      ],
      weakTakeaway: 'Abrupt silence, unverified digits, and vague "EOD" force an annoyed callback.',
      strongTakeaway: 'Warm phone greeting, polite hold cue, verified number and spelling, and both US time zones locked.',
    },
    phrases: [
      { id: 'b06-p1', cueId: 'b06-p1', runs: [{ text: 'Mind if I put you on a quick hold ', tone: 'a' }, { text: 'while I look into your order?', tone: 'b' }], intent: 'Ask politely before muting a live phone call' },
      { id: 'b06-p2', cueId: 'b06-p2', runs: [{ text: 'Hi Chris, this is Alex at Northline calling about order 4082. ', tone: 'a' }, { text: 'Reach me at 312-555-0148, again 312-555-0148.', tone: 'b' }], intent: 'Leave a crisp 15-second voicemail' },
      { id: 'b06-p3', cueId: 'b06-p3', runs: [{ text: 'Let\'s use 4:00 p.m. Eastern, ', tone: 'a' }, { text: '1:00 p.m. Pacific as our cutoff so both coasts match.', tone: 'b' }], intent: 'Remove EOD confusion across time zones' },
      { id: 'b06-p4', cueId: 'b06-p4', runs: [{ text: 'I\'ll take it from here ', tone: 'a' }, { text: 'and follow up with Chris once the revised invoice goes out.', tone: 'b' }], intent: 'Accept a shift handoff cleanly' },
    ],
    contrasts: [
      { insteadOf: 'Hold on! ...Okay, send it by EOD.', say: 'Mind holding for 30 seconds while I check? Let\'s set the cutoff at 4:00 p.m. Eastern, 1:00 p.m. Pacific.' },
      { insteadOf: 'Hey, call me back when you get a chance! (hangs up fast)', say: 'Hi, this is Alex at Northline calling about order 4082. Please call me back at 312-555-0148, again 312-555-0148.' },
    ],
    recapPoints: [
      [{ text: 'On voice-only calls, ' }, { text: 'ask before holding and read back numbers and spellings', tone: 'a' }, { text: '.' }],
      [{ text: 'Keep voicemails under 15 seconds: ' }, { text: 'name + reason + callback number spoken twice', tone: 'b' }, { text: '.' }],
      [{ text: 'Hand off across shifts with ' }, { text: 'done, pending, both time zones, and owner confirmation', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b06-q1',
        kind: 'choice',
        context: 'You call Chris at Oakridge about an open invoice (#4082) and reach his voicemail.',
        question: 'Which voicemail gets the fastest callback?',
        options: [
          { id: 'a', text: 'Hey Chris, it\'s Alex, give me a call back when you can, thanks!', correct: false, feedback: 'Gives no company, no reason, and no callback number.' },
          { id: 'b', text: 'Hi Chris, this is Alex at Northline calling about your updated invoice for order 4082. Please call me back at 312-555-0148, again 312-555-0148, before 4 p.m. Eastern.', correct: true, feedback: 'Clear identity, exact reason, slow repeated callback number, and explicit time zone.' },
          { id: 'c', text: 'Read a three-minute explanation of every line item on the invoice.', correct: false, feedback: 'Too long for voicemail; save details for the live call or email.' },
        ],
      },
      {
        id: 'b06-q2',
        kind: 'choice',
        context: 'You are in Chicago (Central) taking Friday off, and an active client renewal needs follow-up.',
        question: 'Which handoff note prevents dropped balls?',
        options: [
          { id: 'a', text: 'Out Friday! See notes above.', correct: false, feedback: 'Gives zero named coverage or current status.' },
          { id: 'b', text: 'Out Friday May 16, back Monday. Handing off the Oakridge renewal [link] to Hannah in Seattle: draft is sent, awaiting callback by 2:00 p.m. Eastern (11:00 a.m. Pacific). Hannah, can you confirm?', correct: true, feedback: 'Clear dates, link, both time zones, named backup, and confirmation check.' },
          { id: 'c', text: 'Off Friday, I\'ll try to answer my phone from the airport.', correct: false, feedback: 'Creates fuzzy expectations instead of real coverage.' },
        ],
      },
      {
        id: 'b06-q3',
        kind: 'rewrite',
        context: 'Hand off an open client invoice error (#1508) to Sam in New York (Eastern): invoice is linked, the 10-unit overcharge is pending, and Chris needs a callback by 2:00 p.m. Eastern (11:00 a.m. Pacific).',
        question: 'Write a crisp handoff note:',
        sampleAnswer: 'Handing off invoice #1508 [link] to Sam. Pending: 10-unit overcharge review. Next: call Chris back by 2:00 p.m. Eastern (11:00 a.m. Pacific). Can you confirm you\'ve got it?',
        checkKeywords: ['1508', '10', '2:00'],
        hint: 'Include invoice #1508, the 10-unit overcharge, the 2:00 p.m. Eastern cutoff, and a confirmation check.',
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
    ideaExplain: 'Empty "just checking in" pings feel pushy and force people to dig. Restate the item calmly with timing, and confirm completion cleanly.',
    heroes: [
      {
        cueId: 'b07-h1',
        parts: [
          { text: 'Checking in on', tone: 'a', arrow: 'calm opener', pos: 'top' },
          { text: ' the partner quote. Are we still on track for ' },
          { text: 'Thursday noon', tone: 'b', arrow: 'specific date', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b07-h2',
        parts: [
          { text: 'Closing the loop:', tone: 'a', arrow: 'signals completion', pos: 'bottom', align: 'right' },
          { text: ' revised quote uploaded. ' },
          { text: 'Please flag any issue by Friday.', tone: 'b', arrow: 'clear finish line', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'Skip ' },
      { text: '"Just a friendly reminder"', underline: true },
      { text: ', which often sounds irritated even when you mean well. State ' },
      { text: 'the exact item, why timing matters, and an easy out', underline: true },
      { text: ' if dates moved.' },
    ],
    workspaceDemo: {
      heading: 'Hear a tactful follow-up call',
      kind: 'call-contrast',
      setting: 'call',
      callTitle: 'Vendor Follow-Up · Welcome Kits Schedule',
      groupCueId: 'b07-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Seattle', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Chris', initials: 'CH', city: 'Denver', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Pushy nudge',
      strongLabel: 'Context-first follow-up',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Hi Chris, just a friendly reminder that I still haven\'t heard back from my last email. Can you send it ASAP?' },
        { id: 'w2', speaker: 'B', name: 'Chris', role: 'Print Vendor', accent: 'US', text: 'Oh, sorry, which quote was that again?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'Hi Chris, following up on the revised quote for our 200 Q3 welcome kits. Are we still on track to get the PDF by 3 p.m. tomorrow? We lock our launch budget Thursday morning.', cueId: 'b07-s1' },
        { id: 's2', speaker: 'B', name: 'Chris', role: 'Print Vendor', accent: 'US', text: 'Thanks for the context, Alex. Yes, pricing is ready and I\'ll send it over before noon tomorrow.', cueId: 'b07-s2' },
      ],
      weakTakeaway: 'Sounds irritated while hiding what document is needed and why timing matters.',
      strongTakeaway: 'Zero guilt trip: names the exact quote, real cutoff, and invites an honest schedule update.',
    },
    phrases: [
      { id: 'b07-p1', cueId: 'b07-p1', runs: [{ text: 'Following up on ', tone: 'a' }, { text: 'the vendor form. Are we still on track for Thursday?', tone: 'b' }], intent: 'Calm pre-deadline nudge' },
      { id: 'b07-p2', cueId: 'b07-p2', runs: [{ text: 'If timing has shifted, ', tone: 'b' }, { text: 'let me know so I can adjust the schedule.', tone: 'a' }], intent: 'Make honesty easy after a missed date' },
      { id: 'b07-p3', cueId: 'b07-p3', runs: [{ text: 'Closing the loop: ', tone: 'a' }, { text: 'the signed agreement is uploaded here [link]. ', tone: 'b' }, { text: 'Nothing left open.' }], intent: 'Confirm clean closure with proof' },
      { id: 'b07-p4', cueId: 'b07-p4', runs: [{ text: 'Touching base for visibility ', tone: 'a' }, { text: 'since Billing needs a final count before 3:00 p.m. Eastern.', tone: 'b' }], intent: 'Nudge a busy group neutrally' },
    ],
    contrasts: [
      { insteadOf: 'Just a friendly reminder that this is overdue.', say: 'Checking in on invoice #410; Finance closes monthly billing at 4:00 p.m. Eastern today.' },
      { insteadOf: 'Done!', say: 'Done: all 40 customer welcome emails are scheduled. Report link follows at 5:00 p.m.' },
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
        context: 'Legal missed yesterday\'s review target for a partner NDA you need before tomorrow\'s client workshop.',
        question: 'Which follow-up gets the fastest cooperative reply?',
        options: [
          { id: 'a', text: 'Per my last email, this was due yesterday. Please prioritize ASAP.', correct: false, feedback: 'Passive-aggressive phrasing puts Legal on the defensive.' },
          { id: 'b', text: 'Checking in on the Northline-Oakridge NDA [link]. Our workshop starts tomorrow at 10:00 a.m. Eastern; can we clear review by 4:00 p.m. today, or should we hold sharing pricing slides?', correct: true, feedback: 'Calm, gives link + impact + concrete fallback.' },
          { id: 'c', text: 'Just checking in! :)', correct: false, feedback: 'Missing link, missing urgency, easy to ignore.' },
        ],
      },
      {
        id: 'b07-q2',
        kind: 'choice',
        context: 'You fixed a billing error and updated the monthly customer sheet. How should you close the loop?',
        options: [
          { id: 'a', text: 'All good now.', correct: false, feedback: 'Does not tell the requester where to check or confirm nothing else changed.' },
          { id: 'b', text: 'Closing the loop: the billing error is fixed and the updated sheet is live here [link]. April totals stayed unchanged; please flag any issue by Friday.', correct: true, feedback: 'Gives direct evidence, confirms boundaries, and sets a clear finish line.' },
          { id: 'c', text: 'Say nothing so you don\'t bother the channel.', correct: false, feedback: 'Leaving requesters guessing forces extra follow-up messages.' },
        ],
      },
      {
        id: 'b07-q3',
        kind: 'rewrite',
        context: 'Rewrite this nagging note: "Just a friendly reminder that I still need your slide deck." You need it by 1:00 p.m. Eastern to merge before the 3:00 p.m. client review.',
        question: 'Write a tactful follow-up:',
        sampleAnswer: 'Checking in on your slide deck [link]. Could you send it by 1:00 p.m. Eastern so I can merge everything before our 3:00 p.m. client review?',
        checkKeywords: ['1:00', 'slide', '3:00'],
        hint: 'Drop "friendly reminder," name the deck, the 1:00 p.m. Eastern cutoff, and the 3:00 p.m. review.',
      },
    ],
  },
}
