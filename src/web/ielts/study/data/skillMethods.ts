import type { PartPlaybook, SkillMethodPlaybook } from '../types'

// Step-by-step exam methods grounded in direct, examiner-aligned IELTS execution:
// clear diagnosis, disciplined timing, and repeatable mechanics rather than generic tips.

export const SKILL_METHODS: Record<
  'listening' | 'reading' | 'writing-ac' | 'writing-gt' | 'speaking',
  SkillMethodPlaybook
> = {
  listening: {
    skill: 'listening',
    headline: 'Predict the gap before the audio starts, then track signposts and traps',
    lead: 'You hear the IELTS Listening recording only once, so high scores come from what you do in the 30 to 45 seconds before each part plays. Predict the exact grammar slot, listen through distractors for the final confirmed detail, and drop any missed question inside two seconds.',
    timeBudget: [
      { label: 'Parts 1 & 2 audio + preview', minutes: '14 min', share: 44 },
      { label: 'Parts 3 & 4 audio + preview', minutes: '16 min', share: 50 },
      { label: 'Final check (CD review)', minutes: '2 min', share: 6 },
    ],
    steps: [
      {
        step: '01',
        timing: 'Pre-read pause',
        title: 'Preview and predict the grammar slot',
        detail:
          'Check the word limit first ("ONE WORD AND/OR A NUMBER" is a hard ceiling). Read the words immediately before and after each blank to decide whether you need a singular noun, plural noun, number, date, postcode, or adjective.',
      },
      {
        step: '02',
        timing: 'During audio',
        title: 'Track signposts in real time',
        detail:
          'Follow bold headings, bullet stems, and verbal transitions such as "Moving on to..." or "The other constraint was...". Keep your eyes one line ahead of the current question so you notice immediately if a section shifts.',
      },
      {
        step: '03',
        timing: 'During audio',
        title: 'Filter self-corrections and distractors',
        detail:
          'Never lock in the first figure, date, or option spoken. IELTS speakers routinely state an old schedule, misread a letter, or float an idea that a second speaker politely rejects before the true answer arrives.',
      },
      {
        step: '04',
        timing: 'If missed',
        title: 'Drop missed items immediately',
        detail:
          'If an answer slips past you, do not replay the sentence in your head. Abandon that gap within two seconds and anchor yourself to the next concrete noun or subheading so one missed mark never snowballs into four.',
      },
      {
        step: '05',
        timing: 'Final 2 min (CD)',
        title: 'Check spelling, plurals, and word limits',
        detail:
          'Use the 2-minute computer-delivered review (or 10-minute paper transfer) to inspect every answer for spelling accuracy, required plural -s endings, grammatical fit inside the sentence, and strict word-limit compliance.',
      },
    ],
    avoid: [
      'Checking previous answers during the preview pause instead of reading ahead into the next set of questions.',
      'Listening only for exact words printed on the screen while missing clean paraphrases of the real answer.',
      'Writing extra articles or modifiers (such as "a wooden box" when the prompt limits you to "ONE WORD ONLY").',
      'Freezing over one missed gap in Part 4 while the lecturer moves smoothly through the next two bullets.',
    ],
  },

  reading: {
    skill: 'reading',
    headline: 'Read questions first, locate anchors, and close-read for meaning',
    lead: 'IELTS Reading is a comprehension and paraphrase test, not a speed-skimming race. Blindly skimming a whole passage wastes 4 to 5 minutes before you have a target, and keyword-only hunting caps you at Band 6.5 because examiners plant identical prompt words inside decoy sentences while hiding real answers behind synonyms.',
    timeBudget: [
      { label: 'Passage 1', minutes: '17 min', share: 28 },
      { label: 'Passage 2', minutes: '19 min', share: 32 },
      { label: 'Passage 3', minutes: '20 min', share: 33 },
      { label: 'Final check', minutes: '4 min', share: 7 },
    ],
    steps: [
      {
        step: '01',
        timing: 'First 60 sec',
        title: 'Read the questions first and mark anchors',
        detail:
          'Before touching the text, scan the question block and note concrete anchors: names, dates, numbers, technical terms, and clear nouns. Identify which question groups follow passage order (such as True/False/Not Given and gap-fills) and which do not.',
      },
      {
        step: '02',
        timing: 'Scan fast',
        title: 'Locate the target area via concrete anchors',
        detail:
          'Move your eyes rapidly across the passage purely to find the paragraph containing your anchor or its direct synonym. Do not attempt to summarize the whole text before knowing what is being tested.',
      },
      {
        step: '03',
        timing: 'Slow down here',
        title: 'Close-read the surrounding sentences',
        detail:
          'Once you find the target zone, switch from fast scanning to slow, careful reading. Read the sentence before, the target sentence, and the sentence after so you catch contrast pivots ("however", "yet", "although") and scope qualifiers.',
      },
      {
        step: '04',
        timing: 'Verify logic',
        title: 'Match meaning and paraphrase, not word twins',
        detail:
          'Ask whether the passage communicates the exact same idea using different grammar or vocabulary. Above Band 6.5, matching two surface words without reading the full clause is the fastest way to walk into a distractor.',
      },
      {
        step: '05',
        timing: 'Final proof',
        title: 'Apply the Negation Test or Gist-First check',
        detail:
          'For True/False/Not Given and Yes/No/Not Given, flip the statement into its opposite: if the text confirms the opposite, pick False/No; if neither version is proven, pick Not Given. For Matching Headings, read the paragraph first and write a 4-word gist before checking the heading list.',
      },
    ],
    avoid: [
      'Blindly skimming the entire passage from start to finish before reading a single question, which burns time without building accuracy.',
      'Matching identical keywords between question and text without close-reading qualifiers like "solely", "mainly", "some", or "rarely".',
      'Spending 25 minutes fighting two hard questions in Passage 1 and leaving Passage 3 half-guessed.',
      'Using outside background knowledge to fill gaps when the passage simply does not state the claim (a classic Not Given trap).',
    ],
  },

  'writing-ac': {
    skill: 'writing-ac',
    headline: 'Plan before typing: clear overview in Task 1, two deep ideas in Task 2',
    lead: 'Examiners grade Task 1 (1/3 of your score) on whether you accurately group and compare the main visual trends, and Task 2 (2/3 of your score) on whether you answer every part of the prompt with a consistent position and fully developed paragraphs. Spend 20 minutes on Task 1 (4m plan, 13m write, 3m check) and 40 minutes on Task 2 (8m plan, 27m write, 5m proofread).',
    timeBudget: [
      { label: 'Task 1: Decode & plan', minutes: '4 min', share: 7 },
      { label: 'Task 1: Write (13m) + check (3m)', minutes: '16 min', share: 26 },
      { label: 'Task 2: Analyze & plan 2 ideas', minutes: '8 min', share: 13 },
      { label: 'Task 2: Write (27m) + proofread (5m)', minutes: '32 min', share: 54 },
    ],
    steps: [
      {
        step: '01',
        timing: 'Task 1: 4 min',
        title: 'Decode the visual and group key features',
        detail:
          'Identify the chart type, units, and exact time span (past, present, future, or timeless process). Pick 2 to 3 big-picture trends for the overview, then split the supporting detail into two clean logical groups for Body 1 and Body 2.',
      },
      {
        step: '02',
        timing: 'Task 1: 13 min',
        title: 'Write four crisp paragraphs: Intro, Overview, Body 1, Body 2',
        detail:
          'Paraphrase the prompt in one sentence. Follow immediately with a clear overview summarizing major trends with zero raw figures. Use Body 1 and Body 2 to report selected figures and make direct comparisons instead of listing every data point mechanically.',
      },
      {
        step: '03',
        timing: 'Task 1: 3 min',
        title: 'Audit numbers, units, and verb tenses',
        detail:
          'Verify every percentage, year, and unit against the chart. Check that past dates stay in past tense, future projections use accurate hedging ("is projected to"), and singular/plural subjects match their verbs.',
      },
      {
        step: '04',
        timing: 'Task 2: 8 min',
        title: 'Analyze the prompt and plan two deep ideas',
        detail:
          'Break the prompt into broad topic, specific micro-topic, and exact task instruction. Decide your clear position immediately and outline just two well-developed body ideas (one main point, one explanation chain, one grounded example per paragraph).',
      },
      {
        step: '05',
        timing: 'Task 2: 27 + 5 min',
        title: 'Draft four clear paragraphs, then proofread',
        detail:
          'Write a focused 2-sentence Introduction (paraphrase + thesis), Body 1, Body 2, and a concise Conclusion with no new arguments. Reserve the final 5 minutes strictly for hunting articles, verb agreement, prepositions, and sentence boundaries.',
      },
    ],
    avoid: [
      'Omitting the Task 1 overview paragraph or crowding raw percentages into it, which caps Task Achievement at Band 5 to 6.',
      'Listing four or five thin ideas inside a Task 2 body paragraph instead of extending one central argument with clear cause, effect, and example.',
      'Using memorized "double-edged sword" templates or inventing fake statistics ("According to a 2022 Harvard survey, 87% of people...").',
      'Forcing rare synonyms inaccurately ("plethora", "myriad", "ubiquitous") when plain, precise collocations score higher on Lexical Resource.',
    ],
  },

  'writing-gt': {
    skill: 'writing-gt',
    headline: 'Lock register and all three bullets in Task 1, then run the 8/27/5 essay plan',
    lead: 'General Training Task 1 tests practical tone control and full coverage of all three bullet prompts in 20 minutes (3m decode, 14m write, 3m check). Task 2 carries two-thirds of your Writing score and uses the exact same Band 9 criteria as Academic Task 2 (8m plan, 27m write, 5m proofread).',
    timeBudget: [
      { label: 'Task 1: Decode register & 3 bullets', minutes: '3 min', share: 5 },
      { label: 'Task 1: Write (14m) + check (3m)', minutes: '17 min', share: 28 },
      { label: 'Task 2: Analyze & plan 2 ideas', minutes: '8 min', share: 13 },
      { label: 'Task 2: Write (27m) + proofread (5m)', minutes: '32 min', share: 54 },
    ],
    steps: [
      {
        step: '01',
        timing: 'Task 1: 3 min',
        title: 'Decode recipient, register, and all three bullets',
        detail:
          'Identify whether the recipient requires a formal letter (stranger or institution), semi-formal letter (manager, landlord, colleague), or informal letter (close friend). Read every bullet closely for plurals ("give reasons" means at least two).',
      },
      {
        step: '02',
        timing: 'Task 1: 14 min',
        title: 'Open with clear purpose, then write one paragraph per bullet',
        detail:
          'State why you are writing in the very first sentence after your greeting. Dedicate one focused paragraph to each of the three bullet points so the examiner sees immediate, full development of every requirement.',
      },
      {
        step: '03',
        timing: 'Task 1: 3 min',
        title: 'Check tone consistency, salutation, and sign-off',
        detail:
          'Verify that your greeting and closing match the register ("Dear Sir or Madam / Yours faithfully", "Dear Ms Chen / Yours sincerely", "Dear Sam / Best wishes"), and ensure contractions match your chosen formality level throughout.',
      },
      {
        step: '04',
        timing: 'Task 2: 8 min',
        title: 'Analyze the prompt and plan two extended arguments',
        detail:
          'Spend 8 full minutes unpacking the exact question instruction so you do not drift off-topic. Choose one unmistakable position and map two solid body paragraphs, each anchored by a realistic everyday example.',
      },
      {
        step: '05',
        timing: 'Task 2: 27 + 5 min',
        title: 'Write four cohesive paragraphs, then edit cleanly',
        detail:
          'Follow Intro -> Body 1 -> Body 2 -> Conclusion using clear topic sentences and natural cohesion rather than mechanical linkers. Use the last 5 minutes to catch tense slips, missing articles, and punctuation errors.',
      },
    ],
    avoid: [
      'Mixing informal contractions ("I\'m really sorry") with stiff formal phrases ("I hereby request immediate rectification") inside the same letter.',
      'Addressing only half of a bullet point, such as giving one suggestion when the prompt asks you to "suggest ways" to solve a problem.',
      'Spending 28 minutes polishing the letter and leaving only 32 minutes for Task 2, which counts for twice as many marks.',
      'Treating GT Task 2 like a casual chat message instead of a structured semi-formal or formal essay with developed reasoning.',
    ],
  },

  speaking: {
    skill: 'speaking',
    headline: 'Answer directly, tell a steady 2-minute story, and zoom out in Part 3',
    lead: 'IELTS Speaking rewards natural, clear, responsive English, not rehearsed speeches or stuffed idioms. Keep Part 1 crisp and conversational, map 12 to 15 trigger words around Past/Present/Future anchors for Part 2, and shift from personal anecdotes to societal analysis in Part 3.',
    timeBudget: [
      { label: 'Part 1: Everyday Q&A', minutes: '4-5 min', share: 36 },
      { label: 'Part 2: 1m map + 2m talk', minutes: '3-4 min', share: 28 },
      { label: 'Part 3: Societal discussion', minutes: '4-5 min', share: 36 },
    ],
    steps: [
      {
        step: '01',
        timing: 'Part 1: 4-5 min',
        title: 'Answer first, then add 1 or 2 natural details',
        detail:
          'Give a direct answer in your opening clause, then extend with a brief reason, routine, or contrast ("Most mornings I..., though on weekends I..."). Aim for 2 to 4 natural sentences and finish cleanly without rambling.',
      },
      {
        step: '02',
        timing: 'Part 2 prep: 1 min',
        title: 'Build a 12-to-15 trigger word map',
        detail:
          'Commit to the first real memory, person, or object that fits within five seconds. Never write full sentences; jot 12 to 15 concrete trigger words grouped under Past (context), Present (vivid detail), and Future (reflection or impact).',
      },
      {
        step: '03',
        timing: 'Part 2 speak: 2 min',
        title: 'Deliver a grounded story at a steady pace',
        detail:
          'Speak through your Past, Present, and Future anchors naturally with concrete sensory details rather than rushing through the cue-card bullets in 50 seconds. Keep going calmly until the examiner gently interrupts at two minutes.',
      },
      {
        step: '04',
        timing: 'Part 3: 4-5 min',
        title: 'Move from personal life to wider society',
        detail:
          'Follow a repeatable four-part structure for abstract questions: Direct view -> Mechanism (why it happens) -> Real-world example -> Qualification ("that said, it depends on...").',
      },
      {
        step: '05',
        timing: 'All parts',
        title: 'Protect fluency over fancy vocabulary',
        detail:
          'If a rare word escapes you, paraphrase immediately using plain, accurate language. Smooth rhythm, clear stress on key words, and natural self-correction score far higher than robotic pauses spent hunting for C2 synonyms.',
      },
    ],
    avoid: [
      'Forcing memorized idioms ("once in a blue moon", "over the moon", "every coin has two sides") where a native speaker would sound unnatural using them.',
      'Inventing a dramatic fictional story in Part 2 and running out of concrete detail after 55 seconds.',
      'Stopping in silence when a Part 3 question feels difficult instead of thinking aloud naturally ("That is a tricky balance, mainly because...").',
      'Answering Part 3 societal questions exclusively about yourself ("For me, I usually...") instead of discussing wider communities or trends.',
    ],
  },
}

