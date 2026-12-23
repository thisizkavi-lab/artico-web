// Auto-compiled verified Artico TOEIC bank module. Zero em dashes.
import type { ToeicMockReadingSection } from '../mocks/index.ts'

export const MOCK_FORM_03_READING: ToeicMockReadingSection = {
  "part5": [
    {
      "id": "f03-q101",
      "family": "f03-p5-101-wordform-adv-before-pp-securely",
      "number": 101,
      "part": 5,
      "sentence": "All refrigerated vaccine cartons must be ------- sealed before leaving the Harrow Medical Supply depot.",
      "correctKey": "B",
      "skill": "part5.word-form.adverb-modifying-participle",
      "skillTag": "Adverb Modifying Past Participle",
      "jaSkillTag": "過去分詞を修飾する副詞",
      "evidence": "must be ------- sealed",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "All refrigerated vaccine cartons"
        },
        {
          "role": "verb",
          "label": "Modal + Passive Auxiliary",
          "jaLabel": "助動詞＋受動助動詞",
          "text": "must be"
        },
        {
          "role": "blank",
          "label": "Manner Adverb Slot",
          "jaLabel": "様態副詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Past Participle",
          "jaLabel": "過去分詞",
          "text": "sealed"
        },
        {
          "role": "modifier",
          "label": "Time Phrase",
          "jaLabel": "時の修飾句",
          "text": "before leaving the Harrow Medical Supply depot."
        }
      ],
      "l1Trap": "Seeing \"must be\" right before the blank tempts learners to pick adjective \"secure\" or passive participle \"secured\", overlooking that past participle \"sealed\" already completes the passive verb phrase.",
      "jaL1Trap": "直前の must be に反応して形容詞 secure や過去分詞 secured を選びがちですが、直後に受動態を完成させる過去分詞 sealed があるため、その間には sealed を修飾する副詞 securely が必要です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "secure",
          "explain": "Wrong: Adjective or base verb \"secure\" cannot modify the past participle \"sealed\" inside the passive verb phrase.",
          "jaExplain": "誤り: 形容詞・動詞の secure は直後の過去分詞 sealed を修飾できません。",
          "explainMarks": [
            [
              "Adjective or base verb \"secure\" cannot modify the past participle \"sealed\" inside the passive verb phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "直後の過去分詞 sealed を修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "securely",
          "explain": "Correct: Manner adverb \"securely\" modifies the past participle \"sealed\" to form \"must be securely sealed\".",
          "jaExplain": "正解: 「確実に密閉されなければならない (must be securely sealed)」を作る副詞 securely が適切です。",
          "explainMarks": [
            [
              "Manner adverb \"securely\" modifies the past participle \"sealed\" to form \"must be securely sealed\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「確実に密閉されなければならない (must be securely sealed)」を作る副詞 securely が適切です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "security",
          "explain": "Wrong: Abstract noun \"security\" cannot stand between passive auxiliary \"be\" and past participle \"sealed\".",
          "jaExplain": "誤り: 名詞 security は be動詞と過去分詞 sealed の間に置けません。",
          "explainMarks": [
            [
              "Abstract noun \"security\" cannot stand between passive auxiliary \"be\" and past participle \"sealed\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              " be動詞と過去分詞 sealed の間に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "secured",
          "explain": "Wrong: Past participle \"secured\" collides with the following past participle \"sealed\" without a conjunction.",
          "jaExplain": "誤り: 過去分詞 secured を置くと直後の過去分詞 sealed と接続詞なしで衝突し、構文が成立しません。",
          "explainMarks": [
            [
              "Past participle \"secured\" collides with the following past participle \"sealed\" without a conjunction",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去分詞 secured を置くと直後の過去分詞 sealed と接続詞なしで衝突し",
              "trap"
            ],
            [
              "構文が成立しません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-adv-adj-participle",
      "l1TrapMarks": [
        [
          "Seeing \"must be\" right before the blank tempts learners to pick adjective \"secure\" or passive participle \"secured\"",
          "trap"
        ],
        [
          "overlooking that past participle \"sealed\" already completes the passive verb phrase",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直後に受動態を完成させる過去分詞 sealed があるため",
          "trap"
        ],
        [
          "その間には sealed を修飾する副詞 securely が必要です",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q102",
      "family": "f03-p5-102-pronoun-reflexive-emphasis-themselves",
      "number": 102,
      "part": 5,
      "sentence": "Because the regional IT help desk is understaffed this week, staff members are asked to install the security update -------.",
      "correctKey": "D",
      "skill": "part5.pronoun.reflexive-emphasis",
      "skillTag": "Emphatic Reflexive Pronoun (themselves)",
      "jaSkillTag": "強調・自力動作を表す再帰代名詞 (themselves)",
      "evidence": "staff members are asked to install the security update -------",
      "chunks": [
        {
          "role": "connector",
          "label": "Reason Clause",
          "jaLabel": "理由の従属節",
          "text": "Because the regional IT help desk is understaffed this week,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "staff members"
        },
        {
          "role": "verb",
          "label": "Passive Verb + Infinitive",
          "jaLabel": "受動動詞＋不定詞",
          "text": "are asked to install"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "the security update"
        },
        {
          "role": "blank",
          "label": "Reflexive Emphasis Slot",
          "jaLabel": "再帰代名詞スロット",
          "text": "-------."
        }
      ],
      "l1Trap": "Because the infinitive already has a complete direct object (\"the security update\"), learners sometimes hesitate to place a pronoun at the end; reflexive \"themselves\" functions adverbially here to mean \"without outside help\".",
      "jaL1Trap": "install の目的語 the security update がすでに揃っているため代名詞の役割を見失いやすい問題です。文末に再帰代名詞 themselves を置くことで「自分自身で（自力で）」という意味を添えられます。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "them",
          "explain": "Wrong: Object pronoun \"them\" cannot follow a verb phrase that already has its direct object (\"the security update\").",
          "jaExplain": "誤り: 目的格代名詞 them は、すでに目的語 the security update を持つ動詞句の後ろに続けて置けません。",
          "explainMarks": [
            [
              "Object pronoun \"them\" cannot follow a verb phrase that already has its direct object",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "目的格代名詞 them は",
              "trap"
            ],
            [
              "すでに目的語 the security update を持つ動詞句の後ろに続けて置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "their",
          "explain": "Wrong: Possessive determiner \"their\" requires a following noun and cannot stand alone at the end of a clause.",
          "jaExplain": "誤り: 所有格 their は後ろに名詞を伴う必要があり、単独で文末に置けません。",
          "explainMarks": [
            [
              "Possessive determiner \"their\" requires a following noun and cannot stand alone at the end of a clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "所有格 their は後ろに名詞を伴う必要があり",
              "trap"
            ],
            [
              "単独で文末に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "theirs",
          "explain": "Wrong: Possessive pronoun \"theirs\" stands for an owned noun phrase and cannot express self-performed action after \"install the security update\".",
          "jaExplain": "誤り: 所有代名詞 theirs（彼らのもの）は自力で実行する意味を表せず、構文的にも不適です。",
          "explainMarks": [
            [
              "Possessive pronoun \"theirs\" stands for an owned noun phrase and cannot express self-performed action after \"install the security update\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "自力で実行する意味を表せず",
              "trap"
            ],
            [
              "構文的にも不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "themselves",
          "explain": "Correct: Emphatic reflexive pronoun \"themselves\" refers back to plural \"staff members\" to mean \"on their own without IT support\".",
          "jaExplain": "正解: 複数主語 staff members を受けて「各自で・自力で」を表す再帰代名詞 themselves が正解です。",
          "explainMarks": [
            [
              "Emphatic reflexive pronoun \"themselves\" refers back to plural \"staff members\" to mean \"on their own without IT support\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数主語 staff members を受けて「各自で・自力で」を表す再帰代名詞 themselves が正解です",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.pronoun-case-reflexive",
      "l1TrapMarks": [
        [
          "the infinitive already has a complete direct object",
          "trap"
        ],
        [
          "learners sometimes hesitate to place a pronoun at the end",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "install の目的語 the security update がすでに揃っているため代名詞の役割を見失いやすい問題です",
          "trap"
        ],
        [
          "文末に再帰代名詞 themselves を置くことで「自分自身で（自力で）」という意味を添えられます",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q103",
      "family": "f03-p5-103-prep-concession-despite-vs-conjs",
      "number": 103,
      "part": 5,
      "sentence": "------- a sudden drop in raw-material costs during the third quarter, retail prices for ceramic tiles remained unchanged.",
      "correctKey": "A",
      "skill": "part5.preposition.concessive-despite",
      "skillTag": "Concessive Preposition vs. Conjunction (Despite)",
      "jaSkillTag": "譲歩の前置詞と接続詞の識別 (Despite)",
      "evidence": "------- a sudden drop in raw-material costs during the third quarter, retail prices ... remained unchanged",
      "chunks": [
        {
          "role": "blank",
          "label": "Concessive Preposition Slot",
          "jaLabel": "譲歩前置詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Noun Phrase Object",
          "jaLabel": "名詞句（前置詞の目的語）",
          "text": "a sudden drop in raw-material costs during the third quarter,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "retail prices for ceramic tiles"
        },
        {
          "role": "verb",
          "label": "Main Verb + Complement",
          "jaLabel": "主節の動詞＋補語",
          "text": "remained unchanged."
        }
      ],
      "l1Trap": "Japanese translates \"Despite\", \"Although\", and \"Even though\" identically as \"ni mo kakawarazu\" (〜にもかかわらず); always check whether the opening phrase contains a finite verb (here \"drop\" is a noun preceded by \"a sudden\").",
      "jaL1Trap": "「〜にもかかわらず」という意味だけでは Despite / Although / Even though を区別できません。直後の a sudden drop ... は動詞を含まない名詞句なので、前置詞 Despite を選びます。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "Despite",
          "explain": "Correct: Preposition \"Despite\" properly takes the noun phrase \"a sudden drop in raw-material costs during the third quarter\" to express contrast.",
          "jaExplain": "正解: 名詞句 a sudden drop ... を目的語に取って「〜にもかかわらず」を表す前置詞 Despite が正解です。",
          "explainMarks": [
            [
              "Preposition \"Despite\" properly takes the noun phrase \"a sudden drop in raw-material costs during the third quarter\" to express contrast",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句 a sudden drop ... を目的語に取って「〜にもかかわらず」を表す前置詞 Despite が正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Although",
          "explain": "Wrong: Subordinating conjunction \"Although\" requires a subject and finite verb, not a noun phrase alone.",
          "jaExplain": "誤り: 接続詞 Although の後ろには主語＋動詞を含む節が必要で、名詞句だけを続けることはできません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"Although\" requires a subject and finite verb",
              "trap"
            ],
            [
              "not a noun phrase alone",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句だけを続けることはできません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Even though",
          "explain": "Wrong: Subordinating conjunction \"Even though\" requires a full clause with a finite verb and cannot precede a pure noun phrase.",
          "jaExplain": "誤り: Even though も従位接続詞であり、定動詞のない名詞句 a sudden drop ... を直接導けません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"Even though\" requires a full clause with a finite verb and cannot precede a pure noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Even though も従位接続詞であり",
              "trap"
            ],
            [
              "定動詞のない名詞句 a sudden drop ... を直接導けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "However",
          "explain": "Wrong: Conjunctive adverb \"However\" cannot take a noun phrase object or join a phrase to the main clause.",
          "jaExplain": "誤り: 副詞 However は後ろに名詞句を取る前置詞の働きを持たず、構文が破綻します。",
          "explainMarks": [
            [
              "Conjunctive adverb \"However\" cannot take a noun phrase object or join a phrase to the main clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "後ろに名詞句を取る前置詞の働きを持たず",
              "trap"
            ],
            [
              "構文が破綻します",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.prep-vs-conj",
      "l1TrapMarks": [
        [
          "Japanese translates \"Despite\"",
          "trap"
        ],
        [
          "\"Even though\" identically as \"ni mo kakawarazu\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "「〜にもかかわらず」という意味だけでは Despite / Although / Even though を区別できません",
          "trap"
        ],
        [
          "前置詞 Despite を選びます",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q104",
      "family": "f03-p5-104-wordform-noun-full-compliance",
      "number": 104,
      "part": 5,
      "sentence": "Independent inspectors visited the Noda Precision Tools plant yesterday to verify full ------- with municipal emissions standards.",
      "correctKey": "C",
      "skill": "part5.word-form.noun-object-after-adjective",
      "skillTag": "Abstract Noun Object After Adjective (full compliance)",
      "jaSkillTag": "形容詞の後ろの目的語名詞 (full compliance)",
      "evidence": "to verify full ------- with municipal emissions standards",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Independent inspectors"
        },
        {
          "role": "verb",
          "label": "Past Action Verb",
          "jaLabel": "過去動詞",
          "text": "visited"
        },
        {
          "role": "object",
          "label": "Direct Object + Time",
          "jaLabel": "目的語＋時",
          "text": "the Noda Precision Tools plant yesterday"
        },
        {
          "role": "connector",
          "label": "Purpose Infinitive + Adjective",
          "jaLabel": "目的不定詞＋形容詞",
          "text": "to verify full"
        },
        {
          "role": "blank",
          "label": "Abstract Noun Slot",
          "jaLabel": "抽象名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Prepositional Complement",
          "jaLabel": "前置詞句補足",
          "text": "with municipal emissions standards."
        }
      ],
      "l1Trap": "Because \"comply with\" and \"compliant with\" are common expressions, learners who scan only \"------- with\" miss that transitive verb \"verify\" plus adjective \"full\" demands a noun head.",
      "jaL1Trap": "空欄直後の with に注目して comply with や compliant with を選びやすい問題です。他動詞 verify ＋形容詞 full の後ろには目的語の核となる名詞 compliance が必須です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "comply",
          "explain": "Wrong: Base verb \"comply\" cannot serve as the noun object of \"verify\" after adjective \"full\".",
          "jaExplain": "誤り: 動詞原形 comply は形容詞 full の後ろに置けず、verify の目的語になれません。",
          "explainMarks": [
            [
              "Base verb \"comply\" cannot serve as the noun object of \"verify\" after adjective \"full\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 full の後ろに置けず",
              "trap"
            ],
            [
              "verify の目的語になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "compliant",
          "explain": "Wrong: Adjective \"compliant\" leaves the object phrase \"full -------\" without a head noun after transitive verb \"verify\".",
          "jaExplain": "誤り: 形容詞 compliant では他動詞 verify の目的語となる名詞の核が欠落します。",
          "explainMarks": [
            [
              "Adjective \"compliant\" leaves the object phrase \"full -------\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 compliant では他動詞 verify の目的語となる名詞の核が欠落します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "compliance",
          "explain": "Correct: Uncountable noun \"compliance\" completes the object phrase \"full compliance with municipal emissions standards\".",
          "jaExplain": "正解: 「完全な遵守を確認する (verify full compliance with)」を完成させる名詞 compliance が正解です。",
          "explainMarks": [
            [
              "Uncountable noun \"compliance\" completes the object phrase \"full compliance with municipal emissions standards\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「完全な遵守を確認する (verify full compliance with)」を完成させる名詞 compliance が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "complied",
          "explain": "Wrong: Past verb \"complied\" cannot occupy a noun slot governed by \"verify full\".",
          "jaExplain": "誤り: 過去形・過去分詞の complied は full の後ろで目的語名詞になれません。",
          "explainMarks": [
            [
              "Past verb \"complied\" cannot occupy a noun slot governed by \"verify full\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              " full の後ろで目的語名詞になれません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-noun-slot",
      "l1TrapMarks": [
        [
          "\"comply with\" and \"compliant with\" are common expressions",
          "trap"
        ],
        [
          "learners who scan only \"------- with\" miss that transitive verb \"verify\" plus adjective \"full\" demands a noun head",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "空欄直後の with に注目して comply with や compliant with を選びやすい問題です",
          "trap"
        ],
        [
          "他動詞 verify ＋形容詞 full の後ろには目的語の核となる名詞 compliance が必須です",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q105",
      "family": "f03-p5-105-vocab-verb-allocate-funds",
      "number": 105,
      "part": 5,
      "sentence": "The municipal council voted last night to ------- an additional $1.4 million to pedestrian bridge repairs along the riverfront.",
      "correctKey": "A",
      "skill": "part5.vocabulary.finance-verb-allocate",
      "skillTag": "Budget Verb Collocation (allocate ... to)",
      "jaSkillTag": "予算配分の動詞コロケーション (allocate ... to)",
      "evidence": "voted last night to ------- an additional $1.4 million to pedestrian bridge repairs",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The municipal council"
        },
        {
          "role": "verb",
          "label": "Main Verb + Time",
          "jaLabel": "主動詞＋時",
          "text": "voted last night to"
        },
        {
          "role": "blank",
          "label": "Budget Action Verb",
          "jaLabel": "予算配分動詞",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Funding Amount",
          "jaLabel": "予算額（目的語）",
          "text": "an additional $1.4 million"
        },
        {
          "role": "modifier",
          "label": "Target Project",
          "jaLabel": "配分先（to句）",
          "text": "to pedestrian bridge repairs along the riverfront."
        }
      ],
      "l1Trap": "All four verbs end in \"-ate\", encouraging sound-alike guessing; check both transitivity (\"collaborate\" is intransitive) and the fixed funding frame \"allocate [funds] to [project]\".",
      "jaL1Trap": "-ate で終わる動詞が並ぶため語形だけで迷いやすい問題です。「予算を特定の事業に割り当てる (allocate [金額] to [対象])」という定型と他動詞性で即決します。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "allocate",
          "explain": "Correct: Transitive verb \"allocate\" means to formally assign funds or resources to a specific project (\"allocate $1.4 million to repairs\").",
          "jaExplain": "正解: 「（資金・資源を）〜に割り当てる」という意味の他動詞 allocate が予算議決の文脈と to 句に完全一致します。",
          "explainMarks": [
            [
              "Transitive verb \"allocate\" means to formally assign funds or resources to a specific project",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（資金・資源を）〜に割り当てる」という意味の他動詞 allocate が予算議決の文脈と to 句に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "accumulate",
          "explain": "Wrong: \"Accumulate\" means to gather or build up gradually over time, not to assign budget funds to a repair project by vote.",
          "jaExplain": "誤り: accumulate（蓄積する）は時間をかけて貯める動作であり、議会が修繕事業へ資金配分する意味に合いません。",
          "explainMarks": [
            [
              "\"Accumulate\" means to gather or build up gradually over time",
              "trap"
            ],
            [
              "not to assign budget funds to a repair project by vote",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "時間をかけて貯める動作であり",
              "trap"
            ],
            [
              "議会が修繕事業へ資金配分する意味に合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "collaborate",
          "explain": "Wrong: Intransitive verb \"collaborate\" (= work together with) cannot take direct object \"an additional $1.4 million\".",
          "jaExplain": "誤り: collaborate（協力する）は自動詞のため、直後に目的語 an additional $1.4 million を取れません。",
          "explainMarks": [
            [
              "Intransitive verb \"collaborate\" (= work together with) cannot take direct object \"an additional $1.4 million\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "collaborate（協力する）は自動詞のため",
              "trap"
            ],
            [
              "直後に目的語 an additional $1.4 million を取れません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "demonstrate",
          "explain": "Wrong: \"Demonstrate\" (= show or prove) makes no logical sense with directing $1.4 million to bridge repairs.",
          "jaExplain": "誤り: demonstrate（実演する・証明する）は資金を橋の修繕に充てる文脈と意味が合いません。",
          "explainMarks": [
            [
              "\"Demonstrate\" (= show or prove) makes no logical sense with directing $1.4 million to bridge repairs",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "資金を橋の修繕に充てる文脈と意味が合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-verb",
      "l1TrapMarks": [
        [
          "All four verbs end in \"-ate\"",
          "trap"
        ],
        [
          "encouraging sound-alike guessing",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "-ate で終わる動詞が並ぶため",
          "trap"
        ],
        [
          "「予算を特定の事業に割り当てる (allocate [金額] to [対象])」という定型と他動詞性で即決します",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q106",
      "family": "f03-p5-106-wordform-adj-highly-competitive",
      "number": 106,
      "part": 5,
      "sentence": "To attract experienced software architects, Kessler Microelectronics introduced a highly ------- compensation package last month.",
      "correctKey": "D",
      "skill": "part5.word-form.adjective-after-degree-adverb",
      "skillTag": "Adjective After Degree Adverb (a highly + Adj + Noun)",
      "jaSkillTag": "程度副詞の後ろの名詞修飾形容詞 (highly competitive)",
      "evidence": "introduced a highly ------- compensation package",
      "chunks": [
        {
          "role": "connector",
          "label": "Purpose Infinitive",
          "jaLabel": "目的不定詞句",
          "text": "To attract experienced software architects,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "Kessler Microelectronics"
        },
        {
          "role": "verb",
          "label": "Action Verb + Det + Adv",
          "jaLabel": "動詞＋冠詞＋程度副詞",
          "text": "introduced a highly"
        },
        {
          "role": "blank",
          "label": "Adjective Slot",
          "jaLabel": "形容詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Compound Noun Head",
          "jaLabel": "複合名詞の核",
          "text": "compensation package"
        },
        {
          "role": "modifier",
          "label": "Time Adverbial",
          "jaLabel": "時の副詞句",
          "text": "last month."
        }
      ],
      "l1Trap": "Seeing \"-ly\" adverb \"highly\" right before the blank can trick learners into either picking another adverb (\"competitively\") or overlooking that \"highly\" must modify an adjective preceding the noun phrase \"compensation package\".",
      "jaL1Trap": "直前の副詞 highly に引きずられて副詞 competitively を選んだり、名詞 competition と迷ったりしがちですが、「冠詞 a ＋ 程度副詞 highly ＋ 形容詞 ＋ 名詞句 compensation package」の語順から形容詞 competitive が確定します。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "compete",
          "explain": "Wrong: Base verb \"compete\" cannot be modified by degree adverb \"highly\" inside a noun phrase.",
          "jaExplain": "誤り: 動詞原形 compete は冠詞 a ＋副詞 highly の後ろに入って名詞句を修飾できません。",
          "explainMarks": [
            [
              "Base verb \"compete\" cannot be modified by degree adverb \"highly\" inside a noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 compete は冠詞 a ＋副詞 highly の後ろに入って名詞句を修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "competition",
          "explain": "Wrong: Noun \"competition\" cannot be modified by degree adverb \"highly\" before \"compensation package\".",
          "jaExplain": "誤り: 名詞 competition は程度副詞 highly の修飾を受けられず、名詞句 compensation package の前に入れません。",
          "explainMarks": [
            [
              "Noun \"competition\" cannot be modified by degree adverb \"highly\" before \"compensation package\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "程度副詞 highly の修飾を受けられず",
              "trap"
            ],
            [
              "名詞句 compensation package の前に入れません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "competitively",
          "explain": "Wrong: Adverb \"competitively\" cannot directly modify the noun phrase \"compensation package\" without a following adjective or participle.",
          "jaExplain": "誤り: 副詞 competitively は名詞句 compensation package を直接修飾できません。",
          "explainMarks": [
            [
              "Adverb \"competitively\" cannot directly modify the noun phrase \"compensation package\" without a following adjective or participle",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 competitively は名詞句 compensation package を直接修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "competitive",
          "explain": "Correct: Adjective \"competitive\" is modified by \"highly\" and describes \"compensation package\" (= offering attractive pay relative to rival employers).",
          "jaExplain": "正解: 「非常に競争力のある報酬パッケージ (a highly competitive compensation package)」を作る形容詞 competitive が正解です。",
          "explainMarks": [
            [
              "Adjective \"competitive\" is modified by \"highly\" and describes \"compensation package\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「非常に競争力のある報酬パッケージ (a highly competitive compensation package)」を作る形容詞 competitive が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-adj-slot",
      "l1TrapMarks": [
        [
          "Seeing \"-ly\" adverb \"highly\" right before the blank can trick learners into either picking another adverb (\"competitively\") or overlooking that \"highly\" must modify an adjective preceding the noun phrase \"compensation package\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直前の副詞 highly に引きずられて副詞 competitively を選んだり",
          "trap"
        ],
        [
          "形容詞 competitive が確定します",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q107",
      "family": "f03-p5-107-verb-sva-plural-head-require",
      "number": 107,
      "part": 5,
      "sentence": "Several modifications to the original floor plan for the Dunmore Orthopedic Clinic ------- approval from the structural engineering board before construction begins.",
      "correctKey": "B",
      "skill": "part5.verb.subject-verb-agreement-plural",
      "skillTag": "Plural Subject-Verb Agreement Across Modifiers",
      "jaSkillTag": "修飾句をまたぐ複数主語との数の一致",
      "evidence": "Several modifications (to the original floor plan for the Dunmore Orthopedic Clinic) ------- approval",
      "chunks": [
        {
          "role": "subject",
          "label": "Plural Subject Head",
          "jaLabel": "複数主語の核",
          "text": "Several modifications"
        },
        {
          "role": "modifier",
          "label": "Prepositional Modifiers",
          "jaLabel": "前置詞による後置修飾",
          "text": "to the original floor plan for the Dunmore Orthopedic Clinic"
        },
        {
          "role": "blank",
          "label": "Plural Finite Verb Slot",
          "jaLabel": "複数定動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object + Source",
          "jaLabel": "目的語＋承認主体",
          "text": "approval from the structural engineering board"
        },
        {
          "role": "modifier",
          "label": "Time Clause",
          "jaLabel": "時の従属節",
          "text": "before construction begins."
        }
      ],
      "l1Trap": "Two singular nouns (\"floor plan\" and \"Dunmore Orthopedic Clinic\") sit right before the verb, pulling learners toward singular \"requires\" or \"has required\" instead of matching the true plural head \"Several modifications\".",
      "jaL1Trap": "空欄の直前に単数名詞 floor plan や Dunmore Orthopedic Clinic があるため単数動詞 requires に釣られがちですが、前置詞句を除いた主語の核は複数名詞 Several modifications なので複数形 require が正解です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "requires",
          "explain": "Wrong: Third-person singular verb \"requires\" disagrees with the plural subject head \"Several modifications\".",
          "jaExplain": "誤り: 三人称単数形 requires は複数主語 Several modifications と数が一致しません。",
          "explainMarks": [
            [
              "Third-person singular verb \"requires\" disagrees with the plural subject head \"Several modifications\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "三人称単数形 requires は複数主語 Several modifications と数が一致しません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "require",
          "explain": "Correct: Plural present verb \"require\" agrees with \"Several modifications\" and aligns with present-time condition \"before construction begins\".",
          "jaExplain": "正解: 複数主語 Several modifications に呼応し、着工前の必須条件を表す現在形 require が正解です。",
          "explainMarks": [
            [
              "Plural present verb \"require\" agrees with \"Several modifications\" and aligns with present-time condition \"before construction begins\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数主語 Several modifications に呼応し",
              "answer"
            ],
            [
              "着工前の必須条件を表す現在形 require が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "requiring",
          "explain": "Wrong: Present participle \"requiring\" cannot act as the main finite verb of the sentence.",
          "jaExplain": "誤り: 現在分詞 requiring だけでは主節の定動詞が欠落し、文として完結しません。",
          "explainMarks": [
            [
              "Present participle \"requiring\" cannot act as the main finite verb of the sentence",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主節の定動詞が欠落し",
              "trap"
            ],
            [
              "文として完結しません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "has required",
          "explain": "Wrong: Singular auxiliary \"has\" fails subject-verb agreement with plural \"Several modifications\".",
          "jaExplain": "誤り: 単数用の助動詞 has は複数主語 Several modifications と数の一致に反します。",
          "explainMarks": [
            [
              "Singular auxiliary \"has\" fails subject-verb agreement with plural \"Several modifications\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "単数用の助動詞 has は複数主語 Several modifications と数の一致に反します",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.sv-agreement-long",
      "l1TrapMarks": [
        [
          "Two singular nouns (\"floor plan\" and \"Dunmore Orthopedic Clinic\") sit right before the verb",
          "trap"
        ],
        [
          "pulling learners toward singular \"requires\" or \"has required\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "前置詞句を除いた主語の核は複数名詞 Several modifications なので複数形 require が正解です",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-q108",
      "family": "f03-p5-108-prep-during-vs-while",
      "number": 108,
      "part": 5,
      "sentence": "Visitors are kindly asked to silence all mobile phones ------- the guided tour of the Rosedale Botanical Conservatory.",
      "correctKey": "C",
      "skill": "part5.preposition.during-vs-while",
      "skillTag": "Preposition vs. Conjunction of Time (during vs. while)",
      "jaSkillTag": "期間を表す前置詞と接続詞の識別 (during と while)",
      "evidence": "silence all mobile phones ------- the guided tour",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Visitors"
        },
        {
          "role": "verb",
          "label": "Polite Request Verb",
          "jaLabel": "依頼の動詞句",
          "text": "are kindly asked to silence"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "all mobile phones"
        },
        {
          "role": "blank",
          "label": "Time Preposition Slot",
          "jaLabel": "時の前置詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Event Noun Phrase",
          "jaLabel": "行事を表す名詞句",
          "text": "the guided tour of the Rosedale Botanical Conservatory."
        }
      ],
      "l1Trap": "Japanese renders both \"during\" and \"while\" as \"no aida\" (〜の間), causing learners to pick \"while\" before a named event noun phrase (\"the guided tour\") that has no subject or verb.",
      "jaL1Trap": "日本語では during も while も「〜の間」と訳されるため混同しやすい典型問題です。後ろが名詞句 the guided tour だけなので、前置詞 during を選びます。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "while",
          "explain": "Wrong: Subordinating conjunction \"while\" requires a finite clause (or participial phrase), not a pure noun phrase like \"the guided tour\".",
          "jaExplain": "誤り: 接続詞 while の後ろには節（または分詞句）が必要で、名詞句 the guided tour だけを続けることはできません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"while\" requires a finite clause",
              "trap"
            ],
            [
              "not a pure noun phrase like \"the guided tour\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句 the guided tour だけを続けることはできません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "when",
          "explain": "Wrong: Subordinating conjunction \"when\" cannot govern the bare noun phrase \"the guided tour\" without a subject and verb.",
          "jaExplain": "誤り: 接続詞 when は後ろに主語＋動詞の節を必要とし、名詞句単独を目的語に取れません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"when\" cannot govern the bare noun phrase \"the guided tour\" without a subject and verb",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 when は後ろに主語＋動詞の節を必要とし",
              "trap"
            ],
            [
              "名詞句単独を目的語に取れません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "during",
          "explain": "Correct: Preposition \"during\" properly takes the event noun phrase \"the guided tour of the Rosedale Botanical Conservatory\".",
          "jaExplain": "正解: 行事を表す名詞句 the guided tour を目的語に取って「ツアーの間」を示す前置詞 during が正解です。",
          "explainMarks": [
            [
              "Preposition \"during\" properly takes the event noun phrase \"the guided tour of the Rosedale Botanical Conservatory\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "行事を表す名詞句 the guided tour を目的語に取って「ツアーの間」を示す前置詞 during が正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "meanwhile",
          "explain": "Wrong: Adverb \"meanwhile\" transitions between independent sentences and cannot function as a preposition before a noun phrase.",
          "jaExplain": "誤り: 副詞 meanwhile（その一方で）は名詞句を従える前置詞の働きを持たないため文法的に誤りです。",
          "explainMarks": [
            [
              "Adverb \"meanwhile\" transitions between independent sentences and cannot function as a preposition before a noun phrase",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 meanwhile（その一方で）は名詞句を従える前置詞の働きを持たないため文法的に誤りです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.prep-vs-conj",
      "l1TrapMarks": [
        [
          "Japanese renders both \"during\" and \"while\" as \"no aida\" (〜の間)",
          "trap"
        ],
        [
          "causing learners to pick \"while\" before a named event noun phrase (\"the guided tour\") that has no subject or verb",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "日本語では during も while も「〜の間」と訳されるため混同しやすい典型問題です",
          "trap"
        ],
        [
          "前置詞 during を選びます",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q109",
      "family": "f03-p5-109-vocab-adj-eligible-for",
      "number": 109,
      "part": 5,
      "sentence": "Part-time employees who log at least twenty hours per week become ------- for tuition reimbursement after six months of service.",
      "correctKey": "D",
      "skill": "part5.vocabulary.collocation-eligible-for",
      "skillTag": "HR Policy Adjective Collocation (eligible for)",
      "jaSkillTag": "人事制度の形容詞コロケーション (eligible for)",
      "evidence": "become ------- for tuition reimbursement after six months of service",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject + Relative Clause",
          "jaLabel": "主語＋関係詞節",
          "text": "Part-time employees who log at least twenty hours per week"
        },
        {
          "role": "verb",
          "label": "Linking Verb",
          "jaLabel": "状態変化の動詞 (become)",
          "text": "become"
        },
        {
          "role": "blank",
          "label": "Qualification Adjective Slot",
          "jaLabel": "資格形容詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Benefit Phrase",
          "jaLabel": "対象制度句 (for句)",
          "text": "for tuition reimbursement"
        },
        {
          "role": "modifier",
          "label": "Tenure Condition",
          "jaLabel": "勤続条件",
          "text": "after six months of service."
        }
      ],
      "l1Trap": "Learners often confuse \"capable\", \"proficient\", and \"eligible\" as general positive adjectives for employees; each takes a distinct preposition (\"capable of\", \"proficient in\", \"accustomed to\", \"eligible for\").",
      "jaL1Trap": "従業員を修飾する肯定的な形容詞に見えても、意味と前置詞の組み合わせが異なります。福利厚生や制度の「受給資格がある」を表すのは eligible for のみです。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "capable",
          "explain": "Wrong: \"Capable\" describes skill or ability and collocates with \"of\" (\"capable of doing\"), not \"for\" in a benefit-qualification policy.",
          "jaExplain": "誤り: capable は能力があることを表して前置詞 of を取るため、for 句を伴う給付資格の文脈に合いません。",
          "explainMarks": [
            [
              "\"Capable\" describes skill or ability and collocates with \"of\"",
              "trap"
            ],
            [
              "not \"for\" in a benefit-qualification policy",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "能力があることを表して前置詞 of を取るため",
              "trap"
            ],
            [
              "for 句を伴う給付資格の文脈に合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "proficient",
          "explain": "Wrong: \"Proficient\" means skilled in a subject or language and pairs with \"in\" or \"at\", not \"for tuition reimbursement\".",
          "jaExplain": "誤り: proficient（熟達した）は通常 in / at と結びつき、学費補助の受給資格を表せません。",
          "explainMarks": [
            [
              "\"Proficient\" means skilled in a subject or language and pairs with \"in\" or \"at\"",
              "trap"
            ],
            [
              "not \"for tuition reimbursement\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "通常 in / at と結びつき",
              "trap"
            ],
            [
              "学費補助の受給資格を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "accustomed",
          "explain": "Wrong: \"Accustomed\" means familiar with a routine and collocates with \"to\", not \"for\".",
          "jaExplain": "誤り: accustomed（慣れている）は前置詞 to を取り、for tuition reimbursement と繋がりません。",
          "explainMarks": [
            [
              "\"Accustomed\" means familiar with a routine and collocates with \"to\"",
              "trap"
            ],
            [
              "not \"for\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "accustomed（慣れている）は前置詞 to を取り",
              "trap"
            ],
            [
              "for tuition reimbursement と繋がりません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "eligible",
          "explain": "Correct: \"Eligible for\" means meeting the official criteria to receive a benefit such as tuition reimbursement.",
          "jaExplain": "正解: 「（制度・給付の）受給資格がある (eligible for)」を作る形容詞 eligible が意味・前置詞ともに正解です。",
          "explainMarks": [
            [
              "\"Eligible for\" means meeting the official criteria to receive a benefit such as tuition reimbursement",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（制度・給付の）受給資格がある (eligible for)」を作る形容詞 eligible が意味・前置詞ともに正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-adj",
      "l1TrapMarks": [
        [
          "Learners often confuse \"capable\"",
          "trap"
        ],
        [
          "\"eligible\" as general positive adjectives for employees",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "意味と前置詞の組み合わせが異なります",
          "trap"
        ],
        [
          " eligible for のみです",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q110",
      "family": "f03-p5-110-wordform-verb-modal-adv-register",
      "number": 110,
      "part": 5,
      "sentence": "Contractors entering the restricted laboratory wing must promptly ------- their equipment serial numbers at the reception desk.",
      "correctKey": "B",
      "skill": "part5.word-form.base-verb-after-modal-adverb",
      "skillTag": "Base Verb After Modal + Intervening Adverb",
      "jaSkillTag": "助動詞＋副詞の後ろの動詞原形",
      "evidence": "must promptly ------- their equipment serial numbers",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject + Participle",
          "jaLabel": "主語＋後置修飾",
          "text": "Contractors entering the restricted laboratory wing"
        },
        {
          "role": "verb",
          "label": "Modal + Adverb",
          "jaLabel": "助動詞＋副詞",
          "text": "must promptly"
        },
        {
          "role": "blank",
          "label": "Base Verb Slot",
          "jaLabel": "動詞原形スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "their equipment serial numbers"
        },
        {
          "role": "modifier",
          "label": "Location Phrase",
          "jaLabel": "場所の修飾句",
          "text": "at the reception desk."
        }
      ],
      "l1Trap": "An intervening adverb (\"promptly\") separates modal \"must\" from the blank, tempting fast readers to pick past participle \"registered\" right after \"promptly\" and miss that the clause still lacks its base verb.",
      "jaL1Trap": "助動詞 must と空欄の間に副詞 promptly が挟まっているため、promptly registered と見誤りやすい問題です。助動詞 must の後ろで目的語 their equipment serial numbers を取る動詞原形 register が必要です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "registration",
          "explain": "Wrong: Noun \"registration\" cannot follow modal \"must\" as the main verb or take direct object \"their equipment serial numbers\".",
          "jaExplain": "誤り: 名詞 registration は助動詞 must の後ろの述語動詞になれず、目的語も取れません。",
          "explainMarks": [
            [
              "Noun \"registration\" cannot follow modal \"must\" as the main verb or take direct object \"their equipment serial numbers\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "助動詞 must の後ろの述語動詞になれず",
              "trap"
            ],
            [
              "目的語も取れません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "register",
          "explain": "Correct: Base transitive verb \"register\" completes the modal predicate \"must promptly register\" and governs direct object \"their equipment serial numbers\".",
          "jaExplain": "正解: 助動詞 must の後ろに続く他動詞の原形 register が「速やかに登録しなければならない」を完成させます。",
          "explainMarks": [
            [
              "Base transitive verb \"register\" completes the modal predicate \"must promptly register\" and governs direct object \"their equipment serial numbers\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "助動詞 must の後ろに続く他動詞の原形 register が「速やかに登録しなければならない」を完成させます",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "registered",
          "explain": "Wrong: Past form or past participle \"registered\" is ungrammatical directly after modal auxiliary \"must\" (which requires a bare infinitive).",
          "jaExplain": "誤り: 助動詞 must の後ろには過去形・過去分詞 registered を直接置けません。",
          "explainMarks": [
            [
              "Past form or past participle \"registered\" is ungrammatical directly after modal auxiliary \"must\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "助動詞 must の後ろには過去形・過去分詞 registered を直接置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "registry",
          "explain": "Wrong: Noun \"registry\" (= official record list) leaves the sentence with no main verb after \"must\".",
          "jaExplain": "誤り: 名詞 registry（登録簿）では助動詞 must の後ろに動詞が欠落します。",
          "explainMarks": [
            [
              "Noun \"registry\" (= official record list) leaves the sentence with no main verb after \"must\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "助動詞 must の後ろに動詞が欠落します",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.finite-vs-nonfinite-clause",
      "l1TrapMarks": [
        [
          "An intervening adverb (\"promptly\") separates modal \"must\" from the blank",
          "trap"
        ],
        [
          "tempting fast readers to pick past participle \"registered\" right after \"promptly\" and miss that the clause still lacks its base verb",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "助動詞 must と空欄の間に副詞 promptly が挟まっているため",
          "trap"
        ],
        [
          "promptly registered と見誤りやすい問題です",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-q111",
      "family": "f03-p5-111-participle-adj-ing-encouraging",
      "number": 111,
      "part": 5,
      "sentence": "Although regional retail sales dipped briefly in January, preliminary figures from February show an ------- rebound in foot traffic.",
      "correctKey": "A",
      "skill": "part5.verb.participial-adjective-ing",
      "skillTag": "Present Participial Adjective (-ing vs. -ed)",
      "jaSkillTag": "感情を引き起こす現在分詞形容詞 (-ing と -ed の識別)",
      "evidence": "preliminary figures from February show an ------- rebound in foot traffic",
      "chunks": [
        {
          "role": "connector",
          "label": "Concessive Clause",
          "jaLabel": "譲歩節",
          "text": "Although regional retail sales dipped briefly in January,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "preliminary figures from February"
        },
        {
          "role": "verb",
          "label": "Main Verb + Article",
          "jaLabel": "主動詞＋冠詞",
          "text": "show an"
        },
        {
          "role": "blank",
          "label": "Participial Adjective Slot",
          "jaLabel": "分詞形容詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Object Noun + Modifier",
          "jaLabel": "目的語名詞＋修飾句",
          "text": "rebound in foot traffic."
        }
      ],
      "l1Trap": "Learners often confuse \"encouraged\" and \"encouraging\" because both translate naturally as modifiers in Japanese; an inanimate market trend (\"rebound\") gives encouragement rather than feeling it, so it requires \"-ing\".",
      "jaL1Trap": "rebound（回復）は感情を抱く人ではなく「希望・心強さを与えるモノ（事象）」であるため、過去分詞 encouraged ではなく現在分詞形容詞 encouraging を選びます。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "encouraging",
          "explain": "Correct: Present-participial adjective \"encouraging\" (= giving hope or confidence) properly modifies the inanimate noun \"rebound\".",
          "jaExplain": "正解: 「心強い・明るい兆しの回復 (an encouraging rebound)」を表す現在分詞形容詞 encouraging が正解です。",
          "explainMarks": [
            [
              "Present-participial adjective \"encouraging\" (= giving hope or confidence) properly modifies the inanimate noun \"rebound\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「心強い・明るい兆しの回復 (an encouraging rebound)」を表す現在分詞形容詞 encouraging が正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "encouraged",
          "explain": "Wrong: Past-participial adjective \"encouraged\" describes a person feeling heartened, not a statistical rebound in foot traffic.",
          "jaExplain": "誤り: 過去分詞 encouraged は「勇気づけられた（人）」を表し、無生物の rebound は修飾できません。",
          "explainMarks": [
            [
              "Past-participial adjective \"encouraged\" describes a person feeling heartened",
              "trap"
            ],
            [
              "not a statistical rebound in foot traffic",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "「勇気づけられた（人）」を表し",
              "trap"
            ],
            [
              "無生物の rebound は修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "encourage",
          "explain": "Wrong: Base verb \"encourage\" cannot sit between indefinite article \"an\" and noun \"rebound\".",
          "jaExplain": "誤り: 動詞原形 encourage は冠詞 an と名詞 rebound の間に入れません。",
          "explainMarks": [
            [
              "Base verb \"encourage\" cannot sit between indefinite article \"an\" and noun \"rebound\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "冠詞 an と名詞 rebound の間に入れません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "encouragingly",
          "explain": "Wrong: Adverb \"encouragingly\" cannot modify noun \"rebound\" directly after article \"an\".",
          "jaExplain": "誤り: 副詞 encouragingly は冠詞 an の後ろで名詞 rebound を直接修飾できません。",
          "explainMarks": [
            [
              "Adverb \"encouragingly\" cannot modify noun \"rebound\" directly after article \"an\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 encouragingly は冠詞 an の後ろで名詞 rebound を直接修飾できません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.participle-adj-ing-ed",
      "l1TrapMarks": [
        [
          "Learners often confuse \"encouraged\" and \"encouraging\"",
          "trap"
        ],
        [
          "an inanimate market trend (\"rebound\") gives encouragement",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "rebound（回復）は感情を抱く人ではなく",
          "trap"
        ],
        [
          "過去分詞 encouraged ではなく",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q112",
      "family": "f03-p5-112-vocab-adv-tentatively-scheduled",
      "number": 112,
      "part": 5,
      "sentence": "The unveiling of the redesigned Dalton Optical microscope is ------- scheduled for October 14, pending final safety certification.",
      "correctKey": "C",
      "skill": "part5.vocabulary.adverb-tentatively",
      "skillTag": "Scheduling Adverb Collocation (tentatively scheduled)",
      "jaSkillTag": "予定の暫定性を表す副詞コロケーション (tentatively scheduled)",
      "evidence": "is ------- scheduled for October 14, pending final safety certification",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The unveiling of the redesigned Dalton Optical microscope"
        },
        {
          "role": "verb",
          "label": "Linking / Passive Auxiliary",
          "jaLabel": "be動詞",
          "text": "is"
        },
        {
          "role": "blank",
          "label": "Scheduling Adverb Slot",
          "jaLabel": "予定修飾副詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Participle + Date",
          "jaLabel": "過去分詞＋日付",
          "text": "scheduled for October 14,"
        },
        {
          "role": "modifier",
          "label": "Contingency Clause",
          "jaLabel": "未確定条件句",
          "text": "pending final safety certification."
        }
      ],
      "l1Trap": "All four choices are grammatically valid adverbs before \"scheduled\"; only reading the trailing clue \"pending final safety certification\" proves the date is provisional (\"tentatively\"), not fixed (\"strictly\" or \"permanently\").",
      "jaL1Trap": "4選択肢すべて副詞のため品詞だけでは絞れません。文末の pending final safety certification（最終安全認証待ち）という未確定の根拠を読み取り、「暫定的に予定されている (tentatively scheduled)」を選びます。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "strictly",
          "explain": "Wrong: \"Strictly\" implies a rigid, unchangeable rule, contradicting the unsettled condition \"pending final safety certification\".",
          "jaExplain": "誤り: strictly（厳格に）は変更の余地がない印象を与え、最終安全認証待ちという未確定条件と矛盾します。",
          "explainMarks": [
            [
              "\"Strictly\" implies a rigid",
              "trap"
            ],
            [
              "unchangeable rule",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "strictly（厳格に）は変更の余地がない印象を与え",
              "trap"
            ],
            [
              "最終安全認証待ちという未確定条件と矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "permanently",
          "explain": "Wrong: \"Permanently\" (= lasting forever) cannot modify a single-day product unveiling that is still awaiting certification.",
          "jaExplain": "誤り: permanently（恒久的に）は単日の発表会予定にも、認証待ちという条件にも合いません。",
          "explainMarks": [
            [
              "\"Permanently\" (= lasting forever) cannot modify a single-day product unveiling that is still awaiting certification",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "認証待ちという条件にも合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "tentatively",
          "explain": "Correct: \"Tentatively scheduled\" (= provisionally set, subject to confirmation) directly matches \"pending final safety certification\".",
          "jaExplain": "正解: 「暫定的に予定されている (tentatively scheduled)」が最終安全認証待ちの文脈に完全一致します。",
          "explainMarks": [
            [
              "\"Tentatively scheduled\" (= provisionally set, subject to confirmation) directly matches \"pending final safety certification\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「暫定的に予定されている (tentatively scheduled)」が最終安全認証待ちの文脈に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "excessively",
          "explain": "Wrong: \"Excessively\" (= too much) does not collocate with \"scheduled\" for a launch date.",
          "jaExplain": "誤り: excessively（過度に）は scheduled for [日付] と意味的に結びつきません。",
          "explainMarks": [
            [
              "\"Excessively\" (= too much) does not collocate with \"scheduled\" for a launch date",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "excessively（過度に）は scheduled for [日付] と意味的に結びつきません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-adv",
      "l1TrapMarks": [
        [
          "All four choices are grammatically valid adverbs before \"scheduled\"",
          "trap"
        ],
        [
          "only reading the trailing clue \"pending final safety certification\" proves the date is provisional",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "4選択肢すべて副詞のため品詞だけでは絞れません",
          "trap"
        ],
        [
          "文末の pending final safety certification（最終安全認証待ち）という未確定の根拠を読み取り",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q113",
      "family": "f03-p5-113-conj-adv-semicolon-consequently",
      "number": 113,
      "part": 5,
      "sentence": "Heavy winter storms closed two major mountain passes along the northern corridor; -------, freight deliveries to lakeside warehouses arrived a day behind schedule.",
      "correctKey": "D",
      "skill": "part5.connector.conjunctive-adverb-consequently",
      "skillTag": "Causal Conjunctive Adverb After Semicolon (consequently)",
      "jaSkillTag": "セミコロン後の因果接続副詞 (consequently)",
      "evidence": "closed two major mountain passes ... ; -------, freight deliveries ... arrived a day behind schedule",
      "chunks": [
        {
          "role": "subject",
          "label": "First Independent Clause",
          "jaLabel": "第1独立節（原因）",
          "text": "Heavy winter storms closed two major mountain passes along the northern corridor;"
        },
        {
          "role": "blank",
          "label": "Conjunctive Adverb Slot",
          "jaLabel": "接続副詞スロット",
          "text": "-------,"
        },
        {
          "role": "subject",
          "label": "Second Clause Subject",
          "jaLabel": "第2節の主語",
          "text": "freight deliveries to lakeside warehouses"
        },
        {
          "role": "verb",
          "label": "Second Clause Predicate",
          "jaLabel": "第2節の述語（結果）",
          "text": "arrived a day behind schedule."
        }
      ],
      "l1Trap": "Punctuation \"; -------,\" requires a conjunctive adverb, eliminating conjunction \"because\" and preposition \"despite\" immediately; then verify logic (closed passes CAUSED late deliveries) to reject contrastive \"however\".",
      "jaL1Trap": "セミコロンとコンマの間 (; -------,) には接続副詞のみが入るため because と despite は構文で即除外できます。さらに「峠の通行止め→配送遅延」の因果関係から逆接の however を落とし consequently を選びます。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "because",
          "explain": "Wrong: Subordinating conjunction \"because\" cannot sit between a semicolon and a comma before a single independent clause.",
          "jaExplain": "誤り: 従位接続詞 because はセミコロンとコンマで挟む接続副詞の位置に置けません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"because\" cannot sit between a semicolon and a comma before a single independent clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "セミコロンとコンマで挟む接続副詞の位置に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "despite",
          "explain": "Wrong: Preposition \"despite\" requires an immediate noun phrase object and cannot precede a comma and full clause.",
          "jaExplain": "誤り: 前置詞 despite は直後に名詞句を取る必要があり、コンマを挟んで節を導けません。",
          "explainMarks": [
            [
              "Preposition \"despite\" requires an immediate noun phrase object and cannot precede a comma and full clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 despite は直後に名詞句を取る必要があり",
              "trap"
            ],
            [
              "コンマを挟んで節を導けません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "however",
          "explain": "Wrong: Syntactically valid as a conjunctive adverb, but \"however\" expresses contrast whereas delayed freight is the direct result of closed mountain passes.",
          "jaExplain": "誤り: 接続副詞として形は合いますが、峠の閉鎖によって配送が遅れた因果関係に逆接の however は論理的に矛盾します。",
          "explainMarks": [
            [
              "Syntactically valid as a conjunctive adverb",
              "trap"
            ],
            [
              "\"however\" expresses contrast",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "論理的に矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "consequently",
          "explain": "Correct: Causal conjunctive adverb \"consequently\" fits the \"; -------,\" punctuation slot and links storm closures to the one-day delivery delay.",
          "jaExplain": "正解: 「その結果・したがって」を表す因果の接続副詞 consequently が構文・論理ともに完全一致します。",
          "explainMarks": [
            [
              "Causal conjunctive adverb \"consequently\" fits the \"; -------,\" punctuation slot and links storm closures to the one-day delivery delay",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「その結果・したがって」を表す因果の接続副詞 consequently が構文・論理ともに完全一致します",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p5.conjunctive-adverb",
      "l1TrapMarks": [
        [
          "Punctuation \"; -------,\" requires a conjunctive adverb",
          "trap"
        ],
        [
          "eliminating conjunction \"because\" and preposition \"despite\" immediately",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "構文で即除外できます",
          "trap"
        ],
        [
          "さらに「峠の通行止め→配送遅延」の因果関係から逆接の however を落とし consequently を選びます",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-q114",
      "family": "f03-p5-114-wordform-adv-substantially-lowered",
      "number": 114,
      "part": 5,
      "sentence": "Upgrading the warehouse refrigeration compressors ------- lowered monthly electricity expenses across all four Portage Cold Storage facilities.",
      "correctKey": "A",
      "skill": "part5.word-form.adverb-modifying-verb",
      "skillTag": "Degree Adverb Modifying Transitive Verb",
      "jaSkillTag": "動詞の程度を修飾する副詞 (substantially lowered)",
      "evidence": "Upgrading the warehouse refrigeration compressors ------- lowered monthly electricity expenses",
      "chunks": [
        {
          "role": "subject",
          "label": "Gerund Subject Phrase",
          "jaLabel": "動名詞主語句",
          "text": "Upgrading the warehouse refrigeration compressors"
        },
        {
          "role": "blank",
          "label": "Degree Adverb Slot",
          "jaLabel": "程度副詞スロット",
          "text": "-------"
        },
        {
          "role": "verb",
          "label": "Main Past Verb",
          "jaLabel": "過去動詞",
          "text": "lowered"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "monthly electricity expenses"
        },
        {
          "role": "modifier",
          "label": "Location Scope",
          "jaLabel": "場所の範囲",
          "text": "across all four Portage Cold Storage facilities."
        }
      ],
      "l1Trap": "Because \"lowered\" looks identical in past tense and past participle forms, learners sometimes misread \"lowered monthly electricity expenses\" as a noun phrase and pick adjective \"substantial\", missing that \"lowered\" is the main verb.",
      "jaL1Trap": "lowered を過去分詞の修飾語と見誤ると形容詞 substantial を選びがちですが、主語 Upgrading ... に対する本動詞が lowered であるため、動詞を修飾する副詞 substantially が必要です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "substantially",
          "explain": "Correct: Degree adverb \"substantially\" (= significantly) modifies the main past-tense verb \"lowered\".",
          "jaExplain": "正解: 本動詞 lowered を「大幅に引き下げた (substantially lowered)」と修飾する副詞 substantially が正解です。",
          "explainMarks": [
            [
              "Degree adverb \"substantially\" (= significantly) modifies the main past-tense verb \"lowered\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "本動詞 lowered を「大幅に引き下げた (substantially lowered)」と修飾する副詞 substantially が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "substantial",
          "explain": "Wrong: Adjective \"substantial\" cannot modify the finite verb \"lowered\".",
          "jaExplain": "誤り: 形容詞 substantial は定動詞 lowered を修飾できません。",
          "explainMarks": [
            [
              "Adjective \"substantial\" cannot modify the finite verb \"lowered\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "定動詞 lowered を修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "substance",
          "explain": "Wrong: Noun \"substance\" cannot sit between the complete gerund subject and the main verb \"lowered\".",
          "jaExplain": "誤り: 名詞 substance は動名詞主語と本動詞 lowered の間に置けません。",
          "explainMarks": [
            [
              "Noun \"substance\" cannot sit between the complete gerund subject and the main verb \"lowered\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動名詞主語と本動詞 lowered の間に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "substantiate",
          "explain": "Wrong: Base verb \"substantiate\" (= prove with evidence) collides directly with the finite verb \"lowered\" and changes the meaning.",
          "jaExplain": "誤り: 動詞 substantiate（立証する）を置くと本動詞 lowered と衝突し、意味も通じません。",
          "explainMarks": [
            [
              "Base verb \"substantiate\" (= prove with evidence) collides directly with the finite verb \"lowered\" and changes the meaning",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 substantiate（立証する）を置くと本動詞 lowered と衝突し",
              "trap"
            ],
            [
              "意味も通じません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-adv-verb",
      "l1TrapMarks": [
        [
          "\"lowered\" looks identical in past tense and past participle forms",
          "trap"
        ],
        [
          "learners sometimes misread \"lowered monthly electricity expenses\" as a noun phrase and pick adjective \"substantial\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "主語 Upgrading ... に対する本動詞が lowered であるため",
          "trap"
        ],
        [
          "動詞を修飾する副詞 substantially が必要です",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q115",
      "family": "f03-p5-115-verb-future-perfect-will-have-trained",
      "number": 115,
      "part": 5,
      "sentence": "By the time the new automated packaging line opens in November, Redfern Packaging ------- more than eighty technicians on the control software.",
      "correctKey": "B",
      "skill": "part5.verb.future-perfect-by-the-time",
      "skillTag": "Future Perfect With Future Milestone (By the time ... opens)",
      "jaSkillTag": "未来の基準時までの完了を表す未来完了形 (will have trained)",
      "evidence": "By the time the new automated packaging line opens in November, Redfern Packaging ------- more than eighty technicians",
      "chunks": [
        {
          "role": "connector",
          "label": "Future Milestone Clause",
          "jaLabel": "未来基準時の従属節",
          "text": "By the time the new automated packaging line opens in November,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "Redfern Packaging"
        },
        {
          "role": "blank",
          "label": "Future Perfect Verb Slot",
          "jaLabel": "未来完了動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "more than eighty technicians"
        },
        {
          "role": "modifier",
          "label": "Training Topic",
          "jaLabel": "研修対象",
          "text": "on the control software."
        }
      ],
      "l1Trap": "Seeing present-tense \"opens\" inside the \"By the time\" clause leads learners to match it with present-tense \"trains\" or \"is training\", forgetting that time clauses use present simple to denote a future deadline (\"opens in November\") paired with future perfect in the main clause.",
      "jaL1Trap": "従属節の現在形 opens につられて現在形 trains や現在進行形 is training を選びがちですが、By the time + 現在形（11月に稼働する頃までには）は未来の完了基準を示すため、主節には未来完了形 will have trained が入ります。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "trains",
          "explain": "Wrong: Simple present \"trains\" describes a habitual routine rather than completion of training before a one-time future launch in November.",
          "jaExplain": "誤り: 現在形 trains は習慣的な動作を表し、11月の新規ライン稼働までに研修を完了しているという意味になりません。",
          "explainMarks": [
            [
              "Simple present \"trains\" describes a habitual routine",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在形 trains は習慣的な動作を表し",
              "trap"
            ],
            [
              "11月の新規ライン稼働までに研修を完了しているという意味になりません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "will have trained",
          "explain": "Correct: Future perfect \"will have trained\" expresses an action completed prior to the future reference point \"By the time ... opens in November\".",
          "jaExplain": "正解: 「11月に新ラインが稼働する頃までには80名以上の研修を終えている」という未来完了を表す will have trained が正解です。",
          "explainMarks": [
            [
              "Future perfect \"will have trained\" expresses an action completed prior to the future reference point \"By the time ... opens in November\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「11月に新ラインが稼働する頃までには80名以上の研修を終えている」という未来完了を表す will have trained が正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "had trained",
          "explain": "Wrong: Past perfect \"had trained\" requires a past reference verb (e.g., \"opened last November\"), clashing with future-pointing \"opens in November\".",
          "jaExplain": "誤り: 過去完了形 had trained は過去の基準時が必要であり、未来を指す opens in November と時制が合いません。",
          "explainMarks": [
            [
              "Past perfect \"had trained\" requires a past reference verb",
              "trap"
            ],
            [
              "clashing with future-pointing \"opens in November\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "過去の基準時が必要であり",
              "trap"
            ],
            [
              "未来を指す opens in November と時制が合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "is training",
          "explain": "Wrong: Present progressive \"is training\" describes ongoing present action rather than cumulative completion by the future November deadline.",
          "jaExplain": "誤り: 現在進行形 is training は現在進行中の動作を表し、「11月の稼働までに終えている」という未来完了の枠組みに合いません。",
          "explainMarks": [
            [
              "Present progressive \"is training\" describes ongoing present action rather than cumulative completion by the future November deadline",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在進行中の動作を表し",
              "trap"
            ],
            [
              "「11月の稼働までに終えている」という未来完了の枠組みに合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.tense-perfect-aspect",
      "l1TrapMarks": [
        [
          "Seeing present-tense \"opens\" inside the \"By the time\" clause leads learners to match it with present-tense \"trains\" or \"is training\"",
          "trap"
        ],
        [
          "forgetting that time clauses use present simple to denote a future deadline (\"opens in November\") paired with future perfect in the main clause",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "未来の完了基準を示すため",
          "trap"
        ],
        [
          "主節には未来完了形 will have trained が入ります",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q116",
      "family": "f03-p5-116-vocab-noun-discrepancy",
      "number": 116,
      "part": 5,
      "sentence": "During the quarterly audit, the accounting clerk discovered a minor ------- between the shipping manifest and the final vendor invoice.",
      "correctKey": "C",
      "skill": "part5.vocabulary.accounting-noun-discrepancy",
      "skillTag": "Audit Vocabulary Collocation (discrepancy between)",
      "jaSkillTag": "監査・経理文脈の名詞選択 (discrepancy between)",
      "evidence": "discovered a minor ------- between the shipping manifest and the final vendor invoice",
      "chunks": [
        {
          "role": "modifier",
          "label": "Time Context",
          "jaLabel": "時の文脈",
          "text": "During the quarterly audit,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "the accounting clerk"
        },
        {
          "role": "verb",
          "label": "Action Verb + Det + Adj",
          "jaLabel": "動詞＋冠詞＋形容詞",
          "text": "discovered a minor"
        },
        {
          "role": "blank",
          "label": "Audit Noun Slot",
          "jaLabel": "監査名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Comparison Phrase",
          "jaLabel": "比較対象句 (between)",
          "text": "between the shipping manifest and the final vendor invoice."
        }
      ],
      "l1Trap": "All four options are abstract nouns ending in \"-cy\" or \"-ty\", so rely on the audit frame \"discovered a minor ------- between [document A] and [document B]\" to pinpoint \"discrepancy\" (= mismatch).",
      "jaL1Trap": "抽象名詞が4つ並ぶため語形では絞れません。四半期監査で「積荷目録（出荷明細）と最終請求書の間のわずかな食い違い (a minor discrepancy between A and B)」を発見したという経理コロケーションから即決します。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "courtesy",
          "explain": "Wrong: \"Courtesy\" (= politeness or a complimentary service) does not describe a mismatch found between two financial documents.",
          "jaExplain": "誤り: courtesy（礼儀・好意による無料提供）は監査で見つかる書類間の不一致を表せません。",
          "explainMarks": [
            [
              "\"Courtesy\" (= politeness or a complimentary service) does not describe a mismatch found between two financial documents",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "監査で見つかる書類間の不一致を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "proximity",
          "explain": "Wrong: \"Proximity\" refers to physical closeness in distance or time, not a variance between a manifest and an invoice.",
          "jaExplain": "誤り: proximity（近接・近さ）は物理的・時間的な距離を指し、帳票間の差異には使えません。",
          "explainMarks": [
            [
              "\"Proximity\" refers to physical closeness in distance or time",
              "trap"
            ],
            [
              "not a variance between a manifest and an invoice",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "物理的・時間的な距離を指し",
              "trap"
            ],
            [
              "帳票間の差異には使えません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "discrepancy",
          "explain": "Correct: \"Discrepancy\" (= inconsistency or difference between figures or records) pairs naturally with \"audit\" and \"between [A] and [B]\".",
          "jaExplain": "正解: 2つの書類や数値の「食い違い・不一致」を表す名詞 discrepancy が監査文脈と between に完全一致します。",
          "explainMarks": [
            [
              "\"Discrepancy\" (= inconsistency or difference between figures or records) pairs naturally with \"audit\" and \"between [A] and [B]\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "2つの書類や数値の「食い違い・不一致」を表す名詞 discrepancy が監査文脈と between に完全一致します",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "proficiency",
          "explain": "Wrong: \"Proficiency\" (= advanced skill in a language or craft) cannot exist between a shipping manifest and a vendor invoice.",
          "jaExplain": "誤り: proficiency（熟達・技能の高さ）は人の能力を指す語であり、書類間の差異には不適です。",
          "explainMarks": [
            [
              "\"Proficiency\" (= advanced skill in a language or craft) cannot exist between a shipping manifest and a vendor invoice",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "人の能力を指す語であり",
              "trap"
            ],
            [
              "書類間の差異には不適です",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-noun",
      "l1TrapMarks": [
        [
          "All four options are abstract nouns ending in \"-cy\" or \"-ty\"",
          "trap"
        ],
        [
          "rely on the audit frame \"discovered a minor ------- between [document A] and [document B]\" to pinpoint \"discrepancy\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "抽象名詞が4つ並ぶため語形では絞れません",
          "trap"
        ],
        [
          "四半期監査で「積荷目録（出荷明細）と最終請求書の間のわずかな食い違い (a minor discrepancy between A and B)」を発見したという経理コロケーションから即決します",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q117",
      "family": "f03-p5-117-conj-unless-negative-condition",
      "number": 117,
      "part": 5,
      "sentence": "------- written confirmation is received from the client by noon on Friday, the reserved banquet hall will be released to other applicants.",
      "correctKey": "A",
      "skill": "part5.connector.conditional-unless",
      "skillTag": "Negative Conditional Conjunction (Unless vs. Prepositions)",
      "jaSkillTag": "否定条件の従位接続詞と前置詞の識別 (Unless)",
      "evidence": "------- written confirmation is received ... by noon on Friday, the reserved banquet hall will be released",
      "chunks": [
        {
          "role": "blank",
          "label": "Negative Conditional Slot",
          "jaLabel": "否定条件接続詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Condition Clause (S+V)",
          "jaLabel": "条件節（主語＋動詞）",
          "text": "written confirmation is received from the client by noon on Friday,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "the reserved banquet hall"
        },
        {
          "role": "verb",
          "label": "Main Future Passive",
          "jaLabel": "主節の未来受動態",
          "text": "will be released to other applicants."
        }
      ],
      "l1Trap": "Japanese learners often translate \"Without\" and \"Unless\" similarly as \"〜がなければ\", overlooking that \"written confirmation is received\" contains a finite passive verb and therefore demands conjunction \"Unless\".",
      "jaL1Trap": "「書面確認がなければ」と日本語訳だけで考えると前置詞 Without を選びがちですが、直後に主語＋定動詞 (written confirmation is received) の節が続くため、従位接続詞 Unless が必須です。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "Unless",
          "explain": "Correct: Subordinating conjunction \"Unless\" (= if ... not) takes the full clause \"written confirmation is received...\" to state the negative booking condition.",
          "jaExplain": "正解: 主語＋動詞の節を取り「〜しない限り」と否定条件を導く接続詞 Unless が正解です。",
          "explainMarks": [
            [
              "Subordinating conjunction \"Unless\" (= if ... not) takes the full clause \"written confirmation is received...\" to state the negative booking condition",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語＋動詞の節を取り「〜しない限り」と否定条件を導く接続詞 Unless が正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Without",
          "explain": "Wrong: Preposition \"Without\" requires a noun phrase or gerund and cannot introduce a finite clause with \"is received\".",
          "jaExplain": "誤り: Without は前置詞のため、定動詞 is received を含む節を後ろに置けません。",
          "explainMarks": [
            [
              "Preposition \"Without\" requires a noun phrase or gerund and cannot introduce a finite clause with \"is received\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Without は前置詞のため",
              "trap"
            ],
            [
              "定動詞 is received を含む節を後ろに置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Except",
          "explain": "Wrong: Preposition \"Except\" cannot directly introduce a finite clause without \"that\" and expresses exclusion rather than a booking deadline condition.",
          "jaExplain": "誤り: 前置詞 Except は that なしで節を直接導けず、条件の意味にも合いません。",
          "explainMarks": [
            [
              "Preposition \"Except\" cannot directly introduce a finite clause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "前置詞 Except は that なしで節を直接導けず",
              "trap"
            ],
            [
              "条件の意味にも合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Otherwise",
          "explain": "Wrong: Adverb \"Otherwise\" cannot subordinate an opening conditional clause joined to a main clause with a comma.",
          "jaExplain": "誤り: 副詞 Otherwise（そうでなければ）は文頭で従属節を導く接続詞の働きを持たないため誤りです。",
          "explainMarks": [
            [
              "Adverb \"Otherwise\" cannot subordinate an opening conditional clause joined to a main clause with a comma",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "文頭で従属節を導く接続詞の働きを持たないため誤りです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.prep-vs-conj",
      "l1TrapMarks": [
        [
          "Japanese learners often translate \"Without\" and \"Unless\" similarly as \"〜がなければ\"",
          "trap"
        ],
        [
          "overlooking that \"written confirmation is received\" contains a finite passive verb and therefore demands conjunction \"Unless\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直後に主語＋定動詞 (written confirmation is received) の節が続くため",
          "trap"
        ],
        [
          "従位接続詞 Unless が必須です",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q118",
      "family": "f03-p5-118-wordform-noun-written-authorization",
      "number": 118,
      "part": 5,
      "sentence": "No electrical equipment may be relocated without written ------- from the building operations director.",
      "correctKey": "D",
      "skill": "part5.word-form.noun-after-prep-adjective",
      "skillTag": "Noun After Preposition + Adjective (without written + Noun)",
      "jaSkillTag": "前置詞＋形容詞の後ろの名詞 (without written authorization)",
      "evidence": "without written ------- from the building operations director",
      "chunks": [
        {
          "role": "subject",
          "label": "Negative Subject",
          "jaLabel": "否定主語",
          "text": "No electrical equipment"
        },
        {
          "role": "verb",
          "label": "Modal Passive Verb",
          "jaLabel": "助動詞＋受動態",
          "text": "may be relocated"
        },
        {
          "role": "modifier",
          "label": "Preposition + Adjective",
          "jaLabel": "前置詞＋形容詞",
          "text": "without written"
        },
        {
          "role": "blank",
          "label": "Abstract Noun Slot",
          "jaLabel": "抽象名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Source Phrase",
          "jaLabel": "許可元 (from句)",
          "text": "from the building operations director."
        }
      ],
      "l1Trap": "Learners scanning quickly sometimes mistake \"written\" for a noun or stop at adjective \"authorized\", missing that preposition \"without\" plus modifier \"written\" still needs a head noun (\"authorization\") before \"from\".",
      "jaL1Trap": "written の後ろに形容詞 authorized を並べたくなる誤答が多いパターンです。前置詞 without の目的語を完成させる名詞の核が欠けているため、名詞 authorization が必要です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "authorize",
          "explain": "Wrong: Base verb \"authorize\" cannot serve as the noun object of preposition \"without\" after adjective \"written\".",
          "jaExplain": "誤り: 動詞原形 authorize は前置詞 without ＋形容詞 written の後ろで目的語の名詞になれません。",
          "explainMarks": [
            [
              "Base verb \"authorize\" cannot serve as the noun object of preposition \"without\" after adjective \"written\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞原形 authorize は前置詞 without ＋形容詞 written の後ろで目的語の名詞になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "authorized",
          "explain": "Wrong: Adjective \"authorized\" leaves the prepositional phrase \"without written -------\" with no head noun.",
          "jaExplain": "誤り: 形容詞 authorized を置くと前置詞 without の目的語となる名詞が欠落します。",
          "explainMarks": [
            [
              "Adjective \"authorized\" leaves the prepositional phrase \"without written -------\" with no head noun",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 authorized を置くと前置詞 without の目的語となる名詞が欠落します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "authoritative",
          "explain": "Wrong: Adjective \"authoritative\" (= commanding or expert) leaves \"without written -------\" without a head noun and carries the wrong meaning.",
          "jaExplain": "誤り: 形容詞 authoritative（権威ある）は名詞の核になれず、許可の意味も表しません。",
          "explainMarks": [
            [
              "Adjective \"authoritative\" (= commanding or expert) leaves \"without written -------\" without a head noun and carries the wrong meaning",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞の核になれず",
              "trap"
            ],
            [
              "許可の意味も表しません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "authorization",
          "explain": "Correct: Uncountable noun \"authorization\" (= official permission) completes the fixed business phrase \"without written authorization from\".",
          "jaExplain": "正解: 「書面による承認なしに (without written authorization)」を完成させる名詞 authorization が正解です。",
          "explainMarks": [
            [
              "Uncountable noun \"authorization\" (= official permission) completes the fixed business phrase \"without written authorization from\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「書面による承認なしに (without written authorization)」を完成させる名詞 authorization が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-noun-slot",
      "l1TrapMarks": [
        [
          "Learners scanning quickly sometimes mistake \"written\" for a noun or stop at adjective \"authorized\"",
          "trap"
        ],
        [
          "missing that preposition \"without\" plus modifier \"written\" still needs a head noun (\"authorization\") before \"from\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "written の後ろに形容詞 authorized を並べたくなる誤答が多いパターンです",
          "trap"
        ],
        [
          "前置詞 without の目的語を完成させる名詞の核が欠けているため",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q119",
      "family": "f03-p5-119-vocab-verb-expedite-clearance",
      "number": 119,
      "part": 5,
      "sentence": "By submitting customs declarations electronically forty-eight hours before departure, Trellis Freight can ------- border clearance for perishable cargo.",
      "correctKey": "B",
      "skill": "part5.vocabulary.logistics-verb-expedite",
      "skillTag": "Logistics Verb Collocation (expedite border clearance)",
      "jaSkillTag": "物流・手続き迅速化の動詞 (expedite)",
      "evidence": "submitting customs declarations electronically forty-eight hours before departure ... can ------- border clearance for perishable cargo",
      "chunks": [
        {
          "role": "modifier",
          "label": "Method Phrase",
          "jaLabel": "手段の前置詞句",
          "text": "By submitting customs declarations electronically forty-eight hours before departure,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "Trellis Freight"
        },
        {
          "role": "verb",
          "label": "Modal Auxiliary",
          "jaLabel": "助動詞",
          "text": "can"
        },
        {
          "role": "blank",
          "label": "Process Verb Slot",
          "jaLabel": "業務動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object + Beneficiary",
          "jaLabel": "目的語＋対象",
          "text": "border clearance for perishable cargo."
        }
      ],
      "l1Trap": "All four choices are formal transitive verbs common in TOEIC; tie the early electronic filing and \"perishable cargo\" clue directly to \"expedite\" (= accelerate an official process).",
      "jaL1Trap": "4語ともビジネスでよく出る他動詞のため、前段の「出発48時間前の電子申告」と「生鮮貨物 (perishable cargo)」という文脈手がかりから、通関手続きを「迅速化する (expedite)」を選びます。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "postpone",
          "explain": "Wrong: \"Postpone\" (= delay until later) directly contradicts filing early to move perishable goods quickly through customs.",
          "jaExplain": "誤り: postpone（延期する）は生鮮貨物のために事前電子申告する目的と正反対の意味になります。",
          "explainMarks": [
            [
              "\"Postpone\" (= delay until later) directly contradicts filing early to move perishable goods quickly through customs",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "postpone（延期する）は生鮮貨物のため",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "expedite",
          "explain": "Correct: \"Expedite\" (= speed up an administrative or shipping procedure) collocates idiomatically with \"border clearance\".",
          "jaExplain": "正解: 手続きや通関を「迅速化する・早める」という意味の他動詞 expedite が文脈に完全一致します。",
          "explainMarks": [
            [
              "\"Expedite\" (= speed up an administrative or shipping procedure) collocates idiomatically with \"border clearance\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "手続きや通関を「迅速化する・早める」という意味の他動詞 expedite が文脈に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "reimburse",
          "explain": "Wrong: \"Reimburse\" (= repay expenses to a person) cannot take \"border clearance\" as its direct object.",
          "jaExplain": "誤り: reimburse（費用を払い戻す）は目的語 border clearance（通関）と意味的に結びつきません。",
          "explainMarks": [
            [
              "\"Reimburse\" (= repay expenses to a person) cannot take \"border clearance\" as its direct object",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "reimburse（費用を払い戻す）は目的語 border clearance（通関）と意味的に結びつきません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "confiscate",
          "explain": "Wrong: \"Confiscate\" (= officially seize property) describes a customs penalty, not a logistics firm clearing its own freight.",
          "jaExplain": "誤り: confiscate（没収する）は当局が貨物を押収する意味であり、運送会社の通関効率化に合いません。",
          "explainMarks": [
            [
              "\"Confiscate\" (= officially seize property) describes a customs penalty",
              "trap"
            ],
            [
              "not a logistics firm clearing its own freight",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "当局が貨物を押収する意味であり",
              "trap"
            ],
            [
              "運送会社の通関効率化に合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-verb",
      "l1TrapMarks": [
        [
          "All four choices are formal transitive verbs common in TOEIC",
          "trap"
        ],
        [
          "tie the early electronic filing and \"perishable cargo\" clue directly to \"expedite\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "4語ともビジネスでよく出る他動詞のため",
          "trap"
        ],
        [
          "前段の「出発48時間前の電子申告」と「生鮮貨物 (perishable cargo)」という文脈手がかりから",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q120",
      "family": "f03-p5-120-wordform-obj-complement-adj-accessible",
      "number": 120,
      "part": 5,
      "sentence": "The redesigned scheduling dashboard makes quarterly budget projections far more ------- to non-financial department managers.",
      "correctKey": "C",
      "skill": "part5.word-form.object-complement-adjective",
      "skillTag": "Object Complement Adjective (make + Object + Adj)",
      "jaSkillTag": "SVOC構文の目的格補語形容詞 (make + O + accessible)",
      "evidence": "makes quarterly budget projections far more ------- to non-financial department managers",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The redesigned scheduling dashboard"
        },
        {
          "role": "verb",
          "label": "Causative Verb (SVOC)",
          "jaLabel": "SVOC動詞 (makes)",
          "text": "makes"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語 (O)",
          "text": "quarterly budget projections"
        },
        {
          "role": "modifier",
          "label": "Comparative Degree Modifier",
          "jaLabel": "比較強調語",
          "text": "far more"
        },
        {
          "role": "blank",
          "label": "Object Complement Adjective",
          "jaLabel": "目的格補語形容詞 (C)",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Recipient Phrase",
          "jaLabel": "対象句 (to句)",
          "text": "to non-financial department managers."
        }
      ],
      "l1Trap": "Japanese renders \"make [O] accessible\" as \"akusesu shiyasuku suru\" (アクセスしやすくする), whose adverbial phrasing tempts learners to pick \"accessibly\"; English \"make + Object + Complement\" strictly requires adjective \"accessible\".",
      "jaL1Trap": "日本語の「わかりやすくする・利用しやすくする」という副詞的な訳に引っ張られて accessibly を選びがちですが、make + O + C（OをCの状態にする）の補語 C には形容詞 accessible が入ります。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "access",
          "explain": "Wrong: Noun or verb \"access\" cannot follow \"far more\" as an adjective complement describing \"quarterly budget projections\".",
          "jaExplain": "誤り: 名詞・動詞の access は far more の後ろで目的格補語になれません。",
          "explainMarks": [
            [
              "Noun or verb \"access\" cannot follow \"far more\" as an adjective complement describing \"quarterly budget projections\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              " far more の後ろで目的格補語になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "accessibly",
          "explain": "Wrong: Adverb \"accessibly\" cannot fill the object complement slot of \"make + Object + Adjective\".",
          "jaExplain": "誤り: 副詞 accessibly は make + O + C の補語位置に置けません。",
          "explainMarks": [
            [
              "Adverb \"accessibly\" cannot fill the object complement slot of \"make + Object + Adjective\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              " make + O + C の補語位置に置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "accessible",
          "explain": "Correct: Adjective \"accessible\" (= easy to understand or use) completes the SVOC frame \"makes [projections] far more accessible to [managers]\".",
          "jaExplain": "正解: 「四半期予算予測をはるかに理解・利用しやすくする (makes ... far more accessible to)」を作る形容詞 accessible が正解です。",
          "explainMarks": [
            [
              "Adjective \"accessible\" (= easy to understand or use) completes the SVOC frame \"makes [projections] far more accessible to [managers]\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「四半期予算予測をはるかに理解・利用しやすくする (makes ... far more accessible to)」を作る形容詞 accessible が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "accessibility",
          "explain": "Wrong: Abstract noun \"accessibility\" cannot describe the state of \"quarterly budget projections\" after \"far more\".",
          "jaExplain": "誤り: 抽象名詞 accessibility では「予算予測＝利用しやすさ」という不自然な同格関係になり、状態を説明する形容詞補語になれません。",
          "explainMarks": [
            [
              "Abstract noun \"accessibility\" cannot describe the state of \"quarterly budget projections\" after \"far more\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "抽象名詞 accessibility では「予算予測＝利用しやすさ」という不自然な同格関係になり",
              "trap"
            ],
            [
              "状態を説明する形容詞補語になれません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.svoc-causative-complement",
      "l1TrapMarks": [
        [
          "Japanese renders \"make [O] accessible\" as \"akusesu shiyasuku suru\"",
          "trap"
        ],
        [
          "whose adverbial phrasing tempts learners to pick \"accessibly\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "形容詞 accessible が入ります",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-q121",
      "family": "f03-p5-121-verb-past-passive-were-invited",
      "number": 121,
      "part": 5,
      "sentence": "Three regional engineering firms ------- by the Cranston Transit Authority last month to submit formal bids for the station canopy project.",
      "correctKey": "A",
      "skill": "part5.verb.simple-past-passive",
      "skillTag": "Simple Past Passive With Agent and Past Marker",
      "jaSkillTag": "過去の特定時点と行為者 by による過去受動態 (were invited)",
      "evidence": "Three regional engineering firms ------- by the Cranston Transit Authority last month",
      "chunks": [
        {
          "role": "subject",
          "label": "Plural Subject",
          "jaLabel": "複数主語",
          "text": "Three regional engineering firms"
        },
        {
          "role": "blank",
          "label": "Past Passive Verb Slot",
          "jaLabel": "過去受動態スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Passive Agent + Past Time",
          "jaLabel": "行為者 (by句) ＋過去時点",
          "text": "by the Cranston Transit Authority last month"
        },
        {
          "role": "modifier",
          "label": "Purpose Infinitive",
          "jaLabel": "依頼内容の不定詞句",
          "text": "to submit formal bids for the station canopy project."
        }
      ],
      "l1Trap": "Learners who stop reading before \"by the Cranston Transit Authority\" pick active \"invited\", missing that the firms received the invitation rather than issuing it and that no other finite verb exists in the clause.",
      "jaL1Trap": "空欄直後の by the Cranston Transit Authority を見落とすと能動態 invited を選びがちですが、主語の設計会社3社は「入札を要請された側」であり、文中に他の定動詞もないため過去受動態 were invited が必要です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "were invited",
          "explain": "Correct: Plural simple past passive \"were invited\" agrees with \"Three regional engineering firms\", matches the agent \"by the Cranston Transit Authority\", and aligns with \"last month\".",
          "jaExplain": "正解: 複数主語・行為者 by 句・過去時点 last month の3条件すべてを満たす過去受動態 were invited が正解です。",
          "explainMarks": [
            [
              "Plural simple past passive \"were invited\" agrees with \"Three regional engineering firms\"",
              "answer"
            ],
            [
              "the agent \"by the Cranston Transit Authority\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数主語・行為者 by 句・過去時点 last month の3条件すべてを満たす過去受動態 were invited が正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "invited",
          "explain": "Wrong: Active past verb \"invited\" requires an object immediately after it and clashes with the passive agent \"by the Cranston Transit Authority\".",
          "jaExplain": "誤り: 能動態の過去形 invited では目的語が欠け、行為者 by 句とも態が矛盾します。",
          "explainMarks": [
            [
              "Active past verb \"invited\" requires an object immediately after it and clashes with the passive agent \"by the Cranston Transit Authority\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "能動態の過去形 invited では目的語が欠け",
              "trap"
            ],
            [
              "行為者 by 句とも態が矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "have invited",
          "explain": "Wrong: Present perfect active fails both voice (needs passive before \"by\") and tense (cannot pair with completed past time marker \"last month\").",
          "jaExplain": "誤り: 現在完了形の能動態は態が誤りである上、明確な過去時点 last month と併用できません。",
          "explainMarks": [
            [
              "Present perfect active fails both voice (needs passive before \"by\") and tense",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在完了形の能動態は態が誤りである上",
              "trap"
            ],
            [
              "明確な過去時点 last month と併用できません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "are inviting",
          "explain": "Wrong: Present progressive active conflicts with both passive agent \"by\" and past marker \"last month\".",
          "jaExplain": "誤り: 現在進行形の能動態は受動の by 句とも過去の last month とも矛盾します。",
          "explainMarks": [
            [
              "Present progressive active conflicts with both passive agent \"by\" and past marker \"last month\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在進行形の能動態は受動の by 句とも過去の last month とも矛盾します",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.active-vs-passive",
      "l1TrapMarks": [
        [
          "Learners who stop reading before \"by the Cranston Transit Authority\" pick active \"invited\"",
          "trap"
        ],
        [
          "missing that the firms received the invitation",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "主語の設計会社3社は「入札を要請された側」であり",
          "trap"
        ],
        [
          "文中に他の定動詞もないため",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q122",
      "family": "f03-p5-122-prep-reason-due-to",
      "number": 122,
      "part": 5,
      "sentence": "------- a scheduled upgrade to the central billing server, online payment processing will be temporarily unavailable between 1:00 A.M. and 3:00 A.M. on Sunday.",
      "correctKey": "B",
      "skill": "part5.preposition.causal-due-to",
      "skillTag": "Causal Preposition vs. Conjunction (Due to)",
      "jaSkillTag": "理由の前置詞句と接続詞の識別 (Due to)",
      "evidence": "------- a scheduled upgrade to the central billing server, online payment processing will be temporarily unavailable",
      "chunks": [
        {
          "role": "blank",
          "label": "Causal Preposition Slot",
          "jaLabel": "理由前置詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Cause Noun Phrase",
          "jaLabel": "原因の名詞句",
          "text": "a scheduled upgrade to the central billing server,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主節の主語",
          "text": "online payment processing"
        },
        {
          "role": "verb",
          "label": "Main Future Predicate",
          "jaLabel": "主節の未来述語",
          "text": "will be temporarily unavailable between 1:00 A.M. and 3:00 A.M. on Sunday."
        }
      ],
      "l1Trap": "Seeing \"-ed\" word \"scheduled\" inside \"a scheduled upgrade\" tricks learners into treating it as a past verb and picking conjunction \"Because\"; \"scheduled\" is merely an adjective modifying noun \"upgrade\", so preposition \"Due to\" is mandatory.",
      "jaL1Trap": "a scheduled upgrade の scheduled を過去動詞と見誤ると接続詞 Because や Since を選びがちですが、scheduled は名詞 upgrade を修飾する形容詞に過ぎません。動詞のない名詞句を導く前置詞句 Due to が正解です。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "Because",
          "explain": "Wrong: Subordinating conjunction \"Because\" requires a clause with a subject and finite verb, not the noun phrase \"a scheduled upgrade...\".",
          "jaExplain": "誤り: 接続詞 Because の後ろには主語＋定動詞の節が必要で、名詞句 a scheduled upgrade ... だけは置けません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"Because\" requires a clause with a subject and finite verb",
              "trap"
            ],
            [
              "not the noun phrase \"a scheduled upgrade...\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句 a scheduled upgrade ... だけは置けません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Due to",
          "explain": "Correct: Compound preposition \"Due to\" (= because of) properly governs the noun phrase \"a scheduled upgrade to the central billing server\".",
          "jaExplain": "正解: 名詞句を目的語に取って「予定されているアップグレードのため」と理由を示す前置詞句 Due to が正解です。",
          "explainMarks": [
            [
              "Compound preposition \"Due to\" (=",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句を目的語に取って「予定されているアップグレードのため」と理由を示す前置詞句 Due to が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Since",
          "explain": "Wrong: Causal \"Since\" is a conjunction requiring a finite clause, and temporal \"since\" (= from a past point onward) is incompatible with a future Sunday outage.",
          "jaExplain": "誤り: 理由の接続詞 Since は節を必要とし、時の前置詞 since（〜以来）は未来のシステム停止と意味が合いません。",
          "explainMarks": [
            [
              "Causal \"Since\" is a conjunction requiring a finite clause",
              "trap"
            ],
            [
              "temporal \"since\" (= from a past point onward) is incompatible with a future Sunday outage",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "理由の接続詞 Since は節を必要とし",
              "trap"
            ],
            [
              "未来のシステム停止と意味が合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Even if",
          "explain": "Wrong: Subordinating conjunction \"Even if\" requires a finite clause and expresses a hypothetical concession rather than a stated cause.",
          "jaExplain": "誤り: Even if は節を導く譲歩接続詞であり、名詞句も原因関係も表せません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"Even if\" requires a finite clause and expresses a hypothetical concession rather than a stated cause",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Even if は節を導く譲歩接続詞であり",
              "trap"
            ],
            [
              "名詞句も原因関係も表せません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.prep-vs-conj",
      "l1TrapMarks": [
        [
          "Seeing \"-ed\" word \"scheduled\" inside \"a scheduled upgrade\" tricks learners into treating it as a past verb and picking conjunction \"Because\"",
          "trap"
        ],
        [
          "\"scheduled\" is merely an adjective modifying noun \"upgrade\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "名詞 upgrade を修飾する形容詞に過ぎません",
          "trap"
        ],
        [
          "動詞のない名詞句を導く前置詞句 Due to が正解です",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q123",
      "family": "f03-p5-123-vocab-verb-waive-surcharge",
      "number": 123,
      "part": 5,
      "sentence": "As a gesture of goodwill following the delayed delivery, Pemberton Textiles agreed to ------- the expedited shipping surcharge on our next order.",
      "correctKey": "D",
      "skill": "part5.vocabulary.billing-verb-waive",
      "skillTag": "Billing Policy Verb Collocation (waive a surcharge)",
      "jaSkillTag": "料金免除のビジネス動詞コロケーション (waive)",
      "evidence": "As a gesture of goodwill following the delayed delivery ... agreed to ------- the expedited shipping surcharge",
      "chunks": [
        {
          "role": "modifier",
          "label": "Goodwill Context",
          "jaLabel": "背景句（好意の印として）",
          "text": "As a gesture of goodwill following the delayed delivery,"
        },
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "Pemberton Textiles"
        },
        {
          "role": "verb",
          "label": "Main Verb + Infinitive Marker",
          "jaLabel": "動詞＋不定詞 to",
          "text": "agreed to"
        },
        {
          "role": "blank",
          "label": "Fee Action Verb Slot",
          "jaLabel": "料金処理動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object + Scope",
          "jaLabel": "目的語＋適用範囲",
          "text": "the expedited shipping surcharge on our next order."
        }
      ],
      "l1Trap": "All four verbs can appear with fees or prices in business English, so do not guess from \"surcharge\" alone; \"As a gesture of goodwill following the delayed delivery\" reverses the polarity and demands \"waive\" (= drop/cancel a fee).",
      "jaL1Trap": "4語とも料金・価格と共起し得るビジネス動詞ですが、文頭の「配送遅延後のお詫び・好意の印として (As a gesture of goodwill)」から、追加料金を「免除する (waive)」を選ばなければなりません。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "impose",
          "explain": "Wrong: \"Impose\" (= officially levy or enforce a charge) is the opposite of a goodwill concession after a delayed delivery.",
          "jaExplain": "誤り: impose（料金を課す）は配送遅延のお詫びとしての好意の対応と正反対の意味になります。",
          "explainMarks": [
            [
              "\"Impose\" (= officially levy or enforce a charge) is the opposite of a goodwill concession after a delayed delivery",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "impose（料金を課す）は配送遅延のお詫びとしての好意の対応と正反対の意味になります",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "assess",
          "explain": "Wrong: In billing contexts, \"assess a surcharge\" means to charge or levy the fee, contradicting \"as a gesture of goodwill\".",
          "jaExplain": "誤り: 請求文脈の assess（課金する・賦課する）は追加料金を請求する意味になり、文脈と矛盾します。",
          "explainMarks": [
            [
              "In billing contexts",
              "trap"
            ],
            [
              "\"assess a surcharge\" means to charge or levy the fee",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "追加料金を請求する意味になり",
              "trap"
            ],
            [
              "文脈と矛盾します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "inflate",
          "explain": "Wrong: \"Inflate\" (= artificially drive up prices or costs) contradicts offering a customer-friendly remedy.",
          "jaExplain": "誤り: inflate（価格を吊り上げる）はお詫びの対応として意味が通じません。",
          "explainMarks": [
            [
              "\"Inflate\" (= artificially drive up prices or costs) contradicts offering a customer-friendly remedy",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "お詫びの対応として意味が通じません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "waive",
          "explain": "Correct: \"Waive\" (= voluntarily give up or cancel a required fee) forms the core business collocation \"waive a surcharge\".",
          "jaExplain": "正解: 「（手数料・追加料金を）免除する」という意味の他動詞 waive が好意の対応に完全一致します。",
          "explainMarks": [
            [
              "\"Waive\" (= voluntarily give up or cancel a required fee) forms the core business collocation \"waive a surcharge\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（手数料・追加料金を）免除する」という意味の他動詞 waive が好意の対応に完全一致します",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-collocation",
      "l1TrapMarks": [
        [
          "All four verbs can appear with fees or prices in business English",
          "trap"
        ],
        [
          "do not guess from \"surcharge\" alone",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "文頭の「配送遅延後のお詫び・好意の印として (As a gesture of goodwill)」から",
          "trap"
        ],
        [
          "追加料金を「免除する (waive)」を選ばなければなりません",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-q124",
      "family": "f03-p5-124-wordform-person-noun-consultants",
      "number": 124,
      "part": 5,
      "sentence": "All external ------- hired for the municipal water-grid redesign must sign a non-disclosure form before viewing infrastructure datasets.",
      "correctKey": "C",
      "skill": "part5.word-form.person-noun-plural",
      "skillTag": "Plural Person Noun vs. Abstract Noun (consultants vs. consultation)",
      "jaSkillTag": "人名詞（複数）と抽象名詞の識別 (consultants)",
      "evidence": "All external ------- hired for the municipal water-grid redesign must sign a non-disclosure form",
      "chunks": [
        {
          "role": "modifier",
          "label": "Quantifier + Adjective",
          "jaLabel": "数量詞＋形容詞",
          "text": "All external"
        },
        {
          "role": "blank",
          "label": "Plural Person Noun Slot",
          "jaLabel": "複数人名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Reduced Passive Modifier",
          "jaLabel": "後置修飾（過去分詞句）",
          "text": "hired for the municipal water-grid redesign"
        },
        {
          "role": "verb",
          "label": "Modal + Action Verb",
          "jaLabel": "助動詞＋動詞",
          "text": "must sign"
        },
        {
          "role": "object",
          "label": "Direct Object + Time Phrase",
          "jaLabel": "目的語＋時の修飾句",
          "text": "a non-disclosure form before viewing infrastructure datasets."
        }
      ],
      "l1Trap": "Once learners identify that \"All external\" needs a noun, many pick the first noun suffix they recognize (\"consultation\"); always check the verbs \"hired\" and \"must sign\", which require human agents (\"consultants\").",
      "jaL1Trap": "All external の後ろに名詞が入ると見抜いたあと、抽象名詞 consultation を選びやすい罠です。直後の hired（雇用された）と must sign（署名しなければならない）の主語になれる人名詞の複数形 consultants を選びます。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "consult",
          "explain": "Wrong: Verb \"consult\" cannot act as the subject noun head after \"All external\".",
          "jaExplain": "誤り: 動詞 consult は All external の後ろで主語の核となる名詞になれません。",
          "explainMarks": [
            [
              "Verb \"consult\" cannot act as the subject noun head after \"All external\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 consult は All external の後ろで主語の核となる名詞になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "consultation",
          "explain": "Wrong: Abstract noun \"consultation\" (= advisory meeting) cannot be \"hired\" or \"sign a non-disclosure form\".",
          "jaExplain": "誤り: 抽象名詞 consultation（相談・協議）は雇用されたり秘密保持契約に署名したりできないため不適です。",
          "explainMarks": [
            [
              "Abstract noun \"consultation\" (= advisory meeting) cannot be \"hired\" or \"sign a non-disclosure form\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "抽象名詞 consultation（相談・協議）は雇用されたり秘密保持契約に署名したりできないため不適です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "consultants",
          "explain": "Correct: Plural countable person noun \"consultants\" agrees with \"All\" and logically serves as the human subject of \"hired\" and \"must sign\".",
          "jaExplain": "正解: All に呼応し、雇用されて署名を行う外部の専門家を意味する複数人名詞 consultants が正解です。",
          "explainMarks": [
            [
              "Plural countable person noun \"consultants\" agrees with \"All\" and logically serves as the human subject of \"hired\" and \"must sign\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "All に呼応し",
              "answer"
            ],
            [
              "雇用されて署名を行う外部の専門家を意味する複数人名詞 consultants が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "consultative",
          "explain": "Wrong: Adjective \"consultative\" (= advisory) leaves \"All external -------\" with no subject noun head.",
          "jaExplain": "誤り: 形容詞 consultative では主語の核となる名詞が欠落し、構文が成立しません。",
          "explainMarks": [
            [
              "Adjective \"consultative\" (= advisory) leaves \"All external -------\" with no subject noun head",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語の核となる名詞が欠落し",
              "trap"
            ],
            [
              "構文が成立しません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-noun-slot",
      "l1TrapMarks": [
        [
          "Once learners identify that \"All external\" needs a noun",
          "trap"
        ],
        [
          "many pick the first noun suffix they recognize",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "抽象名詞 consultation を選びやすい罠です",
          "trap"
        ],
        [
          "直後の hired（雇用された）と must sign（署名しなければならない）の主語になれる人名詞の複数形 consultants を選びます",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q125",
      "family": "f03-p5-125-vocab-adj-stringent-checks",
      "number": 125,
      "part": 5,
      "sentence": "Every diagnostic sensor produced by Alderbrook Diagnostics must pass ------- calibration checks before receiving export clearance.",
      "correctKey": "B",
      "skill": "part5.vocabulary.quality-adj-stringent",
      "skillTag": "Regulatory Adjective Collocation (stringent checks)",
      "jaSkillTag": "品質・規制基準の形容詞コロケーション (stringent)",
      "evidence": "Every diagnostic sensor ... must pass ------- calibration checks before receiving export clearance",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject + Post-Modifier",
          "jaLabel": "主語＋後置修飾",
          "text": "Every diagnostic sensor produced by Alderbrook Diagnostics"
        },
        {
          "role": "verb",
          "label": "Modal + Action Verb",
          "jaLabel": "助動詞＋動詞",
          "text": "must pass"
        },
        {
          "role": "blank",
          "label": "Regulatory Adjective Slot",
          "jaLabel": "規制形容詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Compound Noun Object",
          "jaLabel": "複合名詞目的語",
          "text": "calibration checks"
        },
        {
          "role": "modifier",
          "label": "Sequence Phrase",
          "jaLabel": "手順の修飾句",
          "text": "before receiving export clearance."
        }
      ],
      "l1Trap": "Learners unfamiliar with \"stringent\" sometimes default to more recognizable adjectives like \"fragile\" (linking it loosely to sensors) instead of checking which adjective actually modifies \"calibration checks\".",
      "jaL1Trap": "センサーという語に反応して fragile（壊れやすい）を選びがちですが、空欄が修飾するのは直後の名詞 calibration checks（校正検査）です。輸出許可前に求められる「厳格な検査 (stringent calibration checks)」を選びます。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "lenient",
          "explain": "Wrong: \"Lenient\" (= permissive or mild) is the opposite of the rigorous testing required for diagnostic export clearance.",
          "jaExplain": "誤り: lenient（寛大な・緩い）は診断センサーの輸出許可に必要な厳密な検査という文脈に反します。",
          "explainMarks": [
            [
              "\"Lenient\" (= permissive or mild) is the opposite of the rigorous testing required for diagnostic export clearance",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "lenient（寛大な・緩い）は診断センサーの輸出許可に必要な厳密な検査という文脈に反します",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "stringent",
          "explain": "Correct: \"Stringent\" (= strict, rigorous, exacting) is a high-frequency TOEIC collocation with \"standards\", \"regulations\", and \"checks\".",
          "jaExplain": "正解: 基準や検査に対して「厳格な・厳しい」を表す形容詞 stringent が calibration checks に完全一致します。",
          "explainMarks": [
            [
              "\"Stringent\" (= strict, rigorous, exacting) is a high-frequency TOEIC collocation with \"standards\"",
              "answer"
            ],
            [
              "and \"checks\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "基準や検査に対して「厳格な・厳しい」を表す形容詞 stringent が calibration checks に完全一致します",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "reluctant",
          "explain": "Wrong: \"Reluctant\" (= unwilling) describes a person's attitude, not technical calibration procedures.",
          "jaExplain": "誤り: reluctant（気が進まない）は人の感情を表す形容詞であり、検査手順は修飾できません。",
          "explainMarks": [
            [
              "\"Reluctant\" (= unwilling) describes a person's attitude",
              "trap"
            ],
            [
              "not technical calibration procedures",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "人の感情を表す形容詞であり",
              "trap"
            ],
            [
              "検査手順は修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "fragile",
          "explain": "Wrong: \"Fragile\" (= easily broken) describes physical objects, not testing procedures (\"calibration checks\").",
          "jaExplain": "誤り: fragile（壊れやすい）は物理的な物品に使う語であり、calibration checks を修飾できません。",
          "explainMarks": [
            [
              "\"Fragile\" (= easily broken) describes physical objects",
              "trap"
            ],
            [
              "not testing procedures",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "fragile（壊れやすい）は物理的な物品に使う語であり",
              "trap"
            ],
            [
              "calibration checks を修飾できません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-adj",
      "l1TrapMarks": [
        [
          "Learners unfamiliar with \"stringent\" sometimes default to more recognizable adjectives like \"fragile\" (linking it loosely to sensors) instead of checking which adjective actually modifies \"calibration checks\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "空欄が修飾するのは直後の名詞 calibration checks（校正検査）です",
          "trap"
        ],
        [
          "輸出許可前に求められる「厳格な検査 (stringent calibration checks)」を選びます",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q126",
      "family": "f03-p5-126-verb-conditional-inversion-should",
      "number": 126,
      "part": 5,
      "sentence": "------- any passenger notice unattended luggage near the boarding gates, please report its exact location to station security immediately.",
      "correctKey": "A",
      "skill": "part5.verb.conditional-inversion-should",
      "skillTag": "Inverted Conditional Clause (Should + Subject + Bare Verb)",
      "jaSkillTag": "if 省略の倒置仮定法・条件節 (Should + 主語 + 動詞原形)",
      "evidence": "------- any passenger notice unattended luggage ... , please report its exact location",
      "chunks": [
        {
          "role": "blank",
          "label": "Inverted Conditional Auxiliary",
          "jaLabel": "倒置条件助動詞スロット",
          "text": "-------"
        },
        {
          "role": "subject",
          "label": "Singular Subject",
          "jaLabel": "単数主語",
          "text": "any passenger"
        },
        {
          "role": "verb",
          "label": "Bare Infinitive + Object",
          "jaLabel": "動詞原形＋目的語",
          "text": "notice unattended luggage near the boarding gates,"
        },
        {
          "role": "verb",
          "label": "Main Imperative Clause",
          "jaLabel": "主節の命令文",
          "text": "please report its exact location to station security immediately."
        }
      ],
      "l1Trap": "Seeing singular \"any passenger\" followed by bare verb \"notice\" (without \"-s\") proves a modal auxiliary was fronted; \"If\"-omission inversion puts \"Should\" first (= \"If any passenger should notice\"), eliminating conjunction \"Unless\" and auxiliaries \"Were\" / \"Had\".",
      "jaL1Trap": "単数主語 any passenger の後ろに三単現の -s がない動詞原形 notice がある点が決定的な手がかりです。If any passenger should notice の if を省略して倒置した Should が唯一の正解です。",
      "remedialLessonId": "r5-verbs-participles",
      "options": [
        {
          "key": "A",
          "text": "Should",
          "explain": "Correct: Fronted modal \"Should\" forms a formal inverted conditional (= \"If any passenger should notice...\") taking bare infinitive \"notice\" and pairing cleanly with imperative \"please report\".",
          "jaExplain": "正解: 「万が一〜に気づいた場合は」を表す倒置条件節 Should + 主語 + 動詞原形 notice が構文・意味ともに正解です。",
          "explainMarks": [
            [
              "Fronted modal \"Should\" forms a formal inverted conditional (= \"If any passenger should notice...\") taking bare infinitive \"notice\" and pairing cleanly with imperative \"please report\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「万が一〜に気づいた場合は」を表す倒置条件節 Should + 主語 + 動詞原形 notice が構文・意味ともに正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Were",
          "explain": "Wrong: Inverted subjunctive \"Were\" requires \"to + verb\" (\"Were any passenger to notice\") rather than bare infinitive \"notice\", and pairs with a hypothetical \"would\" clause rather than a live imperative instruction.",
          "jaExplain": "誤り: 仮定法倒置の Were を使う場合は後ろに to notice が必要であり、原形 notice とも命令文の主節とも不整合です。",
          "explainMarks": [
            [
              "Inverted subjunctive \"Were\" requires \"to + verb\" (\"Were any passenger to notice\") rather than bare infinitive \"notice\"",
              "trap"
            ],
            [
              "pairs with a hypothetical \"would\" clause",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "後ろに to notice が必要であり",
              "trap"
            ],
            [
              "原形 notice とも命令文の主節とも不整合です",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Had",
          "explain": "Wrong: Inverted past-perfect \"Had\" requires past participle \"noticed\", not bare verb \"notice\", and expresses a counterfactual past rather than a live safety instruction.",
          "jaExplain": "誤り: 倒置の Had の後ろには過去分詞 noticed が必要で、現在の安全案内という時制にも合いません。",
          "explainMarks": [
            [
              "Inverted past-perfect \"Had\" requires past participle \"noticed\"",
              "trap"
            ],
            [
              "not bare verb \"notice\"",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "現在の安全案内という時制にも合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Unless",
          "explain": "Wrong: Conjunction \"Unless\" requires third-person singular \"notices\" after \"any passenger\" and reverses the safety instruction into a logical contradiction.",
          "jaExplain": "誤り: 接続詞 Unless の後ろは単数主語 any passenger に合わせた notices が必要で、「気づかない限り報告せよ」と意味も破綻します。",
          "explainMarks": [
            [
              "Conjunction \"Unless\" requires third-person singular \"notices\" after \"any passenger\" and reverses the safety instruction into a logical contradiction",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「気づかない限り報告せよ」と意味も破綻します",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.inverted-conditional",
      "l1TrapMarks": [
        [
          "Seeing singular \"any passenger\" followed by bare verb \"notice\" (without \"-s\") proves a modal auxiliary was fronted",
          "trap"
        ],
        [
          "\"If\"-omission inversion puts \"Should\" first",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "単数主語 any passenger の後ろに三単現の -s がない動詞原形 notice がある点が決定的な手がかりです",
          "trap"
        ],
        [
          "If any passenger should notice の if を省略して倒置した Should が唯一の正解です",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q127",
      "family": "f03-p5-127-prep-time-prior-to",
      "number": 127,
      "part": 5,
      "sentence": "All keynote speakers are asked to test their presentation slides in the main auditorium at least thirty minutes ------- the opening session.",
      "correctKey": "C",
      "skill": "part5.preposition.prior-to-offset",
      "skillTag": "Time Sequence Preposition (prior to)",
      "jaSkillTag": "イベント前の時間オフセットを表す前置詞句 (prior to)",
      "evidence": "at least thirty minutes ------- the opening session",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "All keynote speakers"
        },
        {
          "role": "verb",
          "label": "Request Verb + Infinitive",
          "jaLabel": "依頼動詞＋不定詞",
          "text": "are asked to test"
        },
        {
          "role": "object",
          "label": "Direct Object + Place",
          "jaLabel": "目的語＋場所",
          "text": "their presentation slides in the main auditorium"
        },
        {
          "role": "modifier",
          "label": "Time Offset",
          "jaLabel": "時間幅",
          "text": "at least thirty minutes"
        },
        {
          "role": "blank",
          "label": "Sequence Preposition Slot",
          "jaLabel": "前後関係前置詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Event Noun Phrase",
          "jaLabel": "基準イベント名詞句",
          "text": "the opening session."
        }
      ],
      "l1Trap": "Time offsets like \"at least thirty minutes ------- [event]\" require a preposition expressing \"before\" (\"prior to\"); learners who overlook the offset phrase sometimes pick \"throughout\" or conjunction \"while\".",
      "jaL1Trap": "直前の時間幅 at least thirty minutes（少なくとも30分）を受けて「開会セッションの30分前までに」と前後関係を作れるのは、before に相当する前置詞句 prior to のみです。",
      "remedialLessonId": "r5-prep-conj-matrix",
      "options": [
        {
          "key": "A",
          "text": "while",
          "explain": "Wrong: Subordinating conjunction \"while\" cannot govern the bare noun phrase \"the opening session\" and cannot follow \"at least thirty minutes\".",
          "jaExplain": "誤り: 接続詞 while の後ろには節や分詞句が必要で、名詞句 the opening session や時間幅 at least thirty minutes とは繋がりません。",
          "explainMarks": [
            [
              "Subordinating conjunction \"while\" cannot govern the bare noun phrase \"the opening session\" and cannot follow \"at least thirty minutes\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞句 the opening session や時間幅 at least thirty minutes とは繋がりません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "since",
          "explain": "Wrong: \"Since\" marks elapsed time after a past starting point and cannot express a lead time before an upcoming session.",
          "jaExplain": "誤り: since（〜以来）は過去の起点からの経過を表し、これからの開会より30分前という先行時間を表せません。",
          "explainMarks": [
            [
              "\"Since\" marks elapsed time after a past starting point and cannot express a lead time before an upcoming session",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "since（〜以来）は過去の起点からの経過を表し",
              "trap"
            ],
            [
              "これからの開会より30分前という先行時間を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "prior to",
          "explain": "Correct: Formal compound preposition \"prior to\" (= before) pairs cleanly with duration offset \"at least thirty minutes\" and noun phrase \"the opening session\".",
          "jaExplain": "正解: 「〜より前に (before)」を意味するフォーマルな前置詞句 prior to が「開会セッションの少なくとも30分前」を正確に表します。",
          "explainMarks": [
            [
              "Formal compound preposition \"prior to\" (= before) pairs cleanly with duration offset \"at least thirty minutes\" and noun phrase \"the opening session\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「〜より前に (before)」を意味するフォーマルな前置詞句 prior to が「開会セッションの少なくとも30分前」を正確に表します",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "throughout",
          "explain": "Wrong: \"Throughout\" (= from start to finish of) cannot follow the lead-time phrase \"at least thirty minutes\" before an event.",
          "jaExplain": "誤り: throughout（〜の間ずっと）は時間幅 at least thirty minutes の後ろに続けて「開始30分前」を表せません。",
          "explainMarks": [
            [
              "\"Throughout\" (= from start to finish of) cannot follow the lead-time phrase \"at least thirty minutes\" before an event",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "throughout（〜の間ずっと）は時間幅 at least thirty minutes の後ろに続けて「開始30分前」を表せません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.spatial-abstract-preps",
      "l1TrapMarks": [
        [
          "Time offsets like \"at least thirty minutes ------- [event]\" require a preposition expressing \"before\"",
          "trap"
        ],
        [
          "learners who overlook the offset phrase sometimes pick \"throughout\" or conjunction \"while\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "直前の時間幅 at least thirty minutes（少なくとも30分）を受けて「開会セッションの30分前までに」と前後関係を作れるのは",
          "trap"
        ],
        [
          "before に相当する前置詞句 prior to のみです",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q128",
      "family": "f03-p5-128-wordform-subject-noun-coordination",
      "number": 128,
      "part": 5,
      "sentence": "Close ------- between the marketing studio and regional printers prevented any launch delays for the spring furniture catalog.",
      "correctKey": "D",
      "skill": "part5.word-form.uncountable-subject-noun",
      "skillTag": "Uncountable Abstract Noun Subject (coordination vs. coordinator)",
      "jaSkillTag": "不可算抽象名詞と人名詞の識別 (Close coordination)",
      "evidence": "Close ------- between the marketing studio and regional printers prevented any launch delays",
      "chunks": [
        {
          "role": "modifier",
          "label": "Opening Adjective",
          "jaLabel": "形容詞",
          "text": "Close"
        },
        {
          "role": "blank",
          "label": "Subject Head Noun Slot",
          "jaLabel": "主語核名詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Relational Modifier",
          "jaLabel": "関係修飾句 (between)",
          "text": "between the marketing studio and regional printers"
        },
        {
          "role": "verb",
          "label": "Main Past Verb",
          "jaLabel": "過去動詞",
          "text": "prevented"
        },
        {
          "role": "object",
          "label": "Direct Object + Modifier",
          "jaLabel": "目的語＋修飾句",
          "text": "any launch delays for the spring furniture catalog."
        }
      ],
      "l1Trap": "Both \"coordinator\" and \"coordination\" are nouns, creating a classic \"-tor\" vs. \"-tion\" trap; lack of an indefinite article before \"Close\" rules out singular countable \"coordinator\", and \"between A and B\" demands abstract \"coordination\".",
      "jaL1Trap": "名詞候補として coordinator（担当者）と coordination（連携・調整）の2つが並ぶ定番トラップです。文頭に冠詞 a がないため単数可算名詞 coordinator は文法的に不可であり、2部門間の「緊密な連携」を表す不可算名詞 coordination が正解です。",
      "remedialLessonId": "r5-transitivity-nouns",
      "options": [
        {
          "key": "A",
          "text": "coordinate",
          "explain": "Wrong: Verb \"coordinate\" cannot follow adjective \"Close\" as the subject head of \"prevented\".",
          "jaExplain": "誤り: 動詞 coordinate は形容詞 Close の後ろで主語の核になれません。",
          "explainMarks": [
            [
              "Verb \"coordinate\" cannot follow adjective \"Close\" as the subject head of \"prevented\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "形容詞 Close の後ろで主語の核になれません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "coordinated",
          "explain": "Wrong: Adjective or past verb \"coordinated\" leaves \"Close -------\" without a subject noun head.",
          "jaExplain": "誤り: 形容詞・過去形の coordinated では主語の核となる名詞が欠落します。",
          "explainMarks": [
            [
              "Adjective or past verb \"coordinated\" leaves \"Close -------\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "主語の核となる名詞が欠落します",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "coordinator",
          "explain": "Wrong: Singular countable person noun \"coordinator\" requires a determiner (such as \"A\") and does not collocate with \"Close ... between A and B\".",
          "jaExplain": "誤り: 単数可算の人名詞 coordinator は冠詞なしで使えず、「2部門間の緊密な連携」という意味にもなりません。",
          "explainMarks": [
            [
              "Singular countable person noun \"coordinator\" requires a determiner (such as \"A\") and does not collocate with \"Close ... between A and B\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "冠詞なしで使えず",
              "trap"
            ],
            [
              "「2部門間の緊密な連携」という意味にもなりません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "coordination",
          "explain": "Correct: Uncountable abstract noun \"coordination\" needs no article after \"Close\" and collocates idiomatically with \"between [A] and [B]\".",
          "jaExplain": "正解: 冠詞不要の不可算名詞で「緊密な連携 (Close coordination between A and B)」を作る coordination が正解です。",
          "explainMarks": [
            [
              "Uncountable abstract noun \"coordination\" needs no article after \"Close\" and collocates idiomatically with \"between [A] and [B]\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "冠詞不要の不可算名詞で「緊密な連携 (Close coordination between A and B)」を作る coordination が正解です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p5.uncountable-ergative-l1",
      "l1TrapMarks": [
        [
          "Both \"coordinator\" and \"coordination\" are nouns",
          "trap"
        ],
        [
          "creating a classic \"-tor\" vs. \"-tion\" trap",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "名詞候補として coordinator（担当者）と coordination（連携・調整）の2つが並ぶ定番トラップです",
          "trap"
        ],
        [
          "文頭に冠詞 a がないため",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q129",
      "family": "f03-p5-129-vocab-verb-outweigh-cost",
      "number": 129,
      "part": 5,
      "sentence": "According to the energy audit conducted by Cairn Solar Advisory, the long-term utility savings will easily ------- the upfront cost of replacing the rooftop panels.",
      "correctKey": "B",
      "skill": "part5.vocabulary.compound-verb-outweigh",
      "skillTag": "Cost-Benefit Verb Collocation (outweigh the cost)",
      "jaSkillTag": "費用対効果を表す複合動詞 (outweigh the cost)",
      "evidence": "the long-term utility savings will easily ------- the upfront cost of replacing the rooftop panels",
      "chunks": [
        {
          "role": "modifier",
          "label": "Attribution Phrase",
          "jaLabel": "出典句",
          "text": "According to the energy audit conducted by Cairn Solar Advisory,"
        },
        {
          "role": "subject",
          "label": "Main Subject",
          "jaLabel": "主語",
          "text": "the long-term utility savings"
        },
        {
          "role": "verb",
          "label": "Modal + Adverb",
          "jaLabel": "助動詞＋副詞",
          "text": "will easily"
        },
        {
          "role": "blank",
          "label": "Comparison Verb Slot",
          "jaLabel": "比較動詞スロット",
          "text": "-------"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "the upfront cost of replacing the rooftop panels."
        }
      ],
      "l1Trap": "All four options are prefixed compound verbs (\"over-\", \"out-\", \"under-\", \"with-\") that look structurally similar; read the cost-benefit pairing (\"long-term utility savings\" vs. \"upfront cost\") to lock onto \"outweigh\" (= exceed in value).",
      "jaL1Trap": "接頭辞＋動詞の複合動詞が4つ並ぶ高難度語彙問題です。「長期的な光熱費削減額」と「初期交換費用」の比較という費用対効果の構図から、「〜を優に上回る (easily outweigh)」を選びます。",
      "remedialLessonId": "r0-polysemy-collocations",
      "options": [
        {
          "key": "A",
          "text": "overlook",
          "explain": "Wrong: \"Overlook\" (= fail to notice or ignore) requires an animate subject and makes no sense with \"utility savings\" as the subject.",
          "jaExplain": "誤り: overlook（見落とす）は通常人を主語に取り、光熱費削減額が初期費用を見落とすという意味は成立しません。",
          "explainMarks": [
            [
              "\"Overlook\" (= fail to notice or ignore) requires an animate subject and makes no sense with \"utility savings\" as the subject",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "overlook（見落とす）は通常人を主語に取り",
              "trap"
            ],
            [
              "光熱費削減額が初期費用を見落とすという意味は成立しません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "outweigh",
          "explain": "Correct: \"Outweigh\" (= be greater or more significant than) is the exact executive business verb pairing \"savings\" with \"upfront cost\".",
          "jaExplain": "正解: 「（価値・金額・利点において）〜を上回る」という意味の outweigh が savings と upfront cost の対比に完全一致します。",
          "explainMarks": [
            [
              "\"Outweigh\" (= be greater or more significant than) is the exact executive business verb pairing \"savings\" with \"upfront cost\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「（価値・金額・利点において）〜を上回る」という意味の outweigh が savings と upfront cost の対比に完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "undergo",
          "explain": "Wrong: \"Undergo\" (= experience a process, test, or repair) does not take \"the upfront cost\" as an object in a savings comparison.",
          "jaExplain": "誤り: undergo（検査・改修などを経験する）は「初期費用を上回る」という比較関係を表せません。",
          "explainMarks": [
            [
              "\"Undergo\" (= experience a process, test, or repair) does not take \"the upfront cost\" as an object in a savings comparison",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "「初期費用を上回る」という比較関係を表せません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "withhold",
          "explain": "Wrong: \"Withhold\" (= refuse to give or hold back payment/information) is logically incompatible with \"long-term utility savings\" as the subject.",
          "jaExplain": "誤り: withhold（差し控える・保留する）は光熱費削減額を主語にする費用対効果の文脈に合いません。",
          "explainMarks": [
            [
              "\"Withhold\" (= refuse to give or hold back payment/information) is logically incompatible with \"long-term utility savings\" as the subject",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "光熱費削減額を主語にする費用対効果の文脈に合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.vocab-business-verb",
      "l1TrapMarks": [
        [
          "All four options are prefixed compound verbs (\"over-\", \"out-\", \"under-\", \"with-\") that look structurally similar",
          "trap"
        ],
        [
          "read the cost-benefit pairing (\"long-term utility savings\" vs. \"upfront cost\") to lock onto \"outweigh\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "接頭辞＋動詞の複合動詞が4つ並ぶ高難度語彙問題です",
          "trap"
        ],
        [
          "「長期的な光熱費削減額」と「初期交換費用」の比較という費用対効果の構図から",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q130",
      "family": "f03-p5-130-wordform-postnominal-adj-comparable",
      "number": 130,
      "part": 5,
      "sentence": "The new compact laser scanner from Lindenberg Instruments delivers high-resolution scans at a cost ------- to older desktop models.",
      "correctKey": "C",
      "skill": "part5.word-form.postnominal-adjective-comparable",
      "skillTag": "Post-Nominal Adjective With Preposition (cost comparable to)",
      "jaSkillTag": "名詞を後ろから修飾する形容詞句 (a cost comparable to)",
      "evidence": "at a cost ------- to older desktop models",
      "chunks": [
        {
          "role": "subject",
          "label": "Subject",
          "jaLabel": "主語",
          "text": "The new compact laser scanner from Lindenberg Instruments"
        },
        {
          "role": "verb",
          "label": "Action Verb",
          "jaLabel": "動詞",
          "text": "delivers"
        },
        {
          "role": "object",
          "label": "Direct Object",
          "jaLabel": "目的語",
          "text": "high-resolution scans"
        },
        {
          "role": "modifier",
          "label": "Prepositional Noun Phrase",
          "jaLabel": "前置詞＋名詞",
          "text": "at a cost"
        },
        {
          "role": "blank",
          "label": "Post-Nominal Adjective Slot",
          "jaLabel": "後置修飾形容詞スロット",
          "text": "-------"
        },
        {
          "role": "modifier",
          "label": "Comparison Complement",
          "jaLabel": "比較対象句 (to句)",
          "text": "to older desktop models."
        }
      ],
      "l1Trap": "Because English adjectives normally precede nouns, seeing the blank AFTER noun \"cost\" tricks learners into rejecting adjective \"comparable\" and picking noun \"comparison\" or adverb \"comparably\"; an adjective followed by a prepositional complement (\"comparable to ...\") must follow the noun it modifies.",
      "jaL1Trap": "名詞 cost の後ろに空欄があるため形容詞を外して comparison や comparably を選びがちな上級トラップです。後ろに前置詞句 to ... を伴う形容詞句は名詞を後ろから修飾するため、a cost comparable to（〜と同等の価格で）が正解です。",
      "remedialLessonId": "r5-clause-skeleton",
      "options": [
        {
          "key": "A",
          "text": "compare",
          "explain": "Wrong: Base verb \"compare\" cannot post-modify noun \"cost\" inside the prepositional phrase \"at a cost ------- to\".",
          "jaExplain": "誤り: 動詞原形 compare は名詞 cost を後ろから修飾できません。",
          "explainMarks": [
            [
              "Base verb \"compare\" cannot post-modify noun \"cost\" inside the prepositional phrase \"at a cost ------- to\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 cost を後ろから修飾できません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "comparison",
          "explain": "Wrong: Noun \"comparison\" cannot post-modify \"cost\" after \"at\" to express price equivalence (\"at a cost comparison\" breaks both syntax and meaning after \"delivers ... scans\").",
          "jaExplain": "誤り: 名詞 comparison を置くと at a cost comparison となり、「同等の価格で提供する」という構文・意味が成立しません。",
          "explainMarks": [
            [
              "Noun \"comparison\" cannot post-modify \"cost\" after \"at\" to express price equivalence",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞 comparison を置くと at a cost comparison となり",
              "trap"
            ],
            [
              "「同等の価格で提供する」という構文・意味が成立しません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "comparable",
          "explain": "Correct: Adjective \"comparable\" (= similar or equivalent) heads the post-nominal adjective phrase \"comparable to older desktop models\" modifying \"cost\".",
          "jaExplain": "正解: 「旧型の卓上モデルと同等の価格で (at a cost comparable to)」を作る後置修飾形容詞 comparable が正解です。",
          "explainMarks": [
            [
              "Adjective \"comparable\" (= similar or equivalent) heads the post-nominal adjective phrase \"comparable to older desktop models\" modifying \"cost\"",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「旧型の卓上モデルと同等の価格で (at a cost comparable to)」を作る後置修飾形容詞 comparable が正解です",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "comparably",
          "explain": "Wrong: Adverb \"comparably\" cannot modify the noun \"cost\" without a following adjective such as \"priced\".",
          "jaExplain": "誤り: 副詞 comparably は後ろに形容詞がない限り名詞 cost を修飾できません。",
          "explainMarks": [
            [
              "Adverb \"comparably\" cannot modify the noun \"cost\"",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "副詞 comparably は後ろに形容詞がない限り名詞 cost を修飾できません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p5.pos-adj-slot",
      "l1TrapMarks": [
        [
          "English adjectives normally precede nouns",
          "trap"
        ],
        [
          "seeing the blank AFTER noun \"cost\" tricks learners into rejecting adjective \"comparable\" and picking noun \"comparison\" or adverb \"comparably\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "名詞 cost の後ろに空欄があるため",
          "trap"
        ],
        [
          "名詞を後ろから修飾するため",
          "cue"
        ]
      ]
    }
  ],
  "part6": [
    {
      "id": "f03-p6-01",
      "family": "f03-p6-01-email-coriander-symposium-catering",
      "part": 6,
      "range": [
        131,
        134
      ],
      "doc": {
        "docType": "E-MAIL",
        "title": "Final Menu Confirmation for April 17 Symposium",
        "meta": [
          [
            "To",
            "Hannah Lindholm, Event Coordinator, Sato & Park Architects"
          ],
          [
            "From",
            "Daniel Okafor, Catering Director, Coriander Culinary Services"
          ],
          [
            "Date",
            "April 6"
          ],
          [
            "Subject",
            "Final Menu Confirmation for April 17 Symposium"
          ]
        ],
        "paragraphs": [
          [
            "Thank you for choosing Coriander Culinary Services to cater the Sato & Park Annual Architecture Symposium on April 17. Our kitchen team has finalized the seasonal buffet menu for 180 guests, and we ",
            {
              "blank": 131
            },
            " all produce and herbs from regional farms two days before the event to guarantee peak quality."
          ],
          [
            "In reviewing your attendee spreadsheet, we noted fourteen guests with gluten-free or plant-based dietary requirements. Our chefs will prepare individually plated meals for those attendees at no ",
            {
              "blank": 132
            },
            " cost, and every container will be labeled clearly by guest name."
          ],
          [
            {
              "cohesion": "backward",
              "text": "On the morning of the symposium, our serving crew will arrive at the east loading bay at 6:30 A.M. to set up the beverage stations and heated chafing dishes."
            },
            " ",
            {
              "blank": 133
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Having that contact information ahead of time will allow our lead captain to check in smoothly with building security and prevent any setup delays."
            }
          ],
          [
            "Please also notify us by April 14 if your final guest count changes by more than ten percent so we can adjust our staffing schedule ",
            {
              "blank": 134
            },
            ". We look forward to helping make your symposium a seamless success."
          ]
        ],
        "genre": "email"
      },
      "blanks": [
        {
          "id": "f03-q131",
          "family": "f03-p6-q131-tense-cross-header-will-source",
          "number": 131,
          "skill": "part6.tense.cross-header-future",
          "skillTag": "Cross-Header Future Tense (Date: April 6 -> April 15)",
          "jaSkillTag": "日付ヘッダー連動の未来時制 (4月6日発信→4月15日調達)",
          "evidence": "Date: April 6 ... Symposium on April 17 ... we ------- all produce and herbs from regional farms two days before the event",
          "isInsertion": false,
          "correctKey": "C",
          "cohesionNote": "The e-mail header date is April 6 and the symposium is on April 17, so sourcing ingredients \"two days before the event\" occurs on April 15 in the future, requiring \"will source\".",
          "jaCohesionNote": "ヘッダー日付が4月6日、シンポジウム当日が4月17日であるため、「イベントの2日前（4月15日）に地元農場から食材を調達する」動作は未来の予定となり will source が確定します。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "sourced",
              "explain": "Wrong: Simple past tense contradicts the April 6 e-mail date, since sourcing two days before April 17 has not happened yet.",
              "jaExplain": "誤り: 過去形 sourced は4月6日時点の発信日と矛盾し、まだ到来していない4月15日の調達を表せません。",
              "explainMarks": [
                [
                  "Simple past tense contradicts the April 6 e-mail date",
                  "trap"
                ],
                [
                  "sourcing two days before April 17 has not happened yet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去形 sourced は4月6日時点の発信日と矛盾し",
                  "trap"
                ],
                [
                  "まだ到来していない4月15日の調達を表せません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "have sourced",
              "explain": "Wrong: Present perfect implies the fresh produce was already bought by April 6, clashing with \"two days before the event\".",
              "jaExplain": "誤り: 現在完了形 have sourced では4月6日時点ですでに調達済みの意味になり、「イベント2日前に調達する」と矛盾します。",
              "explainMarks": [
                [
                  "Present perfect implies the fresh produce was already bought by April 6",
                  "trap"
                ],
                [
                  "clashing with \"two days before the event\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月6日時点ですでに調達済みの意味になり",
                  "trap"
                ],
                [
                  "「イベント2日前に調達する」と矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "will source",
              "explain": "Correct: Simple future \"will source\" aligns cleanly with the April 6 send date and the upcoming April 15 purchasing schedule.",
              "jaExplain": "正解: 4月6日発信メールから見た未来の調達予定（4月15日）を表す will source が時制的に完全一致します。",
              "explainMarks": [
                [
                  "Simple future \"will source\" aligns cleanly with the April 6 send date and the upcoming April 15 purchasing schedule",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月6日発信メールから見た未来の調達予定（4月15日）を表す will source が時制的に完全一致します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "were sourcing",
              "explain": "Wrong: Past progressive places the sourcing action in the past rather than ahead of the April 17 symposium.",
              "jaExplain": "誤り: 過去進行形 were sourcing は過去の動作を表し、今後のシンポジウムに向けた準備予定と合いません。",
              "explainMarks": [
                [
                  "Past progressive places the sourcing action in the past",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去の動作を表し",
                  "trap"
                ],
                [
                  "今後のシンポジウムに向けた準備予定と合いません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.cross-sentence-tense",
          "cohesionNoteMarks": [
            [
              "The e-mail header date is April 6 and the symposium is on April 17",
              "cue"
            ],
            [
              "sourcing ingredients \"two days before the event\" occurs on April 15 in the future",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "ヘッダー日付が4月6日",
              "cue"
            ],
            [
              "シンポジウム当日が4月17日であるため",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q132",
          "family": "f03-p6-q132-vocab-adj-additional-cost",
          "number": 132,
          "skill": "part6.vocabulary.collocation-additional-cost",
          "skillTag": "Service Pricing Collocation (at no additional cost)",
          "jaSkillTag": "ビジネス定型表現の形容詞 (at no additional cost)",
          "evidence": "prepare individually plated meals for those attendees at no ------- cost",
          "isInsertion": false,
          "correctKey": "D",
          "cohesionNote": "In catering and client service correspondence, \"at no additional cost\" is the standard idiom reassuring the client that special dietary meals incur zero extra fee.",
          "jaCohesionNote": "特別食の個別対応について「追加料金なしで」と案内するビジネス定型表現 at no additional cost を完成させる形容詞 additional が入ります。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "optional",
              "explain": "Wrong: \"Optional\" (= voluntary) does not form an idiomatic fee-waiver phrase in \"at no optional cost\".",
              "jaExplain": "誤り: optional（任意の）は at no ___ cost の定型に当てはまらず、追加料金無料の意味になりません。",
              "explainMarks": [
                [
                  "\"Optional\" (= voluntary) does not form an idiomatic fee-waiver phrase in \"at no optional cost\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "optional（任意の）は at no ___ cost の定型に当てはまらず",
                  "trap"
                ],
                [
                  "追加料金無料の意味になりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "temporary",
              "explain": "Wrong: \"Temporary\" (= short-term) makes no logical sense modifying \"cost\" for a one-day symposium catering order.",
              "jaExplain": "誤り: temporary（一時的な）は1日限りのケータリングにおける無料対応の表現として不自然です。",
              "explainMarks": [
                [
                  "\"Temporary\" (= short-term) makes no logical sense modifying \"cost\" for a one-day symposium catering order",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "temporary（一時的な）は1日限りのケータリングにおける無料対応の表現として不自然です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "deliberate",
              "explain": "Wrong: \"Deliberate\" (= intentional) cannot describe a waived meal surcharge.",
              "jaExplain": "誤り: deliberate（意図的な）は費用 cost を修飾する文脈に全く合いません。",
              "explainMarks": [
                [
                  "\"Deliberate\" (= intentional) cannot describe a waived meal surcharge",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "費用 cost を修飾する文脈に全く合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "additional",
              "explain": "Correct: \"At no additional cost\" (= without any extra charge) is the exact workplace collocation confirming free dietary accommodations.",
              "jaExplain": "正解: 「追加費用なしで (at no additional cost)」という定番コロケーションを完成させる additional が正解です。",
              "explainMarks": [
                [
                  "\"At no additional cost\" (=",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「追加費用なしで (at no additional cost)」という定番コロケーションを完成させる additional が正解です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.context-vocabulary",
          "cohesionNoteMarks": [
            [
              "In catering and client service correspondence",
              "answer"
            ],
            [
              "\"at no additional cost\" is the standard idiom reassuring the client that special dietary meals incur zero extra fee",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "特別食の個別対応について「追加料金なしで」と案内するビジネス定型表現 at no additional cost を完成させる形容詞 additional が入ります",
              "cue"
            ]
          ]
        },
        {
          "id": "f03-q133",
          "family": "f03-p6-q133-insertion-loading-bay-security-contact",
          "number": 133,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: arrive at the east loading bay at 6:30 A.M. | Forward: Having that contact information ahead of time will allow our lead captain to check in smoothly with building security",
          "isInsertion": true,
          "correctKey": "A",
          "cohesionNote": "Backward anchor = crew arriving at \"the east loading bay at 6:30 A.M.\"; Forward anchor = \"Having that contact information ahead of time will allow our lead captain to check in smoothly with building security\". Only Option A refers back to \"that entrance\" and requests the security contact's name and phone number.",
          "jaCohesionNote": "直前文の the east loading bay を that entrance で受け、直後文の \"Having that contact information ahead of time\" と \"building security\" に直結する「その搬入口の警備担当者の氏名と直通番号」を尋ねる A が唯一の正解です。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Could you please reply by April 13 with the security contact's name and direct phone number for that entrance?",
              "explain": "Correct: Links backward to \"the east loading bay\" via \"that entrance\" and introduces \"the security contact's name and direct phone number\" directly picked up by \"Having that contact information ahead of time\".",
              "jaExplain": "正解: 前文の東側搬入口を that entrance で受け、警備担当者の氏名と直通電話番号の返信を求めることで、後文の that contact information と building security に完璧に繋がります。",
              "explainMarks": [
                [
                  "Links backward to \"the east loading bay\" via \"that entrance\" and introduces \"the security contact's name and direct phone number\" directly picked up by \"Having that contact information ahead of time\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前文の東側搬入口を that entrance で受け",
                  "answer"
                ],
                [
                  "後文の that contact information と building security に完璧に繋がります",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Our pastry kitchen recently won a regional culinary award for its autumn dessert collection.",
              "explain": "Wrong: Promotional bakery news breaks arrival logistics and provides no referent for \"that contact information\" or \"building security\".",
              "jaExplain": "誤り: デザート部門の受賞歴は当日の搬入段取りと無関係で、直後の that contact information を受けられません。",
              "explainMarks": [
                [
                  "Promotional bakery news breaks arrival logistics and provides no referent for \"that contact information\" or \"building security\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の that contact information を受けられません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "All linen tablecloths and ceramic platters are thoroughly sanitized at our downtown commissary.",
              "explain": "Wrong: Sanitation procedures mention neither a security contact nor any information the event coordinator needs to send ahead of time.",
              "jaExplain": "誤り: 食器やクロスの衛生管理の話には連絡先情報が登場せず、直後の「その連絡先を事前に把握できれば」と繋がりません。",
              "explainMarks": [
                [
                  "Sanitation procedures mention neither a security contact nor any information the event coordinator needs to send ahead of time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "食器やクロスの衛生管理の話には連絡先情報が登場せず",
                  "trap"
                ],
                [
                  "直後の「その連絡先を事前に把握できれば」と繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Last year's architecture conference attracted keynote speakers from twelve metropolitan regions.",
              "explain": "Wrong: Past attendance trivia neither connects to 6:30 A.M. loading-bay arrival nor anchors \"that contact information\".",
              "jaExplain": "誤り: 昨年の来場者・登壇者実績は早朝の搬入確認とも警備連絡先とも無関係です。",
              "explainMarks": [
                [
                  "Past attendance trivia neither connects to 6:30 A.M. loading-bay arrival nor anchors \"that contact information\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "早朝の搬入確認とも警備連絡先とも無関係です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "crew arriving at \"the east loading bay at 6:30 A.M.\"",
              "answer"
            ],
            [
              "\"Having that contact information ahead of time will allow our lead captain to check in smoothly with building security\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の the east loading bay を that entrance で受け",
              "cue"
            ],
            [
              "直後文の \"Having that contact information ahead of time\" と \"building security\" に直結する「その搬入口の警備担当者の氏名と直通番号」を尋ねる A が唯一の正解です",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q134",
          "family": "f03-p6-q134-wordform-adv-adjust-accordingly",
          "number": 134,
          "skill": "part6.word-form.adverb-accordingly",
          "skillTag": "Manner Adverb Completing Action Clause (adjust ... accordingly)",
          "jaSkillTag": "動詞句を締めくくる様態副詞 (adjust ... accordingly)",
          "evidence": "if your final guest count changes by more than ten percent so we can adjust our staffing schedule -------",
          "isInsertion": false,
          "correctKey": "B",
          "cohesionNote": "The clause \"we can adjust our staffing schedule\" already has its complete verb and direct object; ending it with adverb \"accordingly\" means \"in proportion to that headcount change\".",
          "jaCohesionNote": "adjust our staffing schedule の後ろに目的語は揃っているため、「人数変更に応じて適切に調整する (adjust ... accordingly)」を完成させる副詞 accordingly が入ります。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "accordance",
              "explain": "Wrong: Noun \"accordance\" (used in \"in accordance with\") cannot modify the completed verb phrase \"adjust our staffing schedule\".",
              "jaExplain": "誤り: 名詞 accordance（in accordance with で使用）は動詞句の末尾に単独で置けません。",
              "explainMarks": [
                [
                  "Noun \"accordance\" (used in \"in accordance with\") cannot modify the completed verb phrase \"adjust our staffing schedule\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動詞句の末尾に単独で置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "accordingly",
              "explain": "Correct: Adverb \"accordingly\" (= appropriately in response to the change) cleanly modifies \"adjust our staffing schedule\".",
              "jaExplain": "正解: 「それに応じて・適宜」を意味する副詞 accordingly が人員配置の調整を自然に締めくくります。",
              "explainMarks": [
                [
                  "Adverb \"accordingly\" (= appropriately in response to the change) cleanly modifies \"adjust our staffing schedule\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「それに応じて・適宜」を意味する副詞 accordingly が人員配置の調整を自然に締めくくります",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "accord",
              "explain": "Wrong: Noun or verb \"accord\" (= agreement / grant) is ungrammatical at the end of \"adjust our staffing schedule -------\".",
              "jaExplain": "誤り: 名詞・動詞の accord は目的語まで完結した節の後ろに副詞のように置けません。",
              "explainMarks": [
                [
                  "Noun or verb \"accord\" (= agreement / grant) is ungrammatical at the end of \"adjust our staffing schedule -------\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "目的語まで完結した節の後ろに副詞のように置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "according",
              "explain": "Wrong: \"According\" functions inside the preposition \"according to\" and cannot stand alone at clause end as an adverb.",
              "jaExplain": "誤り: according は according to の形で使う語であり、単独で文末の副詞になれません。",
              "explainMarks": [
                [
                  "\"According\" functions inside the preposition \"according to\" and cannot stand alone at clause end as an adverb",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  " according to の形で使う語であり",
                  "trap"
                ],
                [
                  "単独で文末の副詞になれません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "The clause \"we can adjust our staffing schedule\" already has its complete verb and direct object",
              "answer"
            ],
            [
              "ending it with adverb \"accordingly\" means \"in proportion to that headcount change\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "adjust our staffing schedule の後ろに目的語は揃っているため",
              "answer"
            ],
            [
              "「人数変更に応じて適切に調整する (adjust ... accordingly)」を完成させる副詞 accordingly が入ります",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f03-p6-02",
      "family": "f03-p6-02-notice-telford-library-lot-resurfacing",
      "part": 6,
      "range": [
        135,
        138
      ],
      "doc": {
        "docType": "NOTICE",
        "title": "Temporary North Parking Lot Resurfacing and Drop-Off Plan",
        "meta": [
          [
            "Issued By",
            "Telford Public Library Facilities Office"
          ],
          [
            "Date",
            "August 11"
          ],
          [
            "Applies To",
            "All Library Patrons and Community Room Visitors"
          ]
        ],
        "paragraphs": [
          [
            "To improve drainage and pavement markings before the autumn rainy season, the north parking lot at Telford Public Library will be closed for resurfacing from Monday, August 18 through Friday, August 22. Throughout this five-day ",
            {
              "blank": 135
            },
            ", the main reading rooms and computer labs will remain open on their regular schedule."
          ],
          [
            {
              "cohesion": "backward",
              "text": "Drivers visiting the library next week are encouraged to park free of charge in the municipal garage on Birch Avenue, just one block south of the building."
            },
            " ",
            {
              "blank": 136
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Patrons with limited mobility who use that courtesy drop-off zone may also request wheelchair assistance from the front desk upon arrival."
            }
          ],
          [
            "Because the outdoor book-return chute beside the north lot will be sealed during paving, items cannot be deposited there after closing. ",
            {
              "blank": 137
            },
            ", patrons who need to return materials outside normal hours must use the monitored drop box by the south courtyard doors."
          ],
          [
            "We apologize for any temporary ",
            {
              "blank": 138
            },
            " and appreciate your patience while we upgrade our grounds. Daily paving updates will be posted each evening on the library website."
          ]
        ],
        "genre": "notice"
      },
      "blanks": [
        {
          "id": "f03-q135",
          "family": "f03-p6-q135-wordform-noun-five-day-closure",
          "number": 135,
          "skill": "part6.word-form.noun-after-compound-modifier",
          "skillTag": "Noun After Compound Modifier (this five-day closure)",
          "jaSkillTag": "複合形容詞の後ろの名詞 (this five-day closure)",
          "evidence": "will be closed for resurfacing from Monday, August 18 through Friday, August 22. Throughout this five-day -------",
          "isInsertion": false,
          "correctKey": "A",
          "cohesionNote": "Preposition \"Throughout\" plus determiner \"this\" and modifier \"five-day\" demands a singular noun head; \"closure\" directly refers back to \"will be closed for resurfacing\" in the opening sentence.",
          "jaCohesionNote": "前置詞 Throughout ＋指示形容詞 this ＋ five-day の後ろには名詞の核が必要であり、第1文の will be closed を名詞で受け直す closure が正解です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "closure",
              "explain": "Correct: Countable noun \"closure\" completes \"Throughout this five-day closure\" and directly nominalizes \"will be closed\" from the previous sentence.",
              "jaExplain": "正解: 前文の will be closed を受けて「この5日間の閉鎖期間中 (Throughout this five-day closure)」を作る名詞 closure が正解です。",
              "explainMarks": [
                [
                  "Countable noun \"closure\" completes \"Throughout this five-day closure\" and directly nominalizes \"will be closed\" from the previous sentence",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前文の will be closed を受けて「この5日間の閉鎖期間中 (Throughout this five-day closure)」を作る名詞 closure が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "close",
              "explain": "Wrong: Verb or adjective \"close\" (even as a noun meaning \"end\") cannot express a scheduled five-day shutdown after \"Throughout this five-day\".",
              "jaExplain": "誤り: 動詞・形容詞の close（名詞用法でも「終了・終盤」の意）では「5日間の閉鎖」を表せません。",
              "explainMarks": [
                [
                  "Verb or adjective \"close\" (even as a noun meaning \"end\") cannot express a scheduled five-day shutdown after \"Throughout this five-day\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「5日間の閉鎖」を表せません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "closely",
              "explain": "Wrong: Adverb \"closely\" cannot serve as the noun object of preposition \"Throughout\".",
              "jaExplain": "誤り: 副詞 closely は前置詞 Throughout の目的語となる名詞になれません。",
              "explainMarks": [
                [
                  "Adverb \"closely\" cannot serve as the noun object of preposition \"Throughout\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 closely は前置詞 Throughout の目的語となる名詞になれません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "closed",
              "explain": "Wrong: Adjective or past participle \"closed\" leaves \"Throughout this five-day -------\" without a head noun.",
              "jaExplain": "誤り: 形容詞・過去分詞の closed では前置詞句の目的語となる名詞が欠落します。",
              "explainMarks": [
                [
                  "Adjective or past participle \"closed\" leaves \"Throughout this five-day -------\" without a head noun",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前置詞句の目的語となる名詞が欠落します",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Preposition \"Throughout\" plus determiner \"this\" and modifier \"five-day\" demands a singular noun head",
              "answer"
            ],
            [
              "\"closure\" directly refers back to \"will be closed for resurfacing\" in the opening sentence",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "名詞の核が必要であり",
              "answer"
            ],
            [
              "第1文の will be closed を名詞で受け直す closure が正解です",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q136",
          "family": "f03-p6-q136-insertion-courtesy-drop-off-spaces",
          "number": 136,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: park free of charge in the municipal garage on Birch Avenue | Forward: Patrons with limited mobility who use that courtesy drop-off zone may also request wheelchair assistance",
          "isInsertion": true,
          "correctKey": "C",
          "cohesionNote": "Backward anchor = alternative free parking one block south on Birch Avenue; Forward anchor = \"Patrons with limited mobility who use that courtesy drop-off zone...\". Only Option C introduces temporary south-curb spaces reserved for quick passenger drop-offs, bridging the parking advice to \"that courtesy drop-off zone\".",
          "jaCohesionNote": "直前文の代替駐車場案内に \"In addition\" で付け加えつつ、直後文の \"that courtesy drop-off zone\" の直接の指示対象（南側歩道沿いの乗降専用一時スペース2台分）を導入する C が唯一の正解です。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Monthly passes for the municipal garage are discounted for commuters who work downtown.",
              "explain": "Wrong: Commuter parking passes have nothing to do with library visitors and provide no referent for \"that courtesy drop-off zone\".",
              "jaExplain": "誤り: 通勤者向けの月極割引パスは図書館利用者の乗降案内とは無関係で、直後の that courtesy drop-off zone に繋がりません。",
              "explainMarks": [
                [
                  "Commuter parking passes have nothing to do with library visitors and provide no referent for \"that courtesy drop-off zone\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の that courtesy drop-off zone に繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Late fees for overdue children's picture books were permanently eliminated two years ago.",
              "explain": "Wrong: Past circulation policy changes are off-topic and do not define \"that courtesy drop-off zone\".",
              "jaExplain": "誤り: 絵本の延滞料廃止という過去の話題は駐車場工事の案内と断絶しており、乗降エリアの言及もありません。",
              "explainMarks": [
                [
                  "Past circulation policy changes are off-topic and do not define \"that courtesy drop-off zone\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "駐車場工事の案内と断絶しており",
                  "trap"
                ],
                [
                  "乗降エリアの言及もありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "In addition, two temporary loading spaces along the south curb will be reserved exclusively for quick passenger drop-offs.",
              "explain": "Correct: Extends the alternative parking guidance (backward) and directly establishes the referent for \"that courtesy drop-off zone\" (forward).",
              "jaExplain": "正解: 代替駐車場案内に加えて南側の歩道沿いに乗降専用の一時スペース2区画を設ける旨を述べ、直後文の that courtesy drop-off zone と完全に結びつきます。",
              "explainMarks": [
                [
                  "Extends the alternative parking guidance (backward) and directly establishes the referent for \"that courtesy drop-off zone\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代替駐車場案内に加えて南側の歩道沿いに乗降専用の一時スペース2区画を設ける旨を述べ",
                  "answer"
                ],
                [
                  "直後文の that courtesy drop-off zone と完全に結びつきます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Heavy paving machinery will be stored inside the fenced yard behind the library overnight.",
              "explain": "Wrong: Overnight machinery storage does not introduce a passenger drop-off zone for patrons with limited mobility.",
              "jaExplain": "誤り: 舗装重機の夜間保管場所の説明では、直後の「その乗降専用エリアを利用する方」に全く繋がりません。",
              "explainMarks": [
                [
                  "Overnight machinery storage does not introduce a passenger drop-off zone for patrons with limited mobility",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "舗装重機の夜間保管場所の説明では",
                  "trap"
                ],
                [
                  "直後の「その乗降専用エリアを利用する方」に全く繋がりません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "alternative free parking one block south on Birch Avenue",
              "answer"
            ],
            [
              "\"Patrons with limited mobility who use that courtesy drop-off zone...\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の代替駐車場案内に \"In addition\" で付け加えつつ",
              "cue"
            ],
            [
              "直後文の \"that courtesy drop-off zone\" の直接の指示対象（南側歩道沿いの乗降専用一時スペース2台分）を導入する C が唯一の正解です",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q137",
          "family": "f03-p6-q137-connector-causal-therefore",
          "number": 137,
          "skill": "part6.connector.conjunctive-adverb-therefore",
          "skillTag": "Causal Discourse Transition (Therefore)",
          "jaSkillTag": "原因から代替行動を導く接続副詞 (Therefore)",
          "evidence": "items cannot be deposited there after closing. -------, patrons who need to return materials outside normal hours must use the monitored drop box by the south courtyard doors.",
          "isInsertion": false,
          "correctKey": "B",
          "cohesionNote": "The first sentence explains why the north return chute is unusable after closing, and the second states the resulting required alternative (using the south courtyard drop box), demanding causal \"Therefore\".",
          "jaCohesionNote": "前文の「北側返却口は封鎖され閉館後に投函できない」という原因を受け、後文が「したがって営業時間外は南側中庭ドア横の返却ボックスを利用してください」という結果・代替手順を述べているため、因果の Therefore が最適です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "Nevertheless",
              "explain": "Wrong: \"Nevertheless\" introduces a concession or unexpected contrast, whereas using the south drop box is the direct consequence of the north chute being sealed.",
              "jaExplain": "誤り: Nevertheless（それにもかかわらず）は逆接・譲歩を表し、北側返却口封鎖の結果として南側を使う流れと矛盾します。",
              "explainMarks": [
                [
                  "\"Nevertheless\" introduces a concession or unexpected contrast",
                  "trap"
                ],
                [
                  "using the south drop box is the direct consequence of the north chute being sealed",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "逆接・譲歩を表し",
                  "trap"
                ],
                [
                  "北側返却口封鎖の結果として南側を使う流れと矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Therefore",
              "explain": "Correct: Causal conjunctive adverb \"Therefore\" (= as a result) logically links the sealed north chute to the required use of the south courtyard drop box.",
              "jaExplain": "正解: 「したがって・そのため」と原因から代替手順へ論理的に繋ぐ接続副詞 Therefore が正解です。",
              "explainMarks": [
                [
                  "Causal conjunctive adverb \"Therefore\" (= as a result) logically links the sealed north chute to the required use of the south courtyard drop box",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「したがって・そのため",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Similarly",
              "explain": "Wrong: \"Similarly\" compares two parallel situations rather than stating an action required because a chute is closed.",
              "jaExplain": "誤り: Similarly（同様に）は類似事例の並列であり、閉鎖に伴う代替手段の案内には合いません。",
              "explainMarks": [
                [
                  "\"Similarly\" compares two parallel situations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Similarly（同様に）は類似事例の並列であり",
                  "trap"
                ],
                [
                  "閉鎖に伴う代替手段の案内には合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Otherwise",
              "explain": "Wrong: \"Otherwise\" (= if not) follows an instruction or condition and introduces a negative consequence, not a practical alternative after a factual closure statement.",
              "jaExplain": "誤り: Otherwise（さもなければ）は前の指示に従わない場合の不利益を述べる語であり、事実説明から代替案内へ繋げられません。",
              "explainMarks": [
                [
                  "\"Otherwise\" (= if not) follows an instruction or condition and introduces a negative consequence",
                  "trap"
                ],
                [
                  "not a practical alternative after a factual closure statement",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前の指示に従わない場合の不利益を述べる語であり",
                  "trap"
                ],
                [
                  "事実説明から代替案内へ繋げられません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.discourse-cohesion",
          "cohesionNoteMarks": [
            [
              "The first sentence explains why the north return chute is unusable after closing",
              "answer"
            ],
            [
              "the second states the resulting required alternative",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "封鎖され閉館後に投函できない」という原因を受け",
              "answer"
            ],
            [
              "後文が「したがって営業時間外は南側中庭ドア横の返却ボックスを利用してください」という結果・代替手順を述べているため",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q138",
          "family": "f03-p6-q138-wordform-noun-temporary-inconvenience",
          "number": 138,
          "skill": "part6.word-form.noun-after-adjective-inconvenience",
          "skillTag": "Polite Notice Noun Collocation (temporary inconvenience)",
          "jaSkillTag": "お詫び表現の名詞コロケーション (temporary inconvenience)",
          "evidence": "We apologize for any temporary ------- and appreciate your patience",
          "isInsertion": false,
          "correctKey": "D",
          "cohesionNote": "Preposition \"for\" plus determiner \"any\" and adjective \"temporary\" requires a noun head; \"apologize for any temporary inconvenience\" is the standard courtesy formula in public notices.",
          "jaCohesionNote": "前置詞 for ＋ any ＋形容詞 temporary の後ろには名詞が必要で、公共施設のお知らせでお詫びする定番表現 apologize for any temporary inconvenience を完成させる D が正解です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "inconvenient",
              "explain": "Wrong: Adjective \"inconvenient\" leaves the prepositional phrase \"for any temporary -------\" without a head noun.",
              "jaExplain": "誤り: 形容詞 inconvenient では前置詞 for の目的語となる名詞が欠落します。",
              "explainMarks": [
                [
                  "Adjective \"inconvenient\" leaves the prepositional phrase \"for any temporary -------\" without a head noun",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前置詞 for の目的語となる名詞が欠落します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "inconveniently",
              "explain": "Wrong: Adverb \"inconveniently\" cannot serve as the noun object after \"for any temporary\".",
              "jaExplain": "誤り: 副詞 inconveniently は形容詞 temporary の後ろで名詞の働きができません。",
              "explainMarks": [
                [
                  "Adverb \"inconveniently\" cannot serve as the noun object after \"for any temporary\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 inconveniently は形容詞 temporary の後ろで名詞の働きができません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "convenient",
              "explain": "Wrong: Both wrong part of speech (adjective instead of noun) and opposite polarity (positive \"convenient\" after \"apologize for\").",
              "jaExplain": "誤り: 形容詞のため名詞位置に入れず、お詫び対象として「便利」では意味も正反対です。",
              "explainMarks": [
                [
                  "Both wrong part of speech (adjective",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "形容詞のため名詞位置に入れず",
                  "trap"
                ],
                [
                  "お詫び対象として「便利」では意味も正反対です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "inconvenience",
              "explain": "Correct: Noun \"inconvenience\" completes the standard formal apology \"We apologize for any temporary inconvenience\".",
              "jaExplain": "正解: 「一時的なご不便をお詫びいたします (apologize for any temporary inconvenience)」を完成させる名詞 inconvenience が正解です。",
              "explainMarks": [
                [
                  "Noun \"inconvenience\" completes the standard formal apology \"We apologize for any temporary inconvenience\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「一時的なご不便をお詫びいたします (apologize for any temporary inconvenience)」を完成させる名詞 inconvenience が正解です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Preposition \"for\" plus determiner \"any\" and adjective \"temporary\" requires a noun head",
              "answer"
            ],
            [
              "\"apologize for any temporary inconvenience\" is the standard courtesy formula in public notices",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "公共施設のお知らせでお詫びする定番表現 apologize for any temporary inconvenience を完成させる D が正解です",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f03-p6-03",
      "family": "f03-p6-03-letter-broadmoor-lease-renewal",
      "part": 6,
      "range": [
        139,
        142
      ],
      "doc": {
        "docType": "BUSINESS LETTER",
        "title": "Renewal Options for Suite 410, 820 Market Street",
        "meta": [
          [
            "Date",
            "October 9"
          ],
          [
            "To",
            "Ms. Mei-Ling Zhou, Managing Partner, Marlowe Interiors LLC"
          ],
          [
            "From",
            "Graham Whitaker, Commercial Leasing Manager, Broadmoor Property Partners"
          ],
          [
            "Re",
            "Commercial Lease Renewal Terms for Suite 410"
          ]
        ],
        "paragraphs": [
          [
            "Dear Ms. Zhou, Thank you for being a valued tenant at 820 Market Street over the past five years. According to our leasing records, your current commercial agreement for Suite 410 is scheduled to ",
            {
              "blank": 139
            },
            " on January 31 of next year."
          ],
          [
            "Because Broadmoor Property Partners greatly values long-term tenants, we would like to offer Marlowe Interiors a three-year renewal at a ",
            {
              "blank": 140
            },
            " monthly rate of $4,850, which freezes your base rent for the first twenty-four months. In addition, renewing for a full three-year term qualifies your studio for a $6,000 tenant-improvement allowance toward flooring or lighting upgrades."
          ],
          [
            "To secure these renewal terms before we list the suite on the spring commercial market, please sign and return the enclosed letter of intent by November 15. If our office ",
            {
              "blank": 141
            },
            " your signed response by that date, we will prepare the formal lease addendum within five business days."
          ],
          [
            {
              "cohesion": "backward",
              "text": "We would also be glad to walk through Suite 410 with your interior design team next week to discuss how the $6,000 allowance could be applied to your showroom lighting."
            },
            " ",
            {
              "blank": 142
            },
            " ",
            {
              "cohesion": "forward",
              "text": "During that meeting, our building engineer can also answer any technical questions regarding electrical load capacity."
            }
          ]
        ],
        "genre": "letter"
      },
      "blanks": [
        {
          "id": "f03-q139",
          "family": "f03-p6-q139-vocab-verb-lease-expire",
          "number": 139,
          "skill": "part6.vocabulary.contract-verb-expire",
          "skillTag": "Contract Verb Collocation (agreement is scheduled to expire)",
          "jaSkillTag": "契約満了の動詞コロケーション (expire)",
          "evidence": "your current commercial agreement for Suite 410 is scheduled to ------- on January 31 of next year",
          "isInsertion": false,
          "correctKey": "C",
          "cohesionNote": "A commercial lease agreement reaching its end date on January 31 requires the contract verb \"expire\" (= come to the end of its valid term).",
          "jaCohesionNote": "賃貸借契約 (commercial agreement) が来年1月31日に「満了する・期限切れになる」ことを表す契約用語 expire が正解です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "resign",
              "explain": "Wrong: \"Resign\" means to voluntarily quit a job or position and takes a human subject, not a lease agreement.",
              "jaExplain": "誤り: resign（辞職する）は人が職を辞す動作であり、賃貸契約書を主語にできません。",
              "explainMarks": [
                [
                  "\"Resign\" means to voluntarily quit a job or position and takes a human subject",
                  "trap"
                ],
                [
                  "not a lease agreement",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "resign（辞職する）は人が職を辞す動作であり",
                  "trap"
                ],
                [
                  "賃貸契約書を主語にできません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "depart",
              "explain": "Wrong: \"Depart\" means to leave a physical place (such as a train or traveler), not a contract reaching its end date.",
              "jaExplain": "誤り: depart（出発する・立ち去る）は乗り物や人の移動に使い、契約満了の意味になりません。",
              "explainMarks": [
                [
                  "\"Depart\" means to leave a physical place",
                  "trap"
                ],
                [
                  "not a contract reaching its end date",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乗り物や人の移動に使い",
                  "trap"
                ],
                [
                  "契約満了の意味になりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "expire",
              "explain": "Correct: \"Expire\" (= reach the end of an official validity period) is the standard verb for leases, warranties, and memberships.",
              "jaExplain": "正解: 契約・保証・会員資格などが「期間満了する」を表す動詞 expire が文脈に完全一致します。",
              "explainMarks": [
                [
                  "\"Expire\" (= reach the end of an official validity period) is the standard verb for leases",
                  "answer"
                ],
                [
                  "and memberships",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "契約・保証・会員資格などが「期間満了する」を表す動詞 expire が文脈に完全一致します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "retire",
              "explain": "Wrong: \"Retire\" describes ending a career or withdrawing equipment from service, not a commercial lease ending on a scheduled date.",
              "jaExplain": "誤り: retire（退職する・設備を廃止する）は賃貸契約の満了日を表す動詞として不自然です。",
              "explainMarks": [
                [
                  "\"Retire\" describes ending a career or withdrawing equipment from service",
                  "trap"
                ],
                [
                  "not a commercial lease ending on a scheduled date",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "賃貸契約の満了日を表す動詞として不自然です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.context-vocabulary",
          "cohesionNoteMarks": [
            [
              "A commercial lease agreement reaching its end date on January 31 requires the contract verb \"expire\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "賃貸借契約 (commercial agreement) が来年1月31日に「満了する・期限切れになる」ことを表す契約用語 expire が正解です",
              "cue"
            ]
          ]
        },
        {
          "id": "f03-q140",
          "family": "f03-p6-q140-wordform-adj-favorable-rate",
          "number": 140,
          "skill": "part6.word-form.adjective-favorable-vs-favorite",
          "skillTag": "Confusable Adjective Pair (favorable vs. favorite)",
          "jaSkillTag": "語形の似た形容詞の使い分け (favorable と favorite)",
          "evidence": "offer Marlowe Interiors a three-year renewal at a ------- monthly rate of $4,850, which freezes your base rent",
          "isInsertion": false,
          "correctKey": "A",
          "cohesionNote": "Between article \"a\" and noun phrase \"monthly rate\", an adjective meaning advantageous or preferential is required: \"favorable\" (not \"favorite\", which expresses personal liking).",
          "jaCohesionNote": "冠詞 a と名詞句 monthly rate の間には、賃料据え置きという好条件を表す形容詞 favorable（有利な・好条件の）が入ります。個人的な好みを表す favorite との混同に注意します。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "favorable",
              "explain": "Correct: Adjective \"favorable\" (= advantageous or offering good terms) collocates idiomatically with \"rate\", \"terms\", and \"conditions\".",
              "jaExplain": "正解: 「有利な・好条件の月額賃料 (a favorable monthly rate)」を表す形容詞 favorable が正解です。",
              "explainMarks": [
                [
                  "Adjective \"favorable\" (= advantageous or offering good terms) collocates idiomatically with \"rate\"",
                  "answer"
                ],
                [
                  "and \"conditions\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「有利な・好条件の月額賃料 (a favorable monthly rate)」を表す形容詞 favorable が正解です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "favor",
              "explain": "Wrong: Noun or verb \"favor\" cannot modify \"monthly rate\" inside \"at a ------- monthly rate\".",
              "jaExplain": "誤り: 名詞・動詞の favor は monthly rate を修飾する形容詞として使えません。",
              "explainMarks": [
                [
                  "Noun or verb \"favor\" cannot modify \"monthly rate\" inside \"at a ------- monthly rate\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞・動詞の favor は monthly rate を修飾する形容詞として使えません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "favorably",
              "explain": "Wrong: Adverb \"favorably\" cannot directly modify the noun phrase \"monthly rate\" after article \"a\".",
              "jaExplain": "誤り: 副詞 favorably は名詞句 monthly rate を直接修飾できません。",
              "explainMarks": [
                [
                  "Adverb \"favorably\" cannot directly modify the noun phrase \"monthly rate\" after article \"a\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 favorably は名詞句 monthly rate を直接修飾できません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "favorite",
              "explain": "Wrong: \"Favorite\" means most liked personally (e.g., \"favorite cafe\"), not commercially advantageous lease pricing.",
              "jaExplain": "誤り: favorite（お気に入りの）は個人的な好みを表す語であり、好条件の商業賃料には使えません。",
              "explainMarks": [
                [
                  "\"Favorite\" means most liked personally",
                  "trap"
                ],
                [
                  "not commercially advantageous lease pricing",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "個人的な好みを表す語であり",
                  "trap"
                ],
                [
                  "好条件の商業賃料には使えません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Between article \"a\" and noun phrase \"monthly rate\"",
              "answer"
            ],
            [
              "an adjective meaning advantageous or preferential is required",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "冠詞 a と名詞句 monthly rate の間には",
              "answer"
            ],
            [
              "賃料据え置きという好条件を表す形容詞 favorable（有利な・好条件の）が入ります",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q141",
          "family": "f03-p6-q141-tense-conditional-if-receives",
          "number": 141,
          "skill": "part6.tense.first-conditional-present-simple",
          "skillTag": "First-Conditional Present Simple (If + Present, will + Verb)",
          "jaSkillTag": "未来の条件節における現在形 (If our office receives)",
          "evidence": "Date: October 9 ... return the enclosed letter of intent by November 15. If our office ------- your signed response by that date, we will prepare the formal lease addendum",
          "isInsertion": false,
          "correctKey": "B",
          "cohesionNote": "Dated October 9, the letter sets a real future deadline of November 15 paired with main-clause \"will prepare\"; English conditional \"If\"-clauses use simple present (\"receives\") rather than \"will receive\" to refer to future conditions.",
          "jaCohesionNote": "10月9日付の手紙で11月15日締切・主節 we will prepare という現実の未来条件を述べているため、条件を表す If 節の中では未来のことも現在形 receives で表します（will receive は不可）。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "will receive",
              "explain": "Wrong: Standard English does not use future \"will\" inside a conditional \"If\"-clause referring to a future trigger event.",
              "jaExplain": "誤り: 条件を表す If 節の中では、未来の出来事であっても助動詞 will を付けず現在形を使います。",
              "explainMarks": [
                [
                  "Standard English does not use future \"will\" inside a conditional \"If\"-clause referring to a future trigger event",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "条件を表す If 節の中では",
                  "trap"
                ],
                [
                  "未来の出来事であっても助動詞 will を付けず現在形を使います",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "receives",
              "explain": "Correct: Third-person singular present simple \"receives\" agrees with \"our office\" inside the first-conditional clause matching \"will prepare\".",
              "jaExplain": "正解: 主節 will prepare に対応する現実の未来条件節として、単数主語 our office に一致する現在形 receives が正解です。",
              "explainMarks": [
                [
                  "Third-person singular present simple \"receives\" agrees with \"our office\" inside the first-conditional clause matching \"will prepare\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "主節 will prepare に対応する現実の未来条件節として",
                  "cue"
                ],
                [
                  "単数主語 our office に一致する現在形 receives が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "received",
              "explain": "Wrong: Past simple \"received\" signals a counterfactual second conditional (\"would prepare\"), clashing with \"will prepare\" and the real upcoming November 15 deadline.",
              "jaExplain": "誤り: 過去形 received は仮定法過去（主節 would prepare）の語法になり、実際の11月15日締切と will prepare に矛盾します。",
              "explainMarks": [
                [
                  "Past simple \"received\" signals a counterfactual second conditional",
                  "trap"
                ],
                [
                  "clashing with \"will prepare\" and the real upcoming November 15 deadline",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去形 received は仮定法過去（主節 would prepare）の語法になり",
                  "trap"
                ],
                [
                  "実際の11月15日締切と will prepare に矛盾します",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "had received",
              "explain": "Wrong: Past perfect \"had received\" describes an unreal past condition before the October 9 letter date, clashing with future November 15.",
              "jaExplain": "誤り: 過去完了形 had received は過去の事実に反する仮定を表し、これから迎える11月15日の条件と時制が破綻します。",
              "explainMarks": [
                [
                  "Past perfect \"had received\" describes an unreal past condition before the October 9 letter date",
                  "trap"
                ],
                [
                  "clashing with future November 15",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去の事実に反する仮定を表し",
                  "trap"
                ],
                [
                  "これから迎える11月15日の条件と時制が破綻します",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.cross-sentence-tense",
          "cohesionNoteMarks": [
            [
              "Dated October 9",
              "answer"
            ],
            [
              "the letter sets a real future deadline of November 15 paired with main-clause \"will prepare\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "10月9日付の手紙で11月15日締切・主節 we will prepare という現実の未来条件を述べているため",
              "cue"
            ],
            [
              "条件を表す If 節の中では未来のことも現在形 receives で表します（will receive は不可）",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q142",
          "family": "f03-p6-q142-insertion-schedule-walkthrough-appointment",
          "number": 142,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: glad to walk through Suite 410 with your interior design team next week | Forward: During that meeting, our building engineer can also answer any technical questions",
          "isInsertion": true,
          "correctKey": "D",
          "cohesionNote": "Backward anchor = offer to walk through Suite 410 next week to discuss lighting upgrades; Forward anchor = \"During that meeting, our building engineer can also answer any technical questions\". Only Option D invites Ms. Zhou to call or e-mail to schedule that appointment.",
          "jaCohesionNote": "直前文の「来週の内覧・打ち合わせの提案」を受け、直後文の \"During that meeting\"（その打ち合わせの際）へ自然に接続する「都合のよい午後の予約方法の案内」を行う D が唯一の正解です。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "All utility invoices for Suite 410 are billed separately by the municipal power provider.",
              "explain": "Wrong: Utility billing details neither explain how to book the walkthrough nor supply a referent for \"During that meeting\".",
              "jaExplain": "誤り: 光熱費の別途請求に関する説明は来週の現地確認の調整に繋がらず、直後の During that meeting を受けられません。",
              "explainMarks": [
                [
                  "Utility billing details neither explain how to book the walkthrough nor supply a referent for \"During that meeting\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来週の現地確認の調整に繋がらず",
                  "trap"
                ],
                [
                  "直後の During that meeting を受けられません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Broadmoor Property Partners recently acquired two retail plazas on the west side of town.",
              "explain": "Wrong: Unrelated property acquisition news breaks the call to action and fails to anchor \"During that meeting\".",
              "jaExplain": "誤り: 他物件の買収ニュースは Suite 410 の内覧提案と無関係で、直後の「その打ち合わせ中に」と断絶します。",
              "explainMarks": [
                [
                  "Unrelated property acquisition news breaks the call to action and fails to anchor \"During that meeting\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の「その打ち合わせ中に」と断絶します",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Tenants who decide not to renew must remove all custom shelving prior to the final inspection.",
              "explain": "Wrong: Move-out obligations contradict the friendly walkthrough invitation and do not introduce \"that meeting\".",
              "jaExplain": "誤り: 退去時の原状回復義務の話は照明改装の相談提案と流れが合わず、打ち合わせ予約にも繋がりません。",
              "explainMarks": [
                [
                  "Move-out obligations contradict the friendly walkthrough invitation and do not introduce \"that meeting\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "照明改装の相談提案と流れが合わず",
                  "trap"
                ],
                [
                  "打ち合わせ予約にも繋がりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Simply call my office at 555-0194 or reply by e-mail to arrange a convenient afternoon appointment.",
              "explain": "Correct: Turns the walkthrough offer (backward) into a concrete booking step and directly anchors \"During that meeting\" (forward).",
              "jaExplain": "正解: 電話またはメールで都合のよい午後の面談予約を取るよう案内し、前文の現地確認提案と後文の During that meeting を完璧に繋ぎます。",
              "explainMarks": [
                [
                  "Turns the walkthrough offer (backward) into a concrete booking step and directly anchors \"During that meeting\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "メールで都合のよい午後の面談予約を取るよう案内し",
                  "answer"
                ],
                [
                  "前文の現地確認提案と後文の During that meeting を完璧に繋ぎます",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "offer to walk through Suite 410 next week to discuss lighting upgrades",
              "answer"
            ],
            [
              "\"During that meeting, our building engineer can also answer any technical questions\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直前文の「来週の内覧・打ち合わせの提案」を受け",
              "cue"
            ],
            [
              "直後文の \"During that meeting\"（その打ち合わせの際）へ自然に接続する「都合のよい午後の予約方法の案内」を行う D が唯一の正解です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f03-p6-04",
      "family": "f03-p6-04-press-release-chinook-vertical-greenhouse",
      "part": 6,
      "range": [
        143,
        146
      ],
      "doc": {
        "docType": "PRESS RELEASE",
        "title": "Chinook Agritech Opens Year-Round Vertical Greenhouse Complex",
        "meta": [
          [
            "For Immediate Release",
            "June 3"
          ],
          [
            "Organization",
            "Chinook Agritech Ltd."
          ],
          [
            "Location",
            "CALGARY"
          ]
        ],
        "paragraphs": [
          [
            "CALGARY - Chinook Agritech Ltd. announced today that it has opened its first commercial vertical greenhouse complex in southeastern Calgary, capable of harvesting more than 400 tons of leafy greens annually. ",
            {
              "blank": 143
            },
            " conventional open-field farms that depend heavily on seasonal rainfall and warm temperatures, the climate-controlled facility operates continuously through prairie winters while using ninety percent less irrigation water."
          ],
          [
            "Inside the six-story growing hall, automated nutrient sensors monitor each hydroponic tray around the clock and adjust LED lighting spectrums automatically. Because produce is harvested and chilled just miles from retail distribution hubs, regional supermarkets can stock fresher greens without ",
            {
              "blank": 144
            },
            " any long-distance refrigerated freight."
          ],
          [
            {
              "cohesion": "backward",
              "text": "Prairie Fresh Markets has already signed a multi-year supply contract to carry Chinook Agritech's hydroponic herbs and lettuce across its eighteen Alberta supermarkets starting next week."
            },
            " ",
            {
              "blank": 145
            },
            " ",
            {
              "cohesion": "forward",
              "text": "Combined, those four regional retail partnerships will absorb nearly eighty-five percent of the greenhouse's first-year output and fund construction of a second growing hall in Edmonton."
            }
          ],
          [
            "To prepare for the upcoming expansion, Chinook Agritech plans to hire thirty-five agricultural technicians and cold-chain logistics specialists over the next sixty days. Interested ",
            {
              "blank": 146
            },
            " may review complete job descriptions and submit online applications through the company's careers page."
          ]
        ],
        "genre": "press-release"
      },
      "blanks": [
        {
          "id": "f03-q143",
          "family": "f03-p6-q143-prep-contrast-unlike",
          "number": 143,
          "skill": "part6.connector.preposition-contrast-unlike",
          "skillTag": "Contrastive Preposition Before Modified Noun Phrase (Unlike)",
          "jaSkillTag": "関係詞節付き名詞句を取る対比前置詞 (Unlike)",
          "evidence": "------- conventional open-field farms that depend heavily on seasonal rainfall and warm temperatures, the climate-controlled facility operates continuously",
          "isInsertion": false,
          "correctKey": "A",
          "cohesionNote": "The opening phrase \"conventional open-field farms that depend heavily on seasonal rainfall and warm temperatures\" is a noun phrase modified by a relative clause (not an independent clause), contrasting one farm type directly against \"the climate-controlled facility\"; only preposition \"Unlike\" fits both syntax and comparison logic.",
          "jaCohesionNote": "空欄直後の conventional open-field farms that depend ... は関係代名詞節に修飾された「名詞句」であり、主節の the climate-controlled facility と対比しているため、「〜とは異なり」を表す前置詞 Unlike が唯一適切です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "Unlike",
              "explain": "Correct: Contrastive preposition \"Unlike\" governs the noun phrase \"conventional open-field farms that depend...\" to contrast them directly with the new climate-controlled facility.",
              "jaExplain": "正解: 名詞句を目的語に取り「従来の露地栽培農場とは異なり」と対比を作る前置詞 Unlike が構文・意味ともに正解です。",
              "explainMarks": [
                [
                  "Contrastive preposition \"Unlike\" governs the noun phrase \"conventional open-field farms that depend...\" to contrast them directly with the new climate-controlled facility",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞句を目的語に取り「従来の露地栽培農場とは異なり」と対比を作る前置詞 Unlike が構文・意味ともに正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Whereas",
              "explain": "Wrong: Subordinating conjunction \"Whereas\" requires a full clause with a main verb for \"conventional open-field farms\"; \"depend\" belongs only inside the relative clause \"that depend...\".",
              "jaExplain": "誤り: 接続詞 Whereas には主語に対する本動詞が必要ですが、depend は関係代名詞 that 節内の動詞であり、farms に対する本動詞が存在しないため非文になります。",
              "explainMarks": [
                [
                  "Subordinating conjunction \"Whereas\" requires a full clause with a main verb for \"conventional open-field farms\"",
                  "trap"
                ],
                [
                  "\"depend\" belongs only inside the relative clause \"that depend...\"",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "depend は関係代名詞 that 節内の動詞であり",
                  "trap"
                ],
                [
                  "farms に対する本動詞が存在しないため非文になります",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Instead",
              "explain": "Wrong: Adverb \"Instead\" cannot govern a noun phrase without \"of\" and denotes substitution rather than direct comparison between two facility types.",
              "jaExplain": "誤り: 副詞 Instead は of なしで名詞句を続けられず、2種類の農法の対比も表せません。",
              "explainMarks": [
                [
                  "Adverb \"Instead\" cannot govern a noun phrase",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "副詞 Instead は of なしで名詞句を続けられず",
                  "trap"
                ],
                [
                  "2種類の農法の対比も表せません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Despite",
              "explain": "Wrong: Concessive preposition \"Despite\" (= even though X exists/occurs) does not compare two distinct entities (\"conventional farms\" vs. \"the climate-controlled facility\").",
              "jaExplain": "誤り: 譲歩の Despite（〜にもかかわらず）では「従来の農場にもかかわらず最新施設が稼働する」となり、2者を対比する意味が通りません。",
              "explainMarks": [
                [
                  "Concessive preposition \"Despite\" (= even though X exists/occurs) does not compare two distinct entities",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「従来の農場にもかかわらず最新施設が稼働する」となり",
                  "trap"
                ],
                [
                  "2者を対比する意味が通りません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.discourse-cohesion",
          "cohesionNoteMarks": [
            [
              "The opening phrase \"conventional open-field farms that depend heavily on seasonal rainfall and warm temperatures\" is a noun phrase modified by a relative clause",
              "answer"
            ],
            [
              "contrasting one farm type directly against \"the climate-controlled facility\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "関係代名詞節に修飾された「名詞句」であり",
              "answer"
            ],
            [
              "主節の the climate-controlled facility と対比しているため",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q144",
          "family": "f03-p6-q144-wordform-gerund-without-arranging",
          "number": 144,
          "skill": "part6.word-form.gerund-after-preposition",
          "skillTag": "Gerund Taking Direct Object After Preposition (without arranging)",
          "jaSkillTag": "前置詞の後ろで目的語を取る動名詞 (without arranging)",
          "evidence": "regional supermarkets can stock fresher greens without ------- any long-distance refrigerated freight",
          "isInsertion": false,
          "correctKey": "D",
          "cohesionNote": "Preposition \"without\" followed by direct object \"any long-distance refrigerated freight\" requires active gerund \"arranging\" (the determiner \"any\" rules out participial adjective \"arranged\").",
          "jaCohesionNote": "前置詞 without の直後に目的語 any long-distance refrigerated freight が続いているため、動詞の働きを保ちつつ名詞化できる動名詞 arranging が必須です。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "arrange",
              "explain": "Wrong: Base verb \"arrange\" cannot serve as the object of preposition \"without\".",
              "jaExplain": "誤り: 動詞原形 arrange は前置詞 without の直後に置けません。",
              "explainMarks": [
                [
                  "Base verb \"arrange\" cannot serve as the object of preposition \"without\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前置詞 without の直後に置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "arranged",
              "explain": "Wrong: Past verb or past participle \"arranged\" cannot follow preposition \"without\" or sit before determiner \"any\".",
              "jaExplain": "誤り: 過去形・過去分詞の arranged は前置詞 without の目的語になれず、限定詞 any の前にも置けません。",
              "explainMarks": [
                [
                  "Past verb or past participle \"arranged\" cannot follow preposition \"without\" or sit before determiner \"any\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前置詞 without の目的語になれず",
                  "trap"
                ],
                [
                  "限定詞 any の前にも置けません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "arrangement",
              "explain": "Wrong: Noun \"arrangement\" cannot govern the direct object \"any long-distance refrigerated freight\" without a connecting preposition such as \"of\".",
              "jaExplain": "誤り: 名詞 arrangement は of なしに後ろの名詞句 any long-distance refrigerated freight を直接目的語に取れません。",
              "explainMarks": [
                [
                  "Noun \"arrangement\" cannot govern the direct object \"any long-distance refrigerated freight\" without a connecting preposition such as \"of\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名詞 arrangement は of なしに後ろの名詞句 any long-distance refrigerated freight を直接目的語に取れません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "arranging",
              "explain": "Correct: Gerund \"arranging\" acts as the object of \"without\" while governing the direct object \"any long-distance refrigerated freight\".",
              "jaExplain": "正解: 前置詞 without の目的語になりつつ直後の名詞句を目的語に取れる動名詞 arranging が正解です。",
              "explainMarks": [
                [
                  "Gerund \"arranging\" acts as the object of \"without\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前置詞 without の目的語になりつつ直後の名詞句を目的語に取れる動名詞 arranging が正解です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p6.word-form-grammar",
          "cohesionNoteMarks": [
            [
              "Preposition \"without\" followed by direct object \"any long-distance refrigerated freight\" requires active gerund \"arranging\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "前置詞 without の直後に目的語 any long-distance refrigerated freight が続いているため",
              "cue"
            ],
            [
              "動詞の働きを保ちつつ名詞化できる動名詞 arranging が必須です",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q145",
          "family": "f03-p6-q145-insertion-three-chains-four-partnerships",
          "number": 145,
          "skill": "part6.sentence-insertion.bidirectional",
          "skillTag": "Bidirectional Sentence Insertion",
          "jaSkillTag": "前後文の結束による一文挿入",
          "evidence": "Backward: Prairie Fresh Markets has already signed a multi-year supply contract | Forward: Combined, those four regional retail partnerships will absorb nearly eighty-five percent of the greenhouse's first-year output",
          "isInsertion": true,
          "correctKey": "B",
          "cohesionNote": "Backward anchor = 1 signed retail contract (\"Prairie Fresh Markets\"); Forward anchor = \"Combined, those four regional retail partnerships...\". Only Option B introduces 3 additional grocery chains (1 + 3 = 4) with finalized purchasing agreements, making both \"Combined\" and \"those four regional retail partnerships\" coherent.",
          "jaCohesionNote": "直前文で言及された小売チェーンは Prairie Fresh Markets の1社のみですが、直後文が \"Combined, those four regional retail partnerships\"（これら4つの地域小売パートナーシップを合わせると）と受けているため、残り3社の独立系スーパーとの購買契約を補う B のみが数と意味の両面で完全に繋がります。",
          "remedialLessonId": "r6-bidirectional-insertion",
          "options": [
            {
              "key": "A",
              "text": "Retail prices for imported winter tomatoes rose sharply across western provinces last February.",
              "explain": "Wrong: General tomato price trends add no retail supply contracts and leave \"those four regional retail partnerships\" with only one partner mentioned.",
              "jaExplain": "誤り: 輸入トマトの相場高騰は小売契約の追加になっておらず、直後の「これら4つの地域小売パートナーシップ」の数が合いません。",
              "explainMarks": [
                [
                  "General tomato price trends add no retail supply contracts and leave \"those four regional retail partnerships\" with only one partner mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "輸入トマトの相場高騰は小売契約の追加になっておらず",
                  "trap"
                ],
                [
                  "直後の「これら4つの地域小売パートナーシップ」の数が合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Three independent grocery chains in Saskatchewan and British Columbia have also finalized weekly purchasing agreements for the upcoming harvest cycle.",
              "explain": "Correct: Adds three grocery chains with purchasing agreements to Prairie Fresh Markets (backward), completing the exact total referenced by \"Combined, those four regional retail partnerships\" (forward).",
              "jaExplain": "正解: 前文の1社（Prairie Fresh Markets）に加えて他3社のスーパーチェーンの購買契約を明示することで、後文の「これら4つの地域小売パートナーシップを合わせると」と数値・論理ともに完璧に一致します。",
              "explainMarks": [
                [
                  "Adds three grocery chains with purchasing agreements to Prairie Fresh Markets",
                  "answer"
                ],
                [
                  "completing the exact total referenced by \"Combined, those four regional retail partnerships\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "後文の「これら4つの地域小売パートナーシップを合わせると」と数値・論理ともに完璧に一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Chinook Agritech originally began twelve years ago as a university soil-chemistry research spin-off.",
              "explain": "Wrong: Founding history breaks commercial sales continuity and fails to supply the missing three retail partnerships.",
              "jaExplain": "誤り: 創業時の大学発研究の経歴は販売契約の流れと無関係で、直後の4社のパートナーシップを受けられません。",
              "explainMarks": [
                [
                  "Founding history breaks commercial sales continuity and fails to supply the missing three retail partnerships",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直後の4社のパートナーシップを受けられません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Routine electrical inspections of the facility's backup solar inverters are scheduled twice a year.",
              "explain": "Wrong: Equipment maintenance schedules neither follow from Prairie Fresh Markets' supply contract nor account for \"those four regional retail partnerships\".",
              "jaExplain": "誤り: 予備の太陽光発電インバーターの定期点検の話は小売契約とも、後文の4社による初年度生産量の引き受けとも無関係です。",
              "explainMarks": [
                [
                  "Equipment maintenance schedules neither follow from Prairie Fresh Markets' supply contract nor account for \"those four regional retail partnerships\"",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "後文の4社による初年度生産量の引き受けとも無関係です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.sentence-insertion",
          "cohesionNoteMarks": [
            [
              "1 signed retail contract",
              "answer"
            ],
            [
              "\"Combined, those four regional retail partnerships...\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "直後文が \"Combined, those four regional retail partnerships\"（これら4つの地域小売パートナーシップを合わせると）と受けているため",
              "cue"
            ],
            [
              "残り3社の独立系スーパーとの購買契約を補う B のみが数と意味の両面で完全に繋がります",
              "answer"
            ]
          ]
        },
        {
          "id": "f03-q146",
          "family": "f03-p6-q146-vocab-noun-interested-candidates",
          "number": 146,
          "skill": "part6.vocabulary.hr-noun-candidates",
          "skillTag": "Recruitment Noun Collocation (Interested candidates)",
          "jaSkillTag": "採用案内文脈の人物名詞 (Interested candidates)",
          "evidence": "plans to hire thirty-five agricultural technicians ... Interested ------- may review complete job descriptions and submit online applications through the company's careers page",
          "isInsertion": false,
          "correctKey": "C",
          "cohesionNote": "The previous sentence announces hiring thirty-five technicians and specialists, and the target sentence directs readers to \"job descriptions\" and \"online applications through the company's careers page\", identifying \"candidates\" (= job applicants).",
          "jaCohesionNote": "前文の35名新規採用と、同文内の求人要項 (job descriptions)・オンライン応募 (online applications)・採用ページ (careers page) から、「応募希望者・候補者 (Interested candidates)」が確定します。",
          "remedialLessonId": "r6-tense-lexical-flow",
          "options": [
            {
              "key": "A",
              "text": "shoppers",
              "explain": "Wrong: \"Shoppers\" refers to retail customers buying groceries, not professionals applying on a corporate careers page.",
              "jaExplain": "誤り: shoppers（買い物客）はスーパーの利用客であり、企業の採用ページから応募する対象ではありません。",
              "explainMarks": [
                [
                  "\"Shoppers\" refers to retail customers buying groceries",
                  "trap"
                ],
                [
                  "not professionals applying on a corporate careers page",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "shoppers（買い物客）はスーパーの利用客であり",
                  "trap"
                ],
                [
                  "企業の採用ページから応募する対象ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "suppliers",
              "explain": "Wrong: \"Suppliers\" are external vendors providing goods, not individuals submitting job applications for staff roles.",
              "jaExplain": "誤り: suppliers（納入業者）は資材を供給する取引先であり、求人応募者ではありません。",
              "explainMarks": [
                [
                  "\"Suppliers\" are external vendors providing goods",
                  "trap"
                ],
                [
                  "not individuals submitting job applications for staff roles",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "suppliers（納入業者）は資材を供給する取引先であり",
                  "trap"
                ],
                [
                  "求人応募者ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "candidates",
              "explain": "Correct: \"Interested candidates\" (= prospective job applicants) is the standard recruitment collocation paired with \"job descriptions\" and \"careers page\".",
              "jaExplain": "正解: 求人・採用文脈で「応募希望者・候補者」を指す定番表現 Interested candidates が完全一致します。",
              "explainMarks": [
                [
                  "\"Interested candidates\" (= prospective job applicants) is the standard recruitment collocation paired with \"job descriptions\" and \"careers page\"",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "求人・採用文脈で「応募希望者・候補者」を指す定番表現 Interested candidates が完全一致します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "inspectors",
              "explain": "Wrong: \"Inspectors\" are compliance officials conducting audits, not prospective hires applying for technician and logistics openings.",
              "jaExplain": "誤り: inspectors（検査官）は監査を行う立場であり、技術職・物流職の求人応募者を表せません。",
              "explainMarks": [
                [
                  "\"Inspectors\" are compliance officials conducting audits",
                  "trap"
                ],
                [
                  "not prospective hires applying for technician and logistics openings",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "inspectors（検査官）は監査を行う立場であり",
                  "trap"
                ],
                [
                  "技術職・物流職の求人応募者を表せません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p6.context-vocabulary",
          "cohesionNoteMarks": [
            [
              "The previous sentence announces hiring thirty-five technicians and specialists",
              "answer"
            ],
            [
              "the target sentence directs readers to \"job descriptions\" and \"online applications through the company's careers page\"",
              "answer"
            ]
          ],
          "jaCohesionNoteMarks": [
            [
              "同文内の求人要項 (job descriptions)・オンライン応募 (online applications)・採用ページ (careers page) から",
              "answer"
            ],
            [
              "「応募希望者・候補者 (Interested candidates)」が確定します",
              "answer"
            ]
          ]
        }
      ]
    }
  ],
  "part7": [
    {
      "id": "f03-p7-s01",
      "part": 7,
      "family": "f03-p7-set-weybosset-garage-sealing",
      "setType": "single",
      "range": [
        147,
        148
      ],
      "docs": [
        {
          "id": "f03-p7-s01-doc",
          "tabLabel": "Facility Notice",
          "genre": "notice",
          "badge": "PARKING FACILITY NOTICE",
          "title": "Temporary Closure of Upper Parking Decks (Levels 4 and 5)",
          "meta": [
            [
              "Facility",
              "Weybosset Municipal Parking Deck, Providence"
            ],
            [
              "Work Window",
              "Thursday, May 7, 6:00 P.M. through Sunday, May 10, 8:00 P.M."
            ],
            [
              "Affected Areas",
              "Levels 4 and 5 (including Roof Ramp)"
            ]
          ],
          "paragraphs": [
            "Crews from Providence Municipal Transit & Parking will apply waterproof epoxy sealant to the concrete decks on Levels 4 and 5 starting Thursday evening, May 7. All vehicles parked on those two upper levels must be moved by 6:00 P.M. on May 7; any vehicles remaining after 6:30 P.M. will be towed to the Canal Street Impound Lot at the owner's expense.",
            "Levels 1 through 3 will remain open throughout the weekend, including all ground-level accessible stalls and electric-vehicle charging stations. Monthly pass holders who cannot find an open stall on Friday, May 8, may display their green hanging tag to park at no extra charge in the Exchange Plaza Open Lot two blocks east."
          ],
          "footerNote": "Regular access to Levels 4 and 5 will resume at 8:00 P.M. on Sunday, May 10. For towing inquiries, call Facility Operations at (401) 555-0148."
        }
      ],
      "questions": [
        {
          "id": "f03-q147",
          "family": "f03-q147-garage-notice-purpose",
          "number": 147,
          "docIndex": 0,
          "prompt": "What is the main purpose of the notice?",
          "skill": "p7.purpose-scanning",
          "skillTag": "Notice Main Purpose",
          "jaSkillTag": "お知らせの主目的把握",
          "evidence": [
            "Temporary Closure of Upper Parking Decks (Levels 4 and 5)",
            "apply waterproof epoxy sealant to the concrete decks on Levels 4 and 5 starting Thursday evening, May 7"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "To announce a permanent fee increase for monthly parking pass holders",
              "explain": "Wrong: No fee increase is mentioned; monthly pass holders are offered overflow parking in the Exchange Plaza Open Lot at no extra charge on Friday.",
              "jaExplain": "誤り: 月極駐車パスの料金値上げは記載されておらず、金曜日に満車の場合は Exchange Plaza Open Lot を追加料金なしで利用できると案内されています。",
              "explainMarks": [
                [
                  "No fee increase is mentioned",
                  "trap"
                ],
                [
                  "monthly pass holders are offered overflow parking in the Exchange Plaza Open Lot at no extra charge on Friday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月極駐車パスの料金値上げは記載されておらず",
                  "trap"
                ],
                [
                  "金曜日に満車の場合は Exchange Plaza Open Lot を追加料金なしで利用できると案内されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To inform drivers that the entire parking deck will be closed until Sunday night",
              "explain": "Wrong: Paragraph 2 explicitly states that Levels 1 through 3 will remain open throughout the weekend; only Levels 4 and 5 are closed.",
              "jaExplain": "誤り: 1階〜3階は週末も通常どおり利用可能と明記されており、閉鎖されるのは4階と5階のみです。",
              "explainMarks": [
                [
                  "Paragraph 2 explicitly states that Levels 1 through 3 will remain open throughout the weekend",
                  "trap"
                ],
                [
                  "only Levels 4 and 5 are closed",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1階〜3階は週末も通常どおり利用可能と明記されており",
                  "trap"
                ],
                [
                  "閉鎖されるのは4階と5階のみです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To alert drivers to a temporary maintenance closure of the upper parking levels",
              "explain": "Correct: Summarizes the May 7-10 closure of Levels 4 and 5 so crews can apply waterproof epoxy sealant to the concrete decks.",
              "jaExplain": "正解: 防水エポキシ系シーラント施工のため、5月7日〜10日に4階・5階を一時閉鎖することをドライバーへ周知する掲示です。",
              "explainMarks": [
                [
                  "Summarizes the May 7-10 closure of Levels 4 and 5 so crews can apply waterproof epoxy sealant to the concrete decks",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "防水エポキシ系シーラント施工のため",
                  "answer"
                ],
                [
                  "5月7日〜10日に4階・5階を一時閉鎖することをドライバーへ周知する掲示です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To relocate electric-vehicle charging stations to the Exchange Plaza Open Lot",
              "explain": "Wrong: Paragraph 2 confirms that all ground-level accessible stalls and electric-vehicle charging stations on Levels 1 through 3 will stay open.",
              "jaExplain": "誤り: EV充電ステーションは1階〜3階でそのまま利用可能であり、移転の記載はありません。",
              "explainMarks": [
                [
                  "Paragraph 2 confirms that all ground-level accessible stalls and electric-vehicle charging stations on Levels 1 through 3 will stay open",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "EV充電ステーションは1階〜3階でそのまま利用可能であり",
                  "trap"
                ],
                [
                  "移転の記載はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.main-purpose-audience"
        },
        {
          "id": "f03-q148",
          "family": "f03-q148-garage-towing-rule",
          "number": 148,
          "docIndex": 0,
          "prompt": "What will happen to a vehicle still parked on Level 4 at 7:00 P.M. on May 7?",
          "skill": "p7.procedural-detail",
          "skillTag": "Enforcement Rule Detail",
          "jaSkillTag": "規則・罰則の詳細確認",
          "evidence": [
            "any vehicles remaining after 6:30 P.M. will be towed to the Canal Street Impound Lot at the owner's expense."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "It will be towed off-site at the vehicle owner's expense.",
              "explain": "Correct: 7:00 P.M. is after the 6:30 P.M. deadline, when remaining vehicles will be towed to the Canal Street Impound Lot at the owner's expense.",
              "jaExplain": "正解: 7:00 P.M. は 6:30 P.M. を過ぎているため、所有者負担で Canal Street Impound Lot へレッカー移動されます。",
              "explainMarks": [
                [
                  "7:00 P.M. is after the 6:30 P.M. deadline",
                  "cue"
                ],
                [
                  "remaining vehicles will be towed to the Canal Street Impound Lot at the owner's expense",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  " 6:30 P.M. を過ぎているため",
                  "answer"
                ],
                [
                  "所有者負担で Canal Street Impound Lot へレッカー移動されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Facility staff will move it down to an open space on Level 2.",
              "explain": "Wrong: Staff will not relocate cars to lower decks; unmoved vehicles are towed to the Canal Street Impound Lot.",
              "jaExplain": "誤り: 施設スタッフが2階へ移動してくれるのではなく、外部の保管所へレッカー移動されます。",
              "explainMarks": [
                [
                  "Staff will not relocate cars to lower decks",
                  "trap"
                ],
                [
                  "unmoved vehicles are towed to the Canal Street Impound Lot",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "施設スタッフが2階へ移動してくれるのではなく",
                  "trap"
                ],
                [
                  "外部の保管所へレッカー移動されます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It will stay locked on Level 4 until access resumes on May 10.",
              "explain": "Wrong: Vehicles left past 6:30 P.M. are removed by tow truck rather than held inside the closed upper deck.",
              "jaExplain": "誤り: 5月10日まで4階に閉じ込められるのではなく、6:30 P.M. 以降はレッカー撤去されます。",
              "explainMarks": [
                [
                  "Vehicles left past 6:30 P.M. are removed by tow truck",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5月10日まで4階に閉じ込められるのではなく",
                  "trap"
                ],
                [
                  "6:30 P.M. 以降はレッカー撤去されます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its owner's green hanging pass will be suspended for the weekend.",
              "explain": "Wrong: No suspension of monthly hanging tags is mentioned; the penalty is towing to the impound lot at the owner's expense.",
              "jaExplain": "誤り: 緑色の月極パス停止に関する記述はなく、違反時の措置は所有者負担でのレッカー移動です。",
              "explainMarks": [
                [
                  "No suspension of monthly hanging tags is mentioned",
                  "trap"
                ],
                [
                  "the penalty is towing to the impound lot at the owner's expense",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "緑色の月極パス停止に関する記述はなく",
                  "trap"
                ],
                [
                  "違反時の措置は所有者負担でのレッカー移動です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next"
        }
      ]
    },
    {
      "id": "f03-p7-s02",
      "part": 7,
      "family": "f03-p7-set-riverstone-ceramics-flyer",
      "setType": "single",
      "range": [
        149,
        150
      ],
      "docs": [
        {
          "id": "f03-p7-s02-doc",
          "tabLabel": "Event Flyer",
          "genre": "ad",
          "badge": "WEEKEND STUDIO EVENT · FREE ADMISSION",
          "title": "Riverstone Community Ceramics - Autumn Studio Market",
          "subtitle": "Handcrafted Stoneware, Live Wheel Demonstrations & Introductory Trial Classes",
          "paragraphs": [
            "Browse handcrafted tableware, tea bowls, and planters created by twenty-four resident potters at our annual Autumn Studio Market on Saturday, October 17, from 10:00 A.M. to 5:00 P.M. General admission to the gallery floor and courtyard kiln tour is free, and shoppers who bring reusable tote bags receive 10 percent off any stoneware purchase over $60."
          ],
          "bullets": [
            "Live Glaze & Wheel Demonstrations: 11:00 A.M. and 2:00 P.M. in the South Kiln Yard (no registration needed).",
            "45-Minute Beginner Wheel Trials: $25 per participant, covering clay, apron rental, and kiln firing of one finished bowl; limited to twelve spots per session and must be reserved online by October 14.",
            "Early-Bird Member Preview: Annual studio members receive early shopping access from 9:00 A.M. to 10:00 A.M. by presenting their digital membership card at the Riverview Alley entrance."
          ],
          "footerNote": "Located at 312 Foundry Lane, Asheville. Finished bowls from trial classes will be ready for in-person pickup three weeks after the event; shipping is not available."
        }
      ],
      "questions": [
        {
          "id": "f03-q149",
          "family": "f03-q149-riverstone-trial-requirement",
          "number": 149,
          "docIndex": 0,
          "prompt": "What must participants do to join a beginner wheel-throwing trial session?",
          "skill": "p7.condition-exception",
          "skillTag": "Event Registration Condition",
          "jaSkillTag": "体験講座の参加条件確認",
          "evidence": [
            "limited to twelve spots per session and must be reserved online by October 14."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Bring their own work apron and stoneware clay",
              "explain": "Wrong: Bullet 2 explicitly states that the $25 participation fee already covers clay, apron rental, and kiln firing.",
              "jaExplain": "誤り: 箇条書き2で25ドルの参加費に粘土・エプロン貸出・窯での焼成費が含まれると明記されています。",
              "explainMarks": [
                [
                  "Bullet 2 explicitly states that the $25 participation fee already covers clay",
                  "trap"
                ],
                [
                  "apron rental",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "箇条書き2で25ドルの参加費に粘土・エプロン貸出・窯での焼成費が含まれると明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Present a digital annual membership card at Riverview Alley",
              "explain": "Wrong: Presenting a digital membership card at Riverview Alley applies to the 9:00 A.M. to 10:00 A.M. early-bird shopping preview, not beginner trial sessions.",
              "jaExplain": "誤り: Riverview Alley 入口でのデジタル会員証提示は、年間会員向け先行ショッピング（9:00〜10:00 A.M.）の条件です。",
              "explainMarks": [
                [
                  "Presenting a digital membership card at Riverview Alley applies to the 9:00 A.M. to 10:00 A.M. early-bird shopping preview",
                  "trap"
                ],
                [
                  "not beginner trial sessions",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Riverview Alley 入口でのデジタル会員証提示は",
                  "trap"
                ],
                [
                  "年間会員向け先行ショッピング（9:00〜10:00 A.M.）の条件です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Provide a mailing address so their finished bowl can be shipped",
              "explain": "Wrong: The footer states that finished bowls must be picked up in person three weeks later and that shipping is not available.",
              "jaExplain": "誤り: 注記に、完成したボウルは3週間後にリバーストーン地域陶芸スタジオでの直接受け取りとなり、配送は不可と明記されています。",
              "explainMarks": [
                [
                  "The footer states that finished bowls must be picked up in person three weeks later and that shipping is not available",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "完成したボウルは3週間後にリバーストーン地域陶芸スタジオでの直接受け取りとなり",
                  "trap"
                ],
                [
                  "配送は不可と明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Reserve a spot online on or before October 14",
              "explain": "Correct: Directly paraphrases Bullet 2, which states trial sessions are limited to twelve spots and 'must be reserved online by October 14'.",
              "jaExplain": "正解: 初心者向けろくろ体験は1回12名限定で、10月14日までにオンライン予約が必要と明記されています。",
              "explainMarks": [
                [
                  "Directly paraphrases Bullet 2",
                  "cue"
                ],
                [
                  "states trial sessions are limited to twelve spots and 'must be reserved online by October 14'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10月14日までにオンライン予約が必要と明記されています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next"
        },
        {
          "id": "f03-q150",
          "family": "f03-q150-riverstone-discount-rule",
          "number": 150,
          "docIndex": 0,
          "prompt": "How can a shopper qualify for a 10 percent discount at the market?",
          "skill": "p7.paraphrase-condition",
          "skillTag": "Discount Eligibility Paraphrase",
          "jaSkillTag": "割引適用条件の言い換え把握",
          "evidence": [
            "shoppers who bring reusable tote bags receive 10 percent off any stoneware purchase over $60."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "By attending both demonstrations in the South Kiln Yard",
              "explain": "Wrong: The 11:00 A.M. and 2:00 P.M. glaze and wheel demonstrations are free walk-in events with no discount attached.",
              "jaExplain": "誤り: 11:00 A.M. と 2:00 P.M. の実演見学は予約不要の無料企画であり、割引特典はありません。",
              "explainMarks": [
                [
                  "The 11:00 A.M. and 2:00 P.M. glaze and wheel demonstrations are free walk-in events with no discount attached",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予約不要の無料企画であり",
                  "trap"
                ],
                [
                  "割引特典はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By bringing a reusable bag and spending more than $60 on stoneware",
              "explain": "Correct: Matches both stated conditions in paragraph 1: bringing reusable tote bags and making a stoneware purchase over $60.",
              "jaExplain": "正解: 再利用可能なトートバッグを持参し、60ドル超のストーンウェア（陶器）を購入することで10%割引が適用されます。",
              "explainMarks": [
                [
                  "both stated conditions in paragraph 1",
                  "cue"
                ],
                [
                  "bringing reusable tote bags and making a stoneware purchase over $60",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "再利用可能なトートバッグを持参し",
                  "answer"
                ],
                [
                  "60ドル超のストーンウェア（陶器）を購入することで10%割引が適用されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By arriving between 9:00 A.M. and 10:00 A.M. with a membership card",
              "explain": "Wrong: Annual members receive early shopping access during that hour, not a 10 percent purchase discount.",
              "jaExplain": "誤り: 9:00〜10:00 A.M. の会員特典は先行入場であり、10%割引の条件ではありません。",
              "explainMarks": [
                [
                  "Annual members receive early shopping access during that hour",
                  "trap"
                ],
                [
                  "not a 10 percent purchase discount",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9:00〜10:00 A.M. の会員特典は先行入場であり",
                  "trap"
                ],
                [
                  "10%割引の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By signing up for a $25 trial class at the gallery desk on October 17",
              "explain": "Wrong: Trial classes must be booked online by October 14 and do not provide a stoneware discount.",
              "jaExplain": "誤り: 体験クラスは10月14日までの事前オンライン予約制で、割引条件とも無関係です。",
              "explainMarks": [
                [
                  "Trial classes must be booked online by October 14 and do not provide a stoneware discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "割引条件とも無関係です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        }
      ]
    },
    {
      "id": "f03-p7-s03",
      "part": 7,
      "family": "f03-p7-set-waverly-linen-order-email",
      "setType": "single",
      "range": [
        151,
        152
      ],
      "docs": [
        {
          "id": "f03-p7-s03-doc",
          "tabLabel": "Order Confirmation",
          "genre": "email",
          "badge": "ORDER CONFIRMATION E-MAIL",
          "title": "Order #WHL-8831 Confirmed - Split Shipment Notice",
          "meta": [
            [
              "To",
              "Diego Herrera <d.herrera@palmettoinn.example>"
            ],
            [
              "From",
              "Orders Desk, Waverly Hospitality Linens"
            ],
            [
              "Date",
              "March 11"
            ],
            [
              "Subject",
              "Order #WHL-8831 Confirmed - Split Shipment Notice"
            ]
          ],
          "paragraphs": [
            "Dear Mr. Herrera,",
            "Thank you for placing Order #WHL-8831 for Palmetto Boutique Inn. Your 80 sets of ivory sateen duvet covers and 120 waffle-weave bath towels are packed and scheduled to leave our Charleston distribution center tomorrow, March 12, via Coastal Freight Ground, arriving within three business days.",
            "However, the 40 sage-green linen table runners included on the same purchase order are currently awaiting dye-lot inspection at our weaving mill. Rather than delaying your entire delivery, we have split the order and will dispatch the table runners separately on March 19 at no additional freight charge. Your corporate account will only be billed for each item on the date it actually ships.",
            "If you prefer to substitute our in-stock sandstone-gray runners so that all items ship together tomorrow, please reply to this message before 3:00 P.M. today.",
            "Best regards, Lauren Mitchell, Customer Fulfillment Specialist"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q151",
          "family": "f03-q151-linen-split-shipment-reason",
          "number": 151,
          "docIndex": 0,
          "prompt": "Why will Order #WHL-8831 be sent in two separate shipments?",
          "skill": "p7.cause-detail",
          "skillTag": "Order Split Cause",
          "jaSkillTag": "分割発送の理由把握",
          "evidence": [
            "the 40 sage-green linen table runners included on the same purchase order are currently awaiting dye-lot inspection at our weaving mill"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "One ordered product is still awaiting quality inspection at the mill.",
              "explain": "Correct: Paragraph 2 explains that the 40 sage-green linen table runners are awaiting dye-lot inspection at the weaving mill, so Waverly split the order to avoid delaying the ready items.",
              "jaExplain": "正解: セージグリーンのテーブルランナー40点が織物工場で染色ロット検査待ちのため、他の在庫品を遅らせないよう分割発送されます。",
              "explainMarks": [
                [
                  "Paragraph 2 explains that the 40 sage-green linen table runners are awaiting dye-lot inspection at the weaving mill",
                  "cue"
                ],
                [
                  "Waverly split the order to avoid delaying the ready items",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "セージグリーンのテーブルランナー40点が織物工場で染色ロット検査待ちのため",
                  "answer"
                ],
                [
                  "他の在庫品を遅らせないよう分割発送されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Coastal Freight Ground restricts the weight of individual hotel shipments.",
              "explain": "Wrong: No carrier weight restriction is mentioned; the split is strictly caused by the pending dye-lot inspection.",
              "jaExplain": "誤り: 運送業者の重量制限は記載されておらず、分割の理由はテーブルランナーの検査待ちです。",
              "explainMarks": [
                [
                  "No carrier weight restriction is mentioned",
                  "trap"
                ],
                [
                  "the split is strictly caused by the pending dye-lot inspection",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運送業者の重量制限は記載されておらず",
                  "trap"
                ],
                [
                  "分割の理由はテーブルランナーの検査待ちです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Palmetto Boutique Inn asked to receive its bath towels ahead of schedule.",
              "explain": "Wrong: Waverly initiated the split to avoid holding up the already packed duvet covers and bath towels, not in response to an early-delivery request.",
              "jaExplain": "誤り: ホテル側からの前倒し要望ではなく、出荷元が全体の遅延を避けるため自主的に分割発送を手配しています。",
              "explainMarks": [
                [
                  "Waverly initiated the split to avoid holding up the already packed duvet covers and bath towels",
                  "trap"
                ],
                [
                  "not in response to an early-delivery request",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホテル側からの前倒し要望ではなく",
                  "trap"
                ],
                [
                  "出荷元が全体の遅延を避けるため",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The ivory duvet covers are being shipped from a different distribution center.",
              "explain": "Wrong: Paragraph 1 states both the duvet covers and bath towels are packed at the Charleston distribution center for dispatch on March 12.",
              "jaExplain": "誤り: 掛け布団カバーとバスタオルはどちらもチャールストン配送センターで梱包済みです。",
              "explainMarks": [
                [
                  "Paragraph 1 states both the duvet covers and bath towels are packed at the Charleston distribution center for dispatch on March 12",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "どちらもチャールストン配送センターで梱包済みです",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q152",
          "family": "f03-q152-linen-billing-policy",
          "number": 152,
          "docIndex": 0,
          "prompt": "What is stated about payment for the sage-green table runners?",
          "skill": "p7.paraphrase-detail",
          "skillTag": "Billing Terms Paraphrase",
          "jaSkillTag": "請求条件の言い換え確認",
          "evidence": [
            "will dispatch the table runners separately on March 19 at no additional freight charge. Your corporate account will only be billed for each item on the date it actually ships."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "They carry an extra freight fee because they will ship separately.",
              "explain": "Wrong: Paragraph 2 explicitly guarantees that the runners will be dispatched on March 19 'at no additional freight charge'.",
              "jaExplain": "誤り: 3月19日の別送分についても追加運賃はかからない（at no additional freight charge）と明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 explicitly guarantees that the runners will be dispatched on March 19 'at no additional freight charge'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月19日の別送分についても追加運賃はかからない（at no additional freight charge）と明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They were already billed to the corporate account on March 11.",
              "explain": "Wrong: Billing happens per item only on its actual ship date, not on the March 11 confirmation date.",
              "jaExplain": "誤り: 3月11日時点での一括請求ではなく、各商品の実際の出荷日に請求されます。",
              "explainMarks": [
                [
                  "Billing happens per item only on its actual ship date",
                  "trap"
                ],
                [
                  "not on the March 11 confirmation date",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月11日時点での一括請求ではなく",
                  "trap"
                ],
                [
                  "各商品の実際の出荷日に請求されます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They will be charged to the inn's account on the date they ship.",
              "explain": "Correct: Paraphrases 'Your corporate account will only be billed for each item on the date it actually ships.'",
              "jaExplain": "正解: 法人アカウントへの請求は、各商品が実際に出荷された日付ごとに行われると明記されています。",
              "explainMarks": [
                [
                  "'Your corporate account will only be billed for each item on the date it actually ships.'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "法人アカウントへの請求は",
                  "answer"
                ],
                [
                  "各商品が実際に出荷された日付ごとに行われると明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They will be discounted if Mr. Herrera switches to sandstone-gray runners.",
              "explain": "Wrong: Substituting sandstone-gray runners allows all items to ship together tomorrow, with no price discount offered.",
              "jaExplain": "誤り: サンドストーングレーへの変更は明日一括発送するための選択肢であり、割引の記載はありません。",
              "explainMarks": [
                [
                  "Substituting sandstone-gray runners allows all items to ship together tomorrow",
                  "trap"
                ],
                [
                  "with no price discount offered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "サンドストーングレーへの変更は明日一括発送するため",
                  "trap"
                ],
                [
                  "割引の記載はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        }
      ]
    },
    {
      "id": "f03-p7-s04",
      "part": 7,
      "family": "f03-p7-set-redbrick-exhibit-chat",
      "setType": "single",
      "range": [
        153,
        155
      ],
      "docs": [
        {
          "id": "f03-p7-s04-doc",
          "tabLabel": "Text Message Chain",
          "genre": "chat",
          "badge": "WORKPLACE CHAT · REDBRICK EXHIBIT FABRICATION",
          "title": "Booth Setup at Grant Park Expo Hall: Ananya Kulkarni & Malcolm Fletcher",
          "messages": [
            {
              "sender": "Ananya Kulkarni",
              "time": "2:11 P.M.",
              "alt": false,
              "text": "Hi Malcolm, how is the Solano Medical Devices booth coming along in Hall D? Their VP of Marketing just texted to say she wants to inspect the lighting before 4:30 P.M."
            },
            {
              "sender": "Malcolm Fletcher",
              "time": "2:13 P.M.",
              "alt": true,
              "text": "The backlit header panel and demo counters are all anchored and wired. The only snag is the shipment of 500 product brochures - the freight desk says Crate 4 was accidentally routed to the West Annex instead of Hall D."
            },
            {
              "sender": "Ananya Kulkarni",
              "time": "2:15 P.M.",
              "alt": false,
              "text": "Oh no. Can one of the floor marshals forklift it over before the walkthrough?"
            },
            {
              "sender": "Malcolm Fletcher",
              "time": "2:16 P.M.",
              "alt": true,
              "text": "I just checked with the floor marshal. All three forklifts are tied up unloading heavy machinery for the keynote stage until at least 4:00 P.M., and Crate 4 is too heavy for me to carry alone across the concourse."
            },
            {
              "sender": "Ananya Kulkarni",
              "time": "2:18 P.M.",
              "alt": false,
              "text": "I am two blocks from the West Annex right now with our folding flatbed trolley in the trunk."
            },
            {
              "sender": "Malcolm Fletcher",
              "time": "2:19 P.M.",
              "alt": true,
              "text": "Fantastic! I will alert the West Annex dock clerk to release Crate 4 to you and start wiping down the glass display cases while you bring it over."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q153",
          "family": "f03-q153-exhibit-crate-problem",
          "number": 153,
          "docIndex": 0,
          "prompt": "What problem does Mr. Fletcher report about the Solano Medical Devices booth?",
          "skill": "p7.chat-detail",
          "skillTag": "Chat Problem Detail",
          "jaSkillTag": "チャット内のトラブル把握",
          "evidence": [
            "the shipment of 500 product brochures - the freight desk says Crate 4 was accidentally routed to the West Annex instead of Hall D."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "The backlit header panel has not yet been wired for power.",
              "explain": "Wrong: At 2:13 P.M., Mr. Fletcher confirms that both the backlit header panel and the demo counters are already anchored and wired.",
              "jaExplain": "誤り: 2:13 P.M. の返信でバックライト付きヘッダーパネルとデモカウンターは既に固定・配線済みと報告しています。",
              "explainMarks": [
                [
                  "At 2:13 P.M",
                  "trap"
                ],
                [
                  "Mr. Fletcher confirms that both the backlit header panel and the demo counters are already anchored and wired",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "既に固定・配線済みと報告しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A crate of printed brochures was delivered to the wrong part of the venue.",
              "explain": "Correct: Paraphrases his 2:13 P.M. report that Crate 4 (containing 500 product brochures) was accidentally routed to the West Annex instead of Hall D.",
              "jaExplain": "正解: 製品パンフレット500部が入った木箱4番（Crate 4）が誤って Hall D ではなく West Annex へ運ばれてしまったと報告しています。",
              "explainMarks": [
                [
                  "his 2:13 P.M. report that Crate 4 (containing 500 product brochures) was accidentally routed to the West Annex instead of Hall D",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "製品パンフレット500部が入った木箱4番（Crate 4）が誤って Hall D ではなく West Annex へ運ばれてしまったと報告しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The client's VP of Marketing moved her walkthrough up to 4:00 P.M.",
              "explain": "Wrong: At 2:11 P.M., Ms. Kulkarni says the VP wants to inspect the lighting before 4:30 P.M.; 4:00 P.M. is how long the forklifts are tied up.",
              "jaExplain": "誤り: クライアントの点検希望は 4:30 P.M. 前であり、4:00 P.M. はフォークリフトが塞がっている目安時刻です。",
              "explainMarks": [
                [
                  "At 2:11 P.M",
                  "trap"
                ],
                [
                  "Ms. Kulkarni says the VP wants to inspect the lighting before 4:30 P.M",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クライアントの点検希望は 4:30 P.M. 前であり",
                  "trap"
                ],
                [
                  "フォークリフトが塞がっている目安時刻です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Freight staff cannot locate Crate 4 anywhere inside the convention hall.",
              "explain": "Wrong: The freight desk already located Crate 4 at the West Annex; the issue is transporting it over to Hall D.",
              "jaExplain": "誤り: 貨物受付は Crate 4 が West Annex にあることを把握しており、行方不明ではありません。",
              "explainMarks": [
                [
                  "The freight desk already located Crate 4 at the West Annex",
                  "trap"
                ],
                [
                  "the issue is transporting it over to Hall D",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貨物受付は Crate 4 が West Annex にあることを把握しており",
                  "trap"
                ],
                [
                  "行方不明ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q154",
          "family": "f03-q154-exhibit-writer-intention",
          "number": 154,
          "docIndex": 0,
          "prompt": "At 2:18 P.M., what does Ms. Kulkarni most likely mean when she writes, \"I am two blocks from the West Annex right now with our folding flatbed trolley in the trunk\"?",
          "skill": "p7.chat-intention",
          "skillTag": "Chat Writer Intention",
          "jaSkillTag": "チャット発話者の意図問題",
          "evidence": [
            "I am two blocks from the West Annex right now with our folding flatbed trolley in the trunk.",
            "I will alert the West Annex dock clerk to release Crate 4 to you and start wiping down the glass display cases while you bring it over."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "She wants Mr. Fletcher to walk to her car to pick up the folding trolley.",
              "explain": "Wrong: Mr. Fletcher's 2:19 P.M. reply confirms she will collect Crate 4 herself while he remains in Hall D cleaning the glass display cases.",
              "jaExplain": "誤り: 2:19 P.M. の返信から、フレッチャー氏は Hall D に残ってショーケースを拭き、クルカルニ氏が直接運ぶ流れであることが分かります。",
              "explainMarks": [
                [
                  "Mr. Fletcher's 2:19 P.M. reply confirms she will collect Crate 4 herself while he remains in Hall D cleaning the glass display cases",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2:19 P.M. の返信から",
                  "trap"
                ],
                [
                  " Hall D に残ってショーケースを拭き",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She is stuck in traffic and will arrive after the 4:30 P.M. lighting check.",
              "explain": "Wrong: Being just two blocks from the West Annex at 2:18 P.M. means she is close enough to resolve the delivery problem immediately.",
              "jaExplain": "誤り: 渋滞で遅れるという趣旨ではなく、2:18 P.M. 時点で West Annex からわずか2ブロック先にいてすぐ対応できることを伝えています。",
              "explainMarks": [
                [
                  "Being just two blocks from the West Annex at 2:18 P.M. means she is close enough to resolve the delivery problem immediately",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "渋滞で遅れるという趣旨ではなく",
                  "trap"
                ],
                [
                  "2:18 P.M. 時点で West Annex からわずか2ブロック先にいてすぐ対応できることを伝えています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She needs a floor marshal to load the trolley onto a forklift.",
              "explain": "Wrong: All forklifts are tied up until at least 4:00 P.M.; her folding flatbed trolley replaces the need for a forklift.",
              "jaExplain": "誤り: フォークリフトが 4:00 P.M. まで使えないため、その代わりに折りたたみ式平台車を使う提案です。",
              "explainMarks": [
                [
                  "All forklifts are tied up until at least 4:00 P.M",
                  "trap"
                ],
                [
                  "her folding flatbed trolley replaces the need for a forklift",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フォークリフトが 4:00 P.M. まで使えないため",
                  "trap"
                ],
                [
                  "その代わりに折りたたみ式平台車を使う提案です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She can pick up Crate 4 and wheel it over to Hall D herself.",
              "explain": "Correct: Right after learning forklifts are unavailable and Crate 4 is too heavy to carry by hand, she points out she is nearby with a flatbed trolley, and Mr. Fletcher immediately arranges for the dock clerk to release Crate 4 to her.",
              "jaExplain": "正解: フォークリフトが使えず手運びも無理だという状況を受け、近くにいて折りたたみ式平台車も積んでいる自分が Crate 4 を回収して Hall D へ運べると申し出ています。",
              "explainMarks": [
                [
                  "Right after learning forklifts are unavailable and Crate 4 is too heavy to carry by hand",
                  "answer"
                ],
                [
                  "she points out she is nearby with a flatbed trolley",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フォークリフトが使えず手運びも無理だという状況を受け",
                  "answer"
                ],
                [
                  "近くにいて折りたたみ式平台車も積んでいる自分が Crate 4 を回収して Hall D へ運べると申し出ています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.chat-writer-intent"
        },
        {
          "id": "f03-q155",
          "family": "f03-q155-exhibit-next-action",
          "number": 155,
          "docIndex": 0,
          "prompt": "What will Mr. Fletcher do next?",
          "skill": "p7.next-action",
          "skillTag": "Chat Next Action",
          "jaSkillTag": "チャット内の次の行動特定",
          "evidence": [
            "I will alert the West Annex dock clerk to release Crate 4 to you and start wiping down the glass display cases while you bring it over."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "Contact the West Annex dock clerk and clean the glass display cases",
              "explain": "Correct: Directly paraphrases his 2:19 P.M. commitment to alert the West Annex dock clerk to release Crate 4 and begin wiping down the glass display cases.",
              "jaExplain": "正解: 2:19 P.M. のメッセージで、West Annex の搬入口係に Crate 4 の引き渡しを連絡し、ガラス展示ケースの拭き上げを始めると述べています。",
              "explainMarks": [
                [
                  "his 2:19 P.M. commitment to alert the West Annex dock clerk to release Crate 4 and begin wiping down the glass display cases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "West Annex の搬入口係に Crate 4 の引き渡しを連絡し",
                  "answer"
                ],
                [
                  "ガラス展示ケースの拭き上げを始めると述べています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Wait beside the keynote stage until a forklift frees up at 4:00 P.M.",
              "explain": "Wrong: Accepting Ms. Kulkarni's offer with the flatbed trolley eliminates any need to wait for the keynote stage forklifts.",
              "jaExplain": "誤り: 平台車で運んでもらうことになったため、4:00 P.M. までフォークリフトを待つ必要はありません。",
              "explainMarks": [
                [
                  "Accepting Ms. Kulkarni's offer with the flatbed trolley eliminates any need to wait for the keynote stage forklifts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "平台車で運んでもらうことになったため",
                  "trap"
                ],
                [
                  "4:00 P.M. までフォークリフトを待つ必要はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Finish anchoring and wiring the demo counters in Hall D",
              "explain": "Wrong: At 2:13 P.M., he already reported that the backlit header panel and demo counters are anchored and wired.",
              "jaExplain": "誤り: デモカウンターの固定と配線は 2:13 P.M. 時点で既に完了しています。",
              "explainMarks": [
                [
                  "At 2:13 P.M",
                  "trap"
                ],
                [
                  "he already reported that the backlit header panel and demo counters are anchored and wired",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  " 2:13 P.M. 時点で既に完了しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Walk two blocks to the West Annex to help unload Ms. Kulkarni's trunk",
              "explain": "Wrong: He stays at the booth wiping down the display cases while Ms. Kulkarni brings Crate 4 over.",
              "jaExplain": "誤り: 彼が West Annex へ出向くのではなく、ブースに残ってガラスケースを清掃しながら到着を待ちます。",
              "explainMarks": [
                [
                  "He stays at the booth wiping down the display cases",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "彼が West Annex へ出向くのではなく",
                  "trap"
                ],
                [
                  "ブースに残ってガラスケースを清掃しながら到着を待ちます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next"
        }
      ]
    },
    {
      "id": "f03-p7-s05",
      "part": 7,
      "family": "f03-p7-set-strathmore-field-equipment-memo",
      "setType": "single",
      "range": [
        156,
        158
      ],
      "docs": [
        {
          "id": "f03-p7-s05-doc",
          "tabLabel": "Internal Memo",
          "genre": "memo",
          "badge": "INTERNAL MEMORANDUM · FIELD OPERATIONS",
          "title": "Revised Checkout and Calibration Rules for Portable Testing Instruments",
          "meta": [
            [
              "To",
              "All Hydrology and Soil-Assessment Teams"
            ],
            [
              "From",
              "Sylvia Adeyemi, Equipment Lab Supervisor"
            ],
            [
              "Date",
              "April 8"
            ],
            [
              "Effective",
              "April 20"
            ]
          ],
          "paragraphs": [
            "To prevent missed site-sampling deadlines during peak spring fieldwork, Strathmore Environmental Engineering is launching an updated reservation procedure for portable acoustic flow meters, soil-moisture probes, and water-quality sensors effective April 20. Field engineers must reserve instruments through the GearLog portal at least 48 hours before departure, entering the project billing code, lead technician's name, and expected return date.",
            "Before leaving the Boise equipment depot, technicians must inspect each waterproof carrying case at the checkout counter to confirm that backup battery packs, calibration certificates, and probe caps are included. Any kit signed out for more than five consecutive business days requires written sign-off from a senior project director. Because all water-quality sensors undergo an overnight baseline recalibration between assignments, returned kits must be dropped off at Bay 2 by 4:00 P.M. on the scheduled return date.",
            "Field teams encountering a broken sensor seal or cracked probe housing at a remote site should attach an orange repair tag to the case upon return and notify the lab inbox immediately; engineers must never attempt field disassembly of sealed circuit modules, as opening the housing voids the manufacturer's warranty. Standard hard hats, reflective vests, and rain ponchos remain stocked on open shelves in the utility corridor and do not require GearLog reservations."
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q156",
          "family": "f03-q156-equipment-not-required",
          "number": 156,
          "docIndex": 0,
          "prompt": "Which of the following is NOT required for a technician borrowing a water-quality sensor for three business days?",
          "skill": "p7.not-exclusion",
          "skillTag": "NOT / Policy Requirement Exclusion",
          "jaSkillTag": "NOT問題（貸出規程の消去）",
          "evidence": [
            "reserve instruments through the GearLog portal at least 48 hours before departure",
            "inspect each waterproof carrying case at the checkout counter to confirm that backup battery packs, calibration certificates, and probe caps are included",
            "Any kit signed out for more than five consecutive business days requires written sign-off from a senior project director.",
            "returned kits must be dropped off at Bay 2 by 4:00 P.M. on the scheduled return date."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Booking the sensor in GearLog at least 48 hours prior to departure",
              "explain": "Required: Paragraph 1 mandates reserving portable testing instruments through GearLog at least 48 hours before departure.",
              "jaExplain": "必須: 第1段落で出発48時間前までに GearLog ポータルから予約することが義務付けられています。",
              "explainMarks": [
                [
                  "Paragraph 1 mandates reserving portable testing instruments through GearLog at least 48 hours before departure",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予約することが義務付けられています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Checking the case for spare batteries and calibration certificates at pickup",
              "explain": "Required: Paragraph 2 instructs technicians to inspect each carrying case at the checkout counter before leaving the Boise depot.",
              "jaExplain": "必須: 第2段落で出発前に貸出カウンターで予備バッテリーや校正証明書などの同梱品を確認する必要があります。",
              "explainMarks": [
                [
                  "Paragraph 2 instructs technicians to inspect each carrying case at the checkout counter before leaving the Boise depot",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落で出発前に貸出カウンターで予備バッテリーや校正証明書などの同梱品を確認する必要があります",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Returning the kit to Bay 2 by 4:00 P.M. on the scheduled return date",
              "explain": "Required: Paragraph 2 specifies that returned kits must be dropped off at Bay 2 by 4:00 P.M. on the scheduled return date.",
              "jaExplain": "必須: 第2段落で返却予定日の 4:00 P.M. までに Bay 2 へ返却する規定が明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 specifies that returned kits must be dropped off at Bay 2 by 4:00 P.M. on the scheduled return date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2段落で返却予定日の 4:00 P.M. までに Bay 2 へ返却する規定が明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Obtaining written sign-off from a senior project director",
              "explain": "Correct (NOT required): Written sign-off from a senior project director is required only for kits signed out for more than five consecutive business days, not a three-day checkout.",
              "jaExplain": "正解（不要）: 上級プロジェクトディレクターの書面承認が必要なのは連続5営業日を超えて貸し出す場合に限られ、3営業日の利用では不要です。",
              "explainMarks": [
                [
                  "Correct (NOT required)",
                  "answer"
                ],
                [
                  "Written sign-off from a senior project director is required only for kits signed out for more than five consecutive business days",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解（不要）",
                  "answer"
                ],
                [
                  "連続5営業日を超えて貸し出す場合に限られ",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.not-except-elimination"
        },
        {
          "id": "f03-q157",
          "family": "f03-q157-equipment-return-cutoff",
          "number": 157,
          "docIndex": 0,
          "prompt": "Why must returned instrument kits be dropped off by 4:00 P.M.?",
          "skill": "p7.cause-detail",
          "skillTag": "Deadline Rationale Detail",
          "jaSkillTag": "返却期限の理由確認",
          "evidence": [
            "Because all water-quality sensors undergo an overnight baseline recalibration between assignments, returned kits must be dropped off at Bay 2 by 4:00 P.M."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Because the Boise depot closes its utility corridor shelves at 4:00 P.M.",
              "explain": "Wrong: No closing time for the utility corridor is stated anywhere in the memo.",
              "jaExplain": "誤り: ユーティリティ通路の閉鎖時刻に関する記述は一切ありません。",
              "explainMarks": [
                [
                  "No closing time for the utility corridor is stated anywhere in the memo",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ユーティリティ通路の閉鎖時刻に関する記述は一切ありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Because project directors review billing codes at the end of every afternoon",
              "explain": "Wrong: Billing codes are entered during GearLog booking; directors do not review them every afternoon at 4:00 P.M.",
              "jaExplain": "誤り: 請求コードは予約時に入力する項目であり、毎夕のディレクター確認の記載はありません。",
              "explainMarks": [
                [
                  "Billing codes are entered during GearLog booking",
                  "trap"
                ],
                [
                  "directors do not review them every afternoon at 4:00 P.M",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求コードは予約時に入力する項目であり",
                  "trap"
                ],
                [
                  "毎夕のディレクター確認の記載はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Because water-quality sensors need an overnight recalibration between trips",
              "explain": "Correct: Directly paraphrases 'all water-quality sensors undergo an overnight baseline recalibration between assignments'.",
              "jaExplain": "正解: すべての水質センサーは調査案件の合間に夜間のベースライン再校正を行う必要があるためです。",
              "explainMarks": [
                [
                  "'all water-quality sensors undergo an overnight baseline recalibration between assignments'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すべての水質センサーは調査案件の合間に夜間のベースライン再校正を行う必要があるためです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Because outside warranty technicians inspect damaged cases at 4:30 P.M.",
              "explain": "Wrong: No outside warranty inspection schedule is mentioned; warranty is referenced only to warn against field disassembly.",
              "jaExplain": "誤り: 外部技術者の定期点検時刻は記載されておらず、保証は現場分解の禁止理由として触れられているだけです。",
              "explainMarks": [
                [
                  "No outside warranty inspection schedule is mentioned",
                  "trap"
                ],
                [
                  "warranty is referenced only to warn against field disassembly",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "外部技術者の定期点検時刻は記載されておらず",
                  "trap"
                ],
                [
                  "保証は現場分解の禁止理由として触れられているだけです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q158",
          "family": "f03-q158-equipment-damage-prohibition",
          "number": 158,
          "docIndex": 0,
          "prompt": "What are field engineers warned against doing when an instrument is damaged on site?",
          "skill": "p7.prohibition-detail",
          "skillTag": "Prohibited Action Paraphrase",
          "jaSkillTag": "禁止事項の言い換え把握",
          "evidence": [
            "engineers must never attempt field disassembly of sealed circuit modules, as opening the housing voids the manufacturer's warranty."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Placing an orange repair tag on the waterproof carrying case",
              "explain": "Wrong: Paragraph 3 explicitly instructs teams to attach an orange repair tag upon return when they encounter damage.",
              "jaExplain": "誤り: 返却時にオレンジ色の修理タグを貼ることは禁止事項ではなく、むしろ定められた対応手順です。",
              "explainMarks": [
                [
                  "Paragraph 3 explicitly instructs teams to attach an orange repair tag upon return when they encounter damage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "返却時にオレンジ色の修理タグを貼ることは禁止事項ではなく",
                  "trap"
                ],
                [
                  "むしろ定められた対応手順です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Taking apart sealed circuit components themselves in the field",
              "explain": "Correct: Paraphrases 'engineers must never attempt field disassembly of sealed circuit modules, as opening the housing voids the manufacturer's warranty'.",
              "jaExplain": "正解: メーカー保証が無効になるため、密閉された回路モジュールを現場で分解しようとしてはならないと強く禁止されています。",
              "explainMarks": [
                [
                  "'engineers must never attempt field disassembly of sealed circuit modules",
                  "answer"
                ],
                [
                  "opening the housing voids the manufacturer's warranty'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "メーカー保証が無効になるため",
                  "answer"
                ],
                [
                  "ならないと強く禁止されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Sending an immediate e-mail notice to the equipment lab inbox",
              "explain": "Wrong: Teams are instructed to notify the lab inbox immediately upon encountering a broken seal or cracked housing.",
              "jaExplain": "誤り: ラボの連絡用アドレス（lab inbox）への即時連絡は、損傷発見時に取るべき正しい手順です。",
              "explainMarks": [
                [
                  "Teams are instructed to notify the lab inbox immediately upon encountering a broken seal or cracked housing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ラボの連絡用アドレス（lab inbox）への即時連絡は",
                  "trap"
                ],
                [
                  "損傷発見時に取るべき正しい手順です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Taking protective gear from the open shelves without a GearLog entry",
              "explain": "Wrong: Standard hard hats, reflective vests, and rain ponchos explicitly do not require GearLog reservations.",
              "jaExplain": "誤り: ヘルメットや反射ベスト等の保護具は GearLog 予約なしで共用棚から自由に利用できます。",
              "explainMarks": [
                [
                  "Standard hard hats",
                  "trap"
                ],
                [
                  "reflective vests",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自由に利用できます",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.required-action-next"
        }
      ]
    },
    {
      "id": "f03-p7-s06",
      "part": 7,
      "family": "f03-p7-set-caldera-lab-shipping-receipt",
      "setType": "single",
      "range": [
        159,
        161
      ],
      "docs": [
        {
          "id": "f03-p7-s06-doc",
          "tabLabel": "Shipping Receipt",
          "genre": "invoice",
          "badge": "ONLINE SHIPPING RECEIPT · ORDER #CL-61904",
          "title": "Caldera Lab Supply - Dispatch Summary & Invoice #CL-61904",
          "meta": [
            [
              "Recipient",
              "Dr. Tatsuya Morita, Sonoran Polytechnic Institute (Tempe, AZ)"
            ],
            [
              "Purchase Order",
              "SPI-BIO-2026-118"
            ],
            [
              "Shipped Date",
              "August 18 (Tuesday)"
            ],
            [
              "Carrier & Tier",
              "DesertLink Express - 2-Day Insured Air"
            ]
          ],
          "paragraphs": [
            "Your institutional order from Caldera Lab Supply (Tucson, AZ) has been packed in two temperature-buffered cartons and released to DesertLink Express. Please verify all quantities against the itemized table below within five business days of delivery to remain eligible for free breakage replacement."
          ],
          "table": {
            "headers": [
              "Catalog No.",
              "Item Description",
              "Qty",
              "Unit Price",
              "Line Total"
            ],
            "rows": [
              [
                "CL-104",
                "Borosilicate Volumetric Flask Set (500 mL, pack of 6)",
                "3",
                "$140.00",
                "$420.00"
              ],
              [
                "CL-219",
                "Digital Magnetic Stirrer with Ceramic Plate",
                "2",
                "$285.00",
                "$570.00"
              ],
              [
                "CL-308",
                "Autoclavable Polypropylene Pipette Rack",
                "4",
                "$45.00",
                "$180.00"
              ],
              [
                "CL-412",
                "Calibration Weight Kit (1 mg to 200 g, Class F1)",
                "1",
                "$230.00",
                "$230.00"
              ]
            ]
          },
          "bullets": [
            "Merchandise Subtotal: $1,400.00",
            "Academic Partner Discount (10%): -$140.00",
            "Insured Air Freight: $0.00 (Complimentary on university orders exceeding $1,000)",
            "Net Balance Due by September 17: $1,260.00"
          ],
          "footerNote": "Item CL-412 ships with a traceable calibration certificate sealed inside Carton 2. Any damaged glassware must be photographed before discarding packaging and reported to claims@calderalab.example."
        }
      ],
      "questions": [
        {
          "id": "f03-q159",
          "family": "f03-q159-caldera-highest-line-total",
          "number": 159,
          "docIndex": 0,
          "prompt": "Which item accounted for the highest line total before the academic discount?",
          "skill": "p7.table-lookup",
          "skillTag": "Invoice Table Comparison",
          "jaSkillTag": "請求明細表の金額比較",
          "evidence": [
            "Digital Magnetic Stirrer with Ceramic Plate",
            "$570.00"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "The borosilicate volumetric flask sets",
              "explain": "Wrong: Three flask sets (CL-104) total $420.00, which is the second-highest line total rather than the highest.",
              "jaExplain": "誤り: メスフラスコセット（CL-104）の小計は420.00ドルで2番目の金額です。",
              "explainMarks": [
                [
                  "Three flask sets (CL-104) total $420.00",
                  "trap"
                ],
                [
                  "is the second-highest line total rather than the highest",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "420.00ドルで2番目の金額です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The digital magnetic stirrers",
              "explain": "Correct: Row 2 shows 2 Digital Magnetic Stirrers (CL-219) at $285.00 each for a line total of $570.00, exceeding $420.00, $230.00, and $180.00.",
              "jaExplain": "正解: 表の2行目でデジタルマグネチックスターラー（CL-219）は単価285.00ドル×2台の計570.00ドルとなり、品目別小計で最高額です。",
              "explainMarks": [
                [
                  "Row 2 shows 2 Digital Magnetic Stirrers (CL-219) at $285.00 each for a line total of $570.00",
                  "answer"
                ],
                [
                  "exceeding $420.00",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "単価285.00ドル×2台の計570.00ドルとなり",
                  "answer"
                ],
                [
                  "品目別小計で最高額です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The autoclavable pipette racks",
              "explain": "Wrong: Although four racks were ordered (the largest unit quantity), their line total is only $180.00, the lowest on the invoice.",
              "jaExplain": "誤り: 数量は4個で最多ですが、単価45.00ドルのため小計は180.00ドルで最安です。",
              "explainMarks": [
                [
                  "four racks were ordered",
                  "trap"
                ],
                [
                  "their line total is only $180.00",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "単価45.00ドルのため小計は180.00ドルで最安です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The Class F1 calibration weight kit",
              "explain": "Wrong: One Class F1 calibration weight kit (CL-412) has a line total of $230.00.",
              "jaExplain": "誤り: 校正用分銅キット（CL-412）の小計は230.00ドルです。",
              "explainMarks": [
                [
                  "One Class F1 calibration weight kit (CL-412) has a line total of $230.00",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "230.00ドルです",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math"
        },
        {
          "id": "f03-q160",
          "family": "f03-q160-caldera-waived-freight",
          "number": 160,
          "docIndex": 0,
          "prompt": "Why was Sonoran Polytechnic Institute not billed for Insured Air Freight?",
          "skill": "p7.table-note-synthesis",
          "skillTag": "Invoice Fee Waiver Lookup",
          "jaSkillTag": "送料無料条件の照合",
          "evidence": [
            "Merchandise Subtotal: $1,400.00",
            "Insured Air Freight: $0.00 (Complimentary on university orders exceeding $1,000)"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Its university order totaled more than $1,000.",
              "explain": "Correct: Bullet 3 explicitly states Insured Air Freight is complimentary on university orders exceeding $1,000, and the subtotal is $1,400.00.",
              "jaExplain": "正解: 箇条書き3に「1,000ドル超の大学向け注文は保険付き航空便が無料」と明記されており、商品小計は1,400.00ドルに達しています。",
              "explainMarks": [
                [
                  "Bullet 3 explicitly states Insured Air Freight is complimentary on university orders exceeding $1,000",
                  "cue"
                ],
                [
                  "the subtotal is $1,400.00",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保険付き航空便が無料」と明記されており",
                  "answer"
                ],
                [
                  "商品小計は1,400.00ドルに達しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The institute arranged its own courier pickup in Tucson.",
              "explain": "Wrong: Caldera Lab Supply packed the order and released it to DesertLink Express for 2-Day Insured Air delivery.",
              "jaExplain": "誤り: 大学側が独自に集荷を手配したのではなく、Caldera Lab Supply が梱包して DesertLink Express へ引き渡しています。",
              "explainMarks": [
                [
                  "Caldera Lab Supply packed the order and released it to DesertLink Express for 2-Day Insured Air delivery",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大学側が独自に集荷を手配したのではなく",
                  "trap"
                ],
                [
                  "Caldera Lab Supply が梱包して DesertLink Express へ引き渡しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The full balance was paid prior to the August 18 dispatch date.",
              "explain": "Wrong: Bullet 4 shows a net balance of $1,260.00 is still due by September 17.",
              "jaExplain": "誤り: 支払残額1,260.00ドルの支払期限は9月17日となっており、事前決済ではありません。",
              "explainMarks": [
                [
                  "Bullet 4 shows a net balance of $1,260.00 is still due by September 17",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9月17日となっており",
                  "trap"
                ],
                [
                  "事前決済ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Orders including calibration weight kits always qualify for free air delivery.",
              "explain": "Wrong: Free freight depends on university order value exceeding $1,000, not on purchasing Item CL-412.",
              "jaExplain": "誤り: 運賃無料の条件は分銅キットの同梱ではなく、1,000ドル超の大学向け注文であることです。",
              "explainMarks": [
                [
                  "Free freight depends on university order value exceeding $1,000",
                  "trap"
                ],
                [
                  "not on purchasing Item CL-412",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運賃無料の条件は分銅キットの同梱ではなく",
                  "trap"
                ],
                [
                  "1,000ドル超の大学向け注文であることです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q161",
          "family": "f03-q161-caldera-breakage-claim",
          "number": 161,
          "docIndex": 0,
          "prompt": "What must Dr. Morita's staff do if any glass flasks arrive broken?",
          "skill": "p7.policy-synthesis",
          "skillTag": "Body + Footer Policy Synthesis",
          "jaSkillTag": "本文と注記の条件統合",
          "evidence": [
            "verify all quantities against the itemized table below within five business days of delivery to remain eligible for free breakage replacement.",
            "Any damaged glassware must be photographed before discarding packaging and reported to claims@calderalab.example."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Send Carton 2 back unopened along with the calibration certificate",
              "explain": "Wrong: Nothing asks staff to return Carton 2 unopened; Carton 2 simply contains the traceable calibration certificate for Item CL-412.",
              "jaExplain": "誤り: 2箱目を未開封で返送する規定はなく、2箱目に校正証明書が封入されていることのみが記載されています。",
              "explainMarks": [
                [
                  "Nothing asks staff to return Carton 2 unopened",
                  "trap"
                ],
                [
                  "Carton 2 simply contains the traceable calibration certificate for Item CL-412",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2箱目を未開封で返送する規定はなく",
                  "trap"
                ],
                [
                  "2箱目に校正証明書が封入されていることのみが記載されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Subtract the broken flasks' cost from the September 17 invoice payment",
              "explain": "Wrong: No automatic deduction from the $1,260.00 balance is authorized; eligible claims receive free breakage replacement.",
              "jaExplain": "誤り: 請求額から自己判断で差し引く手順ではなく、破損品の無償交換を申請する仕組みです。",
              "explainMarks": [
                [
                  "No automatic deduction from the $1,260.00 balance is authorized",
                  "trap"
                ],
                [
                  "eligible claims receive free breakage replacement",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求額から自己判断で差し引く手順ではなく",
                  "trap"
                ],
                [
                  "破損品の無償交換を申請する仕組みです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Submit a compensation request directly to DesertLink Express",
              "explain": "Wrong: The footer specifies reporting damaged glassware to claims@calderalab.example, not to DesertLink Express.",
              "jaExplain": "誤り: 破損報告の連絡先は運送業者の DesertLink Express ではなく claims@calderalab.example です。",
              "explainMarks": [
                [
                  "The footer specifies reporting damaged glassware to claims@calderalab.example",
                  "trap"
                ],
                [
                  "not to DesertLink Express",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "破損報告の連絡先は運送業者の DesertLink Express ではなく claims@calderalab.example です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Take photos before throwing away the boxes and report the damage promptly",
              "explain": "Correct: Combines the footer rule (photograph damaged glassware before discarding packaging and e-mail claims@calderalab.example) with the five-business-day verification window.",
              "jaExplain": "正解: 梱包材を捨てる前に破損したガラス器具を撮影し、配達後5営業日以内に claims@calderalab.example へ報告する必要があります。",
              "explainMarks": [
                [
                  "the footer rule (photograph damaged glassware before discarding packaging and e-mail claims@calderalab.example) with the five-business-day verification window",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "梱包材を捨てる前に破損したガラス器具を撮影し",
                  "answer"
                ],
                [
                  "配達後5営業日以内に claims@calderalab.example へ報告する必要があります",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.fine-print-metadata"
        }
      ]
    },
    {
      "id": "f03-p7-s07",
      "part": 7,
      "family": "f03-p7-set-davenport-packaging-letter",
      "setType": "single",
      "range": [
        162,
        164
      ],
      "docs": [
        {
          "id": "f03-p7-s07-doc",
          "tabLabel": "Business Letter",
          "genre": "letter",
          "badge": "CLIENT ACCOUNT CORRESPONDENCE",
          "title": "Davenport Carton & Print Co. - Recycled Kraft Packaging Transition",
          "meta": [
            [
              "Date",
              "June 3"
            ],
            [
              "To",
              "Samira Benali, Procurement Director, Sunnyside Berry Preserves"
            ],
            [
              "From",
              "Martin Pendelton, Regional Account Manager, Davenport Carton & Print Co."
            ],
            [
              "Account",
              "Client ID #DC-4190 (Cincinnati Plant)"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Benali,",
            "Thank you for your continued partnership with Davenport Carton & Print Co. over the past four harvest seasons. Following our April packaging review, I am writing to confirm that your six-jar gift boxes and wholesale shipping trays will transition from virgin bleached board to our new 100 percent post-consumer recycled kraft stock beginning with orders placed on or after July 1.",
            "During press trials last month, our quality engineers verified that the recycled board can meet the crush-resistance standards of your previous cartons while cutting material weight by 8 percent, which should help lower outgoing pallet freight expenses. Because the unbleached kraft surface absorbs soy-based inks slightly differently, our design desk has prepared two printed press proofs so your marketing team can approve the revised label colors before full production runs begin. Please note that our updated mill sourcing schedule carries a standard 14-business-day turnaround rather than our former 10-day window.",
            "The two physical press proofs were dispatched this morning via overnight courier and should arrive at your Lexington office tomorrow before noon. Once your team selects a preferred finish and signs the digital proof waiver in our client portal by June 12, we will lock in your current per-unit pricing through December 31 despite rising pulp costs across the industry. Please call me at (513) 555-0174 if you would like to review the samples together.",
            "Sincerely, Martin Pendelton, Regional Account Manager"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q162",
          "family": "f03-q162-packaging-letter-purpose",
          "number": 162,
          "docIndex": 0,
          "prompt": "What is one purpose of Mr. Pendelton's letter?",
          "skill": "p7.letter-purpose",
          "skillTag": "Business Letter Purpose",
          "jaSkillTag": "ビジネスレターの主目的把握",
          "evidence": [
            "confirm that your six-jar gift boxes and wholesale shipping trays will transition from virgin bleached board to our new 100 percent post-consumer recycled kraft stock",
            "carries a standard 14-business-day turnaround rather than our former 10-day window"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "To outline an upcoming change in carton material and production lead time",
              "explain": "Correct: Summarizes the July 1 shift to 100 percent post-consumer recycled kraft stock (Paragraph 1) and the updated 14-business-day turnaround (Paragraph 2).",
              "jaExplain": "正解: 7月1日受注分からの再生クラフト原紙への切り替えと、標準納期が10営業日から14営業日へ変更される点を案内することが目的です。",
              "explainMarks": [
                [
                  "Summarizes the July 1 shift to 100 percent post-consumer recycled kraft stock (Paragraph 1) and the updated 14-business-day turnaround",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "14営業日へ変更される点を案内することが目的です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To notify Ms. Benali that last month's recycled cartons failed crush-resistance tests",
              "explain": "Wrong: Paragraph 2 explicitly states that quality engineers verified the recycled board can meet the crush-resistance standards of the previous cartons.",
              "jaExplain": "誤り: 第2段落で、品質技術者により従来の紙箱の耐圧基準（crush-resistance standards）を満たせることが確認されたと報告しています。",
              "explainMarks": [
                [
                  "Paragraph 2 explicitly states that quality engineers verified the recycled board can meet the crush-resistance standards of the previous cartons",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "品質技術者により従来の紙箱の耐圧基準（crush-resistance standards）を満たせることが確認されたと報告しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To announce an immediate per-unit surcharge on wholesale shipping trays",
              "explain": "Wrong: Paragraph 3 offers to lock in current per-unit pricing through December 31 if the digital proof waiver is signed by June 12.",
              "jaExplain": "誤り: 6月12日までにデジタル校正承認書へ署名すれば年末まで現行単価が据え置かれるため、即時値上げの通知ではありません。",
              "explainMarks": [
                [
                  "Paragraph 3 offers to lock in current per-unit pricing through December 31 if the digital proof waiver is signed by June 12",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6月12日までにデジタル校正承認書へ署名すれば年末まで現行単価が据え置かれるため",
                  "trap"
                ],
                [
                  "即時値上げの通知ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To ask Sunnyside Berry Preserves to supply its own soy-based ink formulas",
              "explain": "Wrong: Davenport's own design desk already produced two printed press proofs for Sunnyside's marketing team to review.",
              "jaExplain": "誤り: サニーサイド・ベリー・プリザーブズにインク配合の提供を依頼するのではなく、Davenport 社のデザイン部門が作成した2種類の印刷校正見本を確認してもらう内容です。",
              "explainMarks": [
                [
                  "Davenport's own design desk already produced two printed press proofs for Sunnyside's marketing team to review",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "サニーサイド・ベリー・プリザーブズにインク配合の提供を依頼するのではなく",
                  "trap"
                ],
                [
                  "Davenport 社のデザイン部門が作成した2種類の印刷校正見本を確認してもらう内容です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.main-purpose-audience"
        },
        {
          "id": "f03-q163",
          "family": "f03-q163-packaging-vocab-meet",
          "number": 163,
          "docIndex": 0,
          "prompt": "The word \"meet\" in paragraph 2 is closest in meaning to",
          "skill": "p7.vocab-context",
          "skillTag": "Vocabulary-in-Context (meet)",
          "jaSkillTag": "多義語の文脈意味 (meet = satisfy)",
          "evidence": [
            "our quality engineers verified that the recycled board can meet the crush-resistance standards of your previous cartons"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "encounter",
              "explain": "Trap: The sense of 'meet' meaning to encounter or come across someone or something does not fit satisfying engineering standards.",
              "jaExplain": "罠: 人や物に「出会う・遭遇する（encounter）」という meet の意味は、耐圧基準を満たすという文脈に合いません。",
              "explainMarks": [
                [
                  "The sense of 'meet' meaning to encounter or come across someone or something does not fit satisfying engineering standards",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "人や物に「出会う・遭遇する（encounter）」という meet の意味は",
                  "trap"
                ],
                [
                  "耐圧基準を満たすという文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "satisfy",
              "explain": "Correct: 'Meet the crush-resistance standards' is an idiomatic business collocation meaning to satisfy or fulfill required performance criteria.",
              "jaExplain": "正解: meet ... standards は「基準を満たす（satisfy）」というビジネス・技術文書で頻出のコロケーションです。",
              "explainMarks": [
                [
                  "'Meet the crush-resistance standards' is an idiomatic business collocation meaning to satisfy or fulfill required performance criteria",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "meet ... standards は「基準を満たす（satisfy）」というビジネス・技術文書で頻出のコロケーションです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "gather",
              "explain": "Trap: The intransitive sense of 'meet' meaning to gather or assemble for a meeting does not fit a transitive object like 'standards'.",
              "jaExplain": "罠: 会議などで「集まる（gather）」という自動詞の用法は、目的語に standards を取る他動詞の文脈に当てはまりません。",
              "explainMarks": [
                [
                  "The intransitive sense of 'meet' meaning to gather or assemble for a meeting does not fit a transitive object like 'standards'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会議などで「集まる（gather）」という自動詞の用法は",
                  "trap"
                ],
                [
                  "目的語に standards を取る他動詞の文脈に当てはまりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "greet",
              "explain": "Trap: The social sense of 'meet' (to greet or welcome a visitor) does not fit evaluating technical carton standards.",
              "jaExplain": "罠: 来客を「出迎える・挨拶する（greet）」という meet の意味は、紙箱の品質基準を評価する文脈には合いません。",
              "explainMarks": [
                [
                  "The social sense of 'meet' (to greet or welcome a visitor) does not fit evaluating technical carton standards",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来客を「出迎える・挨拶する（greet）」という meet の意味は",
                  "trap"
                ],
                [
                  "紙箱の品質基準を評価する文脈には合いません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.vocab-in-context"
        },
        {
          "id": "f03-q164",
          "family": "f03-q164-packaging-price-lock",
          "number": 164,
          "docIndex": 0,
          "prompt": "What benefit will Sunnyside Berry Preserves receive if it signs the digital proof waiver by June 12?",
          "skill": "p7.conditional-incentive",
          "skillTag": "Conditional Pricing Benefit",
          "jaSkillTag": "期限付き条件特典の把握",
          "evidence": [
            "Once your team selects a preferred finish and signs the digital proof waiver in our client portal by June 12, we will lock in your current per-unit pricing through December 31"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Its turnaround window will remain at 10 business days through year-end.",
              "explain": "Wrong: Paragraph 2 states the new mill sourcing schedule requires a 14-business-day turnaround with no 10-day exception offered.",
              "jaExplain": "誤り: 新しい原紙調達スケジュールにより標準納期は14営業日へ移行し、10営業日維持の特例はありません。",
              "explainMarks": [
                [
                  "Paragraph 2 states the new mill sourcing schedule requires a 14-business-day turnaround with no 10-day exception offered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "14営業日へ移行し",
                  "trap"
                ],
                [
                  "10営業日維持の特例はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Davenport will waive overnight courier charges on all summer pallet orders.",
              "explain": "Wrong: Overnight courier was used only to deliver the two physical press proofs; no ongoing pallet shipping waiver is promised.",
              "jaExplain": "誤り: 翌日配達便は2種類の印刷校正見本の送付に使われただけで、夏場のパレット送料免除の記載はありません。",
              "explainMarks": [
                [
                  "Overnight courier was used only to deliver the two physical press proofs",
                  "trap"
                ],
                [
                  "no ongoing pallet shipping waiver is promised",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "夏場のパレット送料免除の記載はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Its current unit carton prices will stay fixed through December 31.",
              "explain": "Correct: Directly paraphrases 'lock in your current per-unit pricing through December 31 despite rising pulp costs across the industry'.",
              "jaExplain": "正解: パルプ価格上昇にもかかわらず、12月31日まで現行の単価を固定（据え置き）してもらえる特典と一致します。",
              "explainMarks": [
                [
                  "'lock in your current per-unit pricing through December 31 despite rising pulp costs across the industry'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パルプ価格上昇にもかかわらず",
                  "answer"
                ],
                [
                  "12月31日まで現行の単価を固定（据え置き）してもらえる特典と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It may continue ordering virgin bleached board gift boxes after July 1.",
              "explain": "Wrong: Paragraph 1 confirms that orders placed on or after July 1 will transition to 100 percent post-consumer recycled kraft stock.",
              "jaExplain": "誤り: 7月1日以降の注文は100%再生クラフト原紙へ切り替わるため、バージン漂白原紙の継続発注ではありません。",
              "explainMarks": [
                [
                  "Paragraph 1 confirms that orders placed on or after July 1 will transition to 100 percent post-consumer recycled kraft stock",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "100%再生クラフト原紙へ切り替わるため",
                  "trap"
                ],
                [
                  "バージン漂白原紙の継続発注ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        }
      ]
    },
    {
      "id": "f03-p7-s08",
      "part": 7,
      "family": "f03-p7-set-vela-clinical-group-chat",
      "setType": "single",
      "range": [
        165,
        167
      ],
      "docs": [
        {
          "id": "f03-p7-s08-doc",
          "tabLabel": "Team Chat",
          "genre": "chat",
          "badge": "4-PERSON WORKPLACE CHAT · VELA CLINICAL SOFTWARE",
          "title": "ChartSync 3.2 Webinar Readiness: Yumi Sakamoto, Liam O'Connor, Rafael Rivera & Farah Al-Mansoor",
          "messages": [
            {
              "sender": "Yumi Sakamoto",
              "time": "9:02 A.M.",
              "alt": false,
              "text": "Good morning, everyone. Quick check before we send the reminder link for Thursday's ChartSync 3.2 live walkthrough. Are the demo clinic accounts stable on the staging server?"
            },
            {
              "sender": "Liam O'Connor",
              "time": "9:04 A.M.",
              "alt": true,
              "text": "Mostly solid, though I caught a snag ten minutes ago when exporting monthly appointment summaries to CSV. Clinic profiles with more than 2,000 rows time out after 30 seconds."
            },
            {
              "sender": "Rafael Rivera",
              "time": "9:06 A.M.",
              "alt": false,
              "text": "I see the bottleneck in the query log - the export endpoint is rebuilding the billing-code index on every single click instead of pulling from our hourly cache. I can deploy a patch to staging before 11:30 A.M."
            },
            {
              "sender": "Farah Al-Mansoor",
              "time": "9:08 A.M.",
              "alt": true,
              "text": "Glad Liam caught that now! Thirty-eight clinic administrators have registered for Thursday's webinar, and at least four of them run multi-site dental and urgent-care networks with well over 5,000 appointments a month."
            },
            {
              "sender": "Yumi Sakamoto",
              "time": "9:10 A.M.",
              "alt": false,
              "text": "Agreed - we definitely cannot demonstrate a broken export to our largest accounts. Rafael, once your patch lands at 11:30, can Liam run a full stress test with a 10,000-row sample clinic right after lunch?"
            },
            {
              "sender": "Liam O'Connor",
              "time": "9:11 A.M.",
              "alt": true,
              "text": "Sure thing. I already have a synthetic 10,000-row test file queued up. If it clears by 2:00 P.M., I will drop a green-light note in this thread."
            },
            {
              "sender": "Farah Al-Mansoor",
              "time": "9:13 A.M.",
              "alt": false,
              "text": "In the meantime, I will hold off on uploading the finalized slide deck to the client portal so I can record a clean backup screencast of the CSV export once staging is patched."
            },
            {
              "sender": "Yumi Sakamoto",
              "time": "9:15 A.M.",
              "alt": true,
              "text": "Smart precaution, Farah. Let's hold the attendee reminder e-mail until Liam posts his 2:00 P.M. sign-off, and if anything stalls, we will push the walkthrough to next Tuesday."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q165",
          "family": "f03-q165-vela-timeout-cause",
          "number": 165,
          "docIndex": 0,
          "prompt": "According to Mr. Rivera, what is causing the CSV export timeout?",
          "skill": "p7.chat-detail",
          "skillTag": "Technical Cause Detail",
          "jaSkillTag": "チャット内の不具合原因把握",
          "evidence": [
            "the export endpoint is rebuilding the billing-code index on every single click instead of pulling from our hourly cache."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "Too many clinic administrators are accessing the staging server at once.",
              "explain": "Wrong: The live webinar is scheduled for Thursday; the bug was found by Mr. O'Connor during pre-event testing.",
              "jaExplain": "誤り: ウェビナー本番は木曜日であり、今回の不具合はオコナー氏の事前検証中に発見されたものです。",
              "explainMarks": [
                [
                  "The live webinar is scheduled for Thursday",
                  "trap"
                ],
                [
                  "the bug was found by Mr. O'Connor during pre-event testing",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ウェビナー本番は木曜日であり",
                  "trap"
                ],
                [
                  "今回の不具合はオコナー氏の事前検証中に発見されたものです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The hourly cache was accidentally erased during a previous update.",
              "explain": "Wrong: The hourly cache still exists; the export endpoint simply fails to read from it.",
              "jaExplain": "誤り: 1時間ごとのキャッシュが削除されたのではなく、エクスポート処理がキャッシュを参照せずに毎回再構築していることが原因です。",
              "explainMarks": [
                [
                  "The hourly cache still exists",
                  "trap"
                ],
                [
                  "the export endpoint simply fails to read from it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1時間ごとのキャッシュが削除されたのではなく",
                  "trap"
                ],
                [
                  "エクスポート処理がキャッシュを参照せずに毎回再構築していることが原因です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A synthetic 10,000-row test file overloaded the demo clinic database.",
              "explain": "Wrong: The synthetic 10,000-row file has not been run yet; it is queued up for Mr. O'Connor's post-lunch stress test.",
              "jaExplain": "誤り: 10,000行のテスト用データは昼食後の負荷試験に向けて待機中であり、朝の不具合の原因ではありません。",
              "explainMarks": [
                [
                  "The synthetic 10,000-row file has not been run yet",
                  "trap"
                ],
                [
                  "it is queued up for Mr. O'Connor's post-lunch stress test",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昼食後の負荷試験に向けて待機中であり",
                  "trap"
                ],
                [
                  "朝の不具合の原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The export feature rebuilds an index on each request instead of using cached data.",
              "explain": "Correct: Directly paraphrases Mr. Rivera's 9:06 A.M. diagnosis that 'the export endpoint is rebuilding the billing-code index on every single click instead of pulling from our hourly cache'.",
              "jaExplain": "正解: 9:06 A.M. のリベラ氏の分析どおり、1時間ごとのキャッシュを使わずクリックのたびに請求コードのインデックスを再構築していることが原因です。",
              "explainMarks": [
                [
                  "Mr. Rivera's 9:06 A.M. diagnosis that 'the export endpoint is rebuilding the billing-code index on every single click instead of pulling from our hourly cache'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9:06 A.M. のリベラ氏の分析どおり",
                  "answer"
                ],
                [
                  "1時間ごとのキャッシュを使わずクリックのたびに請求コードのインデックスを再構築していることが原因です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q166",
          "family": "f03-q166-vela-clinic-inference",
          "number": 166,
          "docIndex": 0,
          "prompt": "What can be inferred about some of the clinics registered for Thursday's webinar?",
          "skill": "p7.inference",
          "skillTag": "Cross-Message Quantitative Inference",
          "jaSkillTag": "複数発言の数値比較による推論",
          "evidence": [
            "Clinic profiles with more than 2,000 rows time out after 30 seconds.",
            "at least four of them run multi-site dental and urgent-care networks with well over 5,000 appointments a month."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "They have already deployed ChartSync 3.2 across all of their clinics.",
              "explain": "Wrong: Thursday's session is a live walkthrough on the staging server before full rollout, not a post-deployment review.",
              "jaExplain": "誤り: 木曜日の企画はステージング環境を使った機能紹介ウェビナーであり、導入完了の記載はありません。",
              "explainMarks": [
                [
                  "Thursday's session is a live walkthrough on the staging server before full rollout",
                  "trap"
                ],
                [
                  "not a post-deployment review",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ステージング環境を使った機能紹介ウェビナーであり",
                  "trap"
                ],
                [
                  "導入完了の記載はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Their monthly appointment volume is large enough to trigger the current export bug.",
              "explain": "Correct: Combining Mr. O'Connor's threshold (over 2,000 rows time out) with Ms. Al-Mansoor's report (at least four networks exceed 5,000 monthly appointments) proves those clinics would hit the bug.",
              "jaExplain": "正解: 2,000行超でタイムアウトする不具合に対し、登録者のうち少なくとも4名が月間5,000件超の予約を扱う複数拠点のクリニック網を運営しているため、現行仕様では不具合に直面することが推論できます。",
              "explainMarks": [
                [
                  "Combining Mr. O'Connor's threshold (over 2,000 rows time out) with Ms. Al-Mansoor's report (at least four networks exceed 5,000 monthly appointments) proves those clinics would hit the bug",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2,000行超でタイムアウトする不具合に対し",
                  "answer"
                ],
                [
                  "登録者のうち少なくとも4名が月間5,000件超の予約を扱う複数拠点のクリニック網を運営しているため",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They asked Vela Clinical Software to postpone the walkthrough until Tuesday.",
              "explain": "Wrong: Pushing the walkthrough to next Tuesday is Ms. Sakamoto's internal contingency plan if testing stalls, not a client request.",
              "jaExplain": "誤り: 来週火曜日への延期は検証が滞った場合に備えた坂本氏の社内代替案であり、顧客からの要望ではありません。",
              "explainMarks": [
                [
                  "Pushing the walkthrough to next Tuesday is Ms. Sakamoto's internal contingency plan if testing stalls",
                  "trap"
                ],
                [
                  "not a client request",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "検証が滞った場合に備えた坂本氏の社内代替案であり",
                  "trap"
                ],
                [
                  "顧客からの要望ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They have already downloaded the finalized slide deck from the client portal.",
              "explain": "Wrong: At 9:13 A.M., Ms. Al-Mansoor states she is holding off on uploading the finalized slide deck to the client portal.",
              "jaExplain": "誤り: 9:13 A.M. 時点でアルマンスール氏は最終スライド資料のポータル掲載を見合わせていると述べています。",
              "explainMarks": [
                [
                  "At 9:13 A.M",
                  "trap"
                ],
                [
                  "Ms. Al-Mansoor states she is holding off on uploading the finalized slide deck to the client portal",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9:13 A.M. 時点でアルマンスール氏は最終スライド資料のポータル掲載を見合わせていると述べています",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.inference-implied"
        },
        {
          "id": "f03-q167",
          "family": "f03-q167-vela-slide-deck-delay",
          "number": 167,
          "docIndex": 0,
          "prompt": "Why is Ms. Al-Mansoor waiting to upload the finalized slide deck?",
          "skill": "p7.chat-detail",
          "skillTag": "Action Motivation Detail",
          "jaSkillTag": "行動理由の読み取り",
          "evidence": [
            "I will hold off on uploading the finalized slide deck to the client portal so I can record a clean backup screencast of the CSV export once staging is patched."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "She needs Mr. Rivera to verify the billing-code diagrams on her slides.",
              "explain": "Wrong: No diagram review by Mr. Rivera is mentioned; she is waiting solely for his patch to land on staging.",
              "jaExplain": "誤り: リベラ氏によるスライド図表の確認依頼は述べられておらず、彼女は修正パッチのステージング環境への適用を待っているだけです。",
              "explainMarks": [
                [
                  "No diagram review by Mr. Rivera is mentioned",
                  "trap"
                ],
                [
                  "she is waiting solely for his patch to land on staging",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リベラ氏によるスライド図表の確認依頼は述べられておらず",
                  "trap"
                ],
                [
                  "彼女は修正パッチのステージング環境への適用を待っているだけです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She plans to remove the CSV export demonstration from Thursday's agenda.",
              "explain": "Wrong: She wants to record a clean backup screencast of the CSV export, keeping it in the walkthrough.",
              "jaExplain": "誤り: CSVエクスポートの実演を削るのではなく、予備の画面録画を収録する目的です。",
              "explainMarks": [
                [
                  "She wants to record a clean backup screencast of the CSV export",
                  "trap"
                ],
                [
                  "keeping it in the walkthrough",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "CSVエクスポートの実演を削るのではなく",
                  "trap"
                ],
                [
                  "予備の画面録画を収録する目的です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She wants to record a working backup video of the patched export tool first.",
              "explain": "Correct: Paraphrases her 9:13 A.M. message that she is holding off 'so I can record a clean backup screencast of the CSV export once staging is patched'.",
              "jaExplain": "正解: ステージング環境への修正適用後、正常動作するCSVエクスポートの予備画面録画を撮ってから掲載したいためです。",
              "explainMarks": [
                [
                  "her 9:13 A.M. message that she is holding off 'so I can record a clean backup screencast of the CSV export once staging is patched'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ステージング環境への修正適用後",
                  "answer"
                ],
                [
                  "掲載したいためです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The client portal will not accept uploads until attendee reminders are sent.",
              "explain": "Wrong: Holding the reminder e-mail is a separate coordination decision by Ms. Sakamoto, not a portal upload restriction.",
              "jaExplain": "誤り: リマインドメール送信の保留は坂本氏の判断であり、ポータルのシステム制限ではありません。",
              "explainMarks": [
                [
                  "Holding the reminder e-mail is a separate coordination decision by Ms. Sakamoto",
                  "trap"
                ],
                [
                  "not a portal upload restriction",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リマインドメール送信の保留は坂本氏の判断であり",
                  "trap"
                ],
                [
                  "ポータルのシステム制限ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        }
      ]
    },
    {
      "id": "f03-p7-s09",
      "part": 7,
      "family": "f03-p7-set-taybank-wool-mill-article",
      "setType": "single",
      "range": [
        168,
        171
      ],
      "docs": [
        {
          "id": "f03-p7-s09-doc",
          "tabLabel": "Business Article",
          "genre": "article",
          "badge": "MANUFACTURING & SUSTAINABILITY REPORT",
          "title": "Scottish Textile Mill Revitalizes Export Growth Through Closed-Loop Dyeing",
          "meta": [
            [
              "Publication",
              "European Industrial Quarterly"
            ],
            [
              "Date",
              "November 14"
            ],
            [
              "Reporter",
              "Gavin Stewart"
            ]
          ],
          "paragraphs": [
            "DUNDEE - Five years ago, Taybank Heritage Woolens faced mounting pressure from two directions: overseas textile mills were undercutting its tweed prices by nearly a third, while tighter Scottish environmental standards raised the cost of treating dye-house wastewater. [1] Rather than downsizing its century-old factory along the River Tay, managing director Catriona Drummond convinced the company's board to invest 1.8 million pounds in an automated closed-loop water-filtration system.",
            "Completed eighteen months ago, the system captures rinse water from every wool-scouring and dyeing vat, filters out residual pigments through ceramic membranes, and returns purified water back into production at 45 degrees Celsius. Because the recycled water retains most of its thermal energy, the mill has lowered its natural-gas boiler consumption by 42 percent alongside an 84 percent reduction in freshwater intake. [2] The upgrade also eliminated the seasonal water-rationing shutdowns that once forced the dye house to halt orders during dry summer weeks.",
            "Those operational savings quickly translated into unexpected commercial demand. European outerwear labels preparing for mandatory supply-chain carbon disclosures next year have begun auditing their fabric suppliers' water and fuel footprints. [3] Over the past twelve months, Taybank has signed multi-year weaving contracts with three Scandinavian coatmakers and a Milanese tailoring house, pushing annual export revenue up 34 percent to a company record.",
            "To keep pace with the surge in orders, the mill recently launched an accredited eighteen-month apprenticeship program in partnership with Dundee Technical College to train loom technicians and dye-chemistry specialists. [4] Ms. Drummond expects the first cohort of fourteen apprentices to join the main weaving floor full time next autumn, allowing the factory to bring six idle vintage looms back into regular service."
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q168",
          "family": "f03-q168-taybank-prior-pressures",
          "number": 168,
          "docIndex": 0,
          "prompt": "What difficulties did Taybank Heritage Woolens confront five years ago?",
          "skill": "p7.problem-paraphrase",
          "skillTag": "Article Background Problem",
          "jaSkillTag": "記事背景の課題パラフレーズ",
          "evidence": [
            "overseas textile mills were undercutting its tweed prices by nearly a third, while tighter Scottish environmental standards raised the cost of treating dye-house wastewater."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-genre-scanning",
          "options": [
            {
              "key": "A",
              "text": "Lower-priced foreign competitors and costlier wastewater compliance",
              "explain": "Correct: Paraphrases both challenges in paragraph 1: overseas mills undercutting tweed prices by nearly a third and tighter environmental standards raising wastewater treatment costs.",
              "jaExplain": "正解: 海外織物工場による約3割安での価格攻勢と、環境基準厳格化による染色排水処理コスト増という2つの課題と一致します。",
              "explainMarks": [
                [
                  "both challenges in paragraph 1",
                  "cue"
                ],
                [
                  "overseas mills undercutting tweed prices by nearly a third and tighter environmental standards raising wastewater treatment costs",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "環境基準厳格化による染色排水処理コスト増という2つの課題と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A shortage of raw wool supplies and a lack of skilled coatmakers",
              "explain": "Wrong: Neither raw wool shortages nor coatmaker shortages are mentioned; Scandinavian coatmakers are Taybank's new export clients.",
              "jaExplain": "誤り: 羊毛原料の不足は書かれておらず、北欧のコートメーカーは新規取引先です。",
              "explainMarks": [
                [
                  "Neither raw wool shortages nor coatmaker shortages are mentioned",
                  "trap"
                ],
                [
                  "Scandinavian coatmakers are Taybank's new export clients",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "羊毛原料の不足は書かれておらず",
                  "trap"
                ],
                [
                  "北欧のコートメーカーは新規取引先です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Mandatory carbon-disclosure fines from European regulators",
              "explain": "Wrong: Mandatory supply-chain carbon disclosures take effect next year for European outerwear labels; no fines against Taybank are reported.",
              "jaExplain": "誤り: サプライチェーン炭素情報開示は来年から欧州アウターブランドに課される予定であり、Taybank への罰金は記載されていません。",
              "explainMarks": [
                [
                  "Mandatory supply-chain carbon disclosures take effect next year for European outerwear labels",
                  "trap"
                ],
                [
                  "no fines against Taybank are reported",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来年から欧州アウターブランドに課される予定であり",
                  "trap"
                ],
                [
                  "Taybank への罰金は記載されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Mechanical failures across six vintage looms on the main weaving floor",
              "explain": "Wrong: The six vintage looms are currently idle rather than mechanically broken and will re-enter service once the apprentices join next autumn.",
              "jaExplain": "誤り: 6台の旧式織機は故障ではなく休止中であり、実習生の配属により来秋に再稼働する予定です。",
              "explainMarks": [
                [
                  "The six vintage looms are currently idle",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6台の旧式織機は故障ではなく休止中であり",
                  "trap"
                ],
                [
                  "実習生の配属により来秋に再稼働する予定です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q169",
          "family": "f03-q169-taybank-boiler-savings",
          "number": 169,
          "docIndex": 0,
          "prompt": "Why has the mill's natural-gas boiler consumption dropped by 42 percent?",
          "skill": "p7.paraphrase-cause",
          "skillTag": "Process Cause Paraphrase",
          "jaSkillTag": "コスト削減要因の言い換え",
          "evidence": [
            "returns purified water back into production at 45 degrees Celsius. Because the recycled water retains most of its thermal energy, the mill has lowered its natural-gas boiler consumption by 42 percent"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "The company switched from natural-gas boilers to electric water heaters.",
              "explain": "Wrong: No switch to electric water heaters is mentioned; gas boiler usage fell because less reheating is needed.",
              "jaExplain": "誤り: 電気給湯器への置き換えは記載されておらず、ガスボイラー自体の消費量が42%減少した仕組みが説明されています。",
              "explainMarks": [
                [
                  "No switch to electric water heaters is mentioned",
                  "trap"
                ],
                [
                  "gas boiler usage fell because less reheating is needed",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電気給湯器への置き換えは記載されておらず",
                  "trap"
                ],
                [
                  "ガスボイラー自体の消費量が42%減少した仕組みが説明されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The dye house now operates only during cooler months outside summer.",
              "explain": "Wrong: Paragraph 2 states the upgrade actually eliminated dry-summer shutdowns rather than pausing summer production.",
              "jaExplain": "誤り: 夏場に稼働を止めるのではなく、むしろ改修によって夏場の渇水・給水制限に伴う稼働停止が解消されたと述べられています。",
              "explainMarks": [
                [
                  "Paragraph 2 states the upgrade actually eliminated dry-summer shutdowns rather than pausing summer production",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "夏場に稼働を止めるのではなく",
                  "trap"
                ],
                [
                  "むしろ改修によって夏場の渇水・給水制限に伴う稼働停止が解消されたと述べられています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Ceramic membranes allow the vats to dye wool using unheated cold water.",
              "explain": "Wrong: Purified water re-enters production warm at 45 degrees Celsius, retaining thermal energy rather than using cold water.",
              "jaExplain": "誤り: 冷水染色ではなく、セラミック膜でろ過した水が摂氏45度の温水のまま工程へ戻る点が特徴です。",
              "explainMarks": [
                [
                  "Purified water re-enters production warm at 45 degrees Celsius",
                  "trap"
                ],
                [
                  "retaining thermal energy rather than using cold water",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冷水染色ではなく",
                  "trap"
                ],
                [
                  "セラミック膜でろ過した水が摂氏45度の温水のまま工程へ戻る点が特徴です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Filtered rinse water returns to the vats while still retaining most of its heat.",
              "explain": "Correct: Directly paraphrases 'returns purified water back into production at 45 degrees Celsius. Because the recycled water retains most of its thermal energy...'.",
              "jaExplain": "正解: ろ過された再生水が熱エネルギーの大半を保持したまま摂氏45度で工程に戻るため、ボイラーの天然ガス消費が42%減ったと説明されています。",
              "explainMarks": [
                [
                  "'returns purified water back into production at 45 degrees Celsius",
                  "answer"
                ],
                [
                  "the recycled water retains most of its thermal energy...'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ろ過された再生水が熱エネルギーの大半を保持したまま摂氏45度で工程に戻るため",
                  "answer"
                ],
                [
                  "ボイラーの天然ガス消費が42%減ったと説明されています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q170",
          "family": "f03-q170-taybank-college-partnership",
          "number": 170,
          "docIndex": 0,
          "prompt": "What is Taybank Heritage Woolens doing in partnership with Dundee Technical College?",
          "skill": "p7.specific-detail",
          "skillTag": "Partnership Activity Scanning",
          "jaSkillTag": "提携事業の内容確認",
          "evidence": [
            "launched an accredited eighteen-month apprenticeship program in partnership with Dundee Technical College to train loom technicians and dye-chemistry specialists."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "Developing next-generation ceramic filters for European textile factories",
              "explain": "Wrong: The college partnership trains factory technicians and dye specialists; no joint filter research is mentioned.",
              "jaExplain": "誤り: セラミック膜の共同開発ではなく、人材育成のための実習プログラムです。",
              "explainMarks": [
                [
                  "The college partnership trains factory technicians and dye specialists",
                  "trap"
                ],
                [
                  "no joint filter research is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "セラミック膜の共同開発ではなく",
                  "trap"
                ],
                [
                  "人材育成のための実習プログラムです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Running an accredited training program for loom and dye specialists",
              "explain": "Correct: Paraphrases 'launched an accredited eighteen-month apprenticeship program in partnership with Dundee Technical College to train loom technicians and dye-chemistry specialists'.",
              "jaExplain": "正解: 織機技術者と染色化学の専門人材を育成する18か月間の認定実習プログラムを共同開設しました。",
              "explainMarks": [
                [
                  "'launched an accredited eighteen-month apprenticeship program in partnership with Dundee Technical College to train loom technicians and dye-chemistry specialists'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "織機技術者と染色化学の専門人材を育成する18か月間の認定実習プログラムを共同開設しました",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Auditing the water and fuel footprints of Scandinavian outerwear brands",
              "explain": "Wrong: European outerwear labels are auditing their fabric suppliers like Taybank, not being audited by Dundee Technical College.",
              "jaExplain": "誤り: 水や燃料のフットプリント監査を行っているのは欧州のアウターブランド側であり、Dundee Technical College が監査するわけではありません。",
              "explainMarks": [
                [
                  "European outerwear labels are auditing their fabric suppliers like Taybank",
                  "trap"
                ],
                [
                  "not being audited by Dundee Technical College",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "欧州のアウターブランド側であり",
                  "trap"
                ],
                [
                  "Dundee Technical College が監査するわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Restoring six vintage looms for display at an industrial heritage museum",
              "explain": "Wrong: The six idle vintage looms will be brought back into regular production at Taybank's main weaving floor.",
              "jaExplain": "誤り: 博物館展示用ではなく、工場の主織機フロアで通常生産へ復帰させる計画です。",
              "explainMarks": [
                [
                  "The six idle vintage looms will be brought back into regular production at Taybank's main weaving floor",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "博物館展示用ではなく",
                  "trap"
                ],
                [
                  "工場の主織機フロアで通常生産へ復帰させる計画です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q171",
          "family": "f03-q171-taybank-sentence-insertion",
          "number": 171,
          "docIndex": 0,
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Because Taybank can furnish third-party metered records proving both reductions, the mill now clears those strict vendor audits in a fraction of the usual time.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "evidence": [
            "European outerwear labels preparing for mandatory supply-chain carbon disclosures next year have begun auditing their fabric suppliers' water and fuel footprints. [3] Over the past twelve months, Taybank has signed multi-year weaving contracts with three Scandinavian coatmakers and a Milanese tailoring house"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Paragraph 1 has not yet introduced either the water/fuel reductions ('both reductions') or any supplier audits ('those strict vendor audits').",
              "jaExplain": "誤り: 第1段落では水・燃料削減（both reductions）もベンダー監査（those strict vendor audits）も未登場のため指示語がつながりません。",
              "explainMarks": [
                [
                  "Paragraph 1 has not yet introduced either the water/fuel reductions ('both reductions') or any supplier audits",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1段落では水・燃料削減（both reductions）もベンダー監査（those strict vendor audits）も未登場のため指示語がつながりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Wrong: Paragraph 2 reports the gas and freshwater reductions, but no vendor audits have been mentioned yet, leaving 'those strict vendor audits' without an antecedent.",
              "jaExplain": "誤り: 第2段落には削減実績は出ているものの監査の話がまだ登場していないため、those strict vendor audits の先行詞がありません。",
              "explainMarks": [
                [
                  "Paragraph 2 reports the gas and freshwater reductions",
                  "trap"
                ],
                [
                  "no vendor audits have been mentioned yet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出ているものの監査の話がまだ登場していないため",
                  "trap"
                ],
                [
                  "those strict vendor audits の先行詞がありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Correct: 'those strict vendor audits' refers directly back to outerwear labels 'auditing their fabric suppliers' water and fuel footprints', 'both reductions' ties to water and fuel savings, and clearing audits rapidly bridges smoothly into signing multi-year European contracts in the next sentence.",
              "jaExplain": "正解: 直前の「欧州アウターブランドによる生地供給業者の水・燃料フットプリント監査」を those strict vendor audits で受け、短期間で監査を通過できた結果として直後の複数年輸出契約締結へと論理的につながります。",
              "explainMarks": [
                [
                  "'those strict vendor audits' refers directly back to outerwear labels 'auditing their fabric suppliers' water and fuel footprints'",
                  "answer"
                ],
                [
                  "'both reductions' ties to water and fuel savings",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直前の「欧州アウターブランドによる生地供給業者の水・燃料フットプリント監査」を those strict vendor audits で受け",
                  "cue"
                ],
                [
                  "短期間で監査を通過できた結果として直後の複数年輸出契約締結へと論理的につながります",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Paragraph 4 focuses exclusively on the Dundee Technical College apprenticeship program and bringing idle looms back online; inserting a vendor-audit sentence splits the apprentices' introduction from Ms. Drummond's forecast for the first cohort.",
              "jaExplain": "誤り: 第4段落は実習プログラムと旧式織機再稼働の話題であり、ここに監査通過の文を入れると実習生第1期生の記述と分断されてしまいます。",
              "explainMarks": [
                [
                  "Paragraph 4 focuses exclusively on the Dundee Technical College apprenticeship program and bringing idle looms back online",
                  "trap"
                ],
                [
                  "inserting a vendor-audit sentence splits the apprentices' introduction from Ms. Drummond's forecast for the first cohort",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第4段落は実習プログラムと旧式織機再稼働の話題であり",
                  "trap"
                ],
                [
                  "ここに監査通過の文を入れると実習生第1期生の記述と分断されてしまいます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.sentence-insertion"
        }
      ]
    },
    {
      "id": "f03-p7-s10",
      "part": 7,
      "family": "f03-p7-set-kauri-rail-update-email",
      "setType": "single",
      "range": [
        172,
        175
      ],
      "docs": [
        {
          "id": "f03-p7-s10-doc",
          "tabLabel": "Customer E-Mail",
          "genre": "email",
          "badge": "ANNUAL PASS HOLDER UPDATE · KAURI REGIONAL RAIL",
          "title": "2026 Service Milestones & SmartTap Card Upgrade Guide",
          "meta": [
            [
              "To",
              "All Kauri Regional Rail Annual Pass Holders"
            ],
            [
              "From",
              "Aroha Te Whaiti, Chief Customer Officer, Kauri Regional Rail"
            ],
            [
              "Date",
              "January 15"
            ],
            [
              "Subject",
              "2026 Service Milestones & SmartTap Card Upgrade Guide"
            ]
          ],
          "paragraphs": [
            "Dear Valued Commuter,",
            "As we begin a new operating year across the Wellington metropolitan corridor, I want to thank you for riding with Kauri Regional Rail and highlight several milestones achieved over the past twelve months. Thanks to the completion of double-tracking between Upper Hutt and Trentham, weekday peak-hour on-time performance climbed from 89.4 percent to 96.2 percent, while introducing four refurbished electric trainsets raised morning seating capacity on the Kapiti Line by 18 percent. [1]",
            "Our next major step begins on March 1, when Kauri Regional Rail retires legacy magnetic-stripe commuter passes in favor of contactless SmartTap cards and mobile NFC wallets. Because SmartTap readers process gate entries in under half a second, station concourse congestion during the 8:00 A.M. rush should ease markedly. [2] Your active annual pass balance and automatic fare-capping privileges will transfer seamlessly once you link your account online; however, magnetic-stripe cards will stop opening station fare gates after March 31.",
            "To make the changeover effortless, replacement SmartTap cards are being mailed free of charge to the home address listed on every annual pass profile starting February 2. Passengers who prefer an in-person exchange may visit any staffed station ticket window between February 9 and March 28 with photo identification and their current magnetic pass, where agents will transfer any remaining stored credit on the spot. [3] Please note that bike-locker key fobs and suburban park-and-ride parking permits are unaffected by the SmartTap transition and will continue operating under their existing hardware.",
            "Looking ahead to the second half of the year, our engineering teams will install real-time carriage-occupancy displays on all downtown platforms so commuters can see which cars have open seats before a train pulls in. [4] To verify your mailing address before card dispatch begins on February 2, or to register for our January 24 online Q&A forum, please log in to the MyKauri passenger portal.",
            "Warm regards, Aroha Te Whaiti, Chief Customer Officer"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q172",
          "family": "f03-q172-kauri-not-improvement",
          "number": 172,
          "docIndex": 0,
          "prompt": "Which of the following is NOT mentioned as a service upgrade completed or planned by Kauri Regional Rail?",
          "skill": "p7.not-exclusion",
          "skillTag": "NOT / Completed & Planned Upgrades",
          "jaSkillTag": "NOT問題（実施・予定施策の消去）",
          "evidence": [
            "completion of double-tracking between Upper Hutt and Trentham",
            "raised morning seating capacity on the Kapiti Line by 18 percent",
            "bike-locker key fobs and suburban park-and-ride parking permits are unaffected by the SmartTap transition and will continue operating under their existing hardware",
            "install real-time carriage-occupancy displays on all downtown platforms"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Double-tracking the rail section between Upper Hutt and Trentham",
              "explain": "Mentioned: Paragraph 1 notes the completed double-tracking between Upper Hutt and Trentham lifted peak-hour on-time performance to 96.2 percent.",
              "jaExplain": "記載あり: 第1段落で Upper Hutt 〜 Trentham 間の複線化完了により定時運行率が96.2%へ向上したと報告されています。",
              "explainMarks": [
                [
                  "Paragraph 1 notes the completed double-tracking between Upper Hutt and Trentham lifted peak-hour on-time performance to 96.2 percent",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1段落で Upper Hutt 〜 Trentham 間の複線化完了により定時運行率が96.2%へ向上したと報告されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Increasing morning seat availability on the Kapiti Line",
              "explain": "Mentioned: Paragraph 1 reports that adding four refurbished electric trainsets raised morning seating capacity on the Kapiti Line by 18 percent.",
              "jaExplain": "記載あり: 第1段落で改修済み電車4編成の導入により Kapiti 線の朝の座席供給力が18%増えたと記載されています。",
              "explainMarks": [
                [
                  "Paragraph 1 reports that adding four refurbished electric trainsets raised morning seating capacity on the Kapiti Line by 18 percent",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1段落で改修済み電車4編成の導入により Kapiti 線の朝の座席供給力が18%増えたと記載されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Installing downtown platform screens that show seat availability by car",
              "explain": "Mentioned: Paragraph 4 states engineering teams will install real-time carriage-occupancy displays on all downtown platforms in the second half of the year.",
              "jaExplain": "記載あり: 第4段落で今年後半に都心部すべてのホームへリアルタイム車両混雑状況表示器を設置する計画が述べられています。",
              "explainMarks": [
                [
                  "Paragraph 4 states engineering teams will install real-time carriage-occupancy displays on all downtown platforms in the second half of the year",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第4段落で今年後半に都心部すべてのホームへリアルタイム車両混雑状況表示器を設置する計画が述べられています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Replacing suburban park-and-ride parking permit hardware with SmartTap readers",
              "explain": "Correct (NOT mentioned): Paragraph 3 explicitly states that suburban park-and-ride parking permits are unaffected by the SmartTap transition and will continue using their existing hardware.",
              "jaExplain": "正解（言及なし）: 第3段落で郊外パーク＆ライド駐車許可証は SmartTap 移行の影響を受けず現行機器のまま運用を続けると明記されています。",
              "explainMarks": [
                [
                  "Correct (NOT mentioned)",
                  "answer"
                ],
                [
                  "Paragraph 3 explicitly states that suburban park-and-ride parking permits are unaffected by the SmartTap transition and will continue using their existing hardware",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解（言及なし）",
                  "answer"
                ],
                [
                  "第3段落で郊外パーク＆ライド駐車許可証は SmartTap 移行の影響を受けず現行機器のまま運用を続けると明記されています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.not-except-elimination"
        },
        {
          "id": "f03-q173",
          "family": "f03-q173-kauri-vocab-ease",
          "number": 173,
          "docIndex": 0,
          "prompt": "In paragraph 2, the word \"ease\" is closest in meaning to",
          "skill": "p7.vocab-context",
          "skillTag": "Vocabulary-in-Context (ease)",
          "jaSkillTag": "多義語の文脈意味 (ease = lessen)",
          "evidence": [
            "station concourse congestion during the 8:00 A.M. rush should ease markedly."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "shift",
              "explain": "Wrong: Faster contactless gate processing reduces crowding at the 8:00 A.M. rush rather than simply shifting it elsewhere.",
              "jaExplain": "誤り: 非接触改札の高速処理によって朝の混雑が「別の場所・時間へ移る」のではなく、混雑自体が緩和される文脈です。",
              "explainMarks": [
                [
                  "Faster contactless gate processing reduces crowding at the 8:00 A.M. rush rather than simply shifting it elsewhere",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "非接触改札の高速処理によって朝の混雑が「別の場所・時間へ移る」のではなく",
                  "trap"
                ],
                [
                  "混雑自体が緩和される文脈です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "lessen",
              "explain": "Correct: 'Congestion ... should ease markedly' uses the intransitive verb 'ease' meaning to lessen or decrease in severity.",
              "jaExplain": "正解: congestion should ease markedly は「混雑が著しく和らぐ・軽減される（lessen）」という意味の自動詞用法です。",
              "explainMarks": [
                [
                  "'Congestion ... should ease markedly' uses the intransitive verb 'ease' meaning to lessen or decrease in severity",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "congestion should ease markedly は「混雑が著しく和らぐ・軽減される（lessen）」という意味の自動詞用法です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "comfort",
              "explain": "Trap: The transitive meaning of 'ease' (to soothe or comfort a person) does not fit intransitive use with 'congestion' as subject.",
              "jaExplain": "罠: 人を「慰める・安心させる」という他動詞の意味は、主語が congestion（混雑）の文脈に合いません。",
              "explainMarks": [
                [
                  "The transitive meaning of 'ease' (to soothe or comfort a person) does not fit intransitive use with 'congestion' as subject",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "人を「慰める・安心させる」という他動詞の意味は",
                  "trap"
                ],
                [
                  "主語が congestion（混雑）の文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "resume",
              "explain": "Wrong: 'Resume' means to start again, opposite to the goal of relieving morning station congestion.",
              "jaExplain": "誤り: 「再開する」では朝の構内混雑を緩和する狙いと逆の意味になってしまいます。",
              "explainMarks": [
                [
                  "'Resume' means to start again",
                  "trap"
                ],
                [
                  "opposite to the goal of relieving morning station congestion",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「再開する」では朝の構内混雑を緩和する狙いと逆の意味になってしまいます",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.vocab-in-context"
        },
        {
          "id": "f03-q174",
          "family": "f03-q174-kauri-magnetic-expiry-inference",
          "number": 174,
          "docIndex": 0,
          "prompt": "What can be inferred about a commuter who attempts to use a magnetic-stripe pass on April 2?",
          "skill": "p7.date-inference",
          "skillTag": "Cutoff Date Inference",
          "jaSkillTag": "失効期限に基づく推論",
          "evidence": [
            "magnetic-stripe cards will stop opening station fare gates after March 31."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "The commuter will be unable to open station fare gates with that card.",
              "explain": "Correct: Paragraph 2 states magnetic-stripe cards stop opening station fare gates after March 31, so by April 2 the legacy card will no longer grant gate entry.",
              "jaExplain": "正解: 第2段落に3月31日を過ぎると磁気ストライプ式定期券では駅の自動改札が開かなくなると明記されており、4月2日には改札を通過できないと推論できます。",
              "explainMarks": [
                [
                  "Paragraph 2 states magnetic-stripe cards stop opening station fare gates after March 31",
                  "cue"
                ],
                [
                  "by April 2 the legacy card will no longer grant gate entry",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "駅の自動改札が開かなくなると明記されており",
                  "answer"
                ],
                [
                  "4月2日には改札を通過できないと推論できます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The commuter's bike-locker key fob will stop working on the same date.",
              "explain": "Wrong: Paragraph 3 clarifies that bike-locker key fobs are unaffected by the SmartTap transition and keep operating normally.",
              "jaExplain": "誤り: 駐輪ロッカーのキーフォブは移行の影響を受けず従来どおり使えると第3段落で明記されています。",
              "explainMarks": [
                [
                  "Paragraph 3 clarifies that bike-locker key fobs are unaffected by the SmartTap transition and keep operating normally",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "駐輪ロッカーのキーフォブは移行の影響を受けず従来どおり使えると第3段落で明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The commuter can still complete an in-person exchange at any ticket window through April 15.",
              "explain": "Wrong: Paragraph 3 restricts in-person ticket window exchanges to the period between February 9 and March 28.",
              "jaExplain": "誤り: 有人窓口での対面交換期間は2月9日〜3月28日であり、4月2日時点ではすでに終了しています。",
              "explainMarks": [
                [
                  "Paragraph 3 restricts in-person ticket window exchanges to the period between February 9 and March 28",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "有人窓口での対面交換期間は2月9日〜3月28日であり",
                  "trap"
                ],
                [
                  "4月2日時点ではすでに終了しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The commuter will lose automatic fare-capping privileges permanently.",
              "explain": "Wrong: Paragraph 2 states annual pass balances and automatic fare-capping privileges transfer seamlessly once the passenger links their account online.",
              "jaExplain": "誤り: オンラインでアカウント連携を行えば年間パスの残高と運賃上限自動適用特典はそのまま引き継がれます。",
              "explainMarks": [
                [
                  "Paragraph 2 states annual pass balances and automatic fare-capping privileges transfer seamlessly once the passenger links their account online",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "そのまま引き継がれます",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.inference-implied"
        },
        {
          "id": "f03-q175",
          "family": "f03-q175-kauri-sentence-insertion",
          "number": 175,
          "docIndex": 0,
          "patternId": "p7.sentence-insertion",
          "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"During that same counter visit, staff can also assist riders in setting up automatic fare-capping alerts on their smartphone.\"",
          "skill": "p7.sentence-insertion",
          "skillTag": "Part 7 [1]-[4] Sentence Insertion",
          "jaSkillTag": "Part 7 [1]-[4] 文挿入問題",
          "evidence": [
            "Passengers who prefer an in-person exchange may visit any staffed station ticket window between February 9 and March 28 with photo identification and their current magnetic pass, where agents will transfer any remaining stored credit on the spot."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-chat-and-insertion",
          "options": [
            {
              "key": "A",
              "text": "[1]",
              "explain": "Wrong: Paragraph 1 summarizes past track and trainset upgrades and mentions no staffed station counter visit or automatic fare-capping feature.",
              "jaExplain": "誤り: 第1段落は複線化や車両導入の実績紹介であり、窓口訪問（counter visit）も運賃上限通知（fare-capping）もまだ登場していません。",
              "explainMarks": [
                [
                  "Paragraph 1 summarizes past track and trainset upgrades and mentions no staffed station counter visit or automatic fare-capping feature",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1段落は複線化や車両導入の実績紹介であり",
                  "trap"
                ],
                [
                  "窓口訪問（counter visit）も運賃上限通知（fare-capping）もまだ登場していません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "[2]",
              "explain": "Wrong: Position [2] follows gate-reader speed before online account linking and automatic fare-capping are even introduced, and mentions no ticket counter.",
              "jaExplain": "誤り: [2] の位置は改札通過速度の直後であり、有人窓口での交換案内も自動運賃上限機能もまだ述べられていません。",
              "explainMarks": [
                [
                  "Position [2] follows gate-reader speed before online account linking and automatic fare-capping are even introduced",
                  "trap"
                ],
                [
                  "mentions no ticket counter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "[2] の位置は改札通過速度の直後であり",
                  "trap"
                ],
                [
                  "有人窓口での交換案内も自動運賃上限機能もまだ述べられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "[3]",
              "explain": "Correct: \"During that same counter visit\" directly refers back to visiting a staffed station ticket window for an in-person exchange where agents transfer stored credit on the spot.",
              "jaExplain": "正解: \"During that same counter visit\" が直前の「有人駅窓口での対面交換・係員による残高移行」を直接受けており、窓口でスマホ通知設定も手伝ってもらえる流れが自然に接続します。",
              "explainMarks": [
                [
                  "\"During that same counter visit\" directly refers back to visiting a staffed station ticket window for an in-person exchange where agents transfer stored credit on the spot",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "\"During that same counter visit\" が直前の「有人駅窓口での対面交換・係員による残高移行」を直接受けており",
                  "cue"
                ],
                [
                  "窓口でスマホ通知設定も手伝ってもらえる流れが自然に接続します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "[4]",
              "explain": "Wrong: Paragraph 4 discusses future downtown carriage-occupancy displays and logging into the online portal rather than visiting an in-person station ticket counter.",
              "jaExplain": "誤り: 第4段落はホーム上の混雑状況表示器とオンラインポータル案内の段落であり、窓口訪問とはつながりません。",
              "explainMarks": [
                [
                  "Paragraph 4 discusses future downtown carriage-occupancy displays and logging into the online portal rather than visiting an in-person station ticket counter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第4段落はホーム上の混雑状況表示器とオンラインポータル案内の段落であり",
                  "trap"
                ],
                [
                  "窓口訪問とはつながりません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f03-p7-d01",
      "family": "f03-p7-d01-commercial-print-quote",
      "part": 7,
      "setType": "double",
      "range": [
        176,
        180
      ],
      "docs": [
        {
          "id": "f03-d01-doc1",
          "tabLabel": "Document 1: Service Rate Table",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 2 · WEB PAGE & RATE TABLE",
          "title": "Bramble & Press Lithograph - Custom Packaging & Display Rates",
          "subtitle": "Commercial Offset & Digital Production · Indianapolis, Indiana",
          "paragraphs": [
            "Bramble & Press Lithograph produces retail cartons, waterproof product labels, and trade-show displays for independent food and consumer brands across central Indiana. Standard production turnaround is 6 business days from final artwork approval (counting business days Monday through Friday, starting the business day after approval), and every order includes one complimentary digital PDF proof before press setup."
          ],
          "table": {
            "headers": [
              "Item Code",
              "Product & Stock Specification",
              "Minimum Order",
              "Standard Unit Rate",
              "Setup Fee"
            ],
            "rows": [
              [
                "BP-110",
                "Folding Retail Cartons (18-pt Matte Board)",
                "500 units",
                "$1.40 / unit",
                "$125"
              ],
              [
                "BP-225",
                "Oil-Resistant Roll Labels (3 x 4 in.)",
                "1,000 units",
                "$0.30 / unit",
                "$65"
              ],
              [
                "BP-340",
                "Retractable Tabletop Banner Stand (36 x 48 in.)",
                "1 unit",
                "$210 / unit",
                "$0"
              ],
              [
                "BP-455",
                "Embossed Foil Gift Sleeves (24-pt Linen)",
                "500 units",
                "$2.10 / unit",
                "$160"
              ]
            ]
          },
          "bullets": [
            "Volume Discount: Orders of 2,000 or more units of a single label or carton SKU receive a 10% discount on the unit rate (setup fees are not discounted).",
            "Rush Production: Select 3-business-day rush turnaround for an additional flat fee of $195 per order, subject to press availability. Embossed Foil Gift Sleeves (BP-455) are not eligible for rush turnaround due to custom metal die fabrication.",
            "Local Delivery & Pickup: Same-day courier delivery within the Indianapolis metro area is $45 flat, or free on pre-tax orders (including setup fees, after any volume discount) totaling $1,200 or more. Customers may also pick up finished jobs at our Fountain Square loading dock at no charge between 8:00 A.M. and 5:30 P.M., Monday through Friday."
          ],
          "footerNote": "Physical press-printed color proofs are available for $55 each upon request. Submit print-ready CMYK files to Nadia Osei at orders@bramblepress.com."
        },
        {
          "id": "f03-d01-doc2",
          "tabLabel": "Document 2: Client E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 2 OF 2 · CLIENT INQUIRY E-MAIL",
          "title": "Quote Confirmation for Heartland Specialty Food Expo Materials",
          "meta": [
            [
              "From",
              "Tomas Navarro <t.navarro@hearthstonefoods.com>"
            ],
            [
              "To",
              "Nadia Osei <orders@bramblepress.com>"
            ],
            [
              "Date",
              "Monday, March 9"
            ],
            [
              "Subject",
              "Quote Confirmation for Heartland Specialty Food Expo Materials"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Osei,",
            "Hearthstone Spice & Tea Co. is preparing product labels and booth signage for the Heartland Specialty Food Expo in Indianapolis, which opens on Saturday, March 21. We are uploading our print-ready CMYK files today so your prepress team can send the complimentary digital PDF proof right away; we will not require a physical press-printed proof.",
            "Please prepare an itemized quote for 2,500 oil-resistant roll labels (3 x 4 in.) for our new cardamom blend jars, plus 2 retractable tabletop banner stands for our tasting counter. We plan to hold off on ordering embossed foil gift sleeves until our autumn holiday line.",
            "Because our packing crew needs everything labeled before our expo booth setup begins on Friday afternoon, March 20, please confirm whether standard turnaround will be finished in time if we sign off on the proof tomorrow, Tuesday, March 10. Also, since our packing facility is just north of downtown in Carmel, we would like to use your local metro courier delivery rather than picking up the boxes at your Fountain Square loading dock.",
            "Thank you in advance, Tomas Navarro, Brand Marketing Lead"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q176",
          "family": "f03-q176-print-included-proof",
          "number": 176,
          "docIndex": 0,
          "prompt": "According to the rate table page, what is provided at no additional cost with every order?",
          "skill": "p7.detail.included-feature",
          "skillTag": "Rate Table Included Service",
          "jaSkillTag": "料金表の基本付属サービス確認",
          "evidence": [
            "every order includes one complimentary digital PDF proof before press setup"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "A physical press-printed color proof",
              "explain": "Wrong: The footer note in Doc 1 states that physical press-printed color proofs cost $55 each upon request.",
              "jaExplain": "誤り: 文書1の注記では、本機色校正(physical press-printed color proof)は1点$55の有料オプションです。",
              "explainMarks": [
                [
                  "The footer note in Doc 1 states that physical press-printed color proofs cost $55 each upon request",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1の注記では",
                  "trap"
                ],
                [
                  "1点$55の有料オプションです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Same-day courier delivery across the metro area",
              "explain": "Wrong: Doc 1 charges $45 flat for metro courier delivery unless the pre-tax order reaches at least $1,200.",
              "jaExplain": "誤り: 文書1では、税抜合計が$1,200以上でない限り都市圏内の当日宅配便は一律$45がかかります。",
              "explainMarks": [
                [
                  "Doc 1 charges $45 flat for metro courier delivery",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一律$45がかかります",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "One digital PDF proof prior to press setup",
              "explain": "Correct (Doc 1): Paragraph 1 states that every order includes one complimentary digital PDF proof before press setup.",
              "jaExplain": "正解(文書1): 第1段落に、すべての注文に印刷準備前のデジタルPDF校正1回が無料(complimentary)で含まれると明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 1)",
                  "cue"
                ],
                [
                  "Paragraph 1 states that every order includes one complimentary digital PDF proof before press setup",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書1)",
                  "cue"
                ],
                [
                  "すべての注文に印刷準備前のデジタルPDF校正1回が無料(complimentary)で含まれると明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Three-business-day rush production turnaround",
              "explain": "Wrong: Doc 1 lists 3-business-day rush turnaround as an extra $195 flat fee per order.",
              "jaExplain": "誤り: 文書1では3営業日の特急仕上げは1件あたり$195の追加料金が必要です。",
              "explainMarks": [
                [
                  "Doc 1 lists 3-business-day rush turnaround as an extra $195 flat fee per order",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1件あたり$195の追加料金が必要です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q177",
          "family": "f03-q177-print-rush-exclusion",
          "number": 177,
          "docIndex": 0,
          "prompt": "Which item code is NOT eligible for rush production turnaround?",
          "skill": "p7.detail.policy-exclusion",
          "skillTag": "Service Exclusion Lookup",
          "jaSkillTag": "特急対応の除外品目スキャン",
          "evidence": [
            "BP-455",
            "Embossed Foil Gift Sleeves (BP-455) are not eligible for rush turnaround due to custom metal die fabrication."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "BP-455",
              "explain": "Correct (Doc 1): The Rush Production bullet explicitly excludes Embossed Foil Gift Sleeves (BP-455) because of custom metal die fabrication.",
              "jaExplain": "正解(文書1): 特急製造(Rush Production)の項目に、特注の金属型製作が必要なBP-455(エンボス箔ギフトスリーブ)は特急対応の対象外と明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 1)",
                  "cue"
                ],
                [
                  "The Rush Production bullet explicitly excludes Embossed Foil Gift Sleeves (BP-455) because of custom metal die fabrication",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書1)",
                  "cue"
                ],
                [
                  "特急対応の対象外と明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "BP-110",
              "explain": "Wrong: Doc 1 places no rush-turnaround exclusion on BP-110 (Folding Retail Cartons).",
              "jaExplain": "誤り: 文書1では折りたたみ化粧箱(BP-110)は特急対応の対象外とされていません。",
              "explainMarks": [
                [
                  "Doc 1 places no rush-turnaround exclusion on BP-110",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "特急対応の対象外とされていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "BP-225",
              "explain": "Wrong: Oil-Resistant Roll Labels (BP-225) are not excluded from rush turnaround in Doc 1.",
              "jaExplain": "誤り: 文書1では耐油ロールラベル(BP-225)は特急対応の対象外とされていません。",
              "explainMarks": [
                [
                  "Oil-Resistant Roll Labels (BP-225) are not excluded from rush turnaround in Doc 1",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "特急対応の対象外とされていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "BP-340",
              "explain": "Wrong: Retractable Tabletop Banner Stands (BP-340) are not excluded from rush turnaround in Doc 1.",
              "jaExplain": "誤り: 文書1では卓上バナースタンド(BP-340)は特急対応の対象外とされていません。",
              "explainMarks": [
                [
                  "Retractable Tabletop Banner Stands (BP-340) are not excluded from rush turnaround in Doc 1",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "特急対応の対象外とされていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.fine-print-metadata"
        },
        {
          "id": "f03-q178",
          "family": "f03-q178-print-requested-skus",
          "number": 178,
          "docIndex": 1,
          "prompt": "Which item codes is Mr. Navarro requesting for the Heartland Specialty Food Expo?",
          "skill": "p7.cross-doc.product-code-match",
          "skillTag": "Cross-Document SKU Identification",
          "jaSkillTag": "2文書照合（依頼内容から商品コード特定）",
          "evidence": [
            "BP-225",
            "Oil-Resistant Roll Labels (3 x 4 in.)",
            "BP-340",
            "Retractable Tabletop Banner Stand (36 x 48 in.)",
            "2,500 oil-resistant roll labels (3 x 4 in.) for our new cardamom blend jars, plus 2 retractable tabletop banner stands"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "BP-110 and BP-225",
              "explain": "Wrong: Mr. Navarro does not request BP-110 (Folding Retail Cartons) in Doc 2.",
              "jaExplain": "誤り: 文書2でナバロ氏は折りたたみ化粧箱(BP-110)の見積もりを依頼していません。",
              "explainMarks": [
                [
                  "Mr. Navarro does not request BP-110 (Folding Retail Cartons) in Doc 2",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2でナバロ氏は折りたたみ化粧箱(BP-110)の見積もりを依頼していません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "BP-225 and BP-455",
              "explain": "Trap: Doc 2 explicitly states that Hearthstone Spice & Tea Co. will hold off on ordering embossed foil gift sleeves (BP-455) until autumn.",
              "jaExplain": "罠: 文書2でエンボス箔ギフトスリーブ(BP-455)は秋の商品展開まで見送ると明言されています。",
              "explainMarks": [
                [
                  "Doc 2 explicitly states that Hearthstone Spice & Tea Co. will hold off on ordering embossed foil gift sleeves (BP-455) until autumn",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "秋の商品展開まで見送ると明言されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "BP-110 and BP-340",
              "explain": "Wrong: Mr. Navarro requests oil-resistant roll labels (BP-225), not folding retail cartons (BP-110).",
              "jaExplain": "誤り: 依頼品目は化粧箱(BP-110)ではなく耐油ロールラベル(BP-225)とバナースタンド(BP-340)です。",
              "explainMarks": [
                [
                  "Mr. Navarro requests oil-resistant roll labels",
                  "trap"
                ],
                [
                  "not folding retail cartons",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "依頼品目は化粧箱(BP-110)ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "BP-225 and BP-340",
              "explain": "Correct (Doc 1 + Doc 2): Doc 2 requests 2,500 oil-resistant roll labels (3 x 4 in.) and 2 retractable tabletop banner stands, which match BP-225 and BP-340 in Doc 1.",
              "jaExplain": "正解(2文書照合): 文書2で依頼された耐油ロールラベル(3x4インチ)と卓上バナースタンドは、文書1のBP-225およびBP-340に一致します。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 2 requests 2,500 oil-resistant roll labels (3 x 4 in.) and 2 retractable tabletop banner stands",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "文書2で依頼された耐油ロールラベル(3x4インチ)と卓上バナースタンドは",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        },
        {
          "id": "f03-q179",
          "family": "f03-q179-print-order-total-calc",
          "number": 179,
          "docIndex": 1,
          "prompt": "Assuming standard production turnaround, how much will Hearthstone Spice & Tea Co. pay in total before tax, including courier delivery?",
          "skill": "p7.cross-doc.pricing-calculation",
          "skillTag": "Cross-Document Discount & Delivery Math",
          "jaSkillTag": "2文書照合（大口割引・初期費用・配送料の総額計算）",
          "evidence": [
            "$0.30 / unit",
            "$65",
            "$210 / unit",
            "Orders of 2,000 or more units of a single label or carton SKU receive a 10% discount on the unit rate (setup fees are not discounted).",
            "Same-day courier delivery within the Indianapolis metro area is $45 flat, or free on pre-tax orders (including setup fees, after any volume discount) totaling $1,200 or more.",
            "2,500 oil-resistant roll labels (3 x 4 in.) for our new cardamom blend jars, plus 2 retractable tabletop banner stands",
            "local metro courier delivery"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$1,160",
              "explain": "Trap: $1,160 is the pre-tax order subtotal ($675 labels + $65 setup + $420 banners) before adding the $45 courier fee required for orders under $1,200.",
              "jaExplain": "罠: $1,160はラベル($675)+セットアップ費($65)+バナー($420)の小計であり、$1,200未満にかかる配送料$45を足し忘れています。",
              "explainMarks": [
                [
                  "$1,160 is the pre-tax order subtotal ($675 labels + $65 setup + $420 banners) before adding the $45 courier fee required for orders under $1,200",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$1,160はラベル($675)+セットアップ費($65)+バナー($420)の小計であり",
                  "trap"
                ],
                [
                  "$1,200未満にかかる配送料$45を足し忘れています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$1,205",
              "explain": "Correct (Doc 1 + Doc 2): 2,500 BP-225 labels at $0.30 ($750) minus 10% volume discount ($75) = $675, plus $65 setup fee + 2 BP-340 banners ($420) = $1,160; because $1,160 is below $1,200, courier delivery adds $45 for $1,205.",
              "jaExplain": "正解(2文書計算): ラベル2,500枚($750の10%割引=$675)+セットアップ費($65)+バナー2台($420)で小計$1,160となり、$1,200未満のため配送料$45を加算した$1,205が総額です。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "2,500 BP-225 labels at $0.30 ($750) minus 10% volume discount ($75) = $675",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書計算)",
                  "answer"
                ],
                [
                  "ラベル2,500枚($750の10%割引=$675)+セットアップ費($65)+バナー2台($420)で小計$1,160となり",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$1,235",
              "explain": "Trap: Omits the 10% volume discount on the 2,500 labels ($750 + $65 + $420 = $1,235), which would also mistakenly waive the $45 courier charge.",
              "jaExplain": "罠: 2,000枚以上の10%割引を見落として$750+$65+$420=$1,235(送料無料と誤認)としてしまった計算ミスです。",
              "explainMarks": [
                [
                  "Omits the 10% volume discount on the 2,500 labels",
                  "trap"
                ],
                [
                  "would also mistakenly waive the $45 courier charge",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2,000枚以上の10%割引を見落として$750+$65+$420=$1,235(送料無料と誤認)としてしまった計算ミスです",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$1,400",
              "explain": "Trap: Wrongly adds the $195 rush turnaround fee ($1,205 + $195) despite the prompt specifying standard production turnaround.",
              "jaExplain": "罠: 設問が標準納期を前提としているにもかかわらず、特急料金$195を誤って上乗せした金額です。",
              "explainMarks": [
                [
                  "Wrongly adds the $195 rush turnaround fee ($1,205 + $195) despite the prompt specifying standard production turnaround",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "設問が標準納期を前提としているにもかかわらず",
                  "trap"
                ],
                [
                  "特急料金$195を誤って上乗せした金額です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math"
        },
        {
          "id": "f03-q180",
          "family": "f03-q180-print-turnaround-date",
          "number": 180,
          "docIndex": 1,
          "prompt": "If Mr. Navarro approves the digital proof on Tuesday, March 10, on what date will the order be finished under standard turnaround?",
          "skill": "p7.cross-doc.business-day-calendar",
          "skillTag": "Cross-Document Business-Day Count",
          "jaSkillTag": "2文書照合（営業日ベースの納期算出）",
          "evidence": [
            "Standard production turnaround is 6 business days from final artwork approval (counting business days Monday through Friday, starting the business day after approval)",
            "if we sign off on the proof tomorrow, Tuesday, March 10"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "Wednesday, March 18",
              "explain": "Correct (Doc 1 + Doc 2): Counting 6 Monday-through-Friday business days after Tuesday, March 10 yields Wed Mar 11 (1), Thu Mar 12 (2), Fri Mar 13 (3), Mon Mar 16 (4), Tue Mar 17 (5), and Wed Mar 18 (6).",
              "jaExplain": "正解(2文書照合): 3月10日(火)承認の翌営業日から土日を除き6営業日(3/11, 12, 13, 16, 17, 18)を数えると、3月18日(水)に仕上がります。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Counting 6 Monday-through-Friday business days after Tuesday, March 10 yields Wed Mar 11 (1)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "3月18日(水)に仕上がります",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Friday, March 13",
              "explain": "Trap: Friday, March 13 is 3 business days after March 10, matching rush turnaround rather than standard 6-business-day turnaround.",
              "jaExplain": "罠: 3月13日(金)は3営業日後の特急納期であり、標準の6営業日納期ではありません。",
              "explainMarks": [
                [
                  "Friday, March 13 is 3 business days after March 10",
                  "trap"
                ],
                [
                  "matching rush turnaround rather than standard 6-business-day turnaround",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月13日(金)は3営業日後の特急納期であり",
                  "trap"
                ],
                [
                  "標準の6営業日納期ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Monday, March 16",
              "explain": "Trap: Counts 6 calendar days (including Saturday and Sunday) instead of 6 Monday-through-Friday business days as defined in Doc 1.",
              "jaExplain": "罠: 土日を含めた暦日6日後で数えた誤答であり、文書1の平日(月〜金)の営業日カウントに反します。",
              "explainMarks": [
                [
                  "Counts 6 calendar days (including Saturday and Sunday)",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "土日を含めた暦日6日後で数えた誤答であり",
                  "trap"
                ],
                [
                  "文書1の平日(月〜金)の営業日カウントに反します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Friday, March 20",
              "explain": "Trap: Friday, March 20 is when Hearthstone's expo booth setup begins in Doc 2, two days after the standard production finish date.",
              "jaExplain": "罠: 3月20日(金)は文書2のブース設営開始日であり、印刷の完了予定日ではありません。",
              "explainMarks": [
                [
                  "Friday, March 20 is when Hearthstone's expo booth setup begins in Doc 2",
                  "trap"
                ],
                [
                  "two days after the standard production finish date",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3月20日(金)は文書2のブース設営開始日であり",
                  "trap"
                ],
                [
                  "印刷の完了予定日ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math"
        }
      ]
    },
    {
      "id": "f03-p7-d02",
      "family": "f03-p7-d02-library-software-training",
      "part": 7,
      "setType": "double",
      "range": [
        181,
        185
      ],
      "docs": [
        {
          "id": "f03-d02-doc1",
          "tabLabel": "Document 1: Training Notice",
          "genre": "notice",
          "badge": "DOCUMENT 1 OF 2 · STAFF TRAINING NOTICE",
          "title": "Mandatory BiblioCore 4.0 Software Training Schedule",
          "subtitle": "Barton Municipal Library System · Omaha, Nebraska (All 8 Branches)",
          "meta": [
            [
              "To",
              "All Full-Time and Part-Time Library Staff"
            ],
            [
              "From",
              "Miriam Benitez, Director of Branch Operations"
            ],
            [
              "Date",
              "Monday, April 6"
            ]
          ],
          "paragraphs": [
            "Beginning Monday, April 27, all eight branches of the Barton Municipal Library System will transition to BiblioCore 4.0 for patron circulation, interlibrary loans, and digital media cataloging. Every employee must complete the workshop assigned to their job role during the week of April 13 through April 17.",
            "All in-person workshops take place in the Main Branch Learning Lab (Room 204), which has a maximum capacity of 24 workstations. Branch managers must submit staff rosters by Thursday, April 9, so IT can provision individual practice logins. Staff who miss their assigned session must attend the general makeup session on Friday, April 17, or lose checkout-desk access on launch day."
          ],
          "table": {
            "headers": [
              "Session Code",
              "Target Staff Role",
              "Date & Time",
              "Format / Location",
              "Instructor"
            ],
            "rows": [
              [
                "BC-01",
                "Circulation Clerks (Group A: North & East Branches)",
                "Mon, April 13 · 9:00 A.M. - 12:00 P.M.",
                "In-Person · Room 204",
                "Owen McIntyre"
              ],
              [
                "BC-02",
                "Circulation Clerks (Group B: South & West Branches)",
                "Tue, April 14 · 9:00 A.M. - 12:00 P.M.",
                "In-Person · Room 204",
                "Owen McIntyre"
              ],
              [
                "BC-03",
                "Cataloging & Digital Archive Specialists",
                "Wed, April 15 · 1:00 P.M. - 4:30 P.M.",
                "In-Person · Room 204",
                "Priya Subramanian"
              ],
              [
                "BC-04",
                "Branch Managers & Shift Supervisors",
                "Thu, April 16 · 10:00 A.M. - 12:30 P.M.",
                "Live Webinar (Link C)",
                "Miriam Benitez"
              ],
              [
                "BC-05",
                "All Roles (Makeup & Refresher Session)",
                "Fri, April 17 · 1:30 P.M. - 4:00 P.M.",
                "In-Person · Room 204",
                "Owen McIntyre"
              ]
            ]
          },
          "bullets": [
            "Pre-Session Preparation: Attendees must bring their municipal employee badge and review the 12-page Quick-Start PDF posted on the staff intranet before arriving.",
            "Hands-On Assessment: Every workshop ends with a 15-minute sandbox simulation. Staff must score at least 80% on the simulation to earn BiblioCore 4.0 certification."
          ],
          "footerNote": "For assistive workstation accommodations or roster changes after April 9, contact Owen McIntyre at training@bartonlibrary.org."
        },
        {
          "id": "f03-d02-doc2",
          "tabLabel": "Document 2: Survey Summary Memo",
          "genre": "memo",
          "badge": "DOCUMENT 2 OF 2 · POST-TRAINING SUMMARY MEMO",
          "title": "BiblioCore 4.0 Training Attendance & Post-Session Survey Report",
          "meta": [
            [
              "To",
              "Miriam Benitez, Director of Branch Operations"
            ],
            [
              "From",
              "Owen McIntyre, IT Training Coordinator"
            ],
            [
              "Date",
              "Monday, April 20"
            ],
            [
              "Subject",
              "Completion Rates, Simulation Scores, and Follow-Up Actions"
            ]
          ],
          "paragraphs": [
            "Out of 96 eligible staff across all eight branches, 91 employees attended BiblioCore 4.0 training last week. Because 28 South and West Branch clerks registered for Tuesday morning, we had to shift four attendees from that group into Friday afternoon's session to stay within Room 204's workstation limit. Three additional employees returning from medical leave also joined Friday's session, bringing Friday's total attendance to 7 staff members.",
            "Encouragingly, 88 of the 91 attendees passed the sandbox simulation on their first attempt. The remaining three staff members - all from Priya Subramanian's Wednesday afternoon workshop - scored between 72% and 76% due to confusion over the new batch-metadata import tool. Priya has scheduled a 45-minute coaching and retest session with those three employees on Wednesday, April 22, so they can be certified before launch.",
            "In our anonymous post-training survey (82 responses), participants rated the hands-on practice exercises 4.7 out of 5.0, while the written Quick-Start PDF received the lowest score at 3.1 out of 5.0 because several screenshots still displayed an older beta menu layout. Meanwhile, five part-time circulation clerks from the East Branch were unable to attend any session last week due to university exam schedules. I recommend scheduling a supplementary workshop on Saturday morning, April 25, in Room 204 so all five can qualify before Monday's rollout."
          ],
          "bullets": [
            "Action Item 1 (April 21): IT Documentation team will replace outdated beta screenshots in the intranet Quick-Start PDF.",
            "Action Item 2 (April 22): Priya Subramanian conducts batch-metadata coaching and retesting for three Wednesday workshop participants.",
            "Action Item 3 (Pending Approval): Confirm instructor overtime and Room 204 reservation for a supplementary clerk workshop on Saturday, April 25."
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q181",
          "family": "f03-q181-training-missed-penalty",
          "number": 181,
          "docIndex": 0,
          "prompt": "According to the training notice, what happens if an employee misses both their assigned workshop and the April 17 makeup session?",
          "skill": "p7.detail.policy-consequence",
          "skillTag": "Policy Consequence Lookup",
          "jaSkillTag": "研修未受講時の措置確認",
          "evidence": [
            "Staff who miss their assigned session must attend the general makeup session on Friday, April 17, or lose checkout-desk access on launch day."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "They must submit a written waiver from their branch manager by April 9.",
              "explain": "Wrong: April 9 is the deadline for branch managers to submit staff rosters, not waivers for missed sessions.",
              "jaExplain": "誤り: 4月9日は分館長が受講者名簿を提出する期限であり、欠席免除申請の期限ではありません。",
              "explainMarks": [
                [
                  "April 9 is the deadline for branch managers to submit staff rosters",
                  "trap"
                ],
                [
                  "not waivers for missed sessions",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月9日は分館長が受講者名簿を提出する期限であり",
                  "trap"
                ],
                [
                  "欠席免除申請の期限ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They will lose access to the checkout desk on launch day.",
              "explain": "Correct (Doc 1): Paragraph 2 states that employees who miss their assigned session must attend Friday's makeup session or lose checkout-desk access on launch day.",
              "jaExplain": "正解(文書1): 第2段落に、指定枠を欠席し4月17日の補講も受けない職員は導入初日に貸出カウンターへのアクセス権限を失うと明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 1)",
                  "cue"
                ],
                [
                  "Paragraph 2 states that employees who miss their assigned session must attend Friday's makeup session or lose checkout-desk access on launch day",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書1)",
                  "cue"
                ],
                [
                  "指定枠を欠席し4月17日の補講も受けない職員は導入初日に貸出カウンターへのアクセス権限を失うと明記されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They are automatically enrolled in the live webinar on Link C.",
              "explain": "Wrong: The Link C live webinar (BC-04) is specifically for Branch Managers and Shift Supervisors, not an automatic makeup option.",
              "jaExplain": "誤り: Link Cのライブウェビナー(BC-04)は分館長・シフト責任者向けの枠であり、自動振替先ではありません。",
              "explainMarks": [
                [
                  "The Link C live webinar (BC-04) is specifically for Branch Managers and Shift Supervisors",
                  "trap"
                ],
                [
                  "not an automatic makeup option",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "分館長・シフト責任者向けの枠であり",
                  "trap"
                ],
                [
                  "自動振替先ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They must repeat the 15-minute simulation twice on April 27.",
              "explain": "Wrong: Doc 1 mentions no double simulation on April 27; uncertified staff lose checkout-desk access on launch day.",
              "jaExplain": "誤り: 4月27日にシミュレーションを2回受ける規定はなく、未受講者は導入初日に貸出カウンターへのアクセス権限を失います。",
              "explainMarks": [
                [
                  "Doc 1 mentions no double simulation on April 27",
                  "trap"
                ],
                [
                  "uncertified staff lose checkout-desk access on launch day",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4月27日にシミュレーションを2回受ける規定はなく",
                  "trap"
                ],
                [
                  "導入初日に貸出カウンターへのアクセス権限を失います",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q182",
          "family": "f03-q182-survey-pdf-criticism",
          "number": 182,
          "docIndex": 1,
          "prompt": "According to the memo, why did the Quick-Start PDF receive the lowest rating in the post-training survey?",
          "skill": "p7.detail.cause-reason",
          "skillTag": "Survey Feedback Cause",
          "jaSkillTag": "アンケート低評価の原因確認",
          "evidence": [
            "the written Quick-Start PDF received the lowest score at 3.1 out of 5.0 because several screenshots still displayed an older beta menu layout"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "It was posted to the staff intranet too late to read before training.",
              "explain": "Wrong: Doc 2 mentions no late upload; the complaint concerned outdated screenshots inside the PDF.",
              "jaExplain": "誤り: 文書2に掲載遅延の記載はなく、低評価の原因はPDF内の古いスクリーンショットです。",
              "explainMarks": [
                [
                  "Doc 2 mentions no late upload",
                  "trap"
                ],
                [
                  "the complaint concerned outdated screenshots inside the PDF",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2に掲載遅延の記載はなく",
                  "trap"
                ],
                [
                  "低評価の原因はPDF内の古いスクリーンショットです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It left out directions for logging into Room 204 workstations.",
              "explain": "Wrong: Practice logins were provisioned by IT from manager rosters, and login directions are not cited as the PDF's flaw.",
              "jaExplain": "誤り: 練習用ログインはIT部門が名簿をもとに発行しており、ログイン手順の欠落ではなく、PDF内の古いメニュー画面が低評価の理由です。",
              "explainMarks": [
                [
                  "Practice logins were provisioned by IT from manager rosters",
                  "trap"
                ],
                [
                  "login directions are not cited as the PDF's flaw",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "練習用ログインはIT部門が名簿をもとに発行しており",
                  "trap"
                ],
                [
                  "ログイン手順の欠落ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It was too technical for part-time circulation clerks.",
              "explain": "Wrong: Doc 2 cites outdated beta screenshots across survey respondents, not reading difficulty for part-time clerks.",
              "jaExplain": "誤り: パート職員にとって難解だったという記述はなく、低評価の原因は旧ベータ版のスクリーンショットです。",
              "explainMarks": [
                [
                  "Doc 2 cites outdated beta screenshots across survey respondents",
                  "trap"
                ],
                [
                  "not reading difficulty for part-time clerks",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パート職員にとって難解だったという記述はなく",
                  "trap"
                ],
                [
                  "低評価の原因は旧ベータ版のスクリーンショットです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Several of its screenshots showed an outdated menu interface.",
              "explain": "Correct (Doc 2): Paragraph 3 states the Quick-Start PDF scored 3.1 out of 5.0 because several screenshots still displayed an older beta menu layout.",
              "jaExplain": "正解(文書2): 第3段落に、複数のスクリーンショットが旧ベータ版のメニュー画面のままだったため最低評価(3.1/5.0)となったと明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 2)",
                  "cue"
                ],
                [
                  "Paragraph 3 states the Quick-Start PDF scored 3.1 out of 5.0",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書2)",
                  "cue"
                ],
                [
                  "複数のスクリーンショットが旧ベータ版のメニュー画面のままだったため最低評価(3.1/5.0)となったと明記されています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q183",
          "family": "f03-q183-training-retest-role-link",
          "number": 183,
          "docIndex": 1,
          "prompt": "What job role is held by the three employees scheduled for retesting on Wednesday, April 22?",
          "skill": "p7.cross-doc.instructor-to-role",
          "skillTag": "Cross-Document Role Identification",
          "jaSkillTag": "2文書照合（講師・曜日から再試験対象者の職種特定）",
          "evidence": [
            "BC-03",
            "Cataloging & Digital Archive Specialists",
            "Priya Subramanian",
            "The remaining three staff members - all from Priya Subramanian's Wednesday afternoon workshop - scored between 72% and 76%"
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "Cataloging and digital archive specialists",
              "explain": "Correct (Doc 1 + Doc 2): Doc 2 identifies the three retest candidates as attendees of Priya Subramanian's Wednesday afternoon workshop, which Doc 1 lists as BC-03 for Cataloging & Digital Archive Specialists.",
              "jaExplain": "正解(2文書照合): 文書2の再試験対象3名はスブラマニアン氏担当の水曜午後研修の受講者であり、文書1のBC-03「目録・デジタルアーカイブ専門職」に該当します。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 2 identifies the three retest candidates as attendees of Priya Subramanian's Wednesday afternoon workshop",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "スブラマニアン氏担当の水曜午後研修の受講者であり",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "South and West Branch circulation clerks",
              "explain": "Wrong: South and West Branch clerks attended BC-02 on Tuesday morning with Owen McIntyre (with four overflow clerks attending Friday's BC-05).",
              "jaExplain": "誤り: 南・西分館の貸出係は火曜朝(BC-02)と金曜午後(BC-05)のマッキンタイア氏担当枠です。",
              "explainMarks": [
                [
                  "South and West Branch clerks attended BC-02 on Tuesday morning with Owen McIntyre",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "南・西分館の貸出係は火曜朝(BC-02)と金曜午後(BC-05)のマッキンタイア氏担当枠です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Branch managers and shift supervisors",
              "explain": "Wrong: Branch Managers & Shift Supervisors attended Thursday's live webinar (BC-04) led by Miriam Benitez.",
              "jaExplain": "誤り: 分館長・シフト責任者は木曜のベニテス氏担当ウェビナー(BC-04)の対象です。",
              "explainMarks": [
                [
                  "Branch Managers & Shift Supervisors attended Thursday's live webinar (BC-04) led by Miriam Benitez",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "分館長・シフト責任者は木曜のベニテス氏担当ウェビナー(BC-04)の対象です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "East Branch part-time circulation clerks",
              "explain": "Trap: The five East Branch part-time clerks missed all sessions last week and are proposed for a Saturday, April 25 workshop, not the April 22 retest.",
              "jaExplain": "罠: 東分館のパート貸出係5名は先週一度も受講できておらず、4月25日(土)の追加枠の候補であり、4月22日の再試験対象ではありません。",
              "explainMarks": [
                [
                  "The five East Branch part-time clerks missed all sessions last week and are proposed for a Saturday, April 25 workshop",
                  "trap"
                ],
                [
                  "not the April 22 retest",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "東分館のパート貸出係5名は先週一度も受講できておらず",
                  "trap"
                ],
                [
                  "4月25日(土)の追加枠の候補であり",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        },
        {
          "id": "f03-q184",
          "family": "f03-q184-training-room-overflow-link",
          "number": 184,
          "docIndex": 1,
          "prompt": "Why were four South and West Branch clerks reassigned from Tuesday morning's workshop to Friday afternoon's session?",
          "skill": "p7.cross-doc.capacity-overflow",
          "skillTag": "Cross-Document Capacity Limit Link",
          "jaSkillTag": "2文書照合（定員超過による日程振替の理由）",
          "evidence": [
            "Main Branch Learning Lab (Room 204), which has a maximum capacity of 24 workstations",
            "Because 28 South and West Branch clerks registered for Tuesday morning, we had to shift four attendees from that group into Friday afternoon's session to stay within Room 204's workstation limit."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "They were away on medical leave earlier in the week.",
              "explain": "Trap: Three other staff members who joined Friday's session were returning from medical leave, not the four reassigned Tuesday clerks.",
              "jaExplain": "罠: 病欠明けで金曜枠に参加したのは別の職員3名であり、火曜から振り替えられた4名ではありません。",
              "explainMarks": [
                [
                  "Three other staff members who joined Friday's session were returning from medical leave",
                  "trap"
                ],
                [
                  "not the four reassigned Tuesday clerks",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "病欠明けで金曜枠に参加したのは別の職員3名であり",
                  "trap"
                ],
                [
                  "火曜から振り替えられた4名ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They had university exams on Tuesday morning.",
              "explain": "Trap: University exam conflicts affected five part-time clerks from the East Branch, not the South and West Branch group.",
              "jaExplain": "罠: 大学試験と重なったのは東分館のパート貸出係5名であり、南・西分館の4名ではありません。",
              "explainMarks": [
                [
                  "University exam conflicts affected five part-time clerks from the East Branch",
                  "trap"
                ],
                [
                  "not the South and West Branch group",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大学試験と重なったのは東分館のパート貸出係5名であり",
                  "trap"
                ],
                [
                  "南・西分館の4名ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Tuesday's registrations exceeded the 24-workstation limit in Room 204.",
              "explain": "Correct (Doc 1 + Doc 2): Doc 1 states Room 204 holds a maximum of 24 workstations, and Doc 2 explains that 28 South and West Branch clerks registered for Tuesday, requiring 4 to move to Friday.",
              "jaExplain": "正解(2文書照合): 文書1で204号室の端末上限が24台とあり、文書2で火曜朝の申込が28名だったため超過分の4名を金曜枠へ移したと説明されています。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 1 states Room 204 holds a maximum of 24 workstations",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "文書1で204号室の端末上限が24台とあり",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They scored below 80% on their Tuesday morning simulation.",
              "explain": "Wrong: The three staff who scored below 80% (72% to 76%) came from Wednesday's BC-03 workshop, not Tuesday's BC-02.",
              "jaExplain": "誤り: 80%未満だった3名は水曜のBC-03受講者であり、火曜の4名ではありません。",
              "explainMarks": [
                [
                  "The three staff who scored below 80% (72% to 76%) came from Wednesday's BC-03 workshop",
                  "trap"
                ],
                [
                  "not Tuesday's BC-02",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "80%未満だった3名は水曜のBC-03受講者であり",
                  "trap"
                ],
                [
                  "火曜の4名ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        },
        {
          "id": "f03-q185",
          "family": "f03-q185-training-uncertified-count",
          "number": 185,
          "docIndex": 1,
          "prompt": "Based on both documents, how many eligible staff members had NOT yet earned BiblioCore 4.0 certification as of Monday, April 20?",
          "skill": "p7.cross-doc.cohort-subtraction",
          "skillTag": "Cross-Document Uncertified Count",
          "jaSkillTag": "2文書照合（未認定職員の総数算出）",
          "evidence": [
            "Staff must score at least 80% on the simulation to earn BiblioCore 4.0 certification.",
            "Out of 96 eligible staff across all eight branches, 91 employees attended BiblioCore 4.0 training last week.",
            "Encouragingly, 88 of the 91 attendees passed the sandbox simulation on their first attempt."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "3",
              "explain": "Trap: Counts only the 3 Wednesday attendees who scored below 80% (72%-76%), omitting the 5 East Branch clerks who have not attended training yet.",
              "jaExplain": "罠: シミュレーション不合格の3名だけを数えており、未受講の東分館職員5名を見落としています。",
              "explainMarks": [
                [
                  "Counts only the 3 Wednesday attendees who scored below 80%",
                  "trap"
                ],
                [
                  "omitting the 5 East Branch clerks who have not attended training yet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シミュレーション不合格の3名だけを数えており",
                  "trap"
                ],
                [
                  "未受講の東分館職員5名を見落としています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "5",
              "explain": "Trap: Counts only the 5 untrained East Branch clerks (96 - 91), overlooking the 3 trained specialists who have not yet met the 80% certification score.",
              "jaExplain": "罠: 未受講の5名(96-91)だけを数えており、合格点80%に未達で再試験待ちの3名を含めていません。",
              "explainMarks": [
                [
                  "Counts only the 5 untrained East Branch clerks",
                  "trap"
                ],
                [
                  "overlooking the 3 trained specialists who have not yet met the 80% certification score",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未受講の5名(96-91)だけを数えており",
                  "trap"
                ],
                [
                  "合格点80%に未達で再試験待ちの3名を含めていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "7",
              "explain": "Trap: 7 was the total number of staff who attended Friday's makeup session (4 overflow + 3 medical leave), not the uncertified total.",
              "jaExplain": "罠: 7名は金曜補講の受講者総数(振替4名+病欠明け3名)であり、未認定者数ではありません。",
              "explainMarks": [
                [
                  "7 was the total number of staff who attended Friday's makeup session",
                  "trap"
                ],
                [
                  "not the uncertified total",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "7名は金曜補講の受講者総数(振替4名+病欠明け3名)であり",
                  "trap"
                ],
                [
                  "未認定者数ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "8",
              "explain": "Correct (Doc 1 + Doc 2): Doc 1 requires at least 80% on the simulation for certification. Out of 96 eligible staff in Doc 2, only 88 passed (96 - 88 = 8 uncertified: 3 awaiting the April 22 retest + 5 untrained East Branch clerks).",
              "jaExplain": "正解(2文書照合): 認定には80%以上の合格が必要(文書1)。対象96名中、初回合格は88名(文書2)のため、4月20日時点の未認定者は96-88=8名(再試験待ち3名+未受講5名)です。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 1 requires at least 80% on the simulation for certification",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "認定には80%以上の合格が必要(文書1)",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.quantitative-date-math"
        }
      ]
    },
    {
      "id": "f03-p7-t01",
      "family": "f03-p7-t01-symposium-invoice-adjustment",
      "part": 7,
      "setType": "triple",
      "range": [
        186,
        190
      ],
      "docs": [
        {
          "id": "f03-t01-doc1",
          "tabLabel": "Document 1: Symposium Flyer",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 3 · SYMPOSIUM REGISTRATION FLYER",
          "title": "Delaware Valley Architecture & Urban Timber Symposium - Rates & Workshops",
          "subtitle": "Arch Street Design Forum, Philadelphia · Thursday, October 15 - Friday, October 16",
          "paragraphs": [
            "Join structural engineers, urban planners, and architects for two days of keynote lectures, mass-timber fabrication tours, and continuing-education workshops in Center City Philadelphia. Every 2-Day Full-Symposium Pass covers both conference days, morning coffee service, and Thursday's keynote luncheon."
          ],
          "table": {
            "headers": [
              "Item Code",
              "Registration Option",
              "Early-Bird Rate (by Sept 18)",
              "Standard Rate (after Sept 18)"
            ],
            "rows": [
              [
                "AT-FULL",
                "2-Day Full-Symposium Pass (Oct 15-16)",
                "$420",
                "$510"
              ],
              [
                "AT-DAY1",
                "Single-Day Pass (Thursday, Oct 15 Only)",
                "$250",
                "$300"
              ],
              [
                "AT-WKS1",
                "Workshop A: Acoustic Mass-Timber Flooring (Thu 2:00 P.M.)",
                "$95",
                "$115"
              ],
              [
                "AT-WKS2",
                "Workshop B: Fire-Rating Code Compliance Lab (Fri 10:00 A.M.)",
                "$110",
                "$130"
              ],
              [
                "AT-TOUR",
                "Off-Site Millwork Fabrication Bus Tour (Fri 2:30 P.M.)",
                "$65",
                "$80"
              ]
            ]
          },
          "bullets": [
            "Guild Member Discount: Active members of the Mid-Atlantic Timber Guild receive $50 off each 2-Day Full-Symposium Pass (AT-FULL) only; single-day passes and add-ons are not discounted.",
            "Transfers & Cancellations: Paid attendees may transfer a registration to a colleague from the same firm at no transfer fee up to Friday, October 9. Add-on workshops or tours canceled on or before Friday, October 2 receive a 100% refund of the fee paid; cancellations after October 2 are non-refundable.",
            "Late Add-On Pricing: Any workshop or tour added to an existing registration after September 18 is billed at the Standard Rate."
          ],
          "footerNote": "Continuing-education certificates (8 AIA credits for Full Pass; 2 credits per workshop) are e-mailed within five business days after the event. Contact Clara Bergstrom at registration@matimberguild.org."
        },
        {
          "id": "f03-t01-doc2",
          "tabLabel": "Document 2: Registration Invoice",
          "genre": "invoice",
          "badge": "DOCUMENT 2 OF 3 · REGISTRATION INVOICE",
          "title": "Registration Invoice #MATG-4418",
          "meta": [
            [
              "Firm",
              "Vance & Kouri Architects (Wilmington, DE)"
            ],
            [
              "Primary Contact",
              "Sami Kouri (Guild Member #M-8821)"
            ],
            [
              "Invoice Date",
              "Monday, September 14"
            ],
            [
              "Payment Status",
              "Paid in Full via Firm ACH Transfer"
            ]
          ],
          "paragraphs": [
            "Thank you for registering for the Delaware Valley Architecture & Urban Timber Symposium. Please cite Invoice #MATG-4418 when requesting schedule changes or substitutions."
          ],
          "table": {
            "headers": [
              "Attendee",
              "Item Code",
              "Description",
              "Rate Applied"
            ],
            "rows": [
              [
                "Sami Kouri",
                "AT-FULL",
                "2-Day Full-Symposium Pass (Early-Bird)",
                "$420"
              ],
              [
                "Sami Kouri",
                "AT-WKS1",
                "Workshop A: Acoustic Mass-Timber Flooring",
                "$95"
              ],
              [
                "Sami Kouri",
                "AT-TOUR",
                "Off-Site Millwork Fabrication Bus Tour",
                "$65"
              ],
              [
                "Evelyn Cho",
                "AT-FULL",
                "2-Day Full-Symposium Pass (Early-Bird)",
                "$420"
              ],
              [
                "Evelyn Cho",
                "AT-WKS2",
                "Workshop B: Fire-Rating Code Compliance Lab",
                "$110"
              ]
            ]
          },
          "bullets": [
            "Gross Subtotal: $1,110",
            "Guild Member Discount (1 Active Member - Sami Kouri): -$50",
            "Total Paid on September 14: $1,060"
          ],
          "footerNote": "Note: Evelyn Cho is not currently listed as an active Guild member; her pass was billed at the full Early-Bird rate."
        },
        {
          "id": "f03-t01-doc3",
          "tabLabel": "Document 3: Adjustment E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · REGISTRATION CHANGE E-MAIL",
          "title": "Schedule Adjustments for Invoice #MATG-4418",
          "meta": [
            [
              "From",
              "Sami Kouri <s.kouri@vancekouri.com>"
            ],
            [
              "To",
              "Clara Bergstrom <registration@matimberguild.org>"
            ],
            [
              "Date",
              "Wednesday, September 30"
            ],
            [
              "Subject",
              "Schedule Adjustments for Invoice #MATG-4418"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Bergstrom,",
            "I am writing to request two immediate updates to our firm's registration under Invoice #MATG-4418 for next month's symposium in Philadelphia.",
            "First, a municipal zoning hearing in Wilmington was just rescheduled to Friday afternoon, October 16, so I can no longer attend the Off-Site Millwork Fabrication Bus Tour. Since today is still ahead of your cancellation cutoff, please cancel my seat on the Friday bus tour and apply the refund toward our account.",
            "Second, Evelyn Cho would like to add the Thursday afternoon acoustic flooring workshop to her schedule so she can earn additional AIA continuing-education credits before her annual license renewal. Separately, if our Wilmington hearing expands to cover Thursday as well, I will need to transfer my entire registration to our senior associate, Marcus Bell. I will know for certain by Tuesday, October 6, and will write immediately if that substitution becomes necessary.",
            "Could you please send an updated invoice showing the net additional payment due after canceling my Friday bus tour and adding Evelyn's Thursday workshop?",
            "Best regards, Sami Kouri, Principal Architect"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q186",
          "family": "f03-q186-symposium-pass-inclusions",
          "number": 186,
          "docIndex": 0,
          "prompt": "According to the symposium flyer, what is included with a 2-Day Full-Symposium Pass?",
          "skill": "p7.detail.included-feature",
          "skillTag": "Flyer Included Benefits Scan",
          "jaSkillTag": "チラシの基本特典スキャン",
          "evidence": [
            "Every 2-Day Full-Symposium Pass covers both conference days, morning coffee service, and Thursday's keynote luncheon."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Morning coffee service and Thursday's keynote luncheon",
              "explain": "Correct (Doc 1): Paragraph 1 states that every 2-Day Full-Symposium Pass includes both conference days, morning coffee service, and Thursday's keynote luncheon.",
              "jaExplain": "正解(文書1): 第1段落に、2日間フルパスには両日の参加、朝のコーヒーサービス、木曜の基調講演昼食会が含まれると明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 1)",
                  "cue"
                ],
                [
                  "Paragraph 1 states that every 2-Day Full-Symposium Pass includes both conference days",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書1)",
                  "cue"
                ],
                [
                  "2日間フルパスには両日の参加",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Admission to one optional continuing-education workshop",
              "explain": "Wrong: Both workshops (AT-WKS1 and AT-WKS2) are priced separately as paid add-ons in Doc 1.",
              "jaExplain": "誤り: ワークショップA・B(AT-WKS1・AT-WKS2)はいずれも別料金の追加オプションです。",
              "explainMarks": [
                [
                  "Both workshops (AT-WKS1 and AT-WKS2) are priced separately as paid add-ons in Doc 1",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "いずれも別料金の追加オプションです",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A complimentary seat on the Friday fabrication bus tour",
              "explain": "Wrong: The Friday bus tour (AT-TOUR) is a separate paid add-on ($65 Early-Bird / $80 Standard).",
              "jaExplain": "誤り: 金曜の工場見学バスツアー(AT-TOUR)は別料金(早割$65/通常$80)です。",
              "explainMarks": [
                [
                  "The Friday bus tour (AT-TOUR) is a separate paid",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別料金(早割$65/通常$80)です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A $50 discount on any workshop added before September 18",
              "explain": "Wrong: Doc 1 explicitly states the $50 Guild Member Discount applies to AT-FULL passes only, not add-ons.",
              "jaExplain": "誤り: $50の会員割引はAT-FULL本体のみ対象で、ワークショップ等の追加オプションには適用されません。",
              "explainMarks": [
                [
                  "Doc 1 explicitly states the $50 Guild Member Discount applies to AT-FULL passes only",
                  "trap"
                ],
                [
                  "not add-ons",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ワークショップ等の追加オプションには適用されません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q187",
          "family": "f03-q187-symposium-member-discount-reason",
          "number": 187,
          "docIndex": 1,
          "prompt": "Why was only one $50 Guild Member Discount applied to Invoice #MATG-4418?",
          "skill": "p7.cross-doc.discount-eligibility",
          "skillTag": "Cross-Document Discount Eligibility",
          "jaSkillTag": "2文書照合（会員割引が1名分のみの理由）",
          "evidence": [
            "Active members of the Mid-Atlantic Timber Guild receive $50 off each 2-Day Full-Symposium Pass (AT-FULL) only",
            "Note: Evelyn Cho is not currently listed as an active Guild member; her pass was billed at the full Early-Bird rate."
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "The discount is restricted to one pass per architecture firm.",
              "explain": "Wrong: Doc 1 states active members receive $50 off each AT-FULL pass with no per-firm cap.",
              "jaExplain": "誤り: 文書1では会員資格を持つ各参加者のAT-FULLに割引が適用され、1社1名上限の制限はありません。",
              "explainMarks": [
                [
                  "Doc 1 states active members receive $50 off each AT-FULL pass with no per-firm cap",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1では会員資格を持つ各参加者のAT-FULLに割引が適用され",
                  "trap"
                ],
                [
                  "1社1名上限の制限はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Evelyn Cho registered for a single-day pass rather than a full pass.",
              "explain": "Wrong: Doc 2's itemized table shows Evelyn Cho registered for AT-FULL (2-Day Full-Symposium Pass).",
              "jaExplain": "誤り: 文書2の明細表ではエヴリン・チョー氏もAT-FULL(2日間フルパス)を申し込んでいます。",
              "explainMarks": [
                [
                  "Doc 2's itemized table shows Evelyn Cho registered for AT-FULL",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2の明細表ではエヴリン・チョー氏もAT-FULL(2日間フルパス)を申し込んでいます",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Evelyn Cho is not listed as an active Guild member.",
              "explain": "Correct (Doc 1 + Doc 2): Doc 1 limits the $50 discount to active Guild members, and Doc 2's footer note confirms Evelyn Cho is not listed as an active member (only Sami Kouri holds Member #M-8821).",
              "jaExplain": "正解(2文書照合): 文書1で割引対象は有効会員(active members)に限定されており、文書2の注記でチョー氏は有効会員として登録されていないため割引対象外と明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 1 limits the $50 discount to active Guild members",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "文書1で割引対象は有効会員(active members)に限定されており",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Invoice #MATG-4418 was paid after the September 18 Early-Bird deadline.",
              "explain": "Wrong: Doc 2 shows Invoice #MATG-4418 was dated and paid on Monday, September 14, four days before the September 18 cutoff.",
              "jaExplain": "誤り: 請求書の日付・支払日は9月14日であり、9月18日の早割締切前です。",
              "explainMarks": [
                [
                  "Doc 2 shows Invoice #MATG-4418 was dated and paid on Monday, September 14",
                  "trap"
                ],
                [
                  "four days before the September 18 cutoff",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求書の日付・支払日は9月14日であり",
                  "trap"
                ],
                [
                  "9月18日の早割締切前です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.fine-print-metadata"
        },
        {
          "id": "f03-q188",
          "family": "f03-q188-symposium-net-balance-3doc",
          "number": 188,
          "docIndex": 2,
          "prompt": "After Ms. Bergstrom processes the two changes requested on September 30, how much additional payment will Vance & Kouri Architects owe?",
          "skill": "p7.cross-doc.3doc-invoice-math",
          "skillTag": "3-Document Net Balance Calculation",
          "jaSkillTag": "3文書統合計算（キャンセル返金と追加申込の差額精算）",
          "evidence": [
            "AT-WKS1",
            "$115",
            "Add-on workshops or tours canceled on or before Friday, October 2 receive a 100% refund of the fee paid",
            "Any workshop or tour added to an existing registration after September 18 is billed at the Standard Rate.",
            "AT-TOUR",
            "$65",
            "Wednesday, September 30",
            "cancel my seat on the Friday bus tour",
            "Evelyn Cho would like to add the Thursday afternoon acoustic flooring workshop"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$30",
              "explain": "Trap: Applies the Early-Bird rate ($95) instead of the Standard Rate ($115) for Evelyn's added workshop ($95 - $65 = $30), overlooking Doc 1's post-September 18 add-on rule.",
              "jaExplain": "罠: 9月30日追加のワークショップに早割料金($95)を誤用して$95-$65=$30とした計算ミスです。9月18日の早割締切後の追加は通常料金($115)になります。",
              "explainMarks": [
                [
                  "Applies the Early-Bird rate ($95)",
                  "trap"
                ],
                [
                  "overlooking Doc 1's post-September 18 add-on rule",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9月30日追加のワークショップに早割料金($95)を誤用して$95-$65=$30とした計算ミスです",
                  "trap"
                ],
                [
                  "通常料金($115)になります",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$50",
              "explain": "Correct (3-Doc Synthesis): Canceling Sami's AT-TOUR on Sept 30 (before Oct 2, Doc 1) refunds 100% of the $65 Early-Bird fee paid (Doc 2). Adding AT-WKS1 for Evelyn on Sept 30 (after Sept 18, Doc 3) costs the $115 Standard Rate (Doc 1). Net additional balance due = $115 - $65 = $50.",
              "jaExplain": "正解(3文書統合): 10月2日の締切前にバスツアーを取り消したため実支払額$65(文書2)が全額返金され(文書1)、9月18日の早割締切後のワークショップA追加(文書3)は通常料金$115(文書1)となるため、差額$115-$65=$50の追加支払いとなります。",
              "explainMarks": [
                [
                  "Correct (3-Doc Synthesis)",
                  "answer"
                ],
                [
                  "Canceling Sami's AT-TOUR on Sept 30 (before Oct 2, Doc 1) refunds 100% of the $65 Early-Bird fee paid",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(3文書統合)",
                  "answer"
                ],
                [
                  "10月2日の締切前にバスツアーを取り消したため",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$35",
              "explain": "Trap: Refunds the Standard Rate ($80) for AT-TOUR instead of the $65 Early-Bird fee Sami actually paid on Doc 2 ($115 - $80 = $35).",
              "jaExplain": "罠: バスツアーの返金額を実支払額$65(文書2)ではなく通常料金$80で計算してしまった誤算($115-$80=$35)です。",
              "explainMarks": [
                [
                  "Refunds the Standard Rate ($80) for AT-TOUR",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バスツアーの返金額を実支払額$65(文書2)ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$115",
              "explain": "Trap: Charges the $115 Standard Rate for Evelyn's added workshop without subtracting the $65 refund owed for Sami's timely cancellation.",
              "jaExplain": "罠: ワークショップ追加料金$115のみを計上し、期限内キャンセルによるバスツアー返金$65を差し引き忘れています。",
              "explainMarks": [
                [
                  "Charges the $115 Standard Rate for Evelyn's added workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ワークショップ追加料金$115のみを計上し",
                  "trap"
                ],
                [
                  "期限内キャンセルによるバスツアー返金$65を差し引き忘れています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc"
        },
        {
          "id": "f03-q189",
          "family": "f03-q189-symposium-transfer-policy",
          "number": 189,
          "docIndex": 2,
          "prompt": "What is indicated about transferring Mr. Kouri's registration to Marcus Bell?",
          "skill": "p7.cross-doc.deadline-eligibility",
          "skillTag": "Cross-Document Transfer Rule",
          "jaSkillTag": "2文書照合（同僚への名義変更ルールと期限確認）",
          "evidence": [
            "Paid attendees may transfer a registration to a colleague from the same firm at no transfer fee up to Friday, October 9.",
            "I will know for certain by Tuesday, October 6, and will write immediately if that substitution becomes necessary."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "It is not permitted because the original pass was bought at the Early-Bird rate.",
              "explain": "Wrong: Doc 1 allows any paid attendee to transfer a registration to a same-firm colleague through October 9 regardless of Early-Bird pricing.",
              "jaExplain": "誤り: 文書1では早割購入かどうかにかかわらず、10月9日まで同一事務所の同僚へ名義変更が可能です。",
              "explainMarks": [
                [
                  "Doc 1 allows any paid attendee to transfer a registration to a same-firm colleague through October 9 regardless of Early-Bird pricing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1では早割購入かどうかにかかわらず",
                  "trap"
                ],
                [
                  "10月9日まで同一事務所の同僚へ名義変更が可能です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It must be finalized on or before Friday, October 2.",
              "explain": "Trap: October 2 is the 100% refund cutoff for canceling add-on workshops or tours; colleague transfers are permitted up to Friday, October 9.",
              "jaExplain": "罠: 10月2日は追加オプションの全額返金期限であり、同僚への名義変更期限は10月9日(金)です。",
              "explainMarks": [
                [
                  "October 2 is the 100% refund cutoff for canceling add-on workshops or tours",
                  "trap"
                ],
                [
                  "colleague transfers are permitted up to Friday, October 9",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10月2日は追加オプションの全額返金期限であり",
                  "trap"
                ],
                [
                  "同僚への名義変更期限は10月9日(金)です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It has already been completed because the zoning hearing expanded to Thursday.",
              "explain": "Wrong: Doc 3 states Mr. Kouri will only need the transfer if the hearing expands to Thursday and will not know until October 6.",
              "jaExplain": "誤り: 文書3では公聴会が木曜まで延びた場合のみ名義変更する予定であり、確定は10月6日と述べられています。",
              "explainMarks": [
                [
                  "Doc 3 states Mr. Kouri will only need the transfer if the hearing expands to Thursday and will not know until October 6",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "公聴会が木曜まで延びた場合のみ名義変更する予定であり",
                  "trap"
                ],
                [
                  "確定は10月6日と述べられています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It can be processed without a transfer fee if requested on October 6.",
              "explain": "Correct (Doc 1 + Doc 3): Doc 1 allows fee-free transfers to a colleague from the same firm up to Friday, October 9, so notifying Ms. Bergstrom on Tuesday, October 6 (Doc 3) qualifies for no transfer fee.",
              "jaExplain": "正解(2文書照合): 文書1で同一事務所の同僚への名義変更は10月9日(金)まで手数料無料とあり、文書3の10月6日(火)時点での連絡であれば無料で手続きできます。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 3)",
                  "cue"
                ],
                [
                  "Doc 1 allows fee-free transfers to a colleague from the same firm up to Friday, October 9",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "10月9日(金)まで手数料無料とあり",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.revision-override-conflict"
        },
        {
          "id": "f03-q190",
          "family": "f03-q190-symposium-aia-credits-3doc",
          "number": 190,
          "docIndex": 2,
          "prompt": "If Evelyn Cho attends her updated symposium schedule, how many AIA continuing-education credits will she earn in total?",
          "skill": "p7.cross-doc.3doc-credit-tally",
          "skillTag": "3-Document Credit Accumulation",
          "jaSkillTag": "3文書統合（更新後スケジュールの合計単位算出）",
          "evidence": [
            "Continuing-education certificates (8 AIA credits for Full Pass; 2 credits per workshop)",
            "Evelyn Cho",
            "AT-WKS2",
            "Evelyn Cho would like to add the Thursday afternoon acoustic flooring workshop to her schedule"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "8",
              "explain": "Wrong: 8 credits covers only Evelyn Cho's Full Pass (AT-FULL), ignoring both workshops on her updated schedule.",
              "jaExplain": "誤り: 8単位はフルパス本体分のみであり、2つのワークショップ分が加算されていません。",
              "explainMarks": [
                [
                  "8 credits covers only Evelyn Cho's Full Pass",
                  "trap"
                ],
                [
                  "ignoring both workshops on her updated schedule",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "8単位はフルパス本体分のみであり",
                  "trap"
                ],
                [
                  "2つのワークショップ分が加算されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "10",
              "explain": "Trap: 10 credits reflects Evelyn Cho's original Doc 2 schedule (8 for AT-FULL + 2 for AT-WKS2) before Doc 3 adds Thursday's Workshop A.",
              "jaExplain": "罠: 10単位は文書2の当初予定(フルパス8+ワークショップBの2)であり、文書3で追加したワークショップA(2単位)を足し忘れています。",
              "explainMarks": [
                [
                  "10 credits reflects Evelyn Cho's original Doc 2 schedule (8 for AT-FULL + 2 for AT-WKS2) before Doc 3 adds Thursday's Workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10単位は文書2の当初予定(フルパス8+ワークショップBの2)であり",
                  "trap"
                ],
                [
                  "文書3で追加したワークショップA(2単位)を足し忘れています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "12",
              "explain": "Correct (3-Doc Synthesis): Doc 1 awards 8 AIA credits for a Full Pass and 2 credits per workshop. Doc 2 gives Evelyn Cho AT-FULL (8) + AT-WKS2 (2), and Doc 3 adds AT-WKS1 (+2), totaling 12 AIA credits.",
              "jaExplain": "正解(3文書統合): 文書1の単位規定(フルパス8・ワークショップ各2)を、文書2の当初申込(フルパス+ワークショップB)と文書3の追加申込(ワークショップA)に当てはめると8+2+2=12単位です。",
              "explainMarks": [
                [
                  "Correct (3-Doc Synthesis)",
                  "answer"
                ],
                [
                  "Doc 1 awards 8 AIA credits for a Full Pass and 2 credits per workshop",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(3文書統合)",
                  "answer"
                ],
                [
                  "めると8+2+2=12単位です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "14",
              "explain": "Wrong: Overcounts by adding an extra 2 credits beyond Evelyn Cho's Full Pass and two workshops.",
              "jaExplain": "誤り: チョー氏の更新後スケジュールはフルパス(8単位)とワークショップ2件(各2単位)の計12単位であり、14単位は2単位分多く数えています。",
              "explainMarks": [
                [
                  "Overcounts by adding an extra 2 credits beyond Evelyn Cho's Full Pass and two workshops",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "チョー氏の更新後スケジュールはフルパス(8単位)とワークショップ2件(各2単位)の計12単位であり",
                  "trap"
                ],
                [
                  "14単位は2単位分多く数えています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc"
        }
      ]
    },
    {
      "id": "f03-p7-t02",
      "family": "f03-p7-t02-purifier-warranty-resolution",
      "part": 7,
      "setType": "triple",
      "range": [
        191,
        195
      ],
      "docs": [
        {
          "id": "f03-t02-doc1",
          "tabLabel": "Document 1: Warranty & Model Guide",
          "genre": "ad",
          "badge": "DOCUMENT 1 OF 3 · PRODUCT & WARRANTY GUIDE",
          "title": "Sutton Home Climate - Commercial & Clinical Air Purifier Series",
          "subtitle": "HEPA-13 Filtration Systems & Coverage Terms · Nashville, Tennessee",
          "paragraphs": [
            "Sutton Home Climate builds low-noise HEPA-13 air purifiers engineered for classrooms, medical offices, and open-plan studios. Warranty periods begin on the original invoice date and require proof of purchase plus documented replacement of authentic Sutton filter cartridges every 6 months."
          ],
          "table": {
            "headers": [
              "Model",
              "Coverage Area",
              "Noise Level",
              "Standard Warranty",
              "Motor & Sensor Coverage"
            ],
            "rows": [
              [
                "SC-200 Compact",
                "Up to 350 sq. ft.",
                "28 dB",
                "2 Years",
                "Parts & labor included"
              ],
              [
                "SC-450 Clinic Pro",
                "Up to 750 sq. ft.",
                "31 dB",
                "3 Years",
                "Parts & labor + free loaner unit"
              ],
              [
                "SC-700 Studio Max",
                "Up to 1,250 sq. ft.",
                "38 dB",
                "3 Years",
                "Parts & labor + free loaner unit"
              ],
              [
                "SC-900 Industrial",
                "Up to 2,100 sq. ft.",
                "46 dB",
                "5 Years",
                "On-site technician repair"
              ]
            ]
          },
          "bullets": [
            "Filter Compliance Rule: Failing to document authentic Sutton filter replacements every 6 months or installing third-party cartridges voids free motor and sensor warranty coverage; affected repairs are billed at standard out-of-warranty rates ($145 flat diagnostic and repair fee plus $35 return shipping).",
            "Loaner Unit Service: Eligible Clinic Pro and Studio Max warranty claims receive a sanitized loaner unit shipped within 24 hours of RMA approval at no cost.",
            "Extended Care Plan: Buyers of the SC-200 Compact may extend coverage from 2 years to 4 years by registering online within 30 days of purchase and paying a $49 plan fee."
          ],
          "footerNote": "For warranty claims or filter subscription records, contact support@suttonclimate.com with your unit serial number."
        },
        {
          "id": "f03-t02-doc2",
          "tabLabel": "Document 2: Customer Review",
          "genre": "review",
          "badge": "DOCUMENT 2 OF 3 · VERIFIED BUYER REVIEW",
          "title": "Quiet Operation, but Frustrated by Automated Repair Quote",
          "meta": [
            [
              "Reviewer",
              "Daniela Morales, Orchard Dental Associates (Knoxville, TN)"
            ],
            [
              "Date Posted",
              "Tuesday, July 7, 2026"
            ],
            [
              "Rating",
              "3 / 5 Stars"
            ],
            [
              "Verified Purchase",
              "4 Units Purchased April 18, 2024 (Invoice #SHC-3109)"
            ]
          ],
          "paragraphs": [
            "A little over two years ago, our dental clinic purchased four mid-size Sutton air purifiers rated for rooms up to 750 square feet for our patient treatment suites. The units run remarkably quietly during clinical procedures, and our dental assistants appreciate how quickly the front-access cartridges can be swapped.",
            "Last week, however, the particulate sensor on Treatment Suite 3's unit (Serial #SHC-88291) began flashing a red calibration fault. Because our purchase was well within the three-year standard warranty window, I submitted an online warranty claim expecting free repair and a temporary loaner unit while Suite 3's machine was serviced.",
            "To my disappointment, the automated ticket portal flagged the claim as out-of-warranty and quoted me a $180 repair and return-shipping charge because our main clinic account showed only three authentic four-pack filter orders since April 2024 instead of four. We have never used third-party cartridges - our office manager simply purchased the October 2025 four-pack directly from Sutton using her personal credit card during an accounting software changeover and forgot to link the receipt to our clinic profile."
          ]
        },
        {
          "id": "f03-t02-doc3",
          "tabLabel": "Document 3: Company Reply E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · CUSTOMER CARE REPLY E-MAIL",
          "title": "Resolution for Warranty Claim #RMA-6042 (Serial #SHC-88291)",
          "meta": [
            [
              "From",
              "Gareth Holloway <support@suttonclimate.com>"
            ],
            [
              "To",
              "Daniela Morales <d.morales@orcharddental.com>"
            ],
            [
              "Date",
              "Thursday, July 9, 2026"
            ],
            [
              "Subject",
              "Resolution for Warranty Claim #RMA-6042 (Serial #SHC-88291)"
            ]
          ],
          "paragraphs": [
            "Dear Ms. Morales,",
            "Thank you for posting your feedback on our product page and for forwarding your office manager's October 2025 warehouse receipt earlier this morning. I have now merged that four-pack filter purchase into Orchard Dental Associates' commercial account, confirming uninterrupted authentic Sutton filter replacements every six months since April 2024.",
            "With your filter compliance record restored, I have reversed the $180 out-of-warranty charge and approved Claim #RMA-6042 under full factory coverage. A prepaid courier label for returning Serial #SHC-88291 is attached to this e-mail. In accordance with your model's warranty tier, we have also dispatched a sanitized loaner unit from our Nashville hub today via overnight courier so Treatment Suite 3 remains protected without downtime.",
            "Once our technicians finish recalibrating and testing the particulate sensor, we will ship your original unit back within five business days along with a prepaid return label for the loaner. To prevent account-matching delays in the future, I have also added your office manager as an authorized buyer under Orchard Dental's main account profile.",
            "Sincerely, Gareth Holloway, Warranty Claims Specialist"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q191",
          "family": "f03-q191-warranty-onsite-model",
          "number": 191,
          "docIndex": 0,
          "prompt": "According to the product and warranty guide, which model includes on-site technician repair under its standard warranty?",
          "skill": "p7.detail.table-spec-lookup",
          "skillTag": "Warranty Table Spec Scan",
          "jaSkillTag": "保証表の修理方式スキャン",
          "evidence": [
            "SC-900 Industrial",
            "On-site technician repair"
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-75min-pacing",
          "options": [
            {
              "key": "A",
              "text": "SC-200 Compact",
              "explain": "Wrong: Doc 1 lists SC-200 Compact as 'Parts & labor included' without on-site technician repair.",
              "jaExplain": "誤り: 文書1でSC-200 Compactは部品・作業費保証のみで、出張修理(on-site technician repair)は含まれません。",
              "explainMarks": [
                [
                  "Doc 1 lists SC-200 Compact as 'Parts & labor included'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出張修理(on-site technician repair)は含まれません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "SC-450 Clinic Pro",
              "explain": "Wrong: Doc 1 lists SC-450 Clinic Pro as 'Parts & labor + free loaner unit', not on-site repair.",
              "jaExplain": "誤り: 文書1でSC-450 Clinic Proは部品・作業費と無料代替機貸出であり、出張修理ではありません。",
              "explainMarks": [
                [
                  "Doc 1 lists SC-450 Clinic Pro as 'Parts & labor + free loaner unit'",
                  "trap"
                ],
                [
                  "not on-site repair",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部品・作業費と無料代替機貸出であり",
                  "trap"
                ],
                [
                  "出張修理ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "SC-700 Studio Max",
              "explain": "Wrong: Doc 1 lists SC-700 Studio Max as 'Parts & labor + free loaner unit' rather than on-site repair.",
              "jaExplain": "誤り: 文書1でSC-700 Studio Maxも無料代替機付き修理であり、出張修理ではありません。",
              "explainMarks": [
                [
                  "Doc 1 lists SC-700 Studio Max as 'Parts & labor + free loaner unit' rather than on-site repair",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1でSC-700 Studio Maxも無料代替機付き修理であり",
                  "trap"
                ],
                [
                  "出張修理ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "SC-900 Industrial",
              "explain": "Correct (Doc 1): The model table specifies 'On-site technician repair' exclusively for the SC-900 Industrial (5-year standard warranty).",
              "jaExplain": "正解(文書1): モデル比較表で技術者の出張修理(On-site technician repair)が記載されているのはSC-900 Industrialのみです。",
              "explainMarks": [
                [
                  "Correct (Doc 1)",
                  "cue"
                ],
                [
                  "The model table specifies 'On-site technician repair' exclusively for the SC-900 Industrial",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書1)",
                  "cue"
                ],
                [
                  "SC-900 Industrialのみです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.paraphrased-detail"
        },
        {
          "id": "f03-q192",
          "family": "f03-q192-purifier-model-identification",
          "number": 192,
          "docIndex": 1,
          "prompt": "Which air purifier model did Orchard Dental Associates purchase in April 2024?",
          "skill": "p7.cross-doc.spec-to-model",
          "skillTag": "Cross-Document Model Identification",
          "jaSkillTag": "2文書照合（仕様記述から購入モデルの特定）",
          "evidence": [
            "SC-450 Clinic Pro",
            "Up to 750 sq. ft.",
            "four mid-size Sutton air purifiers rated for rooms up to 750 square feet"
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "SC-200 Compact",
              "explain": "Wrong: SC-200 Compact covers only up to 350 sq. ft. and carries a 2-year warranty, whereas Doc 2 cites 750 sq. ft. and a 3-year warranty.",
              "jaExplain": "誤り: SC-200 Compactは最大350平方フィート・2年保証であり、文書2の750平方フィート・3年保証と一致しません。",
              "explainMarks": [
                [
                  "SC-200 Compact covers only up to 350 sq. ft. and carries a 2-year warranty",
                  "trap"
                ],
                [
                  "Doc 2 cites 750 sq. ft. and a 3-year warranty",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大350平方フィート・2年保証であり",
                  "trap"
                ],
                [
                  "文書2の750平方フィート・3年保証と一致しません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "SC-450 Clinic Pro",
              "explain": "Correct (Doc 1 + Doc 2): Doc 2 describes purifiers rated for rooms up to 750 square feet with a three-year warranty and loaner unit coverage, matching SC-450 Clinic Pro in Doc 1.",
              "jaExplain": "正解(2文書照合): 文書2の「最大750平方フィート対応・3年標準保証・代替機対象」に一致するのは文書1のSC-450 Clinic Proです。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 2 describes purifiers rated for rooms up to 750 square feet with a three-year warranty and loaner unit coverage",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "文書1のSC-450 Clinic Proです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "SC-700 Studio Max",
              "explain": "Trap: SC-700 Studio Max shares the 3-year warranty and free loaner unit, but it is rated for rooms up to 1,250 sq. ft., not 750 sq. ft.",
              "jaExplain": "罠: SC-700 Studio Maxも3年保証・代替機付きですが、適用面積は1,250平方フィートであり750平方フィートではありません。",
              "explainMarks": [
                [
                  "SC-700 Studio Max shares the 3-year warranty and free loaner unit",
                  "trap"
                ],
                [
                  "it is rated for rooms up to 1,250 sq. ft",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "適用面積は1,250平方フィートであり",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "SC-900 Industrial",
              "explain": "Wrong: SC-900 Industrial covers up to 2,100 sq. ft. with a 5-year on-site repair warranty.",
              "jaExplain": "誤り: SC-900 Industrialは最大2,100平方フィート・5年の出張修理保証が付く大型機です。",
              "explainMarks": [
                [
                  "SC-900 Industrial covers up to 2,100 sq. ft. with a 5-year on-site repair warranty",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "SC-900 Industrialは最大2,100平方フィート・5年の出張修理保証が付く大型機です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        },
        {
          "id": "f03-q193",
          "family": "f03-q193-warranty-denial-cause",
          "number": 193,
          "docIndex": 1,
          "prompt": "Why did the automated ticket portal initially quote Ms. Morales a $180 fee?",
          "skill": "p7.cross-doc.policy-violation-trigger",
          "skillTag": "Cross-Document Automated Quote Cause",
          "jaSkillTag": "2文書照合（$180保証外見積りが発生した原因）",
          "evidence": [
            "Failing to document authentic Sutton filter replacements every 6 months or installing third-party cartridges voids free motor and sensor warranty coverage; affected repairs are billed at standard out-of-warranty rates ($145 flat diagnostic and repair fee plus $35 return shipping).",
            "our main clinic account showed only three authentic four-pack filter orders since April 2024 instead of four"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "The clinic's three-year standard warranty had already expired.",
              "explain": "Wrong: From April 18, 2024 to July 7, 2026 is roughly 2 years and 3 months, well within the 3-year standard warranty.",
              "jaExplain": "誤り: 2024年4月18日購入から2026年7月7日は約2年3か月であり、3年保証期間内です。",
              "explainMarks": [
                [
                  "From April 18, 2024 to July 7, 2026 is roughly 2 years and 3 months",
                  "trap"
                ],
                [
                  "well within the 3-year standard warranty",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "約2年3か月であり",
                  "trap"
                ],
                [
                  "3年保証期間内です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The clinic had installed non-Sutton third-party filter cartridges.",
              "explain": "Trap: Doc 1 notes third-party cartridges void coverage, but Doc 2 explicitly confirms Orchard Dental never used third-party cartridges.",
              "jaExplain": "罠: 他社製フィルター使用も保証無効事由ですが(文書1)、文書2で同院は他社製を一切使っていないと明記しています。",
              "explainMarks": [
                [
                  "Doc 1 notes third-party cartridges void coverage",
                  "trap"
                ],
                [
                  "Doc 2 explicitly confirms Orchard Dental never used third-party cartridges",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "他社製フィルター使用も保証無効事由ですが(文書1)",
                  "trap"
                ],
                [
                  "文書2で同院は他社製を一切使っていないと明記しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "One required six-month filter order was missing from the clinic's account history.",
              "explain": "Correct (Doc 1 + Doc 2): Doc 1 requires documented authentic filter replacements every 6 months or bills $145 + $35 = $180; Doc 2 explains the October 2025 order was not linked to the clinic account, leaving only 3 recorded orders instead of 4.",
              "jaExplain": "正解(2文書照合): 文書1は6か月ごとの純正フィルター交換記録を無料保証の条件とし(未達時は$145+$35=$180請求)、文書2では2025年10月分の購入履歴が医院アカウントに紐付けられていなかったため記録不足と判定されました。",
              "explainMarks": [
                [
                  "Correct (Doc 1 + Doc 2)",
                  "cue"
                ],
                [
                  "Doc 1 requires documented authentic filter replacements every 6 months or bills $145 + $35 = $180",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "$145+$35=$180請求)",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Ms. Morales did not buy the $49 Extended Care Plan within 30 days.",
              "explain": "Wrong: Doc 1 states the $49 Extended Care Plan applies only to the SC-200 Compact, not the clinic's SC-450 units.",
              "jaExplain": "誤り: $49の延長保証プランはSC-200 Compact専用であり、同院のSC-450には無関係です。",
              "explainMarks": [
                [
                  "Doc 1 states the $49 Extended Care Plan applies only to the SC-200 Compact",
                  "trap"
                ],
                [
                  "not the clinic's SC-450 units",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "SC-200 Compact専用であり",
                  "trap"
                ],
                [
                  "同院のSC-450には無関係です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        },
        {
          "id": "f03-q194",
          "family": "f03-q194-warranty-final-cost-3doc",
          "number": 194,
          "docIndex": 2,
          "prompt": "Based on all three documents, how much will Orchard Dental Associates pay for the sensor recalibration, sanitized loaner unit, and return shipping under Claim #RMA-6042?",
          "skill": "p7.cross-doc.3doc-coverage-synthesis",
          "skillTag": "3-Document Warranty Coverage Math",
          "jaSkillTag": "3文書統合（修理・代替機・返送費の最終負担額判定）",
          "evidence": [
            "Parts & labor + free loaner unit",
            "Eligible Clinic Pro and Studio Max warranty claims receive a sanitized loaner unit shipped within 24 hours of RMA approval at no cost.",
            "four mid-size Sutton air purifiers rated for rooms up to 750 square feet",
            "quoted me a $180 repair and return-shipping charge",
            "I have reversed the $180 out-of-warranty charge and approved Claim #RMA-6042 under full factory coverage.",
            "A prepaid courier label for returning Serial #SHC-88291 is attached to this e-mail."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$0",
              "explain": "Correct (3-Doc Synthesis): The clinic's SC-450 Clinic Pro (Doc 1 + Doc 2) carries parts, labor, and a free loaner unit; Doc 3 reverses the $180 fee under full factory coverage and provides prepaid courier labels for returning both the original unit and the loaner, so total cost is $0.",
              "jaExplain": "正解(3文書統合): 同院のSC-450(文書1・2)は部品・作業費および無料代替機が保証対象であり、文書3で$180請求が取り消され料金前払いの返送ラベルも提供されるため、最終負担額は$0です。",
              "explainMarks": [
                [
                  "Correct (3-Doc Synthesis)",
                  "answer"
                ],
                [
                  "The clinic's SC-450 Clinic Pro (Doc 1 + Doc 2) carries parts",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(3文書統合)",
                  "answer"
                ],
                [
                  "部品・作業費および無料代替機が保証対象であり",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$35",
              "explain": "Trap: $35 is the out-of-warranty return shipping fee in Doc 1, which no longer applies after Doc 3 reverses the $180 charge and provides prepaid labels.",
              "jaExplain": "罠: $35は保証外修理時の返送料(文書1)ですが、文書3で保証適用となり料金前払いの返送ラベルが提供されたため不要です。",
              "explainMarks": [
                [
                  "$35 is the out-of-warranty return shipping fee in Doc 1",
                  "trap"
                ],
                [
                  "no longer applies after Doc 3 reverses the $180 charge and provides prepaid labels",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3で保証適用となり料金前払いの返送ラベルが提供されたため不要です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$145",
              "explain": "Trap: $145 is the out-of-warranty diagnostic and repair fee in Doc 1, which was waived when Claim #RMA-6042 was approved under full factory coverage in Doc 3.",
              "jaExplain": "罠: $145は保証外時の診断・修理費(文書1)ですが、文書3でメーカー保証が承認されたため無料です。",
              "explainMarks": [
                [
                  "$145 is the out-of-warranty diagnostic and repair fee in Doc 1",
                  "trap"
                ],
                [
                  "was waived when Claim #RMA-6042 was approved under full factory coverage in Doc 3",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3でメーカー保証が承認されたため無料です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$180",
              "explain": "Trap: $180 was the initial automated quote in Doc 2 ($145 + $35), which Mr. Holloway explicitly reversed in Doc 3.",
              "jaExplain": "罠: $180は文書2の自動見積額($145+$35)であり、文書3のホロウェイ氏の対応で取り消されています。",
              "explainMarks": [
                [
                  "$180 was the initial automated quote in Doc 2",
                  "trap"
                ],
                [
                  "Mr. Holloway explicitly reversed in Doc 3",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "$180は文書2の自動見積額($145+$35)であり",
                  "trap"
                ],
                [
                  "文書3のホロウェイ氏の対応で取り消されています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc"
        },
        {
          "id": "f03-q195",
          "family": "f03-q195-warranty-future-safeguard",
          "number": 195,
          "docIndex": 2,
          "prompt": "What step did Mr. Holloway take to help Orchard Dental Associates avoid similar account-matching delays in the future?",
          "skill": "p7.detail.follow-up-action",
          "skillTag": "Customer Service Preventive Action",
          "jaSkillTag": "再発防止措置の確認",
          "evidence": [
            "To prevent account-matching delays in the future, I have also added your office manager as an authorized buyer under Orchard Dental's main account profile."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "He extended the clinic's standard warranty from three years to five years.",
              "explain": "Wrong: Doc 3 mentions no warranty extension to five years (only the SC-900 Industrial has a 5-year warranty in Doc 1).",
              "jaExplain": "誤り: 保証期間を5年に延長したという記述は文書3にありません(5年保証は文書1のSC-900 Industrialのみです)。",
              "explainMarks": [
                [
                  "Doc 3 mentions no warranty extension to five years",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書1のSC-900 Industrialのみです)",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "He added the clinic's office manager as an authorized buyer on the main account.",
              "explain": "Correct (Doc 3): Paragraph 4 states Mr. Holloway added the office manager as an authorized buyer under Orchard Dental's main account profile to prevent future account-matching delays.",
              "jaExplain": "正解(文書3): 第4段落に、今後のアカウント照合遅延を防ぐためオフィス管理者を医院のメインアカウントの承認済み購入者(authorized buyer)に追加したと明記されています。",
              "explainMarks": [
                [
                  "Correct (Doc 3)",
                  "cue"
                ],
                [
                  "Paragraph 4 states Mr. Holloway added the office manager as an authorized buyer under Orchard Dental's main account profile to prevent future account-matching delays",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書3)",
                  "cue"
                ],
                [
                  "今後のアカウント照合遅延を防ぐため",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "He enrolled all four treatment suites in an automatic six-month filter delivery plan.",
              "explain": "Wrong: Doc 3 does not enroll the clinic in an automatic filter subscription; it merges the missing receipt and authorizes the office manager.",
              "jaExplain": "誤り: 自動定期配送プランへの登録は行っておらず、文書3では未紐付け領収書の統合とオフィス管理者の購入者登録を行いました。",
              "explainMarks": [
                [
                  "Doc 3 does not enroll the clinic in an automatic filter subscription",
                  "trap"
                ],
                [
                  "it merges the missing receipt and authorizes the office manager",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自動定期配送プランへの登録は行っておらず",
                  "trap"
                ],
                [
                  "文書3では未紐付け領収書の統合とオフィス管理者の購入者登録を行いました",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "He upgraded Suite 3's purifier to an SC-700 Studio Max at no extra cost.",
              "explain": "Wrong: Doc 3 states technicians will recalibrate and return the clinic's original unit (Serial #SHC-88291) within five business days.",
              "jaExplain": "誤り: 文書3では元の本体(SHC-88291)を修理・再校正して5営業日以内に返却する予定であり、機種アップグレードではありません。",
              "explainMarks": [
                [
                  "Doc 3 states technicians will recalibrate and return the clinic's original unit (Serial #SHC-88291) within five business days",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3では元の本体(SHC-88291)を修理・再校正して5営業日以内に返却する予定であり",
                  "trap"
                ],
                [
                  "機種アップグレードではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.revision-override-conflict"
        }
      ]
    },
    {
      "id": "f03-p7-t03",
      "family": "f03-p7-t03-tile-plant-clean-grant",
      "part": 7,
      "setType": "triple",
      "range": [
        196,
        200
      ],
      "docs": [
        {
          "id": "f03-t03-doc1",
          "tabLabel": "Document 1: Business Article",
          "genre": "article",
          "badge": "DOCUMENT 1 OF 3 · LOCAL BUSINESS ARTICLE",
          "title": "Redclay Architectural Tile Expands Recycled-Glass Line in South Richmond",
          "subtitle": "Piedmont Industrial Journal",
          "meta": [
            [
              "Publication",
              "Piedmont Industrial Journal"
            ],
            [
              "Byline",
              "Hannah McAllister"
            ],
            [
              "Date",
              "August 12, 2026"
            ]
          ],
          "paragraphs": [
            "RICHMOND - Nine years ago, Redclay Architectural Tile launched in a converted brick warehouse along Commerce Road with six employees and two natural-gas tunnel kilns. Today, the independent manufacturer employs 38 full-time workers and supplies recycled-glass wall tiles to boutique hotels, transit stations, and public libraries across four Mid-Atlantic states.",
            "Over the past year, Managing Director Victor Almeida has focused on shrinking the factory's environmental footprint. By sourcing crushed post-consumer bottle glass from municipal recycling centers, Redclay cut raw clay extraction by 40 percent, lowered wastewater discharge through a closed-loop glazing rinse system, and reduced packaging cardboard waste by switching to reusable wooden crates for regional deliveries.",
            "Still, the plant's two older gas kilns remain its largest source of energy expenses and carbon emissions. Mr. Almeida notes that upgrading to an electric roller-hearth kiln would trim monthly utility bills by nearly half, though the steep six-figure equipment cost has forced the company to seek outside capital before committing to a purchase."
          ]
        },
        {
          "id": "f03-t03-doc2",
          "tabLabel": "Document 2: Grant Notice",
          "genre": "notice",
          "badge": "DOCUMENT 2 OF 3 · MUNICIPAL GRANT NOTICE",
          "title": "Richmond Clean Manufacturing Equipment Grant - Cycle 2026-B",
          "subtitle": "Richmond Economic Development Authority (REDA) · Issued August 19, 2026",
          "paragraphs": [
            "To accelerate industrial decarbonization across the city, REDA is awarding matching equipment grants to Richmond-based manufacturers replacing fossil-fuel machinery with high-efficiency electric alternatives. Eligible businesses must operate within Richmond city limits, have been in continuous operation for at least 3 years, and employ between 10 and 75 full-time workers."
          ],
          "table": {
            "headers": [
              "Grant Tier",
              "Full-Time Workforce Size",
              "REDA Match Percentage",
              "Maximum Grant Award"
            ],
            "rows": [
              [
                "Tier 1 (Small Plant)",
                "10 to 25 employees",
                "60% of equipment cost",
                "$100,000"
              ],
              [
                "Tier 2 (Mid-Size Plant)",
                "26 to 50 employees",
                "50% of equipment cost",
                "$130,000"
              ],
              [
                "Tier 3 (Large Plant)",
                "51 to 75 employees",
                "40% of equipment cost",
                "$160,000"
              ]
            ]
          },
          "bullets": [
            "Eligible Costs: Grants reimburse direct machinery purchase and electrical panel upgrade invoices only. Building structural renovations, staff training, and routine maintenance contracts are not eligible.",
            "Application Package: Applicants must submit (1) an online application form, (2) two written vendor equipment quotes, (3) an independent third-party energy audit report, and (4) the firm's two most recent annual tax filings by 5:00 P.M. on Friday, September 25, 2026.",
            "Award Timeline: Grant recipients will be announced on Friday, October 23, 2026. Equipment purchases placed before the award announcement date are automatically disqualified."
          ],
          "footerNote": "Direct eligibility inquiries to REDA Program Officer Darnell Caldwell at grants@richmondeda.gov."
        },
        {
          "id": "f03-t03-doc3",
          "tabLabel": "Document 3: Internal E-Mail",
          "genre": "email",
          "badge": "DOCUMENT 3 OF 3 · INTERNAL OPERATIONS E-MAIL",
          "title": "REDA Cycle 2026-B Grant Application Status - Electric Kiln",
          "meta": [
            [
              "From",
              "Keisha Lawson <k.lawson@redclaytile.com>"
            ],
            [
              "To",
              "Victor Almeida <v.almeida@redclaytile.com>"
            ],
            [
              "Date",
              "Tuesday, September 8, 2026"
            ],
            [
              "Subject",
              "REDA Cycle 2026-B Grant Application Status - Electric Kiln"
            ]
          ],
          "paragraphs": [
            "Hi Victor,",
            "I finished reviewing the REDA Clean Manufacturing Grant rules with our accountant this morning, and our South Richmond facility satisfies every location, tenure, and headcount criterion. Our online application form is already drafted in the portal.",
            "Our accountant has also uploaded our 2024 and 2025 annual tax filings, and I received written quotes from two electric kiln vendors - $230,000 from KilnCraft Systems and $244,000 from Piedmont Thermal - both of which cover only the kiln unit and the required factory electrical panel upgrade. We plan to designate the $230,000 KilnCraft Systems quote as our primary bid.",
            "Only one required attachment is still pending: our independent energy auditor, Dr. Lena Halvorsen, cannot inspect our Commerce Road floor until Monday, September 14, and promised her final signed report by Friday, September 18. That still leaves us a full week before REDA's submission deadline.",
            "One urgent reminder before your call with KilnCraft's sales representative this afternoon: please make sure we do NOT sign a binding purchase order or pay a deposit for the kiln yet, even though they offered a 5% September early-order discount. Placing an order early would forfeit our grant eligibility altogether. Let's hold off until REDA publishes its award decisions next month.",
            "Best, Keisha"
          ]
        }
      ],
      "questions": [
        {
          "id": "f03-q196",
          "family": "f03-q196-vocab-trim-utility-bills",
          "number": 196,
          "docIndex": 0,
          "prompt": "In paragraph 3 of the business article, the word \"trim\" is closest in meaning to",
          "skill": "p7.vocab-in-context.polysemy",
          "skillTag": "Vocabulary-in-Context (trim)",
          "jaSkillTag": "多義語の文脈意味 (trim)",
          "evidence": [
            "upgrading to an electric roller-hearth kiln would trim monthly utility bills by nearly half"
          ],
          "correctKey": "C",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "decorate",
              "explain": "Trap: Confuses 'trim' with its decorative meaning (e.g., trimming a garment or holiday tree), which does not fit monthly utility bills.",
              "jaExplain": "罠: 装飾する(decorate)という意味でのtrimを連想するひっかけであり、光熱費削減の文脈に合いません。",
              "explainMarks": [
                [
                  "Confuses 'trim' with its decorative meaning",
                  "trap"
                ],
                [
                  "does not fit monthly utility bills",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "装飾する(decorate)という意味でのtrimを連想するひっかけであり",
                  "trap"
                ],
                [
                  "光熱費削減の文脈に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "estimate",
              "explain": "Wrong: 'Trim monthly utility bills by nearly half' indicates lowering expenses, not calculating or estimating them.",
              "jaExplain": "誤り: 「見積もる」ではなく、毎月の光熱費を約半分に減らすという意味です。",
              "explainMarks": [
                [
                  "'Trim monthly utility bills by nearly half' indicates lowering expenses",
                  "trap"
                ],
                [
                  "not calculating or estimating them",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「見積もる」ではなく",
                  "trap"
                ],
                [
                  "毎月の光熱費を約半分に減らすという意味です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "reduce",
              "explain": "Correct (Doc 1): In business contexts, 'trim bills' or 'trim costs' means to cut down or reduce expenses.",
              "jaExplain": "正解(文書1): trim bills/costs で「請求額・費用を削減する(= reduce)」というビジネス定番用法です。",
              "explainMarks": [
                [
                  "Correct (Doc 1)",
                  "cue"
                ],
                [
                  "In business contexts",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(文書1)",
                  "cue"
                ],
                [
                  "trim bills/costs で「請求額・費用を削減する(= reduce)」というビジネス定番用法です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "delay",
              "explain": "Wrong: Upgrading to an electric kiln lowers ongoing energy bills rather than postponing payment.",
              "jaExplain": "誤り: 「支払いを遅らせる」ではなく、光熱費そのものを減らす文脈です。",
              "explainMarks": [
                [
                  "Upgrading to an electric kiln lowers ongoing energy bills",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "「支払いを遅らせる」ではなく",
                  "trap"
                ],
                [
                  "光熱費そのものを減らす文脈です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p7.vocab-in-context"
        },
        {
          "id": "f03-q197",
          "family": "f03-q197-article-not-sustainability",
          "number": 197,
          "docIndex": 0,
          "prompt": "According to the business article, which of the following is NOT mentioned as a step Redclay Architectural Tile took over the past year to lower its environmental impact?",
          "skill": "p7.not-verification.article-actions",
          "skillTag": "NOT / Sustainability Actions Check",
          "jaSkillTag": "NOT問題（記事中の環境対策の消去法）",
          "evidence": [
            "By sourcing crushed post-consumer bottle glass from municipal recycling centers, Redclay cut raw clay extraction by 40 percent, lowered wastewater discharge through a closed-loop glazing rinse system, and reduced packaging cardboard waste by switching to reusable wooden crates for regional deliveries."
          ],
          "correctKey": "A",
          "remedialLessonId": "r7-paraphrase-not-inference",
          "options": [
            {
              "key": "A",
              "text": "Installing rooftop solar panels on its Commerce Road facility",
              "explain": "Correct (NOT mentioned in Doc 1): Rooftop solar panels are never mentioned anywhere in the article.",
              "jaExplain": "正解(記載なし): 工場屋根への太陽光パネル設置については記事中に一切言及がありません。",
              "explainMarks": [
                [
                  "Correct (NOT mentioned in Doc 1)",
                  "cue"
                ],
                [
                  "Rooftop solar panels are never mentioned anywhere in the article",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(記載なし)",
                  "answer"
                ],
                [
                  "記事中に一切言及がありません",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Switching to reusable wooden crates for regional shipments",
              "explain": "Mentioned: Paragraph 2 of Doc 1 states Redclay reduced cardboard waste by switching to reusable wooden crates for regional deliveries.",
              "jaExplain": "記載あり: 文書1の第2段落に、地域配送を繰り返し使える木製クレートに切り替えて段ボール廃棄物を削減したと明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 of Doc 1 states Redclay reduced cardboard waste by switching to reusable wooden crates for regional deliveries",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地域配送を繰り返し使える木製クレートに切り替えて段ボール廃棄物を削減したと明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Using a closed-loop rinse system to reduce wastewater",
              "explain": "Mentioned: Paragraph 2 of Doc 1 reports lowering wastewater discharge through a closed-loop glazing rinse system.",
              "jaExplain": "記載あり: 文書1の第2段落に、循環式の釉薬洗浄システムで排水量を削減したとあります。",
              "explainMarks": [
                [
                  "Paragraph 2 of Doc 1 reports lowering wastewater discharge through a closed-loop glazing rinse system",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "循環式の釉薬洗浄システムで排水量を削減したとあります",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Incorporating recycled bottle glass to cut raw clay usage",
              "explain": "Mentioned: Paragraph 2 of Doc 1 explains that sourcing crushed bottle glass cut raw clay extraction by 40 percent.",
              "jaExplain": "記載あり: 文書1の第2段落に、回収瓶ガラスの活用で粘土原料の採掘量を40%削減したと明記されています。",
              "explainMarks": [
                [
                  "Paragraph 2 of Doc 1 explains that sourcing crushed bottle glass cut raw clay extraction by 40 percent",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "回収瓶ガラスの活用で粘土原料の採掘量を40%削減したと明記されています",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.not-except-elimination"
        },
        {
          "id": "f03-q198",
          "family": "f03-q198-grant-missing-attachment",
          "number": 198,
          "docIndex": 2,
          "prompt": "Which item from REDA's required application package was Redclay Architectural Tile still waiting to obtain on September 8?",
          "skill": "p7.cross-doc.checklist-gap",
          "skillTag": "Cross-Document Missing Document",
          "jaSkillTag": "2文書照合（応募必須書類のうち未取得項目の特定）",
          "evidence": [
            "Applicants must submit (1) an online application form, (2) two written vendor equipment quotes, (3) an independent third-party energy audit report, and (4) the firm's two most recent annual tax filings",
            "Only one required attachment is still pending: our independent energy auditor, Dr. Lena Halvorsen, cannot inspect our Commerce Road floor until Monday, September 14, and promised her final signed report by Friday, September 18."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "A second written vendor quote for an electric kiln",
              "explain": "Wrong: Doc 3 confirms Ms. Lawson already received two written vendor quotes ($230,000 from KilnCraft Systems and $244,000 from Piedmont Thermal).",
              "jaExplain": "誤り: 文書3でKilnCraft SystemsとPiedmont Thermalの2社から書面見積りを受領済みと明記されています。",
              "explainMarks": [
                [
                  "Doc 3 confirms Ms. Lawson already received two written vendor quotes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "書面見積りを受領済みと明記されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The company's two most recent annual tax filings",
              "explain": "Wrong: Doc 3 states the accountant has already uploaded the 2024 and 2025 annual tax filings.",
              "jaExplain": "誤り: 文書3で会計士が2024年・2025年の年次税務申告書をすでにアップロード済みと報告されています。",
              "explainMarks": [
                [
                  "Doc 3 states the accountant has already uploaded the 2024 and 2025 annual tax filings",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3で会計士が2024年・2025年の年次税務申告書をすでにアップロード済みと報告されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An estimate for the factory electrical panel upgrade",
              "explain": "Wrong: Doc 3 states both vendor quotes already include the required factory electrical panel upgrade.",
              "jaExplain": "誤り: 文書3では2社どちらの見積りにも分電盤アップグレード費用が含まれていると記載されています。",
              "explainMarks": [
                [
                  "Doc 3 states both vendor quotes already include the required factory electrical panel upgrade",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書3では2社どちらの見積りにも分電盤アップグレード費用が含まれていると記載されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A signed third-party energy audit report",
              "explain": "Correct (Doc 2 + Doc 3): Doc 2 requires an independent third-party energy audit report, and Doc 3 notes Dr. Lena Halvorsen will not inspect the plant until September 14 or deliver her signed report until September 18.",
              "jaExplain": "正解(2文書照合): 文書2の必須書類(3)である第三者エネルギー監査報告書について、文書3でハルヴォーセン博士の現地調査が9月14日、署名入り報告書の受領が9月18日予定とされています。",
              "explainMarks": [
                [
                  "Correct (Doc 2 + Doc 3)",
                  "cue"
                ],
                [
                  "Doc 2 requires an independent third-party energy audit report",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "文書2の必須書類(3)である第三者エネルギー監査報告書について",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        },
        {
          "id": "f03-q199",
          "family": "f03-q199-grant-award-amount-3doc",
          "number": 199,
          "docIndex": 2,
          "prompt": "Based on all three documents, what REDA grant amount does Redclay Architectural Tile qualify for if it selects the KilnCraft Systems bid?",
          "skill": "p7.cross-doc.3doc-tier-grant-math",
          "skillTag": "3-Document Grant Tier Calculation",
          "jaSkillTag": "3文書統合計算（従業員数・助成枠・見積額からの交付額算出）",
          "evidence": [
            "Today, the independent manufacturer employs 38 full-time workers",
            "Tier 2 (Mid-Size Plant)",
            "26 to 50 employees",
            "50% of equipment cost",
            "$130,000",
            "We plan to designate the $230,000 KilnCraft Systems quote as our primary bid."
          ],
          "correctKey": "B",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "$92,000",
              "explain": "Trap: Applies Tier 3's 40% match rate (40% x $230,000 = $92,000), which is for 51-75 workers rather than Redclay's 38 full-time workers.",
              "jaExplain": "罠: 従業員51〜75名向けのTier 3(40%)を誤用した計算($230,000×40%=$92,000)で、Redclay社の正社員数38名には当てはまりません。",
              "explainMarks": [
                [
                  "Applies Tier 3's 40% match rate",
                  "trap"
                ],
                [
                  "is for 51-75 workers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Redclay社の正社員数38名には当てはまりません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "$115,000",
              "explain": "Correct (3-Doc Synthesis): Doc 1 states Redclay employs 38 full-time workers, placing it in Tier 2 in Doc 2 (26-50 employees: 50% of equipment cost, capped at $130,000). Doc 3 gives the KilnCraft Systems bid as $230,000 (all eligible costs); 50% of $230,000 = $115,000, which is within the $130,000 cap.",
              "jaExplain": "正解(3文書統合): 従業員38名(文書1)はTier 2の26〜50名枠(助成率50%・上限$130,000、文書2)に該当します。KilnCraft社の適格見積額$230,000(文書3)の50%は$115,000で上限内のため、対象助成額は$115,000です。",
              "explainMarks": [
                [
                  "Correct (3-Doc Synthesis)",
                  "answer"
                ],
                [
                  "Doc 1 states Redclay employs 38 full-time workers",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(3文書統合)",
                  "answer"
                ],
                [
                  "従業員38名(文書1)はTier 2の26〜50名枠(助成率50%・上限$130,000、文書2)に該当します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "$122,000",
              "explain": "Trap: Calculates 50% of Piedmont Thermal's competing $244,000 bid ($122,000) instead of the $230,000 KilnCraft Systems bid specified in the question.",
              "jaExplain": "罠: 設問が指定したKilnCraft社($230,000)ではなく、競合Piedmont Thermal社($244,000)の50%で計算した誤答です。",
              "explainMarks": [
                [
                  "Calculates 50% of Piedmont Thermal's competing $244,000 bid ($122,000) instead of the $230,000 KilnCraft Systems bid specified in the question",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "設問が指定したKilnCraft社($230,000)ではなく",
                  "trap"
                ],
                [
                  "競合Piedmont Thermal社($244,000)の50%で計算した誤答です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "$130,000",
              "explain": "Trap: Selects Tier 2's maximum award ceiling ($130,000) from Doc 2 without calculating 50% of the $230,000 KilnCraft bid ($115,000).",
              "jaExplain": "罠: 文書2のTier 2上限額$130,000をそのまま選んだ誤答であり、見積額$230,000の50%($115,000)を計算していません。",
              "explainMarks": [
                [
                  "Selects Tier 2's maximum award ceiling ($130,000) from Doc 2",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2のTier 2上限額$130,000をそのまま選んだ誤答であり",
                  "trap"
                ],
                [
                  "見積額$230,000の50%($115,000)を計算していません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-3doc"
        },
        {
          "id": "f03-q200",
          "family": "f03-q200-grant-early-order-disqualification",
          "number": 200,
          "docIndex": 2,
          "prompt": "Why does Ms. Lawson urge Mr. Almeida NOT to sign a purchase order with KilnCraft Systems on September 8?",
          "skill": "p7.cross-doc.disqualification-rule",
          "skillTag": "Cross-Document Disqualification Rule",
          "jaSkillTag": "2文書照合（早期発注による補助金失格ルール）",
          "evidence": [
            "Grant recipients will be announced on Friday, October 23, 2026. Equipment purchases placed before the award announcement date are automatically disqualified.",
            "please make sure we do NOT sign a binding purchase order or pay a deposit for the kiln yet, even though they offered a 5% September early-order discount. Placing an order early would forfeit our grant eligibility altogether."
          ],
          "correctKey": "D",
          "remedialLessonId": "r7-double-triple-synthesis",
          "options": [
            {
              "key": "A",
              "text": "KilnCraft Systems has not yet sent a written quote covering the electrical panel upgrade.",
              "explain": "Wrong: Doc 3 confirms Ms. Lawson already received KilnCraft's written $230,000 quote covering both the kiln and the electrical panel upgrade.",
              "jaExplain": "誤り: 文書3で分電盤アップグレード込みのKilnCraft社の書面見積りは受領済みと確認されています。",
              "explainMarks": [
                [
                  "Doc 3 confirms Ms. Lawson already received KilnCraft's written $230,000 quote covering both the kiln and the electrical panel upgrade",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受領済みと確認されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "REDA prohibits applicants from applying vendor discounts to grant-funded equipment.",
              "explain": "Wrong: Doc 2 contains no rule banning vendor discounts; the risk is placing a purchase order before the October 23 announcement date.",
              "jaExplain": "誤り: 文書2に業者割引の利用を禁じる規定はなく、問題なのは採択発表前の発注行為です。",
              "explainMarks": [
                [
                  "Doc 2 contains no rule banning vendor discounts",
                  "trap"
                ],
                [
                  "the risk is placing a purchase order before the October 23 announcement date",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "文書2に業者割引の利用を禁じる規定はなく",
                  "trap"
                ],
                [
                  "問題なのは採択発表前の発注行為です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Dr. Halvorsen must approve the vendor contract before Redclay can place an order.",
              "explain": "Wrong: Dr. Halvorsen is conducting the third-party energy audit report for REDA's application package, not approving vendor contracts.",
              "jaExplain": "誤り: ハルヴォーセン博士はエネルギー監査報告書の作成担当であり、購入契約の承認者ではありません。",
              "explainMarks": [
                [
                  "Dr. Halvorsen is conducting the third-party energy audit report for REDA's application package",
                  "trap"
                ],
                [
                  "not approving vendor contracts",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ハルヴォーセン博士はエネルギー監査報告書の作成担当であり",
                  "trap"
                ],
                [
                  "購入契約の承認者ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Ordering equipment before REDA's October 23 award announcement disqualifies the application.",
              "explain": "Correct (Doc 2 + Doc 3): Doc 2 states that equipment purchases placed before the October 23 award announcement date are automatically disqualified, which is why Ms. Lawson warns against signing a purchase order or paying a deposit on September 8.",
              "jaExplain": "正解(2文書照合): 文書2に10月23日の採択発表前に設備を発注すると自動失格(automatically disqualified)になると明記されており、文書3でローソン氏が9月8日の契約締結・手付金の支払いを止めている理由と一致します。",
              "explainMarks": [
                [
                  "Correct (Doc 2 + Doc 3)",
                  "cue"
                ],
                [
                  "Doc 2 states that equipment purchases placed before the October 23 award announcement date are automatically disqualified",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正解(2文書照合)",
                  "answer"
                ],
                [
                  "文書2に10月23日の採択発表前に設備を発注すると自動失格(automatically disqualified)になると明記されており",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p7.crossref-2doc"
        }
      ]
    }
  ]
}

export default MOCK_FORM_03_READING
