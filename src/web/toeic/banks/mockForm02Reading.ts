// Verified Artico TOEIC Form 02 Reading bank (Q101-Q200). Zero em dashes.
import type { ToeicMockReadingSection } from '../mocks/index.ts'

export const MOCK_FORM_02_READING: ToeicMockReadingSection = {
  "part5": [
    {
      "id": "f02-q101",
      "family": "f02-p5-101-wordform-adv-pred-adj",
      "number": 101,
      "part": 5,
      "sentence": "The acoustic panels installed in the downtown podcast studio are ------- effective at reducing street traffic noise.",
      "correctKey": "C",
      "skill": "part5.word-form.adverb-modifying-adjective",
      "skillTag": "Adverb Modifying Predicate Adjective",
      "jaSkillTag": "叙述形容詞を修飾する副詞",
      "evidence": "are ------- effective",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject Head",
          "jaLabel": "主語の核",
          "text": "The acoustic panels"
        },
        {
          "role": "modifier",
          "label": "Post-Modifier",
          "jaLabel": "後置修飾",
          "text": "installed in the downtown podcast studio"
        },
        {
          "role": "verb",
          "label": "Linking Verb",
          "jaLabel": "be動詞",
          "text": "are"
        },
        {
          "role": "blank",
          "label": "Degree Adverb Slot",
          "jaLabel": "程度副詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Predicate Adjective",
          "jaLabel": "叙述形容詞",
          "text": "effective"
        },
        {
          "role": "modifier",
          "label": "Prepositional Complement",
          "jaLabel": "前置詞句補足",
          "text": "at reducing street traffic noise."
        }
      ],
      "l1Trap": "Seeing linking verb \"are\" immediately before the gap tempts learners to pick adjective \"remarkable\", overlooking that \"effective\" already fills the predicate adjective slot.",
      "jaL1Trap": "直前の be動詞 are に反応して形容詞 remarkable を選びがちですが、空欄の直後にすでに形容詞 effective があるため、それを修飾する副詞 remarkably が必要です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "remark",
          "explain": "Wrong: Base verb or noun \"remark\" cannot modify the predicate adjective \"effective\".",
          "jaExplain": "誤り: 名詞・動詞の remark は後ろの形容詞 effective を修飾できません。",
          "explainMarks": [
            [
              "Base verb or noun \"remark\" cannot modify the predicate adjective \"effective\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞・動詞の remark は後ろの形容詞 effective を修飾できません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "remarkable",
          "explain": "Wrong: Adjective \"remarkable\" cannot modify another adjective (\"effective\") directly after \"are\".",
          "jaExplain": "誤り: 形容詞 remarkable は直後の形容詞 effective を修飾する働きを持ちません。",
          "explainMarks": [
            [
              "Adjective \"remarkable\" cannot modify another adjective (\"effective\") directly after \"are\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 remarkable は直後の形容詞 effective を修飾する働きを持ちません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "remarkably",
          "explain": "Correct: Degree adverb \"remarkably\" modifies the predicate adjective \"effective\" (\"are remarkably effective\").",
          "jaExplain": "正解: 形容詞 effective の程度を「驚くほど」と修飾する副詞 remarkably が適切です。",
          "explainMarks": [
            [
              "Degree adverb \"remarkably\" modifies the predicate adjective \"effective\" (\"are remarkably effective\")",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 effective の程度を「驚くほど」と修飾する副詞 remarkably が適切です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "remarked",
          "explain": "Wrong: Past verb or participle \"remarked\" conflicts with \"effective\" and makes no grammatical sense after \"are\".",
          "jaExplain": "誤り: 過去形・過去分詞の remarked は are ___ effective の構文に当てはまりません。",
          "explainMarks": [
            [
              "Past verb or participle \"remarked\" conflicts with \"effective\" and makes no grammatical sense after \"are\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去形・過去分詞の remarked は are ___ effective の構文に当てはまりません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-adv-adj-participle",
      "l1TrapMarks": [
        [
          "Seeing linking verb \"are\" immediately before the gap tempts learners to pick adjective \"remarkable\"",
          "cue"
        ],
        [
          "overlooking that \"effective\" already fills the predicate adjective slot",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直前の be動詞 are に反応して形容詞 remarkable を選びがちですが",
          "cue"
        ],
        [
          "空欄の直後にすでに形容詞 effective があるため",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q102",
      "family": "f02-p5-102-prep-deadline-by-vs-until",
      "number": 102,
      "part": 5,
      "sentence": "All freelance illustrators contributing to the autumn catalog must upload their print-ready files ------- 5:00 P.M. this Thursday.",
      "correctKey": "B",
      "skill": "part5.preposition.deadline-by",
      "skillTag": "Deadline Preposition (by vs. until/within)",
      "jaSkillTag": "期限の前置詞 (by と until/within の識別)",
      "evidence": "must upload their print-ready files ------- 5:00 P.M. this Thursday",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject + Modifier",
          "jaLabel": "主語＋後置修飾",
          "text": "All freelance illustrators contributing to the autumn catalog"
        },
        {
          "role": "verb",
          "label": "Modal + Action Verb",
          "jaLabel": "助動詞＋完了動詞",
          "text": "must upload"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "their print-ready files"
        },
        {
          "role": "blank",
          "label": "Deadline Preposition",
          "jaLabel": "期限の前置詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cutoff Timestamp",
          "jaLabel": "締切時刻",
          "text": "5:00 P.M. this Thursday."
        }
      ],
      "l1Trap": "Japanese translates both \"until\" and \"by\" with \"made\" (まで). Use \"by\" for a one-time completion deadline (\"upload\") and \"until\" only for a continuous state lasting up to that time.",
      "jaL1Trap": "日本語の「〜まで(に)」で混同しやすい対比です。upload のような一回性の完了動作の締切には by を使い、状態や動作の継続を表す until とは明確に区別します。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "until",
          "explain": "Wrong: \"Until\" marks an action continuing uninterrupted up to a point, not a one-time submission deadline for \"upload\".",
          "jaExplain": "誤り: until は「〜までずっと継続する」動作に使い、ファイル提出の締切には不適です。",
          "explainMarks": [
            [
              "\"Until\" marks an action continuing uninterrupted up to a point",
              "cue"
            ],
            [
              "not a one-time submission deadline for \"upload\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "until は「〜までずっと継続する」動作に使い",
              "cue"
            ],
            [
              "ファイル提出の締切には不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "by",
          "explain": "Correct: \"By\" introduces a strict deadline (\"no later than 5:00 P.M. this Thursday\") for the completion action \"upload\".",
          "jaExplain": "正解: 「今週木曜日の午後5時までに」という完了期限を表す前置詞 by が正解です。",
          "explainMarks": [
            [
              "\"By\" introduces a strict deadline (\"no later than 5:00 P.M. this Thursday\") for the completion action \"upload\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「今週木曜日の午後5時までに」という完了期限を表す前置詞 by が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "within",
          "explain": "Wrong: \"Within\" requires a measurable duration (such as \"within 48 hours\"), not a specific clock timestamp.",
          "jaExplain": "誤り: within の後ろには期間（48時間以内など）が必要で、特定の時刻 5:00 P.M. は置けません。",
          "explainMarks": [
            [
              "\"Within\" requires a measurable duration (such as \"within 48 hours\")",
              "cue"
            ],
            [
              "not a specific clock timestamp",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "within の後ろには期間（48時間以内など）が必要で",
              "cue"
            ],
            [
              "特定の時刻 5:00 P.M. は置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "during",
          "explain": "Wrong: \"During\" takes an event or named time span (\"during the workshop\"), not a single clock cutoff.",
          "jaExplain": "誤り: during は一定の期間や出来事を表し、一点の締切時刻には使えません。",
          "explainMarks": [
            [
              "\"During\" takes an event or named time span (\"during the workshop\")",
              "cue"
            ],
            [
              "not a single clock cutoff",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "during は一定の期間や出来事を表し",
              "cue"
            ],
            [
              "一点の締切時刻には使えません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.deadline-time-preps",
      "l1TrapId": "l1.prep-ditransitive-mismatch",
      "l1TrapMarks": [
        [
          "Japanese translates both \"until\" and \"by\" with \"made\" (まで)",
          "cue"
        ],
        [
          "Use \"by\" for a one-time completion deadline (\"upload\") and \"until\" only for a continuous state lasting up to that time",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "日本語の「〜まで(に)」で混同しやすい対比です",
          "trap"
        ],
        [
          "upload のような一回性の完了動作の締切には by を使い",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q103",
      "family": "f02-p5-103-wordform-compound-noun-maintenance",
      "number": 103,
      "part": 5,
      "sentence": "Before renewing a commercial lease, the property manager reviews the tenant's payment history and building ------- records.",
      "correctKey": "A",
      "skill": "part5.word-form.compound-noun",
      "skillTag": "Compound Business Noun (maintenance records)",
      "jaSkillTag": "複合名詞を構成する名詞修飾 (maintenance records)",
      "evidence": "building ------- records",
      "chunks": [
        {
          "role": "modifier",
          "label": "Opening Time Frame",
          "jaLabel": "文頭時間句",
          "text": "Before renewing a commercial lease,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the property manager"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "reviews"
        },
        {
          "role": "object",
          "label": "Compound Direct Object",
          "jaLabel": "並列目的語",
          "text": "the tenant's payment history and building"
        },
        {
          "role": "blank",
          "label": "Noun Modifier Slot",
          "jaLabel": "複合名詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Head Noun",
          "jaLabel": "中心名詞",
          "text": "records."
        }
      ],
      "l1Trap": "Learners often assume every slot before a noun needs an adjective and pick \"maintainable\" or \"maintained\", missing fixed business compound nouns like \"building maintenance records\".",
      "jaL1Trap": "名詞 records の前だからと形容詞 maintainable や過去分詞 maintained を選びがちですが、「建物保守記録 (building maintenance records)」という名詞による複合名詞が正解です。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "maintenance",
          "explain": "Correct: Noun forming the standard workplace compound \"building maintenance records\" (logs of upkeep and repairs).",
          "jaExplain": "正解: 名詞 maintenance が「建物保守・点検記録 (building maintenance records)」の複合名詞を作ります。",
          "explainMarks": [
            [
              "Noun forming the standard workplace compound \"building maintenance records\" (logs of upkeep and repairs)",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 maintenance が「建物保守・点検記録 (building maintenance records)」の複合名詞を作ります",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "maintain",
          "explain": "Wrong: Base verb \"maintain\" cannot modify the head noun \"records\" inside a noun phrase.",
          "jaExplain": "誤り: 動詞原形 maintain は名詞句の中で records を修飾できません。",
          "explainMarks": [
            [
              "Base verb \"maintain\" cannot modify the head noun \"records\" inside a noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 maintain は名詞句の中で records を修飾できません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "maintained",
          "explain": "Wrong: \"Building maintained records\" is ungrammatical and misstates the meaning (the records document maintenance rather than being maintained by the building).",
          "jaExplain": "誤り: 過去分詞 maintained では building との繋がりが不自然になり、保守記録の意味になりません。",
          "explainMarks": [
            [
              "\"Building maintained records\" is ungrammatical and misstates the meaning (the records document maintenance",
              "cue"
            ],
            [
              "rather than being maintained by the building",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞 maintained では building との繋がりが不自然になり",
              "cue"
            ],
            [
              "保守記録の意味になりません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "maintainable",
          "explain": "Wrong: Adjective meaning \"capable of being kept up\" describes equipment or systems, not building maintenance records.",
          "jaExplain": "誤り: maintainable（維持・保守可能な）は機器や設備を修飾する形容詞で、記録 (records) の意味と合いません。",
          "explainMarks": [
            [
              "Adjective meaning \"capable of being kept up\" describes equipment or systems",
              "cue"
            ],
            [
              "not building maintenance records",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "maintainable（維持・保守可能な）は機器や設備を修飾する形容詞で",
              "cue"
            ],
            [
              "記録 (records) の意味と合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.compound-noun",
      "l1TrapMarks": [
        [
          "Learners often assume every slot before a noun needs an adjective and pick \"maintainable\" or \"maintained\"",
          "cue"
        ],
        [
          "missing fixed business compound nouns like \"building maintenance records\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "名詞 records の前だからと形容詞 maintainable や過去分詞 maintained を選びがちですが",
          "cue"
        ],
        [
          "「建物保守記録 (building maintenance records)」という名詞による複合名詞が正解です",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q104",
      "family": "f02-p5-104-verb-sva-shipment-of-valves",
      "number": 104,
      "part": 5,
      "sentence": "A complete shipment of replacement hydraulic valves from our Stuttgart plant ------- expected to clear customs tomorrow morning.",
      "correctKey": "D",
      "skill": "part5.verb.subject-verb-agreement",
      "skillTag": "Subject-Verb Agreement Across Modifiers",
      "jaSkillTag": "修飾句を挟んだ主語と動詞の一致",
      "evidence": "A complete shipment [of replacement hydraulic valves from our Stuttgart plant] ------- expected ... tomorrow morning",
      "chunks": [
        {
          "role": "subject",
          "label": "Singular Subject Head",
          "jaLabel": "単数主語の核",
          "text": "A complete shipment"
        },
        {
          "role": "modifier",
          "label": "Prepositional Modifier 1",
          "jaLabel": "前置詞修飾1",
          "text": "of replacement hydraulic valves"
        },
        {
          "role": "modifier",
          "label": "Prepositional Modifier 2",
          "jaLabel": "前置詞修飾2",
          "text": "from our Stuttgart plant"
        },
        {
          "role": "blank",
          "label": "Singular Auxiliary Slot",
          "jaLabel": "単数助動詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Passive Complement",
          "jaLabel": "受動補部",
          "text": "expected to clear customs"
        },
        {
          "role": "modifier",
          "label": "Future Time Anchor",
          "jaLabel": "未来時制基準",
          "text": "tomorrow morning."
        }
      ],
      "l1Trap": "Plural noun \"valves\" inside the prepositional modifier causes proximity-agreement errors toward \"are\" or \"have been\"; always strip \"of ...\" and \"from ...\" to find singular head \"A complete shipment\".",
      "jaL1Trap": "前置詞句内の複数名詞 valves に引きずられて are や have been を選ぶ近接一致の罠です。of 以下と from 以下をカッコでくくると、主語の核は単数 A complete shipment だと確定できます。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "are",
          "explain": "Wrong: Plural verb disagrees with the singular head noun \"A complete shipment\" (\"valves\" is only inside an \"of\" modifier).",
          "jaExplain": "誤り: 主語の核は単数 A complete shipment であり、複数動詞 are は数の一致に反します。",
          "explainMarks": [
            [
              "Plural verb disagrees with the singular head noun \"A complete shipment\" (\"valves\" is only inside an \"of\" modifier)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語の核は単数 A complete shipment であり",
              "cue"
            ],
            [
              "複数動詞 are は数の一致に反します",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "were",
          "explain": "Wrong: Both plural and past tense, clashing with singular \"shipment\" and future schedule \"tomorrow morning\".",
          "jaExplain": "誤り: 複数形かつ過去形のため、単数主語と未来予定 tomorrow morning の双方に矛盾します。",
          "explainMarks": [
            [
              "Both plural and past tense",
              "cue"
            ],
            [
              "clashing with singular \"shipment\" and future schedule \"tomorrow morning\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数形かつ過去形のため",
              "cue"
            ],
            [
              "単数主語と未来予定 tomorrow morning の双方に矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "have been",
          "explain": "Wrong: Plural present perfect auxiliary disagrees with singular \"A complete shipment\".",
          "jaExplain": "誤り: 複数用の have been は単数主語 A complete shipment と一致しません。",
          "explainMarks": [
            [
              "Plural present perfect auxiliary disagrees with singular \"A complete shipment\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数用の have been は単数主語 A complete shipment と一致しません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "is",
          "explain": "Correct: Singular present passive auxiliary (\"is expected to\") agrees with head subject \"A complete shipment\" and the upcoming \"tomorrow morning\" schedule.",
          "jaExplain": "正解: 単数主語 A complete shipment と明朝の予定に一致する単数現在形 is が正解です。",
          "explainMarks": [
            [
              "Singular present passive auxiliary (\"is expected to\") agrees with head subject \"A complete shipment\" and the upcoming \"tomorrow morning\" schedule",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語 A complete shipment と明朝の予定に一致する単数現在形 is が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.sv-agreement-long",
      "l1TrapMarks": [
        [
          "Plural noun \"valves\" inside the prepositional modifier causes proximity-agreement errors toward \"are\" or \"have been\"",
          "cue"
        ],
        [
          "always strip \"of ...\" and \"from ...\" to find singular head \"A complete shipment\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "前置詞句内の複数名詞 valves に引きず",
          "cue"
        ],
        [
          "られて are や have been を選ぶ近接一致の罠です",
          "trap"
        ]
      ]
    },
    {
      "id": "f02-q105",
      "family": "f02-p5-105-quantifier-fewer-vs-less",
      "number": 105,
      "part": 5,
      "sentence": "Since the logistics hub upgraded its barcode scanners, fulfillment centers have reported significantly ------- shipping errors each week.",
      "correctKey": "A",
      "skill": "part5.quantifier.fewer-vs-less",
      "skillTag": "Countable Comparative Quantifier (fewer vs. less)",
      "jaSkillTag": "可算複数名詞の比較数量詞 (fewer と less)",
      "evidence": "significantly ------- shipping errors",
      "chunks": [
        {
          "role": "connector",
          "label": "Time Clause",
          "jaLabel": "時の従属節",
          "text": "Since the logistics hub upgraded its barcode scanners,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "fulfillment centers"
        },
        {
          "role": "verb",
          "label": "Present Perfect Verb",
          "jaLabel": "現在完了動詞",
          "text": "have reported"
        },
        {
          "role": "modifier",
          "label": "Comparative Intensifier",
          "jaLabel": "比較強調副詞",
          "text": "significantly"
        },
        {
          "role": "blank",
          "label": "Countable Quantifier",
          "jaLabel": "可算比較数量詞",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Plural Countable Object",
          "jaLabel": "可算複数目的語",
          "text": "shipping errors each week."
        }
      ],
      "l1Trap": "Japanese \"sukunai\" covers both count and mass nouns, tempting learners to pick \"less\" before plural \"shipping errors\". Standard business English pairs \"fewer\" with countable plurals and \"less\" with uncountables.",
      "jaL1Trap": "日本語の「より少ない」は可算・不可算を区別しないため less を選びがちですが、複数形 shipping errors には必ず可算名詞用の比較級 fewer を使います。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "fewer",
          "explain": "Correct: Comparative quantifier \"fewer\" modifies countable plural noun \"shipping errors\" and pairs naturally with \"significantly\".",
          "jaExplain": "正解: 可算複数名詞 shipping errors に「より少ない」と掛かる比較数量詞 fewer が正解です。",
          "explainMarks": [
            [
              "Comparative quantifier \"fewer\" modifies countable plural noun \"shipping errors\" and pairs naturally with \"significantly\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "可算複数名詞 shipping errors に「より少ない」と掛かる比較数量詞 fewer が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "less",
          "explain": "Wrong: In formal business English, \"less\" modifies uncountable nouns (e.g., \"less time\"), not plural countable \"errors\".",
          "jaExplain": "誤り: フォーマルなビジネス英語では less は不可算名詞用であり、複数形 errors には使いません。",
          "explainMarks": [
            [
              "In formal business English",
              "cue"
            ],
            [
              "not plural countable \"errors\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "フォーマルなビジネス英語では less は不可算名詞用であり",
              "trap"
            ],
            [
              "複数形 errors には使いません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "much",
          "explain": "Wrong: Non-comparative uncountable determiner \"much\" cannot modify plural \"errors\" or follow \"significantly\" here.",
          "jaExplain": "誤り: much は不可算名詞用の原級であり、複数形 errors の前には置けません。",
          "explainMarks": [
            [
              "Non-comparative uncountable determiner \"much\" cannot modify plural \"errors\" or follow \"significantly\" here",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "much は不可算名詞用の原級であり",
              "trap"
            ],
            [
              "複数形 errors の前には置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "little",
          "explain": "Wrong: \"Little\" modifies singular uncountable nouns and does not express a comparative drop after the scanner upgrade.",
          "jaExplain": "誤り: little は不可算名詞用で比較級でもないため、複数形 errors に合いません。",
          "explainMarks": [
            [
              "\"Little\" modifies singular uncountable nouns and does not express a comparative drop after the scanner upgrade",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "little は不可算名詞用で比較級でもないため",
              "trap"
            ],
            [
              "複数形 errors に合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.quantifier-determiner",
      "l1TrapMarks": [
        [
          "Japanese \"sukunai\" covers both count and mass nouns",
          "cue"
        ],
        [
          "tempting learners to pick \"less\" before plural \"shipping errors\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "日本語の「より少ない」は可算・不可算を区別しないため less を選びがちですが",
          "trap"
        ],
        [
          "複数形 shipping errors には必ず可算名詞用の比較級 fewer を使います",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q106",
      "family": "f02-p5-106-vocab-accommodate-confusables",
      "number": 106,
      "part": 5,
      "sentence": "To ------- the unexpected surge in symposium registrations, the hotel conference team opened an adjoining ballroom on the second floor.",
      "correctKey": "C",
      "skill": "part5.vocabulary.accommodate-confusables",
      "skillTag": "Workplace Verb Collocation (accommodate)",
      "jaSkillTag": "ビジネス語彙と形態類似動詞 (accommodate)",
      "evidence": "To ------- the unexpected surge in symposium registrations, ... opened an adjoining ballroom",
      "chunks": [
        {
          "role": "blank",
          "label": "Purpose Infinitive Slot",
          "jaLabel": "目的不定詞スロット",
          "text": "To -------"
        },
        {
          "role": "object",
          "label": "Demand Object",
          "jaLabel": "需要目的語",
          "text": "the unexpected surge in symposium registrations,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "the hotel conference team"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "opened"
        },
        {
          "role": "object",
          "label": "Action Taken",
          "jaLabel": "対応策目的語",
          "text": "an adjoining ballroom on the second floor."
        }
      ],
      "l1Trap": "Four verbs starting with \"acc-\" look similar under time pressure; remember \"accommodate\" means to provide space for or adjust to meet increased demand, not merely \"provide hotel lodging\".",
      "jaL1Trap": "acc- で始まる類似動詞の識別です。accommodate は「宿泊させる」だけでなく、会議・施設文脈で「（増加した人数・需要を）収容する、受け入れる」という頻出義で使われます。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "accumulate",
          "explain": "Wrong: \"Accumulate\" means to gradually gather or pile up items, not to make room for more conference attendees.",
          "jaExplain": "誤り: accumulate は「蓄積する」の意味で、急増した参加者を収容する文脈に合いません。",
          "explainMarks": [
            [
              "\"Accumulate\" means to gradually gather or pile up items",
              "cue"
            ],
            [
              "not to make room for more conference attendees",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "accumulate は「蓄積する」の意味で",
              "cue"
            ],
            [
              "急増した参加者を収容する文脈に合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "accompany",
          "explain": "Wrong: \"Accompany\" means to go somewhere with someone or occur alongside something, not to handle venue capacity.",
          "jaExplain": "誤り: accompany は「同行する・伴う」の意味で、会場増設の目的を表せません。",
          "explainMarks": [
            [
              "\"Accompany\" means to go somewhere with someone or occur alongside something",
              "cue"
            ],
            [
              "not to handle venue capacity",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "accompany は「同行する・伴う」の意味で",
              "cue"
            ],
            [
              "会場増設の目的を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "accommodate",
          "explain": "Correct: \"Accommodate [a surge/demand/guests]\" means to provide adequate space or capacity to meet growing registrations.",
          "jaExplain": "正解: 「（急増した申込者数・需要を）収容する・対応する」を表す accommodate が文脈に完全一致します。",
          "explainMarks": [
            [
              "\"Accommodate [a surge/demand/guests]\" means to provide adequate space or capacity to meet growing registrations",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（急増した申込者数・需要を）収容する・対応する」を表す accommodate が文脈に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "accustom",
          "explain": "Wrong: \"Accustom\" requires a reflexive or human object plus \"to\" (\"accustom oneself to\"), not a direct object surge.",
          "jaExplain": "誤り: accustom は accustom O to ...（Oを〜に慣れさせる）の形を取り、意味も構文も不適です。",
          "explainMarks": [
            [
              "\"Accustom\" requires a reflexive or human object plus \"to\" (\"accustom oneself to\")",
              "cue"
            ],
            [
              "not a direct object surge",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "accustom は accustom O to ...（Oを〜に慣れさせる）の形を取り",
              "cue"
            ],
            [
              "意味も構文も不適です",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-verb",
      "l1TrapMarks": [
        [
          "Four verbs starting with \"acc-\" look similar under time pressure",
          "cue"
        ],
        [
          "not merely \"provide hotel lodging\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "acc- で始まる類似動詞の識別です",
          "cue"
        ],
        [
          "accommodate は「宿泊させる」だけでなく",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q107",
      "family": "f02-p5-107-wordform-participial-adj-impressed",
      "number": 107,
      "part": 5,
      "sentence": "Regional grocery buyers were particularly ------- by the cold-chain packaging that kept fresh berries crisp for ten days.",
      "correctKey": "B",
      "skill": "part5.word-form.participial-adjective",
      "skillTag": "Participial Adjective (-ed vs. -ing)",
      "jaSkillTag": "感情を表す分詞形容詞 (-ed と -ing)",
      "evidence": "Regional grocery buyers were particularly ------- by the cold-chain packaging",
      "chunks": [
        {
          "role": "subject",
          "label": "Human Experiencer Subject",
          "jaLabel": "感情を受ける人主語",
          "text": "Regional grocery buyers"
        },
        {
          "role": "verb",
          "label": "Linking Verb + Adverb",
          "jaLabel": "be動詞＋副詞",
          "text": "were particularly"
        },
        {
          "role": "blank",
          "label": "Participial Adjective Slot",
          "jaLabel": "分詞形容詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cause Phrase",
          "jaLabel": "原因を示す by 句",
          "text": "by the cold-chain packaging"
        },
        {
          "role": "modifier",
          "label": "Relative Clause",
          "jaLabel": "関係詞節",
          "text": "that kept fresh berries crisp for ten days."
        }
      ],
      "l1Trap": "Learners sometimes pick \"impressing\" because \"buyers\" are people acting in the sentence, forgetting that emotion verbs use \"-ed\" for the person experiencing the reaction and \"-ing\" for the stimulus.",
      "jaL1Trap": "感情動詞の分詞は、感銘を受ける側（人＝buyers）に過去分詞 -ed、感銘を与えるモノ（packaging）に現在分詞 -ing を使います。直後の by 句も受動・状態の手がかりです。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "impress",
          "explain": "Wrong: Base verb \"impress\" cannot follow \"were particularly\" before \"by\".",
          "jaExplain": "誤り: 動詞原形 impress は were particularly の後ろに入れません。",
          "explainMarks": [
            [
              "Base verb \"impress\" cannot follow \"were particularly\" before \"by\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 impress は were particularly の後ろに入れません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "impressed",
          "explain": "Correct: Past-participial adjective describing the buyers' reaction to the packaging (\"be impressed by\").",
          "jaExplain": "正解: バイヤーたちが「感銘を受けた」状態を表す過去分詞形容詞 impressed (by) が正解です。",
          "explainMarks": [
            [
              "Past-participial adjective describing the buyers' reaction to the packaging (\"be impressed by\")",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "バイヤーたちが「感銘を受けた」状態を表す過去分詞形容詞 impressed (by) が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "impressing",
          "explain": "Wrong: Present participle \"impressing\" would mean the buyers were causing admiration rather than receiving it from the packaging.",
          "jaExplain": "誤り: 現在分詞 impressing は「印象を与える側」を表し、後ろの by 句とも矛盾します。",
          "explainMarks": [
            [
              "Present participle \"impressing\" would mean the buyers were causing admiration",
              "cue"
            ],
            [
              "rather than receiving it from the packaging",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 impressing は「印象を与える側」を表し",
              "cue"
            ],
            [
              "後ろの by 句とも矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "impression",
          "explain": "Wrong: Noun \"impression\" cannot follow degree adverb \"particularly\" directly after \"were\".",
          "jaExplain": "誤り: 名詞 impression は副詞 particularly の後ろで補語になれません。",
          "explainMarks": [
            [
              "Noun \"impression\" cannot follow degree adverb \"particularly\" directly after \"were\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 impression は副詞 particularly の後ろで補語になれません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.participle-adj-ing-ed",
      "l1TrapMarks": [
        [
          "Learners sometimes pick \"impressing\" because \"buyers\" are people acting in the sentence",
          "cue"
        ],
        [
          "forgetting that emotion verbs use \"-ed\" for the person experiencing the reaction and \"-ing\" for the stimulus",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "感情動詞の分詞は",
          "cue"
        ],
        [
          "感銘を受ける側（人＝buyers）に過去分詞 -ed",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q108",
      "family": "f02-p5-108-conj-although-vs-preps",
      "number": 108,
      "part": 5,
      "sentence": "------- the municipal ferry service suspended two midday crossings for hull inspections, commuter delays remained minimal.",
      "correctKey": "D",
      "skill": "part5.connector.subordinating-conjunction-contrast",
      "skillTag": "Subordinating Conjunction vs. Preposition (Although)",
      "jaSkillTag": "譲歩の従位接続詞と前置詞の識別 (Although)",
      "evidence": "------- the municipal ferry service suspended two midday crossings ... , commuter delays remained minimal",
      "chunks": [
        {
          "role": "blank",
          "label": "Concessive Conjunction Slot",
          "jaLabel": "譲歩接続詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Subordinate Clause (S+V)",
          "jaLabel": "従属節（主語＋動詞）",
          "text": "the municipal ferry service suspended two midday crossings for hull inspections,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "commuter delays"
        },
        {
          "role": "verb",
          "label": "Main Verb + Complement",
          "jaLabel": "主節の動詞＋補語",
          "text": "remained minimal."
        }
      ],
      "l1Trap": "Choosing by Japanese translation alone makes \"Despite\" and \"Although\" feel interchangeable; always scan for a finite verb (\"suspended\") first to eliminate prepositions immediately.",
      "jaL1Trap": "「〜にもかかわらず」という意味だけで選ぶと Despite に飛びつきがちです。後ろに主語＋定動詞 (the municipal ferry service suspended) の節があることを確認して接続詞 Although を確定します。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "Despite",
          "explain": "Wrong: Preposition \"Despite\" takes a noun phrase only and cannot introduce a full clause containing finite verb \"suspended\".",
          "jaExplain": "誤り: Despite は前置詞のため、主語＋動詞 (suspended) を含む節を後ろに置けません。",
          "explainMarks": [
            [
              "Preposition \"Despite\" takes a noun phrase only and cannot introduce a full clause containing finite verb \"suspended\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Despite は前置詞のため",
              "cue"
            ],
            [
              "主語＋動詞 (suspended) を含む節を後ろに置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Because of",
          "explain": "Wrong: Both syntactically invalid before a finite clause and logically wrong (suspending crossings did not cause minimal delays).",
          "jaExplain": "誤り: 前置詞句のため節を導けず、「運休が原因で遅延が最小限にとどまった」という因果関係も矛盾します。",
          "explainMarks": [
            [
              "Both syntactically invalid before a finite clause and logically wrong (suspending crossings did not cause minimal delays)",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞句のため節を導けず",
              "cue"
            ],
            [
              "「運休が原因で遅延が最小限にとどまった」という因果関係も矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Instead of",
          "explain": "Wrong: Compound preposition requires a noun or gerund rather than a subject + verb clause.",
          "jaExplain": "誤り: Instead of は名詞や動名詞を取る前置詞句であり、完全な節を続けられません。",
          "explainMarks": [
            [
              "Compound preposition requires a noun or gerund rather than a subject + verb clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Instead of は名詞や動名詞を取る前置詞句であり",
              "cue"
            ],
            [
              "完全な節を続けられません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Although",
          "explain": "Correct: Subordinating conjunction introducing the finite clause \"the municipal ferry service suspended...\" to contrast with minimal delays.",
          "jaExplain": "正解: 主語＋動詞の節を従え「運休したにもかかわらず遅延は最小限だった」と譲歩を表す接続詞 Although が正解です。",
          "explainMarks": [
            [
              "Subordinating conjunction introducing the finite clause \"the municipal ferry service suspended...\" to contrast with minimal delays",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語＋動詞の節を従え「運休したにもかかわらず",
              "answer"
            ],
            [
              "遅延は最小限だった」と譲歩を表す接続詞 Although が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.prep-vs-conj",
      "l1TrapMarks": [
        [
          "Choosing by Japanese translation alone makes \"Despite\" and \"Although\" feel interchangeable",
          "cue"
        ],
        [
          "always scan for a finite verb (\"suspended\") first to eliminate prepositions immediately",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "「〜にもかかわらず」という意味だけで選ぶと Despite に飛びつきがちです",
          "cue"
        ],
        [
          "後ろに主語＋定動詞 (the municipal ferry service suspended) の節があることを確認して接続詞 Although を確定します",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q109",
      "family": "f02-p5-109-verb-gerund-after-avoid",
      "number": 109,
      "part": 5,
      "sentence": "To avoid ------- the monthly production quotas during the holiday quarter, the plant director approved temporary weekend overtime.",
      "correctKey": "C",
      "skill": "part5.verb.gerund-object",
      "skillTag": "Gerund Object After Transitive Verb (avoid + -ing)",
      "jaSkillTag": "動名詞のみを目的語に取る動詞 (avoid + -ing)",
      "evidence": "To avoid ------- the monthly production quotas",
      "chunks": [
        {
          "role": "connector",
          "label": "Purpose Infinitive",
          "jaLabel": "目的不定詞",
          "text": "To avoid"
        },
        {
          "role": "blank",
          "label": "Gerund Slot",
          "jaLabel": "動名詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Gerund Object + Time",
          "jaLabel": "動名詞の目的語＋時",
          "text": "the monthly production quotas during the holiday quarter,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "the plant director"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "approved"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "temporary weekend overtime."
        }
      ],
      "l1Trap": "Learners often generalize \"to + verb\" patterns and pick \"to miss\" after \"avoid\", forgetting that \"avoid\", \"postpone\", \"consider\", and \"finish\" strictly require a gerund (-ing).",
      "jaL1Trap": "日本語の「〜することを避ける」から不定詞 to miss を選びがちですが、avoid は不定詞を取れず、必ず動名詞 -ing を目的語に取る重要動詞です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "miss",
          "explain": "Wrong: Bare verb \"miss\" cannot act as the object of \"avoid\".",
          "jaExplain": "誤り: 動詞原形 miss は他動詞 avoid の目的語になれません。",
          "explainMarks": [
            [
              "Bare verb \"miss\" cannot act as the object of \"avoid\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 miss は他動詞 avoid の目的語になれません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "missed",
          "explain": "Wrong: Past participle \"missed\" cannot precede the determiner phrase \"the monthly production quotas\" as the object of \"avoid\".",
          "jaExplain": "誤り: 過去分詞 missed は avoid の後ろに置いて目的語 the monthly production quotas を導くことができません。",
          "explainMarks": [
            [
              "Past participle \"missed\" cannot precede the determiner phrase \"the monthly production quotas\" as the object of \"avoid\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞 missed は avoid の後ろに置いて目的語 the monthly production quotas を導くことができません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "missing",
          "explain": "Correct: \"Avoid\" strictly selects a gerund object (\"avoid missing the monthly production quotas\").",
          "jaExplain": "正解: avoid は動名詞のみを目的語に取るため、missing が文法的に唯一の正解です。",
          "explainMarks": [
            [
              "\"Avoid\" strictly selects a gerund object (\"avoid missing the monthly production quotas\")",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "avoid は動名詞のみを目的語に取るため",
              "answer"
            ],
            [
              "missing が文法的に唯一の正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "to miss",
          "explain": "Wrong: \"Avoid\" never takes a to-infinitive complement in standard English.",
          "jaExplain": "誤り: avoid の後ろに to 不定詞 (to miss) を続けることはできません。",
          "explainMarks": [
            [
              "\"Avoid\" never takes a to-infinitive complement in standard English",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "avoid の後ろに to 不定詞 (to miss) を続けることはできません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.gerund-vs-infinitive",
      "l1TrapMarks": [
        [
          "Learners often generalize \"to + verb\" patterns and pick \"to miss\" after \"avoid\"",
          "cue"
        ],
        [
          "forgetting that \"avoid\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "日本語の「〜することを避ける」から不定詞 to miss を選びがちですが",
          "cue"
        ],
        [
          "avoid は不定詞を取れず",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q110",
      "family": "f02-p5-110-vocab-polysemy-address-issue",
      "number": 110,
      "part": 5,
      "sentence": "Management formed a cross-departmental task force to ------- recurring delays in the supplier invoicing process.",
      "correctKey": "A",
      "skill": "part5.vocabulary.polysemy-address",
      "skillTag": "Secondary Business Verb (address = tackle/resolve)",
      "jaSkillTag": "基本語のビジネス第2義 (address = 問題に対処する)",
      "evidence": "task force to ------- recurring delays in the supplier invoicing process",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Management"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "formed"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "a cross-departmental task force"
        },
        {
          "role": "blank",
          "label": "Purpose Verb Slot",
          "jaLabel": "目的動詞スロット",
          "text": "to -------"
        },
        {
          "role": "object",
          "label": "Problem Object",
          "jaLabel": "課題目的語",
          "text": "recurring delays in the supplier invoicing process."
        }
      ],
      "l1Trap": "Mapping \"address\" exclusively to \"street address\" makes learners overlook its high-frequency workplace verb meaning \"to tackle or resolve an issue\", and tempts them toward \"attend\" (which lacks required \"to\").",
      "jaL1Trap": "address を「住所・宛先」と固定していると見落としやすく、また「対処する」の意味では前置詞 to が必要な attend (to) を単独で誤選択しがちです。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "address",
          "explain": "Correct: Transitive business verb \"address [an issue/delay/concern]\" means to deal with and resolve a problem directly.",
          "jaExplain": "正解: 他動詞 address は「（課題・遅延に）対処する・取り組む」というビジネス最頻出義を持ちます。",
          "explainMarks": [
            [
              "Transitive business verb \"address [an issue/delay/concern]\" means to deal with and resolve a problem directly",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "他動詞 address は「（課題・遅延に）対処する・取り組む」というビジネス最頻出義を持ちます",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "reside",
          "explain": "Wrong: Intransitive verb meaning \"to live in a place\" cannot take direct object \"recurring delays\".",
          "jaExplain": "誤り: reside は「居住する」を意味する自動詞で、目的語を取れず意味も無関係です。",
          "explainMarks": [
            [
              "Intransitive verb meaning \"to live in a place\" cannot take direct object \"recurring delays\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "reside は「居住する」を意味する自動詞で",
              "cue"
            ],
            [
              "目的語を取れず意味も無関係です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "deliver",
          "explain": "Wrong: A task force is created to fix delays, not to \"deliver\" delays to suppliers.",
          "jaExplain": "誤り: 遅延を「配達・提供する (deliver)」では意味が通じず不自然です。",
          "explainMarks": [
            [
              "A task force is created to fix delays",
              "cue"
            ],
            [
              "not to \"deliver\" delays to suppliers",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "遅延を「配達・提供する (deliver)」では意味が通じず不自然です",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "attend",
          "explain": "Wrong: Without the preposition \"to\", transitive \"attend\" means \"be present at an event\" (not resolve a problem).",
          "jaExplain": "誤り: 前置詞 to のない他動詞 attend は「会議等に出席する」の意味であり、課題への対処を表せません。",
          "explainMarks": [
            [
              "Without the preposition \"to\"",
              "cue"
            ],
            [
              "transitive \"attend\" means \"be present at an event\" (not resolve a problem)",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 to のない他動詞 attend は「会議等に出席する」の意味であり",
              "cue"
            ],
            [
              "課題への対処を表せません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.false-friends-confusables",
      "l1TrapId": "l1.katakana-false-friend",
      "l1TrapMarks": [
        [
          "Mapping \"address\" exclusively to \"street address\" makes learners overlook its high-frequency workplace verb meaning \"to tackle or resolve an issue\"",
          "cue"
        ],
        [
          "tempts them toward \"attend\" (which lacks required \"to\")",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "address を「住所・宛先」と固定していると見落としやすく",
          "trap"
        ],
        [
          "また「対処する」の意味では前置詞 to が必要な attend (to) を単独で誤選択しがちです",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q111",
      "family": "f02-p5-111-wordform-noun-clarification",
      "number": 111,
      "part": 5,
      "sentence": "Before finalizing the licensing contract, both legal teams requested additional ------- regarding patent ownership in overseas markets.",
      "correctKey": "D",
      "skill": "part5.word-form.noun-after-adjective",
      "skillTag": "Noun Slot After Adjective (additional + Noun)",
      "jaSkillTag": "形容詞の直後に置く名詞の選択",
      "evidence": "requested additional ------- regarding patent ownership",
      "chunks": [
        {
          "role": "modifier",
          "label": "Opening Time Frame",
          "jaLabel": "文頭時間句",
          "text": "Before finalizing the licensing contract,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "both legal teams"
        },
        {
          "role": "verb",
          "label": "Transitive Verb",
          "jaLabel": "他動詞",
          "text": "requested"
        },
        {
          "role": "modifier",
          "label": "Pre-Noun Adjective",
          "jaLabel": "名詞前形容詞",
          "text": "additional"
        },
        {
          "role": "blank",
          "label": "Head Noun Slot",
          "jaLabel": "中心名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Topic Phrase",
          "jaLabel": "主題修飾句",
          "text": "regarding patent ownership in overseas markets."
        }
      ],
      "l1Trap": "Fast readers sometimes pair \"additional\" with adjective \"clear\" or participle \"clarified\" without noticing there is no noun before the preposition \"regarding\" to serve as the object of \"requested\".",
      "jaL1Trap": "後ろの regarding 以下が前置詞句であることに気づかないと、形容詞 clear や分詞 clarified を選んでしまい、他動詞 requested の目的語となる名詞が欠落します。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "clarify",
          "explain": "Wrong: Base verb \"clarify\" cannot follow the adjective \"additional\" as the object of \"requested\".",
          "jaExplain": "誤り: 動詞原形 clarify は形容詞 additional の直後に置けません。",
          "explainMarks": [
            [
              "Base verb \"clarify\" cannot follow the adjective \"additional\" as the object of \"requested\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 clarify は形容詞 additional の直後に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "clarified",
          "explain": "Wrong: Past verb or participial adjective leaves \"additional ___\" with no head noun before \"regarding\".",
          "jaExplain": "誤り: 過去形・過去分詞では regarding の前に中心名詞が欠落します。",
          "explainMarks": [
            [
              "Past verb or participial adjective leaves \"additional ___\" with no head noun before \"regarding\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去形・過去分詞では regarding の前に中心名詞が欠落します",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "clear",
          "explain": "Wrong: Adjective \"clear\" leaves the transitive verb \"requested\" without a noun object.",
          "jaExplain": "誤り: 形容詞 clear だけでは requested の目的語となる名詞が成立しません。",
          "explainMarks": [
            [
              "Adjective \"clear\" leaves the transitive verb \"requested\" without a noun object",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 clear だけでは requested の目的語となる名詞が成立しません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "clarification",
          "explain": "Correct: Uncountable noun \"clarification\" completes the direct object phrase \"additional clarification regarding...\".",
          "jaExplain": "正解: 「さらなる明確化・説明 (additional clarification)」を完成させる名詞が正解です。",
          "explainMarks": [
            [
              "Uncountable noun \"clarification\" completes the direct object phrase \"additional clarification regarding...\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「さらなる明確化・説明 (additional clarification)」を完成させる名詞が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-noun-slot",
      "l1TrapMarks": [
        [
          "Fast readers sometimes pair \"additional\" with adjective \"clear\" or participle \"clarified\" without noticing there is no noun before the preposition \"regarding\" to serve as the object of \"requested\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "後ろの regarding 以下が前置詞句であることに気づかないと",
          "cue"
        ],
        [
          "形容詞 clear や分詞 clarified を選んでしまい",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q112",
      "family": "f02-p5-112-pronoun-possessive-relative-whose",
      "number": 112,
      "part": 5,
      "sentence": "The civic transit authority is seeking a civil engineering firm ------- portfolio demonstrates proven work on coastal rail tunnels.",
      "correctKey": "B",
      "skill": "part5.pronoun.possessive-relative-whose",
      "skillTag": "Possessive Relative Pronoun (whose + Noun)",
      "jaSkillTag": "無生物先行詞にも使う所有格関係代名詞 (whose)",
      "evidence": "a civil engineering firm ------- portfolio demonstrates",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The civic transit authority"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "is seeking"
        },
        {
          "role": "object",
          "label": "Antecedent Organization",
          "jaLabel": "先行詞（企業）",
          "text": "a civil engineering firm"
        },
        {
          "role": "blank",
          "label": "Possessive Relative Slot",
          "jaLabel": "所有格関係詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Bare Noun Subject",
          "jaLabel": "無冠詞名詞主語",
          "text": "portfolio"
        },
        {
          "role": "verb",
          "label": "Relative Clause Predicate",
          "jaLabel": "関係詞節の述部",
          "text": "demonstrates proven work on coastal rail tunnels."
        }
      ],
      "l1Trap": "Many learners believe \"whose\" applies only to human antecedents and pick \"which\" after \"firm\", missing that singular countable \"portfolio\" has no article or determiner and therefore needs possessive \"whose\".",
      "jaL1Trap": "whose は人専用と思い込み、企業 (firm) の後ろだからと which を選びがちです。直後の単数可算名詞 portfolio に冠詞が付いていないため、所有格 whose が必須となります。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "who",
          "explain": "Wrong: Subject relative pronoun \"who\" refers to people and cannot function as a possessive determiner before \"portfolio\".",
          "jaExplain": "誤り: 主格の who は名詞 portfolio の前に置いて所有関係を表せません。",
          "explainMarks": [
            [
              "Subject relative pronoun \"who\" refers to people and cannot function as a possessive determiner before \"portfolio\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主格の who は名詞 portfolio の前に置いて所有関係を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "whose",
          "explain": "Correct: Possessive relative determiner \"whose\" modifies \"portfolio\" (\"the firm's portfolio\") and works for both people and organizations.",
          "jaExplain": "正解: 「その企業のポートフォリオ (whose portfolio)」と所有関係を示す所有格 whose は企業・物にも使えます。",
          "explainMarks": [
            [
              "Possessive relative determiner \"whose\" modifies \"portfolio\" (\"the firm's portfolio\") and works for both people and organizations",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「その企業のポートフォリオ (whose portfolio)」と所有関係を示す所有格 whose は企業・物にも使えます",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "which",
          "explain": "Wrong: \"Which\" cannot replace a possessive determiner directly before a bare singular noun like \"portfolio\".",
          "jaExplain": "誤り: which を置くと主語が重複し、単数名詞 portfolio に必要な限定詞（所有格）が欠落します。",
          "explainMarks": [
            [
              "\"Which\" cannot replace a possessive determiner directly before a bare singular noun like \"portfolio\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "which を置くと主語が重複し",
              "cue"
            ],
            [
              "単数名詞 portfolio に必要な限定詞（所有格）が欠落します",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "whom",
          "explain": "Wrong: Object relative pronoun \"whom\" applies to human objects and cannot modify \"portfolio\".",
          "jaExplain": "誤り: 目的格の whom は人専用であり、所有格として名詞を修飾できません。",
          "explainMarks": [
            [
              "Object relative pronoun \"whom\" applies to human objects and cannot modify \"portfolio\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "目的格の whom は人専用であり",
              "cue"
            ],
            [
              "所有格として名詞を修飾できません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.relative-whose-inwhich",
      "l1TrapMarks": [
        [
          "Many learners believe \"whose\" applies only to human antecedents and pick \"which\" after \"firm\"",
          "cue"
        ],
        [
          "missing that singular countable \"portfolio\" has no article or determiner and therefore needs possessive \"whose\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "whose は人専用と思い込み",
          "cue"
        ],
        [
          "企業 (firm) の後ろだからと which を選びがちです",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q113",
      "family": "f02-p5-113-verb-subjunctive-demanded-that",
      "number": 113,
      "part": 5,
      "sentence": "The compliance director demanded that every regional branch ------- its petty-cash ledger before the fiscal quarter closes.",
      "correctKey": "A",
      "skill": "part5.verb.mandative-subjunctive",
      "skillTag": "Mandative Subjunctive (demanded that + Bare Verb)",
      "jaSkillTag": "要求動詞に続く仮定法現在 (動詞原形)",
      "evidence": "demanded that every regional branch ------- its petty-cash ledger",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "The compliance director"
        },
        {
          "role": "verb",
          "label": "Subjunctive Trigger",
          "jaLabel": "仮定法現在トリガー動詞",
          "text": "demanded that"
        },
        {
          "role": "subject",
          "label": "Singular That-Clause Subject",
          "jaLabel": "that節の単数主語",
          "text": "every regional branch"
        },
        {
          "role": "blank",
          "label": "Bare Infinitive Slot",
          "jaLabel": "動詞原形スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "its petty-cash ledger"
        },
        {
          "role": "modifier",
          "label": "Time Clause",
          "jaLabel": "時の従属節",
          "text": "before the fiscal quarter closes."
        }
      ],
      "l1Trap": "Seeing singular \"every regional branch\" triggers automatic \"-s\" agreement (\"submits\"), while past tense \"demanded\" triggers sequence-of-tenses \"submitted\". Formal demand verbs override both and require bare infinitive \"submit\".",
      "jaL1Trap": "単数主語 every regional branch を見て三単現の submits を、あるいは主節過去形 demanded に引かれて submitted を選びやすい典型問題です。要求の demand that 節は原形 submit です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "submit",
          "explain": "Correct: Mandative subjunctive after \"demanded that\" takes the bare infinitive regardless of singular \"every regional branch\" or past \"demanded\".",
          "jaExplain": "正解: 要求を表す demand that 節内は仮定法現在（should 省略の原形）となるため submit が正解です。",
          "explainMarks": [
            [
              "Mandative subjunctive after \"demanded that\" takes the bare infinitive regardless of singular \"every regional branch\" or past \"demanded\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "要求を表す demand that 節内は仮定法現在（should 省略の原形）となるため",
              "answer"
            ],
            [
              "submit が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "submits",
          "explain": "Wrong: Indicative third-person \"-s\" violates the formal mandative subjunctive required after \"demanded that\".",
          "jaExplain": "誤り: 直説法三単現の submits は要求の that 節における原形ルールに反します。",
          "explainMarks": [
            [
              "Indicative third-person \"-s\" violates the formal mandative subjunctive required after \"demanded that\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "直説法三単現の submits は要求の that 節における原形ルールに反します",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "submitted",
          "explain": "Wrong: Past tense \"submitted\" does not follow sequence of tenses here; mandative \"demanded that\" strictly requires the bare infinitive \"submit\".",
          "jaExplain": "誤り: 主節の過去形 demanded に引かれて過去形にしがちですが、要求の that 節は時制の一致を受けず原形 submit を使います。",
          "explainMarks": [
            [
              "Past tense \"submitted\" does not follow sequence of tenses here",
              "trap"
            ],
            [
              "mandative \"demanded that\" strictly requires the bare infinitive \"submit\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "主節の過去形 demanded に引かれて過去形にしがちですが",
              "cue"
            ],
            [
              "要求の that 節は時制の一致を受けず原形 submit を使います",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "submitting",
          "explain": "Wrong: Participle alone cannot act as the predicate verb of the that-clause.",
          "jaExplain": "誤り: 分詞 submitting だけでは that 節の述語動詞になりません。",
          "explainMarks": [
            [
              "Participle alone cannot act as the predicate verb of the that-clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "分詞 submitting だけでは that 節の述語動詞になりません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.mandative-subjunctive",
      "l1TrapMarks": [
        [
          "Seeing singular \"every regional branch\" triggers automatic \"-s\" agreement (\"submits\")",
          "cue"
        ],
        [
          "past tense \"demanded\" triggers sequence-of-tenses \"submitted\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "単数主語 every regional branch を見て三単現の submits を",
          "cue"
        ],
        [
          "要求の demand that 節は原形 submit です",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q114",
      "family": "f02-p5-114-conj-conditional-provided-that",
      "number": 114,
      "part": 5,
      "sentence": "The newly renovated west wing of the central library will reopen to patrons next Monday, ------- it passes all final fire-code inspections on Friday.",
      "correctKey": "C",
      "skill": "part5.connector.conditional-provided-that",
      "skillTag": "Conditional Conjunction (provided that vs. unless/preps)",
      "jaSkillTag": "条件の接続詞 (provided that と unless・前置詞の識別)",
      "evidence": "will reopen ... next Monday, ------- it passes all final fire-code inspections on Friday",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "The newly renovated west wing of the central library"
        },
        {
          "role": "verb",
          "label": "Future Main Predicate",
          "jaLabel": "未来の主節述部",
          "text": "will reopen to patrons next Monday,"
        },
        {
          "role": "blank",
          "label": "Conditional Conjunction",
          "jaLabel": "条件接続詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Condition Clause (S+V)",
          "jaLabel": "条件節（主語＋動詞）",
          "text": "it passes all final fire-code inspections on Friday."
        }
      ],
      "l1Trap": "Learners who only recognize \"provided\" as the past tense of \"provide\" skip \"provided that\" and pick \"unless\" (inverting the condition) or a preposition like \"despite\" that cannot introduce a clause.",
      "jaL1Trap": "provided that を「〜という条件で（= if）」の接続詞と認識できないと、同じ接続詞の unless（〜でない限り）を選んで意味を真逆にしてしまいがちです。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "unless",
          "explain": "Wrong: \"Unless\" means \"if not\", which would illogically state the library wing reopens only if fire-code inspections fail.",
          "jaExplain": "誤り: unless（〜でない限り）では「消防検査に合格しない場合に再開する」という矛盾した意味になります。",
          "explainMarks": [
            [
              "\"Unless\" means \"if not\"",
              "trap"
            ],
            [
              "which would illogically state the library wing reopens only if fire-code inspections fail",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "unless（〜でない限り）では「消防検査に合格しない場合に再開する」という矛盾した意味になります",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "despite",
          "explain": "Wrong: Preposition \"despite\" cannot introduce the subject + verb clause \"it passes all final fire-code inspections\".",
          "jaExplain": "誤り: 前置詞 despite の後ろには名詞句しか置けず、完全な節を導けません。",
          "explainMarks": [
            [
              "Preposition \"despite\" cannot introduce the subject + verb clause \"it passes all final fire-code inspections\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 despite の後ろには名詞句しか置けず",
              "cue"
            ],
            [
              "完全な節を導けません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "provided that",
          "explain": "Correct: Conditional subordinating conjunction meaning \"on the condition that / if\", fitting both the clause structure and fire-code approval logic.",
          "jaExplain": "正解: 「〜という条件で」を表す条件の接続詞 provided that が構文・論理ともに完全一致します。",
          "explainMarks": [
            [
              "Conditional subordinating conjunction meaning \"on the condition that / if\"",
              "answer"
            ],
            [
              "fitting both the clause structure and fire-code approval logic",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「〜という条件で」を表す条件の接続詞 provided that が構文・論理ともに完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "regardless of",
          "explain": "Wrong: Compound preposition takes a noun phrase only and would contradict the requirement to pass fire-code inspections.",
          "jaExplain": "誤り: 前置詞句 regardless of は節を取れず、「検査に関係なく」という逆の意味になります。",
          "explainMarks": [
            [
              "Compound preposition takes a noun phrase only and would contradict the requirement to pass fire-code inspections",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞句 regardless of は節を取れず",
              "cue"
            ],
            [
              "「検査に関係なく」という逆の意味になります",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.participle-prep-conj",
      "l1TrapMarks": [
        [
          "Learners who only recognize \"provided\" as the past tense of \"provide\" skip \"provided that\" and pick \"unless\" (inverting the condition) or a preposition like \"despite\" that cannot introduce a clause",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "provided that を「〜という条件で（= if）」の接続詞と認識できないと",
          "cue"
        ],
        [
          "同じ接続詞の unless（〜でない限り）を選んで意味を真逆にしてしまいがちです",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q115",
      "family": "f02-p5-115-wordform-verb-modernize",
      "number": 115,
      "part": 5,
      "sentence": "Last autumn, Meadowbrook Clinic hired an IT consultant to ------- its outpatient record-keeping system.",
      "correctKey": "B",
      "skill": "part5.word-form.infinitive-verb",
      "skillTag": "Transitive Verb After Infinitive Marker (to + Verb)",
      "jaSkillTag": "to 不定詞の後ろの他動詞選択",
      "evidence": "hired an IT consultant to ------- its outpatient record-keeping system",
      "chunks": [
        {
          "role": "modifier",
          "label": "Time Frame",
          "jaLabel": "時制枠",
          "text": "Last autumn,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Meadowbrook Clinic"
        },
        {
          "role": "verb",
          "label": "Main Verb + Object",
          "jaLabel": "本動詞＋目的語",
          "text": "hired an IT consultant"
        },
        {
          "role": "blank",
          "label": "Infinitive Verb Slot",
          "jaLabel": "不定詞動詞スロット",
          "text": "to -------"
        },
        {
          "role": "object",
          "label": "Verb Object",
          "jaLabel": "不定詞の目的語",
          "text": "its outpatient record-keeping system."
        }
      ],
      "l1Trap": "Mistaking infinitive marker \"to\" for a preposition pushes learners toward noun \"modernization\", ignoring the direct object \"its outpatient record-keeping system\" immediately after the gap.",
      "jaL1Trap": "to を前置詞と誤認すると名詞 modernization を選びがちですが、直後に目的語 its outpatient record-keeping system が続くため他動詞原形 modernize が確定します。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "modern",
          "explain": "Wrong: Adjective \"modern\" cannot follow purpose infinitive \"to\" or govern the direct object \"its outpatient record-keeping system\".",
          "jaExplain": "誤り: 形容詞 modern は不定詞 to の直後で目的語を取る動詞として機能しません。",
          "explainMarks": [
            [
              "Adjective \"modern\" cannot follow purpose infinitive \"to\" or govern the direct object \"its outpatient record-keeping system\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 modern は不定詞 to の直後で目的語を取る動詞として機能しません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "modernize",
          "explain": "Correct: Transitive verb base form completing the purpose infinitive \"to modernize its outpatient record-keeping system\".",
          "jaExplain": "正解: 目的語 its ... system を取る他動詞原形 modernize が不定詞句を完成させます。",
          "explainMarks": [
            [
              "Transitive verb base form completing the purpose infinitive \"to modernize its outpatient record-keeping system\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "目的語 its ... system を取る他動詞原形 modernize が不定詞句を完成させます",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "modernization",
          "explain": "Wrong: Noun \"modernization\" cannot take the direct object \"its outpatient record-keeping system\" without a preposition like \"of\".",
          "jaExplain": "誤り: 名詞 modernization では直後の名詞句を目的語に取れず、構文が破綻します。",
          "explainMarks": [
            [
              "Noun \"modernization\" cannot take the direct object \"its outpatient record-keeping system\" without a preposition like \"of\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 modernization では直後の名詞句を目的語に取れず",
              "cue"
            ],
            [
              "構文が破綻します",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "modernly",
          "explain": "Wrong: Adverb \"modernly\" cannot fill the verb slot after infinitive marker \"to\".",
          "jaExplain": "誤り: 副詞 modernly は不定詞の動詞位置には入れません。",
          "explainMarks": [
            [
              "Adverb \"modernly\" cannot fill the verb slot after infinitive marker \"to\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 modernly は不定詞の動詞位置には入れません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.finite-vs-nonfinite-clause",
      "l1TrapMarks": [
        [
          "Mistaking infinitive marker \"to\" for a preposition pushes learners toward noun \"modernization\"",
          "cue"
        ],
        [
          "ignoring the direct object \"its outpatient record-keeping system\" immediately after the gap",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "to を前置詞と誤認すると名詞 modernization を選びがちですが",
          "cue"
        ],
        [
          "他動詞原形 modernize が確定します",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q116",
      "family": "f02-p5-116-vocab-streamline-workflow",
      "number": 116,
      "part": 5,
      "sentence": "By combining three separate approval forms into a single online dashboard, the procurement team managed to ------- its vendor onboarding workflow.",
      "correctKey": "D",
      "skill": "part5.vocabulary.streamline-collocation",
      "skillTag": "Workplace Operations Verb (streamline)",
      "jaSkillTag": "業務効率化を表すビジネス動詞 (streamline)",
      "evidence": "combining three separate approval forms into a single online dashboard ... ------- its vendor onboarding workflow",
      "chunks": [
        {
          "role": "modifier",
          "label": "Method Clue",
          "jaLabel": "手段の手がかり",
          "text": "By combining three separate approval forms into a single online dashboard,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the procurement team"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "managed"
        },
        {
          "role": "blank",
          "label": "Operations Verb Slot",
          "jaLabel": "業務改善動詞スロット",
          "text": "to -------"
        },
        {
          "role": "object",
          "label": "Workflow Object",
          "jaLabel": "業務フロー目的語",
          "text": "its vendor onboarding workflow."
        }
      ],
      "l1Trap": "Learners unfamiliar with \"streamline\" as a transitive business verb (\"simplify and make more efficient\") often hesitate because they associate \"stream\" only with rivers or video streaming.",
      "jaL1Trap": "streamline を文字どおり「川の流れ」や動画配信と混同しやすいですが、TOEICでは workflow / process / operations と組んで「合理化する・効率化する」を意味する超頻出動詞です。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "occupy",
          "explain": "Wrong: \"Occupy\" means to fill physical space or keep someone busy, not to simplify a multi-step approval workflow.",
          "jaExplain": "誤り: occupy は場所や時間を「占める」意味で、承認手順の統合による効率化と合いません。",
          "explainMarks": [
            [
              "\"Occupy\" means to fill physical space or keep someone busy",
              "cue"
            ],
            [
              "not to simplify a multi-step approval workflow",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "occupy は場所や時間を「占める」意味で",
              "cue"
            ],
            [
              "承認手順の統合による効率化と合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "withhold",
          "explain": "Wrong: \"Withhold\" means to refuse to give or keep back information or payment, contradicting dashboard consolidation.",
          "jaExplain": "誤り: withhold は「差し控える・保留する」の意味で、業務改善の文脈に不適です。",
          "explainMarks": [
            [
              "\"Withhold\" means to refuse to give or keep back information or payment",
              "cue"
            ],
            [
              "contradicting dashboard consolidation",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "withhold は「差し控える・保留する」の意味で",
              "cue"
            ],
            [
              "業務改善の文脈に不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "interrupt",
          "explain": "Wrong: \"Interrupt\" means to halt or disrupt an ongoing process, the opposite of making onboarding smoother.",
          "jaExplain": "誤り: interrupt は「中断させる」という負の意味になり、フォーム統合の成果と矛盾します。",
          "explainMarks": [
            [
              "\"Interrupt\" means to halt or disrupt an ongoing process",
              "cue"
            ],
            [
              "the opposite of making onboarding smoother",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "interrupt は「中断させる」という負の意味になり",
              "cue"
            ],
            [
              "フォーム統合の成果と矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "streamline",
          "explain": "Correct: \"Streamline [a workflow/process]\" means to make an operation simpler, faster, and more efficient by removing redundant steps.",
          "jaExplain": "正解: 3つの申請書を1つに統合して手順を「合理化・効率化する (streamline)」が文脈に完全一致します。",
          "explainMarks": [
            [
              "\"Streamline [a workflow/process]\" means to make an operation simpler",
              "answer"
            ],
            [
              "more efficient by removing redundant steps",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "3つの申請書を1つに統合して手順を「合理化・効率化する (streamline)」が文脈に完全一致します",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-verb",
      "l1TrapMarks": [
        [
          "Learners unfamiliar with \"streamline\" as a transitive business verb (\"simplify and make more efficient\") often hesitate",
          "cue"
        ],
        [
          "they associate \"stream\" only with rivers or video streaming",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "streamline を文字どおり「川の流れ」や動画配信と混同しやすいですが",
          "trap"
        ],
        [
          "TOEICでは workflow / process / operations と組んで「合理化する・効率化する」を意味する超頻出動詞です",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q117",
      "family": "f02-p5-117-determiner-other-vs-another-others",
      "number": 117,
      "part": 5,
      "sentence": "Several packaging prototypes met our durability targets, while ------- options required thicker corrugated liners to withstand moisture.",
      "correctKey": "C",
      "skill": "part5.determiner.other-vs-another",
      "skillTag": "Determiner Before Plural Noun (other vs. another/others)",
      "jaSkillTag": "複数名詞を修飾する限定詞 (other と another/others)",
      "evidence": "while ------- options required",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Clause",
          "jaLabel": "主節",
          "text": "Several packaging prototypes met our durability targets,"
        },
        {
          "role": "connector",
          "label": "Contrast Conjunction",
          "jaLabel": "対比接続詞",
          "text": "while"
        },
        {
          "role": "blank",
          "label": "Plural Determiner Slot",
          "jaLabel": "複数用限定詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Plural Countable Noun",
          "jaLabel": "複数可算名詞",
          "text": "options"
        },
        {
          "role": "verb",
          "label": "Clause Predicate",
          "jaLabel": "節の述部",
          "text": "required thicker corrugated liners to withstand moisture."
        }
      ],
      "l1Trap": "Seeing plural \"options\" tricks learners into adding plural \"-s\" to the determiner and choosing \"others\", even though \"others\" is a standalone pronoun that cannot precede a noun.",
      "jaL1Trap": "後ろの複数名詞 options に合わせて複数形の others を選びがちですが、others はそれ自体が名詞（代名詞）なので後ろに名詞を置けません。名詞修飾は常に無変化の other です。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "another",
          "explain": "Wrong: \"Another\" (= an + other) takes a singular countable noun (\"another option\"), not plural \"options\".",
          "jaExplain": "誤り: another は単数可算名詞専用のため、複数形 options の前には置けません。",
          "explainMarks": [
            [
              "\"Another\" (= an + other) takes a singular countable noun (\"another option\")",
              "cue"
            ],
            [
              "not plural \"options\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "another は単数可算名詞専用のため",
              "cue"
            ],
            [
              "複数形 options の前には置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "others",
          "explain": "Wrong: \"Others\" is a standalone pronoun meaning \"other ones\" and cannot directly modify a following noun (\"options\").",
          "jaExplain": "誤り: others は単独で使う代名詞であり、直後に名詞 options を続けることはできません。",
          "explainMarks": [
            [
              "\"Others\" is a standalone pronoun meaning \"other ones\" and cannot directly modify a following noun (\"options\")",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "others は単独で使う代名詞であり",
              "cue"
            ],
            [
              "直後に名詞 options を続けることはできません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "other",
          "explain": "Correct: Determiner \"other\" directly modifies the plural countable noun \"options\" (\"other options\").",
          "jaExplain": "正解: 複数名詞 options を直接修飾して「他の選択肢」を表す限定詞 other が正解です。",
          "explainMarks": [
            [
              "Determiner \"other\" directly modifies the plural countable noun \"options\" (\"other options\")",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数名詞 options を直接修飾して「他の選択肢」を表す限定詞 other が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "one another",
          "explain": "Wrong: Reciprocal pronoun \"one another\" functions as an object (\"help one another\"), never as a subject determiner before a noun.",
          "jaExplain": "誤り: 相互代名詞 one another（お互い）は名詞を修飾する限定詞として使えません。",
          "explainMarks": [
            [
              "Reciprocal pronoun \"one another\" functions as an object (\"help one another\")",
              "cue"
            ],
            [
              "never as a subject determiner before a noun",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "相互代名詞 one another（お互い）は名詞を修飾する限定詞として使えません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.quantifier-determiner",
      "l1TrapMarks": [
        [
          "Seeing plural \"options\" tricks learners into adding plural \"-s\" to the determiner and choosing \"others\"",
          "cue"
        ],
        [
          "\"others\" is a standalone pronoun that cannot precede a noun",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "後ろの複数名詞 options に合わせて複数形の others を選びがちですが",
          "cue"
        ],
        [
          "others はそれ自体が名詞（代名詞）なので後ろに名詞を置けません",
          "trap"
        ]
      ]
    },
    {
      "id": "f02-q118",
      "family": "f02-p5-118-verb-passive-modal-be-inspected",
      "number": 118,
      "part": 5,
      "sentence": "All portable thermal printers returned under warranty must ------- by a certified technician before any refund is issued.",
      "correctKey": "A",
      "skill": "part5.verb.modal-passive-voice",
      "skillTag": "Modal Passive Voice (must be + p.p.)",
      "jaSkillTag": "助動詞を含む受動態 (must be + 過去分詞)",
      "evidence": "All portable thermal printers ... must ------- by a certified technician",
      "chunks": [
        {
          "role": "subject",
          "label": "Non-Agent Subject",
          "jaLabel": "動作を受ける主語",
          "text": "All portable thermal printers returned under warranty"
        },
        {
          "role": "verb",
          "label": "Modal Auxiliary",
          "jaLabel": "助動詞",
          "text": "must"
        },
        {
          "role": "blank",
          "label": "Passive Verb Slot",
          "jaLabel": "受動動詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Agent By-Phrase",
          "jaLabel": "行為者の by 句",
          "text": "by a certified technician"
        },
        {
          "role": "modifier",
          "label": "Time Clause",
          "jaLabel": "時の従属節",
          "text": "before any refund is issued."
        }
      ],
      "l1Trap": "Rushing after modal \"must\" leads to picking bare active \"inspect\", overlooking that printers cannot inspect anything and that the gap has no direct object followed by agent \"by a certified technician\".",
      "jaL1Trap": "助動詞 must を見て反射的に原形 inspect を選びがちですが、主語は「返送されたプリンター」であり、空欄後に目的語がなく by a certified technician が続くため受動態 be inspected が必須です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "be inspected",
          "explain": "Correct: Modal passive \"must be inspected\" matches inanimate subject \"printers\", missing direct object, and agent \"by a certified technician\".",
          "jaExplain": "正解: 「認定技術者によって検査されなければならない」を表す助動詞受動態 be inspected が正解です。",
          "explainMarks": [
            [
              "Modal passive \"must be inspected\" matches inanimate subject \"printers\"",
              "answer"
            ],
            [
              "missing direct object",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「認定技術者によって検査されなければならない」を表す助動詞受動態 be inspected が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "inspect",
          "explain": "Wrong: Active \"must inspect\" requires an animate agent subject and a direct object after the verb.",
          "jaExplain": "誤り: 能動態 inspect ではプリンターが何かを検査する意味になり、目的語も欠落します。",
          "explainMarks": [
            [
              "Active \"must inspect\" requires an animate agent subject and a direct object after the verb",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動態 inspect ではプリンターが何かを検査する意味になり",
              "cue"
            ],
            [
              "目的語も欠落します",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "inspecting",
          "explain": "Wrong: Present participle cannot directly follow modal auxiliary \"must\" without \"be\" and is active in voice.",
          "jaExplain": "誤り: 助動詞 must の直後に -ing 形は置けず、能動の意味にもなってしまいます。",
          "explainMarks": [
            [
              "Present participle cannot directly follow modal auxiliary \"must\" without \"be\" and is active in voice",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "助動詞 must の直後に -ing 形は置けず",
              "cue"
            ],
            [
              "能動の意味にもなってしまいます",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "have inspected",
          "explain": "Wrong: Active perfect infinitive still implies the printers performed the inspection themselves.",
          "jaExplain": "誤り: 能動の完了不定詞 have inspected では主語と行為の関係が逆になります。",
          "explainMarks": [
            [
              "Active perfect infinitive still implies the printers performed the inspection themselves",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動の完了不定詞 have inspected では主語と行為の関係が逆になります",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.active-vs-passive",
      "l1TrapMarks": [
        [
          "Rushing after modal \"must\" leads to picking bare active \"inspect\"",
          "cue"
        ],
        [
          "overlooking that printers cannot inspect anything and that the gap has no direct object followed by agent \"by a certified technician\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "助動詞 must を見て反射的に原形 inspect を選びがちですが",
          "cue"
        ],
        [
          "主語は「返送されたプリンター」であり",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q119",
      "family": "f02-p5-119-wordform-adj-reliable-tools",
      "number": 119,
      "part": 5,
      "sentence": "Fleet mechanics emphasized that investing in ------- diagnostic tools significantly reduces unexpected vehicle downtime.",
      "correctKey": "B",
      "skill": "part5.word-form.adjective-modifying-noun",
      "skillTag": "Adjective Modifying Compound Noun Phrase",
      "jaSkillTag": "名詞句を修飾する形容詞の選択",
      "evidence": "investing in ------- diagnostic tools",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Subject + Verb",
          "jaLabel": "主語＋伝達動詞",
          "text": "Fleet mechanics emphasized that"
        },
        {
          "role": "subject",
          "label": "Gerund Subject Opening",
          "jaLabel": "動名詞主語の開始",
          "text": "investing in"
        },
        {
          "role": "blank",
          "label": "Adjective Slot",
          "jaLabel": "形容詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Noun Phrase Object",
          "jaLabel": "名詞句目的語",
          "text": "diagnostic tools"
        },
        {
          "role": "verb",
          "label": "Clause Predicate",
          "jaLabel": "that節の述部",
          "text": "significantly reduces unexpected vehicle downtime."
        }
      ],
      "l1Trap": "Seeing adjective \"diagnostic\" after the gap can fool readers into selecting adverb \"reliably\" to modify it, but \"diagnostic\" classifies the type of tool (not a gradable quality), so adjective \"reliable\" modifies \"diagnostic tools\".",
      "jaL1Trap": "直後の diagnostic が形容詞に見えるため副詞 reliably を選びがちですが、diagnostic tools（診断ツール）は一体化した分類名詞句なので、全体を修飾する形容詞 reliable が正解です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "rely",
          "explain": "Wrong: Intransitive verb \"rely\" cannot sit inside the prepositional object phrase \"in ___ diagnostic tools\".",
          "jaExplain": "誤り: 動詞 rely は前置詞 in の後ろで名詞句 diagnostic tools を修飾できません。",
          "explainMarks": [
            [
              "Intransitive verb \"rely\" cannot sit inside the prepositional object phrase \"in ___ diagnostic tools\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 rely は前置詞 in の後ろで名詞句 diagnostic tools を修飾できません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "reliable",
          "explain": "Correct: Adjective \"reliable\" modifies the compound noun phrase \"diagnostic tools\" (dependable equipment for fault checking).",
          "jaExplain": "正解: 「信頼性の高い診断ツール (reliable diagnostic tools)」を作る形容詞 reliable が適切です。",
          "explainMarks": [
            [
              "Adjective \"reliable\" modifies the compound noun phrase \"diagnostic tools\" (dependable equipment for fault checking)",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「信頼性の高い診断ツール (reliable diagnostic tools)」を作る形容詞 reliable が適切です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "reliably",
          "explain": "Wrong: Adverb \"reliably\" cannot modify the classifying noun phrase \"diagnostic tools\" (tools are not \"reliably diagnostic\").",
          "jaExplain": "誤り: 副詞 reliably は分類名詞句 diagnostic tools を修飾できず、意味も不自然になります。",
          "explainMarks": [
            [
              "Adverb \"reliably\" cannot modify the classifying noun phrase \"diagnostic tools\" (tools are not \"reliably diagnostic\")",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 reliably は分類名詞句 diagnostic tools を修飾できず",
              "cue"
            ],
            [
              "意味も不自然になります",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "reliability",
          "explain": "Wrong: Abstract noun \"reliability\" does not form a standard modifier before \"diagnostic tools\".",
          "jaExplain": "誤り: 抽象名詞 reliability を diagnostic tools の前に並べることは不自然です。",
          "explainMarks": [
            [
              "Abstract noun \"reliability\" does not form a standard modifier before \"diagnostic tools\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "抽象名詞 reliability を diagnostic tools の前に並べることは不自然です",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-adj-slot",
      "l1TrapMarks": [
        [
          "\"diagnostic\" classifies the type of tool (not a gradable quality)",
          "trap"
        ],
        [
          "adjective \"reliable\" modifies \"diagnostic tools\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "diagnostic tools（診断ツール）は一体化した分類名詞句なので",
          "cue"
        ],
        [
          "全体を修飾する形容詞 reliable が正解です",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q120",
      "family": "f02-p5-120-conjadv-otherwise-semicolon",
      "number": 120,
      "part": 5,
      "sentence": "Exhibitors must submit their electrical load requests to the convention center by May 9; -------, booths will receive only standard lighting outlets.",
      "correctKey": "D",
      "skill": "part5.connector.conjunctive-adverb-otherwise",
      "skillTag": "Conjunctive Adverb After Semicolon (otherwise)",
      "jaSkillTag": "セミコロン後の接続副詞 (otherwise = さもなければ)",
      "evidence": "must submit ... by May 9; -------, booths will receive only standard lighting outlets",
      "chunks": [
        {
          "role": "subject",
          "label": "Requirement Clause",
          "jaLabel": "要件を示す前節",
          "text": "Exhibitors must submit their electrical load requests to the convention center by May 9;"
        },
        {
          "role": "blank",
          "label": "Conjunctive Adverb Slot",
          "jaLabel": "接続副詞スロット",
          "text": "-------,"
        },
        {
          "role": "subject",
          "label": "Consequence Subject",
          "jaLabel": "不履行時の主語",
          "text": "booths"
        },
        {
          "role": "verb",
          "label": "Consequence Predicate",
          "jaLabel": "不履行時の結果",
          "text": "will receive only standard lighting outlets."
        }
      ],
      "l1Trap": "All four options are syntactically valid conjunctive adverbs after a semicolon, so readers who skim past \"must submit ... only standard\" pick \"consequently\" (reversing the cause-effect polarity).",
      "jaL1Trap": "4択すべてがセミコロンの後ろに置ける接続副詞のため、文法だけでなく論理関係の確認が必須です。前節の義務を守らなかった場合の帰結なので「さもなければ」の otherwise を選びます。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "furthermore",
          "explain": "Wrong: \"Furthermore\" adds a parallel supporting point rather than warning of what happens if the deadline is missed.",
          "jaExplain": "誤り: furthermore（さらに）は追加情報を導き、期限不履行時の制限という警告には繋がりません。",
          "explainMarks": [
            [
              "\"Furthermore\" adds a parallel supporting point",
              "cue"
            ],
            [
              "rather than warning of what happens if the deadline is missed",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "furthermore（さらに）は追加情報を導き",
              "cue"
            ],
            [
              "期限不履行時の制限という警告には繋がりません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "consequently",
          "explain": "Wrong: \"Consequently\" would mean submitting the electrical request causes booths to receive only standard outlets (the exact opposite).",
          "jaExplain": "誤り: consequently（その結果）では「申請書を出した結果、通常コンセントしかもらえない」と意味が逆転します。",
          "explainMarks": [
            [
              "\"Consequently\" would mean submitting the electrical request causes booths to receive only standard outlets (the exact opposite)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "consequently（その結果）では「申請書を出した結果、通常コンセントしかもらえない」と意味が逆転します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "meanwhile",
          "explain": "Wrong: \"Meanwhile\" indicates two events happening at the same time rather than a conditional consequence.",
          "jaExplain": "誤り: meanwhile（その一方で）は同時進行を表し、条件不履行の結果を示せません。",
          "explainMarks": [
            [
              "\"Meanwhile\" indicates two events happening at the same time rather than a conditional consequence",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "meanwhile（その一方で）は同時進行を表し",
              "cue"
            ],
            [
              "条件不履行の結果を示せません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "otherwise",
          "explain": "Correct: \"Otherwise\" (= \"if not\") connects the May 9 submission requirement to the fallback limitation of standard lighting outlets only.",
          "jaExplain": "正解: 「さもなければ（申請しない場合）」を表す接続副詞 otherwise が論理的に完全一致します。",
          "explainMarks": [
            [
              "\"Otherwise\" (= \"if not\") connects the May 9 submission requirement to the fallback limitation of standard lighting outlets only",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「さもなければ（申請しない場合）」を表す接続副詞 otherwise が論理的に完全一致します",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.conjunctive-adverb",
      "l1TrapMarks": [
        [
          "All four options are syntactically valid conjunctive adverbs after a semicolon",
          "cue"
        ],
        [
          "readers who skim past \"must submit ..",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "4択すべてがセミコロンの後ろに置ける接続副詞のため",
          "cue"
        ],
        [
          "文法だけでなく論理関係の確認が必須です",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q121",
      "family": "f02-p5-121-vocab-collocation-subject-to",
      "number": 121,
      "part": 5,
      "sentence": "Discounted group fares for international conferences are ------- to seat availability and require a deposit thirty days in advance.",
      "correctKey": "B",
      "skill": "part5.vocabulary.collocation-subject-to",
      "skillTag": "Policy Collocation (be subject to)",
      "jaSkillTag": "規定・条件の頻出コロケーション (be subject to)",
      "evidence": "are ------- to seat availability",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Discounted group fares for international conferences"
        },
        {
          "role": "verb",
          "label": "Linking Verb",
          "jaLabel": "be動詞",
          "text": "are"
        },
        {
          "role": "blank",
          "label": "Adjective Collocation Slot",
          "jaLabel": "形容詞連語スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Prepositional Condition",
          "jaLabel": "条件の前置詞句",
          "text": "to seat availability"
        },
        {
          "role": "verb",
          "label": "Coordinated Predicate",
          "jaLabel": "並列述部",
          "text": "and require a deposit thirty days in advance."
        }
      ],
      "l1Trap": "Thinking of \"subject\" only as a school subject or email subject line hides the core TOEIC legal/travel frame \"be subject to\" (= dependent on / conditional upon), while \"eligible\" requires \"for\" rather than \"to\".",
      "jaL1Trap": "subject を「教科・件名」としてしか覚えていないと選べません。be subject to 〜 は「〜次第である・〜を条件とする」の頻出表現で、for を取る eligible との前置詞の差も決め手です。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "familiar",
          "explain": "Wrong: \"Familiar\" takes \"with\" (for a person knowing something) or \"to\" (meaning recognizable), neither of which fits fare availability.",
          "jaExplain": "誤り: familiar は「よく知っている・馴染みがある」の意味で、割引運賃の空席条件には合いません。",
          "explainMarks": [
            [
              "\"Familiar\" takes \"with\" (for a person knowing something) or \"to\" (meaning recognizable)",
              "cue"
            ],
            [
              "neither of which fits fare availability",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "familiar は「よく知っている・馴染みがある」の意味で",
              "cue"
            ],
            [
              "割引運賃の空席条件には合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "subject",
          "explain": "Correct: Fixed workplace/travel expression \"be subject to seat availability\" meaning contingent upon available seats.",
          "jaExplain": "正解: 「空席状況次第である・空席を条件とする (be subject to seat availability)」の定番表現です。",
          "explainMarks": [
            [
              "Fixed workplace/travel expression \"be subject to seat availability\" meaning contingent upon available seats",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「空席状況次第である・空席を条件とする (be subject to seat availability)」の定番表現です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "capable",
          "explain": "Wrong: \"Capable\" pairs with preposition \"of\" (\"capable of\"), not \"to\", and expresses ability rather than booking conditions.",
          "jaExplain": "誤り: capable は前置詞 of と結びつき「〜する能力がある」を表すため、構文・意味ともに不適です。",
          "explainMarks": [
            [
              "not \"to\"",
              "trap"
            ],
            [
              "expresses ability rather than booking conditions",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "capable は前置詞 of と結びつき「〜する能力がある」を表すため",
              "cue"
            ],
            [
              "構文・意味ともに不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "eligible",
          "explain": "Wrong: \"Eligible\" pairs with preposition \"for\" (\"eligible for a discount\") and denotes qualification, not contingency on seat availability.",
          "jaExplain": "誤り: eligible は前置詞 for を伴って「〜の資格がある」を表すため、直後の to と合いません。",
          "explainMarks": [
            [
              "\"Eligible\" pairs with preposition \"for\" (\"eligible for a discount\") and denotes qualification",
              "cue"
            ],
            [
              "not contingency on seat availability",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "eligible は前置詞 for を伴って「〜の資格がある」を表すため",
              "cue"
            ],
            [
              "直後の to と合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-collocation",
      "l1TrapMarks": [
        [
          "Thinking of \"subject\" only as a school subject or email subject line hides the core TOEIC legal/travel frame \"be subject to\" (= dependent on / conditional upon)",
          "cue"
        ],
        [
          "\"eligible\" requires \"for\" rather than \"to\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "subject を「教科・件名」としてしか覚えていないと選べません",
          "cue"
        ],
        [
          "be subject to 〜 は「〜次第である・〜を条件とする」の頻出表現で",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q122",
      "family": "f02-p5-122-verb-time-clause-present-for-future",
      "number": 122,
      "part": 5,
      "sentence": "Regional bookstores will begin displaying the revised travel atlas once the printing plant ------- the final binding inspection.",
      "correctKey": "C",
      "skill": "part5.verb.time-clause-present-for-future",
      "skillTag": "Time Clause Present Tense for Future Action (once)",
      "jaSkillTag": "時の副詞節における現在形代用 (once + 現在形)",
      "evidence": "will begin displaying ... once the printing plant ------- the final binding inspection",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Clause (Future)",
          "jaLabel": "主節（未来）",
          "text": "Regional bookstores will begin displaying the revised travel atlas"
        },
        {
          "role": "connector",
          "label": "Time Conjunction",
          "jaLabel": "時の接続詞",
          "text": "once"
        },
        {
          "role": "subject",
          "label": "Subordinate Subject",
          "jaLabel": "従属節の単数主語",
          "text": "the printing plant"
        },
        {
          "role": "blank",
          "label": "Simple Present Verb Slot",
          "jaLabel": "現在形動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "the final binding inspection."
        }
      ],
      "l1Trap": "Matching future \"will begin\" in the main clause makes \"will complete\" look symmetrical, but English time clauses introduced by \"once\", \"when\", \"before\", and \"as soon as\" use simple present for future events.",
      "jaL1Trap": "主節の will begin に合わせて will complete を選びがちですが、時・条件の副詞節（once, when, before など）の中では未来のことも現在形 completes で表す鉄則が問われています。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "will complete",
          "explain": "Wrong: Adverbial time clauses introduced by \"once\" do not use \"will\" to express future completion.",
          "jaExplain": "誤り: 時を表す副詞節 once の中では未来を表す will を使えません。",
          "explainMarks": [
            [
              "Adverbial time clauses introduced by \"once\" do not use \"will\" to express future completion",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "時を表す副詞節 once の中では未来を表す will を使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "completed",
          "explain": "Wrong: Simple past tense clashes with the future schedule \"will begin displaying\".",
          "jaExplain": "誤り: 過去形 completed は主節の未来予定 will begin と時制が一致しません。",
          "explainMarks": [
            [
              "Simple past tense clashes with the future schedule \"will begin displaying\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去形 completed は主節の未来予定 will begin と時制が一致しません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "completes",
          "explain": "Correct: Simple present \"completes\" agrees with singular \"the printing plant\" and expresses future completion inside the \"once\" time clause.",
          "jaExplain": "正解: 時の副詞節 once 内で単数主語 the printing plant に一致する現在形 completes が正解です。",
          "explainMarks": [
            [
              "Simple present \"completes\" agrees with singular \"the printing plant\" and expresses future completion inside the \"once\" time clause",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "時の副詞節 once 内で単数主語 the printing plant に一致する現在形 completes が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "completing",
          "explain": "Wrong: Present participle cannot serve as the finite verb after subject \"the printing plant\".",
          "jaExplain": "誤り: 分詞 completing だけでは主語 the printing plant の述語動詞になりません。",
          "explainMarks": [
            [
              "Present participle cannot serve as the finite verb after subject \"the printing plant\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "分詞 completing だけでは主語 the printing plant の述語動詞になりません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.tense-time-clause",
      "l1TrapMarks": [
        [
          "Matching future \"will begin\" in the main clause makes \"will complete\" look symmetrical",
          "cue"
        ],
        [
          "English time clauses introduced by \"once\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "主節の will begin に合わせて will complete を選びがちですが",
          "cue"
        ],
        [
          "時・条件の副詞節（once, when, before など）の中では未来のことも現在形 completes で表す鉄則が問われています",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q123",
      "family": "f02-p5-123-vocab-hr-employee-turnover",
      "number": 123,
      "part": 5,
      "sentence": "After introducing flexible shift scheduling and paid mentoring, the call center lowered annual employee ------- by nearly eighteen percent.",
      "correctKey": "A",
      "skill": "part5.vocabulary.hr-turnover",
      "skillTag": "Workplace HR Noun (employee turnover)",
      "jaSkillTag": "人事・労務の頻出名詞 (employee turnover = 離職率)",
      "evidence": "flexible shift scheduling and paid mentoring ... lowered annual employee ------- by nearly eighteen percent",
      "chunks": [
        {
          "role": "modifier",
          "label": "HR Initiative",
          "jaLabel": "労務改善策",
          "text": "After introducing flexible shift scheduling and paid mentoring,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the call center"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "本動詞",
          "text": "lowered"
        },
        {
          "role": "object",
          "label": "Compound Object Start",
          "jaLabel": "目的語前半",
          "text": "annual employee"
        },
        {
          "role": "blank",
          "label": "HR Noun Slot",
          "jaLabel": "人事名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Reduction Metric",
          "jaLabel": "削減幅",
          "text": "by nearly eighteen percent."
        }
      ],
      "l1Trap": "Compound nouns built from phrasal verbs (\"turnover\", \"handout\", \"outcome\", \"overlook\") are easily confused; in HR contexts, \"employee turnover\" specifically means the rate at which staff leave and are replaced.",
      "jaL1Trap": "句動詞由来の名詞（turnover / handout / outcome 等）は混同しやすい語彙群です。人事文脈の employee turnover は「離職・入れ替わり（率）」を指し、lowered（低下させた）と自然につながります。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "turnover",
          "explain": "Correct: \"Employee turnover\" is the standard HR term for the rate at which workers leave a company and must be replaced.",
          "jaExplain": "正解: 柔軟なシフトとメンター制度で年間「離職率 (employee turnover)」を約18%削減したという文脈に完全一致します。",
          "explainMarks": [
            [
              "\"Employee turnover\" is the standard HR term for the rate at which workers leave a company and must be replaced",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "柔軟なシフトとメンター制度で年間「離職率 (employee turnover)」を約18%削減したという文脈に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "overlook",
          "explain": "Wrong: \"Overlook\" as a verb means to miss or ignore (or as a noun, a scenic viewpoint), not an HR attrition metric.",
          "jaExplain": "誤り: overlook は「見落とす（動詞）・展望所（名詞）」であり、人事業績の指標になりません。",
          "explainMarks": [
            [
              "\"Overlook\" as a verb means to miss or ignore (or as a noun, a scenic viewpoint)",
              "cue"
            ],
            [
              "not an HR attrition metric",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "overlook は「見落とす（動詞）・展望所（名詞）」であり",
              "cue"
            ],
            [
              "人事業績の指標になりません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "handout",
          "explain": "Wrong: \"Handout\" means a printed leaflet distributed at a meeting or charitable aid, unrelated to shift retention.",
          "jaExplain": "誤り: handout は「配布資料」の意味であり、annual employee ___ として不適です。",
          "explainMarks": [
            [
              "\"Handout\" means a printed leaflet distributed at a meeting or charitable aid",
              "cue"
            ],
            [
              "unrelated to shift retention",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "handout は「配布資料」の意味であり",
              "cue"
            ],
            [
              "annual employee ___ として不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "outcome",
          "explain": "Wrong: \"Outcome\" means a final result; a company would not aim to lower \"annual employee outcome\" by improving shifts.",
          "jaExplain": "誤り: outcome（結果・成果）は「従業員の結果を18%下げた」となってしまい、改善施策と矛盾します。",
          "explainMarks": [
            [
              "\"Outcome\" means a final result",
              "cue"
            ],
            [
              "a company would not aim to lower \"annual employee outcome\" by improving shifts",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "outcome（結果・成果）は「従業員の結果を18%下げた」となってしまい",
              "cue"
            ],
            [
              "改善施策と矛盾します",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-noun",
      "l1TrapMarks": [
        [
          "Compound nouns built from phrasal verbs (\"turnover\", \"handout\", \"outcome\", \"overlook\") are easily confused",
          "cue"
        ],
        [
          "\"employee turnover\" specifically means the rate at which staff leave and are replaced",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "句動詞由来の名詞（turnover / handout / outcome 等）は混同しやすい語彙群です",
          "trap"
        ],
        [
          "人事文脈の employee turnover は「離職・入れ替わり（率）」を指し",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q124",
      "family": "f02-p5-124-wordform-reduced-passive-relative-stored",
      "number": 124,
      "part": 5,
      "sentence": "Laboratory samples ------- at temperatures above four degrees Celsius cannot be used for the afternoon potency test.",
      "correctKey": "D",
      "skill": "part5.verb.reduced-passive-relative",
      "skillTag": "Reduced Passive Relative Clause (Post-Modifying p.p.)",
      "jaSkillTag": "名詞を後置修飾する過去分詞 (関係詞節の省略)",
      "evidence": "Laboratory samples ------- at temperatures ... cannot be used",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject Head",
          "jaLabel": "主語の核",
          "text": "Laboratory samples"
        },
        {
          "role": "blank",
          "label": "Past Participle Modifier",
          "jaLabel": "過去分詞後置修飾スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Condition Phrase",
          "jaLabel": "条件句",
          "text": "at temperatures above four degrees Celsius"
        },
        {
          "role": "verb",
          "label": "Main Predicate Verb",
          "jaLabel": "主節の本動詞",
          "text": "cannot be used"
        },
        {
          "role": "modifier",
          "label": "Purpose Phrase",
          "jaLabel": "目的句",
          "text": "for the afternoon potency test."
        }
      ],
      "l1Trap": "Seeing plural subject \"Laboratory samples\" right before the blank makes \"store\" look like the main verb, until you read ahead and spot the true finite predicate \"cannot be used\".",
      "jaL1Trap": "文頭の複数名詞 Laboratory samples の直後にあるため動詞原形 store を本動詞と誤認しがちですが、後半に本動詞 cannot be used があるため、空欄は「保管された」を表す過去分詞 stored です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "store",
          "explain": "Wrong: Finite verb \"store\" collides with the main verb \"cannot be used\" and makes samples actively store something.",
          "jaExplain": "誤り: 定動詞 store を置くと後半の本動詞 cannot be used と動詞が重複し、能動の意味も誤りです。",
          "explainMarks": [
            [
              "Finite verb \"store\" collides with the main verb \"cannot be used\" and makes samples actively store something",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "定動詞 store を置くと後半の本動詞 cannot be used と動詞が重複し",
              "cue"
            ],
            [
              "能動の意味も誤りです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "storing",
          "explain": "Wrong: Active participle \"storing\" requires a direct object and implies the samples themselves are storing something.",
          "jaExplain": "誤り: 現在分詞 storing は能動の意味になり、後ろに目的語もありません。",
          "explainMarks": [
            [
              "Active participle \"storing\" requires a direct object and implies the samples themselves are storing something",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在分詞 storing は能動の意味になり",
              "cue"
            ],
            [
              "後ろに目的語もありません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "storage",
          "explain": "Wrong: Noun \"storage\" creates an ungrammatical double-noun string before \"at temperatures\".",
          "jaExplain": "誤り: 名詞 storage は at temperatures 以下に繋げて samples を修飾できません。",
          "explainMarks": [
            [
              "Noun \"storage\" creates an ungrammatical double-noun string before \"at temperatures\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 storage は at temperatures 以下に繋げて samples を修飾できません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "stored",
          "explain": "Correct: Past participle shortening \"which are stored\", passively modifying \"Laboratory samples\" ahead of main verb \"cannot be used\".",
          "jaExplain": "正解: which are stored の省略形として「摂氏4度超で保管されたサンプル」を作る過去分詞 stored が正解です。",
          "explainMarks": [
            [
              "Past participle shortening \"which are stored\"",
              "answer"
            ],
            [
              "passively modifying \"Laboratory samples\" ahead of main verb \"cannot be used\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "which are stored の省略形として「摂氏4度超で保管されたサンプル」を作る過去分詞 stored が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.reduced-relative-clause",
      "l1TrapMarks": [
        [
          "Seeing plural subject \"Laboratory samples\" right before the blank makes \"store\" look like the main verb",
          "cue"
        ],
        [
          "until you read ahead and spot the true finite predicate \"cannot be used\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "文頭の複数名詞 Laboratory samples の直後にあるため",
          "cue"
        ],
        [
          "動詞原形 store を本動詞と誤認しがちですが",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q125",
      "family": "f02-p5-125-prep-duration-within-of",
      "number": 125,
      "part": 5,
      "sentence": "Clients who cancel an equipment rental reservation ------- forty-eight hours of the scheduled pickup time incur a twenty-percent handling fee.",
      "correctKey": "C",
      "skill": "part5.preposition.within-duration",
      "skillTag": "Preposition of Time Window (within ... of)",
      "jaSkillTag": "時間枠を表す前置詞 (within + 期間 + of)",
      "evidence": "cancel ... ------- forty-eight hours of the scheduled pickup time",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject + Relative Clause",
          "jaLabel": "主語＋関係詞節",
          "text": "Clients who cancel an equipment rental reservation"
        },
        {
          "role": "blank",
          "label": "Time-Window Preposition",
          "jaLabel": "時間枠の前置詞",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Time Span Frame",
          "jaLabel": "基準時刻からの期間",
          "text": "forty-eight hours of the scheduled pickup time"
        },
        {
          "role": "verb",
          "label": "Main Verb + Object",
          "jaLabel": "主節の動詞＋目的語",
          "text": "incur a twenty-percent handling fee."
        }
      ],
      "l1Trap": "Learners sometimes pick \"until\" for cancellation rules, forgetting that \"until\" cannot pair with a duration + \"of [event]\" (\"within 48 hours of pickup\").",
      "jaL1Trap": "キャンセル規定の文脈で until を選びがちですが、「受取予定時刻の48時間以内に」という期間枠は within + 期間 + of ... の固定フレームで表します。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "while",
          "explain": "Wrong: Subordinating conjunction \"while\" requires a clause or participial phrase, not a time-span noun phrase.",
          "jaExplain": "誤り: 接続詞 while の後ろには節（または分詞句）が必要で、名詞句 forty-eight hours of ... だけを続けることはできません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"while\" requires a clause or participial phrase",
              "cue"
            ],
            [
              "not a time-span noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 while の後ろには節（または分詞句）が必要で",
              "cue"
            ],
            [
              "名詞句 forty-eight hours of ... だけを続けることはできません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "unless",
          "explain": "Wrong: Conditional conjunction \"unless\" requires a finite clause (subject + verb) and cannot precede a noun phrase.",
          "jaExplain": "誤り: 接続詞 unless の後ろには「主語＋動詞」の節が必要です。",
          "explainMarks": [
            [
              "Conditional conjunction \"unless\" requires a finite clause (subject + verb) and cannot precede a noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 unless の後ろには「主語＋動詞」の節が必要です",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "within",
          "explain": "Correct: Preposition \"within\" completes the standard policy frame \"within [duration] of [scheduled time]\".",
          "jaExplain": "正解: 「予定時刻の48時間以内に」を表す前置詞 within が語法・意味ともに完全一致します。",
          "explainMarks": [
            [
              "Preposition \"within\" completes the standard policy frame \"within [duration] of [scheduled time]\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「予定時刻の48時間以内に」を表す前置詞 within が語法・意味ともに完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "until",
          "explain": "Wrong: \"Until\" takes a specific end point (\"until Friday\"), not a distance interval like \"forty-eight hours of the scheduled pickup time\".",
          "jaExplain": "誤り: until は終了時点を表し、forty-eight hours of ... のような期間幅には接続できません。",
          "explainMarks": [
            [
              "\"Until\" takes a specific end point (\"until Friday\")",
              "cue"
            ],
            [
              "not a distance interval like \"forty-eight hours of the scheduled pickup time\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "until は終了時点を表し",
              "cue"
            ],
            [
              "forty-eight hours of ... のような期間幅には接続できません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.deadline-time-preps",
      "l1TrapId": "l1.prep-ditransitive-mismatch",
      "l1TrapMarks": [
        [
          "Learners sometimes pick \"until\" for cancellation rules",
          "cue"
        ],
        [
          "forgetting that \"until\" cannot pair with a duration + \"of [event]\" (\"within 48 hours of pickup\")",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "キャンセル規定の文脈で until を選びがちですが",
          "cue"
        ],
        [
          "「受取予定時刻の48時間以内に」という期間枠は within + 期間 + of ... の固定フレームで表します",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q126",
      "family": "f02-p5-126-comparative-intensifier-much-more",
      "number": 126,
      "part": 5,
      "sentence": "With the updated routing algorithm installed, the courier app now predicts urban arrival times ------- more accurately than the previous release.",
      "correctKey": "B",
      "skill": "part5.comparative.intensifier-much",
      "skillTag": "Comparative Intensifier (much vs. very/many)",
      "jaSkillTag": "比較級を強める副詞 (much と very/many の識別)",
      "evidence": "------- more accurately than the previous release",
      "chunks": [
        {
          "role": "modifier",
          "label": "Opening Condition",
          "jaLabel": "付帯状況句",
          "text": "With the updated routing algorithm installed,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the courier app"
        },
        {
          "role": "verb",
          "label": "Main Verb + Object",
          "jaLabel": "本動詞＋目的語",
          "text": "now predicts urban arrival times"
        },
        {
          "role": "blank",
          "label": "Comparative Intensifier",
          "jaLabel": "比較級強調スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Comparative Adverb + Target",
          "jaLabel": "比較級副詞＋比較対象",
          "text": "more accurately than the previous release."
        }
      ],
      "l1Trap": "Japanese \"totemo\" translates to \"very\", causing learners to write \"very more accurately\". In English, comparatives (\"more accurately\", \"faster\") must be emphasized with \"much\", \"far\", or \"even\", never \"very\".",
      "jaL1Trap": "「ずっと・非常に正確に」の感覚で very more accurately を選ぶのが典型的な誤答です。比較級を強める副詞は much / far / even であり、原級用の very は使えません。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "very",
          "explain": "Wrong: \"Very\" intensifies base-form adjectives and adverbs (\"very accurately\"), never comparatives like \"more accurately\".",
          "jaExplain": "誤り: very は原級を強める副詞であり、比較級 more accurately の直前には置けません。",
          "explainMarks": [
            [
              "\"Very\" intensifies base-form adjectives and adverbs (\"very accurately\")",
              "cue"
            ],
            [
              "never comparatives like \"more accurately\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "very は原級を強める副詞であり",
              "cue"
            ],
            [
              "比較級 more accurately の直前には置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "much",
          "explain": "Correct: Degree adverb \"much\" properly intensifies comparative adverb \"more accurately\" (\"much more accurately than\").",
          "jaExplain": "正解: 比較級 more accurately を「はるかに」と強める副詞 much が正解です。",
          "explainMarks": [
            [
              "Degree adverb \"much\" properly intensifies comparative adverb \"more accurately\" (\"much more accurately than\")",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "比較級 more accurately を「はるかに」と強める副詞 much が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "many",
          "explain": "Wrong: \"Many\" modifies plural countable nouns (\"many deliveries\"), not a comparative adverb.",
          "jaExplain": "誤り: many は可算複数名詞を修飾する語であり、比較級副詞を強調できません。",
          "explainMarks": [
            [
              "\"Many\" modifies plural countable nouns (\"many deliveries\")",
              "cue"
            ],
            [
              "not a comparative adverb",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "many は可算複数名詞を修飾する語であり",
              "cue"
            ],
            [
              "比較級副詞を強調できません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "most",
          "explain": "Wrong: Superlative marker \"most\" cannot stack directly before comparative \"more accurately than\".",
          "jaExplain": "誤り: 最上級の most を比較級 more accurately の前に重ねることは文法的に誤りです。",
          "explainMarks": [
            [
              "Superlative marker \"most\" cannot stack directly before comparative \"more accurately than\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "最上級の most を比較級 more accurately の前に重ねることは文法的に誤りです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.comparative-superlative",
      "l1TrapMarks": [
        [
          "Japanese \"totemo\" translates to \"very\"",
          "cue"
        ],
        [
          "never \"very\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "比較級を強める副詞は much / far / even であり",
          "cue"
        ],
        [
          "原級用の very は使えません",
          "trap"
        ]
      ]
    },
    {
      "id": "f02-q127",
      "family": "f02-p5-127-verb-present-perfect-over-past-years",
      "number": 127,
      "part": 5,
      "sentence": "Over the past five years, Sunridge Textiles ------- its recycled-fiber product line to serve apparel makers in fourteen countries.",
      "correctKey": "D",
      "skill": "part5.verb.present-perfect-duration",
      "skillTag": "Present Perfect With Duration Up to Present",
      "jaSkillTag": "現在まで続く期間と現在完了形 (Over the past...)",
      "evidence": "Over the past five years, Sunridge Textiles -------",
      "chunks": [
        {
          "role": "modifier",
          "label": "Present-Connected Span",
          "jaLabel": "現在まで続く期間表現",
          "text": "Over the past five years,"
        },
        {
          "role": "subject",
          "label": "Singular Company Subject",
          "jaLabel": "単数企業主語",
          "text": "Sunridge Textiles"
        },
        {
          "role": "blank",
          "label": "Present Perfect Slot",
          "jaLabel": "現在完了動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "its recycled-fiber product line"
        },
        {
          "role": "modifier",
          "label": "Purpose Result",
          "jaLabel": "目的・到達範囲",
          "text": "to serve apparel makers in fourteen countries."
        }
      ],
      "l1Trap": "Seeing the word \"past\" inside \"Over the past five years\" tricks readers into choosing past perfect \"had expanded\", even though \"Over the past X years\" anchors a span stretching up to the present moment.",
      "jaL1Trap": "Over the past five years の past に引かれて過去完了 had expanded を選びがちですが、「過去5年間にかけて（現在まで）」という継続・達成期間は現在完了形 has expanded が定石です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "expands",
          "explain": "Wrong: Simple present indicates a routine fact rather than cumulative growth over the past five years.",
          "jaExplain": "誤り: 現在形 expands は恒常的な習慣を表し、過去5年間の拡大実績には合いません。",
          "explainMarks": [
            [
              "Simple present indicates a routine fact rather than cumulative growth over the past five years",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在形 expands は恒常的な習慣を表し",
              "cue"
            ],
            [
              "過去5年間の拡大実績には合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "is expanding",
          "explain": "Wrong: Present progressive focuses on a current temporary action rather than a cumulative five-year expansion up to the present.",
          "jaExplain": "誤り: 現在進行形は今の瞬間の一時的動作を表し、Over the past five years と不整合です。",
          "explainMarks": [
            [
              "Present progressive focuses on a current temporary action",
              "cue"
            ],
            [
              "rather than a cumulative five-year expansion up to the present",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在進行形は今の瞬間の一時的動作を表し",
              "cue"
            ],
            [
              "Over the past five years と不整合です",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "had expanded",
          "explain": "Wrong: Past perfect requires an explicit earlier past reference point, which is absent from this sentence.",
          "jaExplain": "誤り: 過去完了形には基準となる過去の時点が必要ですが、本問は現在までの期間を示しています。",
          "explainMarks": [
            [
              "Past perfect requires an explicit earlier past reference point",
              "cue"
            ],
            [
              "which is absent from this sentence",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去完了形には基準となる過去の時点が必要ですが",
              "cue"
            ],
            [
              "本問は現在までの期間を示しています",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "has expanded",
          "explain": "Correct: Present perfect \"has expanded\" matches both singular company subject \"Sunridge Textiles\" and the duration marker \"Over the past five years\".",
          "jaExplain": "正解: 過去から現在までの実績を表す Over the past five years と単数企業主語に一致する has expanded が正解です。",
          "explainMarks": [
            [
              "Present perfect \"has expanded\" matches both singular company subject \"Sunridge Textiles\" and the duration marker \"Over the past five years\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去から現在までの実績を表す Over the past five years と単数企業主語に一致する has expanded が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.tense-perfect-aspect",
      "l1TrapMarks": [
        [
          "Seeing the word \"past\" inside \"Over the past five years\" tricks readers into choosing past perfect \"had expanded\"",
          "cue"
        ],
        [
          "\"Over the past X years\" anchors a span stretching up to the present moment",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "Over the past five years の past に引かれて過去完了 had expanded を選びがちですが",
          "cue"
        ],
        [
          "「過去5年間にかけて（現在まで）」という継続・達成期間は現在完了形 has expanded が定石です",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q128",
      "family": "f02-p5-128-vocab-collocation-reserves-the-right",
      "number": 128,
      "part": 5,
      "sentence": "The museum ------- the right to adjust gallery admission hours during private evening fundraising events.",
      "correctKey": "A",
      "skill": "part5.vocabulary.polysemy-reserve-right",
      "skillTag": "Formal Policy Collocation (reserve the right to)",
      "jaSkillTag": "規定文の頻出コロケーション (reserve the right to)",
      "evidence": "The museum ------- the right to adjust gallery admission hours",
      "chunks": [
        {
          "role": "subject",
          "label": "Institution Subject",
          "jaLabel": "組織主語",
          "text": "The museum"
        },
        {
          "role": "blank",
          "label": "Policy Verb Slot",
          "jaLabel": "規定動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Fixed Phrase Object",
          "jaLabel": "定型目的語",
          "text": "the right to adjust gallery admission hours"
        },
        {
          "role": "modifier",
          "label": "Condition Time Frame",
          "jaLabel": "適用状況",
          "text": "during private evening fundraising events."
        }
      ],
      "l1Trap": "Learners who know \"reserve\" only as \"book a hotel room or restaurant table\" pass over it and pick \"preserves\" or \"deserves\", missing the universal terms-and-conditions idiom \"reserve the right to\".",
      "jaL1Trap": "reserve を「ホテルや席を予約する」の意味だけで覚えていると、preserves（保護する）等に迷いがちです。規約文の reserve the right to V（〜する権利を留保する）はTOEIC最重要表現の一つです。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "reserves",
          "explain": "Correct: Standard legal and policy collocation \"reserves the right to [verb]\", meaning retains the authority to make changes.",
          "jaExplain": "正解: 「（変更する）権利を留保する (reserves the right to)」が公式規約・案内文の定番表現です。",
          "explainMarks": [
            [
              "Standard legal and policy collocation \"reserves the right to [verb]\"",
              "answer"
            ],
            [
              "meaning retains the authority to make changes",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（変更する）権利を留保する (reserves the right to)」が公式規約・案内文の定番表現です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "observes",
          "explain": "Wrong: \"Observes\" means to watch or comply with a rule/holiday (\"observe safety rules\"), not to retain legal authority.",
          "jaExplain": "誤り: observe は「観察する・規則を守る」の意味で、the right to と結びつきません。",
          "explainMarks": [
            [
              "\"Observes\" means to watch or comply with a rule/holiday (\"observe safety rules\")",
              "cue"
            ],
            [
              "not to retain legal authority",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "observe は「観察する・規則を守る」の意味で",
              "cue"
            ],
            [
              "the right to と結びつきません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "deserves",
          "explain": "Wrong: \"Deserves\" means to merit something through effort or behavior, which is unidiomatic in a formal terms notice.",
          "jaExplain": "誤り: deserve は「〜に値する」の意味で、公式な権利留保の規定文には不適です。",
          "explainMarks": [
            [
              "\"Deserves\" means to merit something through effort or behavior",
              "cue"
            ],
            [
              "which is unidiomatic in a formal terms notice",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "deserve は「〜に値する」の意味で",
              "cue"
            ],
            [
              "公式な権利留保の規定文には不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "preserves",
          "explain": "Wrong: \"Preserves\" means to protect artworks or food from decay, not to hold the right to modify operating hours.",
          "jaExplain": "誤り: preserve は「（美術品や環境を）保存・保護する」の意味で、権利留保の連語になりません。",
          "explainMarks": [
            [
              "\"Preserves\" means to protect artworks or food from decay",
              "cue"
            ],
            [
              "not to hold the right to modify operating hours",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "preserve は「（美術品や環境を）保存・保護する」の意味で",
              "cue"
            ],
            [
              "権利留保の連語になりません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-collocation",
      "l1TrapMarks": [
        [
          "Learners who know \"reserve\" only as \"book a hotel room or restaurant table\" pass over it and pick \"preserves\" or \"deserves\"",
          "cue"
        ],
        [
          "missing the universal terms-and-conditions idiom \"reserve the right to\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "reserve を「ホテルや席を予約する」の意味だけで覚えていると",
          "cue"
        ],
        [
          "preserves（保護する）等に迷いがちです",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q129",
      "family": "f02-p5-129-wordform-person-noun-recipient",
      "number": 129,
      "part": 5,
      "sentence": "Each scholarship ------- must attend the orientation luncheon at Calderon Hall on August 18 to collect the official award certificate.",
      "correctKey": "C",
      "skill": "part5.word-form.person-noun-vs-abstract",
      "skillTag": "Person Noun vs. Abstract Noun (recipient vs. reception)",
      "jaSkillTag": "人名詞と抽象名詞の識別 (recipient と reception)",
      "evidence": "Each scholarship ------- must attend the orientation luncheon",
      "chunks": [
        {
          "role": "subject",
          "label": "Determiner + Classifier",
          "jaLabel": "限定詞＋分類名詞",
          "text": "Each scholarship"
        },
        {
          "role": "blank",
          "label": "Person Noun Slot",
          "jaLabel": "人名詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Human Action Predicate",
          "jaLabel": "人主語を要する述部",
          "text": "must attend the orientation luncheon at Calderon Hall on August 18"
        },
        {
          "role": "modifier",
          "label": "Purpose Infinitive",
          "jaLabel": "目的不定詞",
          "text": "to collect the official award certificate."
        }
      ],
      "l1Trap": "When two nouns appear in the choices (\"reception\" and \"recipient\"), checking part of speech alone is insufficient; verify the verb \"must attend ... to collect\", which requires a person noun.",
      "jaL1Trap": "名詞が2つ（reception と recipient）並ぶ頻出パターンです。動詞 must attend（出席する）と to collect（受け取る）の主語になれるのは人を表す名詞 recipient だけです。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "receive",
          "explain": "Wrong: Verb \"receive\" cannot act as the head noun after \"Each scholarship\".",
          "jaExplain": "誤り: 動詞 receive は Each scholarship の後ろで主語名詞になれません。",
          "explainMarks": [
            [
              "Verb \"receive\" cannot act as the head noun after \"Each scholarship\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 receive は Each scholarship の後ろで主語名詞になれません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "reception",
          "explain": "Wrong: \"Reception\" denotes a welcome event or front desk, not a person who attends a luncheon to collect a certificate.",
          "jaExplain": "誤り: reception は「歓迎会・受付」であり、昼食会に出席して証書を受け取る人物ではありません。",
          "explainMarks": [
            [
              "\"Reception\" denotes a welcome event or front desk",
              "cue"
            ],
            [
              "not a person who attends a luncheon to collect a certificate",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "reception は「歓迎会・受付」であり",
              "cue"
            ],
            [
              "昼食会に出席して証書を受け取る人物ではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "recipient",
          "explain": "Correct: Singular person noun \"recipient\" fits \"Each scholarship recipient\" as the agent who attends the luncheon and collects the award.",
          "jaExplain": "正解: 奨学金の「受給者（人）」を指す単数名詞 recipient が Each と attend に完全一致します。",
          "explainMarks": [
            [
              "Singular person noun \"recipient\" fits \"Each scholarship recipient\" as the agent who attends the luncheon and collects the award",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "奨学金の「受給者（人）」を指す単数名詞 recipient が Each と attend に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "receptive",
          "explain": "Wrong: Adjective meaning \"open to new ideas\" cannot fill the subject noun slot before \"must attend\".",
          "jaExplain": "誤り: 形容詞 receptive（受容的な）は主語の中心名詞になれません。",
          "explainMarks": [
            [
              "Adjective meaning \"open to new ideas\" cannot fill the subject noun slot before \"must attend\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 receptive（受容的な）は主語の中心名詞になれません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-noun-slot",
      "l1TrapMarks": [
        [
          "When two nouns appear in the choices (\"reception\" and \"recipient\")",
          "cue"
        ],
        [
          "checking part of speech alone is insufficient",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "名詞が2つ（reception と recipient）並ぶ頻出パターンです",
          "cue"
        ],
        [
          "動詞 must attend（出席する）と to collect（受け取る）の主語になれるのは人を表す名詞 recipient だけです",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q130",
      "family": "f02-p5-130-conj-contrast-whereas-mid",
      "number": 130,
      "part": 5,
      "sentence": "The downtown showroom closes at 6:00 P.M. on weekdays, ------- the airport kiosk remains open until the final evening flight departs.",
      "correctKey": "B",
      "skill": "part5.connector.contrast-whereas",
      "skillTag": "Contrastive Conjunction (whereas vs. conjunctive adverb/prep)",
      "jaSkillTag": "対比の接続詞 (whereas と前置詞・接続副詞の識別)",
      "evidence": "closes at 6:00 P.M. on weekdays, ------- the airport kiosk remains open until the final evening flight departs",
      "chunks": [
        {
          "role": "subject",
          "label": "First Clause (S+V)",
          "jaLabel": "第1節（主語＋動詞）",
          "text": "The downtown showroom closes at 6:00 P.M. on weekdays,"
        },
        {
          "role": "blank",
          "label": "Contrast Conjunction Slot",
          "jaLabel": "対比接続詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Contrasting Clause (S+V)",
          "jaLabel": "対比される第2節",
          "text": "the airport kiosk remains open until the final evening flight departs."
        }
      ],
      "l1Trap": "Because a comma separates the two finite clauses, you must choose a true conjunction (\"whereas\"), not a conjunctive adverb (\"therefore\") or preposition (\"despite\", \"besides\").",
      "jaL1Trap": "2つの完全な節がコンマだけで結ばれているため、接続詞 whereas が必須です。接続副詞 therefore はコンマだけでは2節を繋げず、前置詞 despite / besides も節を導けません。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "despite",
          "explain": "Wrong: Preposition \"despite\" takes a noun phrase only and cannot join two finite clauses.",
          "jaExplain": "誤り: 前置詞 despite は後ろに主語＋動詞の節を置けません。",
          "explainMarks": [
            [
              "Preposition \"despite\" takes a noun phrase only and cannot join two finite clauses",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 despite は後ろに主語＋動詞の節を置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "whereas",
          "explain": "Correct: Subordinating conjunction \"whereas\" directly contrasts the downtown showroom's 6:00 P.M. closing with the airport kiosk's late hours.",
          "jaExplain": "正解: 「〜である一方で」と2つの節の営業時間を対比する接続詞 whereas が文法・意味ともに正解です。",
          "explainMarks": [
            [
              "Subordinating conjunction \"whereas\" directly contrasts the downtown showroom's 6:00 P.M. closing with the airport kiosk's late hours",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「〜である一方で」と2つの節の営業時間を対比する接続詞 whereas が文法・意味ともに正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "therefore",
          "explain": "Wrong: Conjunctive adverb \"therefore\" cannot join two independent clauses with only a comma, and it signals cause-result rather than contrast.",
          "jaExplain": "誤り: 接続副詞 therefore はコンマだけで2節を繋げず、「したがって」という因果関係も文脈と矛盾します。",
          "explainMarks": [
            [
              "Conjunctive adverb \"therefore\" cannot join two independent clauses with only a comma",
              "trap"
            ],
            [
              "it signals cause-result rather than contrast",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続副詞 therefore はコンマだけで2節を繋げず",
              "cue"
            ],
            [
              "「したがって」という因果関係も文脈と矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "besides",
          "explain": "Wrong: \"Besides\" functions as a preposition or additive adverb (\"in addition\"), not a contrastive conjunction linking two clauses.",
          "jaExplain": "誤り: besides（〜に加えて）は対比の接続詞として2つの節を繋ぐ働きを持ちません。",
          "explainMarks": [
            [
              "\"Besides\" functions as a preposition or additive adverb (\"in addition\")",
              "cue"
            ],
            [
              "not a contrastive conjunction linking two clauses",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "besides（〜に加えて）は対比の接続詞として2つの節を繋ぐ働きを持ちません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.prep-vs-conj",
      "l1TrapMarks": [
        [
          "a comma separates the two finite clauses",
          "cue"
        ],
        [
          "not a conjunctive adverb (\"therefore\") or preposition (\"despite\", \"besides\")",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "2つの完全な節がコンマだけで結ばれているため",
          "cue"
        ],
        [
          "接続詞 whereas が必須です",
          "cue"
        ]
      ]
    }
  ],
  "part6": [
    {
      "id": "f02-p6-01",
      "family": "f02-p6-01-email-elmwood-installation",
      "part": 6,
      "range": [
        131,
        134
      ],
      "doc": {
        "docType": "E-MAIL",
        "title": "Installation Schedule for Breakroom Coffee Service",
        "meta": [
          [
            "To",
            "Koji Murakami, Facilities Coordinator, Silverton Design Group"
          ],
          [
            "From",
            "Rachel Bennett, Account Services, Elmwood Coffee Co."
          ],
          [
            "Date",
            "March 12"
          ],
          [
            "Subject",
            "Installation Schedule for Breakroom Coffee Service"
          ]
        ],
        "paragraphs": [
          [
            "Dear Mr. Murakami, Thank you for selecting Elmwood Coffee Co. as the coffee partner for your ninth-floor staff lounge. We are pleased to confirm that our technician ",
            {
              "blank": 131
            },
            " your commercial espresso brewer and dual water-filtration unit on Tuesday, March 18, between 8:30 A.M. and 10:30 A.M."
          ],
          [
            {
              "cohesion": "backward",
              "text": "Please ensure that the counter space beside the filtered water line is cleared prior to our technician's arrival so the electrical and plumbing hookups can proceed without delay."
            },
            " ",
            {
              "blank": 132
            },
            " ",
            {
              "cohesion": "forward",
              "text": "During that twenty-minute walkthrough, he will show your staff how to run the automatic evening rinse cycle and replace the water filter cartridge."
            }
          ],
          [
            "Your initial weekly shipment of whole-bean espresso and decaf blends is scheduled to arrive on the same morning. Each five-pound bag is sealed in a foil-lined valve pouch to preserve peak ",
            {
              "blank": 133
            },
            " throughout the workweek."
          ],
          [
            "You may adjust your standing bean order online at any time at no extra charge; ",
            {
              "blank": 134
            },
            ", changes must be submitted at least two business days before your regular Tuesday roast date. Please reply to this message if you have any access requirements for the building loading dock. Best regards, Rachel Bennett"
          ]
        ]
      },
      "blanks": [
        {
          "id": "f02-q131",
          "family": "f02-p6-q131-tense-date-anchor-will-install",
          "number": 131,
          "skill": "part6.tense.date-header-future",
          "skillTag": "Cross-Header Future Tense (Date: March 12 -> March 18)",
          "jaSkillTag": "メール日付と予定日の照合による未来時制",
          "evidence": "Date: March 12 ... on Tuesday, March 18, between 8:30 A.M. and 10:30 A.M.",
          "isInsertion": false,
          "correctKey": "C",
          "cohesionNote": "The e-mail header date is March 12 and the scheduled installation is six days later on Tuesday, March 18, requiring future tense \"will install\".",
          "jaCohesionNote": "送信日が3月12日、設置予定日が3月18日（6日後）であるため、未来を表す will install が必須です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "installed",
              "explain": "Wrong: Simple past conflicts with the March 12 header date and the upcoming March 18 appointment.",
              "jaExplain": "誤り: 送信日（3月12日）より後の3月18日の予定なので、過去形 installed は矛盾します。",
              "explainMarks": [
                [
                  "Simple past conflicts with the March 12 header date and the upcoming March 18 appointment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "送信日（3月12日）より後の3月18日の予定なので",
                  "cue"
                ],
                [
                  "過去形 installed は矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "has installed",
              "explain": "Wrong: Present perfect indicates the installation is already finished, contradicting the upcoming March 18 slot.",
              "jaExplain": "誤り: 現在完了形ではすでに設置完了している意味になり、今後の設置確認と合いません。",
              "explainMarks": [
                [
                  "Present perfect indicates the installation is already finished",
                  "cue"
                ],
                [
                  "contradicting the upcoming March 18 slot",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在完了形ではすでに設置完了している意味になり",
                  "cue"
                ],
                [
                  "今後の設置確認と合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "will install",
              "explain": "Correct: Future tense matches the March 12 e-mail date confirming an upcoming installation on Tuesday, March 18.",
              "jaExplain": "正解: 3月12日時点で18日の設置予定を確定する未来形 will install が時制的に完全一致します。",
              "explainMarks": [
                [
                  "Future tense matches the March 12 e-mail date confirming an upcoming installation on Tuesday",
                  "answer"
                ],
                [
                  "March 18.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月12日時点で18日の設置予定を確定する未来形 will install が時制的に完全一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "was installing",
              "explain": "Wrong: Past progressive describes an in-progress past action and clashes with the future March 18 schedule.",
              "jaExplain": "誤り: 過去進行形は未来の日時指定 on Tuesday, March 18 と両立しません。",
              "explainMarks": [
                [
                  "Past progressive describes an in-progress past action and clashes with the future March 18 schedule",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去進行形は未来の日時指定 on Tuesday, March 18 と両立しません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.cross-sentence-tense",
          "cohesionNoteMarks": [
            [
              "The e-mail header date is March 12 and the scheduled installation is six days later on Tuesday",
              "answer"
            ],
            [
              "requiring future tense \"will install\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "送信日が3月12日",
              "answer"
            ],
            [
              "設置予定日が3月18日（6日後）であるため",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q132",
          "family": "f02-p6-q132-insertion-hands-on-training-walkthrough",
          "number": 132,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: electrical and plumbing hookups can proceed without delay | Forward: During that twenty-minute walkthrough, he will show your staff",
          "isInsertion": true,
          "correctKey": "B",
          "cohesionNote": "Backward anchor = electrical and plumbing hookups; Forward anchor = \"During that twenty-minute walkthrough, he will show your staff...\". Only Option B follows the hookup with a brief hands-on training session led by the specialist, directly supplying the referent for \"that twenty-minute walkthrough\".",
          "jaCohesionNote": "直前文の「電気・配管接続の完了」を受け、直後文の \"During that twenty-minute walkthrough, he will show your staff...\" の指示対象となる「担当者による短時間の実地トレーニング」を導入するのは B のみです。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Our flagship cafe on Elm Street recently introduced a seasonal cold-brew menu.",
              "explain": "Wrong: Retail cafe promotions are unrelated to the office installation and provide no referent for \"that twenty-minute walkthrough\".",
              "jaExplain": "誤り: 直営カフェの新メニュー情報はオフィス設置作業と無関係で、直後の that twenty-minute walkthrough に繋がりません。",
              "explainMarks": [
                [
                  "Retail cafe promotions are unrelated to the office installation and provide no referent for \"that twenty-minute walkthrough\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直営カフェの新メニュー情報はオフィス設置作業と無関係で",
                  "trap"
                ],
                [
                  "直後の that twenty-minute walkthrough に繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Immediately after testing the pressure gauges, our specialist will conduct a brief hands-on training session for your team.",
              "explain": "Correct: Advances directly from completing the hookups (backward) and introduces the training session picked up by \"that twenty-minute walkthrough\" (forward).",
              "jaExplain": "正解: 接続後の圧力点検から連続して「短時間の実地トレーニング」を案内しており、直後文の that twenty-minute walkthrough と完璧に結合します。",
              "explainMarks": [
                [
                  "Advances directly from completing the hookups (backward) and introduces the training session picked up by \"that twenty-minute walkthrough\" (forward)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "接続後の圧力点検から連続して「短時間の実地トレーニング」を案内しており",
                  "answer"
                ],
                [
                  "直後文の that twenty-minute walkthrough と完璧に結合します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "However, Silverton Design Group decided to postpone the lounge renovation until late autumn.",
              "explain": "Wrong: Contradicts the confirmed March 18 installation and fails to explain what \"that twenty-minute walkthrough\" refers to.",
              "jaExplain": "誤り: 3月18日に設置確定という第1段落の内容と矛盾し、直後の操作説明とも繋がりません。",
              "explainMarks": [
                [
                  "Contradicts the confirmed March 18 installation and fails to explain what \"that twenty-minute walkthrough\" refers to",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月18日に設置確定という第1段落の内容と矛盾し",
                  "trap"
                ],
                [
                  "直後の操作説明とも繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "All invoices from last quarter have already been paid in full via bank transfer.",
              "explain": "Wrong: Past billing settlement breaks topic continuity with physical setup and does not anchor the upcoming walkthrough.",
              "jaExplain": "誤り: 前四半期の請求支払済みの話題は設置当日の手順と無関係で、直後の walkthrough を受けられません。",
              "explainMarks": [
                [
                  "Past billing settlement breaks topic continuity with physical setup and does not anchor the upcoming walkthrough",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前四半期の請求支払済みの話題は設置当日の手順と無関係で",
                  "trap"
                ],
                [
                  "直後の walkthrough を受けられません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "Backward anchor = electrical and plumbing hookups",
              "answer"
            ],
            [
              "Forward anchor = \"During that twenty-minute walkthrough, he will show your staff...\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の「電気・配管接続の完了」を受け",
              "answer"
            ],
            [
              "直後文の \"During that twenty-minute walkthrough, he will show your staff...\" の指示対象となる「担当者による短時間の実地トレーニング」を導入するのは B のみです",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q133",
          "family": "f02-p6-q133-wordform-noun-peak-freshness",
          "number": 133,
          "skill": "part6.word-form.noun-object",
          "skillTag": "Noun After Adjective (preserve peak + Noun)",
          "jaSkillTag": "形容詞の後ろの目的語名詞 (peak freshness)",
          "evidence": "to preserve peak ------- throughout the workweek",
          "isInsertion": false,
          "correctKey": "A",
          "cohesionNote": "Transitive verb \"preserve\" plus adjective \"peak\" requires an abstract noun object (\"freshness\") describing the quality of sealed coffee beans.",
          "jaCohesionNote": "他動詞 preserve + 形容詞 peak の後ろには、コーヒー豆の「最高の鮮度」を表す名詞 freshness が入ります。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "freshness",
              "explain": "Correct: Uncountable noun \"freshness\" completes the direct object phrase \"preserve peak freshness\".",
              "jaExplain": "正解: 「最高の鮮度を保つ (preserve peak freshness)」を完成させる名詞 freshness が正解です。",
              "explainMarks": [
                [
                  "Uncountable noun \"freshness\" completes the direct object phrase \"preserve peak freshness\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「最高の鮮度を保つ (preserve peak freshness)」を完成させる名詞 freshness が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "fresh",
              "explain": "Wrong: Adjective \"fresh\" leaves transitive verb \"preserve\" without a noun object.",
              "jaExplain": "誤り: 形容詞 fresh では他動詞 preserve の目的語となる名詞が欠落します。",
              "explainMarks": [
                [
                  "Adjective \"fresh\" leaves transitive verb \"preserve\" without a noun object",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "形容詞 fresh では他動詞 preserve の目的語となる名詞が欠落します",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "freshly",
              "explain": "Wrong: Adverb \"freshly\" cannot serve as the object of \"preserve\" after adjective \"peak\".",
              "jaExplain": "誤り: 副詞 freshly は形容詞 peak の後ろで目的語になれません。",
              "explainMarks": [
                [
                  "Adverb \"freshly\" cannot serve as the object of \"preserve\" after adjective \"peak\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 freshly は形容詞 peak の後ろで目的語になれません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "freshen",
              "explain": "Wrong: Verb \"freshen\" cannot occupy a noun slot after \"preserve peak\".",
              "jaExplain": "誤り: 動詞 freshen は名詞位置に入れず、構文が成立しません。",
              "explainMarks": [
                [
                  "Verb \"freshen\" cannot occupy a noun slot after \"preserve peak\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動詞 freshen は名詞位置に入れず",
                  "cue"
                ],
                [
                  "構文が成立しません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Transitive verb \"preserve\" plus adjective \"peak\" requires an abstract noun object (\"freshness\") describing the quality of sealed coffee beans",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "他動詞 preserve + 形容詞 peak の後ろには",
              "answer"
            ],
            [
              "コーヒー豆の「最高の鮮度」を表す名詞 freshness が入ります",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q134",
          "family": "f02-p6-q134-connector-contrast-however",
          "number": 134,
          "skill": "part6.connector.conjunctive-adverb-however",
          "skillTag": "Contrastive Discourse Transition (however)",
          "jaSkillTag": "制約・ただし書きを導く接続副詞 (however)",
          "evidence": "adjust your standing bean order online at any time at no extra charge; -------, changes must be submitted at least two business days before",
          "isInsertion": false,
          "correctKey": "D",
          "cohesionNote": "The first clause highlights flexibility (\"at any time at no extra charge\"), while the second introduces a mandatory cutoff restriction (\"at least two business days before\"), requiring contrastive \"however\".",
          "jaCohesionNote": "前節の「いつでも追加料金なしで変更可能」という利点に対し、後節が「2営業日前までの提出必須」という条件・制約を付け加えているため、逆接の however が最適です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "therefore",
              "explain": "Wrong: \"Therefore\" marks a logical result, not a scheduling restriction qualifying \"at any time\".",
              "jaExplain": "誤り: therefore（したがって）は因果関係を表し、「いつでも変更可能」に対する期限のただし書きに合いません。",
              "explainMarks": [
                [
                  "\"Therefore\" marks a logical result",
                  "cue"
                ],
                [
                  "not a scheduling restriction qualifying \"at any time\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "therefore（したがって）は因果関係を表し",
                  "cue"
                ],
                [
                  "「いつでも変更可能」に対する期限のただし書きに合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "similarly",
              "explain": "Wrong: \"Similarly\" introduces a parallel example rather than a cutoff requirement.",
              "jaExplain": "誤り: similarly（同様に）は類似の事例を並べる語であり、締切制約を導けません。",
              "explainMarks": [
                [
                  "\"Similarly\" introduces a parallel example rather than a cutoff requirement",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "similarly（同様に）は類似の事例を並べる語であり",
                  "cue"
                ],
                [
                  "締切制約を導けません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "moreover",
              "explain": "Wrong: \"Moreover\" adds another positive point in the same direction rather than contrasting flexibility with a deadline.",
              "jaExplain": "誤り: moreover（さらに）は同方向の追加情報であり、条件の限定を表す文脈とずれます。",
              "explainMarks": [
                [
                  "\"Moreover\" adds another positive point in the same direction",
                  "cue"
                ],
                [
                  "rather than contrasting flexibility with a deadline",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "moreover（さらに）は同方向の追加情報であり",
                  "cue"
                ],
                [
                  "条件の限定を表す文脈とずれます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "however",
              "explain": "Correct: Contrastive adverb \"however\" smoothly introduces the two-business-day cutoff qualifying the flexible online ordering policy.",
              "jaExplain": "正解: 「ただし・しかしながら」と提出期限の条件を提示する however が論理的に完全一致します。",
              "explainMarks": [
                [
                  "Contrastive adverb \"however\" smoothly introduces the two-business-day cutoff qualifying the flexible online ordering policy",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「ただし・しかしながら」と提出期限の条件を提示する however が論理的に完全一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.discourse-cohesion",
          "cohesionNoteMarks": [
            [
              "The first clause highlights flexibility (\"at any time at no extra charge\")",
              "answer"
            ],
            [
              "the second introduces a mandatory cutoff restriction (\"at least two business days before\")",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "前節の「いつでも追加料金なしで変更可能」という利点に対し",
              "answer"
            ],
            [
              "後節が「2営業日前までの提出必須」という条件・制約を付け加えているため",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f02-p6-02",
      "family": "f02-p6-02-memo-oakridge-commuter-policy",
      "part": 6,
      "range": [
        135,
        138
      ],
      "doc": {
        "docType": "INTERNAL MEMO",
        "title": "Updated Commuter Transit Benefit and Garage Permit Policy",
        "meta": [
          [
            "To",
            "All Full-Time and Hybrid Staff, Crestview Systems"
          ],
          [
            "From",
            "Ananya Nair, Director of Workplace Operations"
          ],
          [
            "Date",
            "September 4"
          ],
          [
            "Re",
            "Revisions to Monthly Commuter Support Starting October 1"
          ]
        ],
        "paragraphs": [
          [
            "To better reflect our current three-day hybrid work model, Crestview Systems is revising its commuter support program effective October 1. Under the updated framework, employees who commute by rail, subway, or municipal bus may claim up to $160 per month in ",
            {
              "blank": 135
            },
            " transit fares."
          ],
          [
            "In addition, the company is retiring fixed monthly parking permits for staff who work on-site fewer than four days a week. Employees in that group will now book daily spaces through the CampusPark portal ",
            {
              "blank": 136
            },
            " paying for unused days."
          ],
          [
            {
              "cohesion": "backward",
              "text": "Staff who currently hold a quarterly garage pass do not need to visit the security desk to return their physical access cards."
            },
            " ",
            {
              "blank": 137
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Once that transition is complete, your existing employee badge will automatically open the garage entry gates whenever you hold a same-day reservation."
            }
          ],
          [
            "Please update your preferred commuting option in the HR self-service portal no later than September 20 so payroll ",
            {
              "blank": 138
            },
            " your October stipend accurately. Questions may be directed to Workplace Operations at extension 4108."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f02-q135",
          "family": "f02-p6-q135-wordform-adj-approved-fares",
          "number": 135,
          "skill": "part6.word-form.participial-adjective",
          "skillTag": "Participial Adjective Before Noun (approved transit fares)",
          "jaSkillTag": "名詞句を修飾する過去分詞形容詞 (approved)",
          "evidence": "claim up to $160 per month in ------- transit fares",
          "isInsertion": false,
          "correctKey": "A",
          "cohesionNote": "Preposition \"in\" followed by noun phrase \"transit fares\" requires an adjective modifier meaning authorized under the policy (\"approved\").",
          "jaCohesionNote": "名詞句 transit fares を「承認済みの・対象となる」と修飾する過去分詞形容詞 approved が適切です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "approved",
              "explain": "Correct: Past-participial adjective \"approved\" modifies \"transit fares\" to mean commuting costs authorized under the benefit policy.",
              "jaExplain": "正解: 「承認された交通費 (approved transit fares)」を作る過去分詞形容詞 approved が正解です。",
              "explainMarks": [
                [
                  "Past-participial adjective \"approved\" modifies \"transit fares\" to mean commuting costs authorized under the benefit policy",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「承認された交通費 (approved transit fares)」を作る過去分詞形容詞 approved が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "approve",
              "explain": "Wrong: Base verb \"approve\" cannot sit inside the prepositional phrase \"in ___ transit fares\".",
              "jaExplain": "誤り: 動詞原形 approve は名詞句 transit fares を修飾する位置に入れません。",
              "explainMarks": [
                [
                  "Base verb \"approve\" cannot sit inside the prepositional phrase \"in ___ transit fares\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動詞原形 approve は名詞句 transit fares を修飾する位置に入れません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "approval",
              "explain": "Wrong: Abstract noun \"approval\" does not modify \"transit fares\" idiomatically here.",
              "jaExplain": "誤り: 名詞 approval を transit fares の前に置いても「承認済みの運賃」の意味になりません。",
              "explainMarks": [
                [
                  "Abstract noun \"approval\" does not modify \"transit fares\" idiomatically here",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 approval を transit fares の前に置いても「承認済みの運賃」の意味になりません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "approvingly",
              "explain": "Wrong: Manner adverb \"approvingly\" modifies actions (e.g., \"nodded approvingly\"), not a noun phrase.",
              "jaExplain": "誤り: 副詞 approvingly（賛成して）は名詞句 transit fares を修飾できません。",
              "explainMarks": [
                [
                  "Manner adverb \"approvingly\" modifies actions (e.g., \"nodded approvingly\")",
                  "cue"
                ],
                [
                  "not a noun phrase",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 approvingly（賛成して）は名詞句 transit fares を修飾できません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Preposition \"in\" followed by noun phrase \"transit fares\" requires an adjective modifier meaning authorized under the policy (\"approved\")",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "名詞句 transit fares を「承認済みの・対象となる」と修飾する過去分詞形容詞 approved が適切です",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q136",
          "family": "f02-p6-q136-prep-contrast-instead-of",
          "number": 136,
          "skill": "part6.connector.preposition-instead-of",
          "skillTag": "Contrastive Preposition Before Gerund (instead of)",
          "jaSkillTag": "動名詞を導く代替の前置詞句 (instead of)",
          "evidence": "book daily spaces through the CampusPark portal ------- paying for unused days",
          "isInsertion": false,
          "correctKey": "C",
          "cohesionNote": "Retiring fixed monthly permits replaces paying for unused office days with daily bookings, requiring \"instead of\" before the gerund \"paying\".",
          "jaCohesionNote": "固定の月極許可証を廃止し、「出社しない日の料金を払う代わりに」日単位で予約できる仕組みなので、動名詞 paying の前に instead of が入ります。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "because of",
              "explain": "Wrong: Paying for unused days is the waste being eliminated, not something employees continue doing as the cause of booking daily spaces.",
              "jaExplain": "誤り: because of（〜のため・〜のせいで）では未使用日の料金を払うことが日単位予約の原因になってしまい、制度変更の趣旨に合いません。",
              "explainMarks": [
                [
                  "Paying for unused days is the waste being eliminated",
                  "cue"
                ],
                [
                  "not something employees continue doing as the cause of booking daily spaces",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "because of（〜のため・〜のせいで）では未使用日の料金を払うことが日単位予約の原因になってしまい",
                  "cue"
                ],
                [
                  "制度変更の趣旨に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "along with",
              "explain": "Wrong: \"Along with\" means \"in addition to\", which would illogically mean staff pay for daily bookings plus unused days.",
              "jaExplain": "誤り: along with（〜に加えて）では日単位予約に加えて未使用日の料金も払う意味になり矛盾します。",
              "explainMarks": [
                [
                  "\"Along with\" means \"in addition to\"",
                  "cue"
                ],
                [
                  "which would illogically mean staff pay for daily bookings plus unused days",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "along with（〜に加えて）では日単位予約に加えて未使用日の料金も払う意味になり矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "instead of",
              "explain": "Correct: Compound preposition \"instead of\" introduces the replaced gerund phrase \"paying for unused days\".",
              "jaExplain": "正解: 「未使用日の料金を支払う代わりに」と代替関係を示す前置詞句 instead of が完全一致します。",
              "explainMarks": [
                [
                  "Compound preposition \"instead of\" introduces the replaced gerund phrase \"paying for unused days\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「未使用日の料金を支払う代わりに」と代替関係を示す前置詞句 instead of が完全一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "prior to",
              "explain": "Wrong: \"Prior to\" indicates time sequence and implies employees still pay for unused days afterward.",
              "jaExplain": "誤り: prior to（〜の前に）では予約後に未使用日分を支払う意味になり論理が破綻します。",
              "explainMarks": [
                [
                  "\"Prior to\" indicates time sequence and implies employees still pay for unused days afterward",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "prior to（〜の前に）では予約後に未使用日分を支払う意味になり論理が破綻します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.discourse-cohesion",
          "cohesionNoteMarks": [
            [
              "Retiring fixed monthly permits replaces paying for unused office days with daily bookings",
              "answer"
            ],
            [
              "requiring \"instead of\" before the gerund \"paying\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "固定の月極許可証を廃止し",
              "answer"
            ],
            [
              "「出社しない日の料金を払う代わりに」日単位で予約できる仕組みなので",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q137",
          "family": "f02-p6-q137-insertion-deactivate-passes-badge-link",
          "number": 137,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: do not need to visit the security desk to return their physical access cards | Forward: Once that transition is complete, your existing employee badge will automatically open the garage entry gates",
          "isInsertion": true,
          "correctKey": "D",
          "cohesionNote": "Backward anchor = no need to return physical access cards; Forward anchor = \"Once that transition is complete, your existing employee badge will automatically open...\". Only Option D explains remote deactivation of \"those legacy passes\" and linking parking access to the standard ID card.",
          "jaCohesionNote": "直前文の「物理カードの返却不要」を受け、直後文の \"Once that transition is complete\" と \"your existing employee badge\" に直結する「旧パスの遠隔無効化と社員証への紐付け」を述べるのは D のみです。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "The cafeteria on the second floor will expand its vegetarian lunch menu next Friday.",
              "explain": "Wrong: Cafeteria menu updates are off-topic and provide no transition process linking cards to employee badges.",
              "jaExplain": "誤り: 社員食堂のメニュー変更は駐車場パスの切り替えと無関係で、直後の that transition を受けられません。",
              "explainMarks": [
                [
                  "Cafeteria menu updates are off-topic and provide no transition process linking cards to employee badges",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "社員食堂のメニュー変更は駐車場パスの切り替えと無関係で",
                  "trap"
                ],
                [
                  "直後の that transition を受けられません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Parking rates at public garages near the central train station increased by ten percent this summer.",
              "explain": "Wrong: External public parking rates neither explain why cards need not be returned nor define \"that transition\".",
              "jaExplain": "誤り: 駅周辺の一般駐車場の値上げ情報は、社内パスの返却不要や社員証移行の説明になりません。",
              "explainMarks": [
                [
                  "External public parking rates neither explain why cards need not be returned nor define \"that transition\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "駅周辺の一般駐車場の値上げ情報は",
                  "cue"
                ],
                [
                  "社内パスの返却不要や社員証移行の説明になりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "For security reasons, all visitors must still sign in at the main lobby reception desk.",
              "explain": "Wrong: Visitor lobby check-in does not address quarterly garage pass holders or employee badge gate access.",
              "jaExplain": "誤り: 来客の受付手続きは従業員の駐車パス移行とは別話題で、前後の文脈と断絶しています。",
              "explainMarks": [
                [
                  "Visitor lobby check-in does not address quarterly garage pass holders or employee badge gate access",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来客の受付手続きは従業員の駐車パス移行とは別話題で",
                  "cue"
                ],
                [
                  "前後の文脈と断絶しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Workplace Operations will deactivate those legacy passes remotely at midnight on September 30 and link parking access to your standard ID card.",
              "explain": "Correct: Explains why physical cards need not be returned (\"deactivate those legacy passes remotely\") and defines \"that transition\" to \"your existing employee badge\".",
              "jaExplain": "正解: 旧パスの遠隔無効化と標準社員証への統合を明記し、前文の返却不要と後文の that transition / existing employee badge を完璧に繋ぎます。",
              "explainMarks": [
                [
                  "Explains why physical cards need not be returned (\"deactivate those legacy passes remotely\") and defines \"that transition\" to \"your existing employee badge\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "旧パスの遠隔無効化と標準社員証への統合を明記し",
                  "answer"
                ],
                [
                  "前文の返却不要と後文の that transition / existing employee badge を完璧に繋ぎます",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "Backward anchor = no need to return physical access cards",
              "answer"
            ],
            [
              "Forward anchor = \"Once that transition is complete, your existing employee badge will automatically open...\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の「物理カードの返却不要」を受け",
              "answer"
            ],
            [
              "直後文の \"Once that transition is complete\" と \"your existing employee badge\" に直結する「旧パスの遠隔無効化と社員証への紐付け」を述べるのは D のみです",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q138",
          "family": "f02-p6-q138-verb-purpose-clause-can-calculate",
          "number": 138,
          "skill": "part6.tense.purpose-clause-modal",
          "skillTag": "Future-Oriented Purpose Clause (so + modal + verb)",
          "jaSkillTag": "未来の目的に合わせた助動詞表現 (so + can calculate)",
          "evidence": "Date: September 4 ... no later than September 20 so payroll ------- your October stipend accurately",
          "isInsertion": false,
          "correctKey": "B",
          "cohesionNote": "The memo is dated September 4, the deadline is September 20, and the stipend is for October; a purpose clause introduced by \"so\" requires present/future modal \"can calculate\".",
          "jaCohesionNote": "9月4日発信のメモで、9月20日までの入力を受けて10月分の手当を正確に計算できるようにするという未来の目的節なので can calculate が正解です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "calculated",
              "explain": "Wrong: Simple past tense contradicts the upcoming September 20 deadline and future October stipend.",
              "jaExplain": "誤り: 過去形 calculated は今後の9月20日締切および10月分手当の時制と矛盾します。",
              "explainMarks": [
                [
                  "Simple past tense contradicts the upcoming September 20 deadline and future October stipend",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去形 calculated は今後の9月20日締切および10月分手当の時制と矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "can calculate",
              "explain": "Correct: Modal verb phrase \"can calculate\" properly expresses intended future capability after the purpose conjunction \"so\".",
              "jaExplain": "正解: 目的を表す接続詞 so の後ろで「10月分の手当を正確に計算できるよう」を表す can calculate が正解です。",
              "explainMarks": [
                [
                  "Modal verb phrase \"can calculate\" properly expresses intended future capability after the purpose conjunction \"so\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "目的を表す接続詞 so の後ろで「10月分の手当を正確に計算できるよう」を表す can calculate が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "was calculating",
              "explain": "Wrong: Past progressive conflicts with both the imperative \"Please update\" and the future October payroll run.",
              "jaExplain": "誤り: 過去進行形は命令文の依頼や未来の10月給与計算と時制が合いません。",
              "explainMarks": [
                [
                  "Past progressive conflicts with both the imperative \"Please update\" and the future October payroll run",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去進行形は命令文の依頼や未来の10月給与計算と時制が合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "had calculated",
              "explain": "Wrong: Past perfect denotes an action completed before a past reference time, not a future payroll deadline.",
              "jaExplain": "誤り: 過去完了形は過去の基準時より前の出来事を表すため、未来の予定に使えません。",
              "explainMarks": [
                [
                  "Past perfect denotes an action completed before a past reference time",
                  "cue"
                ],
                [
                  "not a future payroll deadline",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去完了形は過去の基準時より前の出来事を表すため",
                  "cue"
                ],
                [
                  "未来の予定に使えません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.cross-sentence-tense",
          "cohesionNoteMarks": [
            [
              "The memo is dated September 4",
              "answer"
            ],
            [
              "the deadline is September 20",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "9月4日発信のメモで",
              "answer"
            ],
            [
              "can calculate が正解です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f02-p6-03",
      "family": "f02-p6-03-notice-bayside-aquatic-hours",
      "part": 6,
      "range": [
        139,
        142
      ],
      "doc": {
        "docType": "CUSTOMER NOTICE",
        "title": "Extended Evening Lap-Swim Hours and Locker Room Improvements",
        "meta": [
          [
            "Issued By",
            "Harborcrest Community Aquatic Center"
          ],
          [
            "Effective Date",
            "May 5"
          ],
          [
            "Audience",
            "All Annual and Monthly Pass Holders"
          ]
        ],
        "paragraphs": [
          [
            "Thank you for your continued support of Harborcrest Community Aquatic Center. Following feedback from our spring member survey, we are pleased to announce that the main eight-lane lap pool will stay open until 9:30 P.M. Monday through Friday, giving evening commuters an extra ninety minutes of ",
            {
              "blank": 139
            },
            " swim time."
          ],
          [
            {
              "cohesion": "backward",
              "text": "In response to the same survey, our facilities crew has also finished installing forty-eight oversized ventilated lockers and six touchless hand dryers in both changing rooms."
            },
            " ",
            {
              "blank": 140
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Because those new compartments operate with a four-digit personal PIN, members will no longer need to carry quarters or personal padlocks."
            }
          ],
          [
            "Over the past three months, the aquatic center ",
            {
              "blank": 141
            },
            " its aging filtration pumps with quieter, energy-efficient models to maintain crystal-clear water quality while lowering utility costs."
          ],
          [
            "Updated lane-availability charts are posted at the front reception desk and are also ",
            {
              "blank": 142
            },
            " on our mobile portal so you can check open lanes before you leave home. We look forward to welcoming you for an evening swim."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f02-q139",
          "family": "f02-p6-q139-vocab-adj-uninterrupted",
          "number": 139,
          "skill": "part6.vocabulary.contextual-adjective",
          "skillTag": "Contextual Adjective (uninterrupted swim time)",
          "jaSkillTag": "文脈に合う否定接頭辞形容詞 (uninterrupted)",
          "evidence": "stay open until 9:30 P.M. ... giving evening commuters an extra ninety minutes of ------- swim time",
          "isInsertion": false,
          "correctKey": "D",
          "cohesionNote": "Extending pool hours for commuters offers ninety continuous minutes without breaks, matching \"uninterrupted\".",
          "jaCohesionNote": "仕事帰りの利用者に追加の90分間「中断のない・連続した」遊泳時間を提供する文脈なので uninterrupted が正解です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "unfamiliar",
              "explain": "Wrong: \"Unfamiliar\" means not known or strange, which is not a benefit being promoted to regular pass holders.",
              "jaExplain": "誤り: unfamiliar（見慣れない・不慣れな）は延長営業のメリットとして文脈に合いません。",
              "explainMarks": [
                [
                  "\"Unfamiliar\" means not known or strange",
                  "trap"
                ],
                [
                  "which is not a benefit being promoted to regular pass holders",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "unfamiliar（見慣れない・不慣れな）は延長営業のメリットとして文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "unwilling",
              "explain": "Wrong: \"Unwilling\" describes a reluctant person, not an amount of pool schedule time.",
              "jaExplain": "誤り: unwilling（気乗りがしない）は人の意思を表す形容詞で、時間を修飾できません。",
              "explainMarks": [
                [
                  "\"Unwilling\" describes a reluctant person",
                  "cue"
                ],
                [
                  "not an amount of pool schedule time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "unwilling（気乗りがしない）は人の意思を表す形容詞で",
                  "cue"
                ],
                [
                  "時間を修飾できません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "unqualified",
              "explain": "Wrong: \"Unqualified\" means lacking required credentials (or unconditional in praise), neither fitting \"swim time\".",
              "jaExplain": "誤り: unqualified（無資格の）は遊泳時間の説明として意味が通りません。",
              "explainMarks": [
                [
                  "\"Unqualified\" means lacking required credentials (or unconditional in praise)",
                  "cue"
                ],
                [
                  "neither fitting \"swim time\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "unqualified（無資格の）は遊泳時間の説明として意味が通りません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "uninterrupted",
              "explain": "Correct: \"Uninterrupted swim time\" naturally describes a continuous ninety-minute evening lap-swim block.",
              "jaExplain": "正解: 「途切れることのない・連続した (uninterrupted)」90分間の遊泳時間として文脈に完全一致します。",
              "explainMarks": [
                [
                  "\"Uninterrupted swim time\" naturally describes a continuous ninety-minute evening lap-swim block",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「途切れることのない・連続した (uninterrupted)」90分間の遊泳時間として文脈に完全一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.context-vocabulary",
          "cohesionNoteMarks": [
            [
              "Extending pool hours for commuters offers ninety continuous minutes without breaks",
              "answer"
            ],
            [
              "matching \"uninterrupted\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "仕事帰りの利用者に追加の90分間「中断のない・連続した」遊泳時間を提供する文脈なので",
              "answer"
            ],
            [
              "uninterrupted が正解です",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q140",
          "family": "f02-p6-q140-insertion-digital-keypad-pin-lockers",
          "number": 140,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: installing forty-eight oversized ventilated lockers | Forward: Because those new compartments operate with a four-digit personal PIN",
          "isInsertion": true,
          "correctKey": "A",
          "cohesionNote": "Backward anchor = forty-eight oversized ventilated lockers; Forward anchor = \"Because those new compartments operate with a four-digit personal PIN...\". Only Option A describes each upgraded locker unit having an integrated digital keypad.",
          "jaCohesionNote": "直前文の「48基の大型ロッカー設置」を \"Each upgraded unit\" で受け、直後文の \"four-digit personal PIN\" の根拠となる「内蔵デジタルキーパッド」を導入するのは A のみです。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Each upgraded unit features an integrated digital keypad along with an interior hook sized for full-length coats and swim bags.",
              "explain": "Correct: Refers back to the forty-eight new lockers (\"Each upgraded unit\") and introduces the \"integrated digital keypad\" explained by \"four-digit personal PIN\" next.",
              "jaExplain": "正解: 新設ロッカー各基にデジタルキーパッドが付いている点を述べ、直後の「4桁の暗証番号で操作するため小銭や南京錠が不要」という説明と完璧に繋がります。",
              "explainMarks": [
                [
                  "Refers back to the forty-eight new lockers (\"Each upgraded unit\") and introduces the \"integrated digital keypad\" explained by \"four-digit personal PIN\" next",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新設ロッカー各基にデジタルキーパッドが付いている点を述べ",
                  "answer"
                ],
                [
                  "直後の「4桁の暗証番号で操作するため小銭や南京錠が不要」という説明と完璧に繋がります",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Youth swimming lessons for beginners will resume in the shallow teaching pool on Saturday mornings.",
              "explain": "Wrong: Saturday youth lessons shift away from changing-room lockers and leave \"those new compartments\" and \"PIN\" unexplained.",
              "jaExplain": "誤り: 土曜朝の子ども向け教室の案内では、直後のロッカーの暗証番号操作と繋がりません。",
              "explainMarks": [
                [
                  "Saturday youth lessons shift away from changing-room lockers and leave \"those new compartments\" and \"PIN\" unexplained",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "土曜朝の子ども向け教室の案内では",
                  "cue"
                ],
                [
                  "直後のロッカーの暗証番号操作と繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Unfortunately, the outdoor sun deck will remain closed until late June for concrete resurfacing.",
              "explain": "Wrong: Sun-deck resurfacing breaks cohesion between locker installation and the PIN mechanism described next.",
              "jaExplain": "誤り: 屋外サンデッキ閉鎖の話題は更衣室ロッカーの説明を分断してしまいます。",
              "explainMarks": [
                [
                  "Sun-deck resurfacing breaks cohesion between locker installation and the PIN mechanism described next",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋外サンデッキ閉鎖の話題は更衣室ロッカーの説明を分断してしまいます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Lifeguards at the center recently completed their annual water-rescue recertification course.",
              "explain": "Wrong: Staff safety recertification has no connection to oversized lockers or keyless PIN compartments.",
              "jaExplain": "誤り: 監視員の資格更新はロッカー設備と無関係で、直後の those new compartments を受けられません。",
              "explainMarks": [
                [
                  "Staff safety recertification has no connection to oversized lockers or keyless PIN compartments",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "監視員の資格更新はロッカー設備と無関係で",
                  "trap"
                ],
                [
                  "直後の those new compartments を受けられません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "Backward anchor = forty-eight oversized ventilated lockers",
              "answer"
            ],
            [
              "Forward anchor = \"Because those new compartments operate with a four-digit personal PIN...\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の「48基の大型ロッカー設置」を \"Each upgraded unit\" で受け",
              "answer"
            ],
            [
              "直後文の \"four-digit personal PIN\" の根拠となる「内蔵デジタルキーパッド」を導入するのは A のみです",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q141",
          "family": "f02-p6-q141-tense-present-perfect-has-replaced",
          "number": 141,
          "skill": "part6.tense.present-perfect-span",
          "skillTag": "Present Perfect With Span Up to Now (Over the past three months)",
          "jaSkillTag": "過去から現在までの期間と現在完了形 (has replaced)",
          "evidence": "Over the past three months, the aquatic center ------- its aging filtration pumps",
          "isInsertion": false,
          "correctKey": "B",
          "cohesionNote": "Time expression \"Over the past three months\" spans from three months ago up to the present notice, matching singular present perfect \"has replaced\".",
          "jaCohesionNote": "「過去3か月間にわたり（現在までに）」を表す Over the past three months と単数主語 the aquatic center には現在完了形 has replaced が一致します。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "will replace",
              "explain": "Wrong: Future tense clashes with the backward-looking duration \"Over the past three months\".",
              "jaExplain": "誤り: 未来形 will replace は過去3か月間を振り返る Over the past three months と矛盾します。",
              "explainMarks": [
                [
                  "Future tense clashes with the backward-looking duration \"Over the past three months\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未来形 will replace は過去3か月間を振り返る Over the past three months と矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "has replaced",
              "explain": "Correct: Present perfect \"has replaced\" matches singular subject \"the aquatic center\" and completed recent work \"Over the past three months\".",
              "jaExplain": "正解: 過去3か月間でろ過ポンプの交換を完了した現在までの実績を表す has replaced が正解です。",
              "explainMarks": [
                [
                  "Present perfect \"has replaced\" matches singular subject \"the aquatic center\" and completed recent work \"Over the past three months\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去3か月間でろ過ポンプの交換を完了した現在までの実績を表す has replaced が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "replaces",
              "explain": "Wrong: Simple present implies a routine repeated action rather than a recent three-month equipment upgrade.",
              "jaExplain": "誤り: 現在形は反復習慣を表すため、過去3か月かけて実施した設備更新には不適です。",
              "explainMarks": [
                [
                  "Simple present implies a routine repeated action rather than a recent three-month equipment upgrade",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在形は反復習慣を表すため",
                  "cue"
                ],
                [
                  "過去3か月かけて実施した設備更新には不適です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "was replacing",
              "explain": "Wrong: Past progressive describes an interrupted past moment rather than a completed span reaching the present.",
              "jaExplain": "誤り: 過去進行形は現在まで完了した3か月間の実績を示す表現として不自然です。",
              "explainMarks": [
                [
                  "Past progressive describes an interrupted past moment rather than a completed span reaching the present",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去進行形は現在まで完了した3か月間の実績を示す表現として不自然です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.cross-sentence-tense",
          "cohesionNoteMarks": [
            [
              "Time expression \"Over the past three months\" spans from three months ago up to the present notice",
              "answer"
            ],
            [
              "matching singular present perfect \"has replaced\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "「過去3か月間にわたり（現在までに）」を表す Over the past three months と単数主語 the aquatic center には現在完了形 has replaced が一致します",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q142",
          "family": "f02-p6-q142-wordform-pred-adj-visible",
          "number": 142,
          "skill": "part6.word-form.predicate-adjective",
          "skillTag": "Predicate Adjective After Linking Verb (are also + Adj)",
          "jaSkillTag": "be動詞の補語となる形容詞 (visible)",
          "evidence": "are posted at the front reception desk and are also ------- on our mobile portal",
          "isInsertion": false,
          "correctKey": "C",
          "cohesionNote": "Linking verb \"are also\" requires a predicate adjective (\"visible\") describing the lane-availability charts on the mobile portal.",
          "jaCohesionNote": "be動詞 are also の補語として「モバイルポータル上でも閲覧可能（見える状態）である」を表す形容詞 visible が入ります。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "vision",
              "explain": "Wrong: Noun \"vision\" (eyesight or long-term goal) cannot describe charts displayed on a mobile portal.",
              "jaExplain": "誤り: 名詞 vision（視力・展望）はレーン予定表の状態を表す補語になりません。",
              "explainMarks": [
                [
                  "Noun \"vision\" (eyesight or long-term goal) cannot describe charts displayed on a mobile portal",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 vision（視力・展望）はレーン予定表の状態を表す補語になりません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "visibly",
              "explain": "Wrong: Adverb \"visibly\" cannot serve alone as the predicate complement after \"are also\" with no following adjective or participle.",
              "jaExplain": "誤り: 副詞 visibly 単独では are also の後ろの補語として文を完結できません。",
              "explainMarks": [
                [
                  "Adverb \"visibly\" cannot serve alone as the predicate complement after \"are also\" with no following adjective or participle",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 visibly 単独では are also の後ろの補語として文を完結できません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "visible",
              "explain": "Correct: Predicate adjective \"visible\" cleanly completes \"are also visible on our mobile portal\".",
              "jaExplain": "正解: 「モバイルポータルでも確認・閲覧できる (are also visible)」を完成させる形容詞 visible が正解です。",
              "explainMarks": [
                [
                  "Predicate adjective \"visible\" cleanly completes \"are also visible on our mobile portal\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「モバイルポータルでも確認・閲覧できる (are also visible)」を完成させる形容詞 visible が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "visibility",
              "explain": "Wrong: Abstract noun \"visibility\" does not equate grammatically with \"lane-availability charts\" after \"are\".",
              "jaExplain": "誤り: 抽象名詞 visibility（視認性）では「予定表＝視認性である」となり意味・構文ともに不適です。",
              "explainMarks": [
                [
                  "Abstract noun \"visibility\" does not equate grammatically with \"lane-availability charts\" after \"are\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "抽象名詞 visibility（視認性）では「予定表＝視認性である」となり意味・構文ともに不適です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Linking verb \"are also\" requires a predicate adjective (\"visible\") describing the lane-availability charts on the mobile portal",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "be動詞 are also の補語として「モバイルポータル上でも閲覧可能（見える状態）である」を表す形容詞 visible が入ります",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f02-p6-04",
      "family": "f02-p6-04-brochure-northgate-quietpod",
      "part": 6,
      "range": [
        143,
        146
      ],
      "doc": {
        "docType": "PRODUCT BROCHURE",
        "title": "QuietPod M2: Modular Acoustic Booths for Open-Plan Offices",
        "meta": [
          [
            "Manufacturer",
            "Northgate Workspace Furniture"
          ],
          [
            "Series",
            "QuietPod Commercial Collection (2026 Edition)"
          ],
          [
            "Ideal For",
            "Client Calls, Video Conferences, and Focused Solo Work"
          ]
        ],
        "paragraphs": [
          [
            "Open-plan offices foster spontaneous collaboration, yet background chatter often makes confidential client calls difficult to conduct. Engineered specifically for high-density workspaces, the QuietPod M2 delivers studio-grade sound isolation in a compact footprint that fits ",
            {
              "blank": 143
            },
            " beside any existing desk cluster."
          ],
          [
            "Each booth is framed in sustainably harvested birch plywood and lined with recycled felt panels that reduce speech transmission by thirty-two decibels. An ultra-quiet ceiling fan refreshes the interior air every ninety seconds, ",
            {
              "blank": 144
            },
            " comfortable ventilation even during hour-long video conferences."
          ],
          [
            "Unlike permanent drywall partitions, the QuietPod M2 requires no building permits or electrical rewiring; it plugs directly into a standard wall outlet and features integrated casters for effortless ",
            {
              "blank": 145
            },
            " whenever your floor plan evolves."
          ],
          [
            {
              "cohesion": "backward",
              "text": "Northgate Workspace Furniture backs every QuietPod M2 with a ten-year structural warranty and offers custom fabric swatches in fourteen architectural tones."
            },
            " ",
            {
              "blank": 146
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Simply select your preferred exterior finish on our online configurator, and a regional representative will coordinate a two-week on-site trial at your headquarters."
            }
          ]
        ]
      },
      "blanks": [
        {
          "id": "f02-q143",
          "family": "f02-p6-q143-wordform-adv-fits-neatly",
          "number": 143,
          "skill": "part6.word-form.adverb-modifying-verb",
          "skillTag": "Adverb Modifying Intransitive Verb (fits neatly)",
          "jaSkillTag": "自動詞を修飾する様態副詞 (fits neatly)",
          "evidence": "a compact footprint that fits ------- beside any existing desk cluster",
          "isInsertion": false,
          "correctKey": "B",
          "cohesionNote": "Intransitive verb \"fits\" followed by prepositional phrase \"beside any existing desk cluster\" calls for manner adverb \"neatly\".",
          "jaCohesionNote": "自動詞 fits が「既存のデスク群の横にすっきり収まる」ことを表すため、様態副詞 neatly が適切です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "neat",
              "explain": "Wrong: Adjective \"neat\" cannot modify the action verb \"fits\" in formal product copy.",
              "jaExplain": "誤り: 形容詞 neat は動詞 fits の収まり方を修飾する副詞の役割を果たせません。",
              "explainMarks": [
                [
                  "Adjective \"neat\" cannot modify the action verb \"fits\" in formal product copy",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "形容詞 neat は動詞 fits の収まり方を修飾する副詞の役割を果たせません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "neatly",
              "explain": "Correct: Manner adverb \"neatly\" modifies \"fits\", emphasizing the compact booth's tidy placement beside desk clusters.",
              "jaExplain": "正解: 「すっきりと収まる (fits neatly)」と動詞 fits を修飾する副詞 neatly が正解です。",
              "explainMarks": [
                [
                  "Manner adverb \"neatly\" modifies \"fits\"",
                  "answer"
                ],
                [
                  "emphasizing the compact booth's tidy placement beside desk clusters",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「すっきりと収まる (fits neatly)」と動詞 fits を修飾する副詞 neatly が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "neatness",
              "explain": "Wrong: Abstract noun \"neatness\" cannot follow intransitive \"fits\" without a preposition.",
              "jaExplain": "誤り: 抽象名詞 neatness は自動詞 fits の直後に置けません。",
              "explainMarks": [
                [
                  "Abstract noun \"neatness\" cannot follow intransitive \"fits\" without a preposition",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "抽象名詞 neatness は自動詞 fits の直後に置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "neater",
              "explain": "Wrong: Comparative adjective \"neater\" neither modifies the verb \"fits\" nor has a stated comparison target.",
              "jaExplain": "誤り: 形容詞比較級 neater は動詞修飾にならず、比較対象も存在しません。",
              "explainMarks": [
                [
                  "Comparative adjective \"neater\" neither modifies the verb \"fits\" nor has a stated comparison target",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "形容詞比較級 neater は動詞修飾にならず",
                  "cue"
                ],
                [
                  "比較対象も存在しません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Intransitive verb \"fits\" followed by prepositional phrase \"beside any existing desk cluster\" calls for manner adverb \"neatly\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "自動詞 fits が「既存のデスク群の横にすっきり収まる」ことを表すため",
              "answer"
            ],
            [
              "様態副詞 neatly が適切です",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q144",
          "family": "f02-p6-q144-verb-participial-result-ensuring",
          "number": 144,
          "skill": "part6.verb.participial-result-clause",
          "skillTag": "Active Participial Result Clause (, ensuring + Object)",
          "jaSkillTag": "付帯・結果を表す分詞構文 (, ensuring)",
          "evidence": "refreshes the interior air every ninety seconds, ------- comfortable ventilation",
          "isInsertion": false,
          "correctKey": "A",
          "cohesionNote": "After a complete clause and comma with no conjunction, active present participle \"ensuring\" takes direct object \"comfortable ventilation\" to state the result of air renewal.",
          "jaCohesionNote": "完全な節＋コンマの後ろに接続詞がなく、直後に目的語 comfortable ventilation が続くため、結果を表す現在分詞構文 ensuring が必須です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "ensuring",
              "explain": "Correct: Active present participle introduces a result clause after the comma and governs the direct object \"comfortable ventilation\".",
              "jaExplain": "正解: 「（その結果）快適な換気を確保する」を表す能動の分詞構文 ensuring が構文・意味ともに正解です。",
              "explainMarks": [
                [
                  "Active present participle introduces a result clause after the comma and governs the direct object \"comfortable ventilation\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「（その結果）快適な換気を確保する」を表す能動の分詞構文 ensuring が構文・意味ともに正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "ensured",
              "explain": "Wrong: Passive past participle \"ensured\" cannot take the direct object \"comfortable ventilation\".",
              "jaExplain": "誤り: 受動の過去分詞 ensured は後ろに目的語 comfortable ventilation を取れません。",
              "explainMarks": [
                [
                  "Passive past participle \"ensured\" cannot take the direct object \"comfortable ventilation\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受動の過去分詞 ensured は後ろに目的語 comfortable ventilation を取れません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "ensure",
              "explain": "Wrong: Finite verb \"ensure\" creates a comma splice without a conjunction and disagrees with singular \"fan\".",
              "jaExplain": "誤り: and などの接続詞なしに定動詞 ensure をコンマ後に繋ぐことはできず、単数主語 fan とも数の一致に反します。",
              "explainMarks": [
                [
                  "Finite verb \"ensure\" creates a comma splice without a conjunction and disagrees with singular \"fan\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "and などの接続詞なしに定動詞 ensure をコンマ後に繋ぐことはできず",
                  "cue"
                ],
                [
                  "単数主語 fan とも数の一致に反します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "ensures",
              "explain": "Wrong: Finite verb \"ensures\" after a comma with no coordinating conjunction (\"and\") creates an ungrammatical comma splice.",
              "jaExplain": "誤り: and などの接続詞なしに定動詞 ensures をコンマ後に繋ぐことはできません。",
              "explainMarks": [
                [
                  "Finite verb \"ensures\" after a comma with no coordinating conjunction (\"and\") creates an ungrammatical comma splice",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "and などの接続詞なしに定動詞 ensures をコンマ後に繋ぐことはできません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "After a complete clause and comma with no conjunction",
              "answer"
            ],
            [
              "active present participle \"ensuring\" takes direct object \"comfortable ventilation\" to state the result of air renewal",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "完全な節＋コンマの後ろに接続詞がなく",
              "answer"
            ],
            [
              "直後に目的語 comfortable ventilation が続くため",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q145",
          "family": "f02-p6-q145-vocab-noun-relocation",
          "number": 145,
          "skill": "part6.vocabulary.contextual-noun",
          "skillTag": "Contextual Workplace Noun (effortless relocation)",
          "jaSkillTag": "文脈手がかりによる名詞選択 (relocation)",
          "evidence": "features integrated casters for effortless ------- whenever your floor plan evolves",
          "isInsertion": false,
          "correctKey": "D",
          "cohesionNote": "Integrated casters (wheels) and an evolving floor plan directly cue \"relocation\" (moving the booth to a new spot).",
          "jaCohesionNote": "内蔵キャスター（車輪）とフロアレイアウト変更という文脈手がかりから、「移動・再配置」を表す名詞 relocation が確定します。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "reputation",
              "explain": "Wrong: \"Reputation\" refers to public esteem or standing, unrelated to wheels and changing office layouts.",
              "jaExplain": "誤り: reputation（評判）はキャスター付きブースのレイアウト変更とは無関係です。",
              "explainMarks": [
                [
                  "\"Reputation\" refers to public esteem or standing",
                  "cue"
                ],
                [
                  "unrelated to wheels and changing office layouts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "reputation（評判）はキャスター付きブースのレイアウト変更とは無関係です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "resignation",
              "explain": "Wrong: \"Resignation\" means formally leaving a job, which makes no sense for movable office booths.",
              "jaExplain": "誤り: resignation（辞職）はオフィス家具の移動文脈に全く合いません。",
              "explainMarks": [
                [
                  "\"Resignation\" means formally leaving a job",
                  "cue"
                ],
                [
                  "which makes no sense for movable office booths",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "resignation（辞職）はオフィス家具の移動文脈に全く合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "regulation",
              "explain": "Wrong: \"Regulation\" denotes an official rule rather than physically rolling a booth to a new floor position.",
              "jaExplain": "誤り: regulation（規制）は車輪による容易な配置変更を意味しません。",
              "explainMarks": [
                [
                  "\"Regulation\" denotes an official rule rather than physically rolling a booth to a new floor position",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "regulation（規制）は車輪による容易な配置変更を意味しません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "relocation",
              "explain": "Correct: \"Relocation\" (= moving to a different location) aligns directly with \"integrated casters\" and \"whenever your floor plan evolves\".",
              "jaExplain": "正解: キャスターによってフロア変更時に楽に「移動・移設 (relocation)」できるという文脈に完全一致します。",
              "explainMarks": [
                [
                  "\"Relocation\" (= moving to a different location) aligns directly with \"integrated casters\" and \"whenever your floor plan evolves\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "キャスターによってフロア変更時に楽に「移動・移設 (relocation)」できるという文脈に完全一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.context-vocabulary",
          "cohesionNoteMarks": [
            [
              "Integrated casters (wheels) and an evolving floor plan directly cue \"relocation\" (moving the booth to a new spot)",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "内蔵キャスター（車輪）とフロアレイアウト変更という文脈手がかりから",
              "answer"
            ],
            [
              "「移動・再配置」を表す名詞 relocation が確定します",
              "answer"
            ]
          ]
        },
        {
          "id": "f02-q146",
          "family": "f02-p6-q146-insertion-firsthand-acoustics-trial",
          "number": 146,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: backs every QuietPod M2 with a ten-year structural warranty and offers custom fabric swatches | Forward: Simply select your preferred exterior finish on our online configurator, and a regional representative will coordinate a two-week on-site trial",
          "isInsertion": true,
          "correctKey": "C",
          "cohesionNote": "Backward anchor = ten-year warranty and fourteen custom fabric swatches; Forward anchor = \"Simply select your preferred exterior finish ... and a regional representative will coordinate a two-week on-site trial\". Only Option C introduces the pre-purchase acoustics evaluation that transitions into booking the two-week trial.",
          "jaCohesionNote": "直前文の「10年保証と14色の布地見本」から流れを引き継ぎ、直後文の「2週間の現地トライアル手配」へ橋渡しする「購入前に防音性能を実機評価できる」案内を行うのは C のみです。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Last winter, our distribution center in Denver relocated to a larger warehouse near the highway.",
              "explain": "Wrong: Internal warehouse history does not motivate choosing a finish or arranging a two-week on-site trial.",
              "jaExplain": "誤り: デンバー配送センターの移転履歴は、直後の外装選択や2週間トライアルの案内と繋がりません。",
              "explainMarks": [
                [
                  "Internal warehouse history does not motivate choosing a finish or arranging a two-week on-site trial",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "デンバー配送センターの移転履歴は",
                  "cue"
                ],
                [
                  "直後の外装選択や2週間トライアルの案内と繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Traditional private offices typically cost significantly more to construct per square foot.",
              "explain": "Wrong: General construction costs do not introduce a hands-on trial program before the closing call to action.",
              "jaExplain": "誤り: 従来の個室建設コストの話では、直後の2週間トライアル申込への導入になっていません。",
              "explainMarks": [
                [
                  "General construction costs do not introduce a hands-on trial program before the closing call to action",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "従来の個室建設コストの話では",
                  "cue"
                ],
                [
                  "直後の2週間トライアル申込への導入になっていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Organizations considering a multi-unit order can evaluate the booth's acoustics firsthand before committing to a purchase.",
              "explain": "Correct: Bridges from product warranty/customization (backward) directly to booking \"a two-week on-site trial at your headquarters\" (forward).",
              "jaExplain": "正解: 購入前に防音性能を実地評価できる点を提示し、直後の「オンラインで外装を選び2週間の現地トライアルを手配する」手順へ完璧に連結します。",
              "explainMarks": [
                [
                  "Bridges from product warranty/customization (backward) directly to booking \"a two-week on-site trial at your headquarters\" (forward)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "購入前に防音性能を実地評価できる点を提示し",
                  "answer"
                ],
                [
                  "直後の「オンラインで外装を選び2週間の現地トライアルを手配する」手順へ完璧に連結します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Replacement lighting bulbs for discontinued 2019 desk lamps are no longer stocked in our catalog.",
              "explain": "Wrong: Discontinued desk lamp bulbs are completely unrelated to the QuietPod M2 brochure and trial offer.",
              "jaExplain": "誤り: 廃盤デスクランプ用電球の在庫終了は防音ブースの製品案内と無関係です。",
              "explainMarks": [
                [
                  "Discontinued desk lamp bulbs are completely unrelated to the QuietPod M2 brochure and trial offer",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "廃盤デスクランプ用電球の在庫終了は防音ブースの製品案内と無関係です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "Backward anchor = ten-year warranty and fourteen custom fabric swatches",
              "answer"
            ],
            [
              "Forward anchor = \"Simply select your preferred exterior finish ..",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の「10年保証と14色の布地見本」から流れを引き継ぎ",
              "answer"
            ],
            [
              "直後文の「2週間の現地トライアル手配」へ橋渡しする「購入前に防音性能を実機評価できる」案内を行うのは C のみです",
              "answer"
            ]
          ]
        }
      ]
    }
  ],
  "part7": [
    {
      "id": "f02-p7-s01",
      "part": 7,
      "family": "f02-p7-set-municipal-water-flushing",
      "setType": "single",
      "range": [
        147,
        148
      ],
      "docs": [
        {
          "id": "f02-p7-s01-doc",
          "tabLabel": "Service Advisory",
          "genre": "notice",
          "badge": "PUBLIC UTILITY SERVICE ADVISORY",
          "title": "Planned Water Main Flushing in Bridgeport District",
          "meta": [
            [
              "Issued By",
              "Harborview Municipal Water Authority"
            ],
            [
              "Affected Streets",
              "Oakmont Street and Cedar Lane (Blocks 200-500)"
            ],
            [
              "Service Window",
              "Wednesday, April 15, 9:00 A.M. to 2:00 P.M."
            ]
          ],
          "paragraphs": [
            "Crews will conduct routine hydrant flushing along Oakmont Street and Cedar Lane on April 15 to clear sediment from supply pipes. Water service will remain on, though customers may notice temporary drops in water pressure and slight rust-colored discoloration.",
            "Avoid running dishwashers, washing machines, or commercial ice makers during this five-hour window to protect appliance filters. After 2:00 P.M., run cold-water taps for three to five minutes until the stream becomes clear. Do not open hot-water faucets first, as this may pull discolored water into water heater storage tanks."
          ],
          "footerNote": "If low pressure persists after 4:00 P.M., call Operations Dispatch at (503) 555-0192."
        }
      ],
      "questions": [
        {
          "id": "f02-q147",
          "family": "f02-q147-water-advisory-purpose",
          "number": 147,
          "docIndex": 0,
          "prompt": "What is the main purpose of the notice?",
          "skill": "p7.purpose-scanning",
          "skillTag": "Notice Main Purpose",
          "jaSkillTag": "お知らせの主目的把握",
          "evidence": [
            "routine hydrant flushing along Oakmont Street and Cedar Lane",
            "temporary drops in water pressure and slight rust-colored discoloration"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "To announce an emergency water shutoff on Oakmont Street",
              "explain": "Wrong: The notice explicitly states that the work is routine flushing and that water service will remain on throughout the maintenance period.",
              "jaExplain": "誤り: 計画的な定期作業であり、作業中も断水はせず給水は継続すると明記されています。",
              "explainMarks": [
                [
                  "The notice explicitly states that the work is routine flushing and that water service will remain on throughout the maintenance period",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "計画的な定期作業であり",
                  "cue"
                ],
                [
                  "作業中も断水はせず給水は継続すると明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To instruct local businesses to replace aging water heaters",
              "explain": "Wrong: Water heater storage tanks are mentioned only as equipment to protect by running cold taps first, not as items needing replacement.",
              "jaExplain": "誤り: 給湯器の貯湯タンクは濁り水の流入を防ぐ対象として触れられているだけで、交換指示ではありません。",
              "explainMarks": [
                [
                  "Water heater storage tanks are mentioned only as equipment to protect by running cold taps first",
                  "cue"
                ],
                [
                  "not as items needing replacement",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "給湯器の貯湯タンクは濁り水の流入を防ぐ対象として触れられているだけで",
                  "cue"
                ],
                [
                  "交換指示ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To warn customers of temporary effects from pipe maintenance",
              "explain": "Correct: Paraphrases routine hydrant flushing to clear pipe sediment and warns customers about temporary pressure drops and discoloration.",
              "jaExplain": "正解: 定期的な配水管洗浄（routine hydrant flushing）に伴う一時的な水圧低下や濁りについて周知する内容です。",
              "explainMarks": [
                [
                  "Paraphrases routine hydrant flushing to clear pipe sediment and warns customers about temporary pressure drops and discoloration",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定期的な配水管洗浄（routine hydrant flushing）に伴う一時的な水圧低下や濁りについて周知する内容です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To explain a new utility fee for commercial ice-maker inspections",
              "explain": "Wrong: Commercial ice makers are listed among appliances to avoid running during flushing; no inspection or fee is mentioned.",
              "jaExplain": "誤り: 業務用製氷機は作業中の使用を控える機器の例であり、点検や手数料の記載はありません。",
              "explainMarks": [
                [
                  "Commercial ice makers are listed among appliances to avoid running during flushing",
                  "cue"
                ],
                [
                  "no inspection or fee is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "業務用製氷機は作業中の使用を控える機器の例であり",
                  "cue"
                ],
                [
                  "点検や手数料の記載はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.main-purpose-audience",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q148",
          "family": "f02-q148-water-post-maintenance-action",
          "number": 148,
          "docIndex": 0,
          "prompt": "What should customers do after maintenance concludes at 2:00 P.M.?",
          "skill": "p7.procedural-detail",
          "skillTag": "Post-Service Instruction Detail",
          "jaSkillTag": "作業後の手順詳細確認",
          "evidence": [
            "After 2:00 P.M., run cold-water taps for three to five minutes until the stream becomes clear."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Let cold water flow from faucets for several minutes",
              "explain": "Correct: Directly paraphrases 'After 2:00 P.M., run cold-water taps for three to five minutes until the stream becomes clear.'",
              "jaExplain": "正解: 午後2時の作業終了後、水が透明になるまで冷水の蛇口を3〜5分間流し続けるよう指示されています。",
              "explainMarks": [
                [
                  "Directly paraphrases 'After 2:00 P.M., run cold-water taps for three to five minutes until the stream becomes clear.'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午後2時の作業終了後",
                  "answer"
                ],
                [
                  "水が透明になるまで冷水の蛇口を3〜5分間流し続けるよう指示されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Open hot-water taps before checking the cold-water line",
              "explain": "Wrong: Contradicts the explicit warning 'Do not open hot-water faucets first, as this may pull discolored water into water heater storage tanks.'",
              "jaExplain": "誤り: 給湯器の貯湯タンクに濁り水が引き込まれる恐れがあるため、お湯の蛇口を先に開けないよう明確に注意喚起されています。",
              "explainMarks": [
                [
                  "Contradicts the explicit warning 'Do not open hot-water faucets first, as this may pull discolored water into water heater storage tanks.'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "給湯器の貯湯タンクに濁り水が引き込まれる恐れがあるため",
                  "cue"
                ],
                [
                  "お湯の蛇口を先に開けないよう明確に注意喚起されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Run dishwashers on an empty cycle to clean internal filters",
              "explain": "Wrong: Customers are told not to run dishwashers during the five-hour window, with no instruction to run an empty rinse cycle afterward.",
              "jaExplain": "誤り: 食洗機は作業時間中の使用を控える機器として挙げられているのみで、終了後に空運転する指示はありません。",
              "explainMarks": [
                [
                  "Customers are told not to run dishwashers during the five-hour window",
                  "trap"
                ],
                [
                  "with no instruction to run an empty rinse cycle afterward",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "食洗機は作業時間中の使用を控える機器として挙げられているのみで",
                  "cue"
                ],
                [
                  "終了後に空運転する指示はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Call Operations Dispatch immediately to confirm clear water",
              "explain": "Wrong: The footer directs customers to call Operations Dispatch only if low water pressure persists after 4:00 P.M.",
              "jaExplain": "誤り: 運用指令窓口（Operations Dispatch）への連絡が必要なのは、午後4時を過ぎても水圧低下が続く場合に限られます。",
              "explainMarks": [
                [
                  "The footer directs customers to call Operations Dispatch only if low water pressure persists after 4:00 P.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運用指令窓口（Operations Dispatch）への連絡が必要なのは",
                  "cue"
                ],
                [
                  "午後4時を過ぎても水圧低下が続く場合に限られます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        }
      ]
    },
    {
      "id": "f02-p7-s02",
      "part": 7,
      "family": "f02-p7-set-linden-framing-voucher",
      "setType": "single",
      "range": [
        149,
        150
      ],
      "docs": [
        {
          "id": "f02-p7-s02-doc",
          "tabLabel": "Promotional Flyer",
          "genre": "ad",
          "badge": "SPRING PROMOTIONAL VOUCHER · SAVE 25%",
          "title": "Linden Street Frame & Print Gallery",
          "subtitle": "Custom Archival Framing, Canvas Stretching & Fine-Art Reproduction",
          "paragraphs": [
            "Refresh your reception suite or preserve prized photographs with custom archival framing crafted in our downtown workshop. Present this flyer at checkout to receive 25 percent off any custom hardwood or anodized aluminum frame order placed between May 1 and May 24."
          ],
          "bullets": [
            "Complimentary UV-protective glazing upgrade on custom framing orders exceeding $150.",
            "Five-day turnaround included on all in-stock moldings with no rush fee.",
            "Valid for in-store orders only; excludes ready-made tabletop frames and artwork restoration services."
          ],
          "footerNote": "Limit one voucher per household or business account. Offer cannot be combined with corporate volume discounts. Open Tuesday through Saturday, 10:00 A.M. to 6:00 P.M., at 88 Linden Street."
        }
      ],
      "questions": [
        {
          "id": "f02-q149",
          "family": "f02-q149-framing-discount-eligibility",
          "number": 149,
          "docIndex": 0,
          "prompt": "Which order qualifies for the 25 percent discount?",
          "skill": "p7.condition-exception",
          "skillTag": "Promotional Eligibility Rule",
          "jaSkillTag": "クーポン適用条件の判定",
          "evidence": [
            "25 percent off any custom hardwood or anodized aluminum frame order placed between May 1 and May 24",
            "Valid for in-store orders only; excludes ready-made tabletop frames and artwork restoration services."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "A ready-made tabletop frame purchased in the store on May 12",
              "explain": "Wrong: Bullet 3 explicitly states that the offer excludes ready-made tabletop frames.",
              "jaExplain": "誤り: 箇条書き3で既製品の卓上フレーム（ready-made tabletop frames）は割引対象外と明記されています。",
              "explainMarks": [
                [
                  "Bullet 3 explicitly states that the offer excludes ready-made tabletop frames",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "箇条書き3で既製品の卓上フレーム（ready-made tabletop frames）は割引対象外と明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A custom aluminum frame ordered at the shop on May 18",
              "explain": "Correct: Meets all three rules: custom anodized aluminum frame, placed in-store, and within the May 1 to May 24 promotional period.",
              "jaExplain": "正解: 5月1日〜24日の期間内に店頭で注文するカスタムアルミフレームであり、すべての適用条件を満たします。",
              "explainMarks": [
                [
                  "Meets all three rules: custom anodized aluminum frame",
                  "answer"
                ],
                [
                  "within the May 1 to May 24 promotional period",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5月1日〜24日の期間内に店頭で注文するカスタムアルミフレームであり",
                  "answer"
                ],
                [
                  "すべての適用条件を満たします",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A custom hardwood frame ordered through the gallery website on May 20",
              "explain": "Wrong: Bullet 3 restricts the promotion to in-store orders only, disqualifying online purchases.",
              "jaExplain": "誤り: 割引は店頭注文限定（in-store orders only）のため、ウェブサイト経由の注文は対象外です。",
              "explainMarks": [
                [
                  "Bullet 3 restricts the promotion to in-store orders only",
                  "cue"
                ],
                [
                  "disqualifying online purchases",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "割引は店頭注文限定（in-store orders only）のため",
                  "cue"
                ],
                [
                  "ウェブサイト経由の注文は対象外です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An oil painting restoration service booked at the counter on May 6",
              "explain": "Wrong: Bullet 3 explicitly excludes artwork restoration services from the 25 percent voucher.",
              "jaExplain": "誤り: 美術品修復サービス（artwork restoration services）は割引対象外と記載されています。",
              "explainMarks": [
                [
                  "Bullet 3 explicitly excludes artwork restoration services from the 25 percent voucher",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "美術品修復サービス（artwork restoration services）は割引対象外と記載されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.quantifier-inflation"
        },
        {
          "id": "f02-q150",
          "family": "f02-q150-framing-spending-bonus",
          "number": 150,
          "docIndex": 0,
          "prompt": "What additional benefit is given to customers who spend more than $150?",
          "skill": "p7.paraphrase-condition",
          "skillTag": "Spending Threshold Paraphrase",
          "jaSkillTag": "購入額条件の特典言い換え",
          "evidence": [
            "Complimentary UV-protective glazing upgrade on custom framing orders exceeding $150."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Eligibility for corporate volume pricing on the same invoice",
              "explain": "Wrong: The footer states that the promotional offer cannot be combined with corporate volume discounts.",
              "jaExplain": "誤り: 注記にて法人向け大口割引との併用は不可と明記されています。",
              "explainMarks": [
                [
                  "The footer states that the promotional offer cannot be combined with corporate volume discounts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "注記にて法人向け大口割引との併用は不可と明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A second voucher that can be shared with another department",
              "explain": "Wrong: The footer sets a limit of one voucher per household or business account.",
              "jaExplain": "誤り: 1世帯または1法人アカウントにつきクーポン1枚限りという制限があります。",
              "explainMarks": [
                [
                  "The footer sets a limit of one voucher per household or business account",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1世帯または1法人アカウントにつきクーポン1枚限りという制限があります",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Free Monday morning delivery to downtown offices",
              "explain": "Wrong: No delivery service is mentioned, and the gallery is open Tuesday through Saturday (closed Mondays).",
              "jaExplain": "誤り: 配達サービスの記載はなく、店舗も火曜〜土曜営業のため月曜は休業日です。",
              "explainMarks": [
                [
                  "No delivery service is mentioned",
                  "trap"
                ],
                [
                  "the gallery is open Tuesday through Saturday (closed Mondays)",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配達サービスの記載はなく",
                  "cue"
                ],
                [
                  "店舗も火曜〜土曜営業のため月曜は休業日です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Complimentary glass that shields art from ultraviolet light",
              "explain": "Correct: Paraphrases 'Complimentary UV-protective glazing upgrade' for orders exceeding $150.",
              "jaExplain": "正解: 150ドル超の注文に無料で付く紫外線防止ガラスへのアップグレード（Complimentary UV-protective glazing upgrade）の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'Complimentary UV-protective glazing upgrade' for orders exceeding $150.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "150ドル超の注文に無料で付く紫外線防止ガラスへのアップグレード（Complimentary UV-protective glazing upgrade）の言い換えです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.quantifier-inflation"
        }
      ]
    },
    {
      "id": "f02-p7-s03",
      "part": 7,
      "family": "f02-p7-set-verbena-bakery-chat",
      "setType": "single",
      "range": [
        151,
        153
      ],
      "docs": [
        {
          "id": "f02-p7-s03-doc",
          "tabLabel": "Text Message Chain",
          "genre": "chat",
          "badge": "WORKPLACE CHAT · VERBENA ARTISAN BAKERY",
          "title": "Afternoon Catering Dispatch: Haruka Nishimura & Devon Brooks",
          "messages": [
            {
              "sender": "Haruka Nishimura",
              "time": "2:08 P.M.",
              "alt": false,
              "text": "Hi Devon, I just finished boxing the 60 savory scones and lemon tarts for the Halcyon Architecture reception. Are you back from the Midtown drop-off yet?"
            },
            {
              "sender": "Devon Brooks",
              "time": "2:10 P.M.",
              "alt": true,
              "text": "I am pulling into the alley behind the kitchen now, but the check-engine light came on two blocks ago and the van is shuddering in second gear. I do not think it is safe to take it up Highway 9."
            },
            {
              "sender": "Haruka Nishimura",
              "time": "2:12 P.M.",
              "alt": false,
              "text": "Oh no, definitely do not drive it on the highway. Their reception begins at 3:30 P.M., and they asked us to set up the pastry platters at least twenty minutes early. Can we book a rush courier?"
            },
            {
              "sender": "Devon Brooks",
              "time": "2:13 P.M.",
              "alt": true,
              "text": "I checked QuickDrop on my phone while waiting at the light. Because of the rainstorm, they quoted a 90-minute wait for a cargo van."
            },
            {
              "sender": "Haruka Nishimura",
              "time": "2:14 P.M.",
              "alt": false,
              "text": "My station wagon is parked in Lot B with the rear seats already folded flat."
            },
            {
              "sender": "Devon Brooks",
              "time": "2:16 P.M.",
              "alt": true,
              "text": "You are a lifesaver! Let me call the repair garage about our van while we load your trunk so we can head out by 2:30."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q151",
          "family": "f02-q151-bakery-van-problem",
          "number": 151,
          "docIndex": 0,
          "prompt": "Why does Mr. Brooks advise against using the bakery's van for the Halcyon Architecture delivery?",
          "skill": "p7.chat-detail",
          "skillTag": "Chat Problem Detail",
          "jaSkillTag": "チャット内のトラブル原因把握",
          "evidence": [
            "the check-engine light came on two blocks ago and the van is shuddering in second gear"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "The vehicle is experiencing mechanical trouble.",
              "explain": "Correct: Paraphrases his 2:10 P.M. report that the check-engine light turned on and the van is shuddering in second gear.",
              "jaExplain": "正解: エンジン警告灯が点灯し、2速で車体が振動しているため高速道路走行は危険だと報告しています。",
              "explainMarks": [
                [
                  "Paraphrases his 2:10 P.M. report that the check-engine light turned on and the van is shuddering in second gear",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エンジン警告灯が点灯し",
                  "answer"
                ],
                [
                  "2速で車体が振動しているため高速道路走行は危険だと報告しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The van is still stuck in traffic near Midtown.",
              "explain": "Wrong: At 2:10 P.M., he says he is already pulling into the alley behind the bakery's kitchen.",
              "jaExplain": "誤り: 2:10 P.M. 時点で既に店の厨房裏の路地へ戻ってきています。",
              "explainMarks": [
                [
                  "At 2:10 P.M.",
                  "cue"
                ],
                [
                  "he says he is already pulling into the alley behind the bakery's kitchen",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2:10 P.M. 時点で既に店の厨房裏の路地へ戻ってきています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Highway 9 has been closed because of the rainstorm.",
              "explain": "Wrong: The rainstorm caused a 90-minute courier delay at QuickDrop; Highway 9 itself is not closed.",
              "jaExplain": "誤り: 豪雨による影響は配送業者（QuickDrop）の90分待ちであり、Highway 9 の通行止めは述べられていません。",
              "explainMarks": [
                [
                  "The rainstorm caused a 90-minute courier delay at QuickDrop",
                  "cue"
                ],
                [
                  "Highway 9 itself is not closed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "豪雨による影響は配送業者（QuickDrop）の90分待ちであり",
                  "cue"
                ],
                [
                  "Highway 9 の通行止めは述べられていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its cargo area cannot fit sixty pastry boxes.",
              "explain": "Wrong: Capacity is never an issue with the bakery's van; safety on the highway due to engine/gear shuddering is.",
              "jaExplain": "誤り: 積載量不足ではなく、故障による走行安全性の問題です。",
              "explainMarks": [
                [
                  "Capacity is never an issue with the bakery's van",
                  "trap"
                ],
                [
                  "safety on the highway due to engine/gear shuddering is",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "積載量不足ではなく",
                  "trap"
                ],
                [
                  "故障による走行安全性の問題です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q152",
          "family": "f02-q152-bakery-writer-intention",
          "number": 152,
          "docIndex": 0,
          "prompt": "At 2:14 P.M., what does Ms. Nishimura mean when she writes, \"My station wagon is parked in Lot B with the rear seats already folded flat\"?",
          "skill": "p7.chat-intention",
          "skillTag": "Chat Writer Intention",
          "jaSkillTag": "チャット発話者の意図問題",
          "evidence": [
            "My station wagon is parked in Lot B with the rear seats already folded flat.",
            "Let me call the repair garage about our van while we load your trunk so we can head out by 2:30."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "She needs Mr. Brooks to move her car before the courier arrives.",
              "explain": "Wrong: They decide against using the delayed courier; Mr. Brooks's 2:16 P.M. reply confirms they will load her trunk themselves.",
              "jaExplain": "誤り: 外部配送業者は使わない流れになっており、駐車場所を空ける依頼ではありません。",
              "explainMarks": [
                [
                  "They decide against using the delayed courier",
                  "cue"
                ],
                [
                  "Mr. Brooks's 2:16 P.M. reply confirms they will load her trunk themselves",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "外部配送業者は使わない流れになっており",
                  "cue"
                ],
                [
                  "駐車場所を空ける依頼ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She left the catering platters in her car earlier that morning.",
              "explain": "Wrong: At 2:08 P.M., she states she just finished boxing the scones and tarts, not that she left them in her car earlier.",
              "jaExplain": "誤り: 2:08 P.M. にスコーンとタルトの箱詰めを終えたばかりであり、朝に車内へ置き忘れた話ではありません。",
              "explainMarks": [
                [
                  "she states she just finished boxing the scones and tarts",
                  "cue"
                ],
                [
                  "not that she left them in her car earlier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2:08 P.M. にスコーンとタルトの箱詰めを終えたばかりであり",
                  "cue"
                ],
                [
                  "朝に車内へ置き忘れた話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She can deliver the catering order in her own car.",
              "explain": "Correct: Right after learning QuickDrop has a 90-minute wait, she points out her station wagon has room ready to haul the boxes, and Mr. Brooks immediately replies 'You are a lifesaver!' and plans to load her trunk.",
              "jaExplain": "正解: バンが故障し外部の配送業者も90分待ちという状況を受け、後部座席を倒した自分の車ですぐ配達できると申し出ており、直後にブルックス氏が感謝して積み込みを提案しています。",
              "explainMarks": [
                [
                  "Right after learning QuickDrop has a 90-minute wait",
                  "answer"
                ],
                [
                  "she points out her station wagon has room ready to haul the boxes",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バンが故障し外部の配送業者も90分待ちという状況を受け",
                  "answer"
                ],
                [
                  "後部座席を倒した自分の車ですぐ配達できると申し出ており",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She wants Mr. Brooks to drive her car to the repair garage.",
              "explain": "Wrong: The repair garage is for the bakery's delivery van, not her station wagon.",
              "jaExplain": "誤り: 修理工場へ連絡するのはベーカリーの配送バンについてであり、彼女の自家用車ではありません。",
              "explainMarks": [
                [
                  "The repair garage is for the bakery's delivery van",
                  "cue"
                ],
                [
                  "not her station wagon",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "修理工場へ連絡するのはベーカリーの配送バンについてであり",
                  "cue"
                ],
                [
                  "彼女の自家用車ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.chat-writer-intent",
          "distractorEngine": "trap.p7.unverified-extrapolation"
        },
        {
          "id": "f02-q153",
          "family": "f02-q153-bakery-setup-deadline",
          "number": 153,
          "docIndex": 0,
          "prompt": "By what time did Halcyon Architecture request that the pastry platters be set up?",
          "skill": "p7.timestamp-calculation",
          "skillTag": "Time Calculation Detail",
          "jaSkillTag": "基準時刻からの逆算",
          "evidence": [
            "Their reception begins at 3:30 P.M., and they asked us to set up the pastry platters at least twenty minutes early."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "2:30 P.M.",
              "explain": "Wrong: 2:30 P.M. is when Ms. Nishimura and Mr. Brooks aim to depart from the bakery, not the client's setup deadline.",
              "jaExplain": "誤り: 2:30 P.M. はベーカリーからの出発目標時刻です。",
              "explainMarks": [
                [
                  "2:30 P.M. is when Ms. Nishimura and Mr. Brooks aim to depart from the bakery",
                  "cue"
                ],
                [
                  "not the client's setup deadline",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2:30 P.M. はベーカリーからの出発目標時刻です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "3:10 P.M.",
              "explain": "Correct: Subtracting twenty minutes from the 3:30 P.M. reception start time gives a setup deadline of 3:10 P.M.",
              "jaExplain": "正解: レセプション開始の 3:30 P.M. より20分前までなので、3:10 P.M. が設営期限です。",
              "explainMarks": [
                [
                  "Subtracting twenty minutes from the 3:30 P.M. reception start time gives a setup deadline of 3:10 P.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レセプション開始の 3:30 P.M. より20分前までなので",
                  "answer"
                ],
                [
                  "3:10 P.M. が設営期限です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "3:30 P.M.",
              "explain": "Wrong: 3:30 P.M. is when the reception itself starts; the client asked for setup at least twenty minutes beforehand.",
              "jaExplain": "誤り: 3:30 P.M. はレセプション本体の開始時刻であり、設営完了はその20分前までです。",
              "explainMarks": [
                [
                  "3:30 P.M. is when the reception itself starts",
                  "cue"
                ],
                [
                  "the client asked for setup at least twenty minutes beforehand",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3:30 P.M. はレセプション本体の開始時刻であり",
                  "cue"
                ],
                [
                  "設営完了はその20分前までです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "3:45 P.M.",
              "explain": "Wrong: Reflects roughly adding QuickDrop's rejected 90-minute wait to 2:13 P.M., which would miss the reception start.",
              "jaExplain": "誤り: 2:13 P.M. に配送業者の90分待ちを足した目安時刻に近いひっかけで、レセプション開始時刻（3:30 P.M.）を過ぎてしまいます。",
              "explainMarks": [
                [
                  "Reflects roughly adding QuickDrop's rejected 90-minute wait to 2:13 P.M.",
                  "cue"
                ],
                [
                  "which would miss the reception start",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2:13 P.M. に配送業者の90分待ちを足した目安時刻に近いひっかけで",
                  "trap"
                ],
                [
                  "レセプション開始時刻（3:30 P.M.）を過ぎてしまいます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math",
          "distractorEngine": "trap.p7.timeframe-shift",
          "l1TrapId": "l1.numbers-dates-teenty"
        }
      ]
    },
    {
      "id": "f02-p7-s04",
      "part": 7,
      "family": "f02-p7-set-bramwell-scanner-email",
      "setType": "single",
      "range": [
        154,
        156
      ],
      "docs": [
        {
          "id": "f02-p7-s04-doc",
          "tabLabel": "Internal E-Mail",
          "genre": "email",
          "badge": "INTERNAL OPERATIONS E-MAIL",
          "title": "Transition to Series-4 Handheld Inventory Scanners",
          "meta": [
            [
              "To",
              "All Warehouse & Fulfillment Supervisors"
            ],
            [
              "From",
              "Marcus Delgado, Operations Systems Lead"
            ],
            [
              "Date",
              "September 2"
            ],
            [
              "Subject",
              "Transition to Series-4 Handheld Inventory Scanners"
            ]
          ],
          "paragraphs": [
            "Dear Supervisors,",
            "Beginning Monday, September 14, all three distribution aisles at our Columbus facility will switch from legacy laser barcode readers to the new Series-4 optical scanners. The upgraded units read scuffed shipping labels reliably in low light and sync bin counts directly to our enterprise inventory ledger in real time, eliminating the end-of-shift dock uploads that currently delay overnight freight manifests.",
            "Before the rollout, each shift supervisor must ensure that every associate completes a 40-minute hands-on calibration workshop in Training Room 2C. Sessions will be held on September 8, 9, and 10 at 7:00 A.M., 1:00 P.M., and 4:30 P.M. Please enter your team members' chosen time slots on the Operations Intranet by Friday, September 4, at 5:00 P.M. so the IT trainer can prepare enough loaner handsets.",
            "Legacy chargers and battery cradles will remain mounted at Bay 4 through September 21 as a temporary backup, after which Facilities will uninstall and recycle the old units. If any associate on medical leave misses next week's sessions, please e-mail me directly to schedule an individual briefing when they return.",
            "Best regards, Marcus Delgado"
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q154",
          "family": "f02-q154-scanner-upgrade-benefit",
          "number": 154,
          "docIndex": 0,
          "prompt": "What benefit of the Series-4 scanners is noted in the e-mail?",
          "skill": "p7.paraphrase-detail",
          "skillTag": "Feature Benefit Paraphrase",
          "jaSkillTag": "新機器の利点パラフレーズ",
          "evidence": [
            "sync bin counts directly to our enterprise inventory ledger in real time, eliminating the end-of-shift dock uploads"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "They recharge faster on the existing Bay 4 battery cradles.",
              "explain": "Wrong: Bay 4 cradles belong to the legacy units and will be uninstalled and recycled after September 21.",
              "jaExplain": "誤り: Bay 4 の充電台は旧機種用であり、9月21日を過ぎると撤去・リサイクルされます。",
              "explainMarks": [
                [
                  "Bay 4 cradles belong to the legacy units and will be uninstalled and recycled after September 21.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Bay 4 の充電台は旧機種用であり",
                  "cue"
                ],
                [
                  "9月21日を過ぎると撤去・リサイクルされます",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They print replacement barcode stickers for worn cartons.",
              "explain": "Wrong: The scanners read scuffed labels in low light; they do not print replacement stickers.",
              "jaExplain": "誤り: 擦れたラベルを暗所でも読み取れる機能であり、ラベル印刷機能ではありません。",
              "explainMarks": [
                [
                  "The scanners read scuffed labels in low light",
                  "cue"
                ],
                [
                  "they do not print replacement stickers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "擦れたラベルを暗所でも読み取れる機能であり",
                  "cue"
                ],
                [
                  "ラベル印刷機能ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They can be calibrated remotely without attending a workshop.",
              "explain": "Wrong: Every associate must complete a 40-minute hands-on calibration workshop in Training Room 2C.",
              "jaExplain": "誤り: 全従業員が研修室2Cで40分の実技ワークショップを受ける必要があります。",
              "explainMarks": [
                [
                  "Every associate must complete a 40-minute hands-on calibration workshop in Training Room 2C",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全従業員が研修室2Cで40分の実技ワークショップを受ける必要があります",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They update inventory records immediately during a shift.",
              "explain": "Correct: Paraphrases 'sync bin counts directly to our enterprise inventory ledger in real time, eliminating the end-of-shift dock uploads'.",
              "jaExplain": "正解: シフト終了後のドック同期を不要にし、在庫台帳へリアルタイムで即時反映できる利点と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'sync bin counts directly to our enterprise inventory ledger in real time, eliminating the end-of-shift dock uploads'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シフト終了後のドック同期を不要にし",
                  "answer"
                ],
                [
                  "在庫台帳へリアルタイムで即時反映できる利点と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q155",
          "family": "f02-q155-scanner-supervisor-deadline",
          "number": 155,
          "docIndex": 0,
          "prompt": "What are supervisors asked to complete by September 4?",
          "skill": "p7.action-deadline",
          "skillTag": "Action & Deadline Scanning",
          "jaSkillTag": "期限付き依頼事項の確認",
          "evidence": [
            "Please enter your team members' chosen time slots on the Operations Intranet by Friday, September 4, at 5:00 P.M."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Collect legacy laser scanners from all three distribution aisles",
              "explain": "Wrong: Legacy units stay available as a backup through September 21, and Facilities handles removal.",
              "jaExplain": "誤り: 旧機器は9月21日までバックアップとして残り、撤去は施設管理部門が行います。",
              "explainMarks": [
                [
                  "Legacy units stay available as a backup through September 21",
                  "cue"
                ],
                [
                  "Facilities handles removal",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "旧機器は9月21日までバックアップとして残り",
                  "cue"
                ],
                [
                  "撤去は施設管理部門が行います",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Register their staff's preferred training sessions online",
              "explain": "Correct: Paraphrases entering team members' chosen workshop time slots on the Operations Intranet by September 4 at 5:00 P.M.",
              "jaExplain": "正解: 9月4日午後5時までに、チームの研修希望枠をイントラネットへ登録する依頼です。",
              "explainMarks": [
                [
                  "Paraphrases entering team members' chosen workshop time slots on the Operations Intranet by September 4 at 5:00 P.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9月4日午後5時までに",
                  "answer"
                ],
                [
                  "チームの研修希望枠をイントラネットへ登録する依頼です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Distribute loaner handsets to associates in Training Room 2C",
              "explain": "Wrong: The IT trainer prepares the loaner handsets based on the intranet sign-ups.",
              "jaExplain": "誤り: 貸出端末の準備はITトレーナーの担当です。",
              "explainMarks": [
                [
                  "The IT trainer prepares the loaner handsets based on the intranet sign-ups",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貸出端末の準備はITトレーナーの担当です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Submit a list of associates currently on medical leave",
              "explain": "Wrong: Supervisors only need to e-mail Mr. Delgado to arrange an individual briefing once a returning associate misses next week's sessions.",
              "jaExplain": "誤り: 病欠者の個別説明会は復職時に直接メールで調整する仕組みで、9月4日締切の一覧提出ではありません。",
              "explainMarks": [
                [
                  "Supervisors only need to e-mail Mr. Delgado to arrange an individual briefing once a returning associate misses next week's sessions",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "病欠者の個別説明会は復職時に直接メールで調整する仕組みで",
                  "cue"
                ],
                [
                  "9月4日締切の一覧提出ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next",
          "distractorEngine": "trap.p7.timeframe-shift"
        },
        {
          "id": "f02-q156",
          "family": "f02-q156-scanner-legacy-fallback",
          "number": 156,
          "docIndex": 0,
          "prompt": "What is indicated about the legacy barcode scanning equipment?",
          "skill": "p7.date-inference",
          "skillTag": "One-Step Date Inference",
          "jaSkillTag": "日付比較による推論",
          "evidence": [
            "Beginning Monday, September 14, all three distribution aisles at our Columbus facility will switch",
            "Legacy chargers and battery cradles will remain mounted at Bay 4 through September 21 as a temporary backup"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "It will remain available as a backup for one week after the rollout.",
              "explain": "Correct: The switch begins September 14 and legacy equipment stays mounted as a temporary backup through September 21 (seven days / one week).",
              "jaExplain": "正解: 切り替え開始の9月14日から9月21日までの1週間、予備（temporary backup）として残されます。",
              "explainMarks": [
                [
                  "The switch begins September 14 and legacy equipment stays mounted as a temporary backup through September 21 (seven days / one week)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "切り替え開始の9月14日から9月21日までの1週間",
                  "answer"
                ],
                [
                  "予備（temporary backup）として残されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It will be shipped to a smaller regional warehouse after September 21.",
              "explain": "Wrong: Paragraph 3 states Facilities will uninstall and recycle the old units, not relocate them.",
              "jaExplain": "誤り: 別倉庫への移設ではなく、撤去後にリサイクルされます。",
              "explainMarks": [
                [
                  "Paragraph 3 states Facilities will uninstall and recycle the old units",
                  "cue"
                ],
                [
                  "not relocate them",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別倉庫への移設ではなく",
                  "trap"
                ],
                [
                  "撤去後にリサイクルされます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It has already stopped uploading overnight freight manifests.",
              "explain": "Wrong: End-of-shift dock uploads currently delay freight manifests, meaning the system still operates but slowly.",
              "jaExplain": "誤り: 停止したのではなく、シフト終了後のドック同期によって夜間積荷目録の作成が遅れている状態です。",
              "explainMarks": [
                [
                  "End-of-shift dock uploads currently delay freight manifests",
                  "cue"
                ],
                [
                  "meaning the system still operates but slowly",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "停止したのではなく",
                  "trap"
                ],
                [
                  "シフト終了後のドック同期によって夜間積荷目録の作成が遅れている状態です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It will continue to be used exclusively in Distribution Aisle 3.",
              "explain": "Wrong: Paragraph 1 specifies that all three distribution aisles will transition to the Series-4 scanners on September 14.",
              "jaExplain": "誤り: 3つすべての配送通路が新スキャナーへ移行すると明記されています。",
              "explainMarks": [
                [
                  "Paragraph 1 specifies that all three distribution aisles will transition to the Series-4 scanners on September 14.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3つすべての配送通路が新スキャナーへ移行すると明記されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.inference-implied",
          "distractorEngine": "trap.p7.timeframe-shift"
        }
      ]
    },
    {
      "id": "f02-p7-s05",
      "part": 7,
      "family": "f02-p7-set-nordicdesk-review",
      "setType": "single",
      "range": [
        157,
        159
      ],
      "docs": [
        {
          "id": "f02-p7-s05-doc",
          "tabLabel": "Customer Review",
          "genre": "review",
          "badge": "VERIFIED BUYER REVIEW · 4 / 5 STARS",
          "title": "NordicDesk Studio Standing Desk Converter (Model N-42)",
          "meta": [
            [
              "Reviewer",
              "laura_b_austin"
            ],
            [
              "Posted",
              "June 19"
            ],
            [
              "Finish",
              "Natural Birch"
            ]
          ],
          "paragraphs": [
            "Our boutique architectural practice ordered six N-42 converters last month so our drafting team could alternate between sitting and standing without replacing our custom oak tables. Out of the box, the build quality immediately impressed everyone: the weighted steel base never wobbles even when lifting two 27-inch monitors, and the pneumatic gas spring raises the upper platform smoothly with a light squeeze of the side lever.",
            "Setup took under ten minutes per workstation because the main frame ships fully assembled; we only had to bolt on the detachable keyboard tray using the included hex wrench. Another practical feature is the recessed slot along the front edge, which holds reference tablets or folded blueprints at a comfortable reading angle while desk cables route neatly through the rear grommet.",
            "The sole drawback we encountered concerns the lowest resting position. Even fully lowered, the keyboard tray sits roughly two centimeters above the tabletop, which led two of our shorter drafters to buy angled wrist rests separately. Aside from that minor ergonomic issue, the N-42 delivers dependable stability at half the price of motorized full-frame standing desks, and we have already approved a second order for our accounting staff."
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q157",
          "family": "f02-q157-desk-purchase-reason",
          "number": 157,
          "docIndex": 0,
          "prompt": "Why did the reviewer's firm purchase desk converters rather than full standing desks?",
          "skill": "p7.paraphrase-cause",
          "skillTag": "Purchase Motivation Paraphrase",
          "jaSkillTag": "購入動機の言い換え把握",
          "evidence": [
            "so our drafting team could alternate between sitting and standing without replacing our custom oak tables"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Motorized desks were temporarily out of stock from the supplier.",
              "explain": "Wrong: No stock shortage is mentioned; motorized desks are only referenced in a price comparison.",
              "jaExplain": "誤り: 在庫切れの記載はなく、電動デスクは価格比較として言及されているだけです。",
              "explainMarks": [
                [
                  "No stock shortage is mentioned",
                  "trap"
                ],
                [
                  "motorized desks are only referenced in a price comparison",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在庫切れの記載はなく",
                  "cue"
                ],
                [
                  "電動デスクは価格比較として言及されているだけです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Their drafting room lacked enough power outlets for motorized frames.",
              "explain": "Wrong: Electrical outlets are never cited as a reason; cables are only mentioned in relation to the rear grommet.",
              "jaExplain": "誤り: コンセント不足は述べられておらず、ケーブルへの言及は後部配線穴に関する記述のみです。",
              "explainMarks": [
                [
                  "Electrical outlets are never cited as a reason",
                  "trap"
                ],
                [
                  "cables are only mentioned in relation to the rear grommet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "コンセント不足は述べられておらず",
                  "cue"
                ],
                [
                  "ケーブルへの言及は後部配線穴に関する記述のみです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They wanted staff to stand while keeping their existing wooden tables.",
              "explain": "Correct: Directly paraphrases 'alternate between sitting and standing without replacing our custom oak tables'.",
              "jaExplain": "正解: 特注のオーク材テーブルを買い替えずに立位・座位を切り替えられるようにしたという記述と一致します。",
              "explainMarks": [
                [
                  "Directly paraphrases 'alternate between sitting and standing without replacing our custom oak tables'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "特注のオーク材テーブルを買い替えずに立位・座位を切り替えられるようにしたという記述と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Full standing desks could not support dual 27-inch monitors safely.",
              "explain": "Wrong: The reviewer praises the N-42 for lifting two 27-inch monitors without wobbling, without claiming full desks fail to do so.",
              "jaExplain": "誤り: N-42が27インチモニター2台を安定して支えるという評価であり、フルサイズ昇降デスクの耐荷重不足は書かれていません。",
              "explainMarks": [
                [
                  "The reviewer praises the N-42 for lifting two 27-inch monitors without wobbling",
                  "cue"
                ],
                [
                  "without claiming full desks fail to do so",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "N-42が27インチモニター2台を安定して支えるという評価であり",
                  "cue"
                ],
                [
                  "フルサイズ昇降デスクの耐荷重不足は書かれていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.unverified-extrapolation"
        },
        {
          "id": "f02-q158",
          "family": "f02-q158-desk-assembly-step",
          "number": 158,
          "docIndex": 0,
          "prompt": "Which part did the reviewer's team have to attach during setup?",
          "skill": "p7.specific-detail",
          "skillTag": "Assembly Detail Scanning",
          "jaSkillTag": "組み立て手順の詳細確認",
          "evidence": [
            "the main frame ships fully assembled; we only had to bolt on the detachable keyboard tray using the included hex wrench"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "The weighted steel base",
              "explain": "Wrong: The weighted steel base is part of the main frame that ships fully assembled.",
              "jaExplain": "誤り: 本体フレームは組み立て済みで届くため、ベースを取り付ける作業は不要でした。",
              "explainMarks": [
                [
                  "The weighted steel base is part of the main frame that ships fully assembled",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "本体フレームは組み立て済みで届くため",
                  "cue"
                ],
                [
                  "ベースを取り付ける作業は不要でした",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The pneumatic gas spring",
              "explain": "Wrong: The gas spring and side lever come pre-installed inside the main frame.",
              "jaExplain": "誤り: ガススプリングも本体に組み込み済みです。",
              "explainMarks": [
                [
                  "The gas spring and side lever come pre-installed inside the main frame",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ガススプリングも本体に組み込み済みです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The rear cable grommet",
              "explain": "Wrong: The rear grommet is a built-in cable pass-through, not a separate component attached during setup.",
              "jaExplain": "誤り: 後部配線穴は本体に元から備わっている仕様です。",
              "explainMarks": [
                [
                  "The rear grommet is a built-in cable pass-through",
                  "cue"
                ],
                [
                  "not a separate component attached during setup",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "後部配線穴は本体に元から備わっている仕様です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The detachable keyboard tray",
              "explain": "Correct: Paragraph 2 explicitly states they only had to bolt on the detachable keyboard tray with the included hex wrench.",
              "jaExplain": "正解: 付属の六角レンチで着脱式キーボードトレイをボルト留めするだけで設置できたと明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 explicitly states they only had to bolt on the detachable keyboard tray with the included hex wrench",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "付属の六角レンチで着脱式キーボードトレイをボルト留めするだけで設置できたと明記されています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q159",
          "family": "f02-q159-desk-review-drawback",
          "number": 159,
          "docIndex": 0,
          "prompt": "What drawback does the reviewer mention about the Model N-42?",
          "skill": "p7.complaint-paraphrase",
          "skillTag": "Negative Feedback Paraphrase",
          "jaSkillTag": "不満点の言い換え把握",
          "evidence": [
            "Even fully lowered, the keyboard tray sits roughly two centimeters above the tabletop"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "The side lever feels stiff when raising heavy monitors.",
              "explain": "Wrong: Paragraph 1 notes the gas spring raises the platform smoothly with just a light squeeze of the side lever.",
              "jaExplain": "誤り: レバーを軽く握るだけで滑らかに昇降すると高く評価しています。",
              "explainMarks": [
                [
                  "Paragraph 1 notes the gas spring raises the platform smoothly with just a light squeeze of the side lever",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レバーを軽く握るだけで滑らかに昇降すると高く評価しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The lowered tray sits slightly above the tabletop.",
              "explain": "Correct: Paraphrases 'Even fully lowered, the keyboard tray sits roughly two centimeters above the tabletop'.",
              "jaExplain": "正解: 最も下げた状態でもキーボードトレイが天板より約2センチ高い位置に残る点が唯一の欠点と述べられています。",
              "explainMarks": [
                [
                  "Paraphrases 'Even fully lowered, the keyboard tray sits roughly two centimeters above the tabletop'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最も下げた状態でもキーボードトレイが天板より約2センチ高い位置に残る点が唯一の欠点と述べられています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The included hex wrench did not fit the tray bolts properly.",
              "explain": "Wrong: Setup took under ten minutes using the included hex wrench with no tool issues reported.",
              "jaExplain": "誤り: 付属レンチの不具合は記載されておらず、10分未満で組み立て完了しています。",
              "explainMarks": [
                [
                  "Setup took under ten minutes using the included hex wrench with no tool issues reported",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "付属レンチの不具合は記載されておらず",
                  "cue"
                ],
                [
                  "10分未満で組み立て完了しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The unit costs too much to order for additional departments.",
              "explain": "Wrong: It costs half as much as motorized desks, and the firm already approved a second order for accounting staff.",
              "jaExplain": "誤り: 電動デスクの半額で、経理部門向けに追加発注も承認済みです。",
              "explainMarks": [
                [
                  "It costs half as much as motorized desks",
                  "cue"
                ],
                [
                  "the firm already approved a second order for accounting staff",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電動デスクの半額で",
                  "cue"
                ],
                [
                  "経理部門向けに追加発注も承認済みです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.quantifier-inflation"
        }
      ]
    },
    {
      "id": "f02-p7-s06",
      "part": 7,
      "family": "f02-p7-set-vanguard-security-memo",
      "setType": "single",
      "range": [
        160,
        162
      ],
      "docs": [
        {
          "id": "f02-p7-s06-doc",
          "tabLabel": "Internal Memo",
          "genre": "memo",
          "badge": "INTERNAL MEMORANDUM · SECURITY & COMPLIANCE",
          "title": "Revised Campus Visitor and Contractor Access Procedures",
          "meta": [
            [
              "To",
              "All Department Managers and Lab Leads"
            ],
            [
              "From",
              "Kavita Subramanian, Director of Corporate Security"
            ],
            [
              "Date",
              "October 5"
            ],
            [
              "Effective",
              "October 19"
            ]
          ],
          "paragraphs": [
            "Following our recent ISO facility audit, Vanguard Diagnostics is updating guest check-in protocols across the North and South Research Wings effective October 19. All non-employee visitors, including equipment vendors, external auditors, and prospective job candidates, must now be pre-registered in the GatePass Portal at least 24 hours before arrival.",
            "Upon checking in at the Main Reception Desk, guests will present government-issued photo identification and sign a digital nondisclosure acknowledgment on the lobby kiosk before receiving a color-coded temporary badge. Yellow badges grant access to administrative conference rooms on Floors 1 and 2, whereas blue badges are required for escorted entry into clean-room laboratories on Floors 3 and 4. Host employees must accompany blue-badge guests at all times and collect their badges before departure.",
            "Walk-in couriers delivering standard mail parcels to the Ground-Floor Loading Dock remain exempt from pre-registration, provided they sign the dock manifest. However, unplanned maintenance technicians arriving without an approved portal ticket will be held at reception until a facilities manager verifies their work order in person."
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q160",
          "family": "f02-q160-visitor-not-required",
          "number": 160,
          "docIndex": 0,
          "prompt": "Which of the following is NOT required for an external auditor checking in at Main Reception?",
          "skill": "p7.not-exclusion",
          "skillTag": "NOT / Policy Requirement Exclusion",
          "jaSkillTag": "NOT問題（入館要件の消去）",
          "evidence": [
            "external auditors, and prospective job candidates, must now be pre-registered in the GatePass Portal at least 24 hours before arrival",
            "present government-issued photo identification and sign a digital nondisclosure acknowledgment on the lobby kiosk"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "In-person work order verification by a facilities manager",
              "explain": "Correct (NOT required): Facilities manager verification applies only to unplanned maintenance technicians who arrive without an approved portal ticket, not pre-registered external auditors.",
              "jaExplain": "正解（不要）: 施設管理者による対面での作業指示確認は、承認済みポータル申請なしで来訪した予定外の保守技術者にのみ適用されます。",
              "explainMarks": [
                [
                  "Facilities manager verification applies only to unplanned maintenance technicians who arrive without an approved portal ticket",
                  "answer"
                ],
                [
                  "not pre-registered external auditors",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "施設管理者による対面での作業指示確認は",
                  "answer"
                ],
                [
                  "承認済みポータル申請なしで来訪した予定外の保守技術者にのみ適用されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Pre-registration in the GatePass Portal at least a day in advance",
              "explain": "Required: Paragraph 1 explicitly names external auditors among visitors who must be pre-registered at least 24 hours before arrival.",
              "jaExplain": "必須: 第1段落で外部監査人も到着24時間前までの事前登録対象と明記されています。",
              "explainMarks": [
                [
                  "Paragraph 1 explicitly names external auditors among visitors who must be pre-registered at least 24 hours before arrival",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1段落で外部監査人も到着24時間前までの事前登録対象と明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Presenting official government photo identification",
              "explain": "Required: Paragraph 2 states guests must present government-issued photo identification at Main Reception.",
              "jaExplain": "必須: 第2段落で公的顔写真付き身分証の提示が必要と明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 states guests must present government-issued photo identification at Main Reception",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落で公的顔写真付き身分証の提示が必要と明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Signing a digital confidentiality acknowledgment at the lobby kiosk",
              "explain": "Required: Paragraph 2 requires signing a digital nondisclosure acknowledgment on the lobby kiosk before receiving a badge.",
              "jaExplain": "必須: 第2段落でロビー端末でのデジタル秘密保持同意書への署名が義務付けられています。",
              "explainMarks": [
                [
                  "Paragraph 2 requires signing a digital nondisclosure acknowledgment on the lobby kiosk before receiving a badge",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落でロビー端末でのデジタル秘密保持同意書への署名が義務付けられています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.not-except-elimination",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q161",
          "family": "f02-q161-blue-badge-escort",
          "number": 161,
          "docIndex": 0,
          "prompt": "What must a host employee do when receiving a visitor issued a blue badge?",
          "skill": "p7.policy-detail",
          "skillTag": "Role Responsibility Detail",
          "jaSkillTag": "受入担当者の義務確認",
          "evidence": [
            "Host employees must accompany blue-badge guests at all times and collect their badges before departure."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Escort the guest straight to the Ground-Floor Loading Dock",
              "explain": "Wrong: The loading dock is designated for walk-in parcel couriers, whereas blue badges are for Floors 3 and 4 laboratories.",
              "jaExplain": "誤り: 1階搬入口は郵便・宅配業者向けであり、青バッジは3・4階研究室用です。",
              "explainMarks": [
                [
                  "The loading dock is designated for walk-in parcel couriers",
                  "cue"
                ],
                [
                  "blue badges are for Floors 3 and 4 laboratories",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1階搬入口は郵便・宅配業者向けであり",
                  "cue"
                ],
                [
                  "青バッジは3・4階研究室用です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Limit the visit to administrative conference rooms on Floors 1 and 2",
              "explain": "Wrong: Floors 1 and 2 administrative conference rooms correspond to yellow badges, not blue badges.",
              "jaExplain": "誤り: 1・2階の管理部門の会議室は黄色バッジの対象エリアです。",
              "explainMarks": [
                [
                  "Floors 1 and 2 administrative conference rooms correspond to yellow badges",
                  "cue"
                ],
                [
                  "not blue badges",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1・2階の管理部門の会議室は黄色バッジの対象エリアです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Accompany the guest and collect the badge before exit",
              "explain": "Correct: Directly paraphrases 'accompany blue-badge guests at all times and collect their badges before departure'.",
              "jaExplain": "正解: 青バッジ着用者に常時同行し、退出前にバッジを回収する義務と完全一致します。",
              "explainMarks": [
                [
                  "Directly paraphrases 'accompany blue-badge guests at all times and collect their badges before departure'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "青バッジ着用者に常時同行し",
                  "answer"
                ],
                [
                  "退出前にバッジを回収する義務と完全一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Submit a copy of the ISO audit report to Corporate Security",
              "explain": "Wrong: The recent ISO facility audit prompted the policy update, not a new reporting duty for hosts.",
              "jaExplain": "誤り: ISO監査は規程改定の背景であり、担当者が報告書を提出する規定ではありません。",
              "explainMarks": [
                [
                  "The recent ISO facility audit prompted the policy update",
                  "cue"
                ],
                [
                  "not a new reporting duty for hosts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ISO監査は規程改定の背景であり",
                  "cue"
                ],
                [
                  "担当者が報告書を提出する規定ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q162",
          "family": "f02-q162-preregistration-exemption",
          "number": 162,
          "docIndex": 0,
          "prompt": "Who is exempt from the 24-hour GatePass Portal pre-registration rule?",
          "skill": "p7.policy-exception",
          "skillTag": "Exemption Scanning",
          "jaSkillTag": "例外対象者の特定",
          "evidence": [
            "Walk-in couriers delivering standard mail parcels to the Ground-Floor Loading Dock remain exempt from pre-registration"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Job applicants arriving for panel interviews",
              "explain": "Wrong: Paragraph 1 explicitly includes prospective job candidates in the mandatory 24-hour pre-registration group.",
              "jaExplain": "誤り: 採用候補者は第1段落で事前登録必須の対象に含まれています。",
              "explainMarks": [
                [
                  "Paragraph 1 explicitly includes prospective job candidates in the mandatory 24-hour pre-registration group",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "採用候補者は第1段落で事前登録必須の対象に含まれています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Unscheduled technicians performing emergency laboratory repairs",
              "explain": "Wrong: Unplanned technicians are not exempt; they are held at reception until a facilities manager verifies their work order in person.",
              "jaExplain": "誤り: 予定外の保守技術者は免除ではなく、施設管理者の確認が終わるまで受付で待機させられます。",
              "explainMarks": [
                [
                  "Unplanned technicians are not exempt",
                  "trap"
                ],
                [
                  "they are held at reception until a facilities manager verifies their work order in person",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予定外の保守技術者は免除ではなく",
                  "trap"
                ],
                [
                  "施設管理者の確認が終わるまで受付で待機させられます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Delivery drivers dropping off regular mail packages at the loading dock",
              "explain": "Correct: Paraphrases 'Walk-in couriers delivering standard mail parcels to the Ground-Floor Loading Dock remain exempt from pre-registration'.",
              "jaExplain": "正解: 1階搬入口へ通常の郵便小包を届ける予約なしの配送業者は事前登録免除と明記されています。",
              "explainMarks": [
                [
                  "Paraphrases 'Walk-in couriers delivering standard mail parcels to the Ground-Floor Loading Dock remain exempt from pre-registration'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1階搬入口へ通常の郵便小包を届ける予約なしの配送業者は事前登録免除と明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Equipment vendors visiting the South Research Wing",
              "explain": "Wrong: Equipment vendors are explicitly listed in paragraph 1 as requiring 24-hour pre-registration.",
              "jaExplain": "誤り: 機器ベンダーは第1段落で事前登録必須の対象として明記されています。",
              "explainMarks": [
                [
                  "Equipment vendors are explicitly listed in paragraph 1 as requiring 24-hour pre-registration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機器ベンダーは第1段落で事前登録必須の対象として明記されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        }
      ]
    },
    {
      "id": "f02-p7-s07",
      "part": 7,
      "family": "f02-p7-set-tidalgrid-press-release",
      "setType": "single",
      "range": [
        163,
        165
      ],
      "docs": [
        {
          "id": "f02-p7-s07-doc",
          "tabLabel": "Press Release",
          "genre": "press-release",
          "badge": "FOR IMMEDIATE RELEASE · NOVEMBER 3",
          "title": "TidalGrid Energy Systems Commissions Battery Recycling Plant in Halifax",
          "meta": [
            [
              "Location",
              "Halifax, Nova Scotia"
            ],
            [
              "Media Contact",
              "Nolan Fraser, Communications Manager"
            ],
            [
              "Website",
              "www.tidalgridenergy.ca"
            ]
          ],
          "paragraphs": [
            "HALIFAX - TidalGrid Energy Systems announced today the commercial opening of its 4,500-square-meter battery recovery facility at Dartmouth Industrial Park. The plant processes spent lithium-ion modules from commercial electric delivery vans and municipal transit buses, recovering up to 96 percent of battery-grade cobalt, nickel, and lithium carbonate for reuse by domestic cell manufacturers.",
            "Unlike traditional smelting operations that rely on high-temperature furnaces, TidalGrid employs a closed-loop aqueous extraction method that cuts energy consumption by nearly 60 percent and produces virtually no airborne sulfur emissions. The Halifax site currently employs 42 chemical engineers and plant technicians, with plans to add a second operating shift once annual intake crosses 8,000 metric tons.",
            "\"Fleet operators across Atlantic Canada have struggled to dispose of retired battery packs responsibly without shipping them thousands of kilometers inland,\" said Chief Executive Officer Hannah Lindstrom. \"By establishing regional recovery capacity near major port terminals, we can lower freight expenses while returning refined minerals to the supply chain within three weeks.\"",
            "The facility's initial processing capacity is already backed by multi-year feedstock agreements with two provincial transit authorities and a regional parcel carrier. Construction on a companion research wing dedicated to solid-state battery recycling is slated to begin next spring."
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q163",
          "family": "f02-q163-tidalgrid-process-comparison",
          "number": 163,
          "docIndex": 0,
          "prompt": "How does TidalGrid's extraction process differ from conventional smelting?",
          "skill": "p7.contrast-detail",
          "skillTag": "Process Contrast Detail",
          "jaSkillTag": "従来手法との比較読み取り",
          "evidence": [
            "Unlike traditional smelting operations that rely on high-temperature furnaces, TidalGrid employs a closed-loop aqueous extraction method that cuts energy consumption by nearly 60 percent and produces virtually no airborne sulfur emissions."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "It uses higher furnace temperatures to separate battery metals.",
              "explain": "Wrong: High-temperature furnaces characterize traditional smelting, whereas TidalGrid uses an aqueous extraction method.",
              "jaExplain": "誤り: 高温炉を使うのは従来の精錬法であり、TidalGridは水溶液抽出法を採用しています。",
              "explainMarks": [
                [
                  "High-temperature furnaces characterize traditional smelting",
                  "cue"
                ],
                [
                  "TidalGrid uses an aqueous extraction method",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "高温炉を使うのは従来の精錬法であり",
                  "cue"
                ],
                [
                  "TidalGridは水溶液抽出法を採用しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It recycles solid-state cells instead of lithium-ion modules.",
              "explain": "Wrong: The plant currently processes lithium-ion modules; a companion wing for solid-state research will not begin construction until next spring.",
              "jaExplain": "誤り: 現在はリチウムイオン電池を処理しており、全固体電池の研究棟建設は来春着工予定です。",
              "explainMarks": [
                [
                  "The plant currently processes lithium-ion modules",
                  "cue"
                ],
                [
                  "a companion wing for solid-state research will not begin construction until next spring",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在はリチウムイオン電池を処理しており",
                  "cue"
                ],
                [
                  "全固体電池の研究棟建設は来春着工予定です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It transports retired modules inland before refining them.",
              "explain": "Wrong: Shipping packs thousands of kilometers inland was the old problem that the coastal Halifax facility eliminates.",
              "jaExplain": "誤り: 内陸へ長距離輸送する従来の課題を解消するため、主要港湾ターミナルに近いハリファックスに開設されました。",
              "explainMarks": [
                [
                  "Shipping packs thousands of kilometers inland was the old problem that the coastal Halifax facility eliminates",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "内陸へ長距離輸送する従来の課題を解消するため",
                  "cue"
                ],
                [
                  "主要港湾ターミナルに近いハリファックスに開設されました",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It requires much less energy and avoids sulfur air pollution.",
              "explain": "Correct: Paraphrases 'cuts energy consumption by nearly 60 percent and produces virtually no airborne sulfur emissions'.",
              "jaExplain": "正解: エネルギー消費を約60%削減し、大気中への硫黄排出をほぼゼロに抑える点が従来法との違いです。",
              "explainMarks": [
                [
                  "Paraphrases 'cuts energy consumption by nearly 60 percent and produces virtually no airborne sulfur emissions'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エネルギー消費を約60%削減し",
                  "answer"
                ],
                [
                  "大気中への硫黄排出をほぼゼロに抑える点が従来法との違いです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q164",
          "family": "f02-q164-tidalgrid-vocab-backed",
          "number": 164,
          "docIndex": 0,
          "prompt": "In paragraph 4, the word \"backed\" is closest in meaning to",
          "skill": "p7.vocab-context",
          "skillTag": "Vocabulary-in-Context (backed)",
          "jaSkillTag": "多義語の文脈意味 (backed = supported)",
          "evidence": [
            "The facility's initial processing capacity is already backed by multi-year feedstock agreements"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "supported",
              "explain": "Correct: 'Backed by multi-year feedstock agreements' means the plant's initial capacity is supported and guaranteed by signed supply contracts.",
              "jaExplain": "正解: backed by multi-year feedstock agreements は「複数年の原料供給契約によって裏付け・支えられている（supported）」というビジネス定番表現です。",
              "explainMarks": [
                [
                  "'Backed by multi-year feedstock agreements' means the plant's initial capacity is supported and guaranteed by signed supply contracts",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "backed by multi-year feedstock agreements は「複数年の原料供給契約によって裏付け・支えられている（supported）」というビジネス定番表現です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "reversed",
              "explain": "Trap: Physical backward motion ('backed out of a space') does not fit contracts securing plant capacity.",
              "jaExplain": "罠: 物理的に「後退する・逆転する」の意味は契約による裏付けの文脈に合いません。",
              "explainMarks": [
                [
                  "Physical backward motion ('backed out of a space') does not fit contracts securing plant capacity",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "物理的に「後退する・逆転する」の意味は契約による裏付けの文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "delayed",
              "explain": "Trap: Confuses 'backed by' with 'backed up' (congested/delayed); here the agreements are already signed and positive.",
              "jaExplain": "罠: backed up（滞留・遅延した）との混同を狙ったひっかけです。",
              "explainMarks": [
                [
                  "Confuses 'backed by' with 'backed up' (congested/delayed)",
                  "trap"
                ],
                [
                  "here the agreements are already signed and positive",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "backed up（滞留・遅延した）との混同を狙ったひっかけです",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "replaced",
              "explain": "Wrong: Feedstock agreements supply material to support capacity rather than substituting for it.",
              "jaExplain": "誤り: 供給契約は処理能力を置き換えるのではなく確保・支援する役割です。",
              "explainMarks": [
                [
                  "Feedstock agreements supply material to support capacity rather than substituting for it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "供給契約は処理能力を置き換えるのではなく確保・支援する役割です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.vocab-in-context",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q165",
          "family": "f02-q165-tidalgrid-second-shift",
          "number": 165,
          "docIndex": 0,
          "prompt": "What will lead TidalGrid to introduce a second operating shift in Halifax?",
          "skill": "p7.conditional-expansion",
          "skillTag": "Expansion Trigger Condition",
          "jaSkillTag": "増員・稼働拡大の条件読み取り",
          "evidence": [
            "plans to add a second operating shift once annual intake crosses 8,000 metric tons"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Completing construction on the solid-state research wing",
              "explain": "Wrong: The research wing starts construction next spring and is unrelated to the second production shift trigger.",
              "jaExplain": "誤り: 研究棟の着工は別計画であり、第2シフト導入の条件ではありません。",
              "explainMarks": [
                [
                  "The research wing starts construction next spring and is unrelated to the second production shift trigger",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "研究棟の着工は別計画であり",
                  "cue"
                ],
                [
                  "第2シフト導入の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Cutting mineral turnaround time below three weeks",
              "explain": "Wrong: Returning refined minerals within three weeks is an existing capability, not an expansion condition.",
              "jaExplain": "誤り: 3週間以内に精製鉱物を供給網へ還元できる点は既存の特長であり、シフト増設の条件ではありません。",
              "explainMarks": [
                [
                  "Returning refined minerals within three weeks is an existing capability",
                  "cue"
                ],
                [
                  "not an expansion condition",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3週間以内に精製鉱物を供給網へ還元できる点は既存の特長であり",
                  "cue"
                ],
                [
                  "シフト増設の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Achieving a 96 percent recovery rate for nickel and cobalt",
              "explain": "Wrong: Paragraph 1 indicates the plant already recovers up to 96 percent of those metals.",
              "jaExplain": "誤り: 最大96%の回収率は既に工場の現行性能として記載されています。",
              "explainMarks": [
                [
                  "Paragraph 1 indicates the plant already recovers up to 96 percent of those metals",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大96%の回収率は既に工場の現行性能として記載されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Receiving more than 8,000 metric tons of used batteries per year",
              "explain": "Correct: Paraphrases 'once annual intake crosses 8,000 metric tons'.",
              "jaExplain": "正解: 年間受入量が8,000トン（8,000メトリックトン）を超えた段階で第2シフトを追加すると明記されています。",
              "explainMarks": [
                [
                  "Paraphrases 'once annual intake crosses 8,000 metric tons'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "年間受入量が8,000トン（8,000メトリックトン）を超えた段階で第2シフトを追加すると明記されています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.quantifier-inflation"
        }
      ]
    },
    {
      "id": "f02-p7-s08",
      "part": 7,
      "family": "f02-p7-set-pacific-supply-schedule",
      "setType": "single",
      "range": [
        166,
        168
      ],
      "docs": [
        {
          "id": "f02-p7-s08-doc",
          "tabLabel": "Event Schedule",
          "genre": "schedule",
          "badge": "CONFERENCE SCHEDULE · OCTOBER 14",
          "title": "Pacific Rim Supply Chain Forum - Day 1 Program",
          "subtitle": "Osaka Bayside Convention Center · Main Pavilion & Annex",
          "meta": [
            [
              "Check-In Opens",
              "8:00 A.M. (East Atrium)"
            ],
            [
              "Entry Policy",
              "Printed or mobile QR badge required at all doors"
            ]
          ],
          "paragraphs": [
            "Morning keynote and panel sessions are open to all registered attendees on a first-come basis. Afternoon technical labs have limited seating and require advance track selection through the forum app."
          ],
          "table": {
            "headers": [
              "Time",
              "Session Title",
              "Room",
              "Lead Speaker / Host"
            ],
            "rows": [
              [
                "9:00 - 10:15 A.M.",
                "Opening Keynote: Resilient Maritime Corridors",
                "Grand Hall A",
                "Kenjiro Aoki (Port Logistics Institute)"
              ],
              [
                "10:30 - 11:45 A.M.",
                "Cold-Chain Packaging Standards Panel",
                "Cedar Room 204",
                "Dr. Shu-Fen Huang (Apex Cold Freight)"
              ],
              [
                "12:00 - 1:15 P.M.",
                "Networking Buffet & Sponsor Showcase",
                "Harbor Terrace",
                "Sponsored by Kanto Freight Robotics"
              ],
              [
                "1:30 - 3:00 P.M.",
                "Lab A: Predictive Customs Analytics",
                "Annex Lab 3B",
                "Piotr Nowakowski (TradePulse AI)"
              ],
              [
                "1:30 - 3:00 P.M.",
                "Lab B: Zero-Waste Warehouse Audits",
                "Annex Lab 3C",
                "Sonia Castellanos (GreenDock Consulting)"
              ],
              [
                "3:30 - 4:45 P.M.",
                "Closing Roundtable: Regional Tariff Shifts",
                "Grand Hall A",
                "Moderator: David Gallagher"
              ]
            ]
          },
          "bullets": [
            "Simultaneous Japanese-English interpretation headsets are available for all Grand Hall A sessions at the East Atrium desk.",
            "Participants registered for Lab A must bring a laptop with the sample customs dataset downloaded prior to 1:15 P.M."
          ],
          "footerNote": "Room assignments are subject to change; live updates are posted in the forum mobile app."
        }
      ],
      "questions": [
        {
          "id": "f02-q166",
          "family": "f02-q166-forum-room-lookup",
          "number": 166,
          "docIndex": 0,
          "prompt": "Where will the session led by Dr. Shu-Fen Huang be held?",
          "skill": "p7.table-lookup",
          "skillTag": "Schedule Table Lookup",
          "jaSkillTag": "タイムテーブルの会場照合",
          "evidence": [
            "Dr. Shu-Fen Huang (Apex Cold Freight)",
            "Cedar Room 204"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Grand Hall A",
              "explain": "Wrong: Grand Hall A hosts Kenjiro Aoki's Opening Keynote and David Gallagher's Closing Roundtable.",
              "jaExplain": "誤り: Grand Hall A は基調講演とクロージング円卓会議の会場です。",
              "explainMarks": [
                [
                  "Grand Hall A hosts Kenjiro Aoki's Opening Keynote and David Gallagher's Closing Roundtable",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Grand Hall A は基調講演とクロージング円卓会議の会場です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Cedar Room 204",
              "explain": "Correct: Row 2 of the schedule matches Dr. Shu-Fen Huang's Cold-Chain Packaging Standards Panel with Cedar Room 204.",
              "jaExplain": "正解: 表の2行目で、シュフェン・ファン博士のパネルセッション会場は Cedar Room 204 と記載されています。",
              "explainMarks": [
                [
                  "Row 2 of the schedule matches Dr. Shu-Fen Huang's Cold-Chain Packaging Standards Panel with Cedar Room 204.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表の2行目で",
                  "answer"
                ],
                [
                  "シュフェン・ファン博士のパネルセッション会場は Cedar Room 204 と記載されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Harbor Terrace",
              "explain": "Wrong: Harbor Terrace is the venue for the Networking Buffet & Sponsor Showcase.",
              "jaExplain": "誤り: Harbor Terrace はネットワーキング・ビュッフェ＆スポンサー展示会の会場です。",
              "explainMarks": [
                [
                  "Harbor Terrace is the venue for the Networking Buffet & Sponsor Showcase",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Harbor Terrace はネットワーキング・ビュッフェ＆スポンサー展示会の会場です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Annex Lab 3C",
              "explain": "Wrong: Annex Lab 3C hosts Sonia Castellanos's Lab B on Zero-Waste Warehouse Audits.",
              "jaExplain": "誤り: Annex Lab 3C はソニア・カステジャノス氏担当の Lab B の会場です。",
              "explainMarks": [
                [
                  "Annex Lab 3C hosts Sonia Castellanos's Lab B on Zero-Waste Warehouse Audits",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Annex Lab 3C はソニア・カステジャノス氏担当の Lab B の会場です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q167",
          "family": "f02-q167-forum-roundtable-headsets",
          "number": 167,
          "docIndex": 0,
          "prompt": "What is stated about the Closing Roundtable?",
          "skill": "p7.table-note-synthesis",
          "skillTag": "Table + Footnote Synthesis",
          "jaSkillTag": "表と注記のクロス照合",
          "evidence": [
            "Closing Roundtable: Regional Tariff Shifts",
            "Simultaneous Japanese-English interpretation headsets are available for all Grand Hall A sessions at the East Atrium desk."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Attendees must select it in advance via the forum mobile app.",
              "explain": "Wrong: Advance track selection via the app is required only for the limited-seating afternoon technical labs (Lab A and Lab B).",
              "jaExplain": "誤り: アプリでの事前トラック選択が必要なのは午後のテクニカルラボのみです。",
              "explainMarks": [
                [
                  "Advance track selection via the app is required only for the limited-seating afternoon technical labs (Lab A and Lab B)",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アプリでの事前トラック選択が必要なのは午後のテクニカルラボのみです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It runs concurrently with the warehouse audits workshop.",
              "explain": "Wrong: Lab B runs from 1:30 to 3:00 P.M., ending thirty minutes before the Closing Roundtable starts at 3:30 P.M.",
              "jaExplain": "誤り: Lab B は 3:00 P.M. 終了、円卓会議は 3:30 P.M. 開始であり時間帯は重なりません。",
              "explainMarks": [
                [
                  "Lab B runs from 1:30 to 3:00 P.M.",
                  "cue"
                ],
                [
                  "ending thirty minutes before the Closing Roundtable starts at 3:30 P.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Lab B は 3:00 P.M. 終了",
                  "cue"
                ],
                [
                  "円卓会議は 3:30 P.M. 開始であり時間帯は重なりません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Live bilingual interpretation headsets are available for it.",
              "explain": "Correct: Combining the schedule table (Closing Roundtable is in Grand Hall A) with Bullet 1 (Japanese-English interpretation headsets are available for all Grand Hall A sessions) proves live bilingual interpretation is offered.",
              "jaExplain": "正解: 表より円卓会議は Grand Hall A で行われ、箇条書き1に Grand Hall A の全セッションで日英同時通訳ヘッドセットが利用できると明記されています。",
              "explainMarks": [
                [
                  "Combining the schedule table (Closing Roundtable is in Grand Hall A) with Bullet 1 (Japanese-English interpretation headsets are available for all Grand Hall A sessions) proves live bilingual interpretation is offered",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表より円卓会議は Grand Hall A で行われ",
                  "answer"
                ],
                [
                  "箇条書き1に Grand Hall A の全セッションで日英同時通訳ヘッドセットが利用できると明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It is sponsored by Kanto Freight Robotics.",
              "explain": "Wrong: Kanto Freight Robotics sponsors the midday Networking Buffet & Sponsor Showcase, not the Closing Roundtable.",
              "jaExplain": "誤り: Kanto Freight Robotics が協賛しているのは 12:00 P.M. からのネットワーキング・ビュッフェ＆スポンサー展示会です。",
              "explainMarks": [
                [
                  "Kanto Freight Robotics sponsors the midday Networking Buffet & Sponsor Showcase",
                  "cue"
                ],
                [
                  "not the Closing Roundtable",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Kanto Freight Robotics が協賛しているのは 12:00 P.M. からのネットワーキング・ビュッフェ＆スポンサー展示会です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.fine-print-metadata",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q168",
          "family": "f02-q168-forum-lab-a-prep",
          "number": 168,
          "docIndex": 0,
          "prompt": "What are attendees of Piotr Nowakowski's session asked to prepare beforehand?",
          "skill": "p7.table-requirement",
          "skillTag": "Speaker-to-Requirement Mapping",
          "jaSkillTag": "登壇者名から事前準備条件を照合",
          "evidence": [
            "Piotr Nowakowski (TradePulse AI)",
            "Participants registered for Lab A must bring a laptop with the sample customs dataset downloaded prior to 1:15 P.M."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "A laptop with a sample customs file already downloaded",
              "explain": "Correct: The table links Piotr Nowakowski to Lab A, and Bullet 2 instructs Lab A participants to bring a laptop with the sample customs dataset downloaded before 1:15 P.M.",
              "jaExplain": "正解: トマシュ・ノヴァコフスキ氏は Lab A の担当であり、箇条書き2で 1:15 P.M. までにサンプル通関データセットをダウンロードしたノートPCの持参が求められています。",
              "explainMarks": [
                [
                  "The table links Piotr Nowakowski to Lab A",
                  "answer"
                ],
                [
                  "Bullet 2 instructs Lab A participants to bring a laptop with the sample customs dataset downloaded before 1:15 P.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "トマシュ・ノヴァコフスキ氏は Lab A の担当であり",
                  "answer"
                ],
                [
                  "箇条書き2で 1:15 P.M. までにサンプル通関データセットをダウンロードしたノートPCの持参が求められています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An audit checklist from their own warehouse facility",
              "explain": "Wrong: Warehouse audits are the topic of Sonia Castellanos's Lab B, not Mr. Nowakowski's Lab A.",
              "jaExplain": "誤り: 倉庫監査はソニア・カステジャノス氏が担当する Lab B のテーマです。",
              "explainMarks": [
                [
                  "Warehouse audits are the topic of Sonia Castellanos's Lab B",
                  "cue"
                ],
                [
                  "not Mr. Nowakowski's Lab A",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "倉庫監査はソニア・カステジャノス氏が担当する Lab B のテーマです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An interpretation headset picked up at Annex Lab 3B",
              "explain": "Wrong: Interpretation headsets are issued at the East Atrium desk exclusively for Grand Hall A sessions.",
              "jaExplain": "誤り: 通訳ヘッドセットは東アトリウムで Grand Hall A 向けに貸し出されるもので、Annex Lab 3B 用ではありません。",
              "explainMarks": [
                [
                  "Interpretation headsets are issued at the East Atrium desk exclusively for Grand Hall A sessions",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通訳ヘッドセットは東アトリウムで Grand Hall A 向けに貸し出されるもので",
                  "cue"
                ],
                [
                  "Annex Lab 3B 用ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A printed sponsorship pass from Kanto Freight Robotics",
              "explain": "Wrong: Attendees need their own printed or mobile QR badge at all doors, not a sponsor pass.",
              "jaExplain": "誤り: 入場に必要なのは各自の印刷またはモバイルQRバッジであり、スポンサーパスではありません。",
              "explainMarks": [
                [
                  "Attendees need their own printed or mobile QR badge at all doors",
                  "cue"
                ],
                [
                  "not a sponsor pass",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "入場に必要なのは各自の印刷またはモバイルQRバッジであり",
                  "cue"
                ],
                [
                  "スポンサーパスではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next",
          "distractorEngine": "trap.p7.entity-role-swap"
        }
      ]
    },
    {
      "id": "f02-p7-s09",
      "part": 7,
      "family": "f02-p7-set-alder-pine-book-coop",
      "setType": "single",
      "range": [
        169,
        171
      ],
      "docs": [
        {
          "id": "f02-p7-s09-doc",
          "tabLabel": "Business Article",
          "genre": "article",
          "badge": "RETAIL & PUBLISHING REPORT",
          "title": "Shared Fulfillment Hub Gives Independent Bookshops Faster Turnaround",
          "meta": [
            [
              "Publication",
              "Midwest Business Review"
            ],
            [
              "Date",
              "July 22"
            ],
            [
              "Reporter",
              "Owen Callahan"
            ]
          ],
          "paragraphs": [
            "MINNEAPOLIS - For over a decade, independent bookshops in Minnesota and Wisconsin faced a persistent hurdle against large online retailers: ordering an out-of-stock title from national wholesalers meant steep shipping charges and a seven-day wait. Two years ago, fourteen owners pooled capital to lease a shared fulfillment warehouse near St. Paul.",
            "Operating as the Alder & Pine Book Cooperative, the depot combines daily member restock requests into bulk publisher orders, securing volume discounts no single shop could negotiate alone. Guided by route-optimization software, two electric cargo vans depart at 5:30 A.M. daily, making next-day deliveries across a 180-kilometer radius. Centralized receiving, barcoding, and returns also save staff roughly six hours weekly.",
            "Co-founder Nadine Kowalczyk, owner of Hearthside Books in Duluth, says those reclaimed hours proved just as valuable as lower costs. \"Our booksellers can now spend weekday afternoons hosting regional author talks, curating school reading lists, and assisting shoppers one-on-one,\" she noted. Participating stores report an average 19 percent jump in special-order sales and steadier weekday foot traffic.",
            "Encouraged by those gains, six additional bookshops in Iowa have applied to join the network this autumn, prompting Alder & Pine's board to evaluate purchasing a third delivery van early next year."
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q169",
          "family": "f02-q169-bookshop-prior-challenge",
          "number": 169,
          "docIndex": 0,
          "prompt": "Before the Alder & Pine Book Cooperative launched, what difficulty did independent bookshops commonly face?",
          "skill": "p7.problem-paraphrase",
          "skillTag": "Article Background Problem",
          "jaSkillTag": "記事背景の課題パラフレーズ",
          "evidence": [
            "ordering an out-of-stock title from national wholesalers meant steep shipping charges and a seven-day wait"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "National wholesalers refused to ship orders outside Minneapolis.",
              "explain": "Wrong: Wholesalers did fulfill single-store orders, but with steep shipping charges and week-long waits.",
              "jaExplain": "誤り: 配送を拒否していたのではなく、高額な送料と7日間の待ち時間が課題でした。",
              "explainMarks": [
                [
                  "Wholesalers did fulfill single-store orders",
                  "cue"
                ],
                [
                  "with steep shipping charges and week-long waits",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送を拒否していたのではなく",
                  "trap"
                ],
                [
                  "高額な送料と7日間の待ち時間が課題でした",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Fulfilling special customer book orders was costly and slow.",
              "explain": "Correct: Paraphrases 'ordering an out-of-stock title from national wholesalers meant steep shipping charges and a seven-day wait'.",
              "jaExplain": "正解: 在庫切れ書籍の取り寄せ注文に高い送料（costly）と7日の待ち時間（slow）がかかっていた点と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'ordering an out-of-stock title from national wholesalers meant steep shipping charges and a seven-day wait'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在庫切れ書籍の取り寄せ注文に高い送料（costly）と7日の待ち時間（slow）がかかっていた点と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Local schools stopped buying curated reading lists from retail shops.",
              "explain": "Wrong: School reading lists are cited as an activity staff now have more time to curate, not a prior cancellation.",
              "jaExplain": "誤り: 学校の推薦図書リスト作成は業務集約で余裕が生まれた後に注力できるようになった活動であり、購入停止の話ではありません。",
              "explainMarks": [
                [
                  "School reading lists are cited as an activity staff now have more time to curate",
                  "cue"
                ],
                [
                  "not a prior cancellation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "学校の推薦図書リスト作成は業務集約で余裕が生まれた後に注力できるようになった活動であり",
                  "cue"
                ],
                [
                  "購入停止の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Route-optimization software was unavailable for electric cargo vans.",
              "explain": "Wrong: The cooperative currently uses route-optimization software successfully; no prior software shortage is described.",
              "jaExplain": "誤り: ルート最適化ソフトの不足については述べられていません。",
              "explainMarks": [
                [
                  "The cooperative currently uses route-optimization software successfully",
                  "cue"
                ],
                [
                  "no prior software shortage is described",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ルート最適化ソフトの不足については述べられていません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.quantifier-inflation"
        },
        {
          "id": "f02-q170",
          "family": "f02-q170-bookshop-staff-impact",
          "number": 170,
          "docIndex": 0,
          "prompt": "According to Ms. Kowalczyk, how has centralized warehouse processing benefited store staff?",
          "skill": "p7.paraphrase-detail",
          "skillTag": "Quoted Impact Paraphrase",
          "jaSkillTag": "引用コメントの言い換え把握",
          "evidence": [
            "Our booksellers can now spend weekday afternoons hosting regional author talks, curating school reading lists, and assisting shoppers one-on-one"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "They no longer need to open their storefronts on weekday mornings.",
              "explain": "Wrong: Morning deliveries arrive from the 5:30 A.M. depot runs, and weekday foot traffic has actually grown steadier.",
              "jaExplain": "誤り: 平日の午前休業ではなく、平日午後の接客やイベント運営に時間を充てられるようになっています。",
              "explainMarks": [
                [
                  "Morning deliveries arrive from the 5:30 A.M. depot runs",
                  "cue"
                ],
                [
                  "weekday foot traffic has actually grown steadier",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "平日の午前休業ではなく",
                  "trap"
                ],
                [
                  "平日午後の接客やイベント運営に時間を充てられるようになっています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They can negotiate bulk discounts directly with national publishers.",
              "explain": "Wrong: The cooperative hub consolidates requests and unlocks bulk publisher discounts centrally, not individual store staff.",
              "jaExplain": "誤り: 大口割引の交渉は協同組合の共同拠点が一括して行っています。",
              "explainMarks": [
                [
                  "The cooperative hub consolidates requests and unlocks bulk publisher discounts centrally",
                  "cue"
                ],
                [
                  "not individual store staff",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大口割引の交渉は協同組合の共同拠点が一括して行っています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They receive higher hourly wages funded by lower shipping fees.",
              "explain": "Wrong: Wages are never mentioned in the article; only unit costs, staff hours, and special-order sales are discussed.",
              "jaExplain": "誤り: 従業員の時給引き上げについては記事中に記載がありません。",
              "explainMarks": [
                [
                  "Wages are never mentioned in the article",
                  "trap"
                ],
                [
                  "special-order sales are discussed",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "従業員の時給引き上げについては記事中に記載がありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They have more time for public events and personal customer service.",
              "explain": "Correct: Paraphrases 'hosting regional author talks, curating school reading lists, and assisting shoppers one-on-one' using the six weekly hours saved.",
              "jaExplain": "正解: 入荷・バーコード処理・返品業務の集約で生まれた時間を、地域の作家トークイベントや個別接客に充てられるようになったと述べています。",
              "explainMarks": [
                [
                  "Paraphrases 'hosting regional author talks, curating school reading lists, and assisting shoppers one-on-one' using the six weekly hours saved",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "入荷・バーコード処理・返品業務の集約で生まれた時間を",
                  "answer"
                ],
                [
                  "地域の作家トークイベントや個別接客に充てられるようになったと述べています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.unverified-extrapolation"
        },
        {
          "id": "f02-q171",
          "family": "f02-q171-bookshop-expansion-inference",
          "number": 171,
          "docIndex": 0,
          "prompt": "What can be inferred about the Alder & Pine Book Cooperative?",
          "skill": "p7.inference",
          "skillTag": "Business Growth Inference",
          "jaSkillTag": "事業拡大に関する推論",
          "evidence": [
            "six additional bookshops in Iowa have applied to join the network this autumn, prompting Alder & Pine's board to evaluate purchasing a third delivery van"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Its membership is limited to stores located in Minnesota.",
              "explain": "Wrong: Paragraph 1 covers shops in both Minnesota and Wisconsin, and Iowa bookstores are now applying to join.",
              "jaExplain": "誤り: 既にウィスコンシン州の書店も含まれており、アイオワ州からも加盟申請が来ています。",
              "explainMarks": [
                [
                  "Paragraph 1 covers shops in both Minnesota and Wisconsin",
                  "cue"
                ],
                [
                  "Iowa bookstores are now applying to join",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "既にウィスコンシン州の書店も含まれており",
                  "cue"
                ],
                [
                  "アイオワ州からも加盟申請が来ています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It plans to close its St. Paul depot and move operations to Duluth.",
              "explain": "Wrong: Duluth is simply where Hearthside Books is located; no relocation of the St. Paul warehouse is suggested.",
              "jaExplain": "誤り: ダルースは共同創設者の店舗所在地であり、セントポール倉庫の移転予定はありません。",
              "explainMarks": [
                [
                  "Duluth is simply where Hearthside Books is located",
                  "cue"
                ],
                [
                  "no relocation of the St. Paul warehouse is suggested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ダルースは共同創設者の店舗所在地であり",
                  "cue"
                ],
                [
                  "セントポール倉庫の移転予定はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Its member network is poised to expand beyond fourteen shops.",
              "explain": "Correct: Six Iowa shops applying to join the original fourteen members and the board evaluating a third van imply upcoming growth.",
              "jaExplain": "正解: 初期14店舗に加えてアイオワ州の6店舗が加盟申請し、3台目のバン購入も検討されていることから規模拡大が推論できます。",
              "explainMarks": [
                [
                  "Six Iowa shops applying to join the original fourteen members and the board evaluating a third van imply upcoming growth",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "初期14店舗に加えてアイオワ州の6店舗が加盟申請し",
                  "answer"
                ],
                [
                  "3台目のバン購入も検討されていることから規模拡大が推論できます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its board rejected applications from six bookstores earlier this summer.",
              "explain": "Wrong: The applications arrived for this autumn and encouraged expansion planning rather than rejection.",
              "jaExplain": "誤り: 申請は却下されておらず、むしろ配送車両増強の検討につながっています。",
              "explainMarks": [
                [
                  "The applications arrived for this autumn and encouraged expansion planning rather than rejection",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "申請は却下されておらず",
                  "cue"
                ],
                [
                  "むしろ配送車両増強の検討につながっています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.inference-implied",
          "distractorEngine": "trap.p7.unverified-extrapolation"
        }
      ]
    },
    {
      "id": "f02-p7-s10",
      "part": 7,
      "family": "f02-p7-set-ashford-lease-letter",
      "setType": "single",
      "range": [
        172,
        175
      ],
      "docs": [
        {
          "id": "f02-p7-s10-doc",
          "tabLabel": "Business Letter",
          "genre": "letter",
          "badge": "COMMERCIAL TENANT CORRESPONDENCE",
          "title": "Ashford Commercial Properties - Lease Renewal & East Wing Modernization",
          "meta": [
            [
              "Date",
              "August 11"
            ],
            [
              "To",
              "Dr. Isaac Okonkwo, Managing Partner, Larkspur Dental Associates"
            ],
            [
              "From",
              "Claire Lindholm, Senior Leasing Director, Ashford Commercial Properties"
            ],
            [
              "Property",
              "Suite 310, Heritage Medical Exchange, Portland"
            ]
          ],
          "paragraphs": [
            "Dear Dr. Okonkwo,",
            "Thank you for your six years as an anchor tenant at Heritage Medical Exchange. As Larkspur Dental Associates' current commercial lease for Suite 310 is scheduled to expire on December 31, I am writing to share our renewal terms along with details about an upcoming upgrade to the third floor. [1] Over the past two quarters, our engineering team has worked closely with clinical consultants to modernize the building's air filtration and acoustic insulation so that all medical suites meet updated healthcare standards.",
            "Beginning January 10, contractors will replace the overhead ductwork and install hospital-grade HEPA filtration units throughout the East Wing over a four-week period. [2] All heavy drilling and ceiling access will be strictly confined to weekends and weekday evenings after 6:30 P.M., ensuring that your patient appointments can continue without interruption during standard daytime hours. In addition, our custodial crew will perform deep-cleaning sweeps across the corridor and exam entries before 7:00 A.M. each morning.",
            "Because we value your clinic's long-standing presence in the building, Ashford Commercial Properties is offering a five-year renewal at a fixed base rent of $34 per square foot for the first two years, holding your current rate steady despite recent municipal tax increases. [3] If you sign the renewal addendum by September 30, we will also provide a $12,000 tenant improvement credit that your practice may apply toward updating reception cabinetry or exam-room flooring.",
            "Enclosed you will find the draft renewal schedule and the phased East Wing renovation blueprint. [4] Please let me know a convenient afternoon next week for us to review the floor plans together in Suite 310 and answer any questions from your partners.",
            "Sincerely, Claire Lindholm, Senior Leasing Director"
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q172",
          "family": "f02-q172-letter-main-purpose",
          "number": 172,
          "docIndex": 0,
          "prompt": "Why did Ms. Lindholm write the letter?",
          "skill": "p7.letter-purpose",
          "skillTag": "Business Letter Purpose",
          "jaSkillTag": "ビジネスレターの主目的把握",
          "evidence": [
            "I am writing to share our renewal terms along with details about an upcoming upgrade to the third floor."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "To inform Dr. Okonkwo that Suite 310 will close for four weeks in January",
              "explain": "Wrong: Daytime patient appointments will continue without interruption during the four-week East Wing upgrade.",
              "jaExplain": "誤り: 1月の4週間の工事中も日中の診療は中断なく継続できると明記されています。",
              "explainMarks": [
                [
                  "Daytime patient appointments will continue without interruption during the four-week East Wing upgrade",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1月の4週間の工事中も日中の診療は中断なく継続できると明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To present lease renewal terms and outline planned third-floor upgrades",
              "explain": "Correct: Directly paraphrases 'share our renewal terms along with details about an upcoming upgrade to the third floor'.",
              "jaExplain": "正解: 契約更新条件の提示と3階改修工事の詳細案内が書簡の目的です。",
              "explainMarks": [
                [
                  "Directly paraphrases 'share our renewal terms along with details about an upcoming upgrade to the third floor'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "契約更新条件の提示と3階改修工事の詳細案内が書簡の目的です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To bill Larkspur Dental Associates for recent municipal tax increases",
              "explain": "Wrong: Ashford is holding the clinic's current base rent steady for two years despite recent municipal tax increases.",
              "jaExplain": "誤り: 自治体税の上昇にもかかわらず、最初の2年間は現行賃料を据え置くと提案しています。",
              "explainMarks": [
                [
                  "Ashford is holding the clinic's current base rent steady for two years despite recent municipal tax increases",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自治体税の上昇にもかかわらず",
                  "cue"
                ],
                [
                  "最初の2年間は現行賃料を据え置くと提案しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To invite the dental practice to relocate into a larger wing",
              "explain": "Wrong: The letter covers renewing the existing Suite 310 lease with no proposal to relocate.",
              "jaExplain": "誤り: 別棟への移転ではなく現行の310号室の契約更新案内です。",
              "explainMarks": [
                [
                  "The letter covers renewing the existing Suite 310 lease with no proposal to relocate",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別棟への移転ではなく現行の310号室の契約更新案内です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.main-purpose-audience",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q173",
          "family": "f02-q173-letter-disruption-mitigation",
          "number": 173,
          "docIndex": 0,
          "prompt": "How will Ashford Commercial Properties minimize disruption to clinic operations in January?",
          "skill": "p7.operational-detail",
          "skillTag": "Mitigation Plan Detail",
          "jaSkillTag": "業務影響軽減策の確認",
          "evidence": [
            "All heavy drilling and ceiling access will be strictly confined to weekends and weekday evenings after 6:30 P.M."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "By restricting loud construction work to evenings and weekends",
              "explain": "Correct: Paraphrases 'All heavy drilling and ceiling access will be strictly confined to weekends and weekday evenings after 6:30 P.M.'.",
              "jaExplain": "正解: 騒音の出るドリル作業や天井裏の作業を週末と平日 6:30 P.M. 以降に限定する措置と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'All heavy drilling and ceiling access will be strictly confined to weekends and weekday evenings after 6:30 P.M.'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "騒音の出るドリル作業や天井裏の作業を週末と平日 6:30 P.M. 以降に限定する措置と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By assigning temporary exam rooms on the ground floor",
              "explain": "Wrong: No temporary relocation is planned because daytime appointments remain uninterrupted in Suite 310.",
              "jaExplain": "誤り: 1階への仮診療室割り当ては記載されていません。",
              "explainMarks": [
                [
                  "No temporary relocation is planned because daytime appointments remain uninterrupted in Suite 310.",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1階への仮診療室割り当ては記載されていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By reducing the ductwork replacement schedule to two days",
              "explain": "Wrong: The renovation still spans a four-week period starting January 10.",
              "jaExplain": "誤り: 工期は4週間のままで短縮はされていません。",
              "explainMarks": [
                [
                  "The renovation still spans a four-week period starting January 10.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "工期は4週間のままで短縮はされていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By closing East Wing corridors to patients before 9:00 A.M.",
              "explain": "Wrong: Custodial deep cleaning finishes before 7:00 A.M., with no corridor closure until 9:00 A.M.",
              "jaExplain": "誤り: 清掃作業は毎朝 7:00 A.M. 前に完了し、9:00 A.M. までの廊下閉鎖は記載されていません。",
              "explainMarks": [
                [
                  "Custodial deep cleaning finishes before 7:00 A.M.",
                  "cue"
                ],
                [
                  "with no corridor closure until 9:00 A.M.",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "清掃作業は毎朝 7:00 A.M. 前に完了し",
                  "cue"
                ],
                [
                  "9:00 A.M. までの廊下閉鎖は記載されていません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.timeframe-shift"
        },
        {
          "id": "f02-q174",
          "family": "f02-q174-letter-credit-condition",
          "number": 174,
          "docIndex": 0,
          "prompt": "What must Larkspur Dental Associates do to receive the $12,000 improvement credit?",
          "skill": "p7.conditional-incentive",
          "skillTag": "Conditional Incentive Detail",
          "jaSkillTag": "特典付与条件の確認",
          "evidence": [
            "If you sign the renewal addendum by September 30, we will also provide a $12,000 tenant improvement credit"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Hire Ashford's contractors to renovate the reception desk",
              "explain": "Wrong: Reception cabinetry is an optional use of the credit; hiring Ashford's contractors is not a stated requirement.",
              "jaExplain": "誤り: 受付カウンター改修は用途の一例であり、指定業者への発注条件はありません。",
              "explainMarks": [
                [
                  "Reception cabinetry is an optional use of the credit",
                  "cue"
                ],
                [
                  "hiring Ashford's contractors is not a stated requirement",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受付カウンター改修は用途の一例であり",
                  "cue"
                ],
                [
                  "指定業者への発注条件はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Approve the East Wing blueprints during next week's meeting",
              "explain": "Wrong: Next week's meeting is simply to review floor plans and answer partners' questions, not the credit trigger.",
              "jaExplain": "誤り: 来週の面談は図面確認と質疑応答のためであり、改装費補助の適用条件ではありません。",
              "explainMarks": [
                [
                  "Next week's meeting is simply to review floor plans and answer partners' questions, not the credit trigger",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来週の面談は図面確認と質疑応答のためであり",
                  "cue"
                ],
                [
                  "改装費補助の適用条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Pay a higher base rent starting on January 1",
              "explain": "Wrong: Base rent stays fixed at the current $34 per square foot for the first two years of the renewal.",
              "jaExplain": "誤り: 更新後最初の2年間は現行賃料が据え置かれます。",
              "explainMarks": [
                [
                  "Base rent stays fixed at the current $34 per square foot for the first two years of the renewal",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "更新後最初の2年間は現行賃料が据え置かれます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Sign the lease renewal addendum on or before September 30",
              "explain": "Correct: Directly paraphrases 'If you sign the renewal addendum by September 30, we will also provide a $12,000 tenant improvement credit'.",
              "jaExplain": "正解: 9月30日までに契約更新覚書（renewal addendum）へ署名することが12,000ドルの改装費補助の条件です。",
              "explainMarks": [
                [
                  "Directly paraphrases 'If you sign the renewal addendum by September 30, we will also provide a $12,000 tenant improvement credit'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9月30日までに契約更新覚書（renewal addendum）へ署名することが12,000ドルの改装費補助の条件です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q175",
          "family": "f02-q175-letter-sentence-insertion",
          "number": 175,
          "docIndex": 0,
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Beginning in the third year of the term, annual rent adjustments will be capped at no more than 2.5 percent.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "evidence": [
            "offering a five-year renewal at a fixed base rent of $34 per square foot for the first two years, holding your current rate steady despite recent municipal tax increases. [3] If you sign the renewal addendum by September 30, we will also provide a $12,000 tenant improvement credit"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Paragraph 1 introduces the upcoming air filtration and acoustic upgrades and has not yet mentioned lease duration or rent pricing.",
              "jaExplain": "誤り: 第1段落は換気・防音改修の背景説明であり、賃料や契約年数がまだ登場していないため文脈が断絶します。",
              "explainMarks": [
                [
                  "Paragraph 1 introduces the upcoming air filtration and acoustic upgrades and has not yet mentioned lease duration or rent pricing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1段落は換気・防音改修の背景説明であり",
                  "cue"
                ],
                [
                  "賃料や契約年数がまだ登場していないため文脈が断絶します",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Wrong: Paragraph 2 focuses strictly on the four-week January HVAC installation and after-hours construction rules, not rent adjustments.",
              "jaExplain": "誤り: 第2段落は1月の空調工事日程と夜間・週末作業ルールのみを述べており、賃料改定の話は不自然です。",
              "explainMarks": [
                [
                  "Paragraph 2 focuses strictly on the four-week January HVAC installation and after-hours construction rules",
                  "cue"
                ],
                [
                  "not rent adjustments",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落は1月の空調工事日程と夜間・週末作業ルールのみを述べており",
                  "cue"
                ],
                [
                  "賃料改定の話は不自然です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Correct: Directly follows the five-year renewal offer with fixed rent 'for the first two years' (backward) by specifying what happens 'Beginning in the third year of the term', and leads smoothly into 'we will also provide a $12,000 tenant improvement credit' (forward).",
              "jaExplain": "正解: 直前の「5年更新で最初の2年間は賃料固定」を受け、3年目以降の年次賃料改定上限（2.5%）を補完した上で、直後の「さらに（also）12,000ドルの改装費補助を提供」へ自然につながります。",
              "explainMarks": [
                [
                  "Directly follows the five-year renewal offer with fixed rent 'for the first two years' (backward) by specifying what happens 'Beginning in the third year of the term'",
                  "answer"
                ],
                [
                  "leads smoothly into 'we will also provide a $12,000 tenant improvement credit' (forward)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直前の「5年更新で最初の2年間は賃料固定」を受け",
                  "answer"
                ],
                [
                  "3年目以降の年次賃料改定上限（2.5%）を補完した上で",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Paragraph 4 closes the letter by listing enclosed documents and requesting a meeting next week; inserting a rent-cap clause there interrupts the closing logistics.",
              "jaExplain": "誤り: 第4段落は同封書類の案内と面談日程調整の結びであり、ここに賃料上限規定を入れると流れが崩れます。",
              "explainMarks": [
                [
                  "Paragraph 4 closes the letter by listing enclosed documents and requesting a meeting next week",
                  "cue"
                ],
                [
                  "inserting a rent-cap clause there interrupts the closing logistics",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第4段落は同封書類の案内と面談日程調整の結びであり",
                  "cue"
                ],
                [
                  "ここに賃料上限規定を入れると流れが崩れます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.sentence-insertion",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        }
      ]
    },
    {
      "id": "f02-p7-d01",
      "family": "f02-p7-d01-event-venue-booking",
      "part": 7,
      "setType": "double",
      "range": [
        176,
        180
      ],
      "docs": [
        {
          "id": "f02-d01-doc1",
          "tabLabel": "Document 1: Rate Sheet",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 2 · CORPORATE VENUE RATE SHEET",
          "title": "Alderbrook Glass Pavilion - Corporate Event Venue Packages",
          "subtitle": "Waterfront Conference & Reception Spaces · Portland, Oregon",
          "paragraphs": [
            "Host your next client showcase, board retreat, or corporate awards luncheon overlooking the Willamette River. Every package covers a 6-hour booking window (including setup and teardown) and includes dedicated high-speed Wi-Fi, podium sound reinforcement, on-site event supervision, and complimentary parking validations for up to 15 vehicles."
          ],
          "table": {
            "headers": [
              "Package Code",
              "Venue Space & Layout",
              "Guest Capacity",
              "Weekday Rate (Mon-Thu)",
              "Weekend Rate (Fri-Sun)"
            ],
            "rows": [
              [
                "AGP-101",
                "Cedar Boardroom (Executive U-Shape)",
                "Up to 35 guests",
                "$1,450",
                "$1,800"
              ],
              [
                "AGP-204",
                "Riverfront Gallery (Theater or Rounds)",
                "36 to 90 guests",
                "$2,900",
                "$3,600"
              ],
              [
                "AGP-308",
                "Grand Glass Atrium (Banquet & Stage)",
                "91 to 180 guests",
                "$4,800",
                "$5,900"
              ],
              [
                "AGP-415",
                "Skyline Terrace & Lounge (Standing Cocktail Reception)",
                "40 to 120 guests",
                "$2,400",
                "$3,100"
              ]
            ]
          },
          "bullets": [
            "Optional Add-Ons: Dual 4K projection screens with technician ($420 flat fee); full barista espresso station ($350 flat fee); after-hours extension beyond 9:00 P.M. ($250 per hour).",
            "Early-Booking Discount: Corporate events confirmed with a 25% deposit at least 45 days before the event date receive $300 off the base space rental rate (discount applies to space rental only, not add-ons).",
            "Catering Policy: Clients must select from our list of six approved regional caterers or pay a $400 outside-catering kitchen access fee."
          ],
          "footerNote": "Additional parking validations beyond the package allowance may be purchased on request. Contact Martin Lindqvist at bookings@alderbrookpavilion.com for contracts and site tours."
        },
        {
          "id": "f02-d01-doc2",
          "tabLabel": "Document 2: Booking E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · CLIENT INQUIRY E-MAIL",
          "title": "Venue Reservation Request - May 22 Product Showcase",
          "meta": [
            [
              "From",
              "Yumi Morita <y.morita@northstarrobotics.com>"
            ],
            [
              "To",
              "Martin Lindqvist <bookings@alderbrookpavilion.com>"
            ],
            [
              "Date",
              "April 2"
            ],
            [
              "Subject",
              "Venue Reservation Request - May 22 Product Showcase"
            ]
          ],
          "paragraphs": [
            "Dear Mr. Lindqvist,",
            "Northstar Robotics Inc. is organizing a regional client showcase and luncheon on Thursday, May 22, from 1:00 P.M. to 7:00 P.M. Based on our confirmed invitations, we expect 75 attendees and need round-table seating with clear sightlines to a presentation screen.",
            "Because we will be demonstrating live robotic-arm footage, please include the dual 4K projection screens with an on-site technician. We will not need the espresso station, and we plan to conclude our program promptly by 7:00 P.M. For lunch, we have already engaged Willamette Harvest Kitchen, which appears on your approved regional caterers list, so we expect no outside kitchen charge.",
            "Our accounting department is ready to wire the 25% deposit immediately upon receiving your contract this week, well ahead of your advance-booking cutoff. In addition, roughly 20 of our guests will be driving from Tacoma and Seattle, so could you let us know the daily rate for any parking validations beyond those included in the package?",
            "Best regards, Yumi Morita, Corporate Events Manager"
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q176",
          "family": "f02-q176-venue-included-amenities",
          "number": 176,
          "docIndex": 0,
          "prompt": "According to the rate sheet, what is included in every corporate event package?",
          "skill": "p7.detail.included-feature",
          "skillTag": "Rate Sheet Included Feature",
          "jaSkillTag": "料金表の基本付属サービス確認",
          "evidence": [
            "dedicated high-speed Wi-Fi, podium sound reinforcement, on-site event supervision, and complimentary parking validations for up to 15 vehicles"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Dual 4K projection screens and technical support",
              "explain": "Wrong: Dual 4K projection screens with a technician are listed under Optional Add-Ons for an extra $420 flat fee.",
              "jaExplain": "誤り: 技術者付きの4Kプロジェクションスクリーン2台は、追加料金420ドルの有料オプションです。",
              "explainMarks": [
                [
                  "Dual 4K projection screens with a technician are listed under Optional Add-Ons for an extra $420 flat fee",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "技術者付きの4Kプロジェクションスクリーン2台は",
                  "cue"
                ],
                [
                  "追加料金420ドルの有料オプションです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Parking validations for a limited number of vehicles",
              "explain": "Correct: Directly paraphrases 'complimentary parking validations for up to 15 vehicles' included in every package.",
              "jaExplain": "正解: 全パッケージ共通で最大15台分の無料駐車券(complimentary parking validations)が含まれるという記載の言い換えです。",
              "explainMarks": [
                [
                  "Directly paraphrases 'complimentary parking validations for up to 15 vehicles' included in every package",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全パッケージ共通で最大15台分の無料駐車券(complimentary parking validations)が含まれるという記載の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A staffed espresso bar throughout the event",
              "explain": "Wrong: The full barista espresso station is an optional $350 add-on rather than a standard inclusion.",
              "jaExplain": "誤り: バリスタ付きエスプレッソステーションは350ドルの別料金オプションです。",
              "explainMarks": [
                [
                  "The full barista espresso station is an optional $350 add-on rather than a standard inclusion",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バリスタ付きエスプレッソステーションは350ドルの別料金オプションです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Waived kitchen access for any outside caterer",
              "explain": "Wrong: Outside caterers not on the six-vendor approved list incur a $400 kitchen access fee.",
              "jaExplain": "誤り: 指定6社以外のケータリング業者を使う場合は400ドルの厨房利用料がかかります。",
              "explainMarks": [
                [
                  "Outside caterers not on the six-vendor approved list incur a $400 kitchen access fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "指定6社以外のケータリング業者を使う場合は400ドルの厨房利用料がかかります",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q177",
          "family": "f02-q177-venue-catering-fee-rule",
          "number": 177,
          "docIndex": 0,
          "prompt": "When does Alderbrook Glass Pavilion charge a $400 kitchen access fee?",
          "skill": "p7.detail.conditional-fee",
          "skillTag": "Policy Fee Condition Scan",
          "jaSkillTag": "追加料金の適用条件スキャン",
          "evidence": [
            "Clients must select from our list of six approved regional caterers or pay a $400 outside-catering kitchen access fee."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "When an event continues past 9:00 P.M.",
              "explain": "Wrong: Extending an event past 9:00 P.M. incurs a $250-per-hour after-hours charge, not a $400 kitchen fee.",
              "jaExplain": "誤り: 午後9時以降の延長料金は1時間あたり250ドルであり、厨房利用料ではありません。",
              "explainMarks": [
                [
                  "Extending an event past 9:00 P.M. incurs a $250-per-hour after-hours charge",
                  "cue"
                ],
                [
                  "not a $400 kitchen fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午後9時以降の延長料金は1時間あたり250ドルであり",
                  "cue"
                ],
                [
                  "厨房利用料ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When a client pays a deposit fewer than 45 days early",
              "explain": "Wrong: Booking inside 45 days only forfeits the $300 early-booking discount; it triggers no $400 fee.",
              "jaExplain": "誤り: 45日前を切ると300ドルの早割が適用されないだけで、400ドルの追加料金は発生しません。",
              "explainMarks": [
                [
                  "Booking inside 45 days only forfeits the $300 early-booking discount",
                  "cue"
                ],
                [
                  "it triggers no $400 fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "45日前を切ると300ドルの早割が適用されないだけで",
                  "cue"
                ],
                [
                  "400ドルの追加料金は発生しません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "When total attendance exceeds 90 seated guests",
              "explain": "Wrong: Attendance above 90 guests requires a larger venue tier (AGP-308), not a kitchen access surcharge.",
              "jaExplain": "誤り: 90名超は上位会場パッケージの選択基準であり、厨房利用料の条件ではありません。",
              "explainMarks": [
                [
                  "Attendance above 90 guests requires a larger venue tier (AGP-308)",
                  "cue"
                ],
                [
                  "not a kitchen access surcharge",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "90名超は上位会場パッケージの選択基準であり",
                  "cue"
                ],
                [
                  "厨房利用料の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When a client hires a caterer not on the approved list",
              "explain": "Correct: Directly matches the Catering Policy rule charging $400 if a client does not choose from the six approved regional caterers.",
              "jaExplain": "正解: 会場指定の6社以外の外部ケータリング業者を利用する場合に、400ドルの厨房利用料が請求されます。",
              "explainMarks": [
                [
                  "Directly matches the Catering Policy rule charging $400 if a client does not choose from the six approved regional caterers",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会場指定の6社以外の外部ケータリング業者を利用する場合に",
                  "answer"
                ],
                [
                  "400ドルの厨房利用料が請求されます",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q178",
          "family": "f02-q178-venue-package-code-link",
          "number": 178,
          "docIndex": 1,
          "prompt": "Which venue package code best matches Northstar Robotics Inc.'s event requirements?",
          "skill": "p7.cross-doc.capacity-layout-match",
          "skillTag": "Cross-Document Package Match",
          "jaSkillTag": "2文書照合（人数・レイアウトからプラン特定）",
          "evidence": [
            "AGP-204",
            "Riverfront Gallery (Theater or Rounds)",
            "we expect 75 attendees and need round-table seating"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "AGP-101",
              "explain": "Wrong: Cedar Boardroom (AGP-101) accommodates at most 35 guests in a U-shape, far too small for 75 attendees.",
              "jaExplain": "誤り: AGP-101は最大35名のU字型会議室のため、75名のイベントには収容不足です。",
              "explainMarks": [
                [
                  "Cedar Boardroom (AGP-101) accommodates at most 35 guests in a U-shape",
                  "cue"
                ],
                [
                  "far too small for 75 attendees",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "AGP-101は最大35名のU字型会議室のため",
                  "cue"
                ],
                [
                  "75名のイベントには収容不足です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "AGP-415",
              "explain": "Trap: Skyline Terrace & Lounge fits 40 to 120 guests, but it is strictly a standing cocktail reception layout, not round-table seating.",
              "jaExplain": "罠: AGP-415は40〜120名収容ですが立食カクテル専用であり、丸テーブル着席の要望に合いません。",
              "explainMarks": [
                [
                  "Skyline Terrace & Lounge fits 40 to 120 guests",
                  "cue"
                ],
                [
                  "not round-table seating",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "AGP-415は40〜120名収容ですが立食カクテル専用であり",
                  "cue"
                ],
                [
                  "丸テーブル着席の要望に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "AGP-204",
              "explain": "Correct (Doc 1 + Doc 2): Doc 2 specifies 75 attendees and round-table seating, matching AGP-204 (Riverfront Gallery: 36 to 90 guests, Theater or Rounds).",
              "jaExplain": "正解(2文書照合): 文書2の「75名・丸テーブル着席」に一致するのは文書1のAGP-204(36〜90名・シアターまたは丸テーブル)です。",
              "explainMarks": [
                [
                  "Doc 2 specifies 75 attendees and round-table seating",
                  "cue"
                ],
                [
                  "matching AGP-204 (Riverfront Gallery: 36 to 90 guests, Theater or Rounds)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の「75名・丸テーブル着席」に一致するのは文書1のAGP-204(36〜90名・シアターまたは丸テーブル)です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "AGP-308",
              "explain": "Wrong: Grand Glass Atrium is designated for larger banquets of 91 to 180 guests rather than 75 attendees.",
              "jaExplain": "誤り: AGP-308は91〜180名向けの大型会場であり、75名規模には該当しません。",
              "explainMarks": [
                [
                  "Grand Glass Atrium is designated for larger banquets of 91 to 180 guests rather than 75 attendees",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "AGP-308は91〜180名向けの大型会場であり",
                  "cue"
                ],
                [
                  "75名規模には該当しません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q179",
          "family": "f02-q179-venue-total-price-calc",
          "number": 179,
          "docIndex": 1,
          "prompt": "Assuming Northstar Robotics Inc. wires its deposit this week, how much will the company pay Alderbrook Glass Pavilion for space rental and requested add-ons, excluding extra parking?",
          "skill": "p7.cross-doc.pricing-calculation",
          "skillTag": "Cross-Document Rate & Discount Math",
          "jaSkillTag": "2文書照合（平日料金・早割・オプション計算）",
          "evidence": [
            "$2,900",
            "dual 4K projection screens",
            "receive $300 off the base space rental rate"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$3,020",
              "explain": "Correct (Doc 1 + Doc 2): AGP-204 Thursday weekday rate ($2,900) minus $300 early-booking discount (April 2 to May 22 exceeds 45 days) plus $420 dual 4K screens = $3,020.",
              "jaExplain": "正解(2文書計算): AGP-204の木曜平日料金($2,900)から45日以上前予約の早割($300)を引き、4Kスクリーン($420)を加算すると$3,020です。",
              "explainMarks": [
                [
                  "AGP-204 Thursday weekday rate ($2,900) minus $300 early-booking discount (April 2 to May 22 exceeds 45 days) plus $420 dual 4K screens = $3,020.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "AGP-204の木曜平日料金($2,900)から45日以上前予約の早割($300)を引き",
                  "answer"
                ],
                [
                  "4Kスクリーン($420)を加算すると$3,020です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$3,320",
              "explain": "Trap: Adds $2,900 weekday rental and $420 screens while overlooking the $300 early-booking discount.",
              "jaExplain": "罠: 平日料金($2,900)とスクリーン代($420)を足し、早割($300)の適用を見落とした金額です。",
              "explainMarks": [
                [
                  "Adds $2,900 weekday rental and $420 screens while overlooking the $300 early-booking discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "平日料金($2,900)とスクリーン代($420)を足し",
                  "cue"
                ],
                [
                  "早割($300)の適用を見落とした金額です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$3,420",
              "explain": "Trap: Wrongly adds the $400 outside-catering fee ($3,020 + $400), even though Willamette Harvest Kitchen is on the approved caterers list.",
              "jaExplain": "罠: 指定リスト掲載のケータリング業者を使うため不要な外部厨房利用料($400)を誤って加算した金額です。",
              "explainMarks": [
                [
                  "Wrongly adds the $400 outside-catering fee ($3,020 + $400)",
                  "cue"
                ],
                [
                  "Willamette Harvest Kitchen is on the approved caterers list",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "指定リスト掲載のケータリング業者を使うため不要な外部厨房利用料($400)を誤って加算した金額です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$3,720",
              "explain": "Trap: Applies the Fri-Sun weekend rate ($3,600 - $300 + $420) instead of the Mon-Thu weekday rate for Thursday, May 22.",
              "jaExplain": "罠: 木曜開催(平日扱い)なのに誤って金〜日の週末料金($3,600)で計算した金額です。",
              "explainMarks": [
                [
                  "Applies the Fri-Sun weekend rate ($3,600 - $300 + $420) instead of the Mon-Thu weekday rate for Thursday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木曜開催(平日扱い)なのに誤って金〜日の週末料金($3,600)で計算した金額です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math",
          "distractorEngine": "trap.p7.timeframe-shift",
          "l1TrapId": "l1.numbers-dates-teenty"
        },
        {
          "id": "f02-q180",
          "family": "f02-q180-venue-extra-parking-calc",
          "number": 180,
          "docIndex": 1,
          "prompt": "Approximately how many additional parking validations will Northstar Robotics Inc. need beyond its package allowance?",
          "skill": "p7.cross-doc.quantity-difference",
          "skillTag": "Cross-Document Allowance Difference",
          "jaSkillTag": "2文書照合（無料枠超過分の算出）",
          "evidence": [
            "complimentary parking validations for up to 15 vehicles",
            "roughly 20 of our guests will be driving from Tacoma and Seattle"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "15",
              "explain": "Trap: 15 is the number of complimentary validations already included in the package, not the additional amount needed.",
              "jaExplain": "罠: 15台はパッケージに最初から含まれる無料枠の台数であり、追加購入分ではありません。",
              "explainMarks": [
                [
                  "15 is the number of complimentary validations already included in the package",
                  "cue"
                ],
                [
                  "not the additional amount needed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "15台はパッケージに最初から含まれる無料枠の台数であり",
                  "cue"
                ],
                [
                  "追加購入分ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "5",
              "explain": "Correct (Doc 1 + Doc 2): Doc 2 estimates 20 driving guests, while Doc 1 includes 15 complimentary vehicle validations (20 - 15 = 5 additional validations).",
              "jaExplain": "正解(2文書照合): 車で来場予定の約20名(文書2)から無料枠15台(文書1)を引いた5台分が追加で必要です。",
              "explainMarks": [
                [
                  "Doc 2 estimates 20 driving guests",
                  "cue"
                ],
                [
                  "Doc 1 includes 15 complimentary vehicle validations (20 - 15 = 5 additional validations)",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "車で来場予定の約20名(文書2)から無料枠15台(文書1)を引いた5台分が追加で必要です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "20",
              "explain": "Trap: 20 is the total number of driving guests, failing to subtract the 15 complimentary package validations.",
              "jaExplain": "罠: 20台は車での来場者総数であり、無料枠の15台を差し引き忘れています。",
              "explainMarks": [
                [
                  "20 is the total number of driving guests",
                  "cue"
                ],
                [
                  "failing to subtract the 15 complimentary package validations",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "20台は車での来場者総数であり",
                  "cue"
                ],
                [
                  "無料枠の15台を差し引き忘れています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "35",
              "explain": "Wrong: Combines the two figures (20 + 15) or confuses parking count with the Cedar Boardroom capacity of 35.",
              "jaExplain": "誤り: 20と15を足し合わせた誤算、または小会議室の定員35名との混同です。",
              "explainMarks": [
                [
                  "Combines the two figures (20 + 15) or confuses parking count with the Cedar Boardroom capacity of 35.",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "20と15を足し合わせた誤算",
                  "cue"
                ],
                [
                  "または小会議室の定員35名との混同です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math",
          "distractorEngine": "trap.p7.quantifier-inflation",
          "l1TrapId": "l1.numbers-dates-teenty"
        }
      ]
    },
    {
      "id": "f02-p7-d02",
      "family": "f02-p7-d02-travel-reimbursement-policy",
      "part": 7,
      "setType": "double",
      "range": [
        181,
        185
      ],
      "docs": [
        {
          "id": "f02-d02-doc1",
          "tabLabel": "Document 1: Policy Notice",
          "genre": "notice",
          "badge": "DOCUMENT 1 OF 2 · CORPORATE EXPENSE POLICY",
          "title": "Updated Business Travel & Expense Reimbursement Policy",
          "subtitle": "Bramblewood BioAnalytics · Effective February 1",
          "meta": [
            [
              "Issued By",
              "Corporate Finance & Payroll Office"
            ],
            [
              "Applies To",
              "All Full-Time and Field Staff"
            ]
          ],
          "paragraphs": [
            "To streamline expense auditing and control rising travel costs, Bramblewood BioAnalytics has updated its reimbursement standards for all domestic and international client trips beginning February 1. Expense reports must be submitted through the ConcurLink portal within 14 calendar days of trip completion; late submissions require written sign-off from a department vice president."
          ],
          "bullets": [
            "Airfare & Rail: Employees must book economy-class tickets at least 10 days before departure. Upgrades to extra-legroom seats are reimbursable only on single nonstop flight segments lasting 5 hours or longer.",
            "Lodging Cap: Standard hotel reimbursement is capped at $210 per night before taxes, except in designated Tier-1 metropolitan areas (New York, San Francisco, Boston, and London), where the nightly cap is $295 before taxes.",
            "Meals & Incidentals: Daily meal expenses are reimbursed up to $75 per day based on itemized receipts. Credit-card summary slips without itemized food lists are not accepted, and alcoholic beverages are never reimbursable.",
            "Ground Transportation: Airport rail transit, taxis, and rideshare trips are fully reimbursable. Rental cars require pre-approval from a regional manager unless no public transit or rideshare service operates within 20 miles of the client facility."
          ],
          "footerNote": "Approved reimbursements are deposited directly into the employee's payroll account on the second Friday following portal approval."
        },
        {
          "id": "f02-d02-doc2",
          "tabLabel": "Document 2: Employee E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · EXPENSE INQUIRY E-MAIL",
          "title": "Clarification on Expense Report #EXP-4092 (Boston Client Trip)",
          "meta": [
            [
              "From",
              "Tomasz Zielinski <t.zielinski@bramblewoodbio.com>"
            ],
            [
              "To",
              "Samira Al-Haddad <ap-expenses@bramblewoodbio.com>"
            ],
            [
              "Date",
              "March 19"
            ],
            [
              "Subject",
              "Clarification on Expense Report #EXP-4092 (Boston Client Trip)"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Al-Haddad,",
            "I returned to Minneapolis on March 11 from a three-day client calibration trip to Boston and am submitting Expense Report #EXP-4092 today along with scanned copies of all my receipts. Before your team finalizes the payout, I wanted to flag three items so there are no surprises during review.",
            "First, my nonstop return flight from Boston to Minneapolis lasted three hours and twenty minutes, and I paid an extra $65 at the gate to move into an exit-row seat because I needed space to finish a client presentation. Second, my hotel near South Station in Boston charged $265 per night before taxes for two nights due to a regional biotech conference that week.",
            "Third, I have an itemized lunch receipt from Tuesday totaling $42 ($28 for an entree and sparkling water, plus $14 for a glass of wine), and a $38 dinner receipt from a diner where the cashier printed only the credit-card signature slip without listing the dishes ordered. Finally, I used the commuter train and taxis throughout the trip and did not rent a vehicle.",
            "Please let me know which items will be approved and when I can expect the reimbursement to arrive if your team clears the report this Friday, March 21.",
            "Best regards, Tomasz Zielinski, Field Applications Scientist"
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q181",
          "family": "f02-q181-travel-late-signoff-rule",
          "number": 181,
          "docIndex": 0,
          "prompt": "According to the policy notice, when is written approval from a department vice president necessary?",
          "skill": "p7.detail.policy-trigger",
          "skillTag": "Policy Approval Condition",
          "jaSkillTag": "社内規定の承認条件確認",
          "evidence": [
            "within 14 calendar days of trip completion; late submissions require written sign-off from a department vice president"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "When an employee books airfare fewer than 10 days before departure",
              "explain": "Wrong: The 10-day advance booking rule states no vice-president sign-off mechanism.",
              "jaExplain": "誤り: 10日前までの予約規定には部門副社長の承認手続きは記載されていません。",
              "explainMarks": [
                [
                  "The 10-day advance booking rule states no vice-president sign-off mechanism",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10日前までの予約規定には部門副社長の承認手続きは記載されていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When an employee rents a car for a client visit",
              "explain": "Wrong: Rental cars require pre-approval from a regional manager, not a department vice president.",
              "jaExplain": "誤り: レンタカーの事前承認者は地域マネージャー(regional manager)であり副社長ではありません。",
              "explainMarks": [
                [
                  "Rental cars require pre-approval from a regional manager",
                  "cue"
                ],
                [
                  "not a department vice president",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レンタカーの事前承認者は地域マネージャー(regional manager)であり副社長ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "When an expense report is filed more than two weeks after a trip ends",
              "explain": "Correct: Paraphrases submitting later than '14 calendar days of trip completion', which requires written VP sign-off.",
              "jaExplain": "正解: 出張終了後14日(2週間)を過ぎて提出する遅延精算に部門副社長の書面承認が必要です。",
              "explainMarks": [
                [
                  "Paraphrases submitting later than '14 calendar days of trip completion'",
                  "answer"
                ],
                [
                  "which requires written VP sign-off",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出張終了後14日(2週間)を過ぎて提出する遅延精算に部門副社長の書面承認が必要です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When a hotel stay takes place in a Tier-1 metropolitan area",
              "explain": "Wrong: Tier-1 cities simply carry a higher automatic $295 nightly cap with no VP approval needed.",
              "jaExplain": "誤り: Tier-1都市では自動的に上限が295ドルに上がるだけで、副社長の承認は不要です。",
              "explainMarks": [
                [
                  "Tier-1 cities simply carry a higher automatic $295 nightly cap with no VP approval needed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Tier-1都市では自動的に上限が295ドルに上がるだけで",
                  "cue"
                ],
                [
                  "副社長の承認は不要です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q182",
          "family": "f02-q182-travel-rental-car-exception",
          "number": 182,
          "docIndex": 0,
          "prompt": "Under what condition may an employee rent a car without prior permission from a regional manager?",
          "skill": "p7.detail.exception-unless",
          "skillTag": "Conditional Exception ('unless')",
          "jaSkillTag": "unless例外条件の正確な読み取り",
          "evidence": [
            "Rental cars require pre-approval from a regional manager unless no public transit or rideshare service operates within 20 miles of the client facility."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "When transit and rideshare services do not operate near the client site",
              "explain": "Correct: Directly matches the 'unless' clause in the Ground Transportation bullet.",
              "jaExplain": "正解: 顧客施設から20マイル以内に公共交通機関も配車サービスもない場合のみ事前承認が不要です。",
              "explainMarks": [
                [
                  "Directly matches the 'unless' clause in the Ground Transportation bullet",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "顧客施設から20マイル以内に公共交通機関も配車サービスもない場合のみ事前承認が不要です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When the employee travels with heavy calibration equipment",
              "explain": "Wrong: Equipment weight is never listed as a rental-car exception in the policy.",
              "jaExplain": "誤り: 機材の携行はレンタカー例外条件として規定されていません。",
              "explainMarks": [
                [
                  "Equipment weight is never listed as a rental-car exception in the policy",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機材の携行はレンタカー例外条件として規定されていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "When the trip lasts three days or fewer in a domestic city",
              "explain": "Wrong: Trip duration does not exempt an employee from rental-car pre-approval.",
              "jaExplain": "誤り: 出張日数の短さはレンタカー承認免除の条件ではありません。",
              "explainMarks": [
                [
                  "Trip duration does not exempt an employee from rental-car pre-approval",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出張日数の短さはレンタカー承認免除の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When the car rental rate is lower than round-trip airport taxi fares",
              "explain": "Wrong: Cost comparison against taxi fares is not mentioned as an exemption.",
              "jaExplain": "誤り: タクシー代との価格比較による例外は記載されていません。",
              "explainMarks": [
                [
                  "Cost comparison against taxi fares is not mentioned as an exemption",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タクシー代との価格比較による例外は記載されていません",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.unverified-extrapolation"
        },
        {
          "id": "f02-q183",
          "family": "f02-q183-travel-eligible-item-link",
          "number": 183,
          "docIndex": 1,
          "prompt": "Which expense flagged in Mr. Zielinski's e-mail qualifies for full reimbursement under company policy?",
          "skill": "p7.cross-doc.policy-eligibility",
          "skillTag": "Cross-Document Policy Compliance",
          "jaSkillTag": "2文書照合（規定と精算項目の適合判定）",
          "evidence": [
            "designated Tier-1 metropolitan areas (New York, San Francisco, Boston, and London), where the nightly cap is $295 before taxes",
            "my hotel near South Station in Boston charged $265 per night before taxes"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "The $65 exit-row flight upgrade",
              "explain": "Wrong: Extra-legroom upgrades require a nonstop segment of at least 5 hours, whereas his flight lasted 3 hours and 20 minutes.",
              "jaExplain": "誤り: 足元の広い座席への変更は5時間以上の直行便限定ですが、搭乗便は3時間20分だったため対象外です。",
              "explainMarks": [
                [
                  "Extra-legroom upgrades require a nonstop segment of at least 5 hours",
                  "cue"
                ],
                [
                  "his flight lasted 3 hours and 20 minutes",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "足元の広い座席への変更は5時間以上の直行便限定ですが",
                  "cue"
                ],
                [
                  "搭乗便は3時間20分だったため対象外です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The $38 diner receipt",
              "explain": "Wrong: The diner printed only a credit-card signature slip without itemized food items, which Doc 1 explicitly rejects.",
              "jaExplain": "誤り: 料理明細のないクレジットカード控えのみのため、文書1の規定により受理されません。",
              "explainMarks": [
                [
                  "The diner printed only a credit-card signature slip without itemized food items",
                  "cue"
                ],
                [
                  "which Doc 1 explicitly rejects",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "料理明細のないクレジットカード控えのみのため",
                  "cue"
                ],
                [
                  "文書1の規定により受理されません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The entire $42 Tuesday lunch bill",
              "explain": "Wrong: That bill includes $14 for a glass of wine, and alcoholic beverages are never reimbursable.",
              "jaExplain": "誤り: 42ドルのうち14ドルはワイン代であり、酒類は一切精算対象外のため全額支給にはなりません。",
              "explainMarks": [
                [
                  "That bill includes $14 for a glass of wine",
                  "cue"
                ],
                [
                  "alcoholic beverages are never reimbursable",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "42ドルのうち14ドルはワイン代であり",
                  "cue"
                ],
                [
                  "酒類は一切精算対象外のため全額支給にはなりません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The $265-per-night Boston hotel stay",
              "explain": "Correct (Doc 1 + Doc 2): Doc 1 designates Boston as a Tier-1 metropolitan area with a $295 pre-tax cap, so his $265 nightly rate is fully reimbursable.",
              "jaExplain": "正解(2文書照合): ボストンは文書1のTier-1都市(上限295ドル)に指定されており、税抜265ドルの宿泊費は全額精算可能です。",
              "explainMarks": [
                [
                  "Doc 1 designates Boston as a Tier-1 metropolitan area with a $295 pre-tax cap",
                  "cue"
                ],
                [
                  "his $265 nightly rate is fully reimbursable",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ボストンは文書1のTier-1都市(上限295ドル)に指定されており",
                  "answer"
                ],
                [
                  "税抜265ドルの宿泊費は全額精算可能です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc",
          "distractorEngine": "trap.p7.quantifier-inflation"
        },
        {
          "id": "f02-q184",
          "family": "f02-q184-travel-meal-amount-calc",
          "number": 184,
          "docIndex": 1,
          "prompt": "How much of the meal expenses described in Mr. Zielinski's e-mail will Bramblewood BioAnalytics reimburse?",
          "skill": "p7.cross-doc.deduction-calculation",
          "skillTag": "Cross-Document Meal Eligibility Math",
          "jaSkillTag": "2文書照合（食費精算額の厳密計算）",
          "evidence": [
            "Credit-card summary slips without itemized food lists are not accepted, and alcoholic beverages are never reimbursable.",
            "itemized lunch receipt from Tuesday totaling $42 ($28 for an entree and sparkling water, plus $14 for a glass of wine)",
            "printed only the credit-card signature slip without listing the dishes ordered"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$28",
              "explain": "Correct (Doc 1 + Doc 2): Only the itemized non-alcoholic lunch items ($28 entree and sparkling water) qualify; the $14 wine and the $38 unitemized dinner slip are excluded.",
              "jaExplain": "正解(2文書計算): 明細付き昼食のうち酒類($14)を除く料理と炭酸水の$28のみが承認され、明細なしの夕食($38)も対象外です。",
              "explainMarks": [
                [
                  "Only the itemized non-alcoholic lunch items ($28 entree and sparkling water) qualify",
                  "answer"
                ],
                [
                  "the $14 wine and the $38 unitemized dinner slip are excluded",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "明細付き昼食のうち酒類($14)を除く料理と炭酸水の$28のみが承認され",
                  "answer"
                ],
                [
                  "明細なしの夕食($38)も対象外です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$42",
              "explain": "Trap: Includes the $14 glass of wine from the itemized lunch receipt, violating the zero-alcohol rule.",
              "jaExplain": "罠: 精算不可のワイン代($14)を含めた昼食総額($42)のまま計算した誤答です。",
              "explainMarks": [
                [
                  "Includes the $14 glass of wine from the itemized lunch receipt",
                  "cue"
                ],
                [
                  "violating the zero-alcohol rule",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "精算不可のワイン代($14)を含めた昼食総額($42)のまま計算した誤答です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$66",
              "explain": "Trap: Adds the $28 eligible lunch and the $38 diner charge, ignoring the rule rejecting unitemized credit-card slips.",
              "jaExplain": "罠: 明細のない夕食($38)を誤って昼食($28)に加算した金額です。",
              "explainMarks": [
                [
                  "Adds the $28 eligible lunch and the $38 diner charge",
                  "cue"
                ],
                [
                  "ignoring the rule rejecting unitemized credit-card slips",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "明細のない夕食($38)を誤って昼食($28)に加算した金額です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$75",
              "explain": "Trap: Uses the $75 daily meal cap without checking whether the submitted receipts actually comply with policy.",
              "jaExplain": "罠: 1日上限額の$75をそのまま選んでおり、領収書要件と酒類除外を見落としています。",
              "explainMarks": [
                [
                  "Uses the $75 daily meal cap without checking whether the submitted receipts actually comply with policy",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1日上限額の$75をそのまま選んでおり",
                  "cue"
                ],
                [
                  "領収書要件と酒類除外を見落としています",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math",
          "distractorEngine": "trap.p7.quantifier-inflation",
          "l1TrapId": "l1.numbers-dates-teenty"
        },
        {
          "id": "f02-q185",
          "family": "f02-q185-travel-payout-date-calc",
          "number": 185,
          "docIndex": 1,
          "prompt": "If Ms. Al-Haddad's team approves Report #EXP-4092 on March 21, when will the reimbursement be deposited into Mr. Zielinski's payroll account?",
          "skill": "p7.cross-doc.calendar-calculation",
          "skillTag": "Cross-Document Deposit Date Calculation",
          "jaSkillTag": "2文書照合（承認日からの振込日計算）",
          "evidence": [
            "deposited directly into the employee's payroll account on the second Friday following portal approval.",
            "if your team clears the report this Friday, March 21"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "On March 21",
              "explain": "Wrong: March 21 is the portal approval date itself, not the second Friday following approval.",
              "jaExplain": "誤り: 3月21日はポータル承認日当日であり、振込日ではありません。",
              "explainMarks": [
                [
                  "March 21 is the portal approval date itself",
                  "cue"
                ],
                [
                  "not the second Friday following approval",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月21日はポータル承認日当日であり",
                  "cue"
                ],
                [
                  "振込日ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "On March 28",
              "explain": "Trap: March 28 is the first Friday following March 21 (7 days later), whereas the policy specifies the second Friday.",
              "jaExplain": "罠: 3月28日は承認後の最初の金曜日(1週間後)です。規定は承認後2回目の金曜日(2週間後)です。",
              "explainMarks": [
                [
                  "March 28 is the first Friday following March 21 (7 days later)",
                  "cue"
                ],
                [
                  "the policy specifies the second Friday",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月28日は承認後の最初の金曜日(1週間後)です",
                  "cue"
                ],
                [
                  "規定は承認後2回目の金曜日(2週間後)です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "On April 4",
              "explain": "Correct (Doc 1 + Doc 2): Counting two Fridays after Friday, March 21 gives March 28 (first) and April 4 (second, 14 days after March 21).",
              "jaExplain": "正解(2文書計算): 承認日の3月21日(金)から数えて1回目の金曜が3月28日、2回目の金曜が4月4日になります。",
              "explainMarks": [
                [
                  "Counting two Fridays after Friday",
                  "answer"
                ],
                [
                  "March 21 gives March 28 (first) and April 4 (second, 14 days after March 21)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "承認日の3月21日(金)から数えて1回目の金曜が3月28日",
                  "answer"
                ],
                [
                  "2回目の金曜が4月4日になります",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "On April 11",
              "explain": "Wrong: April 11 would be the third Friday following March 21, one week too late.",
              "jaExplain": "誤り: 4月11日は承認後3回目の金曜日となり、規定より1週間遅くなります。",
              "explainMarks": [
                [
                  "April 11 would be the third Friday following March 21",
                  "cue"
                ],
                [
                  "one week too late",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月11日は承認後3回目の金曜日となり",
                  "cue"
                ],
                [
                  "規定より1週間遅くなります",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math",
          "distractorEngine": "trap.p7.timeframe-shift",
          "l1TrapId": "l1.numbers-dates-teenty"
        }
      ]
    },
    {
      "id": "f02-p7-t01",
      "family": "f02-p7-t01-catalog-receipt-adjustment",
      "part": 7,
      "setType": "triple",
      "range": [
        186,
        190
      ],
      "docs": [
        {
          "id": "f02-t01-doc1",
          "tabLabel": "Document 1: Equipment Catalog",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 3 · COMMERCIAL EQUIPMENT CATALOG",
          "title": "VerveBrew Commercial Equipment - Autumn Cafe Hardware Catalog",
          "subtitle": "NSF-Certified Espresso Machines, Grinders & Water Systems · Denver, CO",
          "paragraphs": [
            "Equip your coffee bar with commercial hardware backed by our 3-year parts warranty. Online orders ship from our Denver warehouse within two business days unless an item is marked as custom-calibrated."
          ],
          "table": {
            "headers": [
              "Model ID",
              "Equipment Description",
              "Power / Spec",
              "Unit Price",
              "Fulfillment Note"
            ],
            "rows": [
              [
                "VB-600",
                "Twin-Group Espresso Machine",
                "220V · Dual Boiler",
                "$3,200",
                "Custom-calibrated (ships in 5 business days)"
              ],
              [
                "VB-240",
                "Precision Conical Burr Grinder",
                "110V · 64mm Burrs",
                "$680",
                "In-stock standard dispatch"
              ],
              [
                "VB-115",
                "Commercial Milk Pitcher Steamer",
                "110V · Rapid Steam",
                "$490",
                "In-stock standard dispatch"
              ],
              [
                "VB-088",
                "Inline Scale-Control Water Filter Kit",
                "12,000-Liter Capacity",
                "$190",
                "Free when bundled with VB-600"
              ]
            ]
          },
          "bullets": [
            "Bundle Offer: Purchase any Twin-Group Espresso Machine (VB-600) and receive one Inline Scale-Control Water Filter Kit (VB-088) at no charge automatically at checkout.",
            "Freight & Handling: Standard ground pallet shipping is $160 per order, waived on merchandise totals of $4,500 or above after promotional credits. Expedited 2-day air freight is $290 flat.",
            "Exchanges: Unopened in-stock units may be exchanged within 30 days of delivery with no restocking fee."
          ],
          "footerNote": "Questions about voltage specs or split shipments? Contact orders@vervebrew.com before dispatch."
        },
        {
          "id": "f02-t01-doc2",
          "tabLabel": "Document 2: Order Receipt",
          "genre": "invoice",
          "badge": "DOCUMENT 2 OF 3 · ORDER CONFIRMATION RECEIPT",
          "title": "Order Confirmation Receipt #VB-77410",
          "meta": [
            [
              "Customer",
              "Darius Osei, Copperleaf Roasters (Austin, TX)"
            ],
            [
              "Order Date",
              "October 6 (Monday)"
            ],
            [
              "Shipping Method",
              "Standard Ground Pallet"
            ],
            [
              "Payment Status",
              "Paid via Corporate Visa ending in 4821"
            ]
          ],
          "paragraphs": [
            "Thank you for ordering from VerveBrew Commercial Equipment. Please keep this receipt for warranty registration and freight receiving."
          ],
          "table": {
            "headers": [
              "Model ID",
              "Qty",
              "Unit Price",
              "Line Total"
            ],
            "rows": [
              [
                "VB-600",
                "1",
                "$3,200",
                "$3,200"
              ],
              [
                "VB-240",
                "2",
                "$680",
                "$1,360"
              ],
              [
                "VB-088",
                "1",
                "$190",
                "$190"
              ]
            ]
          },
          "bullets": [
            "Merchandise Subtotal: $4,750",
            "Shipping (Standard Ground Pallet): $0 (Waived - order over $4,500)",
            "Total Charged on October 6: $4,750"
          ],
          "footerNote": "Estimated Dispatch Date: October 13 (all items held to ship together on a single pallet)."
        },
        {
          "id": "f02-t01-doc3",
          "tabLabel": "Document 3: Adjustment E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · CUSTOMER SERVICE E-MAIL",
          "title": "Billing Adjustment & Dispatch Update for Order #VB-77410",
          "meta": [
            [
              "From",
              "Gemma Whitaker <orders@vervebrew.com>"
            ],
            [
              "To",
              "Darius Osei <d.osei@copperleafroasters.com>"
            ],
            [
              "Date",
              "October 8"
            ],
            [
              "Subject",
              "Billing Adjustment & Dispatch Update for Order #VB-77410"
            ]
          ],
          "paragraphs": [
            "Dear Mr. Osei,",
            "Thank you for calling our support desk earlier today regarding Order #VB-77410. After reviewing your receipt, I confirmed that our online checkout script failed to apply the complimentary water filter promotion when you added Model VB-088 to your cart alongside the VB-600 espresso machine.",
            "I have now credited $190 back to your corporate Visa card ending in 4821 so that the filter kit is completely free as advertised. Because your adjusted merchandise total remains above our free-freight threshold, your standard ground pallet shipping will remain waived at $0.",
            "In addition, per your request during our call, we have separated the two in-stock burr grinders from the main pallet so your Austin baristas can begin training right away. Those two units left our Denver warehouse this afternoon via standard parcel post at no extra fee and are scheduled to arrive on Friday, October 10. Your custom-calibrated espresso machine and complimentary water filter kit will still depart on Monday, October 13 as scheduled.",
            "Warm regards, Gemma Whitaker, Senior Order Specialist"
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q186",
          "family": "f02-q186-catalog-calibration-leadtime",
          "number": 186,
          "docIndex": 0,
          "prompt": "According to the catalog, which model requires more than two business days to ship from Denver?",
          "skill": "p7.detail.table-spec-lookup",
          "skillTag": "Catalog Spec Table Scan",
          "jaSkillTag": "カタログ仕様表の出荷日数確認",
          "evidence": [
            "VB-600",
            "Custom-calibrated (ships in 5 business days)"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "VB-088",
              "explain": "Wrong: Model VB-088 is an inline water filter kit with no 5-day custom-calibration lead time.",
              "jaExplain": "誤り: VB-088は浄水フィルターキットであり、5営業日の個別調整対象ではありません。",
              "explainMarks": [
                [
                  "Model VB-088 is an inline water filter kit with no 5-day custom-calibration lead time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "VB-088は浄水フィルターキットであり",
                  "cue"
                ],
                [
                  "5営業日の個別調整対象ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "VB-115",
              "explain": "Wrong: Model VB-115 is marked 'In-stock standard dispatch', meaning it ships within two business days.",
              "jaExplain": "誤り: VB-115は在庫品・標準出荷(2営業日以内)と記載されています。",
              "explainMarks": [
                [
                  "Model VB-115 is marked 'In-stock standard dispatch'",
                  "cue"
                ],
                [
                  "meaning it ships within two business days",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "VB-115は在庫品・標準出荷(2営業日以内)と記載されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "VB-240",
              "explain": "Wrong: Model VB-240 is also marked 'In-stock standard dispatch' rather than custom-calibrated.",
              "jaExplain": "誤り: VB-240も在庫品・標準出荷(2営業日以内)です。",
              "explainMarks": [
                [
                  "Model VB-240 is also marked 'In-stock standard dispatch' rather than custom-calibrated",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "VB-240も在庫品・標準出荷(2営業日以内)です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "VB-600",
              "explain": "Correct: Doc 1 states standard items ship within 2 business days, whereas VB-600 is 'Custom-calibrated (ships in 5 business days)'.",
              "jaExplain": "正解: VB-600のみ個別調整品(Custom-calibrated)のため出荷まで5営業日かかります。",
              "explainMarks": [
                [
                  "Doc 1 states standard items ship within 2 business days",
                  "cue"
                ],
                [
                  "VB-600 is 'Custom-calibrated (ships in 5 business days)'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "VB-600のみ個別調整品(Custom-calibrated)のため出荷まで5営業日かかります",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q187",
          "family": "f02-q187-service-refund-reason",
          "number": 187,
          "docIndex": 2,
          "prompt": "Why did Ms. Whitaker issue a credit to Copperleaf Roasters' corporate Visa card?",
          "skill": "p7.detail.cause-resolution",
          "skillTag": "Customer Service Refund Reason",
          "jaSkillTag": "返金処理の直接理由確認",
          "evidence": [
            "our online checkout script failed to apply the complimentary water filter promotion when you added Model VB-088 to your cart alongside the VB-600 espresso machine"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Mr. Osei canceled one of the burr grinders before dispatch.",
              "explain": "Wrong: Both burr grinders remained in the order and were shipped early on October 8.",
              "jaExplain": "誤り: グラインダー2台はキャンセルされず、10月8日に先行発送されました。",
              "explainMarks": [
                [
                  "Both burr grinders remained in the order and were shipped early on October 8.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "グラインダー2台はキャンセルされず",
                  "cue"
                ],
                [
                  "10月8日に先行発送されました",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An online checkout error charged for a promotional free item.",
              "explain": "Correct: Directly paraphrases 'our online checkout script failed to apply the complimentary water filter promotion'.",
              "jaExplain": "正解: オンライン決済システムの不具合で、本来無料の浄水フィルター代が誤って請求されていたためです。",
              "explainMarks": [
                [
                  "Directly paraphrases 'our online checkout script failed to apply the complimentary water filter promotion'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オンライン決済システムの不具合で",
                  "answer"
                ],
                [
                  "本来無料の浄水フィルター代が誤って請求されていたためです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The company accidentally billed expedited air freight instead of ground shipping.",
              "explain": "Wrong: Doc 2 shows $0 shipping was charged; the error was the $190 charge for VB-088.",
              "jaExplain": "誤り: 送料は最初から無料($0)であり、誤請求はVB-088の$190でした。",
              "explainMarks": [
                [
                  "Doc 2 shows $0 shipping was charged",
                  "cue"
                ],
                [
                  "the error was the $190 charge for VB-088.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "送料は最初から無料($0)であり",
                  "cue"
                ],
                [
                  "誤請求はVB-088の$190でした",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The espresso machine's calibration delayed delivery past October 13.",
              "explain": "Wrong: The VB-600 is still departing on schedule on Monday, October 13.",
              "jaExplain": "誤り: エスプレッソマシンは予定通り10月13日に出荷されます。",
              "explainMarks": [
                [
                  "The VB-600 is still departing on schedule on Monday",
                  "cue"
                ],
                [
                  "October 13.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エスプレッソマシンは予定通り10月13日に出荷されます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q188",
          "family": "f02-q188-order-net-total-3doc",
          "number": 188,
          "docIndex": 2,
          "prompt": "After Ms. Whitaker's billing adjustment, what is the final net amount Copperleaf Roasters pays for Order #VB-77410?",
          "skill": "p7.cross-doc.3doc-invoice-math",
          "skillTag": "3-Document Net Invoice Calculation",
          "jaSkillTag": "3文書統合計算（返金後の最終請求額・送料無料判定）",
          "evidence": [
            "waived on merchandise totals of $4,500 or above after promotional credits",
            "Total Charged on October 6: $4,750",
            "I have now credited $190 back to your corporate Visa card"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$4,370",
              "explain": "Wrong: Subtracts $190 twice ($4,750 - $380 = $4,370) instead of once.",
              "jaExplain": "誤り: $190を二重に差し引いた計算ミス($4,750 - $380 = $4,370)です。",
              "explainMarks": [
                [
                  "Subtracts $190 twice ($4,750 - $380 = $4,370) instead of once",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$190を二重に差し引いた計算ミス($4,750 - $380 = $4,370)です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$4,720",
              "explain": "Trap: Wrongly adds back $160 ground freight ($4,560 + $160), overlooking that $4,560 still exceeds the $4,500 free-freight threshold.",
              "jaExplain": "罠: 返金後も$4,560で送料無料基準($4,500以上)を満たすのに、送料($160)を加算した誤答です。",
              "explainMarks": [
                [
                  "Wrongly adds back $160 ground freight ($4,560 + $160)",
                  "cue"
                ],
                [
                  "overlooking that $4,560 still exceeds the $4,500 free-freight threshold",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "返金後も$4,560で送料無料基準($4,500以上)を満たすのに",
                  "cue"
                ],
                [
                  "送料($160)を加算した誤答です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$4,560",
              "explain": "Correct (3-Doc Synthesis): Original total $4,750 (Doc 2) minus $190 refund (Doc 3) = $4,560, which remains above the $4,500 threshold (Doc 1) so shipping stays $0.",
              "jaExplain": "正解(3文書統合): 当初請求$4,750(文書2)から返金$190(文書3)を引いた$4,560は送料無料基準$4,500以上(文書1)を維持するため、最終支払額は$4,560です。",
              "explainMarks": [
                [
                  "Original total $4,750 (Doc 2) minus $190 refund (Doc 3) = $4,560",
                  "answer"
                ],
                [
                  "which remains above the $4,500 threshold (Doc 1) so shipping stays $0.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "当初請求$4,750(文書2)から返金$190(文書3)を引いた$4,560は送料無料基準$4,500以上(文書1)を維持するため",
                  "answer"
                ],
                [
                  "最終支払額は$4,560です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$4,750",
              "explain": "Trap: Gives the unadjusted October 6 charge from Doc 2 before the $190 credit in Doc 3.",
              "jaExplain": "罠: 文書3の$190返金を反映する前の当初決済額です。",
              "explainMarks": [
                [
                  "Gives the unadjusted October 6 charge from Doc 2 before the $190 credit in Doc 3.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3の$190返金を反映する前の当初決済額です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc",
          "distractorEngine": "trap.p7.timeframe-shift",
          "l1TrapId": "l1.numbers-dates-teenty"
        },
        {
          "id": "f02-q189",
          "family": "f02-q189-order-split-shipment-items",
          "number": 189,
          "docIndex": 2,
          "prompt": "Which catalog products are scheduled to arrive in Austin on Friday, October 10?",
          "skill": "p7.cross-doc.model-to-delivery",
          "skillTag": "Cross-Document Split Shipment Tracking",
          "jaSkillTag": "複数文書照合（先行配送商品の特定）",
          "evidence": [
            "Precision Conical Burr Grinder",
            "VB-240",
            "we have separated the two in-stock burr grinders from the main pallet"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "Two Precision Conical Burr Grinders",
              "explain": "Correct (Doc 1 + Doc 2 + Doc 3): Doc 3 confirms the two in-stock burr grinders departed October 8 for October 10 arrival, matching 2 x VB-240 in Doc 1 and Doc 2.",
              "jaExplain": "正解(3文書照合): 10月10日到着予定の先行出荷品はグラインダー2台(VB-240: Precision Conical Burr Grinder)です。",
              "explainMarks": [
                [
                  "Doc 3 confirms the two in-stock burr grinders departed October 8 for October 10 arrival",
                  "cue"
                ],
                [
                  "matching 2 x VB-240 in Doc 1 and Doc 2.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10月10日到着予定の先行出荷品はグラインダー2台(VB-240: Precision Conical Burr Grinder)です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "One Twin-Group Espresso Machine and one water filter kit",
              "explain": "Trap: Those two items (VB-600 and VB-088) will not leave Denver until Monday, October 13.",
              "jaExplain": "罠: エスプレッソマシンと浄水フィルターは10月13日に出荷される本便の荷物です。",
              "explainMarks": [
                [
                  "Those two items (VB-600 and VB-088) will not leave Denver until Monday",
                  "trap"
                ],
                [
                  "October 13.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エスプレッソマシンと浄水フィルターは10月13日に出荷される本便の荷物です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Two Commercial Milk Pitcher Steamers",
              "explain": "Wrong: Model VB-115 was listed in the catalog (Doc 1) but never purchased on Receipt #VB-77410 (Doc 2).",
              "jaExplain": "誤り: ミルクピッチャースチーマー(VB-115)はそもそも注文されていません。",
              "jaExplainMarks": [
                [
                  "ミルクピッチャースチーマー(VB-115)はそもそも注文されていません",
                  "cue"
                ]
              ],
              "explainMarks": [
                [
                  "Model VB-115 was listed in the catalog (Doc 1) but never purchased on Receipt #VB-77410 (Doc 2)",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "One Precision Conical Burr Grinder and one water filter kit",
              "explain": "Wrong: Both burr grinders arrive October 10, while the water filter kit stays with the October 13 shipment.",
              "jaExplain": "誤り: 10日に届くのはグラインダー2台すべてであり、浄水フィルターは13日出荷便です。",
              "explainMarks": [
                [
                  "Both burr grinders arrive October 10",
                  "cue"
                ],
                [
                  "the water filter kit stays with the October 13 shipment",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10日に届くのはグラインダー2台すべてであり",
                  "cue"
                ],
                [
                  "浄水フィルターは13日出荷便です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q190",
          "family": "f02-q190-order-original-dispatch-reason",
          "number": 190,
          "docIndex": 1,
          "prompt": "Based on the catalog and receipt, why was the original dispatch date for Order #VB-77410 set five business days after October 6?",
          "skill": "p7.cross-doc.leadtime-synthesis",
          "skillTag": "Cross-Document Dispatch Cause",
          "jaSkillTag": "2文書照合（当初出荷日が5営業日後の理由）",
          "evidence": [
            "Custom-calibrated (ships in 5 business days)",
            "October 6 (Monday)",
            "all items held to ship together on a single pallet"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "All standard ground pallet shipments require five business days to pack.",
              "explain": "Wrong: Doc 1 states standard online orders ship within two business days unless custom-calibrated.",
              "jaExplain": "誤り: 通常在庫品は2営業日以内の出荷であり、パレット便一律5営業日ではありません。",
              "explainMarks": [
                [
                  "Doc 1 states standard online orders ship within two business days unless custom-calibrated",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通常在庫品は2営業日以内の出荷であり",
                  "cue"
                ],
                [
                  "パレット便一律5営業日ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Corporate Visa transactions take five business days to clear.",
              "explain": "Wrong: Doc 2 confirms payment was already completed on October 6, with no clearing hold.",
              "jaExplain": "誤り: 10月6日時点で決済完了済みであり、カード承認待ちの記載はありません。",
              "explainMarks": [
                [
                  "Doc 2 confirms payment was already completed on October 6",
                  "cue"
                ],
                [
                  "with no clearing hold",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10月6日時点で決済完了済みであり",
                  "cue"
                ],
                [
                  "カード承認待ちの記載はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The Denver warehouse was temporarily out of stock of Model VB-240.",
              "explain": "Wrong: Both Doc 1 and Doc 3 confirm Model VB-240 grinders were in stock and shipped out immediately once separated.",
              "jaExplain": "誤り: VB-240は在庫品であり、分納依頼後すぐに出荷されています。",
              "explainMarks": [
                [
                  "Both Doc 1 and Doc 3 confirm Model VB-240 grinders were in stock and shipped out immediately once separated",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "VB-240は在庫品であり",
                  "cue"
                ],
                [
                  "分納依頼後すぐに出荷されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The order included a custom-calibrated machine and was held to ship as one pallet.",
              "explain": "Correct (Doc 1 + Doc 2): VB-600 takes 5 business days for custom calibration (Oct 6 to Oct 13), and Doc 2 notes all items were held to ship together on a single pallet.",
              "jaExplain": "正解(2文書照合): 個別調整に5営業日かかるVB-600を含み、全商品を1つのパレットにまとめて出荷する設定だったためです。",
              "explainMarks": [
                [
                  "VB-600 takes 5 business days for custom calibration (Oct 6 to Oct 13)",
                  "answer"
                ],
                [
                  "Doc 2 notes all items were held to ship together on a single pallet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "個別調整に5営業日かかるVB-600を含み",
                  "answer"
                ],
                [
                  "全商品を1つのパレットにまとめて出荷する設定だったためです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc",
          "distractorEngine": "trap.p7.timeframe-shift"
        }
      ]
    },
    {
      "id": "f02-p7-t02",
      "family": "f02-p7-t02-job-application-interviews",
      "part": 7,
      "setType": "triple",
      "range": [
        191,
        195
      ],
      "docs": [
        {
          "id": "f02-t02-doc1",
          "tabLabel": "Document 1: Job Posting",
          "genre": "job-posting",
          "badge": "DOCUMENT 1 OF 3 · CAREER OPENING",
          "title": "Senior Grid Data Analyst - Renewable Storage Division",
          "subtitle": "Solstice Clean Energy · Vancouver, BC",
          "meta": [
            [
              "Job Reference",
              "SCE-2025-44"
            ],
            [
              "Employment Type",
              "Full-Time (Hybrid: 2 days on-site)"
            ],
            [
              "Closing Date",
              "July 18"
            ]
          ],
          "paragraphs": [
            "Solstice Clean Energy operates utility-scale wind and battery storage sites across western Canada. We are hiring a Senior Grid Data Analyst to build real-time forecasting models, evaluate hourly dispatch efficiency, and field technical inquiries from regional utility regulators."
          ],
          "bullets": [
            "Minimum Qualifications: Bachelor's degree in Statistics, Data Science, Electrical Engineering, or Mathematics; at least 5 years of experience analyzing energy or industrial time-series datasets; advanced proficiency in Python and SQL.",
            "Preferred Assets: Experience modeling battery storage dispatch curves; familiarity with British Columbia Hydro interconnection standards; French-English bilingual communication skills.",
            "Hiring Process: Shortlisted candidates complete a 45-minute technical interview followed by a 30-minute practical data modeling review. Only candidates holding a Professional Engineer (P.Eng.) license or an M.Sc. in Energy Systems are exempt from the preliminary SQL screening exam."
          ],
          "footerNote": "Send your resume and cover e-mail citing Reference SCE-2025-44 to careers@solsticecleanenergy.ca by 5:00 P.M. on July 18."
        },
        {
          "id": "f02-t02-doc2",
          "tabLabel": "Document 2: Cover E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 3 · APPLICANT COVER E-MAIL",
          "title": "Application for Senior Grid Data Analyst (Ref: SCE-2025-44)",
          "meta": [
            [
              "From",
              "Fiona MacLeod <f.macleod@westcoastmail.ca>"
            ],
            [
              "To",
              "Hiring Team <careers@solsticecleanenergy.ca>"
            ],
            [
              "Date",
              "July 14"
            ],
            [
              "Subject",
              "Application for Senior Grid Data Analyst (Ref: SCE-2025-44)"
            ]
          ],
          "paragraphs": [
            "Dear Hiring Team,",
            "Please accept my application and attached resume for the Senior Grid Data Analyst opening (Reference SCE-2025-44). For the past six years, I have worked as a Lead Forecasting Analyst at Fraser Valley Power Analytics, where I built Python and SQL pipelines monitoring substation load patterns and battery storage dispatch curves for regional utilities.",
            "I earned my B.Sc. in Mathematics from the University of Victoria and completed an M.Sc. in Energy Systems at the University of British Columbia two years ago. Throughout my work at Fraser Valley, I have also coordinated directly with British Columbia Hydro engineers on interconnection compliance reporting.",
            "Please note that I will be attending an out-of-province family wedding on Wednesday, July 30, and will be unreachable that entire day. I am fully available for interviews on Tuesday, July 29, or Thursday, July 31, at your Vancouver office or remotely.",
            "Thank you for your consideration, Fiona MacLeod"
          ]
        },
        {
          "id": "f02-t02-doc3",
          "tabLabel": "Document 3: Interview Schedule",
          "genre": "schedule",
          "badge": "DOCUMENT 3 OF 3 · HR INTERVIEW SCHEDULE",
          "title": "Final-Round Interview Roster - Job Ref. SCE-2025-44",
          "subtitle": "Solstice Clean Energy · Human Resources (Prepared July 23)",
          "meta": [
            [
              "Coordinator",
              "Simone Beaulieu, Talent Acquisition"
            ],
            [
              "Location",
              "Suite 1100, Burrard Place, Vancouver"
            ]
          ],
          "paragraphs": [
            "All technical interviews last 45 minutes and are followed immediately by a 30-minute practical data modeling review in the same conference room. Preliminary SQL screening exams (30 minutes) apply only to candidates not holding an exemption."
          ],
          "table": {
            "headers": [
              "Candidate",
              "Date & Start Time",
              "Room / Format",
              "Lead Interviewer",
              "Preliminary SQL Exam"
            ],
            "rows": [
              [
                "Rafael Duarte",
                "Tuesday, July 29 · 9:30 A.M.",
                "Room 11A (In-Person)",
                "Dr. Hiroki Watanabe",
                "Required (9:00 A.M.)"
              ],
              [
                "Hanae Sato",
                "Tuesday, July 29 · 1:30 P.M.",
                "Video Link B (Remote)",
                "Dr. Hiroki Watanabe",
                "Exempt"
              ],
              [
                "Callum Stewart",
                "Wednesday, July 30 · 10:00 A.M.",
                "Room 11A (In-Person)",
                "Amara Okafor",
                "Required (9:30 A.M.)"
              ],
              [
                "Fiona MacLeod",
                "Thursday, July 31 · 10:30 A.M.",
                "Room 11B (In-Person)",
                "Amara Okafor",
                "Exempt"
              ]
            ]
          },
          "footerNote": "In-person candidates must check in with the Building Concierge on the ground floor 10 minutes before their start time to receive a visitor pass."
        }
      ],
      "questions": [
        {
          "id": "f02-q191",
          "family": "f02-q191-vocab-field-inquiries",
          "number": 191,
          "docIndex": 0,
          "prompt": "In paragraph 1 of the job posting, the word \"field\" is closest in meaning to",
          "skill": "p7.vocab-in-context.polysemy",
          "skillTag": "Vocabulary-in-Context (field)",
          "jaSkillTag": "多義語の文脈意味 (field)",
          "evidence": [
            "field technical inquiries from regional utility regulators"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "cultivate",
              "explain": "Trap: Confuses the verb 'field' with its agricultural noun sense ('a farm field').",
              "jaExplain": "罠: 農地(field)からの連想で「耕す・栽培する」を選んでしまう定番ひっかけです。",
              "explainMarks": [
                [
                  "Confuses the verb 'field' with its agricultural noun sense ('a farm field')",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "農地(field)からの連想で「耕す・栽培する」を選んでしまう定番ひっかけです",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "handle",
              "explain": "Correct: 'Field technical inquiries' is standard business English meaning to receive and respond to / handle questions.",
              "jaExplain": "正解: field inquiries で「問い合わせに対応する・さばく(= handle)」というビジネス定番表現です。",
              "explainMarks": [
                [
                  "'Field technical inquiries' is standard business English meaning to receive and respond to / handle questions",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "field inquiries で「問い合わせに対応する・さばく(= handle)」というビジネス定番表現です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "postpone",
              "explain": "Wrong: Delaying regulatory inquiries contradicts the analyst's core duty of responding to them.",
              "jaExplain": "誤り: 「延期する」は規制当局からの照会に対応する職務内容と矛盾します。",
              "explainMarks": [
                [
                  "Delaying regulatory inquiries contradicts the analyst's core duty of responding to them",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「延期する」は規制当局からの照会に対応する職務内容と矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "draft",
              "explain": "Wrong: The analyst responds to incoming inquiries from regulators rather than writing inquiries to send out.",
              "jaExplain": "誤り: 「起草する」ではなく、規制当局から寄せられる質問(from regulators)を受ける動詞です。",
              "explainMarks": [
                [
                  "The analyst responds to incoming inquiries from regulators rather than writing inquiries to send out",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「起草する」ではなく",
                  "trap"
                ],
                [
                  "規制当局から寄せられる質問(from regulators)を受ける動詞です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.vocab-in-context",
          "distractorEngine": "trap.p7.lexical-match-wrong-clause"
        },
        {
          "id": "f02-q192",
          "family": "f02-q192-job-macleod-sql-exemption",
          "number": 192,
          "docIndex": 2,
          "prompt": "Based on all three documents, why is Ms. MacLeod exempt from the preliminary SQL screening exam?",
          "skill": "p7.cross-doc.3doc-exemption-proof",
          "skillTag": "3-Document Exemption Verification",
          "jaSkillTag": "3文書統合（SQL試験免除の根拠特定）",
          "evidence": [
            "Only candidates holding a Professional Engineer (P.Eng.) license or an M.Sc. in Energy Systems are exempt from the preliminary SQL screening exam.",
            "completed an M.Sc. in Energy Systems at the University of British Columbia two years ago",
            "Fiona MacLeod"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "She holds a master's degree in energy systems.",
              "explain": "Correct (3-Doc Synthesis): Doc 1 exempts holders of a P.Eng. license or an M.Sc. in Energy Systems; Doc 2 confirms Ms. MacLeod completed an M.Sc. in Energy Systems; Doc 3 marks her Exempt.",
              "jaExplain": "正解(3文書統合): 文書1の免除条件(P.Eng.またはエネルギーシステム修士)を、文書2のM.Sc. in Energy Systems修了が満たしているため文書3で免除扱いになっています。",
              "explainMarks": [
                [
                  "Doc 1 exempts holders of a P.Eng. license or an M.Sc",
                  "cue"
                ],
                [
                  "M.Sc. in Energy Systems",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1の免除条件(P.Eng.またはエネルギーシステム修士)を",
                  "answer"
                ],
                [
                  "文書2のM.Sc. in Energy Systems修了が満たしているため",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She has six years of SQL pipeline experience.",
              "explain": "Trap: Six years of experience satisfies the 5-year minimum qualification, but experience alone does not grant an SQL exam exemption.",
              "jaExplain": "罠: 6年間の実務経験は応募必須要件を満たしますが、試験免除の条件ではありません。",
              "explainMarks": [
                [
                  "Six years of experience satisfies the 5-year minimum qualification",
                  "cue"
                ],
                [
                  "experience alone does not grant an SQL exam exemption",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6年間の実務経験は応募必須要件を満たしますが",
                  "cue"
                ],
                [
                  "試験免除の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She holds an active Professional Engineer license.",
              "explain": "Trap: Although a P.Eng. license is one qualifying credential in Doc 1, Ms. MacLeod never mentions holding a P.Eng. license in Doc 2.",
              "jaExplain": "罠: P.Eng.資格も免除条件の一つですが、文書2に彼女がP.Eng.を持つという記述はありません。",
              "explainMarks": [
                [
                  "a P.Eng. license is one qualifying credential in Doc 1",
                  "cue"
                ],
                [
                  "Ms. MacLeod never mentions holding a P.Eng. license in Doc 2.",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "P.Eng.資格も免除条件の一つですが",
                  "cue"
                ],
                [
                  "文書2に彼女がP.Eng.を持つという記述はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She submitted her application before the July 18 deadline.",
              "explain": "Wrong: Submitting on July 14 is simply timely application, not grounds for an exam exemption.",
              "jaExplain": "誤り: 締切前の7月14日に応募したことは試験免除の理由ではありません。",
              "explainMarks": [
                [
                  "Submitting on July 14 is simply timely application",
                  "cue"
                ],
                [
                  "not grounds for an exam exemption",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "締切前の7月14日に応募したことは試験免除の理由ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q193",
          "family": "f02-q193-job-missing-qualification",
          "number": 193,
          "docIndex": 1,
          "prompt": "Which qualification listed in the job posting does Ms. MacLeod NOT mention in her cover e-mail?",
          "skill": "p7.cross-doc.not-qualification-check",
          "skillTag": "Cross-Document Qualification Gap (NOT)",
          "jaSkillTag": "2文書照合（求人条件と応募メールの未記載項目）",
          "evidence": [
            "Experience modeling battery storage dispatch curves; familiarity with British Columbia Hydro interconnection standards; French-English bilingual communication skills.",
            "built Python and SQL pipelines monitoring substation load patterns and battery storage dispatch curves",
            "coordinated directly with British Columbia Hydro engineers on interconnection compliance reporting"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "Experience modeling battery storage dispatch curves",
              "explain": "Mentioned: Paragraph 1 of Doc 2 explicitly cites building pipelines monitoring battery storage dispatch curves.",
              "jaExplain": "記載あり: 文書2の第1段落に蓄電池ディスパッチ曲線の監視実績が明記されています。",
              "explainMarks": [
                [
                  "Paragraph 1 of Doc 2 explicitly cites building pipelines monitoring battery storage dispatch curves",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の第1段落に蓄電池ディスパッチ曲線の監視実績が明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Familiarity with British Columbia Hydro interconnection standards",
              "explain": "Mentioned: Paragraph 2 of Doc 2 notes coordinating directly with BC Hydro engineers on interconnection compliance reporting.",
              "jaExplain": "記載あり: 文書2の第2段落にBC Hydro技術者との連系規定対応の実績があります。",
              "explainMarks": [
                [
                  "Paragraph 2 of Doc 2 notes coordinating directly with BC Hydro engineers on interconnection compliance reporting",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の第2段落にBC Hydro技術者との連系規定対応の実績があります",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Bilingual fluency in French and English",
              "explain": "Correct (NOT mentioned): Listed as a Preferred Asset in Doc 1, but Ms. MacLeod never mentions French language ability in Doc 2.",
              "jaExplain": "正解(記載なし): 文書1の歓迎要件にある英仏バイリンガル能力は、文書2のメールに一切記載されていません。",
              "explainMarks": [
                [
                  "Listed as a Preferred Asset in Doc 1",
                  "answer"
                ],
                [
                  "Ms. MacLeod never mentions French language ability in Doc 2.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1の歓迎要件にある英仏バイリンガル能力は",
                  "answer"
                ],
                [
                  "文書2のメールに一切記載されていません",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Proficiency in Python and SQL",
              "explain": "Mentioned: Paragraph 1 of Doc 2 states she built Python and SQL pipelines over the past six years.",
              "jaExplain": "記載あり: 文書2の第1段落にPythonとSQLによるパイプライン構築経験が明記されています。",
              "explainMarks": [
                [
                  "Paragraph 1 of Doc 2 states she built Python and SQL pipelines over the past six years",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の第1段落にPythonとSQLによるパイプライン構築経験が明記されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.not-except-elimination",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q194",
          "family": "f02-q194-schedule-concierge-checkin",
          "number": 194,
          "docIndex": 2,
          "prompt": "At what time should Ms. MacLeod check in with the Building Concierge on Thursday, July 31?",
          "skill": "p7.detail.schedule-offset-math",
          "skillTag": "Schedule Arrival Time Calculation",
          "jaSkillTag": "面接表の到着時刻計算",
          "evidence": [
            "Thursday, July 31 · 10:30 A.M.",
            "In-person candidates must check in with the Building Concierge on the ground floor 10 minutes before their start time"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "9:50 A.M.",
              "explain": "Trap: Subtracts 10 minutes from Callum Stewart's 10:00 A.M. Wednesday slot instead of Ms. MacLeod's 10:30 A.M. slot.",
              "jaExplain": "罠: カラム・スチュワート氏(10:00開始)の10分前であり、マクラウド氏の枠ではありません。",
              "explainMarks": [
                [
                  "Subtracts 10 minutes from Callum Stewart's 10:00 A.M. Wednesday slot",
                  "cue"
                ],
                [
                  "instead of Ms. MacLeod's 10:30 A.M. slot",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "カラム・スチュワート氏(10:00開始)の10分前であり",
                  "cue"
                ],
                [
                  "マクラウド氏の枠ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "10:00 A.M.",
              "explain": "Trap: Assumes a 30-minute preliminary SQL exam before 10:30 A.M., but Ms. MacLeod is exempt from that exam.",
              "jaExplain": "罠: 30分間のSQL事前試験があると誤解した時刻ですが、彼女は試験免除です。",
              "explainMarks": [
                [
                  "Assumes a 30-minute preliminary SQL exam before 10:30 A.M.",
                  "cue"
                ],
                [
                  "Ms. MacLeod is exempt from that exam",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "30分間のSQL事前試験があると誤解した時刻ですが",
                  "cue"
                ],
                [
                  "彼女は試験免除です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "10:30 A.M.",
              "explain": "Wrong: 10:30 A.M. is when her technical interview starts, not the 10-minute advance check-in time.",
              "jaExplain": "誤り: 10:30は面接開始時刻であり、受付チェックインはその10分前です。",
              "explainMarks": [
                [
                  "10:30 A.M. is when her technical interview starts",
                  "cue"
                ],
                [
                  "not the 10-minute advance check-in time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10:30は面接開始時刻であり",
                  "cue"
                ],
                [
                  "受付チェックインはその10分前です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "10:20 A.M.",
              "explain": "Correct: Ms. MacLeod's in-person interview begins at 10:30 A.M., and in-person candidates must check in 10 minutes early (10:20 A.M.).",
              "jaExplain": "正解: 対面面接の開始10:30の10分前(10:20 A.M.)に1階コンシェルジュで受付する必要があります。",
              "jaExplainMarks": [
                [
                  "対面面接の開始10:30の10分前(10:20 A.M.)に1階コンシェルジュで受付する必要があります",
                  "answer"
                ]
              ],
              "explainMarks": [
                [
                  "Ms. MacLeod's in-person interview begins at 10:30 A.M.",
                  "answer"
                ],
                [
                  "in-person candidates must check in 10 minutes early (10:20 A.M.)",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math",
          "distractorEngine": "trap.p7.timeframe-shift",
          "l1TrapId": "l1.numbers-dates-teenty"
        },
        {
          "id": "f02-q195",
          "family": "f02-q195-job-sato-exemption-inference",
          "number": 195,
          "docIndex": 2,
          "prompt": "Based on the job posting and interview schedule, what is indicated about Hanae Sato?",
          "skill": "p7.cross-doc.indirect-candidate-inference",
          "skillTag": "Cross-Document Candidate Inference",
          "jaSkillTag": "2文書照合（別候補者の表データからの逆算推論）",
          "evidence": [
            "Only candidates holding a Professional Engineer (P.Eng.) license or an M.Sc. in Energy Systems are exempt from the preliminary SQL screening exam.",
            "Hanae Sato",
            "Exempt"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "She must pick up a visitor pass on the ground floor at 1:20 P.M.",
              "explain": "Trap: Her slot is listed as 'Video Link B (Remote)', and the ground-floor concierge check-in applies only to in-person candidates.",
              "jaExplain": "罠: 佐藤氏の面接はオンライン(Remote)のため、1階コンシェルジュでの来館受付は不要です。",
              "explainMarks": [
                [
                  "Her slot is listed as 'Video Link B (Remote)'",
                  "cue"
                ],
                [
                  "the ground-floor concierge check-in applies only to in-person candidates",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "佐藤氏の面接はオンライン(Remote)のため",
                  "cue"
                ],
                [
                  "1階コンシェルジュでの来館受付は不要です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She holds either a P.Eng. license or an M.Sc. in Energy Systems.",
              "explain": "Correct (Doc 1 + Doc 3): Doc 3 marks Hanae Sato as 'Exempt' from the preliminary SQL exam, and Doc 1 specifies those two credentials as the only criteria for exemption.",
              "jaExplain": "正解(2文書照合): 文書3で佐藤氏がSQL試験「免除(Exempt)」となっており、文書1の免除条件(P.Eng.資格またはエネルギーシステム修士の保有者のみ)からそのいずれかを持つと分かります。",
              "explainMarks": [
                [
                  "Doc 3 marks Hanae Sato as 'Exempt' from the preliminary SQL exam",
                  "cue"
                ],
                [
                  "Doc 1 specifies those two credentials as the only criteria for exemption",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3で佐藤氏がSQL試験「免除(Exempt)」となっており",
                  "answer"
                ],
                [
                  "文書1の免除条件(P.Eng.資格またはエネルギーシステム修士の保有者のみ)からそのいず",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She will be interviewed by Amara Okafor in Room 11A.",
              "explain": "Wrong: Doc 3 lists Dr. Hiroki Watanabe as Ms. Sato's lead interviewer via Video Link B.",
              "jaExplain": "誤り: 佐藤氏の面接官は渡辺博士であり、形式も会議室11Aではなくビデオ通話です。",
              "explainMarks": [
                [
                  "Doc 3 lists Dr. Hiroki Watanabe as Ms. Sato's lead interviewer via Video Link B",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "佐藤氏の面接官は渡辺博士であり",
                  "cue"
                ],
                [
                  "形式も会議室11Aではなくビデオ通話です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She is required to take a 30-minute SQL exam at 1:00 P.M.",
              "explain": "Wrong: Her row explicitly states 'Exempt' in the Preliminary SQL Exam column.",
              "jaExplain": "誤り: 表のSQL試験欄にExempt(免除)と明記されています。",
              "explainMarks": [
                [
                  "Her row explicitly states 'Exempt' in the Preliminary SQL Exam column",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表のSQL試験欄にExempt(免除)と明記されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.inference-implied",
          "distractorEngine": "trap.p7.entity-role-swap"
        }
      ]
    },
    {
      "id": "f02-p7-t03",
      "family": "f02-p7-t03-regional-conference-revision",
      "part": 7,
      "setType": "triple",
      "range": [
        196,
        200
      ],
      "docs": [
        {
          "id": "f02-t03-doc1",
          "tabLabel": "Document 1: Business Article",
          "genre": "article",
          "badge": "DOCUMENT 1 OF 3 · REGIONAL BUSINESS ARTICLE",
          "title": "Milwaukee Refrigerated Rail Hub Reshapes Midwest Perishable Shipping",
          "subtitle": "Great Lakes Maritime & Trade Weekly",
          "meta": [
            [
              "Publication",
              "Great Lakes Maritime & Trade Weekly"
            ],
            [
              "Byline",
              "Trevor Halvorsen"
            ],
            [
              "Date",
              "August 14"
            ]
          ],
          "paragraphs": [
            "MILWAUKEE - Regional food exporters and pharmaceutical distributors have long struggled with diesel-powered refrigerated trucking delays along Midwest interstate corridors. Last spring, however, Northshore Cold Storage opened a 140,000-square-foot intermodal cold-chain depot adjacent to Milwaukee's south rail yard, shifting temperature-sensitive freight from highway trailers onto electrified railcars.",
            "According to Northshore Vice President of Operations Beatrice Novak, the facility's rooftop solar array supplies nearly 60 percent of its refrigeration electricity during peak summer months. In its first six months of operation, the hub cut perishable spoilage rates by 28 percent, lowered corridor fuel consumption by 34 percent, and reduced average customs clearance dwell times by four hours through on-site federal agricultural inspectors.",
            "Industry analysts expect the hub's performance to dominate discussions at next month's Midwest Cold-Chain Logistics Forum in downtown Milwaukee, where Ms. Novak will deliver the opening keynote. Forum organizers report that delegate registration has already reached 420 attendees from nine states and two Canadian provinces."
          ]
        },
        {
          "id": "f02-t03-doc2",
          "tabLabel": "Document 2: Forum Timetable",
          "genre": "schedule",
          "badge": "DOCUMENT 2 OF 3 · CONFERENCE TIMETABLE",
          "title": "Midwest Cold-Chain Logistics Forum - Day 1 Timetable (September 18)",
          "subtitle": "Lakefront Civic Exchange, Milwaukee · Draft Program v2.1 (Published August 28)",
          "paragraphs": [
            "All plenary keynotes take place in the Marquette Hall Auditorium. Afternoon breakout tracks run concurrently; attendees must pre-select one breakout session per time block via the forum mobile app before September 12."
          ],
          "table": {
            "headers": [
              "Time",
              "Session Title",
              "Speaker / Moderator",
              "Room",
              "Track"
            ],
            "rows": [
              [
                "9:00 A.M. - 10:00 A.M.",
                "Opening Keynote: Electrified Rail & Solar Cold Storage",
                "Beatrice Novak",
                "Marquette Hall",
                "Plenary"
              ],
              [
                "10:30 A.M. - 11:45 A.M.",
                "Panel: Great Lakes Port Intermodal Bottlenecks",
                "Dr. Kwame Boateng",
                "Marquette Hall",
                "Plenary"
              ],
              [
                "1:15 P.M. - 2:30 P.M.",
                "Breakout 1A: Phase-Change Thermal Crates for Biologics",
                "Rina Morimoto",
                "Room 302",
                "Pharma Cold-Chain"
              ],
              [
                "1:15 P.M. - 2:30 P.M.",
                "Breakout 1B: Predictive Spoilage Telemetry Dashboards",
                "Caleb Henderson",
                "Room 306",
                "Analytics & IoT"
              ],
              [
                "2:45 P.M. - 4:00 P.M.",
                "Breakout 2: Federal Inspection & Cross-Border Protocols",
                "Beatrice Novak (Moderator)",
                "Room 310",
                "Regulatory"
              ]
            ]
          },
          "footerNote": "All speakers must upload final presentation slide decks to the speaker portal at least 72 hours prior to their scheduled session."
        },
        {
          "id": "f02-t03-doc3",
          "tabLabel": "Document 3: Speaker E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · SPEAKER REVISION E-MAIL",
          "title": "Schedule Adjustment Needed for September 18 Program",
          "meta": [
            [
              "From",
              "Beatrice Novak <b.novak@northshorecold.com>"
            ],
            [
              "To",
              "Sharon Park <program@midwestcoldchain.org>"
            ],
            [
              "Date",
              "September 9"
            ],
            [
              "Subject",
              "Schedule Adjustment Needed for September 18 Program"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Park,",
            "I am looking forward to speaking at the Midwest Cold-Chain Logistics Forum next Thursday, September 18. However, an urgent union contract arbitration meeting at our Milwaukee rail depot was just scheduled for 8:30 A.M. that morning, and I am required to attend in person until 10:00 A.M.",
            "I spoke this morning with Dr. Kwame Boateng, and he generously offered to swap time slots with me so that his port bottlenecks panel opens the forum at 9:00 A.M. and my keynote moves into the 10:30 A.M. slot in the same auditorium. Could you please update the mobile app and printed badge inserts to reflect this swap?",
            "My afternoon regulatory breakout session in Room 310 is completely unaffected, and I will still moderate that discussion at 2:45 P.M. Finally, I have already asked our engineering team to finalize my keynote slide deck by Sunday evening, September 14, so I can upload it cleanly ahead of your portal deadline.",
            "Thank you for accommodating this change, Beatrice Novak"
          ]
        }
      ],
      "questions": [
        {
          "id": "f02-q196",
          "family": "f02-q196-article-not-result",
          "number": 196,
          "docIndex": 0,
          "prompt": "According to the business article, which of the following is NOT mentioned as a result of Northshore Cold Storage's Milwaukee rail hub?",
          "skill": "p7.not-verification.article-metrics",
          "skillTag": "NOT / Article Results Verification",
          "jaSkillTag": "NOT問題（記事中の成果指標の消去法）",
          "evidence": [
            "cut perishable spoilage rates by 28 percent, lowered corridor fuel consumption by 34 percent, and reduced average customs clearance dwell times by four hours"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Reduced spoilage of perishable goods",
              "explain": "Mentioned: Paragraph 2 states the hub cut perishable spoilage rates by 28 percent.",
              "jaExplain": "記載あり: 第2段落で生鮮品の腐敗率を28%削減と明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 states the hub cut perishable spoilage rates by 28 percent",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落で生鮮品の腐敗率を28%削減と明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Lower fuel consumption along regional shipping routes",
              "explain": "Mentioned: Paragraph 2 notes the depot lowered corridor fuel consumption by 34 percent.",
              "jaExplain": "記載あり: 第2段落で輸送ルートの燃料消費量を34%削減と明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 notes the depot lowered corridor fuel consumption by 34 percent",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落で輸送ルートの燃料消費量を34%削減と明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Faster customs clearance processing times",
              "explain": "Mentioned: Paragraph 2 reports reducing average customs clearance dwell times by four hours.",
              "jaExplain": "記載あり: 第2段落で通関待機時間を平均4時間短縮したと明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 reports reducing average customs clearance dwell times by four hours",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落で通関待機時間を平均4時間短縮したと明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Discounted railway freight rates for small farms",
              "explain": "Correct (NOT mentioned): Freight pricing discounts for small farms are never reported anywhere in the article.",
              "jaExplain": "正解(記載なし): 小規模農家向けの鉄道運賃割引については記事中に一切言及がありません。",
              "explainMarks": [
                [
                  "Freight pricing discounts for small farms are never reported anywhere in the article",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "小規模農家向けの鉄道運賃割引については記事中に一切言及がありません",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.not-except-elimination",
          "distractorEngine": "trap.p7.unverified-extrapolation"
        },
        {
          "id": "f02-q197",
          "family": "f02-q197-timetable-attendee-deadline",
          "number": 197,
          "docIndex": 1,
          "prompt": "What are forum attendees asked to do before September 12?",
          "skill": "p7.detail.registration-deadline",
          "skillTag": "Timetable Deadline Instruction",
          "jaSkillTag": "タイムテーブル内の期限ルール確認",
          "evidence": [
            "attendees must pre-select one breakout session per time block via the forum mobile app before September 12"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "Select their afternoon breakout sessions in the mobile app",
              "explain": "Correct: Directly paraphrases pre-selecting one breakout session per time block via the forum mobile app before September 12.",
              "jaExplain": "正解: 9月12日までに公式アプリから時間帯ごとの分科会を事前選択する必要があります。",
              "explainMarks": [
                [
                  "Directly paraphrases pre-selecting one breakout session per time block via the forum mobile app before September 12.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9月12日までに公式アプリから時間帯ごとの分科会を事前選択する必要があります",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Upload presentation slides to the online speaker portal",
              "explain": "Wrong: Uploading slides at least 72 hours prior applies to speakers, not general attendees.",
              "jaExplain": "誤り: 72時間前までのスライド提出は登壇者(speakers)向けの規定です。",
              "explainMarks": [
                [
                  "Uploading slides at least 72 hours prior applies to speakers",
                  "cue"
                ],
                [
                  "not general attendees",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "72時間前までのスライド提出は登壇者(speakers)向けの規定です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Reserve seats for the opening plenary keynote in Marquette Hall",
              "explain": "Wrong: Pre-selection is required for concurrent afternoon breakout tracks, not plenary sessions.",
              "jaExplain": "誤り: 事前選択が必要なのは同時開催の午後分科会であり、全体講演ではありません。",
              "explainMarks": [
                [
                  "Pre-selection is required for concurrent afternoon breakout tracks",
                  "cue"
                ],
                [
                  "not plenary sessions",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "事前選択が必要なのは同時開催の午後分科会であり",
                  "cue"
                ],
                [
                  "全体講演ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Request printed badge inserts from Sharon Park",
              "explain": "Wrong: Badge inserts are updated by organizers after the speaker swap; attendees are not asked to request them.",
              "jaExplain": "誤り: バッジ記載の更新は登壇者が運営側に依頼した事項であり、参加者の事前手続きではありません。",
              "explainMarks": [
                [
                  "Badge inserts are updated by organizers after the speaker swap",
                  "cue"
                ],
                [
                  "attendees are not asked to request them",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バッジ記載の更新は登壇者が運営側に依頼した事項であり",
                  "cue"
                ],
                [
                  "参加者の事前手続きではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next",
          "distractorEngine": "trap.p7.entity-role-swap"
        },
        {
          "id": "f02-q198",
          "family": "f02-q198-conference-swapped-opener",
          "number": 198,
          "docIndex": 2,
          "prompt": "Following the requested schedule change, which session will begin at 9:00 A.M. on September 18?",
          "skill": "p7.cross-doc.schedule-swap",
          "skillTag": "Cross-Document Timetable Swap",
          "jaSkillTag": "2文書照合（登壇枠入れ替え後の開始セッション）",
          "evidence": [
            "Panel: Great Lakes Port Intermodal Bottlenecks",
            "Dr. Kwame Boateng",
            "his port bottlenecks panel opens the forum at 9:00 A.M."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "Opening Keynote: Electrified Rail & Solar Cold Storage",
              "explain": "Trap: That was the original 9:00 A.M. session in Doc 2, before Doc 3 moved it to 10:30 A.M.",
              "jaExplain": "罠: 文書2の変更前プログラムでは9:00開始でしたが、文書3の入れ替えで10:30へ移動しました。",
              "explainMarks": [
                [
                  "That was the original 9:00 A.M. session in Doc 2",
                  "cue"
                ],
                [
                  "before Doc 3 moved it to 10:30 A.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の変更前プログラムでは9:00開始でしたが",
                  "cue"
                ],
                [
                  "文書3の入れ替えで10:30へ移動しました",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Breakout 1B: Predictive Spoilage Telemetry Dashboards",
              "explain": "Wrong: Caleb Henderson's analytics breakout stays in the 1:15 P.M. afternoon block.",
              "jaExplain": "誤り: テレメトリー分科会は午後1:15からの枠のままです。",
              "explainMarks": [
                [
                  "Caleb Henderson's analytics breakout stays in the 1:15 P.M. afternoon block",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "テレメトリー分科会は午後1:15からの枠のままです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Panel: Great Lakes Port Intermodal Bottlenecks",
              "explain": "Correct (Doc 2 + Doc 3): Dr. Boateng offered to swap slots so his Great Lakes Port Intermodal Bottlenecks panel opens the forum at 9:00 A.M.",
              "jaExplain": "正解(2文書照合): ボアテング博士との時間枠の入れ替えにより、港湾ボトルネックに関するパネルが9:00開始に変更されます。",
              "explainMarks": [
                [
                  "Dr. Boateng offered to swap slots so his Great Lakes Port Intermodal Bottlenecks panel opens the forum at 9:00 A.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ボアテング博士との時間枠の入れ替えにより",
                  "answer"
                ],
                [
                  "港湾ボトルネックに関するパネルが9:00開始に変更されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Breakout 2: Federal Inspection & Cross-Border Protocols",
              "explain": "Wrong: Doc 3 confirms Ms. Novak's Room 310 regulatory breakout remains unchanged at 2:45 P.M.",
              "jaExplain": "誤り: 規制関連の分科会2は午後2:45開始のまま変更なしと明記されています。",
              "explainMarks": [
                [
                  "Doc 3 confirms Ms. Novak's Room 310 regulatory breakout remains unchanged at 2:45 P.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "規制関連の分科会2は午後2:45開始のまま変更なしと明記されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.revision-override-conflict",
          "distractorEngine": "trap.p7.timeframe-shift"
        },
        {
          "id": "f02-q199",
          "family": "f02-q199-conference-novak-keynote-3doc",
          "number": 199,
          "docIndex": 2,
          "prompt": "Based on all three documents, when and where will the Northshore Cold Storage executive speak about electrified rail and solar cold storage?",
          "skill": "p7.cross-doc.3doc-speaker-time-room",
          "skillTag": "3-Document Executive Schedule Synthesis",
          "jaSkillTag": "3文書統合（役職者特定＋会場＋変更後時刻）",
          "evidence": [
            "Northshore Vice President of Operations Beatrice Novak",
            "All plenary keynotes take place in the Marquette Hall Auditorium.",
            "my keynote moves into the 10:30 A.M. slot in the same auditorium"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "At 9:00 A.M. in Marquette Hall",
              "explain": "Trap: Uses the superseded 9:00 A.M. slot from Draft Program v2.1 (Doc 2), missing the swap in Doc 3.",
              "jaExplain": "罠: 文書2の旧時刻(9:00)を選んでおり、文書3の10:30への変更を見落としています。",
              "explainMarks": [
                [
                  "Uses the superseded 9:00 A.M. slot from Draft Program v2.1 (Doc 2)",
                  "cue"
                ],
                [
                  "missing the swap in Doc 3.",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の旧時刻(9:00)を選んでおり",
                  "cue"
                ],
                [
                  "文書3の10:30への変更を見落としています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At 10:30 A.M. in Marquette Hall",
              "explain": "Correct (3-Doc Synthesis): Doc 1 identifies Beatrice Novak as Northshore's VP of Operations; Doc 2 places her rail/solar keynote in Marquette Hall; Doc 3 shifts it to 10:30 A.M. in the same auditorium.",
              "jaExplain": "正解(3文書統合): Northshore幹部＝ノヴァク氏(文書1)、基調講演の会場＝マルケットホール(文書2)、変更後時刻＝10:30 A.M.(文書3)の3点を統合します。",
              "explainMarks": [
                [
                  "Doc 1 identifies Beatrice Novak as Northshore's VP of Operations",
                  "cue"
                ],
                [
                  "Doc 2 places her rail/solar keynote in Marquette Hall",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Northshore幹部＝ノヴァク氏(文書1)",
                  "answer"
                ],
                [
                  "基調講演の会場＝マルケットホール(文書2)",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At 1:15 P.M. in Room 302",
              "explain": "Wrong: 1:15 P.M. in Room 302 is Rina Morimoto's pharmaceutical thermal crates breakout.",
              "jaExplain": "誤り: 1:15の302号室は森本氏による医薬品向け保冷コンテナの分科会です。",
              "explainMarks": [
                [
                  "1:15 P.M. in Room 302 is Rina Morimoto's pharmaceutical thermal crates breakout",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1:15の302号室は森本氏による医薬品向け保冷コンテナの分科会です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "At 2:45 P.M. in Room 310",
              "explain": "Trap: Ms. Novak does appear in Room 310 at 2:45 P.M., but that session covers federal inspection protocols rather than electrified rail and solar cold storage.",
              "jaExplain": "罠: 2:45の310号室もノヴァク氏担当ですが、テーマは連邦検査・越境規定であり鉄道・太陽光基調講演ではありません。",
              "explainMarks": [
                [
                  "Ms. Novak does appear in Room 310 at 2:45 P.M.",
                  "cue"
                ],
                [
                  "that session covers federal inspection protocols rather than electrified rail and solar cold storage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2:45の310号室もノヴァク氏担当ですが",
                  "cue"
                ],
                [
                  "テーマは連邦検査・越境規定であり鉄道・太陽光基調講演ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc",
          "distractorEngine": "trap.p7.timeframe-shift"
        },
        {
          "id": "f02-q200",
          "family": "f02-q200-conference-slide-deadline-link",
          "number": 200,
          "docIndex": 2,
          "prompt": "Why does Ms. Novak want her engineering team to finish her keynote slides by Sunday evening, September 14?",
          "skill": "p7.cross-doc.deadline-compliance",
          "skillTag": "Cross-Document Portal Deadline",
          "jaSkillTag": "2文書照合（スライド提出72時間前ルールの適用）",
          "evidence": [
            "All speakers must upload final presentation slide decks to the speaker portal at least 72 hours prior to their scheduled session.",
            "finalize my keynote slide deck by Sunday evening, September 14, so I can upload it cleanly ahead of your portal deadline"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "To let Dr. Boateng review her presentation before agreeing to swap times",
              "explain": "Wrong: Doc 3 notes Dr. Boateng already agreed to swap slots on September 9 with no slide-review condition.",
              "jaExplain": "誤り: ボアテング博士はすでに9月9日に時間枠の入れ替えを快諾しており、資料確認の条件はありません。",
              "explainMarks": [
                [
                  "Doc 3 notes Dr. Boateng already agreed to swap slots on September 9 with no slide-review condition",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ボアテング博士はすでに9月9日に時間枠の入れ替えを快諾しており",
                  "cue"
                ],
                [
                  "資料確認の条件はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To ensure the slides appear inside the printed conference badge inserts",
              "explain": "Wrong: Badge inserts reflect the session time swap, not presentation slide decks.",
              "jaExplain": "誤り: バッジの記載変更はタイムテーブルの入れ替えを反映するためであり、スライド掲載ではありません。",
              "explainMarks": [
                [
                  "Badge inserts reflect the session time swap",
                  "cue"
                ],
                [
                  "not presentation slide decks",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バッジの記載変更はタイムテーブルの入れ替えを反映するためであり",
                  "cue"
                ],
                [
                  "スライド掲載ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To comply with the forum's 72-hour advance slide upload requirement",
              "explain": "Correct (Doc 2 + Doc 3): Doc 2 requires speakers to upload final decks at least 72 hours before their session (Monday morning, Sept 15 for a Thursday, Sept 18 session), so finishing Sunday evening meets that portal deadline.",
              "jaExplain": "正解(2文書照合): 文書2の「登壇72時間前までにポータルへスライド提出」(9/18の72時間前＝9/15午前)を守るため、前日の9/14日曜夜までに完成させる計画です。",
              "explainMarks": [
                [
                  "Doc 2 requires speakers to upload final decks at least 72 hours before their session (Monday morning, Sept 15 for a Thursday, Sept 18 session)",
                  "cue"
                ],
                [
                  "finishing Sunday evening meets that portal deadline",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の「登壇72時間前までにポータルへスライド提出」(9/18の72時間前＝9/15午前)を守るため",
                  "answer"
                ],
                [
                  "前日の9/14日曜夜までに完成させる計画です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Because her engineering staff must attend the union arbitration meeting on Monday",
              "explain": "Wrong: The union contract arbitration meeting takes place on Thursday morning, September 18 (not Monday) and requires Ms. Novak's attendance, not her engineering staff's.",
              "jaExplain": "誤り: 組合仲裁会議は月曜ではなく登壇当日の9月18日(木)朝に予定されており、出席が必要なのもノヴァク氏本人です。",
              "explainMarks": [
                [
                  "September 18 (not Monday) and requires Ms. Novak's attendance",
                  "trap"
                ],
                [
                  "not her engineering staff's",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "組合仲裁会議は月曜ではなく登壇当日の9月18日(木)朝に予定されており",
                  "trap"
                ],
                [
                  "出席が必要なのもノヴァク氏本人です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc",
          "distractorEngine": "trap.p7.timeframe-shift"
        }
      ]
    }
  ]
}