export const PART_PLAYBOOKS: PartPlaybook[] = [
  // LISTENING PARTS 1-4
  {
    skill: 'listening',
    part: 1,
    timing: '5-6 min (10 questions)',
    goal: 'Bank 9 to 10 accurate marks on an everyday transactional dialogue by catching spelling, numbers, and self-corrections.',
    steps: [
      {
        step: '01',
        title: 'Predict exact field types in the form',
        detail:
          'Scan the form labels before the dialogue starts and mark whether each blank expects a surname, postcode, date, fee, or concrete noun under the stated word limit.',
      },
      {
        step: '02',
        title: 'Wait out the first date, time, or price',
        detail:
          'Part 1 speakers frequently mention a regular rate or provisional slot before revising it ("Actually, Thursday is fully booked, so let us move you to Saturday"). Write lightly and confirm the final version.',
      },
      {
        step: '03',
        title: 'Separate sound-alike letters and teen/ty numbers',
        detail:
          'Stay sharp on British, Australian, and North American pronunciation of 14 vs 40, 15 vs 50, double letters ("double R"), and letter pairs like M/N, A/E/I, and G/J.',
      },
      {
        step: '04',
        title: 'Verify units and exact spelling at the end',
        detail:
          'Check whether a currency symbol or unit is already printed beside the blank so you do not duplicate it, and double-check every dictated name or postcode.',
      },
    ],
  },
  {
    skill: 'listening',
    part: 2,
    timing: '6-7 min (10 questions)',
    goal: 'Navigate an everyday monologue (maps, plans, facility briefings) by anchoring spatial direction and rejecting outdated details.',
    steps: [
      {
        step: '01',
        title: 'Orient yourself on the map before playback',
        detail:
          'Locate the "You are here" entry arrow, the compass rose (N/S/E/W), and every pre-labelled landmark so you know immediately what sits left, right, opposite, and behind.',
      },
      {
        step: '02',
        title: 'Trace the speaker path continuously',
        detail:
          'Move your pen or cursor step by step with directional cues ("straight past the pond", "take the right-hand fork", "in the far corner"). Never jump ahead of the route.',
      },
      {
        step: '03',
        title: 'Filter old-vs-new location traps',
        detail:
          'Watch tense shifts carefully: phrases like "used to house", "formerly stood", or "older brochures still show" flag a distractor location rather than the current answer.',
      },
      {
        step: '04',
        title: 'Match paraphrased MCQ ideas, not single words',
        detail:
          'Read MCQ stems first and condense the three options to their key differences; the speaker will usually mention words from all three choices while endorsing only one.',
      },
    ],
  },
  {
    skill: 'listening',
    part: 3,
    timing: '7-8 min (10 questions)',
    goal: 'Track agreement, polite vetoes, and shared decisions across a 2-to-3 speaker academic conversation.',
    steps: [
      {
        step: '01',
        title: 'Identify speaker roles in the opening line',
        detail:
          'Notice immediately who is the tutor and who is the student (or which student holds which role), because questions often ask for one specific person\'s opinion or the final joint decision.',
      },
      {
        step: '02',
        title: 'Read stems first, then scan short options',
        detail:
          'In long Part 3 MCQs, prioritize understanding the exact question stem during the preview pause so you know whether you are listening for a cause, objection, or next step.',
      },
      {
        step: '03',
        title: 'Listen past polite agreement for the "but" pivot',
        detail:
          'Academic speakers rarely say "No, that is wrong." Instead they say "On paper that sounds tidy, though in practice..." or "Fair point, yet..." Treat the first proposal as provisional until both speakers settle.',
      },
      {
        step: '04',
        title: 'Cross out rejected matching items immediately',
        detail:
          'On matching tasks, note why an option was ruled out or already completed so you do not second-guess yourself when the dialogue moves rapidly to the next item.',
      },
    ],
  },
  {
    skill: 'listening',
    part: 4,
    timing: '8-9 min (10 questions)',
    goal: 'Follow a continuous academic lecture without mid-section pauses by using headings and grammar prediction.',
    steps: [
      {
        step: '01',
        title: 'Map all 10 gaps during the single pre-read pause',
        detail:
          'Part 4 plays from Q31 to Q40 without stopping. Use the entire 45-second preview to underline the section headings and label each gap with its required part of speech.',
      },
      {
        step: '02',
        title: 'Ride the lecturer\'s structural signposts',
        detail:
          'Listen for transitions like "Turning now to...", "A second limitation involves...", and "Finally, consider the cost..." to stay locked to the exact bullet on the page.',
      },
      {
        step: '03',
        title: 'Listen for paraphrased lead-ins before the target word',
        detail:
          'The word right before the blank in the notes is usually paraphrased in the audio, while the exact answer word itself is spoken clearly without needing transformation.',
      },
      {
        step: '04',
        title: 'Audit singular/plural -s and exact spelling',
        detail:
          'Check surrounding grammar clues ("fresh horses and ____" demands a plural noun; "a stamped ____" demands a singular noun) and confirm clean spelling during final review.',
      },
    ],
  },

  // READING ACADEMIC PASSAGES 1-3
  {
    skill: 'reading',
    part: 1,
    timing: '17 min (13 questions)',
    goal: 'Secure high accuracy quickly on a factual passage using anchor scanning and the 3-second Negation Test.',
    steps: [
      {
        step: '01',
        title: 'Lock in concrete anchors from Q1-13 first',
        detail:
          'Underline species names, dates, locations, and technical nouns across both question sets before reading the passage so you know which paragraphs carry answers.',
      },
      {
        step: '02',
        title: 'Work in order through completion and T/F/NG sets',
        detail:
          'Passage 1 tasks almost always follow text sequence. If you locate Q2 in Paragraph A and Q4 in Paragraph C, Q3 must sit between them.',
      },
      {
        step: '03',
        title: 'Run the 3-second Negation Test on every T/F/NG item',
        detail:
          'Flip the question into its logical opposite. If the passage proves the opposite, select FALSE; if the passage proves neither the claim nor its opposite, select NOT GIVEN.',
      },
      {
        step: '04',
        title: 'Respect the 17-minute hard stop',
        detail:
          'Passage 1 feels approachable, which tempts candidates into double-checking for 22 minutes. Mark any single stubborn item, move on at 17:00, and protect Passage 3.',
      },
    ],
  },
  {
    skill: 'reading',
    part: 2,
    timing: '19 min (13 questions)',
    goal: 'Solve Matching Headings or Paragraph Information via Gist-First reading, then reuse your paragraph map for detail questions.',
    steps: [
      {
        step: '01',
        title: 'Do Matching Headings with the Gist-First method',
        detail:
          'Read Paragraph A completely before looking at the Roman-numeral headings. Write a 4-word main-idea note in the margin, then select the heading that captures the whole paragraph rather than one small example.',
      },
      {
        step: '02',
        title: 'Beware single-detail decoy headings',
        detail:
          'Examiners write decoy headings that echo one vivid noun from the middle of a paragraph. Check whether the opening claim and closing takeaway actually match that heading.',
      },
      {
        step: '03',
        title: 'Reuse your paragraph map on summary and matching tasks',
        detail:
          'Once you know the main job of Paragraphs A to F, jump straight to the right zone for summary completion or matching researchers without re-scanning from line one.',
      },
      {
        step: '04',
        title: 'Predict word class before filling summary gaps',
        detail:
          'Check whether the summary sentence requires an adjective, singular noun, or plural noun, and copy the exact word from the text without altering its form.',
      },
    ],
  },
  {
    skill: 'reading',
    part: 3,
    timing: '20 min + 4 min final check (14 questions)',
    goal: 'Handle dense arguments, Yes/No/Not Given nuance, and MCQ distractors by separating the writer\'s stance from cited voices.',
    steps: [
      {
        step: '01',
        title: 'Tag every claim as Writer vs Cited Study',
        detail:
          'In Yes/No/Not Given, only the author\'s own position counts. Phrases like "Proponents argue" or "An earlier study claimed" introduce outside views that the writer often challenges in the next sentence.',
      },
      {
        step: '02',
        title: 'Inspect attitude and hedging language closely',
        detail:
          'Pay attention to evaluative verbs and adverbs ("oversimplifies", "penalises", "decisive lever", "merely"). Those words signal whether the author endorses or rejects an argument.',
      },
      {
        step: '03',
        title: 'Eliminate MCQ options by checking scope words',
        detail:
          'Cross out choices that smuggle in extremes ("always", "solely", "completely failed") or invert cause and effect, even when they repeat impressive terminology from the text.',
      },
      {
        step: '04',
        title: 'Spend the final 4 minutes auditing gaps and spelling',
        detail:
          'Check that zero questions are left blank (there is no negative marking), confirm word-limit rules on every fill-in-the-blank item, and verify exact spelling.',
      },
    ],
  },

  // READING GT SECTIONS 1-3
  {
    skill: 'reading-gt',
    part: 1,
    timing: '15 min (14 questions)',
    goal: 'Score 13 to 14 out of 14 on everyday notices, schedules, and passes by scanning rules and exceptions directly.',
    steps: [
      {
        step: '01',
        title: 'Jump straight from questions to rule clauses',
        detail:
          'Section 1 notices are built for targeted lookup. Use headings, fees, days, and eligibility terms as anchors instead of reading every notice word-for-word from top to bottom.',
      },
      {
        step: '02',
        title: 'Highlight exception words on sight',
        detail:
          'Most GT Section 1 traps hinge on one qualifier: "excluding", "unless", "at least 48 hours ahead", "not valid", or "non-transferable". Read the full clause around every exception.',
      },
      {
        step: '03',
        title: 'Check simple condition math carefully',
        detail:
          'Notices frequently express fees as "half price" or "15 percent off" and deadlines as "48 hours ahead" while the statement tests "three days in advance" or the exact discounted price.',
      },
      {
        step: '04',
        title: 'Keep everyday assumptions out of Not Given items',
        detail:
          'If a notice does not specify an age limit, parking cost, or refund window, choose NOT GIVEN rather than guessing what a real venue would usually require.',
      },
    ],
  },
  {
    skill: 'reading-gt',
    part: 2,
    timing: '18 min (13 questions)',
    goal: 'Extract exact workplace procedures and HR policy wording without violating word limits or grammar fit.',
    steps: [
      {
        step: '01',
        title: 'Use bold workplace subheadings as your index',
        detail:
          'GT Section 2 texts (SOPs, staff handbooks, safety memos) are clearly segmented. Match each question to the exact subheading before reading any line closely.',
      },
      {
        step: '02',
        title: 'Check the exact word limit before every gap',
        detail:
          'If the rubric says "NO MORE THAN TWO WORDS", a three-word answer is automatically marked wrong even if the core noun is right. Count hyphenated terms as one word.',
      },
      {
        step: '03',
        title: 'Test grammatical fit inside the prompt sentence',
        detail:
          'Read the completed note aloud in your head. If the prompt already prints "the", do not copy "the" again; verify singular vs plural endings match the surrounding verb or article.',
      },
      {
        step: '04',
        title: 'Watch thresholds and escalation steps',
        detail:
          'Workplace procedures often split actions by threshold ("above £5" vs "under £5", "before clocking out" vs "end of week"). Confirm which side of the rule the question describes.',
      },
    ],
  },
  {
    skill: 'reading-gt',
    part: 3,
    timing: '23 min + 4 min final check (13 questions)',
    goal: 'Handle a long general-interest article with Academic-level precision on Matching Headings and inference MCQs.',
    steps: [
      {
        step: '01',
        title: 'Map each paragraph\'s narrative role as you read',
        detail:
          'Long GT Section 3 features progress through clear stages (past decline, unexpected revival, technical hurdles, future outlook). Jotting a 4-word gist per paragraph solves Matching Headings cleanly.',
      },
      {
        step: '02',
        title: 'Match headings to whole-paragraph purpose',
        detail:
          'Reject attractive headings that describe only a single quoted brand or anecdote inside a paragraph; verify that the heading reflects the paragraph\'s core point.',
      },
      {
        step: '03',
        title: 'Verify cause, effect, and attitude in MCQs',
        detail:
          'Section 3 MCQs often test why a problem occurs or what a group worries about most. Locate the exact sentence expressing priority ("their real urgency is...") before comparing options.',
      },
      {
        step: '04',
        title: 'Audit unanswered items and spelling in the final 4 minutes',
        detail:
          'Confirm every item from Q1 to Q40 has an entry, check that copied words match passage spelling, and verify you did not misalign any lettered answers.',
      },
    ],
  },

  // WRITING ACADEMIC TASK 1 & 2
  {
    skill: 'writing-ac',
    part: 1,
    timing: '20 min (150+ words, 1/3 of score)',
    goal: 'Deliver a clear, accurate 4-paragraph visual report with a data-free overview and logically grouped comparisons.',
    steps: [
      {
        step: '01',
        timing: '4 min',
        title: 'Decode chart type, units, and two big-picture trends',
        detail:
          'Check axes, legends, percentages vs raw totals, and time periods. Identify 2 to 3 standout trends for your overview and decide how to split the remaining details evenly across Body 1 and Body 2.',
      },
      {
        step: '02',
        timing: '4 min',
        title: 'Write a 1-sentence Intro and a data-free Overview',
        detail:
          'Paraphrase the question cleanly without copying long strings verbatim. Then write 2 to 3 overview sentences starting with "Overall," that summarize major rises, leaders, or structural shifts without quoting specific numbers.',
      },
      {
        step: '03',
        timing: '9 min',
        title: 'Write Body 1 and Body 2 using comparisons, not lists',
        detail:
          'Group related lines, categories, or stages together. Report exact key figures (start, peak, crossover, end) and actively compare them using clear structures ("nearly double", "outpaced", "remained roughly flat").',
      },
      {
        step: '04',
        timing: '3 min',
        title: 'Audit accuracy, tense, and units',
        detail:
          'Check every quoted number against the visual, confirm past vs present vs future verb forms, and ensure you never speculate about outside causes not shown in the chart.',
      },
    ],
  },
  {
    skill: 'writing-ac',
    part: 2,
    timing: '40 min (250+ words, 2/3 of score)',
    goal: 'Answer the exact micro-topic with one clear position and two fully extended, coherent body paragraphs.',
    steps: [
      {
        step: '01',
        timing: '8 min',
        title: 'Dissect the prompt and outline two deep ideas',
        detail:
          'Separate the broad theme from the narrow micro-topic and exact question type (opinion, discussion, advantages/disadvantages, problem/solution, or two-part). Decide your stance and map one developed idea plus one concrete example per body paragraph.',
      },
      {
        step: '02',
        timing: '5 min',
        title: 'Write a direct 2-sentence Introduction',
        detail:
          'Sentence 1 paraphrases the issue cleanly without clichés like "Since the dawn of time." Sentence 2 states your exact position or answers the prompt directly so the examiner knows where the essay is heading.',
      },
      {
        step: '03',
        timing: '22 min',
        title: 'Build Body 1, Body 2, and a concise Conclusion',
        detail:
          'Open each body paragraph with a clear topic sentence, explain the underlying mechanism ("because", "which leads to"), and ground it in a plausible real-world example. Close with a 2-sentence conclusion that restates your position without adding new points.',
      },
      {
        step: '04',
        timing: '5 min',
        title: 'Proofread for high-frequency grammar slips',
        detail:
          'Scan specifically for your personal top error zones: missing articles (a/an/the), subject-verb agreement, comma splices, wrong prepositions, and awkward word forms.',
      },
    ],
  },

  // WRITING GT TASK 1 & 2
  {
    skill: 'writing-gt',
    part: 1,
    timing: '20 min (150+ words, 1/3 of score)',
    goal: 'Write a natural, register-consistent letter that states its purpose immediately and fully develops all three bullets.',
    steps: [
      {
        step: '01',
        timing: '3 min',
        title: 'Lock in register, opening, sign-off, and bullet details',
        detail:
          'Decide immediately if the letter is formal, semi-formal, or informal. Underline every verb and plural noun inside the three bullets so you plan concrete, realistic details for all three.',
      },
      {
        step: '02',
        timing: '4 min',
        title: 'Write the greeting and direct purpose line',
        detail:
          'Open with a matching salutation ("Dear Sir or Madam,", "Dear Mr Alvarez,", or "Dear Maya,") and state the exact reason for writing in sentence one ("I am writing to report...", "Thanks so much for inviting me...").',
      },
      {
        step: '03',
        timing: '10 min',
        title: 'Develop one clean paragraph for each bullet',
        detail:
          'Give each bullet its own paragraph with specific, believable context (dates, times, practical next steps). Add a brief closing action line before your matching sign-off.',
      },
      {
        step: '04',
        timing: '3 min',
        title: 'Check tone consistency and bullet coverage',
        detail:
          'Confirm no formal letter slips into casual slang or contractions, no informal letter sounds stiff like a legal notice, and every bullet has been fully answered.',
      },
    ],
  },
  {
    skill: 'writing-gt',
    part: 2,
    timing: '40 min (250+ words, 2/3 of score)',
    goal: 'Produce a clear, balanced 4-paragraph essay answering everyday social prompts to the exact same Band 9 standard as Academic.',
    steps: [
      {
        step: '01',
        timing: '8 min',
        title: 'Identify the micro-topic and plan two strong points',
        detail:
          'Read the instruction carefully so you answer all parts (especially two-part prompts). Pick one clear stance and plan two focused body paragraphs instead of brainstorming six scattered points.',
      },
      {
        step: '02',
        timing: '5 min',
        title: 'Write a crisp Introduction with a clear thesis',
        detail:
          'Paraphrase the prompt in natural, plain English and clearly state your viewpoint or main answers in sentence two.',
      },
      {
        step: '03',
        timing: '22 min',
        title: 'Extend Body 1 and Body 2 with realistic examples',
        detail:
          'Use the Point -> Explanation -> Specific Example chain in both body paragraphs. Everyday civic, family, or workplace examples work far better than exaggerated claims. Finish with a brief restatement conclusion.',
      },
      {
        step: '04',
        timing: '5 min',
        title: 'Edit grammar, cohesion, and word choice',
        detail:
          'Trim repetitive linkers, verify verb tenses and plurals, and make sure every sentence reads smoothly and directly.',
      },
    ],
  },

  // SPEAKING PARTS 1-3
  {
    skill: 'speaking',
    part: 1,
    timing: '4-5 min (familiar everyday topics)',
    goal: 'Warm up cleanly with direct, natural 2-to-4 sentence answers that sound like genuine conversation.',
    steps: [
      {
        step: '01',
        title: 'Answer the exact question in sentence one',
        detail:
          'Do not stall with empty fillers. Respond directly ("Yes, quite often...", "Not really anymore, though I used to...") so the examiner hears immediate comprehension.',
      },
      {
        step: '02',
        title: 'Extend with one specific reason or routine',
        detail:
          'Add 1 or 2 natural details explaining why, when, or how ("Mainly because my commute takes forty minutes, so podcasts keep me awake").',
      },
      {
        step: '03',
        title: 'Use a light contrast when helpful',
        detail:
          'Comparing weekdays vs weekends or past vs present naturally introduces accurate tense variety without sounding scripted.',
      },
      {
        step: '04',
        title: 'Stop cleanly and hand the floor back',
        detail:
          'Part 1 covers 10 to 12 short questions. Once you have given a direct answer and a crisp detail, stop rather than circling back and repeating yourself.',
      },
    ],
  },
  {
    skill: 'speaking',
    part: 2,
    timing: '1 min prep + 2 min long turn',
    goal: 'Speak steadily for a full two minutes using a 12-to-15 trigger word map anchored across Past, Present, and Future.',
    steps: [
      {
        step: '01',
        timing: 'First 5 sec',
        title: 'Pick your first genuine memory or choice',
        detail:
          'Do not waste 25 seconds searching for the most impressive story. A real everyday moment gives you effortless sensory detail and keeps your fluency steady.',
      },
      {
        step: '02',
        timing: 'Next 55 sec',
        title: 'Jot 12 to 15 trigger words across Past, Present, Future',
        detail:
          'Divide your notepad into three quick blocks: Past (how it started), Present (what happened and key details), and Future (what you took away or would do again). Write single words or short phrases only.',
      },
      {
        step: '03',
        timing: '2 min talk',
        title: 'Tell a clear story instead of ticking bullets fast',
        detail:
          'The cue-card bullets are guides, not a strict checklist. Move calmly through setup, concrete details, and personal impact at a conversational speed.',
      },
      {
        step: '04',
        timing: 'At 2:00',
        title: 'Welcome the examiner\'s stop signal',
        detail:
          'When the examiner says "Thank you" and asks a 1-sentence rounding-off question, that means you hit the full two minutes cleanly. Reply in one or two brief sentences.',
      },
    ],
  },
  {
    skill: 'speaking',
    part: 3,
    timing: '4-5 min (abstract two-way discussion)',
    goal: 'Develop analytical, well-reasoned societal answers using the View -> Mechanism -> Example -> Qualification framework.',
    steps: [
      {
        step: '01',
        title: 'Zoom out from personal habit to wider society',
        detail:
          'Replace "I think for me..." with broader framing ("Across most major cities...", "For younger families...", "In many workplaces...").',
      },
      {
        step: '02',
        title: 'State your direct view and explain the mechanism',
        detail:
          'Give a clear position first, then unpack why it happens ("Primarily because housing costs force longer commutes, which squeezes evening family time").',
      },
      {
        step: '03',
        title: 'Ground your point in a concrete example',
        detail:
          'Anchor abstract claims with one brief real-world illustration (public libraries, local rail passes, remote-work rules) so your reasoning feels sharp rather than vague.',
      },
      {
        step: '04',
        title: 'Add a brief qualification for Band 8+ depth',
        detail:
          'Close with a realistic nuance ("That said, rural towns face a different bottleneck because...") and stay ready for the examiner\'s follow-up challenge.',
      },
    ],
  },
]
