// Part 6: Numbers, Leadership & Hiring (Lessons 37-44)
// All 8 lessons authored with curved-arrow heroes, warm art, native Call/Mail/Slack UI, and drills.

import type { BusinessLessonData } from '../types'

export const PART_06_LESSONS: Record<string, BusinessLessonData> = {
  '37': {
    id: '37',
    partId: 6,
    title: 'Reading KPIs & Talking About Changes',
    illustration: {
      src: 'assets/business/l37.jpg',
      alt: 'Analyst pointing calmly to a clean upward curve on a tablet while a colleague listens',
      tone: 'a',
    },
    ideaHeading: 'Never mix up percentage points and relative percent',
    ideaExplain: 'Moving from 10% to 15% is up 5 percentage points (500 basis points), which is a 50% relative jump. Always state unit, baseline, and denominator.',
    heroes: [
      {
        cueId: 'b37-h1',
        parts: [
          { text: 'Conversion rose from 10% to 15%: ' },
          { text: '+5 percentage points', tone: 'a', arrow: '15 - 10 = 5 pp', pos: 'top' },
          { text: ', or ' },
          { text: '+50% relative', tone: 'b', arrow: '5 / 10 = 50%', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b37-h2',
        parts: [
          { text: 'Margin gained ' },
          { text: '130 basis points', tone: 'a', arrow: '1.3 pp (100 bps = 1 pp)', pos: 'bottom', align: 'right' },
          { text: ' ' },
          { text: 'compared with Q1', tone: 'b', arrow: 'clear baseline', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Saying "up 5%" when moving from 10% to 15% is a classic executive math error (' },
      { text: '10% + 5% relative = 10.5%', underline: true },
      { text: '). Also separate ' },
      { text: 'rose by (change)', underline: true },
      { text: ' from ' },
      { text: 'rose to (destination)', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Report KPI changes cleanly across channels',
      kind: 'channel-morph',
      variants: [
        {
          id: 'peer',
          label: 'Team Chat',
          appKind: 'slack',
          channel: '#growth-metrics',
          slackMessages: [
            {
              sender: 'David',
              initials: 'DV',
              avatarTone: 'blue',
              time: '11:15',
              text: 'Trial-to-paid conversion moved 10% -> 15% (+5 pp / +50% relative vs. April, n=420 trials). Traffic mix also shifted toward enterprise referrals, so we can\'t isolate the new signup flow yet.',
              runs: [
                { text: 'Trial-to-paid conversion moved 10% -> 15% ', tone: 'a' },
                { text: '(+5 pp / +50% relative vs. April, n=420 trials). ', tone: 'b' },
                { text: 'Traffic mix also shifted toward enterprise referrals, so we can\'t isolate the new signup flow yet.' },
              ],
              reactions: ['📊 2'],
              cueId: 'b37-v-peer',
            },
          ],
          takeaway: 'Compact math precision + sample size + honest refusal to claim fake causation.',
        },
        {
          id: 'client',
          label: 'Leadership Email',
          appKind: 'email',
          email: {
            from: 'David Park <david@kestrelsystems.com>',
            to: 'Executive Team <exec@kestrelsystems.com>',
            subject: 'May KPI Snapshot: Conversion +5 pp (10% -> 15%)',
            time: '11:22 JST',
            cueId: 'b37-v-exec',
            lines: [
              [{ text: 'Bottom line: ', tone: 'a' }, { text: 'Completed-order conversion rose by five percentage points in May, from 10% to 15% (a 50% relative lift compared with April, across 420 eligible trials).' }],
              [{ text: 'Caveat: ', tone: 'b' }, { text: 'Enterprise referral share increased in the same window, so we cannot attribute the entire gain to the redesigned onboarding form yet.' }],
            ],
          },
          takeaway: 'Names exact denominator ("eligible trials"), baseline ("April"), both pp and relative %, and stays honest on attribution.',
        },
      ],
    },
    phrases: [
      { id: 'b37-p1', cueId: 'b37-p1', runs: [{ text: 'Return rate fell from 5% to 4%, ', tone: 'a' }, { text: 'down one percentage point (20% relative).', tone: 'b' }], intent: 'Report percentage drops unambiguously' },
      { id: 'b37-p2', cueId: 'b37-p2', runs: [{ text: 'Confirming the denominator: ', tone: 'a' }, { text: 'is that per order or per active account?', tone: 'b' }], intent: 'Check what a rate actually divides by' },
      { id: 'b37-p3', cueId: 'b37-p3', runs: [{ text: 'That is a leading indicator, ', tone: 'b' }, { text: 'not confirmed annual renewal yet.', tone: 'a' }], intent: 'Separate early signals from final results' },
      { id: 'b37-p4', cueId: 'b37-p4', runs: [{ text: 'Sample size is only eight hubs, ', tone: 'warn' }, { text: 'so treat this as directional.', tone: 'a' }], intent: 'Flag tiny samples cleanly' },
    ],
    contrasts: [
      { insteadOf: 'Conversion went up 5% (moving from 10% to 15%).', say: 'Conversion rose 5 percentage points (from 10% to 15%, up 50% relative).' },
      { insteadOf: 'Revenue increased to $20k (when it grew from $100k to $120k).', say: 'Revenue rose by $20k, from $100k to $120k.' },
    ],
    recapPoints: [
      [{ text: '10% -> 15% is ' }, { text: '+5 pp (+500 bps) / +50% relative', tone: 'a' }, { text: ', never "+5%."' }],
      [{ text: 'Use ' }, { text: 'by', tone: 'a' }, { text: ' for change and ' }, { text: 'to', tone: 'b' }, { text: ' for the new destination level.' }],
      [{ text: 'Always name ' }, { text: 'unit, denominator, baseline period, and sample size', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b37-q1',
        kind: 'choice',
        context: 'Customer retention moved from 20% to 24% compared with last quarter.',
        question: 'Which report sentence is mathematically exact?',
        options: [
          { id: 'a', text: 'Retention rose by 4% relative.', correct: false, feedback: '4 / 20 = 20% relative, not 4% relative.' },
          { id: 'b', text: 'Retention rose by 4 percentage points (from 20% to 24%), a 20% relative increase versus last quarter.', correct: true, feedback: '100% mathematically airtight.' },
          { id: 'c', text: 'Retention rose to 4 percentage points.', correct: false, feedback: 'Confuses "by" (change) with "to" (level).' },
        ],
      },
      {
        id: 'b37-q2',
        kind: 'choice',
        context: 'A slide claims "On-time delivery jumped 30%!" with no baseline, period, or order count.',
        question: 'Which question should you ask first?',
        options: [
          { id: 'a', text: 'Compared with what baseline period, and across how many shipments?', correct: true, feedback: 'Uncovers whether it was 10 shipments or 10,000, and against what base.' },
          { id: 'b', text: 'Looks great, send it straight to the press!', correct: false, feedback: 'Unanchored percentages often collapse under scrutiny.' },
          { id: 'c', text: 'Can we make the font bigger?', correct: false, feedback: 'Misses the core data check.' },
        ],
      },
      {
        id: 'b37-q3',
        kind: 'rewrite',
        context: 'Report accurately: Operating margin moved from 13.1% to 14.4% year over year. State the gain in percentage points (and basis points).',
        question: 'Write one crisp executive metric line:',
        sampleAnswer: 'Operating margin rose by 1.3 percentage points (130 basis points), from 13.1% to 14.4% year over year.',
        checkKeywords: ['1.3', '130', '14.4'],
        hint: '14.4 - 13.1 = 1.3 percentage points = 130 basis points.',
      },
    ],
  },

  '38': {
    id: '38',
    partId: 6,
    title: 'P&L, Cash, Budgets & Honest Forecasting',
    illustration: {
      src: 'assets/business/l38.jpg',
      alt: 'Finance partner and operations manager reviewing neat budget folders together over coffee',
      tone: 'b',
    },
    ideaHeading: 'Separate revenue, profit, cash, and conditional forecasts',
    ideaExplain: 'Rising sales do not automatically mean rising profit or cash in the bank. Explain budget variance cleanly and keep forecast assumptions explicit.',
    heroes: [
      {
        cueId: 'b38-h1',
        parts: [
          { text: 'Sales rose 18%', tone: 'b', arrow: 'top line', pos: 'top' },
          { text: ', while ' },
          { text: 'operating profit dipped', tone: 'a', arrow: 'higher freight cost', pos: 'bottom', align: 'center' },
          { text: ' due to one-off air shipping.' },
        ],
      },
      {
        cueId: 'b38-h2',
        parts: [
          { text: 'We project 6-8% growth,', tone: 'a', arrow: 'range, not certainty', pos: 'bottom', align: 'right' },
          { text: ' ' },
          { text: 'assuming stable yen rates', tone: 'b', arrow: 'explicit assumption', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Remember three finance boundaries: ' },
      { text: 'bookings != GAAP revenue != cash received', underline: true },
      { text: '; ' },
      { text: 'Adjusted EBITDA != free cash flow', underline: true },
      { text: '; and ' },
      { text: 'correlation != causation', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a Q2 budget variance review',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Quarterly P&L Review · Ops & Finance',
      groupCueId: 'b38-dlg',
      participants: [
        { speaker: 'A', name: 'Kenji', initials: 'KJ', city: 'Tokyo', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Elena', initials: 'EL', city: 'London', accent: 'UK', tone: 'teal' },
      ],
      weakLabel: 'Confused numbers',
      strongLabel: 'Sharp finance readout',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Kenji', role: 'Ops', accent: 'US', text: 'So yeah, we went 300k yen over on freight this quarter, sorry! Though sales were up 18% so our cash profit is definitely way up too.' },
        { id: 'w2', speaker: 'B', name: 'Elena', role: 'Finance', accent: 'UK', text: 'Wait, top-line sales don\'t mean cash profit rose. Is that freight jump recurring next quarter?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Kenji', role: 'Ops', accent: 'US', text: 'Q2 sales rose 18%, while operating margin dipped because freight ran 300k yen unfavorable. That was a one-off air dispatch to Singapore, not a recurring rate jump.', cueId: 'b38-s1' },
        { id: 's2', speaker: 'B', name: 'Elena', role: 'Finance', accent: 'UK', text: 'Clean distinction. What are you projecting for Q3 margin?', cueId: 'b38-s2' },
        { id: 's3', speaker: 'A', name: 'Kenji', role: 'Ops', accent: 'US', text: 'We\'re forecasting 42 to 44 percent gross margin, assuming standard 10-day port clearance holds.', cueId: 'b38-s3' },
      ],
      weakTakeaway: 'Confuses revenue with cash profit and leaves Finance guessing whether costs are recurring.',
      strongTakeaway: 'Separates sales from margin, flags one-off vs. recurring cleanly, and gives a conditional range.',
    },
    phrases: [
      { id: 'b38-p1', cueId: 'b38-p1', runs: [{ text: 'The customer paid $12k upfront (cash); ', tone: 'b' }, { text: 'revenue recognizes evenly over 12 months.', tone: 'a' }], intent: 'Separate cash receipt from revenue recognition' },
      { id: 'b38-p2', cueId: 'b38-p2', runs: [{ text: 'FX headwinds offset ', tone: 'warn' }, { text: 'stronger unit volume in Q2.', tone: 'a' }], intent: 'Explain mixed P&L drivers cleanly' },
      { id: 'b38-p3', cueId: 'b38-p3', runs: [{ text: 'At $8 contribution per unit, ', tone: 'b' }, { text: '1,000 units covers monthly fixed costs.', tone: 'a' }], intent: 'Explain unit economics and break-even clearly' },
      { id: 'b38-p4', cueId: 'b38-p4', runs: [{ text: 'Orders rose after the campaign, ', tone: 'b' }, { text: 'though we haven\'t isolated causation yet.', tone: 'a' }], intent: 'Keep analytical honesty under scrutiny' },
    ],
    contrasts: [
      { insteadOf: 'We signed $120k today, so our Q2 profit jumped $120k!', say: 'We booked $120k in annual contracts; revenue recognizes over 12 months, net of delivery costs.' },
      { insteadOf: 'Our Q3 forecast guarantees $500k.', say: 'We forecast $460k-$510k in Q3, assuming the two enterprise renewals close by August.' },
    ],
    recapPoints: [
      [{ text: 'Keep ' }, { text: 'revenue, bookings, profit, EBITDA, and cash', tone: 'a' }, { text: ' strictly distinct.' }],
      [{ text: 'Explain variance with ' }, { text: 'favorable/unfavorable + one-off vs. recurring', tone: 'b' }, { text: '.' }],
      [{ text: 'Present forecasts as ' }, { text: 'ranges tied to explicit assumptions', tone: 'a' }, { text: ', never guarantees.' }],
    ],
    practice: [
      {
        id: 'b38-q1',
        kind: 'choice',
        context: 'A company\'s quarterly sales grew from $100k to $120k, while expenses jumped from $80k to $110k.',
        question: 'What actually happened to profit?',
        options: [
          { id: 'a', text: 'Profit rose 20% along with sales.', correct: false, feedback: 'Check the math: $100k - $80k = $20k vs. $120k - $110k = $10k!' },
          { id: 'b', text: 'Operating profit fell in half (from $20k to $10k) despite 20% top-line sales growth.', correct: true, feedback: 'Top-line growth never guarantees bottom-line profit.' },
          { id: 'c', text: 'Expenses do not affect operating profit.', correct: false, feedback: 'Profit is revenue minus costs.' },
        ],
      },
      {
        id: 'b38-q2',
        kind: 'choice',
        context: 'A vendor shows positive "Adjusted FCF" while standard GAAP Free Cash Flow is negative.',
        question: 'What is the smartest question to ask?',
        options: [
          { id: 'a', text: 'Ask for the reconciliation table to see exactly which costs were excluded.', correct: true, feedback: 'Non-GAAP adjusted figures depend entirely on what management excluded.' },
          { id: 'b', text: 'Assume Adjusted FCF equals cash available in the bank.', correct: false, feedback: 'Adjusted measures are never cash balance.' },
          { id: 'c', text: 'Assume it is a typo.', correct: false, feedback: 'It is deliberate exclusion accounting, not a typo.' },
        ],
      },
      {
        id: 'b38-q3',
        kind: 'rewrite',
        context: 'Rewrite this unproven causal claim honestly: "Our website banner directly caused May\'s 12% jump in orders." (Seasonal demand also rose in May.)',
        question: 'Write a calibrated evidence line:',
        sampleAnswer: 'May orders rose 12% alongside the new banner, though seasonal demand also increased, so we cannot isolate the banner\'s exact impact yet.',
        checkKeywords: ['12%', 'seasonal', 'isolate'],
        hint: 'Report the 12% rise, note seasonal demand, and avoid claiming proven causation.',
      },
    ],
  },

  '39': {
    id: '39',
    partId: 6,
    title: 'Delegating with Ownership & Decision Rights',
    illustration: {
      src: 'assets/business/l39.jpg',
      alt: 'Supportive team lead handing a tidy project binder to a smiling capable colleague',
      tone: 'a',
    },
    ideaHeading: 'Hand over the outcome and guardrails, not step-by-step orders',
    ideaExplain: 'Vague "handle this" causes guesswork; hovering over every comma kills ownership. Name the outcome, constraints, check-in date, and what they can decide alone.',
    heroes: [
      {
        cueId: 'b39-h1',
        parts: [
          { text: 'I\'d like you to own', tone: 'a', arrow: 'real ownership', pos: 'top' },
          { text: ' distributor onboarding. You can ' },
          { text: 'decide schedules under $2k', tone: 'b', arrow: 'clear guardrails', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b39-h2',
        parts: [
          { text: 'Flag me only if', tone: 'b', arrow: 'no micromanaging', pos: 'bottom', align: 'right' },
          { text: ' customs slips; otherwise ' },
          { text: 'let\'s check in Thursday', tone: 'a', arrow: 'calm cadence', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Good delegation specifies ' },
      { text: 'Outcome + Due Date + Budget/Risk Guardrails + Decision Rights', underline: true },
      { text: '. Then ask: ' },
      { text: '"How are you thinking of approaching it?"', underline: true },
    ],
    workspaceDemo: {
      heading: 'Hear clean delegation at the desk',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Project Handoff · Manager & Senior Analyst',
      groupCueId: 'b39-dlg',
      participants: [
        { speaker: 'A', name: 'Claire', initials: 'CL', city: 'London', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Yuki', initials: 'YK', city: 'Tokyo', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Micromanaging',
      strongLabel: 'Real ownership',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Claire', role: 'Manager', accent: 'UK', text: 'Can you handle Osaka distributor onboarding? Just CC me on every email and check with me before picking any time slots.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Claire', role: 'Manager', accent: 'UK', text: 'I\'d like you to own Osaka distributor onboarding for May 25. You can set training schedules and approve setup costs up to 100k yen on your own; flag me only if custom SLA wording comes up.', cueId: 'b39-s1' },
        { id: 's2', speaker: 'B', name: 'Yuki', role: 'Senior Analyst', accent: 'US', text: 'Got it. I\'ll map the schedule this week and bring any SLA changes straight to you. Shall we check in next Wednesday?', cueId: 'b39-s2' },
      ],
      weakTakeaway: 'Assigning work while keeping every micro-decision turns the manager right back into the bottleneck.',
      strongTakeaway: 'Names the outcome, exact budget guardrail, escalation rule, and one calm check-in.',
    },
    phrases: [
      { id: 'b39-p1', cueId: 'b39-p1', runs: [{ text: 'Here\'s the outcome we need by May 25; ', tone: 'a' }, { text: 'how you run the steps is up to you.', tone: 'b' }], intent: 'Focus on outcome instead of micromanaging method' },
      { id: 'b39-p2', cueId: 'b39-p2', runs: [{ text: 'You have full authority up to ¥100k; ', tone: 'b' }, { text: 'bring anything above that to me.', tone: 'a' }], intent: 'Define crisp decision guardrails' },
      { id: 'b39-p3', cueId: 'b39-p3', runs: [{ text: 'What support or access ', tone: 'a' }, { text: 'do you need from me to get moving?', tone: 'b' }], intent: 'Clear blockers upfront' },
      { id: 'b39-p4', cueId: 'b39-p4', runs: [{ text: 'No need to CC me on routine threads; ', tone: 'b' }, { text: 'just post a Friday summary.', tone: 'a' }], intent: 'Signal genuine trust' },
    ],
    contrasts: [
      { insteadOf: 'Just handle this, you know what to do.', say: 'Own this through May 25; approve up to ¥100k solo, and flag me only on legal changes.' },
      { insteadOf: 'Send every draft to me first so I can rewrite it.', say: 'You own the client draft; let\'s align on the three key points first, then you ship it.' },
    ],
    recapPoints: [
      [{ text: 'Delegate the ' }, { text: 'outcome and guardrails', tone: 'a' }, { text: ', not every keystroke.' }],
      [{ text: 'State ' }, { text: 'explicit decision rights', tone: 'b' }, { text: ' (what they decide alone vs. what escalates).' }],
      [{ text: 'Lock ' }, { text: 'one predictable check-in', tone: 'a' }, { text: ' instead of hovering daily.' }],
    ],
    practice: [
      {
        id: 'b39-q1',
        kind: 'choice',
        context: 'You want a capable analyst to lead next month\'s supplier comparison.',
        question: 'Which handoff builds real autonomy?',
        options: [
          { id: 'a', text: 'Handle the suppliers, okay? Thanks.', correct: false, feedback: 'Zero outcome criteria, zero decision bounds, zero timeline.' },
          { id: 'b', text: 'Own the supplier comparison and shortlist two options by May 20 using our quality/cost rubric. You can run all vendor calls solo; bring me in only for final contract sign-off.', correct: true, feedback: 'Clear finish line, clear rubric, clear autonomy, clear approval gate.' },
          { id: 'c', text: 'Join every call with me and just take notes while I decide.', correct: false, feedback: 'That is shadowing, not delegating.' },
        ],
      },
      {
        id: 'b39-q2',
        kind: 'choice',
        context: 'Someone you delegated a task to asks: "Can I approve this $400 express courier?" (Within the $500 limit you set.)',
        question: 'How should you reply to reinforce ownership?',
        options: [
          { id: 'a', text: 'It\'s inside your $500 guardrail, so it\'s completely your call! Go for it.', correct: true, feedback: 'Reinforces confidence and prevents future upward delegation.' },
          { id: 'b', text: 'Let me check every courier quote myself first.', correct: false, feedback: 'Undoes the exact autonomy you just promised.' },
          { id: 'c', text: 'Why are you asking me?', correct: false, feedback: 'Harsh tone discourages healthy early checks.' },
        ],
      },
      {
        id: 'b39-q3',
        kind: 'rewrite',
        context: 'Delegate creating the Q3 customer onboarding guide (due June 5): your teammate can pick format and interview support leads; flag you only if external design budget exceeds $1,000.',
        question: 'Write a 2-sentence delegation note:',
        sampleAnswer: 'I\'d like you to own the Q3 onboarding guide for June 5, with full freedom on format and support interviews. Flag me only if external design exceeds $1,000; let\'s check in next Tuesday.',
        checkKeywords: ['own', 'june 5', '1,000'],
        hint: 'Name ownership + June 5 deadline + the $1,000 budget guardrail.',
      },
    ],
  },

  '40': {
    id: '40',
    partId: 6,
    title: 'Coaching in 1:1s & Setting Clear Expectations',
    illustration: {
      src: 'assets/business/l40.jpg',
      alt: 'Manager and teammate having a relaxed supportive one-on-one conversation over two mugs',
      tone: 'b',
    },
    ideaHeading: 'Ask before advising, and separate coaching from promises',
    ideaExplain: 'A 1:1 belongs to the employee first. Elicit their own solutions with open questions, align clear growth milestones, and never accidentally promise an unapproved promotion.',
    heroes: [
      {
        cueId: 'b40-h1',
        parts: [
          { text: 'What have you tried so far,', tone: 'b', arrow: 'elicits ownership', pos: 'top' },
          { text: ' and ' },
          { text: 'what support would help most', tone: 'a', arrow: 'removes blockers', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b40-h2',
        parts: [
          { text: 'Leading the Q3 pilot', tone: 'a', arrow: 'concrete milestone', pos: 'bottom', align: 'right' },
          { text: ' builds the case, though ' },
          { text: 'promotion is a separate review', tone: 'b', arrow: 'honest boundary', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Never turn a 1:1 into a ' },
      { text: 'status-report interrogation', underline: true },
      { text: ' (status belongs async). Open with ' },
      { text: '"What is top of mind for you today?"', underline: true },
      { text: ' and keep career milestones transparent.' },
    ],
    workspaceDemo: {
      heading: 'Hear a coaching 1:1',
      kind: 'call-xray',
      setting: 'desk',
      callTitle: 'Monthly Growth 1:1 · Manager & Senior Engineer',
      groupCueId: 'b40-dlg',
      participants: [
        { speaker: 'A', name: 'Claire', initials: 'CL', city: 'London', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Taro', initials: 'TR', city: 'Tokyo', accent: 'US', tone: 'teal' },
      ],
      turns: [
        {
          id: 't1',
          speaker: 'A',
          name: 'Claire',
          role: 'Engineering Manager',
          accent: 'UK',
          text: 'I have two quick items on Q3 priorities, though I want to start with you. What\'s top of mind this week?',
          subtext: 'Gives the employee the opening floor instead of launching into a task checklist.',
          cueId: 'b40-t1',
        },
        { id: 't2', speaker: 'B', name: 'Taro', role: 'Senior Engineer', accent: 'US', text: 'I\'d like more direct client exposure so I can grow toward Staff Engineer next year.', cueId: 'b40-t2' },
        {
          id: 't3',
          speaker: 'A',
          name: 'Claire',
          role: 'Engineering Manager',
          accent: 'UK',
          text: 'Glad you raised that. Co-leading next month\'s Singapore technical rollout is a great stretch step. Just to be transparent, that builds evidence for the annual review rather than guaranteeing a promotion on its own. How would you like to structure the kickoff?',
          subtext: 'Offers a concrete stretch project, keeps promotion honesty crystal clear, and asks Taro to lead.',
          cueId: 'b40-t3',
        },
      ],
    },
    phrases: [
      { id: 'b40-p1', cueId: 'b40-p1', runs: [{ text: 'What is top of mind for you ', tone: 'a' }, { text: 'before we touch my list?', tone: 'b' }], intent: 'Open a 1:1 with employee ownership' },
      { id: 'b40-p2', cueId: 'b40-p2', runs: [{ text: 'If you had to choose one route today, ', tone: 'b' }, { text: 'which way would you lean?', tone: 'a' }], intent: 'Coach thinking instead of lecturing' },
      { id: 'b40-p3', cueId: 'b40-p3', runs: [{ text: 'What\'s one thing that would make ', tone: 'a' }, { text: 'my weekly updates more useful to you?', tone: 'b' }], intent: 'Ask upward for concrete coaching' },
      { id: 'b40-p4', cueId: 'b40-p4', runs: [{ text: 'Let\'s check progress in two weeks ', tone: 'a' }, { text: 'and adjust if blockers show up.', tone: 'b' }], intent: 'Close 1:1s with a clear follow-up loop' },
    ],
    contrasts: [
      { insteadOf: 'Here is exactly what you should do step 1, 2, 3...', say: 'What options are you weighing, and where could I help unblock you?' },
      { insteadOf: 'Nail this project and you\'ll definitely get promoted!', say: 'Leading this rollout builds the exact evidence needed for next cycle\'s promotion review.' },
    ],
    recapPoints: [
      [{ text: 'Start 1:1s with ' }, { text: 'their priorities first', tone: 'a' }, { text: ', not a task checklist.' }],
      [{ text: 'Ask ' }, { text: 'open coaching questions', tone: 'b' }, { text: ' before jumping in with advice.' }],
      [{ text: 'Give stretch opportunities without making ' }, { text: 'unauthorized promotion guarantees', tone: 'warn' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b40-q1',
        kind: 'choice',
        context: 'A talented direct report brings a messy cross-team handoff problem to your 1:1 and asks, "What should I do?"',
        question: 'Which coaching move helps them grow most?',
        options: [
          { id: 'a', text: 'Take over the email thread yourself and fix it for them.', correct: false, feedback: 'Solves today\'s bug while teaching them to stay dependent.' },
          { id: 'b', text: '"What two options have you considered so far, and which one looks strongest to you?"', correct: true, feedback: 'Builds independent judgment before adding your perspective.' },
          { id: 'c', text: 'Tell them not to bring problems to 1:1s.', correct: false, feedback: 'Shuts down psychological safety.' },
        ],
      },
      {
        id: 'b40-q2',
        kind: 'choice',
        context: 'As an employee, you want actionable growth feedback from your manager in your 1:1.',
        question: 'Which question gets the most useful answer?',
        options: [
          { id: 'a', text: 'Am I doing okay?', correct: false, feedback: 'Too broad; usually gets a vague "Yeah, doing great!"' },
          { id: 'b', text: 'Which one skill should I sharpen this quarter to be ready for leading client kickoffs?', correct: true, feedback: 'Specific, forward-looking, and easy for your manager to answer concretely.' },
          { id: 'c', text: 'Wait until the annual review to ask.', correct: false, feedback: 'Misses months of easy course correction.' },
        ],
      },
      {
        id: 'b40-q3',
        kind: 'rewrite',
        context: 'Open a 1:1 warmly with a teammate who seems stretched thin: invite their top priority first and offer space to discuss workload.',
        question: 'Write a 2-sentence 1:1 opener:',
        sampleAnswer: 'Thanks for making time today. Before I cover my quick items, what is top of mind for you this week, and how is your workload feeling?',
        checkKeywords: ['top of mind', 'workload'],
        hint: 'Give them the floor first ("what is top of mind...") and check in on workload.',
      },
    ],
  },

  '41': {
    id: '41',
    partId: 6,
    title: 'Giving SBI Feedback & Performance Reviews',
    illustration: {
      src: 'assets/business/l41.jpg',
      alt: 'Two colleagues looking calmly at an open notebook together in a constructive coaching session',
      tone: 'a',
    },
    ideaHeading: 'Describe Situation, Behavior, and Impact: zero personality labels',
    ideaExplain: 'Vague labels like "be more proactive" or "great team player" help nobody. Pinpoint the exact moment, observable action, and concrete business impact.',
    heroes: [
      {
        cueId: 'b41-h1',
        parts: [
          { text: 'In Tuesday\'s kickoff,', tone: 'b', arrow: 'Situation', pos: 'top' },
          { text: ' two quotes went out ' },
          { text: 'without tax checked', tone: 'a', arrow: 'observable Behavior', pos: 'bottom', align: 'center' },
          { text: ', delaying sign-off.' },
        ],
      },
      {
        cueId: 'b41-h2',
        parts: [
          { text: 'Your pre-send checklist', tone: 'a', arrow: 'specific Behavior', pos: 'bottom', align: 'right' },
          { text: ' caught the missing label and ' },
          { text: 'saved a second shipment', tone: 'b', arrow: 'clear Impact', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Use ' },
      { text: 'SBI (Situation -> Behavior -> Impact)', underline: true },
      { text: ' for both praise and correction. Describe actions ' },
      { text: 'like a video camera', underline: true },
      { text: ', never guess someone\'s attitude or laziness, and ask for their view.' },
    ],
    workspaceDemo: {
      heading: 'Hear fair SBI feedback live',
      kind: 'call-contrast',
      setting: 'desk',
      callTitle: 'Private Feedback Check-In · Manager & Lead',
      groupCueId: 'b41-dlg',
      participants: [
        { speaker: 'A', name: 'Oliver', initials: 'OL', city: 'London', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Sam', initials: 'SM', city: 'Chicago', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Vague personality label',
      strongLabel: 'Observable SBI',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Oliver', role: 'Manager', accent: 'UK', text: 'Sam, you\'re a great team player, though you really need better communication and need to be more proactive.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Oliver', role: 'Manager', accent: 'UK', text: 'In Q3, two client rollouts slipped past target without advance notice, which left installers unscheduled. Help me understand what got in the way so we fix it together.', cueId: 'b41-s1' },
        { id: 's2', speaker: 'B', name: 'Sam', role: 'Ops Lead', accent: 'US', text: 'Fair point. I waited hoping customs would clear on time. Going forward, I\'ll flag any risk 48 hours early.', cueId: 'b41-s2' },
      ],
      weakTakeaway: 'Personality clichés ("be more proactive") leave the listener guessing what actually went wrong.',
      strongTakeaway: 'Names the exact Situation, Behavior, and Impact, then invites their view calmly.',
    },
    phrases: [
      { id: 'b41-p1', cueId: 'b41-p1', runs: [{ text: 'During yesterday\'s client call, ', tone: 'b' }, { text: 'you jumped in twice while they explained specs, which stalled sign-off.', tone: 'a' }], intent: 'Deliver clean corrective SBI' },
      { id: 'b41-p2', cueId: 'b41-p2', runs: [{ text: 'Help me understand ', tone: 'a' }, { text: 'what got in the way on this batch.', tone: 'b' }], intent: 'Invite their context before solving' },
      { id: 'b41-p3', cueId: 'b41-p3', runs: [{ text: 'Moving forward, ', tone: 'a' }, { text: 'please run the approval checklist before sending.', tone: 'b' }], intent: 'Lock the clear next behavior' },
      { id: 'b41-p4', cueId: 'b41-p4', runs: [{ text: 'Your audit caught the mismatch early; ', tone: 'a' }, { text: 'that saved Finance four hours of rework.', tone: 'b' }], intent: 'Give memorable, high-impact praise' },
    ],
    contrasts: [
      { insteadOf: 'You need to communicate better.', say: 'When rollout dates shift, please flag risks in #ops at least 48 hours before cutoff.' },
      { insteadOf: 'Great job, you\'re a rockstar!', say: 'Your new packing checklist cut mislabeled boxes to zero across April.' },
    ],
    recapPoints: [
      [{ text: 'Follow ' }, { text: 'Situation -> observable Behavior -> business Impact', tone: 'a' }, { text: ' for every feedback moment.' }],
      [{ text: 'Kill vague labels ("proactive / team player / sloppy") and ' }, { text: 'never guess motives', tone: 'b' }, { text: '.' }],
      [{ text: 'End corrective feedback with ' }, { text: 'their perspective + one concrete next checkpoint', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b41-q1',
        kind: 'choice',
        context: 'During Tuesday\'s leadership demo, a teammate spent 12 minutes on backend code so executives ran out of time to approve budget.',
        question: 'Which feedback uses SBI cleanly?',
        options: [
          { id: 'a', text: 'You\'re too nerdy in presentations and bored the VPs.', correct: false, feedback: 'Personal label that hurts confidence without teaching what to change.' },
          { id: 'b', text: 'In Tuesday\'s review, spending 12 minutes on backend details left two minutes for the budget ask, so approval got deferred. Next time, let\'s lead with business impact in two minutes and keep code in the appendix.', correct: true, feedback: 'Exact situation, observable behavior, clear impact, and practical fix.' },
          { id: 'c', text: 'Nice effort, everything was fine!', correct: false, feedback: 'Hiding useful feedback stops them from growing.' },
        ],
      },
      {
        id: 'b41-q2',
        kind: 'choice',
        context: 'Which recognition comment actually reinforces repeatable good behavior?',
        options: [
          { id: 'a', text: 'You\'re a genius!', correct: false, feedback: 'Identity praise doesn\'t tell them what exact action worked.' },
          { id: 'b', text: 'Thank you for sending the redacted spec to the vendor before lunch; it kept customs clearance on track for Friday.', correct: true, feedback: 'Names the exact good habit and its concrete business payoff.' },
          { id: 'c', text: 'Good stuff!', correct: false, feedback: 'Too generic to stick.' },
        ],
      },
      {
        id: 'b41-q3',
        kind: 'rewrite',
        context: 'Turn this vague critique into SBI: "You\'re careless with handovers." Facts: On Monday and Wednesday, supplier phone numbers were missing in the handover note, so the morning team lost 90 minutes.',
        question: 'Write one clean SBI feedback note:',
        sampleAnswer: 'On Monday and Wednesday, the handover notes were missing supplier phone numbers, which delayed the morning team by 90 minutes. What got in the way, and can we add a quick pre-save check?',
        checkKeywords: ['monday', 'phone', '90'],
        hint: 'Name the Situation (Mon/Wed), Behavior (missing phone numbers), Impact (90-minute delay), and invite their view.',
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
    ideaHeading: 'Separate tone from facts, ask for examples, correct calmly',
    ideaExplain: 'Receiving criticism well is a superpower. Ask for one concrete example when feedback is vague, own real mistakes cleanly, and correct wrong facts without getting defensive.',
    heroes: [
      {
        cueId: 'b42-h1',
        parts: [
          { text: 'Thanks for flagging that.', tone: 'b', arrow: 'stays composed', pos: 'top' },
          { text: ' Could you share ' },
          { text: 'one specific example', tone: 'a', arrow: 'turns vague -> actionable', pos: 'bottom', align: 'center' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b42-h2',
        parts: [
          { text: 'I\'d like to check the log', tone: 'a', arrow: 'fact-check, not fight', pos: 'bottom', align: 'right' },
          { text: ' before we lock what happened; ' },
          { text: 'I entered both rows', tone: 'b', arrow: 'calm correction', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Receiving feedback professionally does ' },
      { text: 'not mean accepting inaccurate facts', underline: true },
      { text: '. Stay calm, separate ' },
      { text: 'process bugs from personal blame', underline: true },
      { text: ', and propose one verifiable check-in.' },
    ],
    workspaceDemo: {
      heading: 'Hear composed feedback reception',
      kind: 'call-xray',
      setting: 'desk',
      callTitle: 'Private 1:1 · Fixing a Handover Glitch',
      groupCueId: 'b42-dlg',
      participants: [
        { speaker: 'A', name: 'Supervisor', initials: 'SV', city: 'Tokyo', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Aki', initials: 'AK', city: 'Tokyo', accent: 'US', tone: 'teal' },
      ],
      turns: [
        { id: 't1', speaker: 'A', name: 'Supervisor', role: 'Ops Manager', accent: 'UK', text: 'Aki, two handover notes missed supplier phone numbers this week, so the morning shift couldn\'t reach the carrier. What happened?', cueId: 'b42-t1' },
        {
          id: 't2',
          speaker: 'B',
          name: 'Aki',
          role: 'Ops Specialist',
          accent: 'US',
          text: 'I see why that slowed the morning team down. I actually typed both numbers in, though the shared tablet drops unsaved fields when shifts switch accounts. I\'ll verify the saved record before handing the tablet over tomorrow, and could we flag that UI bug to IT for everyone?',
          subtext: 'Validates impact first, clarifies the real root cause calmly, owns a fix, and helps the whole team.',
          cueId: 'b42-t2',
        },
        { id: 't3', speaker: 'A', name: 'Supervisor', role: 'Ops Manager', accent: 'UK', text: 'That\'s super helpful context, I didn\'t know the tablet dropped fields. I\'ll ticket IT today, and let\'s check Friday that entries stay clean.', cueId: 'b42-t3' },
      ],
    },
    phrases: [
      { id: 'b42-p1', cueId: 'b42-p1', runs: [{ text: 'Thanks for being direct; ', tone: 'b' }, { text: 'could you walk me through one recent case?', tone: 'a' }], intent: 'Clarify vague criticism calmly' },
      { id: 'b42-p2', cueId: 'b42-p2', runs: [{ text: 'I see the impact on Ops. ', tone: 'b' }, { text: 'I\'ll use the new checklist tomorrow and check in Thursday.', tone: 'a' }], intent: 'Own a real mistake and lock verification' },
      { id: 'b42-p3', cueId: 'b42-p3', runs: [{ text: 'One quick factual check: ', tone: 'a' }, { text: 'I submitted that form Tuesday, though Finance had it queued.', tone: 'b' }], intent: 'Correct an inaccurate claim neutrally' },
      { id: 'b42-p4', cueId: 'b42-p4', runs: [{ text: 'Let me think on that overnight ', tone: 'b' }, { text: 'and come back tomorrow with a concrete plan.', tone: 'a' }], intent: 'Buy calm reflection space when stung' },
    ],
    contrasts: [
      { insteadOf: 'That\'s totally unfair, it wasn\'t my fault at all!', say: 'I see the impact. I did enter both numbers, and noticed the tablet drops them on shift switch.' },
      { insteadOf: 'Okay, sorry, I\'m terrible at this.', say: 'Good catch. I\'ll add the verification step on tomorrow\'s batch and review results Friday.' },
    ],
    recapPoints: [
      [{ text: 'Acknowledge ' }, { text: 'the impact first', tone: 'b' }, { text: ' so the conversation stays calm.' }],
      [{ text: 'Turn vague critiques concrete with ' }, { text: '"Could you share one example?"', tone: 'a' }],
      [{ text: 'Correct wrong facts neutrally and ' }, { text: 'propose a verifiable follow-up date', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b42-q1',
        kind: 'choice',
        context: 'In a check-in, your manager says vaguely: "You need more executive presence in cross-functional calls."',
        question: 'What is the smartest response?',
        options: [
          { id: 'a', text: 'Say "Okay, I\'ll try harder" and leave completely confused.', correct: false, feedback: 'Leaves you guessing what they actually want changed.' },
          { id: 'b', text: '"Thanks for raising that. Could you point to one moment from this week\'s calls where I could have landed a point more clearly?"', correct: true, feedback: 'Turns a fuzzy label into an exact, coachable action.' },
          { id: 'c', text: 'Argue that you already have great executive presence.', correct: false, feedback: 'Defensive reaction shuts down helpful coaching.' },
        ],
      },
      {
        id: 'b42-q2',
        kind: 'choice',
        context: 'A director blames you for missing a client reply, when in fact you replied on time and the client\'s firewall bounced the attachment.',
        question: 'How do you set the record straight cleanly?',
        options: [
          { id: 'a', text: 'Stay silent and take the blame to avoid conflict.', correct: false, feedback: 'Unfairly damages your reputation and leaves the firewall bug unfixed.' },
          { id: 'b', text: '"I see why that looked delayed. Checking the log, my reply went out Tuesday at 10:15, and their firewall bounced the PDF. I\'ve re-sent it as a link so they have it now."', correct: true, feedback: 'Fact-based, calm, zero drama, and already solved.' },
          { id: 'c', text: 'Say "You didn\'t even check before blaming me!"', correct: false, feedback: 'Combative tone creates unnecessary friction.' },
        ],
      },
      {
        id: 'b42-q3',
        kind: 'rewrite',
        context: 'Respond calmly to real feedback that your weekly updates have been too long for leadership: accept it, commit to 3-line BLUF updates, and propose checking in Friday.',
        question: 'Write a composed response:',
        sampleAnswer: 'Thanks for flagging that. I see how shorter notes save time; I\'ll switch to 3-line BLUF updates starting this week and check in Friday to make sure the format hits the mark.',
        checkKeywords: ['3-line', 'bluf', 'friday'],
        hint: 'Thank them, commit to 3-line BLUF updates, and offer a Friday check-in.',
      },
    ],
  },

  '43': {
    id: '43',
    partId: 6,
    title: 'Hiring as a Manager: Structured Interviews',
    illustration: {
      src: 'assets/business/l43.jpg',
      alt: 'Welcoming hiring manager interviewing a composed candidate across a clean conference table with a structured notebook',
      tone: 'a',
    },
    ideaHeading: 'Ask rubric-backed questions and probe "we" into "I"',
    ideaExplain: 'Great hiring managers use consistent behavioral questions, listen past polished "we delivered" claims to find individual contribution, and score objectively.',
    heroes: [
      {
        cueId: 'b43-h1',
        parts: [
          { text: 'Tell me about a time', tone: 'a', arrow: 'past behavior beats theory', pos: 'top' },
          { text: ' priorities shifted late. ' },
          { text: 'What did YOU decide?', tone: 'b', arrow: 'separates I from we', pos: 'bottom', align: 'left' },
        ],
      },
      {
        cueId: 'b43-h2',
        parts: [
          { text: 'Looking at the scorecard,', tone: 'b', arrow: 'evidence-based debrief', pos: 'bottom', align: 'right' },
          { text: ' they showed strong ' },
          { text: 'supplier triage, less P&L depth', tone: 'a', arrow: 'specific, not gut feel', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Complete your ' },
      { text: 'scorecard independently', underline: true },
      { text: ' before the hiring debrief so loud voices do not bias the room. Never ask personal questions about ' },
      { text: 'age, family, or marital plans', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a structured hiring probe',
      kind: 'call-xray',
      setting: 'room',
      callTitle: 'Hiring Manager Interview · Singapore Ops Lead Role',
      groupCueId: 'b43-dlg',
      participants: [
        { speaker: 'A', name: 'Kenji', initials: 'KJ', city: 'Hiring Manager', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Candidate', initials: 'CN', city: 'Singapore', accent: 'AU', tone: 'teal' },
      ],
      turns: [
        {
          id: 't1',
          speaker: 'A',
          name: 'Kenji',
          role: 'Hiring Manager',
          accent: 'US',
          text: 'Tell me about a time a major shipment or rollout went off track close to deadline. How did you decide what to cut or escalate?',
          subtext: 'Uniform behavioral prompt anchored directly to the job\'s real stress test.',
          cueId: 'b43-t1',
        },
        { id: 't2', speaker: 'B', name: 'Candidate', role: 'Applicant', accent: 'AU', text: 'Sure, last year our port strike hit twelve hospital orders. We quickly rerouted through Penang and saved the launch.', cueId: 'b43-t2' },
        {
          id: 't3',
          speaker: 'A',
          name: 'Kenji',
          role: 'Hiring Manager',
          accent: 'US',
          text: 'Great example. Walk me through your specific piece of that: what did you own directly, what tradeoff went wrong at first, and what did you tell the clients?',
          subtext: 'Warmly drills past team credit ("we") into exact individual decision-making and honesty.',
          cueId: 'b43-t3',
        },
      ],
    },
    phrases: [
      { id: 'b43-p1', cueId: 'b43-p1', runs: [{ text: 'Walk me through ', tone: 'a' }, { text: 'what you owned directly vs. the wider team.', tone: 'b' }], intent: 'Probe individual contribution politely' },
      { id: 'b43-p2', cueId: 'b43-p2', runs: [{ text: 'Looking back, ', tone: 'b' }, { text: 'what would you do differently next time?', tone: 'a' }], intent: 'Test self-awareness and learning speed' },
      { id: 'b43-p3', cueId: 'b43-p3', runs: [{ text: 'On rubric criterion two, ', tone: 'a' }, { text: 'she gave clear evidence of handling escalations.', tone: 'b' }], intent: 'Keep debriefs objective and fair' },
      { id: 'b43-p4', cueId: 'b43-p4', runs: [{ text: 'We\'ll finish interviews Friday ', tone: 'b' }, { text: 'and Talent Acquisition will update you Tuesday.', tone: 'a' }], intent: 'Close the interview with clean candidate care' },
    ],
    contrasts: [
      { insteadOf: 'Debrief: "I just didn\'t vibe with them culturally."', say: 'Debrief: "Strong SQL depth, though answers on cross-team conflict stayed vague under probing."' },
      { insteadOf: 'Do you think you\'re good under pressure?', say: 'Tell me about a specific deadline crisis and what exact steps you took.' },
    ],
    recapPoints: [
      [{ text: 'Use ' }, { text: 'identical rubric-backed behavioral questions', tone: 'a' }, { text: ' for every candidate.' }],
      [{ text: 'Gently probe ' }, { text: '"we" into "what did you own directly?"', tone: 'b' }],
      [{ text: 'Debrief with ' }, { text: 'observable evidence on scorecards', tone: 'a' }, { text: ', never gut-feel "vibes."' }],
    ],
    practice: [
      {
        id: 'b43-q1',
        kind: 'choice',
        context: 'You are interviewing for an Operations Analyst role and want to assess how they handle competing priorities.',
        question: 'Which interview question predicts real job performance best?',
        options: [
          { id: 'a', text: 'Are you good at multitasking?', correct: false, feedback: 'Every candidate simply says "Yes!"' },
          { id: 'b', text: 'Tell me about a week when two urgent stakeholders clashed. How did you decide what went first, and how did you tell the other person?', correct: true, feedback: 'Structured behavioral question that reveals actual judgment and communication.' },
          { id: 'c', text: 'What is your biggest weakness?', correct: false, feedback: 'Invites rehearsed clichés with low predictive power.' },
        ],
      },
      {
        id: 'b43-q2',
        kind: 'choice',
        context: 'In a hiring debrief, another interviewer says: "I just had a great vibe, hire them!" without citing any example.',
        question: 'How should the hiring manager steer the debrief?',
        options: [
          { id: 'a', text: 'Agree right away so the meeting ends fast.', correct: false, feedback: 'Unstructured "vibe hiring" leads to costly mis-hires.' },
          { id: 'b', text: '"Glad it felt positive. Which specific answer gave you strongest evidence on our rubric\'s stakeholder-alignment criterion?"', correct: true, feedback: 'Grounds the room in fair, concrete evidence calmly.' },
          { id: 'c', text: 'Dismiss their opinion completely.', correct: false, feedback: 'Unnecessarily abrasive.' },
        ],
      },
      {
        id: 'b43-q3',
        kind: 'rewrite',
        context: 'A candidate says: "We cut fulfillment errors by 30% last year." Write a warm follow-up probing their individual role and what obstacles came up.',
        question: 'Write your structured follow-up probe:',
        sampleAnswer: 'That is a strong result. What part of that 30% reduction did you own directly, and what was the toughest obstacle you ran into?',
        checkKeywords: ['own', 'directly', 'obstacle'],
        hint: 'Acknowledge the result warmly, then ask what they owned directly and what obstacle came up.',
      },
    ],
  },

  '44': {
    id: '44',
    partId: 6,
    title: 'Team Conflict, Reorgs, Escalations & Handovers',
    illustration: {
      src: 'assets/business/l44.jpg',
      alt: 'Thoughtful team leader addressing a small attentive group calmly in a sunlit office lounge',
      tone: 'b',
    },
    ideaHeading: 'Separate confirmed facts from unknowns when stakes run high',
    ideaExplain: 'During team friction, reorganizations, serious escalations, or role exits, steady leaders state confirmed facts plainly, avoid rumor or spin, and lock clean ownership.',
    heroes: [
      {
        cueId: 'b44-h1',
        parts: [
          { text: 'Effective 1 July,', tone: 'a', arrow: 'confirmed fact', pos: 'top' },
          { text: ' APAC Support reports to Priya. ' },
          { text: 'Shift hours stay unchanged.', tone: 'b', arrow: 'calms anxiety early', pos: 'bottom', align: 'center' },
        ],
      },
      {
        cueId: 'b44-h2',
        parts: [
          { text: 'I observed X on Tuesday;', tone: 'a', arrow: 'facts, zero hearsay', pos: 'bottom', align: 'right' },
          { text: ' please advise the ' },
          { text: 'appropriate confidential channel', tone: 'b', arrow: 'proper escalation', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'When announcing a reorg or exit, answer three questions immediately: ' },
      { text: 'what changes, what stays the same, and what is still undecided', underline: true },
      { text: '. For serious HR or compliance concerns, document ' },
      { text: 'only observed facts and dates', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a calm team-change briefing',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'APAC Team Briefing · Reporting Line Change',
      groupCueId: 'b44-dlg',
      participants: [
        { speaker: 'A', name: 'Oliver', initials: 'OL', city: 'Director', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Priya', initials: 'PR', city: 'APAC Lead', accent: 'CA', tone: 'teal' },
      ],
      weakLabel: 'Corporate spin',
      strongLabel: 'Honest facts first',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Oliver', role: 'Director', accent: 'UK', text: 'We\'re thrilled to announce an exciting organizational realignment to unlock cross-functional synergy! More details on roles will emerge soon.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Oliver', role: 'Director', accent: 'UK', text: 'Starting July 1st, Tokyo and Singapore support will combine under Priya. Let me say right up front: zero roles are being cut, and your pay, shifts, and current projects stay identical.', cueId: 'b44-s1' },
        { id: 's2', speaker: 'B', name: 'Priya', role: 'APAC Lead', accent: 'CA', text: 'The one thing still open is Q4 on-call rotation, which we\'ll design together in July. What questions are top of mind right now?', cueId: 'b44-s2' },
      ],
      weakTakeaway: 'Empty corporate slogans ("exciting realignment") trigger immediate hallway anxiety.',
      strongTakeaway: 'States what changes, calms job/shift fear in sentence two, and names what is still open honestly.',
    },
    phrases: [
      { id: 'b44-p1', cueId: 'b44-p1', runs: [{ text: 'I want to resolve the handoff gap: ', tone: 'a' }, { text: 'here\'s what I observed; what was your read?', tone: 'b' }], intent: 'Mediate cross-team conflict neutrally' },
      { id: 'b44-p2', cueId: 'b44-p2', runs: [{ text: 'I\'m raising a serious concern: ', tone: 'warn' }, { text: 'I observed X on 12 May; please advise the confidential route.', tone: 'a' }], intent: 'Escalate compliance/safety facts without hearsay' },
      { id: 'b44-p3', cueId: 'b44-p3', runs: [{ text: 'My last day is 30 June. ', tone: 'a' }, { text: 'All active owners, links, and milestones are in this transition doc.', tone: 'b' }], intent: 'Exit or transfer roles professionally' },
      { id: 'b44-p4', cueId: 'b44-p4', runs: [{ text: 'We don\'t have the Q4 rota finalized yet; ', tone: 'b' }, { text: 'we\'ll share options by July 10.', tone: 'a' }], intent: 'Communicate change unknowns honestly' },
    ],
    contrasts: [
      { insteadOf: 'Thrilled to announce a dynamic synergy realignment!', say: 'Effective 1 July, APAC Support reports to Priya. No roles or shifts are changing.' },
      { insteadOf: 'I heard from someone that Dave is probably breaking compliance.', say: 'On 12 May I observed an unredacted customer CSV exported outside our portal; advising Compliance privately.' },
    ],
    recapPoints: [
      [{ text: 'In reorgs, split clearly into ' }, { text: 'What changes / What stays the same / Still open', tone: 'a' }, { text: '.' }],
      [{ text: 'Mediate conflict with ' }, { text: 'observed facts + "What was your understanding?"', tone: 'b' }],
      [{ text: 'Escalate serious concerns via ' }, { text: 'confidential channels with dated facts only', tone: 'a' }, { text: ', zero gossip.' }],
    ],
    practice: [
      {
        id: 'b44-q1',
        kind: 'choice',
        context: 'You are announcing that two regional teams are merging under one director, with zero layoffs and unchanged pay.',
        question: 'What should appear in the first two paragraphs?',
        options: [
          { id: 'a', text: 'Three paragraphs of inspirational slogans before mentioning reporting lines.', correct: false, feedback: 'People skim frantically for job security; slogans increase anxiety.' },
          { id: 'b', text: 'Exact effective date, new reporting line, explicit confirmation that zero roles or pay are changing, and when Q&A happens.', correct: true, feedback: 'Calm, respectful leadership that builds real trust.' },
          { id: 'c', text: 'Promise that nothing will ever change again in the future.', correct: false, feedback: 'Never make blanket guarantees you cannot control.' },
        ],
      },
      {
        id: 'b44-q2',
        kind: 'choice',
        context: 'You are transferring to another department in two weeks and leaving behind four active client projects.',
        question: 'What defines a high-bar transition handover?',
        options: [
          { id: 'a', text: 'Send a quick goodbye emoji on your final afternoon.', correct: false, feedback: 'Leaves teammates scrambling and burns bridges.' },
          { id: 'b', text: 'One clean transition doc listing each project\'s current status, next milestone, folder links, and confirmed new owner, walked through live before your last day.', correct: true, feedback: 'Leaves a spotless professional reputation.' },
          { id: 'c', text: 'Forward 85 raw email threads with no summary.', correct: false, feedback: 'Dumps chaos onto the next owner.' },
        ],
      },
      {
        id: 'b44-q3',
        kind: 'rewrite',
        context: 'Write a 2-sentence confidential concern note to Compliance: on 14 May you saw unmasked customer billing details uploaded to an external test folder; stick strictly to observed facts.',
        question: 'Write a fact-only escalation:',
        sampleAnswer: 'I\'m raising a confidentiality concern for your review. On 14 May, I observed unmasked customer billing records uploaded to the external test folder [link]; please advise on containment and next steps.',
        checkKeywords: ['14 may', 'observed', 'billing'],
        hint: 'State the exact date (14 May), what you directly observed (unmasked billing records), and ask Compliance for next steps.',
      },
    ],
  },
}
