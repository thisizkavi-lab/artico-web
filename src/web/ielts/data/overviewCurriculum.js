/**
 * Module 0: Everything About IELTS (8 Focused Lessons).
 *
 * Replaces both the 19 shallow poster cards and the 21 orphaned textbook units
 * with one crisp, self-contained, 2026-accurate orientation to IELTS.
 */

export const OFFICIAL_IELTS_LINKS = [
  {
    title: 'IELTS Academic Test Format (ielts.org)',
    url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test',
    note: 'Official breakdown of Academic Listening, Reading, Writing, and Speaking.',
  },
  {
    title: 'IELTS General Training Format (ielts.org)',
    url: 'https://ielts.org/take-a-test/test-types/ielts-general-training-test',
    note: 'Official guide to General Training survival, workplace, and letter tasks.',
  },
  {
    title: 'Official Free Sample Test Questions (ielts.org)',
    url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions',
    note: 'Cross-check your Artico mock performance against official released specimens.',
  },
  {
    title: 'How IELTS Is Scored & Band Descriptors (ielts.org)',
    url: 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail',
    note: 'Official band calculation, rounding rules, and public assessment criteria.',
  },
  {
    title: 'IELTS One Skill Retake Policy (ielts.org)',
    url: 'https://ielts.org/take-a-test/test-types/ielts-one-skill-retake',
    note: 'Eligibility rules, 60-day window, and accepting organisations.',
  },
]

export const IELTS_MYTHS_12 = [
  {
    myth: 'You need a British or American accent to get Band 8 in Speaking.',
    truth: 'Accent is never penalised. Examiners score Pronunciation on clarity, word stress, thought-group chunking, and natural intonation. Any regional accent that stays easy to follow can reach Band 8 or 9.',
  },
  {
    myth: 'Memorising rare, complicated vocabulary raises Lexical Resource automatically.',
    truth: 'Unnatural collocations ("enhance the dilemma", "plethora of youngsters") lock Lexical Resource at Band 6. Examiners reward precise, natural word choice and idiomatic collocation far more than rare words.',
  },
  {
    myth: 'IELTS Listening gives 10 minutes at the end to check and transfer answers.',
    truth: 'Only the retiring paper-based exam gave 10 minutes to copy answers onto an answer sheet. On IELTS on Computer, you type answers live and receive exactly 2 minutes at the end to check spelling and limits.',
  },
  {
    myth: 'Writing 380 words in Task 2 scores higher than writing 275 words.',
    truth: 'Length adds zero bonus marks. Overwriting usually creates rushed conclusions, repetition, and unproofread grammar errors. Focused, well-developed 265-290 word essays consistently outscore rambling 400-word drafts.',
  },
  {
    myth: 'There is a fixed band penalty if you write 148 words in Task 1.',
    truth: 'Since the May 2023 rubric unification, there is no mechanical per-word deduction (responses of 20 words or fewer score Band 1). However, short scripts rarely develop enough detail or language range to clear Band 6.',
  },
  {
    myth: 'If the Speaking examiner interrupts you during Part 2, you made a mistake.',
    truth: 'Examiners are strictly required to stop Part 2 at the 2-minute mark to protect test timing. Being stopped at 2:00 is a positive sign that you sustained your monologue cleanly.',
  },
  {
    myth: 'A strong Writing Task 1 can carry a weak Task 2 essay.',
    truth: 'Task 2 carries double the weight of Task 1 (2/3 vs. 1/3). A Band 7.5 Task 1 paired with a Band 5.5 Task 2 still averages out to Band 6.0.',
  },
  {
    myth: 'General Training Reading is much easier to score Band 7 on than Academic Reading.',
    truth: 'Although GT texts use simpler everyday language, the band curve is far steeper: Band 7.0 requires roughly 34-35 out of 40 in GT Reading, compared with 30-32 out of 40 in Academic Reading.',
  },
  {
    myth: 'Starting every paragraph with "Furthermore", "Moreover", and "In conclusion" boosts Coherence.',
    truth: 'Mechanical, front-loaded linking words are an explicit Band 6 descriptor. Band 7 and 8 essays rely on clear paragraph progression and subtle referencing ("this shift", "such policies", "the former").',
  },
  {
    myth: 'Every Reading question follows the order of the passage.',
    truth: 'Only 7 question families follow passage order. Matching Headings, Matching Information to Paragraphs, Matching Features, and Diagram Labels are out of order.',
  },
  {
    myth: 'Doing 20 timed mock tests in a row is the fastest way to jump from Band 6 to Band 7.5.',
    truth: 'Timed mocks measure your current ceiling; they do not fix it. Without analysing why you missed each mark (distractor type, false vs. not given logic, overview structure), you repeat the same habits 20 times.',
  },
  {
    myth: 'Copying impressive phrases from the Writing prompt saves time and boosts accuracy.',
    truth: 'Examiners exclude verbatim copied prompt text from both your word count and your Lexical Resource score. Always paraphrase the prompt naturally in your own words.',
  },
]

