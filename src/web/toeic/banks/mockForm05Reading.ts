// Verified Artico TOEIC Form 05 Reading bank (Q101-Q200). Zero em dashes.
import type { ToeicMockReadingSection } from '../mocks/index.ts'

export const MOCK_FORM_05_READING: ToeicMockReadingSection = {
  "part5": [
    {
      "id": "f05-q101",
      "family": "f05-p5-101-wordform-al-noun-renewal",
      "number": 101,
      "part": 5,
      "sentence": "Before authorizing the ------- of the laboratory lease, Larkspur BioDiagnostics requested an updated ventilation inspection.",
      "correctKey": "B",
      "skill": "part5.word-form.al-noun-slot",
      "skillTag": "Noun Ending in -al (renewal)",
      "jaSkillTag": "-alで終わる名詞スロット (renewal)",
      "patternId": "p5.pos-noun-slot",
      "evidence": "the ------- of the laboratory lease",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "connector",
          "label": "Prepositional Intro",
          "jaLabel": "時の前置詞句",
          "text": "Before authorizing the"
        },
        {
          "role": "blank",
          "label": "Noun Slot",
          "jaLabel": "名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Prepositional Modifier",
          "jaLabel": "後置修飾句",
          "text": "of the laboratory lease,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "Larkspur BioDiagnostics"
        },
        {
          "role": "verb",
          "label": "Main Verb + Object",
          "jaLabel": "動詞＋目的語",
          "text": "requested an updated ventilation inspection."
        }
      ],
      "l1Trap": "Many learners associate the -al suffix strictly with adjectives and overlook nouns such as renewal, approval, and proposal after \"the ... of\".",
      "jaL1Trap": "-al 語尾を形容詞専用と思い込み、the ... of に挟まれた名詞スロットで renewal や approval のような -al 名詞を外しがちです。",
      "l1TrapMarks": [
        [
          "associate the -al suffix strictly with adjectives",
          "trap"
        ],
        [
          "overlook nouns such as renewal, approval, and proposal after \"the ... of\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "-al 語尾を形容詞専用と思い込み",
          "trap"
        ],
        [
          "the ... of に挟まれた名詞スロットで renewal や approval のような -al 名詞を外しがちです",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "renew",
          "explain": "Wrong: Base verb \"renew\" cannot fill the noun head position between \"the\" and \"of\".",
          "jaExplain": "誤り: 動詞原形 renew は定冠詞 the と前置詞 of の間の名詞位置に入れません。",
          "explainMarks": [
            [
              "Base verb \"renew\" cannot fill the noun head position between \"the\" and \"of\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 renew は定冠詞 the と前置詞 of の間の名詞位置に入れません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "renewal",
          "explain": "Correct: Noun \"renewal\" completes the nominal frame \"the renewal of the laboratory lease\".",
          "jaExplain": "正解: 名詞 renewal が「研究室リースの更新 (the renewal of the laboratory lease)」を正しく完成させます。",
          "explainMarks": [
            [
              "Noun \"renewal\" completes the nominal frame \"the renewal of the laboratory lease\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 renewal が「研究室リースの更新 (the renewal of the laboratory lease)」を正しく完成させます",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "renewed",
          "explain": "Wrong: Past participle \"renewed\" functions as an adjective or verb, not a standalone noun before \"of\".",
          "jaExplain": "誤り: 過去分詞 renewed は形容詞・動詞であり、of の直前で単独の名詞核にはなりません。",
          "explainMarks": [
            [
              "Past participle \"renewed\" functions as an adjective or verb, not a standalone noun",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "of の直前で単独の名詞核にはなりません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "renewing",
          "explain": "Wrong: Gerund \"renewing\" takes a direct object without \"of\" when a standard derived noun (\"renewal\") exists.",
          "jaExplain": "誤り: 動名詞 renewing は通常の派生名詞 renewal がある場面で the ... of 構文には使いません。",
          "explainMarks": [
            [
              "standard derived noun (\"renewal\") exists",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "通常の派生名詞 renewal がある場面で the ... of 構文には使いません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q102",
      "family": "f05-p5-102-wordform-ly-adj-timely",
      "number": 102,
      "part": 5,
      "sentence": "Ms. Linnea Lindqvist praised the engineering team for its ------- completion of the prototype validation report.",
      "correctKey": "D",
      "skill": "part5.word-form.ly-adjective",
      "skillTag": "Adjective Ending in -ly (timely)",
      "jaSkillTag": "-lyで終わる形容詞 (timely)",
      "patternId": "p5.pos-adj-slot",
      "evidence": "its ------- completion",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Ms. Linnea Lindqvist"
        },
        {
          "role": "verb",
          "label": "Verb + Object",
          "jaLabel": "動詞＋目的語",
          "text": "praised the engineering team"
        },
        {
          "role": "connector",
          "label": "Reason Preposition",
          "jaLabel": "理由の前置詞",
          "text": "for its"
        },
        {
          "role": "blank",
          "label": "Adjective Slot",
          "jaLabel": "形容詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Modified Noun Phrase",
          "jaLabel": "被修飾名詞句",
          "text": "completion of the prototype validation report."
        }
      ],
      "l1Trap": "Assuming every -ly word is an adverb causes learners to eliminate \"timely\", even though noun + -ly forms adjectives (timely, costly, orderly) that modify nouns like \"completion\".",
      "jaL1Trap": "-ly 語尾をすべて副詞と見なして timely を除外する誤答が頻発します。名詞＋ly の timely / costly / orderly は形容詞として直後の名詞 completion を修飾できます。",
      "l1TrapMarks": [
        [
          "Assuming every -ly word is an adverb",
          "trap"
        ],
        [
          "noun + -ly forms adjectives (timely, costly, orderly) that modify nouns like \"completion\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "-ly 語尾をすべて副詞と見なして timely を除外する誤答が頻発します",
          "trap"
        ],
        [
          "形容詞として直後の名詞 completion を修飾できます",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "time",
          "explain": "Wrong: Noun \"time\" does not form an idiomatic modifier meaning \"on schedule\" before \"completion\".",
          "jaExplain": "誤り: 名詞 time は completion の前で「期限どおりの・迅速な」という意味の修飾語になりません。",
          "explainMarks": [
            [
              "Noun \"time\" does not form an idiomatic modifier meaning \"on schedule\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 time は completion の前で「期限どおりの・迅速な」という意味の修飾語になりません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "timed",
          "explain": "Wrong: \"Timed\" means measured by a clock or set to trigger at a preset interval, not prompt or punctual.",
          "jaExplain": "誤り: timed は「時間を計測された・タイマー設定の」を意味し、「適時の完了」を表せません。",
          "explainMarks": [
            [
              "\"Timed\" means measured by a clock or set to trigger at a preset interval",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「時間を計測された・タイマー設定の」を意味し",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "timing",
          "explain": "Wrong: Noun \"timing\" refers to the choice of when something occurs and does not modify \"completion\".",
          "jaExplain": "誤り: 名詞 timing（タイミング）は直後の名詞 completion と結びついて「適時の完了」を作れません。",
          "explainMarks": [
            [
              "does not modify \"completion\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "直後の名詞 completion と結びついて「適時の完了」を作れません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "timely",
          "explain": "Correct: Adjective \"timely\" (= prompt, well-timed) fits between possessive \"its\" and noun \"completion\".",
          "jaExplain": "正解: 形容詞 timely（適時の・迅速な）が所有格 its と名詞 completion の間にぴったり収まります。",
          "explainMarks": [
            [
              "Adjective \"timely\" (= prompt, well-timed) fits between possessive \"its\" and noun \"completion\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 timely（適時の・迅速な）が所有格 its と名詞 completion の間にぴったり収まります",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q103",
      "family": "f05-p5-103-wordform-adv-pp-extensively",
      "number": 103,
      "part": 5,
      "sentence": "All passenger platforms operated by the Marigold Transit Authority have been ------- upgraded with tactile safety strips.",
      "correctKey": "A",
      "skill": "part5.word-form.adverb-modifying-participle",
      "skillTag": "Adverb Modifying Past Participle",
      "jaSkillTag": "過去分詞を修飾する副詞",
      "patternId": "p5.pos-adv-adj-participle",
      "evidence": "have been ------- upgraded",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "All passenger platforms operated by the Marigold Transit Authority"
        },
        {
          "role": "verb",
          "label": "Passive Auxiliary",
          "jaLabel": "現在完了受動助動詞",
          "text": "have been"
        },
        {
          "role": "blank",
          "label": "Adverb Slot",
          "jaLabel": "副詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Past Participle",
          "jaLabel": "過去分詞",
          "text": "upgraded"
        },
        {
          "role": "modifier",
          "label": "Prepositional Phrase",
          "jaLabel": "前置詞句",
          "text": "with tactile safety strips."
        }
      ],
      "l1Trap": "Seeing \"have been\" immediately before the blank leads learners to pick adjective \"extensive\", missing that past participle \"upgraded\" already completes the passive verb phrase.",
      "jaL1Trap": "直前の have been だけを見て補語形容詞 extensive を選びがちですが、直後に受動態を完成させる過去分詞 upgraded があるため、それを修飾する副詞 extensively が必要です。",
      "l1TrapMarks": [
        [
          "Seeing \"have been\" immediately before the blank leads learners to pick adjective \"extensive\"",
          "trap"
        ],
        [
          "past participle \"upgraded\" already completes the passive verb phrase",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直前の have been だけを見て補語形容詞 extensive を選びがちですが",
          "trap"
        ],
        [
          "直後に受動態を完成させる過去分詞 upgraded があるため、それを修飾する副詞 extensively が必要です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "extensively",
          "explain": "Correct: Adverb \"extensively\" modifies past participle \"upgraded\" to mean upgraded on a wide scale.",
          "jaExplain": "正解: 副詞 extensively が過去分詞 upgraded を修飾し、「大規模に改修された」を表します。",
          "explainMarks": [
            [
              "Adverb \"extensively\" modifies past participle \"upgraded\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 extensively が過去分詞 upgraded を修飾し",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "extensive",
          "explain": "Wrong: Adjective \"extensive\" cannot modify the past participle \"upgraded\" inside a passive verb phrase.",
          "jaExplain": "誤り: 形容詞 extensive は受動態内の過去分詞 upgraded を修飾できません。",
          "explainMarks": [
            [
              "Adjective \"extensive\" cannot modify the past participle \"upgraded\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 extensive は受動態内の過去分詞 upgraded を修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "extension",
          "explain": "Wrong: Noun \"extension\" cannot stand between passive auxiliary \"have been\" and \"upgraded\".",
          "jaExplain": "誤り: 名詞 extension は助動詞 have been と過去分詞 upgraded の間に置けません。",
          "explainMarks": [
            [
              "Noun \"extension\" cannot stand between passive auxiliary \"have been\" and \"upgraded\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 extension は助動詞 have been と過去分詞 upgraded の間に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "extend",
          "explain": "Wrong: Base verb \"extend\" breaks the present perfect passive construction \"have been upgraded\".",
          "jaExplain": "誤り: 動詞原形 extend は現在完了受動態 have been upgraded の構文を壊します。",
          "explainMarks": [
            [
              "Base verb \"extend\" breaks the present perfect passive construction",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在完了受動態 have been upgraded の構文を壊します",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q104",
      "family": "f05-p5-104-compound-noun-compliance-guidelines",
      "number": 104,
      "part": 5,
      "sentence": "Dr. Kenji Matsumoto reviewed the quarterly ------- guidelines before certifying the oncology clinic's new imaging suite.",
      "correctKey": "C",
      "skill": "part5.compound-noun.compliance-guidelines",
      "skillTag": "Compound Business Noun (compliance guidelines)",
      "jaSkillTag": "複合名詞 (compliance guidelines)",
      "patternId": "p5.compound-noun",
      "evidence": "the quarterly ------- guidelines",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Dr. Kenji Matsumoto"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "述語動詞",
          "text": "reviewed"
        },
        {
          "role": "object",
          "label": "Object Frame",
          "jaLabel": "目的語枠",
          "text": "the quarterly"
        },
        {
          "role": "blank",
          "label": "Noun Modifier Slot",
          "jaLabel": "複合名詞修飾スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Head Noun + Modifier",
          "jaLabel": "中心名詞＋修飾句",
          "text": "guidelines before certifying the oncology clinic's new imaging suite."
        }
      ],
      "l1Trap": "Learners trained to put an adjective before every noun choose \"compliant\", but \"compliant guidelines\" means guidelines that obey rules rather than guidelines governing regulatory compliance.",
      "jaL1Trap": "名詞の前は常に形容詞と機械的に判断すると compliant を選びがちですが、compliant guidelines では「規則に従う指針」となり不自然です。「法令順守の指針」は複合名詞 compliance guidelines で表します。",
      "l1TrapMarks": [
        [
          "Learners trained to put an adjective before every noun choose \"compliant\"",
          "trap"
        ],
        [
          "guidelines governing regulatory compliance",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "名詞の前は常に形容詞と機械的に判断すると compliant を選びがちですが",
          "trap"
        ],
        [
          "「法令順守の指針」は複合名詞 compliance guidelines で表します",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "comply",
          "explain": "Wrong: Base verb \"comply\" cannot modify the plural noun \"guidelines\".",
          "jaExplain": "誤り: 動詞原形 comply は名詞 guidelines を前から修飾できません。",
          "explainMarks": [
            [
              "Base verb \"comply\" cannot modify the plural noun \"guidelines\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 comply は名詞 guidelines を前から修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "compliant",
          "explain": "Wrong: Adjective \"compliant\" describes an entity that obeys rules, not guidelines about compliance.",
          "jaExplain": "誤り: 形容詞 compliant は「規則に従う」という性質を表し、法令順守に関する指針の名称になりません。",
          "explainMarks": [
            [
              "Adjective \"compliant\" describes an entity that obeys rules",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「規則に従う」という性質を表し",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "compliance",
          "explain": "Correct: Noun \"compliance\" forms the established business compound \"compliance guidelines\".",
          "jaExplain": "正解: 名詞 compliance が定番のビジネス複合名詞 compliance guidelines（法令順守指針）を作ります。",
          "explainMarks": [
            [
              "Noun \"compliance\" forms the established business compound \"compliance guidelines\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "定番のビジネス複合名詞 compliance guidelines（法令順守指針）を作ります",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "compliantly",
          "explain": "Wrong: Adverb \"compliantly\" cannot directly modify the noun \"guidelines\".",
          "jaExplain": "誤り: 副詞 compliantly は名詞 guidelines を直接修飾できません。",
          "explainMarks": [
            [
              "Adverb \"compliantly\" cannot directly modify the noun \"guidelines\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 compliantly は名詞 guidelines を直接修飾できません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q105",
      "family": "f05-p5-105-sv-agreement-long-batch",
      "number": 105,
      "part": 5,
      "sentence": "The latest batch of temperature-sensitive reagents handled by Northwind Packaging Logistics ------- final customs inspection at this time.",
      "correctKey": "C",
      "skill": "part5.sv-agreement.long-distance-singular",
      "skillTag": "Long-Distance Subject-Verb Agreement",
      "jaSkillTag": "長距離の主語と動詞の数の一致",
      "patternId": "p5.sv-agreement-long",
      "evidence": "The latest batch ... ------- final customs inspection at this time",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Head Subject (Singular)",
          "jaLabel": "単数主語核",
          "text": "The latest batch"
        },
        {
          "role": "modifier",
          "label": "Distractor Modifiers",
          "jaLabel": "長い後置修飾句",
          "text": "of temperature-sensitive reagents handled by Northwind Packaging Logistics"
        },
        {
          "role": "blank",
          "label": "Singular Verb Slot",
          "jaLabel": "単数動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Object + Time Cue",
          "jaLabel": "目的語＋時の手掛かり",
          "text": "final customs inspection at this time."
        }
      ],
      "l1Trap": "Plural nouns \"reagents\" and \"Logistics\" sit closer to the blank, pulling learners toward plural \"are awaiting\" or \"have awaited\" instead of matching singular head noun \"batch\".",
      "jaL1Trap": "空欄に近い複数形 reagents や Logistics に引きずられて複数動詞を選びやすい問題です。主語の核は単数名詞 batch であり、文末 at this time から現在進行形 is awaiting が確定します。",
      "l1TrapMarks": [
        [
          "Plural nouns \"reagents\" and \"Logistics\" sit closer to the blank",
          "trap"
        ],
        [
          "matching singular head noun \"batch\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "空欄に近い複数形 reagents や Logistics に引きずられて複数動詞を選びやすい問題です",
          "trap"
        ],
        [
          "主語の核は単数名詞 batch であり、文末 at this time から現在進行形 is awaiting が確定します",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "are awaiting",
          "explain": "Wrong: Plural auxiliary \"are\" disagrees with the singular head noun \"batch\".",
          "jaExplain": "誤り: 複数形 are awaiting は単数主語 The latest batch と数が一致しません。",
          "explainMarks": [
            [
              "Plural auxiliary \"are\" disagrees with the singular head noun \"batch\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語 The latest batch と数が一致しません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "were awaiting",
          "explain": "Wrong: Plural past \"were\" fails both singular agreement with \"batch\" and the present cue \"at this time\".",
          "jaExplain": "誤り: 過去複数形 were awaiting は単数主語とも現在表現 at this time とも矛盾します。",
          "explainMarks": [
            [
              "fails both singular agreement with \"batch\" and the present cue \"at this time\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語とも現在表現 at this time とも矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "is awaiting",
          "explain": "Correct: Singular present progressive \"is awaiting\" agrees with \"batch\" and matches \"at this time\".",
          "jaExplain": "正解: 単数主語 batch と現在時点 at this time に完全一致する is awaiting が正解です。",
          "explainMarks": [
            [
              "Singular present progressive \"is awaiting\" agrees with \"batch\" and matches \"at this time\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語 batch と現在時点 at this time に完全一致する is awaiting が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "have awaited",
          "explain": "Wrong: Plural auxiliary \"have\" does not agree with the singular subject \"The latest batch\".",
          "jaExplain": "誤り: 複数助動詞 have は単数主語 The latest batch と一致しません。",
          "explainMarks": [
            [
              "Plural auxiliary \"have\" does not agree with the singular subject \"The latest batch\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語 The latest batch と一致しません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q106",
      "family": "f05-p5-106-active-vs-passive-introduced",
      "number": 106,
      "part": 5,
      "sentence": "Since assuming his regional post in March, Mr. Tomas Nielsen ------- a unified vendor portal across twelve branch offices.",
      "correctKey": "B",
      "skill": "part5.voice.active-vs-passive-object-test",
      "skillTag": "Active vs. Passive Voice (Direct Object Test)",
      "jaSkillTag": "能動態 vs 受動態 (目的語の有無判定)",
      "patternId": "p5.active-vs-passive",
      "evidence": "Since assuming ... in March, Mr. Tomas Nielsen ------- a unified vendor portal",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "modifier",
          "label": "Since Time Phrase",
          "jaLabel": "完了時制の手掛かり",
          "text": "Since assuming his regional post in March,"
        },
        {
          "role": "subject",
          "label": "Agent Subject",
          "jaLabel": "動作主の主語",
          "text": "Mr. Tomas Nielsen"
        },
        {
          "role": "blank",
          "label": "Active Verb Slot",
          "jaLabel": "能動動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "直接目的語",
          "text": "a unified vendor portal"
        },
        {
          "role": "modifier",
          "label": "Scope Phrase",
          "jaLabel": "範囲の前置詞句",
          "text": "across twelve branch offices."
        }
      ],
      "l1Trap": "Because \"introduce\" often appears in passive announcements, learners pick \"was introduced\" without checking that the direct object \"a unified vendor portal\" immediately follows the blank.",
      "jaL1Trap": "introduce が受動態で使われる印象から was introduced を選びがちですが、空欄直後に直接目的語 a unified vendor portal があるため能動態が必須です。さらに Since ... in March が現在完了形を確定させます。",
      "l1TrapMarks": [
        [
          "learners pick \"was introduced\"",
          "trap"
        ],
        [
          "direct object \"a unified vendor portal\" immediately follows the blank",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "was introduced を選びがちですが",
          "trap"
        ],
        [
          "空欄直後に直接目的語 a unified vendor portal があるため能動態が必須です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "was introduced",
          "explain": "Wrong: Passive \"was introduced\" cannot take the direct object \"a unified vendor portal\" and clashes with \"Since\".",
          "jaExplain": "誤り: 受動態 was introduced は直後に目的語 a unified vendor portal を取れず、Since とも合いません。",
          "explainMarks": [
            [
              "Passive \"was introduced\" cannot take the direct object",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "受動態 was introduced は直後に目的語 a unified vendor portal を取れず",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "has introduced",
          "explain": "Correct: Active present perfect \"has introduced\" pairs with \"Since ... in March\" and governs the direct object.",
          "jaExplain": "正解: 能動の現在完了形 has introduced が「3月の就任以来導入してきた」と目的語を正しく導きます。",
          "explainMarks": [
            [
              "Active present perfect \"has introduced\" pairs with \"Since ... in March\" and governs the direct object",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動の現在完了形 has introduced が「3月の就任以来導入してきた」と目的語を正しく導きます",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "is introduced",
          "explain": "Wrong: Present passive \"is introduced\" leaves \"a unified vendor portal\" unattached and conflicts with \"Since\".",
          "jaExplain": "誤り: 現在受動態 is introduced では目的語が余り、さらに Since による完了時制とも不整合です。",
          "explainMarks": [
            [
              "leaves \"a unified vendor portal\" unattached",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "目的語が余り、さらに Since による完了時制とも不整合です",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "being introduced",
          "explain": "Wrong: Participial phrase \"being introduced\" supplies no finite main verb for the sentence and is passive.",
          "jaExplain": "誤り: 分詞句 being introduced では主節の述語動詞が欠落し、態も受動で誤りです。",
          "explainMarks": [
            [
              "supplies no finite main verb for the sentence",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主節の述語動詞が欠落し",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q107",
      "family": "f05-p5-107-finite-vs-nonfinite-exceeds",
      "number": 107,
      "part": 5,
      "sentence": "The structural blueprint prepared by Oakridge Architectural Systems for the riverside pavilion ------- both seismic and wind-load benchmarks.",
      "correctKey": "A",
      "skill": "part5.clause.finite-verb-vs-participle",
      "skillTag": "Finite Main Verb vs. Non-Finite Participle",
      "jaSkillTag": "述語動詞 vs 準動詞(分詞)の識別",
      "patternId": "p5.finite-vs-nonfinite-clause",
      "evidence": "The structural blueprint prepared by ... ------- both seismic and wind-load benchmarks",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Head Subject",
          "jaLabel": "主語核",
          "text": "The structural blueprint"
        },
        {
          "role": "modifier",
          "label": "Reduced Relative Phrase",
          "jaLabel": "過去分詞の後置修飾",
          "text": "prepared by Oakridge Architectural Systems for the riverside pavilion"
        },
        {
          "role": "blank",
          "label": "Main Finite Verb Slot",
          "jaLabel": "主節の述語動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "both seismic and wind-load benchmarks."
        }
      ],
      "l1Trap": "Mistaking past participle \"prepared\" for the main verb tricks learners into choosing non-finite \"exceeding\", leaving the entire sentence without a finite predicate verb.",
      "jaL1Trap": "途中の過去分詞 prepared を主節の動詞と誤認すると、現在分詞 exceeding を選んで文全体の述語動詞が消失します。prepared by ... は後置修飾であり、空欄こそが主節の単数動詞位置です。",
      "l1TrapMarks": [
        [
          "Mistaking past participle \"prepared\" for the main verb tricks learners into choosing non-finite \"exceeding\"",
          "trap"
        ],
        [
          "leaving the entire sentence without a finite predicate verb",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "途中の過去分詞 prepared を主節の動詞と誤認すると、現在分詞 exceeding を選んで",
          "trap"
        ],
        [
          "空欄こそが主節の単数動詞位置です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "exceeds",
          "explain": "Correct: Finite singular verb \"exceeds\" completes the main clause for subject \"The structural blueprint\".",
          "jaExplain": "正解: 主語 The structural blueprint に対応する単数述語動詞 exceeds が主節を完成させます。",
          "explainMarks": [
            [
              "Finite singular verb \"exceeds\" completes the main clause",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語 The structural blueprint に対応する単数述語動詞 exceeds が主節を完成させます",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "exceeding",
          "explain": "Wrong: Present participle \"exceeding\" is non-finite and leaves the sentence with no main verb.",
          "jaExplain": "誤り: 現在分詞 exceeding は準動詞であり、これを入れると文に述語動詞がなくなってしまいます。",
          "explainMarks": [
            [
              "Present participle \"exceeding\" is non-finite and leaves the sentence with no main verb",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "準動詞であり、これを入れると文に述語動詞がなくなってしまいます",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "excessive",
          "explain": "Wrong: Adjective \"excessive\" cannot serve as the predicate verb governing \"both seismic and wind-load benchmarks\".",
          "jaExplain": "誤り: 形容詞 excessive は目的語を取る述語動詞の働きができません。",
          "explainMarks": [
            [
              "Adjective \"excessive\" cannot serve as the predicate verb",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 excessive は目的語を取る述語動詞の働きができません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "excess",
          "explain": "Wrong: Noun or modifier \"excess\" provides no finite verb for the main subject \"blueprint\".",
          "jaExplain": "誤り: 名詞・修飾語の excess では主語 blueprint に対する述語動詞が欠けます。",
          "explainMarks": [
            [
              "provides no finite verb for the main subject \"blueprint\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語 blueprint に対する述語動詞が欠けます",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q108",
      "family": "f05-p5-108-tense-future-perfect-finalized",
      "number": 108,
      "part": 5,
      "sentence": "By the time the fiscal audit closes next Friday, Ms. Amara Osei ------- all remaining supplier reconciliations.",
      "correctKey": "D",
      "skill": "part5.tense.future-perfect-by-the-time",
      "skillTag": "Future Perfect with By the Time",
      "jaSkillTag": "By the time節と連動する未来完了形",
      "patternId": "p5.tense-perfect-aspect",
      "evidence": "By the time the fiscal audit closes next Friday, ... ------- all remaining supplier reconciliations",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "connector",
          "label": "Future Deadline Clause",
          "jaLabel": "未来の期限節",
          "text": "By the time the fiscal audit closes next Friday,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "Ms. Amara Osei"
        },
        {
          "role": "blank",
          "label": "Future Perfect Slot",
          "jaLabel": "未来完了スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Completed Object",
          "jaLabel": "完了対象の目的語",
          "text": "all remaining supplier reconciliations."
        }
      ],
      "l1Trap": "Seeing present tense \"closes\" inside the time clause lures learners into present perfect \"has been finalizing\", forgetting that \"By the time + present (next Friday)\" marks a future completion point requiring \"will have + p.p.\".",
      "jaL1Trap": "時を表す節の現在形 closes に反応して現在完了形を選びがちですが、next Friday を伴う By the time 節は「未来のある時点までに完了している」という未来完了形 will have + 過去分詞 の合図です。",
      "l1TrapMarks": [
        [
          "lures learners into present perfect \"has been finalizing\"",
          "trap"
        ],
        [
          "marks a future completion point requiring \"will have + p.p.\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "現在形 closes に反応して現在完了形を選びがちですが",
          "trap"
        ],
        [
          "「未来のある時点までに完了している」という未来完了形 will have + 過去分詞 の合図です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "has been finalizing",
          "explain": "Wrong: Present perfect progressive describes ongoing work up to now, not completion by next Friday.",
          "jaExplain": "誤り: 現在完了進行形は現時点までの継続を表し、来週金曜までの完了期限に合いません。",
          "explainMarks": [
            [
              "describes ongoing work up to now, not completion by next Friday",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現時点までの継続を表し、来週金曜までの完了期限に合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "had been finalizing",
          "explain": "Wrong: Past perfect progressive refers to a past timeframe and clashes with \"next Friday\".",
          "jaExplain": "誤り: 過去完了進行形は過去の基準点より前を表し、未来表現 next Friday と矛盾します。",
          "explainMarks": [
            [
              "refers to a past timeframe and clashes with \"next Friday\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "未来表現 next Friday と矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "will be finalizing",
          "explain": "Wrong: Future progressive implies the work will still be unfinished when the audit closes, contradicting \"By the time\" + \"all remaining\".",
          "jaExplain": "誤り: 未来進行形では監査終了時点でも作業途中という意味になり、By the time（〜までに完了）と不整合です。",
          "explainMarks": [
            [
              "implies the work will still be unfinished when the audit closes",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "監査終了時点でも作業途中という意味になり",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "will have finalized",
          "explain": "Correct: Future perfect \"will have finalized\" expresses completion prior to the future deadline \"next Friday\".",
          "jaExplain": "正解: 未来の期限（来週金曜の監査終了）までに完了していることを示す未来完了形 will have finalized が適切です。",
          "explainMarks": [
            [
              "Future perfect \"will have finalized\" expresses completion prior to the future deadline \"next Friday\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "未来完了形 will have finalized が適切です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q109",
      "family": "f05-p5-109-modals-deduction-must-have-been",
      "number": 109,
      "part": 5,
      "sentence": "Since every shipment receipt at Pemberton Cold Storage is confirmed signed, the missing invoice ------- filed under another account number.",
      "correctKey": "B",
      "skill": "part5.modals.perfect-deduction-must-have",
      "skillTag": "Modal of Past Deduction (must have been)",
      "jaSkillTag": "過去の強い推量 (must have been)",
      "patternId": "p5.modals-perfect-deduction",
      "evidence": "Since every shipment receipt ... is confirmed signed, the missing invoice ------- filed",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "connector",
          "label": "Evidence Clause",
          "jaLabel": "根拠の節",
          "text": "Since every shipment receipt at Pemberton Cold Storage is confirmed signed,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "the missing invoice"
        },
        {
          "role": "blank",
          "label": "Modal Deduction Slot",
          "jaLabel": "推量助動詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Past Participle",
          "jaLabel": "過去分詞",
          "text": "filed"
        },
        {
          "role": "modifier",
          "label": "Location Phrase",
          "jaLabel": "場所の修飾句",
          "text": "under another account number."
        }
      ],
      "l1Trap": "Japanese learners often confuse \"should have been\" (past regret or unfulfilled duty) with \"must have been\" (strong logical conclusion based on evidence).",
      "jaL1Trap": "should have been（〜すべきだったのにしなかった）と must have been（〜されたに違いない）を混同しやすい罠です。署名済みという根拠から原因を推論する文脈なので must have been が正解です。",
      "l1TrapMarks": [
        [
          "confuse \"should have been\" (past regret or unfulfilled duty)",
          "trap"
        ],
        [
          "\"must have been\" (strong logical conclusion based on evidence)",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "should have been（〜すべきだったのにしなかった）",
          "trap"
        ],
        [
          "must have been（〜されたに違いない）",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "should have been",
          "explain": "Wrong: \"Should have been filed under another account\" illogically expresses regret that it was not misfiled.",
          "jaExplain": "誤り: should have been は「別の口座番号に綴じるべきだった」という不自然な後悔になってしまいます。",
          "explainMarks": [
            [
              "illogically expresses regret that it was not misfiled",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「別の口座番号に綴じるべきだった」という不自然な後悔になってしまいます",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "must have been",
          "explain": "Correct: \"Must have been\" expresses a strong logical deduction about what happened to the missing invoice.",
          "jaExplain": "正解: 根拠に基づく過去の強い推量「別の口座番号に分類されたに違いない」を表す must have been が最適です。",
          "explainMarks": [
            [
              "\"Must have been\" expresses a strong logical deduction",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "根拠に基づく過去の強い推量「別の口座番号に分類されたに違いない」を表す must have been が最適です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "would have been",
          "explain": "Wrong: \"Would have been\" signals a counterfactual past outcome requiring an unreal conditional clause.",
          "jaExplain": "誤り: would have been は仮定法過去完了の帰結であり、事実に基づく推量の根拠節 Since ... と合いません。",
          "explainMarks": [
            [
              "signals a counterfactual past outcome requiring an unreal conditional clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "仮定法過去完了の帰結であり、事実に基づく推量の根拠節 Since ... と合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "had better be",
          "explain": "Wrong: \"Had better be\" issues a present warning rather than deducing a past filing mistake.",
          "jaExplain": "誤り: had better be は「〜したほうがよい」という現在の忠告であり、過去のミスを推論できません。",
          "explainMarks": [
            [
              "issues a present warning rather than deducing a past filing mistake",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在の忠告であり、過去のミスを推論できません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q110",
      "family": "f05-p5-110-participle-adj-encouraging",
      "number": 110,
      "part": 5,
      "sentence": "Mr. Hector Perez presented an ------- forecast of regional demand that persuaded lenders to approve the credit line.",
      "correctKey": "D",
      "skill": "part5.participle.ing-vs-ed-cause-receiver",
      "skillTag": "Participial Adjective (-ing vs. -ed)",
      "jaSkillTag": "分詞形容詞 (-ing vs -ed の主客判定)",
      "patternId": "p5.participle-adj-ing-ed",
      "evidence": "an ------- forecast of regional demand",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Mr. Hector Perez"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "述語動詞",
          "text": "presented"
        },
        {
          "role": "blank",
          "label": "Participial Adjective Slot",
          "jaLabel": "分詞形容詞スロット",
          "text": "an -------"
        },
        {
          "role": "object",
          "label": "Modified Noun",
          "jaLabel": "被修飾名詞",
          "text": "forecast of regional demand"
        },
        {
          "role": "modifier",
          "label": "Relative Clause",
          "jaLabel": "関係詞節",
          "text": "that persuaded lenders to approve the credit line."
        }
      ],
      "l1Trap": "Translating \"encouraged\" loosely as \"positive\" misapplies the -ed form to a non-human noun (\"forecast\"); -ing describes the cause that gives encouragement, while -ed describes people who feel encouraged.",
      "jaL1Trap": "「前向きな予測」を日本語感覚で encouraged と混同しがちですが、予測（モノ）は融資先に希望を与える側なので現在分詞 encouraging を使い、過去分詞 encouraged は勇気づけられた人に使います。",
      "l1TrapMarks": [
        [
          "misapplies the -ed form to a non-human noun (\"forecast\")",
          "trap"
        ],
        [
          "-ing describes the cause that gives encouragement",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "日本語感覚で encouraged と混同しがちですが",
          "trap"
        ],
        [
          "予測（モノ）は融資先に希望を与える側なので現在分詞 encouraging を使い",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "encourage",
          "explain": "Wrong: Base verb \"encourage\" cannot modify the singular noun \"forecast\" after article \"an\".",
          "jaExplain": "誤り: 動詞原形 encourage は冠詞 an と名詞 forecast の間に入って修飾できません。",
          "explainMarks": [
            [
              "Base verb \"encourage\" cannot modify the singular noun \"forecast\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 encourage は冠詞 an と名詞 forecast の間に入って修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "encouraged",
          "explain": "Wrong: Past participle \"encouraged\" describes people who feel heartened, not a forecast that inspires confidence.",
          "jaExplain": "誤り: 過去分詞 encouraged は「勇気づけられた人」を表し、モノである forecast の修飾には不適切です。",
          "explainMarks": [
            [
              "describes people who feel heartened, not a forecast",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「勇気づけられた人」を表し、モノである forecast の修飾には不適切です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "encouragement",
          "explain": "Wrong: Abstract noun \"encouragement\" does not form a standard compound modifier before \"forecast\".",
          "jaExplain": "誤り: 名詞 encouragement は forecast を修飾して「明るい見通し」という意味を作れません。",
          "explainMarks": [
            [
              "does not form a standard compound modifier before \"forecast\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "forecast を修飾して「明るい見通し」という意味を作れません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "encouraging",
          "explain": "Correct: Present participial adjective \"encouraging\" (= promising, reassuring) accurately modifies \"forecast\".",
          "jaExplain": "正解: 「心強い・明るい」を表す現在分詞形容詞 encouraging が forecast を自然に修飾します。",
          "explainMarks": [
            [
              "Present participial adjective \"encouraging\" (= promising, reassuring) accurately modifies \"forecast\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「心強い・明るい」を表す現在分詞形容詞 encouraging が forecast を自然に修飾します",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q111",
      "family": "f05-p5-111-reduced-relative-fabricated",
      "number": 111,
      "part": 5,
      "sentence": "All locomotive axles ------- at the Quarryline Rail Manufacturing facility undergo ultrasonic stress testing prior to shipment.",
      "correctKey": "A",
      "skill": "part5.clause.reduced-relative-passive-pp",
      "skillTag": "Reduced Relative Clause (Past Participle)",
      "jaSkillTag": "後置修飾の過去分詞 (関係詞省略)",
      "patternId": "p5.reduced-relative-clause",
      "evidence": "All locomotive axles ------- at the Quarryline Rail Manufacturing facility undergo",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "All locomotive axles"
        },
        {
          "role": "blank",
          "label": "Post-Modifying Participle",
          "jaLabel": "後置修飾分詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Location Phrase",
          "jaLabel": "場所の前置詞句",
          "text": "at the Quarryline Rail Manufacturing facility"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "主節の述語動詞",
          "text": "undergo"
        },
        {
          "role": "object",
          "label": "Object + Time Phrase",
          "jaLabel": "目的語＋時の句",
          "text": "ultrasonic stress testing prior to shipment."
        }
      ],
      "l1Trap": "Reading only up to the blank tempts learners to pick finite verb \"fabricate\", overlooking the true main verb \"undergo\" later in the sentence and the passive meaning of axles being manufactured.",
      "jaL1Trap": "空欄までしか読まないと述語動詞 fabricate を選びがちですが、後半に本動詞 undergo が存在します。車軸は「製造される」受動関係なので、関係詞＋be が省略された過去分詞 fabricated で後置修飾します。",
      "l1TrapMarks": [
        [
          "tempts learners to pick finite verb \"fabricate\"",
          "trap"
        ],
        [
          "overlooking the true main verb \"undergo\" later in the sentence",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "空欄までしか読まないと述語動詞 fabricate を選びがちですが",
          "trap"
        ],
        [
          "後半に本動詞 undergo が存在します",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "fabricated",
          "explain": "Correct: Past participle \"fabricated\" (= that are fabricated) forms a passive reduced relative modifier before main verb \"undergo\".",
          "jaExplain": "正解: 過去分詞 fabricated（＝that are fabricated）が「その工場で製造された車軸」を後置修飾し、本動詞 undergo へつながります。",
          "explainMarks": [
            [
              "Past participle \"fabricated\" (= that are fabricated) forms a passive reduced relative modifier",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞 fabricated（＝that are fabricated）が「その工場で製造された車軸」を後置修飾し",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "fabricating",
          "explain": "Wrong: Active present participle \"fabricating\" illogically claims the axles manufacture something themselves and lacks an object.",
          "jaExplain": "誤り: 能動の現在分詞 fabricating では車軸自体が何かを製造する意味になり、目的語も欠けます。",
          "explainMarks": [
            [
              "Active present participle \"fabricating\" illogically claims the axles manufacture something themselves",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "車軸自体が何かを製造する意味になり、目的語も欠けます",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "fabricate",
          "explain": "Wrong: Finite verb \"fabricate\" collides with the main verb \"undergo\" with no conjunction joining two predicates.",
          "jaExplain": "誤り: 述語動詞 fabricate を入れると後半の本動詞 undergo と接続詞なしで衝突します。",
          "explainMarks": [
            [
              "collides with the main verb \"undergo\" with no conjunction",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "後半の本動詞 undergo と接続詞なしで衝突します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "fabrication",
          "explain": "Wrong: Noun \"fabrication\" cannot link grammatically between plural subject \"axles\" and preposition \"at\".",
          "jaExplain": "誤り: 名詞 fabrication は主語 axles と前置詞 at の間を文法的に接続できません。",
          "explainMarks": [
            [
              "Noun \"fabrication\" cannot link grammatically between plural subject \"axles\" and preposition \"at\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語 axles と前置詞 at の間を文法的に接続できません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q112",
      "family": "f05-p5-112-svoc-make-accessible",
      "number": 112,
      "part": 5,
      "sentence": "Ms. Fiona Quigley redesigned the onboarding portal to make mandatory compliance training more ------- for remote contractors.",
      "correctKey": "B",
      "skill": "part5.svoc.make-object-adjective",
      "skillTag": "SVOC Objective Complement (make + O + Adj)",
      "jaSkillTag": "第5文型SVOC補語 (make + O + 形容詞)",
      "patternId": "p5.svoc-causative-complement",
      "evidence": "make mandatory compliance training more -------",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Ms. Fiona Quigley"
        },
        {
          "role": "verb",
          "label": "Main Verb + Object",
          "jaLabel": "動詞＋目的語",
          "text": "redesigned the onboarding portal"
        },
        {
          "role": "verb",
          "label": "SVOC Frame",
          "jaLabel": "SVOC構文枠",
          "text": "to make mandatory compliance training more"
        },
        {
          "role": "blank",
          "label": "Adjective Complement Slot",
          "jaLabel": "形容詞補語スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Beneficiary Phrase",
          "jaLabel": "対象の前置詞句",
          "text": "for remote contractors."
        }
      ],
      "l1Trap": "Japanese translations such as \"more easily accessible / 〜しやすくする\" trigger adverb \"accessibly\", but SVOC \"make + O + C\" strictly requires an adjective complement describing the state of the object.",
      "jaL1Trap": "日本語の「より利用しやすくする」という副詞的訳に引っ張られて accessibly を選びがちですが、make + O + C の第5文型では目的語の状態を表す形容詞補語 accessible が必須です。",
      "l1TrapMarks": [
        [
          "trigger adverb \"accessibly\"",
          "trap"
        ],
        [
          "SVOC \"make + O + C\" strictly requires an adjective complement",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "副詞的訳に引っ張られて accessibly を選びがちですが",
          "trap"
        ],
        [
          "make + O + C の第5文型では目的語の状態を表す形容詞補語 accessible が必須です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "access",
          "explain": "Wrong: Noun or verb \"access\" cannot follow comparative \"more\" as an adjective complement in \"make + O + C\".",
          "jaExplain": "誤り: 名詞・動詞の access は more の直後で SVOC の形容詞補語になれません。",
          "explainMarks": [
            [
              "cannot follow comparative \"more\" as an adjective complement",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "more の直後で SVOC の形容詞補語になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "accessible",
          "explain": "Correct: Adjective \"accessible\" serves as the objective complement completing \"make [training] more accessible\".",
          "jaExplain": "正解: 形容詞 accessible が make + O + C の補語となり、「研修をより利用しやすくする」を完成させます。",
          "explainMarks": [
            [
              "Adjective \"accessible\" serves as the objective complement completing \"make [training] more accessible\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 accessible が make + O + C の補語となり",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "accessibly",
          "explain": "Wrong: Adverb \"accessibly\" cannot act as the objective complement after \"make + object\".",
          "jaExplain": "誤り: 副詞 accessibly は make + O の後ろの目的格補語になれません。",
          "explainMarks": [
            [
              "Adverb \"accessibly\" cannot act as the objective complement",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 accessibly は make + O の後ろの目的格補語になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "accessibility",
          "explain": "Wrong: Abstract noun \"accessibility\" cannot fill the comparative adjective complement slot after \"more\".",
          "jaExplain": "誤り: 名詞 accessibility は more の後ろの形容詞補語スロットに入れません。",
          "explainMarks": [
            [
              "Abstract noun \"accessibility\" cannot fill the comparative adjective complement slot",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 accessibility は more の後ろの形容詞補語スロットに入れません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q113",
      "family": "f05-p5-113-participle-prep-pending",
      "number": 113,
      "part": 5,
      "sentence": "Final layout approval for the Cedarbrook Convention Center exhibit hall remains on hold ------- receipt of the municipal fire marshal's signature.",
      "correctKey": "C",
      "skill": "part5.preposition.participle-origin-pending",
      "skillTag": "Participle-Origin Preposition (pending)",
      "jaSkillTag": "分詞由来の前置詞 (pending)",
      "patternId": "p5.participle-prep-conj",
      "evidence": "remains on hold ------- receipt of the municipal fire marshal's signature",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Final layout approval for the Cedarbrook Convention Center exhibit hall"
        },
        {
          "role": "verb",
          "label": "Verb + State",
          "jaLabel": "動詞＋状態補語",
          "text": "remains on hold"
        },
        {
          "role": "blank",
          "label": "Preposition Slot",
          "jaLabel": "前置詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Noun Phrase Object",
          "jaLabel": "名詞句の目的語",
          "text": "receipt of the municipal fire marshal's signature."
        }
      ],
      "l1Trap": "Focusing only on meaning leads learners to pick conditional conjunction \"provided\" or \"unless\", overlooking that \"receipt of ... signature\" is a pure noun phrase with no verb, requiring preposition \"pending\".",
      "jaL1Trap": "「署名を受け取るまで・受け取ることを条件に」という意味だけで接続詞 provided や unless を選びがちですが、直後は動詞を含まない名詞句 receipt of ... なので前置詞 pending（〜を待って・〜まで）が必須です。",
      "l1TrapMarks": [
        [
          "pick conditional conjunction \"provided\" or \"unless\"",
          "trap"
        ],
        [
          "\"receipt of ... signature\" is a pure noun phrase with no verb, requiring preposition \"pending\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "意味だけで接続詞 provided や unless を選びがちですが",
          "trap"
        ],
        [
          "直後は動詞を含まない名詞句 receipt of ... なので前置詞 pending（〜を待って・〜まで）が必須です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "while",
          "explain": "Wrong: Subordinating conjunction \"while\" requires a full clause (or participle), not a bare noun phrase \"receipt\".",
          "jaExplain": "誤り: 接続詞 while は後ろに節（または分詞）を必要とし、名詞句 receipt を直接取れません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"while\" requires a full clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句 receipt を直接取れません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "provided",
          "explain": "Wrong: Conjunction \"provided\" (= if) must introduce a subject-verb clause, not a noun phrase.",
          "jaExplain": "誤り: 接続詞 provided（〜という条件で）は後ろに S+V の節を必要とし、名詞句だけには続けられません。",
          "explainMarks": [
            [
              "Conjunction \"provided\" (= if) must introduce a subject-verb clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "後ろに S+V の節を必要とし、名詞句だけには続けられません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "pending",
          "explain": "Correct: Preposition \"pending\" (= awaiting, until) takes the noun phrase \"receipt of ... signature\" cleanly.",
          "jaExplain": "正解: 分詞由来の前置詞 pending（〜を待って・〜まで未決で）が名詞句 receipt of ... を正しく導きます。",
          "explainMarks": [
            [
              "Preposition \"pending\" (= awaiting, until) takes the noun phrase",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "分詞由来の前置詞 pending（〜を待って・〜まで未決で）が名詞句 receipt of ... を正しく導きます",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "unless",
          "explain": "Wrong: Conjunction \"unless\" requires a clause and cannot govern the noun phrase \"receipt\".",
          "jaExplain": "誤り: 接続詞 unless は節を導く語であり、名詞句 receipt の直前には置けません。",
          "explainMarks": [
            [
              "Conjunction \"unless\" requires a clause and cannot govern the noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "節を導く語であり、名詞句 receipt の直前には置けません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q114",
      "family": "f05-p5-114-conjunctive-adv-nevertheless",
      "number": 114,
      "part": 5,
      "sentence": "Mr. Gavin Lennox submitted the customs manifest two hours early; -------, severe fog at the harbor delayed unloading until dawn.",
      "correctKey": "D",
      "skill": "part5.connector.conjunctive-adverb-contrast",
      "skillTag": "Conjunctive Adverb After Semicolon (nevertheless)",
      "jaSkillTag": "セミコロン後の接続副詞 (nevertheless)",
      "patternId": "p5.conjunctive-adverb",
      "evidence": "two hours early; -------, severe fog at the harbor delayed unloading",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "First Independent Clause",
          "jaLabel": "第1独立節",
          "text": "Mr. Gavin Lennox submitted the customs manifest two hours early;"
        },
        {
          "role": "blank",
          "label": "Conjunctive Adverb Slot",
          "jaLabel": "接続副詞スロット",
          "text": "-------,"
        },
        {
          "role": "subject",
          "label": "Second Subject",
          "jaLabel": "第2節の主語",
          "text": "severe fog at the harbor"
        },
        {
          "role": "verb",
          "label": "Second Verb + Object",
          "jaLabel": "第2節の動詞＋目的語",
          "text": "delayed unloading until dawn."
        }
      ],
      "l1Trap": "Seeing a clear contrast tempts learners to pick subordinating conjunction \"although\", forgetting that \"; -------,\" between two independent clauses requires a conjunctive adverb, not a conjunction.",
      "jaL1Trap": "逆接の意味だけを見て接続詞 although を選びがちですが、独立節同士をつなぐセミコロンとコンマの間（; -------,）には接続詞ではなく接続副詞 nevertheless が必須です。",
      "l1TrapMarks": [
        [
          "tempts learners to pick subordinating conjunction \"although\"",
          "trap"
        ],
        [
          "between two independent clauses requires a conjunctive adverb",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "逆接の意味だけを見て接続詞 although を選びがちですが",
          "trap"
        ],
        [
          "セミコロンとコンマの間（; -------,）には接続詞ではなく接続副詞 nevertheless が必須です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "furthermore",
          "explain": "Wrong: \"Furthermore\" signals addition, contradicting the contrast between early filing and delayed unloading.",
          "jaExplain": "誤り: furthermore（さらに）は追加を表し、早めの提出と荷降ろし遅延の逆接関係に合いません。",
          "explainMarks": [
            [
              "\"Furthermore\" signals addition, contradicting the contrast",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "追加を表し、早めの提出と荷降ろし遅延の逆接関係に合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "consequently",
          "explain": "Wrong: \"Consequently\" indicates a result, but early submission did not cause fog to delay unloading.",
          "jaExplain": "誤り: consequently（その結果）では、早めに書類を出した結果として濃霧で遅れたことになり論理が破綻します。",
          "explainMarks": [
            [
              "\"Consequently\" indicates a result, but early submission did not cause fog",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "早めに書類を出した結果として濃霧で遅れたことになり論理が破綻します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "although",
          "explain": "Wrong: Subordinating conjunction \"although\" cannot sit inside \"; -------,\" before an independent clause.",
          "jaExplain": "誤り: 従属接続詞 although はセミコロンとコンマで区切って副詞のように独立配置できません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"although\" cannot sit inside \"; -------,\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "従属接続詞 although はセミコロンとコンマで区切って副詞のように独立配置できません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "nevertheless",
          "explain": "Correct: Conjunctive adverb \"nevertheless\" (= still, even so) fits \"; -------,\" and expresses the unexpected delay.",
          "jaExplain": "正解: 接続副詞 nevertheless（それにもかかわらず）がセミコロン後の逆接を文法・意味ともに完璧につなぎます。",
          "explainMarks": [
            [
              "Conjunctive adverb \"nevertheless\" (= still, even so) fits \"; -------,\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続副詞 nevertheless（それにもかかわらず）がセミコロン後の逆接を文法・意味ともに完璧につなぎます",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q115",
      "family": "f05-p5-115-correlative-not-only-but-also",
      "number": 115,
      "part": 5,
      "sentence": "The upgraded optical sensor from Redwood Photonics Technologies improves not only measurement accuracy ------- low-light stability.",
      "correctKey": "A",
      "skill": "part5.connector.correlative-not-only-but-also",
      "skillTag": "Correlative Conjunction (not only ... but also)",
      "jaSkillTag": "相関接続詞 (not only ... but also)",
      "patternId": "p5.correlative-paired",
      "evidence": "not only measurement accuracy ------- low-light stability",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The upgraded optical sensor from Redwood Photonics Technologies"
        },
        {
          "role": "verb",
          "label": "Verb",
          "jaLabel": "動詞",
          "text": "improves"
        },
        {
          "role": "connector",
          "label": "First Correlative Half",
          "jaLabel": "相関ペア前半",
          "text": "not only measurement accuracy"
        },
        {
          "role": "blank",
          "label": "Second Correlative Half",
          "jaLabel": "相関ペア後半スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Parallel Object",
          "jaLabel": "並列目的語",
          "text": "low-light stability."
        }
      ],
      "l1Trap": "Learners often confuse \"not only A but also B\" with \"B as well as A\" or pick \"as well\" without \"as\", breaking the fixed correlative pairing.",
      "jaL1Trap": "「〜だけでなく…も」という日本語から as well や along with を選びがちですが、前の not only に対応する固定ペアは but also のみです。",
      "l1TrapMarks": [
        [
          "pick \"as well\" without \"as\"",
          "trap"
        ],
        [
          "breaking the fixed correlative pairing",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "as well や along with を選びがちですが",
          "trap"
        ],
        [
          "前の not only に対応する固定ペアは but also のみです",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "but also",
          "explain": "Correct: \"But also\" completes the mandatory correlative pair \"not only A but also B\" with parallel noun phrases.",
          "jaExplain": "正解: 前の not only と呼応する固定ペア but also が2つの名詞句を並列につなぎます。",
          "explainMarks": [
            [
              "\"But also\" completes the mandatory correlative pair \"not only A but also B\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "前の not only と呼応する固定ペア but also が2つの名詞句を並列につなぎます",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "as well",
          "explain": "Wrong: \"As well\" is a clause-final adverb and cannot replace \"but also\" to link two parallel nouns after \"not only\".",
          "jaExplain": "誤り: as well は文末副詞であり、not only の相棒として名詞句同士を接続できません。",
          "explainMarks": [
            [
              "\"As well\" is a clause-final adverb and cannot replace \"but also\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "文末副詞であり、not only の相棒として名詞句同士を接続できません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "rather than",
          "explain": "Wrong: \"Rather than\" contrasts a preference instead of adding a second benefit after \"not only\".",
          "jaExplain": "誤り: rather than（〜ではなく）は選択の対比であり、not only の追加構造と矛盾します。",
          "explainMarks": [
            [
              "\"Rather than\" contrasts a preference instead of adding a second benefit",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択の対比であり、not only の追加構造と矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "along with",
          "explain": "Wrong: Preposition \"along with\" does not pair with the correlative opener \"not only\".",
          "jaExplain": "誤り: 前置詞句 along with は相関接続詞 not only の対応語になりません。",
          "explainMarks": [
            [
              "Preposition \"along with\" does not pair with the correlative opener \"not only\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "相関接続詞 not only の対応語になりません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q116",
      "family": "f05-p5-116-demonstrative-that-of",
      "number": 116,
      "part": 5,
      "sentence": "Ms. Sofia Mendoza noted that the occupancy rate at the downtown hotel now surpasses ------- of the airport property by twelve percentage points.",
      "correctKey": "B",
      "skill": "part5.pronoun.comparative-demonstrative-that-of",
      "skillTag": "Comparative Demonstrative (that of)",
      "jaSkillTag": "比較対象の指示代名詞 (that of)",
      "patternId": "p5.demonstrative-those",
      "evidence": "the occupancy rate ... surpasses ------- of the airport property",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Reporting Clause",
          "jaLabel": "伝達節",
          "text": "Ms. Sofia Mendoza noted that"
        },
        {
          "role": "subject",
          "label": "Singular Antecedent",
          "jaLabel": "単数の比較元名詞",
          "text": "the occupancy rate at the downtown hotel"
        },
        {
          "role": "verb",
          "label": "Comparative Verb",
          "jaLabel": "比較動詞",
          "text": "now surpasses"
        },
        {
          "role": "blank",
          "label": "Demonstrative Slot",
          "jaLabel": "指示代名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Parallel Qualifier",
          "jaLabel": "比較先の修飾句",
          "text": "of the airport property by twelve percentage points."
        }
      ],
      "l1Trap": "Because \"those of\" is frequently drilled in TOEIC prep, learners grab plural \"those\" without verifying that the antecedent \"the occupancy rate\" is singular, requiring \"that of\".",
      "jaL1Trap": "比較の定番表現として those of ばかり覚えていると、複数形 those を反射的に選びがちです。受ける名詞は単数の the occupancy rate なので単数指示代名詞 that が正解です。",
      "l1TrapMarks": [
        [
          "learners grab plural \"those\"",
          "trap"
        ],
        [
          "antecedent \"the occupancy rate\" is singular, requiring \"that of\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "複数形 those を反射的に選びがちです",
          "trap"
        ],
        [
          "受ける名詞は単数の the occupancy rate なので単数指示代名詞 that が正解です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "this",
          "explain": "Wrong: \"This\" is not used in English as a comparative substitute pronoun before \"of\" to replace a previously stated noun.",
          "jaExplain": "誤り: this は比較構文で既出名詞を繰り返さずに受ける「〜のもの (of ...)」の代名詞には使えません。",
          "explainMarks": [
            [
              "\"This\" is not used in English as a comparative substitute pronoun before \"of\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "比較構文で既出名詞を繰り返さずに受ける「〜のもの (of ...)」の代名詞には使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "that",
          "explain": "Correct: Singular demonstrative \"that\" replaces \"the occupancy rate\" in the parallel comparison \"that of the airport property\".",
          "jaExplain": "正解: 単数の指示代名詞 that が the occupancy rate を受け、「空港物件の稼働率」を簡潔に対比します。",
          "explainMarks": [
            [
              "Singular demonstrative \"that\" replaces \"the occupancy rate\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数の指示代名詞 that が the occupancy rate を受け",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "those",
          "explain": "Wrong: Plural \"those\" disagrees with the singular antecedent \"the occupancy rate\".",
          "jaExplain": "誤り: 複数形 those は単数の先行名詞 the occupancy rate と数が一致しません。",
          "explainMarks": [
            [
              "Plural \"those\" disagrees with the singular antecedent \"the occupancy rate\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数の先行名詞 the occupancy rate と数が一致しません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "which",
          "explain": "Wrong: Relative pronoun \"which\" cannot replace a noun object directly after transitive verb \"surpasses\".",
          "jaExplain": "誤り: 関係代名詞 which は他動詞 surpasses の直後に置いて名詞の代わりをすることはできません。",
          "explainMarks": [
            [
              "Relative pronoun \"which\" cannot replace a noun object",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "他動詞 surpasses の直後に置いて名詞の代わりをすることはできません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q117",
      "family": "f05-p5-117-noun-clause-whoever-after-prep",
      "number": 117,
      "part": 5,
      "sentence": "Silverleaf Hospitality Group will grant priority booth placement to ------- submits a completed vendor dossier before May 10.",
      "correctKey": "D",
      "skill": "part5.noun-clause.whoever-vs-whomever",
      "skillTag": "Nominal Relative Clause (whoever vs. whomever)",
      "jaSkillTag": "複合関係代名詞の格判定 (whoever vs whomever)",
      "patternId": "p5.noun-clause-what-whether",
      "evidence": "grant priority booth placement to ------- submits",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Subject + Verb",
          "jaLabel": "主語＋動詞",
          "text": "Silverleaf Hospitality Group will grant priority booth placement"
        },
        {
          "role": "connector",
          "label": "Preposition",
          "jaLabel": "前置詞",
          "text": "to"
        },
        {
          "role": "blank",
          "label": "Clause Subject Slot",
          "jaLabel": "名詞節内の主格スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Clause Verb + Object",
          "jaLabel": "名詞節の動詞＋目的語",
          "text": "submits a completed vendor dossier before May 10."
        }
      ],
      "l1Trap": "Seeing preposition \"to\" immediately before the blank tricks learners into choosing objective \"whomever\", but the object of \"to\" is the entire noun clause, inside which the blank is the subject of \"submits\".",
      "jaL1Trap": "直前の前置詞 to に反応して目的格 whomever を選ぶのが定番の900点罠です。to の目的語は名詞節全体であり、空欄は直後の動詞 submits の主語なので主格 whoever が正解です。",
      "l1TrapMarks": [
        [
          "tricks learners into choosing objective \"whomever\"",
          "trap"
        ],
        [
          "inside which the blank is the subject of \"submits\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直前の前置詞 to に反応して目的格 whomever を選ぶのが定番の900点罠です",
          "trap"
        ],
        [
          "空欄は直後の動詞 submits の主語なので主格 whoever が正解です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "whomever",
          "explain": "Wrong: Objective \"whomever\" cannot act as the grammatical subject of the finite verb \"submits\".",
          "jaExplain": "誤り: 目的格 whomever は直後の述語動詞 submits の主語にはなれません。",
          "explainMarks": [
            [
              "Objective \"whomever\" cannot act as the grammatical subject of the finite verb \"submits\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "直後の述語動詞 submits の主語にはなれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "whichever",
          "explain": "Wrong: \"Whichever\" selects from a specified closed set of options, whereas here any person who submits qualifies.",
          "jaExplain": "誤り: whichever は限定された選択肢の中から選ぶ語であり、「提出した人は誰でも」という人物一般には不適切です。",
          "explainMarks": [
            [
              "\"Whichever\" selects from a specified closed set of options",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "限定された選択肢の中から選ぶ語であり",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "whatever",
          "explain": "Wrong: \"Whatever\" refers to things or ideas rather than a person or vendor who submits a dossier.",
          "jaExplain": "誤り: whatever はモノ・事柄を指すため、書類を提出する人物（優先配置の対象）には使えません。",
          "explainMarks": [
            [
              "\"Whatever\" refers to things or ideas rather than a person",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "モノ・事柄を指すため、書類を提出する人物（優先配置の対象）には使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "whoever",
          "explain": "Correct: Nominative \"whoever\" (= anyone who) serves as the subject of \"submits\" inside the noun clause after \"to\".",
          "jaExplain": "正解: 主格の複合関係代名詞 whoever（＝anyone who）が動詞 submits の主語となり、節全体が to の目的語になります。",
          "explainMarks": [
            [
              "Nominative \"whoever\" (= anyone who) serves as the subject of \"submits\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "主格の複合関係代名詞 whoever（＝anyone who）が動詞 submits の主語となり",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q118",
      "family": "f05-p5-118-mandative-subjunctive-obtain",
      "number": 118,
      "part": 5,
      "sentence": "Following the data privacy review, Mr. Ibrahima Ndiaye recommended that every external contractor ------- a separate encryption key each quarter.",
      "correctKey": "D",
      "skill": "part5.subjunctive.mandative-recommend-that",
      "skillTag": "Mandative Subjunctive (recommend that + Base Verb)",
      "jaSkillTag": "要求・提案 that節の動詞原形 (仮定法現在)",
      "patternId": "p5.mandative-subjunctive",
      "evidence": "recommended that every external contractor ------- a separate encryption key",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "modifier",
          "label": "Introductory Phrase",
          "jaLabel": "前置詞句",
          "text": "Following the data privacy review,"
        },
        {
          "role": "subject",
          "label": "Trigger Verb Clause",
          "jaLabel": "提案動詞節",
          "text": "Mr. Ibrahima Ndiaye recommended that"
        },
        {
          "role": "subject",
          "label": "Singular Clause Subject",
          "jaLabel": "that節の単数主語",
          "text": "every external contractor"
        },
        {
          "role": "blank",
          "label": "Base Verb Slot",
          "jaLabel": "原形動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Object + Frequency",
          "jaLabel": "目的語＋頻度",
          "text": "a separate encryption key each quarter."
        }
      ],
      "l1Trap": "Singular subject \"every external contractor\" triggers 3rd-person \"obtains\" and past main verb \"recommended\" triggers \"obtained\", but mandative \"recommend that\" requires the bare base verb \"obtain\".",
      "jaL1Trap": "単数主語 every external contractor から obtains、過去形 recommended の時制一致から obtained を選びがちですが、提案動詞 recommend that の節内では (should) 省略の動詞原形 obtain が必須です。",
      "l1TrapMarks": [
        [
          "triggers 3rd-person \"obtains\" and past main verb \"recommended\" triggers \"obtained\"",
          "trap"
        ],
        [
          "mandative \"recommend that\" requires the bare base verb \"obtain\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "obtains、過去形 recommended の時制一致から obtained を選びがちですが",
          "trap"
        ],
        [
          "提案動詞 recommend that の節内では (should) 省略の動詞原形 obtain が必須です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "obtains",
          "explain": "Wrong: Inflected present \"obtains\" violates the mandative subjunctive base-verb rule after \"recommended that\".",
          "jaExplain": "誤り: 三単現 obtains は提案動詞 recommended that 節内の仮定法現在（動詞原形）ルールに反します。",
          "explainMarks": [
            [
              "violates the mandative subjunctive base-verb rule after \"recommended that\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "仮定法現在（動詞原形）ルールに反します",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "obtained",
          "explain": "Wrong: Past tense \"obtained\" reports a past fact rather than a recommendation about required future action.",
          "jaExplain": "誤り: 過去形 obtained は時制一致の罠であり、これからの措置を勧告する仮定法現在には使えません。",
          "explainMarks": [
            [
              "reports a past fact rather than a recommendation",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "時制一致の罠であり、これからの措置を勧告する仮定法現在には使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "obtaining",
          "explain": "Wrong: Present participle \"obtaining\" cannot serve as the finite verb inside the \"that\" clause.",
          "jaExplain": "誤り: 現在分詞 obtaining は that 節の述語動詞になれません。",
          "explainMarks": [
            [
              "Present participle \"obtaining\" cannot serve as the finite verb",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "that 節の述語動詞になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "obtain",
          "explain": "Correct: Mandative subjunctive base verb \"obtain\" follows \"recommended that + subject\" regardless of tense or number.",
          "jaExplain": "正解: 主節の時制や主語の単複に関わらず、recommended that 節では仮定法現在の動詞原形 obtain を用います。",
          "explainMarks": [
            [
              "Mandative subjunctive base verb \"obtain\" follows \"recommended that + subject\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "recommended that 節では仮定法現在の動詞原形 obtain を用います",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q119",
      "family": "f05-p5-119-inverted-conditional-had",
      "number": 119,
      "part": 5,
      "sentence": "------- the Harborview Botanical Conservatory received the municipal grant earlier, the glasshouse restoration would have finished before winter.",
      "correctKey": "C",
      "skill": "part5.conditional.inverted-past-perfect-had",
      "skillTag": "Inverted Conditional (Had + S + p.p.)",
      "jaSkillTag": "仮定法過去完了の倒置 (Had + S + 過去分詞)",
      "patternId": "p5.inverted-conditional",
      "evidence": "------- the Harborview Botanical Conservatory received ... would have finished",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "blank",
          "label": "Inverted Auxiliary Slot",
          "jaLabel": "倒置助動詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Condition Subject",
          "jaLabel": "条件節の主語",
          "text": "the Harborview Botanical Conservatory"
        },
        {
          "role": "verb",
          "label": "Past Participle",
          "jaLabel": "過去分詞",
          "text": "received the municipal grant earlier,"
        },
        {
          "role": "subject",
          "label": "Main Clause Result",
          "jaLabel": "主節の帰結 (仮定法過去完了)",
          "text": "the glasshouse restoration would have finished before winter."
        }
      ],
      "l1Trap": "Without \"If\" at the start of the sentence, learners fail to recognize inverted conditional syntax and pick \"Should\" (future) or \"Were\" (present/to-infinitive) instead of matching \"received\" + \"would have finished\" with \"Had\".",
      "jaL1Trap": "文頭に If がないため倒置構文に気づかず、Should や Were を選びがちです。過去分詞 received と主節の would have finished から仮定法過去完了の倒置 Had（＝If ... had）が確定します。",
      "l1TrapMarks": [
        [
          "pick \"Should\" (future) or \"Were\" (present/to-infinitive)",
          "trap"
        ],
        [
          "matching \"received\" + \"would have finished\" with \"Had\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "倒置構文に気づかず、Should や Were を選びがちです",
          "trap"
        ],
        [
          "過去分詞 received と主節の would have finished から仮定法過去完了の倒置 Had（＝If ... had）が確定します",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "Should",
          "explain": "Wrong: Inverted \"Should\" requires a bare base verb (\"receive\") and expresses a possible future condition.",
          "jaExplain": "誤り: 倒置の Should は後ろに動詞原形 receive を取り、未来の可能性を表すため過去分詞 received と合いません。",
          "explainMarks": [
            [
              "Inverted \"Should\" requires a bare base verb (\"receive\")",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "後ろに動詞原形 receive を取り",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Were",
          "explain": "Wrong: Inverted \"Were\" pairs with an infinitive (\"to receive\") or adjective, not active past participle \"received\".",
          "jaExplain": "誤り: 倒置の Were は後ろに to 不定詞や形容詞を取り、能動の過去分詞 received を続けては使えません。",
          "explainMarks": [
            [
              "pairs with an infinitive (\"to receive\") or adjective, not active past participle \"received\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動の過去分詞 received を続けては使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Had",
          "explain": "Correct: \"Had + subject + received\" is the formal inverted equivalent of \"If ... had received\", matching \"would have finished\".",
          "jaExplain": "正解: If が省略された仮定法過去完了の倒置 Had（＝If ... had received）が、主節の would have finished と完全に呼応します。",
          "explainMarks": [
            [
              "\"Had + subject + received\" is the formal inverted equivalent of \"If ... had received\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "仮定法過去完了の倒置 Had（＝If ... had received）が、主節の would have finished と完全に呼応します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Unless",
          "explain": "Wrong: Conjunction \"Unless\" would make \"received\" simple past tense, failing to match past-counterfactual \"would have finished\" and inverting the intended logic.",
          "jaExplain": "誤り: 接続詞 Unless では「受け取らない限り」と意味が逆転し、さらに仮定法過去完了の時制とも不整合です。",
          "explainMarks": [
            [
              "failing to match past-counterfactual \"would have finished\" and inverting the intended logic",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "意味が逆転し、さらに仮定法過去完了の時制とも不整合です",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q120",
      "family": "f05-p5-120-negative-inversion-seldom-has",
      "number": 120,
      "part": 5,
      "sentence": "Seldom ------- a mid-year pricing revision generated such strong client retention as the tiered plan overseen by Ms. Ingrid Olsen.",
      "correctKey": "A",
      "skill": "part5.inversion.negative-adverb-seldom-has",
      "skillTag": "Negative Adverb Inversion (Seldom has + S + p.p.)",
      "jaSkillTag": "否定副詞の文頭倒置 (Seldom has + S + 過去分詞)",
      "patternId": "p5.negative-inversion-cleft",
      "evidence": "Seldom ------- a mid-year pricing revision generated such strong client retention",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "modifier",
          "label": "Negative Adverb Fronted",
          "jaLabel": "文頭否定副詞",
          "text": "Seldom"
        },
        {
          "role": "blank",
          "label": "Inverted Auxiliary Slot",
          "jaLabel": "倒置助動詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Singular Subject",
          "jaLabel": "単数主語",
          "text": "a mid-year pricing revision"
        },
        {
          "role": "verb",
          "label": "Past Participle + Object",
          "jaLabel": "過去分詞＋目的語",
          "text": "generated such strong client retention"
        },
        {
          "role": "modifier",
          "label": "Comparison Clause",
          "jaLabel": "比較修飾句",
          "text": "as the tiered plan overseen by Ms. Ingrid Olsen."
        }
      ],
      "l1Trap": "Learners recognize inversion after \"Seldom\" and automatically choose \"did\", overlooking past participle \"generated\" (not base \"generate\") and direct object \"such strong client retention\" (ruling out passive \"was\").",
      "jaL1Trap": "文頭の Seldom で倒置と気づいても反射的に did を選びがちですが、後半の動詞が原形ではなく過去分詞 generated で直後に目的語があるため、能動の現在完了を作る単数助動詞 has が唯一の正解です。",
      "l1TrapMarks": [
        [
          "automatically choose \"did\"",
          "trap"
        ],
        [
          "overlooking past participle \"generated\" (not base \"generate\") and direct object",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "反射的に did を選びがちですが",
          "trap"
        ],
        [
          "過去分詞 generated で直後に目的語があるため、能動の現在完了を作る単数助動詞 has が唯一の正解です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "has",
          "explain": "Correct: Singular auxiliary \"has\" inverts before singular subject \"a mid-year pricing revision\" and pairs actively with \"generated\".",
          "jaExplain": "正解: 単数主語 a mid-year pricing revision の前に倒置された助動詞 has が、能動の過去分詞 generated と正しく結びつきます。",
          "explainMarks": [
            [
              "Singular auxiliary \"has\" inverts before singular subject \"a mid-year pricing revision\" and pairs actively with \"generated\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "倒置された助動詞 has が、能動の過去分詞 generated と正しく結びつきます",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "did",
          "explain": "Wrong: Auxiliary \"did\" requires the base verb \"generate\", not the past participle \"generated\".",
          "jaExplain": "誤り: 助動詞 did の後ろには動詞原形 generate が必要であり、過去分詞 generated とは組み合わせられません。",
          "explainMarks": [
            [
              "Auxiliary \"did\" requires the base verb \"generate\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 generate が必要であり、過去分詞 generated とは組み合わせられません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "was",
          "explain": "Wrong: \"Was ... generated\" forms passive voice, which cannot govern the direct object \"such strong client retention\".",
          "jaExplain": "誤り: was ... generated は受動態となり、直後の目的語 such strong client retention を取れません。",
          "explainMarks": [
            [
              "forms passive voice, which cannot govern the direct object",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "受動態となり、直後の目的語 such strong client retention を取れません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "have",
          "explain": "Wrong: Plural auxiliary \"have\" disagrees with the singular subject \"a mid-year pricing revision\".",
          "jaExplain": "誤り: 複数助動詞 have は単数主語 a mid-year pricing revision と数が一致しません。",
          "explainMarks": [
            [
              "Plural auxiliary \"have\" disagrees with the singular subject",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数主語 a mid-year pricing revision と数が一致しません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q121",
      "family": "f05-p5-121-comparative-intensifier-far",
      "number": 121,
      "part": 5,
      "sentence": "The composite hull developed by Crestline Marine Engineering proved ------- more resistant to saltwater corrosion than conventional aluminum.",
      "correctKey": "B",
      "skill": "part5.comparative.intensifier-far-more",
      "skillTag": "Comparative Intensifier (far more)",
      "jaSkillTag": "比較級の強調副詞 (far more)",
      "patternId": "p5.comparative-superlative",
      "evidence": "proved ------- more resistant ... than conventional aluminum",
      "remedialLessonId": "r5-clause-skeleton",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The composite hull developed by Crestline Marine Engineering"
        },
        {
          "role": "verb",
          "label": "Linking Verb",
          "jaLabel": "連結動詞",
          "text": "proved"
        },
        {
          "role": "blank",
          "label": "Comparative Intensifier",
          "jaLabel": "比較級強調スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Comparative Complement",
          "jaLabel": "比較級補語",
          "text": "more resistant to saltwater corrosion"
        },
        {
          "role": "modifier",
          "label": "Comparison Target",
          "jaLabel": "比較対象",
          "text": "than conventional aluminum."
        }
      ],
      "l1Trap": "Japanese learners often translate \"much stronger\" with \"very more\", overlooking that \"very\" and \"quite\" modify positive adjectives, whereas comparatives require \"far\", \"much\", \"even\", or \"significantly\".",
      "jaL1Trap": "日本語の「ずっと〜」に very や quite を当ててしまいがちですが、比較級 more resistant を強調できるのは far / much / even / significantly などの比較級専用強調語だけです。",
      "l1TrapMarks": [
        [
          "translate \"much stronger\" with \"very more\"",
          "trap"
        ],
        [
          "comparatives require \"far\", \"much\", \"even\", or \"significantly\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "very や quite を当ててしまいがちですが",
          "trap"
        ],
        [
          "比較級 more resistant を強調できるのは far / much / even / significantly などの比較級専用強調語だけです",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "very",
          "explain": "Wrong: Degree adverb \"very\" modifies positive adjectives (\"very resistant\"), not comparative \"more resistant\".",
          "jaExplain": "誤り: very は原級形容詞（very resistant）の強調専用であり、比較級 more resistant の前には置けません。",
          "explainMarks": [
            [
              "modifies positive adjectives (\"very resistant\"), not comparative \"more resistant\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "比較級 more resistant の前には置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "far",
          "explain": "Correct: Comparative intensifier \"far\" idiomatically modifies \"more resistant\" to mean considerably more resistant.",
          "jaExplain": "正解: 比較級強調副詞 far が「はるかに耐性が高い (far more resistant)」を正しく作ります。",
          "explainMarks": [
            [
              "Comparative intensifier \"far\" idiomatically modifies \"more resistant\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "比較級強調副詞 far が「はるかに耐性が高い (far more resistant)」を正しく作ります",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "quite",
          "explain": "Wrong: \"Quite\" intensifies base adjectives and does not pair directly with standard comparative \"more resistant\".",
          "jaExplain": "誤り: quite は原級形容詞を修飾する副詞で、more resistant の比較級強調には使いません。",
          "explainMarks": [
            [
              "does not pair directly with standard comparative \"more resistant\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "more resistant の比較級強調には使いません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "deeply",
          "explain": "Wrong: \"Deeply\" collocates with emotional or abstract states (\"deeply concerned\"), not comparative \"more resistant\".",
          "jaExplain": "誤り: deeply は感情や抽象状態と結びつく副詞であり、比較級 more resistant を強調できません。",
          "explainMarks": [
            [
              "collocates with emotional or abstract states",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "比較級 more resistant を強調できません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q122",
      "family": "f05-p5-122-anti-passive-consists-of",
      "number": 122,
      "part": 5,
      "sentence": "According to Mr. Derek Porter's technical brief, the updated warranty package ------- of preventive diagnostics and on-site parts replacement.",
      "correctKey": "C",
      "skill": "part5.verb.anti-passive-consist-of",
      "skillTag": "Anti-Passive Intransitive Verb (consist of)",
      "jaSkillTag": "受動態禁止の自動詞 (consist of)",
      "patternId": "p5.uncountable-ergative-l1",
      "evidence": "the updated warranty package ------- of preventive diagnostics",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Source Phrase",
          "jaLabel": "出典句",
          "text": "According to Mr. Derek Porter's technical brief,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the updated warranty package"
        },
        {
          "role": "blank",
          "label": "Active Stative Verb Slot",
          "jaLabel": "能動状態動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Prepositional Complement",
          "jaLabel": "前置詞ofの目的語",
          "text": "of preventive diagnostics and on-site parts replacement."
        }
      ],
      "l1Trap": "Because Japanese renders \"consist of\" passively as \"〜で構成されている\", learners frequently pick ungrammatical \"is consisted of\" or progressive \"is consisting of\" instead of active simple present \"consists of\".",
      "jaL1Trap": "日本語の「〜で構成されている」に引きずられて is consisted of と受動態にするのが日本人学習者の最頻出ミスです。consist of は自動詞かつ状態動詞なので受動態も進行形も不可で、能動の現在形 now consists が正解です。",
      "l1TrapMarks": [
        [
          "frequently pick ungrammatical \"is consisted of\" or progressive \"is consisting of\"",
          "trap"
        ],
        [
          "active simple present \"consists of\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "is consisted of と受動態にするのが日本人学習者の最頻出ミスです",
          "trap"
        ],
        [
          "consist of は自動詞かつ状態動詞なので受動態も進行形も不可で、能動の現在形 now consists が正解です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "is consisted",
          "explain": "Wrong: Intransitive \"consist of\" can never appear in passive voice; use active \"consists of\" (or passive \"is composed of\").",
          "jaExplain": "誤り: 自動詞 consist of は受動態にできません（受動態で言うなら is composed of を使います）。",
          "explainMarks": [
            [
              "Intransitive \"consist of\" can never appear in passive voice",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "自動詞 consist of は受動態にできません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "was consisted",
          "explain": "Wrong: Past passive \"was consisted\" is ungrammatical because \"consist\" is strictly intransitive.",
          "jaExplain": "誤り: 過去受動態 was consisted も同様に非文です。自動詞 consist は受動形を取りません。",
          "explainMarks": [
            [
              "\"was consisted\" is ungrammatical because \"consist\" is strictly intransitive",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "自動詞 consist は受動形を取りません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "now consists",
          "explain": "Correct: Active simple present \"now consists\" pairs cleanly with \"of\" to state the package's current components.",
          "jaExplain": "正解: 能動の現在形 now consists が前置詞 of と結びつき、「現在〜から構成されている」を正しく表します。",
          "explainMarks": [
            [
              "Active simple present \"now consists\" pairs cleanly with \"of\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動の現在形 now consists が前置詞 of と結びつき",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "is consisting",
          "explain": "Wrong: Stative verb \"consist of\" does not normally take the progressive aspect \"is consisting\".",
          "jaExplain": "誤り: 状態動詞 consist of は原則として進行形 is consisting にしません。",
          "explainMarks": [
            [
              "Stative verb \"consist of\" does not normally take the progressive aspect",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "状態動詞 consist of は原則として進行形 is consisting にしません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q123",
      "family": "f05-p5-123-gerund-dedicated-to-minimizing",
      "number": 123,
      "part": 5,
      "sentence": "Sunvale Microelectronics Corp. remains fully dedicated to ------- cleanroom water consumption across its fabrication plants.",
      "correctKey": "A",
      "skill": "part5.gerund.preposition-to-ing-dedicated",
      "skillTag": "Gerund After Preposition to (dedicated to -ing)",
      "jaSkillTag": "前置詞toの後ろの動名詞 (dedicated to -ing)",
      "patternId": "p5.gerund-vs-infinitive",
      "evidence": "dedicated to ------- cleanroom water consumption",
      "remedialLessonId": "r5-verbs-participles",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Sunvale Microelectronics Corp."
        },
        {
          "role": "verb",
          "label": "Verb + Adjective + Preposition",
          "jaLabel": "動詞＋形容詞＋前置詞to",
          "text": "remains fully dedicated to"
        },
        {
          "role": "blank",
          "label": "Gerund Slot",
          "jaLabel": "動名詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Gerund Object",
          "jaLabel": "動名詞の目的語",
          "text": "cleanroom water consumption"
        },
        {
          "role": "modifier",
          "label": "Scope Phrase",
          "jaLabel": "範囲句",
          "text": "across its fabrication plants."
        }
      ],
      "l1Trap": "Seeing \"to\" immediately before the blank triggers the infinitive reflex \"to minimize\", overlooking that \"to\" in \"dedicated to\" (like \"committed to\" and \"look forward to\") is a preposition requiring a gerund.",
      "jaL1Trap": "空欄直前の to を見て不定詞 to minimize を反射的に選びがちですが、be dedicated to（〜に専念している）の to は前置詞なので直後に動名詞 minimizing が来ます。",
      "l1TrapMarks": [
        [
          "triggers the infinitive reflex \"to minimize\"",
          "trap"
        ],
        [
          "\"to\" in \"dedicated to\" (like \"committed to\" and \"look forward to\") is a preposition requiring a gerund",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "不定詞 to minimize を反射的に選びがちですが",
          "trap"
        ],
        [
          "be dedicated to（〜に専念している）の to は前置詞なので直後に動名詞 minimizing が来ます",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "minimizing",
          "explain": "Correct: Gerund \"minimizing\" serves as the object of preposition \"to\" and takes direct object \"cleanroom water consumption\".",
          "jaExplain": "正解: 前置詞 to の目的語かつ後ろの名詞句を目的語に取れる動名詞 minimizing が正解です。",
          "explainMarks": [
            [
              "Gerund \"minimizing\" serves as the object of preposition \"to\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 to の目的語かつ後ろの名詞句を目的語に取れる動名詞 minimizing が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "minimize",
          "explain": "Wrong: Base verb \"minimize\" treats \"to\" as an infinitive marker rather than the preposition in \"dedicated to\".",
          "jaExplain": "誤り: 動詞原形 minimize は dedicated to の to を不定詞と誤認する典型的な罠です。",
          "explainMarks": [
            [
              "treats \"to\" as an infinitive marker rather than the preposition in \"dedicated to\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "dedicated to の to を不定詞と誤認する典型的な罠です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "minimal",
          "explain": "Wrong: Adjective \"minimal\" changes the meaning illogically to \"dedicated to minimal consumption\" rather than actively reducing consumption.",
          "jaExplain": "誤り: 形容詞 minimal では「最小限の水消費に専念する」という不自然なコロケーションになり、削減努力を表せません。",
          "explainMarks": [
            [
              "changes the meaning illogically to \"dedicated to minimal consumption\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "不自然なコロケーションになり、削減努力を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "minimum",
          "explain": "Wrong: \"Minimum\" means the lowest allowable limit and does not express the action of reducing water usage.",
          "jaExplain": "誤り: minimum は「下限値」を意味し、消費量を減らす取り組みを表す dedicated to の目的語に合いません。",
          "explainMarks": [
            [
              "does not express the action of reducing water usage",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "消費量を減らす取り組みを表す dedicated to の目的語に合いません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q124",
      "family": "f05-p5-124-confusable-economical",
      "number": 124,
      "part": 5,
      "sentence": "Ms. Hannah Quick recommended switching to LED warehouse lighting because the fixtures are far more ------- to operate over a five-year cycle.",
      "correctKey": "D",
      "skill": "part5.confusable.economic-vs-economical",
      "skillTag": "Confusable Pair (economic vs. economical)",
      "jaSkillTag": "形態類似語 (economic vs economical)",
      "patternId": "p5.confusable-adv-adj",
      "evidence": "the fixtures are far more ------- to operate over a five-year cycle",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Main Clause",
          "jaLabel": "主節",
          "text": "Ms. Hannah Quick recommended switching to LED warehouse lighting"
        },
        {
          "role": "connector",
          "label": "Reason Clause",
          "jaLabel": "理由の従属節",
          "text": "because the fixtures are far more"
        },
        {
          "role": "blank",
          "label": "Predicate Adjective Slot",
          "jaLabel": "補語形容詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Infinitive + Duration",
          "jaLabel": "不定詞＋期間",
          "text": "to operate over a five-year cycle."
        }
      ],
      "l1Trap": "Japanese \"keizaiteki\" covers both \"economic\" (relating to the economy) and \"economical\" (cost-saving, thrifty), causing learners to pick \"economic\" for low operating cost.",
      "jaL1Trap": "日本語の「経済的」が両語をカバーするため economic を選びがちですが、economic は「経済上の」、コスト節約の「経済的・割安な」は economical です。",
      "l1TrapMarks": [
        [
          "\"economical\" (cost-saving, thrifty)",
          "cue"
        ],
        [
          "causing learners to pick \"economic\" for low operating cost",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "economic を選びがちですが",
          "trap"
        ],
        [
          "コスト節約の「経済的・割安な」は economical です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "economy",
          "explain": "Wrong: Noun \"economy\" cannot stand in the comparative predicate adjective slot after \"are far more\".",
          "jaExplain": "誤り: 名詞 economy は are far more の後ろの比較級形容詞補語に入れません。",
          "explainMarks": [
            [
              "Noun \"economy\" cannot stand in the comparative predicate adjective slot",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "比較級形容詞補語に入れません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "economic",
          "explain": "Wrong: \"Economic\" relates to macroeconomics or trade (\"economic growth\"), not cost-efficient equipment operation.",
          "jaExplain": "誤り: economic は「経済に関する（経済成長など）」を意味し、運用コストの節約を表す形容詞ではありません。",
          "explainMarks": [
            [
              "\"Economic\" relates to macroeconomics or trade",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「経済に関する（経済成長など）」を意味し、運用コストの節約を表す形容詞ではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "economically",
          "explain": "Wrong: Adverb \"economically\" cannot serve as the predicate adjective complement after linking verb \"are\".",
          "jaExplain": "誤り: 副詞 economically は be 動詞 are の後ろの補語形容詞スロットに置けません。",
          "explainMarks": [
            [
              "Adverb \"economically\" cannot serve as the predicate adjective complement",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "be 動詞 are の後ろの補語形容詞スロットに置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "economical",
          "explain": "Correct: Adjective \"economical\" (= cost-effective, inexpensive to run) fits \"far more economical to operate\".",
          "jaExplain": "正解: 「経済的な・コスト効率の高い」を意味する形容詞 economical が運用費削減の文脈に完全一致します。",
          "explainMarks": [
            [
              "Adjective \"economical\" (= cost-effective, inexpensive to run) fits",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「経済的な・コスト効率の高い」を意味する形容詞 economical が運用費削減の文脈に完全一致します",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q125",
      "family": "f05-p5-125-deadline-prep-by",
      "number": 125,
      "part": 5,
      "sentence": "All calibration requests for Birchwood Precision Instruments must be logged in the service portal ------- 5:00 P.M. on Thursday to qualify for next-day turnaround.",
      "correctKey": "B",
      "skill": "part5.preposition.deadline-by-vs-until",
      "skillTag": "Deadline Preposition (by vs. until)",
      "jaSkillTag": "期限の前置詞 (by vs until の区別)",
      "patternId": "p5.deadline-time-preps",
      "evidence": "must be logged in the service portal ------- 5:00 P.M. on Thursday",
      "remedialLessonId": "r5-prep-conj-matrix",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "All calibration requests for Birchwood Precision Instruments"
        },
        {
          "role": "verb",
          "label": "Completion Action",
          "jaLabel": "完了動作",
          "text": "must be logged in the service portal"
        },
        {
          "role": "blank",
          "label": "Deadline Preposition",
          "jaLabel": "期限前置詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cutoff Time + Purpose",
          "jaLabel": "締切時刻＋目的",
          "text": "5:00 P.M. on Thursday to qualify for next-day turnaround."
        }
      ],
      "l1Trap": "Japanese learners confuse \"until\" (continuous state up to a point: 〜までずっと) with \"by\" (single completion deadline: 〜までに) when a clock cutoff like \"5:00 P.M.\" follows.",
      "jaL1Trap": "日本語の「〜まで」に引きずられて until を選びがちですが、ポータルへの登録完了という1回限りの締切期限（〜までに）には by を使い、継続状態を表す until は使えません。",
      "l1TrapMarks": [
        [
          "confuse \"until\" (continuous state up to a point: 〜までずっと)",
          "trap"
        ],
        [
          "\"by\" (single completion deadline: 〜までに)",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "日本語の「〜まで」に引きずられて until を選びがちですが",
          "trap"
        ],
        [
          "1回限りの締切期限（〜までに）には by を使い",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "until",
          "explain": "Wrong: \"Until\" marks an uninterrupted state or continuous activity up to 5:00 P.M., not a submission cutoff.",
          "jaExplain": "誤り: until は「5時までずっと継続する」状態に使い、1回の登録締切には使えません。",
          "explainMarks": [
            [
              "\"Until\" marks an uninterrupted state or continuous activity",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「5時までずっと継続する」状態に使い、1回の登録締切には使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "by",
          "explain": "Correct: \"By\" establishes a hard completion deadline (\"no later than 5:00 P.M. on Thursday\") for logging requests.",
          "jaExplain": "正解: 動作の完了期限「木曜午後5時までに」を明確に示す前置詞 by が正解です。",
          "explainMarks": [
            [
              "\"By\" establishes a hard completion deadline",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "動作の完了期限「木曜午後5時までに」を明確に示す前置詞 by が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "during",
          "explain": "Wrong: \"During\" requires a named period or event (\"during business hours\"), not a specific point in time like \"5:00 P.M.\".",
          "jaExplain": "誤り: during は期間を表す名詞と結びつき、時刻の点 5:00 P.M. の前には置けません。",
          "explainMarks": [
            [
              "requires a named period or event",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "時刻の点 5:00 P.M. の前には置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "within",
          "explain": "Wrong: \"Within\" requires a measurable duration (\"within 24 hours\"), not a clock timestamp.",
          "jaExplain": "誤り: within は「24時間以内」のような長さ（期間）を伴うため、特定時刻 5:00 P.M. は取れません。",
          "explainMarks": [
            [
              "requires a measurable duration (\"within 24 hours\"), not a clock timestamp",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "特定時刻 5:00 P.M. は取れません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q126",
      "family": "f05-p5-126-vocab-verb-expedite",
      "number": 126,
      "part": 5,
      "sentence": "To avoid delaying the clinical trial launch, Mr. Arthur Lambert asked the customs broker to ------- inspection of the air-freighted samples.",
      "correctKey": "B",
      "skill": "part5.vocabulary.business-verb-expedite",
      "skillTag": "Business Verb (expedite)",
      "jaSkillTag": "頻出ビジネス動詞 (expedite)",
      "patternId": "p5.vocab-business-verb",
      "evidence": "To avoid delaying ... asked the customs broker to ------- inspection",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "modifier",
          "label": "Purpose Infinitive",
          "jaLabel": "目的の不定詞句",
          "text": "To avoid delaying the clinical trial launch,"
        },
        {
          "role": "subject",
          "label": "Subject + Verb",
          "jaLabel": "主語＋動詞",
          "text": "Mr. Arthur Lambert asked the customs broker"
        },
        {
          "role": "blank",
          "label": "Transitive Verb Slot",
          "jaLabel": "他動詞語彙スロット",
          "text": "to -------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "inspection of the air-freighted samples."
        }
      ],
      "l1Trap": "Learners unfamiliar with \"expedite\" (= speed up an administrative process) often guess \"disperse\" or \"detain\" because both sound formal in logistics contexts.",
      "jaL1Trap": "手続きを迅速化する意味の expedite を知らないと、物流文脈でフォーマルに響く disperse（分散させる）や detain（留め置く）を誤選しがちです。冒頭の To avoid delaying が「検査を早める」の決定的な手掛かりです。",
      "l1TrapMarks": [
        [
          "\"expedite\" (= speed up an administrative process)",
          "cue"
        ],
        [
          "guess \"disperse\" or \"detain\" because both sound formal",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "disperse（分散させる）や detain（留め置く）を誤選しがちです",
          "trap"
        ],
        [
          "冒頭の To avoid delaying が「検査を早める」の決定的な手掛かりです",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "disperse",
          "explain": "Wrong: \"Disperse\" means to scatter over a wide area, which does not fit speeding up a customs inspection.",
          "jaExplain": "誤り: disperse は「散らす・分散させる」を意味し、検査を早める文脈に合いません。",
          "explainMarks": [
            [
              "\"Disperse\" means to scatter over a wide area",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「散らす・分散させる」を意味し",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "expedite",
          "explain": "Correct: \"Expedite\" (= accelerate processing) directly supports \"To avoid delaying the clinical trial launch\".",
          "jaExplain": "正解: 「（手続き・検査などを）迅速化する」を意味する expedite が遅延回避の目的にぴったり一致します。",
          "explainMarks": [
            [
              "\"Expedite\" (= accelerate processing) directly supports \"To avoid delaying the clinical trial launch\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（手続き・検査などを）迅速化する」を意味する expedite が遅延回避の目的にぴったり一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "concede",
          "explain": "Wrong: \"Concede\" means to admit defeat or grant a point in an argument, not to speed up clearance.",
          "jaExplain": "誤り: concede は「（敗北や事実を）認める・譲歩する」であり、通関検査の目的語に合いません。",
          "explainMarks": [
            [
              "\"Concede\" means to admit defeat or grant a point",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（敗北や事実を）認める・譲歩する」であり",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "detain",
          "explain": "Wrong: \"Detain\" means to hold back or delay, directly contradicting \"To avoid delaying\".",
          "jaExplain": "誤り: detain は「留め置く・遅らせる」を意味し、遅延を避けたいという目的と正反対です。",
          "explainMarks": [
            [
              "directly contradicting \"To avoid delaying\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "遅延を避けたいという目的と正反対です",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q127",
      "family": "f05-p5-127-vocab-noun-discrepancy",
      "number": 127,
      "part": 5,
      "sentence": "Auditors at Clearwater Actuarial Consulting flagged a minor ------- between the payroll ledger and the quarterly tax filing.",
      "correctKey": "C",
      "skill": "part5.vocabulary.business-noun-discrepancy",
      "skillTag": "Business Noun (discrepancy)",
      "jaSkillTag": "頻出ビジネス名詞 (discrepancy)",
      "patternId": "p5.vocab-business-noun",
      "evidence": "Auditors ... flagged a minor ------- between the payroll ledger and the quarterly tax filing",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Auditors at Clearwater Actuarial Consulting"
        },
        {
          "role": "verb",
          "label": "Main Verb",
          "jaLabel": "動詞",
          "text": "flagged"
        },
        {
          "role": "blank",
          "label": "Noun Vocabulary Slot",
          "jaLabel": "名詞語彙スロット",
          "text": "a minor -------"
        },
        {
          "role": "modifier",
          "label": "Comparison Pair",
          "jaLabel": "照合対象の2文書",
          "text": "between the payroll ledger and the quarterly tax filing."
        }
      ],
      "l1Trap": "All four choices are high-frequency TOEIC business nouns, so learners who skim past \"flagged ... between A and B\" miss the exact audit collocation \"discrepancy between two financial records\".",
      "jaL1Trap": "4語とも TOEIC 頻出のビジネス名詞ですが、Auditors flagged（監査人が指摘した）＋ between A and B（2つの帳票間の不一致）の定型コロケーションに合うのは discrepancy（食い違い・差異）だけです。",
      "l1TrapMarks": [
        [
          "learners who skim past \"flagged ... between A and B\"",
          "trap"
        ],
        [
          "exact audit collocation \"discrepancy between two financial records\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "4語とも TOEIC 頻出のビジネス名詞ですが",
          "trap"
        ],
        [
          "between A and B（2つの帳票間の不一致）の定型コロケーションに合うのは discrepancy（食い違い・差異）だけです",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "amenity",
          "explain": "Wrong: \"Amenity\" refers to a comfort or facility feature (such as a lounge or gym), unrelated to accounting records.",
          "jaExplain": "誤り: amenity はホテルや建物の快適設備を指し、帳簿の監査とは無関係です。",
          "explainMarks": [
            [
              "\"Amenity\" refers to a comfort or facility feature",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "ホテルや建物の快適設備を指し、帳簿の監査とは無関係です",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "itinerary",
          "explain": "Wrong: \"Itinerary\" is a travel schedule and cannot exist between a payroll ledger and a tax filing.",
          "jaExplain": "誤り: itinerary は旅行日程表を意味し、給与台帳と税務申告の間にある差異を表せません。",
          "explainMarks": [
            [
              "\"Itinerary\" is a travel schedule",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "旅行日程表を意味し",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "discrepancy",
          "explain": "Correct: \"Discrepancy\" (= unexplained mismatch or difference) collocates naturally with \"Auditors flagged ... between\".",
          "jaExplain": "正解: 「（数値・記録間の）食い違い・不一致」を表す discrepancy が監査の文脈と完璧に噛み合います。",
          "explainMarks": [
            [
              "\"Discrepancy\" (= unexplained mismatch or difference) collocates naturally",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（数値・記録間の）食い違い・不一致」を表す discrepancy が監査の文脈と完璧に噛み合います",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "incentive",
          "explain": "Wrong: \"Incentive\" means a financial motivator or bonus, which auditors do not flag as a gap between ledgers.",
          "jaExplain": "誤り: incentive は報奨金・動機付けを意味し、台帳間の不整合を指す語ではありません。",
          "explainMarks": [
            [
              "\"Incentive\" means a financial motivator or bonus",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "報奨金・動機付けを意味し",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q128",
      "family": "f05-p5-128-vocab-adj-tentative",
      "number": 128,
      "part": 5,
      "sentence": "Ms. Elena Morales emphasized that the proposed October trade-show budget remains ------- until the board confirms regional travel ceilings.",
      "correctKey": "D",
      "skill": "part5.vocabulary.business-adj-tentative",
      "skillTag": "Business Adjective (tentative)",
      "jaSkillTag": "頻出ビジネス形容詞 (tentative)",
      "patternId": "p5.vocab-business-adj",
      "evidence": "proposed October trade-show budget remains ------- until the board confirms",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Reporting Clause",
          "jaLabel": "伝達節",
          "text": "Ms. Elena Morales emphasized that"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the proposed October trade-show budget"
        },
        {
          "role": "verb",
          "label": "Linking Verb",
          "jaLabel": "連結動詞",
          "text": "remains"
        },
        {
          "role": "blank",
          "label": "Adjective Vocabulary Slot",
          "jaLabel": "形容詞語彙スロット",
          "text": "-------"
        },
        {
          "role": "connector",
          "label": "Pending Condition",
          "jaLabel": "確定待ちの条件節",
          "text": "until the board confirms regional travel ceilings."
        }
      ],
      "l1Trap": "Seeing \"board confirms\" lures learners toward governance adjective \"unanimous\", overlooking that \"proposed ... remains ... until the board confirms\" means the budget is still provisional (\"tentative\").",
      "jaL1Trap": "the board confirms（取締役会が承認する）に引かれて unanimous（満場一致の）を選びがちですが、「承認されるまではまだ仮の状態である」という文脈に合うのは tentative（暫定的な）です。",
      "l1TrapMarks": [
        [
          "lures learners toward governance adjective \"unanimous\"",
          "trap"
        ],
        [
          "\"proposed ... remains ... until the board confirms\" means the budget is still provisional (\"tentative\")",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "unanimous（満場一致の）を選びがちですが",
          "trap"
        ],
        [
          "「承認されるまではまだ仮の状態である」という文脈に合うのは tentative（暫定的な）です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "adjacent",
          "explain": "Wrong: \"Adjacent\" means physically next to something and cannot describe a budget awaiting approval.",
          "jaExplain": "誤り: adjacent は「隣接した」という空間的な位置を表し、予算案の状態には使えません。",
          "explainMarks": [
            [
              "\"Adjacent\" means physically next to something",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「隣接した」という空間的な位置を表し",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "consecutive",
          "explain": "Wrong: \"Consecutive\" means following one after another without interruption, usually modifying plural time units.",
          "jaExplain": "誤り: consecutive は「連続した」を意味し、単一の予算案が承認待ちである状況に合いません。",
          "explainMarks": [
            [
              "\"Consecutive\" means following one after another without interruption",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「連続した」を意味し",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "unanimous",
          "explain": "Wrong: \"Unanimous\" describes complete agreement among voters, clashing with a budget not yet confirmed by the board.",
          "jaExplain": "誤り: unanimous は「満場一致の」を意味し、取締役会による確認前の未確定予算とは矛盾します。",
          "explainMarks": [
            [
              "clashing with a budget not yet confirmed by the board",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "取締役会による確認前の未確定予算とは矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "tentative",
          "explain": "Correct: \"Tentative\" (= provisional, subject to change) matches \"proposed\" and \"until the board confirms\".",
          "jaExplain": "正解: 「暫定的な・仮の」を意味する tentative が proposed（提案中の）と until the board confirms に完全一致します。",
          "explainMarks": [
            [
              "\"Tentative\" (= provisional, subject to change) matches \"proposed\" and \"until the board confirms\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「暫定的な・仮の」を意味する tentative が proposed（提案中の）と until the board confirms に完全一致します",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q129",
      "family": "f05-p5-129-vocab-adv-substantially",
      "number": 129,
      "part": 5,
      "sentence": "Windmere Cargo Airlines has reduced tarmac turnaround times ------- since adopting automated baggage-sorting scanners last autumn.",
      "correctKey": "A",
      "skill": "part5.vocabulary.business-adverb-substantially",
      "skillTag": "Business Adverb (substantially)",
      "jaSkillTag": "頻出ビジネス副詞 (substantially)",
      "patternId": "p5.vocab-business-adv",
      "evidence": "has reduced tarmac turnaround times ------- since adopting automated baggage-sorting scanners",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Windmere Cargo Airlines"
        },
        {
          "role": "verb",
          "label": "Verb + Object",
          "jaLabel": "動詞＋目的語",
          "text": "has reduced tarmac turnaround times"
        },
        {
          "role": "blank",
          "label": "Degree Adverb Slot",
          "jaLabel": "程度副詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cause & Time Phrase",
          "jaLabel": "契機の句",
          "text": "since adopting automated baggage-sorting scanners last autumn."
        }
      ],
      "l1Trap": "All four options are valid -ly adverbs, so learners must match the quantitative reduction verb \"reduced\" with degree adverb \"substantially\" rather than negative \"scarcely\" or vote adverb \"unanimously\".",
      "jaL1Trap": "4選択肢すべてが -ly 副詞の語彙問題です。turnaround times（折り返し作業時間）を自動スキャナー導入によって「大幅に」削減したという程度を表す substantially を選びます。",
      "l1TrapMarks": [
        [
          "match the quantitative reduction verb \"reduced\" with degree adverb \"substantially\"",
          "cue"
        ],
        [
          "rather than negative \"scarcely\" or vote adverb \"unanimously\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "4選択肢すべてが -ly 副詞の語彙問題です",
          "trap"
        ],
        [
          "「大幅に」削減したという程度を表す substantially を選びます",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "substantially",
          "explain": "Correct: Degree adverb \"substantially\" (= considerably) collocates idiomatically with \"reduced ... times\".",
          "jaExplain": "正解: 「大幅に・かなり」を意味する程度副詞 substantially が reduced turnaround times と自然に結びつきます。",
          "explainMarks": [
            [
              "Degree adverb \"substantially\" (= considerably) collocates idiomatically with \"reduced ... times\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「大幅に・かなり」を意味する程度副詞 substantially が reduced turnaround times と自然に結びつきます",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "unanimously",
          "explain": "Wrong: \"Unanimously\" modifies voting or decision verbs (\"approved unanimously\"), not a quantitative reduction in time.",
          "jaExplain": "誤り: unanimously（満場一致で）は採決・承認動詞を修飾する語であり、時間短縮の程度には使えません。",
          "explainMarks": [
            [
              "modifies voting or decision verbs (\"approved unanimously\")",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "採決・承認動詞を修飾する語であり、時間短縮の程度には使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "consecutively",
          "explain": "Wrong: \"Consecutively\" means in unbroken succession and does not measure how much turnaround times fell.",
          "jaExplain": "誤り: consecutively（連続して）は作業時間の削減幅を表す語ではありません。",
          "explainMarks": [
            [
              "does not measure how much turnaround times fell",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "作業時間の削減幅を表す語ではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "scarcely",
          "explain": "Wrong: Semi-negative \"scarcely\" (= barely) normally precedes the verb and contradicts the efficiency gain from automation.",
          "jaExplain": "誤り: 準否定語 scarcely（ほとんど〜ない）は語順も動詞前が通例であり、自動化による効率化とも矛盾します。",
          "explainMarks": [
            [
              "Semi-negative \"scarcely\" (= barely) normally precedes the verb",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "自動化による効率化とも矛盾します",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q130",
      "family": "f05-p5-130-phrasal-verb-adhere-to",
      "number": 130,
      "part": 5,
      "sentence": "Dr. Samuel Novak reminded laboratory technicians to ------- strict biosafety protocols whenever handling unverified tissue specimens.",
      "correctKey": "C",
      "skill": "part5.phrasal-verb.adhere-to-protocols",
      "skillTag": "Prepositional Verb (adhere to)",
      "jaSkillTag": "ビジネス群動詞 (adhere to)",
      "patternId": "p5.phrasal-prepositional-verb",
      "evidence": "reminded laboratory technicians to ------- strict biosafety protocols",
      "remedialLessonId": "r5-transitivity-nouns",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject + Verb",
          "jaLabel": "主語＋動詞",
          "text": "Dr. Samuel Novak reminded laboratory technicians"
        },
        {
          "role": "blank",
          "label": "Prepositional Verb Slot",
          "jaLabel": "群動詞スロット",
          "text": "to -------"
        },
        {
          "role": "object",
          "label": "Protocol Object",
          "jaLabel": "遵守対象の目的語",
          "text": "strict biosafety protocols"
        },
        {
          "role": "modifier",
          "label": "Condition Clause",
          "jaLabel": "条件節",
          "text": "whenever handling unverified tissue specimens."
        }
      ],
      "l1Trap": "Learners who mix up \"refrain from\" (avoid doing) and \"adhere to\" (follow closely) or confuse \"phase out\" (gradually discontinue) miss the mandatory compliance meaning with \"strict biosafety protocols\".",
      "jaL1Trap": "refrain from（〜を控える）や phase out（段階的に廃止する）と混同しやすい群動詞問題です。strict biosafety protocols（厳格な安全手順）を目的語に取って「遵守する」を表すのは adhere to です。",
      "l1TrapMarks": [
        [
          "mix up \"refrain from\" (avoid doing) and \"adhere to\" (follow closely)",
          "trap"
        ],
        [
          "mandatory compliance meaning with \"strict biosafety protocols\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "refrain from（〜を控える）や phase out（段階的に廃止する）と混同しやすい群動詞問題です",
          "trap"
        ],
        [
          "「遵守する」を表すのは adhere to です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "refrain from",
          "explain": "Wrong: \"Refrain from\" means to abstain from doing something, which would illogically warn staff away from safety rules.",
          "jaExplain": "誤り: refrain from は「〜を控える」を意味し、安全手順を避けるという正反対の意味になります。",
          "explainMarks": [
            [
              "\"Refrain from\" means to abstain from doing something",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「〜を控える」を意味し、安全手順を避けるという正反対の意味になります",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "stem from",
          "explain": "Wrong: \"Stem from\" means to originate from a cause and cannot be an action technicians are told to perform.",
          "jaExplain": "誤り: stem from は「〜に起因する」という自動詞表現であり、技師に指示する行動になりません。",
          "explainMarks": [
            [
              "\"Stem from\" means to originate from a cause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「〜に起因する」という自動詞表現であり",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "adhere to",
          "explain": "Correct: \"Adhere to\" (= strictly follow or comply with) is the standard workplace collocation with \"protocols\".",
          "jaExplain": "正解: 「（規則・手順を）厳守する」を表す adhere to が strict biosafety protocols と定型的に結びつきます。",
          "explainMarks": [
            [
              "\"Adhere to\" (= strictly follow or comply with) is the standard workplace collocation",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（規則・手順を）厳守する」を表す adhere to が strict biosafety protocols と定型的に結びつきます",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "phase out",
          "explain": "Wrong: \"Phase out\" means to gradually retire or discontinue, contradicting the reminder to follow strict safety rules.",
          "jaExplain": "誤り: phase out は「段階的に廃止する」を意味し、厳格な安全手順を守るよう促す文脈と矛盾します。",
          "explainMarks": [
            [
              "\"Phase out\" means to gradually retire or discontinue",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「段階的に廃止する」を意味し",
              "trap"
            ]
          ]
        }
      ]
    }
  ],
  "part6": [
    {
      "id": "f05-p6-01",
      "family": "f05-p6-01-letter-alderbrook-marine-renewal",
      "part": 6,
      "range": [
        131,
        134
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "LETTER",
        "genre": "letter",
        "title": "Annual Marine Cargo Policy Renewal",
        "meta": [
          [
            "Date",
            "September 14"
          ],
          [
            "To",
            "Mr. Owen Prescott, Operations Manager, Bayside Timber Exports"
          ],
          [
            "From",
            "Claire Mercer, Senior Client Advisor, Alderbrook Maritime Insurance"
          ],
          [
            "Subject",
            "Renewal Notice for Marine Cargo Policy #MC-4819"
          ]
        ],
        "paragraphs": [
          [
            "Dear Mr. Prescott, Thank you for entrusting your overseas freight coverage to Alderbrook Maritime Insurance over the past four years. Your current annual marine cargo policy (#MC-4819) expires on October 31. Unless you request modifications before October 24, your updated marine coverage ",
            {
              "blank": 131
            },
            " automatically on November 1 under the enclosed rate schedule."
          ],
          [
            "In response to heightened autumn storm activity along Pacific shipping lanes, we have introduced an optional moisture-damage rider for container shipments. Under our revised underwriting terms, this added protection is ",
            {
              "blank": 132
            },
            " to all policyholders transporting kiln-dried lumber without raising their base deductible."
          ],
          [
            {
              "cohesion": "backward",
              "text": "To activate the moisture-damage rider for the coming policy year, please return the enclosed authorization form along with your latest warehouse inspection certificate."
            },
            " ",
            {
              "blank": 133
            },
            " ",
            {
              "cohesion": "forward",
              "text": "That five-percent credit will be applied directly to your first quarterly invoice."
            }
          ],
          [
            "Should you wish to adjust your per-vessel liability ceiling or add new destination ports before renewal, please contact me directly at c.mercer@alderbrookmarine.com so we can prepare a ",
            {
              "blank": 134
            },
            " quote promptly. Sincerely, Claire Mercer"
          ]
        ]
      },
      "blanks": [
        {
          "id": "f05-q131",
          "family": "f05-p6-q131-tense-will-begin",
          "number": 131,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.tense.cross-header-future",
          "skillTag": "Cross-Header Future Tense (Sept 14 -> Nov 1)",
          "jaSkillTag": "日付ヘッダー連動の未来時制 (9月14日発信→11月1日開始)",
          "patternId": "p6.cross-sentence-tense",
          "evidence": "Date: September 14 ... expires on October 31 ... updated marine coverage ------- automatically on November 1",
          "cohesionNote": "The letter is dated September 14 and the current policy expires October 31, so the renewed coverage starting on November 1 is a future event requiring \"will begin\".",
          "jaCohesionNote": "書簡日付が9月14日、現行契約の満了が10月31日であるため、11月1日に自動開始される更新補償は未来の出来事となり will begin が確定します。",
          "cohesionNoteMarks": [
            [
              "The letter is dated September 14 and the current policy expires October 31",
              "cue"
            ],
            [
              "future event requiring \"will begin\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "書簡日付が9月14日、現行契約の満了が10月31日であるため",
              "cue"
            ],
            [
              "未来の出来事となり will begin が確定します",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "has begun",
              "explain": "Wrong: Present perfect implies the November 1 policy already started on or before September 14.",
              "jaExplain": "誤り: 現在完了形 has begun では9月14日時点ですでに11月1日契約が始まっていることになり矛盾します。",
              "explainMarks": [
                [
                  "Present perfect implies the November 1 policy already started",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに11月1日契約が始まっていることになり矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "had begun",
              "explain": "Wrong: Past perfect places the renewal before a past reference point rather than ahead of October 31.",
              "jaExplain": "誤り: 過去完了形 had begun は過去の基準より前を表し、今後の11月1日開始と合いません。",
              "explainMarks": [
                [
                  "places the renewal before a past reference point",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今後の11月1日開始と合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "was beginning",
              "explain": "Wrong: Past progressive conflicts with both the September 14 send date and the upcoming November 1 start date.",
              "jaExplain": "誤り: 過去進行形 was beginning は9月14日の発信日および未来の開始日11月1日と矛盾します。",
              "explainMarks": [
                [
                  "conflicts with both the September 14 send date and the upcoming November 1 start date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未来の開始日11月1日と矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "will begin",
              "explain": "Correct: Simple future \"will begin\" matches the conditional \"Unless you request\" and the upcoming November 1 effective date.",
              "jaExplain": "正解: 条件節 Unless you request と11月1日の更新開始日に完全に呼応する未来形 will begin が正解です。",
              "explainMarks": [
                [
                  "Simple future \"will begin\" matches the conditional \"Unless you request\" and the upcoming November 1 effective date",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "11月1日の更新開始日に完全に呼応する未来形 will begin が正解です",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q132",
          "family": "f05-p6-q132-vocab-available",
          "number": 132,
          "isInsertion": false,
          "correctKey": "A",
          "skill": "part6.vocabulary.context-available",
          "skillTag": "Context Vocabulary (available to policyholders)",
          "jaSkillTag": "文脈語彙 (契約者が利用可能な: available)",
          "patternId": "p6.context-vocabulary",
          "evidence": "introduced an optional moisture-damage rider ... this added protection is ------- to all policyholders",
          "cohesionNote": "Paragraph 2 introduces a newly offered optional rider, so \"available to all policyholders\" accurately states who can opt into the added protection.",
          "jaCohesionNote": "第2段落で新たに導入した任意特約を案内しているため、「すべての契約者が利用可能である」を表す available to が文脈に一致します。",
          "cohesionNoteMarks": [
            [
              "newly offered optional rider",
              "cue"
            ],
            [
              "\"available to all policyholders\" accurately states who can opt into the added protection",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "新たに導入した任意特約を案内しているため",
              "cue"
            ],
            [
              "「すべての契約者が利用可能である」を表す available to が文脈に一致します",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "available",
              "explain": "Correct: \"Available to\" states clearly that all qualifying lumber policyholders can add the new rider.",
              "jaExplain": "正解: available to（〜に利用可能な）が新特約の提供対象を明確に示します。",
              "explainMarks": [
                [
                  "\"Available to\" states clearly that all qualifying lumber policyholders can add the new rider",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "available to（〜に利用可能な）が新特約の提供対象を明確に示します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "overdue",
              "explain": "Wrong: \"Overdue\" means past a payment or return deadline, which makes no sense for a newly launched rider.",
              "jaExplain": "誤り: overdue は「期限切れの・延滞した」を意味し、新設特約の案内に不適切です。",
              "explainMarks": [
                [
                  "\"Overdue\" means past a payment or return deadline",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「期限切れの・延滞した」を意味し",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "reluctant",
              "explain": "Wrong: \"Reluctant\" describes an unwilling person, not an insurance policy endorsement.",
              "jaExplain": "誤り: reluctant（気が進まない）は人の感情を表す形容詞であり、保険特約には使えません。",
              "explainMarks": [
                [
                  "\"Reluctant\" describes an unwilling person",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "人の感情を表す形容詞であり、保険特約には使えません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "obsolete",
              "explain": "Wrong: \"Obsolete\" means outdated and discontinued, contradicting \"we have introduced an optional moisture-damage rider\".",
              "jaExplain": "誤り: obsolete（時代遅れの・廃止された）は新特約を導入したという直前の文と矛盾します。",
              "explainMarks": [
                [
                  "\"Obsolete\" means outdated and discontinued",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新特約を導入したという直前の文と矛盾します",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q133",
          "family": "f05-p6-q133-insertion-middle-discount",
          "number": 133,
          "isInsertion": true,
          "correctKey": "C",
          "skill": "part6.sentence-insertion.bidirectional-middle",
          "skillTag": "Bidirectional Sentence Insertion (Middle)",
          "jaSkillTag": "前後文脈で解く一文挿入 (中盤)",
          "patternId": "p6.sentence-insertion",
          "evidence": "return the enclosed authorization form along with your latest warehouse inspection certificate ... That five-percent credit",
          "cohesionNote": "The sentence before mentions two documents (authorization form and inspection certificate), and the sentence after begins with \"That five-percent credit\"; only (C) links \"both documents\" backward and introduces \"an early-renewal discount\" forward.",
          "jaCohesionNote": "直前で2種類の書類（承認書と検査証）の返送を求め、直後が That five-percent credit（その5%控除）で始まります。両者を both documents と an early-renewal discount で双方向につなぐ (C) が唯一の正解です。",
          "cohesionNoteMarks": [
            [
              "mentions two documents (authorization form and inspection certificate)",
              "cue"
            ],
            [
              "begins with \"That five-percent credit\"",
              "cue"
            ],
            [
              "links \"both documents\" backward and introduces \"an early-renewal discount\" forward",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前で2種類の書類（承認書と検査証）の返送を求め",
              "cue"
            ],
            [
              "直後が That five-percent credit（その5%控除）で始まります",
              "cue"
            ],
            [
              "both documents と an early-renewal discount で双方向につなぐ (C) が唯一の正解です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Our marine claims desk currently operates twenty-four hours a day across three continents.",
              "explain": "Wrong: Claims-desk hours ignore the two required forms and provide no referent for \"That five-percent credit\".",
              "jaExplain": "誤り: 窓口の稼働時間は直前の2書類とも直後の That five-percent credit ともつながりません。",
              "explainMarks": [
                [
                  "provide no referent for \"That five-percent credit\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の That five-percent credit ともつながりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Several regional ports have recently tightened container weight checks for bulk timber.",
              "explain": "Wrong: Port container inspections are unrelated to submitting insurance forms and do not introduce any discount.",
              "jaExplain": "誤り: 港湾の重量検査は保険書類の提出と無関係で、直後の5%割引の先行詞も示していません。",
              "explainMarks": [
                [
                  "do not introduce any discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の5%割引の先行詞も示していません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Clients who submit both documents before October 15 qualify for an early-renewal discount.",
              "explain": "Correct: \"Both documents\" refers back to the form and certificate, while \"an early-renewal discount\" introduces \"That five-percent credit\".",
              "jaExplain": "正解: both documents が直前の2書類を受け、an early-renewal discount が直後の That five-percent credit を自然に導きます。",
              "explainMarks": [
                [
                  "\"Both documents\" refers back to the form and certificate, while \"an early-renewal discount\" introduces \"That five-percent credit\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "both documents が直前の2書類を受け、an early-renewal discount が直後の That five-percent credit を自然に導きます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "All previous cargo inspection certificates from last season have already been archived.",
              "explain": "Wrong: Archiving last year's records does not connect to submitting the latest certificate or to a five-percent credit.",
              "jaExplain": "誤り: 昨季の検査証を保管済みという内容は直後の That five-percent credit へ全くつながりません。",
              "explainMarks": [
                [
                  "does not connect to submitting the latest certificate or to a five-percent credit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の That five-percent credit へ全くつながりません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q134",
          "family": "f05-p6-q134-wordform-customized",
          "number": 134,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.word-form.participle-adj-customized",
          "skillTag": "Word Form: Participial Adjective (customized)",
          "jaSkillTag": "品詞: 名詞修飾の過去分詞形容詞 (customized)",
          "patternId": "p6.word-form-grammar",
          "evidence": "so we can prepare a ------- quote promptly",
          "cohesionNote": "The blank sits between indefinite article \"a\" and singular noun \"quote\", requiring past participial adjective \"customized\" (= tailored to your adjustments).",
          "jaCohesionNote": "不定冠詞 a と単数名詞 quote の間に位置し、「お客様の変更内容に合わせて個別調整された見積書」を表す過去分詞形容詞 customized が入ります。",
          "cohesionNoteMarks": [
            [
              "between indefinite article \"a\" and singular noun \"quote\"",
              "cue"
            ],
            [
              "past participial adjective \"customized\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "不定冠詞 a と単数名詞 quote の間に位置し",
              "cue"
            ],
            [
              "過去分詞形容詞 customized が入ります",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "customize",
              "explain": "Wrong: Base verb \"customize\" cannot modify the noun \"quote\" directly after article \"a\".",
              "jaExplain": "誤り: 動詞原形 customize は冠詞 a と名詞 quote の間に入って修飾できません。",
              "explainMarks": [
                [
                  "Base verb \"customize\" cannot modify the noun \"quote\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動詞原形 customize は冠詞 a と名詞 quote の間に入って修飾できません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "customized",
              "explain": "Correct: Past participial adjective \"customized\" modifies \"quote\" to mean tailored specifically to the client's updated coverage.",
              "jaExplain": "正解: 過去分詞形容詞 customized が「個別仕様の見積書 (a customized quote)」を正しく作ります。",
              "explainMarks": [
                [
                  "Past participial adjective \"customized\" modifies \"quote\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去分詞形容詞 customized が「個別仕様の見積書 (a customized quote)」を正しく作ります",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "customizes",
              "explain": "Wrong: Third-person singular verb \"customizes\" cannot function as an adjective before \"quote\".",
              "jaExplain": "誤り: 三単現動詞 customizes は名詞 quote を修飾する形容詞になれません。",
              "explainMarks": [
                [
                  "cannot function as an adjective before \"quote\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 quote を修飾する形容詞になれません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "customization",
              "explain": "Wrong: Abstract noun \"customization\" does not idiomatically replace \"customized\" in \"a customized quote\".",
              "jaExplain": "誤り: 名詞 customization は quote の前で「個別作成された見積書」の形容詞的修飾になりません。",
              "explainMarks": [
                [
                  "Abstract noun \"customization\" does not idiomatically replace \"customized\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「個別作成された見積書」の形容詞的修飾になりません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p6-02",
      "family": "f05-p6-02-webpage-faq-kestrel-library-pods",
      "part": 6,
      "range": [
        135,
        138
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "WEB PAGE",
        "genre": "webpage-faq",
        "title": "Frequently Asked Questions: Study Room Reservations",
        "meta": [
          [
            "URL",
            "www.kestrelciviclibrary.org/study-rooms"
          ],
          [
            "Section",
            "Acoustic Study Pods & Multimedia Rooms - FAQ"
          ],
          [
            "Contact",
            "bookings@kestrelciviclibrary.org"
          ]
        ],
        "paragraphs": [
          [
            {
              "cohesion": "backward",
              "text": "Kestrel Civic Library Network now offers fourteen soundproof acoustic pods and six multimedia rooms across our four downtown branches."
            },
            " ",
            {
              "blank": 135
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Reservations open up to seven days in advance and are limited to two hours per patron each day."
            }
          ],
          [
            "If your schedule changes, please release your room through the online portal at least one hour prior to your scheduled slot. ",
            {
              "blank": 136
            },
            ", reservations left unclaimed fifteen minutes past the start time are automatically reassigned to walk-in patrons."
          ],
          [
            "Each multimedia room comes equipped with a 65-inch display, a conference microphone, and a digital whiteboard. Because ",
            {
              "blank": 137
            },
            " accessories remain the property of the branch, please verify that all cords and remote controls stay inside the room before checking out."
          ],
          [
            "For community workshops requiring seating for more than eight participants, please e-mail bookings@kestrelciviclibrary.org at least ten business days beforehand to confirm ",
            {
              "blank": 138
            },
            " for extended evening access to our main auditorium."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f05-q135",
          "family": "f05-p6-q135-insertion-opening-reserve",
          "number": 135,
          "isInsertion": true,
          "correctKey": "A",
          "skill": "part6.sentence-insertion.bidirectional-opening",
          "skillTag": "Bidirectional Sentence Insertion (Opening)",
          "jaSkillTag": "前後文脈で解く一文挿入 (冒頭段落)",
          "patternId": "p6.sentence-insertion",
          "evidence": "fourteen soundproof acoustic pods and six multimedia rooms ... Reservations open up to seven days in advance",
          "cohesionNote": "The opening sentence introduces the pods and multimedia rooms, and the third sentence details \"Reservations\"; (A) bridges both via \"these spaces\" and \"may reserve ... online\".",
          "jaCohesionNote": "第1文で学習ポッドとマルチメディア室を紹介し、第3文が Reservations（予約条件）へ続きます。these spaces で直前を受け、may reserve ... online で直後の予約規定へ橋渡しする (A) が正解です。",
          "cohesionNoteMarks": [
            [
              "introduces the pods and multimedia rooms",
              "cue"
            ],
            [
              "details \"Reservations\"",
              "cue"
            ],
            [
              "bridges both via \"these spaces\" and \"may reserve ... online\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "第1文で学習ポッドとマルチメディア室を紹介し",
              "cue"
            ],
            [
              "第3文が Reservations（予約条件）へ続きます",
              "cue"
            ],
            [
              "these spaces で直前を受け、may reserve ... online で直後の予約規定へ橋渡しする (A) が正解です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Any resident holding an active library card may reserve these spaces online.",
              "explain": "Correct: \"These spaces\" refers directly to the pods and rooms, and \"may reserve ... online\" leads seamlessly into \"Reservations open\".",
              "jaExplain": "正解: these spaces が直前のポッドと部屋を指し、may reserve ... online が直後の Reservations へ滑らかにつながります。",
              "explainMarks": [
                [
                  "\"These spaces\" refers directly to the pods and rooms, and \"may reserve ... online\" leads seamlessly into \"Reservations open\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "these spaces が直前のポッドと部屋を指し、may reserve ... online が直後の Reservations へ滑らかにつながります",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Overdue paperback books may be returned inside the outdoor drop box anytime.",
              "explain": "Wrong: Book-return instructions are unrelated to acoustic study rooms and fail to introduce \"Reservations\".",
              "jaExplain": "誤り: 延滞図書の返却案内は学習室と無関係であり、直後の Reservations を導入できません。",
              "explainMarks": [
                [
                  "unrelated to acoustic study rooms and fail to introduce \"Reservations\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "学習室と無関係であり、直後の Reservations を導入できません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Several historic reading halls on the upper floor are undergoing roof repairs.",
              "explain": "Wrong: Roof repairs in reading halls distract from the new reservable rooms and break the booking flow.",
              "jaExplain": "誤り: 閲覧室の屋根修理は新規学習室の予約手順と話題がずれており、流れが断絶します。",
              "explainMarks": [
                [
                  "distract from the new reservable rooms and break the booking flow",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新規学習室の予約手順と話題がずれており、流れが断絶します",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Printed neighborhood maps are sold exclusively at the main reference counter downstairs.",
              "explain": "Wrong: Selling neighborhood maps has no connection to study pods or online room reservations.",
              "jaExplain": "誤り: 地図販売の案内は学習ポッドにもオンライン予約規定にも一切つながりません。",
              "explainMarks": [
                [
                  "has no connection to study pods or online room reservations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "学習ポッドにもオンライン予約規定にも一切つながりません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q136",
          "family": "f05-p6-q136-discourse-otherwise",
          "number": 136,
          "isInsertion": false,
          "correctKey": "C",
          "skill": "part6.discourse.negative-consequence-otherwise",
          "skillTag": "Discourse Connector (Otherwise)",
          "jaSkillTag": "文間の論理接続: さもなければ (Otherwise)",
          "patternId": "p6.discourse-cohesion",
          "evidence": "please release your room ... -------, reservations left unclaimed fifteen minutes past the start time are automatically reassigned",
          "cohesionNote": "The first sentence asks patrons to cancel unused slots, and the second warns of the penalty if they do not; \"Otherwise\" (= if you fail to do so) links an instruction to its consequence.",
          "jaCohesionNote": "前文で「予定変更時は1時間前までにキャンセルしてください」と指示し、後文で「従わない場合は開始15分後に自動再割当てされる」と結果を述べているため、Otherwise（さもなければ）が最適です。",
          "cohesionNoteMarks": [
            [
              "asks patrons to cancel unused slots",
              "cue"
            ],
            [
              "warns of the penalty if they do not",
              "cue"
            ],
            [
              "\"Otherwise\" (= if you fail to do so) links an instruction to its consequence",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "前文で「予定変更時は1時間前までにキャンセルしてください」と指示し",
              "cue"
            ],
            [
              "後文で「従わない場合は開始15分後に自動再割当てされる」と結果を述べているため",
              "cue"
            ],
            [
              "Otherwise（さもなければ）が最適です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "Meanwhile",
              "explain": "Wrong: \"Meanwhile\" indicates two simultaneous events rather than a consequence of failing to cancel.",
              "jaExplain": "誤り: Meanwhile（その一方で）は同時進行を表し、キャンセルしなかった場合の結果をつなげません。",
              "explainMarks": [
                [
                  "indicates two simultaneous events rather than a consequence",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "同時進行を表し、キャンセルしなかった場合の結果をつなげません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Therefore",
              "explain": "Wrong: \"Therefore\" implies releasing the room causes the reservation to be left unclaimed, which is illogical.",
              "jaExplain": "誤り: Therefore（したがって）では、事前にキャンセルした結果として未利用放置になることになり矛盾します。",
              "explainMarks": [
                [
                  "implies releasing the room causes the reservation to be left unclaimed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "事前にキャンセルした結果として未利用放置になることになり矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Otherwise",
              "explain": "Correct: \"Otherwise\" (= if not released) cleanly states the automatic reassignment rule for unclaimed rooms.",
              "jaExplain": "正解: 「さもなければ（キャンセルしなければ）」を表す Otherwise が指示とペナルティを論理的に結びつけます。",
              "explainMarks": [
                [
                  "\"Otherwise\" (= if not released) cleanly states the automatic reassignment rule",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「さもなければ（キャンセルしなければ）」を表す Otherwise が指示とペナルティを論理的に結びつけます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Likewise",
              "explain": "Wrong: \"Likewise\" introduces a similar comparison, not a fallback rule when a patron does not cancel.",
              "jaExplain": "誤り: Likewise（同様に）は類似例を並べる語であり、未キャンセル時の措置を導けません。",
              "explainMarks": [
                [
                  "\"Likewise\" introduces a similar comparison",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "類似例を並べる語であり、未キャンセル時の措置を導けません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q137",
          "family": "f05-p6-q137-anaphoric-these-accessories",
          "number": 137,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.anaphoric.plural-demonstrative-these",
          "skillTag": "Anaphoric Demonstrative (these accessories)",
          "jaSkillTag": "文をまたぐ複数指示語 (these accessories)",
          "patternId": "p6.anaphoric-reference",
          "evidence": "a 65-inch display, a conference microphone, and a digital whiteboard. Because ------- accessories remain",
          "cohesionNote": "The previous sentence lists three room devices, and the blank modifies plural noun \"accessories\", requiring the plural anaphoric demonstrative \"these\".",
          "jaCohesionNote": "前文で挙げた複数の設備（ディスプレイ、マイク、ホワイトボード）をまとめて受け、直後の複数名詞 accessories を修飾できる複数指示語 these が正解です。",
          "cohesionNoteMarks": [
            [
              "lists three room devices",
              "cue"
            ],
            [
              "modifies plural noun \"accessories\", requiring the plural anaphoric demonstrative \"these\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "前文で挙げた複数の設備（ディスプレイ、マイク、ホワイトボード）をまとめて受け",
              "cue"
            ],
            [
              "複数名詞 accessories を修飾できる複数指示語 these が正解です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "this",
              "explain": "Wrong: Singular determiner \"this\" disagrees with the plural noun \"accessories\".",
              "jaExplain": "誤り: 単数限定詞 this は複数名詞 accessories と数が一致しません。",
              "explainMarks": [
                [
                  "Singular determiner \"this\" disagrees with the plural noun \"accessories\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "複数名詞 accessories と数が一致しません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "these",
              "explain": "Correct: Plural demonstrative \"these\" refers back to the listed room equipment and agrees with plural \"accessories\".",
              "jaExplain": "正解: 複数指示語 these が前文の備品群を受け、複数名詞 accessories と数・照応ともに一致します。",
              "explainMarks": [
                [
                  "Plural demonstrative \"these\" refers back to the listed room equipment and agrees with plural \"accessories\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "複数指示語 these が前文の備品群を受け、複数名詞 accessories と数・照応ともに一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "that",
              "explain": "Wrong: Singular \"that\" cannot modify the plural head noun \"accessories\".",
              "jaExplain": "誤り: 単数形 that は複数名詞 accessories の前には置けません。",
              "explainMarks": [
                [
                  "Singular \"that\" cannot modify the plural head noun \"accessories\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "複数名詞 accessories の前には置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "another",
              "explain": "Wrong: \"Another\" requires a singular countable noun and introduces an extra item rather than referring back to the listed items.",
              "jaExplain": "誤り: another は単数可算名詞を伴う語であり、既出の複数備品を受けられません。",
              "explainMarks": [
                [
                  "\"Another\" requires a singular countable noun",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "単数可算名詞を伴う語であり、既出の複数備品を受けられません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q138",
          "family": "f05-p6-q138-wordform-eligibility",
          "number": 138,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.word-form.noun-slot-eligibility",
          "skillTag": "Word Form: Noun Object (eligibility)",
          "jaSkillTag": "品詞: 動詞の目的語となる名詞 (eligibility)",
          "patternId": "p6.word-form-grammar",
          "evidence": "to confirm ------- for extended evening access",
          "cohesionNote": "Transitive verb \"confirm\" requires a direct object noun before \"for extended evening access\", locking abstract noun \"eligibility\".",
          "jaCohesionNote": "他動詞 confirm の直後かつ前置詞 for の手前なので、目的語になる名詞スロットです。「利用資格を確認する」を作る名詞 eligibility が入ります。",
          "cohesionNoteMarks": [
            [
              "Transitive verb \"confirm\" requires a direct object noun",
              "cue"
            ],
            [
              "locking abstract noun \"eligibility\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "他動詞 confirm の直後かつ前置詞 for の手前なので、目的語になる名詞スロットです",
              "cue"
            ],
            [
              "名詞 eligibility が入ります",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "eligible",
              "explain": "Wrong: Adjective \"eligible\" cannot serve as the direct object of transitive verb \"confirm\".",
              "jaExplain": "誤り: 形容詞 eligible は他動詞 confirm の直接目的語になれません。",
              "explainMarks": [
                [
                  "Adjective \"eligible\" cannot serve as the direct object of transitive verb \"confirm\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "他動詞 confirm の直接目的語になれません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "eligibly",
              "explain": "Wrong: Adverb \"eligibly\" leaves transitive verb \"confirm\" without a required noun object.",
              "jaExplain": "誤り: 副詞 eligibly を入れると他動詞 confirm の目的語が欠落してしまいます。",
              "explainMarks": [
                [
                  "leaves transitive verb \"confirm\" without a required noun object",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "他動詞 confirm の目的語が欠落してしまいます",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "ineligible",
              "explain": "Wrong: Adjective \"ineligible\" fails both the noun-object grammar requirement and the positive inquiry context.",
              "jaExplain": "誤り: 形容詞 ineligible は品詞も不適合であり、「資格がない」という否定の意味も文脈に合いません。",
              "explainMarks": [
                [
                  "fails both the noun-object grammar requirement and the positive inquiry context",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "品詞も不適合であり、「資格がない」という否定の意味も文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "eligibility",
              "explain": "Correct: Noun \"eligibility\" completes the object phrase \"confirm eligibility for extended evening access\".",
              "jaExplain": "正解: 名詞 eligibility が「夜間延長利用の資格を確認する (confirm eligibility for ...)」を正しく完成させます。",
              "explainMarks": [
                [
                  "Noun \"eligibility\" completes the object phrase \"confirm eligibility for extended evening access\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 eligibility が「夜間延長利用の資格を確認する (confirm eligibility for ...)」を正しく完成させます",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p6-03",
      "family": "f05-p6-03-press-release-hearthstone-greenhouse",
      "part": 6,
      "range": [
        139,
        142
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "PRESS RELEASE",
        "genre": "press-release-newsletter",
        "title": "Hearthstone Agritech Solutions Opens Zero-Wastewater Greenhouse in Portland",
        "meta": [
          [
            "Date",
            "November 4"
          ],
          [
            "Issuer",
            "Hearthstone Agritech Solutions"
          ],
          [
            "Media Contact",
            "Rachel Pham, press@hearthstoneagritech.com"
          ]
        ],
        "paragraphs": [
          [
            "PORTLAND - Hearthstone Agritech Solutions announced today the commercial opening of its 40,000-square-foot vertical greenhouse, a facility engineered to ",
            {
              "blank": 139
            },
            " freshwater supplies by recapturing ninety-five percent of irrigation vapor."
          ],
          [
            "Over the past eighteen months, the company's agronomic engineers ",
            {
              "blank": 140
            },
            " closely with municipal water planners to calibrate the closed-loop filtration array and verify automated nutrient recycling."
          ],
          [
            {
              "cohesion": "backward",
              "text": "\"Local grocers want crisp leafy greens year-round without the carbon footprint of cross-country trucking,\" said CEO Martin Langston."
            },
            " ",
            {
              "blank": 141
            },
            " ",
            {
              "cohesion": "forward",
              "text": "That proximity allows harvested produce to reach retail shelves within six hours of picking."
            }
          ],
          [
            "The Portland campus also houses a demonstration lab where partner farms can evaluate hydroponic lighting profiles. ",
            {
              "blank": 142
            },
            ", Hearthstone plans to hire twenty-five agricultural technicians during the first quarter of next year to support expanding sensor installations."
          ]
        ]
      },
      "blanks": [
        {
          "id": "f05-q139",
          "family": "f05-p6-q139-vocab-conserve",
          "number": 139,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.vocabulary.context-conserve",
          "skillTag": "Context Vocabulary (conserve freshwater supplies)",
          "jaSkillTag": "文脈語彙: 資源の保全 (conserve)",
          "patternId": "p6.context-vocabulary",
          "evidence": "Zero-Wastewater Greenhouse ... engineered to ------- freshwater supplies by recapturing ninety-five percent of irrigation vapor",
          "cohesionNote": "The headline \"Zero-Wastewater\" and the clause \"by recapturing ninety-five percent of irrigation vapor\" lock the verb \"conserve\" (= protect and save natural resources).",
          "jaCohesionNote": "見出しの Zero-Wastewater（排水ゼロ）と「灌漑蒸気の95%を回収する」という説明から、「淡水資源を保全・節約する」を表す conserve が確定します。",
          "cohesionNoteMarks": [
            [
              "\"by recapturing ninety-five percent of irrigation vapor\"",
              "cue"
            ],
            [
              "lock the verb \"conserve\" (= protect and save natural resources)",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "「灌漑蒸気の95%を回収する」という説明から",
              "cue"
            ],
            [
              "「淡水資源を保全・節約する」を表す conserve が確定します",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "inflate",
              "explain": "Wrong: \"Inflate\" means to expand with air or artificially raise prices, not save water.",
              "jaExplain": "誤り: inflate は「膨らませる・価格を釣り上げる」を意味し、節水文脈に合いません。",
              "explainMarks": [
                [
                  "\"Inflate\" means to expand with air or artificially raise prices",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「膨らませる・価格を釣り上げる」を意味し",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "conserve",
              "explain": "Correct: \"Conserve\" (= save and use sparingly) collocates idiomatically with \"freshwater supplies\".",
              "jaExplain": "正解: 「（水やエネルギーなどを）保全・節約する」を表す conserve が freshwater supplies と自然に結びつきます。",
              "explainMarks": [
                [
                  "\"Conserve\" (= save and use sparingly) collocates idiomatically with \"freshwater supplies\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「（水やエネルギーなどを）保全・節約する」を表す conserve が freshwater supplies と自然に結びつきます",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "postpone",
              "explain": "Wrong: \"Postpone\" means to reschedule an event to a later date and cannot govern \"freshwater supplies\".",
              "jaExplain": "誤り: postpone（延期する）は行事や期限に使う動詞であり、淡水資源を目的語にできません。",
              "explainMarks": [
                [
                  "\"Postpone\" means to reschedule an event to a later date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "淡水資源を目的語にできません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "disclose",
              "explain": "Wrong: \"Disclose\" means to reveal confidential information, unrelated to water-recycling technology.",
              "jaExplain": "誤り: disclose（開示する）は情報に使う語であり、水循環設備の目的と無関係です。",
              "explainMarks": [
                [
                  "\"Disclose\" means to reveal confidential information",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "情報に使う語であり、水循環設備の目的と無関係です",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q140",
          "family": "f05-p6-q140-tense-have-collaborated",
          "number": 140,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.tense.present-perfect-over-the-past",
          "skillTag": "Cross-Sentence Present Perfect (Over the past...)",
          "jaSkillTag": "期間表現と連動する現在完了形 (Over the past...)",
          "patternId": "p6.cross-sentence-tense",
          "evidence": "announced today ... Over the past eighteen months, the company's agronomic engineers ------- closely",
          "cohesionNote": "\"Over the past eighteen months\" paired with today's November 4 opening links eighteen months of preparation directly up to the present, requiring present perfect \"have collaborated\".",
          "jaCohesionNote": "本日の開業発表（announced today）に向けて「過去18か月間にわたり」継続して協力してきたという時間軸のため、現在完了形 have collaborated が確定します。",
          "cohesionNoteMarks": [
            [
              "\"Over the past eighteen months\" paired with today's November 4 opening",
              "cue"
            ],
            [
              "requiring present perfect \"have collaborated\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "本日の開業発表（announced today）に向けて「過去18か月間にわたり」",
              "cue"
            ],
            [
              "現在完了形 have collaborated が確定します",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "will collaborate",
              "explain": "Wrong: Future tense \"will collaborate\" directly contradicts the backward-looking duration \"Over the past eighteen months\".",
              "jaExplain": "誤り: 未来形 will collaborate は過去から現在を指す Over the past eighteen months と矛盾します。",
              "explainMarks": [
                [
                  "directly contradicts the backward-looking duration \"Over the past eighteen months\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Over the past eighteen months と矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "are collaborating",
              "explain": "Wrong: Present progressive focuses on this single moment and does not properly anchor an 18-month span leading to today.",
              "jaExplain": "誤り: 現在進行形 are collaborating は「過去18か月間の継続完了」を表す Over the past ... に合いません。",
              "explainMarks": [
                [
                  "does not properly anchor an 18-month span leading to today",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「過去18か月間の継続完了」を表す Over the past ... に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "had collaborated",
              "explain": "Wrong: Past perfect refers to a span ending before a past point, whereas \"Over the past eighteen months\" ends at today's present announcement.",
              "jaExplain": "誤り: 過去完了形 had collaborated は過去の基準点より前を表し、現在（本日）まで続く期間表現と合いません。",
              "explainMarks": [
                [
                  "refers to a span ending before a past point",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在（本日）まで続く期間表現と合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "have collaborated",
              "explain": "Correct: Present perfect \"have collaborated\" links the eighteen-month preparation period directly to today's launch.",
              "jaExplain": "正解: Over the past eighteen months と現在（本日の開業）を正しくつなぐ現在完了形 have collaborated が正解です。",
              "explainMarks": [
                [
                  "Present perfect \"have collaborated\" links the eighteen-month preparation period directly to today's launch",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在完了形 have collaborated が正解です",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q141",
          "family": "f05-p6-q141-insertion-middle-proximity",
          "number": 141,
          "isInsertion": true,
          "correctKey": "A",
          "skill": "part6.sentence-insertion.bidirectional-middle",
          "skillTag": "Bidirectional Sentence Insertion (Middle)",
          "jaSkillTag": "前後文脈で解く一文挿入 (中盤)",
          "patternId": "p6.sentence-insertion",
          "evidence": "Local grocers ... without the carbon footprint of cross-country trucking ... That proximity allows harvested produce",
          "cohesionNote": "The CEO quote highlights local grocers avoiding cross-country trucking, and the following sentence starts with \"That proximity\"; only (A) supplies the short-distance referent (\"within a fifty-mile delivery radius\").",
          "jaCohesionNote": "直前のCEO発言が地元スーパー向け・長距離輸送回避に触れ、直後が That proximity（その近さ）で始まります。within a fifty-mile delivery radius で近距離供給の根拠を与える (A) が唯一の正解です。",
          "cohesionNoteMarks": [
            [
              "highlights local grocers avoiding cross-country trucking",
              "cue"
            ],
            [
              "starts with \"That proximity\"",
              "cue"
            ],
            [
              "supplies the short-distance referent (\"within a fifty-mile delivery radius\")",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "地元スーパー向け・長距離輸送回避に触れ",
              "cue"
            ],
            [
              "直後が That proximity（その近さ）で始まります",
              "cue"
            ],
            [
              "within a fifty-mile delivery radius で近距離供給の根拠を与える (A) が唯一の正解です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "The new greenhouse will supply thirty regional supermarkets within a fifty-mile delivery radius.",
              "explain": "Correct: \"Thirty regional supermarkets within a fifty-mile delivery radius\" directly answers the local-grocer quote and creates the antecedent for \"That proximity\".",
              "jaExplain": "正解: 「50マイル圏内の30店舗への供給」が直前の地元スーパー需要に応え、直後の That proximity（その近さ）を完璧に受け渡します。",
              "explainMarks": [
                [
                  "\"Thirty regional supermarkets within a fifty-mile delivery radius\" directly answers the local-grocer quote and creates the antecedent for \"That proximity\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「50マイル圏内の30店舗への供給」が直前の地元スーパー需要に応え、直後の That proximity（その近さ）を完璧に受け渡します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Older farm equipment from the previous warehouse was auctioned to independent buyers yesterday.",
              "explain": "Wrong: Auctioning used equipment has no connection to leafy greens or the geographical referent \"That proximity\".",
              "jaExplain": "誤り: 旧倉庫の農機具競売は野菜供給にも直後の That proximity にも一切つながりません。",
              "explainMarks": [
                [
                  "no connection to leafy greens or the geographical referent \"That proximity\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の That proximity にも一切つながりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Shareholders will review the annual dividend proposal during next spring's general assembly meeting.",
              "explain": "Wrong: Corporate dividend votes break the supply-chain paragraph and leave \"That proximity\" undefined.",
              "jaExplain": "誤り: 株主総会の配当議案は物流の話題から逸脱し、直後の That proximity の指す対象がなくなります。",
              "explainMarks": [
                [
                  "leave \"That proximity\" undefined",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の That proximity の指す対象がなくなります",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Export tariffs on imported citrus fruit rose sharply across several international trading blocs.",
              "explain": "Wrong: International citrus tariffs conflict with local leafy-green distribution and offer no distance clue for \"That proximity\".",
              "jaExplain": "誤り: 国際的な柑橘類の関税は地元の葉物野菜供給と無関係で、近距離を示す手掛かりもありません。",
              "explainMarks": [
                [
                  "offer no distance clue for \"That proximity\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "近距離を示す手掛かりもありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q142",
          "family": "f05-p6-q142-discourse-moreover",
          "number": 142,
          "isInsertion": false,
          "correctKey": "C",
          "skill": "part6.discourse.additive-moreover",
          "skillTag": "Additive Discourse Connector (Moreover)",
          "jaSkillTag": "追加の論理接続副詞 (Moreover)",
          "patternId": "p6.discourse-cohesion",
          "evidence": "also houses a demonstration lab ... -------, Hearthstone plans to hire twenty-five agricultural technicians",
          "cohesionNote": "Paragraph 4 adds two positive expansion milestones (the demonstration lab and 25 new technician hires), requiring the additive connector \"Moreover\".",
          "jaCohesionNote": "第4段落は「実証ラボ併設」に加えて「来年第1四半期に技術者25名を採用予定」という前向きな事業拡大情報を追加しているため、Moreover（さらに）が適切です。",
          "cohesionNoteMarks": [
            [
              "adds two positive expansion milestones",
              "cue"
            ],
            [
              "requiring the additive connector \"Moreover\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "前向きな事業拡大情報を追加しているため",
              "cue"
            ],
            [
              "Moreover（さらに）が適切です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "Instead",
              "explain": "Wrong: \"Instead\" introduces a replacement or alternative, but hiring technicians supplements rather than replaces the lab.",
              "jaExplain": "誤り: Instead（その代わりに）は代替を表し、ラボ設置と新規採用を並べる追加文脈に合いません。",
              "explainMarks": [
                [
                  "\"Instead\" introduces a replacement or alternative",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代替を表し、ラボ設置と新規採用を並べる追加文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Otherwise",
              "explain": "Wrong: \"Otherwise\" signals a negative consequence if a condition is unmet, which does not fit two expansion announcements.",
              "jaExplain": "誤り: Otherwise（さもなければ）は不履行時の警告をつなぐ語であり、事業拡大の追加発表に合いません。",
              "explainMarks": [
                [
                  "signals a negative consequence if a condition is unmet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "不履行時の警告をつなぐ語であり、事業拡大の追加発表に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Moreover",
              "explain": "Correct: Additive transition \"Moreover\" (= in addition) smoothly introduces the company's hiring expansion.",
              "jaExplain": "正解: 追加の接続副詞 Moreover（さらに・その上）が人員採用計画を滑らかに付け加えます。",
              "explainMarks": [
                [
                  "Additive transition \"Moreover\" (= in addition) smoothly introduces the company's hiring expansion",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加の接続副詞 Moreover（さらに・その上）が人員採用計画を滑らかに付け加えます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Nonetheless",
              "explain": "Wrong: \"Nonetheless\" introduces a concession or contrast, but there is no conflict between the lab and hiring staff.",
              "jaExplain": "誤り: Nonetheless（それにもかかわらず）は逆接であり、ラボ併設と技術者採用の間に矛盾はありません。",
              "explainMarks": [
                [
                  "introduces a concession or contrast",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "逆接であり、ラボ併設と技術者採用の間に矛盾はありません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p6-04",
      "family": "f05-p6-04-instructions-cobalt-centrifuge-guide",
      "part": 6,
      "range": [
        143,
        146
      ],
      "remedialLessonId": "r6-bidirectional-insertion",
      "doc": {
        "docType": "INSTRUCTIONS",
        "genre": "instructions",
        "title": "Routine Calibration and Safe Operation Guidelines",
        "meta": [
          [
            "Document",
            "Operating & Maintenance Guide - Model V-420 Benchtop Centrifuge"
          ],
          [
            "Manufacturer",
            "Cobalt Analytical Instruments"
          ],
          [
            "Technical Support",
            "support@cobaltanalytical.com"
          ]
        ],
        "paragraphs": [
          [
            "Before powering on the Model V-420 Benchtop Centrifuge, position the chassis on a level, vibration-free workbench with at least fifteen centimeters of ",
            {
              "blank": 143
            },
            " around all rear ventilation slots to prevent motor overheating."
          ],
          [
            "Always load sample tubes in symmetrical pairs of equal mass across the rotor axis. An unbalanced load can trigger excessive spindle vibration and ",
            {
              "blank": 144
            },
            " the internal drive bearings during high-speed runs."
          ],
          [
            "After every shift, wipe the anodized rotor chamber with a lint-free cloth dampened in mild neutral detergent. Never clean the rotor chamber with abrasive solvents or chlorinated bleach, as ",
            {
              "blank": 145
            },
            " chemical agents can corrode the anodized seal and void the factory warranty."
          ],
          [
            {
              "cohesion": "backward",
              "text": "To preserve measurement accuracy, the V-420 optical speed sensor must undergo certified recalibration every twelve months."
            },
            " ",
            {
              "blank": 146
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Include that identifier when e-mailing support@cobaltanalytical.com so our technicians can verify your warranty status immediately."
            }
          ]
        ]
      },
      "blanks": [
        {
          "id": "f05-q143",
          "family": "f05-p6-q143-wordform-clearance",
          "number": 143,
          "isInsertion": false,
          "correctKey": "C",
          "skill": "part6.word-form.noun-after-of-clearance",
          "skillTag": "Word Form: Noun After of (clearance)",
          "jaSkillTag": "品詞: 前置詞ofの後ろの名詞 (clearance)",
          "patternId": "p6.word-form-grammar",
          "evidence": "at least fifteen centimeters of ------- around all rear ventilation slots",
          "cohesionNote": "The quantity frame \"fifteen centimeters of -------\" requires an uncountable noun object; \"clearance\" means unobstructed open space around ventilation slots.",
          "jaCohesionNote": "「少なくとも15センチメートルの〜 (fifteen centimeters of -------)」の枠は前置詞 of の目的語となる不可算名詞が必要です。「空きスペース・間隔」を意味する名詞 clearance が入ります。",
          "cohesionNoteMarks": [
            [
              "\"fifteen centimeters of -------\" requires an uncountable noun object",
              "cue"
            ],
            [
              "\"clearance\" means unobstructed open space",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "前置詞 of の目的語となる不可算名詞が必要です",
              "cue"
            ],
            [
              "「空きスペース・間隔」を意味する名詞 clearance が入ります",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "clear",
              "explain": "Wrong: Adjective or verb \"clear\" cannot fill the noun slot following \"fifteen centimeters of\".",
              "jaExplain": "誤り: 形容詞・動詞の clear は fifteen centimeters of の後ろの名詞スロットに入れません。",
              "explainMarks": [
                [
                  "cannot fill the noun slot following \"fifteen centimeters of\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "fifteen centimeters of の後ろの名詞スロットに入れません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "clearly",
              "explain": "Wrong: Adverb \"clearly\" cannot act as the object of preposition \"of\".",
              "jaExplain": "誤り: 副詞 clearly は前置詞 of の目的語にはなれません。",
              "explainMarks": [
                [
                  "Adverb \"clearly\" cannot act as the object of preposition \"of\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前置詞 of の目的語にはなれません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "clearance",
              "explain": "Correct: Noun \"clearance\" (= unobstructed gap or spacing) fits \"fifteen centimeters of clearance around all rear ventilation slots\".",
              "jaExplain": "正解: 「（機器周囲の）空きスペース・クリアランス」を表す名詞 clearance が文法・意味ともに完璧です。",
              "explainMarks": [
                [
                  "Noun \"clearance\" (= unobstructed gap or spacing) fits",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「（機器周囲の）空きスペース・クリアランス」を表す名詞 clearance が文法・意味ともに完璧です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "cleared",
              "explain": "Wrong: Past participle \"cleared\" is not a noun and cannot complete \"fifteen centimeters of\".",
              "jaExplain": "誤り: 過去分詞 cleared は名詞ではなく、fifteen centimeters of を補完できません。",
              "explainMarks": [
                [
                  "Past participle \"cleared\" is not a noun",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞ではなく、fifteen centimeters of を補完できません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q144",
          "family": "f05-p6-q144-vocab-damage",
          "number": 144,
          "isInsertion": false,
          "correctKey": "B",
          "skill": "part6.vocabulary.context-damage",
          "skillTag": "Context Vocabulary (damage drive bearings)",
          "jaSkillTag": "文脈語彙: 機器の損傷 (damage)",
          "patternId": "p6.context-vocabulary",
          "evidence": "unbalanced load can trigger excessive spindle vibration and ------- the internal drive bearings",
          "cohesionNote": "Warning context (\"An unbalanced load can trigger excessive spindle vibration and ...\") calls for the negative mechanical consequence verb \"damage\".",
          "jaCohesionNote": "「不均衡な積載は過剰な軸振動を引き起こし、内部の駆動ベアリングを〜する恐れがある」という安全警告の文脈から、物理的破損を表す動詞 damage が確定します。",
          "cohesionNoteMarks": [
            [
              "\"An unbalanced load can trigger excessive spindle vibration and ...\"",
              "cue"
            ],
            [
              "negative mechanical consequence verb \"damage\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "過剰な軸振動を引き起こし",
              "cue"
            ],
            [
              "物理的破損を表す動詞 damage が確定します",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "validate",
              "explain": "Wrong: \"Validate\" means to confirm accuracy or legality, not harm mechanical bearings.",
              "jaExplain": "誤り: validate（検証する・有効化する）は過剰振動による故障の警告文脈と合いません。",
              "explainMarks": [
                [
                  "\"Validate\" means to confirm accuracy or legality",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過剰振動による故障の警告文脈と合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "damage",
              "explain": "Correct: \"Damage\" accurately states the mechanical harm caused to internal drive bearings by excessive vibration.",
              "jaExplain": "正解: 「損傷させる」を意味する動詞 damage が過剰振動による内部部品への悪影響を的確に表します。",
              "explainMarks": [
                [
                  "\"Damage\" accurately states the mechanical harm caused to internal drive bearings",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「損傷させる」を意味する動詞 damage が過剰振動による内部部品への悪影響を的確に表します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "authorize",
              "explain": "Wrong: \"Authorize\" means to grant official permission and cannot take \"internal drive bearings\" as its object.",
              "jaExplain": "誤り: authorize（承認する・権限を与える）は機械部品のベアリングを目的語にできません。",
              "explainMarks": [
                [
                  "cannot take \"internal drive bearings\" as its object",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機械部品のベアリングを目的語にできません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "substitute",
              "explain": "Wrong: \"Substitute\" means to replace one item with another, which makes no sense as an effect of rotor vibration.",
              "jaExplain": "誤り: substitute（代替する）は振動によってベアリングが傷む結果を表せません。",
              "explainMarks": [
                [
                  "makes no sense as an effect of rotor vibration",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "振動によってベアリングが傷む結果を表せません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q145",
          "family": "f05-p6-q145-anaphoric-such-agents",
          "number": 145,
          "isInsertion": false,
          "correctKey": "D",
          "skill": "part6.anaphoric.summary-determiner-such",
          "skillTag": "Anaphoric Summary Determiner (such chemical agents)",
          "jaSkillTag": "前出語句を総称する指示語 (such chemical agents)",
          "patternId": "p6.anaphoric-reference",
          "evidence": "abrasive solvents or chlorinated bleach, as ------- chemical agents can corrode",
          "cohesionNote": "\"Such\" refers back collectively to \"abrasive solvents or chlorinated bleach\" and properly modifies the plural summary noun phrase \"chemical agents\", whereas \"this\", \"that\", and \"each\" require singular nouns.",
          "jaCohesionNote": "直前の abrasive solvents or chlorinated bleach（研磨溶剤や塩素系漂白剤）を「そのような化学薬品」とまとめて受け、複数名詞 chemical agents に接続できるのは such だけです。this / that / each は単数名詞専用です。",
          "cohesionNoteMarks": [
            [
              "refers back collectively to \"abrasive solvents or chlorinated bleach\"",
              "cue"
            ],
            [
              "modifies the plural summary noun phrase \"chemical agents\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前の abrasive solvents or chlorinated bleach（研磨溶剤や塩素系漂白剤）を「そのような化学薬品」とまとめて受け",
              "cue"
            ],
            [
              "複数名詞 chemical agents に接続できるのは such だけです",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "this",
              "explain": "Wrong: Singular determiner \"this\" disagrees with the plural noun phrase \"chemical agents\".",
              "jaExplain": "誤り: 単数限定詞 this は複数名詞句 chemical agents と数が一致しません。",
              "explainMarks": [
                [
                  "Singular determiner \"this\" disagrees with the plural noun phrase \"chemical agents\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "複数名詞句 chemical agents と数が一致しません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "that",
              "explain": "Wrong: Singular \"that\" cannot precede plural \"chemical agents\".",
              "jaExplain": "誤り: 単数限定詞 that は複数名詞 chemical agents の前には置けません。",
              "explainMarks": [
                [
                  "Singular \"that\" cannot precede plural \"chemical agents\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "複数名詞 chemical agents の前には置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "each",
              "explain": "Wrong: \"Each\" requires a singular countable noun (\"each chemical agent\"), not plural \"chemical agents\".",
              "jaExplain": "誤り: each の直後は単数可算名詞が必要であり、複数形 chemical agents には続けられません。",
              "explainMarks": [
                [
                  "\"Each\" requires a singular countable noun",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "単数可算名詞が必要であり、複数形 chemical agents には続けられません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "such",
              "explain": "Correct: Anaphoric determiner \"such\" (= of the harsh kind just mentioned) modifies plural \"chemical agents\" cleanly.",
              "jaExplain": "正解: 前述の溶剤・漂白剤を総称する such（そのような）が複数名詞 chemical agents を正しく修飾します。",
              "explainMarks": [
                [
                  "Anaphoric determiner \"such\" (= of the harsh kind just mentioned) modifies plural \"chemical agents\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前述の溶剤・漂白剤を総称する such（そのような）が複数名詞 chemical agents を正しく修飾します",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q146",
          "family": "f05-p6-q146-insertion-closing-serial",
          "number": 146,
          "isInsertion": true,
          "correctKey": "A",
          "skill": "part6.sentence-insertion.bidirectional-closing",
          "skillTag": "Bidirectional Sentence Insertion (Closing)",
          "jaSkillTag": "前後文脈で解く一文挿入 (終盤段落)",
          "patternId": "p6.sentence-insertion",
          "evidence": "must undergo certified recalibration every twelve months ... Include that identifier when e-mailing support@cobaltanalytical.com",
          "cohesionNote": "The preceding sentence mandates annual recalibration, and the closing sentence instructs \"Include that identifier when e-mailing\"; only (A) connects \"Before scheduling service\" backward and supplies \"the eight-digit serial code\" as the referent for \"that identifier\".",
          "jaCohesionNote": "直前で年次再校正の必要性を述べ、最終文が Include that identifier（その識別番号を添えて）で始まります。Before scheduling service で校正予約につながり、the eight-digit serial code で that identifier の先行詞を示す (A) が正解です。",
          "cohesionNoteMarks": [
            [
              "mandates annual recalibration",
              "cue"
            ],
            [
              "instructs \"Include that identifier when e-mailing\"",
              "cue"
            ],
            [
              "connects \"Before scheduling service\" backward and supplies \"the eight-digit serial code\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前で年次再校正の必要性を述べ",
              "cue"
            ],
            [
              "最終文が Include that identifier（その識別番号を添えて）で始まります",
              "cue"
            ],
            [
              "the eight-digit serial code で that identifier の先行詞を示す (A) が正解です",
              "answer"
            ]
          ],
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Before scheduling service, locate the eight-digit serial code stamped beneath the chassis.",
              "explain": "Correct: \"Before scheduling service\" follows the recalibration rule, and \"the eight-digit serial code\" directly supplies the antecedent for \"that identifier\".",
              "jaExplain": "正解: Before scheduling service が年次校正の依頼につながり、the eight-digit serial code が直後の that identifier を完璧に受け渡します。",
              "explainMarks": [
                [
                  "\"Before scheduling service\" follows the recalibration rule, and \"the eight-digit serial code\" directly supplies the antecedent for \"that identifier\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Before scheduling service が年次校正の依頼につながり、the eight-digit serial code が直後の that identifier を完璧に受け渡します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Additional plastic test-tube racks may be purchased in assorted sizes next autumn.",
              "explain": "Wrong: Buying test-tube racks next autumn ignores annual sensor calibration and provides no code for \"that identifier\".",
              "jaExplain": "誤り: 試験管ラックの追加販売は再校正と無関係で、直後の that identifier が指す番号もありません。",
              "explainMarks": [
                [
                  "provides no code for \"that identifier\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の that identifier が指す番号もありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Unopened reagent bottles should be stored upright inside a temperature-controlled cabinet.",
              "explain": "Wrong: Reagent storage instructions break the service-booking sequence and leave \"that identifier\" without an antecedent.",
              "jaExplain": "誤り: 試薬ボトルの保管方法は校正手続きから外れており、that identifier の先行詞が欠落します。",
              "explainMarks": [
                [
                  "leave \"that identifier\" without an antecedent",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "that identifier の先行詞が欠落します",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Most laboratory technicians prefer digital spreadsheets when plotting daily room humidity trends.",
              "explain": "Wrong: Plotting room humidity spreadsheets is unrelated to centrifuge recalibration and introduces no identifier.",
              "jaExplain": "誤り: 室温・湿度の記録習慣は遠心分離機の再校正と無関係で、直後の that identifier につながりません。",
              "explainMarks": [
                [
                  "unrelated to centrifuge recalibration and introduces no identifier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の that identifier につながりません",
                  "trap"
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
      "id": "f05-p7-s01",
      "part": 7,
      "family": "f05-p7-s01-ridgeway-lab-shipment",
      "setType": "single",
      "range": [
        147,
        148
      ],
      "docs": [
        {
          "id": "f05-p7-s01-doc",
          "tabLabel": "Shipping Confirmation",
          "genre": "invoice",
          "badge": "ORDER & SHIPPING CONFIRMATION",
          "title": "Ridgeway Lab Supplies Corp. - Shipment Confirmation #RLS-55910",
          "meta": [
            [
              "Customer",
              "Naomi Sato, Southgate Clinical Diagnostics (n.sato@southgateclinic.org)"
            ],
            [
              "Dispatch Date",
              "Wednesday, June 3"
            ],
            [
              "Carrier",
              "Swiftlane Regional Freight (Tracking #SRF-804129)"
            ]
          ],
          "paragraphs": [
            "Thank you for your recent supply order with Ridgeway Lab Supplies Corp. Your main parcel has departed our Columbus distribution hub via Swiftlane Regional Freight and is scheduled to arrive on Friday, June 5, before 3:00 P.M."
          ],
          "table": {
            "headers": [
              "Catalog Code",
              "Item Description",
              "Qty",
              "Status"
            ],
            "rows": [
              [
                "RL-204",
                "Insulated Cold-Pack Reagent Kits (Box of 12)",
                "4",
                "Shipped (Parcel 1 of 1)"
              ],
              [
                "RL-318",
                "Borosilicate Sample Vials, 20 mL (Case of 100)",
                "3",
                "Shipped (Parcel 1 of 1)"
              ],
              [
                "RL-512",
                "Sterile Pipette Filter Tips (Case of 10)",
                "2",
                "Backordered - Ships June 11"
              ]
            ]
          },
          "bullets": [
            "Backorder Notice: Your Sterile Pipette Filter Tips (RL-512) are temporarily out of stock and will ship separately on Thursday, June 11, at no extra freight charge.",
            "Handling Requirement: Insulated Cold-Pack Reagent Kits must be placed in 2 to 8 degrees Celsius cold storage within four hours of delivery.",
            "Damage Claims: Inspect all cartons upon arrival; transit damage must be reported with photographs to orders@ridgewaylabsupplies.com within 48 hours of receipt."
          ],
          "footerNote": "Questions about your shipment? Contact Ridgeway Lab Supplies Corp. at orders@ridgewaylabsupplies.com or (614) 555-0192."
        }
      ],
      "questions": [
        {
          "id": "f05-q147",
          "family": "f05-q147-ridgeway-backorder-detail",
          "number": 147,
          "docIndex": 0,
          "prompt": "What is indicated about the sterile pipette filter tips on Ms. Sato's order?",
          "skill": "p7.detail.order-status",
          "skillTag": "Order Status Detail",
          "jaSkillTag": "注文状況の詳細把握",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Backordered - Ships June 11",
            "will ship separately on Thursday, June 11, at no extra freight charge."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "They were canceled because the warehouse discontinued that catalog item.",
              "explain": "Wrong: The tips were not canceled or discontinued; the notice says they are temporarily out of stock and scheduled to ship on June 11.",
              "jaExplain": "誤り: ピペットフィルターチップはキャンセルも廃番にもなっておらず、一時欠品のため6月11日に別便発送と案内されています。",
              "explainMarks": [
                [
                  "not canceled or discontinued",
                  "trap"
                ],
                [
                  "scheduled to ship on June 11",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "キャンセルも廃番にもなっておらず",
                  "trap"
                ],
                [
                  "6月11日に別便発送と案内されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They will be dispatched later without any additional delivery fee.",
              "explain": "Correct: Bullet 1 states that the backordered pipette filter tips will ship separately on June 11 at no extra freight charge.",
              "jaExplain": "正解: 箇条書き1に、欠品中のピペットフィルターチップは6月11日に追加送料なしで別便発送されると明記されています。",
              "explainMarks": [
                [
                  "Bullet 1 states",
                  "cue"
                ],
                [
                  "ship separately on June 11 at no extra freight charge",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "箇条書き1に",
                  "cue"
                ],
                [
                  "6月11日に追加送料なしで別便発送されると明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They are already packed inside the parcel arriving this Friday.",
              "explain": "Wrong: Only the reagent kits and borosilicate sample vials are in Parcel 1 arriving June 5; the pipette tips are backordered.",
              "jaExplain": "誤り: 6月5日着の荷物に含まれるのは試薬キットとサンプルバイアルのみで、ピペットチップは後日発送です。",
              "explainMarks": [
                [
                  "Only the reagent kits and borosilicate sample vials are in Parcel 1",
                  "trap"
                ],
                [
                  "pipette tips are backordered",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "試薬キットとサンプルバイアルのみで",
                  "trap"
                ],
                [
                  "ピペットチップは後日発送です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They must be stored under refrigeration immediately upon arriving on site.",
              "explain": "Wrong: The four-hour refrigeration requirement applies to the Insulated Cold-Pack Reagent Kits, not to the pipette filter tips.",
              "jaExplain": "誤り: 到着後4時間以内の冷蔵保管が必要なのは保冷試薬キットであり、ピペットチップではありません。",
              "explainMarks": [
                [
                  "applies to the Insulated Cold-Pack Reagent Kits",
                  "trap"
                ],
                [
                  "not to the pipette filter tips",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冷蔵保管が必要なのは保冷試薬キットであり",
                  "trap"
                ],
                [
                  "ピペットチップではありません",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q148",
          "family": "f05-q148-ridgeway-damage-action",
          "number": 148,
          "docIndex": 0,
          "prompt": "What should Ms. Sato do if a carton shows damage upon delivery?",
          "skill": "p7.action.claim-procedure",
          "skillTag": "Claim Procedure Scan",
          "jaSkillTag": "破損報告手順の確認",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "transit damage must be reported with photographs to orders@ridgewaylabsupplies.com within 48 hours of receipt."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Refuse the entire shipment and return it to the driver.",
              "explain": "Wrong: The notice never advises refusing the delivery; it instructs customers to inspect cartons and file an e-mail damage report.",
              "jaExplain": "誤り: 受け取り拒否やドライバーへの返送という指示はなく、到着確認後にメールで破損報告するよう記載されています。",
              "explainMarks": [
                [
                  "never advises refusing the delivery",
                  "trap"
                ],
                [
                  "file an e-mail damage report",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受け取り拒否やドライバーへの返送という指示はなく",
                  "trap"
                ],
                [
                  "メールで破損報告するよう記載されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call Swiftlane Regional Freight before opening the insulated reagent boxes.",
              "explain": "Wrong: Damage claims go by e-mail to Ridgeway Lab Supplies Corp., not by telephone to Swiftlane Regional Freight.",
              "jaExplain": "誤り: 破損報告の連絡先は配送業者への電話ではなく、発送元へのメール送信と指定されています。",
              "explainMarks": [
                [
                  "go by e-mail to Ridgeway Lab Supplies Corp.",
                  "cue"
                ],
                [
                  "not by telephone to Swiftlane Regional Freight",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送業者への電話ではなく",
                  "trap"
                ],
                [
                  "発送元へのメール送信と指定されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Wait until the backordered second parcel arrives to file one claim.",
              "explain": "Wrong: Waiting until June 11 would miss the strict 48-hour reporting window after receiving the June 5 shipment.",
              "jaExplain": "誤り: 6月11日の後続便を待つと、受取後48時間以内という報告期限を過ぎてしまいます。",
              "explainMarks": [
                [
                  "miss the strict 48-hour reporting window",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受取後48時間以内という報告期限を過ぎてしまいます",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "E-mail photographic proof of the damage within two days of arrival.",
              "explain": "Correct: Paraphrases Bullet 3, which requires reporting transit damage with photographs by e-mail within 48 hours (two days) of receipt.",
              "jaExplain": "正解: 箇条書き3の「受取後48時間（2日）以内に写真付きでメール報告する」という条件を正確に言い換えています。",
              "explainMarks": [
                [
                  "Paraphrases Bullet 3",
                  "cue"
                ],
                [
                  "reporting transit damage with photographs by e-mail within 48 hours",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受取後48時間（2日）以内に写真付きでメール報告する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s02",
      "part": 7,
      "family": "f05-p7-s02-suncrest-roasting-coupon",
      "setType": "single",
      "range": [
        149,
        150
      ],
      "docs": [
        {
          "id": "f05-p7-s02-doc",
          "tabLabel": "Promotional Flyer",
          "genre": "ad",
          "badge": "AUTUMN ROASTERY OFFER · SAVINGS VOUCHER",
          "title": "Suncrest Roasting Collective - Harvest Blend Tasting & Savings Pass",
          "subtitle": "Small-Batch Single-Origin Coffees Roasted Weekly in Portland and Tacoma",
          "paragraphs": [
            "Celebrate the autumn harvest with our new single-origin releases from Guatemala and Ethiopia. Present this voucher at our Portland or Tacoma tasting bar during October to enjoy $8 off any purchase of two 12-ounce whole-bean bags, or receive a complimentary three-cup pour-over flight with any in-store purchase of $30 or more."
          ],
          "bullets": [
            "Saturday Morning Cupping Workshops: Every Saturday at 9:30 A.M., Head Roaster Victor Ramirez leads a 45-minute guided aroma and tasting session. Attendance is free for active quarterly bean subscribers and $15 for walk-in visitors.",
            "Voucher Terms: Redeemable in person only at our Portland and Tacoma roasteries; not valid for online shipping orders.",
            "Restrictions: Limit one voucher per household. Cannot be combined with quarterly subscription discounts or loyalty stamp cards. Offer expires Saturday, October 31, at 6:00 P.M."
          ],
          "footerNote": "Questions or private group tastings? E-mail hello@suncrestroasting.com or visit either tasting bar Tuesday through Sunday, 8:00 A.M. to 6:00 P.M."
        }
      ],
      "questions": [
        {
          "id": "f05-q149",
          "family": "f05-q149-suncrest-voucher-restriction",
          "number": 149,
          "docIndex": 0,
          "prompt": "What restriction applies to the Suncrest Roasting Collective savings voucher?",
          "skill": "p7.fine-print.coupon-rules",
          "skillTag": "Voucher Fine-Print Scan",
          "jaSkillTag": "クーポン適用条件の確認",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Redeemable in person only at our Portland and Tacoma roasteries; not valid for online shipping orders.",
            "Cannot be combined with quarterly subscription discounts or loyalty stamp cards."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "It must be redeemed in store and cannot stack with subscriber discounts.",
              "explain": "Correct: Bullets 2 and 3 confirm that the voucher is valid in person only at the Portland and Tacoma shops and cannot be combined with quarterly subscription discounts.",
              "jaExplain": "正解: 箇条書き2・3に、ポートランドまたはタコマ店舗での店頭利用限定であり、定期購入割引と併用不可と明記されています。",
              "explainMarks": [
                [
                  "valid in person only",
                  "answer"
                ],
                [
                  "cannot be combined with quarterly subscription discounts",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "店頭利用限定であり",
                  "answer"
                ],
                [
                  "定期購入割引と併用不可と明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It applies exclusively to online orders placed before the middle of October.",
              "explain": "Wrong: Bullet 2 explicitly states the voucher is not valid for online shipping orders, and Bullet 3 extends validity through October 31.",
              "jaExplain": "誤り: オンライン配送注文には利用不可であり、有効期限も10月中旬ではなく10月31日午後6時までです。",
              "explainMarks": [
                [
                  "not valid for online shipping orders",
                  "trap"
                ],
                [
                  "extends validity through October 31",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オンライン配送注文には利用不可であり",
                  "trap"
                ],
                [
                  "10月31日午後6時までです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It can only be redeemed on Saturday mornings after attending a cupping workshop.",
              "explain": "Wrong: No workshop attendance is required to use the voucher, and the tasting bars are open Tuesday through Sunday all month.",
              "jaExplain": "誤り: 試飲ワークショップへの参加は条件ではなく、火曜から日曜の営業時間内に利用できます。",
              "explainMarks": [
                [
                  "No workshop attendance is required",
                  "trap"
                ],
                [
                  "open Tuesday through Sunday",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "試飲ワークショップへの参加は条件ではなく",
                  "trap"
                ],
                [
                  "火曜から日曜の営業時間内に利用できます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It requires customers to buy at least three bags of single-origin beans.",
              "explain": "Wrong: The $8 discount requires purchasing two 12-ounce bags, not three, and the complimentary flight requires spending $30 or more.",
              "jaExplain": "誤り: 8ドル割引の条件は12オンス豆の2袋購入であり、3袋購入ではありません。",
              "explainMarks": [
                [
                  "requires purchasing two 12-ounce bags",
                  "cue"
                ],
                [
                  "not three",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2袋購入であり",
                  "cue"
                ],
                [
                  "3袋購入ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q150",
          "family": "f05-q150-suncrest-cupping-eligibility",
          "number": 150,
          "docIndex": 0,
          "prompt": "Who may join Mr. Ramirez's Saturday tasting sessions at no cost?",
          "skill": "p7.detail.eligibility",
          "skillTag": "Eligibility Paraphrase",
          "jaSkillTag": "無料対象者の言い換え把握",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Attendance is free for active quarterly bean subscribers and $15 for walk-in visitors."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "First-time walk-in visitors who arrive before 9:00 A.M.",
              "explain": "Wrong: Walk-in visitors pay $15 per session, and no early-arrival fee waiver is mentioned.",
              "jaExplain": "誤り: 当日参加の来店客は15ドルかかり、早朝到着による無料特典は記載されていません。",
              "explainMarks": [
                [
                  "Walk-in visitors pay $15 per session",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "当日参加の来店客は15ドルかかり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Shoppers who present a completed loyalty stamp card.",
              "explain": "Wrong: Loyalty stamp cards are mentioned only under voucher exclusions, not as free entry to Saturday cupping workshops.",
              "jaExplain": "誤り: スタンプカードはクーポンの併用不可項目で言及されているだけで、ワークショップ無料参加の条件ではありません。",
              "explainMarks": [
                [
                  "mentioned only under voucher exclusions",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クーポンの併用不可項目で言及されているだけで",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Customers enrolled in the quarterly coffee bean subscription.",
              "explain": "Correct: Directly paraphrases Bullet 1, which notes that attendance is free for active quarterly bean subscribers.",
              "jaExplain": "正解: 箇条書き1の「有効な四半期豆定期購入会員は参加無料」を正確に言い換えています。",
              "explainMarks": [
                [
                  "Directly paraphrases Bullet 1",
                  "cue"
                ],
                [
                  "attendance is free for active quarterly bean subscribers",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "有効な四半期豆定期購入会員は参加無料",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Guests who spend at least $30 at the tasting bar.",
              "explain": "Wrong: Spending $30 or more unlocks a complimentary pour-over flight with the voucher, not free admission to Saturday workshops.",
              "jaExplain": "誤り: 30ドル以上の店頭購入で得られるのはクーポンによる無料テイスティングセットであり、土曜講座の無料参加ではありません。",
              "explainMarks": [
                [
                  "unlocks a complimentary pour-over flight",
                  "trap"
                ],
                [
                  "not free admission to Saturday workshops",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クーポンによる無料テイスティングセットであり",
                  "trap"
                ],
                [
                  "土曜講座の無料参加ではありません",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s03",
      "part": 7,
      "family": "f05-p7-s03-timberbrook-vault-memo",
      "setType": "single",
      "range": [
        151,
        153
      ],
      "docs": [
        {
          "id": "f05-p7-s03-doc",
          "tabLabel": "Internal Memo",
          "genre": "memo",
          "badge": "INTERNAL FACILITY MEMORANDUM",
          "title": "Climate-Control Sensor Replacement in Vault Wing B",
          "meta": [
            [
              "To",
              "All Curatorial & Digitization Staff, Timberbrook Civic Archives"
            ],
            [
              "From",
              "Hannah Whitaker, Building Operations Manager"
            ],
            [
              "Date",
              "Wednesday, February 18"
            ],
            [
              "Subject",
              "Temporary Access Restrictions for Vault Wing B on February 23"
            ]
          ],
          "paragraphs": [
            "On Monday, February 23, external climate-control technicians will replace four aging humidity sensors inside Vault Wing B between 7:00 A.M. and 1:00 P.M. To maintain stable archival air pressure during the work, electronic badge entry to Vault Wing B will be suspended throughout those six hours.",
            "Digitization staff who have municipal survey maps or ledger volumes scheduled for Monday morning scanning must retrieve those folders from Vault Wing B no later than 4:30 P.M. on Friday, February 20. Pulled materials should be transferred to the temporary climate cabinet in Room 108, where Preservation Lead Kenji Takahashi will log each folder on the transfer clipboard.",
            "Mr. Takahashi will also accompany the technicians during final re-pressurization at 1:00 P.M. and confirm when standard vault access resumes. Please note that Public Reading Room A, the basement microfilm desk, and the administrative offices on Floor 2 will remain open on their regular Monday schedule."
          ],
          "footerNote": "Direct urgent facility inquiries to facilities@timberbrookarchives.org or extension 412."
        }
      ],
      "questions": [
        {
          "id": "f05-q151",
          "family": "f05-q151-timberbrook-memo-purpose",
          "number": 151,
          "docIndex": 0,
          "prompt": "What is the main purpose of the memorandum?",
          "skill": "p7.purpose.memo",
          "skillTag": "Memo Main Purpose",
          "jaSkillTag": "社内メモの主目的把握",
          "patternId": "p7.main-purpose-audience",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Temporary Access Restrictions for Vault Wing B on February 23",
            "replace four aging humidity sensors inside Vault Wing B between 7:00 A.M. and 1:00 P.M."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "To announce the permanent relocation of archival maps to Room 108",
              "explain": "Wrong: Room 108 is only a temporary holding cabinet for folders needed on Monday morning, not a permanent relocation.",
              "jaExplain": "誤り: 108号室は月曜午前に必要な資料を一時保管する場所であり、恒久的な移転ではありません。",
              "explainMarks": [
                [
                  "only a temporary holding cabinet",
                  "trap"
                ],
                [
                  "not a permanent relocation",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一時保管する場所であり",
                  "cue"
                ],
                [
                  "恒久的な移転ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To recruit additional digitization technicians for an upcoming map project",
              "explain": "Wrong: The memo addresses current digitization staff about retrieving files early; no hiring or recruitment is mentioned.",
              "jaExplain": "誤り: 現職のデジタル化スタッフへの事前持ち出し連絡であり、新規採用の記載はありません。",
              "explainMarks": [
                [
                  "no hiring or recruitment is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新規採用の記載はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To notify the public that Reading Room A will close on Monday",
              "explain": "Wrong: Paragraph 3 confirms that Public Reading Room A will stay open on its regular schedule, and the memo is sent internally to staff.",
              "jaExplain": "誤り: 閲覧室Aは通常どおり開室し、宛先も一般利用者ではなく館内スタッフです。",
              "explainMarks": [
                [
                  "Public Reading Room A will stay open",
                  "trap"
                ],
                [
                  "sent internally to staff",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "閲覧室Aは通常どおり開室し",
                  "trap"
                ],
                [
                  "館内スタッフです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To inform staff about a temporary vault closure for sensor maintenance",
              "explain": "Correct: Summarizes the subject line and paragraph 1, alerting staff that Vault Wing B badge access is suspended February 23 for humidity-sensor replacement.",
              "jaExplain": "正解: 件名と第1段落の要旨どおり、2月23日の湿度センサー交換に伴う書庫B棟の一時入室制限を職員へ周知するメモです。",
              "explainMarks": [
                [
                  "Vault Wing B badge access is suspended February 23 for humidity-sensor replacement",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2月23日の湿度センサー交換に伴う書庫B棟の一時入室制限を職員へ周知するメモです",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q152",
          "family": "f05-q152-timberbrook-staff-action",
          "number": 152,
          "docIndex": 0,
          "prompt": "What are digitization staff instructed to do by Friday, February 20?",
          "skill": "p7.action.deadline",
          "skillTag": "Staff Deadline Action",
          "jaSkillTag": "期限付き指示の把握",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "must retrieve those folders from Vault Wing B no later than 4:30 P.M. on Friday, February 20.",
            "transferred to the temporary climate cabinet in Room 108"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Move materials needed Monday morning out of Vault Wing B into Room 108.",
              "explain": "Correct: Paragraph 2 directs staff needing Monday scanning folders to pull them by 4:30 P.M. on February 20 and transfer them to the Room 108 climate cabinet.",
              "jaExplain": "正解: 第2段落で、月曜午前にスキャン予定の資料を2月20日16時30分までに書庫B棟から取り出し、108号室の一時保管庫へ移すよう指示しています。",
              "explainMarks": [
                [
                  "pull them by 4:30 P.M. on February 20",
                  "answer"
                ],
                [
                  "transfer them to the Room 108 climate cabinet",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2月20日16時30分までに書庫B棟から取り出し",
                  "answer"
                ],
                [
                  "108号室の一時保管庫へ移すよう指示しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Submit electronic security badges to Ms. Whitaker for temporary reprogramming.",
              "explain": "Wrong: Badge access is suspended automatically during the six-hour window; staff do not surrender their badges to Ms. Whitaker.",
              "jaExplain": "誤り: カード入室が6時間停止されるだけで、職員がバッジをウィテカー氏に提出する必要はありません。",
              "explainMarks": [
                [
                  "staff do not surrender their badges",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "職員がバッジをウィテカー氏に提出する必要はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Escort external climate technicians during a preliminary inspection of Vault Wing B.",
              "explain": "Wrong: Only Mr. Takahashi is assigned to escort the technicians, and that occurs during re-pressurization at 1:00 P.M. on Monday.",
              "jaExplain": "誤り: 技術者に同行するのはタカハシ氏のみで、実施日時も金曜ではなく月曜の13時です。",
              "explainMarks": [
                [
                  "Only Mr. Takahashi is assigned to escort the technicians",
                  "trap"
                ],
                [
                  "at 1:00 P.M. on Monday",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "技術者に同行するのはタカハシ氏のみで",
                  "trap"
                ],
                [
                  "月曜の13時です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Complete all Monday scanning tasks ahead of schedule over the weekend.",
              "explain": "Wrong: Staff are not asked to work over the weekend; they simply pull folders Friday afternoon so they can scan them Monday morning.",
              "jaExplain": "誤り: 週末出勤してスキャンを済ませるのではなく、金曜午後に資料を取り出して月曜午前に作業する手順です。",
              "explainMarks": [
                [
                  "not asked to work over the weekend",
                  "trap"
                ],
                [
                  "pull folders Friday afternoon",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "週末出勤してスキャンを済ませるのではなく",
                  "trap"
                ],
                [
                  "金曜午後に資料を取り出して",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q153",
          "family": "f05-q153-timberbrook-not-affected",
          "number": 153,
          "docIndex": 0,
          "prompt": "Which of the following is NOT affected by the February 23 maintenance work?",
          "skill": "p7.not-except.elimination",
          "skillTag": "NOT Exclusion Check",
          "jaSkillTag": "NOT問題・影響外エリア確認",
          "patternId": "p7.not-except-elimination",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Public Reading Room A, the basement microfilm desk, and the administrative offices on Floor 2 will remain open on their regular Monday schedule."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Electronic badge entry into Vault Wing B during Monday morning",
              "explain": "Wrong: Paragraph 1 explicitly states that electronic badge entry to Vault Wing B is suspended from 7:00 A.M. to 1:00 P.M.",
              "jaExplain": "誤り: 書庫B棟への電子バッジ入室は月曜の7時から13時まで停止されるため、影響を受けます。",
              "explainMarks": [
                [
                  "electronic badge entry to Vault Wing B is suspended",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電子バッジ入室は月曜の7時から13時まで停止されるため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Normal Monday service at the basement microfilm desk and Reading Room A",
              "explain": "Correct: Paragraph 3 specifically confirms that Public Reading Room A, the basement microfilm desk, and Floor 2 offices will remain open on their regular schedule.",
              "jaExplain": "正解: 第3段落で、一般閲覧室A、地下マイクロフィルム窓口、2階事務室は通常の月曜スケジュールどおり開室すると明記されています。",
              "explainMarks": [
                [
                  "Public Reading Room A, the basement microfilm desk, and Floor 2 offices will remain open on their regular schedule",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一般閲覧室A、地下マイクロフィルム窓口、2階事務室は通常の月曜スケジュールどおり開室する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The timing for retrieving municipal survey maps stored in Vault Wing B",
              "explain": "Wrong: Maps needed Monday must be pulled early by 4:30 P.M. Friday instead of being retrieved on Monday morning.",
              "jaExplain": "誤り: 測量地図は月曜朝に取り出せず、金曜16時30分までに事前移動する必要があるため影響を受けます。",
              "explainMarks": [
                [
                  "must be pulled early by 4:30 P.M. Friday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜16時30分までに事前移動する必要があるため",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Mr. Takahashi's duties at 1:00 P.M. during vault re-pressurization",
              "explain": "Wrong: Paragraph 3 states that Mr. Takahashi must escort the technicians during re-pressurization at 1:00 P.M. and confirm reopening.",
              "jaExplain": "誤り: タカハシ氏は13時の再加圧作業に立ち会い再開確認を行うため、保守作業に関連する業務が発生します。",
              "explainMarks": [
                [
                  "Mr. Takahashi must escort the technicians during re-pressurization",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "再加圧作業に立ち会い再開確認を行うため",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s04",
      "part": 7,
      "family": "f05-p7-s04-silverpine-lighting-chat",
      "setType": "single",
      "range": [
        154,
        156
      ],
      "docs": [
        {
          "id": "f05-p7-s04-doc",
          "tabLabel": "Text Message Chain",
          "genre": "chat",
          "badge": "WORKPLACE CHAT · SILVERPINE STAGE LIGHTING CO.",
          "title": "Rehearsal Lighting Setup at Rosedale Symphony Hall: Owen Reynolds & Daniela Torres",
          "messages": [
            {
              "sender": "Owen Reynolds",
              "time": "3:05 P.M.",
              "alt": false,
              "text": "Hi Daniela, how is the balcony rig looking at Rosedale Symphony Hall? The stage manager wants everything powered on before the conductor's 4:45 P.M. lighting check."
            },
            {
              "sender": "Daniela Torres",
              "time": "3:07 P.M.",
              "alt": true,
              "text": "The main dimmer rack and footlights are tested and ready. Our only holdup is two overhead LED spotlights - they arrived from the warehouse with three-pin connectors instead of the five-pin cables wired along the balcony truss."
            },
            {
              "sender": "Owen Reynolds",
              "time": "3:09 P.M.",
              "alt": false,
              "text": "Rough break. Does the hall's house electrician keep spare three-to-five-pin adapters backstage?"
            },
            {
              "sender": "Daniela Torres",
              "time": "3:10 P.M.",
              "alt": true,
              "text": "Normally yes, but he locked his supply cage before heading to an off-site repair and will not be back until 5:30 P.M."
            },
            {
              "sender": "Owen Reynolds",
              "time": "3:12 P.M.",
              "alt": false,
              "text": "My van is parked five minutes away with our backup adapter case in the side compartment."
            },
            {
              "sender": "Daniela Torres",
              "time": "3:14 P.M.",
              "alt": true,
              "text": "That is a huge relief! Pull up to the North Stage Door and I will meet you beside the freight elevator so we can mount both fixtures well before four."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q154",
          "family": "f05-q154-silverpine-connector-problem",
          "number": 154,
          "docIndex": 0,
          "prompt": "What problem does Ms. Torres report at 3:07 P.M.?",
          "skill": "p7.chat.detail",
          "skillTag": "Chat Problem Detail",
          "jaSkillTag": "チャット内の不具合把握",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "two overhead LED spotlights - they arrived from the warehouse with three-pin connectors instead of the five-pin cables wired along the balcony truss."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "The main dimmer rack failed to pass its initial power test.",
              "explain": "Wrong: At 3:07 P.M., Ms. Torres confirms that the main dimmer rack and footlights are already tested and ready.",
              "jaExplain": "誤り: 3:07 P.M. の返信でメイン調光ラックとフットライトはテスト済みで準備完了と述べています。",
              "explainMarks": [
                [
                  "main dimmer rack and footlights are already tested and ready",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "テスト済みで準備完了と述べています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The warehouse forgot to include two overhead spotlights in the delivery.",
              "explain": "Wrong: Both overhead LED spotlights arrived on site; the snag is that their connectors do not match the balcony cabling.",
              "jaExplain": "誤り: スポットライト2台は届いており、問題はそのコネクター規格がバルコニー側の配線と合わない点です。",
              "explainMarks": [
                [
                  "Both overhead LED spotlights arrived on site",
                  "trap"
                ],
                [
                  "connectors do not match",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スポットライト2台は届いており",
                  "trap"
                ],
                [
                  "コネクター規格がバルコニー側の配線と合わない点です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Two spotlight units have connectors that do not fit the balcony cables.",
              "explain": "Correct: Paraphrases her 3:07 P.M. message explaining that the two overhead LED spotlights have three-pin connectors instead of five-pin cables.",
              "jaExplain": "正解: 3:07 P.M. の「天井LEDスポットライト2台が5ピン配線ではなく3ピン端子で届いた」という内容を正確に言い換えています。",
              "explainMarks": [
                [
                  "two overhead LED spotlights have three-pin connectors instead of five-pin cables",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "天井LEDスポットライト2台が5ピン配線ではなく3ピン端子で届いた",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The conductor moved the evening lighting check earlier than originally planned.",
              "explain": "Wrong: The 4:45 P.M. lighting check time was stated by Mr. Reynolds at 3:05 P.M. and was never rescheduled.",
              "jaExplain": "誤り: 16時45分の照明確認は当初からの予定であり、時刻変更の記述はありません。",
              "explainMarks": [
                [
                  "was never rescheduled",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "時刻変更の記述はありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q155",
          "family": "f05-q155-silverpine-writer-intent",
          "number": 155,
          "docIndex": 0,
          "prompt": "At 3:12 P.M., what does Mr. Reynolds most likely mean when he writes, \"My van is parked five minutes away with our backup adapter case in the side compartment\"?",
          "skill": "p7.chat.writer-intent",
          "skillTag": "Chat Writer Intention",
          "jaSkillTag": "チャット発言の意図把握",
          "patternId": "p7.chat-writer-intent",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "My van is parked five minutes away with our backup adapter case in the side compartment.",
            "Pull up to the North Stage Door and I will meet you beside the freight elevator"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "He can bring compatible adapters to the hall right away.",
              "explain": "Correct: Because the house electrician is away until 5:30 P.M., Mr. Reynolds indirectly offers to drive over with the backup adapters immediately, which Ms. Torres accepts at 3:14 P.M.",
              "jaExplain": "正解: ホール電気技師が17時30分まで不在と聞き、予備アダプターを積んだバンで今すぐ届けると暗に申し出ており、直後にトーレス氏が応じています。",
              "explainMarks": [
                [
                  "indirectly offers to drive over with the backup adapters immediately",
                  "answer"
                ],
                [
                  "Ms. Torres accepts at 3:14 P.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予備アダプターを積んだバンで今すぐ届けると暗に申し出ており",
                  "answer"
                ],
                [
                  "直後にトーレス氏が応じています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "He wants Ms. Torres to walk out and unlock his van.",
              "explain": "Wrong: Ms. Torres instructs him to pull up to the North Stage Door, showing he will drive the van there rather than sending her to walk to it.",
              "jaExplain": "誤り: トーレス氏が北側ステージ搬入口に車を寄せるよう伝えており、彼女が歩いて取りに行く話ではありません。",
              "explainMarks": [
                [
                  "instructs him to pull up to the North Stage Door",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "北側ステージ搬入口に車を寄せるよう伝えており",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "He is worried that parking near the symphony hall is unavailable.",
              "explain": "Wrong: Mentioning his van is five minutes away highlights quick delivery speed, not a complaint about parking shortages.",
              "jaExplain": "誤り: 5分の距離にいると言ったのは迅速に届けられるという意味であり、駐車場不足の懸念ではありません。",
              "explainMarks": [
                [
                  "highlights quick delivery speed",
                  "cue"
                ],
                [
                  "not a complaint about parking shortages",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "迅速に届けられるという意味であり",
                  "cue"
                ],
                [
                  "駐車場不足の懸念ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "He left the adapter case locked inside the house electrician's cage.",
              "explain": "Wrong: The backup adapter case is in the side compartment of his own van, completely separate from the electrician's locked cage.",
              "jaExplain": "誤り: 予備アダプターケースは電気技師の保管庫ではなく、レイノルズ氏自身のバンの側面収納にあります。",
              "explainMarks": [
                [
                  "in the side compartment of his own van",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電気技師の保管庫ではなく",
                  "trap"
                ],
                [
                  "バンの側面収納にあります",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q156",
          "family": "f05-q156-silverpine-meeting-spot",
          "number": 156,
          "docIndex": 0,
          "prompt": "Where does Ms. Torres say she will meet Mr. Reynolds?",
          "skill": "p7.action.location",
          "skillTag": "Next Action Location",
          "jaSkillTag": "待ち合わせ場所の把握",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "Pull up to the North Stage Door and I will meet you beside the freight elevator"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Inside the locked backstage electrical supply cage",
              "explain": "Wrong: The house electrician locked the supply cage and will not return until 5:30 P.M.",
              "jaExplain": "誤り: バックステージの電気資材庫は施錠されており、技師は17時30分まで戻りません。",
              "explainMarks": [
                [
                  "house electrician locked the supply cage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電気資材庫は施錠されており",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At the conductor's podium on the main stage",
              "explain": "Wrong: The conductor is only mentioned regarding the 4:45 P.M. lighting check, not as a meeting spot.",
              "jaExplain": "誤り: 指揮者は16時45分の照明確認の文脈で出ただけで、合流場所ではありません。",
              "explainMarks": [
                [
                  "only mentioned regarding the 4:45 P.M. lighting check",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "16時45分の照明確認の文脈で出ただけで",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Along the upper balcony truss near the spotlights",
              "explain": "Wrong: Although they will mount the spotlights on the balcony truss afterward, Ms. Torres will meet him downstairs by the freight elevator.",
              "jaExplain": "誤り: バルコニートラスは照明の設置場所であり、合流場所として指定されたのは搬入口の貨物エレベーター横です。",
              "explainMarks": [
                [
                  "meet him downstairs by the freight elevator",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "照明の設置場所であり",
                  "trap"
                ],
                [
                  "貨物エレベーター横です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Next to the freight elevator near the North Stage Door",
              "explain": "Correct: Directly matches Ms. Torres's 3:14 P.M. instruction to pull up to the North Stage Door and meet beside the freight elevator.",
              "jaExplain": "正解: 3:14 P.M. の「北側ステージドアに車を寄せ、貨物エレベーターの横で合流する」という指示と完全に一致します。",
              "explainMarks": [
                [
                  "pull up to the North Stage Door and meet beside the freight elevator",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "北側ステージドアに車を寄せ、貨物エレベーターの横で合流する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s05",
      "part": 7,
      "family": "f05-p7-s05-vanguard-acoustic-review",
      "setType": "single",
      "range": [
        157,
        159
      ],
      "docs": [
        {
          "id": "f05-p7-s05-doc",
          "tabLabel": "Customer Review",
          "genre": "review",
          "badge": "VERIFIED BUYER REVIEW · 4 / 5 STARS",
          "title": "Vanguard QuietDesk M4 Acoustic Desk Partition",
          "meta": [
            [
              "Reviewer",
              "Priya Verma (Verma Editorial Studio)"
            ],
            [
              "Date Posted",
              "April 19"
            ],
            [
              "Manufacturer",
              "Vanguard Acoustic Solutions"
            ]
          ],
          "paragraphs": [
            "We ordered six QuietDesk M4 partitions for our open-plan copyediting office after street utility work outside made phone interviews with authors nearly impossible. The dense recycled-felt panels noticeably muffle keyboard clatter and background conversation, and the padded screw clamps attach securely without requiring any drilling into our solid oak desks.",
            "My only reason for deducting one star is a quality-control slip out of the box: two of the twelve metal brackets arrived with stripped thumbscrews, leaving two workstations unassembled on delivery day. Fortunately, when I contacted Vanguard Acoustic Solutions, support specialist Toby Walsh dispatched replacement brackets by overnight courier the next morning at zero cost.",
            "One practical tip for prospective buyers: the standard clamp jaw opens to a maximum of 2.2 inches. Anyone outfitting thick butcher-block tables or desks with deep front aprons will need to add the separate wide-jaw mounting kit at checkout."
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q157",
          "family": "f05-q157-vanguard-purchase-reason",
          "number": 157,
          "docIndex": 0,
          "prompt": "Why did Ms. Verma buy the QuietDesk M4 partitions?",
          "skill": "p7.inference.purpose-role",
          "skillTag": "Buyer Motivation Inference",
          "jaSkillTag": "購入動機の把握",
          "patternId": "p7.role-relationship-inference",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "ordered six QuietDesk M4 partitions for our open-plan copyediting office after street utility work outside made phone interviews with authors nearly impossible."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "To protect her oak desks from scratches caused by heavy office equipment",
              "explain": "Wrong: Although the padded clamps avoid drilling into oak desks, the purchase was motivated by reducing noise during phone interviews.",
              "jaExplain": "誤り: オーク製デスクに穴を開けずに済む点は評価していますが、購入目的は電話取材時の騒音対策です。",
              "explainMarks": [
                [
                  "motivated by reducing noise during phone interviews",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "購入目的は電話取材時の騒音対策です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To cut down workplace noise during telephone interviews at her editorial studio",
              "explain": "Correct: Paragraph 1 explains she ordered six partitions for her open-plan copyediting office because street utility noise disrupted phone interviews with authors.",
              "jaExplain": "正解: 第1段落に、路上の配管工事の騒音で著者との電話取材が困難になったため、校正編集オフィスの防音対策として6台購入したと記されています。",
              "explainMarks": [
                [
                  "street utility noise disrupted phone interviews with authors",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "著者との電話取材が困難になったため、校正編集オフィスの防音対策として6台購入した",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To separate client waiting areas from a newly remodeled retail showroom",
              "explain": "Wrong: Ms. Verma runs an editorial studio with copyediting workstations, not a retail showroom.",
              "jaExplain": "誤り: ヴァーマ氏の職場は校正編集スタジオであり、小売ショールームではありません。",
              "explainMarks": [
                [
                  "runs an editorial studio",
                  "cue"
                ],
                [
                  "not a retail showroom",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "校正編集スタジオであり",
                  "cue"
                ],
                [
                  "小売ショールームではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To replace older plastic dividers whose mounting brackets had worn out",
              "explain": "Wrong: No older plastic dividers are mentioned; the damaged brackets belonged to the new shipment itself.",
              "jaExplain": "誤り: 古いプラスチック製仕切りの交換ではなく、破損していた金具は今回届いた新品の付属品です。",
              "explainMarks": [
                [
                  "No older plastic dividers are mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "古いプラスチック製仕切りの交換ではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q158",
          "family": "f05-q158-vanguard-service-resolution",
          "number": 158,
          "docIndex": 0,
          "prompt": "How did Vanguard Acoustic Solutions handle the defective brackets?",
          "skill": "p7.detail.customer-service",
          "skillTag": "Service Resolution Detail",
          "jaSkillTag": "不具合対応の詳細確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "support specialist Toby Walsh dispatched replacement brackets by overnight courier the next morning at zero cost."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "By issuing a partial refund for the two delayed workstations",
              "explain": "Wrong: No refund was issued; the company replaced the defective brackets directly via overnight delivery.",
              "jaExplain": "誤り: 一部返金ではなく、代替金具の翌日着便による無料発送で対応しています。",
              "explainMarks": [
                [
                  "No refund was issued",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一部返金ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By sending an on-site technician to assemble the remaining desks",
              "explain": "Wrong: No technician visited Verma Editorial Studio; replacement parts were shipped by courier.",
              "jaExplain": "誤り: 技術者の出張組立ではなく、交換部品をクーリエ便で送付しました。",
              "explainMarks": [
                [
                  "No technician visited Verma Editorial Studio",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "技術者の出張組立ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By shipping replacement hardware overnight free of charge",
              "explain": "Correct: Directly paraphrases Paragraph 2, where Toby Walsh sent replacement brackets by overnight courier the next morning at zero cost.",
              "jaExplain": "正解: 第2段落の「翌朝、無料かつ翌日着クーリエ便で交換用ブラケットを発送した」と一致します。",
              "explainMarks": [
                [
                  "Toby Walsh sent replacement brackets by overnight courier the next morning at zero cost",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料かつ翌日着クーリエ便で交換用ブラケットを発送した",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By upgrading the entire order to the wide-jaw mounting kit",
              "explain": "Wrong: The wide-jaw mounting kit is mentioned only in Paragraph 3 as a separate paid option for thick tables.",
              "jaExplain": "誤り: ワイドジョー取付キットは第3段落で厚天板向け別売オプションとして紹介されているだけです。",
              "explainMarks": [
                [
                  "separate paid option for thick tables",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "厚天板向け別売オプションとして紹介されているだけです",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q159",
          "family": "f05-q159-vanguard-thick-desk-tip",
          "number": 159,
          "docIndex": 0,
          "prompt": "What does Ms. Verma advise buyers who own desks thicker than 2.2 inches?",
          "skill": "p7.inference.product-caveat",
          "skillTag": "Reviewer Advice Inference",
          "jaSkillTag": "レビュアー助言の把握",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "the standard clamp jaw opens to a maximum of 2.2 inches. Anyone outfitting thick butcher-block tables or desks with deep front aprons will need to add the separate wide-jaw mounting kit at checkout."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Order the wide-jaw mounting kit separately at checkout.",
              "explain": "Correct: Because the standard clamp only opens to 2.2 inches, Paragraph 3 recommends adding the separate wide-jaw mounting kit for thicker desks.",
              "jaExplain": "正解: 標準クランプの最大開口幅は2.2インチのため、より厚い天板の場合は会計時に別売のワイドジョー取付キットを追加するよう助言しています。",
              "explainMarks": [
                [
                  "standard clamp only opens to 2.2 inches",
                  "cue"
                ],
                [
                  "adding the separate wide-jaw mounting kit for thicker desks",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大開口幅は2.2インチのため",
                  "cue"
                ],
                [
                  "会計時に別売のワイドジョー取付キットを追加するよう助言しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Drill permanent screw holes directly into the desk surface.",
              "explain": "Wrong: Ms. Verma praises the clamps specifically because they avoid drilling; she never suggests drilling into thick desks.",
              "jaExplain": "誤り: 穴あけ不要な点を長所としており、厚い机にネジ穴を開けるよう勧めてはいません。",
              "explainMarks": [
                [
                  "never suggests drilling into thick desks",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "厚い机にネジ穴を開けるよう勧めてはいません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Contact Toby Walsh to request longer thumbscrews before ordering.",
              "explain": "Wrong: Mr. Walsh replaced defective standard brackets; thick desks require adding the wide-jaw kit at checkout.",
              "jaExplain": "誤り: ウォルシュ氏が手配したのは不良金具の交換であり、厚天板には会計時のワイドジョーキット追加が必要です。",
              "explainMarks": [
                [
                  "replaced defective standard brackets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "不良金具の交換であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Choose a thinner felt panel model from another manufacturer.",
              "explain": "Wrong: The thickness limit applies to the desktop clamp jaw, not the felt panel, and she does not recommend another brand.",
              "jaExplain": "誤り: 2.2インチの制限はフェルト板ではなく机の天板厚に関するもので、他社製品は勧めていません。",
              "explainMarks": [
                [
                  "applies to the desktop clamp jaw",
                  "trap"
                ],
                [
                  "does not recommend another brand",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "机の天板厚に関するもので",
                  "trap"
                ],
                [
                  "他社製品は勧めていません",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s06",
      "part": 7,
      "family": "f05-p7-s06-tidewater-ferry-faq",
      "setType": "single",
      "range": [
        160,
        162
      ],
      "docs": [
        {
          "id": "f05-p7-s06-doc",
          "tabLabel": "Passenger Policy FAQ",
          "genre": "notice",
          "badge": "PASSENGER SERVICE POLICY & FAQ",
          "title": "Tidewater Commuter Ferry Systems - SmartCard & Boarding Guidelines",
          "meta": [
            [
              "Issued By",
              "Claire Sinclair, Passenger Services Director"
            ],
            [
              "Effective",
              "March 1"
            ],
            [
              "Support",
              "support@tidewaterferry.com"
            ]
          ],
          "paragraphs": [
            "SmartCard Commuter Fares: Regular riders who enable automatic balance reload on a registered SmartCard save 15 percent compared with single-ride ticket prices across both our Harbor Express and Bay Loop vessels. Cards can be registered online in under two minutes using the sixteen-digit serial number printed on the back. [1]",
            "Bicycles and Folding Scooters: Each ferry deck carries up to eighteen full-size bicycles on a first-come, first-served basis, with boarding priority given to passengers already queued in the marked yellow lane. Compact foldable scooters zipped inside a carry sleeve count as standard hand luggage and do not occupy bicycle rack space. [2]",
            "Weather Suspensions and Fare Credits: Whenever coastal winds exceed safe crossing limits, automated SMS alerts are sent at least 35 minutes before scheduled departure, and riders holding unused single-ride mobile tickets receive automatic account credits within 24 hours. [3] Commuters who prefer not to wait for the next sailing may also present an active SmartCard to board the designated coastal shuttle bus between terminals at no additional fare.",
            "Lost or Damaged Cards: If a registered SmartCard is misplaced or fails to scan at the gate, deactivate it immediately through your online account or at the Pier 4 Customer Kiosk. Remaining fare balances transfer automatically to a new card upon payment of a $5 replacement issuance fee. [4]"
          ],
          "footerNote": "Real-time dock status updates are posted daily on our mobile app and terminal departure boards."
        }
      ],
      "questions": [
        {
          "id": "f05-q160",
          "family": "f05-q160-tidewater-not-true",
          "number": 160,
          "docIndex": 0,
          "prompt": "Which of the following is NOT true about Tidewater Commuter Ferry Systems policies?",
          "skill": "p7.not-except.policy",
          "skillTag": "Policy NOT-Exception Scan",
          "jaSkillTag": "規約のNOT除外スキャン",
          "patternId": "p7.not-except-elimination",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "carries up to eighteen full-size bicycles on a first-come, first-served basis",
            "present an active SmartCard to board the designated coastal shuttle bus between terminals at no additional fare."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Auto-reload SmartCard users save 15 percent over single-ride fares.",
              "explain": "Wrong (True in passage): Paragraph 1 states riders with automatic reload on a registered SmartCard save 15 percent over single-ride ticket prices.",
              "jaExplain": "誤り（本文と一致）: 第1段落に、登録済みSmartCardの自動チャージ利用者は1回券より15%割引になると明記されています。",
              "explainMarks": [
                [
                  "save 15 percent over single-ride ticket prices",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1回券より15%割引になると明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Zipped foldable scooters do not count against the bicycle rack limit.",
              "explain": "Wrong (True in passage): Paragraph 2 notes that compact foldable scooters zipped in a carry sleeve count as hand luggage and do not occupy rack space.",
              "jaExplain": "誤り（本文と一致）: 第2段落に、袋に入れた折りたたみスクーターは手荷物扱いとなり自転車ラック枠を消費しないと記されています。",
              "explainMarks": [
                [
                  "count as hand luggage and do not occupy rack space",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自転車ラック枠を消費しないと記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Active SmartCard holders may ride the coastal shuttle bus during weather halts.",
              "explain": "Wrong (True in passage): Paragraph 3 confirms commuters with an active SmartCard may board the coastal shuttle bus between terminals at no extra fare.",
              "jaExplain": "誤り（本文と一致）: 第3段落で、有効なSmartCardがあれば運休時に追加運賃なしで沿岸シャトルバスへ乗車可能と述べられています。",
              "explainMarks": [
                [
                  "board the coastal shuttle bus between terminals at no extra fare",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加運賃なしで沿岸シャトルバスへ乗車可能と述べられています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Full-size bicycles must be reserved online at least one day ahead.",
              "explain": "Correct (NOT true): Paragraph 2 explicitly states that full-size bicycles are accepted on a first-come, first-served basis, not by advance online reservation.",
              "jaExplain": "正解（本文と不一致）: 第2段落に、通常サイズの自転車は最大18台まで先着順（first-come, first-served）と明記されており、事前予約制ではありません。",
              "explainMarks": [
                [
                  "accepted on a first-come, first-served basis",
                  "answer"
                ],
                [
                  "not by advance online reservation",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "先着順（first-come, first-served）と明記されており",
                  "answer"
                ],
                [
                  "事前予約制ではありません",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q161",
          "family": "f05-q161-tidewater-lost-card",
          "number": 161,
          "docIndex": 0,
          "prompt": "What happens when a registered SmartCard is reported lost?",
          "skill": "p7.detail.replacement",
          "skillTag": "Lost Card Procedure",
          "jaSkillTag": "紛失カード手続き確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Remaining fare balances transfer automatically to a new card upon payment of a $5 replacement issuance fee."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Unused commuter credit is forfeited until the start of the next month.",
              "explain": "Wrong: Paragraph 4 confirms that remaining fare balances are preserved and transfer automatically once the card is deactivated.",
              "jaExplain": "誤り: 残高は失効せず、利用停止手続きの後に新しいカードへ自動移行されます。",
              "explainMarks": [
                [
                  "remaining fare balances are preserved and transfer automatically",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "残高は失効せず",
                  "trap"
                ],
                [
                  "新しいカードへ自動移行されます",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Its remaining balance moves to a replacement card for a $5 fee.",
              "explain": "Correct: Directly paraphrases Paragraph 4, which explains that remaining fare balances transfer automatically to a new card upon paying a $5 replacement issuance fee.",
              "jaExplain": "正解: 第4段落の「5ドルの再発行手数料を支払えば残高が新カードへ自動移行する」という規定と一致します。",
              "explainMarks": [
                [
                  "remaining fare balances transfer automatically to a new card upon paying a $5 replacement issuance fee",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5ドルの再発行手数料を支払えば残高が新カードへ自動移行する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Passengers must mail the serial number receipt to Ms. Sinclair's office.",
              "explain": "Wrong: Riders deactivate lost cards online or at the Pier 4 Customer Kiosk, never by mailing receipts to Ms. Sinclair.",
              "jaExplain": "誤り: 紛失手続きはオンラインまたは第4桟橋キオスクで行い、シンクレア氏宛ての郵送は不要です。",
              "explainMarks": [
                [
                  "online or at the Pier 4 Customer Kiosk",
                  "cue"
                ],
                [
                  "never by mailing receipts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オンラインまたは第4桟橋キオスクで行い",
                  "cue"
                ],
                [
                  "郵送は不要です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The commuter receives an automatic refund to their bank within 24 hours.",
              "explain": "Wrong: The 24-hour automatic account credit applies to unused single-ride mobile tickets during weather cancellations, not lost SmartCards.",
              "jaExplain": "誤り: 24時間以内の自動クレジット返還は荒天欠航時の1回モバイル券向け規定であり、紛失カード対応ではありません。",
              "explainMarks": [
                [
                  "applies to unused single-ride mobile tickets during weather cancellations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "荒天欠航時の1回モバイル券向け規定であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q162",
          "family": "f05-q162-tidewater-sentence-insertion",
          "number": 162,
          "docIndex": 0,
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Monthly pass holders do not need to submit a refund form, since their accounts are credited a prorated day-rate whenever two or more peak sailings are canceled.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "patternId": "p7.sentence-insertion",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "riders holding unused single-ride mobile tickets receive automatic account credits within 24 hours. [3] Commuters who prefer not to wait for the next sailing"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Paragraph 1 discusses SmartCard auto-reload discounts and card registration; weather cancellations and refund credits have not been introduced yet.",
              "jaExplain": "誤り: 第1段落は自動チャージ割引とカード登録の説明であり、欠航や運賃返還の話題はまだ登場していません。",
              "explainMarks": [
                [
                  "weather cancellations and refund credits have not been introduced yet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "欠航や運賃返還の話題はまだ登場していません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Wrong: Paragraph 2 focuses solely on deck capacity for bicycles and folding scooters, making a refund-credit rule for canceled sailings off-topic.",
              "jaExplain": "誤り: 第2段落は自転車や折りたたみスクーターの乗船規則のみを扱っており、欠航時の日割りクレジットの話は文脈に合いません。",
              "explainMarks": [
                [
                  "focuses solely on deck capacity for bicycles and folding scooters",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自転車や折りたたみスクーターの乗船規則のみを扱っており",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Correct: Directly follows the cancellation-credit rule for single-ride mobile ticket holders by explaining the parallel automatic credit policy for monthly pass holders before turning to coastal shuttle options.",
              "jaExplain": "正解: 直前の「荒天欠航時の1回モバイル券への自動クレジット付与」に続けて月間定期保有者への日割り自動付与を補足し、直後のシャトルバス代替手段へ自然につながります。",
              "explainMarks": [
                [
                  "follows the cancellation-credit rule for single-ride mobile ticket holders",
                  "cue"
                ],
                [
                  "parallel automatic credit policy for monthly pass holders",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "荒天欠航時の1回モバイル券への自動クレジット付与",
                  "cue"
                ],
                [
                  "月間定期保有者への日割り自動付与を補足し",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Paragraph 4 covers deactivating and replacing lost or damaged SmartCards, unrelated to canceled peak sailings.",
              "jaExplain": "誤り: 第4段落は紛失・破損カードの利用停止と再発行に関する項目であり、ピーク便欠航の補償とは無関係です。",
              "explainMarks": [
                [
                  "unrelated to canceled peak sailings",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ピーク便欠航の補償とは無関係です",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s07",
      "part": 7,
      "family": "f05-p7-s07-redfern-nursery-group-chat",
      "setType": "single",
      "range": [
        163,
        165
      ],
      "docs": [
        {
          "id": "f05-p7-s07-doc",
          "tabLabel": "Group Chat Thread",
          "genre": "chat",
          "badge": "TEAM MESSAGING · REDFERN BOTANICAL NURSERY",
          "title": "Westbrook Civic Atrium Installation: Mei-Ling Zhang, Carlos Vasquez, Gareth Upton & Aiko Yoshida",
          "messages": [
            {
              "sender": "Mei-Ling Zhang",
              "time": "8:40 A.M.",
              "alt": false,
              "text": "Morning everyone - the Westbrook Civic Atrium curator just moved our freight-dock arrival slot up to 11:00 A.M. because a municipal press conference is scheduled in the main lobby at 1:30 P.M. How is loading coming along?"
            },
            {
              "sender": "Carlos Vasquez",
              "time": "8:42 A.M.",
              "alt": true,
              "text": "All 24 ceramic planters and bagged soil mixes are strapped inside Van 2, and I am loading the last cluster of bamboo palms now."
            },
            {
              "sender": "Gareth Upton",
              "time": "8:45 A.M.",
              "alt": false,
              "text": "One snag with the automatic drip-irrigation timers: three of our twelve programmed units failed the battery voltage check in the greenhouse. Do we have extras in the tool locker?"
            },
            {
              "sender": "Aiko Yoshida",
              "time": "8:47 A.M.",
              "alt": true,
              "text": "Just checked the supply shelves. We only have one sealed spare left, and our local irrigation wholesaler does not open its counter until 9:30 A.M."
            },
            {
              "sender": "Mei-Ling Zhang",
              "time": "8:49 A.M.",
              "alt": false,
              "text": "We can install the ten working timers this morning and fit the final two during Friday's routine maintenance check."
            },
            {
              "sender": "Carlos Vasquez",
              "time": "8:51 A.M.",
              "alt": true,
              "text": "That saves us a trip across town in rush-hour traffic."
            },
            {
              "sender": "Gareth Upton",
              "time": "8:53 A.M.",
              "alt": false,
              "text": "Agreed. I will grab that last spare from Aiko right now and place an express order for two replacements to arrive by Thursday afternoon."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q163",
          "family": "f05-q163-redfern-early-window",
          "number": 163,
          "docIndex": 0,
          "prompt": "Why was the team's delivery window at Westbrook Civic Atrium moved earlier?",
          "skill": "p7.chat.cause",
          "skillTag": "Schedule Change Reason",
          "jaSkillTag": "搬入時間前倒しの理由",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "moved our freight-dock arrival slot up to 11:00 A.M. because a municipal press conference is scheduled in the main lobby at 1:30 P.M."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "A city press briefing will take place in the main lobby at 1:30 P.M.",
              "explain": "Correct: At 8:40 A.M., Ms. Zhang explains that the curator moved freight-dock access to 11:00 A.M. because a municipal press conference starts in the main lobby at 1:30 P.M.",
              "jaExplain": "正解: 8:40 A.M. にチャン氏が、13時30分からメインロビーで市主催の記者会見が予定されているため搬入枠が11時に前倒しされたと述べています。",
              "explainMarks": [
                [
                  "municipal press conference starts in the main lobby at 1:30 P.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "13時30分からメインロビーで市主催の記者会見が予定されているため",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The freight dock closes every afternoon for routine irrigation repairs.",
              "explain": "Wrong: No regular afternoon dock closure or dock repair is mentioned; the shift is caused by a specific 1:30 P.M. press conference.",
              "jaExplain": "誤り: 搬入口の定期修理による閉鎖ではなく、13時30分の記者会見が理由です。",
              "explainMarks": [
                [
                  "No regular afternoon dock closure or dock repair is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定期修理による閉鎖ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The nursery's delivery van must be returned to another project by noon.",
              "explain": "Wrong: Van 2 is being loaded with planters and palms, and no competing afternoon van reservation is mentioned.",
              "jaExplain": "誤り: バン2を正午までに別現場へ回すという記載はありません。",
              "explainMarks": [
                [
                  "no competing afternoon van reservation is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別現場へ回すという記載はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The curator wants to inspect the irrigation timers before 9:30 A.M.",
              "explain": "Wrong: 9:30 A.M. is when the local irrigation wholesaler opens, not an inspection deadline set by the curator.",
              "jaExplain": "誤り: 9時30分は卸売業者の開店時刻であり、館長によるタイマー検品期限ではありません。",
              "explainMarks": [
                [
                  "when the local irrigation wholesaler opens",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "卸売業者の開店時刻であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q164",
          "family": "f05-q164-redfern-writer-intent",
          "number": 164,
          "docIndex": 0,
          "prompt": "At 8:51 A.M., what does Mr. Vasquez most likely mean when he writes, \"That saves us a trip across town in rush-hour traffic\"?",
          "skill": "p7.chat.writer-intent",
          "skillTag": "Group Chat Writer Intent",
          "jaSkillTag": "グループチャット意図把握",
          "patternId": "p7.chat-writer-intent",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "our local irrigation wholesaler does not open its counter until 9:30 A.M.",
            "We can install the ten working timers this morning and fit the final two during Friday's routine maintenance check.",
            "That saves us a trip across town in rush-hour traffic."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "He approves Ms. Zhang's plan so they can skip visiting the wholesaler.",
              "explain": "Correct: By installing ten working timers today and adding the final two on Friday, the crew avoids driving across town to the irrigation wholesaler at 9:30 A.M.",
              "jaExplain": "正解: 動作する10台を今朝設置し残り2台を金曜に回すチャン氏の案に賛成し、朝の渋滞の中を卸売業者へ買い出しに行かずに済むと喜んでいます。",
              "explainMarks": [
                [
                  "installing ten working timers today and adding the final two on Friday",
                  "cue"
                ],
                [
                  "avoids driving across town to the irrigation wholesaler",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "チャン氏の案に賛成し",
                  "answer"
                ],
                [
                  "卸売業者へ買い出しに行かずに済む",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "He proposes canceling today's installation at Westbrook Civic Atrium.",
              "explain": "Wrong: They are still heading to Westbrook Civic Atrium for the 11:00 A.M. slot with all 24 planters and ten working timers.",
              "jaExplain": "誤り: アトリウムへの搬入自体を中止するのではなく、予定どおり今朝10台のタイマーで設置を進めます。",
              "explainMarks": [
                [
                  "still heading to Westbrook Civic Atrium",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "搬入自体を中止するのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "He wants Ms. Yoshida to deliver the bamboo palms in a separate van.",
              "explain": "Wrong: Mr. Vasquez is already loading the bamboo palms into Van 2 himself; he is commenting on skipping the wholesaler detour.",
              "jaExplain": "誤り: バンブーパームはバスケス氏自身がバン2に積み込んでおり、ヨシダ氏に別車配送を頼む趣旨ではありません。",
              "explainMarks": [
                [
                  "already loading the bamboo palms into Van 2 himself",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バスケス氏自身がバン2に積み込んでおり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "He doubts that Van 2 will reach the atrium before 11:00 A.M.",
              "explain": "Wrong: His tone is relieved, not doubtful; skipping the wholesaler stop makes reaching the 11:00 A.M. window much easier.",
              "jaExplain": "誤り: 間に合わないと悲観しているのではなく、寄り道を省けることで11時の搬入枠に余裕ができると安堵しています。",
              "explainMarks": [
                [
                  "tone is relieved, not doubtful",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "悲観しているのではなく",
                  "trap"
                ],
                [
                  "安堵しています",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q165",
          "family": "f05-q165-redfern-upton-action",
          "number": 165,
          "docIndex": 0,
          "prompt": "What does Mr. Upton say he will do next?",
          "skill": "p7.action.speaker-tracking",
          "skillTag": "Speaker Action Tracking",
          "jaSkillTag": "発言者の次行動特定",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "I will grab that last spare from Aiko right now and place an express order for two replacements to arrive by Thursday afternoon."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Drive to the irrigation wholesaler as soon as it opens at 9:30 A.M.",
              "explain": "Wrong: The team decided to skip the trip to the wholesaler; instead, Mr. Upton will place an express order for delivery by Thursday afternoon.",
              "jaExplain": "誤り: 卸売業者へ直接出向くのをやめ、木曜午後までに届く急ぎ便で2台を注文することにしました。",
              "explainMarks": [
                [
                  "skip the trip to the wholesaler",
                  "trap"
                ],
                [
                  "place an express order",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "卸売業者へ直接出向くのをやめ",
                  "trap"
                ],
                [
                  "急ぎ便で2台を注文することにしました",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Collect the single spare timer and order two replacement units.",
              "explain": "Correct: Directly matches Mr. Upton's 8:53 A.M. message saying he will grab the last spare from Aiko and place an express order for two replacements.",
              "jaExplain": "正解: 8:53 A.M. の「アイコから最後の予備を受け取り、交換用2台を特急注文する」という発言と一致します。",
              "explainMarks": [
                [
                  "grab the last spare from Aiko and place an express order for two replacements",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アイコから最後の予備を受け取り、交換用2台を特急注文する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Help Mr. Vasquez strap the ceramic planters inside Van 2.",
              "explain": "Wrong: At 8:42 A.M., Mr. Vasquez already reported that all 24 ceramic planters were strapped inside Van 2.",
              "jaExplain": "誤り: 陶器プランター24個の固定は8:42 A.M. の時点でバスケス氏がすでに完了しています。",
              "explainMarks": [
                [
                  "all 24 ceramic planters were strapped inside Van 2",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに完了しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Call the atrium curator to ask for a later afternoon dock slot.",
              "explain": "Wrong: Nobody plans to request a later slot; the team is keeping the 11:00 A.M. arrival window.",
              "jaExplain": "誤り: 搬入枠の後ろ倒しを交渉する予定はなく、11時の搬入枠に合わせて作業します。",
              "explainMarks": [
                [
                  "keeping the 11:00 A.M. arrival window",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "11時の搬入枠に合わせて作業します",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s08",
      "part": 7,
      "family": "f05-p7-s08-zephyr-coldchain-press",
      "setType": "single",
      "range": [
        166,
        168
      ],
      "docs": [
        {
          "id": "f05-p7-s08-doc",
          "tabLabel": "Press Release",
          "genre": "press-release",
          "badge": "FOR IMMEDIATE RELEASE · LOGISTICS NEWS",
          "title": "Zephyr Cold-Chain Logistics and Seaview Orchard Cooperative Launch Zero-Emission Port Hub",
          "meta": [
            [
              "Date",
              "September 22"
            ],
            [
              "Location",
              "SEATTLE"
            ],
            [
              "Media Contact",
              "press@zephyrcoldchain.com"
            ]
          ],
          "paragraphs": [
            "SEATTLE - Zephyr Cold-Chain Logistics today announced a five-year strategic partnership with Seaview Orchard Cooperative to operate a zero-emission refrigerated transfer hub located two miles from the Port of Tacoma. The 68,000-square-foot facility is designed to consolidate fresh tree fruit from eastern Washington growers before ocean container loading.",
            "\"By pairing rooftop solar microgrids with phase-change thermal batteries, our Tacoma hub keeps palletized fruit steady at two degrees Celsius for up to 36 hours even during municipal grid outages,\" said Dr. Ingrid Zeller, Chief Sustainability Officer at Zephyr Cold-Chain Logistics. \"That resilience protects both growers' harvests and our zero-diesel operating target.\"",
            "According to Marcus Romero, Operations Vice President at Seaview Orchard Cooperative, rapid blast pre-cooling on site trims export transit spoilage by 19 percent for apples and pears shipped to Asian port terminals. Shorter dwell times between orchard packinghouses and cargo vessels also extend retail shelf life by nearly five days.",
            "Pilot pallet transfers at the Tacoma facility will begin on November 9, followed by full 24-hour commercial operations on January 18. Zephyr plans to add 45 refrigeration technician and yard-dispatch positions across Pierce County by next spring."
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q166",
          "family": "f05-q166-zephyr-press-purpose",
          "number": 166,
          "docIndex": 0,
          "prompt": "What is the main purpose of the press release?",
          "skill": "p7.purpose.press-release",
          "skillTag": "Press Release Purpose",
          "jaSkillTag": "プレスリリースの主旨把握",
          "patternId": "p7.main-purpose-audience",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "announced a five-year strategic partnership with Seaview Orchard Cooperative to operate a zero-emission refrigerated transfer hub located two miles from the Port of Tacoma."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "To report a temporary power outage at a Tacoma port terminal",
              "explain": "Wrong: Power outages are mentioned only hypothetically to illustrate how thermal batteries keep temperatures steady for 36 hours.",
              "jaExplain": "誤り: 停電は蓄熱バッテリーの36時間保持性能を示す仮定の例であり、実際の停電発生報告ではありません。",
              "explainMarks": [
                [
                  "mentioned only hypothetically",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "仮定の例であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To publicize the acquisition of Seaview Orchard Cooperative by Zephyr",
              "explain": "Wrong: Paragraph 1 describes a five-year strategic operating partnership, not a corporate acquisition or buyout.",
              "jaExplain": "誤り: 企業買収ではなく、5年間の戦略的提携による共同拠点運営の発表です。",
              "explainMarks": [
                [
                  "five-year strategic operating partnership",
                  "cue"
                ],
                [
                  "not a corporate acquisition",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "企業買収ではなく",
                  "trap"
                ],
                [
                  "5年間の戦略的提携",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To announce a joint zero-emission refrigerated hub partnership near Tacoma",
              "explain": "Correct: Captures the headline and Paragraph 1 announcement of the five-year Zephyr and Seaview Orchard Cooperative zero-emission refrigerated transfer hub near the Port of Tacoma.",
              "jaExplain": "正解: 見出しと第1段落の要旨どおり、タコマ港近郊にゼロエミッション冷蔵中継ハブを共同運営する提携の発表です。",
              "explainMarks": [
                [
                  "five-year Zephyr and Seaview Orchard Cooperative zero-emission refrigerated transfer hub near the Port of Tacoma",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タコマ港近郊にゼロエミッション冷蔵中継ハブを共同運営する提携の発表です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To invite regional orchard growers to apply for solar panel grants",
              "explain": "Wrong: Solar microgrids are installed on the Tacoma hub's rooftop; the press release mentions no grant program for growers.",
              "jaExplain": "誤り: 太陽光マイクログリッドはハブ施設の屋根設備であり、生産者向け補助金募集の記載はありません。",
              "explainMarks": [
                [
                  "mentions no grant program for growers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "補助金募集の記載はありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q167",
          "family": "f05-q167-zephyr-vocab-trims",
          "number": 167,
          "docIndex": 0,
          "prompt": "In paragraph 3, the word \"trims\" is closest in meaning to",
          "skill": "p7.vocab-in-context",
          "skillTag": "Vocabulary in Context",
          "jaSkillTag": "文脈語彙問題",
          "patternId": "p7.vocab-in-context",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "rapid blast pre-cooling on site trims export transit spoilage by 19 percent"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "decorates",
              "explain": "Wrong: 'Trim' can mean decorate in holiday contexts (e.g., trim a tree), but here the object is 'export transit spoilage by 19 percent'.",
              "jaExplain": "誤り: decorate（飾る）は別義のひっかけであり、後ろに「輸送中の傷みを19%」と続く文脈には合いません。",
              "explainMarks": [
                [
                  "object is 'export transit spoilage by 19 percent'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別義のひっかけであり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "organizes",
              "explain": "Wrong: Pre-cooling does not organize spoilage; it cuts or lowers the spoilage rate by 19 percent.",
              "jaExplain": "誤り: 予冷が傷みを「整理する」のではなく、発生率を19%削減するという意味です。",
              "explainMarks": [
                [
                  "does not organize spoilage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「整理する」のではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "divides",
              "explain": "Wrong: 'Trims ... by 19 percent' expresses a quantitative decrease, not splitting something into parts.",
              "jaExplain": "誤り: by 19 percent を伴うことから、分割ではなく数値の削減を表しています。",
              "explainMarks": [
                [
                  "expresses a quantitative decrease",
                  "cue"
                ],
                [
                  "not splitting something into parts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "分割ではなく",
                  "trap"
                ],
                [
                  "数値の削減を表しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "reduces",
              "explain": "Correct: In 'trims export transit spoilage by 19 percent', 'trims' means reduces or cuts down a measurable loss.",
              "jaExplain": "正解: trims export transit spoilage by 19 percent（輸出輸送中の腐敗を19%削減する）では、reduces（減らす）が最も近い意味です。",
              "explainMarks": [
                [
                  "'trims' means reduces or cuts down a measurable loss",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "reduces（減らす）が最も近い意味です",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q168",
          "family": "f05-q168-zephyr-january-milestone",
          "number": 168,
          "docIndex": 0,
          "prompt": "What is scheduled to begin on January 18?",
          "skill": "p7.detail.timeline",
          "skillTag": "Timeline Milestone Scan",
          "jaSkillTag": "日程マイルストーン確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Pilot pallet transfers at the Tacoma facility will begin on November 9, followed by full 24-hour commercial operations on January 18."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Initial pilot pallet transfers from eastern Washington farms",
              "explain": "Wrong: Pilot pallet transfers start earlier, on November 9, rather than January 18.",
              "jaExplain": "誤り: 試験的なパレット輸送の開始日は1月18日ではなく11月9日です。",
              "explainMarks": [
                [
                  "start earlier, on November 9",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1月18日ではなく11月9日です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Installation of rooftop solar panels and thermal batteries",
              "explain": "Wrong: No January 18 installation date is given for the solar microgrids or thermal batteries; the hub already operates pilot runs in November.",
              "jaExplain": "誤り: 太陽光設備や蓄熱バッテリーの設置開始日ではなく、施設は11月から試験稼働に入ります。",
              "explainMarks": [
                [
                  "No January 18 installation date is given",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "設置開始日ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Hiring interviews for 45 Pierce County dispatch specialists",
              "explain": "Wrong: The 45 new technician and dispatch jobs are planned to be added by next spring, with no January 18 interview date stated.",
              "jaExplain": "誤り: 45名の新規採用は来春までに完了予定とあるだけで、1月18日に面接を開始する記述はありません。",
              "explainMarks": [
                [
                  "added by next spring",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来春までに完了予定とあるだけで",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Round-the-clock commercial operations at the Tacoma transfer hub",
              "explain": "Correct: Directly paraphrases Paragraph 4, which states 'full 24-hour commercial operations on January 18' ('round-the-clock' = '24-hour').",
              "jaExplain": "正解: 第4段落の「1月18日に本格的な24時間商用稼働を開始する」を round-the-clock で正確に言い換えています。",
              "explainMarks": [
                [
                  "'full 24-hour commercial operations on January 18'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1月18日に本格的な24時間商用稼働を開始する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s09",
      "part": 7,
      "family": "f05-p7-s09-westridge-packaging-letter",
      "setType": "single",
      "range": [
        169,
        171
      ],
      "docs": [
        {
          "id": "f05-p7-s09-doc",
          "tabLabel": "Business Letter",
          "genre": "letter",
          "badge": "ACCOUNT PARTNERSHIP LETTER",
          "title": "Revised Corrugated Carton Pricing & Multi-Year Loyalty Rebate",
          "meta": [
            [
              "Date",
              "August 6"
            ],
            [
              "To",
              "Satoshi Ueda, Procurement Director, Ueda Specialty Foods Inc."
            ],
            [
              "From",
              "Rebecca Turner, Regional Account Manager, Westridge Industrial Packaging Ltd."
            ]
          ],
          "paragraphs": [
            "Dear Mr. Ueda,",
            "Following a 9 percent industry-wide increase in recycled pulpboard mill costs this quarter, Westridge Industrial Packaging Ltd. will raise its standard catalog rates for corrugated shipping cartons by 6 percent effective October 1.",
            "Because Ueda Specialty Foods Inc. has maintained Tier-1 contract partner status for seven consecutive years and exceeds 80,000 moisture-barrier cartons annually, we are pleased to freeze your current unit pricing through December 31. In addition, if you sign and return the enclosed two-year renewal addendum by Tuesday, September 15, your account will earn a 4 percent year-end volume rebate applied directly to your January statement.",
            "As a further benefit for Tier-1 partners, our new recyclable soy-ink printing option is now included with zero plate-setup fee. I would welcome the opportunity to visit your bottling plant on Wednesday, August 19, to review sample cartons featuring your updated nutrition-panel layout. Please reply to accounts@westridgepackaging.com if that date works for your team.",
            "Sincerely, Rebecca Turner, Regional Account Manager"
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q169",
          "family": "f05-q169-westridge-price-freeze",
          "number": 169,
          "docIndex": 0,
          "prompt": "Why will Ueda Specialty Foods Inc. not pay higher unit prices on October 1?",
          "skill": "p7.detail.cause",
          "skillTag": "Exemption Cause Detail",
          "jaSkillTag": "値上げ免除理由の確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Because Ueda Specialty Foods Inc. has maintained Tier-1 contract partner status for seven consecutive years and exceeds 80,000 moisture-barrier cartons annually, we are pleased to freeze your current unit pricing through December 31."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "It agreed to switch away from moisture-barrier corrugated cartons.",
              "explain": "Wrong: Ueda continues ordering over 80,000 moisture-barrier cartons annually; there is no switch away from that product.",
              "jaExplain": "誤り: 防湿段ボールからの切り替えではなく、年間8万箱超の継続発注実績が据え置きの理由です。",
              "explainMarks": [
                [
                  "no switch away from that product",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "切り替えではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It is a long-term Tier-1 partner with high annual carton volume.",
              "explain": "Correct: Paragraph 3 directly cites seven consecutive years of Tier-1 contract partner status and annual orders exceeding 80,000 cartons as the reason for freezing prices through December 31.",
              "jaExplain": "正解: 第3段落に、7年連続のTier-1契約パートナーかつ年間8万箱超の発注実績により12月31日まで単価を据え置くと明記されています。",
              "explainMarks": [
                [
                  "seven consecutive years of Tier-1 contract partner status and annual orders exceeding 80,000 cartons",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "7年連続のTier-1契約パートナーかつ年間8万箱超の発注実績",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It already paid a separate plate-setup surcharge earlier this year.",
              "explain": "Wrong: Plate-setup fees are waived for Tier-1 partners choosing soy-ink printing, not paid in advance to freeze pricing.",
              "jaExplain": "誤り: 製版費は大豆インク印刷で無料化される特典であり、値上げ回避のために前払いしたわけではありません。",
              "explainMarks": [
                [
                  "waived for Tier-1 partners choosing soy-ink printing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大豆インク印刷で無料化される特典であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It supplies recycled pulpboard directly to Westridge's paper mill.",
              "explain": "Wrong: Ueda Specialty Foods Inc. is a food bottling customer buying cartons, not a pulpboard mill supplier.",
              "jaExplain": "誤り: ウエダ社は段ボールを購入する食品メーカーであり、古紙パルプの供給元ではありません。",
              "explainMarks": [
                [
                  "food bottling customer buying cartons",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "食品メーカーであり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q170",
          "family": "f05-q170-westridge-rebate-action",
          "number": 170,
          "docIndex": 0,
          "prompt": "What must Mr. Ueda do to qualify for the 4 percent year-end rebate?",
          "skill": "p7.action.condition",
          "skillTag": "Rebate Qualification Action",
          "jaSkillTag": "リベート獲得条件の確認",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "if you sign and return the enclosed two-year renewal addendum by Tuesday, September 15, your account will earn a 4 percent year-end volume rebate"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Confirm an August 19 plant visit with Ms. Turner by e-mail.",
              "explain": "Wrong: The August 19 visit is an optional meeting to inspect soy-ink sample boxes, not a condition for the 4 percent rebate.",
              "jaExplain": "誤り: 8月19日の工場訪問はサンプル確認の提案であり、4%リベートの適用条件ではありません。",
              "explainMarks": [
                [
                  "optional meeting to inspect soy-ink sample boxes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "サンプル確認の提案であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Increase annual carton orders to 100,000 units before December 31.",
              "explain": "Wrong: No 100,000-unit quota is mentioned; Ueda already meets the Tier-1 benchmark by exceeding 80,000 cartons per year.",
              "jaExplain": "誤り: 10万箱への増量条件は書かれておらず、年間8万箱超の現行水準でTier-1基準を満たしています。",
              "explainMarks": [
                [
                  "No 100,000-unit quota is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10万箱への増量条件は書かれておらず",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Sign and send back the two-year renewal agreement by September 15.",
              "explain": "Correct: Directly matches Paragraph 3, which states the 4 percent year-end rebate is earned by signing and returning the enclosed two-year renewal addendum by September 15.",
              "jaExplain": "正解: 第3段落の「9月15日までに同封の2年間更新追補契約書に署名・返送すれば年末4%リベートを獲得できる」と一致します。",
              "explainMarks": [
                [
                  "signing and returning the enclosed two-year renewal addendum by September 15",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9月15日までに同封の2年間更新追補契約書に署名・返送すれば",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Approve the new soy-ink nutrition-panel layout prior to October 1.",
              "explain": "Wrong: Soy-ink printing is an extra no-setup-fee benefit for Tier-1 partners, not the requirement for the 4 percent rebate.",
              "jaExplain": "誤り: 大豆インク印刷はTier-1向けの追加特典であり、4%リベートの要件ではありません。",
              "explainMarks": [
                [
                  "extra no-setup-fee benefit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加特典であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q171",
          "family": "f05-q171-westridge-enclosed-item",
          "number": 171,
          "docIndex": 0,
          "prompt": "What was sent together with the letter?",
          "skill": "p7.fine-print.enclosure",
          "skillTag": "Letter Enclosure Scan",
          "jaSkillTag": "同封物のピンポイント確認",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "sign and return the enclosed two-year renewal addendum by Tuesday, September 15"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "A two-year contract renewal addendum",
              "explain": "Correct: Paragraph 3 refers specifically to 'the enclosed two-year renewal addendum', showing that document accompanied the letter.",
              "jaExplain": "正解: 第3段落に the enclosed two-year renewal addendum（同封の2年間更新追補契約書）と明記されています。",
              "explainMarks": [
                [
                  "'the enclosed two-year renewal addendum'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "the enclosed two-year renewal addendum（同封の2年間更新追補契約書）",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Sample cartons printed with soy ink",
              "explain": "Wrong: Ms. Turner offers to bring sample cartons in person during a proposed August 19 plant visit; they were not enclosed with this letter.",
              "jaExplain": "誤り: サンプル箱は8月19日の工場訪問時に持参して確認したいと提案しており、手紙への同封物ではありません。",
              "explainMarks": [
                [
                  "during a proposed August 19 plant visit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "8月19日の工場訪問時に持参して確認したい",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A revised January billing statement",
              "explain": "Wrong: The January billing statement is future; the 4 percent rebate will be credited to it only after the renewal is signed.",
              "jaExplain": "誤り: 1月の請求明細書は将来の話であり、更新契約後にリベートが反映されます。",
              "explainMarks": [
                [
                  "January billing statement is future",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "将来の話であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An industry pulpboard cost report",
              "explain": "Wrong: The 9 percent pulpboard mill cost increase is cited in one sentence; no separate cost report was enclosed.",
              "jaExplain": "誤り: パルプボード9%高騰は本文中で触れているだけで、調査報告書が同封されているわけではありません。",
              "explainMarks": [
                [
                  "no separate cost report was enclosed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "調査報告書が同封されているわけではありません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-s10",
      "part": 7,
      "family": "f05-p7-s10-saltmarsh-marine-article",
      "setType": "single",
      "range": [
        172,
        175
      ],
      "docs": [
        {
          "id": "f05-p7-s10-doc",
          "tabLabel": "Trade Article",
          "genre": "article",
          "badge": "SHIPBUILDING & TRANSIT FEATURE",
          "title": "Saltmarsh Marine Manufacturing Pioneers Modular Aluminum Hulls for Coastal Ferries",
          "meta": [
            [
              "Publication",
              "Westcoast Maritime Trade Review"
            ],
            [
              "Date",
              "November 19"
            ],
            [
              "Reporter",
              "Simon Yang"
            ]
          ],
          "paragraphs": [
            "HALIFAX - For decades, regional ferry shipyards depended on heavy welded steel hulls that required costly dry-dock rust abatement every four years and burned substantial diesel fuel on short island crossings. [1] Three years ago, Saltmarsh Marine Manufacturing broke with tradition by shifting to modular marine-grade aluminum hull sections fabricated inside a climate-controlled assembly hall rather than on exposed outdoor slipways.",
            "Moving fabrication indoors shielded precision welding equipment from winter salt spray and shortened hull-assembly lead times from fourteen months to nine. [2] According to Chief Engineer Elena Russo, the lighter aluminum vessels consume 31 percent less fuel per nautical mile and accommodate eighteen additional passengers without increasing vessel draft.",
            "Independent sea trials supervised by naval architecture advisor Prof. Arthur Wyatt confirmed that the bolted modular bulkheads withstand North Atlantic winter swells while allowing damaged bow plates to be unbolted and swapped out in forty-eight hours instead of two weeks. [3] Those rapid repair turnarounds quickly attracted municipal transit boards from Nova Scotia to Maine, which face financial penalties whenever island ferry routes fall below 98 percent schedule reliability.",
            "Saltmarsh has already secured contracts for seven hybrid-ready commuter ferries scheduled for delivery over the next thirty months. [4] To fulfill that backlog without slowing weld-quality inspections, the shipyard will lease an adjacent waterfront warehouse next spring and expand its apprentice metallurgist intake by twenty positions."
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q172",
          "family": "f05-q172-saltmarsh-article-topic",
          "number": 172,
          "docIndex": 0,
          "prompt": "What is the article mainly about?",
          "skill": "p7.purpose.article",
          "skillTag": "Article Main Topic",
          "jaSkillTag": "記事の主題把握",
          "patternId": "p7.main-purpose-audience",
          "remedialLessonId": "r7-75min-pacing",
          "evidence": [
            "Saltmarsh Marine Manufacturing Pioneers Modular Aluminum Hulls for Coastal Ferries",
            "shifting to modular marine-grade aluminum hull sections fabricated inside a climate-controlled assembly hall"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "New environmental fines imposed on shipyards across eastern Canada",
              "explain": "Wrong: Financial penalties are mentioned only for municipal ferry boards missing schedule reliability targets, not environmental fines on shipyards.",
              "jaExplain": "誤り: 罰則は自治体のフェリー定時運航率未達について触れられているだけで、造船所への環境罰金ではありません。",
              "explainMarks": [
                [
                  "not environmental fines on shipyards",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "造船所への環境罰金ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A university's plan to open a marine metallurgy training school",
              "explain": "Wrong: Saltmarsh itself is expanding its own apprentice metallurgist intake; no university training school is announced.",
              "jaExplain": "誤り: 見習い冶金技術者の採用枠を拡大するのは造船所自身であり、大学による学校新設の話ではありません。",
              "explainMarks": [
                [
                  "no university training school is announced",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大学による学校新設の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A decline in passenger demand along North Atlantic island ferry routes",
              "explain": "Wrong: Demand is strong enough that Saltmarsh booked seven ferry orders and designed vessels carrying eighteen more passengers.",
              "jaExplain": "誤り: 乗客減少ではなく、7隻の受注と18名増員可能な新造船の需要拡大が報じられています。",
              "explainMarks": [
                [
                  "booked seven ferry orders",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乗客減少ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A shipbuilder's move to indoor modular aluminum ferry construction",
              "explain": "Correct: Summarizes the headline and entire feature describing Saltmarsh Marine Manufacturing's indoor modular aluminum hull method and its operational impact.",
              "jaExplain": "正解: 見出しと記事全体の主旨どおり、ソルトマーシュ造船による屋内モジュール式アルミ船体建造への転換とその成果を報じる記事です。",
              "explainMarks": [
                [
                  "Saltmarsh Marine Manufacturing's indoor modular aluminum hull method",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋内モジュール式アルミ船体建造への転換とその成果",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q173",
          "family": "f05-q173-saltmarsh-wyatt-finding",
          "number": 173,
          "docIndex": 0,
          "prompt": "According to Prof. Wyatt's sea trials, what maintenance benefit do the modular bulkheads provide?",
          "skill": "p7.detail.testing-result",
          "skillTag": "Testing Result Paraphrase",
          "jaSkillTag": "試験結果の言い換え把握",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "allowing damaged bow plates to be unbolted and swapped out in forty-eight hours instead of two weeks."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Damaged bow panels can be replaced in two days rather than two weeks.",
              "explain": "Correct: Directly paraphrases Paragraph 3, converting 'forty-eight hours' to 'two days' for unbolting and swapping out damaged bow plates.",
              "jaExplain": "正解: 第3段落の「損傷した船首プレートを2週間ではなく48時間（2日）で交換可能」という検証結果を正確に言い換えています。",
              "explainMarks": [
                [
                  "converting 'forty-eight hours' to 'two days'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2週間ではなく48時間（2日）で交換可能",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Welded steel frames no longer require rust inspections every four years.",
              "explain": "Wrong: The four-year rust abatement belonged to traditional welded steel hulls; Saltmarsh replaced steel with modular aluminum.",
              "jaExplain": "誤り: 4年ごとの防錆作業は従来の溶接鋼船体の課題であり、新設計はアルミ製です。",
              "explainMarks": [
                [
                  "belonged to traditional welded steel hulls",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "従来の溶接鋼船体の課題であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Vessels can remain docked outdoors during winter storms without salt damage.",
              "explain": "Wrong: Protecting welding equipment from winter salt spray happened by moving fabrication indoors, not from Prof. Wyatt's bulkhead trials.",
              "jaExplain": "誤り: 冬季の塩害対策は屋内建造工場への移行によるもので、ワイアット教授の隔壁試験の結論ではありません。",
              "explainMarks": [
                [
                  "happened by moving fabrication indoors",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋内建造工場への移行によるもので",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Hybrid engines can be upgraded on site within nine months of delivery.",
              "explain": "Wrong: Nine months is the shortened hull-assembly lead time, not an engine upgrade schedule tested by Prof. Wyatt.",
              "jaExplain": "誤り: 9か月は船体組立の短縮リードタイムであり、エンジン換装期間ではありません。",
              "explainMarks": [
                [
                  "shortened hull-assembly lead time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "船体組立の短縮リードタイムであり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q174",
          "family": "f05-q174-saltmarsh-transit-boards",
          "number": 174,
          "docIndex": 0,
          "prompt": "Why are municipal transit boards particularly interested in Saltmarsh's ferries?",
          "skill": "p7.inference.motivation",
          "skillTag": "Customer Demand Inference",
          "jaSkillTag": "顧客ニーズの推論",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-75min-pacing",
          "evidence": [
            "Those rapid repair turnarounds quickly attracted municipal transit boards from Nova Scotia to Maine, which face financial penalties whenever island ferry routes fall below 98 percent schedule reliability."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "The ferries qualify for federal warehouse leases along the Halifax waterfront.",
              "explain": "Wrong: Saltmarsh itself is leasing an adjacent waterfront warehouse to expand capacity; transit boards are not leasing warehouses.",
              "jaExplain": "誤り: 隣接倉庫を賃借するのは造船所側であり、自治体交通局の関心理由ではありません。",
              "explainMarks": [
                [
                  "Saltmarsh itself is leasing an adjacent waterfront warehouse",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "造船所側であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The company guarantees delivery of every custom vessel within nine weeks.",
              "explain": "Wrong: Hull assembly takes nine months (not nine weeks), and the seven-ferry backlog spans thirty months.",
              "jaExplain": "誤り: 船体組立期間は9週間ではなく9か月であり、受注残の納期も30か月間にわたります。",
              "explainMarks": [
                [
                  "takes nine months (not nine weeks)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9週間ではなく9か月であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Quick hull repairs help them avoid penalties for missed schedule targets.",
              "explain": "Correct: Paragraph 3 links the rapid 48-hour repair turnarounds directly to municipal transit boards avoiding financial penalties when reliability drops below 98 percent.",
              "jaExplain": "正解: 第3段落に、48時間という迅速な修理復帰が、定時運航率98%未満の罰則金回避につながるため自治体交通局の関心を引いたと記されています。",
              "explainMarks": [
                [
                  "rapid 48-hour repair turnarounds",
                  "cue"
                ],
                [
                  "avoiding financial penalties when reliability drops below 98 percent",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "迅速な修理復帰が",
                  "cue"
                ],
                [
                  "定時運航率98%未満の罰則金回避につながる",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Saltmarsh trains each agency's local ferry captains free of charge.",
              "explain": "Wrong: The article mentions Saltmarsh hiring twenty apprentice metallurgists, not training municipal ferry captains.",
              "jaExplain": "誤り: 記事にあるのは見習い冶金技術者の採用拡大であり、自治体の船長育成ではありません。",
              "explainMarks": [
                [
                  "not training municipal ferry captains",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自治体の船長育成ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q175",
          "family": "f05-q175-saltmarsh-sentence-insertion",
          "number": 175,
          "docIndex": 0,
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Equally important, assembling standardized blocks indoors allowed engineers to cut structural hull weight by nearly a third.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "patternId": "p7.sentence-insertion",
          "remedialLessonId": "r7-chat-and-insertion",
          "evidence": [
            "Moving fabrication indoors shielded precision welding equipment from winter salt spray and shortened hull-assembly lead times from fourteen months to nine. [2] According to Chief Engineer Elena Russo, the lighter aluminum vessels consume 31 percent less fuel"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Before [1], only traditional welded steel hulls have been mentioned; indoor fabrication has not been introduced yet.",
              "jaExplain": "誤り: [1]の直前までは従来の溶接鋼船体の説明しか出ておらず、屋内建造の話題がまだ登場していません。",
              "explainMarks": [
                [
                  "indoor fabrication has not been introduced yet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋内建造の話題がまだ登場していません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Correct: 'Equally important, assembling standardized blocks indoors' adds a second benefit after indoor welding speed, and 'cut structural hull weight by nearly a third' provides the exact antecedent for 'the lighter aluminum vessels' in the next sentence.",
              "jaExplain": "正解: 直前の屋内建造による工期短縮に第2の利点を加え、「船体構造重量を約3分の1削減」という記述が直後の the lighter aluminum vessels（より軽量なアルミ船）の明確な先行詞になります。",
              "explainMarks": [
                [
                  "adds a second benefit after indoor welding speed",
                  "cue"
                ],
                [
                  "exact antecedent for 'the lighter aluminum vessels'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "船体構造重量を約3分の1削減",
                  "cue"
                ],
                [
                  "直後の the lighter aluminum vessels（より軽量なアルミ船）の明確な先行詞になります",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Wrong: Paragraph 3 deals with Prof. Wyatt's sea trials and rapid 48-hour bow-plate replacement, followed directly by 'Those rapid repair turnarounds'.",
              "jaExplain": "誤り: [3]は48時間の船首プレート交換と直後の Those rapid repair turnarounds を分断してしまいます。",
              "explainMarks": [
                [
                  "followed directly by 'Those rapid repair turnarounds'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の Those rapid repair turnarounds を分断してしまいます",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Paragraph 4 focuses on the seven-ferry order backlog and warehouse expansion; inserting hull-weight engineering splits 'seven hybrid-ready commuter ferries' from 'that backlog'.",
              "jaExplain": "誤り: [4]は7隻の受注残と直後の that backlog のつながりを断ち切ってしまいます。",
              "explainMarks": [
                [
                  "splits 'seven hybrid-ready commuter ferries' from 'that backlog'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "7隻の受注残と直後の that backlog のつながりを断ち切ってしまいます",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-d01",
      "part": 7,
      "family": "f05-p7-d01-summit-harbor-booking",
      "setType": "double",
      "range": [
        176,
        180
      ],
      "docs": [
        {
          "id": "f05-d01-doc1",
          "tabLabel": "Document 1: Rate Sheet",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 2 · VENUE RATE SHEET",
          "title": "Summit Harbor Conference Center - Corporate Meeting Spaces & Services",
          "subtitle": "Waterfront Business Venue · Booking Rates & Event Policies",
          "url": "www.summitharborcenter.com/corporate-rates",
          "paragraphs": [
            "Host your next technical briefing, board summit, or client workshop overlooking the harbor. All meeting rooms offer high-speed fiber connectivity, adjustable acoustic curtains, and natural waterfront daylight."
          ],
          "table": {
            "headers": [
              "Meeting Room",
              "Max Capacity",
              "Half-Day (4 Hours)",
              "Full-Day (8 Hours)"
            ],
            "rows": [
              [
                "Harbor Room A",
                "Up to 35",
                "$480",
                "$820"
              ],
              [
                "Bayview Hall B",
                "Up to 80",
                "$760",
                "$1,280"
              ],
              [
                "Crestline Auditorium",
                "Up to 180",
                "$1,150",
                "$1,950"
              ]
            ]
          },
          "bullets": [
            "Standard Audio-Visual Package (ceiling projector, wireless lapel microphone, and lectern): Included free with every Full-Day booking; $140 for Half-Day bookings.",
            "Dual-Camera Livestreaming Kit with On-Site Technician: $320 flat fee per event.",
            "Continuous Coffee & Pastry Station: $16 per attendee (minimum 25 attendees).",
            "Returning Corporate Client Discount: Organizations that hosted a paid event at Summit Harbor within the previous 12 months receive 15 percent off room rental fees only; catering and audiovisual add-ons are not discounted.",
            "Deposit & Rescheduling: A 50 percent deposit secures your date upon contract signature. Bookings may be rescheduled once at no charge with written notice at least 10 business days before the event."
          ],
          "footerNote": "To request a formal event contract, e-mail Event Coordinator Nadia Solis at bookings@summitharborcenter.com."
        },
        {
          "id": "f05-d01-doc2",
          "tabLabel": "Document 2: Inquiry E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · CORPORATE BOOKING E-MAIL",
          "title": "Full-Day Research Symposium Booking for June 9",
          "meta": [
            [
              "From",
              "Graham Stewart <g.stewart@tridentbiomed.com>"
            ],
            [
              "To",
              "Nadia Solis <bookings@summitharborcenter.com>"
            ],
            [
              "Date",
              "Monday, May 4"
            ],
            [
              "Subject",
              "Full-Day Research Symposium Booking for June 9"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Solis,",
            "Trident Biomedical Consulting would like to reserve a full-day meeting space at Summit Harbor Conference Center on Tuesday, June 9, for 62 clinical researchers attending our mid-year data review. Please allocate the smallest room that comfortably fits our group.",
            "Since our firm hosted its annual regulatory compliance summit at your venue last November, we would appreciate having our returning corporate client discount applied to this booking. In addition to the room, we will need the Dual-Camera Livestreaming Kit with On-Site Technician so our Boston laboratory can watch remotely, along with the Continuous Coffee & Pastry Station for all 62 attendees. Could you also confirm that we do not need to pay extra for the ceiling projector and wireless microphone?",
            "My colleague Keiko Watanabe will send the presentation slide decks to your technical crew by June 5. Please e-mail the formal contract before Tuesday, May 12, so our accounting department can release the 50 percent deposit on schedule.",
            "Best regards, Graham Stewart, Operations Director, Trident Biomedical Consulting"
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q176",
          "family": "f05-q176-summit-full-day-inclusion",
          "number": 176,
          "docIndex": 0,
          "prompt": "According to the rate sheet, what is included at no extra cost with every Full-Day booking?",
          "skill": "p7.detail.included-perk",
          "skillTag": "Rate Sheet Benefit Scan",
          "jaSkillTag": "料金表の標準特典確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Standard Audio-Visual Package (ceiling projector, wireless lapel microphone, and lectern): Included free with every Full-Day booking"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "A projector, wireless lapel microphone, and lectern",
              "explain": "Correct (Doc 1): Bullet 1 specifies that the Standard Audio-Visual Package (ceiling projector, wireless lapel microphone, and lectern) is included free with every Full-Day booking.",
              "jaExplain": "正解(文書1): 箇条書き1に、標準AVパッケージ（天井プロジェクター、ワイヤレスピンマイク、演台）は終日予約に無料付帯と明記されています。",
              "explainMarks": [
                [
                  "Standard Audio-Visual Package (ceiling projector, wireless lapel microphone, and lectern) is included free with every Full-Day booking",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "標準AVパッケージ（天井プロジェクター、ワイヤレスピンマイク、演台）は終日予約に無料付帯",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A dual-camera livestreaming kit with a technician",
              "explain": "Wrong: Bullet 2 lists the Dual-Camera Livestreaming Kit with On-Site Technician as a separate $320 flat fee per event.",
              "jaExplain": "誤り: ライブ配信キット（技術者付き）は1イベント320ドルの別料金オプションです。",
              "explainMarks": [
                [
                  "separate $320 flat fee per event",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1イベント320ドルの別料金オプションです",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Continuous coffee and pastry service for 25 guests",
              "explain": "Wrong: Bullet 3 prices the Continuous Coffee & Pastry Station at $16 per attendee with a 25-attendee minimum.",
              "jaExplain": "誤り: コーヒー・ペストリーステーションは1名16ドル（最低25名）の有料追加サービスです。",
              "explainMarks": [
                [
                  "prices the Continuous Coffee & Pastry Station at $16 per attendee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1名16ドル（最低25名）の有料追加サービスです",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Unlimited free date changes before the event day",
              "explain": "Wrong: Bullet 5 allows only one free rescheduling, and written notice must arrive at least 10 business days in advance.",
              "jaExplain": "誤り: 無料の日程変更は10営業日前までの書面連絡で1回限りであり、無制限ではありません。",
              "explainMarks": [
                [
                  "allows only one free rescheduling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1回限りであり、無制限ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q177",
          "family": "f05-q177-summit-not-true",
          "number": 177,
          "docIndex": 0,
          "prompt": "Which of the following is NOT true about Summit Harbor Conference Center policies?",
          "skill": "p7.not-except.policy",
          "skillTag": "Venue Policy NOT Check",
          "jaSkillTag": "会場規約のNOT除外",
          "patternId": "p7.not-except-elimination",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "receive 15 percent off room rental fees only; catering and audiovisual add-ons are not discounted."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Half-day bookings pay $140 for the standard audiovisual package.",
              "explain": "Wrong (True in Doc 1): Bullet 1 explicitly states the Standard Audio-Visual Package costs $140 for Half-Day bookings.",
              "jaExplain": "誤り（文書1と一致）: 半日予約で標準AVパッケージを利用する場合は140ドルかかると明記されています。",
              "explainMarks": [
                [
                  "costs $140 for Half-Day bookings",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "140ドルかかると明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A 50 percent deposit is required when the contract is signed.",
              "explain": "Wrong (True in Doc 1): Bullet 5 confirms a 50 percent deposit secures the date upon contract signature.",
              "jaExplain": "誤り（文書1と一致）: 契約署名時に50%のデポジットで日程が確定すると記載されています。",
              "explainMarks": [
                [
                  "50 percent deposit secures the date upon contract signature",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "50%のデポジットで日程が確定する",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Returning corporate clients receive 15 percent off catering and livestreaming.",
              "explain": "Correct (NOT true): Bullet 4 explicitly restricts the 15 percent returning-client discount to room rental fees only, stating catering and audiovisual add-ons are not discounted.",
              "jaExplain": "正解（文書1と不一致）: 箇条書き4に、リピーター法人15%割引は会場使用料のみ対象で、ケータリングやAV追加オプションは対象外と明記されています。",
              "explainMarks": [
                [
                  "room rental fees only",
                  "answer"
                ],
                [
                  "catering and audiovisual add-ons are not discounted",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会場使用料のみ対象で",
                  "answer"
                ],
                [
                  "ケータリングやAV追加オプションは対象外と明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bookings may be rescheduled once free with ten business days' notice.",
              "explain": "Wrong (True in Doc 1): Bullet 5 permits one free rescheduling if written notice is sent at least 10 business days ahead.",
              "jaExplain": "誤り（文書1と一致）: 10営業日前までに書面通知すれば1回無料で日程変更できると記されています。",
              "explainMarks": [
                [
                  "permits one free rescheduling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1回無料で日程変更できる",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q178",
          "family": "f05-q178-summit-room-crossref",
          "number": 178,
          "docIndex": 1,
          "prompt": "Which room will Trident Biomedical Consulting most likely reserve for June 9?",
          "skill": "p7.crossref.capacity",
          "skillTag": "2-Doc Room Capacity Cross-Ref",
          "jaSkillTag": "2文書照合・定員と部屋選定",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Bayview Hall B",
            "Up to 80",
            "for 62 clinical researchers attending our mid-year data review. Please allocate the smallest room that comfortably fits our group."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Harbor Room A",
              "explain": "Wrong: Harbor Room A holds at most 35 guests (Doc 1), which is too small for Trident's 62 researchers (Doc 2).",
              "jaExplain": "誤り: Harbor Room A の最大定員は35名（文書1）であり、62名の研究者（文書2）を収容できません。",
              "explainMarks": [
                [
                  "holds at most 35 guests",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大定員は35名",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Crestline Auditorium",
              "explain": "Wrong: Crestline Auditorium seats up to 180 (Doc 1), whereas Mr. Stewart specifically requested the smallest room that fits 62 attendees (Doc 2).",
              "jaExplain": "誤り: Crestline Auditorium（定員180名）は過剰であり、文書2でスチュワート氏は62名が入る最小の部屋を希望しています。",
              "explainMarks": [
                [
                  "specifically requested the smallest room that fits 62 attendees",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "62名が入る最小の部屋を希望しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Boston Lab Studio",
              "explain": "Wrong: The Boston laboratory is Trident's own remote office watching via livestream, not a room at Summit Harbor Conference Center.",
              "jaExplain": "誤り: ボストン研究所は配信視聴するトライデント社側の拠点であり、会場の会議室名ではありません。",
              "explainMarks": [
                [
                  "not a room at Summit Harbor Conference Center",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会場の会議室名ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bayview Hall B",
              "explain": "Correct (Docs 1+2): Trident needs space for 62 researchers in the smallest fitting room (Doc 2); Bayview Hall B holds up to 80 people (Doc 1), making it the exact match.",
              "jaExplain": "正解(文書1+2): 62名が入る最小の部屋という希望（文書2）に対し、定員35名のAは不足、定員80名の Bayview Hall B（文書1）が最適です。",
              "explainMarks": [
                [
                  "62 researchers in the smallest fitting room",
                  "cue"
                ],
                [
                  "Bayview Hall B holds up to 80 people",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "62名が入る最小の部屋",
                  "cue"
                ],
                [
                  "定員80名の Bayview Hall B（文書1）が最適です",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q179",
          "family": "f05-q179-summit-discount-math",
          "number": 179,
          "docIndex": 1,
          "prompt": "How much will Trident Biomedical Consulting pay for the room rental fee alone after any applicable discount?",
          "skill": "p7.math.discount",
          "skillTag": "2-Doc Rate & Discount Math",
          "jaSkillTag": "2文書照合・割引金額計算",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "$1,280",
            "hosted a paid event at Summit Harbor within the previous 12 months receive 15 percent off room rental fees only",
            "hosted its annual regulatory compliance summit at your venue last November"
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "$760",
              "explain": "Wrong: $760 is the undiscounted Half-Day rate for Bayview Hall B, whereas Mr. Stewart is booking a Full-Day session.",
              "jaExplain": "誤り: 760ドルは Bayview Hall B の半日定価であり、今回は終日予約です。",
              "explainMarks": [
                [
                  "undiscounted Half-Day rate",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "半日定価であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$1,088",
              "explain": "Correct (Docs 1+2): Bayview Hall B Full-Day costs $1,280 (Doc 1). Because Trident hosted an event last November (within 12 months of June, Doc 2), the 15 percent discount (-$192) reduces the room fee to $1,088.",
              "jaExplain": "正解(文書1+2): Bayview Hall B 終日料金は1,280ドル（文書1）。昨年11月の利用は12か月以内（文書2）なので15%割引（-192ドル）が適用され、1,088ドルになります。",
              "explainMarks": [
                [
                  "Bayview Hall B Full-Day costs $1,280",
                  "cue"
                ],
                [
                  "15 percent discount (-$192) reduces the room fee to $1,088",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "終日料金は1,280ドル",
                  "cue"
                ],
                [
                  "15%割引（-192ドル）が適用され、1,088ドルになります",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$1,280",
              "explain": "Wrong: $1,280 is the full catalog rate before subtracting the 15 percent returning corporate client discount ($192).",
              "jaExplain": "誤り: 1,280ドルは割引前の定価であり、リピーター法人15%割引（192ドル引き）が差し引かれていません。",
              "explainMarks": [
                [
                  "before subtracting the 15 percent returning corporate client discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "割引前の定価であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$1,408",
              "explain": "Wrong: $1,408 adds the $320 livestreaming kit to $1,088, but the question asks for the room rental fee alone.",
              "jaExplain": "誤り: 1,408ドルは1,088ドルにライブ配信費320ドルを加算した額であり、設問が求める会場使用料単体ではありません。",
              "explainMarks": [
                [
                  "adds the $320 livestreaming kit",
                  "trap"
                ],
                [
                  "asks for the room rental fee alone",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ライブ配信費320ドルを加算した額であり",
                  "trap"
                ],
                [
                  "会場使用料単体ではありません",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q180",
          "family": "f05-q180-summit-may12-action",
          "number": 180,
          "docIndex": 1,
          "prompt": "What does Mr. Stewart ask Ms. Solis to do before May 12?",
          "skill": "p7.action.request",
          "skillTag": "Requested Follow-Up Action",
          "jaSkillTag": "依頼内容と期限の確認",
          "patternId": "p7.required-action-next",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Please e-mail the formal contract before Tuesday, May 12, so our accounting department can release the 50 percent deposit on schedule."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Review presentation slide decks submitted by Ms. Watanabe",
              "explain": "Wrong: Ms. Watanabe will not send the slide decks until June 5, nearly a month after May 12.",
              "jaExplain": "誤り: ワタナベ氏がスライドを送付するのは6月5日であり、5月12日までの依頼事項ではありません。",
              "explainMarks": [
                [
                  "not send the slide decks until June 5",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "送付するのは6月5日であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Test the remote livestream link with the Boston laboratory",
              "explain": "Wrong: While Boston staff will watch remotely on June 9, Mr. Stewart does not ask Ms. Solis to run a May 12 livestream test.",
              "jaExplain": "誤り: ボストン拠点の遠隔視聴は当日予定されていますが、5月12日前のテスト依頼はありません。",
              "explainMarks": [
                [
                  "does not ask Ms. Solis to run a May 12 livestream test",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5月12日前のテスト依頼はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Send the formal event contract for deposit processing",
              "explain": "Correct (Doc 2): Paragraph 4 explicitly asks Ms. Solis to e-mail the formal contract before Tuesday, May 12, so accounting can release the 50 percent deposit.",
              "jaExplain": "正解(文書2): 第4段落で、経理部門が50%のデポジットを予定どおり送金できるよう、5月12日までに正式契約書をメール送付してほしいと依頼しています。",
              "explainMarks": [
                [
                  "e-mail the formal contract before Tuesday, May 12",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5月12日までに正式契約書をメール送付してほしい",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Reschedule the regulatory compliance summit originally held in November",
              "explain": "Wrong: The November compliance summit already took place last year; it is mentioned solely to establish returning-client eligibility.",
              "jaExplain": "誤り: 11月のコンプライアンス会議は昨年開催済みであり、リピーター割引適用の根拠として言及されただけです。",
              "explainMarks": [
                [
                  "already took place last year",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昨年開催済みであり",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-d02",
      "part": 7,
      "family": "f05-p7-d02-yorkshire-ev-fleet",
      "setType": "double",
      "range": [
        181,
        185
      ],
      "docs": [
        {
          "id": "f05-d02-doc1",
          "tabLabel": "Document 1: Fleet Memo",
          "genre": "notice",
          "badge": "DOCUMENT 1 OF 2 · FLEET OPERATIONS MEMO",
          "title": "Phase 2 Electric Service Van Deployment Schedule",
          "meta": [
            [
              "To",
              "Regional Operations Managers, Yorkshire Regional Utility Group"
            ],
            [
              "From",
              "Philip Thornton, Director of Fleet Operations"
            ],
            [
              "Date",
              "Monday, March 2"
            ],
            [
              "Contact",
              "fleet@yorkshireutility.co.uk"
            ]
          ],
          "paragraphs": [
            "Following the successful winter pilot at our Leeds headquarters, Yorkshire Regional Utility Group will deploy 44 new electric service vans across four regional depots this spring. Each depot's charging bays must pass electrical inspection prior to mandatory staff training."
          ],
          "table": {
            "headers": [
              "Depot",
              "Electric Vans Allocated",
              "Charger Install Complete",
              "Mandatory Driver Training"
            ],
            "rows": [
              [
                "Northgate Depot",
                "14",
                "April 10",
                "April 15"
              ],
              [
                "Eastmoor Depot",
                "10",
                "April 24",
                "April 29"
              ],
              [
                "Southbridge Depot",
                "12",
                "May 8",
                "May 13"
              ],
              [
                "Westfield Depot",
                "8",
                "May 22",
                "May 27"
              ]
            ]
          },
          "bullets": [
            "Training Requirement: Drivers must complete a three-hour high-voltage safety and route-charging workshop before operating any electric van. Technicians who already hold a valid Hybrid Commercial Endorsement may skip the one-hour classroom theory module and attend only the two-hour practical charging lab.",
            "Diesel Retirement Rule: Once a depot's electric vans enter active service, all retired diesel vans must be logged out and delivered to the Central Decommissioning Yard within five business days."
          ]
        },
        {
          "id": "f05-d02-doc2",
          "tabLabel": "Document 2: Update E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · SCHEDULE REVISION E-MAIL",
          "title": "Re: Phase 2 Electric Service Van Deployment - Eastmoor Adjustment",
          "meta": [
            [
              "From",
              "Fiona Sutherland <f.sutherland@yorkshireutility.co.uk>"
            ],
            [
              "To",
              "Philip Thornton <fleet@yorkshireutility.co.uk>"
            ],
            [
              "Date",
              "Monday, April 6"
            ],
            [
              "Subject",
              "Re: Phase 2 Electric Service Van Deployment - Eastmoor Adjustment"
            ]
          ],
          "paragraphs": [
            "Hi Philip,",
            "Municipal resurfacing work along Millbrook Avenue has delayed our utility-grid trenching permit at Eastmoor Depot by exactly two weeks. As a result, both Eastmoor's charger installation and its mandatory driver training must be pushed back by exactly 14 calendar days from the dates listed in your March 2 memo.",
            "Rather than letting fresh vehicles sit idle in storage, we will temporarily reassign two of Eastmoor's allocated electric vans to Northgate Depot once Northgate's charging bays clear inspection this Friday, until Eastmoor's bays are live. Southbridge and Westfield remain completely unaffected and will follow the original May timetable.",
            "On the staffing side, Eastmoor depot supervisor Devon Saunders reports that six of his technicians already hold an active Hybrid Commercial Endorsement, which will simplify scheduling on the revised training date. Could you also instruct the Central Decommissioning Yard to defer collecting Eastmoor's diesel vans until five business days after our revised service launch?",
            "Best regards, Fiona Sutherland, Regional Operations Manager"
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q181",
          "family": "f05-q181-yorkshire-training-exemption",
          "number": 181,
          "docIndex": 0,
          "prompt": "According to the memo, who is excused from attending the classroom theory module?",
          "skill": "p7.detail.exemption",
          "skillTag": "Policy Exemption Scan",
          "jaSkillTag": "免除対象者の詳細確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Technicians who already hold a valid Hybrid Commercial Endorsement may skip the one-hour classroom theory module and attend only the two-hour practical charging lab."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "Regional managers who supervised the winter pilot in Leeds",
              "explain": "Wrong: The Leeds winter pilot is mentioned only as background; participating in it does not grant a classroom exemption.",
              "jaExplain": "誤り: リーズ本社での冬季試行は背景説明であり、免除要件とはされていません。",
              "explainMarks": [
                [
                  "does not grant a classroom exemption",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "免除要件とはされていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Depot supervisors who inspect newly installed charging bays",
              "explain": "Wrong: Charging-bay inspections do not exempt staff from classroom theory; only the Hybrid Commercial Endorsement does.",
              "jaExplain": "誤り: 充電設備の点検担当であることが免除条件ではありません。",
              "explainMarks": [
                [
                  "only the Hybrid Commercial Endorsement does",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "免除条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Drivers assigned to depots receiving fewer than ten vans",
              "explain": "Wrong: Exemption depends on individual technician credentials, not on how many vans a depot receives.",
              "jaExplain": "誤り: 営業所への配備台数ではなく、個々の技術者の保有資格によって免除が決まります。",
              "explainMarks": [
                [
                  "depends on individual technician credentials",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配備台数ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Technicians holding a valid Hybrid Commercial Endorsement",
              "explain": "Correct (Doc 1): Bullet 1 explicitly states that technicians holding a valid Hybrid Commercial Endorsement may skip the one-hour classroom theory module.",
              "jaExplain": "正解(文書1): 箇条書き1に、有効なハイブリッド商用資格（Hybrid Commercial Endorsement）保有者は1時間の座学理論モジュールを免除されると明記されています。",
              "explainMarks": [
                [
                  "technicians holding a valid Hybrid Commercial Endorsement may skip the one-hour classroom theory module",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "有効なハイブリッド商用資格（Hybrid Commercial Endorsement）保有者は1時間の座学理論モジュールを免除される",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q182",
          "family": "f05-q182-yorkshire-diesel-rule",
          "number": 182,
          "docIndex": 0,
          "prompt": "What must depots do within five business days after their new electric vans enter active service?",
          "skill": "p7.fine-print.compliance",
          "skillTag": "Fleet Retirement Policy",
          "jaSkillTag": "旧車両返却ルールの確認",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "Once a depot's electric vans enter active service, all retired diesel vans must be logged out and delivered to the Central Decommissioning Yard within five business days."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Schedule a second electrical inspection of their charging bays",
              "explain": "Wrong: Electrical inspection happens before driver training and vehicle launch, not five business days afterward.",
              "jaExplain": "誤り: 充電設備の電気検査は研修および稼働前に完了する工程であり、稼働後5営業日以内の義務ではありません。",
              "explainMarks": [
                [
                  "happens before driver training and vehicle launch",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "研修および稼働前に完了する工程であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Deliver their retired diesel vans to the Central Decommissioning Yard",
              "explain": "Correct (Doc 1): Bullet 2 requires logging out and delivering all retired diesel vans to the Central Decommissioning Yard within five business days of active electric service.",
              "jaExplain": "正解(文書1): 箇条書き2に、EVバンが稼働開始してから5営業日以内に退役ディーゼル車を中央廃棄ヤードへ返却するよう規定されています。",
              "explainMarks": [
                [
                  "delivering all retired diesel vans to the Central Decommissioning Yard within five business days",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5営業日以内に退役ディーゼル車を中央廃棄ヤードへ返却する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Transfer two spare electric vans to another regional depot",
              "explain": "Wrong: Temporarily moving two vans from Eastmoor to Northgate is a one-time adjustment in Doc 2 due to permit delays, not a general five-day rule.",
              "jaExplain": "誤り: イーストムーアからノースゲートへの2台移管は許可遅延に伴う個別措置であり、全営業所の共通規定ではありません。",
              "explainMarks": [
                [
                  "one-time adjustment in Doc 2 due to permit delays",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "許可遅延に伴う個別措置であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Submit driver attendance certificates to the Leeds headquarters",
              "explain": "Wrong: No requirement to mail attendance certificates to Leeds within five business days is stated anywhere in the memo.",
              "jaExplain": "誤り: 5営業日以内にリーズ本社へ受講証明書を送付するという記載はありません。",
              "explainMarks": [
                [
                  "No requirement to mail attendance certificates",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受講証明書を送付するという記載はありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q183",
          "family": "f05-q183-yorkshire-northgate-count",
          "number": 183,
          "docIndex": 1,
          "prompt": "Based on Ms. Sutherland's e-mail, how many electric vans will Northgate Depot temporarily operate?",
          "skill": "p7.revision.override-count",
          "skillTag": "2-Doc Revision Math",
          "jaSkillTag": "2文書照合・変更後台数の算出",
          "patternId": "p7.revision-override-conflict",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Northgate Depot",
            "14",
            "temporarily reassign two of Eastmoor's allocated electric vans to Northgate Depot"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "16 electric vans",
              "explain": "Correct (Docs 1+2): Northgate Depot was originally allocated 14 vans (Doc 1) and will temporarily receive 2 reassigned vans from Eastmoor (Doc 2), totaling 16 electric vans.",
              "jaExplain": "正解(文書1+2): ノースゲート営業所の当初割当14台（文書1）に、イーストムーア営業所から一時移管される2台（文書2）を加え、合計16台になります。",
              "explainMarks": [
                [
                  "originally allocated 14 vans (Doc 1)",
                  "cue"
                ],
                [
                  "receive 2 reassigned vans from Eastmoor (Doc 2), totaling 16 electric vans",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "当初割当14台（文書1）に",
                  "cue"
                ],
                [
                  "一時移管される2台（文書2）を加え、合計16台になります",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "14 electric vans",
              "explain": "Wrong: 14 is Northgate Depot's original allocation from Doc 1 before adding the 2 temporarily reassigned vans from Eastmoor in Doc 2.",
              "jaExplain": "誤り: 14台は文書1の当初割当数であり、文書2の一時移管2台が加算されていません。",
              "explainMarks": [
                [
                  "original allocation from Doc 1 before adding the 2 temporarily reassigned vans",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1の当初割当数であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "12 electric vans",
              "explain": "Wrong: 12 is Southbridge Depot's unchanged allocation (or Northgate minus 2 instead of plus 2).",
              "jaExplain": "誤り: 12台はサウスブリッジ営業所の割当台数であり、ノースゲートへの増車反映と逆の誤算です。",
              "explainMarks": [
                [
                  "Southbridge Depot's unchanged allocation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "サウスブリッジ営業所の割当台数であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "10 electric vans",
              "explain": "Wrong: 10 is Eastmoor Depot's original allocation, not Northgate Depot's revised total.",
              "jaExplain": "誤り: 10台はイーストムーア営業所の当初割当数であり、ノースゲート営業所の台数ではありません。",
              "explainMarks": [
                [
                  "Eastmoor Depot's original allocation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "イーストムーア営業所の当初割当数であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q184",
          "family": "f05-q184-yorkshire-eastmoor-date",
          "number": 184,
          "docIndex": 1,
          "prompt": "When is mandatory driver training for Eastmoor Depot now expected to take place?",
          "skill": "p7.math.calendar-shift",
          "skillTag": "2-Doc Date Shift Calculation",
          "jaSkillTag": "2文書照合・日程繰り下げ計算",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Eastmoor Depot",
            "April 29",
            "both Eastmoor's charger installation and its mandatory driver training must be pushed back by exactly 14 calendar days"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "May 8",
              "explain": "Wrong: May 8 is Eastmoor's revised charger installation date (April 24 + 14 days), not its mandatory driver training date.",
              "jaExplain": "誤り: 5月8日は充電器設置完了の延期後日程（4月24日+14日）であり、ドライバー研修日ではありません。",
              "explainMarks": [
                [
                  "revised charger installation date (April 24 + 14 days)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "充電器設置完了の延期後日程（4月24日+14日）であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "May 10",
              "explain": "Wrong: April has 30 days, so adding 14 calendar days to April 29 lands on May 13, not May 10.",
              "jaExplain": "誤り: 4月は30日まであるため、4月29日の14日後は5月10日ではなく5月13日です。",
              "explainMarks": [
                [
                  "April has 30 days",
                  "cue"
                ],
                [
                  "lands on May 13, not May 10",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月は30日まであるため",
                  "cue"
                ],
                [
                  "5月10日ではなく5月13日です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "May 13",
              "explain": "Correct (Docs 1+2): Eastmoor's original training date was April 29 (Doc 1). Shifting forward exactly 14 calendar days across a 30-day April moves training to May 13 (Doc 2).",
              "jaExplain": "正解(文書1+2): イーストムーアの当初研修日は4月29日（文書1）。4月は30日までなので、14暦日繰り下げ（文書2）により5月13日になります。",
              "explainMarks": [
                [
                  "original training date was April 29 (Doc 1)",
                  "cue"
                ],
                [
                  "Shifting forward exactly 14 calendar days across a 30-day April moves training to May 13",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "当初研修日は4月29日（文書1）",
                  "cue"
                ],
                [
                  "14暦日繰り下げ（文書2）により5月13日になります",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "May 27",
              "explain": "Wrong: May 27 is Westfield Depot's unchanged training date, four weeks after Eastmoor's original date.",
              "jaExplain": "誤り: 5月27日はウェストフィールド営業所の予定日であり、イーストムーアの2週間延期日ではありません。",
              "explainMarks": [
                [
                  "Westfield Depot's unchanged training date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ウェストフィールド営業所の予定日であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q185",
          "family": "f05-q185-yorkshire-saunders-drivers",
          "number": 185,
          "docIndex": 1,
          "prompt": "What is implied about the six Eastmoor technicians mentioned by Mr. Saunders?",
          "skill": "p7.crossref.credential",
          "skillTag": "2-Doc Credential Cross-Ref",
          "jaSkillTag": "2文書照合・資格と研修免除",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "may skip the one-hour classroom theory module and attend only the two-hour practical charging lab.",
            "Eastmoor depot supervisor Devon Saunders reports that six of his technicians already hold an active Hybrid Commercial Endorsement"
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "They only need to attend the two-hour practical charging lab.",
              "explain": "Correct (Docs 1+2): Doc 2 notes that six of Mr. Saunders's technicians hold an active Hybrid Commercial Endorsement, which under Doc 1 allows them to skip classroom theory and attend only the two-hour practical charging lab.",
              "jaExplain": "正解(文書1+2): 文書2でサンダース氏配下の6名がハイブリッド商用資格を保有しているとあり、文書1の規定により座学免除・2時間の実技ラボのみ受講で済みます。",
              "explainMarks": [
                [
                  "six of Mr. Saunders's technicians hold an active Hybrid Commercial Endorsement",
                  "cue"
                ],
                [
                  "attend only the two-hour practical charging lab",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6名がハイブリッド商用資格を保有しているとあり",
                  "cue"
                ],
                [
                  "座学免除・2時間の実技ラボのみ受講で済みます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They will transfer permanently to Northgate Depot this Friday.",
              "explain": "Wrong: Only two electric vans are temporarily reassigned to Northgate; none of Mr. Saunders's six technicians are transferring there.",
              "jaExplain": "誤り: ノースゲートへ一時移管されるのは車両2台のみであり、技術者6名の異動ではありません。",
              "explainMarks": [
                [
                  "Only two electric vans are temporarily reassigned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "車両2台のみであり、技術者6名の異動ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They are exempt from completing any portion of electric-van training.",
              "explain": "Wrong: Even with the endorsement, Doc 1 states they must still complete the two-hour practical charging lab (only the classroom theory module is waived).",
              "jaExplain": "誤り: 研修全体が免除されるのではなく、1時間の座学のみ免除され2時間の実技充電ラボは受講必須です。",
              "explainMarks": [
                [
                  "must still complete the two-hour practical charging lab",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2時間の実技充電ラボは受講必須です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They will drive Eastmoor's retired diesel vans to Leeds on April 24.",
              "explain": "Wrong: Ms. Sutherland asked to defer retiring Eastmoor's diesel vans until five business days after Eastmoor's revised May launch.",
              "jaExplain": "誤り: ディーゼル車の返却は延期後の稼働開始から5営業日後まで先送りするよう依頼されており、4月24日ではありません。",
              "explainMarks": [
                [
                  "defer retiring Eastmoor's diesel vans",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "延期後の稼働開始から5営業日後まで先送り",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-t01",
      "part": 7,
      "family": "f05-p7-t01-saffron-catering-revision",
      "setType": "triple",
      "range": [
        186,
        190
      ],
      "docs": [
        {
          "id": "f05-t01-doc1",
          "tabLabel": "Document 1: Catering Brochure",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 3 · CORPORATE CATERING MENU",
          "title": "Saffron Harvest Catering LLC - Corporate Event Menu & Terms",
          "subtitle": "Fresh Seasonal Buffets, Bento Boxes & Full-Service Waitstaff",
          "paragraphs": [
            "Saffron Harvest Catering LLC prepares hot buffets, chilled platters, and dietary-labeled bento lunches for corporate conferences and technical workshops across the metro area."
          ],
          "table": {
            "headers": [
              "Menu Code",
              "Package or Add-On",
              "Pricing Unit",
              "Rate"
            ],
            "rows": [
              [
                "SH-101",
                "Executive Hot Buffet",
                "Per guest",
                "$34"
              ],
              [
                "SH-102",
                "Cold Artisan Platter Lunch",
                "Per guest",
                "$22"
              ],
              [
                "SH-103",
                "Plant-Based Bento Box",
                "Per guest",
                "$26"
              ],
              [
                "SH-201",
                "Afternoon Espresso & Pastry Service (up to 40 guests)",
                "Flat fee",
                "$240"
              ],
              [
                "SH-202",
                "Linen Tableware & China Upgrade",
                "Per guest",
                "$6"
              ],
              [
                "SH-301",
                "White-Glove Waitstaff (2 servers for 4 hours)",
                "Flat fee",
                "$310"
              ]
            ]
          },
          "bullets": [
            "Delivery Policy: Standard delivery within City Zone 1 is $75. The Zone 1 delivery fee is waived automatically for orders whose food and add-on subtotal is $1,500 or higher.",
            "Headcount & Menu Revisions: Adjustments submitted at least 72 hours before scheduled service incur no change fee. Revisions submitted within 72 hours of scheduled service incur a flat $90 rush-adjustment fee.",
            "Tableware & Staffing Rule: Any order adding the Linen Tableware & China Upgrade (SH-202) must also include White-Glove Waitstaff (SH-301) to handle setup, bussing, and china retrieval."
          ],
          "footerNote": "Direct order revisions to Catering Manager Miriam Weiss at events@saffronharvest.com."
        },
        {
          "id": "f05-t01-doc2",
          "tabLabel": "Document 2: Order Invoice",
          "genre": "invoice",
          "badge": "DOCUMENT 2 OF 3 · PAID ORDER INVOICE",
          "title": "Catering Order Invoice #SHC-7042",
          "meta": [
            [
              "Client",
              "Valkyrie Structural Associates (City Zone 1)"
            ],
            [
              "Contact",
              "Hector Serrano (h.serrano@valkyriestructural.com)"
            ],
            [
              "Invoice Date",
              "Thursday, September 3"
            ],
            [
              "Scheduled Service",
              "Friday, September 18, 12:00 P.M."
            ]
          ],
          "paragraphs": [
            "Thank you for confirming your corporate lunch order. Payment has been received in full by corporate card. Please reference Invoice #SHC-7042 on all correspondence."
          ],
          "table": {
            "headers": [
              "Menu Code",
              "Item Description",
              "Quantity",
              "Unit Rate",
              "Line Total"
            ],
            "rows": [
              [
                "SH-101",
                "Executive Hot Buffet",
                "35",
                "$34",
                "$1,190"
              ],
              [
                "SH-103",
                "Plant-Based Bento Box",
                "5",
                "$26",
                "$130"
              ],
              [
                "SH-201",
                "Afternoon Espresso & Pastry Service",
                "1",
                "$240",
                "$240"
              ]
            ]
          },
          "bullets": [
            "Food & Add-On Subtotal: $1,560",
            "City Zone 1 Delivery Fee (Waived for subtotals of $1,500 or more): $0",
            "Total Paid on September 3: $1,560"
          ]
        },
        {
          "id": "f05-t01-doc3",
          "tabLabel": "Document 3: Revision E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · CLIENT REVISION E-MAIL",
          "title": "Headcount Reduction for Invoice #SHC-7042",
          "meta": [
            [
              "From",
              "Hector Serrano <h.serrano@valkyriestructural.com>"
            ],
            [
              "To",
              "Miriam Weiss <events@saffronharvest.com>"
            ],
            [
              "Date",
              "Wednesday, September 16, 9:30 A.M."
            ],
            [
              "Subject",
              "Headcount Reduction for Invoice #SHC-7042"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Weiss,",
            "Unfortunately, ten structural engineers from our regional branch had to cancel their trip for Friday's seminar due to an emergency bridge inspection. Could you please reduce our Executive Hot Buffet (SH-101) count from 35 guests down to 25 guests while keeping our five Plant-Based Bento Boxes and the Afternoon Espresso & Pastry Service unchanged?",
            "Separately, our office coordinator Rina Yamamoto wondered whether we might add the Linen Tableware & China Upgrade for our 30 remaining guests without booking extra servers, since our interns can clear the tables right after lunch. If that requires hiring waitstaff, we will skip the linen upgrade and stick with your standard compostable serviceware.",
            "Please send a revised statement showing the net refund owed back to our corporate card after applying any applicable policy adjustments.",
            "Thank you, Hector Serrano, Operations Coordinator"
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q186",
          "family": "f05-q186-saffron-delivery-waiver",
          "number": 186,
          "docIndex": 0,
          "prompt": "According to the catering brochure, when is the City Zone 1 delivery fee waived?",
          "skill": "p7.detail.fee-waiver",
          "skillTag": "Brochure Fee Waiver Scan",
          "jaSkillTag": "配送料無料条件の確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "The Zone 1 delivery fee is waived automatically for orders whose food and add-on subtotal is $1,500 or higher."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "When a client pays in full at least two weeks early",
              "explain": "Wrong: Early payment does not waive the delivery fee; the waiver depends solely on reaching a $1,500 food and add-on subtotal.",
              "jaExplain": "誤り: 2週間前の全額支払いは免除条件ではなく、料理・追加オプション小計1,500ドル以上が条件です。",
              "explainMarks": [
                [
                  "depends solely on reaching a $1,500 food and add-on subtotal",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "料理・追加オプション小計1,500ドル以上が条件です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When an order includes the white-glove waitstaff package",
              "explain": "Wrong: Booking White-Glove Waitstaff (SH-301) is required for linen tableware, not a trigger for free delivery.",
              "jaExplain": "誤り: 専任給仕スタッフ（SH-301）はリネン・陶器アップグレードの必須条件であり、配送料無料の条件ではありません。",
              "explainMarks": [
                [
                  "required for linen tableware, not a trigger for free delivery",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送料無料の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "When the subtotal for food and add-ons reaches $1,500",
              "explain": "Correct (Doc 1): Bullet 1 states the Zone 1 delivery fee is waived automatically when the food and add-on subtotal is $1,500 or higher.",
              "jaExplain": "正解(文書1): 箇条書き1に、料理と追加オプションの小計が1,500ドル以上でゾーン1配送料が自動免除されると明記されています。",
              "explainMarks": [
                [
                  "waived automatically when the food and add-on subtotal is $1,500 or higher",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "小計が1,500ドル以上でゾーン1配送料が自動免除される",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When a seminar group books lunch for forty guests",
              "explain": "Wrong: Forty guests is the cap for the Afternoon Espresso & Pastry Service flat fee, not the criterion for waiving delivery.",
              "jaExplain": "誤り: 40名は午後エスプレッソ＆ペストリー定額サービスの定員上限であり、配送料免除基準ではありません。",
              "explainMarks": [
                [
                  "cap for the Afternoon Espresso & Pastry Service",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送料免除基準ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q187",
          "family": "f05-q187-saffron-vocab-clear",
          "number": 187,
          "docIndex": 2,
          "prompt": "In the e-mail, paragraph 2, the word \"clear\" is closest in meaning to",
          "skill": "p7.vocab-in-context",
          "skillTag": "Vocabulary in Context",
          "jaSkillTag": "文脈語彙問題",
          "patternId": "p7.vocab-in-context",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "since our interns can clear the tables right after lunch."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "explain instructions for",
              "explain": "Wrong: 'Clear' does not mean 'explain' here; the interns would be handling used tableware after lunch.",
              "jaExplain": "誤り: 昼食後にテーブルを片付ける文脈であり、「説明する」という意味ではありません。",
              "explainMarks": [
                [
                  "handling used tableware after lunch",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「説明する」という意味ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "approve funding for",
              "explain": "Wrong: 'Clear' can mean authorize in finance, but 'clear the tables right after lunch' refers to bussing dishes.",
              "jaExplain": "誤り: 承認する（clear）の別義ひっかけであり、昼食後のテーブル整理とは合いません。",
              "explainMarks": [
                [
                  "refers to bussing dishes",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別義ひっかけであり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "reserve space at",
              "explain": "Wrong: The interns are not reserving seats; they are offering to tidy the lunch tables in place of paid servers.",
              "jaExplain": "誤り: 席の確保ではなく、有償スタッフの代わりに食後の食器を片付けるという意味です。",
              "explainMarks": [
                [
                  "tidy the lunch tables in place of paid servers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "席の確保ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "remove dishes from",
              "explain": "Correct (Doc 3): In 'clear the tables right after lunch', 'clear' means remove used plates and dishes from the tables (bussing).",
              "jaExplain": "正解(文書3): clear the tables right after lunch は「昼食直後にテーブルから食器を下げる（remove dishes from）」という意味です。",
              "explainMarks": [
                [
                  "remove used plates and dishes from the tables",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "テーブルから食器を下げる（remove dishes from）",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q188",
          "family": "f05-q188-saffron-linen-rule",
          "number": 188,
          "docIndex": 2,
          "prompt": "Why will Valkyrie Structural Associates most likely skip the Linen Tableware & China Upgrade?",
          "skill": "p7.crossref.policy-condition",
          "skillTag": "2-Doc Policy Cross-Ref",
          "jaSkillTag": "2文書照合・条件不成立の判定",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Any order adding the Linen Tableware & China Upgrade (SH-202) must also include White-Glove Waitstaff (SH-301)",
            "If that requires hiring waitstaff, we will skip the linen upgrade and stick with your standard compostable serviceware."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "The upgrade is available only for events with at least 40 guests.",
              "explain": "Wrong: Doc 1 sets no 40-guest minimum for SH-202; 40 guests is the upper limit of the espresso service (SH-201).",
              "jaExplain": "誤り: SH-202 に40名以上の下限はなく、40名はエスプレッソサービスの上限人数です。",
              "explainMarks": [
                [
                  "no 40-guest minimum for SH-202",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "40名以上の下限はなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Adding linen tableware requires paying for Saffron Harvest waitstaff.",
              "explain": "Correct (Docs 1+3): Doc 1 mandates that any SH-202 linen upgrade include White-Glove Waitstaff (SH-301), and Doc 3 states Valkyrie will skip the linen upgrade if waitstaff is required.",
              "jaExplain": "正解(文書1+3): 文書1でリネン・陶器アップグレード（SH-202）には専任給仕（SH-301）の同時発注が必須とされ、文書3で給仕手配が必要なら見送ると明言しています。",
              "explainMarks": [
                [
                  "mandates that any SH-202 linen upgrade include White-Glove Waitstaff",
                  "cue"
                ],
                [
                  "Valkyrie will skip the linen upgrade if waitstaff is required",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "専任給仕（SH-301）の同時発注が必須",
                  "cue"
                ],
                [
                  "給仕手配が必要なら見送ると明言しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Tableware upgrades cannot be added once an invoice has been paid.",
              "explain": "Wrong: Revisions are permitted even within 72 hours (with a $90 fee); the barrier is the mandatory waitstaff rule, not prior payment.",
              "jaExplain": "誤り: 支払後でも変更自体は可能であり、見送る理由は専任給仕の必須規定です。",
              "explainMarks": [
                [
                  "barrier is the mandatory waitstaff rule",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "見送る理由は専任給仕の必須規定です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Ms. Yamamoto prefers compostable serviceware for environmental reasons.",
              "explain": "Wrong: Ms. Yamamoto actually asked to add the linen and china upgrade; they will keep compostable serviceware only because waitstaff is required.",
              "jaExplain": "誤り: ヤマモト氏はリネン・陶器アップグレードを希望しており、給仕手配が必須なら使い捨て食器のままにするという条件付きです。",
              "explainMarks": [
                [
                  "actually asked to add the linen and china upgrade",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リネン・陶器アップグレードを希望しており",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q189",
          "family": "f05-q189-saffron-3doc-fees",
          "number": 189,
          "docIndex": 2,
          "prompt": "Which additional charges will now apply to Valkyrie Structural Associates' revised order?",
          "skill": "p7.crossref.3doc-cascade",
          "skillTag": "3-Doc Policy Cascade",
          "jaSkillTag": "3文書統合・追加手数料の連動判定",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "The Zone 1 delivery fee is waived automatically for orders whose food and add-on subtotal is $1,500 or higher.",
            "Revisions submitted within 72 hours of scheduled service incur a flat $90 rush-adjustment fee.",
            "Wednesday, September 16, 9:30 A.M."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Both the Zone 1 delivery fee and the rush-adjustment fee",
              "explain": "Correct (Docs 1+2+3): Dropping 10 hot buffets (-$340) cuts the subtotal from $1,560 to $1,220 (below $1,500, triggering the $75 Zone 1 delivery fee), and e-mailing on Sept 16 at 9:30 A.M. is within 72 hours of Sept 18 at 12:00 P.M. (triggering the $90 rush-adjustment fee).",
              "jaExplain": "正解(文書1+2+3): 10名減（-340ドル）で小計が1,560ドルから1,220ドル（1,500ドル未満）に下がりゾーン1配送料75ドルが発生、さらに9月18日正午の72時間以内（9月16日9時30分）の変更で90ドルの緊急変更料も両方発生します。",
              "explainMarks": [
                [
                  "cuts the subtotal from $1,560 to $1,220 (below $1,500, triggering the $75 Zone 1 delivery fee)",
                  "answer"
                ],
                [
                  "within 72 hours of Sept 18 at 12:00 P.M. (triggering the $90 rush-adjustment fee)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ゾーン1配送料75ドルが発生",
                  "answer"
                ],
                [
                  "90ドルの緊急変更料も両方発生します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The Zone 1 delivery fee only, with no revision penalty",
              "explain": "Wrong: Wednesday, September 16 at 9:30 A.M. is only 50.5 hours before Friday, September 18 at 12:00 P.M., which falls inside the 72-hour window and triggers the $90 rush-adjustment fee as well.",
              "jaExplain": "誤り: 9月16日9時30分は9月18日12時の50.5時間前（72時間以内）にあたるため、緊急変更料90ドルも併せてかかります。",
              "explainMarks": [
                [
                  "falls inside the 72-hour window and triggers the $90 rush-adjustment fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "緊急変更料90ドルも併せてかかります",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The rush-adjustment fee only, while delivery stays free",
              "explain": "Wrong: Removing 10 buffets drops the subtotal from $1,560 to $1,220, which is below the $1,500 waiver threshold, so the $75 Zone 1 delivery fee is no longer waived.",
              "jaExplain": "誤り: 小計が1,220ドルに下がり1,500ドル未満になるため、配送料免除も取り消されて75ドルが課金されます。",
              "explainMarks": [
                [
                  "below the $1,500 waiver threshold",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1,500ドル未満になるため、配送料免除も取り消されて",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Neither fee, because the original payment exceeded $1,500",
              "explain": "Wrong: Both fees are triggered by the revised order: the new subtotal falls under $1,500 and the revision arrives fewer than 72 hours before service.",
              "jaExplain": "誤り: 変更後の小計が1,500ドル未満かつ72時間以内の変更であるため、配送料・緊急変更料の双方が適用されます。",
              "explainMarks": [
                [
                  "Both fees are triggered by the revised order",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送料・緊急変更料の双方が適用されます",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q190",
          "family": "f05-q190-saffron-net-refund-math",
          "number": 190,
          "docIndex": 2,
          "prompt": "Assuming the linen upgrade is skipped, what net refund should Valkyrie Structural Associates receive?",
          "skill": "p7.math.3doc-refund",
          "skillTag": "3-Doc Net Refund Math",
          "jaSkillTag": "3文書統合・最終返金額の算出",
          "patternId": "p7.quantitative-date-math",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Total Paid on September 3: $1,560",
            "reduce our Executive Hot Buffet (SH-101) count from 35 guests down to 25 guests",
            "incur a flat $90 rush-adjustment fee."
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "$340",
              "explain": "Wrong: $340 is only the gross reduction for 10 Executive Hot Buffets (10 x $34) before subtracting the $75 delivery fee and $90 rush-adjustment fee.",
              "jaExplain": "誤り: 340ドルは10名減の単純差額（10×34ドル）であり、配送料75ドルと緊急変更料90ドルが差し引かれていません。",
              "explainMarks": [
                [
                  "before subtracting the $75 delivery fee and $90 rush-adjustment fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送料75ドルと緊急変更料90ドルが差し引かれていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$265",
              "explain": "Wrong: $265 ($340 - $75) accounts for the Zone 1 delivery fee but overlooks the $90 rush-adjustment fee for revising within 72 hours.",
              "jaExplain": "誤り: 265ドル（340-75）は配送料のみ差し引き、72時間以内変更の緊急変更料90ドルを見落としています。",
              "explainMarks": [
                [
                  "overlooks the $90 rush-adjustment fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "緊急変更料90ドルを見落としています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$250",
              "explain": "Wrong: $250 ($340 - $90) accounts for the rush-adjustment fee but misses the $75 Zone 1 delivery fee triggered when the subtotal falls to $1,220.",
              "jaExplain": "誤り: 250ドル（340-90）は緊急変更料のみ差し引き、小計1,220ドル低下で発生する配送料75ドルが漏れています。",
              "explainMarks": [
                [
                  "misses the $75 Zone 1 delivery fee",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送料75ドルが漏れています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$175",
              "explain": "Correct (Docs 1+2+3): Revised subtotal is $1,220 (25 x $34 + 5 x $26 + $240). Adding $75 delivery and $90 rush fee gives a revised total of $1,385. Subtracting $1,385 from the $1,560 paid yields a $175 refund.",
              "jaExplain": "正解(文書1+2+3): 変更後小計1,220ドル＋配送料75ドル＋緊急変更料90ドル＝新合計1,385ドル。既払額1,560ドルとの差額である175ドルが最終返金額です。",
              "explainMarks": [
                [
                  "revised total of $1,385",
                  "cue"
                ],
                [
                  "Subtracting $1,385 from the $1,560 paid yields a $175 refund",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新合計1,385ドル",
                  "cue"
                ],
                [
                  "既払額1,560ドルとの差額である175ドルが最終返金額です",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-t02",
      "part": 7,
      "family": "f05-p7-t02-windward-bluff-inn",
      "setType": "triple",
      "range": [
        191,
        195
      ],
      "docs": [
        {
          "id": "f05-t02-doc1",
          "tabLabel": "Document 1: Inn Webpage",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 3 · RESORT PACKAGES WEBPAGE",
          "title": "Windward Bluff Coastal Inn - Autumn Weekend Retreat Packages",
          "subtitle": "Two-Night Oceanfront Escapes (Friday Check-In to Sunday 11:00 A.M. Standard Check-Out)",
          "url": "www.windwardbluffinn.com/autumn-retreats",
          "paragraphs": [
            "Unwind above the Mendocino headlands with curated two-night weekend stays featuring locally sourced breakfasts, botanical spa treatments, and sweeping coastal views."
          ],
          "table": {
            "headers": [
              "Package Tier",
              "2-Night Rate",
              "Included Package Perks"
            ],
            "rows": [
              [
                "Harbor View Standard",
                "$460",
                "Daily coastal breakfast; complimentary touring bicycle loan"
              ],
              [
                "Headland Balcony Suite",
                "$640",
                "Daily coastal breakfast; one 60-minute herbal massage per guest; private fireplace deck"
              ],
              [
                "Lighthouse Loft Villa",
                "$890",
                "All Headland Balcony Suite perks plus private sunset sailboat charter and late 2:00 P.M. Sunday check-out"
              ]
            ]
          },
          "bullets": [
            "Spa Booking Requirement: Complimentary massages must be scheduled at least 48 hours prior to arrival; weekend walk-in requests cannot be guaranteed.",
            "Maintenance Notice: Exterior deck staining on our East Wing is scheduled Monday through Friday from 9:00 A.M. to 4:00 P.M. through October 30. No exterior maintenance takes place on Saturdays or Sundays.",
            "Guest Service Guarantee: If any included package perk is rendered unavailable due to an inn staffing or facility error, guests receive a $120 future-stay credit valid for 12 months."
          ],
          "footerNote": "Questions about your reservation? Contact Guest Care at guestcare@windwardbluffinn.com."
        },
        {
          "id": "f05-t02-doc2",
          "tabLabel": "Document 2: Guest Review",
          "genre": "review",
          "badge": "DOCUMENT 2 OF 3 · VERIFIED GUEST REVIEW",
          "title": "Wonderful views and massage, with one unexpected Saturday disruption",
          "meta": [
            [
              "Reviewer",
              "Tessa Vaughn (t.vaughn@silverlinecreative.com)"
            ],
            [
              "Stay Dates",
              "Weekend of October 9-11"
            ],
            [
              "Posted",
              "Monday, October 12 · 4 / 5 Stars"
            ]
          ],
          "paragraphs": [
            "My husband and I celebrated our anniversary at Windward Bluff Coastal Inn this past weekend. We reserved the mid-tier package that comes with the private fireplace deck and a 60-minute herbal massage for each of us, though we skipped the top-tier sailboat charter.",
            "The coastal breakfast was memorable, and spa therapist Lukas Zimmerman delivered an extraordinary herbal massage on Saturday morning, which we had booked five days ahead as instructed. Unfortunately, around 1:30 P.M. on Saturday afternoon, a maintenance crew began power-washing and staining railings right outside our East Wing balcony, forcing us indoors and off our fireplace deck for nearly three hours despite the website's promise of quiet weekends.",
            "Because we had to catch an early afternoon flight and checked out right at the standard 11:00 A.M. Sunday deadline, the manager on duty had not yet arrived at the front desk for me to raise the issue in person."
          ]
        },
        {
          "id": "f05-t02-doc3",
          "tabLabel": "Document 3: Manager E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · GENERAL MANAGER RESPONSE",
          "title": "Apology Regarding Your October 9-11 Stay at Windward Bluff Coastal Inn",
          "meta": [
            [
              "From",
              "Martin Ross <guestcare@windwardbluffinn.com>"
            ],
            [
              "To",
              "Tessa Vaughn <t.vaughn@silverlinecreative.com>"
            ],
            [
              "Date",
              "Tuesday, October 13"
            ],
            [
              "Subject",
              "Apology Regarding Your October 9-11 Stay at Windward Bluff Coastal Inn"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Vaughn,",
            "Thank you for sharing candid feedback about your anniversary weekend with us, and please accept my sincere apologies for Saturday afternoon's disruption on the East Wing. An outside painting subcontractor misread our weekday-only work order and began balcony staining on Saturday without front-desk authorization; our housekeeping supervisor halted the crew immediately upon hearing the equipment.",
            "Because that unauthorized facility error deprived you of your included private fireplace deck, I have posted our standard Guest Service Guarantee credit directly to your guest profile, valid through October 13 of next year. In addition, when you return for a future weekend stay, I would be delighted to reserve an ocean-facing West Wing suite for you personally and include complimentary 2:00 P.M. Sunday check-out normally reserved for our top-tier villa.",
            "Please reply directly whenever you have tentative dates in mind, and I will pass along your kind compliments to Lukas Zimmerman as well.",
            "Warm regards, Martin Ross, General Manager, Windward Bluff Coastal Inn"
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q191",
          "family": "f05-q191-windward-spa-rule",
          "number": 191,
          "docIndex": 0,
          "prompt": "According to the webpage, what must guests do to guarantee their complimentary massage?",
          "skill": "p7.detail.booking-rule",
          "skillTag": "Spa Booking Rule Scan",
          "jaSkillTag": "スパ予約条件の確認",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Complimentary massages must be scheduled at least 48 hours prior to arrival; weekend walk-in requests cannot be guaranteed."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Request a specific spa therapist during Friday evening check-in",
              "explain": "Wrong: Waiting until Friday check-in misses the mandatory advance booking deadline; walk-in requests cannot be guaranteed.",
              "jaExplain": "誤り: 金曜チェックイン時の依頼は飛び込み扱いとなり、保証されません。",
              "explainMarks": [
                [
                  "walk-in requests cannot be guaranteed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保証されません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Reserve the treatment at least two days before arriving",
              "explain": "Correct (Doc 1): Bullet 1 specifies that complimentary massages must be scheduled at least 48 hours (two days) prior to arrival.",
              "jaExplain": "正解(文書1): 箇条書き1の「到着の少なくとも48時間（2日）前までに予約する」という要件と一致します。",
              "explainMarks": [
                [
                  "scheduled at least 48 hours (two days) prior to arrival",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "到着の少なくとも48時間（2日）前までに予約する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Upgrade from a standard room to the Lighthouse Loft Villa",
              "explain": "Wrong: Complimentary massages are included in the Headland Balcony Suite as well, not exclusively in the Lighthouse Loft Villa.",
              "jaExplain": "誤り: 無料マッサージは Headland Balcony Suite にも含まれており、最上位ヴィラ限定ではありません。",
              "explainMarks": [
                [
                  "included in the Headland Balcony Suite as well",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最上位ヴィラ限定ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Book an East Wing suite during the weekday renovation period",
              "explain": "Wrong: Weekend packages check in Friday through Sunday, and choosing the East Wing is unrelated to guaranteeing spa availability.",
              "jaExplain": "誤り: 東棟の平日改修とスパ予約保証には関係がありません。",
              "explainMarks": [
                [
                  "unrelated to guaranteeing spa availability",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "関係がありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q192",
          "family": "f05-q192-windward-vaughn-tier",
          "number": 192,
          "docIndex": 1,
          "prompt": "Which package did Ms. Vaughn reserve for her October 9-11 stay?",
          "skill": "p7.crossref.package-id",
          "skillTag": "2-Doc Package Identification",
          "jaSkillTag": "2文書照合・宿泊プラン特定",
          "patternId": "p7.crossref-2doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Headland Balcony Suite",
            "one 60-minute herbal massage per guest; private fireplace deck",
            "reserved the mid-tier package that comes with the private fireplace deck and a 60-minute herbal massage for each of us, though we skipped the top-tier sailboat charter."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "Headland Balcony Suite",
              "explain": "Correct (Docs 1+2): Ms. Vaughn describes booking the mid-tier package with a private fireplace deck and a 60-minute herbal massage per guest while skipping the sailboat charter (Doc 2), which matches Headland Balcony Suite in Doc 1.",
              "jaExplain": "正解(文書1+2): 文書2の「専用暖炉付きデッキと60分ハーブマッサージ付きの中位プランで、帆船チャーターは外した」という記述が、文書1の Headland Balcony Suite と完全一致します。",
              "explainMarks": [
                [
                  "mid-tier package with a private fireplace deck and a 60-minute herbal massage per guest",
                  "cue"
                ],
                [
                  "matches Headland Balcony Suite in Doc 1",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "専用暖炉付きデッキと60分ハーブマッサージ付きの中位プラン",
                  "cue"
                ],
                [
                  "Headland Balcony Suite と完全一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Harbor View Standard",
              "explain": "Wrong: Harbor View Standard includes only breakfast and a bicycle loan, without a massage or private fireplace deck.",
              "jaExplain": "誤り: Harbor View Standard にはマッサージも専用暖炉デッキも含まれていません。",
              "explainMarks": [
                [
                  "without a massage or private fireplace deck",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マッサージも専用暖炉デッキも含まれていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Lighthouse Loft Villa",
              "explain": "Wrong: Ms. Vaughn explicitly states they skipped the top-tier sailboat charter and checked out at the standard 11:00 A.M. time, ruling out Lighthouse Loft Villa.",
              "jaExplain": "誤り: 最上位プランの帆船チャーターを見送り11時通常チェックアウトだったため、Lighthouse Loft Villa ではありません。",
              "explainMarks": [
                [
                  "skipped the top-tier sailboat charter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最上位プランの帆船チャーターを見送り",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Mendocino Ocean Cabin",
              "explain": "Wrong: No package called 'Mendocino Ocean Cabin' exists on the Windward Bluff Coastal Inn rate table.",
              "jaExplain": "誤り: 料金表に Mendocino Ocean Cabin というプラン名は存在しません。",
              "explainMarks": [
                [
                  "No package called 'Mendocino Ocean Cabin' exists",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "プラン名は存在しません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q193",
          "family": "f05-q193-windward-checkout-reason",
          "number": 193,
          "docIndex": 1,
          "prompt": "Why did Ms. Vaughn not speak with the manager on duty before departing?",
          "skill": "p7.inference.cause",
          "skillTag": "Review Cause Inference",
          "jaSkillTag": "口コミ内の理由把握",
          "patternId": "p7.inference-implied",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "evidence": [
            "checked out right at the standard 11:00 A.M. Sunday deadline, the manager on duty had not yet arrived at the front desk for me to raise the issue in person."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "She was still at her herbal massage appointment until Sunday afternoon.",
              "explain": "Wrong: Her herbal massage with Lukas Zimmerman took place on Saturday morning, not Sunday afternoon.",
              "jaExplain": "誤り: マッサージを受けたのは土曜午前であり、日曜午後ではありません。",
              "explainMarks": [
                [
                  "took place on Saturday morning",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "土曜午前であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The housekeeping supervisor had already refunded her entire room fee.",
              "explain": "Wrong: The housekeeping supervisor stopped the painters on Saturday, but no refund was issued at the inn; Mr. Ross issued credit by e-mail on Tuesday.",
              "jaExplain": "誤り: ハウスキーピング責任者は塗装業者を止めただけであり、宿泊料返金は行っていません。",
              "explainMarks": [
                [
                  "no refund was issued at the inn",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宿泊料返金は行っていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The manager had not arrived by the time she left at 11:00 A.M.",
              "explain": "Correct (Doc 2): Paragraph 3 explains she checked out at the standard 11:00 A.M. Sunday deadline for an early afternoon flight before the manager on duty had arrived at the front desk.",
              "jaExplain": "正解(文書2): 第3段落に、午後の早い便に乗るため標準の11時チェックアウトで出発した時点では当直マネージャーがまだフロントに出勤していなかったと記されています。",
              "explainMarks": [
                [
                  "checked out at the standard 11:00 A.M. Sunday deadline",
                  "cue"
                ],
                [
                  "before the manager on duty had arrived at the front desk",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "11時チェックアウトで出発した時点では",
                  "cue"
                ],
                [
                  "当直マネージャーがまだフロントに出勤していなかった",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She preferred to wait until the East Wing staining finished on October 30.",
              "explain": "Wrong: She posted her review on Monday, October 12, the very next day, rather than waiting until October 30.",
              "jaExplain": "誤り: 10月30日まで待ったのではなく、翌日の10月12日にオンライン口コミを投稿しています。",
              "explainMarks": [
                [
                  "posted her review on Monday, October 12",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "翌日の10月12日にオンライン口コミを投稿しています",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q194",
          "family": "f05-q194-windward-credit-3doc",
          "number": 194,
          "docIndex": 2,
          "prompt": "How much future-stay credit has Mr. Ross posted to Ms. Vaughn's guest profile, and why?",
          "skill": "p7.crossref.3doc-compensation",
          "skillTag": "3-Doc Service Guarantee Synthesis",
          "jaSkillTag": "3文書統合・保証クレジット額と理由",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "guests receive a $120 future-stay credit valid for 12 months.",
            "forcing us indoors and off our fireplace deck for nearly three hours",
            "posted our standard Guest Service Guarantee credit directly to your guest profile"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "$640, because the inn overcharged her for an unavailable sailboat charter",
              "explain": "Wrong: $640 is the full two-night rate of the Headland Balcony Suite, not the service-guarantee credit, and she never booked a sailboat charter.",
              "jaExplain": "誤り: 640ドルは2泊の宿泊料金であり保証クレジット額ではなく、帆船チャーターも予約していません。",
              "explainMarks": [
                [
                  "full two-night rate of the Headland Balcony Suite",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2泊の宿泊料金であり保証クレジット額ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$460, because her scheduled Saturday herbal massage had to be canceled",
              "explain": "Wrong: Her Saturday herbal massage with Lukas Zimmerman went smoothly and she praised it; $460 is the Harbor View Standard rate.",
              "jaExplain": "誤り: ハーブマッサージは予定どおり受けて高く評価しており、460ドルはスタンダードプランの料金です。",
              "explainMarks": [
                [
                  "went smoothly and she praised it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予定どおり受けて高く評価しており",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$250, because the front desk failed to reserve her an ocean-facing room",
              "explain": "Wrong: No $250 credit exists in Doc 1; Mr. Ross offered a West Wing suite on a future stay as an extra courtesy alongside the $120 guarantee credit.",
              "jaExplain": "誤り: 文書1に250ドルの保証規定はなく、西棟スイートの手配は次回宿泊時の好意提案です。",
              "explainMarks": [
                [
                  "No $250 credit exists in Doc 1",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "250ドルの保証規定はなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$120, because unauthorized Saturday deck staining disrupted her fireplace deck",
              "explain": "Correct (Docs 1+2+3): Doc 1 sets the Guest Service Guarantee credit at $120; Doc 2 reports Saturday railing staining drove them off their fireplace deck; Doc 3 confirms Mr. Ross posted that standard credit because the unauthorized painting error deprived them of their included deck.",
              "jaExplain": "正解(文書1+2+3): 文書1の保証クレジット額は120ドル、文書2で土曜午後の塗装作業により暖炉デッキが使えなかったと報告、文書3で無許可作業による不備として標準保証クレジット付与を明言しています。",
              "explainMarks": [
                [
                  "sets the Guest Service Guarantee credit at $120",
                  "answer"
                ],
                [
                  "unauthorized painting error deprived them of their included deck",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保証クレジット額は120ドル",
                  "answer"
                ],
                [
                  "無許可作業による不備として標準保証クレジット付与",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q195",
          "family": "f05-q195-windward-villa-perk",
          "number": 195,
          "docIndex": 2,
          "prompt": "What benefit normally limited to the Lighthouse Loft Villa is Mr. Ross offering Ms. Vaughn on her next visit?",
          "skill": "p7.crossref.3doc-perk",
          "skillTag": "3-Doc Courtesy Perk Synthesis",
          "jaSkillTag": "3文書統合・上位特典の特別付与",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Lighthouse Loft Villa",
            "late 2:00 P.M. Sunday check-out",
            "include complimentary 2:00 P.M. Sunday check-out normally reserved for our top-tier villa."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "A complimentary private sunset sailboat charter",
              "explain": "Wrong: Although the sailboat charter is also a Lighthouse Loft Villa perk in Doc 1, Mr. Ross offers late 2:00 P.M. Sunday check-out in Doc 3, not the sailboat charter.",
              "jaExplain": "誤り: 夕陽の帆船チャーターも最上位ヴィラの特典ですが、ロス氏が次回提供すると約束したのは14時のレイトチェックアウトです。",
              "explainMarks": [
                [
                  "not the sailboat charter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "約束したのは14時のレイトチェックアウトです",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Complimentary 2:00 P.M. check-out on Sunday",
              "explain": "Correct (Docs 1+2+3): Doc 1 restricts late 2:00 P.M. Sunday check-out to Lighthouse Loft Villa guests; Doc 2 notes Ms. Vaughn checked out at standard 11:00 A.M.; Doc 3 extends complimentary 2:00 P.M. Sunday check-out to her next stay.",
              "jaExplain": "正解(文書1+2+3): 日曜14時のレイトチェックアウトは文書1で最上位ヴィラ限定、文書2では11時退室でしたが、文書3で次回宿泊時に無料付帯すると申し出ています。",
              "explainMarks": [
                [
                  "restricts late 2:00 P.M. Sunday check-out to Lighthouse Loft Villa guests",
                  "cue"
                ],
                [
                  "extends complimentary 2:00 P.M. Sunday check-out to her next stay",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "日曜14時のレイトチェックアウトは文書1で最上位ヴィラ限定",
                  "cue"
                ],
                [
                  "次回宿泊時に無料付帯すると申し出ています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Free touring bicycle rentals throughout the weekend",
              "explain": "Wrong: Complimentary bicycle loan is listed under the entry-level Harbor View Standard tier, not as a perk exclusive to Lighthouse Loft Villa.",
              "jaExplain": "誤り: 自転車無料貸出はスタンダードプランの特典であり、最上位ヴィラ限定特典ではありません。",
              "explainMarks": [
                [
                  "entry-level Harbor View Standard tier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スタンダードプランの特典であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An extra 60-minute herbal massage with Mr. Zimmerman",
              "explain": "Wrong: Mr. Ross says he will pass along her compliments to Lukas Zimmerman, not add a second free massage exclusive to the villa.",
              "jaExplain": "誤り: ジマーマン氏へ称賛を伝えるとは書いていますが、追加マッサージ付与の記述はありません。",
              "explainMarks": [
                [
                  "pass along her compliments to Lukas Zimmerman",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "称賛を伝えるとは書いていますが",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p7-t03",
      "part": 7,
      "family": "f05-p7-t03-terrapulse-farming-expo",
      "setType": "triple",
      "range": [
        196,
        200
      ],
      "docs": [
        {
          "id": "f05-t03-doc1",
          "tabLabel": "Document 1: Trade Article",
          "genre": "article",
          "badge": "DOCUMENT 1 OF 3 · AGRITECH TRADE REPORT",
          "title": "TerraPulse Sensor Technologies Expands Soil-Moisture Network Across Three States",
          "meta": [
            [
              "Publication",
              "Riverland AgTech Ledger"
            ],
            [
              "Date",
              "July 8"
            ],
            [
              "Reporter",
              "Caleb Reyes"
            ]
          ],
          "paragraphs": [
            "OMAHA - Founded four years ago by agricultural telemetry specialists, TerraPulse Sensor Technologies has completed multi-season field trials of its solar-powered AeroRoot Pro soil-moisture probe across 180 grain farms in Nebraska, Iowa, and Kansas.",
            "Participating growers who linked the wireless probes to automated center-pivot sprinklers reduced irrigation water consumption by an average of 28 percent without sacrificing harvest yields. Because each solar node transmits hourly root-zone readings directly to a tablet dashboard, farm managers no longer need to drive across distant fields to inspect soil tension manually.",
            "Lead Hardware Engineer Linnea Svensson will present the full three-state trial dataset next month at the Sunbelt Precision Farming Expo in Des Moines. At the same conference, TerraPulse plans to debut a compact, lower-cost orchard edition probe tailored specifically for smaller specialty fruit growers."
          ]
        },
        {
          "id": "f05-t03-doc2",
          "tabLabel": "Document 2: Expo Schedule",
          "genre": "notice",
          "badge": "DOCUMENT 2 OF 3 · TECHNICAL WORKSHOP SCHEDULE",
          "title": "Sunbelt Precision Farming Expo - Friday Technical Workshops",
          "subtitle": "Des Moines Convention Center · Friday, August 14",
          "table": {
            "headers": [
              "Time",
              "Room",
              "Workshop Title",
              "Presenter"
            ],
            "rows": [
              [
                "9:00 A.M. - 10:15 A.M.",
                "Cedar Room 204",
                "Automated Drone Mapping for Row Crops",
                "Dr. Henrik Solberg"
              ],
              [
                "10:45 A.M. - 12:00 P.M.",
                "Birch Hall 110",
                "Solar-Powered Soil-Moisture Telemetry in Grain Production",
                "Linnea Svensson"
              ],
              [
                "1:30 P.M. - 2:45 P.M.",
                "Cedar Room 204",
                "Variable-Rate Fertilizer Calibration",
                "Rachelle Tremblay"
              ],
              [
                "3:15 P.M. - 4:30 P.M.",
                "Oak Theater 302",
                "Cold-Storage Monitoring for Regional Orchards",
                "David Ybarra"
              ]
            ]
          },
          "footerNote": "Exhibitor booths in Exhibition Hall C open to badge holders at 8:30 A.M. Presenters conducting live hardware demonstrations must check in with AV Coordinator Darren Underwood at the Speaker Desk at least 45 minutes prior to their scheduled workshop."
        },
        {
          "id": "f05-t03-doc3",
          "tabLabel": "Document 3: Coordinator E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · EXPO COORDINATION E-MAIL",
          "title": "Room Reassignment & Live Demo Setup for Friday's Session",
          "meta": [
            [
              "From",
              "Darren Underwood <exhibitors@sunbeltfarmexpo.org>"
            ],
            [
              "To",
              "Linnea Svensson <l.svensson@terrapulsetech.com>"
            ],
            [
              "Date",
              "Wednesday, August 12"
            ],
            [
              "Subject",
              "Room Reassignment & Live Demo Setup for Friday's Session"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Svensson,",
            "Pre-registration for your Friday morning workshop has just climbed past 210 attendees, exceeding the 140-seat fire capacity of Birch Hall 110. To accommodate everyone comfortably, we have reassigned your 10:45 A.M. session to Oak Theater 302 (300 seats), which remains open all morning ahead of Mr. Ybarra's 3:15 P.M. session.",
            "Our dock office confirmed that your colleague Sora Taniguchi already signed for the two freight pallets holding your prototype orchard probes at Booth C-18 this morning. In keeping with our 45-minute live-demo check-in window, please bring one assembled prototype to the Speaker Desk by 10:00 A.M. sharp on Friday so my crew can pair its wireless telemetry feed with Oak Theater's main projection screen before doors open.",
            "Please note that Ms. Tremblay's afternoon workshop in Cedar Room 204 and Dr. Solberg's morning session remain in their originally published rooms.",
            "Best regards, Darren Underwood, AV & Technical Program Coordinator"
          ]
        }
      ],
      "questions": [
        {
          "id": "f05-q196",
          "family": "f05-q196-terrapulse-trial-benefit",
          "number": 196,
          "docIndex": 0,
          "prompt": "According to the trade article, what outcome did participating grain farms achieve during TerraPulse's trials?",
          "skill": "p7.detail.outcome",
          "skillTag": "Trial Outcome Paraphrase",
          "jaSkillTag": "実証試験成果の言い換え把握",
          "patternId": "p7.paraphrased-detail",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "reduced irrigation water consumption by an average of 28 percent without sacrificing harvest yields."
          ],
          "correctKey": "A",
          "options": [
            {
              "key": "A",
              "text": "They cut irrigation water usage by over a quarter while keeping yields steady.",
              "explain": "Correct (Doc 1): Paragraph 2 reports that growers reduced irrigation water consumption by an average of 28 percent (over a quarter) without sacrificing harvest yields.",
              "jaExplain": "正解(文書1): 第2段落の「収穫量を落とさずに灌漑用水使用量を平均28%（4分の1超）削減した」を正確に言い換えています。",
              "explainMarks": [
                [
                  "average of 28 percent (over a quarter) without sacrificing harvest yields",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "収穫量を落とさずに灌漑用水使用量を平均28%（4分の1超）削減した",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They increased total grain harvest output by 28 percent across three states.",
              "explain": "Wrong: The 28 percent figure is the reduction in irrigation water consumption, not an increase in crop yield.",
              "jaExplain": "誤り: 28%という数値は収穫量の増加ではなく、灌漑用水使用量の削減率です。",
              "explainMarks": [
                [
                  "reduction in irrigation water consumption, not an increase in crop yield",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "収穫量の増加ではなく、灌漑用水使用量の削減率です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They replaced center-pivot sprinklers with underground orchard drip lines.",
              "explain": "Wrong: Participating grain farms linked the probes to existing automated center-pivot sprinklers; orchard probes are a new upcoming model.",
              "jaExplain": "誤り: 穀物農場では自動センターピボット散水機と連携させており、果樹園向け地下点滴への換装ではありません。",
              "explainMarks": [
                [
                  "linked the probes to existing automated center-pivot sprinklers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自動センターピボット散水機と連携させており",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They eliminated the need for wireless tablet dashboards during summer months.",
              "explain": "Wrong: Farm managers rely on hourly readings sent directly to a tablet dashboard instead of driving out to inspect soil manually.",
              "jaExplain": "誤り: タブレット画面を不要にしたのではなく、タブレット画面で遠隔監視することで巡回点検を不要にしました。",
              "explainMarks": [
                [
                  "rely on hourly readings sent directly to a tablet dashboard",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タブレット画面で遠隔監視することで",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q197",
          "family": "f05-q197-terrapulse-hall-opening",
          "number": 197,
          "docIndex": 1,
          "prompt": "According to the expo schedule, when do exhibitor booths in Exhibition Hall C open?",
          "skill": "p7.fine-print.time",
          "skillTag": "Schedule Footnote Scan",
          "jaSkillTag": "注記の開始時刻スキャン",
          "patternId": "p7.fine-print-metadata",
          "remedialLessonId": "r7-genre-scanning",
          "evidence": [
            "Exhibitor booths in Exhibition Hall C open to badge holders at 8:30 A.M."
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "At 9:00 A.M.",
              "explain": "Wrong: 9:00 A.M. is the start time of Dr. Solberg's drone mapping workshop in Cedar Room 204, after Exhibition Hall C has already opened.",
              "jaExplain": "誤り: 9時00分はソルベリ博士のワークショップ開始時刻であり、展示ホールの開場はそれより早い8時30分です。",
              "explainMarks": [
                [
                  "start time of Dr. Solberg's drone mapping workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ワークショップ開始時刻であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At 10:00 A.M.",
              "explain": "Wrong: 10:00 A.M. is Ms. Svensson's Speaker Desk check-in time in Doc 3, not the Exhibition Hall C opening time.",
              "jaExplain": "誤り: 10時00分はスヴェンソン氏の登壇者デスク受付期限であり、展示ホール開場時刻ではありません。",
              "explainMarks": [
                [
                  "Ms. Svensson's Speaker Desk check-in time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "登壇者デスク受付期限であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At 8:30 A.M.",
              "explain": "Correct (Doc 2): The schedule footnote states directly that exhibitor booths in Exhibition Hall C open to badge holders at 8:30 A.M.",
              "jaExplain": "正解(文書2): スケジュール注記に、展示ホールCの出展者ブースは8時30分に開場すると明記されています。",
              "explainMarks": [
                [
                  "exhibitor booths in Exhibition Hall C open to badge holders at 8:30 A.M.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "展示ホールCの出展者ブースは8時30分に開場する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "At 10:45 A.M.",
              "explain": "Wrong: 10:45 A.M. is the start time of Ms. Svensson's technical workshop, not when Exhibition Hall C opens.",
              "jaExplain": "誤り: 10時45分はスヴェンソン氏の講演開始時刻であり、展示ブース開場時刻ではありません。",
              "explainMarks": [
                [
                  "start time of Ms. Svensson's technical workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "講演開始時刻であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q198",
          "family": "f05-q198-terrapulse-room-change",
          "number": 198,
          "docIndex": 2,
          "prompt": "Why was Ms. Svensson's workshop moved out of Birch Hall 110?",
          "skill": "p7.revision.cause",
          "skillTag": "Schedule Override Cause",
          "jaSkillTag": "会場変更理由の把握",
          "patternId": "p7.revision-override-conflict",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "Pre-registration for your Friday morning workshop has just climbed past 210 attendees, exceeding the 140-seat fire capacity of Birch Hall 110."
          ],
          "correctKey": "B",
          "options": [
            {
              "key": "A",
              "text": "Birch Hall 110 lacked a wireless projection screen for sensor demos.",
              "explain": "Wrong: Doc 3 cites attendee overflow (over 210 registrants vs. 140 seats), not an equipment shortage in Birch Hall 110.",
              "jaExplain": "誤り: 映像設備の不足ではなく、事前登録者数が210名を超えて定員140名を上回ったことが理由です。",
              "explainMarks": [
                [
                  "not an equipment shortage in Birch Hall 110",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "映像設備の不足ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "More attendees registered than the original hall could legally hold.",
              "explain": "Correct (Doc 3): Paragraph 2 explains that pre-registration exceeded 210 attendees, surpassing Birch Hall 110's 140-seat fire capacity.",
              "jaExplain": "正解(文書3): 第2段落で、事前登録者が210名を超え、Birch Hall 110 の消防定員140席を上回ったため移動したと説明されています。",
              "explainMarks": [
                [
                  "pre-registration exceeded 210 attendees, surpassing Birch Hall 110's 140-seat fire capacity",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "事前登録者が210名を超え、Birch Hall 110 の消防定員140席を上回った",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Mr. Ybarra requested Birch Hall 110 for his afternoon orchard workshop.",
              "explain": "Wrong: Mr. Ybarra's 3:15 P.M. session was already scheduled in Oak Theater 302, not moved to Birch Hall 110.",
              "jaExplain": "誤り: イバラ氏の午後セッションは当初から Oak Theater 302 であり、会場交換の要望はありません。",
              "explainMarks": [
                [
                  "already scheduled in Oak Theater 302",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "当初から Oak Theater 302 であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Two freight pallets from TerraPulse arrived late at the convention dock.",
              "explain": "Wrong: Doc 3 confirms Ms. Taniguchi already signed for both freight pallets at Booth C-18 without delay.",
              "jaExplain": "誤り: タニグチ氏はブースC-18でパレット2台を滞りなく受領済みであり、配送遅延はありません。",
              "explainMarks": [
                [
                  "already signed for both freight pallets at Booth C-18",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "滞りなく受領済みであり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q199",
          "family": "f05-q199-terrapulse-oak-theater-3doc",
          "number": 199,
          "docIndex": 2,
          "prompt": "What is true about the 10:45 A.M. workshop now taking place in Oak Theater 302?",
          "skill": "p7.crossref.3doc-session",
          "skillTag": "3-Doc Session Identity Synthesis",
          "jaSkillTag": "3文書統合・移動セッション内容特定",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "field trials of its solar-powered AeroRoot Pro soil-moisture probe across 180 grain farms in Nebraska, Iowa, and Kansas.",
            "Solar-Powered Soil-Moisture Telemetry in Grain Production",
            "reassigned your 10:45 A.M. session to Oak Theater 302"
          ],
          "correctKey": "D",
          "options": [
            {
              "key": "A",
              "text": "It is led by Dr. Solberg and examines automated drone mapping.",
              "explain": "Wrong: Dr. Solberg leads the 9:00 A.M. drone mapping workshop, which Doc 3 confirms remains in Cedar Room 204.",
              "jaExplain": "誤り: ソルベリ博士のドローン測量講座は9時開始で、引き続き Cedar Room 204 で行われます。",
              "explainMarks": [
                [
                  "remains in Cedar Room 204",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "引き続き Cedar Room 204 で行われます",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It focuses on calibrating variable-rate fertilizer equipment with Ms. Tremblay.",
              "explain": "Wrong: Ms. Tremblay's fertilizer workshop starts at 1:30 P.M. and stays in Cedar Room 204.",
              "jaExplain": "誤り: トレンブレイ氏の肥料調整講座は13時30分から Cedar Room 204 のままです。",
              "explainMarks": [
                [
                  "starts at 1:30 P.M. and stays in Cedar Room 204",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "13時30分から Cedar Room 204 のままです",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It replaces Mr. Ybarra's 3:15 P.M. cold-storage session on the program.",
              "explain": "Wrong: Doc 3 notes Oak Theater 302 is free all morning ahead of Mr. Ybarra's 3:15 P.M. session; his session is not canceled or replaced.",
              "jaExplain": "誤り: Oak Theater 302 は午前中が空いているため移動しただけで、15時15分のイバラ氏の講座は予定どおり実施されます。",
              "explainMarks": [
                [
                  "his session is not canceled or replaced",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "イバラ氏の講座は予定どおり実施されます",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It covers AeroRoot Pro trial data gathered across three Midwestern states.",
              "explain": "Correct (Docs 1+2+3): Doc 3 moves Ms. Svensson's 10:45 A.M. workshop to Oak Theater 302; Doc 2 identifies it as Solar-Powered Soil-Moisture Telemetry in Grain Production; Doc 1 confirms she is presenting AeroRoot Pro trial results from 180 grain farms in Nebraska, Iowa, and Kansas.",
              "jaExplain": "正解(文書1+2+3): 文書3で Oak Theater 302 に移ったのはスヴェンソン氏の10時45分枠、文書2で穀物生産向け土壌水分計測講座と判明、文書1でネブラスカ・アイオワ・カンザス3州の AeroRoot Pro 実証データ発表とつながります。",
              "explainMarks": [
                [
                  "moves Ms. Svensson's 10:45 A.M. workshop to Oak Theater 302",
                  "cue"
                ],
                [
                  "presenting AeroRoot Pro trial results from 180 grain farms in Nebraska, Iowa, and Kansas",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Oak Theater 302 に移ったのはスヴェンソン氏の10時45分枠",
                  "cue"
                ],
                [
                  "ネブラスカ・アイオワ・カンザス3州の AeroRoot Pro 実証データ発表とつながります",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q200",
          "family": "f05-q200-terrapulse-demo-probe-3doc",
          "number": 200,
          "docIndex": 2,
          "prompt": "What is Ms. Svensson asked to bring to the Speaker Desk by 10:00 A.M. on August 14?",
          "skill": "p7.crossref.3doc-item",
          "skillTag": "3-Doc Demo Hardware Synthesis",
          "jaSkillTag": "3文書統合・持参機材と時刻特定",
          "patternId": "p7.crossref-3doc",
          "remedialLessonId": "r7-double-triple-synthesis",
          "evidence": [
            "debut a compact, lower-cost orchard edition probe tailored specifically for smaller specialty fruit growers.",
            "check in with AV Coordinator Darren Underwood at the Speaker Desk at least 45 minutes prior to their scheduled workshop.",
            "bring one assembled prototype to the Speaker Desk by 10:00 A.M. sharp on Friday"
          ],
          "correctKey": "C",
          "options": [
            {
              "key": "A",
              "text": "Printed copies of the three-state dataset for 210 registered guests",
              "explain": "Wrong: Mr. Underwood asks for one assembled prototype probe to test the wireless screen feed, not printed handouts.",
              "jaExplain": "誤り: 配布資料の印刷物ではなく、大画面への無線データ転送を事前確認するための組立済み試作プローブ1台が求められています。",
              "explainMarks": [
                [
                  "not printed handouts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配布資料の印刷物ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Signed freight receipts collected by Ms. Taniguchi at the dock",
              "explain": "Wrong: The dock office already confirmed Ms. Taniguchi signed for both freight pallets; Ms. Svensson does not need to bring receipts to the Speaker Desk.",
              "jaExplain": "誤り: 搬入口での受領署名は確認済みであり、領収書を登壇者デスクへ持参する指示はありません。",
              "explainMarks": [
                [
                  "already confirmed Ms. Taniguchi signed for both freight pallets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受領署名は確認済みであり",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An assembled prototype of TerraPulse's lower-cost orchard sensor probe",
              "explain": "Correct (Docs 1+2+3): Doc 3 asks Ms. Svensson to bring one assembled prototype orchard probe from Booth C-18 to the Speaker Desk by 10:00 A.M. (matching Doc 2's 45-minute rule before 10:45 A.M.), which Doc 1 identifies as TerraPulse's new lower-cost orchard edition probe.",
              "jaExplain": "正解(文書1+2+3): 文書3で10時00分（文書2の45分前規定と一致）までに登壇者デスクへ持参するよう依頼された組立済み果樹園向け試作機は、文書1で初公開予定の低価格果樹園向けセンサープローブです。",
              "explainMarks": [
                [
                  "bring one assembled prototype orchard probe from Booth C-18 to the Speaker Desk by 10:00 A.M.",
                  "cue"
                ],
                [
                  "TerraPulse's new lower-cost orchard edition probe",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "登壇者デスクへ持参するよう依頼された組立済み果樹園向け試作機",
                  "cue"
                ],
                [
                  "文書1で初公開予定の低価格果樹園向けセンサープローブです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A backup automated sprinkler controller borrowed from Booth C-18",
              "explain": "Wrong: Booth C-18 holds two pallets of prototype orchard probes, not automated sprinkler controllers.",
              "jaExplain": "誤り: ブースC-18に届いているのは果樹園向け試作プローブであり、散水制御装置ではありません。",
              "explainMarks": [
                [
                  "holds two pallets of prototype orchard probes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "果樹園向け試作プローブであり",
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
