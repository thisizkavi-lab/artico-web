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
// [label, prompt, quote, answer, explanation, audioRange, { marks, group? }]
export const REF_PART_INTROS = {
  "listening": [
    [
      "Two people arrange something in everyday life, such as a booking or enquiry. Start here with core completion and factual detail formats where speakers often revise a detail mid-sentence.",
      [
        [
          "Form completion",
          "Class day _____ (ONE WORD ONLY)",
          "“Tuesday would be great. Oh, actually, I’ve got a late shift that day. Could we make it Thursday instead?”",
          "Thursday",
          "“Actually” cancels the first choice. Wait through pivot words before writing.",
          ["booking", 3, 5],
          {
            marks: [
              ["Tuesday", "rejected"],
              ["actually", "cue"],
              ["Thursday", "answer"],
              ["instead", "cue"]
            ]
          }
        ],
        [
          "Table completion",
          "Standard bike · Deposit £_____ (A NUMBER ONLY)",
          "“We normally ask for fifty pounds, but for a standard bike it’s just thirty.”",
          "30",
          "Anchor on the row name first. £50 is the default; the £ sign is already printed.",
          ["bikes", 4, 6],
          {
            marks: [
              ["fifty pounds", "rejected"],
              ["for a standard bike", "cue"],
              ["thirty", "answer"]
            ]
          }
        ],
        [
          "Short-answer questions",
          "Where should the callers collect their bikes? (NO MORE THAN TWO WORDS)",
          "“Our office is at the station, but the bikes are kept in the garage opposite. Pick them up there.”",
          "the garage",
          "“Pick them up” paraphrases “collect”. The station is the office, not the pickup spot.",
          ["bikes", 7, 8],
          {
            marks: [
              ["the station", "rejected"],
              ["the garage", "answer"],
              ["Pick them up", "cue"]
            ]
          }
        ],
        [
          "Multiple choice",
          "Why did the caller change his class day?",
          "“Oh, actually, I’ve got a late shift that day.”",
          "He has to work late.",
          "Options paraphrase the recording. Match core meaning rather than identical words.",
          ["booking", 4, 4],
          {
            marks: [
              ["actually", "cue"],
              ["a late shift", "answer"]
            ]
          }
        ],
        [
          "Spelling and numbers",
          "Surname _____",
          "“It’s Hayes. H A Y E S.”",
          "Hayes",
          "Track every spoken letter as it comes. One dropped letter (like the E) costs the mark.",
          ["booking", 7, 12],
          {
            group: "skill",
            marks: [
              ["H A Y E S", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "One speaker introduces a public place, tour or event. Part 2 introduces visual map labelling, matching features and multi-answer multiple choice.",
      [
        [
          "Plan and map labelling",
          "Which building is the studio?",
          "“We’re just inside the south gate. Walk straight ahead to the fountain. Turn right and go past the café. The first building after the café is the studio.”",
          "First building past the café",
          "Anchor on the starting point before audio begins, then trace each turn without stopping early.",
          ["map", 0, 3],
          {
            marks: [
              ["south gate", "cue"],
              ["Turn right", "cue"],
              ["first building after the café", "answer"]
            ]
          }
        ],
        [
          "Matching",
          "Tall bird sculpture → Choose a feature (A-D)",
          "“Take the tall bird beside the entrance. From a distance you might think it’s wood. Look closely, though, and you’ll see that it’s made entirely of metal from an old railway bridge.”",
          "Made from recycled materials",
          "“You might think” signals a decoy. Wait for the reversal to catch the paraphrased feature.",
          ["set2", 4, 5],
          {
            marks: [
              ["wood", "rejected"],
              ["Look closely, though", "cue"],
              ["metal from an old railway bridge", "answer"]
            ]
          }
        ],
        [
          "Multiple choice (Choose two)",
          "Which TWO statements match today’s garden visit?",
          "“It’s usually at two, but we’ve got a school party then, so today it’s been moved to three… You’ll find our resident sculptor working outside until lunchtime. She’s happy to answer questions but please ask before taking any photographs.”",
          "Talk at 3 pm · Sculptor outside",
          "Today’s moved time replaces the usual schedule, and the photo rule eliminates free photography.",
          ["set2", 7, 8],
          {
            marks: [
              ["usually at two", "rejected"],
              ["today it’s been moved to three", "answer"],
              ["sculptor working outside", "answer"],
              ["please ask before taking any photographs", "cue"]
            ]
          }
        ],
        [
          "Wrong-direction distractors",
          "Which direction does the tour take from the fountain?",
          "“The path on your right leads to the lake, but we’re going the other way. Take the path to your left. The first building you pass is the gallery.”",
          "Left, towards the gallery",
          "Speakers often name an alternative path only to rule it out. Wait for them to commit.",
          ["trail", 0, 2],
          {
            group: "skill",
            marks: [
              ["on your right", "rejected"],
              ["going the other way", "cue"],
              ["to your left", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "Two or more speakers discuss an academic project or assignment. Track how ideas are proposed, challenged and finally agreed across turns.",
      [
        [
          "Multiple choice (Single answer)",
          "What does the tutor want the students to focus on when measuring noise?",
          "“I was a bit worried about the cost of hiring equipment.” “It’s not the cost. Apparently the college has meters we can borrow. She wants us to measure at exactly the same distance from the main path in each park.”",
          "Consistent distance from the path",
          "One student raises a personal worry; wait for the reply that states the agreed requirement.",
          ["set3", 6, 7],
          {
            marks: [
              ["the cost of hiring equipment", "rejected"],
              ["It’s not the cost", "cue"],
              ["exactly the same distance from the main path", "answer"]
            ]
          }
        ],
        [
          "Matching speakers",
          "Who will print paper copies of the survey?",
          "“I’d put a link in the student newsletter.” “Too late for this week’s edition. Let’s ask people after the lecture instead.” “Good idea. I’ll print a few copies.”",
          "Ben",
          "Listen for commitment verbs (“I’ll…”) rather than assigning the job to who had the idea.",
          ["survey", 3, 5],
          {
            marks: [
              ["student newsletter", "rejected"],
              ["Too late", "cue"],
              ["I’ll print a few copies", "answer"]
            ]
          }
        ],
        [
          "Flow-chart completion",
          "Step 1: Open the presentation with a _____ (ONE WORD ONLY)",
          "“I thought we could start our presentation with the survey results.” “We could, but wouldn’t a photo make people curious?” “You’re right. Let’s open with a picture, then explain how we collected the data.”",
          "picture",
          "Draft ideas often get reordered mid-turn. Wait until both speakers agree on step one.",
          ["design", 0, 3],
          {
            marks: [
              ["survey results", "rejected"],
              ["Let’s open with", "cue"],
              ["picture", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "One lecturer explains an academic subject straight through with no mid-part pause. Use the printed headings and bullets as your map from start to finish.",
      [
        [
          "Note completion",
          "Method 1: Leaves block sunlight by casting _____ (ONE WORD ONLY)",
          "“Let’s look at two ways in which trees cool our cities. The first is straightforward. Leaves cast shade, so less sunlight reaches the pavement.”",
          "shade",
          "Predict the word type before listening; “casting” points straight to the noun “shade”.",
          ["trees", 0, 1],
          {
            marks: [
              ["The first", "cue"],
              ["cast", "cue"],
              ["shade", "answer"]
            ]
          }
        ],
        [
          "Sentence and summary completion",
          "Holding rainwater in soil lowers the chance of _____ (ONE WORD ONLY)",
          "“During heavy rain, the soil holds water that would otherwise flow straight into the drains. In other words, green roofs can reduce the risk of flooding.”",
          "flooding",
          "Words before the gap are paraphrased (“reduce the risk of”), while the answer is spoken verbatim.",
          ["roofs", 1, 2],
          {
            marks: [
              ["reduce the risk of", "cue"],
              ["flooding", "answer"]
            ]
          }
        ],
        [
          "Following lecture signposts",
          "Process where evaporating water absorbs heat: _____",
          "“The second is less obvious. Water moves from the roots to the leaves. As that water evaporates, it absorbs heat from the surrounding air. This process is known as transpiration.”",
          "transpiration",
          "Use structural signposts like “The second” and “known as” to stay locked onto the notes.",
          ["trees", 2, 4],
          {
            group: "skill",
            marks: [
              ["The second", "cue"],
              ["known as", "cue"],
              ["transpiration", "answer"]
            ]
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
          "Statement: All insect visits took place soon after sunset.",
          "“Most of the visits took place in the first two hours after sunset, although a few insects remained active until dawn.”",
          "False",
          "“Most” plus activity until dawn contradicts “all”. If detail is absent, choose Not Given.",
          null,
          {
            marks: [
              ["Most", "cue"],
              ["a few insects remained active until dawn", "answer"]
            ]
          }
        ],
        [
          "Note and table completion",
          "Burlap bags anchor seeds against strong winter _____ (ONE WORD ONLY)",
          "“Volunteers pack seed pods into biodegradable burlap pouches so that strong winter currents do not sweep them away.”",
          "currents",
          "Copy the exact verbatim word without repeating words already printed before the blank.",
          null,
          {
            marks: [
              ["strong winter", "cue"],
              ["currents", "answer"],
              ["do not sweep them away", "cue"]
            ]
          }
        ],
        [
          "Short-answer questions",
          "What fabric is used to make the seed pouches? (NO MORE THAN TWO WORDS)",
          "“Volunteers pack seed pods into biodegradable burlap pouches made by local community groups.”",
          "burlap",
          "“Biodegradable” is a property; match the exact noun that answers “What fabric”.",
          null,
          {
            marks: [
              ["biodegradable", "rejected"],
              ["burlap", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "Passage 2 moves from isolated facts to how paragraphs work together. Distinguish whole-paragraph ideas from single embedded details.",
      [
        [
          "Matching headings",
          "Choose a heading for the paragraph below.",
          "“First, the team lowered a sensor into the ice. They then used the echoes to calculate its depth.”",
          "A method for measuring ice",
          "Sum up the whole paragraph’s job before checking headings; avoid matching one single word.",
          null,
          {
            marks: [
              ["lowered a sensor", "cue"],
              ["used the echoes to calculate its depth", "answer"]
            ]
          }
        ],
        [
          "Matching information",
          "Which paragraph explains how ice depth was measured?",
          "“A sensor under the ice recorded the echoes used to calculate depth.”",
          "Paragraph with the sensor detail",
          "Questions come out of order, and a single sentence is enough to match a detail prompt.",
          null,
          {
            marks: [
              ["recorded the echoes used to calculate depth", "answer"]
            ]
          }
        ],
        [
          "Sentence completion & diagrams",
          "Rubber _____ beneath the floor absorb track vibration. (ONE WORD ONLY)",
          "“Beneath the carriage floor, thick rubber mounts isolate the cabin from metallic track vibration.”",
          "mounts",
          "Check grammar around the blank: the plural verb “absorb” requires keeping the plural “-s”.",
          null,
          {
            marks: [
              ["rubber", "cue"],
              ["mounts", "answer"],
              ["isolate the cabin from", "cue"]
            ]
          }
        ]
      ]
    ],
    [
      "Passage 3 tests nuanced reading: distinguishing the writer’s own opinion from cited views, evaluating inferences and selecting synonyms.",
      [
        [
          "Yes, No, Not Given",
          "Statement: The writer thinks a park should be finished before it opens.",
          "“Some planners want a finished design. I would leave space for residents to shape it.”",
          "No",
          "Separate cited opinions (“some planners”) from the writer’s own stance (“I would”).",
          null,
          {
            marks: [
              ["Some planners want a finished design", "rejected"],
              ["I would", "cue"],
              ["leave space for residents to shape it", "answer"]
            ]
          }
        ],
        [
          "Multiple choice",
          "Why do reviewers hesitate to critique a highly polished prototype?",
          "“When a model looks final, colleagues treat it as a closed decision rather than an open question, offering polite praise instead of structural suggestions.”",
          "They assume decisions are finalised.",
          "Answer in your own words from the text first, then rule out plausible outside guesses.",
          null,
          {
            marks: [
              ["looks final", "cue"],
              ["a closed decision", "answer"]
            ]
          }
        ],
        [
          "Matching features & endings",
          "Teams that test rough paper models early…",
          "“Dr Sato observed that groups sketching on index cards caught navigation bottlenecks weeks before engineering began.”",
          "…spot layout flaws before coding.",
          "Verify both grammatical fit and exact meaning against the named evidence in the text.",
          null,
          {
            marks: [
              ["sketching on index cards", "cue"],
              ["caught navigation bottlenecks weeks before engineering began", "answer"]
            ]
          }
        ],
        [
          "Summary completion (Word bank)",
          "Unfinished drafts reduce reviewer _____ and encourage fixes. (Choose A-D)",
          "“Leaving rough edges visible removes the reluctance to speak up that polished slides often create.”",
          "A · hesitation",
          "Match part of speech first (singular noun), then map the text word to its box synonym.",
          null,
          {
            marks: [
              ["removes the", "cue"],
              ["reluctance", "answer"]
            ]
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
          "Where can a visitor borrow equipment?",
          "A · Bring your own tools.   B · Tools are available to borrow at reception.",
          "Notice B",
          "Both notices repeat “tools”; check the verb and condition before locking in a letter.",
          null,
          {
            marks: [
              ["Bring your own tools", "rejected"],
              ["available to borrow", "answer"],
              ["at reception", "cue"]
            ]
          }
        ],
        [
          "True, False, Not Given",
          "Statement: Visitors must pay a deposit to borrow tools.",
          "“Tools are available to borrow at reception.”",
          "Not Given",
          "The notice confirms borrowing is possible but says nothing either way about a deposit.",
          null,
          {
            marks: [
              ["available to borrow at reception", "cue"]
            ]
          }
        ],
        [
          "Short-answer questions",
          "By what time must borrowed bicycles be returned? (A NUMBER AND/OR ONE WORD)",
          "“Bicycles must be returned to the workshop by 5 pm on the last day of your loan.”",
          "5 pm",
          "Use numbers and times as anchors, and verify the label matches “returned” not opening hours.",
          null,
          {
            marks: [
              ["returned", "cue"],
              ["5 pm", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "Section 2 covers practical workplace policies, training guides and procedures. Track who is responsible for each step and every negative rule.",
      [
        [
          "Note and flow-chart completion",
          "Collect a _____ before your shift. (ONE WORD ONLY)",
          "“All staff must pick up a badge before starting work.”",
          "badge",
          "“Pick up” paraphrases “collect”, and the article “a” is already printed before the blank.",
          null,
          {
            marks: [
              ["pick up", "cue"],
              ["badge", "answer"]
            ]
          }
        ],
        [
          "Matching headings",
          "Choose a heading for the induction paragraph below.",
          "“If a headset stops working, hand it straight to the shift supervisor so a replacement can be logged before the next shift.”",
          "Reporting faulty equipment",
          "Identify the workplace problem the whole block solves, not one repeated word like “shift”.",
          null,
          {
            marks: [
              ["stops working", "cue"],
              ["hand it straight to the shift supervisor so a replacement can be logged", "answer"]
            ]
          }
        ],
        [
          "Short-answer questions",
          "Who approves staff requests? (NO MORE THAN TWO WORDS)",
          "“Send requests to the assistant for approval by the manager.”",
          "the manager",
          "Connect each job title to its exact verb; the assistant only receives the form.",
          null,
          {
            marks: [
              ["the assistant", "rejected"],
              ["for approval by", "cue"],
              ["the manager", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "Section 3 is one longer general-interest article, similar in depth to Academic Passage 2 and 3. Read for contrast, attitude and paraphrased summaries.",
      [
        [
          "Yes, No, Not Given",
          "Statement: The writer found the night market noisy and competitive.",
          "“I expected noise and rivalry for corner pitches, yet what genuinely caught me off guard was the quiet cooperation between adjacent stalls.”",
          "No",
          "Track contrast words like “yet” to separate expectations from what actually happened.",
          null,
          {
            marks: [
              ["I expected noise and rivalry", "rejected"],
              ["yet", "cue"],
              ["quiet cooperation", "answer"]
            ]
          }
        ],
        [
          "Multiple choice",
          "What surprised the writer most about the market?",
          "“What genuinely caught me off guard was the quiet cooperation as adjacent stalls shared power cables and stools without a word of dispute.”",
          "How smoothly stalls shared equipment",
          "“Caught me off guard” paraphrases “surprised”; eliminate options that invent outside details.",
          null,
          {
            marks: [
              ["caught me off guard", "cue"],
              ["quiet cooperation as adjacent stalls shared power cables and stools", "answer"]
            ]
          }
        ],
        [
          "Summary completion",
          "Adjacent stalls shared power cables without any _____. (ONE WORD ONLY)",
          "“…shared power cables and stools without a word of dispute.”",
          "dispute",
          "Anchor on the first concrete noun to find the one or two paragraphs the summary condenses.",
          null,
          {
            marks: [
              ["without a word of", "cue"],
              ["dispute", "answer"]
            ]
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
          "Car 60% → 26% · Train 20% → 55% (2000-2020)",
          "“Overall, rail overtook the car as the main way to commute, while car use fell by more than half.”",
          "Lead with the overview",
          "State the biggest shifts without raw numbers first, then group figures cleanly in body paragraphs.",
          null,
          {
            marks: [
              ["Overall", "cue"],
              ["rail overtook the car", "answer"],
              ["fell by more than half", "answer"]
            ]
          }
        ],
        [
          "Tables and pie charts",
          "Static snapshot · Workers 50% vs Students 25% citing health",
          "“Health was twice as common among workers (50%) as among students (25%), making it the clearest gap in the table.”",
          "Group highs, lows and ratios",
          "Without a timeline, compare standout highs, lows and ratios instead of listing cells mechanically.",
          null,
          {
            marks: [
              ["twice as common", "answer"],
              ["clearest gap", "cue"]
            ]
          }
        ],
        [
          "Maps and processes",
          "Glass recycling diagram · Sorting through moulding",
          "“Once sorted bottles have been washed and crushed, the glass is melted in a furnace and moulded into new containers.”",
          "Stage order in passive voice",
          "Use present passive for man-made steps, and match map verb tense strictly to the printed years.",
          null,
          {
            marks: [
              ["Once", "cue"],
              ["have been washed and crushed", "answer"],
              ["is melted", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "Task 2 carries twice the weight of Task 1 (250+ words, 40 minutes). Decode which of the five essay types you have before planning two focused body paragraphs.",
      [
        [
          "Opinion",
          "Should public transport be free for everyone? To what extent do you agree?",
          "“I largely support free transit for lower-income commuters, though making every journey free could strain city budgets.”",
          "Clear extent from line one",
          "State a clear personal position in paragraph one and sustain it without sitting on the fence.",
          null,
          {
            marks: [
              ["I largely support", "answer"],
              ["though", "cue"],
              ["could strain city budgets", "cue"]
            ]
          }
        ],
        [
          "Discussion",
          "Exams vs coursework · Discuss both views and give your own opinion.",
          "“While exams test independent recall under pressure, coursework reflects sustained research; on balance, combining both is fairest.”",
          "View A, View B and your verdict",
          "Give both sides a fair paragraph, and make your own opinion unmistakable in intro and conclusion.",
          null,
          {
            marks: [
              ["While", "cue"],
              ["on balance", "cue"],
              ["combining both is fairest", "answer"]
            ]
          }
        ],
        [
          "Problem and solution",
          "Why is urban loneliness increasing, and what measures could address it?",
          "“Long commutes drain evening energy, so funding walkable neighbourhood hubs near housing helps rebuild daily contact.”",
          "Match each fix to a cause",
          "Develop one or two root causes in Body 1 and remedies that directly counter them in Body 2.",
          null,
          {
            marks: [
              ["Long commutes drain evening energy", "cue"],
              ["funding walkable neighbourhood hubs", "answer"]
            ]
          }
        ],
        [
          "Advantages outweigh disadvantages",
          "Remote work is expanding. Do the advantages outweigh the disadvantages?",
          "“Although working from home can blur office boundaries, the daily time saved from commuting far outweighs that drawback.”",
          "Declare which side wins",
          "Make an explicit comparative judgement showing which side matters more, not a neutral 50/50 list.",
          null,
          {
            marks: [
              ["Although", "cue"],
              ["far outweighs that drawback", "answer"]
            ]
          }
        ],
        [
          "Two-part questions",
          "Why do people keep old possessions, and is this positive or negative?",
          "“People hold onto worn objects for emotional continuity, yet the habit turns unhelpful once storage crowds out daily life.”",
          "One body paragraph per question",
          "Signal both answers briefly in the intro, then give Question 1 and Question 2 equal weight.",
          null,
          {
            marks: [
              ["for emotional continuity", "answer"],
              ["yet", "cue"],
              ["turns unhelpful once storage crowds out daily life", "answer"]
            ]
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
          "Ask an unknown manager or company for a two-day extension.",
          "“Dear Sir or Madam, I am writing to enquire whether it would be possible to extend the deadline by two days.”",
          "Formal tone · Yours faithfully",
          "State your purpose immediately, avoid contractions, and close with “Yours faithfully” without a name.",
          null,
          {
            marks: [
              ["Dear Sir or Madam", "cue"],
              ["I am writing to enquire", "answer"]
            ]
          }
        ],
        [
          "Semi-formal letter",
          "Write to a landlord or manager about a broken heater.",
          "“Dear Ms Patel, I am writing regarding the heating in Flat 4B, which has not worked reliably since Monday evening.”",
          "Polite & direct · Yours sincerely",
          "Pair a named professional greeting with “Yours sincerely”, and give each prompt bullet equal weight.",
          null,
          {
            marks: [
              ["Dear Ms Patel", "cue"],
              ["regarding the heating in Flat 4B", "answer"]
            ]
          }
        ],
        [
          "Informal letter",
          "Ask a close friend if you can keep a borrowed book a few extra days.",
          "“Hi Sam, I hope your week’s going well! I’m really sorry I haven’t returned your book yet. Could I keep it until Friday?”",
          "Warm & natural · See you soon",
          "Use everyday contractions and warmth instead of stiff business phrases while covering every bullet.",
          null,
          {
            marks: [
              ["Hi Sam", "cue"],
              ["I’m really sorry", "answer"],
              ["Could I keep it until Friday?", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "General Training Task 2 uses the exact same Band criteria and 250-word structure as Academic Task 2, with topics drawn from everyday life, work and community.",
      [
        [
          "Opinion and discussion",
          "Do flexible working hours benefit families? To what extent do you agree?",
          "“Flexible schedules help parents stay in full-time work because they can match school pick-up times without cutting total output.”",
          "Concrete everyday mechanism",
          "Explain one realistic real-life mechanism instead of leaning on memorised clichés or fake statistics.",
          null,
          {
            marks: [
              ["because", "cue"],
              ["match school pick-up times without cutting total output", "answer"]
            ]
          }
        ],
        [
          "Problem and solution",
          "Why are local high-street shops closing, and how can towns help?",
          "“High rents and next-day delivery draw shoppers online, so lower business rates and weekend markets give locals a reason to visit.”",
          "Causes paired with remedies",
          "Ensure every practical solution in Body 2 directly resolves a specific cause explained in Body 1.",
          null,
          {
            marks: [
              ["High rents and next-day delivery", "cue"],
              ["lower business rates and weekend markets", "answer"]
            ]
          }
        ],
        [
          "Advantages outweigh disadvantages",
          "Adults taking evening courses online · Do the advantages outweigh the drawbacks?",
          "“While screen fatigue can make evening study tiring, learning without a commute clearly outweighs that drawback for working adults.”",
          "Clear comparative verdict",
          "Acknowledge the downside honestly, then state explicitly why the stronger side carries more weight.",
          null,
          {
            marks: [
              ["While", "cue"],
              ["clearly outweighs that drawback", "answer"]
            ]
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
          "Where do you usually go to relax?",
          "“There’s a little park just behind my flat.”",
          "A specific place in line one",
          "Answer directly right away instead of repeating the question or using rehearsed filler.",
          ["s1", 0, 1],
          {
            marks: [
              ["There’s a little park just behind my flat", "answer"]
            ]
          }
        ],
        [
          "Extending an answer",
          "What do you do there?",
          "“I like to sit by the pond after work, especially when it’s quiet.”",
          "One concrete personal habit",
          "Add one specific detail (when, where, why) and stop cleanly after two or three sentences.",
          ["s1", 2, 2],
          {
            marks: [
              ["sit by the pond after work", "answer"],
              ["especially when it’s quiet", "cue"]
            ]
          }
        ]
      ]
    ],
    [
      "You have one minute to prepare with pencil and paper, then one to two minutes to speak uninterrupted. Use keywords to carry a clear story.",
      [
        [
          "Cue card notes",
          "Describe a skill you learned from another person.",
          "Last winter · brother · bread · too much flour · stretch test · Sundays now",
          "A four-beat keyword arc",
          "Jot 4-6 keywords instead of full sentences so you can look up and speak naturally.",
          ["longturn", 0, 1],
          {
            marks: [
              ["too much flour", "cue"],
              ["stretch test", "answer"],
              ["Sundays now", "cue"]
            ]
          }
        ],
        [
          "Developing the story",
          "How did he teach you?",
          "“He tore off a tiny piece and stretched it between his fingers until you could almost see through it. Mine broke straight away.”",
          "One vivid turning point",
          "Slow down on one concrete mistake and demonstration to fill two full minutes naturally.",
          ["longturn", 5, 6],
          {
            marks: [
              ["stretched it between his fingers", "answer"],
              ["Mine broke straight away", "cue"]
            ]
          }
        ],
        [
          "Closing in the present",
          "How do you feel about this skill now?",
          "“Now I make a loaf nearly every Sunday. My brother still comes over for coffee, but these days it’s my kitchen that smells of bread.”",
          "Bring the story to today",
          "Shift smoothly from past tense to present habits until the examiner says “Thank you”.",
          ["longturn", 8, 9],
          {
            marks: [
              ["Now", "cue"],
              ["these days it’s my kitchen that smells of bread", "answer"]
            ]
          }
        ]
      ]
    ],
    [
      "For four to five minutes the examiner opens wider social questions linked to Part 2. Zoom out from your personal life to people in general.",
      [
        [
          "Position and example",
          "Should schools spend more time teaching practical skills?",
          "“On balance, yes. Learning to cook, for instance, can make a real difference when students first leave home.”",
          "Clear stance plus real example",
          "Zoom out from yourself to people in general and ground your view in one concrete example.",
          ["s3", 0, 1],
          {
            marks: [
              ["On balance, yes", "answer"],
              ["for instance", "cue"],
              ["when students first leave home", "answer"]
            ]
          }
        ],
        [
          "Qualifying with nuance",
          "What could make teaching practical skills difficult?",
          "“That said, schools would need the right equipment, and that can be expensive.”",
          "Weigh a real-world trade-off",
          "Use signposts like “That said” to show balanced thinking without losing your main stance.",
          ["s3", 2, 2],
          {
            marks: [
              ["That said", "cue"],
              ["need the right equipment", "answer"]
            ]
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
