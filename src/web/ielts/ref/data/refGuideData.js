// Skill entrance orientations, part introductions, and part catalogs for Artico IELTS.
export const REF_OVERVIEW_TOPICS = [
  "What is IELTS?",
  "Choosing your test",
  "Test day, step by step",
  "Understanding band scores"
]

export const REF_ORIENTATION = {
  "listening": [
    "About 30 minutes",
    "4 parts · 40 questions",
    "11 question formats",
    "IELTS Listening uses around 11 question formats introduced progressively across four parts. You hear each recording once, and the questions follow the order of what speakers say.",
    "Each part has ten questions. Read ahead in the pauses, check every word limit and keep moving if you miss an answer. Each correct response earns one mark, and spelling counts."
  ],
  "reading": [
    "60 minutes",
    "3 passages · 40 questions",
    "10 question formats",
    "You’ll read three progressively denser texts written for a general audience. Each passage introduces core formats, from factual checks to paragraph structure and writer stance.",
    "Use the hour for reading, answering and checking. There is no extra transfer time. Each correct response earns one mark, and question types can appear in any passage."
  ],
  "general": [
    "60 minutes",
    "3 sections · 40 questions",
    "10 question formats",
    "You’ll move from everyday notices to workplace documents, then read a longer general-interest article. Each section builds the reading skills you need in order.",
    "Include checking in the hour. Each correct response earns one mark. Always check the word limit before copying exact words from a text."
  ],
  "writing": [
    "60 minutes",
    "2 tasks · 150 + 250 words",
    "Task 2 = 2x weight",
    "First, summarise visual information objectively in a report. Then develop a clear argument in an essay. Spend about 20 minutes on Task 1 and 40 minutes on Task 2.",
    "Task 2 carries twice as much weight. Examiners score task achievement or response, coherence and cohesion, vocabulary and grammatical control. Word counts are minimums."
  ],
  "letter": [
    "60 minutes",
    "2 tasks · 150 + 250 words",
    "Task 2 = 2x weight",
    "First, write a letter matched to your reader’s tone and covering all three points. Then write an essay on an everyday social issue. Plan 20 minutes for Task 1 and 40 for Task 2.",
    "Task 2 carries twice as much weight. Examiners look for a clear purpose, appropriate register, developed ideas, accurate vocabulary and clean grammar. Word counts are minimums."
  ],
  "speaking": [
    "11-14 minutes",
    "3 parts",
    "1 examiner",
    "The interview moves naturally from everyday personal questions (Part 1), to a two-minute story from notes (Part 2), to a wider social discussion (Part 3).",
    "Examiners score fluency and coherence, vocabulary, grammatical range and accuracy, and pronunciation equally across the whole interview. There is no separate mark per question."
  ]
}

