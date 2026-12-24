// Verified Artico TOEIC Form 04 Listening bank (Q1-Q100). Zero em dashes.
import type { ToeicMockListeningSection } from '../mocks/index.ts'

export const MOCK_FORM_04_LISTENING: ToeicMockListeningSection = {
  "part1": [
    {
      "id": "f04-p1-q01",
      "part": 1,
      "family": "f04-p1-01-warehouse-clipboard-aisle",
      "number": 1,
      "audioSrc": "audio/toeic/mock04/f04-p1-q01.mp3",
      "accents": [
        "US"
      ],
      "voiceKey": "US-M",
      "skill": "1-Person Hand Action vs. Idle Equipment",
      "evidence": "Single male warehouse worker wearing safety glasses, reflective vest, and gloves holding a clipboard and writing with a pen beside tall racks of stacked shipping boxes and an untouched upright hand truck",
      "correctKey": "A",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.1person-active-action",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "An empty hand truck stands right beside the worker, tempting a false pushing action; verify what his hands are actually holding.",
      "jaL1Trap": "足元に空の台車が置かれているため押す動作を連想しがちですが、実際に両手が扱っているのはクリップボードとペンです。",
      "l1TrapMarks": [
        [
          "An empty hand truck stands right beside the worker",
          "trap"
        ],
        [
          "verify what his hands are actually holding",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "足元に空の台車が置かれているため押す動作を連想しがちですが",
          "trap"
        ],
        [
          "実際に両手が扱っているのはクリップボードとペンです",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f04-01.jpg",
        "alt": "One male warehouse worker wearing safety glasses, a reflective safety vest, and work gloves stands in a warehouse aisle beside tall metal racks filled with stacked cardboard shipping boxes, holding a clipboard in one hand and writing on it with a pen in the other while an empty upright metal hand truck rests untouched on the floor beside him.",
        "sceneType": "1-Person Warehouse Action",
        "jaSceneType": "1人物の倉庫作業シーン",
        "credit": "Artico Original",
        "focusChecklist": [
          "Exact hand action: He holds a clipboard in one gloved hand and writes notes with a pen in the other.",
          "Idle equipment trap: An upright two-wheeled hand truck stands parked right beside him, completely untouched.",
          "People count: Strictly one worker appears in the entire warehouse aisle."
        ],
        "jaFocusChecklist": [
          "手元の動作: 手袋をはめた片手でクリップボードを持ち、もう片方のペンで書き込んでいます。",
          "未使用機材の罠: すぐ横に二輪の台車が立ててありますが、手は一切触れていません。",
          "人数確認: 倉庫の通路に写っている作業員は1人だけで、2人ではありません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A worker is writing on a clipboard beside stacked boxes.",
          "aspectTag": "Key · Direct Action",
          "jaAspectTag": "正解 · 焦点動作",
          "explain": "Correct: Accurately describes the solo warehouse worker holding a clipboard and writing with a pen next to tall racks of stacked boxes.",
          "jaExplain": "正解: 積み上げられた箱が並ぶ棚のそばで、作業員がクリップボードに書き込んでいる様子と正確に一致します。",
          "explainMarks": [
            [
              "holding a clipboard and writing with a pen next to tall racks of stacked boxes",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "積み上げられた箱が並ぶ棚のそばで",
              "answer"
            ],
            [
              "作業員がクリップボードに書き込んでいる様子と正確に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A man is pushing a hand truck down an aisle.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Although a metal hand truck stands upright on the aisle floor beside him, he is not touching or pushing its handles.",
          "jaExplain": "誤り: 通路の床に台車は立っていますが、男性は持ち手に触れておらず押していません。",
          "explainMarks": [
            [
              "a metal hand truck stands upright on the aisle floor beside him",
              "trap"
            ],
            [
              "he is not touching or pushing its handles",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "通路の床に台車は立っていますが",
              "trap"
            ],
            [
              "男性は持ち手に触れておらず押していません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A man is lifting a heavy box onto a shelf.",
          "aspectTag": "Wrong Action Trap",
          "jaAspectTag": "動作の事実違い",
          "explain": "Wrong: Cardboard boxes are already stacked on the warehouse shelves, and both of his hands are occupied with the clipboard and pen.",
          "jaExplain": "誤り: 箱はすでに棚に積まれており、男性の両手はクリップボードとペンを持っていて箱は持ち上げていません。",
          "explainMarks": [
            [
              "both of his hands are occupied with the clipboard and pen",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "男性の両手はクリップボードとペンを持っていて箱は持ち上げていません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Two workers are loading cardboard cartons onto wooden storage pallets.",
          "aspectTag": "People-Count Distortion",
          "jaAspectTag": "人数の事実違い",
          "explain": "Wrong: Only one worker is present in the warehouse aisle, and no one is loading cartons onto pallets.",
          "jaExplain": "誤り: 倉庫内に写っている作業員は1人だけで、パレットに段ボール箱を積み込む作業もしていません。",
          "explainMarks": [
            [
              "Only one worker is present in the warehouse aisle",
              "trap"
            ],
            [
              "no one is loading cartons onto pallets",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "倉庫内に写っている作業員は1人だけで",
              "trap"
            ],
            [
              "パレットに段ボール箱を積み込む作業もしていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-p1-q02",
      "part": 1,
      "family": "f04-p1-02-florist-arranging-bouquet",
      "number": 2,
      "audioSrc": "audio/toeic/mock04/f04-p1-q02.mp3",
      "accents": [
        "UK"
      ],
      "voiceKey": "UK-F",
      "skill": "Attire + Two-Handed Action vs. Untouched Tools",
      "evidence": "Single female florist wearing a striped top and apron standing behind a wooden worktable arranging a paper-wrapped floral bouquet while closed shears and twine rest untouched nearby",
      "correctKey": "C",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.1person-attire-holding",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Closed shears sit on the wooden table beside her hands, tempting a cutting distractor; confirm she is wearing an apron and arranging the bouquet directly.",
      "jaL1Trap": "手元の近くに閉じたハサミが置かれているため切る動作の罠に注意します。着用中のエプロンと花束を整える動作に注目します。",
      "l1TrapMarks": [
        [
          "Closed shears sit on the wooden table beside her hands",
          "trap"
        ],
        [
          "confirm she is wearing an apron and arranging the bouquet directly",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "手元の近くに閉じたハサミが置かれているため切る動作の罠に注意します",
          "trap"
        ],
        [
          "着用中のエプロンと花束を整える動作に注目します",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f04-02.jpg",
        "alt": "One female florist wearing a striped long-sleeved shirt and an apron stands behind a wooden shop worktable using both hands to arrange a paper-wrapped bouquet of flowers while a spool of twine and two pairs of closed shears sit untouched on the table beside her and potted plants line tall tiered wooden shelves behind her.",
        "sceneType": "1-Person Flower Shop",
        "jaSceneType": "1人物の生花店作業",
        "credit": "Artico Original",
        "focusChecklist": [
          "Attire and hands: She wears an apron over a striped top and uses both hands to arrange a wrapped bouquet.",
          "Idle tool trap: Two pairs of closed shears and a roll of twine sit untouched on the wooden counter.",
          "People count: Only one person is visible in the shop; there are zero customers."
        ],
        "jaFocusChecklist": [
          "服装と手元: しま模様のシャツの上にエプロンを着け、両手で紙に包んだ花束を整えています。",
          "未使用道具の罠: ハサミ2本と麻ひもは木のテーブルに置かれたままで、手には持っていません。",
          "人数確認: 店内にいるのは店員の女性1人だけで、客は1人も写っていません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A florist is cutting flower stems with hand pruning shears.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている道具からの連想罠",
          "explain": "Wrong: Both pairs of shears lie closed and untouched on the wooden table while she uses her bare hands on the bouquet.",
          "jaExplain": "誤り: 2本のハサミは閉じた状態でテーブルの上に置かれており、茎を切る動作はしていません。",
          "explainMarks": [
            [
              "Both pairs of shears lie closed and untouched on the wooden table",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "2本のハサミは閉じた状態でテーブルの上に置かれており",
              "trap"
            ],
            [
              "茎を切る動作はしていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A woman is watering potted plants on tall wooden shelves.",
          "aspectTag": "Background-Object Fabrication",
          "jaAspectTag": "背景の物からの動作捏造",
          "explain": "Wrong: Potted plants fill the tiered shelves behind her, but she is standing at the table without a watering can.",
          "jaExplain": "誤り: 背後の木製棚に鉢植えが並んでいますが、じょうろは持っておらず水やりもしていません。",
          "explainMarks": [
            [
              "Potted plants fill the tiered shelves behind her",
              "trap"
            ],
            [
              "without a watering can",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "背後の木製棚に鉢植えが並んでいますが",
              "trap"
            ],
            [
              "じょうろは持っておらず水やりもしていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A woman wearing an apron is arranging a floral bouquet.",
          "aspectTag": "Key · Attire + Active Action",
          "jaAspectTag": "正解 · 着用状態＋焦点動作",
          "explain": "Correct: Matches both her visible attire (wearing an apron) and her two-handed action arranging the wrapped bouquet on the counter.",
          "jaExplain": "正解: エプロンを着用している服装の事実と、カウンターで花束を整えている手元の動作の両方に完全に一致します。",
          "explainMarks": [
            [
              "wearing an apron",
              "answer"
            ],
            [
              "arranging the wrapped bouquet on the counter",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "エプロンを着用している服装の事実と",
              "answer"
            ],
            [
              "カウンターで花束を整えている手元の動作の両方に完全に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A shopkeeper is handing fresh flowers to a waiting customer.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: She is working completely alone behind the table; no customer appears anywhere in the flower shop.",
          "jaExplain": "誤り: 女性は1人で作業しており、花を受け取る客は写真内のどこにも写っていません。",
          "explainMarks": [
            [
              "no customer appears anywhere in the flower shop",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "花を受け取る客は写真内のどこにも写っていません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-p1-q03",
      "part": 1,
      "family": "f04-p1-03-colleagues-floorplan-pointing",
      "number": 3,
      "audioSrc": "audio/toeic/mock04/f04-p1-q03.mp3",
      "accents": [
        "CA"
      ],
      "voiceKey": "CA-M",
      "skill": "2-Person Interaction & Standing vs. Seated Contrast",
      "evidence": "Two standing office colleagues lean over an unrolled architectural floor plan spread flat on a wooden conference table while the man points down at the drawing with one finger",
      "correctKey": "B",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.group-interaction-transfer",
      "distractorEngine": "trap.p1.partial-truth-swap",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Empty chairs around a conference table often bait a false seated distractor; verify posture (standing) and exact hand gesture (pointing).",
      "jaL1Trap": "会議テーブルの周りに空席の椅子が写っていると座っている選択肢に引かれがちですが、2人は立っており男性が図面を指差しています。",
      "l1TrapMarks": [
        [
          "Empty chairs around a conference table often bait a false seated distractor",
          "trap"
        ],
        [
          "verify posture (standing) and exact hand gesture (pointing)",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "空席の椅子が写っていると座っている選択肢に引かれがちですが",
          "trap"
        ],
        [
          "2人は立っており男性が図面を指差しています",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f04-03.jpg",
        "alt": "Two office colleagues stand side by side at a wooden conference table with a large unrolled architectural floor plan spread flat between them; the man points down at the drawing with one finger while the woman holds a pen and looks down at the plan, with empty chairs around the table and rolled paper tubes resting on a low cabinet behind them.",
        "sceneType": "2-Person Office Review",
        "jaSceneType": "2人物のオフィス図面確認",
        "credit": "Artico Original",
        "focusChecklist": [
          "Exact gesture: The man extends one index finger to point directly onto the architectural drawing on the table.",
          "Posture check: Both colleagues are standing behind the table; every chair around the table is empty.",
          "Background tubes trap: Rolled paper tubes sit untouched on the low cabinet behind them, not in the woman's hands."
        ],
        "jaFocusChecklist": [
          "指差し動作: 男性が右手の人差し指を伸ばして、テーブル上の建築図面を直接指差しています。",
          "姿勢確認: 2人ともテーブル越しに立っており、周囲の椅子はすべて空席です。",
          "背景の図面筒の罠: 巻いた紙の筒は後ろのキャビネット上に置かれたままで、女性はペンを持っています。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Two colleagues are seated around a table reviewing some papers.",
          "aspectTag": "Posture Distortion",
          "jaAspectTag": "姿勢の事実違い",
          "explain": "Wrong: Although chairs surround the conference table, both colleagues are standing upright rather than seated.",
          "jaExplain": "誤り: テーブルの周囲に椅子はありますが、2人とも座っておらず立ったまま図面を見ています。",
          "explainMarks": [
            [
              "both colleagues are standing upright rather than seated",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "2人とも座っておらず立ったまま図面を見ています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A man is pointing at a drawing on a table.",
          "aspectTag": "Key · Specific Hand Gesture",
          "jaAspectTag": "正解 · 具体的な指差し動作",
          "explain": "Correct: Directly matches the man extending his right index finger to point at the architectural drawing spread flat on the conference table.",
          "jaExplain": "正解: 会議テーブルに広げられた図面を、男性が人差し指で指差している動作と正確に一致します。",
          "explainMarks": [
            [
              "point at the architectural drawing spread flat on the conference table",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "会議テーブルに広げられた図面を",
              "answer"
            ],
            [
              "男性が人差し指で指差している動作と正確に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A woman is rolling up architectural plans into paper tubes.",
          "aspectTag": "Action-Phase & Background Trap",
          "jaAspectTag": "背景物体との動作すり替え",
          "explain": "Wrong: The drawing on the table lies open flat, the rolled tubes rest untouched on the cabinet behind her, and she is holding a pen.",
          "jaExplain": "誤り: テーブルの図面は開いたままで、後ろの筒にも触れていません。女性が握っているのはペンです。",
          "explainMarks": [
            [
              "the rolled tubes rest untouched on the cabinet behind her",
              "trap"
            ],
            [
              "she is holding a pen",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "後ろの筒にも触れていません",
              "trap"
            ],
            [
              "女性が握っているのはペンです",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A worker is wiping down a tall glass office window.",
          "aspectTag": "Background-Object Fabrication",
          "jaAspectTag": "背景の物からの動作捏造",
          "explain": "Wrong: Tall windows run along the left wall of the conference room, but neither person is near them or cleaning glass.",
          "jaExplain": "誤り: 左側の壁に大きな窓がありますが、2人ともテーブルの前にいて窓拭きはしていません。",
          "explainMarks": [
            [
              "neither person is near them or cleaning glass",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "2人ともテーブルの前にいて窓拭きはしていません",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-p1-q04",
      "part": 1,
      "family": "f04-p1-04-travelers-railway-platform",
      "number": 4,
      "audioSrc": "audio/toeic/mock04/f04-p1-q04.mp3",
      "accents": [
        "AU"
      ],
      "voiceKey": "AU-F",
      "skill": "Transit Action Phase & Uncountable Hypernym ('luggage')",
      "evidence": "Three travelers in coats standing with wheeled suitcases on a covered railway platform under an arched canopy as a commuter train approaches on the right",
      "correctKey": "D",
      "remedialLessonId": "l1-spatial-hypernyms",
      "patternId": "p1.vehicle-transit-loading",
      "distractorEngine": "trap.p1.action-phase-boundary",
      "l1TrapId": "l1.uncountable-business-nouns",
      "l1Trap": "Rolling suitcases are paraphrased with the uncountable noun 'luggage', and the approaching train is NOT yet open for boarding.",
      "jaL1Trap": "スーツケース類は不可算名詞の luggage に言い換えられます。また接近中の列車はまだ扉が開いておらず乗車中ではありません。",
      "l1TrapMarks": [
        [
          "the uncountable noun 'luggage'",
          "cue"
        ],
        [
          "the approaching train is NOT yet open for boarding",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "不可算名詞の luggage に言い換えられます",
          "cue"
        ],
        [
          "接近中の列車はまだ扉が開いておらず乗車中ではありません",
          "trap"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f04-04.jpg",
        "alt": "Three travelers wearing coats stand waiting on a covered commuter railway platform under an arched ribbed roof canopy while a train approaches along the tracks on the right; two travelers hold the extended handles of tilted wheeled suitcases and the third stands beside a small rolling bag.",
        "sceneType": "Group Transit Platform",
        "jaSceneType": "複数人の駅ホーム待機シーン",
        "credit": "Artico Original",
        "focusChecklist": [
          "Action phase: The commuter train is still approaching along the tracks; doors are closed and no one is boarding.",
          "Hypernym radar: Wheeled suitcases and rolling bags -> uncountable TOEIC noun 'luggage'.",
          "Posture and setting: All three travelers are standing under an arched roof canopy ('covered train platform'); zero benches appear."
        ],
        "jaFocusChecklist": [
          "動作の段階: 列車は線路を接近している最中で扉は開いておらず、誰も乗り込んでいません。",
          "上位語レーダー: キャリーケースや旅行かばんは不可算名詞の luggage（手荷物）に言い換えられます。",
          "姿勢と構造: 3人ともアーチ屋根のあるホーム（covered train platform）に立っており、ベンチはありません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Passengers are stepping onto a train through open sliding doors.",
          "aspectTag": "Action-Phase Trap",
          "jaAspectTag": "動作段階の早とちり罠",
          "explain": "Wrong: The train is still pulling up along the right track with its headlights on, and all three travelers remain standing back on the platform.",
          "jaExplain": "誤り: 列車はまだ前照灯を点けてホームへ進入中で、3人の旅行者もホーム上で待機しており乗車はしていません。",
          "explainMarks": [
            [
              "The train is still pulling up along the right track",
              "trap"
            ],
            [
              "all three travelers remain standing back on the platform",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "列車はまだ前照灯を点けてホームへ進入中で",
              "trap"
            ],
            [
              "ホーム上で待機しており乗車はしていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Suitcases are being loaded onto an overhead railway roof rack.",
          "aspectTag": "Fabricated Loading Trap",
          "jaAspectTag": "存在しない荷積み動作の罠",
          "explain": "Wrong: Every suitcase rests on the platform floor beside the travelers rather than being lifted onto any overhead rack.",
          "jaExplain": "誤り: スーツケースはすべて旅行者の足元に置かれており、屋根上のラックに積み込まれている事実はありません。",
          "explainMarks": [
            [
              "Every suitcase rests on the platform floor beside the travelers",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "スーツケースはすべて旅行者の足元に置かれており",
              "trap"
            ],
            [
              "積み込まれている事実はありません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Several commuters are sitting on benches along a station platform.",
          "aspectTag": "Posture & Object Distortion",
          "jaAspectTag": "姿勢・存在しない物の事実違い",
          "explain": "Wrong: All three travelers are standing upright beside their bags, and no benches are visible anywhere on the platform.",
          "jaExplain": "誤り: 3人とも荷物のそばに立っており、ホーム上にベンチ自体が見当たりません。",
          "explainMarks": [
            [
              "All three travelers are standing upright beside their bags",
              "trap"
            ],
            [
              "no benches are visible anywhere on the platform",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "3人とも荷物のそばに立っており",
              "trap"
            ],
            [
              "ホーム上にベンチ自体が見当たりません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Travelers with luggage are waiting on a covered train platform.",
          "aspectTag": "Key · Transit State + Hypernym",
          "jaAspectTag": "正解 · 待機状態＋上位語",
          "explain": "Correct: Accurately pairs the uncountable hypernym 'luggage' with the three travelers standing beneath the arched canopy of the train platform.",
          "jaExplain": "正解: キャリーケースを不可算名詞 luggage で言い換え、屋根付きホームで列車を待つ3人の様子を的確に描写しています。",
          "explainMarks": [
            [
              "the uncountable hypernym 'luggage'",
              "answer"
            ],
            [
              "standing beneath the arched canopy of the train platform",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "不可算名詞 luggage で言い換え",
              "answer"
            ],
            [
              "屋根付きホームで列車を待つ3人の様子を的確に描写しています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-p1-q05",
      "part": 1,
      "family": "f04-p1-05-empty-library-reading-room",
      "number": 5,
      "audioSrc": "audio/toeic/mock04/f04-p1-q05.mp3",
      "accents": [
        "US"
      ],
      "voiceKey": "US-F",
      "skill": "0-Person Indoor Resultative Passive ('have been' vs. 'are being')",
      "evidence": "Completely unoccupied library reading room with rows of wooden tables, wooden chairs neatly pushed underneath, unlit dome desk lamps, and a floor-to-ceiling bookcase full of books along the far wall",
      "correctKey": "A",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.0person-indoor-passive-state",
      "distractorEngine": "trap.p1.being-vs-been",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "In a 0-person room, distinguish completed state 'have been tucked' from ongoing action 'are being stacked / repaired', which requires a visible person.",
      "jaL1Trap": "無人の室内写真では、完了した状態を表す have been tucked が正解となり、人の動作を要する are being + 過去分詞は即座に除外します。",
      "l1TrapMarks": [
        [
          "completed state 'have been tucked'",
          "cue"
        ],
        [
          "ongoing action 'are being stacked / repaired'",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "完了した状態を表す have been tucked が正解となり",
          "cue"
        ],
        [
          "人の動作を要する are being + 過去分詞は即座に除外します",
          "trap"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f04-05.jpg",
        "alt": "A completely unoccupied modern library reading room featuring parallel rows of rectangular wooden tables with wooden chairs neatly tucked underneath, unlit dome desk lamps spaced along the tables, tall windows on both side walls, and a floor-to-ceiling bookcase filled with books spanning the far wall.",
        "sceneType": "0-Person Library Interior",
        "jaSceneType": "人物ゼロの図書館閲覧室",
        "credit": "Artico Original",
        "focusChecklist": [
          "People count: Strictly zero people anywhere in the room -> reject 'are being stacked', 'are being repaired', and 'Library visitors are'.",
          "Completed state: Wooden chairs sit neatly pushed underneath the empty reading tables ('have been tucked beneath').",
          "Lighting and shelves: Unlit dome desk lamps stand untouched on the tables in front of a full wall bookcase."
        ],
        "jaFocusChecklist": [
          "人数確認: 閲覧室は完全な無人のため、進行受動態(are being)や利用者が主語の文は即除外します。",
          "完了状態: 木製の椅子がすべて空のテーブルの下に整然と収められた状態(have been tucked beneath)です。",
          "照明と書棚: 消灯したドーム型の卓上ランプが並び、奥の壁一面に本が詰まった書棚が広がっています。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Wooden chairs have been tucked beneath rows of empty tables.",
          "aspectTag": "Key · Resultative Passive State",
          "jaAspectTag": "正解 · 完了状態の受動態",
          "explain": "Correct: Uses the resultative passive 'have been tucked' to describe the unoccupied chairs pushed neatly underneath the rows of wooden reading tables.",
          "jaExplain": "正解: 無人の閲覧室で木製椅子がテーブルの下に整然と収められている状態を、現在完了受動態 have been tucked で正確に表現しています。",
          "explainMarks": [
            [
              "the resultative passive 'have been tucked'",
              "answer"
            ],
            [
              "pushed neatly underneath the rows of wooden reading tables",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "木製椅子がテーブルの下に整然と収められている状態を",
              "answer"
            ],
            [
              "現在完了受動態 have been tucked で正確に表現しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Reading room chairs are being stacked neatly in a corner.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: Zero people are in the room to stack chairs right now, and every chair sits tucked under a table rather than piled in a corner.",
          "jaExplain": "誤り: 室内は無人のため今積み上げている人はおらず、椅子も隅に重ねられてはいません。",
          "explainMarks": [
            [
              "Zero people are in the room to stack chairs right now",
              "trap"
            ],
            [
              "tucked under a table rather than piled in a corner",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "室内は無人のため今積み上げている人はおらず",
              "trap"
            ],
            [
              "椅子も隅に重ねられてはいません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Library visitors are browsing books along a tall wall shelf.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: Although a tall bookcase filled with books lines the back wall, not a single visitor is present in the reading room.",
          "jaExplain": "誤り: 奥の壁に本棚はありますが、閲覧室に利用者は1人も写っていません。",
          "explainMarks": [
            [
              "not a single visitor is present in the reading room",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "閲覧室に利用者は1人も写っていません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Desk lamps are being repaired across the quiet study room.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: All dome desk lamps stand intact and untouched on the tables, and nobody is present to repair them.",
          "jaExplain": "誤り: 卓上ランプはすべてそのまま置かれており、修理作業をしている人物はいません。",
          "explainMarks": [
            [
              "All dome desk lamps stand intact and untouched on the tables",
              "trap"
            ],
            [
              "nobody is present to repair them",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "卓上ランプはすべてそのまま置かれており",
              "trap"
            ],
            [
              "修理作業をしている人物はいません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-p1-q06",
      "part": 1,
      "family": "f04-p1-06-canal-benches-bicycles",
      "number": 6,
      "audioSrc": "audio/toeic/mock04/f04-p1-q06.mp3",
      "accents": [
        "UK"
      ],
      "voiceKey": "UK-M",
      "skill": "0-Person Outdoor Spatial Layout vs. Missing-Agent Traps",
      "evidence": "Completely unoccupied brick canal promenade with four empty slatted benches arranged in a row beside bicycles parked in metal racks and an arched pedestrian footbridge spanning the calm canal behind",
      "correctKey": "C",
      "remedialLessonId": "l1-spatial-hypernyms",
      "patternId": "p1.0person-outdoor-spatial",
      "distractorEngine": "trap.p1.missing-agent",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Parked bicycles and empty benches invite human-subject distractors ('Cyclists', 'pedestrians', 'are being painted'); trust static spatial facts.",
      "jaL1Trap": "自転車やベンチが写っていると人や作業を補ってしまいがちですが、無人の屋外風景では静止配置(are parked beside)を正確に選びます。",
      "l1TrapMarks": [
        [
          "invite human-subject distractors ('Cyclists', 'pedestrians', 'are being painted')",
          "trap"
        ],
        [
          "trust static spatial facts",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "人や作業を補ってしまいがちですが",
          "trap"
        ],
        [
          "無人の屋外風景では静止配置(are parked beside)を正確に選びます",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f04-06.jpg",
        "alt": "A completely unoccupied brick waterfront promenade beside a calm canal; four empty slatted benches stand in a straight row beside a line of bicycles parked in curved metal racks along a low wall, with an arched pedestrian footbridge spanning the waterway and brick buildings lining both banks in the background.",
        "sceneType": "0-Person Canal Promenade",
        "jaSceneType": "人物ゼロの運河遊歩道",
        "credit": "Artico Original",
        "focusChecklist": [
          "People count: Strictly zero people on the walkway, benches, bicycles, or distant arched footbridge.",
          "Spatial relation: Bicycles sit parked in metal racks directly beside a row of four empty waterfront benches.",
          "0-person verb guard: Reject 'are being painted' and all human-agent statements ('Cyclists are', 'pedestrians are')."
        ],
        "jaFocusChecklist": [
          "人数確認: 遊歩道、ベンチ、自転車、奥のアーチ橋のどこにも人は完全に0人です。",
          "空間配置: 運河沿いに1列に並んだ空のベンチのすぐ横に、自転車がラックに駐輪されています。",
          "無人写真ガード: 進行受動態(are being painted)や人物主語(Cyclists / pedestrians)はすべて除外します。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Cyclists are riding bicycles across an arched metal canal footbridge.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: Every bicycle is parked stationary in the metal racks along the low wall, and nobody is riding across the arched footbridge.",
          "jaExplain": "誤り: 自転車はすべて壁沿いのラックに停められており、橋の上を走行している人は1人もいません。",
          "explainMarks": [
            [
              "Every bicycle is parked stationary in the metal racks",
              "trap"
            ],
            [
              "nobody is riding across the arched footbridge",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "自転車はすべて壁沿いのラックに停められており",
              "trap"
            ],
            [
              "橋の上を走行している人は1人もいません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Outdoor benches are being painted along a quiet brick walkway.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: Zero painters or paint supplies appear on the brick promenade, ruling out the progressive passive 'are being painted'.",
          "jaExplain": "誤り: 遊歩道に作業員も塗装用具も写っていないため、今塗装中を表す進行受動態 are being painted は誤りです。",
          "explainMarks": [
            [
              "Zero painters or paint supplies appear on the brick promenade",
              "trap"
            ],
            [
              "ruling out the progressive passive 'are being painted'",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "遊歩道に作業員も塗装用具も写っていないため",
              "trap"
            ],
            [
              "進行受動態 are being painted は誤りです",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Bicycles are parked beside a row of empty waterfront benches.",
          "aspectTag": "Key · Static Spatial Arrangement",
          "jaAspectTag": "正解 · 静止状態の空間配置",
          "explain": "Correct: Accurately uses stative passive 'are parked' and 'beside' to describe the bicycles in racks next to the row of four empty benches.",
          "jaExplain": "正解: 4脚の空のベンチが並ぶすぐ横に自転車が駐輪されている静止配置を、are parked beside で的確に表しています。",
          "explainMarks": [
            [
              "stative passive 'are parked' and 'beside'",
              "answer"
            ],
            [
              "the bicycles in racks next to the row of four empty benches",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "4脚の空のベンチが並ぶすぐ横に自転車が駐輪されている静止配置を",
              "answer"
            ],
            [
              "are parked beside で的確に表しています",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Several pedestrians are seated on benches overlooking a calm waterway.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: Although four benches face the brick promenade near the canal, every single bench is completely empty.",
          "jaExplain": "誤り: 運河沿いに4脚のベンチが並んでいますが、どのベンチにも座っている歩行者はいません。",
          "explainMarks": [
            [
              "every single bench is completely empty",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "どのベンチにも座っている歩行者はいません",
              "trap"
            ]
          ]
        }
      ]
    }
  ],
  "part2": [
    {
      "id": "f04-q7",
      "part": 2,
      "family": "f04-p2-07-where-lease-agreement",
      "number": 7,
      "audioSrc": "audio/toeic/mock04/f04-p2-q07.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Where did Ms. Alvarez leave the signed lease agreement for the lakeside branch?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.where.direct",
      "evidence": "In the locked cabinet behind the front desk.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "In the locked cabinet behind the front desk.",
          "trapTag": "Key · Direct Location",
          "explain": "Correct: Directly answers 'Where' by giving the exact storage location of the signed lease agreement.",
          "jaExplain": "正解: Where に対して「受付カウンター裏の鍵付きキャビネットの中」と明確な保管場所を直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'Where' by giving the exact storage location",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Where に対して「受付カウンター裏の鍵付きキャビネットの中」と明確な保管場所を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "No, she plans to leave the office soon.",
          "trapTag": "Yes/No on WH + Polysemy (leave)",
          "explain": "Trap: Opens with 'No' on a 'Where' question and shifts 'leave' (place/put down) into leaving the office.",
          "jaExplain": "罠: Where 疑問文に No で答えつつ、leave（置いていく）を退社する意味にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Opens with 'No' on a 'Where' question",
              "trap"
            ],
            [
              "shifts 'leave' (place/put down) into leaving the office",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Where 疑問文に No で答えつつ",
              "trap"
            ],
            [
              "leave（置いていく）を退社する意味にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "We leased two extra delivery vans last spring.",
          "trapTag": "Word Echo (lease) + WH-Mismatch",
          "explain": "Trap: Echoes 'lease' as a past-tense verb about vans instead of stating where the contract was placed.",
          "jaExplain": "罠: lease を反復して昨春の車両リースの話にそらしており、契約書の保管場所を答えていません。",
          "explainMarks": [
            [
              "Echoes 'lease' as a past-tense verb about vans",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "lease を反復して昨春の車両リースの話にそらしており",
              "trap"
            ],
            [
              "契約書の保管場所を答えていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q8",
      "part": 2,
      "family": "f04-p2-08-who-quality-inspection",
      "number": 8,
      "audioSrc": "audio/toeic/mock04/f04-p2-q08.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "AU-F",
      "promptText": "Who will oversee the quality inspection at the packaging facility tomorrow?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.who.direct",
      "evidence": "The regional safety coordinator from our Montreal branch.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch",
      "options": [
        {
          "key": "A",
          "text": "By inspecting every crate before the truck departs.",
          "trapTag": "Word Echo (inspecting) + WH-Mismatch",
          "explain": "Trap: Repeats the root 'inspect' and explains a method ('How') instead of naming the person in charge.",
          "jaExplain": "罠: inspect を反復して検査方法(How)を述べており、責任者を尋ねる Who と噛み合いません。",
          "explainMarks": [
            [
              "Repeats the root 'inspect' and explains a method ('How')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "inspect を反復して検査方法(How)を述べており",
              "trap"
            ],
            [
              "責任者を尋ねる Who と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The regional safety coordinator from our Montreal branch.",
          "trapTag": "Key · Direct Role / Person",
          "explain": "Correct: Directly answers 'Who' by identifying the specific job title and branch of the person overseeing the inspection.",
          "jaExplain": "正解: Who に対して「モントリオール支社の地域安全コーディネーター」と担当者の役職を直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'Who' by identifying the specific job title and branch",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Who に対して「モントリオール支社の地域安全コーディネーター」と担当者の役職を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, the new packaging machines work very quietly.",
          "trapTag": "Yes/No on WH + Word Echo (packaging)",
          "explain": "Trap: Uses 'Yes' on an open-ended 'Who' question and echoes 'packaging' to comment on machine noise.",
          "jaExplain": "罠: Who 疑問文に Yes で答え、packaging を反復して機械の静音性へ話をそらしています。",
          "explainMarks": [
            [
              "Uses 'Yes' on an open-ended 'Who' question and echoes 'packaging'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Who 疑問文に Yes で答え",
              "trap"
            ],
            [
              "packaging を反復して機械の静音性へ話をそらしています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q9",
      "part": 2,
      "family": "f04-p2-09-when-trade-exhibition",
      "number": 9,
      "audioSrc": "audio/toeic/mock04/f04-p2-q09.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "US-M",
      "promptText": "When does the autumn trade exhibition officially open to the public?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.when.not-until",
      "evidence": "Not until ten o'clock sharp on Thursday morning.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.semantic-association",
      "options": [
        {
          "key": "A",
          "text": "Right beside the main entrance to Hall B.",
          "trapTag": "WH-Mismatch (Where)",
          "explain": "Trap: Gives a venue location ('Where') instead of the opening day and time asked by 'When'.",
          "jaExplain": "罠: ホールBの正面入口横という場所(Where)を答えており、開場日時を尋ねる When と一致しません。",
          "explainMarks": [
            [
              "Gives a venue location ('Where') instead of the opening day and time",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "場所(Where)を答えており",
              "trap"
            ],
            [
              "開場日時を尋ねる When と一致しません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Please keep the display cabinets closed during setup.",
          "trapTag": "Semantic Association (open/closed)",
          "explain": "Trap: Associates 'exhibition' and 'open' with 'display cabinets' and 'closed' without answering when the event starts.",
          "jaExplain": "罠: exhibition や open から展示ケースの開閉へ連想させた誤答で、開始日時の答えになっていません。",
          "explainMarks": [
            [
              "Associates 'exhibition' and 'open' with 'display cabinets' and 'closed'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "展示ケースの開閉へ連想させた誤答で",
              "trap"
            ],
            [
              "開始日時の答えになっていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Not until ten o'clock sharp on Thursday morning.",
          "trapTag": "Key · Direct Time ('Not until')",
          "explain": "Correct: Directly answers 'When' using the classic TOEIC timing opener 'Not until' with the exact opening hour and day.",
          "jaExplain": "正解: TOEIC頻出の Not until（〜まで開かない＝〜から）を用いて、木曜午前10時ちょうどという開場日時を直接答えています。",
          "explainMarks": [
            [
              "classic TOEIC timing opener 'Not until' with the exact opening hour and day",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "TOEIC頻出の Not until（〜まで開かない＝〜から）を用いて",
              "answer"
            ],
            [
              "木曜午前10時ちょうどという開場日時を直接答えています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q10",
      "part": 2,
      "family": "f04-p2-10-yesno-travel-itinerary",
      "number": 10,
      "audioSrc": "audio/toeic/mock04/f04-p2-q10.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-M",
      "replyVoiceKey": "CA-F",
      "promptText": "Did Mr. Brooks finalize the travel itinerary for the Tokyo delegation?",
      "promptCategory": "Yes/No Question (Did)",
      "jaPromptCategory": "Yes/No 過去疑問文 (Did)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.yesno.implicit-confirmation",
      "evidence": "He emailed the confirmed schedule twenty minutes ago.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.yesno-implicit",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "By express train from the central station terminal.",
          "trapTag": "Semantic Association (travel -> train)",
          "explain": "Trap: Drifts from 'travel' into transit mode ('How') instead of confirming whether the itinerary was completed.",
          "jaExplain": "罠: travel から特急列車での移動手段(How)へ話をそらしており、日程確定の有無に答えていません。",
          "explainMarks": [
            [
              "Drifts from 'travel' into transit mode ('How')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "特急列車での移動手段(How)へ話をそらしており",
              "trap"
            ],
            [
              "日程確定の有無に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "He emailed the confirmed schedule twenty minutes ago.",
          "trapTag": "Key · Implicit Yes + Paraphrase",
          "explain": "Correct: Confirms the action naturally without saying 'Yes', paraphrasing 'finalize the travel itinerary' as 'emailed the confirmed schedule'.",
          "jaExplain": "正解: Yes を使わずに、finalize the travel itinerary を「確定済みの予定表を20分前にメール送信した」と自然に言い換えて肯定しています。",
          "explainMarks": [
            [
              "Confirms the action naturally without saying 'Yes'",
              "answer"
            ],
            [
              "paraphrasing 'finalize the travel itinerary' as 'emailed the confirmed schedule'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Yes を使わずに",
              "answer"
            ],
            [
              "「確定済みの予定表を20分前にメール送信した」と自然に言い換えて肯定しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The final payment is due at month's end.",
          "trapTag": "Word Echo (finalize/final)",
          "explain": "Trap: Echoes the root 'final' from 'finalize' to discuss an unrelated payment deadline.",
          "jaExplain": "罠: finalize と語根が同じ final を反復して支払期限の話へすり替えています。",
          "explainMarks": [
            [
              "Echoes the root 'final' from 'finalize'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "finalize と語根が同じ final を反復して支払期限の話へすり替えています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q11",
      "part": 2,
      "family": "f04-p2-11-how-long-calibrate-sensors",
      "number": 11,
      "audioSrc": "audio/toeic/mock04/f04-p2-q11.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "CA-F2",
      "promptText": "How long will it take the technicians to calibrate the laboratory sensors?",
      "promptCategory": "WH-Question (How long)",
      "jaPromptCategory": "WH疑問文 (How long: 所要時間)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.how-measure.duration",
      "evidence": "Roughly ninety minutes if no parts need replacing.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-how-measure",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Roughly ninety minutes if no parts need replacing.",
          "trapTag": "Key · Direct Duration",
          "explain": "Correct: Directly answers 'How long will it take' with a clear time estimate ('Roughly ninety minutes').",
          "jaExplain": "正解: 所要時間を尋ねる How long will it take に対し、「部品交換が不要ならおよそ90分」と直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'How long will it take' with a clear time estimate",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "所要時間を尋ねる How long will it take に対し",
              "answer"
            ],
            [
              "「部品交換が不要ならおよそ90分」と直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "About twelve feet along the north wall counter.",
          "trapTag": "Double-Meaning Phrase (How long: time vs. length)",
          "explain": "Trap: Misinterprets 'How long will it take' (time duration) as a physical length measurement ('twelve feet').",
          "jaExplain": "罠: 時間を尋ねる How long を物理的な長さ（約12フィート）にすり替えた定番の多義表現トラップです。",
          "explainMarks": [
            [
              "Misinterprets 'How long will it take' (time duration) as a physical length measurement",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "時間を尋ねる How long を物理的な長さ（約12フィート）にすり替えた定番の多義表現トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, you can take the spare batteries upstairs.",
          "trapTag": "Yes/No on WH + Word Echo (take)",
          "explain": "Trap: Opens with 'Yes' on a 'How long' question and shifts 'take' (require time) into carrying batteries.",
          "jaExplain": "罠: How long 疑問文に Yes で答え、時間がかかる意味の take を電池を持っていく意味にすり替えています。",
          "explainMarks": [
            [
              "Opens with 'Yes' on a 'How long' question and shifts 'take'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "How long 疑問文に Yes で答え",
              "trap"
            ],
            [
              "時間がかかる意味の take を電池を持っていく意味にすり替えています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q12",
      "part": 2,
      "family": "f04-p2-12-whose-department-budget",
      "number": 12,
      "audioSrc": "audio/toeic/mock04/f04-p2-q12.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-M",
      "replyVoiceKey": "AU-F2",
      "promptText": "Whose department approved the extra courier budget for Alderbrook Logistics?",
      "promptCategory": "WH-Question (Whose)",
      "jaPromptCategory": "WH疑問文 (Whose: 誰の)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.whose.direct",
      "evidence": "Finance signed off on it late yesterday afternoon.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.wh-which-what-whose",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap",
      "options": [
        {
          "key": "A",
          "text": "That's the regional director waiting near the elevator.",
          "trapTag": "Homophone Trap (Whose vs. Who's)",
          "explain": "Trap: Confuses 'Whose department' (possession) with 'Who's' (Who is), pointing out a person near the elevator.",
          "jaExplain": "罠: 所有を尋ねる Whose を同音の Who's（誰が〜しているか）と取り違え、エレベーター付近の人物を指す定番の音声トラップです。",
          "explainMarks": [
            [
              "Confuses 'Whose department' (possession) with 'Who's' (Who is)",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "所有を尋ねる Whose を同音の Who's（誰が〜しているか）と取り違え",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The overnight courier picked up three sealed parcels.",
          "trapTag": "Word Echo (courier)",
          "explain": "Trap: Echoes 'courier' to report a parcel pickup instead of naming which department approved the budget.",
          "jaExplain": "罠: courier を反復して荷物の集荷を報告するだけで、予算を承認した部署を答えていません。",
          "explainMarks": [
            [
              "Echoes 'courier' to report a parcel pickup",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "courier を反復して荷物の集荷を報告するだけで",
              "trap"
            ],
            [
              "予算を承認した部署を答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Finance signed off on it late yesterday afternoon.",
          "trapTag": "Key · Department + Paraphrase",
          "explain": "Correct: Identifies the approving department ('Finance') and paraphrases 'approved' naturally as 'signed off on it'.",
          "jaExplain": "正解: 承認した部署名(Finance)を挙げ、approved を signed off on it（承認した）と言い換えた自然な正解です。",
          "explainMarks": [
            [
              "Identifies the approving department ('Finance')",
              "answer"
            ],
            [
              "paraphrases 'approved' naturally as 'signed off on it'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "承認した部署名(Finance)を挙げ",
              "answer"
            ],
            [
              "approved を signed off on it（承認した）と言い換えた自然な正解です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q13",
      "part": 2,
      "family": "f04-p2-13-alt-brochure-paper-stock",
      "number": 13,
      "audioSrc": "audio/toeic/mock04/f04-p2-q13.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "US-M2",
      "promptText": "Should we print the client brochures in matte stock or glossy paper?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.alternative.direct-choice",
      "evidence": "Matte looks cleaner and reduces glare under spotlights.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab",
      "options": [
        {
          "key": "A",
          "text": "Yes, the downstairs printer is finally working again.",
          "trapTag": "Yes/No on A-or-B + Word Echo (print/printer)",
          "explain": "Trap: Answers an A-or-B choice with 'Yes' and echoes 'print' through 'printer' without choosing a paper finish.",
          "jaExplain": "罠: 選択疑問文に Yes で答え、print から printer を反復した誤答で、用紙の選択になっていません。",
          "explainMarks": [
            [
              "Answers an A-or-B choice with 'Yes' and echoes 'print' through 'printer'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択疑問文に Yes で答え",
              "trap"
            ],
            [
              "print から printer を反復した誤答で",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Ms. Campbell checked the warehouse stock before lunch.",
          "trapTag": "Double-Meaning Word (stock)",
          "explain": "Trap: Converts 'matte stock' (paper material) into 'warehouse stock' (inventory count).",
          "jaExplain": "罠: 印刷用紙を意味する stock を倉庫の在庫(warehouse stock)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Converts 'matte stock' (paper material) into 'warehouse stock' (inventory count)",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "印刷用紙を意味する stock を倉庫の在庫(warehouse stock)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Matte looks cleaner and reduces glare under spotlights.",
          "trapTag": "Key · Direct Choice + Reason",
          "explain": "Correct: Clearly selects the first option ('Matte') and supports the choice with a practical lighting reason.",
          "jaExplain": "正解: 1つ目の選択肢(Matte)を明確に選び、照明の下で反射を抑えられる実用的な理由を添えています。",
          "explainMarks": [
            [
              "Clearly selects the first option ('Matte')",
              "answer"
            ],
            [
              "supports the choice with a practical lighting reason",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "1つ目の選択肢(Matte)を明確に選び",
              "answer"
            ],
            [
              "照明の下で反射を抑えられる実用的な理由を添えています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q14",
      "part": 2,
      "family": "f04-p2-14-how-security-badges",
      "number": 14,
      "audioSrc": "audio/toeic/mock04/f04-p2-q14.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "UK-M2",
      "promptText": "How do temporary contractors obtain security badges for the research wing?",
      "promptCategory": "WH-Question (How - Method)",
      "jaPromptCategory": "WH疑問文 (How: 手順・方法)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.how-method.process",
      "evidence": "By registering with photo ID at the lobby.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-how-method",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch",
      "options": [
        {
          "key": "A",
          "text": "The research project lasted nearly fourteen months altogether.",
          "trapTag": "Word Echo (research) + WH-Mismatch",
          "explain": "Trap: Echoes 'research' and supplies a past duration ('How long') rather than the badge procedure.",
          "jaExplain": "罠: research を反復して過去の期間(How long)を述べており、入館証の取得手順を尋ねる How と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'research' and supplies a past duration ('How long')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "research を反復して過去の期間(How long)を述べており",
              "trap"
            ],
            [
              "入館証の取得手順を尋ねる How と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "By registering with photo ID at the lobby.",
          "trapTag": "Key · Direct Process ('By -ing')",
          "explain": "Correct: Directly answers 'How' by stating the exact registration procedure ('By registering with photo ID at the lobby').",
          "jaExplain": "正解: 方法を尋ねる How に対して、By -ing 構文で「ロビーで写真付き身分証を提示して登録する」という手順を直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'How' by stating the exact registration procedure",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "方法を尋ねる How に対して",
              "answer"
            ],
            [
              "「ロビーで写真付き身分証を提示して登録する」という手順を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, every wing of the building is air-conditioned.",
          "trapTag": "Yes/No on WH + Word Echo (wing)",
          "explain": "Trap: Uses 'Yes' on a 'How' question and echoes 'wing' to comment on building climate control.",
          "jaExplain": "罠: How 疑問文に Yes で答え、wing を反復して建物の空調設備の話へそらしています。",
          "explainMarks": [
            [
              "Uses 'Yes' on a 'How' question and echoes 'wing'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "How 疑問文に Yes で答え",
              "trap"
            ],
            [
              "wing を反復して建物の空調設備の話へそらしています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q15",
      "part": 2,
      "family": "f04-p2-15-why-board-meeting-moved",
      "number": 15,
      "audioSrc": "audio/toeic/mock04/f04-p2-q15.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-F2",
      "replyVoiceKey": "AU-M",
      "promptText": "Why was the afternoon board meeting moved to the fourth-floor lounge?",
      "promptCategory": "WH-Question (Why)",
      "jaPromptCategory": "WH疑問文 (Why: 理由)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.why.no-because",
      "evidence": "Technicians are installing new microphones in the boardroom.",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.wh-why",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Technicians are installing new microphones in the boardroom.",
          "trapTag": "Key · Reason Without 'Because'",
          "explain": "Correct: Explains why the meeting was relocated without saying 'because', since microphone installation makes the boardroom unavailable.",
          "jaExplain": "正解: because を使わずに「役員会議室で新しいマイクを設置中だから」と会場移動の理由を自然に説明しています。",
          "explainMarks": [
            [
              "Explains why the meeting was relocated without saying 'because'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "because を使わずに「役員会議室で新しいマイクを設置中だから」と会場移動の理由を自然に説明しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "All passengers may now board through Gate Twelve.",
          "trapTag": "Double-Meaning Word (board)",
          "explain": "Trap: Shifts 'board meeting' (executive committee) into the verb 'board' (getting onto an aircraft).",
          "jaExplain": "罠: 役員会(board meeting)の board を飛行機の搭乗(board)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'board meeting' (executive committee) into the verb 'board'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "役員会(board meeting)の board を飛行機の搭乗(board)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Right after lunch, around two thirty this afternoon.",
          "trapTag": "Word Echo (afternoon) + WH-Mismatch",
          "explain": "Trap: Echoes 'afternoon' and answers 'When' rather than explaining why the room changed.",
          "jaExplain": "罠: afternoon を反復して開始時刻(When)を答えており、理由を尋ねる Why と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'afternoon' and answers 'When'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "afternoon を反復して開始時刻(When)を答えており",
              "trap"
            ],
            [
              "理由を尋ねる Why と噛み合いません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q16",
      "part": 2,
      "family": "f04-p2-16-request-would-you-mind",
      "number": 16,
      "audioSrc": "audio/toeic/mock04/f04-p2-q16.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-F2",
      "replyVoiceKey": "CA-M",
      "promptText": "Would you mind reviewing the quarterly expense report before Mr. Abbott arrives?",
      "promptCategory": "Polite Request (Would you mind...?)",
      "jaPromptCategory": "丁寧な依頼 (Would you mind...?)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.request.would-you-mind-polarity",
      "evidence": "Not at all, just send me the spreadsheet.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "options": [
        {
          "key": "A",
          "text": "Yes, the monthly weather report predicts heavy rain.",
          "trapTag": "Polarity Trap + Word Echo (report)",
          "explain": "Trap: Uses 'Yes' and echoes 'report' with an unrelated weather forecast instead of responding to the review request.",
          "jaExplain": "罠: Would you mind への極性罠と report の反復で天気予報の話へそらしており、経費精算の確認依頼と無関係です。",
          "explainMarks": [
            [
              "echoes 'report' with an unrelated weather forecast",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Would you mind への極性罠と report の反復で天気予報の話へそらしており",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Not at all, just send me the spreadsheet.",
          "trapTag": "Key · Polarity Acceptance ('Not at all')",
          "explain": "Correct: 'Not at all' means 'I do not mind' (happy to accept the request), followed by asking for the spreadsheet file.",
          "jaExplain": "正解: Would you mind...?（気にしますか）に Not at all（全く構いません＝快諾）で答え、表計算ファイルを送るよう伝えています。",
          "explainMarks": [
            [
              "'Not at all' means 'I do not mind'",
              "answer"
            ],
            [
              "asking for the spreadsheet file",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Not at all（全く構いません＝快諾）で答え",
              "answer"
            ],
            [
              "表計算ファイルを送るよう伝えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The film earned glowing reviews over the weekend.",
          "trapTag": "Double-Meaning Word (review)",
          "explain": "Trap: Shifts the verb 'reviewing' (checking a report) into the noun 'reviews' (movie critiques).",
          "jaExplain": "罠: 確認作業の reviewing を映画批評(reviews)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the verb 'reviewing' (checking a report) into the noun 'reviews'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "確認作業の reviewing を映画批評(reviews)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q17",
      "part": 2,
      "family": "f04-p2-17-statement-air-conditioning",
      "number": 17,
      "audioSrc": "audio/toeic/mock04/f04-p2-q17.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M2",
      "replyVoiceKey": "AU-F",
      "promptText": "The air conditioning in the west conference room isn't cooling properly.",
      "promptCategory": "Declarative Statement (Problem Report)",
      "jaPromptCategory": "平叙文 (設備トラブルの報告)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.statement.problem-solution",
      "evidence": "I'll call facilities right away to check it.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "We conferred with the legal advisors on Monday.",
          "trapTag": "Similar Word (conference/conferred)",
          "explain": "Trap: Echoes 'conference' via the verb 'conferred' to mention a past legal meeting instead of addressing the broken cooling.",
          "jaExplain": "罠: conference に音の似た conferred（協議した）を響かせた類音トラップで、空調不調への対応になっていません。",
          "explainMarks": [
            [
              "Echoes 'conference' via the verb 'conferred'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "conference に音の似た conferred（協議した）を響かせた類音トラップで",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I'll call facilities right away to check it.",
          "trapTag": "Key · Practical Problem Resolution",
          "explain": "Correct: Responds directly to the air-conditioning malfunction by offering to contact the facilities team immediately.",
          "jaExplain": "正解: 冷房が効かないという設備トラブルの報告に対し、すぐ施設管理部へ連絡して点検してもらうと実務的に応じています。",
          "explainMarks": [
            [
              "Responds directly to the air-conditioning malfunction by offering to contact the facilities team",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "冷房が効かないという設備トラブルの報告に対し",
              "answer"
            ],
            [
              "すぐ施設管理部へ連絡して点検してもらうと実務的に応じています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The outdoor terrace gets a very pleasant breeze.",
          "trapTag": "Semantic Association (cooling -> breeze)",
          "explain": "Trap: Associates 'cooling' with an outdoor breeze without solving the conference room temperature issue.",
          "jaExplain": "罠: cooling から心地よいそよ風(breeze)を連想させるだけで、会議室の空調問題への返答になっていません。",
          "explainMarks": [
            [
              "Associates 'cooling' with an outdoor breeze",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "cooling から心地よいそよ風(breeze)を連想させるだけで",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q18",
      "part": 2,
      "family": "f04-p2-18-where-power-adapters-deferral",
      "number": 18,
      "audioSrc": "audio/toeic/mock04/f04-p2-q18.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-M2",
      "replyVoiceKey": "UK-F",
      "promptText": "Where are the spare power adapters for the conference room laptops?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": "Indirect Pattern #1: Deferral to Another Source",
      "jaIndirectPattern": "間接応答①: 別の担当者・窓口への案内",
      "skill": "part2.wh.where.indirect-deferral",
      "evidence": "You'd better ask the help desk on two.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "You'd better ask the help desk on two.",
          "trapTag": "Key · Indirect Deferral ('Ask X')",
          "explain": "Correct: Indirectly handles 'Where' by referring the speaker to the second-floor IT help desk that manages laptop accessories.",
          "jaExplain": "正解: 具体的な場所を答える代わりに、2階のヘルプデスクに尋ねるよう案内する定番の間接応答(Ask X)です。",
          "explainMarks": [
            [
              "referring the speaker to the second-floor IT help desk",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "2階のヘルプデスクに尋ねるよう案内する定番の間接応答(Ask X)です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Our software adapts easily to smaller tablet screens.",
          "trapTag": "Morphological Echo (adapters/adapts)",
          "explain": "Trap: Echoes 'adapters' with the verb 'adapts' to talk about software screen scaling instead of hardware storage.",
          "jaExplain": "罠: adapters と語源の同じ動詞 adapts を反復してソフトウェアの画面対応の話へそらしています。",
          "explainMarks": [
            [
              "Echoes 'adapters' with the verb 'adapts'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "adapters と語源の同じ動詞 adapts を反復してソフトウェアの画面対応の話へそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, there was a brief power outage yesterday.",
          "trapTag": "Yes/No on WH + Word Echo (power)",
          "explain": "Trap: Starts with 'Yes' on a 'Where' question and recycles 'power' to mention yesterday's outage.",
          "jaExplain": "罠: Where 疑問文に Yes で答え、power を反復して昨日の停電の話題にすり替えています。",
          "explainMarks": [
            [
              "Starts with 'Yes' on a 'Where' question and recycles 'power'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Where 疑問文に Yes で答え",
              "trap"
            ],
            [
              "power を反復して昨日の停電の話題にすり替えています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q19",
      "part": 2,
      "family": "f04-p2-19-suggestion-auditorium-booked",
      "number": 19,
      "audioSrc": "audio/toeic/mock04/f04-p2-q19.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-M2",
      "replyVoiceKey": "CA-F",
      "promptText": "Why don't we hold the orientation workshop in the main auditorium?",
      "promptCategory": "Suggestion (Why don't we...?)",
      "jaPromptCategory": "提案 (Why don't we...?)",
      "indirectPattern": "Indirect Pattern #2: Implied Refusal via Schedule Constraint",
      "jaIndirectPattern": "間接応答②: 制約・予約重複による間接的な断り",
      "skill": "part2.suggestion.indirect-constraint",
      "evidence": "It's booked for a staff rehearsal all morning.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.suggestion",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "options": [
        {
          "key": "A",
          "text": "Hold the elevator door for Ms. Bailey, please.",
          "trapTag": "Double-Meaning Word (hold)",
          "explain": "Trap: Converts 'hold' (host an event) into holding an elevator door open.",
          "jaExplain": "罠: 開催する意味の hold をエレベーターの扉を押さえておく意味にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Converts 'hold' (host an event) into holding an elevator door open",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "開催する意味の hold をエレベーターの扉を押さえておく意味にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Because the auditors finished reviewing the tax files.",
          "trapTag": "Near-Homophone (auditorium/auditors) + Literal Why Trap",
          "explain": "Trap: Mishears 'Why don't we' (suggestion) as a literal 'Why' question ('Because') and swaps 'auditorium' for 'auditors'.",
          "jaExplain": "罠: 提案の Why don't we を理由と誤解して Because で始め、auditorium に音が似た auditors（監査人）を仕込んだ二重トラップです。",
          "explainMarks": [
            [
              "Mishears 'Why don't we' (suggestion) as a literal 'Why' question",
              "trap"
            ],
            [
              "swaps 'auditorium' for 'auditors'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "提案の Why don't we を理由と誤解して Because で始め",
              "trap"
            ],
            [
              "auditorium に音が似た auditors（監査人）を仕込んだ二重トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "It's booked for a staff rehearsal all morning.",
          "trapTag": "Key · Implied Refusal via Conflict",
          "explain": "Correct: Politely declines the venue suggestion without saying 'No' by explaining that the auditorium is already reserved all morning.",
          "jaExplain": "正解: No と言わずに「午前中ずっとスタッフのリハーサルで予約が入っている」という制約を示して提案を丁寧に断っています。",
          "explainMarks": [
            [
              "Politely declines the venue suggestion without saying 'No'",
              "answer"
            ],
            [
              "the auditorium is already reserved all morning",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "No と言わずに「午前中ずっとスタッフのリハーサルで予約が入っている」という制約を示して提案を丁寧に断っています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q20",
      "part": 2,
      "family": "f04-p2-20-negative-glass-panels-delayed",
      "number": 20,
      "audioSrc": "audio/toeic/mock04/f04-p2-q20.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "US-F",
      "promptText": "Haven't the replacement glass panels for the lobby entrance arrived yet?",
      "promptCategory": "Negative Question (Haven't...?)",
      "jaPromptCategory": "否定疑問文 (Haven't...?)",
      "indirectPattern": "Indirect Pattern #3: Negative-Question Fact Polarity & Delay Reason",
      "jaIndirectPattern": "間接応答③: 否定疑問文の事実確認と遅延理由",
      "skill": "part2.negative.polarity-fact",
      "evidence": "No, the supplier pushed the delivery to Wednesday.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.negative-polarity",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "options": [
        {
          "key": "A",
          "text": "No, the supplier pushed the delivery to Wednesday.",
          "trapTag": "Key · Fact Polarity ('No' = Not Arrived)",
          "explain": "Correct: In English, 'No' on a negative question states the negative fact (they have NOT arrived yet) and gives the rescheduled delivery day.",
          "jaExplain": "正解: 英語の否定疑問文では未着という否定の事実に対して No を使い、「業者が水曜へ納品を延期した」と遅延理由を添えます。",
          "explainMarks": [
            [
              "'No' on a negative question states the negative fact",
              "answer"
            ],
            [
              "gives the rescheduled delivery day",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "未着という否定の事実に対して No を使い",
              "answer"
            ],
            [
              "「業者が水曜へ納品を延期した」と遅延理由を添えます",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The garden crew trimmed the tall grass outside.",
          "trapTag": "L1 Acoustic Trap (glass/grass)",
          "explain": "Trap: Exploits the L/R sound similarity between 'glass' and 'grass' to introduce outdoor yard work.",
          "jaExplain": "罠: glass と grass の L/R 類音を狙った定番の日本人L1聴解トラップで、庭の草刈りの話題にすり替えています。",
          "explainMarks": [
            [
              "Exploits the L/R sound similarity between 'glass' and 'grass'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "glass と grass の L/R 類音を狙った定番の日本人L1聴解トラップで",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, the entrance fee covers both museum galleries.",
          "trapTag": "Word Echo (entrance) + Polysemy",
          "explain": "Trap: Echoes 'entrance' by shifting from a lobby doorway to a museum admission ticket.",
          "jaExplain": "罠: ロビー入口の entrance を美術館の入館料(entrance fee)にすり替えた語句反復トラップです。",
          "explainMarks": [
            [
              "Echoes 'entrance' by shifting from a lobby doorway to a museum admission ticket",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "ロビー入口の entrance を美術館の入館料(entrance fee)にすり替えた語句反復トラップです",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q21",
      "part": 2,
      "family": "f04-p2-21-tag-sales-briefing-shifted",
      "number": 21,
      "audioSrc": "audio/toeic/mock04/f04-p2-q21.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "US-F2",
      "promptText": "The quarterly sales briefing is still in the Harbor Room, isn't it?",
      "promptCategory": "Tag Question (..., isn't it?)",
      "jaPromptCategory": "付加疑問文 (..., isn't it?)",
      "indirectPattern": "Indirect Pattern #4: Premise Correction Without 'No'",
      "jaIndirectPattern": "間接応答④: Noを使わない会場変更の訂正",
      "skill": "part2.tag.indirect-correction",
      "evidence": "Actually, they shifted it to the Oak Suite.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.tag-question",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Every winter coat is on sale through Sunday.",
          "trapTag": "Word Echo (sales/sale)",
          "explain": "Trap: Echoes 'sales' via retail 'on sale' discounts instead of confirming the briefing location.",
          "jaExplain": "罠: sales を特売セール(on sale)にすり替えた語句反復トラップで、説明会の場所確認と無関係です。",
          "explainMarks": [
            [
              "Echoes 'sales' via retail 'on sale' discounts",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "sales を特売セール(on sale)にすり替えた語句反復トラップで",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Actually, they shifted it to the Oak Suite.",
          "trapTag": "Key · Indirect Venue Correction",
          "explain": "Correct: Politely corrects the tag question's outdated room assumption without saying 'No', announcing the move to the Oak Suite.",
          "jaExplain": "正解: No を使わず Actually で始め、「実はオーク・スイートへ会場が移された」と最新の場所へ訂正する定番の間接応答です。",
          "explainMarks": [
            [
              "Politely corrects the tag question's outdated room assumption without saying 'No'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "No を使わず Actually で始め",
              "answer"
            ],
            [
              "「実はオーク・スイートへ会場が移された」と最新の場所へ訂正する定番の間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The cargo ship reached the harbor before dawn.",
          "trapTag": "Double-Meaning Word (Harbor/harbor)",
          "explain": "Trap: Turns the conference room name 'Harbor Room' into a literal seaport harbor.",
          "jaExplain": "罠: 会議室名の Harbor Room を本物の港(harbor)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Turns the conference room name 'Harbor Room' into a literal seaport harbor",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "会議室名の Harbor Room を本物の港(harbor)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q22",
      "part": 2,
      "family": "f04-p2-22-embedded-maintenance-contract",
      "number": 22,
      "audioSrc": "audio/toeic/mock04/f04-p2-q22.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-F2",
      "replyVoiceKey": "UK-M",
      "promptText": "Do you know if Mr. Carter accepted the revised maintenance contract?",
      "promptCategory": "Embedded Question (Do you know if...?)",
      "jaPromptCategory": "間接疑問文 (Do you know if...?)",
      "indirectPattern": "Indirect Pattern #5: Knowledge Gap / Pending Status",
      "jaIndirectPattern": "間接応答⑤: 未確定・返事待ちを伝える応答",
      "skill": "part2.embedded.indirect-pending",
      "evidence": "I haven't heard back from his assistant yet.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.embedded-indirect",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "We accept major credit cards at every counter.",
          "trapTag": "Word Echo (accepted/accept) + Meaning Shift",
          "explain": "Trap: Echoes 'accepted' in the present tense about retail payment methods rather than a signed contract.",
          "jaExplain": "罠: accepted を現在形の accept（カード対応）にすり替えており、契約承諾の有無と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'accepted' in the present tense about retail payment methods",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "accepted を現在形の accept（カード対応）にすり替えており",
              "trap"
            ],
            [
              "契約承諾の有無と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The repair crew arrived at eight this morning.",
          "trapTag": "Semantic Association (maintenance -> repair)",
          "explain": "Trap: Associates 'maintenance' with a repair crew's arrival time without addressing whether the contract was accepted.",
          "jaExplain": "罠: maintenance から修理班の到着時刻を連想させるだけで、契約の承諾状況に答えていません。",
          "explainMarks": [
            [
              "Associates 'maintenance' with a repair crew's arrival time",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "maintenance から修理班の到着時刻を連想させるだけで",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I haven't heard back from his assistant yet.",
          "trapTag": "Key · Knowledge Gap ('Haven't heard back')",
          "explain": "Correct: Indirectly answers 'Do you know if...' by explaining that no reply has arrived from Mr. Carter's assistant yet.",
          "jaExplain": "正解: Do you know if...? に対し「まだ彼のアシスタントから返事が来ていない」と未確認の状況を伝える定番の間接応答です。",
          "explainMarks": [
            [
              "explaining that no reply has arrived from Mr. Carter's assistant yet",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「まだ彼のアシスタントから返事が来ていない」と未確認の状況を伝える定番の間接応答です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q23",
      "part": 2,
      "family": "f04-p2-23-when-catalog-conditional",
      "number": 23,
      "audioSrc": "audio/toeic/mock04/f04-p2-q23.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "UK-M2",
      "promptText": "When can the design studio publish the updated store catalog online?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": "Indirect Pattern #6: Conditional Qualification",
      "jaIndirectPattern": "間接応答⑥: 条件達成を基準にした時期回答",
      "skill": "part2.wh.when.conditional",
      "evidence": "As soon as legal clears the pricing disclaimers.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "As soon as legal clears the pricing disclaimers.",
          "trapTag": "Key · Event-Anchored Timing ('As soon as')",
          "explain": "Correct: Answers 'When' using a conditional event milestone ('As soon as legal clears the pricing disclaimers') instead of a clock date.",
          "jaExplain": "正解: 日付の代わりに「法務部が価格注記を承認し次第(As soon as)」と条件達成時点を示す定番の間接的な When 応答です。",
          "explainMarks": [
            [
              "using a conditional event milestone ('As soon as legal clears the pricing disclaimers')",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「法務部が価格注記を承認し次第(As soon as)」と条件達成時点を示す定番の間接的な When 応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The bookstore carries several magazines on interior design.",
          "trapTag": "Word Echo (store / design)",
          "explain": "Trap: Combines echoes of 'store' and 'design' into an unrelated comment about bookstore magazines.",
          "jaExplain": "罠: store と design を反復して書店の雑誌の話題へそらしており、公開時期を答えていません。",
          "explainMarks": [
            [
              "Combines echoes of 'store' and 'design'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "store と design を反復して書店の雑誌の話題へそらしており",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "We ordered five hundred copies from the printer.",
          "trapTag": "WH-Mismatch (How many) + Tense Shift",
          "explain": "Trap: Reports a past print order quantity instead of answering when the online edition can go live.",
          "jaExplain": "罠: 印刷所への過去の発注部数(How many)を答えており、オンライン公開時期の質問と噛み合いません。",
          "explainMarks": [
            [
              "Reports a past print order quantity",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "印刷所への過去の発注部数(How many)を答えており",
              "trap"
            ],
            [
              "オンライン公開時期の質問と噛み合いません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q24",
      "part": 2,
      "family": "f04-p2-24-statement-printed-survey",
      "number": 24,
      "audioSrc": "audio/toeic/mock04/f04-p2-q24.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-F2",
      "replyVoiceKey": "AU-M",
      "promptText": "Dr. Adams needs a printed copy of the clinic's patient survey results.",
      "promptCategory": "Declarative Statement (Workplace Need)",
      "jaPromptCategory": "平叙文 (業務上の依頼・ニーズ共有)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.statement.helpful-action",
      "evidence": "I'll bring a set to her office shortly.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap",
      "options": [
        {
          "key": "A",
          "text": "Yes, the new coffee machine brews very quickly.",
          "trapTag": "L1 Acoustic Trap (copy/coffee)",
          "explain": "Trap: Plays on the phonetic similarity between 'copy' and 'coffee' in an unrelated break-room remark.",
          "jaExplain": "罠: copy と音の似た coffee にすり替えた定番の日本人L1聴解トラップで、調査結果の印刷とは無関係です。",
          "explainMarks": [
            [
              "the phonetic similarity between 'copy' and 'coffee'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "copy と音の似た coffee にすり替えた定番の日本人L1聴解トラップで",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I'll bring a set to her office shortly.",
          "trapTag": "Key · Practical Follow-Up Offer",
          "explain": "Correct: Responds helpfully to the statement of need by offering to deliver a printed set directly to Dr. Adams's office soon.",
          "jaExplain": "正解: 印刷版が必要だという共有に対し、「もうすぐ彼女のオフィスへ一部届けます」と自然な行動を申し出ています。",
          "explainMarks": [
            [
              "offering to deliver a printed set directly to Dr. Adams's office soon",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「もうすぐ彼女のオフィスへ一部届けます」と自然な行動を申し出ています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The land survey took almost three full days.",
          "trapTag": "Double-Meaning Word (survey)",
          "explain": "Trap: Shifts 'patient survey' (questionnaire) into 'land survey' (property measurement).",
          "jaExplain": "罠: 患者アンケート(patient survey)を土地測量(land survey)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'patient survey' (questionnaire) into 'land survey'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "患者アンケート(patient survey)を土地測量(land survey)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q25",
      "part": 2,
      "family": "f04-p2-25-alt-meeting-either-time",
      "number": 25,
      "audioSrc": "audio/toeic/mock04/f04-p2-q25.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "CA-F",
      "promptText": "Would you prefer to meet Clearview Systems on Tuesday morning or Wednesday afternoon?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": "Indirect Pattern #7: Flexible Choice ('Either works')",
      "jaIndirectPattern": "間接応答⑦: どちらも可を伝える柔軟な選択応答",
      "skill": "part2.alternative.either-works",
      "evidence": "Either time works since my calendar is open.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab",
      "options": [
        {
          "key": "A",
          "text": "Yes, the mountain view looked clear this morning.",
          "trapTag": "Yes/No on A-or-B + Word Echo (clear/view/morning)",
          "explain": "Trap: Replies 'Yes' to a choice question and echoes 'clear', 'view', and 'morning' from the prompt.",
          "jaExplain": "罠: 選択疑問文に Yes で答えつつ、Clearview の語句と morning を反復して山の眺めにそらしています。",
          "explainMarks": [
            [
              "Replies 'Yes' to a choice question and echoes 'clear', 'view', and 'morning'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "選択疑問文に Yes で答えつつ",
              "trap"
            ],
            [
              "Clearview の語句と morning を反復して山の眺めにそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "We met those engineers at last month's summit.",
          "trapTag": "Tense Mismatch (past met vs. upcoming meeting)",
          "explain": "Trap: Echoes 'meet' in the past tense ('met') about last month instead of choosing a slot next week.",
          "jaExplain": "罠: meet を過去形の met で反復して先月の話を述べており、今後の面談日程の選択になっていません。",
          "explainMarks": [
            [
              "Echoes 'meet' in the past tense ('met') about last month",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "meet を過去形の met で反復して先月の話を述べており",
              "trap"
            ],
            [
              "今後の面談日程の選択になっていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Either time works since my calendar is open.",
          "trapTag": "Key · Flexible Choice ('Either time')",
          "explain": "Correct: Validly answers an A-or-B question with 'Either time works', explaining that both offered slots fit the speaker's open schedule.",
          "jaExplain": "正解: A or B に対し「予定が空いているのでどちらの時間でも大丈夫」と Either で柔軟に答えるTOEIC定番の正解です。",
          "explainMarks": [
            [
              "Validly answers an A-or-B question with 'Either time works'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「予定が空いているのでどちらの時間でも大丈夫」と Either で柔軟に答えるTOEIC定番の正解です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q26",
      "part": 2,
      "family": "f04-p2-26-who-covering-reception-question",
      "number": 26,
      "audioSrc": "audio/toeic/mock04/f04-p2-q26.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "US-M2",
      "promptText": "Who is covering the reception desk while the front-office clerk takes lunch?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": "Indirect Pattern #8: Answering a Question with a Question",
      "jaIndirectPattern": "間接応答⑧: 質問に質問で返す900+間接応答",
      "skill": "part2.wh.who.question-with-question",
      "evidence": "Isn't the administrative intern free until one thirty?",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Isn't the administrative intern free until one thirty?",
          "trapTag": "Key · Question-with-a-Question Suggestion",
          "explain": "Correct: Answers 'Who' indirectly with a confirming question that nominates the administrative intern as the lunch-hour backup.",
          "jaExplain": "正解: 質問に対して「事務インターンは1時半まで空いていませんでしたか？」と質問で返し、代役候補を提案する900+定番の間接応答です。",
          "explainMarks": [
            [
              "Answers 'Who' indirectly with a confirming question that nominates the administrative intern",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「事務インターンは1時半まで空いていませんでしたか？」と質問で返し",
              "answer"
            ],
            [
              "代役候補を提案する900+定番の間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The binder has a sturdy plastic front cover.",
          "trapTag": "Double-Meaning Word (cover / front)",
          "explain": "Trap: Converts 'covering' (filling in at a desk) and 'front-office' into a binder's 'front cover'.",
          "jaExplain": "罠: 代理勤務を意味する covering と front を、バインダーの表紙(front cover)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Converts 'covering' (filling in at a desk) and 'front-office' into a binder's 'front cover'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "代理勤務を意味する covering と front を",
              "trap"
            ],
            [
              "バインダーの表紙(front cover)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "At the sandwich shop right across the street.",
          "trapTag": "Semantic Association (lunch -> shop) + WH-Mismatch",
          "explain": "Trap: Associates 'lunch' with a nearby sandwich shop ('Where') instead of naming who will cover reception.",
          "jaExplain": "罠: lunch から通りの向かいのサンドイッチ店(Where)を連想させるだけで、受付の代役を答えていません。",
          "explainMarks": [
            [
              "Associates 'lunch' with a nearby sandwich shop ('Where')",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "通りの向かいのサンドイッチ店(Where)を連想させるだけで",
              "trap"
            ],
            [
              "受付の代役を答えていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q27",
      "part": 2,
      "family": "f04-p2-27-elliptical-got-a-minute",
      "number": 27,
      "audioSrc": "audio/toeic/mock04/f04-p2-q27.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-M",
      "replyVoiceKey": "US-F",
      "promptText": "Got a minute to look over Ms. Bennett's revised marketing proposal?",
      "promptCategory": "Elliptical Casual Question (Got a minute...?)",
      "jaPromptCategory": "省略形の口語疑問文 (Got a minute...?)",
      "indirectPattern": "Indirect Pattern #9: Polite Deferral via Current Commitment",
      "jaIndirectPattern": "間接応答⑨: 直前の予定を理由にした丁寧な断り",
      "skill": "part2.elliptical.implied-refusal",
      "evidence": "I'm heading into a client call right now.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.elliptical-casual-opener",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend",
      "options": [
        {
          "key": "A",
          "text": "I recorded the meeting minutes in a folder.",
          "trapTag": "Double-Meaning Word (minute / minutes)",
          "explain": "Trap: Shifts 'a minute' (a brief moment of time) into 'meeting minutes' (written meeting notes).",
          "jaExplain": "罠: 「ちょっと時間があるか」の minute を議事録(minutes)にすり替えた定番の多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'a minute' (a brief moment of time) into 'meeting minutes'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "minute を議事録(minutes)にすり替えた定番の多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I'm heading into a client call right now.",
          "trapTag": "Key · Implied Refusal via Schedule",
          "explain": "Correct: Politely signals unavailability without saying 'No' by stating an immediate client call conflict.",
          "jaExplain": "正解: No と言わずに「ちょうど今クライアントとの電話会議に入るところだ」と伝えて、すぐには確認できないことを丁寧に示しています。",
          "explainMarks": [
            [
              "Politely signals unavailability without saying 'No'",
              "answer"
            ],
            [
              "stating an immediate client call conflict",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「ちょうど今クライアントとの電話会議に入るところだ」と伝えて",
              "answer"
            ],
            [
              "すぐには確認できないことを丁寧に示しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The farmers' market stays open until eight nightly.",
          "trapTag": "Word Echo (marketing/market)",
          "explain": "Trap: Pulls 'market' out of 'marketing' to report local evening shopping hours.",
          "jaExplain": "罠: marketing に含まれる market をファーマーズマーケットの営業時間にすり替えた語句反復トラップです。",
          "explainMarks": [
            [
              "Pulls 'market' out of 'marketing'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "marketing に含まれる market をファーマーズマーケットの営業時間にすり替えた語句反復トラップです",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q28",
      "part": 2,
      "family": "f04-p2-28-statement-shuttle-delayed",
      "number": 28,
      "audioSrc": "audio/toeic/mock04/f04-p2-q28.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-M2",
      "replyVoiceKey": "UK-F2",
      "promptText": "The airport shuttle bus has been running fifteen minutes behind schedule all week.",
      "promptCategory": "Declarative Statement (Complaint / Observation)",
      "jaPromptCategory": "平叙文 (遅延状況の共有・不満)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.statement.personal-reaction",
      "evidence": "That's why I started taking the subway instead.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "She ran five laps around the outdoor track.",
          "trapTag": "Double-Meaning Word (running/ran)",
          "explain": "Trap: Shifts 'running behind schedule' (transit operation) into jogging laps around an athletic track.",
          "jaExplain": "罠: バスの運行を表す running をトラックでのランニング(ran)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'running behind schedule' (transit operation) into jogging laps",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "バスの運行を表す running をトラックでのランニング(ran)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "No, the weekly budget report is already finished.",
          "trapTag": "Word Echo (week/weekly) + Non-Sequitur",
          "explain": "Trap: Echoes 'week' via 'weekly' and opens with an illogical 'No' about an unrelated budget report.",
          "jaExplain": "罠: week を weekly で反復して予算報告書の話にすり替えており、シャトルバスの遅延と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'week' via 'weekly' and opens with an illogical 'No'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "week を weekly で反復して予算報告書の話にすり替えており",
              "trap"
            ],
            [
              "シャトルバスの遅延と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "That's why I started taking the subway instead.",
          "trapTag": "Key · Natural Reaction + Alternative",
          "explain": "Correct: Connects directly to the chronic shuttle delay by sharing that the speaker switched to taking the subway instead.",
          "jaExplain": "正解: シャトルバスが今週ずっと遅れているという発言を受け、「だから代わりに地下鉄を使うようにした」と自然に共感・応答しています。",
          "explainMarks": [
            [
              "Connects directly to the chronic shuttle delay",
              "answer"
            ],
            [
              "switched to taking the subway instead",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「だから代わりに地下鉄を使うようにした」と自然に共感・応答しています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q29",
      "part": 2,
      "family": "f04-p2-29-why-shipping-claim-premise-correction",
      "number": 29,
      "audioSrc": "audio/toeic/mock04/f04-p2-q29.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "CA-M",
      "promptText": "Why hasn't Mr. Cho submitted the shipping claim for the damaged monitors?",
      "promptCategory": "WH-Question (Why - Negative)",
      "jaPromptCategory": "WH疑問文 (Why: 否定疑問の前提訂正)",
      "indirectPattern": "Indirect Pattern #10: Premise Correction (Already Completed)",
      "jaIndirectPattern": "間接応答⑩: 前提を覆す訂正応答（すでに手続き済み）",
      "skill": "part2.wh.why.premise-correction",
      "evidence": "He filed it online before leaving yesterday evening.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-why",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend",
      "options": [
        {
          "key": "A",
          "text": "The warehouse ships fragile electronics in foam cartons.",
          "trapTag": "Word Echo (shipping/ships)",
          "explain": "Trap: Echoes 'shipping' as a general packing policy instead of explaining the status of the damage claim.",
          "jaExplain": "罠: shipping を動詞 ships で反復して梱包方針を述べているだけで、申請書の提出状況に答えていません。",
          "explainMarks": [
            [
              "Echoes 'shipping' as a general packing policy",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "shipping を動詞 ships で反復して梱包方針を述べているだけで",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Several guests complained loudly about the lobby noise.",
          "trapTag": "Japanese False-Friend Trap (claim != complaint)",
          "explain": "Trap: Targets the Japanese false friend 'claim' (compensation filing, NOT customer complaint) by talking about noisy hotel guests.",
          "jaExplain": "罠: 日本語のカタカナ「クレーム（苦情）」に引きずられる偽友トラップです。英語の shipping claim は配送事故の補償申請を指します。",
          "explainMarks": [
            [
              "Japanese false friend 'claim' (compensation filing, NOT customer complaint)",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "日本語のカタカナ「クレーム（苦情）」に引きずられる偽友トラップです",
              "trap"
            ],
            [
              "英語の shipping claim は配送事故の補償申請を指します",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "He filed it online before leaving yesterday evening.",
          "trapTag": "Key · 900+ Premise Correction",
          "explain": "Correct: Rejects the question's false assumption ('hasn't submitted') by stating he already filed the claim online yesterday evening.",
          "jaExplain": "正解: 「まだ提出していない」という質問の前提そのものを覆し、「昨日の夕方に退社前にオンラインで提出済みだ」と訂正する900+定番の正解です。",
          "explainMarks": [
            [
              "Rejects the question's false assumption ('hasn't submitted')",
              "answer"
            ],
            [
              "already filed the claim online yesterday evening",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "「まだ提出していない」という質問の前提そのものを覆し",
              "answer"
            ],
            [
              "「昨日の夕方に退社前にオンラインで提出済みだ」と訂正する900+定番の正解です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q30",
      "part": 2,
      "family": "f04-p2-30-request-reserve-bistro-table",
      "number": 30,
      "audioSrc": "audio/toeic/mock04/f04-p2-q30.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F2",
      "replyVoiceKey": "UK-M",
      "promptText": "Could you reserve a table for six at the bistro near the station?",
      "promptCategory": "Polite Request (Could you...?)",
      "jaPromptCategory": "依頼 (Could you...?)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.request.accept-clarify",
      "evidence": "Sure, what time should I book it for?",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Sure, what time should I book it for?",
          "trapTag": "Key · Acceptance + Needed Detail",
          "explain": "Correct: Accepts the reservation request with 'Sure' and naturally asks the missing booking time using the paraphrase 'book'.",
          "jaExplain": "正解: Sure で依頼を快諾したうえで、reserve を book に言い換えつつ予約に必要な時刻を確認しています。",
          "explainMarks": [
            [
              "Accepts the reservation request with 'Sure'",
              "answer"
            ],
            [
              "asks the missing booking time using the paraphrase 'book'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Sure で依頼を快諾したうえで",
              "answer"
            ],
            [
              "予約に必要な時刻を確認しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The committee decided to table the budget proposal.",
          "trapTag": "Double-Meaning Word (table: seat vs. postpone)",
          "explain": "Trap: Shifts the noun 'table' (restaurant seating) into the business verb 'table' (postpone or submit a motion).",
          "jaExplain": "罠: 飲食店の席(table)を、会議で議題を棚上げ・上程する動詞の table にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the noun 'table' (restaurant seating) into the business verb 'table'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "飲食店の席(table)を",
              "trap"
            ],
            [
              "動詞の table にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The express train departs from Platform Six soon.",
          "trapTag": "Word Echo (six) + Semantic Drift (station -> train)",
          "explain": "Trap: Echoes 'six' and drifts from 'near the station' into a train departure announcement.",
          "jaExplain": "罠: six と station から6番線発の特急列車へ連想させた誤答で、レストラン予約の依頼に答えていません。",
          "explainMarks": [
            [
              "Echoes 'six' and drifts from 'near the station' into a train departure",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "six と station から6番線発の特急列車へ連想させた誤答で",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f04-q31",
      "part": 2,
      "family": "f04-p2-31-statement-showroom-opens-early",
      "number": 31,
      "audioSrc": "audio/toeic/mock04/f04-p2-q31.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "AU-M2",
      "promptText": "Ms. Bryant just announced that the new flagship showroom opens two weeks early.",
      "promptCategory": "Declarative Statement (Schedule News)",
      "jaPromptCategory": "平叙文 (日程前倒しの知らせ)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.statement.news-implication",
      "evidence": "Then we'd better speed up the display setup.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "Yes, the weather forecast looks sunny this week.",
          "trapTag": "Word Echo (weeks/week) + Non-Sequitur",
          "explain": "Trap: Echoes 'weeks' via 'this week' with an irrelevant weather comment and misplaced 'Yes'.",
          "jaExplain": "罠: weeks を this week で反復して天気予報の話をしているだけで、ショールーム開店前倒しの報告と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'weeks' via 'this week' with an irrelevant weather comment",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "weeks を this week で反復して天気予報の話をしているだけで",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Then we'd better speed up the display setup.",
          "trapTag": "Key · Practical Consequence",
          "explain": "Correct: Responds logically to the earlier opening date by noting that the team must accelerate the showroom display setup.",
          "jaExplain": "正解: 開店が2週間早まったという知らせを受け、「それなら展示の設営を急いだほうがよい」と実務的な次の対応を述べています。",
          "explainMarks": [
            [
              "Responds logically to the earlier opening date",
              "answer"
            ],
            [
              "accelerate the showroom display setup",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "開店が2週間早まったという知らせを受け",
              "answer"
            ],
            [
              "「それなら展示の設営を急いだほうがよい」と実務的な次の対応を述べています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "I really enjoyed the live show last Friday.",
          "trapTag": "Word Echo (showroom/show)",
          "explain": "Trap: Extracts 'show' from 'showroom' to talk about attending an unrelated live performance last week.",
          "jaExplain": "罠: showroom に含まれる show を先週のライブ公演にすり替えた語句反復トラップです。",
          "explainMarks": [
            [
              "Extracts 'show' from 'showroom' to talk about attending an unrelated live performance",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "showroom に含まれる show を先週のライブ公演にすり替えた語句反復トラップです",
              "trap"
            ]
          ]
        }
      ]
    }
  ],
  "part3": [
    {
      "id": "f04-p3-01",
      "family": "f04-p3-01-dental-clinic-reschedule",
      "part": 3,
      "range": [
        32,
        34
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-01.mp3",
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
          "text": "Good morning, Oakridge Dental Practice. How may I help you today?"
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Hello, this is Peter Dalton. I have a routine cleaning with Dr. Kenji Hayashi next Tuesday at nine, but my flight from Bristol was pushed back. Could I move to Tuesday afternoon instead?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Let me check. Dr. Hayashi is actually booked at a regional dental workshop all Tuesday afternoon, though he has a ten-thirty slot open on Thursday morning."
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Thursday at ten-thirty works nicely for me. Will I need to bring my updated insurance card?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Yes, please bring it along. I will also email you a digital intake form so you can update your address before arriving."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-lookahead-speakers",
      "questions": [
        {
          "id": "f04-q32",
          "family": "f04-q32-dental-call-purpose",
          "number": 32,
          "evidenceTurn": 1,
          "prompt": "Why is the man calling Oakridge Dental Practice?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Could I move to Tuesday afternoon instead?",
          "skill": "part3.purpose.reschedule",
          "skillTag": "Main Purpose",
          "jaSkillTag": "電話の主旨",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To request copies of his recent dental records",
              "explain": "Wrong: The man never asks for past records; he is calling about his upcoming cleaning.",
              "jaExplain": "誤り: 過去の診療記録の写しではなく、次回のクリーニング予約の変更が用件です。",
              "explainMarks": [
                [
                  "never asks for past records",
                  "trap"
                ],
                [
                  "upcoming cleaning",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去の診療記録の写しではなく",
                  "trap"
                ],
                [
                  "次回のクリーニング予約の変更",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To reschedule an appointment for a routine cleaning",
              "explain": "Correct: He asks to move his Tuesday morning cleaning because his return flight was delayed.",
              "jaExplain": "正解: 飛行機の遅延に伴い、火曜朝の定期クリーニング予約を変更したいと伝えています。",
              "explainMarks": [
                [
                  "move his Tuesday morning cleaning",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定期クリーニング予約を変更したい",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To verify whether his new insurance plan is accepted",
              "explain": "Trap: Echoes his later question about bringing an insurance card, not his reason for calling.",
              "jaExplain": "罠: 保険証の持参確認は会話終盤の質問であり、電話をかけた主目的ではありません。",
              "explainMarks": [
                [
                  "later question about bringing an insurance card",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会話終盤の質問",
                  "trap"
                ],
                [
                  "電話をかけた主目的ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To register as a brand-new clinic patient",
              "explain": "Wrong: He already has an existing appointment scheduled with Dr. Hayashi next Tuesday.",
              "jaExplain": "誤り: すでに林医師の予約が入っている既存患者であり、新規登録ではありません。",
              "explainMarks": [
                [
                  "already has an existing appointment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "既存患者",
                  "cue"
                ],
                [
                  "新規登録ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q33",
          "family": "f04-q33-dentist-unavailable-reason",
          "number": 33,
          "evidenceTurn": 2,
          "prompt": "Why is Dr. Hayashi unavailable on Tuesday afternoon?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Dr. Hayashi is actually booked at a regional dental workshop all Tuesday afternoon",
          "skill": "part3.problem.constraint",
          "skillTag": "Scheduling Constraint",
          "jaSkillTag": "予定上の制約",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "He is flying back from a conference in Bristol.",
              "explain": "Trap: Mixes up the speakers; Mr. Dalton is the one returning on a delayed flight from Bristol.",
              "jaExplain": "罠: ブリストルからのフライト遅延は患者ダルトン氏の事情であり、林医師の予定ではありません。",
              "explainMarks": [
                [
                  "Mr. Dalton is the one returning",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "患者ダルトン氏の事情",
                  "trap"
                ],
                [
                  "林医師の予定ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "He is performing an emergency dental surgery.",
              "explain": "Wrong: No emergency procedure is mentioned; he is attending an off-site professional event.",
              "jaExplain": "誤り: 緊急手術への言及はなく、地域の歯科ワークショップに出席する予定です。",
              "explainMarks": [
                [
                  "No emergency procedure is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "緊急手術への言及はなく",
                  "trap"
                ],
                [
                  "地域の歯科ワークショップに出席",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "He is installing new imaging equipment at the clinic.",
              "explain": "Wrong: Equipment upgrades are never discussed during the phone call.",
              "jaExplain": "誤り: 院内の機器設置については会話内で一切触れられていません。",
              "explainMarks": [
                [
                  "Equipment upgrades are never discussed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一切触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "He is attending a regional professional workshop.",
              "explain": "Correct: Directly paraphrases that Dr. Hayashi is booked at a regional dental workshop all afternoon.",
              "jaExplain": "正解: 火曜午後は地域の歯科ワークショップに参加する予定であるという説明の言い換えです。",
              "explainMarks": [
                [
                  "booked at a regional dental workshop",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地域の歯科ワークショップに参加する予定",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q34",
          "family": "f04-q34-receptionist-next-action",
          "number": 34,
          "evidenceTurn": 4,
          "prompt": "What does the woman say she will send the man?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I will also email you a digital intake form so you can update your address",
          "skill": "part3.action.speaker-attribution",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "An electronic form for updating contact details",
              "explain": "Correct: Paraphrases 'email you a digital intake form so you can update your address'.",
              "jaExplain": "正解: 住所更新用のデジタル問診票をメール送付するという発言を正確に言い換えています。",
              "explainMarks": [
                [
                  "email you a digital intake form",
                  "answer"
                ],
                [
                  "update your address",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "住所更新用のデジタル問診票をメール送付する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A printed brochure outlining clinic cleaning fees",
              "explain": "Wrong: Fees and brochures are never mentioned; she is sending a digital intake form.",
              "jaExplain": "誤り: 料金表やパンフレットではなく、電子問診票をメールで送ると述べています。",
              "explainMarks": [
                [
                  "Fees and brochures are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "料金表やパンフレットではなく",
                  "trap"
                ],
                [
                  "電子問診票をメールで送る",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A text alert confirming his Thursday flight time",
              "explain": "Trap: Connects 'Thursday' with his earlier 'flight', which is unrelated to the clinic's email.",
              "jaExplain": "罠: 木曜と飛行機の語句を誤って結び付けており、送るのは問診票のメールです。",
              "explainMarks": [
                [
                  "Connects 'Thursday' with his earlier 'flight'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木曜と飛行機の語句を誤って結び付けており",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A replacement card for his dental insurance plan",
              "explain": "Trap: Echoes 'insurance card', which the man himself needs to bring to the clinic.",
              "jaExplain": "罠: 保険証はクリニックが送るものではなく、男性本人が来院時に持参するものです。",
              "explainMarks": [
                [
                  "man himself needs to bring",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "男性本人が来院時に持参するもの",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-02",
      "family": "f04-p3-02-bicycle-shop-tuneup",
      "part": 3,
      "range": [
        35,
        37
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-02.mp3",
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
          "text": "Welcome to Spoke and Rim Cycleworks. What brings your commuter bike in today?"
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Hi, I am Rachel Edwards. The rear brake pads squeak whenever it rains, and the chain keeps slipping when I shift onto hills."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Sounds like worn pads and a stretched cassette. Normally I could finish a full tune-up by five today, except our parts van just got delayed on the highway, so the replacement cassette will not arrive until tomorrow morning."
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "That is fine, I can take the bus tomorrow. When should I come by to collect it?"
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Plan for two o'clock tomorrow afternoon. I will text you once it passes a test ride."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-paraphrase-traps",
      "questions": [
        {
          "id": "f04-q35",
          "family": "f04-q35-bicycle-shop-location",
          "number": 35,
          "evidenceTurn": 0,
          "prompt": "Where most likely are the speakers?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Welcome to Spoke and Rim Cycleworks. What brings your commuter bike in today?",
          "skill": "part3.location.inference",
          "skillTag": "Setting & Location",
          "jaSkillTag": "会話の場所",
          "patternId": "p3.speaker-role-location",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "At a municipal bus depot",
              "explain": "Trap: Echoes 'bus', which the woman merely plans to ride tomorrow while her bike is in the shop.",
              "jaExplain": "罠: バスは女性が明日代わりに利用する移動手段に過ぎず、会話の場所ではありません。",
              "explainMarks": [
                [
                  "woman merely plans to ride tomorrow",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "明日代わりに利用する移動手段",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At a highway delivery warehouse",
              "explain": "Trap: Echoes 'parts van' and 'highway', which explain why a spare part is late.",
              "jaExplain": "罠: 高速道路の配送バンは部品到着が遅れる理由であり、会話の現場ではありません。",
              "explainMarks": [
                [
                  "explain why a spare part is late",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部品到着が遅れる理由",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At a bicycle repair shop",
              "explain": "Correct: 'Spoke and Rim Cycleworks', 'commuter bike', 'brake pads', and 'full tune-up' clearly identify a bike shop.",
              "jaExplain": "正解: 店名やブレーキパッド・整備の話題から自転車修理店であることが明確です。",
              "explainMarks": [
                [
                  "Spoke and Rim Cycleworks",
                  "answer"
                ],
                [
                  "full tune-up",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自転車修理店であることが明確です",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "At an outdoor cycling race",
              "explain": "Wrong: Ms. Edwards is dropping off her daily commuter bike for maintenance, not racing.",
              "jaExplain": "誤り: 通勤用自転車の修理依頼であり、レース会場でのやり取りではありません。",
              "explainMarks": [
                [
                  "dropping off her daily commuter bike for maintenance",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通勤用自転車の修理依頼",
                  "cue"
                ],
                [
                  "レース会場でのやり取りではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q36",
          "family": "f04-q36-bike-issue-detail",
          "number": 36,
          "evidenceTurn": 1,
          "prompt": "What problem does Ms. Edwards report?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "the chain keeps slipping when I shift onto hills",
          "skill": "part3.detail.cause-paraphrase",
          "skillTag": "Paraphrased Detail",
          "jaSkillTag": "詳細の言い換え",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Her gears fail to hold steady on inclines.",
              "explain": "Correct: Paraphrases 'the chain keeps slipping when I shift onto hills'.",
              "jaExplain": "正解: 坂道で変速するとチェーンが滑るという不具合を的確に言い換えています。",
              "explainMarks": [
                [
                  "chain keeps slipping when I shift onto hills",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "坂道で変速するとチェーンが滑る",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Her front tire keeps losing air in traffic.",
              "explain": "Wrong: She mentions squeaky rear brakes and a slipping chain, not a leaking front tire.",
              "jaExplain": "誤り: 前輪のパンクではなく、後輪ブレーキの音とチェーンの滑りを訴えています。",
              "explainMarks": [
                [
                  "not a leaking front tire",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "前輪のパンクではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Her handlebars become loose in wet weather.",
              "explain": "Trap: Borrows 'when it rains' (wet weather) but attaches it to handlebars instead of rear brake pads.",
              "jaExplain": "罠: 雨の日の症状はハンドルではなく後輪ブレーキパッドのきしみ音です。",
              "explainMarks": [
                [
                  "attaches it to handlebars instead of rear brake pads",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ハンドルではなく後輪ブレーキパッド",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Her rear headlight stops glowing after dark.",
              "explain": "Wrong: Lighting issues are never brought up; she only mentions brakes and shifting.",
              "jaExplain": "誤り: ライトの故障については会話中で一切言及されていません。",
              "explainMarks": [
                [
                  "Lighting issues are never brought up",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ライトの故障については",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q37",
          "family": "f04-q37-bike-pickup-revision",
          "number": 37,
          "evidenceTurn": 4,
          "prompt": "When will the bicycle most likely be ready for pickup?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Plan for two o'clock tomorrow afternoon.",
          "skill": "part3.detail.midtalk-revision",
          "skillTag": "Mid-Talk Revision",
          "jaSkillTag": "時間の上書き変更",
          "patternId": "p3.midtalk-revision",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "By five o'clock this evening",
              "explain": "Trap: Five today is his normal turnaround, explicitly ruled out by the delayed parts van.",
              "jaExplain": "罠: 本日5時は通常時の仕上がり目安であり、部品遅延のため今回は間に合いません。",
              "explainMarks": [
                [
                  "normal turnaround, explicitly ruled out",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通常時の仕上がり目安",
                  "trap"
                ],
                [
                  "今回は間に合いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At two o'clock tomorrow afternoon",
              "explain": "Correct: After explaining the parts delay, the mechanic sets pickup for 2:00 P.M. tomorrow.",
              "jaExplain": "正解: 部品到着の遅れを踏まえ、明日午後2時の引き取りを案内しています。",
              "explainMarks": [
                [
                  "sets pickup for 2:00 P.M. tomorrow",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "明日午後2時の引き取り",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "First thing tomorrow morning",
              "explain": "Trap: Tomorrow morning is when the replacement cassette arrives at the shop, not when the repair finishes.",
              "jaExplain": "罠: 明日の朝は交換部品が店に届く時間であり、修理完了時刻ではありません。",
              "explainMarks": [
                [
                  "when the replacement cassette arrives",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換部品が店に届く時間",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Before the weekend race begins",
              "explain": "Wrong: No weekend race or weekend pickup deadline is mentioned.",
              "jaExplain": "誤り: 週末のレースや週末の引き渡し期限は会話に出てきません。",
              "explainMarks": [
                [
                  "No weekend race",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会話に出てきません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-03",
      "family": "f04-p3-03-hotel-banquet-linens",
      "part": 3,
      "range": [
        38,
        40
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-03.mp3",
      "leadIn": "Questions 38 through 40 refer to the following conversation.",
      "accents": [
        "UK",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Thanks for coming up to the ballroom, Greg. Ms. Nadine Foster just updated the guest count for Saturday's charity dinner here at the Bayside Regent Hotel, adding forty extra seats."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Forty more guests means five additional round tables. That will fit near the terrace doors, though we should check our linen count."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Do we have enough ivory floor-length cloths in-house, or should I place a rush order with Alder Linen Rentals?"
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Our storage closet is already down to two spare tablecloths."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Got it. I will phone Alder right away to reserve five extra sets before their afternoon cutoff, and then revise the kitchen headcount."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q38",
          "family": "f04-q38-banquet-guest-increase",
          "number": 38,
          "evidenceTurn": 0,
          "prompt": "What change did Ms. Foster make to Saturday's event?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "updated the guest count for Saturday's charity dinner here at the Bayside Regent Hotel, adding forty extra seats",
          "skill": "part3.detail.paraphrase",
          "skillTag": "Paraphrased Detail",
          "jaSkillTag": "詳細の言い換え",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "She moved the reception outdoors onto the terrace.",
              "explain": "Trap: Echoes 'terrace doors', which is merely where the extra tables will be placed inside the ballroom.",
              "jaExplain": "罠: テラス扉付近は追加テーブルを置く位置であり、会場を屋外へ移したわけではありません。",
              "explainMarks": [
                [
                  "where the extra tables will be placed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加テーブルを置く位置",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She switched the ballroom linens to a darker shade.",
              "explain": "Wrong: They still plan to use ivory floor-length cloths; the color did not change.",
              "jaExplain": "誤り: テーブルクロスの色変更ではなく、アイボリーの枚数不足が話題になっています。",
              "explainMarks": [
                [
                  "color did not change",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "色変更ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She postponed the charity dinner until next month.",
              "explain": "Wrong: The event is still taking place this Saturday as originally planned.",
              "jaExplain": "誤り: チャリティー夕食会は予定通り今週土曜日に開催されます。",
              "explainMarks": [
                [
                  "still taking place this Saturday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予定通り今週土曜日に開催",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She expanded the total number of dinner attendees.",
              "explain": "Correct: Paraphrases 'updated the guest count... adding forty extra seats'.",
              "jaExplain": "正解: 招待客数を更新して40席追加したという変更内容の正確な言い換えです。",
              "explainMarks": [
                [
                  "adding forty extra seats",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "40席追加したという変更内容",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q39",
          "family": "f04-q39-banquet-linens-intention",
          "number": 39,
          "evidenceTurn": 3,
          "prompt": "What does the man imply when he says, \"Our storage closet is already down to two spare tablecloths\"?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Our storage closet is already down to two spare tablecloths.",
          "skill": "part3.intention.implied-quote",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p3.implied-intention-quote",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The hotel storage room needs better shelf organization.",
              "explain": "Trap: Takes 'storage closet' literally rather than recognizing the shortage of five required cloths.",
              "jaExplain": "罠: 倉庫の整理整頓の話ではなく、5枚必要なのに予備が2枚しかないという不足の示唆です。",
              "explainMarks": [
                [
                  "Takes 'storage closet' literally",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "倉庫の整理整頓の話ではなく",
                  "trap"
                ],
                [
                  "不足の示唆",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Only two extra round tables can fit near the doors.",
              "explain": "Trap: Confuses the two spare tablecloths in storage with the five tables required for 40 guests.",
              "jaExplain": "罠: 2枚は予備クロスの数であり、追加が必要なテーブルは5卓です。",
              "explainMarks": [
                [
                  "Confuses the two spare tablecloths",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2枚は予備クロスの数",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The woman should rent extra linens from the supplier.",
              "explain": "Correct: Because five new tables require more than two spare cloths, he indirectly tells her to order from Alder Linen Rentals.",
              "jaExplain": "正解: 5卓分に対し在庫が2枚しかないため、外部業者アルダー社へ追加手配すべきだと間接的に答えています。",
              "explainMarks": [
                [
                  "indirectly tells her to order from Alder Linen Rentals",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "外部業者アルダー社へ追加手配すべきだと間接的に答えています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The laundry crew misplaced several ivory table covers.",
              "explain": "Wrong: He does not blame the laundry team; inventory is simply too low for five extra tables.",
              "jaExplain": "誤り: 洗濯担当の紛失ではなく、追加人数分の予備在庫が足りないことを伝えています。",
              "explainMarks": [
                [
                  "does not blame the laundry team",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "紛失ではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q40",
          "family": "f04-q40-banquet-woman-next",
          "number": 40,
          "evidenceTurn": 4,
          "prompt": "What will the woman most likely do next?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I will phone Alder right away to reserve five extra sets before their afternoon cutoff",
          "skill": "part3.action.closing-commitment",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Contact a rental vendor for additional table linens",
              "explain": "Correct: Matches 'phone Alder right away to reserve five extra sets before their afternoon cutoff'.",
              "jaExplain": "正解: 午後の締切前にアルダー社へ電話して5セット追加予約する行動と一致します。",
              "explainMarks": [
                [
                  "phone Alder right away to reserve five extra sets",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アルダー社へ電話して5セット追加予約する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Ask the ballroom crew to unlock the terrace doors",
              "explain": "Wrong: Setting up near the terrace doors is mentioned earlier, not as her immediate next action.",
              "jaExplain": "誤り: テラス扉の解錠は指示されておらず、まずリネン業者へ電話します。",
              "explainMarks": [
                [
                  "not as her immediate next action",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "まずリネン業者へ電話します",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Call Ms. Foster to confirm the dessert selection",
              "explain": "Wrong: She plans to update the kitchen headcount after calling Alder, not call Ms. Foster about dessert.",
              "jaExplain": "誤り: フォスター氏へのデザート確認ではなく、業者手配の後に厨房の人数を更新します。",
              "explainMarks": [
                [
                  "not call Ms. Foster about dessert",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フォスター氏へのデザート確認ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Inspect the basement closet for folding chairs",
              "explain": "Trap: Echoes 'storage closet', which Greg has already checked for tablecloths.",
              "jaExplain": "罠: 倉庫の確認はすでにグレッグが済ませており、折り畳み椅子の話題でもありません。",
              "explainMarks": [
                [
                  "Greg has already checked",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでにグレッグが済ませており",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-04",
      "family": "f04-p3-04-botanical-garden-humidity",
      "part": 3,
      "range": [
        41,
        43
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-04.mp3",
      "leadIn": "Questions 41 through 43 refer to the following conversation.",
      "accents": [
        "AU",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Hi Denise, thanks for checking the East Glasshouse. Humidity has dipped below sixty percent all morning, and our rare orchid collection for Saturday's showcase at Waverly Botanical Gardens cannot handle dry air."
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "I checked the misting valves, Alistair. The pumps are fine, but the north roof vent motor is stuck open, letting moist air escape."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Should we close the glasshouse until a replacement motor ships?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Mr. Simon Grant found a manual latch on that vent. If we lock it shut manually today and post a reminder to keep the side doors closed, humidity will stabilize within an hour."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "That saves us from canceling the preview. Let's lock it now."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-paraphrase-traps",
      "questions": [
        {
          "id": "f04-q41",
          "family": "f04-q41-glasshouse-main-topic",
          "number": 41,
          "evidenceTurn": 0,
          "prompt": "What are the speakers mainly discussing?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Humidity has dipped below sixty percent all morning",
          "skill": "part3.topic.main-issue",
          "skillTag": "Main Topic",
          "jaSkillTag": "会話の主題",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A climate control problem inside a greenhouse",
              "explain": "Correct: They diagnose and resolve a humidity drop caused by a stuck roof vent in the East Glasshouse.",
              "jaExplain": "正解: 東温室の屋根通気口が閉まらず湿度が低下している環境制御の問題を話し合っています。",
              "explainMarks": [
                [
                  "humidity drop caused by a stuck roof vent",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "湿度が低下している環境制御の問題",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A ticket price adjustment for a weekend tour",
              "explain": "Wrong: Ticket pricing is never discussed; they are focused on protecting the orchid showcase.",
              "jaExplain": "誤り: チケット料金改定の話はなく、ラン展示に向けた温室の湿度管理が議題です。",
              "explainMarks": [
                [
                  "Ticket pricing is never discussed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "チケット料金改定の話はなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A faulty misting pump requiring immediate replacement",
              "explain": "Trap: Denise explicitly confirms that the misting pumps are working fine; the roof vent motor is stuck.",
              "jaExplain": "罠: ミスト用ポンプは正常であり、不具合があるのは北側屋根の通気口モーターです。",
              "explainMarks": [
                [
                  "misting pumps are working fine",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ミスト用ポンプは正常",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A shipment delay affecting rare garden soil",
              "explain": "Wrong: Soil deliveries are never mentioned; the concern is dry air in the glasshouse.",
              "jaExplain": "誤り: 園芸用土の配送遅延ではなく、温室内が乾燥している問題です。",
              "explainMarks": [
                [
                  "Soil deliveries are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "園芸用土の配送遅延ではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q42",
          "family": "f04-q42-orchid-collection-attribute",
          "number": 42,
          "evidenceTurn": 0,
          "prompt": "What is mentioned about the orchid collection?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "our rare orchid collection for Saturday's showcase at Waverly Botanical Gardens cannot handle dry air",
          "skill": "part3.detail.attribute-check",
          "skillTag": "Specific Detail",
          "jaSkillTag": "対象の特徴",
          "patternId": "p3.attribute-what-is-said",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "It was donated by a visiting botanist.",
              "explain": "Wrong: No donor or visiting botanist is mentioned anywhere in the conversation.",
              "jaExplain": "誤り: 寄贈者や外部植物学者についての言及はありません。",
              "explainMarks": [
                [
                  "No donor or visiting botanist is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "言及はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It will be moved to another pavilion.",
              "explain": "Wrong: They decide to stabilize the East Glasshouse rather than relocate the orchids.",
              "jaExplain": "誤り: 別の棟へ移動するのではなく、東温室の通気口を手動で閉めて湿度を戻します。",
              "explainMarks": [
                [
                  "rather than relocate the orchids",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別の棟へ移動するのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It is sensitive to low air moisture.",
              "explain": "Correct: Paraphrases 'cannot handle dry air' as humidity dipped below 60 percent.",
              "jaExplain": "正解: 乾燥した空気に耐えられない（cannot handle dry air）という性質の言い換えです。",
              "explainMarks": [
                [
                  "cannot handle dry air",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乾燥した空気に耐えられない",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It will open to guests next Thursday.",
              "explain": "Wrong: The showcase is scheduled for Saturday, not next Thursday.",
              "jaExplain": "誤り: 特別展示は来週木曜ではなく今週土曜日の予定です。",
              "explainMarks": [
                [
                  "scheduled for Saturday, not next Thursday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今週土曜日の予定",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q43",
          "family": "f04-q43-glasshouse-resolution",
          "number": 43,
          "evidenceTurn": 3,
          "prompt": "How do the speakers decide to solve the issue today?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "lock it shut manually today and post a reminder to keep the side doors closed",
          "skill": "part3.resolution.rejected-alternative",
          "skillTag": "Agreed Resolution",
          "jaSkillTag": "合意された解決策",
          "patternId": "p3.rejected-suggestion-resolution",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "By closing the glasshouse until a new motor arrives",
              "explain": "Trap: Alistair floats closing the glasshouse, which Denise avoids by using the manual latch.",
              "jaExplain": "罠: 閉鎖案は男性が出しましたが、手動ラッチで対処できるため見送られました。",
              "explainMarks": [
                [
                  "Denise avoids by using the manual latch",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "見送られました",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By turning up the pressure on the misting valves",
              "explain": "Wrong: The misting pumps are already fine; they fix the escaping air via the vent latch.",
              "jaExplain": "誤り: ミスト弁の圧力調整ではなく、通気口を閉めて側面ドアの注意表示を出します。",
              "explainMarks": [
                [
                  "misting pumps are already fine",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ミスト弁の圧力調整ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By postponing Saturday's orchid preview by a week",
              "explain": "Wrong: Alistair explicitly notes the manual fix saves them from canceling the preview.",
              "jaExplain": "誤り: プレビューを中止せずに済むと述べており、延期はしません。",
              "explainMarks": [
                [
                  "saves them from canceling the preview",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "プレビューを中止せずに済む",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By securing the vent manually and posting door signs",
              "explain": "Correct: Matches 'lock it shut manually today and post a reminder to keep the side doors closed'.",
              "jaExplain": "正解: 通気口を手動で固定し、側面ドアを閉めておく注意書きを掲示する解決策と一致します。",
              "explainMarks": [
                [
                  "lock it shut manually today",
                  "answer"
                ],
                [
                  "post a reminder",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通気口を手動で固定し、側面ドアを閉めておく注意書きを掲示する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-05",
      "family": "f04-p3-05-printing-press-carton-proof",
      "part": 3,
      "range": [
        44,
        46
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock04/f04-p3-05.mp3",
      "leadIn": "Questions 44 through 46 refer to the following conversation with three speakers.",
      "accents": [
        "US",
        "UK",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Diane)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Owen and Priya, Mr. Arthur Inoue just reviewed the tea carton proofs from Millbrook Folding Cartons. He loves the embossing, except the batch code on the bottom flap looks slightly blurred."
        },
        {
          "speaker": "Man (Owen)",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "That happens on uncoated stock. If we switch the bottom flap plate to a finer screen and increase the drying lamp heat by ten percent, the code will print sharply."
        },
        {
          "speaker": "Woman 2 (Priya)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "That adds ninety minutes on Press Two, so we can still finish all eight thousand cartons before Friday's courier pickup."
        },
        {
          "speaker": "Woman 1 (Diane)",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Great. Owen, please adjust the plate and lamp now."
        },
        {
          "speaker": "Woman 2 (Priya)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "And I will photograph a fresh press sheet as soon as it dries so Diane can send Mr. Inoue final sign-off."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-lookahead-speakers",
      "questions": [
        {
          "id": "f04-q44",
          "family": "f04-q44-carton-proof-problem",
          "number": 44,
          "evidenceTurn": 0,
          "prompt": "What problem does Diane report?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "the batch code on the bottom flap looks slightly blurred",
          "skill": "part3.problem.3speaker",
          "skillTag": "Reported Problem",
          "jaSkillTag": "報告された問題",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "The embossing on the cartons came out uneven.",
              "explain": "Trap: Diane says Mr. Inoue loves the embossing; the defect is on the bottom-flap batch code.",
              "jaExplain": "罠: エンボス加工は井上氏に好評であり、問題があるのは底面の製造番号の印字です。",
              "explainMarks": [
                [
                  "loves the embossing",
                  "trap"
                ],
                [
                  "bottom-flap batch code",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エンボス加工は井上氏に好評",
                  "trap"
                ],
                [
                  "底面の製造番号",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Some printed text on the package is unclear.",
              "explain": "Correct: Paraphrases that the batch code on the bottom flap looks slightly blurred.",
              "jaExplain": "正解: 底面フラップの製造番号が少しにじんで見えるという問題を言い換えています。",
              "explainMarks": [
                [
                  "batch code on the bottom flap looks slightly blurred",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "製造番号が少しにじんで見える",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The courier missed Friday's scheduled pickup.",
              "explain": "Wrong: Friday's pickup is an upcoming deadline they can still meet.",
              "jaExplain": "誤り: 金曜の集荷はまだ先であり、予定通り間に合う見込みです。",
              "explainMarks": [
                [
                  "upcoming deadline they can still meet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予定通り間に合う見込み",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The warehouse ran short of uncoated paper stock.",
              "explain": "Trap: Echoes 'uncoated stock' from Owen's explanation of ink spread, not a supply shortage.",
              "jaExplain": "罠: 非コート紙はインクのにじみ原因として言及されただけで、在庫不足ではありません。",
              "explainMarks": [
                [
                  "Owen's explanation of ink spread",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在庫不足ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q45",
          "family": "f04-q45-owen-suggestion",
          "number": 45,
          "evidenceTurn": 1,
          "prompt": "What does Owen propose doing to fix the issue?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "switch the bottom flap plate to a finer screen and increase the drying lamp heat by ten percent",
          "skill": "part3.3speaker.attribution",
          "skillTag": "Three-Speaker Tracking",
          "jaSkillTag": "3人会話の話者追跡",
          "patternId": "p3.three-speaker-tracking",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Moving the carton run onto a faster printing press",
              "explain": "Wrong: Priya confirms they will stay on Press Two for an extra 90 minutes, not switch presses.",
              "jaExplain": "誤り: 別の印刷機へ移すのではなく、第2印刷機で版を交換して続行します。",
              "explainMarks": [
                [
                  "stay on Press Two",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別の印刷機へ移すのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Ordering coated cardboard sheets from another mill",
              "explain": "Wrong: He adjusts the plate screen and drying lamp rather than changing the cardboard stock.",
              "jaExplain": "誤り: 用紙を他社から取り寄せ直すのではなく、版の目と乾燥ランプを調整します。",
              "explainMarks": [
                [
                  "rather than changing the cardboard stock",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "用紙を他社から取り寄せ直すのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Reducing the initial print order to eight thousand units",
              "explain": "Trap: Eight thousand cartons is already the full order size, not a reduced quantity.",
              "jaExplain": "罠: 8,000箱は当初からの全量であり、発注数の削減ではありません。",
              "explainMarks": [
                [
                  "already the full order size",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "当初からの全量",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Changing a printing plate and raising drying heat",
              "explain": "Correct: Matches Owen's plan to use a finer screen plate and raise drying lamp heat by 10 percent.",
              "jaExplain": "正解: より細かい網点の版へ交換し、乾燥ランプの温度を10%上げるというオーウェンの提案です。",
              "explainMarks": [
                [
                  "finer screen plate",
                  "answer"
                ],
                [
                  "raise drying lamp heat",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "細かい網点の版へ交換し、乾燥ランプの温度を10%上げる",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q46",
          "family": "f04-q46-priya-next-step",
          "number": 46,
          "evidenceTurn": 4,
          "prompt": "What does Priya offer to do once the test sheet dries?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "photograph a fresh press sheet as soon as it dries so Diane can send Mr. Inoue final sign-off",
          "skill": "part3.action.3speaker-attribution",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Deliver a sample carton to Mr. Inoue's office",
              "explain": "Wrong: They will send a photo for sign-off instead of hand-delivering a sample box.",
              "jaExplain": "誤り: 見本箱を持参するのではなく、新しい印刷シートの写真を撮影します。",
              "explainMarks": [
                [
                  "send a photo for sign-off",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "見本箱を持参するのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call the courier company to delay Friday's pickup",
              "explain": "Wrong: Priya already stated they will finish in time for Friday's pickup without delaying it.",
              "jaExplain": "誤り: 金曜の集荷には間に合うため、運送業者への延期連絡は不要です。",
              "explainMarks": [
                [
                  "finish in time for Friday's pickup",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜の集荷には間に合う",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Take a picture of an updated proof sheet",
              "explain": "Correct: Matches Priya's statement 'photograph a fresh press sheet as soon as it dries'.",
              "jaExplain": "正解: 乾き次第すぐに新しい印刷シートを撮影するというプリヤの申し出と一致します。",
              "explainMarks": [
                [
                  "photograph a fresh press sheet",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新しい印刷シートを撮影する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Recalibrate the lamp temperature on Press Two",
              "explain": "Trap: Speaker swap; Diane assigned the plate and lamp adjustments to Owen, not Priya.",
              "jaExplain": "罠: 話者の取り違えで、版とランプ設定の調整を担当するのはオーウェンです。",
              "explainMarks": [
                [
                  "Speaker swap",
                  "trap"
                ],
                [
                  "assigned the plate and lamp adjustments to Owen",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "担当するのはオーウェン",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-06",
      "family": "f04-p3-06-library-archive-migration",
      "part": 3,
      "range": [
        47,
        49
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-06.mp3",
      "leadIn": "Questions 47 through 49 refer to the following conversation.",
      "accents": [
        "CA",
        "US"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Hi Mark, Ms. Ingrid Jensen asked me to coordinate with you on moving the Portside Public Library newspaper archive to the new cloud server."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Right, the database is ready. The file transfer will take about four hours, during which the reading room catalog terminals have to stay offline."
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Could we schedule the transfer for Thursday afternoon so we wrap up before the weekend?"
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Half the local university history class camps out at those terminals every Thursday."
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Good point, I forgot their seminar meets across the street. Let's run it Monday morning before we unlock the doors at ten."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q47",
          "family": "f04-q47-library-project-purpose",
          "number": 47,
          "evidenceTurn": 0,
          "prompt": "What project are the speakers planning?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "moving the Portside Public Library newspaper archive to the new cloud server",
          "skill": "part3.topic.project",
          "skillTag": "Main Topic",
          "jaSkillTag": "会話の主題",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Migrating historic library files to a new server",
              "explain": "Correct: Paraphrases moving the library's newspaper archive to the new cloud server.",
              "jaExplain": "正解: 図書館の新聞アーカイブを新しいクラウドサーバーへ移行する計画の言い換えです。",
              "explainMarks": [
                [
                  "newspaper archive to the new cloud server",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新聞アーカイブを新しいクラウドサーバーへ移行する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Replacing broken computers in the reading room",
              "explain": "Trap: Reading room catalog terminals will go offline during the transfer, not be replaced.",
              "jaExplain": "罠: 閲覧室の検索端末は移行中に一時停止するだけで、故障交換ではありません。",
              "explainMarks": [
                [
                  "go offline during the transfer, not be replaced",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "移行中に一時停止するだけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Hosting a university history seminar at the branch",
              "explain": "Trap: The history seminar meets across the street; students merely visit the library to use the terminals.",
              "jaExplain": "罠: 歴史ゼミは向かいの大学で行われており、図書館が主催するわけではありません。",
              "explainMarks": [
                [
                  "seminar meets across the street",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "向かいの大学で行われており",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Extending morning opening hours for local researchers",
              "explain": "Wrong: They keep the regular 10:00 A.M. opening time and work before doors unlock.",
              "jaExplain": "誤り: 午前10時の開館時間は変えず、開館前の時間帯に作業を行う方針です。",
              "explainMarks": [
                [
                  "work before doors unlock",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "開館前の時間帯に作業",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q48",
          "family": "f04-q48-library-thursday-intention",
          "number": 48,
          "evidenceTurn": 3,
          "prompt": "Why does the man say, \"Half the local university history class camps out at those terminals every Thursday\"?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Half the local university history class camps out at those terminals every Thursday.",
          "skill": "part3.intention.implied-pushback",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p3.implied-intention-quote",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "To suggest asking students to assist with the transfer",
              "explain": "Wrong: He is not recruiting students to help IT; he is warning that Thursday is a peak usage day.",
              "jaExplain": "誤り: 学生に作業を手伝ってもらう提案ではなく、木曜日の混雑を避けるべきだという指摘です。",
              "explainMarks": [
                [
                  "not recruiting students to help",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "手伝ってもらう提案ではなく",
                  "trap"
                ],
                [
                  "木曜日の混雑を避けるべき",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To explain why Thursday afternoon is a poor choice",
              "explain": "Correct: Taking catalog terminals offline on Thursday would disrupt heavy use by visiting history students.",
              "jaExplain": "正解: 木曜は歴史専攻の学生が端末を多く使うため、システム停止に適さないと遠回しに伝えています。",
              "explainMarks": [
                [
                  "disrupt heavy use by visiting history students",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "システム停止に適さないと遠回しに伝えています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To complain that patrons ignore quiet-zone rules",
              "explain": "Wrong: He mentions heavy terminal demand, not noise or rule violations.",
              "jaExplain": "誤り: 騒音やマナー違反への苦情ではなく、端末利用者の多さを理由に挙げています。",
              "explainMarks": [
                [
                  "not noise or rule violations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マナー違反への苦情ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To recommend adding extra desks in the reading room",
              "explain": "Wrong: The conversation concerns scheduling server downtime, not purchasing furniture.",
              "jaExplain": "誤り: 机の増設提案ではなく、サーバー移行の実施日時を決めるやり取りです。",
              "explainMarks": [
                [
                  "scheduling server downtime, not purchasing furniture",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "机の増設提案ではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q49",
          "family": "f04-q49-library-revised-time",
          "number": 49,
          "evidenceTurn": 4,
          "prompt": "When will the speakers most likely perform the file transfer?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Let's run it Monday morning before we unlock the doors at ten.",
          "skill": "part3.detail.midtalk-revision",
          "skillTag": "Mid-Talk Revision",
          "jaSkillTag": "日程の上書き変更",
          "patternId": "p3.midtalk-revision",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "On Thursday afternoon after the class ends",
              "explain": "Trap: Thursday afternoon was the woman's initial idea, which they rejected because of student demand.",
              "jaExplain": "罠: 木曜午後は最初の提案であり、学生の利用が多いため却下されました。",
              "explainMarks": [
                [
                  "initial idea, which they rejected",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最初の提案であり",
                  "trap"
                ],
                [
                  "却下されました",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "On Friday evening after the library closes",
              "explain": "Wrong: Friday evening is never suggested; the woman picks Monday morning.",
              "jaExplain": "誤り: 金曜夜の作業は提案されておらず、月曜の開館前に決定しました。",
              "explainMarks": [
                [
                  "Friday evening is never suggested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月曜の開館前に決定",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "During the weekend while terminals sit idle",
              "explain": "Trap: Echoes 'weekend' from her earlier remark about wrapping up before the weekend.",
              "jaExplain": "罠: 週末前の完了を望んでおり、週末に作業する案は出ていません。",
              "explainMarks": [
                [
                  "wrapping up before the weekend",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "週末に作業する案は出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "On Monday morning before the library opens",
              "explain": "Correct: Matches 'run it Monday morning before we unlock the doors at ten'.",
              "jaExplain": "正解: 午前10時の開館前の月曜朝に実施するという合意内容と一致します。",
              "explainMarks": [
                [
                  "Monday morning before we unlock the doors",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午前10時の開館前の月曜朝に実施する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-07",
      "family": "f04-p3-07-solar-roof-inverter-delay",
      "part": 3,
      "range": [
        50,
        52
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-07.mp3",
      "leadIn": "Questions 50 through 52 refer to the following conversation.",
      "accents": [
        "AU",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Hi Laura, this is Craig calling from the job site at Mr. Rajesh Kapoor's home. We mounted all eighteen solar panels on the south roof, so the Suncrest Roofcraft rack work is done."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Great progress, Craig. Will your crew finish connecting the system before sunset?"
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Afraid not. When we opened the box for the hybrid inverter, the mounting bracket was bent in transit. I already called our depot, and a replacement unit arrives tomorrow at eight."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Good thing you caught that before wiring. We also need the city electrical inspector to sign off before powering the panels on, so I will phone the municipal office right now to shift our inspection slot from tomorrow morning to Friday afternoon."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-paraphrase-traps",
      "questions": [
        {
          "id": "f04-q50",
          "family": "f04-q50-solar-delay-cause",
          "number": 50,
          "evidenceTurn": 2,
          "prompt": "Why can the crew not finish connecting the solar system today?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "the mounting bracket was bent in transit",
          "skill": "part3.problem.equipment-damage",
          "skillTag": "Cause of Problem",
          "jaSkillTag": "問題の原因",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Several roof tiles cracked during panel installation.",
              "explain": "Wrong: Craig reports the panel mounting on the south roof is complete with no tile damage.",
              "jaExplain": "誤り: 18枚のパネル設置自体は完了しており、屋根瓦の破損は起きていません。",
              "explainMarks": [
                [
                  "panel mounting on the south roof is complete",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パネル設置自体は完了",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The homeowner requested a different roof angle.",
              "explain": "Wrong: Mr. Kapoor made no change request; the delay stems from shipping damage to a part.",
              "jaExplain": "誤り: 施主カプール氏からの仕様変更ではなく、部品の輸送中破損が原因です。",
              "explainMarks": [
                [
                  "delay stems from shipping damage",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部品の輸送中破損が原因",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A key component arrived damaged in shipping.",
              "explain": "Correct: Paraphrases that the hybrid inverter's mounting bracket was bent in transit.",
              "jaExplain": "正解: ハイブリッド・インバーターの取付金具が輸送中に曲がっていたという原因の言い換えです。",
              "explainMarks": [
                [
                  "mounting bracket was bent in transit",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "取付金具が輸送中に曲がっていた",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Darkness forced the crew to stop working early.",
              "explain": "Trap: Echoes 'sunset', which was simply Laura's question about whether they would finish today.",
              "jaExplain": "罠: 日没はローラが完了見込みを尋ねた際の語句であり、作業中断の原因ではありません。",
              "explainMarks": [
                [
                  "Laura's question about whether they would finish",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "作業中断の原因ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q51",
          "family": "f04-q51-solar-cross-turn-requirement",
          "number": 51,
          "evidenceTurn": 3,
          "prompt": "What must take place before the solar panels can be turned on?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "need the city electrical inspector to sign off before powering the panels on",
          "skill": "part3.synthesis.prerequisite",
          "skillTag": "Cross-Turn Synthesis",
          "jaSkillTag": "前提条件の把握",
          "patternId": "p3.cross-turn-synthesis",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "A municipal official must approve the electrical work.",
              "explain": "Correct: Paraphrases that the city electrical inspector must sign off before powering the panels on.",
              "jaExplain": "正解: パネルを通電する前に市の電気検査官の承認が必要であるという条件の言い換えです。",
              "explainMarks": [
                [
                  "city electrical inspector must sign off",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "市の電気検査官の承認が必要",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The company depot must pick up the old racks.",
              "explain": "Wrong: The depot is sending a replacement inverter, not collecting racks.",
              "jaExplain": "誤り: 倉庫からは交換用インバーターが届くのであり、架台の回収ではありません。",
              "explainMarks": [
                [
                  "sending a replacement inverter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用インバーターが届く",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The homeowner must submit a roof warranty form.",
              "explain": "Wrong: No warranty paperwork from Mr. Kapoor is mentioned.",
              "jaExplain": "誤り: 屋根保証書の提出については会話中で触れられていません。",
              "explainMarks": [
                [
                  "No warranty paperwork",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The crew must relocate panels to the north slope.",
              "explain": "Wrong: All 18 panels are already mounted properly on the south roof.",
              "jaExplain": "誤り: 18枚のパネルは南向き屋根への設置がすでに完了しています。",
              "explainMarks": [
                [
                  "already mounted properly on the south roof",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "南向き屋根への設置がすでに完了",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q52",
          "family": "f04-q52-solar-scheduler-action",
          "number": 52,
          "evidenceTurn": 3,
          "prompt": "What will the woman do next?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "phone the municipal office right now to shift our inspection slot from tomorrow morning to Friday afternoon",
          "skill": "part3.action.next-step",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Drive a spare inverter to Mr. Kapoor's house",
              "explain": "Wrong: Craig already arranged for the depot to deliver a replacement unit tomorrow at eight.",
              "jaExplain": "誤り: 交換用インバーターの手配はすでにクレイグが倉庫へ連絡済みです。",
              "explainMarks": [
                [
                  "Craig already arranged for the depot",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでにクレイグが倉庫へ連絡済み",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call city officials to reschedule an inspection",
              "explain": "Correct: Matches 'phone the municipal office right now to shift our inspection slot... to Friday afternoon'.",
              "jaExplain": "正解: すぐ市役所へ電話して検査枠を金曜午後へ変更するという発言と一致します。",
              "explainMarks": [
                [
                  "phone the municipal office right now to shift our inspection slot",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "市役所へ電話して検査枠を金曜午後へ変更する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Send photographs of the bent bracket to the depot",
              "explain": "Wrong: Sending photos is never mentioned; she is calling the municipal office.",
              "jaExplain": "誤り: 破損部品の写真を送る話はなく、市役所への日程変更連絡を行います。",
              "explainMarks": [
                [
                  "Sending photos is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "写真を送る話はなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Assign a second installation team for tomorrow morning",
              "explain": "Wrong: Craig's existing crew will wire the replacement inverter once it arrives.",
              "jaExplain": "誤り: 別チームの増員ではなく、既存チームが交換品到着後に配線を進めます。",
              "explainMarks": [
                [
                  "existing crew will wire the replacement",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別チームの増員ではなく",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-08",
      "family": "f04-p3-08-veterinary-hospital-restock",
      "part": 3,
      "range": [
        53,
        55
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock04/f04-p3-08.mp3",
      "leadIn": "Questions 53 through 55 refer to the following conversation with three speakers.",
      "accents": [
        "UK",
        "AU",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man 1 (Gavin)",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Maya and Lucas, Dr. Hannah Dawson told me Cedarhill Veterinary Hospital has four surgical procedures scheduled tomorrow morning, and we are nearly out of sterile drape packs."
        },
        {
          "speaker": "Woman (Maya)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "I can call our medical wholesaler for an early courier drop. Also, our boarding wing is completely full for the holiday weekend, so we need extra dry kibble before Friday."
        },
        {
          "speaker": "Man 2 (Lucas)",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "I drive past the downtown pet supply depot at lunch today. I can pick up six bags of kibble and drop them straight into the kennel pantry."
        },
        {
          "speaker": "Man 1 (Gavin)",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Thanks, Lucas. Keep the receipt for reimbursement."
        },
        {
          "speaker": "Woman (Maya)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Great, I will phone our wholesaler now to confirm delivery by seven-thirty."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-lookahead-speakers",
      "questions": [
        {
          "id": "f04-q53",
          "family": "f04-q53-vet-workplace-location",
          "number": 53,
          "evidenceTurn": 0,
          "prompt": "Where do the speakers most likely work?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Cedarhill Veterinary Hospital has four surgical procedures scheduled tomorrow morning",
          "skill": "part3.location.3speaker",
          "skillTag": "Workplace Location",
          "jaSkillTag": "話者の職場",
          "patternId": "p3.speaker-role-location",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "At a wholesale medical warehouse",
              "explain": "Trap: Maya plans to call a medical wholesaler, meaning it is an outside vendor rather than their workplace.",
              "jaExplain": "罠: 医療卸売業者はマヤがこれから電話する外部取引先であり、話者たちの職場ではありません。",
              "explainMarks": [
                [
                  "outside vendor rather than their workplace",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "外部取引先",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At an animal care clinic",
              "explain": "Correct: 'Cedarhill Veterinary Hospital', 'surgical procedures', 'boarding wing', and 'kennel pantry' clearly identify an animal clinic.",
              "jaExplain": "正解: 動物病院の名称や手術予定・ペット預かり棟の話題から動物医療施設であることがわかります。",
              "explainMarks": [
                [
                  "Cedarhill Veterinary Hospital",
                  "answer"
                ],
                [
                  "kennel pantry",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動物医療施設であることがわかります",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At a downtown retail pet shop",
              "explain": "Trap: Echoes 'downtown pet supply depot', which is simply where Lucas plans to buy extra kibble.",
              "jaExplain": "罠: 中心街のペット用品店はルーカスが餌を買いに行く先であり、勤務先ではありません。",
              "explainMarks": [
                [
                  "where Lucas plans to buy extra kibble",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ルーカスが餌を買いに行く先",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "At a regional parcel delivery service",
              "explain": "Wrong: They request a courier drop from a supplier; they do not run a parcel delivery company.",
              "jaExplain": "誤り: 宅配便を手配する側であり、配送会社で働いているわけではありません。",
              "explainMarks": [
                [
                  "request a courier drop from a supplier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送会社で働いているわけではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q54",
          "family": "f04-q54-maya-boarding-wing",
          "number": 54,
          "evidenceTurn": 1,
          "prompt": "What does Maya say about the boarding wing?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "our boarding wing is completely full for the holiday weekend",
          "skill": "part3.3speaker.detail",
          "skillTag": "Three-Speaker Tracking",
          "jaSkillTag": "3人会話の話者追跡",
          "patternId": "p3.three-speaker-tracking",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "It is being cleaned before tomorrow's surgeries.",
              "explain": "Wrong: Surgeries take place in the surgical wing, not the boarding wing.",
              "jaExplain": "誤り: 手術は別区画の予定であり、預かり棟の清掃については述べられていません。",
              "explainMarks": [
                [
                  "not the boarding wing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "預かり棟の清掃については述べられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It needs four additional cages installed today.",
              "explain": "Trap: Borrows the number 'four' from Dr. Dawson's four scheduled surgeries, not new cages.",
              "jaExplain": "罠: 「4」という数字は明日の手術件数であり、ケージの増設数ではありません。",
              "explainMarks": [
                [
                  "four scheduled surgeries",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "明日の手術件数",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It will close early for the holiday weekend.",
              "explain": "Wrong: Far from closing, the boarding wing is at full capacity for the holiday weekend.",
              "jaExplain": "誤り: 休業ではなく、連休の週末に向けて満室状態だと報告しています。",
              "explainMarks": [
                [
                  "Far from closing",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "休業ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It has no vacant spaces left for the weekend.",
              "explain": "Correct: Paraphrases Maya's statement that the boarding wing is completely full for the holiday weekend.",
              "jaExplain": "正解: 連休の週末に向けて預かり棟が完全に満員だというマヤの発言の言い換えです。",
              "explainMarks": [
                [
                  "completely full for the holiday weekend",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "預かり棟が完全に満員",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q55",
          "family": "f04-q55-lucas-volunteer-action",
          "number": 55,
          "evidenceTurn": 2,
          "prompt": "What does Lucas offer to do during his lunch break?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "pick up six bags of kibble and drop them straight into the kennel pantry",
          "skill": "part3.action.3speaker",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Purchase extra pet food for the clinic",
              "explain": "Correct: Paraphrases 'pick up six bags of kibble and drop them straight into the kennel pantry'.",
              "jaExplain": "正解: 昼休みにドライフード6袋を購入して預かり棟の保管庫へ運ぶというルーカスの申し出です。",
              "explainMarks": [
                [
                  "pick up six bags of kibble",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ドライフード6袋を購入して",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Deliver surgical drape packs to Dr. Dawson",
              "explain": "Trap: Speaker swap; Maya is calling the medical wholesaler for drape packs, not Lucas.",
              "jaExplain": "罠: 滅菌布の手配はマヤが医療卸売業者へ連絡する担当であり、ルーカスではありません。",
              "explainMarks": [
                [
                  "Maya is calling the medical wholesaler",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マヤが医療卸売業者へ連絡する担当",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Submit reimbursement forms to clinic accounting",
              "explain": "Trap: Gavin reminds Lucas to keep the receipt for reimbursement, not to file forms at lunch.",
              "jaExplain": "罠: 領収書を保管するよう言われただけで、昼休みに精算手続きをするわけではありません。",
              "explainMarks": [
                [
                  "keep the receipt for reimbursement",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "領収書を保管するよう言われただけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Inspect the kennel pantry for expired items",
              "explain": "Wrong: Lucas plans to stock new bags in the pantry, not check for expired items.",
              "jaExplain": "誤り: 期限切れの点検ではなく、新しく買ったフードを保管庫へ運び入れる予定です。",
              "explainMarks": [
                [
                  "not check for expired items",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "期限切れの点検ではなく",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-09",
      "family": "f04-p3-09-pottery-studio-kiln-class",
      "part": 3,
      "range": [
        56,
        58
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-09.mp3",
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
          "text": "Hi Eric, we have a minor snag at Redclay Ceramic Studio. Twenty-two students registered for Ms. Paula Ellis's beginner wheel-throwing workshop this Saturday, and our large gas kiln is still waiting on a replacement thermocouple."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Twenty-two bowls to glaze and fire? That is a bigger group than usual."
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Right. Could we just load everyone's finished pieces into our backup unit Sunday evening?"
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Our smaller electric kiln barely fits fourteen stoneware bowls at once."
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Oh, I see. Then let's split the pieces into two firing cycles across Sunday and Monday, and tell students their bowls will be ready for pickup Wednesday instead of Tuesday."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q56",
          "family": "f04-q56-pottery-kiln-problem",
          "number": 56,
          "evidenceTurn": 0,
          "prompt": "What problem does the woman mention at the studio?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "our large gas kiln is still waiting on a replacement thermocouple",
          "skill": "part3.problem.equipment",
          "skillTag": "Reported Problem",
          "jaSkillTag": "報告された問題",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Too few beginners signed up for Saturday's workshop.",
              "explain": "Trap: Opposite distortion; 22 students is actually a bigger group than usual.",
              "jaExplain": "罠: 逆の意味のひっかけで、22人の受講者は普段より多い人数です。",
              "explainMarks": [
                [
                  "bigger group than usual",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "普段より多い人数",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The instructor has to cancel this Saturday's session.",
              "explain": "Wrong: Ms. Ellis's workshop is proceeding on Saturday; only the firing schedule needs adjusting.",
              "jaExplain": "誤り: 講座自体は予定通り土曜に開催され、焼成日程だけを調整します。",
              "explainMarks": [
                [
                  "workshop is proceeding on Saturday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "講座自体は予定通り土曜に開催",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The main firing kiln is awaiting a repair part.",
              "explain": "Correct: Paraphrases that the large gas kiln is still waiting on a replacement thermocouple.",
              "jaExplain": "正解: 大型ガス窯が交換用温度センサー部品の到着待ちだという問題の言い換えです。",
              "explainMarks": [
                [
                  "large gas kiln is still waiting on a replacement thermocouple",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用温度センサー部品の到着待ち",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The studio ran out of stoneware clay for bowls.",
              "explain": "Trap: Echoes 'stoneware bowls' from Eric's later capacity remark, not a clay shortage.",
              "jaExplain": "罠: 炻器ボウルは電気窯の収容数として言及されただけで、粘土不足ではありません。",
              "explainMarks": [
                [
                  "Eric's later capacity remark",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "粘土不足ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q57",
          "family": "f04-q57-pottery-kiln-intention",
          "number": 57,
          "evidenceTurn": 3,
          "prompt": "What does the man mean when he says, \"Our smaller electric kiln barely fits fourteen stoneware bowls at once\"?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Our smaller electric kiln barely fits fourteen stoneware bowls at once.",
          "skill": "part3.intention.capacity-limit",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p3.implied-intention-quote",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The studio should cap class size at fourteen people.",
              "explain": "Wrong: Twenty-two students are already registered; he is answering her question about loading all pieces Sunday evening.",
              "jaExplain": "誤り: すでに22名が登録済みであり、日曜夕方に一度で焼き切れるかという問いへの返答です。",
              "explainMarks": [
                [
                  "answering her question about loading all pieces",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一度で焼き切れるかという問いへの返答",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "All twenty-two pieces cannot be fired in one batch.",
              "explain": "Correct: Because 22 bowls exceed the 14-bowl capacity, he indirectly rejects firing everything Sunday evening.",
              "jaExplain": "正解: 22個に対し容量が14個しかないため、1回では焼き切れないことを暗に伝えています。",
              "explainMarks": [
                [
                  "22 bowls exceed the 14-bowl capacity",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "1回では焼き切れないことを暗に伝えています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The backup electric kiln needs to be repaired soon.",
              "explain": "Trap: Confuses the two kilns; the large gas kiln needs a part, while the electric kiln simply lacks space.",
              "jaExplain": "罠: 部品待ちなのは大型ガス窯であり、小型電気窯は故障ではなく容量不足です。",
              "explainMarks": [
                [
                  "electric kiln simply lacks space",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "故障ではなく容量不足",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Students should sculpt smaller bowls during class.",
              "explain": "Wrong: He never suggests changing the bowl dimensions; they decide to run two firing cycles instead.",
              "jaExplain": "誤り: 器のサイズ変更ではなく、焼成を2回に分ける対応へとつながります。",
              "explainMarks": [
                [
                  "run two firing cycles instead",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "焼成を2回に分ける対応",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q58",
          "family": "f04-q58-pottery-two-cycles",
          "number": 58,
          "evidenceTurn": 4,
          "prompt": "What do the speakers decide to do?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "split the pieces into two firing cycles across Sunday and Monday, and tell students their bowls will be ready for pickup Wednesday",
          "skill": "part3.resolution.agreement",
          "skillTag": "Agreed Resolution",
          "jaSkillTag": "合意された解決策",
          "patternId": "p3.rejected-suggestion-resolution",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Move the pottery workshop to a nearby studio",
              "explain": "Wrong: They keep the workshop at Redclay Ceramic Studio and use their own backup electric kiln.",
              "jaExplain": "誤り: 他施設へ移すのではなく、自社の予備電気窯で2回に分けて焼成します。",
              "explainMarks": [
                [
                  "use their own backup electric kiln",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自社の予備電気窯で",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Schedule pickup for Tuesday afternoon as usual",
              "explain": "Trap: Tuesday is the original pickup day that they explicitly push back to Wednesday.",
              "jaExplain": "罠: 火曜は当初の受け渡し予定日であり、今回は水曜へ1日後ろ倒しにします。",
              "explainMarks": [
                [
                  "explicitly push back to Wednesday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水曜へ1日後ろ倒し",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Divide the students into two weekend workshops",
              "explain": "Trap: Word-echo twist on 'split'; they split the bowls into two kiln cycles, not the class itself.",
              "jaExplain": "罠: 2回に分けるのは講座そのものではなく、作品を入れる焼成サイクルです。",
              "explainMarks": [
                [
                  "split the bowls into two kiln cycles",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "作品を入れる焼成サイクル",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Fire the bowls in two batches and delay pickup",
              "explain": "Correct: Matches splitting the pieces across Sunday and Monday and shifting pickup from Tuesday to Wednesday.",
              "jaExplain": "正解: 日曜・月曜の2回に分けて焼成し、受け渡し日を火曜から水曜へ延ばす決定と一致します。",
              "explainMarks": [
                [
                  "Sunday and Monday",
                  "answer"
                ],
                [
                  "shifting pickup from Tuesday to Wednesday",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2回に分けて焼成し、受け渡し日を火曜から水曜へ延ばす",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-10",
      "family": "f04-p3-10-ferry-port-barchart-kiosk",
      "part": 3,
      "range": [
        59,
        61
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-10.mp3",
      "leadIn": "Questions 59 through 61 refer to the following conversation and bar chart.",
      "accents": [
        "UK",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Hi Fiona, Mr. Colin Fletcher just approved funds for one new express ticket kiosk at Harborline Ferry Authority next month. I printed last month's foot-passenger totals so we can pick the best pier."
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Let's look at the chart. Our busiest pier hit eighty-four thousand riders, though we already installed two express kiosks there last spring."
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "True, their queue times are fine now. The next highest terminal handled sixty-eight thousand foot passengers with only one staffed booth."
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Then that terminal clearly needs the new machine most. Can you send its electrical layout to the kiosk contractor before we break for lunch?"
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Sure, I will email the floor wiring diagram right after I get back to my desk."
        }
      ],
      "graphic": {
        "type": "barchart",
        "badge": "PART 3 GRAPHIC · RIDERSHIP CHART",
        "title": "Harborline Ferry Authority · Monthly Foot-Passenger Boardings",
        "subtitle": "Last Month's Ridership by Terminal",
        "unit": "Passengers (in thousands)",
        "maxValue": 100,
        "bars": [
          {
            "label": "North Pier",
            "value": 32
          },
          {
            "label": "Birch Isle",
            "value": 68
          },
          {
            "label": "South Quay",
            "value": 45
          },
          {
            "label": "East Point",
            "value": 84
          }
        ],
        "highlightBar": 1,
        "footnote": "Figures exclude commercial vehicles and freight ferries.",
        "bridgeNote": "They skip the busiest pier (84 thousand, already equipped with two kiosks) and select the next highest terminal at 68 thousand foot passengers, which maps on the chart to Birch Isle (never spoken aloud).",
        "jaBridgeNote": "最多の84,000人（East Point）はすでに券売機2台設置済みのため除外し、次に多い68,000人のターミナルを選ぶとグラフ上で Birch Isle（音声未発話）に一致します。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q59",
          "family": "f04-q59-ferry-kiosk-purpose",
          "number": 59,
          "evidenceTurn": 0,
          "prompt": "What are the speakers deciding?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "approved funds for one new express ticket kiosk... so we can pick the best pier",
          "skill": "part3.purpose.decision",
          "skillTag": "Main Purpose",
          "jaSkillTag": "会話の主旨",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Where to install a new ticket machine",
              "explain": "Correct: Matches choosing the best pier for one newly funded express ticket kiosk.",
              "jaExplain": "正解: 予算承認された新しい自動券売機をどの桟橋に設置するかを選定しています。",
              "explainMarks": [
                [
                  "best pier for one newly funded express ticket kiosk",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新しい自動券売機をどの桟橋に設置するか",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "When to add an extra morning ferry vessel",
              "explain": "Wrong: They discuss ticket queues and kiosks, not adding ferry boats.",
              "jaExplain": "誤り: フェリー増便の時刻ではなく、券売機の設置場所を話し合っています。",
              "explainMarks": [
                [
                  "not adding ferry boats",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フェリー増便の時刻ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "How much to raise foot-passenger ticket fares",
              "explain": "Wrong: Ticket pricing is never discussed; they review ridership numbers to place equipment.",
              "jaExplain": "誤り: 運賃値上げではなく、乗客データをもとに券売機の設置先を決めています。",
              "explainMarks": [
                [
                  "Ticket pricing is never discussed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "運賃値上げではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Which contractor to hire for pier repairs",
              "explain": "Trap: Echoes 'contractor', who is already hired for kiosk installation rather than pier repair.",
              "jaExplain": "罠: 業者はすでに決まっている券売機設置業者であり、桟橋修理の選定ではありません。",
              "explainMarks": [
                [
                  "already hired for kiosk installation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "桟橋修理の選定ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q60",
          "family": "f04-q60-ferry-graphic-terminal",
          "number": 60,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. Which terminal will receive the new ticket kiosk?",
          "correctKey": "C",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "The next highest terminal handled sixty-eight thousand foot passengers with only one staffed booth.",
          "skill": "part3.graphic.barchart-lookup",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (棒グラフ)",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "North Pier",
              "explain": "Wrong: North Pier recorded only 32 thousand passengers, the lowest bar on the chart.",
              "jaExplain": "誤り: North Pierは32,000人でグラフ内で最少のため該当しません。",
              "explainMarks": [
                [
                  "only 32 thousand passengers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "32,000人でグラフ内で最少",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "South Quay",
              "explain": "Wrong: South Quay had 45 thousand riders, below the 68 thousand terminal they selected.",
              "jaExplain": "誤り: South Quayは45,000人であり、選択した68,000人のターミナルではありません。",
              "explainMarks": [
                [
                  "45 thousand riders",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "45,000人",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Birch Isle",
              "explain": "Correct: Matches the bar at 68 thousand foot passengers, chosen because East Point already has two kiosks.",
              "jaExplain": "正解: 2番目に多い68,000人の棒に対応する Birch Isle が新設先に選ばれました。",
              "explainMarks": [
                [
                  "68 thousand foot passengers",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "68,000人の棒に対応する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "East Point",
              "explain": "Trap: East Point is the 84 thousand peak bar, explicitly ruled out because it got two kiosks last spring.",
              "jaExplain": "罠: 84,000人の最多バーですが、昨春すでに2台設置済みのため除外されました。",
              "explainMarks": [
                [
                  "explicitly ruled out",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに2台設置済みのため除外",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q61",
          "family": "f04-q61-ferry-man-next",
          "number": 61,
          "evidenceTurn": 4,
          "prompt": "What will the man do after returning to his desk?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "email the floor wiring diagram right after I get back to my desk",
          "skill": "part3.action.next-step",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Print updated ridership charts for Mr. Fletcher",
              "explain": "Wrong: He already printed last month's ridership totals before this meeting.",
              "jaExplain": "誤り: 乗客データ表はこの話し合いの前にすでに印刷済みです。",
              "explainMarks": [
                [
                  "already printed last month's ridership totals",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに印刷済み",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Visit the staffed booth to measure waiting lines",
              "explain": "Wrong: He is going back to his desk to send an email, not visiting the terminal.",
              "jaExplain": "誤り: 桟橋へ視察に行くのではなく、自席へ戻ってメールを送ります。",
              "explainMarks": [
                [
                  "not visiting the terminal",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自席へ戻ってメールを送ります",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Send electrical layout plans to the contractor",
              "explain": "Correct: Matches 'email the floor wiring diagram' to the kiosk contractor before lunch.",
              "jaExplain": "正解: 設置業者へ床の配線図（電気レイアウト）をメール送信するという約束と一致します。",
              "explainMarks": [
                [
                  "email the floor wiring diagram",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配線図（電気レイアウト）をメール送信する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Request funding for a second ticket machine",
              "explain": "Wrong: Mr. Fletcher approved funding for one kiosk; no second request is mentioned.",
              "jaExplain": "誤り: 2台目の追加予算申請については触れられていません。",
              "explainMarks": [
                [
                  "no second request is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "触れられていません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-11",
      "family": "f04-p3-11-freight-forwarder-table",
      "part": 3,
      "range": [
        62,
        64
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock04/f04-p3-11.mp3",
      "leadIn": "Questions 62 through 64 refer to the following conversation with three speakers and rate table.",
      "accents": [
        "CA",
        "US",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Sonia)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Derek and Kylie, Ms. Tessa Gibson needs Bluewater Cargo Dispatch to ship six hundred fifty kilograms of marine pumps from Vancouver to Rotterdam."
        },
        {
          "speaker": "Man (Derek)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "I spoke with her shipyard engineer today. Their dry-dock assembly starts in six days, so any transit option taking more than a week will arrive too late."
        },
        {
          "speaker": "Woman 2 (Kylie)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "On our rate sheet, six hundred fifty kilograms exceeds the two-day express limit, so we should book the five-day air-sea tier instead."
        },
        {
          "speaker": "Woman 1 (Sonia)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Good catch, Kylie. That meets both the weight cap and deadline. I will prepare the export customs declaration right now."
        },
        {
          "speaker": "Man (Derek)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "And I will call Ms. Gibson to confirm the rate and arrange warehouse crate pickup."
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 3 GRAPHIC · FREIGHT RATE TABLE",
        "title": "Bluewater Cargo Dispatch · Vancouver to Rotterdam",
        "subtitle": "Commercial Marine Equipment Service Tiers",
        "headers": [
          "Tier Code",
          "Transit Time",
          "Max Weight",
          "Flat Rate"
        ],
        "rows": [
          [
            "FX-10",
            "14 days",
            "2,000 kg",
            "$1,450"
          ],
          [
            "FX-20",
            "9 days",
            "1,500 kg",
            "$2,100"
          ],
          [
            "FX-30",
            "5 days",
            "800 kg",
            "$2,850"
          ],
          [
            "FX-40",
            "2 days",
            "400 kg",
            "$3,900"
          ]
        ],
        "highlightRow": 2,
        "footnote": "Rates exclude port insurance and customs brokerage fees.",
        "bridgeNote": "The 650 kg shipment exceeds FX-40's 400 kg limit, while the 6-day deadline rules out FX-10 (14 days) and FX-20 (9 days), leaving the 5-day tier: FX-30 (never spoken aloud).",
        "jaBridgeNote": "650kgの貨物は2日便（上限400kg）を超過し、6日以内の納期により14日便と9日便も除外されるため、5日便の FX-30（音声未発話）が正解です。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q62",
          "family": "f04-q62-derek-deadline-constraint",
          "number": 62,
          "evidenceTurn": 1,
          "prompt": "What does Derek point out about Ms. Gibson's shipment?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "dry-dock assembly starts in six days, so any transit option taking more than a week will arrive too late",
          "skill": "part3.3speaker.constraint",
          "skillTag": "Three-Speaker Tracking",
          "jaSkillTag": "3人会話の話者追跡",
          "patternId": "p3.three-speaker-tracking",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "The pumps require special wooden crates in Rotterdam.",
              "explain": "Wrong: Derek plans to arrange crate pickup from her Vancouver warehouse later; no special Rotterdam crating is mentioned.",
              "jaExplain": "誤り: ロッテルダムでの特殊木箱の要件はなく、バンクーバー倉庫からの集荷を手配します。",
              "explainMarks": [
                [
                  "no special Rotterdam crating is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "特殊木箱の要件はなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The cargo exceeds the company's two-ton maximum limit.",
              "explain": "Trap: The shipment is 650 kg, far below 2,000 kg; it only exceeds the 400 kg limit of FX-40.",
              "jaExplain": "罠: 貨物は650kgであり2トン未満です。超過するのは2日便の400kg上限のみです。",
              "explainMarks": [
                [
                  "far below 2,000 kg",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2トン未満",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The shipyard requested lower customs brokerage charges.",
              "explain": "Trap: Echoes 'customs brokerage fees' from the table footnote, never requested by the shipyard.",
              "jaExplain": "罠: 通関手数料は表の脚注にある語句であり、造船所からの値下げ要求ではありません。",
              "explainMarks": [
                [
                  "from the table footnote",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表の脚注にある語句",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The cargo must reach its destination within six days.",
              "explain": "Correct: Matches Derek's report that dry-dock assembly starts in six days, ruling out options over a week.",
              "jaExplain": "正解: 造船所の組立てが6日後に始まるため、6日以内の到着が必要だというデレクの指摘です。",
              "explainMarks": [
                [
                  "dry-dock assembly starts in six days",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6日以内の到着が必要",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q63",
          "family": "f04-q63-freight-graphic-tier",
          "number": 63,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. Which service tier will the speakers book?",
          "correctKey": "A",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "we should book the five-day air-sea tier instead",
          "skill": "part3.graphic.table-crossref",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (料金表)",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "FX-30",
              "explain": "Correct: The 5-day transit row holds up to 800 kg (fitting 650 kg within 6 days), which corresponds to FX-30.",
              "jaExplain": "正解: 所要5日・上限800kgで650kgと6日納期の双方を満たすサービスは FX-30 です。",
              "explainMarks": [
                [
                  "5-day transit row holds up to 800 kg",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "所要5日・上限800kg",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "FX-10",
              "explain": "Wrong: FX-10 takes 14 days, missing the 6-day dry-dock assembly start.",
              "jaExplain": "誤り: FX-10は14日かかるため、6日後の組立て開始に間に合いません。",
              "explainMarks": [
                [
                  "takes 14 days",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "14日かかるため",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "FX-20",
              "explain": "Wrong: FX-20 requires 9 days, which still misses the 6-day deadline.",
              "jaExplain": "誤り: FX-20は9日所要のため、6日以内の期限に間に合いません。",
              "explainMarks": [
                [
                  "requires 9 days",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "9日所要のため",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "FX-40",
              "explain": "Trap: FX-40 is fast enough at 2 days, but its 400 kg max weight cannot carry 650 kg.",
              "jaExplain": "罠: 2日便は速いものの最大重量が400kgのため、650kgのポンプは積載不可です。",
              "explainMarks": [
                [
                  "400 kg max weight cannot carry 650 kg",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大重量が400kgのため",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q64",
          "family": "f04-q64-sonia-next-action",
          "number": 64,
          "evidenceTurn": 3,
          "prompt": "What does Sonia say she will do next?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I will prepare the export customs declaration right now.",
          "skill": "part3.action.3speaker-attribution",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Call Ms. Gibson to confirm the shipping quote",
              "explain": "Trap: Speaker swap; Derek says he will phone Ms. Gibson to confirm the rate, not Sonia.",
              "jaExplain": "罠: ギブソン氏へ電話して料金確認を行うのはデレクであり、ソニアではありません。",
              "explainMarks": [
                [
                  "Derek says he will phone Ms. Gibson",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "料金確認を行うのはデレク",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Complete the export customs paperwork",
              "explain": "Correct: Directly paraphrases Sonia's commitment to 'prepare the export customs declaration right now'.",
              "jaExplain": "正解: すぐに輸出通関申告書を作成するというソニアの発言と一致します。",
              "explainMarks": [
                [
                  "prepare the export customs declaration",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "輸出通関申告書を作成する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Schedule a truck for warehouse pickup",
              "explain": "Trap: Speaker swap; Derek is the one arranging crate pickup from Ms. Gibson's warehouse.",
              "jaExplain": "罠: 倉庫からの木箱集荷を手配するのもデレクの担当です。",
              "explainMarks": [
                [
                  "Derek is the one arranging crate pickup",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木箱集荷を手配するのもデレクの担当",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Verify the updated marine insurance policy",
              "explain": "Trap: Echoes 'port insurance' from the graphic footnote, which is never assigned to Sonia.",
              "jaExplain": "罠: 港湾保険は表の脚注にあるだけで、ソニアが担当する作業ではありません。",
              "explainMarks": [
                [
                  "from the graphic footnote",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表の脚注にあるだけ",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-12",
      "family": "f04-p3-12-music-conservatory-floorplan",
      "part": 3,
      "range": [
        65,
        67
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-12.mp3",
      "leadIn": "Questions 65 through 67 refer to the following conversation and floor plan.",
      "accents": [
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Good afternoon, I am Victor Halvorsen. I need to reserve a rehearsal space at Linden Music Conservatory this Friday evening for a visiting brass quintet."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Welcome, Mr. Halvorsen. Our percussion vault has student exams Friday night, so I can book the open studio directly between the percussion vault and the sound booth."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Ideal, right across from the grand piano room. Will it fit large tuba and trombone cases?"
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Plenty of room, with double doors. Need any extra equipment?"
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Yes, five folding music stands, please."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Certainly. I will wheel a stand rack into the studio before five o'clock."
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 3 GRAPHIC · CONSERVATORY FLOOR PLAN",
        "title": "Linden Music Conservatory · Second-Floor Wing",
        "subtitle": "North Row: Rooms 201 to 203 · South Row: Rooms 204 to 206",
        "columns": 3,
        "cells": [
          {
            "code": "Room 201",
            "label": "Sheet Music Archive",
            "corridor": "North Hall"
          },
          {
            "code": "Room 202",
            "label": "Grand Piano Room",
            "corridor": "North Hall"
          },
          {
            "code": "Room 203",
            "label": "Instrument Repair",
            "corridor": "North Hall"
          },
          {
            "code": "Room 204",
            "label": "Percussion Vault",
            "corridor": "South Hall"
          },
          {
            "code": "Room 205",
            "label": "Open Rehearsal Studio",
            "corridor": "South Hall"
          },
          {
            "code": "Room 206",
            "label": "Sound Booth",
            "corridor": "South Hall"
          }
        ],
        "highlightCell": 4,
        "footnote": "Central corridor separates the North Row and South Row.",
        "bridgeNote": "The woman assigns the open studio directly between the Percussion Vault (Room 204) and the Sound Booth (Room 206), across the hall from the Grand Piano Room (Room 202), which maps to Room 205 (never spoken aloud).",
        "jaBridgeNote": "Percussion Vault（204）と Sound Booth（206）の間にあり、Grand Piano Room（202）の向かいに位置する Open Rehearsal Studio は Room 205（音声未発話）です。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q65",
          "family": "f04-q65-conservatory-visit-purpose",
          "number": 65,
          "evidenceTurn": 0,
          "prompt": "Why is Mr. Halvorsen speaking with the woman?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "reserve a rehearsal space at Linden Music Conservatory this Friday evening for a visiting brass quintet",
          "skill": "part3.purpose.booking",
          "skillTag": "Main Purpose",
          "jaSkillTag": "会話の主旨",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To have a damaged brass instrument repaired",
              "explain": "Trap: Echoes 'Instrument Repair' from Room 203 on the floor plan, not Mr. Halvorsen's purpose.",
              "jaExplain": "罠: 楽器修理は配置図203号室の名称であり、ハルボーセン氏の来訪目的ではありません。",
              "explainMarks": [
                [
                  "from Room 203 on the floor plan",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配置図203号室の名称",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To schedule a student percussion examination",
              "explain": "Trap: Student exams are the reason the percussion vault is already unavailable, not what he wants.",
              "jaExplain": "罠: 学生の打楽器試験は204号室が埋まっている理由であり、彼の依頼ではありません。",
              "explainMarks": [
                [
                  "reason the percussion vault is already unavailable",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "204号室が埋まっている理由",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To book a practice room for a musical group",
              "explain": "Correct: Matches reserving a rehearsal space this Friday evening for a visiting brass quintet.",
              "jaExplain": "正解: 来訪する金管五重奏団のため金曜夕方のリハーサル室を予約する用件と一致します。",
              "explainMarks": [
                [
                  "rehearsal space",
                  "answer"
                ],
                [
                  "visiting brass quintet",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金管五重奏団のため金曜夕方のリハーサル室を予約する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To borrow rare scores from the music archive",
              "explain": "Trap: Echoes 'Sheet Music Archive' from Room 201 on the graphic, never discussed in the dialogue.",
              "jaExplain": "罠: 楽譜アーカイブは配置図201号室の表記に過ぎず、会話では言及されません。",
              "explainMarks": [
                [
                  "never discussed in the dialogue",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会話では言及されません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q66",
          "family": "f04-q66-conservatory-graphic-room",
          "number": 66,
          "evidenceTurn": 1,
          "prompt": "Look at the graphic. Which room will the brass quintet use?",
          "correctKey": "D",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "the open studio directly between the percussion vault and the sound booth",
          "skill": "part3.graphic.floorplan-spatial",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (配置図)",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Room 202",
              "explain": "Trap: Room 202 is the Grand Piano Room directly across the corridor from their assigned space.",
              "jaExplain": "罠: Room 202は廊下を挟んだ向かい側のグランドピアノ室であり、予約した部屋ではありません。",
              "explainMarks": [
                [
                  "across the corridor from their assigned space",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "向かい側のグランドピアノ室",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Room 203",
              "explain": "Wrong: Room 203 is Instrument Repair on the North Row, not an open rehearsal space.",
              "jaExplain": "誤り: Room 203は北側の楽器修理室であり、リハーサル用スタジオではありません。",
              "explainMarks": [
                [
                  "Instrument Repair on the North Row",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "北側の楽器修理室",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Room 204",
              "explain": "Trap: Room 204 is the Percussion Vault, explicitly ruled out because of student exams.",
              "jaExplain": "罠: Room 204は打楽器保管室で、学生試験のため利用不可と明言されました。",
              "explainMarks": [
                [
                  "explicitly ruled out because of student exams",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "学生試験のため利用不可",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Room 205",
              "explain": "Correct: Room 205 (Open Rehearsal Studio) lies directly between Room 204 and Room 206, opposite Room 202.",
              "jaExplain": "正解: 打楽器室（204）と録音ブース（206）の間にあり202号室の向かいにあたる Room 205 が正解です。",
              "explainMarks": [
                [
                  "directly between Room 204 and Room 206",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Room 205 が正解です",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q67",
          "family": "f04-q67-conservatory-equipment-action",
          "number": 67,
          "evidenceTurn": 5,
          "prompt": "What does the woman agree to place in the studio?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I will wheel a stand rack into the studio before five o'clock.",
          "skill": "part3.action.request-fulfillment",
          "skillTag": "Speaker Next Action",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A set of padded instrument cases",
              "explain": "Trap: Echoes 'tuba and trombone cases', which the visiting musicians are bringing themselves.",
              "jaExplain": "罠: チューバやトロンボーンのケースは演奏者が持参するものであり、施設側が用意する品ではありません。",
              "explainMarks": [
                [
                  "visiting musicians are bringing themselves",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "演奏者が持参するもの",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A rack holding folding music stands",
              "explain": "Correct: Matches Mr. Halvorsen's request for five folding music stands and her promise to wheel a stand rack in.",
              "jaExplain": "正解: 折り畳み譜面台5本の要望に対し、5時前に譜面台ラックを運び入れる約束と一致します。",
              "explainMarks": [
                [
                  "five folding music stands",
                  "answer"
                ],
                [
                  "wheel a stand rack in",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "譜面台ラックを運び入れる約束",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A portable audio recording console",
              "explain": "Trap: Associated with the neighboring Sound Booth, never requested by the quintet.",
              "jaExplain": "罠: 隣の録音ブースからの連想であり、録音機材の依頼はありません。",
              "explainMarks": [
                [
                  "never requested by the quintet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "録音機材の依頼はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A printed schedule of Friday exams",
              "explain": "Wrong: Exams are happening in the percussion vault; no exam schedule is placed in their studio.",
              "jaExplain": "誤り: 試験予定表を部屋に置くという話は一切出てきません。",
              "explainMarks": [
                [
                  "no exam schedule is placed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "話は一切出てきません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p3-13",
      "family": "f04-p3-13-roaster-wholesale-coupon",
      "part": 3,
      "range": [
        68,
        70
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock04/f04-p3-13.mp3",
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
          "text": "Hello, this is Naomi Ishikawa at Willow Bakery. I would like to order four kilograms of espresso beans from Briarwood Roasters plus one pastry display case at six hundred twenty dollars."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Sure, Ms. Ishikawa. Our spring voucher lets you enter one code per invoice."
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Right. My four-kilogram coffee order falls short of the ten-kilogram bean minimum, so I cannot claim that twenty-five-dollar break."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Correct, though your display case easily clears the five-hundred-dollar threshold, so I will apply the sixty-dollar discount now."
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Great. Please also check whether lift-gate freight delivery is available next Wednesday morning so our staff avoids lifting the heavy glass unit."
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 3 GRAPHIC · WHOLESALE VOUCHER",
        "title": "Briarwood Roasters · Spring Wholesale Voucher",
        "subtitle": "Limit One Code Per Invoice · Valid Through June 30",
        "lines": [
          "BRIARWOOD ROASTERS · SPRING WHOLESALE VOUCHER",
          "$25 OFF Single-Origin Espresso Beans (Min. 10 kg · Code: BEAN25)",
          "$40 OFF Commercial Milk Steamers (Code: STEAM40)",
          "$60 OFF Pastry Display Cases (Min. $500 · Code: CASE60)",
          "FREE Filter Cartridge Pack on Water Softeners (Code: PURE00)"
        ],
        "highlightLine": 3,
        "footnote": "Discounts apply to equipment subtotal before freight charges.",
        "bridgeNote": "Ms. Ishikawa's 4 kg bean order misses the 10 kg minimum, while her $620 pastry display case exceeds the $500 minimum for the $60 discount, matching code CASE60 (never spoken aloud).",
        "jaBridgeNote": "エスプレッソ豆4kgは最低10kg条件を満たさず、620ドルのペストリー陳列ケースが500ドル以上の条件を満たして60ドル割引となるため、コード CASE60（音声未発話）が適用されます。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f04-q68",
          "family": "f04-q68-roaster-bean-minimum",
          "number": 68,
          "evidenceTurn": 2,
          "prompt": "Why does Ms. Ishikawa fail to qualify for the espresso bean discount?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "My four-kilogram coffee order falls short of the ten-kilogram bean minimum",
          "skill": "part3.detail.attribute-condition",
          "skillTag": "Specific Detail",
          "jaSkillTag": "条件の詳細確認",
          "patternId": "p3.attribute-what-is-said",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Her coffee order is below the required weight.",
              "explain": "Correct: Paraphrases that her 4 kg order falls short of the 10 kg minimum for the bean discount.",
              "jaExplain": "正解: 4kgの注文では最低条件の10kgに届かないため対象外だという発言の言い換えです。",
              "explainMarks": [
                [
                  "4 kg order falls short of the 10 kg minimum",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最低条件の10kgに届かない",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The single-origin beans are currently out of stock.",
              "explain": "Wrong: No stock shortage is mentioned; her order simply weighs less than 10 kilograms.",
              "jaExplain": "誤り: 豆の在庫切れではなく、注文量が最低基準に満たないことが理由です。",
              "explainMarks": [
                [
                  "No stock shortage is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在庫切れではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The spring wholesale voucher expired last month.",
              "explain": "Wrong: The coupon is valid through June 30, and she applies a different code from it today.",
              "jaExplain": "誤り: バウチャーは6月30日まで有効であり、別の割引コードを今回適用します。",
              "explainMarks": [
                [
                  "valid through June 30",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "6月30日まで有効",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The bean offer excludes new bakery accounts.",
              "explain": "Wrong: There is no restriction on account age; the only barrier is the 10 kg weight minimum.",
              "jaExplain": "誤り: 新規顧客除外といった規定はなく、重量条件のみが理由です。",
              "explainMarks": [
                [
                  "only barrier is the 10 kg weight minimum",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "重量条件のみが理由",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q69",
          "family": "f04-q69-roaster-graphic-code",
          "number": 69,
          "evidenceTurn": 3,
          "prompt": "Look at the graphic. Which promotional code will the man apply?",
          "correctKey": "C",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "your display case easily clears the five-hundred-dollar threshold, so I will apply the sixty-dollar discount",
          "skill": "part3.graphic.coupon-code",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (クーポン)",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "BEAN25",
              "explain": "Trap: BEAN25 requires at least 10 kg of espresso beans, which her 4 kg order does not meet.",
              "jaExplain": "罠: BEAN25は10kg以上が条件のため、4kgの注文では適用できません。",
              "explainMarks": [
                [
                  "requires at least 10 kg",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10kg以上が条件",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "STEAM40",
              "explain": "Wrong: STEAM40 is for commercial milk steamers, which Ms. Ishikawa is not buying.",
              "jaExplain": "誤り: STEAM40は業務用ミルクスチーマー対象で、今回の注文品ではありません。",
              "explainMarks": [
                [
                  "commercial milk steamers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "業務用ミルクスチーマー対象",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "CASE60",
              "explain": "Correct: Her $620 pastry display case exceeds the $500 minimum for the $60 discount, matching code CASE60.",
              "jaExplain": "正解: 620ドルのペストリー陳列ケースが500ドル以上の60ドル割引条件を満たすため CASE60 が正解です。",
              "explainMarks": [
                [
                  "exceeds the $500 minimum for the $60 discount",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "500ドル以上の60ドル割引条件を満たす",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "PURE00",
              "explain": "Wrong: PURE00 applies to water softeners, not pastry display cases or coffee beans.",
              "jaExplain": "誤り: PURE00は軟水器向け特典であり、陳列ケースには適用されません。",
              "explainMarks": [
                [
                  "applies to water softeners",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "軟水器向け特典",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q70",
          "family": "f04-q70-roaster-delivery-request",
          "number": 70,
          "evidenceTurn": 4,
          "prompt": "What does Ms. Ishikawa ask the man to verify?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "check whether lift-gate freight delivery is available next Wednesday morning",
          "skill": "part3.synthesis.closing-request",
          "skillTag": "Cross-Turn Synthesis",
          "jaSkillTag": "終盤の依頼確認",
          "patternId": "p3.cross-turn-synthesis",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Whether the glass case comes with spare shelves",
              "explain": "Wrong: Spare shelves are never mentioned; she asks about mechanized unloading for the heavy case.",
              "jaExplain": "誤り: 予備棚の付属ではなく、重いガラス製ケースの荷降ろし設備付き配送について尋ねています。",
              "explainMarks": [
                [
                  "Spare shelves are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予備棚の付属ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Whether a lift-equipped truck can deliver Wednesday",
              "explain": "Correct: Matches her request to check if lift-gate freight delivery is available next Wednesday morning.",
              "jaExplain": "正解: 来週水曜朝にリフトゲート付き貨物便を利用できるか確認してほしいという依頼と一致します。",
              "explainMarks": [
                [
                  "lift-gate freight delivery is available next Wednesday morning",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リフトゲート付き貨物便を利用できるか確認",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Whether freight fees qualify for the voucher code",
              "explain": "Trap: Echoes 'freight charges' from the coupon footnote, not what Ms. Ishikawa asks the man to check.",
              "jaExplain": "罠: 運賃への割引適用はクーポン脚注の内容であり、彼女が尋ねた事項ではありません。",
              "explainMarks": [
                [
                  "from the coupon footnote",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クーポン脚注の内容",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Whether bakery staff can collect the order early",
              "explain": "Wrong: She wants freight delivery with a lift gate so her staff does not have to lift the unit manually.",
              "jaExplain": "誤り: 店舗スタッフが引き取りに行くのではなく、リフト付き配送で負担を避けたいと述べています。",
              "explainMarks": [
                [
                  "wants freight delivery with a lift gate",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リフト付き配送で負担を避けたい",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    }
  ],
  "part4": [
    {
      "id": "f04-p4-01",
      "family": "f04-p4-01-optical-lab-voicemail",
      "part": 4,
      "range": [
        71,
        73
      ],
      "spoken_questions": true,
      "genre": "voicemail",
      "audioSrc": "audio/toeic/mock04/f04-p4-01.mp3",
      "leadIn": "Questions 71 through 73 refer to the following telephone message.",
      "accents": [
        "US"
      ],
      "turns": [
        {
          "speaker": "Elena Jarvis",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Hello Mr. Martin Delgado, this is Elena Jarvis calling from Clearview Optical Lab regarding your custom progressive titanium eyeglasses."
        },
        {
          "speaker": "Elena Jarvis",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Your prescription lenses passed final thickness inspection this morning, except our anti-glare coating machine required recalibration, pushing pickup to Thursday at three instead of tomorrow morning."
        },
        {
          "speaker": "Elena Jarvis",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "To apologize for the one-day delay, we are waiving your twenty-five-dollar custom fitting charge and including a protective hard travel case free of charge."
        },
        {
          "speaker": "Elena Jarvis",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "If you would prefer direct courier delivery to your office rather than visiting our Fifth Street clinic, please call our front desk before four o'clock today."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-monologue-zones",
      "questions": [
        {
          "id": "f04-q71",
          "family": "f04-q71-optical-voicemail-purpose",
          "number": 71,
          "evidenceTurn": 1,
          "prompt": "Why is Elena Jarvis calling Mr. Delgado?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "pushing pickup to Thursday at three instead of tomorrow morning",
          "skill": "part4.purpose.schedule-update",
          "skillTag": "Purpose of Message",
          "jaSkillTag": "留守電の主旨",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To request an updated prescription from his eye doctor",
              "explain": "Wrong: His prescription lenses already passed final inspection; no new prescription is needed.",
              "jaExplain": "誤り: 処方レンズ自体は検査を通過済みであり、新しい処方箋を求める連絡ではありません。",
              "explainMarks": [
                [
                  "already passed final inspection",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "検査を通過済み",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To ask him to choose a different titanium frame",
              "explain": "Wrong: His titanium frames are already in production; only the coating step caused a delay.",
              "jaExplain": "誤り: フレーム変更の依頼ではなく、防眩コーティング機の再調整による遅延連絡です。",
              "explainMarks": [
                [
                  "coating step caused a delay",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遅延連絡",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To inform him of a delay in his eyewear order",
              "explain": "Correct: She calls to notify him that recalibrating the coating machine moved pickup from tomorrow morning to Thursday afternoon.",
              "jaExplain": "正解: コーティング機の再調整により眼鏡の受け取りが明日朝から木曜午後へ遅れることを伝えています。",
              "explainMarks": [
                [
                  "moved pickup from tomorrow morning to Thursday afternoon",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "眼鏡の受け取りが明日朝から木曜午後へ遅れる",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To remind him about an eye exam at Fifth Street",
              "explain": "Trap: Echoes 'Fifth Street clinic', which is where he can pick up his glasses, not an eye exam.",
              "jaExplain": "罠: 5番街クリニックは眼鏡の受け取り場所であり、視力検査のリマインドではありません。",
              "explainMarks": [
                [
                  "where he can pick up his glasses",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "眼鏡の受け取り場所",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q72",
          "family": "f04-q72-optical-compensation",
          "number": 72,
          "evidenceTurn": 2,
          "prompt": "What does Clearview Optical Lab offer because of the delay?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "waiving your twenty-five-dollar custom fitting charge and including a protective hard travel case free of charge",
          "skill": "part4.detail.compensation",
          "skillTag": "Apology & Compensation",
          "jaSkillTag": "お詫びと補償",
          "patternId": "p4.problem-apology-compensation",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A waived fitting fee and a complimentary case",
              "explain": "Correct: Matches waiving the $25 fitting charge and including a protective hard travel case for free.",
              "jaExplain": "正解: 25ドルの調整料を免除し、保護用ハードケースを無料進呈するという補償内容と一致します。",
              "explainMarks": [
                [
                  "waiving the $25 fitting charge",
                  "answer"
                ],
                [
                  "protective hard travel case for free",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "25ドルの調整料を免除し、保護用ハードケースを無料進呈する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A twenty-five-percent discount on lens coating",
              "explain": "Trap: Distorts 'twenty-five-dollar custom fitting charge' into a percentage discount on coating.",
              "jaExplain": "罠: 25ドルは調整料の免除額であり、コーティング代の25%割引ではありません。",
              "explainMarks": [
                [
                  "Distorts 'twenty-five-dollar custom fitting charge'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "調整料の免除額",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A spare pair of reading glasses for travel",
              "explain": "Trap: Echoes 'travel' from 'hard travel case', not an extra pair of reading glasses.",
              "jaExplain": "罠: 無料提供されるのは旅行用ハードケースであり、予備の老眼鏡ではありません。",
              "explainMarks": [
                [
                  "hard travel case",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "旅行用ハードケース",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A free thickness inspection on his old frames",
              "explain": "Trap: Echoes 'thickness inspection', which his new lenses already completed this morning.",
              "jaExplain": "罠: 厚み検査は新しいレンズですでに完了した工程であり、補償特典ではありません。",
              "explainMarks": [
                [
                  "already completed this morning",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに完了した工程",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q73",
          "family": "f04-q73-optical-callback-condition",
          "number": 73,
          "evidenceTurn": 3,
          "prompt": "Why should Mr. Delgado call the front desk before four o'clock today?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "If you would prefer direct courier delivery to your office rather than visiting our Fifth Street clinic, please call our front desk before four o'clock today.",
          "skill": "part4.conditional.action",
          "skillTag": "Conditional Instruction",
          "jaSkillTag": "条件付きの指示",
          "patternId": "p4.conditional-exception",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To confirm his Thursday afternoon clinic appointment",
              "explain": "Wrong: He only needs to call if he wants courier delivery instead of clinic pickup.",
              "jaExplain": "誤り: 来店予約の確認ではなく、店舗受け取りの代わりに宅配を希望する場合のみ電話します。",
              "explainMarks": [
                [
                  "only needs to call if he wants courier delivery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "宅配を希望する場合のみ電話",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To pay the remaining balance on his eyeglasses",
              "explain": "Wrong: Payment by phone is never mentioned in the voicemail.",
              "jaExplain": "誤り: 残金の電話決済については留守電内で触れられていません。",
              "explainMarks": [
                [
                  "Payment by phone is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To select a color for his protective travel case",
              "explain": "Wrong: No case color choice is requested; the call is solely to switch to office courier delivery.",
              "jaExplain": "誤り: ケースの色選択ではなく、職場への宅配便手配を依頼するための折り返しです。",
              "explainMarks": [
                [
                  "No case color choice is requested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ケースの色選択ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To arrange courier delivery to his workplace",
              "explain": "Correct: Matches 'prefer direct courier delivery to your office rather than visiting our Fifth Street clinic'.",
              "jaExplain": "正解: 来店ではなくオフィスへの直接宅配便を希望する場合に4時までに電話するよう案内しています。",
              "explainMarks": [
                [
                  "direct courier delivery to your office",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オフィスへの直接宅配便を希望する場合",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-02",
      "family": "f04-p4-02-rail-terminal-announcement",
      "part": 4,
      "range": [
        74,
        76
      ],
      "spoken_questions": true,
      "genre": "announcement",
      "audioSrc": "audio/toeic/mock04/f04-p4-02.mp3",
      "leadIn": "Questions 74 through 76 refer to the following announcement.",
      "accents": [
        "UK"
      ],
      "turns": [
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Attention Midland Coast Rail passengers traveling on the nine-fifteen express service to Kingsbridge Central."
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Due to unscheduled signal maintenance near Ashford Junction, this train will now depart from Platform Nine instead of Platform Four, with boarding beginning in ten minutes."
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "The escalator to the north concourse is out of service until noon. Travelers with wheeled suitcases or pushchairs should use the wide lift beside the ticket office to cross the upper footbridge."
        },
        {
          "speaker": "Station Announcer",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "To thank you for your patience, complimentary hot-drink vouchers may be collected at the main information desk by presenting your express ticket."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f04-q74",
          "family": "f04-q74-rail-platform-revision",
          "number": 74,
          "evidenceTurn": 1,
          "prompt": "What change is announced for the 9:15 express train?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "this train will now depart from Platform Nine instead of Platform Four",
          "skill": "part4.revision.platform-change",
          "skillTag": "Schedule Revision",
          "jaSkillTag": "直前の変更点",
          "patternId": "p4.midtalk-revision",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Its final destination has changed to Ashford Junction.",
              "explain": "Trap: Ashford Junction is where signal maintenance is occurring; the destination remains Kingsbridge Central.",
              "jaExplain": "罠: アシュフォード分岐点は信号保守が行われている場所であり、終点はキングスブリッジ中央のままです。",
              "explainMarks": [
                [
                  "where signal maintenance is occurring",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "信号保守が行われている場所",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Its departure platform has moved to Platform Nine.",
              "explain": "Correct: Matches 'depart from Platform Nine instead of Platform Four' due to signal maintenance.",
              "jaExplain": "正解: 信号保守のため出発ホームが4番線から9番線へ変更になったという案内と一致します。",
              "explainMarks": [
                [
                  "depart from Platform Nine instead of Platform Four",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出発ホームが4番線から9番線へ変更",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Its departure time has been pushed back until noon.",
              "explain": "Trap: Noon is when the north concourse escalator reopens; boarding for the train begins in ten minutes.",
              "jaExplain": "罠: 正午はエスカレーターの復旧予定であり、列車の乗車開始は10分後です。",
              "explainMarks": [
                [
                  "escalator reopens",
                  "trap"
                ],
                [
                  "boarding for the train begins in ten minutes",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エスカレーターの復旧予定",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its express service has been replaced by shuttle buses.",
              "explain": "Wrong: No replacement bus is mentioned; the train still departs from Platform Nine.",
              "jaExplain": "誤り: 代行バスへの振り替えはなく、列車は9番線から出発します。",
              "explainMarks": [
                [
                  "No replacement bus is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代行バスへの振り替えはなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q75",
          "family": "f04-q75-rail-escalator-intention",
          "number": 75,
          "evidenceTurn": 2,
          "prompt": "Why does the speaker say, \"The escalator to the north concourse is out of service until noon\"?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "The escalator to the north concourse is out of service until noon.",
          "skill": "part4.intention.direct-routing",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p4.implied-intention-quote",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To warn passengers that Platform Four is closed",
              "explain": "Wrong: Platform Four was changed due to signal maintenance, not because of the broken escalator.",
              "jaExplain": "誤り: 4番線変更の理由は信号保守であり、エスカレーター停止とは別件です。",
              "explainMarks": [
                [
                  "changed due to signal maintenance",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "理由は信号保守",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To explain why the ticket office has long lines",
              "explain": "Trap: Echoes 'ticket office', which is merely the landmark beside the wide lift.",
              "jaExplain": "罠: 切符売場はエレベーター横の目印として挙げられただけで、混雑の理由ではありません。",
              "explainMarks": [
                [
                  "merely the landmark beside the wide lift",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エレベーター横の目印",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To apologize for delays on the afternoon express",
              "explain": "Wrong: The announcement addresses the 9:15 morning express, not an afternoon train.",
              "jaExplain": "誤り: 案内対象は午前9時15分の急行であり、午後の列車への謝罪ではありません。",
              "explainMarks": [
                [
                  "addresses the 9:15 morning express",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午前9時15分の急行",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To guide travelers with luggage toward an elevator",
              "explain": "Correct: Explains why passengers carrying wheeled suitcases or pushchairs should use the wide lift beside the ticket office.",
              "jaExplain": "正解: エスカレーター停止を理由に、スーツケースやベビーカー利用者を切符売場横のエレベーターへ誘導しています。",
              "explainMarks": [
                [
                  "use the wide lift beside the ticket office",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エレベーターへ誘導しています",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q76",
          "family": "f04-q76-rail-voucher-action",
          "number": 76,
          "evidenceTurn": 3,
          "prompt": "How can passengers obtain a complimentary hot-drink voucher?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "collected at the main information desk by presenting your express ticket",
          "skill": "part4.listener.action-requirement",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手の行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "By showing their train ticket at the information desk",
              "explain": "Correct: Matches 'collected at the main information desk by presenting your express ticket'.",
              "jaExplain": "正解: 総合案内所で急行乗車券を提示すると無料ホットドリンク券を受け取れるという案内と一致します。",
              "explainMarks": [
                [
                  "main information desk by presenting your express ticket",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "総合案内所で急行乗車券を提示する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By asking a train conductor on Platform Nine",
              "explain": "Wrong: Vouchers are distributed at the main information desk, not by a conductor on the platform.",
              "jaExplain": "誤り: ホーム上の車掌ではなく、総合案内所で引き換える必要があります。",
              "explainMarks": [
                [
                  "distributed at the main information desk",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "総合案内所で引き換える",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By registering their booking code at the ticket office",
              "explain": "Trap: Echoes 'ticket office', which is only cited to locate the wide lift.",
              "jaExplain": "罠: 切符売場はエレベーターの位置案内で登場しただけで、引換場所ではありません。",
              "explainMarks": [
                [
                  "only cited to locate the wide lift",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エレベーターの位置案内",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By scanning a QR code on the north footbridge",
              "explain": "Wrong: No QR code or digital scan is mentioned anywhere in the announcement.",
              "jaExplain": "誤り: QRコードのスキャンについては一切言及されていません。",
              "explainMarks": [
                [
                  "No QR code or digital scan is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一切言及されていません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-03",
      "family": "f04-p4-03-radio-traffic-market-broadcast",
      "part": 4,
      "range": [
        77,
        79
      ],
      "spoken_questions": true,
      "genre": "broadcast",
      "audioSrc": "audio/toeic/mock04/f04-p4-03.mp3",
      "leadIn": "Questions 77 through 79 refer to the following radio broadcast.",
      "accents": [
        "CA"
      ],
      "turns": [
        {
          "speaker": "Tara Keller",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Good morning, this is Tara Keller with your eight o'clock CKFM Morning Drive traffic and community update."
        },
        {
          "speaker": "Tara Keller",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Commuters driving downtown should steer clear of the Northshore Suspension Bridge, where road crews closed two southbound lanes after a gravel truck lost part of its load near the center span."
        },
        {
          "speaker": "Tara Keller",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Southbound traffic is already backed up two kilometers, so we recommend taking the Oak Street tunnel or the cross-harbor passenger ferry until cleanup wraps up around ten."
        },
        {
          "speaker": "Tara Keller",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "In community news, clear skies arrive this afternoon just in time for the Riverbend Farmers Market, which runs until seven tonight with free shuttle vans departing Civic Square every fifteen minutes."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-stamina-accents",
      "questions": [
        {
          "id": "f04-q77",
          "family": "f04-q77-bridge-closure-cause",
          "number": 77,
          "evidenceTurn": 1,
          "prompt": "Why are two lanes closed on the Northshore Suspension Bridge?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "a gravel truck lost part of its load near the center span",
          "skill": "part4.detail.cause-paraphrase",
          "skillTag": "Paraphrased Detail",
          "jaSkillTag": "原因の言い換え",
          "patternId": "p4.detail-paraphrase",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Crews are repainting the central bridge cables.",
              "explain": "Wrong: Road crews are cleaning up spilled cargo, not repainting bridge cables.",
              "jaExplain": "誤り: ケーブルの塗り替えではなく、路上にこぼれた砂利の撤去作業による車線規制です。",
              "explainMarks": [
                [
                  "cleaning up spilled cargo",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "砂利の撤去作業",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "High morning winds damaged the suspension deck.",
              "explain": "Wrong: Weather damage is never mentioned; skies are even clearing this afternoon.",
              "jaExplain": "誤り: 強風による橋面の損傷ではなく、トラックの積荷落下が原因です。",
              "explainMarks": [
                [
                  "Weather damage is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "強風による橋面の損傷ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A commercial vehicle spilled cargo onto the roadway.",
              "explain": "Correct: Paraphrases 'a gravel truck lost part of its load near the center span'.",
              "jaExplain": "正解: 砂利トラックが橋中央付近で積荷の一部を落としたという原因の正確な言い換えです。",
              "explainMarks": [
                [
                  "gravel truck lost part of its load",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "砂利トラックが橋中央付近で積荷の一部を落とした",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Shuttle vans blocked the southbound entry ramp.",
              "explain": "Trap: Echoes 'shuttle vans', which serve the Riverbend Farmers Market later in the day.",
              "jaExplain": "罠: シャトルバンは午後のファーマーズマーケット向けの無料送迎便であり、渋滞の原因ではありません。",
              "explainMarks": [
                [
                  "serve the Riverbend Farmers Market",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ファーマーズマーケット向けの無料送迎便",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q78",
          "family": "f04-q78-radio-commuter-advice",
          "number": 78,
          "evidenceTurn": 2,
          "prompt": "What does Tara Keller advise downtown commuters to do?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "recommend taking the Oak Street tunnel or the cross-harbor passenger ferry",
          "skill": "part4.listener.recommendation",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手への助言",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Wait at Civic Square until ten o'clock",
              "explain": "Trap: Mixes 'Civic Square' (market shuttle stop) with 'ten' (when bridge cleanup ends).",
              "jaExplain": "罠: シビック広場はマーケット送迎バスの発着地であり、10時まで待つよう助言してはいません。",
              "explainMarks": [
                [
                  "Mixes 'Civic Square'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "マーケット送迎バスの発着地",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Use an alternate tunnel or ferry route",
              "explain": "Correct: Matches recommending 'the Oak Street tunnel or the cross-harbor passenger ferry' during cleanup.",
              "jaExplain": "正解: 清掃が終わるまでオーク通りトンネルか対岸フェリーを利用するよう勧めています。",
              "explainMarks": [
                [
                  "Oak Street tunnel or the cross-harbor passenger ferry",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オーク通りトンネルか対岸フェリーを利用する",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Drive along the northbound bridge detour",
              "explain": "Wrong: She tells drivers to steer clear of the bridge altogether rather than take a northbound lane.",
              "jaExplain": "誤り: 橋自体を避けるよう伝えており、北行き車線への迂回は案内していません。",
              "explainMarks": [
                [
                  "steer clear of the bridge altogether",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "橋自体を避けるよう伝えており",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Board a shuttle van near the riverfront",
              "explain": "Trap: The free shuttle vans run from Civic Square for afternoon farmers market visitors, not morning commuters.",
              "jaExplain": "罠: 無料シャトルは午後のマーケット来場者向けであり、朝の通勤迂回策ではありません。",
              "explainMarks": [
                [
                  "afternoon farmers market visitors",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午後のマーケット来場者向け",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q79",
          "family": "f04-q79-farmers-market-benefit",
          "number": 79,
          "evidenceTurn": 3,
          "prompt": "What is offered to visitors attending the Riverbend Farmers Market?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "free shuttle vans departing Civic Square every fifteen minutes",
          "skill": "part4.offer.benefit",
          "skillTag": "Feature & Benefit",
          "jaSkillTag": "提供サービスの特徴",
          "patternId": "p4.offer-feature-benefit",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Complimentary umbrellas in case of rain",
              "explain": "Wrong: Clear skies are forecast this afternoon; no umbrellas are offered.",
              "jaExplain": "誤り: 午後は晴天の予報であり、傘の無料貸し出しには言及していません。",
              "explainMarks": [
                [
                  "Clear skies are forecast",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "午後は晴天の予報",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Discounted evening passes for harbor ferries",
              "explain": "Trap: Echoes 'ferry' from the morning traffic segment, unrelated to the farmers market.",
              "jaExplain": "罠: フェリーは朝の交通情報で出た迂回ルートであり、マーケット割引特典ではありません。",
              "explainMarks": [
                [
                  "morning traffic segment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "朝の交通情報で出た迂回ルート",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Extended shopping hours until ten tonight",
              "explain": "Trap: Borrows 'ten' from the morning road cleanup time; the market closes at seven tonight.",
              "jaExplain": "罠: 10時は橋の清掃終了時刻であり、マーケットの営業は今夜7時までです。",
              "explainMarks": [
                [
                  "market closes at seven tonight",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今夜7時まで",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Regular free van transit from Civic Square",
              "explain": "Correct: Matches 'free shuttle vans departing Civic Square every fifteen minutes'.",
              "jaExplain": "正解: シビック広場から15分間隔で出る無料シャトルバンの運行と一致します。",
              "explainMarks": [
                [
                  "free shuttle vans departing Civic Square every fifteen minutes",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "シビック広場から15分間隔で出る無料シャトルバン",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-04",
      "family": "f04-p4-04-coworking-studio-ad",
      "part": 4,
      "range": [
        80,
        82
      ],
      "spoken_questions": true,
      "genre": "advertisement",
      "audioSrc": "audio/toeic/mock04/f04-p4-04.mp3",
      "leadIn": "Questions 80 through 82 refer to the following advertisement.",
      "accents": [
        "AU"
      ],
      "turns": [
        {
          "speaker": "Radio Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Tired of taking important client calls from crowded coffee shops? Discover Deskcraft Shared Studios, designed by acoustic specialist Ms. Claire Emerson right beside Central Station."
        },
        {
          "speaker": "Radio Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Our flexible day passes provide remote workers and independent creators with soundproof video booths, fiber internet, and a fully equipped podcast suite with zero long-term contracts."
        },
        {
          "speaker": "Radio Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "During our grand opening month, anyone who schedules a studio tour on our website receives two complimentary workdays plus free locker access."
        },
        {
          "speaker": "Radio Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Visit deskcraftstudios.org today to pick your preferred tour time, inspect our private booths in person, and claim a calmer, more productive workday."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-stamina-accents",
      "questions": [
        {
          "id": "f04-q80",
          "family": "f04-q80-coworking-target-audience",
          "number": 80,
          "evidenceTurn": 1,
          "prompt": "Who is this advertisement primarily aimed at?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "provide remote workers and independent creators with soundproof video booths",
          "skill": "part4.audience.inference",
          "skillTag": "Target Audience",
          "jaSkillTag": "広告の対象層",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Coffee shop owners renovating their seating areas",
              "explain": "Trap: Echoes 'coffee shops', mentioned only as a noisy alternative listeners want to avoid.",
              "jaExplain": "罠: コーヒーショップは騒がしい作業場所の例として出ただけで、カフェ経営者向けの広告ではありません。",
              "explainMarks": [
                [
                  "noisy alternative listeners want to avoid",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "騒がしい作業場所の例",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Acoustic engineers looking for consulting jobs",
              "explain": "Trap: Acoustic specialist Ms. Claire Emerson designed the space; the ad is not recruiting engineers.",
              "jaExplain": "罠: 音響専門家のエマーソン氏は施設の設計者であり、求人広告ではありません。",
              "explainMarks": [
                [
                  "designed the space",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "施設の設計者",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Commuters needing long-term railway station parking",
              "explain": "Trap: Echoes 'Central Station', used only to describe the studio's convenient location.",
              "jaExplain": "罠: 中央駅は立地の良さを示すだけで、駅駐車場の長期契約広告ではありません。",
              "explainMarks": [
                [
                  "describe the studio's convenient location",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "立地の良さを示すだけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Independent professionals seeking quiet workspaces",
              "explain": "Correct: Paraphrases 'remote workers and independent creators' tired of noisy cafes.",
              "jaExplain": "正解: 静かな作業環境を求めるリモートワーカーや独立クリエイターに向けた広告です。",
              "explainMarks": [
                [
                  "remote workers and independent creators",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リモートワーカーや独立クリエイター",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q81",
          "family": "f04-q81-coworking-opening-offer",
          "number": 81,
          "evidenceTurn": 2,
          "prompt": "What special offer is available during the grand opening month?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "receives two complimentary workdays plus free locker access",
          "skill": "part4.offer.promotion",
          "skillTag": "Promotional Offer",
          "jaSkillTag": "特典の内容",
          "patternId": "p4.offer-feature-benefit",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Two free workdays and complimentary locker use",
              "explain": "Correct: Matches 'two complimentary workdays plus free locker access' for grand opening tour bookings.",
              "jaExplain": "正解: 開業記念月間に見学予約した人に2日分の無料利用とロッカー無料利用が付く特典と一致します。",
              "explainMarks": [
                [
                  "two complimentary workdays plus free locker access",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2日分の無料利用とロッカー無料利用",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Free podcast editing by an acoustic specialist",
              "explain": "Wrong: A podcast recording suite is part of the day pass, not free editing services.",
              "jaExplain": "誤り: ポッドキャスト収録室は設備に含まれますが、無料の編集代行特典はありません。",
              "explainMarks": [
                [
                  "not free editing services",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料の編集代行特典はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Half-price rates on annual workspace contracts",
              "explain": "Trap: The ad explicitly highlights 'zero long-term contracts', not discounted annual leases.",
              "jaExplain": "罠: 長期契約不要が売りであり、年間契約の半額割引ではありません。",
              "explainMarks": [
                [
                  "zero long-term contracts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "長期契約不要",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Unlimited specialty drinks from an on-site cafe",
              "explain": "Wrong: No on-site cafe or free drinks are mentioned in the advertisement.",
              "jaExplain": "誤り: 施設内カフェや無料ドリンク提供については触れられていません。",
              "explainMarks": [
                [
                  "No on-site cafe or free drinks are mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "触れられていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q82",
          "family": "f04-q82-coworking-claim-action",
          "number": 82,
          "evidenceTurn": 3,
          "prompt": "How can listeners receive the opening-month promotion?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "schedules a studio tour on our website... Visit deskcraftstudios.org today",
          "skill": "part4.listener.action-step",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手の行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "By stopping by Central Station without an appointment",
              "explain": "Wrong: Listeners must book a tour online first rather than walking in unannounced.",
              "jaExplain": "誤り: 予約なしの飛び込み訪問ではなく、ウェブサイトから事前見学予約が必要です。",
              "explainMarks": [
                [
                  "book a tour online first",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ウェブサイトから事前見学予約",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By mentioning the radio station at reception",
              "explain": "Wrong: No radio promo code is mentioned; qualification requires scheduling a tour online.",
              "jaExplain": "誤り: ラジオ局名を伝える特典ではなく、オンラインでの見学予約が条件です。",
              "explainMarks": [
                [
                  "No radio promo code is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オンラインでの見学予約が条件",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By reserving a facility tour online",
              "explain": "Correct: Matches 'anyone who schedules a studio tour on our website' at deskcraftstudios.org.",
              "jaExplain": "正解: 公式ウェブサイトからスタジオ見学を予約することで特典を受けられます。",
              "explainMarks": [
                [
                  "schedules a studio tour on our website",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "公式ウェブサイトからスタジオ見学を予約する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By purchasing a bundle of ten day passes",
              "explain": "Wrong: No multi-pass purchase is required; simply booking a tour online unlocks the offer.",
              "jaExplain": "誤り: 10日分の回数券購入は不要で、オンライン見学予約だけで対象になります。",
              "explainMarks": [
                [
                  "No multi-pass purchase is required",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "回数券購入は不要",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-05",
      "family": "f04-p4-05-textile-mill-tour-guide",
      "part": 4,
      "range": [
        83,
        85
      ],
      "spoken_questions": true,
      "genre": "tour-guide",
      "audioSrc": "audio/toeic/mock04/f04-p4-05.mp3",
      "leadIn": "Questions 83 through 85 refer to the following tour guide talk.",
      "accents": [
        "UK"
      ],
      "turns": [
        {
          "speaker": "Freya Gallagher",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Welcome to the weaving hall of the Cromwell Woolen Mill Museum. I am Freya Gallagher, and today we will explore how Mr. Thomas Fleming's water-powered looms transformed nineteenth-century textile production."
        },
        {
          "speaker": "Freya Gallagher",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Before we walk onto the raised timber catwalk, please place large backpacks in the hallway cubbies and switch camera flashes off to protect our antique fabric samples."
        },
        {
          "speaker": "Freya Gallagher",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "You may also want to take a pair of foam earplugs from the tray beside me. These historic power looms reach nearly ninety decibels once the live demonstration starts."
        },
        {
          "speaker": "Freya Gallagher",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "As soon as the five-minute weaving demo finishes, we will head upstairs to our hands-on spinning workshop before wrapping up in the museum bookshop."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f04-q83",
          "family": "f04-q83-mill-visitor-instruction",
          "number": 83,
          "evidenceTurn": 1,
          "prompt": "What are visitors asked to do before stepping onto the timber catwalk?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "place large backpacks in the hallway cubbies and switch camera flashes off",
          "skill": "part4.detail.visitor-rules",
          "skillTag": "Paraphrased Detail",
          "jaSkillTag": "詳細の言い換え",
          "patternId": "p4.detail-paraphrase",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Leave all personal cameras at the front counter",
              "explain": "Trap: Cameras are allowed as long as visitors switch camera flashes off.",
              "jaExplain": "罠: カメラ自体は持ち込み可能であり、求められているのはフラッシュを切ることです。",
              "explainMarks": [
                [
                  "switch camera flashes off",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フラッシュを切ること",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Store bulky bags and disable camera flashes",
              "explain": "Correct: Paraphrases placing large backpacks in hallway cubbies and switching camera flashes off.",
              "jaExplain": "正解: 大きなリュックを棚に預け、カメラのフラッシュを切るよう求める指示の言い換えです。",
              "explainMarks": [
                [
                  "large backpacks in hallway cubbies",
                  "answer"
                ],
                [
                  "switching camera flashes off",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大きなリュックを棚に預け、カメラのフラッシュを切る",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Sign a safety waiver for the water wheel",
              "explain": "Wrong: No safety waiver is mentioned; she only mentions water-powered looms in historical context.",
              "jaExplain": "誤り: 安全誓約書への署名については案内されていません。",
              "explainMarks": [
                [
                  "No safety waiver is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "案内されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Pick up wool thread packets for the workshop",
              "explain": "Wrong: The hands-on workshop comes later upstairs; on the tray now are foam earplugs.",
              "jaExplain": "誤り: 今トレイに用意されているのは耳栓であり、羊毛糸の配布ではありません。",
              "explainMarks": [
                [
                  "on the tray now are foam earplugs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "用意されているのは耳栓",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q84",
          "family": "f04-q84-mill-decibels-intention",
          "number": 84,
          "evidenceTurn": 2,
          "prompt": "Why does Freya Gallagher say, \"These historic power looms reach nearly ninety decibels once the live demonstration starts\"?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "These historic power looms reach nearly ninety decibels once the live demonstration starts.",
          "skill": "part4.intention.safety-rationale",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p4.implied-intention-quote",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To warn guests not to touch the moving machinery",
              "explain": "Wrong: Ninety decibels refers to noise volume, supporting her advice to take foam earplugs.",
              "jaExplain": "誤り: 90デシベルは騒音レベルの話であり、機械に触らないよう警告しているわけではありません。",
              "explainMarks": [
                [
                  "Ninety decibels refers to noise volume",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "騒音レベルの話",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To explain why the demonstration lasts only five minutes",
              "explain": "Wrong: She mentions the five-minute length in the next sentence when previewing the tour schedule, not here.",
              "jaExplain": "誤り: 5分間の実演時間は次の文で予定を述べる際に出ており、この発言の意図ではありません。",
              "explainMarks": [
                [
                  "previewing the tour schedule, not here",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "この発言の意図ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To encourage visitors to use the complimentary earplugs",
              "explain": "Correct: Right after pointing out the tray of foam earplugs, she cites 90 decibels to show why ear protection is wise.",
              "jaExplain": "正解: 直前の耳栓の案内に続けて90デシベルという大音量を示し、耳栓の着用を勧めています。",
              "explainMarks": [
                [
                  "show why ear protection is wise",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "耳栓の着用を勧めています",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To note that she will pause commentary during the demo",
              "explain": "Wrong: She never mentions pausing commentary; her immediate context is taking foam earplugs from the tray.",
              "jaExplain": "誤り: 解説中断の予告ではなく、直前の耳栓トレイの利用理由を補足しています。",
              "explainMarks": [
                [
                  "immediate context is taking foam earplugs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "耳栓トレイの利用理由を補足",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q85",
          "family": "f04-q85-mill-next-stop",
          "number": 85,
          "evidenceTurn": 3,
          "prompt": "Where will the group go immediately after the loom demonstration?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "we will head upstairs to our hands-on spinning workshop before wrapping up in the museum bookshop",
          "skill": "part4.sequence.next-stop",
          "skillTag": "Next Sequence",
          "jaSkillTag": "次の進行予定",
          "patternId": "p4.speaker-next-sequence",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To an upstairs spinning activity room",
              "explain": "Correct: Matches 'head upstairs to our hands-on spinning workshop' right after the demo ends.",
              "jaExplain": "正解: 実演直後に上の階の体験型糸紡ぎワークショップへ向かうという順序と一致します。",
              "explainMarks": [
                [
                  "head upstairs to our hands-on spinning workshop",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "上の階の体験型糸紡ぎワークショップへ向かう",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To the museum bookshop near the exit",
              "explain": "Trap: Order trap; the museum bookshop is the final stop AFTER the upstairs spinning workshop.",
              "jaExplain": "罠: 順序ひっかけで、ミュージアム書店は糸紡ぎワークショップの後に立ち寄る最終地点です。",
              "explainMarks": [
                [
                  "final stop AFTER the upstairs spinning workshop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "糸紡ぎワークショップの後に立ち寄る最終地点",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To the outdoor water wheel overlook",
              "explain": "Trap: Echoes 'water-powered looms', not a scheduled stop after the demonstration.",
              "jaExplain": "罠: 水力織機という歴史説明からの誤連想で、屋外見学の予定はありません。",
              "explainMarks": [
                [
                  "not a scheduled stop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋外見学の予定はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To the hallway cubbies to collect bags",
              "explain": "Wrong: Bag retrieval is not the next stop after the demo; they head upstairs to the workshop first.",
              "jaExplain": "誤り: 荷物回収ではなく、実演後はまず上の階のワークショップへ移動します。",
              "explainMarks": [
                [
                  "head upstairs to the workshop first",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "まず上の階のワークショップへ移動",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-06",
      "family": "f04-p4-06-engineering-meeting-software",
      "part": 4,
      "range": [
        86,
        88
      ],
      "spoken_questions": true,
      "genre": "meeting-excerpt",
      "audioSrc": "audio/toeic/mock04/f04-p4-06.mp3",
      "leadIn": "Questions 86 through 88 refer to the following excerpt from a meeting.",
      "accents": [
        "US"
      ],
      "turns": [
        {
          "speaker": "Daniel Hoffman",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Good morning, everyone. Before we wrap up this week's huddle at Stonebridge Structural Design, thank you for finishing the pedestrian footbridge blueprints ahead of Monday's city submission."
        },
        {
          "speaker": "Daniel Hoffman",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Because we were just awarded two major coastal rail station bids, our current drafting tools will not keep pace with the massive structural files ahead, so IT is upgrading all workstations next week."
        },
        {
          "speaker": "Daniel Hoffman",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Senior engineer Ms. Keiko Fujimoto has uploaded three brief video tutorials to the company intranet, and every drafter needs to complete them before Tuesday's hands-on workshop."
        },
        {
          "speaker": "Daniel Hoffman",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "On your way out, please pick up a laminated keyboard shortcut sheet from the table beside the projector."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-monologue-zones",
      "questions": [
        {
          "id": "f04-q86",
          "family": "f04-q86-engineering-audience",
          "number": 86,
          "evidenceTurn": 0,
          "prompt": "Who most likely are the listeners?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Stonebridge Structural Design... finishing the pedestrian footbridge blueprints... every drafter",
          "skill": "part4.audience.role-inference",
          "skillTag": "Target Audience",
          "jaSkillTag": "聞き手の属性",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Municipal city planning inspectors",
              "explain": "Trap: The city is the recipient of Monday's blueprint submission, not the speaker's own team.",
              "jaExplain": "罠: 市当局は月曜に図面を提出する相手先であり、会議の参加者ではありません。",
              "explainMarks": [
                [
                  "recipient of Monday's blueprint submission",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "図面を提出する相手先",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Coastal railway station managers",
              "explain": "Trap: Coastal rail stations are the firm's newly won design projects, not the listeners' jobs.",
              "jaExplain": "罠: 沿岸鉄道駅は新たに受注した設計案件であり、聞き手の職種ではありません。",
              "explainMarks": [
                [
                  "newly won design projects",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新たに受注した設計案件",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Corporate software sales representatives",
              "explain": "Wrong: IT is upgrading the listeners' workstations; the listeners are users of drafting software, not salespeople.",
              "jaExplain": "誤り: 製図ソフトを使う側の社員であり、ソフト販売員ではありません。",
              "explainMarks": [
                [
                  "users of drafting software",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "製図ソフトを使う側の社員",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Drafters at an engineering firm",
              "explain": "Correct: 'Stonebridge Structural Design', 'footbridge blueprints', and 'every drafter' clearly identify engineering drafters.",
              "jaExplain": "正解: 構造設計事務所の名称、歩道橋図面の作成、各製図担当への指示から設計事務所の製図スタッフとわかります。",
              "explainMarks": [
                [
                  "Stonebridge Structural Design",
                  "answer"
                ],
                [
                  "every drafter",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "設計事務所の製図スタッフ",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q87",
          "family": "f04-q87-software-inference",
          "number": 87,
          "evidenceTurn": 1,
          "prompt": "What is implied about the company's current drafting software?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "our current drafting tools will not keep pace with the massive structural files ahead",
          "skill": "part4.inference.unquoted",
          "skillTag": "Implied Inference",
          "jaSkillTag": "文脈からの推測",
          "patternId": "p4.unquoted-inference",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Its annual license expires early next Monday.",
              "explain": "Trap: Monday is the city blueprint submission deadline, not a software license expiration date.",
              "jaExplain": "罠: 月曜は市への図面提出期限であり、ソフトのライセンス切れではありません。",
              "explainMarks": [
                [
                  "city blueprint submission deadline",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "市への図面提出期限",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It is underpowered for the upcoming rail projects.",
              "explain": "Correct: Because current drafting tools 'will not keep pace with the massive structural files ahead', they lack capacity for the new rail station bids.",
              "jaExplain": "正解: 今後の巨大な構造データに現行ツールが追いつかないため、新案件に対して性能不足であると推測できます。",
              "explainMarks": [
                [
                  "will not keep pace with the massive structural files",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新案件に対して性能不足である",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It caused delays on the footbridge blueprints.",
              "explain": "Wrong: Daniel thanks the team for finishing the pedestrian footbridge blueprints AHEAD of schedule.",
              "jaExplain": "誤り: 歩道橋の図面は期限より早く完了しており、遅延は起きていません。",
              "explainMarks": [
                [
                  "AHEAD of schedule",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "期限より早く完了",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It was originally created by Ms. Fujimoto.",
              "explain": "Wrong: Ms. Fujimoto created the three intranet video tutorials, not the drafting software itself.",
              "jaExplain": "誤り: 藤本氏が作成したのは社内向けチュートリアル動画であり、製図ソフト本体ではありません。",
              "explainMarks": [
                [
                  "created the three intranet video tutorials",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "社内向けチュートリアル動画",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q88",
          "family": "f04-q88-drafter-prework-action",
          "number": 88,
          "evidenceTurn": 2,
          "prompt": "What are drafters required to do before Tuesday's workshop?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "uploaded three brief video tutorials to the company intranet, and every drafter needs to complete them before Tuesday's hands-on workshop",
          "skill": "part4.listener.action-deadline",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手の行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Install the new workstation software themselves",
              "explain": "Wrong: IT is upgrading the workstations next week, not the individual drafters.",
              "jaExplain": "誤り: 端末のアップグレード作業を行うのはIT部門であり、各自の作業ではありません。",
              "explainMarks": [
                [
                  "IT is upgrading the workstations",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "行うのはIT部門",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Submit revised blueprints for the rail stations",
              "explain": "Wrong: The footbridge blueprints are already finished, and rail station revisions are not assigned before Tuesday.",
              "jaExplain": "誤り: 鉄道駅の図面改訂を火曜までに提出する指示はありません。",
              "explainMarks": [
                [
                  "not assigned before Tuesday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "指示はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Watch three short online training videos",
              "explain": "Correct: Matches completing Ms. Fujimoto's three brief video tutorials on the company intranet before Tuesday.",
              "jaExplain": "正解: 火曜の実習前に社内イントラネット上の短いチュートリアル動画3本を視聴完了する指示と一致します。",
              "explainMarks": [
                [
                  "three brief video tutorials on the company intranet",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "短いチュートリアル動画3本を視聴完了する",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Print copies of the keyboard shortcut guide",
              "explain": "Trap: Laminated shortcut sheets are already printed and sitting beside the projector to pick up.",
              "jaExplain": "罠: ショートカット一覧表はすでにラミネート印刷済みで、プロジェクター横から取るだけです。",
              "explainMarks": [
                [
                  "already printed and sitting beside the projector",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでにラミネート印刷済み",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-07",
      "family": "f04-p4-07-culinary-keynote-intro",
      "part": 4,
      "range": [
        89,
        91
      ],
      "spoken_questions": true,
      "genre": "speech-intro",
      "audioSrc": "audio/toeic/mock04/f04-p4-07.mp3",
      "leadIn": "Questions 89 through 91 refer to the following introduction.",
      "accents": [
        "CA"
      ],
      "turns": [
        {
          "speaker": "Gordon Jenkins",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Good evening, members of the Pacific Culinary Guild. I am Gordon Jenkins, and it is my honor to introduce tonight's keynote speaker, Chef Miriam Kowalski."
        },
        {
          "speaker": "Gordon Jenkins",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "After ten years leading zero-waste restaurant kitchens across Montreal and Vancouver, Chef Kowalski founded Savory Roots Quarterly to champion heirloom grain farming along the Pacific coast."
        },
        {
          "speaker": "Gordon Jenkins",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Her latest cookbook sold out its entire first printing before the official launch party even began."
        },
        {
          "speaker": "Gordon Jenkins",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Following her keynote on sustainable regional sourcing, Chef Kowalski will greet guests at the mezzanine table for a thirty-minute book signing. Please welcome Miriam Kowalski."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f04-q89",
          "family": "f04-q89-chef-background-detail",
          "number": 89,
          "evidenceTurn": 1,
          "prompt": "What is mentioned about Chef Miriam Kowalski?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "founded Savory Roots Quarterly to champion heirloom grain farming along the Pacific coast",
          "skill": "part4.detail.bio-paraphrase",
          "skillTag": "Paraphrased Detail",
          "jaSkillTag": "経歴の詳細確認",
          "patternId": "p4.detail-paraphrase",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "She launched a publication supporting traditional grain growers.",
              "explain": "Correct: Paraphrases that she founded Savory Roots Quarterly to champion heirloom grain farming.",
              "jaExplain": "正解: 在来穀物農業を支援するため季刊誌を創刊したという経歴の正確な言い換えです。",
              "explainMarks": [
                [
                  "founded Savory Roots Quarterly to champion heirloom grain farming",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在来穀物農業を支援するため季刊誌を創刊した",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She currently serves as president of the Pacific Culinary Guild.",
              "explain": "Wrong: She is tonight's invited keynote speaker, not identified as president of the guild.",
              "jaExplain": "誤り: 今夜の基調講演者として招かれた人物であり、協会会長とは述べられていません。",
              "explainMarks": [
                [
                  "not identified as president of the guild",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "協会会長とは述べられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She plans to open a coastal farm in Montreal next year.",
              "explain": "Trap: Mixes her past decade running kitchens in Montreal with her support for Pacific coast farmers.",
              "jaExplain": "罠: モントリオールは過去に厨房を率いていた都市であり、来年農場を開く予定はありません。",
              "explainMarks": [
                [
                  "past decade running kitchens in Montreal",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "過去に厨房を率いていた都市",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She will lead a live cooking workshop after dinner.",
              "explain": "Wrong: After her keynote speech, she will host a 30-minute book signing, not a cooking workshop.",
              "jaExplain": "誤り: 講演後に行われるのはサイン会であり、調理ワークショップではありません。",
              "explainMarks": [
                [
                  "host a 30-minute book signing",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "講演後に行われるのはサイン会",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q90",
          "family": "f04-q90-cookbook-sellout-intention",
          "number": 90,
          "evidenceTurn": 2,
          "prompt": "Why does Gordon Jenkins say, \"Her latest cookbook sold out its entire first printing before the official launch party even began\"?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Her latest cookbook sold out its entire first printing before the official launch party even began.",
          "skill": "part4.intention.praise-popularity",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p4.implied-intention-quote",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To warn guests that no books remain tonight",
              "explain": "Trap: Literal reading trap; she is holding a book signing right after her speech, so books are available now.",
              "jaExplain": "罠: 講演後にサイン会が予定されているため、今夜本がないという警告ではなく人気ぶりを称える表現です。",
              "explainMarks": [
                [
                  "holding a book signing right after her speech",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今夜本がないという警告ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To emphasize the wide popularity of her work",
              "explain": "Correct: Selling out the first print run before the launch party underscores strong public acclaim during a speech introduction.",
              "jaExplain": "正解: 発売記念会が始まる前に初版が完売した逸話を挙げ、彼女の作品がいかに高く支持されているかを強調しています。",
              "explainMarks": [
                [
                  "underscores strong public acclaim",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "高く支持されているかを強調しています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To criticize her publisher for printing too few copies",
              "explain": "Wrong: This is a celebratory keynote introduction praising Chef Kowalski, not complaining about a publisher.",
              "jaExplain": "誤り: 出版社への批判ではなく、講演者の実績を称賛する紹介スピーチです。",
              "explainMarks": [
                [
                  "celebratory keynote introduction praising Chef Kowalski",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "講演者の実績を称賛する紹介スピーチ",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To explain why her keynote speech was rescheduled",
              "explain": "Wrong: There is no mention of any rescheduling; her speech is beginning right now.",
              "jaExplain": "誤り: 講演日程の変更については一切述べられていません。",
              "explainMarks": [
                [
                  "no mention of any rescheduling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一切述べられていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q91",
          "family": "f04-q91-keynote-next-activity",
          "number": 91,
          "evidenceTurn": 3,
          "prompt": "What will happen immediately after Chef Kowalski's remarks?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "greet guests at the mezzanine table for a thirty-minute book signing",
          "skill": "part4.sequence.post-speech",
          "skillTag": "Next Sequence",
          "jaSkillTag": "次の進行予定",
          "patternId": "p4.speaker-next-sequence",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Guild officers will distribute heirloom grain samples.",
              "explain": "Trap: Echoes 'heirloom grain' from her magazine's focus, not an activity after the speech.",
              "jaExplain": "罠: 在来穀物は彼女の雑誌テーマであり、講演後のサンプル配布予定はありません。",
              "explainMarks": [
                [
                  "from her magazine's focus",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "サンプル配布予定はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Guests will move to the kitchen for a tasting.",
              "explain": "Wrong: No kitchen tasting is mentioned; guests can meet her at the mezzanine table.",
              "jaExplain": "誤り: 厨房での試食会ではなく、中2階のテーブルでサイン会が行われます。",
              "explainMarks": [
                [
                  "No kitchen tasting is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "厨房での試食会ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Mr. Jenkins will announce annual guild award winners.",
              "explain": "Wrong: Award presentations are never mentioned in the closing transition.",
              "jaExplain": "誤り: 受賞者発表については触れられていません。",
              "explainMarks": [
                [
                  "Award presentations are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The speaker will sign books in the mezzanine area.",
              "explain": "Correct: Matches 'greet guests at the mezzanine table for a thirty-minute book signing'.",
              "jaExplain": "正解: 講演後に中2階のテーブルで30分間のサイン会を行うという案内と一致します。",
              "explainMarks": [
                [
                  "mezzanine table for a thirty-minute book signing",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "中2階のテーブルで30分間のサイン会を行う",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-08",
      "family": "f04-p4-08-civic-plaza-floorplan",
      "part": 4,
      "range": [
        92,
        94
      ],
      "spoken_questions": true,
      "genre": "recorded-instructions",
      "audioSrc": "audio/toeic/mock04/f04-p4-08.mp3",
      "leadIn": "Questions 92 through 94 refer to the following recorded message and building directory.",
      "accents": [
        "US"
      ],
      "turns": [
        {
          "speaker": "Recorded Operator",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Thank you for calling Maplewood Civic Plaza, home to the Ibarra Public Auditorium. Regular weekday office hours run from eight-thirty to four-thirty."
        },
        {
          "speaker": "Recorded Operator",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Please note a temporary relocation this week: because maintenance crews are replacing floor tiles inside our regular passport office, applicants with scheduled appointments are being served elsewhere."
        },
        {
          "speaker": "Recorded Operator",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "When you enter the central atrium, please walk into the office directly to the right of the atrium, sitting right across the hall from utility billing."
        },
        {
          "speaker": "Recorded Operator",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Visitors parking in the civic garage may validate two free hours at the front information desk. To speak with a desk clerk about renewing documents, please remain on the line."
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 4 GRAPHIC · BUILDING DIRECTORY",
        "title": "Maplewood Civic Plaza · Ground Level",
        "subtitle": "North Side: Wings A to C · South Side: Wings D to F",
        "columns": 3,
        "cells": [
          {
            "code": "Wing A",
            "label": "Permit Counter",
            "corridor": "North Hall"
          },
          {
            "code": "Wing B",
            "label": "Central Atrium",
            "corridor": "North Hall"
          },
          {
            "code": "Wing C",
            "label": "Tax Assessor",
            "corridor": "North Hall"
          },
          {
            "code": "Wing D",
            "label": "Public Records",
            "corridor": "South Hall"
          },
          {
            "code": "Wing E",
            "label": "Passport Office",
            "corridor": "South Hall"
          },
          {
            "code": "Wing F",
            "label": "Utility Billing",
            "corridor": "South Hall"
          }
        ],
        "highlightCell": 2,
        "footnote": "Main corridor runs between North Side and South Side wings.",
        "bridgeNote": "Passport applicants are directed to the office directly to the right of the Central Atrium (Wing B) and across the hall from Utility Billing (Wing F), which maps to Wing C (never spoken aloud).",
        "jaBridgeNote": "Central Atrium（Wing B）のすぐ右隣で、Utility Billing（Wing F）の通路を挟んだ向かいに位置するのは Wing C（音声未発話）です。"
      },
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f04-q92",
          "family": "f04-q92-civic-relocation-reason",
          "number": 92,
          "evidenceTurn": 1,
          "prompt": "Why has the passport office temporarily moved this week?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "maintenance crews are replacing floor tiles inside our regular passport office",
          "skill": "part4.problem.facility-work",
          "skillTag": "Reason for Disruption",
          "jaSkillTag": "変更・支障の理由",
          "patternId": "p4.problem-apology-compensation",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "An event is booked at the auditorium.",
              "explain": "Trap: Echoes 'Ibarra Public Auditorium', mentioned only to identify the civic plaza.",
              "jaExplain": "罠: イバラ公共講堂は施設紹介で出ただけで、移転の理由ではありません。",
              "explainMarks": [
                [
                  "only to identify the civic plaza",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "移転の理由ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Flooring is being replaced in its space.",
              "explain": "Correct: Paraphrases that maintenance crews are replacing floor tiles inside the regular passport office.",
              "jaExplain": "正解: 通常のパスポート窓口内で床タイルの張り替え作業が行われているという理由の言い換えです。",
              "explainMarks": [
                [
                  "replacing floor tiles inside the regular passport office",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "床タイルの張り替え作業が行われている",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "New staff members are undergoing training.",
              "explain": "Wrong: Staff training is never mentioned in the recorded message.",
              "jaExplain": "誤り: 職員研修については自動音声の中で触れられていません。",
              "explainMarks": [
                [
                  "Staff training is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The civic parking garage is under repair.",
              "explain": "Trap: Echoes 'civic garage', which is open with two hours of validated parking.",
              "jaExplain": "罠: 市営駐車場は営業中で2時間無料認証も可能であり、修理中ではありません。",
              "explainMarks": [
                [
                  "open with two hours of validated parking",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "修理中ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q93",
          "family": "f04-q93-civic-graphic-wing",
          "number": 93,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. Where should passport applicants go this week?",
          "correctKey": "A",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "the office directly to the right of the atrium, sitting right across the hall from utility billing",
          "skill": "part4.graphic.floorplan-spatial",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (配置図)",
          "patternId": "p4.graphic-crossref",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Wing C",
              "explain": "Correct: Wing C sits directly to the right of Wing B (Central Atrium) and across the corridor from Wing F (Utility Billing).",
              "jaExplain": "正解: 中央アトリウム（Wing B）の右隣かつ水道光熱課（Wing F）の向かいは Wing C です。",
              "explainMarks": [
                [
                  "right of Wing B",
                  "answer"
                ],
                [
                  "across the corridor from Wing F",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "Wing C です",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Wing A",
              "explain": "Trap: Wing A is to the LEFT of the Central Atrium, across from Public Records rather than Utility Billing.",
              "jaExplain": "罠: Wing Aは中央アトリウムの左側であり、右隣ではありません。",
              "explainMarks": [
                [
                  "to the LEFT of the Central Atrium",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "中央アトリウムの左側",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Wing D",
              "explain": "Wrong: Wing D (Public Records) is on the South Side beneath Wing A, not right of the atrium.",
              "jaExplain": "誤り: Wing Dは南側の公文書窓口であり、指定位置と異なります。",
              "explainMarks": [
                [
                  "not right of the atrium",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "指定位置と異なります",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Wing F",
              "explain": "Trap: Wing F is Utility Billing, which lies across the hall FROM the temporary passport location.",
              "jaExplain": "罠: Wing Fは水道光熱課そのものであり、臨時窓口はその向かい側です。",
              "explainMarks": [
                [
                  "across the hall FROM the temporary passport location",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "臨時窓口はその向かい側",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q94",
          "family": "f04-q94-civic-caller-action",
          "number": 94,
          "evidenceTurn": 3,
          "prompt": "What should a caller do to speak with a desk clerk?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "To speak with a desk clerk about renewing documents, please remain on the line.",
          "skill": "part4.listener.phone-prompt",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手の行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Visit the information desk in person",
              "explain": "Trap: The front information desk handles two-hour parking validation, not telephone inquiries.",
              "jaExplain": "罠: 総合案内所は駐車券の無料認証場所であり、電話対応の窓口ではありません。",
              "explainMarks": [
                [
                  "handles two-hour parking validation",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "駐車券の無料認証場所",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call back during morning office hours",
              "explain": "Wrong: Callers do not need to hang up and redial; they simply stay on the line.",
              "jaExplain": "誤り: 掛け直す必要はなく、そのまま電話を切らずに待つよう案内されています。",
              "explainMarks": [
                [
                  "simply stay on the line",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電話を切らずに待つ",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Submit a document renewal form online",
              "explain": "Wrong: No website or online renewal form is mentioned anywhere in the recording.",
              "jaExplain": "誤り: オンライン申請フォームについては録音内で言及されていません。",
              "explainMarks": [
                [
                  "No website or online renewal form is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "言及されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Stay connected without hanging up",
              "explain": "Correct: Paraphrases 'please remain on the line' to reach a desk clerk about document renewals.",
              "jaExplain": "正解: 窓口担当者と話すには電話を切らずにそのまま待つ（remain on the line）よう案内しています。",
              "explainMarks": [
                [
                  "please remain on the line",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "そのまま待つ（remain on the line）",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-09",
      "family": "f04-p4-09-hardware-store-coupon",
      "part": 4,
      "range": [
        95,
        97
      ],
      "spoken_questions": true,
      "genre": "announcement",
      "audioSrc": "audio/toeic/mock04/f04-p4-09.mp3",
      "leadIn": "Questions 95 through 97 refer to the following announcement and flyer.",
      "accents": [
        "AU"
      ],
      "turns": [
        {
          "speaker": "Store Announcer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Good afternoon, Ironbark Home Hardware shoppers. Store manager Mr. Cedric Davies would like to remind everyone that our weekend savings event wraps up tonight at six o'clock."
        },
        {
          "speaker": "Store Announcer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Our steepest price cut in the entire store covers lawn and watering equipment, so be sure to load up your summer yard supplies before heading to the registers."
        },
        {
          "speaker": "Store Announcer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Please note that savings on ceiling lighting apply exclusively to loyalty cardholders, though anyone can register free at customer service in under two minutes."
        },
        {
          "speaker": "Store Announcer",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Also, a live demonstration on weatherproofing wooden decks starts out in the lumber courtyard in fifteen minutes."
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 4 GRAPHIC · STORE SAVINGS FLYER",
        "title": "Ironbark Home Hardware · Weekend Member Special",
        "subtitle": "In-Store Markdowns · Valid Until 6:00 P.M. Today",
        "lines": [
          "IRONBARK HOME HARDWARE · WEEKEND SPECIAL",
          "Aisle 2 · Exterior Paint & Primers: 15% OFF",
          "Aisle 5 · Cordless Power Drills: 20% OFF",
          "Aisle 8 · Garden Hoses & Sprinklers: 30% OFF",
          "Aisle 11 · LED Ceiling Fixtures: 25% OFF"
        ],
        "highlightLine": 3,
        "footnote": "Limit 4 sale items per customer. Valid on in-stock merchandise only.",
        "bridgeNote": "The announcer highlights the steepest markdown in the store on lawn and watering equipment, matching Garden Hoses & Sprinklers at 30% OFF in Aisle 8 (never spoken aloud).",
        "jaBridgeNote": "アナウンスで「店内最大の割引」と紹介された芝生・散水用品は、チラシ上で最大30%割引の Garden Hoses & Sprinklers がある Aisle 8（音声未発話）に一致します。"
      },
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f04-q95",
          "family": "f04-q95-hardware-lighting-condition",
          "number": 95,
          "evidenceTurn": 2,
          "prompt": "What is required to receive the discount on ceiling lighting?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "savings on ceiling lighting apply exclusively to loyalty cardholders",
          "skill": "part4.conditional.eligibility",
          "skillTag": "Conditional Rule",
          "jaSkillTag": "割引の適用条件",
          "patternId": "p4.conditional-exception",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Buying at least four lighting fixtures together",
              "explain": "Trap: Distorts the flyer footnote 'Limit 4 sale items per customer' into a minimum purchase.",
              "jaExplain": "罠: チラシ脚注の「1人4点まで」という上限を最低購入数へすり替えたひっかけです。",
              "explainMarks": [
                [
                  "Limit 4 sale items per customer",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "上限を最低購入数へすり替えた",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Attending the lumber courtyard demonstration first",
              "explain": "Wrong: The courtyard deck demonstration is a separate event unrelated to lighting discounts.",
              "jaExplain": "誤り: 中庭でのデッキ防水実演は別イベントであり、照明割引の条件ではありません。",
              "explainMarks": [
                [
                  "separate event unrelated to lighting discounts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "照明割引の条件ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Having membership in the store loyalty program",
              "explain": "Correct: Matches 'savings on ceiling lighting apply exclusively to loyalty cardholders'.",
              "jaExplain": "正解: 天井照明の割引はロイヤリティカード会員限定で適用されるという条件と一致します。",
              "explainMarks": [
                [
                  "apply exclusively to loyalty cardholders",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ロイヤリティカード会員限定",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Paying a small registration fee at customer service",
              "explain": "Trap: Opposite distortion; signing up for the loyalty card at customer service is completely free.",
              "jaExplain": "罠: カスタマーサービスでの会員登録は有料ではなく無料（free）と明言されています。",
              "explainMarks": [
                [
                  "completely free",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料（free）と明言",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q96",
          "family": "f04-q96-hardware-graphic-aisle",
          "number": 96,
          "evidenceTurn": 1,
          "prompt": "Look at the graphic. Which aisle has the steepest price cut mentioned by the speaker?",
          "correctKey": "B",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "Our steepest price cut in the entire store covers lawn and watering equipment",
          "skill": "part4.graphic.coupon-lookup",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (チラシ)",
          "patternId": "p4.graphic-crossref",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Aisle 2",
              "explain": "Wrong: Aisle 2 holds exterior paint and primers at 15% off, the smallest discount listed.",
              "jaExplain": "誤り: Aisle 2は外装塗料の15%割引であり、掲載中で最小の割引率です。",
              "explainMarks": [
                [
                  "15% off, the smallest discount listed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最小の割引率",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Aisle 8",
              "explain": "Correct: Aisle 8 lists Garden Hoses & Sprinklers (lawn and watering equipment) at 30% OFF, the largest discount.",
              "jaExplain": "正解: 芝生・散水用品に相当するガーデンホース・スプリンクラーの最大30%割引は Aisle 8 です。",
              "explainMarks": [
                [
                  "Garden Hoses & Sprinklers",
                  "answer"
                ],
                [
                  "30% OFF, the largest discount",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大30%割引は Aisle 8 です",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Aisle 5",
              "explain": "Wrong: Aisle 5 covers cordless power drills at 20% off, below the 30% watering equipment markdown.",
              "jaExplain": "誤り: Aisle 5はコードレスドリルの20%割引であり、最大割引ではありません。",
              "explainMarks": [
                [
                  "cordless power drills at 20% off",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最大割引ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Aisle 11",
              "explain": "Trap: Aisle 11 is LED Ceiling Fixtures at 25% off, the second-highest discount mentioned separately for members.",
              "jaExplain": "罠: Aisle 11は会員限定のLED天井照明25%割引であり、30%割引の散水用品より低いです。",
              "explainMarks": [
                [
                  "second-highest discount",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "25%割引であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q97",
          "family": "f04-q97-hardware-next-event",
          "number": 97,
          "evidenceTurn": 3,
          "prompt": "What is scheduled to begin in fifteen minutes?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "a live demonstration on weatherproofing wooden decks starts out in the lumber courtyard in fifteen minutes",
          "skill": "part4.sequence.upcoming-event",
          "skillTag": "Upcoming Event",
          "jaSkillTag": "直後の予定",
          "patternId": "p4.speaker-next-sequence",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "A final checkout call before store closing",
              "explain": "Wrong: Store closing is at six o'clock tonight, not in fifteen minutes.",
              "jaExplain": "誤り: 閉店時刻は今夜6時であり、15分後ではありません。",
              "explainMarks": [
                [
                  "closing is at six o'clock tonight",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "閉店時刻は今夜6時",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A loyalty card enrollment talk by Mr. Davies",
              "explain": "Wrong: Customers can enroll anytime in under two minutes at customer service; no talk by Mr. Davies is scheduled.",
              "jaExplain": "誤り: 会員登録は随時2分以内で可能であり、デイビス店長による説明会の予定はありません。",
              "explainMarks": [
                [
                  "no talk by Mr. Davies is scheduled",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "説明会の予定はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A power drill safety class near the registers",
              "explain": "Trap: Borrows 'Power Drills' from the flyer and 'registers' from Turn 1, combining unrelated details.",
              "jaExplain": "罠: チラシの電動ドリルとレジの語句を混ぜた誤答であり、実演内容は木製デッキ防水です。",
              "explainMarks": [
                [
                  "combining unrelated details",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "実演内容は木製デッキ防水",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A demonstration on protecting outdoor wooden decks",
              "explain": "Correct: Paraphrases 'a live demonstration on weatherproofing wooden decks' in the lumber courtyard.",
              "jaExplain": "正解: 15分後に木材中庭で始まる木製デッキの防水保護実演の言い換えです。",
              "explainMarks": [
                [
                  "weatherproofing wooden decks",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木製デッキの防水保護実演",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f04-p4-10",
      "family": "f04-p4-10-landscaping-voicemail-table",
      "part": 4,
      "range": [
        98,
        100
      ],
      "spoken_questions": true,
      "genre": "voicemail",
      "audioSrc": "audio/toeic/mock04/f04-p4-10.mp3",
      "leadIn": "Questions 98 through 100 refer to the following telephone message and service chart.",
      "accents": [
        "UK"
      ],
      "turns": [
        {
          "speaker": "Callum Gomez",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Hello Ms. Brenda Kim, this is Callum Gomez from Greenvale Groundskeeping calling about your spring maintenance renewal for Sycamore Office Park."
        },
        {
          "speaker": "Callum Gomez",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Since your tenants only require grass cutting once a week rather than twice a week, there is no need to pay for our eight-visit top tier."
        },
        {
          "speaker": "Callum Gomez",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "However, because your courtyard sprinkler valves lost water pressure twice last summer, I recommend selecting the four-visit plan that includes a monthly irrigation inspection."
        },
        {
          "speaker": "Callum Gomez",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "I have emailed the updated service agreement to your office; if you sign and return it by Friday afternoon, my crew can begin mowing next Monday morning."
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 4 GRAPHIC · SERVICE PLAN TABLE",
        "title": "Greenvale Groundskeeping · Commercial Plans",
        "subtitle": "Spring and Summer Office Park Packages",
        "headers": [
          "Plan Name",
          "Visits / Month",
          "Irrigation Check",
          "Monthly Fee"
        ],
        "rows": [
          [
            "Basic Trim",
            "2",
            "Not included",
            "$420"
          ],
          [
            "Standard Care",
            "4",
            "Quarterly",
            "$680"
          ],
          [
            "Premier Turf",
            "4",
            "Monthly",
            "$890"
          ],
          [
            "Estate Full",
            "8",
            "Biweekly",
            "$1,350"
          ]
        ],
        "highlightRow": 2,
        "footnote": "All plans include edging, leaf blowing, and green-waste haulage.",
        "bridgeNote": "Callum rules out the 8-visit tier and recommends the 4-visit plan with a monthly irrigation inspection, which matches Premier Turf ($890) on the table (never spoken aloud).",
        "jaBridgeNote": "月8回プランを除外し、月4回訪問かつ毎月の散水設備点検（Monthly）が含まれるプランを勧めているため、表の Premier Turf（音声未発話）が正解になります。"
      },
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f04-q98",
          "family": "f04-q98-landscaping-call-purpose",
          "number": 98,
          "evidenceTurn": 0,
          "prompt": "Why is Callum Gomez calling Ms. Kim?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "calling about your spring maintenance renewal for Sycamore Office Park",
          "skill": "part4.purpose.renewal",
          "skillTag": "Purpose of Message",
          "jaSkillTag": "留守電の主旨",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To recommend a seasonal groundskeeping contract",
              "explain": "Correct: He follows up on her spring maintenance renewal and recommends the best plan for Sycamore Office Park.",
              "jaExplain": "正解: シカモア・オフィスパークの春季管理契約更新について最適なプランを提案するために電話しています。",
              "explainMarks": [
                [
                  "spring maintenance renewal",
                  "answer"
                ],
                [
                  "recommends the best plan",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "春季管理契約更新について最適なプランを提案する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To report a burst sprinkler valve in the courtyard",
              "explain": "Trap: Pressure leaks happened twice last summer, not as an active emergency today.",
              "jaExplain": "罠: 水圧低下が起きたのは昨夏の出来事であり、今現在の破裂報告ではありません。",
              "explainMarks": [
                [
                  "happened twice last summer",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昨夏の出来事",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To reschedule Monday's grass mowing crew",
              "explain": "Wrong: Next Monday morning is the proposed start date once she returns the signed contract, not a cancellation.",
              "jaExplain": "誤り: 来週月曜朝は契約書返送後の作業開始予定であり、日程変更ではありません。",
              "explainMarks": [
                [
                  "proposed start date",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "契約書返送後の作業開始予定",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To announce a fee increase on waste haulage",
              "explain": "Trap: Echoes 'green-waste haulage' from the table footnote, which is included in all plans with no fee hike mentioned.",
              "jaExplain": "罠: 刈り草回収は表の脚注にある全プラン込みの項目で、値上げの案内はありません。",
              "explainMarks": [
                [
                  "from the table footnote",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表の脚注にある全プラン込みの項目",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q99",
          "family": "f04-q99-landscaping-graphic-plan",
          "number": 99,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. Which maintenance plan does Callum Gomez recommend?",
          "correctKey": "C",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "selecting the four-visit plan that includes a monthly irrigation inspection",
          "skill": "part4.graphic.table-crossref",
          "skillTag": "Graphic Cross-Reference",
          "jaSkillTag": "図表照合 (プラン表)",
          "patternId": "p4.graphic-crossref",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Basic Trim",
              "explain": "Wrong: Basic Trim provides only 2 visits per month and excludes irrigation checks altogether.",
              "jaExplain": "誤り: Basic Trimは月2回訪問で散水設備点検が含まれないため条件に合いません。",
              "explainMarks": [
                [
                  "only 2 visits per month",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "散水設備点検が含まれない",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Standard Care",
              "explain": "Trap: Standard Care has 4 visits per month, but its irrigation check is only Quarterly rather than Monthly.",
              "jaExplain": "罠: 月4回訪問ですが散水点検が四半期ごと（Quarterly）であり、毎月点検ではありません。",
              "explainMarks": [
                [
                  "only Quarterly rather than Monthly",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "四半期ごと（Quarterly）",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Premier Turf",
              "explain": "Correct: Premier Turf combines 4 monthly visits with a Monthly irrigation check, matching Callum's exact recommendation.",
              "jaExplain": "正解: 月4回訪問と毎月（Monthly）の散水設備点検を組み合わせた Premier Turf が提案と完全一致します。",
              "explainMarks": [
                [
                  "4 monthly visits with a Monthly irrigation check",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月4回訪問と毎月（Monthly）の散水設備点検",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Estate Full",
              "explain": "Trap: Estate Full has 8 visits per month, which Callum explicitly says Ms. Kim does not need.",
              "jaExplain": "罠: 月8回訪問の Estate Full は不要であるとカラムが明言して除外しています。",
              "explainMarks": [
                [
                  "explicitly says Ms. Kim does not need",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "不要であるとカラムが明言",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f04-q100",
          "family": "f04-q100-landscaping-friday-condition",
          "number": 100,
          "evidenceTurn": 3,
          "prompt": "What must Ms. Kim do for mowing to begin next Monday morning?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "if you sign and return it by Friday afternoon, my crew can begin mowing next Monday morning",
          "skill": "part4.conditional.deadline",
          "skillTag": "Conditional Deadline",
          "jaSkillTag": "条件付きの締切",
          "patternId": "p4.conditional-exception",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Inspect the courtyard sprinkler valves before Friday",
              "explain": "Wrong: Greenvale's crew will handle monthly irrigation inspections once hired; Ms. Kim just needs to return the agreement.",
              "jaExplain": "誤り: 散水弁の点検は業者側が行う作業であり、キム氏に求められているのは契約書の返送です。",
              "explainMarks": [
                [
                  "just needs to return the agreement",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "求められているのは契約書の返送",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Send back the signed contract by Friday afternoon",
              "explain": "Correct: Matches 'if you sign and return it by Friday afternoon, my crew can begin mowing next Monday morning'.",
              "jaExplain": "正解: 金曜午後までに署名済みの更新契約書を返送すれば月曜朝から芝刈りを開始できるという条件と一致します。",
              "explainMarks": [
                [
                  "sign and return it by Friday afternoon",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "金曜午後までに署名済みの更新契約書を返送",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Wire the first monthly fee before Sunday evening",
              "explain": "Wrong: No upfront wire payment or Sunday deadline is mentioned in the voicemail.",
              "jaExplain": "誤り: 日曜までの事前送金については留守電内で言及されていません。",
              "explainMarks": [
                [
                  "No upfront wire payment",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "言及されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Survey office park tenants about trimming schedules",
              "explain": "Wrong: Callum already knows the tenants want weekly mowing; no survey is requested.",
              "jaExplain": "誤り: テナントの週1回希望はすでに把握済みであり、調査の依頼ではありません。",
              "explainMarks": [
                [
                  "no survey is requested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "調査の依頼ではありません",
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