export const RUBRIC_COMPARE_WRITING = [
  {
    criterion: 'Task Achievement (Task 1) / Task Response (Task 2)',
    band6: 'Addresses the prompt, though one part may be thinner than another. Task 1 attempts an overview; Task 2 states a position that may blur or shift by the conclusion.',
    band7: 'Covers every part clearly. Task 1 includes a clear overview of main trends, differences, or stages. Task 2 keeps one unmistakable position from intro to conclusion.',
    band8: 'Fully develops relevant, well-extended points with sharp selection of key features (Task 1) and zero unsupported generalities (Task 2).',
    exampleWeak: 'In 2000 solar was 4%, in 2005 it was 8%, in 2010 it was 15%, and in 2020 it was 32%. Wind also went up.',
    exampleStrong: 'Overall, renewable generation expanded sharply across the two-decade period, with solar surging eightfold from a minor baseline of 4% to become the second-largest source by 2020.',
  },
  {
    criterion: 'Coherence & Cohesion',
    band6: 'Overall order makes sense, but linking words feel mechanical or overused ("Moreover", "Besides"). Pronouns sometimes repeat awkwardly or lose clarity.',
    band7: 'Logical flow throughout. Each paragraph owns one clear central idea. Uses referencing ("this rise", "these facilities") alongside varied connectors flexibly.',
    band8: 'Reader follows the argument effortlessly. Transitions feel invisible, paragraphing is tight, and cohesion never draws attention to itself.',
    exampleWeak: 'Furthermore, public transit reduces traffic. Moreover, public transit lowers emissions. In addition, public transit saves commuters money.',
    exampleStrong: 'Expanding public transit relieves road congestion while cutting urban emissions. Beyond these environmental gains, reliable rail corridors reduce daily commuting costs for lower-income households.',
  },
  {
    criterion: 'Lexical Resource',
    band6: 'Adequate everyday range, with noticeable slips in collocation or register when attempting less common terms. Occasional spelling errors.',
    band7: 'Sufficient precision to discuss abstract ideas clearly. Uses natural collocations and less common vocabulary with only occasional minor slips.',
    band8: 'Wide, fluent, exact word choice. Natural academic phrasing and precise verbs; spelling and word-form slips are rare.',
    exampleWeak: 'Governments should make a big effort to fix the bad effects of city crowding on people.',
    exampleStrong: 'Municipal authorities can ease urban overcrowding by investing in regional rail links and affordable mid-rise housing.',
  },
  {
    criterion: 'Grammatical Range & Accuracy',
    band6: 'Mixes simple and complex sentences, but errors persist whenever clauses get longer (articles, subject-verb agreement, punctuation).',
    band7: 'Uses varied complex structures (concession, relative clauses, conditionals) with frequent error-free sentences and clean punctuation.',
    band8: 'Controls a wide range of structures flexibly; the majority of sentences are completely error-free.',
    exampleWeak: 'Although remote work has many benefit, however some employees feels isolated when they working at home.',
    exampleStrong: 'Although remote work eliminates daily commuting, some employees feel isolated when working from home for extended periods.',
  },
]

