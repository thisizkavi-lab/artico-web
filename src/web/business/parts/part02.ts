// Part 2: Meetings & Speaking Up (Lessons 08-14)
// All 7 lessons authored for Northline (B2B + B2C) with General American English, curved-arrow heroes, and drills.

import type { BusinessLessonData } from '../types'

export const PART_02_LESSONS: Record<string, BusinessLessonData> = {
  '08': {
    id: '08',
    partId: 2,
    title: 'Framing a Meeting for a Decision',
    illustration: {
      src: 'assets/business/l08.jpg',
      alt: 'Four colleagues opening notebooks around a sunlit wooden table at the start of a meeting',
      tone: 'b',
    },
    ideaHeading: 'Open with the decision, not a list of topics',
    ideaExplain: 'Warm small talk takes 30 seconds. Then name the single decision the group must leave with so the call never drifts.',
    heroes: [
      {
        cueId: 'b08-h1',
        parts: [
          { text: 'By the end of this call,', tone: 'b', arrow: 'clear finish line', pos: 'top' },
          { text: ' we need to ' },
          { text: 'pick one launch date', tone: 'a', arrow: 'decision, not topic', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b08-h2',
        parts: [
          { text: 'Let\'s keep ' },
          { text: 'Q4 pricing out of scope', tone: 'a', arrow: 'protects focus', pos: 'bottom', align: 'right' },
          { text: ' and ' },
          { text: 'come back to it Friday', tone: 'b', arrow: 'gives it a home', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: '"Q3 launch" is a ' },
      { text: 'topic', underline: true },
      { text: '; "choose July 8 or July 15 for the Q3 promo" is a ' },
      { text: 'decision', underline: true },
      { text: '. If you are not running the call, ask gently: "Could we leave today knowing who owns the final call?"' },
    ],
    workspaceDemo: {
      heading: 'Hear the meeting opening',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Q3 Launch Sync · Operations & Leadership',
      groupCueId: 'b08-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Drifting topic open',
      strongLabel: 'Decision-first open',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'Hey everyone, thanks for joining. So today we\'re just going to talk about the Q3 launch, and maybe pricing, and see how everyone feels about the promo.' },
        { id: 'w2', speaker: 'B', name: 'Maya', role: 'Director', accent: 'US', text: 'Wait, are we locking the launch date today or just brainstorming?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'Morning Maya, hope your trip to Dallas went smoothly. Ready to dive in?', cueId: 'b08-t1' },
        { id: 's2', speaker: 'B', name: 'Maya', role: 'Director', accent: 'US', text: 'Smooth trip, thanks Alex. Yes, let\'s get started.', cueId: 'b08-t2' },
        { id: 's3', speaker: 'A', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'Great. By the end of these 25 minutes, we need one decision: whether our Q3 promo launches July 8 or July 15. Let\'s hold Q4 pricing for Friday so we stay sharp and wrap up on time.', cueId: 'b08-t3' },
      ],
      weakTakeaway: 'A vague "just going to talk about" opening burns 20 minutes before anyone aligns on the goal.',
      strongTakeaway: 'Warm 10-second rapport, smooth pivot, one unmistakable decision goal, and explicit out-of-scope guardrail.',
    },
    phrases: [
      { id: 'b08-p1', cueId: 'b08-p1', runs: [{ text: 'How did the client visit go? ', tone: 'b' }, { text: 'Alright, shall we walk through the launch dates?', tone: 'a' }], intent: 'Warm small talk to business pivot' },
      { id: 'b08-p2', cueId: 'b08-p2', runs: [{ text: 'The goal today is ', tone: 'a' }, { text: 'to approve Option A or Option B by 10:30.', tone: 'b' }], intent: 'Frame a concrete outcome' },
      { id: 'b08-p3', cueId: 'b08-p3', runs: [{ text: 'Could we leave today knowing ', tone: 'a' }, { text: 'who owns the final call?', tone: 'b' }], intent: 'Frame cleanly when you are not running the meeting' },
      { id: 'b08-p4', cueId: 'b08-p4', runs: [{ text: 'Quick time check: ', tone: 'a' }, { text: 'we have ten minutes left to figure out the budget call.', tone: 'b' }], intent: 'Keep the room moving gently' },
    ],
    contrasts: [
      { insteadOf: 'Today we will discuss the Q3 promo rollout.', say: 'By 10:30, we need to decide whether the Q3 promo launches July 8 or July 15.' },
      { insteadOf: 'Okay let\'s start now, first item.', say: 'Thanks for making the time. Let\'s start with the one decision we need today.' },
    ],
    recapPoints: [
      [{ text: 'Use a ' }, { text: 'brief warm check-in', tone: 'b' }, { text: ', then pivot smoothly to the agenda.' }],
      [{ text: 'State the ' }, { text: 'required decision and timebox', tone: 'a' }, { text: ' in minute one.' }],
      [{ text: 'Name what is ' }, { text: 'out of scope today', tone: 'b' }, { text: ' before tangents start.' }],
    ],
    practice: [
      {
        id: 'b08-q1',
        kind: 'choice',
        context: 'You are leading a 30-minute vendor selection call. Two design agencies sent quotes and Northline needs a winner by Friday.',
        question: 'Which opening sets the best structure?',
        options: [
          { id: 'a', text: 'Let\'s chat about agencies and share general thoughts.', correct: false, feedback: 'Invites rambling without reaching a vendor choice.' },
          { id: 'b', text: 'Thanks for joining. By 10:30 we need to pick Vendor A or Vendor B for the Q3 campaign, or list the exact missing facts needed by Thursday.', correct: true, feedback: 'Crystal-clear goal with a realistic fallback if data is missing.' },
          { id: 'c', text: 'Let\'s read all 14 pages of both quotes line by line.', correct: false, feedback: 'Wastes live meeting time on silent reading.' },
        ],
      },
      {
        id: 'b08-q2',
        kind: 'choice',
        context: 'You are NOT running the call, and the meeting has drifted for 15 minutes with no clear direction.',
        question: 'How do you help steer without stepping on the host\'s toes?',
        options: [
          { id: 'a', text: 'This meeting is disorganized, what are we doing?', correct: false, feedback: 'Sounds critical and creates defensiveness.' },
          { id: 'b', text: 'Quick check so I can help: what decision are we aiming to leave with today?', correct: true, feedback: 'Helpful, respectful, and immediately refocuses the group.' },
          { id: 'c', text: 'Stay quiet and complain afterward in a private message.', correct: false, feedback: 'Leaves everyone stuck in a wasted call.' },
        ],
      },
      {
        id: 'b08-q3',
        kind: 'rewrite',
        context: 'Rewrite this topic-only agenda into a decision frame: "Agenda: talk about customer onboarding delays." Goal: approve adding one backup trainer for July.',
        question: 'Write one crisp opening sentence:',
        sampleAnswer: 'By the end of this call, we need to decide whether to approve one backup trainer for July to clear onboarding delays.',
        checkKeywords: ['decide', 'trainer', 'july'],
        hint: 'Start with "By the end of this call, we need to decide..." and name the July backup trainer.',
      },
    ],
  },

  '09': {
    id: '09',
    partId: 2,
    title: 'Jumping In, Holding & Passing the Floor',
    illustration: {
      src: 'assets/business/l09.jpg',
      alt: 'Colleague gently raising a hand during a collaborative video call at a desk',
      tone: 'a',
    },
    ideaHeading: 'Enter cleanly, repair cut-offs, and pass by name',
    ideaExplain: 'On fast American group calls, waiting for two seconds of total silence means you never speak. Use short natural entry cues and restore anyone who gets cut off.',
    heroes: [
      {
        cueId: 'b09-h1',
        parts: [
          { text: 'Can I jump in', tone: 'a', arrow: 'natural entry', pos: 'top' },
          { text: ' with one quick point on ' },
          { text: 'support staffing', tone: 'b', arrow: 'signals value', pos: 'bottom', align: 'center' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b09-h2',
        parts: [
          { text: 'Sorry, Hannah,', tone: 'a', arrow: 'repairs cut-off', pos: 'bottom', align: 'right' },
          { text: ' I talked over you. ' },
          { text: 'Please finish your point.', tone: 'b', arrow: 'returns the floor', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'When two people start speaking at once on a video call, ' },
      { text: 'never trail off into silence', underline: true },
      { text: '. Say ' },
      { text: '"Go ahead, Hannah, then I\'ll add one note"', underline: true },
      { text: ' so your turn stays reserved.' },
    ],
    workspaceDemo: {
      heading: 'Hear natural turn-taking',
      kind: 'call-contrast',
      callTitle: 'B2C Launch Timing Sync · Austin & Seattle',
      groupCueId: 'b09-dlg',
      participants: [
        { speaker: 'A', name: 'Daniel', initials: 'DN', city: 'Austin', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Talking over & losing the turn',
      strongLabel: 'Clean entry & pass-back',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Daniel', role: 'Sales', accent: 'US', text: '...and once the promo banner goes live Monday morning, Marketing can email all B2C subscribers right away and...' },
        { id: 'w2', speaker: 'B', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'Um, excuse me, sorry, actually wait... never mind, go ahead.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Daniel', role: 'Sales', accent: 'US', text: '...so once the promo banner goes live Monday morning, Marketing can email all B2C subscribers right away.', cueId: 'b09-t1' },
        { id: 's2', speaker: 'B', name: 'Hannah', role: 'Product & CX', accent: 'US', text: 'Sorry to jump in, Daniel. Before we lock Monday\'s email, has Support signed off on the new refund FAQ yet?', cueId: 'b09-t2' },
        { id: 's3', speaker: 'A', name: 'Daniel', role: 'Sales', accent: 'US', text: 'Good catch, Hannah. No, that wraps up Tuesday. Over to you, Alex, does Tuesday work for Operations?', cueId: 'b09-t3' },
      ],
      weakTakeaway: 'Saying "never mind" lets a major support gap slip straight into Monday\'s customer launch.',
      strongTakeaway: 'One concise entry cue ("Sorry to jump in... before we lock...") catches the gap cleanly, then passes the floor by name.',
    },
    phrases: [
      { id: 'b09-p1', cueId: 'b09-p1', runs: [{ text: 'Before we move on, ', tone: 'a' }, { text: 'can I bring up one constraint from Support?', tone: 'b' }], intent: 'Enter right before the topic shifts' },
      { id: 'b09-p2', cueId: 'b09-p2', runs: [{ text: 'Building on Hannah\'s point, ', tone: 'a' }, { text: 'we could loop in weekend support for launch week.', tone: 'b' }], intent: 'Connect smoothly to an earlier speaker' },
      { id: 'b09-p3', cueId: 'b09-p3', runs: [{ text: 'Go ahead, Daniel, ', tone: 'a' }, { text: 'and I\'ll jump in right after you.', tone: 'b' }], intent: 'Resolve crosstalk while keeping your turn' },
      { id: 'b09-p4', cueId: 'b09-p4', runs: [{ text: 'That covers my side. ', tone: 'b' }, { text: 'Over to you, Sam.', tone: 'a' }], intent: 'Hand off the floor cleanly by name' },
    ],
    contrasts: [
      { insteadOf: 'Um... sorry... never mind.', say: 'Can I jump in with one quick timing point before we lock Monday?' },
      { insteadOf: 'Wait, let me talk!', say: 'Sorry to jump in, before we move on, one quick check on customer support.' },
    ],
    recapPoints: [
      [{ text: 'Use short entry cues: ' }, { text: '"Can I jump in on..." / "Before we move on..."', tone: 'a' }],
      [{ text: 'On crosstalk, reserve your spot: ' }, { text: '"Go ahead, then I\'ll add one point."', tone: 'b' }],
      [{ text: 'End your turn crisply by name: ' }, { text: '"Over to you, Sam."', tone: 'a' }],
    ],
    practice: [
      {
        id: 'b09-q1',
        kind: 'choice',
        context: 'The group is about to approve a Friday B2C promo email, and nobody noticed Support has mandatory training all Friday morning.',
        question: 'What should you say right now?',
        options: [
          { id: 'a', text: 'Wait silently until the end of the call and send a chat note later.', correct: false, feedback: 'Everyone wastes 15 minutes planning around an impossible date.' },
          { id: 'b', text: 'Sorry to jump in! Before we lock Friday, Support has mandatory training all Friday morning.', correct: true, feedback: 'Timely, factual, and saves the whole team from a mistake.' },
          { id: 'c', text: 'Stop talking, you guys forgot about Support!', correct: false, feedback: 'Abrasive tone creates unnecessary friction.' },
        ],
      },
      {
        id: 'b09-q2',
        kind: 'choice',
        context: 'You accidentally talked over a quiet teammate on a laggy video connection.',
        question: 'How do you restore the room cleanly?',
        options: [
          { id: 'a', text: 'Keep talking quickly to finish your thought.', correct: false, feedback: 'Shuts down quieter participants for the rest of the call.' },
          { id: 'b', text: 'Sorry, Hannah, audio lag cut you off. Please finish your point, then I\'ll go.', correct: true, feedback: 'Warm, confident leadership that protects everyone\'s voice.' },
          { id: 'c', text: 'Apologize five times and forget what you were going to say.', correct: false, feedback: 'Brief repair beats over-apologizing.' },
        ],
      },
      {
        id: 'b09-q3',
        kind: 'rewrite',
        context: 'You want to add a related point right after Daniel spoke about promo discounts, then pass to Finance (Sam).',
        question: 'Write your two-sentence turn:',
        sampleAnswer: 'Building on Daniel\'s point about discounts, capping the promo at 15% protects our margin. Over to you, Sam, on how that fits Q3 budget.',
        checkKeywords: ['daniel', 'over to', 'sam'],
        hint: 'Start with "Building on Daniel\'s point..." and end with "Over to you, Sam."',
      },
    ],
  },

  '10': {
    id: '10',
    partId: 2,
    title: 'Catching Fast Speech, Glitches & Unclear Lingo',
    illustration: {
      src: 'assets/business/l10.jpg',
      alt: 'Colleague wearing light headphones leaning forward attentively beside a laptop',
      tone: 'b',
    },
    ideaHeading: 'Never nod along when speech blurs or audio drops',
    ideaExplain: 'Even native speakers miss fast speech, glitchy audio, and unfamiliar acronyms. Stay calm, skip apologizing for your English, and ask for the exact piece you need.',
    heroes: [
      {
        cueId: 'b10-h1',
        parts: [
          { text: 'You broke up', tone: 'a', arrow: 'blames audio, not you', pos: 'top' },
          { text: ' right at the date. Could you ' },
          { text: 'slow down a touch', tone: 'b', arrow: 'calm pace request', pos: 'bottom', align: 'left' },
          { text: ' on the cutoff?' },
        ],
      },
      {
        cueId: 'b10-h2',
        parts: [
          { text: 'Quick check on ' },
          { text: '"POC"', tone: 'a', arrow: 'clarifies acronym', pos: 'bottom', align: 'right' },
          { text: ': do you mean ' },
          { text: 'point of contact or proof of concept', tone: 'b', arrow: 'clean A-or-B check', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
    ],
    note: [
      { text: 'Never say ' },
      { text: '"Sorry, my English isn\'t good."', underline: true },
      { text: ' Asking ' },
      { text: '"Could you say that last number a bit slower?"', underline: true },
      { text: ' or ' },
      { text: '"When you say X, do you mean A or B?"', underline: true },
      { text: ' sounds calm, sharp, and senior.' },
    ],
    workspaceDemo: {
      heading: 'Hear confident live repair',
      kind: 'call-xray',
      callTitle: 'Client Kickoff Call · Fast Speech, Audio Drop & Acronym',
      groupCueId: 'b10-dlg',
      participants: [
        { speaker: 'A', name: 'Chris', initials: 'CH', city: 'Boston', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Alex', initials: 'AL', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      turns: [
        { id: 't1', speaker: 'A', name: 'Chris', role: 'B2B Client', accent: 'US', text: 'Yeah so we want our POC to review the Q3 tier sheet and loop back by EOB [audio cuts out] ...before we lock annual billing.', cueId: 'b10-t1' },
        {
          id: 't2',
          speaker: 'B',
          name: 'Alex',
          role: 'Operations Lead',
          accent: 'US',
          text: 'Hey Chris, you broke up right after EOB, and I want to clear up two quick things: could you repeat that deadline a bit slower, and by POC do you mean your main point of contact?',
          subtext: 'Zero over-apologizing: blames the audio drop, asks for a clearer pace, and clarifies the acronym in one calm breath.',
          cueId: 'b10-t2',
        },
        { id: 't3', speaker: 'A', name: 'Chris', role: 'B2B Client', accent: 'US', text: 'Oh, good catch! Yes, our main point of contact, and end of business Thursday at 5 p.m. Eastern. I\'ll drop that in the chat too.', cueId: 'b10-t3' },
      ],
    },
    phrases: [
      { id: 'b10-p1', cueId: 'b10-p1', runs: [{ text: 'I missed the last few seconds; ', tone: 'a' }, { text: 'could you repeat the cutoff date?', tone: 'b' }], intent: 'Recover cleanly from a brief audio drop' },
      { id: 'b10-p2', cueId: 'b10-p2', runs: [{ text: 'Could you say that last part ', tone: 'a' }, { text: 'a little slower so I catch the exact number?', tone: 'b' }], intent: 'Slow a fast speaker without over-apologizing' },
      { id: 'b10-p3', cueId: 'b10-p3', runs: [{ text: 'Quick check to clear up the acronym: ', tone: 'a' }, { text: 'does PM mean Product or Project Manager here?', tone: 'b' }], intent: 'Clarify overloaded acronyms smoothly' },
      { id: 'b10-p4', cueId: 'b10-p4', runs: [{ text: 'When you say ready, ', tone: 'a' }, { text: 'do you mean ready for internal review or ready for customers?', tone: 'b' }], intent: 'Confirm shared meaning before acting' },
    ],
    contrasts: [
      { insteadOf: 'Sorry, my English is bad, can you repeat everything?', say: 'The audio clipped on the deadline. Could you repeat the date and drop it in chat?' },
      { insteadOf: 'Uh-huh, got it! (guessing what POC and EOB meant)', say: 'Quick check: by POC do you mean point of contact, and is EOB 5 p.m. Eastern?' },
    ],
    recapPoints: [
      [{ text: 'Ask for the ' }, { text: 'exact piece you missed', tone: 'a' }, { text: ' instead of making someone repeat two full minutes.' }],
      [{ text: 'Never apologize for your English; ' }, { text: 'clarifying fast speech and lingo shows professionalism', tone: 'b' }, { text: '.' }],
      [{ text: 'Use ' }, { text: 'A-or-B questions', tone: 'a' }, { text: ' ("internal review or live for customers?") to lock shared meaning.' }],
    ],
    practice: [
      {
        id: 'b10-q1',
        kind: 'choice',
        context: 'A fast-talking B2B client drops an unfamiliar acronym and mentions a budget number right as the audio glitches.',
        question: 'What is the sharpest move?',
        options: [
          { id: 'a', text: 'Nod along and try to guess the number from memory later.', correct: false, feedback: 'Guessing budget figures causes expensive mistakes.' },
          { id: 'b', text: '"You broke up right on the budget figure. Could you say that number a bit slower or drop it in the chat?"', correct: true, feedback: 'Calm, confident, zero over-apologizing, and gets the exact number in writing.' },
          { id: 'c', text: '"Sorry my English isn\'t good enough to follow fast speakers."', correct: false, feedback: 'Unnecessarily undermines your credibility.' },
        ],
      },
      {
        id: 'b10-q2',
        kind: 'choice',
        context: 'Product says the new B2C holiday promo page is "ready." Sales wants to email customers today.',
        question: 'Which question prevents a premature customer email?',
        options: [
          { id: 'a', text: 'Great, ready means ready!', correct: false, feedback: '"Ready" means completely different things across teams.' },
          { id: 'b', text: 'When you say ready, do you mean cleared for internal review or approved to go live for customers?', correct: true, feedback: 'Exposes the exact business state before anyone emails customers.' },
          { id: 'c', text: 'Why does Product always say things are ready?', correct: false, feedback: 'Sarcastic and unproductive.' },
        ],
      },
      {
        id: 'b10-q3',
        kind: 'rewrite',
        context: 'A fast speaker says: "Have the PM sign off on the POC by EOB." Clarify whether PM means Product or Project Manager and what POC means in one calm question.',
        question: 'Write one crisp clarification question:',
        sampleAnswer: 'Quick check to clear that up: by PM do you mean our Product Manager, and does POC mean point of contact or pilot test here?',
        checkKeywords: ['product', 'poc', 'point'],
        hint: 'Clarify both PM (Product vs. Project) and POC (point of contact vs. proof of concept/pilot).',
      },
    ],
  },

  '11': {
    id: '11',
    partId: 2,
    title: 'Checking Alignment & Locking Action Items',
    illustration: {
      src: 'assets/business/l11.jpg',
      alt: 'Facilitator summarizing calmly while two colleagues nod and take notes',
      tone: 'a',
    },
    ideaHeading: 'Play back the decision, owner, and what stays open',
    ideaExplain: 'A crisp "So to play that back..." summary stops Marketing, Product, and Sales from walking out of the same call with three different memories.',
    heroes: [
      {
        cueId: 'b11-h1',
        parts: [
          { text: 'So to play that back:', tone: 'a', arrow: 'alignment check', pos: 'top' },
          { text: ' ' },
          { text: 'internal review is cleared', tone: 'b', arrow: 'decided', pos: 'bottom', align: 'right' },
          { text: '; customer announcement stays open.' },
        ],
      },
      {
        cueId: 'b11-h2',
        parts: [
          { text: 'Hannah owns the FAQ by Tuesday.', tone: 'a', arrow: 'owner + date', pos: 'bottom', align: 'right' },
          { text: ' ' },
          { text: 'Flag any edits by Friday.', tone: 'b', arrow: 'locks the record', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'Silence at the end of a call is ' },
      { text: 'not full agreement', underline: true },
      { text: '. Separate ' },
      { text: 'Decided', underline: true },
      { text: ', ' },
      { text: 'Action items (Owner + Due)', underline: true },
      { text: ', and ' },
      { text: 'Still Open', underline: true },
      { text: ' in a 5-line recap.' },
    ],
    workspaceDemo: {
      heading: 'Send the decision record',
      kind: 'email-compare',
      weakEmail: {
        from: 'Alex Rivera <alex@northline.com>',
        to: 'Launch Team <launch@northline.com>',
        subject: 'Notes from today',
        time: '3:10 PM ET',
        lines: [
          [{ text: 'Hi all, great chat today! We talked about the summer B2C promo, the help center FAQ, and support prep. Everyone seemed pretty positive about getting this out soon. Let\'s keep pushing!' }],
        ],
      },
      weakNote: 'Zero decisions recorded, zero owners, zero due dates. Marketing thinks it can announce tomorrow.',
      strongEmail: {
        from: 'Alex Rivera <alex@northline.com>',
        to: 'Launch Team <launch@northline.com>',
        subject: 'Decisions & action items: Summer B2C promo (May 15)',
        time: '3:10 PM ET',
        cueId: 'b11-m1',
        lines: [
          [{ text: 'Decided: ', tone: 'a' }, { text: 'Cleared the summer promo pages for internal team review. Public announcement is NOT approved yet.' }],
          [{ text: 'Action items: ', tone: 'b' }, { text: 'Hannah updates the customer FAQ by May 18. Daniel checks B2B pricing overlap by May 19.' }],
          [{ text: 'Still open: ', tone: 'warn' }, { text: 'Finance sign-off on the 15% discount cap (review Friday at noon Eastern).' }],
          [{ text: 'Please flag any corrections to this recap by tomorrow noon Eastern.' }],
        ],
      },
      strongNote: 'Five lines, zero bloat, unmistakable distinction between internal review and public launch.',
    },
    phrases: [
      { id: 'b11-p1', cueId: 'b11-p1', runs: [{ text: 'So just to check my understanding: ', tone: 'a' }, { text: 'we cleared internal review, not the public email?', tone: 'b' }], intent: 'Verify exact scope of approval' },
      { id: 'b11-p2', cueId: 'b11-p2', runs: [{ text: 'No final call today; ', tone: 'warn' }, { text: 'we need updated vendor quotes before choosing Friday.', tone: 'a' }], intent: 'Record an honest non-decision' },
      { id: 'b11-p3', cueId: 'b11-p3', runs: [{ text: 'Does anyone see a reason ', tone: 'a' }, { text: 'not to move ahead with the two-week test?', tone: 'b' }], intent: 'Surface quiet objections before closing' },
      { id: 'b11-p4', cueId: 'b11-p4', runs: [{ text: 'I\'ll send a five-line recap ', tone: 'a' }, { text: 'right after we wrap up so everyone has the same dates.', tone: 'b' }], intent: 'Create a durable shared record' },
    ],
    contrasts: [
      { insteadOf: 'Great discussion, everyone seems aligned!', say: 'Decided: internal review cleared. Still open: Finance sign-off on the 15% discount.' },
      { insteadOf: 'Someone should follow up with Finance.', say: 'Action: Daniel to confirm Finance sign-off by Thursday 2:00 p.m. Eastern.' },
    ],
    recapPoints: [
      [{ text: 'Play back the decision aloud with ' }, { text: '"So to check my understanding..."', tone: 'a' }],
      [{ text: 'Never write "someone should"; assign ' }, { text: 'one named owner and one date', tone: 'b' }, { text: '.' }],
      [{ text: 'List ' }, { text: 'Decided vs. Still Open', tone: 'a' }, { text: ' separately in a short recap.' }],
    ],
    practice: [
      {
        id: 'b11-q1',
        kind: 'choice',
        context: 'In a call, everyone liked switching to a new email vendor, but Maya (Director) was absent and holds budget sign-off.',
        question: 'How should your recap record this?',
        options: [
          { id: 'a', text: 'Decision: Switching to Vendor B starting June 1.', correct: false, feedback: 'You cannot record an approval when the decision-maker was absent.' },
          { id: 'b', text: 'Recommendation: Switch to Vendor B. Still open: Maya\'s budget sign-off (Alex to request by Wednesday).', correct: true, feedback: 'Accurately separates team recommendation from formal approval.' },
          { id: 'c', text: 'Leave it out of the notes completely.', correct: false, feedback: 'Drops the team\'s work and leaves no next step.' },
        ],
      },
      {
        id: 'b11-q2',
        kind: 'choice',
        context: 'A 45-minute meeting ends in 2 minutes and three people spoke over each other about two promo options.',
        question: 'What is the highest-value closing move?',
        options: [
          { id: 'a', text: 'Say "Thanks everyone!" and hang up on time.', correct: false, feedback: 'Everyone leaves confused about what happens next.' },
          { id: 'b', text: '"Quick playback before we wrap up: we agreed on internal review first, Hannah owns the FAQ by Tuesday, and public launch stays open until Friday. Did I miss anything?"', correct: true, feedback: 'Locks alignment in 15 seconds while everyone is still in the room.' },
          { id: 'c', text: 'Book another 60-minute call tomorrow with no agenda.', correct: false, feedback: 'Adds meeting bloat instead of locking what was already agreed.' },
        ],
      },
      {
        id: 'b11-q3',
        kind: 'rewrite',
        context: 'Turn this fuzzy note into a crisp Decision / Action / Open summary: "We\'re testing the promo in two cities first, Hannah updates the FAQ next week, still waiting on Sam in Legal."',
        question: 'Write a 3-line decision record:',
        sampleAnswer: 'Decision: Test the promo in two cities first. Action: Hannah updates the FAQ by Tuesday May 19. Still open: Sam\'s Legal review of the terms.',
        checkKeywords: ['decision', 'hannah', 'open'],
        hint: 'Use three crisp labels: Decision, Action (with Hannah + date), and Still open (Legal/Sam).',
      },
    ],
  },

  '12': {
    id: '12',
    partId: 2,
    title: 'Disagreeing Calmly with Facts',
    illustration: {
      src: 'assets/business/l12.jpg',
      alt: 'Two colleagues calmly reviewing a printed chart together in constructive discussion',
      tone: 'b',
    },
    ideaHeading: 'Back the shared goal, then challenge the plan with facts',
    ideaExplain: 'Respect is not silent agreement. Separate the shared aim from the risky schedule, share one clear fact, and offer a workable alternative.',
    heroes: [
      {
        cueId: 'b12-h1',
        parts: [
          { text: 'I support the holiday target.', tone: 'b', arrow: 'shared goal', pos: 'top' },
          { text: ' My concern is ' },
          { text: 'support bandwidth', tone: 'a', arrow: 'specific risk', pos: 'bottom', align: 'center' },
          { text: ': we have four reps, not eight.' },
        ],
      },
      {
        cueId: 'b12-h2',
        parts: [
          { text: 'Could we ' },
          { text: 'move the B2B switch to Monday', tone: 'a', arrow: 'feasible option', pos: 'bottom', align: 'right' },
          { text: ' or ' },
          { text: 'bring in backup cover', tone: 'b', arrow: 'clear tradeoff', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
    ],
    note: [
      { text: 'Skip ' },
      { text: '"With all due respect"', underline: true },
      { text: ', which almost always signals a fight. Lead with ' },
      { text: 'shared goal + concrete fact + workable option', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear calm, fact-based pushback',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Q4 Launch Calendar Review · Chicago',
      groupCueId: 'b12-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Bare pushback (creates friction)',
      strongLabel: 'Facts + option (wins respect)',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Let\'s run the B2B account migration and our B2C holiday sale in the exact same week so we finish Q4 strong.' },
        { id: 'w2', speaker: 'B', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'With all due respect, I completely disagree. That\'s a terrible idea and it won\'t work.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Let\'s run the B2B account migration and our B2C holiday sale in the exact same week so we finish Q4 strong.', cueId: 'b12-t1' },
        { id: 's2', speaker: 'B', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'I want both launches to go smoothly too. I have to push back on running them the same week, though: support tickets jumped 40% during last year\'s sale, and we only have four reps on shift. Could we move the B2B migration to the following Monday or bring in backup cover?', cueId: 'b12-t2' },
        { id: 's3', speaker: 'A', name: 'Maya', role: 'Director', accent: 'US', text: 'Fair point, I didn\'t realize ticket volume spiked that much. Let\'s move the B2B migration to the following Monday.', cueId: 'b12-t3' },
      ],
      weakTakeaway: 'Saying "terrible idea" with zero facts triggers defensiveness.',
      strongTakeaway: 'Shared goal + concrete data (40% spike, 4 reps) + two clear options changes the director\'s plan in 15 seconds.',
    },
    phrases: [
      { id: 'b12-p1', cueId: 'b12-p1', runs: [{ text: 'I agree with the revenue goal, ', tone: 'b' }, { text: 'just not running both launches in one week.', tone: 'a' }], intent: 'Separate aim from schedule cleanly' },
      { id: 'b12-p2', cueId: 'b12-p2', runs: [{ text: 'I see why one vendor looks cheaper, ', tone: 'b' }, { text: 'but it leaves zero backup if demand spikes.', tone: 'a' }], intent: 'Expose hidden single-point risk' },
      { id: 'b12-p3', cueId: 'b12-p3', runs: [{ text: 'I\'d push back on that 10% forecast ', tone: 'a' }, { text: 'until we look into last month\'s refund data.', tone: 'b' }], intent: 'Tie skepticism to missing evidence' },
      { id: 'b12-p4', cueId: 'b12-p4', runs: [{ text: 'If we keep both in the same week, ', tone: 'b' }, { text: 'we\'ll need two extra support shifts.', tone: 'a' }], intent: 'State operational cost objectively' },
    ],
    contrasts: [
      { insteadOf: 'With all due respect, that will fail.', say: 'I support the target, though our 4-person support shift cannot safely handle both launches.' },
      { insteadOf: 'I just feel like it\'s too risky.', say: 'Last year\'s holiday sale spiked tickets 40%; staggering by one week avoids a backlog.' },
    ],
    recapPoints: [
      [{ text: 'Follow the 4-beat arc: ' }, { text: 'Shared goal -> Risk -> Concrete fact -> Option', tone: 'a' }, { text: '.' }],
      [{ text: 'Avoid ' }, { text: '"With all due respect"', tone: 'muted' }, { text: ' and bare personal opinions.' }],
      [{ text: 'Seniority shifts tone slightly, ' }, { text: 'never your duty to flag real risk', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b12-q1',
        kind: 'choice',
        context: 'A senior director suggests skipping final checkout and link testing on a big B2C campaign to launch two days earlier.',
        question: 'Which pushback is strongest?',
        options: [
          { id: 'a', text: 'Okay, you\'re the boss, I\'ll launch it as is.', correct: false, feedback: 'Staying silent on customer-facing risk backfires badly when checkout breaks.' },
          { id: 'b', text: 'I want to hit the earlier launch too. My concern is broken promo codes: skipping final checks caused a 12% refund spike in Q1. Could we test the core checkout flow today and launch tomorrow morning?', correct: true, feedback: 'Shared goal, real historical data, and a practical middle option.' },
          { id: 'c', text: 'With all due respect, skipping testing is reckless.', correct: false, feedback: 'Combative wording puts leadership on the defensive.' },
        ],
      },
      {
        id: 'b12-q2',
        kind: 'choice',
        context: 'A teammate pushes back on your proposal and shares a customer metric you missed.',
        question: 'What is the most credible response?',
        options: [
          { id: 'a', text: 'Defend your original slide so you don\'t look wrong.', correct: false, feedback: 'Stubbornness loses trust faster than updating your view.' },
          { id: 'b', text: 'Good catch, I hadn\'t factored in those refund numbers. Let\'s adjust the plan.', correct: true, feedback: 'Shows calm confidence and builds strong team trust.' },
          { id: 'c', text: 'Change the subject quickly.', correct: false, feedback: 'Ignores real evidence.' },
        ],
      },
      {
        id: 'b12-q3',
        kind: 'rewrite',
        context: 'Push back on a colleague\'s plan to rely on one single print vendor: you want lower cost too, but one vendor leaves zero backup during holiday peak. Propose an 80/20 split.',
        question: 'Write your fact-based pushback:',
        sampleAnswer: 'I agree we should cut print costs. My concern is single-vendor risk during holiday peak; could we run an 80/20 split so a backup stays active?',
        checkKeywords: ['concern', 'backup', '80/20'],
        hint: 'Back the cost goal, name the single-vendor backup risk, and propose an 80/20 split.',
      },
    ],
  },

  '13': {
    id: '13',
    partId: 2,
    title: 'Asking Sharp Questions & Running Hybrid Calls',
    illustration: {
      src: 'assets/business/l13.jpg',
      alt: 'Hybrid conference room gesturing warmly toward smiling remote colleagues on a screen',
      tone: 'a',
    },
    ideaHeading: 'Test assumptions gently and pull in remote voices',
    ideaExplain: 'In hybrid calls, the conference room talks fast while remote teammates stay quiet. Ask gentle What/How questions, invite remote voices by name, and park tangents cleanly.',
    heroes: [
      {
        cueId: 'b13-h1',
        parts: [
          { text: 'What happens if', tone: 'a', arrow: 'tests assumption', pos: 'top' },
          { text: ' holiday orders hit ' },
          { text: 'twice normal volume', tone: 'b', arrow: 'concrete stress test', pos: 'bottom', align: 'center' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b13-h2',
        parts: [
          { text: 'Before we decide,', tone: 'b', arrow: 'pauses room bias', pos: 'bottom', align: 'right' },
          { text: ' let\'s check in with ' },
          { text: 'Hannah and Daniel on the call', tone: 'a', arrow: 'includes remote team', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Never ask ' },
      { text: '"Does everyone agree?"', underline: true },
      { text: ' to a quiet remote screen. Ask an open question by name instead: ' },
      { text: '"Hannah, what constraint are we missing from Customer Experience?"', underline: true },
    ],
    workspaceDemo: {
      heading: 'Hear hybrid facilitation',
      kind: 'call-xray',
      callTitle: 'Q3 Returns Plan · Chicago Room + Seattle Remote',
      groupCueId: 'b13-dlg',
      participants: [
        { speaker: 'A', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Hannah', initials: 'HN', city: 'Seattle', accent: 'US', tone: 'teal' },
      ],
      turns: [
        {
          id: 't1',
          speaker: 'A',
          name: 'Maya',
          role: 'Director · Chicago Room',
          accent: 'US',
          text: 'We\'re assuming self-service checkout handles most returns automatically. Before we lock this in Chicago, Hannah, what looks trickiest on your side in Seattle?',
          subtext: 'Exposes the hidden assumption AND invites the remote specialist directly.',
          cueId: 'b13-t1',
        },
        {
          id: 't2',
          speaker: 'B',
          name: 'Hannah',
          role: 'Product & CX · Remote',
          accent: 'US',
          text: 'Thanks Maya. Actually, B2B bundle orders can\'t use self-service returns yet, so Support would get flooded if we don\'t add a quick manual form.',
          cueId: 'b13-t2',
        },
        {
          id: 't3',
          speaker: 'A',
          name: 'Maya',
          role: 'Director · Chicago Room',
          accent: 'US',
          text: 'Glad we brought that up. Let\'s add that form to the launch doc now, and park the winter packaging colors for Friday\'s brand sync so we figure out returns first.',
          subtext: 'Captures the remote insight visibly and parks a room tangent with a real date.',
          cueId: 'b13-t3',
        },
      ],
    },
    phrases: [
      { id: 'b13-p1', cueId: 'b13-p1', runs: [{ text: 'What\'s the strongest case ', tone: 'a' }, { text: 'against Option A?', tone: 'b' }], intent: 'Make healthy challenge feel safe' },
      { id: 'b13-p2', cueId: 'b13-p2', runs: [{ text: 'This plan assumes ', tone: 'b' }, { text: 'steady renewal rates. Can we look into last quarter\'s data first?', tone: 'a' }], intent: 'Name and test an unspoken assumption' },
      { id: 'b13-p3', cueId: 'b13-p3', runs: [{ text: 'Can everyone remote ', tone: 'a' }, { text: 'see the updated sheet I dropped in chat?', tone: 'b' }], intent: 'Repair hybrid screen visibility' },
      { id: 'b13-p4', cueId: 'b13-p4', runs: [{ text: 'Good point, though ', tone: 'b' }, { text: 'it won\'t change today\'s call. Let\'s touch base on that Friday.', tone: 'a' }], intent: 'Park a tangent respectfully with a home' },
    ],
    contrasts: [
      { insteadOf: 'Anyone remote have anything? No? Great, moving on.', say: 'Hannah, what constraint do you see from Customer Experience that we haven\'t factored in?' },
      { insteadOf: 'Let\'s park that forever.', say: 'Let\'s add that to our open list; Alex will bring options next Tuesday.' },
    ],
    recapPoints: [
      [{ text: 'Test assumptions gently using ' }, { text: '"What happens if...?" / "This plan assumes..."', tone: 'a' }],
      [{ text: 'Pull quiet remote teammates in ' }, { text: 'by name with open questions', tone: 'b' }, { text: '.' }],
      [{ text: 'Share links in chat and ' }, { text: 'park tangents with an owner and date', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b13-q1',
        kind: 'choice',
        context: 'Three people in the Chicago conference room agree quickly, while Hannah in Seattle and Daniel in Austin have not spoken.',
        question: 'What should the host do before calling it decided?',
        options: [
          { id: 'a', text: 'Close the call early since the room agreed.', correct: false, feedback: 'Conference-room bias misses critical remote operational insights.' },
          { id: 'b', text: '"Before we lock this, Hannah and Daniel, what looks tricky on your side? Happy to take comments in chat too."', correct: true, feedback: 'Actively includes remote teammates and offers a comfortable written channel.' },
          { id: 'c', text: '"Why are the remote folks so quiet today?"', correct: false, feedback: 'Puts remote colleagues on the spot awkwardly.' },
        ],
      },
      {
        id: 'b13-q2',
        kind: 'choice',
        context: 'Someone starts a 10-minute debate about next year\'s gift-box colors during an urgent Q3 billing sync.',
        question: 'How do you refocus without sounding dismissive?',
        options: [
          { id: 'a', text: 'That doesn\'t matter, stop talking about colors.', correct: false, feedback: 'Rude and creates social friction.' },
          { id: 'b', text: 'Good topic for Brand, though it won\'t change today\'s billing decision. I\'ll log it for Friday\'s marketing sync so we can finish billing now.', correct: true, feedback: 'Validates, gives it a real home, and protects the meeting goal.' },
          { id: 'c', text: 'Let them talk for 15 minutes and run out of time.', correct: false, feedback: 'Derails the actual priority.' },
        ],
      },
      {
        id: 'b13-q3',
        kind: 'rewrite',
        context: 'Challenge a plan assuming all B2B corporate clients want monthly credit-card billing without checking with them first.',
        question: 'Write one assumption-testing question:',
        sampleAnswer: 'This plan assumes B2B clients prefer monthly card billing. What happens if larger accounts require annual invoicing, and can we check with three clients first?',
        checkKeywords: ['assumes', 'what', 'check'],
        hint: 'Name the assumption ("This plan assumes...") and ask what happens if it fails.',
      },
    ],
  },

  '14': {
    id: '14',
    partId: 2,
    title: 'Crisp 2-Minute Work Updates & Tough Q&A',
    illustration: {
      src: 'assets/business/l14.jpg',
      alt: 'Team lead gesturing warmly beside a clean screen for an attentive small leadership group',
      tone: 'b',
    },
    ideaHeading: 'Lead with the result, stay honest on limits, defer cleanly',
    ideaExplain: 'Briefing busy leaders is not a lecture. Give the status, measured result, honest limit, and exact ask in two minutes, then handle tough Q&A without guessing.',
    heroes: [
      {
        cueId: 'b14-h1',
        parts: [
          { text: 'Checkout time fell ' },
          { text: 'from 60s to 40s', tone: 'a', arrow: 'clear baseline', pos: 'top' },
          { text: ', though ' },
          { text: 'full-month repeat sales', tone: 'b', arrow: 'honest boundary', pos: 'bottom', align: 'center' },
          { text: ' aren\'t measured yet.' },
        ],
      },
      {
        cueId: 'b14-h2',
        parts: [
          { text: 'I don\'t have that figure right in front of me.', tone: 'a', arrow: 'zero guessing', pos: 'bottom', align: 'right' },
          { text: ' I\'ll ' },
          { text: 'get back to you by noon', tone: 'b', arrow: 'reliable follow-up', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Never invent a missing number to sound smart, and if a ' },
      { text: 'live demo freezes', underline: true },
      { text: ', switch calmly to backup slides or a recording while noting ' },
      { text: 'it is yesterday\'s capture', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear a leadership Q&A exchange',
      kind: 'call-xray',
      setting: 'room',
      callTitle: '2-Minute B2C Launch Update & Q&A · Chicago',
      groupCueId: 'b14-dlg',
      participants: [
        { speaker: 'A', name: 'Alex', initials: 'AL', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Maya', initials: 'MY', city: 'Chicago', accent: 'US', tone: 'teal' },
      ],
      turns: [
        { id: 't1', speaker: 'A', name: 'Alex', role: 'Operations Lead', accent: 'US', text: 'In our two-week B2C checkout pilot, average checkout time fell from 60 seconds to 40, and support tickets dropped 25%. Today I\'m asking to roll this out to all online orders Monday.', cueId: 'b14-t1' },
        { id: 't2', speaker: 'B', name: 'Maya', role: 'Director', accent: 'US', text: 'Nice progress. So can we tell Finance this boosts quarterly revenue by 20%, and what is our exact vendor maintenance fee?', cueId: 'b14-t2' },
        {
          id: 't3',
          speaker: 'A',
          name: 'Alex',
          role: 'Operations Lead',
          accent: 'US',
          text: 'Two parts there. First, not yet: checkout is a third faster, but we need a full month of data before projecting revenue lift. Second, I don\'t have the exact vendor maintenance fee in front of me; I\'ll confirm it with Sam and get back to you by noon tomorrow.',
          subtext: 'Splits the two-part question, refuses an inflated claim, and defers the missing budget number cleanly.',
          cueId: 'b14-t3',
        },
      ],
    },
    phrases: [
      { id: 'b14-p1', cueId: 'b14-p1', runs: [{ text: 'There are two parts there: ', tone: 'a' }, { text: 'I\'ll walk through timing, and Sam will take budget.', tone: 'b' }], intent: 'Split a multi-part question cleanly' },
      { id: 'b14-p2', cueId: 'b14-p2', runs: [{ text: 'The live dashboard isn\'t loading; ', tone: 'warn' }, { text: 'I\'ll show yesterday\'s backup recording so we stay on time.', tone: 'a' }], intent: 'Recover smoothly from a broken demo' },
      { id: 'b14-p3', cueId: 'b14-p3', runs: [{ text: 'The short answer is yes, ', tone: 'a' }, { text: 'as long as Legal signs off by Thursday.', tone: 'b' }], intent: 'Answer first, qualify second' },
      { id: 'b14-p4', cueId: 'b14-p4', runs: [{ text: 'I can\'t share individual pay figures; ', tone: 'b' }, { text: 'I can walk through our team budget band.', tone: 'a' }], intent: 'Protect confidential data calmly' },
    ],
    contrasts: [
      { insteadOf: 'Uh, yeah, probably about 20% revenue lift, give or take.', say: 'Checkout dropped 33%, though we need a full month of sales to measure revenue lift.' },
      { insteadOf: 'Sorry, let me click around for 5 minutes to find that number.', say: 'I don\'t have the exact vendor fee in front of me; I\'ll email it by noon tomorrow.' },
    ],
    recapPoints: [
      [{ text: 'Brief in 4 beats: ' }, { text: 'Status -> Measured result -> Honest limit -> Exact ask', tone: 'a' }, { text: '.' }],
      [{ text: 'In tough Q&A: ' }, { text: 'split multi-part questions, hand off to owners, or defer cleanly', tone: 'b' }, { text: '.' }],
      [{ text: 'Refusing to exaggerate results ' }, { text: 'builds leadership trust immediately', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b14-q1',
        kind: 'choice',
        context: 'During your 2-minute update, a director asks for last quarter\'s exact B2C promo ad spend, which is not in your slides.',
        question: 'How should you respond?',
        options: [
          { id: 'a', text: 'Guess "$50,000 or so" so you look prepared.', correct: false, feedback: 'Wrong numbers in leadership reviews hurt credibility fast.' },
          { id: 'b', text: 'I don\'t have the exact Q1 ad spend figure in front of me. I\'ll pull it from Sam in Finance and get back to you by 2:00 p.m. Eastern today.', correct: true, feedback: 'Composed, accurate, and dependable.' },
          { id: 'c', text: 'Answer a completely different question about B2B signups.', correct: false, feedback: 'Leaders spot dodging immediately.' },
        ],
      },
      {
        id: 'b14-q2',
        kind: 'choice',
        context: 'Your live product demo freezes right in front of three directors.',
        question: 'What keeps control of the room?',
        options: [
          { id: 'a', text: 'Spend four tense minutes refreshing the browser in silence.', correct: false, feedback: 'Drains energy and wastes leadership time.' },
          { id: 'b', text: 'The test page is slow right now. I\'ll walk through yesterday\'s recorded walkthrough so you see the exact flow, and share live access afterward.', correct: true, feedback: 'Calm, honest, and respects everyone\'s calendar.' },
          { id: 'c', text: 'Pretend the recorded video is live.', correct: false, feedback: 'Misrepresenting a recording breaks trust if anyone notices.' },
        ],
      },
      {
        id: 'b14-q3',
        kind: 'rewrite',
        context: 'Answer a two-part question: you know launch is May 20, while your colleague Sam owns the legal contract details.',
        question: 'Write a crisp split-and-handoff reply:',
        sampleAnswer: 'There are two parts there. I\'ll take timing: launch is scheduled for May 20. Over to Sam for the legal contract details.',
        checkKeywords: ['two', 'may 20', 'sam'],
        hint: 'Acknowledge both parts, answer May 20 first, and hand legal details to Sam.',
      },
    ],
  },
}
