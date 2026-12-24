import type { ListeningWalkthrough, ReadingWalkthrough } from '../types'

// Solved exam walkthroughs for Listening (Parts 1-4) and Reading (Academic P1-P3 + GT S1-S3).
// Every annotation phrase appears verbatim in ascending order inside its text, and every
// Reading evidenceQuote appears verbatim inside its matching paragraph.

export const LISTENING_WALKTHROUGHS: ListeningWalkthrough[] = [
  {
    id: 'lw-p1',
    part: 1,
    title: 'Community Astronomy Club: Telescope Loan & Star Party Booking',
    context: 'A postgraduate student calls a local astronomy society coordinator to join the club and book a place at an upcoming observing night.',
    accent: 'British coordinator + Australian caller',
    audioId: 'lw-p1',
    preReadHint:
      'Form Completion (ONE WORD AND/OR A NUMBER): predict a date for Q1, a UK postcode for Q2, a fee figure for Q3, and a singular noun item for Q4.',
    transcript: [
      {
        speaker: 'Coordinator (British)',
        text: 'Good morning, Clifton Observatory Society, Martin speaking. How can I help?',
      },
      {
        speaker: 'Liam (Australian)',
        text: 'Hi Martin, my name is Liam Mercer. I saw your flyer at the university library about borrowing a club telescope and coming along to the next hillside star party.',
      },
      {
        speaker: 'Coordinator (British)',
        text: 'Lovely, let me open a booking sheet for you. First, about the star party date: our autumn calendar originally listed Saturday 12 October, but the hilltop car park is closed that weekend for drainage work. So we shifted the public viewing night to 19 October instead.',
        annotations: [
          {
            phrase: 'First, about the star party date:',
            tag: 'cue',
            note: 'Signals Q1 is live immediately so you focus on the date field.',
          },
          {
            phrase: 'Saturday 12 October',
            tag: 'trap',
            note: 'Outdated original date cancelled due to car park drainage work.',
          },
          {
            phrase: '19 October',
            tag: 'ans',
            note: 'Final confirmed date after the pivot phrase "shifted ... instead".',
          },
        ],
      },
      {
        speaker: 'Liam (Australian)',
        text: '19 October works even better for me, actually. What details do you need for the telescope loan form?',
      },
      {
        speaker: 'Coordinator (British)',
        text: 'Just your residential postcode for our equipment insurance log, please.',
        annotations: [
          {
            phrase: 'residential postcode',
            tag: 'cue',
            note: 'Signals Q2 is coming in the caller\'s next turn.',
          },
        ],
      },
      {
        speaker: 'Liam (Australian)',
        text: 'Sure, it is B-S-8, 4-M-R. Oh, hang on, I keep mixing up my old flat! The letter is N for November, not M. So that is BS8 4NR.',
        annotations: [
          {
            phrase: 'B-S-8, 4-M-R',
            tag: 'trap',
            note: 'Caller reads an old flat letter first; never stop listening before the speaker finishes.',
          },
          {
            phrase: 'Oh, hang on, I keep mixing up my old flat!',
            tag: 'cue',
            note: 'Self-correction cue warning that the previous postcode will be overwritten.',
          },
          {
            phrase: 'BS8 4NR',
            tag: 'ans',
            note: 'Confirmed final postcode with N explicitly clarified ("N for November").',
          },
        ],
      },
      {
        speaker: 'Coordinator (British)',
        text: 'Got it, BS8 4NR. Now, regarding annual membership fees: our standard adult rate is 45 pounds a year. Since you mentioned the university library, are you enrolled full-time? Full-time students pay the concession rate of 28 pounds. We also take a 15-pound refundable deposit when you collect a telescope, though you get that back on return.',
        annotations: [
          {
            phrase: 'annual membership fees:',
            tag: 'cue',
            note: 'Signposts Q3 (concession membership fee).',
          },
          {
            phrase: '45 pounds',
            tag: 'trap',
            note: 'Standard adult fee, not the concession fee asked for in the form.',
          },
          {
            phrase: '28 pounds',
            tag: 'ans',
            note: 'Exact annual concession membership rate for full-time students.',
          },
          {
            phrase: '15-pound refundable deposit',
            tag: 'trap',
            note: 'Separate refundable telescope deposit, not the membership fee.',
          },
        ],
      },
      {
        speaker: 'Liam (Australian)',
        text: 'Yes, I am a full-time postgraduate, so I will bring my student card. Is there any gear I should bring on the night?',
        annotations: [
          {
            phrase: 'any gear I should bring',
            tag: 'cue',
            note: 'Triggers Q4 (required personal item to pack).',
          },
        ],
      },
      {
        speaker: 'Coordinator (British)',
        text: 'Please leave bright white torches at home, because they spoil everyone\'s night vision; we lend red-light lamps at the gate. You do not need your own binoculars either, since four club scopes will be set up. The one thing I strongly recommend packing is a thick blanket, as the hilltop grass turns damp and bitter once the dew drops.',
        annotations: [
          {
            phrase: 'bright white torches',
            tag: 'trap',
            note: 'Explicitly banned item ("leave ... at home").',
          },
          {
            phrase: 'binoculars',
            tag: 'trap',
            note: 'Ruled out as unnecessary ("do not need").',
          },
          {
            phrase: 'blanket',
            tag: 'ans',
            note: 'Single required noun after "strongly recommend packing is a thick ...".',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Form Completion (ONE WORD AND/OR A NUMBER)',
        prompt: 'Rescheduled star party date: Saturday ____',
        answer: '19 October',
        accepted: ['19 October', 'October 19', '19th October', '19 Oct'],
        distractor: '12 October (original date cancelled for car park drainage work)',
        why: 'The coordinator rejects 12 October because the hilltop car park is closed and confirms the event moved to 19 October.',
        cuePhrase: 'shifted the public viewing night to 19 October instead',
      },
      {
        number: 2,
        format: 'Form Completion (POSTCODE)',
        prompt: 'Member residential postcode: ____',
        answer: 'BS8 4NR',
        accepted: ['BS8 4NR', 'BS84NR', 'bs8 4nr'],
        distractor: 'BS8 4MR (the caller\'s old flat letter before self-correction)',
        why: 'Liam initially says 4-M-R, immediately catches his slip, and confirms N for November to give BS8 4NR.',
        cuePhrase: 'The letter is N for November, not M. So that is BS8 4NR.',
      },
      {
        number: 3,
        format: 'Form Completion (ONE NUMBER)',
        prompt: 'Annual concession membership fee: £____',
        answer: '28',
        accepted: ['28', '£28', '28 pounds'],
        distractor: '45 (standard adult fee) and 15 (refundable telescope loan deposit)',
        why: 'Three amounts appear in one turn; only £28 matches the concession annual membership fee for a full-time student.',
        cuePhrase: 'Full-time students pay the concession rate of 28 pounds.',
      },
      {
        number: 4,
        format: 'Form Completion (ONE WORD ONLY)',
        prompt: 'Recommended item to pack for the hilltop: a warm ____',
        answer: 'blanket',
        accepted: ['blanket'],
        distractor: 'torches (banned) and binoculars (not needed)',
        why: 'Torches are prohibited and binoculars are unnecessary; "blanket" is the single noun recommended and fits the ONE WORD ONLY ceiling.',
        cuePhrase: 'strongly recommend packing is a thick blanket',
      },
    ],
  },

  {
    id: 'lw-p2',
    part: 2,
    title: 'Botanical Glasshouse Conservatory: Guided Orientation',
    context: 'A conservatory guide welcomes visitors inside the South Gate and explains the layout, relocated exhibits, accessibility route, and misting times.',
    accent: 'Australian monologue',
    audioId: 'lw-p2',
    preReadHint:
      'Map/Location + MCQ: anchor yourself facing north from the South Gate across the central Lily Pond, and watch for tense shifts marking relocated zones.',
    transcript: [
      {
        speaker: 'Guide (Australian)',
        text: 'Welcome everyone to the Harbour Botanical Glasshouse. Right now we are standing just inside the South Gate, looking straight north toward the central Lily Pond. If you glance at your map, the Seed Cafe sits over in the south-east corner behind us. To find our shaded Fern Grotto, walk straight north past the pond and take the right-hand sandstone fork right into the north-east corner of the main dome.',
        annotations: [
          {
            phrase: 'standing just inside the South Gate, looking straight north',
            tag: 'cue',
            note: 'Establishes your exact starting orientation and compass direction.',
          },
          {
            phrase: 'south-east corner',
            tag: 'trap',
            note: 'Compass decoy belonging to the Seed Cafe, not the Fern Grotto.',
          },
          {
            phrase: 'north-east corner',
            tag: 'ans',
            note: 'Exact map position reached after passing north of the pond and forking right.',
          },
        ],
      },
      {
        speaker: 'Guide (Australian)',
        text: 'Next, a quick update on our Rare Orchid Collection. For nearly thirty years those orchids occupied the West Annex, and a few older printed brochures still list them there. Following last winter\'s roof glazing, however, we moved the entire collection upstairs to the South Mezzanine for steadier light, while the West Annex now serves strictly as a staff potting store.',
        annotations: [
          {
            phrase: 'a quick update on our Rare Orchid Collection',
            tag: 'cue',
            note: 'Signals Q2 is live.',
          },
          {
            phrase: 'occupied the West Annex',
            tag: 'trap',
            note: 'Classic old-vs-new location trap marked by past tense ("For nearly thirty years ... occupied").',
          },
          {
            phrase: 'moved the entire collection upstairs to the South Mezzanine',
            tag: 'ans',
            note: 'Current relocated position after the contrast cue "however".',
          },
        ],
      },
      {
        speaker: 'Guide (Australian)',
        text: 'Before we split up, one accessibility note for anyone using a wheelchair or pram inside the Arid Dome. You may have noticed the visitor lift in the main foyer, and I am glad to say the upper viewing bridge reopened last Tuesday after repairs. Inside the Arid Dome itself, the central desert path drops down three pebble steps, so look left for our paved ramped bypass curving smoothly around the cactus bed to the exit.',
        annotations: [
          {
            phrase: 'one accessibility note for anyone using a wheelchair or pram inside the Arid Dome',
            tag: 'cue',
            note: 'Locks onto Q3\'s exact venue (Arid Dome).',
          },
          {
            phrase: 'upper viewing bridge reopened last Tuesday',
            tag: 'trap',
            note: 'Disproves the distractor claiming the upper walkway is currently closed.',
          },
          {
            phrase: 'paved ramped bypass curving smoothly around the cactus bed',
            tag: 'ans',
            note: 'Direct paraphrase of the correct accessibility option.',
          },
        ],
      },
      {
        speaker: 'Guide (Australian)',
        text: 'Finally, if you want photographs inside the Tropical House without mist on your lens, check the clock. During peak summer heatwaves we used to trigger the overhead misters every 15 minutes, which kept the glass constantly fogged. Under our current autumn schedule, the nozzles spray for ninety seconds every 40 minutes, starting at ten past the hour.',
        annotations: [
          {
            phrase: 'inside the Tropical House without mist on your lens',
            tag: 'cue',
            note: 'Signals Q4 (Tropical House misting schedule).',
          },
          {
            phrase: 'used to trigger the overhead misters every 15 minutes',
            tag: 'trap',
            note: 'Former summer interval signalled by "used to".',
          },
          {
            phrase: 'every 40 minutes',
            tag: 'ans',
            note: 'Current autumn misting interval (watch out for "ninety seconds", which is duration, not interval).',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Map Location (A / B / C)',
        prompt:
          'Where is the Fern Grotto located on the conservatory map? (A: North-west corner / B: North-east corner / C: South-east corner)',
        answer: 'B',
        accepted: ['B', 'North-east corner', 'north-east corner', 'northeast corner'],
        distractor: 'South-east corner (location of the Seed Cafe)',
        why: 'Facing north from the South Gate, walking past the Lily Pond and taking the right-hand fork leads into the north-east corner.',
        cuePhrase: 'take the right-hand sandstone fork right into the north-east corner',
      },
      {
        number: 2,
        format: 'Map Location (A / B / C)',
        prompt:
          'Where is the Rare Orchid Collection currently housed? (A: West Annex / B: North Terrace / C: South Mezzanine)',
        answer: 'C',
        accepted: ['C', 'South Mezzanine', 'south mezzanine'],
        distractor: 'West Annex (former site for thirty years, now a potting store)',
        why: 'Past tense ("occupied", "older printed brochures") eliminates the West Annex; the orchids moved upstairs to the South Mezzanine.',
        cuePhrase: 'moved the entire collection upstairs to the South Mezzanine',
      },
      {
        number: 3,
        format: 'Multiple Choice (A / B / C)',
        prompt:
          'What accessibility feature applies inside the Arid Dome? (A: A separate foyer lift is required / B: The upper walkway is currently closed / C: A ramped bypass avoids the pebble steps)',
        answer: 'C',
        accepted: ['C', 'A ramped bypass avoids the pebble steps', 'ramped bypass'],
        distractor: 'Foyer lift (in main building, not Arid Dome) and upper bridge (already reopened Tuesday)',
        why: 'The guide explicitly states a paved ramped bypass curves left around the cactus bed to avoid the three pebble steps inside the Arid Dome.',
        cuePhrase: 'paved ramped bypass curving smoothly around the cactus bed',
      },
      {
        number: 4,
        format: 'Note Completion (ONE NUMBER)',
        prompt: 'Under the current schedule, Tropical House misting runs every ____ minutes.',
        answer: '40',
        accepted: ['40', 'forty'],
        distractor: '15 (old summer schedule) and 90 seconds (spray duration, not frequency)',
        why: 'The autumn schedule fires the nozzles every 40 minutes; 15 minutes is past tense ("used to trigger") and ninety seconds is how long each spray lasts.',
        cuePhrase: 'Under our current autumn schedule, the nozzles spray for ninety seconds every 40 minutes',
      },
    ],
  },

  {
    id: 'lw-p3',
    part: 3,
    title: 'Industrial Design Tutorial: Biodegradable Mycelium Acoustic Panels',
    context: 'A Canadian industrial design student reviews her prototype materials, surface coating budget, and lab testing plan with her British materials tutor.',
    accent: 'British tutor + Canadian student',
    audioId: 'lw-p3',
    preReadHint:
      'MCQ + Matching: listen past polite openings ("On paper that looks tidy...") for vetoes, trade-offs, and the final agreed plan.',
    transcript: [
      {
        speaker: 'Chloe (Canadian)',
        text: 'Thanks for seeing me, Dr Patel. For the biodegradable acoustic tile project, I was planning to grow the mushroom mycelium on chopped hemp stalks. They give a clean fibre texture and seem to resist warping during drying.',
        annotations: [
          {
            phrase: 'grow the mushroom mycelium on chopped hemp stalks',
            tag: 'cue',
            note: 'Introduces Q1\'s topic (why the tutor advises against hemp stalks).',
          },
        ],
      },
      {
        speaker: 'Dr Patel (British)',
        text: 'On paper hemp is attractive, and moisture uptake is actually easy to control once the panels are kiln-dried, nor does it overheat the trays. My real hesitation is supply reliability: the regional mills only release surplus stalks right after the autumn harvest, so if a test batch contaminates you could be stuck waiting months for stock. Sawdust waste from the campus carpentry shop is available every week.',
        annotations: [
          {
            phrase: 'moisture uptake is actually easy to control',
            tag: 'trap',
            note: 'Explicitly eliminates option A (too much moisture) and option C (overheating).',
          },
          {
            phrase: 'My real hesitation is supply reliability: the regional mills only release surplus stalks right after the autumn harvest',
            tag: 'ans',
            note: 'Polite British tutor veto pinpointing inconsistent local supply (option B).',
          },
        ],
      },
      {
        speaker: 'Chloe (Canadian)',
        text: 'Fair point, I cannot risk a dead halt mid-term. Okay, campus sawdust it is. Next is the outer finish. I priced up food-grade beeswax, which looks gorgeous, except buying enough for twenty prototypes eats nearly half my materials grant. Should I just leave the tiles uncoated to stay on budget?',
        annotations: [
          {
            phrase: 'Next is the outer finish.',
            tag: 'cue',
            note: 'Transitions cleanly to Q2 (budget vs durability trade-off).',
          },
          {
            phrase: 'beeswax, which looks gorgeous, except buying enough for twenty prototypes eats nearly half my materials grant',
            tag: 'trap',
            note: 'Beeswax is floated then ruled out on cost.',
          },
        ],
      },
      {
        speaker: 'Dr Patel (British)',
        text: 'Leaving mycelium completely raw is risky because the edges crumble when lab technicians clamp samples into rigs. What if you brush on a very thin coat of raw linseed oil? It stays fully compostable, costs pennies per panel, and seals the surface well enough for normal studio handling.',
        annotations: [
          {
            phrase: 'Leaving mycelium completely raw is risky',
            tag: 'trap',
            note: 'Tutor vetoes option B (skipping sealing altogether).',
          },
          {
            phrase: 'brush on a very thin coat of raw linseed oil',
            tag: 'ans',
            note: 'Balanced compromise balancing cost and basic durability (option C).',
          },
        ],
      },
      {
        speaker: 'Chloe (Canadian)',
        text: 'That hits the middle ground cleanly. Now, for measuring sound absorption, I hoped to book the main reverberation room next Monday.',
        annotations: [
          {
            phrase: 'measuring sound absorption',
            tag: 'cue',
            note: 'Signals Q3 (first agreed testing method).',
          },
          {
            phrase: 'book the main reverberation room',
            tag: 'trap',
            note: 'Student\'s initial idea before the tutor points out the sample-size bottleneck.',
          },
        ],
      },
      {
        speaker: 'Dr Patel (British)',
        text: 'Hold off on the reverberation room until you have twenty full-sized panels cured. To test density ratios quickly this week, start with the impedance tube: you only need three small circular cores, and it maps mid-frequency absorption in a single afternoon. Once you pick the winning mix, then cast the full set for the big chamber.',
        annotations: [
          {
            phrase: 'start with the impedance tube',
            tag: 'ans',
            note: 'Direct agreed first testing stage (option B).',
          },
        ],
      },
      {
        speaker: 'Chloe (Canadian)',
        text: 'Smart, that saves me casting failed full-size tiles. Before Friday\'s safety and ethics sign-off, I already tightened my literature comparison table and updated the cost spreadsheet. Is anything else still missing?',
        annotations: [
          {
            phrase: 'Before Friday\'s safety and ethics sign-off',
            tag: 'cue',
            note: 'Signals Q4 (document still needing revision).',
          },
          {
            phrase: 'already tightened my literature comparison table and updated the cost spreadsheet',
            tag: 'trap',
            note: 'Both B and C are already complete, eliminating them as next actions.',
          },
        ],
      },
      {
        speaker: 'Dr Patel (British)',
        text: 'Both of those look sharp. The one section the lab safety officer will bounce back is your fungal sterilisation log: right now it just says "heat-treated", whereas you need exact autoclave temperature and minutes proving no live spores remain after moulding.',
        annotations: [
          {
            phrase: 'fungal sterilisation log',
            tag: 'ans',
            note: 'Exact item requiring revision before Friday sign-off (option A).',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Multiple Choice (A / B / C)',
        prompt:
          'Why does Dr Patel advise against using hemp stalks? (A: They retain too much moisture / B: Local suppliers cannot guarantee steady stock / C: They raise curing temperatures too high)',
        answer: 'B',
        accepted: ['B', 'Local suppliers cannot guarantee steady stock'],
        distractor: 'Moisture uptake (manageable once dried) and overheating (explicitly ruled out)',
        why: 'Dr Patel uses a polite concession ("On paper hemp is attractive") before stating the real deal-breaker: mills only release stalks once a year after harvest.',
        cuePhrase: 'My real hesitation is supply reliability',
      },
      {
        number: 2,
        format: 'Multiple Choice (A / B / C)',
        prompt:
          'What compromise do they agree on for the surface coating? (A: Buy beeswax despite the high cost / B: Leave tiles unsealed to save money / C: Apply a thin linseed-oil finish for basic wear resistance)',
        answer: 'C',
        accepted: ['C', 'Apply a thin linseed-oil finish for basic wear resistance', 'linseed oil'],
        distractor: 'Beeswax (too expensive for the grant) and unsealed tiles (edges crumble during clamping)',
        why: 'Chloe agrees that raw linseed oil "hits the middle ground cleanly" between cost, compostability, and handling durability.',
        cuePhrase: 'brush on a very thin coat of raw linseed oil',
      },
      {
        number: 3,
        format: 'Matching (A / B / C)',
        prompt:
          'Which acoustic test will Chloe run first? (A: Reverberation room trial / B: Impedance tube scan / C: Office wall field trial)',
        answer: 'B',
        accepted: ['B', 'Impedance tube scan', 'impedance tube'],
        distractor: 'Reverberation room (postponed until twenty full-size panels are cured)',
        why: 'Dr Patel recommends starting with the impedance tube on three small cores before casting a full batch, and Chloe accepts.',
        cuePhrase: 'start with the impedance tube',
      },
      {
        number: 4,
        format: 'Matching (A / B / C)',
        prompt:
          'Which document must Chloe revise before Friday\'s sign-off? (A: The fungal sterilisation log / B: The cost spreadsheet / C: The literature comparison table)',
        answer: 'A',
        accepted: ['A', 'The fungal sterilisation log', 'sterilisation log', 'sterilization log'],
        distractor: 'Literature table and cost spreadsheet (both already finished and approved)',
        why: 'Dr Patel praises the table and spreadsheet, then warns that the safety officer will reject the sterilisation log without exact autoclave settings.',
        cuePhrase: 'The one section the lab safety officer will bounce back is your fungal sterilisation log',
      },
    ],
  },

  {
    id: 'lw-p4',
    part: 4,
    title: 'Roman History Lecture: Inside the Cursus Publicus Relay Network',
    context: 'A university history lecturer explains the original mandate, station spacing, travel permits, and municipal funding of the Roman Empire\'s state courier system.',
    accent: 'British academic lecturer',
    audioId: 'lw-p4',
    preReadHint:
      'Note Completion (ONE WORD ONLY): map all four grammar slots first (Q1 uncountable/singular noun, Q2 plural noun paralleling "horses", Q3 singular noun after "a stamped", Q4 plural noun for staff pay).',
    transcript: [
      {
        speaker: 'Lecturer (British)',
        text: 'Today we are examining the Cursus Publicus, the state courier network that held the Roman Empire together across three continents. Despite its Latin name, it was never a public mail service in the modern sense. Private merchants were excluded, and personal letters travelled separately via friends or travellers. Emperor Augustus originally created the system strictly to transmit military intelligence and provincial taxation across distant frontiers without delay.',
        annotations: [
          {
            phrase: 'personal letters',
            tag: 'trap',
            note: 'Explicitly excluded from the relay, matching the parenthetical note.',
          },
          {
            phrase: 'Emperor Augustus originally created the system',
            tag: 'cue',
            note: 'Paraphrases the note heading "Early purpose: Established under Augustus".',
          },
          {
            phrase: 'taxation',
            tag: 'ans',
            note: 'Exact ONE WORD ONLY noun pairing with "provincial ____".',
          },
        ],
      },
      {
        speaker: 'Lecturer (British)',
        text: 'Turning now to how the road infrastructure actually worked, Roman engineers spaced two distinct kinds of station along major paved highways. Larger overnight inns called mansiones offered dining rooms and sleeping quarters roughly a day\'s journey apart. Between them, every ten to twelve Roman miles, stood smaller changing posts known as mutationes. Travellers did not sleep at a mutatio; instead, these relay stops kept fresh horses and wagons ready so couriers could swap tired teams in minutes.',
        annotations: [
          {
            phrase: 'Turning now to how the road infrastructure actually worked',
            tag: 'cue',
            note: 'Signpost shifting cleanly into Q2 (station spacing).',
          },
          {
            phrase: 'sleeping quarters',
            tag: 'trap',
            note: 'Belongs to larger mansiones, not the smaller mutationes asked in Q2.',
          },
          {
            phrase: 'wagons',
            tag: 'ans',
            note: 'Plural noun required to parallel "fresh horses and ____" (singular "wagon" loses the mark).',
          },
        ],
      },
      {
        speaker: 'Lecturer (British)',
        text: 'Of course, maintaining hundreds of spare animals created constant temptation for abuse, so Rome imposed strict access control. Wearing a soldier\'s cloak or flashing a military badge was never sufficient on its own. Every authorised courier had to present a stamped diploma signed by the emperor or a provincial governor, specifying both the route and the exact number of mounts permitted.',
        annotations: [
          {
            phrase: 'imposed strict access control',
            tag: 'cue',
            note: 'Matches the Q3 note stem "Access control".',
          },
          {
            phrase: 'military badge',
            tag: 'trap',
            note: 'Ruled out by "never sufficient on its own".',
          },
          {
            phrase: 'diploma',
            tag: 'ans',
            note: 'Exact singular noun following "a stamped ____".',
          },
        ],
      },
      {
        speaker: 'Lecturer (British)',
        text: 'Finally, consider the hidden financial burden that kept this remarkable speed running. Historians stress that Rome\'s central treasury contributed surprisingly little to routine upkeep, stepping in mainly for major stone bridges. Instead, nearby municipalities along the highway were legally compelled to fund animal fodder, wheel repairs, and staff salaries straight out of their own civic budgets, a duty that impoverished many small frontier towns.',
        annotations: [
          {
            phrase: 'Finally, consider the hidden financial burden',
            tag: 'cue',
            note: 'Final signpost moving directly to Q4.',
          },
          {
            phrase: 'major stone bridges',
            tag: 'trap',
            note: 'Funded by the central treasury, not the local municipal budget item tested in Q4.',
          },
          {
            phrase: 'salaries',
            tag: 'ans',
            note: 'Plural noun fitting "staff ____" (check exact spelling and final -ies plural).',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Note Completion (ONE WORD ONLY)',
        prompt: 'Early purpose: Restricted to military intelligence and provincial ____ (private mail barred).',
        answer: 'taxation',
        accepted: ['taxation'],
        distractor: 'personal letters (excluded from the state network)',
        why: 'Augustus restricted the Cursus Publicus to military intelligence and provincial taxation; "taxation" fits the noun slot verbatim.',
        cuePhrase: 'strictly to transmit military intelligence and provincial taxation',
      },
      {
        number: 2,
        format: 'Note Completion (ONE WORD ONLY)',
        prompt: 'Changing posts (mutationes): Supplied fresh horses and ____ every 10-12 Roman miles.',
        answer: 'wagons',
        accepted: ['wagons'],
        distractor: 'sleeping quarters (offered only at larger mansiones)',
        why: 'The plural noun "wagons" parallels "horses" and reflects what smaller mutationes supplied; omitting the plural -s makes the grammar fail.',
        cuePhrase: 'kept fresh horses and wagons ready',
      },
      {
        number: 3,
        format: 'Note Completion (ONE WORD ONLY)',
        prompt: 'Access control: Riders had to show a stamped ____ authorised by the emperor or governor.',
        answer: 'diploma',
        accepted: ['diploma'],
        distractor: 'military badge (explicitly stated as insufficient on its own)',
        why: 'The historical travel warrant was called a diploma, and the indefinite article "a stamped" confirms a singular countable noun.',
        cuePhrase: 'present a stamped diploma signed by the emperor or a provincial governor',
      },
      {
        number: 4,
        format: 'Note Completion (ONE WORD ONLY)',
        prompt: 'Municipal cost: Nearby towns funded fodder, repairs, and staff ____ from local budgets.',
        answer: 'salaries',
        accepted: ['salaries'],
        distractor: 'stone bridges (covered by the central treasury in Rome)',
        why: 'Local civic budgets covered fodder, wheel repairs, and staff salaries; spelling the plural -ies cleanly is essential.',
        cuePhrase: 'fund animal fodder, wheel repairs, and staff salaries',
      },
    ],
  },
]

export const READING_WALKTHROUGHS: ReadingWalkthrough[] = [
  // ACADEMIC PASSAGE 1
  {
    id: 'rw-ac-p1',
    track: 'academic',
    part: 1,
    title: 'How Antarctic Icefish Survive Without Red Blood Cells',
    formatFocus: 'True / False / Not Given + 3-Second Negation Test',
    methodSteps: [
      'Underline concrete anchors in Q1-Q4 (tropical seas, scaleless skin, enlarged hearts, warming temperatures) before reading.',
      'Locate each anchor in order across Paragraphs A to C and read the complete surrounding sentences slowly.',
      'Apply the 3-Second Negation Test: flip the statement to its opposite; if the text matches the opposite, pick FALSE; if neither is confirmed, pick NOT GIVEN.',
    ],
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'In the sub-zero waters encircling Antarctica, members of the crocodile icefish family (Channichthyidae) break a rule once thought universal among backboned animals: their blood contains neither haemoglobin nor functional red blood cells. Instead of crimson, their circulatory fluid runs almost completely transparent. When polar biologists first examined these specimens in the mid-twentieth century, the survival of a vertebrate without oxygen-carrying pigment seemed baffling. Part of the explanation lies in basic fluid chemistry, because cold water holds far more dissolved oxygen than warm tropical seas, turning the Southern Ocean into an unusually oxygen-rich medium.',
        annotations: [
          {
            phrase: 'Part of the explanation lies in basic fluid chemistry',
            tag: 'cue',
            note: 'Signals the scientific reason tested in Q1.',
          },
          {
            phrase: 'cold water holds far more dissolved oxygen than warm tropical seas',
            tag: 'ans',
            note: 'Direct paraphrase confirming Q1 is TRUE.',
          },
        ],
      },
      {
        label: 'Paragraph B',
        text: 'Ambient seawater chemistry alone, however, cannot sustain an active predator. Because clear plasma carries only about one-tenth as much oxygen per millilitre as red blood, icefish rely on dramatic cardiovascular redesigns. Their hearts are roughly four times larger relative to body mass than those of closely related red-blooded Antarctic fish, driving a much greater volume of thin, low-viscosity blood through unusually wide capillaries. Although scaleless skin also allows modest cutaneous oxygen absorption, researchers calculate that gill uptake still supplies the overwhelming majority of metabolic demand.',
        annotations: [
          {
            phrase: 'Although scaleless skin also allows modest cutaneous oxygen absorption',
            tag: 'trap',
            note: 'Concession trap: careless keyword hunters spot "scaleless skin" and pick TRUE without reading the main clause.',
          },
          {
            phrase: 'researchers calculate that gill uptake still supplies the overwhelming majority of metabolic demand',
            tag: 'ans',
            note: 'Directly contradicts "absorb most ... through their scaleless skin", proving Q2 is FALSE.',
          },
        ],
      },
      {
        label: 'Paragraph C',
        text: 'Comparative genomic sequencing indicates the loss of globin genes happened once in an ancestral lineage around five to eight million years ago, when the Southern Ocean cooled rapidly and low ecological competition allowed a normally harmful mutation to persist. That ancient compromise leaves modern icefish tightly bound to polar conditions. Because they depend on high dissolved oxygen and slow metabolic rates, marine physiologists warn that even a two-degree rise in Antarctic sea temperatures could compress their habitable range more sharply than that of red-blooded competitors.',
        annotations: [
          {
            phrase: 'the loss of globin genes happened once in an ancestral lineage around five to eight million years ago',
            tag: 'trap',
            note: 'Gives a date for globin loss only; never states whether enlarged hearts evolved earlier or later (Q3 = NOT GIVEN).',
          },
          {
            phrase: 'even a two-degree rise in Antarctic sea temperatures could compress their habitable range more sharply than that of red-blooded competitors',
            tag: 'ans',
            note: 'Paraphrases "greater threat to the territory of icefish than to that of red-blooded fish", proving Q4 is TRUE.',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt:
          'Cold Southern Ocean water contains a higher concentration of dissolved oxygen than warmer tropical seas.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'TRUE',
        paragraphLabel: 'Paragraph A',
        evidenceQuote: 'cold water holds far more dissolved oxygen than warm tropical seas',
        why: '"Contains a higher concentration" directly paraphrases "holds far more". Flipping the statement ("holds less") contradicts the text.',
        trapNote: 'No trick here; banking clean Q1 accuracy builds momentum for harder items.',
      },
      {
        number: 2,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt:
          'Icefish absorb most of the oxygen their bodies require directly through their scaleless skin.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        paragraphLabel: 'Paragraph B',
        evidenceQuote:
          'researchers calculate that gill uptake still supplies the overwhelming majority of metabolic demand',
        why: 'Skin absorption is only "modest", whereas gills supply the "overwhelming majority". Negating the prompt ("do not absorb most through skin") matches the text.',
        trapNote: 'Keyword-only scanning stops at "scaleless skin also allows ... oxygen absorption" and misses "Although" and "modest".',
      },
      {
        number: 3,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt:
          'Icefish evolved their enlarged hearts several million years before losing their haemoglobin genes.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'the loss of globin genes happened once in an ancestral lineage around five to eight million years ago',
        why: 'Paragraph B describes enlarged hearts and Paragraph C dates the globin gene loss, but the text never states which evolutionary change occurred first.',
        trapNote: 'Seeing both ingredients ("enlarged hearts" and "million years ago") tricks readers into guessing FALSE when no sequence comparison is given.',
      },
      {
        number: 4,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt:
          'Warming sea temperatures pose a greater threat to the territory of icefish than to that of red-blooded fish.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'TRUE',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'even a two-degree rise in Antarctic sea temperatures could compress their habitable range more sharply than that of red-blooded competitors',
        why: '"Compress their habitable range more sharply" directly matches "pose a greater threat to the territory".',
        trapNote: 'Notice how every key word is paraphrased ("warming" -> "two-degree rise", "territory" -> "habitable range").',
      },
    ],
  },

  // ACADEMIC PASSAGE 2
  {
    id: 'rw-ac-p2',
    track: 'academic',
    part: 2,
    title: 'Why Medieval Cathedral Builders Used Flying Buttresses',
    formatFocus: 'Gist-First Matching Headings + Summary Completion',
    methodSteps: [
      'Read each paragraph fully before viewing the headings list and write a 4-word gist of its overall job.',
      'Reject decoy headings that mirror one minor phrase rather than the full paragraph.',
      'For Summary Completion, predict the exact part of speech and plural form before lifting ONE WORD ONLY from the text.',
    ],
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'When eleventh-century European builders began replacing timber roofs with fireproof stone arches, they ran straight into an unforgiving problem of geometry. Unlike wooden trusses that press mostly straight downward, curved stone vaults push outward as well as down, constantly trying to bow tall nave walls apart. Early Romanesque masons answered that lateral thrust with sheer bulk: thick, fortress-like walls pierced only by narrow windows, which kept interiors dim and capped building height well below what church patrons desired.',
        annotations: [
          {
            phrase: 'replacing timber roofs with fireproof stone arches',
            tag: 'ans',
            note: 'Supplies the exact ONE WORD ONLY adjective "fireproof" for Q3.',
          },
          {
            phrase: 'thick, fortress-like walls pierced only by narrow windows, which kept interiors dim and capped building height',
            tag: 'ans',
            note: 'Captures the full paragraph gist for Q1 (how stone roofs forced thick walls, tiny windows, and height limits).',
          },
        ],
      },
      {
        label: 'Paragraph B',
        text: 'Twelfth-century Gothic master masons in northern France broke this impasse by moving the bracing structure outside the building. Rather than thickening the nave wall itself, they bridged open air with slanted stone arches, known as flyers, anchored to heavy outer piers standing clear of the main aisle. By transferring outward vault thrust onto those external frames, builders freed the upper wall from resisting sideways collapse and replaced solid masonry expanses with soaring stained-glass windows.',
        annotations: [
          {
            phrase: 'moving the bracing structure outside the building',
            tag: 'cue',
            note: 'Core topic sentence announcing the Gothic structural breakthrough.',
          },
          {
            phrase: 'anchored to heavy outer piers',
            tag: 'ans',
            note: 'Exact plural noun "piers" matching Q4 ("external stone ____").',
          },
        ],
      },
      {
        label: 'Paragraph C',
        text: 'Modern visitors gazing up at cathedrals such as Bourges or Reims frequently assume that the tall, pointed stone spires crowning each outer buttress pier were added purely for decorative drama. Contemporary finite-element computer models reveal a far more practical engineering role. By stacking extra vertical weight directly over the buttress, these heavy pinnacles redirect the angled thrust downward into the ground, preventing the outer pier from sliding outward under gale-force winds.',
        annotations: [
          {
            phrase: 'added purely for decorative drama',
            tag: 'trap',
            note: 'Common misconception introduced only so the next sentence can overturn it.',
          },
          {
            phrase: 'Contemporary finite-element computer models reveal a far more practical engineering role.',
            tag: 'cue',
            note: 'Pivot showing Paragraph C\'s main point is the hidden structural function of pinnacles.',
          },
          {
            phrase: 'these heavy pinnacles redirect the angled thrust downward into the ground, preventing the outer pier from sliding outward under gale-force winds',
            tag: 'ans',
            note: 'Directly supports heading ii ("The hidden structural role of rooftop pier spires") for Q2.',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Matching Headings',
        prompt: 'Choose the most accurate heading for Paragraph A.',
        options: [
          'i. How early stone roofs restricted window size and height',
          'ii. Why timber framing survived longer in southern Europe',
          'iii. The decorative origins of stained-glass workshops',
          'iv. How wind loading reshaped outer pier foundations',
        ],
        answer: 'i. How early stone roofs restricted window size and height',
        paragraphLabel: 'Paragraph A',
        evidenceQuote:
          'thick, fortress-like walls pierced only by narrow windows, which kept interiors dim and capped building height',
        why: 'Paragraph A moves from the outward push of stone vaults to the resulting thick walls, small windows, and height cap.',
        trapNote: 'Option ii hijacks the single word "timber" from sentence one, even though southern Europe is never mentioned.',
      },
      {
        number: 2,
        format: 'Matching Headings',
        prompt: 'Choose the most accurate heading for Paragraph C.',
        options: [
          'i. Why medieval masons abandoned Bourges Cathedral',
          'ii. The hidden structural role of rooftop pier spires',
          'iii. How glassmakers reduced the weight of cathedral walls',
          'iv. Evidence that medieval stone arches cracked in storms',
        ],
        answer: 'ii. The hidden structural role of rooftop pier spires',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'these heavy pinnacles redirect the angled thrust downward into the ground, preventing the outer pier from sliding outward under gale-force winds',
        why: 'The entire paragraph contrasts visitors\' ornamental assumption with modern models showing how pinnacles stabilize the piers.',
        trapNote: 'Options i and iv recycle surface nouns ("Bourges", "winds/storms") into false claims.',
      },
      {
        number: 3,
        format: 'Summary Completion (ONE WORD ONLY)',
        prompt: 'Eleventh-century masons replaced wooden roofs with stone vaults in order to make ceilings ____.',
        answer: 'fireproof',
        paragraphLabel: 'Paragraph A',
        evidenceQuote: 'replacing timber roofs with fireproof stone arches',
        why: '"Make ceilings ____" requires an adjective describing why stone replaced timber; "fireproof" lifts directly from Paragraph A.',
        trapNote: 'Do not write "curved" or "thick": those describe the geometric problem and wall fix, not the purpose of replacing timber.',
      },
      {
        number: 4,
        format: 'Summary Completion (ONE WORD ONLY)',
        prompt:
          'By channelling outward vault pressure onto heavy external ____, Gothic builders could open upper walls for large windows.',
        answer: 'piers',
        paragraphLabel: 'Paragraph B',
        evidenceQuote: 'anchored to heavy outer piers',
        why: 'With no singular article before "heavy external", a plural noun is required; "outer piers" paraphrases "external piers".',
        trapNote: 'Writing "flyers" misses the target because flyers are the bridging arches that connect to the outer piers.',
      },
    ],
  },

  // ACADEMIC PASSAGE 3
  {
    id: 'rw-ac-p3',
    track: 'academic',
    part: 3,
    title: 'Does Digital Note-Taking Weaken Long-Term Conceptual Recall?',
    formatFocus: 'Yes / No / Not Given (Writer View vs Cited Voices) + MCQ Distractor Elimination',
    methodSteps: [
      'Separate cited studies ("Proponents argue...", "experiments convinced...") from the writer\'s own voice ("In my view...", "Rather than...").',
      'Test Yes/No/Not Given strictly against the writer\'s opinion, not the first research finding mentioned.',
      'In MCQs, cross out extreme scope words ("always", "only") before selecting the choice that matches the exact trial result.',
    ],
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'The widely cited 2014 Mueller and Oppenheimer experiments convinced many university lecturers that laptops harm conceptual learning because typists tend to transcribe sentences verbatim instead of rephrasing ideas. Yet when subsequent replication teams repeated those trials across larger cohorts, the recall edge of handwriting shrank sharply whenever students were permitted to review their files prior to testing. In my view, treating the medium itself as the culprit oversimplifies how attention actually operates in a lecture hall.',
        annotations: [
          {
            phrase: 'convinced many university lecturers that laptops harm conceptual learning',
            tag: 'trap',
            note: 'Cited opinion of earlier experiments and lecturers, NOT the writer\'s stance.',
          },
          {
            phrase: 'In my view, treating the medium itself as the culprit oversimplifies how attention actually operates in a lecture hall.',
            tag: 'ans',
            note: 'Explicit authorial voice contradicting Q1 ("laptops are inherently the primary cause"), proving Q1 is NO.',
          },
        ],
      },
      {
        label: 'Paragraph B',
        text: 'Advocates of blanket laptop bans frequently point to split-screen distractions such as messaging apps and retail tabs, insisting that a paper notebook guarantees undivided focus. While off-task browsing clearly erodes comprehension, banning screens outright penalises students with motor impairments or dyslexia who depend on assistive software, and ignores the reality that a daydreaming student holding a pen can disengage just as completely. The decisive divide lies between passive transcription and active synthesis, not between plastic keys and ink.',
        annotations: [
          {
            phrase: 'Advocates of blanket laptop bans frequently point to split-screen distractions',
            tag: 'trap',
            note: 'Outside viewpoint introduced to be critiqued by the writer.',
          },
          {
            phrase: 'banning screens outright penalises students with motor impairments or dyslexia who depend on assistive software',
            tag: 'ans',
            note: 'Direct writer claim confirming Q2 is YES.',
          },
        ],
      },
      {
        label: 'Paragraph C',
        text: 'Rather than policing hardware, university departments would gain far more by teaching structured note-taking frameworks and pausing lectures every fifteen minutes for two-minute summarisation checks. Early field trials at two Dutch engineering faculties found that students who used laptops to compose three-bullet concept maps during brief lecture pauses matched handwriters on delayed reasoning tests, even when review time was withheld. Hardware shapes habit, certainly, yet instructional design remains the decisive lever.',
        annotations: [
          {
            phrase: 'university departments would gain far more by teaching structured note-taking frameworks and pausing lectures every fifteen minutes for two-minute summarisation checks',
            tag: 'trap',
            note: 'Mentions 15-minute pauses as a recommendation, but says nothing about lecturer reluctance or syllabus pressure (Q3 = NOT GIVEN).',
          },
          {
            phrase: 'students who used laptops to compose three-bullet concept maps during brief lecture pauses matched handwriters on delayed reasoning tests, even when review time was withheld',
            tag: 'ans',
            note: 'Exact experimental outcome supporting option B in Q4.',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'YES / NO / NOT GIVEN',
        prompt: 'The writer agrees that laptops are inherently the primary cause of weaker lecture recall.',
        options: ['YES', 'NO', 'NOT GIVEN'],
        answer: 'NO',
        paragraphLabel: 'Paragraph A',
        evidenceQuote:
          'In my view, treating the medium itself as the culprit oversimplifies how attention actually operates in a lecture hall.',
        why: 'The writer explicitly pushes back against blaming the laptop ("the medium itself") and calls that conclusion an oversimplification.',
        trapNote: 'Sentence 1 quotes Mueller and Oppenheimer\'s anti-laptop view; mistaking a cited study for the writer\'s view flips NO into YES.',
      },
      {
        number: 2,
        format: 'YES / NO / NOT GIVEN',
        prompt:
          'The writer believes that prohibiting laptops in lectures unfairly disadvantages some disabled students.',
        options: ['YES', 'NO', 'NOT GIVEN'],
        answer: 'YES',
        paragraphLabel: 'Paragraph B',
        evidenceQuote:
          'banning screens outright penalises students with motor impairments or dyslexia who depend on assistive software',
        why: '"Prohibiting laptops" = "banning screens outright", and "unfairly disadvantages some disabled students" = "penalises students with motor impairments or dyslexia".',
        trapNote: 'Check the contrast structure "While off-task browsing..., banning screens outright penalises..." to stay locked onto the writer\'s main clause.',
      },
      {
        number: 3,
        format: 'YES / NO / NOT GIVEN',
        prompt:
          'Most university lecturers resist pausing classes every fifteen minutes because of tight syllabus deadlines.',
        options: ['YES', 'NO', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'university departments would gain far more by teaching structured note-taking frameworks and pausing lectures every fifteen minutes for two-minute summarisation checks',
        why: 'The writer advocates 15-minute pauses, yet never mentions how lecturers react to the idea or whether syllabus deadlines interfere.',
        trapNote: 'Real-world plausibility ("lecturers usually feel rushed") is the classic Band 6 trap on Passage 3 Not Given items.',
      },
      {
        number: 4,
        format: 'Multiple Choice',
        prompt: 'What did the field trials at the two Dutch engineering faculties show?',
        options: [
          'A: Handwritten notes always beat digital notes when review time is removed',
          'B: Structured digital summarising during pauses produced equal delayed reasoning scores',
          'C: Engineering students rely on laptops more heavily than arts students',
          'D: Concept maps only help short-term memorisation rather than reasoning',
        ],
        answer: 'B: Structured digital summarising during pauses produced equal delayed reasoning scores',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'students who used laptops to compose three-bullet concept maps during brief lecture pauses matched handwriters on delayed reasoning tests, even when review time was withheld',
        why: '"Matched handwriters on delayed reasoning tests" directly matches option B.',
        trapNote: 'Option A fails on the extreme word "always", and option D reverses the actual result ("delayed reasoning tests").',
      },
    ],
  },

  // GT SECTION 1
  {
    id: 'rw-gt-p1',
    track: 'gt',
    part: 1,
    title: 'City Botanical Pass & Weekend Herbarium Workshops',
    formatFocus: 'Scanning Rules, Exceptions & True / False / Not Given',
    methodSteps: [
      'Use question anchors (QR code, bank holidays, £11, aged 16) to jump straight to the matching rule paragraph.',
      'Read every qualifying word ("but", "excluding", "at least", "non-refundable") before deciding.',
      'Never import outside assumptions about public venues when a rule is simply absent from the notice.',
    ],
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'Annual Botanical Pass Benefits & Entry Rules. Pass holders enjoy unlimited daytime admission to all four conservatory zones from Tuesday to Sunday, plus a 15 percent discount at the Seed House Cafe. Passes are strictly non-transferable and must be presented alongside photo identification at the East Gate kiosk; digital wallet copies are accepted, but screenshots of QR codes are not valid for entry.',
        annotations: [
          {
            phrase: 'digital wallet copies are accepted',
            tag: 'trap',
            note: 'Confirms digital wallets work, which can fool rushed readers who miss the contrast after "but".',
          },
          {
            phrase: 'screenshots of QR codes are not valid for entry',
            tag: 'ans',
            note: 'Directly contradicts Q1, proving FALSE.',
          },
        ],
      },
      {
        label: 'Paragraph B',
        text: 'Guest Vouchers & Bank Holiday Conditions. Every full-price annual pass includes two complimentary single-day guest vouchers issued upon renewal. Guest vouchers may be redeemed on any regular weekday or Saturday, excluding national bank holidays and the annual Autumn Lantern Festival. Unused vouchers expire twelve months from the pass start date and cannot be rolled over or exchanged for workshop credit.',
        annotations: [
          {
            phrase: 'redeemed on any regular weekday or Saturday',
            tag: 'trap',
            note: 'Broad opening rule before the critical exclusion clause.',
          },
          {
            phrase: 'excluding national bank holidays and the annual Autumn Lantern Festival',
            tag: 'ans',
            note: 'Explicitly bars bank holiday redemption, proving Q2 is FALSE.',
          },
        ],
      },
      {
        label: 'Paragraph C',
        text: 'Weekend Herbarium Pressing Workshops. Beginner specimen-pressing sessions run every second Sunday from 10:00 to 12:30 in the North Studio. All botanical paper, linen tape, and wooden presses are included in the £22 workshop fee, which pass holders receive at half price when booking online at least 48 hours ahead. Cancellations made fewer than 24 hours before the session are non-refundable, although participants may transfer their seat to another named person by emailing the education desk.',
        annotations: [
          {
            phrase: 'Beginner specimen-pressing sessions run every second Sunday from 10:00 to 12:30 in the North Studio',
            tag: 'trap',
            note: 'Specifies skill level ("Beginner") and schedule only, with zero mention of any minimum age (Q4 = NOT GIVEN).',
          },
          {
            phrase: 'included in the £22 workshop fee, which pass holders receive at half price when booking online at least 48 hours ahead',
            tag: 'ans',
            note: 'Half of £22 is £11, and 3 days (72 hours) meets "at least 48 hours ahead", proving Q3 is TRUE.',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt: 'Pass holders can show a saved screenshot of their QR code to enter via the East Gate.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        paragraphLabel: 'Paragraph A',
        evidenceQuote: 'screenshots of QR codes are not valid for entry',
        why: 'Digital wallet passes are accepted, but QR screenshots are explicitly disallowed.',
        trapNote: 'Scanning only "digital wallet copies are accepted" misses the "but" exception immediately after.',
      },
      {
        number: 2,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt: 'Annual pass holders may redeem their complimentary guest vouchers on national bank holidays.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        paragraphLabel: 'Paragraph B',
        evidenceQuote:
          'Guest vouchers may be redeemed on any regular weekday or Saturday, excluding national bank holidays and the annual Autumn Lantern Festival',
        why: 'The word "excluding" directly rules out national bank holidays.',
        trapNote: 'Single exception words ("excluding", "except", "unless") decide most GT Section 1 questions.',
      },
      {
        number: 3,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt: 'Pass holders who book a Weekend Herbarium Workshop online three days ahead pay £11.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'TRUE',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'included in the £22 workshop fee, which pass holders receive at half price when booking online at least 48 hours ahead',
        why: 'Three days (72 hours) satisfies "at least 48 hours ahead", and half of £22 equals £11.',
        trapNote: 'Always convert simple GT time/price expressions ("half price", "48 hours") before judging TRUE vs NOT GIVEN.',
      },
      {
        number: 4,
        format: 'TRUE / FALSE / NOT GIVEN',
        prompt: 'Participants must be at least 16 years old to book a Weekend Herbarium Workshop.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'Beginner specimen-pressing sessions run every second Sunday from 10:00 to 12:30 in the North Studio',
        why: 'The notice states the class is for beginners, but sets no minimum age requirement anywhere.',
        trapNote: 'Do not confuse "Beginner" (experience level) with an age policy.',
      },
    ],
  },

  // GT SECTION 2
  {
    id: 'rw-gt-p2',
    track: 'gt',
    part: 2,
    title: 'Hospitality Shift Handover & Cash-Till Audit Procedure',
    formatFocus: 'Workplace Note Completion & Strict Word-Limit Discipline',
    methodSteps: [
      'Match each question to its bold SOP subheading before reading closely.',
      'Obey "NO MORE THAN TWO WORDS" strictly and check grammatical fit inside the blank.',
      'Watch numeric thresholds (over £5 vs under £5) to avoid lifting the wrong escalation contact.',
    ],
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'Pre-Handover Floor & Equipment Check. Fifteen minutes before the scheduled shift change, the outgoing supervisor must walk the dining floor and bar station to verify that espresso hoppers are refilled, card terminals sit on their charging docks, and any broken glassware is logged in the incident binder. Unresolved table requests, such as delayed allergen checks or split-bill queries, must be written on the whiteboard beside the kitchen pass rather than passed along purely by word of mouth.',
        annotations: [
          {
            phrase: 'any broken glassware is logged in the incident binder',
            tag: 'ans',
            note: 'Direct two-word answer ("incident binder") for Q1 ("damaged glassware").',
          },
          {
            phrase: 'written on the whiteboard beside the kitchen pass',
            tag: 'ans',
            note: 'Single-word answer ("whiteboard") for Q2.',
          },
          {
            phrase: 'rather than passed along purely by word of mouth',
            tag: 'trap',
            note: 'Contrasts the forbidden verbal handover against the required written whiteboard record.',
          },
        ],
      },
      {
        label: 'Paragraph B',
        text: 'Blind Cash-Till Count. Before removing the drawer at shift end, the outgoing cashier prints a temporary X-read slip and seals it unread inside the shift envelope so the physical count remains unbiased. Both the outgoing cashier and the incoming supervisor count notes and coins together behind the office counter, leaving a fixed float of £200 in small denominations inside the tray for the next shift.',
        annotations: [
          {
            phrase: 'prints a temporary X-read slip',
            tag: 'trap',
            note: 'Tempting noun inside Paragraph B, but belongs to the sealed envelope rather than the £200 cash left in the tray.',
          },
          {
            phrase: 'leaving a fixed float of £200 in small denominations inside the tray',
            tag: 'ans',
            note: 'Exact one-word hospitality term ("float") fitting Q3.',
          },
        ],
      },
      {
        label: 'Paragraph C',
        text: 'Handling Variances & Safe Drops. Cash surpluses above the £200 float are placed in a numbered tamper-evident pouch and dropped into the wall safe, with both staff members initialing the deposit register. Any discrepancy exceeding £5 between the counted cash and the final Z-report must be flagged immediately to the duty manager before either staff member clocks out; smaller rounding errors under £5 are simply recorded in the daily variance column for end-of-week reconciliation.',
        annotations: [
          {
            phrase: 'Any discrepancy exceeding £5 between the counted cash and the final Z-report must be flagged immediately to the duty manager before either staff member clocks out',
            tag: 'ans',
            note: 'Exact two-word role ("duty manager") matching Q4\'s >£5 threshold.',
          },
          {
            phrase: 'smaller rounding errors under £5 are simply recorded in the daily variance column',
            tag: 'trap',
            note: 'Applies only to errors under £5, not discrepancies exceeding £5.',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Note Completion (NO MORE THAN TWO WORDS)',
        prompt: 'Record any damaged glassware inside the ____.',
        answer: 'incident binder',
        paragraphLabel: 'Paragraph A',
        evidenceQuote: 'any broken glassware is logged in the incident binder',
        why: '"Damaged glassware" paraphrases "broken glassware", and "incident binder" fits both the grammar and the two-word ceiling.',
        trapNote: 'Do not write "the incident binder": "the" is already printed before the blank and would push you to three words.',
      },
      {
        number: 2,
        format: 'Note Completion (NO MORE THAN TWO WORDS)',
        prompt: 'Write open customer table issues on the ____ next to the kitchen pass.',
        answer: 'whiteboard',
        paragraphLabel: 'Paragraph A',
        evidenceQuote: 'written on the whiteboard beside the kitchen pass',
        why: '"Open customer table issues" paraphrases "Unresolved table requests", and "beside" = "next to".',
        trapNote: 'Keep exact spelling ("whiteboard" as one word, exactly as printed in the SOP).',
      },
      {
        number: 3,
        format: 'Note Completion (NO MORE THAN TWO WORDS)',
        prompt: 'Leave a standard cash ____ of £200 in smaller notes and coins inside the till tray.',
        answer: 'float',
        paragraphLabel: 'Paragraph B',
        evidenceQuote: 'leaving a fixed float of £200 in small denominations inside the tray',
        why: '"Standard" paraphrases "fixed", leaving the single noun "float" to complete the phrase cleanly.',
        trapNote: 'Do not write "fixed float" because the prompt already says "standard cash ____", making "fixed" redundant.',
      },
      {
        number: 4,
        format: 'Note Completion (NO MORE THAN TWO WORDS)',
        prompt: 'Escalate any cash difference over £5 directly to the ____ before clocking out.',
        answer: 'duty manager',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'Any discrepancy exceeding £5 between the counted cash and the final Z-report must be flagged immediately to the duty manager before either staff member clocks out',
        why: '"Discrepancy exceeding £5" matches "cash difference over £5", and "flagged immediately" matches "escalate".',
        trapNote: 'Ignore "daily variance column", which applies only to rounding errors under £5.',
      },
    ],
  },

  // GT SECTION 3
  {
    id: 'rw-gt-p3',
    track: 'gt',
    part: 3,
    title: 'The Comeback of Mechanical Typewriter Repair Shops',
    formatFocus: 'Matching Headings + Multiple Choice Inference',
    methodSteps: [
      'Read each paragraph to capture its narrative arc (unexpected revival -> technical hurdles -> apprenticeship urgency) before choosing headings.',
      'Reject headings built from one isolated detail or outside assumption.',
      'Verify cause-and-effect wording in Paragraph B and priority language ("their real urgency") in Paragraph C for MCQs.',
    ],
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'Twenty years ago, independent typewriter technicians appeared destined to vanish alongside the last commercial secretarial pools. Spare springs and rubber platens sat unsold in dusty basement drawers while veteran mechanics retired without apprentices. Yet over the past decade, the handful of workshops that kept their benches open have found themselves booked three months ahead, serving an unlikely coalition of novelists seeking distraction-free drafting, visual artists, and younger buyers charmed by machines they can visibly understand and fix.',
        annotations: [
          {
            phrase: 'appeared destined to vanish alongside the last commercial secretarial pools',
            tag: 'cue',
            note: 'Sets up the near-extinction half of the contrast.',
          },
          {
            phrase: 'the handful of workshops that kept their benches open have found themselves booked three months ahead, serving an unlikely coalition of novelists seeking distraction-free drafting, visual artists, and younger buyers',
            tag: 'ans',
            note: 'Establishes the unexpected comeback of demand supporting heading ii for Q1.',
          },
        ],
      },
      {
        label: 'Paragraph B',
        text: 'Keeping a sixty-year-old Olympia or Olivetti crisp on the page demands a blend of metallurgy, patience, and detective work that automated servicing cannot replicate. Because original factories closed decades ago, modern technicians often salvage tiny escapement gears from damaged donor machines or mill replacement pins on miniature lathes. Hardened rubber rollers present an equally stubborn hurdle: once decades of oxygen turn a platen stone-hard, it punches holes through paper and ruins metal typebars unless it is stripped and vulcanised with fresh elastomer by a specialist shop.',
        annotations: [
          {
            phrase: 'modern technicians often salvage tiny escapement gears from damaged donor machines or mill replacement pins on miniature lathes',
            tag: 'ans',
            note: 'Part-sourcing and custom restoration hurdle supporting heading i for Q2.',
          },
          {
            phrase: 'once decades of oxygen turn a platen stone-hard, it punches holes through paper and ruins metal typebars',
            tag: 'ans',
            note: 'Exact two-part consequence matching option B in Q3.',
          },
        ],
      },
      {
        label: 'Paragraph C',
        text: 'Despite booming repair queues, few workshop owners expect mechanical typewriters to become a lucrative mass-market industry again. Skilled bench time is slow, profit margins on a complete overhaul remain modest, and mentoring a newcomer takes at least three years of hands-on exposure to hundreds of quirky models. Most surviving proprietors say their real urgency is not expanding storefronts, but passing on diagnostic muscle memory before the last generation of factory-trained mechanics hangs up its screwdrivers for good.',
        annotations: [
          {
            phrase: 'not expanding storefronts',
            tag: 'trap',
            note: 'Eliminates storefront/rent distractors by contrasting what owners do NOT prioritize.',
          },
          {
            phrase: 'passing on diagnostic muscle memory before the last generation of factory-trained mechanics hangs up its screwdrivers for good',
            tag: 'ans',
            note: 'Explicitly identifies the core worry in Q4 (losing rare repair expertise before new mechanics are trained).',
          },
        ],
      },
    ],
    items: [
      {
        number: 1,
        format: 'Matching Headings',
        prompt: 'Choose the best heading for Paragraph A.',
        options: [
          'i. Why major manufacturers resumed producing mechanical models',
          'ii. An unexpected surge in demand for a nearly extinct trade',
          'iii. How secretarial colleges influenced vintage machine prices',
          'iv. The reasons younger writers prefer digital editing software',
        ],
        answer: 'ii. An unexpected surge in demand for a nearly extinct trade',
        paragraphLabel: 'Paragraph A',
        evidenceQuote:
          'the handful of workshops that kept their benches open have found themselves booked three months ahead, serving an unlikely coalition of novelists seeking distraction-free drafting, visual artists, and younger buyers',
        why: 'Paragraph A pivots from a trade "destined to vanish" to surviving workshops "booked three months ahead".',
        trapNote: 'Option iii recycles "secretarial" from sentence one into a claim about colleges and prices that is never made.',
      },
      {
        number: 2,
        format: 'Matching Headings',
        prompt: 'Choose the best heading for Paragraph B.',
        options: [
          'i. Technical challenges of sourcing parts and restoring worn components',
          'ii. A comparison between European and American typewriter factories',
          'iii. Why rubber rollers last longer than metal typebars',
          'iv. Simple maintenance steps any owner can perform at home',
        ],
        answer: 'i. Technical challenges of sourcing parts and restoring worn components',
        paragraphLabel: 'Paragraph B',
        evidenceQuote:
          'modern technicians often salvage tiny escapement gears from damaged donor machines or mill replacement pins on miniature lathes',
        why: 'Both halves of Paragraph B focus on repair difficulties: salvaging or milling obsolete metal parts and resurfacing hardened rubber rollers.',
        trapNote: 'Option iv directly contradicts the text, which stresses specialist lathes and vulcanisation shops.',
      },
      {
        number: 3,
        format: 'Multiple Choice',
        prompt: 'According to Paragraph B, what happens if an old rubber platen is not resurfaced?',
        options: [
          'A: It loosens the escapement gears inside the chassis',
          'B: It tears paper and damages the metal striking arms',
          'C: It causes ink ribbons to dry out within days',
          'D: It prevents replacement pins from fitting the roller',
        ],
        answer: 'B: It tears paper and damages the metal striking arms',
        paragraphLabel: 'Paragraph B',
        evidenceQuote:
          'once decades of oxygen turn a platen stone-hard, it punches holes through paper and ruins metal typebars',
        why: '"Punches holes through paper and ruins metal typebars" directly paraphrases "tears paper and damages the metal striking arms".',
        trapNote: 'Options A and D lift nearby words ("escapement gears", "replacement pins") from the previous sentence about separate components.',
      },
      {
        number: 4,
        format: 'Multiple Choice',
        prompt: 'What is the main concern expressed by workshop owners in Paragraph C?',
        options: [
          'A: Rising storefront rent in city centres',
          'B: Declining customer interest in full overhauls',
          'C: Losing rare repair expertise before new technicians are trained',
          'D: Competing against automated restoration factories',
        ],
        answer: 'C: Losing rare repair expertise before new technicians are trained',
        paragraphLabel: 'Paragraph C',
        evidenceQuote:
          'their real urgency is not expanding storefronts, but passing on diagnostic muscle memory before the last generation of factory-trained mechanics hangs up its screwdrivers for good',
        why: '"Passing on diagnostic muscle memory before the last generation ... hangs up its screwdrivers" directly expresses the fear of losing specialist repair knowledge.',
        trapNote: 'Option B contradicts "booming repair queues", and option A misreads "not expanding storefronts".',
      },
    ],
  },
]
