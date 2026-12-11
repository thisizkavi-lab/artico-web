/**
 * Artico IELTS Interactive Study Lab Registry (`src/web/ielts-labs/labData.js`)
 * 14 flagship, skill-native interactive labs embedded across Listening, Reading,
 * Writing (Academic + General Training), and Speaking Study units.
 * All texts, items, and recordings are original Artico training materials.
 */

export const IELTS_LABS = {
  // =========================================================================
  // LISTENING LABS (3 flagship labs synced to multi-accent .m4a recordings)
  // =========================================================================
  'lab-l-distractors': {
    id: 'lab-l-distractors',
    skill: 'listening',
    unitId: 'l-eight-distractors',
    title: 'Distractor Decoding Lab: Plurals, Spelling & Time-Shift Traps',
    subtitle:
      'Listen blind first and enter exact answers from the recording. Then open the synchronized X-Ray transcript to see how each distractor works.',
    src: 'audio/ielts/study/l-distractors.m4a',
    duration: 35.85,
    voices: 'British (Daniel) & Australian (Karen) dialogue',
    questions: [
      {
        id: 'ld1',
        kind: 'gap',
        prompt: 'Students with two vehicles on campus must register both ________.',
        limitLabel: 'ONE WORD ONLY',
        maxWords: 1,
        answer: 'permits',
        acceptedAnswers: ['permits'],
        placeholder: 'Check singular vs. plural carefully',
        replayStart: 3.65,
        explanation:
          'Grammatical fit ("both") and the speaker\'s confirmation require the plural noun "permits". Entering singular "permit" loses the mark.',
      },
      {
        id: 'ld2',
        kind: 'gap',
        prompt: 'Supervisor\'s surname: Dr ________',
        limitLabel: 'ONE WORD ONLY',
        maxWords: 1,
        answer: 'Braithwaite',
        acceptedAnswers: ['braithwaite'],
        placeholder: 'Write the exact letter sequence',
        replayStart: 14.96,
        explanation:
          'Spelled letter by letter as B-R-A-I-T-H-W-A-I-T-E. Missing the "h" in the "th" digraph or dropping the silent final "e" costs the mark.',
      },
      {
        id: 'ld3',
        kind: 'gap',
        prompt: 'Current seminar lunch meeting location for this term: the ________',
        limitLabel: 'ONE WORD ONLY',
        maxWords: 1,
        answer: 'courtyard',
        acceptedAnswers: ['courtyard'],
        placeholder: 'Type exact answer from audio',
        replayStart: 28.76,
        explanation:
          'The roof garden is a future-tense distractor ("will open next spring"). The confirmed location for this term is the "courtyard".',
      },
    ],
    turns: [
      {
        speaker: 'Speaker A (British)',
        start: 0.0,
        end: 3.2,
        text: 'Could you give me the application form for the {{distractor|parking permit}}?',
        note: 'Singular noun appears first in the question prompt.',
      },
      {
        speaker: 'Speaker B (Australian)',
        start: 3.65,
        end: 11.77,
        text: 'Do you mean the general parking permit, or the {{connected|student permits}}? If you have two vehicles on campus, you must register both {{evidence|permits}}.',
        note: 'Final /s/ plural marker is easy to miss in fast connected speech; "both" confirms plural grammar.',
      },
      {
        speaker: 'Speaker A (British)',
        start: 12.22,
        end: 14.51,
        text: 'And what is the supervisor\'s surname?',
        note: 'Signals an upcoming letter-by-letter spelling sequence.',
      },
      {
        speaker: 'Speaker B (Australian)',
        start: 14.96,
        end: 25.54,
        text: 'It is Dr Braithwaite. Let me spell that: {{evidence|B-R-A-I-T-H-W-A-I-T-E}}. Notice the {{connected|"H" after the "T"}}.',
        note: 'Part 1 dictated names always test unfamiliar consonant clusters and silent letters.',
      },
      {
        speaker: 'Speaker A (British)',
        start: 25.99,
        end: 28.31,
        text: 'Where does the seminar meet for lunch?',
        note: 'Present-tense question ("does ... meet") eliminates future facilities.',
      },
      {
        speaker: 'Speaker B (Australian)',
        start: 28.76,
        end: 35.85,
        text: 'The brochure mentions the {{distractor|new roof garden}}, {{pivot|but}} that will open next spring. For this term, everyone gathers in the {{evidence|courtyard}}.',
        note: 'Classic time-shift distractor: printed brochure states a future plan; spoken pivot "but" updates to the current venue.',
      },
    ],
  },

  'lab-l-map-route': {
    id: 'lab-l-map-route',
    skill: 'listening',
    unitId: 'l-maps-plans-diagrams',
    title: 'Spatial Orientation & Repurposed-Room Map Lab',
    subtitle:
      'Keep your eyes fixed on the Main Entrance facing north while the audio plays. Track compass turns and filter out closed or former rooms.',
    src: 'audio/ielts/study/l-map-route.m4a',
    duration: 44.79,
    voices: 'British Reception Guide (Daniel)',
    visual: 'bellford-floorplan',
    questions: [
      {
        id: 'lm1',
        kind: 'mcq',
        prompt: 'Which labelled space on the plan is the Seminar Room?',
        options: ['Room A', 'Room C', 'Room D', 'Room E'],
        answer: 'Room D',
        replayStart: 18.29,
        explanation:
          'The guide identifies Room D as "Seminar Room D", stretching along the northern edge of the open-air Courtyard Garden.',
      },
      {
        id: 'lm2',
        kind: 'mcq',
        prompt: 'What is the current status of the room labelled C on the plan?',
        options: [
          'It operates as the campus bookshop.',
          'It is closed and used for storage.',
          'It hosts the weekly IT workshops.',
        ],
        answer: 'It is closed and used for storage.',
        replayStart: 18.29,
        explanation:
          '"Former bookshop" is a historical distractor. The guide immediately states "That space is now closed for storage."',
      },
      {
        id: 'lm3',
        kind: 'mcq',
        prompt: 'Which letter marks the venue for IT workshops?',
        options: ['B', 'D', 'E', 'F'],
        answer: 'E',
        replayStart: 34.44,
        explanation:
          'Walking up the eastern corridor past Cafe F on your right brings you to Room E on the north-east corner, where the IT workshops run.',
      },
    ],
    turns: [
      {
        speaker: 'Guide (British)',
        start: 0.0,
        end: 8.78,
        text: 'Welcome to the Bellford Study Centre. As you stand here at the {{pivot|Main Entrance facing north}}, the {{evidence|Reception desk}} is directly ahead of you across the foyer.',
        note: 'Anchor established: bottom entrance facing upward toward North.',
      },
      {
        speaker: 'Guide (British)',
        start: 9.23,
        end: 17.84,
        text: 'If you take the {{pivot|corridor to your left}}, you reach Room A on your immediate right. Continue along that passage to find Room B at the far western corner.',
        note: 'Left from a north-facing stance means West.',
      },
      {
        speaker: 'Guide (British)',
        start: 18.29,
        end: 33.99,
        text: 'Now, {{pivot|returning to the centre}}: just behind Reception lies the open-air Courtyard Garden, with {{evidence|Seminar Room D}} stretching along its northern edge. To the north-west of the garden was the {{distractor|former bookshop}}, labelled C on your plan. {{evidence|That space is now closed for storage}}.',
        note: 'Watch the reset marker ("returning to the centre") and the tense shift ("was" vs. "is now").',
      },
      {
        speaker: 'Guide (British)',
        start: 34.44,
        end: 44.79,
        text: 'Walk along the {{pivot|eastern corridor}} past the Cafe, labelled F on your right. Just past the Cafe on the north-east corner sits {{evidence|Room E}}, which is where the IT workshops run.',
        note: 'Relative sequencing: pass landmark F first, then identify the corner target E.',
      },
    ],
  },

  'lab-l-part3-part4': {
    id: 'lab-l-part3-part4',
    skill: 'listening',
    unitId: 'l-discussions-and-lectures',
    title: 'Part 3 Attribution & Part 4 Lecture Signposting Lab',
    subtitle:
      'Switch between an academic tutorial (tracking who agrees or revises a plan) and a continuous university lecture (tracking macro signposts with no mid-part pause).',
    clips: [
      {
        id: 'clip-p3',
        tabLabel: 'Part 3: Tutorial Attribution',
        recordingTitle: 'Research Methodology Tutorial (3 Speakers)',
        src: 'audio/ielts/study/l-part3-attribution.m4a',
        duration: 39.42,
        voices: 'Leo (US), Maya (Irish), Tutor (British)',
        questions: [
          {
            id: 'lp3-1',
            kind: 'mcq',
            prompt: 'What is Maya\'s attitude toward Professor Patel\'s conclusion on bus fares?',
            options: [
              'She agrees that fare cuts permanently increase ridership.',
              'She doubts the claim because ridership fell once fuel prices stabilised.',
              'She believes the sample size in Table 3 was too large.',
            ],
            answer: 'She doubts the claim because ridership fell once fuel prices stabilised.',
            replayStart: 10.54,
            explanation:
              'Leo summarises Professor Patel\'s claim; Maya explicitly rejects it ("I am not convinced by that") using Table 3 evidence.',
          },
          {
            id: 'lp3-2',
            kind: 'gap',
            prompt: 'Minimum number of completed surveys required by the tutor: ________',
            limitLabel: 'A NUMBER',
            maxWords: 2,
            answer: '30',
            acceptedAnswers: ['30', 'thirty'],
            placeholder: 'Filter out rejected numbers',
            replayStart: 32.2,
            explanation:
              '12 interviews is rejected as too small, and Leo\'s guess of 50 is rejected as unrealistic within three weeks. The tutor confirms at least 30.',
          },
        ],
        turns: [
          {
            speaker: 'Leo (US)',
            start: 0.0,
            end: 10.09,
            text: 'Dr Chen, Maya and I read Professor Patel\'s paper on suburban bus usage. He claims {{distractor|fare cuts alone increase ridership permanently}}.',
            note: 'Third-party claim (Professor Patel), not the students\' agreed view.',
          },
          {
            speaker: 'Maya (Irish)',
            start: 10.54,
            end: 17.34,
            text: '{{pivot|I am not convinced by that}}. The data in Table 3 shows {{evidence|ridership dropped again once fuel prices stabilized}}.',
            note: 'Explicit disagreement marker separates Maya\'s stance from Leo\'s summary.',
          },
          {
            speaker: 'Tutor (British)',
            start: 17.79,
            end: 28.1,
            text: 'Maya makes a valid point. For your own seminar project, your proposed interview topic is strong. {{pivot|However}}, your sample size of {{distractor|12 interviews}} is far too small.',
            note: 'Praise-then-pivot structure: "However" introduces the critique.',
          },
          {
            speaker: 'Leo (US)',
            start: 28.55,
            end: 31.75,
            text: 'Should we aim for {{distractor|50 participants}} then?',
            note: 'Unconfirmed student guess; wait for the tutor\'s response.',
          },
          {
            speaker: 'Tutor (British)',
            start: 32.2,
            end: 39.42,
            text: 'Fifty is unrealistic within three weeks. You need at least {{evidence|30 completed surveys}} to identify meaningful patterns.',
            note: 'Authoritative final decision settles the target number at 30.',
          },
        ],
      },
      {
        id: 'clip-p4',
        tabLabel: 'Part 4: Continuous Lecture Signposts',
        recordingTitle: 'Urban Climatology Lecture (Monologue, No Break)',
        src: 'audio/ielts/study/l-part4-signposts.m4a',
        duration: 39.4,
        voices: 'University Lecturer (Australian)',
        questions: [
          {
            id: 'lp4-1',
            kind: 'gap',
            prompt: 'The second broad cause is reduced ________ cooling from vegetation.',
            limitLabel: 'ONE WORD ONLY',
            maxWords: 1,
            answer: 'evaporative',
            acceptedAnswers: ['evaporative'],
            placeholder: 'Listen after the signpost "Second"',
            replayStart: 13.12,
            explanation:
              'The enumeration signpost "two broad categories ... First ... Second" guides your eye straight to "evaporative".',
          },
          {
            id: 'lp4-2',
            kind: 'gap',
            prompt: 'Primary counter-measure introduced at the end of the clip: reflective ________ coatings.',
            limitLabel: 'ONE WORD ONLY',
            maxWords: 1,
            answer: 'roof',
            acceptedAnswers: ['roof'],
            placeholder: 'Listen after "Now let us turn to"',
            replayStart: 35.08,
            explanation:
              'The section-transition signpost "Now let us turn to the primary counter-measure" announces the shift to solutions: "reflective roof coatings".',
          },
        ],
        turns: [
          {
            speaker: 'Lecturer (Australian)',
            start: 0.0,
            end: 12.67,
            text: 'Good afternoon. Today we examine the urban heat island effect. {{pivot|To begin with a formal definition}}, this describes an urban area that experiences substantially warmer temperatures than surrounding rural districts.',
            note: 'Definition signpost tells you the opening note heading has begun.',
          },
          {
            speaker: 'Lecturer (Australian)',
            start: 13.12,
            end: 24.54,
            text: '{{pivot|Environmental engineers divide the causes into two broad categories}}. First, thermal properties of dark building materials. Second, the reduction of {{evidence|evaporative}} cooling from vegetation.',
            note: 'Classification signpost ("two broad categories") maps directly onto two bullet points in Part 4 notes.',
          },
          {
            speaker: 'Lecturer (Australian)',
            start: 24.99,
            end: 34.63,
            text: '{{pivot|A clear illustration of this}} can be observed in central Tokyo during August, where nighttime heat retention exceeds surrounding suburbs by up to four degrees Celsius.',
            note: 'Example signpost anchors the quantitative illustration.',
          },
          {
            speaker: 'Lecturer (Australian)',
            start: 35.08,
            end: 39.4,
            text: '{{pivot|Now let us turn to the primary counter-measure}}: reflective {{evidence|roof}} coatings.',
            note: 'Transition signpost prevents getting lost when Part 4 moves to a new subheading without pausing.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // READING LABS (4 split-pane Evidence Labs covering core Reading operations)
  // =========================================================================
  'lab-r-tfng-scope': {
    id: 'lab-r-tfng-scope',
    skill: 'reading',
    unitId: 'r-true-false-not-given',
    title: 'TRUE / FALSE / NOT GIVEN Proposition Debugger',
    subtitle:
      'Test scope modifiers, causal overclaims, and missing comparisons. After checking, highlight exact text spans and inspect each Paraphrase Bridge.',
    taskTypeLabel: 'Academic Reading · TFNG',
    passageTitle: 'Urban Micro-Forests and Soil Recovery',
    instruction:
      'Decide whether each statement agrees with the passage (TRUE), directly contradicts it (FALSE), or cannot be established from it (NOT GIVEN).',
    paragraphs: [
      {
        id: 'pA',
        label: 'A',
        text: 'Over the past decade, several European municipalities have planted dense, tennis-court-sized woodland plots known as Miyawaki micro-forests on former industrial car parks. Advocates claim these plots reach structural maturity far more rapidly than conventional park lawns. A 2024 survey of eighteen sites in the Netherlands confirmed that native sapling survival exceeded seventy percent after three winters, provided municipal crews removed invasive bindweed during the first two growing seasons.',
      },
      {
        id: 'pB',
        label: 'B',
        text: 'Soil scientists monitoring twelve of those plots recorded a sharp rise in fungal diversity alongside higher daytime humidity beneath the canopy. However, the researchers cautioned that their sampling protocol did not include nearby conventional parks planted in the same year, so the study could not prove that high-density planting alone produced the fungal recovery. City budgets also varied sharply: sites prepared with imported compost cost nearly twice as much per square metre as plots dug directly into loosened subsoil.',
      },
    ],
    questions: [
      {
        id: 'rt1',
        prompt: 'Over 70% native sapling survival in the Dutch survey depended on early weed maintenance.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'TRUE',
        paragraphId: 'pA',
        paragraphLabel: 'A',
        evidenceQuote: 'native sapling survival exceeded seventy percent after three winters, provided municipal crews removed invasive bindweed during the first two growing seasons',
        paraphraseBridge: '"depended on early weed maintenance" <-> "provided municipal crews removed invasive bindweed during the first two growing seasons".',
        logicProof: 'The conditional conjunction "provided" directly establishes maintenance as a stated condition for the survival rate.',
        distractorTrap: 'Do not assume "TRUE" requires identical wording; check logical equivalence of the condition.',
      },
      {
        id: 'rt2',
        prompt: 'The Dutch soil study proved that dense planting by itself caused the increase in fungal diversity.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        paragraphId: 'pB',
        paragraphLabel: 'B',
        evidenceQuote: 'the study could not prove that high-density planting alone produced the fungal recovery',
        paraphraseBridge: '"proved that dense planting by itself caused" vs. "could not prove that high-density planting alone produced".',
        logicProof: 'Direct negation in the passage ("could not prove ... alone") contradicts the claim, making it FALSE rather than NOT GIVEN.',
        distractorTrap: 'Seeing both "dense planting" and "fungal diversity" in Paragraph B tempts keyword matchers into picking TRUE.',
      },
      {
        id: 'rt3',
        prompt: 'Micro-forests prepared with imported compost achieved higher tree survival rates than subsoil plots.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        paragraphId: 'pB',
        paragraphLabel: 'B',
        evidenceQuote: 'sites prepared with imported compost cost nearly twice as much per square metre as plots dug directly into loosened subsoil',
        paraphraseBridge: 'Passage compares COST per square metre; question asks about TREE SURVIVAL RATES.',
        logicProof: 'No survival comparison between compost and subsoil plots is stated or negated. Plausible real-world intuition is irrelevant: NOT GIVEN.',
        distractorTrap: 'Both plot types are named side by side, creating a strong illusion that a comparison on survival must be FALSE.',
      },
      {
        id: 'rt4',
        prompt: 'All eighteen Dutch micro-forests were included in the fungal diversity monitoring.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        paragraphId: 'pB',
        paragraphLabel: 'B',
        evidenceQuote: 'Soil scientists monitoring twelve of those plots recorded a sharp rise in fungal diversity',
        paraphraseBridge: '"All eighteen" vs. "twelve of those plots".',
        logicProof: 'Quantifier mismatch: twelve out of eighteen directly contradicts "all eighteen", establishing FALSE.',
        distractorTrap: 'Extreme quantifiers ("all", "every", "only") are classic Band 7+ precision traps.',
      },
    ],
  },

  'lab-r-ynng-attribution': {
    id: 'lab-r-ynng-attribution',
    skill: 'reading',
    unitId: 'r-yes-no-not-given',
    title: 'YES / NO / NOT GIVEN Writer Attribution Lab',
    subtitle:
      'Separate the author\'s own evaluative stance from the claims of quoted experts or vendors.',
    taskTypeLabel: 'Academic Reading · YNNG',
    passageTitle: 'Automated Screening in Graduate Recruitment',
    instruction:
      'Do the following statements agree with the views of the WRITER? Choose YES, NO, or NOT GIVEN.',
    paragraphs: [
      {
        id: 'yA',
        label: 'A',
        text: 'Software vendors frequently market automated resume-ranking tools as an antidote to human prejudice, insisting that algorithms evaluate every applicant against identical criteria. Yet this reassurance overlooks a stubborn reality: scoring models learn from historical hiring decisions, which routinely encode past gender and educational imbalances. Far from eliminating bias, unexamined automation tends to scale it quietly across thousands of applications.',
      },
      {
        id: 'yB',
        label: 'B',
        text: 'That does not mean large employers should abandon digital filtering altogether when forty thousand graduates apply for sixty roles. Rather, screening software earns a defensible place only when human reviewers audit rejected pools regularly and disclose which qualifications the system weights most heavily. Several labour economists have proposed mandatory third-party certification, though whether regulators possess the technical staff to enforce it remains an open question.',
      },
    ],
    questions: [
      {
        id: 'ry1',
        prompt: 'Automated screening tools eliminate bias because they apply uniform rules to every applicant.',
        options: ['YES', 'NO', 'NOT GIVEN'],
        answer: 'NO',
        paragraphId: 'yA',
        paragraphLabel: 'A',
        evidenceQuote: 'Far from eliminating bias, unexamined automation tends to scale it quietly across thousands of applications',
        paraphraseBridge: 'The opening sentence attributes the "identical criteria" claim to SOFTWARE VENDORS, whereas the writer rejects it after "Yet".',
        logicProof: 'The writer directly contradicts the vendor claim ("Far from eliminating bias"), so the writer\'s view is NO.',
        distractorTrap: 'Careless readers confuse a cited viewpoint ("Software vendors frequently market...") with the writer\'s own opinion.',
      },
      {
        id: 'ry2',
        prompt: 'Digital filtering can be justified in high-volume hiring if accompanied by human oversight and transparency.',
        options: ['YES', 'NO', 'NOT GIVEN'],
        answer: 'YES',
        paragraphId: 'yB',
        paragraphLabel: 'B',
        evidenceQuote: 'screening software earns a defensible place only when human reviewers audit rejected pools regularly and disclose which qualifications the system weights most heavily',
        paraphraseBridge: '"justified ... accompanied by human oversight and transparency" <-> "earns a defensible place only when human reviewers audit ... and disclose".',
        logicProof: 'The writer explicitly endorses conditional use under audit and disclosure rules: YES.',
        distractorTrap: 'Do not misread Paragraph A\'s criticism as a total ban; Paragraph B introduces a nuanced qualification ("That does not mean...").',
      },
      {
        id: 'ry3',
        prompt: 'Government agencies currently have enough specialist engineers to run mandatory software certification.',
        options: ['YES', 'NO', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        paragraphId: 'yB',
        paragraphLabel: 'B',
        evidenceQuote: 'whether regulators possess the technical staff to enforce it remains an open question',
        paraphraseBridge: '"currently have enough specialist engineers" vs. "whether regulators possess the technical staff ... remains an open question".',
        logicProof: 'Calling staffing capacity "an open question" means the writer explicitly withholds judgment: NOT GIVEN.',
        distractorTrap: 'An unresolved question in the passage is NOT a denial ("NO"); the writer says neither yes nor no.',
      },
    ],
  },

  'lab-r-headings': {
    id: 'lab-r-headings',
    skill: 'reading',
    unitId: 'r-matching-headings',
    title: 'Matching Headings: Paragraph Job vs. Detail Trap',
    subtitle:
      'Choose the heading that summarizes the entire paragraph\'s structural purpose rather than echoing a single catchy detail.',
    taskTypeLabel: 'Academic Reading · Headings',
    passageTitle: 'Vertical Farming in Dense Cities',
    instruction:
      'Select the heading that best captures the main function of each paragraph. Watch for distractor headings built from one passing detail.',
    paragraphs: [
      {
        id: 'hA',
        label: 'A',
        text: 'Indoor vertical farms stack hydroponic trays beneath tunable LED arrays inside disused warehouses, cutting water usage by up to ninety percent compared with open-field lettuce. Because climate sensors regulate humidity and carbon dioxide indoors, crops grow year-round without pesticides or weather delays. Even so, electricity accounts for over half of operating expenditure, restricting profitable harvests largely to fast-growing leafy herbs rather than staple grains such as wheat or rice.',
      },
      {
        id: 'hB',
        label: 'B',
        text: 'Between 2021 and 2024, rising wholesale power tariffs forced several high-profile indoor farming startups in Europe and North America into bankruptcy. Investors who had treated controlled-environment agriculture like a software business discovered that factory leases, cooling ducts, and skilled maintenance teams scale linearly with floor area. Surviving operators have pivoted away from standalone retail lettuce toward licensing propagation nurseries for conventional greenhouse growers.',
      },
    ],
    questions: [
      {
        id: 'rh1',
        prompt: 'Choose the best heading for Paragraph A (shared heading pool i–v):',
        options: [
          'i. Why wheat cannot grow under artificial light',
          'ii. Environmental efficiency balanced against energy limits',
          'iii. Financial pressures that reshaped the industry\'s business model',
          'iv. Why software engineers left agricultural startups',
          'v. How warehouse rents determine herb prices',
        ],
        answer: 'ii. Environmental efficiency balanced against energy limits',
        paragraphId: 'hA',
        paragraphLabel: 'A',
        evidenceQuote: 'Even so, electricity accounts for over half of operating expenditure, restricting profitable harvests largely to fast-growing leafy herbs rather than staple grains such as wheat or rice.',
        paraphraseBridge: 'Paragraph A pairs resource savings (water, year-round pesticide-free growth) with the "Even so" constraint (electricity cost limiting crop range).',
        logicProof: 'A true heading covers both halves around the pivot ("Even so").',
        distractorTrap: 'Option i zooms in on the final example ("wheat") and exaggerates it into a biological impossibility rather than a profitability constraint.',
      },
      {
        id: 'rh2',
        prompt: 'Choose the best heading for Paragraph B (shared heading pool i–v):',
        options: [
          'i. Why wheat cannot grow under artificial light',
          'ii. Environmental efficiency balanced against energy limits',
          'iii. Financial pressures that reshaped the industry\'s business model',
          'iv. Why software engineers left agricultural startups',
          'v. How warehouse rents determine herb prices',
        ],
        answer: 'iii. Financial pressures that reshaped the industry\'s business model',
        paragraphId: 'hB',
        paragraphLabel: 'B',
        evidenceQuote: 'Surviving operators have pivoted away from standalone retail lettuce toward licensing propagation nurseries for conventional greenhouse growers.',
        paraphraseBridge: '"Financial pressures" (tariffs, bankruptcies, linear physical costs) → "reshaped business model" (pivoted to licensing nurseries).',
        logicProof: 'Captures the full arc from commercial failure to strategic pivot.',
        distractorTrap: 'Option ii twists the analogy ("like a software business") into a literal claim about engineers leaving.',
      },
    ],
  },

  'lab-r-summary': {
    id: 'lab-r-summary',
    skill: 'reading',
    unitId: 'r-sentence-summary-completion',
    title: 'Summary Completion: Grammar Prediction & Paraphrase',
    subtitle:
      'Predict the missing part of speech first, then extract exact wording from the passage within the strict word limit.',
    taskTypeLabel: 'Academic Reading · Summary Completion',
    passageTitle: 'Tidal Lagoon Energy Storage',
    instruction:
      'Complete each gap using NO MORE THAN TWO WORDS from the passage. Spelling and grammar must match the sentence.',
    paragraphs: [
      {
        id: 'sA',
        label: 'A',
        text: 'Unlike wind or solar arrays whose output fluctuates unpredictably with cloud cover and gusts, tidal lagoons rely on lunar gravitational cycles that engineers can forecast decades in advance. A horseshoe-shaped sea wall impounds rising coastal water at high tide and holds it back until the outside sea level drops, creating a height difference known as a hydraulic head.',
      },
      {
        id: 'sB',
        label: 'B',
        text: 'Once the sluice gates open, trapped seawater rushes through reversible turbines to generate electricity twice each day on both incoming and outgoing tides. Marine ecologists nonetheless warn that altered sediment flows can smother estuary mudflats, reducing feeding grounds for migratory shorebirds unless turbine intakes include low-speed fish-friendly blades.',
      },
    ],
    questions: [
      {
        id: 'rs1',
        kind: 'gap',
        prompt: 'Because tidal power follows ________ cycles, its electricity output can be predicted far ahead of time.',
        limitLabel: 'NO MORE THAN TWO WORDS',
        maxWords: 2,
        answer: 'lunar gravitational',
        acceptedAnswers: ['lunar gravitational', 'gravitational', 'lunar'],
        placeholder: 'Adjective(s) before "cycles"',
        paragraphId: 'sA',
        paragraphLabel: 'A',
        evidenceQuote: 'rely on lunar gravitational cycles that engineers can forecast decades in advance',
        paraphraseBridge: '"predicted far ahead of time" <-> "forecast decades in advance"; grammar requires modifier(s) before "cycles".',
        logicProof: '"lunar gravitational" fits the 2-word limit without repeating "cycles", which already follows the blank.',
        distractorTrap: 'Writing "lunar gravitational cycles" breaks both the 2-word limit and duplicates "cycles".',
      },
      {
        id: 'rs2',
        kind: 'gap',
        prompt: 'Power is produced during both rising and falling tides by directing water through ________.',
        limitLabel: 'NO MORE THAN TWO WORDS',
        maxWords: 2,
        answer: 'reversible turbines',
        acceptedAnswers: ['reversible turbines', 'turbines'],
        placeholder: 'Plural noun phrase after "through"',
        paragraphId: 'sB',
        paragraphLabel: 'B',
        evidenceQuote: 'trapped seawater rushes through reversible turbines to generate electricity twice each day on both incoming and outgoing tides',
        paraphraseBridge: '"rising and falling tides" <-> "incoming and outgoing tides"; "directing water through" <-> "rushes through".',
        logicProof: '"reversible turbines" (2 words) captures the exact mechanism enabling bidirectional generation.',
        distractorTrap: 'Writing "sluice gates" misses the generation step; gates release the water, while turbines generate the electricity.',
      },
      {
        id: 'rs3',
        kind: 'gap',
        prompt: 'Ecologists note that changes in ________ may damage coastal mudflat habitats used by birds.',
        limitLabel: 'NO MORE THAN TWO WORDS',
        maxWords: 2,
        answer: 'sediment flows',
        acceptedAnswers: ['sediment flows'],
        placeholder: 'Noun phrase after "changes in"',
        paragraphId: 'sB',
        paragraphLabel: 'B',
        evidenceQuote: 'altered sediment flows can smother estuary mudflats, reducing feeding grounds for migratory shorebirds',
        paraphraseBridge: '"changes in ___" <-> "altered ___"; "damage ... habitats" <-> "smother ... reducing feeding grounds".',
        logicProof: 'Because "changes in" already paraphrases "altered", the exact 2-word noun phrase needed is "sediment flows".',
        distractorTrap: 'Copying "altered sediment flows" exceeds the 2-word limit and creates redundancy ("changes in altered...").',
      },
    ],
  },

  // =========================================================================
  // WRITING LABS (4 anti-template Process & Contrast Workshops: Ac T1, GT T1, T2)
  // =========================================================================
  'lab-w-a1-overview': {
    id: 'lab-w-a1-overview',
    skill: 'writing',
    unitId: 'w-a1-accurate-overview',
    title: 'Academic Task 1: Overview Synthesis & Percentage-Point Control',
    subtitle:
      'Dissect a multi-series line chart, compare a Band 6 data-dump against a Band 8+ synthesized overview, then write your own 2-sentence overview without spellcheck.',
    trackLabel: 'Academic Writing · Task 1',
    taskCriterionCode: 'TA',
    visual: 'renewable-heating-chart',
    promptSegments: [
      { text: 'The line graph shows ' },
      { text: 'the percentage of households', hotspotId: 'units' },
      { text: ' using renewable heating systems across ' },
      { text: 'three regions between 2010 and 2025.', hotspotId: 'span' },
      { text: ' Summarise the information by ' },
      { text: 'selecting and reporting the main features, and make comparisons where relevant.', hotspotId: 'overview' },
    ],
    hotspots: [
      {
        id: 'units',
        label: 'Unit Precision: Percentage of Households (Not Total Homes)',
        analysis:
          'Never write "more households" as an absolute count unless total population is given. When comparing 18% to 56%, distinguish a rise of 38 percentage points from a percentage increase (more than tripling).',
      },
      {
        id: 'span',
        label: 'Time Anchor & Tense Control (2010 to 2025)',
        analysis:
          'All four data points lie on a historical timeline up to 2025, requiring consistent past simple tense ("rose", "overtook", "declined") rather than future projections.',
      },
      {
        id: 'overview',
        label: 'The Band 7+ Overview Gatekeeper',
        analysis:
          'Under the May 2023+ public descriptors, a missing or unclear overview caps Task Achievement at Band 5 to 6. Your overview must capture the big picture (strong growth in Northern & Central vs. slight overall decline in Coastal, plus the leadership crossover) without listing every figure.',
      },
    ],
    contrast: {
      ceilingLabel: 'Band 6 Ceiling Pattern (Mechanical Data Dump)',
      ceilingText:
        'In 2010 Northern Region was 18%, then in 2015 it went up to 29%, in 2020 it was 44%, and in 2025 it reached 56% because the government probably gave subsidies. Central Valley was 12%, 16%, 24%, and 38%. Coastal Belt started at 22%, went to 24%, then dropped to 21% and 19%.',
      ceilingNotes: [
        { code: 'TA', text: 'No synthesized overview paragraph; invents an unsupported cause ("probably gave subsidies"), which violates Task 1 objectivity.' },
        { code: 'CC', text: 'Reads like a chronological list region by region rather than grouping comparable trends or noting crossovers.' },
        { code: 'LR', text: 'Repetitive verb choices ("was", "went up", "went to") without comparative framing.' },
        { code: 'GRA', text: 'Predictable single-clause listing with comma splices.' },
      ],
      controlledLabel: 'Band 8+ Illustrative Alternative (Synthesized Overview + Grouping)',
      controlledText:
        'Overall, renewable heating adoption expanded substantially in both the Northern Region and the Central Valley over the fifteen-year period, whereas the Coastal Belt experienced a modest net decline after an early peak. Consequently, although Coastal homes led initially, both the Northern and Central regions had overtaken it by 2020, with the Northern Region finishing well ahead of the other two.',
      controlledNotes: [
        { code: 'TA', text: 'Clear, data-free overview capturing trajectory contrast (two rising vs. one edging down) AND the key leadership shift, with zero invented causes.' },
        { code: 'CC', text: 'Logical cohesion via "whereas" and "Consequently" links trend divergence directly to the rank reversal.' },
        { code: 'LR', text: 'Precise comparative and trend lexis ("expanded substantially", "modest net decline", "early peak", "overtaken").' },
        { code: 'GRA', text: 'Controlled subordination ("although Coastal homes led initially...") and participial extension ("with the Northern Region finishing...").' },
      ],
    },
    microDraft: {
      prompt: 'Write a 2-sentence overview (35 to 60 words) summarising the main patterns in the chart above WITHOUT listing specific numbers or guessing causes.',
      placeholder: 'Overall, renewable heating adoption...',
      targetRange: '35 to 60 words',
      checklist: [
        'Did I summarize BOTH the contrasting directions (Northern/Central upward vs. Coastal slight net drop) AND the ranking crossover?',
        'Did I keep detailed point-by-point numbers out of the overview so they remain for the body paragraphs?',
        'Did I avoid inventing external reasons (such as subsidies or climate policy) that do not appear in the chart?',
      ],
    },
  },

  'lab-w-gt-letter': {
    id: 'lab-w-gt-letter',
    skill: 'writing',
    unitId: 'w-gt-purpose-reader-register',
    title: 'General Training Task 1: Tone Calibration & Bullet Coverage Lab',
    subtitle:
      'Analyse a semi-formal workplace building-manager letter prompt, spot why register clashes cap Band 6, and draft a crisp opening plus first bullet.',
    trackLabel: 'General Training Writing · Task 1',
    taskCriterionCode: 'TA',
    promptSegments: [
      { text: 'You work in a shared office building where ' },
      { text: 'the air-conditioning on your floor has been malfunctioning for two weeks.', hotspotId: 'context' },
      { text: ' Write a letter to ' },
      { text: 'the building manager, Ms Alvarez.', hotspotId: 'reader' },
      { text: ' In your letter: (1) ' },
      { text: 'explain how the problem is affecting your team\'s daily work,', hotspotId: 'bullet1' },
      { text: ' (2) ' },
      { text: 'describe what temporary steps your office has already tried,', hotspotId: 'bullet2' },
      { text: ' and (3) ' },
      { text: 'request a specific repair timeline and interim solution.', hotspotId: 'bullet3' },
    ],
    hotspots: [
      {
        id: 'context',
        label: 'Purpose Must Appear in Sentence 1',
        analysis:
          'State why you are writing immediately ("I am writing to report an ongoing fault with the third-floor air-conditioning..."). Delayed openings feel unfocused under Task Achievement.',
      },
      {
        id: 'reader',
        label: 'Named Professional Reader = Semi-Formal Register',
        analysis:
          'Because you know the manager\'s surname ("Dear Ms Alvarez"), match with "Yours sincerely" (not "Yours faithfully", which is reserved for "Dear Sir or Madam") and keep polite, direct professional prose without slang or stiff legal jargon.',
      },
      {
        id: 'bullet1',
        label: 'Bullet 1: Concrete Workplace Impact',
        analysis:
          'Do not write one vague sentence ("It is very hot"). Extend with two concrete operational impacts (e.g., client calls disrupted by portable fans, afternoon heat making meeting rooms unusable).',
      },
      {
        id: 'bullet2',
        label: 'Bullet 2: Past Actions Already Attempted',
        analysis:
          'Every bullet must be clearly covered and extended. Mentioning realistic steps (logging a ticket on 4 May, propping open corridor vents, bringing in desk fans) shows natural pragmatic realism.',
      },
      {
        id: 'bullet3',
        label: 'Bullet 3: Dual Obligation ("Timeline AND Interim Solution")',
        analysis:
          'Notice the conjunction "and". Asking only when technicians will arrive misses half of Bullet 3! You must also propose or request a temporary workaround (such as relocating to an unused fourth-floor suite or installing a portable cooling unit).',
      },
    ],
    contrast: {
      ceilingLabel: 'Band 6 Ceiling Pattern (Register Clash + Partial Bullet 3)',
      ceilingText:
        'Dear Sir or Madam, Hey, hope you are doing great! I am super annoyed because the AC on our floor has been totally broken for two weeks and everyone is sweating like crazy. We bought two cheap fans ourselves. Please fix it ASAP so we can work properly. Best wishes, Alex',
      ceilingNotes: [
        { code: 'TA', text: 'Ignores the given name ("Ms Alvarez"); misses the second half of Bullet 3 (no interim solution requested); minimal extension of Bullet 1 and Bullet 2.' },
        { code: 'CC', text: 'All three functions compressed into one undifferentiated paragraph.' },
        { code: 'LR', text: 'Severe register clash: starts hyper-formal ("Dear Sir or Madam") then swings into casual slang ("Hey", "super annoyed", "ASAP").' },
        { code: 'GRA', text: 'Simple chained clauses lacking polite professional modality.' },
      ],
      controlledLabel: 'Band 8+ Illustrative Alternative (Consistent Semi-Formal Tone)',
      controlledText:
        'Dear Ms Alvarez,\n\nI am writing regarding the air-conditioning unit on the third floor, which has failed to cool our office suite for the past fortnight. By early afternoon, temperatures in our south-facing meeting room exceed thirty degrees, forcing us to reschedule client briefings, slowing routine drafting, and leaving several staff with headaches by mid-afternoon.\n\nOver the past week, our team logged two maintenance tickets on the building portal, kept the corridor vents propped open during mornings, and brought in portable desk fans. Although these measures offer brief relief, the fans create distracting background noise during video calls and barely cool the interior rooms.\n\nCould you please confirm when a qualified engineer will complete the permanent repair and advise whether our team could temporarily relocate to the vacant seminar room on the fourth floor until normal cooling is restored?\n\nYours sincerely,\nAlex Carter',
      controlledNotes: [
        { code: 'TA', text: 'States purpose immediately, develops every bullet concretely, and satisfies BOTH halves of Bullet 3 (repair schedule + temporary room request).' },
        { code: 'CC', text: 'Clean paragraph progression from Purpose + Impact → Temporary Steps → Dual Request.' },
        { code: 'LR', text: 'Steady semi-formal professional register throughout ("for the past fortnight", "logged two maintenance tickets", "vacant seminar room") with matching "Dear Ms Alvarez / Yours sincerely".' },
        { code: 'GRA', text: 'Polite indirect inquiry ("Could you please confirm when... and advise whether...") and concise participial clauses.' },
      ],
    },
    microDraft: {
      prompt: 'Draft the salutation, opening purpose sentence, and Bullet 1 (impact on daily work) for Ms Alvarez (45 to 75 words).',
      placeholder: 'Dear Ms Alvarez,\nI am writing regarding...',
      targetRange: '45 to 75 words',
      checklist: [
        'Did I open with "Dear Ms Alvarez," and state the purpose in the very first sentence?',
        'Is my tone consistently polite and professional (no "Hey", "ASAP", or overly stiff legalese)?',
        'Did I extend Bullet 1 with at least two concrete effects on daily office work?',
      ],
    },
  },

  'lab-w-t2-prompt': {
    id: 'lab-w-t2-prompt',
    skill: 'writing',
    unitId: 'w-t2-prompt-layers-and-plan',
    title: 'Task 2 Prompt Deconstructor: Preventing One-Sided Drift',
    subtitle:
      'Break a Discussion + Opinion prompt into its three exact obligations, see why memorised "two sides" templates cap Band 6, and draft a crisp direct thesis.',
    trackLabel: 'Academic & GT Writing · Task 2',
    taskCriterionCode: 'TR',
    promptSegments: [
      { text: 'Some planners argue that governments should ' },
      { text: 'invest public funds primarily in high-speed intercity rail,', hotspotId: 'viewA' },
      { text: ' while others contend that ' },
      { text: 'expanding regional airports offers greater economic value.', hotspotId: 'viewB' },
      { text: ' ' },
      { text: 'Discuss both these views and give your own opinion.', hotspotId: 'command' },
    ],
    hotspots: [
      {
        id: 'viewA',
        label: 'Obligation 1: Fairly Develop the Case for Intercity Rail',
        analysis:
          'Even if you prefer regional airports, you MUST explain the strongest genuine logic behind rail investment (e.g., lower per-passenger emissions, city-centre-to-city-centre reliability, corridor productivity).',
      },
      {
        id: 'viewB',
        label: 'Obligation 2: Fairly Develop the Case for Regional Airports',
        analysis:
          'You must also examine why regional aviation advocates see higher economic value (e.g., connecting remote or island towns rapidly without decades of land acquisition and track construction).',
      },
      {
        id: 'command',
        label: 'Obligation 3: Clear Position Throughout (Not Hidden Until the Conclusion)',
        analysis:
          'At Band 7 to 9 Task Response, your own opinion must be transparent from the introduction and consistently defended rather than appearing as a surprise in the final sentence.',
      },
    ],
    contrast: {
      ceilingLabel: 'Band 6 Ceiling Pattern (Memorised Opener + Hidden Stance)',
      ceilingText:
        'Nowadays, transport is a hot topic in modern society and every coin has two sides. Some people think trains are good while others say airports are better for the economy. This essay will discuss both views and give my opinion in the conclusion.',
      ceilingNotes: [
        { code: 'TR', text: 'Announces that an opinion will appear later instead of stating a clear position up front; empty filler phrases add zero analytical content.' },
        { code: 'CC', text: 'Formulaic announcement sentence ("This essay will discuss...") signals mechanical planning.' },
        { code: 'LR', text: 'Cliché idioms ("hot topic", "every coin has two sides") and imprecise broad words ("good", "better").' },
        { code: 'GRA', text: 'Overly generic opening clauses with minimal lexical density.' },
      ],
      controlledLabel: 'Band 8+ Illustrative Alternative (Direct Framing + Qualified Position)',
      controlledText:
        'Allocating national transport budgets between high-speed rail corridors and regional airports involves balancing long-term sustainability against immediate geographic reach. While regional aviation can connect dispersed towns far more quickly at lower upfront capital cost, I contend that densely populated corridors benefit more substantially from rail investment once energy efficiency and reliable centre-to-centre capacity are taken into account.',
      controlledNotes: [
        { code: 'TR', text: 'Directly frames the real policy trade-off, acknowledges the strongest rationale of the opposing side, and states a clear, qualified thesis immediately.' },
        { code: 'CC', text: 'Concessive "While..., I contend..." previews the exact essay architecture without using a robotic meta-sentence.' },
        { code: 'LR', text: 'Topic-authentic collocations ("upfront capital cost", "dispersed towns", "centre-to-centre capacity") with zero clichés.' },
        { code: 'GRA', text: 'Clean complex sentence integrating gerund subject, concession, and conditional qualification.' },
      ],
    },
    microDraft: {
      prompt: 'Write a 2-sentence introduction (40 to 65 words) that frames the rail-vs-airport trade-off directly and makes your own position clear immediately.',
      placeholder: 'Deciding whether to direct public transport budgets toward...',
      targetRange: '40 to 65 words',
      checklist: [
        'Did I avoid empty clichés ("Nowadays", "hot topic", "every coin has two sides", "This essay will...")?',
        'Does my introduction reflect BOTH policy options accurately?',
        'Is my own stance unmistakable by the end of sentence 2?',
      ],
    },
  },

  'lab-w-t2-cohesion': {
    id: 'lab-w-t2-cohesion',
    skill: 'writing',
    unitId: 'w-t2-body-paragraphs-and-mechanisms',
    title: 'Body Paragraph Mechanics: Replacing Mechanical Linkers with Reference Chains',
    subtitle:
      'See how Band 8+ writers chain ideas through causal mechanisms and noun-phrase referencing ("this bottleneck", "such subsidies") instead of stacking "Firstly / Furthermore / Moreover".',
    trackLabel: 'Academic & GT Writing · Task 2',
    taskCriterionCode: 'TR',
    promptSegments: [
      { text: 'Core Paragraph Blueprint: ' },
      { text: '[1. Clear Controlling Claim]', hotspotId: 'claim' },
      { text: ' → ' },
      { text: '[2. Explicit Causal Mechanism]', hotspotId: 'mech' },
      { text: ' → ' },
      { text: '[3. Bounded Real-World Illustration]', hotspotId: 'illus' },
      { text: ' → ' },
      { text: '[4. Qualified Link Back to Position]', hotspotId: 'link' },
    ],
    hotspots: [
      {
        id: 'claim',
        label: '1. Controlling Claim (One Main Idea per Paragraph)',
        analysis:
          'State one focused argument rather than listing three separate reasons in a single paragraph. One deeply developed mechanism outscores three superficial bullet points.',
      },
      {
        id: 'mech',
        label: '2. Causal Mechanism ("Why" and "How", Not Circular Repetition)',
        analysis:
          'Examiners check whether your second sentence explains HOW the cause leads to the outcome rather than simply rewording sentence 1.',
      },
      {
        id: 'illus',
        label: '3. Plausible, Bounded Illustration (No Fake 87% Statistics)',
        analysis:
          'Use a realistic concrete scenario or well-known mechanism rather than inventing fake university surveys.',
      },
      {
        id: 'link',
        label: '4. Referential Chaining Over Front-Loaded Linkers',
        analysis:
          'Connect sentences using demonstrative noun phrases ("this time saving", "such congestion") and lexical overlap rather than opening every sentence with "Moreover," or "Furthermore,".',
      },
    ],
    contrast: {
      ceilingLabel: 'Band 6 Ceiling Pattern (Mechanical Front-Linkers + Circular Logic)',
      ceilingText:
        'Firstly, high-speed trains are very convenient for workers. Furthermore, people can travel fast from one city to another without wasting time. Moreover, this convenience helps the economy grow rapidly. For example, a 2023 survey proved 89% of passengers prefer trains. Therefore, rail is good.',
      ceilingNotes: [
        { code: 'TR', text: 'Circular expansion: sentences 1, 2, and 3 repeat "fast/convenient" without explaining HOW faster travel lifts economic output; invents a fake 89% statistic.' },
        { code: 'CC', text: 'Every sentence begins with a mechanical front-linker ("Firstly", "Furthermore", "Moreover", "For example", "Therefore"), capping CC around Band 6.' },
        { code: 'LR', text: 'Vague general modifiers ("very convenient", "rapidly", "good").' },
        { code: 'GRA', text: 'Uniform subject-verb-object rhythm across all five sentences.' },
      ],
      controlledLabel: 'Band 8+ Illustrative Alternative (Explicit Mechanism + Referential Cohesion)',
      controlledText:
        'The strongest economic case for high-speed rail lies in its ability to expand regional labour markets without forcing households to relocate. Because stations sit in urban cores and eliminate airport security queues, two cities three hundred kilometres apart can function as a single commuter belt for specialist engineers, consultants, and hospital staff. This tighter access allows firms outside the capital to recruit niche talent that would otherwise cluster exclusively in one overcrowded metropolis, provided ticket fares remain affordable for regular commuters.',
      controlledNotes: [
        { code: 'TR', text: 'Explicit causal chain: central stations + no security delays → single labour corridor → regional firms recruit specialist talent, carefully bounded by a fare condition.' },
        { code: 'CC', text: 'Zero mechanical front-linkers! Cohesion flows invisibly through "Because...", "This tighter access...", and "that would otherwise...".' },
        { code: 'LR', text: 'Natural economic vocabulary ("regional labour markets", "commuter belt", "niche talent", "overcrowded metropolis").' },
        { code: 'GRA', text: 'Varied sentence lengths, causal subordination, relative clause, and closing proviso ("provided ticket fares remain affordable...").' },
      ],
    },
    microDraft: {
      prompt: 'Write ONE focused body paragraph (75 to 110 words) defending EITHER rail OR regional airports using Claim → Mechanism → Concrete Illustration, with ZERO mechanical front-linkers.',
      placeholder: 'Advocates of regional airports point out that...',
      targetRange: '75 to 110 words',
      checklist: [
        'Did I develop ONE clear mechanism instead of listing three thin points?',
        'Did I link sentences via reference phrases ("this delay", "such towns") rather than "Firstly / Furthermore / Moreover"?',
        'Did I avoid invented percentage statistics and keep my example realistic and bounded?',
      ],
    },
  },

  // =========================================================================
  // SPEAKING LABS (3 Conversational Studios synced to real .m4a recordings)
  // =========================================================================
  'lab-s-part2-turn': {
    id: 'lab-s-part2-turn',
    skill: 'speaking',
    unitId: 's-part2-long-turn-and-timeframes',
    title: 'Part 2 Long Turn Studio: Two Distinct Band 8+ Angles & Fluency Escalator',
    subtitle:
      'Listen to the long turn built from 12-word notes, compare two completely different ways to answer the exact same cue card, then practise with the 4/3/2 Fluency Escalator.',
    audioClips: [
      {
        label: 'Part 2 Long Turn Model (Delivered from Keyword Notes)',
        src: 'audio/ielts/study/s-part2-longturn.m4a',
        voices: 'US Candidate (Samantha)',
      },
    ],
    promptCard: {
      heading: 'Part 2 Cue Card',
      text: 'Describe a practical skill that took you some time to learn.',
      bullets: [
        'what the skill is',
        'when and how you started learning it',
        'what made it challenging at first',
        'and explain how this skill helps you today or in the future.',
      ],
    },
    angles: [
      {
        label: 'Angle A: Touch-Typing (Academic Routine)',
        strategyTitle: 'Condensed 3-Timeframe Arc (Matches Audio Above; Expand to 1.5–2 min in Exam)',
        keywordNotes: 'touch-typing | 2 yrs ago uni essays | slow/errors | 15m app | lecture notes | shorthand next',
        response:
          'I would like to describe a practical skill that took me several months to learn, which was touch-typing without looking at the keyboard. I started learning it about two years ago when I began writing longer essays for university. At first, my typing speed dropped dramatically, and I made frequent spelling errors. I had to practice for fifteen minutes every evening on a simple web application. Nowadays, it has become second nature. I can type lecture notes quickly while looking at the whiteboard, which saves me a great deal of revision time. Looking ahead, I plan to learn shorthand notation next year because accurate note-taking will be essential in my future role as a legal researcher.',
        annotations: [
          { code: 'FC', feature: 'Clause-boundary transitions', note: 'Time markers ("At first", "Nowadays", "Looking ahead") organize this condensed arc cleanly so you can extend details to 1.5 to 2 minutes in the live exam.' },
          { code: 'LR', feature: 'Natural everyday idioms', note: '"second nature", "dropped dramatically", and "a great deal of revision time" fit spoken register effortlessly.' },
          { code: 'GRA', feature: 'Three-timeframe tense control', note: 'Shifts accurately across past simple ("began", "dropped"), present perfect ("has become"), and future intention ("plan to learn").' },
        ],
      },
      {
        label: 'Angle B: Adjusting a Bicycle Derailleur (Hands-On Concrete Story)',
        strategyTitle: 'Same Cue Card, Completely Different Topic & Personal Voice',
        keywordNotes: 'bike gears | rainy commute | chain slipping | YouTube + Allen key | silent shifts | save money',
        response:
          'One practical skill that took me longer than expected to master was tuning the rear gears on my commuter bicycle. I picked it up last autumn after my chain kept jumping mid-hill in pouring rain and the local bike shop had a three-week backlog. Honestly, the trickiest part was resisting the urge to turn every screw at once; until I understood how cable tension interacted with the limit stops, I kept making the rattling worse. Once I slowed down and adjusted one quarter-turn at a time, everything clicked. Now I can diagnose a noisy drivetrain in five minutes on my balcony, which keeps my daily commute reliable and saves me repair fees.',
        annotations: [
          { code: 'FC', feature: 'Conversational honesty', note: 'Spoken stance marker ("Honestly, the trickiest part was...") sounds genuinely spontaneous rather than recited.' },
          { code: 'LR', feature: 'Domain-specific precision', note: '"commuter bicycle", "three-week backlog", "cable tension", "drivetrain" demonstrate real lexical control without forced academic buzzwords.' },
          { code: 'P', feature: 'Natural chunking opportunities', note: 'Clear clause breaks let you pause to breathe between ideas instead of hesitating mid-phrase.' },
        ],
      },
    ],
    escalatorRounds: [120, 90, 60],
    selfAudit: [
      { code: 'FC', check: 'Did my pauses occur mainly at natural clause boundaries while choosing ideas, rather than mid-phrase while hunting for basic words?' },
      { code: 'LR', check: 'Did I use concrete, topic-specific vocabulary instead of repeating vague words like "very good" or "very hard"?' },
      { code: 'GRA', check: 'Did I shift cleanly across past, present, and future tenses without losing verb-ending accuracy?' },
      { code: 'P', check: 'Did I keep steady phrasing chunks and audible word-final consonants so an examiner could follow effortlessly?' },
    ],
  },

  'lab-s-part3-chain': {
    id: 'lab-s-part3-chain',
    skill: 'speaking',
    unitId: 's-part3-operations-and-development',
    title: 'Part 3 Abstract Discussion Studio: Mechanism, Hedge & Counter-Condition',
    subtitle:
      'Hear how a Band 8+ response shifts from personal anecdote to societal analysis, then compare two contrasting viewpoints to practise spontaneous argument.',
    audioClips: [
      {
        label: 'Part 3 Examiner & Candidate Exchange',
        src: 'audio/ielts/study/s-part3-chain.m4a',
        voices: 'Examiner (British) & Candidate (Australian)',
      },
    ],
    promptCard: {
      heading: 'Part 3 Examiner Question',
      text: 'Why do you think some working adults find it difficult to learn new practical skills?',
    },
    angles: [
      {
        label: 'Angle A: Structural Fatigue & Employer Support',
        strategyTitle: 'Direct Claim → Mechanism → Representative Case → Counter-Condition',
        response:
          'I think the primary obstacle is cognitive fatigue combined with inflexible working hours. After completing a demanding eight-hour shift, most adults have limited mental energy to absorb unfamiliar procedures. For instance, someone working full-time in healthcare may find it almost impossible to attend regular evening language classes. That said, when employers provide dedicated training hours during the working week, adult skill acquisition tends to be much more successful.',
        annotations: [
          { code: 'FC', feature: 'Abstract-level framing', note: 'Moves directly to societal patterns ("most adults", "someone in healthcare") instead of only talking about oneself.' },
          { code: 'LR', feature: 'Measured hedging', note: '"tends to be", "almost impossible", and "primary obstacle" avoid extreme overstatements.' },
          { code: 'GRA', feature: 'Concessive counter-condition', note: '"That said, when employers provide dedicated training hours..." demonstrates nuanced two-sided reasoning.' },
        ],
      },
      {
        label: 'Angle B: Psychological Friction & Opportunity Cost',
        strategyTitle: 'Alternative Psychological Lens (Zero Overlap with Angle A)',
        response:
          'Beyond pure lack of time, I suspect embarrassment plays a bigger role than people admit. Children expect to make clumsy mistakes when they start something new, whereas adults are used to feeling competent in their jobs and often dislike looking like beginners again. On top of that, every evening spent practising a skill competes directly with family commitments or rest. Unless the payoff feels immediate, it is very easy to give up during that awkward early plateau.',
        annotations: [
          { code: 'FC', feature: 'Smooth layered progression', note: '"Beyond pure lack of time..." and "On top of that..." add depth without sounding like a written essay.' },
          { code: 'LR', feature: 'Precise spoken nuance', note: '"clumsy mistakes", "competes directly with", "awkward early plateau" convey subtle meaning clearly.' },
          { code: 'GRA', feature: 'Contrast + conditional clause', note: 'Pairs "whereas" contrast with an "Unless..." conditional naturally in speech.' },
        ],
      },
    ],
    escalatorRounds: [45, 35, 25],
    selfAudit: [
      { code: 'FC', check: 'Did I answer at a general / societal level rather than turning Part 3 back into a narrow personal story?' },
      { code: 'LR', check: 'Did I hedge naturally ("tends to", "in many cases") instead of claiming absolute universals ("all adults")?' },
      { code: 'GRA', check: 'Did I include at least one explicit causal link ("because", "which means") or counter-condition ("that said", "unless")?' },
      { code: 'P', check: 'Did I emphasize the key contrasting words so the examiner immediately heard the pivot in my argument?' },
    ],
  },

  'lab-s-prosody-chunks': {
    id: 'lab-s-prosody-chunks',
    skill: 'speaking',
    unitId: 's-pronunciation-stress-pace',
    title: 'Prosody, Contrastive Stress & Breath-Group Chunking Lab',
    subtitle:
      'Hear how contrastive stress alters meaning and why breathless rushing lowers intelligibility compared with controlled grammatical chunks. Any clear global accent can achieve Band 9.',
    audioClips: [
      {
        label: 'Clip 1: Contrastive Stress & Final Consonant Precision',
        src: 'audio/ielts/study/s-stress-contrast.m4a',
        voices: 'Pronunciation Coach (British)',
      },
      {
        label: 'Clip 2: Breathless Rushing (Version A) vs. Meaning Chunks (Version B)',
        src: 'audio/ielts/study/s-pacing-chunks.m4a',
        voices: 'Narrator (British), Candidate A (rushed US), Candidate B (chunked Australian)',
      },
    ],
    stressLab: {
      words: [
        { word: 'I', meaning: 'I wanted the blue folder (not my colleague; somebody else wanted a different one).' },
        { word: 'wanted', meaning: 'I wanted it earlier, even though I may no longer need it now.' },
        { word: 'the', meaning: 'Rarely stressed unless insisting on THE specific blue folder everyone knows about.' },
        { word: 'blue', meaning: 'Contrast on colour: I wanted the BLUE folder, not the green or grey one.' },
        { word: 'folder', meaning: 'Contrast on object: I wanted the blue FOLDER, not the blue notebook.' },
      ],
    },
    angles: [
      {
        label: 'Chunked Delivery Blueprint (Version B)',
        strategyTitle: 'Single Slash (/) = Short Breath Boundary · Double Slash (//) = Falling Completion Pitch',
        response:
          'In my opinion / education is essential for local economic growth / especially in areas with youth unemployment // because young adults need adaptable workplace skills //',
        annotations: [
          { code: 'P', feature: 'Intelligibility over accent imitation', note: 'Research (Munro & Derwing) and IELTS descriptors confirm that clear chunking, nuclear stress, and final consonants matter far more than imitating a British or American accent.' },
          { code: 'FC', feature: 'Speed myth debunked', note: 'Speaking rapidly without breath boundaries blurs clause structure and lowers BOTH Fluency and Pronunciation.' },
        ],
      },
    ],
    escalatorRounds: [30, 25, 20],
    selfAudit: [
      { code: 'P', check: 'Did my voice drop slightly on double-slash (//) completion boundaries rather than rising uncertainly at the end of every statement?' },
      { code: 'P', check: 'Were word-final /t/, /d/, and /s/ endings audible in phrases like "helped the patient" or "adaptable skills"?' },
      { code: 'FC', check: 'Did I pause cleanly between grammatical chunks instead of rushing and running out of breath mid-sentence?' },
    ],
  },
}

export const LAB_IDS = Object.keys(IELTS_LABS)

export function getInteractiveLab(labId) {
  return IELTS_LABS[labId] ?? null
}
