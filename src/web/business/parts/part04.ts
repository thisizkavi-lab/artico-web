// Part 4: Clear Writing, Recaps & Safe AI (Lessons 22-27)
// All 6 lessons authored with curved-arrow heroes, warm art, native Mail/Team Chat/Call UI, and drills.

import type { BusinessLessonData } from '../types'

export const PART_04_LESSONS: Record<string, BusinessLessonData> = {
  '22': {
    id: '22',
    partId: 4,
    title: 'Get to the Point First (Lead with the Answer)',
    illustration: {
      src: 'assets/business/l22.jpg',
      alt: 'Focused coworker trimming a long draft into one clear page at a sunlit wooden desk',
      tone: 'b',
    },
    ideaHeading: 'Put your recommendation in line one, then give 2 to 3 clean reasons',
    ideaExplain: 'Busy managers scan emails from the top down, not like a mystery story. Skip the long research diary and open with your recommendation, payoff, and clear ask.',
    heroes: [
      {
        cueId: 'b22-h1',
        parts: [
          { text: 'We should switch to PrintWorks by Q3', tone: 'a', arrow: 'answer in line one', pos: 'top' },
          { text: ' to ' },
          { text: 'save $36k a year', tone: 'b', arrow: 'clear payoff', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b22-h2',
        parts: [
          { text: 'Three reasons:', tone: 'a', arrow: 'easy to scan', pos: 'bottom', align: 'right' },
          { text: ' lower cost, ' },
          { text: 'faster turnaround, and weekend support', tone: 'b', arrow: 'clean distinct points', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'You do your homework ' },
      { text: 'bottom-up (notes -> comparison -> answer)', underline: true },
      { text: ', but write for busy readers ' },
      { text: 'top-down (answer -> 2 to 3 clear reasons -> details attached)', underline: true },
      { text: '. Cut most of the background story.' },
    ],
    workspaceDemo: {
      heading: 'See answer-first writing in Mail',
      kind: 'email-compare',
      weakEmail: {
        from: 'Alex <alex@northline.com>',
        to: 'Maya <maya@northline.com>',
        subject: 'Vendor research update',
        time: '9:40 a.m. CT',
        lines: [
          [{ text: 'Hi Maya, over the past three weeks I reached out to five print-and-packaging vendors, pulled last year\'s retail and corporate order logs, checked rush fees, and built a big comparison sheet. After walking through every tab carefully, it seems like switching our main packaging vendor to PrintWorks might save us money. Let me know what you think!' }],
        ],
      },
      weakNote: 'Forces Maya to read a long research diary just to find the point, while hiding both the dollar savings and the ask.',
      strongEmail: {
        from: 'Alex <alex@northline.com>',
        to: 'Maya <maya@northline.com>',
        subject: 'Approval needed by Thu 3 p.m.: Switch packaging vendor to PrintWorks ($36k/yr savings)',
        time: '9:40 a.m. CT',
        attachment: 'Vendor_Comparison_2026.pdf',
        cueId: 'b22-m1',
        lines: [
          [{ text: 'Recommendation: ', tone: 'a' }, { text: 'Switch our retail and B2B packaging to PrintWorks starting July 1 to save $36,000 a year.' }],
          [{ text: 'Why: ', tone: 'b' }, { text: '(1) 14% lower cost per box, (2) two-day faster turnaround on rush orders, and (3) dedicated weekend support.' }],
          [{ text: 'Main tradeoff: ', tone: 'warn' }, { text: 'Two-week setup overlap; we can keep our current vendor on 20% of orders through July.' }],
          [{ text: 'Decision needed: ', tone: 'a' }, { text: 'Could you sign off on moving to final vendor terms with Sam by Thursday at 3 p.m.?' }],
        ],
      },
      strongNote: 'Scannable in 15 seconds: subject names the ask and savings, line one states the answer, and three clean reasons back it up.',
    },
    phrases: [
      { id: 'b22-p1', cueId: 'b22-p1', runs: [{ text: 'Bottom line: ', tone: 'a' }, { text: 'we recommend Option B to cut turnaround from five days to two.', tone: 'b' }], intent: 'Lead with your main point right away' },
      { id: 'b22-p2', cueId: 'b22-p2', runs: [{ text: 'Decision needed by Thursday: ', tone: 'a' }, { text: 'sign off on the $1,200 trial or stay with manual checks.', tone: 'b' }], intent: 'Make the needed action unmistakable' },
      { id: 'b22-p3', cueId: 'b22-p3', runs: [{ text: 'The full cost sheet is attached ', tone: 'b' }, { text: 'if you want to look into the line-by-line numbers.', tone: 'a' }], intent: 'Keep heavy tables out of the email body' },
      { id: 'b22-p4', cueId: 'b22-p4', runs: [{ text: 'Three factors drive this recommendation: ', tone: 'a' }, { text: 'cost, speed, and reliability.', tone: 'b' }], intent: 'Group supporting points cleanly' },
    ],
    contrasts: [
      { insteadOf: 'Over the last two weeks I spoke to eight vendors and analyzed...', say: 'Recommendation: pick Vendor B for Q3 ($18k savings, 3-day faster turnaround).' },
      { insteadOf: 'Subject: Quick update on support software', say: 'Subject: Approval needed by Fri: Upgrade help-desk plan ($4k/yr)' },
    ],
    recapPoints: [
      [{ text: 'Put your ' }, { text: 'recommendation and ask in line one', tone: 'a' }, { text: ' instead of burying them at the bottom.' }],
      [{ text: 'Support it with ' }, { text: '2 to 3 clean, distinct reasons', tone: 'b' }, { text: ' that are easy to scan.' }],
      [{ text: 'Attach the full spreadsheet rather than ' }, { text: 'listing every step of your research', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b22-q1',
        kind: 'choice',
        context: 'You spent 10 days studying why customer support replies slowed down and found one fix (adding a Saturday morning shift) that cuts wait time 40%.',
        question: 'Which opening line leads with the answer cleanly?',
        options: [
          { id: 'a', text: 'Over the past ten days I reviewed 1,400 support tickets across our B2C channels...', correct: false, feedback: 'Buries your actual answer under a research diary.' },
          { id: 'b', text: 'Recommendation: add a Saturday morning support shift starting June 1 to cut customer wait time by 40%.', correct: true, feedback: 'Main recommendation and measurable payoff right in line one.' },
          { id: 'c', text: 'I wanted to share a few interesting observations about our support trends.', correct: false, feedback: 'Too vague; forces Maya to guess why she is reading.' },
        ],
      },
      {
        id: 'b22-q2',
        kind: 'choice',
        context: 'Which email subject line gets opened and approved fastest by Finance (Sam)?',
        options: [
          { id: 'a', text: 'Budget question', correct: false, feedback: 'No deadline, no amount, and no clear action.' },
          { id: 'b', text: 'Approval needed by Wed 3 p.m.: $3,200 billing software upgrade', correct: true, feedback: 'Shows action, deadline, cost, and topic before opening the message.' },
          { id: 'c', text: 'Following up on our chat', correct: false, feedback: 'Hard to search later and gives zero context.' },
        ],
      },
      {
        id: 'b22-q3',
        kind: 'rewrite',
        context: 'Flip into one answer-first sentence: "We tested three print vendors for a month and compared misprint rates. PrintWorks had half the errors at the same price, so we should switch."',
        question: 'Write line one (conclusion first):',
        sampleAnswer: 'We should switch to PrintWorks for Q3 printing to cut error rates in half at the same price.',
        checkKeywords: ['printworks', 'error', 'price'],
        hint: 'Lead with "We should switch to PrintWorks..." followed by the lower error rate and same price.',
      },
    ],
  },

  '23': {
    id: '23',
    partId: 4,
    title: 'Short Proposals & Decision Notes',
    illustration: {
      src: 'assets/business/l23.jpg',
      alt: 'Manager reading a crisp one-page proposal calmly beside morning coffee by a tall window',
      tone: 'a',
    },
    ideaHeading: 'Follow Problem -> Options -> Recommendation -> Clear Ask',
    ideaExplain: 'A strong one-page proposal does not hide the downside. Name the customer problem in plain numbers, compare two honest options, state one real tradeoff, and ask one decision owner to sign off.',
    heroes: [
      {
        cueId: 'b23-h1',
        parts: [
          { text: 'Weekend shoppers wait 40 hours for help.', tone: 'b', arrow: 'clear problem', pos: 'top' },
          { text: ' We propose a ' },
          { text: 'four-week live chat trial', tone: 'a', arrow: 'bounded recommendation', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b23-h2',
        parts: [
          { text: 'Option B cuts wait time to five minutes', tone: 'a', arrow: 'clear gain', pos: 'bottom', align: 'right' },
          { text: ' and ' },
          { text: 'costs $1,800 per month', tone: 'b', arrow: 'honest tradeoff', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Every good decision note includes ' },
      { text: 'one realistic alternative and its main tradeoff', underline: true },
      { text: '. Listing only upside makes leaders wonder what downside you left out.' },
    ],
    workspaceDemo: {
      heading: 'See a crisp 1-page proposal in Mail',
      kind: 'email-compare',
      weakEmail: {
        from: 'Hannah <hannah@northline.com>',
        to: 'Maya <maya@northline.com>; Sam <sam@northline.com>',
        subject: 'Weekend chat idea',
        time: '11:00 a.m. CT',
        lines: [
          [{ text: 'We should launch 24/7 weekend live chat across all channels right away! It is super strategic and modern, and our shoppers will love how responsive we look. Let\'s approve $28,000 for full staffing soon!' }],
        ],
      },
      weakNote: 'Relies on empty hype ("super strategic"), skips real numbers, hides tradeoffs, and asks for $28k upfront without a test.',
      strongEmail: {
        from: 'Hannah <hannah@northline.com>',
        to: 'Maya <maya@northline.com>; Sam <sam@northline.com>',
        subject: 'Decision note (due Thu): Approve 4-week weekend live chat trial ($1,800)',
        time: '11:00 a.m. CT',
        cueId: 'b23-m1',
        lines: [
          [{ text: 'Problem: ', tone: 'b' }, { text: 'B2C shoppers send 320 support messages each weekend and wait up to 40 hours until Monday, driving 18% of order cancellations.' }],
          [{ text: 'Options: ', tone: 'b' }, { text: '(A) Keep Monday email-only replies ($0, slow turnaround) or (B) Run a 4-week Saturday-Sunday live chat trial (9 a.m. to 5 p.m. CT, $1,800) instead of committing $28,000 upfront.' }],
          [{ text: 'Recommendation: ', tone: 'a' }, { text: 'Approve Option B. Expand only if weekend cancellations drop at least 25% and wait time stays under five minutes.' }],
          [{ text: 'Tradeoff & Ask: ', tone: 'warn' }, { text: 'Two reps shift hours from Tuesday to Saturday (email still covers Tuesday). Maya and Sam, could you sign off on the $1,800 trial by Thursday at 3 p.m.?' }],
        ],
      },
      strongNote: 'Around 130 words, zero fluff: proves the customer pain, limits cost to $1,800, sets a clear pass/fail rule, and names the decision owners.',
    },
    phrases: [
      { id: 'b23-p1', cueId: 'b23-p1', runs: [{ text: 'We will call the trial a win if ', tone: 'a' }, { text: 'weekend wait time drops under five minutes.', tone: 'b' }], intent: 'Set clear pass/fail criteria' },
      { id: 'b23-p2', cueId: 'b23-p2', runs: [{ text: 'Compared with Option A, ', tone: 'b' }, { text: 'Option B costs $1,800 a month but cuts cancellations 25%.', tone: 'a' }], intent: 'State a fair option comparison' },
      { id: 'b23-p3', cueId: 'b23-p3', runs: [{ text: 'Signing off on this four-week trial ', tone: 'a' }, { text: 'does not lock us into full-year staffing.', tone: 'b' }], intent: 'Limit approval risk cleanly' },
      { id: 'b23-p4', cueId: 'b23-p4', runs: [{ text: 'One open question: ', tone: 'warn' }, { text: 'whether two reps can swap their Tuesday shift cleanly.', tone: 'a' }], intent: 'Share remaining uncertainty honestly' },
    ],
    contrasts: [
      { insteadOf: 'This is a very strategic initiative with huge upside.', say: 'Cutting weekend wait time from 40 hours to 5 minutes saves roughly 60 orders a month.' },
      { insteadOf: 'Approve $28,000 for full weekend staffing now.', say: 'Approve a $1,800 four-week trial first; expand only if cancellations drop 25%.' },
    ],
    recapPoints: [
      [{ text: 'Structure short proposals as ' }, { text: 'Problem -> Options -> Recommendation -> Clear Ask', tone: 'a' }, { text: '.' }],
      [{ text: 'Include ' }, { text: 'one honest tradeoff and a measurable pass/fail rule', tone: 'b' }, { text: '.' }],
      [{ text: 'Replace vague words like "strategic" with ' }, { text: 'real customer or dollar numbers', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b23-q1',
        kind: 'choice',
        context: 'You are writing a 1-page note proposing automated invoice reminders for B2B accounts. Which line sets a clear success check?',
        options: [
          { id: 'a', text: 'Finance feels happier and more modern.', correct: false, feedback: 'Too vague to measure.' },
          { id: 'b', text: 'Late payments drop from 14% to under 6% across two billing cycles with zero billing mistakes.', correct: true, feedback: 'Clear starting point, target, timeframe, and quality check.' },
          { id: 'c', text: 'We turn on the new reminder email by Friday.', correct: false, feedback: 'Turning a tool on is a task, not proof that it solved the problem.' },
        ],
      },
      {
        id: 'b23-q2',
        kind: 'choice',
        context: 'Why should your proposal name a real drawback of the option you recommend?',
        options: [
          { id: 'a', text: 'It shouldn\'t; hide weaknesses so leadership says yes faster.', correct: false, feedback: 'Managers spot one-sided pitches immediately and slow down approval.' },
          { id: 'b', text: 'Naming the tradeoff plus your safeguard shows you thought it through and speeds up sign-off.', correct: true, feedback: 'Honest tradeoffs build instant trust.' },
          { id: 'c', text: 'Just to make the proposal fill a full page.', correct: false, feedback: 'Shorter, sharper notes always win.' },
        ],
      },
      {
        id: 'b23-q3',
        kind: 'rewrite',
        context: 'Frame the tradeoff and recommendation cleanly: Option A hires an outside design shop ($4,500, 1 week); Option B builds in-house ($1,200, 4 weeks). Recommend Option A for next month\'s holiday promo.',
        question: 'Write two crisp comparison + recommendation lines:',
        sampleAnswer: 'Option A uses an outside shop in one week for $4,500; Option B costs $1,200 in-house but takes four weeks. I recommend Option A so we hit next month\'s holiday promo on time.',
        checkKeywords: ['4,500', '1,200', 'recommend'],
        hint: 'Contrast both options ($4,500 / 1 week vs. $1,200 / 4 weeks), then state your recommendation.',
      },
    ],
  },

  '24': {
    id: '24',
    partId: 4,
    title: 'Same Facts Across Team, Manager & Customer',
    illustration: {
      src: 'assets/business/l24.jpg',
      alt: 'Smartphone, laptop, and neat folded note lined up on a sunlit wooden desk',
      tone: 'b',
    },
    ideaHeading: 'Adapt detail and warmth while locking every core fact',
    ideaExplain: 'Quick internal chat can be short and direct, while customer emails need warmth and plain language. What must NEVER drift across channels are the numbers, uncertainty, and next update time.',
    heroes: [
      {
        cueId: 'b24-h1',
        parts: [
          { text: '80 of 100 orders cleared;', tone: 'a', arrow: 'locked fact', pos: 'top' },
          { text: ' 20 delayed, ' },
          { text: 'next update at 3 p.m. CT', tone: 'b', arrow: 'same across all 3', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b24-h2',
        parts: [
          { text: 'Keep internal noise private', tone: 'a', arrow: 'no blame or tool IDs', pos: 'bottom', align: 'right' },
          { text: ', never ' },
          { text: 'hide real uncertainty', tone: 'b', arrow: 'keeps trust intact', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Good writing matches ' },
      { text: 'each reader\'s level of detail', underline: true },
      { text: '. Whether you message your team, update Maya, or email Chris, ' },
      { text: 'the order count, estimate, and 3 p.m. update time stay 100% identical', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Watch one billing delay across 3 audiences',
      kind: 'channel-morph',
      variants: [
        {
          id: 'peer',
          label: 'Team Chat',
          appKind: 'slack',
          channel: '#billing-ops',
          slackMessages: [
            {
              sender: 'Alex',
              initials: 'AL',
              avatarTone: 'blue',
              time: '10:05 a.m.',
              text: '80/100 customer orders cleared billing. Payment sync paused on the last 20 orders; Tech is still looking into recovery timing. Current estimate: Tue noon CT. Next check-in here by 3 p.m. CT today.',
              runs: [
                { text: '80/100 customer orders cleared billing. ', tone: 'a' },
                { text: 'Payment sync paused on the last 20 orders; Tech is still looking into recovery timing. ' },
                { text: 'Current estimate: Tue noon CT. ', tone: 'b' },
                { text: 'Next check-in here by 3 p.m. CT today.', tone: 'a' },
              ],
              cueId: 'b24-v-peer',
            },
          ],
          takeaway: 'Short, direct lines work great in internal chat while keeping estimate vs. update time clear.',
        },
        {
          id: 'manager',
          label: 'Manager Status',
          appKind: 'slack',
          channel: '@maya',
          slackMessages: [
            {
              sender: 'Alex',
              initials: 'AL',
              avatarTone: 'blue',
              time: '10:08 a.m.',
              text: 'Billing batch at risk: 80/100 orders cleared, 20 delayed. Issue: payment sync pause, recovery time not confirmed yet. Current estimate: Tue noon CT. Next update: today 3 p.m. CT. No help needed from you yet.',
              runs: [
                { text: 'Billing batch at risk: ', tone: 'warn' },
                { text: '80/100 orders cleared, 20 delayed. Issue: payment sync pause, recovery time not confirmed yet. ' },
                { text: 'Current estimate: Tue noon CT. ', tone: 'b' },
                { text: 'Next update: today 3 p.m. CT. No help needed from you yet.', tone: 'a' },
              ],
              cueId: 'b24-v-mgr',
            },
          ],
          takeaway: 'Adds clear risk status and tells Maya upfront that she does not need to step in yet.',
        },
        {
          id: 'client',
          label: 'Customer Email',
          appKind: 'email',
          email: {
            from: 'Alex <alex@northline.com>',
            to: 'Chris <chris@brightpathretail.com>',
            subject: 'Order batch update (80/100 ready, next update 3 p.m. CT)',
            time: '10:12 a.m. CT',
            cueId: 'b24-v-cli',
            lines: [
              [{ text: 'Hi Chris,' }],
              [{ text: 'We\'ve processed 80 of your 100 orders. A brief billing-system delay is holding up the remaining 20.' }],
              [{ text: 'Our current estimate is Tuesday at noon CT, ', tone: 'b' }, { text: 'though I can\'t confirm that time until the system finishes syncing. ' }, { text: 'I\'ll follow up with another update by 3 p.m. CT today.', tone: 'a' }],
              [{ text: 'Thanks for your patience,\nAlex' }],
            ],
          },
          takeaway: 'Warm and external-safe ("brief billing-system delay") with the exact same numbers and promises.',
        },
      ],
    },
    phrases: [
      { id: 'b24-p1', cueId: 'b24-p1', runs: [{ text: 'No help needed yet; ', tone: 'b' }, { text: 'I\'ll loop you in at 3 p.m. if the fix slips.', tone: 'a' }], intent: 'Tell your manager clearly when no action is needed' },
      { id: 'b24-p2', cueId: 'b24-p2', runs: [{ text: 'A brief billing-system delay is holding up ', tone: 'a' }, { text: 'the remaining 20 orders.', tone: 'b' }], intent: 'Explain internal hiccups calmly to customers' },
      { id: 'b24-p3', cueId: 'b24-p3', runs: [{ text: 'Thanks for your patience; ', tone: 'b' }, { text: 'I\'ll follow up with another update by 3 p.m. CT.', tone: 'a' }], intent: 'Close customer updates with calm clarity' },
      { id: 'b24-p4', cueId: 'b24-p4', runs: [{ text: '80/100 orders cleared; ', tone: 'a' }, { text: '20 still waiting on payment sync.', tone: 'b' }], intent: 'Crisp shorthand for internal team chat' },
    ],
    contrasts: [
      { insteadOf: 'Customer email: "All 100 orders will definitely clear Tuesday!" (when chat said estimate)', say: 'Customer email: "Tuesday at noon is our current estimate; I\'ll update you at 3 p.m. today."' },
      { insteadOf: 'Customer email: "Sam\'s billing script broke again."', say: 'Customer email: "A brief billing-system issue has delayed the final 20 orders."' },
    ],
    recapPoints: [
      [{ text: 'Keep ' }, { text: 'counts, estimates, and next update times identical', tone: 'a' }, { text: ' across all three audiences.' }],
      [{ text: 'Replace ' }, { text: 'internal blame or tool names', tone: 'b' }, { text: ' with calm, neutral wording for customers.' }],
      [{ text: 'Tell managers upfront whether ' }, { text: 'help or escalation is needed', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b24-q1',
        kind: 'choice',
        context: 'In team chat you told peers: "Waiting on Sam\'s billing sign-off; launch target is Friday, no guarantee." Now you email Chris (client).',
        question: 'Which customer line keeps the facts completely consistent?',
        options: [
          { id: 'a', text: 'We are thrilled to confirm your rollout definitely launches Friday!', correct: false, feedback: 'Quietly turns an unconfirmed target into a risky guarantee.' },
          { id: 'b', text: 'Friday remains our target launch date while we wrap up final internal checks. I\'ll confirm status by Thursday at noon CT.', correct: true, feedback: 'Warm, keeps internal names private, and stays 100% honest about timing.' },
          { id: 'c', text: 'Finance is taking forever so Friday probably won\'t happen.', correct: false, feedback: 'Never share internal frustration with a customer.' },
        ],
      },
      {
        id: 'b24-q2',
        kind: 'choice',
        context: 'You are updating Maya on a minor billing delay that your team already has covered.',
        question: 'What one detail do managers love seeing right away?',
        options: [
          { id: 'a', text: 'A 400-word minute-by-minute log of every message you sent.', correct: false, feedback: 'Buries leadership in noise.' },
          { id: 'b', text: '"No action needed from you; I\'ll loop you in at 4 p.m. if the backup fix misses."', correct: true, feedback: 'Shows ownership and immediately tells Maya she does not need to jump in.' },
          { id: 'c', text: 'Say nothing until customers start complaining.', correct: false, feedback: 'Surprise customer escalations break manager trust.' },
        ],
      },
      {
        id: 'b24-q3',
        kind: 'rewrite',
        context: 'Turn this internal chat note into a calm customer email line: "Daniel\'s order form got bounced by Billing; estimate now Wed instead of Mon; updating 4 p.m."',
        question: 'Write the customer-safe version:',
        sampleAnswer: 'A quick billing check has shifted our current estimate to Wednesday. I will follow up with another update by 4 p.m. today.',
        checkKeywords: ['billing', 'wednesday', '4 p.m.'],
        hint: 'Remove Daniel\'s name, mention the billing check, keep Wednesday as an estimate, and promise a 4 p.m. update.',
      },
    ],
  },

  '25': {
    id: '25',
    partId: 4,
    title: '3-Line Summaries & Helpful Doc Comments',
    illustration: {
      src: 'assets/business/l25.jpg',
      alt: 'Coworker in a bright lounge reviewing a printed report with a yellow pencil and tabs',
      tone: 'a',
    },
    ideaHeading: 'Summarize into Status / Impact / Next Step, and label Must-fix comments',
    ideaExplain: 'Great summaries cut length without erasing important caveats. Helpful document reviews separate must-fix errors from optional phrasing tips so teammates can finish fast.',
    heroes: [
      {
        cueId: 'b25-h1',
        parts: [
          { text: 'Status:', tone: 'a', arrow: 'key finding', pos: 'top' },
          { text: ' 82% of shoppers want faster checkout. ' },
          { text: 'Next step:', tone: 'b', arrow: 'clear ask', pos: 'bottom', align: 'center' },
          { text: ' sign off on the redesign Friday.' },
        ],
      },
      {
        cueId: 'b25-h2',
        parts: [
          { text: 'Optional:', tone: 'b', arrow: 'nice-to-have polish', pos: 'bottom', align: 'right' },
          { text: ' vs. ' },
          { text: 'Must-fix:', tone: 'a', arrow: 'blocks sending', pos: 'bottom', align: 'left' },
          { text: ' stops endless doc back-and-forth.' },
        ],
      },
    ],
    note: [
      { text: 'Never drop ' },
      { text: 'key qualifiers like "one-time promo" or "small sample"', underline: true },
      { text: ' when shortening a report. When commenting on a draft, label items ' },
      { text: 'Must-fix:', underline: true },
      { text: ' or ' },
      { text: 'Optional:', underline: true },
      { text: ' and comment on the draft, not the writer.' },
    ],
    workspaceDemo: {
      heading: 'Leave clear doc review notes in Team Chat',
      kind: 'slack-compare',
      weakChannel: '#customer-launch-doc',
      weakMessages: [
        { sender: 'Sam', initials: 'SM', avatarTone: 'rose', time: '3:20 p.m.', text: 'Left 19 comments on your customer survey brief. Not sure about the wording in section 2, and the renewal number looks weird, and maybe swap the chart color too. Needs work.', highlight: 'issue' },
      ],
      weakNote: 'Mixes one major math error with 18 tiny style preferences, leaving the author unsure what actually blocks sharing.',
      strongChannel: '#customer-launch-doc',
      strongMessages: [
        {
          sender: 'Sam',
          initials: 'SM',
          avatarTone: 'rose',
          time: '3:20 p.m.',
          text: 'Walked through the customer survey brief [link]. Overall flow is super clear. 1 Must-fix: table 2 lists renewal rate at 92% instead of 82%. 2 Optional ideas: shorten the intro and simplify chart labels. Good to share with Maya once table 2 is fixed.',
          runs: [
            { text: 'Walked through the customer survey brief [link]. Overall flow is super clear. ' },
            { text: '1 Must-fix: ', tone: 'warn' },
            { text: 'table 2 lists renewal rate at 92% instead of 82%. ' },
            { text: '2 Optional ideas: ', tone: 'b' },
            { text: 'shorten the intro and simplify chart labels. ' },
            { text: 'Good to share with Maya once table 2 is fixed.', tone: 'a' },
          ],
          reactions: ['🙏 1', '✅ 1'],
          highlight: 'good',
          cueId: 'b25-m1',
        },
      ],
      strongNote: 'Author fixes the one real error in two minutes and sends the brief out on time.',
    },
    phrases: [
      { id: 'b25-p1', cueId: 'b25-p1', runs: [{ text: 'Must-fix before sending: ', tone: 'warn' }, { text: 'table 2 lists renewal rate at 92% instead of 82%.', tone: 'a' }], intent: 'Tag a required correction clearly' },
      { id: 'b25-p2', cueId: 'b25-p2', runs: [{ text: 'Optional suggestion: ', tone: 'b' }, { text: 'splitting paragraph three makes it easier to scan.', tone: 'a' }], intent: 'Offer light polish without blocking' },
      { id: 'b25-p3', cueId: 'b25-p3', runs: [{ text: 'Good to send ', tone: 'a' }, { text: 'once those two must-fix items are cleared up.', tone: 'b' }], intent: 'Avoid unnecessary extra review rounds' },
      { id: 'b25-p4', cueId: 'b25-p4', runs: [{ text: 'Could you look over pages 1 and 2 ', tone: 'a' }, { text: 'specifically for customer-facing accuracy?', tone: 'b' }], intent: 'Tell reviewers exactly what to check' },
    ],
    contrasts: [
      { insteadOf: 'Left a bunch of comments, needs work.', say: '1 must-fix (renewal rate in table 2) and 2 optional wording suggestions.' },
      { insteadOf: 'Summary: Sales grew everywhere! (hiding a one-time promo)', say: 'Summary: Sales rose 14%, mostly from our holiday promo; regular weekly demand is flat.' },
    ],
    recapPoints: [
      [{ text: 'Boil long reports down to ' }, { text: 'Status / Impact / Next Step', tone: 'a' }, { text: ' without cutting real caveats.' }],
      [{ text: 'Label doc comments ' }, { text: 'Must-fix vs. Optional', tone: 'b' }, { text: ' so work ships quickly.' }],
      [{ text: 'Ask reviewers for ' }, { text: 'one clear lens', tone: 'a' }, { text: ' (accuracy, tone, or policy) and exact pages.' }],
    ],
    practice: [
      {
        id: 'b25-q1',
        kind: 'choice',
        context: 'A 10-page Q2 customer report shows sign-ups up 15%, driven by a one-time partner giveaway that will not repeat in Q3.',
        question: 'Which 1-line summary stays accurate?',
        options: [
          { id: 'a', text: 'Q2 sign-ups jumped 15%, showing explosive recurring growth.', correct: false, feedback: 'Drops the one-time giveaway caveat and misleads leadership.' },
          { id: 'b', text: 'Q2 sign-ups rose 15%, mostly from a one-time partner giveaway; regular Q3 demand stays steady.', correct: true, feedback: 'Short, sharp, and preserves the key nuance managers need.' },
          { id: 'c', text: 'Please read all 10 pages attached for Q2 details.', correct: false, feedback: 'Skips the summary completely.' },
        ],
      },
      {
        id: 'b25-q2',
        kind: 'choice',
        context: 'You review Hannah\'s customer email draft and notice one wrong launch date plus two wording tweaks you prefer.',
        question: 'Which review note helps her wrap up fastest?',
        options: [
          { id: 'a', text: 'Must-fix: change May 12 to May 15 in line 2. Optional: tighter subject line suggested in my comment. Good to send once the date is updated.', correct: true, feedback: 'Clear priority and trusts Hannah to send as soon as the date is fixed.' },
          { id: 'b', text: 'Looks sloppy, check my edits and send it back to me for two more rounds.', correct: false, feedback: 'Feels harsh and slows down a simple fix.' },
          { id: 'c', text: 'Looks great! (ignoring the wrong date)', correct: false, feedback: 'Lets an inaccurate date reach customers.' },
        ],
      },
      {
        id: 'b25-q3',
        kind: 'rewrite',
        context: 'Ask Hannah to review a 6-page customer guide: you ONLY need her to check customer-facing wording on pages 1 and 2 by Friday at noon.',
        question: 'Write one crisp review request:',
        sampleAnswer: 'Could you review pages 1 and 2 [link] specifically for customer-facing wording by Friday at noon? No need to check the appendix.',
        checkKeywords: ['1', '2', 'friday'],
        hint: 'Name pages 1 and 2, the wording check, and the Friday noon deadline.',
      },
    ],
  },

  '26': {
    id: '26',
    partId: 4,
    title: 'Using AI Without Sounding Robotic',
    illustration: {
      src: 'assets/business/l26.jpg',
      alt: 'Coworker carefully comparing printed notes side by side with a laptop at a clean desk',
      tone: 'b',
    },
    ideaHeading: 'Cut stiff AI filler and double-check AI meeting recaps',
    ideaExplain: 'Unedited AI drafts sound robotic ("I hope this email finds you well / delve into / leverage synergies"), and AI notetakers often turn a quick discussion into a false "approval." Keep your own clear human voice.',
    heroes: [
      {
        cueId: 'b26-h1',
        parts: [
          { text: 'Drafted with AI;', tone: 'b', arrow: 'clear transparency', pos: 'top' },
          { text: ' I ' },
          { text: 'checked every owner and date', tone: 'a', arrow: 'human accountability', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b26-h2',
        parts: [
          { text: 'Correction to the AI recap:', tone: 'a', arrow: 'fixes wrong summary', pos: 'bottom', align: 'right' },
          { text: ' the $40k software add-on was ' },
          { text: 'discussed, not approved', tone: 'b', arrow: 'exact truth', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'When you send an AI-assisted note, ' },
      { text: 'you own every claim inside it', underline: true },
      { text: '. Delete robotic filler ("I hope this email finds you well," "delve into," "leverage synergies") and ' },
      { text: 'double-check every approval, owner, and dollar amount', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Catch a wrong AI recap in Team Chat',
      kind: 'slack-compare',
      weakChannel: '#q3-planning',
      weakMessages: [
        { sender: 'AI Notetaker', initials: 'AI', avatarTone: 'plum', time: '11:02 a.m.', text: 'Meeting Summary: The team delved into Q3 priorities, leveraged cross-team synergies, and approved the $40,000 software add-on for June launch.', highlight: 'issue' },
        { sender: 'Daniel', initials: 'DN', avatarTone: 'blue', time: '11:04 a.m.', text: 'Looks clean, thanks bot! Forwarding straight to Finance.', highlight: 'issue' },
      ],
      weakNote: 'The AI bot wrongly marked a $40k option as approved, and forwarding it unchecked creates an expensive mix-up.',
      strongChannel: '#q3-planning',
      strongMessages: [
        {
          sender: 'Daniel',
          initials: 'DN',
          avatarTone: 'blue',
          time: '11:05 a.m.',
          text: 'Quick correction to the AI recap above: we discussed the $40k software add-on as an option, NOT an approval. Sam in Finance still needs to review the quote next Tuesday before anyone signs off. Verified action items are in our pinned doc [link].',
          runs: [
            { text: 'Quick correction to the AI recap above: ', tone: 'warn' },
            { text: 'we discussed the $40k software add-on as an option, NOT an approval. ', tone: 'a' },
            { text: 'Sam in Finance still needs to review the quote next Tuesday before anyone signs off. ', tone: 'b' },
            { text: 'Verified action items are in our pinned doc [link].' },
          ],
          reactions: ['🙏 3'],
          highlight: 'good',
          cueId: 'b26-m1',
        },
      ],
      strongNote: 'Clears up the false approval within minutes and puts verified facts and owners on the record.',
    },
    phrases: [
      { id: 'b26-p1', cueId: 'b26-p1', runs: [{ text: 'Quick correction to the AI summary: ', tone: 'warn' }, { text: 'the $40k software add-on is still open, not approved.', tone: 'a' }], intent: 'Fix a wrong AI recap quickly' },
      { id: 'b26-p2', cueId: 'b26-p2', runs: [{ text: 'I used AI for a rough first draft, ', tone: 'b' }, { text: 'and I checked every number against our Q2 sheet.', tone: 'a' }], intent: 'Be transparent while showing you verified facts' },
      { id: 'b26-p3', cueId: 'b26-p3', runs: [{ text: 'The wording is ready to run by Maya, ', tone: 'b' }, { text: 'though the totals still need Sam\'s sign-off.', tone: 'a' }], intent: 'Flag unverified sections honestly' },
      { id: 'b26-p4', cueId: 'b26-p4', runs: [{ text: 'Let\'s remove customer names ', tone: 'warn' }, { text: 'before pasting rough notes into any AI tool.', tone: 'a' }], intent: 'Keep private customer data safe' },
    ],
    contrasts: [
      { insteadOf: 'I hope this email finds you well! Let\'s delve into how we can leverage synergies on Invoice #324.', say: 'Hi Chris, could you confirm the tax line on Invoice #324 by Thursday at noon?' },
      { insteadOf: 'Forwarding the AI meeting summary right away without reading it.', say: 'Verified notes attached; note that the AI recap wrongly marked the $40k add-on as approved.' },
    ],
    recapPoints: [
      [{ text: 'Cut stiff AI phrases ("hope this email finds you well / delve into / leverage synergies") and ' }, { text: 'trim drafts down to plain human lines', tone: 'a' }, { text: '.' }],
      [{ text: 'Always double-check AI recaps for ' }, { text: 'wrong approvals, owners, and deadlines', tone: 'warn' }, { text: '.' }],
      [{ text: 'Keep ' }, { text: 'private customer and billing details out of unapproved AI tools', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b26-q1',
        kind: 'choice',
        context: 'Your call\'s AI notetaker posts: "Alex committed to launching the new customer portal by May 10." Actually, you said May 10 was a rough estimate waiting on final testing.',
        question: 'What should you do?',
        options: [
          { id: 'a', text: 'Leave it alone; nobody looks back at AI recaps anyway.', correct: false, feedback: 'People search recaps weeks later and treat them as written promises.' },
          { id: 'b', text: 'Reply right in the thread: "Quick correction to the AI note: May 10 is an estimate waiting on final testing, not a confirmed launch date."', correct: true, feedback: 'Protects your team and fixes the written record right away.' },
          { id: 'c', text: 'Quietly work all weekend to try to hit May 10.', correct: false, feedback: 'Never let an AI summary invent promises you did not make.' },
        ],
      },
      {
        id: 'b26-q2',
        kind: 'choice',
        context: 'You ask an AI assistant to draft a short customer delay email, and it gives you 3 dense paragraphs full of "I hope this email finds you well," "delve into," and "leverage synergies."',
        question: 'What is the best next step?',
        options: [
          { id: 'a', text: 'Send it as-is because the grammar looks fancy.', correct: false, feedback: 'Customers spot stiff robotic prose immediately and trust it less.' },
          { id: 'b', text: 'Trim it down to 4 plain human lines with the exact update, new estimate, and next follow-up time.', correct: true, feedback: 'Short, warm human writing always beats bloated AI text.' },
          { id: 'c', text: 'Ask the AI to make it even longer and more formal.', correct: false, feedback: 'Makes the email even harder to read.' },
        ],
      },
      {
        id: 'b26-q3',
        kind: 'rewrite',
        context: 'Correct an AI meeting summary that says "Sam approved the $15k event budget." Truth: Sam asked for a cost breakdown by Friday before deciding.',
        question: 'Write a clear correction:',
        sampleAnswer: 'Quick correction to the AI summary: Sam has not approved the $15k event budget yet. He asked for a cost breakdown by Friday before deciding.',
        checkKeywords: ['correction', 'not approved', 'friday'],
        hint: 'Open with "Quick correction to the AI summary," clarify it is not approved yet, and note Friday\'s breakdown.',
      },
    ],
  },

  '27': {
    id: '27',
    partId: 4,
    title: 'Privacy, Sharing Permissions & Call Recording',
    illustration: {
      src: 'assets/business/l27.jpg',
      alt: 'Specialist checking laptop privacy settings politely inside a quiet glass meeting room',
      tone: 'a',
    },
    ideaHeading: 'Check access before sharing, ask politely before recording',
    ideaExplain: 'Sharing a folder too widely or turning on recording without asking breaks trust fast. Confirm who needs access, clean out private customer details, and make opting out of recording easy.',
    heroes: [
      {
        cueId: 'b27-h1',
        parts: [
          { text: 'Is everyone comfortable', tone: 'a', arrow: 'genuine consent', pos: 'top' },
          { text: ' if I record this? We can ' },
          { text: 'stick to written notes instead', tone: 'b', arrow: 'easy opt-out', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b27-h2',
        parts: [
          { text: 'Here is the ' },
          { text: 'cleaned summary', tone: 'a', arrow: 'protects private info', pos: 'bottom', align: 'right' },
          { text: ' with ' },
          { text: 'no customer names included', tone: 'b', arrow: 'clear scope', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Always check ' },
      { text: 'who can view a shared link', underline: true },
      { text: ' before sending, never drop passwords in team chat, and clearly say ' },
      { text: 'who will see a call recording', underline: true },
      { text: ' before pressing record.' },
    ],
    workspaceDemo: {
      heading: 'Hear polite recording consent',
      kind: 'call-contrast',
      callTitle: 'Client Onboarding Walkthrough · Seattle & Denver',
      groupCueId: 'b27-dlg',
      participants: [
        { speaker: 'A', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Chris', initials: 'CH', city: 'Denver', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Recording without asking',
      strongLabel: 'Polite consent + easy opt-out',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'Hey Chris, I already turned on the AI recorder and transcript, hope that\'s cool!' },
        { id: 'w2', speaker: 'B', name: 'Chris', role: 'B2B Client', accent: 'US', text: 'Actually our legal team doesn\'t allow external recording bots when we go over billing details...' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'Before we start, Chris, would you be comfortable if we recorded this walkthrough just for your Denver team? If not, we\'ll happily stick to written notes.', cueId: 'b27-t1' },
        { id: 's2', speaker: 'B', name: 'Chris', role: 'B2B Client', accent: 'US', text: 'Thanks for asking, Hannah. Let\'s stick to written notes today since we\'ll walk through account billing settings.', cueId: 'b27-t2' },
        { id: 's3', speaker: 'A', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'No problem at all, recording stays off and I\'ll follow up with a cleaned written recap right after we wrap up.', cueId: 'b27-t3' },
      ],
      weakTakeaway: 'Turning on a recording bot unannounced puts clients on edge immediately.',
      strongTakeaway: 'Names the exact audience, offers a zero-pressure opt-out, and handles "no" warmly.',
    },
    phrases: [
      { id: 'b27-p1', cueId: 'b27-p1', runs: [{ text: 'Is it okay to share this externally ', tone: 'a' }, { text: 'with our partner, or keep it internal only?', tone: 'b' }], intent: 'Check external sharing rules first' },
      { id: 'b27-p2', cueId: 'b27-p2', runs: [{ text: 'Could you give me ', tone: 'a' }, { text: 'view-only access to the Q2 customer metrics folder?', tone: 'b' }], intent: 'Ask for minimum needed permissions' },
      { id: 'b27-p3', cueId: 'b27-p3', runs: [{ text: 'The recording will stay internal ', tone: 'b' }, { text: 'for teammates who couldn\'t make today\'s call.', tone: 'a' }], intent: 'Explain who will watch before recording' },
      { id: 'b27-p4', cueId: 'b27-p4', runs: [{ text: 'Let\'s use the secure portal ', tone: 'a' }, { text: 'rather than dropping logins in team chat.', tone: 'warn' }], intent: 'Decline unsafe password sharing politely' },
    ],
    contrasts: [
      { insteadOf: 'Just paste your login password in chat so I can check.', say: 'Could IT give my account temporary view-only access to that dashboard?' },
      { insteadOf: 'I turned on recording already, hope you don\'t mind.', say: 'Are you comfortable recording for internal notes, or would you prefer written notes only?' },
    ],
    recapPoints: [
      [{ text: 'Ask ' }, { text: 'before turning on recording or AI bots', tone: 'a' }, { text: ', name who sees it, and offer written notes.' }],
      [{ text: 'Share ' }, { text: 'only the file and permission level needed', tone: 'b' }, { text: ', and never send logins in chat.' }],
      [{ text: 'Remove private customer details and send ' }, { text: 'cleaned summaries', tone: 'a' }, { text: ' when sharing externally.' }],
    ],
    practice: [
      {
        id: 'b27-q1',
        kind: 'choice',
        context: 'An outside partner asks for access to the entire Finance drive just to view one campaign cost sheet.',
        question: 'What is the cleanest reply?',
        options: [
          { id: 'a', text: 'Share the whole Finance folder so they don\'t ask again.', correct: false, feedback: 'Exposes payroll and private records unnecessarily.' },
          { id: 'b', text: 'I\'ve shared a view-only copy of the campaign cost sheet only, keeping payroll and other folders restricted.', correct: true, feedback: 'Protects private files while staying helpful and polite.' },
          { id: 'c', text: 'Send them your own work login.', correct: false, feedback: 'Major security violation.' },
        ],
      },
      {
        id: 'b27-q2',
        kind: 'choice',
        context: 'Before a client call, you ask to record and Chris says: "We prefer not to record today."',
        question: 'How should you respond?',
        options: [
          { id: 'a', text: 'Are you sure? It\'s really annoying for me to take notes.', correct: false, feedback: 'Pushing back on a privacy preference damages trust.' },
          { id: 'b', text: 'Completely understood, recording stays off. I\'ll take brief written notes and follow up with a recap right after.', correct: true, feedback: 'Warm, respectful, and builds immediate client trust.' },
          { id: 'c', text: 'Record quietly on your phone anyway.', correct: false, feedback: 'Unethical and often illegal.' },
        ],
      },
      {
        id: 'b27-q3',
        kind: 'rewrite',
        context: 'Ask a client politely before starting recording for your Chicago teammates who missed the call, offering written notes instead.',
        question: 'Write your 1-2 line consent check:',
        sampleAnswer: 'Is everyone comfortable if we record this call for our Chicago teammates who couldn\'t join? If anyone prefers not to, we can take written notes instead.',
        checkKeywords: ['comfortable', 'chicago', 'notes'],
        hint: 'Ask if everyone is comfortable, name who sees it (Chicago teammates), and offer written notes.',
      },
    ],
  },
}
