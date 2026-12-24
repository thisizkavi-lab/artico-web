// Verified Artico TOEIC Form 04 Reading bank (Q101-Q200). Zero em dashes.
import type { ToeicMockReadingSection } from '../mocks/index.ts'

export const MOCK_FORM_04_READING: ToeicMockReadingSection = {
  "part5": [
    {
      "id": "f04-q101",
      "family": "f04-p5-101-wordform-noun-evaluation",
      "number": 101,
      "part": 5,
      "sentence": "Before approving the lease renewal, Ms. Larson requested a comprehensive ------- of the Alderbrook Freight Co. warehouse facilities.",
      "correctKey": "B",
      "skill": "part5.word-form.noun-slot",
      "skillTag": "Noun Slot After Article and Adjective",
      "jaSkillTag": "冠詞＋形容詞の後ろの名詞スロット",
      "patternId": "p5.pos-noun-slot",
      "evidence": "a comprehensive ------- of",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "modifier",
          "label": "Time Phrase",
          "jaLabel": "時の修飾句",
          "text": "Before approving the lease renewal,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Ms. Larson"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "requested"
        },
        {
          "role": "object",
          "label": "Article + Adjective",
          "jaLabel": "冠詞＋形容詞",
          "text": "a comprehensive"
        },
        {
          "role": "blank",
          "label": "Head Noun Slot",
          "jaLabel": "中心名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Prepositional Phrase",
          "jaLabel": "前置詞句",
          "text": "of the Alderbrook Freight Co. warehouse facilities."
        }
      ],
      "l1Trap": "Learners often stop reading at \"comprehensive\" and pick another adjective (\"evaluative\") or past participle (\"evaluated\"), missing that \"a ... of\" requires a head noun.",
      "jaL1Trap": "形容詞 comprehensive の直後にさらに形容詞や過去分詞を置いてしまいがちですが、a comprehensive ___ of の枠組みには中心となる名詞 evaluation が必須です。",
      "l1TrapMarks": [
        [
          "\"evaluative\"",
          "trap"
        ],
        [
          "\"a ... of\"",
          "cue"
        ],
        [
          "head noun",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "形容詞や過去分詞",
          "trap"
        ],
        [
          "a comprehensive ___ of",
          "cue"
        ],
        [
          "名詞 evaluation",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "evaluate",
          "explain": "Wrong: Base verb \"evaluate\" cannot serve as the head noun between \"a comprehensive\" and \"of\".",
          "jaExplain": "誤り: 動詞原形 evaluate は a comprehensive ___ of の名詞位置に入れません。",
          "explainMarks": [
            [
              "Base verb \"evaluate\"",
              "trap"
            ],
            [
              "\"a comprehensive\" and \"of\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 evaluate",
              "trap"
            ],
            [
              "名詞位置",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "evaluation",
          "explain": "Correct: Singular noun \"evaluation\" completes the object phrase \"a comprehensive evaluation of\".",
          "jaExplain": "正解: 冠詞 a と形容詞 comprehensive の後ろに収まる名詞 evaluation が正解です。",
          "explainMarks": [
            [
              "Singular noun \"evaluation\"",
              "answer"
            ],
            [
              "\"a comprehensive evaluation of\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 evaluation",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "evaluative",
          "explain": "Wrong: Adjective \"evaluative\" leaves the noun phrase \"a comprehensive ... of\" without a head noun.",
          "jaExplain": "誤り: 形容詞 evaluative では中心となる名詞が欠落します。",
          "explainMarks": [
            [
              "Adjective \"evaluative\"",
              "trap"
            ],
            [
              "without a head noun",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 evaluative",
              "trap"
            ],
            [
              "名詞が欠落",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "evaluated",
          "explain": "Wrong: Past verb or participle \"evaluated\" cannot function as the noun before \"of\".",
          "jaExplain": "誤り: 過去形・過去分詞の evaluated は前置詞 of の前の名詞として機能しません。",
          "explainMarks": [
            [
              "\"evaluated\"",
              "trap"
            ],
            [
              "before \"of\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "evaluated",
              "trap"
            ],
            [
              "前置詞 of の前の名詞",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q102",
      "family": "f04-p5-102-wordform-adj-competitive",
      "number": 102,
      "part": 5,
      "sentence": "Redwood Energy Corp. introduced a modular battery line to stay relevant in an increasingly ------- utility storage market.",
      "correctKey": "D",
      "skill": "part5.word-form.adjective-slot",
      "skillTag": "Attributive Adjective After Adverb",
      "jaSkillTag": "副詞の後ろで名詞を修飾する形容詞",
      "patternId": "p5.pos-adj-slot",
      "evidence": "an increasingly ------- utility storage market",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Redwood Energy Corp."
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "introduced"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "a modular battery line"
        },
        {
          "role": "modifier",
          "label": "Purpose Phrase",
          "jaLabel": "目的の不定詞句",
          "text": "to stay relevant in an increasingly"
        },
        {
          "role": "blank",
          "label": "Adjective Slot",
          "jaLabel": "形容詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Head Noun Phrase",
          "jaLabel": "被修飾名詞句",
          "text": "utility storage market."
        }
      ],
      "l1Trap": "The adverb \"increasingly\" sometimes lures learners into choosing another adverb (\"competitively\"), overlooking that the blank modifies the noun phrase \"utility storage market\".",
      "jaL1Trap": "直前の副詞 increasingly に引かれて副詞 competitively を選びがちですが、空所は後ろの名詞句 utility storage market を修飾する形容詞位置です。",
      "l1TrapMarks": [
        [
          "\"increasingly\"",
          "cue"
        ],
        [
          "\"competitively\"",
          "trap"
        ],
        [
          "noun phrase \"utility storage market\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "副詞 increasingly",
          "cue"
        ],
        [
          "副詞 competitively",
          "trap"
        ],
        [
          "形容詞位置",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "compete",
          "explain": "Wrong: Base verb \"compete\" cannot modify the noun phrase \"utility storage market\".",
          "jaExplain": "誤り: 動詞 compete は名詞句 utility storage market を前から修飾できません。",
          "explainMarks": [
            [
              "Base verb \"compete\"",
              "trap"
            ],
            [
              "\"utility storage market\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 compete",
              "trap"
            ],
            [
              "名詞句 utility storage market",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "competition",
          "explain": "Wrong: Noun \"competition\" cannot be modified by the degree adverb \"increasingly\".",
          "jaExplain": "誤り: 名詞 competition は直前の程度副詞 increasingly による修飾を受けられません。",
          "explainMarks": [
            [
              "Noun \"competition\"",
              "trap"
            ],
            [
              "degree adverb \"increasingly\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 competition",
              "trap"
            ],
            [
              "程度副詞 increasingly",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "competitively",
          "explain": "Wrong: Adverb \"competitively\" cannot directly modify the noun phrase \"utility storage market\".",
          "jaExplain": "誤り: 副詞 competitively は名詞句を直接修飾できません。",
          "explainMarks": [
            [
              "Adverb \"competitively\"",
              "trap"
            ],
            [
              "directly modify the noun phrase",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 competitively",
              "trap"
            ],
            [
              "名詞句を直接修飾できません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "competitive",
          "explain": "Correct: Adjective \"competitive\" is modified by \"increasingly\" and describes \"utility storage market\".",
          "jaExplain": "正解: 副詞 increasingly の修飾を受け、後ろの名詞句を説明する形容詞 competitive が正解です。",
          "explainMarks": [
            [
              "Adjective \"competitive\"",
              "answer"
            ],
            [
              "\"increasingly\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 increasingly",
              "cue"
            ],
            [
              "形容詞 competitive",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q103",
      "family": "f04-p5-103-wordform-adv-extensively",
      "number": 103,
      "part": 5,
      "sentence": "Following feedback from hospital clinicians, Mr. Morales confirmed that the sterilization manual was ------- revised for the spring edition.",
      "correctKey": "A",
      "skill": "part5.word-form.adverb-modifying-participle",
      "skillTag": "Adverb Modifying Past Participle",
      "jaSkillTag": "過去分詞を修飾する副詞",
      "patternId": "p5.pos-adv-adj-participle",
      "evidence": "was ------- revised",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "modifier",
          "label": "Prepositional Phrase",
          "jaLabel": "前置詞句",
          "text": "Following feedback from hospital clinicians,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "Mr. Morales"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "confirmed"
        },
        {
          "role": "object",
          "label": "Noun Clause Subject + Aux",
          "jaLabel": "節の主語＋助動詞",
          "text": "that the sterilization manual was"
        },
        {
          "role": "blank",
          "label": "Degree Adverb Slot",
          "jaLabel": "程度副詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Past Participle + Modifier",
          "jaLabel": "過去分詞＋修飾句",
          "text": "revised for the spring edition."
        }
      ],
      "l1Trap": "Seeing \"was\" immediately before the blank makes learners reach for adjective \"extensive\", ignoring that past participle \"revised\" already completes the passive predicate.",
      "jaL1Trap": "直前の be 動詞 was だけを見て形容詞 extensive を選びがちですが、後ろに過去分詞 revised があるため、その間には副詞 extensively を挟みます。",
      "l1TrapMarks": [
        [
          "\"was\"",
          "cue"
        ],
        [
          "adjective \"extensive\"",
          "trap"
        ],
        [
          "past participle \"revised\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "was",
          "cue"
        ],
        [
          "形容詞 extensive",
          "trap"
        ],
        [
          "副詞 extensively",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "extensively",
          "explain": "Correct: Adverb \"extensively\" modifies the past participle \"revised\" inside the passive verb phrase \"was extensively revised\".",
          "jaExplain": "正解: 受動態 was ___ revised の間で過去分詞 revised を修飾する副詞 extensively が正解です。",
          "explainMarks": [
            [
              "Adverb \"extensively\"",
              "answer"
            ],
            [
              "\"was extensively revised\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞 revised を修飾",
              "cue"
            ],
            [
              "副詞 extensively",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "extensive",
          "explain": "Wrong: Adjective \"extensive\" cannot modify the past participle \"revised\".",
          "jaExplain": "誤り: 形容詞 extensive は過去分詞 revised を修飾できません。",
          "explainMarks": [
            [
              "Adjective \"extensive\"",
              "trap"
            ],
            [
              "past participle \"revised\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 extensive",
              "trap"
            ],
            [
              "過去分詞 revised",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "extension",
          "explain": "Wrong: Noun \"extension\" breaks the passive verb phrase \"was ... revised\".",
          "jaExplain": "誤り: 名詞 extension は受動態 was ___ revised の間に入れません。",
          "explainMarks": [
            [
              "Noun \"extension\"",
              "trap"
            ],
            [
              "\"was ... revised\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 extension",
              "trap"
            ],
            [
              "was ___ revised",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "extend",
          "explain": "Wrong: Base verb \"extend\" cannot appear between passive auxiliary \"was\" and participle \"revised\".",
          "jaExplain": "誤り: 動詞原形 extend は was と revised の間に配置できません。",
          "explainMarks": [
            [
              "Base verb \"extend\"",
              "trap"
            ],
            [
              "\"was\" and participle \"revised\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 extend",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q104",
      "family": "f04-p5-104-compound-noun-maintenance",
      "number": 104,
      "part": 5,
      "sentence": "Technicians at Brampton Millworks Ltd. must log every belt replacement on the digital equipment ------- calendar.",
      "correctKey": "C",
      "skill": "part5.word-form.compound-noun",
      "skillTag": "Compound Noun Modifier",
      "jaSkillTag": "複合名詞を作る名詞修飾語",
      "patternId": "p5.compound-noun",
      "evidence": "the digital equipment ------- calendar",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Technicians at Brampton Millworks Ltd."
        },
        {
          "role": "verb",
          "label": "Modal Verb",
          "jaLabel": "助動詞＋動詞",
          "text": "must log"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "every belt replacement"
        },
        {
          "role": "modifier",
          "label": "Preposition + Nouns",
          "jaLabel": "前置詞＋名詞",
          "text": "on the digital equipment"
        },
        {
          "role": "blank",
          "label": "Compound Noun Slot",
          "jaLabel": "複合名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Head Noun",
          "jaLabel": "中心名詞",
          "text": "calendar."
        }
      ],
      "l1Trap": "Because a word sits right before the noun \"calendar\", learners often pick adjective \"maintainable\" or participle \"maintained\", missing the fixed workplace compound \"equipment maintenance calendar\".",
      "jaL1Trap": "名詞 calendar の直前だからと形容詞 maintainable や過去分詞 maintained を選びがちですが、「保守点検カレンダー」という複合名詞を作る名詞 maintenance が正解です。",
      "l1TrapMarks": [
        [
          "\"maintainable\"",
          "trap"
        ],
        [
          "\"maintained\"",
          "trap"
        ],
        [
          "\"equipment maintenance calendar\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "形容詞 maintainable",
          "trap"
        ],
        [
          "過去分詞 maintained",
          "trap"
        ],
        [
          "名詞 maintenance",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "maintain",
          "explain": "Wrong: Verb \"maintain\" cannot modify the noun \"calendar\" inside a compound noun phrase.",
          "jaExplain": "誤り: 動詞 maintain は後ろの名詞 calendar を修飾して複合名詞を作れません。",
          "explainMarks": [
            [
              "Verb \"maintain\"",
              "trap"
            ],
            [
              "noun \"calendar\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 maintain",
              "trap"
            ],
            [
              "名詞 calendar",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "maintained",
          "explain": "Wrong: Participle \"maintained\" would imply the calendar itself is being maintained rather than scheduling equipment upkeep.",
          "jaExplain": "誤り: maintained calendar では「保守されたカレンダー」という意味になり文脈と合いません。",
          "explainMarks": [
            [
              "Participle \"maintained\"",
              "trap"
            ],
            [
              "scheduling equipment upkeep",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "maintained calendar",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "maintenance",
          "explain": "Correct: Noun \"maintenance\" forms the standard compound noun \"equipment maintenance calendar\".",
          "jaExplain": "正解: 「設備保守カレンダー (equipment maintenance calendar)」の複合名詞を作る名詞 maintenance が適切です。",
          "explainMarks": [
            [
              "Noun \"maintenance\"",
              "answer"
            ],
            [
              "\"equipment maintenance calendar\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "複合名詞",
              "cue"
            ],
            [
              "名詞 maintenance",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "maintainable",
          "explain": "Wrong: Adjective \"maintainable\" means capable of being sustained, which does not fit \"calendar\".",
          "jaExplain": "誤り: 形容詞 maintainable は「維持可能な」という意味で calendar の説明になりません。",
          "explainMarks": [
            [
              "Adjective \"maintainable\"",
              "trap"
            ],
            [
              "\"calendar\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 maintainable",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q105",
      "family": "f04-p5-105-sv-agreement-long-undergoes",
      "number": 105,
      "part": 5,
      "sentence": "The shipment of ceramic insulators inspected by three regional quality auditors always ------- final thermal testing at Cedarvale Ceramics Inc.",
      "correctKey": "A",
      "skill": "part5.sv-agreement.long-distance",
      "skillTag": "Long-Distance Subject-Verb Agreement",
      "jaSkillTag": "長い修飾語を隔てた主語と動詞の一致",
      "patternId": "p5.sv-agreement-long",
      "evidence": "The shipment ... always -------",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Singular Head Subject",
          "jaLabel": "単数主語",
          "text": "The shipment"
        },
        {
          "role": "modifier",
          "label": "Prepositional + Participial Modifier",
          "jaLabel": "長い後置修飾",
          "text": "of ceramic insulators inspected by three regional quality auditors"
        },
        {
          "role": "modifier",
          "label": "Frequency Adverb",
          "jaLabel": "頻度副詞",
          "text": "always"
        },
        {
          "role": "blank",
          "label": "Singular Main Verb",
          "jaLabel": "単数本動詞",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Object + Location",
          "jaLabel": "目的語＋場所",
          "text": "final thermal testing at Cedarvale Ceramics Inc."
        }
      ],
      "l1Trap": "Plural nouns \"insulators\" and \"auditors\" sit right before the blank and tempt learners to pick plural \"undergo\", hiding the singular head subject \"The shipment\".",
      "jaL1Trap": "空所直前の複数名詞 insulators や auditors に引きずられて複数形 undergo を選びがちですが、本当の主語は文頭の単数名詞 The shipment です。",
      "l1TrapMarks": [
        [
          "\"insulators\" and \"auditors\"",
          "trap"
        ],
        [
          "\"undergo\"",
          "trap"
        ],
        [
          "singular head subject \"The shipment\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "複数名詞 insulators や auditors",
          "trap"
        ],
        [
          "複数形 undergo",
          "trap"
        ],
        [
          "単数名詞 The shipment",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "undergoes",
          "explain": "Correct: Third-person singular present verb \"undergoes\" agrees with the singular subject \"The shipment\" and routine adverb \"always\".",
          "jaExplain": "正解: 文頭の単数主語 The shipment と習慣の副詞 always に一致する三人称単数現在 undergoes が正解です。",
          "explainMarks": [
            [
              "\"undergoes\"",
              "answer"
            ],
            [
              "singular subject \"The shipment\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語 The shipment",
              "cue"
            ],
            [
              "undergoes",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "undergo",
          "explain": "Wrong: Plural verb \"undergo\" agrees with \"auditors\" instead of the singular head subject \"The shipment\".",
          "jaExplain": "誤り: 複数動詞 undergo は直前の auditors につられた誤答で、単数主語 The shipment と数不一致です。",
          "explainMarks": [
            [
              "Plural verb \"undergo\"",
              "trap"
            ],
            [
              "singular head subject \"The shipment\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数動詞 undergo",
              "trap"
            ],
            [
              "単数主語 The shipment",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "undergoing",
          "explain": "Wrong: Present participle \"undergoing\" cannot act as the finite main verb without an auxiliary.",
          "jaExplain": "誤り: 現在分詞 undergoing だけでは助動詞がなく、文の本動詞になれません。",
          "explainMarks": [
            [
              "Present participle \"undergoing\"",
              "trap"
            ],
            [
              "finite main verb",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 undergoing",
              "trap"
            ],
            [
              "本動詞になれません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "undergone",
          "explain": "Wrong: Past participle \"undergone\" requires \"has\" or \"have\" to form a finite predicate.",
          "jaExplain": "誤り: 過去分詞 undergone は助動詞なしでは述語動詞になれません。",
          "explainMarks": [
            [
              "Past participle \"undergone\"",
              "trap"
            ],
            [
              "finite predicate",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞 undergone",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q106",
      "family": "f04-p5-106-passive-are-reviewed",
      "number": 106,
      "part": 5,
      "sentence": "Commercial warranty claims exceeding five hundred dollars ------- by a senior underwriting specialist before any account credit is approved.",
      "correctKey": "B",
      "skill": "part5.voice.active-vs-passive",
      "skillTag": "Passive Voice With Agent Phrase",
      "jaSkillTag": "by 動作主句を伴う受動態",
      "patternId": "p5.active-vs-passive",
      "evidence": "Commercial warranty claims ... ------- by a senior underwriting specialist",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Inanimate Subject",
          "jaLabel": "無生物主語",
          "text": "Commercial warranty claims exceeding five hundred dollars"
        },
        {
          "role": "blank",
          "label": "Passive Verb Slot",
          "jaLabel": "受動態動詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Agent Phrase",
          "jaLabel": "動作主の by 句",
          "text": "by a senior underwriting specialist"
        },
        {
          "role": "modifier",
          "label": "Time Clause",
          "jaLabel": "時の従属節",
          "text": "before any account credit is approved."
        }
      ],
      "l1Trap": "Seeing the plural subject \"claims\" without checking the missing direct object and the \"by\" agent phrase leads learners to pick active forms like \"are reviewing\" or \"have reviewed\".",
      "jaL1Trap": "無生物主語 warranty claims と直後の by a senior underwriting specialist を見落とすと、能動態の are reviewing や have reviewed を誤って選びがちです。",
      "l1TrapMarks": [
        [
          "\"by\" agent phrase",
          "cue"
        ],
        [
          "\"are reviewing\"",
          "trap"
        ],
        [
          "\"have reviewed\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "by a senior underwriting specialist",
          "cue"
        ],
        [
          "are reviewing や have reviewed",
          "trap"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "are reviewing",
          "explain": "Wrong: Active progressive \"are reviewing\" requires a human subject and a direct object, not \"by a senior underwriting specialist\".",
          "jaExplain": "誤り: 能動進行形 are reviewing では保証請求が自ら審査する意味になり、直後の by 句と矛盾します。",
          "explainMarks": [
            [
              "Active progressive \"are reviewing\"",
              "trap"
            ],
            [
              "\"by a senior underwriting specialist\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動進行形 are reviewing",
              "trap"
            ],
            [
              "by 句と矛盾",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "are reviewed",
          "explain": "Correct: Present passive \"are reviewed\" matches the inanimate subject \"claims\", the agent phrase \"by a senior underwriting specialist\", and the general policy context.",
          "jaExplain": "正解: 無生物主語 claims が「審査される」という一般規定を表す現在受動態 are reviewed が正解です。",
          "explainMarks": [
            [
              "Present passive \"are reviewed\"",
              "answer"
            ],
            [
              "\"by a senior underwriting specialist\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在受動態 are reviewed",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "have reviewed",
          "explain": "Wrong: Active present perfect \"have reviewed\" lacks a direct object and clashes with the passive agent \"by\".",
          "jaExplain": "誤り: 能動の現在完了 have reviewed は目的語がなく受動の by 句と不整合です。",
          "explainMarks": [
            [
              "Active present perfect \"have reviewed\"",
              "trap"
            ],
            [
              "passive agent \"by\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在完了 have reviewed",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "will review",
          "explain": "Wrong: Active future \"will review\" cannot pair with the inanimate subject \"warranty claims\" and agent \"by\".",
          "jaExplain": "誤り: 能動態 will review は「審査する側」の主語が必要であり、保証請求を主語にできません。",
          "explainMarks": [
            [
              "Active future \"will review\"",
              "trap"
            ],
            [
              "\"warranty claims\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動態 will review",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q107",
      "family": "f04-p5-107-finite-verb-finalized",
      "number": 107,
      "part": 5,
      "sentence": "Ms. Patel, after consulting with compliance officers from four branch offices, ------- the updated payroll verification guidelines yesterday.",
      "correctKey": "D",
      "skill": "part5.clause.finite-main-verb",
      "skillTag": "Finite Main Verb After Parenthetical Phrase",
      "jaSkillTag": "挿入句の後ろの定動詞（本動詞）",
      "patternId": "p5.finite-vs-nonfinite-clause",
      "evidence": "Ms. Patel, after consulting ..., ------- ... yesterday",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Ms. Patel,"
        },
        {
          "role": "modifier",
          "label": "Parenthetical Phrase",
          "jaLabel": "挿入修飾句",
          "text": "after consulting with compliance officers from four branch offices,"
        },
        {
          "role": "blank",
          "label": "Finite Main Verb",
          "jaLabel": "本動詞（過去形）",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object + Time",
          "jaLabel": "目的語＋時の副詞",
          "text": "the updated payroll verification guidelines yesterday."
        }
      ],
      "l1Trap": "The comma-enclosed modifier \"after consulting...\" distracts learners from noticing that the sentence still lacks a finite main verb, making participle \"finalizing\" look tempting.",
      "jaL1Trap": "コンマ内の挿入句 after consulting... に意識が向くと、文全体に本動詞がまだ存在しないことを見落とし、現在分詞 finalizing を選びやすくなります。",
      "l1TrapMarks": [
        [
          "\"after consulting...\"",
          "cue"
        ],
        [
          "finite main verb",
          "answer"
        ],
        [
          "\"finalizing\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "after consulting...",
          "cue"
        ],
        [
          "本動詞",
          "answer"
        ],
        [
          "現在分詞 finalizing",
          "trap"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "finalizing",
          "explain": "Wrong: Present participle \"finalizing\" leaves the main clause \"Ms. Patel ...\" without a finite main verb.",
          "jaExplain": "誤り: 現在分詞 finalizing では主語 Ms. Patel に対応する本動詞が欠けてしまいます。",
          "explainMarks": [
            [
              "Present participle \"finalizing\"",
              "trap"
            ],
            [
              "without a finite main verb",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 finalizing",
              "trap"
            ],
            [
              "本動詞が欠けて",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "finalization",
          "explain": "Wrong: Noun \"finalization\" supplies no verb for the subject \"Ms. Patel\".",
          "jaExplain": "誤り: 名詞 finalization では主語 Ms. Patel の述語動詞になりません。",
          "explainMarks": [
            [
              "Noun \"finalization\"",
              "trap"
            ],
            [
              "subject \"Ms. Patel\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 finalization",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "finalize",
          "explain": "Wrong: Base verb \"finalize\" fails both singular subject agreement and the past time marker \"yesterday\".",
          "jaExplain": "誤り: 原形 finalize は単数主語 Ms. Patel とも過去を表す yesterday とも一致しません。",
          "explainMarks": [
            [
              "Base verb \"finalize\"",
              "trap"
            ],
            [
              "\"yesterday\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "原形 finalize",
              "trap"
            ],
            [
              "yesterday",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "finalized",
          "explain": "Correct: Simple past finite verb \"finalized\" completes the main clause and matches \"yesterday\".",
          "jaExplain": "正解: 主語 Ms. Patel の本動詞となり、文末の yesterday とも一致する過去形 finalized が正解です。",
          "explainMarks": [
            [
              "Simple past finite verb \"finalized\"",
              "answer"
            ],
            [
              "\"yesterday\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "yesterday",
              "cue"
            ],
            [
              "過去形 finalized",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q108",
      "family": "f04-p5-108-tense-time-clause-certifies",
      "number": 108,
      "part": 5,
      "sentence": "Once the structural engineer ------- the reinforced concrete footings, the contractor will reopen the northbound commuter lanes.",
      "correctKey": "C",
      "skill": "part5.tense.time-clause-present",
      "skillTag": "Present Tense in Future Time Clause",
      "jaSkillTag": "時を表す副詞節での現在時制",
      "patternId": "p5.tense-time-clause",
      "evidence": "Once the structural engineer ------- ..., the contractor will reopen",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "connector",
          "label": "Time Conjunction",
          "jaLabel": "時の接続詞",
          "text": "Once"
        },
        {
          "role": "subject",
          "label": "Clause Subject",
          "jaLabel": "従属節の主語",
          "text": "the structural engineer"
        },
        {
          "role": "blank",
          "label": "Present Tense Verb",
          "jaLabel": "現在形動詞",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Clause Object",
          "jaLabel": "従属節の目的語",
          "text": "the reinforced concrete footings,"
        },
        {
          "role": "modifier",
          "label": "Future Main Clause",
          "jaLabel": "未来を表す主節",
          "text": "the contractor will reopen the northbound commuter lanes."
        }
      ],
      "l1Trap": "Because the main clause uses \"will reopen\", Japanese learners often translate \"認定したら\" with future \"will certify\", forgetting that time clauses with \"once\" use present simple for future actions.",
      "jaL1Trap": "主節に will reopen があるため「認定したら」を未来形 will certify にしがちですが、時を表す副詞節 (Once ...) 内では未来のことも現在形 certifies で表します。",
      "l1TrapMarks": [
        [
          "\"will reopen\"",
          "cue"
        ],
        [
          "\"will certify\"",
          "trap"
        ],
        [
          "present simple",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "will reopen",
          "cue"
        ],
        [
          "未来形 will certify",
          "trap"
        ],
        [
          "現在形 certifies",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "will certify",
          "explain": "Wrong: Future auxiliary \"will\" is not used inside an adverbial time clause introduced by \"Once\".",
          "jaExplain": "誤り: 時を表す接続詞 Once の節内では未来の will を用いません。",
          "explainMarks": [
            [
              "Future auxiliary \"will\"",
              "trap"
            ],
            [
              "\"Once\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "Once の節内",
              "cue"
            ],
            [
              "未来の will を用いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "certified",
          "explain": "Wrong: Simple past \"certified\" conflicts with the future main clause \"will reopen\".",
          "jaExplain": "誤り: 過去形 certified は主節の未来表現 will reopen と時制が噛み合いません。",
          "explainMarks": [
            [
              "Simple past \"certified\"",
              "trap"
            ],
            [
              "\"will reopen\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去形 certified",
              "trap"
            ],
            [
              "will reopen",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "certifies",
          "explain": "Correct: Present simple \"certifies\" agrees with singular \"the structural engineer\" to express a future condition inside a \"Once\" clause.",
          "jaExplain": "正解: 時の副詞節内で未来の完了条件を表し、単数主語に一致する現在形 certifies が正解です。",
          "explainMarks": [
            [
              "Present simple \"certifies\"",
              "answer"
            ],
            [
              "\"Once\" clause",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "時の副詞節内",
              "cue"
            ],
            [
              "現在形 certifies",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "certifying",
          "explain": "Wrong: Present participle \"certifying\" cannot serve as the finite verb after \"the structural engineer\".",
          "jaExplain": "誤り: 現在分詞 certifying は主語 the structural engineer の定動詞になれません。",
          "explainMarks": [
            [
              "Present participle \"certifying\"",
              "trap"
            ],
            [
              "finite verb",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 certifying",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q109",
      "family": "f04-p5-109-tense-perfect-has-expanded",
      "number": 109,
      "part": 5,
      "sentence": "Since relocating its assembly plant to Tacoma four years ago, Northgate Valve Co. ------- its annual export volume by nearly forty percent.",
      "correctKey": "C",
      "skill": "part5.tense.present-perfect-since",
      "skillTag": "Present Perfect With Since Clause",
      "jaSkillTag": "Since 句と呼応する現在完了形",
      "patternId": "p5.tense-perfect-aspect",
      "evidence": "Since relocating ... four years ago, Northgate Valve Co. -------",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "modifier",
          "label": "Since Time Phrase",
          "jaLabel": "起点を示す Since 句",
          "text": "Since relocating its assembly plant to Tacoma four years ago,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "Northgate Valve Co."
        },
        {
          "role": "blank",
          "label": "Present Perfect Verb",
          "jaLabel": "現在完了スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Object + Extent",
          "jaLabel": "目的語＋程度",
          "text": "its annual export volume by nearly forty percent."
        }
      ],
      "l1Trap": "Seeing \"four years ago\" tempts learners toward past progressive \"was expanding\", overlooking that \"Since\" connects that past starting point directly to the present.",
      "jaL1Trap": "four years ago に反応して過去進行形 was expanding を選びがちですが、文頭の Since は「4年前から現在までの継続・到達」を示すため現在完了形 has expanded が必須です。",
      "l1TrapMarks": [
        [
          "\"four years ago\"",
          "trap"
        ],
        [
          "\"Since\"",
          "cue"
        ],
        [
          "directly to the present",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "four years ago",
          "trap"
        ],
        [
          "Since",
          "cue"
        ],
        [
          "現在完了形 has expanded",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "is expanding",
          "explain": "Wrong: Present progressive \"is expanding\" cannot pair with a \"Since\" phrase spanning four years up to now.",
          "jaExplain": "誤り: 現在進行形 is expanding は「4年前から今に至る」期間を表す Since 句と呼応しません。",
          "explainMarks": [
            [
              "Present progressive \"is expanding\"",
              "trap"
            ],
            [
              "\"Since\" phrase",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在進行形 is expanding",
              "trap"
            ],
            [
              "Since 句",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "will expand",
          "explain": "Wrong: Future tense \"will expand\" conflicts with a completed increase measured since four years ago.",
          "jaExplain": "誤り: 未来形 will expand は過去起点の Since 句と矛盾します。",
          "explainMarks": [
            [
              "Future tense \"will expand\"",
              "trap"
            ],
            [
              "since four years ago",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "未来形 will expand",
              "trap"
            ],
            [
              "Since 句と矛盾",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "has expanded",
          "explain": "Correct: Present perfect \"has expanded\" links the past starting point (\"Since relocating ... four years ago\") to the present result.",
          "jaExplain": "正解: 4年前の移転から現在までの累計拡大を表す現在完了形 has expanded が正解です。",
          "explainMarks": [
            [
              "Present perfect \"has expanded\"",
              "answer"
            ],
            [
              "\"Since relocating ... four years ago\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在完了形 has expanded",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "was expanding",
          "explain": "Wrong: Past progressive \"was expanding\" describes an action in progress at a past moment, not a cumulative span up to the present.",
          "jaExplain": "誤り: 過去進行形 was expanding は過去の一時点の動作であり、Since 句の現在までの到達を表せません。",
          "explainMarks": [
            [
              "Past progressive \"was expanding\"",
              "trap"
            ],
            [
              "span up to the present",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去進行形 was expanding",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q110",
      "family": "f04-p5-110-participle-adj-encouraged",
      "number": 110,
      "part": 5,
      "sentence": "Shareholders appeared visibly ------- by the medical device maker's unexpected upward revision to its annual revenue forecast.",
      "correctKey": "A",
      "skill": "part5.participle.emotion-ed-vs-ing",
      "skillTag": "Participial Adjective (-ed vs. -ing)",
      "jaSkillTag": "感情を表す分詞形容詞 (-ed と -ing)",
      "patternId": "p5.participle-adj-ing-ed",
      "evidence": "Shareholders appeared visibly ------- by",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Human Subject",
          "jaLabel": "人を表す主語",
          "text": "Shareholders"
        },
        {
          "role": "verb",
          "label": "Linking Verb + Adverb",
          "jaLabel": "連結動詞＋副詞",
          "text": "appeared visibly"
        },
        {
          "role": "blank",
          "label": "Participial Adjective",
          "jaLabel": "分詞形容詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cause Phrase",
          "jaLabel": "原因を示す by 句",
          "text": "by the medical device maker's unexpected upward revision to its annual revenue forecast."
        }
      ],
      "l1Trap": "Japanese translates both \"encouraged\" and \"encouraging\" loosely with positive adjectives, so learners frequently pick \"encouraging\" even though human subject \"Shareholders\" + \"by\" requires past participle \"encouraged\".",
      "jaL1Trap": "日本語の「心強い・勇気づけられる」という感覚だけで encouraging を選びがちですが、主語が感情を受ける人間 (Shareholders) で後ろに原因の by 句があるため過去分詞 encouraged が正解です。",
      "l1TrapMarks": [
        [
          "\"encouraging\"",
          "trap"
        ],
        [
          "\"Shareholders\" + \"by\"",
          "cue"
        ],
        [
          "past participle \"encouraged\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "encouraging",
          "trap"
        ],
        [
          "Shareholders",
          "cue"
        ],
        [
          "過去分詞 encouraged",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "encouraged",
          "explain": "Correct: Past participial adjective \"encouraged\" describes how the human subject \"Shareholders\" felt in response to the upward revision.",
          "jaExplain": "正解: 株主が上方修正によって「勇気づけられた」状態を表す過去分詞形容詞 encouraged が正解です。",
          "explainMarks": [
            [
              "Past participial adjective \"encouraged\"",
              "answer"
            ],
            [
              "\"Shareholders\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞形容詞 encouraged",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "encouraging",
          "explain": "Wrong: Present participle \"encouraging\" describes the cause (the forecast), not the people experiencing the feeling.",
          "jaExplain": "誤り: 現在分詞 encouraging は「勇気づける側（業績予想など）」を修飾する語です。",
          "explainMarks": [
            [
              "Present participle \"encouraging\"",
              "trap"
            ],
            [
              "not the people",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 encouraging",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "encourage",
          "explain": "Wrong: Base verb \"encourage\" cannot serve as a subject complement after linking verb \"appeared\".",
          "jaExplain": "誤り: 動詞原形 encourage は連結動詞 appeared の補語になれません。",
          "explainMarks": [
            [
              "Base verb \"encourage\"",
              "trap"
            ],
            [
              "linking verb \"appeared\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 encourage",
              "trap"
            ],
            [
              "appeared",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "encouragement",
          "explain": "Wrong: Abstract noun \"encouragement\" cannot be modified by manner adverb \"visibly\" after \"appeared\".",
          "jaExplain": "誤り: 名詞 encouragement は副詞 visibly の後ろで補語として機能しません。",
          "explainMarks": [
            [
              "Abstract noun \"encouragement\"",
              "trap"
            ],
            [
              "\"visibly\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 encouragement",
              "trap"
            ],
            [
              "副詞 visibly",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q111",
      "family": "f04-p5-111-reduced-relative-submitted",
      "number": 111,
      "part": 5,
      "sentence": "Any supplier invoice ------- without an authorized purchase order number will be returned to the accounting department unpaid.",
      "correctKey": "B",
      "skill": "part5.participle.reduced-relative-passive",
      "skillTag": "Passive Reduced Relative Clause",
      "jaSkillTag": "関係代名詞省略の過去分詞後置修飾",
      "patternId": "p5.reduced-relative-clause",
      "evidence": "Any supplier invoice ------- without ... will be returned",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Head Subject",
          "jaLabel": "主語",
          "text": "Any supplier invoice"
        },
        {
          "role": "blank",
          "label": "Reduced Passive Participle",
          "jaLabel": "後置修飾の過去分詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Condition Phrase",
          "jaLabel": "条件の前置詞句",
          "text": "without an authorized purchase order number"
        },
        {
          "role": "verb",
          "label": "Main Passive Verb",
          "jaLabel": "本動詞（受動態）",
          "text": "will be returned"
        },
        {
          "role": "modifier",
          "label": "Destination + State",
          "jaLabel": "返送先と状態",
          "text": "to the accounting department unpaid."
        }
      ],
      "l1Trap": "Learners who stop scanning before \"will be returned\" often select finite verb \"submits\", missing that the blank is a passive post-modifier meaning \"that is submitted\".",
      "jaL1Trap": "後ろの本動詞 will be returned まで視線を送らずに動詞 submits を選びがちですが、空所は「提出された請求書 (that is submitted)」を表す過去分詞の後置修飾です。",
      "l1TrapMarks": [
        [
          "\"will be returned\"",
          "cue"
        ],
        [
          "finite verb \"submits\"",
          "trap"
        ],
        [
          "\"that is submitted\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "本動詞 will be returned",
          "cue"
        ],
        [
          "動詞 submits",
          "trap"
        ],
        [
          "過去分詞の後置修飾",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "submitting",
          "explain": "Wrong: Active participle \"submitting\" implies the invoice submits something else, whereas invoices are submitted.",
          "jaExplain": "誤り: 現在分詞 submitting では請求書が何かを提出する能動の意味になり不自然です。",
          "explainMarks": [
            [
              "Active participle \"submitting\"",
              "trap"
            ],
            [
              "invoices are submitted",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 submitting",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "submitted",
          "explain": "Correct: Past participle \"submitted\" reduces the passive clause \"that is submitted\" to modify \"Any supplier invoice\".",
          "jaExplain": "正解: that is submitted の省略形として直前の名詞を後置修飾する過去分詞 submitted が正解です。",
          "explainMarks": [
            [
              "Past participle \"submitted\"",
              "answer"
            ],
            [
              "\"that is submitted\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "that is submitted の省略形",
              "cue"
            ],
            [
              "過去分詞 submitted",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "submits",
          "explain": "Wrong: Finite verb \"submits\" creates two main verbs in one clause alongside \"will be returned\".",
          "jaExplain": "誤り: 定動詞 submits を入れると後ろの本動詞 will be returned と動詞が重複してしまいます。",
          "explainMarks": [
            [
              "Finite verb \"submits\"",
              "trap"
            ],
            [
              "\"will be returned\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "定動詞 submits",
              "trap"
            ],
            [
              "本動詞 will be returned",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "submission",
          "explain": "Wrong: Noun \"submission\" cannot modify \"invoice\" from behind without a preposition.",
          "jaExplain": "誤り: 名詞 submission を名詞 invoice の直後に並べることはできません。",
          "explainMarks": [
            [
              "Noun \"submission\"",
              "trap"
            ],
            [
              "\"invoice\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 submission",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q112",
      "family": "f04-p5-112-svoc-keep-accurate",
      "number": 112,
      "part": 5,
      "sentence": "Cloud inventory dashboards help regional store supervisors keep stock counts ------- even during peak seasonal promotions.",
      "correctKey": "D",
      "skill": "part5.clause.svoc-object-complement",
      "skillTag": "SVOC Object Complement (keep O + Adj)",
      "jaSkillTag": "第5文型 SVOC の補語 (keep O + 形容詞)",
      "patternId": "p5.svoc-causative-complement",
      "evidence": "keep stock counts -------",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Cloud inventory dashboards"
        },
        {
          "role": "verb",
          "label": "Verb + Infinitive",
          "jaLabel": "動詞＋原形不定詞",
          "text": "help regional store supervisors keep"
        },
        {
          "role": "object",
          "label": "Object of Keep",
          "jaLabel": "keep の目的語",
          "text": "stock counts"
        },
        {
          "role": "blank",
          "label": "Adjective Complement",
          "jaLabel": "目的格補語（形容詞）",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Concessive Phrase",
          "jaLabel": "譲歩の前置詞句",
          "text": "even during peak seasonal promotions."
        }
      ],
      "l1Trap": "Japanese translates \"keep stock counts accurate\" as \"在庫数を正確に保つ\", where \"正確に\" feels adverbial and lures learners into selecting \"accurately\" instead of adjective \"accurate\".",
      "jaL1Trap": "「在庫数を正確に保つ」という日本語訳の「正確に」に引かれて副詞 accurately を選びがちですが、keep + O + C の補語 C には目的語の状態を表す形容詞 accurate が必須です。",
      "l1TrapMarks": [
        [
          "\"accurately\"",
          "trap"
        ],
        [
          "adjective \"accurate\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "副詞 accurately",
          "trap"
        ],
        [
          "keep + O + C",
          "cue"
        ],
        [
          "形容詞 accurate",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "accurately",
          "explain": "Wrong: Adverb \"accurately\" cannot fill the object-complement slot describing the state of \"stock counts\" after \"keep\".",
          "jaExplain": "誤り: 副詞 accurately は keep + O + C の目的格補語になれません。",
          "explainMarks": [
            [
              "Adverb \"accurately\"",
              "trap"
            ],
            [
              "\"stock counts\" after \"keep\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 accurately",
              "trap"
            ],
            [
              "keep + O + C",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "accuracy",
          "explain": "Wrong: Abstract noun \"accuracy\" does not match the adjectival complement required by \"keep stock counts ...\".",
          "jaExplain": "誤り: 名詞 accuracy では「在庫数を正確な状態に保つ」という補語関係が成立しません。",
          "explainMarks": [
            [
              "Abstract noun \"accuracy\"",
              "trap"
            ],
            [
              "adjectival complement",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 accuracy",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "accuracies",
          "explain": "Wrong: Plural noun \"accuracies\" is ungrammatical as an object complement after \"keep stock counts\".",
          "jaExplain": "誤り: 複数名詞 accuracies は keep の目的格補語には不適です。",
          "explainMarks": [
            [
              "Plural noun \"accuracies\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数名詞 accuracies",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "accurate",
          "explain": "Correct: Adjective \"accurate\" serves as the object complement in \"keep + Object + Adjective\".",
          "jaExplain": "正解: keep O + 形容詞 の第5文型を完成させ「在庫数を正確に保つ」を作る形容詞 accurate が正解です。",
          "explainMarks": [
            [
              "Adjective \"accurate\"",
              "answer"
            ],
            [
              "\"keep + Object + Adjective\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "keep O + 形容詞",
              "cue"
            ],
            [
              "形容詞 accurate",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q113",
      "family": "f04-p5-113-prep-vs-conj-despite",
      "number": 113,
      "part": 5,
      "sentence": "------- temporary shortages of sheet aluminum last autumn, Oakridge Tooling Corp. fulfilled every aerospace delivery contract on time.",
      "correctKey": "A",
      "skill": "part5.connector.prep-vs-conj",
      "skillTag": "Preposition vs. Conjunction (Contrast)",
      "jaSkillTag": "前置詞と接続詞の識別（譲歩）",
      "patternId": "p5.prep-vs-conj",
      "evidence": "------- temporary shortages of sheet aluminum last autumn,",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "blank",
          "label": "Concessive Preposition",
          "jaLabel": "譲歩の前置詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Noun Phrase (No Verb)",
          "jaLabel": "動詞を含まない名詞句",
          "text": "temporary shortages of sheet aluminum last autumn,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "Oakridge Tooling Corp."
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "fulfilled"
        },
        {
          "role": "object",
          "label": "Object + Time",
          "jaLabel": "目的語＋修飾句",
          "text": "every aerospace delivery contract on time."
        }
      ],
      "l1Trap": "Both \"Despite\" and \"Although\" translate similarly into Japanese (\"〜にもかかわらず\"), so learners who rely on translation often miss that \"temporary shortages of sheet aluminum last autumn\" contains no finite verb.",
      "jaL1Trap": "Despite も Although も日本語では「〜にもかかわらず」と訳せるため意味だけでは区別できません。コンマ前が動詞のない名詞句であることから、前置詞 Despite が一択になります。",
      "l1TrapMarks": [
        [
          "\"Despite\" and \"Although\"",
          "cue"
        ],
        [
          "no finite verb",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "Despite も Although も",
          "trap"
        ],
        [
          "動詞のない名詞句",
          "cue"
        ],
        [
          "前置詞 Despite",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "Despite",
          "explain": "Correct: Preposition \"Despite\" properly takes the noun phrase \"temporary shortages of sheet aluminum last autumn\".",
          "jaExplain": "正解: 動詞を含まない名詞句を目的語に取れる譲歩の前置詞 Despite が正解です。",
          "explainMarks": [
            [
              "Preposition \"Despite\"",
              "answer"
            ],
            [
              "noun phrase",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞を含まない名詞句",
              "cue"
            ],
            [
              "前置詞 Despite",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Although",
          "explain": "Wrong: Subordinating conjunction \"Although\" requires a subject and finite verb, which the opening phrase lacks.",
          "jaExplain": "誤り: 接続詞 Although は後ろに S + V の節を必要とします。",
          "explainMarks": [
            [
              "Subordinating conjunction \"Although\"",
              "trap"
            ],
            [
              "subject and finite verb",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 Although",
              "trap"
            ],
            [
              "S + V の節",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Whereas",
          "explain": "Wrong: Conjunction \"Whereas\" requires a full clause with a verb rather than a bare noun phrase.",
          "jaExplain": "誤り: 接続詞 Whereas も後ろに節が必要であり、名詞句の前には置けません。",
          "explainMarks": [
            [
              "Conjunction \"Whereas\"",
              "trap"
            ],
            [
              "full clause",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 Whereas",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Unless",
          "explain": "Wrong: Conditional conjunction \"Unless\" requires a clause and fails both structure and concessive meaning.",
          "jaExplain": "誤り: 接続詞 Unless は後ろに節を要するうえ「〜でない限り」となり意味も合いません。",
          "explainMarks": [
            [
              "Conditional conjunction \"Unless\"",
              "trap"
            ],
            [
              "requires a clause",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 Unless",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q114",
      "family": "f04-p5-114-conjunctive-adverb-however",
      "number": 114,
      "part": 5,
      "sentence": "The downtown flagship showroom will close at 5:00 P.M. for annual stocktaking; -------, the online customer support desk will stay open until midnight.",
      "correctKey": "C",
      "skill": "part5.connector.conjunctive-adverb",
      "skillTag": "Conjunctive Adverb After Semicolon",
      "jaSkillTag": "セミコロンとコンマに挟まれる接続副詞",
      "patternId": "p5.conjunctive-adverb",
      "evidence": "stocktaking; -------, the online customer support desk",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "First Independent Clause",
          "jaLabel": "第1独立節",
          "text": "The downtown flagship showroom will close at 5:00 P.M. for annual stocktaking;"
        },
        {
          "role": "blank",
          "label": "Conjunctive Adverb",
          "jaLabel": "接続副詞スロット",
          "text": "-------,"
        },
        {
          "role": "subject",
          "label": "Second Subject",
          "jaLabel": "第2節の主語",
          "text": "the online customer support desk"
        },
        {
          "role": "verb",
          "label": "Second Verb",
          "jaLabel": "第2節の動詞",
          "text": "will stay open until midnight."
        }
      ],
      "l1Trap": "Learners often treat \"although\" and \"however\" as interchangeable contrast words, missing the punctuation signal \"; -------,\" which permits only a conjunctive adverb.",
      "jaL1Trap": "although と however を意味だけで混同しがちですが、セミコロンとコンマに挟まれた \"; -------,\" の位置に入れるのは接続副詞 however だけです。",
      "l1TrapMarks": [
        [
          "\"although\" and \"however\"",
          "trap"
        ],
        [
          "\"; -------,\"",
          "cue"
        ],
        [
          "conjunctive adverb",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "although と however",
          "trap"
        ],
        [
          "\"; -------,\"",
          "cue"
        ],
        [
          "接続副詞 however",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "despite",
          "explain": "Wrong: Preposition \"despite\" must be followed directly by a noun phrase, not set off by a semicolon and comma.",
          "jaExplain": "誤り: 前置詞 despite はコンマで独立させて後ろに節を続けることができません。",
          "explainMarks": [
            [
              "Preposition \"despite\"",
              "trap"
            ],
            [
              "semicolon and comma",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 despite",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "although",
          "explain": "Wrong: Subordinating conjunction \"although\" is never followed immediately by a comma before its own clause.",
          "jaExplain": "誤り: 従属接続詞 although は直後にコンマを置いて副詞のように独立させられません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"although\"",
              "trap"
            ],
            [
              "immediately by a comma",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "従属接続詞 although",
              "trap"
            ],
            [
              "直後にコンマ",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "however",
          "explain": "Correct: Conjunctive adverb \"however\" fits cleanly between the semicolon and comma to contrast early store closure with midnight online support.",
          "jaExplain": "正解: セミコロンとコンマの間に入り、店舗の早じまいとオンライン窓口の深夜営業を対比する接続副詞 however が正解です。",
          "explainMarks": [
            [
              "Conjunctive adverb \"however\"",
              "answer"
            ],
            [
              "semicolon and comma",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "セミコロンとコンマの間",
              "cue"
            ],
            [
              "接続副詞 however",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "unless",
          "explain": "Wrong: Subordinating conjunction \"unless\" cannot stand between a semicolon and a comma.",
          "jaExplain": "誤り: 接続詞 unless はセミコロンとコンマの間に置けず、条件の意味も合いません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"unless\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 unless",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q115",
      "family": "f04-p5-115-pronoun-reflexive-himself",
      "number": 115,
      "part": 5,
      "sentence": "Because the audiovisual specialist was delayed by commuter rail repairs, Mr. Quinn calibrated the boardroom projector -------.",
      "correctKey": "B",
      "skill": "part5.pronoun.emphatic-reflexive",
      "skillTag": "Emphatic Reflexive Pronoun",
      "jaSkillTag": "強調用法の再帰代名詞",
      "patternId": "p5.pronoun-case-reflexive",
      "evidence": "Mr. Quinn calibrated the boardroom projector -------.",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "modifier",
          "label": "Reason Clause",
          "jaLabel": "理由の従属節",
          "text": "Because the audiovisual specialist was delayed by commuter rail repairs,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "Mr. Quinn"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "calibrated"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "the boardroom projector"
        },
        {
          "role": "blank",
          "label": "Emphatic Pronoun",
          "jaLabel": "強調の再帰代名詞",
          "text": "-------."
        }
      ],
      "l1Trap": "Because \"calibrated the boardroom projector\" already has a complete object, learners sometimes hesitate to add another pronoun or mistakenly pick object case \"him\" instead of emphatic \"himself\".",
      "jaL1Trap": "目的語 the boardroom projector がすでにあるため迷いやすいですが、主語 Mr. Quinn が「自ら・自分で」行ったことを文末で強調するときは再帰代名詞 himself を使います。",
      "l1TrapMarks": [
        [
          "complete object",
          "cue"
        ],
        [
          "\"him\"",
          "trap"
        ],
        [
          "emphatic \"himself\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "主語 Mr. Quinn",
          "cue"
        ],
        [
          "再帰代名詞 himself",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "him",
          "explain": "Wrong: Object pronoun \"him\" cannot follow a completed transitive clause to emphasize the subject.",
          "jaExplain": "誤り: 目的格 him はすでに目的語が揃った文の末尾で主語を強調できません。",
          "explainMarks": [
            [
              "Object pronoun \"him\"",
              "trap"
            ],
            [
              "emphasize the subject",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "目的格 him",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "himself",
          "explain": "Correct: Emphatic reflexive pronoun \"himself\" refers back to \"Mr. Quinn\" to mean personally without the technician's help.",
          "jaExplain": "正解: 主語 Mr. Quinn を受けて「自分で直接」と強調する再帰代名詞 himself が正解です。",
          "explainMarks": [
            [
              "Emphatic reflexive pronoun \"himself\"",
              "answer"
            ],
            [
              "\"Mr. Quinn\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語 Mr. Quinn",
              "cue"
            ],
            [
              "再帰代名詞 himself",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "his",
          "explain": "Wrong: Possessive \"his\" cannot stand alone at the end of the clause to indicate personal execution.",
          "jaExplain": "誤り: 所有格・所有代名詞の his は「自分で調整した」という強調を表せません。",
          "explainMarks": [
            [
              "Possessive \"his\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "his",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "he",
          "explain": "Wrong: Subject pronoun \"he\" cannot appear at clause end without a verb of its own.",
          "jaExplain": "誤り: 主格代名詞 he は動詞なしに文末へ置けません。",
          "explainMarks": [
            [
              "Subject pronoun \"he\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主格代名詞 he",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q116",
      "family": "f04-p5-116-relative-whose",
      "number": 116,
      "part": 5,
      "sentence": "The municipal review board awarded the coastal grant to an engineering firm ------- flood-barrier prototypes outperformed every rival design.",
      "correctKey": "D",
      "skill": "part5.relative.possessive-whose",
      "skillTag": "Possessive Relative Pronoun (whose)",
      "jaSkillTag": "所有格の関係代名詞 whose",
      "patternId": "p5.relative-whose-inwhich",
      "evidence": "an engineering firm ------- flood-barrier prototypes outperformed",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "The municipal review board"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "awarded"
        },
        {
          "role": "object",
          "label": "Object + Antecedent",
          "jaLabel": "目的語＋先行詞",
          "text": "the coastal grant to an engineering firm"
        },
        {
          "role": "blank",
          "label": "Possessive Relative",
          "jaLabel": "所有格関係代名詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Relative Clause",
          "jaLabel": "関係詞節",
          "text": "flood-barrier prototypes outperformed every rival design."
        }
      ],
      "l1Trap": "Seeing the non-human antecedent \"an engineering firm\" leads learners to pick \"which\", overlooking that \"flood-barrier prototypes outperformed every rival design\" is already a complete S-V-O clause needing a possessive determiner.",
      "jaL1Trap": "先行詞が企業 (an engineering firm) であるため反射的に which を選びがちですが、空所後に完全な文 (S+V+O) が続くため「その企業の〜」を表す所有格 whose が必須です。",
      "l1TrapMarks": [
        [
          "\"an engineering firm\"",
          "cue"
        ],
        [
          "\"which\"",
          "trap"
        ],
        [
          "possessive determiner",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "which",
          "trap"
        ],
        [
          "完全な文 (S+V+O)",
          "cue"
        ],
        [
          "所有格 whose",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "who",
          "explain": "Wrong: Subject relative \"who\" refers to people and leaves no possessive link to \"flood-barrier prototypes\".",
          "jaExplain": "誤り: 主格の who は人を受ける関係代名詞で、直後の名詞句を所有修飾できません。",
          "explainMarks": [
            [
              "Subject relative \"who\"",
              "trap"
            ],
            [
              "\"flood-barrier prototypes\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "主格の who",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "which",
          "explain": "Wrong: Relative \"which\" requires a missing subject or object inside the relative clause, but both slots are already filled.",
          "jaExplain": "誤り: which の後ろには主語か目的語の欠落が必要ですが、ここでは主語も目的語も揃っています。",
          "explainMarks": [
            [
              "Relative \"which\"",
              "trap"
            ],
            [
              "both slots are already filled",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "which",
              "trap"
            ],
            [
              "主語も目的語も揃っています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "whom",
          "explain": "Wrong: Object relative \"whom\" refers to people and cannot function as a possessive determiner before a noun.",
          "jaExplain": "誤り: 目的格の whom は人専用であり、名詞の前で所有格の働きをしません。",
          "explainMarks": [
            [
              "Object relative \"whom\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "目的格の whom",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "whose",
          "explain": "Correct: Possessive relative \"whose\" works for organizations and links \"an engineering firm\" to \"flood-barrier prototypes\".",
          "jaExplain": "正解: 企業など物・組織の先行詞にも使え、「その企業の試作品」とつなぐ所有格 whose が正解です。",
          "explainMarks": [
            [
              "Possessive relative \"whose\"",
              "answer"
            ],
            [
              "\"an engineering firm\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "所有格 whose",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q117",
      "family": "f04-p5-117-subjunctive-update",
      "number": 117,
      "part": 5,
      "sentence": "The aviation safety commission recommended that every regional carrier ------- its preflight cabin inspection logs before November.",
      "correctKey": "C",
      "skill": "part5.verb.mandative-subjunctive",
      "skillTag": "Mandative Subjunctive (recommend that + base verb)",
      "jaSkillTag": "提案・要求の仮定法現在 (recommend that + 動詞原形)",
      "patternId": "p5.mandative-subjunctive",
      "evidence": "recommended that every regional carrier -------",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "The aviation safety commission"
        },
        {
          "role": "verb",
          "label": "Mandative Verb",
          "jaLabel": "提案を表す動詞",
          "text": "recommended"
        },
        {
          "role": "connector",
          "label": "Subordinator",
          "jaLabel": "接続詞",
          "text": "that"
        },
        {
          "role": "subject",
          "label": "Singular Clause Subject",
          "jaLabel": "節の単数主語",
          "text": "every regional carrier"
        },
        {
          "role": "blank",
          "label": "Base Subjunctive Verb",
          "jaLabel": "仮定法現在の動詞原形",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Object + Deadline",
          "jaLabel": "目的語＋期限",
          "text": "its preflight cabin inspection logs before November."
        }
      ],
      "l1Trap": "Seeing singular \"every regional carrier\" and past verb \"recommended\" makes \"updates\" or \"updated\" look automatic, hiding the mandative subjunctive trigger \"recommended that\".",
      "jaL1Trap": "単数主語 every regional carrier や過去の recommended につられて updates・updated を選びがちですが、提案動詞 recommend that 節内は主語や時制に関わらず動詞原形 update を使います。",
      "l1TrapMarks": [
        [
          "\"updates\" or \"updated\"",
          "trap"
        ],
        [
          "mandative subjunctive",
          "answer"
        ],
        [
          "\"recommended that\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "updates・updated",
          "trap"
        ],
        [
          "recommend that",
          "cue"
        ],
        [
          "動詞原形 update",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "updates",
          "explain": "Wrong: Third-person singular \"updates\" violates the mandative subjunctive rule after \"recommended that\".",
          "jaExplain": "誤り: recommend that 節内の提案内容では三人称単数の -s を付けません。",
          "explainMarks": [
            [
              "\"updates\"",
              "trap"
            ],
            [
              "\"recommended that\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "recommend that 節内",
              "cue"
            ],
            [
              "三人称単数の -s を付けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "updated",
          "explain": "Wrong: Past tense \"updated\" reports a past fact rather than a recommended action after \"recommended that\".",
          "jaExplain": "誤り: 過去形 updated は主節時制への時制一致の罠であり、提案の that 節には不適です。",
          "explainMarks": [
            [
              "Past tense \"updated\"",
              "trap"
            ],
            [
              "recommended action",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去形 updated",
              "trap"
            ],
            [
              "時制一致の罠",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "update",
          "explain": "Correct: Base verb \"update\" satisfies the mandative subjunctive structure \"recommended that + Subject + (should) + bare infinitive\".",
          "jaExplain": "正解: recommend that + 主語 + (should) 動詞原形 の仮定法現在に合う原形 update が正解です。",
          "explainMarks": [
            [
              "Base verb \"update\"",
              "answer"
            ],
            [
              "\"recommended that + Subject + (should) + bare infinitive\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "仮定法現在",
              "cue"
            ],
            [
              "原形 update",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "updating",
          "explain": "Wrong: Participle \"updating\" cannot function as the predicate inside a \"that\" clause.",
          "jaExplain": "誤り: 現在分詞 updating は that 節の述語動詞になれません。",
          "explainMarks": [
            [
              "Participle \"updating\"",
              "trap"
            ],
            [
              "\"that\" clause",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 updating",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q118",
      "family": "f04-p5-118-inverted-conditional-should",
      "number": 118,
      "part": 5,
      "sentence": "------- any conference delegate require special dietary accommodations for Thursday's banquet, please notify the hospitality desk by noon.",
      "correctKey": "A",
      "skill": "part5.conditional.inverted-should",
      "skillTag": "Inverted Conditional (Should + S + V)",
      "jaSkillTag": "if 省略の倒置条件節 (Should + S + 動詞原形)",
      "patternId": "p5.inverted-conditional",
      "evidence": "------- any conference delegate require",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "blank",
          "label": "Inverted Conditional Aux",
          "jaLabel": "倒置条件の助動詞",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Singular Subject",
          "jaLabel": "単数主語",
          "text": "any conference delegate"
        },
        {
          "role": "verb",
          "label": "Bare Infinitive",
          "jaLabel": "動詞原形",
          "text": "require"
        },
        {
          "role": "object",
          "label": "Object + Modifier",
          "jaLabel": "目的語＋修飾句",
          "text": "special dietary accommodations for Thursday's banquet,"
        },
        {
          "role": "modifier",
          "label": "Imperative Main Clause",
          "jaLabel": "命令文の主節",
          "text": "please notify the hospitality desk by noon."
        }
      ],
      "l1Trap": "Learners often skip checking the singular subject \"any conference delegate\" against bare verb \"require\" and pick conjunctions like \"Provided\" or \"Unless\", which would need \"requires\".",
      "jaL1Trap": "単数主語 any conference delegate の後ろが -s のない原形 require である点を見落とすと、接続詞 Provided や Unless を誤って選びがちです。",
      "l1TrapMarks": [
        [
          "bare verb \"require\"",
          "cue"
        ],
        [
          "\"Provided\" or \"Unless\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "原形 require",
          "cue"
        ],
        [
          "Provided や Unless",
          "trap"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "Should",
          "explain": "Correct: Inverted conditional \"Should\" omits \"if\" and triggers the bare infinitive \"require\" after singular \"any conference delegate\".",
          "jaExplain": "正解: If any conference delegate should require の if を省略して倒置した Should が正解です。",
          "explainMarks": [
            [
              "Inverted conditional \"Should\"",
              "answer"
            ],
            [
              "bare infinitive \"require\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "if を省略して倒置",
              "cue"
            ],
            [
              "Should",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Unless",
          "explain": "Wrong: Conjunction \"Unless\" requires third-person \"requires\" and reverses the intended condition.",
          "jaExplain": "誤り: 接続詞 Unless の後ろは単数主語に一致する requires が必要で、意味も逆になります。",
          "explainMarks": [
            [
              "Conjunction \"Unless\"",
              "trap"
            ],
            [
              "\"requires\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 Unless",
              "trap"
            ],
            [
              "requires が必要",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Whether",
          "explain": "Wrong: \"Whether\" cannot license the bare verb \"require\" after singular \"any conference delegate\".",
          "jaExplain": "誤り: Whether の後ろでも単数主語には requires が必要であり文法的に不成立です。",
          "explainMarks": [
            [
              "\"Whether\"",
              "trap"
            ],
            [
              "bare verb \"require\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "Whether",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Provided",
          "explain": "Wrong: Conjunction \"Provided\" requires the inflected verb \"requires\", not bare infinitive \"require\".",
          "jaExplain": "誤り: 条件接続詞 Provided の後ろは動詞原形 require ではなく requires にする必要があります。",
          "explainMarks": [
            [
              "Conjunction \"Provided\"",
              "trap"
            ],
            [
              "\"requires\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "条件接続詞 Provided",
              "trap"
            ],
            [
              "requires",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q119",
      "family": "f04-p5-119-quantifier-uncountable-little",
      "number": 119,
      "part": 5,
      "sentence": "Because the transit bureau released ------- information about the weekend bridge closure, many commuters arrived at the terminal unprepared.",
      "correctKey": "B",
      "skill": "part5.quantifier.uncountable-noun",
      "skillTag": "Quantifier With Uncountable Noun",
      "jaSkillTag": "不可算名詞を修飾する数量詞",
      "patternId": "p5.quantifier-determiner",
      "evidence": "released ------- information ... arrived ... unprepared",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "connector",
          "label": "Reason Conjunction",
          "jaLabel": "理由の接続詞",
          "text": "Because"
        },
        {
          "role": "subject",
          "label": "Clause Subject + Verb",
          "jaLabel": "従属節の主語＋動詞",
          "text": "the transit bureau released"
        },
        {
          "role": "blank",
          "label": "Uncountable Quantifier",
          "jaLabel": "不可算名詞用の数量詞",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Uncountable Noun",
          "jaLabel": "不可算名詞",
          "text": "information about the weekend bridge closure,"
        },
        {
          "role": "modifier",
          "label": "Result Main Clause",
          "jaLabel": "結果の主節",
          "text": "many commuters arrived at the terminal unprepared."
        }
      ],
      "l1Trap": "Japanese learners often treat \"information\" as countable and pick \"few\" to mean \"ほとんどない\", missing that \"information\" is strictly uncountable and requires \"little\".",
      "jaL1Trap": "「ほとんど〜ない」という意味から few を選びがちですが、information は英語では不可算名詞のため、few ではなく不可算用の little を使います。",
      "l1TrapMarks": [
        [
          "\"few\"",
          "trap"
        ],
        [
          "strictly uncountable",
          "cue"
        ],
        [
          "\"little\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "few",
          "trap"
        ],
        [
          "information は英語では不可算名詞",
          "cue"
        ],
        [
          "little",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "many",
          "explain": "Wrong: Quantifier \"many\" modifies only plural countable nouns and also contradicts commuters arriving unprepared.",
          "jaExplain": "誤り: many は可算名詞の複数形専用であり、情報不足で準備できなかった文脈とも矛盾します。",
          "explainMarks": [
            [
              "Quantifier \"many\"",
              "trap"
            ],
            [
              "plural countable nouns",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "many は可算名詞の複数形専用",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "little",
          "explain": "Correct: Quantifier \"little\" modifies uncountable \"information\" and explains why commuters arrived unprepared.",
          "jaExplain": "正解: 不可算名詞 information を修飾し「ほとんど情報を出さなかった」ことを示す little が正解です。",
          "explainMarks": [
            [
              "Quantifier \"little\"",
              "answer"
            ],
            [
              "uncountable \"information\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "不可算名詞 information",
              "cue"
            ],
            [
              "little",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "several",
          "explain": "Wrong: Determiner \"several\" requires a plural countable noun and cannot precede uncountable \"information\".",
          "jaExplain": "誤り: several は複数可算名詞の前にしか置けず、不可算名詞 information には使えません。",
          "explainMarks": [
            [
              "Determiner \"several\"",
              "trap"
            ],
            [
              "uncountable \"information\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "several は複数可算名詞の前",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "few",
          "explain": "Wrong: Quantifier \"few\" matches the negative meaning but only pairs with plural countable nouns, never \"information\".",
          "jaExplain": "誤り: few は否定的な意味は近いものの可算名詞の複数形専用で、information には不適です。",
          "explainMarks": [
            [
              "Quantifier \"few\"",
              "trap"
            ],
            [
              "never \"information\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "few は否定的な意味は近い",
              "trap"
            ],
            [
              "可算名詞の複数形専用",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q120",
      "family": "f04-p5-120-transitive-attend",
      "number": 120,
      "part": 5,
      "sentence": "More than two hundred urban planners are expected to ------- the coastal transit symposium at the municipal convention hall.",
      "correctKey": "C",
      "skill": "part5.verb.transitive-vs-intransitive",
      "skillTag": "Transitive Verb Without Preposition",
      "jaSkillTag": "前置詞不要の他動詞 (attend)",
      "patternId": "p5.transitive-intransitive",
      "evidence": "to ------- the coastal transit symposium",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "More than two hundred urban planners"
        },
        {
          "role": "verb",
          "label": "Passive + Infinitive",
          "jaLabel": "受動態＋不定詞",
          "text": "are expected to"
        },
        {
          "role": "blank",
          "label": "Transitive Verb",
          "jaLabel": "他動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "直接目的語",
          "text": "the coastal transit symposium"
        },
        {
          "role": "modifier",
          "label": "Location Phrase",
          "jaLabel": "場所の前置詞句",
          "text": "at the municipal convention hall."
        }
      ],
      "l1Trap": "Japanese learners frequently pick \"participate\" for \"参加する\", forgetting that \"participate\" is intransitive and requires \"in\", whereas \"attend\" takes \"the coastal transit symposium\" directly.",
      "jaL1Trap": "「参加する」の意味で自動詞 participate を選びがちですが、participate は後ろに前置詞 in が必須です。前置詞なしで直接目的語を取れる他動詞 attend が正解です。",
      "l1TrapMarks": [
        [
          "\"participate\"",
          "trap"
        ],
        [
          "requires \"in\"",
          "cue"
        ],
        [
          "\"attend\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "自動詞 participate",
          "trap"
        ],
        [
          "前置詞 in が必須",
          "cue"
        ],
        [
          "他動詞 attend",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "participate",
          "explain": "Wrong: Intransitive verb \"participate\" requires the preposition \"in\" before \"the coastal transit symposium\".",
          "jaExplain": "誤り: 自動詞 participate は後ろに前置詞 in がないため名詞句を直接続けられません。",
          "explainMarks": [
            [
              "Intransitive verb \"participate\"",
              "trap"
            ],
            [
              "preposition \"in\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "自動詞 participate",
              "trap"
            ],
            [
              "前置詞 in がない",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "comply",
          "explain": "Wrong: Intransitive verb \"comply\" needs \"with\" and refers to following rules rather than attending an event.",
          "jaExplain": "誤り: 自動詞 comply は with を伴い「規則に従う」という意味で文脈にも構文にも合いません。",
          "explainMarks": [
            [
              "Intransitive verb \"comply\"",
              "trap"
            ],
            [
              "needs \"with\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "自動詞 comply",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "attend",
          "explain": "Correct: Transitive verb \"attend\" directly takes the event object \"the coastal transit symposium\" without a preposition.",
          "jaExplain": "正解: 前置詞を挟まずに直接イベント名 the coastal transit symposium を目的語に取れる他動詞 attend が正解です。",
          "explainMarks": [
            [
              "Transitive verb \"attend\"",
              "answer"
            ],
            [
              "without a preposition",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞を挟まずに",
              "cue"
            ],
            [
              "他動詞 attend",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "inquire",
          "explain": "Wrong: Intransitive verb \"inquire\" requires \"about\" or \"into\" and means to ask for information.",
          "jaExplain": "誤り: 自動詞 inquire は about などを伴い「問い合わせる」という意味になります。",
          "explainMarks": [
            [
              "Intransitive verb \"inquire\"",
              "trap"
            ],
            [
              "\"about\" or \"into\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "自動詞 inquire",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q121",
      "family": "f04-p5-121-prep-deadline-by",
      "number": 121,
      "part": 5,
      "sentence": "Signed travel reimbursement vouchers must reach the payroll office ------- Friday at 3:00 P.M. to be included in this month's deposit.",
      "correctKey": "D",
      "skill": "part5.prep.deadline-by-vs-until",
      "skillTag": "Deadline Preposition (by vs. until)",
      "jaSkillTag": "期限の前置詞 by と継続の until の区別",
      "patternId": "p5.deadline-time-preps",
      "evidence": "must reach the payroll office ------- Friday at 3:00 P.M.",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Signed travel reimbursement vouchers"
        },
        {
          "role": "verb",
          "label": "Completion Verb",
          "jaLabel": "完了・到達を表す動詞",
          "text": "must reach"
        },
        {
          "role": "object",
          "label": "Destination",
          "jaLabel": "到達先",
          "text": "the payroll office"
        },
        {
          "role": "blank",
          "label": "Deadline Preposition",
          "jaLabel": "期限の前置詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cutoff Time + Purpose",
          "jaLabel": "締切時刻＋目的",
          "text": "Friday at 3:00 P.M. to be included in this month's deposit."
        }
      ],
      "l1Trap": "Japanese learners often confuse \"until\" (までずっと) and \"by\" (までに). One-time completion verbs like \"reach\" require deadline preposition \"by\".",
      "jaL1Trap": "「〜まで」と「〜までに」の混同で until を選びがちですが、reach のような1回で完了する到達動詞の締切には期限の前置詞 by を使います。",
      "l1TrapMarks": [
        [
          "\"until\"",
          "trap"
        ],
        [
          "\"reach\"",
          "cue"
        ],
        [
          "deadline preposition \"by\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "until",
          "trap"
        ],
        [
          "reach",
          "cue"
        ],
        [
          "期限の前置詞 by",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "until",
          "explain": "Wrong: \"until\" indicates a continuous state lasting up to a point, not a single submission deadline for \"reach\".",
          "jaExplain": "誤り: until は状態の継続を表すため、書類が届く締切 (must reach) には使えません。",
          "explainMarks": [
            [
              "\"until\"",
              "trap"
            ],
            [
              "single submission deadline",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "until は状態の継続",
              "trap"
            ],
            [
              "締切 (must reach)",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "since",
          "explain": "Wrong: \"since\" marks a past starting time and cannot indicate an upcoming cutoff.",
          "jaExplain": "誤り: since は過去の起点を表す前置詞であり、今後の締切には使えません。",
          "explainMarks": [
            [
              "\"since\"",
              "trap"
            ],
            [
              "past starting time",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "since は過去の起点",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "among",
          "explain": "Wrong: Spatial preposition \"among\" refers to three or more items, not a time deadline.",
          "jaExplain": "誤り: among は「〜の間で」を表す前置詞で、時刻の期限には使えません。",
          "explainMarks": [
            [
              "Spatial preposition \"among\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "among",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "by",
          "explain": "Correct: Preposition \"by\" expresses \"no later than\" for the one-time action \"must reach the payroll office\".",
          "jaExplain": "正解: 「金曜午後3時までに必着」という完了期限を表す前置詞 by が正解です。",
          "explainMarks": [
            [
              "Preposition \"by\"",
              "answer"
            ],
            [
              "\"no later than\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "完了期限",
              "cue"
            ],
            [
              "前置詞 by",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q122",
      "family": "f04-p5-122-prep-within-window",
      "number": 122,
      "part": 5,
      "sentence": "All laboratory stress tests must be completed ------- the ten-day validation period stipulated in the supplier agreement.",
      "correctKey": "A",
      "skill": "part5.prep.bounded-time-within",
      "skillTag": "Preposition of Bounded Duration (within)",
      "jaSkillTag": "期間内を表す前置詞 within",
      "patternId": "p5.spatial-abstract-preps",
      "evidence": "must be completed ------- the ten-day validation period",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "All laboratory stress tests"
        },
        {
          "role": "verb",
          "label": "Modal Passive Verb",
          "jaLabel": "助動詞＋受動態",
          "text": "must be completed"
        },
        {
          "role": "blank",
          "label": "Duration Preposition",
          "jaLabel": "期間内の前置詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Bounded Time Span",
          "jaLabel": "限定された期間",
          "text": "the ten-day validation period stipulated in the supplier agreement."
        }
      ],
      "l1Trap": "Learners sometimes pick \"between\" because Japanese uses \"10日間の間に\", forgetting that \"between\" needs two separate endpoints (\"between A and B\"), while a single span takes \"within\".",
      "jaL1Trap": "日本語の「10日間の間に」に引かれて between を選びがちですが、between には2つの端点 (A and B) が必要です。単一の期間内を表すには within を用います。",
      "l1TrapMarks": [
        [
          "\"between\"",
          "trap"
        ],
        [
          "\"between A and B\"",
          "cue"
        ],
        [
          "\"within\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "between",
          "trap"
        ],
        [
          "単一の期間内",
          "cue"
        ],
        [
          "within",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "within",
          "explain": "Correct: Preposition \"within\" specifies completion inside the bounded span \"the ten-day validation period\".",
          "jaExplain": "正解: 「10日間の検証期間内に完了する」を表す前置詞 within が正解です。",
          "explainMarks": [
            [
              "Preposition \"within\"",
              "answer"
            ],
            [
              "\"the ten-day validation period\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 within",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "between",
          "explain": "Wrong: \"between\" requires two distinct points or items joined by \"and\", not one singular period.",
          "jaExplain": "誤り: between は2つの時点や対象を結ぶ語であり、単一の期間 the ten-day validation period の前には置けません。",
          "explainMarks": [
            [
              "\"between\"",
              "trap"
            ],
            [
              "two distinct points",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "between は2つの時点",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "behind",
          "explain": "Wrong: Preposition \"behind\" indicates physical position or lateness (\"behind schedule\"), not inside a period.",
          "jaExplain": "誤り: behind は位置や遅れを表す語であり「期間内に」の意味にはなりません。",
          "explainMarks": [
            [
              "Preposition \"behind\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "behind",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "against",
          "explain": "Wrong: Preposition \"against\" expresses opposition or comparison rather than a bounded timeframe.",
          "jaExplain": "誤り: against は対立・基準比較を表し、完了期間の指定には合いません。",
          "explainMarks": [
            [
              "Preposition \"against\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "against",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q123",
      "family": "f04-p5-123-vocab-verb-streamline",
      "number": 123,
      "part": 5,
      "sentence": "To cut parcel turnaround times across its Midwest distribution centers, Clearwater Supply Co. plans to ------- its barcode sorting workflow.",
      "correctKey": "A",
      "skill": "part5.vocab.business-verb",
      "skillTag": "Workplace Action Verb (streamline)",
      "jaSkillTag": "業務効率化を表すビジネス動詞",
      "patternId": "p5.vocab-business-verb",
      "evidence": "To cut parcel turnaround times ... plans to ------- its barcode sorting workflow",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Purpose Infinitive",
          "jaLabel": "目的の不定詞句",
          "text": "To cut parcel turnaround times across its Midwest distribution centers,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Clearwater Supply Co."
        },
        {
          "role": "verb",
          "label": "Verb + Infinitive",
          "jaLabel": "動詞＋不定詞",
          "text": "plans to"
        },
        {
          "role": "blank",
          "label": "Business Verb Slot",
          "jaLabel": "ビジネス動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "its barcode sorting workflow."
        }
      ],
      "l1Trap": "Learners unfamiliar with \"streamline\" (業務を合理化・効率化する) often guess generic verbs like \"occupy\" or \"persuade\", overlooking the clear efficiency cue \"cut parcel turnaround times\".",
      "jaL1Trap": "streamline (合理化する・効率化する) を知らないと他の一般的な動詞に流れがちですが、文頭の「処理時間を短縮する (cut parcel turnaround times)」と直結する TOEIC 頻出動詞です。",
      "l1TrapMarks": [
        [
          "\"streamline\"",
          "answer"
        ],
        [
          "\"cut parcel turnaround times\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "streamline (合理化する・効率化する)",
          "answer"
        ],
        [
          "cut parcel turnaround times",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "streamline",
          "explain": "Correct: \"streamline\" means to make a process simpler and faster, directly supporting \"cut parcel turnaround times\".",
          "jaExplain": "正解: 業務手順を「合理化する・効率化する」を意味する動詞 streamline が目的句と完璧に一致します。",
          "explainMarks": [
            [
              "\"streamline\"",
              "answer"
            ],
            [
              "\"cut parcel turnaround times\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 streamline",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "occupy",
          "explain": "Wrong: \"occupy\" means to fill space or time, which does not fit improving a sorting workflow.",
          "jaExplain": "誤り: occupy は「占める・占有する」という意味で業務改善の文脈に合いません。",
          "explainMarks": [
            [
              "\"occupy\"",
              "trap"
            ],
            [
              "fill space or time",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "occupy",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "persuade",
          "explain": "Wrong: \"persuade\" requires a person as its object, not an inanimate \"workflow\".",
          "jaExplain": "誤り: persuade (説得する) は人を目的語に取る動詞であり、workflow には使えません。",
          "explainMarks": [
            [
              "\"persuade\"",
              "trap"
            ],
            [
              "person as its object",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "persuade (説得する)",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "hesitate",
          "explain": "Wrong: Intransitive verb \"hesitate\" means to pause in uncertainty and cannot take \"workflow\" as a direct object.",
          "jaExplain": "誤り: hesitate (ためらう) は自動詞であり目的語 workflow を取れません。",
          "explainMarks": [
            [
              "Intransitive verb \"hesitate\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "hesitate (ためらう)",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q124",
      "family": "f04-p5-124-vocab-noun-itinerary",
      "number": 124,
      "part": 5,
      "sentence": "Before departing for the industrial trade fair in Osaka, Mr. Novak asked his travel coordinator to print his updated hotel bookings and flight -------.",
      "correctKey": "B",
      "skill": "part5.vocab.business-noun",
      "skillTag": "Business Travel Noun (itinerary)",
      "jaSkillTag": "出張関連の頻出名詞 (itinerary)",
      "patternId": "p5.vocab-business-noun",
      "evidence": "travel coordinator ... hotel bookings and flight -------",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Time Phrase",
          "jaLabel": "時の修飾句",
          "text": "Before departing for the industrial trade fair in Osaka,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Mr. Novak"
        },
        {
          "role": "verb",
          "label": "Verb + Object + Infinitive",
          "jaLabel": "動詞＋目的語＋不定詞",
          "text": "asked his travel coordinator to print"
        },
        {
          "role": "object",
          "label": "Coordinated Object",
          "jaLabel": "並列目的語",
          "text": "his updated hotel bookings and flight"
        },
        {
          "role": "blank",
          "label": "Travel Noun Slot",
          "jaLabel": "出張名詞スロット",
          "text": "-------."
        }
      ],
      "l1Trap": "All four nouns begin with \"i-\" and look visually similar under time pressure; \"inventory\" (在庫) is a classic visual distractor next to \"itinerary\" (旅程表).",
      "jaL1Trap": "すべて i で始まる視覚的に似たビジネス名詞が並んでいます。在庫を意味する inventory と旅程表を意味する itinerary の見間違いに注意が必要です。",
      "l1TrapMarks": [
        [
          "\"inventory\"",
          "trap"
        ],
        [
          "\"itinerary\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "inventory",
          "trap"
        ],
        [
          "旅程表を意味する itinerary",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "inventory",
          "explain": "Wrong: \"inventory\" refers to stock of merchandise or supplies, not a personal flight schedule.",
          "jaExplain": "誤り: inventory は「在庫・棚卸し表」を意味し、フライトの予定表ではありません。",
          "explainMarks": [
            [
              "\"inventory\"",
              "trap"
            ],
            [
              "stock of merchandise",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "inventory は「在庫・棚卸し表」",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "itinerary",
          "explain": "Correct: \"itinerary\" means a detailed travel schedule, pairing naturally with \"travel coordinator\", \"hotel bookings\", and \"flight\".",
          "jaExplain": "正解: travel coordinator や hotel bookings と連動し「フライト旅程表」を表す itinerary が正解です。",
          "explainMarks": [
            [
              "\"itinerary\"",
              "answer"
            ],
            [
              "\"hotel bookings\", and \"flight\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "hotel bookings",
              "cue"
            ],
            [
              "itinerary",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "incentive",
          "explain": "Wrong: \"incentive\" means a financial reward or motivation, which does not pair with \"flight\".",
          "jaExplain": "誤り: incentive は「報奨金・動機づけ」であり出張手配の印刷物に合いません。",
          "explainMarks": [
            [
              "\"incentive\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "incentive",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "integrity",
          "explain": "Wrong: \"integrity\" denotes honesty or structural soundness, not a printed flight schedule.",
          "jaExplain": "誤り: integrity は「誠実さ・完全性」を意味する抽象名詞で文脈に合いません。",
          "explainMarks": [
            [
              "\"integrity\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "integrity",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q125",
      "family": "f04-p5-125-vocab-adj-tentative",
      "number": 125,
      "part": 5,
      "sentence": "Because environmental permit reviews from the county board are still pending, the October groundbreaking schedule remains -------.",
      "correctKey": "C",
      "skill": "part5.vocab.business-adjective",
      "skillTag": "Workplace Adjective (tentative)",
      "jaSkillTag": "暫定・未確定を表す頻出形容詞 (tentative)",
      "patternId": "p5.vocab-business-adj",
      "evidence": "reviews ... are still pending, the October groundbreaking schedule remains -------",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Reason Clause",
          "jaLabel": "理由の従属節",
          "text": "Because environmental permit reviews from the county board are still pending,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "the October groundbreaking schedule"
        },
        {
          "role": "verb",
          "label": "Linking Verb",
          "jaLabel": "連結動詞",
          "text": "remains"
        },
        {
          "role": "blank",
          "label": "Predicate Adjective",
          "jaLabel": "補語形容詞スロット",
          "text": "-------."
        }
      ],
      "l1Trap": "Seeing official regulatory language (\"permit reviews\", \"county board\") often pulls learners toward \"mandatory\", missing the causal clue \"still pending\" pointing to \"tentative\".",
      "jaL1Trap": "許認可審査という硬い文脈につられて mandatory (必須の) を選びがちですが、「まだ審査中 (still pending)」という理由節から「暫定的な (tentative)」を導く問題です。",
      "l1TrapMarks": [
        [
          "\"mandatory\"",
          "trap"
        ],
        [
          "\"still pending\"",
          "cue"
        ],
        [
          "\"tentative\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "mandatory (必須の)",
          "trap"
        ],
        [
          "still pending",
          "cue"
        ],
        [
          "tentative",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "abundant",
          "explain": "Wrong: \"abundant\" means plentiful in quantity and does not describe an unconfirmed schedule.",
          "jaExplain": "誤り: abundant は「豊富な」という意味で、未確定のスケジュールには使えません。",
          "explainMarks": [
            [
              "\"abundant\"",
              "trap"
            ],
            [
              "unconfirmed schedule",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "abundant は「豊富な」",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "mandatory",
          "explain": "Wrong: \"mandatory\" means legally required, which clashes with permits still pending approval.",
          "jaExplain": "誤り: mandatory (必須の) では許可審査中だから予定が確定していないという因果関係が崩れます。",
          "explainMarks": [
            [
              "\"mandatory\"",
              "trap"
            ],
            [
              "still pending approval",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "mandatory (必須の)",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "tentative",
          "explain": "Correct: \"tentative\" means provisional or subject to change, directly matching \"still pending\".",
          "jaExplain": "正解: 審査継続中 (still pending) のため着工予定が「暫定的な・仮の」状態であることを表す tentative が正解です。",
          "explainMarks": [
            [
              "\"tentative\"",
              "answer"
            ],
            [
              "\"still pending\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "still pending",
              "cue"
            ],
            [
              "tentative",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "courteous",
          "explain": "Wrong: \"courteous\" describes polite human behavior, not a construction timetable.",
          "jaExplain": "誤り: courteous は人の「礼儀正しい」態度を表す形容詞で、予定表には使えません。",
          "explainMarks": [
            [
              "\"courteous\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "courteous",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q126",
      "family": "f04-p5-126-vocab-adv-promptly",
      "number": 126,
      "part": 5,
      "sentence": "Following the brief network outage on Tuesday morning, our technical support staff responded ------- to restore portal access for every branch.",
      "correctKey": "D",
      "skill": "part5.vocab.business-adverb",
      "skillTag": "Workplace Manner Adverb (promptly)",
      "jaSkillTag": "迅速さを表す頻出副詞 (promptly)",
      "patternId": "p5.vocab-business-adv",
      "evidence": "network outage ... technical support staff responded ------- to restore",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "modifier",
          "label": "Time Phrase",
          "jaLabel": "時の前置詞句",
          "text": "Following the brief network outage on Tuesday morning,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "our technical support staff"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "responded"
        },
        {
          "role": "blank",
          "label": "Manner Adverb",
          "jaLabel": "様態副詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Purpose Infinitive",
          "jaLabel": "目的の不定詞句",
          "text": "to restore portal access for every branch."
        }
      ],
      "l1Trap": "Learners sometimes misread \"formerly\" (以前は) as \"formally\" (正式に) and pick it for a corporate IT announcement, missing the speed cue \"brief network outage\".",
      "jaL1Trap": "formerly (以前は) を formally (正式に) と見間違えて選びがちですが、短時間の障害復旧という文脈では「迅速に (promptly)」が正解です。",
      "l1TrapMarks": [
        [
          "\"formerly\"",
          "trap"
        ],
        [
          "\"formally\"",
          "trap"
        ],
        [
          "\"brief network outage\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "formerly (以前は)",
          "trap"
        ],
        [
          "formally (正式に)",
          "trap"
        ],
        [
          "迅速に (promptly)",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "formerly",
          "explain": "Wrong: \"formerly\" means previously in the past, not formally or quickly.",
          "jaExplain": "誤り: formerly は「以前は」という時を表す副詞で、障害への対応の仕方を表しません。",
          "explainMarks": [
            [
              "\"formerly\"",
              "trap"
            ],
            [
              "previously in the past",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "formerly は「以前は」",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "scarcely",
          "explain": "Wrong: Negative adverb \"scarcely\" (hardly) contradicts restoring access after a brief outage.",
          "jaExplain": "誤り: 準否定の副詞 scarcely (ほとんど〜ない) では復旧したという文脈と矛盾します。",
          "explainMarks": [
            [
              "Negative adverb \"scarcely\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "scarcely (ほとんど〜ない)",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "annually",
          "explain": "Wrong: Frequency adverb \"annually\" (once a year) conflicts with a specific incident on Tuesday morning.",
          "jaExplain": "誤り: 「毎年」を意味する annually は特定の火曜朝の障害対応には合いません。",
          "explainMarks": [
            [
              "Frequency adverb \"annually\"",
              "trap"
            ],
            [
              "Tuesday morning",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "annually",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "promptly",
          "explain": "Correct: Adverb \"promptly\" (immediately, without delay) naturally collocates with \"responded\" during an outage.",
          "jaExplain": "正解: respond promptly (迅速に対応する) の定番コロケーションを作る副詞 promptly が正解です。",
          "explainMarks": [
            [
              "Adverb \"promptly\"",
              "answer"
            ],
            [
              "\"responded\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "respond promptly",
              "cue"
            ],
            [
              "副詞 promptly",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q127",
      "family": "f04-p5-127-collocation-waive-surcharge",
      "number": 127,
      "part": 5,
      "sentence": "To encourage broader nonprofit participation, the organizing committee agreed to ------- the registration surcharge for community delegates.",
      "correctKey": "C",
      "skill": "part5.vocab.collocation-waive",
      "skillTag": "Business Collocation (waive a surcharge)",
      "jaSkillTag": "料金免除の定番コロケーション (waive)",
      "patternId": "p5.vocab-collocation",
      "evidence": "agreed to ------- the registration surcharge",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Purpose Infinitive",
          "jaLabel": "目的の不定詞句",
          "text": "To encourage broader nonprofit participation,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the organizing committee"
        },
        {
          "role": "verb",
          "label": "Verb + Infinitive",
          "jaLabel": "動詞＋不定詞",
          "text": "agreed to"
        },
        {
          "role": "blank",
          "label": "Collocation Verb",
          "jaLabel": "コロケーション動詞",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Fee Object + Recipient",
          "jaLabel": "料金目的語＋対象",
          "text": "the registration surcharge for community delegates."
        }
      ],
      "l1Trap": "Learners often pick \"grant\" because committees grant discounts or exemptions, overlooking that the object here is \"the registration surcharge\", which is removed using \"waive\".",
      "jaL1Trap": "「割引を与える」のイメージで grant を選びがちですが、目的語が「追加料金 (surcharge)」なので、料金を「免除する」という意味の動詞 waive が正解です。",
      "l1TrapMarks": [
        [
          "\"grant\"",
          "trap"
        ],
        [
          "\"the registration surcharge\"",
          "cue"
        ],
        [
          "\"waive\"",
          "answer"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "grant",
          "trap"
        ],
        [
          "追加料金 (surcharge)",
          "cue"
        ],
        [
          "動詞 waive",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "mend",
          "explain": "Wrong: \"mend\" means to repair physical damage, not to remove a registration fee.",
          "jaExplain": "誤り: mend は物理的な破損を「修繕する」動詞で、料金には使えません。",
          "explainMarks": [
            [
              "\"mend\"",
              "trap"
            ],
            [
              "repair physical damage",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "mend",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "grant",
          "explain": "Wrong: Verb \"grant\" fits a request, permission, or discount, not a surcharge that is being dropped.",
          "jaExplain": "誤り: grant は許可や助成金を与える動詞であり、追加料金を免除する目的語とは噛み合いません。",
          "explainMarks": [
            [
              "\"grant\"",
              "trap"
            ],
            [
              "not a surcharge",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "grant",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "waive",
          "explain": "Correct: \"waive\" means to refrain from applying or charging, forming the high-frequency collocation \"waive a surcharge\".",
          "jaExplain": "正解: 料金・手数料を「免除する」を表す定番コロケーション waive a surcharge を作る waive が正解です。",
          "explainMarks": [
            [
              "\"waive\"",
              "answer"
            ],
            [
              "\"waive a surcharge\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "waive a surcharge",
              "cue"
            ],
            [
              "waive",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "cease",
          "explain": "Wrong: \"cease\" means to stop an ongoing activity or operation, not to exempt someone from a fee.",
          "jaExplain": "誤り: cease は継続中の行為や操業を「停止する」動詞で、料金免除には不適です。",
          "explainMarks": [
            [
              "\"cease\"",
              "trap"
            ],
            [
              "ongoing activity",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "cease",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q128",
      "family": "f04-p5-128-phrasal-verb-adhere-to",
      "number": 128,
      "part": 5,
      "sentence": "Every cold-chain carrier must strictly ------- international temperature-monitoring standards to keep its certified vendor status.",
      "correctKey": "A",
      "skill": "part5.vocab.prepositional-verb",
      "skillTag": "Prepositional Verb (adhere to)",
      "jaSkillTag": "規則遵守の前置詞動詞 (adhere to)",
      "patternId": "p5.phrasal-prepositional-verb",
      "evidence": "must strictly ------- international temperature-monitoring standards",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Every cold-chain carrier"
        },
        {
          "role": "verb",
          "label": "Modal + Adverb",
          "jaLabel": "助動詞＋副詞",
          "text": "must strictly"
        },
        {
          "role": "blank",
          "label": "Prepositional Verb",
          "jaLabel": "前置詞動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Standards Object",
          "jaLabel": "基準の目的語",
          "text": "international temperature-monitoring standards"
        },
        {
          "role": "modifier",
          "label": "Purpose Phrase",
          "jaLabel": "目的の不定詞句",
          "text": "to keep its certified vendor status."
        }
      ],
      "l1Trap": "Learners who know \"comply with\" sometimes fail to recognize its synonym \"adhere to\" and guess \"look into\" (調査する), missing the cue \"strictly ... standards\".",
      "jaL1Trap": "comply with (遵守する) は知っていても同義の adhere to を見逃し、look into (調査する) などを選びがちです。strictly ... standards が強力な手掛かりです。",
      "l1TrapMarks": [
        [
          "\"adhere to\"",
          "answer"
        ],
        [
          "\"look into\"",
          "trap"
        ],
        [
          "\"strictly ... standards\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "adhere to",
          "answer"
        ],
        [
          "look into (調査する)",
          "trap"
        ],
        [
          "strictly ... standards",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "adhere to",
          "explain": "Correct: \"adhere to\" means to follow strictly, pairing naturally with \"strictly\" and \"standards\".",
          "jaExplain": "正解: 規則や基準を「厳守する・従う」を表す adhere to が strictly および standards と最適に結び付きます。",
          "explainMarks": [
            [
              "\"adhere to\"",
              "answer"
            ],
            [
              "\"strictly\" and \"standards\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "adhere to",
              "answer"
            ],
            [
              "strictly および standards",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "result in",
          "explain": "Wrong: \"result in\" introduces a consequence, not compliance with existing regulations.",
          "jaExplain": "誤り: result in は「〜という結果になる」という意味で基準遵守の文脈に合いません。",
          "explainMarks": [
            [
              "\"result in\"",
              "trap"
            ],
            [
              "consequence",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "result in",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "depart from",
          "explain": "Wrong: \"depart from\" means to deviate from standards, the exact opposite of retaining certified status.",
          "jaExplain": "誤り: depart from は基準から「逸脱する」という逆の意味になります。",
          "explainMarks": [
            [
              "\"depart from\"",
              "trap"
            ],
            [
              "exact opposite",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "depart from",
              "trap"
            ],
            [
              "逆の意味",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "look into",
          "explain": "Wrong: \"look into\" means to investigate an issue, which does not collocate with \"strictly\" and \"standards\".",
          "jaExplain": "誤り: look into は「調査する」という意味で strictly とも文脈とも合いません。",
          "explainMarks": [
            [
              "\"look into\"",
              "trap"
            ],
            [
              "investigate",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "look into",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q129",
      "family": "f04-p5-129-confusable-adv-closely",
      "number": 129,
      "part": 5,
      "sentence": "Ms. Ortega has been working ------- with external packaging engineers to cut single-use plastic across the bottled tea line.",
      "correctKey": "D",
      "skill": "part5.confusable.close-vs-closely",
      "skillTag": "Confusable Adverb (close vs. closely)",
      "jaSkillTag": "混同しやすい副詞 (close と closely)",
      "patternId": "p5.confusable-adv-adj",
      "evidence": "working ------- with external packaging engineers",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Ms. Ortega"
        },
        {
          "role": "verb",
          "label": "Present Perfect Progressive",
          "jaLabel": "現在完了進行形",
          "text": "has been working"
        },
        {
          "role": "blank",
          "label": "Collaboration Adverb",
          "jaLabel": "連携を表す副詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Partner Phrase",
          "jaLabel": "協力先の前置詞句",
          "text": "with external packaging engineers"
        },
        {
          "role": "modifier",
          "label": "Purpose Phrase",
          "jaLabel": "目的の不定詞句",
          "text": "to cut single-use plastic across the bottled tea line."
        }
      ],
      "l1Trap": "Because \"close\" can function as an adverb of physical distance (\"stand close\"), learners sometimes pick \"close\" instead of \"closely\", which is required for abstract collaboration (\"work closely with\").",
      "jaL1Trap": "close にも物理的距離を表す副詞用法があるため選びがちですが、「緊密に連携して働く」という抽象的な協力関係では必ず副詞 closely (work closely with) を使います。",
      "l1TrapMarks": [
        [
          "\"close\"",
          "trap"
        ],
        [
          "\"closely\"",
          "answer"
        ],
        [
          "\"work closely with\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "close",
          "trap"
        ],
        [
          "副詞 closely (work closely with)",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "close",
          "explain": "Wrong: Adverb \"close\" indicates physical proximity (\"near\"), not tight professional collaboration.",
          "jaExplain": "誤り: 副詞の close は物理的に「近くに」の意味であり、緊密な協働には使えません。",
          "explainMarks": [
            [
              "Adverb \"close\"",
              "trap"
            ],
            [
              "physical proximity",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞の close",
              "trap"
            ],
            [
              "物理的に「近くに」",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "closed",
          "explain": "Wrong: Adjective or past participle \"closed\" means shut and cannot modify the verb \"working\".",
          "jaExplain": "誤り: closed は「閉じた」を表す形容詞・過去分詞で動詞 working を修飾できません。",
          "explainMarks": [
            [
              "\"closed\"",
              "trap"
            ],
            [
              "verb \"working\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "closed",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "closing",
          "explain": "Wrong: Participle \"closing\" cannot act as an adverb of manner between \"working\" and \"with\".",
          "jaExplain": "誤り: 分詞 closing は working と with の間で様態を表す副詞になれません。",
          "explainMarks": [
            [
              "Participle \"closing\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "分詞 closing",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "closely",
          "explain": "Correct: Adverb \"closely\" forms the idiomatic workplace phrase \"working closely with\" meaning in tight coordination.",
          "jaExplain": "正解: work closely with (〜と緊密に連携する) を作る副詞 closely が正解です。",
          "explainMarks": [
            [
              "Adverb \"closely\"",
              "answer"
            ],
            [
              "\"working closely with\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "work closely with",
              "cue"
            ],
            [
              "副詞 closely",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q130",
      "family": "f04-p5-130-confusable-respective",
      "number": 130,
      "part": 5,
      "sentence": "After the joint venture was finalized, senior directors from both firms returned to their ------- regional offices to brief local staff.",
      "correctKey": "B",
      "skill": "part5.confusable.respective-vs-respectful",
      "skillTag": "Confusable Adjectives (respective vs. respectful)",
      "jaSkillTag": "混同しやすい派生形容詞 (respective / respectful)",
      "patternId": "p5.false-friends-confusables",
      "evidence": "both firms returned to their ------- regional offices",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Time Clause",
          "jaLabel": "時の従属節",
          "text": "After the joint venture was finalized,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "senior directors from both firms"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "returned"
        },
        {
          "role": "modifier",
          "label": "Preposition + Possessive",
          "jaLabel": "前置詞＋所有格",
          "text": "to their"
        },
        {
          "role": "blank",
          "label": "Distributive Adjective",
          "jaLabel": "「それぞれの」形容詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Object + Purpose",
          "jaLabel": "名詞＋目的句",
          "text": "regional offices to brief local staff."
        }
      ],
      "l1Trap": "All four adjectives share the root \"respect-\", tempting learners to choose familiar \"respectful\" (礼儀正しい) instead of \"respective\" (それぞれの), which uniquely pairs with plural possessive \"their\".",
      "jaL1Trap": "語根 respect- を共有する4語が並ぶため、見慣れた respectful (礼儀正しい) を選びがちですが、所有格 their と組んで「それぞれの」を意味する respective が正解です。",
      "l1TrapMarks": [
        [
          "\"respectful\"",
          "trap"
        ],
        [
          "\"respective\"",
          "answer"
        ],
        [
          "plural possessive \"their\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "respectful (礼儀正しい)",
          "trap"
        ],
        [
          "所有格 their",
          "cue"
        ],
        [
          "respective",
          "answer"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "respectful",
          "explain": "Wrong: \"respectful\" means showing politeness or deference, which describes people rather than regional offices.",
          "jaExplain": "誤り: respectful は「礼儀正しい・敬意ある」という意味で、オフィスを修飾するには不自然です。",
          "explainMarks": [
            [
              "\"respectful\"",
              "trap"
            ],
            [
              "politeness or deference",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "respectful は「礼儀正しい・敬意ある」",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "respective",
          "explain": "Correct: \"respective\" means belonging separately to each of the two firms (\"their respective regional offices\").",
          "jaExplain": "正解: 両社の役員が「それぞれの」地域拠点に戻ったことを表す respective が正解です。",
          "explainMarks": [
            [
              "\"respective\"",
              "answer"
            ],
            [
              "\"their respective regional offices\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "それぞれの",
              "cue"
            ],
            [
              "respective",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "respectable",
          "explain": "Wrong: \"respectable\" means socially decent or fairly good, missing the distributive link to \"both firms\".",
          "jaExplain": "誤り: respectable は「立派な・かなりの」という意味で、両社の「それぞれの」という対応関係を表せません。",
          "explainMarks": [
            [
              "\"respectable\"",
              "trap"
            ],
            [
              "\"both firms\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "respectable",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "respected",
          "explain": "Wrong: \"respected\" means widely admired, which does not convey that each director returned to his or her own company's office.",
          "jaExplain": "誤り: respected は「尊敬されている」の意味で、各自の拠点に戻る文脈とはずれます。",
          "explainMarks": [
            [
              "\"respected\"",
              "trap"
            ],
            [
              "widely admired",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "respected",
              "trap"
            ]
          ]
        }
      ]
    }
  ],
  "part6": [
    {
      "id": "f04-p6-01",
      "family": "f04-p6-01-email-copperfield-espresso-install",
      "part": 6,
      "range": [
        131,
        134
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "E-MAIL",
        "genre": "email",
        "title": "Installation Schedule for Dual-Boiler Espresso Units",
        "meta": [
          [
            "From",
            "Claire Lund, Account Manager, Copperfield Roasters Ltd."
          ],
          [
            "To",
            "David Mori, Food and Beverage Director, Lindenwood Inn"
          ],
          [
            "Date",
            "May 4"
          ],
          [
            "Subject",
            "Installation Schedule for Dual-Boiler Espresso Units"
          ]
        ],
        "paragraphs": [
          [
            "Thank you for placing your order with Copperfield Roasters Ltd. for two commercial dual-boiler espresso machines. Our certified field technicians ",
            {
              "blank": 131
            },
            " and calibrate both units in your main cafe bar on Tuesday, May 12, starting at 7:00 A.M."
          ],
          [
            {
              "cohesion": "backward",
              "text": "Before our crew arrives, please ensure that a dedicated 220-volt outlet and a filtered cold-water line are accessible beneath the counter."
            },
            " ",
            {
              "blank": 132
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Once those utility connections pass our pressure test, the entire mounting process should take no longer than three hours."
            }
          ],
          [
            "Immediately following calibration, our lead barista trainer will host a complimentary two-hour workshop covering steam-wand maintenance and daily descaling. All morning and afternoon cafe staff are encouraged to attend so everyone gains hands-on ",
            {
              "blank": 133
            },
            " with the control panel."
          ],
          [
            "Please note that our service warranty covers parts and labor for twenty-four months when routine filter cartridges are replaced on schedule. ",
            {
              "blank": 134
            },
            ", scale buildup inside the heating coils may void coverage for pump repairs. If you need to adjust the May 12 arrival window, reply directly to c.lund@copperfieldroasters.com."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f04-q131",
          "family": "f04-p6-q131-tense-will-deliver",
          "number": 131,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.tense.cross-header-future",
          "skillTag": "Cross-Header Future Tense",
          "jaSkillTag": "日付ヘッダー連動の未来時制",
          "patternId": "p6.cross-sentence-tense",
          "evidence": "Date: May 4 ... on Tuesday, May 12",
          "cohesionNote": "The e-mail header date is May 4, whereas delivery and calibration are scheduled for Tuesday, May 12, requiring future tense \"will deliver\".",
          "jaCohesionNote": "メールの送信日が5月4日、納品・調整予定日が5月12日であるため、未来の予定を表す will deliver が確定します。",
          "cohesionNoteMarks": [
            [
              "May 4",
              "cue"
            ],
            [
              "Tuesday, May 12",
              "cue"
            ],
            [
              "\"will deliver\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "5月4日",
              "cue"
            ],
            [
              "5月12日",
              "cue"
            ],
            [
              "will deliver",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "had delivered",
              "explain": "Wrong: Past perfect \"had delivered\" contradicts the May 4 e-mail date and upcoming May 12 installation.",
              "jaExplain": "誤り: 過去完了 had delivered は5月4日発信で5月12日に納品する予定と矛盾します。",
              "explainMarks": [
                [
                  "Past perfect \"had delivered\"",
                  "trap"
                ],
                [
                  "May 12 installation",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去完了 had delivered",
                  "trap"
                ],
                [
                  "5月12日",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "were delivering",
              "explain": "Wrong: Past progressive \"were delivering\" clashes with the future schedule on May 12 and parallel base verb \"calibrate\".",
              "jaExplain": "誤り: 過去進行形 were delivering は未来の5月12日とも並列の原形 calibrate とも合いません。",
              "explainMarks": [
                [
                  "Past progressive \"were delivering\"",
                  "trap"
                ],
                [
                  "\"calibrate\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去進行形 were delivering",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "have delivered",
              "explain": "Wrong: Present perfect \"have delivered\" implies the machines arrived already, contradicting \"Before our crew arrives\".",
              "jaExplain": "誤り: 現在完了 have delivered では納品済みになり、次段落の Before our crew arrives と矛盾します。",
              "explainMarks": [
                [
                  "Present perfect \"have delivered\"",
                  "trap"
                ],
                [
                  "\"Before our crew arrives\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在完了 have delivered",
                  "trap"
                ],
                [
                  "Before our crew arrives",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "will deliver",
              "explain": "Correct: Future tense \"will deliver\" matches the May 12 schedule (eight days after May 4) and parallels \"and calibrate\".",
              "jaExplain": "正解: 5月4日から見た未来の5月12日の予定を表し、直後の and calibrate とも原形で並列する will deliver が正解です。",
              "explainMarks": [
                [
                  "Future tense \"will deliver\"",
                  "answer"
                ],
                [
                  "\"and calibrate\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5月12日の予定",
                  "cue"
                ],
                [
                  "will deliver",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q132",
          "family": "f04-p6-q132-insertion-utilities-prep",
          "number": 132,
          "isInsertion": true,
          "correctKey": "A",
          "skill": "part6.insertion.bidirectional-bridge",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後の文脈による文挿入",
          "patternId": "p6.sentence-insertion",
          "evidence": "220-volt outlet and a filtered cold-water line ... Once those utility connections pass our pressure test",
          "cohesionNote": "Backward anchor lists a 220-volt outlet and filtered cold-water line; forward anchor cites \"those utility connections\". Option A bridges both by naming \"these electrical and plumbing requirements\".",
          "jaCohesionNote": "直前文の220V電源と給水管を these electrical and plumbing requirements で受け、直後文の those utility connections へ自然につなぐ A が正解です。",
          "cohesionNoteMarks": [
            [
              "220-volt outlet and filtered cold-water line",
              "cue"
            ],
            [
              "\"those utility connections\"",
              "cue"
            ],
            [
              "Option A",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "these electrical and plumbing requirements",
              "cue"
            ],
            [
              "those utility connections",
              "cue"
            ],
            [
              "A が正解",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Meeting these electrical and plumbing requirements prevents costly delays on installation morning.",
              "explain": "Correct: Summarizes the outlet and water line as \"these electrical and plumbing requirements\" and sets up the test in the next sentence.",
              "jaExplain": "正解: 直前の電源と給水管を electrical and plumbing requirements と要約し、設置当日の遅延防止から次文の圧力試験へ滑らかに接続します。",
              "explainMarks": [
                [
                  "\"these electrical and plumbing requirements\"",
                  "answer"
                ],
                [
                  "next sentence",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "electrical and plumbing requirements",
                  "answer"
                ],
                [
                  "次文の圧力試験",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Our wholesale bakery division also distributes frozen pastries to neighborhood grocery chains.",
              "explain": "Wrong: Off-topic detail about frozen pastries disrupts the technical installation sequence.",
              "jaExplain": "誤り: 冷凍ペストリーの卸売という話題はエスプレッソマシンの設置手順と無関係です。",
              "explainMarks": [
                [
                  "Off-topic detail",
                  "trap"
                ],
                [
                  "frozen pastries",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冷凍ペストリーの卸売",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Last winter, several hotel managers attended a regional hospitality convention in Portland.",
              "explain": "Wrong: Unrelated past convention breaks continuity between counter preparation and \"those utility connections\".",
              "jaExplain": "誤り: 昨冬の展示会の話題では直後の those utility connections とのつながりが断ち切られます。",
              "explainMarks": [
                [
                  "Unrelated past convention",
                  "trap"
                ],
                [
                  "\"those utility connections\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昨冬の展示会の話題",
                  "trap"
                ],
                [
                  "those utility connections",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Consequently, our installation crew will shut down the building water supply permanently.",
              "explain": "Wrong: Absurd claim about shutting down water permanently contradicts testing the cold-water line and completing installation in three hours.",
              "jaExplain": "誤り: 建物の給水を恒久停止するという内容は、圧力テスト後に3時間で設置完了する次文と矛盾します。",
              "explainMarks": [
                [
                  "Absurd claim",
                  "trap"
                ],
                [
                  "contradicts testing the cold-water line",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "恒久停止するという内容",
                  "trap"
                ],
                [
                  "次文と矛盾",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q133",
          "family": "f04-p6-q133-vocab-familiarity",
          "number": 133,
          "isInsertion": false,
          "correctKey": "C",
          "skill": "part6.vocab.context-noun",
          "skillTag": "Context Vocabulary (Noun)",
          "jaSkillTag": "文脈に合う名詞の語彙選択",
          "patternId": "p6.context-vocabulary",
          "evidence": "two-hour workshop ... gains hands-on ------- with the control panel",
          "cohesionNote": "The training workshop teaches staff how to operate and maintain the new units, so staff gain \"hands-on familiarity with the control panel\".",
          "jaCohesionNote": "バリスタ研修の目的はスタッフが操作盤を扱えるようになることなので、「実践的な習熟」を表す familiarity が with とも結び付きます。",
          "cohesionNoteMarks": [
            [
              "training workshop",
              "cue"
            ],
            [
              "\"hands-on familiarity with the control panel\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "バリスタ研修",
              "cue"
            ],
            [
              "familiarity",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "clearance",
              "explain": "Wrong: \"clearance\" means official permission or physical gap, not skill gained at a barista workshop.",
              "jaExplain": "誤り: clearance (許可・空間の余裕) は操作研修で身につける能力を指しません。",
              "explainMarks": [
                [
                  "\"clearance\"",
                  "trap"
                ],
                [
                  "barista workshop",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "clearance (許可・空間の余裕)",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "redundancy",
              "explain": "Wrong: \"redundancy\" refers to unnecessary duplication or backup overlap, not learning equipment controls.",
              "jaExplain": "誤り: redundancy (重複・余剰) は操作盤への習熟という文脈に合いません。",
              "explainMarks": [
                [
                  "\"redundancy\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "redundancy (重複・余剰)",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "familiarity",
              "explain": "Correct: \"familiarity\" collocates with \"hands-on ... with\" to mean practical knowledge of operating the control panel.",
              "jaExplain": "正解: hands-on familiarity with (〜に関する実践的な習熟) を作る名詞 familiarity が正解です。",
              "explainMarks": [
                [
                  "\"familiarity\"",
                  "answer"
                ],
                [
                  "\"hands-on ... with\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "hands-on familiarity with",
                  "cue"
                ],
                [
                  "familiarity",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "proximity",
              "explain": "Wrong: \"proximity\" means physical nearness in distance and takes \"to\", not \"hands-on ... with\".",
              "jaExplain": "誤り: proximity (近接・近さ) は距離を表す語で前置詞 with とも合いません。",
              "explainMarks": [
                [
                  "\"proximity\"",
                  "trap"
                ],
                [
                  "takes \"to\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "proximity (近接・近さ)",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q134",
          "family": "f04-p6-q134-cohesion-otherwise",
          "number": 134,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.discourse.negative-consequence",
          "skillTag": "Discourse Connector (Otherwise)",
          "jaSkillTag": "条件不履行の結果を示す接続副詞 (Otherwise)",
          "patternId": "p6.discourse-cohesion",
          "evidence": "when routine filter cartridges are replaced on schedule. -------, scale buildup ... may void coverage",
          "cohesionNote": "The first sentence states a warranty condition (replacing filter cartridges on schedule), and the second states the negative consequence if that condition is not met (\"may void coverage\"), requiring \"Otherwise\".",
          "jaCohesionNote": "前文が保証維持の条件（フィルターの定期交換）を述べ、後文がそれを守らない場合の不利益（保証無効）を示しているため、「そうでなければ」を表す Otherwise が正解です。",
          "cohesionNoteMarks": [
            [
              "warranty condition",
              "cue"
            ],
            [
              "negative consequence",
              "cue"
            ],
            [
              "\"Otherwise\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "保証維持の条件",
              "cue"
            ],
            [
              "不利益（保証無効）",
              "cue"
            ],
            [
              "Otherwise",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Meanwhile",
              "explain": "Wrong: \"Meanwhile\" indicates two simultaneous events rather than a warning about failing to replace filters.",
              "jaExplain": "誤り: Meanwhile (その一方で・同時に) は条件違反時の警告を表せません。",
              "explainMarks": [
                [
                  "\"Meanwhile\"",
                  "trap"
                ],
                [
                  "simultaneous events",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Meanwhile",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Otherwise",
              "explain": "Correct: \"Otherwise\" means \"if filters are not replaced on schedule\", directly linking the warranty rule to voided pump coverage.",
              "jaExplain": "正解: 「予定通り交換しなければ」という意味で保証失効の警告へつなぐ Otherwise が正解です。",
              "explainMarks": [
                [
                  "\"Otherwise\"",
                  "answer"
                ],
                [
                  "voided pump coverage",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保証失効の警告",
                  "cue"
                ],
                [
                  "Otherwise",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Similarly",
              "explain": "Wrong: \"Similarly\" introduces a parallel point, whereas voided coverage contrasts with keeping warranty protection.",
              "jaExplain": "誤り: Similarly (同様に) は並列の話題導入であり、保証無効という逆の結果と合いません。",
              "explainMarks": [
                [
                  "\"Similarly\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Similarly (同様に)",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Besides",
              "explain": "Wrong: \"Besides\" adds a supporting argument rather than stating the penalty for ignoring the maintenance rule.",
              "jaExplain": "誤り: Besides (そのうえ) は追加理由の接続副詞で、条件不履行の帰結を表せません。",
              "explainMarks": [
                [
                  "\"Besides\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Besides (そのうえ)",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p6-02",
      "family": "f04-p6-02-memo-briarwood-security-badges",
      "part": 6,
      "range": [
        135,
        138
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "MEMORANDUM",
        "genre": "memo",
        "title": "Updated Building Access and Visitor Registration Policy",
        "meta": [
          [
            "To",
            "All Briarwood Insurance Group Employees"
          ],
          [
            "From",
            "Rachel Ndiaye, Director of Workplace Operations"
          ],
          [
            "Date",
            "September 9"
          ],
          [
            "Subject",
            "Updated Building Access and Visitor Registration Policy"
          ]
        ],
        "paragraphs": [
          [
            "As part of our annual safety audit, Briarwood Insurance Group is upgrading the electronic turnstiles in the main lobby next Monday, September 16. The upgraded contactless readers will shorten lobby queues while ensuring ",
            {
              "blank": 135
            },
            " access verification across all six office floors."
          ],
          [
            "All full-time staff must exchange their older magnetic-stripe cards for encrypted smart badges at the first-floor security desk by Friday at 4:00 P.M. Any legacy cards not returned by that deadline will automatically lose building clearance, so please surrender ",
            {
              "blank": 136
            },
            " before the weekend."
          ],
          [
            {
              "cohesion": "backward",
              "text": "In addition, external consultants and job applicants must now be pre-registered through the intranet portal at least twenty-four hours prior to arrival."
            },
            " ",
            {
              "blank": 137
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Hosts are responsible for greeting their guests in the lobby and escorting them whenever they leave the reception area."
            }
          ],
          [
            "Employees who misplace a smart badge should report the loss immediately to Facilities Support so the card can be ",
            {
              "blank": 138
            },
            " remotely. Replacement cards incur a nominal fifteen-dollar printing fee and are normally ready within one business day."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f04-q135",
          "family": "f04-p6-q135-wordform-reliable",
          "number": 135,
          "isInsertion": false,
          "correctKey": "A",
          "skill": "part6.word-form.adjective-modifier",
          "skillTag": "Word Form (Attributive Adjective)",
          "jaSkillTag": "名詞句を修飾する形容詞の品詞選択",
          "patternId": "p6.word-form-grammar",
          "evidence": "while ensuring ------- access verification",
          "cohesionNote": "The participle \"ensuring\" takes the noun phrase \"access verification\" as its object, so an adjective (\"reliable\") is required immediately before \"access verification\".",
          "jaCohesionNote": "ensuring の目的語である名詞句 access verification を前から修飾する形容詞 reliable が必要です。",
          "cohesionNoteMarks": [
            [
              "\"access verification\"",
              "cue"
            ],
            [
              "adjective (\"reliable\")",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "名詞句 access verification",
              "cue"
            ],
            [
              "形容詞 reliable",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "reliable",
              "explain": "Correct: Adjective \"reliable\" modifies the compound noun \"access verification\" after \"ensuring\".",
              "jaExplain": "正解: 後ろの名詞句 access verification を修飾して「確実な入館認証」を作る形容詞 reliable が正解です。",
              "explainMarks": [
                [
                  "Adjective \"reliable\"",
                  "answer"
                ],
                [
                  "\"access verification\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞句 access verification",
                  "cue"
                ],
                [
                  "形容詞 reliable",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "reliably",
              "explain": "Wrong: Adverb \"reliably\" cannot directly modify the noun phrase \"access verification\".",
              "jaExplain": "誤り: 副詞 reliably は名詞句 access verification を直接修飾できません。",
              "explainMarks": [
                [
                  "Adverb \"reliably\"",
                  "trap"
                ],
                [
                  "noun phrase",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 reliably",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "reliability",
              "explain": "Wrong: Noun \"reliability\" creates an ungrammatical three-noun stack before \"access verification\".",
              "jaExplain": "誤り: 名詞 reliability を access verification の前に直接置くことはできません。",
              "explainMarks": [
                [
                  "Noun \"reliability\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 reliability",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "rely",
              "explain": "Wrong: Base verb \"rely\" cannot function as an adjective after \"ensuring\".",
              "jaExplain": "誤り: 動詞 rely は ensuring の後ろで名詞修飾語になれません。",
              "explainMarks": [
                [
                  "Base verb \"rely\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動詞 rely",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q136",
          "family": "f04-p6-q136-anaphora-them",
          "number": 136,
          "isInsertion": false,
          "correctKey": "C",
          "skill": "part6.anaphora.plural-object-pronoun",
          "skillTag": "Anaphoric Pronoun Reference",
          "jaSkillTag": "先行詞と数・格が一致する指示代名詞",
          "patternId": "p6.anaphoric-reference",
          "evidence": "Any legacy cards not returned ... please surrender -------",
          "cohesionNote": "The plural noun phrase \"Any legacy cards\" (and earlier \"older magnetic-stripe cards\") is the antecedent, and \"surrender\" requires an object pronoun, making \"them\" the only match.",
          "jaCohesionNote": "直前の複数名詞 Any legacy cards (旧カード) を他動詞 surrender の目的語として受けるため、複数の目的格代名詞 them が正解です。",
          "cohesionNoteMarks": [
            [
              "\"Any legacy cards\"",
              "cue"
            ],
            [
              "object pronoun",
              "cue"
            ],
            [
              "\"them\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "複数名詞 Any legacy cards",
              "cue"
            ],
            [
              "目的格代名詞 them",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "it",
              "explain": "Wrong: Singular pronoun \"it\" disagrees in number with plural antecedent \"Any legacy cards\".",
              "jaExplain": "誤り: 単数代名詞 it は複数形の先行詞 Any legacy cards と数が一致しません。",
              "explainMarks": [
                [
                  "Singular pronoun \"it\"",
                  "trap"
                ],
                [
                  "\"Any legacy cards\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "単数代名詞 it",
                  "trap"
                ],
                [
                  "複数形の先行詞 Any legacy cards",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "its",
              "explain": "Wrong: Possessive determiner \"its\" requires a following noun and is also singular.",
              "jaExplain": "誤り: 所有格 its は後ろに名詞が必要であり、単数である点でも不適です。",
              "explainMarks": [
                [
                  "Possessive determiner \"its\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "所有格 its",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "them",
              "explain": "Correct: Plural object pronoun \"them\" cleanly refers back to \"Any legacy cards\" as the object of \"surrender\".",
              "jaExplain": "正解: 複数の先行詞 Any legacy cards を受け、他動詞 surrender の目的語になる目的格 them が正解です。",
              "explainMarks": [
                [
                  "Plural object pronoun \"them\"",
                  "answer"
                ],
                [
                  "\"Any legacy cards\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "目的格 them",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "they",
              "explain": "Wrong: Subject pronoun \"they\" cannot serve as the direct object of transitive verb \"surrender\".",
              "jaExplain": "誤り: 主格の they は他動詞 surrender の目的語位置には置けません。",
              "explainMarks": [
                [
                  "Subject pronoun \"they\"",
                  "trap"
                ],
                [
                  "\"surrender\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "主格の they",
                  "trap"
                ],
                [
                  "他動詞 surrender",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q137",
          "family": "f04-p6-q137-insertion-visitor-pass",
          "number": 137,
          "isInsertion": true,
          "correctKey": "B",
          "skill": "part6.insertion.bidirectional-bridge",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後の文脈による文挿入",
          "patternId": "p6.sentence-insertion",
          "evidence": "pre-registered ... prior to arrival ... Hosts are responsible for greeting their guests",
          "cohesionNote": "Backward anchor requires pre-registering visitors prior to arrival; forward anchor starts with \"Hosts are responsible for greeting their guests\". Option B links arrival check-in directly to \"the host\".",
          "jaCohesionNote": "前文の事前登録を受け、来館時 (Upon arrival) に仮パスへ担当者名 (the host) を印字する手順を述べることで、次文の Hosts へ直結する B が正解です。",
          "cohesionNoteMarks": [
            [
              "pre-registering visitors",
              "cue"
            ],
            [
              "\"Hosts are responsible for greeting their guests\"",
              "cue"
            ],
            [
              "Option B",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "来館時 (Upon arrival)",
              "cue"
            ],
            [
              "次文の Hosts",
              "cue"
            ],
            [
              "B が正解",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Several accounting staff recently requested additional ergonomic chairs for the fourth-floor annex.",
              "explain": "Wrong: Unrelated office furniture request breaks the visitor registration procedure.",
              "jaExplain": "誤り: 経理部の椅子の話題は来館者登録の手順とまったく無関係です。",
              "explainMarks": [
                [
                  "Unrelated office furniture request",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "経理部の椅子の話題",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Upon arrival, the receptionist will print a temporary pass listing the host.",
              "explain": "Correct: Connects backward from \"prior to arrival\" to \"Upon arrival\" and introduces \"the host\", directly anchoring \"Hosts\" in the next sentence.",
              "jaExplain": "正解: 前文の到着前登録から到着時 (Upon arrival) の仮パス発行へつなぎ、the host を導入することで次文の Hosts に見事に結合します。",
              "explainMarks": [
                [
                  "\"Upon arrival\"",
                  "cue"
                ],
                [
                  "\"the host\"",
                  "answer"
                ],
                [
                  "\"Hosts\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Upon arrival",
                  "cue"
                ],
                [
                  "the host",
                  "answer"
                ],
                [
                  "次文の Hosts",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "During summer holidays, the employee cafeteria offers extended breakfast hours every Wednesday.",
              "explain": "Wrong: Cafeteria breakfast hours have no link to visitor pre-registration or lobby escort rules.",
              "jaExplain": "誤り: 社員食堂の朝食時間はセキュリティ方針や来客案内と関連しません。",
              "explainMarks": [
                [
                  "Cafeteria breakfast hours",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "社員食堂の朝食時間",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Therefore, external visitors are no longer allowed to enter the main building.",
              "explain": "Wrong: Contradicts both pre-registering external visitors and hosts greeting guests in the next sentence.",
              "jaExplain": "誤り: 来館者全面禁止では、事前登録や次文のロビーでの出迎え規定と矛盾します。",
              "explainMarks": [
                [
                  "Contradicts",
                  "trap"
                ],
                [
                  "hosts greeting guests",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来館者全面禁止",
                  "trap"
                ],
                [
                  "出迎え規定と矛盾",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q138",
          "family": "f04-p6-q138-vocab-deactivated",
          "number": 138,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.vocab.context-verb-participle",
          "skillTag": "Context Vocabulary (Past Participle)",
          "jaSkillTag": "文脈に合う動詞の語彙選択",
          "patternId": "p6.context-vocabulary",
          "evidence": "misplace a smart badge ... so the card can be ------- remotely",
          "cohesionNote": "When an employee loses an electronic access badge, Facilities Support remotely disables it so no unauthorized person can enter, requiring \"deactivated\".",
          "jaCohesionNote": "スマートバッジを紛失した際の不正入館防止処置なので、遠隔で「無効化する」を意味する deactivated が文脈に合致します。",
          "cohesionNoteMarks": [
            [
              "loses an electronic access badge",
              "cue"
            ],
            [
              "\"deactivated\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "紛失した際",
              "cue"
            ],
            [
              "deactivated",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "assembled",
              "explain": "Wrong: \"assembled\" means put together from parts, which cannot happen remotely to a lost card.",
              "jaExplain": "誤り: assembled (組み立てられる) は紛失したカードを遠隔操作する処理ではありません。",
              "explainMarks": [
                [
                  "\"assembled\"",
                  "trap"
                ],
                [
                  "remotely",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "assembled (組み立てられる)",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "promoted",
              "explain": "Wrong: \"promoted\" refers to advancing a person or advertising a product, not disabling a security badge.",
              "jaExplain": "誤り: promoted (昇進させる・販促する) はセキュリティカードの停止処置に不適です。",
              "explainMarks": [
                [
                  "\"promoted\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "promoted",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "manufactured",
              "explain": "Wrong: \"manufactured\" means produced in a factory and clashes with \"remotely\" for a misplaced card.",
              "jaExplain": "誤り: manufactured (製造される) は遠隔で紛失カードに対処する文脈と合いません。",
              "explainMarks": [
                [
                  "\"manufactured\"",
                  "trap"
                ],
                [
                  "\"remotely\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "manufactured (製造される)",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "deactivated",
              "explain": "Correct: \"deactivated\" means turned off or disabled in the security system so the misplaced smart badge cannot unlock doors.",
              "jaExplain": "正解: 紛失バッジを遠隔で「無効化・使用停止にする」を表す deactivated が正解です。",
              "explainMarks": [
                [
                  "\"deactivated\"",
                  "answer"
                ],
                [
                  "misplaced smart badge",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無効化・使用停止にする",
                  "cue"
                ],
                [
                  "deactivated",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p6-03",
      "family": "f04-p6-03-notice-maplecrest-library-renovation",
      "part": 6,
      "range": [
        139,
        142
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "NOTICE",
        "genre": "notice",
        "title": "West Wing Roof Renovation and Temporary Locker Service",
        "meta": [
          [
            "Facility",
            "Maplecrest Public Library"
          ],
          [
            "Effective",
            "Monday, July 14"
          ],
          [
            "Contact",
            "Owen Pruitt, Branch Operations Manager"
          ]
        ],
        "paragraphs": [
          [
            {
              "cohesion": "backward",
              "text": "Starting Monday, July 14, the West Wing reading room and study carrels at Maplecrest Public Library will close for three weeks so contractors can replace the skylight glazing and upgrade the ventilation ducts."
            },
            " ",
            {
              "blank": 139
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Visitors may continue borrowing books from the main circulation hall, using public computers on the second floor, and attending evening author talks in the auditorium."
            }
          ],
          [
            "Because the children's story terrace sits directly below the roof work zone, daytime hammering may occasionally create brief periods of noise. Complimentary foam earplugs are available at the reference counter for patrons seeking a ",
            {
              "blank": 140
            },
            " study atmosphere."
          ],
          [
            "To minimize disruption for commuters who pick up reserved materials before work, the library ",
            {
              "blank": 141
            },
            " a temporary outdoor locker kiosk beside the east parking entrance. The unit began operating this morning and accepts standard library cards around the clock."
          ],
          [
            "Regular West Wing access is scheduled to resume on Monday, August 4, at 9:00 A.M. ",
            {
              "blank": 142
            },
            ", the newly installed roof vents will reduce summer cooling costs by an estimated twenty percent. Questions regarding room reservations may be directed to Owen Pruitt at o.pruitt@maplecrestlibrary.org."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f04-q139",
          "family": "f04-p6-q139-insertion-other-sections-open",
          "number": 139,
          "isInsertion": true,
          "correctKey": "C",
          "skill": "part6.insertion.opening-bridge",
          "skillTag": "Opening Bidirectional Sentence Insertion",
          "jaSkillTag": "冒頭段落の前後文脈による文挿入",
          "patternId": "p6.sentence-insertion",
          "evidence": "West Wing reading room ... will close for three weeks ... Visitors may continue borrowing books from the main circulation hall",
          "cohesionNote": "The opening sentence announces a three-week closure limited to the West Wing; the third sentence lists services visitors may continue using in other areas. Option C supplies the exact transition: \"all other sections of the building will remain open\".",
          "jaCohesionNote": "第1文が西棟のみの3週間閉鎖を告げ、第3文が他のエリアの通常利用を列挙しています。「それ以外の全エリアは開館継続」と橋渡しする C が正解です。",
          "cohesionNoteMarks": [
            [
              "three-week closure",
              "cue"
            ],
            [
              "services visitors may continue using",
              "cue"
            ],
            [
              "Option C",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "西棟のみの3週間閉鎖",
              "cue"
            ],
            [
              "他のエリアの通常利用",
              "cue"
            ],
            [
              "C が正解",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Last autumn, local high school volunteers planted native shrubs along the north walkway.",
              "explain": "Wrong: Unrelated past landscaping detail fails to connect the West Wing closure to ongoing indoor services.",
              "jaExplain": "誤り: 昨秋の植樹ボランティアの話は改修工事とも次文の館内利用案内とも無関係です。",
              "explainMarks": [
                [
                  "Unrelated past landscaping detail",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昨秋の植樹ボランティアの話",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "As a result, every library community program has been canceled until late November.",
              "explain": "Wrong: Directly contradicts both the three-week schedule and the next sentence stating that evening author talks continue.",
              "jaExplain": "誤り: 11月下旬まで全イベント中止という内容は3週間の工期とも、次文の著者講演会継続とも矛盾します。",
              "explainMarks": [
                [
                  "Directly contradicts",
                  "trap"
                ],
                [
                  "evening author talks continue",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全イベント中止",
                  "trap"
                ],
                [
                  "著者講演会継続とも矛盾",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "During this renovation period, all other sections of the building will remain open.",
              "explain": "Correct: Links backward to the West Wing renovation (\"this renovation period\") and forward to the open circulation hall, second-floor computers, and auditorium.",
              "jaExplain": "正解: this renovation period で前文の改修を受け、他エリアの開館継続を述べることで次文の具体例へ完璧につながります。",
              "explainMarks": [
                [
                  "\"this renovation period\"",
                  "cue"
                ],
                [
                  "open circulation hall",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "this renovation period",
                  "cue"
                ],
                [
                  "次文の具体例へ完璧につながります",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Patrons wishing to donate used novels should wait until the annual book sale.",
              "explain": "Wrong: Book donation guidelines are off-topic and do not introduce the services listed in the next sentence.",
              "jaExplain": "誤り: 古本寄贈の案内は話題から逸れており、次文の施設利用リストへ続きません。",
              "explainMarks": [
                [
                  "off-topic",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "古本寄贈の案内",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q140",
          "family": "f04-p6-q140-wordform-peaceful",
          "number": 140,
          "isInsertion": false,
          "correctKey": "A",
          "skill": "part6.word-form.adjective-slot",
          "skillTag": "Word Form (Adjective Before Noun Phrase)",
          "jaSkillTag": "冠詞と名詞句の間の形容詞選択",
          "patternId": "p6.word-form-grammar",
          "evidence": "seeking a ------- study atmosphere",
          "cohesionNote": "The structure \"a ------- study atmosphere\" requires an attributive adjective modifying \"study atmosphere\", making \"peaceful\" the only grammatical choice.",
          "jaCohesionNote": "不定冠詞 a と名詞句 study atmosphere の間に収まり「静かな学習環境」を作る形容詞 peaceful が唯一の正解です。",
          "cohesionNoteMarks": [
            [
              "\"a ------- study atmosphere\"",
              "cue"
            ],
            [
              "\"peaceful\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "a と名詞句 study atmosphere の間",
              "cue"
            ],
            [
              "形容詞 peaceful",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "peaceful",
              "explain": "Correct: Adjective \"peaceful\" sits between \"a\" and \"study atmosphere\" to explain why earplugs are offered.",
              "jaExplain": "正解: 騒音対策の耳栓を必要とする利用者が求める「静かな学習環境」を表す形容詞 peaceful が正解です。",
              "explainMarks": [
                [
                  "Adjective \"peaceful\"",
                  "answer"
                ],
                [
                  "\"a\" and \"study atmosphere\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "形容詞 peaceful",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "peacefully",
              "explain": "Wrong: Adverb \"peacefully\" cannot sit between indefinite article \"a\" and noun phrase \"study atmosphere\".",
              "jaExplain": "誤り: 副詞 peacefully は冠詞 a の後ろで名詞句を修飾できません。",
              "explainMarks": [
                [
                  "Adverb \"peacefully\"",
                  "trap"
                ],
                [
                  "indefinite article \"a\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 peacefully",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "peacefulness",
              "explain": "Wrong: Abstract noun \"peacefulness\" cannot act as an adjective before \"study atmosphere\".",
              "jaExplain": "誤り: 名詞 peacefulness は study atmosphere の前を修飾する形容詞になりません。",
              "explainMarks": [
                [
                  "Abstract noun \"peacefulness\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 peacefulness",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "peace",
              "explain": "Wrong: Noun \"peace\" does not form a standard modifier for \"study atmosphere\" after \"a\".",
              "jaExplain": "誤り: 名詞 peace は a ___ study atmosphere の形容詞スロットに入りません。",
              "explainMarks": [
                [
                  "Noun \"peace\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 peace",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q141",
          "family": "f04-p6-q141-tense-has-installed",
          "number": 141,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.tense.cross-sentence-present-perfect",
          "skillTag": "Cross-Sentence Present Perfect",
          "jaSkillTag": "次文の時制から確定する現在完了形",
          "patternId": "p6.cross-sentence-tense",
          "evidence": "the library ------- a temporary outdoor locker kiosk ... The unit began operating this morning",
          "cohesionNote": "The following sentence states \"The unit began operating this morning and accepts standard library cards\", proving installation is already complete and active now, so present perfect \"has installed\" is required.",
          "jaCohesionNote": "直後文に「今朝稼働を開始し、現在カードを受け付けている (began operating this morning and accepts)」とあるため、すでに設置完了して現在利用可能な状態を示す現在完了形 has installed が正解です。",
          "cohesionNoteMarks": [
            [
              "\"The unit began operating this morning and accepts standard library cards\"",
              "cue"
            ],
            [
              "\"has installed\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "began operating this morning and accepts",
              "cue"
            ],
            [
              "現在完了形 has installed",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "will install",
              "explain": "Wrong: Future \"will install\" contradicts the next sentence confirming the locker kiosk already began operating this morning.",
              "jaExplain": "誤り: 未来形 will install では未設置の意味になり、今朝稼働開始したという次文と矛盾します。",
              "explainMarks": [
                [
                  "Future \"will install\"",
                  "trap"
                ],
                [
                  "began operating this morning",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未来形 will install",
                  "trap"
                ],
                [
                  "今朝稼働開始したという次文と矛盾",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "is installing",
              "explain": "Wrong: Present progressive \"is installing\" implies setup is still unfinished, clashing with immediate 24-hour operation.",
              "jaExplain": "誤り: 現在進行形 is installing では工事途中の意味になり、24時間稼働中の記述と矛盾します。",
              "explainMarks": [
                [
                  "Present progressive \"is installing\"",
                  "trap"
                ],
                [
                  "24-hour operation",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在進行形 is installing",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "would install",
              "explain": "Wrong: Conditional \"would install\" describes a hypothetical plan rather than a completed facility already in service.",
              "jaExplain": "誤り: 仮定的な would install はすでに稼働中の実設備の報告に合いません。",
              "explainMarks": [
                [
                  "Conditional \"would install\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "would install",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "has installed",
              "explain": "Correct: Present perfect \"has installed\" reports a recently completed action whose result (an operating locker kiosk) is available now.",
              "jaExplain": "正解: 設置が完了し今朝から利用可能である現在の状態を示す現在完了形 has installed が正解です。",
              "explainMarks": [
                [
                  "Present perfect \"has installed\"",
                  "answer"
                ],
                [
                  "operating locker kiosk",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在完了形 has installed",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q142",
          "family": "f04-p6-q142-cohesion-in-addition",
          "number": 142,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.discourse.additive-transition",
          "skillTag": "Additive Discourse Transition (In addition)",
          "jaSkillTag": "追加情報を導く談話標識 (In addition)",
          "patternId": "p6.discourse-cohesion",
          "evidence": "resume on Monday, August 4 ... -------, the newly installed roof vents will reduce summer cooling costs",
          "cohesionNote": "After announcing the August 4 reopening, the next sentence adds a further positive benefit of the roof upgrade (lower cooling costs), requiring the additive transition \"In addition\".",
          "jaCohesionNote": "8月4日の再開予定に続けて、改修工事のさらなる利点（冷房費20%削減）を付け加えているため、追加を表す In addition が適切です。",
          "cohesionNoteMarks": [
            [
              "August 4 reopening",
              "cue"
            ],
            [
              "further positive benefit",
              "cue"
            ],
            [
              "\"In addition\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "さらなる利点（冷房費20%削減）",
              "cue"
            ],
            [
              "In addition",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Even so",
              "explain": "Wrong: Concessive \"Even so\" signals a contrast against an obstacle, which does not match adding an energy-saving benefit.",
              "jaExplain": "誤り: 譲歩の Even so (それでもやはり) は前文との対立がないため不自然です。",
              "explainMarks": [
                [
                  "Concessive \"Even so\"",
                  "trap"
                ],
                [
                  "energy-saving benefit",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "譲歩の Even so",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "In addition",
              "explain": "Correct: \"In addition\" smoothly introduces the extra cooling-cost benefit alongside the August 4 reopening update.",
              "jaExplain": "正解: 再開日案内に加えて新換気設備の省エネ効果を追加提示する In addition が正解です。",
              "explainMarks": [
                [
                  "\"In addition\"",
                  "answer"
                ],
                [
                  "extra cooling-cost benefit",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "省エネ効果を追加提示",
                  "cue"
                ],
                [
                  "In addition",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By contrast",
              "explain": "Wrong: \"By contrast\" introduces an opposing comparison, whereas lower cooling costs do not oppose reopening on August 4.",
              "jaExplain": "誤り: By contrast (対照的に) は対比関係がないため文脈に合いません。",
              "explainMarks": [
                [
                  "\"By contrast\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "By contrast (対照的に)",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "For instance",
              "explain": "Wrong: \"For instance\" introduces a specific example of the previous statement, not a separate benefit about energy savings.",
              "jaExplain": "誤り: For instance (例えば) は前文の再開日時の具体例ではないため不適です。",
              "explainMarks": [
                [
                  "\"For instance\"",
                  "trap"
                ],
                [
                  "specific example",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "For instance (例えば)",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p6-04",
      "family": "f04-p6-04-article-quarryfield-packaging-expansion",
      "part": 6,
      "range": [
        143,
        146
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "ARTICLE",
        "genre": "article",
        "title": "Quarryfield Packaging Industries to Open Second Wisconsin Plant",
        "meta": [
          [
            "Publication",
            "Midland Business Review"
          ],
          [
            "Date",
            "May 19"
          ],
          [
            "Section",
            "Industry News"
          ]
        ],
        "paragraphs": [
          [
            "MILWAUKEE (May 19) - Quarryfield Packaging Industries announced yesterday that it will open a second production facility in Madison this October to meet surging demand for its plant-fiber insulated shipping liners. Since launching the recyclable product line three years ago, the manufacturer ",
            {
              "blank": 143
            },
            " its regional food-delivery client base."
          ],
          [
            "Unlike conventional expanded-foam coolers, which occupy substantial landfill space, Quarryfield's molded cellulose panels break down naturally in municipal composting streams within sixty days. According to Chief Executive Kenji Matsumoto, grocery chains increasingly favor sustainable packaging even when initial unit prices are ",
            {
              "blank": 144
            },
            " higher."
          ],
          [
            "The 45,000-square-foot Madison plant will house four automated molding presses and create roughly sixty full-time technical roles. Operations Director Nadia Osei noted that hiring for equipment operators and quality ",
            {
              "blank": 145
            },
            " will begin in early July through the company's regional job portal."
          ],
          [
            {
              "cohesion": "backward",
              "text": "State commerce officials awarded the expansion project a $400,000 workforce training grant to help local community colleges prepare technicians for the new presses."
            },
            " ",
            {
              "blank": 146
            },
            " ",
            {
              "cohesion": "forward",
              "text": "With that extra capacity coming online, Quarryfield aims to fulfill holiday meal-kit orders across six Midwestern states without shipping backlogs."
            }
          ]
        ]
      },
      "blanks": [
        {
          "id": "f04-q143",
          "family": "f04-p6-q143-tense-has-doubled",
          "number": 143,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.tense.present-perfect-since",
          "skillTag": "Present Perfect With Since Phrase",
          "jaSkillTag": "Since 句と連動する現在完了形",
          "patternId": "p6.cross-sentence-tense",
          "evidence": "Since launching the recyclable product line three years ago, the manufacturer -------",
          "cohesionNote": "The opening time phrase \"Since launching the recyclable product line three years ago\" connects a past launch to the present growth explaining why a second plant is needed, requiring \"has doubled\".",
          "jaCohesionNote": "文頭の「3年前の発売以来 (Since launching ... three years ago)」が現在までの成長と第2工場建設の背景を示しているため、現在完了形 has doubled が必須です。",
          "cohesionNoteMarks": [
            [
              "\"Since launching the recyclable product line three years ago\"",
              "cue"
            ],
            [
              "\"has doubled\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "Since launching ... three years ago",
              "cue"
            ],
            [
              "現在完了形 has doubled",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "is doubling",
              "explain": "Wrong: Present progressive \"is doubling\" cannot pair with a \"Since ... three years ago\" time span.",
              "jaExplain": "誤り: 現在進行形 is doubling は「3年前以来」という完了期間を表す Since 句と不整合です。",
              "explainMarks": [
                [
                  "Present progressive \"is doubling\"",
                  "trap"
                ],
                [
                  "\"Since ... three years ago\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在進行形 is doubling",
                  "trap"
                ],
                [
                  "Since 句",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "has doubled",
              "explain": "Correct: Present perfect \"has doubled\" links the product launch three years ago directly to today's doubled client base.",
              "jaExplain": "正解: 3年前から現在までに顧客基盤が2倍になった実績を表す現在完了形 has doubled が正解です。",
              "explainMarks": [
                [
                  "Present perfect \"has doubled\"",
                  "answer"
                ],
                [
                  "three years ago",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在完了形 has doubled",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "will double",
              "explain": "Wrong: Future \"will double\" clashes with the past-to-present marker \"Since launching ... three years ago\".",
              "jaExplain": "誤り: 未来形 will double は過去起点の Since 句と時制が矛盾します。",
              "explainMarks": [
                [
                  "Future \"will double\"",
                  "trap"
                ],
                [
                  "\"Since launching ... three years ago\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未来形 will double",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "was doubling",
              "explain": "Wrong: Past progressive \"was doubling\" fails to connect the three-year growth span to the present announcement.",
              "jaExplain": "誤り: 過去進行形 was doubling では現在に至る継続的な拡大実績を表せません。",
              "explainMarks": [
                [
                  "Past progressive \"was doubling\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去進行形 was doubling",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q144",
          "family": "f04-p6-q144-vocab-moderately",
          "number": 144,
          "isInsertion": false,
          "correctKey": "A",
          "skill": "part6.vocab.degree-adverb",
          "skillTag": "Context Vocabulary (Degree Adverb)",
          "jaSkillTag": "比較級を修飾する程度副詞の語彙選択",
          "patternId": "p6.context-vocabulary",
          "evidence": "even when initial unit prices are ------- higher",
          "cohesionNote": "The concessive clause \"even when initial unit prices are ------- higher\" needs a degree adverb showing a modest cost premium that grocers still accept, making \"moderately\" exact.",
          "jaCohesionNote": "「初期単価がやや高くても持続可能な包装を選ぶ」という文脈で比較級 higher の程度を和らげる副詞 moderately (適度に・やや) が正解です。",
          "cohesionNoteMarks": [
            [
              "\"even when initial unit prices are ------- higher\"",
              "cue"
            ],
            [
              "\"moderately\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "比較級 higher",
              "cue"
            ],
            [
              "moderately (適度に・やや)",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "moderately",
              "explain": "Correct: Degree adverb \"moderately\" naturally modifies \"higher\" to describe a modest, acceptable price premium.",
              "jaExplain": "正解: 比較級 higher を修飾し「やや高い・ほどほどに高い」を表す程度副詞 moderately が正解です。",
              "explainMarks": [
                [
                  "Degree adverb \"moderately\"",
                  "answer"
                ],
                [
                  "\"higher\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "比較級 higher",
                  "cue"
                ],
                [
                  "程度副詞 moderately",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "urgently",
              "explain": "Wrong: Manner adverb \"urgently\" (with immediate priority) cannot modify the price comparison \"higher\".",
              "jaExplain": "誤り: urgently (緊急に) は価格差 higher の程度を表す語ではありません。",
              "explainMarks": [
                [
                  "Manner adverb \"urgently\"",
                  "trap"
                ],
                [
                  "\"higher\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "urgently (緊急に)",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "broadly",
              "explain": "Wrong: \"broadly\" means widely or generally and does not idiomatically modify \"higher\" for unit prices.",
              "jaExplain": "誤り: broadly (広く・大まかに) は単価の比較級 higher を修飾する程度副詞には不適です。",
              "explainMarks": [
                [
                  "\"broadly\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "broadly (広く・大まかに)",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "formerly",
              "explain": "Wrong: Time adverb \"formerly\" (previously) clashes with present tense \"are\" and the general market trend.",
              "jaExplain": "誤り: formerly (以前は) は現在形 are および現在の市場動向と矛盾します。",
              "explainMarks": [
                [
                  "Time adverb \"formerly\"",
                  "trap"
                ],
                [
                  "present tense \"are\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "formerly (以前は)",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q145",
          "family": "f04-p6-q145-wordform-inspectors",
          "number": 145,
          "isInsertion": false,
          "correctKey": "C",
          "skill": "part6.word-form.parallel-person-noun",
          "skillTag": "Word Form (Parallel Person Noun)",
          "jaSkillTag": "並列構造による職業・人物名詞の選択",
          "patternId": "p6.word-form-grammar",
          "evidence": "hiring for equipment operators and quality -------",
          "cohesionNote": "The hiring phrase pairs \"equipment operators and quality -------\", requiring a plural person noun (\"inspectors\") parallel to \"operators\", not the abstract activity \"inspection\".",
          "jaCohesionNote": "「設備オペレーターと品質検査員の採用 (hiring for equipment operators and quality ___)」の並列構造なので、operators と対になる複数人物名詞 inspectors が正解です。",
          "cohesionNoteMarks": [
            [
              "\"equipment operators and quality -------\"",
              "cue"
            ],
            [
              "plural person noun (\"inspectors\")",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "operators と対になる",
              "cue"
            ],
            [
              "複数人物名詞 inspectors",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "inspect",
              "explain": "Wrong: Base verb \"inspect\" cannot pair with the plural job title \"equipment operators\" after \"hiring for\".",
              "jaExplain": "誤り: 動詞原形 inspect は hiring for の後ろで職業名と並列できません。",
              "explainMarks": [
                [
                  "Base verb \"inspect\"",
                  "trap"
                ],
                [
                  "\"equipment operators\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動詞原形 inspect",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "inspected",
              "explain": "Wrong: Past verb or participle \"inspected\" is not a job role being recruited.",
              "jaExplain": "誤り: 過去形・過去分詞 inspected は採用職種を表す名詞ではありません。",
              "explainMarks": [
                [
                  "\"inspected\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "inspected",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "inspectors",
              "explain": "Correct: Plural agent noun \"inspectors\" matches \"equipment operators\" as a technical role recruited for the new plant.",
              "jaExplain": "正解: equipment operators と並列する複数職種名「品質検査員」を表す inspectors が正解です。",
              "explainMarks": [
                [
                  "Plural agent noun \"inspectors\"",
                  "answer"
                ],
                [
                  "\"equipment operators\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "equipment operators と並列",
                  "cue"
                ],
                [
                  "inspectors",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "inspection",
              "explain": "Wrong: Abstract noun \"inspection\" names a process rather than the workers hired alongside \"equipment operators\".",
              "jaExplain": "誤り: 抽象名詞 inspection (検査作業) では直前の人物名詞 equipment operators と並列関係が崩れます。",
              "explainMarks": [
                [
                  "Abstract noun \"inspection\"",
                  "trap"
                ],
                [
                  "\"equipment operators\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "抽象名詞 inspection",
                  "trap"
                ],
                [
                  "人物名詞 equipment operators",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q146",
          "family": "f04-p6-q146-insertion-commercial-production",
          "number": 146,
          "isInsertion": true,
          "correctKey": "D",
          "skill": "part6.insertion.closing-bridge",
          "skillTag": "Closing Bidirectional Sentence Insertion",
          "jaSkillTag": "最終段落の前後文脈による文挿入",
          "patternId": "p6.sentence-insertion",
          "evidence": "prepare technicians for the new presses ... With that extra capacity coming online ... holiday meal-kit orders",
          "cohesionNote": "Backward anchor describes training technicians for the new presses; forward anchor refers to \"that extra capacity coming online\" for \"holiday meal-kit orders\". Option D bridges both by forecasting \"full commercial production ... before the winter peak\".",
          "jaCohesionNote": "前文の新設備向け技術者育成を受け、後文の「その追加生産能力の稼働 (that extra capacity coming online)」と「年末商戦の受注 (holiday meal-kit orders)」に直結する「冬の繁忙期前の本格稼働」を述べる D が正解です。",
          "cohesionNoteMarks": [
            [
              "\"that extra capacity coming online\"",
              "cue"
            ],
            [
              "\"holiday meal-kit orders\"",
              "cue"
            ],
            [
              "Option D",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "that extra capacity coming online",
              "cue"
            ],
            [
              "holiday meal-kit orders",
              "cue"
            ],
            [
              "D が正解",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Several nearby restaurants recently opened outdoor patios along the downtown waterfront promenade.",
              "explain": "Wrong: Unrelated local restaurant news has no connection to Quarryfield's factory training grant or holiday production.",
              "jaExplain": "誤り: 近隣レストランのテラス席の話題は工場の訓練助成金や生産開始と無関係です。",
              "explainMarks": [
                [
                  "Unrelated local restaurant news",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "近隣レストランのテラス席の話題",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Consequently, Quarryfield has decided to suspend all factory construction until next spring.",
              "explain": "Wrong: Contradicts both the October opening timeline and \"that extra capacity coming online\" in the closing sentence.",
              "jaExplain": "誤り: 来春まで建設中断という内容は、10月開設予定とも次文の追加能力稼働とも完全に矛盾します。",
              "explainMarks": [
                [
                  "Contradicts",
                  "trap"
                ],
                [
                  "\"that extra capacity coming online\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来春まで建設中断",
                  "trap"
                ],
                [
                  "次文の追加能力稼働とも完全に矛盾",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Last summer, municipal recycling centers temporarily paused glass collection during equipment repairs.",
              "explain": "Wrong: Past glass-recycling outage is off-topic and does not supply the antecedent for \"that extra capacity coming online\".",
              "jaExplain": "誤り: 昨夏のガラス回収停止の話題では直後の that extra capacity coming online の先行詞になりません。",
              "explainMarks": [
                [
                  "off-topic",
                  "trap"
                ],
                [
                  "\"that extra capacity coming online\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昨夏のガラス回収停止の話題",
                  "trap"
                ],
                [
                  "that extra capacity coming online",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Company leaders expect full commercial production to begin before the winter peak.",
              "explain": "Correct: Connects October plant readiness and workforce training directly to \"that extra capacity coming online\" and \"holiday meal-kit orders\".",
              "jaExplain": "正解: 冬の繁忙期前に本格商業生産が始まる見通しを示すことで、直後の「追加生産能力の稼働」と「ホリデー向け受注」へ完璧に橋渡しします。",
              "explainMarks": [
                [
                  "\"that extra capacity coming online\"",
                  "cue"
                ],
                [
                  "\"holiday meal-kit orders\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "本格商業生産",
                  "cue"
                ],
                [
                  "追加生産能力の稼働",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    }
  ],
  "part7": [
    {
      "id": "f04-p7-s01",
      "part": 7,
      "family": "f04-p7-set-alderbrook-freight-elevator",
      "setType": "single",
      "range": [
        147,
        148
      ],
      "docs": [
        {
          "id": "f04-p7-s01-doc",
          "tabLabel": "Building Notice",
          "genre": "notice",
          "badge": "TENANT OPERATIONS NOTICE",
          "title": "Temporary Delivery Procedures During East Wing Freight-Elevator Upgrade",
          "meta": [
            [
              "Building",
              "Alderbrook Commerce Tower, Portland"
            ],
            [
              "Maintenance Window",
              "Monday, April 13 through Friday, April 17"
            ],
            [
              "Contractor",
              "Ridgeline Lift Engineering"
            ]
          ],
          "paragraphs": [
            "Beginning at 7:00 A.M. on Monday, April 13, technicians from Ridgeline Lift Engineering will modernize the drive motors and control panels on the East Wing freight elevator. The elevator will remain out of service continuously through 6:00 P.M. on Friday, April 17.",
            "During this five-day work window, all loading-dock shipments exceeding 50 kilograms must be scheduled between 5:30 A.M. and 8:00 A.M. using the South Service Lift. Tenants must reserve a 30-minute dock and lift slot through the online tenant portal at least 24 hours in advance.",
            "Small courier parcels, including envelopes and cartons under 15 kilograms, may be dropped off at the ground-floor lobby concierge desk between 8:00 A.M. and 6:00 P.M. without a reservation. Central atrium passenger elevators will run on normal schedules but remain strictly closed to wheeled carts, dollies, and pallets."
          ],
          "footerNote": "Tenants with recurring daily vendor deliveries should contact Building Operations Manager Nora Takahashi at n.takahashi@alderbrooktower.com."
        }
      ],
      "questions": [
        {
          "id": "f04-q147",
          "family": "f04-q147-elevator-notice-purpose",
          "number": 147,
          "docIndex": 0,
          "prompt": "What is the main purpose of the notice?",
          "skill": "p7.purpose-scanning",
          "skillTag": "Notice Main Purpose",
          "jaSkillTag": "掲示の主目的把握",
          "patternId": "p7.main-purpose-audience",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Temporary Delivery Procedures During East Wing Freight-Elevator Upgrade",
            "modernize the drive motors and control panels on the East Wing freight elevator"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "To announce a permanent change in building concierge operating hours",
              "explain": "Wrong: The concierge desk hours (8:00 A.M. to 6:00 P.M.) are not being permanently changed; the notice covers a five-day elevator project.",
              "jaExplain": "誤り: コンシェルジュの営業時間の恒久変更ではなく、5日間のエレベーター改修に伴う一時的な搬入案内です。",
              "explainMarks": [
                [
                  "not being permanently changed",
                  "trap"
                ],
                [
                  "five-day elevator project",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "営業時間の恒久変更ではなく",
                  "trap"
                ],
                [
                  "5日間のエレベーター改修に伴う一時的な搬入案内",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To inform tenants of temporary delivery rules during an elevator upgrade",
              "explain": "Correct: Summarizes the April 13-17 freight-elevator modernization and the temporary scheduling procedures for heavy shipments and small parcels.",
              "jaExplain": "正解: 4月13日〜17日の貨物用エレベーター改修工事に伴う一時的な搬入・配送ルールをテナントへ周知する掲示です。",
              "explainMarks": [
                [
                  "April 13-17 freight-elevator modernization",
                  "answer"
                ],
                [
                  "temporary scheduling procedures for heavy shipments and small parcels",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月13日〜17日の貨物用エレベーター改修工事に伴う",
                  "answer"
                ],
                [
                  "一時的な搬入・配送ルールをテナントへ周知する掲示",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To notify visitors that central passenger elevators will close for repairs",
              "explain": "Wrong: Paragraph 3 explicitly states that central atrium passenger elevators will run on normal schedules throughout the work window.",
              "jaExplain": "誤り: 第3段落に中央アトリウムの乗用エレベーターは通常どおり運行すると明記されています。",
              "explainMarks": [
                [
                  "central atrium passenger elevators will run on normal schedules",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乗用エレベーターは通常どおり運行すると明記",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To introduce a newly hired building operations manager to office staff",
              "explain": "Wrong: Nora Takahashi is listed in the footer as the contact for recurring vendor deliveries, not introduced as a new hire.",
              "jaExplain": "誤り: Nora Takahashi は定期納品の問い合わせ先として記載されているだけで、新任紹介ではありません。",
              "explainMarks": [
                [
                  "contact for recurring vendor deliveries",
                  "cue"
                ],
                [
                  "not introduced as a new hire",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定期納品の問い合わせ先",
                  "cue"
                ],
                [
                  "新任紹介ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q148",
          "family": "f04-q148-heavy-shipment-action",
          "number": 148,
          "docIndex": 0,
          "prompt": "What must a tenant do to receive a 75-kilogram equipment delivery on April 15?",
          "skill": "p7.required-action",
          "skillTag": "Conditional Procedure",
          "jaSkillTag": "条件付き手続きの把握",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "all loading-dock shipments exceeding 50 kilograms must be scheduled between 5:30 A.M. and 8:00 A.M. using the South Service Lift",
            "reserve a 30-minute dock and lift slot through the online tenant portal at least 24 hours in advance"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Leave the shipment at the ground-floor lobby concierge desk before noon",
              "explain": "Wrong: The concierge desk accepts only small courier parcels under 15 kilograms, not a 75-kilogram equipment shipment.",
              "jaExplain": "誤り: コンシェルジュが受け付けるのは15kg未満の小型荷物のみで、75kgの機材搬入には使えません。",
              "explainMarks": [
                [
                  "only small courier parcels under 15 kilograms",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "15kg未満の小型荷物のみ",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Transport the equipment upstairs on a dolly using a passenger elevator",
              "explain": "Wrong: Paragraph 3 states that passenger elevators remain strictly closed to wheeled carts, dollies, and pallets.",
              "jaExplain": "誤り: 乗用エレベーターへの台車（dollies）やパレットの持ち込みは厳禁と明記されています。",
              "explainMarks": [
                [
                  "strictly closed to wheeled carts, dollies, and pallets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "台車（dollies）やパレットの持ち込みは厳禁",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Ask Ridgeline Lift Engineering technicians to inspect the crate upon arrival",
              "explain": "Wrong: Ridgeline Lift Engineering is upgrading the East Wing elevator; tenants do not ask its technicians to inspect deliveries.",
              "jaExplain": "誤り: Ridgeline Lift Engineering は改修業者であり、搬入貨物の検品担当ではありません。",
              "explainMarks": [
                [
                  "upgrading the East Wing elevator",
                  "cue"
                ],
                [
                  "not ask its technicians to inspect deliveries",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "改修業者であり",
                  "cue"
                ],
                [
                  "搬入貨物の検品担当ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Reserve an early-morning lift slot online at least one day ahead",
              "explain": "Correct: Because 75 kilograms exceeds 50 kilograms and April 15 falls inside April 13-17, the tenant must book a 5:30-8:00 A.M. South Service Lift slot online at least 24 hours ahead.",
              "jaExplain": "正解: 75kgは50kg超のため、4月13日〜17日の期間中は24時間以上前にオンラインポータルで早朝（5:30〜8:00 A.M.）のSouth Service Lift枠を予約する必要があります。",
              "explainMarks": [
                [
                  "book a 5:30-8:00 A.M. South Service Lift slot online at least 24 hours ahead",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "24時間以上前にオンラインポータルで早朝（5:30〜8:00 A.M.）のSouth Service Lift枠を予約",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s02",
      "part": 7,
      "family": "f04-p7-set-solstice-optical-flyer",
      "setType": "single",
      "range": [
        149,
        150
      ],
      "docs": [
        {
          "id": "f04-p7-s02-doc",
          "tabLabel": "Promotional Flyer",
          "genre": "ad",
          "badge": "SPRING PROMOTION · SOLSTICE OPTICAL STUDIO",
          "title": "Refresh Your Vision With Our Spring Eyewear Trade-In Event",
          "subtitle": "May 1 through May 24 · Capitol Hill & Ballard Locations, Seattle",
          "paragraphs": [
            "Bring any intact pair of prescription eyeglasses or sunglasses to Solstice Optical Studio during our Spring Trade-In Event and receive a $60 credit toward a new complete pair of frames and anti-reflective lenses. Every donated pair is sanitized, cataloged, and shipped to rural community clinics through our nonprofit partner, Vision Bridge Outreach.",
            "Visiting Solstice Optical Studio for the first time? Schedule a comprehensive eye examination with optometrist Dr. Hannah Ross before May 15 and receive complimentary blue-light filter lens coating (regularly $45) when you place an order for new prescription glasses. Appointments may be booked online at www.solsticeopticalstudio.com using code SPRINGLENS25."
          ],
          "footerNote": "*Trade-in credit applies only to complete frame-and-lens purchases totaling $220 or more before tax and cannot be combined with vision-insurance copay discounts or clearance frame markdowns. Limit one trade-in credit per customer."
        }
      ],
      "questions": [
        {
          "id": "f04-q149",
          "family": "f04-q149-optical-first-time-bonus",
          "number": 149,
          "docIndex": 0,
          "prompt": "How can a first-time client obtain free blue-light filter lens coating?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Promotional Eligibility",
          "jaSkillTag": "特典適用条件の照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Schedule a comprehensive eye examination with optometrist Dr. Hannah Ross before May 15 and receive complimentary blue-light filter lens coating (regularly $45) when you place an order for new prescription glasses"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "By booking an eye exam before May 15 and ordering new glasses",
              "explain": "Correct: Matches paragraph 2 verbatim in meaning: new clients who schedule an exam with Dr. Hannah Ross before May 15 and order new prescription glasses get the coating free.",
              "jaExplain": "正解: 初回顧客が5月15日前にDr. Hannah Rossの視力検査を予約し、新しい度付き眼鏡を注文するとブルーライトカット加工が無料になります。",
              "explainMarks": [
                [
                  "schedule an exam with Dr. Hannah Ross before May 15 and order new prescription glasses",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5月15日前にDr. Hannah Rossの視力検査を予約し、新しい度付き眼鏡を注文",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By donating two intact pairs of sunglasses to Vision Bridge Outreach",
              "explain": "Wrong: Donating eyewear earns a $60 trade-in credit (limit one per customer), not the complimentary blue-light coating.",
              "jaExplain": "誤り: 眼鏡の寄付で得られるのは$60の下取りクレジット（1人1回まで）であり、ブルーライト加工無料特典の条件ではありません。",
              "explainMarks": [
                [
                  "earns a $60 trade-in credit",
                  "trap"
                ],
                [
                  "not the complimentary blue-light coating",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$60の下取りクレジット",
                  "trap"
                ],
                [
                  "ブルーライト加工無料特典の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By spending at least $220 on clearance frames before May 24",
              "explain": "Wrong: The $220 minimum applies to the trade-in credit, and clearance frames are excluded from the trade-in offer.",
              "jaExplain": "誤り: $220以上の条件は下取りクレジット用であり、クリアランス対象フレームは併用不可です。",
              "explainMarks": [
                [
                  "applies to the trade-in credit",
                  "trap"
                ],
                [
                  "clearance frames are excluded",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "下取りクレジット用であり",
                  "trap"
                ],
                [
                  "クリアランス対象フレームは併用不可",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By presenting a vision-insurance card at either Seattle clinic location",
              "explain": "Wrong: Vision-insurance copay discounts are mentioned only in the fine print as an exclusion from the trade-in credit.",
              "jaExplain": "誤り: 視力保険割引は注記に下取りクレジットとの併用不可条件として記載されているだけです。",
              "explainMarks": [
                [
                  "mentioned only in the fine print as an exclusion",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "注記に下取りクレジットとの併用不可条件として記載",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q150",
          "family": "f04-q150-optical-fine-print",
          "number": 150,
          "docIndex": 0,
          "prompt": "What restriction applies to the $60 eyewear trade-in credit?",
          "skill": "p7.fine-print-restriction",
          "skillTag": "Fine-Print Exclusion",
          "jaSkillTag": "注記の制限条件確認",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Trade-in credit applies only to complete frame-and-lens purchases totaling $220 or more before tax and cannot be combined with vision-insurance copay discounts or clearance frame markdowns"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "It is available exclusively at the studio's Capitol Hill branch",
              "explain": "Wrong: The subtitle lists both the Capitol Hill and Ballard locations in Seattle without limiting the offer to one branch.",
              "jaExplain": "誤り: サブタイトルにCapitol Hill店とBallard店の両方が記載されており、1店舗限定ではありません。",
              "explainMarks": [
                [
                  "both the Capitol Hill and Ballard locations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Capitol Hill店とBallard店の両方",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It can be redeemed only by returning clients who already have files",
              "explain": "Wrong: The trade-in event is open to any customer bringing an intact pair; the first-time restriction applies only to the free lens coating.",
              "jaExplain": "誤り: 下取りは既存顧客限定ではなく誰でも利用でき、初回限定なのはブルーライト加工特典です。",
              "explainMarks": [
                [
                  "open to any customer",
                  "trap"
                ],
                [
                  "first-time restriction applies only to the free lens coating",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "既存顧客限定ではなく",
                  "trap"
                ],
                [
                  "初回限定なのはブルーライト加工特典",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It cannot be paired with insurance discounts or clearance markdowns",
              "explain": "Correct: Paraphrases the asterisked fine print stating the credit cannot be combined with vision-insurance copay discounts or clearance frame markdowns.",
              "jaExplain": "正解: アスタリスク注記に、視力保険の自己負担割引やクリアランス価格のフレームとは併用できないと明記されています。",
              "explainMarks": [
                [
                  "cannot be combined with vision-insurance copay discounts or clearance frame markdowns",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "視力保険の自己負担割引やクリアランス価格のフレームとは併用できない",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It requires customers to donate lenses originally bought at Solstice",
              "explain": "Wrong: Paragraph 1 welcomes any intact pair of prescription eyeglasses or sunglasses, regardless of where they were bought.",
              "jaExplain": "誤り: 第1段落には破損のない度付き眼鏡またはサングラスであれば何でも対象とあり、当店購入品限定ではありません。",
              "explainMarks": [
                [
                  "any intact pair of prescription eyeglasses or sunglasses",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "破損のない度付き眼鏡またはサングラスであれば何でも対象",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s03",
      "part": 7,
      "family": "f04-p7-set-verve-catering-email",
      "setType": "single",
      "range": [
        151,
        153
      ],
      "docs": [
        {
          "id": "f04-p7-s03-doc",
          "tabLabel": "Catering E-Mail",
          "genre": "email",
          "badge": "E-MAIL · VERVE CATERING CO.",
          "title": "Updated Luncheon Headcount and Kitchen Setup - June 11 Forum",
          "meta": [
            [
              "From",
              "Owen Wallace <o.wallace@vervecatering.com>"
            ],
            [
              "To",
              "Sonia Rivera <s.rivera@cascadiabioforum.org>"
            ],
            [
              "Cc",
              "Priya Sharma <p.sharma@vervecatering.com>"
            ],
            [
              "Date",
              "Tuesday, June 2"
            ],
            [
              "Attachment",
              "Cascadia_Menu_Rev3.pdf"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Rivera,",
            "Thank you for sending the updated attendee figures for the Cascadia Bioscience Forum luncheon on Thursday, June 11. I have adjusted your catering order from 110 to 135 guests, including the 18 vegan and 9 gluten-free boxed lunches you requested.",
            "Because the venue's third-floor pantry does not have commercial convection ovens, our culinary staff will prepare all hot entrees at our central commissary and transport them in insulated thermal cabinets scheduled to arrive at 10:15 A.M. Adding 25 guests moves the event into our next service tier, so we have assigned one additional floor server for four hours. You will see that staffing line reflected in the attached revised estimate (Cascadia_Menu_Rev3.pdf).",
            "Please note that while individual dietary substitutions remain free through Tuesday, June 9, your total headcount cannot be lowered after 4:00 P.M. on Friday, June 5. To make sure our delivery van clears building security smoothly on the morning of June 11, could you reply with the loading-bay access code as soon as the venue manager sends it over?",
            "Best regards, Owen Wallace, Event Operations Coordinator, Verve Catering Co."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q151",
          "family": "f04-q151-catering-offsite-cooking",
          "number": 151,
          "docIndex": 0,
          "prompt": "Why will Verve Catering Co. prepare the hot entrees off-site?",
          "skill": "p7.detail-cause",
          "skillTag": "Cause-and-Effect Detail",
          "jaSkillTag": "理由・原因の言い換え照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Because the venue's third-floor pantry does not have commercial convection ovens, our culinary staff will prepare all hot entrees at our central commissary"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "The venue security office restricts delivery vans after 10:15 A.M.",
              "explain": "Wrong: 10:15 A.M. is the scheduled arrival time of the insulated thermal cabinets, not a security restriction preventing on-site cooking.",
              "jaExplain": "誤り: 10:15 A.M.は保温キャビネットの搬入予定時刻であり、会場調理ができない理由ではありません。",
              "explainMarks": [
                [
                  "scheduled arrival time of the insulated thermal cabinets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保温キャビネットの搬入予定時刻であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The extra vegan meals require specialized separation equipment",
              "explain": "Wrong: The email mentions 18 vegan and 9 gluten-free boxed lunches, not specialized separation equipment as the reason for off-site cooking.",
              "jaExplain": "誤り: ヴィーガン食やグルテンフリー食の記載はありますが、会場外調理の理由ではありません。",
              "explainMarks": [
                [
                  "not specialized separation equipment as the reason",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会場外調理の理由ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The forum venue's pantry lacks commercial convection ovens",
              "explain": "Correct: Directly paraphrases paragraph 3 stating that the venue's third-floor pantry does not have commercial convection ovens.",
              "jaExplain": "正解: 会場3階のパントリーに業務用コンベクションオーブンがないため、セントラルキッチンで調理すると説明しています。",
              "explainMarks": [
                [
                  "venue's third-floor pantry does not have commercial convection ovens",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会場3階のパントリーに業務用コンベクションオーブンがないため",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The catering staff needs four hours to unpack thermal cabinets",
              "explain": "Wrong: Four hours is the shift duration for the additional floor server, not unpacking time for thermal cabinets.",
              "jaExplain": "誤り: 4時間は追加配置されるフロアスタッフの勤務時間であり、搬入準備時間ではありません。",
              "explainMarks": [
                [
                  "shift duration for the additional floor server",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加配置されるフロアスタッフの勤務時間",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q152",
          "family": "f04-q152-catering-not-mentioned",
          "number": 152,
          "docIndex": 0,
          "prompt": "Which of the following is NOT mentioned as a detail of the June 11 luncheon order?",
          "skill": "p7.not-except",
          "skillTag": "NOT Elimination",
          "jaSkillTag": "NOT消去問題",
          "patternId": "p7.not-except-elimination",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "adjusted your catering order from 110 to 135 guests, including the 18 vegan and 9 gluten-free boxed lunches",
            "assigned one additional floor server for four hours"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "An increase of twenty-five guests over the earlier estimate",
              "explain": "Wrong: Mentioned in paragraph 2 and 3 (order adjusted from 110 to 135 guests, adding 25 guests).",
              "jaExplain": "誤り: 110名から135名へ25名増員されたことが本文に明記されています。",
              "explainMarks": [
                [
                  "adjusted from 110 to 135 guests",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "110名から135名へ25名増員",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An extended afternoon coffee break for forum speakers",
              "explain": "Correct: No afternoon coffee break or speaker schedule extension appears anywhere in the email.",
              "jaExplain": "正解: 講演者向けの午後のコーヒーブレイク延長については本文に一切記載がありません。",
              "explainMarks": [
                [
                  "No afternoon coffee break or speaker schedule extension appears anywhere",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午後のコーヒーブレイク延長については本文に一切記載がありません",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Special boxed meals prepared for guests with dietary needs",
              "explain": "Wrong: Mentioned in paragraph 2 (18 vegan and 9 gluten-free boxed lunches).",
              "jaExplain": "誤り: ヴィーガン18食・グルテンフリー9食の特別ボックスランチが明記されています。",
              "explainMarks": [
                [
                  "18 vegan and 9 gluten-free boxed lunches",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ヴィーガン18食・グルテンフリー9食",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An extra server scheduled because of the higher headcount",
              "explain": "Wrong: Mentioned in paragraph 3 (one additional floor server assigned for four hours due to the next service tier).",
              "jaExplain": "誤り: 人数増加によりフロアスタッフ1名を4時間追加することが記載されています。",
              "explainMarks": [
                [
                  "one additional floor server assigned for four hours",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フロアスタッフ1名を4時間追加",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q153",
          "family": "f04-q153-catering-required-action",
          "number": 153,
          "docIndex": 0,
          "prompt": "What does Mr. Wallace ask Ms. Rivera to send him?",
          "skill": "p7.required-action",
          "skillTag": "Requested Follow-Up",
          "jaSkillTag": "依頼内容の確認",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "could you reply with the loading-bay access code as soon as the venue manager sends it over?"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "A signed copy of the revised catering contract by Friday",
              "explain": "Wrong: Friday at 4:00 P.M. is the deadline for reducing total headcount, not a request for a signed contract.",
              "jaExplain": "誤り: 金曜4:00 P.M.は人数削減の締切であり、契約書署名の依頼ではありません。",
              "explainMarks": [
                [
                  "deadline for reducing total headcount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "人数削減の締切であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A list of individual dietary substitutions by June 5",
              "explain": "Wrong: Dietary substitutions remain free until Tuesday, June 9, and Mr. Wallace does not request a new list by June 5.",
              "jaExplain": "誤り: 食事変更の無料期限は6月9日であり、6月5日までのリスト提出依頼ではありません。",
              "explainMarks": [
                [
                  "free until Tuesday, June 9",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料期限は6月9日",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Contact details for the building's third-floor pantry manager",
              "explain": "Wrong: He mentions waiting for the venue manager to send the code to Ms. Rivera, not asking for a pantry manager's contact info.",
              "jaExplain": "誤り: 会場管理者から届いたコードの共有を頼んでおり、パントリー担当者の連絡先は求めていません。",
              "explainMarks": [
                [
                  "waiting for the venue manager to send the code",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "コードの共有を頼んでおり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The entry code required for the delivery van at the loading bay",
              "explain": "Correct: Directly matches the closing request in paragraph 4 asking Ms. Rivera to reply with the loading-bay access code.",
              "jaExplain": "正解: 最終段落で、搬入バンが円滑に入れるよう搬入口のアクセスコード（loading-bay access code）を返信してほしいと依頼しています。",
              "explainMarks": [
                [
                  "reply with the loading-bay access code",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "搬入口のアクセスコード（loading-bay access code）を返信",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s04",
      "part": 7,
      "family": "f04-p7-set-tamarack-sidewalk-chat",
      "setType": "single",
      "range": [
        154,
        156
      ],
      "docs": [
        {
          "id": "f04-p7-s04-doc",
          "tabLabel": "Text Message Chain",
          "genre": "chat",
          "badge": "WORKPLACE CHAT · TAMARACK OUTDOOR GEAR",
          "title": "Sidewalk Sale Setup: Caleb Sato & Mina Vargas",
          "messages": [
            {
              "sender": "Caleb Sato",
              "time": "9:04 A.M.",
              "alt": false,
              "text": "Morning Mina! Did the shipment of folding camping tables from Northwind Paddleworks arrive at the back dock yet? We need six of them for the outdoor clearance accessories display before doors open at 10:00."
            },
            {
              "sender": "Mina Vargas",
              "time": "9:06 A.M.",
              "alt": true,
              "text": "The truck just pulled away, and there is a surprise. They dropped off all twenty inflatable kayaks we ordered, plus the paddle racks, but the bill of lading shows the folding tables are back-ordered until Wednesday."
            },
            {
              "sender": "Caleb Sato",
              "time": "9:08 A.M.",
              "alt": false,
              "text": "Oh, that leaves us with nowhere to display the lanterns, camp stoves, and hydration packs outside. Should I drive over to our Cedar Avenue branch and borrow their demo tables?"
            },
            {
              "sender": "Mina Vargas",
              "time": "9:10 A.M.",
              "alt": true,
              "text": "Cedar Avenue is running the exact same sidewalk sale this weekend."
            },
            {
              "sender": "Caleb Sato",
              "time": "9:12 A.M.",
              "alt": false,
              "text": "Good catch. Wait - we still have five stackable cedar display crates in the basement stockroom from last autumn's boot showcase, right? If we drape extra canvas tarps over them, they would make sturdy counters."
            },
            {
              "sender": "Mina Vargas",
              "time": "9:14 A.M.",
              "alt": true,
              "text": "Actually, there are seven of those crates down there, and they are already on rolling casters. I am unlocking the freight elevator right now."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q154",
          "family": "f04-q154-tamarack-missing-item",
          "number": 154,
          "docIndex": 0,
          "prompt": "What item was missing from the Northwind Paddleworks delivery?",
          "skill": "p7.chat-detail",
          "skillTag": "Chat Fact Detail",
          "jaSkillTag": "チャット内の事実確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "the bill of lading shows the folding tables are back-ordered until Wednesday"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Folding tables needed for the outdoor merchandise display",
              "explain": "Correct: At 9:06 A.M., Ms. Vargas reports that the folding tables are back-ordered until Wednesday, even though the kayaks and paddle racks arrived.",
              "jaExplain": "正解: 9:06 A.M.の返信で、カヤックとパドルラックは届いたものの折りたたみテーブルは水曜まで入荷待ち（back-ordered）だと伝えています。",
              "explainMarks": [
                [
                  "folding tables are back-ordered until Wednesday",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "折りたたみテーブルは水曜まで入荷待ち（back-ordered）",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Inflatable kayaks ordered for the weekend sidewalk event",
              "explain": "Wrong: Ms. Vargas confirms at 9:06 A.M. that the truck dropped off all twenty inflatable kayaks they ordered.",
              "jaExplain": "誤り: 注文した20艇のインフレータブルカヤックはすべて納品されたと報告されています。",
              "explainMarks": [
                [
                  "dropped off all twenty inflatable kayaks",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "20艇のインフレータブルカヤックはすべて納品された",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Extra canvas tarps requested for the clearance accessories",
              "explain": "Wrong: Mr. Sato notes at 9:12 A.M. that the store already has extra canvas tarps available to drape over crates.",
              "jaExplain": "誤り: 予備のキャンバスシートは店内に既にあると9:12 A.M.に述べられており、未着品ではありません。",
              "explainMarks": [
                [
                  "already has extra canvas tarps available",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予備のキャンバスシートは店内に既にある",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Rolling paddle racks scheduled for the store's back dock",
              "explain": "Wrong: Ms. Vargas confirms at 9:06 A.M. that the paddle racks arrived along with the kayaks.",
              "jaExplain": "誤り: パドルラックはカヤックと一緒に届いたと9:06 A.M.に確認されています。",
              "explainMarks": [
                [
                  "paddle racks arrived along with the kayaks",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パドルラックはカヤックと一緒に届いた",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q155",
          "family": "f04-q155-tamarack-writer-intent",
          "number": 155,
          "docIndex": 0,
          "prompt": "At 9:10 A.M., what does Ms. Vargas mean when she writes, \"Cedar Avenue is running the exact same sidewalk sale this weekend\"?",
          "skill": "p7.chat-writer-intent",
          "skillTag": "Chat Writer Intention",
          "jaSkillTag": "チャットの書き手意図",
          "patternId": "p7.chat-writer-intent",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "Should I drive over to our Cedar Avenue branch and borrow their demo tables?",
            "Cedar Avenue is running the exact same sidewalk sale this weekend."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "She wants to send customers over to the Cedar Avenue store.",
              "explain": "Wrong: She is replying to Mr. Sato's question about borrowing demo tables, not proposing redirecting shoppers.",
              "jaExplain": "誤り: デモ用テーブルを借りられるかという質問への返答であり、顧客を他店へ誘導する意図ではありません。",
              "explainMarks": [
                [
                  "replying to Mr. Sato's question about borrowing demo tables",
                  "cue"
                ],
                [
                  "not proposing redirecting shoppers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "デモ用テーブルを借りられるかという質問への返答",
                  "cue"
                ],
                [
                  "顧客を他店へ誘導する意図ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She thinks Northwind Paddleworks delivered the tables there by mistake.",
              "explain": "Wrong: At 9:06 A.M., she already confirmed from the bill of lading that the tables are back-ordered until Wednesday.",
              "jaExplain": "誤り: テーブルが水曜まで欠品であることは既に船荷証券で確認済みで、誤配の推測ではありません。",
              "explainMarks": [
                [
                  "confirmed from the bill of lading that the tables are back-ordered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水曜まで欠品であることは既に船荷証券で確認済み",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She suggests combining both branches' clearance inventories outdoors.",
              "explain": "Wrong: Neither colleague proposes merging inventory between stores; Mr. Sato responds 'Good catch' and switches to an in-store backup.",
              "jaExplain": "誤り: 2店舗の在庫統合ではなく、Calebが「Good catch」と納得して店内の代替案へ切り替えています。",
              "explainMarks": [
                [
                  "Neither colleague proposes merging inventory",
                  "trap"
                ],
                [
                  "switches to an in-store backup",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2店舗の在庫統合ではなく",
                  "trap"
                ],
                [
                  "店内の代替案へ切り替えています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She believes the other branch will not have spare tables to lend.",
              "explain": "Correct: Because Cedar Avenue is holding the same sidewalk sale, it will need its own demo tables, explaining why borrowing from them is not feasible.",
              "jaExplain": "正解: Cedar Avenue店も同じ週末セールを開催中なので、自分たちのデモ用テーブルが必要で貸し出す余裕はないという意味です。",
              "explainMarks": [
                [
                  "holding the same sidewalk sale",
                  "answer"
                ],
                [
                  "need its own demo tables",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "同じ週末セールを開催中",
                  "answer"
                ],
                [
                  "貸し出す余裕はないという意味",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q156",
          "family": "f04-q156-tamarack-next-action",
          "number": 156,
          "docIndex": 0,
          "prompt": "What will Ms. Vargas most likely do next?",
          "skill": "p7.inference-next",
          "skillTag": "Implied Next Step",
          "jaSkillTag": "次の行動の推測",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "there are seven of those crates down there, and they are already on rolling casters. I am unlocking the freight elevator right now."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Phone Northwind Paddleworks to cancel the Wednesday delivery",
              "explain": "Wrong: Neither person mentions canceling the back-ordered table shipment arriving Wednesday.",
              "jaExplain": "誤り: 水曜入荷予定のテーブル注文をキャンセルする話は出ていません。",
              "explainMarks": [
                [
                  "Neither person mentions canceling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "注文をキャンセルする話は出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Bring wooden display crates up from the basement stockroom",
              "explain": "Correct: After confirming there are seven cedar crates on casters downstairs, she says she is unlocking the freight elevator right now to retrieve them.",
              "jaExplain": "正解: 地下倉庫にキャスター付きの木箱が7個あると確認した直後に貨物用エレベーターの鍵を開けているため、地下から木箱を運び上げる行動が推測されます。",
              "explainMarks": [
                [
                  "seven cedar crates on casters downstairs",
                  "answer"
                ],
                [
                  "unlocking the freight elevator right now",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地下倉庫にキャスター付きの木箱が7個",
                  "answer"
                ],
                [
                  "地下から木箱を運び上げる行動",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Postpone opening the store entrance until later in the morning",
              "explain": "Wrong: They adopt the crate workaround specifically so the outdoor display will be ready before doors open at 10:00.",
              "jaExplain": "誤り: 10時の開店前に間に合わせるための代替策であり、開店時刻を遅らせる予定はありません。",
              "explainMarks": [
                [
                  "ready before doors open at 10:00",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10時の開店前に間に合わせるための代替策",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Move the twenty inflatable kayaks into the basement stockroom",
              "explain": "Wrong: The kayaks are for the weekend sale, not being stored away; the freight elevator is being unlocked to fetch the crates.",
              "jaExplain": "誤り: カヤックを地下へ片付けるのではなく、地下にある陳列用木箱を取りに行くためにエレベーターを開けています。",
              "explainMarks": [
                [
                  "not being stored away",
                  "trap"
                ],
                [
                  "fetch the crates",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "カヤックを地下へ片付けるのではなく",
                  "trap"
                ],
                [
                  "陳列用木箱を取りに行く",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s05",
      "part": 7,
      "family": "f04-p7-set-underwood-travel-memo",
      "setType": "single",
      "range": [
        157,
        159
      ],
      "docs": [
        {
          "id": "f04-p7-s05-doc",
          "tabLabel": "Policy Memo",
          "genre": "memo",
          "badge": "INTERNAL MEMORANDUM · UNDERWOOD PRECISION OPTICS",
          "title": "Revised Domestic Travel and Meal Reimbursement Guidelines",
          "meta": [
            [
              "To",
              "All Regional Sales and Field Service Staff"
            ],
            [
              "From",
              "Kenneth Yamamoto, Vice President of Finance"
            ],
            [
              "Date",
              "July 8"
            ],
            [
              "Effective",
              "August 1"
            ]
          ],
          "paragraphs": [
            "To lower our regional travel emissions and streamline expense processing, Underwood Precision Optics is updating its domestic travel guidelines effective August 1. Employees traveling between Northeast Corridor offices (Boston, New York, Philadelphia, and Washington) must book standard-class rail tickets rather than short-haul flights whenever train transit time is under four hours, unless a client emergency requires same-day departure after all rail seats are sold out.",
            "Daily meal allowances will increase from $65 to $75 per full travel day. In addition, itemized paper or digital receipts will be required only for individual meal charges exceeding $25, raising the previous $15 threshold to reduce administrative paperwork.",
            "Standard lodging rates remain capped at $240 per night before taxes. However, during peak trade-show weeks listed on the Finance intranet calendar, regional directors may pre-approve hotel bookings up to $295 per night. All expense reports must be submitted through the SpendTrack portal within 10 business days of returning from a trip; claims filed more than 30 calendar days after return require written sign-off from the Finance Office."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q157",
          "family": "f04-q157-travel-flight-exception",
          "number": 157,
          "docIndex": 0,
          "prompt": "Under the updated policy, when is an employee permitted to fly between Boston and New York?",
          "skill": "p7.conditional-detail",
          "skillTag": "Policy Exception Detail",
          "jaSkillTag": "規定の例外条件確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "unless a client emergency requires same-day departure after all rail seats are sold out"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "When airfare costs less than a standard-class rail ticket",
              "explain": "Wrong: Ticket price comparison is never listed as an exception to the rail-first requirement.",
              "jaExplain": "誤り: 航空券の方が鉄道より安い場合という例外は記載されていません。",
              "explainMarks": [
                [
                  "never listed as an exception",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "例外は記載されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When an urgent client situation arises and trains are sold out",
              "explain": "Correct: Paraphrases the exception in paragraph 1 allowing flights when a client emergency requires same-day departure after all rail seats are sold out.",
              "jaExplain": "正解: 顧客の緊急対応で当日出発が必要かつ鉄道の座席がすべて満席の場合に限り、フライト利用が認められます。",
              "explainMarks": [
                [
                  "client emergency requires same-day departure after all rail seats are sold out",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "顧客の緊急対応で当日出発が必要かつ鉄道の座席がすべて満席の場合",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "When a regional director approves travel during a trade-show week",
              "explain": "Wrong: Regional director pre-approval during trade-show weeks applies only to raising the nightly hotel cap to $295, not to booking flights.",
              "jaExplain": "誤り: 展示会週の地域ディレクター事前承認は宿泊上限$295への引き上げ用であり、航空機利用の例外ではありません。",
              "explainMarks": [
                [
                  "applies only to raising the nightly hotel cap to $295",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宿泊上限$295への引き上げ用",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When an employee submits a written request ten business days ahead",
              "explain": "Wrong: Ten business days is the deadline for submitting expense reports after returning from a trip, not a flight-approval rule.",
              "jaExplain": "誤り: 10営業日は帰着後の経費精算提出期限であり、フライト申請ルールではありません。",
              "explainMarks": [
                [
                  "deadline for submitting expense reports after returning",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "帰着後の経費精算提出期限",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q158",
          "family": "f04-q158-travel-meal-threshold",
          "number": 158,
          "docIndex": 0,
          "prompt": "What change takes effect on August 1 regarding meal receipts?",
          "skill": "p7.quantitative-threshold",
          "skillTag": "Numeric Threshold Update",
          "jaSkillTag": "数値基準変更の照合",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "itemized paper or digital receipts will be required only for individual meal charges exceeding $25, raising the previous $15 threshold"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Digital receipts will replace paper receipts for all meal claims.",
              "explain": "Wrong: Paragraph 2 explicitly permits itemized paper or digital receipts rather than phasing out paper receipts.",
              "jaExplain": "誤り: 紙・デジタルのどちらの領収書も認められており、紙の廃止ではありません。",
              "explainMarks": [
                [
                  "permits itemized paper or digital receipts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "紙・デジタルのどちらの領収書も認められており",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Employees must attach receipts for every meal costing over $15.",
              "explain": "Wrong: $15 was the previous threshold; starting August 1, receipts are needed only when a single meal exceeds $25.",
              "jaExplain": "誤り: $15超は改定前の旧基準であり、8月1日からは$25超に引き上げられます。",
              "explainMarks": [
                [
                  "$15 was the previous threshold",
                  "trap"
                ],
                [
                  "exceeds $25",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$15超は改定前の旧基準",
                  "trap"
                ],
                [
                  "$25超に引き上げ",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Single meals costing $25 or less will no longer require receipts.",
              "explain": "Correct: Raising the mandatory receipt threshold from $15 to charges exceeding $25 means meals of $25 or less need no receipt.",
              "jaExplain": "正解: 領収書必須ラインが$15超から$25超へ引き上げられるため、1食$25以下の食事は領収書不要になります。",
              "explainMarks": [
                [
                  "mandatory receipt threshold from $15 to charges exceeding $25",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "領収書必須ラインが$15超から$25超へ引き上げ",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Daily meal allowances will be capped at $65 without Finance sign-off.",
              "explain": "Wrong: Daily meal allowances are increasing from $65 to $75, and Finance sign-off applies to late claims filed after 30 days.",
              "jaExplain": "誤り: 1日の食事手当は$65から$75へ増額され、財務部の書面承認は30日超の遅延申請に適用されます。",
              "explainMarks": [
                [
                  "increasing from $65 to $75",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$65から$75へ増額",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q159",
          "family": "f04-q159-travel-hotel-inference",
          "number": 159,
          "docIndex": 0,
          "prompt": "What is implied about hotel rooms costing $275 per night before taxes?",
          "skill": "p7.inference-policy",
          "skillTag": "Policy Rule Inference",
          "jaSkillTag": "規定からの論理推測",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Standard lodging rates remain capped at $240 per night before taxes. However, during peak trade-show weeks listed on the Finance intranet calendar, regional directors may pre-approve hotel bookings up to $295 per night."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "They may be booked during listed trade-show weeks with prior director approval.",
              "explain": "Correct: $275 exceeds the standard $240 cap but falls within the $295 exception ceiling that regional directors may pre-approve during listed peak trade-show weeks.",
              "jaExplain": "正解: 1泊$275は通常上限$240を超えますが、財務イントラネット掲載の展示会週であれば地域ディレクターの事前承認により$295上限の範囲内で利用できます。",
              "explainMarks": [
                [
                  "falls within the $295 exception ceiling that regional directors may pre-approve during listed peak trade-show weeks",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "展示会週であれば地域ディレクターの事前承認により$295上限の範囲内で利用できます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They are automatically reimbursed if filed within ten business days.",
              "explain": "Wrong: Submitting within 10 business days does not override the $240 standard lodging cap without peak-week director pre-approval.",
              "jaExplain": "誤り: 10営業日以内に提出しても、展示会週の事前承認なしに通常上限$240を超える宿泊費は自動承認されません。",
              "explainMarks": [
                [
                  "does not override the $240 standard lodging cap",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通常上限$240を超える宿泊費は自動承認されません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They are never eligible for reimbursement under any travel circumstance.",
              "explain": "Wrong: Overgeneralizes the $240 standard cap while ignoring the $295 trade-show week exception.",
              "jaExplain": "誤り: 通常上限$240だけを一般化しており、展示会週の$295例外規定を見落としています。",
              "explainMarks": [
                [
                  "ignoring the $295 trade-show week exception",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "展示会週の$295例外規定を見落としています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They require written approval directly from the Vice President of Finance.",
              "explain": "Wrong: Regional directors (not the VP of Finance) pre-approve peak-week lodging up to $295.",
              "jaExplain": "誤り: 展示会週の上限引き上げを事前承認するのは財務副社長ではなく地域ディレクター（regional directors）です。",
              "explainMarks": [
                [
                  "Regional directors (not the VP of Finance) pre-approve",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "財務副社長ではなく地域ディレクター",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s06",
      "part": 7,
      "family": "f04-p7-set-harborview-workloft-review",
      "setType": "single",
      "range": [
        160,
        162
      ],
      "docs": [
        {
          "id": "f04-p7-s06-doc",
          "tabLabel": "Customer Review",
          "genre": "review",
          "badge": "VERIFIED BOOKING REVIEW · HARBORVIEW WORKLOFT",
          "title": "Reliable Meeting Spaces With One Morning Parking Hitch",
          "meta": [
            [
              "Reviewer",
              "Derek Zimmerman"
            ],
            [
              "Stay / Booking",
              "Six-Person Glass Conference Suite (September 10-11)"
            ],
            [
              "Rating",
              "4 / 5 Stars · Posted September 14"
            ]
          ],
          "paragraphs": [
            "I reserved a six-person glass conference room at Harborview WorkLoft in Halifax for a two-day strategic planning workshop with four executives from a regional logistics client. The suite's acoustic wall panels kept hallway chatter completely silent, and the dual 4K wall monitors paired with gigabit Wi-Fi made reviewing financial spreadsheets effortless.",
            "Staff responsiveness also stood out. When one of our visiting clients arrived with a laptop adapter that failed to connect to the wall HDMI switch, Community Desk Lead Clara Yoon brought over a spare USB-C hub within three minutes so our opening session stayed on schedule. Complimentary locally roasted drip coffee and a sunlit fifth-floor terrace gave our group a comfortable space for afternoon debriefs.",
            "My only criticisms involve parking and printing. Harborview validates parking exclusively for the Waterfront Garage two blocks north, which had already reached capacity by 8:45 A.M. on Thursday; as a result, two visiting clients paid the full $28 daily rate at an unvalidated surface lot across the street. In addition, our room package did not cover printing beyond twenty black-and-white sheets, which surprised me when we ran off workshop handouts. Even so, I would gladly book here again for client sessions, provided everyone arrives before 8:30 A.M. or rides the harbor ferry."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q160",
          "family": "f04-q160-workloft-reviewer-role",
          "number": 160,
          "docIndex": 0,
          "prompt": "Who most likely is Mr. Zimmerman?",
          "skill": "p7.role-inference",
          "skillTag": "Writer Role Inference",
          "jaSkillTag": "投稿者の立場推測",
          "patternId": "p7.role-relationship-inference",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "two-day strategic planning workshop with four executives from a regional logistics client",
            "book here again for client sessions"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "An interior architect inspecting acoustic panels at Harborview WorkLoft",
              "explain": "Wrong: He praises the acoustic wall panels as a meeting guest, not as an architect conducting an inspection.",
              "jaExplain": "誤り: 防音壁パネルの性能を会議室利用者として評価しているだけで、検査に来た建築家ではありません。",
              "explainMarks": [
                [
                  "as a meeting guest",
                  "cue"
                ],
                [
                  "not as an architect conducting an inspection",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会議室利用者として評価",
                  "cue"
                ],
                [
                  "建築家ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An IT technician hired to maintain Harborview's conference monitors",
              "explain": "Wrong: When a connection issue occurred, Community Desk Lead Clara Yoon resolved it for his visiting client.",
              "jaExplain": "誤り: 接続トラブルを解決したのは施設スタッフのClara Yoonであり、本人はIT保守担当者ではありません。",
              "explainMarks": [
                [
                  "Community Desk Lead Clara Yoon resolved it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "解決したのは施設スタッフのClara Yoon",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A Waterfront Garage attendant advising drivers on morning capacity",
              "explain": "Wrong: He was a customer whose visiting clients failed to find space in the Waterfront Garage.",
              "jaExplain": "誤り: 満車のWaterfront Garageに入れなかった来客を持つ利用者側であり、駐車場係員ではありません。",
              "explainMarks": [
                [
                  "customer whose visiting clients failed to find space",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "満車のWaterfront Garageに入れなかった来客を持つ利用者側",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A business advisor hosting a planning workshop for external clients",
              "explain": "Correct: Hosting a two-day strategic planning workshop reviewing financial spreadsheets with four executives from a regional logistics client identifies him as an external business advisor or consultant.",
              "jaExplain": "正解: 物流クライアントの幹部4名と財務資料を見ながら2日間の戦略計画ワークショップを主催した記述から、外部クライアント向けのビジネスアドバイザー・コンサルタントと推測できます。",
              "explainMarks": [
                [
                  "strategic planning workshop",
                  "answer"
                ],
                [
                  "four executives from a regional logistics client",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "物流クライアントの幹部4名",
                  "answer"
                ],
                [
                  "ビジネスアドバイザー・コンサルタントと推測",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q161",
          "family": "f04-q161-workloft-vocab-cover",
          "number": 161,
          "docIndex": 0,
          "prompt": "In paragraph 3, the word \"cover\" is closest in meaning to",
          "skill": "p7.vocab-in-context",
          "skillTag": "Vocabulary in Context",
          "jaSkillTag": "文脈同義語",
          "patternId": "p7.vocab-in-context",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "our room package did not cover printing beyond twenty black-and-white sheets"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "include",
              "explain": "Correct: In 'our room package did not cover printing beyond twenty sheets', 'cover' means 'include within the paid fee or allowance'.",
              "jaExplain": "正解: 会議室パッケージ料金に20枚超の印刷費が含まれていないという意味で、include（含む・対象とする）が最適です。",
              "explainMarks": [
                [
                  "include within the paid fee or allowance",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "料金に20枚超の印刷費が含まれていない",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "shelter",
              "explain": "Wrong: 'Shelter' refers to physical protection from weather, which does not fit a room-package fee.",
              "jaExplain": "誤り: shelter（覆って守る）は物理的な保護の意味であり、料金プランの適用範囲には合いません。",
              "explainMarks": [
                [
                  "physical protection from weather",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "物理的な保護の意味",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "report",
              "explain": "Wrong: 'Report' matches journalistic 'cover a story', not what a booking package pays for.",
              "jaExplain": "誤り: report（取材・報道する）はニュース報道の意味であり、予約プランの文脈とは異なります。",
              "explainMarks": [
                [
                  "journalistic 'cover a story'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ニュース報道の意味",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "replace",
              "explain": "Wrong: 'Replace' means substituting for someone or something, which does not match printing allowances.",
              "jaExplain": "誤り: replace（取って代わる）は代理・交換の意味であり、印刷上限の文脈に合致しません。",
              "explainMarks": [
                [
                  "substituting for someone or something",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代理・交換の意味",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q162",
          "family": "f04-q162-workloft-parking-issue",
          "number": 162,
          "docIndex": 0,
          "prompt": "What problem did Mr. Zimmerman's visiting clients experience on Thursday morning?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Specific Problem Detail",
          "jaSkillTag": "トラブル詳細の言い換え照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Harborview validates parking exclusively for the Waterfront Garage two blocks north, which had already reached capacity by 8:45 A.M. on Thursday; as a result, two visiting clients paid the full $28 daily rate at an unvalidated surface lot across the street."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "The harbor ferry delayed their arrival for the opening session.",
              "explain": "Wrong: The harbor ferry is mentioned only as a tip for future visitors at the end of the review, not as a cause of delay.",
              "jaExplain": "誤り: フェリーは今後の来訪者向けアドバイスとして挙げられているだけで、遅延原因ではありません。",
              "explainMarks": [
                [
                  "tip for future visitors",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今後の来訪者向けアドバイス",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The staff failed to fix a broken HDMI switch in the glass room.",
              "explain": "Wrong: Paragraph 2 notes that Clara Yoon quickly resolved the laptop adapter mismatch within three minutes using a USB-C hub.",
              "jaExplain": "誤り: 接続問題はClara YoonがUSB-Cハブで3分以内に解決しており、未解決トラブルではありません。",
              "explainMarks": [
                [
                  "resolved the laptop adapter mismatch within three minutes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3分以内に解決しており",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The validated parking garage was already full when they arrived.",
              "explain": "Correct: Paraphrases paragraph 3 explaining that Waterfront Garage reached capacity by 8:45 A.M., forcing two clients to pay full price at an unvalidated lot.",
              "jaExplain": "正解: 提携割引対象のWaterfront Garageが木曜8:45 A.M.には満車だったため、2名の来客が別駐車場で定価$28を支払う羽目になったと述べています。",
              "explainMarks": [
                [
                  "Waterfront Garage reached capacity by 8:45 A.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Waterfront Garageが木曜8:45 A.M.には満車だった",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The front desk refused to validate tickets from the Waterfront Garage.",
              "explain": "Wrong: Harborview does validate tickets for the Waterfront Garage; the problem was that the garage had no spaces left.",
              "jaExplain": "誤り: Waterfront Garage自体は提携割引の対象であり、受付が割引を拒否したわけではありません。",
              "explainMarks": [
                [
                  "Harborview does validate tickets for the Waterfront Garage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Waterfront Garage自体は提携割引の対象",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s07",
      "part": 7,
      "family": "f04-p7-set-kestrel-robotics-job",
      "setType": "single",
      "range": [
        163,
        165
      ],
      "docs": [
        {
          "id": "f04-p7-s07-doc",
          "tabLabel": "Job Posting",
          "genre": "job-posting",
          "badge": "CAREER OPENING · KESTREL ROBOTICS MANUFACTURING",
          "title": "Senior Supply Chain Analyst (Hybrid - Denver, Colorado)",
          "meta": [
            [
              "Department",
              "Global Procurement & Inventory Planning"
            ],
            [
              "Schedule",
              "Full-Time · Hybrid (Tuesday-Thursday On-Site)"
            ],
            [
              "Application Deadline",
              "Friday, October 23"
            ]
          ],
          "paragraphs": [
            "Kestrel Robotics Manufacturing builds autonomous warehouse sorting carts deployed by pharmaceutical and grocery distribution hubs across North America. Following a 40 percent rise in commercial orders over the past fiscal year, we are expanding our Denver operations center and seeking a Senior Supply Chain Analyst to lead vendor forecasting and component inventory. [1]",
            "Reporting to the Director of Procurement, the analyst will track lead times across 45 Tier-1 motor, battery, and optical-sensor suppliers in North America and East Asia. Core responsibilities include building quarterly demand models, negotiating safety-stock commitments, and qualifying secondary component vendors to prevent assembly-line delays. [2]",
            "Qualified candidates must hold a bachelor's degree in industrial engineering, logistics, or a quantitative business field, paired with at least five years of hardware manufacturing procurement experience. Strong proficiency in SQL and enterprise ERP platforms is mandatory, while hands-on familiarity with customs documentation for lithium-ion battery shipments is strongly preferred. [3]",
            "This hybrid role requires on-site collaboration at our Denver headquarters on Tuesdays, Wednesdays, and Thursdays, with remote flexibility on Mondays and Fridays. Compensation includes a competitive base salary, annual performance bonus, up to $6,000 per year in tuition reimbursement, and full medical coverage starting on day one. [4] Interested applicants should email a resume and a brief note describing a past lead-time reduction initiative to Rachel Tanaka at careers@kestrelrobotics.com by October 23."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q163",
          "family": "f04-q163-kestrel-not-listed",
          "number": 163,
          "docIndex": 0,
          "prompt": "Which of the following is NOT listed as a responsibility or qualification for the role?",
          "skill": "p7.not-except",
          "skillTag": "NOT Elimination",
          "jaSkillTag": "NOT消去問題",
          "patternId": "p7.not-except-elimination",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "track lead times across 45 Tier-1 motor, battery, and optical-sensor suppliers",
            "qualifying secondary component vendors to prevent assembly-line delays",
            "Strong proficiency in SQL and enterprise ERP platforms is mandatory"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Evaluating delivery lead times across component suppliers",
              "explain": "Wrong: Explicitly listed in paragraph 2 ('track lead times across 45 Tier-1 motor, battery, and optical-sensor suppliers').",
              "jaExplain": "誤り: 第2段落に主要サプライヤー45社のリードタイムを追跡する業務が明記されています。",
              "explainMarks": [
                [
                  "track lead times across 45 Tier-1 motor, battery, and optical-sensor suppliers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リードタイムを追跡する業務が明記",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Supervising a shift of warehouse assembly technicians",
              "explain": "Correct: Although the role prevents assembly-line delays via vendor planning, managing or supervising assembly technicians is never mentioned.",
              "jaExplain": "正解: 組立ラインの遅延防止という表現はあるものの、倉庫の組立技術者チームを監督する業務は記載されていません。",
              "explainMarks": [
                [
                  "managing or supervising assembly technicians is never mentioned",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "組立技術者チームを監督する業務は記載されていません",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Working proficiently with SQL and ERP software tools",
              "explain": "Wrong: Listed in paragraph 3 as mandatory ('Strong proficiency in SQL and enterprise ERP platforms is mandatory').",
              "jaExplain": "誤り: 第3段落にSQLとERPプラットフォームの習熟が必須条件として記載されています。",
              "explainMarks": [
                [
                  "Strong proficiency in SQL and enterprise ERP platforms is mandatory",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "SQLとERPプラットフォームの習熟が必須条件",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Identifying backup vendors for key hardware components",
              "explain": "Wrong: Listed in paragraph 2 ('qualifying secondary component vendors to prevent assembly-line delays').",
              "jaExplain": "誤り: 第2段落に代替部品ベンダーの認定（qualifying secondary component vendors）が明記されています。",
              "explainMarks": [
                [
                  "qualifying secondary component vendors",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代替部品ベンダーの認定",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q164",
          "family": "f04-q164-kestrel-work-schedule",
          "number": 164,
          "docIndex": 0,
          "prompt": "What is stated about the working arrangement for this position?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Schedule Detail",
          "jaSkillTag": "勤務形態の詳細照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "This hybrid role requires on-site collaboration at our Denver headquarters on Tuesdays, Wednesdays, and Thursdays, with remote flexibility on Mondays and Fridays."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "New hires work remotely full-time during their first year.",
              "explain": "Wrong: The job is hybrid from the start, requiring three days per week on-site in Denver.",
              "jaExplain": "誤り: 初年度フルリモートではなく、火・水・木の週3日出社が必要なハイブリッド勤務です。",
              "explainMarks": [
                [
                  "hybrid from the start",
                  "trap"
                ],
                [
                  "three days per week on-site",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "初年度フルリモートではなく",
                  "trap"
                ],
                [
                  "週3日出社",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Employees choose any two days each week to visit the office.",
              "explain": "Wrong: The on-site days are specifically fixed as Tuesdays, Wednesdays, and Thursdays (three days, not any two).",
              "jaExplain": "誤り: 出社日は任意の2日ではなく、火・水・木の固定3日間と定められています。",
              "explainMarks": [
                [
                  "specifically fixed as Tuesdays, Wednesdays, and Thursdays",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火・水・木の固定3日間",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Medical insurance coverage begins after ninety days of service.",
              "explain": "Wrong: Paragraph 4 explicitly states that full medical coverage starts on day one.",
              "jaExplain": "誤り: 医療保険は入社初日（day one）から適用されると明記されています。",
              "explainMarks": [
                [
                  "full medical coverage starts on day one",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "入社初日（day one）から適用",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Staff members work on-site in Denver three days every week.",
              "explain": "Correct: Paraphrases paragraph 4 requiring on-site collaboration at the Denver headquarters on Tuesdays, Wednesdays, and Thursdays.",
              "jaExplain": "正解: 火曜日・水曜日・木曜日の週3日間はデンバー本社へ出社するハイブリッド形態と明記されています。",
              "explainMarks": [
                [
                  "on-site collaboration at the Denver headquarters on Tuesdays, Wednesdays, and Thursdays",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜日・水曜日・木曜日の週3日間はデンバー本社へ出社",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q165",
          "family": "f04-q165-kestrel-sentence-insertion",
          "number": 165,
          "docIndex": 0,
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"In addition, applicants should be prepared to travel internationally twice a year to audit key subassembly plants in Osaka and Taipei.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "patternId": "p7.sentence-insertion",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "Strong proficiency in SQL and enterprise ERP platforms is mandatory, while hands-on familiarity with customs documentation for lithium-ion battery shipments is strongly preferred. [3]"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Paragraph 1 gives only company background and order growth, so 'In addition, applicants should be prepared' has no preceding applicant requirement to build on.",
              "jaExplain": "誤り: 第1段落は会社紹介と受注増の背景のみで応募要件がまだ出ていないため、In addition, applicants... が浮いてしまいます。",
              "explainMarks": [
                [
                  "no preceding applicant requirement to build on",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "応募要件がまだ出ていないため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Wrong: Paragraph 2 describes duties of 'the analyst' rather than candidate qualifications, and inserting an 'applicants' requirement before Paragraph 3 introduces 'Qualified candidates must hold...' disrupts section structure.",
              "jaExplain": "誤り: 第2段落は職務内容の説明であり、応募者資格を述べる第3段落（Qualified candidates...）より前に「さらに応募者は〜」を入れると構成が崩れます。",
              "explainMarks": [
                [
                  "describes duties of 'the analyst' rather than candidate qualifications",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "職務内容の説明であり",
                  "trap"
                ],
                [
                  "構成が崩れます",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Correct: Paragraph 3 lists mandatory and preferred candidate qualifications (degree, experience, SQL/ERP, customs documentation); 'In addition, applicants should be prepared to travel internationally' seamlessly adds the final applicant requirement right before Paragraph 4 shifts to schedule and pay.",
              "jaExplain": "正解: 第3段落は必須・歓迎の応募要件を列挙しており、その末尾に「さらに応募者は大阪・台北の工場監査のため年2回の海外出張に対応できること」を加えることで、第4段落の勤務形態・待遇へ自然につながります。",
              "explainMarks": [
                [
                  "seamlessly adds the final applicant requirement right before Paragraph 4 shifts to schedule and pay",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "必須・歓迎の応募要件を列挙しており",
                  "cue"
                ],
                [
                  "第4段落の勤務形態・待遇へ自然につながります",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Placing an international travel requirement between compensation benefits and the closing application instructions breaks the transition from benefits to how to apply.",
              "jaExplain": "誤り: 給与・福利厚生の文と応募方法の文の間に海外出張要件を挟むと、待遇紹介から応募手順への流れが分断されます。",
              "explainMarks": [
                [
                  "breaks the transition from benefits to how to apply",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "待遇紹介から応募手順への流れが分断されます",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s08",
      "part": 7,
      "family": "f04-p7-set-bayside-press-group-chat",
      "setType": "single",
      "range": [
        166,
        168
      ],
      "docs": [
        {
          "id": "f04-p7-s08-doc",
          "tabLabel": "Group Text Chain",
          "genre": "chat",
          "badge": "EDITORIAL GROUP CHAT · BAYSIDE ARCHITECTURAL PRESS",
          "title": "Final Press Proof: Tessa Wright, Mateo Vega & Kenji Suzuki",
          "messages": [
            {
              "sender": "Tessa Wright",
              "time": "3:18 P.M.",
              "alt": false,
              "text": "Team, the printing plant needs our signed final press proof for the Nordic Timber Monograph by 5:00 P.M. sharp so we keep our Monday morning press slot. Mateo, did Lina Urban send the high-resolution replacement for the cover photograph yet?"
            },
            {
              "sender": "Mateo Vega",
              "time": "3:20 P.M.",
              "alt": true,
              "text": "Yes, she uploaded the 300-DPI TIFF file twenty minutes ago. I already swapped it into the cover spread, centered the spine lettering, and verified the CMYK color profile."
            },
            {
              "sender": "Kenji Suzuki",
              "time": "3:22 P.M.",
              "alt": false,
              "text": "Great turnaround, Mateo. Before you generate the final PDF, did anyone verify the photo caption on page 114? The Oslo pavilion architect emailed this morning saying her studio's founding year was listed as 2008 instead of 2010."
            },
            {
              "sender": "Tessa Wright",
              "time": "3:24 P.M.",
              "alt": false,
              "text": "I saw that email right before lunch and corrected the master manuscript file in our shared folder, along with two minor spelling edits in the index."
            },
            {
              "sender": "Mateo Vega",
              "time": "3:26 P.M.",
              "alt": true,
              "text": "Hang on - I pulled Chapter 6 from yesterday's manuscript file before lunch."
            },
            {
              "sender": "Tessa Wright",
              "time": "3:28 P.M.",
              "alt": false,
              "text": "Good catch, Kenji! Mateo, could you pull my updated text for page 114 and the index before exporting the print-ready PDF?"
            },
            {
              "sender": "Kenji Suzuki",
              "time": "3:30 P.M.",
              "alt": false,
              "text": "I will call our printing plant representative right now to confirm the final file will reach her inbox by 4:30 P.M."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q166",
          "family": "f04-q166-bayside-urban-file",
          "number": 166,
          "docIndex": 0,
          "prompt": "What did Ms. Urban recently send to the editorial team?",
          "skill": "p7.chat-detail",
          "skillTag": "Group Chat Detail",
          "jaSkillTag": "グループチャットの詳細確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "did Lina Urban send the high-resolution replacement for the cover photograph yet?",
            "she uploaded the 300-DPI TIFF file twenty minutes ago"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "A high-resolution image file to replace the cover photo",
              "explain": "Correct: At 3:18 P.M. and 3:20 P.M., Ms. Wright asks about Lina Urban's high-resolution cover photograph replacement, and Mr. Vega confirms she uploaded the 300-DPI TIFF file twenty minutes earlier.",
              "jaExplain": "正解: 3:18 P.M.と3:20 P.M.のやり取りから、Lina Urbanが表紙写真の差し替え用高解像度画像（300-DPI TIFFファイル）をアップロードしたことが確認できます。",
              "explainMarks": [
                [
                  "high-resolution cover photograph replacement",
                  "answer"
                ],
                [
                  "uploaded the 300-DPI TIFF file twenty minutes earlier",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表紙写真の差し替え用高解像度画像",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A corrected caption for the Oslo pavilion on page 114",
              "explain": "Wrong: The Oslo pavilion architect emailed about the page 114 founding year error, not photographer Lina Urban.",
              "jaExplain": "誤り: 114ページのキャプション誤りをメールで指摘したのはオスロのパビリオン建築家であり、Lina Urbanではありません。",
              "explainMarks": [
                [
                  "Oslo pavilion architect emailed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オスロのパビリオン建築家であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A revised printing schedule for Monday morning's press run",
              "explain": "Wrong: Monday morning's press slot is mentioned by Ms. Wright as the reason for meeting the 5:00 P.M. deadline, not sent by Ms. Urban.",
              "jaExplain": "誤り: 月曜朝の印刷枠は締切の理由としてTessaが言及しただけで、Lina Urbanが送った予定表ではありません。",
              "explainMarks": [
                [
                  "not sent by Ms. Urban",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Lina Urbanが送った予定表ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A list of spelling corrections for the monograph's index",
              "explain": "Wrong: Ms. Wright made the two minor spelling edits in the index inside the master manuscript file.",
              "jaExplain": "誤り: 索引のスペル修正2件を行ったのはTessa Wrightです。",
              "explainMarks": [
                [
                  "Ms. Wright made the two minor spelling edits",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "行ったのはTessa Wright",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q167",
          "family": "f04-q167-bayside-writer-intent",
          "number": 167,
          "docIndex": 0,
          "prompt": "At 3:26 P.M., what does Mr. Vega imply when he writes, \"Hang on - I pulled Chapter 6 from yesterday's manuscript file before lunch\"?",
          "skill": "p7.chat-writer-intent",
          "skillTag": "Group Chat Writer Intention",
          "jaSkillTag": "グループチャットの書き手意図",
          "patternId": "p7.chat-writer-intent",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "I saw that email right before lunch and corrected the master manuscript file in our shared folder, along with two minor spelling edits in the index.",
            "Hang on - I pulled Chapter 6 from yesterday's manuscript file before lunch."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "He cannot locate the shared folder on the office network.",
              "explain": "Wrong: He had no trouble locating the manuscript file; the issue is that he used yesterday's version before Ms. Wright's edits.",
              "jaExplain": "誤り: 共有フォルダが見つからないのではなく、修正前の前日版原稿を取り込んでしまったことが問題です。",
              "explainMarks": [
                [
                  "no trouble locating the manuscript file",
                  "trap"
                ],
                [
                  "used yesterday's version before Ms. Wright's edits",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "共有フォルダが見つからないのではなく",
                  "trap"
                ],
                [
                  "修正前の前日版原稿を取り込んでしまった",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "His current page layout does not include Ms. Wright's latest edits.",
              "explain": "Correct: Because he imported Chapter 6 from yesterday's file before lunch, his layout still has the old 2008 caption and lacks Ms. Wright's corrections, prompting her 3:28 P.M. request to pull the updated text.",
              "jaExplain": "正解: 昼食前に前日版ファイルから第6章を取り込んだため、Tessaが直前に反映した114ページや索引の修正が自分のレイアウトにまだ入っていないという意味です。",
              "explainMarks": [
                [
                  "lacks Ms. Wright's corrections",
                  "answer"
                ],
                [
                  "prompting her 3:28 P.M. request to pull the updated text",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Tessaが直前に反映した114ページや索引の修正が自分のレイアウトにまだ入っていない",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "He already sent the print-ready PDF to the printing plant.",
              "explain": "Wrong: At 3:28 P.M. and 3:30 P.M., Ms. Wright asks him to pull the updated text before exporting, and Mr. Suzuki expects delivery by 4:30 P.M.",
              "jaExplain": "誤り: PDFはまだ書き出しておらず、修正を取り込んだうえで4:30 P.M.までに送付する流れになっています。",
              "explainMarks": [
                [
                  "pull the updated text before exporting",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "PDFはまだ書き出しておらず",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "He believes Chapter 6 should be removed from the final monograph.",
              "explain": "Wrong: 'Pulled Chapter 6 from yesterday's manuscript file' means imported text from an older file, not deleted the chapter from the book.",
              "jaExplain": "誤り: pulledは「ファイルから取り込んだ」という意味であり、第6章を本から削除すべきという主張ではありません。",
              "explainMarks": [
                [
                  "imported text from an older file",
                  "cue"
                ],
                [
                  "not deleted the chapter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ファイルから取り込んだ",
                  "cue"
                ],
                [
                  "削除すべきという主張ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q168",
          "family": "f04-q168-bayside-suzuki-action",
          "number": 168,
          "docIndex": 0,
          "prompt": "What does Mr. Suzuki say he will do?",
          "skill": "p7.required-action",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "発言者の次の行動確認",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "I will call our printing plant representative right now to confirm the final file will reach her inbox by 4:30 P.M."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Email the Oslo architect to verify her studio's founding date",
              "explain": "Wrong: The Oslo architect already emailed the correct year (2010) earlier that morning.",
              "jaExplain": "誤り: オスロの建築家からは今朝すでに正しい設立年（2010年）がメールで届いています。",
              "explainMarks": [
                [
                  "already emailed the correct year (2010) earlier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今朝すでに正しい設立年（2010年）がメールで届いています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Update the two misspelled entries in the book's index file",
              "explain": "Wrong: Ms. Wright already corrected the master manuscript and index, and Mr. Vega will pull her updated text into the layout.",
              "jaExplain": "誤り: 索引のスペル修正はTessaが済ませており、レイアウト反映はMateoの作業です。",
              "explainMarks": [
                [
                  "Ms. Wright already corrected the master manuscript",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "索引のスペル修正はTessaが済ませており",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Check the CMYK color profile on the replacement cover image",
              "explain": "Wrong: Mr. Vega already verified the CMYK color profile on the cover at 3:20 P.M.",
              "jaExplain": "誤り: 表紙のCMYKカラープロファイル確認は3:20 P.M.時点でMateoが完了しています。",
              "explainMarks": [
                [
                  "Mr. Vega already verified the CMYK color profile",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Mateoが完了しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Phone the printer's representative to confirm a 4:30 P.M. delivery",
              "explain": "Correct: Matches Mr. Suzuki's 3:30 P.M. message saying he will call the printing plant representative right away to confirm arrival by 4:30 P.M.",
              "jaExplain": "正解: 3:30 P.M.の発言で、印刷工場の担当者へ今すぐ電話し、最終ファイルが4:30 P.M.までに届く旨を伝えると述べています。",
              "explainMarks": [
                [
                  "call the printing plant representative right away to confirm arrival by 4:30 P.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷工場の担当者へ今すぐ電話し、最終ファイルが4:30 P.M.までに届く旨を伝える",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s09",
      "part": 7,
      "family": "f04-p7-set-silverleaf-press-release",
      "setType": "single",
      "range": [
        169,
        171
      ],
      "docs": [
        {
          "id": "f04-p7-s09-doc",
          "tabLabel": "Press Release",
          "genre": "press-release",
          "badge": "FOR IMMEDIATE RELEASE · SILVERLEAF FIBER PRODUCTS",
          "title": "Silverleaf Fiber Products Launches HarvestBoard Agricultural-Fiber Food Cartons",
          "meta": [
            [
              "Dateline",
              "VANCOUVER, British Columbia - November 4"
            ],
            [
              "Media Contact",
              "Mei-Ling Zhao, Corporate Communications (media@silverleaffiber.ca)"
            ]
          ],
          "paragraphs": [
            "Silverleaf Fiber Products announced today the commercial launch of HarvestBoard, a rigid food-packaging board manufactured from 70 percent wheat-straw pulp and 30 percent post-consumer recycled paperboard. The new product line offers supermarket chains a compostable alternative to rigid plastic produce trays and frozen-meal sleeves.",
            "Developed over 28 months in partnership with researchers at the Fraser Valley Agronomy Institute, Silverleaf's proprietary pulping method transforms surplus prairie wheat straw, which growers previously burned or plowed under after harvest, into moisture-resistant cartons strong enough for cold-chain transit.",
            "To prepare for commercial output, Silverleaf invested CAD $14.5 million to retrofit Mill No. 2 in New Westminster. The upgrade adds a closed-loop steam recovery system that reduces freshwater consumption per metric ton of pulp by 38 percent compared with conventional wood-pulp milling.",
            "Chief Executive Officer Gavin Turner reported that two national grocery chains have already signed supply agreements to adopt HarvestBoard trays across 310 retail outlets beginning in February. Once full production starts in February, Silverleaf will draw agricultural straw from 180 contracted farms located within a 250-kilometer rail corridor, sharply lowering inbound freight emissions."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q169",
          "family": "f04-q169-silverleaf-water-benefit",
          "number": 169,
          "docIndex": 0,
          "prompt": "What environmental benefit is reported for the retrofitted New Westminster mill?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Specific Metric Paraphrase",
          "jaSkillTag": "数値・効果の言い換え照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "adds a closed-loop steam recovery system that reduces freshwater consumption per metric ton of pulp by 38 percent compared with conventional wood-pulp milling"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "It operates exclusively on wind power supplied by regional utilities.",
              "explain": "Wrong: Wind power is never mentioned; the retrofit installed a closed-loop steam recovery system.",
              "jaExplain": "誤り: 風力発電への言及はなく、導入されたのは密閉循環式の蒸気回収システムです。",
              "explainMarks": [
                [
                  "Wind power is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "風力発電への言及はなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It eliminates post-consumer paperboard from its carton manufacturing.",
              "explain": "Wrong: Paragraph 1 explicitly states HarvestBoard uses 30 percent post-consumer recycled paperboard alongside wheat-straw pulp.",
              "jaExplain": "誤り: 第1段落に、回収古紙パルプ（post-consumer recycled paperboard）を30%使用すると明記されています。",
              "explainMarks": [
                [
                  "uses 30 percent post-consumer recycled paperboard",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "回収古紙パルプ（post-consumer recycled paperboard）を30%使用",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It replaces rail transport with local electric delivery trucks.",
              "explain": "Wrong: Paragraph 4 highlights using a 250-kilometer rail corridor, not replacing rail with electric trucks.",
              "jaExplain": "誤り: 鉄道を電気トラックに置き換えるのではなく、250km圏内の鉄道回廊を活用して輸送排出を減らします。",
              "explainMarks": [
                [
                  "250-kilometer rail corridor",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "250km圏内の鉄道回廊を活用",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It uses significantly less fresh water per metric ton of pulp.",
              "explain": "Correct: Paraphrases paragraph 3 stating that the steam recovery upgrade reduces freshwater consumption per metric ton of pulp by 38 percent.",
              "jaExplain": "正解: 第3段落の「従来の木材パルプ製造に比べてパルプ1トンあたりの淡水消費量を38%削減する」という記述を正確に言い換えています。",
              "explainMarks": [
                [
                  "reduces freshwater consumption per metric ton of pulp by 38 percent",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パルプ1トンあたりの淡水消費量を38%削減",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q170",
          "family": "f04-q170-silverleaf-vocab-draw",
          "number": 170,
          "docIndex": 0,
          "prompt": "In paragraph 4, the word \"draw\" is closest in meaning to",
          "skill": "p7.vocab-in-context",
          "skillTag": "Vocabulary in Context",
          "jaSkillTag": "文脈同義語",
          "patternId": "p7.vocab-in-context",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Silverleaf will draw agricultural straw from 180 contracted farms"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "obtain",
              "explain": "Correct: In 'draw agricultural straw from 180 contracted farms', 'draw ... from' means 'obtain or source supplies from'.",
              "jaExplain": "正解: draw ... from 180 contracted farms（契約農場180軒から麦わらを調達する）の文脈では obtain（得る・調達する）が最も近い意味です。",
              "explainMarks": [
                [
                  "obtain or source supplies from",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "契約農場180軒から麦わらを調達する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "sketch",
              "explain": "Wrong: 'Sketch' means making an illustration with a pen or pencil, which makes no sense for sourcing raw materials.",
              "jaExplain": "誤り: sketch（描く）は絵や図を描く意味であり、原料調達の文脈に合いません。",
              "explainMarks": [
                [
                  "making an illustration",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "絵や図を描く意味",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "attract",
              "explain": "Wrong: 'Attract' fits 'draw a crowd', whereas 'draw straw from farms' expresses sourcing material.",
              "jaExplain": "誤り: attract（引きつける）は観客を集める用法であり、農場から原料を得る意味にはなりません。",
              "explainMarks": [
                [
                  "fits 'draw a crowd'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "観客を集める用法",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "compare",
              "explain": "Wrong: 'Compare' fits 'draw a comparison', not collecting physical straw from contracted growers.",
              "jaExplain": "誤り: compare（比較する）はdraw a comparisonの表現向けであり、物理的な原料回収の文脈とは異なります。",
              "explainMarks": [
                [
                  "fits 'draw a comparison'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "draw a comparisonの表現向け",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q171",
          "family": "f04-q171-silverleaf-retail-inference",
          "number": 171,
          "docIndex": 0,
          "prompt": "What is indicated about HarvestBoard packaging?",
          "skill": "p7.inference-implied",
          "skillTag": "Implied Commercial Status",
          "jaSkillTag": "商業展開状況の推測",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "two national grocery chains have already signed supply agreements to adopt HarvestBoard trays across 310 retail outlets beginning in February"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "It is still awaiting laboratory safety approval for frozen foods.",
              "explain": "Wrong: Paragraph 2 states the cartons are already moisture-resistant and strong enough for cold-chain transit, and commercial rollout begins in February.",
              "jaExplain": "誤り: コールドチェーン輸送に耐える強度は開発済みであり、2月から商業導入が始まるため、安全承認待ちではありません。",
              "explainMarks": [
                [
                  "strong enough for cold-chain transit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2月から商業導入が始まるため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Major grocery retailers have already committed to purchasing it.",
              "explain": "Correct: Directly supported by paragraph 4 reporting that two national grocery chains have signed supply agreements covering 310 stores starting in February.",
              "jaExplain": "正解: 全国展開するスーパーマーケットチェーン2社が、2月から310店舗で導入する供給契約を既に締結していることが根拠です。",
              "explainMarks": [
                [
                  "two national grocery chains have signed supply agreements covering 310 stores",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スーパーマーケットチェーン2社が、2月から310店舗で導入する供給契約を既に締結",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It will be manufactured inside Fraser Valley Agronomy Institute labs.",
              "explain": "Wrong: The institute partnered on the 28-month research process, while commercial manufacturing takes place at Silverleaf's Mill No. 2 in New Westminster.",
              "jaExplain": "誤り: 研究所は開発パートナーであり、商業生産はNew Westminsterの第2工場（Mill No. 2）で行われます。",
              "explainMarks": [
                [
                  "commercial manufacturing takes place at Silverleaf's Mill No. 2",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "商業生産はNew Westminsterの第2工場",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It costs 38 percent less than conventional wood-pulp food cartons.",
              "explain": "Wrong: 38 percent refers to freshwater consumption reduction per metric ton of pulp, not a 38 percent price discount.",
              "jaExplain": "誤り: 38%は淡水消費量の削減率であり、製品価格が38%安いという記載はありません。",
              "explainMarks": [
                [
                  "freshwater consumption reduction",
                  "trap"
                ],
                [
                  "not a 38 percent price discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "淡水消費量の削減率であり",
                  "trap"
                ],
                [
                  "製品価格が38%安いという記載はありません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-s10",
      "part": 7,
      "family": "f04-p7-set-suncrest-electric-ferry",
      "setType": "single",
      "range": [
        172,
        175
      ],
      "docs": [
        {
          "id": "f04-p7-s10-doc",
          "tabLabel": "Business Article",
          "genre": "article",
          "badge": "TRANSIT & INFRASTRUCTURE REPORT · AUCKLAND MARITIME WEEKLY",
          "title": "Electric Catamarans Trim Commute Times Across Waitemata Harbor",
          "subtitle": "Suncrest Marine Transit expands zero-emission passenger fleet after twelve-month pilot",
          "paragraphs": [
            "Commuters crossing Auckland's Waitemata Harbor will see quieter, faster morning sailings next month as Suncrest Marine Transit puts three newly built electric catamarans into scheduled passenger service. Constructed with lightweight carbon-composite hulls and fast-charging lithium battery packs from Tasman Battery Systems, the new fleet replaces diesel ferries that have served the inner-harbor corridors since 2006. [1]",
            "During a twelve-month trial on the Devonport corridor, the prototype vessel achieved 99.2 percent on-time departures while cutting interior cabin noise levels in half. [2] Because dockside megawatt chargers restore eighty percent of battery capacity in just twelve minutes while riders board and disembark, ferry crews can sustain fifteen-minute peak departure intervals without pulling boats out of midday rotation.",
            "Chief Operations Officer Claire Robinson explained that lower fuel bills and reduced routine engine servicing will allow Suncrest Marine Transit to freeze adult single-trip fares through the end of next year. [3] Under the rollout timetable below, all four commuter wharves will receive upgraded charging gantries by October, although electrical tie-in work will temporarily shift late-evening Birkenhead sailings to a backup shuttle bus on Sundays in August.",
            "Beyond commuter comfort, municipal port planners are monitoring the rollout as a model for regional coastal logistics. [4] Next spring, Suncrest Marine Transit plans to commission an independent audit comparing full lifecycle battery expenses against diesel engine overhauls before deciding whether to electrify its outer-island weekend fleet."
          ],
          "table": {
            "headers": [
              "Route Corridor",
              "Electric Launch",
              "Peak Frequency",
              "Crossing Time"
            ],
            "rows": [
              [
                "Devonport - Downtown",
                "Active (Pilot)",
                "Every 15 min",
                "10 minutes"
              ],
              [
                "Birkenhead - Downtown",
                "July 14",
                "Every 20 min",
                "13 minutes"
              ],
              [
                "Half Moon Bay - Downtown",
                "August 18",
                "Every 25 min",
                "28 minutes"
              ],
              [
                "Hobsonville - Downtown",
                "October 6",
                "Every 30 min",
                "22 minutes"
              ]
            ]
          }
        }
      ],
      "questions": [
        {
          "id": "f04-q172",
          "family": "f04-q172-suncrest-main-topic",
          "number": 172,
          "docIndex": 0,
          "prompt": "What is the article mainly about?",
          "skill": "p7.main-purpose",
          "skillTag": "Article Main Topic",
          "jaSkillTag": "記事の主題把握",
          "patternId": "p7.main-purpose-audience",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Electric Catamarans Trim Commute Times Across Waitemata Harbor",
            "Suncrest Marine Transit puts three newly built electric catamarans into scheduled passenger service"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "A planned fare hike affecting Auckland harbor commuter routes",
              "explain": "Wrong: Paragraph 3 states the exact opposite: lower fuel and maintenance costs let Suncrest Marine Transit freeze adult single-trip fares through next year.",
              "jaExplain": "誤り: 値上げではなく、燃料・整備コスト削減により来年末まで大人片道運賃を据え置く（freeze）と報じています。",
              "explainMarks": [
                [
                  "freeze adult single-trip fares through next year",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大人片道運賃を据え置く（freeze）",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A corporate merger between two regional ferry operators",
              "explain": "Wrong: Tasman Battery Systems supplies lithium battery packs to Suncrest Marine Transit; no corporate merger is mentioned.",
              "jaExplain": "誤り: Tasman Battery Systemsは電池パックの供給パートナーであり、企業合併の記事ではありません。",
              "explainMarks": [
                [
                  "no corporate merger is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "企業合併の記事ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A transit operator's rollout of electric commuter ferries",
              "explain": "Correct: Captures the central theme of the headline, subtitle, rollout table, and operational details of Suncrest Marine Transit's electric catamaran expansion.",
              "jaExplain": "正解: Suncrest Marine Transitによる電動通勤フェリー（カタマラン）の本格導入と各航路への展開計画が記事全体の主題です。",
              "explainMarks": [
                [
                  "Suncrest Marine Transit's electric catamaran expansion",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電動通勤フェリー（カタマラン）の本格導入と各航路への展開計画",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A municipal plan to convert weekend island docks into cargo piers",
              "explain": "Wrong: Outer-island weekend ferries may be electrified after next spring's audit, not converted into cargo piers.",
              "jaExplain": "誤り: 離島向け週末フェリーの電動化を来春の監査後に検討するとあるだけで、貨物埠頭への転用計画ではありません。",
              "explainMarks": [
                [
                  "not converted into cargo piers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貨物埠頭への転用計画ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q173",
          "family": "f04-q173-suncrest-peak-charging",
          "number": 173,
          "docIndex": 0,
          "prompt": "Why are ferry crews able to maintain fifteen-minute peak intervals without removing vessels midday?",
          "skill": "p7.detail-cause",
          "skillTag": "Technical Cause Paraphrase",
          "jaSkillTag": "技術的理由の言い換え",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Because dockside megawatt chargers restore eighty percent of battery capacity in just twelve minutes while riders board and disembark, ferry crews can sustain fifteen-minute peak departure intervals without pulling boats out of midday rotation."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Dockside chargers quickly top up batteries during passenger boarding.",
              "explain": "Correct: Directly paraphrases paragraph 2 explaining that dockside megawatt chargers restore 80% of battery capacity in 12 minutes while riders board and disembark.",
              "jaExplain": "正解: 乗客の乗降中に桟橋のメガワット充電器がわずか12分で80%まで急速充電できるため、日中に船を運用から外す必要がないと説明しています。",
              "explainMarks": [
                [
                  "dockside megawatt chargers restore 80% of battery capacity in 12 minutes while riders board and disembark",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乗客の乗降中に桟橋のメガワット充電器がわずか12分で80%まで急速充電",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Backup diesel engines take over whenever battery levels run low.",
              "explain": "Wrong: The catamarans are zero-emission electric vessels replacing 2006 diesel ferries, with no backup diesel engines mentioned.",
              "jaExplain": "誤り: ゼロエミッション電動船であり、ディーゼルエンジンを予備搭載するとは書かれていません。",
              "explainMarks": [
                [
                  "zero-emission electric vessels",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ゼロエミッション電動船であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Extra shuttle buses handle half of the weekday morning commuters.",
              "explain": "Wrong: Backup shuttle buses apply only to late-evening Birkenhead sailings on Sundays in August during electrical tie-in work.",
              "jaExplain": "誤り: 代替シャトルバスは8月の日曜夜間のBirkenhead便のみであり、平日朝の通勤客向けではありません。",
              "explainMarks": [
                [
                  "late-evening Birkenhead sailings on Sundays in August",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "8月の日曜夜間のBirkenhead便のみ",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Crew members swap spent battery packs at each wharf every hour.",
              "explain": "Wrong: The vessels recharge via dockside megawatt chargers while passengers board rather than physically swapping battery packs.",
              "jaExplain": "誤り: 電池パックを物理交換するのではなく、桟橋の急速充電器で充電する方式です。",
              "explainMarks": [
                [
                  "recharge via dockside megawatt chargers",
                  "cue"
                ],
                [
                  "rather than physically swapping battery packs",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電池パックを物理交換するのではなく",
                  "trap"
                ],
                [
                  "桟橋の急速充電器で充電",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q174",
          "family": "f04-q174-suncrest-route-table-link",
          "number": 174,
          "docIndex": 0,
          "prompt": "According to the article and table, which route launches electric service on July 14 and will use substitute buses on Sunday nights in August?",
          "skill": "p7.table-text-link",
          "skillTag": "Prose-to-Table Detail",
          "jaSkillTag": "本文と表の照合確認",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-75min-pacing",
          "evidence": [
            "electrical tie-in work will temporarily shift late-evening Birkenhead sailings to a backup shuttle bus on Sundays in August",
            "Birkenhead - Downtown",
            "July 14"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Devonport - Downtown",
              "explain": "Wrong: Devonport - Downtown is already active as the pilot route and is not affected by the August Sunday bus substitution.",
              "jaExplain": "誤り: Devonport - Downtownは既に実証運行中であり、8月日曜のバス代行対象ではありません。",
              "explainMarks": [
                [
                  "already active as the pilot route",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "既に実証運行中であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Half Moon Bay - Downtown",
              "explain": "Wrong: Half Moon Bay - Downtown launches electric service on August 18, not July 14.",
              "jaExplain": "誤り: Half Moon Bay - Downtownの運行開始は8月18日であり、7月14日ではありません。",
              "explainMarks": [
                [
                  "launches electric service on August 18",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運行開始は8月18日",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Hobsonville - Downtown",
              "explain": "Wrong: Hobsonville - Downtown launches on October 6 and is not named in the Sunday night bus substitution note.",
              "jaExplain": "誤り: Hobsonville - Downtownの開始は10月6日であり、日曜夜間バス代行の対象路線でもありません。",
              "explainMarks": [
                [
                  "launches on October 6",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "開始は10月6日",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Birkenhead - Downtown",
              "explain": "Correct: Matches both the table row listing Birkenhead - Downtown with a July 14 launch and paragraph 3 noting August Sunday evening shuttle buses for Birkenhead sailings.",
              "jaExplain": "正解: 表の「7月14日開始」と第3段落の「8月の日曜夜間にBirkenhead便が代替バスへ振替」の両方に合致するのは Birkenhead - Downtown です。",
              "explainMarks": [
                [
                  "table row listing Birkenhead - Downtown with a July 14 launch",
                  "answer"
                ],
                [
                  "August Sunday evening shuttle buses for Birkenhead sailings",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「7月14日開始」",
                  "answer"
                ],
                [
                  "「8月の日曜夜間にBirkenhead便が代替バスへ振替」",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q175",
          "family": "f04-q175-suncrest-sentence-insertion",
          "number": 175,
          "docIndex": 0,
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Passengers surveyed during that trial also gave top marks to the wider bike-storage bays and onboard charging ports.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "patternId": "p7.sentence-insertion",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "During a twelve-month trial on the Devonport corridor, the prototype vessel achieved 99.2 percent on-time departures while cutting interior cabin noise levels in half. [2]"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Paragraph 1 has not yet mentioned the twelve-month trial, leaving the demonstrative phrase 'that trial' without an antecedent.",
              "jaExplain": "誤り: 第1段落には12か月間の実証運行（trial）がまだ登場していないため、that trial の先行詞がありません。",
              "explainMarks": [
                [
                  "leaving the demonstrative phrase 'that trial' without an antecedent",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "that trial の先行詞がありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Correct: 'during that trial' points directly back to 'During a twelve-month trial on the Devonport corridor' in the immediately preceding sentence, and 'also gave top marks' extends the positive pilot outcomes.",
              "jaExplain": "正解: 直前の「デボンポート航路での12か月間の実証運行（a twelve-month trial）」を during that trial で受け、定時運行率や静音性に続く乗客の高評価を also で自然に追加できます。",
              "explainMarks": [
                [
                  "'during that trial' points directly back to 'During a twelve-month trial on the Devonport corridor'",
                  "answer"
                ],
                [
                  "'also gave top marks' extends the positive pilot outcomes",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直前の「デボンポート航路での12か月間の実証運行（a twelve-month trial）」を during that trial で受け",
                  "cue"
                ],
                [
                  "乗客の高評価を also で自然に追加できます",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Wrong: Paragraph 3 shifts to Claire Robinson's remarks about fuel savings, fare freezes, and wharf construction schedules rather than pilot passenger surveys.",
              "jaExplain": "誤り: 第3段落は運賃据え置きと充電設備工事スケジュールの話題であり、実証運行の乗客アンケートとは話題が合いません。",
              "explainMarks": [
                [
                  "fuel savings, fare freezes, and wharf construction schedules",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運賃据え置きと充電設備工事スケジュールの話題",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Paragraph 4 discusses regional coastal logistics and next spring's lifecycle battery cost audit, separating the inserted sentence far from the Devonport trial.",
              "jaExplain": "誤り: 第4段落は沿岸物流と来春のコスト監査の話題であり、第2段落の実証運行から離れすぎています。",
              "explainMarks": [
                [
                  "regional coastal logistics and next spring's lifecycle battery cost audit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "沿岸物流と来春のコスト監査の話題",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-d01",
      "part": 7,
      "family": "f04-p7-d01-willowbrook-conference-upgrade",
      "setType": "double",
      "range": [
        176,
        180
      ],
      "docs": [
        {
          "id": "f04-d01-doc1",
          "tabLabel": "Document 1: Room Rate Card",
          "genre": "schedule",
          "badge": "DOCUMENT 1 OF 2 · MEETING VENUE RATE CARD",
          "title": "Willowbrook Conference Center - Day-Meeting Packages & Equipment Rates",
          "subtitle": "Corporate Workshops & Technical Retreats · Minneapolis, Minnesota",
          "paragraphs": [
            "Willowbrook Conference Center offers natural-light meeting rooms designed for corporate training sessions and executive retreats. Every full-day reservation runs from 8:00 A.M. to 5:00 P.M. and includes high-speed wireless internet, whiteboard easels, and unlimited coffee and tea service."
          ],
          "table": {
            "headers": [
              "Room Name",
              "Max Capacity",
              "Full-Day Rate",
              "Built-In Equipment"
            ],
            "rows": [
              [
                "Birch Room",
                "24 guests",
                "$420",
                "Single 75-inch display"
              ],
              [
                "Cedar Suite",
                "45 guests",
                "$680",
                "Dual projectors & podium mic"
              ],
              [
                "Maple Hall",
                "80 guests",
                "$1,050",
                "Stage lighting & dual projectors"
              ],
              [
                "Sycamore Auditorium",
                "140 guests",
                "$1,600",
                "Full AV booth & three screens"
              ]
            ]
          },
          "bullets": [
            "Livestreaming Kit: $180 flat per day (includes two tracking cameras and an on-site AV technician for initial setup).",
            "Hot Buffet Lunch: $28 per guest (minimum 20 guests). Organizations reserving 2 or more consecutive full days receive a 15% discount on room rental fees only; catering and optional equipment are billed at standard rates.",
            "Room Changes: Reservations may be upgraded or downgraded without a modification fee up to 5 business days before the event start date, subject to room availability."
          ],
          "footerNote": "All confirmed bookings require a 25% deposit. Contact Event Coordinator Sandra Ueda at s.ueda@willowbrookcenter.com."
        },
        {
          "id": "f04-d01-doc2",
          "tabLabel": "Document 2: Client E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · CLIENT BOOKING MODIFICATION E-MAIL",
          "title": "Modification to Booking #WC-4819 (May 18-19 Technical Training)",
          "meta": [
            [
              "From",
              "Victor Santos <v.santos@polarishydraulics.com>"
            ],
            [
              "To",
              "Sandra Ueda <s.ueda@willowbrookcenter.com>"
            ],
            [
              "Date",
              "Monday, May 4"
            ],
            [
              "Subject",
              "Modification to Booking #WC-4819 (May 18-19 Technical Training)"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Ueda,",
            "Thank you for sending our initial confirmation for Booking #WC-4819 on Monday, May 18 and Tuesday, May 19. We originally reserved the Cedar Suite for 38 field engineers, along with hot buffet lunches on both days.",
            "However, our regional managers in Des Moines and Madison just enrolled 14 additional technicians who must complete the hydraulic-valve certification in person. Because our updated headcount is now 52 participants, we need to switch to the smallest available room that comfortably holds everyone.",
            "In addition, we would like to add the Livestreaming Kit for Tuesday, May 19 only, so our Calgary branch technicians can watch the final equipment demonstration remotely. We will keep the hot buffet lunch for all 52 attendees on both Monday and Tuesday.",
            "Please confirm whether the larger room is open on both dates and send a revised invoice reflecting our multi-day room rate. Since today is ten business days ahead of our workshop, I trust there will be no room-change fee.",
            "Best regards, Victor Santos, Operations Training Lead, Polaris Hydraulics Inc."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q176",
          "family": "f04-q176-willowbrook-included-amenities",
          "number": 176,
          "docIndex": 0,
          "prompt": "According to the rate card, what is included in every full-day room reservation?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Included Service Detail",
          "jaSkillTag": "基本付属サービスの確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Every full-day reservation runs from 8:00 A.M. to 5:00 P.M. and includes high-speed wireless internet, whiteboard easels, and unlimited coffee and tea service."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Unlimited coffee and tea service along with wireless internet",
              "explain": "Correct: Directly matches Document 1 paragraph 1 stating that every full-day reservation includes high-speed wireless internet, whiteboard easels, and unlimited coffee and tea service.",
              "jaExplain": "正解: 文書1の第1段落に、終日予約には高速無線LAN、ホワイトボードイーゼル、およびコーヒー・紅茶の飲み放題が含まれると明記されています。",
              "explainMarks": [
                [
                  "high-speed wireless internet, whiteboard easels, and unlimited coffee and tea service",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "高速無線LAN、ホワイトボードイーゼル、およびコーヒー・紅茶の飲み放題が含まれる",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Two tracking cameras managed by an on-site AV technician",
              "explain": "Wrong: The tracking cameras and AV technician are part of the optional Livestreaming Kit billed at $180 extra per day.",
              "jaExplain": "誤り: トラッキングカメラ2台とAV技術者は1日$180の追加オプション（Livestreaming Kit）です。",
              "explainMarks": [
                [
                  "optional Livestreaming Kit billed at $180 extra per day",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1日$180の追加オプション",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Hot buffet lunches for groups of at least twenty attendees",
              "explain": "Wrong: Hot buffet lunch is a paid add-on costing $28 per guest (minimum 20 guests), not included in the base room rate.",
              "jaExplain": "誤り: ホットビュッフェランチは1人$28（最低20名）の別料金オプションであり、基本室料には含まれません。",
              "explainMarks": [
                [
                  "paid add-on costing $28 per guest",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1人$28（最低20名）の別料金オプション",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Stage lighting fixtures paired with three projection screens",
              "explain": "Wrong: Stage lighting is built into Maple Hall and three screens are built into Sycamore Auditorium, not included in every room.",
              "jaExplain": "誤り: ステージ照明はMaple Hall、3面スクリーンはSycamore Auditoriumの設備であり、全室共通ではありません。",
              "explainMarks": [
                [
                  "not included in every room",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全室共通ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q177",
          "family": "f04-q177-willowbrook-room-crossref",
          "number": 177,
          "docIndex": 1,
          "prompt": "Which room will Polaris Hydraulics Inc. need to reserve for its May 18-19 training?",
          "skill": "p7.crossref-2doc",
          "skillTag": "2-Doc Capacity Cross-Reference",
          "jaSkillTag": "2文書収容人数照合",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Maple Hall",
            "80 guests",
            "Because our updated headcount is now 52 participants, we need to switch to the smallest available room that comfortably holds everyone."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Birch Room",
              "explain": "Wrong: Birch Room holds a maximum of 24 guests, far too small for 52 participants.",
              "jaExplain": "誤り: Birch Roomの最大収容人数は24名であり、52名には収まりません。",
              "explainMarks": [
                [
                  "maximum of 24 guests",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大収容人数は24名",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Cedar Suite",
              "explain": "Wrong: Cedar Suite was their original room for 38 engineers, but its 45-guest maximum cannot accommodate 52 participants.",
              "jaExplain": "誤り: Cedar Suiteは当初38名用に予約していた部屋ですが、上限45名のため52名では超過します。",
              "explainMarks": [
                [
                  "45-guest maximum cannot accommodate 52 participants",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "上限45名のため52名では超過",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Maple Hall",
              "explain": "Correct: Combining Document 2 (52 total participants needing the smallest room that holds everyone) with Document 1's table identifies Maple Hall (max 80 guests) as the smallest suitable room.",
              "jaExplain": "正解: 文書2の「52名を収容できる最小の部屋」と文書1の収容人数表を照合すると、Cedar Suite（45名）の次に大きいMaple Hall（80名）が該当します。",
              "explainMarks": [
                [
                  "52 total participants needing the smallest room",
                  "answer"
                ],
                [
                  "Maple Hall (max 80 guests)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「52名を収容できる最小の部屋」",
                  "cue"
                ],
                [
                  "Maple Hall（80名）が該当",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Sycamore Auditorium",
              "explain": "Wrong: Although Sycamore Auditorium holds 140 guests, Mr. Santos specifically requests the smallest available room that holds 52 participants.",
              "jaExplain": "誤り: Sycamore Auditorium（140名）は収容可能ですが、最小の部屋を指定しているためMaple Hallが選ばれます。",
              "explainMarks": [
                [
                  "smallest available room that holds 52 participants",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最小の部屋を指定しているため",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q178",
          "family": "f04-q178-willowbrook-room-math",
          "number": 178,
          "docIndex": 1,
          "prompt": "Excluding catering and optional equipment, how much will Polaris Hydraulics Inc. pay for its upgraded room rental across both days?",
          "skill": "p7.quantitative-math",
          "skillTag": "Multi-Day Discount Math",
          "jaSkillTag": "連日割引の数値計算照合",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Maple Hall",
            "$1,050",
            "Organizations reserving 2 or more consecutive full days receive a 15% discount on room rental fees only"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "$1,156",
              "explain": "Wrong: $1,156 applies the 15% discount to two days in the original Cedar Suite ($680 x 2 = $1,360; 85% = $1,156) rather than the upgraded Maple Hall.",
              "jaExplain": "誤り: $1,156は元のCedar Suite（$680×2日×0.85）の計算であり、変更後のMaple Hallではありません。",
              "explainMarks": [
                [
                  "original Cedar Suite",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "元のCedar Suite",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$1,965",
              "explain": "Wrong: $1,965 adds the $180 optional Livestreaming Kit ($1,785 + $180), even though the question explicitly excludes catering and optional equipment.",
              "jaExplain": "誤り: $1,965は設問で除外されている配信機材費$180（$1,785＋$180）を足してしまった誤計算です。",
              "explainMarks": [
                [
                  "explicitly excludes catering and optional equipment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "除外されている配信機材費$180",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$2,100",
              "explain": "Wrong: $2,100 is two full days in Maple Hall ($1,050 x 2) without subtracting the 15% multi-day room discount.",
              "jaExplain": "誤り: $2,100はMaple Hall 2日分の定価（$1,050×2）であり、2日連続予約の15%割引を差し引いていません。",
              "explainMarks": [
                [
                  "without subtracting the 15% multi-day room discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "15%割引を差し引いていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$1,785",
              "explain": "Correct: Maple Hall costs $1,050 per day x 2 consecutive days = $2,100; subtracting the 15% multi-day room discount ($315) gives $1,785.",
              "jaExplain": "正解: Maple Hallの室料$1,050×2日＝$2,100から、2日連続利用の15%割引（$315）を差し引くと$1,785になります。",
              "explainMarks": [
                [
                  "$1,050 per day x 2 consecutive days = $2,100",
                  "cue"
                ],
                [
                  "subtracting the 15% multi-day room discount ($315) gives $1,785",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$1,050×2日＝$2,100から",
                  "cue"
                ],
                [
                  "15%割引（$315）を差し引くと$1,785",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q179",
          "family": "f04-q179-willowbrook-change-policy",
          "number": 179,
          "docIndex": 1,
          "prompt": "Why does Mr. Santos expect to avoid a room-change fee?",
          "skill": "p7.revision-policy",
          "skillTag": "Deadline Rule Verification",
          "jaSkillTag": "変更期限ルール照合",
          "patternId": "p7.revision-override-conflict",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Reservations may be upgraded or downgraded without a modification fee up to 5 business days before the event start date",
            "Since today is ten business days ahead of our workshop, I trust there will be no room-change fee."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Upgrading to a higher-priced room always carries no modification fee.",
              "explain": "Wrong: Document 1 states that upgrades or downgrades are free only up to 5 business days before the event start date, not always.",
              "jaExplain": "誤り: 上位部屋への変更なら常に無料ではなく、開催5営業日前までの申請という期限条件があります。",
              "explainMarks": [
                [
                  "free only up to 5 business days before the event start date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "開催5営業日前までの申請という期限条件",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "He requested the change more than five business days in advance.",
              "explain": "Correct: Document 1 waives modification fees up to 5 business days ahead, and Mr. Santos sent his email on May 4, ten business days before May 18.",
              "jaExplain": "正解: 文書1では5営業日前までの変更が無料と定められており、Mr. Santosは10営業日前（5月4日）に連絡しているため手数料がかかりません。",
              "explainMarks": [
                [
                  "waives modification fees up to 5 business days ahead",
                  "answer"
                ],
                [
                  "ten business days before May 18",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5営業日前までの変更が無料",
                  "answer"
                ],
                [
                  "10営業日前（5月4日）に連絡",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "His company already paid the full booking balance upon reservation.",
              "explain": "Wrong: Document 1 requires only a 25% deposit upon booking, and early payment does not waive modification fees.",
              "jaExplain": "誤り: 予約時のデポジットは25%であり、全額先払いによる変更料免除の規定もありません。",
              "explainMarks": [
                [
                  "requires only a 25% deposit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予約時のデポジットは25%",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "His team is adding a paid catering package for both workshop days.",
              "explain": "Wrong: Hot buffet lunches were already part of the original booking, and catering does not determine room-change fees.",
              "jaExplain": "誤り: ランチは当初予約から入っており、変更料免除の根拠はケータリングではなく申請期日です。",
              "explainMarks": [
                [
                  "catering does not determine room-change fees",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "変更料免除の根拠はケータリングではなく申請期日",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q180",
          "family": "f04-q180-willowbrook-livestream-reason",
          "number": 180,
          "docIndex": 1,
          "prompt": "Why does Polaris Hydraulics Inc. want to add the Livestreaming Kit on May 19?",
          "skill": "p7.detail-cause",
          "skillTag": "Specific Purpose Detail",
          "jaSkillTag": "追加依頼の目的照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "add the Livestreaming Kit for Tuesday, May 19 only, so our Calgary branch technicians can watch the final equipment demonstration remotely"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "To record promotional videos for the Des Moines and Madison branches",
              "explain": "Wrong: The 14 technicians from Des Moines and Madison are attending in person, not watching promotional videos.",
              "jaExplain": "誤り: Des MoinesとMadisonの技術者14名は対面参加であり、販促動画撮影ではありません。",
              "explainMarks": [
                [
                  "attending in person",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "対面参加であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To let remote technicians in Calgary view the closing demonstration",
              "explain": "Correct: Directly paraphrases paragraph 4 of Document 2 stating the kit is for Tuesday, May 19 so Calgary branch technicians can watch the final equipment demonstration remotely.",
              "jaExplain": "正解: 文書2の第4段落にある「カルガリー支社の技術者が最終機材デモを遠隔視聴できるようにする」という理由に一致します。",
              "explainMarks": [
                [
                  "Calgary branch technicians can watch the final equipment demonstration remotely",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "カルガリー支社の技術者が最終機材デモを遠隔視聴",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To qualify for the fifteen percent multi-day equipment discount",
              "explain": "Wrong: Document 1 states that optional equipment is billed at standard rates and does not qualify for the 15% multi-day discount.",
              "jaExplain": "誤り: 15%割引は室料のみ対象で、オプション機材は通常料金です。",
              "explainMarks": [
                [
                  "optional equipment is billed at standard rates",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オプション機材は通常料金",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To replace faulty built-in projectors inside the upgraded hall",
              "explain": "Wrong: Maple Hall already has built-in stage lighting and dual projectors; no equipment fault is mentioned.",
              "jaExplain": "誤り: プロジェクターの故障は一切記載されておらず、Maple Hallにはデュアルプロジェクターが常設されています。",
              "explainMarks": [
                [
                  "no equipment fault is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "プロジェクターの故障は一切記載されておらず",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-d02",
      "part": 7,
      "family": "f04-p7-d02-cinderblock-coffee-subscription",
      "setType": "double",
      "range": [
        181,
        185
      ],
      "docs": [
        {
          "id": "f04-d02-doc1",
          "tabLabel": "Document 1: Subscription Page",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 2 · SUBSCRIPTION WEB PAGE",
          "title": "Cinderblock Coffee Roasters LLC - Office Bean Subscription Tiers",
          "subtitle": "www.cinderblockroasters.com/office-plans · Austin, Texas",
          "paragraphs": [
            "Keep your studio or office stocked with single-origin coffee roasted every Monday and dispatched by regional ground courier every Tuesday morning. All plans include complimentary grind customization (whole bean, drip, or espresso) and may be paused or changed anytime in the member dashboard."
          ],
          "table": {
            "headers": [
              "Plan Tier",
              "Monthly Delivery",
              "Monthly Price",
              "Included Perks"
            ],
            "rows": [
              [
                "Studio Starter",
                "6 lbs (one delivery/mo)",
                "$108",
                "Free shipping"
              ],
              [
                "Team Standard",
                "12 lbs (two 6-lb deliveries/mo)",
                "$204",
                "Free shipping + loaner burr grinder"
              ],
              [
                "Enterprise Roast",
                "24 lbs (weekly 6-lb deliveries)",
                "$384",
                "Free shipping + loaner grinder + quarterly tasting"
              ]
            ]
          },
          "bullets": [
            "Roast Cycle & Cutoff: Updates to bean origin, grind setting, or delivery address must be submitted by Thursday at 5:00 P.M. to take effect for the following Tuesday's shipment.",
            "Equipment Care: Loaner commercial burr grinders remain the property of Cinderblock Coffee Roasters LLC and are exchanged free of charge within 48 hours if a mechanical fault occurs.",
            "Billing Options: Monthly plans are billed on the first business day of each month; customers who choose annual prepayment receive one complimentary month (pay for 11 months, receive 12)."
          ]
        },
        {
          "id": "f04-d02-doc2",
          "tabLabel": "Document 2: Support E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · CUSTOMER SUPPORT E-MAIL",
          "title": "Re: Grinder Replacement & Plan Upgrade for Pecan Grove Architecture",
          "meta": [
            [
              "From",
              "Naomi Yoshida <support@cinderblockroasters.com>"
            ],
            [
              "To",
              "Arthur Reynolds <a.reynolds@pecangrovearch.com>"
            ],
            [
              "Date",
              "Friday, October 9, 10:22 A.M."
            ],
            [
              "Subject",
              "Re: Grinder Replacement & Plan Upgrade for Pecan Grove Architecture"
            ]
          ],
          "paragraphs": [
            "Dear Mr. Reynolds,",
            "Thank you for letting us know about the jammed motor on your office's commercial burr grinder and for reaching out to expand your monthly coffee supply before twelve new landscape architects join your studio next month.",
            "First, our maintenance courier will deliver a freshly calibrated replacement grinder to your Congress Avenue reception desk tomorrow morning, Saturday, October 10, between 9:00 A.M. and 11:00 A.M., and pick up the faulty unit at no cost.",
            "Second, I have upgraded Pecan Grove Architecture's subscription from the Team Standard tier to the Enterprise Roast tier effective November 1, and changed your grind preference from drip to whole bean as requested. Because your message arrived this morning rather than before yesterday's deadline, your mid-October box leaving Tuesday, October 13 will still arrive pre-ground for drip, and whole-bean deliveries will begin with the following shipment.",
            "Finally, since you inquired about moving to annual prepayment for your upgraded tier starting November 1, I have uploaded an annual invoice reflecting our eleven-for-twelve discount. Please approve it in your dashboard by October 26 to lock in the yearly billing option.",
            "Warm regards, Naomi Yoshida, Account Support Lead"
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q181",
          "family": "f04-q181-cinderblock-grinder-policy",
          "number": 181,
          "docIndex": 0,
          "prompt": "According to the web page, what happens if a subscriber's loaner grinder develops a mechanical problem?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Service Policy Detail",
          "jaSkillTag": "サービス保証規定の確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Loaner commercial burr grinders remain the property of Cinderblock Coffee Roasters LLC and are exchanged free of charge within 48 hours if a mechanical fault occurs."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "The subscriber ships the broken grinder back for paid repairs.",
              "explain": "Wrong: Document 1 states the grinder is exchanged free of charge rather than billed for paid repairs.",
              "jaExplain": "誤り: 有償修理ではなく無料で交換されると文書1に明記されています。",
              "explainMarks": [
                [
                  "exchanged free of charge",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料で交換される",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The company credits one complimentary month to the client's account.",
              "explain": "Wrong: One complimentary month is the perk for choosing annual prepayment, not compensation for a grinder issue.",
              "jaExplain": "誤り: 1か月分無料は年額前払い特典であり、グラインダー故障の補償ではありません。",
              "explainMarks": [
                [
                  "perk for choosing annual prepayment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "年額前払い特典であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The customer purchases a discounted replacement through the dashboard.",
              "explain": "Wrong: Loaner grinders remain the roaster's property and are swapped out at zero cost.",
              "jaExplain": "誤り: 貸与グラインダーの所有権は焙煎会社にあり、顧客が割引購入する必要はありません。",
              "explainMarks": [
                [
                  "swapped out at zero cost",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "所有権は焙煎会社にあり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The roaster swaps it for another unit within two days at no charge.",
              "explain": "Correct: Paraphrases Document 1's Equipment Care bullet promising exchange free of charge within 48 hours (two days).",
              "jaExplain": "正解: 文書1のEquipment Careにある「故障時は48時間（2日）以内に無料で交換」という規定を正確に言い換えています。",
              "explainMarks": [
                [
                  "exchange free of charge within 48 hours (two days)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "48時間（2日）以内に無料で交換",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q182",
          "family": "f04-q182-cinderblock-prior-tier-inference",
          "number": 182,
          "docIndex": 1,
          "prompt": "What is implied about Pecan Grove Architecture prior to November 1?",
          "skill": "p7.inference-2doc",
          "skillTag": "Cross-Doc Historical Inference",
          "jaSkillTag": "2文書照合による現状推測",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Team Standard",
            "12 lbs (two 6-lb deliveries/mo)",
            "upgraded Pecan Grove Architecture's subscription from the Team Standard tier to the Enterprise Roast tier effective November 1"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "It received twelve pounds of coffee per month across two deliveries.",
              "explain": "Correct: Document 2 shows the firm is upgrading from Team Standard effective November 1, and Document 1's table shows Team Standard provides 12 lbs via two 6-lb deliveries per month.",
              "jaExplain": "正解: 文書2から11月1日以前はTeam Standardプランだったことが分かり、文書1の表より同プランは月12ポンド（6ポンド×月2回配送）だと導き出せます。",
              "explainMarks": [
                [
                  "upgrading from Team Standard effective November 1",
                  "cue"
                ],
                [
                  "12 lbs via two 6-lb deliveries per month",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Team Standardプランだった",
                  "cue"
                ],
                [
                  "月12ポンド（6ポンド×月2回配送）",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It paid for all monthly coffee shipments on an annual billing schedule.",
              "explain": "Wrong: Document 2 notes that Mr. Reynolds just inquired about moving to annual prepayment starting November 1.",
              "jaExplain": "誤り: 年額前払いへの切り替えは11月1日から検討している段階であり、従来は年払いではありませんでした。",
              "explainMarks": [
                [
                  "just inquired about moving to annual prepayment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "11月1日から検討している段階",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It ordered exclusively whole-bean coffee for its Congress Avenue studio.",
              "explain": "Wrong: Document 2 states Ms. Yoshida changed their grind preference 'from drip to whole bean', meaning they previously ordered pre-ground drip coffee.",
              "jaExplain": "誤り: ドリップ用（粉）からホールビーン（豆）へ変更したため、以前はドリップ用を注文していました。",
              "explainMarks": [
                [
                  "changed their grind preference 'from drip to whole bean'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ドリップ用（粉）からホールビーン（豆）へ変更",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It owned its own commercial burr grinder rather than borrowing one.",
              "explain": "Wrong: Team Standard includes a loaner burr grinder owned by Cinderblock Coffee Roasters LLC, which Cinderblock is replacing for free.",
              "jaExplain": "誤り: Team Standardには無料貸与グラインダーが含まれており、所有権はCinderblock側にあります。",
              "explainMarks": [
                [
                  "loaner burr grinder owned by Cinderblock Coffee Roasters LLC",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料貸与グラインダーが含まれており",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q183",
          "family": "f04-q183-cinderblock-cutoff-conflict",
          "number": 183,
          "docIndex": 1,
          "prompt": "Why will Pecan Grove Architecture's October 13 delivery NOT consist of whole beans?",
          "skill": "p7.revision-override",
          "skillTag": "Cutoff Deadline Conflict",
          "jaSkillTag": "締切超過による変更見送り",
          "patternId": "p7.revision-override-conflict",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Updates to bean origin, grind setting, or delivery address must be submitted by Thursday at 5:00 P.M. to take effect for the following Tuesday's shipment.",
            "Friday, October 9, 10:22 A.M.",
            "Because your message arrived this morning rather than before yesterday's deadline, your mid-October box leaving Tuesday, October 13 will still arrive pre-ground for drip"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Whole-bean customization is unavailable on the Team Standard tier.",
              "explain": "Wrong: Document 1 explicitly states that all plans include complimentary grind customization (whole bean, drip, or espresso).",
              "jaExplain": "誤り: 文書1に全プランで挽き方カスタマイズ（豆・ドリップ・エスプレッソ）が無料と明記されています。",
              "explainMarks": [
                [
                  "all plans include complimentary grind customization",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全プランで挽き方カスタマイズ",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The studio's replacement grinder will not arrive until late October.",
              "explain": "Wrong: The replacement grinder is scheduled to arrive tomorrow morning, Saturday, October 10, three days before October 13.",
              "jaExplain": "誤り: 代替グラインダーは翌朝の10月10日（土）に届く予定であり、遅延が理由ではありません。",
              "explainMarks": [
                [
                  "scheduled to arrive tomorrow morning, Saturday, October 10",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "翌朝の10月10日（土）に届く予定",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Mr. Reynolds submitted his change after the Thursday 5:00 P.M. cutoff.",
              "explain": "Correct: Document 1 requires grind updates by Thursday at 5:00 P.M. for Tuesday's dispatch, and Document 2 (dated Friday, October 9) explains that his request arrived Friday morning after yesterday's deadline.",
              "jaExplain": "正解: 文書1の締切は木曜5:00 P.M.であり、Mr. Reynoldsの連絡が金曜（10月9日）朝に届いて締切を過ぎていたため、10月13日発送分には反映されません。",
              "explainMarks": [
                [
                  "requires grind updates by Thursday at 5:00 P.M.",
                  "cue"
                ],
                [
                  "arrived Friday morning after yesterday's deadline",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "締切は木曜5:00 P.M.",
                  "cue"
                ],
                [
                  "金曜（10月9日）朝に届いて締切を過ぎていた",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The annual prepayment invoice has not been approved in the dashboard.",
              "explain": "Wrong: Annual billing approval is due October 26 for November 1 onward and does not affect grind settings for October 13.",
              "jaExplain": "誤り: 年払い請求書の承認期限は10月26日（11月分以降）であり、10月13日発送分の挽き方とは無関係です。",
              "explainMarks": [
                [
                  "does not affect grind settings for October 13",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10月13日発送分の挽き方とは無関係",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q184",
          "family": "f04-q184-cinderblock-annual-math",
          "number": 184,
          "docIndex": 1,
          "prompt": "How much will Pecan Grove Architecture pay if it approves the annual prepayment invoice for its upgraded tier?",
          "skill": "p7.quantitative-math",
          "skillTag": "Annual Prepayment Math",
          "jaSkillTag": "年額前払い割引の数値計算",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "$384",
            "customers who choose annual prepayment receive one complimentary month (pay for 11 months, receive 12)",
            "upgraded Pecan Grove Architecture's subscription from the Team Standard tier to the Enterprise Roast tier"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "$4,224",
              "explain": "Correct: Enterprise Roast is $384/month; under the annual eleven-for-twelve discount, 11 months x $384 = $4,224.",
              "jaExplain": "正解: アップグレード後のEnterprise Roastプランは月額$384で、年額前払い（11か月分で12か月利用）を適用すると $384×11＝$4,224 になります。",
              "explainMarks": [
                [
                  "Enterprise Roast is $384/month",
                  "cue"
                ],
                [
                  "11 months x $384 = $4,224",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月額$384",
                  "cue"
                ],
                [
                  "$384×11＝$4,224",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$4,608",
              "explain": "Wrong: $4,608 is 12 full months at $384 without subtracting the one complimentary month for annual prepayment.",
              "jaExplain": "誤り: $4,608は12か月満額（$384×12）であり、年額前払いの1か月無料特典が反映されていません。",
              "explainMarks": [
                [
                  "without subtracting the one complimentary month",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1か月無料特典が反映されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$2,244",
              "explain": "Wrong: $2,244 calculates 11 months of the old Team Standard tier ($204 x 11) instead of the upgraded Enterprise Roast tier.",
              "jaExplain": "誤り: $2,244は旧プランTeam Standard（$204×11か月）の金額であり、変更後のEnterprise Roastではありません。",
              "explainMarks": [
                [
                  "old Team Standard tier ($204 x 11)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "旧プランTeam Standard",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$3,840",
              "explain": "Wrong: $3,840 equals only 10 months at $384 rather than 11 months.",
              "jaExplain": "誤り: $3,840は10か月分（$384×10）の計算であり、規定の11か月分より1か月少ない誤答です。",
              "explainMarks": [
                [
                  "only 10 months at $384 rather than 11 months",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10か月分（$384×10）の計算",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q185",
          "family": "f04-q185-cinderblock-new-perk-crossref",
          "number": 185,
          "docIndex": 1,
          "prompt": "Which included perk will Pecan Grove Architecture gain for the first time after its November 1 upgrade?",
          "skill": "p7.crossref-2doc",
          "skillTag": "2-Doc Plan Comparison",
          "jaSkillTag": "2文書プラン特典比較",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Free shipping + loaner burr grinder",
            "Free shipping + loaner grinder + quarterly tasting",
            "upgraded Pecan Grove Architecture's subscription from the Team Standard tier to the Enterprise Roast tier"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Complimentary ground courier shipping on monthly boxes",
              "explain": "Wrong: Free shipping was already included in every tier, including Team Standard.",
              "jaExplain": "誤り: 無料配送は旧プランのTeam Standard（および全プラン）に既に含まれていました。",
              "explainMarks": [
                [
                  "already included in every tier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "旧プランのTeam Standard（および全プラン）に既に含まれていました",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A quarterly coffee tasting hosted for its office staff",
              "explain": "Correct: Comparing Team Standard ('Free shipping + loaner burr grinder') with Enterprise Roast ('Free shipping + loaner grinder + quarterly tasting') shows that quarterly tasting is the newly added perk.",
              "jaExplain": "正解: Team StandardとEnterprise Roastの特典を比較すると、送料無料と貸与グラインダーは継続で、新しく加わるのは四半期ごとのテイスティング（quarterly tasting）です。",
              "explainMarks": [
                [
                  "quarterly tasting is the newly added perk",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新しく加わるのは四半期ごとのテイスティング（quarterly tasting）",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Free use of a commercial burr grinder at the office",
              "explain": "Wrong: Pecan Grove Architecture already had a loaner commercial burr grinder under Team Standard (as confirmed by the jammed grinder replacement).",
              "jaExplain": "誤り: 業務用グラインダーの無料貸与はTeam Standardの時点で既に利用していました。",
              "explainMarks": [
                [
                  "already had a loaner commercial burr grinder under Team Standard",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Team Standardの時点で既に利用していました",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "No-cost switching among whole-bean, drip, and espresso grinds",
              "explain": "Wrong: Document 1 states that all plans include complimentary grind customization.",
              "jaExplain": "誤り: 挽き方の無料カスタマイズは全プラン共通の基本特典です。",
              "explainMarks": [
                [
                  "all plans include complimentary grind customization",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全プラン共通の基本特典",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-t01",
      "part": 7,
      "family": "f04-p7-t01-harborline-freight-adjustment",
      "setType": "triple",
      "range": [
        186,
        190
      ],
      "docs": [
        {
          "id": "f04-t01-doc1",
          "tabLabel": "Document 1: Freight Tariff",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 3 · SHIPPING TARIFF SHEET",
          "title": "Harborline Freight Logistics - Regional Trade-Show Shipping Tariff",
          "subtitle": "Door-to-Booth Crated Transport · Savannah, Georgia",
          "paragraphs": [
            "Harborline Freight Logistics provides dedicated crated shipping for trade-show exhibitors across the southeastern United States. Freight charges are determined by total shipment weight tier and chosen transit speed."
          ],
          "table": {
            "headers": [
              "Service Code",
              "Weight Tier",
              "Standard (3-Day)",
              "Priority Next-Day",
              "Liftgate Handling"
            ],
            "rows": [
              [
                "HL-A",
                "Up to 150 kg",
                "$260",
                "$410",
                "$55"
              ],
              [
                "HL-B",
                "151 to 300 kg",
                "$390",
                "$590",
                "$75"
              ],
              [
                "HL-C",
                "301 to 500 kg",
                "$540",
                "$780",
                "$95"
              ]
            ]
          },
          "bullets": [
            "Liftgate Waiver: The Liftgate Handling fee is automatically waived when both the pickup warehouse and the destination convention venue have raised truck-height loading docks.",
            "Guaranteed Priority Refund: If a Priority Next-Day shipment arrives after its scheduled delivery window due to carrier delay, Harborline credits the price difference between Priority Next-Day and Standard (3-Day) service to the client's invoice.",
            "Terminal Holding: Overnight crate storage at a regional hub is $40 per night after the first 24 complimentary hours."
          ]
        },
        {
          "id": "f04-t01-doc2",
          "tabLabel": "Document 2: Invoice #HL-9042",
          "genre": "invoice",
          "badge": "DOCUMENT 2 OF 3 · COMMERCIAL INVOICE",
          "title": "Harborline Freight Logistics - Invoice #HL-9042",
          "meta": [
            [
              "Invoice Date",
              "Wednesday, March 11"
            ],
            [
              "Client",
              "Solaris Architectural Lighting (Attn: Haruto Watanabe)"
            ],
            [
              "Pickup Site",
              "Savannah Warehouse Bay 2 (Raised Dock)"
            ],
            [
              "Destination",
              "Charlotte Convention Pavilion, Hall B (Raised Dock)"
            ],
            [
              "Scheduled Delivery",
              "Thursday, March 12, by 2:00 P.M."
            ]
          ],
          "table": {
            "headers": [
              "Line Item",
              "Service Code",
              "Amount"
            ],
            "rows": [
              [
                "2 Crates - LED Display Fixtures (Total 240 kg) - Priority Next-Day",
                "HL-B",
                "$590"
              ],
              [
                "Liftgate Handling Fee",
                "HL-B",
                "$75"
              ],
              [
                "Cargo Transit Insurance (Full Replacement)",
                "INS-2",
                "$65"
              ],
              [
                "Total Billed",
                "",
                "$730"
              ]
            ]
          },
          "footerNote": "Payment due within 15 days of invoice date. Please direct billing inquiries or adjustment requests to Brenda West at billing@harborlinefreight.com."
        },
        {
          "id": "f04-t01-doc3",
          "tabLabel": "Document 3: Client E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · BILLING ADJUSTMENT E-MAIL",
          "title": "Billing Credit Request for Invoice #HL-9042",
          "meta": [
            [
              "From",
              "Haruto Watanabe <h.watanabe@solarislighting.com>"
            ],
            [
              "To",
              "Brenda West <billing@harborlinefreight.com>"
            ],
            [
              "Date",
              "Friday, March 13"
            ],
            [
              "Subject",
              "Billing Credit Request for Invoice #HL-9042"
            ]
          ],
          "paragraphs": [
            "Dear Ms. West,",
            "Our two crates of LED display fixtures for the Southeast Lighting Design Fair finally arrived at Hall B this morning, Friday, March 13, at 9:40 A.M. According to the dispatcher I spoke with yesterday afternoon, a mechanical breakdown on the northbound truck out of Savannah delayed our transfer overnight at your Columbia hub.",
            "Fortunately, our booth installers still completed setup ahead of tonight's preview reception, and every fixture arrived intact, so we will not be filing a cargo damage claim. However, two line items on Invoice #HL-9042 require correction before our accounting department releases payment.",
            "First, because the shipment missed its guaranteed Thursday delivery window due to your carrier delay, please apply the published service credit for our HL-B weight tier. Second, as noted on the invoice header, both our Savannah warehouse bay and Hall B at the Charlotte Convention Pavilion have raised truck-height loading docks, so no liftgate truck was needed or used.",
            "Please send a revised invoice reflecting both credits while keeping the cargo transit insurance line unchanged, and I will clear payment promptly.",
            "Sincerely, Haruto Watanabe, Trade Show Manager, Solaris Architectural Lighting"
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q186",
          "family": "f04-q186-harborline-liftgate-waiver",
          "number": 186,
          "docIndex": 0,
          "prompt": "According to the tariff sheet, when is the Liftgate Handling fee waived?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Tariff Waiver Condition",
          "jaSkillTag": "手数料免除条件の照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "The Liftgate Handling fee is automatically waived when both the pickup warehouse and the destination convention venue have raised truck-height loading docks."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "When total crate weight stays below one hundred fifty kilograms",
              "explain": "Wrong: Shipments up to 150 kg (HL-A) still carry a $55 Liftgate Handling fee unless both sites have raised docks.",
              "jaExplain": "誤り: 150kg以下（HL-A）でも$55の手数料が設定されており、重量による免除ではありません。",
              "explainMarks": [
                [
                  "still carry a $55 Liftgate Handling fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "150kg以下（HL-A）でも$55の手数料",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When an exhibitor selects Priority Next-Day delivery service",
              "explain": "Wrong: Priority Next-Day service does not automatically waive Liftgate Handling; the waiver depends on dock height at both locations.",
              "jaExplain": "誤り: 翌日優先便の選択で免除されるのではなく、発着双方のドック設備条件で決まります。",
              "explainMarks": [
                [
                  "depends on dock height at both locations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "発着双方のドック設備条件",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "When both the pickup site and venue have raised loading docks",
              "explain": "Correct: Directly paraphrases the Liftgate Waiver bullet in Document 1.",
              "jaExplain": "正解: 文書1のLiftgate Waiverに、集荷倉庫と搬入先展示会場の両方にトラック高さの搬入ドック（raised loading docks）がある場合は自動免除と明記されています。",
              "explainMarks": [
                [
                  "Liftgate Waiver bullet in Document 1",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "集荷倉庫と搬入先展示会場の両方にトラック高さの搬入ドック",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When crates are held at a regional terminal for under one day",
              "explain": "Wrong: Under 24 hours at a regional hub waives Terminal Holding storage ($40/night), not the Liftgate Handling fee.",
              "jaExplain": "誤り: 24時間以内で無料になるのは中継ターミナル保管料（$40/泊）であり、リフトゲート作業料ではありません。",
              "explainMarks": [
                [
                  "waives Terminal Holding storage ($40/night)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "中継ターミナル保管料（$40/泊）",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q187",
          "family": "f04-q187-harborline-due-date",
          "number": 187,
          "docIndex": 1,
          "prompt": "By what date is payment for Invoice #HL-9042 scheduled to be due?",
          "skill": "p7.fine-print-date",
          "skillTag": "Invoice Footer Date Math",
          "jaSkillTag": "請求書注記の支払期日計算",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Wednesday, March 11",
            "Payment due within 15 days of invoice date."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "March 12",
              "explain": "Wrong: March 12 was the scheduled Priority Next-Day delivery date, not the invoice payment due date.",
              "jaExplain": "誤り: 3月12日は配送予定日であり、支払期日ではありません。",
              "explainMarks": [
                [
                  "scheduled Priority Next-Day delivery date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送予定日であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "March 13",
              "explain": "Wrong: March 13 is the date the crates arrived and Mr. Watanabe sent his email, not the payment due date.",
              "jaExplain": "誤り: 3月13日は貨物到着日およびメール送信日であり、支払期日ではありません。",
              "explainMarks": [
                [
                  "date the crates arrived and Mr. Watanabe sent his email",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貨物到着日およびメール送信日",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "March 28",
              "explain": "Wrong: March 28 adds 15 days to March 13 (arrival date) instead of March 11 (invoice date).",
              "jaExplain": "誤り: 3月28日は到着日（3月13日）から15日後の誤算であり、基準は請求書発行日（3月11日）です。",
              "explainMarks": [
                [
                  "adds 15 days to March 13 (arrival date) instead of March 11",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "到着日（3月13日）から15日後",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "March 26",
              "explain": "Correct: Document 2 lists the Invoice Date as March 11 and states in the footer that payment is due within 15 days of invoice date (March 11 + 15 days = March 26).",
              "jaExplain": "正解: 文書2の発行日は3月11日（March 11）、フッターに発行日から15日以内（within 15 days of invoice date）とあるため、11＋15＝3月26日が支払期日です。",
              "explainMarks": [
                [
                  "Invoice Date as March 11",
                  "cue"
                ],
                [
                  "March 11 + 15 days = March 26",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "発行日は3月11日（March 11）",
                  "cue"
                ],
                [
                  "11＋15＝3月26日が支払期日",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q188",
          "family": "f04-q188-harborline-delay-cause",
          "number": 188,
          "docIndex": 2,
          "prompt": "Why did the LED display fixtures reach Charlotte Convention Pavilion on March 13?",
          "skill": "p7.detail-cause",
          "skillTag": "Shipment Delay Cause",
          "jaSkillTag": "配送遅延原因の確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "a mechanical breakdown on the northbound truck out of Savannah delayed our transfer overnight at your Columbia hub"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "The exhibition hall loading bay was closed on Thursday afternoon.",
              "explain": "Wrong: No closure of Hall B's loading bay is mentioned; the truck broke down in transit.",
              "jaExplain": "誤り: 会場の搬入口閉鎖ではなく、輸送トラックの故障による遅延です。",
              "explainMarks": [
                [
                  "No closure of Hall B's loading bay is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会場の搬入口閉鎖ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A carrier truck suffered a mechanical failure during northbound transit.",
              "explain": "Correct: Matches Document 3 paragraph 2 reporting that a mechanical breakdown on the northbound truck out of Savannah delayed the transfer overnight at the Columbia hub.",
              "jaExplain": "正解: 文書3の第2段落に、サバンナ発の北行きトラックが機械故障（mechanical breakdown）を起こしてコロンビア拠点で一晩遅れたと明記されています。",
              "explainMarks": [
                [
                  "mechanical breakdown on the northbound truck out of Savannah",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "北行きトラックが機械故障（mechanical breakdown）",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Solaris Architectural Lighting misreported the total crate weight.",
              "explain": "Wrong: The 240 kg weight (HL-B) is never disputed; Mr. Watanabe cites HL-B accurately in his credit request.",
              "jaExplain": "誤り: 貨物総重量240kg（HL-B区分）に誤りはなく、重量申告ミスではありません。",
              "explainMarks": [
                [
                  "240 kg weight (HL-B) is never disputed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "重量申告ミスではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A liftgate truck had to be dispatched from the Savannah warehouse.",
              "explain": "Wrong: Document 3 confirms no liftgate truck was needed or used because both sites have raised docks.",
              "jaExplain": "誤り: 発着双方に高床ドックがあるためリフトゲート車は不要かつ未使用だったと明記されています。",
              "explainMarks": [
                [
                  "no liftgate truck was needed or used",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リフトゲート車は不要かつ未使用",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q189",
          "family": "f04-q189-harborline-not-requested",
          "number": 189,
          "docIndex": 2,
          "prompt": "Which of the following is NOT requested by Mr. Watanabe in his e-mail?",
          "skill": "p7.not-except",
          "skillTag": "NOT Elimination",
          "jaSkillTag": "NOT消去問題",
          "patternId": "p7.not-except-elimination",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "every fixture arrived intact, so we will not be filing a cargo damage claim",
            "apply the published service credit for our HL-B weight tier",
            "send a revised invoice reflecting both credits"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Reimbursement for damaged LED display fixtures",
              "explain": "Correct: Document 3 paragraph 3 explicitly states that every fixture arrived intact, so they will not be filing a cargo damage claim.",
              "jaExplain": "正解: 文書3の第3段落に全照明器具が無傷で届いたため破損補償請求は行わない（not be filing a cargo damage claim）と明記されています。",
              "explainMarks": [
                [
                  "every fixture arrived intact, so they will not be filing a cargo damage claim",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "破損補償請求は行わない",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Application of the published HL-B delay credit",
              "explain": "Wrong: Explicitly requested in Document 3 paragraph 4 ('please apply the published service credit for our HL-B weight tier').",
              "jaExplain": "誤り: HL-B区分の遅延クレジット適用は文書3第4段落で明示的に依頼されています。",
              "explainMarks": [
                [
                  "apply the published service credit for our HL-B weight tier",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遅延クレジット適用は文書3第4段落で明示的に依頼",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Removal of the $75 Liftgate Handling charge",
              "explain": "Wrong: Explicitly requested in Document 3 paragraph 4 because both sites have raised docks and no liftgate truck was used.",
              "jaExplain": "誤り: リフトゲート手数料の取り消しは文書3第4段落で明確に求めています。",
              "explainMarks": [
                [
                  "both sites have raised docks and no liftgate truck was used",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リフトゲート手数料の取り消しは文書3第4段落で明確に求めています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Issuance of an updated commercial invoice",
              "explain": "Wrong: Explicitly requested in Document 3 paragraph 5 ('Please send a revised invoice reflecting both credits').",
              "jaExplain": "誤り: 修正版請求書の発行は文書3最終段落で依頼しています。",
              "explainMarks": [
                [
                  "Please send a revised invoice reflecting both credits",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "修正版請求書の発行は文書3最終段落で依頼",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q190",
          "family": "f04-q190-harborline-3doc-revised-total",
          "number": 190,
          "docIndex": 2,
          "prompt": "How much should Solaris Architectural Lighting pay on its revised invoice?",
          "skill": "p7.crossref-3doc",
          "skillTag": "3-Document Invoice Synthesis",
          "jaSkillTag": "3文書統合・請求額再計算",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "credits the price difference between Priority Next-Day and Standard (3-Day) service to the client's invoice",
            "Cargo Transit Insurance (Full Replacement)",
            "keeping the cargo transit insurance line unchanged"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "$390",
              "explain": "Wrong: $390 includes only the adjusted Standard (3-Day) HL-B freight rate and omits the $65 Cargo Transit Insurance that Mr. Watanabe explicitly keeps unchanged.",
              "jaExplain": "誤り: $390は通常便HL-Bの運賃のみで、変更せず残す貨物保険料$65を足し忘れています。",
              "explainMarks": [
                [
                  "omits the $65 Cargo Transit Insurance",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貨物保険料$65を足し忘れています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$530",
              "explain": "Wrong: $530 subtracts only the $200 Priority delay credit from $730 while failing to remove the $75 Liftgate Handling fee.",
              "jaExplain": "誤り: $530は遅延返金$200のみを$730から引いた金額で、免除対象のリフトゲート料$75を引き忘れています。",
              "explainMarks": [
                [
                  "failing to remove the $75 Liftgate Handling fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リフトゲート料$75を引き忘れています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$455",
              "explain": "Correct: Across all 3 docs: Original total $730 minus $200 Priority-to-Standard HL-B delay credit ($590 - $390) minus $75 waived Liftgate fee = $455 (equivalently $390 Standard HL-B + $65 unchanged insurance = $455).",
              "jaExplain": "正解: 3文書を統合すると、請求総額$730からHL-B遅延差額$200（$590−$390）とリフトゲート免除$75を差し引き、貨物保険$65を残すため $390＋$65＝$455 になります。",
              "explainMarks": [
                [
                  "Original total $730 minus $200 Priority-to-Standard HL-B delay credit ($590 - $390) minus $75 waived Liftgate fee = $455",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "HL-B遅延差額$200（$590−$390）とリフトゲート免除$75を差し引き",
                  "cue"
                ],
                [
                  "$390＋$65＝$455",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$655",
              "explain": "Wrong: $655 subtracts only the $75 Liftgate Handling fee from $730 without applying the $200 Priority Next-Day delay credit.",
              "jaExplain": "誤り: $655はリフトゲート料$75のみを引いた金額で、翌日便遅延の差額クレジット$200が漏れています。",
              "explainMarks": [
                [
                  "without applying the $200 Priority Next-Day delay credit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "翌日便遅延の差額クレジット$200が漏れています",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-t02",
      "part": 7,
      "family": "f04-p7-t02-cedarcrest-amphitheater-bid",
      "setType": "triple",
      "range": [
        191,
        195
      ],
      "docs": [
        {
          "id": "f04-t02-doc1",
          "tabLabel": "Document 1: News Article",
          "genre": "article",
          "badge": "DOCUMENT 1 OF 3 · LOCAL CIVIC NEWS ARTICLE",
          "title": "Cedarcrest Parks Commission Moves Ahead With Lakeside Amphitheater Overhaul",
          "subtitle": "Willamette Civic Chronicle · By Toby Sanders · August 4",
          "paragraphs": [
            "The Cedarcrest Parks Commission voted unanimously Tuesday night to allocate $620,000 for structural renovations to the 40-year-old Lakeside Amphitheater, including a weather-resistant acoustic canopy, wheelchair-accessible seating tiers, and solar-powered pathway lighting.",
            "Commission Chair Evelyn Russell emphasized that the renovated amphitheater must reopen in time for the annual Summer Solstice Chamber Series on June 20 next year. Because winter rainfall delays concrete pouring between January and March, the commission requires the selected general contractor to finish construction within 16 weeks of breaking ground on September 14.",
            "In addition, under a municipal green-procurement ordinance enacted in April, any public park construction contract exceeding $500,000 must go to a firm holding Certified Sustainable Builder (CSB) accreditation and providing at least a 5-year structural warranty. Sealed bids from four shortlisted regional contractors will be reviewed by the selection committee on August 19."
          ]
        },
        {
          "id": "f04-t02-doc2",
          "tabLabel": "Document 2: Bid Summary",
          "genre": "schedule",
          "badge": "DOCUMENT 2 OF 3 · PROCUREMENT BID TABLE",
          "title": "Lakeside Amphitheater Renovation - Shortlisted Bid Comparison",
          "meta": [
            [
              "Prepared By",
              "Cedarcrest Parks Procurement Office"
            ],
            [
              "Committee Review Date",
              "Wednesday, August 19"
            ],
            [
              "Approved Budget Ceiling",
              "$620,000"
            ]
          ],
          "table": {
            "headers": [
              "Contractor",
              "Bid Total",
              "Estimated Duration",
              "CSB Accredited",
              "Structural Warranty"
            ],
            "rows": [
              [
                "Rainier Timbercraft",
                "$585,000",
                "14 weeks",
                "Yes",
                "5 years"
              ],
              [
                "Timberline Masonry & Steel",
                "$540,000",
                "15 weeks",
                "No",
                "7 years"
              ],
              [
                "Veridian EcoBuild Systems",
                "$610,000",
                "16 weeks",
                "Yes",
                "6 years"
              ],
              [
                "Summit Acoustic Structures",
                "$595,000",
                "18 weeks",
                "Yes",
                "8 years"
              ]
            ]
          },
          "footerNote": "Designated project managers: Pauline Scott (Rainier Timbercraft), Gareth White (Timberline Masonry & Steel), Marta Romero (Veridian EcoBuild Systems), Colin Young (Summit Acoustic Structures)."
        },
        {
          "id": "f04-t02-doc3",
          "tabLabel": "Document 3: Committee E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · INTERNAL COMMITTEE E-MAIL",
          "title": "Outcome of Lakeside Amphitheater Contractor Selection",
          "meta": [
            [
              "From",
              "Evelyn Russell <e.russell@cedarcrestparks.gov>"
            ],
            [
              "To",
              "Rajiv Subramanian <r.subramanian@cedarcrestparks.gov>"
            ],
            [
              "Date",
              "Thursday, August 20"
            ],
            [
              "Subject",
              "Outcome of Lakeside Amphitheater Contractor Selection"
            ]
          ],
          "paragraphs": [
            "Hi Rajiv,",
            "Thank you for compiling the technical scoring sheets yesterday before heading to the Portland forestry symposium. I wanted to update you on the committee's final decision before we publish the formal award notice tomorrow morning, August 21.",
            "Two of the four shortlisted firms were disqualified immediately during compliance screening: one lacked the mandatory green-procurement accreditation, and another exceeded our maximum construction timeline.",
            "Between the two remaining compliant contractors, we initially leaned toward the lower-priced proposal. However, during reference verification this morning, that contractor notified us that its primary laminated-timber supplier just announced a six-week maintenance shutdown, meaning it could no longer meet our September 14 groundbreaking date or guarantee completion before winter rains.",
            "Accordingly, the committee voted unanimously to award the renovation contract to the other compliant firm. Could you email their designated project manager before noon tomorrow to schedule our pre-construction kickoff meeting for Monday, August 31?",
            "Best regards, Evelyn Russell, Commission Chair"
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q191",
          "family": "f04-q191-cedarcrest-timeline-reason",
          "number": 191,
          "docIndex": 0,
          "prompt": "According to the article, why must the amphitheater renovation be finished within sixteen weeks?",
          "skill": "p7.detail-cause",
          "skillTag": "Schedule Constraint Cause",
          "jaSkillTag": "工期制限の理由確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Because winter rainfall delays concrete pouring between January and March, the commission requires the selected general contractor to finish construction within 16 weeks of breaking ground on September 14."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "The municipal green-procurement ordinance expires at the end of December.",
              "explain": "Wrong: The green-procurement ordinance was enacted in April with no expiration date mentioned.",
              "jaExplain": "誤り: グリーン調達条例に12月末の失効期限があるとは記載されていません。",
              "explainMarks": [
                [
                  "no expiration date mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "失効期限があるとは記載されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Winter rainfall can disrupt concrete work and delay the June reopening.",
              "explain": "Correct: Paraphrases Document 1 paragraph 2 explaining that winter rainfall delays concrete pouring between January and March while the venue must reopen by June 20.",
              "jaExplain": "正解: 文書1の第2段落に、1月〜3月の冬季降雨がコンクリート打設を遅らせるため、来年6月20日の再開に間に合わせるよう16週間以内の完工を求めると書かれています。",
              "explainMarks": [
                [
                  "winter rainfall delays concrete pouring between January and March",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1月〜3月の冬季降雨がコンクリート打設を遅らせる",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Solar pathway lights cannot be installed after the spring equinox.",
              "explain": "Wrong: Solar-powered pathway lighting is listed among the upgrades, with no spring equinox installation restriction.",
              "jaExplain": "誤り: ソーラー照明は改修項目の一つですが、春分以降の設置制限は記載されていません。",
              "explainMarks": [
                [
                  "no spring equinox installation restriction",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "春分以降の設置制限は記載されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The selection committee must review final bids before September 14.",
              "explain": "Wrong: Final bids are reviewed on August 19, while September 14 is the groundbreaking date.",
              "jaExplain": "誤り: 入札審査日は8月19日であり、9月14日は着工日です。",
              "explainMarks": [
                [
                  "Final bids are reviewed on August 19",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "入札審査日は8月19日",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q192",
          "family": "f04-q192-cedarcrest-summit-disqualified",
          "number": 192,
          "docIndex": 1,
          "prompt": "Why was Summit Acoustic Structures eliminated during compliance screening?",
          "skill": "p7.crossref-2doc",
          "skillTag": "2-Doc Eligibility Cross-Reference",
          "jaSkillTag": "2文書照合による失格理由特定",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "finish construction within 16 weeks",
            "Summit Acoustic Structures",
            "18 weeks"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Its total bid exceeded the commission's $620,000 budget ceiling.",
              "explain": "Wrong: Summit Acoustic Structures bid $595,000, which is $25,000 under the $620,000 budget ceiling.",
              "jaExplain": "誤り: Summit Acoustic Structuresの入札額は$595,000であり、予算上限$620,000を下回っています。",
              "explainMarks": [
                [
                  "bid $595,000, which is $25,000 under the $620,000 budget ceiling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "入札額は$595,000であり、予算上限$620,000を下回っています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It lacked the mandatory Certified Sustainable Builder accreditation.",
              "explain": "Wrong: Timberline Masonry & Steel lacked CSB accreditation ('No'); Summit Acoustic Structures holds CSB accreditation ('Yes').",
              "jaExplain": "誤り: CSB認定を欠いていたのはTimberline Masonry & Steelであり、Summit Acoustic Structuresは認定済み（Yes）です。",
              "explainMarks": [
                [
                  "Timberline Masonry & Steel lacked CSB accreditation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "CSB認定を欠いていたのはTimberline Masonry & Steel",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Its estimated construction timeline exceeded the sixteen-week cap.",
              "explain": "Correct: Document 1 sets a 16-week construction limit, and Document 2 shows Summit Acoustic Structures estimated 18 weeks, matching Document 3's elimination for exceeding the maximum timeline.",
              "jaExplain": "正解: 文書1の工期上限は16週間ですが、文書2の表でSummit Acoustic Structuresの見積工期は18週間となっているため失格となりました。",
              "explainMarks": [
                [
                  "16-week construction limit",
                  "cue"
                ],
                [
                  "Summit Acoustic Structures estimated 18 weeks",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "工期上限は16週間",
                  "cue"
                ],
                [
                  "見積工期は18週間",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its structural warranty fell short of the five-year minimum rule.",
              "explain": "Wrong: Summit Acoustic Structures offered an 8-year warranty, the longest of all four shortlisted bidders.",
              "jaExplain": "誤り: 同社の構造保証は8年間であり、4社の中で最長で最低5年の基準を満たしています。",
              "explainMarks": [
                [
                  "offered an 8-year warranty",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "構造保証は8年間",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q193",
          "family": "f04-q193-cedarcrest-rainier-inference",
          "number": 193,
          "docIndex": 2,
          "prompt": "What is indicated about Rainier Timbercraft?",
          "skill": "p7.inference-3doc",
          "skillTag": "Cross-Doc Contractor Inference",
          "jaSkillTag": "文書横断による業者状況推測",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Rainier Timbercraft",
            "$585,000",
            "we initially leaned toward the lower-priced proposal. However, during reference verification this morning, that contractor notified us that its primary laminated-timber supplier just announced a six-week maintenance shutdown"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "It withdrew because its bid exceeded the municipal budget limit.",
              "explain": "Wrong: Rainier Timbercraft's bid of $585,000 was comfortably within the $620,000 budget ceiling.",
              "jaExplain": "誤り: Rainier Timbercraftの入札額$585,000は上限$620,000以内であり、予算超過ではありません。",
              "explainMarks": [
                [
                  "bid of $585,000 was comfortably within the $620,000 budget ceiling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "上限$620,000以内",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It was disqualified at screening for lacking CSB accreditation.",
              "explain": "Wrong: Document 2 confirms Rainier Timbercraft is CSB-accredited ('Yes') and passed initial compliance screening.",
              "jaExplain": "誤り: 文書2の表でRainier TimbercraftはCSB認定あり（Yes）で一次審査を通過しています。",
              "explainMarks": [
                [
                  "CSB-accredited ('Yes') and passed initial compliance screening",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "CSB認定あり（Yes）で一次審査を通過",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It will attend the pre-construction kickoff meeting on August 31.",
              "explain": "Wrong: The contract went to the other compliant bidder (Veridian EcoBuild Systems), whose project manager will attend the August 31 kickoff.",
              "jaExplain": "誤り: 契約を受注して8月31日のキックオフ会議に出席するのはもう一方の適格業者（Veridian EcoBuild Systems）です。",
              "explainMarks": [
                [
                  "contract went to the other compliant bidder",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "もう一方の適格業者",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A key supplier shutdown prevented it from starting on September 14.",
              "explain": "Correct: Between the two compliant bids (Rainier at $585,000 vs. Veridian at $610,000), Rainier is the lower-priced proposal whose laminated-timber supplier had a six-week shutdown blocking the September 14 start.",
              "jaExplain": "正解: 適格2社（Rainier $585,000 vs. Veridian $610,000）のうち低価格案だったRainier Timbercraftは、主要集成材サプライヤーの6週間操業停止により9月14日着工が不可能になりました。",
              "explainMarks": [
                [
                  "Rainier is the lower-priced proposal",
                  "cue"
                ],
                [
                  "laminated-timber supplier had a six-week shutdown blocking the September 14 start",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "低価格案だったRainier Timbercraft",
                  "cue"
                ],
                [
                  "主要集成材サプライヤーの6週間操業停止により9月14日着工が不可能",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q194",
          "family": "f04-q194-cedarcrest-budget-remainder",
          "number": 194,
          "docIndex": 1,
          "prompt": "How much of the commission's $620,000 renovation allocation will remain unspent under the winning bid?",
          "skill": "p7.quantitative-3doc",
          "skillTag": "Budget Remainder Calculation",
          "jaSkillTag": "落札額と予算残額の計算",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "$620,000",
            "Veridian EcoBuild Systems",
            "$610,000"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "$10,000",
              "explain": "Correct: The winning compliant bidder is Veridian EcoBuild Systems at $610,000; subtracting $610,000 from the $620,000 allocation leaves $10,000 unspent.",
              "jaExplain": "正解: 最終受注業者はVeridian EcoBuild Systems（$610,000）であり、予算$620,000との差額 $620,000−$610,000＝$10,000 が残額になります。",
              "explainMarks": [
                [
                  "Veridian EcoBuild Systems at $610,000",
                  "cue"
                ],
                [
                  "leaves $10,000 unspent",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Veridian EcoBuild Systems（$610,000）",
                  "cue"
                ],
                [
                  "$620,000−$610,000＝$10,000",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$35,000",
              "explain": "Wrong: $35,000 is the remainder for Rainier Timbercraft ($620,000 - $585,000), which lost the award due to its timber supplier shutdown.",
              "jaExplain": "誤り: $35,000はサプライヤー停止で選外となったRainier Timbercraft（$585,000）の残額です。",
              "explainMarks": [
                [
                  "remainder for Rainier Timbercraft",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "選外となったRainier Timbercraft",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$80,000",
              "explain": "Wrong: $80,000 reflects Timberline Masonry & Steel ($620,000 - $540,000), which was disqualified for lacking CSB accreditation.",
              "jaExplain": "誤り: $80,000はCSB認定なしで失格となったTimberline Masonry & Steel（$540,000）の差額です。",
              "explainMarks": [
                [
                  "disqualified for lacking CSB accreditation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "CSB認定なしで失格となったTimberline Masonry & Steel",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$25,000",
              "explain": "Wrong: $25,000 reflects Summit Acoustic Structures ($620,000 - $595,000), which was disqualified for its 18-week timeline.",
              "jaExplain": "誤り: $25,000は工期超過で失格となったSummit Acoustic Structures（$595,000）の差額です。",
              "explainMarks": [
                [
                  "disqualified for its 18-week timeline",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "工期超過で失格となったSummit Acoustic Structures",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q195",
          "family": "f04-q195-cedarcrest-3doc-pm-contact",
          "number": 195,
          "docIndex": 2,
          "prompt": "Who should Mr. Subramanian e-mail before noon on August 21?",
          "skill": "p7.crossref-3doc",
          "skillTag": "3-Document Contact Resolution",
          "jaSkillTag": "3文書統合による連絡先特定",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Marta Romero (Veridian EcoBuild Systems)",
            "award the renovation contract to the other compliant firm. Could you email their designated project manager before noon tomorrow"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Pauline Scott",
              "explain": "Wrong: Pauline Scott manages Rainier Timbercraft, the lower-priced compliant firm that could not meet the September 14 groundbreaking date.",
              "jaExplain": "誤り: Pauline Scottは着工日を守れず選外となったRainier Timbercraftの担当者です。",
              "explainMarks": [
                [
                  "manages Rainier Timbercraft",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "選外となったRainier Timbercraftの担当者",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Gareth White",
              "explain": "Wrong: Gareth White manages Timberline Masonry & Steel, which was eliminated during screening for lacking CSB accreditation.",
              "jaExplain": "誤り: Gareth WhiteはCSB認定不足で失格になったTimberline Masonry & Steelの担当者です。",
              "explainMarks": [
                [
                  "eliminated during screening for lacking CSB accreditation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "CSB認定不足で失格になったTimberline Masonry & Steel",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Colin Young",
              "explain": "Wrong: Colin Young manages Summit Acoustic Structures, which was disqualified for its 18-week schedule exceeding the 16-week cap.",
              "jaExplain": "誤り: Colin Youngは18週間工期で失格になったSummit Acoustic Structuresの担当者です。",
              "explainMarks": [
                [
                  "disqualified for its 18-week schedule",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "18週間工期で失格になったSummit Acoustic Structures",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Marta Romero",
              "explain": "Correct: Synthesizing all 3 docs: Doc 1 rules disqualify Timberline (no CSB) and Summit (18 wks > 16 wks); Doc 3 drops the cheaper compliant firm (Rainier) and awards the job to the other compliant firm (Veridian EcoBuild Systems); Doc 2's footer names Marta Romero as Veridian's project manager.",
              "jaExplain": "正解: 3文書を統合すると、条件を満たす2社のうち低価格のRainierが辞退し、もう一方の適格業者Veridian EcoBuild Systemsが受注するため、文書2注記の担当者Marta Romeroへ連絡する必要があります。",
              "explainMarks": [
                [
                  "awards the job to the other compliant firm (Veridian EcoBuild Systems)",
                  "cue"
                ],
                [
                  "names Marta Romero as Veridian's project manager",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "適格業者Veridian EcoBuild Systemsが受注",
                  "cue"
                ],
                [
                  "担当者Marta Romeroへ連絡",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p7-t03",
      "part": 7,
      "family": "f04-p7-t03-northbridge-workshop-reschedule",
      "setType": "triple",
      "range": [
        196,
        200
      ],
      "docs": [
        {
          "id": "f04-t03-doc1",
          "tabLabel": "Document 1: Course Catalog",
          "genre": "schedule",
          "badge": "DOCUMENT 1 OF 3 · TRAINING CATALOG & FEE SCHEDULE",
          "title": "Northbridge Data Academy - Autumn Executive Workshops (Toronto Campus)",
          "subtitle": "Two-Day Applied Analytics Certifications · Downtown Toronto",
          "paragraphs": [
            "Northbridge Data Academy runs intensive two-day certification workshops for financial, actuarial, and regulatory professionals. Tuition includes printed course workbooks, remote lab-server accounts, and digital exam vouchers. Organizations registering three or more employees within the same calendar month receive a 10% corporate group tuition discount."
          ],
          "table": {
            "headers": [
              "Course Code",
              "Workshop Title",
              "Dates",
              "Room",
              "Tuition"
            ],
            "rows": [
              [
                "ND-104",
                "Applied SQL for Risk Analysts",
                "October 15-16",
                "Lab 2A",
                "CAD $640"
              ],
              [
                "ND-208",
                "Automated Audit Scripting",
                "October 19-20",
                "Lab 3B",
                "CAD $720"
              ],
              [
                "ND-315",
                "Regulatory Data Governance",
                "October 22-23",
                "Room 4C",
                "CAD $680"
              ],
              [
                "ND-420",
                "Predictive Forecasting Lab",
                "October 26-27",
                "Lab 2A",
                "CAD $760"
              ]
            ]
          },
          "bullets": [
            "Technical Prerequisites: ND-208 and ND-420 require prior working experience with Python or intermediate SQL; ND-104 and ND-315 require no prior technical background.",
            "Transfer Policy: Enrollees may switch into another session of equal or lower tuition at no charge up to 48 hours before their original start date; transfers to a higher-tuition workshop normally require paying the tuition difference."
          ]
        },
        {
          "id": "f04-t03-doc2",
          "tabLabel": "Document 2: Registration E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 3 · CORPORATE REGISTRATION E-MAIL",
          "title": "Corporate Team Registration - Clearwater Actuarial Advisors",
          "meta": [
            [
              "From",
              "Diane Taylor <d.taylor@clearwateractuarial.ca>"
            ],
            [
              "To",
              "Farah Siddiqui <registrar@northbridgedata.ca>"
            ],
            [
              "Date",
              "Monday, October 5"
            ],
            [
              "Subject",
              "Corporate Team Registration - Clearwater Actuarial Advisors"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Siddiqui,",
            "Please enroll three employees from our Toronto office in your October executive workshops under our corporate account (#CA-772): Lucas Silva in Applied SQL for Risk Analysts (ND-104), Audrey Wu in Automated Audit Scripting (ND-208), and Martin Reed in Regulatory Data Governance (ND-315).",
            "Because all three participants are scheduled for sessions in October, please apply the 10% corporate group tuition discount to our consolidated invoice. In addition, Audrey Wu will be flying back from a client audit in Montreal on Sunday, October 18, so please email her remote lab-server login details directly before Friday, October 16.",
            "Thank you for your assistance, Diane Taylor, Learning & Development Coordinator, Clearwater Actuarial Advisors"
          ]
        },
        {
          "id": "f04-t03-doc3",
          "tabLabel": "Document 3: Schedule Notice",
          "genre": "notice",
          "badge": "DOCUMENT 3 OF 3 · SCHEDULE & ROOM UPDATE NOTICE",
          "title": "Northbridge Data Academy - Lab 3B Upgrade & October Workshop Updates",
          "meta": [
            [
              "To",
              "All Registered October Participants & Corporate Coordinators"
            ],
            [
              "From",
              "Farah Siddiqui, Academy Registrar"
            ],
            [
              "Date",
              "Monday, October 12"
            ],
            [
              "Subject",
              "Updated Dates and Room Assignments for ND-208 and ND-315"
            ]
          ],
          "paragraphs": [
            "Due to an unexpected cooling-unit replacement in Lab 3B scheduled for Monday, October 19, Northbridge Data Academy must adjust two October workshops. First, Automated Audit Scripting (ND-208) has been moved from October 19-20 to Thursday and Friday, October 29-30, and will take place in Lab 2A instead of Lab 3B.",
            "Second, Regulatory Data Governance (ND-315) stays on its published dates (October 22-23) with no change in curriculum, but has moved from Room 4C to ground-floor Seminar Hall 1D to accommodate higher enrollment.",
            "Enrollees registered for ND-208 who cannot attend the rescheduled October 29-30 dates may request a full refund or transfer into Predictive Forecasting Lab (ND-420) on October 26-27 with the normal tuition price difference waived as a courtesy. All other workshops, including ND-104, remain completely unchanged."
          ]
        }
      ],
      "questions": [
        {
          "id": "f04-q196",
          "family": "f04-q196-northbridge-no-prerequisites",
          "number": 196,
          "docIndex": 0,
          "prompt": "According to the course catalog, which workshops require no prior technical background?",
          "skill": "p7.detail-paraphrase",
          "skillTag": "Prerequisite Rule Detail",
          "jaSkillTag": "受講前提条件の照合",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "ND-104 and ND-315 require no prior technical background.",
            "Applied SQL for Risk Analysts",
            "Regulatory Data Governance"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Applied SQL for Risk Analysts and Regulatory Data Governance",
              "explain": "Correct: Document 1 states that ND-104 (Applied SQL for Risk Analysts) and ND-315 (Regulatory Data Governance) require no prior technical background.",
              "jaExplain": "正解: 文書1の前提条件欄に、ND-104（Applied SQL for Risk Analysts）とND-315（Regulatory Data Governance）は技術的な事前知識不要と明記されています。",
              "explainMarks": [
                [
                  "ND-104 (Applied SQL for Risk Analysts) and ND-315 (Regulatory Data Governance) require no prior technical background",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ND-104（Applied SQL for Risk Analysts）とND-315（Regulatory Data Governance）は技術的な事前知識不要",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Automated Audit Scripting and Predictive Forecasting Lab",
              "explain": "Wrong: Document 1 explicitly states the opposite: both ND-208 and ND-420 require prior working experience with Python or intermediate SQL.",
              "jaExplain": "誤り: ND-208とND-420はいずれもPythonまたは中級SQLの実務経験が必須です。",
              "explainMarks": [
                [
                  "both ND-208 and ND-420 require prior working experience",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "いずれもPythonまたは中級SQLの実務経験が必須",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Applied SQL for Risk Analysts and Automated Audit Scripting",
              "explain": "Wrong: Automated Audit Scripting (ND-208) requires prior experience with Python or intermediate SQL.",
              "jaExplain": "誤り: Automated Audit Scripting（ND-208）にはPythonまたは中級SQLの経験が求められます。",
              "explainMarks": [
                [
                  "Automated Audit Scripting (ND-208) requires prior experience",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Pythonまたは中級SQLの経験が求められます",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Regulatory Data Governance and Predictive Forecasting Lab",
              "explain": "Wrong: Predictive Forecasting Lab (ND-420) requires prior experience with Python or intermediate SQL.",
              "jaExplain": "誤り: Predictive Forecasting Lab（ND-420）には事前技術経験が必要です。",
              "explainMarks": [
                [
                  "Predictive Forecasting Lab (ND-420) requires prior experience",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "事前技術経験が必要です",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q197",
          "family": "f04-q197-northbridge-group-tuition-math",
          "number": 197,
          "docIndex": 1,
          "prompt": "Based on the October 5 registration e-mail, how much will Clearwater Actuarial Advisors pay in total tuition after its corporate discount?",
          "skill": "p7.quantitative-2doc",
          "skillTag": "Corporate Team Discount Math",
          "jaSkillTag": "法人団体割引の合計計算",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "CAD $640",
            "CAD $720",
            "CAD $680"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "CAD $2,040",
              "explain": "Wrong: CAD $2,040 is the undiscounted sum of ND-104 ($640) + ND-208 ($720) + ND-315 ($680) before applying the 10% corporate group discount.",
              "jaExplain": "誤り: CAD $2,040は3講座の定価合計（$640＋$720＋$680）であり、10%の法人団体割引を引いていません。",
              "explainMarks": [
                [
                  "before applying the 10% corporate group discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10%の法人団体割引を引いていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "CAD $1,940",
              "explain": "Wrong: CAD $1,940 subtracts a flat $100 rather than 10% ($204) from the $2,040 subtotal.",
              "jaExplain": "誤り: $2,040の10%は$204であり、一律$100引きの$1,940は誤計算です。",
              "explainMarks": [
                [
                  "subtracts a flat $100 rather than 10% ($204)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一律$100引きの$1,940は誤計算",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "CAD $1,872",
              "explain": "Wrong: CAD $1,872 uses ND-420 ($760) instead of ND-208 ($720) in the initial October 5 registration (($640 + $760 + $680) x 0.90 = $1,872).",
              "jaExplain": "誤り: CAD $1,872は10月5日時点の登録講座ND-208（$720）ではなくND-420（$760）で計算した誤答です。",
              "explainMarks": [
                [
                  "uses ND-420 ($760) instead of ND-208 ($720)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ND-208（$720）ではなくND-420（$760）で計算",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "CAD $1,836",
              "explain": "Correct: Combining Document 2's three October courses (ND-104 CAD $640 + ND-208 CAD $720 + ND-315 CAD $680 = CAD $2,040) with Document 1's 10% corporate group discount ($204 off) yields CAD $1,836.",
              "jaExplain": "正解: 10月5日登録の3講座合計は $640＋$720＋$680＝CAD $2,040 で、同月3名以上の10%法人割引（$204引き）を適用すると CAD $1,836 になります。",
              "explainMarks": [
                [
                  "CAD $640 + ND-208 CAD $720 + ND-315 CAD $680 = CAD $2,040",
                  "cue"
                ],
                [
                  "10% corporate group discount ($204 off) yields CAD $1,836",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$640＋$720＋$680＝CAD $2,040",
                  "cue"
                ],
                [
                  "10%法人割引（$204引き）を適用すると CAD $1,836",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q198",
          "family": "f04-q198-northbridge-reschedule-cause",
          "number": 198,
          "docIndex": 2,
          "prompt": "Why was Automated Audit Scripting rescheduled to October 29-30?",
          "skill": "p7.detail-cause",
          "skillTag": "Schedule Change Cause",
          "jaSkillTag": "日程変更理由の確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Due to an unexpected cooling-unit replacement in Lab 3B scheduled for Monday, October 19, Northbridge Data Academy must adjust two October workshops. First, Automated Audit Scripting (ND-208) has been moved from October 19-20 to Thursday and Friday, October 29-30"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Enrollment for the session exceeded the seating limit in Lab 3B.",
              "explain": "Wrong: Higher enrollment caused ND-315 to move from Room 4C to Seminar Hall 1D, not the rescheduling of ND-208.",
              "jaExplain": "誤り: 受講者増による教室変更はND-315（Room 4C→Seminar Hall 1D）の理由であり、ND-208の日程変更理由ではありません。",
              "explainMarks": [
                [
                  "Higher enrollment caused ND-315 to move",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受講者増による教室変更はND-315",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Several participants had travel conflicts after a Montreal audit.",
              "explain": "Wrong: Only Audrey Wu returned from Montreal on October 18, and her travel did not cause the academy to reschedule ND-208.",
              "jaExplain": "誤り: モントリオール出張はAudrey Wu個人の予定であり、講座日程変更の原因ではありません。",
              "explainMarks": [
                [
                  "did not cause the academy to reschedule ND-208",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "講座日程変更の原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Lab 3B required an unscheduled cooling-unit replacement on October 19.",
              "explain": "Correct: Matches Document 3 paragraph 1 citing an unexpected cooling-unit replacement in Lab 3B scheduled for Monday, October 19.",
              "jaExplain": "正解: 文書3の第1段落に、10月19日（月）にLab 3Bの冷却装置を急きょ交換するため（unexpected cooling-unit replacement）と明記されています。",
              "explainMarks": [
                [
                  "unexpected cooling-unit replacement in Lab 3B scheduled for Monday, October 19",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Lab 3Bの冷却装置を急きょ交換するため",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Remote lab-server login credentials were delayed until late October.",
              "explain": "Wrong: No delay in remote lab-server credentials is reported anywhere in Document 3.",
              "jaExplain": "誤り: リモートサーバーのログイン情報遅延については記載がありません。",
              "explainMarks": [
                [
                  "No delay in remote lab-server credentials is reported",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ログイン情報遅延については記載がありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q199",
          "family": "f04-q199-northbridge-reed-room-override",
          "number": 199,
          "docIndex": 2,
          "prompt": "Where should Mr. Reed report on October 22 to attend his workshop?",
          "skill": "p7.revision-override",
          "skillTag": "Revised Room Assignment",
          "jaSkillTag": "後続文書による会場変更照合",
          "patternId": "p7.revision-override-conflict",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Martin Reed in Regulatory Data Governance (ND-315)",
            "Regulatory Data Governance (ND-315) stays on its published dates (October 22-23) with no change in curriculum, but has moved from Room 4C to ground-floor Seminar Hall 1D"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Fourth-floor Room 4C",
              "explain": "Wrong: Room 4C was the original room in Document 1, but Document 3 explicitly moves ND-315 out of Room 4C.",
              "jaExplain": "誤り: Room 4Cは文書1の旧会場であり、文書3の通知で変更されています。",
              "explainMarks": [
                [
                  "original room in Document 1",
                  "trap"
                ],
                [
                  "moves ND-315 out of Room 4C",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1の旧会場であり",
                  "trap"
                ],
                [
                  "文書3の通知で変更",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Ground-floor Seminar Hall 1D",
              "explain": "Correct: Document 2 enrolls Martin Reed in ND-315 (Regulatory Data Governance), and Document 3 overrides Document 1 by moving ND-315 on October 22-23 to ground-floor Seminar Hall 1D.",
              "jaExplain": "正解: 文書2でMartin Reedの受講講座はND-315と分かり、文書3で同講座（10月22日〜23日）の会場がRoom 4Cから1階のSeminar Hall 1Dへ変更されています。",
              "explainMarks": [
                [
                  "enrolls Martin Reed in ND-315",
                  "cue"
                ],
                [
                  "moving ND-315 on October 22-23 to ground-floor Seminar Hall 1D",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Martin Reedの受講講座はND-315",
                  "cue"
                ],
                [
                  "1階のSeminar Hall 1Dへ変更",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Computer Lab 2A",
              "explain": "Wrong: Lab 2A hosts ND-104 (Lucas Silva), ND-420, and the rescheduled ND-208 (Audrey Wu), not Martin Reed's ND-315 workshop.",
              "jaExplain": "誤り: Lab 2AはND-104や振替後のND-208などの会場であり、Martin ReedのND-315ではありません。",
              "explainMarks": [
                [
                  "not Martin Reed's ND-315 workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Martin ReedのND-315ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Computer Lab 3B",
              "explain": "Wrong: Lab 3B was the original room for ND-208 (Audrey Wu) before its cooling-unit replacement, never for ND-315.",
              "jaExplain": "誤り: Lab 3BはND-208の旧会場であり、ND-315の会場ではありません。",
              "explainMarks": [
                [
                  "original room for ND-208 (Audrey Wu)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ND-208の旧会場であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q200",
          "family": "f04-q200-northbridge-3doc-wu-transfer",
          "number": 200,
          "docIndex": 2,
          "prompt": "What is indicated if Ms. Wu chooses to transfer to Predictive Forecasting Lab (ND-420)?",
          "skill": "p7.crossref-3doc",
          "skillTag": "3-Document Transfer Rule Synthesis",
          "jaSkillTag": "3文書統合・振替規定照合",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "transfers to a higher-tuition workshop normally require paying the tuition difference",
            "Audrey Wu in Automated Audit Scripting (ND-208)",
            "transfer into Predictive Forecasting Lab (ND-420) on October 26-27 with the normal tuition price difference waived as a courtesy"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Clearwater Actuarial Advisors will lose its ten percent group discount.",
              "explain": "Wrong: ND-420 runs October 26-27, still within the same October calendar month as ND-104 and ND-315, so all three staff stay in October.",
              "jaExplain": "誤り: ND-420の日程も10月26日〜27日で同じ10月内のため、同月3名以上の10%法人割引は維持されます。",
              "explainMarks": [
                [
                  "still within the same October calendar month",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "同じ10月内のため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She must complete ND-104 first to satisfy its technical prerequisite.",
              "explain": "Wrong: Document 1 states both ND-208 (her enrolled course) and ND-420 share the exact same prerequisite (Python or intermediate SQL), not ND-104.",
              "jaExplain": "誤り: ND-208とND-420の前提条件は同じ（Pythonまたは中級SQL経験）であり、ND-104修了は求められていません。",
              "explainMarks": [
                [
                  "share the exact same prerequisite (Python or intermediate SQL)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前提条件は同じ",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She will not be charged the usual $40 tuition upgrade difference.",
              "explain": "Correct: Synthesizing all 3 docs: Doc 2 shows Audrey Wu is enrolled in ND-208; Doc 1 lists ND-208 at CAD $720 vs. ND-420 at CAD $760 (normally requiring the $40 upgrade difference); Doc 3 waives that normal tuition price difference as a courtesy for ND-208 enrollees.",
              "jaExplain": "正解: 3文書を統合すると、Audrey WuはND-208（$720）の受講者であり、ND-420（$760）への振替には通常$40の差額が必要ですが、文書3の特例措置によりその差額支払いが免除されます。",
              "explainMarks": [
                [
                  "ND-208 at CAD $720 vs. ND-420 at CAD $760",
                  "cue"
                ],
                [
                  "waives that normal tuition price difference as a courtesy",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通常$40の差額が必要",
                  "cue"
                ],
                [
                  "特例措置によりその差額支払いが免除",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Her replacement workshop will meet in ground-floor Seminar Hall 1D.",
              "explain": "Wrong: Document 1 lists ND-420 in Lab 2A and Document 3 confirms all workshops other than ND-208 and ND-315 remain unchanged; Seminar Hall 1D is only for ND-315.",
              "jaExplain": "誤り: ND-420の会場は変更なしのLab 2Aであり、Seminar Hall 1Dへ移ったのはND-315のみです。",
              "explainMarks": [
                [
                  "lists ND-420 in Lab 2A",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ND-420の会場は変更なしのLab 2A",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    }
  ]
}
