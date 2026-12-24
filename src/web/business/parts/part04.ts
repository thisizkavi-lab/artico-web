// Part 4: Executive Writing & AI Hygiene (Lessons 22-27)
// All 6 lessons authored with curved-arrow heroes, warm art, native Mail/Slack UI, and drills.

import type { BusinessLessonData } from '../types'

export const PART_04_LESSONS: Record<string, BusinessLessonData> = {
  '22': {
    id: '22',
    partId: 4,
    title: 'Bottom Line Up Front (BLUF & Minto Pyramid)',
    illustration: {
      src: 'assets/business/l22.jpg',
      alt: 'Focused professional trimming a single crisp page at a sunlit wooden desk',
      tone: 'b',
    },
    ideaHeading: 'Put the conclusion in sentence one, then three pillars',
    ideaExplain: 'Busy executives read top-down, not like a mystery novel. Cut the research journey and open with your recommendation and why.',
    heroes: [
      {
        cueId: 'b22-h1',
        parts: [
          { text: 'We should switch to Carrier B by Q3', tone: 'a', arrow: 'bottom line first', pos: 'top' },
          { text: ' to ' },
          { text: 'save $42k annually', tone: 'b', arrow: 'clear payoff', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b22-h2',
        parts: [
          { text: 'Three reasons:', tone: 'a', arrow: 'MECE structure', pos: 'bottom', align: 'right' },
          { text: ' lower unit cost, ' },
          { text: 'faster customs, and cold-chain SLA', tone: 'b', arrow: 'distinct pillars', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'You do research ' },
      { text: 'bottom-up (data -> pattern -> conclusion)', underline: true },
      { text: ', but write for leaders ' },
      { text: 'top-down (conclusion -> 3 pillars -> data)', underline: true },
      { text: '. Cut 80% of the background story.' },
    ],
    workspaceDemo: {
      heading: 'See BLUF in Mail',
      kind: 'email-compare',
      weakEmail: {
        from: 'David Park <david@kestrelsystems.com>',
        to: 'VP Operations <vp@kestrelsystems.com>',
        subject: 'Freight research update',
        time: '09:40 JST',
        lines: [
          [{ text: 'Hi Oliver, over the past three weeks I talked to five logistics brokers, pulled 2025 shipping logs, checked weekend rates, and built a comparison sheet. After reviewing everything carefully, it seems like switching our Osaka-Singapore lane to Carrier B might save money. Let me know what you think!' }],
        ],
      },
      weakNote: 'Chronological diary forces the VP to hunt for the point and hides both the dollar impact and the ask.',
      strongEmail: {
        from: 'David Park <david@kestrelsystems.com>',
        to: 'VP Operations <vp@kestrelsystems.com>',
        subject: 'Decision needed by Thu: Switch Osaka-SG lane to Carrier B ($42k/yr savings)',
        time: '09:40 JST',
        attachment: 'Lane_Comparison_2026.pdf',
        cueId: 'b22-m1',
        lines: [
          [{ text: 'Recommendation: ', tone: 'a' }, { text: 'Switch our Osaka-Singapore freight lane to Carrier B starting 1 July to save $42,000 annually.' }],
          [{ text: 'Why: ', tone: 'b' }, { text: '(1) 14% lower per-pallet rate, (2) 18-hour faster customs clearance, and (3) built-in cold-chain temperature SLA.' }],
          [{ text: 'Main risk: ', tone: 'warn' }, { text: 'Two-week onboarding overlap; mitigated by keeping Carrier A on 20% volume through July.' }],
          [{ text: 'Decision needed: ', tone: 'a' }, { text: 'Can you approve moving to final contract review by Thursday 15:00 JST?' }],
        ],
      },
      strongNote: 'Scannable in 15 seconds: subject names the ask + value, sentence one states the conclusion, three clean pillars back it up.',
    },
    phrases: [
      { id: 'b22-p1', cueId: 'b22-p1', runs: [{ text: 'Bottom line: ', tone: 'a' }, { text: 'we recommend Option B to cut turnaround from five days to two.', tone: 'b' }], intent: 'Lead with the governing conclusion' },
      { id: 'b22-p2', cueId: 'b22-p2', runs: [{ text: 'Decision needed by Thursday: ', tone: 'a' }, { text: 'approve the $600 pilot or keep manual checks.', tone: 'b' }], intent: 'Make executive action unmistakable' },
      { id: 'b22-p3', cueId: 'b22-p3', runs: [{ text: 'Full cost table is attached ', tone: 'b' }, { text: 'if you want the line-by-line breakdown.', tone: 'a' }], intent: 'Keep raw data out of the main body' },
      { id: 'b22-p4', cueId: 'b22-p4', runs: [{ text: 'Three factors drive this recommendation: ', tone: 'a' }, { text: 'cost, speed, and reliability.', tone: 'b' }], intent: 'Group supporting points cleanly' },
    ],
    contrasts: [
      { insteadOf: 'Over the last two weeks I spoke to 8 vendors and analyzed...', say: 'Recommendation: select Vendor B for Q3 ($18k savings, 4-day shorter lead time).' },
      { insteadOf: 'Subject: Quick update on servers', say: 'Subject: Approval needed by Fri: Upgrade EU alert servers ($4k CapEx)' },
    ],
    recapPoints: [
      [{ text: 'State the ' }, { text: 'conclusion and ask in sentence one (BLUF)', tone: 'a' }, { text: '.' }],
      [{ text: 'Back it with ' }, { text: 'three clean, non-overlapping pillars (MECE)', tone: 'b' }, { text: '.' }],
      [{ text: 'Attach the deep spreadsheet instead of ' }, { text: 'narrating how hard you researched', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b22-q1',
        kind: 'choice',
        context: 'You spent 10 days analyzing why support response slowed down and found one fix (adding a night-shift queue) that cuts wait time 40%.',
        question: 'Which opening line follows BLUF?',
        options: [
          { id: 'a', text: 'Over the past ten days I reviewed 1,400 support tickets across three regions...', correct: false, feedback: 'Buries the answer under your research diary.' },
          { id: 'b', text: 'Recommendation: add a dedicated APAC night-shift triage queue to cut response time by 40% starting June 1.', correct: true, feedback: 'Conclusion and measurable payoff right in sentence one.' },
          { id: 'c', text: 'I wanted to share some interesting observations about our support trends.', correct: false, feedback: 'Vague and forces the leader to guess why they are reading.' },
        ],
      },
      {
        id: 'b22-q2',
        kind: 'choice',
        context: 'Which email subject line gets opened and answered fastest by a busy CFO?',
        options: [
          { id: 'a', text: 'Budget question', correct: false, feedback: 'Zero urgency, zero context, zero decision.' },
          { id: 'b', text: 'Approval needed by Wed 15:00 JST: $3,200 Osaka lab calibration upgrade', correct: true, feedback: 'Names action, deadline, dollar figure, and scope before opening.' },
          { id: 'c', text: 'Following up on our chat', correct: false, feedback: 'Unsearchable and vague.' },
        ],
      },
      {
        id: 'b22-q3',
        kind: 'rewrite',
        context: 'Invert into one BLUF sentence: "We tested three battery suppliers for a month and compared defect rates. Supplier C had half the defects at the same price, so we should switch."',
        question: 'Write sentence one (BLUF):',
        sampleAnswer: 'We should switch to Supplier C for Q3 batteries to cut defect rates in half at the same unit cost.',
        checkKeywords: ['supplier c', 'defect', 'cost'],
        hint: 'Lead with "We should switch to Supplier C..." followed by the two payoffs.',
      },
    ],
  },

  '23': {
    id: '23',
    partId: 4,
    title: 'One-Page SCQA Decision Memos',
    illustration: {
      src: 'assets/business/l23.jpg',
      alt: 'Executive reading a crisp one-page memo calmly beside morning coffee by a tall window',
      tone: 'a',
    },
    ideaHeading: 'Hook with SCQA, then compare two honest options',
    ideaExplain: 'Situation -> Complication -> Question -> Answer gives leadership instant context, followed by one real tradeoff and a bounded approval ask.',
    heroes: [
      {
        cueId: 'b23-h1',
        parts: [
          { text: 'Returns currently take four minutes.', tone: 'b', arrow: 'situation + pain', pos: 'top' },
          { text: ' We propose a ' },
          { text: 'two-week scanner pilot', tone: 'a', arrow: 'bounded answer', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b23-h2',
        parts: [
          { text: 'Option A saves two days', tone: 'a', arrow: 'clear gain', pos: 'bottom', align: 'right' },
          { text: ' but ' },
          { text: 'costs $12 more per unit', tone: 'b', arrow: 'honest drawback', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'A real decision memo always includes ' },
      { text: 'one credible alternative and its main risk', underline: true },
      { text: '. Listing only pros makes executives suspect you hid the downside.' },
    ],
    workspaceDemo: {
      heading: 'See an SCQA memo in Mail',
      kind: 'email-compare',
      weakEmail: {
        from: 'Aki <aki@kestrelsystems.com>',
        to: 'Leadership <exec@kestrelsystems.com>',
        subject: 'New scanner idea',
        time: '11:00 JST',
        lines: [
          [{ text: 'We should buy new handheld scanners for all 12 warehouses! They are super strategic and modern, and everyone will love how much faster returns get. Let\'s approve $18,000 soon!' }],
        ],
      },
      weakNote: 'Uses empty buzzword "strategic," skips proof, hides risk, and asks for $18k upfront without a pilot.',
      strongEmail: {
        from: 'Aki <aki@kestrelsystems.com>',
        to: 'Leadership <exec@kestrelsystems.com>',
        subject: 'Decision memo (due Thu): Approve $600 returns scanner pilot for Hub A',
        time: '11:00 JST',
        cueId: 'b23-m1',
        lines: [
          [{ text: 'Situation & Complication: ', tone: 'b' }, { text: 'Hub A processes 140 returns daily at four minutes per check, creating a two-hour afternoon backlog.' }],
          [{ text: 'Recommendation: ', tone: 'a' }, { text: 'Approve a $600 two-week pilot of one scanner in Hub A rather than committing $18,000 across all hubs now.' }],
          [{ text: 'Success criterion: ', tone: 'b' }, { text: 'Mean check time under 2.5 minutes with zero increase in mis-scans.' }],
          [{ text: 'Risk & Alternative: ', tone: 'warn' }, { text: '15-minute staff training (scheduled pre-opening). Alternative: keep manual checks and add overtime.' }],
        ],
      },
      strongNote: '100 words, zero fluff: proves the pain, bounds risk to $600, names exact pass/fail criteria, and gives a real alternative.',
    },
    phrases: [
      { id: 'b23-p1', cueId: 'b23-p1', runs: [{ text: 'We will consider the pilot successful if ', tone: 'a' }, { text: 'check time drops under three minutes.', tone: 'b' }], intent: 'Define objective pass/fail criteria' },
      { id: 'b23-p2', cueId: 'b23-p2', runs: [{ text: 'Compared with Option A, ', tone: 'b' }, { text: 'Option B cuts cost 20% but adds six weeks of lead time.', tone: 'a' }], intent: 'Frame a clear tradeoff' },
      { id: 'b23-p3', cueId: 'b23-p3', runs: [{ text: 'Approving this pilot ', tone: 'a' }, { text: 'does not commit us to full rollout.', tone: 'b' }], intent: 'Bound decision authority cleanly' },
      { id: 'b23-p4', cueId: 'b23-p4', runs: [{ text: 'Open question: ', tone: 'warn' }, { text: 'whether the vendor can deliver before 10 June.', tone: 'a' }], intent: 'Surface remaining uncertainty honestly' },
    ],
    contrasts: [
      { insteadOf: 'This is a very strategic initiative with huge upside.', say: 'Cutting check time from 4 min to 2.5 min saves 22 staff hours per week.' },
      { insteadOf: 'Approve $18k for all 12 hubs now.', say: 'Approve a $600 two-week trial at Hub A first; expand only if error rate stays flat.' },
    ],
    recapPoints: [
      [{ text: 'Open with ' }, { text: 'SCQA (Situation -> Complication -> Question -> Answer)', tone: 'a' }, { text: '.' }],
      [{ text: 'Include ' }, { text: 'one real alternative, one risk, and measurable success criteria', tone: 'b' }, { text: '.' }],
      [{ text: 'Replace "strategic" with ' }, { text: 'concrete operational numbers', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b23-q1',
        kind: 'choice',
        context: 'You are writing a 1-page memo proposing automated invoice checks. Which line states a strong success criterion?',
        options: [
          { id: 'a', text: 'Finance feels happier and more strategic.', correct: false, feedback: 'Impossible to measure objectively.' },
          { id: 'b', text: 'Invoice reconciliation time drops from 12 minutes to under 4 minutes across 100 consecutive bills with zero missed tax errors.', correct: true, feedback: 'Specific baseline, target, sample size, and quality guardrail.' },
          { id: 'c', text: 'We launch the new checklist by Friday.', correct: false, feedback: 'Launching a tool is an activity, not proof of business outcome.' },
        ],
      },
      {
        id: 'b23-q2',
        kind: 'choice',
        context: 'Why should your recommendation memo include a real drawback of your own preferred option?',
        options: [
          { id: 'a', text: 'It shouldn\'t; hide weaknesses so executives say yes.', correct: false, feedback: 'Executives spot one-sided pitches immediately and lose trust.' },
          { id: 'b', text: 'Naming the drawback plus mitigation proves you pressure-tested the plan and speeds up approval.', correct: true, feedback: 'Honest tradeoffs create instant senior credibility.' },
          { id: 'c', text: 'Only to make the memo longer.', correct: false, feedback: 'Shorter, sharper memos always win.' },
        ],
      },
      {
        id: 'b23-q3',
        kind: 'rewrite',
        context: 'Frame the tradeoff cleanly: Local vendor ships in 5 days ($42/unit); overseas vendor takes 4 weeks ($30/unit). Recommend local for urgent June launch.',
        question: 'Write two crisp tradeoff + recommendation lines:',
        sampleAnswer: 'The local vendor ships in five days at $42 per unit; overseas cuts cost to $30 but requires four weeks. I recommend local for June\'s launch to protect delivery timing.',
        checkKeywords: ['42', '30', 'recommend'],
        hint: 'Contrast both vendors\' cost and lead time, then state your recommendation and why.',
      },
    ],
  },

  '24': {
    id: '24',
    partId: 4,
    title: 'Same Facts Across Peer, Manager & Client',
    illustration: {
      src: 'assets/business/l24.jpg',
      alt: 'Smartphone, laptop, and neat folded envelope lined up on a sunlit wooden desk',
      tone: 'b',
    },
    ideaHeading: 'Shift channel register while locking every core fact',
    ideaExplain: 'Shorter peer chat does not make a promise weaker, and formal client prose must never accidentally upgrade an estimate into a guarantee.',
    heroes: [
      {
        cueId: 'b24-h1',
        parts: [
          { text: '80 of 100 labels printed;', tone: 'a', arrow: 'locked fact', pos: 'top' },
          { text: ' printer down, ' },
          { text: 'next update at 15:00 JST', tone: 'b', arrow: 'identical across all 3', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b24-h2',
        parts: [
          { text: 'Omit internal noise externally', tone: 'a', arrow: 'no team blame', pos: 'bottom', align: 'right' },
          { text: ', never ' },
          { text: 'omit uncertainty', tone: 'b', arrow: 'protects honesty', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Formality is ' },
      { text: 'not professionalism', underline: true },
      { text: '. A crisp two-line teammate chat and a warm, accurate client email both succeed when ' },
      { text: 'facts, uncertainty, and next update match 100%', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Watch one outage across 3 channels',
      kind: 'channel-morph',
      variants: [
        {
          id: 'peer',
          label: 'Team Chat',
          appKind: 'slack',
          channel: '#ops-apac',
          slackMessages: [
            {
              sender: 'Ken',
              initials: 'KN',
              avatarTone: 'blue',
              time: '10:05',
              text: '80/100 labels printed. Thermal printer 2 is down; service hasn\'t confirmed recovery yet. Current estimate: Tue noon JST. Next update here by 15:00 JST today.',
              runs: [
                { text: '80/100 labels printed. ', tone: 'a' },
                { text: 'Thermal printer 2 is down; service hasn\'t confirmed recovery yet. ' },
                { text: 'Current estimate: Tue noon JST. ', tone: 'b' },
                { text: 'Next update here by 15:00 JST today.', tone: 'a' },
              ],
              cueId: 'b24-v-peer',
            },
          ],
          takeaway: 'Terse fragments work cleanly in internal ops chat while keeping estimate vs. update intact.',
        },
        {
          id: 'manager',
          label: 'Manager Status',
          appKind: 'slack',
          channel: '@ops-director',
          slackMessages: [
            {
              sender: 'Ken',
              initials: 'KN',
              avatarTone: 'blue',
              time: '10:08',
              text: 'Label batch at risk: 80/100 complete, 20 pending. Issue: thermal printer down, vendor recovery unconfirmed. Current estimate: Tue 12:00 JST. Next status: today 15:00 JST. No escalation needed yet.',
              runs: [
                { text: 'Label batch at risk: ', tone: 'warn' },
                { text: '80/100 complete, 20 pending. Issue: thermal printer down, vendor recovery unconfirmed. ' },
                { text: 'Current estimate: Tue 12:00 JST. ', tone: 'b' },
                { text: 'Next status: today 15:00 JST. No escalation needed yet.', tone: 'a' },
              ],
              cueId: 'b24-v-mgr',
            },
          ],
          takeaway: 'Adds explicit status ("at risk") and confirms whether manager intervention is needed.',
        },
        {
          id: 'client',
          label: 'Client Email',
          appKind: 'email',
          email: {
            from: 'Kenji Sato <kenji@kestrelsystems.com>',
            to: 'Maya Tan <maya@northstarlogistics.sg>',
            subject: 'Status update: label batch (80/100 ready, next update 15:00 JST)',
            time: '10:12 JST',
            cueId: 'b24-v-cli',
            lines: [
              [{ text: 'Hi Maya,' }],
              [{ text: 'We\'ve completed 80 of your 100 shipping labels. An equipment issue has delayed the remaining 20.' }],
              [{ text: 'Our current estimate is Tuesday at 12:00 JST, ', tone: 'b' }, { text: 'though I cannot confirm that time until the unit is back in service. ' }, { text: 'I\'ll send another update by 15:00 JST today.', tone: 'a' }],
              [{ text: 'Thank you for your patience,\nKenji' }],
            ],
          },
          takeaway: 'Warm and external-safe ("equipment issue" instead of internal printer ID) with identical commitments.',
        },
      ],
    },
    phrases: [
      { id: 'b24-p1', cueId: 'b24-p1', runs: [{ text: 'No escalation needed yet; ', tone: 'b' }, { text: 'I\'ll flag you at 15:00 if repair slips.', tone: 'a' }], intent: 'Tell managers clearly when they do not need to step in' },
      { id: 'b24-p2', cueId: 'b24-p2', runs: [{ text: 'An equipment issue has delayed ', tone: 'a' }, { text: 'the remaining 20 units.', tone: 'b' }], intent: 'Describe internal hiccups cleanly to clients' },
      { id: 'b24-p3', cueId: 'b24-p3', runs: [{ text: 'Thank you for your patience; ', tone: 'b' }, { text: 'next update arrives at 15:00 JST.', tone: 'a' }], intent: 'Close external updates with calm warmth' },
      { id: 'b24-p4', cueId: 'b24-p4', runs: [{ text: '80/100 complete; ', tone: 'a' }, { text: '20 pending printer repair.', tone: 'b' }], intent: 'High-signal peer shorthand' },
    ],
    contrasts: [
      { insteadOf: 'Client email: "All 100 will definitely ship Tuesday!" (when peer chat said estimate)', say: 'Client email: "Tuesday noon is our current estimate; I\'ll update you at 15:00 today."' },
      { insteadOf: 'Client email: "Bob broke Printer #2 again."', say: 'Client email: "An equipment issue has delayed the final 20 units."' },
    ],
    recapPoints: [
      [{ text: 'Keep ' }, { text: 'numbers, uncertainty, and next update time identical', tone: 'a' }, { text: ' across all channels.' }],
      [{ text: 'Swap ' }, { text: 'internal equipment/team names', tone: 'b' }, { text: ' for clean neutral phrasing externally.' }],
      [{ text: 'Tell managers explicitly whether ' }, { text: 'action or escalation is needed', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b24-q1',
        kind: 'choice',
        context: 'In team chat you told peers: "Waiting on Ops sign-off; launch target is Friday, no guarantee." Now you write the client email.',
        question: 'Which client line keeps factual invariance?',
        options: [
          { id: 'a', text: 'We are delighted to confirm your rollout launches Friday!', correct: false, feedback: 'Factual drift: silently turned an unconfirmed target into a guarantee.' },
          { id: 'b', text: 'Friday remains our launch target, subject to final internal clearance. I\'ll confirm status by Thursday noon JST.', correct: true, feedback: 'Polite, omits internal team names, and keeps the exact uncertainty honest.' },
          { id: 'c', text: 'Ops is dragging their feet so Friday is unlikely.', correct: false, feedback: 'Never air internal friction to a customer.' },
        ],
      },
      {
        id: 'b24-q2',
        kind: 'choice',
        context: 'You are updating a busy VP on a minor delay that your team already has covered.',
        question: 'What one detail do VPs love seeing?',
        options: [
          { id: 'a', text: 'A 400-word minute-by-minute log of every phone call.', correct: false, feedback: 'Drowns leadership in noise.' },
          { id: 'b', text: '"No action needed from you; I\'ll escalate at 16:00 if the backup carrier fails."', correct: true, feedback: 'Immediately tells the VP they do not need to intervene yet.' },
          { id: 'c', text: 'Nothing until the crisis explodes.', correct: false, feedback: 'Surprise escalations destroy leadership trust.' },
        ],
      },
      {
        id: 'b24-q3',
        kind: 'rewrite',
        context: 'Turn this internal chat note into a calm client email sentence: "Dave\'s customs form got bounced; estimate now Wed instead of Mon; updating 4pm."',
        question: 'Write the external client version:',
        sampleAnswer: 'A customs documentation check has shifted our current estimate to Wednesday. I will send another update by 16:00 JST today.',
        checkKeywords: ['customs', 'wednesday', '16:00'],
        hint: 'Remove "Dave," keep Wednesday as an estimate, and lock the 16:00 update.',
      },
    ],
  },

  '25': {
    id: '25',
    partId: 4,
    title: '3-Line Executive Summaries & Doc Reviews',
    illustration: {
      src: 'assets/business/l25.jpg',
      alt: 'Colleague in a bright lounge reviewing a printed document with a warm yellow pencil and tabs',
      tone: 'a',
    },
    ideaHeading: 'Compress to Status / Implication / Ask, and tag Blocking comments',
    ideaExplain: 'Good summaries shorten length without deleting critical caveats. Good doc reviews separate blocking fixes from optional style suggestions.',
    heroes: [
      {
        cueId: 'b25-h1',
        parts: [
          { text: 'Status:', tone: 'a', arrow: 'verified fact', pos: 'top' },
          { text: ' pilot passed in 2 hubs. ' },
          { text: 'Ask:', tone: 'b', arrow: 'clear decision', pos: 'bottom', align: 'center' },
          { text: ' approve hub 3 by Friday.' },
        ],
      },
      {
        cueId: 'b25-h2',
        parts: [
          { text: '[Suggestion]', tone: 'b', arrow: 'optional polish', pos: 'bottom', align: 'right' },
          { text: ' vs. ' },
          { text: '[Blocking]', tone: 'a', arrow: 'must fix first', pos: 'bottom', align: 'left' },
          { text: ' stops endless doc debates.' },
        ],
      },
    ],
    note: [
      { text: 'Never strip ' },
      { text: 'qualifiers like "pilot only" or "unverified"', underline: true },
      { text: ' when shortening a report. In Google Docs or Word comments, prefix with ' },
      { text: 'Blocking:', underline: true },
      { text: ' or ' },
      { text: 'Nit / Optional:', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Review a doc cleanly in Team Chat',
      kind: 'slack-compare',
      weakChannel: '#launch-brief-review',
      weakMessages: [
        { sender: 'Sam', initials: 'SM', avatarTone: 'rose', time: '15:20', text: 'Left 19 comments on your launch brief. Not sure about the wording in section 2, and the margin number looks weird, and maybe swap the chart color too. Needs work.', highlight: 'issue' },
      ],
      weakNote: 'Mixes one fatal margin error with 18 tiny style tweaks so the author doesn\'t know what actually blocks launch.',
      strongChannel: '#launch-brief-review',
      strongMessages: [
        {
          sender: 'Sam',
          initials: 'SM',
          avatarTone: 'rose',
          time: '15:20',
          text: 'Reviewed the launch brief [link]. Overall structure is clear. 1 Blocking fix: table 2 lists gross margin at 52% instead of 42%. 2 Optional suggestions: shorten the intro and swap chart labels. Ready to send once table 2 is updated.',
          runs: [
            { text: 'Reviewed the launch brief [link]. Overall structure is clear. ' },
            { text: '1 Blocking fix: ', tone: 'warn' },
            { text: 'table 2 lists gross margin at 52% instead of 42%. ' },
            { text: '2 Optional suggestions: ', tone: 'b' },
            { text: 'shorten the intro and swap chart labels. ' },
            { text: 'Ready to send once table 2 is updated.', tone: 'a' },
          ],
          reactions: ['🙏 1', '✅ 1'],
          highlight: 'good',
          cueId: 'b25-m1',
        },
      ],
      strongNote: 'Author fixes the one blocking math error in two minutes and ships on time.',
    },
    phrases: [
      { id: 'b25-p1', cueId: 'b25-p1', runs: [{ text: 'Blocking: ', tone: 'warn' }, { text: 'the tax column excludes Singapore GST.', tone: 'a' }], intent: 'Tag a required document fix clearly' },
      { id: 'b25-p2', cueId: 'b25-p2', runs: [{ text: 'Optional suggestion: ', tone: 'b' }, { text: 'splitting paragraph 3 makes it easier to scan.', tone: 'a' }], intent: 'Give non-blocking polish warmly' },
      { id: 'b25-p3', cueId: 'b25-p3', runs: [{ text: 'Ready to publish ', tone: 'a' }, { text: 'once the two blocking items are resolved.', tone: 'b' }], intent: 'Avoid holding a doc up for another review round' },
      { id: 'b25-p4', cueId: 'b25-p4', runs: [{ text: 'Could you review pages 1-2 ', tone: 'a' }, { text: 'specifically for client-facing accuracy?', tone: 'b' }], intent: 'Direct reviewers to what matters' },
    ],
    contrasts: [
      { insteadOf: 'Left a bunch of comments, needs work.', say: '1 blocking fix (tax rate in table 2) and 3 optional phrasing tweaks.' },
      { insteadOf: 'Summary: Sales grew everywhere! (omitting that margins fell)', say: 'Summary: Sales rose 14%, while freight spikes cut net margin 2 pp.' },
    ],
    recapPoints: [
      [{ text: 'Compress long reports to ' }, { text: 'Status / Implication / Ask', tone: 'a' }, { text: ' while keeping key caveats.' }],
      [{ text: 'Tag doc feedback as ' }, { text: 'Blocking vs. Optional', tone: 'b' }, { text: ' so work ships cleanly.' }],
      [{ text: 'Tell reviewers ' }, { text: 'which lens you need', tone: 'a' }, { text: ' (accuracy, tone, or legal risk).' }],
    ],
    practice: [
      {
        id: 'b25-q1',
        kind: 'choice',
        context: 'A 10-page Q2 report shows revenue up 15%, driven by a one-time distributor bulk order that will not repeat in Q3.',
        question: 'Which 1-line executive summary stays honest?',
        options: [
          { id: 'a', text: 'Q2 revenue surged 15%, showing explosive recurring growth.', correct: false, feedback: 'Drops the crucial one-time caveat and misleads leadership.' },
          { id: 'b', text: 'Q2 revenue rose 15%, largely from a one-time bulk order; baseline Q3 demand remains flat.', correct: true, feedback: 'Short, punchy, and preserves the exact qualifier executives need.' },
          { id: 'c', text: 'Please read all 10 pages attached for Q2 details.', correct: false, feedback: 'Refuses to summarize.' },
        ],
      },
      {
        id: 'b25-q2',
        kind: 'choice',
        context: 'You review a teammate\'s email draft and notice one wrong delivery date plus two phrasing ideas you like better.',
        question: 'Which review note helps them ship fastest?',
        options: [
          { id: 'a', text: 'Blocking: change May 12 to May 15 in line 2. Optional: tighter subject line suggested in comment. Good to send once the date is fixed.', correct: true, feedback: 'Crystal clear priority and trusts the teammate to ship right after the fix.' },
          { id: 'b', text: 'Looks sloppy, check my edits and send back to me for two more rounds.', correct: false, feedback: 'Micromanages and hurts morale.' },
          { id: 'c', text: 'LGTM! (ignoring the wrong date)', correct: false, feedback: 'Lets a factual error reach the client.' },
        ],
      },
      {
        id: 'b25-q3',
        kind: 'rewrite',
        context: 'Ask Marketing to review a 6-page brochure: you ONLY need them to check customer-facing claims on pages 1 and 2 by Friday noon.',
        question: 'Write one crisp review request:',
        sampleAnswer: 'Could Marketing review pages 1 and 2 [link] specifically for customer-facing wording by Friday noon? No need to check the technical appendix.',
        checkKeywords: ['1', '2', 'friday'],
        hint: 'Bound the exact pages (1 and 2), the lens (customer wording), and Friday noon.',
      },
    ],
  },

  '26': {
    id: '26',
    partId: 4,
    title: 'Cleaning Up AI "Workslop" & Checking Recaps',
    illustration: {
      src: 'assets/business/l26.jpg',
      alt: 'Analyst carefully comparing a printed note side by side with a laptop on a clean desk',
      tone: 'b',
    },
    ideaHeading: 'Cut bloated AI prose and audit AI-claimed decisions',
    ideaExplain: 'In 2026 workplaces, unedited AI emails ("workslop") waste readers\' time, and AI meeting recaps routinely turn tentative proposals into false "approvals."',
    heroes: [
      {
        cueId: 'b26-h1',
        parts: [
          { text: 'Drafted with AI;', tone: 'b', arrow: 'clear disclosure', pos: 'top' },
          { text: ' I ' },
          { text: 'verified all owners and dates', tone: 'a', arrow: 'human accountability', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b26-h2',
        parts: [
          { text: 'Correction to AI recap:', tone: 'a', arrow: 'catches hallucination', pos: 'bottom', align: 'right' },
          { text: ' the $40k add-on was ' },
          { text: 'proposed, not approved', tone: 'b', arrow: 'exact truth', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'If you send an AI draft, ' },
      { text: 'you own every single claim inside it', underline: true },
      { text: '. Delete hollow openers ("I hope this email finds you well in this dynamic landscape") and ' },
      { text: 'verify every approval, owner, and number', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Audit an AI recap in Team Chat',
      kind: 'slack-compare',
      weakChannel: '#q3-roadmap',
      weakMessages: [
        { sender: 'AI Notetaker', initials: 'AI', avatarTone: 'plum', time: '11:02', text: 'Meeting Summary: The team enthusiastically aligned on synergies and approved the $40,000 analytics upgrade for June launch. All stakeholders expressed strong commitment.', highlight: 'issue' },
        { sender: 'Sam', initials: 'SM', avatarTone: 'blue', time: '11:04', text: 'Awesome summary, thanks bot! Forwarding to Finance.', highlight: 'issue' },
      ],
      weakNote: 'The AI bot hallucinated a $40k approval that never happened, and forwarding it unverified creates chaos.',
      strongChannel: '#q3-roadmap',
      strongMessages: [
        {
          sender: 'Sam',
          initials: 'SM',
          avatarTone: 'blue',
          time: '11:05',
          text: 'Quick correction to the AI recap above: we discussed the $40k analytics upgrade as a proposal, NOT an approval. Decision owner is Elena (Finance), targeting review next Tuesday. Verified action items are in the pinned doc [link].',
          runs: [
            { text: 'Quick correction to the AI recap above: ', tone: 'warn' },
            { text: 'we discussed the $40k analytics upgrade as a proposal, NOT an approval. ', tone: 'a' },
            { text: 'Decision owner is Elena (Finance), targeting review next Tuesday. ', tone: 'b' },
            { text: 'Verified action items are in the pinned doc [link].' },
          ],
          reactions: ['🙏 3'],
          highlight: 'good',
          cueId: 'b26-m1',
        },
      ],
      strongNote: 'Catches the phantom approval within minutes and puts verified truth on the record.',
    },
    phrases: [
      { id: 'b26-p1', cueId: 'b26-p1', runs: [{ text: 'Correction to the automated summary: ', tone: 'warn' }, { text: 'budget approval remains open.', tone: 'a' }], intent: 'Fix an AI meeting hallucination fast' },
      { id: 'b26-p2', cueId: 'b26-p2', runs: [{ text: 'AI-assisted draft; ', tone: 'b' }, { text: 'I\'ve checked every figure against Q1 actuals.', tone: 'a' }], intent: 'Disclose AI use with clear verification' },
      { id: 'b26-p3', cueId: 'b26-p3', runs: [{ text: 'The wording is drafted, ', tone: 'b' }, { text: 'though the totals still need Finance validation.', tone: 'a' }], intent: 'Flag unverified parts honestly' },
      { id: 'b26-p4', cueId: 'b26-p4', runs: [{ text: 'Please don\'t paste client data ', tone: 'warn' }, { text: 'into unapproved external AI tools.', tone: 'a' }], intent: 'Protect confidentiality in AI workflows' },
    ],
    contrasts: [
      { insteadOf: 'I hope this email finds you thriving! I am reaching out to leverage cross-functional synergies regarding the invoice.', say: 'Hi Maya, could you verify the tax line on Invoice #324 by Thursday noon?' },
      { insteadOf: 'Forwarding the auto-summary as-is (without checking).', say: 'Verified notes attached; note that the AI summary overstated Tuesday\'s proposal as approved.' },
    ],
    recapPoints: [
      [{ text: 'Delete hollow AI fluff ("hope this finds you well / leverage synergies") and ' }, { text: 'cut drafts by half', tone: 'a' }, { text: '.' }],
      [{ text: 'Always audit AI recaps for ' }, { text: 'phantom approvals, wrong owners, and invented dates', tone: 'warn' }, { text: '.' }],
      [{ text: 'Check company policy before ' }, { text: 'pasting confidential client data into any AI tool', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b26-q1',
        kind: 'choice',
        context: 'Your call\'s AI notetaker posts: "Kenji committed to shipping all 200 sensors by May 10." Actually, you said May 10 was an estimate depending on customs.',
        question: 'What should you do?',
        options: [
          { id: 'a', text: 'Leave it alone; nobody reads AI recaps anyway.', correct: false, feedback: 'People search recaps weeks later and treat them as written promises.' },
          { id: 'b', text: 'Reply right in the thread: "Correction to the AI note: May 10 is an estimate subject to customs clearance, not a confirmed ship date."', correct: true, feedback: 'Protects your team and corrects the searchable record immediately.' },
          { id: 'c', text: 'Secretly work overtime to try to meet May 10.', correct: false, feedback: 'Never let a bot invent commitments you did not make.' },
        ],
      },
      {
        id: 'b26-q2',
        kind: 'choice',
        context: 'You asked an AI assistant to draft a short client delay email, and it returned 3 dense paragraphs full of "deepest appreciation" and "seamless synergy."',
        question: 'What is the highest-bar next step?',
        options: [
          { id: 'a', text: 'Send it as-is because the grammar looks polished.', correct: false, feedback: 'Clients spot generic AI workslop instantly and trust it less.' },
          { id: 'b', text: 'Strip it down to 4 natural human lines with the exact fact, revised estimate, and next update time.', correct: true, feedback: 'Short, authentic human writing always beats bloated AI prose.' },
          { id: 'c', text: 'Ask the AI to make it even longer and more formal.', correct: false, feedback: 'Makes the workslop problem twice as bad.' },
        ],
      },
      {
        id: 'b26-q3',
        kind: 'rewrite',
        context: 'Correct an AI meeting summary that says "Finance approved the $15k travel budget." Truth: Finance asked for a breakdown by Friday before deciding.',
        question: 'Write a crisp thread correction:',
        sampleAnswer: 'Quick correction to the AI summary: Finance has not approved the $15k travel budget yet. They requested a cost breakdown by Friday before deciding.',
        checkKeywords: ['correction', 'not approved', 'friday'],
        hint: 'Open with "Correction to the AI summary," clarify it is not approved yet, and state Friday\'s breakdown.',
      },
    ],
  },

  '27': {
    id: '27',
    partId: 4,
    title: 'Confidentiality, Permissions & Recording Consent',
    illustration: {
      src: 'assets/business/l27.jpg',
      alt: 'Specialist closing a privacy screen on a laptop politely inside a quiet glass booth',
      tone: 'a',
    },
    ideaHeading: 'Check access before sharing, ask cleanly before recording',
    ideaExplain: 'Moving a file outside authorized recipients or hitting record without consent breaks trust and company rules fast. Ask in one calm line.',
    heroes: [
      {
        cueId: 'b27-h1',
        parts: [
          { text: 'Is everyone comfortable', tone: 'a', arrow: 'genuine consent', pos: 'top' },
          { text: ' if I record this? We can ' },
          { text: 'take written notes instead', tone: 'b', arrow: 'real opt-out', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b27-h2',
        parts: [
          { text: 'Here is the ' },
          { text: 'redacted version', tone: 'a', arrow: 'protects client data', pos: 'bottom', align: 'right' },
          { text: ' with ' },
          { text: 'no customer names included', tone: 'b', arrow: 'clear scope', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Check ' },
      { text: 'who has permission to view a shared link', underline: true },
      { text: ' before sending, never share passwords in team chat, and always state ' },
      { text: 'who will see a meeting recording', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear clean recording consent',
      kind: 'call-contrast',
      callTitle: 'Client Onboarding Workshop · Tokyo & Sydney',
      groupCueId: 'b27-dlg',
      participants: [
        { speaker: 'A', name: 'Priya', initials: 'PR', city: 'Singapore', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Liam', initials: 'LM', city: 'Sydney', accent: 'AU', tone: 'teal' },
      ],
      weakLabel: 'Recording without asking',
      strongLabel: 'Clean consent + easy opt-out',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Priya', role: 'Lead', accent: 'UK', text: 'Hey Liam, I already turned on the AI recorder and auto-transcript, hope that\'s cool!' },
        { id: 'w2', speaker: 'B', name: 'Liam', role: 'Client', accent: 'AU', text: 'Actually our legal team doesn\'t allow external AI bots on security calls...' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Priya', role: 'Lead', accent: 'UK', text: 'Before we start, would you be comfortable if we recorded this walkthrough just for your Sydney ops team? If not, we\'ll happily stick to written notes.', cueId: 'b27-t1' },
        { id: 's2', speaker: 'B', name: 'Liam', role: 'Client', accent: 'AU', text: 'Thanks for asking. Let\'s stick to written notes today since we\'ll touch on warehouse security codes.', cueId: 'b27-t2' },
        { id: 's3', speaker: 'A', name: 'Priya', role: 'Lead', accent: 'UK', text: 'No problem at all, recording is off and I\'ll share a redacted written recap afterward.', cueId: 'b27-t3' },
      ],
      weakTakeaway: 'Forcing a recording bot onto a client call creates immediate legal discomfort.',
      strongTakeaway: 'Names the exact audience, offers an easy no-pressure opt-out, and respects refusal smoothly.',
    },
    phrases: [
      { id: 'b27-p1', cueId: 'b27-p1', runs: [{ text: 'May I share this externally ', tone: 'a' }, { text: 'with our freight partner, or keep it internal only?', tone: 'b' }], intent: 'Check external sharing rules first' },
      { id: 'b27-p2', cueId: 'b27-p2', runs: [{ text: 'Could you grant ', tone: 'a' }, { text: 'read-only access to the Q2 folder?', tone: 'b' }], intent: 'Request least-privilege permissions' },
      { id: 'b27-p3', cueId: 'b27-p3', runs: [{ text: 'The recording will stay internal ', tone: 'b' }, { text: 'for teammates who missed this timezone.', tone: 'a' }], intent: 'State intended audience before recording' },
      { id: 'b27-p4', cueId: 'b27-p4', runs: [{ text: 'Please use the secure portal ', tone: 'a' }, { text: 'rather than sending credentials over chat.', tone: 'warn' }], intent: 'Refuse unsafe credential sharing cleanly' },
    ],
    contrasts: [
      { insteadOf: 'Just paste your login password in DM so I can check.', say: 'Could IT grant my account temporary read-only access to that dashboard?' },
      { insteadOf: 'I turned on recording already, hope you don\'t mind.', say: 'Are you comfortable with recording for internal notes, or would you prefer written notes only?' },
    ],
    recapPoints: [
      [{ text: 'Ask ' }, { text: 'before turning on recording or AI bots', tone: 'a' }, { text: ', state who sees it, and offer written notes.' }],
      [{ text: 'Request ' }, { text: 'minimum necessary permissions', tone: 'b' }, { text: ' and never pass logins in chat.' }],
      [{ text: 'Confirm external-sharing rules and send ' }, { text: 'redacted versions', tone: 'a' }, { text: ' when sensitive data appears.' }],
    ],
    practice: [
      {
        id: 'b27-q1',
        kind: 'choice',
        context: 'A new contractor asks for access to the full Finance drive just to view one shipping cost spreadsheet.',
        question: 'What is the cleanest reply?',
        options: [
          { id: 'a', text: 'Share the whole Finance folder so they don\'t bother you again.', correct: false, feedback: 'Exposes payroll and confidential records needlessly.' },
          { id: 'b', text: 'I\'ve shared a read-only copy of the shipping cost tab only, keeping payroll and other folders restricted.', correct: true, feedback: 'Applies least-privilege sharing smoothly and politely.' },
          { id: 'c', text: 'Send them your own Google password.', correct: false, feedback: 'Major security violation.' },
        ],
      },
      {
        id: 'b27-q2',
        kind: 'choice',
        context: 'Before a client call, you ask to record and the client says: "We prefer not to record."',
        question: 'How should you reply?',
        options: [
          { id: 'a', text: 'Are you sure? It\'s really annoying for me to take notes.', correct: false, feedback: 'Pressuring a client after they say no damages trust.' },
          { id: 'b', text: 'Completely understood, recording stays off. I\'ll take brief written notes and send the recap after.', correct: true, feedback: 'Respectful, smooth, and builds strong professional trust.' },
          { id: 'c', text: 'Record silently on your phone anyway.', correct: false, feedback: 'Unethical and potentially illegal.' },
        ],
      },
      {
        id: 'b27-q3',
        kind: 'rewrite',
        context: 'Ask a client cleanly before starting recording for teammates in London, offering written notes instead.',
        question: 'Write your 1-2 line consent check:',
        sampleAnswer: 'Is everyone comfortable if we record this call for our London teammates who couldn\'t join? If anyone prefers not to, we can take written notes instead.',
        checkKeywords: ['comfortable', 'london', 'notes'],
        hint: 'Ask if everyone is comfortable, name who sees it (London teammates), and offer written notes.',
      },
    ],
  },
}