export const RUBRIC_COMPARE_SPEAKING = [
  {
    criterion: 'Fluency & Coherence',
    band6: 'Willing to keep talking, but loses momentum at times through repetition, self-correction, or searching for words. Discourse markers repeat ("actually", "like").',
    band7: 'Speaks at length without noticeable strain. Occasional hesitation is brief; uses flexible signposts to connect reasons, examples, and contrasts.',
    band8: 'Speaks smoothly with rare self-correction. Any pauses are for thinking about ideas (content), not hunting for English grammar or vocabulary.',
  },
  {
    criterion: 'Lexical Resource',
    band6: 'Enough vocabulary to make meaning clear across topics; paraphrases reasonably well, though uncommon expressions often sound slightly off.',
    band7: 'Flexible vocabulary across personal and abstract themes; uses some idiomatic phrasing and natural collocations accurately.',
    band8: 'Wide vocabulary deployed naturally and precisely; paraphrases seamlessly whenever an exact term is unavailable.',
  },
  {
    criterion: 'Grammatical Range & Accuracy',
    band6: 'Uses a mix of simple and complex structures with limited flexibility; errors appear regularly in longer spoken clauses.',
    band7: 'Produces varied tenses, conditionals, and relative clauses with frequent error-free utterances.',
    band8: 'Wide grammatical control; most utterances are error-free with only occasional unsystematic slips.',
  },
  {
    criterion: 'Pronunciation',
    band6: 'Generally clear throughout, though word stress, rhythm, or chunking lapses occasionally force the listener to work harder.',
    band7: 'Shows all positive Band 6 features plus steadier control of stress, rhythm, and intonation; consistently easy to follow.',
    band8: 'Sustains natural chunking, contrastive stress, and expressive intonation with minimal L1 interference; effortless to understand.',
  },
]

