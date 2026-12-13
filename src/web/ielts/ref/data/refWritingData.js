// Worked examples, chart datasets, letters, essays, and prompts for Writing Tasks 1 & 2.
export const REF_WRITING_DATA = {
  "pc": [
    "#295ece",
    "#b05b24"
  ],
  "ug": {
    "study": {
      "title": "How people travelled to work",
      "units": "Share of commuters in Brookfield (%)",
      "labels": [
        "By car",
        "By train"
      ],
      "values": [
        [
          60,
          55,
          46,
          40,
          32,
          26
        ],
        [
          20,
          23,
          29,
          40,
          48,
          55
        ]
      ],
      "years": [
        2000,
        2004,
        2008,
        2012,
        2016,
        2020
      ]
    },
    "practice": {
      "title": "Visits to two local museums",
      "units": "Annual visitors (thousands)",
      "labels": [
        "Art museum",
        "History museum"
      ],
      "values": [
        [
          20,
          40,
          50,
          40,
          45,
          50
        ],
        [
          50,
          48,
          45,
          35,
          30,
          25
        ]
      ],
      "years": [
        2010,
        2012,
        2014,
        2016,
        2018,
        2020
      ]
    }
  },
  "BM": {
    "report": {
      "title": "Find the story in a graph",
      "intro": "Select a statement to see which points on the graph support it.",
      "sample": "From graph to report",
      "steps": [
        [
          "Overview",
          "Overall, travel by car became less common, while train travel grew in popularity.",
          "Follow each line from left to right. Both trends are clear without mentioning a single figure."
        ],
        [
          "Starting point",
          "In 2000, three times as many commuters travelled by car as by train (60% compared with 20%).",
          "Compare the two starting values. Dividing 60 by 20 gives you a ratio you can express in words."
        ],
        [
          "Turning point",
          "The two shares were equal at 40% in 2012. By 2020, rail led by 29 percentage points.",
          "From the crossing, look at the gap at the end. Subtract 26% from 55% to get 29 percentage points."
        ]
      ],
      "prompt": "The graph shows visits to two museums between 2010 and 2020. Summarise the main features and make comparisons where relevant.",
      "checks": [
        "Did you identify the main trends in an overview?",
        "Did you compare the museums directly?",
        "Did you use the correct years and units?"
      ],
      "excerpt": "Overall, attendance at the art museum increased despite a temporary decline. In contrast, visitor numbers at the history museum fell steadily, dropping from 50,000 to 25,000."
    },
    "comparison": {
      "title": "Compare two groups",
      "intro": "Each person gave one reason. Select an excerpt to compare the groups side by side.",
      "sample": "From survey to report",
      "steps": [
        [
          "Overview",
          "Students most often chose to cycle to save money, while workers were primarily motivated by health.",
          "Find the longest bar in each group. Start with the main difference between their priorities."
        ],
        [
          "Largest gap",
          "Half of workers cited health, twice the proportion of students who gave this reason.",
          "Read across one pair. The difference between 50% and 25% is the largest gap in this survey."
        ],
        [
          "Similarity",
          "Speed was equally important to the two groups, with one in five respondents in each choosing it.",
          "Two bars end at 20%. “One in five” gives you another way to express that share."
        ]
      ],
      "prompt": "The chart shows the main reason residents of two towns gave for visiting a library. Summarise the main features and make comparisons where relevant.",
      "checks": [
        "Did you identify the main reason in each town?",
        "Have you given figures for both towns?",
        "Do your comparisons describe shares of respondents accurately?"
      ],
      "excerpt": "Borrowing books was the most common reason for visiting the library in Oakfield, accounting for 45% of responses. In Milltown, an equal proportion of those surveyed used the library primarily for studying."
    },
    "letter": {
      "title": "Write for the person reading",
      "intro": "See how the same message changes when you write to a friend or to someone you have never met.",
      "sample": "Changing the tone",
      "steps": [
        [
          "Explain the delay",
          "I’m sorry I haven’t returned your camera yet.",
          "Use a direct apology with a friend. In a formal letter, identify the item so the reader can place the request."
        ],
        [
          "Give a reason",
          "I missed my train, so I’m still in York.",
          "A shared relationship allows a conversational explanation. A hire company needs the reason and the delay."
        ],
        [
          "Ask for extra time",
          "Would it be OK if I dropped it off on Monday?",
          "Both versions ask permission. “Could I extend…” makes the request precise for the business."
        ]
      ],
      "formal": [
        "I apologise for the delay in returning the camera I hired last week.",
        "I missed my train from York and will be back two days later than expected.",
        "Could I extend the hire period until Monday?"
      ],
      "scenario": "You borrowed a camera and cannot return it on time. Write to its owner.",
      "points": [
        "Apologise for the delay.",
        "Explain what happened.",
        "Suggest a new return date."
      ],
      "prompt": "You left a bag on a train. Write a letter to the railway company’s lost property office.",
      "tasks": [
        "Give details of the journey.",
        "Describe your bag and its contents.",
        "Explain how you would like to collect it."
      ],
      "checks": [
        "Did you cover all three points?",
        "Would the reader know what to do next?",
        "Do your greeting and closing suit someone you have never met?"
      ],
      "excerpt": "Dear Sir or Madam,\n\nI am writing to ask whether a small leather bag has been handed in. I left it on the 8.15 service from York to Leeds on Monday morning."
    },
    "essay": {
      "title": "Take an idea further",
      "intro": "Follow one idea from an opinion to a concrete example. Select a sentence to see what it adds.",
      "sample": "Inside a body paragraph",
      "scenario": "Some people think cities should make public transport free for everyone. To what extent do you agree or disagree?",
      "points": [
        "Who would benefit?",
        "How would it help them?",
        "What could that look like?"
      ],
      "steps": [
        [
          "Position",
          "Free public transport could widen access to work for people on low incomes.",
          "The writer takes one angle on the question. A reader now knows who might benefit and why it matters."
        ],
        [
          "Reason",
          "For someone on a modest wage, daily fares can consume a substantial share of their earnings.",
          "Explain the link between fares and the decision to accept work. This gives the argument a mechanism."
        ],
        [
          "Example",
          "For example, a part-time worker might turn down a short shift if the bus fare would cost an hour’s pay.",
          "A specific choice makes the cost tangible. No invented statistic or broad claim about every worker is needed."
        ]
      ],
      "prompt": "Some people believe that university students should study subjects outside their main field. Others think they should focus entirely on their chosen subject. Discuss both views and give your own opinion.",
      "checks": [
        "Did you explain both views?",
        "Can the reader identify your own position?",
        "Have you supported each main point with a reason or example?"
      ],
      "excerpt": "A broader education can help students use their specialist knowledge. An engineering student who takes a writing course, for example, may find it easier to explain a proposed design to a client."
    }
  }
}