// Tuple format for each entry in REF_PART_INTROS:
// [label, heading, prompt, quote, answer, explanation, audioRange, { rule, trap, group? }]
export const REF_PART_INTROS = {
  "listening": [
    [
      "Two people arrange something in everyday life, such as a booking or enquiry. Start here with core completion and factual detail formats where speakers often revise a detail mid-sentence.",
      [
        [
          "Form completion",
          "Predict what goes in the gap",
          "Class day   _____   (ONE WORD ONLY)",
          "“Tuesday would be great. Oh, actually, I’ve got a late shift that day. Could we make it Thursday instead?”",
          "Thursday",
          "“Actually” cancels the first choice, and “instead” confirms Thursday as the final booking.",
          ["booking", 3, 5],
          {
            rule: "Read the form label and word limit before listening so you know the exact type of detail to catch.",
            trap: "Writing the first plausible answer you hear. Wait through pivots like “actually”, “sorry” or “instead”."
          }
        ],
        [
          "Table completion",
          "Match both row and column",
          "Standard bike · Deposit   £_____   (A NUMBER ONLY)",
          "“We normally ask for fifty pounds, but for a standard bike it’s just thirty.”",
          "30",
          "£50 is the normal deposit, while “for a standard bike” narrows the row to 30. The £ sign is already printed.",
          ["bikes", 4, 6],
          {
            rule: "Scan the column headers first. Answers move left to right across each row before stepping down.",
            trap: "Catching the right column (deposit) for the wrong row (electric or standard). Anchor on the row name first."
          }
        ],
        [
          "Short-answer questions",
          "Catch the exact noun asked for",
          "Where should the callers collect their bikes?   _____   (NO MORE THAN TWO WORDS)",
          "“Our office is at the station, but the bikes are kept in the garage opposite. Pick them up there.”",
          "the garage",
          "“Pick them up” paraphrases “collect”. The station is the office location, not where the bikes are kept.",
          ["bikes", 7, 8],
          {
            rule: "Underline the question word (Where, What, Who) and listen for everyday synonyms of the verb.",
            trap: "Writing a nearby place or item mentioned first. Check which noun directly answers the question."
          }
        ],
        [
          "Multiple choice",
          "Listen for paraphrased meaning",
          "Why did the caller change his class day?",
          "“Oh, actually, I’ve got a late shift that day.”",
          "He has to work late.",
          "The prompt rarely repeats the recording word for word. “A late shift” translates directly to working late.",
          ["booking", 4, 4],
          {
            rule: "Focus on the core meaning of each choice rather than waiting for identical phrasing from the audio.",
            trap: "Choosing an option only because you heard one matching word inside a sentence that meant something else."
          }
        ],
        [
          "Spelling and numbers",
          "Track every letter as it is spoken",
          "Surname   _____",
          "“It’s Hayes. H A Y E S.”",
          "Hayes",
          "Count all five letters as they come. The E between Y and S is easy to drop when spelling from memory.",
          ["booking", 7, 12],
          {
            group: "skill",
            rule: "Spelled names, postcodes and numbers carry zero tolerance for a single missing or swapped letter.",
            trap: "Guessing familiar spellings (“Hays”) or mixing stressed “-teen” endings (15) with crisp “-ty” endings (50)."
          }
        ]
      ]
    ],
    [
      "One speaker introduces a public place, tour or event. Part 2 introduces visual map labelling, matching features and multi-answer multiple choice.",
      [
        [
          "Plan and map labelling",
          "Start at the anchor landmark",
          "Which building is the studio?",
          "“We’re just inside the south gate. Walk straight ahead to the fountain. Turn right and go past the café. The first building after the café is the studio.”",
          "First building past the café",
          "Trace each landmark in order: south gate, fountain, right past the café, then stop at the first building.",
          ["map", 0, 3],
          {
            rule: "Find the starting point, compass and printed landmarks before the recording starts, then trace the route live.",
            trap: "Stopping at the landmark mentioned as a reference point (“past the café”) or a warning (“reach the lake, gone too far”)."
          }
        ],
        [
          "Matching",
          "Pair numbered items with a lettered list",
          "Tall bird sculpture → Choose a feature (A-D)",
          "“Take the tall bird beside the entrance. From a distance you might think it’s wood. Look closely, though, and you’ll see that it’s made entirely of metal from an old railway bridge.”",
          "Made from recycled materials",
          "“Wood” is a decoy. “Look closely, though” pivots to reused bridge metal, paraphrasing recycled materials.",
          ["set2", 4, 5],
          {
            rule: "Numbered items follow the recording in order, while the lettered feature box is mixed and paraphrased.",
            trap: "Locking in an option after phrases like “you might think” or “it looks like”, which signal an upcoming reversal."
          }
        ],
        [
          "Multiple choice (Choose two)",
          "Verify every detail in both choices",
          "Which TWO statements match today’s garden visit?",
          "“It’s usually at two, but we’ve got a school party then, so today it’s been moved to three… You’ll find our resident sculptor working outside until lunchtime. She’s happy to answer questions but please ask before taking any photographs.”",
          "The talk starts at 3 pm · A sculptor is working outside",
          "Today’s moved time (3 pm) replaces the usual time (2 pm), and asking before photos rules out unrestricted photography.",
          ["set2", 7, 8],
          {
            rule: "Read all five options before listening and cross out choices actively as the speaker rules them out.",
            trap: "Picking a usual schedule time instead of today’s exception, or missing one flipped condition inside an otherwise true option."
          }
        ],
        [
          "Wrong-direction distractors",
          "Wait for the speaker to commit",
          "Which direction does the tour take from the fountain?",
          "“The path on your right leads to the lake, but we’re going the other way. Take the path to your left. The first building you pass is the gallery.”",
          "Left, towards the gallery",
          "The speaker names the right-hand path only to rule it out before turning left.",
          ["trail", 0, 2],
          {
            group: "skill",
            rule: "In tours and briefings, speakers frequently describe an alternative route or rule before giving the real one.",
            trap: "Moving your cursor the instant you hear “right” or “lake” without waiting for “but we’re going the other way”."
          }
        ]
      ]
    ],
    [
      "Two or more speakers discuss an academic project or assignment. Track how ideas are proposed, challenged and finally agreed across turns.",
      [
        [
          "Multiple choice (Single answer)",
          "Follow the reply, not just the worry",
          "What does the tutor want the students to focus on when measuring noise?",
          "“I was a bit worried about the cost of hiring equipment.” “It’s not the cost. Apparently the college has meters we can borrow. She wants us to measure at exactly the same distance from the main path in each park.”",
          "Measuring at a consistent distance from the path",
          "Daniel raises cost as a personal concern; Priya rules it out directly and states the tutor’s actual requirement.",
          ["set3", 6, 7],
          {
            rule: "Expect all three options (A, B, C) to be touched on. Only one reflects the final agreed reason or stance.",
            trap: "Picking the first concern mentioned without waiting to hear how the second speaker responds to it."
          }
        ],
        [
          "Matching speakers",
          "Track who agrees to do each job",
          "Who will print paper copies of the survey?",
          "“I’d put a link in the student newsletter.” “Too late for this week’s edition. Let’s ask people after the lecture instead.” “Good idea. I’ll print a few copies.”",
          "Ben",
          "Maya proposes asking after the lecture, and Ben accepts the action directly with “I’ll print a few copies.”",
          ["survey", 3, 5],
          {
            rule: "Tune in to each speaker’s voice at the start and listen for commitment verbs (“I’ll handle…”, “Let’s both…”).",
            trap: "Assigning a task to the speaker who suggested the idea rather than the speaker who volunteers to carry it out."
          }
        ],
        [
          "Flow-chart completion",
          "Wait for the final agreed order",
          "Step 1: Open the presentation with a _____   (ONE WORD ONLY)",
          "“I thought we could start our presentation with the survey results.” “We could, but wouldn’t a photo make people curious?” “You’re right. Let’s open with a picture, then explain how we collected the data.” “Fine. We can save the results for the last slide.”",
          "picture",
          "Survey results are proposed first, then moved to the final slide once both students agree to open with a picture.",
          ["design", 0, 3],
          {
            rule: "Read the arrows and stage verbs before listening, and listen for sequence words like “open with”, “then” and “last”.",
            trap: "Filling the first box with a draft idea that the speakers immediately reorder in the next turn."
          }
        ]
      ]
    ],
    [
      "One lecturer explains an academic subject straight through with no mid-part pause. Use the printed headings and bullets as your map from start to finish.",
      [
        [
          "Note completion",
          "Predict the grammar of each gap",
          "Method 1: Leaves block sunlight by casting _____   (ONE WORD ONLY)",
          "“Let’s look at two ways in which trees cool our cities. The first is straightforward. Leaves cast shade, so less sunlight reaches the pavement.”",
          "shade",
          "“The first” marks bullet one, and the verb “casting” points straight to the uncountable noun “shade”.",
          ["trees", 0, 1],
          {
            rule: "Use the pre-listening time to read all ten bullets and predict singular nouns, plural nouns or adjectives.",
            trap: "Dropping a required plural “-s” or freezing on one missed gap instead of jumping ahead to the next bold heading."
          }
        ],
        [
          "Sentence and summary completion",
          "Bridge the paraphrase before the blank",
          "By holding rainwater in soil, green roofs lower the chance of _____   (ONE WORD ONLY)",
          "“During heavy rain, the soil holds water that would otherwise flow straight into the drains. In other words, green roofs can reduce the risk of flooding.”",
          "flooding",
          "“Lower the chance of” paraphrases “reduce the risk of”, leading directly to the verbatim word “flooding”.",
          ["roofs", 1, 2],
          {
            rule: "Expect heavy paraphrasing before the blank, while the missing word itself is spoken verbatim in the lecture.",
            trap: "Waiting to hear the exact printed phrase (“lower the chance”) and missing the answer when it is paraphrased."
          }
        ],
        [
          "Following lecture signposts",
          "Track transitions to stay aligned",
          "Process where evaporating water absorbs heat: _____",
          "“The second is less obvious. Water moves from the roots to the leaves. As that water evaporates, it absorbs heat from the surrounding air. This process is known as transpiration.”",
          "transpiration",
          "Signposts like “The second” and “known as” show you when a new point opens and when a key term arrives.",
          ["trees", 2, 4],
          {
            group: "skill",
            rule: "Listen for structural markers (“The first…”, “Turning now to…”, “This process is known as…”) to lock onto the notes.",
            trap: "Trying to catch every technical word in the lecture instead of tracking the headings that announce each question."
          }
        ]
      ]
    ]
  ],
  "reading": [
    [
      "Passage 1 is usually the most direct factual text. Build speed here on in-order factual checks and exact-word completion tasks.",
      [
        [
          "True, False, Not Given",
          "Test the entire claim",
          "Statement: All insect visits took place soon after sunset.",
          "“Most of the visits took place in the first two hours after sunset, although a few insects remained active until dawn.”",
          "False",
          "“Most” plus activity until dawn directly contradicts “all”. If a detail is simply absent from the text, choose Not Given.",
          null,
          {
            rule: "TRUE matches the meaning, FALSE directly contradicts the text, and NOT GIVEN lacks evidence either way.",
            trap: "Missing extreme qualifiers (“all”, “only”, “never”) or picking FALSE using real-world knowledge instead of the text."
          }
        ],
        [
          "Note and table completion",
          "Copy exact words within the limit",
          "Burlap bags anchor seeds against strong winter _____   (ONE WORD ONLY)",
          "“Volunteers pack seed pods into biodegradable burlap pouches so that strong winter currents do not sweep them away.”",
          "currents",
          "“Anchor seeds against” maps to “do not sweep them away”, leaving the exact plural noun “currents” for the gap.",
          null,
          {
            rule: "Copy words verbatim from the passage without changing spelling or plural endings, and obey every word limit.",
            trap: "Repeating a word already printed before the gap (“winter currents”) and breaking a ONE WORD ONLY limit."
          }
        ],
        [
          "Short-answer questions",
          "Match the exact noun asked for",
          "What fabric is used to make the seed pouches?   (NO MORE THAN TWO WORDS)",
          "“Volunteers pack seed pods into biodegradable burlap pouches made by local community groups.”",
          "burlap",
          "“Biodegradable” describes a property; “burlap” directly answers “What fabric”.",
          null,
          {
            rule: "Scan for concrete nouns or dates from the question first, then verify your answer matches the WH-question word.",
            trap: "Copying an adjacent adjective instead of the core noun that satisfies “What material” or “Which group”."
          }
        ]
      ]
    ],
    [
      "Passage 2 moves from isolated facts to how paragraphs work together. Distinguish whole-paragraph ideas from single embedded details.",
      [
        [
          "Matching headings",
          "Summarise the whole paragraph first",
          "Choose a heading for the paragraph below.",
          "“First, the team lowered a sensor into the ice. They then used the echoes to calculate its depth.”",
          "A method for measuring ice",
          "The sensor is only one tool; both sentences work together to describe a measurement technique.",
          null,
          {
            rule: "Read the paragraph first and sum up its main job in five words before checking the heading list. Unused headings are normal.",
            trap: "Grabbing a heading just because it repeats one striking word from a single example inside the paragraph."
          }
        ],
        [
          "Matching information",
          "Locate one specific detail out of order",
          "Which paragraph explains how ice depth was measured?",
          "“A sensor under the ice recorded the echoes used to calculate depth.”",
          "The paragraph describing the sensor",
          "Unlike Matching headings, one single sentence inside a paragraph is enough to match an information prompt.",
          null,
          {
            rule: "Questions are NOT in passage order. Finish in-order questions on the passage first so you already know what each paragraph covers.",
            trap: "Skipping the right paragraph because the required detail appears in just one line rather than as the main theme."
          }
        ],
        [
          "Sentence completion and diagram labelling",
          "Check both meaning and grammar",
          "Rubber _____ beneath the floor absorb track vibration.   (ONE WORD ONLY)",
          "“Beneath the carriage floor, thick rubber mounts isolate the cabin from metallic track vibration.”",
          "mounts",
          "“Isolate from” paraphrases “absorb”, and the plural verb “absorb” confirms you must copy the plural “mounts”.",
          null,
          {
            rule: "Read the words immediately before and after the gap (or diagram labels) to confirm grammar and singular/plural form.",
            trap: "Dropping a plural “-s” or choosing a word that matches the topic but breaks the sentence’s grammar."
          }
        ]
      ]
    ],
    [
      "Passage 3 tests nuanced reading: distinguishing the writer’s own opinion from cited views, evaluating inferences and selecting synonyms.",
      [
        [
          "Yes, No, Not Given",
          "Separate the writer’s view from others",
          "Statement: The writer thinks a park should be finished before it opens.",
          "“Some planners want a finished design. I would leave space for residents to shape it.”",
          "No",
          "The first sentence belongs to “some planners”. “I would” reveals the writer’s own opposing position.",
          null,
          {
            rule: "Judge each statement strictly against the WRITER’S opinion, and write YES / NO / NOT GIVEN rather than True/False.",
            trap: "Treating a quoted critic or “some argue…” view as the author’s stance before reading the turn after “however” or “while”."
          }
        ],
        [
          "Multiple choice",
          "Answer in your own words before reading A-D",
          "Why do reviewers hesitate to critique a highly polished prototype?",
          "“When a model looks final, colleagues treat it as a closed decision rather than an open question, offering polite praise instead of structural suggestions.”",
          "They assume decisions have already been finalised.",
          "“Closed decision” directly paraphrases “already finalised”, ruling out distractors that invent unrelated causes.",
          null,
          {
            rule: "Find the relevant paragraph, state the answer plainly yourself, then eliminate the three wrong options with evidence.",
            trap: "Picking an option that sounds sensible in real life even though the passage never states it."
          }
        ],
        [
          "Matching features and sentence endings",
          "Verify both grammar and meaning",
          "Teams that test rough paper models early…",
          "“Dr Sato observed that groups sketching on index cards caught navigation bottlenecks weeks before engineering began.”",
          "…spot layout flaws before writing code.",
          "“Caught navigation bottlenecks weeks before engineering began” matches both the grammar and meaning of the ending.",
          null,
          {
            rule: "For researchers or time periods, scan and circle every mention first. For sentence endings, test grammar before verifying meaning.",
            trap: "Choosing a sentence ending solely because it reads smoothly in English without proving it against the text."
          }
        ],
        [
          "Summary completion (Word bank)",
          "Use part of speech plus synonym matching",
          "Unfinished drafts reduce reviewer _____ and encourage practical fixes.   (Choose A-D)",
          "“Leaving rough edges visible removes the reluctance to speak up that polished slides often create.”",
          "A · hesitation",
          "The gap needs a singular noun after “reviewer”, and “hesitation” is a direct synonym of “reluctance”.",
          null,
          {
            rule: "Narrow the word bank by part of speech first, then match the idea from the text to its closest synonym in the box.",
            trap: "Picking an exact word from the text that sits in the box as a decoy instead of the synonym that fits the summary."
          }
        ]
      ]
    ]
  ],
  "general": [
    [
      "Section 1 presents short everyday notices, timetables and adverts. Pin down which notice applies before checking exact conditions.",
      [
        [
          "Matching details",
          "Scan for the exact condition",
          "Where can a visitor borrow equipment?",
          "A · Bring your own tools.   B · Tools are available to borrow at reception.",
          "Notice B",
          "Both notices mention tools, but the verb “available to borrow” matches the question directly.",
          null,
          {
            rule: "Scan titles and bold labels across short texts first so you only read the matching notice in detail.",
            trap: "Stopping at the first notice that repeats a noun (“tools”) without checking the verb or restriction around it."
          }
        ],
        [
          "True, False, Not Given",
          "Separate exceptions from general rules",
          "Statement: Visitors must pay a deposit to borrow tools.",
          "“Tools are available to borrow at reception.”",
          "Not Given",
          "The notice confirms borrowing is available, yet says nothing either way about paying a deposit.",
          null,
          {
            rule: "Check every qualifier (“only on weekdays”, “free for members”, “guide dogs only”) strictly against what is printed.",
            trap: "Assuming a rule applies to everyone when the notice grants an exception only to one group."
          }
        ],
        [
          "Short-answer questions",
          "Lift exact everyday facts cleanly",
          "By what time must borrowed bicycles be returned?   (A NUMBER AND/OR ONE WORD)",
          "“Bicycles must be returned to the workshop by 5 pm on the last day of your loan.”",
          "5 pm",
          "Scan straight for the time figure attached to “returned” and copy it cleanly within the limit.",
          null,
          {
            rule: "Use proper nouns, numbers and times as visual anchors to jump directly to the answer line.",
            trap: "Copying the wrong number when a notice lists both opening hours, loan length and return deadlines."
          }
        ]
      ]
    ],
    [
      "Section 2 covers practical workplace policies, training guides and procedures. Track who is responsible for each step and every negative rule.",
      [
        [
          "Note and flow-chart completion",
          "Match the exact workplace noun",
          "Collect a _____ before your shift.   (ONE WORD ONLY)",
          "“All staff must pick up a badge before starting work.”",
          "badge",
          "“Pick up” paraphrases “collect”, and the article “a” is already printed before the blank.",
          null,
          {
            rule: "Read procedures as a sequence and check the words next to the gap so you copy the exact verbatim form.",
            trap: "Copying a forbidden option (“do not leave it in the locker”) instead of the required action."
          }
        ],
        [
          "Matching headings",
          "Identify the purpose of each policy block",
          "Choose a heading for the induction paragraph below.",
          "“If a headset stops working, hand it straight to the shift supervisor so a replacement can be logged before the next shift.”",
          "Reporting faulty equipment",
          "The whole paragraph explains the procedure for damaged gear rather than general shift schedules.",
          null,
          {
            rule: "Ask what practical workplace problem the whole section answers before matching it to the heading list.",
            trap: "Choosing a heading triggered by one familiar workplace word (“shift”) instead of the paragraph’s real purpose."
          }
        ],
        [
          "Short-answer questions",
          "Track who is responsible",
          "Who approves staff requests?   (NO MORE THAN TWO WORDS)",
          "“Send requests to the assistant for approval by the manager.”",
          "the manager",
          "The assistant only receives the form; “for approval by the manager” names the decision-maker.",
          null,
          {
            rule: "Workplace texts often mention several job titles in one sentence. Connect each role to its exact verb.",
            trap: "Writing the first job title you see (“the assistant”) instead of the person who performs the action asked."
          }
        ]
      ]
    ],
    [
      "Section 3 is one longer general-interest article, similar in depth to Academic Passage 2 and 3. Read for contrast, attitude and paraphrased summaries.",
      [
        [
          "Yes, No, Not Given",
          "Separate expectation from reality",
          "Statement: The writer found the night market noisy and competitive.",
          "“I expected noise and rivalry for corner pitches, yet what genuinely caught me off guard was the quiet cooperation between adjacent stalls.”",
          "No",
          "Noise and rivalry were only what the writer expected beforehand; the actual experience was quiet cooperation.",
          null,
          {
            rule: "Track contrast signals (“yet”, “however”, “in fact”) to separate what the author expected from what actually happened.",
            trap: "Matching keywords in the first clause (“noise and rivalry”) while missing the reversal right after “yet”."
          }
        ],
        [
          "Multiple choice",
          "Eliminate exaggerated distractors",
          "What surprised the writer most about the market?",
          "“What genuinely caught me off guard was the quiet cooperation as adjacent stalls shared power cables and stools without a word of dispute.”",
          "How smoothly stallholders shared space and equipment",
          "“Caught me off guard” paraphrases “surprised”, pointing directly to quiet cooperation.",
          null,
          {
            rule: "Locate the exact paragraph, summarise the answer in plain words and cross off options that exaggerate or invent details.",
            trap: "Picking a distractor that mentions a real market detail from elsewhere in the article instead of answering the question."
          }
        ],
        [
          "Summary completion",
          "Use the summary title to jump straight to the right paragraphs",
          "Adjacent stalls shared power cables without any _____ .   (ONE WORD ONLY)",
          "“…shared power cables and stools without a word of dispute.”",
          "dispute",
          "“Without any” leads straight to the singular noun “dispute” from the matching sentence.",
          null,
          {
            rule: "Most summaries cover only one or two consecutive paragraphs of the long text. Anchor on the first concrete noun.",
            trap: "Scanning the whole article randomly instead of locking onto the exact paragraph first."
          }
        ]
      ]
    ]
  ],
  "writing": [
    [
      "Task 1 is objective visual reporting in at least 150 words. Paraphrase the prompt, give a clear overview of the biggest shifts, then group key comparisons cleanly.",
      [
        [
          "Charts over time",
          "Lead with the big-picture overview",
          "Line or bar chart · What changed most clearly from 2000 to 2020?",
          "Car travel fell from 60% to 26%. Train travel rose from 20% to 55%.",
          "Overall, rail overtook the car.",
          "Put the main upward and downward trends in an unmistakable overview before giving exact figures in your body paragraphs.",
          null,
          {
            rule: "Follow four clean blocks: Paraphrase, Overview (zero raw numbers), Body 1 (grouped trends), Body 2 (contrasting trends).",
            trap: "Skipping the overview or speculating about outside reasons (“because petrol got expensive”) that are not shown on the chart."
          }
        ],
        [
          "Tables and pie charts",
          "Group highs, lows and clean ratios",
          "Static snapshot · How do two groups compare without a timeline?",
          "Half of workers cited health (50%), compared with a quarter of students (25%).",
          "Health was twice as common among workers.",
          "Without years to trace, organise body paragraphs by highest vs lowest categories or compare the two groups directly using ratios.",
          null,
          {
            rule: "Look for the standout largest share, smallest share and clearest gap or similarity across groups.",
            trap: "Listing every single cell or slice mechanically from left to right with zero grouping or comparison."
          }
        ],
        [
          "Maps and processes",
          "Choose the right organising lens and tense",
          "Process diagram or two-year map · How should you structure the body?",
          "“Once sorted bottles have been washed and crushed, the glass is melted in a furnace and moulded into new containers.”",
          "Processes: stage order in passive voice · Maps: grouped by zone",
          "State the total stages or biggest overall transformation in your overview, then move logically step by step or area by area.",
          null,
          {
            rule: "Use present passive voice for man-made processes (“is heated”, “are sorted”), and match map verb tense to the printed years.",
            trap: "Skipping a stage arrow in a process or using past tense (“was built”) on a future redevelopment map."
          }
        ]
      ]
    ],
    [
      "Task 2 carries twice the weight of Task 1 (250+ words, 40 minutes). Decode which of the five essay types you have before planning two focused body paragraphs.",
      [
        [
          "Opinion",
          "State a clear extent from paragraph one",
          "Should public transport be free for everyone? To what extent do you agree or disagree?",
          "“I largely support free transit for lower-income commuters, though making every journey free could strain city budgets.”",
          "A clear, consistent position",
          "Whether you fully agree, disagree or take a qualified view, state your verdict in the introduction and sustain it to the end.",
          null,
          {
            rule: "Develop one central idea per body paragraph: claim, clear explanation of why, and one concrete everyday example.",
            trap: "Sitting on the fence (“there are pros and cons, so it depends”) without giving a clear personal judgement."
          }
        ],
        [
          "Discussion",
          "Develop both views plus your own verdict",
          "Some people favour exams. Others prefer coursework. Discuss both views and give your own opinion.",
          "“While exams test independent recall under pressure, coursework reflects sustained research; on balance, combining both is fairest.”",
          "Three parts: View A, View B and your opinion",
          "Give both camps a fair body paragraph, then make your own position unmistakable in both the introduction and conclusion.",
          null,
          {
            rule: "Explain WHY people hold each view before evaluating which side is stronger.",
            trap: "Writing only about the side you agree with, or forgetting to include your own opinion until the final line."
          }
        ],
        [
          "Problem and solution",
          "Link every solution to a stated cause",
          "Why is urban loneliness increasing, and what measures could address it?",
          "“Long commutes leave residents with little evening energy (cause), so funding walkable neighbourhood hubs near housing helps rebuild daily contact (matched solution).”",
          "Matched causes and practical solutions",
          "Give Body 1 to one or two root causes and Body 2 to realistic solutions that directly tackle those same causes.",
          null,
          {
            rule: "Focus deeply on one or two well-explained causes and matching solutions rather than listing five shallow bullet points.",
            trap: "Proposing generic solutions in Body 2 that do not solve the specific problems you raised in Body 1."
          }
        ],
        [
          "Advantages outweigh disadvantages",
          "Make an explicit comparative judgement",
          "Remote work is expanding rapidly. Do the advantages outweigh the disadvantages?",
          "“Although working from home can blur office boundaries, the daily time saved from commuting far outweighs that drawback.”",
          "Explicitly judge which side is stronger",
          "Discuss the weaker side first, then show clearly why the stronger side carries greater practical weight.",
          null,
          {
            rule: "An “outweigh” prompt requires a direct comparison showing which side wins, not a neutral 50/50 list.",
            trap: "Listing advantages in Body 1 and disadvantages in Body 2 without ever stating which side outweighs the other."
          }
        ],
        [
          "Two-part questions",
          "Give each question its own body paragraph",
          "Why do people keep old possessions, and is this a positive or negative habit?",
          "Body 1 answers why (emotional anchors and craftsmanship); Body 2 evaluates when it is healthy vs clutter.",
          "One dedicated paragraph per question",
          "Treat the two questions symmetrically so the examiner sees both halves answered completely and logically.",
          null,
          {
            rule: "Signal your answers to both questions briefly in the introduction, then unpack Question 1 in Body 1 and Question 2 in Body 2.",
            trap: "Spending 200 words on the first question and rushing the second question into two weak lines."
          }
        ]
      ]
    ]
  ],
  "letter": [
    [
      "General Training Task 1 asks for a practical letter of at least 150 words. Match your register to your reader and develop all three bullet points cleanly.",
      [
        [
          "Formal letter",
          "Write clearly to someone you do not know",
          "Ask a company or unknown manager for an extension.",
          "“Dear Sir or Madam, I am writing to enquire whether it would be possible to extend the deadline by two days.”",
          "Dear Sir or Madam → Yours faithfully",
          "State your exact purpose in sentence one, avoid contractions and close with “Yours faithfully” when you have no name.",
          null,
          {
            rule: "Give each of the three bullet points its own short, clear paragraph so nothing is half-covered.",
            trap: "Mixing casual phrasing (“Hey”, “can’t”, “thanks a lot”) into a formal complaint or official request."
          }
        ],
        [
          "Semi-formal letter",
          "Stay polite and specific with someone you know professionally",
          "Write to a landlord, tutor or line manager about a problem.",
          "“Dear Ms Patel, I am writing regarding the heating in Flat 4B, which has not worked reliably since Monday evening.”",
          "Dear Ms Patel → Yours sincerely",
          "A respectful, direct opening fits a known professional contact; pair a named greeting with “Yours sincerely”.",
          null,
          {
            rule: "Keep the tone courteous and practical without sounding overly stiff or overly chatty.",
            trap: "Rushing bullet three into a single six-word line after spending most of your 150 words on bullet one."
          }
        ],
        [
          "Informal letter",
          "Write warmly to a close friend",
          "Ask a friend if you can keep a borrowed book a few extra days.",
          "“Hi Sam, I hope your week’s going well! I’m really sorry I haven’t returned your book yet. Could I keep it until Friday?”",
          "Hi Sam → Warmly / See you soon",
          "Natural contractions and friendly warmth fit a personal relationship while still covering every prompt bullet.",
          null,
          {
            rule: "Sound like a real friend writing an email, while making sure every required detail from the prompt is clearly answered.",
            trap: "Using rigid business phrases (“I am writing to inform you…”) in a letter to a close friend."
          }
        ]
      ]
    ],
    [
      "General Training Task 2 uses the exact same Band criteria and 250-word structure as Academic Task 2, with topics drawn from everyday life, work and community.",
      [
        [
          "Opinion and discussion",
          "Support a clear stance with everyday examples",
          "Flexible working hours are becoming common. To what extent do you agree this benefits families?",
          "“Flexible schedules help parents stay in full-time work because they can match school pick-up times without cutting total output.”",
          "Direct reasoning over memorised clichés",
          "A specific everyday mechanism beats vague filler openings like “Every coin has two sides in this modern era.”",
          null,
          {
            rule: "Open with a clean paraphrase plus your clear position, then develop two focused body paragraphs with concrete real-life examples.",
            trap: "Dropping memorised proverbs or forced fake statistics instead of explaining one realistic cause and effect."
          }
        ],
        [
          "Problem and solution",
          "Pair real community causes with workable fixes",
          "Why are local high-street shops closing, and what can towns do to help?",
          "“High rents and convenient next-day delivery draw shoppers online, so lower business rates and weekend pedestrian markets give locals a reason to visit in person.”",
          "Specific causes paired with matching remedies",
          "Keep Body 1 focused on one or two concrete causes and Body 2 on practical actions that directly counter them.",
          null,
          {
            rule: "Check that every solution in Body 2 directly resolves a cause you explained in Body 1.",
            trap: "Listing vague wishes (“the government should educate people”) without explaining how the action fixes the problem."
          }
        ],
        [
          "Advantages outweigh disadvantages",
          "Weigh both sides and declare a winner",
          "More adults are taking evening courses online. Do the advantages outweigh the disadvantages?",
          "“While screen fatigue can make evening study tiring, the ability to learn without a commute clearly outweighs that drawback for working adults.”",
          "Clear comparative verdict",
          "Acknowledge the real downside honestly, then show why the main benefit matters more in daily life.",
          null,
          {
            rule: "State clearly which side is stronger in your introduction, develop both sides, and reinforce your verdict in the conclusion.",
            trap: "Describing both sides equally and forgetting to answer whether one outweighs the other."
          }
        ]
      ]
    ]
  ],
  "speaking": [
    [
      "The examiner checks your identity, then asks familiar questions for four to five minutes. Answer directly and add one specific detail from real life.",
      [
        [
          "Direct answer",
          "Start with the answer right away",
          "Where do you usually go to relax?",
          "“There’s a little park just behind my flat.”",
          "A specific place in sentence one",
          "Starting straight away sounds natural and confident without wasting time on rehearsed filler phrases.",
          ["s1", 0, 1],
          {
            rule: "Give your real answer in the very first sentence instead of repeating the question back word for word.",
            trap: "Opening every reply with robotic templates like “Thank you for that fascinating question.”"
          }
        ],
        [
          "Extending an answer",
          "Add one concrete personal habit",
          "What do you do there?",
          "“I like to sit by the pond after work, especially when it’s quiet.”",
          "A vivid two-to-three-sentence reply",
          "One specific routine (when, where, why) lets the examiner hear natural vocabulary and phrasing without rambling.",
          ["s1", 2, 2],
          {
            rule: "Follow your direct answer with one detail only you would know, then stop cleanly after two or three sentences.",
            trap: "Stopping after three words (“Usually a park”) so the examiner has to keep prompting “Why?”."
          }
        ]
      ]
    ],
    [
      "You have one minute to prepare with pencil and paper, then one to two minutes to speak uninterrupted. Use keywords to carry a clear story.",
      [
        [
          "Cue card notes",
          "Plan a story in keywords, not sentences",
          "Describe a skill you learned from another person.",
          "Last winter · brother · bread · too much flour · stretch test · Sundays now",
          "A clear four-beat arc",
          "Short keywords free you to look up and speak naturally instead of reading stiff written lines.",
          ["longturn", 0, 1],
          {
            rule: "Use your preparation minute to jot 4-6 prompts across beginning, middle struggle, turning point and today.",
            trap: "Trying to write full sentences during the minute and running out of prep time halfway through."
          }
        ],
        [
          "Developing the story",
          "Zoom in on one concrete moment",
          "How did he teach you?",
          "“He tore off a tiny piece and stretched it between his fingers until you could almost see through it. Mine broke straight away.”",
          "A vivid sensory turning point",
          "Slowing down on one specific mistake and demonstration naturally fills the full two minutes with rich language.",
          ["longturn", 5, 6],
          {
            rule: "Spend most of your talk on bullet three (“how it happened”), describing what went wrong and what changed.",
            trap: "Speed-running all four cue-card bullets in 30 seconds and running out of things to say."
          }
        ],
        [
          "Closing in the present",
          "Bring the story back to today",
          "How do you feel about this skill now?",
          "“Now I make a loaf nearly every Sunday. My brother still comes over for coffee, but these days it’s my kitchen that smells of bread.”",
          "A natural present-day takeaway",
          "Shifting smoothly from past tenses into present habits shows flexible grammar control and lands the story cleanly.",
          ["longturn", 8, 9],
          {
            rule: "Keep speaking smoothly into how the experience still matters today until the examiner gently says “Thank you”.",
            trap: "Slipping out of past tense during the story (“My dad teach me”) or ending abruptly with “That’s all”."
          }
        ]
      ]
    ],
    [
      "For four to five minutes the examiner opens wider social questions linked to Part 2. Zoom out from your personal life to people in general.",
      [
        [
          "Position and example",
          "Connect a broader claim to one concrete example",
          "Do you think schools should spend more time teaching practical skills?",
          "“On balance, yes. Learning to cook, for instance, can make a real difference when students first leave home.”",
          "Clear stance plus a grounded example",
          "“On balance” signals a considered view, and naming a specific skill makes the reason immediately concrete.",
          ["s3", 0, 1],
          {
            rule: "Zoom out from “I” to “students, families or cities”, state a clear view and ground it with one real-world example.",
            trap: "Simply repeating the question in slightly different words (“Yes, practical skills are very useful in life”)."
          }
        ],
        [
          "Qualifying with nuance",
          "Acknowledge a practical trade-off",
          "What could make teaching practical skills difficult?",
          "“That said, schools would need the right equipment, and that can be expensive.”",
          "Balanced reasoning without losing your stance",
          "“That said” lets you weigh a real-world constraint while still standing behind your main opinion.",
          ["s3", 2, 2],
          {
            rule: "Use natural signposts like “That said…”, “Depending on…” or “At the same time…” to show nuanced thinking.",
            trap: "Staying stuck in Part 1 personal mode (“My school had no kitchen”) instead of discussing the broader issue."
          }
        ]
      ]
    ]
  ]
}