export const OVERVIEW_LESSONS = [
  {
    id: 'ov-01',
    number: '01',
    group: 'The Exam',
    title: 'Academic vs. General Training & The 2026 Computer Exam',
    minutes: 5,
    lead: 'Choose the exact test your institution requires and know how IELTS is delivered today before you spend an hour studying.',
    sections: [
      {
        heading: 'Two versions, one shared core',
        paragraphs: [
          'IELTS comes in two formats: IELTS Academic (required for undergraduate and postgraduate university entry and professional registration in fields such as medicine, nursing, or engineering) and IELTS General Training (used primarily for skilled migration, work visas, and secondary-level training).',
          'Listening and Speaking are completely identical across both formats. Only Reading and Writing Task 1 change. Academic Reading uses three long university-level articles and Task 1 requires summarising visual data, processes, or maps. General Training Reading uses everyday notices, workplace policies, and one longer text, while Task 1 requires writing a real-world letter.',
        ],
      },
      {
        heading: 'IELTS on Computer is now the global default',
        paragraphs: [
          'Starting mid-2026, the IELTS partners (British Council, IDP, and Cambridge) began retiring traditional paper-based IELTS globally in favour of IELTS on Computer. The questions, difficulty, band descriptors, and face-to-face or video-call human Speaking interview remain unchanged. Computer results arrive in 1 to 5 days.',
          'In selected non-UKVI locations, a hybrid "Writing on Paper" option allows candidates to complete Listening and Reading on screen while handwriting Writing on paper. For UKVI visas and most centres worldwide, all written components are typed on screen with spellcheck disabled.',
        ],
      },
      {
        heading: 'One Skill Retake (OSR)',
        paragraphs: [
          'If you sit a full IELTS on Computer test and miss your target in just one skill, One Skill Retake lets you re-sit that single component within 60 days without repeating the other three. You receive an updated Test Report Form while keeping your original report valid. Always verify on ielts.org that your target university or visa authority accepts OSR.',
        ],
      },
    ],
    comparisonTable: {
      headers: ['Component', 'IELTS Academic', 'IELTS General Training'],
      rows: [
        ['Listening', 'Identical (4 parts, 40 Qs, ~30m + 2m review)', 'Identical (4 parts, 40 Qs, ~30m + 2m review)'],
        ['Reading', '3 long academic passages (~2,150-2,750 words)', '3 sections: survival notices, workplace policies, 1 long text'],
        ['Writing Task 1 (1/3)', 'Summarise a chart, table, process, or map (>=150w)', 'Write a formal, semi-formal, or informal letter (>=150w)'],
        ['Writing Task 2 (2/3)', 'Discursive essay on an academic/societal issue (>=250w)', 'Discursive essay on a general-interest topic (>=250w)'],
        ['Speaking', 'Identical (3-part human interview, 11-14 min)', 'Identical (3-part human interview, 11-14 min)'],
      ],
    },
    check: {
      prompt: 'Which two sections differ between IELTS Academic and IELTS General Training?',
      options: [
        'Listening and Speaking',
        'Reading and Writing Task 1',
        'Listening Part 4 and Writing Task 2',
        'All four skills use completely different tests',
      ],
      answer: 1,
      why: 'Listening and Speaking are identical across Academic and General Training. Only Reading and Writing Task 1 change (with Task 2 essays following the same structure and criteria in both tracks).',
    },
  },
  {
    id: 'ov-02',
    number: '02',
    group: 'The Exam',
    title: 'The 2h 45m Exam Blueprint',
    minutes: 4,
    lead: 'Listening, Reading, and Writing run back-to-back in one continuous sitting with no breaks. Knowing the exact clock prevents late-exam fatigue.',
    sections: [
      {
        heading: 'Exact sequence and time allocation',
        paragraphs: [
          'On test day, you complete Listening, Reading, and Writing in that exact order without leaving your seat. Speaking is conducted separately by a certified human examiner (either in person or over video call at the test centre) on the same day or within seven days before or after.',
          'There is no negative marking anywhere in IELTS. Leaving a Listening or Reading gap empty guarantees zero; entering your best grammatical guess costs nothing.',
        ],
      },
    ],
    timeline: [
      { skill: '1. Listening', time: '~30 min + 2 min review', items: '40 questions (4 parts x 10 Qs)', rule: 'Audio plays ONCE only. No pause or rewind. Type answers directly on screen.' },
      { skill: '2. Reading', time: '60 min strict', items: '40 questions (3 passages/sections)', rule: 'No extra transfer time. Suggested pace: 15 / 20 / 25 min (AC) or 15 / 15 / 30 min (GT).' },
      { skill: '3. Writing', time: '60 min shared clock', items: '2 tasks (Task 1 >=150w, Task 2 >=250w)', rule: 'Suggested split: 20 min Task 1 (1/3 weight), 40 min Task 2 (2/3 weight). Spellcheck is OFF.' },
      { skill: '4. Speaking', time: '11-14 min separate slot', items: 'Part 1 (4-5m), Part 2 (3-4m), Part 3 (4-5m)', rule: 'Recorded face-to-face or video interview with a certified examiner.' },
    ],
    check: {
      prompt: 'On IELTS on Computer, how much checking time do you receive after the final Listening recording ends?',
      options: [
        '10 minutes to transfer answers onto an answer sheet',
        '5 minutes to replay missed sections',
        '2 minutes to review typed answers, spelling, and word limits',
        'Zero minutes; the screen submits immediately',
      ],
      answer: 2,
      why: 'On IELTS on Computer, you type answers as you listen and receive exactly 2 minutes at the end to review spelling, grammar fit, and word limits. The legacy 10-minute transfer window belonged only to paper-based Listening.',
    },
  },
  {
    id: 'ov-03',
    number: '03',
    group: 'Scoring',
    title: 'Band Scores, Conversion Tables & Rounding Math',
    minutes: 6,
    lead: 'Understanding raw-to-band conversion and rounding prevents misplaced study effort and reveals how close you really are to your target.',
    sections: [
      {
        heading: 'How raw marks convert to Bands 0-9',
        paragraphs: [
          'Listening and Reading each award 1 mark per correct answer out of 40. Exact band cutoffs can shift by plus or minus 1 mark across versions through psychometric equating, but the benchmark ranges below give you an accurate target.',
          'Notice the General Training Reading curve: because GT survival and workplace texts are linguistically simpler, scoring Band 7.0 requires roughly 34-35 out of 40, whereas Academic Reading requires roughly 30-32 out of 40.',
        ],
      },
      {
        heading: 'Two rounding rules learners constantly confuse',
        paragraphs: [
          'Rule 1 (Overall 4-Skill Band): Your four skill bands are averaged and rounded to the nearest half band. Averages ending in .25 round UP to .5 (6.25 becomes 6.5) and averages ending in .75 round UP to the next whole band (6.75 becomes 7.0). Averages ending in .125 or .625 round down.',
          'Rule 2 (Inside Writing & Speaking): Within Writing and Speaking, the four assessment criteria do not round upward across a 0.25 gap. For example, criteria scores of 7, 7, 7, and 6 average 6.75 and map to Band 6.5. One weak criterion holds back the whole skill.',
        ],
      },
    ],
    widget: 'band-calculator',
    check: {
      prompt: 'A candidate scores Listening 7.5, Reading 7.0, Writing 6.0, Speaking 6.5. What is their Official Overall Band?',
      options: ['6.5', '7.0', '6.75', '6.0'],
      answer: 1,
      why: '(7.5 + 7.0 + 6.0 + 6.5) / 4 = 27.0 / 4 = 6.75. On the overall 4-skill average, .75 rounds UP to 7.0.',
    },
  },
  {
    id: 'ov-04',
    number: '04',
    group: 'Scoring',
    title: 'Inside the Examiner Rubric (Band 6 vs. 7 vs. 8)',
    minutes: 7,
    lead: 'Examiners do not grade by "impression". Every Writing and Speaking band is determined by four equally weighted criteria.',
    sections: [
      {
        heading: 'Why learners get stuck at Band 6.0',
        paragraphs: [
          'Most intermediate learners stay trapped at Band 6.0 or 6.5 not because their English is broken, but because they never fix the specific ceilings listed in the official rubric: missing a clear Task 1 overview, leaving one half of a Task 2 prompt underdeveloped, front-loading mechanical linkers, or answering Speaking Part 3 with personal stories.',
          'Use the Band 6 -> 7 -> 8 comparison matrix below as your permanent lens whenever you review your own essays and recordings.',
        ],
      },
    ],
    widget: 'rubric-matrix',
    check: {
      prompt: 'In Academic Writing Task 1, which single omission almost always caps Task Achievement below Band 7?',
      options: [
        'Using fewer than five rare synonyms',
        'Omitting a clear overview of the main trends, differences, or stages',
        'Writing 175 words instead of 220 words',
        'Not adding a personal opinion in the final paragraph',
      ],
      answer: 1,
      why: 'The official Band 7 Task Achievement descriptor explicitly requires a clear overview of main trends, differences, or stages. Personal opinions actually hurt Academic Task 1.',
    },
  },
  {
    id: 'ov-05',
    number: '05',
    group: 'Computer Exam',
    title: 'Hands-On Tour of the IELTS on Computer Screen',
    minutes: 5,
    lead: 'Exam-day computer unfamiliarity costs real marks. Practise every control right here before entering a timed mock.',
    sections: [
      {
        heading: 'Six screen tools that save minutes on test day',
        paragraphs: [
          '1. Split-screen independent scroll: Reading passages and Writing prompts stay on the left while questions or your editor scroll independently on the right.',
          '2. Text Highlight & Notes: Select any words in a Reading passage or Listening question to highlight key qualifiers ("only", "except") or attach a quick reminder note.',
          '3. Copy & Paste (Ctrl+C / Ctrl+V): In Reading completion tasks, copy exact wording directly from the passage into the answer box to eliminate spelling mistakes.',
          '4. Square-to-Circle Review Flag: Click Review on any tricky item so its number tile turns into a circle in the bottom bar for instant return.',
          '5. Live Word Counter (Spellcheck OFF): Writing tracks your exact word count in real time, and lets you switch freely between Task 1 and Task 2 within the shared 60-minute clock.',
          '6. Flashing Red Clock & Display Settings: The top clock turns red and flashes at 10 minutes and 5 minutes remaining. You can adjust text size and contrast (White on Black / Yellow on Black) anytime.',
        ],
      },
    ],
    widget: 'cd-screen-tour',
    check: {
      prompt: 'Which tool is strictly DISABLED during IELTS on Computer Writing?',
      options: [
        'Live word counter',
        'Copy and paste between your own paragraphs',
        'Automatic spellcheck and grammar autocorrect',
        'Switching back and forth between Task 1 and Task 2',
      ],
      answer: 2,
      why: 'Real IELTS on Computer disables spellcheck and autocorrect completely, which is why Artico also disables spellcheck inside Practice and Mock writing editors.',
    },
  },
  {
    id: 'ov-06',
    number: '06',
    group: 'Strategy',
    title: '12 Costly IELTS Myths (Debunked with Evidence)',
    minutes: 5,
    lead: 'Bad test-prep advice wastes months and actively lowers scores. Clear these twelve myths before beginning skill study.',
    sections: [
      {
        heading: 'Evidence beats internet folklore',
        paragraphs: [
          'Every claim below is checked directly against official British Council, IDP, and Cambridge assessment standards. Notice how many common "tricks" (memorised essay hooks, rare words, robotic linkers) actually trigger Band 6 penalties.',
        ],
      },
    ],
    widget: 'myths-12',
    check: {
      prompt: 'Why can memorising an ornate essay opening ("In today\'s rapidly evolving modern era...") hurt your Writing band?',
      options: [
        'Examiners ban sentences longer than twelve words',
        'Formulaic openings are discounted as memorised text and signal unnatural register',
        'It makes the introduction longer than 50 words',
        'It lowers your Listening score too',
      ],
      answer: 1,
      why: 'Examiners identify memorised templates immediately and assess your score on original, relevant language. A clear two-sentence paraphrase + direct thesis scores far higher.',
    },
  },
  {
    id: 'ov-07',
    number: '07',
    group: 'Strategy',
    title: 'Your Diagnostic Study Plan',
    minutes: 5,
    lead: 'Raising an IELTS score by 0.5 to 1.0 band takes targeted repair of specific error patterns, not mindless repetition of full tests.',
    sections: [
      {
        heading: 'The 4-stage Artico preparation loop',
        paragraphs: [
          'Stage 1 (Baseline): Sit Mock Form 01 (or one skill mock) under honest exam timing to find your real starting level and exact trap profile.',
          'Stage 2 (Skill Study + Targeted Drills): Study the exact units matching your missed patterns (for example, Listening Part 3 speaker vetoes, Reading False vs. Not Given, or Writing Task 1 Overviews) and drill full exam-length practice tasks.',
          'Stage 3 (Annotated Guided Tests): Run our unseen Guided Tests to catch traps in real time with pre-question checkpoints and post-answer trap autopsies.',
          'Stage 4 (Unseen Retest): Sit Mock Form 02 under full exam conditions and verify that your recurring traps have dropped before booking test day.',
        ],
      },
    ],
    widget: 'personal-plan',
    check: {
      prompt: 'What is the main reason students plateau at Band 6.0 even after completing 15 practice tests?',
      options: [
        'Practice tests do not have enough questions',
        'Checking a raw score without diagnosing the specific trap or rubric weakness repeats the same errors',
        'Listening recordings are too quiet',
        'Reading passages change topics every month',
      ],
      answer: 1,
      why: 'A mock test is a thermometer, not medicine. Progress comes from diagnosing which exact trap or rubric criterion cost marks, fixing that skill in Study and Guided mode, and retesting on unseen material.',
    },
  },
  {
    id: 'ov-08',
    number: '08',
    group: 'Language',
    title: 'Language That Actually Earns Marks',
    minutes: 5,
    lead: 'IELTS is fundamentally an exam of paraphrase, precision, and natural collocation. Learn how to use the searchable Language & Criteria Bank effectively.',
    sections: [
      {
        heading: 'Three language habits behind every Band 7.5+ score',
        paragraphs: [
          '1. Paraphrase recognition (Listening & Reading): Correct answers rarely repeat the exact words of the question. Train yourself to map meanings ("financial constraints" <-> "ran out of funding", "exclusively" <-> "one of several factors").',
          '2. Precision over rarity (Writing & Speaking): Knowing the exact boundary between "effective", "productive", and "potent" or between "society", "community", and "the public" prevents awkward Band 6 slips.',
          '3. Collocation and grammar hygiene: Learning verbs with their real prepositions ("contribute to", "result in", "capable of") and fixing recurring article/agreement slips produces clean, error-free sentences under clock pressure.',
        ],
      },
    ],
    widget: 'language-bridge',
    check: {
      prompt: 'Which sentence demonstrates Band 7.5+ Lexical Resource in Task 2?',
      options: [
        'A plethora of youngsters nowadays enhance the dilemma of smartphone addiction.',
        'Extended daily screen time can disrupt adolescent sleep patterns and reduce classroom concentration.',
        'Many kids use phones a lot and it is very bad for their brains and school stuff.',
        'In today\'s modern world, mobile devices are undeniably a double-edged sword for everyone.',
      ],
      answer: 1,
      why: 'Option B uses natural, exact academic collocations ("disrupt sleep patterns", "reduce classroom concentration") with zero awkward thesaurus-stuffing or clichés.',
    },
  },
]
