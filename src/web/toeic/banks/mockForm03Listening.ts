// Auto-compiled verified Artico TOEIC bank module. Zero em dashes.
import type { ToeicMockListeningSection } from '../mocks/index.ts'

export const MOCK_FORM_03_LISTENING: ToeicMockListeningSection = {
  "part1": [
    {
      "id": "f03-p1-q01",
      "part": 1,
      "family": "f03-p1-01-office-writing-notebook",
      "number": 1,
      "audioSrc": "audio/toeic/mock03/f03-p1-q01.mp3",
      "accents": [
        "CA"
      ],
      "voiceKey": "CA-M",
      "skill": "Hand Action vs. Adjacent Desk Devices",
      "evidence": "Man in a light-colored button-down shirt holding a wooden pencil and writing in an open notebook beside an untouched open laptop and face-down phone",
      "correctKey": "C",
      "remedialLessonId": "l1-photo-aspect",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f03-01.jpg",
        "alt": "Close-up of a man in a light-colored long-sleeved collared shirt seated at a white desk writing in an open paper notebook with a wooden pencil while an open silver laptop sits in the right foreground and a face-down silver smartphone and small potted succulent rest near the back of the desk.",
        "credit": "Artico Original",
        "sceneType": "1-Person Desk Close-Up",
        "jaSceneType": "1人物のデスク作業",
        "focusChecklist": [
          "Exact hand action: He holds a wooden pencil and writes on a paper page of an open white notebook.",
          "Idle device traps: Both an open laptop (foreground) and a smartphone (back right) sit on the desk, yet he is touching neither.",
          "Attire check: He wears a light-colored button-down shirt with buttoned cuffs, not a suit jacket."
        ],
        "jaFocusChecklist": [
          "手元の動作: 木製の鉛筆を握り、開いた白いノートに文字を書いています。",
          "未使用機器の罠: 手前に開いたPC、奥にスマホが置かれていますが、どちらも触っていないためタイピングや通話の文は誤答。",
          "服装確認: 淡色のボタンダウンシャツの袖口は留まったままで、スーツジャケットは着ていません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A man is typing on a laptop keyboard.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Although an open silver laptop occupies the foreground, neither of his hands is touching the keyboard.",
          "jaExplain": "誤り: 手前に開いたノートPCが大きく写っていますが、両手はノートと鉛筆の方にありキーボードには触れていません。",
          "explainMarks": [
            [
              "an open silver laptop occupies the foreground",
              "trap"
            ],
            [
              "neither of his hands is touching the keyboard",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "両手はノートと鉛筆の方にありキーボードには触れていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A man is talking on a mobile phone at his desk.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: A silver smartphone rests face-down untouched near the back of the white desk.",
          "jaExplain": "誤り: 銀色のスマートフォンはデスク奥に伏せて置かれたままで、通話には使っていません。",
          "explainMarks": [
            [
              "A silver smartphone rests face-down untouched near the back of the white desk",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "通話には使っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A man is writing in a notebook beside an open laptop.",
          "aspectTag": "Key · Focused Action",
          "jaAspectTag": "正解 · 焦点動作",
          "explain": "Correct: Accurately matches the man using a wooden pencil to write in an open notebook right next to the open silver laptop.",
          "jaExplain": "正解: 開いたノートPCのそばで、鉛筆を使ってノートに書き込んでいる様子と完全に一致します。",
          "explainMarks": [
            [
              "Accurately matches the man using a wooden pencil to write in an open notebook right next to the open silver laptop",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "鉛筆を使ってノートに書き込んでいる様子と完全に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A man is rolling up the sleeves of a suit jacket.",
          "aspectTag": "Action-Phase & Attire Trap",
          "jaAspectTag": "動作・服装の事実違い",
          "explain": "Wrong: He is wearing a light-colored collared shirt with its cuffs buttoned, not a suit jacket, and his hands are writing rather than adjusting sleeves.",
          "jaExplain": "誤り: 着ているのは淡色のシャツでスーツのジャケットではなく、袖をまくる動作もしていません。",
          "explainMarks": [
            [
              "He is wearing a light-colored collared shirt with its cuffs buttoned",
              "trap"
            ],
            [
              "not a suit jacket",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "着ているのは淡色のシャツでスーツのジャケットではなく",
              "trap"
            ],
            [
              "袖をまくる動作もしていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.1person-active-action",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Idle desk devices (laptop and smartphone) trigger false actions; focus on which object his hands are actually using.",
      "jaL1Trap": "机上のノートPCやスマートフォンは写っていますが触れていません。手が実際に動かしている対象（ノートへの記入）に絞ります。",
      "l1TrapMarks": [
        [
          "Idle desk devices (laptop and smartphone) trigger false actions",
          "trap"
        ],
        [
          "focus on which object his hands are actually using",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "写っていますが触れていません",
          "trap"
        ],
        [
          "手が実際に動かしている対象（ノートへの記入）に絞ります",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-p1-q02",
      "part": 1,
      "family": "f03-p1-02-shopper-browsing-records",
      "number": 2,
      "audioSrc": "audio/toeic/mock03/f03-p1-q02.mp3",
      "accents": [
        "AU"
      ],
      "voiceKey": "AU-F",
      "skill": "Retail Hypernym ('merchandise') & Action-Phase Contrast",
      "evidence": "Woman wearing a denim vest standing next to a bright store window flipping through rows of vinyl records in bins",
      "correctKey": "A",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f03-02.jpg",
        "alt": "A woman with long dark hair wearing a light-colored cable-knit sweater under a denim vest standing inside a record shop beside a bright storefront window on the right, flipping through rows of vinyl records in wooden display bins.",
        "credit": "Artico Original",
        "sceneType": "1-Person Retail Scene",
        "jaSceneType": "1人物の店内ショッピング",
        "focusChecklist": [
          "Hypernym radar: Vinyl record albums in store bins -> paraphrased as 'merchandise' (uncountable).",
          "Location cue: She is standing directly beside a bright storefront window on the right, not at a checkout register.",
          "Attire and gear: She is already wearing a denim vest (taking off = false) and is NOT wearing headphones."
        ],
        "jaFocusChecklist": [
          "上位語レーダー: 箱に並んだレコード類は TOEIC 頻出の不可算上位語 merchandise（商品）に言い換えられます。",
          "立ち位置: 右側の明るい店舗窓のすぐそばで商品を見ており、レジでの会計場面ではありません。",
          "服装と装備: デニムベストはすでに着用済み（脱ぐ動作ではない）。ヘッドホンも着けていません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A shopper is browsing through merchandise near a window.",
          "aspectTag": "Key · Action + Hypernym",
          "jaAspectTag": "正解 · 動作＋上位語",
          "explain": "Correct: Matches the woman standing next to the bright storefront window flipping through bins of vinyl records, paraphrased with the TOEIC hypernym 'merchandise'.",
          "jaExplain": "正解: 窓際の陳列ケースでレコードを見て探している動作を、定番の上位語 merchandise（商品）で正確に言い換えています。",
          "explainMarks": [
            [
              "the woman standing next to the bright storefront window flipping through bins of vinyl records",
              "answer"
            ],
            [
              "paraphrased with the TOEIC hypernym 'merchandise'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "定番の上位語 merchandise（商品）で正確に言い換えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A woman is wearing headphones while listening to music.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Although she is inside a record shop, she is not wearing headphones over her ears or around her neck.",
          "jaExplain": "誤り: レコード店という場面からヘッドホンを連想させる罠ですが、女性はヘッドホンを着けていません。",
          "explainMarks": [
            [
              "she is inside a record shop",
              "trap"
            ],
            [
              "she is not wearing headphones over her ears or around her neck",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "女性はヘッドホンを着けていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A customer is paying for items at a cash register.",
          "aspectTag": "Wrong Action Trap",
          "jaAspectTag": "動作・場所の事実違い",
          "explain": "Wrong: She is standing alone beside record display bins; neither a cashier nor a cash register appears in the frame.",
          "jaExplain": "誤り: 店員もレジも写っておらず、棚の前で商品を見ているところです。",
          "explainMarks": [
            [
              "She is standing alone beside record display bins",
              "trap"
            ],
            [
              "neither a cashier nor a cash register appears in the frame",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "店員もレジも写っておらず",
              "trap"
            ],
            [
              "棚の前で商品を見ているところです",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A woman is taking off a denim vest inside a store.",
          "aspectTag": "Action-Phase Trap",
          "jaAspectTag": "動作の段階ひっかけ",
          "explain": "Wrong: She is wearing the denim vest over her knit top while both hands flip through album sleeves.",
          "jaExplain": "誤り: デニムベストは着用したままで、両手はレコードをめくって見ているため「脱いでいる(taking off)」は誤りです。",
          "explainMarks": [
            [
              "She is wearing the denim vest over her knit top",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "両手はレコードをめくって見ているため",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.hypernym-umbrella",
      "distractorEngine": "trap.p1.action-phase-boundary",
      "l1TrapId": "l1.uncountable-business-nouns",
      "l1Trap": "Vinyl records in store bins are paraphrased by the uncountable umbrella noun \"merchandise\"; \"wearing\" a vest vs. \"taking off\".",
      "jaL1Trap": "レコード類は不可算上位語 merchandise に言い換えられます。ベストは着用中であり「脱ぐ(taking off)」ではありません。",
      "l1TrapMarks": [
        [
          "Vinyl records in store bins are paraphrased by the uncountable umbrella noun \"merchandise\"",
          "trap"
        ],
        [
          "\"wearing\" a vest vs. \"taking off\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "レコード類は不可算上位語 merchandise に言い換えられます",
          "trap"
        ],
        [
          "ベストは着用中であり「脱ぐ(taking off)」ではありません",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-p1-q03",
      "part": 1,
      "family": "f03-p1-03-lanyard-group-laptops",
      "number": 3,
      "audioSrc": "audio/toeic/mock03/f03-p1-q03.mp3",
      "accents": [
        "US"
      ],
      "voiceKey": "US-M",
      "skill": "Small-Group Meeting Action vs. Wearing/Scene Traps",
      "evidence": "Colleagues wearing dark lanyards gathered closely around open silver laptops on a meeting table with a table microphone",
      "correctKey": "D",
      "remedialLessonId": "l1-photo-aspect",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f03-03.jpg",
        "alt": "Four office colleagues wearing conference lanyards gathered closely around two open silver laptops on a wooden meeting table, including a seated man wearing eyeglasses on the left, a seated woman in a striped sweater, a standing woman leaning behind her, and a seated man on the right, with a table microphone, notebooks, and a backpack.",
        "credit": "Artico Original",
        "sceneType": "Group Meeting Action",
        "jaSceneType": "複数人のミーティング",
        "focusChecklist": [
          "Group action: Seated and standing colleagues wearing dark lanyards are gathered closely around open silver laptops at a table.",
          "Wearing vs. adjusting: The seated man in front is already wearing glasses; his hands are not touching them.",
          "Missing props: No podium, food, or dishes appear in the room; only laptops, bags, a notebook, and a table microphone."
        ],
        "jaFocusChecklist": [
          "グループの動作: ネックストラップを着けた複数人が、机上の開いたノートPCの周りに集まって画面を見ています。",
          "着用状態: 手前の男性はすでに眼鏡をかけており、掛け直す(adjusting)動作はしていません。",
          "写っていない物: 演台(podium)や食事・食器は写っていません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A man is adjusting a pair of eyeglasses.",
          "aspectTag": "Action-Phase Trap",
          "jaAspectTag": "動作の段階ひっかけ",
          "explain": "Wrong: The seated man in the dark shirt is already wearing eyeglasses and is leaning forward without touching them.",
          "jaExplain": "誤り: 手前の男性は眼鏡をかけていますが、手で位置を直している(adjusting)わけではありません。",
          "explainMarks": [
            [
              "The seated man in the dark shirt is already wearing eyeglasses and is leaning forward without touching them",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "手で位置を直している(adjusting)わけではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Colleagues are sharing a meal around a meeting table.",
          "aspectTag": "Object Fabrication Trap",
          "jaAspectTag": "写っていない物のひっかけ",
          "explain": "Wrong: Open laptops, bags, a spiral notebook, and a table microphone occupy the table, with no food or beverages visible.",
          "jaExplain": "誤り: 机上にあるのはPC・かばん・ノート・会議用マイクなどで、食べ物や食事の場面ではありません。",
          "explainMarks": [
            [
              "Open laptops",
              "trap"
            ],
            [
              "a spiral notebook",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "食べ物や食事の場面ではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A presenter is speaking from behind a wooden podium.",
          "aspectTag": "Wrong Scene Trap",
          "jaAspectTag": "場面の事実違い",
          "explain": "Wrong: No podium or lecture stage is visible; the group is clustered closely around laptops at a conference table.",
          "jaExplain": "誤り: 演台(podium)はなく、会議テーブルのノートPCを囲んで話し合っている場面です。",
          "explainMarks": [
            [
              "No podium or lecture stage is visible",
              "trap"
            ],
            [
              "the group is clustered closely around laptops at a conference table",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "演台(podium)はなく",
              "trap"
            ],
            [
              "会議テーブルのノートPCを囲んで話し合っている場面です",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Several people are gathered around open laptops at a table.",
          "aspectTag": "Key · Group Collaboration",
          "jaAspectTag": "正解 · 複数人の集まり",
          "explain": "Correct: Accurately describes the seated and leaning attendees focused together on the open silver laptops on the meeting table.",
          "jaExplain": "正解: 複数の参加者がテーブル上の開いたノートPCの周りに集まっている様子を正確に描写しています。",
          "explainMarks": [
            [
              "Accurately describes the seated and leaning attendees focused together on the open silver laptops on the meeting table",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "複数の参加者がテーブル上の開いたノートPCの周りに集まっている様子を正確に描写しています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p1.group-shared-action",
      "distractorEngine": "trap.p1.action-phase-boundary",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Wearing eyeglasses is a continuous state, not the action \"adjusting a pair of eyeglasses\".",
      "jaL1Trap": "眼鏡を「かけている」状態と「掛け直す(adjusting)」動作の混同に注意します。",
      "l1TrapMarks": [
        [
          "Wearing eyeglasses is a continuous state",
          "trap"
        ],
        [
          "not the action \"adjusting a pair of eyeglasses\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "眼鏡を「かけている」状態と「掛け直す(adjusting)」動作の混同に注意します",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-p1-q04",
      "part": 1,
      "family": "f03-p1-04-commuters-train-platform",
      "number": 4,
      "audioSrc": "audio/toeic/mock03/f03-p1-q04.mp3",
      "accents": [
        "UK"
      ],
      "voiceKey": "UK-F",
      "skill": "Transit Concourse Crowd & Background Verification",
      "evidence": "Large crowd of commuters in coats standing and waiting along a brightly lit covered railway platform beneath track signs",
      "correctKey": "B",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f03-04.jpg",
        "alt": "A large crowd of commuters wearing winter coats and backpacks standing and waiting along a wide covered railway station platform beneath a ribbed arched canopy, glowing linear lights, concrete columns, overhead track signs, and illuminated schedule boards.",
        "credit": "Artico Original",
        "sceneType": "Public Transit Crowd",
        "jaSceneType": "駅ホームの複数人物",
        "focusChecklist": [
          "Crowd and setting: Dozens of commuters in coats and backpacks are standing along a wide covered train station platform.",
          "Posture check: Passengers along the foreground concourse are standing or walking, NOT seated on benches.",
          "Lighting check: Long overhead linear lights and illuminated overhead schedule boards are brightly switched on."
        ],
        "jaFocusChecklist": [
          "場面と人々: 厚手のコートを着た大勢の乗客が、屋根付きの広い駅ホームで立って電車を待っています。",
          "姿勢の確認: 手前の通路にベンチはなく、乗客は立っているか歩いています。",
          "照明の確認: 天井の長い照明や頭上の案内表示板はすべて明るく点灯しています。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Passengers are seated on benches along the platform.",
          "aspectTag": "Posture & Object Trap",
          "jaAspectTag": "姿勢・物の事実違い",
          "explain": "Wrong: The commuters across the wide platform are standing or walking, and no benches appear along the concourse.",
          "jaExplain": "誤り: ホーム上の乗客は立っているか歩いており、ベンチに座っている様子は写っていません。",
          "explainMarks": [
            [
              "The commuters across the wide platform are standing or walking",
              "trap"
            ],
            [
              "no benches appear along the concourse",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "ホーム上の乗客は立っているか歩いており",
              "trap"
            ],
            [
              "ベンチに座っている様子は写っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A crowd of commuters is waiting on a covered station platform.",
          "aspectTag": "Key · Group Transit Scene",
          "jaAspectTag": "正解 · 駅構内の群衆描写",
          "explain": "Correct: Accurately depicts the large group of travelers standing beneath the ribbed metal canopy and overhead track signs at a commuter rail station.",
          "jaExplain": "正解: 屋根付きの駅ホーム(covered station platform)で大勢の通勤客が電車を待っている様子と完全一致します。",
          "explainMarks": [
            [
              "Accurately depicts the large group of travelers standing beneath the ribbed metal canopy and overhead track signs at a commuter rail station",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "屋根付きの駅ホーム(covered station platform)で大勢の通勤客が電車を待っている様子と完全一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A maintenance worker is sweeping a train platform.",
          "aspectTag": "Wrong Action Trap",
          "jaAspectTag": "動作の事実違い",
          "explain": "Wrong: Nobody is holding a broom or sweeping the concrete station platform anywhere in the frame.",
          "jaExplain": "誤り: ほうきを持ったりホームの床を掃いたりしている人物は写っていません。",
          "explainMarks": [
            [
              "Nobody is holding a broom or sweeping the concrete station platform anywhere in the frame",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "ほうきを持ったりホームの床を掃いたりしている人物は写っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Overhead ceiling lights have been turned off above the tracks.",
          "aspectTag": "Background Distortion",
          "jaAspectTag": "背景の事実違い",
          "explain": "Wrong: The long overhead light strips and track schedule displays are brightly illuminated along the concourse.",
          "jaExplain": "誤り: 天井の長い照明灯も案内ディスプレイも明るく点灯しており、消灯(turned off)ではありません。",
          "explainMarks": [
            [
              "The long overhead light strips and track schedule displays are brightly illuminated along the concourse",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "天井の長い照明灯も案内ディスプレイも明るく点灯しており",
              "trap"
            ],
            [
              "消灯(turned off)ではありません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.vehicle-transit-loading",
      "distractorEngine": "trap.p1.partial-truth-swap",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Verify posture in grayscale: all commuters on the concourse are standing or walking, none seated on benches.",
      "jaL1Trap": "白黒画像でも人物の姿勢を確認し、ベンチに座っている人がいないことを見抜きます。",
      "l1TrapMarks": [
        [
          "Verify posture in grayscale",
          "trap"
        ],
        [
          "all commuters on the concourse are standing or walking",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "白黒画像でも人物の姿勢を確認し",
          "trap"
        ],
        [
          "ベンチに座っている人がいないことを見抜きます",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-p1-q05",
      "part": 1,
      "family": "f03-p1-05-empty-tiered-lecture-hall",
      "number": 5,
      "audioSrc": "audio/toeic/mock03/f03-p1-q05.mp3",
      "accents": [
        "CA"
      ],
      "voiceKey": "CA-F",
      "skill": "0-Person Auditorium Geometry & 'being' Elimination",
      "evidence": "Empty tiered lecture hall with curving rows of unoccupied dark wooden seats rising up toward the rear exit door and zero people",
      "correctKey": "C",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f03-05.jpg",
        "alt": "An empty tiered lecture hall filled with curving rows of unoccupied wooden seats with attached folding side writing arms rising toward the back along steps on the right, with arched windows on the left, recessed ceiling lights overhead, and an exit doorway at the top right rear.",
        "credit": "Artico Original",
        "sceneType": "0-Person Auditorium",
        "jaSceneType": "人物ゼロの講義室",
        "focusChecklist": [
          "People count: Strictly ZERO people in the lecture hall -> reject 'are being repaired' immediately.",
          "Spatial layout: Curving tiers of empty wooden seats with attached side writing arms rise upward toward the back.",
          "Surface check: Every single writing tablet and chair is completely bare (no backpacks, notebooks, or long rectangular tables)."
        ],
        "jaFocusChecklist": [
          "人物数: 講義室には完全に0人。are being repaired（修理中）のような進行受動態は即除外します。",
          "空間構造: メモ台付きの木製座席が階段状に奥へ向かってせり上がっています（rise toward the back）。",
          "机上・家具の確認: 荷物やノートは一切置かれておらず、長テーブルではなく個別座席です。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Wooden chairs are being repaired inside an auditorium.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: Zero people appear anywhere in the hall, so passive progressive 'are being repaired' cannot describe this static empty scene.",
          "jaExplain": "誤り: 室内は完全な無人のため、今まさに修理作業中を表す進行受動態 are being repaired は不正解です。",
          "explainMarks": [
            [
              "Zero people appear anywhere in the hall",
              "trap"
            ],
            [
              "passive progressive 'are being repaired' cannot describe this static empty scene",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "室内は完全な無人のため",
              "trap"
            ],
            [
              "今まさに修理作業中を表す進行受動態 are being repaired は不正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Students have left backpacks and notebooks on the desks.",
          "aspectTag": "Object Fabrication Trap",
          "jaAspectTag": "写っていない物のひっかけ",
          "explain": "Wrong: Every single wooden seat and attached writing arm in the hall is completely empty and bare.",
          "jaExplain": "誤り: 座席にも付属のメモ台にも、リュックやノートなどの持ち物は一切置かれていません。",
          "explainMarks": [
            [
              "Every single wooden seat and attached writing arm in the hall is completely empty and bare",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "リュックやノートなどの持ち物は一切置かれていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Rows of empty wooden seats rise toward the back of a hall.",
          "aspectTag": "Key · Static Spatial Layout",
          "jaAspectTag": "正解 · 空間配置の描写",
          "explain": "Correct: Accurately captures the unoccupied tiered rows of dark wooden seats sloping upward toward the rear exit doorway.",
          "jaExplain": "正解: 無人の木製座席の列が、講義室の奥に向かって階段状に上がっていく空間構造を正確に描写しています。",
          "explainMarks": [
            [
              "Accurately captures the unoccupied tiered rows of dark wooden seats sloping upward toward the rear exit doorway",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "講義室の奥に向かって階段状に上がっていく空間構造を正確に描写しています",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Long rectangular tables have been pushed against the windows.",
          "aspectTag": "Object & Spatial Distortion",
          "jaAspectTag": "物体・配置の事実違い",
          "explain": "Wrong: The room has fixed theater-style individual seats with side writing arms, not movable rectangular tables along the left windows.",
          "jaExplain": "誤り: 並んでいるのはメモ台付きの固定式個別席であり、窓際に押し付けられた長テーブルはありません。",
          "explainMarks": [
            [
              "The room has fixed theater-style individual seats with side writing arms",
              "trap"
            ],
            [
              "not movable rectangular tables along the left windows",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "並んでいるのはメモ台付きの固定式個別席であり",
              "trap"
            ],
            [
              "窓際に押し付けられた長テーブルはありません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.0person-indoor-passive-state",
      "distractorEngine": "trap.p1.being-vs-been",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Zero-person scenes strictly reject passive progressive \"are being + p.p.\" (\"are being repaired\").",
      "jaL1Trap": "無人写真では進行受動態 are being + 過去分詞（修理されている最中）は即座に除外します。",
      "l1TrapMarks": [
        [
          "Zero-person scenes strictly reject passive progressive \"are being + p.p.\"",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "即座に除外します",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-p1-q06",
      "part": 1,
      "family": "f03-p1-06-moored-harbor-vessels",
      "number": 6,
      "audioSrc": "audio/toeic/mock03/f03-p1-q06.mp3",
      "accents": [
        "AU"
      ],
      "voiceKey": "AU-F",
      "skill": "0-Person Harbor Scene & Hypernym ('vessels')",
      "evidence": "Several painted wooden fishing boats moored side by side along a calm coastal harbor under a clear dark sky with zero people",
      "correctKey": "B",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f03-06.jpg",
        "alt": "Several painted wooden fishing boats moored side by side along a calm coastal harbor with mooring ropes across the water, low stone waterfront buildings and leafy trees behind, and a clear cloudless sky overhead with zero people visible.",
        "credit": "Artico Original",
        "sceneType": "0-Person Waterfront",
        "jaSceneType": "人物ゼロの港湾風景",
        "focusChecklist": [
          "People count: Strictly ZERO people on the boats or along the shore -> reject 'are being painted' and 'fishermen are unloading'.",
          "Hypernym radar: Wooden fishing boats -> classic high-score TOEIC hypernym 'vessels', paired with stative 'are moored'.",
          "Sky check: Bright, clear, cloudless dark sky -> 'storm clouds' is a background distortion."
        ],
        "jaFocusChecklist": [
          "人物数: 船上にも岸辺にも人は完全に0人。are being painted や Fishermen are... は即除外します。",
          "上位語レーダー: 漁船は TOEIC 上級頻出の vessels（船舶）と言い換えられ、係留状態は are moored で表されます。",
          "空の確認: 雲一つない快晴の晴天の空であり、嵐の雲(storm clouds)は背景の事実違いです。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Small boats are being painted along a waterfront dock.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: Although the wooden boats are brightly painted, zero people appear anywhere in the harbor to paint them right now.",
          "jaExplain": "誤り: 船は色鮮やかに塗装済みですが、今塗装作業をしている人は1人もいないため are being painted は誤りです。",
          "explainMarks": [
            [
              "the wooden boats are brightly painted",
              "trap"
            ],
            [
              "zero people appear anywhere in the harbor to paint them right now",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "今塗装作業をしている人は1人もいないため",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Several small vessels are moored side by side in a harbor.",
          "aspectTag": "Key · Stative State + Hypernym",
          "jaAspectTag": "正解 · 静止状態＋上位語",
          "explain": "Correct: Uses the classic TOEIC hypernym 'vessels' and stative passive 'are moored' to accurately describe the stationary wooden fishing boats tied along the harbor.",
          "jaExplain": "正解: 漁船を上位語 vessels で言い換え、港に横並びで係留されている静止状態(are moored side by side)を的確に描写しています。",
          "explainMarks": [
            [
              "Uses the classic TOEIC hypernym 'vessels' and stative passive 'are moored' to accurately describe the stationary wooden fishing boats tied along the harbor",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "漁船を上位語 vessels で言い換え",
              "answer"
            ],
            [
              "港に横並びで係留されている静止状態(are moored side by side)を的確に描写しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Fishermen are unloading nets from a wooden boat.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: Every boat and the entire waterfront area behind them are completely unoccupied.",
          "jaExplain": "誤り: 船にも岸にも漁師などの人物は一切写っていません。",
          "explainMarks": [
            [
              "Every boat and the entire waterfront area behind them are completely unoccupied",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "船にも岸にも漁師などの人物は一切写っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Dark storm clouds have gathered over the coastal buildings.",
          "aspectTag": "Background Distortion",
          "jaAspectTag": "背景の事実違い",
          "explain": "Wrong: The sky above the trees and waterfront buildings is completely clear, bright, and cloudless dark.",
          "jaExplain": "誤り: 建物の上の空は雲ひとつない晴天の晴天の空で、暗い雨雲は出ていません。",
          "explainMarks": [
            [
              "The sky above the trees and waterfront buildings is completely clear",
              "trap"
            ],
            [
              "and cloudless dark",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "暗い雨雲は出ていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.0person-outdoor-spatial",
      "distractorEngine": "trap.p1.missing-agent",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Fishing boats are paraphrased with hypernym \"vessels\" and stative passive \"are moored\" in a 0-person scene.",
      "jaL1Trap": "漁船は上位語 vessels で言い換えられ、無人風景では進行受動態(are being painted)や人物主語を除外します。",
      "l1TrapMarks": [
        [
          "Fishing boats are paraphrased with hypernym \"vessels\" and stative passive \"are moored\" in a 0-person scene",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "漁船は上位語 vessels で言い換えられ",
          "trap"
        ],
        [
          "無人風景では進行受動態(are being painted)や人物主語を除外します",
          "cue"
        ]
      ]
    }
  ],
  "part2": [
    {
      "id": "f03-q7",
      "part": 2,
      "family": "f03-p2-07-where-toner-cartridges",
      "number": 7,
      "audioSrc": "audio/toeic/mock03/f03-p2-q07.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Where should I store the extra toner cartridges for the fourth-floor copier?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.where.direct",
      "evidence": "On the bottom shelf of the supply closet.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "On the bottom shelf of the supply closet.",
          "trapTag": "Key · Direct Location",
          "explain": "Correct: Directly answers 'Where' by giving the exact storage spot ('On the bottom shelf of the supply closet').",
          "jaExplain": "正解: Where に対して「備品室の最下段の棚」という具体的な保管場所を直接答えています。",
          "explainMarks": [
            [
              "'Where' by giving the exact storage spot",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Where に対して「備品室の最下段の棚」という具体的な保管場所を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The department store opens at ten.",
          "trapTag": "Double-Meaning Word (store)",
          "explain": "Trap: Shifts the verb 'store' (put away) into the noun 'department store' and answers with an opening time.",
          "jaExplain": "罠: 動詞 store（保管する）を名詞の百貨店（department store）にすり替え、開店時刻へ話をそらしています。",
          "explainMarks": [
            [
              "Shifts the verb 'store' (put away) into the noun 'department store' and answers with an opening time",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 store（保管する）を名詞の百貨店（department store）にすり替え",
              "trap"
            ],
            [
              "開店時刻へ話をそらしています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "We ordered six black cartridges last month.",
          "trapTag": "WH-Mismatch (How many / When)",
          "explain": "Trap: Echoes 'cartridges' and supplies a past quantity instead of telling where to store the extra units.",
          "jaExplain": "罠: cartridges を反復して先月の注文数量を述べており、保管場所を尋ねる Where と噛み合いません。",
          "explainMarks": [
            [
              "'cartridges' and supplies a past quantity",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "cartridges を反復して先月の注文数量を述べており",
              "trap"
            ],
            [
              "保管場所を尋ねる Where と噛み合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend"
    },
    {
      "id": "f03-q8",
      "part": 2,
      "family": "f03-p2-08-who-safety-briefing",
      "number": 8,
      "audioSrc": "audio/toeic/mock03/f03-p2-q08.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "AU-F",
      "promptText": "Who is leading the product safety briefing for the new warehouse staff?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.who.direct",
      "evidence": "The operations supervisor from the Austin branch.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "Yes, everyone received a safety vest.",
          "trapTag": "Yes/No on WH Trap + Word Echo (safety)",
          "explain": "Trap: Opens with 'Yes' on an open-ended 'Who' question and echoes 'safety' without naming the presenter.",
          "jaExplain": "罠: Who 疑問文に Yes で答える定番の誤答で、safety を反復して安全ベストの話へそらしています。",
          "explainMarks": [
            [
              "Opens with 'Yes' on an open-ended 'Who' question and echoes 'safety' without naming the presenter",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "safety を反復して安全ベストの話へそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I finished reading the manual this morning.",
          "trapTag": "Similar Sound (leading/reading)",
          "explain": "Trap: Exploits the phonetic similarity between 'leading' and 'reading' to describe an unrelated past action.",
          "jaExplain": "罠: leading と音が似ている reading に引っ掛けた類音トラップで、担当者を答えていません。",
          "explainMarks": [
            [
              "Exploits the phonetic similarity between 'leading' and 'reading' to describe an unrelated past action",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "担当者を答えていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The operations supervisor from the Austin branch.",
          "trapTag": "Key · Direct Role",
          "explain": "Correct: Directly answers 'Who' by identifying the person's job title and branch location.",
          "jaExplain": "正解: Who に対して「オースティン支店の運営責任者（operations supervisor）」と担当者の役職を的確に答えています。",
          "explainMarks": [
            [
              "'Who' by identifying the person's job title and branch location",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Who に対して「オースティン支店の運営責任者（operations supervisor）」と担当者の役職を的確に答えています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f03-q9",
      "part": 2,
      "family": "f03-p2-09-when-trade-fair-registration",
      "number": 9,
      "audioSrc": "audio/toeic/mock03/f03-p2-q09.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "US-M2",
      "promptText": "When does the autumn trade fair registration close?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.when.direct",
      "evidence": "By five o'clock this Friday.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "It's very close to the central train station.",
          "trapTag": "Double-Meaning Word (close)",
          "explain": "Trap: Changes the verb 'close' (end registration) into the adjective 'close' (nearby in distance) to answer location instead of time.",
          "jaExplain": "罠: 動詞 close（締め切る）を形容詞 close（近い）にすり替え、時期ではなく距離を答えています。",
          "explainMarks": [
            [
              "Changes the verb 'close' (end registration) into the adjective 'close' (nearby in distance) to answer location instead of time",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 close（締め切る）を形容詞 close（近い）にすり替え",
              "trap"
            ],
            [
              "時期ではなく距離を答えています",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "By five o'clock this Friday.",
          "trapTag": "Key · Direct Deadline",
          "explain": "Correct: Supplies a clear closing deadline ('By five o'clock this Friday') that directly answers 'When'.",
          "jaExplain": "正解: 「今週金曜日の5時まで」と明確な締切日時を述べ、When に直接応答しています。",
          "explainMarks": [
            [
              "Supplies a clear closing deadline ('By five o'clock this Friday') that directly answers 'When'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「今週金曜日の5時まで」と明確な締切日時を述べ",
              "answer"
            ],
            [
              "When に直接応答しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "That sounds like a fair price for a booth.",
          "trapTag": "Double-Meaning Word (fair)",
          "explain": "Trap: Shifts 'trade fair' (exhibition) into the adjective 'fair' (reasonable) to comment on booth pricing.",
          "jaExplain": "罠: trade fair（見本市）の fair を「妥当な」という意味にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'trade fair' (exhibition) into the adjective 'fair' (reasonable) to comment on booth pricing",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "trade fair（見本市）の fair を「妥当な」という意味にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f03-q10",
      "part": 2,
      "family": "f03-p2-10-yesno-catering-meal-count",
      "number": 10,
      "audioSrc": "audio/toeic/mock03/f03-p2-q10.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-F2",
      "replyVoiceKey": "US-M",
      "promptText": "Did the catering company confirm the vegetarian meal count for Thursday's luncheon?",
      "promptCategory": "Yes/No Question (Did)",
      "jaPromptCategory": "Yes/No 過去疑問文 (Did)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.yesno.past.confirmation",
      "evidence": "Yes, they emailed the updated invoice an hour ago.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Yes, they emailed the updated invoice an hour ago.",
          "trapTag": "Key · Direct Confirmation + Proof",
          "explain": "Correct: Directly confirms the past action with 'Yes' and supports it with recent proof ('emailed the updated invoice an hour ago').",
          "jaExplain": "正解: Yes で確認済みであることを明示し、1時間前に更新済みの請求書がメールで届いたと根拠を添えています。",
          "explainMarks": [
            [
              "the past action with 'Yes' and supports it with recent proof",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Yes で確認済みであることを明示し",
              "answer"
            ],
            [
              "1時間前に更新済みの請求書がメールで届いたと根拠を添えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Please enter your corporate account number.",
          "trapTag": "Similar Sound (count/account)",
          "explain": "Trap: Plays on the sound overlap between 'count' and 'account' to introduce an unrelated billing prompt.",
          "jaExplain": "罠: count と音が重なる account を用いた類音トラップで、食事数の確認とは無関係です。",
          "explainMarks": [
            [
              "Plays on the sound overlap between 'count' and 'account' to introduce an unrelated billing prompt",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "食事数の確認とは無関係です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Every Thursday at twelve thirty in Room Four.",
          "trapTag": "Word Echo (Thursday) + WH-Mismatch",
          "explain": "Trap: Repeats 'Thursday' and answers 'When/Where' for a recurring schedule instead of confirming catering.",
          "jaExplain": "罠: Thursday を反復して定例の日時と場所を答えており、Did の確認疑問文に噛み合いません。",
          "explainMarks": [
            [
              "Repeats 'Thursday' and answers 'When/Where' for a recurring schedule instead of confirming catering",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Thursday を反復して定例の日時と場所を答えており",
              "trap"
            ],
            [
              "Did の確認疑問文に噛み合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.yesno-implicit",
      "distractorEngine": "trap.p2.near-homophone-l1"
    },
    {
      "id": "f03-q11",
      "part": 2,
      "family": "f03-p2-11-alt-frankfurt-flight-choice",
      "number": 11,
      "audioSrc": "audio/toeic/mock03/f03-p2-q11.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-F2",
      "replyVoiceKey": "CA-F",
      "promptText": "Would you rather book a direct morning flight to Frankfurt or connect through Amsterdam?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.alternative.direct-choice",
      "evidence": "The nonstop flight saves us nearly three hours.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Yes, I enjoyed reading that book on the plane.",
          "trapTag": "Yes/No on A-or-B Trap + Polysemy (book)",
          "explain": "Trap: Replies 'Yes' to a choice question and converts the verb 'book' (reserve) into the noun 'book' (novel).",
          "jaExplain": "罠: 選択疑問文に Yes で答え、さらに動詞 book（予約する）を名詞の本（book）にすり替えています。",
          "explainMarks": [
            [
              "Replies 'Yes' to a choice question and converts the verb 'book' (reserve) into the noun 'book'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択疑問文に Yes で答え",
              "trap"
            ],
            [
              "さらに動詞 book（予約する）を名詞の本（book）にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The nonstop flight saves us nearly three hours.",
          "trapTag": "Key · Paraphrased Choice + Reason",
          "explain": "Correct: Chooses the first option by paraphrasing 'direct morning flight' as 'nonstop flight' and justifying it with time saved.",
          "jaExplain": "正解: direct flight を nonstop flight と言い換えて1つ目の選択肢を選び、約3時間短縮できる理由を述べています。",
          "explainMarks": [
            [
              "Chooses the first option by paraphrasing 'direct morning flight' as 'nonstop flight' and justifying it with time saved",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "direct flight を nonstop flight と言い換えて1つ目の選択肢を選び",
              "answer"
            ],
            [
              "約3時間短縮できる理由を述べています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Our office internet connection was restored.",
          "trapTag": "Word Echo (connect/connection)",
          "explain": "Trap: Recycles 'connect' (flight transfer) into 'internet connection', shifting completely off travel plans.",
          "jaExplain": "罠: 乗り継ぎの connect をネット接続（connection）にすり替えており、航空便の選択になっていません。",
          "explainMarks": [
            [
              "Recycles 'connect' (flight transfer) into 'internet connection'",
              "trap"
            ],
            [
              "shifting completely off travel plans",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "乗り継ぎの connect をネット接続（connection）にすり替えており",
              "trap"
            ],
            [
              "航空便の選択になっていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f03-q12",
      "part": 2,
      "family": "f03-p2-12-why-parking-redirect",
      "number": 12,
      "audioSrc": "audio/toeic/mock03/f03-p2-q12.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "CA-M",
      "promptText": "Why are the parking attendants redirecting drivers to the west garage?",
      "promptCategory": "WH-Question (Why)",
      "jaPromptCategory": "WH疑問文 (Why: 理由)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.why.direct-reason",
      "evidence": "A maintenance crew is resurfacing the main entrance lane.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "The city park is across the avenue.",
          "trapTag": "Similar Word (parking/park)",
          "explain": "Trap: Plays on 'parking' with 'city park' and states a location instead of explaining why cars are being rerouted.",
          "jaExplain": "罠: parking から city park を連想させて場所を述べており、Why の理由に答えていません。",
          "explainMarks": [
            [
              "Plays on 'parking' with 'city park' and states a location",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              " city park を連想させて場所を述べており",
              "trap"
            ],
            [
              "Why の理由に答えていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "It costs twelve dollars for a full day.",
          "trapTag": "WH-Mismatch (How much)",
          "explain": "Trap: Quotes a daily parking fee ('How much') rather than the reason drivers are sent to the west garage.",
          "jaExplain": "罠: 1日の駐車料金（How much）を答えており、誘導の理由を尋ねる Why と噛み合いません。",
          "explainMarks": [
            [
              "Quotes a daily parking fee ('How much')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "1日の駐車料金（How much）を答えており",
              "trap"
            ],
            [
              "誘導の理由を尋ねる Why と噛み合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A maintenance crew is resurfacing the main entrance lane.",
          "trapTag": "Key · Direct Reason without 'Because'",
          "explain": "Correct: Gives a concrete cause (main entrance lane resurfacing) that directly explains why traffic is redirected.",
          "jaExplain": "正解: 「保守作業班が正面入口の車線を再舗装している」という明確な理由を、because を使わずに自然に答えています。",
          "explainMarks": [
            [
              "Gives a concrete cause (main entrance lane resurfacing) that directly explains why traffic is redirected",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "because を使わずに自然に答えています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-why",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch"
    },
    {
      "id": "f03-q13",
      "part": 2,
      "family": "f03-p2-13-how-long-ferry-crossing",
      "number": 13,
      "audioSrc": "audio/toeic/mock03/f03-p2-q13.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "UK-F2",
      "promptText": "How long does the ferry crossing to the island usually take?",
      "promptCategory": "WH-Question (How long)",
      "jaPromptCategory": "WH疑問文 (How long: 所要時間)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.how-long.direct",
      "evidence": "About forty minutes when the water is calm.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "You should take a warmer jacket today.",
          "trapTag": "Word Echo (take)",
          "explain": "Trap: Shifts 'take' (require duration) into 'take a jacket' (bring clothing), ignoring the duration question.",
          "jaExplain": "罠: 時間がかかるという意味の take を「持っていく」にすり替えており、所要時間を答えていません。",
          "explainMarks": [
            [
              "Shifts 'take' (require duration) into 'take a jacket'",
              "trap"
            ],
            [
              "ignoring the duration question",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "時間がかかるという意味の take を「持っていく」にすり替えており",
              "trap"
            ],
            [
              "所要時間を答えていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "About forty minutes when the water is calm.",
          "trapTag": "Key · Direct Duration",
          "explain": "Correct: Directly answers 'How long' with a specific travel duration ('About forty minutes') plus a normal weather note.",
          "jaExplain": "正解: 波が穏やかなら約40分という具体的な所要時間を答え、How long に的確に応答しています。",
          "explainMarks": [
            [
              "'How long' with a specific travel duration ('About forty minutes') plus a normal weather note",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "波が穏やかなら約40分という具体的な所要時間を答え",
              "answer"
            ],
            [
              "How long に的確に応答しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "That conference table is three meters long.",
          "trapTag": "Word Echo (long) + Dimension Mismatch",
          "explain": "Trap: Echoes 'long' to report physical length in meters instead of travel time.",
          "jaExplain": "罠: long を反復してテーブルの物理的な長さを述べており、所要時間の質問とずれています。",
          "explainMarks": [
            [
              "'long' to report physical length in meters",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "long を反復してテーブルの物理的な長さを述べており",
              "trap"
            ],
            [
              "所要時間の質問とずれています",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-how-measure",
      "distractorEngine": "trap.p2.word-echo"
    },
    {
      "id": "f03-q14",
      "part": 2,
      "family": "f03-p2-14-request-proofread-newsletter",
      "number": 14,
      "audioSrc": "audio/toeic/mock03/f03-p2-q14.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Could you proofread the client newsletter before I send it to the print shop?",
      "promptCategory": "Yes/No Request (Could you...)",
      "jaPromptCategory": "依頼疑問文 (Could you...)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.request.direct-acceptance",
      "evidence": "Sure, just leave a copy on my desk before noon.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Sure, just leave a copy on my desk before noon.",
          "trapTag": "Key · Direct Acceptance + Timing",
          "explain": "Correct: Accepts the proofreading request ('Sure') and tells the speaker how and when to hand over the draft.",
          "jaExplain": "正解: Sure で依頼を快諾し、正午までに机へ控えを置くよう具体的な段取りを伝えています。",
          "explainMarks": [
            [
              "Accepts the proofreading request ('Sure') and tells the speaker how and when to hand over the draft",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Sure で依頼を快諾し",
              "answer"
            ],
            [
              "正午までに机へ控えを置くよう具体的な段取りを伝えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "That shopping mall stays open late on weekends.",
          "trapTag": "Word Echo (shop/shopping)",
          "explain": "Trap: Echoes 'print shop' with 'shopping mall' to give irrelevant weekend retail hours.",
          "jaExplain": "罠: print shop から shopping mall を反復して週末の営業時間を述べており、校正依頼に答えていません。",
          "explainMarks": [
            [
              "'print shop' with 'shopping mall' to give irrelevant weekend retail hours",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "print shop から shopping mall を反復して週末の営業時間を述べており",
              "trap"
            ],
            [
              "校正依頼に答えていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Our newest client moved here from Zurich.",
          "trapTag": "Word Echo (client / new)",
          "explain": "Trap: Recycles 'client' and 'new' from 'newsletter' into an unrelated biographical remark.",
          "jaExplain": "罠: client や new を反復した無関係な雑談で、依頼への返答になっていません。",
          "explainMarks": [
            [
              "Recycles 'client' and 'new' from 'newsletter' into an unrelated biographical remark",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "依頼への返答になっていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.word-echo"
    },
    {
      "id": "f03-q15",
      "part": 2,
      "family": "f03-p2-15-what-espresso-warranty",
      "number": 15,
      "audioSrc": "audio/toeic/mock03/f03-p2-q15.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "AU-F2",
      "promptText": "What is the warranty period on the commercial espresso machines?",
      "promptCategory": "WH-Question (What)",
      "jaPromptCategory": "WH疑問文 (What: 内容・期間)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.what.direct-paraphrase",
      "evidence": "Parts and labor are covered for three full years.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "Yes, a cup of espresso would be wonderful.",
          "trapTag": "Yes/No on WH Trap + Word Echo (espresso)",
          "explain": "Trap: Uses 'Yes' on a 'What' question and treats 'espresso machines' as an offer of coffee.",
          "jaExplain": "罠: What 疑問文に Yes で答え、さらに espresso をコーヒーの勧めと取り違えた定番の誤答です。",
          "explainMarks": [
            [
              "Uses 'Yes' on a 'What' question and treats 'espresso machines' as an offer of coffee",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "What 疑問文に Yes で答え",
              "trap"
            ],
            [
              "さらに espresso をコーヒーの勧めと取り違えた定番の誤答です",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The warning light flashed twice during setup.",
          "trapTag": "Similar Sound (warranty/warning)",
          "explain": "Trap: Substitutes the similar-sounding word 'warning' for 'warranty' to talk about an indicator light.",
          "jaExplain": "罠: warranty（保証）と音が近い warning（警告）にすり替えた類音トラップです。",
          "explainMarks": [
            [
              "Substitutes the similar-sounding word 'warning' for 'warranty' to talk about an indicator light",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "warranty（保証）と音が近い warning（警告）にすり替えた類音トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Parts and labor are covered for three full years.",
          "trapTag": "Key · Paraphrased Coverage Period",
          "explain": "Correct: Paraphrases 'warranty period' as 'Parts and labor are covered for three full years'.",
          "jaExplain": "正解: warranty period を「部品と工賃が丸3年間保証される」と言い換えて的確に回答しています。",
          "explainMarks": [
            [
              "'warranty period' as 'Parts and labor are covered for three full years'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "warranty period を「部品と工賃が丸3年間保証される」と言い換えて的確に回答しています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-which-what-whose",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f03-q16",
      "part": 2,
      "family": "f03-p2-16-who-rooftop-key-deferral",
      "number": 16,
      "audioSrc": "audio/toeic/mock03/f03-p2-q16.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-F2",
      "replyVoiceKey": "US-F",
      "promptText": "Who holds the master key for the rooftop HVAC access door?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": "Indirect Pattern #1: Deferral to Another Person",
      "jaIndirectPattern": "間接応答①: 別の担当者への案内",
      "skill": "part2.wh.who.indirect.deferral",
      "evidence": "Ask Kevin at the facilities desk on the ground floor.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "My wireless keyboard ran out of batteries.",
          "trapTag": "Word Echo (key/keyboard)",
          "explain": "Trap: Recycles 'key' into 'keyboard' to mention an unrelated office hardware issue.",
          "jaExplain": "罠: key から keyboard を反復した無関係な話題で、鍵の管理者を示していません。",
          "explainMarks": [
            [
              "Recycles 'key' into 'keyboard' to mention an unrelated office hardware issue",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "鍵の管理者を示していません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Please close the stairwell door tightly behind you.",
          "trapTag": "Word Echo (door)",
          "explain": "Trap: Echoes 'door' with a safety reminder instead of indicating who controls the master key.",
          "jaExplain": "罠: door を反復して戸締りの注意をしており、Who の質問に答えていません。",
          "explainMarks": [
            [
              "'door' with a safety reminder",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "door を反復して戸締りの注意をしており",
              "trap"
            ],
            [
              "Who の質問に答えていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Ask Kevin at the facilities desk on the ground floor.",
          "trapTag": "Key · Deferral ('Ask X')",
          "explain": "Correct: Indirectly answers 'Who' by referring the speaker to Kevin at the facilities desk who can help with the key.",
          "jaExplain": "正解: 1階の設備受付にいるKevinに尋ねるよう案内する、Who 疑問文に対する定番の間接応答（Ask X）です。",
          "explainMarks": [
            [
              "Indirectly answers 'Who' by referring the speaker to Kevin at the facilities desk who can help with the key",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "1階の設備受付にいるKevinに尋ねるよう案内する",
              "answer"
            ],
            [
              "Who 疑問文に対する定番の間接応答（Ask X）です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.word-echo"
    },
    {
      "id": "f03-q17",
      "part": 2,
      "family": "f03-p2-17-suggestion-bistro-counterq",
      "number": 17,
      "audioSrc": "audio/toeic/mock03/f03-p2-q17.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "US-F2",
      "promptText": "Why don't we reserve the private dining room at Bistro Luma for the client dinner?",
      "promptCategory": "Suggestion (Why don't we...)",
      "jaPromptCategory": "提案疑問文 (Why don't we...)",
      "indirectPattern": "Indirect Pattern #2: Counter-Question (Obstacle)",
      "jaIndirectPattern": "間接応答②: 逆質問による懸念・障害の指摘",
      "skill": "part2.suggestion.indirect.counter-question",
      "evidence": "Didn't they close for renovations until next month?",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "The nature reserve has three hiking trails.",
          "trapTag": "Double-Meaning Word (reserve)",
          "explain": "Trap: Converts the verb 'reserve' (book a room) into the noun 'nature reserve' (protected park).",
          "jaExplain": "罠: 動詞 reserve（予約する）を名詞の自然保護区（nature reserve）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Converts the verb 'reserve' (book a room) into the noun 'nature reserve'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞 reserve（予約する）を名詞の自然保護区（nature reserve）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Didn't they close for renovations until next month?",
          "trapTag": "Key · Counter-Question Obstacle",
          "explain": "Correct: Responds to a venue suggestion with a counter-question flagging that Bistro Luma may be shut for renovations.",
          "jaExplain": "正解: 「来月まで改装休業中ではなかったか」と逆質問で障害を指摘する典型的な間接応答です。",
          "explainMarks": [
            [
              "Responds to a venue suggestion with a counter-question flagging that Bistro Luma may be shut for renovations",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「来月まで改装休業中ではなかったか」と逆質問で障害を指摘する典型的な間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Because the dining chairs arrived damaged.",
          "trapTag": "Literal 'Why' Trap + Word Echo (dining)",
          "explain": "Trap: Misinterprets the suggestion 'Why don't we...' as a literal 'Why' question seeking a cause and echoes 'dining'.",
          "jaExplain": "罠: 提案表現 Why don't we を理由の Why と誤認して Because で答え、dining を反復しています。",
          "explainMarks": [
            [
              "Misinterprets the suggestion 'Why don't we...' as a literal 'Why' question seeking a cause and echoes 'dining'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "提案表現 Why don't we を理由の Why と誤認して Because で答え",
              "trap"
            ],
            [
              "dining を反復しています",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.suggestion",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f03-q18",
      "part": 2,
      "family": "f03-p2-18-negative-budget-approval",
      "number": 18,
      "audioSrc": "audio/toeic/mock03/f03-p2-q18.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-M2",
      "replyVoiceKey": "UK-F",
      "promptText": "Didn't the regional sales manager already approve the third-quarter ad budget?",
      "promptCategory": "Negative Question (Didn't)",
      "jaPromptCategory": "否定疑問文 (Didn't)",
      "indirectPattern": "Indirect Pattern #3: Premise Correction",
      "jaIndirectPattern": "間接応答③: 前提の修正・現状説明",
      "skill": "part2.negative.indirect.premise-correction",
      "evidence": "Actually, she asked for revised media quotes first.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Actually, she asked for revised media quotes first.",
          "trapTag": "Key · Premise Correction",
          "explain": "Correct: Gently corrects the assumption that the budget is approved by noting the manager requested revised media quotes before signing off.",
          "jaExplain": "正解: 承認済みという前提に対し、「実は先に媒体見積りの修正を求められた」と現状を訂正する間接応答です。",
          "explainMarks": [
            [
              "Gently corrects the assumption that the budget is approved by noting the manager requested revised media quotes before signing off",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "承認済みという前提に対し",
              "answer"
            ],
            [
              "「実は先に媒体見積りの修正を求められた」と現状を訂正する間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Please add two more chairs to the corner.",
          "trapTag": "Homophone Trap (ad/add)",
          "explain": "Trap: Plays on the exact homophone 'ad' (advertisement) and 'add' (place more) to change the subject completely.",
          "jaExplain": "罠: 広告の ad と同音異義語の動詞 add にすり替えた同音語トラップです。",
          "explainMarks": [
            [
              "Plays on the exact homophone 'ad' (advertisement) and 'add' (place more) to change the subject completely",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "広告の ad と同音異義語の動詞 add にすり替えた同音語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The sales office is on the third floor.",
          "trapTag": "Word Echo (sales / third)",
          "explain": "Trap: Echoes 'sales' and 'third' to give an office location instead of addressing budget approval.",
          "jaExplain": "罠: sales と third を反復してオフィスの階数を述べており、予算承認の確認に答えていません。",
          "explainMarks": [
            [
              "'sales' and 'third' to give an office location",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "sales と third を反復してオフィスの階数を述べており",
              "trap"
            ],
            [
              "予算承認の確認に答えていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.negative-polarity",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "Negative questions test the underlying fact rather than literal agreement; also avoid the \"ad/add\" homophone in Option B.",
      "jaL1Trap": "否定疑問文「Didn't ...?」では事実の前提修正に注意し、同音語 ad / add の罠(B)を除外します。",
      "l1TrapMarks": [
        [
          "Negative questions test the underlying fact",
          "trap"
        ],
        [
          "also avoid the \"ad/add\" homophone in Option B",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "事実の前提修正に注意し",
          "trap"
        ],
        [
          "同音語 ad / add の罠(B)を除外します",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q19",
      "part": 2,
      "family": "f03-p2-19-statement-flickering-projector",
      "number": 19,
      "audioSrc": "audio/toeic/mock03/f03-p2-q19.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "CA-F",
      "promptText": "The projector in Seminar Room Two has been flickering all morning.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (不具合の報告)",
      "indirectPattern": "Indirect Pattern #4: Actionable Workaround",
      "jaIndirectPattern": "間接応答④: 代替策・実務的な助けの申し出",
      "skill": "part2.statement.problem-solution",
      "evidence": "I can wheel in the spare unit from the media lab.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Our quarterly project finished ahead of schedule.",
          "trapTag": "Similar Word (projector/project)",
          "explain": "Trap: Replaces 'projector' with 'project' to celebrate a finished deadline rather than solving the equipment glitch.",
          "jaExplain": "罠: projector と語幹が同じ project にすり替えており、機材の不具合報告への応答になっていません。",
          "explainMarks": [
            [
              "Replaces 'projector' with 'project' to celebrate a finished deadline rather than solving the equipment glitch",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "projector と語幹が同じ project にすり替えており",
              "trap"
            ],
            [
              "機材の不具合報告への応答になっていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I can wheel in the spare unit from the media lab.",
          "trapTag": "Key · Practical Solution Offer",
          "explain": "Correct: Responds directly to the flickering projector statement by offering to bring a working spare from the media lab.",
          "jaExplain": "正解: 不調のプロジェクターの報告に対し、メディア室から予備機を運んでくるという実務的な解決策を申し出ています。",
          "explainMarks": [
            [
              "Responds directly to the flickering projector statement by offering to bring a working spare from the media lab",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "不調のプロジェクターの報告に対し",
              "answer"
            ],
            [
              "メディア室から予備機を運んでくるという実務的な解決策を申し出ています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, the morning seminar starts at nine.",
          "trapTag": "Word Echo (morning / seminar)",
          "explain": "Trap: Repeats 'morning' and 'seminar' with a start time that ignores the flickering projector problem.",
          "jaExplain": "罠: morning と seminar を反復して開始時刻を述べているだけで、機器故障への対応になっていません。",
          "explainMarks": [
            [
              "Repeats 'morning' and 'seminar' with a start time that ignores the flickering projector problem",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "機器故障への対応になっていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.word-echo"
    },
    {
      "id": "f03-q20",
      "part": 2,
      "family": "f03-p2-20-when-blueprints-check-tracker",
      "number": 20,
      "audioSrc": "audio/toeic/mock03/f03-p2-q20.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-M",
      "replyVoiceKey": "AU-F2",
      "promptText": "When is the architectural firm delivering the revised atrium blueprints?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": "Indirect Pattern #1: Deferral to Another Source",
      "jaIndirectPattern": "間接応答①: 別の情報源の確認案内",
      "skill": "part2.wh.when.indirect.deferral",
      "evidence": "Check the shared project tracker. They update it daily.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "This mattress feels much too firm for me.",
          "trapTag": "Double-Meaning Word (firm)",
          "explain": "Trap: Shifts the noun 'firm' (design company) into the adjective 'firm' (hard mattress).",
          "jaExplain": "罠: 事務所を意味する名詞 firm をマットレスの硬さ（形容詞 firm）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the noun 'firm' (design company) into the adjective 'firm'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "事務所を意味する名詞 firm をマットレスの硬さ（形容詞 firm）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The blue folders were already delivered yesterday.",
          "trapTag": "Word Echo (blue / delivered) + Tense Mismatch",
          "explain": "Trap: Recycles 'blue' from 'blueprints' and 'delivered' in the past tense instead of telling when the revised drawings arrive.",
          "jaExplain": "罠: blueprints の blue と deliver を過去時制で反復しており、今後の納品時期を尋ねる質問と合いません。",
          "explainMarks": [
            [
              "Recycles 'blue' from 'blueprints' and 'delivered' in the past tense instead of telling when the revised drawings arrive",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "blueprints の blue と deliver を過去時制で反復しており",
              "trap"
            ],
            [
              "今後の納品時期を尋ねる質問と合いません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Check the shared project tracker. They update it daily.",
          "trapTag": "Key · Deferral ('Check Y')",
          "explain": "Correct: Indirectly answers 'When' by pointing the speaker to the shared project tracker where current delivery dates are posted.",
          "jaExplain": "正解: 具体的な日時の代わりに毎日更新される共有進捗表を確認するよう案内する定番の間接応答（Check Y）です。",
          "explainMarks": [
            [
              "Indirectly answers 'When' by pointing the speaker to the shared project tracker where current delivery dates are posted",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "具体的な日時の代わりに毎日更新される共有進捗表を確認するよう案内する定番の間接応答（Check Y）です",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f03-q21",
      "part": 2,
      "family": "f03-p2-21-tag-shareholder-moved",
      "number": 21,
      "audioSrc": "audio/toeic/mock03/f03-p2-q21.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "UK-M2",
      "promptText": "The annual shareholder briefing is still scheduled for Pavilion B, isn't it?",
      "promptCategory": "Tag Question (..., isn't it?)",
      "jaPromptCategory": "付加疑問文 (..., isn't it?)",
      "indirectPattern": "Indirect Pattern #3: Venue / Schedule Update",
      "jaIndirectPattern": "間接応答③: 会場・予定変更の訂正",
      "skill": "part2.tag.indirect.venue-change",
      "evidence": "Actually, it was moved to the Grand Auditorium due to high turnout.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Actually, it was moved to the Grand Auditorium due to high turnout.",
          "trapTag": "Key · Indirect Correction ('Actually it was moved')",
          "explain": "Correct: Corrects the tag question's assumption without saying 'No', explaining the event moved to a larger venue.",
          "jaExplain": "正解: No を使わずに「実は来場者多数で大講堂へ変更された」と前提を訂正する定番の間接応答です。",
          "explainMarks": [
            [
              "Corrects the tag question's assumption without saying 'No'",
              "answer"
            ],
            [
              "explaining the event moved to a larger venue",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "No を使わずに「実は来場者多数で大講堂へ変更された」と前提を訂正する定番の間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Sure, I don't mind sharing a cab to the airport.",
          "trapTag": "Word Echo (share)",
          "explain": "Trap: Pulls 'share' out of 'shareholder' to talk about splitting a taxi fare.",
          "jaExplain": "罠: shareholder に含まれる share を相乗り（sharing a cab）にすり替えた語句反復トラップです。",
          "explainMarks": [
            [
              "Pulls 'share' out of 'shareholder' to talk about splitting a taxi fare",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "shareholder に含まれる share を相乗り（sharing a cab）にすり替えた語句反復トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "He left his leather briefcase under the bench.",
          "trapTag": "Similar Word (briefing/briefcase)",
          "explain": "Trap: Swaps 'briefing' (meeting) for 'briefcase' (bag) in an unrelated lost-item remark.",
          "jaExplain": "罠: briefing（説明会）を音の似た briefcase（かばん）にすり替えた類音トラップです。",
          "explainMarks": [
            [
              "Swaps 'briefing' (meeting) for 'briefcase' (bag) in an unrelated lost-item remark",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "briefing（説明会）を音の似た briefcase（かばん）にすり替えた類音トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.tag-question",
      "distractorEngine": "trap.p2.near-homophone-l1"
    },
    {
      "id": "f03-q22",
      "part": 2,
      "family": "f03-p2-22-alt-glassware-shipping-choice",
      "number": 22,
      "audioSrc": "audio/toeic/mock03/f03-p2-q22.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "UK-F",
      "promptText": "Should we ship the glassware samples by overnight air or standard ground courier?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.alternative.direct-choice",
      "evidence": "Overnight air is safer since the buyer inspects them tomorrow.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Yes, please open a window for some fresh air.",
          "trapTag": "Yes/No on A-or-B Trap + Polysemy (air)",
          "explain": "Trap: Answers an A-or-B choice with 'Yes' and shifts 'overnight air' (air freight) into 'fresh air'.",
          "jaExplain": "罠: 選択疑問文に Yes で答え、航空便の air を「新鮮な空気」にすり替えています。",
          "explainMarks": [
            [
              "Answers an A-or-B choice with 'Yes' and shifts 'overnight air' (air freight) into 'fresh air'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択疑問文に Yes で答え",
              "trap"
            ],
            [
              "航空便の air を「新鮮な空気」にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Overnight air is safer since the buyer inspects them tomorrow.",
          "trapTag": "Key · Direct Choice + Deadline Reason",
          "explain": "Correct: Picks the first shipping option ('Overnight air') and explains why based on tomorrow's buyer inspection.",
          "jaExplain": "正解: 翌日航空便（Overnight air）を選び、明日バイヤーが検品するため安全だという理由を明確に示しています。",
          "explainMarks": [
            [
              "Picks the first shipping option ('Overnight air') and explains why based on tomorrow's buyer inspection",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "翌日航空便（Overnight air）を選び",
              "answer"
            ],
            [
              "明日バイヤーが検品するため",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "We need to sweep the spilled coffee grounds.",
          "trapTag": "Double-Meaning Word (ground/grounds)",
          "explain": "Trap: Shifts 'ground courier' (land shipping) into 'coffee grounds', ignoring the shipping choice.",
          "jaExplain": "罠: 陸送の ground をコーヒーかす（coffee grounds）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'ground courier' (land shipping) into 'coffee grounds'",
              "trap"
            ],
            [
              "ignoring the shipping choice",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "陸送の ground をコーヒーかす（coffee grounds）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f03-q23",
      "part": 2,
      "family": "f03-p2-23-statement-translator-lodging",
      "number": 23,
      "audioSrc": "audio/toeic/mock03/f03-p2-q23.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "US-M",
      "promptText": "I think we forgot to include the translator's lodging expenses in the conference estimate.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (見積り漏れの懸念)",
      "indirectPattern": "Indirect Pattern #2: Counter-Question (Reassurance)",
      "jaIndirectPattern": "間接応答②: 逆質問による確認・安心材料の提示",
      "skill": "part2.statement.indirect.counter-question",
      "evidence": "Isn't she staying at the downtown hotel on our corporate account?",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Isn't she staying at the downtown hotel on our corporate account?",
          "trapTag": "Key · Relevant Counter-Question",
          "explain": "Correct: Directly addresses the lodging-cost concern by asking whether the translator's hotel is already billed under the corporate account.",
          "jaExplain": "正解: 宿泊費の計上漏れ懸念に対し、法人契約で市内のホテルに滞在するのではないかと逆質問で的確に返しています。",
          "explainMarks": [
            [
              "Directly addresses the lodging-cost concern by asking whether the translator's hotel is already billed under the corporate account",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "宿泊費の計上漏れ懸念に対し",
              "answer"
            ],
            [
              "ないかと逆質問で的確に返しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "That conference hall is much larger than expected.",
          "trapTag": "Word Echo (conference) + Similar Sound (lodging/larger)",
          "explain": "Trap: Repeats 'conference' and plays on the sound similarity of 'lodging' and 'larger' to comment on room size.",
          "jaExplain": "罠: conference を反復し、lodging と音の似た larger を使って会場の広さに話をそらしています。",
          "explainMarks": [
            [
              "Repeats 'conference' and plays on the sound similarity of 'lodging' and 'larger' to comment on room size",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "conference を反復し",
              "trap"
            ],
            [
              "lodging と音の似た larger を使って会場の広さに話をそらしています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Our estimated arrival time is four fifteen.",
          "trapTag": "Word Echo (estimate/estimated)",
          "explain": "Trap: Recycles 'estimate' (cost budget) into 'estimated arrival time', changing the topic to travel timing.",
          "jaExplain": "罠: 予算見積りの estimate を到着予定時刻（estimated arrival time）にすり替えています。",
          "explainMarks": [
            [
              "Recycles 'estimate' (cost budget) into 'estimated arrival time'",
              "trap"
            ],
            [
              "changing the topic to travel timing",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "予算見積りの estimate を到着予定時刻（estimated arrival time）にすり替えています",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.near-homophone-l1"
    },
    {
      "id": "f03-q24",
      "part": 2,
      "family": "f03-p2-24-request-cover-reception",
      "number": 24,
      "audioSrc": "audio/toeic/mock03/f03-p2-q24.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-F2",
      "replyVoiceKey": "US-F2",
      "promptText": "Would you mind covering the reception desk while I step out for a dental appointment?",
      "promptCategory": "Yes/No Request (Would you mind...)",
      "jaPromptCategory": "丁寧な依頼 (Would you mind...)",
      "indirectPattern": "Indirect Pattern #5: Conditional Acceptance",
      "jaIndirectPattern": "間接応答⑤: 条件付きの承諾",
      "skill": "part2.request.indirect.conditional",
      "evidence": "I have a client call at two, but I'm free right after that.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "The brochure cover looks much brighter now.",
          "trapTag": "Double-Meaning Word (covering/cover)",
          "explain": "Trap: Shifts the verb 'covering' (filling in at a desk) into the noun 'brochure cover'.",
          "jaExplain": "罠: 代役を務める covering をパンフレットの表紙（cover）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the verb 'covering' (filling in at a desk) into the noun 'brochure cover'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "代役を務める covering をパンフレットの表紙（cover）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "He stepped down from the committee last spring.",
          "trapTag": "Word Echo (step) + Tense Mismatch",
          "explain": "Trap: Echoes 'step out' with the past-tense idiom 'stepped down' (resigned), unrelated to reception coverage.",
          "jaExplain": "罠: step out の step を過去時制の辞任（stepped down）にすり替えており、依頼への返答ではありません。",
          "explainMarks": [
            [
              "'step out' with the past-tense idiom 'stepped down'",
              "trap"
            ],
            [
              "unrelated to reception coverage",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "step out の step を過去時制の辞任（stepped down）にすり替えており",
              "trap"
            ],
            [
              "依頼への返答ではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I have a client call at two, but I'm free right after that.",
          "trapTag": "Key · Conditional Availability",
          "explain": "Correct: Indirectly responds to the coverage request by stating when they are busy and when they can step in.",
          "jaExplain": "正解: 2時は顧客との通話があるがその直後なら空いていると述べ、条件付きで受付代行に応じる間接応答です。",
          "explainMarks": [
            [
              "Indirectly responds to the coverage request by stating when they are busy and when they can step",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "2時は顧客との通話があるがその直後なら空いていると述べ",
              "cue"
            ],
            [
              "条件付きで受付代行に応じる間接応答です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "\"Would you mind -ing?\" accepts via conditional availability without saying yes, while avoiding polysemous \"covering/cover\".",
      "jaL1Trap": "丁寧な依頼 Would you mind ...? への間接応答として条件付き承諾(C)を選び、多義語 cover の罠(A)を除外します。",
      "l1TrapMarks": [
        [
          "\"Would you mind -ing?\" accepts via conditional availability",
          "trap"
        ],
        [
          "avoiding polysemous \"covering/cover\"",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "丁寧な依頼 Would you mind ...? への間接応答として条件付き承諾(C)を選び",
          "trap"
        ],
        [
          "多義語 cover の罠(A)を除外します",
          "cue"
        ]
      ]
    },
    {
      "id": "f03-q25",
      "part": 2,
      "family": "f03-p2-25-where-visitor-pass-counterq",
      "number": 25,
      "audioSrc": "audio/toeic/mock03/f03-p2-q25.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "CA-M",
      "promptText": "Where can I pick up a visitor pass for the biotech laboratory tour?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": "Indirect Pattern #2: Counter-Question ('Didn't you...?')",
      "jaIndirectPattern": "間接応答②: 逆質問による前提確認",
      "skill": "part2.wh.where.indirect.counter-question",
      "evidence": "Didn't HR email you a digital QR badge this morning?",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Yes, she passed the certification exam easily.",
          "trapTag": "Yes/No on WH Trap + Polysemy (pass/passed)",
          "explain": "Trap: Starts with 'Yes' on a 'Where' question and changes the noun 'pass' (badge) into the verb 'passed' (an exam).",
          "jaExplain": "罠: Where に Yes で答え、さらに通行証の pass を試験合格の passed にすり替えています。",
          "explainMarks": [
            [
              "Starts with 'Yes' on a 'Where' question and changes the noun 'pass' (badge) into the verb 'passed'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Where に Yes で答え",
              "trap"
            ],
            [
              "さらに通行証の pass を試験合格の passed にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Didn't HR email you a digital QR badge this morning?",
          "trapTag": "Key · Counter-Question Premise Check",
          "explain": "Correct: Indirectly resolves the 'Where' question by suggesting no physical pickup is needed because HR emailed a digital badge.",
          "jaExplain": "正解: 今朝人事部からデジタルQRバッジがメールで届いていないかと逆質問し、窓口での受け取りが不要な可能性を示す間接応答です。",
          "explainMarks": [
            [
              "Indirectly resolves the 'Where' question by suggesting no physical pickup is needed because HR emailed a digital badge",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "デジタルQRバッジがメールで届いていないかと逆質問し",
              "answer"
            ],
            [
              "窓口での受け取りが不要な可能性を示す間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The sightseeing bus tour lasts two hours.",
          "trapTag": "Word Echo (tour) + WH-Mismatch",
          "explain": "Trap: Echoes 'tour' in a tourism context and gives a duration ('How long') instead of addressing the visitor pass.",
          "jaExplain": "罠: 施設見学の tour を観光バスツアーにすり替え、所要時間で答えている誤答です。",
          "explainMarks": [
            [
              "'tour' in a tourism context and gives a duration ('How long')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "施設見学の tour を観光バスツアーにすり替え",
              "trap"
            ],
            [
              "所要時間で答えている誤答です",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f03-q26",
      "part": 2,
      "family": "f03-p2-26-negative-courier-pickup-time",
      "number": 26,
      "audioSrc": "audio/toeic/mock03/f03-p2-q26.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "CA-F",
      "promptText": "Isn't the courier service supposed to collect our outgoing parcels at four?",
      "promptCategory": "Negative Question (Isn't)",
      "jaPromptCategory": "否定疑問文 (Isn't)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.negative.schedule-exception",
      "evidence": "Yes, except on Fridays when they come an hour earlier.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Yes, except on Fridays when they come an hour earlier.",
          "trapTag": "Key · Confirmation + Exception",
          "explain": "Correct: Confirms the usual 4:00 pickup with 'Yes' while noting the key Friday exception (3:00).",
          "jaExplain": "正解: 通常は4時集荷であると Yes で認めつつ、金曜日は1時間早いという重要な例外を正確に補っています。",
          "explainMarks": [
            [
              "Confirms the usual 4:00 pickup with 'Yes'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "通常は4時集荷であると Yes で認めつつ",
              "answer"
            ],
            [
              "金曜日は1時間早いという重要な例外を正確に補っています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The museum's pottery collection opened last week.",
          "trapTag": "Word Echo (collect/collection)",
          "explain": "Trap: Converts the verb 'collect' (pick up mail) into 'pottery collection' (museum exhibit).",
          "jaExplain": "罠: 集荷の collect を美術館の所蔵品（collection）にすり替えた語句反復トラップです。",
          "explainMarks": [
            [
              "Converts the verb 'collect' (pick up mail) into 'pottery collection'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "集荷の collect を美術館の所蔵品（collection）にすり替えた語句反復トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "They only paid a partial refund for the ticket.",
          "trapTag": "Similar Sound (parcels/partial)",
          "explain": "Trap: Exploits the phonetic closeness of 'parcels' and 'partial' to talk about an unrelated ticket refund.",
          "jaExplain": "罠: parcels（小包）と音の似ている partial（一部の）に引っ掛けた類音トラップです。",
          "explainMarks": [
            [
              "Exploits the phonetic closeness of 'parcels' and 'partial' to talk about an unrelated ticket refund",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "parcels（小包）と音の似ている partial（一部の）に引っ掛けた類音トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.negative-polarity",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "Confirming a negative question (\"Isn't ...?\") in English uses \"Yes\" when the action IS scheduled.",
      "jaL1Trap": "否定疑問文 Isn't ...? に対し「予定通り行われる」場合は英語では Yes で受けます（日本語の「いいえ」逆転に注意）。",
      "l1TrapMarks": [
        [
          "Confirming a negative question (\"Isn't ...?\") in English uses \"Yes\" when the action IS scheduled",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          " Yes で受けます（日本語の「いいえ」逆転に注意）",
          "trap"
        ]
      ]
    },
    {
      "id": "f03-q27",
      "part": 2,
      "family": "f03-p2-27-statement-intern-logins-reassurance",
      "number": 27,
      "audioSrc": "audio/toeic/mock03/f03-p2-q27.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "AU-F",
      "promptText": "The new interns still don't have login credentials for the inventory database.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (課題の指摘)",
      "indirectPattern": "Indirect Pattern #6: Reassurance (Already Handled)",
      "jaIndirectPattern": "間接応答⑥: 対応済みであることの報告",
      "skill": "part2.statement.indirect.already-resolved",
      "evidence": "IT sent their temporary passwords to the team lead ten minutes ago.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Turn left right after the second traffic light.",
          "trapTag": "Similar Sound (interns/turn)",
          "explain": "Trap: Plays on the sound of 'interns' with driving directions ('Turn left'), totally missing the IT access issue.",
          "jaExplain": "罠: interns の音から道案内の Turn にずらした類音トラップで、ログイン権限の話と無関係です。",
          "explainMarks": [
            [
              "Plays on the sound of 'interns' with driving directions",
              "trap"
            ],
            [
              "totally missing the IT access issue",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "ログイン権限の話と無関係です",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The launch date hasn't been announced yet.",
          "trapTag": "Similar Sound (database/date)",
          "explain": "Trap: Echoes 'data' from 'database' with 'date' to discuss an unrelated product launch.",
          "jaExplain": "罠: database の冒頭音に似た date を用いて発売予定日に話題をそらしています。",
          "explainMarks": [
            [
              "'data' from 'database' with 'date' to discuss an unrelated product launch",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "database の冒頭音に似た date を用いて発売予定日に話題をそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "IT sent their temporary passwords to the team lead ten minutes ago.",
          "trapTag": "Key · Reassurance (Action Taken)",
          "explain": "Correct: Resolves the concern by reporting that IT already issued temporary passwords to the team lead moments ago.",
          "jaExplain": "正解: 10分前にIT部門が仮パスワードをチームリーダーへ送付済みだと伝え、懸念を解消する間接応答です。",
          "explainMarks": [
            [
              "Resolves the concern by reporting that IT already issued temporary passwords to the team lead moments ago",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "10分前にIT部門が仮パスワードをチームリーダーへ送付済みだと伝え",
              "answer"
            ],
            [
              "懸念を解消する間接応答です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.near-homophone-l1"
    },
    {
      "id": "f03-q28",
      "part": 2,
      "family": "f03-p2-28-which-fabric-swatch-uncertainty",
      "number": 28,
      "audioSrc": "audio/toeic/mock03/f03-p2-q28.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-F2",
      "replyVoiceKey": "AU-F2",
      "promptText": "Which fabric swatch did the interior designer pick for the lobby sofas?",
      "promptCategory": "WH-Question (Which)",
      "jaPromptCategory": "WH疑問文 (Which: 選択)",
      "indirectPattern": "Indirect Pattern #7: Indirect Uncertainty (Wasn't Present)",
      "jaIndirectPattern": "間接応答⑦: 不在・未確認による間接的な「分からない」",
      "skill": "part2.wh.which.indirect.uncertainty",
      "evidence": "I had to leave the walkthrough early, so I didn't see her final choice.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "My watch stopped working during the flight.",
          "trapTag": "Similar Sound (swatch/watch)",
          "explain": "Trap: Replaces 'fabric swatch' (textile sample) with 'watch' (timepiece) via sound similarity.",
          "jaExplain": "罠: 生地見本の swatch を音の似た腕時計の watch にすり替えた類音トラップです。",
          "explainMarks": [
            [
              "Replaces 'fabric swatch' (textile sample) with 'watch' (timepiece) via sound similarity",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "生地見本の swatch を音の似た腕時計の watch にすり替えた類音トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I had to leave the walkthrough early, so I didn't see her final choice.",
          "trapTag": "Key · Indirect 'I Don't Know'",
          "explain": "Correct: Politely explains why the speaker cannot answer 'Which swatch' because they left the walkthrough before the final decision.",
          "jaExplain": "正解: 現地確認を途中退席したため最終決定を見ていないと理由付きで答える、定番の「分からない」系間接応答です。",
          "explainMarks": [
            [
              "Politely explains why the speaker cannot answer 'Which swatch'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "現地確認を途中退席したため",
              "answer"
            ],
            [
              "定番の「分からない」系間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, the company picnic is beside the lake.",
          "trapTag": "Yes/No on WH Trap + Similar Sound (pick/picnic)",
          "explain": "Trap: Answers 'Which' with 'Yes' and twists the verb 'pick' into 'picnic'.",
          "jaExplain": "罠: Which 疑問文に Yes で答え、動詞 pick を音の近い picnic にすり替えた二重の誤答です。",
          "explainMarks": [
            [
              "Answers 'Which' with 'Yes' and twists the verb 'pick' into 'picnic'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Which 疑問文に Yes で答え",
              "trap"
            ],
            [
              "動詞 pick を音の近い picnic にすり替えた二重の誤答です",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-which-what-whose",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f03-q29",
      "part": 2,
      "family": "f03-p2-29-offer-taxi-station-decline",
      "number": 29,
      "audioSrc": "audio/toeic/mock03/f03-p2-q29.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-M",
      "replyVoiceKey": "US-M2",
      "promptText": "Would you like me to order a taxi to take you to the train station?",
      "promptCategory": "Offer (Would you like me to...)",
      "jaPromptCategory": "申し出疑問文 (Would you like me to...)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.offer.polite-decline",
      "evidence": "No thanks, my colleague offered to drop me off on his way home.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "The vending machine is temporarily out of order.",
          "trapTag": "Double-Meaning Word (order)",
          "explain": "Trap: Shifts the verb 'order' (call a cab) into the idiom 'out of order' (broken).",
          "jaExplain": "罠: タクシーを呼ぶ order を故障中（out of order）の熟語にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the verb 'order' (call a cab) into the idiom 'out of order'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "タクシーを呼ぶ order を故障中（out of order）の熟語にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The software training session ended at three.",
          "trapTag": "Word Echo (train/training)",
          "explain": "Trap: Pulls 'train' from 'train station' into 'training session', completely ignoring the ride offer.",
          "jaExplain": "罠: train station の train を研修（training）にすり替えており、申し出への返答ではありません。",
          "explainMarks": [
            [
              "Pulls 'train' from 'train station' into 'training session'",
              "trap"
            ],
            [
              "completely ignoring the ride offer",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "train station の train を研修（training）にすり替えており",
              "trap"
            ],
            [
              "申し出への返答ではありません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "No thanks, my colleague offered to drop me off on his way home.",
          "trapTag": "Key · Polite Decline + Reason",
          "explain": "Correct: Politely turns down the taxi offer ('No thanks') and explains that a colleague is already giving them a ride.",
          "jaExplain": "正解: 同僚が帰宅途中に送ってくれると理由を添えて丁寧に申し出を断る自然な応答です。",
          "explainMarks": [
            [
              "Politely turns down the taxi offer ('No thanks') and explains that a colleague is already giving them a ride",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "同僚が帰宅途中に送ってくれると理由を添えて丁寧に申し出を断る自然な応答です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f03-q30",
      "part": 2,
      "family": "f03-p2-30-tag-led-utility-savings",
      "number": 30,
      "audioSrc": "audio/toeic/mock03/f03-p2-q30.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "UK-F2",
      "promptText": "Replacing the warehouse lighting with LEDs will cut our utility bill, won't it?",
      "promptCategory": "Tag Question (..., won't it?)",
      "jaPromptCategory": "付加疑問文 (..., won't it?)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.tag.direct-confirmation",
      "evidence": "Yes, we should recover the installation cost within fourteen months.",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "Yes, we should recover the installation cost within fourteen months.",
          "trapTag": "Key · Confirmation + Payback Detail",
          "explain": "Correct: Confirms the expected utility savings with 'Yes' and adds the concrete 14-month cost-recovery timeline.",
          "jaExplain": "正解: 光熱費削減効果を Yes で肯定し、14か月以内に設置費用を回収できる見込みだと具体的に裏付けています。",
          "explainMarks": [
            [
              "Confirms the expected utility savings with 'Yes' and adds the concrete 14-month cost-recovery timeline",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "光熱費削減効果を Yes で肯定し",
              "answer"
            ],
            [
              "14か月以内に設置費用を回収できる見込みだと具体的に裏付けています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Traffic is unusually light on the highway today.",
          "trapTag": "Double-Meaning Word (lighting/light)",
          "explain": "Trap: Shifts 'lighting' (lamps) into the adjective 'light' (sparse traffic) in an unrelated commute comment.",
          "jaExplain": "罠: 照明の lighting を交通量が少ないという意味の light にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'lighting' (lamps) into the adjective 'light' (sparse traffic) in an unrelated commute comment",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "照明の lighting を交通量が少ないという意味の light にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Wait, I only have a twenty-dollar bill in my wallet.",
          "trapTag": "Double-Meaning Word (bill)",
          "explain": "Trap: Changes 'utility bill' (monthly electricity invoice) into 'twenty-dollar bill' (paper currency).",
          "jaExplain": "罠: 光熱費請求書の bill を紙幣の bill（20ドル札）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Changes 'utility bill' (monthly electricity invoice) into 'twenty-dollar bill'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "光熱費請求書の bill を紙幣の bill（20ドル札）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.tag-question",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f03-q31",
      "part": 2,
      "family": "f03-p2-31-statement-bridge-closed-ferry",
      "number": 31,
      "audioSrc": "audio/toeic/mock03/f03-p2-q31.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "US-F",
      "promptText": "The downtown bridge is closed all afternoon for a charity marathon.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (交通規制の共有)",
      "indirectPattern": "Indirect Pattern #4: Contingency Action Plan",
      "jaIndirectPattern": "間接応答④: 状況を踏まえた代替行動の決定",
      "skill": "part2.statement.indirect.contingency",
      "evidence": "Then I'd better take the commuter ferry to my client meeting.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Please close the cabinet before you leave.",
          "trapTag": "Double-Meaning Word (closed/close)",
          "explain": "Trap: Recycles 'closed' (road blocked) into 'close the cabinet' (shut a door), missing the traffic alert.",
          "jaExplain": "罠: 通行止めの closed をキャビネットを閉める close にすり替えており、交通情報への反応になっていません。",
          "explainMarks": [
            [
              "Recycles 'closed' (road blocked) into 'close the cabinet'",
              "trap"
            ],
            [
              "missing the traffic alert",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "通行止めの closed をキャビネットを閉める close にすり替えており",
              "trap"
            ],
            [
              "交通情報への反応になっていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Then I'd better take the commuter ferry to my client meeting.",
          "trapTag": "Key · Practical Alternative Route",
          "explain": "Correct: Reacts naturally to the bridge closure by deciding to use the commuter ferry for an afternoon client meeting.",
          "jaExplain": "正解: 橋が午後ずっと通行止めという情報を受け、顧客との打ち合わせに通勤フェリーを使うことにする自然な反応です。",
          "explainMarks": [
            [
              "Reacts naturally to the bridge closure by deciding to use the commuter ferry for an afternoon client meeting",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "橋が午後ずっと通行止めという情報を受け",
              "answer"
            ],
            [
              "顧客との打ち合わせに通勤フェリーを使うことにする自然な反応です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I ran three miles in the park yesterday.",
          "trapTag": "Topic Association (marathon/ran) + Tense Mismatch",
          "explain": "Trap: Associates 'marathon' with personal past jogging instead of reacting to today's afternoon road closure.",
          "jaExplain": "罠: marathon から昨日のランニング経験を連想しただけで、今日の通行止めに対する応答になっていません。",
          "explainMarks": [
            [
              "Associates 'marathon' with personal past jogging",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "今日の通行止めに対する応答になっていません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    }
  ],
  "part3": [
    {
      "id": "f03-p3-01",
      "family": "f03-p3-01-dental-appointment-reschedule",
      "part": 3,
      "range": [
        32,
        34
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-01.mp3",
      "leadIn": "Questions 32 through 34 refer to the following conversation.",
      "accents": [
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Veridian Dental, how may I help you?",
          "start": 4.58,
          "end": 6.43
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Hi, this is Derek Walsh. My flight from Dublin was delayed, so I'll miss my two-thirty cleaning today.",
          "start": 6.71,
          "end": 12.52
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "No problem, Mr. Walsh. Dr. Cho is booked until next Thursday, though hygienist Tara Lin has a nine-fifteen opening tomorrow morning.",
          "start": 12.8,
          "end": 21.14
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Tomorrow at nine-fifteen works great. Also, my employer switched health plans this month. Do I need new paperwork?",
          "start": 21.42,
          "end": 28.5
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Just arrive fifteen minutes early with your new insurance card, and we'll update your file at the desk.",
          "start": 28.78,
          "end": 34.48
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q32",
          "family": "f03-q32-dental-call-purpose",
          "number": 32,
          "prompt": "Why is the man calling the dental clinic?",
          "skill": "part3.purpose.appointment-change",
          "evidence": "My flight from Dublin was delayed, so I'll miss my two-thirty cleaning today.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To request a refund for a missed cleaning",
              "explain": "Wrong: Derek never asks for a refund; he calls to move his 2:30 cleaning to another time.",
              "jaExplain": "誤り: 返金ではなく、本日2時30分のクリーニング予約を変更するために電話しています。",
              "explainMarks": [
                [
                  "Derek never asks for a refund",
                  "trap"
                ],
                [
                  "he calls to move his 2:30 cleaning to another time",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "返金ではなく",
                  "trap"
                ],
                [
                  "本日2時30分のクリーニング予約を変更するため",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To reschedule a dental appointment",
              "explain": "Correct: Because his Dublin flight was delayed, he will miss his 2:30 cleaning today and books tomorrow at 9:15 instead.",
              "jaExplain": "正解: ダブリン発の便が遅れて今日の予約に間に合わないため、予約日時を変更しようと電話しています。",
              "explainMarks": [
                [
                  "his Dublin flight was delayed",
                  "answer"
                ],
                [
                  "he will miss his 2:30 cleaning today and books tomorrow at 9:15 instead",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ダブリン発の便が遅れて今日の予約に間に合わないため",
                  "answer"
                ],
                [
                  "予約日時を変更しようと電話しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To ask which insurance plans the clinic accepts",
              "explain": "Trap: He mentions switching employer health plans only as a follow-up question after rebooking, not as the reason for calling.",
              "jaExplain": "罠: 勤務先の保険変更は再予約後の確認事項であり、最初に電話をかけた主目的ではありません。",
              "explainMarks": [
                [
                  "He mentions switching employer health plans only as a follow-up question after rebooking",
                  "trap"
                ],
                [
                  "not as the reason for calling",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "勤務先の保険変更は再予約後の確認事項であり",
                  "trap"
                ],
                [
                  "最初に電話をかけた主目的ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To complain about a long wait at the reception desk",
              "explain": "Wrong: No complaint is made; the reception desk is mentioned only as where his updated card will be processed tomorrow.",
              "jaExplain": "誤り: 待ち時間への苦情はなく、受付は明日カード情報を更新する場所として触れられただけです。",
              "explainMarks": [
                [
                  "No complaint is made",
                  "trap"
                ],
                [
                  "the reception desk is mentioned only as where his updated card will be processed tomorrow",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "待ち時間への苦情はなく",
                  "trap"
                ],
                [
                  "明日カード情報を更新する場所として触れられただけです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.main-purpose-topic",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q33",
          "family": "f03-q33-dental-woman-offer",
          "number": 33,
          "prompt": "What does the woman offer the man?",
          "skill": "part3.detail.alternative-option",
          "evidence": "Dr. Cho is booked until next Thursday, though hygienist Tara Lin has a nine-fifteen opening tomorrow morning.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A late-afternoon visit with Dr. Cho today",
              "explain": "Wrong: Dr. Cho has no openings until next Thursday.",
              "jaExplain": "誤り: Cho医師は来週木曜日まで予約で埋まっており、本日午後の空きはありません。",
              "explainMarks": [
                [
                  "Dr. Cho has no openings until next Thursday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Cho医師は来週木曜日まで予約で埋まっており",
                  "trap"
                ],
                [
                  "本日午後の空きはありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An online link to upload his insurance paperwork",
              "explain": "Wrong: She asks him to bring his physical insurance card to the front desk tomorrow rather than upload forms online.",
              "jaExplain": "誤り: オンライン提出ではなく、明日受付へ新しい保険証を持参するよう案内しています。",
              "explainMarks": [
                [
                  "She asks him to bring his physical insurance card to the front desk tomorrow rather than upload forms online",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オンライン提出ではなく",
                  "trap"
                ],
                [
                  "明日受付へ新しい保険証を持参するよう案内しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A complimentary cleaning next Thursday",
              "explain": "Trap: Echoes 'next Thursday' (Dr. Cho's next opening), but nothing complimentary is offered.",
              "jaExplain": "罠: 来週木曜日はCho医師の空き時期であり、無料クリーニングの提案ではありません。",
              "explainMarks": [
                [
                  "'next Thursday'",
                  "trap"
                ],
                [
                  "nothing complimentary is offered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来週木曜日はCho医師の空き時期であり",
                  "trap"
                ],
                [
                  "無料クリーニングの提案ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A morning appointment tomorrow with a dental hygienist",
              "explain": "Correct: Paraphrases her offer of a 9:15 A.M. slot tomorrow with dental hygienist Tara Lin.",
              "jaExplain": "正解: 歯科衛生士のTara Linによる明朝9時15分の予約枠を提案しています。",
              "explainMarks": [
                [
                  "her offer of a 9:15 A.M. slot tomorrow with dental hygienist Tara Lin",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "歯科衛生士のTara Linによる明朝9時15分の予約枠を提案しています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.rejected-suggestion-resolution",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q34",
          "family": "f03-q34-dental-advice-tomorrow",
          "number": 34,
          "prompt": "What does the woman advise the man to do tomorrow?",
          "skill": "part3.action.instruction",
          "evidence": "Just arrive fifteen minutes early with your new insurance card, and we'll update your file at the desk.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Come ahead of time with his updated insurance card",
              "explain": "Correct: Directly paraphrases 'arrive fifteen minutes early with your new insurance card'.",
              "jaExplain": "正解: 新しい保険証を持って15分早めに到着するよう助言している内容の言い換えです。",
              "explainMarks": [
                [
                  "'arrive fifteen minutes early with your new insurance card'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新しい保険証を持って15分早めに到着するよう助言している内容の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call his employer to verify his dental coverage",
              "explain": "Wrong: She handles updating his file at the clinic desk once he brings the card; she never tells him to call his employer.",
              "jaExplain": "誤り: 勤務先へ電話確認する必要はなく、受付で新しいカードから情報を更新します。",
              "explainMarks": [
                [
                  "She handles updating his file at the clinic desk once he brings the card",
                  "trap"
                ],
                [
                  "she never tells him to call his employer",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "勤務先へ電話確認する必要はなく",
                  "trap"
                ],
                [
                  "受付で新しいカードから情報を更新します",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Complete and sign a new patient booklet at home",
              "explain": "Wrong: She explicitly avoids extra take-home forms by saying they will update his file at the desk.",
              "jaExplain": "誤り: 自宅で新規書類を記入する指示はなく、受付で手続きすると伝えています。",
              "explainMarks": [
                [
                  "She explicitly avoids extra take-home forms by saying they will update his file at the desk",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自宅で新規書類を記入する指示はなく",
                  "trap"
                ],
                [
                  "受付で手続きすると伝えています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Confirm his flight arrival time by phone",
              "explain": "Trap: Echoes his delayed flight from today, which does not apply to tomorrow's visit.",
              "jaExplain": "罠: 飛行機の遅延は本日の欠席理由であり、明日の連絡指示ではありません。",
              "explainMarks": [
                [
                  "his delayed flight from today",
                  "trap"
                ],
                [
                  "does not apply to tomorrow's visit",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "飛行機の遅延は本日の欠席理由であり",
                  "trap"
                ],
                [
                  "明日の連絡指示ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p3-02",
      "family": "f03-p3-02-hotel-printer-jam",
      "part": 3,
      "range": [
        35,
        37
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-02.mp3",
      "leadIn": "Questions 35 through 37 refer to the following conversation.",
      "accents": [
        "CA",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Excuse me, the printer in the mezzanine business center jammed halfway through my pitch deck.",
          "start": 5.43,
          "end": 9.7
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "I'm sorry, sir. A technician is replacing its roller at nine. Do you need those pages soon?",
          "start": 9.98,
          "end": 15.5
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Yes, I have an investor breakfast here at Hotel Alverna at eight-thirty, and I need forty pages.",
          "start": 15.78,
          "end": 21.22
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Email the PDF to our concierge inbox, and I'll print and staple it right here at reception.",
          "start": 21.5,
          "end": 27.03
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Thank you so much. I'm staying in Room six fourteen.",
          "start": 27.31,
          "end": 29.7
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "No problem. I'll send it up within fifteen minutes.",
          "start": 29.98,
          "end": 32.42
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q35",
          "family": "f03-q35-hotel-setting",
          "number": 35,
          "prompt": "Where most likely does this conversation take place?",
          "skill": "part3.inference.setting",
          "evidence": "Email the PDF to our concierge inbox, and I'll print and staple it right here at reception.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "In a commercial print shop",
              "explain": "Trap: Triggered by printer/PDF/staple vocabulary, but the guest stays in Room 614 at Hotel Alverna.",
              "jaExplain": "罠: 印刷やPDFの語から連想させますが、客室614号室やホテル・アルヴェルナ（Hotel Alverna）への言及から印刷店ではありません。",
              "explainMarks": [
                [
                  "printer/PDF/staple vocabulary",
                  "trap"
                ],
                [
                  "the guest stays in Room 614 at Hotel Alverna",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "客室614号室やホテル・アルヴェルナ（Hotel Alverna）への言及から印刷店ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At an office equipment repair store",
              "explain": "Trap: Echoes 'technician is replacing its roller', which refers to a repair visit for the hotel's business center printer.",
              "jaExplain": "罠: 修理技師の訪問はホテル内ビジネスセンターの機器修理であり、修理店舗ではありません。",
              "explainMarks": [
                [
                  "'technician is replacing its roller'",
                  "trap"
                ],
                [
                  "refers to a repair visit for the hotel's business center printer",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "修理技師の訪問はホテル内ビジネスセンターの機器修理であり",
                  "trap"
                ],
                [
                  "修理店舗ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At a hotel front desk",
              "explain": "Correct: Clues include 'Hotel Alverna', 'concierge inbox', 'right here at reception', and 'Room six fourteen'.",
              "jaExplain": "正解: ホテル・アルヴェルナ（Hotel Alverna）・コンシェルジュ・受付（reception）・614号室という手掛かりからホテルのフロントです。",
              "explainMarks": [
                [
                  "Clues include 'Hotel Alverna'",
                  "answer"
                ],
                [
                  "'concierge inbox'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホテルのフロントです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Inside an investor conference hall",
              "explain": "Wrong: The investor breakfast is scheduled later at 8:30; they are currently speaking at reception.",
              "jaExplain": "誤り: 投資家との朝食会は8時30分からの予定であり、現在の会話場所はフロントです。",
              "explainMarks": [
                [
                  "The investor breakfast is scheduled later at 8:30",
                  "trap"
                ],
                [
                  "they are currently speaking at reception",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "投資家との朝食会は8時30分からの予定であり",
                  "trap"
                ],
                [
                  "現在の会話場所はフロントです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-role-location",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q36",
          "family": "f03-q36-hotel-problem",
          "number": 36,
          "prompt": "What problem does the man report?",
          "skill": "part3.detail.problem-paraphrase",
          "evidence": "the printer in the mezzanine business center jammed halfway through my pitch deck.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A printer stopped working while printing his presentation.",
              "explain": "Correct: Paraphrases that the business center printer jammed halfway through his pitch deck.",
              "jaExplain": "正解: ビジネスセンターのプリンターがプレゼン資料の印刷途中で紙詰まりを起こしたという報告の言い換えです。",
              "explainMarks": [
                [
                  "the business center printer jammed halfway through his pitch deck",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ビジネスセンターのプリンターがプレゼン資料の印刷途中で紙詰まりを起こしたという報告の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "He lost the PDF file of his investor slides.",
              "explain": "Wrong: He still has the PDF file, because the concierge asks him to email it to her inbox.",
              "jaExplain": "誤り: PDFファイルは手元にあり、コンシェルジュ宛にメール送付できる状態です。",
              "explainMarks": [
                [
                  "He still has the PDF file",
                  "trap"
                ],
                [
                  "the concierge asks him to email it to her inbox",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "PDFファイルは手元にあり",
                  "trap"
                ],
                [
                  "コンシェルジュ宛にメール送付できる状態です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The business center doors are locked until nine.",
              "explain": "Trap: Nine o'clock is when the repair technician arrives, not when the business center unlocks.",
              "jaExplain": "罠: 9時は修理技師がローラー交換に来る時刻であり、開館時刻ではありません。",
              "explainMarks": [
                [
                  "Nine o'clock is when the repair technician arrives",
                  "trap"
                ],
                [
                  "not when the business center unlocks",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9時は修理技師がローラー交換に来る時刻であり",
                  "trap"
                ],
                [
                  "開館時刻ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "His breakfast meeting was moved to another hotel.",
              "explain": "Wrong: The investor breakfast is taking place right at Hotel Alverna at 8:30.",
              "jaExplain": "誤り: 朝食会は8時30分にホテル・アルヴェルナ内で開催予定であり、会場変更はありません。",
              "explainMarks": [
                [
                  "The investor breakfast is taking place right at Hotel Alverna at 8:30",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "朝食会は8時30分にホテル・アルヴェルナ内で開催予定であり",
                  "trap"
                ],
                [
                  "会場変更はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q37",
          "family": "f03-q37-hotel-woman-offer",
          "number": 37,
          "prompt": "What does the woman offer to do?",
          "skill": "part3.action.offer",
          "evidence": "I'll print and staple it right here at reception.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Clear the paper jam in the mezzanine herself",
              "explain": "Wrong: A technician is scheduled to replace the roller at nine rather than the receptionist fixing it.",
              "jaExplain": "誤り: 機械の修理は9時に来る技術者に任せており、本人が紙詰まりを直すわけではありません。",
              "explainMarks": [
                [
                  "A technician is scheduled to replace the roller at nine",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機械の修理は9時に来る技術者に任せており",
                  "trap"
                ],
                [
                  "本人が紙詰まりを直すわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Delay the investor breakfast until after nine o'clock",
              "explain": "Wrong: She solves the issue in 15 minutes so he stays on schedule for his 8:30 breakfast.",
              "jaExplain": "誤り: 朝食会を遅らせるのではなく、15分以内に資料を届けて8時30分に間に合わせます。",
              "explainMarks": [
                [
                  "She solves the issue in 15 minutes so he stays on schedule for his 8:30 breakfast",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "朝食会を遅らせるのではなく",
                  "trap"
                ],
                [
                  "15分以内に資料を届けて8時30分に間に合わせます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Direct the man to a nearby copy shop",
              "explain": "Wrong: She prints the document directly at hotel reception without sending him off-site.",
              "jaExplain": "誤り: 近隣のコピー店を案内するのではなく、フロントで直接印刷・ホチキス留めを行います。",
              "explainMarks": [
                [
                  "She prints the document directly at hotel reception",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "近隣のコピー店を案内するのではなく",
                  "trap"
                ],
                [
                  "フロントで直接印刷・ホチキス留めを行います",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Print the file at reception and deliver it to his room",
              "explain": "Correct: Combines her offer to print and staple the emailed PDF at reception and send it up to Room 614 within 15 minutes.",
              "jaExplain": "正解: フロントで印刷・ホチキス留めをしたうえで、15分以内に614号室へ届けるという対応と一致します。",
              "explainMarks": [
                [
                  "her offer to print and staple the emailed PDF at reception and send it up to Room 614 within 15 minutes",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "15分以内に614号室へ届けるという対応と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 3
        }
      ]
    },
    {
      "id": "f03-p3-03",
      "family": "f03-p3-03-ceramics-kiln-rain-intent",
      "part": 3,
      "range": [
        38,
        40
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-03.mp3",
      "leadIn": "Questions 38 through 40 refer to the following conversation.",
      "accents": [
        "UK",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Good news from freight dispatch. Our new electric kiln for Talavera Ceramics arrives Wednesday morning instead of Friday.",
          "start": 4.61,
          "end": 10.66
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Wait, really? The licensed electrician isn't installing the dedicated breaker until Thursday afternoon.",
          "start": 10.94,
          "end": 17.29
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Right, so we can't hook it up yet. Should I ask the driver to leave the crate on the loading dock?",
          "start": 17.57,
          "end": 22.63
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "It's supposed to pour all day Wednesday.",
          "start": 22.91,
          "end": 25.47
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Good point, even wrapped pallets could get soaked out there. Let me clear space inside the dry storage alcove by the back door.",
          "start": 25.75,
          "end": 32.57
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q38",
          "family": "f03-q38-ceramics-schedule-change",
          "number": 38,
          "prompt": "What change does the man report at the beginning of the conversation?",
          "skill": "part3.detail.schedule-change",
          "evidence": "Our new electric kiln for Talavera Ceramics arrives Wednesday morning instead of Friday.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A piece of equipment is arriving earlier than scheduled.",
              "explain": "Correct: Paraphrases that the new electric kiln arrives Wednesday morning instead of Friday.",
              "jaExplain": "正解: 新しい電気窯が金曜予定から水曜朝へ前倒しで届くという連絡の言い換えです。",
              "explainMarks": [
                [
                  "the new electric kiln arrives Wednesday morning",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水曜朝へ前倒しで届くという連絡の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The electrician postponed the breaker installation until Friday.",
              "explain": "Wrong: The electrician is still coming Thursday afternoon as already planned.",
              "jaExplain": "誤り: 電気工事士によるブレーカー設置は予定通り木曜午後のままです。",
              "explainMarks": [
                [
                  "The electrician is still coming Thursday afternoon as already planned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予定通り木曜午後のままです",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The freight company canceled this week's ceramic shipment.",
              "explain": "Wrong: Delivery was moved earlier, not canceled, and it is an electric kiln rather than finished ceramics.",
              "jaExplain": "誤り: キャンセルではなく前倒し納品であり、届くのは製品ではなく電気窯です。",
              "explainMarks": [
                [
                  "Delivery was moved earlier",
                  "trap"
                ],
                [
                  "not canceled",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "キャンセルではなく前倒し納品であり",
                  "trap"
                ],
                [
                  "届くのは製品ではなく電気窯です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The studio's back loading dock will be closed Wednesday.",
              "explain": "Wrong: The loading dock is open, but leaving the crate outdoors there is risky because of rain.",
              "jaExplain": "誤り: 荷捌き場が閉鎖されるのではなく、雨に濡れる恐れがあるため屋外保管を避けます。",
              "explainMarks": [
                [
                  "The loading dock is open",
                  "trap"
                ],
                [
                  "leaving the crate outdoors there is risky",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "荷捌き場が閉鎖されるのではなく",
                  "trap"
                ],
                [
                  "雨に濡れる恐れがあるため屋外保管を避けます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.midtalk-revision",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q39",
          "family": "f03-q39-ceramics-intention-rain",
          "number": 39,
          "prompt": "What does the woman imply when she says, \"It's supposed to pour all day Wednesday.\"?",
          "skill": "part3.intention.implied-objection",
          "evidence": "It's supposed to pour all day Wednesday.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "C",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The freight truck will probably be delayed until Thursday.",
              "explain": "Wrong: She is objecting to leaving the crate outdoors, not predicting a truck delay.",
              "jaExplain": "誤り: トラックの遅延予想ではなく、屋外の荷捌き場に放置する提案への反対です。",
              "explainMarks": [
                [
                  "She is objecting to leaving the crate outdoors",
                  "trap"
                ],
                [
                  "not predicting a truck delay",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "トラックの遅延予想ではなく",
                  "trap"
                ],
                [
                  "屋外の荷捌き場に放置する提案への反対です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They should ask the electrician to reschedule his visit.",
              "explain": "Wrong: The electrician comes Thursday afternoon, and neither speaker asks to move that visit.",
              "jaExplain": "誤り: 電気工事士の訪問は木曜午後であり、日程変更を頼む意図ではありません。",
              "explainMarks": [
                [
                  "The electrician comes Thursday afternoon",
                  "trap"
                ],
                [
                  "neither speaker asks to move that visit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電気工事士の訪問は木曜午後であり",
                  "trap"
                ],
                [
                  "日程変更を頼む意図ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The kiln crate should not be left outdoors on the loading dock.",
              "explain": "Correct: Warns that heavy rain Wednesday would soak the electrical equipment if left outside, leading the man to clear indoor storage.",
              "jaExplain": "正解: 水曜は一日中土砂降り予報なので、屋外の荷捌き場に木箱を置くと濡れてしまうという反対の意図です。",
              "explainMarks": [
                [
                  "Warns that heavy rain Wednesday would soak the electrical equipment if left outside",
                  "answer"
                ],
                [
                  "leading the man to clear indoor storage",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋外の荷捌き場に木箱を置くと濡れてしまうという反対の意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The studio needs to repair a leak near the back door.",
              "explain": "Wrong: The alcove by the back door is described as dry indoor storage, with no roof leak mentioned.",
              "jaExplain": "誤り: 裏口横の保管スペースは乾燥した屋内空間であり、雨漏り修理の話はありません。",
              "explainMarks": [
                [
                  "The alcove by the back door is described as dry indoor storage",
                  "trap"
                ],
                [
                  "with no roof leak mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "裏口横の保管スペースは乾燥した屋内空間であり",
                  "trap"
                ],
                [
                  "雨漏り修理の話はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q40",
          "family": "f03-q40-ceramics-man-action",
          "number": 40,
          "prompt": "What will the man do next?",
          "skill": "part3.action.closing-commitment",
          "evidence": "Let me clear space inside the dry storage alcove by the back door.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Call freight dispatch to push delivery back to Friday",
              "explain": "Wrong: He accepts Wednesday delivery and prepares indoor storage instead of postponing shipping.",
              "jaExplain": "誤り: 金曜へ納品を戻す電話はせず、水曜到着を受け入れて屋内スペースを空けます。",
              "explainMarks": [
                [
                  "He accepts Wednesday delivery and prepares indoor storage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜へ納品を戻す電話はせず",
                  "trap"
                ],
                [
                  "水曜到着を受け入れて屋内スペースを空けます",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Make room inside an indoor storage area",
              "explain": "Correct: Paraphrases 'clear space inside the dry storage alcove by the back door'.",
              "jaExplain": "正解: 裏口横の乾燥した屋内保管スペースを片付けて場所を確保するという発言の言い換えです。",
              "explainMarks": [
                [
                  "'clear space inside the dry storage alcove by the back door'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "裏口横の乾燥した屋内保管スペースを片付けて場所を確保するという発言の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Buy waterproof tarps to cover the loading dock",
              "explain": "Wrong: He notes even wrapped pallets could get soaked outside, so he moves storage indoors rather than buying tarps.",
              "jaExplain": "誤り: 防水シートを買うのではなく、屋内へ搬入できるようスペースを空けます。",
              "explainMarks": [
                [
                  "He notes even wrapped pallets could get soaked outside",
                  "trap"
                ],
                [
                  "he moves storage indoors rather than buying tarps",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "防水シートを買うのではなく",
                  "trap"
                ],
                [
                  "屋内へ搬入できるようスペースを空けます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Inspect the electrical breaker panel before Thursday",
              "explain": "Wrong: The licensed electrician is responsible for installing the dedicated breaker Thursday afternoon.",
              "jaExplain": "誤り: 専用ブレーカーの設置は木曜午後に資格を持つ電気工事士が行います。",
              "explainMarks": [
                [
                  "The licensed electrician is responsible for installing the dedicated breaker Thursday afternoon",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木曜午後に資格を持つ電気工事士が行います",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p3-04",
      "family": "f03-p3-04-solar-inverter-delay-3spk",
      "part": 3,
      "range": [
        41,
        43
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock03/f03-p3-04.mp3",
      "leadIn": "Questions 41 through 43 refer to the following conversation with three speakers.",
      "accents": [
        "AU",
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Woman (Claire)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Colin and Bram, why isn't the rooftop solar array wired at the city library yet?",
          "start": 6.43,
          "end": 10.98
        },
        {
          "speaker": "Man 1 (Colin)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "The aluminum rails passed inspection, Claire, but two power inverters arrived from Solaris Energy's supplier with cracked housings.",
          "start": 11.26,
          "end": 18.88
        },
        {
          "speaker": "Man 2 (Bram)",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "I just checked stock at our Tacoma depot. They have two identical replacement units ready, so I can drive down now and collect them.",
          "start": 19.16,
          "end": 27.43
        },
        {
          "speaker": "Woman (Claire)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Thanks, Bram. Colin, please tell the library director we're moving final testing to Thursday morning.",
          "start": 27.71,
          "end": 33.36
        },
        {
          "speaker": "Man 1 (Colin)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Will do. What about the cracked units?",
          "start": 33.64,
          "end": 36.22
        },
        {
          "speaker": "Woman (Claire)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "I'll photograph them and file the supplier damage claim right away.",
          "start": 36.5,
          "end": 40.03
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q41",
          "family": "f03-q41-solar-delay-cause",
          "number": 41,
          "prompt": "What caused the wiring delay at the city library?",
          "skill": "part3.detail.3speaker-cause",
          "evidence": "two power inverters arrived from Solaris Energy's supplier with cracked housings.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "The aluminum mounting rails failed a safety inspection.",
              "explain": "Wrong: Colin explicitly states the aluminum rails passed inspection.",
              "jaExplain": "誤り: アルミ製レールは検査に合格済み（passed inspection）と明言されています。",
              "explainMarks": [
                [
                  "Colin explicitly states the aluminum rails passed inspection",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アルミ製レールは検査に合格済み（passed inspection）と明言されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The Tacoma depot ran out of replacement equipment.",
              "explain": "Wrong: Bram confirms the Tacoma depot has two identical replacement units in stock.",
              "jaExplain": "誤り: タコマ拠点に同一の交換用機器の在庫が2台あるとBramが確認しています。",
              "explainMarks": [
                [
                  "Bram confirms the Tacoma depot has two identical replacement units in stock",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タコマ拠点に同一の交換用機器の在庫が2台あるとBramが確認しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The library director requested a Thursday start date.",
              "explain": "Wrong: Shifting final testing to Thursday morning is a consequence of the damaged inverters, not the library's request.",
              "jaExplain": "誤り: 木曜朝への延期は部品破損の結果として図書館長へ伝える内容であり、原因ではありません。",
              "explainMarks": [
                [
                  "Shifting final testing to Thursday morning is a consequence of the damaged inverters",
                  "trap"
                ],
                [
                  "not the library's request",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部品破損の結果として図書館長へ伝える内容であり",
                  "trap"
                ],
                [
                  "原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Two power inverters were delivered with damaged casings.",
              "explain": "Correct: Paraphrases Colin's report that two power inverters arrived with 'cracked housings'.",
              "jaExplain": "正解: パワーインバーター2台が外装割れ（cracked housings）の状態で届いたというColinの報告と一致します。",
              "explainMarks": [
                [
                  "Colin's report that two power inverters arrived with 'cracked housings'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パワーインバーター2台が外装割れ（cracked housings）の状態で届いたというColinの報告と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q42",
          "family": "f03-q42-solar-bram-offer",
          "number": 42,
          "prompt": "What does Bram offer to do?",
          "skill": "part3.action.3speaker-attribution",
          "evidence": "They have two identical replacement units ready, so I can drive down now and collect them.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Notify the library director about the testing schedule",
              "explain": "Trap: Speaker swap! Claire asks Colin, not Bram, to update the library director.",
              "jaExplain": "罠: 図書館長へ最終テストの変更を伝えるのはColinであり、Bramの担当ではありません。",
              "explainMarks": [
                [
                  "not Bram",
                  "trap"
                ],
                [
                  "update the library director",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "図書館長へ最終テストの変更を伝えるのはColinであり",
                  "trap"
                ],
                [
                  "Bramの担当ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Drive to a regional depot to pick up replacement inverters",
              "explain": "Correct: Paraphrases Bram's offer to drive down to the Tacoma depot now and collect the two identical replacement units.",
              "jaExplain": "正解: タコマの地域拠点まで車を走らせて交換用インバーター2台を引き取ってくるというBramの申し出と一致します。",
              "explainMarks": [
                [
                  "Bram's offer to drive down to the Tacoma depot now and collect the two identical replacement units",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タコマの地域拠点まで車を走らせて交換用インバーター2台を引き取ってくるというBramの申し出と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Take photos of the damaged housings for a claim",
              "explain": "Trap: Speaker swap! Claire says she herself will photograph the cracked units and file the claim.",
              "jaExplain": "罠: 破損箇所を撮影して補償請求を行うのはClaire自身であり、Bramではありません。",
              "explainMarks": [
                [
                  "Speaker swap! Claire says she herself will photograph the cracked units and file the claim",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "破損箇所を撮影して補償請求を行うのはClaire自身であり",
                  "trap"
                ],
                [
                  "Bramではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Reinspect the rooftop aluminum mounting rails",
              "explain": "Wrong: The rails already passed inspection and need no recheck.",
              "jaExplain": "誤り: レールはすでに検査に合格しており、再点検の予定はありません。",
              "explainMarks": [
                [
                  "The rails already passed inspection and need no recheck",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レールはすでに検査に合格しており",
                  "trap"
                ],
                [
                  "再点検の予定はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q43",
          "family": "f03-q43-solar-claire-action",
          "number": 43,
          "prompt": "What will Claire do next?",
          "skill": "part3.action.3speaker-closing",
          "evidence": "I'll photograph them and file the supplier damage claim right away.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Call the Tacoma depot to reserve spare rails",
              "explain": "Wrong: Bram already checked Tacoma stock for inverters, not rails.",
              "jaExplain": "誤り: タコマ拠点の在庫確認はすでにBramが済ませており、対象もレールではなくインバーターです。",
              "explainMarks": [
                [
                  "Bram already checked Tacoma stock for inverters",
                  "trap"
                ],
                [
                  "not rails",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タコマ拠点の在庫確認はすでにBramが済ませており",
                  "trap"
                ],
                [
                  "対象もレールではなくインバーターです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Meet with the library director on Thursday morning",
              "explain": "Trap: Echoes 'Thursday morning' (final testing) and 'library director' (whom Colin will notify), not Claire's immediate task.",
              "jaExplain": "罠: 木曜朝は最終テストの予定であり、館長への連絡はColinの担当です。",
              "explainMarks": [
                [
                  "'Thursday morning' (final testing) and 'library director'",
                  "trap"
                ],
                [
                  "not Claire's immediate task",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木曜朝は最終テストの予定であり",
                  "trap"
                ],
                [
                  "館長への連絡はColinの担当です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Document the damaged units and submit a supplier claim",
              "explain": "Correct: Directly paraphrases Claire's final turn ('photograph them and file the supplier damage claim right away').",
              "jaExplain": "正解: 破損品を撮影して仕入先への損害請求手続きをすぐに行うというClaireの最終発言と一致します。",
              "explainMarks": [
                [
                  "Claire's final turn",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "破損品を撮影して仕入先への損害請求手続きをすぐに行うというClaireの最終発言と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Wire the solar array before Bram returns",
              "explain": "Wrong: Wiring cannot finish until Bram brings the replacement inverters back from Tacoma.",
              "jaExplain": "誤り: 交換用インバーターが届くまで配線作業は完了できません。",
              "explainMarks": [
                [
                  "Wiring cannot finish until Bram brings the replacement inverters back from Tacoma",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用インバーターが届くまで配線作業は完了できません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-05",
      "family": "f03-p3-05-bakery-pastry-cartons",
      "part": 3,
      "range": [
        44,
        46
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-05.mp3",
      "leadIn": "Questions 44 through 46 refer to the following conversation.",
      "accents": [
        "UK",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Hi, I'm calling from Bramwell and Rye Bakery about the compostable pastry boxes we ordered last week.",
          "start": 4.98,
          "end": 10.97
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Hello! Is there an issue with the shipment?",
          "start": 11.25,
          "end": 13.76
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "The lids bend whenever our drivers stack more than four boxes high inside the delivery vans.",
          "start": 14.04,
          "end": 19.44
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Ah, our standard three-hundred-gram board is built for counter takeout. For van routes, I recommend switching to our reinforced four-twenty-gram corrugated cartons.",
          "start": 19.72,
          "end": 29.05
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Can we test those before buying a pallet?",
          "start": 29.33,
          "end": 31.44
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Definitely. I'll courier twenty sample cartons tomorrow so you can trial them on Friday's cafe deliveries.",
          "start": 31.72,
          "end": 38.11
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q44",
          "family": "f03-q44-bakery-box-issue",
          "number": 44,
          "prompt": "What problem is the man having with the pastry boxes?",
          "skill": "part3.detail.problem-paraphrase",
          "evidence": "The lids bend whenever our drivers stack more than four boxes high inside the delivery vans.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Their lids buckle when stacked during van deliveries.",
              "explain": "Correct: Paraphrases the Bramwell & Rye Bakery caller's report that the lids bend whenever drivers stack more than four boxes high inside the delivery vans.",
              "jaExplain": "正解: ブラムウェル＆ライ・ベーカリーの配送バンで5段以上積み重ねると蓋が曲がってしまう（lids bend）という不具合の言い換えです。",
              "explainMarks": [
                [
                  "the Bramwell & Rye Bakery caller's report that the lids bend whenever drivers stack more than four boxes high inside the delivery vans",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ブラムウェル＆ライ・ベーカリーの配送バンで5段以上積み重ねると蓋が曲がってしまう（lids bend）という不具合の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The bakery's logo was printed in the wrong color.",
              "explain": "Wrong: No printing or logo defect is mentioned in the dialogue.",
              "jaExplain": "誤り: ロゴや印刷色の不良については一切触れられていません。",
              "explainMarks": [
                [
                  "No printing or logo defect is mentioned in the dialogue",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ロゴや印刷色の不良については一切触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The material is not genuinely compostable.",
              "explain": "Trap: Echoes 'compostable pastry boxes', which describes the product line with no complaint about compostability.",
              "jaExplain": "罠: 堆肥化可能（compostable）という製品名に引っ掛けた誤答で、素材基準への不満ではありません。",
              "explainMarks": [
                [
                  "'compostable pastry boxes'",
                  "trap"
                ],
                [
                  "describes the product line with no complaint about compostability",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "素材基準への不満ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The delivery vans do not have enough shelf height.",
              "explain": "Wrong: The vans hold stacked boxes fine; the cardboard lids themselves are too thin to support heavy stacking.",
              "jaExplain": "誤り: バンの棚の高さではなく、箱の蓋の強度不足が問題です。",
              "explainMarks": [
                [
                  "The vans hold stacked boxes fine",
                  "trap"
                ],
                [
                  "the cardboard lids themselves are too thin to support heavy stacking",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バンの棚の高さではなく",
                  "trap"
                ],
                [
                  "箱の蓋の強度不足が問題です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q45",
          "family": "f03-q45-bakery-woman-recommendation",
          "number": 45,
          "prompt": "What does the woman recommend?",
          "skill": "part3.detail.recommendation",
          "evidence": "For van routes, I recommend switching to our reinforced four-twenty-gram corrugated cartons.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Stacking no more than two boxes per tray",
              "explain": "Wrong: Instead of restricting how drivers load vans, she proposes stronger packaging.",
              "jaExplain": "誤り: 積み重ね段数を2段に減らす提案ではなく、より丈夫な梱包材への切り替えを勧めています。",
              "explainMarks": [
                [
                  "Instead of restricting how drivers load vans",
                  "trap"
                ],
                [
                  "she proposes stronger packaging",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "積み重ね段数を2段に減らす提案ではなく",
                  "trap"
                ],
                [
                  "より丈夫な梱包材への切り替えを勧めています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Using the cartons exclusively for cafe counter takeout",
              "explain": "Trap: She mentions the 300-gram board was designed for counter takeout, but her recommendation for van routes is heavier board.",
              "jaExplain": "罠: 300グラム紙が店頭テイクアウト向けだと説明しただけで、配送向けにそれを続ける提案ではありません。",
              "explainMarks": [
                [
                  "She mentions the 300-gram board was designed for counter takeout",
                  "trap"
                ],
                [
                  "her recommendation for van routes is heavier board",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送向けにそれを続ける提案ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Ordering a full pallet immediately to lock in pricing",
              "explain": "Wrong: The man asks to test samples before buying a pallet, and she agrees to courier 20 sample cartons for a trial.",
              "jaExplain": "誤り: パレット単位の即発注ではなく、まず見本品で試す流れになっています。",
              "explainMarks": [
                [
                  "The man asks to test samples before buying a pallet",
                  "trap"
                ],
                [
                  "she agrees to courier 20 sample cartons for a trial",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パレット単位の即発注ではなく",
                  "trap"
                ],
                [
                  "まず見本品で試す流れになっています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Upgrading to heavier reinforced corrugated cartons",
              "explain": "Correct: Directly paraphrases 'switching to our reinforced four-twenty-gram corrugated cartons'.",
              "jaExplain": "正解: より厚手で補強された420グラムの段ボール箱への切り替え提案と一致します。",
              "explainMarks": [
                [
                  "'switching to our reinforced four-twenty-gram corrugated cartons'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "より厚手で補強された420グラムの段ボール箱への切り替え提案と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.rejected-suggestion-resolution",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q46",
          "family": "f03-q46-bakery-tomorrow-shipment",
          "number": 46,
          "prompt": "What will the woman send tomorrow?",
          "skill": "part3.action.next-step",
          "evidence": "I'll courier twenty sample cartons tomorrow so you can trial them on Friday's cafe deliveries.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A replacement pallet of three-hundred-gram boxes",
              "explain": "Wrong: She is sending 20 reinforced samples, not a full pallet of the weaker 300-gram boxes.",
              "jaExplain": "誤り: 元の300グラム箱のパレットではなく、補強タイプの見本20箱を送ります。",
              "explainMarks": [
                [
                  "She is sending 20 reinforced samples",
                  "trap"
                ],
                [
                  "not a full pallet of the weaker 300-gram boxes",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "元の300グラム箱のパレットではなく",
                  "trap"
                ],
                [
                  "補強タイプの見本20箱を送ります",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Sample reinforced cartons for a delivery trial",
              "explain": "Correct: Matches her promise to courier 20 sample cartons tomorrow for Friday's cafe route test.",
              "jaExplain": "正解: 金曜日のカフェ配送で試せるよう、補強箱のサンプル20個を明日クーリエ便で送ると約束しています。",
              "explainMarks": [
                [
                  "her promise to courier 20 sample cartons tomorrow for Friday's cafe route test",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜日のカフェ配送で試せるよう",
                  "answer"
                ],
                [
                  "補強箱のサンプル20個を明日クーリエ便で送ると約束しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A revised wholesale price quote by email",
              "explain": "Wrong: Pricing is not discussed; she sends physical sample cartons via courier.",
              "jaExplain": "誤り: 見積書メールではなく、実物のサンプル箱をクーリエ便で発送します。",
              "explainMarks": [
                [
                  "Pricing is not discussed",
                  "trap"
                ],
                [
                  "she sends physical sample cartons via courier",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "見積書メールではなく",
                  "trap"
                ],
                [
                  "実物のサンプル箱をクーリエ便で発送します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Plastic lid inserts for the existing boxes",
              "explain": "Wrong: Plastic inserts are never mentioned; she recommends reinforced corrugated cartons.",
              "jaExplain": "誤り: プラスチック製の中敷きではなく、補強段ボール箱のサンプルを送付します。",
              "explainMarks": [
                [
                  "Plastic inserts are never mentioned",
                  "trap"
                ],
                [
                  "she recommends reinforced corrugated cartons",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "プラスチック製の中敷きではなく",
                  "trap"
                ],
                [
                  "補強段ボール箱のサンプルを送付します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-06",
      "family": "f03-p3-06-podcast-studio-ceo-intent",
      "part": 3,
      "range": [
        47,
        49
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-06.mp3",
      "leadIn": "Questions 47 through 49 refer to the following conversation.",
      "accents": [
        "CA",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Hi, I'd like to reserve Studio B at Corvus Audio for a three-person executive podcast on Tuesday at two.",
          "start": 4.64,
          "end": 12.48
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Studio B only has two vocal microphones wired to the console, so for three speakers you'll need Studio A.",
          "start": 12.76,
          "end": 19.81
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Is Studio A free Tuesday afternoon?",
          "start": 20.09,
          "end": 22.82
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "It's booked until three-thirty, unless Wednesday morning works better for your team.",
          "start": 23.1,
          "end": 27.54
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Our CEO flies to Singapore Tuesday night.",
          "start": 27.82,
          "end": 30.32
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Understood. Let's book Studio A for four o'clock Tuesday, and I'll waive the after-hours setup charge.",
          "start": 30.6,
          "end": 37.22
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q47",
          "family": "f03-q47-podcast-studio-b-limit",
          "number": 47,
          "prompt": "Why does the man say Studio B is unsuitable?",
          "skill": "part3.detail.reason-paraphrase",
          "evidence": "Studio B only has two vocal microphones wired to the console, so for three speakers you'll need Studio A.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "It is already booked by another client on Tuesday.",
              "explain": "Trap: Studio A (not Studio B) is booked until 3:30 Tuesday.",
              "jaExplain": "罠: 火曜3時30分まで埋まっているのはスタジオAであり、スタジオBではありません。",
              "explainMarks": [
                [
                  "Studio A (not Studio B) is booked until 3:30 Tuesday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜3時30分まで埋まっているのはスタジオAであり",
                  "trap"
                ],
                [
                  "スタジオBではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Its mixing console is currently being repaired.",
              "explain": "Wrong: The console works fine; Studio B simply has only two vocal microphones wired to it.",
              "jaExplain": "誤り: コンソールの故障ではなく、接続マイク本数が2本しかないことが理由です。",
              "explainMarks": [
                [
                  "The console works fine",
                  "trap"
                ],
                [
                  "Studio B simply has only two vocal microphones wired to it",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "コンソールの故障ではなく",
                  "trap"
                ],
                [
                  "接続マイク本数が2本しかないことが理由です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It does not have enough microphones for three speakers.",
              "explain": "Correct: Paraphrases that Studio B only has two vocal microphones wired to the console for a three-person podcast.",
              "jaExplain": "正解: スタジオBはボーカルマイクが2本しか配線されておらず、3名出演の番組に不足するためです。",
              "explainMarks": [
                [
                  "Studio B only has two vocal microphones wired to the console for a three-person podcast",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スタジオBはボーカルマイクが2本しか配線されておらず",
                  "answer"
                ],
                [
                  "3名出演の番組に不足するためです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It charges a higher after-hours setup fee.",
              "explain": "Wrong: The after-hours setup fee applies to the 4:00 P.M. Studio A slot, and the man waives it.",
              "jaExplain": "誤り: 時間外設営料はスタジオAの4時枠に対する料金で、しかも免除されます。",
              "explainMarks": [
                [
                  "The after-hours setup fee applies to the 4:00 P.M. Studio A slot",
                  "trap"
                ],
                [
                  "the man waives it",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "しかも免除されます",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q48",
          "family": "f03-q48-podcast-intention-singapore",
          "number": 48,
          "prompt": "What does the woman imply when she says, \"Our CEO flies to Singapore Tuesday night.\"?",
          "skill": "part3.intention.implied-rejection",
          "evidence": "Our CEO flies to Singapore Tuesday night.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "B",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The CEO will join the podcast remotely from Singapore.",
              "explain": "Wrong: Instead of recording remotely, they book Tuesday at 4:00 P.M. before the CEO departs.",
              "jaExplain": "誤り: シンガポールからの遠隔収録ではなく、出発前の火曜4時にスタジオ収録します。",
              "explainMarks": [
                [
                  "Instead of recording remotely",
                  "trap"
                ],
                [
                  "they book Tuesday at 4:00 P.M. before the CEO departs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シンガポールからの遠隔収録ではなく",
                  "trap"
                ],
                [
                  "出発前の火曜4時にスタジオ収録します",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Wednesday morning is not possible for the recording.",
              "explain": "Correct: Indirectly declines the man's Wednesday-morning suggestion because the CEO will already have left town Tuesday night.",
              "jaExplain": "正解: 火曜夜にCEOがシンガポールへ発つため、提案された水曜朝の収録は不可能だと暗に断っています。",
              "explainMarks": [
                [
                  "Indirectly declines the man's Wednesday-morning suggestion",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜夜にCEOがシンガポールへ発つため",
                  "answer"
                ],
                [
                  "提案された水曜朝の収録は不可能だと暗に断っています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The interview will focus on international air travel.",
              "explain": "Wrong: Singapore is simply the CEO's flight destination explaining scheduling availability, not the podcast topic.",
              "jaExplain": "誤り: シンガポール出張は日程制約の理由であり、番組テーマではありません。",
              "explainMarks": [
                [
                  "Singapore is simply the CEO's flight destination explaining scheduling availability",
                  "trap"
                ],
                [
                  "not the podcast topic",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シンガポール出張は日程制約の理由であり",
                  "trap"
                ],
                [
                  "番組テーマではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They need to finish editing the audio before two o'clock.",
              "explain": "Wrong: They book the session itself at 4:00 P.M. Tuesday, well after two o'clock.",
              "jaExplain": "誤り: 2時前に編集を終えるのではなく、火曜4時から収録を開始します。",
              "explainMarks": [
                [
                  "They book the session itself at 4:00 P.M. Tuesday",
                  "trap"
                ],
                [
                  "well after two o'clock",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2時前に編集を終えるのではなく",
                  "trap"
                ],
                [
                  "火曜4時から収録を開始します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 4
        },
        {
          "id": "f03-q49",
          "family": "f03-q49-podcast-waived-fee",
          "number": 49,
          "prompt": "What does the man agree to waive?",
          "skill": "part3.detail.fee-waiver",
          "evidence": "I'll waive the after-hours setup charge.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "The studio deposit for Studio B",
              "explain": "Wrong: They are booking Studio A, and no deposit is mentioned.",
              "jaExplain": "誤り: 予約するのはスタジオAであり、保証金免除の話ではありません。",
              "explainMarks": [
                [
                  "They are booking Studio",
                  "trap"
                ],
                [
                  "no deposit is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予約するのはスタジオAであり",
                  "trap"
                ],
                [
                  "保証金免除の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The rental fee for a third vocal microphone",
              "explain": "Wrong: Studio A already accommodates three speakers without extra microphone rental charges.",
              "jaExplain": "誤り: 3本目マイクのレンタル料ではなく、時間外設営料が免除対象です。",
              "explainMarks": [
                [
                  "Studio A already accommodates three speakers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3本目マイクのレンタル料ではなく",
                  "trap"
                ],
                [
                  "時間外設営料が免除対象です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The cancellation penalty for moving from two o'clock",
              "explain": "Wrong: No prior booking existed to cancel; she is making an initial reservation.",
              "jaExplain": "誤り: 新規予約の問い合わせであり、キャンセル料の話ではありません。",
              "explainMarks": [
                [
                  "No prior booking existed to cancel",
                  "trap"
                ],
                [
                  "she is making an initial reservation",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新規予約の問い合わせであり",
                  "trap"
                ],
                [
                  "キャンセル料の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An extra after-hours setup fee",
              "explain": "Correct: Directly matches 'waive the after-hours setup charge' for the 4:00 P.M. Tuesday booking.",
              "jaExplain": "正解: 火曜4時枠にかかる時間外設営料（after-hours setup charge）を免除すると約束しています。",
              "explainMarks": [
                [
                  "'waive the after-hours setup charge' for the 4:00 P.M. Tuesday booking",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜4時枠にかかる時間外設営料（after-hours setup charge）を免除すると約束しています",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-07",
      "family": "f03-p3-07-conservatory-qr-audioguide",
      "part": 3,
      "range": [
        50,
        52
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-07.mp3",
      "leadIn": "Questions 50 through 52 refer to the following conversation.",
      "accents": [
        "US",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Did you read the latest visitor survey from Pinecrest Conservatory? Guests dislike sharing plastic headsets on our greenhouse tour.",
          "start": 4.91,
          "end": 12.63
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Yes, so I'm testing a browser audio guide. Visitors scan QR plaques beside each plant bed and listen on their own phones in five languages.",
          "start": 12.91,
          "end": 22.39
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Smart move. What if cell signal drops inside the glass palm dome?",
          "start": 22.67,
          "end": 27.19
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "IT is installing two extra Wi-Fi repeaters in the dome before Saturday.",
          "start": 27.47,
          "end": 31.65
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Great, and reception can lend free portable chargers to guests with low batteries.",
          "start": 31.93,
          "end": 36.57
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q50",
          "family": "f03-q50-conservatory-survey-feedback",
          "number": 50,
          "prompt": "What did visitors complain about in the recent survey?",
          "skill": "part3.detail.feedback-paraphrase",
          "evidence": "Guests dislike sharing plastic headsets on our greenhouse tour.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Plant labels inside the greenhouse are too small to read.",
              "explain": "Wrong: Plaques are mentioned only as where new QR codes will be placed, not as a legibility complaint.",
              "jaExplain": "誤り: プレートの文字の大きさへの不満ではなく、QRコード設置先として触れられただけです。",
              "explainMarks": [
                [
                  "Plaques are mentioned only as where new QR codes will be placed",
                  "trap"
                ],
                [
                  "not as a legibility complaint",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "プレートの文字の大きさへの不満ではなく",
                  "trap"
                ],
                [
                  "QRコード設置先として触れられただけです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They do not like using shared audio headsets.",
              "explain": "Correct: Paraphrases 'Guests dislike sharing plastic headsets on our greenhouse tour'.",
              "jaExplain": "正解: 温室ツアーで共用のプラスチック製ヘッドセットを使うのが不評というアンケート結果と一致します。",
              "explainMarks": [
                [
                  "'Guests dislike sharing plastic headsets on our greenhouse tour'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "温室ツアーで共用のプラスチック製ヘッドセットを使うのが不評というアンケート結果と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Guided tours are only offered in English.",
              "explain": "Trap: The woman mentions five languages as a feature of the new QR guide, not as a survey complaint.",
              "jaExplain": "罠: 5か国語対応は新しいQRガイドの利点であり、調査で挙がった不満点ではありません。",
              "explainMarks": [
                [
                  "The woman mentions five languages as a feature of the new QR guide",
                  "trap"
                ],
                [
                  "not as a survey complaint",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5か国語対応は新しいQRガイドの利点であり",
                  "trap"
                ],
                [
                  "調査で挙がった不満点ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Admission tickets cost extra for the palm dome.",
              "explain": "Wrong: Ticket pricing is never discussed in the conversation.",
              "jaExplain": "誤り: 入館料やヤシのドームの追加料金については言及されていません。",
              "explainMarks": [
                [
                  "Ticket pricing is never discussed in the conversation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "言及されていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q51",
          "family": "f03-q51-conservatory-guide-feature",
          "number": 51,
          "prompt": "What does the woman say about the new audio guide?",
          "skill": "part3.detail.feature-paraphrase",
          "evidence": "Visitors scan QR plaques beside each plant bed and listen on their own phones in five languages.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Guests play it on their personal phones in multiple languages.",
              "explain": "Correct: Directly paraphrases streaming the browser guide on visitors' own phones in five languages.",
              "jaExplain": "正解: 来館者自身のスマートフォンで5か国語の音声を聴けるブラウザ型ガイドの説明と一致します。",
              "explainMarks": [
                [
                  "streaming the browser guide on visitors' own phones in five languages",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来館者自身のスマートフォンで5か国語の音声を聴けるブラウザ型ガイドの説明と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Visitors must download a paid mobile app before arriving.",
              "explain": "Wrong: It is a browser audio guide triggered by scanning QR plaques, with no paid app download required.",
              "jaExplain": "誤り: 有料アプリの事前ダウンロードではなく、QRを読み取ってブラウザで再生する仕組みです。",
              "explainMarks": [
                [
                  "It is a browser audio guide triggered by scanning QR plaques",
                  "trap"
                ],
                [
                  "with no paid app download required",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "有料アプリの事前ダウンロードではなく",
                  "trap"
                ],
                [
                  "QRを読み取ってブラウザで再生する仕組みです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It will replace guided tours led by conservatory staff.",
              "explain": "Wrong: It replaces the shared plastic headsets, not staff-led programs.",
              "jaExplain": "誤り: 置き換える対象は共用ヘッドセットであり、スタッフ案内を廃止する話ではありません。",
              "explainMarks": [
                [
                  "It replaces the shared plastic headsets",
                  "trap"
                ],
                [
                  "not staff-led programs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "置き換える対象は共用ヘッドセットであり",
                  "trap"
                ],
                [
                  "スタッフ案内を廃止する話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It works without any internet or wireless connection.",
              "explain": "Wrong: Because it needs wireless connectivity in the glass dome, IT is adding two Wi-Fi repeaters.",
              "jaExplain": "誤り: 通信が必要だからこそ、ヤシのドーム内にWi-Fi中継機を2台増設します。",
              "explainMarks": [
                [
                  "it needs wireless connectivity in the glass dome",
                  "trap"
                ],
                [
                  "IT is adding two Wi-Fi repeaters",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通信が必要だからこそ",
                  "trap"
                ],
                [
                  "ヤシのドーム内にWi-Fi中継機を2台増設します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q52",
          "family": "f03-q52-conservatory-signal-fix",
          "number": 52,
          "prompt": "How will the conservatory address weak signal inside the palm dome?",
          "skill": "part3.detail.solution-paraphrase",
          "evidence": "IT is installing two extra Wi-Fi repeaters in the dome before Saturday.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "By lending guests portable battery packs at reception",
              "explain": "Trap: Portable chargers solve low phone batteries, not weak wireless signal inside the palm dome.",
              "jaExplain": "罠: 受付でのモバイルバッテリー貸出は電池切れ対策であり、電波対策ではありません。",
              "explainMarks": [
                [
                  "Portable chargers solve low phone batteries",
                  "trap"
                ],
                [
                  "not weak wireless signal inside the palm dome",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受付でのモバイルバッテリー貸出は電池切れ対策であり",
                  "trap"
                ],
                [
                  "電波対策ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By keeping plastic headsets available inside the dome",
              "explain": "Wrong: They are phasing out shared headsets rather than keeping them for the dome.",
              "jaExplain": "誤り: 共用ヘッドセットを残すのではなく、Wi-Fi環境を補強します。",
              "explainMarks": [
                [
                  "They are phasing out shared headsets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "共用ヘッドセットを残すのではなく",
                  "trap"
                ],
                [
                  "Wi-Fi環境を補強します",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By adding two Wi-Fi repeaters before the weekend",
              "explain": "Correct: Paraphrases 'IT is installing two extra Wi-Fi repeaters in the dome before Saturday'.",
              "jaExplain": "正解: 土曜日までにIT部門がドーム内へWi-Fi中継機を2台追加設置するという対策の言い換えです。",
              "explainMarks": [
                [
                  "'IT is installing two extra Wi-Fi repeaters in the dome before Saturday'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "土曜日までにIT部門がドーム内へWi-Fi中継機を2台追加設置するという対策の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By moving QR plaques outdoors beside the entrance",
              "explain": "Wrong: The QR plaques remain beside each plant bed inside the conservatory.",
              "jaExplain": "誤り: QRプレートは各花壇の横に設置されたままで、屋外へ移す計画はありません。",
              "explainMarks": [
                [
                  "The QR plaques remain beside each plant bed inside the conservatory",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋外へ移す計画はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.cross-turn-synthesis",
          "evidenceTurn": 3
        }
      ]
    },
    {
      "id": "f03-p3-08",
      "family": "f03-p3-08-warehouse-chiller-curtain-3spk",
      "part": 3,
      "range": [
        53,
        55
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock03/f03-p3-08.mp3",
      "leadIn": "Questions 53 through 55 refer to the following conversation with three speakers.",
      "accents": [
        "CA",
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Man (Devon)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Amina and Tessa, Solway Freight's alert shows Chiller Bay Four rose three degrees overnight, risking sixteen pallets of fresh berries.",
          "start": 6.77,
          "end": 14.22
        },
        {
          "speaker": "Woman 1 (Amina)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "I checked the seal, Devon. A forklift clipped the vinyl strip curtain during unloading and tore two strips loose.",
          "start": 14.5,
          "end": 21.24
        },
        {
          "speaker": "Woman 2 (Tessa)",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Bay Two just cleared its dairy shipment and is holding at two degrees. My crew can transfer the berries in twenty minutes.",
          "start": 21.52,
          "end": 28.44
        },
        {
          "speaker": "Man (Devon)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Great, Tessa, please start moving them now.",
          "start": 28.72,
          "end": 31.25
        },
        {
          "speaker": "Woman 1 (Amina)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Should I report the torn curtain?",
          "start": 31.53,
          "end": 33.19
        },
        {
          "speaker": "Man (Devon)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "I'll call the door contractor myself so they replace it before tonight's intake.",
          "start": 33.47,
          "end": 37.44
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q53",
          "family": "f03-q53-chiller-problem-report",
          "number": 53,
          "prompt": "What problem does Devon report?",
          "skill": "part3.detail.3speaker-problem",
          "evidence": "Solway Freight's alert shows Chiller Bay Four rose three degrees overnight, risking sixteen pallets of fresh berries.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A dairy shipment failed to depart from Bay Two on time.",
              "explain": "Wrong: Tessa states Bay Two has already cleared its dairy shipment.",
              "jaExplain": "誤り: 第2冷却室の乳製品出荷はすでに完了済みとTessaが述べています。",
              "explainMarks": [
                [
                  "Tessa states Bay Two has already cleared its dairy shipment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに完了済みとTessaが述べています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Sixteen pallets of berries were delivered to the wrong dock.",
              "explain": "Wrong: The berries are stored in Chiller Bay Four as intended, but the room grew too warm overnight.",
              "jaExplain": "誤り: 誤配送ではなく、第4冷却室の温度が一晩で上昇したことが問題です。",
              "explainMarks": [
                [
                  "The berries are stored in Chiller Bay Four as intended",
                  "trap"
                ],
                [
                  "the room grew too warm overnight",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "誤配送ではなく",
                  "trap"
                ],
                [
                  "第4冷却室の温度が一晩で上昇したことが問題です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The automated temperature sensor stopped logging readings.",
              "explain": "Wrong: The alert system worked properly and warned Devon of the three-degree rise.",
              "jaExplain": "誤り: 温度センサーは正常に警報を出しており、計測停止ではありません。",
              "explainMarks": [
                [
                  "The alert system worked properly and warned Devon of the three-degree rise",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "温度センサーは正常に警報を出しており",
                  "trap"
                ],
                [
                  "計測停止ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A refrigerated bay grew warmer overnight, threatening produce.",
              "explain": "Correct: Paraphrases that Chiller Bay Four rose three degrees overnight, putting 16 pallets of fresh berries at risk.",
              "jaExplain": "正解: 第4冷却室の温度が一晩で3度上がり、新鮮なベリー16パレットが傷む恐れがあるという報告と一致します。",
              "explainMarks": [
                [
                  "Chiller Bay Four rose three degrees overnight",
                  "answer"
                ],
                [
                  "putting 16 pallets of fresh berries at risk",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第4冷却室の温度が一晩で3度上がり",
                  "answer"
                ],
                [
                  "新鮮なベリー16パレットが傷む恐れがあるという報告と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q54",
          "family": "f03-q54-chiller-amina-cause",
          "number": 54,
          "prompt": "According to Amina, what caused the temperature increase?",
          "skill": "part3.detail.3speaker-attribution",
          "evidence": "A forklift clipped the vinyl strip curtain during unloading and tore two strips loose.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A compressor motor inside Bay Four broke down.",
              "explain": "Wrong: No mechanical compressor failure is mentioned; the cold air leaked through a torn doorway curtain.",
              "jaExplain": "誤り: 冷却機本体の故障ではなく、出入口のビニールカーテン破損が原因です。",
              "explainMarks": [
                [
                  "No mechanical compressor failure is mentioned",
                  "trap"
                ],
                [
                  "the cold air leaked through a torn doorway curtain",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冷却機本体の故障ではなく",
                  "trap"
                ],
                [
                  "出入口のビニールカーテン破損が原因です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An overnight power outage affected the warehouse.",
              "explain": "Wrong: Bay Two is holding steady at two degrees, and Amina blames a damaged strip curtain.",
              "jaExplain": "誤り: 停電ではなく、荷下ろし時のフォークリフト接触によるカーテン破損です。",
              "explainMarks": [
                [
                  "Bay Two is holding steady at two degrees",
                  "trap"
                ],
                [
                  "Amina blames a damaged strip curtain",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "停電ではなく",
                  "trap"
                ],
                [
                  "荷下ろし時のフォークリフト接触によるカーテン破損です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A forklift tore part of the bay's vinyl strip curtain.",
              "explain": "Correct: Directly matches Amina's finding that a forklift clipped the vinyl strip curtain during unloading and tore two strips loose.",
              "jaExplain": "正解: 荷下ろし中にフォークリフトがビニールカーテンに接触し2枚破ったというAminaの点検結果と一致します。",
              "explainMarks": [
                [
                  "Amina's finding that a forklift clipped the vinyl strip curtain during unloading and tore two strips loose",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "荷下ろし中にフォークリフトがビニールカーテンに接触し2枚破ったというAminaの点検結果と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A contractor left the loading door propped open.",
              "explain": "Trap: The door contractor is who Devon will call next to fix the curtain, not who caused the tear.",
              "jaExplain": "罠: ドア業者はこれから修理を依頼する相手であり、原因を作ったわけではありません。",
              "explainMarks": [
                [
                  "The door contractor is who Devon will call next to fix the curtain",
                  "trap"
                ],
                [
                  "not who caused the tear",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ドア業者はこれから修理を依頼する相手であり",
                  "trap"
                ],
                [
                  "原因を作ったわけではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q55",
          "family": "f03-q55-chiller-tessa-action",
          "number": 55,
          "prompt": "What will Tessa's crew do next?",
          "skill": "part3.action.3speaker-attribution",
          "evidence": "My crew can transfer the berries in twenty minutes.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Move the berry pallets into Chiller Bay Two",
              "explain": "Correct: Paraphrases Tessa's offer to transfer the berries into Bay Two in 20 minutes and Devon's instruction to start moving them now.",
              "jaExplain": "正解: 2度を維持している第2冷却室へベリーのパレットを移すというTessaの担当作業と一致します。",
              "explainMarks": [
                [
                  "Tessa's offer to transfer the berries into Bay Two in 20 minutes and Devon's instruction to start moving them now",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2度を維持している第2冷却室へベリーのパレットを移すというTessaの担当作業と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Contact the door contractor to order new vinyl strips",
              "explain": "Trap: Speaker swap! Devon explicitly says he himself will call the door contractor.",
              "jaExplain": "罠: ドア業者へ修理を手配するのはDevon自身であり、Tessaの班ではありません。",
              "explainMarks": [
                [
                  "Speaker swap! Devon explicitly says he himself will call the door contractor",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ドア業者へ修理を手配するのはDevon自身であり",
                  "trap"
                ],
                [
                  "Tessaの班ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Unload tonight's incoming dairy shipment early",
              "explain": "Wrong: The dairy shipment already left Bay Two, and tonight's intake happens after curtain repairs.",
              "jaExplain": "誤り: 乳製品はすでに第2冷却室から搬出済みであり、今夜の入荷を前倒しする話ではありません。",
              "explainMarks": [
                [
                  "The dairy shipment already left Bay Two",
                  "trap"
                ],
                [
                  "tonight's intake happens after curtain repairs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乳製品はすでに第2冷却室から搬出済みであり",
                  "trap"
                ],
                [
                  "今夜の入荷を前倒しする話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Inspect the forklift that damaged the doorway seal",
              "explain": "Wrong: Neither speaker asks Tessa's crew to inspect the forklift; saving the berries is their priority.",
              "jaExplain": "誤り: フォークリフトの点検ではなく、傷みやすいベリーの移送が最優先任務です。",
              "explainMarks": [
                [
                  "Neither speaker asks Tessa's crew to inspect the forklift",
                  "trap"
                ],
                [
                  "saving the berries is their priority",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フォークリフトの点検ではなく",
                  "trap"
                ],
                [
                  "傷みやすいベリーの移送が最優先任務です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 2
        }
      ]
    },
    {
      "id": "f03-p3-09",
      "family": "f03-p3-09-optics-expo-print-intent",
      "part": 3,
      "range": [
        56,
        58
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-09.mp3",
      "leadIn": "Questions 56 through 58 refer to the following conversation.",
      "accents": [
        "US",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Is the Noriaki Sensors laser demo case packed for next week's trade expo in Boston?",
          "start": 5.21,
          "end": 10.44
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "The optical hardware is wrapped and ready, though I still need to print three hundred updated spec brochures.",
          "start": 10.72,
          "end": 16.67
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Remember, freight seals our exhibit crate at noon today.",
          "start": 16.95,
          "end": 20.27
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Hmm, I won't finish editing the brochure layout before noon. Should we pay express air freight to send them Monday?",
          "start": 20.55,
          "end": 27.25
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "There's a twenty-four-hour print shop right across from the convention center.",
          "start": 27.53,
          "end": 31.37
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Oh, that saves a fortune! I'll upload the final file to that Boston shop as soon as it's ready.",
          "start": 31.65,
          "end": 36.77
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q56",
          "family": "f03-q56-optics-missing-items",
          "number": 56,
          "prompt": "What items are NOT yet packed for the Boston trade expo?",
          "skill": "part3.detail.negation-check",
          "evidence": "The optical hardware is wrapped and ready, though I still need to print three hundred updated spec brochures.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Updated product specification brochures",
              "explain": "Correct: The man confirms Noriaki Sensors' optical hardware is wrapped and ready, while the 300 updated spec brochures are still unprinted.",
              "jaExplain": "正解: ノリアキ・センサーズの光学機器本体は梱包済みですが、更新版の仕様書パンフレット300部がまだ印刷・梱包前です。",
              "explainMarks": [
                [
                  "The man confirms Noriaki Sensors' optical hardware is wrapped and ready",
                  "answer"
                ],
                [
                  "the 300 updated spec brochures are still unprinted",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "更新版の仕様書パンフレット300部がまだ印刷・梱包前です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Optical laser demonstration hardware",
              "explain": "Wrong: Explicitly ruled out because the man says 'The optical hardware is wrapped and ready'.",
              "jaExplain": "誤り: 光学機器（optical hardware）はすでに梱包完了と明言されています。",
              "explainMarks": [
                [
                  "Explicitly ruled out",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに梱包完了と明言されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Custom shipping crates for the booth",
              "explain": "Wrong: The exhibit crate is ready and scheduled to be sealed by freight at noon today.",
              "jaExplain": "誤り: 展示用木箱はすでに準備されており本日正午に封印されます。",
              "explainMarks": [
                [
                  "The exhibit crate is ready and scheduled to be sealed by freight at noon today",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "展示用木箱はすでに準備されており本日正午に封印されます",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Power cables for the convention center display",
              "explain": "Wrong: Power cables are never mentioned in the conversation.",
              "jaExplain": "誤り: 電源ケーブルについては会話で一切触れられていません。",
              "explainMarks": [
                [
                  "Power cables are never mentioned in the conversation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電源ケーブルについては会話で一切触れられていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q57",
          "family": "f03-q57-optics-intention-printshop",
          "number": 57,
          "prompt": "What does the woman imply when she says, \"There's a twenty-four-hour print shop right across from the convention center.\"?",
          "skill": "part3.intention.implied-suggestion",
          "evidence": "There's a twenty-four-hour print shop right across from the convention center.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "D",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The man should work overnight to finish editing the brochure.",
              "explain": "Wrong: 'Twenty-four-hour' describes the Boston shop's convenient pickup hours, not asking the man to stay up all night.",
              "jaExplain": "誤り: 24時間営業はボストンの印刷店の利便性であり、男性に徹夜作業を求める意図ではありません。",
              "explainMarks": [
                [
                  "'Twenty-four-hour' describes the Boston shop's convenient pickup hours",
                  "trap"
                ],
                [
                  "not asking the man to stay up all night",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "24時間営業はボストンの印刷店の利便性であり",
                  "trap"
                ],
                [
                  "男性に徹夜作業を求める意図ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Freight staff can pick up the brochures after noon.",
              "explain": "Wrong: Freight seals the crate at noon today; they avoid shipping the brochures altogether.",
              "jaExplain": "誤り: 運送業者が午後回収するのではなく、パンフレットの輸送自体を不要にする提案です。",
              "explainMarks": [
                [
                  "Freight seals the crate at noon today",
                  "trap"
                ],
                [
                  "they avoid shipping the brochures altogether",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運送業者が午後回収するのではなく",
                  "trap"
                ],
                [
                  "パンフレットの輸送自体を不要にする提案です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Their local print vendor charges too much for color pages.",
              "explain": "Trap: The cost savings come from avoiding expensive express air freight, not from local print rates.",
              "jaExplain": "罠: 節約になるのは航空速達便の送料であり、地元の印刷料金への不満ではありません。",
              "explainMarks": [
                [
                  "The cost savings come from avoiding expensive express air freight",
                  "trap"
                ],
                [
                  "not from local print rates",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "節約になるのは航空速達便の送料であり",
                  "trap"
                ],
                [
                  "地元の印刷料金への不満ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They can print the brochures locally in Boston instead of paying for express air freight.",
              "explain": "Correct: Offers a cheaper, faster alternative to air-shipping paper brochures, confirmed when the man says 'that saves a fortune!'.",
              "jaExplain": "正解: 高額な航空速達便で送る代わりに、ボストンの会場向かいの印刷店で現地印刷すればよいという提案の意図です。",
              "explainMarks": [
                [
                  "Offers a cheaper",
                  "answer"
                ],
                [
                  "faster alternative to air-shipping paper brochures",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ボストンの会場向かいの印刷店で現地印刷すればよいという提案の意図です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 4
        },
        {
          "id": "f03-q58",
          "family": "f03-q58-optics-man-next",
          "number": 58,
          "prompt": "What will the man do after finishing the brochure layout?",
          "skill": "part3.action.closing-commitment",
          "evidence": "I'll upload the final file to that Boston shop as soon as it's ready.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Ask freight staff to delay sealing the exhibit crate",
              "explain": "Wrong: He lets the exhibit crate seal at noon as planned since the brochures will be printed in Boston.",
              "jaExplain": "誤り: 木箱の封印延期は頼まず、パンフレットのみ現地印刷に切り替えます。",
              "explainMarks": [
                [
                  "He lets the exhibit crate seal at noon as planned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木箱の封印延期は頼まず",
                  "trap"
                ],
                [
                  "パンフレットのみ現地印刷に切り替えます",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Submit the digital print file to the print shop in Boston",
              "explain": "Correct: Directly paraphrases 'upload the final file to that Boston shop as soon as it's ready'.",
              "jaExplain": "正解: レイアウトが完成し次第、最終データをボストンの印刷店へアップロード入稿するという発言の言い換えです。",
              "explainMarks": [
                [
                  "'upload the final file to that Boston shop as soon as it's ready'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レイアウトが完成し次第",
                  "answer"
                ],
                [
                  "最終データをボストンの印刷店へアップロード入稿するという発言の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Book Monday express air shipping for three hundred copies",
              "explain": "Wrong: He abandons express air freight once the woman points out the Boston print shop.",
              "jaExplain": "誤り: 航空速達便の案は女性の提案を受けて取りやめています。",
              "explainMarks": [
                [
                  "He abandons express air freight once the woman points out the Boston print shop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "航空速達便の案は女性の提案を受けて取りやめています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Unpack the optical demo hardware to double-check specs",
              "explain": "Wrong: The hardware stays wrapped and ready in the crate.",
              "jaExplain": "誤り: 光学機器は梱包済みのままで、開封確認は行いません。",
              "explainMarks": [
                [
                  "The hardware stays wrapped and ready in the crate",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "開封確認は行いません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-10",
      "family": "f03-p3-10-law-firm-archive-scanning",
      "part": 3,
      "range": [
        59,
        61
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-10.mp3",
      "leadIn": "Questions 59 through 61 refer to the following conversation.",
      "accents": [
        "UK",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Before Calder and Associates moves suites next month, what's the plan for our paper case files?",
          "start": 5.33,
          "end": 11.3
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Moving forty filing cabinets would eat half our new floor space, so I hired a certified scanning vendor.",
          "start": 11.58,
          "end": 18.06
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Good, provided client confidentiality stays protected.",
          "start": 18.34,
          "end": 21.62
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "They'll store every scanned docket in encrypted cloud folders and shred the originals after we verify them.",
          "start": 21.9,
          "end": 27.57
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "What about active litigation binders attorneys reference daily?",
          "start": 27.85,
          "end": 31.62
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Only cases closed before twenty twenty-two get scanned. Active binders move directly to the new offices.",
          "start": 31.9,
          "end": 38.07
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q59",
          "family": "f03-q59-law-reason-scanning",
          "number": 59,
          "prompt": "Why did the woman hire a document scanning vendor?",
          "skill": "part3.detail.reason-paraphrase",
          "evidence": "Moving forty filing cabinets would eat half our new floor space, so I hired a certified scanning vendor.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To cut monthly storage fees at an off-site warehouse",
              "explain": "Wrong: The 40 filing cabinets are currently in the firm's office and would crowd the new suite; no off-site warehouse fee is mentioned.",
              "jaExplain": "誤り: 外部倉庫の保管料削減ではなく、移転先オフィスの床面積を圧迫しないための電子化です。",
              "explainMarks": [
                [
                  "The 40 filing cabinets are currently in the firm's office and would crowd the new suite",
                  "trap"
                ],
                [
                  "no off-site warehouse fee is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "外部倉庫の保管料削減ではなく",
                  "trap"
                ],
                [
                  "移転先オフィスの床面積を圧迫しないための電子化です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To comply with a new court rule requiring electronic filings",
              "explain": "Wrong: No court mandate is cited; saving floor space in the new office suite is her stated reason.",
              "jaExplain": "誤り: 裁判所の規則ではなく、新オフィスの省スペース化が理由です。",
              "explainMarks": [
                [
                  "No court mandate is cited",
                  "trap"
                ],
                [
                  "saving floor space in the new office suite is her stated reason",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "裁判所の規則ではなく",
                  "trap"
                ],
                [
                  "新オフィスの省スペース化が理由です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To avoid crowding the firm's new office space with filing cabinets",
              "explain": "Correct: Paraphrases that moving 40 filing cabinets would 'eat half our new floor space'.",
              "jaExplain": "正解: キャビネット40台を運ぶと新オフィスの床面積の半分を占有してしまうためという理由の言い換えです。",
              "explainMarks": [
                [
                  "moving 40 filing cabinets would 'eat half our new floor space'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "キャビネット40台を運ぶと新オフィスの床面積の半分を占有してしまうためという理由の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To let attorneys access active litigation binders from home",
              "explain": "Wrong: Active litigation binders are NOT being scanned; they will be moved physically to the new offices.",
              "jaExplain": "誤り: 進行中の訴訟バインダーは電子化の対象外であり、物理的に新オフィスへ運びます。",
              "explainMarks": [
                [
                  "Active litigation binders are NOT being scanned",
                  "trap"
                ],
                [
                  "they will be moved physically to the new offices",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "進行中の訴訟バインダーは電子化の対象外であり",
                  "trap"
                ],
                [
                  "物理的に新オフィスへ運びます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q60",
          "family": "f03-q60-law-security-measure",
          "number": 60,
          "prompt": "How will the scanning vendor protect client confidentiality?",
          "skill": "part3.detail.security-paraphrase",
          "evidence": "They'll store every scanned docket in encrypted cloud folders and shred the originals after we verify them.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "By keeping paper originals locked inside forty metal cabinets",
              "explain": "Wrong: The paper originals will be shredded after the firm verifies the digital scans.",
              "jaExplain": "誤り: 原本をキャビネットに保管し続けるのではなく、電子データ確認後にシュレッダー廃棄します。",
              "explainMarks": [
                [
                  "The paper originals will be shredded after the firm verifies the digital scans",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "原本をキャビネットに保管し続けるのではなく",
                  "trap"
                ],
                [
                  "電子データ確認後にシュレッダー廃棄します",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By placing scanned records in encrypted cloud folders and shredding originals after review",
              "explain": "Correct: Directly summarizes storing scanned dockets in encrypted cloud folders and shredding originals once verified.",
              "jaExplain": "正解: 暗号化クラウドフォルダへ保存し、事務所側の確認完了後に原本を裁断廃棄する安全策と一致します。",
              "explainMarks": [
                [
                  "storing scanned dockets in encrypted cloud folders and shredding originals once verified",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "暗号化クラウドフォルダへ保存し",
                  "answer"
                ],
                [
                  "事務所側の確認完了後に原本を裁断廃棄する安全策と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By performing all scanning inside the new office suite",
              "explain": "Wrong: She never says scanning happens inside the new suite; she highlights encrypted cloud storage and verified shredding.",
              "jaExplain": "誤り: 新オフィス内での作業とは述べておらず、暗号化クラウド保存と確認後廃棄が安全策です。",
              "explainMarks": [
                [
                  "She never says scanning happens inside the new suite",
                  "trap"
                ],
                [
                  "she highlights encrypted cloud storage and verified shredding",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新オフィス内での作業とは述べておらず",
                  "trap"
                ],
                [
                  "暗号化クラウド保存と確認後廃棄が安全策です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By erasing client names from files closed before 2022",
              "explain": "Wrong: Redacting client names is never mentioned; full dockets are securely encrypted.",
              "jaExplain": "誤り: 顧客名の黒塗り削除ではなく、記録全体を暗号化して保管します。",
              "explainMarks": [
                [
                  "Redacting client names is never mentioned",
                  "trap"
                ],
                [
                  "full dockets are securely encrypted",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "顧客名の黒塗り削除ではなく",
                  "trap"
                ],
                [
                  "記録全体を暗号化して保管します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q61",
          "family": "f03-q61-law-excluded-files",
          "number": 61,
          "prompt": "Which files will NOT be sent to the scanning vendor?",
          "skill": "part3.detail.exception-paraphrase",
          "evidence": "Only cases closed before twenty twenty-two get scanned. Active binders move directly to the new offices.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Binders for ongoing legal cases",
              "explain": "Correct: Paraphrases 'Active binders move directly to the new offices' (and only cases closed before 2022 get scanned).",
              "jaExplain": "正解: 弁護士が日々参照する進行中案件のバインダー（active binders）は電子化せず新オフィスへ直接移動します。",
              "explainMarks": [
                [
                  "'Active binders move directly to the new offices'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電子化せず新オフィスへ直接移動します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Case files closed prior to 2022",
              "explain": "Wrong: Those older closed files are specifically the records that WILL be scanned.",
              "jaExplain": "誤り: 2022年より前に終了した案件こそがスキャン対象です。",
              "explainMarks": [
                [
                  "Those older closed files are specifically the records that WILL be scanned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2022年より前に終了した案件こそがスキャン対象です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Signed vendor contracts for the office relocation",
              "explain": "Wrong: Relocation vendor contracts are not mentioned among excluded case files.",
              "jaExplain": "誤り: 移転業者の契約書は除外対象として挙がっていません。",
              "explainMarks": [
                [
                  "Relocation vendor contracts are not mentioned among excluded case files",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "移転業者の契約書は除外対象として挙がっていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Records already verified by senior attorneys",
              "explain": "Trap: Verification occurs AFTER scanning before the paper originals are shredded, not as an exemption category.",
              "jaExplain": "罠: 確認作業はスキャン後に原本廃棄を許可するための工程であり、対象外書類ではありません。",
              "explainMarks": [
                [
                  "Verification occurs AFTER scanning before the paper originals are shredded",
                  "trap"
                ],
                [
                  "not as an exemption category",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "確認作業はスキャン後に原本廃棄を許可するための工程であり",
                  "trap"
                ],
                [
                  "対象外書類ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-11",
      "family": "f03-p3-11-freight-rate-table-3spk",
      "part": 3,
      "range": [
        62,
        64
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock03/f03-p3-11.mp3",
      "leadIn": "Questions 62 through 64 refer to the following conversation with three speakers and table.",
      "accents": [
        "US",
        "UK",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Brenda)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Gavin and Sora, Redstone Manufacturing needs to ship an eighty-five-kilogram prototype gearbox to our Munich plant via EuroLink Cargo.",
          "start": 6.92,
          "end": 15.56
        },
        {
          "speaker": "Man (Gavin)",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "That gearbox carries delicate calibrated sensors, Brenda, so live GPS tracking is mandatory.",
          "start": 15.84,
          "end": 23.03
        },
        {
          "speaker": "Woman 2 (Sora)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Keep the rate column in mind too. Engineering capped freight spend at six hundred fifty dollars for this test unit.",
          "start": 23.31,
          "end": 30.27
        },
        {
          "speaker": "Woman 1 (Brenda)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "And at eighty-five kilograms, any tier capped at fifty kilograms is too light.",
          "start": 30.55,
          "end": 35.69
        },
        {
          "speaker": "Man (Gavin)",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Right, so only one option on the table fits weight, tracking, and budget.",
          "start": 35.97,
          "end": 40.92
        },
        {
          "speaker": "Woman 1 (Brenda)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Great. I'll call EuroLink now to schedule the afternoon dock pickup.",
          "start": 41.2,
          "end": 45.07
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 3 GRAPHIC · AIR FREIGHT RATE TABLE",
        "title": "EuroLink Cargo Express Service Tiers",
        "subtitle": "Door-to-Door Rates · North America to Munich",
        "headers": [
          "Service Tier",
          "Max Weight",
          "Live GPS Tracking",
          "Rate"
        ],
        "rows": [
          [
            "Swift Parcel",
            "50 kg",
            "Included",
            "$480"
          ],
          [
            "Standard Cargo",
            "120 kg",
            "Not Available",
            "$540"
          ],
          [
            "Priority Freight",
            "100 kg",
            "Included",
            "$610"
          ],
          [
            "Charter Express",
            "200 kg",
            "Included",
            "$890"
          ]
        ],
        "highlightRow": 2,
        "footnote": "All service tiers deliver within 48 hours and include customs brokerage.",
        "bridgeNote": "The speakers establish three constraints: 85 kg weight (eliminates Swift Parcel at 50 kg), mandatory Live GPS Tracking (eliminates Standard Cargo where tracking is Not Available), and $650 budget cap (eliminates Charter Express at $890). Only Priority Freight (100 kg, Included, $610) qualifies, and its name is NEVER spoken.",
        "jaBridgeNote": "「重量85kg（上限50kgのSwift Parcel不可）・リアルタイムGPS追跡必須（不可のStandard Cargo除外）・予算上限650ドル（890ドルのCharter Express不可）」の3条件を表と照合すると、音声未発話の Priority Freight（100kg・610ドル）が唯一の正解になります。"
      },
      "questions": [
        {
          "id": "f03-q62",
          "family": "f03-q62-freight-gavin-tracking",
          "number": 62,
          "prompt": "Why does Gavin say live GPS tracking is mandatory?",
          "skill": "part3.detail.3speaker-requirement",
          "evidence": "That gearbox carries delicate calibrated sensors, Brenda, so live GPS tracking is mandatory.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Munich customs officials require GPS logs for heavy metal cargo.",
              "explain": "Wrong: Customs brokerage is included on every tier in the footnote, and Gavin's reason is the delicate sensors inside the gearbox.",
              "jaExplain": "誤り: ミュンヘン税関の規定ではなく、試作品内部の精密センサー保護・監視が理由です。",
              "explainMarks": [
                [
                  "Customs brokerage is included on every tier in the footnote",
                  "trap"
                ],
                [
                  "Gavin's reason is the delicate sensors inside the gearbox",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ミュンヘン税関の規定ではなく",
                  "trap"
                ],
                [
                  "試作品内部の精密センサー保護・監視が理由です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The prototype gearbox contains sensitive calibrated sensors.",
              "explain": "Correct: Directly paraphrases Gavin's statement, 'That gearbox carries delicate calibrated sensors'.",
              "jaExplain": "正解: 試作ギアボックスに繊細な校正済みセンサーが搭載されているためというGavinの理由と一致します。",
              "explainMarks": [
                [
                  "Gavin's statement",
                  "answer"
                ],
                [
                  "'That gearbox carries delicate calibrated sensors'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "試作ギアボックスに繊細な校正済みセンサーが搭載されているためというGavinの理由と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Engineering requested hourly delivery updates for the budget report.",
              "explain": "Trap: Engineering is mentioned only by Sora regarding the $650 freight spending cap.",
              "jaExplain": "罠: 技術部が設定したのは650ドルの運賃上限であり、1時間ごとの報告要求ではありません。",
              "explainMarks": [
                [
                  "Engineering is mentioned only by Sora regarding the $650 freight spending cap",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "技術部が設定したのは650ドルの運賃上限であり",
                  "trap"
                ],
                [
                  "1時間ごとの報告要求ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A previous shipment to Munich was lost in transit.",
              "explain": "Wrong: No lost previous shipment is mentioned anywhere in the dialogue.",
              "jaExplain": "誤り: 過去の紛失事故については一切触れられていません。",
              "explainMarks": [
                [
                  "No lost previous shipment is mentioned anywhere in the dialogue",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去の紛失事故については一切触れられていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q63",
          "family": "f03-q63-freight-graphic-tier",
          "number": 63,
          "prompt": "Look at the graphic. Which service tier will Brenda book?",
          "skill": "part3.graphic.table-constraints",
          "evidence": "Right, so only one option on the table fits weight, tracking, and budget.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Swift Parcel",
              "explain": "Trap: Includes GPS tracking and costs $480, but its 50 kg weight limit cannot accommodate the 85 kg gearbox.",
              "jaExplain": "罠: GPS付きで480ドルですが、最大重量50kgのため85kgの試作品を送れません。",
              "explainMarks": [
                [
                  "Includes GPS tracking and costs $480",
                  "trap"
                ],
                [
                  "its 50 kg weight limit cannot accommodate the 85 kg gearbox",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大重量50kgのため85kgの試作品を送れません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Standard Cargo",
              "explain": "Trap: Handles 120 kg and costs $540, but lists Live GPS Tracking as 'Not Available', failing Gavin's requirement.",
              "jaExplain": "罠: 120kgまで対応し540ドルですが、GPS追跡が利用不可（Not Available）のため条件外です。",
              "explainMarks": [
                [
                  "Handles 120 kg and costs $540",
                  "trap"
                ],
                [
                  "lists Live GPS Tracking as 'Not Available'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "GPS追跡が利用不可（Not Available）のため",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Priority Freight",
              "explain": "Correct: Supports up to 100 kg (covering 85 kg), includes Live GPS Tracking, and costs $610 (under Sora's $650 cap), while never being named aloud.",
              "jaExplain": "正解: 100kg対応・GPS追跡付き・610ドル（上限650ドル以内）の全条件を満たす唯一の音声未発話プランです。",
              "explainMarks": [
                [
                  "Supports up to 100 kg",
                  "answer"
                ],
                [
                  "includes Live GPS Tracking",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "100kg対応・GPS追跡付き・610ドル（上限650ドル以内）の全条件を満たす唯一の音声未発話プランです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Charter Express",
              "explain": "Trap: Covers 200 kg with Live GPS Tracking, but its $890 fee exceeds engineering's $650 spending cap.",
              "jaExplain": "罠: 200kg対応・GPS付きですが890ドルで650ドルの予算上限を超過しています。",
              "explainMarks": [
                [
                  "Covers 200 kg with Live GPS Tracking",
                  "trap"
                ],
                [
                  "its $890 fee exceeds engineering's $650 spending cap",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "200kg対応・GPS付きですが890ドルで650ドルの予算上限を超過しています",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 4
        },
        {
          "id": "f03-q64",
          "family": "f03-q64-freight-miriam-action",
          "number": 64,
          "prompt": "What will Brenda do next?",
          "skill": "part3.action.3speaker-closing",
          "evidence": "I'll call EuroLink now to schedule the afternoon dock pickup.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Ask engineering to increase the freight budget",
              "explain": "Wrong: Priority Freight ($610) stays below the $650 limit, so no extra funds are needed.",
              "jaExplain": "誤り: 610ドルで予算650ドル以内に収まるため増額申請は不要です。",
              "explainMarks": [
                [
                  "Priority Freight ($610) stays below the $650 limit",
                  "trap"
                ],
                [
                  "no extra funds are needed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "610ドルで予算650ドル以内に収まるため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Recalibrate the sensors inside the prototype gearbox",
              "explain": "Wrong: The sensors are already calibrated; Brenda is booking the freight pickup.",
              "jaExplain": "誤り: センサーの再校正ではなく、運送会社へ集荷予約の電話をかけます。",
              "explainMarks": [
                [
                  "The sensors are already calibrated",
                  "trap"
                ],
                [
                  "Brenda is booking the freight pickup",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "センサーの再校正ではなく",
                  "trap"
                ],
                [
                  "運送会社へ集荷予約の電話をかけます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Email the Munich plant to confirm customs paperwork",
              "explain": "Wrong: Customs brokerage is included by EuroLink, and Brenda's stated next step is telephoning the carrier.",
              "jaExplain": "誤り: 通関手続きは料金に含まれており、Brendaの次の行動はEuroLinkへの集荷手配電話です。",
              "explainMarks": [
                [
                  "Customs brokerage is included by EuroLink",
                  "trap"
                ],
                [
                  "Brenda's stated next step is telephoning the carrier",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通関手続きは料金に含まれており",
                  "trap"
                ],
                [
                  "EuroLinkへの集荷手配電話です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Phone the shipping company to arrange an afternoon pickup",
              "explain": "Correct: Directly paraphrases Brenda's final line ('call EuroLink now to schedule the afternoon dock pickup').",
              "jaExplain": "正解: 今すぐEuroLinkへ電話して、午後の荷捌き場での集荷を予約するという最終発言と一致します。",
              "explainMarks": [
                [
                  "Brenda's final line",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今すぐEuroLinkへ電話して",
                  "answer"
                ],
                [
                  "午後の荷捌き場での集荷を予約するという最終発言と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-12",
      "family": "f03-p3-12-expo-booth-floorplan",
      "part": 3,
      "range": [
        65,
        67
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-12.mp3",
      "leadIn": "Questions 65 through 67 refer to the following conversation and floor plan.",
      "accents": [
        "AU",
        "US"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Here's the Hall C map for Midtown Design Expo. Let's pick a booth for Vantage Textiles' automated weaving loom demo.",
          "start": 6.36,
          "end": 13.84
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Our loom needs heavy three-phase power, so standard outlets or water hookups won't work.",
          "start": 14.12,
          "end": 19
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "And since the machine runs loud, organizers asked us to avoid booths beside the Main Stage.",
          "start": 19.28,
          "end": 24.78
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Then only one qualifying booth remains on the hall map.",
          "start": 25.06,
          "end": 28.19
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Perfect. Could you send the reservation deposit before five today?",
          "start": 28.47,
          "end": 32.12
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Sure, I'll wire the deposit right after this call.",
          "start": 32.4,
          "end": 34.83
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 3 GRAPHIC · EXHIBITION HALL MAP",
        "title": "Midtown Design Expo - Hall C Layout",
        "subtitle": "Available Booths & Utility Connections",
        "columns": 3,
        "cells": [
          {
            "code": "Booth C-1",
            "label": "Beside Main Stage · 3-Phase Power"
          },
          {
            "code": "Main Stage",
            "label": "Keynote Talks & Panels"
          },
          {
            "code": "Booth C-2",
            "label": "Beside Main Stage · Standard Outlet"
          },
          {
            "code": "Booth C-3",
            "label": "South Aisle · Standard Outlet"
          },
          {
            "code": "Booth C-4",
            "label": "South Aisle · 3-Phase Power"
          },
          {
            "code": "Booth C-5",
            "label": "East Corner · Water Hookup"
          }
        ],
        "highlightCell": 4,
        "footnote": "All booths measure 4m x 4m and include pipe-and-drape dividers.",
        "bridgeNote": "The speakers require heavy 3-Phase Power (eliminating Booth C-2, Booth C-3, and Booth C-5) and must avoid any booth Beside Main Stage due to loom noise (eliminating Booth C-1). Only Booth C-4 (South Aisle · 3-Phase Power) meets both conditions, and neither 'Booth C-4' nor 'South Aisle' is ever spoken.",
        "jaBridgeNote": "「三相電源（3-Phase Power）必須（C-2・C-3・C-5除外）」＋「メインステージ横不可（C-1除外）」の2条件を会場図と照合すると、音声未発話の Booth C-4（South Aisle · 3-Phase Power）が唯一の正解になります。"
      },
      "questions": [
        {
          "id": "f03-q65",
          "family": "f03-q65-expo-demo-subject",
          "number": 65,
          "prompt": "What will Vantage Textiles demonstrate at Midtown Design Expo?",
          "skill": "part3.detail.topic-paraphrase",
          "evidence": "Let's pick a booth for Vantage Textiles' automated weaving loom demo.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Soundproofing panels for trade show stages",
              "explain": "Trap: Plays on 'runs loud' and 'Main Stage', whereas they are demonstrating a loud weaving loom, not soundproofing.",
              "jaExplain": "罠: 動作音が大きい点やメインステージの語から連想させた誤答で、防音パネルの実演ではありません。",
              "explainMarks": [
                [
                  "Plays on 'runs loud' and 'Main Stage'",
                  "trap"
                ],
                [
                  "they are demonstrating a loud weaving loom",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "防音パネルの実演ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Water-saving fabric dyeing equipment",
              "explain": "Trap: Echoes 'water hookups', which the man explicitly says they do NOT need.",
              "jaExplain": "罠: 給水設備（water hookups）は不要と明言されており、染色設備の実演ではありません。",
              "explainMarks": [
                [
                  "Echoes 'water hookups'",
                  "trap"
                ],
                [
                  "the man explicitly says they do NOT need",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "不要と明言されており",
                  "trap"
                ],
                [
                  "染色設備の実演ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Portable three-phase power generators",
              "explain": "Trap: Three-phase power is the electrical utility required by their loom, not the product being exhibited.",
              "jaExplain": "罠: 三相電源は織機を動かすために必要な設備条件であり、出展製品ではありません。",
              "explainMarks": [
                [
                  "Three-phase power is the electrical utility required by their loom",
                  "trap"
                ],
                [
                  "not the product being exhibited",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "三相電源は織機を動かすために必要な設備条件であり",
                  "trap"
                ],
                [
                  "出展製品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An automated textile weaving machine",
              "explain": "Correct: Paraphrases Vantage Textiles' 'automated weaving loom demo'.",
              "jaExplain": "正解: 自動織機（automated weaving loom）のデモンストレーションを行うという冒頭説明と一致します。",
              "explainMarks": [
                [
                  "Vantage Textiles' 'automated weaving loom demo'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自動織機（automated weaving loom）のデモンストレーションを行うという冒頭説明と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.main-purpose-topic",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q66",
          "family": "f03-q66-expo-graphic-booth",
          "number": 66,
          "prompt": "Look at the graphic. Which booth will the speakers select?",
          "skill": "part3.graphic.floorplan-mapping",
          "evidence": "Then only one qualifying booth remains on the hall map.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Booth C-4",
              "explain": "Correct: Booth C-4 is on the South Aisle (away from the Main Stage) and supplies 3-Phase Power, matching both spoken constraints.",
              "jaExplain": "正解: メインステージ横ではなく南通路沿いで、かつ三相電源（3-Phase Power）を備えた唯一の音声未発話ブースです。",
              "explainMarks": [
                [
                  "Booth C-4 is on the South Aisle (away from the Main Stage) and supplies 3-Phase Power",
                  "cue"
                ],
                [
                  "matching both spoken constraints",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "かつ三相電源（3-Phase Power）を備えた唯一の音声未発話ブースです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Booth C-1",
              "explain": "Trap: Offers 3-Phase Power, but sits Beside Main Stage where expo organizers asked them to avoid loud demos.",
              "jaExplain": "罠: 三相電源はありますがメインステージ横（Beside Main Stage）のため騒音規定で不可です。",
              "explainMarks": [
                [
                  "Offers 3-Phase Power",
                  "trap"
                ],
                [
                  "sits Beside Main Stage where expo organizers asked them to avoid loud demos",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "三相電源はありますがメインステージ横（Beside Main Stage）のため騒音規定で不可です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Booth C-3",
              "explain": "Trap: Located away from the stage on the South Aisle, but only has a Standard Outlet instead of 3-Phase Power.",
              "jaExplain": "罠: 南通路沿いですが標準コンセント（Standard Outlet）のみで三相電源がありません。",
              "explainMarks": [
                [
                  "Located away from the stage on the South Aisle",
                  "trap"
                ],
                [
                  "only has a Standard Outlet instead of 3-Phase Power",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "南通路沿いですが標準コンセント（Standard Outlet）のみで三相電源がありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Booth C-5",
              "explain": "Wrong: Offers a Water Hookup in the East Corner, which the man explicitly ruled out because the loom needs 3-Phase Power.",
              "jaExplain": "誤り: 給水接続のみで、織機に必要な三相電源を備えていません。",
              "explainMarks": [
                [
                  "Offers a Water Hookup in the East Corner",
                  "trap"
                ],
                [
                  "the man explicitly ruled out",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "織機に必要な三相電源を備えていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q67",
          "family": "f03-q67-expo-man-action",
          "number": 67,
          "prompt": "What will the man do right after the phone call?",
          "skill": "part3.action.closing-commitment",
          "evidence": "Sure, I'll wire the deposit right after this call.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Request a quieter spot further from Hall C",
              "explain": "Wrong: They already found a qualifying booth inside Hall C (Booth C-4).",
              "jaExplain": "誤り: ホールC内で条件に合うブースC-4が確定したため別ホールの要請はしません。",
              "explainMarks": [
                [
                  "They already found a qualifying booth inside Hall C",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホールC内で条件に合うブースC-4が確定したため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Order pipe-and-drape dividers for the loom",
              "explain": "Trap: The footnote states pipe-and-drape dividers are already included with every booth.",
              "jaExplain": "罠: 脚注にある通り仕切り設備は全ブース標準付属であり、別途注文しません。",
              "explainMarks": [
                [
                  "The footnote states pipe-and-drape dividers are already included with every booth",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "脚注にある通り仕切り設備は全ブース標準付属であり",
                  "trap"
                ],
                [
                  "別途注文しません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Transfer the booth reservation deposit",
              "explain": "Correct: Directly paraphrases 'I'll wire the deposit right after this call' before the 5:00 deadline.",
              "jaExplain": "正解: 通話直後にブース予約の保証金を送金する（wire the deposit）という約束と一致します。",
              "explainMarks": [
                [
                  "'I'll wire the deposit right after this call' before the 5:00 deadline",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通話直後にブース予約の保証金を送金する（wire the deposit）という約束と一致します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Confirm keynote panel times with expo organizers",
              "explain": "Trap: Echoes 'Keynote Talks & Panels' from the Main Stage box on the map, unrelated to the man's next step.",
              "jaExplain": "罠: 基調講演は地図上のメインステージ表記に過ぎず、男性がこれから行う作業ではありません。",
              "explainMarks": [
                [
                  "'Keynote Talks & Panels' from the Main Stage box on the map",
                  "trap"
                ],
                [
                  "unrelated to the man's next step",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "基調講演は地図上のメインステージ表記に過ぎず",
                  "trap"
                ],
                [
                  "男性がこれから行う作業ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f03-p3-13",
      "family": "f03-p3-13-printshop-coupon-turnaround-intent",
      "part": 3,
      "range": [
        68,
        70
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock03/f03-p3-13.mp3",
      "leadIn": "Questions 68 through 70 refer to the following conversation and coupon.",
      "accents": [
        "AU",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Trevor, I'm ordering our kit from Crestline Copy and Press for next Friday's career fair: two vinyl banners at one ninety and folders at two sixty.",
          "start": 5.89,
          "end": 15.86
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Wait, Nora. Crestline sent a spring promo coupon, and we can apply one code.",
          "start": 16.14,
          "end": 20.96
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Nice! That totals four hundred fifty dollars, clearing the minimum for the flat seventy-five-dollar savings across the whole order.",
          "start": 21.24,
          "end": 28.7
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Should we hold the order until Tuesday morning so HR can review the wording?",
          "start": 28.98,
          "end": 32.77
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Standard production takes five business days.",
          "start": 33.05,
          "end": 35.5
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Good catch, we'd miss Friday's fair. I'll phone HR now for approval.",
          "start": 35.78,
          "end": 40.11
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 3 GRAPHIC · PRINT SHOP COUPON",
        "title": "Crestline Copy & Press Spring Business Promo",
        "subtitle": "Enter One Code at Checkout · Valid Through May 31",
        "lines": [
          "CRESTLINE COPY & PRESS · SPRING SAVINGS",
          "10% OFF Retractable Vinyl Banners (Code: BANNER10)",
          "15% OFF Custom Recruiting Folders (Code: FOLD15)",
          "FREE Rush Setup on Business Cards (Code: CARD00)",
          "$75 OFF Any Order of $400 or More (Code: SAVE75)"
        ],
        "highlightLine": 4,
        "footnote": "Limit one promotional code per order. Standard turnaround is 5 business days.",
        "bridgeNote": "Nora orders vinyl banners ($190) and recruiting folders ($260) for a $450 subtotal, exceeding the $400 minimum for the flat $75 whole-order discount (Code SAVE75), which saves more than 10% off banners ($19) or 15% off folders ($39). 'SAVE75' is NEVER spoken aloud.",
        "jaBridgeNote": "バナー（190ドル）とフォルダー（260ドル）の合計が450ドルとなり400ドル以上の条件を満たすため、個別割引（19ドル／39ドル）より得な一律75ドル割引コード SAVE75（音声未発話）が正解になります。"
      },
      "questions": [
        {
          "id": "f03-q68",
          "family": "f03-q68-printshop-items-ordered",
          "number": 68,
          "prompt": "What items is the woman ordering for next Friday's career fair?",
          "skill": "part3.detail.order-paraphrase",
          "evidence": "two vinyl banners at one ninety and folders at two sixty.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Vinyl banners and recruiting folders",
              "explain": "Correct: Directly matches Nora's order of two vinyl banners ($190) and recruiting folders ($260).",
              "jaExplain": "正解: ビニール製バナー2枚と採用フォルダーを注文している冒頭の内容と一致します。",
              "explainMarks": [
                [
                  "Nora's order of two vinyl banners ($190) and recruiting folders",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ビニール製バナー2枚と採用フォルダーを注文している冒頭の内容と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Business cards and retractable banners",
              "explain": "Trap: Business cards appear on the coupon (CARD00), but Nora is ordering folders rather than business cards.",
              "jaExplain": "罠: 名刺はクーポン上の別項目であり、実際に注文するのはバナーとフォルダーです。",
              "explainMarks": [
                [
                  "Business cards appear on the coupon",
                  "trap"
                ],
                [
                  "Nora is ordering folders rather than business cards",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名刺はクーポン上の別項目であり",
                  "trap"
                ],
                [
                  "実際に注文するのはバナーとフォルダーです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Name badges and event sign-in sheets",
              "explain": "Wrong: Neither badges nor sign-in sheets are mentioned in the audio or coupon.",
              "jaExplain": "誤り: 名札や受付名簿は会話にもクーポンにも登場しません。",
              "explainMarks": [
                [
                  "Neither badges nor sign-in sheets are mentioned in the audio or coupon",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "名札や受付名簿は会話にもクーポンにも登場しません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Tablecloths and printed HR handbooks",
              "explain": "Trap: Echoes 'HR' (who must approve the wording), but HR handbooks are not being ordered.",
              "jaExplain": "罠: 人事部（HR）は文言承認を行う部署であり、人事マニュアルの発注ではありません。",
              "explainMarks": [
                [
                  "'HR' (who must approve the wording)",
                  "trap"
                ],
                [
                  "HR handbooks are not being ordered",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "人事部（HR）は文言承認を行う部署であり",
                  "trap"
                ],
                [
                  "人事マニュアルの発注ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q69",
          "family": "f03-q69-printshop-graphic-code",
          "number": 69,
          "prompt": "Look at the graphic. Which promotional code will the speakers apply?",
          "skill": "part3.graphic.coupon-threshold",
          "evidence": "That totals four hundred fifty dollars, clearing the minimum for the flat seventy-five-dollar savings across the whole order.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "BANNER10",
              "explain": "Trap: Gives only 10% off the $190 banners ($19 off), far less than the $75 whole-order savings.",
              "jaExplain": "罠: バナーのみ10%割引（19ドル引き）であり、注文全体からの75ドル引きに大きく劣ります。",
              "explainMarks": [
                [
                  "Gives only 10% off the $190 banners",
                  "trap"
                ],
                [
                  "far less than the $75 whole-order savings",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バナーのみ10%割引（19ドル引き）であり",
                  "trap"
                ],
                [
                  "注文全体からの75ドル引きに大きく劣ります",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "SAVE75",
              "explain": "Correct: Because $190 + $260 = $450 clears the $400 minimum, SAVE75 unlocks the flat $75 whole-order discount (code never spoken aloud).",
              "jaExplain": "正解: 合計450ドルで400ドル以上の条件を満たし、注文全体から一律75ドル引きとなる未発話コード SAVE75 が正解です。",
              "explainMarks": [
                [
                  "$190 + $260 = $450 clears the $400 minimum",
                  "answer"
                ],
                [
                  "SAVE75 unlocks the flat $75 whole-order discount",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "合計450ドルで400ドル以上の条件を満たし",
                  "cue"
                ],
                [
                  "注文全体から一律75ドル引きとなる未発話コード SAVE75 が正解です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "FOLD15",
              "explain": "Trap: Gives 15% off the $260 folders ($39 off), which saves less than the $75 whole-order promo.",
              "jaExplain": "罠: フォルダーのみ15%割引（39ドル引き）であり、一律75ドル割引より割引額が少なくなります。",
              "explainMarks": [
                [
                  "Gives 15% off the $260 folders",
                  "trap"
                ],
                [
                  "saves less than the $75 whole-order promo",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フォルダーのみ15%割引（39ドル引き）であり",
                  "trap"
                ],
                [
                  "一律75ドル割引より割引額が少なくなります",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "CARD00",
              "explain": "Wrong: Applies to business cards, which are not part of Nora's career fair kit order.",
              "jaExplain": "誤り: 名刺用の無料特急設定コードですが、今回の注文に名刺は含まれません。",
              "explainMarks": [
                [
                  "Applies to business cards",
                  "trap"
                ],
                [
                  "are not part of Nora's career fair kit order",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今回の注文に名刺は含まれません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q70",
          "family": "f03-q70-printshop-intention-turnaround",
          "number": 70,
          "prompt": "What does the woman imply when she says, \"Standard production takes five business days.\"?",
          "skill": "part3.intention.implied-deadline",
          "evidence": "Standard production takes five business days.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "D",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "They should switch to a faster print vendor.",
              "explain": "Wrong: Neither speaker considers changing printers; Trevor immediately phones HR so they can order from Crestline today.",
              "jaExplain": "誤り: 別の印刷会社へ変える意図ではなく、すぐ承認を取って本日中に発注する流れです。",
              "explainMarks": [
                [
                  "Neither speaker considers changing printers",
                  "trap"
                ],
                [
                  "Trevor immediately phones HR so they can order from Crestline today",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別の印刷会社へ変える意図ではなく",
                  "trap"
                ],
                [
                  "すぐ承認を取って本日中に発注する流れです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The coupon promo expires before Tuesday morning.",
              "explain": "Wrong: The coupon is valid through May 31; the urgency comes from the five-business-day turnaround before Friday's career fair.",
              "jaExplain": "誤り: クーポン期限（5月31日）ではなく、金曜の採用説明会に制作期間5営業日が間に合わないことが理由です。",
              "explainMarks": [
                [
                  "The coupon is valid through May 31",
                  "trap"
                ],
                [
                  "the urgency comes from the five-business-day turnaround before Friday's career fair",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クーポン期限（5月31日）ではなく",
                  "trap"
                ],
                [
                  "金曜の採用説明会に制作期間5営業日が間に合わないことが理由です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "HR needs five full business days to review the folder wording.",
              "explain": "Wrong: Five business days is the standard production time at Crestline Copy & Press, not HR's review time.",
              "jaExplain": "誤り: 5営業日はクレストライン印刷（Crestline Copy & Press）の標準制作期間であり、人事部の確認日数ではありません。",
              "explainMarks": [
                [
                  "Five business days is the standard production time at Crestline Copy & Press",
                  "trap"
                ],
                [
                  "not HR's review time",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5営業日はクレストライン印刷（Crestline Copy & Press）の標準制作期間であり",
                  "trap"
                ],
                [
                  "人事部の確認日数ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Waiting until Tuesday would cause the materials to miss next Friday's fair.",
              "explain": "Correct: Pushes back on holding the order until Tuesday because five business days of production would not finish in time for Friday's career fair.",
              "jaExplain": "正解: 火曜朝まで発注を待つと5営業日の制作期間では来週金曜の説明会に間に合わないと気づかせる意図です。",
              "explainMarks": [
                [
                  "Pushes back on holding the order until Tuesday",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来週金曜の説明会に間に合わないと気づかせる意図です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 4
        }
      ]
    }
  ],
  "part4": [
    {
      "id": "f03-p4-01",
      "part": 4,
      "range": [
        71,
        73
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-01.mp3",
      "accents": [
        "US"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.voicemail",
      "leadIn": "Questions 71 through 73 refer to the following telephone message.",
      "turns": [
        {
          "speaker": "Hector Salazar",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Hello Ms. Jeong, this is Hector Salazar at Thistle Printworks calling about the four hundred laminated tasting menus for Marigold Catering.",
          "start": 5.15,
          "end": 13.33
        },
        {
          "speaker": "Hector Salazar",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Your order came off the press this morning and the matte finish looks sharp, except our bindery crew caught a faint ink smudge on the dessert page of roughly fifty copies.",
          "start": 13.61,
          "end": 23.67
        },
        {
          "speaker": "Hector Salazar",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "We are reprinting those fifty sheets right now at no cost to you so every table receives a spotless menu.",
          "start": 23.95,
          "end": 30.71
        },
        {
          "speaker": "Hector Salazar",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Because of the reprint, the full box will be ready for pickup tomorrow at noon instead of ten o'clock.",
          "start": 30.99,
          "end": 36.92
        },
        {
          "speaker": "Hector Salazar",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Please email our front desk by five today if you would prefer direct courier delivery to the banquet hall.",
          "start": 37.2,
          "end": 43.09
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q71",
          "family": "f03-p4-01-print-order-pickup-update",
          "number": 71,
          "prompt": "Why is the speaker calling Ms. Jeong?",
          "skill": "Monologue Opening Purpose & Schedule Update",
          "evidence": "the full box will be ready for pickup tomorrow at noon instead of ten o'clock",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To ask her to approve a new matte paper finish",
              "explain": "Wrong: The menus already came off the press with the matte finish looking sharp; Hector is not asking for material approval.",
              "jaExplain": "誤り: マット仕上げの印刷自体はすでに完了しており、用紙や加工の承認を求める電話ではありません。",
              "explainMarks": [
                [
                  "The menus already came off the press with the matte finish looking sharp",
                  "trap"
                ],
                [
                  "Hector is not asking for material approval",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マット仕上げの印刷自体はすでに完了しており",
                  "trap"
                ],
                [
                  "用紙や加工の承認を求める電話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To collect an extra fee for reprinting fifty menus",
              "explain": "Trap: Directly contradicted by the message, which states the fifty sheets are being reprinted 'at no cost to you'.",
              "jaExplain": "ひっかけ: 50枚の刷り直しは無料(at no cost to you)と明言されており、追加料金の請求ではありません。",
              "explainMarks": [
                [
                  "Directly contradicted by the message",
                  "trap"
                ],
                [
                  "states the fifty sheets are being reprinted 'at no cost to you'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "50枚の刷り直しは無料(at no cost to you)と明言されており",
                  "trap"
                ],
                [
                  "追加料金の請求ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To let her know a print order will be ready two hours later than planned",
              "explain": "Correct: Hector calls to report that because fifty smudged copies are being reprinted, pickup moves from 10:00 A.M. to noon tomorrow.",
              "jaExplain": "正解: 50部の刷り直しに伴い、受け取り可能時刻が明日午前10時から正午へ2時間後ろ倒しになる連絡です。",
              "explainMarks": [
                [
                  "Hector calls to report that because fifty smudged copies are being reprinted",
                  "answer"
                ],
                [
                  "pickup moves from 10:00 A.M. to noon tomorrow",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "50部の刷り直しに伴い",
                  "answer"
                ],
                [
                  "正午へ2時間後ろ倒しになる連絡です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To confirm the seating count for Saturday's banquet",
              "explain": "Trap: Echoes 'table' and 'banquet hall', whereas the speaker already knows the order quantity is four hundred menus.",
              "jaExplain": "ひっかけ: banquet hall は配送先候補として言及されただけで、宴会の席数確認ではありません。",
              "explainMarks": [
                [
                  "'table' and 'banquet hall'",
                  "trap"
                ],
                [
                  "the speaker already knows the order quantity is four hundred menus",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宴会の席数確認ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.purpose-audience-speaker",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q72",
          "family": "f03-p4-01-menu-ink-smudge-defect",
          "number": 72,
          "prompt": "What problem did the bindery staff discover?",
          "skill": "Production Defect Paraphrase",
          "evidence": "our bindery crew caught a faint ink smudge on the dessert page of roughly fifty copies",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Part of the batch had ink marks on one page.",
              "explain": "Correct: Paraphrases 'caught a faint ink smudge on the dessert page of roughly fifty copies' out of the four hundred menus.",
              "jaExplain": "正解: 約50部のデザートページに薄いインクのにじみ(faint ink smudge)が見つかったという説明の言い換えです。",
              "explainMarks": [
                [
                  "'caught a faint ink smudge on the dessert page of roughly fifty copies' out of the four hundred menus",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "約50部のデザートページに薄いインクのにじみ(faint ink smudge)が見つかったという説明の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The dessert section was accidentally left off all copies.",
              "explain": "Trap: Exaggerates the scope and alters the defect; the dessert page was printed, and only about fifty copies had an ink smudge.",
              "jaExplain": "ひっかけ: 全部数のデザート欄が抜けたわけではなく、約50部にインク汚れがあっただけです。",
              "explainMarks": [
                [
                  "Exaggerates the scope and alters the defect",
                  "trap"
                ],
                [
                  "the dessert page was printed",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全部数のデザート欄が抜けたわけではなく",
                  "trap"
                ],
                [
                  "約50部にインク汚れがあっただけです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The laminating machine damaged the outer shipping box.",
              "explain": "Trap: Echoes 'laminated' and 'box', neither of which suffered mechanical damage.",
              "jaExplain": "ひっかけ: ラミネート加工(laminated)や箱(box)という語を使ったひっかけで、機械による箱の破損ではありません。",
              "explainMarks": [
                [
                  "'laminated' and 'box'",
                  "trap"
                ],
                [
                  "neither of which suffered mechanical damage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機械による箱の破損ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Only fifty of the four hundred menus were printed on time.",
              "explain": "Trap: Distorts 'fifty' by turning the number of flawed copies into the number of completed copies.",
              "jaExplain": "ひっかけ: 50部というのは不良が見つかった部数であり、予定どおり印刷できた部数ではありません。",
              "explainMarks": [
                [
                  "Distorts 'fifty' by turning the number of flawed copies into the number of completed copies",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "50部というのは不良が見つかった部数であり",
                  "trap"
                ],
                [
                  "予定どおり印刷できた部数ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q73",
          "family": "f03-p4-01-courier-delivery-email",
          "number": 73,
          "prompt": "What is Ms. Jeong asked to do if she wants courier delivery?",
          "skill": "Closing Action Request",
          "evidence": "Please email our front desk by five today if you would prefer direct courier delivery to the banquet hall.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Call Hector Salazar back before ten tomorrow morning",
              "explain": "Trap: Echoes 'ten o'clock' from the original pickup time; Hector requests an email to the front desk by five today, not a phone call tomorrow.",
              "jaExplain": "ひっかけ: 午前10時は当初の受け取り予定時刻であり、依頼されているのは今日5時までの受付宛てメールです。",
              "explainMarks": [
                [
                  "'ten o'clock' from the original pickup time",
                  "trap"
                ],
                [
                  "Hector requests an email to the front desk by five today",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午前10時は当初の受け取り予定時刻であり",
                  "trap"
                ],
                [
                  "依頼されているのは今日5時までの受付宛てメールです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Pick up the first three hundred fifty menus this afternoon",
              "explain": "Wrong: Hector plans to hand over the complete box of four hundred menus tomorrow at noon rather than splitting pickup today.",
              "jaExplain": "誤り: 印刷済みの分だけ今日引き取る提案ではなく、明日正午に全数一括での受け取りか宅配便かを尋ねています。",
              "explainMarks": [
                [
                  "Hector plans to hand over the complete box of four hundred menus tomorrow at noon rather than splitting pickup today",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷済みの分だけ今日引き取る提案ではなく",
                  "trap"
                ],
                [
                  "明日正午に全数一括での受け取りか宅配便かを尋ねています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Stop by the banquet hall to sign a courier form",
              "explain": "Trap: Echoes 'banquet hall' and 'courier', which is the delivery destination rather than a place to sign paperwork today.",
              "jaExplain": "ひっかけ: 宴会場は宅配便の届け先であり、書類に署名しに行く指示ではありません。",
              "explainMarks": [
                [
                  "'banquet hall' and 'courier'",
                  "trap"
                ],
                [
                  "is the delivery destination",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宴会場は宅配便の届け先であり",
                  "trap"
                ],
                [
                  "書類に署名しに行く指示ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Send an email to the print shop's front desk by five o'clock",
              "explain": "Correct: Matches 'Please email our front desk by five today if you would prefer direct courier delivery to the banquet hall'.",
              "jaExplain": "正解: 宴会場への宅配便配送を希望する場合は、本日5時までに受付デスクへメールしてほしいという依頼と一致します。",
              "explainMarks": [
                [
                  "'Please email our front desk by five today if you would prefer direct courier delivery to the banquet hall'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宴会場への宅配便配送を希望する場合は",
                  "answer"
                ],
                [
                  "本日5時までに受付デスクへメールしてほしいという依頼と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.listener-action",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-02",
      "part": 4,
      "range": [
        74,
        76
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-02.mp3",
      "accents": [
        "UK"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.announcement",
      "leadIn": "Questions 74 through 76 refer to the following station announcement.",
      "turns": [
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Attention passengers waiting for the nine forty-five Cambrian Rail express to Aberdeen.",
          "start": 5.58,
          "end": 10.31
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Due to an urgent signal inspection just south of Durham, this morning's departure has moved from Platform Four to Platform Seven and will now leave at ten o'clock.",
          "start": 10.59,
          "end": 20.91
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Please note that all reserved seat numbers across coaches A through F remain unchanged.",
          "start": 21.19,
          "end": 27
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Because the onboard cafe car is closed for restocking today, standard-class travelers may collect a complimentary hot drink voucher from the Platform Seven ticket barrier before boarding.",
          "start": 27.28,
          "end": 38.3
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Please stay behind the yellow safety line as the train pulls in.",
          "start": 38.58,
          "end": 41.73
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q74",
          "family": "f03-p4-02-rail-signal-inspection-delay",
          "number": 74,
          "prompt": "Why has the express train to Aberdeen been delayed?",
          "skill": "Transit Delay Cause",
          "evidence": "Due to an urgent signal inspection just south of Durham",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Workers are repainting the safety lines on Platform Four.",
              "explain": "Trap: Combines 'Platform Four' (the old platform) with 'yellow safety line' from the closing warning, not the cause of the delay.",
              "jaExplain": "ひっかけ: 4番ホームと黄色の安全線を組み合わせた誤答。遅延原因は塗装工事ではありません。",
              "explainMarks": [
                [
                  "'Platform Four' (the old platform) with 'yellow safety line' from the closing warning",
                  "trap"
                ],
                [
                  "not the cause of the delay",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4番ホームと黄色の安全線を組み合わせた誤答",
                  "trap"
                ],
                [
                  "遅延原因は塗装工事ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Trackside signaling equipment requires an urgent check.",
              "explain": "Correct: Paraphrases 'Due to an urgent signal inspection just south of Durham', delaying departure from 9:45 to 10:00.",
              "jaExplain": "正解: ダラム南側での緊急の信号点検(urgent signal inspection)が発車遅延とホーム変更の原因です。",
              "explainMarks": [
                [
                  "'Due to an urgent signal inspection just south of Durham'",
                  "answer"
                ],
                [
                  "delaying departure from 9:45 to 10:00",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ダラム南側での緊急の信号点検(urgent signal inspection)が発車遅延とホーム変更の原因です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Supplies for the onboard cafe car arrived late at the station.",
              "explain": "Trap: Echoes the cafe car being closed for restocking, which explains the free drink voucher rather than the fifteen-minute delay.",
              "jaExplain": "ひっかけ: 在庫補充に伴う車内カフェ車両の休業は無料ドリンク券配布の理由であり、列車遅延の原因ではありません。",
              "explainMarks": [
                [
                  "the cafe car being closed for restocking",
                  "trap"
                ],
                [
                  "explains the free drink voucher",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料ドリンク券配布の理由であり",
                  "trap"
                ],
                [
                  "列車遅延の原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Several passenger coaches are being detached before departure.",
              "explain": "Wrong: Coaches A through F remain intact with all reserved seat numbers unchanged.",
              "jaExplain": "誤り: A〜F号車の指定席はすべて変更なしと案内されており、車両切り離しの話はありません。",
              "explainMarks": [
                [
                  "Coaches A through F remain intact with all reserved seat numbers unchanged",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "A〜F号車の指定席はすべて変更なしと案内されており",
                  "trap"
                ],
                [
                  "車両切り離しの話はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.midtalk-revision",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q75",
          "family": "f03-p4-02-reserved-seats-unchanged",
          "number": 75,
          "prompt": "What does the announcer clarify about seat reservations?",
          "skill": "Operational Policy Detail",
          "evidence": "all reserved seat numbers across coaches A through F remain unchanged",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Passengers must select new seats at the Platform Seven barrier.",
              "explain": "Trap: Echoes 'Platform Seven ticket barrier', where travelers pick up hot drink vouchers rather than rebooking seats.",
              "jaExplain": "ひっかけ: 7番ホームの改札口で受け取るのは無料ドリンク券であり、座席の再指定ではありません。",
              "explainMarks": [
                [
                  "'Platform Seven ticket barrier'",
                  "trap"
                ],
                [
                  "travelers pick up hot drink vouchers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "7番ホームの改札口で受け取るのは無料ドリンク券であり",
                  "trap"
                ],
                [
                  "座席の再指定ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Coach F has been converted into unreserved open seating.",
              "explain": "Wrong: Coach F is included among coaches A through F where all seat reservations remain valid.",
              "jaExplain": "誤り: F号車を含むA〜F号車のすべての指定席がそのまま有効と明言されています。",
              "explainMarks": [
                [
                  "Coach F is included among coaches A through F where all seat reservations remain valid",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "F号車を含むA〜F号車のすべての指定席がそのまま有効と明言されています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "First-class ticket holders have been moved to Coach A.",
              "explain": "Wrong: The announcement mentions standard-class travelers receiving drink vouchers and says nothing about reassigning first-class passengers.",
              "jaExplain": "誤り: 普通車(standard-class)向けのドリンク券案内はありますが、一等車の乗客をA号車へ移す案内はありません。",
              "explainMarks": [
                [
                  "The announcement mentions standard-class travelers receiving drink vouchers and says nothing about reassigning first-class passengers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一等車の乗客をA号車へ移す案内はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Passengers can still sit in their originally assigned seats.",
              "explain": "Correct: Paraphrases 'all reserved seat numbers across coaches A through F remain unchanged' despite the platform switch.",
              "jaExplain": "正解: ホーム変更後もA〜F号車の予約済み座席番号はすべて変更がない(remain unchanged)との説明に一致します。",
              "explainMarks": [
                [
                  "'all reserved seat numbers across coaches A through F remain unchanged' despite the platform switch",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホーム変更後もA〜F号車の予約済み座席番号はすべて変更がない(remain unchanged)との説明に一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q76",
          "family": "f03-p4-02-drink-voucher-cafe-closed",
          "number": 76,
          "prompt": "Why are standard-class travelers being offered a complimentary voucher?",
          "skill": "Compensation Cause Detail",
          "evidence": "Because the onboard cafe car is closed for restocking today",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Refreshment service on the train is closed today.",
              "explain": "Correct: Matches 'Because the onboard cafe car is closed for restocking today, standard-class travelers may collect a complimentary hot drink voucher'.",
              "jaExplain": "正解: 本日は車内カフェ車両が在庫補充のため休業している(closed for restocking)ため、温かい飲み物の無料券が配られます。",
              "explainMarks": [
                [
                  "'Because the onboard cafe car is closed for restocking today",
                  "answer"
                ],
                [
                  "standard-class travelers may collect a complimentary hot drink voucher'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "本日は車内カフェ車両が在庫補充のため",
                  "answer"
                ],
                [
                  "温かい飲み物の無料券が配られます",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The express train will skip its scheduled stop in Durham.",
              "explain": "Trap: Echoes 'Durham', which is the location near the signal inspection rather than a canceled station stop.",
              "jaExplain": "ひっかけ: ダラムは信号点検の現場付近として触れられただけで、停車駅通過の補償ではありません。",
              "explainMarks": [
                [
                  "Echoes 'Durham'",
                  "trap"
                ],
                [
                  "is the location near the signal inspection",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "停車駅通過の補償ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Ticket machines near Platform Four are out of service.",
              "explain": "Wrong: Platform Four is simply the former departure platform; no ticket-machine outage is mentioned.",
              "jaExplain": "誤り: 4番ホームは元の発車ホームであり、券売機の故障については一切触れられていません。",
              "explainMarks": [
                [
                  "Platform Four is simply the former departure platform",
                  "trap"
                ],
                [
                  "no ticket-machine outage is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4番ホームは元の発車ホームであり",
                  "trap"
                ],
                [
                  "券売機の故障については一切触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Passengers had to wait more than an hour for departure.",
              "explain": "Trap: The departure moved from 9:45 to 10:00 (only fifteen minutes), and the voucher specifically compensates for the closed cafe car.",
              "jaExplain": "ひっかけ: 発車時刻の遅れは9時45分から10時までの15分間のみであり、1時間超の待機ではありません。",
              "explainMarks": [
                [
                  "The departure moved from 9:45 to 10:00",
                  "trap"
                ],
                [
                  "the voucher specifically compensates for the closed cafe car",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9時45分から10時までの15分間のみであり",
                  "trap"
                ],
                [
                  "1時間超の待機ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 3
        }
      ]
    },
    {
      "id": "f03-p4-03",
      "part": 4,
      "range": [
        77,
        79
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-03.mp3",
      "accents": [
        "CA"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.recorded-instructions",
      "leadIn": "Questions 77 through 79 refer to the following recorded message.",
      "turns": [
        {
          "speaker": "Automated Clinic Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Thank you for calling Rideau Vision Clinic in Ottawa.",
          "start": 5.18,
          "end": 7.45
        },
        {
          "speaker": "Automated Clinic Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Our front desk is closed today, Monday, while our staff finishes an electronic patient-records upgrade, and we will reopen tomorrow morning at eight thirty.",
          "start": 7.73,
          "end": 17.31
        },
        {
          "speaker": "Automated Clinic Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "If you already received a text message confirming your prescription glasses are ready, you can collect them from our secure lobby locker until six P.M. using your four-digit pickup code.",
          "start": 17.59,
          "end": 28.16
        },
        {
          "speaker": "Automated Clinic Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "To reschedule a routine eye exam, press one to leave your name and preferred date.",
          "start": 28.44,
          "end": 33.87
        },
        {
          "speaker": "Automated Clinic Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "For urgent post-surgery eye concerns, press two to reach our on-call optometrist.",
          "start": 34.15,
          "end": 40.02
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q77",
          "family": "f03-p4-03-clinic-records-upgrade",
          "number": 77,
          "prompt": "Why is the clinic's front desk closed today?",
          "skill": "Service Closure Cause",
          "evidence": "while our staff finishes an electronic patient-records upgrade",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "The optometrists are attending an optical trade show in Ottawa.",
              "explain": "Trap: Echoes 'Ottawa', which is simply where the clinic is located; staff are on site upgrading patient records.",
              "jaExplain": "ひっかけ: オタワはクリニックの所在地であり、検眼医が展示会に出席しているわけではありません。",
              "explainMarks": [
                [
                  "Echoes 'Ottawa'",
                  "trap"
                ],
                [
                  "is simply where the clinic is located",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オタワはクリニックの所在地であり",
                  "trap"
                ],
                [
                  "検眼医が展示会に出席しているわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Contractors are installing new pickup lockers in the lobby.",
              "explain": "Trap: Echoes 'lobby locker', which is already operational today until 6:00 P.M. for collecting finished glasses.",
              "jaExplain": "ひっかけ: ロビーの受取ロッカーはすでに本日午後6時まで稼働しており、設置工事中ではありません。",
              "explainMarks": [
                [
                  "Echoes 'lobby locker'",
                  "trap"
                ],
                [
                  "is already operational today until 6:00 P.M. for collecting finished glasses",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ロビーの受取ロッカーはすでに本日午後6時まで稼働しており",
                  "trap"
                ],
                [
                  "設置工事中ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Staff are updating the clinic's digital patient-record system.",
              "explain": "Correct: Paraphrases 'while our staff finishes an electronic patient-records upgrade' before reopening Tuesday at 8:30 A.M.",
              "jaExplain": "正解: 電子カルテ(electronic patient-records)の更新作業を行っているため本日受付を閉めているという説明と一致します。",
              "explainMarks": [
                [
                  "'while our staff finishes an electronic patient-records upgrade' before reopening Tuesday at 8:30 A.M",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電子カルテ(electronic patient-records)の更新作業を行っているため本日受付を閉めているという説明と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The clinic is observing a Monday civic holiday.",
              "explain": "Wrong: Although today is Monday, the closure is due to a records software upgrade rather than a public holiday.",
              "jaExplain": "誤り: 本日は月曜日ですが、受付休業の理由は祝日ではなく電子カルテのアップグレード作業です。",
              "explainMarks": [
                [
                  "Although today is Monday",
                  "trap"
                ],
                [
                  "the closure is due to a records software upgrade",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受付休業の理由は祝日ではなく",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q78",
          "family": "f03-p4-03-glasses-locker-pickup",
          "number": 78,
          "prompt": "How can patients retrieve ready eyeglasses before six P.M.?",
          "skill": "Self-Service Procedure Detail",
          "evidence": "collect them from our secure lobby locker until six P.M. using your four-digit pickup code",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "By showing a photo ID to the on-call optometrist",
              "explain": "Trap: Echoes 'on-call optometrist', who is reached by pressing two strictly for urgent post-surgery eye concerns.",
              "jaExplain": "ひっかけ: 当番検眼医(on-call optometrist)は術後の緊急症状向けの窓口であり、眼鏡の受け渡し担当ではありません。",
              "explainMarks": [
                [
                  "'on-call optometrist'",
                  "trap"
                ],
                [
                  "who is reached by pressing two strictly for urgent post-surgery eye concerns",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "術後の緊急症状向けの窓口であり",
                  "trap"
                ],
                [
                  "眼鏡の受け渡し担当ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By using a numeric code at a locker in the lobby",
              "explain": "Correct: Paraphrases 'collect them from our secure lobby locker until six P.M. using your four-digit pickup code' once notified by text that the glasses are ready.",
              "jaExplain": "正解: 仕上がり通知のテキストメッセージを受け取った患者は、4桁の受取コードを使って午後6時までにロビーの専用ロッカーから受け取れる案内と一致します。",
              "explainMarks": [
                [
                  "'collect them from our secure lobby locker until six P.M. using your four-digit pickup code' once notified by text that the glasses are ready",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "仕上がり通知のテキストメッセージを受け取った患者は",
                  "answer"
                ],
                [
                  "受け取れる案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By pressing one to request a curbside handoff",
              "explain": "Trap: Option 1 is strictly for rescheduling a routine eye exam, not arranging glasses delivery.",
              "jaExplain": "ひっかけ: 1番は定期視力検査の日程変更メニューであり、眼鏡の引き渡し依頼ではありません。",
              "explainMarks": [
                [
                  "Option 1 is strictly for rescheduling a routine eye exam",
                  "trap"
                ],
                [
                  "not arranging glasses delivery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1番は定期視力検査の日程変更メニューであり",
                  "trap"
                ],
                [
                  "眼鏡の引き渡し依頼ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By returning to the front desk at eight thirty this evening",
              "explain": "Trap: Distorts 'eight thirty' (tomorrow morning's reopening time) into this evening.",
              "jaExplain": "ひっかけ: 8時30分は明朝の営業再開時刻であり、今夜ではありません。",
              "explainMarks": [
                [
                  "Distorts 'eight thirty' (tomorrow morning's reopening time) into this evening",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "8時30分は明朝の営業再開時刻であり",
                  "trap"
                ],
                [
                  "今夜ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.conditional-exception",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q79",
          "family": "f03-p4-03-phone-menu-press-two",
          "number": 79,
          "prompt": "Which callers should press two?",
          "skill": "Phone Menu Option Mapping",
          "evidence": "For urgent post-surgery eye concerns, press two to reach our on-call optometrist.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Patients with an urgent issue following eye surgery",
              "explain": "Correct: Directly matches 'For urgent post-surgery eye concerns, press two to reach our on-call optometrist'.",
              "jaExplain": "正解: 眼科手術後に緊急の症状や不安(urgent post-surgery eye concerns)がある患者が2番を押す案内と一致します。",
              "explainMarks": [
                [
                  "'For urgent post-surgery eye concerns",
                  "answer"
                ],
                [
                  "press two to reach our on-call optometrist'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "眼科手術後に緊急の症状や不安(urgent post-surgery eye concerns)がある患者が2番を押す案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Callers who need to move a regular eye examination",
              "explain": "Trap: Rescheduling a routine eye exam is assigned to Option 1, not Option 2.",
              "jaExplain": "ひっかけ: 定期視力検査の日程変更は「1番」であり、「2番」ではありません。",
              "explainMarks": [
                [
                  "Rescheduling a routine eye exam is assigned to Option 1",
                  "trap"
                ],
                [
                  "not Option 2",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定期視力検査の日程変更は「1番」であり",
                  "trap"
                ],
                [
                  "「2番」ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Patients who misplaced their four-digit locker code",
              "explain": "Wrong: The recording does not provide a menu option for lost locker codes; Option 2 is reserved for urgent post-surgery concerns.",
              "jaExplain": "誤り: ロッカーコード紛失の案内はなく、2番は術後の緊急相談専用です。",
              "explainMarks": [
                [
                  "The recording does not provide a menu option for lost locker codes",
                  "trap"
                ],
                [
                  "Option 2 is reserved for urgent post-surgery concerns",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ロッカーコード紛失の案内はなく",
                  "trap"
                ],
                [
                  "2番は術後の緊急相談専用です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Callers asking when electronic patient records will be restored",
              "explain": "Wrong: The message already announces reopening tomorrow at 8:30 A.M.; Option 2 connects to the on-call optometrist.",
              "jaExplain": "誤り: 再開時刻は明朝8時半と案内済みであり、2番はシステム復旧状況の問い合わせ窓口ではありません。",
              "explainMarks": [
                [
                  "The message already announces reopening tomorrow at 8:30 A.M",
                  "trap"
                ],
                [
                  "Option 2 connects to the on-call optometrist",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "再開時刻は明朝8時半と案内済みであり",
                  "trap"
                ],
                [
                  "2番はシステム復旧状況の問い合わせ窓口ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.listener-action",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-04",
      "part": 4,
      "range": [
        80,
        82
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-04.mp3",
      "accents": [
        "AU"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.meeting-excerpt",
      "leadIn": "Questions 80 through 82 refer to the following excerpt from a meeting.",
      "turns": [
        {
          "speaker": "Operations Lead",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Thanks for gathering early, team. Before we lock in next month's roasting calendar at Tasman Roasters, let's review wholesale orders from our downtown accounts.",
          "start": 5.01,
          "end": 14.33
        },
        {
          "speaker": "Operations Lead",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Orders for our decaf espresso blend jumped forty percent in March after two hospital cafeterias switched to our beans.",
          "start": 14.61,
          "end": 21.91
        },
        {
          "speaker": "Operations Lead",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Right now we only roast decaf on Tuesday mornings, and we didn't install a second drum roaster just to watch it sit cold all Thursday.",
          "start": 22.19,
          "end": 30.49
        },
        {
          "speaker": "Operations Lead",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Starting next week, we will run a second weekly decaf batch on Thursday afternoons.",
          "start": 30.77,
          "end": 35.9
        },
        {
          "speaker": "Operations Lead",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Rachel, please verify that our warehouse holds enough unroasted Peruvian stock before we post the updated shift roster on Friday.",
          "start": 36.18,
          "end": 43.86
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q80",
          "family": "f03-p4-04-decaf-hospital-cafeteria-demand",
          "number": 80,
          "prompt": "Why did orders for the decaf espresso blend rise sharply in March?",
          "skill": "Business Demand Cause",
          "evidence": "after two hospital cafeterias switched to our beans",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Tasman Roasters lowered its wholesale price by forty percent.",
              "explain": "Trap: Echoes 'forty percent', which is the rate of order growth in March, not a price discount.",
              "jaExplain": "ひっかけ: 40%は3月の注文増加率であり、卸売価格の値下げ幅ではありません。",
              "explainMarks": [
                [
                  "Echoes 'forty percent'",
                  "trap"
                ],
                [
                  "is the rate of order growth in March",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "40%は3月の注文増加率であり",
                  "trap"
                ],
                [
                  "卸売価格の値下げ幅ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The company opened two new downtown coffee shops.",
              "explain": "Trap: Combines 'two' and 'downtown accounts'; the demand came from existing wholesale buyers and two hospital cafeterias switching suppliers.",
              "jaExplain": "ひっかけ: 自社店舗を2軒開いたのではなく、病院のカフェテリア2か所が同社の豆に切り替えたためです。",
              "explainMarks": [
                [
                  "'two' and 'downtown accounts'",
                  "trap"
                ],
                [
                  "the demand came from existing wholesale buyers and two hospital cafeterias switching suppliers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自社店舗を2軒開いたのではなく",
                  "trap"
                ],
                [
                  "病院のカフェテリア2か所が同社の豆に切り替えたためです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Customers preferred a new Peruvian roasting recipe.",
              "explain": "Trap: Echoes 'Peruvian stock', which is simply the green-bean inventory Rachel must check before adding a Thursday batch.",
              "jaExplain": "ひっかけ: ペルー産生豆は在庫確認の対象であり、新レシピ投入による人気上昇ではありません。",
              "explainMarks": [
                [
                  "'Peruvian stock'",
                  "trap"
                ],
                [
                  "is simply the green-bean inventory Rachel must check before adding a Thursday batch",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ペルー産生豆は在庫確認の対象であり",
                  "trap"
                ],
                [
                  "新レシピ投入による人気上昇ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Two hospital cafeterias began purchasing coffee from the company.",
              "explain": "Correct: Paraphrases 'Orders for our decaf espresso blend jumped forty percent in March after two hospital cafeterias switched to our beans'.",
              "jaExplain": "正解: 病院のカフェテリア2か所がTasman Roastersの豆に切り替えた(switched to our beans)ことが急増の理由です。",
              "explainMarks": [
                [
                  "'Orders for our decaf espresso blend jumped forty percent in March after two hospital cafeterias switched to our beans'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "病院のカフェテリア2か所がTasman Roastersの豆に切り替えた(switched to our beans)ことが急増の理由です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q81",
          "family": "f03-p4-04-drum-roaster-cold-intention",
          "number": 81,
          "prompt": "Why does the speaker say, \"we didn't install a second drum roaster just to watch it sit cold all Thursday\"?",
          "skill": "Solo-Speaker Intention (Dry Understatement)",
          "evidence": "we didn't install a second drum roaster just to watch it sit cold all Thursday",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "A",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To argue that idle roasting capacity should handle a new decaf run",
              "explain": "Correct: Her pointed remark highlights that the newly installed second roaster goes unused on Thursdays and immediately justifies adding a Thursday afternoon decaf batch.",
              "jaExplain": "正解: 増設した2台目の焙煎機が木曜に稼働していないことを皮肉交じりに指摘し、木曜午後にデカフェ焙煎を追加すべきだと納得させる意図です。",
              "explainMarks": [
                [
                  "Her pointed remark highlights that the newly installed second roaster goes unused on Thursdays and immediately justifies adding a Thursday afternoon decaf batch",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "増設した2台目の焙煎機が木曜に稼働していないことを皮肉交じりに指摘し",
                  "answer"
                ],
                [
                  "木曜午後にデカフェ焙煎を追加すべきだと納得させる意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To report a heating malfunction in the newer roasting machine",
              "explain": "Trap: Takes 'sit cold' literally as a mechanical failure instead of meaning idle and unused.",
              "jaExplain": "ひっかけ: sit cold を加熱故障と文字通り解釈した誤答。実際は機械が稼働せず遊んでいる状態を指します。",
              "explainMarks": [
                [
                  "Takes 'sit cold' literally as a mechanical failure",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "sit cold を加熱故障と文字通り解釈した誤答",
                  "trap"
                ],
                [
                  "実際は機械が稼働せず遊んでいる状態を指します",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To complain that Thursday warehouse temperatures are too low",
              "explain": "Trap: Combines 'cold' with 'warehouse' from the closing sentence, misreading an idiom about unused machinery.",
              "jaExplain": "ひっかけ: 倉庫の温度が低いという話ではなく、2台目の焙煎機を有効活用したいという趣旨です。",
              "explainMarks": [
                [
                  "'cold' with 'warehouse' from the closing sentence",
                  "trap"
                ],
                [
                  "misreading an idiom about unused machinery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "倉庫の温度が低いという話ではなく",
                  "trap"
                ],
                [
                  "2台目の焙煎機を有効活用したいという趣旨です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To suggest canceling Tuesday morning roasting shifts",
              "explain": "Wrong: The team is adding a second weekly batch on Thursday afternoons while keeping Tuesday mornings intact.",
              "jaExplain": "誤り: 火曜朝の焙煎を中止するのではなく、木曜午後に週2回目の焙煎を追加する方針です。",
              "explainMarks": [
                [
                  "The team is adding a second weekly batch on Thursday afternoons",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜朝の焙煎を中止するのではなく",
                  "trap"
                ],
                [
                  "木曜午後に週2回目の焙煎を追加する方針です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.implied-intention-quote",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q82",
          "family": "f03-p4-04-tessa-green-bean-stock",
          "number": 82,
          "prompt": "What is Rachel asked to do before Friday?",
          "skill": "Closing Task Delegation",
          "evidence": "verify that our warehouse holds enough unroasted Peruvian stock before we post the updated shift roster on Friday",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Deliver decaf samples to downtown hospital cafeterias",
              "explain": "Wrong: Two hospital cafeterias have already switched to Tasman Roasters' beans; Rachel's task is checking raw bean supply.",
              "jaExplain": "誤り: 病院のカフェテリアはすでに取引を開始しており、レイチェルの役割は生豆の在庫確認です。",
              "explainMarks": [
                [
                  "Two hospital cafeterias have already switched to Tasman Roasters' beans",
                  "trap"
                ],
                [
                  "Rachel's task is checking raw bean supply",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "病院のカフェテリアはすでに取引を開始しており",
                  "trap"
                ],
                [
                  "レイチェルの役割は生豆の在庫確認です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Schedule maintenance on the second drum roaster",
              "explain": "Trap: Echoes 'second drum roaster', which is ready to run Thursday afternoons rather than needing maintenance.",
              "jaExplain": "ひっかけ: 2台目の焙煎機は点検予定ではなく、来週の木曜午後から稼働させる計画です。",
              "explainMarks": [
                [
                  "'second drum roaster'",
                  "trap"
                ],
                [
                  "is ready to run Thursday afternoons",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2台目の焙煎機は点検予定ではなく",
                  "trap"
                ],
                [
                  "来週の木曜午後から稼働させる計画です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Confirm that sufficient raw Peruvian coffee beans are in storage",
              "explain": "Correct: Paraphrases 'verify that our warehouse holds enough unroasted Peruvian stock before we post the updated shift roster on Friday'.",
              "jaExplain": "正解: 金曜に改訂シフト表を掲示する前に、倉庫に未焙煎のペルー産豆が十分あるか確認する依頼と一致します。",
              "explainMarks": [
                [
                  "'verify that our warehouse holds enough unroasted Peruvian stock before we post the updated shift roster on Friday'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "倉庫に未焙煎のペルー産豆が十分あるか確認する依頼と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Post next month's employee shift roster in the break room",
              "explain": "Trap: Posting the updated shift roster on Friday is the team's milestone deadline, whereas Rachel's specific assignment is checking bean stock beforehand.",
              "jaExplain": "ひっかけ: 金曜のシフト表掲示は期限の目安であり、レイチェルに頼まれた作業はその前の生豆在庫チェックです。",
              "explainMarks": [
                [
                  "Posting the updated shift roster on Friday is the team's milestone deadline",
                  "trap"
                ],
                [
                  "Rachel's specific assignment is checking bean stock beforehand",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜のシフト表掲示は期限の目安であり",
                  "trap"
                ],
                [
                  "レイチェルに頼まれた作業はその前の生豆在庫チェックです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.listener-action",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-05",
      "part": 4,
      "range": [
        83,
        85
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-05.mp3",
      "accents": [
        "CA"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.broadcast",
      "leadIn": "Questions 83 through 85 refer to the following podcast broadcast.",
      "turns": [
        {
          "speaker": "Podcast Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Welcome back to Urban Builders Weekly, the podcast exploring green architecture across North America.",
          "start": 6,
          "end": 11.94
        },
        {
          "speaker": "Podcast Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Today's episode spotlights the newly completed waterfront public library in Charlottetown, led by principal architect Daichi Fujimoto.",
          "start": 12.22,
          "end": 19.76
        },
        {
          "speaker": "Podcast Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Instead of erecting a steel frame, Fujimoto's studio built the three-story reading hall from cross-laminated timber harvested in certified regional forests, cutting construction carbon emissions nearly in half.",
          "start": 20.04,
          "end": 32.3
        },
        {
          "speaker": "Podcast Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Visitors will also notice angled rooftop skylights that brighten the study tables with natural daylight throughout winter afternoons.",
          "start": 32.58,
          "end": 39.6
        },
        {
          "speaker": "Podcast Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Right after a brief sponsor message, Fujimoto joins us to describe how the wooden beams passed coastal humidity trials.",
          "start": 39.88,
          "end": 46.19
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q83",
          "family": "f03-p4-05-podcast-timber-library-topic",
          "number": 83,
          "prompt": "What is the main subject of today's podcast episode?",
          "skill": "Broadcast Main Topic",
          "evidence": "spotlights the newly completed waterfront public library in Charlottetown",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A coastal park restoration project near Charlottetown",
              "explain": "Trap: Echoes 'waterfront' and 'Charlottetown', whereas the episode focuses on a newly built public library rather than a park.",
              "jaExplain": "ひっかけ: ウォーターフロントとシャーロットタウンという語に引っかけた誤答。主題は公園ではなく新設の公共図書館です。",
              "explainMarks": [
                [
                  "'waterfront' and 'Charlottetown'",
                  "trap"
                ],
                [
                  "the episode focuses on a newly built public library",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ウォーターフロントとシャーロットタウンという語に引っかけた誤答",
                  "trap"
                ],
                [
                  "主題は公園ではなく新設の公共図書館です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A newly finished sustainable public library building",
              "explain": "Correct: Matches 'spotlights the newly completed waterfront public library in Charlottetown', highlighting its low-carbon timber construction and natural lighting.",
              "jaExplain": "正解: シャーロットタウンに完成した環境配慮型の新しい公共図書館を特集する回である点と一致します。",
              "explainMarks": [
                [
                  "'spotlights the newly completed waterfront public library in Charlottetown'",
                  "answer"
                ],
                [
                  "highlighting its low-carbon timber construction and natural lighting",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シャーロットタウンに完成した環境配慮型の新しい公共図書館を特集する回である点と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "New building codes restricting steel imports in Canada",
              "explain": "Trap: Echoes 'steel', which is mentioned only as the conventional framing material the architects chose not to use.",
              "jaExplain": "ひっかけ: 鉄骨(steel)は建築家が採用を見送った従来工法として触れられただけで、輸入規制の話ではありません。",
              "explainMarks": [
                [
                  "Echoes 'steel'",
                  "trap"
                ],
                [
                  "is mentioned only as the conventional framing material the architects chose not to use",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "輸入規制の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A winter reading festival hosted by local authors",
              "explain": "Trap: Combines 'reading hall' and 'winter afternoons', which describe the library's sunlit study space rather than a literary festival.",
              "jaExplain": "ひっかけ: 閲覧室(reading hall)と冬の午後(winter afternoons)を結びつけた誤答で、読書フェスティバルの案内ではありません。",
              "explainMarks": [
                [
                  "'reading hall' and 'winter afternoons'",
                  "trap"
                ],
                [
                  "describe the library's sunlit study space",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "読書フェスティバルの案内ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.purpose-audience-speaker",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q84",
          "family": "f03-p4-05-cross-laminated-timber-carbon",
          "number": 84,
          "prompt": "How did the architects nearly halve construction carbon emissions?",
          "skill": "Design Innovation Paraphrase",
          "evidence": "built the three-story reading hall from cross-laminated timber harvested in certified regional forests",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "By installing solar panels across the angled library roof",
              "explain": "Trap: Echoes 'angled rooftop', which actually features skylights for daylighting rather than solar panels.",
              "jaExplain": "ひっかけ: 傾斜屋根にあるのは自然光を取り込む天窓(skylights)であり、太陽光パネルではありません。",
              "explainMarks": [
                [
                  "'angled rooftop'",
                  "trap"
                ],
                [
                  "actually features skylights for daylighting rather than solar panels",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自然光を取り込む天窓(skylights)であり",
                  "trap"
                ],
                [
                  "太陽光パネルではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By reusing an existing three-story brick warehouse",
              "explain": "Trap: Echoes 'three-story', whereas the library was newly built with engineered wood rather than renovating an old warehouse.",
              "jaExplain": "ひっかけ: 3階建ての閲覧室を木造で新築した話であり、既存のレンガ倉庫の再利用ではありません。",
              "explainMarks": [
                [
                  "Echoes 'three-story'",
                  "trap"
                ],
                [
                  "the library was newly built with engineered wood",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3階建ての閲覧室を木造で新築した話であり",
                  "trap"
                ],
                [
                  "既存のレンガ倉庫の再利用ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By building with locally harvested engineered timber instead of steel",
              "explain": "Correct: Paraphrases 'Instead of erecting a steel frame, Fujimoto's studio built the three-story reading hall from cross-laminated timber harvested in certified regional forests'.",
              "jaExplain": "正解: 鉄骨の代わりに地域の認証林から採れた直交集成板(cross-laminated timber)を用いて建てたという説明の言い換えです。",
              "explainMarks": [
                [
                  "'Instead of erecting a steel frame",
                  "answer"
                ],
                [
                  "Fujimoto's studio built the three-story reading hall from cross-laminated timber harvested in certified regional forests'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "鉄骨の代わりに地域の認証林から採れた直交集成板(cross-laminated timber)を用いて建てたという説明の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By shortening the winter heating hours for study rooms",
              "explain": "Wrong: Winter afternoons are mentioned in connection with natural daylight from skylights, not cutting heating schedules.",
              "jaExplain": "誤り: 冬の午後は天窓からの採光の文脈で触れられただけで、暖房時間の短縮による削減ではありません。",
              "explainMarks": [
                [
                  "Winter afternoons are mentioned in connection with natural daylight from skylights",
                  "trap"
                ],
                [
                  "not cutting heating schedules",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "暖房時間の短縮による削減ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q85",
          "family": "f03-p4-05-upcoming-humidity-interview",
          "number": 85,
          "prompt": "What will listeners hear right after the sponsor message?",
          "skill": "Broadcast Segment Preview",
          "evidence": "Fujimoto joins us to describe how the wooden beams passed coastal humidity trials",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A tour of certified regional timber farms",
              "explain": "Wrong: Certified regional forests were the lumber source; the upcoming segment is a studio conversation with Daichi Fujimoto.",
              "jaExplain": "誤り: 地域の認証林は木材の調達先として触れられただけで、森林ツアーの放送ではありません。",
              "explainMarks": [
                [
                  "Certified regional forests were the lumber source",
                  "trap"
                ],
                [
                  "the upcoming segment is a studio conversation with Daichi Fujimoto",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "森林ツアーの放送ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Reader reactions from opening week in Charlottetown",
              "explain": "Wrong: The next guest is principal architect Daichi Fujimoto discussing structural testing, not library patrons.",
              "jaExplain": "誤り: 次のコーナーは図書館利用者の感想ではなく、主任建築家・藤本大地のインタビューです。",
              "explainMarks": [
                [
                  "The next guest is principal architect Daichi Fujimoto discussing structural testing",
                  "trap"
                ],
                [
                  "not library patrons",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "次のコーナーは図書館利用者の感想ではなく",
                  "trap"
                ],
                [
                  "主任建築家・藤本大地のインタビューです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An explanation of how rooftop skylights are cleaned in winter",
              "explain": "Trap: Echoes 'rooftop skylights' and 'winter', whereas Daichi will talk about coastal humidity testing of the wooden beams.",
              "jaExplain": "ひっかけ: 天窓や冬は前文の語であり、藤本氏が語るのは木製梁の沿岸部湿度試験についてです。",
              "explainMarks": [
                [
                  "'rooftop skylights' and 'winter'",
                  "trap"
                ],
                [
                  "Daichi will talk about coastal humidity testing of the wooden beams",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "天窓や冬は前文の語であり",
                  "trap"
                ],
                [
                  "藤本氏が語るのは木製梁の沿岸部湿度試験についてです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An interview on how the timber beams performed in damp coastal air",
              "explain": "Correct: Paraphrases 'Fujimoto joins us to describe how the wooden beams passed coastal humidity trials'.",
              "jaExplain": "正解: スポンサー案内の後、藤本氏が出演して木製の梁が沿岸部の湿度試験をどうクリアしたか語る予定と一致します。",
              "explainMarks": [
                [
                  "'Fujimoto joins us to describe how the wooden beams passed coastal humidity trials'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スポンサー案内の後",
                  "answer"
                ],
                [
                  "藤本氏が出演して木製の梁が沿岸部の湿度試験をどうクリアしたか語る予定と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.speaker-next-sequence",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-06",
      "part": 4,
      "range": [
        86,
        88
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-06.mp3",
      "accents": [
        "US"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.speech-intro",
      "leadIn": "Questions 86 through 88 refer to the following introduction.",
      "turns": [
        {
          "speaker": "Conference Chair",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Good evening, everyone, and welcome to the annual Soil Stewardship Awards banquet.",
          "start": 4.85,
          "end": 9.73
        },
        {
          "speaker": "Conference Chair",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Tonight we honor Dr. Esther Owusu, chief agronomist at PrairiePulse Irrigation.",
          "start": 10.01,
          "end": 15.76
        },
        {
          "speaker": "Conference Chair",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Twelve years ago, while advising family orchard growers in rural Virginia, Esther saw how fixed timer sprinklers wasted thousands of gallons whenever sudden rainstorms passed through.",
          "start": 16.04,
          "end": 26.83
        },
        {
          "speaker": "Conference Chair",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "She later engineered a solar-powered moisture probe that pauses field watering automatically whenever root zones stay damp, helping partner farms cut seasonal water use by a third.",
          "start": 27.11,
          "end": 38.2
        },
        {
          "speaker": "Conference Chair",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Before Esther comes onstage to accept her medal, please open your banquet booklet to page six to inspect her latest drought-mapping chart.",
          "start": 38.48,
          "end": 46.68
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q86",
          "family": "f03-p4-06-owusu-virginia-orchards-role",
          "number": 86,
          "prompt": "What was Dr. Esther Owusu doing twelve years ago?",
          "skill": "Speaker Biography Detail",
          "evidence": "while advising family orchard growers in rural Virginia",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Serving as an adviser to family-run fruit orchards",
              "explain": "Correct: Paraphrases 'Twelve years ago, while advising family orchard growers in rural Virginia', where she first noticed sprinkler waste.",
              "jaExplain": "正解: 12年前にバージニア州の地方で家族経営の果樹園農家へ助言していた(advising family orchard growers)経歴の言い換えです。",
              "explainMarks": [
                [
                  "'Twelve years ago",
                  "answer"
                ],
                [
                  "advising family orchard growers in rural Virginia'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "12年前にバージニア州の地方で家族経営の果樹園農家へ助言していた(advising family orchard growers)経歴の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Directing engineering teams at PrairiePulse Irrigation",
              "explain": "Trap: Chief agronomist at PrairiePulse Irrigation is Dr. Owusu's current position, not her job twelve years ago.",
              "jaExplain": "ひっかけ: PrairiePulse Irrigation の主任農学者は現在の役職であり、12年前の仕事ではありません。",
              "explainMarks": [
                [
                  "Chief agronomist at PrairiePulse Irrigation is Dr. Owusu's current position",
                  "trap"
                ],
                [
                  "not her job twelve years ago",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在の役職であり",
                  "trap"
                ],
                [
                  "12年前の仕事ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Manufacturing automated timer sprinklers for farms",
              "explain": "Trap: Echoes 'timer sprinklers', which were the wasteful irrigation systems she observed on farms rather than products she built.",
              "jaExplain": "ひっかけ: タイマー式スプリンクラーは水を無駄にしていた既存の設備であり、彼女が製造していたわけではありません。",
              "explainMarks": [
                [
                  "'timer sprinklers'",
                  "trap"
                ],
                [
                  "were the wasteful irrigation systems she observed on farms",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水を無駄にしていた既存の設備であり",
                  "trap"
                ],
                [
                  "彼女が製造していたわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Publishing national drought-mapping charts for Virginia",
              "explain": "Trap: Echoes 'drought-mapping chart', which is her latest work printed on page six of tonight's banquet booklet.",
              "jaExplain": "ひっかけ: 干ばつマップは配布冊子6ページに載っている最新の成果であり、12年前の職務ではありません。",
              "explainMarks": [
                [
                  "'drought-mapping chart'",
                  "trap"
                ],
                [
                  "is her latest work printed on page six of tonight's banquet booklet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "干ばつマップは配布冊子6ページに載っている最新の成果であり",
                  "trap"
                ],
                [
                  "12年前の職務ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q87",
          "family": "f03-p4-06-solar-moisture-probe-function",
          "number": 87,
          "prompt": "How does Dr. Owusu's solar-powered device conserve water?",
          "skill": "Technical Innovation Paraphrase",
          "evidence": "pauses field watering automatically whenever root zones stay damp",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "It collects rainwater during sudden storms for later use.",
              "explain": "Trap: Echoes 'sudden rainstorms', whereas the probe prevents overwatering after rain rather than storing rainwater.",
              "jaExplain": "ひっかけ: 急な雨の後に散水を自動停止する仕組みであり、雨水を貯留する装置ではありません。",
              "explainMarks": [
                [
                  "'sudden rainstorms'",
                  "trap"
                ],
                [
                  "the probe prevents overwatering after rain",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "急な雨の後に散水を自動停止する仕組みであり",
                  "trap"
                ],
                [
                  "雨水を貯留する装置ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It resets sprinkler timers to run only once every three days.",
              "explain": "Trap: Distorts 'by a third' (the one-third reduction in seasonal water use) into a three-day timer interval.",
              "jaExplain": "ひっかけ: 3分の1(a third)は季節ごとの節水割合であり、3日ごとの散水間隔ではありません。",
              "explainMarks": [
                [
                  "Distorts 'by a third' (the one-third reduction in seasonal water use) into a three-day timer interval",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3分の1(a third)は季節ごとの節水割合であり",
                  "trap"
                ],
                [
                  "3日ごとの散水間隔ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It stops irrigation automatically when soil around roots is already wet.",
              "explain": "Correct: Paraphrases 'pauses field watering automatically whenever root zones stay damp', reducing seasonal water use by one third.",
              "jaExplain": "正解: 根の周りの土壌(root zones)が湿った状態のときに畑への散水を自動停止する(pauses field watering automatically)仕組みの言い換えです。",
              "explainMarks": [
                [
                  "'pauses field watering automatically whenever root zones stay damp'",
                  "answer"
                ],
                [
                  "reducing seasonal water use by one third",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "根の周りの土壌(root zones)が湿った状態のときに畑への散水を自動停止する(pauses field watering automatically)仕組みの言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It sends text alerts telling farmers to shut off valves manually.",
              "explain": "Wrong: The device pauses watering automatically on its own rather than requiring manual valve shutoffs.",
              "jaExplain": "誤り: 農家が手動で止めるのではなく、装置が自動で散水を一時停止します。",
              "explainMarks": [
                [
                  "The device pauses watering automatically on its own",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "農家が手動で止めるのではなく",
                  "trap"
                ],
                [
                  "装置が自動で散水を一時停止します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.offer-feature-benefit",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q88",
          "family": "f03-p4-06-banquet-booklet-page-six",
          "number": 88,
          "prompt": "What are guests invited to do before Dr. Owusu takes the stage?",
          "skill": "Closing Audience Direction",
          "evidence": "open your banquet booklet to page six to inspect her latest drought-mapping chart",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Examine a solar moisture probe displayed beside the podium",
              "explain": "Wrong: Guests are directed to a printed chart inside their banquet booklet rather than a hardware display onstage.",
              "jaExplain": "誤り: 壇上横の実機展示ではなく、宴会冊子に掲載された干ばつマップを見るよう案内されています。",
              "explainMarks": [
                [
                  "Guests are directed to a printed chart inside their banquet booklet rather than a hardware display onstage",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "壇上横の実機展示ではなく",
                  "trap"
                ],
                [
                  "宴会冊子に掲載された干ばつマップを見るよう案内されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "View a drought chart printed in their event program",
              "explain": "Correct: Paraphrases 'open your banquet booklet to page six to inspect her latest drought-mapping chart' before she accepts her medal.",
              "jaExplain": "正解: メダル授与の前に、宴会冊子(banquet booklet)の6ページを開いて最新の干ばつマップを見てほしいという案内と一致します。",
              "explainMarks": [
                [
                  "'open your banquet booklet to page six to inspect her latest drought-mapping chart' before she accepts her medal",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宴会冊子(banquet booklet)の6ページを開いて最新の干ばつマップを見てほしいという案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Submit six written questions for the award recipient",
              "explain": "Trap: Distorts 'page six' into six written questions; no Q-and-A submission is requested.",
              "jaExplain": "ひっかけ: 6という数字は冊子のページ番号(page six)であり、質問票の件数ではありません。",
              "explainMarks": [
                [
                  "Distorts 'page six' into six written questions",
                  "trap"
                ],
                [
                  "no Q-and-A submission is requested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6という数字は冊子のページ番号(page six)であり",
                  "trap"
                ],
                [
                  "質問票の件数ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Vote for next year's Soil Stewardship medal winner",
              "explain": "Trap: Echoes 'Soil Stewardship' and 'medal'; the banquet is honoring tonight's winner rather than holding a vote.",
              "jaExplain": "ひっかけ: 来年の受賞者投票ではなく、今夜の受賞者・オウス博士の登壇前の紹介です。",
              "explainMarks": [
                [
                  "'Soil Stewardship' and 'medal'",
                  "trap"
                ],
                [
                  "the banquet is honoring tonight's winner",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来年の受賞者投票ではなく",
                  "trap"
                ],
                [
                  "今夜の受賞者・オウス博士の登壇前の紹介です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.listener-action",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-07",
      "part": 4,
      "range": [
        89,
        91
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-07.mp3",
      "accents": [
        "UK"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.advertisement",
      "leadIn": "Questions 89 through 91 refer to the following product demonstration.",
      "turns": [
        {
          "speaker": "Product Specialist",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Welcome to the Wrenfield Tech stand, everyone! Today I am demonstrating our new DocuGlide S2 portable scanner, built specifically for field auditors and traveling consultants.",
          "start": 5.95,
          "end": 17.61
        },
        {
          "speaker": "Product Specialist",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Weighing under four hundred grams, it pulls single receipts or ten-page contracts straight through its feeder and uploads searchable PDFs over Wi-Fi in seconds.",
          "start": 17.89,
          "end": 28.28
        },
        {
          "speaker": "Product Specialist",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Now, I know everyone dreads hunting for a wall outlet in an airport lounge.",
          "start": 28.56,
          "end": 32.96
        },
        {
          "speaker": "Product Specialist",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "That is why one USB-C charge powers up to three hundred scans before you ever see a low-battery light.",
          "start": 33.24,
          "end": 39.85
        },
        {
          "speaker": "Product Specialist",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Scan the QR badge on my lanyard before leaving the stand, and we will email you a twenty-percent trade-show discount code.",
          "start": 40.13,
          "end": 47.44
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f03-q89",
          "family": "f03-p4-07-docuglide-target-audience",
          "number": 89,
          "prompt": "Who is the DocuGlide S2 scanner primarily built for?",
          "skill": "Target User Identification",
          "evidence": "built specifically for field auditors and traveling consultants",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Trade-show organizers managing visitor badges",
              "explain": "Trap: Echoes 'trade-show' and 'badge' from the closing discount offer rather than the scanner's target buyers.",
              "jaExplain": "ひっかけ: 展示会(trade-show)とバッジ(badge)は終盤の割引案内に出た語であり、対象ユーザーではありません。",
              "explainMarks": [
                [
                  "'trade-show' and 'badge' from the closing discount offer",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "終盤の割引案内に出た語であり",
                  "trap"
                ],
                [
                  "対象ユーザーではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Airport lounge attendants printing boarding passes",
              "explain": "Trap: Echoes 'airport lounge', which is simply an example of where traveling users avoid hunting for wall outlets.",
              "jaExplain": "ひっかけ: 空港ラウンジは出張者が充電場所を探す場面の例えであり、ラウンジ係員向け製品ではありません。",
              "explainMarks": [
                [
                  "'airport lounge'",
                  "trap"
                ],
                [
                  "is simply an example of where traveling users avoid hunting for wall outlets",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "空港ラウンジは出張者が充電場所を探す場面の例えであり",
                  "trap"
                ],
                [
                  "ラウンジ係員向け製品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Retail cashiers scanning customer receipts at a counter",
              "explain": "Trap: Echoes 'receipts', which consultants and auditors scan on the road; the device is portable rather than a fixed checkout scanner.",
              "jaExplain": "ひっかけ: 領収書(receipts)は出張先で取り込む書類の例であり、店頭レジ係向けの据え置き機ではありません。",
              "explainMarks": [
                [
                  "Echoes 'receipts'",
                  "trap"
                ],
                [
                  "consultants and auditors scan on the road",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "領収書(receipts)は出張先で取り込む書類の例であり",
                  "trap"
                ],
                [
                  "店頭レジ係向けの据え置き機ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Professionals who audit records or consult on the road",
              "explain": "Correct: Paraphrases 'built specifically for field auditors and traveling consultants' from the speaker's opening introduction.",
              "jaExplain": "正解: 現場監査人(field auditors)や出張コンサルタント(traveling consultants)向けに設計されたという説明の言い換えです。",
              "explainMarks": [
                [
                  "'built specifically for field auditors and traveling consultants' from the speaker's opening introduction",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現場監査人(field auditors)や出張コンサルタント(traveling consultants)向けに設計されたという説明の言い換えです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.purpose-audience-speaker",
          "evidenceTurn": 0
        },
        {
          "id": "f03-q90",
          "family": "f03-p4-07-airport-outlet-intention",
          "number": 90,
          "prompt": "Why does the speaker say, \"I know everyone dreads hunting for a wall outlet in an airport lounge\"?",
          "skill": "Solo-Speaker Intention (Product Benefit Setup)",
          "evidence": "I know everyone dreads hunting for a wall outlet in an airport lounge.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "B",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To warn listeners that the scanner cannot be charged at airports",
              "explain": "Wrong: The device uses standard USB-C charging; the speaker raises a common travel annoyance to highlight long battery life.",
              "jaExplain": "誤り: 空港で充電できないという警告ではなく、出張中の電源探しの煩わしさを挙げてバッテリー性能を強調しています。",
              "explainMarks": [
                [
                  "The device uses standard USB-C charging",
                  "trap"
                ],
                [
                  "the speaker raises a common travel annoyance to highlight long battery life",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "空港で充電できないという警告ではなく",
                  "trap"
                ],
                [
                  "出張中の電源探しの煩わしさを挙げてバッテリー性能を強調しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To emphasize the convenience of the scanner's long battery capacity",
              "explain": "Correct: By referencing a relatable travel frustration right before announcing 'up to three hundred scans' per charge, he stresses how rarely users need to plug in.",
              "jaExplain": "正解: 出張先でコンセントを探し回る苦労に共感しつつ、1回の充電で最大300枚スキャンできる長時間バッテリーの利便性を強調する意図です。",
              "explainMarks": [
                [
                  "By referencing a relatable travel frustration right before announcing 'up to three hundred scans' per charge",
                  "answer"
                ],
                [
                  "he stresses how rarely users need to plug",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出張先でコンセントを探し回る苦労に共感しつつ",
                  "answer"
                ],
                [
                  "1回の充電で最大300枚スキャンできる長時間バッテリーの利便性を強調する意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To explain why Wrenfield Tech includes a universal travel adapter",
              "explain": "Wrong: No travel adapter is mentioned; the selling point introduced next is three hundred scans per single USB-C charge.",
              "jaExplain": "誤り: 変換アダプター同梱の話はなく、直後に紹介される強みはUSB-C充電1回で300枚処理できる点です。",
              "explainMarks": [
                [
                  "No travel adapter is mentioned",
                  "trap"
                ],
                [
                  "the selling point introduced next is three hundred scans per single USB-C charge",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "変換アダプター同梱の話はなく",
                  "trap"
                ],
                [
                  "USB-C充電1回で300枚処理できる点です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To complain that Wi-Fi networks in airports are unreliable",
              "explain": "Trap: Echoes 'Wi-Fi' from the preceding turn, whereas 'wall outlet' refers strictly to electrical power, not internet connectivity.",
              "jaExplain": "ひっかけ: Wi-Fi は前文に出た語であり、wall outlet(壁のコンセント)は通信環境ではなく電源の話です。",
              "explainMarks": [
                [
                  "'Wi-Fi' from the preceding turn",
                  "trap"
                ],
                [
                  "'wall outlet' refers strictly to electrical power",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Wi-Fi は前文に出た語であり",
                  "trap"
                ],
                [
                  "wall outlet(壁のコンセント)は通信環境ではなく",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.implied-intention-quote",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q91",
          "family": "f03-p4-07-qr-lanyard-discount",
          "number": 91,
          "prompt": "How can visitors receive a twenty-percent discount code?",
          "skill": "Closing Call to Action",
          "evidence": "Scan the QR badge on my lanyard before leaving the stand, and we will email you a twenty-percent trade-show discount code.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "By scanning the QR code on the presenter's badge",
              "explain": "Correct: Matches 'Scan the QR badge on my lanyard before leaving the stand, and we will email you a twenty-percent trade-show discount code'.",
              "jaExplain": "正解: ブースを離れる前に担当者のネックストラップにあるQRバッジを読み取ると、20%割引コードがメール送付される案内と一致します。",
              "explainMarks": [
                [
                  "'Scan the QR badge on my lanyard before leaving the stand",
                  "answer"
                ],
                [
                  "we will email you a twenty-percent trade-show discount code'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "20%割引コードがメール送付される案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By testing a ten-page contract inside the demonstration feeder",
              "explain": "Trap: Echoes 'ten-page contracts' and 'feeder' from the product specs rather than the discount-code step.",
              "jaExplain": "ひっかけ: 10ページの契約書は給紙機能のスペック紹介であり、割引コード取得の条件ではありません。",
              "explainMarks": [
                [
                  "'ten-page contracts' and 'feeder' from the product specs",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10ページの契約書は給紙機能のスペック紹介であり",
                  "trap"
                ],
                [
                  "割引コード取得の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By purchasing a spare USB-C cable at the Wrenfield stand",
              "explain": "Wrong: USB-C is mentioned only as the charging port; no cable purchase is required for the discount.",
              "jaExplain": "誤り: USB-Cは充電方式として触れられただけで、予備ケーブルの購入条件はありません。",
              "explainMarks": [
                [
                  "USB-C is mentioned only as the charging port",
                  "trap"
                ],
                [
                  "no cable purchase is required for the discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予備ケーブルの購入条件はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By emailing a business receipt to Wrenfield Tech after the show",
              "explain": "Trap: Reverses who sends the email and echoes 'receipts'; Wrenfield Tech emails the discount code after the visitor scans the QR badge.",
              "jaExplain": "ひっかけ: メールを送るのは会社側であり、来場者が領収書をメール送付する手順ではありません。",
              "explainMarks": [
                [
                  "Reverses who sends the email and echoes 'receipts'",
                  "trap"
                ],
                [
                  "Wrenfield Tech emails the discount code after the visitor scans the QR badge",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "メールを送るのは会社側であり",
                  "trap"
                ],
                [
                  "来場者が領収書をメール送付する手順ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.offer-feature-benefit",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-08",
      "part": 4,
      "range": [
        92,
        94
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-08.mp3",
      "accents": [
        "UK"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.tour-guide",
      "leadIn": "Questions 92 through 94 refer to the following tour guide talk and floor plan.",
      "turns": [
        {
          "speaker": "Museum Guide",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Good afternoon, and welcome to the Clyde Textile Museum. I am Hamish, and our forty-five-minute tour explores three centuries of Scottish weaving and dye craft.",
          "start": 6.55,
          "end": 17.07
        },
        {
          "speaker": "Museum Guide",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Please glance at the West Wing map on your leaflet.",
          "start": 17.35,
          "end": 20.49
        },
        {
          "speaker": "Museum Guide",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Originally, we scheduled a live loom demonstration in the Historic Tapestry Hall, but conservators are recalibrating the humidity sensors in that gallery this afternoon.",
          "start": 20.77,
          "end": 31.59
        },
        {
          "speaker": "Museum Guide",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Instead, our master weaver has set up her portable handloom in the gallery directly across the central corridor from the Natural Dye Lab.",
          "start": 31.87,
          "end": 40.45
        },
        {
          "speaker": "Museum Guide",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Before we begin, please store wet umbrellas and large backpacks in the free lockers beside the main entrance.",
          "start": 40.73,
          "end": 47
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 4 GRAPHIC · WEST WING GALLERY MAP",
        "title": "Clyde Textile Museum · West Wing Floor Plan",
        "subtitle": "North Galleries (Top Row) · Central Corridor · South Galleries (Bottom Row)",
        "columns": 3,
        "cells": [
          {
            "code": "Gallery 1",
            "label": "Historic Tapestry Hall"
          },
          {
            "code": "Gallery 2",
            "label": "Natural Dye Lab"
          },
          {
            "code": "Gallery 3",
            "label": "Industrial Spinning Room"
          },
          {
            "code": "Gallery 4",
            "label": "Pattern Archive"
          },
          {
            "code": "Gallery 5",
            "label": "Tartan Pavilion"
          },
          {
            "code": "Gallery 6",
            "label": "Museum Bookshop"
          }
        ],
        "highlightCell": 4,
        "footnote": "Main Entrance and Free Lockers are located west of Gallery 1 and Gallery 4.",
        "bridgeNote": "Historic Tapestry Hall (Gallery 1) is unavailable due to humidity-sensor recalibration. The guide places the portable handloom 'directly across the central corridor from the Natural Dye Lab'. On the 3-column West Wing map, Natural Dye Lab is Gallery 2 (North center), and directly across the central corridor sits Gallery 5 (Tartan Pavilion, South center). Neither 'Gallery 5' nor 'Tartan Pavilion' is spoken aloud.",
        "jaBridgeNote": "Historic Tapestry Hall(Gallery 1)は湿度センサー調整中のため、実演場所は Natural Dye Lab の中央通路を挟んだ真向かいへ移動しました。見取り図で上段中央の Natural Dye Lab(Gallery 2)の真向かいは、音声未発話の下段中央 Gallery 5 (Tartan Pavilion)です。"
      },
      "questions": [
        {
          "id": "f03-q92",
          "family": "f03-p4-08-tapestry-hall-humidity-sensors",
          "number": 92,
          "prompt": "Why was the live loom demonstration relocated from the Historic Tapestry Hall?",
          "skill": "Venue Relocation Cause",
          "evidence": "conservators are recalibrating the humidity sensors in that gallery this afternoon",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A portable handloom could not fit through the gallery doorway.",
              "explain": "Trap: Echoes 'portable handloom', which was set up in the alternate gallery because of sensor maintenance rather than doorway size.",
              "jaExplain": "ひっかけ: 携帯式手織り機(portable handloom)は代替室に設置された機材であり、扉を通らなかったわけではありません。",
              "explainMarks": [
                [
                  "'portable handloom'",
                  "trap"
                ],
                [
                  "was set up in the alternate gallery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代替室に設置された機材であり",
                  "trap"
                ],
                [
                  "扉を通らなかったわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Museum staff are hanging newly acquired Scottish tapestries.",
              "explain": "Trap: Echoes 'Scottish' and 'Tapestry Hall', whereas conservators are actually calibrating environmental humidity sensors.",
              "jaExplain": "ひっかけ: タペストリー展示室という名称からの連想誤答。実際の作業は湿度センサーの再校正です。",
              "explainMarks": [
                [
                  "'Scottish' and 'Tapestry Hall'",
                  "trap"
                ],
                [
                  "conservators are actually calibrating environmental humidity sensors",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タペストリー展示室という名称からの連想誤答",
                  "trap"
                ],
                [
                  "実際の作業は湿度センサーの再校正です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Conservation staff are adjusting climate-monitoring sensors there.",
              "explain": "Correct: Paraphrases 'conservators are recalibrating the humidity sensors in that gallery this afternoon'.",
              "jaExplain": "正解: 保存修復士(conservators)が午後その展示室で湿度センサーを再調整している(recalibrating the humidity sensors)ためです。",
              "explainMarks": [
                [
                  "'conservators are recalibrating the humidity sensors in that gallery this afternoon'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保存修復士(conservators)が午後その展示室で湿度センサーを再調整している(recalibrating the humidity sensors)ためです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A larger tour group reserved the room for forty-five minutes.",
              "explain": "Trap: Echoes 'forty-five-minute', which is the length of Hamish's own museum tour rather than a competing booking.",
              "jaExplain": "ひっかけ: 45分はハミッシュが案内するこのツアー自体の所要時間であり、他団体の貸切ではありません。",
              "explainMarks": [
                [
                  "is the length of Hamish's own museum tour",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "45分はハミッシュが案内するこのツアー自体の所要時間であり",
                  "trap"
                ],
                [
                  "他団体の貸切ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.midtalk-revision",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q93",
          "family": "f03-p4-08-floorplan-gallery-5",
          "number": 93,
          "prompt": "Look at the graphic. Where will the master weaver hold today's handloom demonstration?",
          "skill": "Graphic Spatial Mapping (Floor Plan)",
          "evidence": "in the gallery directly across the central corridor from the Natural Dye Lab",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Gallery 1",
              "explain": "Trap: Gallery 1 is the Historic Tapestry Hall, the originally scheduled venue that is closed this afternoon for humidity-sensor recalibration.",
              "jaExplain": "ひっかけ: Gallery 1 は当初予定の Historic Tapestry Hall ですが、湿度センサー調整のため使用不可です。",
              "explainMarks": [
                [
                  "Gallery 1 is the Historic Tapestry Hall",
                  "trap"
                ],
                [
                  "the originally scheduled venue that is closed this afternoon for humidity-sensor recalibration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "湿度センサー調整のため使用不可です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Gallery 2",
              "explain": "Trap: Gallery 2 is the Natural Dye Lab itself, which is only the reference landmark across the corridor from the demonstration room.",
              "jaExplain": "ひっかけ: Gallery 2 は目印として挙げられた Natural Dye Lab 自体であり、向かい側ではありません。",
              "explainMarks": [
                [
                  "Gallery 2 is the Natural Dye Lab itself",
                  "trap"
                ],
                [
                  "is only the reference landmark across the corridor from the demonstration room",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Gallery 2 は目印として挙げられた Natural Dye Lab 自体であり",
                  "trap"
                ],
                [
                  "向かい側ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Gallery 4",
              "explain": "Wrong: Gallery 4 (Pattern Archive) sits directly across the central corridor from Gallery 1 (Historic Tapestry Hall), not from Gallery 2.",
              "jaExplain": "誤り: Gallery 4 (Pattern Archive)は Gallery 1 の向かい側であり、Natural Dye Lab(Gallery 2)の真向かいではありません。",
              "explainMarks": [
                [
                  "Gallery 4 (Pattern Archive) sits directly across the central corridor from Gallery 1",
                  "trap"
                ],
                [
                  "not from Gallery 2",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  " Gallery 1 の向かい側であり",
                  "trap"
                ],
                [
                  "Natural Dye Lab(Gallery 2)の真向かいではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Gallery 5",
              "explain": "Correct: On the West Wing floor plan, Gallery 5 (Tartan Pavilion) sits directly across the central corridor from Gallery 2 (Natural Dye Lab), and is never spoken aloud.",
              "jaExplain": "正解: 見取り図上で Natural Dye Lab(Gallery 2)の中央通路を挟んだ真向かいに位置するのは Gallery 5 (Tartan Pavilion)です(音声未発話)。",
              "explainMarks": [
                [
                  "On the West Wing floor plan",
                  "answer"
                ],
                [
                  "Gallery 5 (Tartan Pavilion) sits directly across the central corridor from Gallery 2",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "見取り図上で Natural Dye Lab(Gallery 2)の中央通路を挟んだ真向かいに位置するのは Gallery 5 (Tartan Pavilion)です(音声未発話)",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.graphic-crossref",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q94",
          "family": "f03-p4-08-entrance-free-lockers",
          "number": 94,
          "prompt": "What are tour guests asked to do before starting the walk?",
          "skill": "Pre-Tour Visitor Rule",
          "evidence": "store wet umbrellas and large backpacks in the free lockers beside the main entrance",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Leave umbrellas and bulky bags in complimentary lockers",
              "explain": "Correct: Paraphrases 'store wet umbrellas and large backpacks in the free lockers beside the main entrance' before the tour begins.",
              "jaExplain": "正解: 開始前に正面入口横の無料ロッカーへ濡れた傘や大きなリュックを預けるよう求める案内と一致します。",
              "explainMarks": [
                [
                  "'store wet umbrellas and large backpacks in the free lockers beside the main entrance' before the tour begins",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "開始前に正面入口横の無料ロッカーへ濡れた傘や大きなリュックを預けるよう求める案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Pick up a West Wing leaflet from the Museum Bookshop",
              "explain": "Trap: Pulls 'Museum Bookshop' from the graphic; guests already hold the leaflet ('glance at the West Wing map on your leaflet').",
              "jaExplain": "ひっかけ: Museum Bookshop は見取り図上の名称であり、パンフレットはすでに手元にある前提です。",
              "explainMarks": [
                [
                  "Pulls 'Museum Bookshop' from the graphic",
                  "trap"
                ],
                [
                  "guests already hold the leaflet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Museum Bookshop は見取り図上の名称であり",
                  "trap"
                ],
                [
                  "パンフレットはすでに手元にある前提です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Pay a small deposit for audio headsets at the main entrance",
              "explain": "Wrong: The lockers beside the main entrance are free, and no audio headsets or deposits are mentioned.",
              "jaExplain": "誤り: ロッカーは無料であり、音声ガイドの預かり金などの案内はありません。",
              "explainMarks": [
                [
                  "The lockers beside the main entrance are free",
                  "trap"
                ],
                [
                  "no audio headsets or deposits are mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ロッカーは無料であり",
                  "trap"
                ],
                [
                  "音声ガイドの預かり金などの案内はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Sign a visitor register outside the Natural Dye Lab",
              "explain": "Trap: Echoes 'Natural Dye Lab', which serves only to locate the relocated handloom demonstration.",
              "jaExplain": "ひっかけ: Natural Dye Lab は実演場所の位置説明に使われただけで、記帳の指示はありません。",
              "explainMarks": [
                [
                  "'Natural Dye Lab'",
                  "trap"
                ],
                [
                  "serves only to locate the relocated handloom demonstration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "記帳の指示はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.listener-action",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f03-p4-09",
      "part": 4,
      "range": [
        95,
        97
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-09.mp3",
      "accents": [
        "AU"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.meeting-excerpt",
      "leadIn": "Questions 95 through 97 refer to the following staff briefing and schedule.",
      "turns": [
        {
          "speaker": "Event Operations Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Welcome aboard for our Autumn Jazz Festival shift at Yarra Conservatory Events. Before gates open, please review the afternoon crew timetable in your lanyard pack.",
          "start": 5.92,
          "end": 15.85
        },
        {
          "speaker": "Event Operations Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Our lighting supplier just called from the highway with a flat tire, so the task scheduled for two fifteen is shifting back forty-five minutes.",
          "start": 16.13,
          "end": 23.96
        },
        {
          "speaker": "Event Operations Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "To keep our afternoon on track, we are moving the three o'clock session forward into that earlier slot instead.",
          "start": 24.24,
          "end": 30.36
        },
        {
          "speaker": "Event Operations Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Remember that charter buses begin dropping off VIP dinner guests at four thirty, and you would be amazed how fast thirty minutes disappears once two hundred people step onto the lawn.",
          "start": 30.64,
          "end": 41.38
        },
        {
          "speaker": "Event Operations Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Please wear your reflective vest whenever crossing the service lane.",
          "start": 41.66,
          "end": 45.38
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 4 GRAPHIC · CREW SHIFT TIMETABLE",
        "title": "Yarra Conservatory Events · Festival Crew Schedule",
        "subtitle": "Original Afternoon Shift Assignments (Saturday)",
        "headers": [
          "Time",
          "Crew Task",
          "Meeting Zone",
          "Team Lead"
        ],
        "rows": [
          [
            "1:30 P.M.",
            "Ticket Scanner Setup",
            "North Gate",
            "P. Lim"
          ],
          [
            "2:15 P.M.",
            "Stage Lighting Rigging",
            "Main Lawn",
            "D. Kowalski"
          ],
          [
            "3:00 P.M.",
            "Volunteer Radio Check-In",
            "East Patio",
            "N. Deshmukh"
          ],
          [
            "4:00 P.M.",
            "VIP Catering Walkthrough",
            "Glasshouse",
            "B. Gallagher"
          ]
        ],
        "highlightRow": 2,
        "footnote": "All crew members must carry festival photo credentials at every zone.",
        "bridgeNote": "The 2:15 P.M. task (Stage Lighting Rigging, D. Kowalski) shifts back 45 minutes to 3:00 P.M., and the 3:00 P.M. session moves forward into the 2:15 P.M. slot. On the schedule table, the 3:00 P.M. row is Volunteer Radio Check-In led by N. Deshmukh, and neither 'N. Deshmukh' nor 'Volunteer Radio Check-In' is ever spoken aloud.",
        "jaBridgeNote": "2:15 P.M.の作業が45分後ろ倒し(3:00 P.M.)になり、代わりに3:00 P.M.のセッションが2:15 P.M.へ前倒しされます。表で元3:00 P.M.の担当リーダーは音声未発話の N. Deshmukh です。"
      },
      "questions": [
        {
          "id": "f03-q95",
          "family": "f03-p4-09-lighting-truck-flat-tire",
          "number": 95,
          "prompt": "Why is the 2:15 P.M. crew task being postponed?",
          "skill": "Schedule Disruption Cause",
          "evidence": "Our lighting supplier just called from the highway with a flat tire",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Ticket scanners at the North Gate require extra testing.",
              "explain": "Trap: Pulls 'Ticket Scanner Setup' and 'North Gate' from row 1 of the schedule table; that 1:30 P.M. task is unaffected.",
              "jaExplain": "ひっかけ: 北ゲートのチケットスキャナー準備は表の1:30 P.M.の項目であり、遅延の原因ではありません。",
              "explainMarks": [
                [
                  "Pulls 'Ticket Scanner Setup' and 'North Gate' from row 1 of the schedule table",
                  "trap"
                ],
                [
                  "1:30 P.M. task is unaffected",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表の1:30 P.M.の項目であり",
                  "trap"
                ],
                [
                  "遅延の原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A lighting vendor's vehicle had a tire problem on the way.",
              "explain": "Correct: Paraphrases 'Our lighting supplier just called from the highway with a flat tire, so the task scheduled for two fifteen is shifting back forty-five minutes'.",
              "jaExplain": "正解: 照明業者が高速道路上でパンク(flat tire)したと連絡してきたため、2時15分の作業が45分遅れる説明と一致します。",
              "explainMarks": [
                [
                  "'Our lighting supplier just called from the highway with a flat tire",
                  "cue"
                ],
                [
                  "the task scheduled for two fifteen is shifting back forty-five minutes'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "照明業者が高速道路上でパンク(flat tire)したと連絡してきたため",
                  "answer"
                ],
                [
                  "2時15分の作業が45分遅れる説明と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Several volunteers missed their afternoon radio check-in.",
              "explain": "Trap: Pulls 'Volunteer Radio Check-In' from the table; that 3:00 P.M. session is actually being moved earlier to fill the 2:15 P.M. slot.",
              "jaExplain": "ひっかけ: ボランティア無線確認は表の3:00 P.M.の項目で、遅刻ではなく2:15 P.M.へ前倒しされる対象です。",
              "explainMarks": [
                [
                  "Pulls 'Volunteer Radio Check-In' from the table",
                  "trap"
                ],
                [
                  "3:00 P.M. session is actually being moved earlier to fill the 2:15 P.M. slot",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遅刻ではなく2:15 P.M.へ前倒しされる対象です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Charter buses arrived early and blocked the service lane.",
              "explain": "Trap: Combines 'charter buses' (scheduled at 4:30 P.M.) with 'service lane' from the closing safety reminder.",
              "jaExplain": "ひっかけ: チャーターバス(4時半到着予定)と作業用通路の注意を混ぜた誤答です。",
              "explainMarks": [
                [
                  "'charter buses' (scheduled at 4:30 P.M.) with 'service lane' from the closing safety reminder",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "チャーターバス(4時半到着予定)と作業用通路の注意を混ぜた誤答です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q96",
          "family": "f03-p4-09-table-team-lead-kulkarni",
          "number": 96,
          "prompt": "Look at the graphic. Which team lead will now run a session at 2:15 P.M.?",
          "skill": "Graphic Schedule Swap Mapping (Table)",
          "evidence": "we are moving the three o'clock session forward into that earlier slot instead",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "P. Lim",
              "explain": "Wrong: P. Lim leads the 1:30 P.M. Ticket Scanner Setup at North Gate, which remains unchanged.",
              "jaExplain": "誤り: P. Lim は変更のない 1:30 P.M. のチケットスキャナー準備の担当です。",
              "explainMarks": [
                [
                  "Lim leads the 1:30 P.M. Ticket Scanner Setup at North Gate",
                  "trap"
                ],
                [
                  "remains unchanged",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "P. Lim は変更のない 1:30 P.M. のチケットスキャナー準備の担当です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "D. Kowalski",
              "explain": "Trap: D. Kowalski was originally assigned to 2:15 P.M. (Stage Lighting Rigging), which has been pushed back 45 minutes to 3:00 P.M.",
              "jaExplain": "ひっかけ: D. Kowalski は当初の 2:15 P.M. 担当(照明設営)ですが、45分後ろ倒しで 3:00 P.M. へ移動しています。",
              "explainMarks": [
                [
                  "Kowalski was originally assigned to 2:15 P.M",
                  "trap"
                ],
                [
                  "has been pushed back 45 minutes to 3:00 P.M",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "45分後ろ倒しで 3:00 P.M. へ移動しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "N. Deshmukh",
              "explain": "Correct: On the schedule, N. Deshmukh leads the 3:00 P.M. session (Volunteer Radio Check-In), which moves forward into the 2:15 P.M. slot. Neither the name nor task is spoken aloud.",
              "jaExplain": "正解: 2:15 P.M.枠へ前倒しされる「3時のセッション」を表で確認すると、音声未発話の N. Deshmukh が担当リーダーと分かります。",
              "explainMarks": [
                [
                  "On the schedule",
                  "answer"
                ],
                [
                  "Deshmukh leads the 3:00 P.M. session",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "音声未発話の N. Deshmukh が担当リーダーと分かります",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "B. Gallagher",
              "explain": "Wrong: B. Gallagher leads the 4:00 P.M. VIP Catering Walkthrough in the Glasshouse, not the 3:00 P.M. session.",
              "jaExplain": "誤り: B. Gallagher は 4:00 P.M. の VIP ケータリング確認担当であり、前倒し対象ではありません。",
              "explainMarks": [
                [
                  "Gallagher leads the 4:00 P.M. VIP Catering Walkthrough in the Glasshouse",
                  "trap"
                ],
                [
                  "not the 3:00 P.M. session",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "B. Gallagher は 4:00 P.M. の VIP ケータリング確認担当であり",
                  "trap"
                ],
                [
                  "前倒し対象ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.graphic-crossref",
          "evidenceTurn": 2
        },
        {
          "id": "f03-q97",
          "family": "f03-p4-09-thirty-minutes-disappears-intention",
          "number": 97,
          "prompt": "What does the speaker imply when she says, \"you would be amazed how fast thirty minutes disappears once two hundred people step onto the lawn\"?",
          "skill": "Solo-Speaker Intention (Urgency Warning)",
          "evidence": "you would be amazed how fast thirty minutes disappears once two hundred people step onto the lawn",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "D",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Dinner guests are allowed only thirty minutes on the Main Lawn.",
              "explain": "Trap: Misinterprets 'thirty minutes' as a strict guest time limit rather than the brief pre-dinner window once guests arrive.",
              "jaExplain": "ひっかけ: 30分を招待客の滞在制限時間と取り違えた誤答。VIP客到着後の夕食前の受け入れ時間があっという間に過ぎるという意味です。",
              "explainMarks": [
                [
                  "Misinterprets 'thirty minutes' as a strict guest time limit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "30分を招待客の滞在制限時間と取り違えた誤答",
                  "trap"
                ],
                [
                  "VIP客到着後の夕食前の受け入れ時間があっという間に過ぎるという意味です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The Main Lawn lacks enough space for two hundred VIP guests.",
              "explain": "Wrong: Two hundred people is the expected VIP arrival crowd; she is warning about pace and workload, not lawn capacity.",
              "jaExplain": "誤り: 200人は到着予定のVIP客の人数であり、芝生広場の収容力不足を指摘しているわけではありません。",
              "explainMarks": [
                [
                  "Two hundred people is the expected VIP arrival crowd",
                  "trap"
                ],
                [
                  "she is warning about pace and workload",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "200人は到着予定のVIP客の人数であり",
                  "trap"
                ],
                [
                  "芝生広場の収容力不足を指摘しているわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Charter buses frequently arrive thirty minutes behind schedule.",
              "explain": "Trap: Echoes 'charter buses' and 'thirty minutes', whereas she states buses begin dropping off guests at 4:30 P.M. without mentioning bus delays.",
              "jaExplain": "ひっかけ: バスの遅延の話ではなく、4時半に到着が始まると直後の30分間が非常に慌ただしくなるという警告です。",
              "explainMarks": [
                [
                  "'charter buses' and 'thirty minutes'",
                  "trap"
                ],
                [
                  "she states buses begin dropping off guests at 4:30 P.M",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バスの遅延の話ではなく",
                  "trap"
                ],
                [
                  "4時半に到着が始まると直後の30分間が非常に慌ただしくなるという警告です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Staff must work efficiently because the pre-dinner window will feel very rushed.",
              "explain": "Correct: Her remark warns crew members not to underestimate how quickly the thirty-minute pre-dinner window will fly by once charter buses begin dropping off two hundred VIP guests at 4:30 P.M.",
              "jaExplain": "正解: 4時半にVIP客200人が到着すると30分間があっという間に過ぎるため、スタッフが手際よく動く必要があることを暗に促す発言です。",
              "explainMarks": [
                [
                  "Her remark warns crew members not to underestimate how quickly the thirty-minute pre-dinner window will fly by once charter buses begin dropping off two hundred VIP guests at 4:30 P.M",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4時半にVIP客200人が到着すると30分間があっという間に過ぎるため",
                  "answer"
                ],
                [
                  "スタッフが手際よく動く必要があることを暗に促す発言です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.implied-intention-quote",
          "evidenceTurn": 3
        }
      ]
    },
    {
      "id": "f03-p4-10",
      "part": 4,
      "range": [
        98,
        100
      ],
      "audioSrc": "audio/toeic/mock03/f03-p4-10.mp3",
      "accents": [
        "US"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.announcement",
      "leadIn": "Questions 98 through 100 refer to the following store announcement and coupon.",
      "turns": [
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Good afternoon, Juniper Kitchen Supply shoppers, and thank you for joining our Anniversary Tasting Weekend.",
          "start": 5.79,
          "end": 12.22
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Because our second-floor espresso bar is undergoing a brief water-filter replacement, complimentary iced tea and lemon biscuits are being served beside the front escalators instead.",
          "start": 12.5,
          "end": 23.54
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "As a special bonus today, please check the Anniversary Savings Card handed out at the main doors.",
          "start": 23.82,
          "end": 29.63
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "We just doubled the discount on the category currently listed at fifteen percent off, so cashiers will apply thirty percent off those items at checkout.",
          "start": 29.91,
          "end": 38.24
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Finally, chef Marco Bellini starts his twenty-minute knife-sharpening clinic in Aisle Six at three o'clock sharp.",
          "start": 38.52,
          "end": 45.14
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 4 GRAPHIC · ANNIVERSARY SAVINGS CARD",
        "title": "Juniper Kitchen Supply · Anniversary Weekend Coupon",
        "subtitle": "Valid Saturday & Sunday · Present Code at Any Register",
        "lines": [
          "10% OFF Cast-Iron Dutch Ovens (Code: IRON10)",
          "15% OFF Stainless-Steel Cookware Sets (Code: STEEL15)",
          "20% OFF Ceramic Mixing Bowls (Code: BOWL20)",
          "25% OFF Chef Knives & Cutting Boards (Code: BLADE25)"
        ],
        "highlightLine": 1,
        "footnote": "Excludes clearance racks and gift card purchases.",
        "bridgeNote": "The announcer states that the store doubled the discount on 'the category currently listed at fifteen percent off', raising it to 30% off at checkout. On the Anniversary Savings Card, 15% OFF corresponds to Stainless-Steel Cookware Sets (Code: STEEL15), which is never spoken aloud.",
        "jaBridgeNote": "店内放送で「現在15%オフと記載されたカテゴリーの割引率を2倍(30%オフ)に引き上げた」と案内。クーポン上で15%オフに該当するのは音声未発話の Stainless-Steel Cookware Sets です。"
      },
      "questions": [
        {
          "id": "f03-q98",
          "family": "f03-p4-10-espresso-bar-filter-change",
          "number": 98,
          "prompt": "Why are complimentary refreshments being offered near the front escalators?",
          "skill": "Service Relocation Cause",
          "evidence": "Because our second-floor espresso bar is undergoing a brief water-filter replacement",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "The upstairs espresso counter is temporarily closed for filter maintenance.",
              "explain": "Correct: Paraphrases 'Because our second-floor espresso bar is undergoing a brief water-filter replacement', prompting iced tea and lemon biscuits beside the front escalators.",
              "jaExplain": "正解: 2階のエスプレッソバーが浄水フィルター交換作業中のため、代わりに正面エスカレーター横で無料のアイスティーとビスケットを提供しています。",
              "explainMarks": [
                [
                  "'Because our second-floor espresso bar is undergoing a brief water-filter replacement'",
                  "answer"
                ],
                [
                  "prompting iced tea and lemon biscuits beside the front escalators",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2階のエスプレッソバーが浄水フィルター交換作業中のため",
                  "answer"
                ],
                [
                  "代わりに正面エスカレーター横で無料のアイスティーとビスケットを提供しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Chef Marco Bellini is preparing lemon desserts in Aisle Six.",
              "explain": "Trap: Mixes 'lemon biscuits' with Chef Marco Bellini, who is actually leading a knife-sharpening clinic in Aisle Six.",
              "jaExplain": "ひっかけ: レモンビスケットとマルコ・ベリーニ氏を混同した誤答。同氏が6番通路で行うのは包丁研ぎの実演です。",
              "explainMarks": [
                [
                  "Mixes 'lemon biscuits' with Chef Marco Bellini",
                  "trap"
                ],
                [
                  "who is actually leading a knife-sharpening clinic in Aisle Six",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レモンビスケットとマルコ・ベリーニ氏を混同した誤答",
                  "trap"
                ],
                [
                  "同氏が6番通路で行うのは包丁研ぎの実演です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Clearance cookware displays have crowded the second-floor café.",
              "explain": "Trap: Pulls 'clearance' from the coupon footnote; the espresso bar is closed strictly for a water-filter change.",
              "jaExplain": "ひっかけ: クリアランスはクーポン脚注の語であり、2階エスプレッソバー休止の原因はフィルター交換です。",
              "explainMarks": [
                [
                  "Pulls 'clearance' from the coupon footnote",
                  "trap"
                ],
                [
                  "the espresso bar is closed strictly for a water-filter change",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クリアランスはクーポン脚注の語であり",
                  "trap"
                ],
                [
                  "2階エスプレッソバー休止の原因はフィルター交換です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Store staff ran out of Anniversary Savings Cards at the main doors.",
              "explain": "Trap: Echoes 'Anniversary Savings Card' and 'main doors', with no shortage of coupons mentioned.",
              "jaExplain": "ひっかけ: 記念割引カードは正面入口で配布されていると案内されただけで、在庫切れの事実は一切触れられていません。",
              "explainMarks": [
                [
                  "'Anniversary Savings Card' and 'main doors'",
                  "trap"
                ],
                [
                  "with no shortage of coupons mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在庫切れの事実は一切触れられていません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f03-q99",
          "family": "f03-p4-10-coupon-cookware-doubled",
          "number": 99,
          "prompt": "Look at the graphic. Which product category now qualifies for a 30 percent discount today?",
          "skill": "Graphic Percentage-Doubling Mapping (Coupon)",
          "evidence": "doubled the discount on the category currently listed at fifteen percent off, so cashiers will apply thirty percent off those items",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Cast-Iron Dutch Ovens",
              "explain": "Wrong: Cast-Iron Dutch Ovens are listed at 10% OFF (IRON10), not 15% OFF.",
              "jaExplain": "誤り: 鋳鉄ダッチオーブンは10%オフ(IRON10)であり、15%オフのカテゴリーではありません。",
              "explainMarks": [
                [
                  "Cast-Iron Dutch Ovens are listed at 10% OFF",
                  "trap"
                ],
                [
                  "not 15% OFF",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "鋳鉄ダッチオーブンは10%オフ(IRON10)であり",
                  "trap"
                ],
                [
                  "15%オフのカテゴリーではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Stainless-Steel Cookware Sets",
              "explain": "Correct: On the coupon, Stainless-Steel Cookware Sets (Code: STEEL15) is the sole category printed at 15% OFF, which has been doubled to 30% OFF today (never spoken aloud).",
              "jaExplain": "正解: クーポン上で15%オフと記載されているのは Stainless-Steel Cookware Sets (STEEL15)のみで、本日2倍の30%オフが適用されます(音声未発話)。",
              "explainMarks": [
                [
                  "On the coupon",
                  "answer"
                ],
                [
                  "Stainless-Steel Cookware Sets (Code: STEEL15) is the sole category printed at 15% OFF",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "本日2倍の30%オフが適用されます(音声未発話)",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Ceramic Mixing Bowls",
              "explain": "Wrong: Ceramic Mixing Bowls are printed at 20% OFF (BOWL20); 'twenty' in the audio refers to the twenty-minute clinic duration.",
              "jaExplain": "誤り: 陶器製ミキシングボウルは20%オフ(BOWL20)であり、倍増対象の15%枠ではありません。なお、音声の20という数字は講習の所要時間(20分)を指します。",
              "explainMarks": [
                [
                  "Ceramic Mixing Bowls are printed at 20% OFF",
                  "trap"
                ],
                [
                  "'twenty' in the audio refers to the twenty-minute clinic duration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "陶器製ミキシングボウルは20%オフ(BOWL20)であり",
                  "trap"
                ],
                [
                  "倍増対象の15%枠ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Chef Knives & Cutting Boards",
              "explain": "Trap: Printed at 25% OFF (BLADE25) and echoes the upcoming knife-sharpening clinic, whereas the doubled discount applies to the 15% category.",
              "jaExplain": "ひっかけ: 包丁研ぎ実演からの連想を誘う誤答。包丁・まな板は25%オフであり、倍増対象の15%オフ枠ではありません。",
              "explainMarks": [
                [
                  "Printed at 25% OFF (BLADE25) and echoes the upcoming knife-sharpening clinic",
                  "trap"
                ],
                [
                  "the doubled discount applies to the 15% category",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "包丁研ぎ実演からの連想を誘う誤答",
                  "trap"
                ],
                [
                  "包丁・まな板は25%オフであり",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.graphic-crossref",
          "evidenceTurn": 3
        },
        {
          "id": "f03-q100",
          "family": "f03-p4-10-aisle-six-knife-clinic",
          "number": 100,
          "prompt": "What will take place in Aisle Six at three o'clock?",
          "skill": "Closing In-Store Event Detail",
          "evidence": "chef Marco Bellini starts his twenty-minute knife-sharpening clinic in Aisle Six at three o'clock sharp",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A tasting session featuring iced tea and pastries",
              "explain": "Trap: Echoes 'Tasting Weekend', 'iced tea', and 'lemon biscuits', which are being served beside the front escalators rather than in Aisle Six.",
              "jaExplain": "ひっかけ: アイスティーとビスケットは正面エスカレーター横での提供であり、6番通路の3時のイベントではありません。",
              "explainMarks": [
                [
                  "'Tasting Weekend'",
                  "trap"
                ],
                [
                  "'iced tea'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正面エスカレーター横での提供であり",
                  "trap"
                ],
                [
                  "6番通路の3時のイベントではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A demonstration of cast-iron cookware maintenance",
              "explain": "Trap: Pulls 'Cast-Iron' from the printed coupon; Chef Bellini's session focuses on knife sharpening rather than cookware care.",
              "jaExplain": "ひっかけ: 鋳鉄鍋はクーポン記載の商品名であり、3時からの実演テーマは包丁研ぎです。",
              "explainMarks": [
                [
                  "Pulls 'Cast-Iron' from the printed coupon",
                  "trap"
                ],
                [
                  "Chef Bellini's session focuses on knife sharpening",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "鋳鉄鍋はクーポン記載の商品名であり",
                  "trap"
                ],
                [
                  "3時からの実演テーマは包丁研ぎです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A twenty-minute workshop on sharpening kitchen knives",
              "explain": "Correct: Paraphrases 'chef Marco Bellini starts his twenty-minute knife-sharpening clinic in Aisle Six at three o'clock sharp'.",
              "jaExplain": "正解: 6番通路で3時ちょうどからマルコ・ベリーニ氏による20分間の包丁研ぎ講習会が始まる案内と一致します。",
              "explainMarks": [
                [
                  "'chef Marco Bellini starts his twenty-minute knife-sharpening clinic in Aisle Six at three o'clock sharp'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6番通路で3時ちょうどからマルコ・ベリーニ氏による20分間の包丁研ぎ講習会が始まる案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A clearance sale on ceramic mixing bowls",
              "explain": "Trap: Combines 'clearance' and 'ceramic mixing bowls' from the printed coupon, neither of which is the Aisle Six event.",
              "jaExplain": "ひっかけ: クーポン記載のクリアランスとボウルを組み合わせた誤答で、6番通路での催しは包丁研ぎ講習です。",
              "explainMarks": [
                [
                  "'clearance' and 'ceramic mixing bowls' from the printed coupon",
                  "trap"
                ],
                [
                  "neither of which is the Aisle Six event",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6番通路での催しは包丁研ぎ講習です",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.speaker-next-sequence",
          "evidenceTurn": 4
        }
      ]
    }
  ]
}

export default MOCK_FORM_03_LISTENING
