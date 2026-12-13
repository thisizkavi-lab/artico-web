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
    "4 recordings",
    "40 questions",
    "You hear each recording once in the test. The questions follow the order of the recording. You’ll listen for details, follow directions and work out what speakers mean.",
    "Each part has ten questions. Read ahead in the pauses, check the word limit and keep moving if you miss an answer. Each correct response earns one mark. Incorrect spelling can cost you the mark."
  ],
  "reading": [
    "60 minutes",
    "3 passages",
    "40 questions",
    "You’ll read three long texts written for a general audience. Some questions check details, others ask how ideas fit together or what the writer believes.",
    "Use the hour for reading, answering and checking. There is no extra transfer time. Each correct response earns one mark. Question types can appear in any passage."
  ],
  "general": [
    "60 minutes",
    "3 sections",
    "40 questions",
    "You’ll move from everyday notices to workplace documents, then read a longer text on a general topic. Each section asks you to find and interpret information.",
    "Include checking in the hour. Each correct response earns one mark. Read the word limit before copying words from a text."
  ],
  "writing": [
    "60 minutes",
    "2 tasks",
    "150 + 250 words",
    "First, summarise visual information in a report. Then develop an argument in an essay. Aim to spend about 20 minutes on Task 1 and 40 on Task 2.",
    "Task 2 carries twice as much weight. Examiners consider how you answer the task, organise ideas, use vocabulary and control grammar. The word counts are minimums."
  ],
  "letter": [
    "60 minutes",
    "2 tasks",
    "150 + 250 words",
    "Write a letter for a specific reader, then an essay on a general issue. Plan about 20 minutes for the letter and 40 for the essay.",
    "Task 2 carries twice as much weight. Examiners look for a clear purpose, linked ideas, appropriate language and control of grammar. The word counts are minimums."
  ],
  "speaking": [
    "11-14 minutes",
    "3 parts",
    "1 examiner",
    "The examiner starts with familiar questions, gives you a topic to speak about on your own and then opens a wider discussion. Watch a candidate first or take their seat in Practice.",
    "Examiners listen throughout for fluency and coherence, vocabulary, grammatical range and accuracy, and pronunciation. Each area has equal weight. There is no separate mark for each answer."
  ]
}