export const REF_SKILL_CATALOG = {
  "listening": {
    "name": "Listening",
    "imageKey": "skillListening",
    "parts": [
      [
        "An everyday conversation",
        "Form, table and short-answer completion, plus multiple choice and spelling.",
        "Form, table, short-answer and multiple choice",
        "Photography classes"
      ],
      [
        "A talk in a public place",
        "Map labelling, matching features and choose-two multiple choice.",
        "Map labelling, matching and choose-two multiple choice",
        "Linton Gardens"
      ],
      [
        "An academic discussion",
        "Single multiple choice, matching speakers and flow-chart completion.",
        "Multiple choice, matching and flow-chart completion",
        "A field study"
      ],
      [
        "An academic lecture",
        "Note, sentence and summary completion through a continuous talk.",
        "Note, sentence and summary completion",
        "Public clocks"
      ]
    ]
  },
  "reading": {
    "name": "Reading",
    "imageKey": "skillReading",
    "parts": [
      [
        "Finding facts",
        "True / False / Not Given, note and table completion, and short answers.",
        "True / False / Not Given, completion and short answers",
        "Bringing back the eelgrass"
      ],
      [
        "Following the main idea",
        "Matching headings, matching information, sentence completion and diagrams.",
        "Matching headings, matching information and diagrams",
        "The making of a quiet carriage"
      ],
      [
        "Interpreting an argument",
        "Yes / No / Not Given, multiple choice, matching features and word-bank summaries.",
        "Writer’s views, multiple choice, matching and summaries",
        "The value of an unfinished design"
      ]
    ]
  },
  "writing": {
    "name": "Writing",
    "imageKey": "skillWriting",
    "parts": [
      [
        "Describing visual information",
        "Line and bar charts, tables and pie charts, plus maps and processes."
      ],
      [
        "Developing an essay",
        "Opinion, discussion, problem-solution, outweigh and two-part prompts."
      ]
    ]
  },
  "speaking": {
    "name": "Speaking",
    "imageKey": "skillSpeaking",
    "parts": [
      [
        "The interview",
        "Direct answers with a concrete personal detail in two to three sentences."
      ],
      [
        "The long turn",
        "Keyword notes, a vivid turning point and a present-day closing."
      ],
      [
        "The discussion",
        "A clear position backed by an example and a realistic qualification."
      ]
    ]
  }
}

