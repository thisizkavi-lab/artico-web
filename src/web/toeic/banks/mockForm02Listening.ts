// Verified Artico TOEIC Form 02 Listening bank (Q1-Q100). Zero em dashes.
import type { ToeicMockListeningSection } from '../mocks/index.ts'

export const MOCK_FORM_02_LISTENING: ToeicMockListeningSection = {
  "part1": [
    {
      "id": "f02-p1-q01",
      "part": 1,
      "family": "f02-p1-01-bookstore-reading-counter",
      "number": 1,
      "audioSrc": "audio/toeic/mock02/f02-p1-q01.mp3",
      "accents": [
        "US"
      ],
      "voiceKey": "US-M",
      "skill": "Direct Action vs. Foreground Object Distractor",
      "evidence": "Single woman standing behind a dark bookstore counter holding an open book in both hands and looking down at its pages",
      "correctKey": "B",
      "remedialLessonId": "l1-photo-aspect",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f02-01.jpg",
        "alt": "A woman in dark clothing standing behind a dark wooden bookstore counter holding and reading an open paperback book with both hands, with an open metallic laptop, a pen cup, and a telephone on the counter in front of her and tall wooden bookshelves packed with books behind her.",
        "sceneType": "1-Person Bookstore Action",
        "jaSceneType": "1人物の書店シーン",
        "focusChecklist": [
          "Primary action: She is standing behind the counter looking down at an open book held in both hands.",
          "Foreground trap: An open laptop sits on the counter, yet her hands are holding the book rather than touching the keyboard.",
          "People count: Only 1 person is visible; no customer is standing in front of the counter."
        ],
        "jaFocusChecklist": [
          "主動作: カウンターの奥に立ち、両手で開いた本を見下ろして読んでいます。",
          "手前の物トラップ: カウンターに開いたノートPCがありますが、手は本を持っておりキーボードには触れていません。",
          "人物数: 写っているのは女性1人だけ。客に本を手渡す場面ではありません。"
        ]
      },
      "options": [
        {
          "key": "A",
          "text": "A woman is typing on a laptop behind a counter.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: An open laptop rests on the counter in front of her, but both of her hands are raised holding an open paperback book.",
          "jaExplain": "誤り: 手前のカウンターに開いたノートPCが見えますが、両手は開いた本を持っており、タイピングはしていません。",
          "explainMarks": [
            [
              "An open laptop rests on the counter in front of her",
              "cue"
            ],
            [
              "both of her hands are raised holding an open paperback book",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "手前のカウンターに開いたノートPCが見えますが",
              "cue"
            ],
            [
              "タイピングはしていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A woman is looking down at an open book behind a counter.",
          "aspectTag": "Key · Direct Action",
          "jaAspectTag": "正解 · 焦点動作",
          "explain": "Correct: Directly describes her standing behind the dark store counter holding an open book in both hands and reading it.",
          "jaExplain": "正解: カウンターの奥に立ち、両手で持った開いた本を見下ろしている様子と完全に一致します。",
          "explainMarks": [
            [
              "Directly describes her standing behind the dark store counter holding an open book in both hands and reading it",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "カウンターの奥に立ち",
              "answer"
            ],
            [
              "両手で持った開いた本を見下ろしている様子と完全に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A store clerk is handing a publication to a customer.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: No customer appears anywhere in the photograph; the woman is reading alone behind the counter.",
          "jaExplain": "誤り: 客の姿は一切写っておらず、女性が1人で本を読んでいます。publication（出版物）という上位語に惑わされないように注意。",
          "explainMarks": [
            [
              "No customer appears anywhere in the photograph",
              "trap"
            ],
            [
              "the woman is reading alone behind the counter",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "客の姿は一切写っておらず",
              "cue"
            ],
            [
              "女性が1人で本を読んでいます",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Books are being removed from wooden wall shelves.",
          "aspectTag": "Passive Progressive Trap",
          "jaAspectTag": "受け身進行形のひっかけ",
          "explain": "Wrong: Nobody is touching or pulling books off the floor-to-ceiling bookshelves behind her.",
          "jaExplain": "誤り: 背後の本棚から今まさに本を取り出している人物はいないため、進行受動態 are being removed は誤りです。",
          "explainMarks": [
            [
              "Nobody is touching or pulling books off the floor-to-ceiling bookshelves behind her",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "背後の本棚から今まさに本を取り出している人物はいないため",
              "cue"
            ],
            [
              "進行受動態 are being removed は誤りです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.1person-posture-gaze",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Seeing an open laptop in front of a store clerk tempts listeners to pick \"typing on a laptop\", ignoring her actual hand position holding an open book.",
      "jaL1Trap": "手前にノートPCが見えても、両手が本を持っているかキーボードに触れているかを厳密に区別する必要があります。また不在人物 (customer) の選択肢は即除外します。",
      "l1TrapMarks": [
        [
          "Seeing an open laptop in front of a store clerk tempts listeners to pick \"typing on a laptop\"",
          "cue"
        ],
        [
          "ignoring her actual hand position holding an open book",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "手前にノートPCが見えても",
          "cue"
        ],
        [
          "両手が本を持っているかキーボードに触れているかを厳密に区別する必要があります",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-p1-q02",
      "part": 1,
      "family": "f02-p1-02-carpenter-measuring-plank",
      "number": 2,
      "audioSrc": "audio/toeic/mock02/f02-p1-q02.mp3",
      "accents": [
        "UK"
      ],
      "voiceKey": "UK-F",
      "skill": "Exact Tool in Hand vs. Idle Workshop Tool Trap",
      "evidence": "Female carpenter leaning over a wooden workbench holding a clear ruler flat against a narrow wooden board with an orange pencil",
      "correctKey": "D",
      "remedialLessonId": "l1-photo-aspect",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f02-02.jpg",
        "alt": "A female carpenter in a long-sleeved plaid shirt and jeans leaning over a rustic wooden workbench, pressing a clear ruler flat against a narrow wooden plank while holding a wooden pencil to mark it, with an unused hand saw, a metal square, and wood shavings nearby.",
        "sceneType": "1-Person Workshop Action",
        "jaSceneType": "1人物の工房作業",
        "focusChecklist": [
          "Tool in use: She holds a clear ruler flat against a wooden plank and grips a pencil to measure and mark it.",
          "Idle tool trap: A hand saw rests unused at top left, so \"sawing wood\" is an associated-object trap.",
          "Gear check: No safety goggles, hard hat, or gloves are worn, and nobody is sweeping the wood shavings."
        ],
        "jaFocusChecklist": [
          "使用中の道具: 透明な定規を木の板に当て、鉛筆で採寸・印付けをしています。",
          "放置道具の罠: 左上にのこぎりが置かれていますが、今は使っていないため sawing は誤答です。",
          "装備と周囲: 保護メガネや手袋は未着用で、削りくずを掃いている人もいません。"
        ]
      },
      "options": [
        {
          "key": "A",
          "text": "A worker is sawing a piece of wood on a bench.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Although an unused hand saw rests in the upper-left corner, she is measuring with a ruler and pencil rather than sawing.",
          "jaExplain": "誤り: 左上に使われていないのこぎりが置かれているため連想しやすい罠ですが、手に持っているのは定規と鉛筆で、木を切ってはいません。",
          "explainMarks": [
            [
              "an unused hand saw rests in the upper-left corner",
              "cue"
            ],
            [
              "she is measuring with a ruler and pencil rather than sawing",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "左上に使われていないのこぎりが置かれているため連想しやすい罠ですが",
              "trap"
            ],
            [
              "手に持っているのは定規と鉛筆で",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A carpenter is wearing safety goggles in a workshop.",
          "aspectTag": "Object Fabrication Trap",
          "jaAspectTag": "写っていない物のひっかけ",
          "explain": "Wrong: She is not wearing safety goggles, a helmet, or protective work gloves.",
          "jaExplain": "誤り: 保護メガネや手袋などの防護具は一切身につけていません。",
          "explainMarks": [
            [
              "She is not wearing safety goggles",
              "trap"
            ],
            [
              "protective work gloves",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "保護メガネや手袋などの防護具は一切身につけていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Sawdust is being swept off a wooden workbench.",
          "aspectTag": "Passive Progressive Trap",
          "jaAspectTag": "受け身進行形のひっかけ",
          "explain": "Wrong: Wood shavings lie untouched across the workbench surface; no one is sweeping them away.",
          "jaExplain": "誤り: 作業台の上に木の削りくずは散らばっていますが、掃き掃除をしている動作はないため is being swept は不正解です。",
          "explainMarks": [
            [
              "Wood shavings lie untouched across the workbench surface",
              "cue"
            ],
            [
              "no one is sweeping them away",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "作業台の上に木の削りくずは散らばっていますが",
              "cue"
            ],
            [
              "掃き掃除をしている動作はないため is being swept は不正解です",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A woman is measuring a wooden board with a ruler.",
          "aspectTag": "Key · Focused Action",
          "jaAspectTag": "正解 · 焦点動作",
          "explain": "Correct: Accurately describes her leaning over the workbench pressing a clear ruler along the narrow wooden board.",
          "jaExplain": "正解: 作業台に身を乗り出し、細い木の板に定規を当てて長さを測っている動作と正確に一致します。",
          "explainMarks": [
            [
              "Accurately describes her leaning over the workbench pressing a clear ruler along the narrow wooden board",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "作業台に身を乗り出し",
              "answer"
            ],
            [
              "細い木の板に定規を当てて長さを測っている動作と正確に一致します",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p1.1person-active-action",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Idle workshop tools (a hand saw at upper left) trigger associated-object distractors; verify which tool is physically gripped in her hands.",
      "jaL1Trap": "背景に置かれただけの道具 (のこぎり) に反応させ、実際に手に持って使っている道具 (定規と鉛筆) との違いを突く定番トラップです。",
      "jaL1TrapMarks": [
        [
          "背景に置かれただけの道具 (のこぎり) に反応させ",
          "cue"
        ],
        [
          "実際に手に持って使っている道具 (定規と鉛筆) との違いを突く定番トラップです",
          "cue"
        ]
      ],
      "l1TrapMarks": [
        [
          "Idle workshop tools (a hand saw at upper left) trigger associated-object distractors",
          "cue"
        ],
        [
          "verify which tool is physically gripped in her hands",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-p1-q03",
      "part": 1,
      "family": "f02-p1-03-two-women-laptops-window",
      "number": 3,
      "audioSrc": "audio/toeic/mock02/f02-p1-q03.mp3",
      "accents": [
        "CA"
      ],
      "voiceKey": "CA-F",
      "skill": "Spatial Positioning & Facing Orientation",
      "evidence": "Two women seated opposite each other in matching teal armchairs across a small round white table by tall windows",
      "correctKey": "A",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f02-03.jpg",
        "alt": "Two women seated facing each other in matching light-colored cushioned swivel armchairs across a small round white table in front of floor-to-ceiling office windows overlooking city buildings, both typing on open laptops placed opposite each other.",
        "sceneType": "2-Person Office Scene",
        "jaSceneType": "2人物のオフィス情景",
        "focusChecklist": [
          "Posture and layout: Both women are seated facing each other in matching swivel armchairs across a small round white table.",
          "Hands and gaze: Both look down and type on their own open laptops; they are not shaking hands.",
          "Tabletop check: Only two computers sit on the small round table; there are no beverages or cups."
        ],
        "jaFocusChecklist": [
          "姿勢と配置: 2人の女性が丸い白いテーブルを挟んで向かい合わせに座っています（立ってはいない）。",
          "手元と視線: 2人とも下を向いてそれぞれのPCを打っており、握手や立ち話ではありません。",
          "机上の確認: テーブルの上にあるのは2台のPCのみで、飲み物やカップは置かれていません。"
        ]
      },
      "options": [
        {
          "key": "A",
          "text": "Two women are seated facing each other across a small table.",
          "aspectTag": "Key · Spatial Arrangement",
          "jaAspectTag": "正解 · 位置関係と姿勢",
          "explain": "Correct: Precisely captures both women sitting opposite one another in armchairs across the small round white table.",
          "jaExplain": "正解: 2人の女性が小さな丸テーブルを挟んで向かい合って座っている配置・姿勢と完全に一致します。",
          "explainMarks": [
            [
              "Precisely captures both women sitting opposite one another in armchairs across the small round white table",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "2人の女性が小さな丸テーブルを挟んで向かい合って座っている配置・姿勢と完全に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Two colleagues are standing next to tall office windows.",
          "aspectTag": "Posture Distortion",
          "jaAspectTag": "姿勢の事実違い",
          "explain": "Wrong: Although floor-to-ceiling office windows rise behind them, both women are seated in swivel armchairs rather than standing.",
          "jaExplain": "誤り: 背後に床から天井までの大きな窓はありますが、2人とも椅子に座っており立ってはいません。",
          "explainMarks": [
            [
              "floor-to-ceiling office windows rise behind them",
              "cue"
            ],
            [
              "both women are seated in swivel armchairs rather than standing",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "背後に床から天井までの大きな窓はありますが",
              "cue"
            ],
            [
              "2人とも椅子に座っており立ってはいません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The women are shaking hands across a round table.",
          "aspectTag": "Wrong Action Trap",
          "jaAspectTag": "動作の事実違い",
          "explain": "Wrong: Both women have their fingers on laptop keyboards and their eyes directed down at their screens.",
          "jaExplain": "誤り: 2人とも手はキーボードの上にあり、視線も画面に向けているため握手はしていません。",
          "explainMarks": [
            [
              "Both women have their fingers on laptop keyboards and their eyes directed down at their screens",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "2人とも手はキーボードの上にあり",
              "cue"
            ],
            [
              "視線も画面に向けているため握手はしていません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Beverages have been placed beside the computers on the table.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Only the two open laptops occupy the small white tabletop; there are no cups, glasses, or bottles.",
          "jaExplain": "誤り: テーブル上には2台のPCしか置かれておらず、飲み物(beverages)やカップ類は一切ありません。",
          "explainMarks": [
            [
              "Only the two open laptops occupy the small white tabletop",
              "cue"
            ],
            [
              "there are no cups",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "テーブル上には2台のPCしか置かれておらず",
              "cue"
            ],
            [
              "飲み物(beverages)やカップ類は一切ありません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.group-shared-action",
      "distractorEngine": "trap.p1.partial-truth-swap",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Japanese \"-te iru\" can mask seated vs. standing posture checks; always verify posture (\"seated\") and tabletop contents (\"no beverages\") in B&W.",
      "jaL1Trap": "「窓の近くにいる」という背景だけ一致させて姿勢 (standing vs. seated) をすり替える部分一致トラップに注意が必要です。",
      "l1TrapMarks": [
        [
          "Japanese \"-te iru\" can mask seated vs",
          "cue"
        ],
        [
          "always verify posture (\"seated\") and tabletop contents (\"no beverages\") in B&W",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "「窓の近くにいる」という背景だけ一致させて姿勢 (standing vs. seated) をすり替える部分一致トラップに注意が必要です",
          "trap"
        ]
      ]
    },
    {
      "id": "f02-p1-q04",
      "part": 1,
      "family": "f02-p1-04-pedestrians-city-crosswalk",
      "number": 4,
      "audioSrc": "audio/toeic/mock02/f02-p1-q04.mp3",
      "accents": [
        "AU"
      ],
      "voiceKey": "AU-F",
      "skill": "Outdoor Group Action & Stationary Vehicle Contrast",
      "evidence": "Several pedestrians walking across painted white crosswalk stripes beneath an illuminated walk signal while cars sit parked along the curb",
      "correctKey": "C",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f02-04.jpg",
        "alt": "Several pedestrians walking across a painted white city crosswalk toward the foreground beneath an illuminated white walk signal mounted on a metal pole at right, with passenger cars parked along the left curb, a stone building on the right, and leafy trees overhanging the left sidewalk.",
        "sceneType": "Outdoor Street Crowd",
        "jaSceneType": "屋外・横断歩道の歩行者",
        "focusChecklist": [
          "Main action: Several pedestrians are crossing the street on foot over white crosswalk stripes beneath a lit walk signal.",
          "Vehicle state: The cars visible behind the pedestrians are parked along the left curb, NOT driving through the crosswalk.",
          "Weather and gear: The pavement is dry; nobody is riding a bicycle or carrying an umbrella."
        ],
        "jaFocusChecklist": [
          "主動作: 複数の歩行者が点灯中の歩行者信号の下、白い横断歩道を歩いて渡っています。",
          "車の状態: 後方の車は左側の縁石沿いに駐車中であり、横断歩道を走行しているわけではありません。",
          "天候と持ち物: 路面は乾いており、傘をさした人や自転車に乗った人は写っていません。"
        ]
      },
      "options": [
        {
          "key": "A",
          "text": "People are carrying open umbrellas in the rain.",
          "aspectTag": "Weather Fabrication Trap",
          "jaAspectTag": "天候・持ち物の事実違い",
          "explain": "Wrong: The street and sidewalk are dry, and none of the pedestrians are holding umbrellas.",
          "jaExplain": "誤り: 路面は乾いており、傘を差している歩行者は1人も写っていません。",
          "explainMarks": [
            [
              "The street and sidewalk are dry",
              "cue"
            ],
            [
              "none of the pedestrians are holding umbrellas",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "路面は乾いており",
              "cue"
            ],
            [
              "傘を差している歩行者は1人も写っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Cyclists are riding bicycles across a busy intersection.",
          "aspectTag": "Wrong Action Trap",
          "jaAspectTag": "動作・対象の事実違い",
          "explain": "Wrong: Every person crossing the painted stripes is walking on foot; no bicycles appear in the scene.",
          "jaExplain": "誤り: 横断しているのは全員徒歩の歩行者で、自転車やサイクリストは写っていません。",
          "explainMarks": [
            [
              "Every person crossing the painted stripes is walking on foot",
              "cue"
            ],
            [
              "no bicycles appear in the scene",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "横断しているのは全員徒歩の歩行者で",
              "cue"
            ],
            [
              "自転車やサイクリストは写っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Several pedestrians are crossing a street at a crosswalk.",
          "aspectTag": "Key · Group Street Action",
          "jaAspectTag": "正解 · 複数人の屋外動作",
          "explain": "Correct: Accurately describes the group of pedestrians walking across the painted white crosswalk beneath the illuminated walk signal.",
          "jaExplain": "正解: 点灯した歩行者信号の下、複数の歩行者が白い横断歩道を渡っている光景と正確に一致します。",
          "explainMarks": [
            [
              "Accurately describes the group of pedestrians walking across the painted white crosswalk beneath the illuminated walk signal",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "点灯した歩行者信号の下",
              "answer"
            ],
            [
              "複数の歩行者が白い横断歩道を渡っている光景と正確に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Cars are driving through a crowded crosswalk.",
          "aspectTag": "Action vs. State Trap",
          "jaAspectTag": "動作と静止の混同",
          "explain": "Wrong: The cars visible behind the pedestrians are parked stationary along the left curb rather than driving through the crosswalk.",
          "jaExplain": "誤り: 後方に見える車は左側の縁石沿いに駐車して止まっており、横断歩道を走行中ではありません。",
          "explainMarks": [
            [
              "The cars visible behind the pedestrians are parked stationary along the left curb",
              "cue"
            ],
            [
              "rather than driving through the crosswalk",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "後方に見える車は左側の縁石沿いに駐車して止まっており",
              "cue"
            ],
            [
              "横断歩道を走行中ではありません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p1.vehicle-transit-loading",
      "distractorEngine": "trap.p1.action-phase-boundary",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Parked cars in the background look like traffic, tempting listeners into \"driving through a crosswalk\" instead of distinguishing stationary vs. moving.",
      "jaL1Trap": "背後の駐車車両を見て「車が走っている (driving)」と誤認させる静止vs動作の罠。人物の歩行動作との対比を正確に確認します。",
      "l1TrapMarks": [
        [
          "Parked cars in the background look like traffic",
          "cue"
        ],
        [
          "tempting listeners into \"driving through a crosswalk\" instead of distinguishing stationary vs",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "背後の駐車車両を見て「車が走っている (driving)」と誤認させる静止vs動作の罠",
          "trap"
        ],
        [
          "人物の歩行動作との対比を正確に確認します",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-p1-q05",
      "part": 1,
      "family": "f02-p1-05-empty-library-reading-room",
      "number": 5,
      "audioSrc": "audio/toeic/mock02/f02-p1-q05.mp3",
      "accents": [
        "US"
      ],
      "voiceKey": "US-F",
      "skill": "0-Person Library Scene & Hypernym Distractor Filtering",
      "evidence": "Empty wooden library reading room with rows of books lined up neatly along wooden wall bookcases and zero people",
      "correctKey": "D",
      "remedialLessonId": "l1-spatial-hypernyms",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f02-05.jpg",
        "alt": "An empty library reading room with wooden bookshelves stocked with rows of books along the left, far, and right walls, rectangular wooden reading tables with desk lamps and wooden chairs tucked neatly around them, wooden ceiling beams with hanging and recessed lights, and a wide archway leading to another book-lined room.",
        "sceneType": "0-Person Interior",
        "jaSceneType": "人物ゼロの室内情景",
        "focusChecklist": [
          "People count: Zero people appear anywhere in the reading room, immediately eliminating \"are being sorted\".",
          "Tabletop check: Only small desk lamps sit on the wooden reading tables; there are no desktop computers or laptops.",
          "Chair state: Wooden chairs sit upright on the floor tucked around the tables, not stacked upside down."
        ],
        "jaFocusChecklist": [
          "人物数: 閲覧室に人は1人もいないため、進行受動態 are being sorted は即除外します。",
          "机上の確認: 木製の机の上にあるのは読書灯のみで、デスクトップPCは置かれていません。",
          "椅子の状態: 椅子は机の周りに正しく床置きされており、机の上に逆さに積まれてはいません。"
        ]
      },
      "options": [
        {
          "key": "A",
          "text": "Publications are being sorted onto wooden library shelves.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: Zero people appear anywhere in the reading room or adjoining hallway, so passive progressive 'are being sorted' is impossible.",
          "jaExplain": "誤り: 人物が1人も写っていないため、進行受動態 are being sorted（今仕分けされている最中）は即除外。publications（出版物）という上位語を使った定番罠です。",
          "explainMarks": [
            [
              "Zero people appear anywhere in the reading room or adjoining hallway",
              "trap"
            ],
            [
              "passive progressive 'are being sorted' is impossible",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "人物が1人も写っていないため",
              "cue"
            ],
            [
              "publications（出版物）という上位語を使った定番罠です",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Desktop computers have been installed on the reading tables.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Only small desk lamps sit on the wooden reading tables; no computers or monitors are present.",
          "jaExplain": "誤り: 机の上にあるのは小さな読書灯のみで、デスクトップPCやモニターは設置されていません。",
          "explainMarks": [
            [
              "Only small desk lamps sit on the wooden reading tables",
              "cue"
            ],
            [
              "no computers or monitors are present",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "机の上にあるのは小さな読書灯のみで",
              "cue"
            ],
            [
              "デスクトップPCやモニターは設置されていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Wooden chairs have been stacked upside down on the tables.",
          "aspectTag": "Position & State Distortion",
          "jaAspectTag": "位置・状態の事実違い",
          "explain": "Wrong: Every wooden chair stands upright on the parquet floor neatly positioned beneath the reading tables.",
          "jaExplain": "誤り: 木製の椅子はテーブルの上に逆さまに積まれておらず、床の上に整然と配置されています。",
          "explainMarks": [
            [
              "Every wooden chair stands upright on the parquet floor neatly positioned beneath the reading tables",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "木製の椅子はテーブルの上に逆さまに積まれておらず",
              "cue"
            ],
            [
              "床の上に整然と配置されています",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Rows of books are lined up along wooden bookshelves.",
          "aspectTag": "Key · Static Arrangement",
          "jaAspectTag": "正解 · 静止状態の描写",
          "explain": "Correct: Accurately describes the static rows of books neatly filling the wooden bookcases along the left, center-left, and right walls.",
          "jaExplain": "正解: 左右および奥の木製本棚に本がずらりと並んでいる静止状態(are lined up)を正確に描写しています。",
          "explainMarks": [
            [
              "Accurately describes the static rows of books neatly filling the wooden bookcases along the left",
              "answer"
            ],
            [
              "right walls",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "左右および奥の木製本棚に本がずらりと並んでいる静止状態(are lined up)を正確に描写しています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p1.0person-indoor-passive-state",
      "distractorEngine": "trap.p1.being-vs-been",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Zero-person photos never match progressive passive (\"are being sorted\") because no human agent is present; only stative descriptions (\"are lined up\") fit.",
      "jaL1Trap": "無人写真では進行受動態 (are being + 過去分詞) は絶対に正解にならず、状態を表す are lined up が正解になります。",
      "l1TrapMarks": [
        [
          "Zero-person photos never match progressive passive (\"are being sorted\") because no human agent is present",
          "trap"
        ],
        [
          "only stative descriptions (\"are lined up\") fit",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "無人写真では進行受動態 (are being + 過去分詞) は絶対に正解にならず",
          "cue"
        ],
        [
          "状態を表す are lined up が正解になります",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-p1-q06",
      "part": 1,
      "family": "f02-p1-06-empty-cafe-patio-deck",
      "number": 6,
      "audioSrc": "audio/toeic/mock02/f02-p1-q06.mp3",
      "accents": [
        "UK"
      ],
      "voiceKey": "UK-M",
      "skill": "0-Person Outdoor Seating Hypernym & Quantifier Check",
      "evidence": "Empty wooden cafe patio deck with dark woven chairs and square wooden tables arranged beneath mostly open umbrellas and one closed umbrella",
      "correctKey": "A",
      "remedialLessonId": "l1-photo-aspect",
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f02-06.jpg",
        "alt": "An empty outdoor cafe wooden plank deck furnished with dark woven armchairs arranged around square wooden tables, with open light-colored patio umbrellas on the left and center, one folded closed umbrella on the right, and a wooden fence lined with bushes behind.",
        "sceneType": "0-Person Outdoor Patio",
        "jaSceneType": "人物ゼロの屋外テラス",
        "focusChecklist": [
          "People count: ZERO people on the patio deck, so reject \"are being opened\" immediately.",
          "Hypernym radar: Dark woven armchairs + wooden tables map to \"outdoor seating\" arranged on a wooden deck.",
          "Umbrella state: Several umbrellas on the left and center are open, while only one on the right is folded closed (\"all closed\" = false)."
        ],
        "jaFocusChecklist": [
          "人物数: テラスには完全に0人。are being opened のような進行受動態は即除外します。",
          "上位語レーダー: 複数の椅子とテーブルのまとまりが outdoor seating（屋外座席）と言い換えられます。",
          "パラソルの状態: 左・中央のパラソルは開いており、右側1本だけ閉じています（「すべて閉じている」は誤り）。"
        ]
      },
      "options": [
        {
          "key": "A",
          "text": "Outdoor seating has been arranged on a wooden deck.",
          "aspectTag": "Key · Stative Passive + Hypernym",
          "jaAspectTag": "正解 · 完了受動態＋上位語",
          "explain": "Correct: Uses the hypernym 'outdoor seating' and present perfect passive 'has been arranged' to describe the empty woven chairs and tables on the plank deck.",
          "jaExplain": "正解: 椅子とテーブルを上位語 outdoor seating でまとめ、完了受動態 has been arranged で無人デッキの配置済み状態を正確に表現しています。",
          "explainMarks": [
            [
              "Uses the hypernym 'outdoor seating' and present perfect passive 'has been arranged' to describe the empty woven chairs and tables on the plank deck",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "椅子とテーブルを上位語 outdoor seating でまとめ",
              "answer"
            ],
            [
              "完了受動態 has been arranged で無人デッキの配置済み状態を正確に表現しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Patio umbrellas are being opened above the tables.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: No people appear on the patio deck, so nobody is actively opening umbrellas right now.",
          "jaExplain": "誤り: 人物が1人もいないため、今まさにパラソルを開いている動作(are being opened)は成立しません。",
          "explainMarks": [
            [
              "No people appear on the patio deck",
              "trap"
            ],
            [
              "nobody is actively opening umbrellas right now",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "人物が1人もいないため",
              "cue"
            ],
            [
              "今まさにパラソルを開いている動作(are being opened)は成立しません",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "All of the umbrellas on the patio have been folded closed.",
          "aspectTag": "Quantifier Distortion",
          "jaAspectTag": "数量・状態の一部違い",
          "explain": "Wrong: Only the single umbrella on the right is folded shut; the umbrellas on the left and center are spread wide open.",
          "jaExplain": "誤り: 右側の1本は閉じていますが、左と中央のパラソルは開いているため「すべて閉じている(All)」は事実に反します。",
          "explainMarks": [
            [
              "Only the single umbrella on the right is folded shut",
              "cue"
            ],
            [
              "the umbrellas on the left and center are spread wide open",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "右側の1本は閉じていますが",
              "cue"
            ],
            [
              "左と中央のパラソルは開いているため「すべて閉じている(All)」は事実に反します",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Meals and drinks have been served at the outdoor tables.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: The square wooden tabletops are completely empty with no food, plates, or drinks.",
          "jaExplain": "誤り: テーブルの上には料理や飲み物、皿などは一切置かれていません。",
          "explainMarks": [
            [
              "The square wooden tabletops are completely empty with no food",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "テーブルの上には料理や飲み物",
              "cue"
            ],
            [
              "皿などは一切置かれていません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p1.hypernym-umbrella",
      "distractorEngine": "trap.p1.being-vs-been",
      "l1TrapId": "l1.uncountable-business-nouns",
      "l1Trap": "\"Outdoor seating\" is an uncountable hypernym grouping chairs and tables together; pair it with present perfect passive (\"has been arranged\") on 0-person scenes.",
      "jaL1Trap": "seating は椅子やテーブルをまとめる不可算の上位語です。無人写真なので進行受動態 (are being opened) を除外し、完了受動態 has been arranged を選びます。",
      "l1TrapMarks": [
        [
          "\"Outdoor seating\" is an uncountable hypernym grouping chairs and tables together",
          "cue"
        ],
        [
          "pair it with present perfect passive (\"has been arranged\") on 0-person scenes",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "seating は椅子やテーブルをまとめる不可算の上位語です",
          "trap"
        ],
        [
          "無人写真なので進行受動態 (are being opened) を除外し",
          "cue"
        ]
      ]
    }
  ],
  "part2": [
    {
      "id": "f02-q7",
      "part": 2,
      "family": "f02-p2-07-who-stipend-approval",
      "number": 7,
      "audioSrc": "audio/toeic/mock02/f02-p2-q07.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Who signed off on the travel stipend for the new graduate trainees?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.who.direct",
      "evidence": "The regional payroll director approved it yesterday.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "The sign outside the training wing fell down.",
          "trapTag": "Word Echo (sign/training)",
          "explain": "Trap: Echoes 'signed' with 'sign' and 'trainees' with 'training' to talk about a physical sign instead of naming who approved the stipend.",
          "jaExplain": "罠: signed と sign、trainees と training を反復して看板の話題にずらしており、Who に対する人物回答になっていません。",
          "explainMarks": [
            [
              "Echoes 'signed' with 'sign' and 'trainees' with 'training' to talk about a physical sign",
              "trap"
            ],
            [
              "instead of naming who approved the stipend",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "signed と sign",
              "cue"
            ],
            [
              "trainees と training を反復して看板の話題にずらしており",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The regional payroll director approved it yesterday.",
          "trapTag": "Key · Direct Role & Paraphrase",
          "explain": "Correct: Directly answers 'Who' by naming the responsible title ('regional payroll director') and paraphrases 'signed off on' as 'approved'.",
          "jaExplain": "正解: Who に対して責任者（地域給与部長）を明示し、signed off on を approved と言い換えて自然に回答しています。",
          "explainMarks": [
            [
              "Directly answers 'Who' by naming the responsible title ('regional payroll director') and paraphrases 'signed off on' as 'approved'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Who に対して責任者（地域給与部長）を明示し",
              "answer"
            ],
            [
              "signed off on を approved と言い換えて自然に回答しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "By direct bank transfer every Friday.",
          "trapTag": "WH-Mismatch (How/When)",
          "explain": "Trap: Answers payment method and frequency ('How/When') rather than identifying the person who authorized the stipend.",
          "jaExplain": "罠: 支給方法や時期（How/When）を答えており、承認した人物を尋ねる Who 疑問文と噛み合いません。",
          "explainMarks": [
            [
              "Answers payment method and frequency ('How/When')",
              "cue"
            ],
            [
              "rather than identifying the person who authorized the stipend",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "支給方法や時期（How/When）を答えており",
              "cue"
            ],
            [
              "承認した人物を尋ねる Who 疑問文と噛み合いません",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.word-echo"
    },
    {
      "id": "f02-q8",
      "part": 2,
      "family": "f02-p2-08-where-adapter-cables",
      "number": 8,
      "audioSrc": "audio/toeic/mock02/f02-p2-q08.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "CA-M",
      "promptText": "Where are the spare microphone adapters kept for Boardroom C?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.where.direct",
      "evidence": "Inside the locked cabinet right behind the lectern.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Inside the locked cabinet right behind the lectern.",
          "trapTag": "Key · Direct Location",
          "explain": "Correct: Supplies a precise storage location ('Inside the locked cabinet right behind the lectern') that directly answers 'Where'.",
          "jaExplain": "正解: 演台すぐ後ろの鍵付きキャビネット内という具体的な保管場所を答え、Where に的確に応答しています。",
          "explainMarks": [
            [
              "Supplies a precise storage location ('Inside the locked cabinet right behind the lectern') that directly answers 'Where'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "演台すぐ後ろの鍵付きキャビネット内という具体的な保管場所を答え",
              "answer"
            ],
            [
              "Where に的確に応答しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Yes, we need two more before noon.",
          "trapTag": "Yes/No on WH Trap",
          "explain": "Trap: Starts with 'Yes' in reply to an open-ended 'Where' question and discusses quantity instead of location.",
          "jaExplain": "罠: 疑問詞 Where で始まる質問に Yes で答える定番の誤答で、場所ではなく本数の話になっています。",
          "explainMarks": [
            [
              "Starts with 'Yes' in reply to an open-ended 'Where' question and discusses quantity instead of location",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "疑問詞 Where で始まる質問に Yes で答える定番の誤答で",
              "cue"
            ],
            [
              "場所ではなく本数の話になっています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The board members arrived a bit early.",
          "trapTag": "Word Echo (board)",
          "explain": "Trap: Recycles 'board' from 'Boardroom C' into 'board members' without giving any location for the adapters.",
          "jaExplain": "罠: Boardroom の board に引っ掛けて役員の到着に話題をそらしており、アダプターの保管場所を答えていません。",
          "explainMarks": [
            [
              "Recycles 'board' from 'Boardroom C' into 'board members' without giving any location for the adapters",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "Boardroom の board に引っ掛けて役員の到着に話題をそらしており",
              "cue"
            ],
            [
              "アダプターの保管場所を答えていません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f02-q9",
      "part": 2,
      "family": "f02-p2-09-yesno-winter-coats-delivery",
      "number": 9,
      "audioSrc": "audio/toeic/mock02/f02-p2-q09.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "US-M",
      "promptText": "Have the wool coats from our Milan supplier reached the flagship showroom yet?",
      "promptCategory": "Yes/No Question (Have)",
      "jaPromptCategory": "Yes/No 完了疑問文 (Have)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.yesno.perfect.confirmation",
      "evidence": "Not yet, customs cleared the shipment only an hour ago.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "It needs another coat of white paint.",
          "trapTag": "Double-Meaning Word (coat)",
          "explain": "Trap: Shifts the garment noun 'coats' (overcoats) to 'coat of paint' (layer of paint), ignoring the delivery question.",
          "jaExplain": "罠: 衣類の coat をペンキのひと塗り（coat of paint）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the garment noun 'coats' (overcoats) to 'coat of paint' (layer of paint)",
              "cue"
            ],
            [
              "ignoring the delivery question",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "衣類の coat をペンキのひと塗り（coat of paint）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Milan is lovely in early autumn.",
          "trapTag": "Word Echo (Milan)",
          "explain": "Trap: Repeats the city name 'Milan' for an irrelevant travel comment instead of confirming shipment arrival.",
          "jaExplain": "罠: 地名 Milan を反復して季節の感想を述べているだけで、納品確認に答えていません。",
          "explainMarks": [
            [
              "Repeats the city name 'Milan' for an irrelevant travel comment instead of confirming shipment arrival",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "地名 Milan を反復して季節の感想を述べているだけで",
              "cue"
            ],
            [
              "納品確認に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Not yet, customs cleared the shipment only an hour ago.",
          "trapTag": "Key · Negative Status + Reason",
          "explain": "Correct: Directly answers 'Have ... reached ... yet?' with 'Not yet' and explains why via the recent customs clearance.",
          "jaExplain": "正解: まだ届いていない（Not yet）と完了疑問文に的確に応じ、1時間前に通関が終わったばかりという理由を添えています。",
          "explainMarks": [
            [
              "Directly answers 'Have ..",
              "answer"
            ],
            [
              "yet?' with 'Not yet' and explains why via the recent customs clearance",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "まだ届いていない（Not yet）と完了疑問文に的確に応じ",
              "answer"
            ],
            [
              "1時間前に通関が終わったばかりという理由を添えています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.yesno-implicit",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend"
    },
    {
      "id": "f02-q10",
      "part": 2,
      "family": "f02-p2-10-when-charter-coach-deferral",
      "number": 10,
      "audioSrc": "audio/toeic/mock02/f02-p2-q10.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "AU-F",
      "promptText": "When does the charter coach leave for the regional summit?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": "Indirect Pattern #1: Deferral to Another Source",
      "jaIndirectPattern": "間接応答①: 別の情報源・担当者への案内",
      "skill": "part2.wh.when.indirect.deferral",
      "evidence": "The departure times are posted on the lobby screen.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Our tennis coach starts at seven.",
          "trapTag": "Double-Meaning Word (coach)",
          "explain": "Trap: Replaces 'charter coach' (bus) with 'tennis coach' (sports instructor) while sneaking in a tempting time phrase.",
          "jaExplain": "罠: 貸切バス（charter coach）をテニスコーチにすり替え、時刻表現で誤答に誘導しています。",
          "explainMarks": [
            [
              "Replaces 'charter coach' (bus) with 'tennis coach' (sports instructor)",
              "cue"
            ],
            [
              "sneaking in a tempting time phrase",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "貸切バス（charter coach）をテニスコーチにすり替え",
              "trap"
            ],
            [
              "時刻表現で誤答に誘導しています",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The departure times are posted on the lobby screen.",
          "trapTag": "Key · Deferral to Source",
          "explain": "Correct: Indirectly answers 'When' by directing the speaker to where the exact departure schedule is displayed.",
          "jaExplain": "正解: 具体的な時刻の代わりにロビーの画面に出発時刻が掲示されていると案内する定番の間接応答です。",
          "explainMarks": [
            [
              "Indirectly answers 'When' by directing the speaker to where the exact departure schedule is displayed",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "具体的な時刻の代わりにロビーの画面に出発時刻が掲示されていると案内する定番の間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Only about forty attendees signed up.",
          "trapTag": "WH-Mismatch (How many)",
          "explain": "Trap: Reports headcount rather than departure timing or where to find the schedule.",
          "jaExplain": "罠: 出発時刻ではなく参加者数を答えており、When の質問意図とずれています。",
          "explainMarks": [
            [
              "Reports headcount rather than departure timing or where to find the schedule",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "出発時刻ではなく参加者数を答えており",
              "trap"
            ],
            [
              "When の質問意図とずれています",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend"
    },
    {
      "id": "f02-q11",
      "part": 2,
      "family": "f02-p2-11-alt-product-tasting-venue",
      "number": 11,
      "audioSrc": "audio/toeic/mock02/f02-p2-q11.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-M2",
      "replyVoiceKey": "CA-F",
      "promptText": "Should we hold the press tasting at the harbor bistro or in our main atrium?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.alternative.direct-choice",
      "evidence": "The atrium gives photographers much better natural light.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Yes, please hold my calls until three.",
          "trapTag": "Yes/No on A-or-B Trap + Polysemy (hold)",
          "explain": "Trap: Answers an A-or-B choice with 'Yes' and shifts 'hold an event' to 'hold phone calls'.",
          "jaExplain": "罠: 選択疑問文に Yes で答え、さらに hold を「開催する」から「電話を保留する」へすり替えています。",
          "explainMarks": [
            [
              "Answers an A-or-B choice with 'Yes' and shifts 'hold an event' to 'hold phone calls'",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択疑問文に Yes で答え",
              "cue"
            ],
            [
              "さらに hold を「開催する」から「電話を保留する」へすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The soup tasted much saltier than usual.",
          "trapTag": "Word Echo (tasting/tasted)",
          "explain": "Trap: Echoes 'tasting' with 'tasted' in a past remark about soup instead of picking either venue.",
          "jaExplain": "罠: tasting から tasted を反復した過去時制の雑談で、会場の選択になっていません。",
          "explainMarks": [
            [
              "Echoes 'tasting' with 'tasted' in a past remark about soup instead of picking either venue",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "tasting から tasted を反復した過去時制の雑談で",
              "cue"
            ],
            [
              "会場の選択になっていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The atrium gives photographers much better natural light.",
          "trapTag": "Key · Choice with Justification",
          "explain": "Correct: Selects the second option ('the atrium') and backs it up with a practical reason for a press event.",
          "jaExplain": "正解: 2つ目の候補（アトリウム）を選び、カメラマンにとって自然光が良いという妥当な理由を述べています。",
          "explainMarks": [
            [
              "Selects the second option ('the atrium') and backs it up with a practical reason for a press event",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "2つ目の候補（アトリウム）を選び",
              "answer"
            ],
            [
              "カメラマンにとって自然光が良いという妥当な理由を述べています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f02-q12",
      "part": 2,
      "family": "f02-p2-12-why-assembly-line-pause",
      "number": 12,
      "audioSrc": "audio/toeic/mock02/f02-p2-q12.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "AU-F",
      "promptText": "Why was assembly line three shut down right after lunch?",
      "promptCategory": "WH-Question (Why)",
      "jaPromptCategory": "WH疑問文 (Why: 理由)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.why.direct-reason",
      "evidence": "A technician had to replace a frayed conveyor sensor.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "A technician had to replace a frayed conveyor sensor.",
          "trapTag": "Key · Implicit Cause without 'Because'",
          "explain": "Correct: Explains the exact cause of the shutdown without needing the explicit word 'because'.",
          "jaExplain": "正解: because を省略しつつ、技術者が摩耗したセンサーを交換する必要があったという停止理由を明確に答えています。",
          "explainMarks": [
            [
              "Explains the exact cause of the shutdown without needing the explicit word 'because'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "because を省略しつつ",
              "answer"
            ],
            [
              "技術者が摩耗したセンサーを交換する必要があったという停止理由を明確に答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The cafeteria stops serving lunch at two.",
          "trapTag": "Word Echo (lunch)",
          "explain": "Trap: Latches onto 'lunch' to state cafeteria hours rather than why the factory line stopped.",
          "jaExplain": "罠: lunch という語に反応して食堂の営業時間を述べており、ライン停止の理由を答えていません。",
          "explainMarks": [
            [
              "Latches onto 'lunch' to state cafeteria hours rather than why the factory line stopped",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "lunch という語に反応して食堂の営業時間を述べており",
              "cue"
            ],
            [
              "ライン停止の理由を答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Wait in line behind the yellow barrier.",
          "trapTag": "Double-Meaning Word (line)",
          "explain": "Trap: Shifts manufacturing 'assembly line' to a queue of people ('wait in line').",
          "jaExplain": "罠: 製造ライン（assembly line）を人の行列（wait in line）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts manufacturing 'assembly line' to a queue of people ('wait in line')",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "製造ライン（assembly line）を人の行列（wait in line）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-why",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend"
    },
    {
      "id": "f02-q13",
      "part": 2,
      "family": "f02-p2-13-stmt-videocall-freezing",
      "number": 13,
      "audioSrc": "audio/toeic/mock02/f02-p2-q13.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "UK-F",
      "promptText": "My video call keeps freezing whenever I try to share my presentation slides.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (トラブル報告)",
      "indirectPattern": "Indirect Pattern #6: Actionable Workaround",
      "jaIndirectPattern": "間接応答⑥: 解決策・代替行動の提示",
      "skill": "part2.statement.workaround",
      "evidence": "Try plugging into the ethernet cable on the conference table.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "Yes, it is supposed to drop below freezing tonight.",
          "trapTag": "Double-Meaning Word (freezing)",
          "explain": "Trap: Shifts software 'freezing' (hanging) to weather temperature ('below freezing').",
          "jaExplain": "罠: 画面が固まる freezing を気温の氷点下（below freezing）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts software 'freezing' (hanging) to weather temperature ('below freezing')",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "画面が固まる freezing を気温の氷点下（below freezing）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "We shared a taxi from the station.",
          "trapTag": "Word Echo (share/shared)",
          "explain": "Trap: Echoes 'share' in an unrelated past commute remark rather than responding to the technical problem.",
          "jaExplain": "罠: share をタクシー相乗りの過去話に反復しただけで、通信トラブルへの返答になっていません。",
          "explainMarks": [
            [
              "Echoes 'share' in an unrelated past commute remark rather than responding to the technical problem",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "share をタクシー相乗りの過去話に反復しただけで",
              "cue"
            ],
            [
              "通信トラブルへの返答になっていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Try plugging into the ethernet cable on the conference table.",
          "trapTag": "Key · Practical Workaround",
          "explain": "Correct: Offers an immediate wired-connection fix for a sluggish video-sharing session.",
          "jaExplain": "正解: 画面共有で固まる不安定な通信に対し、会議卓の有線LANケーブル接続という的確な対処法を提案しています。",
          "explainMarks": [
            [
              "Offers an immediate wired-connection fix for a sluggish video-sharing session",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "画面共有で固まる不安定な通信に対し",
              "answer"
            ],
            [
              "会議卓の有線LANケーブル接続という的確な対処法を提案しています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f02-q14",
      "part": 2,
      "family": "f02-p2-14-how-split-consulting-fee",
      "number": 14,
      "audioSrc": "audio/toeic/mock02/f02-p2-q14.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "AU-M",
      "promptText": "How should we split the external consulting fee between the two divisions?",
      "promptCategory": "WH-Question (How)",
      "jaPromptCategory": "WH疑問文 (How: 方法)",
      "indirectPattern": "Indirect Pattern #2: Counter-Question",
      "jaIndirectPattern": "間接応答②: 確認の聞き返し",
      "skill": "part2.wh.how.indirect.counterquestion",
      "evidence": "Didn't the vice president outline the cost ratio in her memo?",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "No, admission to the lecture is completely free.",
          "trapTag": "Sound-Alike Trap (fee/free) + Yes/No on WH",
          "explain": "Trap: Plays on the near-homophone 'fee' vs. 'free' and improperly opens with 'No' on a 'How' question.",
          "jaExplain": "罠: fee と free の類似音に加え、How 疑問文に No で答える二重のひっかけです。",
          "explainMarks": [
            [
              "Plays on the near-homophone 'fee' vs",
              "cue"
            ],
            [
              "'free' and improperly opens with 'No' on a 'How' question",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "fee と free の類似音に加え",
              "cue"
            ],
            [
              "How 疑問文に No で答える二重のひっかけです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Didn't the vice president outline the cost ratio in her memo?",
          "trapTag": "Key · Counter-Question Pointing to Policy",
          "explain": "Correct: Replies with a natural counter-question reminding the speaker that the allocation ratio was already documented in a memo.",
          "jaExplain": "正解: 副社長のメモに負担割合が書かれていなかったかと聞き返すことで、確認先を示す自然な間接応答です。",
          "explainMarks": [
            [
              "Replies with a natural counter-question reminding the speaker that the allocation ratio was already documented in a memo",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "副社長のメモに負担割合が書かれていなかったかと聞き返すことで",
              "answer"
            ],
            [
              "確認先を示す自然な間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A tiny split along the leather seam.",
          "trapTag": "Double-Meaning Word (split)",
          "explain": "Trap: Changes verb 'split' (divide a cost) to noun 'split' (a tear or crack).",
          "jaExplain": "罠: 費用を分担する動詞 split を、革の裂け目という名詞にすり替えています。",
          "explainMarks": [
            [
              "Changes verb 'split' (divide a cost) to noun 'split' (a tear or crack)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "費用を分担する動詞 split を",
              "cue"
            ],
            [
              "革の裂け目という名詞にすり替えています",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-how-method",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f02-q15",
      "part": 2,
      "family": "f02-p2-15-neg-doctor-shift-thursday",
      "number": 15,
      "audioSrc": "audio/toeic/mock02/f02-p2-q15.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "CA-F",
      "promptText": "Didn't Dr. Patel move her afternoon patient consultations to Thursday?",
      "promptCategory": "Negative Question (Didn't)",
      "jaPromptCategory": "否定疑問文 (Didn't)",
      "indirectPattern": "Indirect Pattern #7: Scope Clarification",
      "jaIndirectPattern": "間接応答⑦: 対象範囲の訂正・補足",
      "skill": "part2.negative.clarification",
      "evidence": "Only the follow-up checkups; new patients are still booked today.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Only the follow-up checkups; new patients are still booked today.",
          "trapTag": "Key · Partial Correction",
          "explain": "Correct: Clarifies that only returning follow-ups shifted to Thursday while new patient appointments remain today.",
          "jaExplain": "正解: 経過観察の再診だけが木曜へ移り、初診は本日のままだと対象範囲を正確に訂正しています。",
          "explainMarks": [
            [
              "Clarifies that only returning follow-ups shifted to Thursday while new patient appointments remain today",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "経過観察の再診だけが木曜へ移り",
              "answer"
            ],
            [
              "初診は本日のままだと対象範囲を正確に訂正しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Thank you for being so patient with the wait.",
          "trapTag": "Double-Meaning Word (patient)",
          "explain": "Trap: Shifts noun 'patient' (person receiving medical care) to adjective 'patient' (tolerant).",
          "jaExplain": "罠: 名詞の patient（患者）を形容詞の patient（辛抱強い）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts noun 'patient' (person receiving medical care) to adjective 'patient' (tolerant)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞の patient（患者）を形容詞の patient（辛抱強い）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The moving truck parked on Oak Street.",
          "trapTag": "Word Echo (move/moving)",
          "explain": "Trap: Echoes 'move' (reschedule) as physical relocation ('moving truck').",
          "jaExplain": "罠: 予約変更の move を引っ越しトラックの moving へすり替えた反復トラップです。",
          "explainMarks": [
            [
              "Echoes 'move' (reschedule) as physical relocation ('moving truck')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "予約変更の move を引っ越しトラックの moving へすり替えた反復トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.negative-polarity",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "Negative questions (\"Didn't Dr. Patel move...?\") test the true scope of the fact, not Japanese \"hai/iie\" agreement with the negative verb.",
      "jaL1Trap": "否定疑問文 (Didn't...?) は日本語の「はい/いいえ」と逆に感じるため、文脈が「一部だけ変更・新患は本日」という事実補正をそのまま捉えます。",
      "l1TrapMarks": [
        [
          "Negative questions (\"Didn't Dr. Patel move...?\") test the true scope of the fact",
          "trap"
        ],
        [
          "not Japanese \"hai/iie\" agreement with the negative verb",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "否定疑問文 (Didn't...?) は日本語の「はい/いいえ」と逆に感じるため",
          "cue"
        ],
        [
          "文脈が「一部だけ変更・新患は本日」という事実補正をそのまま捉えます",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q16",
      "part": 2,
      "family": "f02-p2-16-embedded-express-train-stop",
      "number": 16,
      "audioSrc": "audio/toeic/mock02/f02-p2-q16.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-F2",
      "replyVoiceKey": "CA-M",
      "promptText": "Do you know whether the airport express train stops at Central Square?",
      "promptCategory": "Embedded Question (Do you know whether...)",
      "jaPromptCategory": "間接疑問文 (Do you know whether...)",
      "indirectPattern": "Indirect Pattern #6: Helpful Alternative",
      "jaIndirectPattern": "間接応答⑥: 否定＋代替手段の提示",
      "skill": "part2.embedded.indirect.alternative",
      "evidence": "It skips that station, so you'll want the local blue line instead.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "A square folding table in the corner.",
          "trapTag": "Double-Meaning Word (square)",
          "explain": "Trap: Changes proper place name 'Central Square' into the geometric shape 'square table'.",
          "jaExplain": "罠: 駅名の一部 Square（広場）を四角いテーブルの形状にすり替えた誤答です。",
          "explainMarks": [
            [
              "Changes proper place name 'Central Square' into the geometric shape 'square table'",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "駅名の一部 Square（広場）を四角いテーブルの形状にすり替えた誤答です",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "No, the weather forecast looks clear all weekend.",
          "trapTag": "Same-Sound Trap (whether/weather)",
          "explain": "Trap: Exploits the exact homophone 'whether' and 'weather' to talk about weekend skies.",
          "jaExplain": "罠: 接続詞 whether（〜かどうか）と同音異義語 weather（天気）のひっかけです。",
          "explainMarks": [
            [
              "Exploits the exact homophone 'whether' and 'weather' to talk about weekend skies",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "接続詞 whether（〜かどうか）と同音異義語 weather（天気）のひっかけです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "It skips that station, so you'll want the local blue line instead.",
          "trapTag": "Key · Direct Fact + Actionable Route",
          "explain": "Correct: Confirms that the express train does not stop at Central Square and recommends the right local line.",
          "jaExplain": "正解: 特急はその駅を通過すると答えたうえで、代わりに各駅停車のブルーラインを使うよう的確に案内しています。",
          "explainMarks": [
            [
              "Confirms that the express train does not stop at Central Square and recommends the right local line",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "特急はその駅を通過すると答えたうえで",
              "answer"
            ],
            [
              "代わりに各駅停車のブルーラインを使うよう的確に案内しています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.embedded-indirect",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f02-q17",
      "part": 2,
      "family": "f02-p2-17-what-banquet-dessert-correction",
      "number": 17,
      "audioSrc": "audio/toeic/mock02/f02-p2-q17.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "AU-F",
      "promptText": "What dessert did we select for Friday's awards banquet?",
      "promptCategory": "WH-Question (What)",
      "jaPromptCategory": "WH疑問文 (What: 内容)",
      "indirectPattern": "Indirect Pattern #3: Premise Correction",
      "jaIndirectPattern": "間接応答③: 未決定という前提の修正",
      "skill": "part2.wh.what.indirect.premise",
      "evidence": "We're still waiting for the pastry chef's sample tray.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "We're still waiting for the pastry chef's sample tray.",
          "trapTag": "Key · Premise Correction (Not Decided Yet)",
          "explain": "Correct: Corrects the assumption that a dessert was already chosen by explaining they are awaiting tasting samples.",
          "jaExplain": "正解: すでに決定したという前提を修正し、パティシエの試食トレイ待ちであると自然に返答しています。",
          "explainMarks": [
            [
              "Corrects the assumption that a dessert was already chosen by explaining they are awaiting tasting samples",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "すでに決定したという前提を修正し",
              "answer"
            ],
            [
              "パティシエの試食トレイ待ちであると自然に返答しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "They filmed the commercial out in the desert.",
          "trapTag": "Sound-Alike Trap (dessert/desert)",
          "explain": "Trap: Confuses 'dessert' (sweet course) with the near-homophone 'desert' (arid landscape).",
          "jaExplain": "罠: dessert（デザート）と desert（砂漠）の類似音を狙った定番トラップです。",
          "explainMarks": [
            [
              "Confuses 'dessert' (sweet course) with the near-homophone 'desert' (arid landscape)",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "dessert（デザート）と desert（砂漠）の類似音を狙った定番トラップです",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "About eighty staff members received awards.",
          "trapTag": "Word Echo (awards) + WH-Mismatch",
          "explain": "Trap: Echoes 'awards' to report a past headcount instead of addressing the banquet dessert.",
          "jaExplain": "罠: awards を反復して過去の受賞者数を述べており、デザートの質問に噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'awards' to report a past headcount instead of addressing the banquet dessert",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "awards を反復して過去の受賞者数を述べており",
              "cue"
            ],
            [
              "デザートの質問に噛み合いません",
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
      "id": "f02-q18",
      "part": 2,
      "family": "f02-p2-18-alt-docking-station-hub",
      "number": 18,
      "audioSrc": "audio/toeic/mock02/f02-p2-q18.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-M",
      "replyVoiceKey": "AU-F",
      "promptText": "Would you prefer a desktop docking station or a compact travel hub for your new laptop?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": "Indirect Pattern #5: Third Option / Neither Needed",
      "jaIndirectPattern": "間接応答⑤: どちらも不要という回答",
      "skill": "part2.alternative.indirect.neither",
      "evidence": "Actually, my new monitor already has built-in ports, so I don't need either.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Yes, the ferry reaches the dock at six.",
          "trapTag": "Yes/No on A-or-B + Double-Meaning Word (dock)",
          "explain": "Trap: Improperly begins with 'Yes' on an A-or-B question and shifts computer 'docking station' to a boat 'dock'.",
          "jaExplain": "罠: A or B 疑問文に Yes で答え、さらに PC 用ドックをフェリーの桟橋（dock）へすり替えています。",
          "explainMarks": [
            [
              "Improperly begins with 'Yes' on an A-or-B question and shifts computer 'docking station' to a boat 'dock'",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "A or B 疑問文に Yes で答え",
              "cue"
            ],
            [
              "さらに PC 用ドックをフェリーの桟橋（dock）へすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Actually, my new monitor already has built-in ports, so I don't need either.",
          "trapTag": "Key · Polite Decline of Both Options",
          "explain": "Correct: Legitimately declines both choices ('don't need either') because built-in monitor ports already solve the need.",
          "jaExplain": "正解: 新しいモニターに端子が内蔵されているためどちらも不要（don't need either）と説明する高度な選択疑問文の応答です。",
          "explainMarks": [
            [
              "Legitimately declines both choices ('don't need either')",
              "answer"
            ],
            [
              "built-in monitor ports already solve the need",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "新しいモニターに端子が内蔵されているため",
              "answer"
            ],
            [
              "どちらも不要（don't need either）と説明する高度な選択疑問文の応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The travel agency rebooked my return flight.",
          "trapTag": "Word Echo (travel)",
          "explain": "Trap: Echoes 'travel' from 'travel hub' to discuss an unrelated flight booking.",
          "jaExplain": "罠: travel hub の travel だけを拾って航空券の話題にそらしています。",
          "explainMarks": [
            [
              "Echoes 'travel' from 'travel hub' to discuss an unrelated flight booking",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "travel hub の travel だけを拾って航空券の話題にそらしています",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.semantic-association"
    },
    {
      "id": "f02-q19",
      "part": 2,
      "family": "f02-p2-19-who-billing-admin-deferral",
      "number": 19,
      "audioSrc": "audio/toeic/mock02/f02-p2-q19.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "UK-M2",
      "promptText": "Who has administrator access to the client billing portal?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": "Indirect Pattern #4: Uncertainty + Helpful Referral",
      "jaIndirectPattern": "間接応答④: 不明の伝達＋確認先の紹介",
      "skill": "part2.wh.who.indirect.uncertainty",
      "evidence": "I'm not certain, but IT security keeps an updated list.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "We pay the electricity bill online.",
          "trapTag": "Word Echo (billing/bill)",
          "explain": "Trap: Echoes 'billing' with 'electricity bill' to describe a routine payment instead of naming an administrator.",
          "jaExplain": "罠: billing から電気料金（bill）を連想させた反復トラップで、管理権限者の質問に答えていません。",
          "explainMarks": [
            [
              "Echoes 'billing' with 'electricity bill' to describe a routine payment instead of naming an administrator",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "billing から電気料金（bill）を連想させた反復トラップで",
              "cue"
            ],
            [
              "管理権限者の質問に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Every Monday morning before nine.",
          "trapTag": "WH-Mismatch (When)",
          "explain": "Trap: Supplies a recurring time schedule instead of identifying who holds portal access.",
          "jaExplain": "罠: 人物を尋ねる Who に対して時間帯で答える疑問詞ミスマッチです。",
          "explainMarks": [
            [
              "Supplies a recurring time schedule instead of identifying who holds portal access",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "人物を尋ねる Who に対して時間帯で答える疑問詞ミスマッチです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I'm not certain, but IT security keeps an updated list.",
          "trapTag": "Key · Admit Uncertainty + Referral",
          "explain": "Correct: Honestly admits not knowing who has access while pointing to the exact team that tracks permissions.",
          "jaExplain": "正解: 「正確には分からないが IT セキュリティ部門が最新一覧を持っている」と確認先へつなぐ典型的な間接応答です。",
          "explainMarks": [
            [
              "Honestly admits not knowing who has access while pointing to the exact team that tracks permissions",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「正確には分からないが IT セキュリティ部門が最新一覧を持っている」と確認先へつなぐ典型的な間接応答です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch"
    },
    {
      "id": "f02-q20",
      "part": 2,
      "family": "f02-p2-20-request-forward-lease-addendum",
      "number": 20,
      "audioSrc": "audio/toeic/mock02/f02-p2-q20.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "US-M2",
      "promptText": "Could you send the signed lease addendum over to legal before five?",
      "promptCategory": "Yes/No Request (Could you...)",
      "jaPromptCategory": "依頼の疑問文 (Could you...)",
      "indirectPattern": "Indirect Pattern #6: Conditional Acceptance",
      "jaIndirectPattern": "間接応答⑥: 依頼の承諾（行動予定で返答）",
      "skill": "part2.request.acceptance",
      "evidence": "Sure, I'll scan and email it right after this call.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Sure, I'll scan and email it right after this call.",
          "trapTag": "Key · Request Acceptance + Action",
          "explain": "Correct: Accepts the request naturally ('Sure') and specifies how and when the document will be delivered.",
          "jaExplain": "正解: 依頼を快諾し、通話終了後すぐにスキャンしてメール送付する具体的な段取りを答えています。",
          "explainMarks": [
            [
              "Accepts the request naturally ('Sure') and specifies how and when the document will be delivered",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "依頼を快諾し",
              "answer"
            ],
            [
              "通話終了後すぐにスキャンしてメール送付する具体的な段取りを答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "At least five people attended the seminar.",
          "trapTag": "Sound-Alike Trap (lease/at least) + Word Echo (five)",
          "explain": "Trap: Combines the sound-alike pair 'lease'/'at least' with 'five' in an unrelated past remark.",
          "jaExplain": "罠: lease と at least の類似音と five の反復を組み合わせ、過去のセミナー人数にすり替えています。",
          "explainMarks": [
            [
              "Combines the sound-alike pair 'lease'/'at least' with 'five' in an unrelated past remark",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "lease と at least の類似音と five の反復を組み合わせ",
              "cue"
            ],
            [
              "過去のセミナー人数にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The legal department moved to the ninth floor last year.",
          "trapTag": "Word Echo (legal) + Tense Shift",
          "explain": "Trap: Echoes 'legal' with a past fact about floor relocation instead of responding to the request.",
          "jaExplain": "罠: legal を反復して昨年の部署移転を語っているだけで、書類送付の依頼に答えていません。",
          "explainMarks": [
            [
              "Echoes 'legal' with a past fact about floor relocation instead of responding to the request",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "legal を反復して昨年の部署移転を語っているだけで",
              "cue"
            ],
            [
              "書類送付の依頼に答えていません",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f02-q21",
      "part": 2,
      "family": "f02-p2-21-stmt-wellness-weekend-classes",
      "number": 21,
      "audioSrc": "audio/toeic/mock02/f02-p2-q21.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "CA-M",
      "promptText": "I heard the company wellness center is adding weekend yoga classes next month.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (情報共有)",
      "indirectPattern": "Indirect Pattern #6: Relevant Follow-up Response",
      "jaIndirectPattern": "間接応答⑥: 話題に即した自然な反応・質問",
      "skill": "part2.statement.followup",
      "evidence": "That's great news, because weekday evenings never fit my schedule.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "I always book economy class for short flights.",
          "trapTag": "Double-Meaning Word (class)",
          "explain": "Trap: Shifts fitness 'classes' (lessons) to airfare 'economy class' (cabin tier).",
          "jaExplain": "罠: ヨガの教室（classes）を航空機の座席等級（economy class）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts fitness 'classes' (lessons) to airfare 'economy class' (cabin tier)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "ヨガの教室（classes）を航空機の座席等級（economy class）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "That's great news, because weekday evenings never fit my schedule.",
          "trapTag": "Key · Natural Reaction to Statement",
          "explain": "Correct: Responds directly to the weekend-scheduling news by explaining why weekend sessions are far more convenient.",
          "jaExplain": "正解: 平日の夜は都合が合わないため週末開講は朗報だと、発言の核心に自然に応じています。",
          "explainMarks": [
            [
              "Responds directly to the weekend-scheduling news by explaining why weekend sessions are far more convenient",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "平日の夜は都合が合わないため週末開講は朗報だと",
              "answer"
            ],
            [
              "発言の核心に自然に応じています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The sound system was barely loud enough to hear.",
          "trapTag": "Word Echo (heard/hear)",
          "explain": "Trap: Echoes 'heard' with 'hear' in an unrelated comment about audio volume.",
          "jaExplain": "罠: heard から hear へつなげて音響の話にずらしており、ヨガ開講の話題と無関係です。",
          "explainMarks": [
            [
              "Echoes 'heard' with 'hear' in an unrelated comment about audio volume",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "heard から hear へつなげて音響の話にずらしており",
              "cue"
            ],
            [
              "ヨガ開講の話題と無関係です",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f02-q22",
      "part": 2,
      "family": "f02-p2-22-which-vendor-acoustic-panels",
      "number": 22,
      "audioSrc": "audio/toeic/mock02/f02-p2-q22.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "AU-F",
      "promptText": "Which supplier delivered the acoustic wall panels for Studio Four?",
      "promptCategory": "WH-Question (Which)",
      "jaPromptCategory": "WH疑問文 (Which: 特定)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.which.direct",
      "evidence": "The same Oslo firm that outfitted our main podcast room.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Our annual budget review starts at ten.",
          "trapTag": "Sound-Alike Trap (panel/annual)",
          "explain": "Trap: Plays on the acoustic similarity between 'panel' and 'annual' while ignoring the supplier question.",
          "jaExplain": "罠: panel と annual の類似音で年次予算会議に話題をそらすトラップです。",
          "explainMarks": [
            [
              "Plays on the acoustic similarity between 'panel' and 'annual' while ignoring the supplier question",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "panel と annual の類似音で年次予算会議に話題をそらすトラップです",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "They were delivered by a side entrance.",
          "trapTag": "Word Echo (delivered) + WH-Mismatch (Where/How)",
          "explain": "Trap: Repeats 'delivered' to mention an entry location rather than identifying which supplier sent the panels.",
          "jaExplain": "罠: delivered を反復して搬入口の場所を答えており、納品業者を特定する Which に答えていません。",
          "explainMarks": [
            [
              "Repeats 'delivered' to mention an entry location rather than identifying which supplier sent the panels",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "delivered を反復して搬入口の場所を答えており",
              "cue"
            ],
            [
              "納品業者を特定する Which に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The same Oslo firm that outfitted our main podcast room.",
          "trapTag": "Key · Indirectly Named Vendor Identification",
          "explain": "Correct: Identifies the exact supplier by referencing a prior project ('the same Oslo firm that outfitted our main podcast room').",
          "jaExplain": "正解: 「メインの収録室を手掛けたオスロの会社と同じ」と過去の実績を引き合いに出して納品業者を的確に特定しています。",
          "explainMarks": [
            [
              "Identifies the exact supplier by referencing a prior project ('the same Oslo firm that outfitted our main podcast room')",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「メインの収録室を手掛けたオスロの会社と同じ」と過去の実績を引き合いに出して納品業者を的確に特定しています",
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
      "id": "f02-q23",
      "part": 2,
      "family": "f02-p2-23-tag-east-gate-badge-reader",
      "number": 23,
      "audioSrc": "audio/toeic/mock02/f02-p2-q23.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-M",
      "replyVoiceKey": "UK-M",
      "promptText": "The security badge reader by the east gate has been fixed, hasn't it?",
      "promptCategory": "Tag Question (..., hasn't it?)",
      "jaPromptCategory": "付加疑問文 (..., hasn't it?)",
      "indirectPattern": "Indirect Pattern #7: Premise Update (Still Pending)",
      "jaIndirectPattern": "間接応答⑦: 未完了の現状説明",
      "skill": "part2.tag.status-correction",
      "evidence": "Not completely; we're still waiting on a replacement circuit board.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Not completely; we're still waiting on a replacement circuit board.",
          "trapTag": "Key · Qualified Denial with Reason",
          "explain": "Correct: Clarifies the current repair status ('Not completely') and gives the exact pending part holding up completion.",
          "jaExplain": "正解: まだ完全には直っておらず交換用基板待ちだという現状を的確に伝えています。",
          "explainMarks": [
            [
              "Clarifies the current repair status ('Not completely') and gives the exact pending part holding up completion",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "まだ完全には直っておらず交換用基板待ちだという現状を的確に伝えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The hourly parking rate went up last week.",
          "trapTag": "Sound-Alike Trap (gate/rate)",
          "explain": "Trap: Triggers on the rhyming sound of 'gate' and 'rate' to mention parking fees.",
          "jaExplain": "罠: gate と rate の押韻・類似音を使って駐車料金の話題にすり替えています。",
          "explainMarks": [
            [
              "Triggers on the rhyming sound of 'gate' and 'rate' to mention parking fees",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "gate と rate の押韻・類似音を使って駐車料金の話題にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I read the whole manual on the flight.",
          "trapTag": "Word Echo (reader/read)",
          "explain": "Trap: Echoes 'reader' (card scanner) with past-tense 'read' about reading a manual.",
          "jaExplain": "罠: 読み取り機（reader）から動詞 read へ連想させた語根反復トラップです。",
          "explainMarks": [
            [
              "Echoes 'reader' (card scanner) with past-tense 'read' about reading a manual",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "読み取り機（reader）から動詞 read へ連想させた語根反復トラップです",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.tag-question",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.polarity-reversal-seminegative"
    },
    {
      "id": "f02-q24",
      "part": 2,
      "family": "f02-p2-24-alt-tax-filing-deadline",
      "number": 24,
      "audioSrc": "audio/toeic/mock02/f02-p2-q24.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "US-M",
      "promptText": "Are the quarterly tax filings due on Tuesday or Wednesday?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": "Indirect Pattern #1: Deferral to Specialist",
      "jaIndirectPattern": "間接応答①: 専門家・担当者への確認案内",
      "skill": "part2.alternative.indirect.deferral",
      "evidence": "Let's double-check with our accountant before assuming either day.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Yes, please file them alphabetically.",
          "trapTag": "Yes/No on A-or-B + Double-Meaning Word (file)",
          "explain": "Trap: Answers an A-or-B deadline question with 'Yes' and shifts 'tax filings' to alphabetical paper filing.",
          "jaExplain": "罠: 選択疑問文に Yes で答え、税務申告（tax filings）を書類のファイリングへすり替えています。",
          "explainMarks": [
            [
              "Answers an A-or-B deadline question with 'Yes' and shifts 'tax filings' to alphabetical paper filing",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択疑問文に Yes で答え",
              "cue"
            ],
            [
              "税務申告（tax filings）を書類のファイリングへすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Let's double-check with our accountant before assuming either day.",
          "trapTag": "Key · Safe Deferral on A-or-B",
          "explain": "Correct: Indirectly handles the A-or-B choice by recommending verification with the accountant rather than guessing.",
          "jaExplain": "正解: 火曜か水曜かを決めつけず会計士に再確認しようと提案する、選択疑問文に対する自然な間接応答です。",
          "explainMarks": [
            [
              "Indirectly handles the A-or-B choice by recommending verification with the accountant",
              "answer"
            ],
            [
              "rather than guessing",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "火曜か水曜かを決めつけず会計士に再確認しようと提案する",
              "answer"
            ],
            [
              "選択疑問文に対する自然な間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The train tracks are closed for maintenance.",
          "trapTag": "Sound-Alike Trap (tax/tracks)",
          "explain": "Trap: Plays on the phonetic similarity of 'tax' and 'tracks' to mention rail work.",
          "jaExplain": "罠: tax と tracks の似た音に引っかけた無関係な線路工事の話題です。",
          "explainMarks": [
            [
              "Plays on the phonetic similarity of 'tax' and 'tracks' to mention rail work",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "tax と tracks の似た音に引っかけた無関係な線路工事の話題です",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab"
    },
    {
      "id": "f02-q25",
      "part": 2,
      "family": "f02-p2-25-where-visiting-trainees-stay",
      "number": 25,
      "audioSrc": "audio/toeic/mock02/f02-p2-q25.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "CA-F",
      "promptText": "Where are the visiting engineers from Osaka staying during April?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": "Indirect Pattern #5: Premise Correction",
      "jaIndirectPattern": "間接応答⑤: 計画変更の伝達",
      "skill": "part2.wh.where.indirect.premise",
      "evidence": "Their visit was switched to a remote training program this spring.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Every single morning at nine sharp.",
          "trapTag": "WH-Mismatch (When)",
          "explain": "Trap: Gives a clock time instead of lodging details or an update on their travel plans.",
          "jaExplain": "罠: 宿泊先を尋ねる Where に時刻で答える疑問詞ミスマッチです。",
          "explainMarks": [
            [
              "Gives a clock time instead of lodging details or an update on their travel plans",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "宿泊先を尋ねる Where に時刻で答える疑問詞ミスマッチです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "We stayed late to finish the engine test.",
          "trapTag": "Word Echo (engineers/engine, staying/stayed)",
          "explain": "Trap: Echoes 'engineers' with 'engine' and 'staying' with past 'stayed' about working overtime.",
          "jaExplain": "罠: engineers→engine、staying→stayed の二重反復で残業の話にずらしています。",
          "explainMarks": [
            [
              "Echoes 'engineers' with 'engine' and 'staying' with past 'stayed' about working overtime",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "engineers→engine",
              "cue"
            ],
            [
              "staying→stayed の二重反復で残業の話にずらしています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Their visit was switched to a remote training program this spring.",
          "trapTag": "Key · Premise Correction (No Lodging Needed)",
          "explain": "Correct: Explains why no local accommodation exists by noting their April trip became an online program.",
          "jaExplain": "正解: 来訪自体がオンライン研修へ切り替わったため宿泊先が不要になったと前提を更新する間接応答です。",
          "explainMarks": [
            [
              "Explains why no local accommodation exists by noting their April trip became an online program",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "来訪自体がオンライン研修へ切り替わったため宿泊先が不要になったと前提を更新する間接応答です",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch"
    },
    {
      "id": "f02-q26",
      "part": 2,
      "family": "f02-p2-26-stmt-low-shipping-envelopes",
      "number": 26,
      "audioSrc": "audio/toeic/mock02/f02-p2-q26.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "US-F",
      "promptText": "We're running dangerously low on padded shipping envelopes in the mailroom.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (在庫不足の報告)",
      "indirectPattern": "Indirect Pattern #6: Reassurance (Action Already Taken)",
      "jaIndirectPattern": "間接応答⑥: 手配済みである旨の安心応答",
      "skill": "part2.statement.reassurance",
      "evidence": "Don't worry, ten fresh cartons are arriving from the wholesaler this afternoon.",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "Don't worry, ten fresh cartons are arriving from the wholesaler this afternoon.",
          "trapTag": "Key · Reassurance with Replenishment Detail",
          "explain": "Correct: Directly relieves the supply shortage concern by confirming a restock shipment arrives this afternoon.",
          "jaExplain": "正解: 今日の午後に卸業者から10箱届くので心配いらないと、在庫不足の懸念を的確に解消しています。",
          "explainMarks": [
            [
              "Directly relieves the supply shortage concern by confirming a restock shipment arrives this afternoon",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "今日の午後に卸業者から10箱届くので心配いらないと",
              "answer"
            ],
            [
              "在庫不足の懸念を的確に解消しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "She usually goes running before breakfast.",
          "trapTag": "Double-Meaning Word (running)",
          "explain": "Trap: Switches 'running low on' (nearly out of) to jogging ('goes running').",
          "jaExplain": "罠: 残り少ない（running low）の running をジョギングにすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Switches 'running low on' (nearly out of) to jogging ('goes running')",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "残り少ない（running low）の running をジョギングにすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Please lower the blinds on the south window.",
          "trapTag": "Word Echo (low/lower)",
          "explain": "Trap: Echoes 'low' with 'lower' in an unrelated request about window blinds.",
          "jaExplain": "罠: low から lower へ語根反復してブラインド操作の話に逸らしています。",
          "explainMarks": [
            [
              "Echoes 'low' with 'lower' in an unrelated request about window blinds",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "low から lower へ語根反復してブラインド操作の話に逸らしています",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f02-q27",
      "part": 2,
      "family": "f02-p2-27-neg-manager-toronto-flight",
      "number": 27,
      "audioSrc": "audio/toeic/mock02/f02-p2-q27.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "AU-F",
      "promptText": "Isn't the regional director flying in from Toronto tonight?",
      "promptCategory": "Negative Question (Isn't)",
      "jaPromptCategory": "否定疑問文 (Isn't)",
      "indirectPattern": "Indirect Pattern #7: Schedule Update",
      "jaIndirectPattern": "間接応答⑦: 予定変更の訂正",
      "skill": "part2.negative.schedule-update",
      "evidence": "Her flight was delayed by fog, so she won't land until tomorrow morning.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "options": [
        {
          "key": "A",
          "text": "Yes, it is a very plain gray jacket.",
          "trapTag": "Sound-Alike Trap (plane/plain) + Unrelated Topic",
          "explain": "Trap: Plays off air travel ('flying' -> 'plane') into the homophone 'plain' about clothing.",
          "jaExplain": "罠: 飛行機（plane）からの連想で同音語 plain（無地）のジャケットの話へ誘導する誤答です。",
          "explainMarks": [
            [
              "Plays off air travel ('flying' -> 'plane') into the homophone 'plain' about clothing",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "飛行機（plane）からの連想で同音語 plain（無地）のジャケットの話へ誘導する誤答です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The oak branch blocked the footpath.",
          "trapTag": "Associated-Word Trap (regional/branch)",
          "explain": "Trap: Shifts business 'regional' / 'branch' associations into a fallen tree branch.",
          "jaExplain": "罠: 支社（branch）連想から木の枝の話に飛ばした無関係な選択肢です。",
          "explainMarks": [
            [
              "Shifts business 'regional' / 'branch' associations into a fallen tree branch",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "支社（branch）連想から木の枝の話に飛ばした無関係な選択肢です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Her flight was delayed by fog, so she won't land until tomorrow morning.",
          "trapTag": "Key · Correction with Updated Arrival",
          "explain": "Correct: Updates the speaker's expectation by explaining that fog delayed the arrival until tomorrow morning.",
          "jaExplain": "正解: 霧による遅延で到着が明朝になったと、否定疑問文の確認に対して正確に予定を修正しています。",
          "explainMarks": [
            [
              "Updates the speaker's expectation by explaining that fog delayed the arrival until tomorrow morning",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "霧による遅延で到着が明朝になったと",
              "answer"
            ],
            [
              "否定疑問文の確認に対して正確に予定を修正しています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.negative-polarity",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "Ignore \"Yes\" on distractor A paired with homophone \"plane/plain\"; the correct response corrects the schedule directly.",
      "jaL1Trap": "否定疑問文で Yes に飛びつかず、flying/plane と同音の plain を引っかけに見抜いて「霧で遅延し明朝到着」という事実訂正を選びます。",
      "l1TrapMarks": [
        [
          "Ignore \"Yes\" on distractor A paired with homophone \"plane/plain\"",
          "cue"
        ],
        [
          "the correct response corrects the schedule directly",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "否定疑問文で Yes に飛びつかず",
          "cue"
        ],
        [
          "flying/plane と同音の plain を引っかけに見抜いて「霧で遅延し明朝到着」という事実訂正を選びます",
          "cue"
        ]
      ]
    },
    {
      "id": "f02-q28",
      "part": 2,
      "family": "f02-p2-28-when-box-office-subscribers",
      "number": 28,
      "audioSrc": "audio/toeic/mock02/f02-p2-q28.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "UK-F2",
      "promptText": "When does the theater box office open priority booking for season subscribers?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": "Indirect Pattern #6: Relative / Milestone Timing",
      "jaIndirectPattern": "間接応答⑥: 別の予定を基準にした時期回答",
      "skill": "part2.wh.when.indirect.milestone",
      "evidence": "Right after the artistic director announces the autumn lineup on Monday.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "options": [
        {
          "key": "A",
          "text": "Stack the empty cardboard boxes by the door.",
          "trapTag": "Double-Meaning Word (box)",
          "explain": "Trap: Shifts 'box office' (ticket counter) to shipping 'cardboard boxes'.",
          "jaExplain": "罠: チケット窓口（box office）の box を段ボール箱にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'box office' (ticket counter) to shipping 'cardboard boxes'",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "チケット窓口（box office）の box を段ボール箱にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Right after the artistic director announces the autumn lineup on Monday.",
          "trapTag": "Key · Event-Anchored Timing",
          "explain": "Correct: Answers 'When' naturally by anchoring ticket opening to Monday's lineup announcement.",
          "jaExplain": "正解: 月曜に芸術監督が秋の演目を発表した直後という、出来事を基準にした自然な時期回答です。",
          "explainMarks": [
            [
              "Answers 'When' naturally by anchoring ticket opening to Monday's lineup announcement",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "月曜に芸術監督が秋の演目を発表した直後という",
              "answer"
            ],
            [
              "出来事を基準にした自然な時期回答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Our online magazine subscription renewed automatically.",
          "trapTag": "Word Echo (subscribers/subscription)",
          "explain": "Trap: Echoes 'subscribers' with 'subscription' in a past remark about a magazine.",
          "jaExplain": "罠: subscribers から雑誌の定期購読（subscription）へ反復して逸らしています。",
          "explainMarks": [
            [
              "Echoes 'subscribers' with 'subscription' in a past remark about a magazine",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "subscribers から雑誌の定期購読（subscription）へ反復して逸らしています",
              "cue"
            ]
          ]
        }
      ],
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.polysemy-false-friend"
    },
    {
      "id": "f02-q29",
      "part": 2,
      "family": "f02-p2-29-stmt-research-park-apartments",
      "number": 29,
      "audioSrc": "audio/toeic/mock02/f02-p2-q29.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "US-F",
      "promptText": "The apartment complex next to the research park just lowered its monthly rent.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (物件情報の共有)",
      "indirectPattern": "Indirect Pattern #6: Relevant Follow-up Question",
      "jaIndirectPattern": "間接応答⑥: 関連条件を確認する返答",
      "skill": "part2.statement.housing-followup",
      "evidence": "Really? Does that rate apply to six-month corporate leases too?",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "Really? Does that rate apply to six-month corporate leases too?",
          "trapTag": "Key · Topic-Aligned Inquiry",
          "explain": "Correct: Reacts naturally to the rent drop and checks whether the lower rate covers short-term corporate leases.",
          "jaExplain": "正解: 家賃値下げの情報に対し、6か月の法人契約にも適用されるか確認する自然な反応です。",
          "explainMarks": [
            [
              "Reacts naturally to the rent drop and checks whether the lower rate covers short-term corporate leases",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "家賃値下げの情報に対し",
              "answer"
            ],
            [
              "6か月の法人契約にも適用されるか確認する自然な反応です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "You can park behind the visitor center for free.",
          "trapTag": "Double-Meaning Word (park)",
          "explain": "Trap: Shifts noun 'research park' (business campus) to verb 'park' (leave a car).",
          "jaExplain": "罠: 研究団地（research park）の park を駐車する動詞にすり替えています。",
          "explainMarks": [
            [
              "Shifts noun 'research park' (business campus) to verb 'park' (leave a car)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "研究団地（research park）の park を駐車する動詞にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I sent the recent survey results to HR.",
          "trapTag": "Sound-Alike Trap (rent/sent/recent)",
          "explain": "Trap: Stacks near-homophones of 'rent' ('sent', 'recent') into an unrelated HR update.",
          "jaExplain": "罠: rent と音の近い sent・recent を重ねて無関係な調査結果の報告にずらしています。",
          "explainMarks": [
            [
              "Stacks near-homophones of 'rent' ('sent', 'recent') into an unrelated HR update",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "rent と音の近い sent・recent を重ねて無関係な調査結果の報告にずらしています",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f02-q30",
      "part": 2,
      "family": "f02-p2-30-stmt-outdoor-concert-rain",
      "number": 30,
      "audioSrc": "audio/toeic/mock02/f02-p2-q30.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-M2",
      "replyVoiceKey": "AU-F",
      "promptText": "It looks like the outdoor charity concert might get rained out tonight.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (天候懸念)",
      "indirectPattern": "Indirect Pattern #6: Contingency Plan",
      "jaIndirectPattern": "間接応答⑥: 代替策・バックアップ案の共有",
      "skill": "part2.statement.contingency",
      "evidence": "Luckily, the civic auditorium is reserved as our backup venue.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "My commuter train runs every twenty minutes.",
          "trapTag": "Sound-Alike Trap (rained/train)",
          "explain": "Trap: Plays on the rhyme between 'rained' and 'train' to talk about commuting frequency.",
          "jaExplain": "罠: rained と train の類似音から通勤電車の運行間隔へずらした誤答です。",
          "explainMarks": [
            [
              "Plays on the rhyme between 'rained' and 'train' to talk about commuting frequency",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "rained と train の類似音から通勤電車の運行間隔へずらした誤答です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "He looked out the window during the speech.",
          "trapTag": "Word Echo (looks/looked, out)",
          "explain": "Trap: Echoes 'looks' and 'out' from 'looks like ... outdoor ... rained out' in a past narrative.",
          "jaExplain": "罠: looks と out を反復して過去の演説中の様子にすり替えています。",
          "explainMarks": [
            [
              "Echoes 'looks' and 'out' from 'looks like ..",
              "trap"
            ],
            [
              "rained out' in a past narrative",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "looks と out を反復して過去の演説中の様子にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Luckily, the civic auditorium is reserved as our backup venue.",
          "trapTag": "Key · Backup Venue Contingency",
          "explain": "Correct: Responds directly to the rain concern by sharing that an indoor backup hall is already booked.",
          "jaExplain": "正解: 雨天中止の懸念に対し、市民ホールを予備会場として確保済みだと的確に答えています。",
          "explainMarks": [
            [
              "Responds directly to the rain concern by sharing that an indoor backup hall is already booked",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "雨天中止の懸念に対し",
              "answer"
            ],
            [
              "市民ホールを予備会場として確保済みだと的確に答えています",
              "answer"
            ]
          ]
        }
      ],
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap"
    },
    {
      "id": "f02-q31",
      "part": 2,
      "family": "f02-p2-31-tag-spring-catalog-cover",
      "number": 31,
      "audioSrc": "audio/toeic/mock02/f02-p2-q31.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "AU-F",
      "promptText": "The design studio already finalized the spring catalog cover, didn't they?",
      "promptCategory": "Tag Question (..., didn't they?)",
      "jaPromptCategory": "付加疑問文 (..., didn't they?)",
      "indirectPattern": "Indirect Pattern #7: Pending Step Clarification",
      "jaIndirectPattern": "間接応答⑦: 最終確認待ちという進捗訂正",
      "skill": "part2.tag.indirect.pending",
      "evidence": "Almost, though marketing asked for one last color tweak on the logo.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "options": [
        {
          "key": "A",
          "text": "I can cover reception while you take lunch.",
          "trapTag": "Double-Meaning Word (cover)",
          "explain": "Trap: Switches noun 'catalog cover' (front page) to verb 'cover' (temporarily staff a desk).",
          "jaExplain": "罠: 表紙の cover を受付の代理対応（cover reception）へすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Switches noun 'catalog cover' (front page) to verb 'cover' (temporarily staff a desk)",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "表紙の cover を受付の代理対応（cover reception）へすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Almost, though marketing asked for one last color tweak on the logo.",
          "trapTag": "Key · Near-Completion Clarification",
          "explain": "Correct: Directly responds to the tag confirmation ('Almost') and explains the minor final revision requested by marketing.",
          "jaExplain": "正解: ほぼ完了しているものの、マーケティング部からロゴの色微調整を依頼されたと正確に現状を伝えています。",
          "explainMarks": [
            [
              "Directly responds to the tag confirmation ('Almost') and explains the minor final revision requested by marketing",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "ほぼ完了しているものの",
              "answer"
            ],
            [
              "マーケティング部からロゴの色微調整を依頼されたと正確に現状を伝えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "There is a natural hot spring near the lodge.",
          "trapTag": "Double-Meaning Word (spring)",
          "explain": "Trap: Shifts the season 'spring' (spring catalog) to a geothermal 'hot spring'.",
          "jaExplain": "罠: 季節の spring（春号）を温泉（hot spring）にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the season 'spring' (spring catalog) to a geothermal 'hot spring'",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "季節の spring（春号）を温泉（hot spring）にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ],
      "patternId": "p2.tag-question",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.polarity-reversal-seminegative"
    }
  ],
  "part3": [
    {
      "id": "f02-p3-01",
      "family": "f02-p3-01-ferry-vehicle-rebooking",
      "part": 3,
      "range": [
        32,
        34
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-01.mp3",
      "leadIn": "Questions 32 through 34 refer to the following conversation.",
      "accents": [
        "UK",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Good morning. I have a vehicle booking on the eleven fifteen Seabreeze Ferry to Portsmouth, under Graham Ellis. My client moved our site inspection up to eleven, so I'm hoping to switch to the nine thirty sailing.",
          "start": 5.08,
          "end": 18.06
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Sorry, Mr. Ellis, the car deck on the nine thirty vessel is completely full because of a regional cycling race today, with six cars on standby.",
          "start": 18.34,
          "end": 27.53
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "That puts me in a tight spot. Could I leave my car here and board on foot instead?",
          "start": 27.81,
          "end": 32.56
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Yes, we have plenty of foot-passenger seats on the nine thirty boat. Terminal parking is twelve dollars a day, and a free harbor shuttle meets every ferry at Pier Two.",
          "start": 32.84,
          "end": 42.36
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Perfect. Let's switch me to the nine thirty foot-passenger ticket, and I'll park in the terminal garage.",
          "start": 42.64,
          "end": 48.43
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Done. Here is your boarding pass, and I've refunded the forty-dollar vehicle surcharge to your card.",
          "start": 48.71,
          "end": 55.04
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q32",
          "family": "f02-q32-ferry-rebooking-purpose",
          "number": 32,
          "prompt": "Why is the man speaking with the woman?",
          "skill": "part3.purpose.paraphrase",
          "evidence": "My client moved our site inspection up to eleven, so I'm hoping to switch to the nine thirty sailing.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "To register his bicycle for a regional race",
              "explain": "Trap: The woman mentions a regional cycling race only as the reason the car deck is full, not because the man is competing.",
              "jaExplain": "罠: 地域の自転車レースは女性側が車両甲板の満席理由として挙げただけで、男性が出場するわけではありません。",
              "explainMarks": [
                [
                  "The woman mentions a regional cycling race only as the reason the car deck is full",
                  "cue"
                ],
                [
                  "not because the man is competing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地域の自転車レースは女性側が車両甲板の満席理由として挙げただけで",
                  "cue"
                ],
                [
                  "男性が出場するわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To dispute a parking fee at the terminal garage",
              "explain": "Trap: The twelve-dollar garage rate is later offered as a convenient option, not a billing complaint.",
              "jaExplain": "罠: ターミナル駐車場の12ドル料金は後半で女性が代替案として提示したもので、料金への苦情ではありません。",
              "explainMarks": [
                [
                  "The twelve-dollar garage rate is later offered as a convenient option",
                  "cue"
                ],
                [
                  "not a billing complaint",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ターミナル駐車場の12ドル料金は後半で女性が代替案として提示したもので",
                  "cue"
                ],
                [
                  "料金への苦情ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To move his ferry reservation to an earlier departure",
              "explain": "Correct: Paraphrases his opening request to switch from the 11:15 sailing to the 9:30 sailing after his client moved up the inspection.",
              "jaExplain": "正解: 顧客の現場視察が前倒しになったため11時15分発から9時30分発へ変更したいという冒頭の依頼の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases his opening request to switch from the 11:15 sailing to the 9:30 sailing after his client moved up the inspection",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "顧客の現場視察が前倒しになったため",
                  "answer"
                ],
                [
                  "11時15分発から9時30分発へ変更したいという冒頭の依頼の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To ask for directions to Pier Two in Portsmouth",
              "explain": "Trap: Pier Two comes up only later when the woman explains where the free harbor shuttle picks up arriving passengers.",
              "jaExplain": "罠: 第2桟橋は後半で女性がシャトルバス乗り場を案内した際に出た情報で、最初の来訪目的ではありません。",
              "explainMarks": [
                [
                  "Pier Two comes up only later when the woman explains where the free harbor shuttle picks up arriving passengers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2桟橋は後半で女性がシャトルバス乗り場を案内した際に出た情報で",
                  "cue"
                ],
                [
                  "最初の来訪目的ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.main-purpose-topic",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q33",
          "family": "f02-q33-ferry-car-deck-full",
          "number": 33,
          "prompt": "What problem does the woman mention about the nine thirty ferry?",
          "skill": "part3.detail.problem-paraphrase",
          "evidence": "the car deck on the nine thirty vessel is completely full because of a regional cycling race today",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "There is no remaining space for additional vehicles.",
              "explain": "Correct: Directly paraphrases 'the car deck on the nine thirty vessel is completely full'.",
              "jaExplain": "正解: 9時30分発の車両甲板が完全に満杯（completely full）であるという女性の説明の的確な言い換えです。",
              "explainMarks": [
                [
                  "Directly paraphrases 'the car deck on the nine thirty vessel is completely full'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9時30分発の車両甲板が完全に満杯（completely full）であるという女性の説明の的確な言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "All passenger seating has already been sold out.",
              "explain": "Wrong: Directly contradicted by the woman saying they have 'plenty of foot-passenger seats on the nine thirty boat'.",
              "jaExplain": "誤り: 女性は徒歩乗船用の座席は十分空いている（plenty of foot-passenger seats）と明言しており逆の内容です。",
              "explainMarks": [
                [
                  "Directly contradicted by the woman saying they have 'plenty of foot-passenger seats on the nine thirty boat'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "女性は徒歩乗船用の座席は十分空いている（plenty of foot-passenger seats）と明言しており",
                  "cue"
                ],
                [
                  "逆の内容です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The harbor shuttle service is suspended for the race.",
              "explain": "Wrong: She confirms a free harbor shuttle meets every ferry at Pier Two with no mention of suspension.",
              "jaExplain": "誤り: シャトルは毎便に接続して運行していると述べており、運休の事実はありません。",
              "explainMarks": [
                [
                  "She confirms a free harbor shuttle meets every ferry at Pier Two with no mention of suspension",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シャトルは毎便に接続して運行していると述べており",
                  "cue"
                ],
                [
                  "運休の事実はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A forty-dollar surcharge applies to same-day ticket changes.",
              "explain": "Trap: Reverses the forty-dollar figure, which is actually a vehicle surcharge being refunded to the man.",
              "jaExplain": "罠: 40ドルは変更手数料ではなく、車両積載をやめることで男性のカードへ返金される差額です。",
              "explainMarks": [
                [
                  "Reverses the forty-dollar figure",
                  "cue"
                ],
                [
                  "which is actually a vehicle surcharge being refunded to the man",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "40ドルは変更手数料ではなく",
                  "trap"
                ],
                [
                  "車両積載をやめることで男性のカードへ返金される差額です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q34",
          "family": "f02-q34-ferry-man-decision",
          "number": 34,
          "prompt": "What does the man decide to do?",
          "skill": "part3.action.closing-decision",
          "evidence": "Let's switch me to the nine thirty foot-passenger ticket, and I'll park in the terminal garage.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Keep his eleven fifteen booking and reschedule his meeting",
              "explain": "Wrong: He switches to the 9:30 sailing rather than delaying his client site inspection.",
              "jaExplain": "誤り: 11時15分便のまま視察を延期するのではなく、9時30分便へ切り替えています。",
              "explainMarks": [
                [
                  "He switches to the 9:30 sailing rather than delaying his client site inspection",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "11時15分便のまま視察を延期するのではなく",
                  "trap"
                ],
                [
                  "9時30分便へ切り替えています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Wait in the standby lane for a vehicle cancellation",
              "explain": "Trap: Six cars are already on standby, so he chooses to board on foot instead of waiting.",
              "jaExplain": "罠: すでに6台がキャンセル待ちのため、車両待機ではなく徒歩乗船を選んでいます。",
              "explainMarks": [
                [
                  "Six cars are already on standby",
                  "cue"
                ],
                [
                  "he chooses to board on foot instead of waiting",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに6台がキャンセル待ちのため",
                  "cue"
                ],
                [
                  "車両待機ではなく徒歩乗船を選んでいます",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Rent a company car near the Portsmouth business district",
              "explain": "Wrong: He plans to rely on the free harbor shuttle from Pier Two instead of renting a vehicle.",
              "jaExplain": "誤り: 対岸では無料の港湾シャトルを利用する見込みで、レンタカーを借りる決定はしていません。",
              "explainMarks": [
                [
                  "He plans to rely on the free harbor shuttle from Pier Two instead of renting a vehicle",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "対岸では無料の港湾シャトルを利用する見込みで",
                  "cue"
                ],
                [
                  "レンタカーを借りる決定はしていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Park at the terminal and board the earlier boat on foot",
              "explain": "Correct: Paraphrases his decision to take the 9:30 foot-passenger ticket and park in the terminal garage.",
              "jaExplain": "正解: ターミナル駐車場に車を停め、9時30分発に徒歩乗船する（foot-passenger ticket）という最終決定と一致します。",
              "explainMarks": [
                [
                  "Paraphrases his decision to take the 9:30 foot-passenger ticket and park in the terminal garage",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ターミナル駐車場に車を停め",
                  "answer"
                ],
                [
                  "9時30分発に徒歩乗船する（foot-passenger ticket）という最終決定と一致します",
                  "answer"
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
      "id": "f02-p3-02",
      "family": "f02-p3-02-rehab-shoulder-brace",
      "part": 3,
      "range": [
        35,
        37
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-02.mp3",
      "leadIn": "Questions 35 through 37 refer to the following conversation.",
      "accents": [
        "AU",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Oakridge Sports Rehab, Maya speaking. How can I help you?",
          "start": 5.24,
          "end": 8.45
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Hi Maya, it's Daniel Kowalski. During my shoulder exercises this morning, the fastening strap on my orthopedic brace ripped right off the buckle. I'll need a replacement before Friday's evaluation.",
          "start": 8.73,
          "end": 20.67
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Let me check your patient chart. Since you picked up that medium brace just fourteen days ago, it's covered under the ninety-day manufacturer defect warranty.",
          "start": 20.95,
          "end": 30.26
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "What a relief! So I won't need to file another insurance reimbursement claim?",
          "start": 30.54,
          "end": 34.65
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Not at all. We'll swap it free of charge. I'll hold a fresh medium unit at reception for you to grab before six tonight.",
          "start": 34.93,
          "end": 40.93
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "I'll stop by at five. Should I skip today's resistance-band stretches until then?",
          "start": 41.21,
          "end": 45.9
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Yes, stick to gentle swings today. I'll email you Dr. Lin's updated stretching diagrams this afternoon so you have the safe no-brace routine.",
          "start": 46.18,
          "end": 54.83
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q35",
          "family": "f02-q35-rehab-call-reason",
          "number": 35,
          "prompt": "Why is the man calling the rehabilitation clinic?",
          "skill": "part3.purpose.problem-statement",
          "evidence": "the fastening strap on my orthopedic brace ripped right off the buckle.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "To cancel his progress evaluation on Friday",
              "explain": "Trap: He mentions Friday's evaluation only to explain why he needs a working brace promptly, not to cancel it.",
              "jaExplain": "罠: 金曜日の経過評価は装具を早く交換したい理由として言及しただけで、キャンセルの依頼ではありません。",
              "explainMarks": [
                [
                  "He mentions Friday's evaluation only to explain why he needs a working brace promptly",
                  "cue"
                ],
                [
                  "not to cancel it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜日の経過評価は装具を早く交換したい理由として言及しただけで",
                  "cue"
                ],
                [
                  "キャンセルの依頼ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To report that a piece of his support equipment tore",
              "explain": "Correct: Paraphrases 'the fastening strap on my orthopedic brace ripped right off the buckle'.",
              "jaExplain": "正解: 今朝、整形外科用サポーターの固定ストラップがバックルからちぎれたという報告の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'the fastening strap on my orthopedic brace ripped right off the buckle'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "整形外科用サポーターの固定ストラップがバックルからちぎれたという報告の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To ask for a larger size of resistance band",
              "explain": "Trap: Resistance-band stretches are mentioned later in the call, and his brace size stays medium.",
              "jaExplain": "罠: ゴムバンド運動は終盤で触れただけでサイズ変更の要望ではなく、装具もMサイズのままです。",
              "explainMarks": [
                [
                  "Resistance-band stretches are mentioned later in the call",
                  "cue"
                ],
                [
                  "his brace size stays medium",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ゴムバンド運動は終盤で触れただけでサイズ変更の要望ではなく",
                  "trap"
                ],
                [
                  "装具もMサイズのままです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To check the status of an insurance reimbursement claim",
              "explain": "Trap: He asks whether he will need to file a new claim for a replacement, not about an existing claim's status.",
              "jaExplain": "罠: 新たに保険請求を出す必要があるか確認しただけで、申請済み請求の進捗照会ではありません。",
              "explainMarks": [
                [
                  "He asks whether he will need to file a new claim for a replacement",
                  "cue"
                ],
                [
                  "not about an existing claim's status",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新たに保険請求を出す必要があるか確認しただけで",
                  "cue"
                ],
                [
                  "申請済み請求の進捗照会ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.main-purpose-topic",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q36",
          "family": "f02-q36-rehab-warranty-detail",
          "number": 36,
          "prompt": "What does the woman explain about replacing the brace?",
          "skill": "part3.detail.policy-paraphrase",
          "evidence": "it's covered under the ninety-day manufacturer defect warranty.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "The clinic must special-order a medium unit from the supplier.",
              "explain": "Wrong: She already has a fresh medium unit available to hold at reception for pickup today.",
              "jaExplain": "誤り: クリニックにMサイズの在庫があり、今日中に受付へ取り置きできると述べています。",
              "explainMarks": [
                [
                  "She already has a fresh medium unit available to hold at reception for pickup today",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クリニックにMサイズの在庫があり",
                  "cue"
                ],
                [
                  "今日中に受付へ取り置きできると述べています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Dr. Lin must inspect the damaged buckle first.",
              "explain": "Wrong: Maya can swap it out directly at reception without requiring Dr. Lin's prior inspection.",
              "jaExplain": "誤り: リン医師の事前確認が必要とは述べておらず、受付でそのまま交換できます。",
              "explainMarks": [
                [
                  "Maya can swap it out directly at reception without requiring Dr. Lin's prior inspection",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リン医師の事前確認が必要とは述べておらず",
                  "cue"
                ],
                [
                  "受付でそのまま交換できます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The man must mail the torn strap back within fourteen days.",
              "explain": "Trap: Distorts 'fourteen days', which is how long ago Daniel picked up the original brace.",
              "jaExplain": "罠: 14日間は最初の装具を受け取ってからの経過日数であり、郵送返却の期限ではありません。",
              "explainMarks": [
                [
                  "Distorts 'fourteen days'",
                  "cue"
                ],
                [
                  "which is how long ago Daniel picked up the original brace",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "14日間は最初の装具を受け取ってからの経過日数であり",
                  "cue"
                ],
                [
                  "郵送返却の期限ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It will be exchanged at no cost under the maker's warranty.",
              "explain": "Correct: Combines 'covered under the ninety-day manufacturer defect warranty' and 'swap it free of charge'.",
              "jaExplain": "正解: 90日間のメーカー不良保証対象であるため無料（free of charge）で交換できるという説明と一致します。",
              "explainMarks": [
                [
                  "Combines 'covered under the ninety-day manufacturer defect warranty' and 'swap it free of charge'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "90日間のメーカー不良保証対象であるため",
                  "answer"
                ],
                [
                  "無料（free of charge）で交換できるという説明と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q37",
          "family": "f02-q37-rehab-woman-followup",
          "number": 37,
          "prompt": "What will the woman send to the man this afternoon?",
          "skill": "part3.action.closing-promise",
          "evidence": "I'll email you Dr. Lin's updated stretching diagrams this afternoon so you have the safe no-brace routine.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Illustrated instructions for brace-free exercises",
              "explain": "Correct: Paraphrases 'Dr. Lin's updated stretching diagrams ... so you have the safe no-brace routine'.",
              "jaExplain": "正解: 装具なしでも安全にできる最新ストレッチ図解（updated stretching diagrams）をメール送付する予定の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'Dr. Lin's updated stretching diagrams ..",
                  "answer"
                ],
                [
                  "so you have the safe no-brace routine'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "装具なしでも安全にできる最新ストレッチ図解（updated stretching diagrams）をメール送付する予定の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A warranty claim receipt for his insurer",
              "explain": "Wrong: Maya explicitly confirmed he does not need to file any insurance claim.",
              "jaExplain": "誤り: 保険会社への請求手続きは不要と明確に否定しています。",
              "explainMarks": [
                [
                  "Maya explicitly confirmed he does not need to file any insurance claim",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保険会社への請求手続きは不要と明確に否定しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A reminder text for Friday's appointment time",
              "explain": "Trap: Echoes Friday's evaluation, but she promises to email stretching diagrams rather than an appointment text.",
              "jaExplain": "罠: 金曜日の経過評価に引っかけた誤答で、午後送るのは予約リマインダーではなく運動の図解資料です。",
              "explainMarks": [
                [
                  "Echoes Friday's evaluation",
                  "trap"
                ],
                [
                  "she promises to email stretching diagrams rather than an appointment text",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜日の経過評価に引っかけた誤答で",
                  "cue"
                ],
                [
                  "午後送るのは予約リマインダーではなく運動の図解資料です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A digital copy of his medical chart",
              "explain": "Trap: Echoes 'patient chart' from Maya's earlier lookup, which she never offers to send.",
              "jaExplain": "罠: 患者カルテ（patient chart）はMayaが保証期間を確認するために開いただけで送付物ではありません。",
              "explainMarks": [
                [
                  "Echoes 'patient chart' from Maya's earlier lookup",
                  "trap"
                ],
                [
                  "which she never offers to send",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "患者カルテ（patient chart）はMayaが保証期間を確認するため",
                  "cue"
                ],
                [
                  "に開いただけで送付物ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 6
        }
      ]
    },
    {
      "id": "f02-p3-03",
      "family": "f02-p3-03-symphony-program-intermission",
      "part": 3,
      "range": [
        38,
        40
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-03.mp3",
      "leadIn": "Questions 38 through 40 refer to the following conversation.",
      "accents": [
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Evelyn, did you see the message from Saturday's guest conductor?",
          "start": 4.67,
          "end": 8.36
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Not yet, I've been up in the lighting booth checking stage cues. Did she change the encore?",
          "start": 8.64,
          "end": 13.78
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "No, the repertoire is unchanged, but she wants the orchestra to play straight through without an intermission.",
          "start": 14.06,
          "end": 19.86
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Wait, the concert programs we approved yesterday list a twenty-minute intermission after the violin concerto. I'll email our print vendor after lunch to revise the booklet.",
          "start": 20.14,
          "end": 29.59
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "We only have until noon to stop the print shop.",
          "start": 29.87,
          "end": 32.93
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Oh, it's already eleven twenty! I'll phone the press manager right now and send over the corrected page proof.",
          "start": 33.21,
          "end": 39.5
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Thanks. Meanwhile, I'll head downstairs to tell the usher captain and lobby cafe manager not to set up intermission beverage tables.",
          "start": 39.78,
          "end": 47.43
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q38",
          "family": "f02-q38-symphony-workplace-inference",
          "number": 38,
          "prompt": "Where most likely do the speakers work?",
          "skill": "part3.inference.workplace",
          "evidence": "Not yet, I've been up in the lighting booth checking stage cues.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "At a commercial printing company",
              "explain": "Trap: The print shop is an external vendor Evelyn must call, not where the speakers work.",
              "jaExplain": "罠: 印刷所は外部発注先（print vendor）であり、話者2人の勤務先ではありません。",
              "explainMarks": [
                [
                  "The print shop is an external vendor Evelyn must call",
                  "cue"
                ],
                [
                  "not where the speakers work",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷所は外部発注先（print vendor）であり",
                  "cue"
                ],
                [
                  "話者2人の勤務先ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At a musical instrument repair shop",
              "explain": "Trap: A violin concerto is part of the concert repertoire, not an instrument being repaired.",
              "jaExplain": "罠: バイオリン協奏曲は演目名であり、楽器修理店の文脈ではありません。",
              "explainMarks": [
                [
                  "A violin concerto is part of the concert repertoire",
                  "cue"
                ],
                [
                  "not an instrument being repaired",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バイオリン協奏曲は演目名であり",
                  "cue"
                ],
                [
                  "楽器修理店の文脈ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At a concert hall",
              "explain": "Correct: Clues include 'guest conductor', 'lighting booth checking stage cues', 'concert programs', 'usher captain', and 'lobby cafe'.",
              "jaExplain": "正解: 客演指揮者・照明ブース・舞台の進行合図・案内係の責任者・ロビーカフェなどからコンサートホール勤務と特定できます。",
              "explainMarks": [
                [
                  "Clues include 'guest conductor'",
                  "answer"
                ],
                [
                  "'lighting booth checking stage cues'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "客演指揮者・照明ブース・舞台の進行合図・案内係の責任者・ロビーカフェなどからコンサートホール勤務と特定できます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "At a radio broadcasting station",
              "explain": "Wrong: Ushers, lobby beverage tables, and printed programs point to a live concert venue rather than a broadcast studio.",
              "jaExplain": "誤り: 案内係やロビーの休憩用ドリンク設営、配布プログラムは生演奏会場の特徴であり放送局ではありません。",
              "explainMarks": [
                [
                  "lobby beverage tables",
                  "cue"
                ],
                [
                  "printed programs point to a live concert venue rather than a broadcast studio",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "案内係やロビーの休憩用ドリンク設営",
                  "cue"
                ],
                [
                  "配布プログラムは生演奏会場の特徴であり放送局ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-role-location",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q39",
          "family": "f02-q39-symphony-intention-noon",
          "number": 39,
          "prompt": "Why does the man say, \"We only have until noon to stop the print shop.\"?",
          "skill": "part3.intention.implied-urgency",
          "evidence": "We only have until noon to stop the print shop.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "B",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "To complain that the print shop closes early on Saturdays",
              "explain": "Wrong: Noon is the cutoff before the press run starts today, not a Saturday closing complaint.",
              "jaExplain": "誤り: 正午は本日の印刷開始前の停止締切であり、土曜の早じまいへの不満ではありません。",
              "explainMarks": [
                [
                  "Noon is the cutoff before the press run starts today",
                  "cue"
                ],
                [
                  "not a Saturday closing complaint",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "正午は本日の印刷開始前の停止締切であり",
                  "cue"
                ],
                [
                  "土曜の早じまいへの不満ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To warn that waiting until after lunch will be too late to edit the programs",
              "explain": "Correct: Directly counters Evelyn's suggestion to email the vendor 'after lunch', prompting her to phone immediately since it is already 11:20.",
              "jaExplain": "正解: 昼食後にメールするというEvelynの案では間に合わず、今すぐ印刷を止める必要があると促す意図です。",
              "explainMarks": [
                [
                  "Directly counters Evelyn's suggestion to email the vendor 'after lunch'",
                  "answer"
                ],
                [
                  "prompting her to phone immediately since it is already 11:20.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昼食後にメールするというEvelynの案では間に合わず",
                  "answer"
                ],
                [
                  "今すぐ印刷を止める必要があると促す意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To remind Evelyn to pick up the finished booklets before noon",
              "explain": "Wrong: They want to halt and correct the print run rather than collect finished booklets.",
              "jaExplain": "誤り: 完成品の受け取りではなく、誤った休憩記載のまま印刷されるのを止める目的です。",
              "explainMarks": [
                [
                  "They want to halt and correct the print run rather than collect finished booklets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "完成品の受け取りではなく",
                  "trap"
                ],
                [
                  "誤った休憩記載のまま印刷されるのを止める目的です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To suggest cancelling the printed concert programs altogether",
              "explain": "Wrong: Evelyn still plans to send over a corrected page proof, not abandon printed programs.",
              "jaExplain": "誤り: プログラム配布を中止するのではなく、修正版ゲラを送って刷り直す流れです。",
              "explainMarks": [
                [
                  "Evelyn still plans to send over a corrected page proof",
                  "cue"
                ],
                [
                  "not abandon printed programs",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "プログラム配布を中止するのではなく",
                  "trap"
                ],
                [
                  "修正版ゲラを送って刷り直す流れです",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 4
        },
        {
          "id": "f02-q40",
          "family": "f02-q40-symphony-man-next-action",
          "number": 40,
          "prompt": "What does the man say he will do next?",
          "skill": "part3.action.speaker-attribution",
          "evidence": "I'll head downstairs to tell the usher captain and lobby cafe manager not to set up intermission beverage tables.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Inform venue staff so they skip intermission setup",
              "explain": "Correct: Paraphrases his closing plan to tell the usher captain and lobby cafe manager not to set up intermission beverage tables.",
              "jaExplain": "正解: 休憩用ドリンク卓を出さないよう案内係の責任者とロビーカフェ責任者へ伝えに行くという最終発言の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases his closing plan to tell the usher captain and lobby cafe manager not to set up intermission beverage tables",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "休憩用ドリンク卓を出さないよう案内係の責任者とロビーカフェ責任者へ伝えに行くという最終発言の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call the press manager to delay the booklet run",
              "explain": "Trap: Speaker swap! Evelyn (the woman) is phoning the press manager, not the man.",
              "jaExplain": "罠: 印刷所の責任者に電話するのは女性のEvelynであり、話者の取り違えです。",
              "explainMarks": [
                [
                  "Speaker swap! Evelyn (the woman) is phoning the press manager",
                  "cue"
                ],
                [
                  "not the man",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷所の責任者に電話するのは女性のEvelynであり",
                  "cue"
                ],
                [
                  "話者の取り違えです",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Return to the lighting booth to adjust stage cues",
              "explain": "Trap: Evelyn had just been in the lighting booth earlier; the man is heading downstairs to the lobby.",
              "jaExplain": "罠: 照明ブースで作業していたのは女性であり、男性は階下の案内・カフェ担当へ向かいます。",
              "explainMarks": [
                [
                  "Evelyn had just been in the lighting booth earlier",
                  "cue"
                ],
                [
                  "the man is heading downstairs to the lobby",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "照明ブースで作業していたのは女性であり",
                  "cue"
                ],
                [
                  "男性は階下の案内・カフェ担当へ向かいます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Reply to the guest conductor to request a short break",
              "explain": "Wrong: They accept the conductor's no-intermission request and adjust operations around it.",
              "jaExplain": "誤り: 客演指揮者の休憩なし方針を受け入れて会場側を調整しており、休憩を交渉し直す話ではありません。",
              "explainMarks": [
                [
                  "They accept the conductor's no-intermission request and adjust operations around it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "客演指揮者の休憩なし方針を受け入れて会場側を調整しており",
                  "cue"
                ],
                [
                  "休憩を交渉し直す話ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 6
        }
      ]
    },
    {
      "id": "f02-p3-04",
      "family": "f02-p3-04-bottling-loose-caps-3spk",
      "part": 3,
      "range": [
        41,
        43
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock02/f02-p3-04.mp3",
      "leadIn": "Questions 41 through 43 refer to the following conversation with three speakers.",
      "accents": [
        "US",
        "UK",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman (Elena)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Gareth and Raj, our Line Two sensor just flagged Batch four zero nine because bottles are leaving the capping station with loose metal seals.",
          "start": 6.03,
          "end": 14.01
        },
        {
          "speaker": "Man 1 (Gareth)",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "I checked the torque head right after the alarm tripped. The rubber grip pads inside the chuck have worn down unevenly, so they aren't twisting the caps tight enough.",
          "start": 14.29,
          "end": 22.87
        },
        {
          "speaker": "Man 2 (Raj)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "We already shrink-wrapped forty crates from that batch, and the grocery chain's truck arrives at six tomorrow morning.",
          "start": 23.15,
          "end": 28.98
        },
        {
          "speaker": "Woman (Elena)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "We can't ship leaky bottles. Gareth, are there spare grip pads in Maintenance Cage B?",
          "start": 29.26,
          "end": 35.35
        },
        {
          "speaker": "Man 1 (Gareth)",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Yes, two fresh sets arrived last week. Give me twenty minutes to swap them out and recalibrate the torque.",
          "start": 35.63,
          "end": 41.98
        },
        {
          "speaker": "Woman (Elena)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Great. Raj, please pull two temporary inspectors from Line One to unwrap those forty crates and hand-check every seal while I update the shipping manifest.",
          "start": 42.26,
          "end": 52.34
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q41",
          "family": "f02-q41-bottling-problem",
          "number": 41,
          "prompt": "What problem are the speakers addressing on Line Two?",
          "skill": "part3.purpose.3speaker-problem",
          "evidence": "bottles are leaving the capping station with loose metal seals.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "The supermarket delivery truck arrived ahead of schedule.",
              "explain": "Trap: Raj notes the grocery chain's truck arrives at 6:00 A.M. tomorrow, which sets a deadline rather than being today's defect.",
              "jaExplain": "罠: スーパー向けの配送トラックは明朝6時到着予定という期限条件であり、発生した不具合ではありません。",
              "explainMarks": [
                [
                  "Raj notes the grocery chain's truck arrives at 6:00 A.M. tomorrow",
                  "cue"
                ],
                [
                  "which sets a deadline rather than being today's defect",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スーパー向けの配送トラックは明朝6時到着予定という期限条件であり",
                  "cue"
                ],
                [
                  "発生した不具合ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The shrink-wrap machine tore forty beverage crates.",
              "explain": "Trap: Distorts Raj's remark that forty crates were already shrink-wrapped and must now be unwrapped for inspection.",
              "jaExplain": "罠: 40ケースは梱包機で破れたのではなく、すでにシュリンク包装済みのため再検品が必要になった状態です。",
              "explainMarks": [
                [
                  "Distorts Raj's remark that forty crates were already shrink-wrapped and must now be unwrapped for inspection",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "40ケースは梱包機で破れたのではなく",
                  "trap"
                ],
                [
                  "すでにシュリンク包装済みのため再検品が必要になった状態です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A quality sensor alarm failed to trigger during production.",
              "explain": "Wrong: Elena explicitly states the Line Two sensor DID flag Batch 409 and Gareth confirms the alarm tripped.",
              "jaExplain": "誤り: センサーは正常に作動して警報を鳴らしており、センサー故障ではありません。",
              "explainMarks": [
                [
                  "Elena explicitly states the Line Two sensor DID flag Batch 409 and Gareth confirms the alarm tripped",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "センサーは正常に作動して警報を鳴らしており",
                  "cue"
                ],
                [
                  "センサー故障ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bottle caps are not being fastened tightly enough.",
              "explain": "Correct: Paraphrases 'loose metal seals' and Gareth's explanation that the pads 'aren't twisting the caps tight enough'.",
              "jaExplain": "正解: 金属キャップの密閉が緩い（loose metal seals / aren't twisting the caps tight enough）という不良の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'loose metal seals' and Gareth's explanation that the pads 'aren't twisting the caps tight enough'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金属キャップの密閉が緩い（loose metal seals / aren't twisting the caps tight enough）という不良の言い換えです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q42",
          "family": "f02-q42-bottling-gareth-cause",
          "number": 42,
          "prompt": "According to Gareth, what caused the defect?",
          "skill": "part3.detail.3speaker-attribution",
          "evidence": "The rubber grip pads inside the chuck have worn down unevenly, so they aren't twisting the caps tight enough.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Incorrect glass bottle sizes delivered by a supplier",
              "explain": "Wrong: The bottles themselves are never blamed; the fault lies inside the capping chuck.",
              "jaExplain": "誤り: ボトルのサイズ不良ではなく、キャッパー内部の部品摩耗が原因です。",
              "explainMarks": [
                [
                  "The bottles themselves are never blamed",
                  "trap"
                ],
                [
                  "the fault lies inside the capping chuck",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ボトルのサイズ不良ではなく",
                  "trap"
                ],
                [
                  "キャッパー内部の部品摩耗が原因です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A shortage of spare maintenance parts in Cage B",
              "explain": "Wrong: Gareth confirms two fresh sets of spare grip pads arrived in Maintenance Cage B last week.",
              "jaExplain": "誤り: 交換用パッドは先週2セット入荷済みと述べており、部品不足ではありません。",
              "explainMarks": [
                [
                  "Gareth confirms two fresh sets of spare grip pads arrived in Maintenance Cage B last week",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用パッドは先週2セット入荷済みと述べており",
                  "cue"
                ],
                [
                  "部品不足ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Worn rubber pads inside the capping mechanism",
              "explain": "Correct: Directly paraphrases Gareth's diagnosis that 'the rubber grip pads inside the chuck have worn down unevenly'.",
              "jaExplain": "正解: チャック内部のゴム製グリップパッドが不均一に摩耗したというGarethの原因特定と一致します。",
              "explainMarks": [
                [
                  "Directly paraphrases Gareth's diagnosis that 'the rubber grip pads inside the chuck have worn down unevenly'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "チャック内部のゴム製グリップパッドが不均一に摩耗したというGarethの原因特定と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An error on the updated shipping manifest",
              "explain": "Trap: Updating the shipping manifest is Elena's upcoming task, not the cause of the loose caps.",
              "jaExplain": "罠: 配送明細（shipping manifest）の更新はElenaがこれから行う作業であり原因ではありません。",
              "explainMarks": [
                [
                  "Updating the shipping manifest is Elena's upcoming task",
                  "cue"
                ],
                [
                  "not the cause of the loose caps",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送明細（shipping manifest）の更新はElenaがこれから行う作業であり",
                  "cue"
                ],
                [
                  "原因ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q43",
          "family": "f02-q43-bottling-raj-assignment",
          "number": 43,
          "prompt": "What does Elena ask Raj to do?",
          "skill": "part3.action.3speaker-attribution",
          "evidence": "Raj, please pull two temporary inspectors from Line One to unwrap those forty crates and hand-check every seal",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Replace the grip pads and recalibrate the torque head",
              "explain": "Trap: Speaker attribution swap! Gareth is performing the twenty-minute pad replacement and torque recalibration.",
              "jaExplain": "罠: パッド交換とトルク再調整を担当するのはGarethであり、話者の取り違えです。",
              "explainMarks": [
                [
                  "Speaker attribution swap! Gareth is performing the twenty-minute pad replacement and torque recalibration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パッド交換とトルク再調整を担当するのはGarethであり",
                  "cue"
                ],
                [
                  "話者の取り違えです",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Reassign workers from Line One to inspect the wrapped crates",
              "explain": "Correct: Directly paraphrases Elena's instruction to Raj to pull two temporary inspectors from Line One to unwrap and hand-check the forty crates.",
              "jaExplain": "正解: 第1ラインから臨時検査員2名を回し、包装済み40ケースのキャップを手作業で確認するようRajに指示しています。",
              "explainMarks": [
                [
                  "Directly paraphrases Elena's instruction to Raj to pull two temporary inspectors from Line One to unwrap and hand-check the forty crates",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第1ラインから臨時検査員2名を回し",
                  "answer"
                ],
                [
                  "包装済み40ケースのキャップを手作業で確認するようRajに指示しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Call the grocery chain to postpone tomorrow's delivery",
              "explain": "Wrong: They aim to inspect the crates and fix the line in time for the 6:00 A.M. truck rather than postpone delivery.",
              "jaExplain": "誤り: 明朝6時の出荷に間に合わせるべく検品・修理を進めており、配送延期の連絡は指示していません。",
              "explainMarks": [
                [
                  "They aim to inspect the crates and fix the line in time for the 6:00 A.M. truck",
                  "cue"
                ],
                [
                  "rather than postpone delivery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "明朝6時の出荷に間に合わせるべく検品・修理を進めており",
                  "cue"
                ],
                [
                  "配送延期の連絡は指示していません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Update the batch numbers on the shipping manifest",
              "explain": "Trap: Speaker attribution swap! Elena says she herself ('while I update the shipping manifest') will handle the manifest.",
              "jaExplain": "罠: 出荷明細の更新はElena自身が行うと述べており、Rajへの指示ではありません。",
              "explainMarks": [
                [
                  "Speaker attribution swap! Elena says she herself ('while I update the shipping manifest') will handle the manifest",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出荷明細の更新はElena自身が行うと述べており",
                  "cue"
                ],
                [
                  "Rajへの指示ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f02-p3-05",
      "family": "f02-p3-05-treasury-currency-wire",
      "part": 3,
      "range": [
        44,
        46
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-05.mp3",
      "leadIn": "Questions 44 through 46 refer to the following conversation.",
      "accents": [
        "CA",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Priya, I just spotted a problem on our outgoing wire payment to Helvetia Optics in Zurich.",
          "start": 4.87,
          "end": 9.7
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Oh no, what happened, Nathan? Didn't procurement verify their banking details before uploading the invoice?",
          "start": 9.98,
          "end": 17.2
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "The account number is fine, but the bank's automated template defaulted to United States dollars instead of Swiss francs, which triggers a three percent conversion fee.",
          "start": 17.48,
          "end": 26.3
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Good catch. Should we pause the transfer and bring the vendor profile fix to Monday's finance committee meeting?",
          "start": 26.58,
          "end": 32.55
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "The early-payment discount expires at five today.",
          "start": 32.83,
          "end": 35.86
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Right, that's two thousand francs we can't lose. I'll log into the treasury portal now to cancel the dollar wire and submit a corrected transfer in Swiss francs.",
          "start": 36.14,
          "end": 45.53
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Great. I'll email the accounts receivable clerk in Zurich right away with the new reference code.",
          "start": 45.81,
          "end": 50.08
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q44",
          "family": "f02-q44-treasury-currency-error",
          "number": 44,
          "prompt": "What error did Nathan discover on the outgoing wire transfer?",
          "skill": "part3.detail.error-paraphrase",
          "evidence": "the bank's automated template defaulted to United States dollars instead of Swiss francs",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "The payment was configured in the wrong currency.",
              "explain": "Correct: Paraphrases that the automated template defaulted to United States dollars instead of Swiss francs.",
              "jaExplain": "正解: 自動テンプレートがスイスフランではなく米ドル設定になっていたという通貨ミスの言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases that the automated template defaulted to United States dollars instead of Swiss francs",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自動テンプレートがスイスフランではなく米ドル設定になっていたという通貨ミスの言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The supplier's bank account number was typed incorrectly.",
              "explain": "Wrong: Explicitly negated when Nathan states 'The account number is fine'.",
              "jaExplain": "誤り: 口座番号は問題ない（The account number is fine）と明示的に否定されています。",
              "explainMarks": [
                [
                  "Explicitly negated when Nathan states 'The account number is fine'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "口座番号は問題ない（The account number is fine）と明示的に否定されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Procurement forgot to upload the Zurich invoice.",
              "explain": "Wrong: The invoice is already in the outgoing wire queue; only the currency field defaulted wrongly.",
              "jaExplain": "誤り: 請求書自体はすでに送金待ちに入っており、アップロード漏れではありません。",
              "explainMarks": [
                [
                  "The invoice is already in the outgoing wire queue",
                  "cue"
                ],
                [
                  "only the currency field defaulted wrongly",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求書自体はすでに送金待ちに入っており",
                  "cue"
                ],
                [
                  "アップロード漏れではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The transfer amount exceeded the committee's approval limit.",
              "explain": "Trap: Echoes 'finance committee', which Priya only mentioned as a possible Monday meeting to fix the profile.",
              "jaExplain": "罠: 財務委員会は月曜の定例会として触れられただけで、承認上限超過の話ではありません。",
              "explainMarks": [
                [
                  "Echoes 'finance committee'",
                  "trap"
                ],
                [
                  "which Priya only mentioned as a possible Monday meeting to fix the profile",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "財務委員会は月曜の定例会として触れられただけで",
                  "cue"
                ],
                [
                  "承認上限超過の話ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q45",
          "family": "f02-q45-treasury-intention-discount",
          "number": 45,
          "prompt": "What does Nathan imply when he says, \"The early-payment discount expires at five today.\"?",
          "skill": "part3.intention.implied-deadline",
          "evidence": "The early-payment discount expires at five today.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "C",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "They should ask the supplier to extend the invoice due date.",
              "explain": "Wrong: Neither speaker asks Zurich for an extension; Priya immediately fixes the transfer today.",
              "jaExplain": "誤り: 取引先に期限延長を頼む意図ではなく、当日中に正しい送金を完了させる判断につながっています。",
              "explainMarks": [
                [
                  "Neither speaker asks Zurich for an extension",
                  "trap"
                ],
                [
                  "Priya immediately fixes the transfer today",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "取引先に期限延長を頼む意図ではなく",
                  "trap"
                ],
                [
                  "当日中に正しい送金を完了させる判断につながっています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The finance committee meeting has been moved to five o'clock.",
              "explain": "Trap: Confuses the 5:00 P.M. discount expiration with the Monday finance committee schedule.",
              "jaExplain": "罠: 5時は早期支払割引の終了時刻であり、財務委員会の時刻変更ではありません。",
              "explainMarks": [
                [
                  "Confuses the 5:00 P.M. discount expiration with the Monday finance committee schedule",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5時は早期支払割引の終了時刻であり",
                  "cue"
                ],
                [
                  "財務委員会の時刻変更ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "They must fix and resend the payment today instead of waiting until Monday.",
              "explain": "Correct: Pushes back on Priya's suggestion to wait for Monday's meeting so they do not forfeit the 2,000-franc early-payment discount.",
              "jaExplain": "正解: 月曜の会議まで待つと2,000フランの早期割引を失うため、今日5時までに修正送金すべきだと示す意図です。",
              "explainMarks": [
                [
                  "Pushes back on Priya's suggestion to wait for Monday's meeting so they do not forfeit the 2,000-franc early-payment discount",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月曜の会議まで待つと2,000フランの早期割引を失うため",
                  "answer"
                ],
                [
                  "今日5時までに修正送金すべきだと示す意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The banking portal shuts down automatically after five.",
              "explain": "Wrong: The 5:00 cutoff applies to the supplier's early-payment discount, not to portal maintenance hours.",
              "jaExplain": "誤り: 5時で終了するのは早期支払割引であり、銀行ポータルの稼働終了ではありません。",
              "explainMarks": [
                [
                  "The 5:00 cutoff applies to the supplier's early-payment discount",
                  "cue"
                ],
                [
                  "not to portal maintenance hours",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "5時で終了するのは早期支払割引であり",
                  "cue"
                ],
                [
                  "銀行ポータルの稼働終了ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 4
        },
        {
          "id": "f02-q46",
          "family": "f02-q46-treasury-nathan-action",
          "number": 46,
          "prompt": "What will Nathan do next?",
          "skill": "part3.action.speaker-attribution",
          "evidence": "I'll email the accounts receivable clerk in Zurich right away with the new reference code.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Cancel the pending dollar wire in the treasury portal",
              "explain": "Trap: Speaker swap! Priya says she will log into the treasury portal to cancel and resubmit the wire.",
              "jaExplain": "罠: ポータルで米ドル送金を取消・再実行するのはPriyaであり、Nathanの担当ではありません。",
              "explainMarks": [
                [
                  "Speaker swap! Priya says she will log into the treasury portal to cancel and resubmit the wire",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ポータルで米ドル送金を取消・再実行するのはPriyaであり",
                  "cue"
                ],
                [
                  "Nathanの担当ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Ask procurement to double-check the supplier's bank routing number",
              "explain": "Wrong: Nathan already confirmed the account number is accurate.",
              "jaExplain": "誤り: 口座番号は正しいと確認済みで、購買部へ再照会する予定はありません。",
              "explainMarks": [
                [
                  "Nathan already confirmed the account number is accurate",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "口座番号は正しいと確認済みで",
                  "cue"
                ],
                [
                  "購買部へ再照会する予定はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Prepare a conversion-fee report for Monday's finance committee",
              "explain": "Trap: Combines the 3% fee and Monday's committee into a task nobody agrees to do.",
              "jaExplain": "罠: 3%の手数料と月曜の委員会を結びつけた本文にない組み合わせで、報告書作成の合意はありません。",
              "explainMarks": [
                [
                  "Combines the 3% fee and Monday's committee into a task nobody agrees to do",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3%の手数料と月曜の委員会を結びつけた本文にない組み合わせで",
                  "cue"
                ],
                [
                  "報告書作成の合意はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Send the updated payment reference to the supplier's billing clerk",
              "explain": "Correct: Paraphrases Nathan's final promise to email the accounts receivable clerk in Zurich with the new reference code.",
              "jaExplain": "正解: 新しい参照番号をチューリッヒの売掛担当（accounts receivable clerk）へすぐメール連絡するという発言の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases Nathan's final promise to email the accounts receivable clerk in Zurich with the new reference code",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新しい参照番号をチューリッヒの売掛担当（accounts receivable clerk）へすぐメール連絡するという発言の言い換えです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 6
        }
      ]
    },
    {
      "id": "f02-p3-06",
      "family": "f02-p3-06-bistro-express-lunch",
      "part": 3,
      "range": [
        47,
        49
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-06.mp3",
      "leadIn": "Questions 47 through 49 refer to the following conversation.",
      "accents": [
        "UK",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Oliver, are we ready for Monday's launch of our weekday express lunch menu? The nearby law offices have already been calling about it.",
          "start": 5.54,
          "end": 13.06
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "The soup and grain bowls are set, Sophie, but I'm worried about our wood-fired flatbreads. Baking raw dough takes twelve minutes, which could jam the oven during the twelve to one thirty rush.",
          "start": 13.34,
          "end": 24.81
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "What if your prep cooks par-bake the crusts halfway at eleven thirty so finishing each order only takes three minutes?",
          "start": 25.09,
          "end": 31.87
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "That would cut ticket times dramatically. Still, waiting for servers to bring paper checks can slow table turnover too.",
          "start": 32.15,
          "end": 39.28
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "I'm placing printed QR codes on every table stand so diners can scan and pay electronically from their phones whenever they finish.",
          "start": 39.56,
          "end": 47.39
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Clever. Let me run a timed kitchen trial with the half-baked flatbreads tomorrow at eleven before we send the lunch cards to the printer.",
          "start": 47.67,
          "end": 55.48
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q47",
          "family": "f02-q47-bistro-oliver-concern",
          "number": 47,
          "prompt": "What concern does Oliver raise about the express lunch menu?",
          "skill": "part3.detail.concern-paraphrase",
          "evidence": "Baking raw dough takes twelve minutes, which could jam the oven during the twelve to one thirty rush.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "The seasonal soup ingredients have not been delivered yet.",
              "explain": "Wrong: Oliver explicitly says the soup and grain bowls are 'set'.",
              "jaExplain": "誤り: スープとグレインボウルは準備完了（set）と明言しています。",
              "explainMarks": [
                [
                  "Oliver explicitly says the soup and grain bowls are 'set'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スープとグレインボウルは準備完了（set）と明言しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "One menu item may take too long to bake during peak lunch hours.",
              "explain": "Correct: Paraphrases his worry that baking wood-fired flatbread dough takes 12 minutes and could jam the oven from 12:00 to 1:30.",
              "jaExplain": "正解: フラットブレッドの生地焼きに12分かかり昼の混雑時にオーブンが詰まる懸念の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases his worry that baking wood-fired flatbread dough takes 12 minutes and could jam the oven from 12:00 to 1:30.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フラットブレッドの生地焼きに12分かかり昼の混雑時にオーブンが詰まる懸念の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Nearby office workers are unaware of Monday's launch.",
              "explain": "Wrong: Sophie notes that nearby law offices have already been calling about the new lunch menu.",
              "jaExplain": "誤り: 近隣の法律事務所からすでに問い合わせ電話が来ていると述べており、認知不足ではありません。",
              "explainMarks": [
                [
                  "Sophie notes that nearby law offices have already been calling about the new lunch menu",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "近隣の法律事務所からすでに問い合わせ電話が来ていると述べており",
                  "cue"
                ],
                [
                  "認知不足ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The dining room lacks enough table stands for printed menus.",
              "explain": "Trap: Table stands are mentioned later by Sophie as the place for QR payment codes, with no shortage noted.",
              "jaExplain": "罠: テーブルスタンドはQRコード設置先として挙げられただけで不足の話はありません。",
              "explainMarks": [
                [
                  "Table stands are mentioned later by Sophie as the place for QR payment codes",
                  "cue"
                ],
                [
                  "with no shortage noted",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "テーブルスタンドはQRコード設置先として挙げられただけで不足の話はありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.problem-constraint",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q48",
          "family": "f02-q48-bistro-checkout-solution",
          "number": 48,
          "prompt": "How does Sophie plan to speed up payment at the end of a meal?",
          "skill": "part3.detail.solution-paraphrase",
          "evidence": "I'm placing printed QR codes on every table stand so diners can scan and pay electronically from their phones whenever they finish.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "By letting diners settle their bills via mobile scan at the table",
              "explain": "Correct: Directly paraphrases putting QR codes on each table stand so customers can scan and pay electronically from their phones.",
              "jaExplain": "正解: 各卓のQRコードをスマホで読み取り電子決済できるようにするという提案の的確な言い換えです。",
              "explainMarks": [
                [
                  "Directly paraphrases putting QR codes on each table stand so customers can scan and pay electronically from their phones",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "各卓のQRコードをスマホで読み取り電子決済できるようにするという提案の的確な言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By hiring two additional lunch servers before Monday",
              "explain": "Wrong: Sophie avoids waiting for servers by adding self-checkout QR codes rather than hiring more waitstaff.",
              "jaExplain": "誤り: 店員増員ではなく、紙の伝票待ちをなくすQRセルフ決済を導入する計画です。",
              "explainMarks": [
                [
                  "Sophie avoids waiting for servers by adding self-checkout QR codes rather than hiring more waitstaff",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "店員増員ではなく",
                  "trap"
                ],
                [
                  "紙の伝票待ちをなくすQRセルフ決済を導入する計画です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By asking office diners to prepay online before eleven thirty",
              "explain": "Trap: Echoes 11:30, which is when prep cooks would par-bake flatbread crusts, not a prepayment cutoff.",
              "jaExplain": "罠: 11時30分は生地の下焼き時刻であり、事前オンライン決済の締切ではありません。",
              "explainMarks": [
                [
                  "Echoes 11:30",
                  "trap"
                ],
                [
                  "not a prepayment cutoff",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "11時30分は生地の下焼き時刻であり",
                  "cue"
                ],
                [
                  "事前オンライン決済の締切ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By offering a single flat price for all lunch bowls",
              "explain": "Wrong: Menu pricing is never discussed; the checkout speedup comes from table QR scanning.",
              "jaExplain": "誤り: 一律料金の話は出ておらず、会計迅速化の策はテーブルでのQR決済です。",
              "explainMarks": [
                [
                  "Menu pricing is never discussed",
                  "trap"
                ],
                [
                  "the checkout speedup comes from table QR scanning",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一律料金の話は出ておらず",
                  "cue"
                ],
                [
                  "会計迅速化の策はテーブルでのQR決済です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 4
        },
        {
          "id": "f02-q49",
          "family": "f02-q49-bistro-oliver-tomorrow",
          "number": 49,
          "prompt": "What will Oliver do tomorrow morning at eleven?",
          "skill": "part3.action.next-step",
          "evidence": "Let me run a timed kitchen trial with the half-baked flatbreads tomorrow at eleven before we send the lunch cards to the printer.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Deliver sample lunch menus to the nearby law offices",
              "explain": "Trap: Echoes 'nearby law offices' from Sophie's opening turn, but Oliver plans a kitchen timing test.",
              "jaExplain": "罠: 法律事務所は冒頭で話題に出ただけで、明朝11時の予定は厨房での試作テストです。",
              "explainMarks": [
                [
                  "Echoes 'nearby law offices' from Sophie's opening turn",
                  "trap"
                ],
                [
                  "Oliver plans a kitchen timing test",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "法律事務所は冒頭で話題に出ただけで",
                  "cue"
                ],
                [
                  "明朝11時の予定は厨房での試作テストです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Install QR payment stands across the dining room",
              "explain": "Trap: QR stands are Sophie's front-of-house initiative, not Oliver's 11:00 kitchen task.",
              "jaExplain": "罠: QRスタンドはSophie側のホール施策であり、Oliverが明朝行う作業ではありません。",
              "explainMarks": [
                [
                  "QR stands are Sophie's front-of-house initiative",
                  "cue"
                ],
                [
                  "not Oliver's 11:00 kitchen task",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "QRスタンドはSophie側のホール施策であり",
                  "cue"
                ],
                [
                  "Oliverが明朝行う作業ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Test how quickly the par-baked flatbreads finish in the kitchen",
              "explain": "Correct: Paraphrases 'run a timed kitchen trial with the half-baked flatbreads tomorrow at eleven'.",
              "jaExplain": "正解: 下焼きしたフラットブレッドの調理時間を厨房で計測テストする（timed kitchen trial）という計画の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'run a timed kitchen trial with the half-baked flatbreads tomorrow at eleven'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "下焼きしたフラットブレッドの調理時間を厨房で計測テストする（timed kitchen trial）という計画の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Pick up the finished lunch cards from the print shop",
              "explain": "Wrong: He wants to run the trial BEFORE sending the lunch cards to the printer.",
              "jaExplain": "誤り: 印刷所へ入稿する前の試作であり、完成カードを受け取るわけではありません。",
              "explainMarks": [
                [
                  "He wants to run the trial BEFORE sending the lunch cards to the printer",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷所へ入稿する前の試作であり",
                  "cue"
                ],
                [
                  "完成カードを受け取るわけではありません",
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
      "id": "f02-p3-07",
      "family": "f02-p3-07-relocation-pet-apartment",
      "part": 3,
      "range": [
        50,
        52
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-07.mp3",
      "leadIn": "Questions 50 through 52 refer to the following conversation.",
      "accents": [
        "US",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Hi Victor, Carmen from relocation services here. Have you looked over the two furnished apartments for your nine-month lab assignment in Chicago?",
          "start": 4.45,
          "end": 13.03
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Yes, thanks. Lakeshore is right beside the commuter rail stop, which cuts my ride to fifteen minutes, so I loved it at first.",
          "start": 13.31,
          "end": 20.78
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Should I reserve Lakeshore for June first?",
          "start": 21.06,
          "end": 23.37
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Actually, Lakeshore has a strict no-pets rule, and I'm bringing my rescue terrier from Montreal, so I'll have to skip it.",
          "start": 23.65,
          "end": 30.29
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Good thing you caught that! Westgate Terrace welcomes small dogs and has a fenced courtyard. There's a three-hundred-dollar refundable pet deposit, though your relocation stipend covers it completely.",
          "start": 30.57,
          "end": 42.13
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "That makes Westgate Terrace an easy choice. Could I view the kitchen layout first?",
          "start": 42.41,
          "end": 46.95
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Sure, I'll send the virtual tour link and pet registration form right after this call.",
          "start": 47.23,
          "end": 52.04
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q50",
          "family": "f02-q50-relocation-purpose",
          "number": 50,
          "prompt": "Why is Victor moving temporarily to Chicago?",
          "skill": "part3.detail.background-context",
          "evidence": "for your nine-month lab assignment in Chicago?",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To manage a new employee relocation office",
              "explain": "Trap: Carmen works in relocation services, whereas Victor is the employee relocating to the Chicago lab.",
              "jaExplain": "罠: 転勤支援部門に所属しているのはCarmenであり、Victorは研究施設へ赴任する側です。",
              "explainMarks": [
                [
                  "Carmen works in relocation services",
                  "cue"
                ],
                [
                  "Victor is the employee relocating to the Chicago lab",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "転勤支援部門に所属しているのはCarmenであり",
                  "cue"
                ],
                [
                  "Victorは研究施設へ赴任する側です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To inspect commuter rail construction projects",
              "explain": "Trap: Commuter rail is mentioned only in reference to Lakeshore's short commute.",
              "jaExplain": "罠: 通勤電車はLakeshore物件の立地の良さとして触れられただけで業務内容ではありません。",
              "explainMarks": [
                [
                  "Commuter rail is mentioned only in reference to Lakeshore's short commute",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通勤電車はLakeshore物件の立地の良さとして触れられただけで業務内容ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To attend a six-week technical seminar",
              "explain": "Wrong: His stay is a nine-month laboratory assignment, not a six-week seminar.",
              "jaExplain": "誤り: 6週間の研修ではなく、9か月間の研究所勤務（nine-month lab assignment）です。",
              "explainMarks": [
                [
                  "His stay is a nine-month laboratory assignment",
                  "cue"
                ],
                [
                  "not a six-week seminar",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6週間の研修ではなく",
                  "trap"
                ],
                [
                  "9か月間の研究所勤務（nine-month lab assignment）です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To work on a nine-month laboratory assignment",
              "explain": "Correct: Directly matches Carmen's opening reference to his 'nine-month lab assignment in Chicago'.",
              "jaExplain": "正解: シカゴでの9か月間の研究所配属（nine-month lab assignment）のため転任するという冒頭情報と一致します。",
              "explainMarks": [
                [
                  "Directly matches Carmen's opening reference to his 'nine-month lab assignment in Chicago'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シカゴでの9か月間の研究所配属（nine-month lab assignment）のため",
                  "answer"
                ],
                [
                  "転任するという冒頭情報と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q51",
          "family": "f02-q51-relocation-reject-lakeshore",
          "number": 51,
          "prompt": "Why does Victor decide against the Lakeshore apartment?",
          "skill": "part3.detail.rejection-reason",
          "evidence": "Lakeshore has a strict no-pets rule, and I'm bringing my rescue terrier from Montreal",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Its commute to the laboratory takes too long.",
              "explain": "Wrong: Victor actually praises Lakeshore for cutting his ride to just fifteen minutes.",
              "jaExplain": "誤り: 通勤15分で便利だと評価しており、通勤時間は却下理由ではありません。",
              "explainMarks": [
                [
                  "Victor actually praises Lakeshore for cutting his ride to just fifteen minutes",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通勤15分で便利だと評価しており",
                  "cue"
                ],
                [
                  "通勤時間は却下理由ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The building does not permit pets.",
              "explain": "Correct: Paraphrases 'Lakeshore has a strict no-pets rule', which conflicts with bringing his rescue terrier.",
              "jaExplain": "正解: ペット不可規定（strict no-pets rule）があり愛犬のテリアと入居できないため却下しました。",
              "explainMarks": [
                [
                  "Paraphrases 'Lakeshore has a strict no-pets rule'",
                  "answer"
                ],
                [
                  "which conflicts with bringing his rescue terrier",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ペット不可規定（strict no-pets rule）があり愛犬のテリアと入居できないため却下しました",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The apartment is not available until after June first.",
              "explain": "Wrong: Carmen explicitly offers to reserve Lakeshore for June 1.",
              "jaExplain": "誤り: Carmenは6月1日入居で予約可能と提案しており、空室時期の問題ではありません。",
              "explainMarks": [
                [
                  "Carmen explicitly offers to reserve Lakeshore for June 1.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Carmenは6月1日入居で予約可能と提案しており",
                  "cue"
                ],
                [
                  "空室時期の問題ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The unit does not include basic furniture.",
              "explain": "Wrong: Carmen notes at the start that both proposed options are furnished apartments.",
              "jaExplain": "誤り: 候補の2物件はいずれも家具付き（furnished apartments）と冒頭で述べられています。",
              "explainMarks": [
                [
                  "Carmen notes at the start that both proposed options are furnished apartments",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "候補の2物件はいずれも家具付き（furnished apartments）と冒頭で述べられています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.rejected-suggestion-resolution",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q52",
          "family": "f02-q52-relocation-pet-deposit",
          "number": 52,
          "prompt": "What does Carmen say about the pet deposit at Westgate Terrace?",
          "skill": "part3.detail.financial-coverage",
          "evidence": "There's a three-hundred-dollar refundable pet deposit, though your relocation stipend covers it completely.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "The company's relocation allowance pays for it in full.",
              "explain": "Correct: Paraphrases 'your relocation stipend covers it completely'.",
              "jaExplain": "正解: 転勤手当（relocation stipend）で全額カバーされるという説明の的確な言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'your relocation stipend covers it completely'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "転勤手当（relocation stipend）で全額カバーされるという説明の的確な言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The building waived the fee for corporate employees.",
              "explain": "Wrong: Westgate Terrace still charges the $300 deposit; the company's stipend covers it rather than the landlord waiving it.",
              "jaExplain": "誤り: 物件側が免除するのではなく、300ドルの保証金を会社側の転勤手当で負担する仕組みです。",
              "explainMarks": [
                [
                  "Westgate Terrace still charges the $300 deposit",
                  "cue"
                ],
                [
                  "the company's stipend covers it rather than the landlord waiving it",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "物件側が免除するのではなく",
                  "trap"
                ],
                [
                  "300ドルの保証金を会社側の転勤手当で負担する仕組みです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It is nonrefundable once the lease begins.",
              "explain": "Wrong: Directly contradicted by Carmen describing it as a 'refundable pet deposit'.",
              "jaExplain": "誤り: 返金可能（refundable）な保証金であると明言しており、返金不可ではありません。",
              "explainMarks": [
                [
                  "Directly contradicted by Carmen describing it as a 'refundable pet deposit'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "返金可能（refundable）な保証金であると明言しており",
                  "cue"
                ],
                [
                  "返金不可ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Victor must pay it only if he uses the fenced courtyard.",
              "explain": "Trap: Connects the courtyard amenity with the deposit, whereas the deposit applies generally to bringing a small dog.",
              "jaExplain": "罠: 柵付き中庭は犬向け設備の紹介であり、利用時のみ保証金が発生する条件ではありません。",
              "explainMarks": [
                [
                  "Connects the courtyard amenity with the deposit",
                  "cue"
                ],
                [
                  "the deposit applies generally to bringing a small dog",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "柵付き中庭は犬向け設備の紹介であり",
                  "cue"
                ],
                [
                  "利用時のみ保証金が発生する条件ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.attribute-what-is-said",
          "evidenceTurn": 4
        }
      ]
    },
    {
      "id": "f02-p3-08",
      "family": "f02-p3-08-mobile-app-sync-patch-3spk",
      "part": 3,
      "range": [
        53,
        55
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock02/f02-p3-08.mp3",
      "leadIn": "Questions 53 through 55 refer to the following conversation with three speakers.",
      "accents": [
        "UK",
        "AU",
        "US"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Naomi)",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Morning, Keiko and Carlos. Before we push version four point two of our expense app tomorrow, how did last night's testing go?",
          "start": 6.32,
          "end": 14.03
        },
        {
          "speaker": "Woman 2 (Keiko)",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Every check passed cleanly on iOS, Naomi, but Android has a bug. When a user attaches a multi-page PDF receipt offline and reconnects to mobile data, the app crashes.",
          "start": 14.31,
          "end": 27.08
        },
        {
          "speaker": "Man (Carlos)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "I checked the crash logs. The offline cache queue tries to synchronize duplicate file headers once signal returns, causing a memory conflict.",
          "start": 27.36,
          "end": 36.14
        },
        {
          "speaker": "Woman 1 (Naomi)",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "That would hit traveling consultants on flights. How long to patch it, Carlos?",
          "start": 36.42,
          "end": 40.97
        },
        {
          "speaker": "Man (Carlos)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "I can write the deduplication patch by five today, though Keiko's team will still want an overnight run on our test Android phones.",
          "start": 41.25,
          "end": 48.37
        },
        {
          "speaker": "Woman 1 (Naomi)",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Agreed. Let's move the public release from Wednesday to Friday morning so Keiko can verify Thursday's build, and I'll ask marketing to hold the announcement post.",
          "start": 48.65,
          "end": 58.47
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q53",
          "family": "f02-q53-app-keiko-bug",
          "number": 53,
          "prompt": "What problem did Keiko discover during overnight testing?",
          "skill": "part3.detail.3speaker-problem",
          "evidence": "When a user attaches a multi-page PDF receipt offline and reconnects to mobile data, the app crashes.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "The iOS edition failed to open single-page receipts.",
              "explain": "Wrong: Keiko explicitly states that 'every check passed cleanly on iOS'; the bug occurs on Android.",
              "jaExplain": "誤り: iOS版は全テストが問題なく通過した（passed cleanly on iOS）と明言しており、不具合はAndroid側です。",
              "explainMarks": [
                [
                  "Keiko explicitly states that 'every check passed cleanly on iOS'",
                  "cue"
                ],
                [
                  "the bug occurs on Android",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "iOS版は全テストが問題なく通過した（passed cleanly on iOS）と明言しており",
                  "cue"
                ],
                [
                  "不具合はAndroid側です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Marketing published the release blog post prematurely.",
              "explain": "Trap: Naomi only mentions asking marketing at the end to hold the announcement post; nothing was published early.",
              "jaExplain": "罠: マーケティング部へ告知記事の公開保留を頼むのは終盤の対応であり、誤公開は起きていません。",
              "explainMarks": [
                [
                  "Naomi only mentions asking marketing at the end to hold the announcement post",
                  "cue"
                ],
                [
                  "nothing was published early",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マーケティング部へ告知記事の公開保留を頼むのは終盤の対応であり",
                  "cue"
                ],
                [
                  "誤公開は起きていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An Android receipt-upload feature crashes after reconnecting.",
              "explain": "Correct: Paraphrases Keiko's report that Android crashes when a user attaches a multi-page PDF receipt offline and reconnects to mobile data.",
              "jaExplain": "正解: Android端末でオフライン添付したPDF領収書を再接続時に同期するとアプリが強制終了する問題の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases Keiko's report that Android crashes when a user attaches a multi-page PDF receipt offline and reconnects to mobile data",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Android端末でオフライン添付したPDF領収書を再接続時に同期するとアプリが強制終了する問題の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The company's test phones ran out of storage capacity.",
              "explain": "Trap: Echoes 'test Android phones' and 'memory conflict', distorting a software sync bug into a hardware storage shortage.",
              "jaExplain": "罠: テスト用Android端末とメモリ競合を組み合わせた誤答で、端末の容量不足ではありません。",
              "explainMarks": [
                [
                  "Echoes 'test Android phones' and 'memory conflict'",
                  "trap"
                ],
                [
                  "distorting a software sync bug into a hardware storage shortage",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "テスト用Android端末とメモリ競合を組み合わせた誤答で",
                  "cue"
                ],
                [
                  "端末の容量不足ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q54",
          "family": "f02-q54-app-carlos-cause",
          "number": 54,
          "prompt": "According to Carlos, what is causing the malfunction?",
          "skill": "part3.detail.3speaker-cause",
          "evidence": "The offline cache queue tries to synchronize duplicate file headers once signal returns, causing a memory conflict.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Weak wireless coverage inside airport terminals",
              "explain": "Trap: Naomi mentions traveling consultants on flights only as affected users, not the root bug.",
              "jaExplain": "罠: 機内の出張者は影響を受ける利用者例であり、空港の電波環境が原因ではありません。",
              "explainMarks": [
                [
                  "Naomi mentions traveling consultants on flights only as affected users",
                  "cue"
                ],
                [
                  "not the root bug",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機内の出張者は影響を受ける利用者例であり",
                  "cue"
                ],
                [
                  "空港の電波環境が原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Missing PDF reader software on older Android devices",
              "explain": "Wrong: The crash stems from the app's own offline cache queue, not missing third-party PDF software.",
              "jaExplain": "誤り: PDF閲覧ソフト不足ではなく、自社アプリのオフラインキャッシュ処理が原因です。",
              "explainMarks": [
                [
                  "The crash stems from the app's own offline cache queue",
                  "cue"
                ],
                [
                  "not missing third-party PDF software",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "PDF閲覧ソフト不足ではなく",
                  "trap"
                ],
                [
                  "自社アプリのオフラインキャッシュ処理が原因です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An expired store publishing certificate",
              "explain": "Wrong: App store credentials are never faulted; Carlos traced the issue directly to the crash logs' sync queue.",
              "jaExplain": "誤り: ストア証明書の期限切れではなく、クラッシュログから特定された同期キューの不具合です。",
              "explainMarks": [
                [
                  "App store credentials are never faulted",
                  "trap"
                ],
                [
                  "Carlos traced the issue directly to the crash logs' sync queue",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ストア証明書の期限切れではなく",
                  "trap"
                ],
                [
                  "クラッシュログから特定された同期キューの不具合です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Repeated file headers conflicting during cache synchronization",
              "explain": "Correct: Paraphrases 'The offline cache queue tries to synchronize duplicate file headers once signal returns, causing a memory conflict'.",
              "jaExplain": "正解: オフラインキャッシュが重複したファイルヘッダーを同期しようとしてメモリ競合を起こすというCarlosの解析と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'The offline cache queue tries to synchronize duplicate file headers once signal returns, causing a memory conflict'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オフラインキャッシュが重複したファイルヘッダーを同期しようとしてメモリ競合を起こすというCarlosの解析と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q55",
          "family": "f02-q55-app-naomi-decision",
          "number": 55,
          "prompt": "What decision does Naomi make at the end of the conversation?",
          "skill": "part3.action.3speaker-decision",
          "evidence": "Let's move the public release from Wednesday to Friday morning so Keiko can verify Thursday's build",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Launch the iOS version tomorrow and release Android separately next week",
              "explain": "Wrong: She moves the overall public release from Wednesday to Friday rather than splitting the two platforms.",
              "jaExplain": "誤り: OSごとに分けて先行公開するのではなく、全体の公開日を水曜から金曜朝へ移します。",
              "explainMarks": [
                [
                  "She moves the overall public release from Wednesday to Friday rather than splitting the two platforms",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "OSごとに分けて先行公開するのではなく",
                  "trap"
                ],
                [
                  "全体の公開日を水曜から金曜朝へ移します",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Postpone the public software rollout by two days",
              "explain": "Correct: Moving the public release 'from Wednesday to Friday morning' equals a two-day postponement.",
              "jaExplain": "正解: 公開を水曜から金曜朝へ移す（from Wednesday to Friday morning）ことは2日間の延期にあたります。",
              "explainMarks": [
                [
                  "Moving the public release 'from Wednesday to Friday morning' equals a two-day postponement",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "公開を水曜から金曜朝へ移す（from Wednesday to Friday morning）ことは2日間の延期にあたります",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Disable offline receipt attachment in version four point two",
              "explain": "Wrong: Instead of removing the offline feature, Carlos is writing a deduplication patch today.",
              "jaExplain": "誤り: オフライン機能を削除するのではなく、Carlosが今日中に重複排除パッチを作成します。",
              "explainMarks": [
                [
                  "Instead of removing the offline feature",
                  "cue"
                ],
                [
                  "Carlos is writing a deduplication patch today",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オフライン機能を削除するのではなく",
                  "trap"
                ],
                [
                  "Carlosが今日中に重複排除パッチを作成します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Have Keiko write the deduplication patch this afternoon",
              "explain": "Trap: Speaker swap! Carlos writes the patch today while Keiko verifies Thursday's build.",
              "jaExplain": "罠: パッチを書くのはCarlosであり、Keikoの担当は木曜のビルド検証です。",
              "explainMarks": [
                [
                  "Speaker swap! Carlos writes the patch today while Keiko verifies Thursday's build",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パッチを書くのはCarlosであり",
                  "cue"
                ],
                [
                  "Keikoの担当は木曜のビルド検証です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.midtalk-revision",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f02-p3-09",
      "family": "f02-p3-09-hr-privacy-compliance-training",
      "part": 3,
      "range": [
        56,
        58
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-09.mp3",
      "leadIn": "Questions 56 through 58 refer to the following conversation.",
      "accents": [
        "UK",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Hi Denise, can we check the roster for Tuesday's annual data-privacy workshop?",
          "start": 4.99,
          "end": 9.47
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Sure, Arthur. Most of your sales team signed up, though three senior field representatives aren't listed yet.",
          "start": 9.75,
          "end": 16.22
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "That's why I stopped by. All three are flying to Dallas on Monday to staff our booth at a medical-device trade conference, so they'll miss the live seminar.",
          "start": 16.5,
          "end": 25.37
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "No problem. HR just launched an interactive forty-five-minute online module with a certification quiz that grants the same credit.",
          "start": 25.65,
          "end": 32.84
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Great. So as long as they finish before the quarter ends in June, they're covered?",
          "start": 33.12,
          "end": 37.63
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Legal locks system access for uncertified accounts on May first.",
          "start": 37.91,
          "end": 41.88
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Glad I asked! I'll email all three reps the portal link today so they finish before boarding their Dallas flight.",
          "start": 42.16,
          "end": 48.23
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q56",
          "family": "f02-q56-hr-absence-reason",
          "number": 56,
          "prompt": "Why are three field representatives unable to attend Tuesday's live workshop?",
          "skill": "part3.detail.reason-paraphrase",
          "evidence": "All three are flying to Dallas on Monday to staff our booth at a medical-device trade conference, so they'll miss the live seminar.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "They will be out of town representing the company at a trade show.",
              "explain": "Correct: Paraphrases Arthur's explanation that they are flying to Dallas Monday to staff the company booth at a medical-device trade conference.",
              "jaExplain": "正解: 月曜からダラスへ出張し医療機器展示会の自社ブースを担当するため参加できないという理由の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases Arthur's explanation that they are flying to Dallas Monday to staff the company booth at a medical-device trade conference",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月曜からダラスへ出張し医療機器展示会の自社ブースを担当するため参加できないという理由の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "They already earned annual credit through an earlier webinar.",
              "explain": "Wrong: They have not completed certification yet; Denise is introducing the online module so they can earn that credit.",
              "jaExplain": "誤り: まだ修了しておらず、これからオンライン講座で資格単位を取る必要があります。",
              "explainMarks": [
                [
                  "They have not completed certification yet",
                  "trap"
                ],
                [
                  "Denise is introducing the online module so they can earn that credit",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "まだ修了しておらず",
                  "cue"
                ],
                [
                  "これからオンライン講座で資格単位を取る必要があります",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Their department was left off the registration spreadsheet.",
              "explain": "Trap: Distorts Denise's comment that most of Arthur's sales team signed up except those three reps.",
              "jaExplain": "罠: 営業部門の大部分は登録済みであり、名簿漏れではなく出張による欠席です。",
              "explainMarks": [
                [
                  "Distorts Denise's comment that most of Arthur's sales team signed up except those three reps",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "営業部門の大部分は登録済みであり",
                  "cue"
                ],
                [
                  "名簿漏れではなく出張による欠席です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They are hosting a client briefing in the main seminar room.",
              "explain": "Wrong: They are traveling to Dallas rather than hosting an on-site client briefing.",
              "jaExplain": "誤り: 社内の会議室で説明会を開くのではなく、ダラスの展示会へ出張します。",
              "explainMarks": [
                [
                  "They are traveling to Dallas rather than hosting an on-site client briefing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "社内の会議室で説明会を開くのではなく",
                  "trap"
                ],
                [
                  "ダラスの展示会へ出張します",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q57",
          "family": "f02-q57-hr-intention-may-first",
          "number": 57,
          "prompt": "What does Denise imply when she says, \"Legal locks system access for uncertified accounts on May first.\"?",
          "skill": "part3.intention.implied-consequence",
          "evidence": "Legal locks system access for uncertified accounts on May first.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "D",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The legal department needs to approve the Dallas travel budget.",
              "explain": "Wrong: Legal's May 1 policy governs data-privacy account certification, not travel budgets.",
              "jaExplain": "誤り: 法務部の規定はデータ保護研修の未修了アカウント停止であり、出張予算承認ではありません。",
              "explainMarks": [
                [
                  "Legal's May 1 policy governs data-privacy account certification",
                  "cue"
                ],
                [
                  "not travel budgets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "法務部の規定はデータ保護研修の未修了アカウント停止であり",
                  "cue"
                ],
                [
                  "出張予算承認ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The online training portal will close permanently on May first.",
              "explain": "Wrong: It is employee system access that gets locked for uncertified users, not the portal closing permanently.",
              "jaExplain": "誤り: 停止されるのは未修了社員のシステム利用権限であり、研修ポータルの閉鎖ではありません。",
              "explainMarks": [
                [
                  "It is employee system access that gets locked for uncertified users",
                  "cue"
                ],
                [
                  "not the portal closing permanently",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "停止されるのは未修了社員のシステム利用権限であり",
                  "cue"
                ],
                [
                  "研修ポータルの閉鎖ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Only legal department staff are required to take the quiz.",
              "explain": "Wrong: All uncertified accounts, including Arthur's sales representatives, face the May 1 lock.",
              "jaExplain": "誤り: 法務部員だけでなく、営業担当者を含め未修了の全アカウントが対象です。",
              "explainMarks": [
                [
                  "All uncertified accounts",
                  "cue"
                ],
                [
                  "including Arthur's sales representatives",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "法務部員だけでなく",
                  "cue"
                ],
                [
                  "営業担当者を含め未修了の全アカウントが対象です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Waiting until June will cause the representatives to lose system access.",
              "explain": "Correct: Directly corrects Arthur's assumption that finishing by June is acceptable, warning that the real deadline is before May 1.",
              "jaExplain": "正解: 6月末までで良いというArthurの認識を正し、5月1日までに修了しないと業務システムが使えなくなると警告する意図です。",
              "explainMarks": [
                [
                  "Directly corrects Arthur's assumption that finishing by June is acceptable",
                  "answer"
                ],
                [
                  "warning that the real deadline is before May 1.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6月末までで良いというArthurの認識を正し",
                  "answer"
                ],
                [
                  "5月1日までに修了しないと業務システムが使えなくなると警告する意図です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 5
        },
        {
          "id": "f02-q58",
          "family": "f02-q58-hr-arthur-next-action",
          "number": 58,
          "prompt": "What will Arthur do later today?",
          "skill": "part3.action.closing-commitment",
          "evidence": "I'll email all three reps the portal link today so they finish before boarding their Dallas flight.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Add the three representatives to Tuesday's in-person roster",
              "explain": "Wrong: They cannot attend Tuesday's live seminar because they are flying to Dallas on Monday.",
              "jaExplain": "誤り: 月曜からダラス出張のため火曜の対面研修には登録しません。",
              "explainMarks": [
                [
                  "They cannot attend Tuesday's live seminar because they are flying to Dallas on Monday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月曜からダラス出張のため火曜の対面研修には登録しません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Ask legal for a deadline extension until the end of June",
              "explain": "Wrong: Rather than asking legal for an exception, Arthur decides to have them finish before boarding.",
              "jaExplain": "誤り: 法務部に猶予を求めるのではなく、出発前にオンライン講座を終わらせる方針です。",
              "explainMarks": [
                [
                  "Rather than asking legal for an exception",
                  "cue"
                ],
                [
                  "Arthur decides to have them finish before boarding",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "法務部に猶予を求めるのではなく",
                  "trap"
                ],
                [
                  "出発前にオンライン講座を終わらせる方針です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Send the online course link to the traveling sales staff",
              "explain": "Correct: Directly matches his final turn ('email all three reps the portal link today').",
              "jaExplain": "正解: 出張予定の営業担当3名へ今日中にオンライン研修ポータルのリンクをメール送信する行動と一致します。",
              "explainMarks": [
                [
                  "Directly matches his final turn ('email all three reps the portal link today')",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出張予定の営業担当3名へ今日中にオンライン研修ポータルのリンクをメール送信する行動と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Record a shorter forty-five-minute version of the seminar",
              "explain": "Trap: HR already launched the 45-minute online module; Arthur does not need to record anything.",
              "jaExplain": "罠: 45分のオンライン講座は人事部がすでに公開済みで、Arthurが録画するわけではありません。",
              "explainMarks": [
                [
                  "HR already launched the 45-minute online module",
                  "cue"
                ],
                [
                  "Arthur does not need to record anything",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "45分のオンライン講座は人事部がすでに公開済みで",
                  "cue"
                ],
                [
                  "Arthurが録画するわけではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 6
        }
      ]
    },
    {
      "id": "f02-p3-10",
      "family": "f02-p3-10-support-channel-barchart",
      "part": 3,
      "range": [
        59,
        61
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-10.mp3",
      "leadIn": "Questions 59 through 61 refer to the following conversation and chart.",
      "accents": [
        "AU",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Kenji, thanks for the third-quarter support chart. Our two newly hired support specialists start Monday, so we need to pick their channel assignment.",
          "start": 5.31,
          "end": 13.59
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Sure, Diane. Our busiest channel looks obvious since it pulled nearly seven thousand inquiries a month.",
          "start": 13.87,
          "end": 20.19
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Except engineering is launching automated ticket-routing software for that top channel next week, which cuts manual sorting time in half.",
          "start": 20.47,
          "end": 28.16
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Right, I forgot that update launches Monday. And the lowest-volume channel is already covered by our marketing coordinator.",
          "start": 28.44,
          "end": 35.67
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "And scheduled callbacks already shortened voice wait times. Let's assign both new hires to our second-busiest channel to keep replies under two minutes.",
          "start": 35.95,
          "end": 45.29
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Smart move. I'll set up their logins for that queue before Friday afternoon.",
          "start": 45.57,
          "end": 49.91
        }
      ],
      "graphic": {
        "type": "barchart",
        "badge": "PART 3 GRAPHIC · SUPPORT CHANNEL CHART",
        "title": "Q3 Customer Support Tickets by Channel",
        "subtitle": "Average Monthly Inquiries (in Hundreds)",
        "maxValue": 80,
        "unit": "Unit: Monthly inquiries (hundreds of tickets)",
        "bars": [
          {
            "label": "Phone",
            "value": 34
          },
          {
            "label": "Email",
            "value": 68
          },
          {
            "label": "Live Chat",
            "value": 52
          },
          {
            "label": "Social",
            "value": 18
          }
        ],
        "highlightBar": 2,
        "footnote": "Source: Customer Operations Q3 Service Metrics Report.",
        "bridgeNote": "Diane rules out the busiest channel (Email, 68) because automated routing software launches next week, and both speakers skip Social (lowest, 18) and Phone (improved by callbacks). Selecting the second-busiest channel maps uniquely to Live Chat (52), which is NEVER spoken.",
        "jaBridgeNote": "最多チャネル(Email: 68)は自動化導入で除外、最少(Social: 18)と電話(Phone: 34)も不要と判断し、「2番目に多いチャネル」へ配置する音声情報から、グラフで2番目の Live Chat (52) を一意に特定します。"
      },
      "questions": [
        {
          "id": "f02-q59",
          "family": "f02-q59-support-decision-topic",
          "number": 59,
          "prompt": "What are the speakers mainly deciding?",
          "skill": "part3.purpose.main-decision",
          "evidence": "Our two newly hired support specialists start Monday, so we need to pick their channel assignment.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Whether to discontinue customer phone callbacks",
              "explain": "Wrong: Diane notes scheduled callbacks successfully shortened voice wait times; discontinuing them is never proposed.",
              "jaExplain": "誤り: コールバック予約で電話待ち時間が短縮したと評価しており、廃止の議論ではありません。",
              "explainMarks": [
                [
                  "Diane notes scheduled callbacks successfully shortened voice wait times",
                  "cue"
                ],
                [
                  "discontinuing them is never proposed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "コールバック予約で電話待ち時間が短縮したと評価しており",
                  "cue"
                ],
                [
                  "廃止の議論ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Where to place two newly hired customer support employees",
              "explain": "Correct: Directly paraphrases Diane's opening goal to pick the channel assignment for the two specialists starting Monday.",
              "jaExplain": "正解: 月曜に入社するサポート担当者2名をどの窓口チャネルに配属するか決める会議です。",
              "explainMarks": [
                [
                  "Directly paraphrases Diane's opening goal to pick the channel assignment for the two specialists starting Monday",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月曜に入社するサポート担当者2名をどの窓口チャネルに配属するか決める会議です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "How to market a new ticket-routing product to clients",
              "explain": "Trap: Automated ticket-routing software is an internal tool built by engineering, not a product being sold to clients.",
              "jaExplain": "罠: 自動振り分けソフトは自社技術部が来週導入する社内ツールであり、顧客向け販売商品ではありません。",
              "explainMarks": [
                [
                  "Automated ticket-routing software is an internal tool built by engineering",
                  "cue"
                ],
                [
                  "not a product being sold to clients",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自動振り分けソフトは自社技術部が来週導入する社内ツールであり",
                  "cue"
                ],
                [
                  "顧客向け販売商品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "When to hire a replacement for the marketing coordinator",
              "explain": "Wrong: Kenji says the marketing coordinator already covers the lowest-volume channel.",
              "jaExplain": "誤り: マーケティング担当者が最少チャネルを対応中であり、後任採用の話ではありません。",
              "explainMarks": [
                [
                  "Kenji says the marketing coordinator already covers the lowest-volume channel",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マーケティング担当者が最少チャネルを対応中であり",
                  "cue"
                ],
                [
                  "後任採用の話ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.main-purpose-topic",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q60",
          "family": "f02-q60-support-graphic-channel",
          "number": 60,
          "prompt": "Look at the graphic. Which channel will receive the two new specialists?",
          "skill": "part3.graphic.barchart-ranking",
          "evidence": "Let's assign both new hires to our second-busiest channel to keep replies under two minutes.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Phone",
              "explain": "Trap: Phone is the third-busiest channel at 34 hundred inquiries, and Diane notes callbacks already shortened voice wait times.",
              "jaExplain": "罠: Phone は34（3,400件）で3番目であり、予約コールバック導入で待ち時間が短縮済みのため対象外です。",
              "explainMarks": [
                [
                  "Phone is the third-busiest channel at 34 hundred inquiries",
                  "cue"
                ],
                [
                  "Diane notes callbacks already shortened voice wait times",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Phone は34（3,400件）で3番目であり",
                  "cue"
                ],
                [
                  "予約コールバック導入で待ち時間が短縮済みのため対象外です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Email",
              "explain": "Trap: Email is the busiest channel (68 hundred), which Diane explicitly skips because automated ticket-routing launches for it next week.",
              "jaExplain": "罠: Email は最多の68（6,800件）ですが、来週の自動振り分けソフト導入で人手増員を見送りました。",
              "explainMarks": [
                [
                  "Email is the busiest channel (68 hundred)",
                  "cue"
                ],
                [
                  "which Diane explicitly skips because automated ticket-routing launches for it next week",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Email は最多の68（6,800件）ですが",
                  "cue"
                ],
                [
                  "来週の自動振り分けソフト導入で人手増員を見送りました",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Live Chat",
              "explain": "Correct: At 52 hundred monthly inquiries, Live Chat is the second-busiest channel on the bar chart (below Email's 68 and above Phone's 34), and its name is never spoken.",
              "jaExplain": "正解: 52（5,200件）でEmailに次ぐ「2番目に多いチャネル（second-busiest channel）」に該当し、音声では一度も発話されません。",
              "explainMarks": [
                [
                  "At 52 hundred monthly inquiries",
                  "answer"
                ],
                [
                  "its name is never spoken",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "52（5,200件）でEmailに次ぐ「2番目に多いチャネル（second-busiest channel）」に該当し",
                  "answer"
                ],
                [
                  "音声では一度も発話されません",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Social",
              "explain": "Wrong: Social is the lowest-volume bar at 18 hundred and is already covered by the marketing coordinator.",
              "jaExplain": "誤り: Social は最少の18（1,800件）でマーケティング担当者がすでに対応しています。",
              "explainMarks": [
                [
                  "Social is the lowest-volume bar at 18 hundred and is already covered by the marketing coordinator",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Social は最少の18（1,800件）でマーケティング担当者がすでに対応しています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 4
        },
        {
          "id": "f02-q61",
          "family": "f02-q61-support-skip-top-reason",
          "number": 61,
          "prompt": "Why do the speakers decide not to add staff to the busiest channel?",
          "skill": "part3.detail.causal-paraphrase",
          "evidence": "engineering is launching automated ticket-routing software for that top channel next week, which cuts manual sorting time in half.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "New automation software will soon reduce its manual workload.",
              "explain": "Correct: Paraphrases engineering launching automated ticket-routing software next week that cuts manual sorting time in half.",
              "jaExplain": "正解: 来週導入される自動振り分けソフトで手動仕分け時間が半減するため増員不要だという理由の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases engineering launching automated ticket-routing software next week that cuts manual sorting time in half",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来週導入される自動振り分けソフトで手動仕分け時間が半減するため増員不要だという理由の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Its monthly ticket volume dropped sharply during the third quarter.",
              "explain": "Wrong: It still brought in nearly seven thousand inquiries a month (68 hundred), making it by far the busiest channel.",
              "jaExplain": "誤り: 月間約7,000件（6,800件）と依然最多であり、件数急減ではありません。",
              "explainMarks": [
                [
                  "It still brought in nearly seven thousand inquiries a month (68 hundred)",
                  "cue"
                ],
                [
                  "making it by far the busiest channel",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月間約7,000件（6,800件）と依然最多であり",
                  "cue"
                ],
                [
                  "件数急減ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The marketing coordinator volunteered to take over that queue.",
              "explain": "Trap: Confuses the busiest channel with the lowest-volume channel (Social), which the marketing coordinator covers.",
              "jaExplain": "罠: マーケティング担当者が受け持っているのは最少チャネルであり、最多チャネルではありません。",
              "explainMarks": [
                [
                  "Confuses the busiest channel with the lowest-volume channel (Social)",
                  "trap"
                ],
                [
                  "which the marketing coordinator covers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マーケティング担当者が受け持っているのは最少チャネルであり",
                  "cue"
                ],
                [
                  "最多チャネルではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The new hires lack technical training to use its workstations.",
              "explain": "Wrong: Kenji is setting up their logins before Friday with no concern about training deficits.",
              "jaExplain": "誤り: 新人の技術不足は言及されておらず、Kenjiは金曜までにログイン設定を整える予定です。",
              "explainMarks": [
                [
                  "Kenji is setting up their logins before Friday with no concern about training deficits",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新人の技術不足は言及されておらず",
                  "cue"
                ],
                [
                  "Kenjiは金曜までにログイン設定を整える予定です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 2
        }
      ]
    },
    {
      "id": "f02-p3-11",
      "family": "f02-p3-11-conference-room-table-3spk",
      "part": 3,
      "range": [
        62,
        64
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock02/f02-p3-11.mp3",
      "leadIn": "Questions 62 through 64 refer to the following conversation with three speakers and table.",
      "accents": [
        "CA",
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Brenda)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Thanks for reviewing the Silverbrook Conference Center rate sheet, Tariq and Joanne. We have forty-eight confirmed guests for next month's partner workshop.",
          "start": 7.18,
          "end": 15.49
        },
        {
          "speaker": "Man (Tariq)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "My engineers are running live code demos alongside architecture slides, so we definitely need dual projectors.",
          "start": 15.77,
          "end": 22.71
        },
        {
          "speaker": "Woman 2 (Joanne)",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Watch the budget column too. Finance capped our half-day rental at seven hundred dollars, which rules out the largest venue.",
          "start": 22.99,
          "end": 30.43
        },
        {
          "speaker": "Woman 1 (Brenda)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "And with forty-eight guests, any room under forty seats is too small.",
          "start": 30.71,
          "end": 34.95
        },
        {
          "speaker": "Man (Tariq)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Since a single screen won't show code and slides side by side, only one room on the table fits our group, equipment, and budget.",
          "start": 35.23,
          "end": 43.53
        },
        {
          "speaker": "Woman 1 (Brenda)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Great. I'll call Silverbrook's events desk right after this meeting to lock in that room.",
          "start": 43.81,
          "end": 48.33
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 3 GRAPHIC · MEETING ROOM TABLE",
        "title": "Silverbrook Conference Center Packages",
        "subtitle": "Half-Day Corporate Workshop Rates",
        "headers": [
          "Room Name",
          "Max Seating",
          "AV Setup",
          "Half-Day Fee"
        ],
        "rows": [
          [
            "Birch Suite",
            "35 people",
            "Dual Projectors",
            "$420"
          ],
          [
            "Cedar Hall",
            "60 people",
            "Single Screen",
            "$580"
          ],
          [
            "Willow Room",
            "55 people",
            "Dual Projectors",
            "$640"
          ],
          [
            "Spruce Theater",
            "90 people",
            "Dual Projectors",
            "$890"
          ]
        ],
        "highlightRow": 2,
        "footnote": "All half-day bookings include high-speed Wi-Fi and beverage station setup.",
        "bridgeNote": "The speakers establish three criteria: 48 confirmed guests (eliminates Birch Suite at 35), dual projectors (eliminates Cedar Hall with Single Screen), and max $700 budget (eliminates Spruce Theater at $890). Only Willow Room (55 seats, Dual Projectors, $640) qualifies, and its name is NEVER spoken.",
        "jaBridgeNote": "「参加者48名（35名のBirch不可）・デュアルプロジェクター必須（単画面のCedar不可）・予算上限700ドル（890ドルのSpruce不可）」の3条件を表と照合すると、音声未発話の Willow Room（55名・640ドル）が唯一の正解になります。"
      },
      "questions": [
        {
          "id": "f02-q62",
          "family": "f02-q62-room-tariq-av-reason",
          "number": 62,
          "prompt": "Why does Tariq say dual projectors are required for the workshop?",
          "skill": "part3.detail.3speaker-requirement",
          "evidence": "My engineers are running live code demos alongside architecture slides, so we definitely need dual projectors.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "The room is too wide for attendees in the back to see one screen.",
              "explain": "Wrong: Tariq never cites room width or visibility distance; he needs two screens for two simultaneous visual feeds.",
              "jaExplain": "誤り: 部屋の広さや視認性ではなく、2種類の画面を同時に並べて映すためです。",
              "explainMarks": [
                [
                  "Tariq never cites room width or visibility distance",
                  "trap"
                ],
                [
                  "he needs two screens for two simultaneous visual feeds",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部屋の広さや視認性ではなく",
                  "trap"
                ],
                [
                  "2種類の画面を同時に並べて映すためです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Remote speakers will appear on one screen while questions appear on the other.",
              "explain": "Wrong: No remote speakers or Q&A feeds are mentioned; live code demos and architecture slides will be shown side by side.",
              "jaExplain": "誤り: 遠隔登壇者や質疑表示ではなく、ライブコード実演と構成スライドの並列投影が理由です。",
              "explainMarks": [
                [
                  "No remote speakers or Q&A feeds are mentioned",
                  "trap"
                ],
                [
                  "live code demos and architecture slides will be shown side by side",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遠隔登壇者や質疑表示ではなく",
                  "trap"
                ],
                [
                  "ライブコード実演と構成スライドの並列投影が理由です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Finance requested a backup projector in case one lamp fails.",
              "explain": "Trap: Finance is mentioned only by Joanne regarding the $700 budget cap, not AV backup policy.",
              "jaExplain": "罠: 財務部門は700ドルの予算上限を設定しただけで、予備プロジェクターの要求ではありません。",
              "explainMarks": [
                [
                  "Finance is mentioned only by Joanne regarding the $700 budget cap",
                  "cue"
                ],
                [
                  "not AV backup policy",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "財務部門は700ドルの予算上限を設定しただけで",
                  "cue"
                ],
                [
                  "予備プロジェクターの要求ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Presenters will display live coding and slides at the same time.",
              "explain": "Correct: Paraphrases Tariq explaining his engineers are 'running live code demos alongside architecture slides' side by side.",
              "jaExplain": "正解: ライブコード実演とアーキテクチャのスライドを同時に並べて投影する（side by side）というTariqの理由と一致します。",
              "explainMarks": [
                [
                  "Paraphrases Tariq explaining his engineers are 'running live code demos alongside architecture slides' side by side",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ライブコード実演とアーキテクチャのスライドを同時に並べて投影する（side by side）というTariqの理由と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q63",
          "family": "f02-q63-room-graphic-selection",
          "number": 63,
          "prompt": "Look at the graphic. Which room will Brenda reserve?",
          "skill": "part3.graphic.table-constraints",
          "evidence": "only one room on the table fits our group, equipment, and budget.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Birch Suite",
              "explain": "Trap: Has dual projectors and costs $420, but its 35-person seating cap is too small for 48 confirmed guests.",
              "jaExplain": "罠: デュアルプロジェクター付きで420ドルですが、定員35名のため48名の参加者が収まりません。",
              "explainMarks": [
                [
                  "Has dual projectors and costs $420",
                  "cue"
                ],
                [
                  "its 35-person seating cap is too small for 48 confirmed guests",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "デュアルプロジェクター付きで420ドルですが",
                  "cue"
                ],
                [
                  "定員35名のため48名の参加者が収まりません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Willow Room",
              "explain": "Correct: Fits 48 people (max 55), includes Dual Projectors, and stays under $700 ($640), while never being named aloud.",
              "jaExplain": "正解: 定員55名（48名収容可）・デュアルプロジェクター・640ドル（上限700ドル以内）と全条件を満たす唯一の会議室です。",
              "explainMarks": [
                [
                  "Fits 48 people (max 55)",
                  "answer"
                ],
                [
                  "includes Dual Projectors",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定員55名（48名収容可）・デュアルプロジェクター・640ドル（上限700ドル以内）と全条件を満たす唯一の会議室です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Cedar Hall",
              "explain": "Trap: Fits 60 people and costs $580, but only offers a Single Screen, violating Tariq's dual-projector requirement.",
              "jaExplain": "罠: 定員60名・580ドルですが画面が1つ（Single Screen）のみでTariqの条件を満たしません。",
              "explainMarks": [
                [
                  "Fits 60 people and costs $580",
                  "cue"
                ],
                [
                  "violating Tariq's dual-projector requirement",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定員60名・580ドルですが画面が1つ（Single Screen）のみでTariqの条件を満たしません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Spruce Theater",
              "explain": "Trap: Seats 90 with Dual Projectors, but its $890 half-day fee exceeds Joanne's $700 finance cap.",
              "jaExplain": "罠: 定員90名・デュアルプロジェクターですが890ドルで700ドルの予算上限を超過しています。",
              "explainMarks": [
                [
                  "Seats 90 with Dual Projectors",
                  "cue"
                ],
                [
                  "its $890 half-day fee exceeds Joanne's $700 finance cap",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定員90名・デュアルプロジェクターですが890ドルで700ドルの予算上限を超過しています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 4
        },
        {
          "id": "f02-q64",
          "family": "f02-q64-room-brenda-action",
          "number": 64,
          "prompt": "What will Brenda do right after the meeting?",
          "skill": "part3.action.3speaker-closing",
          "evidence": "I'll call Silverbrook's events desk right after this meeting to lock in that room.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Ask finance to raise the half-day rental budget",
              "explain": "Wrong: Willow Room ($640) fits inside the approved $700 budget, so no budget increase is needed.",
              "jaExplain": "誤り: 640ドルで承認済み予算内に収まるため、財務部へ増額申請する必要はありません。",
              "explainMarks": [
                [
                  "Willow Room ($640) fits inside the approved $700 budget",
                  "cue"
                ],
                [
                  "no budget increase is needed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "640ドルで承認済み予算内に収まるため",
                  "cue"
                ],
                [
                  "財務部へ増額申請する必要はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Send the updated registration list to Tariq's engineering leads",
              "explain": "Wrong: Brenda reports the 48 confirmed guests now and next intends to phone the conference center.",
              "jaExplain": "誤り: 参加者名簿を技術チームへ送る予定ではなく、会場予約の電話をかけます。",
              "explainMarks": [
                [
                  "Brenda reports the 48 confirmed guests now and next intends to phone the conference center",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "参加者名簿を技術チームへ送る予定ではなく",
                  "trap"
                ],
                [
                  "会場予約の電話をかけます",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Telephone the conference center to secure the booking",
              "explain": "Correct: Directly paraphrases Brenda's final turn ('call Silverbrook's events desk right after this meeting to lock in that room').",
              "jaExplain": "正解: 会議直後にSilverbrookのイベント受付へ電話して会議室を確実に予約する（lock in）という発言と一致します。",
              "explainMarks": [
                [
                  "Directly paraphrases Brenda's final turn ('call Silverbrook's events desk right after this meeting to lock in that room')",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会議直後にSilverbrookのイベント受付へ電話して会議室を確実に予約する（lock in）という発言と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Order a second portable projector for Cedar Hall",
              "explain": "Wrong: Instead of renting an extra projector for Cedar Hall, they book Willow Room which already includes dual projectors.",
              "jaExplain": "誤り: Cedar Hall向けに機材を追加手配するのではなく、最初からデュアルプロジェクター常設のWillow Roomを選びます。",
              "explainMarks": [
                [
                  "Instead of renting an extra projector for Cedar Hall",
                  "cue"
                ],
                [
                  "they book Willow Room which already includes dual projectors",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Cedar Hall向けに機材を追加手配するのではなく",
                  "trap"
                ],
                [
                  "最初からデュアルプロジェクター常設のWillow Roomを選びます",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 5
        }
      ]
    },
    {
      "id": "f02-p3-12",
      "family": "f02-p3-12-floral-studio-floorplan",
      "part": 3,
      "range": [
        65,
        67
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock02/f02-p3-12.mp3",
      "leadIn": "Questions 65 through 67 refer to the following conversation and floor plan.",
      "accents": [
        "CA",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Nora, the contractor sent the floor plan for our new Fernhouse Florals shop. We need to choose a bay for the bouquet worktable before Monday.",
          "start": 6.51,
          "end": 13.81
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Cut stems wilt fast in direct afternoon heat, Malcolm, so we shouldn't place the worktable along the window wall.",
          "start": 14.09,
          "end": 20.53
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Good call. We'll save those sunny spots for potted succulents. What utilities does the prep station need?",
          "start": 20.81,
          "end": 27.52
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Florists trim stems and refill water buckets constantly, so a built-in plumbing line for a sink is essential. We don't need two-twenty-volt power there.",
          "start": 27.8,
          "end": 37.16
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Then there's one clear winner on the blueprint: an interior bay with plumbing already installed.",
          "start": 37.44,
          "end": 42.72
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Perfect. Could you also measure our three refrigerated display cases today so the contractor has exact dimensions for Monday's walkthrough?",
          "start": 43,
          "end": 51.59
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Sure, I'll measure all three coolers after lunch and email him the spec sheet.",
          "start": 51.87,
          "end": 55.83
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 3 GRAPHIC · RETAIL STUDIO FLOOR PLAN",
        "title": "Fernhouse Florals Ground Floor Blueprint",
        "subtitle": "Available Retail Studio Bays & Utility Connections",
        "columns": 3,
        "cells": [
          {
            "code": "Bay 101",
            "label": "Interior · Plumbing Line"
          },
          {
            "code": "Bay 102",
            "label": "Window Wall · 220V Power"
          },
          {
            "code": "Bay 103",
            "label": "Window Wall · Plumbing Line"
          },
          {
            "code": "Service Hall",
            "label": "Freight Elevator Access"
          },
          {
            "code": "Bay 104",
            "label": "Corner · 220V Power"
          },
          {
            "code": "Bay 105",
            "label": "Interior · Double Doors"
          }
        ],
        "highlightCell": 0,
        "footnote": "Note: Walk-in storage cooler is installed separately in Rear Utility Room.",
        "bridgeNote": "Nora eliminates every Window Wall bay (Bay 102 and Bay 103) to keep cut stems out of direct sunlight and requires a built-in plumbing line (eliminating Bay 104 and Bay 105). Only Bay 101 (Interior · Plumbing Line) satisfies both constraints, and 'Bay 101' is NEVER spoken.",
        "jaBridgeNote": "「窓際不可（Bay 102・103除外）」＋「水道配管必須（Bay 104・105除外）」の2条件を図面と照合すると、音声未発話の Bay 101（Interior · Plumbing Line）のみが正解として特定できます。"
      },
      "questions": [
        {
          "id": "f02-q65",
          "family": "f02-q65-floral-avoid-windows",
          "number": 65,
          "prompt": "Why does Nora want to keep the bouquet worktable away from the windows?",
          "skill": "part3.detail.reason-paraphrase",
          "evidence": "Cut stems wilt fast in direct afternoon heat, Malcolm, so we shouldn't place the worktable along the window wall.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "The window bays lack plumbing connections for a sink.",
              "explain": "Wrong: Bay 103 on the window wall actually HAS a plumbing line; Nora rejects window bays because of heat wilting the flowers.",
              "jaExplain": "誤り: 窓際のBay 103には水道配管があります。窓際を避ける理由は日差しと熱で切り花がしおれるためです。",
              "explainMarks": [
                [
                  "Bay 103 on the window wall actually HAS a plumbing line",
                  "cue"
                ],
                [
                  "Nora rejects window bays because of heat wilting the flowers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓際のBay 103には水道配管があります",
                  "cue"
                ],
                [
                  "窓際を避ける理由は日差しと熱で切り花がしおれるためです",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Direct sunlight and heat cause cut flowers to wilt quickly.",
              "explain": "Correct: Paraphrases Nora's warning that 'cut stems wilt fast in direct afternoon heat'.",
              "jaExplain": "正解: 直射日光と午後の熱で切り花が早くしおれてしまう（wilt fast）というNoraの理由の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases Nora's warning that 'cut stems wilt fast in direct afternoon heat'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "直射日光と午後の熱で切り花が早くしおれてしまう（wilt fast）というNoraの理由の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The contractor has not finished sealing the window frames yet.",
              "explain": "Wrong: Window construction status is never raised; they plan to display potted succulents in those sunny spots.",
              "jaExplain": "誤り: 窓枠の工事未完了ではなく、日当たりの良い窓際は多肉植物などの陳列に使う予定です。",
              "explainMarks": [
                [
                  "Window construction status is never raised",
                  "trap"
                ],
                [
                  "they plan to display potted succulents in those sunny spots",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓枠の工事未完了ではなく",
                  "trap"
                ],
                [
                  "日当たりの良い窓際は多肉植物などの陳列に使う予定です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Customer foot traffic is too noisy beside the storefront.",
              "explain": "Wrong: Noise is never mentioned as a concern; floral freshness in afternoon heat drives the layout choice.",
              "jaExplain": "誤り: 騒音は理由ではなく、切り花の鮮度保持が決め手です。",
              "explainMarks": [
                [
                  "Noise is never mentioned as a concern",
                  "trap"
                ],
                [
                  "floral freshness in afternoon heat drives the layout choice",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "騒音は理由ではなく",
                  "trap"
                ],
                [
                  "切り花の鮮度保持が決め手です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.detail-cause-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q66",
          "family": "f02-q66-floral-graphic-bay",
          "number": 66,
          "prompt": "Look at the graphic. Which bay will the speakers select for the worktable?",
          "skill": "part3.graphic.floorplan-mapping",
          "evidence": "Then there's one clear winner on the blueprint: an interior bay with plumbing already installed.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Bay 101",
              "explain": "Correct: Bay 101 is the sole interior bay equipped with a plumbing line (away from the window wall), and its code is never spoken.",
              "jaExplain": "正解: 窓際ではない屋内区画（Interior）かつ水道配管（Plumbing Line）を備えた唯一の区画で、音声では未発話です。",
              "explainMarks": [
                [
                  "Bay 101 is the sole interior bay equipped with a plumbing line (away from the window wall)",
                  "answer"
                ],
                [
                  "its code is never spoken",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓際ではない屋内区画（Interior）かつ水道配管（Plumbing Line）を備えた唯一の区画で",
                  "answer"
                ],
                [
                  "音声では未発話です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Bay 102",
              "explain": "Trap: Sits along the Window Wall and only provides 220V Power rather than a plumbing line.",
              "jaExplain": "罠: 窓際区画であるうえ、水道配管ではなく220V電源のみのため両条件に反します。",
              "explainMarks": [
                [
                  "Sits along the Window Wall and only provides 220V Power rather than a plumbing line",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓際区画であるうえ",
                  "cue"
                ],
                [
                  "水道配管ではなく220V電源のみのため両条件に反します",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Bay 103",
              "explain": "Trap: Includes a Plumbing Line, but sits along the Window Wall where afternoon heat wilts cut stems.",
              "jaExplain": "罠: 水道配管はありますが窓際（Window Wall）に位置するため除外されます。",
              "explainMarks": [
                [
                  "Includes a Plumbing Line",
                  "cue"
                ],
                [
                  "sits along the Window Wall where afternoon heat wilts cut stems",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水道配管はありますが窓際（Window Wall）に位置するため除外されます",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bay 104",
              "explain": "Wrong: Offers 220V Power in a corner spot but lacks the essential plumbing line for a sink.",
              "jaExplain": "誤り: 220V電源のみで、流し台に不可欠な水道配管がありません。",
              "explainMarks": [
                [
                  "Offers 220V Power in a corner spot but lacks the essential plumbing line for a sink",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "220V電源のみで",
                  "cue"
                ],
                [
                  "流し台に不可欠な水道配管がありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 4
        },
        {
          "id": "f02-q67",
          "family": "f02-q67-floral-malcolm-afternoon",
          "number": 67,
          "prompt": "What will Malcolm do after lunch?",
          "skill": "part3.action.closing-commitment",
          "evidence": "I'll measure all three coolers after lunch and email him the spec sheet.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Move potted succulents into the sunlit window bays",
              "explain": "Trap: Echoes Malcolm's earlier comment about saving sunny spots for succulents once the shop opens, not his afternoon task.",
              "jaExplain": "罠: 窓際に多肉植物を置くのは開店後のレイアウト方針であり、昼食後の作業ではありません。",
              "explainMarks": [
                [
                  "Echoes Malcolm's earlier comment about saving sunny spots for succulents once the shop opens",
                  "trap"
                ],
                [
                  "not his afternoon task",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓際に多肉植物を置くのは開店後のレイアウト方針であり",
                  "cue"
                ],
                [
                  "昼食後の作業ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Meet the contractor at the studio for a walkthrough",
              "explain": "Trap: The walkthrough is scheduled for Monday, whereas Malcolm's measuring task happens after lunch today.",
              "jaExplain": "罠: 施工業者との現地確認（walkthrough）は月曜日であり、今日の昼食後ではありません。",
              "explainMarks": [
                [
                  "The walkthrough is scheduled for Monday",
                  "cue"
                ],
                [
                  "Malcolm's measuring task happens after lunch today",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "施工業者との現地確認（walkthrough）は月曜日であり",
                  "cue"
                ],
                [
                  "今日の昼食後ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Order a deep rinse sink and extra water buckets",
              "explain": "Wrong: Nora mentions needing a sink for water buckets to justify plumbing, but Malcolm is not placing a supply order.",
              "jaExplain": "誤り: シンクやバケツは水道が必要な理由として出ただけで、発注予定ではありません。",
              "explainMarks": [
                [
                  "Nora mentions needing a sink for water buckets to justify plumbing",
                  "cue"
                ],
                [
                  "Malcolm is not placing a supply order",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シンクやバケツは水道が必要な理由として出ただけで",
                  "cue"
                ],
                [
                  "発注予定ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Measure the refrigerated cases and email their dimensions",
              "explain": "Correct: Directly paraphrases 'measure all three coolers after lunch and email him the spec sheet'.",
              "jaExplain": "正解: 昼食後に冷蔵ケース3台の寸法を測り、仕様書を業者へメール送付するという最終発言と一致します。",
              "explainMarks": [
                [
                  "Directly paraphrases 'measure all three coolers after lunch and email him the spec sheet'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昼食後に冷蔵ケース3台の寸法を測り",
                  "answer"
                ],
                [
                  "仕様書を業者へメール送付するという最終発言と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.speaker-attribution-next",
          "evidenceTurn": 6
        }
      ]
    },
    {
      "id": "f02-p3-13",
      "family": "f02-p3-13-labware-voucher-3spk-intent",
      "part": 3,
      "range": [
        68,
        70
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock02/f02-p3-13.mp3",
      "leadIn": "Questions 68 through 70 refer to the following conversation with three speakers and voucher.",
      "accents": [
        "US",
        "AU",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Man 1 (Grant)",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Lydia and Simon, I'm placing our Apex Labware order for the water-testing lab: three boxes of borosilicate flasks and one digital precision scale.",
          "start": 6.55,
          "end": 15.55
        },
        {
          "speaker": "Woman (Lydia)",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Hold on, Grant. Apex emailed a seasonal voucher yesterday, and we can apply one code at checkout.",
          "start": 15.83,
          "end": 21.86
        },
        {
          "speaker": "Man 2 (Simon)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Our centrifuges were serviced last month, so skip calibration. Should we pick the glassware code or the scale code?",
          "start": 22.14,
          "end": 28.68
        },
        {
          "speaker": "Woman (Lydia)",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Check the cart subtotal first. The flasks are eight hundred sixty dollars and the scale is four hundred ten, totaling twelve hundred seventy dollars. That puts us over the minimum for the biggest whole-order discount.",
          "start": 28.96,
          "end": 41.16
        },
        {
          "speaker": "Man 1 (Grant)",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "That whole-order code saves us over three hundred dollars! Should we wait until July second when the third-quarter budget opens?",
          "start": 41.44,
          "end": 48.22
        },
        {
          "speaker": "Man 2 (Simon)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Take a look at the expiration date on that voucher.",
          "start": 48.5,
          "end": 50.69
        },
        {
          "speaker": "Man 1 (Grant)",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Oh, June thirtieth! Good catch. I'll submit the order under our remaining second-quarter funds right now.",
          "start": 50.97,
          "end": 56.11
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 3 GRAPHIC · SUPPLIER VOUCHER",
        "title": "Apex Labware Seasonal Procurement Voucher",
        "subtitle": "Apply One Code at Checkout · Expires June 30",
        "lines": [
          "APEX LABWARE · SUMMER LAB SAVINGS",
          "12% OFF Borosilicate Glassware Sets (Code: GLASS12)",
          "18% OFF Digital Precision Scales (Code: SCALE18)",
          "FREE Calibration on Benchtop Centrifuges (Code: SPIN00)",
          "25% OFF Any Single Order Over $1,200 (Code: LAB25)"
        ],
        "highlightLine": 4,
        "footnote": "Limit one promotional code per purchase order. Valid through June 30.",
        "bridgeNote": "Grant buys borosilicate flasks ($860) plus a digital precision scale ($410) for a $1,270 subtotal. Because $1,270 exceeds the $1,200 minimum, they unlock 25% off the entire order, mapping to Code LAB25 (never spoken aloud).",
        "jaBridgeNote": "フラスコ（860ドル）と精密はかり（410ドル）の合計が1,270ドルとなり1,200ドル超の条件を満たすため、個別割引（12%/18%）より有利な25%割引コード LAB25（音声未発話）が正解になります。"
      },
      "questions": [
        {
          "id": "f02-q68",
          "family": "f02-q68-labware-items-ordered",
          "number": 68,
          "prompt": "What is Grant ordering for the water-testing laboratory?",
          "skill": "part3.detail.order-paraphrase",
          "evidence": "three boxes of borosilicate flasks and one digital precision scale.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Benchtop centrifuges and calibration kits",
              "explain": "Trap: Simon explicitly skips centrifuge calibration because their centrifuges were serviced last month.",
              "jaExplain": "罠: 遠心分離機は先月点検済みで校正は不要とSimonが明示的に除外しています。",
              "explainMarks": [
                [
                  "Simon explicitly skips centrifuge calibration because their centrifuges were serviced last month",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遠心分離機は先月点検済みで校正は不要とSimonが明示的に除外しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Water-filtration membranes and storage racks",
              "explain": "Trap: Plays on 'water-testing lab' to invent unrelated lab supplies not in Grant's cart.",
              "jaExplain": "罠: 水質検査室（water-testing lab）という語から連想させた別備品で、注文品ではありません。",
              "explainMarks": [
                [
                  "Plays on 'water-testing lab' to invent unrelated lab supplies not in Grant's cart",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水質検査室（water-testing lab）という語から連想させた別備品で",
                  "cue"
                ],
                [
                  "注文品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Glass laboratory flasks and an electronic scale",
              "explain": "Correct: Paraphrases Grant's exact shopping list of 'three boxes of borosilicate flasks and one digital precision scale'.",
              "jaExplain": "正解: ホウケイ酸ガラス製フラスコ3箱とデジタル精密はかり1台という注文内容の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases Grant's exact shopping list of 'three boxes of borosilicate flasks and one digital precision scale'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホウケイ酸ガラス製フラスコ3箱とデジタル精密はかり1台という注文内容の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Replacement glass covers for digital monitors",
              "explain": "Trap: Blends 'borosilicate flasks' and 'digital precision scale' into an invented item.",
              "jaExplain": "罠: ガラス製フラスコとデジタル精密はかりの語を混ぜて作った架空の品目です。",
              "explainMarks": [
                [
                  "Blends 'borosilicate flasks' and 'digital precision scale' into an invented item",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ガラス製フラスコとデジタル精密はかりの語を混ぜて作った架空の品目です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.three-speaker-tracking",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q69",
          "family": "f02-q69-labware-graphic-code",
          "number": 69,
          "prompt": "Look at the graphic. Which promotional code should Grant apply at checkout?",
          "skill": "part3.graphic.coupon-threshold",
          "evidence": "totaling twelve hundred seventy dollars. That puts us over the minimum for the biggest whole-order discount.",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "GLASS12",
              "explain": "Trap: Gives only 12% off glassware alone, which Lydia rejects in favor of the 25% whole-order discount.",
              "jaExplain": "罠: ガラス器具のみ12%割引で、注文全体25%割引より割引率が低いため不採用です。",
              "explainMarks": [
                [
                  "Gives only 12% off glassware alone",
                  "cue"
                ],
                [
                  "which Lydia rejects in favor of the 25% whole-order discount",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ガラス器具のみ12%割引で",
                  "cue"
                ],
                [
                  "注文全体25%割引より割引率が低いため不採用です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "SCALE18",
              "explain": "Trap: Gives 18% off digital scales only, whereas their $1,270 cart unlocks 25% off the entire order.",
              "jaExplain": "罠: 精密はかり単体18%割引であり、合計1,270ドルで適用できる25%全体割引に劣ります。",
              "explainMarks": [
                [
                  "Gives 18% off digital scales only",
                  "cue"
                ],
                [
                  "their $1,270 cart unlocks 25% off the entire order",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "精密はかり単体18%割引であり",
                  "cue"
                ],
                [
                  "合計1,270ドルで適用できる25%全体割引に劣ります",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "SPIN00",
              "explain": "Wrong: Covers free centrifuge calibration, which Simon skips because servicing finished last month.",
              "jaExplain": "誤り: 遠心分離機の無料校正コードですが、先月整備済みのため不要です。",
              "explainMarks": [
                [
                  "Covers free centrifuge calibration",
                  "cue"
                ],
                [
                  "which Simon skips because servicing finished last month",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遠心分離機の無料校正コードですが",
                  "cue"
                ],
                [
                  "先月整備済みのため不要です",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "LAB25",
              "explain": "Correct: Because $860 + $410 = $1,270 exceeds the $1,200 minimum, LAB25 applies 25% off the entire order (code never spoken aloud).",
              "jaExplain": "正解: 合計1,270ドルで1,200ドル超の条件を満たし、注文全体25%割引となる未発話コード LAB25 が正解です。",
              "explainMarks": [
                [
                  "$860 + $410 = $1,270 exceeds the $1,200 minimum",
                  "answer"
                ],
                [
                  "LAB25 applies 25% off the entire order (code never spoken aloud)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "合計1,270ドルで1,200ドル超の条件を満たし",
                  "answer"
                ],
                [
                  "注文全体25%割引となる未発話コード LAB25 が正解です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p3.graphic-crossref",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q70",
          "family": "f02-q70-labware-intention-expiry",
          "number": 70,
          "prompt": "What does Simon imply when he says, \"Take a look at the expiration date on that voucher.\"?",
          "skill": "part3.intention.graphic-deadline",
          "evidence": "Take a look at the expiration date on that voucher.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "A",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Waiting until July second would prevent them from using the discount.",
              "explain": "Correct: Points Grant to the June 30 expiration date on the voucher, persuading him to submit the purchase order immediately under second-quarter funds.",
              "jaExplain": "正解: クーポンの有効期限が6月30日であるため、7月2日まで待つと割引が使えなくなると気づかせる意図です。",
              "explainMarks": [
                [
                  "Points Grant to the June 30 expiration date on the voucher",
                  "answer"
                ],
                [
                  "persuading him to submit the purchase order immediately under second-quarter funds",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クーポンの有効期限が6月30日であるため",
                  "answer"
                ],
                [
                  "7月2日まで待つと割引が使えなくなると気づかせる意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The voucher already expired at the end of last month.",
              "explain": "Wrong: Grant immediately submits the order right now under second-quarter funds, proving June 30 has not passed yet.",
              "jaExplain": "誤り: Grantは今すぐ第2四半期予算で発注するため、期限切れではなく6月30日が目前という状況です。",
              "explainMarks": [
                [
                  "Grant immediately submits the order right now under second-quarter funds",
                  "cue"
                ],
                [
                  "proving June 30 has not passed yet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Grantは今すぐ第2四半期予算で発注するため",
                  "cue"
                ],
                [
                  "期限切れではなく6月30日が目前という状況です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Apex Labware printed the wrong year on the flyer.",
              "explain": "Wrong: There is no printing mistake; the June 30 deadline simply precedes July 2.",
              "jaExplain": "誤り: 印刷ミスではなく、有効期限が第3四半期開始（7月2日）より前であることを指しています。",
              "explainMarks": [
                [
                  "There is no printing mistake",
                  "trap"
                ],
                [
                  "the June 30 deadline simply precedes July 2.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷ミスではなく",
                  "trap"
                ],
                [
                  "有効期限が第3四半期開始（7月2日）より前であることを指しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "They should split the items into two separate orders before June thirtieth.",
              "explain": "Wrong: Splitting the order would drop the subtotal below $1,200 and forfeit the 25% LAB25 discount.",
              "jaExplain": "誤り: 注文を分割すると1,200ドル未満になり25%割引が使えなくなるため逆効果です。",
              "explainMarks": [
                [
                  "Splitting the order would drop the subtotal below $1,200 and forfeit the 25% LAB25 discount",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "注文を分割すると1,200ドル未満になり25%割引が使えなくなるため逆効果です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p3.implied-intention-quote",
          "evidenceTurn": 5
        }
      ]
    }
  ],
  "part4": [
    {
      "id": "f02-p4-01",
      "part": 4,
      "range": [
        71,
        73
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-01.mp3",
      "accents": [
        "US"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.voicemail",
      "leadIn": "Questions 71 through 73 refer to the following telephone message.",
      "turns": [
        {
          "speaker": "Lauren Alvarez",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Hello Mr. Fujimoto, this is Lauren Alvarez calling from Alderwood Upholstery Studio regarding the sixteen lobby armchairs we have been refurbishing for Bayside Suites Hotel.",
          "start": 5.27,
          "end": 16.36
        },
        {
          "speaker": "Lauren Alvarez",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Good news first: our craftspeople finished reupholstering twelve of the chairs in the stain-resistant charcoal linen you approved last month, and those twelve frames passed our final stitching check this morning.",
          "start": 16.64,
          "end": 28.89
        },
        {
          "speaker": "Lauren Alvarez",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "However, the final bolt of matching charcoal fabric from our textile mill in North Carolina arrived with a dye flaw, so we rejected it and ordered a replacement roll.",
          "start": 29.17,
          "end": 40.05
        },
        {
          "speaker": "Lauren Alvarez",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Rather than holding up your entire lounge reopening, we can deliver the twelve completed chairs this Thursday afternoon and bring the remaining four next Wednesday at no extra delivery charge.",
          "start": 40.33,
          "end": 52.14
        },
        {
          "speaker": "Lauren Alvarez",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Please call me back at extension two zero four before five o'clock today to confirm whether your rear service dock can accept a split shipment.",
          "start": 52.42,
          "end": 61.22
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q71",
          "family": "f02-p4-01-upholstery-split-delivery-purpose",
          "number": 71,
          "prompt": "Why is the speaker calling Mr. Fujimoto?",
          "skill": "Monologue Opening Purpose & Update",
          "evidence": "the sixteen lobby armchairs we have been refurbishing for Bayside Suites Hotel",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To request final payment for a completed furniture order",
              "explain": "Wrong: Only twelve of the sixteen chairs are ready, and the caller asks for delivery confirmation rather than payment.",
              "jaExplain": "誤り: 完成しているのは16脚中12脚のみで、請求ではなく分割納品の可否確認の連絡です。",
              "explainMarks": [
                [
                  "Only twelve of the sixteen chairs are ready",
                  "cue"
                ],
                [
                  "the caller asks for delivery confirmation rather than payment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "完成しているのは16脚中12脚のみで",
                  "cue"
                ],
                [
                  "請求ではなく分割納品の可否確認の連絡です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To provide a status update on a hotel furniture refurbishment",
              "explain": "Correct: Lauren Alvarez calls to report that twelve lobby armchairs are finished, four are delayed by a fabric flaw, and a split delivery is possible.",
              "jaExplain": "正解: ホテルのロビー用肘掛け椅子16脚の張り替え進捗と、生地不良に伴う分割納品の提案を伝える連絡です。",
              "explainMarks": [
                [
                  "Lauren Alvarez calls to report that twelve lobby armchairs are finished",
                  "answer"
                ],
                [
                  "four are delayed by a fabric flaw",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホテルのロビー用肘掛け椅子16脚の張り替え進捗と",
                  "answer"
                ],
                [
                  "生地不良に伴う分割納品の提案を伝える連絡です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To ask him to select a different fabric color for the lobby",
              "explain": "Wrong: Mr. Fujimoto already approved charcoal linen last month, and the studio ordered a replacement roll in the same color.",
              "jaExplain": "誤り: チャコール色のリネン生地は先月承認済みで、同じ色の代替ロールを再発注しているため色変更の依頼ではありません。",
              "jaExplainMarks": [
                [
                  "チャコール色のリネン生地は先月承認済みで",
                  "cue"
                ],
                [
                  "同じ色の代替ロールを再発注しているため色変更の依頼ではありません",
                  "trap"
                ]
              ],
              "explainMarks": [
                [
                  "Mr. Fujimoto already approved charcoal linen last month",
                  "cue"
                ],
                [
                  "the studio ordered a replacement roll in the same color",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To invite him to inspect armchairs at the textile mill",
              "explain": "Trap: Echoes 'textile mill', which is only the North Carolina supplier of the fabric; the studio already checked the twelve chairs itself.",
              "jaExplain": "ひっかけ: 織物工場(textile mill)は生地の仕入れ先であり、検査のために招待する内容ではありません。",
              "explainMarks": [
                [
                  "Echoes 'textile mill'",
                  "trap"
                ],
                [
                  "which is only the North Carolina supplier of the fabric",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "織物工場(textile mill)は生地の仕入れ先であり",
                  "cue"
                ],
                [
                  "検査のために招待する内容ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.purpose-audience-speaker",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q72",
          "family": "f02-p4-01-fabric-dye-flaw-delay",
          "number": 72,
          "prompt": "Why are four of the armchairs delayed?",
          "skill": "Problem Cause Paraphrase",
          "evidence": "the final bolt of matching charcoal fabric from our textile mill in North Carolina arrived with a dye flaw",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Wooden frames failed the studio's stitching inspection.",
              "explain": "Trap: Reverses the spoken fact; the twelve finished frames actually passed the final stitching check this morning.",
              "jaExplain": "ひっかけ: 完成した12脚は今朝の縫製検査に合格(passed)しており、不合格による遅延ではありません。",
              "explainMarks": [
                [
                  "Reverses the spoken fact",
                  "cue"
                ],
                [
                  "the twelve finished frames actually passed the final stitching check this morning",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "完成した12脚は今朝の縫製検査に合格(passed)しており",
                  "cue"
                ],
                [
                  "不合格による遅延ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The hotel postponed its lounge reopening date.",
              "explain": "Trap: Echoes 'lounge reopening', which the studio is trying not to hold up by proposing a split shipment.",
              "jaExplain": "ひっかけ: ラウンジ再開を遅らせないよう分割納品を提案しているだけで、ホテル側が延期したわけではありません。",
              "explainMarks": [
                [
                  "Echoes 'lounge reopening'",
                  "trap"
                ],
                [
                  "which the studio is trying not to hold up by proposing a split shipment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ラウンジ再開を遅らせないよう分割納品を提案しているだけで",
                  "cue"
                ],
                [
                  "ホテル側が延期したわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A delivery truck broke down in North Carolina.",
              "explain": "Trap: Echoes 'North Carolina', which is where the textile mill is located, not the site of a vehicle breakdown.",
              "jaExplain": "ひっかけ: ノースカロライナは生地工場の所在地であり、配送トラック故障の話ではありません。",
              "explainMarks": [
                [
                  "Echoes 'North Carolina'",
                  "trap"
                ],
                [
                  "not the site of a vehicle breakdown",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ノースカロライナは生地工場の所在地であり",
                  "cue"
                ],
                [
                  "配送トラック故障の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A shipment of upholstery material had a coloring defect.",
              "explain": "Correct: Paraphrases 'the final bolt of matching charcoal fabric... arrived with a dye flaw', causing the studio to reject it and reorder.",
              "jaExplain": "正解: 最後の1反の生地に染色不良(dye flaw)があり、返品して代替品を再発注したためという理由の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'the final bolt of matching charcoal fabric..",
                  "answer"
                ],
                [
                  "arrived with a dye flaw', causing the studio to reject it and reorder",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最後の1反の生地に染色不良(dye flaw)があり",
                  "answer"
                ],
                [
                  "返品して代替品を再発注したためという理由の言い換えです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q73",
          "family": "f02-p4-01-split-shipment-callback",
          "number": 73,
          "prompt": "What does the speaker ask Mr. Fujimoto to do before five o'clock today?",
          "skill": "Closing Action Request",
          "evidence": "confirm whether your rear service dock can accept a split shipment",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Let her know if the hotel can receive two separate deliveries",
              "explain": "Correct: Paraphrases 'call me back at extension two zero four before five o'clock today to confirm whether your rear service dock can accept a split shipment'.",
              "jaExplain": "正解: 今日5時までに内線204へ折り返し、裏口搬入口で分割納品(split shipment)を受け入れられるか知らせてほしいという依頼です。",
              "explainMarks": [
                [
                  "Paraphrases 'call me back at extension two zero four before five o'clock today to confirm whether your rear service dock can accept a split shipment'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今日5時までに内線204へ折り返し",
                  "answer"
                ],
                [
                  "裏口搬入口で分割納品(split shipment)を受け入れられるか知らせてほしいという依頼です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Approve an extra delivery fee for next Wednesday",
              "explain": "Trap: Directly contradicted by the recording, which states the remaining four chairs will be delivered 'at no extra delivery charge'.",
              "jaExplain": "ひっかけ: 残り4脚の配送料は無料(at no extra delivery charge)と明言されており、追加費用の承認は不要です。",
              "explainMarks": [
                [
                  "Directly contradicted by the recording",
                  "cue"
                ],
                [
                  "which states the remaining four chairs will be delivered 'at no extra delivery charge'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "残り4脚の配送料は無料(at no extra delivery charge)と明言されており",
                  "cue"
                ],
                [
                  "追加費用の承認は不要です",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Send a hotel van to pick up twelve chairs on Thursday",
              "explain": "Wrong: Alderwood Upholstery Studio is offering to deliver the twelve chairs to the hotel's rear service dock, not asking the hotel to collect them.",
              "jaExplain": "誤り: 工房側がホテルの裏口搬入口へ配送する提案であり、ホテルに引き取りに来るよう頼んではいません。",
              "explainMarks": [
                [
                  "Alderwood Upholstery Studio is offering to deliver the twelve chairs to the hotel's rear service dock",
                  "cue"
                ],
                [
                  "not asking the hotel to collect them",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "工房側がホテルの裏口搬入口へ配送する提案であり",
                  "cue"
                ],
                [
                  "ホテルに引き取りに来るよう頼んではいません",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Contact the fabric supplier directly about the replacement roll",
              "explain": "Wrong: The upholstery studio already rejected the flawed bolt and ordered the replacement roll from the mill itself.",
              "jaExplain": "誤り: 代替ロールの発注は工房側がすでに済ませており、藤本氏が工場へ直接連絡する必要はありません。",
              "explainMarks": [
                [
                  "The upholstery studio already rejected the flawed bolt and ordered the replacement roll from the mill itself",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代替ロールの発注は工房側がすでに済ませており",
                  "cue"
                ],
                [
                  "藤本氏が工場へ直接連絡する必要はありません",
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
      "id": "f02-p4-02",
      "part": 4,
      "range": [
        74,
        76
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-02.mp3",
      "accents": [
        "UK"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.announcement",
      "leadIn": "Questions 74 through 76 refer to the following airport announcement.",
      "turns": [
        {
          "speaker": "Gate Agent",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Good afternoon, passengers waiting at Gate Twelve for Meridian Air Flight two eighteen to Reykjavik.",
          "start": 5.43,
          "end": 10.83
        },
        {
          "speaker": "Gate Agent",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Our inbound aircraft has just finished de-icing on the north apron, so boarding will start fifteen minutes later than printed on your boarding pass, at three twenty instead of three oh five.",
          "start": 11.11,
          "end": 22.13
        },
        {
          "speaker": "Gate Agent",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Because today's cabin is completely full, overhead bin space will be tight. Any traveler carrying a wheeled cabin bag may check it right here at the gate counter free of charge, and we will tag it straight through to Reykjavik.",
          "start": 22.41,
          "end": 35.4
        },
        {
          "speaker": "Gate Agent",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Please remove portable battery packs and prescription medication from any bag before handing it over.",
          "start": 35.68,
          "end": 41.45
        },
        {
          "speaker": "Gate Agent",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "When boarding opens, families with young children and priority members will be invited down the jet bridge first, followed by row numbers announced from the back of the plane forward.",
          "start": 41.73,
          "end": 51.61
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q74",
          "family": "f02-p4-02-boarding-delay-deicing",
          "number": 74,
          "prompt": "Why has boarding for Flight 218 been delayed?",
          "skill": "Cause of Transit Delay",
          "evidence": "Our inbound aircraft has just finished de-icing on the north apron",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "The flight was reassigned to a gate on the north concourse.",
              "explain": "Trap: Echoes 'north' from 'north apron', where the incoming plane was de-iced; boarding still takes place at Gate Twelve.",
              "jaExplain": "ひっかけ: north は駐機場(north apron)の位置であり、12番ゲートからの変更はありません。",
              "explainMarks": [
                [
                  "Echoes 'north' from 'north apron'",
                  "trap"
                ],
                [
                  "where the incoming plane was de-iced",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "north は駐機場(north apron)の位置であり",
                  "cue"
                ],
                [
                  "12番ゲートからの変更はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Ground staff are still loading passengers' checked luggage.",
              "explain": "Wrong: Gate-checking is being offered voluntarily now for wheeled cabin bags; luggage loading did not cause the fifteen-minute delay.",
              "jaExplain": "誤り: ゲート預け入れはこれから希望者を募る案内であり、遅れの原因は手荷物積み込みではありません。",
              "explainMarks": [
                [
                  "Gate-checking is being offered voluntarily now for wheeled cabin bags",
                  "cue"
                ],
                [
                  "luggage loading did not cause the fifteen-minute delay",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ゲート預け入れはこれから希望者を募る案内であり",
                  "cue"
                ],
                [
                  "遅れの原因は手荷物積み込みではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The arriving plane needed ice removed before reaching the gate.",
              "explain": "Correct: Paraphrases 'Our inbound aircraft has just finished de-icing on the north apron', pushing boarding from 3:05 to 3:20.",
              "jaExplain": "正解: 到着機の除氷作業(de-icing)が今終わったばかりのため、搭乗開始が3時5分から3時20分へ15分遅れた説明と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'Our inbound aircraft has just finished de-icing on the north apron'",
                  "answer"
                ],
                [
                  "pushing boarding from 3:05 to 3:20.",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "到着機の除氷作業(de-icing)が今終わったばかりのため",
                  "answer"
                ],
                [
                  "搭乗開始が3時5分から3時20分へ15分遅れた説明と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Airport security closed the jet bridge for an equipment check.",
              "explain": "Wrong: The jet bridge is mentioned only as the walkway priority groups will use once boarding begins at 3:20.",
              "jaExplain": "誤り: ボーディングブリッジは搭乗開始時の動線として言及されただけで、保安点検による閉鎖ではありません。",
              "explainMarks": [
                [
                  "The jet bridge is mentioned only as the walkway priority groups will use once boarding begins at 3:20.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ボーディングブリッジは搭乗開始時の動線として言及されただけで",
                  "cue"
                ],
                [
                  "保安点検による閉鎖ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.midtalk-revision",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q75",
          "family": "f02-p4-02-gate-check-safety-items",
          "number": 75,
          "prompt": "What are passengers who check a rolling bag at the gate reminded to take out first?",
          "skill": "Conditional Safety Instruction",
          "evidence": "Please remove portable battery packs and prescription medication from any bag before handing it over.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Spare power banks and prescribed medicine",
              "explain": "Correct: Paraphrases 'portable battery packs and prescription medication' that must be removed before handing over a gate-checked bag.",
              "jaExplain": "正解: 預ける前にモバイルバッテリー(portable battery packs)と処方薬(prescription medication)を取り出す指示の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'portable battery packs and prescription medication' that must be removed before handing over a gate-checked bag",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "預ける前にモバイルバッテリー(portable battery packs)と処方薬(prescription medication)を取り出す指示の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Printed boarding passes and passports",
              "explain": "Trap: Echoes 'boarding pass' from the earlier delay sentence, where it referred only to the originally printed 3:05 boarding time.",
              "jaExplain": "ひっかけ: boarding pass は冒頭で元の搭乗時刻3時5分の記載に触れただけで、バッグから取り出す品目ではありません。",
              "explainMarks": [
                [
                  "Echoes 'boarding pass' from the earlier delay sentence",
                  "trap"
                ],
                [
                  "where it referred only to the originally printed 3:05 boarding time",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "boarding pass は冒頭で元の搭乗時刻3時5分の記載に触れただけで",
                  "cue"
                ],
                [
                  "バッグから取り出す品目ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Heavy winter coats for the Reykjavik weather",
              "explain": "Wrong: Although the destination is Reykjavik and the plane was de-iced, the agent asks travelers to remove batteries and medicine, not clothing.",
              "jaExplain": "誤り: レイキャビク行きや除氷作業から冬物衣類を連想させますが、取り出すよう求められたのはバッテリーと処方薬です。",
              "explainMarks": [
                [
                  "the destination is Reykjavik and the plane was de-iced",
                  "cue"
                ],
                [
                  "not clothing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "レイキャビク行きや除氷作業から冬物衣類を連想させますが",
                  "cue"
                ],
                [
                  "取り出すよう求められたのはバッテリーと処方薬です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Laptop computers and breakable souvenirs",
              "explain": "Wrong: The announcement specifies portable battery packs and prescription medication rather than laptops or souvenirs.",
              "jaExplain": "誤り: 案内で具体的に挙げられたのは携帯バッテリーと処方薬であり、ノートPCや土産物ではありません。",
              "explainMarks": [
                [
                  "The announcement specifies portable battery packs and prescription medication",
                  "cue"
                ],
                [
                  "rather than laptops or souvenirs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "案内で具体的に挙げられたのは携帯バッテリーと処方薬であり",
                  "cue"
                ],
                [
                  "ノートPCや土産物ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.conditional-exception",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q76",
          "family": "f02-p4-02-boarding-sequence-order",
          "number": 76,
          "prompt": "How will general seating rows be boarded after priority passengers?",
          "skill": "Closing Sequence Detail",
          "evidence": "followed by row numbers announced from the back of the plane forward",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Passengers with window seats will board ahead of aisle seats.",
              "explain": "Wrong: Boarding proceeds by row numbers from the rear toward the front, not by window-versus-aisle seat position.",
              "jaExplain": "誤り: 窓側・通路側の順ではなく、後方の列番号から前方へ向かって案内されます。",
              "explainMarks": [
                [
                  "Boarding proceeds by row numbers from the rear toward the front",
                  "cue"
                ],
                [
                  "not by window-versus-aisle seat position",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓側・通路側の順ではなく",
                  "trap"
                ],
                [
                  "後方の列番号から前方へ向かって案内されます",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Travelers without rolling bags will be called before everyone else.",
              "explain": "Trap: Confuses the free gate-check offer for rolling bags with the boarding sequence, which starts with families and priority members.",
              "jaExplain": "ひっかけ: キャリーバッグの無料預け入れ案内と搭乗順を混同した誤答。最初は小さなお子様連れの家族と優先会員です。",
              "explainMarks": [
                [
                  "Confuses the free gate-check offer for rolling bags with the boarding sequence",
                  "trap"
                ],
                [
                  "which starts with families and priority members",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "キャリーバッグの無料預け入れ案内と搭乗順を混同した誤答",
                  "trap"
                ],
                [
                  "最初は小さなお子様連れの家族と優先会員です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Front-cabin rows will enter first and move toward the rear.",
              "explain": "Trap: Reverses the stated direction; the agent explicitly says rows will be called 'from the back of the plane forward'.",
              "jaExplain": "ひっかけ: 順番が逆です。機体の前方からではなく後方から前方へ(from the back of the plane forward)呼び出されます。",
              "explainMarks": [
                [
                  "Reverses the stated direction",
                  "cue"
                ],
                [
                  "the agent explicitly says rows will be called 'from the back of the plane forward'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "順番が逆です",
                  "cue"
                ],
                [
                  "機体の前方からではなく後方から前方へ(from the back of the plane forward)呼び出されます",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Rear rows will be called first, moving toward the front.",
              "explain": "Correct: Matches 'row numbers announced from the back of the plane forward' immediately after families with young children and priority members.",
              "jaExplain": "正解: 子連れ家族と優先会員に続き、後方の列から前方に向かって順に搭乗する案内と一致します。",
              "explainMarks": [
                [
                  "Matches 'row numbers announced from the back of the plane forward' immediately after families with young children and priority members",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "子連れ家族と優先会員に続き",
                  "answer"
                ],
                [
                  "後方の列から前方に向かって順に搭乗する案内と一致します",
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
      "id": "f02-p4-03",
      "part": 4,
      "range": [
        77,
        79
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-03.mp3",
      "accents": [
        "CA"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.broadcast",
      "leadIn": "Questions 77 through 79 refer to the following radio broadcast.",
      "turns": [
        {
          "speaker": "Radio Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "You are listening to Westcoast Business Radio ninety-eight point three, and here is your seven thirty traffic and commerce report.",
          "start": 5.74,
          "end": 12.1
        },
        {
          "speaker": "Radio Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Drivers heading into downtown across the Harbor Suspension Bridge should budget an extra twenty minutes this morning, as dense coastal fog has reduced visibility and lowered the posted speed limit to forty kilometers per hour.",
          "start": 12.38,
          "end": 23.58
        },
        {
          "speaker": "Radio Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "In local business news, courier startup Boreal Fleet announced today that it is doubling its electric cargo-bike division from thirty to sixty vehicles after winning a provincial clean-transit grant.",
          "start": 23.86,
          "end": 35.12
        },
        {
          "speaker": "Radio Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Founder Camille Tremblay says the expanded fleet will allow neighborhood grocers and pharmacies to offer same-day zero-emission deliveries without relying on large diesel vans.",
          "start": 35.4,
          "end": 45.88
        },
        {
          "speaker": "Radio Host",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Stay tuned after the eight o'clock news bulletin, when city transit director Samuel Mensah joins us live in the studio to discuss next year's commuter ferry schedule.",
          "start": 46.16,
          "end": 54.68
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q77",
          "family": "f02-p4-03-bridge-fog-speed-limit",
          "number": 77,
          "prompt": "Why are motorists crossing the Harbor Suspension Bridge experiencing delays?",
          "skill": "Weather & Traffic Cause",
          "evidence": "dense coastal fog has reduced visibility and lowered the posted speed limit",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Heavy fog has forced traffic to move at a reduced speed.",
              "explain": "Correct: Paraphrases 'dense coastal fog has reduced visibility and lowered the posted speed limit to forty kilometers per hour', adding twenty minutes.",
              "jaExplain": "正解: 濃い沿岸部の霧(dense coastal fog)で視界が悪化し、制限速度が時速40キロに引き下げられているためです。",
              "explainMarks": [
                [
                  "Paraphrases 'dense coastal fog has reduced visibility and lowered the posted speed limit to forty kilometers per hour'",
                  "answer"
                ],
                [
                  "adding twenty minutes",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "濃い沿岸部の霧(dense coastal fog)で視界が悪化し",
                  "answer"
                ],
                [
                  "制限速度が時速40キロに引き下げられているためです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A commuter ferry collision closed two southbound lanes.",
              "explain": "Trap: Echoes 'commuter ferry', which is only the topic of the eight o'clock studio interview, not a traffic accident.",
              "jaExplain": "ひっかけ: 通勤フェリー(commuter ferry)は8時以降のスタジオ対談のテーマであり、事故による通行止めではありません。",
              "explainMarks": [
                [
                  "Echoes 'commuter ferry'",
                  "trap"
                ],
                [
                  "not a traffic accident",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通勤フェリー(commuter ferry)は8時以降のスタジオ対談のテーマであり",
                  "cue"
                ],
                [
                  "事故による通行止めではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Crews are painting new bicycle lanes along the bridge deck.",
              "explain": "Trap: Combines the bridge report with the separate business story about Boreal Fleet's electric cargo bikes.",
              "jaExplain": "ひっかけ: 橋の渋滞情報と別ニュースの電動カーゴバイクの話題を混ぜた誤答です。",
              "explainMarks": [
                [
                  "Combines the bridge report with the separate business story about Boreal Fleet's electric cargo bikes",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "橋の渋滞情報と別ニュースの電動カーゴバイクの話題を混ぜた誤答です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Diesel delivery vans are blocked from entering downtown before eight.",
              "explain": "Trap: Echoes 'diesel vans' from Camille Tremblay's quote about how electric cargo bikes help local shops avoid relying on large vans.",
              "jaExplain": "ひっかけ: ディーゼル車(diesel vans)は地元小売店の配送手段の話に出てきた語で、橋の進入規制ではありません。",
              "explainMarks": [
                [
                  "Echoes 'diesel vans' from Camille Tremblay's quote about how electric cargo bikes help local shops avoid relying on large vans",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ディーゼル車(diesel vans)は地元小売店の配送手段の話に出てきた語で",
                  "cue"
                ],
                [
                  "橋の進入規制ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q78",
          "family": "f02-p4-03-boreal-fleet-grant-expansion",
          "number": 78,
          "prompt": "What enabled Boreal Fleet to double the size of its electric cargo-bike division?",
          "skill": "Business Report Detail",
          "evidence": "after winning a provincial clean-transit grant",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "A merger with a national pharmacy chain",
              "explain": "Trap: Pharmacies are customers that will use Boreal Fleet's same-day delivery service, not a merger partner.",
              "jaExplain": "ひっかけ: 薬局(pharmacies)は同社の当日配送を利用する顧客側であり、合併先ではありません。",
              "explainMarks": [
                [
                  "Pharmacies are customers that will use Boreal Fleet's same-day delivery service",
                  "cue"
                ],
                [
                  "not a merger partner",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "薬局(pharmacies)は同社の当日配送を利用する顧客側であり",
                  "cue"
                ],
                [
                  "合併先ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Proceeds from selling thirty older diesel trucks",
              "explain": "Trap: Thirty is the company's previous number of electric cargo bikes (now growing to sixty), not a fleet of diesel trucks being sold.",
              "jaExplain": "ひっかけ: 30台は従来の電動バイク保有数(60台へ倍増)であり、ディーゼル車売却の資金ではありません。",
              "explainMarks": [
                [
                  "Thirty is the company's previous number of electric cargo bikes (now growing to sixty)",
                  "cue"
                ],
                [
                  "not a fleet of diesel trucks being sold",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "30台は従来の電動バイク保有数(60台へ倍増)であり",
                  "cue"
                ],
                [
                  "ディーゼル車売却の資金ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Public funding awarded for clean transportation",
              "explain": "Correct: Paraphrases 'winning a provincial clean-transit grant', which funded the expansion from thirty to sixty electric cargo bikes.",
              "jaExplain": "正解: 州のクリーン交通助成金(provincial clean-transit grant)を獲得したことが倍増の原資という内容の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'winning a provincial clean-transit grant'",
                  "answer"
                ],
                [
                  "which funded the expansion from thirty to sixty electric cargo bikes",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "州のクリーン交通助成金(provincial clean-transit grant)を獲得したことが倍増の原資という内容の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Higher delivery fees charged to neighborhood grocers",
              "explain": "Wrong: The report cites a provincial grant as the funding source and says nothing about raising rates on local grocers.",
              "jaExplain": "誤り: 財源は州の助成金と明言されており、地元食料品店への配送料値上げではありません。",
              "explainMarks": [
                [
                  "The report cites a provincial grant as the funding source and says nothing about raising rates on local grocers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "財源は州の助成金と明言されており",
                  "cue"
                ],
                [
                  "地元食料品店への配送料値上げではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q79",
          "family": "f02-p4-03-radio-upcoming-interview",
          "number": 79,
          "prompt": "What will follow the eight o'clock news bulletin?",
          "skill": "Broadcast Schedule Preview",
          "evidence": "city transit director Samuel Mensah joins us live in the studio to discuss next year's commuter ferry schedule",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A live interview with the founder of Boreal Fleet",
              "explain": "Trap: Swaps the two named individuals; Camille Tremblay founded Boreal Fleet, whereas Samuel Mensah is the guest joining after eight o'clock.",
              "jaExplain": "ひっかけ: 人物の取り違え。Boreal Fleet創業者はソフィー・トレンブレイ氏で、8時以降の生出演ゲストは市交通局長のメンサー氏です。",
              "explainMarks": [
                [
                  "Swaps the two named individuals",
                  "cue"
                ],
                [
                  "Camille Tremblay founded Boreal Fleet",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "人物の取り違え",
                  "trap"
                ],
                [
                  "Boreal Fleet創業者はソフィー・トレンブレイ氏で",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A studio discussion about upcoming ferry timetables",
              "explain": "Correct: Matches 'city transit director Samuel Mensah joins us live in the studio to discuss next year's commuter ferry schedule'.",
              "jaExplain": "正解: 8時のニュース後、市交通局長のサミュエル・メンサー氏がスタジオ生出演し、来年の通勤フェリー時刻表を語る予定です。",
              "explainMarks": [
                [
                  "Matches 'city transit director Samuel Mensah joins us live in the studio to discuss next year's commuter ferry schedule'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "8時のニュース後",
                  "answer"
                ],
                [
                  "市交通局長のサミュエル・メンサー氏がスタジオ生出演し",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An updated marine fog warning for Harbor Bridge drivers",
              "explain": "Wrong: The fog advisory was just given during the 7:30 report; the 8:00 segment is a live interview on next year's ferry schedule.",
              "jaExplain": "誤り: 濃霧による橋の渋滞情報は今の7時半のコーナーで伝え終えており、8時以降はフェリー時刻表の対談です。",
              "explainMarks": [
                [
                  "The fog advisory was just given during the 7:30 report",
                  "cue"
                ],
                [
                  "the 8:00 segment is a live interview on next year's ferry schedule",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "濃霧による橋の渋滞情報は今の7時半のコーナーで伝え終えており",
                  "cue"
                ],
                [
                  "8時以降はフェリー時刻表の対談です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A call-in program for local grocery store owners",
              "explain": "Trap: Echoes 'neighborhood grocers' from the courier startup story rather than the announced interview with the transit director.",
              "jaExplain": "ひっかけ: 地元食料品店は電動バイク配送のニュースで出た語で、8時からのリスナー参加型の電話企画ではありません。",
              "explainMarks": [
                [
                  "Echoes 'neighborhood grocers' from the courier startup story",
                  "trap"
                ],
                [
                  "rather than the announced interview with the transit director",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地元食料品店は電動バイク配送のニュースで出た語で",
                  "cue"
                ],
                [
                  "8時からのリスナー参加型の電話企画ではありません",
                  "trap"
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
      "id": "f02-p4-04",
      "part": 4,
      "range": [
        80,
        82
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-04.mp3",
      "accents": [
        "AU"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.tour-guide",
      "leadIn": "Questions 80 through 82 refer to the following tour guide talk.",
      "turns": [
        {
          "speaker": "Factory Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Welcome, everyone, to Solaris Glassworks! I am Bridget, and over the next forty minutes I will walk you through how we transform crushed recycled bottles into architectural glass tiles.",
          "start": 4.85,
          "end": 17.34
        },
        {
          "speaker": "Factory Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Before we step onto the viewing mezzanine, please slip on a pair of clear safety glasses from the green bin beside me, and double-check that your shoelaces are securely tied.",
          "start": 17.62,
          "end": 27.88
        },
        {
          "speaker": "Factory Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Our first stop overlooks the main melting furnace, where glass reaches eleven hundred degrees Celsius. Honestly, I wouldn't wear a heavy wool coat past the next doorway.",
          "start": 28.16,
          "end": 38.3
        },
        {
          "speaker": "Factory Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Complimentary coat hooks are waiting right here in the reception hall if you would rather travel light.",
          "start": 38.58,
          "end": 43.77
        },
        {
          "speaker": "Factory Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "At the end of our walk, we will finish in the design showroom, where you can pick up a free coaster molded from reclaimed bottle glass and browse handmade lamp shades.",
          "start": 44.05,
          "end": 53.38
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q80",
          "family": "f02-p4-04-glassworks-recycled-tiles",
          "number": 80,
          "prompt": "What does Solaris Glassworks manufacture?",
          "skill": "Facility & Product Identification",
          "evidence": "transform crushed recycled bottles into architectural glass tiles",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Prescription safety eyewear for factory workers",
              "explain": "Trap: Echoes 'safety glasses', which are protective goggles visitors put on for the tour rather than the factory's product.",
              "jaExplain": "ひっかけ: 安全眼鏡(safety glasses)は見学者用の保護具であり、この工場の製造品ではありません。",
              "explainMarks": [
                [
                  "Echoes 'safety glasses'",
                  "trap"
                ],
                [
                  "which are protective goggles visitors put on for the tour rather than the factory's product",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "安全眼鏡(safety glasses)は見学者用の保護具であり",
                  "cue"
                ],
                [
                  "この工場の製造品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Refillable beverage bottles for local breweries",
              "explain": "Trap: Reverses input and output; crushed recycled bottles are the raw material melted down, not the finished goods produced.",
              "jaExplain": "ひっかけ: 砕いた回収ボトルは原料であり、飲料用ボトルを新規製造しているわけではありません。",
              "explainMarks": [
                [
                  "Reverses input and output",
                  "cue"
                ],
                [
                  "not the finished goods produced",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "砕いた回収ボトルは原料であり",
                  "cue"
                ],
                [
                  "飲料用ボトルを新規製造しているわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Industrial furnaces for ceramic studios",
              "explain": "Trap: Echoes 'melting furnace', which is the in-house equipment used to melt glass on the factory floor.",
              "jaExplain": "ひっかけ: 溶解炉(melting furnace)は工場内でガラスを溶かす設備であり、販売用の炉を製造しているわけではありません。",
              "explainMarks": [
                [
                  "Echoes 'melting furnace'",
                  "trap"
                ],
                [
                  "which is the in-house equipment used to melt glass on the factory floor",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "溶解炉(melting furnace)は工場内でガラスを溶かす設備であり",
                  "cue"
                ],
                [
                  "販売用の炉を製造しているわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Building tiles made from recycled glass",
              "explain": "Correct: Paraphrases 'transform crushed recycled bottles into architectural glass tiles' from Bridget's opening welcome.",
              "jaExplain": "正解: 砕いたリサイクル瓶を建材用ガラスタイル(architectural glass tiles)へ加工している説明と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'transform crushed recycled bottles into architectural glass tiles' from Bridget's opening welcome",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "砕いたリサイクル瓶を建材用ガラスタイル(architectural glass tiles)へ加工している説明と一致します",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.purpose-audience-speaker",
          "evidenceTurn": 0
        },
        {
          "id": "f02-q81",
          "family": "f02-p4-04-wool-coat-intention",
          "number": 81,
          "prompt": "What does the speaker imply when she says, \"I wouldn't wear a heavy wool coat past the next doorway\"?",
          "skill": "Solo-Speaker Intention (Humorous Warning)",
          "evidence": "I wouldn't wear a heavy wool coat past the next doorway.",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "B",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Loose wool fibers can contaminate the molten glass.",
              "explain": "Wrong: The comment immediately follows noting the 1,100-degree furnace and precedes offering coat hooks for comfort, not contamination rules.",
              "jaExplain": "誤り: 1,100度の溶解炉に言及した直後にコート掛けを案内しており、異物混入防止ではなく暑さへの助言です。",
              "explainMarks": [
                [
                  "The comment immediately follows noting the 1,100-degree furnace and precedes offering coat hooks for comfort",
                  "cue"
                ],
                [
                  "not contamination rules",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1,100度の溶解炉に言及した直後にコート掛けを案内しており",
                  "cue"
                ],
                [
                  "異物混入防止ではなく暑さへの助言です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The furnace viewing area is very warm inside.",
              "explain": "Correct: Having just mentioned the 1,100-degree Celsius furnace, Bridget humorously advises guests to leave bulky coats on the reception hooks because the gallery gets hot.",
              "jaExplain": "正解: 1,100度の溶解炉を見下ろすエリアが非常に暑いため、厚手のコートは受付のフックに掛けておくようユーモラスに助言する意図です。",
              "explainMarks": [
                [
                  "Having just mentioned the 1,100-degree Celsius furnace",
                  "answer"
                ],
                [
                  "Bridget humorously advises guests to leave bulky coats on the reception hooks because the gallery gets hot",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1,100度の溶解炉を見下ろすエリアが非常に暑いため",
                  "answer"
                ],
                [
                  "厚手のコートは受付のフックに掛けておくようユーモラスに助言する意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Visitors must pay a small fee to use the reception coatroom.",
              "explain": "Trap: Directly contradicted by the next line, which states 'Complimentary coat hooks are waiting right here in the reception hall'.",
              "jaExplain": "ひっかけ: 受付のコート掛けは無料(complimentary)と明言されており、有料ではありません。",
              "explainMarks": [
                [
                  "Directly contradicted by the next line",
                  "cue"
                ],
                [
                  "which states 'Complimentary coat hooks are waiting right here in the reception hall'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受付のコート掛けは無料(complimentary)と明言されており",
                  "cue"
                ],
                [
                  "有料ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Outer jackets are banned on the mezzanine for safety reasons.",
              "explain": "Wrong: Only clear safety glasses and tied shoelaces are mandatory; leaving coats behind is optional ('if you would rather travel light').",
              "jaExplain": "誤り: 必須なのは安全眼鏡と靴ひもだけで、コートを脱ぐのは任意(if you would rather travel light)です。",
              "explainMarks": [
                [
                  "Only clear safety glasses and tied shoelaces are mandatory",
                  "cue"
                ],
                [
                  "leaving coats behind is optional ('if you would rather travel light')",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "必須なのは安全眼鏡と靴ひもだけで",
                  "cue"
                ],
                [
                  "コートを脱ぐのは任意(if you would rather travel light)です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.implied-intention-quote",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q82",
          "family": "f02-p4-04-showroom-free-coaster",
          "number": 82,
          "prompt": "What will tour participants receive in the design showroom?",
          "skill": "Closing Tour Benefit",
          "evidence": "pick up a free coaster molded from reclaimed bottle glass",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A discount voucher toward handmade lamp shades",
              "explain": "Trap: Visitors may browse handmade lamp shades in the showroom, but no discount voucher is offered on them.",
              "jaExplain": "ひっかけ: 手作りランプシェードは見て回れると案内されただけで、割引券の配布ではありません。",
              "explainMarks": [
                [
                  "Visitors may browse handmade lamp shades in the showroom",
                  "cue"
                ],
                [
                  "no discount voucher is offered on them",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "手作りランプシェードは見て回れると案内されただけで",
                  "cue"
                ],
                [
                  "割引券の配布ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A pair of tinted safety glasses to keep",
              "explain": "Trap: Clear safety glasses are borrowed from the green bin before entering the mezzanine, not gifted in the showroom.",
              "jaExplain": "ひっかけ: 透明な安全眼鏡は見学前に緑の箱から借りる保護具であり、ショールームでの記念品ではありません。",
              "explainMarks": [
                [
                  "Clear safety glasses are borrowed from the green bin before entering the mezzanine",
                  "cue"
                ],
                [
                  "not gifted in the showroom",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "透明な安全眼鏡は見学前に緑の箱から借りる保護具であり",
                  "cue"
                ],
                [
                  "ショールームでの記念品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A complimentary recycled-glass coaster",
              "explain": "Correct: Paraphrases 'pick up a free coaster molded from reclaimed bottle glass' at the final showroom stop.",
              "jaExplain": "正解: リサイクル瓶のガラスで成形した無料のコースター(free coaster)をもらえる案内と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'pick up a free coaster molded from reclaimed bottle glass' at the final showroom stop",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リサイクル瓶のガラスで成形した無料のコースター(free coaster)をもらえる案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A printed brochure detailing tile installation prices",
              "explain": "Wrong: The closing stop provides a molded glass coaster and a chance to browse lamp shades, not a price brochure.",
              "jaExplain": "誤り: ショールームで受け取れるのはリサイクルガラス製コースターであり、施工価格パンフレットではありません。",
              "explainMarks": [
                [
                  "The closing stop provides a molded glass coaster and a chance to browse lamp shades",
                  "cue"
                ],
                [
                  "not a price brochure",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ショールームで受け取れるのはリサイクルガラス製コースターであり",
                  "cue"
                ],
                [
                  "施工価格パンフレットではありません",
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
      "id": "f02-p4-05",
      "part": 4,
      "range": [
        83,
        85
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-05.mp3",
      "accents": [
        "US"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.meeting-excerpt",
      "leadIn": "Questions 83 through 85 refer to the following excerpt from a meeting.",
      "turns": [
        {
          "speaker": "Support Operations Manager",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Thanks for making time for this quick Tuesday stand-up, everyone. I want to address the spike in customer support tickets since we shipped our smart thermostat firmware update last Friday.",
          "start": 5.45,
          "end": 15.18
        },
        {
          "speaker": "Support Operations Manager",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Good news is that our hardware itself has zero defects; nearly eighty percent of incoming calls are simply homeowners stuck on the Wi-Fi pairing step.",
          "start": 15.46,
          "end": 23.72
        },
        {
          "speaker": "Support Operations Manager",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "And let's just say the quick-start booklet isn't winning any clarity awards. Our technical writers are filming a ninety-second visual walkthrough today to post directly inside the mobile app.",
          "start": 24,
          "end": 35
        },
        {
          "speaker": "Support Operations Manager",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Until call volume settles down next Monday, three quality-assurance engineers will rotate onto our afternoon phone queue from one to five P.M. so wait times stay under four minutes.",
          "start": 35.28,
          "end": 46.7
        },
        {
          "speaker": "Support Operations Manager",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Please log every Wi-Fi pairing ticket under the new tag 'firmware-four' so engineering can track whether the video cuts incoming questions by Friday.",
          "start": 46.98,
          "end": 56.61
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q83",
          "family": "f02-p4-05-thermostat-wifi-tickets",
          "number": 83,
          "prompt": "What caused the recent increase in customer support calls?",
          "skill": "Workplace Briefing Root Cause",
          "evidence": "nearly eighty percent of incoming calls are simply homeowners stuck on the Wi-Fi pairing step",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Users are having trouble connecting updated thermostats to Wi-Fi.",
              "explain": "Correct: Matches that after Friday's firmware update, 'nearly eighty percent of incoming calls are simply homeowners stuck on the Wi-Fi pairing step'.",
              "jaExplain": "正解: 先週金曜のファームウェア更新後、着信の約8割がWi-Fi接続手順(Wi-Fi pairing step)でつまずいた顧客からの問い合わせである点と一致します。",
              "explainMarks": [
                [
                  "Matches that after Friday's firmware update",
                  "answer"
                ],
                [
                  "'nearly eighty percent of incoming calls are simply homeowners stuck on the Wi-Fi pairing step'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "先週金曜のファームウェア更新後",
                  "answer"
                ],
                [
                  "着信の約8割がWi-Fi接続手順(Wi-Fi pairing step)でつまず",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A batch of thermostats shipped with faulty temperature sensors.",
              "explain": "Trap: Explicitly negated when the manager states 'our hardware itself has zero defects'.",
              "jaExplain": "ひっかけ: ハードウェア自体に欠陥はゼロ(zero defects)と明確に否定されています。",
              "explainMarks": [
                [
                  "Explicitly negated when the manager states 'our hardware itself has zero defects'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ハードウェア自体に欠陥はゼロ(zero defects)と明確に否定されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The mobile application crashed across customer phones on Monday.",
              "explain": "Wrong: The mobile app is working and will host the new ninety-second setup walkthrough video; the issue is Wi-Fi pairing confusion.",
              "jaExplain": "誤り: アプリ自体は稼働しており解説動画を掲載予定で、原因はアプリのクラッシュではありません。",
              "explainMarks": [
                [
                  "The mobile app is working and will host the new ninety-second setup walkthrough video",
                  "cue"
                ],
                [
                  "the issue is Wi-Fi pairing confusion",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アプリ自体は稼働しており解説動画を掲載予定で",
                  "cue"
                ],
                [
                  "原因はアプリのクラッシュではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Three support representatives were reassigned to engineering.",
              "explain": "Trap: Reverses the staffing move; three QA engineers are temporarily joining the afternoon support phone queue, not leaving support.",
              "jaExplain": "ひっかけ: 移動の向きが逆で、QAエンジニア3名が午後だけサポート窓口を応援する体制です。",
              "explainMarks": [
                [
                  "Reverses the staffing move",
                  "cue"
                ],
                [
                  "not leaving support",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "移動の向きが逆で",
                  "cue"
                ],
                [
                  "QAエンジニア3名が午後だけサポート窓口を応援する体制です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q84",
          "family": "f02-p4-05-clarity-awards-intention",
          "number": 84,
          "prompt": "Why does the speaker say, \"the quick-start booklet isn't winning any clarity awards\"?",
          "skill": "Solo-Speaker Intention (Understatement)",
          "evidence": "the quick-start booklet isn't winning any clarity awards",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "D",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To note that the booklet missed an industry design competition deadline",
              "explain": "Trap: Takes 'awards' literally instead of recognizing the idiomatic understatement about poor written instructions.",
              "jaExplain": "ひっかけ: awards を文字どおりデザイン賞と解釈する誤答。説明書の分かりにくさを皮肉った慣用表現です。",
              "explainMarks": [
                [
                  "Takes 'awards' literally",
                  "cue"
                ],
                [
                  "instead of recognizing the idiomatic understatement about poor written instructions",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "awards を文字どおりデザイン賞と解釈する誤答",
                  "cue"
                ],
                [
                  "説明書の分かりにくさを皮肉った慣用表現です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To complain that printing costs for paper manuals are too high",
              "explain": "Wrong: The manager criticizes the clarity of the setup guide and points to a ninety-second visual walkthrough, not printing budgets.",
              "jaExplain": "誤り: 印刷コストではなく、手順説明の分かりにくさ(clarity)が問題視されています。",
              "explainMarks": [
                [
                  "The manager criticizes the clarity of the setup guide and points to a ninety-second visual walkthrough",
                  "cue"
                ],
                [
                  "not printing budgets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "印刷コストではなく",
                  "trap"
                ],
                [
                  "手順説明の分かりにくさ(clarity)が問題視されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To praise technical writers for drafting the guide quickly",
              "explain": "Trap: Opposite tone; 'isn't winning any clarity awards' expresses mild criticism explaining why a clearer video walkthrough is needed.",
              "jaExplain": "ひっかけ: 賞賛ではなく控えめな批判であり、だからこそ分かりやすい解説動画を撮る流れになっています。",
              "explainMarks": [
                [
                  "Opposite tone",
                  "cue"
                ],
                [
                  "'isn't winning any clarity awards' expresses mild criticism explaining why a clearer video walkthrough is needed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "賞賛ではなく控えめな批判であり",
                  "trap"
                ],
                [
                  "だからこそ分かりやすい解説動画を撮る流れになっています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To indicate that the current setup instructions are hard to follow",
              "explain": "Correct: Uses ironic understatement to admit the printed quick-start booklet is confusing, explaining why customers get stuck and why a visual walkthrough is being filmed.",
              "jaExplain": "正解: 現行のクイックスタート冊子が分かりにくいことを皮肉まじりに認め、動画ガイド作成の必要性を示す意図です。",
              "explainMarks": [
                [
                  "Uses ironic understatement to admit the printed quick-start booklet is confusing",
                  "answer"
                ],
                [
                  "explaining why customers get stuck and why a visual walkthrough is being filmed",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現行のクイックスタート冊子が分かりにくいことを皮肉まじりに認め",
                  "answer"
                ],
                [
                  "動画ガイド作成の必要性を示す意図です",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.implied-intention-quote",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q85",
          "family": "f02-p4-05-ticket-tag-tracking",
          "number": 85,
          "prompt": "What are listeners instructed to do when handling Wi-Fi pairing calls?",
          "skill": "Closing Procedure Detail",
          "evidence": "log every Wi-Fi pairing ticket under the new tag 'firmware-four'",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Transfer every caller directly to a quality-assurance engineer",
              "explain": "Wrong: QA engineers are simply joining the afternoon phone queue (1:00-5:00 P.M.) to keep wait times under four minutes, not taking all transfers.",
              "jaExplain": "誤り: QAエンジニアは午後の待機時間短縮のため応対に加わるだけで、全件転送の指示ではありません。",
              "explainMarks": [
                [
                  "QA engineers are simply joining the afternoon phone queue (1:00-5:00 P.M.) to keep wait times under four minutes",
                  "cue"
                ],
                [
                  "not taking all transfers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "QAエンジニアは午後の待機時間短縮のため応対に加わるだけで",
                  "cue"
                ],
                [
                  "全件転送の指示ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Label each case with a specific tracking code",
              "explain": "Correct: Paraphrases 'log every Wi-Fi pairing ticket under the new tag \"firmware-four\"' so engineering can measure whether the video reduces calls.",
              "jaExplain": "正解: 動画の効果測定のため、Wi-Fi接続の問い合わせすべてに新タグ firmware-four を付けて記録する指示の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'log every Wi-Fi pairing ticket under the new tag \"firmware-four\"' so engineering can measure whether the video reduces calls",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動画の効果測定のため",
                  "answer"
                ],
                [
                  "Wi-Fi接続の問い合わせすべてに新タグ firmware-four を付けて記録する指示の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Mail a revised printed booklet to affected homeowners",
              "explain": "Wrong: The company is posting a ninety-second video walkthrough inside the mobile app rather than mailing paper booklets.",
              "jaExplain": "誤り: 紙冊子の郵送ではなく、モバイルアプリ内に90秒の解説動画を掲載する対応です。",
              "explainMarks": [
                [
                  "The company is posting a ninety-second video walkthrough inside the mobile app",
                  "cue"
                ],
                [
                  "rather than mailing paper booklets",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "紙冊子の郵送ではなく",
                  "trap"
                ],
                [
                  "モバイルアプリ内に90秒の解説動画を掲載する対応です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Limit each customer support phone call to four minutes",
              "explain": "Trap: Echoes 'four minutes', which is the target maximum hold wait time in the queue, not a cap on call duration.",
              "jaExplain": "ひっかけ: 4分(four minutes)は顧客の電話待ち時間の上限目標であり、通話時間の制限ではありません。",
              "explainMarks": [
                [
                  "Echoes 'four minutes'",
                  "trap"
                ],
                [
                  "not a cap on call duration",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4分(four minutes)は顧客の電話待ち時間の上限目標であり",
                  "cue"
                ],
                [
                  "通話時間の制限ではありません",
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
      "id": "f02-p4-06",
      "part": 4,
      "range": [
        86,
        88
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-06.mp3",
      "accents": [
        "UK"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.speech-intro",
      "leadIn": "Questions 86 through 88 refer to the following introduction.",
      "turns": [
        {
          "speaker": "Symposium Moderator",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Good morning, delegates, and welcome to the opening plenary of the European Sustainable Retail Forum.",
          "start": 5.2,
          "end": 11.81
        },
        {
          "speaker": "Symposium Moderator",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Before our first panel begins, it is my pleasure to introduce our keynote speaker, Meera Deshmukh, founder and materials director of KelpPack Solutions.",
          "start": 12.09,
          "end": 21.66
        },
        {
          "speaker": "Symposium Moderator",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Seven years ago, while working as a supply-chain analyst for an apparel distributor, Meera noticed how many single-use plastic mailers ended up in municipal landfills after a single delivery.",
          "start": 21.94,
          "end": 33.57
        },
        {
          "speaker": "Symposium Moderator",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Her team subsequently engineered a waterproof shipping pouch derived from farmed brown seaweed that dissolves safely in home compost within six weeks, earning KelpPack this spring's National Circular Packaging Prize.",
          "start": 33.85,
          "end": 48.12
        },
        {
          "speaker": "Symposium Moderator",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "During the two thirty refreshment break, Meera's engineers will display sample pouches at Table Four in the south foyer so you can test their tear strength firsthand. Please welcome Meera Deshmukh!",
          "start": 48.4,
          "end": 59.71
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q86",
          "family": "f02-p4-06-meera-deshmukh-former-role",
          "number": 86,
          "prompt": "What job did Meera Deshmukh hold seven years ago?",
          "skill": "Speaker Biography Detail",
          "evidence": "while working as a supply-chain analyst for an apparel distributor",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Materials director at a marine research laboratory",
              "explain": "Trap: 'Materials director' is Meera's current title at KelpPack Solutions, not her job seven years ago.",
              "jaExplain": "ひっかけ: マテリアル・ディレクターは現在のKelpPack社での役職であり、7年前の仕事ではありません。",
              "explainMarks": [
                [
                  "'Materials director' is Meera's current title at KelpPack Solutions",
                  "cue"
                ],
                [
                  "not her job seven years ago",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マテリアル・ディレクターは現在のKelpPack社での役職であり",
                  "cue"
                ],
                [
                  "7年前の仕事ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Environmental inspector for a municipal landfill",
              "explain": "Trap: Echoes 'municipal landfills', where discarded plastic mailers ended up, rather than her past employer.",
              "jaExplain": "ひっかけ: 自治体の埋立地(municipal landfills)は使い捨て袋の廃棄先として言及されただけで、勤務先ではありません。",
              "explainMarks": [
                [
                  "Echoes 'municipal landfills'",
                  "trap"
                ],
                [
                  "where discarded plastic mailers ended up",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自治体の埋立地(municipal landfills)は使い捨て袋の廃棄先として言及されただけで",
                  "cue"
                ],
                [
                  "勤務先ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Supply-chain analyst at a clothing distribution firm",
              "explain": "Correct: Paraphrases 'working as a supply-chain analyst for an apparel distributor' seven years ago.",
              "jaExplain": "正解: 7年前にアパレル卸売会社でサプライチェーン分析官(supply-chain analyst)として働いていた記述の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'working as a supply-chain analyst for an apparel distributor' seven years ago",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "7年前にアパレル卸売会社でサプライチェーン分析官(supply-chain analyst)として働いていた記述の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Packaging judge for a national sustainability award",
              "explain": "Trap: KelpPack won the National Circular Packaging Prize this spring; Meera did not serve as a judge.",
              "jaExplain": "ひっかけ: 国の循環包装賞は同社が今春受賞した賞であり、彼女が審査員だったわけではありません。",
              "explainMarks": [
                [
                  "KelpPack won the National Circular Packaging Prize this spring",
                  "cue"
                ],
                [
                  "Meera did not serve as a judge",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "国の循環包装賞は同社が今春受賞した賞であり",
                  "cue"
                ],
                [
                  "彼女が審査員だったわけではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q87",
          "family": "f02-p4-06-seaweed-pouch-feature",
          "number": 87,
          "prompt": "According to the moderator, what is notable about KelpPack's shipping pouch?",
          "skill": "Product Innovation Paraphrase",
          "evidence": "a waterproof shipping pouch derived from farmed brown seaweed that dissolves safely in home compost within six weeks",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "It resists water while breaking down quickly in home compost.",
              "explain": "Correct: Paraphrases 'waterproof shipping pouch derived from farmed brown seaweed that dissolves safely in home compost within six weeks'.",
              "jaExplain": "正解: 防水性を備えつつ家庭のコンポストで6週間以内に安全に分解される(dissolves safely in home compost)という特徴の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'waterproof shipping pouch derived from farmed brown seaweed that dissolves safely in home compost within six weeks'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "防水性を備えつつ家庭のコンポストで6週間以内に安全に分解される(dissolves safely in home compost)という特徴の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It can be reused for up to six retail deliveries before recycling.",
              "explain": "Trap: Distorts the number 'six' from 'within six weeks' (composting time) into six reuses.",
              "jaExplain": "ひっかけ: 6という数字は6回の再利用ではなく、コンポストでの分解期間(6週間以内)の数値です。",
              "explainMarks": [
                [
                  "Distorts the number 'six' from 'within six weeks' (composting time) into six reuses",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6という数字は6回の再利用ではなく",
                  "trap"
                ],
                [
                  "コンポストでの分解期間(6週間以内)の数値です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It costs less to manufacture than conventional plastic mailers.",
              "explain": "Wrong: The moderator highlights water resistance, seaweed sourcing, compostability, and prize recognition rather than production cost.",
              "jaExplain": "誤り: 紹介されているのは防水性・海藻由来・堆肥化性能・受賞歴であり、製造コストの安さではありません。",
              "explainMarks": [
                [
                  "The moderator highlights water resistance",
                  "cue"
                ],
                [
                  "prize recognition rather than production cost",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "紹介されているのは防水性・海藻由来・堆肥化性能・受賞歴であり",
                  "cue"
                ],
                [
                  "製造コストの安さではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It is woven from recycled fabric scraps supplied by clothing stores.",
              "explain": "Trap: Echoes 'apparel' from her earlier job; the pouch is actually made from farmed brown seaweed.",
              "jaExplain": "ひっかけ: アパレル業界の経歴に引っかけた誤答。実際の原料は養殖された褐藻類(farmed brown seaweed)です。",
              "explainMarks": [
                [
                  "Echoes 'apparel' from her earlier job",
                  "trap"
                ],
                [
                  "the pouch is actually made from farmed brown seaweed",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アパレル業界の経歴に引っかけた誤答",
                  "cue"
                ],
                [
                  "実際の原料は養殖された褐藻類(farmed brown seaweed)です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.offer-feature-benefit",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q88",
          "family": "f02-p4-06-foyer-sample-table",
          "number": 88,
          "prompt": "What can attendees do at Table Four during the afternoon break?",
          "skill": "Closing Event Activity",
          "evidence": "display sample pouches at Table Four in the south foyer so you can test their tear strength firsthand",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Pick up complimentary refreshments and lunch coupons",
              "explain": "Trap: Echoes 'refreshment break', which is simply the 2:30 time window when the engineers staff Table Four.",
              "jaExplain": "ひっかけ: 軽食休憩(refreshment break)は午後2時半という時間帯の目安であり、4番テーブルで飲食物を配るわけではありません。",
              "explainMarks": [
                [
                  "Echoes 'refreshment break'",
                  "trap"
                ],
                [
                  "which is simply the 2:30 time window when the engineers staff Table Four",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "軽食休憩(refreshment break)は午後2時半という時間帯の目安であり",
                  "cue"
                ],
                [
                  "4番テーブルで飲食物を配るわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Submit nominations for next spring's packaging award",
              "explain": "Wrong: The National Circular Packaging Prize was already won by KelpPack this spring; Table Four is for product testing.",
              "jaExplain": "誤り: 賞の応募受付ではなく、KelpPack社の試作品に触れる体験ブースです。",
              "explainMarks": [
                [
                  "The National Circular Packaging Prize was already won by KelpPack this spring",
                  "cue"
                ],
                [
                  "Table Four is for product testing",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "賞の応募受付ではなく",
                  "trap"
                ],
                [
                  "KelpPack社の試作品に触れる体験ブースです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Watch a recorded video of seaweed harvesting farms",
              "explain": "Wrong: Engineers will show physical sample pouches for hands-on durability checks rather than screening a farming video.",
              "jaExplain": "誤り: 養殖場の映像上映ではなく、実物のサンプル袋を手にとって確かめる展示です。",
              "explainMarks": [
                [
                  "Engineers will show physical sample pouches for hands-on durability checks",
                  "cue"
                ],
                [
                  "rather than screening a farming video",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "養殖場の映像上映ではなく",
                  "trap"
                ],
                [
                  "実物のサンプル袋を手にとって確かめる展示です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Check the durability of sample shipping pouches in person",
              "explain": "Correct: Paraphrases 'display sample pouches at Table Four in the south foyer so you can test their tear strength firsthand'.",
              "jaExplain": "正解: 南ホワイエの4番テーブルで、実物のサンプル袋の引き裂き強度(tear strength)を直接試せる案内と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'display sample pouches at Table Four in the south foyer so you can test their tear strength firsthand'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "南ホワイエの4番テーブルで",
                  "answer"
                ],
                [
                  "実物のサンプル袋の引き裂き強度(tear strength)を直接試せる案内と一致します",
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
      "id": "f02-p4-07",
      "part": 4,
      "range": [
        89,
        91
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-07.mp3",
      "accents": [
        "CA"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.recorded-instructions",
      "leadIn": "Questions 89 through 91 refer to the following recorded message.",
      "turns": [
        {
          "speaker": "Automated Support Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Thank you for calling Clearline Regional Broadband customer support. Before we connect you, please listen to an urgent service advisory for our East River district.",
          "start": 5.25,
          "end": 14.44
        },
        {
          "speaker": "Automated Support Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Earlier this morning, a municipal road-widening crew accidentally severed an underground fiber cable along Maple Avenue, interrupting high-speed internet for roughly nine hundred homes and offices.",
          "start": 14.72,
          "end": 26.18
        },
        {
          "speaker": "Automated Support Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Our splicing technicians are on site now and expect full service restoration by four thirty this afternoon. You do not need to stay on the line to report an East River outage.",
          "start": 26.46,
          "end": 36.78
        },
        {
          "speaker": "Automated Support Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "To receive an automatic text alert the moment your connection returns, press one. If you hold a commercial business plan and need a temporary cellular hotspot delivered, press two.",
          "start": 37.06,
          "end": 48.39
        },
        {
          "speaker": "Automated Support Voice",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "For billing questions, which are unaffected by today's outage, press three, or check live repair updates anytime at clearline status dot ca.",
          "start": 48.67,
          "end": 58.71
        }
      ],
      "graphic": null,
      "questions": [
        {
          "id": "f02-q89",
          "family": "f02-p4-07-fiber-cut-road-crew",
          "number": 89,
          "prompt": "What caused the internet outage in the East River district?",
          "skill": "Service Outage Cause",
          "evidence": "a municipal road-widening crew accidentally severed an underground fiber cable along Maple Avenue",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Scheduled maintenance disrupted Clearline's main billing servers.",
              "explain": "Trap: The recording explicitly notes that billing support is unaffected and that the outage resulted from an accidental cable cut, not planned server work.",
              "jaExplain": "ひっかけ: 請求部門は影響を受けておらず、計画保守ではなく光ケーブルの誤切断が原因です。",
              "explainMarks": [
                [
                  "The recording explicitly notes that billing support is unaffected and that the outage resulted from an accidental cable cut",
                  "cue"
                ],
                [
                  "not planned server work",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求部門は影響を受けておらず",
                  "cue"
                ],
                [
                  "計画保守ではなく光ケーブルの誤切断が原因です",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Street construction workers damaged a buried fiber line.",
              "explain": "Correct: Paraphrases 'a municipal road-widening crew accidentally severed an underground fiber cable along Maple Avenue'.",
              "jaExplain": "正解: 自治体の道路拡幅作業班(municipal road-widening crew)が地下の光ファイバーケーブルを誤って切断した説明の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'a municipal road-widening crew accidentally severed an underground fiber cable along Maple Avenue'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自治体の道路拡幅作業班(municipal road-widening crew)が地下の光ファイバーケーブルを誤って切断した説明の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Flooding along the East River overwhelmed underground cables.",
              "explain": "Trap: Echoes 'East River', which is the name of the affected neighborhood rather than a flooding event.",
              "jaExplain": "ひっかけ: East River は影響地域の地区名であり、河川氾濫による浸水ではありません。",
              "explainMarks": [
                [
                  "Echoes 'East River'",
                  "trap"
                ],
                [
                  "which is the name of the affected neighborhood rather than a flooding event",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "East River は影響地域の地区名であり",
                  "cue"
                ],
                [
                  "河川氾濫による浸水ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A shortage of splicing technicians delayed routine repairs.",
              "explain": "Wrong: Splicing technicians are already on site repairing the severed cable, with full restoration projected by 4:30 P.M.",
              "jaExplain": "誤り: 接続作業員(splicing technicians)はすでに現場で復旧作業中で、人員不足による遅延ではありません。",
              "explainMarks": [
                [
                  "Splicing technicians are already on site repairing the severed cable",
                  "cue"
                ],
                [
                  "with full restoration projected by 4:30 P.M.",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "接続作業員(splicing technicians)はすでに現場で復旧作業中で",
                  "cue"
                ],
                [
                  "人員不足による遅延ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q90",
          "family": "f02-p4-07-phone-menu-press-two",
          "number": 90,
          "prompt": "Which callers are instructed to press two?",
          "skill": "Phone Menu Option Mapping",
          "evidence": "If you hold a commercial business plan and need a temporary cellular hotspot delivered, press two.",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Subscribers who want a text message once service is restored",
              "explain": "Trap: Automatic text alerts when service returns are assigned to Option 1, not Option 2.",
              "jaExplain": "ひっかけ: 復旧時の自動SMS通知は「1番」のメニューであり、「2番」ではありません。",
              "explainMarks": [
                [
                  "Automatic text alerts when service returns are assigned to Option 1",
                  "cue"
                ],
                [
                  "not Option 2.",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "復旧時の自動SMS通知は「1番」のメニューであり",
                  "cue"
                ],
                [
                  "「2番」ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Home customers wishing to report an outage on Maple Avenue",
              "explain": "Trap: Callers are explicitly told they do not need to stay on the line to report an East River outage, and Option 2 is for commercial business accounts.",
              "jaExplain": "ひっかけ: 障害報告のため電話を待つ必要はないと明言されており、2番は法人契約者向けです。",
              "explainMarks": [
                [
                  "Callers are explicitly told they do not need to stay on the line to report an East River outage",
                  "trap"
                ],
                [
                  "Option 2 is for commercial business accounts",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "障害報告のため電話を待つ必要はないと明言されており",
                  "cue"
                ],
                [
                  "2番は法人契約者向けです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Business account holders requesting a backup wireless hotspot",
              "explain": "Correct: Matches 'If you hold a commercial business plan and need a temporary cellular hotspot delivered, press two'.",
              "jaExplain": "正解: 法人ビジネスプラン契約者で、一時的なモバイルホットスポット(cellular hotspot)の配送を希望する場合に「2番」を押す案内と一致します。",
              "explainMarks": [
                [
                  "Matches 'If you hold a commercial business plan and need a temporary cellular hotspot delivered, press two'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "法人ビジネスプラン契約者で",
                  "answer"
                ],
                [
                  "一時的なモバイルホットスポット(cellular hotspot)の配送を希望する場合に「2番」を押す案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Customers calling with questions about their monthly invoice",
              "explain": "Trap: Billing questions are explicitly routed to Option 3, whereas Option 2 serves business hotspot requests.",
              "jaExplain": "ひっかけ: 請求に関する問い合わせは「3番」に割り当てられています。",
              "explainMarks": [
                [
                  "Billing questions are explicitly routed to Option 3",
                  "cue"
                ],
                [
                  "Option 2 serves business hotspot requests",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求に関する問い合わせは「3番」に割り当てられています",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.conditional-exception",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q91",
          "family": "f02-p4-07-restoration-time-430",
          "number": 91,
          "prompt": "When does Clearline expect full internet service to resume?",
          "skill": "Time Detail Verification",
          "evidence": "expect full service restoration by four thirty this afternoon",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "By 4:30 P.M. today",
              "explain": "Correct: Directly matches 'Our splicing technicians are on site now and expect full service restoration by four thirty this afternoon'.",
              "jaExplain": "正解: 本日午後4時30分までに完全復旧する見込み(by four thirty this afternoon)と明言されています。",
              "explainMarks": [
                [
                  "Directly matches 'Our splicing technicians are on site now and expect full service restoration by four thirty this afternoon'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "本日午後4時30分までに完全復旧する見込み(by four thirty this afternoon)と明言されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By 9:00 A.M. tomorrow",
              "explain": "Trap: Distorts the number 'nine hundred' (affected homes and offices) into a nine o'clock restoration time.",
              "jaExplain": "ひっかけ: 9という数字は影響を受けた約900世帯・事業所(nine hundred)の件数であり、翌朝9時ではありません。",
              "explainMarks": [
                [
                  "Distorts the number 'nine hundred' (affected homes and offices) into a nine o'clock restoration time",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9という数字は影響を受けた約900世帯・事業所(nine hundred)の件数であり",
                  "cue"
                ],
                [
                  "翌朝9時ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Within three hours of calling support",
              "explain": "Trap: Echoes the number 'three' from the billing menu prompt ('press three'), not a three-hour repair window.",
              "jaExplain": "ひっかけ: 3という数字は請求窓口の番号(press three)であり、復旧までの所要時間ではありません。",
              "explainMarks": [
                [
                  "Echoes the number 'three' from the billing menu prompt ('press three')",
                  "trap"
                ],
                [
                  "not a three-hour repair window",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "3という数字は請求窓口の番号(press three)であり",
                  "cue"
                ],
                [
                  "復旧までの所要時間ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "After road-widening finishes next week",
              "explain": "Wrong: Technicians are splicing the cable on site right now and expect full restoration by 4:30 this afternoon.",
              "jaExplain": "誤り: 道路工事の終了を待つのではなく、すでに接続作業を進めており本日午後4時半までの復旧予定です。",
              "explainMarks": [
                [
                  "Technicians are splicing the cable on site right now and expect full restoration by 4:30 this afternoon",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "道路工事の終了を待つのではなく",
                  "trap"
                ],
                [
                  "すでに接続作業を進めており本日午後4時半までの復旧予定です",
                  "cue"
                ]
              ]
            }
          ],
          "patternId": "p4.detail-paraphrase",
          "evidenceTurn": 2
        }
      ]
    },
    {
      "id": "f02-p4-08",
      "part": 4,
      "range": [
        92,
        94
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-08.mp3",
      "accents": [
        "AU"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.recorded-instructions",
      "leadIn": "Questions 92 through 94 refer to the following training talk and floor plan.",
      "turns": [
        {
          "speaker": "Warehouse Safety Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Welcome to your first shift orientation at Southern Cross Biologics. Because we handle temperature-sensitive vaccine shipments, every new logistics technician starts by reviewing our Wing B protocol.",
          "start": 6.15,
          "end": 18.15
        },
        {
          "speaker": "Warehouse Safety Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Please open your orientation folder to the Wing B floor plan. Before stepping onto the packaging line, you must tap your photo badge at the entry desk and put on an anti-static coat.",
          "start": 18.43,
          "end": 29.3
        },
        {
          "speaker": "Warehouse Safety Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Normally, trainees check out their calibrated thermal scanners from the Quality Audit room. However, maintenance contractors are replacing the ceiling air filters in there until Friday afternoon.",
          "start": 29.58,
          "end": 40.49
        },
        {
          "speaker": "Warehouse Safety Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "For the rest of this week, we have moved the scanner charging rack into the bay directly between the Cold Vault and the Packaging Floor.",
          "start": 40.77,
          "end": 48.03
        },
        {
          "speaker": "Warehouse Safety Trainer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Once you finish this afternoon's guided walkthrough, head to the staff lounge tablets and complete your twelve-question cold-chain quiz before clocking out.",
          "start": 48.31,
          "end": 57.35
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 4 GRAPHIC · WING B FACILITY MAP",
        "title": "Southern Cross Biologics · Wing B Floor Plan",
        "subtitle": "Temperature-Controlled Logistics Wing",
        "columns": 3,
        "cells": [
          {
            "code": "Bay B1",
            "label": "Cold Vault"
          },
          {
            "code": "Bay B2",
            "label": "Instrument Locker"
          },
          {
            "code": "Bay B3",
            "label": "Packaging Floor"
          },
          {
            "code": "Bay B4",
            "label": "Main Entry Desk"
          },
          {
            "code": "Bay B5",
            "label": "Quality Audit"
          },
          {
            "code": "Bay B6",
            "label": "Staff Lounge"
          }
        ],
        "highlightCell": 1,
        "bridgeNote": "Scanners moved out of Quality Audit (Bay B5) due to ceiling air-filter replacement. The trainer places the temporary rack 'directly between the Cold Vault and the Packaging Floor'. On the floor plan, Bay B2 (Instrument Locker) sits directly between Bay B1 (Cold Vault) and Bay B3 (Packaging Floor), and neither 'Bay B2' nor 'Instrument Locker' is spoken aloud.",
        "jaBridgeNote": "Quality Audit(Bay B5)はフィルター交換中のため、スキャナー棚は Cold Vault(Bay B1)と Packaging Floor(Bay B3)のちょうど間へ移動しています。見取り図から音声未発話の Bay B2 (Instrument Locker) が唯一の正解と分かります。"
      },
      "questions": [
        {
          "id": "f02-q92",
          "family": "f02-p4-08-biologics-air-filter-move",
          "number": 92,
          "prompt": "Why is the Quality Audit room unavailable until Friday afternoon?",
          "skill": "Temporary Relocation Reason",
          "evidence": "maintenance contractors are replacing the ceiling air filters in there until Friday afternoon",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "An external regulatory inspection is under way inside.",
              "explain": "Trap: Echoes the word 'Audit' in the room name, whereas the closure is caused by ceiling air-filter replacement.",
              "jaExplain": "ひっかけ: 部屋名の Audit(監査)から外部検査を連想させる誤答。実際の理由は天井エアフィルターの交換作業です。",
              "explainMarks": [
                [
                  "Echoes the word 'Audit' in the room name",
                  "trap"
                ],
                [
                  "the closure is caused by ceiling air-filter replacement",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部屋名の Audit(監査)から外部検査を連想させる誤答",
                  "cue"
                ],
                [
                  "実際の理由は天井エアフィルターの交換作業です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A shipment of vaccine crates is temporarily stored there.",
              "explain": "Wrong: Vaccine shipments explain the facility's general cold-chain mission, not why Quality Audit is closed until Friday.",
              "jaExplain": "誤り: ワクチン配送は施設全体の業務内容であり、Quality Audit 室が使えない理由ではありません。",
              "explainMarks": [
                [
                  "Vaccine shipments explain the facility's general cold-chain mission",
                  "cue"
                ],
                [
                  "not why Quality Audit is closed until Friday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ワクチン配送は施設全体の業務内容であり",
                  "cue"
                ],
                [
                  "Quality Audit 室が使えない理由ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The scanner charging rack lost electrical power.",
              "explain": "Trap: Echoes 'scanner charging rack', which was moved out because of air-filter maintenance rather than a power failure.",
              "jaExplain": "ひっかけ: スキャナー充電棚が移されたのは停電ではなく、部屋の天井エアフィルター交換作業のためです。",
              "explainMarks": [
                [
                  "Echoes 'scanner charging rack'",
                  "trap"
                ],
                [
                  "which was moved out because of air-filter maintenance rather than a power failure",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "スキャナー充電棚が移されたのは停電ではなく",
                  "trap"
                ],
                [
                  "部屋の天井エアフィルター交換作業のためです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Technicians are installing new overhead air filters.",
              "explain": "Correct: Paraphrases 'maintenance contractors are replacing the ceiling air filters in there until Friday afternoon'.",
              "jaExplain": "正解: 保守業者が金曜午後まで天井のエアフィルターを交換している(replacing the ceiling air filters)という理由の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'maintenance contractors are replacing the ceiling air filters in there until Friday afternoon'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保守業者が金曜午後まで天井のエアフィルターを交換している(replacing the ceiling air filters)という理由の言い換えです",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.midtalk-revision",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q93",
          "family": "f02-p4-08-floorplan-bay-b2",
          "number": 93,
          "prompt": "Look at the graphic. Where should new hires pick up their thermal scanners for the rest of this week?",
          "skill": "Graphic Spatial Mapping (Floor Plan)",
          "evidence": "the bay directly between the Cold Vault and the Packaging Floor",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "B",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Bay B1",
              "explain": "Trap: Bay B1 is the Cold Vault, which is one of the two neighboring landmarks used to locate the target bay.",
              "jaExplain": "ひっかけ: Bay B1 は目印として挙げられた左隣の Cold Vault 自体であり、移動先ではありません。",
              "explainMarks": [
                [
                  "Bay B1 is the Cold Vault",
                  "cue"
                ],
                [
                  "which is one of the two neighboring landmarks used to locate the target bay",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Bay B1 は目印として挙げられた左隣の Cold Vault 自体であり",
                  "cue"
                ],
                [
                  "移動先ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Bay B2",
              "explain": "Correct: On the Wing B floor plan, Bay B2 (Instrument Locker) sits directly between Bay B1 (Cold Vault) and Bay B3 (Packaging Floor), and is never named aloud.",
              "jaExplain": "正解: 見取り図で Cold Vault(B1)と Packaging Floor(B3)の間に位置する Bay B2 (Instrument Locker)が該当します(音声未発話)。",
              "jaExplainMarks": [
                [
                  "見取り図で Cold Vault(B1)と Packaging Floor(B3)の間に位置する Bay B2 (Instrument Locker)が該当します(音声未発話)",
                  "answer"
                ]
              ],
              "explainMarks": [
                [
                  "On the Wing B floor plan",
                  "answer"
                ],
                [
                  "is never named aloud",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Bay B3",
              "explain": "Trap: Bay B3 is the Packaging Floor, the second neighboring landmark rather than the bay between the two rooms.",
              "jaExplain": "ひっかけ: Bay B3 は目印として挙げられた右隣の Packaging Floor 自体です。",
              "explainMarks": [
                [
                  "Bay B3 is the Packaging Floor",
                  "cue"
                ],
                [
                  "the second neighboring landmark rather than the bay between the two rooms",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Bay B3 は目印として挙げられた右隣の Packaging Floor 自体です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bay B5",
              "explain": "Trap: Bay B5 is the Quality Audit room, the usual scanner location that is explicitly closed for air-filter replacement until Friday.",
              "jaExplain": "ひっかけ: Bay B5 は従来の貸出場所 Quality Audit ですが、金曜までフィルター交換のため利用不可と明言されています。",
              "explainMarks": [
                [
                  "Bay B5 is the Quality Audit room",
                  "cue"
                ],
                [
                  "the usual scanner location that is explicitly closed for air-filter replacement until Friday",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Bay B5 は従来の貸出場所 Quality Audit ですが",
                  "cue"
                ],
                [
                  "金曜までフィルター交換のため利用不可と明言されています",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.graphic-crossref",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q94",
          "family": "f02-p4-08-lounge-tablet-quiz",
          "number": 94,
          "prompt": "What must trainees finish before leaving their shift today?",
          "skill": "Closing Orientation Requirement",
          "evidence": "head to the staff lounge tablets and complete your twelve-question cold-chain quiz before clocking out",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Take a short digital assessment in the staff lounge",
              "explain": "Correct: Paraphrases 'head to the staff lounge tablets and complete your twelve-question cold-chain quiz before clocking out'.",
              "jaExplain": "正解: 退勤(clocking out)前にスタッフ休憩室のタブレットで12問のコールドチェーン確認テストを終える指示の言い換えです。",
              "explainMarks": [
                [
                  "Paraphrases 'head to the staff lounge tablets and complete your twelve-question cold-chain quiz before clocking out'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "退勤(clocking out)前にスタッフ休憩室のタブレットで12問のコールドチェーン確認テストを終える指示の言い換えです",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Return their photo ID badges to the main entry desk",
              "explain": "Trap: Trainees tap their photo badges at the entry desk before stepping onto the packaging line; returning badges at day's end is not requested.",
              "jaExplain": "ひっかけ: 顔写真付きバッジは入室時に受付デスクでかざすためのもので、退勤時に返却する指示ではありません。",
              "explainMarks": [
                [
                  "Trainees tap their photo badges at the entry desk before stepping onto the packaging line",
                  "cue"
                ],
                [
                  "returning badges at day's end is not requested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "顔写真付きバッジは入室時に受付デスクでかざすためのもので",
                  "cue"
                ],
                [
                  "退勤時に返却する指示ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Wash and fold their anti-static laboratory coats",
              "explain": "Trap: Echoes 'anti-static coat' from the pre-entry gowning step, whereas the end-of-shift requirement is the twelve-question quiz.",
              "jaExplain": "ひっかけ: 静電気防止コートは入室前の着用ルールで触れられた語で、退勤前タスクはタブレットの確認テストです。",
              "explainMarks": [
                [
                  "Echoes 'anti-static coat' from the pre-entry gowning step",
                  "trap"
                ],
                [
                  "the end-of-shift requirement is the twelve-question quiz",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "静電気防止コートは入室前の着用ルールで触れられた語で",
                  "cue"
                ],
                [
                  "退勤前タスクはタブレットの確認テストです",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Calibrate twelve temperature sensors on the packaging floor",
              "explain": "Trap: Echoes the number 'twelve' from the twelve-question quiz; the handheld scanners are already calibrated.",
              "jaExplain": "ひっかけ: 12という数値は確認テストの問題数(twelve-question)であり、スキャナーはすでに校正済み(calibrated)です。",
              "explainMarks": [
                [
                  "Echoes the number 'twelve' from the twelve-question quiz",
                  "trap"
                ],
                [
                  "the handheld scanners are already calibrated",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "12という数値は確認テストの問題数(twelve-question)であり",
                  "cue"
                ],
                [
                  "スキャナーはすでに校正済み(calibrated)です",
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
      "id": "f02-p4-09",
      "part": 4,
      "range": [
        95,
        97
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-09.mp3",
      "accents": [
        "US"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.announcement",
      "leadIn": "Questions 95 through 97 refer to the following store announcement and coupon.",
      "turns": [
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Attention Cedar Creek Home and Garden shoppers, and thank you for joining our Spring Remodeling Fair.",
          "start": 6.25,
          "end": 12.73
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Because our garden patio checkout lanes are running on backup registers this afternoon, lines near the outdoor exit have been moving slightly slower than usual.",
          "start": 13.01,
          "end": 23
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "As a thank-you for your patience, please glance at the Saturday Flash Pass handed out at the main doors. We are extending the discount scheduled from one to three o'clock by two full hours, so cashiers will honor it right up until five P.M.",
          "start": 23.28,
          "end": 36.74
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "All other time windows and exclusions printed on the pass remain in effect, and only one code may be applied per receipt.",
          "start": 37.02,
          "end": 43.78
        },
        {
          "speaker": "Store Announcer",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Also, in fifteen minutes, our master tiler will host a free bathroom-grouting workshop beside the Flooring Desk, and every guest who attends will receive a complimentary plastic spreader.",
          "start": 44.06,
          "end": 55.26
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 4 GRAPHIC · SATURDAY FLASH PASS",
        "title": "Cedar Creek Home & Garden · Flash Savings Coupon",
        "subtitle": "Present at Any Register · Limit One Code per Receipt",
        "lines": [
          "9:00 A.M. - 11:00 A.M. · 15% off Indoor Lighting (Code LITE15)",
          "11:00 A.M. - 1:00 P.M. · 20% off Exterior Stain & Paint (Code DECK20)",
          "1:00 P.M. - 3:00 P.M. · 25% off Cordless Hand Tools (Code TOOL25)",
          "3:00 P.M. - 5:00 P.M. · 30% off Ceramic Planters (Code POT30)"
        ],
        "highlightLine": 2,
        "footnote": "Excludes clearance merchandise and custom millwork orders.",
        "bridgeNote": "The announcer extends 'the discount scheduled from one to three o'clock' until 5:00 P.M. On the coupon, 1:00 P.M. - 3:00 P.M. corresponds to 25% off Cordless Hand Tools (Code TOOL25), and neither 'TOOL25' nor 'hand tools' is ever spoken aloud.",
        "jaBridgeNote": "店内放送で延長対象とされたのは「1時から3時の割引」です。クーポン上で1:00 P.M. - 3:00 P.M.に該当するのは Code TOOL25 (コードレス電動工具25%オフ)のみで、音声では一度も読み上げられません。"
      },
      "questions": [
        {
          "id": "f02-q95",
          "family": "f02-p4-09-patio-backup-registers",
          "number": 95,
          "prompt": "Why are shoppers waiting longer near the outdoor exit?",
          "skill": "Store Disruption Cause",
          "evidence": "our garden patio checkout lanes are running on backup registers this afternoon",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "A",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "The patio registers are operating on secondary checkout terminals.",
              "explain": "Correct: Paraphrases 'our garden patio checkout lanes are running on backup registers this afternoon', slowing lines near the outdoor exit.",
              "jaExplain": "正解: ガーデンパティオ側のレジが予備端末(backup registers)で稼働しているため行列の進みが遅くなっている説明と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'our garden patio checkout lanes are running on backup registers this afternoon'",
                  "answer"
                ],
                [
                  "slowing lines near the outdoor exit",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ガーデンパティオ側のレジが予備端末(backup registers)で稼働しているため",
                  "answer"
                ],
                [
                  "行列の進みが遅くなっている説明と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A truckload of ceramic planters is blocking the garden doorway.",
              "explain": "Trap: Pulls 'ceramic planters' from the printed coupon; the delay is caused by backup checkout registers, not a delivery truck.",
              "jaExplain": "ひっかけ: 陶器プランターはクーポン記載の商品名であり、レジ遅延の原因は予備レジ稼働によるものです。",
              "explainMarks": [
                [
                  "Pulls 'ceramic planters' from the printed coupon",
                  "cue"
                ],
                [
                  "not a delivery truck",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "陶器プランターはクーポン記載の商品名であり",
                  "cue"
                ],
                [
                  "レジ遅延の原因は予備レジ稼働によるものです",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Several cashiers stepped away to attend a tiling workshop.",
              "explain": "Trap: Echoes the upcoming bathroom-grouting workshop for shoppers near the Flooring Desk, not a staff shortage at checkout.",
              "jaExplain": "ひっかけ: タイル目地ワークショップは顧客向けの無料実演イベントであり、レジ係の離席が原因ではありません。",
              "explainMarks": [
                [
                  "Echoes the upcoming bathroom-grouting workshop for shoppers near the Flooring Desk",
                  "trap"
                ],
                [
                  "not a staff shortage at checkout",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タイル目地ワークショップは顧客向けの無料実演イベントであり",
                  "cue"
                ],
                [
                  "レジ係の離席が原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Customers are attempting to combine multiple discount codes.",
              "explain": "Trap: Echoes the rule that only one code applies per receipt, which is simply a reminder rather than the cause of slower lines.",
              "jaExplain": "ひっかけ: 1会計1コード制限は条件の確認事項であり、屋外出口付近の混雑原因ではありません。",
              "explainMarks": [
                [
                  "Echoes the rule that only one code applies per receipt",
                  "trap"
                ],
                [
                  "which is simply a reminder rather than the cause of slower lines",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1会計1コード制限は条件の確認事項であり",
                  "cue"
                ],
                [
                  "屋外出口付近の混雑原因ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.problem-apology-compensation",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q96",
          "family": "f02-p4-09-coupon-code-tool25",
          "number": 96,
          "prompt": "Look at the graphic. Which coupon code has had its valid hours extended today?",
          "skill": "Graphic Time-Window Mapping (Coupon)",
          "evidence": "extending the discount scheduled from one to three o'clock by two full hours",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "LITE15",
              "explain": "Wrong: LITE15 applies to the 9:00 A.M. - 11:00 A.M. indoor lighting window, which remains unchanged.",
              "jaExplain": "誤り: LITE15 は午前9時〜11時の照明割引であり、延長対象の時間帯ではありません。",
              "explainMarks": [
                [
                  "LITE15 applies to the 9:00 A.M. - 11:00 A.M. indoor lighting window",
                  "cue"
                ],
                [
                  "which remains unchanged",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "LITE15 は午前9時〜11時の照明割引であり",
                  "cue"
                ],
                [
                  "延長対象の時間帯ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "DECK20",
              "explain": "Wrong: DECK20 covers 11:00 A.M. - 1:00 P.M. exterior stain and paint rather than the 1:00 P.M. - 3:00 P.M. slot.",
              "jaExplain": "誤り: DECK20 は午前11時〜午後1時の塗料割引であり、1時〜3時枠ではありません。",
              "explainMarks": [
                [
                  "DECK20 covers 11:00 A.M. - 1:00 P.M. exterior stain and paint rather than the 1:00 P.M. - 3:00 P.M. slot",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "DECK20 は午前11時〜午後1時の塗料割引であり",
                  "cue"
                ],
                [
                  "1時〜3時枠ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "TOOL25",
              "explain": "Correct: Maps 'the discount scheduled from one to three o'clock' in the audio to the 1:00 P.M. - 3:00 P.M. coupon line (Code TOOL25, never spoken aloud).",
              "jaExplain": "正解: 音声で延長と案内された「1時〜3時の割引」をクーポンと照合すると、音声未発話の Code TOOL25 が特定できます。",
              "explainMarks": [
                [
                  "Maps 'the discount scheduled from one to three o'clock' in the audio to the 1:00 P.M. - 3:00 P.M. coupon line (Code TOOL25, never spoken aloud)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "音声で延長と案内された「1時〜3時の割引」をクーポンと照合すると",
                  "answer"
                ],
                [
                  "音声未発話の Code TOOL25 が特定できます",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "POT30",
              "explain": "Trap: POT30 runs from 3:00 P.M. to 5:00 P.M.; 'five P.M.' is the new end time for the extended 1:00-3:00 offer, and 'garden patio' echoes planters.",
              "jaExplain": "ひっかけ: 午後5時は1時〜3時枠の新しい終了時刻であり、もともと3時〜5時枠の POT30 は延長対象ではありません。",
              "explainMarks": [
                [
                  "POT30 runs from 3:00 P.M. to 5:00 P.M.",
                  "cue"
                ],
                [
                  "'garden patio' echoes planters",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午後5時は1時〜3時枠の新しい終了時刻であり",
                  "cue"
                ],
                [
                  "もともと3時〜5時枠の POT30 は延長対象ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.graphic-crossref",
          "evidenceTurn": 2
        },
        {
          "id": "f02-q97",
          "family": "f02-p4-09-grouting-workshop-gift",
          "number": 97,
          "prompt": "What will shoppers receive if they attend the workshop beside the Flooring Desk?",
          "skill": "Closing Promotional Giveaway",
          "evidence": "every guest who attends will receive a complimentary plastic spreader",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A printed Flash Savings Pass for Sunday",
              "explain": "Trap: The Saturday Flash Pass was distributed at the main entrance doors, not at the Flooring Desk workshop.",
              "jaExplain": "ひっかけ: 割引パスは正面入口で配布された土曜用のものであり、日曜用パスの配布ではありません。",
              "explainMarks": [
                [
                  "The Saturday Flash Pass was distributed at the main entrance doors",
                  "cue"
                ],
                [
                  "not at the Flooring Desk workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "割引パスは正面入口で配布された土曜用のものであり",
                  "cue"
                ],
                [
                  "日曜用パスの配布ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A sample box of ceramic bathroom tiles",
              "explain": "Trap: Echoes 'bathroom-grouting' and 'ceramic' from the coupon, whereas attendees actually receive a plastic spreader tool.",
              "jaExplain": "ひっかけ: 浴室目地(bathroom-grouting)からタイル見本を連想させる誤答。実際に配られるのはプラスチック製コテ(spreader)です。",
              "explainMarks": [
                [
                  "Echoes 'bathroom-grouting' and 'ceramic' from the coupon",
                  "trap"
                ],
                [
                  "attendees actually receive a plastic spreader tool",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "浴室目地(bathroom-grouting)からタイル見本を連想させる誤答",
                  "cue"
                ],
                [
                  "実際に配られるのはプラスチック製コテ(spreader)です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A fifteen-percent discount on custom millwork",
              "explain": "Trap: Fifteen is the number of minutes until the workshop starts, and the coupon footnote explicitly excludes custom millwork.",
              "jaExplain": "ひっかけ: 15は開始までの分数(15分後)であり、特注建具(custom millwork)はクーポン脚注で割引対象外と明記されています。",
              "explainMarks": [
                [
                  "Fifteen is the number of minutes until the workshop starts",
                  "cue"
                ],
                [
                  "the coupon footnote explicitly excludes custom millwork",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "15は開始までの分数(15分後)であり",
                  "cue"
                ],
                [
                  "特注建具(custom millwork)はクーポン脚注で割引対象外と明記されています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A free plastic tool for applying grout",
              "explain": "Correct: Paraphrases 'every guest who attends will receive a complimentary plastic spreader' at the bathroom-grouting workshop.",
              "jaExplain": "正解: 浴室目地ワークショップの参加者全員に無料のプラスチック製スプレッダー(目地塗り用ヘラ)が進呈される案内と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'every guest who attends will receive a complimentary plastic spreader' at the bathroom-grouting workshop",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "浴室目地ワークショップの参加者全員に無料のプラスチック製スプレッダー(目地塗り用ヘラ)が進呈される案内と一致します",
                  "answer"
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
      "id": "f02-p4-10",
      "part": 4,
      "range": [
        98,
        100
      ],
      "audioSrc": "audio/toeic/mock02/f02-p4-10.mp3",
      "accents": [
        "UK"
      ],
      "spoken_questions": true,
      "genre": "p4.genre.meeting-excerpt",
      "leadIn": "Questions 98 through 100 refer to the following excerpt from a webinar and chart.",
      "turns": [
        {
          "speaker": "Webinar Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Welcome back to the second half of our Workplace Trends Quarterly webinar. On your screen now is our third-quarter survey showing the percentage of hybrid staff coming into four UK regional branches at least three days a week.",
          "start": 6.02,
          "end": 20.17
        },
        {
          "speaker": "Webinar Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Notice that two offices climbed above seventy percent. Interestingly, the branch with the second-highest attendance rate does not offer free on-site parking at all.",
          "start": 20.45,
          "end": 30.61
        },
        {
          "speaker": "Webinar Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Instead, local management introduced a subsidized commuter rail pass back in April, and regular office attendance jumped almost overnight.",
          "start": 30.89,
          "end": 39.08
        },
        {
          "speaker": "Webinar Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "I see a question in the chat asking whether we plan to convert private meeting rooms into open hot desks next year. Well, you should try booking a quiet room here on a Tuesday morning!",
          "start": 39.36,
          "end": 49.58
        },
        {
          "speaker": "Webinar Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Before we close, remember that a downloadable slide deck containing all regional survey tables will be emailed to registered viewers within twenty-four hours.",
          "start": 49.86,
          "end": 59.22
        }
      ],
      "graphic": {
        "type": "barchart",
        "badge": "PART 4 GRAPHIC · Q3 ATTENDANCE SURVEY",
        "title": "Hybrid Staff Attending Office 3+ Days per Week",
        "subtitle": "Third-Quarter Survey Across Four Regional Branches",
        "unit": "Percentage of surveyed hybrid employees (%)",
        "maxValue": 100,
        "bars": [
          {
            "label": "Bristol",
            "value": 58
          },
          {
            "label": "Leeds",
            "value": 82
          },
          {
            "label": "Glasgow",
            "value": 44
          },
          {
            "label": "Cardiff",
            "value": 71
          }
        ],
        "highlightBar": 3,
        "bridgeNote": "Two offices exceeded 70% (Leeds at 82% and Cardiff at 71%). The host notes that 'the branch with the second-highest attendance rate' launched a subsidized rail pass in April. On the bar chart, Cardiff (71%) is second highest, and none of the four city names is ever spoken aloud.",
        "jaBridgeNote": "70%超えの2拠点(Leeds 82%, Cardiff 71%)のうち「出社率が2番目に高い拠点」が4月に鉄道定期補助を導入したと音声で説明。グラフ上で2位の Cardiff (71%)が音声未発話の正解です。"
      },
      "questions": [
        {
          "id": "f02-q98",
          "family": "f02-p4-10-barchart-cardiff-rail-pass",
          "number": 98,
          "prompt": "Look at the graphic. Which regional branch introduced a subsidized rail pass in April?",
          "skill": "Graphic Rank Cross-Mapping (Bar Chart)",
          "evidence": "the branch with the second-highest attendance rate does not offer free on-site parking at all",
          "isGraphic": true,
          "isIntention": false,
          "correctKey": "D",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Bristol",
              "explain": "Wrong: Bristol ranks third at 58%, below the two branches that climbed above 70%.",
              "jaExplain": "誤り: Bristol は58%で3位であり、2番目に高い拠点ではありません。",
              "explainMarks": [
                [
                  "Bristol ranks third at 58%",
                  "cue"
                ],
                [
                  "below the two branches that climbed above 70%",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Bristol は58%で3位であり",
                  "cue"
                ],
                [
                  "2番目に高い拠点ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Leeds",
              "explain": "Trap: Leeds has the highest attendance rate at 82%, whereas the audio specifies the branch with the second-highest rate.",
              "jaExplain": "ひっかけ: Leeds は82%で1位。音声は「2番目に高い(second-highest)」拠点と明言しています。",
              "explainMarks": [
                [
                  "Leeds has the highest attendance rate at 82%",
                  "cue"
                ],
                [
                  "the audio specifies the branch with the second-highest rate",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Leeds は82%で1位",
                  "cue"
                ],
                [
                  "音声は「2番目に高い(second-highest)」拠点と明言しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Glasgow",
              "explain": "Wrong: Glasgow has the lowest attendance on the chart at 44%, far below second place.",
              "jaExplain": "誤り: Glasgow は44%で4拠点中最下位です。",
              "explainMarks": [
                [
                  "Glasgow has the lowest attendance on the chart at 44%",
                  "cue"
                ],
                [
                  "far below second place",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Glasgow は44%で4拠点中最下位です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Cardiff",
              "explain": "Correct: At 71%, Cardiff is the second-highest bar after Leeds (82%), matching the unnamed branch that introduced a subsidized rail pass in April.",
              "jaExplain": "正解: Leeds(82%)に次ぐ2位(71%)の Cardiff が、4月に鉄道定期補助を導入した拠点です(都市名は音声未発話)。",
              "explainMarks": [
                [
                  "Cardiff is the second-highest bar after Leeds (82%)",
                  "answer"
                ],
                [
                  "matching the unnamed branch that introduced a subsidized rail pass in April",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Leeds(82%)に次ぐ2位(71%)の Cardiff が",
                  "answer"
                ],
                [
                  "4月に鉄道定期補助を導入した拠点です(都市名は音声未発話)",
                  "answer"
                ]
              ]
            }
          ],
          "patternId": "p4.graphic-crossref",
          "evidenceTurn": 1
        },
        {
          "id": "f02-q99",
          "family": "f02-p4-10-tuesday-quiet-room-intention",
          "number": 99,
          "prompt": "Why does the speaker say, \"you should try booking a quiet room here on a Tuesday morning\"?",
          "skill": "Solo-Speaker Intention (Dry Understatement)",
          "evidence": "you should try booking a quiet room here on a Tuesday morning!",
          "isGraphic": false,
          "isIntention": true,
          "correctKey": "B",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To recommend Tuesday mornings as the easiest time to find space",
              "explain": "Trap: Reverses the ironic meaning; he implies quiet rooms are nearly impossible to book on Tuesday mornings, not easy to find.",
              "jaExplain": "ひっかけ: 皮肉の意味を取り違えた誤答。火曜朝は静かな個室がまったく取れないほど満室だという含意です。",
              "explainMarks": [
                [
                  "he implies quiet rooms are nearly impossible to book on Tuesday mornings",
                  "trap"
                ],
                [
                  "not easy to find",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "皮肉の意味を取り違えた誤答",
                  "trap"
                ],
                [
                  "火曜朝は静かな個室がまったく取れないほど満室だという含意です",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To suggest that the office already lacks enough private meeting rooms",
              "explain": "Correct: Responding to a question about removing private meeting rooms, his dry remark implies existing rooms are already heavily overbooked, so cutting them is out of the question.",
              "jaExplain": "正解: 個室会議室を減らしてフリーデスクにする計画があるかという質問に対し、火曜朝は予約が取れないほど既に不足しているため削減はあり得ないと暗に否定する意図です。",
              "explainMarks": [
                [
                  "Responding to a question about removing private meeting rooms",
                  "answer"
                ],
                [
                  "his dry remark implies existing rooms are already heavily overbooked",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "個室会議室を減らしてフリーデスクにする計画があるかという質問に対し",
                  "answer"
                ],
                [
                  "火曜朝は予約が取れないほど既に不足しているため削減はあり得ないと暗に否定する意図です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To announce a new reservation policy for open hot desks",
              "explain": "Wrong: He is dismissing the chat question about converting meeting rooms into hot desks, not introducing a desk-booking policy.",
              "jaExplain": "誤り: フリーデスクの新規予約ルール発表ではなく、個室削減案への否定的な応答です。",
              "explainMarks": [
                [
                  "He is dismissing the chat question about converting meeting rooms into hot desks",
                  "cue"
                ],
                [
                  "not introducing a desk-booking policy",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フリーデスクの新規予約ルール発表ではなく",
                  "trap"
                ],
                [
                  "個室削減案への否定的な応答です",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To complain that the branch calendar software frequently malfunctions",
              "explain": "Wrong: The difficulty in booking stems from high in-office demand for meeting space, not a software malfunction.",
              "jaExplain": "誤り: 予約が取りにくいのは会議室の需要過多によるもので、予約ソフトの不具合の話ではありません。",
              "explainMarks": [
                [
                  "The difficulty in booking stems from high in-office demand for meeting space",
                  "cue"
                ],
                [
                  "not a software malfunction",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予約が取りにくいのは会議室の需要過多によるもので",
                  "cue"
                ],
                [
                  "予約ソフトの不具合の話ではありません",
                  "trap"
                ]
              ]
            }
          ],
          "patternId": "p4.implied-intention-quote",
          "evidenceTurn": 3
        },
        {
          "id": "f02-q100",
          "family": "f02-p4-10-webinar-slide-deck-email",
          "number": 100,
          "prompt": "What will registered viewers receive within twenty-four hours?",
          "skill": "Closing Follow-Up Deliverable",
          "evidence": "a downloadable slide deck containing all regional survey tables will be emailed to registered viewers within twenty-four hours",
          "isGraphic": false,
          "isIntention": false,
          "correctKey": "C",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "An application form for subsidized rail passes",
              "explain": "Trap: Echoes 'subsidized commuter rail pass', which was an internal benefit introduced by the Cardiff branch, not a webinar handout.",
              "jaExplain": "ひっかけ: 鉄道定期補助はカーディフ拠点の社内制度の話であり、ウェビナー視聴者への申込書送付ではありません。",
              "explainMarks": [
                [
                  "Echoes 'subsidized commuter rail pass'",
                  "trap"
                ],
                [
                  "not a webinar handout",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "鉄道定期補助はカーディフ拠点の社内制度の話であり",
                  "cue"
                ],
                [
                  "ウェビナー視聴者への申込書送付ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A link to join next Tuesday's live Q-and-A session",
              "explain": "Trap: Echoes 'Tuesday' from his remark about booking quiet rooms and 'chat' from the viewer question; no second session is scheduled.",
              "jaExplain": "ひっかけ: 火曜という語は会議室予約の冗談に出てきただけで、来週火曜の質疑セッション案内ではありません。",
              "explainMarks": [
                [
                  "Echoes 'Tuesday' from his remark about booking quiet rooms and 'chat' from the viewer question",
                  "trap"
                ],
                [
                  "no second session is scheduled",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜という語は会議室予約の冗談に出てきただけで",
                  "cue"
                ],
                [
                  "来週火曜の質疑セッション案内ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An electronic copy of the presentation slides and regional data",
              "explain": "Correct: Paraphrases 'a downloadable slide deck containing all regional survey tables will be emailed to registered viewers within twenty-four hours'.",
              "jaExplain": "正解: 各拠点の調査表を含むダウンロード可能なスライド資料(downloadable slide deck)が24時間以内にメール送付される案内と一致します。",
              "explainMarks": [
                [
                  "Paraphrases 'a downloadable slide deck containing all regional survey tables will be emailed to registered viewers within twenty-four hours'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "各拠点の調査表を含むダウンロード可能なスライド資料(downloadable slide deck)が24時間以内にメール送付される案内と一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A follow-up questionnaire about hot-desk preferences",
              "explain": "Wrong: Registered viewers receive the completed third-quarter survey slides, not a new questionnaire to fill out.",
              "jaExplain": "誤り: 新たなアンケート回答依頼ではなく、第3四半期調査データをまとめたスライド資料の送付です。",
              "explainMarks": [
                [
                  "Registered viewers receive the completed third-quarter survey slides",
                  "cue"
                ],
                [
                  "not a new questionnaire to fill out",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新たなアンケート回答依頼ではなく",
                  "trap"
                ],
                [
                  "第3四半期調査データをまとめたスライド資料の送付です",
                  "cue"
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