export const REF_PART_INTROS = {
  "listening": [
    [
      "Two people arrange something in everyday life. It might be a booking, an enquiry or a change to a plan. Expect names, dates and details that can change mid-conversation.",
      [
        [
          "Form completion",
          "Predict what goes in the gap",
          "Class day   _____",
          "“Tuesday would be great. Oh, actually, I’ve got a late shift that day. Could we make it Thursday instead?”",
          "Thursday",
          "“Actually” signals a change. Keep listening until the speaker settles on a day.",
          [
            "booking",
            3,
            5
          ]
        ],
        [
          "Spelling and numbers",
          "Listen in small groups",
          "Surname   _____",
          "“It’s Hayes. H A Y E S.”",
          "Hayes",
          "Count the five letters. The E is easy to miss when you hear the whole name.",
          [
            "booking",
            7,
            12
          ]
        ],
        [
          "Multiple choice",
          "Listen for a reason",
          "Why did he change the day?",
          "“Oh, actually, I’ve got a late shift that day.”",
          "He has to work late.",
          "The question can use different words. A late shift means he has to work late.",
          [
            "booking",
            4,
            4
          ]
        ]
      ]
    ],
    [
      "One person gives information in a social setting. You might hear a tour guide, a welcome speech or an announcement. Look for landmarks, changes in direction and conditions.",
      [
        [
          "Map labelling",
          "Find your starting point",
          "Where does the walk begin?",
          "“We’re just inside the south gate.”",
          "The south gate",
          "Put a finger on the gate before you hear the next direction.",
          [
            "map",
            0,
            0
          ]
        ],
        [
          "Matching",
          "Pair a place with a feature",
          "Which building comes just beyond the café?",
          "“The first building after the café is the studio.”",
          "The studio",
          "“After” tells you to keep moving. The café marks the route.",
          [
            "map",
            3,
            3
          ]
        ],
        [
          "Multiple choice",
          "Identify the stopping point",
          "Should you stop beside the lake?",
          "“If you reach the lake, you’ve gone too far.”",
          "No. Stop before the lake.",
          "The speaker mentions the lake as a warning.",
          [
            "map",
            4,
            4
          ]
        ]
      ]
    ],
    [
      "Two or more speakers discuss an academic task. A student might suggest one approach, question it and finally agree to another. Track who agrees with what.",
      [
        [
          "Multiple choice",
          "Separate a goal from a limit",
          "What is the minimum number of replies?",
          "One student hopes for fifty. Their tutor asks for at least thirty.",
          "30",
          "“At least” sets a minimum. Fifty is a personal target.",
          [
            "survey",
            0,
            2
          ]
        ],
        [
          "Matching",
          "Keep track of the speakers",
          "Who agrees to print copies?",
          "Two students are choosing how to find participants.",
          "Ben",
          "Listen for his response to Maya’s suggestion, then connect the action to the speaker.",
          [
            "survey",
            3,
            5
          ]
        ]
      ]
    ],
    [
      "You hear one speaker explaining an academic subject. The notes often follow the lecturer’s structure. Read the headings before you listen for missing words.",
      [
        [
          "Note completion",
          "Predict the missing noun",
          "Leaves cool the pavement by casting _____.",
          "“The first” introduces the effect of leaves blocking sunlight.",
          "shade",
          "The verb “casting” suggests a noun. Copy the exact word from the recording.",
          [
            "trees",
            0,
            1
          ]
        ],
        [
          "Sentence completion",
          "Follow a process",
          "Evaporation removes _____ from the air.",
          "The lecturer moves to a second cooling mechanism.",
          "heat",
          "“Removes” restates the speaker’s description of taking heat away.",
          [
            "trees",
            2,
            4
          ]
        ]
      ]
    ]
  ],
  "reading": [
    [
      "Begin with the title and skim for the subject of each paragraph. For a factual claim you need evidence for every part, including quantities and dates.",
      [
        [
          "True, False, Not Given",
          "Test the entire claim",
          "All visits took place soon after sunset.",
          "“Most of the visits took place in the first two hours after sunset, although a few insects remained active until dawn.”",
          "False",
          "“Most” plus later activity contradicts “all”."
        ],
        [
          "Missing information",
          "Recognise a gap",
          "The team worked in three countries.",
          "“They fitted infrared cameras to six trees.”",
          "Not Given",
          "The number of trees tells you nothing about the number of countries."
        ]
      ]
    ],
    [
      "Longer texts can move between methods, examples and results. Find the job each paragraph does before choosing a heading.",
      [
        [
          "Matching headings",
          "Read beyond the first example",
          "What is the main point?",
          "“First, the team lowered a sensor into the ice. They then used the echoes to calculate its depth.”",
          "A method for measuring ice",
          "The sensor is a tool. The purpose of both sentences is to describe a measurement."
        ],
        [
          "Matching information",
          "Look for one detail",
          "Which paragraph explains how depth was measured?",
          "“A sensor under the ice recorded the echoes.”",
          "The paragraph about the sensor",
          "Here one detail is enough. A heading, by contrast, has to fit the entire paragraph."
        ]
      ]
    ],
    [
      "In an argument, the author may quote a view and then disagree with it. Identify who is speaking before you decide whether the writer supports a statement.",
      [
        [
          "Yes, No, Not Given",
          "Find the writer’s position",
          "The writer thinks a park should be finished before it opens.",
          "“Some planners want a finished design. I would leave space for residents to shape it.”",
          "No",
          "The first sentence describes the planners. “I would” signals the writer’s position."
        ],
        [
          "Summary completion",
          "Check the grammar of a gap",
          "Leave space for _____ to shape the park.",
          "“I would leave space for residents to shape it.”",
          "residents",
          "The sentence needs a person or group. Copy the plural form from the text."
        ]
      ]
    ]
  ],
  "general": [
    [
      "Short notices, timetables and advertisements solve everyday problems. Identify which notice applies before reading the conditions.",
      [
        [
          "Matching details",
          "Look for a restriction",
          "Where can a visitor borrow equipment?",
          "A · Bring your own tools.   B · Tools are available to borrow at reception.",
          "Notice B",
          "The same noun occurs twice. The verb tells you where borrowing is possible."
        ],
        [
          "True, False, Not Given",
          "Check a condition",
          "Visitors must pay a deposit.",
          "Tools are available to borrow at reception.",
          "Not Given",
          "The notice says nothing about payment."
        ]
      ]
    ],
    [
      "Read workplace instructions as a sequence of actions. Check who is responsible, when a rule applies and how many words you may copy.",
      [
        [
          "Note completion",
          "Identify the exact word",
          "Collect a _____ before your shift.",
          "“All staff must pick up a badge before starting work.”",
          "badge",
          "“Pick up” means “collect”. The article is already printed."
        ],
        [
          "Short answers",
          "Find the right person",
          "Who approves requests?",
          "“Send requests to the assistant for approval by the manager.”",
          "the manager",
          "The assistant receives the request. The manager makes the decision."
        ]
      ]
    ]
  ],
  "writing": [
    [
      "Describe a chart, table, map or process in at least 150 words. Choose significant features, group details and support comparisons with accurate figures.",
      [
        [
          "Charts and tables",
          "Choose the main comparison",
          "What changed most clearly?",
          "Car travel fell from 60% to 26%. Train travel rose from 20% to 55%.",
          "Rail overtook the car.",
          "Use the overview to show the change in ranking. Save the detailed figures for a body paragraph."
        ],
        [
          "Maps and processes",
          "Choose an organising principle",
          "How would you group these changes?",
          "Two fields became housing. A new road linked the houses to the town.",
          "Describe land use, then access.",
          "For maps, group related changes. For a process, follow the stages in order."
        ]
      ]
    ],
    [
      "Write an essay of at least 250 words. Identify every instruction, decide what you think and develop each main idea with a reason and a specific example.",
      [
        [
          "Opinion",
          "State the extent of agreement",
          "Should public transport be free for everyone?",
          "“To what extent do you agree or disagree?”",
          "A qualified position works.",
          "You can support reduced fares for some groups and explain why universal free travel would be difficult."
        ],
        [
          "Discussion",
          "Cover both views",
          "Some people favour exams. Others prefer coursework.",
          "“Discuss both views and give your own opinion.”",
          "There are three things to do.",
          "Explain the case for each view and make your own judgement clear."
        ]
      ]
    ]
  ],
  "letter": [
    [
      "Write at least 150 words. Work out your relationship with the reader, state the reason for writing and address all three points in the task.",
      [
        [
          "Formal letter",
          "Choose the right tone",
          "Ask a manager for more time.",
          "You have never met the manager.",
          "“Would it be possible to extend the deadline?”",
          "A polite, specific request suits a professional relationship."
        ],
        [
          "Personal letter",
          "Write to someone you know",
          "Ask a friend for more time.",
          "You borrowed a book last week.",
          "“Could I keep it until Friday?”",
          "Both forms are grammatical. The relationship changes the tone."
        ]
      ]
    ]
  ],
  "speaking": [
    [
      "The examiner checks your identity, then asks about familiar topics for four to five minutes. Answer the question directly and add a detail from your own life.",
      [
        [
          "Personal questions",
          "Start with the answer",
          "Where do you usually go to relax?",
          "“There’s a little park just behind my flat.”",
          "A place and a detail",
          "This sounds specific without a long introduction.",
          [
            "s1",
            0,
            1
          ]
        ],
        [
          "Extending an answer",
          "Add something only you know",
          "What do you do there?",
          "“I like to sit by the pond after work.”",
          "A small routine",
          "The listener can picture the scene. Compare the two candidates in the room.",
          [
            "s1",
            2,
            2
          ]
        ]
      ]
    ],
    [
      "You have one minute to prepare, then one to two minutes to speak. The examiner may finish with a brief question or two. This part takes three to four minutes.",
      [
        [
          "Cue card",
          "Plan a story in keywords",
          "Describe a skill you learned from another person.",
          "Last winter · brother · bread · too much flour · Sundays",
          "A sequence you can follow",
          "During the minute, jot down prompts. Write just enough to recall what happened.",
          [
            "longturn",
            0,
            1
          ]
        ],
        [
          "Developing the story",
          "Zoom in on one moment",
          "How did he teach you?",
          "“He tore off a tiny piece and stretched it between his fingers…”",
          "A concrete demonstration",
          "A physical detail helps you sustain a longer turn without repeating the topic.",
          [
            "longturn",
            5,
            6
          ]
        ]
      ]
    ],
    [
      "For four to five minutes the examiner asks broader questions related to Part 2. Explain a position, compare possibilities and consider what might change.",
      [
        [
          "Giving reasons",
          "Connect a claim to an example",
          "Should schools teach practical skills?",
          "“Learning to cook … can make a real difference when students first leave home.”",
          "Explain who benefits and why.",
          "The example gives the listener a way to judge the argument.",
          [
            "s3",
            0,
            1
          ]
        ],
        [
          "Considering limits",
          "Qualify your opinion",
          "What could make this difficult?",
          "“That said, schools would need the right equipment…”",
          "A practical limitation",
          "That said signals a qualification while keeping the original position.",
          [
            "s3",
            2,
            2
          ]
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
        "Complete a pottery booking form and compare possible answers.",
        "Form completion and multiple choice",
        "Photography classes"
      ],
      [
        "A talk in a public place",
        "Trace the guide’s directions on a map of a sculpture garden.",
        "Notes, map labelling and short answers",
        "Linton Gardens"
      ],
      [
        "An academic discussion",
        "Track what two students suggest, question and finally agree on.",
        "Multiple choice and matching",
        "A field study"
      ],
      [
        "An academic lecture",
        "Follow the structure of a lecture on trees and fill in the missing notes.",
        "Note completion",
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
        "Decide what the passage confirms, contradicts or leaves open.",
        "Identifying information and note completion",
        "Bringing back the eelgrass"
      ],
      [
        "Following the main idea",
        "Identify what each paragraph contributes to the whole text.",
        "Matching headings and completing sentences",
        "The making of a quiet carriage"
      ],
      [
        "Interpreting an argument",
        "Separate what a writer claims from the examples they use.",
        "Writer’s views, multiple choice and short answers",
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
        "Select the features that matter and compare them clearly."
      ],
      [
        "Developing an essay",
        "Move from a position to reasons, evidence and a conclusion."
      ]
    ]
  },
  "speaking": {
    "name": "Speaking",
    "imageKey": "skillSpeaking",
    "parts": [
      [
        "The interview",
        "Answer a question about your everyday life and add a personal detail."
      ],
      [
        "The long turn",
        "Turn one minute of notes into a sustained talk."
      ],
      [
        "The discussion",
        "Explore a wider question and support your point of view."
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
      [...info.parts[0].slice(0, 2), 'Matching and identifying information', 'A day at the coast'],
      ['Working with instructions', 'Complete staff notes using words from a workplace notice.', 'Workplace instructions and note completion', 'Starting work at the theatre'],
      info.parts[2],
    ]
  } else if (isGt && skill === 'writing') {
    parts = [
      ['Writing a letter', 'Choose the right tone for the reader and cover each point in the prompt.'],
      info.parts[1],
    ]
  }
  return { ...info, unit, parts }
}
