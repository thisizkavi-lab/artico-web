// Part 6: Numbers, Feedback & Leading People (Lessons 37-44)
// All 8 lessons authored for Northline (B2B + B2C) with curved-arrow heroes, warm art, native Call/Mail/Chat UI, and drills.

import type { BusinessLessonData } from '../types'

export const PART_06_LESSONS: Record<string, BusinessLessonData> = {
  '37': {
    id: '37',
    partId: 6,
    title: 'Talking Clearly About Numbers & Metrics',
    illustration: {
      src: 'assets/business/l37.jpg',
      alt: 'Team lead pointing calmly to a clean upward curve on a tablet while a colleague listens',
      tone: 'a',
    },
    ideaHeading: 'Never mix up percentage points and relative percent',
    ideaExplain: 'Going from 10% to 15% is up 5 percentage points, which means 50% more signups. Always name the exact group counted, the starting baseline, and the time window.',
    heroes: [
      {
        cueId: 'b37-h1',
        parts: [
          { text: 'Signups moved from 10% to 15%: ' },
          { text: 'up 5 percentage points', tone: 'a', arrow: '15 - 10 = 5 points', pos: 'top' },
          { text: ', or ' },
          { text: '50% more signups', tone: 'b', arrow: '5 / 10 = 50% relative', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b37-h2',
        parts: [
          { text: 'Online orders ' },
          { text: 'rose by $20,000', tone: 'a', arrow: 'exact amount gained', pos: 'bottom', align: 'right' },
          { text: ', from $100,000 to $120,000 ' },
          { text: 'compared with Q1', tone: 'b', arrow: 'clear baseline', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Saying "up 5%" when moving from 10% to 15% is a classic workplace math slip (' },
      { text: '10% + 5% relative = 10.5%', underline: true },
      { text: '). Also keep ' },
      { text: 'rose by (the change)', underline: true },
      { text: ' separate from ' },
      { text: 'rose to (the new total)', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Share metric changes clearly across team chat and email',
      kind: 'channel-morph',
      variants: [
        {
          id: 'peer',
          label: 'Team Chat',
          appKind: 'slack',
          channel: '#growth-metrics',
          slackMessages: [
            {
              sender: 'Alex',
              initials: 'AL',
              avatarTone: 'blue',
              time: '11:15 a.m.',
              text: 'Quick Q2 signup update: trial-to-paid conversion moved from 10% to 15% (up 5 percentage points, or 50% more signups vs. Q1, across 420 B2C and B2B trials). Paid ads also increased this quarter, so let\'s look into how much came from the new checkout page before claiming full credit.',
              runs: [
                { text: 'Quick Q2 signup update: trial-to-paid conversion moved from 10% to 15% ', tone: 'a' },
                { text: '(up 5 percentage points, or 50% more signups vs. Q1, across 420 B2C and B2B trials). ', tone: 'b' },
                { text: 'Paid ads also increased this quarter, so let\'s look into how much came from the new checkout page before claiming full credit.' },
              ],
              reactions: ['📊 2'],
              cueId: 'b37-v-peer',
            },
          ],
          takeaway: 'Plain math precision + exact trial count + honest note not to claim false cause.',
        },
        {
          id: 'client',
          label: 'Leadership Email',
          appKind: 'email',
          email: {
            from: 'Alex <alex@northline.com>',
            to: 'Leadership Team <leadership@northline.com>',
            subject: 'Q2 Signup Snapshot: Conversion up 5 points (10% to 15%)',
            time: '11:22 a.m. CT',
            cueId: 'b37-v-exec',
            lines: [
              [{ text: 'Main point: ', tone: 'a' }, { text: 'Northline\'s trial-to-paid signup rate rose by 5 percentage points in Q2, from 10% to 15% (50% more paid signups compared with Q1 across 420 eligible trials).' }],
              [{ text: 'Important note: ', tone: 'b' }, { text: 'Our spring ad campaign ran in the same window, so we are still figuring out how much of the lift came from the updated signup page alone.' }],
            ],
          },
          takeaway: 'Names the exact group counted (420 trials), clear baseline (Q1), both percentage points and relative gain, and stays honest about what drove the jump.',
        },
      ],
    },
    phrases: [
      { id: 'b37-p1', cueId: 'b37-p1', runs: [{ text: 'Return rate dropped from 5% to 4%, ', tone: 'a' }, { text: 'down one percentage point, or 20% fewer returns.', tone: 'b' }], intent: 'Explain percentage drops with zero confusion' },
      { id: 'b37-p2', cueId: 'b37-p2', runs: [{ text: 'Just to clear up the baseline: ', tone: 'a' }, { text: 'is that counted per order or per active customer?', tone: 'b' }], intent: 'Check what a rate actually measures' },
      { id: 'b37-p3', cueId: 'b37-p3', runs: [{ text: 'Trial signups are an early signal, ', tone: 'b' }, { text: 'not confirmed annual renewals yet.', tone: 'a' }], intent: 'Separate early signs from final results' },
      { id: 'b37-p4', cueId: 'b37-p4', runs: [{ text: 'We only tested this across eight stores, ', tone: 'warn' }, { text: 'so treat the number as an early read.', tone: 'a' }], intent: 'Flag small sample sizes honestly' },
    ],
    contrasts: [
      { insteadOf: 'Signups went up 5% (when moving from 10% to 15%).', say: 'Signups rose 5 percentage points, from 10% to 15% (50% more signups).' },
      { insteadOf: 'Sales increased to $20,000 (when they grew from $100,000 to $120,000).', say: 'Sales rose by $20,000, from $100,000 to $120,000.' },
    ],
    recapPoints: [
      [{ text: '10% to 15% is ' }, { text: 'up 5 percentage points, or 50% more', tone: 'a' }, { text: ', never "up 5%."' }],
      [{ text: 'Use ' }, { text: 'rose by', tone: 'a' }, { text: ' for the change and ' }, { text: 'rose to', tone: 'b' }, { text: ' for the final level.' }],
      [{ text: 'Always walk through ' }, { text: 'what is counted, the baseline period, and the group size', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b37-q1',
        kind: 'choice',
        context: 'Customer renewal rate moved from 20% to 24% compared with last quarter.',
        question: 'Which report sentence is completely accurate?',
        options: [
          { id: 'a', text: 'Renewals rose by 4% relative.', correct: false, feedback: '4 divided by 20 is 20% relative, not 4% relative.' },
          { id: 'b', text: 'Renewals rose by 4 percentage points (from 20% to 24%), a 20% relative gain compared with last quarter.', correct: true, feedback: 'Clear, accurate, and impossible to misread.' },
          { id: 'c', text: 'Renewals rose to 4 percentage points.', correct: false, feedback: 'Mixes up "by" (the change) with "to" (the ending number).' },
        ],
      },
      {
        id: 'b37-q2',
        kind: 'choice',
        context: 'A slide says "On-time deliveries jumped 30%!" with no comparison period or order count.',
        question: 'Which question should you bring up first?',
        options: [
          { id: 'a', text: 'Compared with what starting period, and across how many total orders?', correct: true, feedback: 'Checks whether that was 10 orders or 10,000, and what it is compared against.' },
          { id: 'b', text: 'Looks great, send it straight to all clients!', correct: false, feedback: 'Numbers without a baseline can easily mislead people.' },
          { id: 'c', text: 'Can we change the chart colors?', correct: false, feedback: 'Misses the core accuracy check.' },
        ],
      },
      {
        id: 'b37-q3',
        kind: 'rewrite',
        context: 'Report clearly: Northline\'s online signup rate moved from 10% to 15% compared with Q1. Name both the percentage-point gain and the relative gain.',
        question: 'Write one crisp metric sentence:',
        sampleAnswer: 'Online signups rose by 5 percentage points (from 10% to 15%), or 50% more signups compared with Q1.',
        checkKeywords: ['5 percentage points', '50%', 'q1'],
        hint: 'State 5 percentage points (10% to 15%), 50% relative gain, and compared with Q1.',
      },
    ],
  },

  '38': {
    id: '38',
    partId: 6,
    title: 'Budgets, Costs, Revenue & Honest Forecasting',
    illustration: {
      src: 'assets/business/l38.jpg',
      alt: 'Finance lead and operations manager reviewing neat budget folders together over coffee',
      tone: 'b',
    },
    ideaHeading: 'Separate revenue, costs, profit margin, and honest forecast ranges',
    ideaExplain: 'Higher sales do not automatically mean higher profit. Explain why actuals ran over or under budget, flag one-off costs clearly, and share next-quarter forecasts as realistic ranges.',
    heroes: [
      {
        cueId: 'b38-h1',
        parts: [
          { text: 'Sales rose 18%', tone: 'b', arrow: 'revenue grew', pos: 'top' },
          { text: ', while ' },
          { text: 'profit margin dipped', tone: 'a', arrow: 'higher short-term costs', pos: 'bottom', align: 'center' },
          { text: ' from one-off launch discounts.' },
        ],
      },
      {
        cueId: 'b38-h2',
        parts: [
          { text: 'We forecast 6% to 8% growth,', tone: 'a', arrow: 'honest range', pos: 'bottom', align: 'right' },
          { text: ' ' },
          { text: 'assuming normal renewal timing', tone: 'b', arrow: 'clear condition', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Keep three everyday budget ideas clear: ' },
      { text: 'revenue (total sales)', underline: true },
      { text: ' minus ' },
      { text: 'costs', underline: true },
      { text: ' equals ' },
      { text: 'profit', underline: true },
      { text: '. Always say whether an extra cost is a ' },
      { text: 'one-off expense or a recurring monthly cost', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a quarterly budget review',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Q2 Budget Review · Northline Ops & Finance',
      groupCueId: 'b38-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Sam', initials: 'SM', city: 'New York', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Mixed-up numbers',
      strongLabel: 'Clear budget readout',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations', accent: 'US', text: 'So yeah, we went $18,000 over budget on launch promos and rush delivery this quarter, sorry! Though sales rose 18% so our profit is definitely way up too.' },
        { id: 'w2', speaker: 'B', name: 'Sam', role: 'Finance', accent: 'US', text: 'Hold on, higher sales don\'t mean profit rose if costs jumped faster. Is that extra $18,000 going to repeat next quarter?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'Q2 sales rose 18% across retail and business plans, while profit margin dipped because launch discounts and rush delivery put us $18,000 over budget. Those were one-off launch costs, not recurring monthly spend.', cueId: 'b38-s1' },
        { id: 's2', speaker: 'B', name: 'Sam', role: 'Finance Lead', accent: 'US', text: 'Super clear distinction. What range are you forecasting for Q3 profit margin?', cueId: 'b38-s2' },
        { id: 's3', speaker: 'A', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'We\'re forecasting a 42% to 44% profit margin next quarter, assuming standard vendor turnaround holds and our two large corporate renewals close on time.', cueId: 'b38-s3' },
      ],
      weakTakeaway: 'Confuses higher sales with higher profit and leaves Finance guessing whether overspend will repeat.',
      strongTakeaway: 'Separates sales from margin, labels one-off costs cleanly, and gives a realistic forecast range.',
    },
    phrases: [
      { id: 'b38-p1', cueId: 'b38-p1', runs: [{ text: 'The client paid $12,000 upfront, ', tone: 'b' }, { text: 'and we spread that revenue evenly across 12 months.', tone: 'a' }], intent: 'Separate upfront cash from monthly revenue' },
      { id: 'b38-p2', cueId: 'b38-p2', runs: [{ text: 'Higher vendor costs offset ', tone: 'warn' }, { text: 'stronger customer order volume in Q2.', tone: 'a' }], intent: 'Explain why revenue rose while profit stayed flat' },
      { id: 'b38-p3', cueId: 'b38-p3', runs: [{ text: 'We came in $12,000 under budget ', tone: 'a' }, { text: 'because we shifted the trade event to Q3.', tone: 'b' }], intent: 'Explain budget-to-actual timing honestly' },
      { id: 'b38-p4', cueId: 'b38-p4', runs: [{ text: 'Sales picked up after the launch promo, ', tone: 'b' }, { text: 'though seasonal demand also rose in May.', tone: 'a' }], intent: 'Stay honest about what drove the numbers' },
    ],
    contrasts: [
      { insteadOf: 'We signed $120,000 today, so our Q2 profit jumped $120,000!', say: 'We closed $120,000 in annual plans; revenue spreads across 12 months, minus delivery and support costs.' },
      { insteadOf: 'Our Q3 forecast guarantees $500,000.', say: 'We forecast $460,000 to $510,000 in Q3, assuming two key corporate renewals close by August.' },
    ],
    recapPoints: [
      [{ text: 'Keep ' }, { text: 'revenue, costs, profit margin, and cash timing', tone: 'a' }, { text: ' clearly separate.' }],
      [{ text: 'Explain budget gaps by naming ' }, { text: 'over/under actuals + one-off vs. recurring', tone: 'b' }, { text: '.' }],
      [{ text: 'Share forecasts as ' }, { text: 'honest ranges with clear assumptions', tone: 'a' }, { text: ', never promises.' }],
    ],
    practice: [
      {
        id: 'b38-q1',
        kind: 'choice',
        context: 'Northline\'s quarterly sales grew from $100,000 to $120,000, while total costs jumped from $80,000 to $110,000.',
        question: 'What actually happened to profit?',
        options: [
          { id: 'a', text: 'Profit rose 20% right along with sales.', correct: false, feedback: 'Check the math: $100k - $80k = $20k vs. $120k - $110k = $10k.' },
          { id: 'b', text: 'Profit dropped in half (from $20,000 to $10,000) even though sales rose 20%.', correct: true, feedback: 'Rising revenue never guarantees higher profit when costs climb faster.' },
          { id: 'c', text: 'Costs don\'t change profit.', correct: false, feedback: 'Profit is always revenue minus costs.' },
        ],
      },
      {
        id: 'b38-q2',
        kind: 'choice',
        context: 'Your team came in $15,000 over budget in Q2 because of a one-time print reprint after a branding update.',
        question: 'How should you explain that in the budget review?',
        options: [
          { id: 'a', text: 'Call out the $15,000 overspend clearly and confirm it was a one-off reprint cost that won\'t repeat in Q3.', correct: true, feedback: 'Gives Finance exact clarity on both actuals and future run rate.' },
          { id: 'b', text: 'Skip mentioning it and hope nobody checks the spreadsheet.', correct: false, feedback: 'Hiding budget gaps erodes trust fast.' },
          { id: 'c', text: 'Say costs will randomly stay higher every month.', correct: false, feedback: 'Confuses a one-time expense with a recurring cost.' },
        ],
      },
      {
        id: 'b38-q3',
        kind: 'rewrite',
        context: 'Rewrite this risky guarantee into an honest forecast range: "We will definitely hit $500,000 in Q3." Use a realistic $460,000 to $510,000 range assuming two major renewals close on time.',
        question: 'Write a calm, honest forecast line:',
        sampleAnswer: 'We\'re forecasting $460,000 to $510,000 in Q3, assuming our two major renewals close on time.',
        checkKeywords: ['460,000', '510,000', 'assuming'],
        hint: 'Give the $460,000 to $510,000 range and state the assumption ("assuming...").',
      },
    ],
  },

  '39': {
    id: '39',
    partId: 6,
    title: 'Delegating Work & Setting Clear Boundaries',
    illustration: {
      src: 'assets/business/l39.jpg',
      alt: 'Supportive manager handing a tidy project folder to a smiling capable colleague',
      tone: 'a',
    },
    ideaHeading: 'Hand over the goal and guardrails, not step-by-step orders',
    ideaExplain: 'Vague "handle this" leaves people guessing; hovering over every message kills ownership. Name the goal, budget or risk limits, what they can decide alone, and one check-in date.',
    heroes: [
      {
        cueId: 'b39-h1',
        parts: [
          { text: 'I\'d like you to take on', tone: 'a', arrow: 'clear ownership', pos: 'top' },
          { text: ' the partner rollout. You can ' },
          { text: 'approve costs up to $2,000', tone: 'b', arrow: 'clear boundary', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b39-h2',
        parts: [
          { text: 'Loop me in only if', tone: 'b', arrow: 'no micromanaging', pos: 'bottom', align: 'right' },
          { text: ' service terms change; otherwise ' },
          { text: 'let\'s check in Friday', tone: 'a', arrow: 'calm cadence', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Clean delegation names ' },
      { text: 'Goal + Due Date + Spending/Risk Limits + Decision Authority', underline: true },
      { text: '. Then confirm a shared picture by asking: ' },
      { text: '"How are you thinking of tackling the first week?"', underline: true },
    ],
    workspaceDemo: {
      heading: 'Hear clean delegation at the desk',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Regional Rollout Handoff · Director & Operations Lead',
      groupCueId: 'b39-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Alex', initials: 'AL', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Micromanaging',
      strongLabel: 'Real ownership',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Can you handle the Midwest partner rollout? Just CC me on every email and run every meeting time by me first.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'I\'d like you to take on the Midwest partner rollout for May 25. You can set training times and sign off on vendor costs up to $2,000 on your own; loop me in only if custom service terms come up.', cueId: 'b39-s1' },
        { id: 's2', speaker: 'B', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'Sounds good. I\'ll map out the schedule this week and bring any contract changes straight to you. Want to check in Friday afternoon to touch base?', cueId: 'b39-s2' },
      ],
      weakTakeaway: 'Handing off a project while keeping every tiny decision turns the manager right back into a bottleneck.',
      strongTakeaway: 'Names the goal, exact $2,000 limit, when to loop the manager in, and one Friday check-in.',
    },
    phrases: [
      { id: 'b39-p1', cueId: 'b39-p1', runs: [{ text: 'Here\'s the outcome we need by May 25; ', tone: 'a' }, { text: 'how you run the steps is up to you.', tone: 'b' }], intent: 'Focus on results instead of micromanaging' },
      { id: 'b39-p2', cueId: 'b39-p2', runs: [{ text: 'You have full call up to $2,000; ', tone: 'b' }, { text: 'run anything above that by me.', tone: 'a' }], intent: 'Set crisp decision boundaries' },
      { id: 'b39-p3', cueId: 'b39-p3', runs: [{ text: 'What support or access ', tone: 'a' }, { text: 'do you need from me to get started?', tone: 'b' }], intent: 'Clear blockers up front' },
      { id: 'b39-p4', cueId: 'b39-p4', runs: [{ text: 'No need to CC me on routine updates; ', tone: 'b' }, { text: 'just send a quick Friday summary.', tone: 'a' }], intent: 'Show real trust in their ownership' },
    ],
    contrasts: [
      { insteadOf: 'Just handle this, you know what to do.', say: 'Take on the rollout through May 25; approve up to $2,000 solo, and loop me in only on legal edits.' },
      { insteadOf: 'Send every draft to me so I can rewrite it.', say: 'You own the partner email; let\'s align on the three main points first, then you send it out.' },
    ],
    recapPoints: [
      [{ text: 'Delegate the ' }, { text: 'goal and clear boundaries', tone: 'a' }, { text: ', not every tiny step.' }],
      [{ text: 'Spell out ' }, { text: 'what they can decide alone', tone: 'b' }, { text: ' vs. when to loop you in.' }],
      [{ text: 'Set ' }, { text: 'one steady check-in date', tone: 'a' }, { text: ' instead of hovering all week.' }],
    ],
    practice: [
      {
        id: 'b39-q1',
        kind: 'choice',
        context: 'You want a strong teammate to lead next month\'s print-vendor comparison at Northline.',
        question: 'Which handoff builds real ownership?',
        options: [
          { id: 'a', text: 'Handle the vendors, okay? Thanks.', correct: false, feedback: 'Zero goal, zero limits, and zero due date.' },
          { id: 'b', text: 'Take on the vendor comparison and shortlist two options by May 20 using our cost and turnaround checklist. You can run all vendor calls solo; loop me in only for final sign-off.', correct: true, feedback: 'Clear goal, clear checklist, clear authority, and clear final check.' },
          { id: 'c', text: 'Join every call with me and take notes while I decide.', correct: false, feedback: 'That is note-taking, not delegating.' },
        ],
      },
      {
        id: 'b39-q2',
        kind: 'choice',
        context: 'A teammate you delegated to asks: "Can I approve this $400 rush print order?" (Inside the $500 limit you gave them.)',
        question: 'How should you reply to strengthen their confidence?',
        options: [
          { id: 'a', text: 'That\'s well inside your $500 limit, so it\'s completely your call! Go ahead.', correct: true, feedback: 'Builds real ownership and stops unnecessary back-and-forth.' },
          { id: 'b', text: 'Let me check every print quote myself first.', correct: false, feedback: 'Takes back the exact authority you just gave them.' },
          { id: 'c', text: 'Why are you even asking me?', correct: false, feedback: 'Harsh tone makes teammates afraid to check in early.' },
        ],
      },
      {
        id: 'b39-q3',
        kind: 'rewrite',
        context: 'Delegate creating Northline\'s Q3 customer welcome guide (due June 5): your teammate can pick the format and talk to support leads; loop you in only if outside design costs go over $1,000.',
        question: 'Write a 2-sentence delegation note:',
        sampleAnswer: 'I\'d like you to take on the Q3 customer welcome guide for June 5, with full freedom on format and support interviews. Loop me in only if outside design goes over $1,000, and let\'s check in Friday.',
        checkKeywords: ['june 5', '1,000', 'loop'],
        hint: 'Name ownership + June 5 due date + loop you in only above $1,000.',
      },
    ],
  },

  '40': {
    id: '40',
    partId: 6,
    title: '1:1 Check-Ins, Coaching & Career Expectations',
    illustration: {
      src: 'assets/business/l40.jpg',
      alt: 'Manager and teammate having a relaxed supportive one-on-one conversation over two mugs',
      tone: 'b',
    },
    ideaHeading: 'Ask open questions before advising, and keep growth paths honest',
    ideaExplain: 'A 1:1 is their space first. Ask open questions to hear their ideas before giving advice, set real skill milestones, and stay transparent without promising an unapproved promotion.',
    heroes: [
      {
        cueId: 'b40-h1',
        parts: [
          { text: 'What have you tried so far,', tone: 'b', arrow: 'builds ownership', pos: 'top' },
          { text: ' and ' },
          { text: 'how can I help unblock you', tone: 'a', arrow: 'practical support', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b40-h2',
        parts: [
          { text: 'Leading the Dallas kickoff', tone: 'a', arrow: 'real growth step', pos: 'bottom', align: 'right' },
          { text: ' builds strong evidence, though ' },
          { text: 'promotions go through formal review', tone: 'b', arrow: 'honest boundary', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Don\'t turn a 1:1 into a ' },
      { text: 'status-report checklist', underline: true },
      { text: '. Start with ' },
      { text: '"What\'s top of mind for you today?"', underline: true },
      { text: ' and talk honestly about the skills needed for the next role.' },
    ],
    workspaceDemo: {
      heading: 'Hear a coaching 1:1',
      kind: 'call-xray',
      setting: 'desk',
      callTitle: 'Monthly Growth 1:1 · Director & Experience Lead',
      groupCueId: 'b40-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      turns: [
        {
          id: 't1',
          speaker: 'A',
          name: 'Maya',
          role: 'Director',
          accent: 'US',
          text: 'I have two quick items on Q3 plans, though I\'d love to start with you. What\'s top of mind this week?',
          subtext: 'Gives Hannah the opening floor instead of launching straight into tasks.',
          cueId: 'b40-t1',
        },
        { id: 't2', speaker: 'B', name: 'Hannah', role: 'Customer Experience Lead', accent: 'US', text: 'Thanks, Maya. I\'d really like to take on more client-facing work next quarter so I can grow toward a Senior Manager role.', cueId: 'b40-t2' },
        {
          id: 't3',
          speaker: 'A',
          name: 'Maya',
          role: 'Director',
          accent: 'US',
          text: 'I\'m really glad you brought that up. Co-leading next month\'s Dallas client rollout is a great next step. Just to stay upfront, that builds a strong track record for our fall review rather than guaranteeing a title change right away. How would you want to shape the kickoff?',
          subtext: 'Gives a real stretch project, stays honest on promotion timing, and invites Hannah to lead.',
          cueId: 'b40-t3',
        },
      ],
    },
    phrases: [
      { id: 'b40-p1', cueId: 'b40-p1', runs: [{ text: 'What\'s top of mind for you ', tone: 'a' }, { text: 'before we get to my list?', tone: 'b' }], intent: 'Open a 1:1 with employee ownership' },
      { id: 'b40-p2', cueId: 'b40-p2', runs: [{ text: 'If you had to pick one path today, ', tone: 'b' }, { text: 'which way would you lean?', tone: 'a' }], intent: 'Coach thinking before giving answers' },
      { id: 'b40-p3', cueId: 'b40-p3', runs: [{ text: 'What\'s one skill I should focus on ', tone: 'a' }, { text: 'to take on client kickoffs next quarter?', tone: 'b' }], intent: 'Ask your manager for clear growth advice' },
      { id: 'b40-p4', cueId: 'b40-p4', runs: [{ text: 'Let\'s check in again in two weeks ', tone: 'a' }, { text: 'and adjust if anything gets in the way.', tone: 'b' }], intent: 'Close 1:1s with a clear follow-up loop' },
    ],
    contrasts: [
      { insteadOf: 'Here is exactly what you should do, step 1, 2, 3...', say: 'What options have you thought through, and where can I help unblock you?' },
      { insteadOf: 'Nail this rollout and you\'ll definitely get promoted!', say: 'Leading this rollout builds the exact track record we look for in the next review.' },
    ],
    recapPoints: [
      [{ text: 'Start 1:1s with ' }, { text: 'what is top of mind for them', tone: 'a' }, { text: ', not a task readout.' }],
      [{ text: 'Ask ' }, { text: 'open coaching questions', tone: 'b' }, { text: ' before jumping in with advice.' }],
      [{ text: 'Offer concrete growth steps without making ' }, { text: 'unapproved promotion promises', tone: 'warn' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b40-q1',
        kind: 'choice',
        context: 'A capable teammate brings a messy team handoff problem to your 1:1 and asks, "What should I do?"',
        question: 'Which coaching move helps them grow most?',
        options: [
          { id: 'a', text: 'Take over the email thread yourself and fix it for them.', correct: false, feedback: 'Fixes today\'s issue while teaching them to rely on you every time.' },
          { id: 'b', text: '"What two options have you weighed so far, and which one feels strongest to you?"', correct: true, feedback: 'Builds independent problem-solving before you add your view.' },
          { id: 'c', text: 'Tell them not to bring problems to 1:1s.', correct: false, feedback: 'Kills trust and stops people from raising real issues.' },
        ],
      },
      {
        id: 'b40-q2',
        kind: 'choice',
        context: 'As a team member, you want clear career advice from your manager during your monthly 1:1.',
        question: 'Which question gets the most helpful answer?',
        options: [
          { id: 'a', text: 'Am I doing okay?', correct: false, feedback: 'Too vague; usually gets a quick "Yeah, doing great!"' },
          { id: 'b', text: 'Which one skill should I build this quarter to be ready to lead client kickoffs?', correct: true, feedback: 'Specific, practical, and easy for your manager to answer clearly.' },
          { id: 'c', text: 'Wait until the annual review to bring it up.', correct: false, feedback: 'Wastes months when you could be practicing the right skills.' },
        ],
      },
      {
        id: 'b40-q3',
        kind: 'rewrite',
        context: 'Open a 1:1 warmly with a teammate who seems stretched thin: invite what is top of mind first and ask how their workload feels.',
        question: 'Write a 2-sentence 1:1 opener:',
        sampleAnswer: 'Thanks for making time today. Before I cover my quick items, what\'s top of mind for you this week, and how is your workload feeling?',
        checkKeywords: ['top of mind', 'workload'],
        hint: 'Give them the floor first ("what\'s top of mind...") and check in on workload.',
      },
    ],
  },

  '41': {
    id: '41',
    partId: 6,
    title: 'Giving Clear, Constructive Feedback',
    illustration: {
      src: 'assets/business/l41.jpg',
      alt: 'Two colleagues looking calmly at an open notebook together in a constructive coaching session',
      tone: 'a',
    },
    ideaHeading: 'Use Moment -> Action -> Impact: zero vague labels',
    ideaExplain: 'Vague labels like "needs better communication" or "be more proactive" leave people guessing. Name the exact moment, what happened, and the real impact, then align on one next step.',
    heroes: [
      {
        cueId: 'b41-h1',
        parts: [
          { text: 'Before Tuesday\'s launch,', tone: 'b', arrow: 'exact Moment', pos: 'top' },
          { text: ' the schedule change went out ' },
          { text: 'on launch morning', tone: 'a', arrow: 'specific Action', pos: 'bottom', align: 'center' },
          { text: ', leaving support unprepared.' },
        ],
      },
      {
        cueId: 'b41-h2',
        parts: [
          { text: 'Your pre-send checklist', tone: 'a', arrow: 'clear Action', pos: 'bottom', align: 'right' },
          { text: ' caught the missing price line and ' },
          { text: 'saved a billing error', tone: 'b', arrow: 'real Impact', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Use ' },
      { text: 'Moment -> Action -> Impact', underline: true },
      { text: ' for both praise and coaching. Describe what happened ' },
      { text: 'like a camera saw it', underline: true },
      { text: ', never guess someone\'s attitude, and invite their perspective.' },
    ],
    workspaceDemo: {
      heading: 'Hear clear, fair feedback live',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Private Feedback Check-In · Director & Account Lead',
      groupCueId: 'b41-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Daniel', initials: 'DN', city: 'Austin', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Vague personality label',
      strongLabel: 'Moment -> Action -> Impact',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Daniel, you\'re great with clients, though you really need better communication and need to be more proactive.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'On our last two business account launches, the go-live date slipped without a heads-up until that morning, which left support scrambling to staff onboarding. Help me understand what got in the way so we can fix it together.', cueId: 'b41-s1' },
        { id: 's2', speaker: 'B', name: 'Daniel', role: 'Account Lead', accent: 'US', text: 'Fair point. I held off hoping the client would send their files in time. Going forward, I\'ll loop support in 48 hours early whenever a date looks at risk.', cueId: 'b41-s2' },
      ],
      weakTakeaway: 'Vague labels ("needs better communication") leave the person guessing what actually went wrong.',
      strongTakeaway: 'Names the exact Moment, Action, and Impact calmly, then invites their view and locks a clear habit.',
    },
    phrases: [
      { id: 'b41-p1', cueId: 'b41-p1', runs: [{ text: 'On yesterday\'s client call, ', tone: 'b' }, { text: 'jumping in before they finished their question slowed down sign-off.', tone: 'a' }], intent: 'Give clear, fair constructive feedback' },
      { id: 'b41-p2', cueId: 'b41-p2', runs: [{ text: 'Help me understand ', tone: 'a' }, { text: 'what got in the way on that handoff.', tone: 'b' }], intent: 'Hear their side before jumping to fixes' },
      { id: 'b41-p3', cueId: 'b41-p3', runs: [{ text: 'Going forward, ', tone: 'a' }, { text: 'could you run the launch checklist 48 hours ahead?', tone: 'b' }], intent: 'Agree on one concrete next behavior' },
      { id: 'b41-p4', cueId: 'b41-p4', runs: [{ text: 'Catching that rate mismatch early ', tone: 'a' }, { text: 'saved Finance four hours of rework.', tone: 'b' }], intent: 'Give specific, memorable praise' },
    ],
    contrasts: [
      { insteadOf: 'You need better communication.', say: 'When launch dates shift, please loop the support team in at least 48 hours ahead.' },
      { insteadOf: 'Great job, you\'re a rockstar!', say: 'Your pre-billing checklist cut invoice mistakes to zero across April.' },
    ],
    recapPoints: [
      [{ text: 'Follow ' }, { text: 'Moment -> observable Action -> real Impact', tone: 'a' }, { text: ' for every feedback talk.' }],
      [{ text: 'Drop vague labels ("needs better communication / sloppy") and ' }, { text: 'never guess motives', tone: 'b' }, { text: '.' }],
      [{ text: 'Close coaching with ' }, { text: 'their view + one clear next-step check-in', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b41-q1',
        kind: 'choice',
        context: 'In Tuesday\'s leadership review, a teammate spent 12 minutes on minor background details, so the team ran out of time to approve the budget.',
        question: 'Which feedback uses Moment -> Action -> Impact cleanly?',
        options: [
          { id: 'a', text: 'You\'re too long-winded and bored everyone in the room.', correct: false, feedback: 'Personal label that stings without teaching a clear fix.' },
          { id: 'b', text: 'In Tuesday\'s review, spending 12 minutes on background left only two minutes for the budget ask, so the decision got pushed out. Next time, let\'s lead with the ask in two minutes and keep details in backup slides.', correct: true, feedback: 'Exact moment, clear action, real impact, and a helpful fix.' },
          { id: 'c', text: 'Nice job, everything was totally fine!', correct: false, feedback: 'Skipping helpful feedback stops them from growing.' },
        ],
      },
      {
        id: 'b41-q2',
        kind: 'choice',
        context: 'Which piece of praise actually helps a teammate repeat a great habit?',
        options: [
          { id: 'a', text: 'You\'re amazing!', correct: false, feedback: 'Warm, yet too vague to show which action mattered.' },
          { id: 'b', text: 'Thanks for sending the updated pricing summary before lunch; it kept our client call right on schedule.', correct: true, feedback: 'Names the exact helpful action and its concrete result.' },
          { id: 'c', text: 'Good stuff!', correct: false, feedback: 'Too generic to stick.' },
        ],
      },
      {
        id: 'b41-q3',
        kind: 'rewrite',
        context: 'Turn this vague comment into Moment -> Action -> Impact: "You\'re careless with handoffs." Facts: On Monday and Wednesday, customer callback numbers were missing from the handoff notes, costing the morning team 90 minutes.',
        question: 'Write one clear constructive feedback note:',
        sampleAnswer: 'On Monday and Wednesday, customer callback numbers were missing from the handoff notes, which cost the morning team 90 minutes. What got in the way, and can we add a quick check before saving?',
        checkKeywords: ['monday', 'callback', '90'],
        hint: 'Name the Moment (Monday/Wednesday), Action (missing callback numbers), Impact (90 minutes), and ask for their view.',
      },
    ],
  },

  '42': {
    id: '42',
    partId: 6,
    title: 'Receiving Tough Feedback & Checking Facts',
    illustration: {
      src: 'assets/business/l42.jpg',
      alt: 'Poised professional listening calmly and taking neat notes in a sunlit one-on-one meeting',
      tone: 'b',
    },
    ideaHeading: 'Stay steady, ask for specific examples, and clarify facts calmly',
    ideaExplain: 'Handling blunt feedback well builds instant credibility. Ask for one concrete example when critique is vague, own real gaps cleanly, and clear up wrong facts without getting defensive.',
    heroes: [
      {
        cueId: 'b42-h1',
        parts: [
          { text: 'Thanks for bringing that up.', tone: 'b', arrow: 'stays calm first', pos: 'top' },
          { text: ' Could you share ' },
          { text: 'one specific example', tone: 'a', arrow: 'turns vague -> clear', pos: 'bottom', align: 'center' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b42-h2',
        parts: [
          { text: 'Let me check the ticket log', tone: 'a', arrow: 'checks facts calmly', pos: 'bottom', align: 'right' },
          { text: ' so we have the full picture; ' },
          { text: 'both replies went out on time', tone: 'b', arrow: 'clear fact check', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Receiving feedback professionally does ' },
      { text: 'not mean accepting inaccurate facts', underline: true },
      { text: '. Acknowledge the customer impact, separate ' },
      { text: 'tool glitches from personal blame', underline: true },
      { text: ', and set one clear follow-up check.' },
    ],
    workspaceDemo: {
      heading: 'Hear calm feedback reception live',
      kind: 'call-xray',
      setting: 'desk',
      callTitle: '1:1 Check-In · Clearing Up Slow Follow-Ups',
      groupCueId: 'b42-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      turns: [
        { id: 't1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Hannah, I got a note about slow customer follow-ups on two key accounts this week. Can you help me understand what happened?', cueId: 'b42-t1' },
        {
          id: 't2',
          speaker: 'B',
          name: 'Hannah',
          role: 'Customer Experience Lead',
          accent: 'US',
          text: 'Thanks for bringing that up, Maya. I see why that looked slow from the client side. I looked into both accounts: my replies went out within two hours, though our shared inbox held them in draft when tickets switched shifts. I\'ll double-check the sent queue every afternoon starting tomorrow, and ask IT to fix the routing bug.',
          subtext: 'Stays calm, owns the customer impact, shares verified facts without defensiveness, and proposes a clean fix.',
          cueId: 'b42-t2',
        },
        { id: 't3', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'That\'s super helpful context; I didn\'t know the inbox held reassigned drafts. Let\'s check in Friday to make sure replies are landing cleanly.', cueId: 'b42-t3' },
      ],
    },
    phrases: [
      { id: 'b42-p1', cueId: 'b42-p1', runs: [{ text: 'Thanks for being upfront; ', tone: 'b' }, { text: 'could you walk me through one recent example?', tone: 'a' }], intent: 'Make vague criticism concrete calmly' },
      { id: 'b42-p2', cueId: 'b42-p2', runs: [{ text: 'I see the impact on the team. ', tone: 'b' }, { text: 'I\'ll add a double-check tomorrow and check in Thursday.', tone: 'a' }], intent: 'Own a real mistake and propose a fix' },
      { id: 'b42-p3', cueId: 'b42-p3', runs: [{ text: 'One quick fact check: ', tone: 'a' }, { text: 'I sent that file Tuesday, though it sat in the approval queue.', tone: 'b' }], intent: 'Correct a wrong assumption neutrally' },
      { id: 'b42-p4', cueId: 'b42-p4', runs: [{ text: 'Let me take that in overnight ', tone: 'b' }, { text: 'and get back to you tomorrow with a clear plan.', tone: 'a' }], intent: 'Give yourself calm thinking space when stung' },
    ],
    contrasts: [
      { insteadOf: 'That\'s totally unfair, it wasn\'t my fault at all!', say: 'I see why that looked delayed. Both replies went out in two hours, and I spotted an inbox routing bug.' },
      { insteadOf: 'Sorry, I\'m just terrible at follow-ups.', say: 'Good catch. I\'ll start checking the sent queue daily and follow up with you Friday.' },
    ],
    recapPoints: [
      [{ text: 'Stay steady and ' }, { text: 'acknowledge the impact first', tone: 'b' }, { text: ' so tension drops.' }],
      [{ text: 'Turn vague labels specific with ' }, { text: '"Could you share one example?"', tone: 'a' }],
      [{ text: 'Clear up wrong facts neutrally and ' }, { text: 'agree on a concrete follow-up check', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b42-q1',
        kind: 'choice',
        context: 'In a 1:1, your director says vaguely: "Your customer follow-ups need to be sharper."',
        question: 'What is the smartest response?',
        options: [
          { id: 'a', text: 'Say "Okay, I\'ll try harder" and walk away unsure what to change.', correct: false, feedback: 'Leaves you guessing what "sharper" actually means.' },
          { id: 'b', text: '"Thanks for bringing that up. Could you point to one recent client email where my follow-up missed the mark?"', correct: true, feedback: 'Turns a broad comment into one clear, fixable example.' },
          { id: 'c', text: 'Argue that your follow-ups are already fast enough.', correct: false, feedback: 'Defensive pushback shuts down useful coaching.' },
        ],
      },
      {
        id: 'b42-q2',
        kind: 'choice',
        context: 'A director flags you for missing a client reply, when in fact you replied on time and the client\'s email filter blocked the PDF attachment.',
        question: 'How do you clear up the facts calmly?',
        options: [
          { id: 'a', text: 'Stay quiet and accept blame to avoid friction.', correct: false, feedback: 'Hurts your track record and leaves the email block unfixed.' },
          { id: 'b', text: '"I see why that looked missed. Checking the log, my email went out Tuesday at 10:15 a.m., and their filter bounced the PDF. I\'ve re-sent it as a shared link so they have it now."', correct: true, feedback: 'Calm, factual, zero drama, and already resolved.' },
          { id: 'c', text: 'Say "You didn\'t even check before blaming me!"', correct: false, feedback: 'Hostile tone creates avoidable conflict.' },
        ],
      },
      {
        id: 'b42-q3',
        kind: 'rewrite',
        context: 'Respond calmly to fair feedback that your weekly team updates have been too long: accept it, commit to 3-line main-point-first updates, and suggest checking in Friday.',
        question: 'Write a composed response:',
        sampleAnswer: 'Thanks for flagging that. I see how shorter notes save time; I\'ll switch to 3-line updates starting this week and check in Friday to make sure the format works well.',
        checkKeywords: ['3-line', 'this week', 'friday'],
        hint: 'Thank them, commit to 3-line updates starting this week, and propose a Friday check-in.',
      },
    ],
  },

  '43': {
    id: '43',
    partId: 6,
    title: 'Interviewing Candidates as a Team Member',
    illustration: {
      src: 'assets/business/l43.jpg',
      alt: 'Welcoming teammate interviewing a composed candidate across a clean table with a notebook',
      tone: 'a',
    },
    ideaHeading: 'Ask real-work questions, separate "I" from "we," and debrief fairly',
    ideaExplain: 'Fair interviews use the same practical questions for every candidate, gently ask what the person personally owned past polished "we" answers, and share real examples in the debrief.',
    heroes: [
      {
        cueId: 'b43-h1',
        parts: [
          { text: 'Tell me about a time', tone: 'a', arrow: 'real past example', pos: 'top' },
          { text: ' a deadline slipped late. ' },
          { text: 'What did you personally own?', tone: 'b', arrow: 'separates I from we', pos: 'bottom', align: 'left' },
        ],
      },
      {
        cueId: 'b43-h2',
        parts: [
          { text: 'Based on our interview,', tone: 'b', arrow: 'fair debrief', pos: 'bottom', align: 'right' },
          { text: ' they gave strong examples of ' },
          { text: 'fixing order delays, less budget tracking', tone: 'a', arrow: 'evidence, not gut feel', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Write down your ' },
      { text: 'interview notes before the team debrief', underline: true },
      { text: ' so loud opinions don\'t sway your judgment. Stick strictly to job-related questions; never ask about ' },
      { text: 'age, family, or personal plans', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a structured team interview',
      kind: 'call-xray',
      setting: 'room',
      callTitle: 'Team Interview · Northline Operations Coordinator Role',
      groupCueId: 'b43-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Chris', initials: 'CH', city: 'Denver', accent: 'US', tone: 'teal' },
      ],
      turns: [
        {
          id: 't1',
          speaker: 'A',
          name: 'Alex',
          role: 'Operations Lead',
          accent: 'US',
          text: 'Thanks for coming in, Chris. Tell me about a time a big customer order or event rollout went off track close to the deadline. How did you decide what to handle first?',
          subtext: 'Opens with a consistent, real-work prompt tied directly to the Operations Coordinator role.',
          cueId: 'b43-t1',
        },
        { id: 't2', speaker: 'B', name: 'Chris', role: 'Candidate', accent: 'US', text: 'Sure! Last fall a print vendor missed our delivery date for twelve corporate client kits. We quickly moved half the batch to a local shop and saved the launch.', cueId: 'b43-t2' },
        {
          id: 't3',
          speaker: 'A',
          name: 'Alex',
          role: 'Operations Lead',
          accent: 'US',
          text: 'Great example. Walk me through your own piece of that: what did you take on personally, what hit a snag at first, and how did you get back to the clients?',
          subtext: 'Warmly checks individual contribution ("you" vs. "we") and real communication judgment.',
          cueId: 'b43-t3',
        },
      ],
    },
    phrases: [
      { id: 'b43-p1', cueId: 'b43-p1', runs: [{ text: 'Walk me through ', tone: 'a' }, { text: 'what you owned directly vs. the rest of the team.', tone: 'b' }], intent: 'Check personal contribution warmly' },
      { id: 'b43-p2', cueId: 'b43-p2', runs: [{ text: 'Looking back, ', tone: 'b' }, { text: 'what would you handle differently next time?', tone: 'a' }], intent: 'See how well they learn from snags' },
      { id: 'b43-p3', cueId: 'b43-p3', runs: [{ text: 'On customer communication, ', tone: 'a' }, { text: 'they gave a clear example of resolving a late delivery.', tone: 'b' }], intent: 'Keep hiring debriefs fair and evidence-based' },
      { id: 'b43-p4', cueId: 'b43-p4', runs: [{ text: 'We\'re wrapping up interviews Friday ', tone: 'b' }, { text: 'and our recruiter will get back to you Tuesday.', tone: 'a' }], intent: 'Close the interview cleanly and respectfully' },
    ],
    contrasts: [
      { insteadOf: 'Debrief: "I just didn\'t feel a great vibe with them."', say: 'Debrief: "Strong vendor tracking examples, though answers on handling upset customers stayed vague."' },
      { insteadOf: 'Are you good under pressure?', say: 'Tell me about a tough deadline crunch and the exact steps you took.' },
    ],
    recapPoints: [
      [{ text: 'Ask every candidate ' }, { text: 'the same real-work behavioral questions', tone: 'a' }, { text: '.' }],
      [{ text: 'Gently turn ' }, { text: '"we" into "what did you personally own?"', tone: 'b' }],
      [{ text: 'Debrief with ' }, { text: 'real interview examples', tone: 'a' }, { text: ', never gut-feel "vibes."' }],
    ],
    practice: [
      {
        id: 'b43-q1',
        kind: 'choice',
        context: 'You are interviewing a candidate for Northline\'s Operations Coordinator role and want to see how they handle competing deadlines.',
        question: 'Which interview question gives the clearest real-world signal?',
        options: [
          { id: 'a', text: 'Are you good at multitasking?', correct: false, feedback: 'Every candidate simply answers "Yes!"' },
          { id: 'b', text: 'Tell me about a week when two urgent team requests clashed. How did you decide what went first, and what did you tell the other person?', correct: true, feedback: 'Practical example question that shows real judgment and communication.' },
          { id: 'c', text: 'What is your biggest weakness?', correct: false, feedback: 'Usually gets a rehearsed cliché instead of real job evidence.' },
        ],
      },
      {
        id: 'b43-q2',
        kind: 'choice',
        context: 'In the hiring debrief, a teammate says: "I just had a great vibe, let\'s hire them!" without citing any example.',
        question: 'How should you steer the debrief fairly?',
        options: [
          { id: 'a', text: 'Agree right away so the meeting ends fast.', correct: false, feedback: 'Hiring on "vibes" leads to unfair decisions and tough mis-hires.' },
          { id: 'b', text: '"Glad it felt positive. Which specific work example stood out most for handling vendor deadlines?"', correct: true, feedback: 'Brings the group back to real, fair evidence calmly.' },
          { id: 'c', text: 'Tell them their opinion doesn\'t count.', correct: false, feedback: 'Unnecessarily sharp and shuts down teamwork.' },
        ],
      },
      {
        id: 'b43-q3',
        kind: 'rewrite',
        context: 'A candidate says: "We cut order errors by 30% last year." Write a warm follow-up asking what they owned personally and what obstacle came up.',
        question: 'Write your follow-up interview question:',
        sampleAnswer: 'That\'s a strong result. What part of that 30% drop did you own personally, and what was the toughest obstacle you ran into?',
        checkKeywords: ['own', 'personally', 'obstacle'],
        hint: 'Acknowledge the result warmly, then ask what they owned personally and what obstacle came up.',
      },
    ],
  },

  '44': {
    id: '44',
    partId: 6,
    title: 'Team Conflict, Changes & Smooth Handovers',
    illustration: {
      src: 'assets/business/l44.jpg',
      alt: 'Thoughtful team leader addressing a small attentive group calmly in a sunlit office lounge',
      tone: 'b',
    },
    ideaHeading: 'Stay neutral in conflict, honest during changes, and tidy on handovers',
    ideaExplain: 'When teams clash, reporting lines shift, or someone changes roles, calm leaders share confirmed facts early, say clearly what stays the same, and leave clean written handovers.',
    heroes: [
      {
        cueId: 'b44-h1',
        parts: [
          { text: 'Starting July 1,', tone: 'a', arrow: 'confirmed change', pos: 'top' },
          { text: ' Support and Onboarding report to Hannah. ' },
          { text: 'Pay and hours stay the same.', tone: 'b', arrow: 'calms worry early', pos: 'bottom', align: 'center' },
        ],
      },
      {
        cueId: 'b44-h2',
        parts: [
          { text: 'Here\'s what I observed;', tone: 'a', arrow: 'neutral facts first', pos: 'bottom', align: 'right' },
          { text: ' ' },
          { text: 'what was your read on it?', tone: 'b', arrow: 'invites their side', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'When sharing a team structure update, answer three things right away: ' },
      { text: 'what is changing, what stays the same, and what is still open', underline: true },
      { text: '. For serious privacy or policy concerns, escalate ' },
      { text: 'dated facts only through private HR or Legal channels', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a calm team-change briefing',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Northline Team Briefing · Support & Onboarding Update',
      groupCueId: 'b44-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Vague corporate spin',
      strongLabel: 'Honest facts first',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'We\'re thrilled to share an exciting team alignment to unlock cross-team energy! More role details will come together soon.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Starting July 1, Online Support and Client Onboarding will come together under Hannah. First and most important: no roles are being cut, and your pay, hours, and current accounts stay the same.', cueId: 'b44-s1' },
        { id: 's2', speaker: 'B', name: 'Hannah', role: 'Customer Experience Lead', accent: 'US', text: 'The one piece still open is our Q4 weekend schedule, which we\'ll figure out together in July. What questions are coming up right now?', cueId: 'b44-s2' },
      ],
      weakTakeaway: 'Empty corporate slogans ("exciting alignment") create immediate rumor and stress.',
      strongTakeaway: 'States what changes, calms job and pay worries in sentence two, and names what is still open honestly.',
    },
    phrases: [
      { id: 'b44-p1', cueId: 'b44-p1', runs: [{ text: 'I want to clear up our handoff friction: ', tone: 'a' }, { text: 'here\'s how it looked from Ops; how did it look on your side?', tone: 'b' }], intent: 'Bridge team conflict neutrally' },
      { id: 'b44-p2', cueId: 'b44-p2', runs: [{ text: 'I\'m raising a private concern: ', tone: 'warn' }, { text: 'on May 12 I saw customer billing data in a shared folder; please advise next steps.', tone: 'a' }], intent: 'Escalate serious issues with facts only' },
      { id: 'b44-p3', cueId: 'b44-p3', runs: [{ text: 'My last day in this role is June 30. ', tone: 'a' }, { text: 'Every active account, link, and new owner is in this handover doc.', tone: 'b' }], intent: 'Leave a clean, respectful role handover' },
      { id: 'b44-p4', cueId: 'b44-p4', runs: [{ text: 'We haven\'t locked the Q4 schedule yet; ', tone: 'b' }, { text: 'we\'ll bring options to the team by July 10.', tone: 'a' }], intent: 'Share open unknowns honestly' },
    ],
    contrasts: [
      { insteadOf: 'Thrilled to announce a dynamic synergy shift!', say: 'Starting July 1, Support and Onboarding report to Hannah. Zero roles, hours, or pay are changing.' },
      { insteadOf: 'I heard someone on that team is probably breaking privacy rules.', say: 'On May 12 I observed an unmasked customer list in a public folder; flagging privately to Legal.' },
    ],
    recapPoints: [
      [{ text: 'During team changes, state ' }, { text: 'What changes / What stays the same / Still open', tone: 'a' }, { text: ' up front.' }],
      [{ text: 'Mediate friction with ' }, { text: 'shared goals + observed facts + "What was your read?"', tone: 'b' }],
      [{ text: 'Wrap up role moves with ' }, { text: 'one clear handover doc walked through live', tone: 'a' }, { text: ' with each new owner.' }],
    ],
    practice: [
      {
        id: 'b44-q1',
        kind: 'choice',
        context: 'You are telling two teams they will combine under one manager next month, with zero layoffs and unchanged pay.',
        question: 'What belongs in your very first two lines?',
        options: [
          { id: 'a', text: 'Three paragraphs of big motivational slogans before naming reporting lines.', correct: false, feedback: 'People worry about job security first; vague slogans raise anxiety.' },
          { id: 'b', text: 'The start date, the new reporting line, clear confirmation that no roles or pay are changing, and space for questions.', correct: true, feedback: 'Honest, steady leadership that earns real trust.' },
          { id: 'c', text: 'A promise that nothing at the company will ever change again.', correct: false, feedback: 'Never promise things you cannot guarantee.' },
        ],
      },
      {
        id: 'b44-q2',
        kind: 'choice',
        context: 'You are moving to a new role at Northline in two weeks and handing off four active client accounts.',
        question: 'What makes a truly smooth handover?',
        options: [
          { id: 'a', text: 'Drop a quick goodbye message on your final afternoon.', correct: false, feedback: 'Leaves teammates scrambling and hurts your reputation.' },
          { id: 'b', text: 'One clean handover doc listing each account\'s status, next due date, file links, and new owner, walked through live before your last day.', correct: true, feedback: 'Sets up your teammates to succeed and leaves a great impression.' },
          { id: 'c', text: 'Forward 80 raw email threads with no summary.', correct: false, feedback: 'Dumps confusion onto the next person.' },
        ],
      },
      {
        id: 'b44-q3',
        kind: 'rewrite',
        context: 'Write a 2-sentence private escalation to Legal/HR: on May 14 you saw unmasked customer billing details uploaded to an outside test folder; stick strictly to observed facts.',
        question: 'Write a fact-only escalation:',
        sampleAnswer: 'I\'m raising a privacy concern for your review. On May 14, I observed unmasked customer billing records uploaded to an outside test folder [link]; please advise on next steps.',
        checkKeywords: ['may 14', 'observed', 'billing'],
        hint: 'Name the exact date (May 14), what you directly observed (unmasked billing records), and ask for next steps.',
      },
    ],
  },
}
