// Part 2: Meetings & Spoken Agility (Lessons 08-14)
// All 7 lessons authored with curved-arrow heroes, warm art, native Video Call UI, and drills.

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
    ideaExplain: 'Warm rapport takes 30 seconds. Then name the single decision the group must leave with so the call never drifts.',
    heroes: [
      {
        cueId: 'b08-h1',
        parts: [
          { text: 'By the end of this call,', tone: 'b', arrow: 'clear finish line', pos: 'top' },
          { text: ' we need to ' },
          { text: 'pick one pilot site', tone: 'a', arrow: 'decision, not topic', pos: 'bottom', align: 'center' },
          { text: '.' },
        ],
      },
      {
        cueId: 'b08-h2',
        parts: [
          { text: 'Let\'s keep ' },
          { text: 'Q4 pricing out of scope', tone: 'a', arrow: 'protects focus', pos: 'bottom', align: 'right' },
          { text: ' and ' },
          { text: 'revisit it Friday', tone: 'b', arrow: 'gives it a home', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: '"Pilot sites" is a ' },
      { text: 'topic', underline: true },
      { text: '; "choose Tokyo or Osaka for the May pilot" is a ' },
      { text: 'decision', underline: true },
      { text: '. If you are not chairing, ask gently: "Could we leave today knowing who owns the call?"' },
    ],
    workspaceDemo: {
      heading: 'Hear the meeting opening',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'APAC Pilot Sync · Tokyo & London',
      groupCueId: 'b08-dlg',
      participants: [
        { speaker: 'A', name: 'Kenji', initials: 'KJ', city: 'Tokyo', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Claire', initials: 'CL', city: 'London', accent: 'UK', tone: 'teal' },
      ],
      weakLabel: 'Drifting topic open',
      strongLabel: 'Decision-first open',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Kenji', role: 'Lead', accent: 'US', text: 'Hey everyone, thanks for joining. So today we\'re just going to talk about the pilot, and maybe pricing, and see how everyone feels about Q3.' },
        { id: 'w2', speaker: 'B', name: 'Claire', role: 'Director', accent: 'UK', text: 'Right, wait, are we deciding the site today or just brainstorming?' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Kenji', role: 'Lead', accent: 'US', text: 'Morning Claire, hope the flight back from Berlin went smoothly. Ready to dive in?', cueId: 'b08-t1' },
        { id: 's2', speaker: 'B', name: 'Claire', role: 'Director', accent: 'UK', text: 'Smooth flight, thanks Kenji. Yes, let\'s get started.', cueId: 'b08-t2' },
        { id: 's3', speaker: 'A', name: 'Kenji', role: 'Lead', accent: 'US', text: 'Great. By the end of these 25 minutes, we need one decision: whether Osaka or Singapore runs the June pilot. Let\'s hold Q4 pricing for Friday so we stay sharp.', cueId: 'b08-t3' },
      ],
      weakTakeaway: 'A vague "just going to talk about" opening burns 20 minutes before anyone aligns on the goal.',
      strongTakeaway: 'Warm 10-second rapport, smooth pivot, one unmistakable decision goal, and explicit out-of-scope guardrail.',
    },
    phrases: [
      { id: 'b08-p1', cueId: 'b08-p1', runs: [{ text: 'How did the client visit go? ', tone: 'b' }, { text: 'Alright, shall we jump into the schedule?', tone: 'a' }], intent: 'Warm rapport to business pivot' },
      { id: 'b08-p2', cueId: 'b08-p2', runs: [{ text: 'The goal today is ', tone: 'a' }, { text: 'to approve option A or B by 10:30.', tone: 'b' }], intent: 'Frame a concrete outcome' },
      { id: 'b08-p3', cueId: 'b08-p3', runs: [{ text: 'Could we leave today knowing ', tone: 'a' }, { text: 'who owns the final call?', tone: 'b' }], intent: 'Frame cleanly when you are not chair' },
      { id: 'b08-p4', cueId: 'b08-p4', runs: [{ text: 'Quick time check: ', tone: 'a' }, { text: 'we have ten minutes left for the budget decision.', tone: 'b' }], intent: 'Keep the room moving gently' },
    ],
    contrasts: [
      { insteadOf: 'Today we will discuss the warehouse rollout.', say: 'By 10:30, we need to decide whether Osaka or Singapore launches first.' },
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
        context: 'You are chairing a 30-minute vendor selection call. Two suppliers sent quotes and Procurement needs a winner by Friday.',
        question: 'Which opening sets the best structure?',
        options: [
          { id: 'a', text: 'Let\'s chat about suppliers and share general thoughts.', correct: false, feedback: 'Invites rambling without reaching a vendor choice.' },
          { id: 'b', text: 'Thanks for joining. By 10:30 we need to select Vendor A or B for the June batch, or list the exact missing facts needed by Thursday.', correct: true, feedback: 'Crystal-clear goal with a realistic fallback if data is missing.' },
          { id: 'c', text: 'Let\'s read all 14 pages of both quotes line by line.', correct: false, feedback: 'Wastes live meeting time on silent reading.' },
        ],
      },
      {
        id: 'b08-q2',
        kind: 'choice',
        context: 'You are NOT the chair, and the meeting has drifted for 15 minutes with no clear direction.',
        question: 'How do you help steer without stepping on the chair\'s toes?',
        options: [
          { id: 'a', text: 'This meeting is disorganized, what are we doing?', correct: false, feedback: 'Sounds critical and creates defensiveness.' },
          { id: 'b', text: 'Quick check so I can help: what decision are we aiming to leave with today?', correct: true, feedback: 'Helpful, respectful, and immediately refocuses the group.' },
          { id: 'c', text: 'Stay quiet and complain afterward in DM.', correct: false, feedback: 'Leaves everyone stuck in a wasted call.' },
        ],
      },
      {
        id: 'b08-q3',
        kind: 'rewrite',
        context: 'Rewrite this topic-only agenda into a decision frame: "Agenda: talk about customer onboarding delays." Goal: approve adding one backup trainer for June.',
        question: 'Write one crisp opening sentence:',
        sampleAnswer: 'By the end of this call, we need to decide whether to approve one backup trainer for June to clear onboarding delays.',
        checkKeywords: ['decide', 'trainer', 'june'],
        hint: 'Start with "By the end of this call, we need to decide..." and name the June backup trainer.',
      },
    ],
  },

  '09': {
    id: '09',
    partId: 2,
    title: 'Jumping In, Holding & Passing the Floor',
    illustration: {
      src: 'assets/business/l09.jpg',
      alt: 'Young professional gently raising a hand during a collaborative video call at a desk',
      tone: 'a',
    },
    ideaHeading: 'Enter cleanly, repair cut-offs, and pass by name',
    ideaExplain: 'On fast global Zoom calls, waiting for two seconds of total silence means you never speak. Use short natural entry cues and restore anyone who gets cut off.',
    heroes: [
      {
        cueId: 'b09-h1',
        parts: [
          { text: 'Can I jump in', tone: 'a', arrow: 'natural entry', pos: 'top' },
          { text: ' with one quick point on ' },
          { text: 'staffing', tone: 'b', arrow: 'signals value', pos: 'bottom', align: 'center' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b09-h2',
        parts: [
          { text: 'Sorry, Priya,', tone: 'a', arrow: 'repairs cut-off', pos: 'bottom', align: 'right' },
          { text: ' I talked over you. ' },
          { text: 'Please finish your point.', tone: 'b', arrow: 'returns the floor', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'When two people start speaking at once on Zoom, ' },
      { text: 'never awkwardly trail off into silence', underline: true },
      { text: '. Say ' },
      { text: '"Go ahead, Priya, then I\'ll add one note"', underline: true },
      { text: ' so your turn stays reserved.' },
    ],
    workspaceDemo: {
      heading: 'Hear natural turn-taking',
      kind: 'call-contrast',
      callTitle: 'Weekly Release Sync · Chicago & Singapore',
      groupCueId: 'b09-dlg',
      participants: [
        { speaker: 'A', name: 'Hannah', initials: 'HN', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'Priya', initials: 'PR', city: 'Singapore', accent: 'UK', tone: 'teal' },
      ],
      weakLabel: 'Talking over & losing the turn',
      strongLabel: 'Clean entry & pass-back',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Hannah', role: 'PM', accent: 'US', text: '...and once the firmware pushes Monday, Marketing can email all 50 accounts right away and...' },
        { id: 'w2', speaker: 'B', name: 'Priya', role: 'Compliance', accent: 'UK', text: 'Um, excuse me, sorry, actually wait... never mind, go ahead.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Hannah', role: 'PM', accent: 'US', text: '...so once firmware pushes Monday, Marketing can email all 50 accounts right away.', cueId: 'b09-t1' },
        { id: 's2', speaker: 'B', name: 'Priya', role: 'Compliance', accent: 'UK', text: 'Sorry to jump in, Hannah. Before we lock Monday\'s email, is the Singapore battery certification signed yet?', cueId: 'b09-t2' },
        { id: 's3', speaker: 'A', name: 'Hannah', role: 'PM', accent: 'US', text: 'Good catch, Priya. No, that closes Tuesday. Over to you, Kenji, does Tuesday work for Ops?', cueId: 'b09-t3' },
      ],
      weakTakeaway: 'Saying "never mind" lets a major compliance mistake slip straight into launch.',
      strongTakeaway: 'One concise entry cue ("Sorry to jump in... before we lock...") stops an error cleanly, then passes the floor by name.',
    },
    phrases: [
      { id: 'b09-p1', cueId: 'b09-p1', runs: [{ text: 'Before we move on, ', tone: 'a' }, { text: 'can I add one constraint from Ops?', tone: 'b' }], intent: 'Enter right before the topic shifts' },
      { id: 'b09-p2', cueId: 'b09-p2', runs: [{ text: 'Building on Nia\'s point, ', tone: 'a' }, { text: 'we could include the night shift in the trial.', tone: 'b' }], intent: 'Connect smoothly to an earlier speaker' },
      { id: 'b09-p3', cueId: 'b09-p3', runs: [{ text: 'Go ahead, Adam, ', tone: 'a' }, { text: 'and I\'ll jump in right after you.', tone: 'b' }], intent: 'Resolve Zoom crosstalk while keeping your turn' },
      { id: 'b09-p4', cueId: 'b09-p4', runs: [{ text: 'That covers my side. ', tone: 'b' }, { text: 'Over to you, Priya.', tone: 'a' }], intent: 'Hand off the floor cleanly by name' },
    ],
    contrasts: [
      { insteadOf: 'Um... sorry... never mind.', say: 'Can I jump in with one quick timing point before we lock Monday?' },
      { insteadOf: 'Wait, let me talk!', say: 'Sorry to interrupt, before we move on, one factual check on customs.' },
    ],
    recapPoints: [
      [{ text: 'Use short entry cues: ' }, { text: '"Can I jump in on..." / "Before we move on..."', tone: 'a' }],
      [{ text: 'On crosstalk, reserve your spot: ' }, { text: '"Go ahead, then I\'ll add one point."', tone: 'b' }],
      [{ text: 'End your turn crisply by name: ' }, { text: '"Over to you, Priya."', tone: 'a' }],
    ],
    practice: [
      {
        id: 'b09-q1',
        kind: 'choice',
        context: 'The group is about to approve a Friday launch date, and nobody noticed the warehouse is closed for inventory Friday.',
        question: 'What should you say right now?',
        options: [
          { id: 'a', text: 'Wait silently until the end of the call and send a chat note later.', correct: false, feedback: 'Everyone wastes 15 minutes planning around an impossible date.' },
          { id: 'b', text: 'Sorry to jump in! Before we lock Friday, the warehouse is closed for stocktake that day.', correct: true, feedback: 'Timely, factual, and saves the whole team from a mistake.' },
          { id: 'c', text: 'Stop talking, you guys forgot the warehouse!', correct: false, feedback: 'Abrasive tone creates unnecessary friction.' },
        ],
      },
      {
        id: 'b09-q2',
        kind: 'choice',
        context: 'You accidentally talked over a quiet colleague on a laggy video connection.',
        question: 'How do you restore the room cleanly?',
        options: [
          { id: 'a', text: 'Keep talking quickly to finish your thought.', correct: false, feedback: 'Shuts down quieter participants for the rest of the call.' },
          { id: 'b', text: 'Sorry, Mei, audio lag cut you off. Please finish your point, then I\'ll go.', correct: true, feedback: 'Warm, confident leadership that protects everyone\'s voice.' },
          { id: 'c', text: 'Apologize five times and forget what you were going to say.', correct: false, feedback: 'Brief repair beats over-apologizing.' },
        ],
      },
      {
        id: 'b09-q3',
        kind: 'rewrite',
        context: 'You want to add a related point right after Omar spoke about freight costs, then pass to Finance (Elena).',
        question: 'Write your two-sentence turn:',
        sampleAnswer: 'Building on Omar\'s point about freight, consolidating two pallets saves $1,400. Over to you, Elena, on how that affects Q2 budget.',
        checkKeywords: ['omar', 'over to', 'elena'],
        hint: 'Start with "Building on Omar\'s point..." and end with "Over to you, Elena."',
      },
    ],
  },

  '10': {
    id: '10',
    partId: 2,
    title: 'Fixing Mishearing, Glitches & Unclear Jargon',
    illustration: {
      src: 'assets/business/l10.jpg',
      alt: 'Colleague wearing light headphones leaning forward attentively beside a laptop',
      tone: 'b',
    },
    ideaHeading: 'Never nod along when you missed the key word',
    ideaExplain: 'Sixty-five percent of workers admit nodding along when they miss jargon or audio drops. Ask directly for the exact part you missed.',
    heroes: [
      {
        cueId: 'b10-h1',
        parts: [
          { text: 'You broke up', tone: 'a', arrow: 'blames audio, not person', pos: 'top' },
          { text: ' for a second. Could you repeat the ' },
          { text: 'decision and owner', tone: 'b', arrow: 'specific repeat', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b10-h2',
        parts: [
          { text: 'When you say ' },
          { text: '"ready"', tone: 'a', arrow: 'ambiguous label', pos: 'bottom', align: 'right' },
          { text: ', do you mean ' },
          { text: 'tested or approved', tone: 'b', arrow: 'clean two-way check', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
    ],
    note: [
      { text: 'Asking ' },
      { text: '"When you say X, do you mean A or B?"', underline: true },
      { text: ' sounds sharper and more senior than staying quiet and ' },
      { text: 'building the wrong thing', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear live call repair',
      kind: 'call-xray',
      callTitle: 'Global Ops Sync · Audio Drop & Acronym Check',
      groupCueId: 'b10-dlg',
      participants: [
        { speaker: 'A', name: 'Sam', initials: 'SM', city: 'Toronto', accent: 'CA', tone: 'plum' },
        { speaker: 'B', name: 'Aki', initials: 'AK', city: 'Tokyo', accent: 'US', tone: 'teal' },
      ],
      turns: [
        { id: 't1', speaker: 'A', name: 'Sam', role: 'Program Lead', accent: 'CA', text: 'So the BA will run the POC past [audio cuts out] ...by Thursday before we freeze.', cueId: 'b10-t1' },
        {
          id: 't2',
          speaker: 'B',
          name: 'Aki',
          role: 'Ops Manager',
          accent: 'US',
          text: 'Sorry Sam, you froze right after POC. Could you repeat who is reviewing it, and confirm you mean proof of concept, not point of contact?',
          subtext: 'Asks for the exact missing slice + resolves an acronym clash in ten seconds.',
          cueId: 'b10-t2',
        },
        { id: 't3', speaker: 'A', name: 'Sam', role: 'Program Lead', accent: 'CA', text: 'Good catch! Yes, proof of concept, and our Business Analyst will review it with Finance by Thursday noon.', cueId: 'b10-t3' },
      ],
    },
    phrases: [
      { id: 'b10-p1', cueId: 'b10-p1', runs: [{ text: 'I missed the last five seconds; ', tone: 'a' }, { text: 'could you repeat the cutoff date?', tone: 'b' }], intent: 'Recover from a brief audio drop' },
      { id: 'b10-p2', cueId: 'b10-p2', runs: [{ text: 'Quick check on the acronym: ', tone: 'a' }, { text: 'does PM mean Product or Project Manager here?', tone: 'b' }], intent: 'Clarify overloaded acronyms cleanly' },
      { id: 'b10-p3', cueId: 'b10-p3', runs: [{ text: 'Could you drop that number ', tone: 'a' }, { text: 'in the chat so we all have it?', tone: 'b' }], intent: 'Lock fast spoken figures in writing' },
      { id: 'b10-p4', cueId: 'b10-p4', runs: [{ text: 'You\'re on mute, ', tone: 'a' }, { text: 'we can see you speaking.' }], intent: 'Alert a muted speaker warmly' },
    ],
    contrasts: [
      { insteadOf: 'Sorry, my English is bad, say again?', say: 'The audio clipped for a second. Could you repeat the Tuesday deadline?' },
      { insteadOf: 'Uh-huh, sure! (guessing what POC meant)', say: 'Quick check: by POC here, do you mean point of contact or proof of concept?' },
    ],
    recapPoints: [
      [{ text: 'Ask for the ' }, { text: 'exact piece you missed', tone: 'a' }, { text: ' instead of making them repeat two minutes.' }],
      [{ text: 'Never apologize for your English; ' }, { text: 'clarifying acronyms shows professionalism', tone: 'b' }, { text: '.' }],
      [{ text: 'Use ' }, { text: 'A-or-B questions', tone: 'a' }, { text: ' ("tested or approved?") to expose hidden gaps.' }],
    ],
    practice: [
      {
        id: 'b10-q1',
        kind: 'choice',
        context: 'A fast speaker says an unfamiliar phrase and mentions a budget number right as their Wi-Fi glitches.',
        question: 'What is the sharpest move?',
        options: [
          { id: 'a', text: 'Nod along and try to guess the number from memory later.', correct: false, feedback: 'Guessing budget figures causes expensive errors.' },
          { id: 'b', text: '"The audio broke up on the budget figure. Could you repeat it or drop it in the chat?"', correct: true, feedback: 'Calm, confident, and gets the exact number in writing.' },
          { id: 'c', text: '"Sorry my English isn\'t good enough to follow fast speakers."', correct: false, feedback: 'Unnecessarily undermines your credibility.' },
        ],
      },
      {
        id: 'b10-q2',
        kind: 'choice',
        context: 'Engineering says the new sensor dashboard is "ready." Sales wants to tell clients today.',
        question: 'Which question prevents a premature client announcement?',
        options: [
          { id: 'a', text: 'Great, ready means ready!', correct: false, feedback: '"Ready" means completely different things across teams.' },
          { id: 'b', text: 'When you say ready, do you mean passed staging tests or cleared for live customer rollout?', correct: true, feedback: 'Exposes the exact business state before anyone emails clients.' },
          { id: 'c', text: 'Why do engineers always say things are ready?', correct: false, feedback: 'Sarcastic and unproductive.' },
        ],
      },
      {
        id: 'b10-q3',
        kind: 'rewrite',
        context: 'Someone says: "Have the PM table the Q3 plan." You are unsure whether they mean Product or Project Manager, and US "postpone" vs. UK "present now."',
        question: 'Write one crisp clarification question:',
        sampleAnswer: 'Quick check: do you mean our Product Manager, and should we postpone the Q3 plan or discuss it today?',
        checkKeywords: ['product', 'postpone', 'today'],
        hint: 'Clarify both PM and whether "table" means postpone or discuss today.',
      },
    ],
  },

  '11': {
    id: '11',
    partId: 2,
    title: 'Checking Alignment & Locking Decisions',
    illustration: {
      src: 'assets/business/l11.jpg',
      alt: 'Facilitator summarizing calmly while two colleagues nod and take notes',
      tone: 'a',
    },
    ideaHeading: 'Play back the decision, owner, and what stays open',
    ideaExplain: 'Real meeting corpora show that crisp "So..." playback summaries stop teams from walking out with three different memories of what happened.',
    heroes: [
      {
        cueId: 'b11-h1',
        parts: [
          { text: 'So to play that back:', tone: 'a', arrow: 'alignment check', pos: 'top' },
          { text: ' ' },
          { text: 'trial approved', tone: 'b', arrow: 'decided', pos: 'bottom', align: 'right' },
          { text: '; wider rollout stays open.' },
        ],
      },
      {
        cueId: 'b11-h2',
        parts: [
          { text: 'Rosa owns training by Tuesday.', tone: 'a', arrow: 'owner + date', pos: 'bottom', align: 'right' },
          { text: ' ' },
          { text: 'Flag any correction by Friday.', tone: 'b', arrow: 'locks the record', pos: 'bottom', align: 'left' },
        ],
      },
    ],
    note: [
      { text: 'Silence at the end of a call is ' },
      { text: 'not unanimous agreement', underline: true },
      { text: '. Separate ' },
      { text: 'Decided', underline: true },
      { text: ', ' },
      { text: 'Actions (Owner + Due)', underline: true },
      { text: ', and ' },
      { text: 'Still Open', underline: true },
      { text: ' in a 5-line recap.' },
    ],
    workspaceDemo: {
      heading: 'Send the decision record',
      kind: 'email-compare',
      weakEmail: {
        from: 'Mei Lin <mei@kestrelsystems.com>',
        to: 'Rollout Team <rollout@kestrelsystems.com>',
        subject: 'Notes from today',
        time: '15:10 JST',
        lines: [
          [{ text: 'Hi all, great chat today! We talked about the new dashboard, privacy, and support training. Everyone seemed pretty positive about moving ahead soon. Let\'s keep pushing!' }],
        ],
      },
      weakNote: 'Zero decisions recorded, zero owners, zero due dates. Everyone remembers a different plan.',
      strongEmail: {
        from: 'Mei Lin <mei@kestrelsystems.com>',
        to: 'Rollout Team <rollout@kestrelsystems.com>',
        subject: 'Decision & actions: Dashboard pilot (15 May)',
        time: '15:10 JST',
        cueId: 'b11-m1',
        lines: [
          [{ text: 'Decision: ', tone: 'a' }, { text: 'Approved a 4-week pilot with two Tokyo hubs. Full rollout is NOT approved yet.' }],
          [{ text: 'Actions: ', tone: 'b' }, { text: 'Mei sets up hub access by 18 May. David baselines alert speed by 19 May.' }],
          [{ text: 'Still open: ', tone: 'warn' }, { text: 'Finance approval for the paid SMS add-on (review Friday).' }],
          [{ text: 'Please flag any corrections to this summary by tomorrow noon JST.' }],
        ],
      },
      strongNote: 'Five lines, zero transcript bloat, unmistakable decisions vs. open approvals.',
    },
    phrases: [
      { id: 'b11-p1', cueId: 'b11-p1', runs: [{ text: 'So just to check my understanding: ', tone: 'a' }, { text: 'option B is approved for the pilot only?', tone: 'b' }], intent: 'Verify exact scope of approval' },
      { id: 'b11-p2', cueId: 'b11-p2', runs: [{ text: 'No decision today; ', tone: 'warn' }, { text: 'we need final freight quotes before choosing on Friday.', tone: 'a' }], intent: 'Record an honest non-decision' },
      { id: 'b11-p3', cueId: 'b11-p3', runs: [{ text: 'Does anyone see a reason ', tone: 'a' }, { text: 'not to proceed with the two-store pilot?', tone: 'b' }], intent: 'Surface quiet objections before closing' },
      { id: 'b11-p4', cueId: 'b11-p4', runs: [{ text: 'I\'ll post the five-line recap ', tone: 'a' }, { text: 'in #sg-rollout right after this call.', tone: 'b' }], intent: 'Create a durable shared record' },
    ],
    contrasts: [
      { insteadOf: 'Great discussion, everyone seems aligned!', say: 'Decision: two-hub pilot approved. Still open: Finance budget for SMS alerts.' },
      { insteadOf: 'Someone should follow up with Finance.', say: 'Action: David to confirm Finance sign-off by Thursday 14:00 JST.' },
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
        context: 'In a call, everyone liked the idea of switching freight carriers, but the Operations VP was absent and holds budget sign-off.',
        question: 'How should your recap record this?',
        options: [
          { id: 'a', text: 'Decision: Switching to Carrier B starting June 1.', correct: false, feedback: 'You cannot record an approval when the decision-maker was not there.' },
          { id: 'b', text: 'Recommendation: Switch to Carrier B. Still open: Ops VP budget sign-off (Kenji to request by Wednesday).', correct: true, feedback: 'Accurately separates team recommendation from formal approval.' },
          { id: 'c', text: 'Leave it out of the notes completely.', correct: false, feedback: 'Drops the team\'s work and leaves no next step.' },
        ],
      },
      {
        id: 'b11-q2',
        kind: 'choice',
        context: 'A 45-minute meeting ends in 2 minutes and three people spoke over each other about two options.',
        question: 'What is the highest-value closing move?',
        options: [
          { id: 'a', text: 'Say "Thanks everyone!" and hang up on time.', correct: false, feedback: 'Everyone leaves confused about what happens next.' },
          { id: 'b', text: '"Quick playback before we drop: we agreed on the two-week test, Rosa owns setup by Tuesday, and pricing stays open until Friday. Did I miss anything?"', correct: true, feedback: 'Locks alignment in 15 seconds while everyone is still in the room.' },
          { id: 'c', text: 'Book another 60-minute call tomorrow with no agenda.', correct: false, feedback: 'Adds meeting bloat instead of locking what was already agreed.' },
        ],
      },
      {
        id: 'b11-q3',
        kind: 'rewrite',
        context: 'Turn this fuzzy note into a crisp Decision / Action / Open summary: "We\'re testing one store first, Mei handles training next week, still waiting on Legal."',
        question: 'Write a 3-line decision record:',
        sampleAnswer: 'Decision: Test one store first. Action: Mei owns staff training by Tuesday 19 May. Still open: Legal review of privacy notice.',
        checkKeywords: ['decision', 'mei', 'open'],
        hint: 'Use three crisp labels: Decision, Action (with Mei + date), and Still open (Legal).',
      },
    ],
  },

  '12': {
    id: '12',
    partId: 2,
    title: 'Disagreeing with Evidence (Peers & Leaders)',
    illustration: {
      src: 'assets/business/l12.jpg',
      alt: 'Two colleagues calmly reviewing a printed chart together in constructive discussion',
      tone: 'b',
    },
    ideaHeading: 'Back the shared goal, then challenge the plan with facts',
    ideaExplain: 'Respect is not silent agreement. Separate the shared aim from the risky plan, give one concrete number, and offer a workable alternative.',
    heroes: [
      {
        cueId: 'b12-h1',
        parts: [
          { text: 'I support the June launch.', tone: 'b', arrow: 'shared goal', pos: 'top' },
          { text: ' My concern is ' },
          { text: 'support staffing', tone: 'a', arrow: 'specific risk', pos: 'bottom', align: 'center' },
          { text: ': we have two staff, not four.' },
        ],
      },
      {
        cueId: 'b12-h2',
        parts: [
          { text: 'Could we ' },
          { text: 'move onboarding to Monday', tone: 'a', arrow: 'feasible option', pos: 'bottom', align: 'right' },
          { text: ' or ' },
          { text: 'add backup cover', tone: 'b', arrow: 'clear tradeoff', pos: 'bottom', align: 'left' },
          { text: '?' },
        ],
      },
    ],
    note: [
      { text: 'Skip ' },
      { text: '"With all due respect"', underline: true },
      { text: ', which almost always signals a fight. Lead with ' },
      { text: 'shared goal + concrete fact + feasible option', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Peer vs. Senior disagreement',
      kind: 'call-contrast',
      setting: 'room',
      callTitle: 'Launch Staffing Review · Tokyo & London',
      groupCueId: 'b12-dlg',
      participants: [
        { speaker: 'A', name: 'Director', initials: 'DR', city: 'London', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Ren', initials: 'RN', city: 'Tokyo', accent: 'US', tone: 'teal' },
      ],
      weakLabel: 'Bare pushback (creates friction)',
      strongLabel: 'Evidence + option (wins respect)',
      weakTurns: [
        { id: 'w1', speaker: 'A', name: 'Director', role: 'VP Ops', accent: 'UK', text: 'Let\'s combine client onboarding and the firmware release into the same week so we finish early.' },
        { id: 'w2', speaker: 'B', name: 'Ren', role: 'Ops Lead', accent: 'US', text: 'With all due respect, I completely disagree. That\'s a bad idea and it won\'t work.' },
      ],
      strongTurns: [
        { id: 's1', speaker: 'A', name: 'Director', role: 'VP Ops', accent: 'UK', text: 'Let\'s combine client onboarding and the firmware release into the same week so we finish early.', cueId: 'b12-t1' },
        { id: 's2', speaker: 'B', name: 'Ren', role: 'Ops Lead', accent: 'US', text: 'I agree we want both done cleanly this month. My concern is support coverage: we have two engineers available next week against the four required. Could we move onboarding to Monday or arrange backup cover from Singapore?', cueId: 'b12-t2' },
        { id: 's3', speaker: 'A', name: 'Director', role: 'VP Ops', accent: 'UK', text: 'Fair point, I didn\'t realize we were down to two. Let\'s move onboarding to Monday.', cueId: 'b12-t3' },
      ],
      weakTakeaway: 'Saying "bad idea" with zero numbers triggers ego defense.',
      strongTakeaway: 'Shared goal + exact ratio (2 vs. 4) + two workable options changes the VP\'s mind in 15 seconds.',
    },
    phrases: [
      { id: 'b12-p1', cueId: 'b12-p1', runs: [{ text: 'I agree with the goal, ', tone: 'b' }, { text: 'not the proposed timeline.', tone: 'a' }], intent: 'Separate aim from execution cleanly' },
      { id: 'b12-p2', cueId: 'b12-p2', runs: [{ text: 'I see why one supplier looks cheaper, ', tone: 'b' }, { text: 'but it leaves zero backup if stock runs out.', tone: 'a' }], intent: 'Expose hidden single-point risk' },
      { id: 'b12-p3', cueId: 'b12-p3', runs: [{ text: 'I\'m not convinced the 5% target holds ', tone: 'a' }, { text: 'until we see April returns data.', tone: 'b' }], intent: 'Tie skepticism to missing evidence' },
      { id: 'b12-p4', cueId: 'b12-p4', runs: [{ text: 'If we keep both next week, ', tone: 'b' }, { text: 'we\'ll need two extra support shifts.', tone: 'a' }], intent: 'State operational cost objectively' },
    ],
    contrasts: [
      { insteadOf: 'With all due respect, that will fail.', say: 'I support the target, though our 2-person coverage cannot safely run both rollouts.' },
      { insteadOf: 'I just feel like it\'s too risky.', say: 'Last quarter\'s dual launch spiked tickets 40%; staggering by three days avoids that.' },
    ],
    recapPoints: [
      [{ text: 'Follow the 4-beat arc: ' }, { text: 'Shared goal -> Risk -> Concrete evidence -> Option', tone: 'a' }, { text: '.' }],
      [{ text: 'Avoid ' }, { text: '"With all due respect"', tone: 'muted' }, { text: ' and bare personal opinions.' }],
      [{ text: 'Seniority shifts tone slightly, ' }, { text: 'never your duty to flag real risk', tone: 'b' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b12-q1',
        kind: 'choice',
        context: 'A senior manager proposes cutting calibration checks in half to ship two days faster.',
        question: 'Which pushback is strongest?',
        options: [
          { id: 'a', text: 'Okay, you\'re the boss, I\'ll tell the lab.', correct: false, feedback: 'Staying silent on quality risk backfires badly when units fail at customer sites.' },
          { id: 'b', text: 'I want to hit the earlier delivery too. My concern is field failure: skipping thermal calibration caused 12% returns in Q1. Could we ship half the batch on time fully tested, and the rest two days later?', correct: true, feedback: 'Shared goal, hard historical metric, and a smart split-shipment option.' },
          { id: 'c', text: 'With all due respect, cutting QA is reckless.', correct: false, feedback: 'Combative wording puts leadership on the defensive.' },
        ],
      },
      {
        id: 'b12-q2',
        kind: 'choice',
        context: 'A teammate disagrees with your proposal and gives a real data point you missed.',
        question: 'What is the most credible response?',
        options: [
          { id: 'a', text: 'Defend your original slide so you don\'t look wrong.', correct: false, feedback: 'Stubbornness loses trust faster than updating your view.' },
          { id: 'b', text: 'Good catch, I hadn\'t factored in those return numbers. Let\'s adjust the plan.', correct: true, feedback: 'Shows calm intellectual confidence and builds strong team trust.' },
          { id: 'c', text: 'Change the subject quickly.', correct: false, feedback: 'Ignores real evidence.' },
        ],
      },
      {
        id: 'b12-q3',
        kind: 'rewrite',
        context: 'Disagree with a colleague\'s plan to switch to one single freight carrier: you want lower cost too, but single-carrier leaves no backup during typhoon season. Propose an 80/20 split.',
        question: 'Write your evidence-based pushback:',
        sampleAnswer: 'I agree we should cut freight costs. My concern is single-carrier risk during typhoon season; could we run an 80/20 split so a backup stays active?',
        checkKeywords: ['concern', 'backup', '80/20'],
        hint: 'Back the cost goal, name the single-carrier backup risk, and propose an 80/20 split.',
      },
    ],
  },

  '13': {
    id: '13',
    partId: 2,
    title: 'Challenging Assumptions & Running Hybrid Rooms',
    illustration: {
      src: 'assets/business/l13.jpg',
      alt: 'Hybrid conference room gesturing warmly toward smiling remote colleagues on a screen',
      tone: 'a',
    },
    ideaHeading: 'Probe assumptions with "What if" and include remote voices',
    ideaExplain: 'In hybrid meetings, the loud physical room dominates while remote experts stay silent. Ask open assumption-testing questions and pull remote teammates in by name.',
    heroes: [
      {
        cueId: 'b13-h1',
        parts: [
          { text: 'What happens if', tone: 'a', arrow: 'tests assumption', pos: 'top' },
          { text: ' the city hub sees ' },
          { text: 'twice the volume', tone: 'b', arrow: 'concrete stress test', pos: 'bottom', align: 'center' },
          { text: '?' },
        ],
      },
      {
        cueId: 'b13-h2',
        parts: [
          { text: 'Before we decide,', tone: 'b', arrow: 'pauses room bias', pos: 'bottom', align: 'right' },
          { text: ' let\'s hear from ' },
          { text: 'Bengaluru on the call', tone: 'a', arrow: 'includes remote team', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Never ask ' },
      { text: '"Does everyone agree?"', underline: true },
      { text: ' to a quiet remote screen. Ask an open diagnostic question instead: ' },
      { text: '"Omar, what constraint are we missing on the night shift?"', underline: true },
    ],
    workspaceDemo: {
      heading: 'Hear hybrid facilitation',
      kind: 'call-xray',
      callTitle: 'Global Rollout Plan · London Room + Bengaluru Remote',
      groupCueId: 'b13-dlg',
      participants: [
        { speaker: 'A', name: 'Claire', initials: 'CL', city: 'London', accent: 'UK', tone: 'plum' },
        { speaker: 'B', name: 'Omar', initials: 'OM', city: 'Bengaluru', accent: 'AU', tone: 'teal' },
      ],
      turns: [
        {
          id: 't1',
          speaker: 'A',
          name: 'Claire',
          role: 'Chair · London Room',
          accent: 'UK',
          text: 'We\'re assuming all five hubs have similar cold-room load. Before we lock this in London, Omar, what would make this hardest to run on your side?',
          subtext: 'Exposes the hidden assumption AND invites the remote specialist specifically.',
          cueId: 'b13-t1',
        },
        {
          id: 't2',
          speaker: 'B',
          name: 'Omar',
          role: 'Ops Analyst · Remote',
          accent: 'AU',
          text: 'Thanks Claire. Actually, two Mumbai hubs peak at double the hourly scan rate, so the standard battery swap schedule would fail there.',
          cueId: 'b13-t2',
        },
        {
          id: 't3',
          speaker: 'A',
          name: 'Claire',
          role: 'Chair · London Room',
          accent: 'UK',
          text: 'Glad we checked. Let\'s put that sizing detail in the shared doc now, and park the EU packaging question for Friday\'s agenda so we finish sizing first.',
          subtext: 'Captures the remote insight visibly and defers a tangent with a real date.',
          cueId: 'b13-t3',
        },
      ],
    },
    phrases: [
      { id: 'b13-p1', cueId: 'b13-p1', runs: [{ text: 'What\'s the strongest case ', tone: 'a' }, { text: 'against Option A?', tone: 'b' }], intent: 'Make dissent safe and expected' },
      { id: 'b13-p2', cueId: 'b13-p2', runs: [{ text: 'This plan assumes ', tone: 'b' }, { text: 'stable freight rates. Can we verify that?', tone: 'a' }], intent: 'Name and test an unspoken assumption' },
      { id: 'b13-p3', cueId: 'b13-p3', runs: [{ text: 'Can everyone remote ', tone: 'a' }, { text: 'see the updated sheet in chat?', tone: 'b' }], intent: 'Repair hybrid screen visibility' },
      { id: 'b13-p4', cueId: 'b13-p4', runs: [{ text: 'Important point, though ', tone: 'b' }, { text: 'it won\'t change today\'s call. I\'ll add it to Friday.', tone: 'a' }], intent: 'Park a tangent respectfully with a home' },
    ],
    contrasts: [
      { insteadOf: 'Anyone remote have anything? No? Great, moving on.', say: 'Omar, what constraint do you see from Bengaluru that we haven\'t factored in?' },
      { insteadOf: 'Let\'s park that forever.', say: 'Let\'s note that in the open log; Kenji will bring options next Tuesday.' },
    ],
    recapPoints: [
      [{ text: 'Challenge ideas safely using ' }, { text: '"What assumption are we making?"', tone: 'a' }],
      [{ text: 'Pull remote colleagues in ' }, { text: 'by name with open questions', tone: 'b' }, { text: '.' }],
      [{ text: 'Keep shared links in chat and ' }, { text: 'defer tangents with a clear date', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b13-q1',
        kind: 'choice',
        context: 'Three people in the Tokyo conference room agree enthusiastically, while two remote Singapore teammates have not spoken.',
        question: 'What should the chair do before calling it decided?',
        options: [
          { id: 'a', text: 'Close the call early since the room agreed.', correct: false, feedback: 'Room bias misses critical remote operational constraints.' },
          { id: 'b', text: '"Before we lock this, Priya and Sam in Singapore, what looks tricky on your side? Happy to take comments in chat too."', correct: true, feedback: 'Actively includes remote colleagues and offers a comfortable written channel.' },
          { id: 'c', text: '"Why is Singapore so quiet today?"', correct: false, feedback: 'Puts remote staff on the spot awkwardly.' },
        ],
      },
      {
        id: 'b13-q2',
        kind: 'choice',
        context: 'Someone starts a 10-minute debate about next year\'s logo colors during an urgent Q2 shipping meeting.',
        question: 'How do you refocus without sounding dismissive?',
        options: [
          { id: 'a', text: 'That doesn\'t matter, stop talking about logos.', correct: false, feedback: 'Rude and creates social friction.' },
          { id: 'b', text: 'Good topic for Brand, though it won\'t change today\'s shipping decision. I\'ll log it for Friday\'s marketing sync so we can close freight now.', correct: true, feedback: 'Validates, gives it a real home, and protects the meeting goal.' },
          { id: 'c', text: 'Let them talk for 15 minutes and run out of time.', correct: false, feedback: 'Derails the actual priority.' },
        ],
      },
      {
        id: 'b13-q3',
        kind: 'rewrite',
        context: 'Challenge a plan assuming all European customers want monthly billing without asking them first.',
        question: 'Write one assumption-testing question:',
        sampleAnswer: 'This plan assumes European buyers prefer monthly billing. What happens if larger chains require annual invoicing, and can we check with three accounts first?',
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
      alt: 'Specialist gesturing warmly beside a clean screen for an attentive small leadership group',
      tone: 'b',
    },
    ideaHeading: 'Lead with the result, stay honest on limits, defer cleanly',
    ideaExplain: 'Briefing leadership is not a lecture. Give the problem, measured change, honest limit, and exact ask in two minutes, then handle tough Q&A without guessing.',
    heroes: [
      {
        cueId: 'b14-h1',
        parts: [
          { text: 'Lookup time fell ' },
          { text: 'from 60s to 40s', tone: 'a', arrow: 'clear baseline', pos: 'top' },
          { text: ', though ' },
          { text: 'total shift savings', tone: 'b', arrow: 'honest boundary', pos: 'bottom', align: 'center' },
          { text: ' are not measured yet.' },
        ],
      },
      {
        cueId: 'b14-h2',
        parts: [
          { text: 'I don\'t have that figure to hand.', tone: 'a', arrow: 'zero guessing', pos: 'bottom', align: 'right' },
          { text: ' I\'ll ' },
          { text: 'send it by noon', tone: 'b', arrow: 'reliable follow-up', pos: 'bottom', align: 'left' },
          { text: '.' },
        ],
      },
    ],
    note: [
      { text: 'Never invent a missing number to sound smart, and if a ' },
      { text: 'live demo fails', underline: true },
      { text: ', switch calmly to backup slides or recording while noting ' },
      { text: 'it is yesterday\'s build', underline: true },
      { text: '.' },
    ],
    workspaceDemo: {
      heading: 'Hear an executive Q&A exchange',
      kind: 'call-xray',
      setting: 'room',
      callTitle: '2-Minute Pilot Briefing & CFO Q&A',
      groupCueId: 'b14-dlg',
      participants: [
        { speaker: 'A', name: 'David', initials: 'DV', city: 'Chicago', accent: 'US', tone: 'plum' },
        { speaker: 'B', name: 'CFO', initials: 'CF', city: 'London', accent: 'UK', tone: 'teal' },
      ],
      turns: [
        { id: 't1', speaker: 'A', name: 'David', role: 'Ops Analyst', accent: 'US', text: 'In our one-week trial, median lookup time fell from 60 seconds to 40. I\'m asking to approve a two-week pilot across two more hubs on existing tablets.', cueId: 'b14-t1' },
        { id: 't2', speaker: 'B', name: 'CFO', role: 'Finance', accent: 'UK', text: 'So can we claim this cuts total warehouse labor costs by a third, and what is the vendor support fee?', cueId: 'b14-t2' },
        {
          id: 't3',
          speaker: 'A',
          name: 'David',
          role: 'Ops Analyst',
          accent: 'US',
          text: 'Two questions there. First, not yet: lookup time fell by one-third, but we haven\'t measured total shift savings. Second, I don\'t have the final support quote to hand; I\'ll confirm it by noon tomorrow before asking for any purchase budget.',
          subtext: 'Splits the two-part question, refuses an inflated claim, and defers the missing number cleanly.',
          cueId: 'b14-t3',
        },
      ],
    },
    phrases: [
      { id: 'b14-p1', cueId: 'b14-p1', runs: [{ text: 'There are two parts there: ', tone: 'a' }, { text: 'I\'ll cover timing, and Noor will take warranty.', tone: 'b' }], intent: 'Split a multi-part question cleanly' },
      { id: 'b14-p2', cueId: 'b14-p2', runs: [{ text: 'The live dashboard isn\'t loading; ', tone: 'warn' }, { text: 'I\'ll show yesterday\'s recording so we stay on time.', tone: 'a' }], intent: 'Recover smoothly from a broken demo' },
      { id: 'b14-p3', cueId: 'b14-p3', runs: [{ text: 'The short answer is yes, ', tone: 'a' }, { text: 'provided customs clears by Thursday.', tone: 'b' }], intent: 'Answer first, qualify second' },
      { id: 'b14-p4', cueId: 'b14-p4', runs: [{ text: 'I can\'t share individual pay figures; ', tone: 'b' }, { text: 'I can walk through our band policy.', tone: 'a' }], intent: 'Protect confidential data calmly' },
    ],
    contrasts: [
      { insteadOf: 'Uh, yeah, probably about 30% labor savings, give or take.', say: 'Lookup dropped 33%, though we need the two-week pilot to verify total shift savings.' },
      { insteadOf: 'Sorry, let me click around for 5 minutes to find that number.', say: 'I don\'t have the exact support fee to hand; I\'ll email it by noon tomorrow.' },
    ],
    recapPoints: [
      [{ text: 'Brief in 4 beats: ' }, { text: 'Problem -> Measured result -> Honest limit -> Exact ask', tone: 'a' }, { text: '.' }],
      [{ text: 'In tough Q&A: ' }, { text: 'split multi-part questions, hand off to specialists, or defer cleanly', tone: 'b' }, { text: '.' }],
      [{ text: 'Refusing to exaggerate results ' }, { text: 'builds executive trust instantly', tone: 'a' }, { text: '.' }],
    ],
    practice: [
      {
        id: 'b14-q1',
        kind: 'choice',
        context: 'During your 2-minute update, an executive asks for last quarter\'s exact Singapore freight spend, which is not in your deck.',
        question: 'How should you respond?',
        options: [
          { id: 'a', text: 'Guess "$50,000 or so" so you look prepared.', correct: false, feedback: 'Wrong numbers in executive reviews destroy credibility fast.' },
          { id: 'b', text: 'I don\'t have the exact Q1 Singapore freight figure to hand. I\'ll pull it from Finance and send it by 14:00 JST today.', correct: true, feedback: 'Composed, accurate, and dependable.' },
          { id: 'c', text: 'Answer a completely different question about Tokyo revenue.', correct: false, feedback: 'Executives spot dodging immediately.' },
        ],
      },
      {
        id: 'b14-q2',
        kind: 'choice',
        context: 'Your live product demo freezes right in front of three directors.',
        question: 'What keeps control of the room?',
        options: [
          { id: 'a', text: 'Spend four tense minutes refreshing the browser in silence.', correct: false, feedback: 'Drains energy and wastes executive time.' },
          { id: 'b', text: 'The staging server is slow right now. I\'ll walk through yesterday\'s recorded capture so you see the exact flow, and share live access afterward.', correct: true, feedback: 'Calm, honest, and respects everyone\'s calendar.' },
          { id: 'c', text: 'Pretend the recorded video is live.', correct: false, feedback: 'Misrepresenting a recording breaks trust if anyone notices.' },
        ],
      },
      {
        id: 'b14-q3',
        kind: 'rewrite',
        context: 'Answer a two-part question: you know delivery is May 20, while your colleague Priya owns compliance details.',
        question: 'Write a crisp split-and-handoff reply:',
        sampleAnswer: 'There are two parts there. I\'ll take timing: delivery is scheduled for May 20. Over to Priya for the compliance details.',
        checkKeywords: ['two', 'may 20', 'priya'],
        hint: 'Acknowledge both parts, answer May 20 first, and hand compliance to Priya.',
      },
    ],
  },
}