export function getOrientationKey(skill, isGt) {
  if (isGt && skill === 'reading') return 'general'
  if (isGt && skill === 'writing') return 'letter'
  return skill
}

export function getSkillMeta(skill, isGt) {
  const info = REF_SKILL_CATALOG[skill]
  if (!info) return null
  const unit = skill === 'reading' ? (isGt ? 'Section' : 'Passage') : skill === 'writing' ? 'Task' : 'Part'
  let parts = info.parts
  if (isGt && skill === 'reading') {
    parts = [
      ['Everyday notices', 'Matching details, True / False / Not Given and short answers.', 'Matching details and identifying information', 'A day at the coast'],
      ['Workplace documents', 'Note and flow-chart completion, matching headings and short answers.', 'Workplace procedures and note completion', 'Starting work at the theatre'],
      ['A longer general article', 'Yes / No / Not Given, multiple choice and summary completion.', 'Writer’s views, multiple choice and summaries', info.parts[2][3]],
    ]
  } else if (isGt && skill === 'writing') {
    parts = [
      ['Writing a letter', 'Formal, semi-formal and informal tone across all three prompt bullets.'],
      ['Developing an essay', 'Everyday opinion, discussion, problem-solution and outweigh prompts.'],
    ]
  }
  return { ...info, unit, parts }
}
